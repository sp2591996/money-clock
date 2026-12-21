/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js 7ad226fb4e85. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */
var mp=0,cu=1,gp=2;var go=1,xp=2,da=3,$r=0,Ni=1,Wi=2,xo=0,pa=1,Mr=2,lu=3,hu=4,_p=5;var _o=100,yp=101,vp=102,Mp=103,bp=104,Sp=200,wp=201,Ap=202,Tp=203,fu=204,uu=205,Ep=206,Rp=207,Cp=208,Ip=209,Pp=210,Lp=211,Dp=212,Np=213,Up=214,Il=0,Pl=1,Ll=2,Ko=3,Dl=4,Nl=5,Ul=6,Fl=7,ah=0,Fp=1,Op=2,nr=0,du=1,pu=2,mu=3,gu=4,xu=5,_u=6,yu=7;var vu=300,yo=301,ma=302,ga=303,ch=304,Qo=1e3,Js=1001,Ol=1002,Ci=1003,Bp=1004;var bc=1005;var Vi=1006,lh=1007;var br=1008;var Ki=1009,Mu=1010,bu=1011,xa=1012,hh=1013,Ns=1014,vs=1015,Us=1016,fh=1017,uh=1018,vo=1020,Su=35902,wu=35899,Au=1021,Tu=1022,Fs=1023,yr=1026,Sr=1027,dh=1028,ph=1029,jr=1030,mh=1031;var gh=1033,Sc=33776,wc=33777,Ac=33778,Tc=33779,xh=35840,_h=35841,yh=35842,vh=35843,Mh=36196,bh=37492,Sh=37496,wh=37488,Ah=37489,Ec=37490,Th=37491,Eh=37808,Rh=37809,Ch=37810,Ih=37811,Ph=37812,Lh=37813,Dh=37814,Nh=37815,Uh=37816,Fh=37817,Oh=37818,Bh=37819,kh=37820,zh=37821,Gh=36492,Vh=36494,Hh=36495,Wh=36283,Xh=36284,Rc=36285,qh=36286;var Qa=2300,Bl=2301,Rl=2302,Qf=2303,tu=2400,eu=2401,nu=2402;var kp=3200;var Cc=0,zp=1,wr="",Li="srgb",tc="srgb-linear",ec="linear",zn="srgb";var Cl=7680;var Gp=519,Vp=512,Hp=513,Wp=514,Eu=515,Xp=516,qp=517,Ru=518,Cu=519,Yp=35044;var Iu="300 es",ys=2e3,ta=2001;function S1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function w1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function nc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zp(){let n=nc("canvas");return n.style.display="block",n}var Bd={},ea=null;function Pu(...n){let t="THREE."+n.shift();ea?ea("log",t,...n):console.log(t,...n)}function Jp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function an(...n){n=Jp(n);let t="THREE."+n.shift();if(ea)ea("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function pn(...n){n=Jp(n);let t="THREE."+n.shift();if(ea)ea("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ka(...n){let t=n.join(" ");t in Bd||(Bd[t]=!0,an(...n))}function $p(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var jp={[Il]:Il,[Ll]:Ul,[Dl]:Dl,[Ko]:Nl,[Pl]:Pl,[Ul]:Ll,[Fl]:Fl,[Nl]:Ko},$s=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var If=Math.PI/180,ic=180/Math.PI;function Ic(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fi[n&255]+Fi[n>>8&255]+Fi[n>>16&255]+Fi[n>>24&255]+"-"+Fi[t&255]+Fi[t>>8&255]+"-"+Fi[t>>16&15|64]+Fi[t>>24&255]+"-"+Fi[e&63|128]+Fi[e>>8&255]+"-"+Fi[e>>16&255]+Fi[e>>24&255]+Fi[i&255]+Fi[i>>8&255]+Fi[i>>16&255]+Fi[i>>24&255]).toLowerCase()}function Dn(n,t,e){return Math.max(t,Math.min(e,n))}function A1(n,t){return(n%t+t)%t}function Pf(n,t,e){return(1-e)*n+e*t}function Kp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Lu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function T1(n,t){if(t.constructor===Float32Array)return n;let e=Lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function E1(n,t){if(t.constructor===Float32Array)return n;let e=Lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ou=class Ou{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Dn(this.x,t.x,e.x),this.y=Dn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Dn(this.x,t,e),this.y=Dn(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Dn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ou.prototype.isVector2=!0;var Pn=Ou,js=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],f=r[o+0],u=r[o+1],d=r[o+2],x=r[o+3];if(p!==x||l!==f||c!==u||h!==d){let m=l*f+c*u+h*d+p*x;m<0&&(f=-f,u=-u,d=-d,x=-x,m=-m);let g=1-a;if(m<.9995){let E=Math.acos(m),F=Math.sin(E);g=Math.sin(g*E)/F,a=Math.sin(a*E)/F,l=l*g+f*a,c=c*g+u*a,h=h*g+d*a,p=p*g+x*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+d*a,p=p*g+x*a;let E=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=E,c*=E,h*=E,p*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[o],f=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+h*p+l*u-c*f,t[e+1]=l*d+h*f+c*p-a*u,t[e+2]=c*d+h*u+a*f-l*p,t[e+3]=h*d-a*p-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),p=a(r/2),f=l(i/2),u=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*p+c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p-f*u*d;break;case"YXZ":this._x=f*h*p+c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p+f*u*d;break;case"ZXY":this._x=f*h*p-c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p-f*u*d;break;case"ZYX":this._x=f*h*p-c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p+f*u*d;break;case"YZX":this._x=f*h*p+c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p-f*u*d;break;case"XZY":this._x=f*h*p-c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p+f*u*d;break;default:an("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],f=i+a+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>p){let u=2*Math.sqrt(1+i-a-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>p){let u=2*Math.sqrt(1+a-i-p);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Dn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bu=class Bu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),p=2*(r*i-o*e);return this.x=e+l*c+o*p-a*h,this.y=i+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Dn(this.x,t.x,e.x),this.y=Dn(this.y,t.y,e.y),this.z=Dn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Dn(this.x,t,e),this.y=Dn(this.y,t,e),this.z=Dn(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Dn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Lf.copy(this).projectOnVector(t),this.sub(Lf)}reflect(t){return this.sub(Lf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bu.prototype.isVector3=!0;var Wt=Bu,Lf=new Wt,kd=new js,ku=class ku{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],p=i[7],f=i[2],u=i[5],d=i[8],x=s[0],m=s[3],g=s[6],E=s[1],F=s[4],D=s[7],U=s[2],R=s[5],b=s[8];return r[0]=o*x+a*E+l*U,r[3]=o*m+a*F+l*R,r[6]=o*g+a*D+l*b,r[1]=c*x+h*E+p*U,r[4]=c*m+h*F+p*R,r[7]=c*g+h*D+p*b,r[2]=f*x+u*E+d*U,r[5]=f*m+u*F+d*R,r[8]=f*g+u*D+d*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,f=a*l-h*r,u=c*r-o*l,d=e*p+i*f+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=p*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ka("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Df.makeScale(t,e)),this}rotate(t){return Ka("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Df.makeRotation(-t)),this}translate(t,e){return Ka("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Df.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ku.prototype.isMatrix3=!0;var mn=ku,Df=new mn,zd=new mn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new mn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R1(){let n={enabled:!0,workingColorSpace:tc,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zn&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zn&&(s.r=jo(s.r),s.g=jo(s.g),s.b=jo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wr?ec:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[tc]:{primaries:t,whitePoint:i,transfer:ec,toXYZ:zd,fromXYZ:Gd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Li},outputColorSpaceConfig:{drawingBufferColorSpace:Li}},[Li]:{primaries:t,whitePoint:i,transfer:zn,toXYZ:zd,fromXYZ:Gd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Li}}}),n}var In=R1();function _r(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Oo,kl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Oo===void 0&&(Oo=nc("canvas")),Oo.width=t.width,Oo.height=t.height;let s=Oo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Oo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_r(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_r(e[i]/255)*255):e[i]=_r(e[i]);return{data:e,width:t.width,height:t.height}}else return an("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},C1=0,na=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=Ic(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nf(s[o].image)):r.push(Nf(s[o]))}else r=Nf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Nf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(an("Texture: Unable to serialize Texture."),{})}var I1=0,Uf=new Wt,Hi=class n extends $s{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Js,s=Js,r=Vi,o=br,a=Fs,l=Ki,c=n.DEFAULT_ANISOTROPY,h=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=Ic(),this.name="",this.source=new na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pn(0,0),this.repeat=new Pn(1,1),this.center=new Pn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uf).x}get height(){return this.source.getSize(Uf).y}get depth(){return this.source.getSize(Uf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){an(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){an(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qo:t.x=t.x-Math.floor(t.x);break;case Js:t.x=t.x<0?0:1;break;case Ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qo:t.y=t.y-Math.floor(t.y);break;case Js:t.y=t.y<0?0:1;break;case Ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hi.DEFAULT_IMAGE=null;Hi.DEFAULT_MAPPING=vu;Hi.DEFAULT_ANISOTROPY=1;var zu=class zu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],f=l[1],u=l[5],d=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+x)<.1&&Math.abs(d+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let F=(c+1)/2,D=(u+1)/2,U=(g+1)/2,R=(h+f)/4,b=(p+x)/4,T=(d+m)/4;return F>D&&F>U?F<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(F),s=R/i,r=b/i):D>U?D<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(D),i=R/s,r=T/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=b/r,s=T/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-d)*(m-d)+(p-x)*(p-x)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-d)/E,this.y=(p-x)/E,this.z=(f-h)/E,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Dn(this.x,t.x,e.x),this.y=Dn(this.y,t.y,e.y),this.z=Dn(this.z,t.z,e.z),this.w=Dn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Dn(this.x,t,e),this.y=Dn(this.y,t,e),this.z=Dn(this.z,t,e),this.w=Dn(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Dn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zu.prototype.isVector4=!0;var ti=zu,zl=class extends $s{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ti(0,0,t,e),this.scissorTest=!1,this.viewport=new ti(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Hi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Vi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new na(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cs=class extends zl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},sc=class extends Hi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends Hi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oh=class oh{constructor(t,e,i,s,r,o,a,l,c,h,p,f,u,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,p,f,u,d,x,m)}set(t,e,i,s,r,o,a,l,c,h,p,f,u,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=f,g[3]=u,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oh().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Bo.setFromMatrixColumn(t,0).length(),r=1/Bo.setFromMatrixColumn(t,1).length(),o=1/Bo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*p,d=a*h,x=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=u+d*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=d+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*p,d=c*h,x=c*p;e[0]=f+x*a,e[4]=d*a-u,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=u*a-d,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*p,d=c*h,x=c*p;e[0]=f-x*a,e[4]=-o*p,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*p,d=a*h,x=a*p;e[0]=l*h,e[4]=d*c-u,e[8]=f*c+x,e[1]=l*p,e[5]=x*c+f,e[9]=u*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=x-f*p,e[8]=d*p+u,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*p+d,e[10]=f-x*p}else if(t.order==="XZY"){let f=o*l,u=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=f*p+x,e[5]=o*h,e[9]=u*p-d,e[2]=d*p-u,e[6]=a*h,e[10]=x*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(P1,t,L1)}lookAt(t,e,i){let s=this.elements;return os.subVectors(t,e),os.lengthSq()===0&&(os.z=1),os.normalize(),zr.crossVectors(i,os),zr.lengthSq()===0&&(Math.abs(i.z)===1?os.x+=1e-4:os.z+=1e-4,os.normalize(),zr.crossVectors(i,os)),zr.normalize(),il.crossVectors(os,zr),s[0]=zr.x,s[4]=il.x,s[8]=os.x,s[1]=zr.y,s[5]=il.y,s[9]=os.y,s[2]=zr.z,s[6]=il.z,s[10]=os.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],p=i[5],f=i[9],u=i[13],d=i[2],x=i[6],m=i[10],g=i[14],E=i[3],F=i[7],D=i[11],U=i[15],R=s[0],b=s[4],T=s[8],$=s[12],Y=s[1],B=s[5],N=s[9],k=s[13],M=s[2],C=s[6],X=s[10],O=s[14],z=s[3],I=s[7],G=s[11],q=s[15];return r[0]=o*R+a*Y+l*M+c*z,r[4]=o*b+a*B+l*C+c*I,r[8]=o*T+a*N+l*X+c*G,r[12]=o*$+a*k+l*O+c*q,r[1]=h*R+p*Y+f*M+u*z,r[5]=h*b+p*B+f*C+u*I,r[9]=h*T+p*N+f*X+u*G,r[13]=h*$+p*k+f*O+u*q,r[2]=d*R+x*Y+m*M+g*z,r[6]=d*b+x*B+m*C+g*I,r[10]=d*T+x*N+m*X+g*G,r[14]=d*$+x*k+m*O+g*q,r[3]=E*R+F*Y+D*M+U*z,r[7]=E*b+F*B+D*C+U*I,r[11]=E*T+F*N+D*X+U*G,r[15]=E*$+F*k+D*O+U*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],u=t[14],d=t[3],x=t[7],m=t[11],g=t[15],E=l*u-c*f,F=a*u-c*p,D=a*f-l*p,U=o*u-c*h,R=o*f-l*h,b=o*p-a*h;return e*(x*E-m*F+g*D)-i*(d*E-m*U+g*R)+s*(d*F-x*U+g*b)-r*(d*D-x*R+m*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],u=t[11],d=t[12],x=t[13],m=t[14],g=t[15],E=e*a-i*o,F=e*l-s*o,D=e*c-r*o,U=i*l-s*a,R=i*c-r*a,b=s*c-r*l,T=h*x-p*d,$=h*m-f*d,Y=h*g-u*d,B=p*m-f*x,N=p*g-u*x,k=f*g-u*m,M=E*k-F*N+D*B+U*Y-R*$+b*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return t[0]=(a*k-l*N+c*B)*C,t[1]=(s*N-i*k-r*B)*C,t[2]=(x*b-m*R+g*U)*C,t[3]=(f*R-p*b-u*U)*C,t[4]=(l*Y-o*k-c*$)*C,t[5]=(e*k-s*Y+r*$)*C,t[6]=(m*D-d*b-g*F)*C,t[7]=(h*b-f*D+u*F)*C,t[8]=(o*N-a*Y+c*T)*C,t[9]=(i*Y-e*N-r*T)*C,t[10]=(d*R-x*D+g*E)*C,t[11]=(p*D-h*R-u*E)*C,t[12]=(a*$-o*B-l*T)*C,t[13]=(e*B-i*$+s*T)*C,t[14]=(x*F-d*U-m*E)*C,t[15]=(h*U-p*F+f*E)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,f=r*c,u=r*h,d=r*p,x=o*h,m=o*p,g=a*p,E=l*c,F=l*h,D=l*p,U=i.x,R=i.y,b=i.z;return s[0]=(1-(x+g))*U,s[1]=(u+D)*U,s[2]=(d-F)*U,s[3]=0,s[4]=(u-D)*R,s[5]=(1-(f+g))*R,s[6]=(m+E)*R,s[7]=0,s[8]=(d+F)*b,s[9]=(m-E)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Bo.set(s[0],s[1],s[2]).length(),a=Bo.set(s[4],s[5],s[6]).length(),l=Bo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Es.copy(this);let c=1/o,h=1/a,p=1/l;return Es.elements[0]*=c,Es.elements[1]*=c,Es.elements[2]*=c,Es.elements[4]*=h,Es.elements[5]*=h,Es.elements[6]*=h,Es.elements[8]*=p,Es.elements[9]*=p,Es.elements[10]*=p,e.setFromRotationMatrix(Es),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ys,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),d,x;if(l)d=r/(o-r),x=o*r/(o-r);else if(a===ys)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ta)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ys,l=!1){let c=this.elements,h=2/(e-t),p=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),d,x;if(l)d=1/(o-r),x=o/(o-r);else if(a===ys)d=-2/(o-r),x=-(o+r)/(o-r);else if(a===ta)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};oh.prototype.isMatrix4=!0;var Nn=oh,Bo=new Wt,Es=new Nn,P1=new Wt(0,0,0),L1=new Wt(1,1,1),zr=new Wt,il=new Wt,os=new Wt,Vd=new Nn,Hd=new js,Ks=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:an("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ks.DEFAULT_ORDER="XYZ";var rc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},D1=0,Wd=new Wt,ko=new js,dr=new Nn,sl=new Wt,Xa=new Wt,N1=new Wt,U1=new js,Xd=new Wt(1,0,0),qd=new Wt(0,1,0),Yd=new Wt(0,0,1),Zd={type:"added"},F1={type:"removed"},zo={type:"childadded",child:null},Ff={type:"childremoved",child:null},yi=class n extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=Ic(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Wt,e=new Ks,i=new js,s=new Wt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nn},normalMatrix:{value:new mn}}),this.matrix=new Nn,this.matrixWorld=new Nn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ko.setFromAxisAngle(t,e),this.quaternion.multiply(ko),this}rotateOnWorldAxis(t,e){return ko.setFromAxisAngle(t,e),this.quaternion.premultiply(ko),this}rotateX(t){return this.rotateOnAxis(Xd,t)}rotateY(t){return this.rotateOnAxis(qd,t)}rotateZ(t){return this.rotateOnAxis(Yd,t)}translateOnAxis(t,e){return Wd.copy(t).applyQuaternion(this.quaternion),this.position.add(Wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xd,t)}translateY(t){return this.translateOnAxis(qd,t)}translateZ(t){return this.translateOnAxis(Yd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sl.copy(t):sl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt(Xa,sl,this.up):dr.lookAt(sl,Xa,this.up),this.quaternion.setFromRotationMatrix(dr),s&&(dr.extractRotation(s.matrixWorld),ko.setFromRotationMatrix(dr),this.quaternion.premultiply(ko.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zd),zo.child=t,this.dispatchEvent(zo),zo.child=null):pn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(F1),Ff.child=t,this.dispatchEvent(Ff),Ff.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dr.multiply(t.parent.matrixWorld)),t.applyMatrix4(dr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zd),zo.child=t,this.dispatchEvent(zo),zo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,t,N1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,U1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),f=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yi.DEFAULT_UP=new Wt(0,1,0);yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},O1={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Wt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Wt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Wt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Wt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,d=.005;c.inputState.pinching&&f>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new fi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gr={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Of(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var sn=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,In.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=In.workingColorSpace){return this.r=t,this.g=e,this.b=i,In.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=In.workingColorSpace){if(t=A1(t,1),e=Dn(e,0,1),i=Dn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Of(o,r,t+1/3),this.g=Of(o,r,t),this.b=Of(o,r,t-1/3)}return In.colorSpaceToWorking(this,s),this}setStyle(t,e=Li){function i(r){r!==void 0&&parseFloat(r)<1&&an("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:an("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);an("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Li){let i=Qp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):an("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}copyLinearToSRGB(t){return this.r=jo(t.r),this.g=jo(t.g),this.b=jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Li){return In.workingToColorSpace(Oi.copy(this),t),Math.round(Dn(Oi.r*255,0,255))*65536+Math.round(Dn(Oi.g*255,0,255))*256+Math.round(Dn(Oi.b*255,0,255))}getHexString(t=Li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=In.workingColorSpace){In.workingToColorSpace(Oi.copy(this),e);let i=Oi.r,s=Oi.g,r=Oi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=In.workingColorSpace){return In.workingToColorSpace(Oi.copy(this),e),t.r=Oi.r,t.g=Oi.g,t.b=Oi.b,t}getStyle(t=Li){In.workingToColorSpace(Oi.copy(this),t);let e=Oi.r,i=Oi.g,s=Oi.b;return t!==Li?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gr),this.setHSL(Gr.h+t,Gr.s+e,Gr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gr),t.getHSL(rl);let i=Pf(Gr.h,rl.h,e),s=Pf(Gr.s,rl.s,e),r=Pf(Gr.l,rl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oi=new sn;sn.NAMES=Qp;var oc=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new sn(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ac=class extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ks,this.environmentIntensity=1,this.environmentRotation=new Ks,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Rs=new Wt,pr=new Wt,Bf=new Wt,mr=new Wt,Go=new Wt,Vo=new Wt,Jd=new Wt,kf=new Wt,zf=new Wt,Gf=new Wt,Vf=new ti,Hf=new ti,Wf=new ti,Xr=class n{constructor(t=new Wt,e=new Wt,i=new Wt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Rs.subVectors(t,e),s.cross(Rs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Rs.subVectors(s,e),pr.subVectors(i,e),Bf.subVectors(t,e);let o=Rs.dot(Rs),a=Rs.dot(pr),l=Rs.dot(Bf),c=pr.dot(pr),h=pr.dot(Bf),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,u=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-u-d,d,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,mr)===null?!1:mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mr.x),l.addScaledVector(o,mr.y),l.addScaledVector(a,mr.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Vf.setScalar(0),Hf.setScalar(0),Wf.setScalar(0),Vf.fromBufferAttribute(t,e),Hf.fromBufferAttribute(t,i),Wf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vf,r.x),o.addScaledVector(Hf,r.y),o.addScaledVector(Wf,r.z),o}static isFrontFacing(t,e,i,s){return Rs.subVectors(i,e),pr.subVectors(t,e),Rs.cross(pr).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rs.subVectors(this.c,this.b),pr.subVectors(this.a,this.b),Rs.cross(pr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Go.subVectors(s,i),Vo.subVectors(r,i),kf.subVectors(t,i);let l=Go.dot(kf),c=Vo.dot(kf);if(l<=0&&c<=0)return e.copy(i);zf.subVectors(t,s);let h=Go.dot(zf),p=Vo.dot(zf);if(h>=0&&p<=h)return e.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Go,o);Gf.subVectors(t,r);let u=Go.dot(Gf),d=Vo.dot(Gf);if(d>=0&&u<=d)return e.copy(r);let x=u*c-l*d;if(x<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(Vo,a);let m=h*d-u*p;if(m<=0&&p-h>=0&&u-d>=0)return Jd.subVectors(r,s),a=(p-h)/(p-h+(u-d)),e.copy(s).addScaledVector(Jd,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(i).addScaledVector(Go,o).addScaledVector(Vo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qs=class{constructor(t=new Wt(1/0,1/0,1/0),e=new Wt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Cs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Cs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Cs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cs):Cs.fromBufferAttribute(r,o),Cs.applyMatrix4(t.matrixWorld),this.expandByPoint(Cs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ol.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(t.matrixWorld),this.union(ol)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cs),Cs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qa),al.subVectors(this.max,qa),Ho.subVectors(t.a,qa),Wo.subVectors(t.b,qa),Xo.subVectors(t.c,qa),Vr.subVectors(Wo,Ho),Hr.subVectors(Xo,Wo),ho.subVectors(Ho,Xo);let e=[0,-Vr.z,Vr.y,0,-Hr.z,Hr.y,0,-ho.z,ho.y,Vr.z,0,-Vr.x,Hr.z,0,-Hr.x,ho.z,0,-ho.x,-Vr.y,Vr.x,0,-Hr.y,Hr.x,0,-ho.y,ho.x,0];return!Xf(e,Ho,Wo,Xo,al)||(e=[1,0,0,0,1,0,0,0,1],!Xf(e,Ho,Wo,Xo,al))?!1:(cl.crossVectors(Vr,Hr),e=[cl.x,cl.y,cl.z],Xf(e,Ho,Wo,Xo,al))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gr=[new Wt,new Wt,new Wt,new Wt,new Wt,new Wt,new Wt,new Wt],Cs=new Wt,ol=new Qs,Ho=new Wt,Wo=new Wt,Xo=new Wt,Vr=new Wt,Hr=new Wt,ho=new Wt,qa=new Wt,al=new Wt,cl=new Wt,fo=new Wt;function Xf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){fo.fromArray(n,r);let a=s.x*Math.abs(fo.x)+s.y*Math.abs(fo.y)+s.z*Math.abs(fo.z),l=t.dot(fo),c=e.dot(fo),h=i.dot(fo);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var _i=new Wt,ll=new Pn,B1=0,Ps=class extends $s{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:B1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yp,this.updateRanges=[],this.gpuType=vs,this.version=0,this._normalizationScale=t!==void 0?Lu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ll.fromBufferAttribute(this,e),ll.applyMatrix3(t),this.setXY(e,ll.x,ll.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.applyMatrix3(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.applyMatrix4(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.applyNormalMatrix(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.transformDirection(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):T1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):E1(t,this.array)}};var cc=class extends Ps{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var lc=class extends Ps{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var gn=class extends Ps{constructor(t,e,i){super(new Float32Array(t),e,i)}},k1=new Qs,Ya=new Wt,qf=new Wt,tr=class{constructor(t=new Wt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):k1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ya.subVectors(t,this.center);let e=Ya.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ya,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ya.copy(t.center).add(qf)),this.expandByPoint(Ya.copy(t.center).sub(qf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},z1=0,_s=new Nn,Yf=new yi,qo=new Wt,as=new Qs,Za=new Qs,Ri=new Wt,Kn=class n extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=Ic(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(S1(t)?lc:cc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new mn().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _s.makeRotationFromQuaternion(t),this.applyMatrix4(_s),this}rotateX(t){return _s.makeRotationX(t),this.applyMatrix4(_s),this}rotateY(t){return _s.makeRotationY(t),this.applyMatrix4(_s),this}rotateZ(t){return _s.makeRotationZ(t),this.applyMatrix4(_s),this}translate(t,e,i){return _s.makeTranslation(t,e,i),this.applyMatrix4(_s),this}scale(t,e,i){return _s.makeScale(t,e,i),this.applyMatrix4(_s),this}lookAt(t){return Yf.lookAt(t),Yf.updateMatrix(),this.applyMatrix4(Yf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qo).negate(),this.translate(qo.x,qo.y,qo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&an("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Wt(-1/0,-1/0,-1/0),new Wt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];as.setFromBufferAttribute(r),this.morphTargetsRelative?(Ri.addVectors(this.boundingBox.min,as.min),this.boundingBox.expandByPoint(Ri),Ri.addVectors(this.boundingBox.max,as.max),this.boundingBox.expandByPoint(Ri)):(this.boundingBox.expandByPoint(as.min),this.boundingBox.expandByPoint(as.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Wt,1/0);return}if(t){let i=this.boundingSphere.center;if(as.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Za.setFromBufferAttribute(a),this.morphTargetsRelative?(Ri.addVectors(as.min,Za.min),as.expandByPoint(Ri),Ri.addVectors(as.max,Za.max),as.expandByPoint(Ri)):(as.expandByPoint(Za.min),as.expandByPoint(Za.max))}as.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ri.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ri));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ri.fromBufferAttribute(a,c),l&&(qo.fromBufferAttribute(t,c),Ri.add(qo)),s=Math.max(s,i.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ps(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let $=0;$<i.count;$++)a[$]=new Wt,l[$]=new Wt;let h=new Wt,p=new Wt,f=new Wt,u=new Pn,d=new Pn,x=new Pn,m=new Wt,g=new Wt;function E($,Y,B){c[$]=c[Y]=c[B]=1,h.fromBufferAttribute(i,$),p.fromBufferAttribute(i,Y),f.fromBufferAttribute(i,B),u.fromBufferAttribute(r,$),d.fromBufferAttribute(r,Y),x.fromBufferAttribute(r,B),p.sub(h),f.sub(h),d.sub(u),x.sub(u);let N=1/(d.x*x.y-x.x*d.y);isFinite(N)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(N),g.copy(f).multiplyScalar(d.x).addScaledVector(p,-x.x).multiplyScalar(N),a[$].add(m),a[Y].add(m),a[B].add(m),l[$].add(g),l[Y].add(g),l[B].add(g))}let F=this.groups;F.length===0&&(F=[{start:0,count:t.count}]);for(let $=0,Y=F.length;$<Y;++$){let B=F[$],N=B.start,k=B.count;for(let M=N,C=N+k;M<C;M+=3)E(t.getX(M+0),t.getX(M+1),t.getX(M+2))}let D=new Wt,U=new Wt,R=new Wt,b=new Wt;function T($){R.fromBufferAttribute(s,$),b.copy(R);let Y=a[$];D.copy(Y),D.sub(R.multiplyScalar(R.dot(Y))).normalize(),U.crossVectors(b,Y);let N=U.dot(l[$])<0?-1:1;o.setXYZW($,D.x,D.y,D.z,N)}for(let $=0,Y=i.count;$<Y;++$)c[$]&&T($);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ps(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new Wt,r=new Wt,o=new Wt,a=new Wt,l=new Wt,c=new Wt,h=new Wt,p=new Wt;if(t)for(let f=0,u=t.count;f<u;f+=3){let d=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ri.fromBufferAttribute(t,e),Ri.normalize(),t.setXYZ(e,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,f=new c.constructor(l.length*h),u=0,d=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)f[d++]=c[u++]}return new Ps(f,h,p)}if(this.index===null)return an("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let u=c[p];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zf=new Wt,G1=new Wt,V1=new mn,Is=class{constructor(t=new Wt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Zf.subVectors(i,e).cross(G1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Zf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||V1.getNormalMatrix(t),s=this.coplanarPoint(Zf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},H1=0,Ls=class extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=Ic(),this.name="",this.type="Material",this.blending=pa,this.side=$r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=uu,this.blendEquation=_o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new sn(0,0,0),this.blendAlpha=0,this.depthFunc=Ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cl,this.stencilZFail=Cl,this.stencilZPass=Cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){an(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){an(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new sn().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Is().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pn().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pn().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xr=new Wt,Jf=new Wt,hl=new Wt,fl=new Wt,sa=class{constructor(t=new Wt,e=new Wt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xr.copy(this.origin).addScaledVector(this.direction,e),xr.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Jf.copy(t).add(e).multiplyScalar(.5),hl.copy(e).sub(t).normalize(),fl.copy(this.origin).sub(Jf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(hl),a=fl.dot(this.direction),l=-fl.dot(hl),c=fl.lengthSq(),h=Math.abs(1-o*o),p,f,u,d;if(h>0)if(p=o*l-a,f=o*a-l,d=r*h,p>=0)if(f>=-d)if(f<=d){let x=1/h;p*=x,f*=x,u=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f<=-d?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c):f<=d?(p=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Jf).addScaledVector(hl,f),u}intersectSphere(t,e){if(t.radius<0)return null;xr.subVectors(t.center,this.origin);let i=xr.dot(this.direction),s=xr.dot(xr)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xr)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,f=t.y-o.y,u=t.z-o.z,d=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,E=i.y-o.y,F=i.z-o.z,D=Math.abs(l),U=Math.abs(c),R=Math.abs(h),b,T,$,Y,B,N,k,M,C,X,O,z;if(D>=U&&D>=R?($=l,N=p,C=d,z=g,l>=0?(b=c,T=h,Y=f,B=u,k=x,M=m,X=E,O=F):(b=h,T=c,Y=u,B=f,k=m,M=x,X=F,O=E)):U>=R?($=c,N=f,C=x,z=E,c>=0?(b=h,T=l,Y=u,B=p,k=m,M=d,X=F,O=g):(b=l,T=h,Y=p,B=u,k=d,M=m,X=g,O=F)):($=h,N=u,C=m,z=F,h>=0?(b=l,T=c,Y=p,B=f,k=d,M=x,X=g,O=E):(b=c,T=l,Y=f,B=p,k=x,M=d,X=E,O=g)),$===0)return null;let I=b/$,G=T/$,q=1/$,ut=Y-I*N,bt=B-G*N,it=k-I*C,Tt=M-G*C,mt=X-I*z,Ct=O-G*z,Ut=mt*Tt-Ct*it,at=ut*Ct-bt*mt,Dt=it*bt-Tt*ut;if(s){if(Ut<0||at<0||Dt<0)return null}else if((Ut<0||at<0||Dt<0)&&(Ut>0||at>0||Dt>0))return null;let Z=Ut+at+Dt;if(Z===0)return null;let ot=q*(Ut*N+at*C+Dt*z);return(Z>0?ot<0:ot>0)?null:this.at(ot/Z,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ui=class extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new sn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ks,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$d=new Nn,uo=new sa,ul=new tr,jd=new Wt,dl=new Wt,pl=new Wt,ml=new Wt,$f=new Wt,gl=new Wt,Kd=new Wt,xl=new Wt,Sn=class extends yi{constructor(t=new Kn,e=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){gl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],p=r[l];h!==0&&($f.fromBufferAttribute(p,t),o?gl.addScaledVector($f,h):gl.addScaledVector($f.sub(e),h))}e.add(gl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(r),uo.copy(t.ray).recast(t.near),!(ul.containsPoint(uo.origin)===!1&&(uo.intersectSphere(ul,jd)===null||uo.origin.distanceToSquared(jd)>(t.far-t.near)**2))&&($d.copy(r).invert(),uo.copy(t.ray).applyMatrix4($d),!(i.boundingBox!==null&&uo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,uo)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o[m.materialIndex],E=Math.max(m.start,u.start),F=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let D=E,U=F;D<U;D+=3){let R=a.getX(D),b=a.getX(D+1),T=a.getX(D+2);s=_l(this,g,t,i,c,h,p,R,b,T),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=d,g=x;m<g;m+=3){let E=a.getX(m),F=a.getX(m+1),D=a.getX(m+2);s=_l(this,o,t,i,c,h,p,E,F,D),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o[m.materialIndex],E=Math.max(m.start,u.start),F=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let D=E,U=F;D<U;D+=3){let R=D,b=D+1,T=D+2;s=_l(this,g,t,i,c,h,p,R,b,T),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=d,g=x;m<g;m+=3){let E=m,F=m+1,D=m+2;s=_l(this,o,t,i,c,h,p,E,F,D),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function W1(n,t,e,i,s,r,o,a){let l;if(t.side===Ni?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===$r,a),l===null)return null;xl.copy(a),xl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(xl);return c<e.near||c>e.far?null:{distance:c,point:xl.clone(),object:n}}function _l(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,dl),n.getVertexPosition(l,pl),n.getVertexPosition(c,ml);let h=W1(n,t,e,i,dl,pl,ml,Kd);if(h){let p=new Wt;Xr.getBarycoord(Kd,dl,pl,ml,p),s&&(h.uv=Xr.getInterpolatedAttribute(s,a,l,c,p,new Pn)),r&&(h.uv1=Xr.getInterpolatedAttribute(r,a,l,c,p,new Pn)),o&&(h.normal=Xr.getInterpolatedAttribute(o,a,l,c,p,new Wt),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Wt,materialIndex:0};Xr.getNormal(dl,pl,ml,f.normal),h.face=f,h.barycoord=p}return h}var hc=class extends Hi{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ci,h=Ci,p,f){super(null,o,a,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fc=class extends Ps{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yo=new Nn,Qd=new Nn,yl=[],tp=new Qs,X1=new Nn,Ja=new Sn,$a=new tr,er=class extends Sn{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,X1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yo),tp.copy(t.boundingBox).applyMatrix4(Yo),this.boundingBox.union(tp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yo),$a.copy(t.boundingSphere).applyMatrix4(Yo),this.boundingSphere.union($a)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ja.geometry=this.geometry,Ja.material=this.material,Ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(i),t.ray.intersectsSphere($a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yo),Qd.multiplyMatrices(i,Yo),Ja.matrixWorld=Qd,Ja.raycast(t,yl);for(let o=0,a=yl.length;o<a;o++){let l=yl[o];l.instanceId=r,l.object=this,e.push(l)}yl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new hc(new Float32Array(s*this.count),s,this.count,dh,vs));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},po=new tr,q1=new Pn(.5,.5),vl=new Wt,qr=class{constructor(t=new Is,e=new Is,i=new Is,s=new Is,r=new Is,o=new Is){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ys,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],u=r[7],d=r[8],x=r[9],m=r[10],g=r[11],E=r[12],F=r[13],D=r[14],U=r[15];if(s[0].setComponents(c-o,u-h,g-d,U-E).normalize(),s[1].setComponents(c+o,u+h,g+d,U+E).normalize(),s[2].setComponents(c+a,u+p,g+x,U+F).normalize(),s[3].setComponents(c-a,u-p,g-x,U-F).normalize(),i)s[4].setComponents(l,f,m,D).normalize(),s[5].setComponents(c-l,u-f,g-m,U-D).normalize();else if(s[4].setComponents(c-l,u-f,g-m,U-D).normalize(),e===ys)s[5].setComponents(c+l,u+f,g+m,U+D).normalize();else if(e===ta)s[5].setComponents(l,f,m,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),po.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),po.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(po)}intersectsSprite(t){po.center.set(0,0,0);let e=q1.distanceTo(t.center);return po.radius=.7071067811865476+e,po.applyMatrix4(t.matrixWorld),this.intersectsSphere(po)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(vl.x=s.normal.x>0?t.max.x:t.min.x,vl.y=s.normal.y>0?t.max.y:t.min.y,vl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ep=new Nn,Vl=class n{constructor(){this.coordinateSystem=ys,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ep.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new qr),i[s].setFromProjectionMatrix(ep,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ra=class extends Ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new sn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Hl=new Wt,Wl=new Wt,np=new Nn,ja=new sa,Ml=new tr,jf=new Wt,ip=new Wt,Xl=class extends yi{constructor(t=new Kn,e=new ra){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Hl.fromBufferAttribute(e,s-1),Wl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Hl.distanceTo(Wl);t.setAttribute("lineDistance",new gn(i,1))}else an("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,t.ray.intersectsSphere(Ml)===!1)return;np.copy(s).invert(),ja.copy(t.ray).applyMatrix4(np);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=u,m=d-1;x<m;x+=c){let g=h.getX(x),E=h.getX(x+1),F=bl(this,t,ja,l,g,E,x);F&&e.push(F)}if(this.isLineLoop){let x=h.getX(d-1),m=h.getX(u),g=bl(this,t,ja,l,x,m,d-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=u,m=d-1;x<m;x+=c){let g=bl(this,t,ja,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=bl(this,t,ja,l,d-1,u,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Hl.fromBufferAttribute(a,s),Wl.fromBufferAttribute(a,r),e.distanceSqToSegment(Hl,Wl,jf,ip)>i)return;jf.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(jf);if(!(c<t.near||c>t.far))return{distance:c,point:ip.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var sp=new Wt,rp=new Wt,oa=class extends Xl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)sp.fromBufferAttribute(e,s),rp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+sp.distanceTo(rp);t.setAttribute("lineDistance",new gn(i,1))}else an("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var mo=class extends Ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new sn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},op=new Nn,iu=new sa,Sl=new tr,wl=new Wt,aa=class extends yi{constructor(t=new Kn,e=new mo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sl.copy(i.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,t.ray.intersectsSphere(Sl)===!1)return;op.copy(s).invert(),iu.copy(t.ray).applyMatrix4(op);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,p=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let d=f,x=u;d<x;d++){let m=c.getX(d);wl.fromBufferAttribute(p,m),ap(wl,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let d=f,x=u;d<x;d++)wl.fromBufferAttribute(p,d),ap(wl,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ap(n,t,e,i,s,r,o){let a=iu.distanceSqToPoint(n);if(a<e){let l=new Wt;iu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var uc=class extends Hi{constructor(t=[],e=yo,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ca=class extends Hi{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vr=class extends Hi{constructor(t,e,i=Ns,s,r,o,a=Ci,l=Ci,c,h=yr,p=1){if(h!==yr&&h!==Sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new na(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},dc=class extends vr{constructor(t,e=Ns,i=yo,s,r,o=Ci,a=Ci,l,c=yr){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pc=class extends Hi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},la=class n extends Kn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],f=0,u=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new gn(c,3)),this.setAttribute("normal",new gn(h,3)),this.setAttribute("uv",new gn(p,2));function d(x,m,g,E,F,D,U,R,b,T,$){let Y=D/b,B=U/T,N=D/2,k=U/2,M=R/2,C=b+1,X=T+1,O=0,z=0,I=new Wt;for(let G=0;G<X;G++){let q=G*B-k;for(let ut=0;ut<C;ut++){let bt=ut*Y-N;I[x]=bt*E,I[m]=q*F,I[g]=M,c.push(I.x,I.y,I.z),I[x]=0,I[m]=0,I[g]=R>0?1:-1,h.push(I.x,I.y,I.z),p.push(ut/b),p.push(1-G/T),O+=1}}for(let G=0;G<T;G++)for(let q=0;q<b;q++){let ut=f+q+C*G,bt=f+q+C*(G+1),it=f+(q+1)+C*(G+1),Tt=f+(q+1)+C*G;l.push(ut,bt,Tt),l.push(bt,it,Tt),z+=6}a.addGroup(u,z,$),u+=z,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ls=class n extends Kn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,p=t/a,f=e/l,u=[],d=[],x=[],m=[];for(let g=0;g<h;g++){let E=g*f-o;for(let F=0;F<c;F++){let D=F*p-r;d.push(D,-E,0),x.push(0,0,1),m.push(F/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let E=0;E<a;E++){let F=E+c*g,D=E+c*(g+1),U=E+1+c*(g+1),R=E+1+c*g;u.push(F,D,R),u.push(D,U,R)}this.setIndex(u),this.setAttribute("position",new gn(d,3)),this.setAttribute("normal",new gn(x,3)),this.setAttribute("uv",new gn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var mc=class n extends Kn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new Wt,f=new Wt,u=[],d=[],x=[],m=[];for(let g=0;g<=i;g++){let E=[],F=g/i,D=o+F*a,U=t*Math.cos(D),R=Math.sqrt(t*t-U*U),b=0;g===0&&o===0?b=.5/e:g===i&&l===Math.PI&&(b=-.5/e);for(let T=0;T<=e;T++){let $=T/e,Y=s+$*r;p.x=-R*Math.cos(Y),p.y=U,p.z=R*Math.sin(Y),d.push(p.x,p.y,p.z),f.copy(p).normalize(),x.push(f.x,f.y,f.z),m.push($+b,1-F),E.push(c++)}h.push(E)}for(let g=0;g<i;g++)for(let E=0;E<e;E++){let F=h[g][E+1],D=h[g][E],U=h[g+1][E],R=h[g+1][E+1];(g!==0||o>0)&&u.push(F,D,R),(g!==i-1||l<Math.PI)&&u.push(D,U,R)}this.setIndex(u),this.setAttribute("position",new gn(d,3)),this.setAttribute("normal",new gn(x,3)),this.setAttribute("uv",new gn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Mo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(cp(s))s.isRenderTargetTexture?(an("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(cp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Bi(n){let t={};for(let e=0;e<n.length;e++){let i=Mo(n[e]);for(let s in i)t[s]=i[s]}return t}function cp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Y1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Du(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:In.workingColorSpace}var t0={clone:Mo,merge:Bi},Z1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hs=class extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z1,this.fragmentShader=J1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mo(t.uniforms),this.uniformsGroups=Y1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new sn().setHex(s.value);break;case"v2":this.uniforms[i].value=new Pn().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ti().fromArray(s.value);break;case"m3":this.uniforms[i].value=new mn().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Nn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ql=class extends hs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ds=class extends Ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new sn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new sn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new Pn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ks,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fs=class extends Ls{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new sn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new sn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new Pn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ks,this.combine=ah,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yl=class extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Al(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Yr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jl=class extends Yr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eu:r=t,a=2*e-i;break;case nu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case eu:o=t,l=2*i-e;break;case nu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,u=this._weightNext,d=(i-e)/(s-e),x=d*d,m=x*d,g=-f*m+2*f*x-f*d,E=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*d+1,F=(-1-u)*m+(1.5+u)*x+.5*d,D=u*m-u*x;for(let U=0;U!==a;++U)r[U]=g*o[h+U]+E*o[c+U]+F*o[l+U]+D*o[p+U];return r}},$l=class extends Yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),p=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*h;return r}},jl=class extends Yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kl=class extends Yr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let d=(i-e)/(s-e),x=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*d;return r}let f=a*2,u=t-1;for(let d=0;d!==a;++d){let x=o[c+d],m=o[l+d],g=u*f+d*2,E=p[g],F=p[g+1],D=t*f+d*2,U=h[D],R=h[D+1],b=j1(i,e,E,U,s);r[d]=e0(b,x,F,R,m)}return r}};function e0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function $1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function j1(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=e0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=$1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var us=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zo(e,this.TimeBufferType),this.values=Zo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Zo(t.times,Array),values:Zo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Al(t.settings)&&(i.settings={inTangents:Zo(t.settings.inTangents,Array),outTangents:Zo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Kl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qa:e=this.InterpolantFactoryMethodDiscrete;break;case Bl:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break;case Qf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return an("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return Bl;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return Qf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Al(this.settings)&&(lp(this.settings.inTangents,t),lp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Al(this.settings)&&(hp(this.settings.inTangents,t),hp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pn("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(pn("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){pn("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){pn("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&w1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){pn("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*i,f=p-i,u=p+i;for(let d=0;d!==i;++d){let x=e[p+d];if(x!==e[f+d]||x!==e[u+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,f=o*i;for(let u=0;u!==i;++u)e[f+u]=e[p+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function hp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}us.prototype.ValueTypeName="";us.prototype.TimeBufferType=Float32Array;us.prototype.ValueBufferType=Float32Array;us.prototype.DefaultInterpolation=Bl;var Zr=class extends us{constructor(t,e,i){super(t,e,i)}};Zr.prototype.ValueTypeName="bool";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=Qa;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends us{constructor(t,e,i,s){super(t,e,i,s)}};Ql.prototype.ValueTypeName="color";var th=class extends us{constructor(t,e,i,s){super(t,e,i,s)}};th.prototype.ValueTypeName="number";var eh=class extends Yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)js.slerpFlat(r,0,o,c-a,o,c,l);return r}},gc=class extends us{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new eh(this.times,this.values,this.getValueSize(),t)}};gc.prototype.ValueTypeName="quaternion";gc.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends us{constructor(t,e,i){super(t,e,i)}};Jr.prototype.ValueTypeName="string";Jr.prototype.ValueBufferType=Array;Jr.prototype.DefaultInterpolation=Qa;Jr.prototype.InterpolantFactoryMethodLinear=void 0;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends us{constructor(t,e,i,s){super(t,e,i,s)}};nh.prototype.ValueTypeName="vector";var ih=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let u=c[p],d=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},n0=new ih,sh=class{constructor(t){this.manager=t!==void 0?t:n0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=class extends yi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new sn(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xc=class extends ha{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new sn(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Kf=new Nn,fp=new Wt,up=new Wt,_c=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pn(512,512),this.mapType=Ki,this.map=null,this.mapPass=null,this.matrix=new Nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new Pn(1,1),this._viewportCount=1,this._viewports=[new ti(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fp.setFromMatrixPosition(t.matrixWorld),e.position.copy(fp),up.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(up),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Kf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Kf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ta||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Kf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Tl=new Wt,El=new js,Zs=new Wt,yc=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nn,this.projectionMatrix=new Nn,this.projectionMatrixInverse=new Nn,this.coordinateSystem=ys,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Tl,El,Zs),Zs.x===1&&Zs.y===1&&Zs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,El,Zs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Tl,El,Zs),Zs.x===1&&Zs.y===1&&Zs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,El,Zs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wr=new Wt,dp=new Pn,pp=new Pn,Di=class extends yc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ic*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(If*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ic*2*Math.atan(Math.tan(If*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wr.x,Wr.y).multiplyScalar(-t/Wr.z),Wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wr.x,Wr.y).multiplyScalar(-t/Wr.z)}getViewSize(t,e){return this.getViewBounds(t,dp,pp),e.subVectors(pp,dp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(If*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},su=class extends _c{constructor(){super(new Di(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=ic*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},vc=class extends ha{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new su}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Mc=class extends yc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ru=class extends _c{constructor(){super(new Mc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fa=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.shadow=new ru}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Jo=-90,$o=1,ua=class extends yi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Di(Jo,$o,t,e);s.layers=this.layers,this.add(s);let r=new Di(Jo,$o,t,e);r.layers=this.layers,this.add(r);let o=new Di(Jo,$o,t,e);o.layers=this.layers,this.add(o);let a=new Di(Jo,$o,t,e);a.layers=this.layers,this.add(a);let l=new Di(Jo,$o,t,e);l.layers=this.layers,this.add(l);let c=new Di(Jo,$o,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ys)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,f,u),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},rh=class extends Di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nu="\\[\\]\\.:\\/",K1=new RegExp("["+Nu+"]","g"),Uu="[^"+Nu+"]",Q1="[^"+Nu.replace("\\.","")+"]",tm=/((?:WC+[\/:])*)/.source.replace("WC",Uu),em=/(WCOD+)?/.source.replace("WCOD",Q1),nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),sm=new RegExp("^"+tm+em+nm+im+"$"),rm=["material","materials","bones","map"],ou=class{constructor(t,e,i){let s=i||jn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},jn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K1,"")}static parseTrackName(t){let e=sm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);rm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){an("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){pn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){pn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){pn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;pn("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){pn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jn.Composite=ou;jn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jn.prototype.GetterByBindingType=[jn.prototype._getValue_direct,jn.prototype._getValue_array,jn.prototype._getValue_arrayElement,jn.prototype._getValue_toArray];jn.prototype.SetterByBindingTypeAndVersioning=[[jn.prototype._setValue_direct,jn.prototype._setValue_direct_setNeedsUpdate,jn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jn.prototype._setValue_array,jn.prototype._setValue_array_setNeedsUpdate,jn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jn.prototype._setValue_arrayElement,jn.prototype._setValue_arrayElement_setNeedsUpdate,jn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jn.prototype._setValue_fromArray,jn.prototype._setValue_fromArray_setNeedsUpdate,jn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hy=new Float32Array(1);var Gu=class Gu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Gu.prototype.isMatrix2=!0;var au=Gu;function Fu(n,t,e,i){let s=om(i);switch(e){case Au:return n*t;case dh:return n*t/s.components*s.byteLength;case ph:return n*t/s.components*s.byteLength;case jr:return n*t*2/s.components*s.byteLength;case mh:return n*t*2/s.components*s.byteLength;case Tu:return n*t*3/s.components*s.byteLength;case Fs:return n*t*4/s.components*s.byteLength;case gh:return n*t*4/s.components*s.byteLength;case Sc:case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ac:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _h:case vh:return Math.max(n,16)*Math.max(t,8)/4;case xh:case yh:return Math.max(n,8)*Math.max(t,8)/2;case Mh:case bh:case wh:case Ah:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sh:case Ec:case Th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case kh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case zh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gh:case Vh:case Hh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wh:case Xh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Rc:case qh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function om(n){switch(n){case Ki:case Mu:return{byteLength:1,components:1};case xa:case bu:case Us:return{byteLength:2,components:1};case fh:case uh:return{byteLength:2,components:4};case Ns:case hh:case vs:return{byteLength:4,components:1};case Su:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?an("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function w0(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function cm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,h);else{p.sort((u,d)=>u.start-d.start);let f=0;for(let u=1;u<p.length;u++){let d=p[f],x=p[u];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++f,p[f]=x)}p.length=f+1;for(let u=0,d=p.length;u<d;u++){let x=p[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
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
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lm=`#define PI 3.141592653589793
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
} // validated`,Dm=`vec3 transformedNormal = objectNormal;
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
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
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
#endif`,og=`uniform sampler2D dfgLUT;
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
}`,ag=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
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
#endif`,Lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yg=`float getShadowMask() {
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
}`,Zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n2=`#ifdef USE_TRANSMISSION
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
#endif`,i2=`#ifdef USE_TRANSMISSION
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
#endif`,s2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l2=`uniform sampler2D t2D;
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
}`,h2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f2=`uniform float backgroundBlurriness;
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
}`,u2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p2=`#include <common>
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
}`,m2=`#if DEPTH_PACKING == 3200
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
}`,g2=`#define DISTANCE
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
}`,x2=`#define DISTANCE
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
}`,_2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v2=`uniform float scale;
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
}`,M2=`uniform vec3 diffuse;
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
}`,b2=`#include <common>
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
}`,S2=`uniform vec3 diffuse;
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
}`,w2=`#define LAMBERT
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
}`,A2=`#define LAMBERT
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
}`,T2=`#define MATCAP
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
}`,E2=`#define MATCAP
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
}`,R2=`#define NORMAL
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
}`,C2=`#define NORMAL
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
}`,I2=`#define PHONG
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
}`,P2=`#define PHONG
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
}`,L2=`#define STANDARD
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
}`,D2=`#define STANDARD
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
}`,N2=`#define TOON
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
}`,U2=`#define TOON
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
}`,F2=`uniform float size;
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
}`,O2=`uniform vec3 diffuse;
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
}`,B2=`#include <common>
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
}`,k2=`uniform vec3 color;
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
}`,z2=`uniform float rotation;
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
}`,G2=`uniform vec3 diffuse;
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
}`,_n={alphahash_fragment:lm,alphahash_pars_fragment:hm,alphamap_fragment:fm,alphamap_pars_fragment:um,alphatest_fragment:dm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:xm,batching_vertex:_m,begin_vertex:ym,beginnormal_vertex:vm,bsdfs:Mm,iridescence_fragment:bm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Am,clipping_planes_pars_vertex:Tm,clipping_planes_vertex:Em,color_fragment:Rm,color_pars_fragment:Cm,color_pars_vertex:Im,color_vertex:Pm,common:Lm,defaultnormal_vertex:Dm,displacementmap_pars_vertex:Nm,displacementmap_vertex:Um,emissivemap_fragment:Fm,emissivemap_pars_fragment:Om,colorspace_fragment:Bm,colorspace_pars_fragment:km,envmap_fragment:zm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Vm,envmap_pars_vertex:Hm,envmap_physical_pars_fragment:tg,envmap_vertex:Wm,fog_vertex:Xm,fog_pars_vertex:qm,fog_fragment:Ym,fog_pars_fragment:Zm,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:$m,lights_lambert_fragment:jm,lights_lambert_pars_fragment:Km,lights_pars_begin:Qm,lights_toon_fragment:eg,lights_toon_pars_fragment:ng,lights_phong_fragment:ig,lights_phong_pars_fragment:sg,lights_physical_fragment:rg,lights_physical_pars_fragment:og,lights_fragment_begin:ag,lights_fragment_maps:cg,lights_fragment_end:lg,lightprobes_pars_fragment:hg,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:xg,map_particle_pars_fragment:_g,metalnessmap_fragment:yg,metalnessmap_pars_fragment:vg,morphinstance_vertex:Mg,morphcolor_vertex:bg,morphnormal_vertex:Sg,morphtarget_pars_vertex:wg,morphtarget_vertex:Ag,normal_fragment_begin:Tg,normal_fragment_maps:Eg,normal_pars_fragment:Rg,normal_pars_vertex:Cg,normal_vertex:Ig,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Lg,clearcoat_normal_fragment_maps:Dg,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Ug,opaque_fragment:Fg,packing:Og,premultiplied_alpha_fragment:Bg,project_vertex:kg,dithering_fragment:zg,dithering_pars_fragment:Gg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:Xg,shadowmap_vertex:qg,shadowmask_pars_fragment:Yg,skinbase_vertex:Zg,skinning_pars_vertex:Jg,skinning_vertex:$g,skinnormal_vertex:jg,specularmap_fragment:Kg,specularmap_pars_fragment:Qg,tonemapping_fragment:t2,tonemapping_pars_fragment:e2,transmission_fragment:n2,transmission_pars_fragment:i2,uv_pars_fragment:s2,uv_pars_vertex:r2,uv_vertex:o2,worldpos_vertex:a2,background_vert:c2,background_frag:l2,backgroundCube_vert:h2,backgroundCube_frag:f2,cube_vert:u2,cube_frag:d2,depth_vert:p2,depth_frag:m2,distance_vert:g2,distance_frag:x2,equirect_vert:_2,equirect_frag:y2,linedashed_vert:v2,linedashed_frag:M2,meshbasic_vert:b2,meshbasic_frag:S2,meshlambert_vert:w2,meshlambert_frag:A2,meshmatcap_vert:T2,meshmatcap_frag:E2,meshnormal_vert:R2,meshnormal_frag:C2,meshphong_vert:I2,meshphong_frag:P2,meshphysical_vert:L2,meshphysical_frag:D2,meshtoon_vert:N2,meshtoon_frag:U2,points_vert:F2,points_frag:O2,shadow_vert:B2,shadow_frag:k2,sprite_vert:z2,sprite_frag:G2},Ge={common:{diffuse:{value:new sn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mn},alphaMap:{value:null},alphaMapTransform:{value:new mn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mn}},envmap:{envMap:{value:null},envMapRotation:{value:new mn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mn},normalScale:{value:new Pn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new sn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new sn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mn},alphaTest:{value:0},uvTransform:{value:new mn}},sprite:{diffuse:{value:new sn(16777215)},opacity:{value:1},center:{value:new Pn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mn},alphaMap:{value:null},alphaMapTransform:{value:new mn},alphaTest:{value:0}}},sr={basic:{uniforms:Bi([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:_n.meshbasic_vert,fragmentShader:_n.meshbasic_frag},lambert:{uniforms:Bi([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new sn(0)},envMapIntensity:{value:1}}]),vertexShader:_n.meshlambert_vert,fragmentShader:_n.meshlambert_frag},phong:{uniforms:Bi([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new sn(0)},specular:{value:new sn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_n.meshphong_vert,fragmentShader:_n.meshphong_frag},standard:{uniforms:Bi([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new sn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_n.meshphysical_vert,fragmentShader:_n.meshphysical_frag},toon:{uniforms:Bi([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new sn(0)}}]),vertexShader:_n.meshtoon_vert,fragmentShader:_n.meshtoon_frag},matcap:{uniforms:Bi([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:_n.meshmatcap_vert,fragmentShader:_n.meshmatcap_frag},points:{uniforms:Bi([Ge.points,Ge.fog]),vertexShader:_n.points_vert,fragmentShader:_n.points_frag},dashed:{uniforms:Bi([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_n.linedashed_vert,fragmentShader:_n.linedashed_frag},depth:{uniforms:Bi([Ge.common,Ge.displacementmap]),vertexShader:_n.depth_vert,fragmentShader:_n.depth_frag},normal:{uniforms:Bi([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:_n.meshnormal_vert,fragmentShader:_n.meshnormal_frag},sprite:{uniforms:Bi([Ge.sprite,Ge.fog]),vertexShader:_n.sprite_vert,fragmentShader:_n.sprite_frag},background:{uniforms:{uvTransform:{value:new mn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_n.background_vert,fragmentShader:_n.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mn}},vertexShader:_n.backgroundCube_vert,fragmentShader:_n.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_n.cube_vert,fragmentShader:_n.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_n.equirect_vert,fragmentShader:_n.equirect_frag},distance:{uniforms:Bi([Ge.common,Ge.displacementmap,{referencePosition:{value:new Wt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_n.distance_vert,fragmentShader:_n.distance_frag},shadow:{uniforms:Bi([Ge.lights,Ge.fog,{color:{value:new sn(0)},opacity:{value:1}}]),vertexShader:_n.shadow_vert,fragmentShader:_n.shadow_frag}};sr.physical={uniforms:Bi([sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mn},clearcoatNormalScale:{value:new Pn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mn},sheen:{value:0},sheenColor:{value:new sn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mn},transmissionSamplerSize:{value:new Pn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mn},attenuationDistance:{value:0},attenuationColor:{value:new sn(0)},specularColor:{value:new sn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mn},anisotropyVector:{value:new Pn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mn}}]),vertexShader:_n.meshphysical_vert,fragmentShader:_n.meshphysical_frag};var Yh={r:0,b:0,g:0},V2=new Nn,A0=new mn;A0.set(-1,0,0,0,1,0,0,0,1);function H2(n,t,e,i,s,r){let o=new sn(0),a=s===!0?0:1,l,c,h=null,p=0,f=null;function u(E){let F=E.isScene===!0?E.background:null;if(F&&F.isTexture){let D=E.backgroundBlurriness>0;F=t.get(F,D)}return F}function d(E){let F=!1,D=u(E);D===null?m(o,a):D&&D.isColor&&(m(D,1),F=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?e.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||F)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(E,F){let D=u(F);D&&D.isCubeTexture?(c===void 0&&(c=new Sn(new la(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:Mo(sr.backgroundCube.uniforms),vertexShader:sr.backgroundCube.vertexShader,fragmentShader:sr.backgroundCube.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(U,R,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=D,c.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V2.makeRotationFromEuler(F.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(A0),c.material.toneMapped=In.getTransfer(D.colorSpace)!==zn,(h!==D||p!==D.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=D,p=D.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new Sn(new ls(2,2),new hs({name:"BackgroundMaterial",uniforms:Mo(sr.background.uniforms),vertexShader:sr.background.vertexShader,fragmentShader:sr.background.fragmentShader,side:$r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,l.material.toneMapped=In.getTransfer(D.colorSpace)!==zn,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(h!==D||p!==D.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=D,p=D.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,F){E.getRGB(Yh,Du(n)),e.buffers.color.setClear(Yh.r,Yh.g,Yh.b,F,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,F=1){o.set(E),a=F,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,m(o,a)},render:d,addToRenderList:x,dispose:g}}function W2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(B,N,k,M,C){let X=!1,O=p(B,M,k,N);r!==O&&(r=O,c(r.object)),X=u(B,M,k,C),X&&d(B,M,k,C),C!==null&&t.update(C,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,D(B,N,k,M),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function p(B,N,k,M){let C=M.wireframe===!0,X=i[N.id];X===void 0&&(X={},i[N.id]=X);let O=B.isInstancedMesh===!0?B.id:0,z=X[O];z===void 0&&(z={},X[O]=z);let I=z[k.id];I===void 0&&(I={},z[k.id]=I);let G=I[C];return G===void 0&&(G=f(l()),I[C]=G),G}function f(B){let N=[],k=[],M=[];for(let C=0;C<e;C++)N[C]=0,k[C]=0,M[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:M,object:B,attributes:{},index:null}}function u(B,N,k,M){let C=r.attributes,X=N.attributes,O=0,z=k.getAttributes();for(let I in z)if(z[I].location>=0){let q=C[I],ut=X[I];if(ut===void 0&&(I==="instanceMatrix"&&B.instanceMatrix&&(ut=B.instanceMatrix),I==="instanceColor"&&B.instanceColor&&(ut=B.instanceColor)),q===void 0||q.attribute!==ut||ut&&q.data!==ut.data)return!0;O++}return r.attributesNum!==O||r.index!==M}function d(B,N,k,M){let C={},X=N.attributes,O=0,z=k.getAttributes();for(let I in z)if(z[I].location>=0){let q=X[I];q===void 0&&(I==="instanceMatrix"&&B.instanceMatrix&&(q=B.instanceMatrix),I==="instanceColor"&&B.instanceColor&&(q=B.instanceColor));let ut={};ut.attribute=q,q&&q.data&&(ut.data=q.data),C[I]=ut,O++}r.attributes=C,r.attributesNum=O,r.index=M}function x(){let B=r.newAttributes;for(let N=0,k=B.length;N<k;N++)B[N]=0}function m(B){g(B,0)}function g(B,N){let k=r.newAttributes,M=r.enabledAttributes,C=r.attributeDivisors;k[B]=1,M[B]===0&&(n.enableVertexAttribArray(B),M[B]=1),C[B]!==N&&(n.vertexAttribDivisor(B,N),C[B]=N)}function E(){let B=r.newAttributes,N=r.enabledAttributes;for(let k=0,M=N.length;k<M;k++)N[k]!==B[k]&&(n.disableVertexAttribArray(k),N[k]=0)}function F(B,N,k,M,C,X,O){O===!0?n.vertexAttribIPointer(B,N,k,C,X):n.vertexAttribPointer(B,N,k,M,C,X)}function D(B,N,k,M){x();let C=M.attributes,X=k.getAttributes(),O=N.defaultAttributeValues;for(let z in X){let I=X[z];if(I.location>=0){let G=C[z];if(G===void 0&&(z==="instanceMatrix"&&B.instanceMatrix&&(G=B.instanceMatrix),z==="instanceColor"&&B.instanceColor&&(G=B.instanceColor)),G!==void 0){let q=G.normalized,ut=G.itemSize,bt=t.get(G);if(bt===void 0)continue;let it=bt.buffer,Tt=bt.type,mt=bt.bytesPerElement,Ct=Tt===n.INT||Tt===n.UNSIGNED_INT||G.gpuType===hh;if(G.isInterleavedBufferAttribute){let Ut=G.data,at=Ut.isInterleavedBuffer===!0?Ut.stride:Ut.itemSize,Dt=G.offset;if(Ut.isInstancedInterleavedBuffer||Ut.isInstancedBufferAttribute){for(let Z=0;Z<I.locationSize;Z++)g(I.location+Z,Ut.meshPerAttribute);B.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let Z=0;Z<I.locationSize;Z++)m(I.location+Z);n.bindBuffer(n.ARRAY_BUFFER,it);for(let Z=0;Z<I.locationSize;Z++)F(I.location+Z,ut/I.locationSize,Tt,q,at*mt,(Dt+ut/I.locationSize*Z)*mt,Ct)}else{if(G.isInstancedBufferAttribute){for(let Ut=0;Ut<I.locationSize;Ut++)g(I.location+Ut,G.meshPerAttribute);B.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Ut=0;Ut<I.locationSize;Ut++)m(I.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,it);for(let Ut=0;Ut<I.locationSize;Ut++)F(I.location+Ut,ut/I.locationSize,Tt,q,ut*mt,ut/I.locationSize*Ut*mt,Ct)}}else if(O!==void 0){let q=O[z];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(I.location,q);break;case 3:n.vertexAttrib3fv(I.location,q);break;case 4:n.vertexAttrib4fv(I.location,q);break;default:n.vertexAttrib1fv(I.location,q)}}}}E()}function U(){$();for(let B in i){let N=i[B];for(let k in N){let M=N[k];for(let C in M){let X=M[C];for(let O in X)h(X[O].object),delete X[O];delete M[C]}}delete i[B]}}function R(B){if(i[B.id]===void 0)return;let N=i[B.id];for(let k in N){let M=N[k];for(let C in M){let X=M[C];for(let O in X)h(X[O].object),delete X[O];delete M[C]}}delete i[B.id]}function b(B){for(let N in i){let k=i[N];for(let M in k){let C=k[M];if(C[B.id]===void 0)continue;let X=C[B.id];for(let O in X)h(X[O].object),delete X[O];delete C[B.id]}}}function T(B){for(let N in i){let k=i[N],M=B.isInstancedMesh===!0?B.id:0,C=k[M];if(C!==void 0){for(let X in C){let O=C[X];for(let z in O)h(O[z].object),delete O[z];delete C[X]}delete k[M],Object.keys(k).length===0&&delete i[N]}}}function $(){Y(),o=!0,r!==s&&(r=s,c(r.object))}function Y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:$,resetDefaultState:Y,dispose:U,releaseStatesOfGeometry:R,releaseStatesOfObject:T,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function X2(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function q2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Fs&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let T=b===Us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Ki&&b!==vs&&!T&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(an("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&an("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&an("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),F=n.getParameter(n.MAX_VARYING_VECTORS),D=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:E,maxVaryings:F,maxFragmentUniforms:D,maxSamples:U,samples:R}}function Y2(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Is,a=new mn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||i!==0||s;return s=f,i=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,u){let d=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,g=n.get(p);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let E=r?0:i,F=E*4,D=g.clippingState||null;l.value=D,D=h(d,f,F,u);for(let U=0;U!==F;++U)D[U]=e[U];g.clippingState=D,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,f,u,d){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,d!==!0||m===null){let g=u+x*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<g)&&(m=new Float32Array(g));for(let F=0,D=u;F!==x;++F,D+=4)o.copy(p[F]).applyMatrix4(E,a),o.normal.toArray(m,D),m[D+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Dc=class extends cs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new uc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new la(5,5,5),r=new hs({name:"CubemapFromEquirect",uniforms:Mo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ni,blending:xo});r.uniforms.tEquirect.value=e;let o=new Sn(s,r),a=e.minFilter;return e.minFilter===br&&(e.minFilter=Vi),new ua(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},i0=256,Z2=3,J2=20,T0=256,E0=16,$2=3,j2=new Wt,K2=new sn,Jh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ua(1,10,null),this._boxMesh=new Sn(new la(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=j2}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(K2));let m=new ua(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=o0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(i0,Kp(t))}_fromTexture(t,e){t.mapping===yo||t.mapping===ma?this._setSize(t.image.length===0?i0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=s0(t,!1,!1),i=Math.log2(t)-Z2;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=s0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===yo||t.mapping===ma?(this._cubemapMaterial===null&&(this._cubemapMaterial=o0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Q2(),this._integrationMaterial=tx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/E0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-$2)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(T0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ex());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function s0(n,t,e){return new Dc(n,{minFilter:br,generateMipmaps:t,type:Us,colorSpace:tc,depthBuffer:e})}function Nc(n,t,e){return new hs({name:n,uniforms:t,vertexShader:_n.cube_vert,fragmentShader:e,side:Ni,blending:xo,depthTest:!1,depthWrite:!1})}function Q2(){return Nc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${T0}u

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
	`)}function tx(){return Nc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:E0}},`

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
	`)}function ex(){return Nc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J2}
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
	`)}function r0(){return Nc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function o0(){return Nc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===ga||u===ch)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new Dc(d.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,d=u===ga||u===ch,x=u===yo||u===ma;if(d||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Jh(n)),m=d?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let E=f.image;return d&&E&&E.height>0||x&&E&&l(E)?(i===null&&(i=new Jh(n)),m=d?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===ga?f.mapping=yo:u===ch&&(f.mapping=ma),f}function l(f){let u=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&u++;return u===d}function c(f){let u=f.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function ix(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ka("WebGLRenderer: "+i+" extension not supported."),s}}}function sx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function p(d){let x=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let E=x!==null?x.array.length:m.array.length/3-1,F=m.count>=65535?lc:cc,D=new F(Math.ceil(E/3)*6,1),U=D.array;if(x!==null){let b=x.array;g=x.version;for(let T=0,$=0;T<E;T+=3){let Y=b[T+0],B=b[T+1],N=b[T+2];U[$++]=Y,U[$++]=B,U[$++]=B,U[$++]=N,U[$++]=N,U[$++]=Y}}else{g=m.version;for(let b=0,T=0;b<E;b+=3){let $=b+0,Y=b+1,B=b+2;U[T++]=$,U[T++]=Y,U[T++]=Y,U[T++]=B,U[T++]=B,U[T++]=$}}D.version=g;let R=r.get(d);R&&t.remove(R),r.set(d,D)}function f(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&p(d)}else p(d);return r.get(d)}function u(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function rx(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*o),e.update(f,i,1)}function c(p,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,p*o,u),e.update(f,i,u))}function h(p,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ox(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:pn("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ax(n,t,e){let i=new WeakMap,s=new ti;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==p){let $=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",$)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],F=0;u===!0&&(F=1),d===!0&&(F=2),x===!0&&(F=3);let D=a.attributes.position.count*F,U=1;D>t.maxTextureSize&&(U=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);let R=new Float32Array(D*U*4*p),b=new sc(R,D,U,p);b.type=vs,b.needsUpdate=!0;let T=F*4;for(let Y=0;Y<p;Y++){let B=m[Y],N=g[Y],k=E[Y],M=D*U*4*Y;for(let C=0;C<B.count;C++){let X=C*T;u===!0&&(s.fromBufferAttribute(B,C),R[M+X+0]=s.x,R[M+X+1]=s.y,R[M+X+2]=s.z,R[M+X+3]=0),d===!0&&(s.fromBufferAttribute(N,C),R[M+X+4]=s.x,R[M+X+5]=s.y,R[M+X+6]=s.z,R[M+X+7]=0),x===!0&&(s.fromBufferAttribute(k,C),R[M+X+8]=s.x,R[M+X+9]=s.y,R[M+X+10]=s.z,R[M+X+11]=k.itemSize===4?s.w:1)}}f={count:p,texture:b,size:new Pn(D,U)},i.set(a,f),a.addEventListener("dispose",$)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let d=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function cx(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var lx={[du]:"LINEAR_TONE_MAPPING",[pu]:"REINHARD_TONE_MAPPING",[mu]:"CINEON_TONE_MAPPING",[gu]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[yu]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function hx(n,t,e,i,s,r){let o=new cs(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Kn;h.setAttribute("position",new gn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gn([0,2,0,0,2,0],2));let p=new ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Sn(h,p),u=new Mc(-1,1,1,-1,0,1),d=null,x=null,m=!1,g,E=null,F=[],D=!1;this.setSize=function(U,R){o.setSize(U,R),a!==null&&a.setSize(U,R),l!==null&&l.setSize(U,R);for(let b=0;b<F.length;b++){let T=F[b];T.setSize&&T.setSize(U,R)}},this.setEffects=function(U){F=U,D=F.length>0&&F[0].isRenderPass===!0;let R=o.width,b=o.height;F.length>0&&a===null&&(a=new cs(R,b,{type:Us,depthBuffer:!1,stencilBuffer:!1}),l=new cs(R,b,{type:Us,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&F.some($=>$.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new vr(R,b),r===!0&&(c.format=Sr,c.type=vo)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let $=0;$<F.length;$++){let Y=F[$];Y.setSize&&Y.setSize(R,b),T&&Y.needsDepthTexture===!0&&Y.setDepthTexture&&Y.setDepthTexture(c)}},this.begin=function(U,R){if(m||U.toneMapping===nr&&F.length===0)return!1;if(E=R,R!==null){let b=R.width,T=R.height;(o.width!==b||o.height!==T)&&this.setSize(b,T)}return D===!1&&U.setRenderTarget(o),g=U.toneMapping,U.toneMapping=nr,!0},this.hasRenderPass=function(){return D},this.end=function(U,R){U.toneMapping=g,m=!0;let b=o,T=a;for(let $=0;$<F.length;$++){let Y=F[$];Y.enabled!==!1&&(Y.render(U,T,b,R),Y.needsSwap!==!1&&(b=T,T=T===a?l:a))}if(d!==U.outputColorSpace||x!==U.toneMapping){d=U.outputColorSpace,x=U.toneMapping,p.defines={},In.getTransfer(d)===zn&&(p.defines.SRGB_TRANSFER="");let $=lx[x];$&&(p.defines[$]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=b.texture,U.setRenderTarget(E),U.render(f,u),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var R0=new Hi,C0=new vr(1,1),I0=new dc(1),P0=new sc,L0=new Gl,D0=new uc,a0=[],c0=[],l0=new Float32Array(16),h0=new Float32Array(9),f0=new Float32Array(4);function ya(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=a0[s];if(r===void 0&&(r=new Float32Array(s),a0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Si(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function wi(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jh(n,t){let e=c0[t];e===void 0&&(e=new Int32Array(t),c0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function fx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Si(e,t))return;n.uniform2fv(this.addr,t),wi(e,t)}}function dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Si(e,t))return;n.uniform3fv(this.addr,t),wi(e,t)}}function px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Si(e,t))return;n.uniform4fv(this.addr,t),wi(e,t)}}function mx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Si(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),wi(e,t)}else{if(Si(e,i))return;f0.set(i),n.uniformMatrix2fv(this.addr,!1,f0),wi(e,i)}}function gx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Si(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),wi(e,t)}else{if(Si(e,i))return;h0.set(i),n.uniformMatrix3fv(this.addr,!1,h0),wi(e,i)}}function xx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Si(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),wi(e,t)}else{if(Si(e,i))return;l0.set(i),n.uniformMatrix4fv(this.addr,!1,l0),wi(e,i)}}function _x(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Si(e,t))return;n.uniform2iv(this.addr,t),wi(e,t)}}function vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Si(e,t))return;n.uniform3iv(this.addr,t),wi(e,t)}}function Mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Si(e,t))return;n.uniform4iv(this.addr,t),wi(e,t)}}function bx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Si(e,t))return;n.uniform2uiv(this.addr,t),wi(e,t)}}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Si(e,t))return;n.uniform3uiv(this.addr,t),wi(e,t)}}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Si(e,t))return;n.uniform4uiv(this.addr,t),wi(e,t)}}function Kh(n){return n.version===0&&(n.compareFunction=Cu,n.needsUpdate=!0),n}function Tx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Kh(C0):r=R0,e.setTexture2D(t||r,s)}function Ex(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||L0,s)}function Rx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Kh(I0):r=D0,e.setTextureCube(t||r,s)}function Cx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||P0,s)}function Ix(n){switch(n){case 5126:return fx;case 35664:return ux;case 35665:return dx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return vx;case 35669:case 35673:return Mx;case 5125:return bx;case 36294:return Sx;case 36295:return wx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}function Px(n,t){n.uniform1fv(this.addr,t)}function Lx(n,t){let e=ya(t,this.size,2);n.uniform2fv(this.addr,e)}function Dx(n,t){let e=ya(t,this.size,3);n.uniform3fv(this.addr,e)}function Nx(n,t){let e=ya(t,this.size,4);n.uniform4fv(this.addr,e)}function Ux(n,t){let e=ya(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fx(n,t){let e=ya(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ox(n,t){let e=ya(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Bx(n,t){n.uniform1iv(this.addr,t)}function kx(n,t){n.uniform2iv(this.addr,t)}function zx(n,t){n.uniform3iv(this.addr,t)}function Gx(n,t){n.uniform4iv(this.addr,t)}function Vx(n,t){n.uniform1uiv(this.addr,t)}function Hx(n,t){n.uniform2uiv(this.addr,t)}function Wx(n,t){n.uniform3uiv(this.addr,t)}function Xx(n,t){n.uniform4uiv(this.addr,t)}function qx(n,t,e){let i=this.cache,s=t.length,r=jh(e,s);Si(i,r)||(n.uniform1iv(this.addr,r),wi(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Kh(C0):o=R0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Yx(n,t,e){let i=this.cache,s=t.length,r=jh(e,s);Si(i,r)||(n.uniform1iv(this.addr,r),wi(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||L0,r[o])}function Zx(n,t,e){let i=this.cache,s=t.length,r=jh(e,s);Si(i,r)||(n.uniform1iv(this.addr,r),wi(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Kh(I0):o=D0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Jx(n,t,e){let i=this.cache,s=t.length,r=jh(e,s);Si(i,r)||(n.uniform1iv(this.addr,r),wi(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||P0,r[o])}function $x(n){switch(n){case 5126:return Px;case 35664:return Lx;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return kx;case 35668:case 35672:return zx;case 35669:case 35673:return Gx;case 5125:return Vx;case 36294:return Hx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}var Wu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ix(e.type)}},Xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$x(e.type)}},qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function u0(n,t){n.seq.push(t),n.map[t.id]=t}function jx(n,t,e){let i=n.name,s=i.length;for(Vu.lastIndex=0;;){let r=Vu.exec(i),o=Vu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){u0(e,c===void 0?new Wu(a,n,t):new Xu(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new qu(a),u0(e,p)),e=p}}}var _a=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);jx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function d0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Kx=37297,Qx=0;function t_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var p0=new mn;function e_(n){In._getMatrix(p0,In.workingColorSpace,n);let t=`mat3( ${p0.elements.map(e=>e.toFixed(4))} )`;switch(In.getTransfer(n)){case ec:return[t,"LinearTransferOETF"];case zn:return[t,"sRGBTransferOETF"];default:return an("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function m0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+t_(n.getShaderSource(t),a)}else return r}function n_(n,t){let e=e_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i_={[du]:"Linear",[pu]:"Reinhard",[mu]:"Cineon",[gu]:"ACESFilmic",[_u]:"AgX",[yu]:"Neutral",[xu]:"Custom"};function s_(n,t){let e=i_[t];return e===void 0?(an("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zh=new Wt;function r_(){In.getLuminanceCoefficients(Zh);let n=Zh.x.toFixed(4),t=Zh.y.toFixed(4),e=Zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lc).join(`
`)}function a_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function c_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Lc(n){return n!==""}function g0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function x0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(n){return n.replace(l_,h_)}function h_(n,t){let e=_n[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yu(e)}var f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(n){return n.replace(f_,u_)}function u_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function y0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var d_={[go]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function p_(n){return d_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m_={[ma]:"ENVMAP_MODE_REFRACTION"};function g_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":m_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x_={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Fp]:"ENVMAP_BLENDING_MIX",[Op]:"ENVMAP_BLENDING_ADD"};function __(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":x_[n.combine]||"ENVMAP_BLENDING_NONE"}function y_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=p_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g_(e),p=__(e),f=o_(e),u=a_(r),d=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Lc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Lc).join(`
`),m.length>0&&(m+=`
`)):(x=[y0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lc).join(`
`),m=[y0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==nr?"#define TONE_MAPPING":"",e.toneMapping!==nr?_n.tonemapping_pars_fragment:"",e.toneMapping!==nr?s_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_n.colorspace_pars_fragment,n_("linearToOutputTexel",e.outputColorSpace),r_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lc).join(`
`)),o=Yu(o),o=g0(o,e),o=x0(o,e),a=Yu(a),a=g0(a,e),a=x0(a,e),o=_0(o),a=_0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=g+x+o,F=g+m+a,D=d0(s,s.VERTEX_SHADER,E),U=d0(s,s.FRAGMENT_SHADER,F);s.attachShader(d,D),s.attachShader(d,U),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function R(Y){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(D)||"",k=s.getShaderInfoLog(U)||"",M=B.trim(),C=N.trim(),X=k.trim(),O=!0,z=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,D,U);else{let I=m0(s,D,"vertex"),G=m0(s,U,"fragment");pn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+Y.name+`
Material Type: `+Y.type+`

Program Info Log: `+M+`
`+I+`
`+G)}else M!==""?an("WebGLProgram: Program Info Log:",M):(C===""||X==="")&&(z=!1);z&&(Y.diagnostics={runnable:O,programLog:M,vertexShader:{log:C,prefix:x},fragmentShader:{log:X,prefix:m}})}s.deleteShader(D),s.deleteShader(U),b=new _a(s,d),T=c_(s,d)}let b;this.getUniforms=function(){return b===void 0&&R(this),b};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let $=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=s.getProgramParameter(d,Kx)),$},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=D,this.fragmentShader=U,this}var v_=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ju(t),e.set(t,i)),i}},Ju=class{constructor(t){this.id=v_++,this.code=t,this.usedTimes=0}};function M_(n){return n===jr||n===Ec||n===Rc}function b_(n,t,e,i,s,r){let o=new rc,a=new Zu,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(b){return l.add(b),b===0?"uv":`uv${b}`}function d(b,T,$,Y,B,N){let k=Y.fog,M=B.geometry,C=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?Y.environment:null,X=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,O=t.get(b.envMap||C,X),z=f[b.type],I=i.precision;b.precision!==null&&(I=i.getMaxPrecision(b.precision),I!==b.precision&&an("WebGLProgram.getParameters:",b.precision,"not supported, using",I,"instead."));let G=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,q=G!==void 0?G.length:0,ut=0;M.morphAttributes.position!==void 0&&(ut=1),M.morphAttributes.normal!==void 0&&(ut=2),M.morphAttributes.color!==void 0&&(ut=3);let bt,it,Tt,mt;if(z){let Oe=sr[z];bt=Oe.vertexShader,it=Oe.fragmentShader}else{bt=b.vertexShader,it=b.fragmentShader;let Oe=a.getVertexShaderStage(b),Fn=a.getFragmentShaderStage(b);a.update(b,Oe,Fn),Tt=Oe.id,mt=Fn.id}let Ct=n.getRenderTarget(),Ut=n.state.buffers.depth.getReversed(),at=B.isInstancedMesh===!0,Dt=B.isBatchedMesh===!0,Z=!!b.map,ot=!!b.matcap,It=!!O,nt=It&&O.isPMREMTexture===!0,Bt=!!b.aoMap,kt=!!b.lightMap,Xt=!!b.bumpMap&&b.wireframe===!1,Ht=!!b.normalMap,Ft=!!b.displacementMap,Yt=!!b.emissiveMap,$t=!!b.metalnessMap,Ot=!!b.roughnessMap,Et=b.anisotropy>0,V=b.clearcoat>0,qt=b.diffuseRoughness>0,ie=b.dispersion>0,pe=b.retroreflectivity>0,ae=b.iridescence>0,Ae=b.sheen>0,me=b.transmission>0,xe=Et&&!!b.anisotropyMap,J=V&&!!b.clearcoatMap,L=V&&!!b.clearcoatNormalMap,Pt=V&&!!b.clearcoatRoughnessMap,ue=qt&&!!b.diffuseRoughnessMap,te=ae&&!!b.iridescenceMap,ve=ae&&!!b.iridescenceThicknessMap,Me=Ae&&!!b.sheenColorMap,se=Ae&&!!b.sheenRoughnessMap,le=!!b.specularMap,Re=!!b.specularColorMap,dt=!!b.specularIntensityMap,fe=me&&!!b.transmissionMap,ne=me&&!!b.thicknessMap,Pe=!!b.gradientMap,Te=!!b.alphaMap,Le=b.alphaTest>0,Ze=!!b.alphaHash,He=!!b.extensions,Se=nr;b.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(Se=n.toneMapping);let Qe=nt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,hn={shaderID:z,shaderType:b.type,shaderName:b.name,vertexShader:bt,fragmentShader:it,defines:b.defines,customVertexShaderID:Tt,customFragmentShaderID:mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:I,batching:Dt,batchingColor:Dt&&B._colorsTexture!==null,instancing:at,instancingColor:at&&B.instanceColor!==null,instancingMorph:at&&B.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:In.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Z,matcap:ot,envMap:It,envMapMode:It&&O.mapping,envMapPMREM:nt,envMapMaxLod:nt?Qe.length-1:null,envMapSize:nt?Qe[0].width:null,aoMap:Bt,lightMap:kt,bumpMap:Xt,normalMap:Ht,displacementMap:Ft,emissiveMap:Yt,normalMapObjectSpace:Ht&&b.normalMapType===zp,normalMapTangentSpace:Ht&&b.normalMapType===Cc,packedNormalMap:Ht&&b.normalMapType===Cc&&M_(b.normalMap.format),metalnessMap:$t,roughnessMap:Ot,anisotropy:Et,anisotropyMap:xe,clearcoat:V,clearcoatMap:J,clearcoatNormalMap:L,clearcoatRoughnessMap:Pt,diffuseRoughness:qt,diffuseRoughnessMap:ue,dispersion:ie,retroreflection:pe,iridescence:ae,iridescenceMap:te,iridescenceThicknessMap:ve,sheen:Ae,sheenColorMap:Me,sheenRoughnessMap:se,specularMap:le,specularColorMap:Re,specularIntensityMap:dt,transmission:me,transmissionMap:fe,thicknessMap:ne,gradientMap:Pe,opaque:b.transparent===!1&&b.blending===pa&&b.alphaToCoverage===!1,alphaMap:Te,alphaTest:Le,alphaHash:Ze,combine:b.combine,mapUv:Z&&u(b.map.channel),aoMapUv:Bt&&u(b.aoMap.channel),lightMapUv:kt&&u(b.lightMap.channel),bumpMapUv:Xt&&u(b.bumpMap.channel),normalMapUv:Ht&&u(b.normalMap.channel),displacementMapUv:Ft&&u(b.displacementMap.channel),emissiveMapUv:Yt&&u(b.emissiveMap.channel),metalnessMapUv:$t&&u(b.metalnessMap.channel),roughnessMapUv:Ot&&u(b.roughnessMap.channel),anisotropyMapUv:xe&&u(b.anisotropyMap.channel),clearcoatMapUv:J&&u(b.clearcoatMap.channel),clearcoatNormalMapUv:L&&u(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&u(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&u(b.diffuseRoughnessMap.channel),iridescenceMapUv:te&&u(b.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&u(b.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&u(b.sheenColorMap.channel),sheenRoughnessMapUv:se&&u(b.sheenRoughnessMap.channel),specularMapUv:le&&u(b.specularMap.channel),specularColorMapUv:Re&&u(b.specularColorMap.channel),specularIntensityMapUv:dt&&u(b.specularIntensityMap.channel),transmissionMapUv:fe&&u(b.transmissionMap.channel),thicknessMapUv:ne&&u(b.thicknessMap.channel),alphaMapUv:Te&&u(b.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(Ht||Et),vertexNormals:!!M.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!M.attributes.uv&&(Z||Te),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||M.attributes.normal===void 0&&Ht===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ut,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ut,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&$.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:Z&&b.map.isVideoTexture===!0&&In.getTransfer(b.map.colorSpace)===zn,decodeVideoTextureEmissive:Yt&&b.emissiveMap.isVideoTexture===!0&&In.getTransfer(b.emissiveMap.colorSpace)===zn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wi,flipSided:b.side===Ni,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:He&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&b.extensions.multiDraw===!0||Dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return hn.vertexUv1s=l.has(1),hn.vertexUv2s=l.has(2),hn.vertexUv3s=l.has(3),l.clear(),hn}function x(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let $ in b.defines)T.push($),T.push(b.defines[$]);return b.isRawShaderMaterial===!1&&(m(T,b),g(T,b),T.push(n.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function m(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapPMREM),b.push(T.envMapMaxLod),b.push(T.envMapSize),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.diffuseRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.numSunLights),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numSunLightShadows),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.numLightProbeGrids),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function g(b,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function E(b){let T=f[b.type],$;if(T){let Y=sr[T];$=t0.clone(Y.uniforms)}else $=b.uniforms;return $}function F(b,T){let $=h.get(T);return $!==void 0?++$.usedTimes:($=new y_(n,T,b,s),c.push($),h.set(T,$)),$}function D(b){if(--b.usedTimes===0){let T=c.indexOf(b);c[T]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function U(b){a.remove(b)}function R(){a.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:E,acquireProgram:F,releaseProgram:D,releaseShaderCache:U,programs:c,dispose:R}}function S_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function w_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function v0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function M0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,d,x,m,g){let E=n[t];return E===void 0?(E={id:f.id,object:f,geometry:u,material:d,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},n[t]=E):(E.id=f.id,E.object=f,E.geometry=u,E.material=d,E.materialVariant=o(f),E.groupOrder=x,E.renderOrder=f.renderOrder,E.z=m,E.group=g),t++,E}function l(f,u,d,x,m,g,E){E.reversedDepth===!0&&(m=-m);let F=a(f,u,d,x,m,g);d.transmission>0?i.push(F):d.transparent===!0?s.push(F):e.push(F)}function c(f,u,d,x,m,g){let E=a(f,u,d,x,m,g);d.transmission>0?i.unshift(E):d.transparent===!0?s.unshift(E):e.unshift(E)}function h(f,u){e.length>1&&e.sort(f||w_),i.length>1&&i.sort(u||v0),s.length>1&&s.sort(u||v0)}function p(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function A_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new M0,n.set(i,[o])):s>=r.length?(o=new M0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function T_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Wt,color:new sn};break;case"SpotLight":e={position:new Wt,direction:new Wt,color:new sn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Wt,color:new sn,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Wt,skyColor:new sn,groundColor:new sn};break;case"RectAreaLight":e={color:new sn,position:new Wt,halfWidth:new Wt,halfHeight:new Wt};break}return n[t.id]=e,e}}}function E_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pn};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pn};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pn,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var R_=0;function C_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function I_(n){let t=new T_,e=E_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Wt);let s=new Wt,r=new Nn,o=new Nn;function a(c){let h=0,p=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let u=0,d=0,x=0,m=0,g=0,E=0,F=0,D=0,U=0,R=0,b=0,T=0,$=0,Y=0;c.sort(C_);for(let N=0,k=c.length;N<k;N++){let M=c[N],C=M.color,X=M.intensity,O=M.distance,z=null;if(M.shadow&&M.shadow.map&&(M.shadow.map.texture.format===jr?z=M.shadow.map.texture:z=M.shadow.map.depthTexture||M.shadow.map.texture),M.isAmbientLight)h+=C.r*X,p+=C.g*X,f+=C.b*X;else if(M.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(M.sh.coefficients[I],X);Y++}else if(M.isSunLight){let I=t.get(M);if(I.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let G=M.shadow,q=e.get(M);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[d]=q,i.sunShadowMap[d]=z;let ut=G.getViewportCount();for(let bt=0;bt<ut;bt++)i.sunShadowMatrix[x+bt]=G.getMatrix(bt),i.sunShadowCascade[x+bt]=G._cascadeData[bt];x+=ut,d++}i.sun[u]=I,u++}else if(M.isDirectionalLight){let I=t.get(M);if(I.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let G=M.shadow,q=e.get(M);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=M.shadow.matrix,U++}i.directional[m]=I,m++}else if(M.isSpotLight){let I=t.get(M);I.position.setFromMatrixPosition(M.matrixWorld),I.color.copy(C).multiplyScalar(X),I.distance=O,I.coneCos=Math.cos(M.angle),I.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),I.decay=M.decay,i.spot[E]=I;let G=M.shadow;if(M.map&&(i.spotLightMap[T]=M.map,T++,G.updateMatrices(M),M.castShadow&&$++),i.spotLightMatrix[E]=G.matrix,M.castShadow){let q=e.get(M);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.spotShadow[E]=q,i.spotShadowMap[E]=z,b++}E++}else if(M.isRectAreaLight){let I=t.get(M);I.color.copy(C).multiplyScalar(X),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),i.rectArea[F]=I,F++}else if(M.isPointLight){let I=t.get(M);if(I.color.copy(M.color).multiplyScalar(M.intensity),I.distance=M.distance,I.decay=M.decay,M.castShadow){let G=M.shadow,q=e.get(M);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=M.shadow.matrix,R++}i.point[g]=I,g++}else if(M.isHemisphereLight){let I=t.get(M);I.skyColor.copy(M.color).multiplyScalar(X),I.groundColor.copy(M.groundColor).multiplyScalar(X),i.hemi[D]=I,D++}}F>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;let B=i.hash;(B.sunLength!==u||B.directionalLength!==m||B.pointLength!==g||B.spotLength!==E||B.rectAreaLength!==F||B.hemiLength!==D||B.numSunShadows!==d||B.numDirectionalShadows!==U||B.numPointShadows!==R||B.numSpotShadows!==b||B.numSpotMaps!==T||B.numLightProbes!==Y)&&(i.sun.length=u,i.directional.length=m,i.spot.length=E,i.rectArea.length=F,i.point.length=g,i.hemi.length=D,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=U,i.directionalShadowMap.length=U,i.directionalShadowMatrix.length=U,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+T-$,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=$,i.numLightProbes=Y,B.sunLength=u,B.directionalLength=m,B.pointLength=g,B.spotLength=E,B.rectAreaLength=F,B.hemiLength=D,B.numSunShadows=d,B.numDirectionalShadows=U,B.numPointShadows=R,B.numSpotShadows=b,B.numSpotMaps=T,B.numLightProbes=Y,i.version=R_++)}function l(c,h){let p=0,f=0,u=0,d=0,x=0,m=0,g=h.matrixWorldInverse;for(let E=0,F=c.length;E<F;E++){let D=c[E];if(D.isSunLight){let U=i.sun[p];U.direction.setFromMatrixPosition(D.matrixWorld),U.direction.transformDirection(g),p++}else if(D.isDirectionalLight){let U=i.directional[f];U.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(g),f++}else if(D.isSpotLight){let U=i.spot[d];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(g),U.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(g),d++}else if(D.isRectAreaLight){let U=i.rectArea[x];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(g),o.identity(),r.copy(D.matrixWorld),r.premultiply(g),o.extractRotation(r),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),U.halfWidth.applyMatrix4(o),U.halfHeight.applyMatrix4(o),x++}else if(D.isPointLight){let U=i.point[u];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(g),u++}else if(D.isHemisphereLight){let U=i.hemi[m];U.direction.setFromMatrixPosition(D.matrixWorld),U.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function b0(n){let t=new I_(n),e=[],i=[],s=[];function r(p){h.camera=p,e.length=0,i.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){i.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function P_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new b0(n),t.set(s,[a])):r>=o.length?(a=new b0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`,N_=[new Wt(1,0,0),new Wt(-1,0,0),new Wt(0,1,0),new Wt(0,-1,0),new Wt(0,0,1),new Wt(0,0,-1)],U_=[new Wt(0,-1,0),new Wt(0,-1,0),new Wt(0,0,1),new Wt(0,0,-1),new Wt(0,-1,0),new Wt(0,-1,0)],S0=new Nn,Pc=new Wt,Hu=new Wt;function F_(n,t,e){let i=new qr,s=new Pn,r=new Pn,o=new ti,a=new Yl,l=new Zl,c={},h=e.maxTextureSize,p={[$r]:Ni,[Ni]:$r,[Wi]:Wi},f=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pn},radius:{value:4}},vertexShader:L_,fragmentShader:D_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let d=new Kn;d.setAttribute("position",new Ps(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Sn(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let g=this.type;this.render=function(R,b,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===xp&&(an("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=go);let $=n.getRenderTarget(),Y=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),N=n.state;N.setBlending(xo),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=g!==this.type;k&&b.traverse(function(M){M.material&&(Array.isArray(M.material)?M.material.forEach(C=>C.needsUpdate=!0):M.material.needsUpdate=!0)});for(let M=0,C=R.length;M<C;M++){let X=R[M],O=X.shadow;if(O===void 0){an("WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let z=O.getFrameExtents();s.multiply(z),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,O.mapSize.y=r.y));let I=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=I,O.map===null||k===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===da){if(X.isPointLight){an("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new cs(s.x,s.y,{format:jr,type:Us,minFilter:Vi,magFilter:Vi,generateMipmaps:!1}),O.map.texture.name=X.name+".shadowMap",O.map.depthTexture=new vr(s.x,s.y,vs),O.map.depthTexture.name=X.name+".shadowMapDepth",O.map.depthTexture.format=yr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ci,O.map.depthTexture.magFilter=Ci}else X.isPointLight?(O.map=new Dc(s.x),O.map.depthTexture=new dc(s.x,Ns)):(O.map=new cs(s.x,s.y),O.map.depthTexture=new vr(s.x,s.y,Ns)),O.map.depthTexture.name=X.name+".shadowMap",O.map.depthTexture.format=yr,this.type===go?(O.map.depthTexture.compareFunction=I?Ru:Eu,O.map.depthTexture.minFilter=Vi,O.map.depthTexture.magFilter=Vi):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ci,O.map.depthTexture.magFilter=Ci);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let G=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();X.isPointLight!==!0&&O.updateMatrices(X,T);let q=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:T.layers;for(let ut=0;ut<G;ut++){let bt=O.getCamera(ut);if(X.isPointLight){let it=O.camera,Tt=O.matrix,mt=X.distance||it.far;mt!==it.far&&(it.far=mt,it.updateProjectionMatrix()),Pc.setFromMatrixPosition(X.matrixWorld),it.position.copy(Pc),Hu.copy(it.position),Hu.add(N_[ut]),it.up.copy(U_[ut]),it.lookAt(Hu),it.updateMatrixWorld(),Tt.makeTranslation(-Pc.x,-Pc.y,-Pc.z),S0.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),O._frustum.setFromProjectionMatrix(S0,it.coordinateSystem,it.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,ut),n.clear();else{ut===0&&(n.setRenderTarget(O.map),n.clear());let it=O.getViewport(ut);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),N.viewport(o)}i=O.getFrustum(ut),D(b,T,bt,X,q,this.type)}O.isPointLightShadow!==!0&&this.type===da&&E(O,T),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget($,Y,B)};function E(R,b){let T=t.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null?R.mapPass=new cs(s.x,s.y,{format:jr,type:Us}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(b,null,T,f,x,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(b,null,T,u,x,null)}function F(R,b,T,$){let Y=null,B=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)Y=B;else if(Y=T.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=Y.uuid,k=b.uuid,M=c[N];M===void 0&&(M={},c[N]=M);let C=M[k];C===void 0&&(C=Y.clone(),M[k]=C,b.addEventListener("dispose",U)),Y=C}if(Y.visible=b.visible,Y.wireframe=b.wireframe,$===da?Y.side=b.shadowSide!==null?b.shadowSide:b.side:Y.side=b.shadowSide!==null?b.shadowSide:p[b.side],Y.alphaMap=b.alphaMap,Y.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,Y.map=b.map,Y.clipShadows=b.clipShadows,Y.clippingPlanes=b.clippingPlanes,Y.clipIntersection=b.clipIntersection,Y.displacementMap=b.displacementMap,Y.displacementScale=b.displacementScale,Y.displacementBias=b.displacementBias,Y.wireframeLinewidth=b.wireframeLinewidth,Y.linewidth=b.linewidth,T.isPointLight===!0&&Y.isMeshDistanceMaterial===!0){let N=n.properties.get(Y);N.light=T}return Y}function D(R,b,T,$,Y,B){if(R.visible===!1)return;if(R.layers.test(Y)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&B===da)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);let M=t.update(R),C=R.material;if(Array.isArray(C)){let X=M.groups;for(let O=0,z=X.length;O<z;O++){let I=X[O],G=C[I.materialIndex];if(G&&G.visible){let q=F(R,G,$,B);R.onBeforeShadow(n,R,b,T,M,q,I),n.renderBufferDirect(T,null,M,q,R,I),R.onAfterShadow(n,R,b,T,M,q,I)}}}else if(C.visible){let X=F(R,C,$,B);R.onBeforeShadow(n,R,b,T,M,X,null),n.renderBufferDirect(T,null,M,X,R,null),R.onAfterShadow(n,R,b,T,M,X,null)}}let k=R.children;for(let M=0,C=k.length;M<C;M++)D(k[M],b,T,$,Y,B)}function U(R){R.target.removeEventListener("dispose",U);for(let T in c){let $=c[T],Y=R.target.uuid;Y in $&&($[Y].dispose(),delete $[Y])}}}function O_(n,t){function e(){let dt=!1,fe=new ti,ne=null,Pe=new ti(0,0,0,0);return{setMask:function(Te){ne!==Te&&!dt&&(n.colorMask(Te,Te,Te,Te),ne=Te)},setLocked:function(Te){dt=Te},setClear:function(Te,Le,Ze,He,Se){Se===!0&&(Te*=He,Le*=He,Ze*=He),fe.set(Te,Le,Ze,He),Pe.equals(fe)===!1&&(n.clearColor(Te,Le,Ze,He),Pe.copy(fe))},reset:function(){dt=!1,ne=null,Pe.set(-1,0,0,0)}}}function i(){let dt=!1,fe=!1,ne=null,Pe=null,Te=null;return{setReversed:function(Le){if(fe!==Le){let Ze=t.get("EXT_clip_control");Le?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),fe=Le;let He=Te;Te=null,this.setClear(He)}},getReversed:function(){return fe},setTest:function(Le){Le?Ut(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(Le){ne!==Le&&!dt&&(n.depthMask(Le),ne=Le)},setFunc:function(Le){if(fe&&(Le=jp[Le]),Pe!==Le){switch(Le){case Il:n.depthFunc(n.NEVER);break;case Pl:n.depthFunc(n.ALWAYS);break;case Ll:n.depthFunc(n.LESS);break;case Ko:n.depthFunc(n.LEQUAL);break;case Dl:n.depthFunc(n.EQUAL);break;case Nl:n.depthFunc(n.GEQUAL);break;case Ul:n.depthFunc(n.GREATER);break;case Fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=Le}},setLocked:function(Le){dt=Le},setClear:function(Le){Te!==Le&&(Te=Le,fe&&(Le=1-Le),n.clearDepth(Le))},reset:function(){dt=!1,ne=null,Pe=null,Te=null,fe=!1}}}function s(){let dt=!1,fe=null,ne=null,Pe=null,Te=null,Le=null,Ze=null,He=null,Se=null;return{setTest:function(Qe){dt||(Qe?Ut(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(Qe){fe!==Qe&&!dt&&(n.stencilMask(Qe),fe=Qe)},setFunc:function(Qe,hn,Oe){(ne!==Qe||Pe!==hn||Te!==Oe)&&(n.stencilFunc(Qe,hn,Oe),ne=Qe,Pe=hn,Te=Oe)},setOp:function(Qe,hn,Oe){(Le!==Qe||Ze!==hn||He!==Oe)&&(n.stencilOp(Qe,hn,Oe),Le=Qe,Ze=hn,He=Oe)},setLocked:function(Qe){dt=Qe},setClear:function(Qe){Se!==Qe&&(n.clearStencil(Qe),Se=Qe)},reset:function(){dt=!1,fe=null,ne=null,Pe=null,Te=null,Le=null,Ze=null,He=null,Se=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},p={},f={},u=new WeakMap,d=[],x=null,m=!1,g=null,E=null,F=null,D=null,U=null,R=null,b=null,T=new sn(0,0,0),$=0,Y=!1,B=null,N=null,k=null,M=null,C=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,z=0,I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(I)[1]),O=z>=1):I.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),O=z>=2);let G=null,q={},ut=n.getParameter(n.SCISSOR_BOX),bt=n.getParameter(n.VIEWPORT),it=new ti().fromArray(ut),Tt=new ti().fromArray(bt);function mt(dt,fe,ne,Pe){let Te=new Uint8Array(4),Le=n.createTexture();n.bindTexture(dt,Le),n.texParameteri(dt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(dt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<ne;Ze++)dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(fe+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Le}let Ct={};Ct[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ut(n.DEPTH_TEST),o.setFunc(Ko),Xt(!1),Ht(cu),Ut(n.CULL_FACE),Bt(xo);function Ut(dt){h[dt]!==!0&&(n.enable(dt),h[dt]=!0)}function at(dt){h[dt]!==!1&&(n.disable(dt),h[dt]=!1)}function Dt(dt,fe){return f[dt]!==fe?(n.bindFramebuffer(dt,fe),f[dt]=fe,dt===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=fe),dt===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function Z(dt,fe){let ne=d,Pe=!1;if(dt){ne=u.get(fe),ne===void 0&&(ne=[],u.set(fe,ne));let Te=dt.textures;if(ne.length!==Te.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let Le=0,Ze=Te.length;Le<Ze;Le++)ne[Le]=n.COLOR_ATTACHMENT0+Le;ne.length=Te.length,Pe=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(ne)}function ot(dt){return x!==dt?(n.useProgram(dt),x=dt,!0):!1}let It={[_o]:n.FUNC_ADD,[yp]:n.FUNC_SUBTRACT,[vp]:n.FUNC_REVERSE_SUBTRACT};It[Mp]=n.MIN,It[bp]=n.MAX;let nt={[Sp]:n.ZERO,[wp]:n.ONE,[Ap]:n.SRC_COLOR,[fu]:n.SRC_ALPHA,[Pp]:n.SRC_ALPHA_SATURATE,[Cp]:n.DST_COLOR,[Ep]:n.DST_ALPHA,[Tp]:n.ONE_MINUS_SRC_COLOR,[uu]:n.ONE_MINUS_SRC_ALPHA,[Ip]:n.ONE_MINUS_DST_COLOR,[Rp]:n.ONE_MINUS_DST_ALPHA,[Lp]:n.CONSTANT_COLOR,[Dp]:n.ONE_MINUS_CONSTANT_COLOR,[Np]:n.CONSTANT_ALPHA,[Up]:n.ONE_MINUS_CONSTANT_ALPHA};function Bt(dt,fe,ne,Pe,Te,Le,Ze,He,Se,Qe){if(dt===xo){m===!0&&(at(n.BLEND),m=!1);return}if(m===!1&&(Ut(n.BLEND),m=!0),dt!==_p){if(dt!==g||Qe!==Y){if((E!==_o||U!==_o)&&(n.blendEquation(n.FUNC_ADD),E=_o,U=_o),Qe)switch(dt){case pa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mr:n.blendFunc(n.ONE,n.ONE);break;case lu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pn("WebGLState: Invalid blending: ",dt);break}else switch(dt){case pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case lu:pn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:pn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pn("WebGLState: Invalid blending: ",dt);break}F=null,D=null,R=null,b=null,T.set(0,0,0),$=0,g=dt,Y=Qe}return}Te=Te||fe,Le=Le||ne,Ze=Ze||Pe,(fe!==E||Te!==U)&&(n.blendEquationSeparate(It[fe],It[Te]),E=fe,U=Te),(ne!==F||Pe!==D||Le!==R||Ze!==b)&&(n.blendFuncSeparate(nt[ne],nt[Pe],nt[Le],nt[Ze]),F=ne,D=Pe,R=Le,b=Ze),(He.equals(T)===!1||Se!==$)&&(n.blendColor(He.r,He.g,He.b,Se),T.copy(He),$=Se),g=dt,Y=!1}function kt(dt,fe){dt.side===Wi?at(n.CULL_FACE):Ut(n.CULL_FACE);let ne=dt.side===Ni;fe&&(ne=!ne),Xt(ne),dt.blending===pa&&dt.transparent===!1?Bt(xo):Bt(dt.blending,dt.blendEquation,dt.blendSrc,dt.blendDst,dt.blendEquationAlpha,dt.blendSrcAlpha,dt.blendDstAlpha,dt.blendColor,dt.blendAlpha,dt.premultipliedAlpha),o.setFunc(dt.depthFunc),o.setTest(dt.depthTest),o.setMask(dt.depthWrite),r.setMask(dt.colorWrite);let Pe=dt.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(dt.stencilWriteMask),a.setFunc(dt.stencilFunc,dt.stencilRef,dt.stencilFuncMask),a.setOp(dt.stencilFail,dt.stencilZFail,dt.stencilZPass)),Yt(dt.polygonOffset,dt.polygonOffsetFactor,dt.polygonOffsetUnits),dt.alphaToCoverage===!0?Ut(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(dt){B!==dt&&(dt?n.frontFace(n.CW):n.frontFace(n.CCW),B=dt)}function Ht(dt){dt!==mp?(Ut(n.CULL_FACE),dt!==N&&(dt===cu?n.cullFace(n.BACK):dt===gp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),N=dt}function Ft(dt){dt!==k&&(O&&n.lineWidth(dt),k=dt)}function Yt(dt,fe,ne){dt?(Ut(n.POLYGON_OFFSET_FILL),(M!==fe||C!==ne)&&(M=fe,C=ne,o.getReversed()&&(fe=-fe,ne=-ne),n.polygonOffset(fe,ne))):at(n.POLYGON_OFFSET_FILL)}function $t(dt){dt?Ut(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function Ot(dt){dt===void 0&&(dt=n.TEXTURE0+X-1),G!==dt&&(n.activeTexture(dt),G=dt)}function Et(dt,fe,ne){ne===void 0&&(G===null?ne=n.TEXTURE0+X-1:ne=G);let Pe=q[ne];Pe===void 0&&(Pe={type:void 0,texture:void 0},q[ne]=Pe),(Pe.type!==dt||Pe.texture!==fe)&&(G!==ne&&(n.activeTexture(ne),G=ne),n.bindTexture(dt,fe||Ct[dt]),Pe.type=dt,Pe.texture=fe)}function V(){let dt=q[G];dt!==void 0&&dt.type!==void 0&&(n.bindTexture(dt.type,null),dt.type=void 0,dt.texture=void 0)}function qt(){try{n.compressedTexImage2D(...arguments)}catch(dt){pn("WebGLState:",dt)}}function ie(){try{n.compressedTexImage3D(...arguments)}catch(dt){pn("WebGLState:",dt)}}function pe(){try{n.texSubImage2D(...arguments)}catch(dt){pn("WebGLState:",dt)}}function ae(){try{n.texSubImage3D(...arguments)}catch(dt){pn("WebGLState:",dt)}}function Ae(){try{n.compressedTexSubImage2D(...arguments)}catch(dt){pn("WebGLState:",dt)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(dt){pn("WebGLState:",dt)}}function xe(){try{n.texStorage2D(...arguments)}catch(dt){pn("WebGLState:",dt)}}function J(){try{n.texStorage3D(...arguments)}catch(dt){pn("WebGLState:",dt)}}function L(){try{n.texImage2D(...arguments)}catch(dt){pn("WebGLState:",dt)}}function Pt(){try{n.texImage3D(...arguments)}catch(dt){pn("WebGLState:",dt)}}function ue(dt){return p[dt]!==void 0?p[dt]:n.getParameter(dt)}function te(dt,fe){p[dt]!==fe&&(n.pixelStorei(dt,fe),p[dt]=fe)}function ve(dt){it.equals(dt)===!1&&(n.scissor(dt.x,dt.y,dt.z,dt.w),it.copy(dt))}function Me(dt){Tt.equals(dt)===!1&&(n.viewport(dt.x,dt.y,dt.z,dt.w),Tt.copy(dt))}function se(dt,fe){let ne=c.get(fe);ne===void 0&&(ne=new WeakMap,c.set(fe,ne));let Pe=ne.get(dt);Pe===void 0&&(Pe=n.getUniformBlockIndex(fe,dt.name),n.uniformBlockBinding(fe,Pe,Pe),ne.set(dt,Pe))}function le(dt,fe,ne){let Te=c.get(fe).get(dt);l[Te]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,ne),l[Te]=ne)}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},G=null,q={},f={},l={},u=new WeakMap,d=[],x=null,m=!1,g=null,E=null,F=null,D=null,U=null,R=null,b=null,T=new sn(0,0,0),$=0,Y=!1,B=null,N=null,k=null,M=null,C=null,it.set(0,0,n.canvas.width,n.canvas.height),Tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ut,disable:at,bindFramebuffer:Dt,drawBuffers:Z,useProgram:ot,setBlending:Bt,setMaterial:kt,setFlipSided:Xt,setCullFace:Ht,setLineWidth:Ft,setPolygonOffset:Yt,setScissorTest:$t,activeTexture:Ot,bindTexture:Et,unbindTexture:V,compressedTexImage2D:qt,compressedTexImage3D:ie,texImage2D:L,texImage3D:Pt,pixelStorei:te,getParameter:ue,updateUBOMapping:se,uniformBlockBinding:le,texStorage2D:xe,texStorage3D:J,texSubImage2D:pe,texSubImage3D:ae,compressedTexSubImage2D:Ae,compressedTexSubImage3D:me,scissor:ve,viewport:Me,reset:Re}}function B_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pn,h=new WeakMap,p=new Set,f,u=new WeakMap,d=new Set,x=new FinalizationRegistry(J=>d.delete(J)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(J,L){return m?new OffscreenCanvas(J,L):nc("canvas")}function E(J,L,Pt){let ue=1,te=xe(J);if((te.width>Pt||te.height>Pt)&&(ue=Pt/Math.max(te.width,te.height)),ue<1)if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap||typeof VideoFrame<"u"&&J instanceof VideoFrame){let ve=Math.floor(ue*te.width),Me=Math.floor(ue*te.height);f===void 0&&(f=g(ve,Me));let se=L?g(ve,Me):f;return se.width=ve,se.height=Me,se.getContext("2d").drawImage(J,0,0,ve,Me),an("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ve+"x"+Me+")."),se}else return"data"in J&&an("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),J;return J}function F(J){return J.generateMipmaps}function D(J){n.generateMipmap(J)}function U(J){return J.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:J.isWebGL3DRenderTarget?n.TEXTURE_3D:J.isWebGLArrayRenderTarget||J.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(J,L,Pt,ue,te,ve=!1){if(J!==null){if(n[J]!==void 0)return n[J];an("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+J+"'")}let Me;ue&&(Me=t.get("EXT_texture_norm16"),Me||an("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=L;if(L===n.RED&&(Pt===n.FLOAT&&(se=n.R32F),Pt===n.HALF_FLOAT&&(se=n.R16F),Pt===n.UNSIGNED_BYTE&&(se=n.R8),Pt===n.UNSIGNED_SHORT&&Me&&(se=Me.R16_EXT),Pt===n.SHORT&&Me&&(se=Me.R16_SNORM_EXT)),L===n.RED_INTEGER&&(Pt===n.UNSIGNED_BYTE&&(se=n.R8UI),Pt===n.UNSIGNED_SHORT&&(se=n.R16UI),Pt===n.UNSIGNED_INT&&(se=n.R32UI),Pt===n.BYTE&&(se=n.R8I),Pt===n.SHORT&&(se=n.R16I),Pt===n.INT&&(se=n.R32I)),L===n.RG&&(Pt===n.FLOAT&&(se=n.RG32F),Pt===n.HALF_FLOAT&&(se=n.RG16F),Pt===n.UNSIGNED_BYTE&&(se=n.RG8),Pt===n.UNSIGNED_SHORT&&Me&&(se=Me.RG16_EXT),Pt===n.SHORT&&Me&&(se=Me.RG16_SNORM_EXT)),L===n.RG_INTEGER&&(Pt===n.UNSIGNED_BYTE&&(se=n.RG8UI),Pt===n.UNSIGNED_SHORT&&(se=n.RG16UI),Pt===n.UNSIGNED_INT&&(se=n.RG32UI),Pt===n.BYTE&&(se=n.RG8I),Pt===n.SHORT&&(se=n.RG16I),Pt===n.INT&&(se=n.RG32I)),L===n.RGB_INTEGER&&(Pt===n.UNSIGNED_BYTE&&(se=n.RGB8UI),Pt===n.UNSIGNED_SHORT&&(se=n.RGB16UI),Pt===n.UNSIGNED_INT&&(se=n.RGB32UI),Pt===n.BYTE&&(se=n.RGB8I),Pt===n.SHORT&&(se=n.RGB16I),Pt===n.INT&&(se=n.RGB32I)),L===n.RGBA_INTEGER&&(Pt===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),Pt===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),Pt===n.UNSIGNED_INT&&(se=n.RGBA32UI),Pt===n.BYTE&&(se=n.RGBA8I),Pt===n.SHORT&&(se=n.RGBA16I),Pt===n.INT&&(se=n.RGBA32I)),L===n.RGB&&(Pt===n.UNSIGNED_SHORT&&Me&&(se=Me.RGB16_EXT),Pt===n.SHORT&&Me&&(se=Me.RGB16_SNORM_EXT),Pt===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),Pt===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),L===n.RGBA){let le=ve?ec:In.getTransfer(te);Pt===n.FLOAT&&(se=n.RGBA32F),Pt===n.HALF_FLOAT&&(se=n.RGBA16F),Pt===n.UNSIGNED_BYTE&&(se=le===zn?n.SRGB8_ALPHA8:n.RGBA8),Pt===n.UNSIGNED_SHORT&&Me&&(se=Me.RGBA16_EXT),Pt===n.SHORT&&Me&&(se=Me.RGBA16_SNORM_EXT),Pt===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),Pt===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&t.get("EXT_color_buffer_float"),se}function b(J,L){let Pt;return J?L===null||L===Ns||L===vo?Pt=n.DEPTH24_STENCIL8:L===vs?Pt=n.DEPTH32F_STENCIL8:L===xa&&(Pt=n.DEPTH24_STENCIL8,an("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Ns||L===vo?Pt=n.DEPTH_COMPONENT24:L===vs?Pt=n.DEPTH_COMPONENT32F:L===xa&&(Pt=n.DEPTH_COMPONENT16),Pt}function T(J,L){return F(J)===!0||J.isFramebufferTexture&&J.minFilter!==Ci&&J.minFilter!==Vi?Math.log2(Math.max(L.width,L.height))+1:J.mipmaps.length>0?J.mipmaps.length:J.isCompressedTexture&&Array.isArray(J.image)?L.mipmaps.length:1}function $(J){let L=new WeakRef(J);i.get(J).__ref=L,d.add(L),x.register(J,L,L)}function Y(J){let L=i.get(J).__ref;L!==void 0&&(d.delete(L),x.unregister(L))}function B(J){k(J.target)}function N(J){M(J.target)}function k(J){J.removeEventListener("dispose",B),Y(J),X(J),J.isVideoTexture&&h.delete(J),J.isHTMLTexture&&p.delete(J)}function M(J){J.removeEventListener("dispose",N),Y(J),z(J)}function C(){for(let J of d){let L=J.deref();L!==void 0&&(L.isRenderTarget===!0?M(L):k(L))}d.clear(),p.clear()}function X(J){let L=i.get(J);if(L.__webglInit===void 0)return;let Pt=J.source,ue=u.get(Pt);if(ue){let te=ue[L.__cacheKey];te.usedTimes--,te.usedTimes===0&&O(J),Object.keys(ue).length===0&&u.delete(Pt)}i.remove(J)}function O(J){let L=i.get(J);n.deleteTexture(L.__webglTexture);let Pt=J.source,ue=u.get(Pt);delete ue[L.__cacheKey],o.memory.textures--}function z(J){let L=i.get(J);L.__depthDisposeCallback&&L.__depthDisposeCallback();let Pt=J.depthTexture;if(Pt&&Pt.renderTarget===J&&k(Pt),J.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(L.__webglFramebuffer[te]))for(let ve=0;ve<L.__webglFramebuffer[te].length;ve++)n.deleteFramebuffer(L.__webglFramebuffer[te][ve]);else n.deleteFramebuffer(L.__webglFramebuffer[te]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[te])}else{if(Array.isArray(L.__webglFramebuffer))for(let te=0;te<L.__webglFramebuffer.length;te++)n.deleteFramebuffer(L.__webglFramebuffer[te]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let te=0;te<L.__webglColorRenderbuffer.length;te++)L.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[te]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let ue=J.textures;for(let te=0,ve=ue.length;te<ve;te++){let Me=i.get(ue[te]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),o.memory.textures--),i.remove(ue[te])}i.remove(J)}let I=0;function G(){I=0}function q(){return I}function ut(J){I=J}function bt(){let J=I;return J>=s.maxTextures&&an("WebGLTextures: Trying to use "+(J+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,J}function it(J){let L=[];return L.push(J.wrapS),L.push(J.wrapT),L.push(J.wrapR||0),L.push(J.magFilter),L.push(J.minFilter),L.push(J.anisotropy),L.push(J.internalFormat),L.push(J.format),L.push(J.type),L.push(J.generateMipmaps),L.push(J.mipmapsAutoUpdate),L.push(J.premultiplyAlpha),L.push(J.flipY),L.push(J.unpackAlignment),L.push(J.colorSpace),L.join()}function Tt(J,L){let Pt=i.get(J);if(J.isVideoTexture&&Ae(J),J.isRenderTargetTexture===!1&&J.isExternalTexture!==!0&&J.version>0&&Pt.__version!==J.version){let ue=J.image;if(ue===null)an("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)an("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(Pt,J,L);return}}else J.isExternalTexture&&(Pt.__webglTexture=J.sourceTexture?J.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Pt.__webglTexture,n.TEXTURE0+L)}function mt(J,L){let Pt=i.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&Pt.__version!==J.version){kt(Pt,J,L);return}else J.isExternalTexture&&(Pt.__webglTexture=J.sourceTexture?J.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Pt.__webglTexture,n.TEXTURE0+L)}function Ct(J,L){let Pt=i.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&Pt.__version!==J.version){kt(Pt,J,L);return}e.bindTexture(n.TEXTURE_3D,Pt.__webglTexture,n.TEXTURE0+L)}function Ut(J,L){let Pt=i.get(J);if(J.version>0&&Pt.__version!==J.version){Xt(Pt,J,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Pt.__webglTexture,n.TEXTURE0+L)}let at={[Qo]:n.REPEAT,[Js]:n.CLAMP_TO_EDGE,[Ol]:n.MIRRORED_REPEAT},Dt={[Ci]:n.NEAREST,[Bp]:n.NEAREST_MIPMAP_NEAREST,[bc]:n.NEAREST_MIPMAP_LINEAR,[Vi]:n.LINEAR,[lh]:n.LINEAR_MIPMAP_NEAREST,[br]:n.LINEAR_MIPMAP_LINEAR},Z={[Vp]:n.NEVER,[Cu]:n.ALWAYS,[Hp]:n.LESS,[Eu]:n.LEQUAL,[Wp]:n.EQUAL,[Ru]:n.GEQUAL,[Xp]:n.GREATER,[qp]:n.NOTEQUAL};function ot(J,L){if(L.type===vs&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===Vi||L.magFilter===lh||L.magFilter===bc||L.magFilter===br||L.minFilter===Vi||L.minFilter===lh||L.minFilter===bc||L.minFilter===br)&&an("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(J,n.TEXTURE_WRAP_S,at[L.wrapS]),n.texParameteri(J,n.TEXTURE_WRAP_T,at[L.wrapT]),(J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY)&&n.texParameteri(J,n.TEXTURE_WRAP_R,at[L.wrapR]),n.texParameteri(J,n.TEXTURE_MAG_FILTER,Dt[L.magFilter]),n.texParameteri(J,n.TEXTURE_MIN_FILTER,Dt[L.minFilter]),L.compareFunction&&(n.texParameteri(J,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(J,n.TEXTURE_COMPARE_FUNC,Z[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Ci||L.minFilter!==bc&&L.minFilter!==br||L.type===vs&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let Pt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(J,Pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function It(J,L){let Pt=!1;J.__webglInit===void 0&&(J.__webglInit=!0,L.addEventListener("dispose",B),$(L));let ue=L.source,te=u.get(ue);te===void 0&&(te={},u.set(ue,te));let ve=it(L);if(ve!==J.__cacheKey){te[ve]===void 0&&(te[ve]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Pt=!0),te[ve].usedTimes++;let Me=te[J.__cacheKey];Me!==void 0&&(te[J.__cacheKey].usedTimes--,Me.usedTimes===0&&O(L)),J.__cacheKey=ve,J.__webglTexture=te[ve].texture}return Pt}function nt(J,L,Pt){return Math.floor(Math.floor(J/Pt)/L)}function Bt(J,L,Pt,ue){let ve=J.updateRanges;if(ve.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,Pt,ue,L.data);else{ve.sort((dt,fe)=>dt.start-fe.start);let Me=0;for(let dt=1;dt<ve.length;dt++){let fe=ve[Me],ne=ve[dt],Pe=fe.start+fe.count,Te=nt(ne.start,L.width,4),Le=nt(fe.start,L.width,4);ne.start<=Pe+1&&Te===Le&&nt(ne.start+ne.count-1,L.width,4)===Te?fe.count=Math.max(fe.count,ne.start+ne.count-fe.start):(++Me,ve[Me]=ne)}ve.length=Me+1;let se=e.getParameter(n.UNPACK_ROW_LENGTH),le=e.getParameter(n.UNPACK_SKIP_PIXELS),Re=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let dt=0,fe=ve.length;dt<fe;dt++){let ne=ve[dt],Pe=Math.floor(ne.start/4),Te=Math.ceil(ne.count/4),Le=Pe%L.width,Ze=Math.floor(Pe/L.width),He=Te,Se=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ze),e.texSubImage2D(n.TEXTURE_2D,0,Le,Ze,He,Se,Pt,ue,L.data)}J.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,se),e.pixelStorei(n.UNPACK_SKIP_PIXELS,le),e.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function kt(J,L,Pt){let ue=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ue=n.TEXTURE_3D);let te=It(J,L),ve=L.source;e.bindTexture(ue,J.__webglTexture,n.TEXTURE0+Pt);let Me=i.get(ve);if(ve.version!==Me.__version||te===!0){if(e.activeTexture(n.TEXTURE0+Pt),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let Se=In.getPrimaries(In.workingColorSpace),Qe=L.colorSpace===wr?null:In.getPrimaries(L.colorSpace),hn=L.colorSpace===wr||Se===Qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,hn)}e.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment);let le=E(L.image,!1,s.maxTextureSize);le=me(L,le);let Re=r.convert(L.format,L.colorSpace),dt=r.convert(L.type),fe=R(L.internalFormat,Re,dt,L.normalized,L.colorSpace,L.isVideoTexture);ot(ue,L);let ne,Pe=L.mipmaps,Te=L.isVideoTexture!==!0,Le=Me.__version===void 0||te===!0,Ze=ve.dataReady,He=T(L,le);if(L.isDepthTexture)fe=b(L.format===Sr,L.type),Le&&(Te?e.texStorage2D(n.TEXTURE_2D,1,fe,le.width,le.height):e.texImage2D(n.TEXTURE_2D,0,fe,le.width,le.height,0,Re,dt,null));else if(L.isDataTexture)if(Pe.length>0){Te&&Le&&e.texStorage2D(n.TEXTURE_2D,He,fe,Pe[0].width,Pe[0].height);for(let Se=0,Qe=Pe.length;Se<Qe;Se++)ne=Pe[Se],Te?Ze&&e.texSubImage2D(n.TEXTURE_2D,Se,0,0,ne.width,ne.height,Re,dt,ne.data):e.texImage2D(n.TEXTURE_2D,Se,fe,ne.width,ne.height,0,Re,dt,ne.data);L.generateMipmaps=!1}else Te?(Le&&e.texStorage2D(n.TEXTURE_2D,He,fe,le.width,le.height),Ze&&Bt(L,le,Re,dt)):e.texImage2D(n.TEXTURE_2D,0,fe,le.width,le.height,0,Re,dt,le.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Te&&Le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,He,fe,Pe[0].width,Pe[0].height,le.depth);for(let Se=0,Qe=Pe.length;Se<Qe;Se++)if(ne=Pe[Se],L.format!==Fs)if(Re!==null)if(Te){if(Ze)if(L.layerUpdates.size>0){let hn=Fu(ne.width,ne.height,L.format,L.type);for(let Oe of L.layerUpdates){let Fn=ne.data.subarray(Oe*hn/ne.data.BYTES_PER_ELEMENT,(Oe+1)*hn/ne.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,Oe,ne.width,ne.height,1,Re,Fn)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,ne.width,ne.height,le.depth,Re,ne.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,fe,ne.width,ne.height,le.depth,0,ne.data,0,0);else an("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ze&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,ne.width,ne.height,le.depth,Re,dt,ne.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Se,fe,ne.width,ne.height,le.depth,0,Re,dt,ne.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Te&&Le&&e.texStorage2D(n.TEXTURE_2D,He,fe,Pe[0].width,Pe[0].height);for(let Se=0,Qe=Pe.length;Se<Qe;Se++)ne=Pe[Se],L.format!==Fs?Re!==null?Te?Ze&&e.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,ne.width,ne.height,Re,ne.data):e.compressedTexImage2D(n.TEXTURE_2D,Se,fe,ne.width,ne.height,0,ne.data):an("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ze&&e.texSubImage2D(n.TEXTURE_2D,Se,0,0,ne.width,ne.height,Re,dt,ne.data):e.texImage2D(n.TEXTURE_2D,Se,fe,ne.width,ne.height,0,Re,dt,ne.data)}else if(L.isDataArrayTexture)if(Te){if(Le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,He,fe,le.width,le.height,le.depth),Ze)if(L.layerUpdates.size>0){let Se=Fu(le.width,le.height,L.format,L.type);for(let Qe of L.layerUpdates){let hn=le.data.subarray(Qe*Se/le.data.BYTES_PER_ELEMENT,(Qe+1)*Se/le.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qe,le.width,le.height,1,Re,dt,hn)}L.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Re,dt,le.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,fe,le.width,le.height,le.depth,0,Re,dt,le.data);else if(L.isData3DTexture)Te?(Le&&e.texStorage3D(n.TEXTURE_3D,He,fe,le.width,le.height,le.depth),Ze&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Re,dt,le.data)):e.texImage3D(n.TEXTURE_3D,0,fe,le.width,le.height,le.depth,0,Re,dt,le.data);else if(L.isFramebufferTexture){if(Le)if(Te)e.texStorage2D(n.TEXTURE_2D,He,fe,le.width,le.height);else{let Se=le.width,Qe=le.height;for(let hn=0;hn<He;hn++)e.texImage2D(n.TEXTURE_2D,hn,fe,Se,Qe,0,Re,dt,null),Se>>=1,Qe>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in n){let Se=n.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),le.parentNode!==Se){Se.appendChild(le),p.add(L),Se.onpaint=Qe=>{let hn=Qe.changedElements;for(let Oe of p)hn.includes(Oe.image)&&(Oe.needsUpdate=!0)},Se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,le);else{let hn=n.RGBA,Oe=n.RGBA,Fn=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,hn,Oe,Fn,le)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(Te&&Le){let Se=xe(Pe[0]);e.texStorage2D(n.TEXTURE_2D,He,fe,Se.width,Se.height)}for(let Se=0,Qe=Pe.length;Se<Qe;Se++)ne=Pe[Se],Te?Ze&&e.texSubImage2D(n.TEXTURE_2D,Se,0,0,Re,dt,ne):e.texImage2D(n.TEXTURE_2D,Se,fe,Re,dt,ne);L.generateMipmaps=!1}else if(Te){if(Le){let Se=xe(le);e.texStorage2D(n.TEXTURE_2D,He,fe,Se.width,Se.height)}Ze&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,dt,le)}else e.texImage2D(n.TEXTURE_2D,0,fe,Re,dt,le);F(L)&&L.mipmapsAutoUpdate===!0&&D(ue),Me.__version=ve.version,L.onUpdate&&L.onUpdate(L)}J.__version=L.version}function Xt(J,L,Pt){if(L.image.length!==6)return;let ue=It(J,L),te=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+Pt);let ve=i.get(te);if(te.version!==ve.__version||ue===!0){e.activeTexture(n.TEXTURE0+Pt);let Me=In.getPrimaries(In.workingColorSpace),se=L.colorSpace===wr?null:In.getPrimaries(L.colorSpace),le=L.colorSpace===wr||Me===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Re=L.isCompressedTexture||L.image[0].isCompressedTexture,dt=L.image[0]&&L.image[0].isDataTexture,fe=[];for(let Oe=0;Oe<6;Oe++)!Re&&!dt?fe[Oe]=E(L.image[Oe],!0,s.maxCubemapSize):fe[Oe]=dt?L.image[Oe].image:L.image[Oe],fe[Oe]=me(L,fe[Oe]);let ne=fe[0],Pe=r.convert(L.format,L.colorSpace),Te=r.convert(L.type),Le=R(L.internalFormat,Pe,Te,L.normalized,L.colorSpace),Ze=L.isVideoTexture!==!0,He=ve.__version===void 0||ue===!0,Se=te.dataReady,Qe=T(L,ne);ot(n.TEXTURE_CUBE_MAP,L);let hn;if(L.isDepthTexture){if(Le=b(L.format===Sr,L.type),He)if(Ze)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Le,ne.width,ne.height);else for(let Oe=0;Oe<6;Oe++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Le,ne.width,ne.height,0,Pe,Te,null)}else if(Re){Ze&&He&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,Le,ne.width,ne.height);for(let Oe=0;Oe<6;Oe++){hn=fe[Oe].mipmaps;for(let Fn=0;Fn<hn.length;Fn++){let Tn=hn[Fn];L.format!==Fs?Pe!==null?Ze?Se&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Fn,0,0,Tn.width,Tn.height,Pe,Tn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Fn,Le,Tn.width,Tn.height,0,Tn.data):an("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Fn,0,0,Tn.width,Tn.height,Pe,Te,Tn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Fn,Le,Tn.width,Tn.height,0,Pe,Te,Tn.data)}}}else{if(hn=L.mipmaps,Ze&&He){hn.length>0&&Qe++;let Oe=xe(fe[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,Le,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(dt){Ze?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,fe[Oe].width,fe[Oe].height,Pe,Te,fe[Oe].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Le,fe[Oe].width,fe[Oe].height,0,Pe,Te,fe[Oe].data);for(let Fn=0;Fn<hn.length;Fn++){let ni=hn[Fn].image[Oe].image;Ze?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Fn+1,0,0,ni.width,ni.height,Pe,Te,ni.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Fn+1,Le,ni.width,ni.height,0,Pe,Te,ni.data)}}else{Ze?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Pe,Te,fe[Oe]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Le,Pe,Te,fe[Oe]);for(let Fn=0;Fn<hn.length;Fn++){let Tn=hn[Fn];Ze?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Fn+1,0,0,Pe,Te,Tn.image[Oe]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Fn+1,Le,Pe,Te,Tn.image[Oe])}}}F(L)&&L.mipmapsAutoUpdate===!0&&D(n.TEXTURE_CUBE_MAP),ve.__version=te.version,L.onUpdate&&L.onUpdate(L)}J.__version=L.version}function Ht(J,L,Pt,ue,te,ve){let Me=r.convert(Pt.format,Pt.colorSpace),se=r.convert(Pt.type),le=R(Pt.internalFormat,Me,se,Pt.normalized,Pt.colorSpace),Re=i.get(L),dt=i.get(Pt);if(dt.__renderTarget=L,!Re.__hasExternalTextures){let fe=Math.max(1,L.width>>ve),ne=Math.max(1,L.height>>ve);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?e.texImage3D(te,ve,le,fe,ne,L.depth,0,Me,se,null):e.texImage2D(te,ve,le,fe,ne,0,Me,se,null)}e.bindFramebuffer(n.FRAMEBUFFER,J),ae(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,te,dt.__webglTexture,0,pe(L)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,te,dt.__webglTexture,ve),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(J,L,Pt){if(n.bindRenderbuffer(n.RENDERBUFFER,J),L.depthBuffer){let ue=L.depthTexture,te=ue&&ue.isDepthTexture?ue.type:null,ve=b(L.stencilBuffer,te),Me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ae(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe(L),ve,L.width,L.height):Pt?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe(L),ve,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,ve,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,J)}else{let ue=L.textures;for(let te=0;te<ue.length;te++){let ve=ue[te],Me=r.convert(ve.format,ve.colorSpace),se=r.convert(ve.type),le=R(ve.internalFormat,Me,se,ve.normalized,ve.colorSpace);ae(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe(L),le,L.width,L.height):Pt?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe(L),le,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,le,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(J,L,Pt){let ue=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,J),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(L.depthTexture);te.__renderTarget=L;let ve=ue?L.depthTexture.image[0]:L.depthTexture.image;(!te.__webglTexture||ve.width!==L.width||ve.height!==L.height)&&(ve.width=L.width,ve.height=L.height,L.depthTexture.needsUpdate=!0),ue?Ut(L.depthTexture,0):Tt(L.depthTexture,0);let Me=te.__webglTexture,se=pe(L),le=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt:n.TEXTURE_2D,Re=L.depthTexture.format===Sr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(L.depthTexture.format===yr)ae(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,le,Me,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Re,le,Me,0);else if(L.depthTexture.format===Sr)ae(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,le,Me,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Re,le,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(J){let L=i.get(J),Pt=J.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==J.depthTexture){let ue=J.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),ue){let te=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,ue.removeEventListener("dispose",te)};ue.addEventListener("dispose",te),L.__depthDisposeCallback=te}L.__boundDepthTexture=ue}if(J.depthTexture&&!L.__autoAllocateDepthBuffer)if(Pt)for(let ue=0;ue<6;ue++)Yt(L.__webglFramebuffer[ue],J,ue);else J.texture.mipmaps.length>0?Yt(L.__webglFramebuffer[0],J,0):Yt(L.__webglFramebuffer,J,0);else if(Pt){L.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[ue]),L.__webglDepthbuffer[ue]===void 0)L.__webglDepthbuffer[ue]=n.createRenderbuffer(),Ft(L.__webglDepthbuffer[ue],J,!1);else{let te=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=L.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ve)}}else if(J.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),Ft(L.__webglDepthbuffer,J,!1);else{let te=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ve)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(J,L,Pt){let ue=i.get(J);L!==void 0&&Ht(ue.__webglFramebuffer,J,J.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Pt!==void 0&&$t(J)}function Et(J){let L=J.texture,Pt=i.get(J),ue=i.get(L);J.addEventListener("dispose",N),$(J);let te=J.textures,ve=J.isWebGLCubeRenderTarget===!0,Me=te.length>1;if(Me||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=L.version,o.memory.textures++),ve){Pt.__webglFramebuffer=[];for(let se=0;se<6;se++)if(L.mipmaps.length>0){Pt.__webglFramebuffer[se]=[];for(let le=0;le<L.mipmaps.length;le++)Pt.__webglFramebuffer[se][le]=n.createFramebuffer()}else Pt.__webglFramebuffer[se]=n.createFramebuffer()}else{if(L.mipmaps.length>0){Pt.__webglFramebuffer=[];for(let se=0;se<L.mipmaps.length;se++)Pt.__webglFramebuffer[se]=n.createFramebuffer()}else Pt.__webglFramebuffer=n.createFramebuffer();if(Me)for(let se=0,le=te.length;se<le;se++){let Re=i.get(te[se]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(J.samples>0&&ae(J)===!1){Pt.__webglMultisampledFramebuffer=n.createFramebuffer(),Pt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);for(let se=0;se<te.length;se++){let le=te[se];Pt.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Pt.__webglColorRenderbuffer[se]);let Re=r.convert(le.format,le.colorSpace),dt=r.convert(le.type),fe=R(le.internalFormat,Re,dt,le.normalized,le.colorSpace,J.isXRRenderTarget===!0),ne=pe(J);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,fe,J.width,J.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),J.depthBuffer&&(Pt.__webglDepthRenderbuffer=n.createRenderbuffer(),Ft(Pt.__webglDepthRenderbuffer,J,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){e.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),ot(n.TEXTURE_CUBE_MAP,L);for(let se=0;se<6;se++)if(L.mipmaps.length>0)for(let le=0;le<L.mipmaps.length;le++)Ht(Pt.__webglFramebuffer[se][le],J,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,le);else Ht(Pt.__webglFramebuffer[se],J,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);F(L)?D(n.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(Me){for(let se=0,le=te.length;se<le;se++){let Re=te[se],dt=i.get(Re),fe=n.TEXTURE_2D;(J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(fe=J.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(fe,dt.__webglTexture),ot(fe,Re),Ht(Pt.__webglFramebuffer,J,Re,n.COLOR_ATTACHMENT0+se,fe,0),F(Re)&&D(fe)}e.unbindTexture()}else{let se=n.TEXTURE_2D;if((J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(se=J.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(se,ue.__webglTexture),ot(se,L),L.mipmaps.length>0)for(let le=0;le<L.mipmaps.length;le++)Ht(Pt.__webglFramebuffer[le],J,L,n.COLOR_ATTACHMENT0,se,le);else Ht(Pt.__webglFramebuffer,J,L,n.COLOR_ATTACHMENT0,se,0);F(L)?D(se):L.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}J.depthBuffer&&$t(J)}function V(J){let L=J.textures;for(let Pt=0,ue=L.length;Pt<ue;Pt++){let te=L[Pt];if(F(te)&&te.mipmapsAutoUpdate===!0){let ve=U(J),Me=i.get(te).__webglTexture;e.bindTexture(ve,Me),D(ve),e.unbindTexture()}}}let qt=[];function ie(J){if(J.samples>0){if(ae(J)===!1){let L=J.textures,Pt=J.width,ue=J.height,te=n.COLOR_BUFFER_BIT,ve=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(J),se=L.length>1;if(se)for(let Re=0;Re<L.length;Re++)e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),J.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Re=0;Re<L.length;Re++){if(J.resolveDepthBuffer&&(J.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),J.stencilBuffer&&J.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Re]);let dt=i.get(L[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,dt,0)}n.blitFramebuffer(0,0,Pt,ue,0,0,Pt,ue,te,n.NEAREST),l===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+Re),J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&qt.push(ve),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let Re=0;Re<L.length;Re++){e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Re]);let dt=i.get(L[Re]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&l){let L=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function pe(J){return Math.min(s.maxSamples,J.samples)}function ae(J){let L=i.get(J);return J.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Ae(J){let L=o.render.frame;h.get(J)!==L&&(h.set(J,L),J.update())}function me(J,L){let Pt=J.colorSpace,ue=J.format,te=J.type;return J.isCompressedTexture===!0||J.isVideoTexture===!0||Pt!==tc&&Pt!==wr&&(In.getTransfer(Pt)===zn?(ue!==Fs||te!==Ki)&&an("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pn("WebGLTextures: Unsupported texture color space:",Pt)),L}function xe(J){return typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement?(c.width=J.naturalWidth||J.width,c.height=J.naturalHeight||J.height):typeof VideoFrame<"u"&&J instanceof VideoFrame?(c.width=J.displayWidth,c.height=J.displayHeight):(c.width=J.width,c.height=J.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=G,this.getTextureUnits=q,this.setTextureUnits=ut,this.setTexture2D=Tt,this.setTexture2DArray=mt,this.setTexture3D=Ct,this.setTextureCube=Ut,this.rebindTextures=Ot,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=ae,this.dispose=C}function k_(n,t){function e(i,s=wr){let r,o=In.getTransfer(s);if(i===Ki)return n.UNSIGNED_BYTE;if(i===fh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mu)return n.BYTE;if(i===bu)return n.SHORT;if(i===xa)return n.UNSIGNED_SHORT;if(i===hh)return n.INT;if(i===Ns)return n.UNSIGNED_INT;if(i===vs)return n.FLOAT;if(i===Us)return n.HALF_FLOAT;if(i===Au)return n.ALPHA;if(i===Tu)return n.RGB;if(i===Fs)return n.RGBA;if(i===yr)return n.DEPTH_COMPONENT;if(i===Sr)return n.DEPTH_STENCIL;if(i===dh)return n.RED;if(i===ph)return n.RED_INTEGER;if(i===jr)return n.RG;if(i===mh)return n.RG_INTEGER;if(i===gh)return n.RGBA_INTEGER;if(i===Sc||i===wc||i===Ac||i===Tc)if(o===zn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ac)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xh||i===_h||i===yh||i===vh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_h)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mh||i===bh||i===Sh||i===wh||i===Ah||i===Ec||i===Th)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mh||i===bh)return o===zn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wh)return r.COMPRESSED_R11_EAC;if(i===Ah)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ec)return r.COMPRESSED_RG11_EAC;if(i===Th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eh||i===Rh||i===Ch||i===Ih||i===Ph||i===Lh||i===Dh||i===Nh||i===Uh||i===Fh||i===Oh||i===Bh||i===kh||i===zh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ch)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ih)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ph)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gh||i===Vh||i===Hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gh)return o===zn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wh||i===Xh||i===Rc||i===qh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new pc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new hs({vertexShader:z_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Sn(new ls(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends $s{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,f=null,u=null,d=null,x=typeof XRWebGLBinding<"u",m=new $u,g={},E=e.getContextAttributes(),F=null,D=null,U=[],R=[],b=new Pn,T=null,$=null,Y=new Di;Y.viewport=new ti;let B=new Di;B.viewport=new ti;let N=[Y,B],k=new rh,M=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let Tt=U[it];return Tt===void 0&&(Tt=new ia,U[it]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(it){let Tt=U[it];return Tt===void 0&&(Tt=new ia,U[it]=Tt),Tt.getGripSpace()},this.getHand=function(it){let Tt=U[it];return Tt===void 0&&(Tt=new ia,U[it]=Tt),Tt.getHandSpace()};function X(it){let Tt=R.indexOf(it.inputSource);if(Tt===-1)return;let mt=U[Tt];mt!==void 0&&(mt.update(it.inputSource,it.frame,c||o),mt.dispatchEvent({type:it.type,data:it.inputSource}))}function O(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",z);for(let it=0;it<U.length;it++){let Tt=R[it];Tt!==null&&(R[it]=null,U[it].disconnect(Tt))}M=null,C=null,m.reset();for(let it in g)delete g[it];if(t.setRenderTarget(F),u=null,f=null,p=null,s=null,D=null,bt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(b.width,b.height,!1),$!==null){let it=$.camera;it.fov=$.fov,it.zoom=$.zoom,it.updateProjectionMatrix(),$=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,i.isPresenting===!0&&an("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,i.isPresenting===!0&&an("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(F=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",O),s.addEventListener("inputsourceschange",z),E.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Ct=null,Ut=null;E.depth&&(Ut=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=E.stencil?Sr:yr,Ct=E.stencil?vo:Ns);let at={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(at),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),D=new cs(f.textureWidth,f.textureHeight,{format:Fs,type:Ki,depthTexture:new vr(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let mt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),D=new cs(u.framebufferWidth,u.framebufferHeight,{format:Fs,type:Ki,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(it){for(let Tt=0;Tt<it.removed.length;Tt++){let mt=it.removed[Tt],Ct=R.indexOf(mt);Ct>=0&&(R[Ct]=null,U[Ct].disconnect(mt))}for(let Tt=0;Tt<it.added.length;Tt++){let mt=it.added[Tt],Ct=R.indexOf(mt);if(Ct===-1){for(let at=0;at<U.length;at++)if(at>=R.length){R.push(mt),Ct=at;break}else if(R[at]===null){R[at]=mt,Ct=at;break}if(Ct===-1)break}let Ut=U[Ct];Ut&&Ut.connect(mt)}}function I(it,Tt){Tt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(Tt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let Tt=it.near,mt=it.far;m.texture!==null&&(m.depthNear>0&&(Tt=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),k.near=B.near=Y.near=Tt,k.far=B.far=Y.far=mt,(M!==k.near||C!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),M=k.near,C=k.far),k.layers.mask=it.layers.mask|6,Y.layers.mask=k.layers.mask&-5,B.layers.mask=k.layers.mask&-3;let Ct=it.parent,Ut=k.cameras;I(k,Ct);for(let at=0;at<Ut.length;at++)I(Ut[at],Ct);k.projectionMatrix.copy(Y.projectionMatrix),k.projectionMatrixInverse.copy(Y.projectionMatrixInverse),$===null&&it.isPerspectiveCamera&&($={camera:it,fov:it.fov,zoom:it.zoom}),G(it,k,Ct)};function G(it,Tt,mt){mt===null?it.matrix.copy(Tt.matrixWorld):(it.matrix.copy(mt.matrixWorld),it.matrix.invert(),it.matrix.multiply(Tt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(Tt.projectionMatrix),it.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=ic*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(it){return g[it]};let q=null;function ut(it,Tt){if(h=Tt.getViewerPose(c||o),d=Tt,h!==null){let mt=h.views;u!==null&&(t.setRenderTargetFramebuffer(D,u.framebuffer),t.setRenderTarget(D));let Ct=!1;mt.length!==k.cameras.length&&(k.cameras.length=0,Ct=!0);for(let Z=0;Z<mt.length;Z++){let ot=mt[Z],It=null;if(u!==null)It=u.getViewport(ot);else{let Bt=p.getViewSubImage(f,ot);It=Bt.viewport,Z===0&&(t.setRenderTargetTextures(D,Bt.colorTexture,Bt.depthStencilTexture),t.setRenderTarget(D))}let nt=N[Z];nt===void 0&&(nt=new Di,nt.layers.enable(Z),nt.viewport=new ti,N[Z]=nt),nt.matrix.fromArray(ot.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ot.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(It.x,It.y,It.width,It.height),Z===0&&(k.matrix.copy(nt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ct===!0&&k.cameras.push(nt)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=i.getBinding();let Z=p.getDepthInformation(mt[0]);Z&&Z.isValid&&Z.texture&&m.init(Z,s.renderState)}if(Ut&&Ut.includes("camera-access")&&x){t.state.unbindTexture(),p=i.getBinding();for(let Z=0;Z<mt.length;Z++){let ot=mt[Z].camera;if(ot){let It=g[ot];It||(It=new pc,g[ot]=It);let nt=p.getCameraImage(ot);It.sourceTexture=nt}}}}for(let mt=0;mt<U.length;mt++){let Ct=R[mt],Ut=U[mt];Ct!==null&&Ut!==void 0&&Ut.update(Ct,Tt,c||o)}q&&q(it,Tt),Tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Tt}),d=null}let bt=new w0;bt.setAnimationLoop(ut),this.setAnimationLoop=function(it){q=it},this.dispose=function(){}}},V_=new Nn,N0=new mn;N0.set(-1,0,0,0,1,0,0,0,1);function H_(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Du(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,E,F,D){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,D)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,E,F):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ni&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ni&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let E=t.get(g),F=E.envMap,D=E.envMapRotation;F&&(m.envMap.value=F,m.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(D)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(N0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,E,F){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*E,m.scale.value=F*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,E){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ni&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let E=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function W_(n,t,e,i){let s={},r={};function o(E,F){let D=F.program;i.uniformBlockBinding(E,D,s[E.id])}function a(E,F){let D=s[E.id];D===void 0&&(d(E),D=l(E),s[E.id]=D,E.addEventListener("dispose",m));let U=F.program;i.updateUBOMapping(E,U);let R=t.render.frame;r[E.id]!==R&&(c(E),r[E.id]=R)}function l(E){let F=n.createBuffer(),D=E.__size,U=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,F),n.bufferData(n.UNIFORM_BUFFER,D,U),n.bindBuffer(n.UNIFORM_BUFFER,null),F}function c(E){let F=s[E.id],D=E.uniforms,U=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,F);for(let R=0,b=D.length;R<b;R++){let T=D[R];if(Array.isArray(T))for(let $=0,Y=T.length;$<Y;$++)h(T[$],R,$,U);else h(T,R,0,U)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(E,F,D,U){if(f(E,F,D,U)===!0){let R=E.__offset,b=E.value;if(Array.isArray(b)){let T=0;for(let $=0;$<b.length;$++){let Y=b[$],B=x(Y,!0);p(Y,E.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(b,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,E.__data)}}function p(E,F,D){typeof E=="number"||typeof E=="boolean"?F[D]=E:E.isMatrix3?(F[D]=E.elements[0],F[D+1]=E.elements[1],F[D+2]=E.elements[2],F[D+3]=0,F[D+4]=E.elements[3],F[D+5]=E.elements[4],F[D+6]=E.elements[5],F[D+7]=0,F[D+8]=E.elements[6],F[D+9]=E.elements[7],F[D+10]=E.elements[8],F[D+11]=0):ArrayBuffer.isView(E)?F.set(E.subarray(0,F.length-D),D):E.toArray(F,D)}function f(E,F,D,U){let R=E.value,b=F+"_"+D;if(Array.isArray(R)){U[b]===void 0&&(U[b]=[]);let T=U[b],$=!1;for(let Y=0;Y<R.length;Y++)u(R[Y],T,Y)===!0&&($=!0);return $}return u(R,U,b)}function u(E,F,D){if(F[D]===void 0)return typeof E=="number"||typeof E=="boolean"?F[D]=E:ArrayBuffer.isView(E)?F[D]=E.slice():F[D]=E.clone(),!0;{let U=F[D];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return F[D]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(U.equals(E)===!1)return U.copy(E),!0}}return!1}function d(E){let F=E.uniforms,D=0,U=16;for(let b=0,T=F.length;b<T;b++){let $=Array.isArray(F[b])?F[b]:[F[b]];for(let Y=0,B=$.length;Y<B;Y++){let N=$[Y],k=Array.isArray(N.value)?N.value:[N.value],M=Array.isArray(F[b])||Array.isArray(N.value),C=D;for(let O=0,z=k.length;O<z;O++){let I=k[O],G=x(I,M),q=D%U,ut=q%G.boundary,bt=q+ut;D+=ut,bt!==0&&U-bt<G.storage&&(D+=U-bt),O===0&&(C=D),D+=G.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((D-C)/Float32Array.BYTES_PER_ELEMENT),N.__offset=C}}let R=D%U;return R>0&&(D+=U-R),E.__size=D,E.__cache={},this}function x(E,F){let D={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(D.boundary=4,D.storage=4):E.isVector2?(D.boundary=8,D.storage=8):E.isVector3||E.isColor?(D.boundary=16,D.storage=12):E.isVector4?(D.boundary=16,D.storage=16):E.isMatrix3?(D.boundary=16,D.storage=48):E.isMatrix4?(D.boundary=16,D.storage=64):E.isTexture?an("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(D.boundary=16,D.storage=E.byteLength):an("WebGLRenderer: Unsupported uniform value type.",E),F===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function m(E){let F=E.target;F.removeEventListener("dispose",m),n.deleteBuffer(s[F.id]),delete s[F.id],delete r[F.id]}function g(){for(let E in s)n.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:g}}var X_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ir=null;function q_(){return ir===null&&(ir=new hc(X_,16,16,jr,Us),ir.name="DFG_LUT",ir.minFilter=Vi,ir.magFilter=Vi,ir.wrapS=Js,ir.wrapT=Js,ir.generateMipmaps=!1,ir.needsUpdate=!0),ir}var $h=class{constructor(t={}){let{canvas:e=Zp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Ki}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=u,m=new Set([gh,mh,ph]),g=new Set([Ki,Ns,xa,vo,fh,uh]),E=new Uint32Array(4),F=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},U=null,R=null,b=[],T=[],$=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Y=this,B=!1,N=null,k=null,M=null,C=null;this._outputColorSpace=Li;let X=0,O=0,z=null,I=-1,G=null,q=new ti,ut=new ti,bt=null,it=new sn(0),Tt=0,mt=e.width,Ct=e.height,Ut=1,at=null,Dt=null,Z=new ti(0,0,mt,Ct),ot=new ti(0,0,mt,Ct),It=!1,nt=new qr,Bt=new Vl,kt=!1,Xt=!1,Ht=new Nn,Ft=new Wt,Yt=new ti,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function Et(){return z===null?Ut:1}let V=i;function qt(H,xt){return e.getContext(H,xt)}let ie,pe,ae,Ae,me,xe,J,L,Pt,ue,te,ve,Me,se,le,Re,dt,fe,ne,Pe,Te,Le,Ze;try{let H={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Qe,!1),e.addEventListener("webglcontextrestored",hn,!1),e.addEventListener("webglcontextcreationerror",Oe,!1),V===null){let xt="webgl2";if(V=qt(xt,H),V===null)throw qt(xt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(H){throw e.removeEventListener("webglcontextlost",Qe,!1),e.removeEventListener("webglcontextrestored",hn,!1),e.removeEventListener("webglcontextcreationerror",Oe,!1),pn("WebGLRenderer: "+H.message),H}function He(){ie=new ix(V),ie.init(),Te=new k_(V,ie),pe=new q2(V,ie,t,Te),ae=new O_(V,ie),pe.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),k=V.createFramebuffer(),M=V.createFramebuffer(),C=V.createFramebuffer(),Ae=new ox(V),me=new S_,xe=new B_(V,ie,ae,me,pe,Te,Ae),J=new nx(Y),L=new cm(V),Le=new W2(V,L),Pt=new sx(V,L,Ae,Le),ue=new cx(V,Pt,L,Le,Ae),fe=new ax(V,pe,xe),le=new Y2(me),te=new b_(Y,J,ie,pe,Le,le),ve=new H_(Y,me),Me=new A_,se=new P_(ie),dt=new H2(Y,J,ae,ue,d,l),Re=new F_(Y,ue,pe),Ze=new W_(V,Ae,pe,ae),ne=new X2(V,ie,Ae),Pe=new rx(V,ie,Ae),Ae.programs=te.programs,Y.capabilities=pe,Y.extensions=ie,Y.properties=me,Y.renderLists=Me,Y.shadowMap=Re,Y.state=ae,Y.info=Ae}x!==Ki&&($=new hx(x,e.width,e.height,a,s,r));let Se=new ju(Y,V);this.xr=Se,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let H=ie.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=ie.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return Ut},this.setPixelRatio=function(H){H!==void 0&&(Ut=H,this.setSize(mt,Ct,!1))},this.getSize=function(H){return H.set(mt,Ct)},this.setSize=function(H,xt,jt=!0){if(Se.isPresenting){an("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=H,Ct=xt,e.width=Math.floor(H*Ut),e.height=Math.floor(xt*Ut),jt===!0&&(e.style.width=H+"px",e.style.height=xt+"px"),$!==null&&$.setSize(e.width,e.height),this.setViewport(0,0,H,xt)},this.getDrawingBufferSize=function(H){return H.set(mt*Ut,Ct*Ut).floor()},this.setDrawingBufferSize=function(H,xt,jt){mt=H,Ct=xt,Ut=jt,e.width=Math.floor(H*jt),e.height=Math.floor(xt*jt),this.setViewport(0,0,H,xt)},this.setEffects=function(H){if(x===Ki){pn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(H){for(let xt=0;xt<H.length;xt++)if(H[xt].isOutputPass===!0){an("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(H||[])},this.getCurrentViewport=function(H){return H.copy(q)},this.getViewport=function(H){return H.copy(Z)},this.setViewport=function(H,xt,jt,Gt){H.isVector4?Z.set(H.x,H.y,H.z,H.w):Z.set(H,xt,jt,Gt),ae.viewport(q.copy(Z).multiplyScalar(Et()).round())},this.getScissor=function(H){return H.copy(ot)},this.setScissor=function(H,xt,jt,Gt){H.isVector4?ot.set(H.x,H.y,H.z,H.w):ot.set(H,xt,jt,Gt),ae.scissor(ut.copy(ot).multiplyScalar(Et()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(H){ae.setScissorTest(It=H)},this.setOpaqueSort=function(H){at=H},this.setTransparentSort=function(H){Dt=H},this.getClearColor=function(H){return H.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(H=!0,xt=!0,jt=!0){let Gt=0;if(H){let Zt=!1;if(z!==null){let Ne=z.texture.format;Zt=m.has(Ne)}if(Zt){let Ne=z.texture.type,We=g.has(Ne),Ce=dt.getClearColor(),ke=dt.getClearAlpha(),_e=Ce.r,fn=Ce.g,wn=Ce.b;We?(E[0]=_e,E[1]=fn,E[2]=wn,E[3]=ke,V.clearBufferuiv(V.COLOR,0,E)):(F[0]=_e,F[1]=fn,F[2]=wn,F[3]=ke,V.clearBufferiv(V.COLOR,0,F))}else Gt|=V.COLOR_BUFFER_BIT}xt&&(Gt|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),jt&&(Gt|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Gt!==0&&V.clear(Gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(H){H.setRenderer(this),N=H},this.dispose=function(){e.removeEventListener("webglcontextlost",Qe,!1),e.removeEventListener("webglcontextrestored",hn,!1),e.removeEventListener("webglcontextcreationerror",Oe,!1),dt.dispose(),Me.dispose(),se.dispose(),xe.dispose(),me.dispose(),J.dispose(),ue.dispose(),Pt.dispose(),Le.dispose(),Ze.dispose(),te.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Eo),Se.removeEventListener("sessionend",re),De.stop()};function Qe(H){H.preventDefault(),Pu("WebGLRenderer: Context Lost."),B=!0}function hn(){Pu("WebGLRenderer: Context Restored."),B=!1;let H=Ae.autoReset,xt=Re.enabled,jt=Re.autoUpdate,Gt=Re.needsUpdate,Zt=Re.type;He(),Ae.autoReset=H,Re.enabled=xt,Re.autoUpdate=jt,Re.needsUpdate=Gt,Re.type=Zt}function Oe(H){pn("WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function Fn(H){let xt=H.target;xt.removeEventListener("dispose",Fn),Tn(xt)}function Tn(H){ni(H),me.remove(H)}function ni(H){let xt=me.get(H).programs;xt!==void 0&&(xt.forEach(function(jt){te.releaseProgram(jt)}),H.isShaderMaterial&&te.releaseShaderCache(H))}this.renderBufferDirect=function(H,xt,jt,Gt,Zt,Ne){xt===null&&(xt=$t);let We=Zt.isMesh&&Zt.matrixWorld.determinantAffine()<0,Ce=ff(H,xt,jt,Gt,Zt);ae.setMaterial(Gt,We);let ke=jt.index,_e=1;if(Gt.wireframe===!0){if(ke=Pt.getWireframeAttribute(jt),ke===void 0)return;_e=2}let fn=jt.drawRange,wn=jt.attributes.position,Be=fn.start*_e,on=(fn.start+fn.count)*_e;Ne!==null&&(Be=Math.max(Be,Ne.start*_e),on=Math.min(on,(Ne.start+Ne.count)*_e)),ke!==null?(Be=Math.max(Be,0),on=Math.min(on,ke.count)):wn!=null&&(Be=Math.max(Be,0),on=Math.min(on,wn.count));let Xe=on-Be;if(Xe<0||Xe===1/0)return;Le.setup(Zt,Gt,Ce,jt,ke);let Gn,Rn=ne;if(ke!==null&&(Gn=L.get(ke),Rn=Pe,Rn.setIndex(Gn)),Zt.isMesh)Gt.wireframe===!0?(ae.setLineWidth(Gt.wireframeLinewidth*Et()),Rn.setMode(V.LINES)):Rn.setMode(V.TRIANGLES);else if(Zt.isLine){let pi=Gt.linewidth;pi===void 0&&(pi=1),ae.setLineWidth(pi*Et()),Zt.isLineSegments?Rn.setMode(V.LINES):Zt.isLineLoop?Rn.setMode(V.LINE_LOOP):Rn.setMode(V.LINE_STRIP)}else Zt.isPoints?Rn.setMode(V.POINTS):Zt.isSprite&&Rn.setMode(V.TRIANGLES);if(Zt.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Rn.renderMultiDraw(Zt._multiDrawStarts,Zt._multiDrawCounts,Zt._multiDrawCount);else{let pi=Zt._multiDrawStarts,Je=Zt._multiDrawCounts,Bn=Zt._multiDrawCount,Mn=ke?L.get(ke).bytesPerElement:1,Gi=me.get(Gt).currentProgram.getUniforms();for(let ri=0;ri<Bn;ri++)Gi.setValue(V,"_gl_DrawID",ri),Rn.render(pi[ri]/Mn,Je[ri])}else if(Zt.isInstancedMesh)Rn.renderInstances(Be,Xe,Zt.count);else if(jt.isInstancedBufferGeometry){let pi=jt._maxInstanceCount!==void 0?jt._maxInstanceCount:1/0,Je=Math.min(jt.instanceCount,pi);Rn.renderInstances(Be,Xe,Je)}else Rn.render(Be,Xe)};function kc(H,xt,jt,Gt){N!==null&&H.isNodeMaterial&&N.setObject(Gt,H),kt===!0&&le.setState(H,jt,!1),H.transparent===!0&&H.side===Wi&&H.forceSinglePass===!1?(H.side=Ni,H.needsUpdate=!0,so(H,xt,Gt),H.side=$r,H.needsUpdate=!0,so(H,xt,Gt),H.side=Wi):so(H,xt,Gt)}this.compile=function(H,xt,jt=null){jt===null&&(jt=H),N!==null&&N.renderStart(H,xt,jt),R=se.get(jt),R.init(xt),T.push(R),jt.traverseVisible(function(Zt){Zt.isLight&&Zt.layers.test(xt.layers)&&(R.pushLight(Zt),Zt.castShadow&&R.pushShadow(Zt))}),H!==jt&&H.traverseVisible(function(Zt){Zt.isLight&&Zt.layers.test(xt.layers)&&(R.pushLight(Zt),Zt.castShadow&&R.pushShadow(Zt))}),R.setupLights(),N!==null&&N.updateLights(R.state.lightsArray),Xt=this.localClippingEnabled,kt=le.init(this.clippingPlanes,Xt),kt===!0&&le.setGlobalState(this.clippingPlanes,xt),N!==null&&Re.render(R.state.shadowsArray,jt,xt);let Gt=new Set;return H.traverse(function(Zt){if(!(Zt.isMesh||Zt.isPoints||Zt.isLine||Zt.isSprite))return;let Ne=Zt.material;if(Ne)if(Array.isArray(Ne))for(let We=0;We<Ne.length;We++){let Ce=Ne[We];kc(Ce,jt,xt,Zt),Gt.add(Ce)}else kc(Ne,jt,xt,Zt),Gt.add(Ne)}),R=T.pop(),N!==null&&N.renderEnd(),Gt},this.compileAsync=function(H,xt,jt=null){let Gt=this.compile(H,xt,jt);return new Promise(Zt=>{function Ne(){if(Gt.forEach(function(We){let ke=me.get(We).currentProgram;(ke===void 0||ke.isReady())&&Gt.delete(We)}),Gt.size===0){Zt(H);return}setTimeout(Ne,10)}ie.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let yn=null;function Ss(H){yn&&yn(H)}function Eo(){De.stop()}function re(){De.start()}let De=new w0;De.setAnimationLoop(Ss),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(H){yn=H,Se.setAnimationLoop(H),H===null?De.stop():De.start()},Se.addEventListener("sessionstart",Eo),Se.addEventListener("sessionend",re),this.render=function(H,xt){if(xt!==void 0&&xt.isCamera!==!0){pn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;N!==null&&N.renderStart(H,xt);let jt=Se.enabled===!0&&Se.isPresenting===!0,Gt=$!==null&&(z===null||jt)&&$.begin(Y,z);if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),xt.parent===null&&xt.matrixWorldAutoUpdate===!0&&xt.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(xt),xt=Se.getCamera()),H.isScene===!0&&H.onBeforeRender(Y,H,xt,z),R=se.get(H,T.length),R.init(xt),R.state.textureUnits=xe.getTextureUnits(),T.push(R),Ht.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),xt.isArrayCamera?Bt.setFromArrayCamera(xt):nt.setFromProjectionMatrix(Ht,ys,xt.reversedDepth),Xt=this.localClippingEnabled,kt=le.init(this.clippingPlanes,Xt),U=Me.get(H,b.length),U.init(),b.push(U),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let We=Y.xr.getDepthSensingMesh();We!==null&&ze(We,xt,-1/0,Y.sortObjects)}ze(H,xt,0,Y.sortObjects),U.finish(),N!==null&&N.updateLights(R.state.lightsArray),Y.sortObjects===!0&&U.sort(at,Dt),Ot=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Ot&&dt.addToRenderList(U,H),this.info.autoReset===!0&&this.info.reset(),kt===!0&&le.beginShadows();let Zt=R.state.shadowsArray;if(Re.render(Zt,H,xt),kt===!0&&le.endShadows(),(Gt&&$.hasRenderPass())===!1){let We=U.opaque,Ce=U.transmissive;if(R.setupLights(),xt.isArrayCamera){let ke=xt.cameras;if(Ce.length>0)for(let _e=0,fn=ke.length;_e<fn;_e++){let wn=ke[_e];Ea(We,Ce,H,wn)}Ot&&dt.render(H);for(let _e=0,fn=ke.length;_e<fn;_e++){let wn=ke[_e];zc(U,H,wn,wn.viewport)}}else Ce.length>0&&Ea(We,Ce,H,xt),Ot&&dt.render(H),zc(U,H,xt)}z!==null&&O===0&&(xe.updateMultisampleRenderTarget(z),xe.updateRenderTargetMipmap(z)),Gt&&$.end(Y),H.isScene===!0&&H.onAfterRender(Y,H,xt),Le.resetDefaultState(),I=-1,G=null,T.pop(),T.length>0?(R=T[T.length-1],xe.setTextureUnits(R.state.textureUnits),kt===!0&&le.setGlobalState(Y.clippingPlanes,R.state.camera)):R=null,b.pop(),b.length>0?U=b[b.length-1]:U=null,N!==null&&N.renderEnd()};function ze(H,xt,jt,Gt){if(H.visible===!1)return;if(H.layers.test(xt.layers)){if(H.isGroup)jt=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(xt);else if(H.isLight)R.pushLight(H),H.castShadow&&R.pushShadow(H);else if(H.isSprite){let We=xt.isArrayCamera?Bt:nt;if(!H.frustumCulled||H.intersectsFrustum(We)){Gt&&Yt.setFromMatrixPosition(H.matrixWorld).applyMatrix4(Ht);let Ce=ue.update(H),ke=H.material;ke.visible&&U.push(H,Ce,ke,jt,Yt.z,null,xt)}}else if(H.isMesh||H.isLine||H.isPoints){let We=xt.isArrayCamera?Bt:nt;if(!H.frustumCulled||H.intersectsFrustum(We)){let Ce=ue.update(H),ke=H.material;if(Gt&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),Yt.copy(H.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Yt.copy(Ce.boundingSphere.center)),Yt.applyMatrix4(H.matrixWorld).applyMatrix4(Ht)),Array.isArray(ke)){let _e=Ce.groups;for(let fn=0,wn=_e.length;fn<wn;fn++){let Be=_e[fn],on=ke[Be.materialIndex];on&&on.visible&&U.push(H,Ce,on,jt,Yt.z,Be,xt)}}else ke.visible&&U.push(H,Ce,ke,jt,Yt.z,null,xt)}}}let Ne=H.children;for(let We=0,Ce=Ne.length;We<Ce;We++)ze(Ne[We],xt,jt,Gt)}function zc(H,xt,jt,Gt){let{opaque:Zt,transmissive:Ne,transparent:We}=H;R.setupLightsView(jt),kt===!0&&le.setGlobalState(Y.clippingPlanes,jt),Gt&&ae.viewport(q.copy(Gt)),Zt.length>0&&Rr(Zt,xt,jt),Ne.length>0&&Rr(Ne,xt,jt),We.length>0&&Rr(We,xt,jt),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Ea(H,xt,jt,Gt){if((jt.isScene===!0?jt.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Gt.id]===void 0){let Be=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Gt.id]=new cs(1,1,{generateMipmaps:!0,type:Be?Us:Ki,minFilter:br,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:In.workingColorSpace})}let Ne=R.state.transmissionRenderTarget[Gt.id],We=Gt.viewport||q;Ne.setSize(We.z*Y.transmissionResolutionScale,We.w*Y.transmissionResolutionScale);let Ce=Y.getRenderTarget(),ke=Y.getActiveCubeFace(),_e=Y.getActiveMipmapLevel();Y.setRenderTarget(Ne),Y.getClearColor(it),Tt=Y.getClearAlpha(),Tt<1&&Y.setClearColor(16777215,.5),Y.clear(),Ot&&dt.render(jt);let fn=Y.toneMapping;Y.toneMapping=nr;let wn=Gt.viewport;if(Gt.viewport!==void 0&&(Gt.viewport=void 0),R.setupLightsView(Gt),kt===!0&&le.setGlobalState(Y.clippingPlanes,Gt),Rr(H,jt,Gt),xe.updateMultisampleRenderTarget(Ne),xe.updateRenderTargetMipmap(Ne),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let on=0,Xe=xt.length;on<Xe;on++){let Gn=xt[on],{object:Rn,geometry:pi,material:Je,group:Bn}=Gn;if(Je.side===Wi&&Rn.layers.test(Gt.layers)){let Mn=Je.side;Je.side=Ni,Je.needsUpdate=!0,Ra(Rn,jt,Gt,pi,Je,Bn),Je.side=Mn,Je.needsUpdate=!0,Be=!0}}Be===!0&&(xe.updateMultisampleRenderTarget(Ne),xe.updateRenderTargetMipmap(Ne))}Y.setRenderTarget(Ce,ke,_e),Y.setClearColor(it,Tt),wn!==void 0&&(Gt.viewport=wn),Y.toneMapping=fn}function Rr(H,xt,jt){let Gt=xt.isScene===!0?xt.overrideMaterial:null;for(let Zt=0,Ne=H.length;Zt<Ne;Zt++){let We=H[Zt],{object:Ce,geometry:ke,group:_e}=We,fn=We.material;fn.allowOverride===!0&&Gt!==null&&(fn=Gt),Ce.layers.test(jt.layers)&&Ra(Ce,xt,jt,ke,fn,_e)}}function Ra(H,xt,jt,Gt,Zt,Ne){N!==null&&Zt.isNodeMaterial&&N.setObject(H,Zt),H.onBeforeRender(Y,xt,jt,Gt,Zt,Ne),H.modelViewMatrix.multiplyMatrices(jt.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),Zt.onBeforeRender(Y,xt,jt,Gt,H,Ne),Zt.transparent===!0&&Zt.side===Wi&&Zt.forceSinglePass===!1?(Zt.side=Ni,Zt.needsUpdate=!0,Y.renderBufferDirect(jt,xt,Gt,Zt,H,Ne),Zt.side=$r,Zt.needsUpdate=!0,Y.renderBufferDirect(jt,xt,Gt,Zt,H,Ne),Zt.side=Wi):Y.renderBufferDirect(jt,xt,Gt,Zt,H,Ne),H.onAfterRender(Y,xt,jt,Gt,Zt,Ne)}function En(H){let xt=0;for(let jt of H)jt.texture!==null&&xt++;return xt}function so(H,xt,jt){xt.isScene!==!0&&(xt=$t);let Gt=me.get(H),Zt=R.state.lights,Ne=R.state.shadowsArray,We=Zt.state.version,Ce=te.getParameters(H,Zt.state,Ne,xt,jt,R.state.lightProbeGridArray),ke=te.getProgramCacheKey(Ce),_e=Gt.programs;Gt.environment=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?xt.environment:null,Gt.fog=xt.fog;let fn=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap;Gt.envMap=J.get(H.envMap||Gt.environment,fn),Gt.envMapRotation=Gt.environment!==null&&H.envMap===null?xt.environmentRotation:H.envMapRotation,_e===void 0&&(H.addEventListener("dispose",Fn),_e=new Map,Gt.programs=_e,Gt.programVariants=new Map);let wn=_e.get(ke);if(wn!==void 0){if(Gt.currentProgram===wn&&Gt.lightsStateVersion===We)return Vc(H,Ce),wn}else Ce.uniforms=te.getUniforms(H),N!==null&&H.isNodeMaterial&&N.build(H,jt,Ce),H.onBeforeCompile(Ce,Y),wn=te.acquireProgram(Ce,ke),_e.set(ke,wn),Gt.uniforms=Ce.uniforms;let Be=Gt.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(Be.clippingPlanes=le.uniform),Vc(H,Ce),Gt.needsLights=Hc(H),Gt.lightsStateVersion=We,Gt.needsLights&&(Be.ambientLightColor.value=Zt.state.ambient,Be.lightProbe.value=Zt.state.probe,Be.sunLights.value=Zt.state.sun,Be.sunLightShadows.value=Zt.state.sunShadow,Be.directionalLights.value=Zt.state.directional,Be.directionalLightShadows.value=Zt.state.directionalShadow,Be.spotLights.value=Zt.state.spot,Be.spotLightShadows.value=Zt.state.spotShadow,Be.rectAreaLights.value=Zt.state.rectArea,Be.ltc_1.value=Zt.state.rectAreaLTC1,Be.ltc_2.value=Zt.state.rectAreaLTC2,Be.pointLights.value=Zt.state.point,Be.pointLightShadows.value=Zt.state.pointShadow,Be.hemisphereLights.value=Zt.state.hemi,Be.sunShadowMatrix.value=Zt.state.sunShadowMatrix,Be.sunShadowCascade.value=Zt.state.sunShadowCascade,Be.directionalShadowMatrix.value=Zt.state.directionalShadowMatrix,Be.spotLightMatrix.value=Zt.state.spotLightMatrix,Be.spotLightMap.value=Zt.state.spotLightMap,Be.pointShadowMatrix.value=Zt.state.pointShadowMatrix),Gt.numLightProbeGrids=En(R.state.lightProbeGridArray),Gt.currentProgram=wn,Gt.uniformsList=null,wn}function Yi(H,xt,jt,Gt,Zt){let Ne=me.get(H),We=Ne.currentProgram.id+","+Gt+","+Zt,Ce=Ne.programVariants.get(We);return Ce===void 0?(Ce=so(H,xt,jt),Ne.programVariants.set(We,Ce)):(Ne.currentProgram=Ce,Ne.uniformsList=null,Ne.outputColorSpace=Gt,Ne.toneMapping=Zt),Ce}function Gc(H){if(H.uniformsList===null){let xt=H.currentProgram.getUniforms();H.uniformsList=_a.seqWithValue(xt.seq,H.uniforms)}return H.uniformsList}function Vc(H,xt){let jt=me.get(H);jt.outputColorSpace=xt.outputColorSpace,jt.batching=xt.batching,jt.batchingColor=xt.batchingColor,jt.instancing=xt.instancing,jt.instancingColor=xt.instancingColor,jt.instancingMorph=xt.instancingMorph,jt.skinning=xt.skinning,jt.morphTargets=xt.morphTargets,jt.morphNormals=xt.morphNormals,jt.morphColors=xt.morphColors,jt.morphTargetsCount=xt.morphTargetsCount,jt.numClippingPlanes=xt.numClippingPlanes,jt.numIntersection=xt.numClipIntersection,jt.vertexAlphas=xt.vertexAlphas,jt.vertexTangents=xt.vertexTangents,jt.toneMapping=xt.toneMapping}function ff(H,xt,jt,Gt,Zt){xt.isScene!==!0&&(xt=$t),xe.resetTextureUnits();let Ne=xt.fog,We=Gt.isMeshStandardMaterial||Gt.isMeshLambertMaterial||Gt.isMeshPhongMaterial?xt.environment:null,Ce=z===null?Y.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:In.workingColorSpace,ke=Gt.isMeshStandardMaterial||Gt.isMeshLambertMaterial&&!Gt.envMap||Gt.isMeshPhongMaterial&&!Gt.envMap,_e=J.get(Gt.envMap||We,ke),fn=Gt.vertexColors===!0&&!!jt.attributes.color&&jt.attributes.color.itemSize===4,wn=!!jt.attributes.tangent&&(!!Gt.normalMap||Gt.anisotropy>0),Be=!!jt.morphAttributes.position,on=!!jt.morphAttributes.normal,Xe=!!jt.morphAttributes.color,Gn=nr;Gt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Gn=Y.toneMapping);let Rn=jt.morphAttributes.position||jt.morphAttributes.normal||jt.morphAttributes.color,pi=Rn!==void 0?Rn.length:0,Je=me.get(Gt),Bn=R.state.lights;if(kt===!0&&(Xt===!0||H!==G)){let Hn=H===G&&Gt.id===I;le.setState(Gt,H,Hn)}let Mn=!1,Gi=!1;Gt.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Bn.state.version||Zt.isBatchedMesh&&Je.batching===!1||!Zt.isBatchedMesh&&Je.batching===!0||Zt.isBatchedMesh&&Je.batchingColor===!0&&Zt._colorsTexture===null||Zt.isBatchedMesh&&Je.batchingColor===!1&&Zt._colorsTexture!==null||Zt.isInstancedMesh&&Je.instancing===!1||!Zt.isInstancedMesh&&Je.instancing===!0||Zt.isSkinnedMesh&&Je.skinning===!1||!Zt.isSkinnedMesh&&Je.skinning===!0||Zt.isInstancedMesh&&Je.instancingColor===!0&&Zt.instanceColor===null||Zt.isInstancedMesh&&Je.instancingColor===!1&&Zt.instanceColor!==null||Zt.isInstancedMesh&&Je.instancingMorph===!0&&Zt.morphTexture===null||Zt.isInstancedMesh&&Je.instancingMorph===!1&&Zt.morphTexture!==null||Je.envMap!==_e||Gt.fog===!0&&Je.fog!==Ne||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==le.numPlanes||Je.numIntersection!==le.numIntersection)||Je.vertexAlphas!==fn||Je.vertexTangents!==wn||Je.morphTargets!==Be||Je.morphNormals!==on||Je.morphColors!==Xe||Je.morphTargetsCount!==pi||Je.numLightProbeGrids!==En(R.state.lightProbeGridArray)?Mn=!0:(Je.outputColorSpace!==Ce||Je.toneMapping!==Gn)&&(Gi=!0):(Mn=!0,Je.__version=Gt.version);let ri=Je.currentProgram;(Mn===!0||Gi===!0)&&(ri=Gi===!0?Yi(Gt,xt,Zt,Ce,Gn):so(Gt,xt,Zt),N&&Gt.isNodeMaterial&&N.onUpdateProgram(Gt,ri,Je));let Cr=!1,Gs=!1,Vs=!1,An=ri.getUniforms(),Mi=Je.uniforms;if(ae.useProgram(ri.program)&&(Cr=!0,Gs=!0,Vs=!0),Gt.id!==I&&(I=Gt.id,Gs=!0),Cr||G!==H){ae.buffers.depth.getReversed()&&H.reversedDepth!==!0&&(H._reversedDepth=!0,H.updateProjectionMatrix()),An.setValue(V,"projectionMatrix",H.projectionMatrix),An.setValue(V,"viewMatrix",H.matrixWorldInverse);let ii=An.map.cameraPosition;ii!==void 0&&ii.setValue(V,Ft.setFromMatrixPosition(H.matrixWorld)),pe.logarithmicDepthBuffer&&An.setValue(V,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(Gt.isMeshPhongMaterial||Gt.isMeshToonMaterial||Gt.isMeshLambertMaterial||Gt.isMeshBasicMaterial||Gt.isMeshStandardMaterial||Gt.isShaderMaterial)&&An.setValue(V,"isOrthographic",H.isOrthographicCamera===!0),G!==H&&(G=H,Gs=!0,Vs=!0)}if(Je.needsLights&&(Bn.state.sunShadowMap.length>0&&An.setValue(V,"sunShadowMap",Bn.state.sunShadowMap,xe),Bn.state.directionalShadowMap.length>0&&An.setValue(V,"directionalShadowMap",Bn.state.directionalShadowMap,xe),Bn.state.spotShadowMap.length>0&&An.setValue(V,"spotShadowMap",Bn.state.spotShadowMap,xe),Bn.state.pointShadowMap.length>0&&An.setValue(V,"pointShadowMap",Bn.state.pointShadowMap,xe)),Zt.isSkinnedMesh){An.setOptional(V,Zt,"bindMatrix"),An.setOptional(V,Zt,"bindMatrixInverse");let Hn=Zt.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),An.setValue(V,"boneTexture",Hn.boneTexture,xe))}Zt.isBatchedMesh&&(An.setOptional(V,Zt,"batchingTexture"),An.setValue(V,"batchingTexture",Zt._matricesTexture,xe),An.setOptional(V,Zt,"batchingIdTexture"),An.setValue(V,"batchingIdTexture",Zt._indirectTexture,xe),An.setOptional(V,Zt,"batchingColorTexture"),Zt._colorsTexture!==null&&An.setValue(V,"batchingColorTexture",Zt._colorsTexture,xe));let is=jt.morphAttributes;if((is.position!==void 0||is.normal!==void 0||is.color!==void 0)&&fe.update(Zt,jt,ri),(Gs||Je.receiveShadow!==Zt.receiveShadow)&&(Je.receiveShadow=Zt.receiveShadow,An.setValue(V,"receiveShadow",Zt.receiveShadow)),(Gt.isMeshStandardMaterial||Gt.isMeshLambertMaterial||Gt.isMeshPhongMaterial)&&Gt.envMap===null&&xt.environment!==null&&(Mi.envMapIntensity.value=xt.environmentIntensity),Mi.dfgLUT!==void 0&&(Mi.dfgLUT.value=q_()),Gs){if(An.setValue(V,"toneMappingExposure",Y.toneMappingExposure),Je.needsLights&&Ca(Mi,Vs),Ne&&Gt.fog===!0&&ve.refreshFogUniforms(Mi,Ne),ve.refreshMaterialUniforms(Mi,Gt,Ut,Ct,R.state.transmissionRenderTarget[H.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Hn=D,ii=0;for(let Zi of R.state.lightProbeGridArray)Zi.texture!==null&&(Hn.textures[ii]=Zi.texture,Hn.min[ii]=Zi.boundingBox.min,Hn.max[ii]=Zi.boundingBox.max,Hn.resolution[ii]=Zi.resolution,ii++);for(let Zi in Hn)Hn[Zi].length=ii;Mi.probesSH.value=Hn.textures,Mi.probesMin.value=Hn.min,Mi.probesMax.value=Hn.max,Mi.probesResolution.value=Hn.resolution}_a.upload(V,Gc(Je),Mi,xe)}if(Gt.isShaderMaterial&&Gt.uniformsNeedUpdate===!0&&(_a.upload(V,Gc(Je),Mi,xe),Gt.uniformsNeedUpdate=!1),Gt.isSpriteMaterial&&An.setValue(V,"center",Zt.center),An.setValue(V,"modelViewMatrix",Zt.modelViewMatrix),An.setValue(V,"normalMatrix",Zt.normalMatrix),An.setValue(V,"modelMatrix",Zt.matrixWorld),Gt.uniformsGroups!==void 0){let Hn=Gt.uniformsGroups;for(let ii=0,Zi=Hn.length;ii<Zi;ii++){let qn=Hn[ii];Ze.update(qn,ri),Ze.bind(qn,ri)}}return ri}function Ca(H,xt){H.ambientLightColor.needsUpdate=xt,H.lightProbe.needsUpdate=xt,H.sunLights.needsUpdate=xt,H.sunLightShadows.needsUpdate=xt,H.directionalLights.needsUpdate=xt,H.directionalLightShadows.needsUpdate=xt,H.pointLights.needsUpdate=xt,H.pointLightShadows.needsUpdate=xt,H.spotLights.needsUpdate=xt,H.spotLightShadows.needsUpdate=xt,H.rectAreaLights.needsUpdate=xt,H.hemisphereLights.needsUpdate=xt}function Hc(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(H,xt,jt){let Gt=me.get(H);Gt.__autoAllocateDepthBuffer=H.resolveDepthBuffer===!1,Gt.__autoAllocateDepthBuffer===!1&&(Gt.__useRenderToTexture=!1),me.get(H.texture).__webglTexture=xt,me.get(H.depthTexture).__webglTexture=Gt.__autoAllocateDepthBuffer?void 0:jt,Gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(H,xt){let jt=me.get(H);jt.__webglFramebuffer=xt,jt.__useDefaultFramebuffer=xt===void 0},this.setRenderTarget=function(H,xt=0,jt=0){z=H,X=xt,O=jt;let Gt=null,Zt=!1,Ne=!1;if(H){let Ce=me.get(H);if(Ce.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(V.FRAMEBUFFER,Ce.__webglFramebuffer),q.copy(H.viewport),ut.copy(H.scissor),bt=H.scissorTest,ae.viewport(q),ae.scissor(ut),ae.setScissorTest(bt),I=-1;return}else if(Ce.__webglFramebuffer===void 0)xe.setupRenderTarget(H);else if(Ce.__hasExternalTextures)xe.rebindTextures(H,me.get(H.texture).__webglTexture,me.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let fn=H.depthTexture;if(Ce.__boundDepthTexture!==fn){if(fn!==null&&me.has(fn)&&(H.width!==fn.image.width||H.height!==fn.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(H)}}let ke=H.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ne=!0);let _e=me.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(_e[xt])?Gt=_e[xt][jt]:Gt=_e[xt],Zt=!0):H.samples>0&&xe.useMultisampledRTT(H)===!1?Gt=me.get(H).__webglMultisampledFramebuffer:Array.isArray(_e)?Gt=_e[jt]:Gt=_e,q.copy(H.viewport),ut.copy(H.scissor),bt=H.scissorTest}else q.copy(Z).multiplyScalar(Ut).floor(),ut.copy(ot).multiplyScalar(Ut).floor(),bt=It;if(jt!==0&&(Gt=k),ae.bindFramebuffer(V.FRAMEBUFFER,Gt)&&ae.drawBuffers(H,Gt),ae.viewport(q),ae.scissor(ut),ae.setScissorTest(bt),Zt){let Ce=me.get(H.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ce.__webglTexture,jt)}else if(Ne){let Ce=xt;for(let ke=0;ke<H.textures.length;ke++){let _e=me.get(H.textures[ke]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+ke,_e.__webglTexture,jt,Ce)}}else if(H!==null&&jt!==0){let Ce=me.get(H.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ce.__webglTexture,jt)}I=-1};function tn(H){let xt=me.get(H);return(xt.__readFormat!==H.format||xt.__readType!==H.type)&&(xt.__readFormat=H.format,xt.__readType=H.type,xt.__formatReadable=pe.textureFormatReadable(H.format),xt.__typeReadable=pe.textureTypeReadable(H.type)),xt}this.readRenderTargetPixels=function(H,xt,jt,Gt,Zt,Ne,We,Ce=0){if(!(H&&H.isWebGLRenderTarget)){pn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=me.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We],Array.isArray(ke)&&(ke=ke[0])),ke){ae.bindFramebuffer(V.FRAMEBUFFER,ke);try{let _e=H.textures[Ce],fn=_e.format,wn=_e.type;H.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ce);let Be=tn(_e);if(Be.__formatReadable===!1){pn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){pn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}xt>=0&&xt<=H.width-Gt&&jt>=0&&jt<=H.height-Zt&&V.readPixels(xt,jt,Gt,Zt,Te.convert(fn),Te.convert(wn),Ne)}finally{let _e=z!==null?me.get(z).__webglFramebuffer:null;ae.bindFramebuffer(V.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(H,xt,jt,Gt,Zt,Ne,We,Ce=0){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=me.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We],Array.isArray(ke)&&(ke=ke[0])),ke)if(xt>=0&&xt<=H.width-Gt&&jt>=0&&jt<=H.height-Zt){ae.bindFramebuffer(V.FRAMEBUFFER,ke);let _e=H.textures[Ce],fn=_e.format,wn=_e.type;H.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ce);let Be=tn(_e);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,on),V.bufferData(V.PIXEL_PACK_BUFFER,Ne.byteLength,V.STREAM_READ),V.readPixels(xt,jt,Gt,Zt,Te.convert(fn),Te.convert(wn),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Xe=z!==null?me.get(z).__webglFramebuffer:null;ae.bindFramebuffer(V.FRAMEBUFFER,Xe);let Gn=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await $p(V,Gn,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,on),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ne),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(on),V.deleteSync(Gn),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(H,xt=null,jt=0){let Gt=Math.pow(2,-jt),Zt=Math.floor(H.image.width*Gt),Ne=Math.floor(H.image.height*Gt),We=xt!==null?xt.x:0,Ce=xt!==null?xt.y:0;xe.setTexture2D(H,0),V.copyTexSubImage2D(V.TEXTURE_2D,jt,0,0,We,Ce,Zt,Ne),ae.unbindTexture()},this.copyTextureToTexture=function(H,xt,jt=null,Gt=null,Zt=0,Ne=0){let We,Ce,ke,_e,fn,wn,Be,on,Xe,Gn=H.isCompressedTexture?H.mipmaps[Ne]:H.image;if(jt!==null)We=jt.max.x-jt.min.x,Ce=jt.max.y-jt.min.y,ke=jt.isBox3?jt.max.z-jt.min.z:1,_e=jt.min.x,fn=jt.min.y,wn=jt.isBox3?jt.min.z:0;else{let An=Math.pow(2,-Zt);We=Math.floor(Gn.width*An),Ce=Math.floor(Gn.height*An),H.isDataArrayTexture?ke=Gn.depth:H.isData3DTexture?ke=Math.floor(Gn.depth*An):ke=1,_e=0,fn=0,wn=0}Gt!==null?(Be=Gt.x,on=Gt.y,Xe=Gt.z):(Be=0,on=0,Xe=0);let Rn=Te.convert(xt.format),pi=Te.convert(xt.type),Je;xt.isData3DTexture?(xe.setTexture3D(xt,0),Je=V.TEXTURE_3D):xt.isDataArrayTexture||xt.isCompressedArrayTexture?(xe.setTexture2DArray(xt,0),Je=V.TEXTURE_2D_ARRAY):(xe.setTexture2D(xt,0),Je=V.TEXTURE_2D),ae.activeTexture(V.TEXTURE0),ae.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,xt.flipY),ae.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,xt.premultiplyAlpha),ae.pixelStorei(V.UNPACK_ALIGNMENT,xt.unpackAlignment);let Bn=ae.getParameter(V.UNPACK_ROW_LENGTH),Mn=ae.getParameter(V.UNPACK_IMAGE_HEIGHT),Gi=ae.getParameter(V.UNPACK_SKIP_PIXELS),ri=ae.getParameter(V.UNPACK_SKIP_ROWS),Cr=ae.getParameter(V.UNPACK_SKIP_IMAGES);ae.pixelStorei(V.UNPACK_ROW_LENGTH,Gn.width),ae.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Gn.height),ae.pixelStorei(V.UNPACK_SKIP_PIXELS,_e),ae.pixelStorei(V.UNPACK_SKIP_ROWS,fn),ae.pixelStorei(V.UNPACK_SKIP_IMAGES,wn);let Gs=H.isDataArrayTexture||H.isData3DTexture,Vs=xt.isDataArrayTexture||xt.isData3DTexture;if(H.isDepthTexture){let An=me.get(H),Mi=me.get(xt),is=me.get(An.__renderTarget),Hn=me.get(Mi.__renderTarget);ae.bindFramebuffer(V.READ_FRAMEBUFFER,is.__webglFramebuffer),ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let ii=0;ii<ke;ii++)Gs&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,me.get(H).__webglTexture,Zt,wn+ii),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,me.get(xt).__webglTexture,Ne,Xe+ii)),V.blitFramebuffer(_e,fn,_e+We,fn+Ce,Be,on,Be+We,on+Ce,V.DEPTH_BUFFER_BIT,V.NEAREST);ae.bindFramebuffer(V.READ_FRAMEBUFFER,null),ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Zt!==0||H.isRenderTargetTexture||me.has(H)){let An=me.get(H),Mi=me.get(xt);ae.bindFramebuffer(V.READ_FRAMEBUFFER,M),ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,C);for(let is=0;is<ke;is++)Gs?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,An.__webglTexture,Zt,wn+is):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,An.__webglTexture,Zt),Vs?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Mi.__webglTexture,Ne,Xe+is):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mi.__webglTexture,Ne),Zt!==0?V.blitFramebuffer(_e,fn,_e+We,fn+Ce,Be,on,Be+We,on+Ce,V.COLOR_BUFFER_BIT,V.NEAREST):Vs?V.copyTexSubImage3D(Je,Ne,Be,on,Xe+is,_e,fn,We,Ce):V.copyTexSubImage2D(Je,Ne,Be,on,_e,fn,We,Ce);ae.bindFramebuffer(V.READ_FRAMEBUFFER,null),ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Vs?H.isDataTexture||H.isData3DTexture?V.texSubImage3D(Je,Ne,Be,on,Xe,We,Ce,ke,Rn,pi,Gn.data):xt.isCompressedArrayTexture?V.compressedTexSubImage3D(Je,Ne,Be,on,Xe,We,Ce,ke,Rn,Gn.data):V.texSubImage3D(Je,Ne,Be,on,Xe,We,Ce,ke,Rn,pi,Gn):H.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ne,Be,on,We,Ce,Rn,pi,Gn.data):H.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ne,Be,on,Gn.width,Gn.height,Rn,Gn.data):V.texSubImage2D(V.TEXTURE_2D,Ne,Be,on,We,Ce,Rn,pi,Gn);ae.pixelStorei(V.UNPACK_ROW_LENGTH,Bn),ae.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Mn),ae.pixelStorei(V.UNPACK_SKIP_PIXELS,Gi),ae.pixelStorei(V.UNPACK_SKIP_ROWS,ri),ae.pixelStorei(V.UNPACK_SKIP_IMAGES,Cr),Ne===0&&xt.generateMipmaps===!0&&xt.mipmapsAutoUpdate===!0&&V.generateMipmap(Je),ae.unbindTexture()},this.initRenderTarget=function(H){me.get(H).__webglFramebuffer===void 0&&xe.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?xe.setTextureCube(H,0):H.isData3DTexture?xe.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?xe.setTexture2DArray(H,0):xe.setTexture2D(H,0),ae.unbindTexture()},this.resetState=function(){X=0,O=0,z=null,ae.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ys}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=In._getDrawingBufferColorSpace(t),e.unpackColorSpace=In._getUnpackColorSpace()}};var nn=(n,t=0,e=1)=>n<t?t:n>e?e:n,Lt=(n,t,e)=>n+(t-n)*e,dn=(n,t,e)=>{let i=nn((e-n)/(t-n));return i*i*(3-2*i)},Ke=(n,t=0)=>{let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},af=n=>{let t=n|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Er=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return Lt(Lt(Ke(e,i),Ke(e+1,i),o),Lt(Ke(e,i+1),Ke(e+1,i+1),o),a)},bo=(n,t)=>Er(n,t)*.6+Er(n*2.3+7,t*2.3+3)*.28+Er(n*5.1,t*5.1+9)*.12,So=n=>120*Math.sin(n/1150)+42*Math.sin(n/340+1),Sa=n=>120/1150*Math.cos(n/1150)+42/340*Math.cos(n/340+1),wo=(n,t)=>{let e=r=>Math.hypot(1,Sa(r)),i=e(n),s=n+t;for(let r=0;r<3;r++){let o=e(s);s+=(t-(s-n)/6*(i+4*e((n+s)/2)+o))/o}return s},U0=new Map,v=n=>{let t=U0.get(n);if(!t){let e=new sn(n);t=[e.r,e.g,e.b],U0.set(n,t)}return t},j=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],ci=(n,t,e)=>[Lt(n[0],t[0],e),Lt(n[1],t[1],e),Lt(n[2],t[2],e)],ee=(n,t,e,i)=>[n.x+n.rx*t-n.rz*i,n.y+e,n.z+n.rz*t+n.rx*i],gt={x:0,y:0,z:0,rx:1,rz:0},Ve=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,i,s,r){if(!r){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=i[0]-t[0],h=i[1]-t[1],p=i[2]-t[2],f=a*p-l*h,u=l*c-o*p,d=o*h-a*c,x=Math.hypot(f,u,d)||1;r=[f/x,u/x,d/x]}this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],i[0],i[1],i[2]);for(let o=0;o<3;o++)this.n.push(r[0],r[1],r[2]),this.c.push(s[0],s[1],s[2])}quad(t,e,i,s,r,o){this.tri(t,e,i,r,o),this.tri(t,i,s,r,o)}squad(t,e,i,s,r,o,a,l,c){let h=[t,e,i,t,i,s],p=[r,o,a,r,a,l];for(let f=0;f<6;f++)this.p.push(...h[f]),this.n.push(...p[f]),this.c.push(...c)}up(t,e,i,s,r){(e[2]-t[2])*(i[0]-t[0])-(e[0]-t[0])*(i[2]-t[2])<0?this.quad(s,i,e,t,r):this.quad(t,e,i,s,r)}box(t,e,i,s,r,o,a,l,c){let h=(F,D,U)=>ee(t,F,D,U),p=h(e,s,a),f=h(i,s,a),u=h(i,r,a),d=h(e,r,a),x=h(e,s,o),m=h(i,s,o),g=h(i,r,o),E=h(e,r,o);this.quad(p,f,u,d,l),this.quad(m,x,E,g,l),this.quad(f,m,g,u,l),this.quad(x,p,d,E,l),this.quad(d,u,g,E,c||l)}gable(t,e,i,s,r,o,a,l,c){let h=(E,F,D)=>ee(t,E,F,D),p=(e+i)/2,f=h(e,s,a),u=h(i,s,a),d=h(p,s+r,a),x=h(e,s,o),m=h(i,s,o),g=h(p,s+r,o);this.quad(u,m,g,d,l),this.quad(x,f,d,g,l),this.tri(f,u,d,c),this.tri(m,x,g,c)}geo(){let t=new Kn;return t.setAttribute("position",new gn(this.p,3)),t.setAttribute("normal",new gn(this.n,3)),t.setAttribute("color",new gn(this.c,3)),t}get empty(){return!this.p.length}},zs={city:{r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:["#7f8a64","#8a8871","#767f5e","#94907c"],lf:["#4f7d3a","#3f6d35","#5f8a44"],ex:[["temple",.12]]},plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:["#86a24c","#a7ad55","#6f9443","#c2b066","#7c9a48"],lf:["#4d8039","#3d6f33","#6a9447"],ex:[["cow",1.6],["temple",.12]]},deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:["#a39a5c","#b39c62","#8d9350","#a98a58","#94985a"],lf:["#5f8240","#73904a","#4f7338"],ex:[["turbine",.22],["rock",3],["cow",.6]]},hills:{r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:["#4f7d3c","#5d8a43","#467236","#6b8f4a","#58803f"],lf:["#2f6630","#3d7636","#4f8a3e","#2a5a2d"],ex:[["rock",4]]},coast:{r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:["#6f9a4a","#84a655","#5f8c42","#9aa862"],lf:["#3f7d3a","#569145","#357034"]},desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:["#d3b27a","#c9a66c","#dcbd88","#c59f65"],lf:["#8a8a48","#77803f"],ex:[["camel",1.2],["rock",1]]},south:{r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:["#6da045","#86b04e","#5d9040","#9bb45a","#6aa7a6"],lf:["#3f8038","#2f6e31","#579444"],ex:[["gopuram",.14],["cow",.8]]},east:{r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:["#4e7a38","#5a843f","#436d33","#658c46"],lf:["#2d6630","#387234","#4b8540","#25562a"]},kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:["#6e8e5a","#7fa05e","#5f8250","#9ab070","#6c8c50"],lf:["#2f5a3e","#3a6a44","#c8642e","#5e8a3e"],ex:[["rock",4]]},punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:["#e0c244","#e8cc4c","#7faf4a","#8fb855","#b8a060"],lf:["#4f7a3a","#5e8a3e","#6a9447"],ex:[["dome",.14],["cow",1.6,"#2c2b2e"]]},kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:["#4e9a4a","#5fae54","#3e8a44","#6bb05c"],lf:["#2f6e36","#3a7d3c","#5ea04a"],ex:[["church",.1],["temple",.08]]},creek:{r:0,l:1,far:30,lag:1,sea:0,tr:20,palm:.25,hs:.6,tw:1.2,fld:0,g:["#7e9468","#90997a","#6e8a5e","#a3a283"],lf:["#3f6e42","#4d7c48","#356238"],ex:[["mangrove",26],["salt",2.2],["flamingo",2.4],["pylon",.5]]},bhorghat:{r:120,l:-40,far:230,mt:330,tc:.85,sea:0,tr:200,palm:.02,hs:.3,tw:0,fld:0,wf:.6,rk:1,g:["#3f7a3c","#4c8a40","#357038","#5a9448","#468038"],lf:["#2a6230","#357236","#478a3c","#245628"],ex:[["rock",6,"#4a4e4c"],["banana",.8]]},maval:{r:24,l:3,far:130,mt:170,tc:.9,sea:0,lag:.9,tr:46,palm:.05,hs:1.8,tw:0,fld:.95,g:["#6cb848","#86cc5c","#5aa844","#9ad468","#78c070"],lf:["#3e7e38","#4f8f42","#356f30"],ex:[["buffalo",1.6],["banana",.8],["temple",.1],["paddy",3]]},fort:{r:34,l:14,far:90,mt:240,tc:1,sea:0,tr:34,palm:.02,hs:1.2,tw:0,fld:.35,g:["#a29e5c","#8f9850","#b3a468","#7f9048","#97935a"],lf:["#6a7e40","#5f7a3a","#7a8c4a"],ex:[["fort",.42],["rock",6,"#5c584e"],["sheep",.6],["cow",.5]]},cane:{r:3,l:2.5,far:24,sea:0,tr:24,palm:.1,hs:2,tw:0,fld:1,g:["#78ae44","#8cbc52","#689c3a","#9cc65e","#a08a5a"],lf:["#4d8039","#5f9040","#3f7434"],ex:[["cane",11],["mill",.1],["cow",1.2],["banana",1],["bullock",.4]]},vine:{r:14,l:8,far:50,mt:110,tc:.95,sea:0,tr:20,palm:.04,hs:1.5,tw:0,fld:.8,g:["#a4a65c","#8ca04e","#b49a62","#7c9448"],lf:["#5a8238","#4f7a34","#6c9444"],ex:[["vine",13],["onionshed",.5],["rock",1]]},onion:{r:7,l:6,far:34,mt:40,tc:.8,sea:0,tr:14,palm:0,hs:1.5,tw:0,fld:.9,g:["#b48e5a","#c2a06c","#8f9c50","#a5845a","#7c944c"],lf:["#75843f","#68803a","#86904c"],ex:[["turbine",.45],["onionshed",.7],["sheep",1.3],["onionrow",6],["rock",2]]},jambha:{r:16,l:20,far:60,sea:0,tr:58,palm:.38,hs:1.8,tw:0,fld:.2,g:["#b5623a","#a85632","#c0744a","#8c8a48","#9c5230"],lf:["#2f6a36","#3f7c3c","#4f8c42"],ex:[["rock",7,"#7c4028"],["laterite",2.2],["temple",.12]]},cotton:{r:2.5,l:2,far:14,sea:0,tr:20,palm:.03,hs:1.4,tw:0,fld:1,g:["#5e5142","#6c5c4a","#7c8a4a","#54483a","#8a9452"],lf:["#5f8240","#6f8f48","#4f7438"],ex:[["cotton",12],["banana",1.2],["cow",1],["bullock",.6]]},works:{r:3,l:2,far:30,mt:40,tc:.8,sea:0,tr:24,palm:.06,hs:1.5,tw:2.2,fld:0,g:["#8f907a","#9c9a86","#7f8a68","#a5a08e"],lf:["#4f7d3a","#5f8a44","#43703a"],ex:[["factory",2.6],["wtank",.6],["pylon",.5]]},beach:{r:0,l:14,far:50,sea:1,tr:40,palm:.95,hs:1.2,tw:0,fld:0,g:["#e2cf9c","#d8c48c","#a8b066","#e6d6a8"],lf:["#3f8a3a","#569145","#357034"],ex:[["fboat",2.6],["seafort",.1],["trawler",.5]]},estuary:{r:0,l:0,far:40,sea:1,lag:1,est:1,tr:0,palm:.5,hs:0,tw:0,fld:0,g:["#7e9468","#8c9a72"],lf:["#3f6e42"],ex:[["trawler",1.6],["seafort",.04]]},mango:{r:14,l:18,far:70,sea:0,tr:20,palm:.25,hs:1.4,tw:0,fld:.2,g:["#a8663c","#8c9a48","#b4724a","#7e9040"],lf:["#2f6a36","#3a7438","#4a8240"],ex:[["mangorow",6],["laterite",1.4],["crates",1],["rock",2,"#7c4028"]]},tirth:{r:3,l:3,far:30,sea:0,lag:1,tr:26,palm:.1,hs:5,tw:0,fld:.2,g:["#98a060","#a8a46c","#8a9654","#b0a67a"],lf:["#3f7a36","#4f8a3e","#5f8a44"],ex:[["ghats",1.7],["temple",1.4],["deepmala",.9]]},caves:{r:26,l:16,far:70,mt:190,tc:1,sea:0,tr:26,palm:.02,hs:.7,tw:0,fld:.2,g:["#a09a5e","#8e944e","#b0a068","#7e8a48"],lf:["#6a7e40","#5f7a3a","#4f7a3a"],ex:[["cave",.6],["rock",7,"#57534a"],["sheep",.4]]},straw:{r:34,l:26,far:130,mt:170,tc:.7,sea:0,tr:60,pop:.45,palm:0,hs:1.4,tw:0,fld:.5,rk:1,g:["#7ea84a","#8a6a44","#8eb458","#6a9440"],lf:["#3f7438","#4e8444","#356a34"],ex:[["strawrow",7],["poly",1.4],["stall",.9],["rock",1,"#57534a"]]},kaas:{r:10,l:2,vl:1,far:120,mt:240,tc:1,sea:0,tr:4,palm:0,hs:.1,tw:0,fld:0,rk:1,g:["#8e9c56","#a09a5a","#7e9450"],lf:["#5f7a3a","#6a7e40"],ex:[["flowers",12],["rock",9,"#4e4a46"],["cow",.4]]},raja:{r:24,l:14,far:70,mt:150,tc:1,sea:0,tr:24,palm:.05,hs:2.4,tw:0,fld:.45,g:["#a2a45e","#8a9a50","#b0a266","#7c9248"],lf:["#4f7a36","#5f8a44","#456f34"],ex:[["wada",.8],["buruj",1],["deepmala",.5],["fort",.5],["temple",.4]]},rajwada:{r:22,l:4,far:60,mt:60,tc:.4,sea:0,lag:1,tr:9,palm:.2,hs:2,tw:0,fld:0,g:["#d6b684","#c8a872","#dcbe90","#bfa068"],lf:["#8a8e4c","#75803f"],ex:[["lakepalace",.3],["palace",.35],["chhatri",1.4],["camel",1.2],["rock",2,"#a88660"]]},tiger:{r:22,l:14,far:90,sea:0,tr:170,palm:.02,hs:.05,tw:0,fld:0,g:["#8e9246","#a49a50","#7a8a40","#b0a058"],lf:["#3e6a32","#4f7a38","#6a8a40","#35602e"],ex:[["bamboo",5],["chital",1],["tigers",.35],["safari",.5],["rock",3,"#6a6456"]]},chai:{r:78,l:-14,far:170,mt:230,sea:0,tr:26,pop:.35,palm:0,hs:.6,tw:0,fld:0,g:["#5fa848","#4f9a3e","#6cb850","#458e3a"],lf:["#3a7a3a","#4a8a44","#7ea47a"],ex:[["tearow",24],["teafac",.16],["rock",1]]},shola:{r:58,l:22,far:160,mt:190,sea:0,tr:8,palm:0,hs:.1,tw:0,fld:0,g:["#a8b45a","#98ac50","#b8c268","#8ea04a"],lf:["#2c5a34","#36683a"],ex:[["sholawood",5],["toda",.4],["buffalo",.8],["rock",2,"#8a8878"]]},darj:{r:95,l:-60,far:330,mt:620,sn:330,sea:0,tr:80,pine:.65,palm:0,hs:1.2,tw:0,fld:0,g:["#4f8e48","#5c9e4c","#457f42","#64a854"],lf:["#2c5a3c","#386a44","#4f8a4a"],ex:[["tearow",13],["flags",.7],["rock",2]]},deodar:{r:88,l:-30,far:270,mt:420,sn:300,sea:0,tr:190,pine:.93,palm:0,hs:.1,tw:0,fld:0,g:["#5e8a52","#6a9858","#4f7e4a","#86a060"],lf:["#28543a","#326444","#5a8a4a"],ex:[["hutk",1.6],["rock",5,"#8a8c88"]]},garhwal:{r:125,l:4,far:330,mt:520,sn:430,lag:1,sea:0,tr:56,pine:.55,palm:0,hs:.4,tw:0,fld:0,g:["#8a9458","#9aa05a","#7a8a50","#a8985e"],lf:["#4a6e46","#5a7e4a","#7a9450"],ex:[["terrace",4],["hutk",.8],["temple",.25],["rock",8,"#8e887a"]]},aravli:{r:42,l:18,far:80,mt:150,tc:.15,sea:0,tr:15,palm:0,hs:.8,tw:0,fld:.1,g:["#b89a6a","#a8906a","#c4a878","#9c8458"],lf:["#7e8646","#8a8e4c","#6e7a40"],ex:[["rock",13,"#a07c5c"],["fort",.22],["chhatri",.25],["camel",.6],["sheep",.6]]},satpura:{r:52,l:24,far:120,mt:260,tc:1,sea:0,tr:125,palm:.02,hs:.3,tw:0,fld:.1,wf:.12,g:["#8e8440","#a4683c","#7e8a40","#b05e40"],lf:["#5e7a34","#7e8a3a","#4f6e30"],ex:[["rock",12,"#b05e40"],["bamboo",2.6],["chital",.4]]},araku:{r:80,l:-18,far:165,mt:220,sea:0,tr:90,palm:.05,hs:.8,tw:0,fld:.25,wf:.1,g:["#6e9a44","#8a6a3e","#7eaa4c","#a8643e"],lf:["#3e7038","#4e8044","#5e9048"],ex:[["niger",6],["banana",2],["cow",1],["rock",2]]},hampi:{r:12,l:9,far:40,mt:40,sea:0,tr:16,palm:.55,hs:1,tw:0,fld:.7,g:["#a8a052","#7eb04c","#b8925e","#8aa04a"],lf:["#3f7a3a","#5a8a40","#6e8040"],ex:[["boulders",9],["mandapa",.4],["banana",4],["cow",.6],["bullock",.3]]},khasi:{r:26,l:3,vl:1,far:170,mt:230,tc:.95,wf:.6,sea:0,tr:75,pine:.45,palm:0,hs:.6,tw:0,fld:0,g:["#58a04c","#68b054","#4c9444","#7cc062"],lf:["#2f6640","#35703a","#4a8a48"],ex:[["monolith",.8],["rock",5,"#6e746e"]]},cape:{r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:["#c9b48a","#b8a478","#a8966a","#9aa066"],lf:["#3f7a3a","#4f8a44"],ex:[["rock",7]]}},Z0={rcity:"city",rplains:"plains",rdeccan:"deccan",rcoast:"coast",rghat:"hills",rdesert:"desert",rsouth:"south",rtemple:"deccan",rnarmada:"plains",rforest:"east",rkerala:"kerala",rkashmir:"kashmir",rcreek:"creek",rbhorghat:"bhorghat",rmaval:"maval",rfort:"fort",rcane:"cane",rvine:"vine",ronion:"onion",rjambha:"jambha",rcotton:"cotton",rworks:"works",rbeach:"beach",restuary:"estuary",rmango:"mango",rtirth:"tirth",rcaves:"caves",rstraw:"straw",rkaas:"kaas",rraja:"raja",rrajwada:"rajwada",rtiger:"tiger"},Y_=(n,t)=>({...zs[n],ex:[],...t}),di=(n,t,...e)=>{for(let i of e)zs[i]=Y_(n,t)};di("city",{},"wcity","mumbai");di("coast",{hs:1.2},"ocean","subsea");zs.ocean.oc=1;di("kashmir",{pop:0,g:["#6e9a50","#7ea44e","#8eb45e","#6e9a48"],lf:["#2f5a3a","#3a6a3e","#4f8a3e"],ex:[["rock",3],["church",.06]]},"alpine");di("kashmir",{pine:.35,pop:.1,tr:40,hs:.4,g:["#6e7a62","#7e8a6a","#8e967a","#a49e88"],ex:[["rock",8]]},"mount","pass");di("kashmir",{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:["#b8a47a","#c2ae82","#a8986e","#b4a276"],ex:[["rock",8]]},"plateau","leh","lahaul","barren");di("desert",{r:14,l:14,far:30,g:["#f0f4f8","#e6eef6","#dce8f2","#eef4fa"],tr:0,hs:0,ex:[["rock",1.5,"#c9dbe8"]]},"polar");di("desert",{r:26,l:22,far:60,g:["#e2b474","#e8be80","#deb070","#d8a866"],tr:2,hs:0,ex:[["camel",1.4]]},"dunes");di("desert",{ex:[["camel",1.4]]},"jodhpur");di("desert",{palm:.8,tr:10,tw:1.5,g:["#e0c894","#e6d0a0","#dcc490","#d2b884"]},"gulf");di("desert",{mt:150,tc:1,tr:5,g:["#c88a5a","#d2966a","#dca676","#bc7e52"],ex:[["rock",5]]},"mesa");di("desert",{tr:12,g:["#c0663a","#c8703e","#d2804a","#a85834"],ex:[["rock",3]]},"outback");di("desert",{tr:14,g:["#c8b46a","#d2be72","#c4b066","#dcc880"],lf:["#7f8a42","#6f7f3a"]},"savanna");di("desert",{g:["#c8946a","#d2a070","#dcac7c","#bc8a5e"],tr:8},"kalahari");di("south",{palm:.85,fld:.9,g:["#8fb458","#a8c46a","#7ea04a","#c9b07a"]},"nile");di("south",{palm:.3,g:["#6da045","#7cc453","#6ab0b8","#8fd068"]},"paddy");di("plains",{palm:0,ex:[["church",.1],["cow",1.6]],g:["#8eb45e","#a8c46a","#d8cc68","#7ea44e"]},"euro");di("plains",{palm:0,tr:8,g:["#e2c860","#d8bc56","#8eb45e","#c8b05e"],ex:[["cow",1.6]]},"prairie");di("plains",{palm:0,tr:4,hs:.5,fld:0,g:["#9aa460","#a8b06a","#b8b878","#98a05e"],ex:[["cow",1]]},"steppe");di("coast",{palm:.15,g:["#a8a46a","#b8b47a","#c8bc86","#9a9a62"],lf:["#5f7a42","#4f6a3a"]},"med");di("east",{palm:.35,tr:200,g:["#2e6a36","#3e8a3e","#2e7a34","#4e9a44"]},"jungle");di("east",{pine:.85,palm:0,tr:170,g:["#4e6e50","#5e7e5a","#6e8a64","#4e6e4e"]},"taiga");var sd={mum:{g:["#8a8a72","#7f8668","#94907c"]},sub:{tw:6},pun:{hs:2},del:{tr:26,g:["#a09470","#8f8c66","#b0a27c"]},jai:{r:7,l:5,mt:120,far:40,tr:9,g:["#c8a47e","#b89670","#d0b088"]},kol:{tr:26,palm:.3,lag:0},blr:{tr:40,lf:["#3f7a3a","#4e9048","#a878c8"],tw:3},che:{palm:.75,tr:28},hyd:{r:8,l:7,tr:20,ex:[["boulders",2.2],["temple",.06]]},baz:{tr:26,hs:4}};for(let n in sd)zs["ct"+n]={...zs.city,tw:0,hs:0,tr:18,cty:1,ct:n,...sd[n]};zs.city.cty=1;for(let n of["chai","shola","darj","deodar","garhwal","aravli","satpura","araku","hampi","khasi",...Object.keys(sd).map(t=>"ct"+t)])Z0["r"+n]=n;for(let n in zs)for(let t of["cty","vl","rk","est","oc","mt","tc","lag","pine","pop","wf"])zs[n][t]=zs[n][t]||0;var Z_=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900];{let n="lights_fragment_begin",t="vDirectionalShadowCoord[ i ] ) : 1.0;";if(!_n[n].includes(t))throw new Error("v71 shadow join");_n[n]=_n[n].replace(t,t+`
		#if ( UNROLLED_LOOP_INDEX == 0 ) && ( NUM_DIR_LIGHT_SHADOWS > 1 )
		if ( receiveShadow ) { vec2 q71 = abs( vDirectionalShadowCoord[ 0 ].xy / vDirectionalShadowCoord[ 0 ].w - .5 ) * 2.; float w71 = smoothstep( .84, .97, max( q71.x, q71.y ) );
			if ( w71 > 0. ) directLight.color *= mix( 1., getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowIntensity, directionalLightShadows[ 1 ].shadowBias, directionalLightShadows[ 1 ].shadowRadius, vDirectionalShadowCoord[ 1 ] ), w71 ); }
		#endif`)}var Yn=120,ei=8,ds=23,Jn=3.5,eo=6.4,vi=null,To=.7,Ku=1.6,Ai=.5,Bc=n=>n<.1?Lt(1.4,Ku,n/.1):n<.76?Ku:Ku*Math.pow(Math.max(0,1-Math.pow((n-.76)/.24,2.5)),1/2.1),F0=n=>{let t=n.length,e=[],i=[],s=[];for(let r=0;r<t-1;r++)e.push(n[r+1][0]-n[r][0]),i.push((n[r+1][1]-n[r][1])/e[r]);for(let r=0;r<t;r++)s.push(r===0?i[0]:r===t-1?i[t-2]:i[r-1]*i[r]<=0?0:2*i[r-1]*i[r]/(i[r-1]+i[r]));return r=>{let o=0;for(;o<t-2&&n[o+1][0]<r;)o++;let a=nn((r-n[o][0])/e[o]),l=a*a,c=l*a;return n[o][1]*(2*c-3*l+1)+e[o]*s[o]*(c-2*l+a)+n[o+1][1]*(3*l-2*c)+e[o]*s[o+1]*(c-l)}},rr=[[0,1],[.4,.985],[.7,.9],[.88,.74],[.97,.56],[1,.42]],Kr=[[0,1],[.3,.985],[.55,.9],[.75,.76],[.9,.58],[.98,.43],[1,.36]],J_={duck:{L:8.5,top:[[0,1],[.25,.965],[.5,.83],[.7,.65],[.85,.5],[.95,.4],[1,.31]],wid:Kr},arrow:{L:9.5,top:[[0,1],[.25,.95],[.5,.8],[.75,.58],[.93,.4],[1,.3]],wid:Kr},bullet:{L:5,top:[[0,1],[.3,.975],[.6,.87],[.8,.72],[.93,.55],[1,.38]],wid:rr},swan:{L:10.2,top:[[0,1],[.18,.96],[.36,.8],[.52,.6],[.68,.46],[.85,.37],[.96,.31],[1,.28]],wid:Kr},beak:{L:9,top:[[0,1],[.12,1.02],[.3,.97],[.48,.82],[.63,.63],[.8,.49],[.93,.4],[1,.3]],wid:Kr},wedge:{L:6.5,top:[[0,1],[.3,.9],[.65,.69],[.85,.53],[.95,.43],[1,.32]],wid:rr},needle:{L:10.5,top:[[0,1],[.25,.95],[.5,.81],[.72,.63],[.9,.46],[1,.33]],wid:Kr},shovel:{L:8,top:[[0,1],[.15,.98],[.32,.86],[.48,.66],[.62,.54],[.85,.44],[.96,.36],[1,.29]],wid:Kr},orca:{L:7,top:[[0,1],[.25,1],[.55,.9],[.78,.7],[.92,.5],[1,.34]],wid:rr},vb:{L:5.466,top:[[0,1],[.12,.99],[.26,.935],[.386,.86],[.55,.71],[.71,.534],[.8,.485],[.91,.41],[.97,.34],[1,.27]],wid:[[0,1],[.4,.975],[.6,.9],[.75,.78],[.9,.63],[1,.5]]},blunt:{L:4.2,top:[[0,1],[.4,.98],[.7,.86],[.88,.7],[.97,.55],[1,.44]],wid:rr},slope:{L:5,top:[[0,1],[.3,.88],[.65,.68],[.9,.52],[1,.38]],wid:rr},dome:{L:5.4,top:[[0,1],[.35,.98],[.65,.84],[.85,.64],[.95,.5],[1,.38]],wid:rr},box:{L:2.6,top:[[0,1],[.5,.97],[.8,.86],[.94,.7],[1,.52]],wid:[[0,1],[.5,.985],[.8,.93],[.95,.8],[1,.62]]},chin:{L:4.4,top:[[0,1],[.25,.97],[.5,.8],[.72,.56],[.92,.44],[1,.34]],wid:rr},aero:{L:6.6,top:[[0,1],[.3,.97],[.6,.82],[.82,.62],[.95,.45],[1,.34]],wid:Kr},prow:{L:5,top:[[0,1],[.3,.93],[.6,.74],[.85,.5],[1,.34]],wid:Kr},visor:{L:3.4,top:[[0,1],[.45,.985],[.72,.88],[.9,.7],[.98,.54],[1,.44]],wid:rr},step:{L:5.8,top:[[0,1],[.15,.98],[.34,.82],[.5,.64],[.75,.55],[.92,.46],[1,.36]],wid:rr},arc:{L:6,top:[[0,1],[.35,.95],[.65,.77],[.88,.54],[1,.35]],wid:rr}};function $_(n,t,e){let i=J_[n];if(ds=t?25:23,Jn=e?4.2:3.5,eo=i?i.L:6.4,vi=null,!i)return;let s=F0(i.top),r=F0(i.wid),o=a=>{for(let l=0;l<1;l+=.005)if(s(l)<a)return Math.asin(l)*2/Math.PI;return .8};vi={top:s,wid:r,ls:nn(eo/5.2,1,1.75),w:[Math.max(.1,o(.965)-.02),Math.min(.8,o(eo<4.5?.78:.7))]}}var Ui=(n,t)=>{let e=n<=1?n:2-n,i=n<=1?1:-1,s=t*t,r=vi?Math.sin(t*Math.PI/2):0,o=Jn*(vi?vi.top(r):Math.pow(1-Math.pow(t*.93,2.35),.53)),a=.16*s*s;return[i*Bc(e)*(vi?vi.wid(r):Math.pow(1-Math.pow(t*.94,2.9),.42)),Ai+a+e*(o-a)]};function hf(n){let t=n.g.map(([i,s])=>[i,v(s)]),e=(n.bands||[]).map(([i,s,r])=>[i,i+s,v(r)]);return i=>{for(let a of e)if(i>=a[0]&&i<a[1])return a[2];let s=0;for(;s<t.length-1&&t[s+1][0]<=i;)s++;let r=t[s],o=t[Math.min(s+1,t.length-1)];return ci(r[1],o[1],o[0]>r[0]?nn((i-r[0])/(o[0]-r[0])):0)}}function Qh(n,t){let e=[0,.05,.1,rd,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(let[i]of n.g)e.push(1-i);for(let[i,s]of n.bands||[])e.push(1-i,1-i-s);if(t){e.push(.2,.5);for(let i=1;i<24;i++)e.push(i/24);for(let i=0;i<34;i++)e.push(.7+i*.0088)}return e.filter(i=>i>=0&&i<=1).sort((i,s)=>i-s).filter((i,s,r)=>!s||i-r[s-1]>.004)}function Xn(n,t,e,i,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,p=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),d=Math.sin(p),x=Math.cos(p),m=i+f*r,g=s+u*r,E=i+d*r,F=s+x*r;n.squad([t,m,g],[e,m,g],[e,E,F],[t,E,F],[0,f,u],[0,f,u],[0,d,x],[0,d,x],a),l&&(n.tri([e,i,s],[e,E,F],[e,m,g],l),n.tri([t,i,s],[t,m,g],[t,E,F],l))}}function Qn(n,t,e,i,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,p=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),d=Math.sin(p),x=Math.cos(p),m=t+u*r,g=e+f*r,E=t+x*r,F=e+d*r;n.squad([m,i,g],[m,s,g],[E,s,F],[E,i,F],[u,0,f],[u,0,f],[x,0,d],[x,0,d],a),n.tri([t,s,e],[E,s,F],[m,s,g],l)}}function or(n,t,e,i,s){let r=(a,l)=>[a,l[1],l[0]],o=0;for(let a=0;a<4;a++){let l=i[a],c=i[(a+1)%4];o+=l[0]*c[1]-c[0]*l[1]}o>0&&(i=[...i].reverse()),n.quad(...i.map(a=>r(e,a)),s),n.quad(...[...i].reverse().map(a=>r(t,a)),s);for(let a=0;a<4;a++){let l=i[a],c=i[(a+1)%4];n.quad(r(t,l),r(t,c),r(e,c),r(e,l),s)}}var ar=.46,Bs=1.3,rd=.16;function j_(n){let t=new Ve,e=v("#a9b1bb"),i=v("#5d6672"),s=v("#14181d"),r=v("#8b949f");if(Xn(t,-.8,.8,0,0,.085,8,i,null),n>20)for(let o of[-.42,.3])Xn(t,o,o+.12,0,0,.3,n,r,v("#777f8a"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Xn(t,...a(.765,.8),0,0,ar+.032,n,e),Xn(t,...a(.8,.93),0,0,ar,n,e,e),Xn(t,...a(.93,.938),0,0,ar*.83,n,i);for(let l=0;l<6;l++){let c=l/6*6.2832;Xn(t,...a(.938,.946),Math.sin(c)*.255,Math.cos(c)*.255,.062,n>20?8:5,s)}Xn(t,...a(.938,.975),0,0,.15,n>20?12:6,r)}return t}function K_(n){let t=new Ve,e=v("#4b5461"),i=v("#7a8491"),s=v("#1b2026"),r=v("#c9962e"),o=n?14:6;for(let a of[1,-1]){let l=(h,p)=>a>0?[h,p]:[-p,-h],c=(h,p,f,u)=>or(t,...l(h,p),f,u);c(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],e);for(let h of[1,-1]){let p=f=>f.map(u=>[u[0]*h,u[1]]);c(1.04,1.17,p([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),e),c(1.04,1.17,p([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),e),c(1.06,1.15,p([[.5,.46],[.5,.56],[Bs,.53],[Bs,.4]]),i),Xn(t,...l(.99,1.17),ar,h*Bs,.145,o,e,i),Xn(t,...l(1.17,1.2),ar,h*Bs,.085,o,i,s);for(let f=0;f<(n?4:2);f++)Qn(t,a*1.1,h*Bs,.6+f*.05,.63+f*.05,.095,o,f%2?i:r);t.box(gt,...l(.7,1),.86,.98,h*1.74-.05,h*1.74+.05,e),n&&t.box(gt,...l(.8,.9),.08,.5,h*1.86-.025,h*1.86+.025,s)}for(let h=0;h<4;h++)Qn(t,a*1.02,0,.64+h*.09,.715+h*.09,h%2?.24:.27,o,s);Xn(t,...l(1.17,1.2),.54,-.42,.05,8,i),t.box(gt,...l(1.18,1.25),.6,.66,-.95,.25,r),t.box(gt,...l(1.17,1.23),.58,.68,.25,.75,i)}t.box(gt,-1.04,1.04,.46,.7,-.28,.28,e);for(let a of[1,-1])t.box(gt,-.62,.28,.28,.66,a*.72-.24,a*.72+.24,s),t.box(gt,.3,.66,.4,.66,a*.86-.12,a*.86+.12,i);return t}function O0(n,t,e){let i=new Ve,s=new Ve,r=new Ve,o=new Ve,a=new Ve,l=new Ve,c=new Ve,h=new Ve,p=[],f=[],u=[],d=n.vb?()=>[1,1,1]:hf(n),x=-ds/2,m=ds/2,g=t?x+eo:x,E=Qh(n,!1),F=.2,D=v("#b9bfc8"),U=v("#12181f"),R=v("#0b1016"),b=v("#59616b"),T=nt=>nt>.93&&!n.rf?ci(d(1-nt),D,.55):d(1-nt),$=E.reduce((nt,Bt)=>Math.abs(Bt-rd)<Math.abs(nt-rd)?Bt:nt,9),Y=Ai+$*Jn,B=[t?g+2.45:x+4,m-4],N=B.map(nt=>[nt-2.02,nt+2.02]),k=nt=>g-eo*Math.sin(nt*Math.PI/2),M=nt=>[...nt,...nt.slice(0,-1).reverse().map(Bt=>2-Bt)],C=(nt,Bt)=>{let kt=Ui(nn(nt-.004,0,2),Bt),Xt=Ui(nn(nt+.004,0,2),Bt),Ht=Xt[1]-kt[1],Ft=kt[0]-Xt[0],Yt=0,$t=Math.hypot(Ht,Ft)||1;if(Ht/=$t,Ft/=$t,Bt>0){let Et=Math.min(1,Bt+.02),V=Math.max(0,Bt-.02),qt=Ui(nt,Et),ie=Ui(nt,V),pe=k(Et)-k(V)||-.01;Yt=-(Ht*(qt[0]-ie[0])+Ft*(qt[1]-ie[1]))/pe}let Ot=Math.hypot(Ht,Ft,Yt)||1;return[Ht/Ot,Ft/Ot,Yt/Ot]};{let nt=M(E),Bt=t?g:x+F,kt=m-F;for(let Ft=0;Ft<nt.length-1;Ft++){let Yt=Ui(nt[Ft],0),$t=Ui(nt[Ft+1],0),Ot=(nt[Ft]+nt[Ft+1])/2,Et=Ot<=1?Ot:2-Ot,V=C(nt[Ft],0),qt=C(nt[Ft+1],0);for(let[ie,pe]of Et<$?[[Bt,N[0][0]],[N[0][1],N[1][0]],[N[1][1],kt]]:[[Bt,kt]])pe>ie&&i.squad([Yt[0],Yt[1],ie],[$t[0],$t[1],ie],[$t[0],$t[1],pe],[Yt[0],Yt[1],pe],V,qt,qt,V,T(Et))}let Xt=(Ft,Yt,$t,Ot,Et)=>{let V=e?5:3,qt=Ae=>{let me=Ae/V*Math.PI/2,xe=1-Math.cos(me),J=Math.sin(me);return ie.map(L=>{let Pt=Ui(L,$t),ue=C(L,$t),te=Math.hypot(ue[0],ue[1])||1,ve=ue[0]/te,Me=ue[1]/te;return{p:[Pt[0]-ve*Ot*xe,Math.max(Ai,Pt[1]-Me*Ot*xe),Ft+Yt*Ot*J],n:[ve*Math.cos(me),Me*Math.cos(me),Yt*J]}})},ie=$t?M(Qh(n,!0)):nt,pe=qt(0);for(let Ae=1;Ae<=V;Ae++){let me=qt(Ae);for(let xe=0;xe<ie.length-1;xe++){let J=(ie[xe]+ie[xe+1])/2,L=Et(J<=1?J:2-J),Pt=pe[xe],ue=pe[xe+1],te=me[xe+1],ve=me[xe];Yt>0?i.squad(Pt.p,ue.p,te.p,ve.p,Pt.n,ue.n,te.n,ve.n,L):i.squad(ve.p,te.p,ue.p,Pt.p,ve.n,te.n,ue.n,Pt.n,L)}pe=me}let ae=ie.length-1;for(let Ae=0;Ae<ae/2;Ae++){let me=pe[Ae].p,xe=pe[Ae+1].p,J=pe[ae-Ae-1].p,L=pe[ae-Ae].p,Pt=(ie[Ae]+ie[Ae+1])/2,ue=Et(Pt);Yt>0?i.quad(L,me,xe,J,ue,[0,0,1]):i.quad(me,L,J,xe,ue,[0,0,-1])}},Ht=Ft=>j(T(Ft),.8);if(Xt(m-F,1,0,F,Ht),!t)Xt(x+F,-1,0,F,Ht);else{let Ft=M(Qh(n,e)),Yt=Ft.length-1,$t=Ft.map(Ot=>{let Et=Ui(Ot,1);return{p:[Et[0],Et[1],k(1)],n:C(Ot,1)}});for(let Ot=0;Ot<Yt/2;Ot++){let Et=$t[Ot],V=$t[Ot+1],qt=$t[Yt-Ot-1],ie=$t[Yt-Ot];i.squad(Et.p,ie.p,qt.p,V.p,Et.n,ie.n,qt.n,V.n,d(1-(Ft[Ot]+Ft[Ot+1])/2))}}}let X=(nt,Bt,kt,Xt,Ht)=>i.quad([-nt,Bt,kt],[nt,Bt,kt],[nt,Bt,Xt],[-nt,Bt,Xt],Ht,[0,-1,0]);for(let[nt,Bt]of N)X(1.58,Y,nt,Bt,U),i.quad([-1.56,Ai,nt],[1.56,Ai,nt],[1.56,Y,nt],[-1.56,Y,nt],U,[0,0,1]),i.quad([1.56,Ai,Bt],[-1.56,Ai,Bt],[-1.56,Y,Bt],[1.56,Y,Bt],U,[0,0,-1]);X(1.4,Ai,N[0][1],N[1][0],U);let O=(nt,Bt)=>Bc(nn((nt-Ai)/Jn,0,1))+Bt,z=(nt,Bt,kt,Xt,Ht)=>{let Ft=0,Yt=0;for(let $t of kt)Ft+=$t[0]/kt.length,Yt+=$t[1]/kt.length;for(let $t=0;$t<kt.length;$t++){let Ot=kt[$t],Et=kt[($t+1)%kt.length],V=qt=>[Bt*O(qt[1],Xt),qt[1],qt[0]];Bt>0?nt.tri(V([Ft,Yt]),V(Et),V(Ot),Ht,[1,0,0]):nt.tri(V([Ft,Yt]),V(Ot),V(Et),Ht,[-1,0,0])}},I=(nt,Bt,kt,Xt,Ht,Ft=e?4:2)=>{let Yt=[];for(let[$t,Ot,Et]of[[Bt-Ht,Xt-Ht,0],[nt+Ht,Xt-Ht,1],[nt+Ht,kt+Ht,2],[Bt-Ht,kt+Ht,3]])for(let V=0;V<=Ft;V++){let qt=(Et+V/Ft)*Math.PI/2;Yt.push([$t+Math.cos(qt)*Ht,Ot+Math.sin(qt)*Ht])}return Yt},G=(nt,Bt,kt,Xt,Ht,Ft,Yt,$t)=>{let Ot=[Ht,...E.filter(Et=>Et>Ht+.002&&Et<Ft-.002),Ft];for(let Et=0;Et<Ot.length-1;Et++){let V=Ui(Ot[Et],0),qt=Ui(Ot[Et+1],0),ie=Bt*(V[0]+Yt),pe=Bt*(qt[0]+Yt);Bt>0?nt.quad([ie,V[1],Xt],[ie,V[1],kt],[pe,qt[1],kt],[pe,qt[1],Xt],$t):nt.quad([ie,V[1],kt],[ie,V[1],Xt],[pe,qt[1],Xt],[pe,qt[1],kt],$t)}},q=nt=>Ai+nt*Jn;if(t){let nt=Qh(n,e),Bt=M(nt),kt=[];{let Ft=e?44:20;for(let Yt=0;Yt<=Ft;Yt++)kt.push(1-Math.pow(1-Yt/Ft,1.25))}for(let Ft=0;Ft<kt.length-1;Ft++){let Yt=kt[Ft],$t=kt[Ft+1],Ot=(Yt+$t)/2;for(let Et=0;Et<Bt.length-1;Et++){let V=Ui(Bt[Et],Yt),qt=Ui(Bt[Et+1],Yt),ie=Ui(Bt[Et+1],$t),pe=Ui(Bt[Et],$t),ae=(Bt[Et]+Bt[Et+1])/2,Ae=ae<=1?ae:2-ae;i.squad([pe[0],pe[1],k($t)],[ie[0],ie[1],k($t)],[qt[0],qt[1],k(Yt)],[V[0],V[1],k(Yt)],C(Bt[Et],$t),C(Bt[Et+1],$t),C(Bt[Et+1],Yt),C(Bt[Et],Yt),ci(T(Ae),d(1-Ae),dn(.02,.2,Yt)))}}let Xt=(Ft,Yt,$t,Ot,Et,V)=>Ht(Ft,(qt,ie)=>[Lt(Lt(Yt[0][0],Yt[1][0],qt),Lt(Yt[3][0],Yt[2][0],qt),ie),Lt(Lt(Yt[0][1],Yt[1][1],qt),Lt(Yt[3][1],Yt[2][1],qt),ie)],$t,Ot,Et,V),Ht=(Ft,Yt,$t,Ot,Et=6,V=3)=>{let qt=(ie,pe)=>{let[ae,Ae]=Yt(ie,pe),me=Ui(ae,Ae),xe=C(ae,Ae);return[[me[0]+xe[0]*$t,me[1]+xe[1]*$t,k(Ae)+xe[2]*$t],xe]};for(let ie=0;ie<Et;ie++)for(let pe=0;pe<V;pe++){let ae=qt(ie/Et,pe/V),Ae=qt((ie+1)/Et,pe/V),me=qt((ie+1)/Et,(pe+1)/V),xe=qt(ie/Et,(pe+1)/V),J=[0,1,2].map(ue=>Ae[0][ue]-ae[0][ue]),L=[0,1,2].map(ue=>me[0][ue]-ae[0][ue]);(J[1]*L[2]-J[2]*L[1])*ae[1][0]+(J[2]*L[0]-J[0]*L[2])*ae[1][1]+(J[0]*L[1]-J[1]*L[0])*ae[1][2]>0?Ft.squad(ae[0],Ae[0],me[0],xe[0],ae[1],Ae[1],me[1],xe[1],Ot):Ft.squad(xe[0],me[0],Ae[0],ae[0],xe[1],me[1],Ae[1],ae[1],Ot)}};if(n.vb){let Ft=qt=>Math.asin(nn(1-(qt-22)/146*Jn/eo))*2/Math.PI,Yt=(qt,ie)=>{let pe=Ft(qt),ae=.16*pe**4,Ae=Jn*vi.top(Math.sin(pe*Math.PI/2));return nn(((206-ie)/146*Jn-ae)/(Ae-ae))},$t=qt=>.76+.24*Math.pow(1-Math.pow(qt,2.1),.4),Ot=(qt,ie)=>[Yt(qt,ie),Ft(qt)],Et=(qt,ie,pe,ae,Ae)=>(me,xe)=>{let J=(xe-.5)*2,L=1-$t(Lt(ae,Ae,xe)+qt);return[1+(me*2-1)*L*Math.pow(Math.max(0,1-Math.pow(Math.abs(J),9)),.3),Ft(Lt(ie+qt*40,pe-qt*40,xe))]};Ht(r,Et(0,232,94,.6,.8),.02,R,e?28:12,e?40:16),n.saf&&!n.slp&&Ht(s,Et(0,88,58,.7,.62),.01,v("#77706a"),e?16:8,8);for(let qt of[0,1]){let ie=pe=>pe.map(([ae,Ae])=>{let[me,xe]=Ot(ae,Ae);return[qt?2-me:me,xe]});Xt(c,ie([[91,136],[114,131],[109,141],[91,143]]),.03,[1,1,1],6,3),Xt(h,ie([[87,145],[110,142.5],[109,144.5],[86,147.5]]),.03,[1,1,1],6,1),Xt(r,ie([[198,118],[228,92],[260,92],[260,125]]),.012,R,6,6),Xt(s,ie([[206,115],[230,95],[241,95],[222,116]]),.02,v("#4a6070"),4,4)}let V=(qt,ie,[pe,ae,Ae,me],xe=6)=>{for(let J=0;J<xe;J++)for(let L=0;L<xe;L++){let Pt=(se,le)=>{let[Re,dt]=qt(se,le),fe=Ui(Re,dt),ne=C(Re,dt);return[fe[0]+ne[0]*ie,fe[1]+ne[1]*ie,(dt?k(dt):qt(se,le)[2])+ne[2]*ie,...ne,Lt(pe,ae,se),Lt(Ae,me,le)]},ue=Pt(J/xe,L/xe),te=Pt((J+1)/xe,L/xe),ve=Pt((J+1)/xe,(L+1)/xe),Me=Pt(J/xe,(L+1)/xe);u.push(ue,te,ve,ue,ve,Me)}};for(let qt of[0,1]){let ie=(pe,ae,Ae,me)=>(xe,J)=>{let L=qt?Lt(pe,ae,xe):Lt(ae,pe,xe),Pt=Lt(me,Ae,J),ue=L>=22+eo/Jn*146,te=ue?(206-Pt)/146:Yt(L,Pt);return[qt?2-te:te,ue?0:Ft(L),x+(L-22)/146*Jn]};V(ie(...n.saf?[196,254,177.5,206]:[172,240,166,200]),.016,[0,.5,0,1]),n.saf&&V(ie(355,389,105,139),.018,[.5,.75,0,1])}V((qt,ie)=>[1+(qt*2-1)*(1-$t(.11)),Ft(Lt(38,54,ie))],.014,[.75,1,0,.5]),V((qt,ie)=>[1+(qt*2-1)*(1-$t(.35)),Ft(Lt(166,184,ie))],.034,[.75,1,.75,1])}else{let Ft=Yt=>($t,Ot)=>{let Et=(Ot-.5)*2,V=Lt(vi?vi.w[0]:.27,vi?vi.w[1]:.78,Ot)+Et*Yt*.5,qt=Math.pow(Math.max(0,1-Math.pow(Math.abs(Et),3.2)),.5)*(.245-.07*Math.abs(Et))+Yt;return[1+($t*2-1)*qt,V]};Ht(s,Ft(.012),.012,b,e?28:12,e?48:20),Ht(r,Ft(0),.022,R,e?28:12,e?48:20);for(let Yt of[0,1]){let $t=qt=>Yt?2-qt:qt,Ot=qt=>qt.map(ie=>[$t(ie[0]),ie[1]]),Et=qt=>Ot(vi?qt.map(ie=>[ie[0],1-(1-ie[1])*vi.ls]):qt),V=qt=>vi?Lt(vi.w[0],vi.w[1],(qt-.27)/.51):qt;Xt(r,Et([[.5,.8],[.46,.985],[.6,.985],[.66,.8]]),.012,R,8,3),Xt(c,Et([[.535,.865],[.505,.97],[.57,.97],[.6,.865]]),.03,[1,1,1],5,2),Xt(c,Et([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1),Xt(h,Et([[.515,.815],[.49,.965],[.5,.965],[.528,.815]]),.03,[1,1,1],6,1),Xt(r,Ot([[.5,.07],[.5,.2],[.7,.17],[.7,.07]]),.012,R,4,3),Xt(s,Ot([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,b,14,1),Xt(s,Ot([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,b,1,8);for(let[qt,ie]of[[[.955,.735],[.86,.56]]])Xt(s,Ot([[qt[0],V(qt[1])],[ie[0],V(ie[1])],[ie[0]+.012,V(ie[1])+.008],[qt[0]+.012,V(qt[1])+.008]]),.035,v("#2b3138"),6,1)}vi||Xt(s,[[.9,.8],[1.1,.8],[1.1,.806],[.9,.806]],.008,b,6,1)}{let Ft=k(1)-.005,Yt=.78,$t=1.18;for(let[Ot,Et,V,qt]of[[-.36,.36,Yt,Yt+.02],[-.36,.36,$t,$t+.02],[-.38,-.36,Yt,$t+.02],[.36,.38,Yt,$t+.02]])s.box(gt,Ot,Et,V,qt,Ft-.02,Ft+.1,b)}{let Ft=[];for(let Ot=0;Ot<=10;Ot++){let Et=.42+Ot*.058,V=Ui(0,Et);Ft.push([V[0]*.97,k(Et)])}let Yt=[...Ft,...Ft.map(Ot=>[-Ot[0],Ot[1]]).reverse()],$t=v(n.vb?"#3b4148":"#2a3038");Yt.splice(11,0,[.4,k(1)-.17],[-.4,k(1)-.17]);for(let Ot=0;Ot<Yt.length-1;Ot++){let Et=Yt[Ot],V=Yt[Ot+1];s.quad([V[0],.14,V[1]+.12],[Et[0],.14,Et[1]+.12],[Et[0],.6,Et[1]],[V[0],.6,V[1]],$t),n.vb||s.quad([V[0],.2,V[1]+.09],[Et[0],.2,Et[1]+.09],[Et[0],.25,Et[1]+.06],[V[0],.25,V[1]+.06],v("#c9962e"))}}n.vb||f.push([g+4.75,g+10.4])}let ut=n.win!=="box",bt=1-n.wy,it=1-n.wy-n.wh,Tt=[t?g+1.5:x+1.8,m-1.8],mt=n.vb&&t?x+(n.slp?418:378)/146*Jn+.2:Tt[0]+1.1,Ct=Tt[1]-1.1,Ut=[1,.83,.55],at=[.98,.9,.72];for(let nt of[1,-1]){let Bt=nt>0?a:l;(n.wy2!=null?[[it,bt],[1-n.wy2-n.wh,1-n.wy2]]:[[it,bt]]).forEach(([$t,Ot],Et)=>{let V=q($t),qt=q(Ot);(ut||n.slp)&&(z(s,nt,I(mt-.2,Ct+.2,V-.1,qt+.1,.16),.008,b),z(r,nt,I(mt-.17,Ct+.17,V-.07,qt+.07,.14),.014,R));let ie=Math.max(4,Math.round((Ct-mt)/(n.slp?1.63:1.75))),pe=(Ct-mt)/ie,ae=n.slp?.28:.09;for(let Ae=0;Ae<ie;Ae++){let me=mt+Ae*pe+ae,xe=mt+(Ae+1)*pe-ae;if(ut?Ae&&G(s,nt,me-.12,me-.06,$t-.01,Ot+.01,.02,v("#262d35")):(z(s,nt,I(me-.07,xe+.07,V-.07,qt+.07,.14),.01,b),z(r,nt,I(me,xe,V,qt,.1),.016,R)),!Et&&Ae===(nt>0?0:ie-1)&&ut){p.push([nt,me+.04,xe-.04,V+.3*(qt-V),V+.78*(qt-V)]);continue}let J=Ae%5===3?at:Ut,L=Lt(V,qt,.4),Pt=.022;if(z(o,nt,I(me+.05,xe-.05,L,qt-.05,.07,2),Pt,J),e&&!Et)for(let te of[1,3]){let ve=Ke(Ae*7+te,nt*3+(t?9:2));if(ve>.68)continue;let Me=Lt(me+.05,xe-.05,(te+.5)/5),se=L+.02,le=v(ai[(ve*97|0)%ai.length]);z(s,nt,I(Me-.15,Me+.15,se-.05,se+.13,.05,2),.026,j(le,.5)),z(s,nt,I(Me-.085,Me+.085,se+.12,se+.32,.08,3),.026,j(v(zi[(ve*61|0)%zi.length]),.6))}let ue=e?5:1;for(let te=0;te<ue;te++){let ve=Lt(me+.05,xe-.05,te/ue),Me=Lt(me+.05,xe-.05,(te+1)/ue);z(o,nt,[[ve,V+.05],[ve,L+.07*(te%2?1:0)],[Me,L+.07*(te%2?1:0)],[Me,V+.05]].reverse(),Pt,j(J,te%2?.26:.9))}}});let kt=$+.012,Xt=Jn>4?.62:.74;for(let $t of Tt){G(s,nt,$t-.72,$t+.72,kt-.012,Xt+.018,.006,b),G(s,nt,$t-.64,$t+.64,kt,Xt,.012,U),G(o,nt,$t-.6,$t+.6,kt,Xt,.016,[.9,.74,.5]);for(let qt of[-.36,.36])G(s,nt,$t+qt-.02,$t+qt+.02,kt,Xt,.02,v("#e0b13a"));let Ot=[kt,...E.filter(qt=>qt>kt+.003&&qt<Xt-.003),Xt];for(let qt=0;qt<Ot.length-1;qt++)G(Bt,nt,$t-.62,$t+.62,Ot[qt],Ot[qt+1],.034,n.vb?v(n.door):j(d(1-(Ot[qt]+Ot[qt+1])/2),.95));let Et=Xt-.29,V=Xt-.05;z(Bt,nt,I($t-.31,$t+.31,q(Et),q(V),.13),.04,U),z(Bt,nt,I($t-.27,$t+.27,q(Et+.01),q(V-.01),.1),.046,v("#1d2a38")),z(Bt,nt,I($t+.4,$t+.47,q(.36),q(.5),.03,1),.05,v("#aeb6bf")),z(s,nt,I($t-.12,$t+.12,q(Xt+.025),q(Xt+.042),.02,1),.03,v("#d98a2b")),G(s,nt,$t-.6,$t+.6,kt-.03,kt-.012,.07,v("#c7ccd2"))}G(s,nt,t?g:x+F,m-F,.806,.811,.008,b);let Ht=N[0][1]+.35,Ft=N[1][0]-.35,Yt=5;for(let $t=0;$t<=Yt;$t++){let Ot=Lt(Ht,Ft,$t/Yt);G(s,nt,Ot-.012,Ot+.012,.02,$+.03,.006,b)}if(G(s,nt,Ht,Ft,$+.028,$+.033,.006,b),e)for(let $t of[0,2,3]){let Ot=Lt(Ht,Ft,$t/Yt)+.3,Et=Lt(Ht,Ft,($t+1)/Yt)-.3;G(s,nt,Ot,Et,.045,$-.012,.008,v("#2a3139"));for(let V=0;V<5;V++)G(s,nt,Ot+.06,Et-.06,.052+V*.018,.058+V*.018,.016,v("#79828d"))}for(let[$t,Ot]of N)for(let[Et,V]of[[$t,1],[Ot,-1]]){let qt=j(T($-.02),.97),ie=.2,pe=Y;z(i,nt,V>0?[[Et,pe],[Et,pe-ie],[Et+ie*.3,pe-ie*.3],[Et+ie,pe]]:[[Et,pe],[Et-ie,pe],[Et-ie*.3,pe-ie*.3],[Et,pe-ie]],0,qt)}}let Dt=n.vb?s:i,Z=v("#a7aeb8"),ot=Ai+Jn,It=v("#2c333c");for(let nt of t?[1,7.5]:[-7.5,0,7.5]){let Bt=nt-1.6,kt=nt+1.6,Xt=ot-.3,Ht=ot+.14,Ft=(V,qt,ie)=>[V,qt,ie],Yt=1.12,$t=.94,Ot=.18,Et=j(Z,1.1);if(Dt.quad(Ft(-$t,Ht,kt-Ot),Ft($t,Ht,kt-Ot),Ft($t,Ht,Bt+Ot),Ft(-$t,Ht,Bt+Ot),Et),Dt.quad(Ft(Yt,Xt,kt),Ft(Yt,Xt,Bt),Ft($t,Ht,Bt+Ot),Ft($t,Ht,kt-Ot),Z),Dt.quad(Ft(-Yt,Xt,Bt),Ft(-Yt,Xt,kt),Ft(-$t,Ht,kt-Ot),Ft(-$t,Ht,Bt+Ot),Z),Dt.quad(Ft(-Yt,Xt,kt),Ft(Yt,Xt,kt),Ft($t,Ht,kt-Ot),Ft(-$t,Ht,kt-Ot),Z),Dt.quad(Ft(Yt,Xt,Bt),Ft(-Yt,Xt,Bt),Ft(-$t,Ht,Bt+Ot),Ft($t,Ht,Bt+Ot),Z),e)for(let V of[-.72,.72]){Qn(s,0,nt+V,Ht-.02,Ht+.035,.5,18,j(Z,.8),j(Z,.8)),Qn(s,0,nt+V,Ht,Ht+.04,.43,18,It);for(let qt=0;qt<3;qt++){let ie=qt*1.047,pe=Math.sin(ie)*.43,ae=Math.cos(ie)*.43,Ae=.022;s.up([-ae-pe*Ae,Ht+.05,nt+V-pe+ae*Ae],[-ae+pe*Ae,Ht+.05,nt+V-pe-ae*Ae],[ae+pe*Ae,Ht+.05,nt+V+pe-ae*Ae],[ae-pe*Ae,Ht+.05,nt+V+pe+ae*Ae],v("#8d96a1"))}Qn(s,0,nt+V,Ht,Ht+.06,.1,10,Z)}}for(let nt of[-1.22,1.22])s.box(gt,nt-.05,nt+.05,q(Bc(.94)>1.2?.955:.93)-.02,q(.965),t?g+.6:x+.6,m-.6,j(Z,.82));if(t){s.box(gt,-.05,.05,ot-.05,ot+.3,g+.5,g+.75,It);for(let nt of[-.16,.16])Xn(s,nt-.05,nt+.05,ot+.03,g-.1,.06,8,v("#c7ccd2"))}{let nt=N[0][1]+.4,Bt=N[1][0]-.4,kt=(nt+Bt)/2;for(let[Xt,Ht,Ft,Yt]of[[nt,kt-1.4,1.22,.2],[kt-1.1,kt+.9,1.1,.28],[kt+1.2,Bt,1.22,.18]])s.box(gt,-Ft,Ft,Yt,Ai+.04,Xt,Ht,It);if(e)for(let Xt of[1,-1])Xn(s,Xt>0?.5:-1.16,Xt>0?1.16:-.5,.3,kt+1.05,.12,10,v("#6c7682"))}for(let nt of t?[m-1.1]:[x+1.1,m-1.1])s.box(gt,-.35,.35,.62,.95,nt-.6,nt+.6,It);return{body:i,det:s,gls:r,glow:o,doorR:a,doorL:l,lamp:c,tail:h,led:p,name:f,bg:B,dz:Tt,stk:u}}function Q_(n){let t=new Ve,e=v("#2b3138"),i=v("#454e59"),s=n?8:4,r=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],o=-To/2-.04,a=To/2+.04,l=(h,p)=>[Bc(h)*p,1+(h*Jn+Ai-1)*p],c=h=>{let p=r.map(f=>l(f,h));return[...p,...p.slice(0,-1).reverse().map(f=>[-f[0],f[1]])]};for(let h=0;h<s;h++){let p=Lt(o,a,h/s),f=Lt(o,a,(h+1)/s),u=c(h%2?.93:.87),d=c(h%2?.87:.93);for(let x=0;x<u.length-1;x++)t.quad([u[x][0],u[x][1],p],[u[x+1][0],u[x+1][1],p],[d[x+1][0],d[x+1][1],f],[d[x][0],d[x][1],f],h%2?e:i)}t.box(gt,-.2,.2,.62,.86,o-.5,a+.5,e),t.box(gt,-.3,.3,.56,.92,-.1,.1,v("#6c7682"));for(let h of[-.85,-.6,.6,.85])for(let p=0;p<4;p++){let f=g=>.95-.28*Math.sin(g*Math.PI),u=p/4,d=(p+1)/4,x=Lt(o,a,u),m=Lt(o,a,d);or(t,h-.03,h+.03,[[x,f(u)],[m,f(d)],[m,f(d)-.06],[x,f(u)-.06]],v("#1b2026"))}return t}function Qu(n,t,e){let i=[],s=[],r=[];for(let[a,l,c,h,p]of n){let f=m=>a*(e||Bc((m-Ai)/Jn)+t),[u,d]=a>0?[c,l]:[l,c],x=[[f(h),h,u,0,0],[f(h),h,d,1,0],[f(p),p,d,1,1],[f(p),p,u,0,1]];for(let m of[0,1,2,0,2,3])i.push(x[m][0],x[m][1],x[m][2]),s.push(x[m][3],x[m][4]),r.push(a,0,0)}let o=new Kn;return o.setAttribute("position",new gn(i,3)),o.setAttribute("normal",new gn(r,3)),o.setAttribute("uv",new gn(s,2)),o}function td(n="#39424e",t=5.53){let e=new Ve,i=v(n),s=Ai+Jn,r=s+Math.max(.85,(t-s-.2)*.52),o=(a,l,c,h,p,f)=>{let u=[a-f,l,c],d=[a+f,l,c],x=[a+f,h,p],m=[a-f,h,p];e.quad(u,d,x,m,i,[0,1,0]),e.quad(d,u,m,x,i,[0,1,0])};e.box(gt,-.75,.75,s-.05,s+.2,-.9,.9,i);for(let a of[-.45,.45])o(a,s+.2,.7,r,-.8,.05),o(a*.8,r,-.8,t-.03,.15,.035);return e.box(gt,-.9,.9,t-.07,t,.02,.12,i),e.box(gt,-.9,.9,t-.07,t,.3,.4,i),e}var ki=23,ts=.64,ed=.45,Os=20.6,cf=1.62,Qi=1.05,to=2.95,Ms=ki/5.4,Qr=.52*Ms,Ar=.46,no=1.25;function je(n,t,e,i,s){let[r,o,a]=t,l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],c=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],h=(l[1]*c[2]-l[2]*c[1])*e[0]+(l[2]*c[0]-l[0]*c[2])*e[1]+(l[0]*c[1]-l[1]*c[0])*e[2],p=s||[e,e,e,e];h>=0?n.squad(...t,...p,i):n.squad(t[3],t[2],t[1],t[0],p[3],p[2],p[1],p[0],i)}var $n=(n,t,e,i,s)=>{let r=o=>[t*e,o[1],o[0]];for(let o=1;o<i.length-1;o++){let a=i[0],l=i[o],c=i[o+1];((l[1]-a[1])*(c[0]-a[0])-(l[0]-a[0])*(c[1]-a[1]))*t>0?n.tri(r(a),r(l),r(c),s,[t,0,0]):n.tri(r(a),r(c),r(l),s,[t,0,0])}},$e=(n,t,e,i,s,r,o,a)=>$n(n,t,e,[[i,r],[s,r],[s,o],[i,o]],a),Ti=(n,t,e,i,s,r=2)=>{let o=[];for(let[a,l,c]of[[t-s,i-s,0],[n+s,i-s,1],[n+s,e+s,2],[t-s,e+s,3]])for(let h=0;h<=r;h++){let p=(c+h/r)*Math.PI/2;o.push([a+Math.cos(p)*s,l+Math.sin(p)*s])}return o},J0=(n,t,e,i)=>{let s=(t-n-e*i)/(e+1);return Array.from({length:e},(r,o)=>n+s+o*(i+s))};function nd(n){let t=n.p.length;for(let e=0;e<t;e+=3)n.p.push(-n.p[e],n.p[e+1],-n.p[e+2]),n.n.push(-n.n[e],n.n[e+1],-n.n[e+2]),n.c.push(n.c[e],n.c[e+1],n.c[e+2]);return n}function Aa(n,t,e,i,s=1){let r=v("#6A6561"),o=v("#1C1D21"),a=i?12:7,l=(h,p)=>e>0?[t+h*s,t+p*s]:[t-p*s,t-h*s],c=(h,p,f,u,d,x)=>{let[m,g]=l(f,u);for(let E=0;E<a;E++){let F=E/a*6.2832,D=(E+1)/a*6.2832,U=[Math.cos(F),Math.sin(F)],R=[Math.cos(D),Math.sin(D)];je(n,[[h+U[0]*d,p+U[1]*d,m],[h+U[0]*d,p+U[1]*d,g],[h+R[0]*d,p+R[1]*d,g],[h+R[0]*d,p+R[1]*d,m]],[U[0],U[1],0],x);let b=e>0?g:m;n.tri(...e>0?[[h,p,b],[h+U[0]*d,p+U[1]*d,b],[h+R[0]*d,p+R[1]*d,b]]:[[h,p,b],[h+R[0]*d,p+R[1]*d,b],[h+U[0]*d,p+U[1]*d,b]],x)}};for(let h of[-.87,.87])c(h,1.08,0,.36,.12,r),c(h,1.08,.36,.5,.085,v("#A8ACB2")),c(h,1.08,.49,.55,.23,o);n.box(gt,-.16,.16,.94,1.16,...l(0,.42),o),n.box(gt,-.06,.06,.72,1,...l(.3,.5),r);for(let h of[-.5,.5])n.box(gt,h-.035,h+.035,.55,1,...l(.08,.16),o)}function ty(n,t,e,i){let s=new Ve,r=new Ve,o=new Ve,a=new Ve,l=new Ve,c=new Ve,h=[],p=n.k==="dd",f=n.k||"g",u=p?.95:Qi,d=p?3.35:to,x=Z=>u+(1-Z)*d,m=-ki/2,g=ki/2,E=cf,F=(Z,ot=0)=>Ke(Z*7+i*31,ot+3),D=Z=>v(Z),U=D("#B9BCC1"),R=D("#15181d"),b=D("#2c3037"),T=D("#6a7078"),$=D("#0d131a"),Y=D("#aab1b9"),B=D(n.rail||"#D8DCE2"),N=n.g?hf(n):null,k=D(n.door||n.g[Math.min(1,n.g.length-1)][1]),M=Z=>Z<.15?N?ci(N(.02),U,.7):U:N?N(Z):D(f==="icf"?Z<.33?n.body:Z<.64?n.band:n.body2:f==="lhb"?Z<.71?n.body:n.low:f==="vis"&&Z>.78&&Z<.85?n.teal:n.body),C=n.four?[Qr,Qr+(ki-2*Qr)/3,ki-Qr-(ki-2*Qr)/3,ki-Qr].map(Z=>m+Z):[m+Qr,g-Qr],X=no-.06,O=x(p?.24:.2);{let Z=new Set([.15,1,(u+d-X)/d,(u+d-O)/d]);if(n.g){for(let[kt]of n.g)Z.add(kt);for(let[kt,Xt]of n.bands||[])Z.add(kt),Z.add(kt+Xt)}else for(let kt of f==="icf"?[.33,.64]:f==="lhb"?[.71]:f==="vis"?[.78,.85]:[])Z.add(kt);let ot=[...Z].filter(kt=>kt>=.15&&kt<=1).sort((kt,Xt)=>kt-Xt),It=[m,...C.flatMap(kt=>[kt-Ar,kt+Ar]),g];for(let kt of[1,-1])for(let Xt=0;Xt<ot.length-1;Xt++){let Ht=x(ot[Xt+1]),Ft=x(ot[Xt]),Yt=(ot[Xt]+ot[Xt+1])/2,$t=M(Yt);if(!(ot[Xt+1]-ot[Xt]<.001))for(let Ot=0;Ot<It.length-1;Ot++)Ot%2&&(Ht+Ft)/2>X&&(Ht+Ft)/2<O||$e(s,kt,E,It[Ot],It[Ot+1],Ht,Ft,$t)}let nt=t?9:5,Bt=[];for(let kt=0;kt<=nt*2;kt++){let Xt=kt/(nt*2)*Math.PI,Ht=Math.sin(Xt),Ft=Math.cos(Xt);Bt.push([[Math.sign(Ft)*Math.pow(Math.abs(Ft),.72)*E,x(.15)+Math.pow(Ht,.86)*d*.15],[Ft*.9,Ht+.12]])}for(let kt=0;kt<Bt.length-1;kt++){let[Xt,Ht]=Bt[kt],[Ft,Yt]=Bt[kt+1],$t=M(.15-Math.sin((kt+.5)/(nt*2)*Math.PI)*.15);je(s,[[Xt[0],Xt[1],m],[Xt[0],Xt[1],g],[Ft[0],Ft[1],g],[Ft[0],Ft[1],m]],[(Ht[0]+Yt[0])/2,(Ht[1]+Yt[1])/2,0],$t,[[...Ht,0],[...Ht,0],[...Yt,0],[...Yt,0]]);for(let[Ot,Et]of[[m,-1],[g,1]])je(s,[[Xt[0],Xt[1],Ot],[Ft[0],Ft[1],Ot],[Ft[0],u,Ot],[Xt[0],u,Ot]],[0,0,Et],j(M(.9),.85))}for(let kt of[m+.02,g-.02])for(let Xt of[-E,E])r.box(gt,Xt-.03,Xt+.03,u,x(.15),kt-.05,kt+.05,j(M(.3),.8));for(let kt of[1,-1])r.box(gt,...kt>0?[E-.02,E+.035]:[-E-.035,-E+.02],x(.15)-.03,x(.15)+.02,m,g,j(U,.75)),$e(r,kt,E+.006,m,g,u,u+.05,b);je(s,[[-E,u,m],[E,u,m],[E,u,g],[-E,u,g]],[0,-1,0],R)}let z=(Z,ot,It=.004)=>{for(let nt of[1,-1])for(let Bt of[1,-1])$n(r,nt,E+It,Z.map(([kt,Xt])=>[Bt*(ki/2-kt*Ms),x(Xt)]),D(ot))};if(f==="lhb"&&(z([[0,.15],[.37,.71],[.37,1],[0,1]],n.low),n.flash))for(let Z of[0,.1])for(let ot of[1,-1])$n(r,ot,E+.005,[[.82+Z,.88],[.87+Z,.88],[1.02+Z,.7],[.97+Z,.7]].map(([It,nt])=>[g-It*Ms,x(nt)]),D(n.body));if(f==="vis"&&(z([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],n.teal),z([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],n.teal),z([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],n.body,.006)),p)for(let Z of[1,-1])$n(r,Z,E+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([ot,It])=>[g-ot*Ms,x(It)]),D(n.mid));if(p){let Z=1.66*Ms;r.box(gt,-E,E,.42,u,m+Z,g-Z,D(n.mid))}let I=0,G=[.98,.92,.76],q=[1,.82,.52],ut=(Z,ot,It,nt,Bt)=>{let kt=I++,Xt=x(nt),Ht=x(It),Ft=Z+ot;for(let Yt of[1,-1]){let $t=kt*2+(Yt>0?1:0);if($n(r,Yt,E+.008,Ti(Z-.06,Ft+.06,Xt-.06,Ht+.06,Bt?.03:.12),Bt?Y:T),Bt&&F($t,9)<.1){for(let Et=0;Et<6;Et++)$e(r,Yt,E+.014,Z,Ft,Lt(Xt,Ht,Et/6)+.012,Lt(Xt,Ht,(Et+1)/6),D(Et%2?"#86a9b5":"#A4CFDD"));continue}$n(o,Yt,E+.014,Ti(Z,Ft,Xt,Ht,Bt?.02:.09),$);let Ot=Bt?q:G;if(F($t,5)<.9&&$n(a,Yt,E+.018,Ti(Z+.03,Ft-.03,Xt+.03,Ht-.03,.04),j(Ot,.8)),t){let Et=ot>1.2?2:1;for(let V=0;V<Et;V++)if(F($t,V)<.72){let qt=Lt(Z,Ft,(V+.5)/Et)+(F($t,V+20)-.5)*.2,ie=Xt+.02,pe=j(v(ai[F($t,V+40)*ai.length|0]),.55);$n(r,Yt,E+.021,Ti(qt-.19,qt+.19,ie,ie+.24,.07),pe),$n(r,Yt,E+.021,Ti(qt-.095,qt+.095,ie+.23,ie+.45,.09,3),j(v(zi[F($t,V+60)*zi.length|0]),.65))}}if(Bt)for(let Et=1;Et<(t?6:3);Et++){let V=Lt(Xt,Ht,Et/(t?6:3));$e(r,Yt,E+.028,Z,Ft,V-.011,V+.011,D("#c3cad1"))}else $e(o,Yt,E+.02,Z+.05,Z+.05,Xt,Ht,$)}},bt=(Z,ot,It,nt,Bt,kt,Xt)=>J0(Z,ot,It,nt).forEach(Ht=>ut(Ht,nt,Bt,kt,Xt)),it=Ar+.28,Tt=C[0]+it,mt=C[C.length-1]-it,Ct=Z=>g-Z*Ms,Ut=Z=>{for(let It of[1,-1]){let nt=x(.95),Bt=x(.2);$e(r,It,E+.006,Z-1.12-.08,Z+1.12+.08,nt-.04,Bt+.08,j(k,.5)),$e(r,It,E+.012,Z-1.12,Z+1.12,nt,Bt,ci(k,[1,1,1],.12));for(let kt=1;kt<(t?11:5);kt++){let Xt=Lt(nt,Bt,kt/(t?11:5));$e(r,It,E+.018,Z-1.12,Z+1.12,Xt-.014,Xt+.014,j(k,.6))}$e(r,It,E+.02,Z-.02,Z+.02,nt,Bt,R);for(let kt of[-.2,.2])r.box(gt,...It>0?[E+.01,E+.06]:[-E-.06,-E-.01],1.95,2.3,Z+kt-.025,Z+kt+.025,D("#E4E6EA"));r.box(gt,...It>0?[E,E+.05]:[-E-.05,-E],Bt+.07,Bt+.12,Z-1.12-1,Z+1.12+1,T)}};if(n.van){let Z=f==="icf"||f==="g",ot=Z?1:1.45;n.van===1?(Ut(Ct(1.95)),bt(Tt,Ct(2.42),Z?6:4,ot,.34,.6,Z&&f==="icf"),ut(Ct(1.42),.8,.34,.6,0)):(Ut(Ct(1.5)),Ut(Ct(3.9)),bt(Ct(3.35),Ct(2.05),2,ot,.34,.6,Z))}else if(f==="icf")n.tin?bt(Tt,mt,9,1.28,.36,.61,0):C.slice(1).forEach((Z,ot)=>bt(C[ot]+it,Z-it,n.four?3:11,n.four?1.15:1.02,.36,.61,1));else if(f==="lhb")bt(Tt,mt,n.n,n.w*Ms,.31,.59,0);else if(f==="vis"){bt(Tt+.6,mt-.6,6,2.25,.2,.68,0);let Z=Tt+.6,ot=mt-.6,It=6;for(let nt=0;nt<It;nt++){let Bt=Lt(Z,ot,nt/It)+.12,kt=Lt(Z,ot,(nt+1)/It)-.12;for(let Xt of[1,-1]){let Ht=(Yt,$t,Ot)=>[Xt*Yt,$t,Ot],Ft=x(0);je(o,[Ht(1.42,Ft-.16,Bt),Ht(1.42,Ft-.16,kt),Ht(.18,Ft+.035,kt),Ht(.18,Ft+.035,Bt)],[Xt*.3,1,0],D("#2a5a68")),je(a,[Ht(1.4,Ft-.13,Bt+.05),Ht(1.4,Ft-.13,kt-.05),Ht(.2,Ft+.055,kt-.05),Ht(.2,Ft+.055,Bt+.05)],[Xt*.3,1,0],[.6,.5,.34])}}}else p?(bt(Tt+.4,mt-.4,7,1.35,.2,.42,0),bt(m+1.75*Ms,g-1.75*Ms,6,1.3,.7,.93,0)):bt(Tt,mt,9,1.3,n.wy||.28,(n.wy||.28)+(n.wh||.26),0);let at=D("#b9b3a4"),Dt=(Z,ot,It,nt,Bt)=>{let kt=v(ai[F(nt,71)*ai.length|0]),Xt=v(zi[F(nt,72)*zi.length|0]),Ht=no;Z.box(gt,ot-.11,ot+.11,Ht,Ht+.8,It-.15,It+.15,D("#2b3240")),Z.box(gt,ot-.13,ot+.13,Ht+.78,Ht+1.38,It-.2,It+.2,kt),Z.box(gt,ot-.1,ot+.1,Ht+1.42,Ht+1.66,It-.095,It+.095,Xt),Z.box(gt,ot-.11,ot+.11,Ht+1.6,Ht+1.72,It-.105,It+.105,R),Z.box(gt,...Bt>0?[ot,ot+.42]:[ot-.42,ot],Ht+1.1,Ht+1.2,It+.17,It+.26,Xt)};if(C.forEach((Z,ot)=>{for(let It of[1,-1]){let nt=Z-Ar,Bt=Z+Ar,kt=It*.55,Xt=It*E,Ht=[It,0,0];je(r,[[kt,X,nt],[kt,X,Bt],[kt,O,Bt],[kt,O,nt]],Ht,at),je(a,[[kt+It*.02,X,nt],[kt+It*.02,X,Bt],[kt+It*.02,O,Bt],[kt+It*.02,O,nt]],Ht,[.62,.5,.32]),je(r,[[kt,X,nt],[Xt,X,nt],[Xt,O,nt],[kt,O,nt]],[0,0,1],j(at,.8)),je(r,[[kt,X,Bt],[Xt,X,Bt],[Xt,O,Bt],[kt,O,Bt]],[0,0,-1],j(at,.8)),je(r,[[kt,X,nt],[Xt,X,nt],[Xt,X,Bt],[kt,X,Bt]],[0,1,0],D("#6b655b")),je(r,[[kt,O,nt],[Xt,O,nt],[Xt,O,Bt],[kt,O,Bt]],[0,-1,0],j(at,.6));for(let Ft of[-1,1])Qn(r,It*(E+.055),Z+Ft*(Ar+.09),1.35,2.75,.02,t?6:4,B);for(let[Ft,Yt]of[[.98,0],[.68,-.06]])r.box(gt,...It>0?[E-.28+Yt,E+.02+Yt]:[-E-.02-Yt,-E+.28-Yt],Ft-.03,Ft,Z-.42,Z+.42,D("#9aa0a8"));for(let Ft of[-.42,.42])r.box(gt,...It>0?[E-.1,E-.06]:[-E+.06,-E+.1],.66,u,Z+Ft-.02,Z+Ft+.02,b);n.four&&F(ot*3+(It>0?1:0),77)<.5&&Dt(r,It*(E-.32),Z+.2,ot*3+(It>0?1:0),It)}}),!n.four){let Z=(ot,It,nt,Bt)=>{ot.box({x:It,y:0,z:nt,rx:1,rz:0},-.025,.025,X,O,0,Ar*2,k);for(let kt of[1,-1])$e(ot,kt,Bt*0+kt*It+.03,nt+.22,nt+.7,2.3,2.95,T),$e(ot,kt,kt*It+.034,nt+.26,nt+.66,2.34,2.91,$),$e(ot,kt,kt*It+.034,nt+.78,nt+.85,1.95,2.2,D("#d8dce2"))};Z(l,0,0,1);for(let ot of C)Z(r,E-.06,ot-Ar,1)}{let Z=x(0);if(n.ac||f==="lhb"||f==="g")for(let ot of[-ki*.3,ki*.3]){let It=ot<0?1:-1;if(r.box(gt,-1,1,Z-.1,Z+.2,ot-1.7,ot+1.7,D("#a5aab1")),r.box(gt,-.8,.8,Z+.2,Z+.25,ot-1.5,ot+1.5,D("#8b9098")),t)for(let nt of[-.8,.8])Qn(r,0,ot+nt,Z+.25,Z+.28,.48,14,b)}else if(f==="icf")for(let ot=0;ot<6;ot++)for(let It of[-.62,.62]){let nt=Lt(m+2.4,g-2.4,ot/5);r.box(gt,It-.16,It+.16,Z-.14,Z+.06,nt-.22,nt+.22,D("#8f949b"))}if(t&&f!=="vis")for(let ot=1;ot<9;ot++){let It=Lt(m,g,ot/9);r.box(gt,-.9,.9,Z-.06,Z+.012,It-.02,It+.02,j(U,.8))}}if(!p){let Z=D("#4b4f57");if(r.box(gt,-1.2,1.2,.46,u,-4.2,-2.5,D("#5A5E66")),r.box(gt,-1.25,1.25,.38,u,-1.9,.5,Z),t)for(let ot=0;ot<5;ot++)for(let It of[1,-1])$e(r,It,1.255,-1.75+ot*.46,-1.45+ot*.46,.46,.95,D("#343840"));r.box(gt,-1.2,1.2,.5,u,1.3,2.7,D("#61656D")),Xn(r,-1.1,1.1,.72,3.7,.26,10,D("#6B7078"))}for(let Z of[-.95,.95])r.box(gt,Z-.06,Z+.06,.9,u,m+.1,g-.1,b);Aa(r,m,-1,t,.58),Aa(r,g,1,t,.58);for(let[Z,ot]of[[m,-1],[g,1]]){let It=ot>0?[Z,Z+.06]:[Z-.06,Z];r.box(gt,-.62,.62,no-.1,3.3,...It,R)}if(e){r.box(gt,-.45,.45,no,3.2,g+.05,g+.1,j(M(.9),.8));for(let Z of[-1.2,1.2])r.box(gt,Z-.14,Z+.14,1.6,1.92,g,g+.09,R),c.box(gt,Z-.09,Z+.09,1.67,1.85,g+.09,g+.11,[1,1,1]);r.box(gt,-1.42,-.82,2.35,2.85,g+.01,g+.05,D("#F2C230"));for(let[Z,ot,It,nt]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])r.box(gt,Z,ot,It,nt,g+.05,g+.06,R);{let Z=(ot,It)=>[ot,It,g+.06];je(r,[Z(-1.1,2.78),Z(-1.04,2.78),Z(-.96,2.42),Z(-1,2.42)],[0,0,1],R),je(r,[Z(-.92,2.78),Z(-.86,2.78),Z(-.96,2.42),Z(-1,2.42)],[0,0,1],R)}}return!n.van&&!p&&f!=="vis"&&h.push([-1.7,1.7]),{body:s,det:r,gls:o,glow:a,name:h,leaf:l.empty?null:l,tail:c,DD:C,bg:[m+1.12*Ms,g-1.12*Ms],ny:[x(.268),x(.172)],dcol:k}}var $0=16.2,ey=1.28,tf=5.2,cn=1.2,lf=1.02;function id(n,t,e,i,s){let r=e.map((o,a)=>{let l=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],h=c[0]-l[0],p=c[1]-l[1],f=Math.hypot(h,p)||1;return[h/f,-p/f]});for(let o=0;o<i.length-1;o++){let a=Math.sin(i[o]),l=Math.cos(i[o]),c=Math.sin(i[o+1]),h=Math.cos(i[o+1]),p=(i[o]+i[o+1])/2;for(let f=0;f<e.length-1;f++){let[u,d]=[e[f],e[f+1]],[x,m]=[r[f],r[f+1]],g=[(x[0]+m[0])/2,(x[1]+m[1])/2];je(n,[[l*u[1],t+a*u[1],u[0]],[l*d[1],t+a*d[1],d[0]],[h*d[1],t+c*d[1],d[0]],[h*u[1],t+c*u[1],u[0]]],[Math.cos(p)*g[0],Math.sin(p)*g[0],g[1]],s(Math.sin(p),(u[0]+d[0])/2),[[l*x[0],a*x[0],x[1]],[l*m[0],a*m[0],m[1]],[h*m[0],c*m[0],m[1]],[h*x[0],c*x[0],x[1]]])}}}function va(n,t,e,i,s,r,o,a,l=a,c=.8){let h=[];for(let p=0;p<=o;p++){let f=p/o*Math.PI,u=Math.sin(f),d=Math.cos(f);h.push([Math.sign(d)*Math.pow(Math.abs(d),c)*t,e+Math.pow(u,.9)*i,d*.7,u+.15])}for(let p=0;p<o;p++){let f=h[p],u=h[p+1],d=[f[2],f[3],0],x=[u[2],u[3],0];je(n,[[f[0],f[1],s],[f[0],f[1],r],[u[0],u[1],r],[u[0],u[1],s]],[(d[0]+x[0])/2,(d[1]+x[1])/2,0],a,[d,d,x,x]);for(let[m,g]of[[s,-1],[r,1]])je(n,[[f[0],f[1],m],[u[0],u[1],m],[u[0],e-.01,m],[f[0],e-.01,m]],[0,0,g],l)}}var ef=(n,t,e,i,s,r,o,a,l,c)=>{let h=Math.hypot(r-i,o-s)||1,p=-(o-s)/h*a,f=(r-i)/h*a;or(n,...t>0?[e,e+l]:[-e-l,-e],[[i+p,s+f],[r+p,o+f],[r-p,o-f],[i-p,s-f]],c)};function ny(n){let t=new Ve,e=v("#54463f"),i=v("#8a7a70"),s=v("#1d1b1a"),r=v("#8d6a3c"),o=n?12:6;for(let a of[1,-1]){let l=(h,p)=>a>0?[h,p]:[-p,-h],c=(h,p,f,u)=>or(t,...l(h,p),f,u);c(1.02,1.2,[[-.62,.66],[.62,.66],[.62,.84],[-.62,.84]],e),c(1.02,1.2,[[-.55,.2],[.55,.2],[.55,.34],[-.55,.34]],e);for(let h of[1,-1]){let p=f=>f.map(u=>[u[0]*h,u[1]]);c(1.02,1.2,p([[.6,.66],[.6,.84],[1.3,.72],[1.3,.58]]),e),c(1.02,1.2,p([[.42,.2],[.42,.68],[.6,.68],[.6,.3]]),e),c(1.02,1.18,p([[.5,.2],[.58,.34],[.86,.6],[.94,.5]]),e),Xn(t,...l(1,1.24),ar,h*lf,.15,o,e,i),Xn(t,...l(1.24,1.27),ar,h*lf,.09,o,i,s)}for(let h of[-.26,0,.26])for(let p=0;p<(n?4:2);p++)Qn(t,a*1.12,h,.35+p*.08,.39+p*.08,.11,o,p%2?i:r)}t.box(gt,-1.1,1.1,.5,.8,-.24,.24,e);for(let a of[1,-1])t.box(gt,-.85,.85,.36,.46,a*.5-.06,a*.5+.06,s);return t.box(gt,-.2,.2,.8,.95,-.2,.2,s),t}function iy(n,t,e){let i=new Ve,s=new Ve,r=new Ve,o=new Ve,a=new Ve,l=[],c=M=>v(M),h=n.t,p=$0/2,f=.85,u=-p+f,d=p-f,x=1.52,m=d-u,g=h==="ds",E=c("#E9B622"),F=c("#33353B"),D=c(g?"#8E3A30":"#33353B"),U=c("#15181d"),R=t?14:8,b=[1,-1],T=M=>b.forEach(M),$=(M,C,X,O=[-1.36,-.5,.5,1.36])=>{for(let z of O)s.box(gt,z-.025,z+.025,cn,X,M-.025,M+.025,E);for(let z of[Lt(cn,X,.5),X])s.box(gt,O[0],O[O.length-1],z-.025,z+.025,M-.025,M+.025,E);T(z=>{for(let I of[Lt(cn,X,.5),X])s.box(gt,z*1.36-.025,z*1.36+.025,I-.025,I+.025,Math.min(M,C),Math.max(M,C),E)})},Y=M=>{for(let C of[-1,1])$(C*(p-.12),C*(d+.06),M)};s.box(gt,-.34,.34,.86,cn,-p+.05,p-.05,F),T(M=>s.box(gt,...M>0?[1.28,1.46]:[-1.46,-1.28],.95,cn,-p+.08,p-.08,D));for(let M of[-1,1])s.box(gt,-1.46,1.46,.88,cn,...M>0?[p-.28,p-.02]:[-p+.02,-p+.28],D);s.box(gt,-1.4,1.4,cn-.05,cn,-p+.1,p-.1,j(D,.8));for(let M of[-tf,tf])s.box(gt,-1.3,1.3,.92,1.16,M-.22,M+.22,F);Aa(s,-p,-1,t,1.15),Aa(s,p,1,t,1.15),h!=="boxn"&&h!=="bcfc"&&(id(s,.72,[[-1.3,.02],[-1.28,.2],[-1.15,.27],[.5,.27],[.63,.2],[.65,.02]],Array.from({length:R+1},(M,C)=>C/R*6.2832),()=>c("#54504E")),s.box(gt,-.9,.9,.6,.95,1.1,1.35,F));{let M=h==="boxn"||h==="bcfc"?u+.5:m*.14,C=h==="boxn"||h==="bcfc"?1.45:.82,X=.3,O=c(g?"#E0A820":"#B5382E");T(z=>{for(let I=0;I<10;I++){let G=I/10*6.2832,q=(I+1)/10*6.2832;ef(s,z,1.56,M+Math.cos(G)*X,C+Math.sin(G)*X,M+Math.cos(q)*X,C+Math.sin(q)*X,.022,.04,O)}ef(s,z,1.56,M-X,C,M+X,C,.018,.03,O),ef(s,z,1.56,M,C-X,M,C+X,.018,.03,O),Xn(s,...z>0?[1.4,1.6]:[-1.6,-1.4],C,M,.04,6,F)})}let B=(M,C,X=x)=>{T(O=>$e(i,O,X,u,d,cn,M,C));for(let[O,z]of[[u,-1],[d,1]])je(i,[[-X,cn,O],[X,cn,O],[X,M,O],[-X,M,O]],[0,0,z],j(C,.92))},N=(M,C,X,O,z=.06,I=.055)=>T(G=>s.box(gt,...G>0?[x,x+I]:[-x-I,-x],C,X,M-z,M+z,O)),k=(M,C,X=.62)=>{l.push([0,M,M+X*3.1,C,C+X,"a"+n.i])};if(h==="bcn"){let M=c("#A63A32"),C=j(M,.66),X=3.42,O=-1.3,z=1.3;B(X,M),va(i,x+.04,X,.56,u-.05,d+.05,t?14:8,c("#A9ACB0"),j(M,.9),.6);for(let I=1;I<12;I++){let G=u+I*m/12;va(s,x+.05,X+.012,.565,G-.025,G+.025,t?10:6,c("#85888d"),c("#85888d"),.6)}t&&T(I=>{for(let G=1;G<11;G++)$e(s,I,x+.004,u,d,cn+G*(X-cn)/11-.008,cn+G*(X-cn)/11+.008,j(M,.82))});for(let I=0;I<=5;I++)for(let G of[u+I*(O-u)/5,z+I*(d-z)/5])N(nn(G,u+.06,d-.06),cn,X,C);T(I=>{let G=(q,ut)=>I>0?[x+q,x+ut]:[-x-ut,-x-q];s.box(gt,...G(0,.06),cn+.06,X-.08,O+.1,z-.1,ci(M,[1,1,1],.05)),s.box(gt,...G(.02,.09),X-.1,X-.02,O-.5,z+.5,C),s.box(gt,...G(.02,.09),cn,cn+.07,O-.5,z+.5,C);for(let q of[-.012,0])$e(s,I,x+.064,q-.012,q+.014,cn+.07,X-.1,C);$e(s,I,x+.064,O+.1,z-.1,2.28,2.32,C);for(let q of[-.22,.18])s.box(gt,...G(.06,.1),2,2.75,q-.02,q+.02,c("#D8C6B8")),s.box(gt,...G(.06,.1),2.3,2.36,q-.16,q+.16,c("#D8C6B8"));for(let q of[u+.2,d-1.05])$e(s,I,x+.065,q,q+.85,1.48,1.64,E)});for(let[I,G]of[[u,-1],[d,1]])for(let q of[-.75,0,.75])s.box(gt,q-.05,q+.05,cn,X,...G>0?[I,I+.05]:[I-.05,I],C);Y(2.95),k(u+1.35,2.42)}else if(h==="tank"){let X=Math.asin(.15),O=[];{let mt=t?14:8;for(let Ct=0;Ct<=mt;Ct++)O.push(X+Ct/mt*(Math.PI-2*X));O.push(Math.PI+X);for(let Ct=1;Ct<=mt;Ct++)O.push(Math.PI+X+Ct/mt*(Math.PI-2*X));O.push(2*Math.PI+X)}let z=c("#F3F1EC"),I=c("#E5641E"),G=[[0,.002],[.03,.35],[.12,.72],[.28,1],[.5,1.2],[.75,1.3]],q=mt=>u-.05+mt,ut=mt=>d+.05-mt;id(i,2.72,[...G.map(mt=>[q(mt[0]),mt[1]*1.3/1.3]),...[...G].reverse().map(mt=>[ut(mt[0]),mt[1]*1.3/1.3])],O,(mt,Ct)=>Math.abs(mt)<.14&&Math.abs(Ct)<d-.5?I:z);let bt=Array.from({length:(t?24:14)+1},(mt,Ct)=>Ct/(t?24:14)*6.2832);for(let mt of[.16,.36,.64,.84]){let Ct=u+m*mt;id(s,2.72,[[Ct-.07,1.3],[Ct-.065,1.3+.022],[Ct+.065,1.3+.022],[Ct+.07,1.3]],bt,()=>c("#B9BCC1"))}for(let mt of[.16,.84]){let Ct=u+m*mt;T(Ut=>or(s,...Ut>0?[.55,1.2]:[-1.2,-.55],[[Ct-.38,cn],[Ct+.38,cn],[Ct+.2,1.95],[Ct-.2,1.95]],c("#4A4D53")))}let it=2.72+1.3,Tt=c("#A6AAB0");Qn(s,0,0,it-.1,it+.28,.42,R,c("#C3C6CB"),c("#8E9298")),Qn(s,0,0,it+.2,it+.25,.5,R,c("#8E9298")),s.box(gt,-.5,.5,it-.02,it+.03,-3.6,3.6,c("#8f939a"));for(let mt of[-.5,.5])for(let[Ct,Ut]of[[-3.6,-.7],[.7,3.6]]){for(let at of[.24,.45])s.box(gt,mt-.018,mt+.018,it+at-.018,it+at+.018,Ct,Ut,Tt);for(let at of[Ct,(Ct+Ut)/2,Ut])s.box(gt,mt-.018,mt+.018,it-.1,it+.45,at-.018,at+.018,Tt)}T(mt=>{let Ct=Ut=>mt>0?[1.4000000000000001+Ut,1.44+Ut]:[-1.44-Ut,-1.4000000000000001-Ut];for(let Ut of[-.22,.22])s.box(gt,...Ct(0),cn,2.72+.75,Ut-.02,Ut+.02,Tt);for(let Ut=0;Ut<9;Ut++)s.box(gt,...Ct(0),cn+.15+Ut*.26,cn+.18+Ut*.26,-.22,.22,Tt);for(let Ut of[-.22,.22]){let at=[[mt*1.42,3.47],[mt*.9359999999999999,3.838],[mt*.5,it+.02]];for(let Dt=0;Dt<2;Dt++){let[Z,ot]=[at[Dt],at[Dt+1]];je(s,[[Z[0],Z[1],Ut-.02],[Z[0],Z[1],Ut+.02],[ot[0],ot[1],Ut+.02],[ot[0],ot[1],Ut-.02]],[mt*.5,.8,0],Tt)}}}),Y(2.35),l.push([0,u+m*.2,u+m*.2+1.75,2.72+.28,2.72+.86,"b"+n.i,1.3-.02]),l.push([0,u+m*.7,u+m*.7+1.1,2.72-.5,2.72+.5,"h"+n.hz,1.3+.045])}else if(h==="ds"){let C=cn+.02,X=m/2-.04,O=1.22,z=t?24:10;for(let I=0;I<2;I++)for(let G=0;G<2;G++){let q=c(n.cs[I][G]),ut=j(q,.62),bt=I?u:u+X+.08,it=bt+X,Tt=C+G*2.6,mt=Tt+2.6-.02,Ct=.05,Ut=[];for(let at=0;at<z;at++){let Dt=(it-bt-.24)/z,Z=bt+.12+at*Dt;Ut.push([Z,O],[Z+Dt*.3,O],[Z+Dt*.5,O-Ct],[Z+Dt*.8,O-Ct])}if(Ut.push([it-.12,O]),T(at=>{for(let Dt=0;Dt<Ut.length-1;Dt++){let Z=Ut[Dt],ot=Ut[Dt+1],It=(Z[1]-ot[1])/Math.max(.001,ot[0]-Z[0]);je(i,[[at*Z[1],Tt+.12,Z[0]],[at*ot[1],Tt+.12,ot[0]],[at*ot[1],mt-.1,ot[0]],[at*Z[1],mt-.1,Z[0]]],[at,0,It],Z[1]<O&&ot[1]<O?j(q,.9):q)}for(let[Dt,Z]of[[Tt,Tt+.13],[mt-.11,mt]])s.box(gt,...at>0?[O-.08,O+.012]:[-O-.012,-O+.08],Dt,Z,bt,it,ut);for(let Dt of[bt,it-.13])s.box(gt,...at>0?[O-.1,O+.014]:[-O-.014,-O+.1],Tt,mt,Dt,Dt+.13,ut);for(let Dt of[bt-.005,it-.165])for(let Z of[Tt-.005,mt-.1])s.box(gt,...at>0?[O-.12,O+.022]:[-O-.022,-O+.12],Z,Z+.11,Dt,Dt+.17,U)}),i.box(gt,-O+.05,O-.05,mt-.05,mt-.015,bt+.02,it-.02,q),t)for(let at=1;at<14;at++){let Dt=Lt(bt,it,at/14);s.box(gt,-O+.12,O-.12,mt-.02,mt+.006,Dt-.07,Dt+.07,j(q,.86))}for(let[at,Dt]of[[bt,-1],[it,1]]){je(i,[[-O+.05,Tt,at+Dt*-.03],[O-.05,Tt,at+Dt*-.03],[O-.05,mt,at+Dt*-.03],[-O+.05,mt,at+Dt*-.03]],[0,0,Dt],j(q,.92));for(let Z of[[Tt,Tt+.13],[mt-.11,mt]])s.box(gt,-O,O,...Z,...Dt>0?[at-.04,at]:[at,at+.04],ut);if(Dt>0){s.box(gt,-.02,.02,Tt+.13,mt-.1,at-.03,at-.01,U);for(let Z of[-.85,-.35,.35,.85])s.box(gt,Z-.025,Z+.025,Tt+.1,mt-.08,at-.02,at+.035,c("#b9bec6"))}}n.nm[I][G]&&l.push([0,bt+.5,bt+.5+X*.62,Tt+1,Tt+1.75,"n"+n.nm[I][G]+(n.dk[I][G]?1:0),O+.02])}for(let I=0;I<7;I++){let G=Lt(u+.1,d-.1,I/6);T(q=>s.box(gt,...q>0?[1.2,1.5]:[-1.5,-1.2],cn-.14,cn+.06,G-.1,G+.1,E))}for(let I of[-1,1])$(I*(p-.12),I*(d+.1),2.3)}else if(h==="boxn"){let M=c("#4A7296"),C=ci(M,[1,1,1],.12),X=j(M,.66),O=3.62,z=2.12,I=1.5,G=(n.ore?["#7E4028","#5E2E1C","#9A5638"]:["#24262B","#15161A","#3C4048"]).map(c);T(Ct=>$e(i,Ct,I,u,d,z,O,M));for(let[Ct,Ut]of[[u,-1],[d,1]])je(i,[[-I,z,Ct],[I,z,Ct],[I,O,Ct],[-I,O,Ct]],[0,0,Ut],j(M,.94));T(Ct=>{$e(s,Ct,I+.004,u,d,z-.02,z+.1,X);for(let Ut=0;Ut<6;Ut++){let at=u+Ut*m/6,Dt=at+m/6;ef(s,Ct,I,...Ut%2?[at,O-.1,Dt,z+.12]:[at,z+.12,Dt,O-.1],.085,.055,C)}for(let Ut=0;Ut<=6;Ut++){let at=nn(u+Ut*m/6,u+.09,d-.09);s.box(gt,...Ct>0?[I,I+.1]:[-I-.1,-I],z-.05,O,at-.09,at+.09,X)}s.box(gt,...Ct>0?[I-.08,I+.12]:[-I-.12,-I+.08],O-.05,O+.07,u-.08,d+.08,C);for(let Ut of[u+.15,d-.95])$e(s,Ct,I+.06,Ut,Ut+.8,2.52,2.66,E)});for(let[Ct,Ut]of[[u,-1],[d,1]]){s.box(gt,-I-.1,I+.1,O-.05,O+.07,Ct-.08,Ct+.08,C);for(let at of[-.9,0,.9])s.box(gt,at-.06,at+.06,z,O,...Ut>0?[Ct,Ct+.07]:[Ct-.07,Ct],X)}let q=.62,ut=.5,bt=.95,it=j(M,.72),Tt=[-3.08,0,3.08],mt=[u+.2,-1.54,1.54,d-.2];Tt.forEach((Ct,Ut)=>{let at=mt[Ut],Dt=mt[Ut+1];T(Z=>je(i,[[Z*I,z,at],[Z*I,z,Dt],[Z*bt,q,Ct+ut],[Z*bt,q,Ct-ut]],[Z,-.3,0],it)),je(i,[[-I,z,at],[I,z,at],[bt,q,Ct-ut],[-bt,q,Ct-ut]],[0,-.3,-1],j(it,.85)),je(i,[[-I,z,Dt],[I,z,Dt],[bt,q,Ct+ut],[-bt,q,Ct+ut]],[0,-.3,1],j(it,.85)),s.box(gt,-bt-.1,bt+.1,q-.2,q+.08,Ct-ut-.06,Ct+ut+.06,c("#6A5B52")),T(Z=>Xn(s,...Z>0?[bt+.08,bt+.22]:[-bt-.22,-bt-.08],q-.06,Ct,.13,R,c("#A89A8E")))});for(let[Ct,Ut]of[[u,-1],[d,1]])for(let at of[-1.3,1.3])or(s,at-.05,at+.05,[[Ct-.04,cn],[Ct+.04,cn],[Ct+.04,z],[Ct-.04,z]],X);{let Ct=t?54:24,Ut=t?10:6,at=(Z,ot)=>{let It=Z/Ct,nt=ot/Ut*2-1,Bt=Math.min(1,Math.min(It,1-It)*14);return O-.1+(.1+.34*Math.abs(Math.sin(It*Math.PI*3))*(1-nt*nt*.75)+.16*Ke(Z*31+ot,n.i*7+3)*(1-nt*nt*.4))*Bt},Dt=(Z,ot)=>[(ot/Ut*2-1)*(I-.06),at(Z,ot),Lt(u+.06,d-.06,Z/Ct)];for(let Z=0;Z<Ct;Z++)for(let ot=0;ot<Ut;ot++){let It=G[Math.floor(Ke(Z*7+ot,n.i)*3)],nt=Dt(Z,ot),Bt=Dt(Z,ot+1),kt=Dt(Z+1,ot+1),Xt=Dt(Z+1,ot);i.up(nt,Bt,kt,Xt,It)}}Y(2.35),l.push([0,u+.3,u+2.1,3,3.56,"a"+n.i,I+.012])}else if(h==="acr"){let M=c("#2E5A8A"),C=c("#1E3E66"),X=c("#244A74"),O=3.95;B(O,M),va(i,x+.02,O,.3,u,d,t?10:6,j(M,1.1),M,.6);for(let z=0;z<=14;z++)N(nn(u+z*m/14,u+.06,d-.06),cn,O,X,.05);T(z=>{let I=z>0?[x,x+.075]:[-x-.075,-x];s.box(gt,...I,2.5,2.66,u,d,C),s.box(gt,...I,O-.12,O,u,d,C);for(let G=0;G<14;G++)for(let[q,ut]of[[1.72,2.36],[2.95,3.62]]){if(G>0&&G<3&&q>2)continue;let bt=u+G*m/14+.12,it=u+(G+1)*m/14-.12,Tt=t?4:2;for(let mt=0;mt<Tt;mt++)$e(s,z,x+.006,bt,it,Lt(q,ut,mt/Tt),Lt(q,ut,(mt+.55)/Tt),U)}}),l.push([0,u+1.35,u+3.1,2.98,3.6,"a"+n.i]);for(let[z,I]of[[u,-1],[d,1]]){s.box(gt,-.02,.02,cn,O,...I>0?[z,z+.03]:[z-.03,z],U);for(let G of[-.7,.7])s.box(gt,G-.03,G+.03,cn+.1,O-.1,...I>0?[z,z+.07]:[z-.07,z],c("#9fb3c8"))}Y(2.3)}else if(h==="bcfc"){let M=c("#8E9298"),C=c("#74787E"),X=3.3,O=2.05;T(q=>$e(i,q,x,u,d,O,X,M));for(let[q,ut]of[[u,-1],[d,1]])je(i,[[-x,O,q],[x,O,q],[x,X,q],[-x,X,q]],[0,0,ut],j(M,.92));va(i,x,X,.6,u,d,t?14:8,ci(M,[1,1,1],.12),j(M,.92),.75);for(let q=0;q<=8;q++)N(nn(u+q*m/8,u+.06,d-.06),O,X,C);let z=[-3.3,0,3.3],I=[u+.2,-1.65,1.65,d-.2],G=.66;z.forEach((q,ut)=>{let bt=I[ut],it=I[ut+1],Tt=j(M,.8);T(mt=>je(i,[[mt*x,O,bt],[mt*x,O,it],[mt*.8,G,q+.35],[mt*.8,G,q-.35]],[mt,-.3,0],Tt)),je(i,[[-x,O,bt],[x,O,bt],[.8,G,q-.35],[-.8,G,q-.35]],[0,-.3,-1],j(Tt,.85)),je(i,[[-x,O,it],[x,O,it],[.8,G,q+.35],[-.8,G,q+.35]],[0,-.3,1],j(Tt,.85)),Xn(s,-1.1,1.1,G-.04,q,.14,R,c("#55585F")),Qn(s,0,q,X+.52,X+.72,.34,R,c("#6f737a"),c("#5b5f66"))}),s.box(gt,-.75,-.45,X+.58,X+.62,u+.2,d-.2,c("#5b5f66")),s.box(gt,.45,.75,X+.58,X+.62,u+.2,d-.2,c("#5b5f66"));for(let[q,ut]of[[u,-1],[d,1]])for(let bt of[-1.3,1.3])or(s,bt-.05,bt+.05,[[q-.04,cn],[q+.04,cn],[q+.04,O],[q-.04,O]],C);Y(2.35),l.push([0,u+.3,u+1.9,2.5,3.05,"a"+n.i])}else if(h==="vpu"){let M=c("#8E3A26"),C=c("#6E2A1A"),X=3.5;B(X,M),va(i,x+.02,X,.48,u-.03,d+.03,t?14:8,c("#8d9096"),j(M,.9),.65),T(O=>{let z=(I,G)=>O>0?[x+I,x+G]:[-x-G,-x-I];$e(s,O,x+.004,u,d,3.16,3.3,c("#F2C230"));for(let I of[.3,.7]){let G=u+m*I;s.box(gt,...z(0,.05),cn+.05,3.02,G-1.2,G+1.2,C),s.box(gt,...z(.02,.08),3.02,3.1,G-1.9,G+1.9,j(C,.8)),$e(s,O,x+.055,G-.015,G+.015,cn+.08,3,U);for(let q of[-.15,.15])s.box(gt,...z(.05,.09),1.95,2.5,G+q-.02,G+q+.02,c("#D8C6B8"));if(t)for(let q=1;q<8;q++)for(let ut of[-1.15,.05])$e(s,O,x+.054,G+ut,G+ut+1.1,cn+.05+q*.23,cn+.066+q*.23,j(C,.8))}for(let I of[.06,.5,.94]){let G=u+m*I;for(let q=0;q<4;q++)$e(s,O,x+.006,G-.35,G+.35,2.75+q*.09,2.8+q*.09,U)}});for(let[O,z]of[[u,-1],[d,1]])for(let I of[-.75,0,.75])s.box(gt,I-.05,I+.05,cn,X,...z>0?[O,O+.05]:[O-.05,O],C);Y(2.3),l.push([0,-1.45,1.45,2.35,2.85,"k"])}else{let M=c("#A63A32"),C=p-3.05,X=3.5,O=[[-C+.75,-C+2],[C-2,C-.75]];T(z=>$e(i,z,x,-C,C,cn,X,M));for(let z of[-1,1])je(i,[[-x,cn,z*C],[x,cn,z*C],[x,X,z*C],[-x,X,z*C]],[0,0,z],j(M,.92));va(i,x+.12,X,.42,-p+.05,p-.05,t?14:8,c("#A9ACB1"),c("#8f9297"),.6),je(i,[[-x-.1,X,-p+.06],[x+.1,X,-p+.06],[x+.1,X,p-.06],[-x-.1,X,p-.06]],[0,-1,0],c("#d9d5c8")),Qn(s,.5,C-1,X+.3,X+.8,.1,8,c("#3E4046"));for(let z=0;z<=9;z++)N(nn(-C+z*2*C/9,-C+.05,C-.05),cn,X,j(M,.8),.03,.02);T(z=>{$e(s,z,x+.03,-C,C,1.62,1.74,E);for(let[I,G]of O)$n(s,z,x+.032,Ti(I-.07,G+.07,2.18,3.17,.06),c("#E8E4D8")),$n(r,z,x+.038,Ti(I,G,2.25,3.1,.05),c("#0d131a")),$n(o,z,x+.044,Ti(I+.03,G-.03,2.28,3.07,.05),j([1,.83,.52],.75));s.box(gt,...z>0?[x+.02,x+.05]:[-x-.05,-x-.02],cn+.04,3.22,-.6,.6,j(M,.76)),$n(r,z,x+.056,Ti(-.34,.34,2.45,3.05,.05),c("#0d131a")),$n(o,z,x+.062,Ti(-.31,.31,2.48,3.02,.05),j([1,.83,.52],.75));for(let I of[-.72,.72])Qn(s,z*(x+.07),I,1.4,2.9,.02,5,E);for(let I of[.5,.82])s.box(gt,...z>0?[1.2,1.58]:[-1.58,-1.2],I-.03,I,-.6,.6,c("#7C7F85"))});for(let z of[-1,1]){s.box(gt,-.42,.42,cn,3.2,...z>0?[C,C+.03]:[-C-.03,-C],j(M,.76));{let G=z*(C+.035);je(r,[[-.25,2.4,G],[.25,2.4,G],[.25,3,G],[-.25,3,G]],[0,0,z],c("#0d131a")),je(o,[[-.23,2.42,G+z*.006],[.23,2.42,G+z*.006],[.23,2.98,G+z*.006],[-.23,2.98,G+z*.006]],[0,0,z],[.8,.66,.42])}let I=z*(p-.14);for(let G of[-1.42,1.42])s.box(gt,G-.035,G+.035,cn,X+.02,I-.035,I+.035,E);for(let G of[-.95,-.48,0,.48,.95])s.box(gt,G-.02,G+.02,cn,2.25,I-.02,I+.02,E);for(let G of[1.75,2.25])s.box(gt,-1.42,1.42,G-.025,G+.025,I-.025,I+.025,E);T(G=>{for(let q of[1.75,2.25])s.box(gt,G*1.42-.025,G*1.42+.025,q-.025,q+.025,Math.min(I,z*(C+.9)),Math.max(I,z*(C+.9)),E);for(let q=0;q<3;q++){let ut=Lt(I,z*(C+.9),(q+1)/3);s.box(gt,G*1.42-.02,G*1.42+.02,cn,2.25,ut-.02,ut+.02,E)}})}{let z=0;es(s,{x:.75,y:cn,z:p-1.3,rx:1,rz:0},()=>[.3,.35,.4,.6,.5,.9][z++%6])}if(e){let z=p;s.box(gt,-.14,.14,2.36,2.68,z-.12,z-.02,U),a.box(gt,-.1,.1,2.42,2.62,z-.02,z,[1,1,1]);for(let I of[-1.25,1.25])s.box(gt,I-.12,I+.12,1.34,1.6,z-.08,z,U),a.box(gt,I-.08,I+.08,1.39,1.55,z,z+.02,[1,1,1]);s.box(gt,.5,1.1,2.42,2.92,z-.1,z-.06,c("#F2C230"));for(let[I,G,q,ut]of[[.57,.63,2.5,2.84],[.57,.75,2.5,2.56]])s.box(gt,I,G,q,ut,z-.06,z-.05,U);{let I=(G,q)=>[G,q,z-.05];je(s,[I(.8,2.84),I(.86,2.84),I(.94,2.5),I(.9,2.5)],[0,0,1],U),je(s,[I(.98,2.84),I(1.04,2.84),I(.94,2.5),I(.9,2.5)],[0,0,1],U)}}l.push([0,-C+2.15,-C+3.6,2,2.4,"g"]),l.push([0,C-3.35,C-2.15,2,2.4,"v"])}return{body:i,det:s,gls:r,glow:o,tail:a,bg:[-tf,tf],mk:l.map(M=>[M[1],M[2],M[3],M[4],M[5],M[6]||x+.06])}}function sy(n){let t=new Map;for(let r of n){let o="rgba(255,255,255,.9)",a="rgba(30,34,40,.88)";r.t==="tank"?(t.set("b"+r.i,["BTPN",r.no,a]),t.set("h"+r.hz,[r.hz,null,"#15161A","#F28C28"])):r.t==="ds"?r.nm.forEach((l,c)=>l.forEach((h,p)=>{h&&t.set("n"+h+(r.dk[c][p]?1:0),[h,null,r.dk[c][p]?a:o])})):r.t==="vpu"?t.set("k",["KISAN RAIL",null,o]):r.t==="brk"?(t.set("g",["GUARD",null,o]),t.set("v",["BVZI",null,o])):t.set("a"+r.i,[{bcn:"BCNA",boxn:"BOBRN",acr:"BCACBM",bcfc:"BCFC"}[r.t],r.no,r.t==="bcfc"?a:o])}let e=Math.ceil(t.size/4),i=new Map,s=ps(1024,e*96,r=>{let o=0;r.textBaseline="middle";for(let[a,[l,c,h,p]]of t){let f=o%4*256,u=Math.floor(o/4)*96;i.set(a,[f/1024,1-(u+96)/(e*96),(f+256)/1024,1-u/(e*96)]),o++,p&&(r.fillStyle="#15161A",r.fillRect(f+1,u+1,254,94),r.fillStyle=p,r.fillRect(f+8,u+6,240,84)),r.fillStyle=h,r.textAlign=c?"left":"center";let d=(x,m,g,E)=>{r.font=`${E} ${g}px "IBM Plex Sans",sans-serif`,r.fillText(x,c?f+4:f+128,m,246)};c?(d(l,u+32,54,700),d(c,u+76,32,600)):d(l,u+50,p?74:58,700)}});return s.anisotropy=8,{t:s,at:i}}function ry(n,t){let e=[],i=[],s=[];for(let[o,a,l,c,h,p]of n){let f=t.get(h);if(f)for(let u of[1,-1]){let[d,x]=u>0?[a,o]:[o,a],m=[[l,d,f[0],f[1]],[l,x,f[2],f[1]],[c,x,f[2],f[3]],[c,d,f[0],f[3]]];for(let g of[0,1,2,0,2,3])e.push(u*p,m[g][0],m[g][1]),i.push(u,0,0),s.push(m[g][2],m[g][3])}}if(!e.length)return null;let r=new Kn;return r.setAttribute("position",new gn(e,3)),r.setAttribute("normal",new gn(i,3)),r.setAttribute("uv",new gn(s,2)),r}function oy(n){let t=n.kind==="metro",e=n.S||{},i=n.c||[],s=n.s||"band",[r,o]=i,a=(u,d,x)=>[u,d,u,d,x],l=t?{band:[a(.66,.77,r),a(.79,.825,o)],twin:[a(.62,.68,r),a(.71,.77,o)],skirt:[a(.7,.93,r),a(.64,.675,o)],roof:[a(.15,.17,r),a(.74,.79,o),a(.81,.84,r)],split:[a(.6,.65,o)],wave:[[.56,.66,.76,.86,r],[.68,.715,.88,.915,o]]}[s]:e.ac?[a(.605,.68,e.line),a(.82,.85,e.line)]:[a(.65,.672,e.line)];if(n.kind==="mu"){let u=hf(e),d=v("#aeb4bb");return{me:!1,L:20.8,n:n.n,d:[.27,.73],DH:.92,st:e.bands.map(([x,m,g])=>a(x,x+m,g)),base:x=>x<.15?ci(d,u(0),x<.1?0:.35):u(x),rows:e.g.map(x=>x[0]).filter(x=>x>.2&&x<1),see:!0,ac:!1,door:e.g[e.g.length-1][1],face:e.cab,cf:v(e.cab),dz:n.diesel,NZ:.75,lean:.32,tp:.1}}let c=(n.b||["#F6F8FA","#DDE2E8","#B9C0C9"]).map(v),h=t?null:[e.top,e.top2,e.low,e.low2].map(v),p=t?v(r):null,f=t?u=>u<.15?s==="roof"||s==="split"?p:ci(c[0],v("#c3c9d1"),.5):s==="split"&&u<.6?p:u<.6?ci(c[0],c[1],u/.6):ci(c[1],c[2],(u-.6)/.4):u=>u<.15?ci(v(e.roof),h[0],u<.1?0:.35):u<.62?ci(h[0],h[1],u/.62):ci(h[2],h[3],(u-.62)/.38);return{me:t,L:t?21.6:20.8,n:n.n,d:t?[.2,.5,.8]:[.27,.73],DH:t?.78:.92,st:l,base:f,see:!!e.see,ac:t||!!e.ac,door:t?"#D3D9E0":e.door,face:t?n.f||"#1C2633":e.low,NZ:t?1.75:.75,lean:t?1:.32,tp:t?.2:.1}}function ay(n,t,e,i,s){let r=new Ve,o=new Ve,a=new Ve,l=new Ve,c=new Ve,h=new Ve,p=new Ve,f=new Ve,u=n.L,d=cf,x=to,m=Qi,g=at=>m+(1-at)*x,E=-u/2,F=u/2,D=t<0?E+n.NZ:E,U=t>0?F-n.NZ:F,R=n.d.map(at=>E+u*at),b=n.DH,T=(at,Dt=0)=>Ke(at*7+s*31,Dt+3),$=v("#15181d"),Y=v("#2c3037"),B=v("#5d646e"),N=v("#0d131a"),k=no-.06,M=g(n.me?.13:.19),C=at=>1-(at-m)/x,X=(at,Dt)=>Lt(at[0],at[2],(Dt-E)/u),O=(at,Dt)=>Lt(at[1],at[3],(Dt-E)/u),z=(at,Dt,Z,ot,It)=>{for(let nt of n.st)$n(at,Dt,Z,[[ot,g(O(nt,ot))],[It,g(O(nt,It))],[It,g(X(nt,It))],[ot,g(X(nt,ot))]],v(nt[4]))},I=[.15,.3,.45,.6,.62,.8,1,...n.rows||[]].sort((at,Dt)=>at-Dt);{let at=[...I,C(k),C(M)].filter(Z=>Z>=.15).sort((Z,ot)=>Z-ot),Dt=[D,...R.flatMap(Z=>[Z-b,Z+b]),U];for(let Z of[1,-1]){for(let ot=0;ot<at.length-1;ot++){let It=g(at[ot+1]),nt=g(at[ot]);if(!(nt-It<.004))for(let Bt=0;Bt<Dt.length-1;Bt++)Bt%2&&(It+nt)/2>k&&(It+nt)/2<M||$e(r,Z,d,Dt[Bt],Dt[Bt+1],It,nt,n.base((at[ot]+at[ot+1])/2))}for(let ot=0;ot<Dt.length-1;ot+=2)z(o,Z,d+.004,Dt[ot],Dt[ot+1]);$e(o,Z,d+.006,D,U,m,m+.07,Y),o.box(gt,...Z>0?[d-.02,d+.035]:[-d-.035,-d+.02],g(.15)-.025,g(.15)+.02,D,U,j(n.base(.1),.75))}je(r,[[-d,m,E],[d,m,E],[d,m,F],[-d,m,F]],[0,-1,0],$)}let G=e?9:5,q=[],ut=t>0?F:E,bt=[...new Set([...n.rows||[],1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...n.st.flatMap(at=>[X(at,ut),O(at,ut)])])].filter(at=>at>=.15).sort((at,Dt)=>Dt-at);for(let at of bt)q.push([d,g(at),1,0,at]);for(let at=1;at<G*2;at++){let Dt=at/(G*2)*Math.PI,Z=Math.sin(Dt),ot=Math.cos(Dt);q.push([Math.sign(ot)*Math.pow(Math.abs(ot),.72)*d,g(.15)+Math.pow(Z,.86)*x*.15,ot*.9,Z+.12,.15-Z*.15])}for(let at of[...bt].reverse())q.push([-d,g(at),-1,0,at]);for(let at=0;at<q.length-1;at++){let Dt=q[at],Z=q[at+1],ot=(Dt[4]+Z[4])/2;ot<.15&&je(r,[[Dt[0],Dt[1],D],[Dt[0],Dt[1],U],[Z[0],Z[1],U],[Z[0],Z[1],D]],[Dt[2]+Z[2],Dt[3]+Z[3],0],n.base(ot),[[Dt[2],Dt[3],0],[Dt[2],Dt[3],0],[Z[2],Z[3],0],[Z[2],Z[3],0]]);for(let[It,nt]of[[E,-1],[F,1]])nt!==t&&je(r,[[Dt[0],Dt[1],It],[Z[0],Z[1],It],[Z[0],m,It],[Dt[0],m,It]],[0,0,nt],j(n.base(.9),.8))}if(t){let at=t<0?D:U,Dt=t<0?E:F,Z=Ot=>(Ot-m)/x,ot=Ot=>{for(let Et of n.st)if(Ot>=X(Et,Dt)&&Ot<O(Et,Dt))return v(Et[4]);return n.base(Ot)},It=e?8:4,nt=(Ot,Et)=>{let V=1-Math.cos(Et*Math.PI/2),qt=Math.sin(Et*Math.PI/2);return[Ot[0]*(1-n.tp*V),m+(Ot[1]-m)*(1-.035*V*Z(Ot[1])),at+t*(n.NZ*qt-n.lean*Z(Ot[1])*qt*qt)]},Bt=(Ot,Et)=>{let V=Math.sin(Et*Math.PI/2);return[Ot[2]*(1-V*.8),Ot[3]*(1-V*.8)+V*.15,t*V]},kt=v(n.face);for(let Ot=0;Ot<It;Ot++)for(let Et=0;Et<q.length-1;Et++){let V=q[Et],qt=q[Et+1],ie=Ot/It,pe=(Ot+1)/It,ae=(V[4]+qt[4])/2,Ae=n.me&&ae>.06&&ae<.56&&ie>=.24||n.cf&&ae>.13&&ie>=.24?kt:ot(ae);je(r,[nt(V,ie),nt(V,pe),nt(qt,pe),nt(qt,ie)],[V[2]+qt[2],V[3]+qt[3],t*(ie+pe)*.6],Ae,[Bt(V,ie),Bt(V,pe),Bt(qt,pe),Bt(qt,ie)])}let Xt=q.length-1,Ht=[0,.12,t];for(let Ot=0;Ot<Xt/2-.5;Ot++){let Et=q[Ot],V=q[Ot+1],qt=q[Xt-Ot-1],ie=q[Xt-Ot],pe=(Et[4]+V[4])/2;je(r,[nt(Et,1),nt(V,1),nt(qt,1),nt(ie,1)],Ht,n.me?pe<.56?kt:ot(pe):n.cf&&pe>.13?kt:ot(pe))}let Ft=(Ot,Et,V=.012)=>{let qt=nt([Ot/(1-n.tp),g(Et)],1);return[qt[0],qt[1],qt[2]+t*V]},Yt=(Ot,Et,V,qt,ie,pe,ae)=>{for(let Ae of Et<0&&V>0?[0]:[1,-1]){let me=Ae||1;je(Ot,[Ft(me*Et,ie,pe),Ft(me*V,ie,pe),Ft(me*V,qt,pe),Ft(me*Et,qt,pe)],Ht,ae)}},$t=(Ot,Et,V,qt,ie,pe)=>{for(let ae of[1,-1]){let Ae=[],me=e?14:8;for(let J=0;J<me;J++){let L=J/me*6.2832;Ae.push(Ft(ae*Et+Math.cos(L)*qt,V+Math.sin(L)*qt/x,ie))}let xe=Ft(ae*Et,V,ie);for(let J=0;J<me;J++){let L=Ae[J],Pt=Ae[(J+1)%me];je(Ot,[xe,L,Pt,Pt],Ht,pe)}}};if(n.me)Yt(a,-1.16,1.16,.2,.53,.014,N),Yt(o,-.012,.012,.2,.53,.02,B),Yt(o,-1.1,1.1,.905,.915,.012,B),Yt(a,.62,1.2,.6,.68,.014,N),Yt(p,.7,1.12,.615,.64,.03,[1,1,1]),Yt(f,.7,1.12,.652,.668,.03,[1,1,1]),o.box(gt,-.28,.28,.62,.98,...t<0?[E-.28,E+.4]:[F-.4,F+.28],Y),Yt(o,.2,.215,.3,.52,.03,Y);else{Yt(o,.04,1.34,.225,.545,.01,B),Yt(a,.08,1.3,.24,.53,.018,N),Yt(o,.5,.52,.36,.53,.03,Y),Yt(o,-.02,.02,.2,.93,.014,j(n.base(.8),.6)),$t(o,1.02,.735,.2,.014,Y),$t(p,1.02,.735,.15,.03,[1,1,1]),$t(f,1.02,.86,.085,.03,[1,1,1]),$t(o,.55,.8,.1,.02,v("#2a2d34")),Yt(o,.25,.42,.78,.83,.016,$);let Ot=t<0?E:F;Aa(o,Ot,t,e,.7);for(let Et of[1,-1])o.box(gt,Et*1.1-.5,Et*1.1+.5,.35,.95,...t<0?[Ot-.02,Ot+.1]:[Ot-.1,Ot+.02],Y);for(let Et of[1,-1]){let V=t<0?D+.12:U-1.3,qt=V+1.18;$e(o,Et,d+.006,V-.05,qt+.05,g(.55),g(.215),B),$e(a,Et,d+.012,V,qt,g(.535),g(.23),N),$e(o,Et,d+.02,V+.57,V+.62,g(.535),g(.23),B)}}n.led={e:t,P:[Ft(-t*.74,.205,.03),Ft(t*.74,.205,.03),Ft(t*.74,.145,.03),Ft(-t*.74,.145,.03)]},n.me&&(n.led.P=[Ft(-t*.7,.185,.03),Ft(t*.7,.185,.03),Ft(t*.7,.12,.03),Ft(-t*.7,.12,.03)]),Yt(o,-.8,.8,n.me?.112:.137,n.me?.192:.213,.016,$)}let it=t?n.led.P:null,Tt=0,mt=(at,Dt,Z,ot,It)=>{let nt=Tt++,Bt=g(ot),kt=g(Z);for(let Xt of[1,-1]){let Ht=nt*2+(Xt>0?1:0);if($n(o,Xt,d+.008,Ti(at-.06,Dt+.06,Bt-.06,kt+.06,It===2?.03:.13),B),$n(a,Xt,d+.014,Ti(at,Dt,Bt,kt,It===2?.02:.1),N),T(Ht,5)<.94&&$n(l,Xt,d+.018,Ti(at+.03,Dt-.03,Bt+.03,kt-.03,.05),j(n.ac?[.95,.95,.86]:[1,.86,.58],.8)),e){let Yt=Math.max(1,Math.round((Dt-at)/.62));for(let $t=0;$t<Yt;$t++)if(T(Ht,$t)<.8){let Ot=Lt(at,Dt,($t+.5)/Yt)+(T(Ht,$t+20)-.5)*.16,Et=T(Ht,$t+30)<(n.me?.55:.35)?.2:0,V=Bt+.02;$n(o,Xt,d+.021,Ti(Ot-.17,Ot+.17,V,V+.24+Et,.07),j(v(ai[T(Ht,$t+40)*ai.length|0]),.55)),$n(o,Xt,d+.021,Ti(Ot-.09,Ot+.09,V+.23+Et,V+.44+Et,.085,3),j(v(zi[T(Ht,$t+60)*zi.length|0]),.65))}}let Ft=v("#cfd5db");if(It===2)for(let Yt of[.34,.67])$e(o,Xt,d+.028,at,Dt,Lt(Bt,kt,Yt)-.018,Lt(Bt,kt,Yt)+.018,Ft);if(It){let Yt=(at+Dt)/2;$e(o,Xt,d+.028,Yt-.02,Yt+.02,Bt,kt,Ft)}}};{let at=[E+(t<0?n.me?3:99:.12),...R.flatMap(Dt=>[Dt-b-.12,Dt+b+.12]),F-(t>0?n.me?3:99:.12)];for(let Dt=0;Dt<at.length;Dt+=2){let Z=at[Dt],ot=at[Dt+1];if(n.me)ot-Z>.9&&mt(Z+.2,ot-.2,.18,.56,0);else if(ot>Z){let It=Dt===0||Dt===at.length-2?2:3,nt=1.6;for(let Bt of J0(Z,ot,It,nt))mt(Bt,Bt+nt,.245,.525,n.ac?1:2)}}}let Ct=v(n.me?"#d8dbde":"#c9c4b4"),Ut=(at,Dt,Z,ot)=>{let It=no;o.box(gt,at-.11,at+.11,It,It+.8,Dt-.15,Dt+.15,v("#2b3240")),o.box(gt,at-.13,at+.13,It+.78,It+1.38,Dt-.2,Dt+.2,v(ai[T(Z,71)*ai.length|0])),o.box(gt,at-.1,at+.1,It+1.42,It+1.66,Dt-.095,Dt+.095,v(zi[T(Z,72)*zi.length|0])),o.box(gt,at-.11,at+.11,It+1.6,It+1.72,Dt-.105,Dt+.105,$)};if(R.forEach((at,Dt)=>{for(let Z of[1,-1]){let ot=at-b,It=at+b,nt=Z*.5,Bt=Z*d,kt=[Z,0,0];if(je(o,[[nt,k,ot],[nt,k,It],[nt,M,It],[nt,M,ot]],kt,Ct),je(l,[[nt+Z*.02,k,ot],[nt+Z*.02,k,It],[nt+Z*.02,M,It],[nt+Z*.02,M,ot]],kt,n.ac?[.72,.7,.62]:[.62,.52,.34]),je(o,[[nt,k,ot],[Bt,k,ot],[Bt,M,ot],[nt,M,ot]],[0,0,1],j(Ct,.8)),je(o,[[nt,k,It],[Bt,k,It],[Bt,M,It],[nt,M,It]],[0,0,-1],j(Ct,.8)),je(o,[[nt,k,ot],[Bt,k,ot],[Bt,k,It],[nt,k,It]],[0,1,0],v("#6b655b")),je(o,[[nt,M,ot],[Bt,M,ot],[Bt,M,It],[nt,M,It]],[0,-1,0],j(Ct,.6)),Qn(o,Z*1.05,at,no,M,.022,5,v("#e3b93a")),n.ac)for(let Xt of[-1,1]){let Ht=Z>0?o:Xt<0?c:h,Ft=Math.min(at,at+Xt*b),Yt=Math.max(at,at+Xt*b),$t=d+.03;if(n.me)for(let Ot=0;Ot<I.length-1;Ot++){let Et=Math.max(g(I[Ot+1]),k-.03),V=Math.min(g(I[Ot]),M+.03);V>Et&&$e(Ht,Z,$t,Ft,Yt,Et,V,n.base((I[Ot]+I[Ot+1])/2))}else $e(Ht,Z,$t,Ft,Yt,k-.03,M+.03,v(n.door));n.me&&$e(Ht,Z,$t,Ft,Yt,M-.05,M+.03,n.base(.2)),z(Ht,Z,$t+.004,Ft,Yt),$e(Ht,Z,$t+.008,Xt<0?Yt-.025:Ft,Xt<0?Yt:Ft+.025,k,M,$);for(let Ot of[Ft,Yt])$e(Ht,Z,$t+.006,Ot-.012,Ot+.012,k-.03,M+.03,B);$n(Ht,Z,$t+.008,Ti(Ft+.13,Yt-.13,g(.55),g(.2),.1),B),$n(Ht,Z,$t+.012,Ti(Ft+.17,Yt-.17,g(.54),g(.212),.08),N)}else{for(let Xt of[ot,It])$e(o,Z,d+.01,Xt-.07,Xt+.07,k-.05,M+.07,v(n.door));$e(o,Z,d+.01,ot,It,M,M+.07,v(n.door)),$e(o,Z,d+.012,ot,It,k-.06,k,v("#aeb4bb"));for(let[Xt,Ht]of[[-.5,.8],[.5,.8],[0,.45]])T(Dt*9+Xt*4,Z+5)<Ht&&Ut(Z*(d-.3+(Xt?0:-.4)),at+Xt,Dt*9+Xt*4+Z,Z)}}}),n.ac)for(let at of R)for(let Dt of[1,-1])o.box(gt,...Dt>0?[d,d+.06]:[-d-.06,-d],M+.04,M+.1,at-b*2,at+b*2,B);{let at=g(0),Dt=v("#a5aab1");if(n.ac){for(let ot of[-u*.28,u*.28])if(o.box(gt,-1,1,at-.12,at+.2,ot-1.6,ot+1.6,Dt),o.box(gt,-.8,.8,at+.2,at+.25,ot-1.4,ot+1.4,v("#8b9098")),e)for(let It of[-.75,.75])Qn(o,0,ot+It,at+.25,at+.28,.46,14,Y)}else for(let ot=0;ot<7;ot++)if(!(i&&Math.abs(ot-3)<2))for(let It of[-.6,.6])o.box(gt,It-.16,It+.16,at-.14,at+.07,Lt(E+2.2,F-2.2,ot/6)-.2,Lt(E+2.2,F-2.2,ot/6)+.2,Dt);for(let ot of[-1.05,1.05])o.box(gt,ot-.04,ot+.04,at-.17,at-.05,D+.4,U-.4,j(Dt,.8));if(n.dz&&t){o.box(gt,-.7,.7,at-.1,at+.22,-1.6,1.6,v("#5b6068"));for(let ot of[-.8,.8])Qn(o,0,ot,at+.2,at+.42,.2,e?12:7,v("#3a3d43"),$)}let Z=n.me?[E+3.9,F-3.9]:[E+3.3,F-3.3];for(let[ot,It,nt,Bt,kt]of[[Z[0]+2.3,-2.3,1.2,.42,"#4B5058"],[-1.9,1.1,1.25,.36,"#646A73"],[1.5,Z[1]-2.3,1.2,.45,"#4B5058"]])if(o.box(gt,-nt,nt,Bt,m,ot,It,v(kt)),e)for(let Xt of[1,-1])for(let Ht=ot+.25;Ht<It-.4;Ht+=.5)$e(o,Xt,nt+.005,Ht,Ht+.3,Bt+.12,.94,j(v(kt),.72));for(let ot of[-.95,.95])o.box(gt,ot-.06,ot+.06,.9,m,D+.1,U-.1,Y);for(let ot of[-1,1])ot!==t&&o.box(gt,-.2,.2,.6,.92,...ot<0?[E-.34,E+.6]:[F-.6,F+.34],Y);return{body:r,det:o,gls:a,glow:l,lA:c,lB:h,lamp:p,tail:f,bg:Z,DC:R,ledP:it}}}function B0(n){let t=new Ve,e=v("#2B2D33"),i=v("#43464e"),s=n?8:4;for(let r=0;r<s;r++){let o=Lt(-ts/2,ts/2,r/s),a=Lt(-ts/2,ts/2,(r+1)/s),l=r%2?1.46:1.37;t.box(gt,-l,l,r%2?1.32:1.38,r%2?3.74:3.66,o,a,r%2?e:i)}return t}function k0(n,t,e,i,s,r){let o=c=>t*(c<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-c)/.1,2))):1),a=(c,h)=>[c*o(h),e(h),-(n-i(h)-s*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(c),r)),1/r)))],l=(c,h)=>{let p=a(nn(c-.01,-1,1),h),f=a(nn(c+.01,-1,1),h),u=a(c,Math.max(0,h-.01)),d=a(c,Math.min(1,h+.01)),x=[f[0]-p[0],f[1]-p[1],f[2]-p[2]],m=[u[0]-d[0],u[1]-d[1],u[2]-d[2]],g=[x[1]*m[2]-x[2]*m[1],x[2]*m[0]-x[0]*m[2],x[0]*m[1]-x[1]*m[0]],E=Math.hypot(...g)||1;return g=g.map(F=>F/E),g[2]>0?g.map(F=>-F):g};return{at:a,N:l,wf:o,shell(c,h,p,f,u){let d=[];for(let x=0;x<=p;x++)d.push(Math.sin((x/p-.5)*Math.PI));for(let x=0;x<h.length-1;x++){let m=h[x],g=h[x+1],E=f((m+g)/2);for(let F=0;F<p;F++)je(c,[a(d[F],m),a(d[F+1],m),a(d[F+1],g),a(d[F],g)],[0,.05,-1],E,[l(d[F],m),l(d[F+1],m),l(d[F+1],g),l(d[F],g)]);for(let F of[1,-1]){let D=a(F,m),U=a(F,g),R=m<.1?.6:0;je(c,[D,U,[U[0],U[1],u],[D[0],D[1],u]],[F,R,0],E)}}for(let x=0;x<p;x++){let m=a(d[x],0),g=a(d[x+1],0);c.up(m,g,[g[0],g[1],u],[m[0],m[1],u],f(0))}},sheet(c,h,p,f,u=5,d=3){let x=(m,g)=>{let E=Lt(Lt(h[0][0],h[1][0],m),Lt(h[3][0],h[2][0],m),g),F=Lt(Lt(h[0][1],h[1][1],m),Lt(h[3][1],h[2][1],m),g),D=a(E,F),U=l(E,F);return[[D[0]+U[0]*p,D[1]+U[1]*p,D[2]+U[2]*p],U]};for(let m=0;m<u;m++)for(let g=0;g<d;g++){let E=x(m/u,g/d),F=x((m+1)/u,g/d),D=x((m+1)/u,(g+1)/d),U=x(m/u,(g+1)/d);je(c,[E[0],F[0],D[0],U[0]],E[1],f,[E[1],F[1],D[1],U[1]])}}}}var z0=n=>t=>{for(let e=0;e<n.length-1;e++)if(t<=n[e+1][0])return Lt(n[e][1],n[e+1][1],nn((t-n[e][0])/(n[e+1][0]-n[e][0])));return n[n.length-1][1]};function cy(n,t){let e=new Ve,i=new Ve,s=new Ve,r=new Ve,o=new Ve,a=new Ve,l=new Ve,c=Os/2-.55,h=1.55,p=T=>Qi+(1-T)*to,f=T=>v(T),u=f("#15181d"),d=f("#33353b"),x=f("#0d141c"),m=f(n.rail),g=f("#50565f"),E=f("#9aa0a8"),F=n.k==="hood",D=n.k==="dual",U=[1,1,1],R=(T,$=-1)=>{let Y=-c,B=f("#2b2e34");for(let[N,k]of[[-1.4,0],[0,1.4]]){let M=N<0?[N,k]:[N,k];je(T,[[M[0],.95,Y+(N<0?.1:-.12)],[M[1],.95,Y+(N<0?-.12:.1)],[M[1],.28,Y+(N<0?-.3:.02)],[M[0],.28,Y+(N<0?.02:-.3)]],[0,0,-1],B);for(let C=0;C<4;C++){let X=(C+.5)/4,O=Lt(M[0],M[1],X),z=Y+(N<0?Lt(.08,-.16,X):Lt(-.16,.08,X))-.06;T.box(gt,O-.05,O+.05,.34,.9,z-.03,z,m)}}T.box(gt,-1.45,1.45,.94,1.06,Y-.02,Y+.4,d),Aa(T,Y,-1,t)},b=(T,$,Y,B,N,k,M,C,X)=>{let O=p(M),z=p(k);$e(T,$,Y+.004,B-.05,N+.05,O-.05,z+.05,j(g,.8)),$e(T,$,Y+.009,B,N,O,z,X?f("#33363B"):u);for(let I=0;I<C;I++)if(X){let G=Lt(B,N,(I+.5)/C),q=(N-B)/C*.28;$e(T,$,Y+.02,G-q,G+q,O,z,f("#85888C"))}else{let G=Lt(O,z,(I+.5)/C),q=(z-O)/C*.28;$e(T,$,Y+.02,B,N,G-q,G+q,f("#6d7279"))}};if(!F&&!D){let T=n.k==="aero",$=T?M=>1.77*Math.pow(nn((.7-M)/.7),1.9):z0([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),Y=k0(c,h,p,$,T?1.15:.42,T?2.5:4.5),B=n.lou,N=M=>M<.035?f("#A9ADB3"):f(B?M<.6?n.body:M<.69?n.s1:M<.74?n.body:n.low:M<.58?n.body:M<.66?n.s1:M<.72?n.s2:n.low),k=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];Y.shell(e,k,t?22:12,N,0);for(let M of[1,-1]){let C=(X,O)=>[M*X,O];Y.sheet(i,[C(.05,.1),C(T?.74:.86,.1),C(T?.8:.9,.41),C(.05,.41)],.012,u),Y.sheet(s,[C(.075,.12),C(T?.71:.83,.12),C(T?.77:.87,.39),C(.075,.39)],.022,x),Y.sheet(i,[C(.3,.4),C(.33,.4),C(.5,.17),C(.48,.17)],.05,f("#20242b"),1,3),Y.sheet(i,[C(.52,.6),C(.82,.6),C(.82,.7),C(.52,.7)],.015,u,3,2),Y.sheet(r,[C(.69,.615),C(.79,.615),C(.79,.685),C(.69,.685)],.03,U,2,2),Y.sheet(o,[C(.55,.615),C(.65,.615),C(.65,.685),C(.55,.685)],.03,U,2,2),Y.sheet(i,[C(.3,.8),C(.9,.8),C(.9,.82),C(.3,.82)],.04,m,4,1)}Y.sheet(i,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,u,4,2);for(let M of[-.2,.03])Y.sheet(r,[[M,.48],[M+.17,.48],[M+.17,.56],[M,.56]],.03,U,2,2);for(let M of[1,-1]){let C=I=>-(c-I*to),X=h;$n(i,M,X+.004,(T?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([I,G])=>[C(I),p(G)]),g),$n(s,M,X+.01,(T?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([I,G])=>[C(I),p(G)]),x);let O=C(.92),z=C(.68);for(let I of[[O-.02,O],[z,z+.02]])$e(i,M,X+.005,I[0]+.02-.02,I[1]+.01,p(.95),p(.09),g);$e(i,M,X+.005,z,O,p(.095),p(.085),g),$e(s,M,X+.01,z-.12-.46+0,z-.12,p(.36),p(.14),x);for(let I of[z+.09,O-.09-0])Qn(i,M*(X+.06),I+(I===z+.09,0),1.15,2.85,.02,5,m);for(let I of[.5,.78])i.box(gt,...M>0?[1.2,1.6]:[-1.6,-1.2],I-.03,I,O,z,f("#7C7F85"));if(B)for(let I of[1.6,2.05,2.5])b(i,M,X,C(I)+0,C(I)+1.05,.2,.51,t?7:4,0);else b(i,M,X,-5.4,-2.1,.17,.48,t?16:8,1),T||b(i,M,X,-1.55,-.75,.27,.39,4,0);$e(i,M,X+.003,-c+3.2,0,p(.972),p(.96),g)}{let M=p(0);i.box(gt,-.95,.95,M-.02,M+.1,-6.6,-3.6,f("#8D9197")),i.box(gt,-.9,.9,M-.02,M+.22,-1.9,0,f("#7f848b")),i.box(gt,-.03,.03,M+.42,M+.47,-5.2,0,f("#4C4F55"));for(let C of[-5,-3.2,-1.4])Qn(i,0,C,M+.08,M+.43,.07,7,f("#7A3A2C"));Xn(i,.35,.4,M+.1,-6.9,.07,6,E);for(let C of[-.45,-.2])i.box(gt,C-.05,C+.05,M,M+.12,-8.2,-7.7,f("#c7ccd2"))}i.box(gt,-1.3,1.3,.42,Qi,-2.9,-1.7,f("#57534F")),i.box(gt,-1.35,1.35,.36,Qi,-1.4,0,f("#6A6561")),R(i),je(e,[[-h,Qi,-c+.3],[h,Qi,-c+.3],[h,Qi,0],[-h,Qi,0]],[0,-1,0],u);for(let M of[e,i,s])nd(M)}else{let T=f(n.body),$=f(n.deck),Y=p(.86),B=(k,M,C,X,O=.95)=>{i.box(gt,k-.02,k+.02,Y+O-.04,Y+O,M,C,m),i.box(gt,k-.015,k+.015,Y+O*.5,Y+O*.5+.03,M,C,m);for(let z=0;z<=X;z++){let I=Lt(M,C,z/X);i.box(gt,k-.02,k+.02,Y,Y+O,I-.02,I+.02,m)}},N=(k,M,C,X,O,z=1)=>{let G=[[k,Y],[k,Lt(Y,M,.22)],[k,p(.6)],[k,p(.51)],[k,p(.36)],[k,p(.34)],[k,M-.28],[k-.084,M-.084],[k-.28,M],[0,M]].filter((q,ut,bt)=>!ut||q[1]>=bt[ut-1][1]);for(let q of[1,-1])for(let ut=0;ut<G.length-1;ut++){let bt=G[ut],it=G[ut+1],Tt=[(it[1]-bt[1])*q,bt[0]-it[0],0],mt=Math.hypot(Tt[0],Tt[1])||1;if(!(mt<.001)&&(je(e,[[q*bt[0],bt[1],C],[q*it[0],it[1],C],[q*it[0],it[1],X],[q*bt[0],bt[1],X]],Tt.map(Ct=>Ct/mt),O(1-((bt[1]+it[1])/2-Qi)/to)),z))for(let[Ct,Ut]of[[C,-1],[X,1]])je(e,[[q*bt[0],bt[1],Ct],[q*it[0],it[1],Ct],[0,it[1],Ct],[0,bt[1],Ct]],[0,0,Ut],O(1-((bt[1]+it[1])/2-Qi)/to))}};e.box(gt,-1.52,1.52,Qi-.08,Y,-c,c,$);for(let k of[1,-1])$e(i,k,1.525,-c,c,Y-.05,Y-.02,f("#d9dce0"));Xn(i,-1.2,1.2,.62,-1.1,.36,t?14:8,f("#4E4A48")),i.box(gt,-1.2,1.2,.28,Qi-.1,-1.1,1.1,f("#4E4A48")),Xn(i,-1.2,1.2,.62,1.1,.36,t?14:8,f("#4E4A48"));for(let k of[1,-1])for(let M of[1,-1])for(let C=0;C<3;C++)i.box(gt,...k>0?[1.25,1.56]:[-1.56,-1.25],.42+C*.24,.45+C*.24,M*(c-.45)-.28,M*(c-.45)+.28,m);{let k=new Ve;R(k),nd(k);for(let M of["p","n","c"])for(let C of k[M])i[M].push(C)}if(D){let k=q=>f(q<.34?n.body:q<.51?n.w:q<.64?n.ye:n.body),M=q=>f(q<.54?n.cab:q<.67?n.ye:n.body),C=-c+3.35,X=new Ve,O=new Ve,z=new Ve,I=k0(c-.12,1.5,p,z0([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);N(1.18,p(.05),C,-C,k,0),I.shell(X,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],t?18:10,M,C),je(X,[[-1.5,Y,C],[1.5,Y,C],[1.5,p(.03),C],[-1.5,p(.03),C]],[0,0,1],f(n.cab));for(let q of[1,-1]){let ut=(it,Tt)=>[q*it,Tt],bt=it=>-(c-it*to);I.sheet(O,[ut(.05,.13),ut(.82,.13),ut(.86,.43),ut(.05,.43)],.012,u),I.sheet(z,[ut(.08,.15),ut(.79,.15),ut(.83,.41),ut(.08,.41)],.022,x),I.sheet(O,[ut(.3,.42),ut(.33,.42),ut(.5,.2),ut(.48,.2)],.05,u,1,3),I.sheet(O,[ut(.5,.69),ut(.82,.69),ut(.82,.78),ut(.5,.78)],.015,u,3,2),I.sheet(r,[ut(.68,.7),ut(.8,.7),ut(.8,.77),ut(.68,.77)],.03,U,2,2),I.sheet(o,[ut(.53,.7),ut(.64,.7),ut(.64,.77),ut(.53,.77)],.03,U,2,2);for(let[it,Tt]of[[.4,.6],[.68,.92]])$e(O,q,1.505,bt(Tt)-.04-0,bt(it)+.04-0,p(.44),p(.14),g),$e(z,q,1.512,bt(Tt),bt(it),p(.42),p(.16),x)}I.sheet(O,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,u,4,2);for(let q of[-.19,.03])I.sheet(r,[[q,.57],[q+.16,.57],[q+.16,.65],[q,.65]],.03,U,2,2);for(let[q,ut]of[[X,e],[O,i],[z,s]]){nd(q);for(let bt of["p","n","c"])for(let it of q[bt])ut[bt].push(it)}for(let q of[-1.46,1.46])B(q,C+.1,-C-.1,t?11:7);for(let q of[1,-1]){b(i,q,1.18,-C-3.6,-C-.4,.18,.72,t?16:8,1);for(let ut=0;ut<=6;ut++){let bt=Lt(C+.4,-C-4.1,ut/6);if($e(i,q,1.186,bt-.012,bt+.012,Y,p(.14),g),ut<6&&t)for(let it=0;it<5;it++)$e(i,q,1.187,bt+.25,bt+.95,p(.3+it*.04),p(.315+it*.04),j(T,.55))}}let G=p(.05);for(let q of[-3.4,-1.9,3.6])Qn(i,0,q,G-.02,G+.12,.55,t?14:8,j(T,.75),u);i.box(gt,-.25,.25,G,G+.34,.3,1.2,f("#3E4046"))}else{let k=I=>f(I>=.36&&I<.6?n.band:n.body),M=-c+1.35,C=M+1.35,X=C+2.1,O=c-1.35;N(1.05,p(.1),M,C+.1,k),N(1.15,p(.07),X-.1,O,k);{let G=p(-.03),q=p(.12);for(let ut of[1,-1]){for(let[bt,it]of[[.12,.36],[.36,.6],[.6,.86]])$e(e,ut,1.5,C,X,p(it),p(bt),k((bt+it)/2));je(e,[[ut*1.5,q,C],[ut*1.5,q,X],[ut*.9,G,X],[ut*.9,G,C]],[ut*.6,.8,0],j(T,.75));for(let[bt,it]of[[C+.18,C+.95],[C+1.12,C+1.9]])$n(i,ut,1.5+.006,Ti(bt-.06,it+.06,2.6,3.45,.08),f("#E8E4D8")),$n(s,ut,1.5+.014,Ti(bt,it,2.66,3.39,.06),x)}e.up([-.9,G,C],[.9,G,C],[.9,G,X],[-.9,G,X],j(T,.75));for(let[ut,bt]of[[C,-1],[X,1]]){for(let[it,Tt]of[[.12,.36],[.36,.6],[.6,.86]])je(e,[[-1.5,p(Tt),ut],[1.5,p(Tt),ut],[1.5,p(it),ut],[-1.5,p(it),ut]],[0,0,bt],k((it+Tt)/2));je(e,[[-1.5,q,ut],[1.5,q,ut],[.9,G,ut],[-.9,G,ut]],[0,0,bt],T);for(let it of[1,-1]){let Tt=(Ct,Ut)=>it>0?[Ct,Ut]:[-Ut,-Ct],mt=bt*.012;for(let[Ct,Ut,at,Dt]of[[.03,f("#E8E4D8"),i,0],[0,x,s,bt*.008]]){let[Z,ot]=Tt(1.1-Ct,1.42+Ct);je(at,[[Z,2.66-Ct,ut+mt+Dt],[ot,2.66-Ct,ut+mt+Dt],[ot,3.38+Ct,ut+mt+Dt],[Z,3.38+Ct,ut+mt+Dt]],[0,0,bt],Ut)}}}}for(let[I,G,q]of[[r,M,-1],[a,O,1]]){let ut=p(.16);i.box(gt,-.34,.34,ut-.16,ut+.16,...q<0?[G-.08,G]:[G,G+.08],u);for(let bt of[-.16,.16])I.box(gt,bt-.11,bt+.11,ut-.11,ut+.11,...q<0?[G-.1,G-.08]:[G+.08,G+.1],U)}for(let I of[-.75,.75])o.box(gt,I-.08,I+.08,2,2.16,M-.04,M-.01,U);for(let I of[-1.46,1.46])B(I,X+.1,c-.1,t?9:6),B(I,-c+.1,C-.1,2);for(let I of[-c+.08,c-.08])for(let G of[[-1.46,-.45],[.45,1.46]]){i.box(gt,G[0],G[1],Y+.91,Y+.95,I-.02,I+.02,m);for(let q of G)i.box(gt,q-.02,q+.02,Y,Y+.95,I-.02,I+.02,m)}for(let I of[1,-1]){b(i,I,1.15,O-3,O-.4,.2,.7,t?13:7,1);for(let G=0;G<=7;G++){let q=Lt(X+.3,O-3.4,G/7);if($e(i,I,1.156,q-.012,q+.012,Y,p(.18),g),G<7&&t&&G%2===0)for(let ut=0;ut<6;ut++)$e(i,I,1.157,q+.2,q+.85,p(.26+ut*.045),p(.28+ut*.045),j(T,.5))}}let z=p(.07);for(let I of[O-1,O-2.5])Qn(i,0,I,z-.02,z+.1,.6,t?14:8,j(T,.75),u);i.box(gt,-.2,.2,z,z+.32,.6,1.4,f("#3E4046")),i.box(gt,-.5,.5,z-.02,z+.12,-1.6,-.4,j(T,.7))}}return{body:e,det:i,gls:s,lamp:r,tail:o,lampB:a,bg:[-c+3.75,c-3.75],elec:!F&&!D}}var wa=1.75,od=.54;function ly(n){let t=new Ve,e=v("#4A4644"),i=v("#8a847e"),s=v("#1d1b1a"),r=n?12:6;for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];or(t,...a(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],e),or(t,...a(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],e),or(t,...a(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],e);for(let l of[-wa,0,wa])t.box(gt,...a(1.02,1.22),od-.18,.78,l-.24,l+.24,v("#5d5854")),Xn(t,...a(1.22,1.27),od,l,.13,r,i,s);for(let l of[-wa/2,wa/2])for(let c=0;c<(n?4:2);c++)Qn(t,o*1.14,l,.36+c*.09,.41+c*.09,.13,r,c%2?i:s);Xn(t,...a(1.16,1.3),.86,-2.15,.12,r,v("#33302E")),Xn(t,...a(1.16,1.3),.86,2.15,.12,r,v("#33302E"))}return t.box(gt,-1.04,1.04,.5,.95,-2.3,2.3,s),t}function hy(n){let t=document.createElement("canvas");t.width=1024,t.height=96;let e=t.getContext("2d");e.fillStyle="#F4F1E4",e.fillRect(0,0,1024,96),e.strokeStyle="#B4272D",e.lineWidth=8,e.strokeRect(4,4,1016,88),e.fillStyle="#1B2A52",e.font="700 56px 'IBM Plex Sans',sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(n.toUpperCase(),512,51,960);let i=new ca(t);return i.colorSpace=Li,i.anisotropy=8,i}var Uc=(()=>{let n=(1+Math.sqrt(5))/2;return{v:[[-1,n,0],[1,n,0],[-1,-n,0],[1,-n,0],[0,-1,n],[0,1,n],[0,-1,-n],[0,1,-n],[n,0,-1],[n,0,1],[-n,0,-1],[-n,0,1]].map(e=>{let i=Math.hypot(...e);return e.map(s=>s/i)}),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})();function Wn(n,t,e,i,s,r,o,a){let l=Uc.v.map(c=>{let h=.82+a()*.34;return[t+c[0]*s*h,e+c[1]*r*h,i+c[2]*s*h]});for(let[c,h,p]of Uc.f)n.tri(l[c],l[h],l[p],j(o,.82+(Uc.v[c][1]+Uc.v[h][1]+Uc.v[p][1])/3*.26))}function Zn(n,t,e,i,s,r,o,a,l=0,c=0){for(let p=0;p<5;p++){let f=p/5*6.2832,u=(p+1)/5*6.2832;n.quad([t+Math.cos(u)*r,e,i+Math.sin(u)*r],[t+Math.cos(f)*r,e,i+Math.sin(f)*r],[t+l+Math.cos(f)*o,e+s,i+c+Math.sin(f)*o],[t+l+Math.cos(u)*o,e+s,i+c+Math.sin(u)*o],a)}}var rn=(n,t)=>n[t()*n.length|0];function G0(n,t,e,i,s,r,o,a){let l=j(v(rn(s.lf,o)),.85+o()*.35);if(r){let p=6.5+o()*5,f=(o()-.5)*2.6,u=(o()-.5)*2.6,d=a?6:8,x=o()*6,m=[t+f,e+p,i+u];Zn(n,t,e,i,p,.2,.13,v("#8a7355"),f,u);for(let g=0;g<d;g++){let E=x+g/d*6.2832,F=Math.cos(E),D=Math.sin(E),U=2.6+o()*.9,R=[m[0]+F*U*.55,m[1]+.55,m[2]+D*U*.55],b=[m[0]+F*U,m[1]-.9-o()*.6,m[2]+D*U],T=.42,$=[R[0]-D*T,R[1]-.16,R[2]+F*T],Y=[R[0]+D*T,R[1]-.16,R[2]-F*T],B=j(l,.6);n.tri(m,$,R,l),n.tri(m,R,Y,l),n.tri($,b,R,l),n.tri(R,b,Y,l),n.tri(m,R,$,B),n.tri(m,Y,R,B),n.tri($,R,b,B),n.tri(R,Y,b,B)}return}if(s.pine||s.pop){let p=o();if(p<s.pine){let f=8+o()*9,u=f*.2,d=j(v(s.lf[o()<.5?0:1]),.8+o()*.35),x=a?5:7;Zn(n,t,e,i,f*.25,.25,.2,v("#5a4433"));for(let m=0;m<3;m++){let g=e+f*(.16+m*.25),E=g+f*.36,F=u*(1-m*.26);for(let D=0;D<x;D++){let U=D/x*6.2832,R=(D+1)/x*6.2832;n.tri([t+Math.cos(R)*F,g,i+Math.sin(R)*F],[t+Math.cos(U)*F,g,i+Math.sin(U)*F],[t,E,i],j(d,1+m*.1))}}return}if(p<s.pine+s.pop){let f=10+o()*7;Zn(n,t,e,i,f*.4,.2,.14,v("#8d8573")),Wn(n,t,e+f*.55,i,f*.1,f*.46,j(v(s.lf[s.lf.length-1]),.9+o()*.25),o);return}}let c=.75+o()*.75,h=2.2*c;Zn(n,t,e,i,h+.6,.22*c,.15*c,v("#6b5138")),Wn(n,t,e+h+1.5*c,i,2.3*c,1.9*c,l,o),a||Wn(n,t+(o()-.5)*2.2*c,e+h+2.5*c,i+(o()-.5)*2.2*c,1.5*c,1.3*c,j(l,1.12),o)}var fy=(n,t,e,i,s,r)=>Wn(n,t,e+.35,i,.9+r()*.8,.7+r()*.4,j(v(rn(s.lf,r)),.9),r),j0=["#efe6d2","#e8d3b4","#d9e2e0","#e9c9b4","#f2efe6","#cfd9c4","#e6dcc0"],uy=["#a6492f","#8f3f2c","#b55a38","#7d7468","#9a4a35"],dy=["#d8d2c6","#c9cfd6","#e2d5c0","#b9c2cc","#dcc9b6","#cfc7bd","#a9b4c0"];function Xi(n,t,e,i,s,r,o,a,l){let c=[l,.8*l,.5*l],h=(p,f)=>ee(t,e,p,f);i>0?n.quad(h(s,a),h(s,o),h(r,o),h(r,a),c):n.quad(h(s,o),h(s,a),h(r,a),h(r,o),c)}function py(n,t,e,i){let s=5+i()*3.5,r=6+i()*4,o=3+i()*.8,a=i()<.3,l=a?o*1.9:o,c=v(rn(j0,i));n.box(e,-s/2,s/2,-1.5,l,-r/2,r/2,c),i()<.7?n.gable(e,-s/2-.5,s/2+.5,l,1.5+i()*.9,-r/2-.5,r/2+.5,v(rn(uy,i)),c):(n.box(e,-s/2-.2,s/2+.2,l,l+.35,-r/2-.2,r/2+.2,j(c,.86)),n.box(e,-s/2+.4,-s/2+1.7,l+.35,l+1.5,-.7,.7,v("#23272d")));for(let h=0;h<(a?2:1);h++)for(let p of[1,-1])for(let f of[-r*.27,r*.2])i()<.72&&Xi(t,e,p*(s/2+.03),p,h*o*.95+1,h*o*.95+2.1,f,f+1.1,1)}function my(n,t,e,i){let s=11+i()*9,r=13+i()*13,o=3+(i()*i()*18|0),a=o*3.1,l=v(rn(dy,i));n.box(e,-s/2,s/2,-2,a,-r/2,r/2,l,j(l,.8)),n.box(e,-s/2-.25,s/2+.25,a,a+.7,-r/2-.25,r/2+.25,j(l,.88)),n.box(e,-1.8,1.8,a+.7,a+3,-2,2,j(l,.92)),i()<.4&&n.box(e,-s/2-.4,s/2+.4,0,3,-r/2-.4,r/2+.4,v(rn(["#b5553a","#2f6f8f","#8a6a2f","#5d7a45"],i)));let c=Math.max(3,r/3.4|0),h=Math.max(2,s/3.6|0),p=()=>i()<.62?1:.22;for(let f=0;f<o;f++){let u=f*3.1+1;for(let d of[1,-1])for(let x=0;x<c;x++)if(i()<.78){let m=-r/2+(x+.22)*r/c;Xi(t,e,d*(s/2+.04),d,u,u+1.35,m,m+r/c*.56,p())}for(let d=0;d<h;d++)if(i()<.75){let x=-s/2+(d+.22)*s/h,m=x+s/h*.56,g=p(),E=[g,.8*g,.5*g],F=r/2+.04;t.quad(ee(e,x,u,F),ee(e,m,u,F),ee(e,m,u+1.35,F),ee(e,x,u+1.35,F),E),t.quad(ee(e,m,u,-F),ee(e,x,u,-F),ee(e,x,u+1.35,-F),ee(e,m,u+1.35,-F),E)}}}var qi=(n,t,e,i,s,r,o,a,l)=>{for(let c=0;c<a;c++){let h=c/a*6.2832,p=(c+1)/a*6.2832;n.tri(ee(t,e+Math.cos(p)*s,r,i+Math.sin(p)*s),ee(t,e+Math.cos(h)*s,r,i+Math.sin(h)*s),ee(t,e,o,i),l)}},gy=(n,t,e,i,s,r)=>{let o=(x,m,g)=>[t.x+t.rx*x-t.rz*g,t.y+m,t.z+t.rz*x+t.rx*g],a=o(-e,-1,s),l=o(e,-1,s),c=o(e,i,s),h=o(-e,i,s),p=o(-e,-1,-s),f=o(e,-1,-s),u=o(e,i,-s),d=o(-e,i,-s);n.quad(a,l,c,h,r),n.quad(f,p,d,u,r),n.quad(l,f,u,c,r),n.quad(p,a,h,d,r),n.up(h,c,u,d,j(r,1.1))},xy=new Set(["mangrove","flamingo","salt"]),ks=(n,t,e,i)=>{let s=ee(n,t,e,i);return{...n,x:s[0],y:s[1],z:s[2]}},bs={strawrow(n,t,e){for(let i=0;i<5;i++){let s=i*1.7-3.4;n.box(t,s-.45,s+.45,-.5,.22,-12,12,v("#7a4e34"));for(let r=-11.5;r<12;r+=1.15){n.box(t,s-.34,s+.34,.2,.58,r-.4,r+.4,j(v("#3f8a3a"),.85+e()*.3));for(let o=0;o<2;o++){let a=e()<.5?-.4:.4,l=r+(e()-.5)*.7;n.box(t,s+a-.09,s+a+.09,.28,.5,l-.09,l+.09,v("#e02b3a"))}}}es(n,ks(t,.85*(e()<.5?1:-1),0,(e()-.5)*18),e)},poly(n,t,e){for(let i=0;i<3;i++){let s=i*6.4-6.4;for(let r=0;r<8;r++){let o=r/8*Math.PI,a=(r+1)/8*Math.PI,l=s-Math.cos(o)*3.1,c=s-Math.cos(a)*3.1,h=.8+Math.sin(o)*2.7,p=.8+Math.sin(a)*2.7,f=j(v("#eef4f4"),r%2?.94:1);n.quad(ee(t,l,h,11),ee(t,c,p,11),ee(t,c,p,-11),ee(t,l,h,-11),f);for(let u of[11,-11]){let d=ee(t,s,.6,u),x=ee(t,l,h,u),m=ee(t,c,p,u);u>0?n.tri(d,m,x,j(f,.88)):n.tri(d,x,m,j(f,.88))}}n.box(t,s-3.1,s+3.1,-.6,.8,-11,11,v("#dfe8e8"))}},stall(n,t,e){n.box(t,-2.6,2.6,-.4,1,-.8,.8,v("#a8764a"));for(let i of[-2.5,2.5])for(let s of[-1.4,1.4])n.box(t,i-.06,i+.06,-.4,2.6,s-.06,s+.06,v("#6a4a2e"));for(let i=0;i<6;i++)n.box(t,i-3,i-2,2.6,2.75,-1.7,1.7,v(i%2?"#f6f2ea":"#e02b3a"));for(let i=0;i<12;i++){let s=-2.3+i*.42;n.box(t,s-.15,s+.15,1,1.24,-.4,.4,v("#e02b3a"))}es(n,ks(t,0,0,-1.3),e),es(n,ks(t,1.2,0,1.6),e)},flowers(n,t,e){let i=["#b85ac8","#f4c63a","#f6f2f8","#e86aa0"],s=i[e()*4|0];for(let r=0;r<46;r++){let o=e()*6.28,a=Math.sqrt(e())*11,l=Math.cos(o)*a,c=Math.sin(o)*a,h=.2+e()*.3;n.box(t,l-h,l+h,-.5,.18+e()*.2,c-h,c+h,v(e()<.7?s:i[e()*4|0]))}},wada(n,t,e){let i=v("#6e675a"),s=v("#8a5a34");n.box(t,-5,5,-1,6,-15,15,i),n.box(t,-4.6,4.6,6,10,-13,13,s);for(let r=0;r<9;r++){let o=r*2.8-11.2;for(let a of[-4.65,4.65])n.box(t,a-.06,a+.06,6.9,9.2,o-.8,o+.8,v("#2e2018"))}n.gable(t,-6,6,10,3,-14.5,14.5,v("#a3482c"),s);for(let r of[-5.05,5.05])n.box(t,r-.06,r+.06,-1,4,-1.9,1.9,v("#241a12")),n.box(t,r-.06,r+.06,4,5,-1.1,1.1,v("#241a12"));for(let r of[-15,15])Zn(n,...ee(t,5,-1,r),9.5,2.6,2.1,i);n.box(t,-.08,.08,13,20,-.08,.08,v("#4a3a2a")),n.box(t,-.03,.03,17.6,19.8,.08,3.4,v("#f26a1b"))},buruj(n,t,e){let i=v("#6e675a");Zn(n,...ee(t,0,-2,0),10,5,4.1,i),n.box(t,-2.8,2.8,7.8,8.05,-2.8,2.8,j(i,1.1));for(let s=0;s<10;s++){let r=s*.6283;n.box(ks(t,Math.cos(r)*3.8,0,Math.sin(r)*3.8),-.55,.55,7.7,9.2,-.55,.55,j(i,.9+e()*.2))}n.box(t,-1.7,1.7,-2,5,-18,-4,j(i,.95)),n.box(t,-1.7,1.7,-2,5,4,18,j(i,.95));for(let s=-17;s<18;s+=2)Math.abs(s)>4&&n.box(t,-1.7,-1.1,5,6.1,s-.6,s+.6,i);n.box(t,-.35,.35,8.3,8.95,-.5,4.6,v("#24262a")),n.box(t,-.07,.07,8,15,-.07,.07,v("#4a3a2a")),n.box(t,-.03,.03,12.7,14.8,.07,2.9,v("#f26a1b"))},chhatri(n,t,e){let i=v("#e0bc92");n.box(t,-3,3,-1,.8,-3,3,j(i,.9));for(let r=0;r<8;r++){let o=r*.785,a=Math.cos(o)*2.3,l=Math.sin(o)*2.3;n.box(t,a-.16,a+.16,.8,4,l-.16,l+.16,i)}n.box(t,-2.9,2.9,4,4.4,-2.9,2.9,j(i,1.06));let s=ee(t,0,4.5,0);Wn(n,...s,2.3,2.1,v("#f2e2c6"),()=>.5),n.box(t,-.07,.07,6.4,7.6,-.07,.07,v("#d8a52e"))},palace(n,t,e){let i=v(rn(["#e6a883","#f2e6d0","#e6c49a"],e)),s=j(i,.72);n.box(t,-8,8,-2,9,-30,30,i),n.box(t,-6,6,9,15,-21,21,j(i,1.05)),n.box(t,-4,4,15,20,-9,9,i);for(let[r,o,a,l]of[[8.04,1,14,4],[6.04,10,10,13],[-8.04,1,14,4],[-6.04,10,10,13]])for(let c=0;c<a;c++){let h=(c-(a-1)/2)*4.1;n.box(t,r-.06,r+.06,o,l,h-1.05,h+1.05,s),n.box(t,r-.06,r+.06,l,l+.7,h-.6,h+.6,s)}for(let[r,o,a,l]of[[-7,9,-29,2],[7,9,-29,2],[-7,9,29,2],[7,9,29,2],[5,15,-20,1.7],[5,15,20,1.7],[-5,15,-20,1.7],[-5,15,20,1.7],[0,20,0,3.4]]){for(let h of[-.7,.7])for(let p of[-.7,.7])n.box(t,r+l*h-.2,r+l*h+.2,o,o+2.6,a+l*p-.2,a+l*p+.2,i);n.box(t,r-l,r+l,o+2.6,o+3,a-l,a+l,j(i,1.08));let c=ee(t,r,o+3.1,a);Wn(n,...c,l*.95,l*.9,v("#f6ead4"),()=>.5),n.box(t,r-.07,r+.07,o+3+l*.8,o+4.2+l*.9,a-.07,a+.07,v("#d8a52e"))}},lakepalace(n,t,e){n.box(t,-14,14,-4,1.4,-36,36,v("#d8c6a8")),bs.palace(n,ks(t,0,3,0),()=>.5);for(let i=0;i<10;i++){let s=i*7-31.5,r=ee(t,i%2?11:-11,1.4,s);Zn(n,...r,2.4,.25,.2,v("#6b5138")),Wn(n,r[0],r[1]+3.4,r[2],1.7,1.6,v("#4f8a44"),e)}},bamboo(n,t,e){for(let i=0;i<16;i++){let s=e()*6.28,r=6+e()*5,o=.5+e()*1.6,a=j(v(e()<.5?"#8fa84a":"#6e8e3a"),.85+e()*.3),l=Math.cos(s)*.7,c=Math.sin(s)*.7,h=l+Math.cos(s)*o,p=c+Math.sin(s)*o,f=.09,u=ee(t,l-f,-.5,c),d=ee(t,l+f,-.5,c),x=ee(t,h+f,r,p),m=ee(t,h-f,r,p);n.quad(u,d,x,m,a),n.quad(d,u,m,x,a);let g=ee(t,h,r*.86,p);Wn(n,...g,.95,.8,j(a,.9),e)}},chital(n,t,e){for(let i=0;i<6;i++){let s=ks(t,(e()-.5)*13,0,(e()-.5)*13);s.y+=.02;let r=v("#b5703a");n.box(s,-.22,.22,.75,1.2,-.6,.6,r);for(let o of[-.15,.15])for(let a of[-.5,.5])n.box(s,o-.05,o+.05,-.3,.78,a-.05,a+.05,j(r,.8));n.box(s,-.1,.1,1.05,1.75,.5,.72,r),n.box(s,-.11,.11,1.65,1.9,.6,1.05,r);for(let o of[-.4,-.1,.2])n.box(s,-.235,.235,.98,1.06,o,o+.08,v("#f6ecdc"));if(e()<.5)for(let o of[-.1,.1])n.box(s,o*2-.02,o*2+.02,1.9,2.6,.55,.6,v("#6a4a2e")),n.box(s,o*3-.02,o*3+.02,2.25,2.6,.6,.8,v("#6a4a2e"))}},tigers(n,t,e){let i=v("#e8862a"),s=v("#221a14"),r=v("#f8eedc");n.box(t,-.3,.3,.6,1.2,-1,1,i),n.box(t,-.26,.26,.52,.62,-.9,.9,r);for(let o of[-.2,.2])for(let a of[-.8,.8])n.box(t,o-.1,o+.1,-.3,.65,a-.12,a+.12,i);for(let o=0;o<7;o++)n.box(t,-.315,.315,.72,1.215,-.85+o*.28,-.77+o*.28,s);n.box(t,-.27,.27,.85,1.38,1,1.5,i),n.box(t,-.16,.16,.87,1.07,1.5,1.66,r);for(let o of[-.2,.2])n.box(t,o-.07,o+.07,1.36,1.5,1.1,1.2,s);n.box(t,-.05,.05,1,1.1,-1.8,-1,i),n.box(t,-.05,.05,1.05,1.5,-1.9,-1.78,s)},safari(n,t,e){let i=v("#5a7040"),s=v("#1e2022");n.box(t,-.85,.85,.5,1.15,-2.1,2.1,i),n.box(t,-.8,.8,1.15,1.25,.9,2.05,j(i,1.1)),n.box(t,-.8,.8,1.15,1.7,.8,.86,v("#9ab0b8"));for(let r of[-.8,.8])for(let o of[-1.3,1.35])n.box(t,r-.14,r+.14,0,.75,o-.37,o+.37,s);for(let r=0;r<3;r++)for(let o of[-.4,.4]){let a=.2-r*.85,l=1+r*.18;n.box(t,o-.22,o+.22,l,l+.65,a-.16,a+.16,v(rn(["#c8b48a","#8a9a6a","#d8d0c0","#b8684a"],e))),n.box(t,o-.12,o+.12,l+.67,l+.95,a-.12,a+.12,v("#8a5a3a"))}},fboat(n,t,e){let i=v(rn(["#2f6ea8","#c0392b","#2e8c5a","#e0a63a"],e)),s=v("#f4e9cf"),r=(l,c,h)=>ee(t,l,c,h),o=[[.1,.5,-4.6],[1.05,.1,-2],[1.1,0,1.6],[.5,.2,3.4]],a=[1.5,1.15,1.1,1.25];for(let l of[1,-1])for(let c=0;c<3;c++){let h=r(l*o[c][0],a[c],o[c][2]),p=r(l*o[c+1][0],a[c+1],o[c+1][2]),f=r(l*o[c+1][0]*.45,o[c+1][1],o[c+1][2]),u=r(l*o[c][0]*.45,o[c][1],o[c][2]);n.quad(h,p,f,u,i),n.quad(u,f,p,h,i)}n.up(r(-.9,.85,-2),r(.9,.85,-2),r(.9,.85,2.4),r(-.9,.85,2.4),s),n.box(t,-.5,.5,.2,1.2,3.1,3.5,i),n.box(t,-.06,.06,.6,4.4,-.2,-.08,v("#6a4a2e")),n.box(t,.06,1.2,3.6,4.3,-.17,-.12,v("#ef6c2a"))},trawler(n,t,e){let i=v(rn(["#2f6ea8","#b8433a","#2e8c5a"],e));n.box(t,-2.1,2.1,-1,1.3,-6,6,i),n.gable(t,-2.1,2.1,1.3,.7,-7.6,-6,i,i),n.box(t,-2.2,2.2,1.3,1.6,-6.2,6.1,v("#f4c63a")),n.box(t,-1.4,1.4,1.6,4.1,1.6,4.8,v("#f2efe6")),n.box(t,-1.45,1.45,2.8,3.5,1.5,4.9,v("#2b3a48")),n.box(t,-1.7,1.7,4.1,4.35,1.2,5.2,i),n.box(t,-.1,.1,1.6,8.5,-1.2,-1,v("#6a4a2e")),n.box(t,.1,1.9,7.4,8.4,-1.15,-1.07,v("#ef6c2a"))},seafort(n,t,e){let i=v("#6e6658"),s=16;for(let r=0;r<s;r++){let o=r/s*6.2832,a=(r+1)/s*6.2832,l=Math.cos(o)*62,c=Math.sin(o)*38,h=Math.cos(a)*62,p=Math.sin(a)*38,f=11,u=j(i,.88+e()*.2);n.quad(ee(t,h,-4,p),ee(t,l,-4,c),ee(t,l,f,c),ee(t,h,f,p),u),n.quad(ee(t,l,-4,c),ee(t,h,-4,p),ee(t,h,f,p),ee(t,l,f,c),j(u,.8)),Zn(n,...ee(t,l,-4,c),17,5.4,4.8,j(i,.95)),n.up(ee(t,0,9,0),ee(t,l,9,c),ee(t,h,9,p),ee(t,0,9,0),v("#8e9a58"))}n.box(t,-9,4,9,15,-6,5,v("#8a8070"));for(let r=0;r<7;r++){let o=ee(t,(e()-.5)*70,9,(e()-.5)*38);Zn(n,...o,5,.3,.2,v("#6b5138")),Wn(n,o[0],o[1]+6,o[2],2.6,2.2,v("#3f7d3a"),e)}n.box(t,-.2,.2,9,30,-.2,.2,v("#4a4038")),n.box(t,.2,7,24.6,29.6,-.06,.06,v("#ff7a1a"))},mangorow(n,t,e){for(let i=0;i<2;i++)for(let s=0;s<4;s++){let r=ee(t,i*8.5-4+e(),-.3,s*8-12+e()),o=j(v("#34703a"),.85+e()*.3);Zn(n,...r,2.4,.34,.24,v("#5f4a36")),Wn(n,r[0],r[1]+4,r[2],3.1,2.4,o,e);for(let a=0;a<9;a++){let l=e()*6.28,c=r[1]+2.4+e()*2.2,h=2.75,p=v(e()<.7?"#f6b52c":"#e8842a"),f=r[0]+Math.cos(l)*h,u=r[2]+Math.sin(l)*h;n.box({x:f,y:c,z:u,rx:1,rz:0},-.17,.17,0,.42,-.17,.17,p)}}},crates(n,t,e){for(let i=0;i<9;i++){let s=i%3*1.25-1.8,r=i<6?0:.62,o=(i<6?i/3|0:.5)*1-.5;n.box(t,s,s+1.1,r,r+.55,o,o+.85,v("#b98a52")),n.box(t,s+.08,s+1.02,r+.5,r+.63,o+.08,o+.77,v("#f6b52c"))}},deepmala(n,t,e){let i=v("#57524e");n.box(t,-2.4,2.4,-1,1.2,-2.4,2.4,j(i,1.2)),Zn(n,...ee(t,0,1.2,0),12,1.5,.7,i);for(let s=0;s<6;s++)for(let r=0;r<8;r++){let o=r*.785,a=1.75-s*.14,l=Math.cos(o)*a,c=Math.sin(o)*a;n.box(t,l-.16,l+.16,2.6+s*1.75,2.85+s*1.75,c-.16,c+.16,v("#c9a45a"))}n.box(t,-.9,.9,13.2,13.7,-.9,.9,j(i,1.2))},ghats(n,t,e){let i=v("#b5aca0");for(let s=0;s<8;s++)n.box(t,-9+s*1.15,9,-5,-2.6+s*.42,-19,19,j(i,.8+s*.035));for(let s of[-15,15])n.box(t,-3,1,.4,4.4,s-2,s+2,v("#e9dcc0")),qi(n,t,-1,s,2.5,4.4,9.4,8,v("#e88a3c"));for(let s=0;s<14;s++){let r=e()*7|0,o=-8.4+r*1.15,a=-2.6+r*.42,l=(e()-.5)*32;n.box(t,o-.18,o+.18,a,a+1.3,l-.22,l+.22,v(rn(["#c8322e","#f2a81e","#f4f0e6","#2e7aae","#7a3a8a"],e))),n.box(t,o-.12,o+.12,a+1.32,a+1.6,l-.12,l+.12,v("#8a5a3a"))}for(let s of[-8,0,8])n.box(t,-9.6,-9.5,-3,3.2,s,s+.1,v("#6a4a2e")),n.box(t,-9.57,-9.53,2.3,3.2,s+.1,s+1.7,v("#f26a1b"))},cave(n,t,e){let i=v("#6a6656"),s=v("#1d1a15"),r=v("#a39a7e"),o=46,a=24;n.box(t,-16,10,-12,a,-o,o,i,v("#8e8a56")),n.box(t,-16,11.5,7.5,9,-o-2,o+2,j(i,.8)),n.box(t,-18,7,a,a+9,-o*.7,o*.8,j(i,1.1),v("#8e944e"));for(let l=0;l<5;l++){let c=(l-2)*17,h=l===2,p=h?7.4:5.4,f=h?13:6.6;if(n.box(t,10,10.1,0,f,c-p,c+p,s),h)for(let u=0;u<6;u++){let d=p*(1-u*u/30);n.box(t,10,10.14,f+u*.8,f+u*.8+.8,c-d*.8,c+d*.8,s)}for(let u=0;u<5;u++){let d=c-p+.6+u*(p*2-1.2)/4;n.box(t,10.1,11.6,0,f,d-.55,d+.55,r),n.box(t,10.1,11.9,f-.9,f,d-.95,d+.95,j(r,.9))}n.box(t,10,12.2,f,f+1,c-p-.8,c+p+.8,j(r,.95)),n.box(t,10,13.4,-1.5,0,c-p-1,c+p+1,j(r,.8))}},mangrove(n,t,e){let i=j(v(rn(["#3f6e42","#4d7c48","#356238"],e)),.85+e()*.3),s=-.35;for(let r=0;r<5;r++){let o=r*1.257,a=Math.cos(o),l=Math.sin(o),c=ee(t,a*1.1,s-.3,l*1.1),h=ee(t,a*.2,1,l*.2);n.tri(c,[h[0]+.1,h[1],h[2]],[h[0]-.1,h[1],h[2]],v("#5d4a36")),n.tri(c,[h[0]-.1,h[1],h[2]],[h[0]+.1,h[1],h[2]],v("#5d4a36"))}Wn(n,t.x,t.y+1.7,t.z,1.9+e(),1.2+e()*.5,i,e)},salt(n,t,e){for(let i=0;i<5;i++)qi(n,t,i%2*3.4-1.7,i*2.6-5,1.5+e()*.5,-.2,1.5+e()*.5,8,j(v("#f2f4f3"),.92+e()*.08));n.box(t,-5,5,-.6,.05,-8,-7.6,v("#8d7d64")),n.box(t,-5,5,-.6,.05,7.6,8,v("#8d7d64"))},flamingo(n,t,e){for(let i=0;i<9;i++){let s=(e()-.5)*11,r=(e()-.5)*11,o=j(v("#f3a1b0"),.9+e()*.15),a=e()<.5,l=v("#d9657c");n.box(t,s-.03,s+.03,-.4,.7,r-.06,r,l),n.box(t,s-.03,s+.03,-.4,.7,r+.1,r+.16,l),n.box(t,s-.16,s+.16,.65,1,r-.3,r+.32,o),n.box(t,s-.04,s+.04,a?.15:.95,a?.95:1.5,r-.42,r-.34,o),n.box(t,s-.05,s+.05,a?.1:1.42,a?.2:1.54,r-.6,r-.34,o)}},pylon(n,t,e){let i=v("#8b949c");for(let s of[-2.4,2.4])for(let r of[-2.4,2.4])for(let a=0;a<7;a++){let l=1-a/7*.86;n.box(t,s*l-.11,s*l+.11,a*4.2-1,a*4.2+3.5,r*l-.11,r*l+.11,i)}for(let s=1;s<7;s++){let r=2.4*(1-s/7*.86);for(let o of[-r,r])n.box(t,-r,r,s*4.2-.1,s*4.2+.1,o-.05,o+.05,i);for(let o of[-r,r])n.box(t,o-.05,o+.05,s*4.2-.1,s*4.2+.1,-r,r,i)}for(let s of[20,24,28])n.box(t,-5+(s-20)*.2,5-(s-20)*.2,s,s+.25,-.2,.2,i)},buffalo(n,t,e){bs.cow(n,t,e,"#33302f")},paddy(n,t,e){for(let i=0;i<4;i++){let s=.05+i*.35,r=i*4.6-9,o=j(v("#7ccc54"),.9+e()*.2);n.box(t,r,r+4.4,s-2,s,-9,9,o),n.box(t,r-.25,r+.1,s-2,s+.2,-9,9,v("#5c7a3a"));for(let a=0;a<16;a++){let l=r+.5+e()*3.6,c=(e()-.5)*17;n.box(t,l-.1,l+.1,s,s+.45,c-.5,c+.5,j(o,1.12))}}},fort(n,t,e){let i=v("#5f5a50"),s=26+e()*16,r=44,o=34,a=v("#8f8a58"),l=v("#6b6656"),c=(d,x,m)=>[[-d,m,-x*.5],[-d*.5,m,-x],[d*.5,m,-x],[d,m,-x*.5],[d,m,x*.5],[d*.5,m,x],[-d*.5,m,x],[-d,m,x*.5]].map(g=>ee(t,...g)),h=c(r*2.3,o*2.6,-14).map(d=>t.gy?[d[0],t.gy(d)-3,d[2]]:d),p=c(r*1.2,o*1.2,s*.62),f=c(r,o,s);for(let d=0;d<8;d++){let x=(d+1)%8;n.quad(h[x],h[d],p[d],p[x],j(a,.9+e()*.14)),n.quad(p[x],p[d],f[d],f[x],j(l,.86+e()*.2))}for(let d=1;d<7;d++)n.up(f[0],f[d],f[d+1],f[0],j(a,1.06));for(let d=0;d<8;d++){let x=(d+1)%8,m=f[d],g=f[x],E=Math.max(2,Math.round(Math.hypot(g[0]-m[0],g[2]-m[2])/3));for(let F=0;F<E;F++){let D=(F+.5)/E,U=Lt(m[0],g[0],D),R=Lt(m[2],g[2],D),b={x:U,y:m[1],z:R,rx:(g[0]-m[0])/Math.hypot(g[0]-m[0],g[2]-m[2]),rz:(g[2]-m[2])/Math.hypot(g[0]-m[0],g[2]-m[2]),c:t.c},T=Math.hypot(g[0]-m[0],g[2]-m[2])/E/2;gy(n,b,T,3.4+F%2*.9,.7,j(i,.9+e()*.2))}Zn(n,m[0],m[1]-3,m[2],9,3.4,2.9,j(i,.95))}n.box(t,-.15,.15,s,s+13,-.15,.15,v("#4a4038"));let u=v("#ff7a1a");for(let d of[0,.05])n.quad(ee(t,.1,s+12.8,d),ee(t,.1,s+8.4,d),ee(t,5.4,s+9,d),ee(t,5.4,s+12.2,d),u,[0,1,0]);n.quad(ee(t,5.4,s+12.2,0),ee(t,5.4,s+9,0),ee(t,.1,s+8.4,0),ee(t,.1,s+12.8,0),u,[0,1,0]),n.box(t,8,14,s,s+4,-3,3,v("#8a8070")),n.gable(t,7.6,14.4,s+4,2,-3.4,3.4,v("#7a4a34"),v("#8a8070"))},sheep(n,t,e){for(let s=0;s<14;s++){let r=(e()-.5)*9,o=(e()-.5)*12,a=e()<.2?v("#4a4038"):j(v("#ece4d4"),.88+e()*.14);n.box(t,r-.2,r+.2,.3,.8,o-.45,o+.4,a),n.box(t,r-.1,r+.1,.55,.95,o-.7,o-.45,j(a,.8));for(let l of[-.13,.13])for(let c of[-.32,.28])n.box(t,r+l-.04,r+l+.04,-.1,.32,o+c-.04,o+c+.04,j(a,.6))}let i=5.6;n.box(t,i-.22,i+.22,0,1.4,-.15,.15,v("#f2ede0")),n.box(t,i-.12,i+.12,1.42,1.66,-.12,.12,v("#8a5a3a")),n.box(t,i-.2,i+.2,1.62,1.84,-.2,.2,v("#c8322e")),n.box(t,i+.36,i+.41,0,1.9,-.02,.03,v("#6a5138"))},cane(n,t,e){let i=5+e()*3,s=8+e()*5,r=2.5+e()*.7;n.box(t,-i,i,-1.2,r*.55,-s,s,j(v("#5f8f36"),.8));for(let o=-i;o<=i;o+=.95)for(let a=-s;a<=s;a+=1.25){let l=o+(e()-.5)*.5,c=a+(e()-.5)*.6,h=r+e()*.8,p=e()*3.14,f=Math.cos(p)*.55,u=Math.sin(p)*.55,d=j(v("#7cb046"),.78+e()*.4),x=ee(t,l,h,c),m=ee(t,l+f,r*.5,c+u),g=ee(t,l-f,r*.5,c-u);n.tri(m,x,g,d,[0,1,0]),n.tri(g,x,m,d,[0,1,0]),e()<.22&&n.box(t,l-.07,l+.07,h-.1,h+.7,c-.07,c+.07,v("#e2d8c2"))}},mill(n,t,e){let i=v("#c4c9cc");n.box(t,-10,10,-1,9,-26,10,i);for(let s=0;s<3;s++)n.gable(t,-10.5,10.5,9,3.4,-26+s*12,-14.4+s*12,v("#7a8894"),i);n.box(t,-6,6,-1,14,10,20,j(i,.9)),Zn(n,...ee(t,0,-1,26),44,2.1,1.3,v("#b0654a")),Zn(n,...ee(t,0,36,26),3,1.62,1.5,v("#f0ece2"));for(let s=0;s<5;s++)Wn(n,...ee(t,2+s*4,46+s*3.2,26+s*2),2.2+s*1.1,1.6+s*.7,v("#e2e4e4"),e);for(let s=0;s<3;s++)n.box(t,13,16,.6,2.8,-20+s*8,-14.6+s*8,v("#7a9a48")),n.box(t,13.2,15.8,-.2,.6,-20+s*8,-14.6+s*8,v("#3a3f45"))},banana(n,t,e){for(let i=0;i<7;i++){let s=i%3*2.6-2.6+e(),r=(i/3|0)*2.8-2.8+e(),o=1.7+e()*.9,a=ee(t,s,o,r);Zn(n,...ee(t,s,-.2,r),o,.17,.13,v("#86935a"));for(let l=0;l<6;l++){let c=l*1.05+e(),h=Math.cos(c),p=Math.sin(c),f=j(v("#62a84a"),.85+e()*.3),u=[a[0]+h*1.1,a[1]+.9,a[2]+p*1.1],d=[a[0]+h*2.1,a[1]+.1,a[2]+p*2.1],x=[u[0]-p*.35,u[1],u[2]+h*.35],m=[u[0]+p*.35,u[1],u[2]-h*.35];for(let g of[[a,x,m],[a,m,x],[x,d,m],[m,d,x]])n.tri(...g,f,[0,1,0])}}},bullock(n,t,e){for(let s of[-.75,.75]){let r=ee(t,s,0,-2.6);bs.cow(n,{...t,x:r[0],y:r[1],z:r[2]},e,"#ece6da")}let i=v("#8a6238");n.box(t,-.9,.9,.95,1.1,-.6,2.2,i),n.box(t,-.95,-.88,1.1,1.7,-.6,2.2,i),n.box(t,.88,.95,1.1,1.7,-.6,2.2,i),n.box(t,-.06,.06,.95,1.06,-3,-.5,i),n.box(t,-.85,.85,1.1,2.2,-.4,2.1,v("#9ab45a"));for(let s of[-1.05,1.05])for(let r=0;r<8;r++){let o=r*.785,a=ee(t,s,.8+Math.sin(o)*.75,.8+Math.cos(o)*.75),l=ee(t,s,.8+Math.sin(o+.785)*.75,.8+Math.cos(o+.785)*.75),c=ee(t,s,.8,.8);n.tri(a,l,c,i),n.tri(l,a,c,i)}},vine(n,t,e){let s=8+e()*5;for(let r=0;r<4;r++){let o=r*2.7-4;for(let a=-s;a<=s;a+=3.2)n.box(t,o-.06,o+.06,-.4,1.9,a-.06,a+.06,v("#8a7458"));for(let a=-s;a<s;a+=1.5){let l=1.72+e()*.2,c=j(v("#5d9440"),.82+e()*.36);n.box(t,o-.85,o+.85,l-.25-e()*.35,l+.16,a,a+1.56,c,j(c,1.1)),e()<.6&&n.box(t,o+(e()-.5)*.9-.1,o+(e()-.5)*.2+.22,1.05,1.45,a+.5,a+.75,v("#5d3268"))}}},onionshed(n,t,e){let i=v("#7a5c3c");n.box(t,-1.1,1.1,.5,2.1,-6,6,v("#cf7f72"));for(let s=-6;s<=6;s+=.6)for(let r of[-1.16,1.16])n.box(t,r-.05,r+.05,s%1.8<.05?-.4:.45,2.4,s-.06,s+.06,i);n.gable(t,-1.9,1.9,2.4,.8,-6.5,6.5,v("#a2a9ae"),i)},onionrow(n,t,e){for(let i=-5;i<=5;i+=1)for(let s=-7;s<=7;s+=1.15){if(e()<.15)continue;let r=j(v("#6f9c52"),.85+e()*.35),o=ee(t,i,.48+e()*.15,s),a=ee(t,i,-.1,s-.3),l=ee(t,i,-.1,s+.3);n.tri(o,a,l,r,[0,1,0]),n.tri(o,l,a,r,[0,1,0])}},laterite(n,t,e){let i=v("#a8522e"),s=9+e()*8;for(let r=-s;r<s;r+=1.2)n.box(t,-.28,.28,-.8,1+e()*.16,r,r+1.14,j(i,.84+e()*.3))},cotton(n,t,e){for(let i=-6;i<=6;i+=1.7)for(let s=-9;s<=9;s+=1.35){let r=j(v("#6c8a40"),.8+e()*.4),o=i+(e()-.5)*.3,a=s+(e()-.5)*.3,l=.62,c=.95+e()*.3;for(let h=0;h<4;h++){let p=h*1.571+.5,f=p+1.571;n.tri(ee(t,o+Math.cos(f)*l,.1,a+Math.sin(f)*l),ee(t,o+Math.cos(p)*l,.1,a+Math.sin(p)*l),ee(t,o,c,a),j(r,.85+h*.08))}for(let h=0;h<3;h++){let p=e()*6.28,f=.4+e()*.45,u=.4*(1-f*.4),d=.13,x=o+Math.cos(p)*u,m=a+Math.sin(p)*u,g=[1,1,.97];n.tri(ee(t,x-d,f,m+d),ee(t,x+d,f,m+d),ee(t,x,f+.26,m),g,[0,1,0]),n.tri(ee(t,x+d,f,m-d),ee(t,x-d,f,m-d),ee(t,x,f+.26,m),g,[0,1,0]),n.tri(ee(t,x+d,f,m+d),ee(t,x+d,f,m-d),ee(t,x,f+.26,m),g,[0,1,0]),n.tri(ee(t,x-d,f,m-d),ee(t,x-d,f,m+d),ee(t,x,f+.26,m),g,[0,1,0])}}},factory(n,t,e){let i=v(rn(["#8fa9bd","#c5c9c6","#b88a70","#9fb0a2"],e)),s=16+e()*16,r=10+e()*5;n.box(t,-r,r,-2,6.4,-s,s,i,j(i,.85));let o=Math.round(s/4),a=2*s/o;for(let l=0;l<o;l++){let c=-s+l*a,h=ee(t,-r,6.4,c),p=ee(t,r,6.4,c),f=ee(t,r,9.2,c),u=ee(t,-r,9.2,c),d=ee(t,-r,6.4,c+a),x=ee(t,r,6.4,c+a),m=v("#9cc4d8"),g=j(v("#d5dadd"),.95);n.quad(p,h,u,f,m),n.up(u,f,x,d,g),n.tri(h,d,u,i),n.tri(x,p,f,i)}for(let l of[-r-.04,r+.04])n.box(t,l-.03,l+.03,3.6,4.9,-s+1.5,s-1.5,v("#33506a")),n.box(t,l-.05,l+.05,0,3,-2.2,2.2,v("#4c535b"));e()<.5&&Zn(n,...ee(t,r-2,6,s-4),11,.6,.5,v("#c9ced2"))},wtank(n,t,e){let i=v("#d9dddd");for(let s of[-2.6,2.6])for(let r of[-2.6,2.6])n.box(t,s-.25,s+.25,-2,16,r-.25,r+.25,j(i,.85));for(let s of[5,10.5])for(let r of[-2.6,2.6])n.box(t,-2.6,2.6,s,s+.3,r-.12,r+.12,j(i,.85)),n.box(t,r-.12,r+.12,s,s+.3,-2.6,2.6,j(i,.85));Zn(n,...ee(t,0,16,0),5.5,4.2,4.4,i),qi(n,t,0,0,4.6,21.5,23.2,10,j(i,.92)),Zn(n,...ee(t,0,18,0),1.3,4.36,4.4,v("#2a6fb0"))},cow(n,t,e,i){i=v(i||rn(["#efe9dc","#c9a27a","#6a4a34","#e6dccb"],e));let s=j(i,.8);n.box(t,-.32,.32,.75,1.4,-.95,.85,i);for(let o of[-.22,.22])for(let a of[-.8,.7])n.box(t,o-.08,o+.08,-.1,.78,a-.08,a+.08,s);let r=e()<.5;n.box(t,-.17,.17,r?.35:1.15,r?.75:1.6,-1.5,-.95,i);for(let o of[-.2,.2])n.box(t,o-.04,o+.04,r?.7:1.58,r?.95:1.85,-1.12,-1.02,s)},camel(n,t,e){let i=v("#b58a55"),s=j(i,.8);n.box(t,-.4,.4,1.5,2.3,-1.2,1.1,i),qi(n,t,0,0,.75,2.2,3.1,6,i);for(let r of[-.28,.28])for(let o of[-1,.9])n.box(t,r-.09,r+.09,-.1,1.6,o-.09,o+.09,s);n.box(t,-.16,.16,1.9,3.1,-1.75,-1.35,i),n.box(t,-.17,.17,2.9,3.25,-2.3,-1.4,i)},rock(n,t,e,i){let s=.7+e()*2.2;Wn(n,t.x,t.y+s*.2,t.z,s*(1+e()*.5),s*.75,j(v(i||"#857d6e"),.85+e()*.3),e)},turbine(n,t,e){let i=v("#eef1f3"),s=62;for(let r=0;r<8;r++){let o=r/8*6.2832,a=(r+1)/8*6.2832,l=(c,h,p)=>ee(t,Math.cos(c)*h,p,Math.sin(c)*h);n.quad(l(o,2,-2),l(o,1.1,s),l(a,1.1,s),l(a,2,-2),i)}n.box(t,-1.3,1.3,s-.4,s+2.2,-3.4,3,i),t.c.T.push([t,e()*2])},rotor(n){let t=v("#eef1f3");for(let e=0;e<3;e++){let i=e*2.0944,s=Math.cos(i),r=Math.sin(i),o=(a,l,c)=>[s*a-r*l,r*a+s*l,c];for(let a of[-3.9,-3.6]){let l=[o(0,-1,a),o(9,-1.6,a),o(29,-.2,a),o(29,.2,a),o(0,1,a)];for(let c=1;c<4;c++)a<-3.7?n.tri(l[0],l[c+1],l[c],t):n.tri(l[0],l[c],l[c+1],t)}}},temple(n,t,e){let i=v(rn(["#f0e6d2","#e8b87a","#efe0c8"],e));n.box(t,-4,4,-1,.8,-5,5,j(i,.85)),n.box(t,-2.6,2.6,.8,4,-3.4,3.4,i);for(let s=0;s<6;s++){let r=2.5*(1-s*s*.024);n.box(t,-r,r,4+s*1.3,5.3+s*1.3,-r+.8,r+.8,j(i,s%2?.9:1))}n.box(t,-.35,.35,11.8,12.9,.45,1.15,v("#d8a52e")),n.box(t,-.05,.05,12.9,16,.75,.85,v("#8a6a3a")),n.box(t,.05,1.6,14.9,15.9,.78,.82,v("#e8731f"))},gopuram(n,t,e){let i=["#d9a55a","#4f9aa0","#c8604a","#e2c06a","#6a9a5a"];n.box(t,-7,7,-1,4.5,-4.6,4.6,v("#cbb594"));for(let s=0;s<7;s++){let r=6.2-s*.62,o=3.9-s*.36,a=4.5+s*2.3;n.box(t,-r,r,a,a+1.9,-o,o,v(i[s%5])),n.box(t,-r-.25,r+.25,a+1.9,a+2.3,-o-.25,o+.25,v("#efe2c6"))}n.box(t,-2.3,2.3,20.6,22.4,-1.2,1.2,v("#c8604a"));for(let s of[-1.6,-.5,.5,1.6])n.box(t,s-.14,s+.14,22.4,23.6,-.14,.14,v("#e0b23a"))},dome(n,t,e){let i=v("#f6f4ee"),s=(r,o,a)=>ee(t,r,o,a);n.box(t,-7,7,-1,6,-7,7,i),n.box(t,-7.4,7.4,6,6.6,-7.4,7.4,j(i,.93));for(let[r,o,a]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){let l=s(r,6.6+a*.5,o),c=v(a>2?"#e5b73b":"#f6f4ee");Wn(n,l[0],l[1]+a*.35,l[2],a,a*.95,c,()=>.53),qi(n,t,r,o,a*.2,6.6+a*1.5,6.6+a*2.4,5,v("#d8a52e"))}n.box(t,11.9,12.1,-1,19,-.1,.1,v("#e8731f")),n.box(t,12.1,14,17,18.6,-.04,.04,v("#e8731f"))},church(n,t,e){let i=v("#f7f3ea");n.box(t,-4,4,-1,6,-8,8,i),n.gable(t,-4.5,4.5,6,3.2,-8.4,8.4,v("#b4502e"),i),n.box(t,-2,2,-1,12,-10.5,-7.5,i),qi(n,t,0,-9,2.7,12,17,4,v("#b4502e")),n.box(t,-.1,.1,16.8,19,-9.1,-8.9,i),n.box(t,-.65,.65,17.9,18.1,-9.1,-8.9,i)},taj(n,t){let e=v("#f6f1e7"),i=j(e,.9);n.box(t,-48,48,-2,6,-48,48,i),n.box(t,-28,28,6,30,-28,28,e);let s=28.1;for(let[o,a,l]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){let c=l>10&&o?17:6;n.box(t,o-a/2,o+a/2,c,l+6,-s,s,v("#a9a08f")),n.box(t,-s,s,c,l+6,o-a/2,o+a/2,v("#a9a08f"))}let r=(o,a,l,c,h)=>{let p=l*.92,f=c;for(let u=1;u<=8;u++){let d=u/8,x=l*(u<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((d-.25)/.75,2)))*1.04),m=c+l*2*d;for(let g=0;g<h;g++){let E=g/h*6.2832,F=(g+1)/h*6.2832,D=(R,b,T)=>ee(t,o+Math.cos(R)*b,T,a+Math.sin(R)*b),U=R=>[Math.cos(R)*.8,.5,Math.sin(R)*.8];n.squad(D(E,p,f),D(E,x,m),D(F,x,m),D(F,p,f),U(E),U(E),U(F),U(F),e)}p=x,f=m}qi(n,t,o,a,l*.06,c+l*1.95,c+l*2.6,5,v("#c79a3a"))};n.box(t,-12,12,30,33,-12,12,e),r(0,0,13,33,20);for(let o of[-18,18])for(let a of[-18,18])r(o,a,5,30,10);for(let o of[-45,45])for(let a of[-45,45]){for(let l=0;l<8;l++){let c=l/8*6.2832,h=(l+1)/8*6.2832,p=(f,u,d)=>ee(t,o+Math.cos(f)*u,d,a+Math.sin(f)*u);n.quad(p(c,2.6,6),p(c,1.9,44),p(h,1.9,44),p(h,2.6,6),e)}r(o,a,2.4,44,8)}}};Object.assign(bs,{tearow(n,t,e){for(let i=0;i<6;i++){let s=i*2-5;for(let r=-11;r<11;r+=1.8){let o=j(v("#4f9a3a"),.85+e()*.32);n.box(t,s-.72,s+.72,-.8,.72+e()*.16,r,r+1.62,j(o,.8),o)}}if(e()<.5)for(let i=0;i<3;i++){let s=ks(t,(i-1)*2+1-0,0,(e()-.5)*14);es(n,{...t,...s},e)}},teafac(n,t,e){let i=v("#e8e4d6");n.box(t,-8,8,-2,9,-20,20,i),n.gable(t,-8.8,8.8,9,3.6,-20.8,20.8,v("#4f8a6e"),i);for(let s of[-8.05,8.05])for(let r of[1,5])for(let o=-18;o<18;o+=3)n.box(t,s-.05,s+.05,r,r+2.2,o,o+2,v("#42525c"));Zn(n,...ee(t,5,9,-15),9,.8,.6,v("#9a5a42"))},sholawood(n,t,e){for(let i=0;i<11;i++){let s=e()*6.28,r=Math.sqrt(e())*10,o=ee(t,Math.cos(s)*r,-.4,Math.sin(s)*r),a=j(v(rn(["#2c5a34","#36683a","#285030"],e)),.9+e()*.25),l=2.2+e()*2;Zn(n,...o,l+.5,.3,.2,v("#5b4a38")),Wn(n,o[0],o[1]+l+1.4,o[2],3+e(),2.2+e()*.8,a,e)}},toda(n,t,e){let s=v("#b08e54"),r=2.6;for(let o=0;o<8;o++){let a=o/8*Math.PI,l=(o+1)/8*Math.PI;n.quad(ee(t,-Math.cos(a)*r,Math.sin(a)*r-.2,3),ee(t,-Math.cos(l)*r,Math.sin(l)*r-.2,3),ee(t,-Math.cos(l)*r,Math.sin(l)*r-.2,-3),ee(t,-Math.cos(a)*r,Math.sin(a)*r-.2,-3),j(s,o%2?.92:1));for(let c of[1,-1]){let h=ee(t,0,-.2,c*2.8),p=ee(t,-Math.cos(a)*r,Math.sin(a)*r-.2,c*2.8),f=ee(t,-Math.cos(l)*r,Math.sin(l)*r-.2,c*2.8);c>0?n.tri(h,f,p,v("#7a5a3a")):n.tri(h,p,f,v("#7a5a3a"))}}n.box(t,-.45,.45,-.2,.9,2.7,2.86,v("#1e1610"))},hutk(n,t,e){let i=v("#8a5a34");n.box(t,-3.4,3.4,-2.5,2.6,-4.4,4.4,v("#9a9286")),n.box(t,-4.2,4.2,2.6,5,-5.2,5.2,i);for(let s of[-4.24,4.24])for(let r=-4.4;r<4.6;r+=1.8)n.box(t,s-.05,s+.05,3.1,4.4,r,r+1,v("#2c221a"));n.gable(t,-5,5,5,2.7,-6,6,v("#5e6870"),i)},flags(n,t,e){let i=["#2f6fc0","#f4f4f0","#d8423a","#3e9a4e","#f0c83a"];for(let s=0;s<3;s++){let r=s*3-3;for(let o of[-9,9])n.box(t,r-.08,r+.08,-1,6.4,o-.08,o+.08,v("#6a5a48"));for(let o=0;o<16;o++){let a=(o+.5)/16,l=a*18-9,c=6.2-2.2*Math.sin(a*Math.PI);n.box(t,r-.03,r+.03,c-.75,c,l-.42,l+.42,v(i[(o+s)%5]))}}n.box(t,5,8,-1,1.4,-1.5,1.5,v("#f2efe6")),qi(n,t,6.5,0,1.3,1.4,4.2,8,v("#f2efe6")),qi(n,t,6.5,0,.4,4,5.8,6,v("#d8a52e"))},terrace(n,t,e){for(let i=0;i<6;i++){let s=.1+i*1.15,r=i*4.4-11,o=j(v(rn(["#8ec05a","#c8c25a","#6fa84a","#b0903e"],e)),.92+e()*.14);n.box(t,r,r+4.6,s-4,s,-16+i,16-i,v("#7a6a50"),o)}},niger(n,t,e){n.box(t,-9,9,-1,.18,-12,12,v("#6e9a3e"));for(let i=0;i<150;i++){let s=(e()-.5)*17.6,r=(e()-.5)*23.6,o=.5+e()*.45,a=.3+e()*.25;n.up(ee(t,s-a,o,r-a),ee(t,s+a,o,r-a),ee(t,s+a,o,r+a),ee(t,s-a,o,r+a),j(v("#f6c81e"),.9+e()*.16))}},boulders(n,t,e){let i=9+(e()*7|0);for(let s=0;s<i;s++){let r=s<i*.55?0:s<i*.85?1:2,o=e()*6.28,a=[9,5,1.6][r]*Math.sqrt(e()),l=[4.2,3.3,2.4][r]*(.7+e()*.6),c=ee(t,Math.cos(o)*a,[1.2,5.6,9.4][r],Math.sin(o)*a);Wn(n,c[0],c[1],c[2],l*1.15,l,j(v(rn(["#b8906c","#c89e78","#a8805e"],e)),.9+e()*.2),e)}},mandapa(n,t,e){let i=v("#b89470");n.box(t,-6,6,-1.5,1,-9,9,j(i,.85));for(let s of[-5,-1.7,1.7,5])for(let r=-8;r<=8;r+=3.2)n.box(t,s-.36,s+.36,1,4.8,r-.36,r+.36,i);n.box(t,-6.4,6.4,4.8,5.6,-9.4,9.4,j(i,1.06));for(let s=0;s<5;s++){let r=3-s*.5;n.box(t,-r,r,5.6+s*1.5,7.1+s*1.5,-r,r,j(i,s%2?.9:1))}},monolith(n,t,e){for(let i=0;i<5;i++){let s=[2.6,4,6.2,3.6,2.2][i];n.box(t,-.35,.35,-1,s,i*1.5-3.6,i*1.5-2.6,j(v("#747a74"),.85+e()*.25))}n.box(t,1,2.6,.3,.75,-2.4,1.4,v("#7e857c")),n.box(t,1.3,1.6,-.6,.3,-2,1,v("#6e746e"))},l71mum(n,t,e){let i=v("#c8a874"),s=v("#6a7a74");n.box(t,-9,9,-2,15,-34,34,i),n.gable(t,-9.6,9.6,15,4,-34.6,34.6,v("#8a4a34"),i);for(let r of[-31,31,0]){let o=r?22:27,a=r?4.4:6.4;n.box(t,-10,10,-2,o,r-a,r+a,j(i,1.05)),r?qi(n,t,0,r,a*1.2,o,o+9,6,s):(Wn(n,...ee(t,0,o+1,0),7,8,s,()=>.5),qi(n,t,0,0,.6,o+8,o+15,5,s))}for(let r of[-9.05,9.05])for(let o=-26;o<=26;o+=3.4)if(Math.abs(o)>7)for(let a of[1.5,7,11.4])n.box(t,r-.04,r+.04,a,a+2.9,o-.95,o+.95,v("#efe0be")),n.box(t,r-.07,r+.07,a,a+2.4,o-.6,o+.6,v("#34343a"))},l71del(n,t,e){let i=v("#b8583e"),s=v("#f2e8d6");n.box(t,-20,20,-2,2.6,-20,20,j(i,.85)),n.box(t,-12,12,2.6,14,-12,12,i);for(let r of[1,-1])for(let o of[-8,0,8]){let a=o?2:3,l=o?9:12;n.box(t,o-a,o+a,2.6,l,r*12.02-.08,r*12.02+.08,s),n.box(t,r*12.02-.08,r*12.02+.08,2.6,l,o-a,o+a,s),n.box(t,o-a*.6,o+a*.6,2.6,l-1.6,r*12.1-.08,r*12.1+.08,v("#5a2a20")),n.box(t,r*12.1-.08,r*12.1+.08,2.6,l-1.6,o-a*.6,o+a*.6,v("#5a2a20"))}n.box(t,-6.4,6.4,14,17.4,-6.4,6.4,s),Wn(n,...ee(t,0,20.4,0),7,8,s,()=>.5),qi(n,t,0,0,.4,27,32,5,v("#d8a52e"));for(let r of[-9.4,9.4])for(let o of[-9.4,9.4])n.box(t,r-1.6,r+1.6,14,16.4,o-1.6,o+1.6,i),Wn(n,...ee(t,r,16.9,o),2,2,s,()=>.5)},l71jai(n,t,e){let i=v("#d8826a"),s=v("#fbe6d8");for(let r=0;r<5;r++){let o=22-r*3.8;n.box(t,-3.6+r*.3,3.6-r*.3,r*4.4-(r?0:2),(r+1)*4.4,-o,o,i),n.box(t,-3.8+r*.3,3.8-r*.3,(r+1)*4.4-.4,(r+1)*4.4,-o,o,s);for(let a of[1,-1])for(let l=-o+1.6;l<o-1;l+=3.2){let c=a*(3.6-r*.3);n.box(t,Math.min(c,c+a*.8),Math.max(c,c+a*.8),r*4.4+.9,r*4.4+3.3,l-.95,l+.95,s),n.box(t,Math.min(c,c+a*.86),Math.max(c,c+a*.86),r*4.4+1.3,r*4.4+2.8,l-.5,l+.5,v("#6a2e28"))}}for(let r of[-5,0,5])Wn(n,...ee(t,0,22.6,r),1.6,1.7,s,()=>.5)},l71kol(n,t,e){let i=v("#f4f0e6"),s=j(i,.88);n.box(t,-13,13,-2,2,-32,32,s),n.box(t,-10,10,2,14,-28,28,i);for(let r of[-10.3,10.3])for(let o=-26;o<=26;o+=3.2)n.box(t,r-.35,r+.35,2,12.6,o-.45,o+.45,j(i,1.04));for(let r of[-10.06,10.06])for(let o=-24.4;o<=25;o+=3.2)n.box(t,r-.03,r+.03,3.4,10,o-.8,o+.8,v("#5a6670"));n.box(t,-7,7,14,19,-7,7,i),Wn(n,...ee(t,0,22,0),7.6,8.6,i,()=>.5),qi(n,t,0,0,.7,29.5,35,5,s);for(let r of[-25,25])n.box(t,-4,4,14,18,r-3,r+3,i),Wn(n,...ee(t,0,19,r),3.4,3.6,i,()=>.5)},l71blr(n,t,e){for(let[i,s,r]of[[-15,46,"#5e8fac"],[4,66,"#7fb0c4"],[21,38,"#4f7f98"]]){let o=v(r);n.box(t,-9,9,-2,s,i-7.4,i+7.4,o);for(let a=3.6;a<s;a+=3.6)n.box(t,-9.1,9.1,a,a+.5,i-7.5,i+7.5,j(o,1.25));n.box(t,-6,6,s,s+4,i-4,i+4,j(o,.8))}},l71hyd(n,t,e){let i=v("#e6d4ac"),s=v("#c8b488");n.box(t,-9,9,11,19,-9,9,i),n.box(t,-9.6,9.6,18.6,19.4,-9.6,9.6,s);for(let r of[-9,9])for(let o of[-9,9]){let a=ee(t,r,-2,o);Zn(n,...a,40,2.1,1.6,i);for(let l of[12,20,29])n.box(t,r-2.7,r+2.7,l,l+.8,o-2.7,o+2.7,s);Wn(n,...ee(t,r,39,o),2,2.8,i,()=>.5),qi(n,t,r,o,.3,41,45,4,s)}for(let r of[1,-1])for(let o of[-6.6,6.6])n.box(t,o-1.2,o+1.2,-2,11,r*9-.8,r*9+.8,i),n.box(t,r*9-.8,r*9+.8,-2,11,o-1.2,o+1.2,i)},l71baz(n,t,e){let i=v("#d8b888");n.box(t,-2.6,2.6,-2,19,-2.6,2.6,i),n.box(t,-3.2,3.2,19,19.8,-3.2,3.2,j(i,.85));for(let s of[1,-1])n.box(t,-1.7,1.7,14,17.4,s*2.62-.06,s*2.62+.06,v("#f6f2e6")),n.box(t,s*2.62-.06,s*2.62+.06,14,17.4,-1.7,1.7,v("#f6f2e6")),n.box(t,-.12,.12,15.6,17,s*2.7-.06,s*2.7+.06,v("#22242a")),n.box(t,s*2.7-.06,s*2.7+.06,15.6,17,-.12,.12,v("#22242a"));qi(n,t,0,0,4.2,19.8,25,4,v("#a8482e"))}});var V0={mum:{w:["#c9b48c","#b8a07a","#d8c8a4","#a89c8a","#c4a06c"],t:"#f2e8d2",f:[3,5],k:"arch",r:"tile",bal:1,lm:"l71mum"},sub:{w:["#e4e0d6","#c8d2d8","#d8c4b4","#b8c4c8","#e8d8bc"],t:"#8fa0ac",f:[8,18],k:"sq",r:"flat",low:.45},pun:{w:["#e2c6a0","#d8a878","#eadfc8","#c98a64","#e8d2b8"],t:"#8a5a34",f:[4,8],k:"sq",r:"flat",bal:1,lm:"wada"},del:{w:["#b8664a","#d8c4a0","#c47a58","#e2d4bc","#a85a42"],t:"#f0e2c8",f:[2,4],k:"arch",r:"chh",lm:"l71del"},jai:{w:["#d98e72","#e09c80","#cf8266","#e6aa8c","#d88a6a"],t:"#fbede0",f:[2,4],k:"jhar",r:"chh",lm:"l71jai"},kol:{w:["#e2c468","#d8b050","#c8886a","#e8d8a8","#d0a058"],t:"#fbf4e0",f:[3,4],k:"shut",r:"para",bal:1,cl:1,lm:"l71kol"},blr:{w:["#7fa6bc","#9cb8c6","#6a93ac","#d8dcd8","#88aeb8"],t:"#dde8ec",f:[6,14],k:"glass",r:"flat",lm:"l71blr"},che:{w:["#8ec4bc","#f0c8a0","#e8a8a0","#b8d0e4","#f2dc98"],t:"#ffffff",f:[2,4],k:"sq",r:"flat",bal:1,lm:"gopuram"},hyd:{w:["#e6dac2","#d8c8aa","#f0e8d8","#c8b490","#dccdb0"],t:"#fffaee",f:[3,6],k:"arch",r:"para",lm:"l71hyd"},baz:{w:["#e8c890","#a8c8b8","#e4b0a0","#d8d0b8","#c8b8d8"],t:"#8a6a4a",f:[1,3],k:"sq",r:"tile",lm:"l71baz"}};function H0(n,t,e,i,s,r,o,a,l,c){let h=(U,R)=>i>0?[U,R]:[-R,-U],p=-i,f=v(a.t),u=v(rn(a.w,l)),d=v("#38404a"),x=(U,R,b,T,$,Y)=>{let B=-i*U,N=(k,M)=>ee(e,B,k,M);p>0?n.quad(N(R,$),N(R,T),N(b,T),N(b,$),Y):n.quad(N(R,T),N(R,$),N(b,$),N(b,T),Y)};if(a.low&&!c&&l()<a.low){for(let U=-s/2;U<s/2-1;U+=4.2){let R=2.6+l()*2.4,b=l()*1.4;n.box(e,...h(b,b+6),-1.5,R,U,U+4,v(rn(["#b87858","#8fa49c","#c8a878","#a88878"],l))),n.box(e,...h(b-.6,b+6.4),R,R+.16,U-.2,U+4.3,v(rn(["#2f78c0","#2f78c0","#8e8478","#3a86c8"],l))),Xi(t,e,-i*(-b+.03),p,.9,2,U+1,U+2.3,l()<.7?1:.2)}return}let m=c?3.6:0,g=m+(o-(c?1:0))*3.2,E=a.k==="glass",F=Math.max(2,Math.round(s/(E?3.4:3))),D=s/F;n.box(e,...h(0,r),-2,g,-s/2,s/2,u,j(u,.8));for(let U=c?1:0;U<o;U++){let R=c?m+(U-1)*3.2:U*3.2;if(E){x(.05,R+.7,R+3.05,-s/2+.2,s/2-.2,v(U%2?"#4f7f9a":"#5e90ac"));for(let b=0;b<F;b++)l()<.5&&Xi(t,e,-i*.09,p,R+.9,R+2.8,-s/2+b*D+.2,-s/2+(b+1)*D-.2,.8);continue}n.box(e,...h(-.22,0),R+3.02,R+3.2,-s/2-.15,s/2+.15,f);for(let b=0;b<F;b++){let T=-s/2+(b+.5)*D,$=a.k==="jhar"?.95:.66;a.k==="jhar"?(n.box(e,...h(-.7,0),R+.6,R+2.5,T-$,T+$,f),n.gable(ks(e,-i*.35,0,T),-.5,.5,R+2.5,.55,-$,$,f,f)):a.k==="arch"?(x(.05,R+.7,R+2.45,T-.9,T+.9,f),x(.05,R+2.45,R+2.8,T-.5,T+.5,f)):a.k==="shut"&&(x(.06,R+.7,R+2.4,T-1.15,T-.68,v("#2f6e4a")),x(.06,R+.7,R+2.4,T+.68,T+1.15,v("#2f6e4a")));let Y=a.k==="jhar"?.74:.09;x(Y,R+.85,R+2.35,T-$*.72,T+$*.72,d),l()<.62&&Xi(t,e,-i*(Y+.03),p,R+.85,R+2.35,T-$*.72,T+$*.72,1),!c&&l()<.16&&n.box(e,...h(-.55,0),R+.5,R+1.1,T+.75,T+1.45,v("#dde2e2"))}if(a.bal&&U&&l()<.6){n.box(e,...h(-1.1,0),R-.02,R+.12,-s/2+.4,s/2-.4,j(u,.85)),n.box(e,...h(-1.12,-1.04),R+.95,R+1.05,-s/2+.4,s/2-.4,v(a.cl?"#3a4a44":"#7a5438"));for(let b=-s/2+.4;b<s/2-.3;b+=1.1)n.box(e,...h(-1.12,-1.04),R+.1,R+1,b-.03,b+.03,v(a.cl?"#3a4a44":"#7a5438"));if(!c)for(let b=-s/2+1;b<s/2-1.4;b+=1.5)l()<.6&&x(1.16,R+.1,R+1,b,b+1,v(rn(["#e05a4a","#f2c84a","#4a8ac8","#f4f0e8","#5aa06a"],l)))}}if(a.cl&&c)for(let U=0;U<=F;U++)n.box(e,...h(-1.3,-.95),0,g,-s/2+U*D-.17,-s/2+U*D+.17,f);if(a.r==="tile"){let U=s/2+.4,R=ee(e,-i*.7,g,U),b=ee(e,-i*.7,g,-U),T=ee(e,i*r/2,g+2.7,-U),$=ee(e,i*r/2,g+2.7,U),Y=ee(e,i*(r+.6),g,U),B=ee(e,i*(r+.6),g,-U),N=v(rn(["#a8482e","#9a4a35","#b0583a"],l));n.up(R,b,T,$,N),n.up(Y,B,T,$,j(N,.9));for(let[k,M,C]of[[R,Y,$],[b,B,T]])n.tri(k,M,C,u),n.tri(M,k,C,u)}else if(n.box(e,...h(-.25,r+.2),g,g+.5,-s/2-.2,s/2+.2,f),a.r==="chh")for(let U of[-s*.38,0,s*.38]){let R=U?.9:1.4,b=ee(e,i*1.7,g+.5+R*2,U);for(let T of[-R,R])for(let $ of[-R,R])n.box(ks(e,i*1.7,0,U),T-.12,T+.12,g+.5,g+.5+R*1.8,$-.12,$+.12,u);n.box(ks(e,i*1.7,0,U),-R-.25,R+.25,g+.5+R*1.8,g+.7+R*1.8,-R-.25,R+.25,f),Wn(n,b[0],b[1]+R*.35,b[2],R*1.05,R*.95,f,()=>.5)}else if(a.r==="para"){n.box(e,...h(-.2,.1),g+1.3,g+1.5,-s/2-.2,s/2+.2,f);for(let U=-s/2;U<=s/2;U+=1.2)n.box(e,...h(-.15,.05),g+.5,g+1.3,U-.12,U+.12,f)}else n.box(e,...h(r*.4,r*.4+3),g+.5,g+3,-1.6,1.6,j(u,.9)),n.box(e,...h(1.4,2.8),g+.5,g+2,s*.2,s*.2+1.4,v("#1f242a"));if(c)for(let U=-s/2+.3;U+2.8<s/2+.2;U+=3.2)Xi(t,e,-i*.05,p,.25,2.5,U,U+2.8,l()<.8?1:.2),x(.03,.2,2.55,U,U+2.8,v("#4a4238")),n.box(e,...h(-1.1,0),2.72,2.84,U-.1,U+2.9,v(rn(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],l))),n.box(e,...h(-.14,0),2.9,3.55,U,U+2.8,v(a.k==="jhar"?"#fbede0":rn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],l))),a.k==="jhar"&&x(.17,3.12,3.34,U+.5,U+2.3,v("#8a3a2a"));else for(let U of[-s*.36,s*.3])n.box(e,...h(-.16,0),-1,g,U-.08,U+.08,v("#6e6458"))}function W0(n,t,e){let i=e(),s=v(rn(["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520"],e)),r=v("#15181c"),o=v("#27313d");if(i<.34){let a=v("#e9c21d"),l=v("#2c7a3a");n.box(t,-1.25,1.2,.35,1,-.62,.62,l),n.box(t,-1.2,.75,1,1.72,-.6,.6,a),n.box(t,.72,1.05,1.02,1.6,-.5,.5,o),n.box(t,-1,.5,1.12,1.6,-.62,.62,o);for(let[c,h]of[[-.8,.5],[-.8,-.5],[1,0]])n.box(t,c-.24,c+.24,0,.48,h-.07,h+.07,r)}else if(i<.8){n.box(t,-2,2,.35,.95,-.82,.82,s),n.box(t,-1.35,.95,.95,1.48,-.72,.72,o,s);for(let a of[-1.3,1.3])for(let l of[-.75,.75])n.box(t,a-.32,a+.32,0,.64,l-.1,l+.1,r)}else{n.box(t,-3.4,1.6,.8,2.7,-1.1,1.1,s),n.box(t,1.7,3.2,.6,2.4,-1.05,1.05,v("#d97a1e")),n.box(t,3.2,3.23,1.5,2.2,-.95,.95,o);for(let a of[-2.5,2.4])for(let l of[-.95,.95])n.box(t,a-.48,a+.48,0,.95,l-.14,l+.14,r)}}var ai=["#d8574a","#3f7fb8","#e0a63a","#5a9a5a","#f0ece2","#8a5aa0","#2f3e52","#d47aa0","#4aa7a0"],zi=["#8a5a3a","#a06c48","#6f4730"];function es(n,t,e){let i=.92+e()*.14;n.box(t,-.17,.17,0,.82*i,-.11,.11,v(rn(["#2b3240","#3d3a36","#4a5568","#6a3a4a"],e))),n.box(t,-.23,.23,.8*i,1.42*i,-.14,.14,v(rn(ai,e))),n.box(t,-.11,.11,1.44*i,1.7*i,-.11,.11,v(rn(zi,e)),v("#1c1a1a")),e()<.4&&n.box(t,.3,.62,0,.6,-.16,.16,v(rn(["#2f4a6a","#7a3434","#333333"],e)))}function ps(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new ca(i);return s.colorSpace=Li,s}var _y=()=>{let n=ps(256,256,t=>{let e=af(7);t.fillStyle="#8c857c",t.fillRect(0,0,256,256);for(let i=0;i<5200;i++){let s=90+e()*95|0;t.fillStyle=`rgb(${s+8},${s+3},${s-4})`,t.fillRect(e()*256,e()*256,2+e()*3,2+e()*3)}for(let i=0;i<4;i++){let s=i*64+18;t.fillStyle="rgba(30,26,22,.35)",t.fillRect(38,s-2,180,32),t.fillStyle="#bdb8ae",t.fillRect(40,s,176,26),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(40,s,176,4),t.fillStyle="#4c463f";for(let r of[74,170])t.fillRect(r-2,s+6,14,13)}});return n.wrapS=n.wrapT=Qo,n},X0=(n,t)=>ps(768,128,e=>{e.fillStyle="#d8d0be",e.fillRect(0,0,768,128),e.strokeStyle="#4a4438",e.lineWidth=6,e.strokeRect(8,8,752,112),e.fillStyle="#2b2720",e.textAlign="center",e.textBaseline="middle",io(e,n.toUpperCase(),384,50,710,58),io(e,t,384,98,600,32)}),yy=(n,t)=>ps(512,160,e=>{e.fillStyle="#f7c81e",e.fillRect(0,0,512,160),e.strokeStyle="#15130c",e.lineWidth=7,e.strokeRect(9,9,494,142),e.fillStyle="#15130c",e.textAlign="center",e.textBaseline="middle";let i=(s,r,o)=>{do e.font=`700 ${o}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`,o-=2;while(e.measureText(s).width>464&&o>16);e.fillText(s,256,r)};t&&t!==n?(i(t,52,52),i(n.toUpperCase(),112,44)):i(n.toUpperCase(),82,56)}),vy=()=>{let n=ps(64,64,t=>{let e=t.createLinearGradient(0,0,0,64);for(let[i,s]of[[0,"#4d86c9"],[.38,"#a9cbe8"],[.49,"#f4f8fb"],[.52,"#b9b49a"],[.62,"#77745c"],[1,"#3d3c34"]])e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,64,64)});return n.mapping=ga,n},Ta='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif',io=(n,t,e,i,s,r)=>{do n.font=`700 ${r}px ${Ta}`,r-=2;while(n.measureText(t).width>s&&r>12);n.fillText(t,e,i)},My=(n,t)=>ps(448,128,e=>{e.fillStyle="#0a0c0f",e.fillRect(0,0,448,128),e.fillStyle="#ffab2e",e.textAlign="center",e.textBaseline="middle",t&&t!==n?(io(e,t,224,40,420,52),io(e,n.toUpperCase(),224,94,420,46)):io(e,n.toUpperCase(),224,66,420,60)}),by=(n,t)=>ps(1024,64,e=>{e.fillStyle=n,e.textAlign="center",e.textBaseline="middle",e.font=`700 46px ${Ta}`,e.fillText(t||"\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924   VANDE BHARAT",512,34,1e3)}),Sy=()=>ps(64,64,n=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,64,64)}),Ao={kaccha:{n:1,m:0,w:3,l:.4,c:"#a9825a",sh:"#a07a50"},single:{n:1,m:0,w:3,l:.6,c:"#4b4a4a",sh:"#a88b62",ln:1},semi:{n:1,m:0,w:3,l:.8,c:"#55504a",sh:"#a88b62"},pukka:{n:1,m:0,w:3.2,l:1.2,c:"#46464b",sh:"#b39a72",pole:1,ln:1},state:{n:1,m:0,w:3.5,l:1.5,c:"#404046",sh:"#a08c68",pole:1,ln:2},nh2:{n:1,m:0,w:3.6,l:1.9,c:"#3d3d43",sh:"#4a4a50",pole:1,ln:2},ghat:{n:1,m:0,w:3.6,l:.9,c:"#3d3d43",sh:"#6a6a6c",ln:3},city:{n:2,m:1,w:3.3,l:.35,c:"#3c3c42",sh:"#3c3c42",lamp:34,ln:2},nh4:{n:2,m:4.4,w:3.6,l:2.1,c:"#3b3b41",sh:"#47474d",ln:2},nh6:{n:3,m:4.4,w:3.6,l:2.3,c:"#38383e",sh:"#45454b",lamp:60,ln:2},nh8:{n:4,m:2.4,w:3.6,l:2.4,c:"#38383e",sh:"#45454b",lamp:50,rail:1,ln:2},acx:{n:3,m:5,w:3.6,l:2.9,c:"#9c9b93",sh:"#89887f",rail:1,ln:2}},wy=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-56,-42,-31,-23,-17,-12,-8,-4.4,7,11,15,20,26,32,40,52,68,90,118,150,195,250,322,392,475,580,710,900],ns=(n,t,e,i,s,r,o)=>{let a=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=i[0]-t[0],p=i[1]-t[1],f=i[2]-t[2],u=s[0]-t[0],d=s[1]-t[1],x=s[2]-t[2],m=Math.hypot(a,l,c)<1e-6?[p*x-f*d,f*u-h*x,h*d-p*u]:[l*f-c*p,c*h-a*f,a*p-l*h];m[0]*(t[0]+i[0]-2*o[0])+m[1]*(t[1]+i[1]-2*o[1])+m[2]*(t[2]+i[2]-2*o[2])<0?n.quad(s,i,e,t,r):n.quad(t,e,i,s,r)},ad=class{constructor(){this.p=[],this.n=[],this.u=[]}add(t,e,i,s,[r,o,a,l]){let c=e[0]-t[0],h=e[1]-t[1],p=e[2]-t[2],f=s[0]-t[0],u=s[1]-t[1],d=s[2]-t[2],x=h*d-p*u,m=p*f-c*d,g=c*u-h*f,E=Math.hypot(x,m,g)||1,F=[t,e,i,s],D=[[r,o],[a,o],[a,l],[r,l]];for(let U of[0,1,2,0,2,3])this.p.push(...F[U]),this.n.push(x/E,m/E,g/E),this.u.push(...D[U])}get empty(){return!this.p.length}geo(){let t=new Kn;return t.setAttribute("position",new gn(this.p,3)),t.setAttribute("normal",new gn(this.n,3)),t.setAttribute("uv",new gn(this.u,2)),t}};function Ay(n,t=.27){let e=new Ve,i=v("#17181b"),s=v("#b8bec6"),r=v("#50565e");Xn(e,-t/2,t/2,0,0,.5,n,i,v("#1d1f23"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Xn(e,...a(t/2,t/2+.012),0,0,.31,n,s,s),Xn(e,...a(t/2+.012,t/2+.02),0,0,.2,n,r,r),Xn(e,...a(t/2+.02,t/2+.06),0,0,.1,8,s,s);for(let l=0;l<8;l++){let c=l/8*6.2832;e.box(gt,...a(t/2+.02,t/2+.04),Math.sin(c)*.15-.02,Math.sin(c)*.15+.02,Math.cos(c)*.15-.02,Math.cos(c)*.15+.02,s)}}return e}var Ma={ord:{L:11.2,W:1.25,H:3.1,y0:.46,r:.5,ax:[2.75,8.35],dual:[0,1],nose:[.5,.22,.35],wy:[1.5,2.4],w:[2.05,10.7],n:8,bars:1,dr:[[.72,1.72]],ey:2.25,carrier:1,fl:1},ac:{L:12,W:1.3,H:3.55,y0:.4,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.75,2.85],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.45,fl:1.1},ace:{L:12,W:1.3,H:3.4,y0:.38,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.65,2.75],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1,pod:"#e3e7ea"},slp:{L:12.4,W:1.3,H:3.75,y0:.4,r:.5,ax:[2.9,8.7,10],dual:[0,1,0],nose:[.95,.42,.4],wy:[1.5,2.15],wy2:[2.55,3.2],w:[2.2,12],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1.1},gt:{L:14.4,W:1.3,H:3.95,y0:.38,r:.52,ax:[3,10.3,11.65],dual:[0,1,0],nose:[1.5,.62,.42],wy:[1.55,2.25],wy2:[2.65,3.35],w:[2.6,13.9],n:9,strip:1,dr:[[1.5,2.4]],ey:2.4,fl:1.1},city:{L:11.8,W:1.28,H:3.1,y0:.3,r:.48,ax:[3,8.9],dual:[0,1],nose:[.42,.2,.3],wy:[1.2,2.35],w:[2,11.3],n:8,strip:1,dr:[[.6,1.75],[5.1,6.35]],ey:2,fl:.55,tanks:1},ecity:{L:12,W:1.28,H:3.05,y0:.28,r:.48,ax:[3.05,9],dual:[0,1],nose:[.45,.22,.3],wy:[1.15,2.35],w:[2,11.5],n:8,strip:1,dr:[[.6,1.8],[5.2,6.5]],ey:2,fl:.5,pod:"#e9edef"},tt:{L:6.6,W:.98,H:2.7,y0:.34,r:.37,ax:[1.15,4.85],dual:[0,1],nose:[1.35,.86,.22],wy:[1.35,2.05],w:[2.7,6.3],n:4,strip:1,dr:[[1.75,2.6]],ey:1.75,fl:.6,rack:1,van:1},tmp:{L:5.3,W:.86,H:2.15,y0:.3,r:.33,ax:[.95,4.1],dual:[0,0],nose:[.75,.72,.2],wy:[1.15,1.75],w:[1.55,5],n:3,dr:[[1.75,2.6]],ey:1.55,fl:.5,van:1,st:1},tvan:{L:6,W:.94,H:2.5,y0:.34,r:.36,ax:[1.1,4.5],dual:[0,1],nose:[1.15,.84,.22],wy:[1.3,1.95],w:[2.1,5.7],n:3,dr:[[1.95,2.8]],ey:1.7,fl:.6,rack:1,bull:1,van:1,st:1},evan:{L:6,W:.95,H:2.4,y0:.26,r:.35,ax:[1.15,4.6],dual:[0,0],nose:[1.15,.84,.22],wy:[1.2,1.9],w:[2.1,5.7],n:3,strip:1,dr:[[1.95,2.85]],ey:1.65,fl:.5,batt:1,van:1,st:1},mb:{L:7.4,W:1.05,H:2.85,y0:.4,r:.4,ax:[1.35,5.5],dual:[0,1],nose:[.8,.5,.28],wy:[1.35,2.2],w:[1.7,7.1],n:5,bars:1,dr:[[1.95,2.85]],ey:1.95,fl:.8,st:1},midi:{L:8.9,W:1.15,H:3,y0:.4,r:.44,ax:[1.6,6.5],dual:[0,1],nose:[.75,.42,.32],wy:[1.4,2.35],w:[1.9,8.6],n:6,strip:1,dr:[[2.4,3.3]],ey:2.05,fl:.8,st:1},tbus:{L:11,W:1.25,H:3.4,y0:.42,r:.48,ax:[2.5,8,9.2],dual:[0,1,0],nose:[.75,.34,.38],wy:[1.6,2.55],w:[2.9,10.7],n:7,bars:1,dr:[[.8,1.7]],ey:2.3,fl:1,rack:1,bull:1,st:1},truck:{L:9.2,W:1.22,H:2.95,y0:.62,r:.52,ax:[1.35,6.5,7.85],dual:[0,1,1],cab:2.1,nose:[.35,.12,.25],wy:[1.75,2.5],ey:2.35,fl:1.2,truck:1},cont:{L:16.2,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:12.2,tx:[8.4,9.75,11.1],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1},tanker:{L:14.8,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:10.8,tx:[8.2,9.5],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1}},Ty="\u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930 \u0930\u093E\u091C\u094D\u092F \u092E\u093E\u0930\u094D\u0917 \u092A\u0930\u093F\u0935\u0939\u0928 \u092E\u0939\u093E\u092E\u0902\u0921\u0933",nf=n=>{let t=v(n).map(e=>Math.pow(e,.45454545454545453));return t[0]*.3+t[1]*.59+t[2]*.11},Ey=(n,t)=>"#"+new sn(n).multiplyScalar(t).getHexString();function Ry(n,t,e,i,s,r){let o=e.cl,a=t.L,l=t.H,c=t.y0,h=e.kind,p=l-c,f=g=>l-g*p,u=(g,E,F,D,U)=>{n.fillStyle=U;let R=i(g),b=i(E);n.fillRect(Math.min(R,b),s(D),Math.abs(b-R),s(F)-s(D))},d=(g,E,F,D,U,R,b,T)=>{let $=B=>i(a*(1-B)),Y=B=>s(f(B));n.fillStyle=T,n.beginPath(),n.moveTo($(0),Y(g)),n.bezierCurveTo($(F[0]),Y(F[1]),$(D[0]),Y(D[1]),$(U[0]),Y(U[1])),n.bezierCurveTo($(R[0]),Y(R[1]),$(b[0]),Y(b[1]),$(0),Y(E)),n.closePath(),n.fill()},x=t.wy[0],m=nf(o[0])>.5?"#1b2540":"#ffffff";if(h==="ord")u(0,a,c,l,o[1]),u(0,a,c,x-.06,o[0]),u(0,a,c+.52,c+.6,o[2]||"#f2c22e"),u(0,a,c,c+.07,"#22262c"),u(0,a,2.46,2.5,o[0]),r(Ty,a*.55,2.66,.24,a*.72,o[0]),r((e.lb?e.lb+"   ":"")+e.o+" \u2013 "+e.d,a*.6,1.24,.26,a*.5,"#fff6e0");else if(h==="ac"||h==="ace")u(0,a,c,l,o[0]),d(.5,1.04,[.13,.5],[.2,.52],[.6,1.04],[.4,1.04],[.2,1.04],o[1]),d(.6,.74,[.2,.56],[.4,.84],[.82,.95],[.5,.8],[.3,.86],o[2]),u(0,a*.88,c,c+.09,"#edbe2e"),r(e.lb,a*.42,1.2,.46,a*.34,o[1]),h==="ace"&&r("ELECTRIC",a*.82,.95,.22,2,"#ffffff");else if(h==="slp"||h==="gt")u(0,a,c,l,o[0]),d(.02,.36,[.04,.42],[.1,.6],[.5,1],[.36,.8],[.06,.72],o[1]),o[2]&&(u(a*.1,a*.68,c+.22,c+.28,o[2]),d(.8,.9,[.1,.9],[.2,.95],[.4,1.04],[.2,1.04],[.1,1.04],o[2])),r(e.lb,a*.42,1.12,.42,a*.34,m);else if(h==="ecity")u(0,a,c,l,o[0]),u(0,a,l-.16,l,o[1]),d(.62,1.04,[.1,.6],[.22,.62],[.42,1.04],[.3,1.04],[.1,1.04],o[1]),d(.56,.66,[.12,.5],[.25,.58],[.5,1.04],[.36,.8],[.14,.66],o[2]),u(0,a*.4,c,c+.22,o[2]),r(e.lb,a*.34,.86,.32,2,"#15304e"),r("ELECTRIC",a*.64,.86,.22,1.3,o[2]);else if(h==="city"){let g=nf(o[0])>.75;u(0,a,c,l,o[0]),g?d(.64,1.04,[.3,.64],[.6,.78],[1,.74],[.9,1.04],[.2,1.04],o[1]):(u(0,a,c,c+.5,Ey(o[0],.72)),u(0,a,c+.62,c+.72,o[1])),u(0,a,c+.46,c+.5,o[2]||"#f2c230"),r(e.lb,a*.36,.55,.28,2,g?o[1]:"#fff3d8"),r("CNG",a*.64,.55,.24,1,"#f2c230")}else if(h==="tt")u(0,a,c,l,o[0]),d(.52,.98,[.2,.5],[.45,.6],[.9,.86],[.6,.9],[.3,1],o[1]),r(e.lb,a*.52,1,.24,2,m);else{u(0,a,c,l,o[0]);let g=c+(x-c)*.62,E=o[2]||o[1];u(0,a,c,g,E),u(0,a,g,g+.1,o[1]),u(0,a,l-.12,l,o[1]),h==="evan"&&d(.6,1.04,[.2,.55],[.4,.7],[.7,1.04],[.5,1.04],[.2,1.04],"#3fae6a"),r(e.lb,a*.56,c+(g-c)*.55,Math.min(.32,(g-c)*.55),t.ax[1]-t.ax[0]-1.2,nf(E)>.6?"#1b2540":"#ffffff")}u(0,a,c,c+.06,"#1c2026");for(let g of t.ax)n.fillStyle="#0c0e11",n.beginPath(),n.arc(i(g),s(t.r),Math.abs(s(0)-s(t.r+.12)),0,7),n.fill()}var Cy=(n,t,e)=>{let i=e?2048:1024,s=i/4,r=ps(i,i*.625,o=>{o.textAlign="center",o.textBaseline="middle",n.truck||[1,-1].forEach((h,p)=>{o.save(),o.beginPath(),o.rect(0,p*s,i,s),o.clip();let f=i/n.L,u=s/(n.H-n.y0),d=g=>h>0?i-g*f:g*f,x=g=>p*s+(n.H-g)*u;Ry(o,n,t,d,x,(g,E,F,D,U,R)=>{if(!g)return;o.save(),o.translate(d(E),x(F)),o.scale(f/u,1),o.fillStyle=R;let b=D*u*1.1;do o.font=`800 ${b}px ${Ta}`,b-=2;while(o.measureText(g).width*(f/u)>U*f&&b>8);o.fillText(g,0,0),o.restore()}),o.restore()});let a=s*2,l=i*.125,c=i/4;(t.signs||[]).forEach(([h,p,f,u=2],d)=>{f&&(o.fillStyle=f,o.fillRect(d*c,a,c,l)),o.save(),o.translate((d+.5)*c,a+l/2),o.scale(2/u,1),o.fillStyle=p;let x=l*.68;do o.font=`800 ${x}px ${Ta}`,x-=2;while(o.measureText(h).width>c*.92*u/2&&x>8);o.fillText(h,0,0),o.restore()})});return r.anisotropy=4,r},Tr=n=>[n/4+.002,.002,(n+1)/4-.002,.198];function K0(n,t,e,i,s,r,o){let{W:a,H:l,y0:c,wy:h}=n,[p,f,u]=n.nose,d=l-.3,x=n.van?h[0]-.12:n.truck?h[0]:h[0]-.25,m=Math.min(d-.02,n.truck?h[1]+.05:Math.max(h[1],n.wy2?n.wy2[0]:0)+.12),g=[[a,c],[a,Math.min(c+.35,x-.1)],[a,x],[a,m],[a,d],[a-.04,d+.14],[a-.15,l-.06],[a-.42,l],[0,l+.03]],E=g.length,F=[0,(c+l)/2,0],D=-e/2,U=(B,N)=>{let k=B<0?p:.22,M=B<0?u:.14,C=N*Math.PI/2,X=M*(1-Math.cos(C)),O=k*Math.sin(C),z=B<0?f:.06;return g.map(([I,G])=>{let q=dn(x-.05,l,G);return[I*(a-X)/a,G>d?G-X*.55:G<c+.1?G+X*.15:G,B*(e/2-k+O*(1-z*q))]})},R=B=>[-B[0],B[1],B[2]],b=[0,.4,.7,.88,1],T=(B,N)=>(N<0?i:r)(B);for(let B of[-1,1]){let N=U(B,0);for(let k=1;k<b.length;k++){let M=U(B,b[k]);for(let C=0;C<E-1;C++){let X=(g[C][1]+g[C+1][1])/2,O=C===2&&k>(B<0?1:3)&&!(B>0&&n.truck),z=O?t.gk:C>=5?s:T(X,B),I=O?t.gls:t.body;ns(I,N[C],M[C],M[C+1],N[C+1],z,F),ns(I,R(N[C]),R(M[C]),R(M[C+1]),R(N[C+1]),z,F)}N=M}for(let k=0;k<E-1;k++){let M=(g[k][1]+g[k+1][1])/2,C=k===2&&!(B>0&&n.truck);ns(C?t.gls:t.body,N[k],N[k+1],R(N[k+1]),R(N[k]),C?t.gk:k>=5?s:T(M,B),[0,N[k][1],0])}}t.front=B=>D+p*f*dn(x-.05,l,B);let $=U(-1,0),Y=U(1,0);for(let B=o?4:0;B<E-1;B++){let N=B>=5?s:i((g[B][1]+g[B+1][1])/2);ns(t.body,$[B],Y[B],Y[B+1],$[B+1],N,F),ns(t.body,R($[B]),R(Y[B]),R(Y[B+1]),R($[B+1]),N,F)}if(ns(t.body,$[0],Y[0],R(Y[0]),R($[0]),v("#15181c"),F),o){let B=D+p,N=e/2-.22,k=C=>1-.4*(l-C)/(l-c),M=C=>(C-D)/e;t.tx.add([a,c,N],[a,c,B],[a,d,B],[a,d,N],[1-M(N),.6,1-M(B),k(d)]),t.tx.add([-a,c,B],[-a,c,N],[-a,d,N],[-a,d,B],[M(B),.2,M(N),k(d)-.4])}}var sf=()=>({body:new Ve,det:new Ve,gls:new Ve,glow:new Ve,lamp:new Ve,tail:new Ve,amb:new Ve,tx:new ad,gk:v("#1d2833")}),Oc=(n,t,e,i,s,r,o,a)=>{let l=[t*e,r,i],c=[t*e,r,s],h=[t*e,o,s],p=[t*e,o,i];t>0?n.quad(c,l,p,h,a):n.quad(l,c,h,p,a)};function Q0(n,t,e,i){let{W:s,H:r,y0:o}=t,a=n.det,l=v("#1a1d22"),c=v("#b9c0c8"),h=-e/2,p=n.front,f=t.truck?o+.42:o+.36,u=t.van;a.box(gt,-s+.1,s-.1,o-.12,o+.2,h-.09,h+.25,i||v("#2a2e34"));for(let x of[1,-1]){let m=(E,F)=>x>0?[E,F]:[-F,-E];a.box(gt,...m(s-.56,s-.2),f-.02,f+.2,p(f)-.03,p(f)+.2,c),n.lamp.box(gt,...m(s-.53,s-.35),f+.02,f+.17,p(f)-.045,p(f)-.02,[1,1,1]),n.amb.box(gt,...m(s-.32,s-.23),f+.02,f+.17,p(f)-.045,p(f)-.02,[1,1,1]);let g=t.truck?t.wy[1]+.1:u?t.wy[0]+.1:r-.45;a.box(gt,...m(s-.08,s+.28),g,g+.04,h+.12,h+.17,l),a.box(gt,...m(s+.14,s+.32),g-(u?.02:.42),g+(u?.2:.03),h+.1,h+.2,l)}a.box(gt,-.42,.42,f+.02,f+.17,p(f)-.02,p(f)+.1,l);for(let x=0;x<3;x++)a.box(gt,-.4,.4,f+.04+x*.045,f+.055+x*.045,p(f)-.03,p(f),c);a.box(gt,-.26,.26,o-.02,o+.1,h-.105,h-.08,v("#f2c230"));let d=u?t.wy[0]-.12:t.truck?t.wy[0]:t.wy[0]-.25;for(let x of[-.5,.3]){let m=p(d)-.02,g=p(d+.55)-.02;a.quad([x,d+.02,m],[x-.03,d+.02,m],[x+.3,d+.55,g],[x+.33,d+.55,g],l)}}function rf(n,t,e,i,s=t.W){for(let r of[1,-1]){let o=(a,l)=>r>0?[a,l]:[-l,-a];n.det.box(gt,...o(s-.32,s-.06),i,i+.46,e-.04,e+.03,v("#2a1416")),n.tail.box(gt,...o(s-.3,s-.08),i+.2,i+.43,e+.03,e+.045,[1,1,1]),n.amb.box(gt,...o(s-.3,s-.08),i+.03,i+.17,e+.03,e+.045,[1,1,1])}n.det.box(gt,-s+.05,s-.05,t.y0-.12,t.y0+.14,e-.2,e+.06,v("#2a2e34"))}function Iy(n,t){let e=sf(),{L:i,W:s,H:r,y0:o,wy:a}=n,l=t.kind,c=t.cl,h=-i/2,p=v("#12161b"),f=v("#263544"),u=v(c[0]),d=af(91+i*10|0),x=e.det,m=a[0],g=v(c[1]||c[0]),E=v(c[2]||c[1]||c[0]),F=l==="ord"?N=>N<m-.3?u:g:n.st?N=>N<m-.35?E:u:()=>u,D=l==="ord"||l==="ecity"?g:j(u,nf(c[0])>.6?.97:1.12);K0(n,e,i,F,D,F,!0),Q0(e,n,i);let U=[a].concat(n.wy2?[n.wy2]:[]),R=(n.w[1]-n.w[0])/n.n,b=!!n.wy2,T=t.ac||b;for(let N of[1,-1])for(let[k,M]of U){let C=(G,q,ut,bt,it,Tt,mt)=>Oc(G,N,q,h+ut,h+bt,it,Tt,mt),X=(G,q)=>N<0&&n.dr.find(ut=>q>ut[0]-.02&&G<ut[1]+.02),O=(G,q)=>{if(n.strip||C(x,s+.006,G-.04,q+.04,k-.05,M+.05,p),C(e.gls,s+.012,G,q,k,M,j(f,.85+d()*.4)),C(e.glow,s+.024,G,q,k,M,j([1,.82,.52],.45+d()*.45)),!b&&d()<.8){let ut=Lt(G,q,.35+d()*.3),bt=j(v(rn(zi,d)),.62),it=j(v(rn(ai,d)),.5),Tt=k+(M-k)*.42;C(x,s+.016,ut-.2,ut+.2,k,Tt-.02,it),C(x,s+.016,ut-.1,ut+.1,Tt,Tt+.25,bt),C(x,s+.018,ut-.11,ut+.11,Tt+.17,Tt+.27,j(p,1.3))}if(T){let ut=j(v(b?"#8a5a3a":l==="ac"?"#3d5f94":"#4a6a5a"),.7);C(x,s+.02,G,G+(q-G)*.16,k,M,ut),C(x,s+.02,q-(q-G)*.16,q,k,M,ut)}if(n.bars){C(x,s+.02,(G+q)/2-.02,(G+q)/2+.02,k,M,v("#b9c0c8"));for(let ut of[.22,.4])C(x,s+.02,G,q,k+(M-k)*ut,k+(M-k)*ut+.025,v("#b9c0c8"))}};if(n.strip)for(let[G,q]of N>0?[[n.nose[0],n.w[1]]]:[[n.nose[0],n.dr[0][0]]].concat(n.dr.map((ut,bt)=>[ut[1],n.dr[bt+1]?n.dr[bt+1][0]:n.w[1]])))q-G>.05&&C(x,s+.006,G,q,k-.07,M+.07,p);for(let G=0;G<n.n;G++){let q=n.w[0]+G*R+.05,ut=n.w[0]+(G+1)*R-.05,bt=X(q,ut);bt?bt[0]-q>.35?O(q,bt[0]-.06):ut-bt[1]>.35&&O(bt[1]+.06,ut):O(q,ut)}let z=n.nose[0]*.8,I=(N<0?n.dr[0][0]:n.w[0])-.08;I-z>.4&&k===m&&(C(x,s+.01,z,I,k-.05,M+.05,p),C(e.gls,s+.016,z+.05,I-.05,k,M,f))}let $=Math.min(a[1]+.16,r-.34);e.doors=[];for(let[N,k]of n.dr){let M=h+N,C=h+k,X=(G,q,ut,bt,it,Tt,mt)=>Oc(G,-1,q,ut,bt,it,Tt,mt),O=k-N,z=Math.max(1,Math.round((n.fl-o)/.28));X(x,s+.026,M-.05,C+.05,o-.02,$+.05,v("#31363d")),X(x,s+.029,M,C,o,$,v("#0b0d10"));for(let G=0;G<z;G++)X(x,s+.031,M,C,o+G*(n.fl-o)/z+.2,o+G*(n.fl-o)/z+.25,v("#9aa1a9"));X(e.glow,s+.033,M,C,o,$,[.5,.42,.28]);let I=(G,q)=>{let ut=new Ve,bt=l==="ord"||n.van?n.st?E:u:p,it=n.van||n.bars?m:.75,Tt=(mt,Ct,Ut,at,Dt,Z,ot)=>ut.box(gt,Ut,at,mt,Ct,q>0?Dt:-Z,q>0?Z:-Dt,ot);return Tt(o+.02,$,-.025,.025,0,G,bt),Tt(it+.05,$-.1,-.035,-.025,.09,G-.09,f),Tt(o+.14,Math.max(o+.3,it-.12),-.035,-.025,.09,G-.09,n.van||n.bars?j(bt,.85):f),Tt(it-.02,it+.4,-.07,-.035,G-.12,G-.09,v("#f2c230")),ut};O>1.05?e.doors.push([M,I(O/2-.01,1),1],[C,I(O/2-.01,-1),-1]):e.doors.push([M,I(O,1),1])}e.gate=n.dr.map(([N,k])=>h+(N+k)/2);let Y=(N,k,M,C,X)=>x.box(gt,-N,N,r-.02,r+k,h+M,h+C,X),B=v("#8b929b");if(n.carrier||n.rack){let N=i*(n.carrier?.42:n.van?.4:.24),k=i-.35,M=s-.14,C=n.carrier?.32:.26,X=n.carrier?B:p;for(let I of[.1,C]){for(let G of[1,-1])x.box(gt,G*M-.02,G*M+.02,r+I-.04,r+I,h+N,h+k,X);for(let G of[N,k])x.box(gt,-M,M,r+I-.04,r+I,h+G-.02,h+G+.02,X)}for(let I=N;I<=k+.01;I+=(k-N)/6){for(let G of[1,-1])x.box(gt,G*M-.02,G*M+.02,r-.08,r+C,h+I-.02,h+I+.02,X);x.box(gt,-M,M,r+.06,r+.1,h+I-.03,h+I+.03,X)}let O=["#7a3434","#2f4a6a","#4c6b3c","#8a6a2f","#3d3a36","#a0522d"];for(let I=N+.2;I<k-.7;){let G=.5+d()*.5;if(d()<(n.carrier?.45:.8)){let q=-M+.12+d()*.5;x.box(gt,q,Math.min(M-.08,q+.6+d()*.6),r+.1,r+.32+d()*.34,h+I,Math.min(h+k-.05,h+I+G),v(rn(O,d)))}I+=G+.08}let z=i/2+.05;for(let I of[.35,.75])x.box(gt,I-.02,I+.02,o+.6,r+.1,z-.02,z+.03,X);for(let I=o+.75;I<r;I+=.32)x.box(gt,.35,.75,I,I+.035,z-.01,z+.03,X)}if(n.tanks){for(let N of[-.75,-.25,.25,.75])x.box(gt,N-.2,N+.2,r,r+.32,-2.4,2,j(v("#d3d8dd"),N>0?1:.95));x.box(gt,-1,1,r-.02,r+.12,-2.6,2.2,B)}if(n.pod){let N=v(n.pod);Y(s-.2,.34,i*.18,i*.46,N),Y(s-.2,.34,i*.5,i*.76,N);for(let k of[1,-1])for(let M of[.2,.52])for(let C=0;C<4;C++)Oc(x,k,s-.19,h+i*M+C*.7,h+i*M+C*.7+.5,r+.08,r+.26,p)}else t.ac&&!n.van&&(Y(s-.35,.24,i*.4,i*.66,j(D,.94)),Y(s-.5,.1,i*.12,i*.2,j(D,.9)));if(n.bull){for(let N of[-.5,0,.5])x.box(gt,N-.03,N+.03,o-.1,o+.75,h-.2,h-.14,p);for(let N of[.1,.45,.75])x.box(gt,-s+.2,s-.2,o+N-.03,o+N+.03,h-.2,h-.14,p)}n.batt&&x.box(gt,-s+.1,s-.1,o-.1,o+.03,-1.2,1.5,v("#39424d")),rf(e,n,i/2,o+.25);{let N=i/2+.012,k=s-.42;x.quad([-k,m+.05,N],[k,m+.05,N],[k,a[1],N],[-k,a[1],N],p),e.gls.quad([-k+.06,m+.1,N+.006],[k-.06,m+.1,N+.006],[k-.06,a[1]-.05,N+.006],[-k+.06,a[1]-.05,N+.006],f),e.tx.add([-.3,o+.7,N+.01],[.3,o+.7,N+.01],[.3,o+.88,N+.01],[-.3,o+.88,N+.01],Tr(0))}if(!n.van){let N=r-.36,k=r-.1,M=e.front,C=Math.min(.95,s-.35),X=M(N)-.04,O=(z,I,G,q,ut,bt)=>z.quad([I,G,ut],[-I,G,ut],[-I,q,ut],[I,q,ut],bt);x.box(gt,-C-.06,C+.06,N-.03,k+.03,X+.004,X+.5,p),e.led=[[C,N,X],[-C,N,X],[-C,k,X],[C,k,X]]}return e.wh=n.ax.map((N,k)=>({z:h+N,x:s-.15,dual:n.dual[k]})),[{o:e,L:i,off:0,h:i*.28}]}function Py(n,t,e){let{L:i,W:s,H:r,y0:o,cab:a}=n,l=t.kind,c=t.cl,h=!!n.tr,p=h?6.1:i,f=v("#1b1e23"),u=v("#3a3f47"),d=v("#b9c0c8"),x=v(c[2]||"#f28c28"),m=-p/2,g=sf(),E=sf(),F=m+a/2;K0(n,E,a,()=>x,j(x,1.05),()=>j(x,.85),!1),Q0(E,n,a,l==="truck"?v("#c0392b"):null);for(let B of["body","det","gls","glow","lamp","tail","amb"]){let N=E[B],k=g[B];for(let M=0;M<N.p.length;M+=3)k.p.push(N.p[M],N.p[M+1],N.p[M+2]+F);for(let M of N.n)k.n.push(M);for(let M of N.c)k.c.push(M)}let D=g.det;for(let B of[1,-1]){let N=(k,M,C,X,O,z,I)=>Oc(k,B,M,C,X,O,z,I);N(D,s+.008,m+.42,m+a-.4,n.wy[0]-.05,n.wy[1]+.05,f),N(g.gls,s+.014,m+.48,m+a-.46,n.wy[0],n.wy[1],v("#2b3b4a"));for(let k of[m+.4,m+a-.4])N(D,s+.008,k,k+.03,o+.1,n.wy[1],j(x,.6));D.box(gt,...B>0?[s,s+.12]:[-s-.12,-s],o-.15,o-.08,m+.5,m+1.1,d),N(D,s+.008,m+.36,m+a-.1,o+.5,o+.56,l==="truck"?v("#f2c230"):j(x,.75))}for(let B of[-.45,.45])D.box(gt,B-.07,B+.07,.72,.95,m+.6,p/2-.1,u);if(D.box(gt,s-.62,s-.06,.42,.92,m+a+.25,m+a+1.35,d),D.box(gt,-s+.06,-s+.55,.45,.9,m+a+.25,m+a+.95,u),g.wh=n.ax.map((B,N)=>({z:m+B,x:s-.14,dual:n.dual[N]})),l==="truck"){let B=m+a+.12,N=i/2,k=1.02,M=2.75,C=7,X=(N-B)/C,O=v(c[0]),z=v("#f2c230"),I=v("#c0392b");D.box(gt,-s,s,k-.14,k,B,N,v("#2a7a3a")),g.body.box(gt,-s+.03,s-.03,k,M,B,N,O);for(let q of[1,-1]){let ut=(bt,it)=>q>0?[s-.03+bt,s-.03+it]:[-s+.03-it,-s+.03-bt];for(let bt=0;bt<=C;bt++){let it=B+bt*X;D.box(gt,...ut(0,.05),k,M+.04,Math.max(B,it-.05),Math.min(N,it+.05),z)}for(let bt of[k+.02,k+.58,k+1.14,M-.06])D.box(gt,...ut(0,.045),bt,bt+.08,B,N,bt>M-.1?I:z);for(let bt=0;bt<C;bt++)for(let it=0;it<3;it++){let Tt=B+(bt+.5)*X,mt=k+.36+it*.56,Ct=.16,Ut=q*(s-.012);ns(D,[Ut,mt-Ct,Tt],[Ut,mt,Tt+Ct],[Ut,mt+Ct,Tt],[Ut,mt,Tt-Ct],(bt+it)%2?z:I,[0,mt,Tt])}}let G=v(t.load||"#66793a");for(let q=0;q<6;q++){let bt=Lt(B+.06,N-.1,q/6),it=Lt(B+.06,N-.1,(q+1)/6),Tt=mt=>.62*Math.sqrt(nn(Math.min(mt,1-mt)*4.8+.15));for(let mt=0;mt<9;mt++){let Ct=ot=>{let It=Math.PI*ot/9;return[-Math.cos(It)*(s-.02),Math.pow(Math.sin(It),.6)]},Ut=Ct(mt),at=Ct(mt+1),Dt=Tt(q/6),Z=Tt((q+1)/6);ns(g.body,[Ut[0],M+Ut[1]*Dt,bt],[at[0],M+at[1]*Dt,bt],[at[0],M+at[1]*Z,it],[Ut[0],M+Ut[1]*Z,it],j(G,.9+.16*((q+mt)%2)),[0,1.5,(bt+it)/2])}}for(let q of[B+.06,N-.1])g.body.box(gt,-s+.1,s-.1,M-.1,M+.22,q-.02,q+.02,j(G,.85));return D.box(gt,-s+.05,s-.05,r-.02,r+.42,m+.35,m+.5,I),g.tx.add([s-.14,r+.05,m+.34],[-s+.14,r+.05,m+.34],[-s+.14,r+.36,m+.34],[s-.14,r+.36,m+.34],Tr(1)),D.box(gt,-s+.02,s-.02,k+.05,M,N-.02,N+.03,z),D.box(gt,-s+.12,s-.12,k+.62,M-.1,N+.03,N+.04,O),g.tx.add([-s+.15,k+.14,N+.045],[s-.15,k+.14,N+.045],[s-.15,k+.56,N+.045],[-s+.15,k+.56,N+.045],Tr(0)),g.tx.add([-.7,k+1.02,N+.045],[.7,k+1.02,N+.045],[.7,k+1.42,N+.045],[-.7,k+1.42,N+.045],Tr(2)),rf(g,{...n,y0:.72},N,.56,1.1),[{o:g,L:p,off:0,h:2.6}]}D.box(gt,-.5,.5,.95,1.12,m+3.9,m+5.1,f),D.box(gt,-s+.1,s-.1,r,r+.7,m+.9,m+1.9,j(x,1.02)),rf(g,{...n,y0:.72},p/2,.6,1.1);let U=sf(),R=U.det,b=n.tr,T=-b/2,$=b/2;for(let B of[-.5,.5])R.box(gt,B-.09,B+.09,.98,1.24,T+.2,$-.05,u);let Y=n.tx.map(B=>T+B);for(let B of[1,-1]){let N=(k,M)=>B>0?[k,M]:[-M,-k];for(let k of[.62,.85])R.box(gt,...N(s-.085,s-.035),k,k+.08,T+3.4,Y[0]-.75,d);R.box(gt,...N(.64,.76),.2,1,T+2.6,T+2.75,u);for(let k of Y)R.box(gt,...N(s-.42,s),1.1,1.14,k-.6,k+.6,f)}if(l==="cont"){let B=v(c[0]),N=1.28,k=3.98,M=1.22,C=(O,z,I)=>O>0?[M+z,M+I]:[-M-I,-M-z];U.body.box(gt,-M,M,N,k,T,$,B,j(B,1.12));let X=e?46:24;for(let O of[1,-1]){for(let G=0;G<X;G++){let q=T+.25+(G+.5)*(b-.5)/X;Oc(R,O,M+.02,q-.06,q+.06,N+.14,k-.14,j(B,.82))}for(let G of[T,$-.16])R.box(gt,...C(O,0,.03),N,k,G,G+.16,j(B,.7));for(let G of[N,k-.13])R.box(gt,...C(O,0,.03),G,G+.13,T,$,j(B,.7));let z=O>0?[1.9,-4.6]:[-4.6,1.9],I=O>0?[-1,-4.2]:[-4.2,-1];U.tx.add([O*(M+.034),2.75,z[0]],[O*(M+.034),2.75,z[1]],[O*(M+.034),3.6,z[1]],[O*(M+.034),3.6,z[0]],Tr(1)),U.tx.add([O*(M+.034),2.15,I[0]],[O*(M+.034),2.15,I[1]],[O*(M+.034),2.5,I[1]],[O*(M+.034),2.5,I[0]],Tr(2))}for(let O of[-.8,-.25,.25,.8])R.box(gt,O-.02,O+.02,N+.1,k-.1,$+.01,$+.05,d);R.box(gt,-.01,.01,N,k,$,$+.015,f)}else{let B=e?24:14,N=t.lpg?1.15:.98,k=t.lpg?1.15:1.22,M=1.32+N,C=v(c[0]),X=v(c[1]),O=[[T,.02],[T+.06,.62],[T+.22,.88],[T+.5,1],[$-.5,1],[$-.22,.88],[$-.06,.62],[$,.02]];for(let z=0;z<O.length-1;z++)for(let I=0;I<B;I++){let G=(it,Tt)=>{let mt=it/B*6.2832;return[Math.sin(mt)*k*O[Tt][1],M+Math.cos(mt)*N*O[Tt][1],O[Tt][0]]},q=it=>{let Tt=it/B*6.2832,mt=z<3?-.6:z>3?.6:0,Ct=1-Math.abs(mt)*.4;return[Math.sin(Tt)*Ct,Math.cos(Tt)*Ct,mt]},ut=Math.cos((I+.5)/B*6.2832),bt=ut<.02&&ut>-.4?X:C;U.body.squad(G(I,z),G(I,z+1),G(I+1,z+1),G(I+1,z),q(I),q(I),q(I+1),q(I+1),bt)}for(let z of[1,-1]){let I=z*(k+.02),G=z>0?[2.6,-2.6]:[-2.6,2.6],q=z>0?[$-.9,$-1.9]:[$-1.9,$-.9];U.tx.add([I*.99,M+.1,G[0]],[I*.99,M+.1,G[1]],[I*.93,M+.5,G[1]],[I*.93,M+.5,G[0]],Tr(1)),U.tx.add([I,M-.38,q[0]],[I,M-.38,q[1]],[I,M+.02,q[1]],[I,M+.02,q[0]],Tr(2))}for(let z=0;z<5;z++){let I=T+1+z*(b-2)/4;R.box(gt,-.8,.8,1.2,1.5,I-.08,I+.08,u)}if(!t.lpg){R.box(gt,-.3,.3,M+N-.02,M+N+.05,T+.6,$-.6,d);for(let z=0;z<4;z++)Qn(R,0,T+1.6+z*(b-3.2)/3,M+N,M+N+.16,.24,12,d,d)}for(let z of[-.22,.22])R.box(gt,z-.02,z+.02,1.2,M+N,$+.02,$+.06,d);for(let z=1.35;z<M+N;z+=.3)R.box(gt,-.22,.22,z,z+.03,$+.02,$+.06,d)}return rf(U,{...n,y0:.72},$,.6,1.15),U.tx.add([-.3,.9,$+.065],[.3,.9,$+.065],[.3,1.08,$+.065],[-.3,1.08,$+.065],Tr(0)),U.wh=Y.map(B=>({z:B,x:s-.14,dual:1})),[{o:g,L:p,off:i/2-p/2,h:1.6},{o:U,L:b,off:-i/2+b/2,h:3.4}]}function Fc(n,t,e,i){let s=v("#15181c"),r=v("#27313d"),o=(f,u,d)=>{for(let x of f)for(let m of[d,-d])n.box(t,x-u,x+u,0,u*2,m-.1,m+.1,s)},a=["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520","#f4f4f2","#8a1f2b"],l=v(rn(a,e)),c=(f,u,d)=>{for(let x of[u,-u])n.box(t,f-.02,f+.02,d,d+.14,x-.1,x+.1,v("#d8322b"))};if(i==="auto"){let f=v("#e9c21d"),u=v("#2c7a3a");return n.box(t,-1.25,1.2,.35,1,-.62,.62,u),n.box(t,-1.2,.75,1,1.72,-.6,.6,f),n.box(t,.72,1.05,1.02,1.6,-.5,.5,r),n.box(t,-1,.5,1.12,1.6,-.62,.62,r),o([-.8],.24,.5),n.box(t,.76,1.24,0,.48,-.07,.07,s),c(-1.26,.45,.6),[1.22,.3,.75]}if(i==="scoot"){n.box(t,-.75,.6,.35,.75,-.13,.13,l),n.box(t,.45,.65,.5,1.05,-.1,.1,l),n.box(t,.45,.52,1,1.06,-.35,.35,s);for(let f of[-.65,.68])n.box(t,f-.28,f+.28,0,.56,-.06,.06,s);return n.box(t,-.35,.05,.78,1.35,-.22,.22,v(rn(ai,e))),n.box(t,-.28,0,1.38,1.66,-.13,.13,v(rn(["#23272d","#c0392b","#eceff1"],e))),n.box(t,-.1,.35,.6,.8,-.2,.2,v("#2b3240")),e()<.5&&(n.box(t,-.75,-.4,.8,1.35,-.2,.2,v(rn(ai,e))),n.box(t,-.7,-.44,1.38,1.62,-.12,.12,v("#1c1a1a"))),[.66,0,.85]}if(i==="car"||i==="jeep"){let f=i==="jeep",u=f?.25:0,d=f?2.15:1.95;n.box(t,-d,d,.3+u*.3,.9+u,-.82,.82,l);let x=[[-d+.15,.9+u],[d-.95,.9+u],[d-1.55,1.45+u*1.4],[-d+(f?.2:.7),1.45+u*1.4]],m=(E,F)=>ee(t,x[E][0],x[E][1],F*(E<2?.76:.66)),g=ee(t,0,1.1,0);return ns(n,m(0,1),m(1,1),m(2,1),m(3,1),r,g),ns(n,m(0,-1),m(1,-1),m(2,-1),m(3,-1),r,g),ns(n,m(1,-1),m(1,1),m(2,1),m(2,-1),r,g),ns(n,m(0,-1),m(0,1),m(3,1),m(3,-1),r,g),ns(n,m(3,-1),m(3,1),m(2,1),m(2,-1),l,g),o([-d+.7,d-.75],f?.36:.31,.76),c(-d-.01,.62,.62+u),[d+.01,.6,.62+u]}if(i==="van")return n.box(t,-2.3,1.9,.35,2,-.85,.85,l),n.box(t,1.9,2.35,.35,1.2,-.82,.82,l),n.box(t,1.9,1.96,1.2,1.85,-.75,.75,r),n.box(t,-2.1,1.7,1.2,1.75,-.865,.865,r),o([-1.5,1.5],.34,.78),c(-2.31,.7,.7),[2.36,.6,.7];if(i==="bus"){let f=rn([["#b8322c","#efe6d0"],["#f4f4f2","#2e86c1"],["#f4f4f2","#ee7d1f"],["#b8322c","#efe6d0"]],e);n.box(t,-5.4,5.4,.45,1.45,-1.22,1.22,v(f[0])),n.box(t,-5.4,5.4,1.45,3.05,-1.22,1.22,v(f[1])),n.box(t,-5.1,4.6,1.55,2.4,-1.235,1.235,r);for(let u=0;u<7;u++)n.box(t,-5+u*1.4,-4.9+u*1.4,1.55,2.4,-1.245,1.245,v(f[1]));return n.box(t,5.4,5.43,1.4,2.6,-1.1,1.1,r),o([-3.2,3],.48,1.08),c(-5.41,1,.8),[5.42,.9,.75]}let h=v(rn(["#1f5fa8","#b8382e","#3c8a57","#e0a63a","#8c949e","#d9dde2"],e)),p=v(rn(["#d97a1e","#eceff1","#c0392b","#2e6fb0"],e));if(e()<.3){for(let f=0;f<8;f++){let u=f/8*6.2832,d=(f+1)/8*6.2832,x=(m,g)=>ee(t,g,1.95+Math.cos(m)*.9,Math.sin(m)*1.1);ns(n,x(u,-4),x(d,-4),x(d,1.4),x(u,1.4),j(v("#d9dde2"),.9+.1*(f%2)),ee(t,-1.3,1.95,0))}n.box(t,-4.02,-3.98,1.2,2.7,-.8,.8,v("#c9ced4")),n.box(t,-4,1.5,.8,1.05,-.6,.6,s)}else n.box(t,-4,1.5,.95,2.9+e()*.6,-1.15,1.15,h),n.box(t,-4,1.5,.78,.95,-1.1,1.1,s),n.box(t,-4.02,-4,1.1,2.6,-1,1,j(h,.8));return n.box(t,1.6,3.5,.6,2.6,-1.12,1.12,p),n.box(t,3.5,3.53,1.6,2.4,-1,1,r),n.box(t,2.2,3.2,1.65,2.35,-1.135,1.135,r),o([-3.1,-1.9,2.6],.48,1),c(-4.02,.9,.8),[3.52,.8,.9]}var of=55,q0=n=>n<0||Ke(n,44)<.15?null:{s:(n+.15+Ke(n,41)*.6)*of,l:Ke(n,42)<.6},ba=(n,t="#0b6b3a",e=512,i=192)=>ps(e,i,s=>{s.fillStyle=t,s.fillRect(0,0,e,i),s.strokeStyle="#ffffff",s.lineWidth=i*.03,s.strokeRect(i*.05,i*.05,e-i*.1,i*.9),s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle",n.forEach((r,o)=>io(s,r,e/2,i*(o+.5+.12)/(n.length+.24),e-i*.3,i*.72/n.length))}),Ly=(n,t,e)=>ps(96,128,i=>{i.fillStyle="#f4f2ea",i.fillRect(0,0,96,128),i.fillStyle=e,i.fillRect(0,0,96,44),i.fillStyle="#1b1b1e",i.textAlign="center",i.textBaseline="middle",io(i,n,48,66,86,20),io(i,String(t),48,102,80,36)}),Dy=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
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
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`,Ny={vb:{p:1.98,w:1.74,h:.43,r:.13,wl:"#ece9e2",fr:"#23272e",st:"#2d568c",s2:"#d98a35",fl:"#6b7078",seat:"chair",blind:"#b9b4a8"},ac:{p:1.72,w:1.36,h:.36,r:.1,wl:"#e8e0cf",fr:"#3b3f46",st:"#3c5f8c",s2:"#f1ede3",fl:"#75695a",seat:"chair",cur:"#9a5140"},slp:{p:2.5,w:1.34,h:.42,r:.06,wl:"#ddd6bf",fr:"#8d949b",st:"#2c5f8e",fl:"#7a746a",seat:"berth",bars:[.17,.34,.51,.68],sill:1},emu:{p:1.72,w:1.34,h:.37,r:.06,wl:"#e2e6e1",fr:"#868e95",st:"#3d7d88",s2:"#3d7d88",fl:"#82867f",seat:"bench",bars:[.16,.32,.48],rail:1},metro:{p:2.1,w:1.84,h:.46,r:.17,wl:"#eef1f3",fr:"#23272e",st:"#b5bdc4",fl:"#8f959b",seat:"long",rail:1},coach:{p:1.85,w:1.72,r:.1,wl:"#dcdad5",fr:"#1f2329",st:"#4a3550",s2:"#f1ede3",fl:"#55504c",seat:"chair",cur:"#7a5a6a"},cbus:{p:1.6,w:1.46,r:.08,wl:"#dfe2e3",fr:"#2a2f36",st:"#2f6f8f",s2:"#2f6f8f",fl:"#6b7076",seat:"bench",rail:1},bus:{p:1.5,w:1.34,r:.06,wl:"#d9d4c6",fr:"#5b626a",st:"#8d3d36",s2:"#8d3d36",fl:"#6e675d",seat:"bench",bars:[.2,.38],mul:1},cab:{p:2.5,w:1.42,r:.1,h:.36,wl:"#9aa0a5",fr:"#23272e",st:"#3a3f47",fl:"#4c5056",seat:"",one:1}};function Uy(n,t,e,i){let s=Ny[n],r=new Ve,o=new Ve,a=new Ve,l=v(s.wl),c=v(s.fr),h=v(s.st),p=i?i[0]:e-s.h,f=i?i[1]:e+s.h,u=i?f+.34:e+1,d=i?Math.min(p-.75,e-1.1):e-1.28,x=-.3,m=.1,g=s.one?x-s.p/2:-5.2,E=s.one?x+s.p/2:3.1,F=(T,$,Y,B,N,k,M)=>r.box(gt,T,$,Y,B,N,k,M),D=(T,$,Y,B=[1,1,1,1])=>{let N=M=>j($,B[M]),k=r.c.length;r.quad(T[0],T[1],T[2],T[3],$,Y),[0,1,2,0,2,3].forEach((M,C)=>{let X=N(M);r.c[k+C*3]=X[0],r.c[k+C*3+1]=X[1],r.c[k+C*3+2]=X[2]})},U=T=>{let $=Math.sin(T*127.1+3.7)*43758.5453;return $-Math.floor($)},R=(T,$)=>{let Y=s.r+$,B=[],N=s.w/2+$,k=p-$,M=f+$;for(let[C,X,O]of[[T+N-Y,M-Y,0],[T-N+Y,M-Y,1],[T-N+Y,k+Y,2],[T+N-Y,k+Y,3]])for(let z=0;z<=6;z++){let I=(O+z/6)*Math.PI/2;B.push([C+Math.cos(I)*Y,X+Math.sin(I)*Y])}return B},b=(T,$,Y)=>{let B=$*(t-m),N=$*t,k=R(T,0),M=R(T,.028),C=T-s.p/2,X=T+s.p/2,O=p-.16,z=f+.13,I=k.length,G=[-$,0,0],q=bt=>{let it=Math.floor(bt/7);return[it===0||it===3?X:C,it<2?z:O]};for(let bt=0;bt<I;bt++){let it=(bt+1)%I,Tt=M[bt],mt=M[it],Ct=q(bt),Ut=q(it);D([[B,Tt[1],Tt[0]],[B,mt[1],mt[0]],[B,Ut[1],Ut[0]],[B,Ct[1],Ct[0]]],l,G,[.97,.97,.84,.84]);let at=k[bt],Dt=k[it],Z=B-$*.012;D([[Z,at[1],at[0]],[Z,Dt[1],Dt[0]],[Z,mt[1],mt[0]],[Z,Tt[1],Tt[0]]],c,G,[1.15,1.15,.95,.95]),D([[Z,Tt[1],Tt[0]],[Z,mt[1],mt[0]],[B,mt[1],mt[0]],[B,Tt[1],Tt[0]]],c,G,[.8,.8,.8,.8]);let ot=(at[1]+Dt[1])/2,It=ot<e-.2?1.12:ot>e+.2?.62:.86;D([[Z,at[1],at[0]],[Z,Dt[1],Dt[0]],[N,Dt[1],Dt[0]],[N,at[1],at[0]]],ci(l,c,.35),G,[It*.85,It*.85,It,It])}D([[B,d,C],[B,d,X],[B,O,X],[B,O,C]],j(l,.9),G,[.5,.5,.9,.9]),D([[B,z,C],[B,z,X],[B-$*.04,u-.18,X],[B-$*.04,u-.18,C]],l,G,[.84,.84,.78,.78]);let ut=B-$*(s.sill?.07:.045);if(r.box(gt,Math.min(ut,B),Math.max(ut,B),O+.06,O+.085,C,X,j(l,.98)),!!Y){if(s.bars)for(let bt of s.bars){let it=p+bt;r.box(gt,t-.047,t-.037,it,it+.01,T-s.w/2,T+s.w/2,v("#9aa2a9"))}if(s.mul&&r.box(gt,t-.07,t-.03,p,f,T+s.w*.24,T+s.w*.24+.03,c),s.blind&&(F(t-m-.02,t-m+.03,f-.085,f+.05,T-s.w/2-.02,T+s.w/2+.02,v(s.blind)),F(t-m-.026,t-m+.036,f-.1,f-.085,T-s.w/2-.02,T+s.w/2+.02,j(v(s.blind),.8))),s.cur){let bt=v(s.cur);F(t-m-.075,t-m-.06,f+.07,f+.085,C,X,v("#b9b2a2"));for(let it of[-1,1]){let Ct=T+it*(s.w/2+.03);for(let Ut=0;Ut<9;Ut++){let at=Ct-it*Ut*.17/9,Dt=Ct-it*(Ut+1)*.17/9,Z=t-m-.04-(Ut%2?.045:0),ot=t-m-.04-(Ut%2?0:.045),It=Ut%2?1.02:.74;D([[Z,p-.08,at],[ot,p-.08,Dt],[ot,f+.08,Dt],[Z,f+.08,at]],bt,[-1,0,0],[It*.82,It*.82,It,It])}}}if(!s.bars){let bt=t-.03,it=(Tt,mt)=>[bt,Lt(p,f,mt),T+s.w*(Tt-.5)];for(let[Tt,mt,Ct]of[[.62,.1,.5],[.75,.035,.36]])o.quad(it(Tt,0),it(Tt+mt,0),it(Tt+mt+.16,1),it(Tt+.16,1),[Ct,Ct,Ct],[-1,0,0]);for(let Tt=0;Tt<70;Tt++){let mt=T+(U(Tt+T*9)-.5)*s.w,Ct=p+U(Tt*3.1+5)*(f-p),Ut=.012+U(Tt*7.7)*.05,at=.0028+U(Tt*1.9)*.003,Dt=.5+U(Tt*5.3)*.4;for(let Z of[0,f-p])a.quad([bt-.004,Ct+Z,mt],[bt-.004,Ct+Z,mt+at],[bt-.004,Ct+Z+Ut,mt+at+Ut*.5],[bt-.004,Ct+Z+Ut,mt+Ut*.5],[Dt,Dt,Dt],[-1,0,0])}}}};if(s.one)b(x,1,1),D([[t-m,u,g],[t-m,u,E],[t-1.5,u+.06,E],[t-1.5,u+.06,g]],j(l,.8),[0,-1,0]);else{for(let B=-2;B<=1;B++){let N=x+B*s.p;if(N-s.p/2<E&&N+s.p/2>g-s.p)for(let k of[1,-1])b(N,k,k>0)}let T=x-2.5*s.p,$=x+1.5*s.p,Y=t-m;D([[-Y,d,T],[Y,d,T],[Y,d,$],[-Y,d,$]],v(s.fl),[0,1,0],[.6,.6,.8,.8]);for(let B of[1,-1])D([[B*(Y-.04),u-.18,T],[B*(Y-.04),u-.18,$],[B*(Y-.36),u,$],[B*(Y-.36),u,T]],l,[0,-1,0],[.8,.8,.9,.9]);D([[-Y+.36,u,T],[Y-.36,u,T],[Y-.36,u,$],[-Y+.36,u,$]],l,[0,-1,0],[.9,.9,.96,.96]);for(let B of[-Y*.42,Y*.42])D([[B-.05,u-.006,T],[B+.05,u-.006,T],[B+.05,u-.006,$],[B-.05,u-.006,$]],[1.25,1.22,1.12],[0,-1,0]);for(let[B,N]of[[T,1],[$,-1]]){D([[-Y,d,B],[Y,d,B],[Y,u,B],[-Y,u,B]],l,[0,0,N],[.6,.6,.86,.86]);let k=B+N*.01;D([[-.36,d,k],[.36,d,k],[.36,d+1.95,k],[-.36,d+1.95,k]],c,[0,0,N],[1.5,1.5,1.9,1.9]),D([[-.2,d+1,k+N*.01],[.2,d+1,k+N*.01],[.2,d+1.75,k+N*.01],[-.2,d+1.75,k+N*.01]],v("#9fb4c4"),[0,0,N])}if(s.seat==="chair"||s.seat==="bench"){let B=s.seat==="bench",N=B?.98:1.17,k=B?1.05:1,M=[[t-m-.5,t-m-.06],[t-m-.98,t-m-.54]],C=v(s.s2),X=M.concat(M.map(([O,z])=>[-z,-O])).filter(([O,z])=>t>1.45||Math.abs(O+z)/2>.3);for(let O=1;O<5;O++){let z=.12-k*O-.06;if(z<T+.3)break;for(let[I,G]of X){F(I,G,d+.38,d+N-.1,z-.09,z,h);for(let ut=0;ut<16;ut++){let bt=ut/16,it=(ut+1)/16,Tt=(1-Math.sqrt(1-bt*bt))*.62;F(I+Tt*.16,G-Tt*.16,d+N-.1+bt*.1,d+N-.1+it*.1,z-.085,z-.005,h)}B?F(I+.02,G-.02,d+N+0,d+N+.03,z-.07,z-.04,v("#b7bec4")):(F(I+.05,G-.05,d+N-.24,d+N-.02,z-.095,z+.006,C),F(I+.06,G-.06,d+.66,d+.9,z,z+.022,v("#70757c")),F(I+.18,G-.18,d+.9,d+.925,z,z+.03,c),F(I+.04,G-.04,d+.42,d+.6,z,z+.016,j(h,.7))),F(I,G,d+.36,d+.46,z-.56,z-.08,j(h,.9))}}for(let[O,z]of M)F(O,z,d+.36,d+.46,-.1,.5,j(h,.95));for(let[O,z]of X)F(O,z,d+.4,d+N-.1,.62,.72,h)}if(s.seat==="berth")for(let B of[1,-1])for(let N of[-1.5,1]){let k=B>0?t-m-1.75:-t+m,M=B>0?t-m:-t+m+.62;if(B<0&&N<0)continue;let C=N<0?1:-1,X=(O,z)=>C>0?[N+O,N+z]:[N-z,N-O];F(k,M,d,u-.02,N-.03,N+.03,j(l,.95)),F(k+.05,M-.02,d+.62,d+1.12,...X(.03,.1),h),F(k+.05,M-.02,d+.36,d+.46,...X(.03,.62),h),F(k+.05,M-.02,d+1.66,d+1.73,...X(.03,.66),h),F(k+.05,M-.02,d+1.64,d+1.66,...X(.03,.68),v("#9aa2a9")),F(k+.06,k+.085,d+1.66,u,...X(.6,.62),v("#9aa2a9"))}if(s.seat==="long")for(let B of[1,-1]){let N=B>0?t-m-.46:-t+m,k=B>0?t-m:-t+m+.46,M=B>0?k-.07:N,C=B>0?k:N+.07;F(N,k,d+.4,d+.45,-1.55,1.4,h),F(M,C,d+.45,p-.2,-1.55,1.4,h);for(let O=-1.1;O<1.4;O+=.46)F(M-(B>0?.004:0),C+(B>0?0:.004),d+.45,p-.2,O-.006,O+.006,j(h,.6));let X=B*(t-m-.5);F(X-.017,X+.017,d,u,-1.6,-1.566,v("#d3d9de")),F(X-.017,X+.017,d,u,1.45,1.484,v("#d3d9de"))}if(s.rail)for(let B of[1,-1]){let N=B*(t-m-.3),k=u-.3,M=v("#d3d9de"),C=v(n==="metro"?"#e8a23a":"#e9ecee");F(N-.015,N+.015,k,k+.03,T,$,M);for(let X=-4.3;X<2.4;X+=.42){F(N-.01,N+.01,k-.13,k,X-.014,X+.014,v("#4b5057"));for(let O of[-.052,.04])F(N-.008,N+.008,k-.25,k-.13,X+O,X+O+.012,C);F(N-.008,N+.008,k-.26,k-.246,X-.052,X+.052,C),F(N-.008,N+.008,k-.142,k-.13,X-.052,X+.052,C)}}if(s.sill){let B=d+.8,N=-.95,k=v("#b9c0c6");F(t-m-.34,t-m,B,B+.022,-1.12,-.5,v("#b8a98a")),Zn(r,t-m-.1,B+.02,N,.19,.034,.034,v("#8fbcd8")),Zn(r,t-m-.1,B+.21,N,.05,.03,.013,v("#8fbcd8")),Zn(r,t-m-.1,B+.26,N,.022,.016,.016,v("#2c6fb0")),Zn(r,t-m-.14,B+.02,-.68,.085,.026,.034,k)}}for(let T=0;T<r.n.length;T+=3){let $=r.n,Y=$[T+1]>.5?1.1:$[T+1]<-.5?.94:Math.abs($[T+2])>.5?.88:.95;for(let B=0;B<3;B++)r.c[T+B]*=Y}return{b:r,g:o,d:a,H:f-p,y0:p,y1:f}}var Y0=[[0,"Chase","Follow from behind"],[1,"Front","What the driver sees"],[8,"Back","What the guard sees, looking back down the line"],[5,"Window","Window seat. Press again for the other side"],[2,"Side","From the side"],[7,"Wheels","Down by the wheels"],[6,"Passing","Stand beside the line and watch it go by"],[3,"Aerial","From the air"],[4,"Orbit","Turn all round it"]],Fy={auto:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M9 2v1M3 8h1M4.8 3.8l.7.7M13.2 3.8l-.7.7M8 19h9a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 8 13a3 3 0 0 0 0 6z"/></svg>',clear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 5v3M4.5 9l1.8 1.6M19.5 9l-1.8 1.6M8 21h8"/></svg>',rain:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 7 8a3 3 0 0 0 0 6zM8 18l-1 3M12.5 18l-1 3M17 18l-1 3"/></svg>',fog:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11h10a3 3 0 0 0 .3-6A5.5 5.5 0 0 0 7 6a2.5 2.5 0 0 0 0 5zM4 15h16M6 19h12"/></svg>'},Oy='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',By='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',ky='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',zy=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function _b(n){let t=n.get(),e=n.q,i=document.createElement("div");i.className="r3",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","3D ride: "+t.name),i.innerHTML=`<style>${Dy}</style><canvas tabindex="0" role="img" aria-label="3D view of the ride. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${zy(t.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-wx></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${Y0.map(([y,_,A])=>`<button type="button" data-c="${y}" aria-pressed="${!y}" title="${A}">${_}</button>`).join("")}</div></div>
   <div class="r3-h" aria-hidden="true">${e.phone?"Tap":"Click"} again to show the controls</div>
   <div class="r3-l" role="status">${n.road?"Building the road\u2026":"Building the line\u2026"}</div>`,document.body.appendChild(i);let s=y=>i.querySelector(y),r=s("canvas"),o;try{o=new $h({canvas:r,antialias:!e.saver,powerPreference:e.saver?"low-power":"default"})}catch(y){throw i.remove(),y}let a=n.unit?oy(n.unit):null,l=n.hsr||null,c=n.road||null,h=n.metro||l?10.4:0,p=c?0:a?a.n*(a.L+ts):n.rake?(n.rake.cars.length+1)*(ki+ts)+Os:16*(ds+To),f=c?-.3:-.9-h,u=c?wy:Z_,d=a,x=c?45:Math.max(n.metro?62:130,Math.min(n.rake&&n.rake.goods?170:300,p/2+9)),m=x;d&&(d.c=n.unit.c);let g=e.saver?.35:e.phone?.65:1,E=e.saver?720:1200,F=e.saver?360:600,D=E,U=F;c&&(c.K=Ma[c.kind]||Ma.ord,c.truck=!!c.K.truck,c.city=/city/.test(c.kind)),$_(n.livery&&n.livery.vb&&!n.rake&&!n.unit?"vb":l&&l.nose,l&&!l.semi,l&&l.dd),o.outputColorSpace=Li,o.shadowMap.enabled=!e.saver,o.shadowMap.type=go;let R=new ac,b=new Di(50,1,.3,4200);R.fog=new oc("#bcd3e6",220,e.saver?680:1080);let T=new xc("#dcebff","#8b8468",1.5),$=new fa("#fff2dc",2.6),Y=new vc("#fff3d6",0,220,.27,1,1);if(R.add(T,$,$.target,Y,Y.target),!e.saver){let y=e.phone?1024:2048;$.castShadow=!0,$.shadow.mapSize.set(y,y*2),$.shadow.bias=-6e-4,$.shadow.normalBias=.06,$.shadow.camera.near=10,$.shadow.camera.far=700}let B=e.saver?null:new fa("#000000",0),N=new Di(1,1,.01,.02),k=null;if(B){let y=e.phone?1024:2048,_=B.shadow,A=600;B.castShadow=!0,_.mapSize.set(y,y),_.bias=-.0012,_.normalBias=.5,_.autoUpdate=!1,Object.assign(_.camera,{near:10,far:1700,left:-A,right:A,bottom:-A,top:A}),_.camera.updateProjectionMatrix(),R.add(B,B.target),N.position.set(0,9e4,0),N.lookAt(0,1e5,1)}function M(){if(!B)return;let y=$.position.clone().sub($.target.position).normalize(),_=R.children.reduce((P,w)=>P+(w.userData.ch71?w.id:0),0);if(k&&k.n===_&&k.p.distanceTo(Ys)<45&&k.d.dot(y)>.99995)return;k={n:_,p:Ys.clone(),d:y},B.target.position.copy(Ys),B.position.copy(Ys).addScaledVector(y,800),B.shadow.needsUpdate=!0;let A=R.children.filter(P=>P.visible&&!P.isLight&&!P.userData.ch71);A.forEach(P=>P.visible=!1),$.shadow.autoUpdate=!1,o.render(R,N),$.shadow.autoUpdate=!0,A.forEach(P=>P.visible=!0)}let C={top:{value:new sn},hor:{value:new sn},sunC:{value:new sn},sd:{value:new Wt(0,1,0)},md:{value:new Wt(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}},X=new Sn(new mc(3800,32,20),new hs({uniforms:C,side:Ni,depthWrite:!1,fog:!1,defines:e.saver?{}:{CL:1},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));X.renderOrder=-10,X.frustumCulled=!1,R.add(X);let O=(()=>{let y=af(11),_=[];for(let w=0;w<900;w++){let Mt=y()*6.2832,Vt=.06+y()*.94,Nt=Math.sqrt(1-Vt*Vt);_.push(Math.cos(Mt)*Nt*3600,Vt*3600,Math.sin(Mt)*Nt*3600)}let A=new Kn;A.setAttribute("position",new gn(_,3));let P=new aa(A,new mo({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));return P.renderOrder=-9,P.frustumCulled=!1,P})();R.add(O);let z=(()=>{let y=new Kn,_=180,A=[],P=[];for(let Mt=0;Mt<=_;Mt++){let Vt=Mt/_*6.2832;if(A.push(Math.sin(Vt)*1500,-1,Math.cos(Vt)*1500,Math.sin(Vt)*1500,.2+bo(Math.cos(Vt)*5+20,Math.sin(Vt)*5+20),Math.cos(Vt)*1500),Mt<_){let Nt=Mt*2;P.push(Nt,Nt+1,Nt+2,Nt+1,Nt+3,Nt+2)}}y.setAttribute("position",new gn(A,3)),y.setIndex(P);let w=new Sn(y,new ui({color:"#88aaaa",fog:!1,side:Wi,depthWrite:!1}));return w.frustumCulled=!1,w.renderOrder=-8,w})(),I=(()=>{let y=z.geometry.attributes.position.array,_=[],A=[],P=180;for(let Vt=0;Vt<=P;Vt++){let Nt=y[Vt*6],W=y[Vt*6+2],et=y[Vt*6+4],Q=.6+.07*Er(Vt*1.3,5);if(_.push(Nt*.999,Math.min(et,Q),W*.999,Nt*.999,Math.max(et,Q*0+Math.min(et,Q)),W*.999),Vt<P){let lt=Vt*2;A.push(lt,lt+1,lt+2,lt+1,lt+3,lt+2)}}let w=new Kn;w.setAttribute("position",new gn(_,3)),w.setIndex(A);let Mt=new Sn(w,new ui({color:"#ffffff",fog:!1,side:Wi,depthWrite:!1}));return Mt.frustumCulled=!1,Mt.renderOrder=-7,Mt.visible=!1,Mt})();R.add(z,I);let G=_y(),q=Sy(),ut=new fs({vertexColors:!0}),bt=new ui({vertexColors:!0}),it=new fs({map:G}),Tt=new ra({color:"#3a4048"}),mt=new Ds({vertexColors:!0,roughness:.42,metalness:.08}),Ct=new ui({vertexColors:!0,transparent:!0,blending:Mr,depthWrite:!1,fog:!1}),Ut=new Ds({vertexColors:!0,roughness:.07,metalness:.35}),at=new ui({color:"#ffffff"}),Dt=new ui({color:"#4a1a1c"}),Z=new mo({map:q,color:"#ffe3a8",size:5,transparent:!0,blending:Mr,depthWrite:!1}),ot=new ui({color:"#ffca7a",transparent:!0,opacity:0,blending:Mr,depthWrite:!1}),It=new ui({color:"#ffffff"}),nt=new ui({vertexColors:!0,side:Wi}),Bt=new ui({color:"#ff3333"}),kt=new ui({color:"#ff3333"}),Xt=new ui({color:"#b0641c"}),Ht=[];if(G.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),!e.saver){let y=vy();mt.envMap=Ut.envMap=y,mt.roughness=.34}let Ft=[[-1e9,"nh2"]],Yt=null,$t="",Ot="",Et=1e3,V=[],qt=[],ie=null,pe=0,ae=[],Ae=[],me=[],xe=[],J=[],L=[],Pt=0,ue=/Mumbai|CSMT|Pune|Delhi|Howrah|Kolkata|Chennai|Bengaluru|Bangalore|Hyderabad|Secunderabad|Ahmedabad|Nagpur|Lucknow|Kanpur|Jaipur|Bhopal|Surat|Vadodara|Patna|Varanasi|Prayagraj|Agra|Thane|Dadar|Kalyan|Nashik|Solapur|Madgaon|Guwahati|Indore|Vijayawada|Itarsi|Jhansi|Gwalior|Ludhiana|Amritsar|Chandigarh|Coimbatore|Madurai|Ernakulam|Mangaluru|Bhubaneswar|Junction|Central|Terminus/,te=(y,_,A)=>!y.ps&&(_===0||_===A-1)?"term":ue.test(y.en)?"giant":y.ps?Ke(y.s|0,5)<.35?"mid":"small":"mid",ve={small:[],mid:[-4.7],giant:[-4.7,14.8,19.5],term:[-4.7,14.8,19.5]},Me={small:[[-6.6,-1.78,1],[6.48,9.6,0]],mid:[[-12.6,-6.48,1],[6.48,14.2,0]],giant:[[-14.6,-6.48,1],[6.48,13.02,2],[21.28,30,0]],term:[[-16.6,-6.48,1],[6.48,13.02,2],[21.28,30,0]]},se=y=>c&&Yi(y)==="bus"&&!(c.city||(Ze(y.s)||{}).cty);function le(){if(ie)return;ie=[],ae=[];let y=200;try{y=_e}catch{}if(h||V.forEach((_,A)=>{let P=!t.stops||t.stops[A];if(c){P&&se(_)&&ie.push([_.s-58,_.s-26,_.s+8,_.s+40,-16]);return}let w=Math.max(_.ph,y+20);_.in=w,P&&ve[_.tp].length&&ie.push([_.s-w-95,_.s-w-35,_.s+_.ph+35,_.s+_.ph+95,-4.7])}),!c&&!h)for(let _ of V.concat(qt))_.tp!=="small"&&ae.push([_.s-(_.in||_.ph)-110,_.s+_.ph+110,_.tp==="mid"?17:33,_.tp==="mid"?15:19])}function Re(y){le();let _=0;for(let A of ie)y>A[0]&&y<A[3]&&(_=Math.min(_,A[4]*dn(A[0],A[1],y)*(1-dn(A[2],A[3],y))));return _}function dt(y,_){return/CSMT|Chhatrapati|Victoria/i.test(_.en)?{k:"city",st:"gothic",wall:"#cdb38a",roof:"#5f7f63",pv:"#c9c2b4",cn:"#6b4f3a"}:_.tp==="term"||_.tp==="giant"&&/Central|Howrah|Junction|Jn\b/i.test(_.en)?{k:"city",st:"colonial",wall:"#b4553a",roof:"#6e3b2a",pv:"#c9c2b4",cn:"#7a2e2e"}:y&&y.cty?{k:"city",st:"flat",wall:"#d9dde0",roof:"#46607a",pv:"#bdbdb8",cn:"#2f6f8f"}:He(y,"sea")>.2||He(y,"lag")>.2?{k:"coast",st:"tile",wall:"#b5553a",roof:"#9a3b26",pv:"#c4b59c",cn:"#8a3a2a",rise:3.8}:He(y,"mt")>.25||y&&y.hs>1.6?{k:"hill",st:"hill",wall:"#8b7a66",roof:"#3f6b4a",pv:"#b9b2a6",cn:"#3f6b4a",rise:4.5}:y&&y.ex&&y.ex.some(A=>A[0]==="camel")?{k:"desert",st:"desert",wall:"#d8a866",roof:"#c08a4a",pv:"#d6c3a0",cn:"#b5743a"}:{k:"plain",st:"tile",wall:"#f0e4c8",roof:"#a6492f",pv:"#c9c2b4",cn:"#5b7f9d",rise:3}}let fe=["chai","vada","fruit","snack","juice","books"];function ne(y){if(c){if(se(y))return[12,20,28,36].map((Vt,Nt)=>({q:y.s+Vt,x:-29,y:0,k:["vada","chai","snack","fruit"][Nt]}));let Mt=Yi(y);return Mt==="food"||Mt==="truck"?[{q:y.s-7,x:-21.5,y:0,k:"chai"},{q:y.s+5,x:-21.5,y:0,k:"vada"}]:[]}let _={small:0,mid:3,giant:5,term:6}[y.tp]||0,A=Me[y.tp][0],P=y.ph||x,w=[];for(let Mt=0;Mt<_;Mt++)w.push({q:y.s<1?y.s+15+(P-25)*(Mt+.5)/_:y.s-P*.85+(P*.85+70)*(Mt+.5)/_,x:A[0]+1.5,y:.82,k:fe[((Ke(y.s|0,Mt+70)*6|0)+Mt)%6]});return w}function Pe(y,_,A,P,w){let Mt=v("#8a5a35"),Vt=v("#c9c9c9"),Nt=et=>v(et);if(P==="snack"||P==="books"){let et=Nt(P==="books"?"#2e6b3f":"#c0392b");if(y.box(A,-1,1,0,2.3,-1.4,1.4,Nt("#efe6d0")),y.box(A,-1.1,1.25,2.3,2.55,-1.55,1.55,et),y.box(A,1,1.3,.9,1,-1.4,1.4,Mt),y.box(A,1.02,1.04,2.32,2.52,-1.2,1.2,Nt("#f4f2ea")),P==="books")for(let Q=-1.2;Q<1.1;Q+=.22)y.box(A,.85,1,1.1,1.35+Ke(Q*9|0,3)*.15,Q,Q+.18,Nt(rn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#7a2e6a","#e8731f"],w)));else{_.box(A,1.01,1.02,1.2,2.1,-1.2,1.2,[1,.93,.75]);for(let Q=-1.1;Q<1.1;Q+=.3)y.box(A,1.05,1.2,1,1.18,Q,Q+.2,Nt(rn(["#f2c230","#e8731f","#c0392b","#2f6f8f"],w)))}return}let W={chai:"#1f5fa8",vada:"#c0392b",fruit:"#2f7d3a",juice:"#f2c230"}[P]||"#c0392b";y.box(A,-.6,.6,.75,.95,-1,1,Mt);for(let et of[-.9,.9])for(let Q of[-.5,.5])y.box(A,Q-.04,Q+.04,0,.75,et-.04,et+.04,Vt);if(y.box(A,-.05,.05,.95,2.3,-.05,.05,Vt),y.box(A,-1.1,1.1,2.3,2.4,-1.3,1.3,Nt(W)),y.box(A,-.8,.8,2.4,2.5,-.9,.9,Nt(W)),P==="chai"){y.box(A,-.2,.2,.95,1.4,.4,.8,Nt("#b8bcc2"));for(let et=-.6;et<.2;et+=.2)y.box(A,.3,.38,.95,1.05,et,et+.08,[.95,.85,.6])}else if(P==="vada"){y.box(A,-.35,.35,.95,1.1,.2,.85,Nt("#2a2a2a")),y.box(A,-.25,.25,1.08,1.12,.3,.75,Nt("#d9a23a"));for(let et=-.8;et<0;et+=.18)y.box(A,.2,.36,.95,1.03,et,et+.14,Nt("#c98a2e"))}else if(P==="fruit")for(let et=-.85;et<.8;et+=.34)for(let Q of[-.3,.2])y.box(A,Q-.2,Q+.2,.95,1.12,et,et+.3,Nt(rn(["#e8731f","#f2c230","#c0392b","#5aa02c","#7a2e6a"],w)));else{y.box(A,-.4,.1,.95,1.6,-.3,.4,Nt("#3f8a4a")),y.box(A,-.3,0,1.6,1.7,-.2,.3,Nt("#d0d0d0"));for(let et=.5;et<.9;et+=.15)y.box(A,.2,.3,.95,1.12,et,et+.1,[.85,.9,.4])}}function Te(y,_,A,P,w,Mt,Vt){let Nt=P.tp,W={small:[2.6,4,7],mid:[5.5,6,20],giant:[7,12,46],term:[9,15,64]}[Nt],et=Nt==="mid"&&Mt.k==="city",Q=W[0],lt=et?11:W[1],yt=et?34:W[2],vt=De(A,P.s-(Nt==="small"?6:18),w-Q-2.2,-.9),zt=v(Mt.wall),he=v(Mt.roof),oe=Mt.st;y.box(vt,-Q,Q,0,lt,-yt,yt,zt);let Ee=(de,Ue,un)=>{for(let xn=-yt+2;xn<yt-2;xn+=un)for(let Un=de;Un<lt-Ue;Un+=3.6)Xi(_,vt,Q+.04,1,Un,Un+1.9,xn,xn+Math.min(1.7,un-1),Vt()<.8?1:.3)};if(oe==="flat"){y.box(vt,-Q-.6,Q+1.4,lt,lt+.5,-yt-.6,yt+.6,he);for(let de=1.2;de<lt-1;de+=3.6)Xi(_,vt,Q+.04,1,de,de+2.6,-yt+1,yt-1,Vt()<.8?1:.4);y.box(vt,Q,Q+3.2,3.4,3.7,-8,8,he)}else if(oe==="gothic"){y.gable(vt,-Q-.6,Q+.6,lt,4,-yt-1,yt+1,he,zt),Ee(1.2,1.5,4),y.box(vt,-5,5,lt,lt+9,-5,5,zt),y.box(vt,-3.6,3.6,lt+9,lt+12,-3.6,3.6,he),y.box(vt,-2.2,2.2,lt+12,lt+14.5,-2.2,2.2,he),y.box(vt,-.3,.3,lt+14.5,lt+17.5,-.3,.3,v("#c9a227"));for(let de of[-yt+2,yt-2,-yt*.5,yt*.5])y.box(vt,-1.3,1.3,lt,lt+6,de-1.3,de+1.3,zt),y.box(vt,-.7,.7,lt+6,lt+9.5,de-.7,de+.7,he);y.box(vt,Q,Q+3,3.6,4,-7,7,zt);for(let de of[-6.5,-2,2,6.5])y.box(vt,Q+2.6,Q+3,0,3.6,de-.3,de+.3,zt)}else if(oe==="colonial"){y.gable(vt,-Q-.6,Q+.6,lt,3.4,-yt-1,yt+1,he,zt),Ee(1.2,1.5,4),y.box(vt,-3.2,3.2,lt,lt+10,-3.2,3.2,zt),y.gable(vt,-3.6,3.6,lt+10,2.6,-3.6,3.6,he,zt),_.box(vt,3.22,3.26,lt+5,lt+7.6,-1.3,1.3,[1,.97,.85]),y.box(vt,Q,Q+3,3.6,4,-9,9,he);for(let de of[-8.5,-3,3,8.5])y.box(vt,Q+2.6,Q+3,0,3.6,de-.3,de+.3,v("#efe6d0"))}else if(oe==="desert"){y.box(vt,-Q-.3,Q+.3,lt,lt+.5,-yt-.3,yt+.3,he),Ee(1.2,1.5,4);for(let de of[-yt*.6,0,yt*.6]){for(let[Ue,un]of[[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]])y.box(vt,Ue-.15,Ue+.15,lt+.5,lt+2.4,de+un-.15,de+un+.15,zt);y.box(vt,-1.6,1.6,lt+2.4,lt+2.7,de-1.6,de+1.6,zt),y.box(vt,-1.1,1.1,lt+2.7,lt+3.5,de-1.1,de+1.1,he),y.box(vt,-.5,.5,lt+3.5,lt+4,de-.5,de+.5,he)}}else if(oe==="hill"){y.box(vt,-Q-.05,Q+.05,0,1.4,-yt-.05,yt+.05,v("#7d7468")),y.gable(vt,-Q-.9,Q+.9,lt,Mt.rise,-yt-1.2,yt+1.2,he,zt),Ee(1.6,1.2,3.2);for(let de=-yt;de<=yt;de+=2)y.box(vt,Q+.02,Q+.12,1.4,lt,de-.06,de+.06,v("#5a4636"))}else y.gable(vt,-Q-.9,Q+.9,lt,Mt.rise||3,-yt-1,yt+1,he,zt),Ee(1.2,1.5,4),Nt!=="small"&&y.box(vt,Q,Q+1.1,lt*.45,lt*.45+.3,-yt,yt,v(Mt.cn))}function Le(){if(Ot=t.key,pf=-1,mi={i:-1,ti:-1e3,T:0},Et=1e3*Math.min(1,(l?320:c?95:150)/(t.tot/Math.max(.01,t.Lh||1))),V=t.st.map(A=>({s:A[2]*Et,en:A[0],mr:A[1],tag:A[3]})),!c){let A=1e9;for(let P=1;P<V.length;P++)A=Math.min(A,Math.abs(V[P].s-V[P-1].s));x=Math.min(m,Math.max(n.metro?62:130,A*.4))}if(pe=!!t.rv&&!c,ie=null,V.forEach((A,P)=>{A.tp=te(A,P,V.length),A.ph=x}),qt=[],!c&&!h){let A=-1e9;for(let P of t.pass||[]){let w={s:P[2]*Et,en:P[0],mr:P[1],ps:1};w.s-A<420||V.some(Mt=>Math.abs(Mt.s-w.s)<x*2+300)||(w.tp=te(w,-1,0),w.ph=Math.min(x,w.tp==="small"?60:w.tp==="mid"?100:x),qt.push(w),A=w.s)}}c&&(Ft=(t.rb&&t.rb.length?t.rb:[[0,"nh2"]]).map(A=>[A[0]*Et,Ao[A[1]]?A[1]:"nh2"]),Ft[0][0]=-1e9,Rr=NaN),Ae=t.rg.map(A=>[A[0]*Et,zs[Z0[A[1]]||A[1]]||zs.plains]);let y=A=>V.reduce((P,w)=>Math.abs(w.s-A)<Math.abs(P-A)?w.s:P,-1e9),_=A=>{let P=y((A[0]+A[1])/2);return P<A[0]+(A[1]-A[0])/2?A[0]=Math.max(A[0],P+x+(c?75:190)):A[1]=Math.min(A[1],P-x-(c?75:190)),A};if(c){let A=(t.rx||[]).map(P=>{let w=/tunnel|uwt/.test(P[2]),Mt=(P[0]+P[1])/2*Et,Vt=nn((P[1]-P[0])*Et,w?170:P[2]==="bridge"?60:130,w||P[2]==="elev"?9e3:700);return[w,P,_([Mt-Vt/2,Mt+Vt/2])]}).filter(P=>P[2][1]-P[2][0]>50);xe=A.filter(P=>P[0]).map(([,P,w])=>[w[0],w[1],(P[3]||"").split(" \xB7 ")[0],P[1]-P[0]]),me=A.filter(P=>!P[0]).map(([,P,w])=>{let Mt=P[2]==="bridge"||/river|creek|sea|setu|lake/i.test(P[3]||"");return[w[0],w[1],Mt?11:8,Mt?"c":"f",P[3]||"",Mt?50:110]}).sort((P,w)=>P[0]-w[0]),me=me.filter((P,w)=>!xe.some(Mt=>Mt[1]>P[0]-P[5]-40&&Mt[0]<P[1]+P[5]+40)&&!(w&&me[w-1][1]+me[w-1][5]+P[5]+10>P[0])),J=[]}else xe=(t.tn||[]).map(A=>{let P=(A[0]+A[1])/2*Et,w=Math.max(170,(A[1]-A[0])*Et);return _([P-w/2,P+w/2,A[2],A[1]-A[0]])}).filter(A=>A[1]-A[0]>120),me=(t.br||[]).filter(A=>!h||A[2]).map(A=>{let P=A[3]||"",w=P&&P!=="Chenab Bridge",Mt=A[2]?P?w?"v":"a":"r":"m",Vt=Mt==="m"?nn(A[1]*2e3,24,60):w?A[1]*2e3:nn(A[1]*1e3,160,900);return _([A[0]*Et-Vt/2,A[0]*Et+Vt/2,{m:5,r:15,v:P==="Panval viaduct"?60:38,a:130}[Mt],Mt,P,Mt==="m"?14:Mt==="r"?70:Mt==="v"?90:220])}).filter(A=>A[1]-A[0]>20&&!xe.some(P=>P[1]>A[0]-A[5]-30&&P[0]<A[1]+A[5]+30)).sort((A,P)=>A[0]-P[0]),J=(t.gt||[]).map(A=>A*Et).filter(A=>Math.abs(y(A)-A)>x+120&&!xe.some(P=>A>P[0]-90&&A<P[1]+90)&&!me.some(P=>A>P[0]-P[5]-30&&A<P[1]+P[5]+30));t.rg.forEach((A,P)=>{let w=A[0]*Et,Mt=(P+1<t.rg.length?t.rg[P+1][0]:t.tot)*Et;if(!(Mt-w<500)){if(A[1]==="subsea"){let Vt=_([w+150,Mt-150,"Undersea tunnel",(Mt-w)/Et]);Vt[1]-Vt[0]>200&&xe.push(Vt)}else if(A[1]==="ocean"){let Vt=_([w+120,Mt-120,15,"o","Sea bridge",90]);Vt[1]-Vt[0]>200&&(me=me.filter(Nt=>Nt[1]<Vt[0]-160||Nt[0]>Vt[1]+160),me.push(Vt),J=J.filter(Nt=>Nt<Vt[0]-150||Nt>Vt[1]+150))}}}),xe=xe.filter(A=>!me.some(P=>P[3]==="o"&&A[1]>P[0]-140&&A[0]<P[1]+140)),L=[],Se=null,t.st.forEach((A,P)=>{A[0]==="Agra"&&L.push([A[2]*Et+700,-330,"taj"],[A[2]*Et-900,-330,"taj"])}),Pt=Ke(t.st.length,Math.round(t.tot*10))*1e6|0;{let A=t.st[t.st.length-1];at.map&&at.map.dispose(),at.map=My(A[0],A[1]),at.needsUpdate=!0}s("[data-tk]").innerHTML=t.st.slice(1,-1).map(A=>`<u style="left:${(A[2]/t.tot*100).toFixed(2)}%"></u>`).join(""),$t=t.st[0][0]+" \u2192 "+t.st[t.st.length-1][0],s("[data-rt]").textContent=$t}let Ze=y=>{let _=0;for(;_<Ae.length-1&&Ae[_+1][0]<=y;)_++;let A=Ae[_][1],P=Ae[_+1],w=Ae[_-1],Mt=280;return P&&P[0]-y<Mt?[A,P[1],.5*(1-(P[0]-y)/Mt)]:w&&y-Ae[_][0]<Mt?[A,w[1],.5*(1-(y-Ae[_][0])/Mt)]:[A,A,0]},He=(y,_)=>Lt(y[0][_],y[1][_],y[2]),Se=null,Qe=[],hn=[],Oe=[],Fn=y=>{let _=Math.floor(y/100);if(_!==Se){Se=_;let A=_*100-240,P=A+580;Qe=xe.filter(w=>w[1]>A&&w[0]<P),hn=me.filter(w=>w[1]+w[5]>A&&w[0]-w[5]<P),Oe=J.filter(w=>w>A&&w<P)}},Tn=y=>{Fn(y);let _=0;for(let A of hn)_=Math.max(_,dn(A[0]-A[5],A[0]+A[5]*.12,y)*(1-dn(A[1]-A[5]*.12,A[1]+A[5],y)));return _},ni=(y,_=0)=>{for(let A of xe)if(y>A[0]-_&&y<A[1]+_)return A;return null},kc=(y,_)=>{let A=1-Math.abs(2*Er(y,_)-1),P=1-Math.abs(2*Er(y*2.1+9,_*2.1+4)-1);return Math.pow(A*.68+P*.32,1.6)};function yn(y,_,A){let P=_;pe&&(_=4.7-_),A=A||Ze(y),Fn(y);let w=Math.abs(_),Mt=He(A,"r"),Vt=He(A,"l"),Nt=He(A,"sea"),W=He(A,"mt"),et=He(A,"tc"),Q=He(A,"lag"),lt=f,yt=0,vt=null;c&&(vt=En(y),yt=1-dn(60,130,so(y)[0]));let zt=c?vt.XR+2+6*yt:13,he=c?Lt(14,40,yt)-Math.min(0,vt.XL+6):31;if(_>zt?lt+=dn(zt,(Mt>40?190:130)+zt-13,_)*Mt*(.25+1.1*bo(y/210,_/170+3)):_<-he&&(lt+=dn(he,Vt<0?170:150,w)*Vt*(.25+1.1*bo(y/230+40,_/180))),w>330&&(lt+=dn(330,820,w)*He(A,"far")*bo(y/420+9,_/400)*(_>0?1-Nt:1)),W&&w>95&&(lt+=dn(95,560,w)*W*kc(y/560+(_<0?31:0),_/430+(_<0?17:0))*(_>0?1-Nt:1)),et&&lt>12){let de=lt/42,Ue=Math.floor(de);lt=Lt(lt,(Ue+dn(.45,.95,de-Ue))*42,et)}if(Nt&&_>32){let de=c?_-Math.max(0,vt.XR-22):_;lt=Lt(lt,-6-h,dn(34,60+14*Er(y/70,5),de)*Nt)}if(Q&&_<-36&&(lt=Lt(lt,-4.5-h,dn(38,52+10*Er(y/60,8),w)*(1-dn(150,175+30*Er(y/90,3),w))*Q)),!(Nt>.3&&_>30))for(let de of Oe){let Ue=(1-dn(7,34,Math.abs(y-de)))*(1-dn(70,170,w));Ue&&(lt=Lt(lt,-.9-h,Ue))}if(hn.length){let de=Tn(y);if(de){let Ue=15,un=0;for(let xn of hn)y>xn[0]-xn[5]&&y<xn[1]+xn[5]&&(Ue=xn[2],un=xn[3]==="o");lt=Lt(lt,-Ue+(w>300&&!un?6:0)+(Ue>20?w*.12*(.4+bo(y/90,_/90)):0),de)}}for(let de of Qe){let Ue=Math.max(de[0]-y,y-de[1]);if(Ue>130)continue;let un=1-.55*dn(60,330,w),xn=Ue<=0?17+Math.min(70,-Ue*.3)*(.45+bo(y/90,_/90)):17,Un=Ue<=0?1:1-dn(0,130,Ue),On=Lt(lt,Math.max(lt,xn*un),Un);if(c){let Vn=vt.XL-2.5,kn=vt.XR+2.5;lt=Ue<=0?On:_<Vn?Lt(lt,On,nn((Vn-_)/7)):_>kn?Lt(lt,On,nn((_-kn)/7)):lt}else lt=Ue<=0?On:_<-6.4?Lt(lt,On,nn((-6.4-_)/7.6)):_>11.2?Lt(lt,On,nn((_-11.2)/6.8)):lt}let oe=He(A,"vl");oe&&_<-42&&(lt=Lt(lt,-150+60*bo(y/160,_/120),oe*dn(42,190,-_)*(1-dn(480,820,-_))));let Ee=He(A,"est");if(Ee&&_>-330&&(lt=Lt(lt,Math.min(lt,-6-h),Ee*(h?1:dn(13,24,Math.abs(_-2)))*(1-dn(250,330,-_)))),!c&&!h){le();for(let de of ae)if(y>de[0]&&y<de[1]){let Ue=dn(de[0],de[0]+40,y)*(1-dn(de[1]-40,de[1],y))*(1-dn(de[2],de[2]+16,P))*(1-dn(de[3],de[3]+16,-P));Ue&&(lt=Lt(lt,Math.min(lt,f),Ue))}}return lt}let Ss=new Map,Eo=null;function re(y,_,A,P){let w=Sa(_),Mt=Math.hypot(1,w);return[So(_)-y.cx+A/Mt,P,-(_-y.s0)+A*w/Mt]}function De(y,_,A,P,w=0){let Mt=re(y,_,A,P),Vt=Math.atan2(Sa(_),1)+w;return{c:y,x:Mt[0],y:Mt[1],z:Mt[2],rx:Math.cos(Vt),rz:Math.sin(Vt)}}function ze(y,_,A,P,w,Mt,Vt,Nt=15){let W=Math.max(1,Math.ceil((P-A)/Nt));for(let et=0;et<W;et++){let Q=Lt(A,P,et/W),lt=Lt(A,P,(et+1)/W);y.quad(re(_,lt,...w),re(_,lt,...Mt),re(_,Q,...Mt),re(_,Q,...w),Vt)}}let zc=v("#8d959e"),Ea=y=>{let _=y.n*y.w-y.w/2,A=_+y.m;return[-y.w/2,_,A,A+y.n*y.w,y.l,y.w]},Rr=NaN,Ra=null;function En(y){if(y===Rr)return Ra;let _=0;for(;_<Ft.length-1&&Ft[_+1][0]<=y;)_++;let A=Ao[Ft[_][1]],P=Ft[_+1],w=Ft[_-1],Mt=A,Vt=0;P&&P[0]-y<40?(Mt=Ao[P[1]],Vt=.5*(1-(P[0]-y)/40)):w&&y-Ft[_][0]<40&&(Mt=Ao[w[1]],Vt=.5*(1-(y-Ft[_][0])/40));let Nt=Ea(A),W=Vt?Ea(Mt):Nt,et=Nt.map((Q,lt)=>Lt(Q,W[lt],Vt));return Rr=y,Ra={L:et[0],OR:et[1],OL:et[2],OE:et[3],sh:et[4],w:et[5],A,ty:Ft[_][1],XL:et[0]-et[4],XR:et[3]+et[4],t:Vt}}let so=y=>{let _=1e9,A=null;for(let P of V){let w=Math.abs(P.s-y);w<_&&(_=w,A=P)}return[_,A]},Yi=y=>/toll/i.test(y.en)||!c.city&&/check ?naka/i.test(y.en)?"toll":c.truck?"truck":y.tag||/mall|dhaba|food/i.test(y.en)?"food":"bus";function Gc(y,_,A,P,w,Mt,Vt,Nt,W,et,Q,lt,yt){let vt=!e.saver,zt=(ct,S,K,tt,ht,Rt=_,At=A,ft=P,pt=15)=>{let wt=Math.max(1,Math.ceil((At-Rt)/pt)),st=(Jt,rt)=>typeof Jt=="function"?Jt(rt):Jt;for(let Jt=0;Jt<wt;Jt++){let rt=Lt(Rt,At,Jt/wt),ce=Lt(Rt,At,(Jt+1)/wt),Kt=En(rt),_t=En(ce),St=re(y,ce,st(S,_t),st(tt,_t)),Qt=re(y,ce,st(ct,_t),st(K,_t)),ge=re(y,rt,st(ct,Kt),st(K,Kt)),we=re(y,rt,st(S,Kt),st(tt,Kt));ft.quad(St,Qt,ge,we,typeof ht=="function"?ht(En((rt+ce)/2),(rt+ce)/2):ht)}},he=(ct,S,K,tt,ht,Rt,At)=>zt(ct,S,K,K,tt,ht,Rt,At),oe=(ct,S,K,tt,ht,Rt,At,ft,pt,wt=P)=>wt.box(De(y,ct,S,0),K,tt,ht,Rt,At,ft,pt),Ee=(ct,S,K,tt,ht,Rt,At)=>{lt(ct);let ft=lt(new fs({map:ct,emissive:"#ffffff",emissiveMap:ct,emissiveIntensity:0})),pt=new Sn(lt(new ls(S,K)),ft),wt=De(y,tt,ht,0);return Ht.push(ft),pt.rotation.y=At-Math.atan2(wt.rz,wt.rx),pt.position.set(wt.x,Rt,wt.z),y.g.add(pt),pt},de=(ct,S,K,tt=8)=>{let ht=De(y,ct,S,0),Rt=v("#8a929b");P.box(ht,-.08,.08,0,tt,-.08,.08,Rt),P.box(ht,K>0?0:-2.2,K>0?2.2:0,tt-.1,tt+.02,-.05,.05,Rt),w.box(ht,K>0?1.4:-2.3,K>0?2.3:-1.4,tt-.2,tt-.1,-.16,.16,[1,.9,.68]),Vt.push(...re(y,ct,S+K*1.85,tt-.3))},Ue=(ct,S,K=0)=>{for(let tt=Math.ceil((_-K)/ct)*ct+K;tt<A;tt+=ct)S(tt,En(tt))},un=(ct,S=0)=>ni(ct,S),xn=ct=>Tn(ct)>.02,Un=ct=>Nt.find(S=>Math.abs(S.s-ct)<x+12),On=v("#e9e6dc"),Vn=v("#eeb82e"),kn=v("#c4c0b8"),As=v("#22252a"),hi=v("#9aa2ab"),Ts=v("#6f8f46");he(ct=>ct.XL,ct=>ct.L,-.025,ct=>v(ct.A.sh)),he(ct=>ct.OE,ct=>ct.XR,-.025,ct=>v(ct.A.sh));let lo=(ct,S)=>j(v(ct.A.c),.95+Ke(Math.round(S),3)*.1);he(ct=>ct.L,ct=>ct.OR,0,lo),he(ct=>ct.OL,ct=>ct.OE,0,lo),zt(ct=>ct.XL-1.5,ct=>ct.XL,-.4,-.025,ct=>j(v(ct.A.sh),.85)),zt(ct=>ct.XR,ct=>ct.XR+1.5,-.025,-.4,ct=>j(v(ct.A.sh),.85));for(let ct=0;ct<ei;ct++){let S=_+ct*15,K=S+15,tt=En(S+7.5),ht=tt.A,Rt=.03;if(!ht.ln)continue;let At=(ft,pt,wt)=>he(st=>ft(st)-pt/2,st=>ft(st)+pt/2,Rt,wt,S,K);ht.ln>1&&(At(ft=>ft.L+.14,.12,On),At(ft=>ft.OE-.14,.12,On)),ht.m&&(At(ft=>ft.OR-.14,.12,Vn),At(ft=>ft.OL+.14,.12,Vn)),ht.ln===3&&(At(ft=>ft.OR-.1,.1,Vn),At(ft=>ft.OR+.1,.1,Vn))}Ue(9,(ct,S)=>{if(!S.A.ln||S.t>.3)return;let K=tt=>P.up(re(y,ct,tt-.07,.03),re(y,ct,tt+.07,.03),re(y,ct+3,tt+.07,.03),re(y,ct+3,tt-.07,.03),On);!S.A.m&&S.A.ln!==3&&K(S.OR);for(let tt=1;tt<S.A.n;tt++)K(S.L+tt*S.w),K(S.OL+tt*S.w)});for(let ct=0;ct<ei;ct++){let S=_+ct*15,K=S+15,tt=En(S+7.5),ht=tt.A;if(tt.OL-tt.OR<.7)continue;let Rt=(pt,wt,st,Jt)=>he(pt,wt,st,Jt,S,K),At=pt=>pt.OR,ft=pt=>pt.OL;if(ht.rail){if(Rt(At,ft,.02,j(v(ht.sh),.95)),ht===Ao.nh8){let pt=wt=>(wt.OR+wt.OL)/2;zt(wt=>pt(wt)-.3,wt=>pt(wt)-.12,0,.9,kn,S,K),zt(wt=>pt(wt)+.12,wt=>pt(wt)+.3,.9,0,kn,S,K),Rt(wt=>pt(wt)-.12,wt=>pt(wt)+.12,.9,j(kn,1.05))}}else zt(At,At,0,.24,kn,S,K),zt(ft,ft,.24,0,kn,S,K),Rt(At,wt=>wt.OR+.25,.24,kn),Rt(wt=>wt.OL-.25,ft,.24,kn),Rt(wt=>wt.OR+.25,wt=>wt.OL-.25,.24,ht.m>2?Ts:j(kn,.9))}Nt.some(ct=>Yi(ct)==="toll")||Ue(5,(ct,S)=>{let K=S.OL-S.OR,tt=(S.OR+S.OL)/2;if(!(K<.7||un(ct,4)||xn(ct)&&K>2)){if(K>2&&!S.A.rail){if(W()<.9){let ht=re(y,ct+W()*2,tt+(W()-.5)*.8,.75);Wn(P,...ht,.8+W()*.4,.6+W()*.35,j(v(rn(et.lf,W)),.95+W()*.2),W),W()<.5&&Wn(P,ht[0]+.3,ht[1]+.45,ht[2],.38,.25,v(rn(["#d9487d","#e8e4da","#e07a3a"],W)),W)}}else if(K<2){for(let ht=0;ht<4;ht++){let Rt=De(y,ct+ht*1.25,tt,.24);P.box(Rt,-.03,.03,0,.95,-.03,.03,v("#2f7a4a"))}zt(ht=>(ht.OR+ht.OL)/2-.02,ht=>(ht.OR+ht.OL)/2-.02,1,1.08,v("#2f7a4a"),ct,ct+5),zt(ht=>(ht.OR+ht.OL)/2+.02,ht=>(ht.OR+ht.OL)/2+.02,1.08,1,v("#2f7a4a"),ct,ct+5)}}});let oi=(ct,S,K,tt)=>{zt(ht=>ct(ht)+(S>0?.05:-.05),ht=>ct(ht)+(S>0?.05:-.05),...S>0?[.78,.48]:[.48,.78],hi,K,tt),zt(ht=>ct(ht)-(S>0?.03:-.03),ht=>ct(ht)-(S>0?.03:-.03),...S>0?[.48,.78]:[.78,.48],j(hi,.75),K,tt)};for(let ct=0;ct<ei;ct++){let S=_+ct*15,K=S+15,tt=S+7.5,ht=En(tt);if(!ht.A.rail||un(tt,12)||xn(tt))continue;let Rt=[];Un(tt)||Rt.push([At=>At.XL-.3,1],[At=>At.XR+.3,-1]),ht.ty==="acx"&&Rt.push([At=>At.OR+.6,-1],[At=>At.OL-.6,1]);for(let[At,ft]of Rt){oi(At,ft,S,K);for(let pt=0;pt<(vt?4:2);pt++)oe(S+2+pt*3.75,At(ht),-.05,.05,-.3,.8,-.05,.05,j(hi,.7))}}for(let ct=0;ct<ei;ct++){let S=_+ct*15,K=S+15,tt=S+7.5,ht=En(tt);if(!(un(tt,10)||xn(tt))){if(ht.ty==="city"){let Rt=v("#b4aca0");Un(tt)||he(At=>At.XL-13.5,At=>At.XL-3,-.06,j(v("#9d968a"),1),S,K);for(let At of[1,0]){if(At&&Un(tt))continue;let ft=At?wt=>wt.XL-3:wt=>wt.XR,pt=At?wt=>wt.XL:wt=>wt.XR+3;he(ft,pt,.17,Rt,S,K),zt(At?pt:ft,At?pt:ft,...At?[.17,-.02]:[-.02,.17],kn,S,K),zt(At?ft:pt,At?ft:pt,...At?[-.4,.17]:[.17,-.4],kn,S,K);for(let wt=0;wt<(vt?8:0);wt++){let st=S+wt*1.875,Jt=At?rt=>rt.XL+.005:rt=>rt.XR-.005;zt(Jt,Jt,...At?[.17,-.02]:[-.02,.17],wt%2?As:Vn,st,st+1.875),he(At?rt=>rt.XL-.28:rt=>rt.XR,At?rt=>rt.XL:rt=>rt.XR+.28,.18,wt%2?As:Vn,st,st+1.875)}}}else if(ht.ty==="ghat"&&!Un(tt))for(let Rt=0;Rt<6;Rt++)for(let At of He(Q,"l")<0?[ht.XL-.35]:[ht.XL-.35,ht.XR+.35])oe(S+1.25+Rt*2.5,At,-.2,.2,-.5,.72,-.85,.85,Rt&1?On:As)}}for(let ct=Math.floor(_/of);ct*of<A;ct++){let S=q0(ct);if(!S||S.s<_||S.s>=A)continue;let K=En(S.s);if(K.ty!=="city"||un(S.s,10)||xn(S.s)||S.l&&V.some(At=>Math.abs(At.s-S.s)<x+16)||V.some(At=>Yi(At)==="toll"&&Math.abs(At.s-S.s)<70))continue;let tt=De(y,S.s,S.l?K.XL-2.45:K.XR+2.45,.17),ht=v(["#c0392b","#1f7a4d","#1f5fa8","#d98a1f"][ct&3]),Rt=v("#f4efe2");P.box(tt,-.42,.42,.45,.95,-.95,.95,ht),P.box(tt,-.48,.48,.95,1,-1.02,1.02,v("#c9cdd2"));for(let At of[-.65,.65])P.box(tt,-.5,.5,0,.5,At-.05,At+.05,v("#22252a"));for(let At of[-.95,.95])P.box(tt,-.03,.03,1,2.15,At-.03,At+.03,hi);for(let At=0;At<4;At++)P.box(tt,-.75,.75,2.15,2.22,-1.15+At*.575,-.575+At*.575,At&1?Rt:ht);for(let[At,ft,pt]of[[-.6,.28,"#b9bec4"],[0,.16,"#e0a63a"],[.55,.22,"#8a5a35"]])P.box(tt,-.2,.2,1,1+ft,At-.2,At+.2,v(pt));vt&&(w.box(tt,-.06,.06,2.02,2.12,-.06,.06,[1,.93,.75]),Vt.push(...re(y,S.s,S.l?K.XL-2.45:K.XR+2.45,2.2)))}for(let ct of["city","nh6","nh8"])Ue(Ao[ct].lamp,(S,K)=>{if(K.ty!==ct||un(S,4)||K.OL-K.OR<.7||Nt.some(ht=>Yi(ht)==="toll"&&Math.abs(ht.s-S)<30))return;let tt=(K.OR+K.OL)/2;de(S,tt,-1,ct==="city"?8:10),de(S,tt,1,ct==="city"?8:10)});Ue(45,(ct,S)=>{if(!S.A.pole||un(ct,20)||xn(ct)||un(ct+45,20))return;let K=S.XR+4.2,tt=yn(ct,K),ht=v("#9c968a"),Rt=En(ct+45),At=Rt.XR+4.2,ft=yn(ct+45,At);if(oe(ct,K,-.11,.11,tt-.5,tt+8,-.11,.11,ht),oe(ct,K,-.9,.9,tt+7.4,tt+7.52,-.05,.05,ht),!xn(ct+45)&&Rt.A.pole)for(let pt of[-.8,0,.8])for(let wt=0;wt<4;wt++){let st=Jt=>re(y,ct+45*Jt,Lt(K,At,Jt)+pt,Lt(tt,ft,Jt)+7.6-2.4*Jt*(1-Jt));Mt.push(...st(wt/4),...st((wt+1)/4))}}),et.tr>6&&Ue(17,(ct,S)=>{if(!/state|nh2|pukka|single/.test(S.ty)||un(ct,12)||xn(ct)||Un(ct)||W()<.35)return;let K=S.XR+2+W()*1.2,tt=re(y,ct+W()*5,K,yn(ct,K)-.1);if(G0(P,...tt,et,W()<et.palm*.4,W,!1),!et.pine)for(let[ht,Rt]of[[0,"#f2efe6"],[.5,"#b8322c"],[.9,"#f2efe6"]])P.box({...gt,x:tt[0],y:tt[1],z:tt[2]},-.27,.27,ht+.1,ht+.5,-.27,.27,v(Rt))});let Ei=ct=>V.find(S=>S.s>ct+60)||V[V.length-1];Ue(Et*(Et>400?1:Math.ceil(700/Et)),(ct,S)=>{if(ct<Et*.5||un(ct,6)||xn(ct)||Un(ct))return;let K=Ei(ct),tt=S.XL-(S.ty==="city"?3.4:1.1),ht=/nh|acx/.test(S.ty)?"#f2c230":S.ty==="pukka"||S.ty==="single"?"#ff8a1a":"#2e9d4a";oe(ct,tt,-.32,.32,-.5,.92,-.14,.14,On),oe(ct,tt,-.33,.33,.62,.93,-.145,.145,v(ht)),Ee(Ly(K.en,Math.max(1,Math.round((K.s-ct)/Et)),ht),.64,.86,ct-.16,tt,.47,0)}),Ue(3600,(ct,S)=>{if(un(ct,60)||un(ct+120,60)||xn(ct)||Un(ct))return;let K=V.indexOf(Ei(ct)),tt=V.slice(K,K+2).map(ht=>ht.en+"   "+Math.max(1,Math.round((ht.s-ct)/Et)));if(S.A.n>1){let ht=v("#5c7a68"),Rt=S.XL-.9,At=(S.OR+S.OL)/2,ft=6.1;for(let Jt of[Rt,At])oe(ct,Jt,-.16,.16,-.5,ft+2.3,-.16,.16,ht);for(let Jt of[ft+.2,ft+1.9])zt(()=>Rt,()=>At,Jt,Jt,ht,ct-.1,ct+.1);let pt=De(y,ct,0,0);for(let Jt of[ft,ft+1.9])P.box(pt,Rt,At,Jt,Jt+.16,-.12,.12,ht);let wt=(Rt+At)/2,st=Math.min(7,(At-Rt)*.75);P.box(pt,wt-st/2-.05,wt+st/2+.05,ft-.1,ft+2.35,-.1,.14,ht),Ee(ba(tt,"#0b6b3a",768,256),st,2.4,ct-.16,wt,ft+1.12,0)}else{let ht=S.XL-2;for(let Rt of[-1.1,1.1])oe(ct,ht+Rt,-.05,.05,-.5,3.3,-.05,.05,hi);oe(ct,ht,-1.45,1.45,1.95,3.3,.02,.06,hi),Ee(ba(tt,"#0b6b3a",512,224),2.8,1.26,ct,ht,2.63,0)}},2100);for(let ct of me){let S=ct[5],K=Math.max(ct[0]-S,_),tt=Math.min(ct[1]+S,A);if(tt<=K)continue;let ht=pt=>pt.XL-.1,Rt=pt=>pt.XR+.1,At=ct[3]==="f",ft=(pt,wt)=>{zt(pt,pt,...wt>0?[.95,-.03]:[-.03,.95],kn,K,tt);let st=Jt=>pt(Jt)-wt*.28;zt(st,st,...wt>0?[-1.5,.95]:[.95,-1.5],j(kn,.93),K,tt),he(wt>0?st:pt,wt>0?pt:st,.95,j(kn,1.06),K,tt)};ft(ht,1),ft(Rt,-1),zt(pt=>Rt(pt)+.28,pt=>ht(pt)-.28,-1.5,-1.5,j(kn,.6),K,tt);for(let pt=Math.ceil(K/6)*6;pt<tt;pt+=6){let wt=En(pt),st=Math.min(yn(pt,wt.XL-1),yn(pt,wt.XR+1));if(st>-3.4){let Jt=rt=>rt;for(let[rt,ce]of[[wt.XL-.38,-1],[wt.XR+.38,1]]){let Kt=En(Math.min(tt,pt+6)),_t=ce<0?Kt.XL-.38:Kt.XR+.38;zt(()=>Jt(rt),()=>Jt(rt),...ce<0?[-4,-1.4]:[-1.4,-4],j(kn,.88),pt,Math.min(tt,pt+6),P,6)}}else if(Math.round(pt/6)%5===0){let Jt=(wt.XL+wt.XR)/2,rt=(wt.XR-wt.XL)/2,ce=rt>9?3:2;for(let Kt=0;Kt<ce;Kt++)oe(pt,Jt+(Kt-(ce-1)/2)*rt*.75,-.8,.8,st-2,-2.4,-.8,.8,j(kn,.92));oe(pt,Jt,-rt,rt,-2.4,-1.5,-1.1,1.1,kn)}}for(let pt=Math.ceil(K/30)*30;pt<tt;pt+=30)!/city|nh6|nh8/.test(En(pt).ty)&&ct[1]-ct[0]>90&&de(pt+15,En(pt+15).XL-.24,1,8);if(At){let pt=(ct[0]+ct[1])/2,wt=(st,Jt)=>He(Q,"lag")>.05?Math.max(yn(st,Jt),-1.3):yn(st,Jt);if(pt>=_&&pt<A&&!/sea|metro/i.test(ct[4]||"")){let st=wt(pt,0)+.1,Jt=v("#45454b");for(let rt=-170;rt<170;rt+=8.5)P.up(re(y,pt-5,rt,wt(pt-5,rt)+.2),re(y,pt-5,rt+8.5,wt(pt-5,rt+8.5)+.2),re(y,pt+5,rt+8.5,wt(pt+5,rt+8.5)+.2),re(y,pt+5,rt,wt(pt+5,rt)+.2),Jt);for(let rt=0;rt<7;rt++){let ce=-70+W()*150,Kt=W()<.5;Fc(P,De(y,pt+(Kt?2.4:-2.4),ce,wt(pt,ce)+.14,Kt?0:Math.PI),W,rn(["car","auto","scoot","van","bus"],W))}}}}for(let ct of yt){let S=En((ct[0]+ct[1])/2),K=S.OL-S.OR>2,tt=K?[[S.XL-.5,S.OR+.6],[S.OL-.6,S.XR+.5]]:[[S.XL-.5,S.XR+.5]],ht=Math.max(ct[0],_),Rt=Math.min(ct[1],A),At=4,ft=new Ve,pt=0,wt=tt.map(([Jt,rt])=>{let ce=(Jt+rt)/2,Kt=(rt-Jt)/2,_t=Math.min(3.6,Kt*.62),St=[[Jt,-.4],[Jt,1.5],[Jt,At]];for(let Qt=1;Qt<10;Qt++){let ge=Math.PI*(1-Qt/10);St.push([ce+Kt*Math.cos(ge),At+_t*Math.sin(ge)])}return St.push([rt,At],[rt,1.5],[rt,-.4]),pt=Math.max(pt,At+_t),St}),st=pt+1.6;if(Rt>ht){let Jt=Math.max(1,Math.ceil((Rt-ht)/6));wt.forEach((rt,ce)=>{let Kt=rt[0][0],_t=rt[rt.length-1][0];for(let St=0;St<Jt;St++){let Qt=Lt(ht,Rt,St/Jt),ge=Lt(ht,Rt,(St+1)/Jt),we=(Qt+ge)/2,Ie=Math.abs((we%18+18)%18-9)/9,Fe=Math.max(0,1-Math.min(we-ct[0],ct[1]-we)/40);for(let ye=0;ye<rt.length-1;ye++){let be=rt[ye],Ye=rt[ye+1],en=(be[1]+Ye[1])/2,ln=.24+.5*(1-Ie)*Math.max(.35,1-Math.abs(en-4.2)/6)+Fe*.3;ft.quad(re(y,Qt,...be),re(y,Qt,...Ye),re(y,ge,...Ye),re(y,ge,...be),j(en<2.2?ci([.82,.78,.66],[.8,.84,.88],Fe):ci([.6,.55,.46],[.75,.8,.85],Fe),ln*(.94+.1*Ke(Math.round(we),ye))))}ft.up(re(y,Qt,Kt,.015),re(y,Qt,_t,.015),re(y,ge,_t,.015),re(y,ge,Kt,.015),j([.34,.33,.32],.35+.45*(1-Ie)+Fe*.4));for(let ye of ce?[S.OL+.14,S.OE-.14]:[S.L+.14,K?S.OR-.14:S.OE-.14])ft.up(re(y,Qt,ye-.06,.04),re(y,Qt,ye+.06,.04),re(y,ge,ye+.06,.04),re(y,ge,ye-.06,.04),[.5,.48,.42])}for(let St=1;St<S.A.n;St++)for(let Qt of K?[(ce?S.OL:S.L)+St*S.w]:[S.L+St*S.w,S.OL+St*S.w])for(let ge=Math.ceil(ht/9)*9;ge<Rt;ge+=9)ft.up(re(y,ge,Qt-.07,.04),re(y,ge,Qt+.07,.04),re(y,ge+3,Qt+.07,.04),re(y,ge+3,Qt-.07,.04),[.5,.48,.42]);for(let St=Math.ceil(ht/18)*18;St<Rt;St+=18)for(let Qt of[Kt+.12,_t-.12])ft.box(De(y,St,Qt,0),-.1,.1,4.4,4.62,-.9,.9,[1,.93,.74])}),y.g.add(new Sn(lt(ft.geo()),nt))}for(let[Jt,rt]of[[ct[0],-1],[ct[1],1]]){if(Jt<_||Jt>=A)continue;let ce=ye=>j(v("#b0a898"),.92+Ke(ye,3)*.16),Kt=Jt+rt*.35,_t=(ye,be,Ye=Kt)=>re(y,Ye,ye,be),St=(ye,be)=>P.quad(...rt<0?ye:[...ye].reverse(),be),Qt=S.XL-10,ge=S.XR+10;wt.forEach(ye=>{let be=(ye[0][0]+ye[ye.length-1][0])/2;for(let Ye=0;Ye<ye.length-1;Ye++){let en=ye[Ye],ln=ye[Ye+1];Math.abs(en[0]-ln[0])>.01&&St([_t(...en),_t(...ln),_t(ln[0],st),_t(en[0],st)],ce(Ye));let vn=Pi=>{let Br=Pi[0]-be,ur=Math.max(0,Pi[1]-At),xi=Math.hypot(Br,ur)||1;return[Pi[0]+Br/xi*.5,Pi[1]+ur/xi*.5]},gi=Jt+rt*.6;St([_t(...en,gi),_t(...ln,gi),_t(...vn(ln),gi),_t(...vn(en),gi)],Ye&1?On:As);let gs=[_t(...en,Jt),_t(...ln,Jt),_t(...ln,gi),_t(...en,gi)];P.quad(...rt<0?gs:gs.reverse(),j(kn,.7))}});let we=[Qt,...tt.flat(),ge];for(let ye=0;ye<we.length;ye+=2)for(let be=-.5;be<st;be+=(st+.5)/5)for(let Ye=0;Ye<3;Ye++)St([_t(Lt(we[ye],we[ye+1],Ye/3),be),_t(Lt(we[ye],we[ye+1],(Ye+1)/3),be),_t(Lt(we[ye],we[ye+1],(Ye+1)/3),be+(st+.5)/5),_t(Lt(we[ye],we[ye+1],Ye/3),be+(st+.5)/5)],ce(Ye*7+Math.round(be*9)+ye));let Ie=De(y,Jt,(Qt+ge)/2,0),Fe=(ge-Qt)/2;P.box(Ie,-Fe-.6,Fe+.6,st,st+.8,...rt<0?[-.6,.9]:[-.9,.6],kn),St([_t(Qt,st+.7),_t(ge,st+.7),_t(ge,18.4),_t(Qt,18.4)],v("#6b5f52")),ct[2]&&Ee(X0(ct[2],ct[3]>=1?ct[3].toFixed(1)+" km":Math.round(ct[3]*100)*10+" m"),7.5,1.25,Jt+rt*.66,K?(tt[0][0]+tt[0][1])/2:(Qt+ge)/2,st-.75,rt<0?0:Math.PI)}}for(let ct of Nt){let S=Yi(ct),K=Math.max(ct.s-x,_),tt=Math.min(ct.s+x,A),ht=En(ct.s),Rt=rt=>rt>=_&&rt<A,At=c.city||et.cty,ft=v("#c9c2b4"),pt=v("#b8312f"),wt=v("#efe6d0"),st=v("#dfe6ea");if(S==="toll"){let rt=De(y,ct.s,0,0);if(Rt(ct.s)){let ce=ht.XL-2.2,Kt=ht.XR+2.2;P.box(rt,ce,Kt,5.5,6.9,-7,7,st),P.box(rt,ce-.1,Kt+.1,5.9,6.5,-7.1,7.1,v("#1f5fa8"));for(let St=ce+2;St<Kt-1;St+=4)w.box(rt,St-.8,St+.8,5.42,5.5,-4,4,[1,.96,.85]),Vt.push(...re(y,ct.s,St,5.3));let _t=[];for(let St=0;St<=ht.A.n;St++)_t.push(St?ht.L+St*ht.w:ht.L-.35);for(let St=0;St<=ht.A.n;St++)_t.push(St<ht.A.n?ht.OL+St*ht.w:ht.OE+.35);for(let St of _t)P.box(rt,St-.2,St+.2,0,.26,-9,9,Vn),P.box(rt,St-.18,St+.18,0,5.5,-5.2,-4.9,hi),P.box(rt,St-.18,St+.18,0,5.5,4.9,5.2,hi),P.box(rt,St-.2,St+.2,.26,2.5,-1.1,1.1,st),Xi(w,rt,St+.22,1,1.2,2.1,-.8,.8,1),Xi(w,rt,St-.22,-1,1.2,2.1,-.8,.8,1),P.box(rt,St-.06,St+.06,.2,1.2,-2.6,-2.45,Vn),P.box(rt,St-.05,St+.05,1.1,4,-2.56,-2.48,pt),w.box(rt,St-.16,St+.16,4.6,4.9,7.05,7.2,[.2,1,.35]);Ee(ba([ct.mr&&ct.mr!==ct.en?ct.mr:ct.en,ct.en===ct.mr?"TOLL PLAZA":ct.en.toUpperCase()],"#1f5fa8",1024,128),Math.min(12,(Kt-ce)*.6),1.2,ct.s-7.15,(ht.XL+ht.OR)/2+1,6.2,0),P.box(De(y,ct.s-4,ce-9,0),-3.5,3.5,-.4,3.4,-7,7,wt)}continue}if(tt>K){if(he(S==="bus"&&At?-9:-40,ce=>ce.XL,ce=>S==="bus"&&At?-.02:-.05,v(S==="bus"?"#8e8c86":"#a3988a"),K,tt),S==="bus"&&At)he(-8.6,-1.95,.16,ft,K,tt),zt(-1.95,-1.95,.16,-.03,j(ft,.8),K,tt),he(-2.15,-1.95,.17,Vn,K,tt),zt(-8.6,-8.6,-.05,.16,j(ft,.8),K,tt);else if(S==="bus"){let ce=Math.max(K,ct.s-26),Kt=Math.min(tt,ct.s+6);Kt>ce&&(he(-22.5,-18.4,.16,ft,ce,Kt),zt(-18.4,-18.4,.16,-.03,j(ft,.8),ce,Kt),he(-18.6,-18.4,.17,Vn,ce,Kt),zt(-22.5,-22.5,-.05,.16,j(ft,.8),ce,Kt))}}if(S==="bus"){let rt=_e/2-1.6;for(let Kt=0;Kt<(At?2:0);Kt++){let _t=ct.s+rt-16+Kt*8;if(!Rt(_t))continue;let St=De(y,_t,0,.16),Qt=At?st:pt;P.box(St,-8.3,-3.5,2.95,3.1,-4,4,Qt),P.box(St,-3.56,-3.44,2.75,3.15,-4,4,At?v("#1f6fb2"):wt);for(let ge of[-3.6,3.6])P.box(St,-7.95,-7.8,0,3,ge-.06,ge+.06,hi);P.box(St,-7.95,-7.85,At?1.9:0,At?2.95:2.2,-4,4,At?st:wt),P.box(St,-7.6,-7.1,.4,.48,-2.8,2.8,v("#8a5a35"));for(let ge of[-2.4,2.4])P.box(St,-7.4,-7.3,0,.4,ge-.05,ge+.05,hi);w.box(St,-6.4,-5.4,2.9,2.95,-1.2,1.2,[1,.95,.82]),Vt.push(...re(y,_t,-5.9,2.9)),Kt===0&&P.box(St,-7.7,-4.6,.3,2.4,4.02,4.12,hi)}if(!At&&Rt(ct.s-10)){let Kt=De(y,ct.s-10,-20.5,.16);P.box(Kt,-2.6,2.6,3.2,3.42,-16.5,16.5,pt),P.box(Kt,2.45,2.65,2.75,3.2,-16.5,16.5,wt);for(let _t=-16;_t<=16;_t+=4)P.box(Kt,-1.95,-1.8,0,3.2,_t-.08,_t+.08,hi);P.box(Kt,-2.05,-1.95,0,2.2,-16,16,wt);for(let _t=-14;_t<14;_t+=4)P.box(Kt,-1.7,-1.2,.42,.5,_t,_t+2.6,v("#8a5a35"));for(let _t=-15;_t<=15;_t+=6)w.box(Kt,-.5,.5,3.14,3.2,_t-.8,_t+.8,[1,.95,.82]),Vt.push(...re(y,ct.s-10+_t,-20.5,3.1));for(let _t=0;_t<6;_t++){let St=-15+_t*5.5;P.box(Kt,2.66,2.7,2.8,3.15,St,St+1,Vn)}}if(!At)for(let Kt of ne(ct))Rt(Kt.q)&&Pe(P,w,De(y,Kt.q,Kt.x,Kt.y),Kt.k,W);if((Kt=>!!Rt(Kt))(ct.s+rt-22.5)){let Kt=ct.s+rt-22.5,_t=-6;for(let St of[-2,2])oe(Kt,_t+St,-.06,.06,0,3.9,-.06,.06,hi);oe(Kt,_t,-2.3,2.3,2.5,3.95,.02,.08,pt),Ee(ba([ct.mr||ct.en,...ct.mr&&ct.mr!==ct.en?[ct.en.toUpperCase()]:[]],"#b8312f",512,160),4.5,1.4,Kt,_t,3.22,0);{let St=y.g.children[y.g.children.length-1].clone(),Qt=De(y,Kt+.1,_t,0);St.rotation.y+=Math.PI,St.position.set(Qt.x,3.22,Qt.z),y.g.add(St)}}if(!At&&Rt(ct.s)){let Kt=De(y,ct.s-2,-40,-.1);P.box(Kt,-5,5,0,4.6,-15,15,wt),P.box(Kt,-5.4,9,4.6,4.95,-15.6,15.6,pt);for(let _t=-13;_t<=13;_t+=5.2)P.box(Kt,8,8.3,0,4.6,_t-.15,_t+.15,wt),Xi(w,Kt,5.04,1,1,3,_t-1.6,_t+1.6,W()<.8?1:.35);w.box(Kt,5.5,8.5,4.5,4.6,-12,12,[.8,.74,.6]),Ee(ba([(ct.mr||ct.en)+" \u092C\u0938\u0938\u094D\u0925\u093E\u0928\u0915"],"#b8312f",1024,96),13,1.2,ct.s-2,-30.9,5.7,Math.PI/2),P.box(Kt,8.8,9,5.05,6.35,-6.6,6.6,pt);for(let _t=0;_t<3;_t++){let St=ct.s+[-54,-45,-36][_t];Rt(St)&&Fc(P,De(y,St,-27,-.04,.5),W,"bus")}}}else{if(Rt(ct.s)){let rt=De(y,ct.s,-30,-.1),ce=v(S==="truck"?"#d98a3a":"#e9d9b8"),Kt=S==="food";P.box(rt,-6,6,0,Kt?5.5:3.6,-13,13,ce),P.box(rt,-6.6,Kt?9:10.5,Kt?5.5:3.6,Kt?5.9:3.8,-13.8,13.8,v(Kt?"#c0392b":"#7d7468"));for(let _t=-11;_t<=11;_t+=4.4)P.box(rt,8.2,8.4,0,Kt?5.5:3.6,_t-.1,_t+.1,hi),Xi(w,rt,6.04,1,.6,Kt?3.4:2.5,_t-1.6,_t+1.6,1),Kt||(P.box(rt,7,9.4,.7,.76,_t-.5,_t+.5,v("#8a5a35")),es(P,De(y,ct.s-_t-1,-21.4,-.05,W()*6),W));for(let _t=-12;_t<=12;_t+=1.2)w.box(rt,10.4,10.5,Kt?5.2:3.4,Kt?5.32:3.52,_t-.05,_t+.05,rn([[1,.8,.3],[.4,1,.5],[1,.4,.4],[.5,.7,1]],W));Vt.push(...re(y,ct.s-8,-20,3.4),...re(y,ct.s+8,-20,3.4)),Ee(ba([ct.mr&&ct.mr!==ct.en?ct.mr:ct.en,S==="truck"?"\u0922\u093E\u092C\u093E  \xB7  PARKING":"FOOD PLAZA"],S==="truck"?"#1f5fa8":"#b8312f",768,160),9,1.8,ct.s,-19.2,Kt?7:4.9,Math.PI/2),P.box(rt,10.5,10.7,Kt?5.9:3.8,Kt?8:5.9,-4.7,4.7,hi)}for(let rt of ne(ct))Rt(rt.q)&&Pe(P,w,De(y,rt.q,rt.x,rt.y),rt.k,W);for(let rt=0;rt<6;rt++){let ce=ct.s-36+rt*12+W()*4;Rt(ce)&&Math.abs(ce-ct.s)>5&&Fc(P,De(y,ce,-13.5-W()*2,-.03,(W()<.5?0:Math.PI)+.2),W,rn(S==="truck"?["truck","truck","jeep"]:["car","bus","jeep","van","car"],W))}}let Jt=S==="truck"?3:tt>K?Math.round((tt-K)/(At?6:7)*(e.saver?.5:1)):0;for(let rt=0;rt<Jt;rt++){let ce=K+W()*Math.max(0,tt-K);if(S==="bus"&&!At){let Kt=ct.s-26+W()*32;Rt(Kt)&&es(P,De(y,Kt,-19.4-W()*2.8,.16,W()*6.28),W);continue}if(Math.abs(ce-ct.s-_e*.3)<9&&S==="bus"){es(P,De(y,ce,-6-W()*1.1,.16,W()*6.28),W);continue}es(P,De(y,ce,S==="bus"?-4.6-W()*3:-11-W()*8,S==="bus"?.16:-.04,W()*6.28),W)}}if(et.cty||et.hs>1.5&&Nt.length)for(let ct of[1,0])for(let S=_+6;S<A-4;){let K=8+W()*5,tt=S+K/2,ht=En(tt);if(S+=K+(W()<.25?6:.6),ht.ty==="acx"||un(tt,60)||xn(tt)||Un(tt)&&ct||W()<.12)continue;let Rt=1+(W()*(et.cty?4:2)|0),At=3.5+Rt*3.1-3.1,ft=8+W()*3,pt=ct?ht.XL-(ht.ty==="city"?13.5:15):ht.XR+(ht.ty==="city"?4.6:8),wt=De(y,tt,pt,yn(tt,pt)),st=ct?-1:1,Jt=v(rn(j0,W)),rt=(_t,St)=>st>0?[_t,St]:[-St,-_t];if(et.ct){let _t=V0[et.ct];H0(P,w,wt,st,K,ft,Math.max(2,Math.min(9,_t.f[0]+(W()*(_t.f[1]-_t.f[0]+1)|0))),_t,W,1);continue}P.box(wt,...rt(0,ft),-.5,At+.4,-K/2,K/2,Jt,j(Jt,.8));let ce=-st,Kt=st>0?-.03:.03;for(let _t=-K/2+.4,St=0;_t+3<K/2+.2;_t+=3.4,St++)Xi(w,wt,Kt,ce,.25,2.5,_t,_t+2.9,W()<.8?1:.2),P.box(wt,...rt(-.9,0),2.75,2.85,_t-.1,_t+3,v(rn(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],W))),P.box(wt,...rt(-.14,0),2.9,3.6,_t,_t+2.9,v(rn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],W)));for(let _t=1;_t<Rt;_t++)for(let St=-K/2+1;St<K/2-1.4;St+=2.6)Xi(w,wt,Kt,ce,.9+_t*3.1,2.3+_t*3.1,St,St+1.3,W()<.6?1:.25);for(let _t=1;_t<Rt;_t++)W()<.6&&P.box(wt,...rt(-.9,0),_t*3.1+.35,_t*3.1+.45,-K/2+.6,K/2-.6,j(Jt,.85))}}function Vc(){let y=c.K,_=y.truck?Py(y,c,Bn):Iy(y,c),A=Xe(Cy(y,c,Bn&&!e.phone)),P=Xe(new Ds({map:A,alphaTest:.45,roughness:.4,metalness:.05,envMap:mt.envMap}));Yt=P;for(let w of _){let Mt=w.o,Vt=new fi,Nt=(et,Q,lt)=>{let yt=new Sn(Xe(et),Q);return yt.castShadow=lt>0,yt.receiveShadow=lt>=0,Vt.add(yt),yt};for(let[et,Q,lt]of[[Mt.body,mt,1],[Mt.det,mt,0],[Mt.tx,P,1],[Mt.gls,Ut,0],[Mt.glow,Ct,-1],[Mt.lamp,It,-1],[Mt.tail,kt,-1],[Mt.amb,Xt,-1]])et.empty||Nt(et.geo(),Q,lt);if(Mt.led){let et=new Kn,Q=[];for(let lt of[0,1,2,0,2,3])Q.push(...Mt.led[lt]);et.setAttribute("position",new gn(Q,3)),et.setAttribute("uv",new gn([0,0,1,0,1,1,0,0,1,1,0,1],2)),Nt(et,at,-1)}let W={g:Vt,off:w.off,h:w.h,leaf:[]};for(let[et,Q,lt]of Mt.doors||[]){let yt=Nt(Q.geo(),mt,0);yt.position.set(-y.W-.06,0,et),yt.userData.k=lt,W.leaf.push(yt)}for(let et of Mt.gate||[])Gi.push(W.off-et);R.add(Vt),Be.push(W);for(let et of Mt.wh)for(let Q of[1,-1])pi.push({c:W,z:et.z,x:Q*(et.x-(et.dual?.13:0)),r:y.r,w:et.dual?1.9:1})}Rn=new er(Xe(Ay(Bn?30:16).geo()),ri,pi.length),Rn.frustumCulled=!1,Rn.castShadow=!0,R.add(Rn),on.push(Rn)}function ff(y){let _={i:y,s0:y*Yn,cx:So(y*Yn),g:new fi,own:[],T:[]},A=_.s0,P=A+Yn,w=new Ve,Mt=new Ve,Vt=[],Nt=[],W=(_.g.userData.ch71=1,af(Pt+y*7919)),et=Ze(A+Yn/2),Q=W()<et[2]?et[1]:et[0],lt=V.filter(S=>S.s+x+60>A&&S.s-x-60<P),yt=S=>(_.own.push(S),S),vt=v("#e2cf9c"),zt=v("#7d7866"),he=v("#6b5f52"),oe=v("#f3f7fb"),Ee=v("#8d8560"),de=[];for(let S=0;S<=ei;S++)de.push(A+Yn*S/ei);let Ue=xe.filter(S=>S[1]>A-40&&S[0]<P+40);for(let S of Ue)for(let K of[S[0],S[1]])K>A+.1&&K<P-.1&&de.push(K-.002,K+.002);de.sort((S,K)=>S-K);let un=de.map(S=>{let K=Ze(S);return u.map(tt=>re(_,S,tt,yn(S,tt,K)))});for(let S=0;S<de.length-1;S++){if(de[S+1]-de[S]<.01)continue;let K=(de[S]+de[S+1])/2,tt=de[S+1]-de[S],ht=Math.min(ei-1,Math.floor((K-A)/Yn*ei)),Rt=Ze(K),At=Tn(K),ft=At>.15&&hn.some(st=>(st[2]>20||st[3]==="f")&&K>st[0]-st[5]&&K<st[1]+st[5]),pt=He(Rt,"sea"),wt=He(Rt,"lag");for(let st=0;st<u.length-1;st++){let Jt=(u[st]+u[st+1])/2,rt=un[S][st],ce=un[S][st+1],Kt=un[S+1][st+1],_t=un[S+1][st],St=Ke(y*ei+ht,st+50)<Rt[2]?Rt[1]:Rt[0],Qt=St.fld&&Math.abs(Jt)>28&&Ke(Math.floor(K/45),st*3+1)<St.fld?Ke(Math.floor(K/60),st+9):Ke(y*ei+ht,st),ge=(rt[1]+ce[1]+Kt[1]+_t[1])/4,we=Math.max(Math.abs(rt[1]-ce[1])/(u[st+1]-u[st]),Math.abs(rt[1]-_t[1])/tt),Ie=j(v(St.g[Qt*St.g.length|0]),.93+Ke(y*ei+ht,st+7)*.14);(!St.fld||St.mt>300)&&(Ie=ci(Ie,v(St.g[0]),.82)),pt>.5&&(pe?4.7-Jt:Jt)>28&&ge<-1.3-h?Ie=j(vt,.95+Ke(ht,st)*.08):wt>.5&&(pe?4.7-Jt:Jt)<-30&&ge<-2-h||At>.15&&!ft?Ie=Ee:we>.95?Ie=ci(St.mt>200||St.tc?he:zt,Ie,.15+Ke(ht+y*ei,st)*.35):Jt>-14&&Jt<18&&ge<2&&(Ie=j(Ie,.9)),St.sn&&ge>St.sn*(.8+.4*Ke(y*ei+ht,st+3))&&(Ie=we>1.3?ci(Ie,oe,.45):j(oe,.93+Ke(ht,st)*.07)),w.up(rt,ce,Kt,_t,Ie)}}if(He(et,"est")>.05)for(let S=0;S<ei;S++)for(let[K,tt]of[[-340,-120],[-120,-30],[-30,38]]){let ht=A+Yn*S/ei,Rt=ht+Yn/ei;w.up(re(_,ht,K,-2.5-h),re(_,ht,tt,-2.5-h),re(_,Rt,tt,-2.5-h),re(_,Rt,K,-2.5-h),j(v(K<-200?"#2f93a8":"#3f9cae"),.94+Ke(y*ei+S,K)*.13))}if(He(et,"sea")>.05){for(let S=0;S<ei;S++)for(let[K,tt]of[[38,80],[80,200],[200,420],[420,900]]){let ht=A+Yn*S/ei,Rt=ht+Yn/ei;w.up(re(_,ht,K,-2.5-h),re(_,ht,tt,-2.5-h),re(_,Rt,tt,-2.5-h),re(_,Rt,K,-2.5-h),j(v(K<50?"#58b3b4":K<120?"#2f93a8":"#1f7596"),.94+Ke(y*ei+S,K)*.13))}if(W()<.45){let S=De(_,A+W()*Yn,170+W()*260,-2.5-h,W()*6),K=[ee(S,0,1.2,-2.5),ee(S,0,1.2,3),ee(S,0,8,0)],tt=v("#f5f0e4");w.box(S,-1.1,1.1,0,1,-4,4,v(rn(["#b8433a","#2f5f8f","#e0a63a"],W))),w.tri(K[0],K[1],K[2],tt),w.tri(K[1],K[0],K[2],tt)}}if(He(et,"vr")&&(y%7+7)%7===3){let S=De(_,A+40,pe?-325:330,-2.5-h),K=v("#6e6157");for(let ht=0;ht<7;ht++){let Rt=ee(S,(W()-.5)*70,0,(W()-.5)*60);Wn(w,Rt[0],Rt[1],Rt[2],16+W()*12,6+W()*4,K,W)}bs.temple(w,{...S,y:S.y+7},W);let tt={...ee(S,30,0,10)};w.box(S,24,34,0,14,-5,5,v("#9a8f82")),w.box(S,27,31,14,38,-2,2,v("#8e8070"));{let ht=ee(S,29,40,0);Wn(w,...ht,2.2,2.6,v("#8e8070"),W)}}if(He(et,"lag")>.05&&He(et,"est")<.5){for(let S=0;S<ei;S+=2){let K=A+Yn*S/ei,tt=K+Yn/ei*2;w.up(re(_,K,-230,-2.1-h),re(_,K,-34,-2.1-h),re(_,tt,-34,-2.1-h),re(_,tt,-230,-2.1-h),j(v("#5d9a96"),.94+Ke(y,S)*.12))}if(W()<.35){let S=De(_,A+W()*Yn,-80-W()*50,-2.1-h,W()*.6),K=v("#8a6a45");w.box(S,-2,2,0,1,-8,8,v("#4a3524")),w.box(S,-1.7,1.7,1,2.6,-5.5,6,K),w.gable(S,-2.1,2.1,2.6,1,-6,6.5,v("#b08d5c"),K)}}for(let S of me){let K=S[5],tt=S[2],ht=S[3],Rt=Math.max(S[0]-K,A),At=Math.min(S[1]+K,P);if(At<=Rt)continue;if(ht!=="f")if(tt<20)for(let[rt,ce]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])w.up(re(_,Rt,rt,-tt*.8),re(_,Rt,ce,-tt*.8),re(_,At,ce,-tt*.8),re(_,At,rt,-tt*.8),j(v("#3f86a0"),.95+Ke(y,rt)*.1));else{let rt=(S[0]+S[1])/2,ce=Math.min(16,(S[1]-S[0])*.16);for(let Kt=0;Kt<2;Kt++){let _t=Math.max(Rt,rt-ce+Kt*ce),St=Math.min(At,rt+Kt*ce);if(St>_t)for(let[Qt,ge]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])w.up(re(_,_t,Qt,-tt+Math.max(Math.abs(Qt),0)*.11+1.4),re(_,_t,ge,-tt+Math.abs(ge)*.11+1.4),re(_,St,ge,-tt+Math.abs(ge)*.11+1.4),re(_,St,Qt,-tt+Math.abs(Qt)*.11+1.4),j(v("#6fa9b4"),.95+Kt*.06))}}if(h||c)continue;let ft=ht==="m"?4:30,pt=Math.max(S[0]-ft,A),wt=Math.min(S[1]+ft,P),st=v(ht==="a"?"#8f9aa4":"#6f7c8a"),Jt=v("#bdb6a8");if(!(wt<=pt))if(ht==="v"){let rt=(ce,Kt,_t,St,Qt)=>{ze(w,_,pt,wt,[Kt,_t],[Kt,St],Qt),ze(w,_,pt,wt,[ce,St],[ce,_t],Qt),ze(w,_,pt,wt,[Kt,St],[ce,St],j(Qt,1.08))};if(rt(-3.6,-3.3,-1.1,.5,Jt),rt(8,8.3,-1.1,.5,Jt),ze(w,_,pt,wt,[8,-.95],[-3.3,-.95],j(Jt,.8)),S[2]>50){ze(w,_,pt,wt,[8.3,-3.4],[8.3,-1.1],Jt),ze(w,_,pt,wt,[-3.6,-1.1],[-3.6,-3.4],Jt),ze(w,_,pt,wt,[-3.6,-3.4],[8.3,-3.4],j(Jt,.7));for(let ce=Math.ceil((pt-S[0])/40)*40+S[0];ce<wt;ce+=40){let Kt=yn(ce,2,0);if(Kt>-6)continue;let _t=De(_,ce,2.35,0);for(let St=0;St<4;St++){let Qt=Lt(Kt-2,-3.4,St/4),ge=Lt(Kt-2,-3.4,(St+1)/4),we=3.6-St*.45;w.box(_t,-we,we,Qt,ge,-we*.55,we*.55,Jt)}}}else for(let _t=Math.floor((pt-S[0])/16)*16+S[0];_t<wt;_t+=16)for(let St=0;St<8;St++){let Qt=_t+16*St/8,ge=_t+16*(St+1)/8;if(Qt<pt-.01||Qt>=wt)continue;let we=en=>{let ln=nn((en*16-8)/6.4,-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-ln*ln))},Ie=Math.min(yn(Qt,0),yn(ge,0))-2,Fe=St===0||St===7,ye=Fe?Math.min(Ie,-4):we(St/8),be=Fe?Math.min(Ie,-4):we((St+1)/8),Ye=j(v("#8d7f6d"),.92+Ke(Math.round(Qt),St)*.14);if(w.quad(re(_,Qt,8.3,ye),re(_,ge,8.3,be),re(_,ge,8.3,-1.1),re(_,Qt,8.3,-1.1),Ye),w.quad(re(_,ge,-3.6,be),re(_,Qt,-3.6,ye),re(_,Qt,-3.6,-1.1),re(_,ge,-3.6,-1.1),Ye),!Fe)w.quad(re(_,Qt,-3.6,ye),re(_,ge,-3.6,be),re(_,ge,8.3,be),re(_,Qt,8.3,ye),j(Ye,.75));else{let en=St?Qt:ge,ln=St?1:-1,vn=[re(_,en,-3.6,Ie),re(_,en,8.3,Ie),re(_,en,8.3,we(St?St/8:1/8)),re(_,en,-3.6,we(St?St/8:1/8))];w.quad(...St?vn:vn.reverse(),j(Ye,.8))}}}else{for(let rt of[0,4.7])ze(w,_,pt,wt,[rt+2,-2.6],[rt+2,-.3],st),ze(w,_,pt,wt,[rt-2,-.3],[rt-2,-2.6],st),ze(w,_,pt,wt,[rt-2,-2.6],[rt+2,-2.6],st);for(let rt of[-2.6,7.3])ze(w,_,pt,wt,[rt+.06,.75],[rt-.06,.75],v("#c7ced6")),ze(w,_,pt,wt,[rt+.05,.65],[rt+.05,.75],st),ze(w,_,pt,wt,[rt-.05,.75],[rt-.05,.65],st);if(ht==="m")for(let rt of[S[0]+1,(S[0]+S[1])/2,S[1]-1])rt>=A&&rt<P&&w.box(De(_,rt,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,v("#b9b2a4"));else if(ht==="r"||ht==="o")for(let rt=Math.ceil(pt/30)*30;rt<wt;rt+=30)w.box(De(_,rt,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,v("#b9b2a4"));else{let rt=(S[0]+S[1])/2,ce=(S[1]-S[0])*.36,Kt=_t=>-4-(tt-26)*Math.pow(Math.min(1,Math.abs(_t-rt)/ce),2);for(let _t=Math.max(A,Math.ceil((rt-ce)/10)*10);_t<Math.min(P,rt+ce);_t+=10)for(let St of[-3,7.7]){let Qt=Math.min(_t+10,rt+ce),ge=re(_,_t,St,Kt(_t)),we=re(_,Qt,St,Kt(Qt)),Ie=1.6,Fe=en=>[en[0],en[1]+Ie,en[2]],ye=en=>[en[0],en[1]-Ie,en[2]],be=.9,Ye=(en,ln)=>[en[0]+ln,en[1],en[2]];w.quad(Ye(ye(ge),be),Ye(ye(we),be),Ye(Fe(we),be),Ye(Fe(ge),be),st),w.quad(Ye(ye(we),-be),Ye(ye(ge),-be),Ye(Fe(ge),-be),Ye(Fe(we),-be),st),w.up(Ye(Fe(ge),-be),Ye(Fe(ge),be),Ye(Fe(we),be),Ye(Fe(we),-be),j(st,1.1)),w.quad(Ye(ye(ge),-be),Ye(ye(we),-be),Ye(ye(we),be),Ye(ye(ge),be),j(st,.7))}for(let _t=Math.ceil(pt/30)*30;_t<wt;_t+=30){let St=Math.abs(_t-rt)<ce,Qt=St?Kt(_t):yn(_t,2,0)-2;if(Qt<-3.5)for(let ge of[-3,7.7])w.box(De(_,_t,ge,0),-.7,.7,Qt,-2.6,-.7,.7,st);St&&Qt<-6&&w.box(De(_,_t,2.35,0),-5.3,5.3,Qt-.5,Qt+.5,-.5,.5,st)}}if(ht==="r"&&S[1]-S[0]>=160){let rt=S[0]-5,ce=S[1]+5,Kt=Math.max(rt,A),_t=Math.min(ce,P),St=We?9.4:8.6;if(_t>Kt)for(let Qt of[-2.9,7.6])ze(w,_,Kt,_t,[Qt+.2,St],[Qt-.2,St],st),ze(w,_,Kt,_t,[Qt+.2,St-.45],[Qt+.2,St],st),ze(w,_,Kt,_t,[Qt-.2,St],[Qt-.2,St-.45],st),ze(w,_,Kt,_t,[Qt-.2,St-.45],[Qt+.2,St-.45],st);for(let Qt=rt,ge=0;Qt<=ce+.1;Qt+=10,ge++)if(!(Qt<A||Qt>=P)){for(let we of[-2.9,7.6])if(w.box(De(_,Qt,we,0),-.14,.14,-.6,St,-.16,.16,st),Qt+10<=ce+.1)for(let Ie of[1,-1]){let Fe=ge%2?[-.3,St-.2]:[St-.2,-.3],ye=re(_,Qt,we,Fe[0]),be=re(_,Qt+10,we,Fe[1]),Ye=.17,en=[[ye[0],ye[1]-Ye,ye[2]],[be[0],be[1]-Ye,be[2]],[be[0],be[1]+Ye,be[2]],[ye[0],ye[1]+Ye,ye[2]]];w.quad(...Ie>0?en:en.reverse(),st)}w.box(De(_,Qt,2.35,0),-5.2,5.2,St-.5,St-.1,-.12,.12,st)}}else if(ht==="m")for(let rt=Math.ceil(pt/5)*5;rt<wt;rt+=5)for(let ce of[-2.6,7.3])w.box(De(_,rt,ce,0),-.05,.05,-.4,.75,-.05,.05,st)}}for(let S of c?[]:Ue){let K=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let At=1;At<10;At++){let ft=Math.PI*(1-At/10);K.push([2.35+5.85*Math.cos(ft),3.8+5*Math.sin(ft)])}K.push([8.2,3.8],[8.2,1.4],[8.2,-1]);let tt=Math.max(S[0],A),ht=Math.min(S[1],P),Rt=new Ve;if(ht>tt){let At=Math.max(1,Math.ceil((ht-tt)/6));for(let ft=0;ft<At;ft++){let pt=Lt(tt,ht,ft/At),wt=Lt(tt,ht,(ft+1)/At),st=(pt+wt)/2,Jt=Math.abs((st%24+24)%24-12)/12,rt=Math.min(st-S[0],S[1]-st),ce=Math.max(0,1-rt/40);for(let Kt=0;Kt<K.length-1;Kt++){let _t=K[Kt],St=K[Kt+1],Qt=1-Math.abs((_t[1]+St[1])/2-4.4)/6,ge=.16+.5*(1-Jt)*Math.max(.25,Qt)+ce*.3;Rt.quad(re(_,pt,..._t),re(_,pt,...St),re(_,wt,...St),re(_,wt,..._t),j(ci([.62,.55,.44],[.75,.8,.85],ce),ge*(.94+.1*Ke(Math.round(st),Kt))))}Rt.up(re(_,pt,-3.5,-.9),re(_,pt,8.2,-.9),re(_,wt,8.2,-.9),re(_,wt,-3.5,-.9),j([.4,.36,.3],.3+.4*(1-Jt)+ce*.4))}for(let[ft,pt]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]])(ft<0?1:-1)>0?ze(Rt,_,tt,ht,[ft,pt+.1],[ft,pt],[.05,.05,.06]):ze(Rt,_,tt,ht,[ft,pt],[ft,pt+.1],[.05,.05,.06]);for(let ft=Math.ceil(tt/24)*24;ft<ht;ft+=24)for(let[pt,wt]of[[-3.4,.14],[7.96,.14]])Rt.box(De(_,ft,pt,0),0,wt,4.3,4.5,-.7,.7,[1,.9,.66]);_.g.add(new Sn(yt(Rt.geo()),nt))}for(let[At,ft]of[[S[0],-1],[S[1],1]]){if(At<A||At>=P)continue;let pt=_t=>j(v("#a2988a"),.9+Ke(_t,3)*.2),wt=At+ft*.35,st=(_t,St,Qt=wt)=>re(_,Qt,_t,St),Jt=(_t,St)=>w.quad(...ft<0?_t:[..._t].reverse(),St),rt=12.2;for(let _t=0;_t<K.length-1;_t++){let St=K[_t],Qt=K[_t+1];Math.abs(St[0]-Qt[0])>.01&&Jt([st(...St),st(...Qt),st(Qt[0],rt),st(St[0],rt)].map((Fe,ye)=>Fe),pt(_t));let ge=Fe=>{let ye=Fe[0]-2.35,be=Math.max(0,Fe[1]-3.8),Ye=Math.hypot(ye,be)||1;return[Fe[0]+ye/Ye*.9,Fe[1]+be/Ye*.9]},we=At+ft*.6;Jt([st(...St,we),st(...Qt,we),st(...ge(Qt),we),st(...ge(St),we)],j(v("#c9c0b0"),_t%2?1:.9));let Ie=[st(...St,At),st(...Qt,At),st(...Qt,we),st(...St,we)];w.quad(...ft<0?Ie:Ie.reverse(),j(v("#8d8474"),.8))}if(h)for(let _t=0;_t<7;_t++)for(let St=0;St<6;St++){let Qt=Lt(-14.5,18.5,St/6),ge=Lt(-14.5,18.5,(St+1)/6),we=Lt(-2-h,-1.2,_t/7),Ie=Lt(-2-h,-1.2,(_t+1)/7);Jt([st(Qt,we),st(ge,we),st(ge,Ie),st(Qt,Ie)],pt(St*5+_t*3))}for(let[_t,St]of[[-14.5,-3.5],[8.2,18.5]])for(let Qt=-1.2;Qt<rt;Qt+=1.675)for(let ge=0;ge<4;ge++)Jt([st(Lt(_t,St,ge/4),Qt),st(Lt(_t,St,(ge+1)/4),Qt),st(Lt(_t,St,(ge+1)/4),Qt+1.675),st(Lt(_t,St,ge/4),Qt+1.675)],pt(ge*7+Math.round(Qt*9)));let ce=De(_,At,2.35,0),Kt=ft<0?[-.4,.9]:[-.9,.4];if(w.box(ce,-17.2,16.6,rt,rt+.8,...ft<0?[-.6,.9]:[-.9,.6],v("#bdb4a4")),w.box(ce,-14,14,rt+.8,rt+2.6,...ft<0?[-.1,.9]:[-.9,.1],v("#9a9082")),Jt([st(-14.5,rt+.7),st(18.5,rt+.7),st(18.5,18),st(-14.5,18)].map((_t,St)=>_t),he),S[2]){let _t=yt(X0(S[2],S[3]>=1?S[3].toFixed(1)+" km":Math.round(S[3]*1e3/10)*10+" m")),St=yt(new fs({map:_t,emissive:"#ffffff",emissiveMap:_t,emissiveIntensity:0})),Qt=yt(new ls(9,1.5)),ge=new Sn(Qt,St),we=re(_,At+ft*.72,2.35,10.95);Ht.push(St),ge.position.set(...we),ge.rotation.y=-Math.atan2(ce.rz,ce.rx)+(ft<0?0:Math.PI),_.g.add(ge)}}}for(let S of J){if(S<A||S>=P)continue;let K=v("#4b4b50"),tt=ft=>(He(et,"lag")>.05?Math.max(yn(S-3,ft),yn(S+3,ft),-1.4):yn(S,ft))+.1,ht=[];for(let ft=-260;ft<-14;ft+=12)ht.push(ft);ht.push(-14,-6.4);for(let ft=0;ft<ht.length-1;ft++)w.up(re(_,S-3.2,ht[ft],tt(ht[ft])),re(_,S-3.2,ht[ft+1],tt(ht[ft+1])),re(_,S+3.2,ht[ft+1],tt(ht[ft+1])),re(_,S+3.2,ht[ft],tt(ht[ft])),K);let Rt=[11.2,18,30,60,100,170,260];for(let ft=0;ft<(He(Ze(S),"sea")>.3?1:Rt.length-1);ft++)w.up(re(_,S-3.2,Rt[ft],tt(Rt[ft])),re(_,S-3.2,Rt[ft+1],tt(Rt[ft+1])),re(_,S+3.2,Rt[ft+1],tt(Rt[ft+1])),re(_,S+3.2,Rt[ft],tt(Rt[ft])),K);for(let[ft,pt,wt,st]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])w.up(re(_,S-3.2,ft,wt),re(_,S-3.2,pt,st),re(_,S+3.2,pt,st),re(_,S+3.2,ft,wt),v("#5a5752"));for(let[ft,pt]of[[-5.2,1],[10,-1]]){let wt=De(_,S,ft,-.8);w.box(wt,-.25,.25,0,1.2,pt*4-.25,pt*4+.25,v("#d8d4c8"));for(let st=0;st<8;st++)w.box(wt,-.05,.05,1,1.12,pt*4-(pt>0?(st+1)*1.02:-st*1.02),pt*4-(pt>0?st*1.02:-(st+1)*1.02),v(st%2?"#f4f2ec":"#c62828"));w.box(wt,-.06,.06,0,3,pt*-4.6-.06,pt*-4.6+.06,zc);for(let st of[-.3,.3])w.box(wt,-.16,.16,2.5,2.8,pt*-4.6+st-.14,pt*-4.6+st+.14,v("#e8382c"))}let At=De(_,S+9,-11,-.9);w.box(At,-1.8,1.8,0,2.9,-1.8,1.8,v("#e8dfc8")),w.gable(At,-2.2,2.2,2.9,1.1,-2.2,2.2,v("#9a4a2a"),v("#e8dfc8")),Xi(Mt,At,1.84,1,1.1,2.1,-1.2,-.1,1),es(w,De(_,S+5.5,-7.6,-.85),W);for(let[ft,pt]of He(Ze(S),"sea")>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let wt=ft;for(let st=0,Jt=2+W()*3|0;st<Jt;st++){let rt=wt+pt*2.4,ce=De(_,S+(pt<0?1.5:-1.5),rt,tt(rt),pt<0?0:Math.PI);W0(w,ce,W),wt+=pt*7}for(let st=0;st<3;st++)es(w,De(_,S+(W()-.5)*5,ft+pt*(W()*1.2-.8),tt(ft)-.05,W()*6),W)}}if(!h&&!c){let S=[],K=[],tt=[],Rt=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(let pt of[0,4.7])for(let wt=0;wt<8;wt++){let st=A+Yn*wt/8,Jt=st+Yn/8;for(let rt=0;rt<3;rt++){let ce=Rt[rt],Kt=Rt[rt+1];for(let[_t,St]of[[st,ce],[st,Kt],[Jt,Kt],[st,ce],[Jt,Kt],[Jt,ce]])S.push(...re(_,_t,pt+St[0],St[1])),K.push(rt===0?-.5:rt===2?.5:0,rt===1?1:.86,0),tt.push(St[2],(_t-A)/2.4)}}let At=yt(new Kn);At.setAttribute("position",new gn(S,3)),At.setAttribute("normal",new gn(K,3)),At.setAttribute("uv",new gn(tt,2));let ft=new Sn(At,it);ft.receiveShadow=!0,_.g.add(ft)}if(n.unit&&n.unit.rack&&He(et,"rk")>.5)for(let S of[0,4.7]){w.box(De(_,A,S,0),-.001,.001,-.3,-.29,0,.01,v("#555555")),ze(w,_,A,P,[S+.07,-.1],[S-.07,-.1],v("#6a7078")),ze(w,_,A,P,[S+.07,-.3],[S+.07,-.1],v("#4e545c")),ze(w,_,A,P,[S-.07,-.1],[S-.07,-.3],v("#4e545c"));for(let K=A;K<P;K+=.8)w.box(De(_,K,S,0),-.07,.07,-.1,.03,-.2,.2,v("#8a9098"))}let xn=v("#9aa0a6"),Un=v("#6e5a4a"),On=v("#8d959e"),Vn=v("#7a3b2c");for(let S of c?[]:[-.84,.84,3.86,5.54])ze(w,_,A,P,[S+.04,0],[S-.04,0],xn),ze(w,_,A,P,[S+.04,-.17],[S+.04,0],Un),ze(w,_,A,P,[S-.04,0],[S-.04,-.17],Un);for(let S of c?[]:[A+30,A+90]){if(ni(S,3)||h&&V.some(tt=>Math.abs(tt.s-S)<x+4))continue;let K=V.some(tt=>Math.abs(tt.s-S)<x+8);for(let[tt,ht]of[[K?-9.3:-3.3,0],[K?13.6:8,4.7]]){let Rt=De(_,S,tt,0),At=Math.sign(ht-tt),ft=Math.abs(ht-tt),pt=(wt,st)=>w.box(Rt,At>0?.1:-ft-.2,At>0?ft+.2:-.1,wt,wt+st,-.04,.04,On);w.box(Rt,-.13,.13,-1.4,ke+.8,-.13,.13,On),pt(ke-.05,.08),pt(Ce+.32,.06),w.box(Rt,At>0?.2:-.65,At>0?.65:-.2,ke-.16,ke+.14,-.09,.09,Vn)}}for(let S of c?[]:[0,4.7])for(let K of[A+30,A+90])for(let tt=0;tt<6;tt++){let ht=tt/6,Rt=(tt+1)/6,At=K+60*ht,ft=K+60*Rt,pt=st=>ke-4*st*(1-st)*1.05,wt=(ht+Rt)/2;Vt.push(...re(_,At,S,pt(ht)),...re(_,ft,S,pt(Rt)),...re(_,At,S,Ce),...re(_,ft,S,Ce),...re(_,(At+ft)/2,S,pt(wt)),...re(_,(At+ft)/2,S,Ce))}if(h){let S=v("#cfcabf"),K=j(S,.72),tt=-.9-h,ht=v("#45454b"),Rt=ft=>Tn(ft)>.02;ze(w,_,A,P,[7.9,-.28],[-3.2,-.28],j(S,.8));for(let[ft,pt,wt,st]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]])ze(w,_,A,P,[pt,wt],[pt,st],S),ze(w,_,A,P,[ft,st],[ft,wt],S),ze(w,_,A,P,[pt,st],[ft,st],j(S,1.07));ze(w,_,A,P,[8.2,-1.45],[8.2,-1.1],S),ze(w,_,A,P,[-3.5,-1.1],[-3.5,-1.45],S),ze(w,_,A,P,[5,-3.1],[8.2,-1.45],K),ze(w,_,A,P,[-3.5,-1.45],[-.3,-3.1],K),ze(w,_,A,P,[-.3,-3.1],[5,-3.1],j(K,.85));for(let ft of[-.84,.84,3.86,5.54])for(let pt=A;pt<P;pt+=3)w.box(De(_,pt+1.5,ft,0),-.3,.3,-.3,-.16,-1.05,1.05,j(S,.7));for(let ft=Math.ceil(A/30)*30;ft<P;ft+=30){let pt=De(_,ft,2.35,0),wt=Rt(ft)?yn(ft,2.35)-2:tt-.4;for(let st=0;st<2;st++){let Jt=st?.85:1.25,rt=st?1.45:1.1;w.box(pt,-rt,rt,wt,-4.5,-Jt,Jt,S)}for(let st=0;st<3;st++){let Jt=1.7+st*.85;w.box(pt,-Jt,Jt,-4.5+st*.48,-4.02+st*.48,-1.25,1.25,j(S,.97+st*.03))}w.box(pt,-1.15,1.15,tt,tt+1.1,-1.35,1.35,v("#e5c33c"))}let At=(ft,pt,wt,st)=>ze(w,_,A,P,[pt,tt+wt],[ft,tt+wt],st,15);if(l)!ni(A+Yn/2,40)&&Tn(A+Yn/2)<.02&&Tn(A)<.02&&Tn(P)<.02&&At(-9.2,-5.4,.1,v("#a3967c"));else{for(let[ft,pt]of[[-9.6,.6],[4.1,14.3]])At(ft,pt,.1,ht);At(.6,4.1,.3,v("#8f9a6a"));for(let ft of[.6,4.1])ze(w,_,A,P,ft<2?[ft,tt+.3]:[ft,tt+.1],ft<2?[ft,tt+.1]:[ft,tt+.3],v("#d9d4c6"),15);for(let[ft,pt]of[[-12.6,-9.6],[14.3,17.3]]){At(ft,pt,.26,v("#b9b1a1"));let wt=ft<0?pt:ft;ze(w,_,A,P,ft<0?[wt,tt+.1]:[wt,tt+.26],ft<0?[wt,tt+.26]:[wt,tt+.1],v("#d9d4c6"),15)}for(let ft=Math.ceil(A/8)*8;ft<P;ft+=8)for(let pt of[-6.2,-2.8,7.5,10.9])w.up(re(_,ft,pt-.08,tt+.13),re(_,ft,pt+.08,tt+.13),re(_,ft+3,pt+.08,tt+.13),re(_,ft+3,pt-.08,tt+.13),v("#ece8da"));for(let[ft,pt]of[[-11.2,1],[15.9,-1]])for(let wt=Math.ceil(A/40)*40;wt<P;wt+=40){let st=De(_,wt+10,ft,tt+.2);w.box(st,-.08,.08,0,7,-.08,.08,v("#7d858e")),w.box(st,pt>0?0:-2.4,pt>0?2.4:0,6.9,7.02,-.05,.05,v("#7d858e")),Mt.box(st,pt>0?1.5:-2.5,pt>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]),Nt.push(...re(_,wt+10,ft+pt*2,tt+7))}for(let ft=0;ft<(e.saver?2:6);ft++){let pt=W()<.5?-10.2-W()*2:14.8+W()*2;es(w,De(_,A+W()*Yn,pt,tt+.26,W()*6.28),W)}}for(let ft of lt){let pt=ft.s-x,wt=ft.s+x,st=Math.max(pt,A),Jt=Math.min(wt,P),rt=v("#d3cfc6"),ce=v("#aab0b7"),Kt=v(l?l.line:(d&&d.c||["#2A7AD0"])[0]),_t=v("#e9ecef"),St=v("#c9d0d6"),Qt=v("#8a929b");if(Jt>st){for(let[we,Ie,Fe]of[[-9.2,-1.78,1],[6.48,13.9,0]]){ze(w,_,st,Jt,[Ie,.82],[we,.82],rt),ze(w,_,st,Jt,[Ie,-1.2],[Ie,.82],ce),ze(w,_,st,Jt,[we,.82],[we,-1.2],ce);let ye=Fe?Ie-.75:we+.6;ze(w,_,st,Jt,[ye+.18,.835],[ye,.835],v("#f2c230"));let be=Fe?we:Ie,Ye=Fe?-1:1,en=(vn,gi,gs)=>{ze(w,_,st,Jt,[be+.07,vn],[be+.07,gi],gs),ze(w,_,st,Jt,[be-.07,gi],[be-.07,vn],gs)};en(.82,1.9,_t),en(1.9,2.1,Kt),en(4.5,4.75,Kt),ze(Mt,_,st,Jt,[be+.03,2.1],[be+.03,4.5],[.5,.62,.7]),ze(Mt,_,st,Jt,[be-.03,4.5],[be-.03,2.1],[.5,.62,.7]);let ln=[];for(let vn=0;vn<=7;vn++){let gi=vn/7;ln.push([Fe?Lt(be-1.1,.2,gi):Lt(4.5,be+1.1,gi),Fe?4.55+4.3*Math.sin(gi*1.45):4.55+4.3*Math.sin((1-gi)*1.45)])}for(let vn=0;vn<7;vn++)ze(w,_,st,Jt,ln[vn+1],ln[vn],j(_t,.94+vn%2*.04)),ze(w,_,st,Jt,[ln[vn][0],ln[vn][1]-.14],[ln[vn+1][0],ln[vn+1][1]-.14],j(St,.9));for(let vn=Math.ceil(st/12)*12;vn<Jt;vn+=12){let gi=De(_,vn,be,0);w.box(gi,-.14,.14,-1.2,4.8,-.14,.14,Qt);for(let Pi=0;Pi<7;Pi++){let Br=ln[Pi],ur=ln[Pi+1],xi=re(_,vn,Br[0],Br[1]-.4),xs=re(_,vn,ur[0],ur[1]-.4),kr=.07;w.quad([xi[0],xi[1],xi[2]+kr],[xs[0],xs[1],xs[2]+kr],[xs[0],xs[1]+.3,xs[2]+kr],[xi[0],xi[1]+.3,xi[2]+kr],Qt),w.quad([xs[0],xs[1],xs[2]-kr],[xi[0],xi[1],xi[2]-kr],[xi[0],xi[1]+.3,xi[2]-kr],[xs[0],xs[1]+.3,xs[2]-kr],Qt)}let gs=Fe?be+3:be-3;Mt.box(De(_,vn+4,gs,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]),Nt.push(...re(_,vn+4,gs,5.5)),Math.round(vn/12)%3===1&&w.box(De(_,vn+6,Fe?be+1.1:be-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,Kt)}}if(n.unit&&n.unit.ft){let we=v("#7a7264");for(let[Ie,Fe]of[[-9.2,-1],[13.9,1]]){ze(w,_,st,Jt,Fe>0?[Ie+.5,-5.8]:[Ie-.5,3.1],Fe>0?[Ie+.5,3.1]:[Ie-.5,-5.8],we),ze(w,_,st,Jt,Fe>0?[Ie-.12,3.1]:[Ie+.12,.8],Fe>0?[Ie-.12,.8]:[Ie+.12,3.1],j(we,1.1)),ze(w,_,st,Jt,Fe>0?[Ie+.5,3.1]:[Ie+.12,3.1],Fe>0?[Ie-.12,3.1]:[Ie-.5,3.1],j(we,1.2));for(let ye=Math.ceil(st/2.4)*2.4;ye<Jt-1.4;ye+=2.4)w.box(De(_,ye+.7,Ie+Fe*.19,0),-.31,.31,3.1,4.1,-.7,.7,j(we,.95+Ke(Math.round(ye),3)*.15));for(let ye of[pt+3,ft.s,wt-3])if(ye>=A&&ye<P){let be=De(_,ye,Ie+Fe*1.6,0),Ye=ee(be,0,tt,0);Zn(w,...Ye,6.2-tt,3.4,2.8,we),w.box(be,-2,2,6.1,6.3,-2,2,j(we,1.1));for(let en=0;en<8;en++){let ln=en*.785;w.box(ks(be,Math.cos(ln)*2.6,0,Math.sin(ln)*2.6),-.5,.5,6,7.3,-.5,.5,j(we,1.08))}w.box(be,-.07,.07,6.2,14,-.07,.07,v("#4a3a2a")),w.box(be,-.03,.03,11.2,13.8,.07,3.4,v("#f26a1b"))}}}ze(w,_,st,Jt,[13.9,-5.6],[13.9,-1.2],rt),ze(w,_,st,Jt,[-9.2,-1.2],[-9.2,-5.6],rt),ze(w,_,st,Jt,[-9.2,-5.6],[13.9,-5.6],j(rt,.6)),ze(w,_,st,Jt,[13.97,-1.6],[13.97,-1.2],Kt),ze(w,_,st,Jt,[-9.27,-1.2],[-9.27,-1.6],Kt);for(let[we,Ie]of[[-9.2,-1],[13.9,1]]){for(let Fe=Math.ceil(st/5)*5;Fe<Jt-4;Fe+=5){let ye=re(_,Fe+.4,we+Ie*.04,-4.7),be=re(_,Fe+4.4,we+Ie*.04,-4.7),Ye=[ye,be,[be[0],-2.1,be[2]],[ye[0],-2.1,ye[2]]];Mt.quad(...Ie>0?Ye:Ye.reverse(),[.86,.8,.62])}for(let Fe=Math.ceil(st/24)*24;Fe<Jt;Fe+=24)w.box(De(_,Fe,we-Ie*1.1,0),-.55,.55,tt,-5.6,-.55,.55,S)}let ge=Math.round((Jt-st)/5*(e.saver?.5:1));for(let we=0;we<ge;we++){let Ie=st+W()*(Jt-st),Fe=W()<.65?-7-W()*1.8:8.2+W()*5;es(w,De(_,Ie,Fe,.82,W()*6.28),W)}}for(let[ge,we]of[[pt,-1],[wt,1]])if(ge>=A&&ge<P){let Ie=De(_,ge,2.35,0);for(let[Fe,ye]of[[-11.55,-4.2],[4.2,11.55]])w.box(Ie,Fe,ye,-5.6,.82,-.12,.12,rt);w.box(Ie,-11.55,11.55,-5.6,-3.1,-.12,.12,rt)}for(let[ge,we]of[[-9.2,-1],[13.9,1]])for(let Ie=0;Ie<12;Ie++){let Fe=ft.s-10-Ie*1.5;if(Fe<A||Fe>=P)continue;let ye=Lt(-4.6,tt,Ie/12),be=De(_,Fe,ge+we*1.5,0);w.box(be,-1.3,1.3,ye-.7,ye,-.8,.8,ce);for(let Ye of[-1.3,1.3])w.box(be,Ye-.05,Ye+.05,ye,ye+1.1,-.8,.8,Kt);Ie%3===0&&w.box(be,-1.5,1.5,ye+2.6,ye+2.75,-2.4,2.4,_t)}}}c&&Gc(_,A,P,w,Mt,Vt,Nt,lt,W,Q,et,yt,Ue),le();let kn=c||h?[]:qt.filter(S=>S.s+S.ph+200>A&&S.s-S.ph-200<P&&!ni(S.s,S.ph)&&Tn(S.s)<.02&&Tn(S.s-S.ph)<.02&&Tn(S.s+S.ph)<.02);for(let S of c?[]:lt.concat(kn)){let K=S.ph||x,tt=Me[S.tp]||Me.mid;if(!h){let Rt=Math.max(S.s-K,A),At=Math.min(S.s+K,P),ft=S.tp==="small",pt=dt(Ze(S.s),S),wt=st=>st>=A&&st<P;{let st=S.in||K,Jt=S.s-st-95,rt=S.s-st-35,ce=S.s+K+35,Kt=S.s+K+95,_t=v("#7d746a"),St=v("#6b625a");for(let Qt of ve[S.tp]||[]){let ge=Qt>9?4.7:0,we=Qt-ge,Ie=Math.max(rt,A),Fe=Math.min(ce,P);if(Fe>Ie){ze(w,_,Ie,Fe,[Qt+2.2,-.16],[Qt-2.2,-.16],_t);for(let ye of[-.84,.84]){let be=Qt+ye;ze(w,_,Ie,Fe,[be+.04,0],[be-.04,0],xn),ze(w,_,Ie,Fe,[be+.04,-.15],[be+.04,0],Un),ze(w,_,Ie,Fe,[be-.04,0],[be-.04,-.15],Un)}for(let ye=Math.ceil(Ie/.9)*.9;ye<Fe;ye+=.9)w.box(De(_,ye,Qt,-.16),-1.3,1.3,0,.06,-.12,.12,St)}for(let[ye,be,Ye]of[[Jt,rt,1],[ce,Kt,0]])for(let en=ye+Math.max(0,Math.ceil((A-ye)/1.5))*1.5;en<Math.min(be,P);en+=1.5){let ln=Math.min(en+1.5,be),vn=ur=>{let xi=dn(ye,be,ur);return ge+we*(Ye?xi:1-xi)},gi=vn(en),gs=vn(ln),Pi=ln-en,Br=-Math.atan2(gs-gi,Pi);for(let ur of[-.84,.84]){let xi=De(_,en+Pi/2,(gi+gs)/2+ur,0,Br);w.box(xi,-.05,.05,-.15,0,-Pi/2-.06,Pi/2+.06,xn)}w.box(De(_,en+Pi/2,(gi+gs)/2,-.17,Br),-1.5,1.5,0,.05,-Pi/2,Pi/2,_t)}}}if(At>Rt){let st=v(pt.pv),Jt=v("#9d968a"),rt=v(pt.cn),ce=v("#dfe6ea"),Kt=v("#f2c230");for(let[Qt,ge,we]of tt){if(ze(w,_,Rt,At,[ge,.82],[Qt,.82],st),ze(w,_,Rt,At,[ge,-1],[ge,.82],Jt),ze(w,_,Rt,At,[Qt,.82],[Qt,-1],Jt),we!==0){let ln=ge-.75;ze(w,_,Rt,At,[ln+.16,.835],[ln,.835],Kt)}if(we!==1){let ln=Qt+.6;ze(w,_,Rt,At,[ln+.16,.835],[ln,.835],Kt)}let Ie=we===1?Qt-.4:Qt+.75,Fe=we===0?ge+.4:ge-.75,ye=(Ie+Fe)/2,be=ft?10:S.tp==="mid"?95:Math.min(K,170),Ye=Math.max(Rt,S.s-be),en=Math.min(At,S.s+be);en>Ye&&(ze(w,_,Ye,en,[Fe,4.75],[ye,5.25],rt),ze(w,_,Ye,en,[ye,5.25],[Ie,4.75],rt),ze(w,_,Ye,en,[ye,5.13],[Fe,4.63],ce),ze(w,_,Ye,en,[Ie,4.63],[ye,5.13],ce),ze(w,_,Ye,en,[Fe+.01,4.5],[Fe+.01,4.78],ce),ze(w,_,Ye,en,[Ie-.01,4.78],[Ie-.01,4.5],ce));for(let ln=Math.ceil(Rt/15)*15;ln<At;ln+=15)if(Math.abs(ln-S.s)<be+1){let vn=De(_,ln,ye,.82);w.box(vn,-.14,.14,0,4.3,-.14,.14,ce),w.box(vn,-2.6,2.6,3.75,3.87,-.06,.06,ce),Mt.box(vn,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]),Nt.push(...re(_,ln,ye-1.3,4.3)),Math.round(ln/15)%2&&!ft&&w.box(De(_,ln+6,ye,.82),-.35,.35,.05,.5,-1.2,1.2,v("#3f6f8f"))}else if(we!==1||ln<S.s||ln>S.s+120){let vn=De(_,ln,(Qt+ge)/2,.82);w.box(vn,-.07,.07,0,4.6,-.07,.07,On),Mt.box(vn,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]),Nt.push(...re(_,ln,(Qt+ge)/2,5.2))}}let _t={small:.45,mid:1,giant:1.5,term:2.3}[S.tp]*(e.saver?.5:1),St=Math.round((At-Rt)/5*_t);for(let Qt=0;Qt<St;Qt++){let ge=tt[W()*tt.length|0],we=Rt+W()*(At-Rt),Ie=Lt(ge[0]+.6,ge[1]-(ge[2]===0?.6:1.3),W());ge[0]<0&&we>=S.s+84||es(w,De(_,we,Ie,.82,W()*6.28),W)}for(let Qt of ne(S))wt(Qt.q)&&Pe(w,Mt,De(_,Qt.q,Qt.x,.82),Qt.k,W)}S.s>=A&&S.s<P&&Te(w,Mt,_,S,tt[0][0],pt,W)}let ht=(h?[[S.s-34,-8.7,1],[S.s-34,13.4,-1],[S.s+20,-8.7,1],[S.s+20,13.4,-1]]:(()=>{let Rt=Me[S.tp]||Me.mid,At=Rt[0],ft=Rt[Rt.length-1],pt=S.ph||x,wt=At[0]+.9,st=ft[1]-.8,Jt=(At[0]+At[1])/2,rt=Math.min(46,pt*.35);return[[S.s-pt*.68,wt,1],[S.s-pt*.68,st,-1],[S.s-20,st,-1],[S.s+rt,wt,1],[S.s+rt,st,-1],[S.s-pt+8,Jt,0],[S.s+pt-4,Jt,0]]})()).filter(Rt=>Rt[0]>=A&&Rt[0]<P);if(ht.length){let Rt=yt(yy(S.en,S.mr)),At=yt(new fs({map:Rt,emissive:"#ffffff",emissiveMap:Rt,emissiveIntensity:0})),ft=yt(new ls(4.6,1.44));Ht.push(At);for(let[pt,wt,st]of ht){let Jt=De(_,pt,wt,.82);for(let rt of[0,Math.PI]){let ce=new Sn(ft,At);ce.rotation.y=st*Math.PI/2-Math.atan2(Jt.rz,Jt.rx)+rt,ce.position.set(Jt.x+Math.sin(ce.rotation.y)*.02,2.95,Jt.z+Math.cos(ce.rotation.y)*.02),_.g.add(ce)}for(let rt of[-2.1,2.1])st?w.box(Jt,-.06,.06,0,2.8,rt-.06,rt+.06,On):w.box(Jt,rt-.06,rt+.06,0,2.8,-.16,-.05,On)}}}let As=He(et,"sea")>.1,hi=(S,K,tt)=>{if(Tn(S)>.02&&!(Math.abs(K)>40&&hn.some(ht=>ht[3]==="f"||ht[2]>20&&Math.abs(S-(ht[0]+ht[1])/2)>26))||Oe.some(ht=>Math.abs(ht-S)<9+tt)||Q.lag&&(pe?4.7-K:K)<-32&&(pe?4.7-K:K)>-190)return!1;if(c){let ht=En(S);return K>-43-tt&&K<ht.XR+16+tt&&lt.some(Rt=>Math.abs(Rt.s-S)<x+25)?!1:K<-16-tt-(ht.ty==="city"&&tt>3?16:0)||K>ht.XR+3+tt+(ht.ty==="city"&&tt>3?14:0)}return K>-34-tt&&K<36+tt&&lt.concat(qt).some(ht=>S>ht.s-(ht.in||ht.ph||x)-110&&S<ht.s+(ht.ph||x)+110)?!1:K<-33-tt||K>14.5+tt},Ts=(S,K)=>{for(let tt=0;tt<6;tt++){let ht=A+W()*Yn,Rt=W(),At=c?W()<.5?-(16.1+S+Rt*Rt*K):En(ht).XR+3.1+S+Rt*Rt*(As?16:K):W()<.5?-(33.1+S+Rt*Rt*K):14.6+S+Rt*Rt*(As?16:K);if(hi(ht,At,S))return[ht,At]}return null},lo=Math.round(He(et,"tr")*g*(lt.length?.7:1));for(let S=0;S<lo;S++){let K=Ts(1.5,Q.tr>100?330:260);if(K){let tt=yn(...K);if(Q.sn&&tt>Q.sn*.8)continue;G0(w,...re(_,K[0],K[1],tt-.15),Q,W()<Q.palm,W,Math.abs(K[1])>90)}}for(let S=0;S<26*g;S++){let K=Ts(0,50);K&&fy(w,...re(_,K[0],K[1],yn(...K)-.1),Q,W)}for(let S=0;S<70*g;S++){let K=A+W()*Yn,tt=c?W()<.6?En(K).XL-1.6-(En(K).ty==="city"?3:0)-W()*14:En(K).XR+1.6+(En(K).ty==="city"?3:0)+W()*6:W()<.75?-6.6-W()*24:11.4+W()*5;if(Tn(K)>.02||ni(K,1)||Oe.some(wt=>Math.abs(wt-K)<5)||lt.some(wt=>Math.abs(wt.s-K)<x+25))continue;let[ht,Rt,At]=re(_,K,tt,yn(K,tt)-.05),ft=j(v(rn(Q.lf,W)),1+W()*.5),pt=.3+W()*.5;for(let wt=0;wt<3;wt++){let st=W()*6.28,Jt=Math.cos(st)*.35,rt=Math.sin(st)*.35,ce=[ht+Jt*1.4,Rt+pt,At+rt*1.4];w.tri([ht-rt*.4,Rt,At+Jt*.4],[ht+rt*.4,Rt,At-Jt*.4],ce,ft,[0,1,0]),w.tri([ht+rt*.4,Rt,At-Jt*.4],[ht-rt*.4,Rt,At+Jt*.4],ce,ft,[0,1,0])}}for(let S=0,K=Q.hs*(.5+W());S<K;S++){let tt=Ts(6,120);tt&&py(w,Mt,De(_,tt[0],tt[1],yn(...tt),(W()-.5)*.9+(W()<.5?0:1.57)),W)}let oi={tearow:[8,70,1],teafac:[22,120,1],sholawood:[11,120,1],toda:[4,40,1],hutk:[6,90,1],flags:[9,50,1],terrace:[14,120,1],niger:[11,70,1],boulders:[12,130,1],mandapa:[10,90],monolith:[4,40,1],mangrove:[1.5,60,1],salt:[9,70],flamingo:[7,50],pylon:[6,120],buffalo:[1,28],paddy:[11,60],fort:[128,110,1],sheep:[8,60],cane:[9,55],mill:[30,110],banana:[5,40,1],bullock:[3,40],vine:[8,50],onionshed:[7,60],onionrow:[7,30],laterite:[4,40,1],cotton:[7,40],factory:[24,90],wtank:[8,80],fboat:[3,12],mangorow:[9,50],crates:[3,20],deepmala:[4,30],cave:[62,60,1],strawrow:[9,40],poly:[14,60],stall:[5,14],flowers:[11,60,1],wada:[17,50],buruj:[19,45],palace:[42,70],chhatri:[5,50],bamboo:[3,45,1],chital:[8,30],tigers:[2,14],safari:[3,16]},Ei={lakepalace:[-105,-12],seafort:[300,90],trawler:[95,150],ghats:[-40,0]};for(let[S,K,tt]of Q.ex||[])for(let ht=0,Rt=K>4&&oi[S]?K*Math.max(.5,g):K,At=Rt*(.4+1.2*W())+W()|0;ht<At;ht++){let ft=oi[S],pt=S==="turbine",wt=Ei[S];if(wt){if(S==="ghats"&&c)continue;let rt=A+W()*Yn,ce=(S==="trawler"&&Q.est&&W()<.5?-1:1)*wt[0]+(wt[1]?W()*wt[1]*(S==="trawler"&&Q.est?.5:1):0);if(Tn(rt)>.02||ni(rt,40)||S==="ghats"&&lt.some(Kt=>Math.abs(Kt.s-rt)<x+30))continue;bs[S](w,De(_,rt,pe?4.7-ce:ce,S==="ghats"?.2:-2.5-h,S==="ghats"||S==="lakepalace"?0:W()*6),W,tt);continue}if(ft){let rt=null;if(xy.has(S)&&Q.lag){for(let _t=0;_t<6&&!rt;_t++){let St=A+W()*Yn,Qt=(pe?-1:1)*-(S==="mangrove"?31+W()*9:S==="salt"?178+W()*40:46+W()*26);Tn(St)<.02&&!ni(St,5)&&!lt.some(ge=>Math.abs(ge.s-St)<x+25)&&!(c&&Qt>-45)&&(rt=[St,Qt])}if(!rt&&S!=="mangrove")continue}if(rt||(rt=Ts(ft[0],ft[1])),!rt)continue;let ce=yn(...rt);if(S==="fort"){if([-92,-46,46,92].some(St=>Tn(rt[0]+St)>.02))continue;let _t=De(_,rt[0],rt[1],ce,0);_t.gy=St=>{let Qt=0,ge=1e9;for(let Fe=-60;Fe<=60;Fe+=5){let ye=re(_,rt[0]+Fe*2,rt[1],0),be=(ye[0]-St[0])**2+(ye[2]-St[2])**2;be<ge&&(ge=be,Qt=rt[0]+Fe*2)}let we=re(_,Qt,0,0),Ie=re(_,Qt,1,0);return yn(Qt,(St[0]-we[0])*(Ie[0]-we[0])+(St[2]-we[2])*(Ie[2]-we[2]))},bs.fort(w,_t,W,tt);continue}if(!ft[2]&&Math.abs(ce-yn(rt[0],rt[1]+4))>1.8)continue;let Kt=S==="cane"||S==="tearow"||S==="niger"||S==="vine"||S==="cotton"||S==="onionrow"||S==="laterite"||S==="paddy"||S==="strawrow"||S==="poly";bs[S](w,De(_,rt[0],rt[1],S==="flamingo"&&Q.lag?-1.8-h:ce,Kt?(W()-.5)*.12:S==="cave"?rt[1]>0?Math.PI:0:S==="fort"?W()*.6:(W()-.5)*.3+(W()<.5?0:1.57)),W,tt);continue}let st=Ts(S==="rock"||S==="cow"||S==="camel"?1:S==="gopuram"||S==="dome"?14:pt?120:9,pt?240:S==="cow"?28:S==="rock"?70:60);if(!st)continue;let Jt=yn(...st);Math.abs(Jt-yn(st[0],st[1]+3))>2.4&&S!=="rock"||bs[S](w,De(_,st[0],st[1],Jt,pt?(W()-.5)*.5:S==="cow"||S==="camel"||S==="rock"?W()*6.28:W()<.5?0:1.57),W,tt)}for(let S of L)S[0]>=A&&S[0]<P&&bs[S[2]](w,De(_,S[0],S[1],yn(S[0],S[1])-1),W);if(W()<He(et,"wf")&&!lt.length){let S=A+20+W()*80;if(!Tn(S)&&!ni(S,40)){let K=[200,170,145,120,100,86,74,62,52,42,34],tt=yn(S,200),ht=1.6+W()*1.6;for(let Rt=0;Rt<K.length-1;Rt++){let At=yn(S,K[Rt])+.5,ft=yn(S,K[Rt+1])+.5;At-ft>Math.max(1.5,(K[Rt]-K[Rt+1])*.36)&&w.up(re(_,S-ht,K[Rt],At),re(_,S+ht,K[Rt],At),re(_,S+ht*1.2,K[Rt+1],ft),re(_,S-ht*1.2,K[Rt+1],ft),j([.86,.93,.97],.9+W()*.12))}}}for(let S=0;S<Q.tw*(e.saver?.5:1);S++){let K=Ts(12,260);K&&my(w,Mt,De(_,K[0],K[1],yn(...K),(W()-.5)*.3),W)}if(Q.ct){let S=V0[Q.ct],K=()=>S.f[0]+(W()*(S.f[1]-S.f[0]+1)|0);for(let tt of[1,0])for(let ht=c?1:0;ht<(e.saver||e.phone?2:3);ht++)for(let Rt=A+W()*8;Rt<P-6;){let At=9+W()*7,ft=Rt+At/2;if(Rt+=At+(W()<.35?8+W()*8:1.5),ft>P-3)break;let pt=9+W()*4,wt=(h?[21,42,74]:[19,40,72])[ht]+W()*5,st=c?En(ft):null,Jt=tt?-(wt+17)-(c?14:0):c?st.XR+24+wt*.6+W()*6:wt;if(W()<.1||Tn(ft)>.02||ni(ft,30)||Oe.some(Kt=>Math.abs(Kt-ft)<At/2+8)||(!ht||c)&&lt.some(Kt=>Math.abs(Kt.s-ft)<x+28))continue;let rt=Jt+(tt?-pt:pt),ce=Math.min(yn(ft,Jt),yn(ft,rt));Math.abs(yn(ft,Jt)-yn(ft,rt))>5||H0(w,Mt,De(_,ft,Jt,ce),tt?-1:1,At,pt,Math.max(1,ht?K():Math.min(6,K())),S,W,0)}if(S.lm&&W()<.26){let tt=Ts(S.lm==="gopuram"?10:36,60);(tt&&Math.abs(tt[1])>50||tt&&S.lm==="gopuram")&&bs[S.lm](w,De(_,tt[0],tt[1],yn(...tt),(W()-.5)*.3),W)}}if(Q.cty&&!h&&!c&&!lt.length&&!me.some(S=>S[1]+80>A&&S[0]-80<P))for(let S of[-31,13.2]){let K=v("#b3a994");ze(w,_,A,P,[S+.12,-1],[S+.12,1.1],K,30),ze(w,_,A,P,[S-.12,1.1],[S-.12,-1],K,30),ze(w,_,A,P,[S+.12,1.1],[S-.12,1.1],j(K,1.1),30)}_.T=_.T.map(([S,K])=>{if(!Eo){let ht=new Ve;bs.rotor(ht),on.push(Eo=ht.geo())}let tt=new Sn(Eo,ut);return tt.castShadow=!0,tt.position.set(S.x,S.y+63,S.z),tt.rotation.y=-Math.atan2(S.rz,S.rx),tt.userData.a=K,_.g.add(tt),tt});{let S=new Sn(yt(w.geo()),ut);S.castShadow=S.receiveShadow=!0,_.g.add(S)}Mt.empty||_.g.add(new Sn(yt(Mt.geo()),bt));let ct=(S,K,tt)=>{let ht=yt(new Kn);ht.setAttribute("position",new gn(S,3)),_.g.add(new K(ht,tt))};ct(Vt,oa,Tt),Nt.length&&!e.saver&&ct(Nt,aa,Z),R.add(_.g),Ss.set(y,_)}function Ca(y){R.remove(y.g);for(let _ of y.own){_.dispose();let A=Ht.indexOf(_);A>=0&&Ht.splice(A,1)}Ss.delete(y.i)}function Hc(y,_){let A=Math.floor((y-U)/Yn),P=Math.floor((y+D)/Yn),w=Math.floor(y/Yn);for(let Mt of[...Ss.values()])(Mt.i<A-1||Mt.i>P+1)&&Ca(Mt);for(let Mt=0,Vt=0;Mt<=P-w&&Vt<_;Mt++)for(let Nt of Mt?[w+Mt,w-Mt]:[w])Nt>=A&&Nt<=P&&!Ss.has(Nt)&&Vt<_&&(ff(Nt),Vt++)}let tn=n.rake||null,H=d?d.L:0,xt=d?d.n:tn?tn.cars.length+1:16,jt=tn&&tn.goods?$0:ki,Gt=tn&&tn.goods?ey:ts,Zt=tn&&tn.goods?.64:ed,Ne=tn&&tn.dual?Os*2+.02:Os,We=tn&&tn.dual,Ce=We?7.03:5.53,ke=We?8.2:7.1,_e=c?(Ma[c.kind]||Ma.ord).L:d?xt*H+(xt-1)*ts:tn?Ne+Zt-Gt+(xt-1)*(jt+Gt)+(tn.rear?ed+Os:0):xt*ds+(xt-1)*To,fn=c?(Ma[c.kind]||Ma.ord).fl:tn||d?no:1.1,wn=n.livery&&n.livery.vb&&!tn&&!d&&!c?2.2:c?.85:d?1.9:tn?{hood:3.5,dual:2.25}[tn.eng.k]||2.45:vi?Ai+Jn*.2:1.7,Be=[],on=[],Xe=y=>(on.push(y),y),Gn=null,Rn=null,pi=[],Je=0,Bn=!e.saver,Mn=[],Gi=[],ri=new Ds({vertexColors:!0,roughness:.6,metalness:.2}),Cr=tn||d||c?[1,1,1]:hf(n.livery)(1-.285),Gs=Cr[0]*.3+Cr[1]*.59+Cr[2]*.11,Vs=!(n.livery&&n.livery.vb)&&!tn&&!d&&!c&&(l?!!l.text:n.livery.wy2==null&&1-n.livery.wy-n.livery.wh>.36),An=new Ds({map:tn?Xe(tn.goods?(Gn=sy(tn.cars)).t:hy(tn.name)):Vs?Xe(by(Gs>.35?"#10204a":"#f6f8fb",l&&l.text)):null,transparent:!0,depthWrite:!1,roughness:.5});if(c)Vc();else if(d)Mi();else if(tn)is();else{let y=n.livery,_=y.vb&&(()=>{let Q=e.saver||e.phone?2048:4096,lt=ds/Jn*146,yt=22,vt=Q/8,zt=oe=>{let Ee=Xe(ps(Q,vt,de=>{de.setTransform(Q/lt,0,0,vt/146,-(oe?yt:0)*Q/lt,-60*vt/146);let Ue=oe?[yt+(eo+1.5)/Jn*146,yt+lt-1.8/Jn*146]:[1.8/Jn*146,lt-1.8/Jn*146];y.pt(de,y,oe,(oe?yt:0)+lt,Ue,1.44/Jn*146,un=>un)}));return Ee.anisotropy=8,new Ds({vertexColors:!0,map:Ee,roughness:.42,metalness:.08})},he=Xe(ps(1024,256,oe=>{oe.fillStyle=y.txt,oe.textAlign="center",oe.textBaseline="alphabetic",oe.font='700 128px "Nirmala UI","Noto Sans Devanagari",sans-serif',oe.fillText("\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924",256,140,500),oe.font=`600 54px ${Ta}`,oe.fillText("E X P R E S S",256,212,470),oe.fillStyle="#f4f1ec",oe.beginPath(),oe.arc(640,128,124,0,7),oe.fill(),oe.fillStyle="#26272b",oe.setTransform(7.3,0,0,7.3,640-372*7.3,128-122*7.3),oe.fill(new Path2D("M362 125q4-9 12-7l7-2 1 8-3 5h-14z")),oe.setTransform(1,0,0,1,0,0);for(let[Ee,de]of[["#c8372b",60],["#f5d58a",34]])oe.fillStyle=Ee,oe.beginPath(),oe.arc(896,192,de,0,7),oe.fill();oe.fillStyle="#0a0d10",oe.fillRect(768,0,256,64),oe.fillStyle="#ffb03a",oe.font=`700 50px ${Ta}`,oe.fillText("22225",896,50)}));return he.anisotropy=8,{a:zt(!0),c:zt(!1),s:new Ds({map:he,transparent:!0,depthWrite:!1,roughness:.5,side:Wi,emissive:"#ffffff",emissiveMap:he,emissiveIntensity:.12})}})(),A=Q=>{let lt=Q.geo(),yt=[];for(let vt=0;vt<Q.p.length;vt+=3)yt.push(nn((Q.p[vt+2]+ds/2)/ds),nn((Q.p[vt+1]-Ai)/Jn,.002,.998));return lt.setAttribute("uv",new gn(yt,2)),Xe(lt)},P=Q=>{let lt=new Kn,yt=[],vt=[],zt=[];for(let he of Q)yt.push(he[0],he[1],he[2]),vt.push(he[3],he[4],he[5]),zt.push(he[6],he[7]);for(let[he,oe,Ee]of[["position",yt,3],["normal",vt,3],["uv",zt,2]])lt.setAttribute(he,new gn(oe,Ee));return Xe(lt)},w=(Q,lt)=>{let yt=(vt,zt,he)=>vt.empty?null:[Xe(vt.geo()),zt,he];return{m:[lt?[A(Q.body),lt,1]:yt(Q.body,mt,1),yt(Q.det,mt,0),yt(Q.gls,Ut,0),yt(Q.glow,Ct,-1),Q.stk.length?[P(Q.stk),_.s,-1]:null,Q.led.length?[Xe(Qu(Q.led,.024)),at,-1]:null,Vs&&Q.name.length?[Xe(Qu([1,-1].map(vt=>[vt,Q.name[0][0],Q.name[0][1],Ai+.24*Jn,Ai+.33*Jn]),.012)),An,-1]:null].filter(Boolean),r:Xe(Q.doorR.geo()),l:Xe(Q.doorL.geo()),h:Q.lamp.empty?null:Xe(Q.lamp.geo()),t:Q.tail.empty?null:Xe(Q.tail.geo()),bg:Q.bg,dz:Q.dz}},Mt=w(O0(n.livery,!0,Bn),_&&_.a),Vt=w(O0(n.livery,!1,Bn),_&&_.c),Nt=Xe(td().geo()),W=Xe(Q_(Bn).geo()),et=Xe(new ls(3.2,ds-2));et.rotateX(-Math.PI/2);for(let Q=0;Q<xt;Q++){let lt=Q===xt-1,yt=Q===0||lt?Mt:Vt,vt=new fi,zt=new fi,he=(Ue,un,xn)=>{let Un=new Sn(Ue,un);return Un.castShadow=xn>0,Un.receiveShadow=xn>=0,zt.add(Un),Un};for(let Ue of yt.m)he(...Ue);let oe=he(yt.r,mt,1),Ee=he(yt.l,mt,1);if(yt.h&&he(yt.h,Q?Bt:It,-1),yt.t&&he(yt.t,Q?Bt:Dt,-1),(Q===2||Q===5)&&he(Nt,mt,1),lt&&(zt.rotation.y=Math.PI),vt.add(zt),!lt){let Ue=new Sn(W,mt);Ue.castShadow=Ue.receiveShadow=!0,Ue.position.z=ds/2+To/2,vt.add(Ue)}for(let Ue of[-3.5,3.5]){let un=new Sn(et,ot);un.position.set(Ue,-.12,0),vt.add(un)}R.add(vt);let de={g:vt,d:lt?oe:Ee,off:_e/2-ds/2-Q*(ds+To)};Be.push(de);for(let Ue of yt.bg)Mn.push({c:de,z:lt?-Ue:Ue,ax:[-Bs,Bs],k:1});for(let Ue of yt.dz)Gi.push(de.off-(lt?-Ue:Ue))}}function Mi(){let y=d,_={},A=Xe(B0(Bn).geo()),P=Xe(td("#8a3a30").geo()),w=Xe(new ls(3.2,H-2)),Mt=xt-1;w.rotateX(-Math.PI/2);for(let Vt=0;Vt<xt;Vt++){let Nt=Vt===0?-1:Vt===Mt?1:0,W=y.dz?!1:y.me?Vt===1||xt>3&&Vt===xt-2:Vt%3===1,et=Nt+"|"+(W?1:0)+"|"+(Nt?0:Vt%2),Q=new fi,lt=(zt,he,oe)=>{let Ee=new Sn(zt,he);return Ee.castShadow=oe>0,Ee.receiveShadow=oe>=0,Q.add(Ee),Ee},yt=_[et]||(_[et]=(()=>{let zt=ay(y,Nt,Bn,W,Vt+2),he=oe=>oe.empty?null:Xe(oe.geo());return{...zt,G:[[he(zt.body),mt,1],[he(zt.det),mt,0],[he(zt.gls),Ut,0],[he(zt.glow),Ct,-1],[he(zt.lamp),Nt<0?It:Dt,-1],[he(zt.tail),Nt>0?Bt:Dt,-1]].filter(oe=>oe[0]),A:he(zt.lA),B2:he(zt.lB)}})());for(let zt of yt.G)lt(...zt);if(yt.ledP){let zt=new Kn,he=[];for(let oe of[0,1,2,0,2,3])he.push(...yt.ledP[oe]);zt.setAttribute("position",new gn(he,3)),zt.setAttribute("uv",new gn([0,0,1,0,1,1,0,0,1,1,0,1],2)),lt(Xe(zt),at,-1)}W&&lt(P,mt,1),Vt<Mt&&(lt(A,mt,1).position.z=H/2+ts/2);for(let zt of[-3.5,3.5])lt(w,ot,-1).position.set(zt,-.12,0);let vt={g:Q,off:_e/2-H/2-Vt*(H+ts),sl:yt.A?[lt(yt.A,mt,0),lt(yt.B2,mt,0)]:null};R.add(Q),Be.push(vt);for(let zt of yt.bg)Mn.push({c:vt,z:zt,ax:[-Bs,Bs],k:1});for(let zt of yt.DC)Gi.push(vt.off-zt)}}function is(){let y={},_=Xe(new ls(3.2,ki-2)),A=Xe(B0(Bn).geo()),P=(Nt,W,et,Q)=>{let lt=new Sn(W,et);return lt.castShadow=Q>0,lt.receiveShadow=Q>=0,Nt.add(lt),lt},w=(Nt,W,et)=>{for(let[Q,lt,yt]of et)if(Q&&!Q.empty){let vt=W+et.indexOf(et.find(zt=>zt[0]===Q));P(Nt,y[vt]||(y[vt]=Xe(Q.geo())),lt,yt)}};_.rotateX(-Math.PI/2);let Mt=cy(tn.eng,Bn);for(let Nt of tn.rear?[0,1]:We?[0,2]:[0]){let W=new fi,et=W;if(Nt===1&&(W.rotation.y=Math.PI),w(et,"e",[[Mt.body,mt,1],[Mt.det,mt,1],[Mt.gls,Ut,0],[Mt.lamp,Nt?Dt:It,-1],[Mt.tail,Nt===1?Bt:Dt,-1],[Mt.lampB,Dt,-1]]),Mt.elec){let yt=Xe(td("#b8362a",Ce).geo()),vt=P(et,yt,mt,1);vt.position.z=Os/2-4.2;{let zt=new Ve,he=v("#b8362a"),oe=Qi+to;zt.box(gt,-.75,.75,oe-.05,oe+.2,-.9,.9,he);for(let Ee of[-.45,.45])zt.box(gt,Ee-.05,Ee+.05,oe+.24,oe+.32,-.8,.75,he),zt.box(gt,Ee-.03,Ee+.03,oe+.34,oe+.4,-.75,.4,he);for(let Ee of[-.15,.15])zt.box(gt,-.9,.9,oe+.42,oe+.48,Ee-.05,Ee+.05,he);P(et,Xe(zt.geo()),mt,1).position.z=-Os/2+4.2}}let Q=new fi;Q.add(W),R.add(Q);let lt={g:Q,off:Nt===1?Os/2-_e/2:_e/2-Os/2-(Nt?Os+.02:0),h:8};Be.push(lt);for(let yt of Mt.bg)Mn.push({c:lt,z:yt,ax:[-wa,0,wa],k:od/ar,e:1})}if(tn.goods){tn.cars.forEach((Nt,W)=>{let et=iy(Nt,Bn,W===tn.cars.length-1),Q=new fi,lt=ry(et.mk,Gn.at);w(Q,"w"+W,[[et.body,mt,1],[et.det,mt,1],[et.gls,Ut,0],[et.glow,Ct,-1],[et.tail,Bt,-1]]),lt&&P(Q,Xe(lt),An,-1);let yt={g:Q,off:_e/2-Ne-Zt-jt/2-W*(jt+Gt)};R.add(Q),Be.push(yt);for(let vt of et.bg)Mn.push({c:yt,z:vt,ax:[-lf,lf],k:1})});return}let Vt={};tn.cars.forEach((Nt,W)=>{let et=W===tn.cars.length-1,Q=et&&!tn.rear,lt=W%2,yt=Nt.id+(Q?"L":"")+(Nt.van?"":lt),vt=Vt[yt]||(Vt[yt]=ty(Nt,Bn,Q,W+3)),zt=new fi;if(w(zt,"c"+yt,[[vt.body,mt,1],[vt.det,mt,0],[vt.gls,Ut,0],[vt.glow,Ct,-1],[vt.tail,Bt,-1]]),vt.name.length){let oe="n"+vt.ny;P(zt,y[oe]||(y[oe]=Xe(Qu([1,-1].map(Ee=>[Ee,...vt.name[0],...vt.ny]),0,cf+.02))),An,-1)}et||(P(zt,A,mt,1).position.z=ki/2+ts/2);for(let oe of[-3.5,3.5])P(zt,_,ot,-1).position.set(oe,-.12,0);let he={g:zt,off:_e/2-Os-ed-ki/2-W*(ki+ts),leaf:[]};if(vt.leaf){let oe="l"+yt;y[oe]=y[oe]||Xe(vt.leaf.geo());for(let Ee of vt.DD){let de=P(zt,y[oe],mt,0);de.position.set(-cf+.06,0,Ee-Ar),he.leaf.push(de)}}R.add(zt),Be.push(he);for(let oe of vt.bg)Mn.push({c:he,z:oe,ax:[-Bs,Bs],k:1});for(let oe of vt.DD)Gi.push(he.off-oe)})}let Hn=new er(Xe((tn&&tn.goods?ny:K_)(Bn).geo()),ri,Math.max(1,Mn.filter(y=>!y.e).length)),ii=tn?new er(Xe(ly(Bn).geo()),ri,tn.rear||We?4:2):null,Zi=new er(Xe(j_(Bn?28:14).geo()),ri,Math.max(1,Mn.reduce((y,_)=>y+_.ax.length,0))),qn=new Nn,bi=new Nn,uf=0;for(let y of[Hn,Zi,ii])y&&(y.frustumCulled=!1,y.receiveShadow=!0,R.add(y),on.push(y));c&&(Hn.visible=Zi.visible=!1),on.push(ri,An,Ut,at,Dt,kt,Xt);let t1=()=>{let y=t&&(t.halt>=0||t.red||t.kmh<ss*3.6/(Et/1e3)-4);kt.color.set(y?"#ff2a20":"#7a1512")};function e1(y){y>0&&y<20&&(uf=(uf+Math.min(y/ar,.42))%6.2832);let _=0,A=0,P=0;if(Rn){Je+=nn(y,-.2,.2),pi.forEach((w,Mt)=>{let Vt=w.c.g.rotation.y,Nt=Math.sin(Vt),W=Math.cos(Vt),et=w.c.g.position;bi.makeRotationX(-(Je/w.r)%6.2832).scale({x:w.w,y:w.r*2,z:w.r*2}),qn.makeRotationY(Vt).setPosition(et.x+W*w.x+Nt*w.z,w.r,et.z-Nt*w.x+W*w.z).multiply(bi),Rn.setMatrixAt(Mt,qn)}),Rn.instanceMatrix.needsUpdate=!0;return}for(let w of Mn){let Mt=w.c.g.rotation.y,Vt=Math.sin(Mt),Nt=Math.cos(Mt),W=w.c.g.position;qn.makeRotationY(Mt).setPosition(W.x+Vt*w.z,0,W.z+Nt*w.z),w.e?ii.setMatrixAt(P++,qn):Hn.setMatrixAt(A++,qn),bi.makeRotationX(-uf),w.k!==1&&bi.scale({x:1,y:w.k,z:w.k});for(let et of w.ax){let Q=w.z+et;qn.makeRotationY(Mt).setPosition(W.x+Vt*Q,ar*w.k,W.z+Nt*Q).multiply(bi),Zi.setMatrixAt(_++,qn)}}ii&&(ii.instanceMatrix.needsUpdate=!0),Hn.instanceMatrix.needsUpdate=Zi.instanceMatrix.needsUpdate=!0}let df=3.4,Wc=[],Ia=()=>Math.max(1,Wc.length);{let y=Math.max(1,Math.ceil(Gi.length/(e.saver?14:34)));for(let _=0;_<Gi.length;_+=y)for(let A=0;A<7;A++)Wc.push([_,A])}let Ro=y=>{let _=new Ve;return y(_),Xe(_.geo())},Pa=[1,1,1],cd=new fs({vertexColors:!0}),Hs=(y,_)=>{let A=new er(y,cd,_);return A.frustumCulled=!1,A.castShadow=!e.saver,A.visible=!1,A.setColorAt(0,new sn),R.add(A),on.push(A),A},La=Hs(Ro(y=>{y.box(gt,-.2,.2,.8,1.4,-.12,.12,Pa),y.box(gt,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5])}),Ia()),Da=Hs(Ro(y=>{Qn(y,0,0,1.46,1.66,.105,8,Pa),Qn(y,0,.02,1.6,1.73,.115,8,[.09,.07,.07])}),Ia()),Co=Hs(Ro(y=>y.box(gt,-.075,.075,-.8,.02,-.085,.085,Pa)),Ia()*2),Io=Hs(Ro(y=>{y.box(gt,-.05,.05,-.56,0,-.06,.06,Pa)}),Ia()*2),Na=Hs(Ro(y=>{y.box(gt,-.17,.17,.1,.62,-.11,.11,Pa),y.box(gt,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4])}),Ia()),ld=[La,Da,Co,Io,Na];on.push(cd);let Ir=c?.16:.82,mi={i:-1,ti:-1e3,T:0},Ji=new Nn,Pr=new Nn().makeScale(0,0,0),pf=-1;function n1(y){if(t.halt>=0||t.done){let W=t.done?t.st.length-1:t.halt,et=t.done?1e3:t.wait?t.wait*3600:60;mi.i!==W||!mi.in?mi={i:W,ti:t.done?ss>1?0:1e3:et-t.left*3600,T:et,in:1}:mi.ti=t.done?mi.ti+y:et-t.left*3600}else{mi.in=0;let W=-1,et=520;V.forEach((Q,lt)=>{let yt=Math.abs(Q.s-qe);yt<et&&(!t.stops||t.stops[lt])&&(et=yt,W=lt)}),W!==mi.i?mi={i:W,ti:W>=0&&V[W].s<qe-2?1e3:-1e3,T:60}:mi.ti>-999&&(mi.ti+=y)}let _=Wc.length>0&&mi.i>=0&&Math.abs(V[mi.i].s-qe)<520&&bn!==3&&!(c&&Yi(V[mi.i])==="toll");for(let W of ld)W.visible=_;if(!_)return;let A=mi.i,P=V[A].s,w=mi.ti,Mt=pf!==A,Vt=new sn,Nt=W=>{let et=v(W);return Vt.setRGB(et[0],et[1],et[2])};Wc.forEach(([W,et],Q)=>{let lt=oi=>Ke(A*131+W*17+et*5,oi),yt=V.length-1,vt=A===0?0:A===yt?4+Math.floor(Ke(A*7+W,3)*4):1+Math.floor(Ke(A*7+W,3)*3),zt=A===yt?0:A===0?4+Math.floor(Ke(A*5+W,8)*4):1+Math.floor(Ke(A*5+W,8)*4),he=A===yt?!0:A===0?!1:et<3,oe=A===0||A===yt||he?et:et-3,Ee=nn((mi.T-df-4)/(1+vt+zt*1.1+1),.25,1),de=wo(P,Gi[W]),Ue=Ke(A,W)<.5?1:-1;if(Mt){La.setColorAt(Q,Nt(ai[lt(1)*ai.length|0])),Da.setColorAt(Q,Nt(zi[lt(2)*zi.length|0]));let oi=Nt(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][lt(3)*4|0]);Co.setColorAt(Q*2,oi),Co.setColorAt(Q*2+1,oi);let Ei=Nt(ai[lt(1)*ai.length|0]).multiplyScalar(.88);Io.setColorAt(Q*2,Ei),Io.setColorAt(Q*2+1,Ei),Na.setColorAt(Q,Nt(["#1f2a38","#7a2e2e","#2f5d50","#5b4a7a"][lt(4)*4|0]))}let un=oi=>{if(he){if(oe>=vt)return null;let Rt=oi-df-.3-oe*Ee;if(Rt<0)return null;let At=P-(c?14:18)+(lt(5)-.5)*9,ft=-3.7-lt(6)*.6,pt=1.15+lt(7)*.4;if(Rt<1){let _t=Rt;return[de+(lt(8)-.5)*.3,Lt(-1,-2.7,_t),_t<.42?fn:Ir]}let wt=2.2/pt,st=Rt-1;if(st<wt){let _t=st/wt;return[Lt(de,de+Math.sign(At-de)*1.4,_t),Lt(-2.7,ft,_t),Ir]}let Jt=de+Math.sign(At-de)*1.4,rt=Math.abs(At-Jt),ce=(st-wt)*pt;if(ce<rt)return[Jt+Math.sign(At-Jt)*ce,ft,Ir];let Kt=ce-rt;return Kt<5?[At,ft-Kt,Ir]:null}if(oe>=zt)return null;let Ei=(oi-df-.3-(vt+.4)*Ee)/(1.1*Ee),ct=Ei<=0?0:Math.floor(Ei)+dn(0,.5,Ei%1),S=Rt=>[de+Ue*(.75+Rt*.68),-2.75-Rt%2*.1,Ir],K=oe-Math.min(ct,oe);if(Ei>oe){let Rt=Ei-oe;if(Rt>=1)return null;let At=S(0);return Rt<.45?[Lt(At[0],de,Rt/.45),Lt(At[1],-2.45,Rt/.45),Ir]:[de,Lt(-2.45,-.9,(Rt-.45)/.55),Rt>.62?fn:Ir]}let tt=dn(-3,2.2,oi),ht=S(K);return[Lt(de+(lt(9)-.5)*5,ht[0],tt),Lt(-3.1-lt(10)*1.5,ht[1],tt),Ir]},xn=un(w);if(!xn||Math.abs(xn[0]-qe)>420){for(let oi of[La,Da,Na])oi.setMatrixAt(Q,Pr);for(let oi of[Co,Io])oi.setMatrixAt(Q*2,Pr),oi.setMatrixAt(Q*2+1,Pr);return}let Un=un(w+.12),On=Cn(xn[0],xn[1],xn[2]+Be[0].g.position.y*0),Vn=Un&&Cn(Un[0],Un[1],0),kn=Vn?Math.hypot(Vn.x-On.x,Vn.z-On.z)/.12:1,As=kn>.15,hi=.9+lt(11)*.16,Ts=Vn&&As?Math.atan2(Vn.x-On.x,Vn.z-On.z):Math.PI/2+(w<-2?(lt(12)-.5)*2.4:0),lo=As?Math.sin($i*7.5+Q)*.5:0;qn.makeRotationY(Ts).scale({x:hi,y:hi,z:hi}).setPosition(On.x,On.y,On.z),La.setMatrixAt(Q,qn),Da.setMatrixAt(Q,qn);for(let oi of[0,1]){let Ei=oi?-1:1;bi.makeRotationX(lo*Ei).setPosition(Ei*.1,.8,0),Ji.multiplyMatrices(qn,bi),Co.setMatrixAt(Q*2+oi,Ji),bi.makeRotationX(-lo*Ei*.8).setPosition(Ei*.255,1.37,0),Ji.multiplyMatrices(qn,bi),Io.setMatrixAt(Q*2+oi,Ji)}lt(13)<.5?(bi.makeTranslation(.36,0,As?-.25:0),Ji.multiplyMatrices(qn,bi),Na.setMatrixAt(Q,Ji)):Na.setMatrixAt(Q,Pr)}),pf=A;for(let W of ld)W.instanceMatrix.needsUpdate=!0,Mt&&(W.instanceColor.needsUpdate=!0)}let Xc=c?e.saver?12:30:0,qc=c?e.saver?8:16:0,Po=h?0:e.saver?16:34,Ua=c||Po>0,Lo=Math.max(1,Xc+qc+Po),Yc=Ua?Hs(La.geometry,Lo):null,Zc=Ua?Hs(Da.geometry,Lo):null,Jc=Ua?Hs(Co.geometry,Lo*2):null,Fa=Ua?Hs(Io.geometry,Lo*2):null,Oa=Ua?Hs(Ro(y=>{y.box(gt,-.09,.09,-.02,.02,-.09,.09,[.95,.95,.92]),y.box(gt,-.06,.06,.02,.09,-.06,.06,[.85,.58,.2])}),Lo):null,mf=[Yc,Zc,Jc,Fa,Oa],hd=!1,fd=(y,_)=>!(En(y).ty!=="city"||ni(y,10)||Tn(y)>.02);function ud(){let y=bn!==3||e.saver===!1;for(let W of mf)W.visible=y;if(!y)return;let _=new sn,A=W=>{let et=v(W);return _.setRGB(et[0],et[1],et[2])},P=["#2b3240","#3d3a36","#4a5568","#6a3a4a"],w=W=>{for(let et of[Yc,Zc,Oa])et.setMatrixAt(W,Pr);for(let et of[Jc,Fa])et.setMatrixAt(W*2,Pr),et.setMatrixAt(W*2+1,Pr)},Mt=(W,et,Q,lt,yt,vt,zt)=>{let he=Xs(et,Q,lt),oe=.9+Ke(W,61)*.16,Ee=vt>2,de=Ee?11:7.2,Ue=vt?Math.sin($i*de+W*1.7)*(Ee?.95:.5):0,un=Ee?Math.abs(Math.sin($i*de+W*1.7))*.09:0,xn=Sa(et);qn.makeRotationY(yt==null?0:yt+Math.atan2(xn,-1)-Math.PI).scale({x:oe,y:oe,z:oe}).setPosition(he.x,he.y+un,he.z),Yc.setMatrixAt(W,qn),Zc.setMatrixAt(W,qn);let Un=zt?dn(-.2,.7,Math.sin($i*1.5+W*2.3)):0;for(let On of[0,1]){let Vn=On?-1:1;if(bi.makeRotationX(Ue*Vn).setPosition(Vn*.1,.8,0),Ji.multiplyMatrices(qn,bi),Jc.setMatrixAt(W*2+On,Ji),zt&&!On){let kn=-.95-Un*1.15;bi.makeRotationX(kn).scale({x:1,y:.72,z:1}).setPosition(.2,1.36,.03),Ji.multiplyMatrices(qn,bi),Fa.setMatrixAt(W*2,Ji),bi.makeTranslation(.2,1.36-Math.cos(kn)*.4+.03,.03-Math.sin(kn)*.4),Ji.multiplyMatrices(qn,bi),Oa.setMatrixAt(W,Ji)}else bi.makeRotationX(Ee?-.9-Ue*Vn*.8:zt?-.75:-Ue*Vn*.8).setPosition(Vn*.255,1.37,0),Ji.multiplyMatrices(qn,bi),Fa.setMatrixAt(W*2+On,Ji)}zt||Oa.setMatrixAt(W,Pr)};if(!hd){hd=!0;for(let W=0;W<Lo;W++){let et=Q=>Ke(W*97+31,Q);Yc.setColorAt(W,A(ai[et(1)*ai.length|0])),Zc.setColorAt(W,A(zi[et(2)*zi.length|0])),Oa.setColorAt(W,_.setRGB(1,1,1));for(let Q of[0,1])Jc.setColorAt(W*2+Q,A(P[et(3)*4|0])),Fa.setColorAt(W*2+Q,A(ai[et(1)*ai.length|0]).multiplyScalar(.88))}for(let W of mf)W.instanceColor.needsUpdate=!0}let Vt=210;for(let W=0;W<Xc;W++){let et=Ue=>Ke(W*53+11,Ue),Q=W%6===5,lt=W%6===2,yt=et(1)<.5?1:-1,vt=Q?2.7+et(2)*.8:1.05+et(2)*.5,zt=qe-70+((et(3)*Vt+yt*vt*$i-qe)%Vt+Vt)%Vt,he=et(4)<.55;if(!fd(zt)){w(W);continue}let oe=En(zt),Ee=he?oe.XL-.5-et(5)*.85:oe.XR+.5+et(5)*.85,de=.17;if(he){let Ue=0;for(let un of V)Yi(un)==="bus"&&(Ue=Math.max(Ue,dn(x+16,x,Math.abs(un.s-zt))));Ue>0&&(Ee=Lt(Ee,-8.3,Ue),Ee<oe.XL-3&&(de=Ue>=1?.16:-.06))}Mt(W,zt,Ee,de,yt>0?0:Math.PI,vt,lt)}let Nt=Math.round(qe/of);for(let W=0;W<qc/4;W++){let et=Nt-1+W,Q=q0(et),lt=(et%4+4)%4;for(let yt=0;yt<4;yt++){let vt=Xc+(lt*4+yt)%qc;if(!Q||!fd(Q.s)||Q.l&&V.some(de=>Math.abs(de.s-Q.s)<x+16)||V.some(de=>Yi(de)==="toll"&&Math.abs(de.s-Q.s)<70)){w(vt);continue}let zt=En(Q.s),he=Q.l?-1:1,oe=Q.l?zt.XL:zt.XR,Ee=Q.l?Math.PI/2:-Math.PI/2;yt===0?Mt(vt,Q.s,oe+he*3.35,0,-Ee,0,1):Mt(vt,Q.s+(yt-2)*.95,oe+he*(1.55+Ke(et,yt+50)*.25),.17,Ee+(yt-2)*.45*he,0,1)}}{let W=Xc+qc,et=null,Q=600;for(let yt of V.concat(qt))if(c?Yi(yt)!=="toll":yt.tp!=="small"){let vt=Math.abs(yt.s-qe);vt<Q&&(Q=vt,et=yt)}let lt=W;if(et&&!h)for(let yt of ne(et)){if(lt+4>W+Po)break;Mt(lt++,yt.q,yt.x-.8,yt.y,-Math.PI/2,0,1);for(let vt=0;vt<3;vt++)Mt(lt,yt.q+(vt-1)*.95,yt.x+1.55+Ke(lt,9)*.35,yt.y,Math.PI/2+(vt-1)*.45,0,1),lt++}if(et&&!c&&!h){let yt=Me[et.tp],vt=et.ph||x;for(;lt<W+Po;lt++){let zt=Un=>Ke(lt*29+(et.s|0),Un),he=yt[zt(1)*yt.length|0],oe=vt*1.6,Ee=1+zt(2)*.5,de=(zt(3)*2*oe+Ee*$i)%(2*oe),Ue=de<oe?de:2*oe-de,un=et.s<1?et.s+5+Ue*.55:et.s-vt*.8+Ue,xn=Lt(he[0]+.8,he[1]-1.3,zt(4));if(he[0]<0&&un>et.s+84&&et.s>=1){w(lt);continue}Mt(lt,un,xn,.82,de<oe?0:Math.PI,Ee,0)}}for(;lt<W+Po;lt++)w(lt)}for(let W of mf)W.instanceMatrix.needsUpdate=!0}let $c=[],i1=7;if(c){let y=new fs({vertexColors:!0});on.push(y);let _={city:["auto","car","scoot","car","bus","van","scoot","car"],x:["car","truck","car","jeep","bus","truck","car","van"],v:["car","scoot","jeep","truck","auto","bus","scoot","van"]},A=e.saver?8:22,P=c.kind==="city"||c.kind==="ecity";for(let w=0;w<A+3;w++){let Mt=0,Vt=()=>Ke(w*13+7+i1,++Mt),Nt=w>=A?_.x:P?_.city:w%3?_.x:_.v,W=Nt[w%8],et=new Ve,Q=Fc(et,{...gt},Vt,W),lt=new fi,yt=new Sn(Xe(et.geo()),y),vt=new Ve,zt=new Ve;yt.castShadow=!0,lt.add(yt);for(let Ee of Q[1]?[Q[1],-Q[1]]:[0])vt.box(gt,Q[0],Q[0]+.03,Q[2],Q[2]+.14,Ee-.12,Ee+.12,[1,1,1]);lt.add(new Sn(Xe(vt.geo()),It)),R.add(lt);let he=w>=A,oe=he||w%5>2;$c.push({m:lt,ty:W,own:he?w-A+1:0,fw:oe,j:w%3+(w%7===3?1:0),v:(oe?1:-1)*((W==="auto"||W==="scoot"?9:W==="truck"||W==="bus"?13:18)+Ke(w,4)*5),q:Ke(w,9)*700,gap:0})}}else if(n.metro){let y=new fs({vertexColors:!0}),_=A=>{let P=0;return()=>Ke(A*13+7,++P)};on.push(y);for(let A=0;A<(e.saver?8:18);A++){let P=new Ve;W0(P,{...gt},_(A));let w=new Sn(Xe(P.geo()),y),Mt=A%2===0;w.castShadow=!0,R.add(w),$c.push({m:w,x:(Mt?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(A>>1)%3],v:(Mt?1:-1)*(8+Ke(A,4)*6),q:Ke(A,9)*640})}}function s1(y){let _=Do&&t.jam,A=t.halt>=0||t.done||ss<1.5;for(let P of $c){let w,Mt;if(P.own){if(_){P.m.visible=!1,P.gap=420,P.back=220;continue}P.own===3&&(P.back=Math.max(0,(P.back||0)-5*y));let W=[0,62,128,-70][P.own]+18*Math.sin($i*.045+P.own*2);P.own<3?(P.gap=nn(P.gap+(A?10:-3)*y,0,420),w=_e/2+W+P.gap):w=-_e/2+W-(P.back||0),Mt=0;let et=En(qe+w);if(P.gap>300||P.own===3&&co()>.2||et.A===Ao.kaccha){P.m.visible=!1;continue}}else{if(P.q+=P.v*y,w=((P.q-qe)%700+700)%700-240,_&&(w>_.x*Et-8&&w<ro+30||w<8-_.y*Et&&w>-oo-30||!P.fw&&qe+w>_.a*Et-40&&qe+w<_.b*Et+ro)?P.hid=1:Math.abs(w)>200&&(P.hid=0),P.hid){P.m.visible=!1;continue}let W=En(qe+w),et=W.A.n;if(/auto|scoot/.test(P.ty)&&!/city|state|pukka|single|semi|nh2|kaccha/.test(W.ty)||P.fw&&(et<2||W.t>.2)||!P.fw&&P.j>=et){P.m.visible=!1;continue}Mt=P.fw?W.L+W.w*(1.5+P.j%(et-1)):W.OL+W.w*(et-1-P.j+.5)}let Vt=Xs(qe+w,Mt,0),Nt=Xs(qe+w+4,Mt,0);P.m.visible=!0,P.m.position.copy(Vt),P.m.rotation.y=Math.atan2(-(Nt.z-Vt.z),Nt.x-Vt.x)+(P.fw?0:Math.PI)}}let cr=[],ro=e.saver?95:190,oo=e.saver?45:85,gf=e.saver?14:28,Do=null,xf=null,_f=0,yf=0;if(c){let y=new fs({vertexColors:!0});on.push(y),["car","auto","scoot","bus","car","van","truck","jeep","car","auto","scoot","truck","bus","car","van","scoot","car","bus","jeep","truck"].forEach((_,A)=>{let P=0,w=new Ve,Mt=new Ve,Vt=Fc(w,{...gt},()=>++P<4?(A*.381+P*.13+.07)%1:Ke(A*29+5,P),_);for(let Q of Vt[1]?[Vt[1],-Vt[1]]:[0])Mt.box(gt,Vt[0],Vt[0]+.03,Vt[2],Vt[2]+.14,Q-.12,Q+.12,[1,1,1]);let Nt=Xe(w.geo());Nt.computeBoundingBox();let W=(Q,lt)=>{let yt=new er(Q,lt,gf);return yt.frustumCulled=!1,yt.visible=!1,R.add(yt),on.push(yt),yt},et=W(Nt,y);et.castShadow=!e.saver,cr.push({ty:_,m:et,l:W(Xe(Mt.geo()),It),a:Nt.boundingBox.min.x,e:Nt.boundingBox.max.x})})}function r1(y){xf=y,Do=[],_f=yf=0;let _=0,A=/acx|nh8/.test(En(qe).ty),P=cr.map(()=>0),w=ro+oo,Mt=()=>Ke(y*7+13,++_);for(let Vt=0;Vt<(e.saver?4:8);Vt++){let Nt=Vt%2===0,W=Vt>>1,et=Nt&&W===0;for(let Q of et?[1,-1]:[0]){let lt=et?_e/2+3.2:0,yt=et?Q>0?ro:oo:w;for(let vt=0;vt<60;vt++){let zt=-1;for(let Ee=0;Ee<12;Ee++){let de=Mt()*cr.length|0,Ue=cr[de];if(!(P[de]>=(/bus|truck/.test(Ue.ty)?gf*.3:gf)||A&&/auto|scoot/.test(Ue.ty)||et&&Q<0&&vt===0&&/bus|truck/.test(Ue.ty))){zt=de;break}}if(zt<0)break;let he=cr[zt],oe=he.e-he.a;if(lt+oe>yt)break;P[zt]++,Do.push({v:zt,fw:Nt,j:W,own:et?Q:0,p:lt+oe/2,sh:(Mt()-.5)*.35,c:(he.a+he.e)/2}),lt+=oe+1.3+Mt()*1.9}}}}function o1(y){let _=t.jam;if(!(!!_&&t.halt<0&&!t.done)){if(Do){Do=null,xf=null;for(let et of cr)et.m.visible=et.l.visible=!1}return}xf!==_.id&&r1(_.id);let P=_.x*Et,w=_.y*Et,Mt=_.a*Et,Vt=_.b*Et,Nt=ro+oo,W=cr.map(()=>0);_f+=Math.sin($i*.17)*1.1*y,yf+=(ss+2.2+Math.sin($i*.4))*y;for(let et of Do){let Q;if(et.own)Q=et.own*(et.p+.45*(1+Math.sin($i*.5-et.p*.09)))+(et.own>0?P:-w);else if(et.fw){let Ue=((et.p+_f*(et.j&1?1:-1))%Nt+Nt)%Nt-oo;Q=Ue>=0?Ue+P:Ue-w}else if(Q=((et.p-yf)%Nt+Nt)%Nt-oo,qe+Q<Mt-25||qe+Q>Vt+ro*.8)continue;if(Q>ro+25||Q<-oo-25)continue;let lt=En(qe+Q);if(et.j>=lt.A.n||lt.t>.5)continue;let yt=(et.own?0:et.fw?lt.L+lt.w*(et.j+.5):lt.OL+lt.w*(lt.A.n-1-et.j+.5))+et.sh,vt=et.fw?1:-1,zt=Xs(qe+Q,yt,0),he=Xs(qe+Q+4,yt,0),oe=cr[et.v],Ee=W[et.v]++,de=Math.atan2(-(he.z-zt.z),he.x-zt.x)+(et.fw?0:Math.PI);qn.makeRotationY(de).setPosition(zt.x-Math.cos(de)*et.c,zt.y,zt.z+Math.sin(de)*et.c),oe.m.setMatrixAt(Ee,qn),oe.l.setMatrixAt(Ee,qn)}cr.forEach((et,Q)=>{et.m.count=et.l.count=W[Q],et.m.visible=et.l.visible=W[Q]>0,et.m.instanceMatrix.needsUpdate=et.l.instanceMatrix.needsUpdate=!0})}let Lr=new fi,Ba=null,dd=!1,vf=["#ff3b30","#2ee36a"].map(y=>Xe(new ui({color:y})));if(c){let y=new Ve,_=v("#39414b");for(let A of[-2.9])y.box(gt,A-.07,A+.07,-.3,5.6,-.07,.07,_),y.box(gt,A,.9,5.4,5.52,-.05,.05,_);for(let[A,P]of[[-2.9,3.1],[.6,5]])y.box(gt,A-.2,A+.2,P-.5,P+.55,-.14,.1,v("#15181c"));Lr.add(new Sn(Xe(y.geo()),ut));for(let[A,P]of[[0,.28],[1,-.28]])for(let[w,Mt]of[[-2.9,3.1],[.6,5]]){let Vt=new Ve;Qn(Vt,0,0,0,.03,.13,14,[1,1,1],[1,1,1]);let Nt=Xe(Vt.geo());Nt.rotateX(Math.PI/2);let W=new Sn(Nt,vf[A]);W.position.set(w,Mt+P,.11),W.userData.i=A,Lr.add(W)}Lr.visible=!1,R.add(Lr)}function a1(){let y=!!t.red;if(y&&!dd&&(Ba=wo(qe,_e/2+nn(ss*1.9,5,34))),dd=y,Lr.visible=Ba!=null&&Ba>qe-120,!Lr.visible)return;let _=Xs(Ba,0,0),A=Xs(Ba+2,0,0);Lr.position.copy(_),Lr.rotation.y=Math.atan2(_.x-A.x,_.z-A.z),vf[0].color.set(y?"#ff3b30":"#3a1210"),vf[1].color.set(y?"#0d3318":"#2ee36a")}function c1(y){for(let _ of $c){_.q+=_.v*y;let A=((_.q-qe)%640+640)%640-260,P=Xs(qe+A,_.x,-.8-h),w=Xs(qe+A+4,_.x,0);_.m.position.copy(P),_.m.rotation.y=Math.atan2(-(w.z-P.z),w.x-P.x)+(_.v<0?Math.PI:0)}}let Ws=new Sn(Xe(new ls(c?4.5:9,c?4.5:9)),Xe(new ui({map:q,color:"#fff1cf",transparent:!0,opacity:0,blending:Mr,depthWrite:!1})));R.add(Ws);let qe=0,ss=0,No=0,bn=0,rs=1,ka=null,Ii="auto",Ln=null,lr=0,jc=0,Mf=0,Kc=!1,pd=0,$i=0,za=0,Ga=0,md=0,ao=!0,gd=-1,xd=0,Uo=0,_d=0,Qc=0,hr=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1}];hr.push({yaw:0,pit:0,d:0}),c||(hr[3].d=Math.max(170,_e*.5)),c&&(hr[0].d=_e*1.15+6,hr[3].d=95,hr[4].d=_e*1.1+5);let fr=hr.map(y=>({...y})),Xs=(y,_,A)=>{let P=Sa(y),w=Math.hypot(1,P);return new Wt(So(y)-So(qe)+_/w,A,-(y-qe)+_*P/w)},Cn=(y,_,A)=>Xs(y,_+Re(y),A),co=()=>{let y=1e9;for(let _ of V)(!c||Yi(_)!=="toll")&&(y=Math.min(y,Math.abs(_.s-qe)));return c?1-dn(45,130,y):1-dn(120,340,y)},l1=y=>{let _=1e9;for(let A of V)(!c||Yi(A)==="bus")&&(_=Math.min(_,Math.abs(A.s-y)));return _<x-4?1:0},Va=y=>{let _=ni(y,12);return _?dn(-12,6,Math.min(y-_[0],_[1]-y)):0},bf=0,yd=c?c.K.H+.3:We?6.45:4.35,Dr=c||tn&&tn.goods?Be[0]:Be[Math.min(2,Be.length-1)],Sf=c?c.K.W:tn&&tn.goods?1.5:1.6,wf=c?c.K.truck?c.K.ey:(c.K.wy[0]+c.K.wy[1])/2+.1:fn+1.28,tl=c?c.K.truck?-Dr.off*0-(c.K.tr?6.1:_e)/2+1.15:-_e*.12:tn&&tn.goods?-5:2.2,qs=0,vd=0,Af=new ui({vertexColors:!0,side:2,fog:!1}),el=new ui({vertexColors:!0,side:2,transparent:!0,opacity:.1,blending:Mr,depthWrite:!1,fog:!1}),Tf=el.clone(),ms=new fi,Md=[];on.push(Af,el,Tf);let bd=1;{let y=c?c.K.bars:tn&&!tn.goods&&tn.cars.some(Vt=>/sl|gs|mail|icf/i.test(Vt.id||"")),_=c?c.truck?"cab":y?"bus":/city/.test(c.kind)?"cbus":"coach":tn?tn.goods?"cab":y?"slp":"ac":n.unit?n.unit.kind==="metro"?"metro":"emu":"vb",A=Uy(_,Sf,wf,c&&!c.K.truck?c.K.wy:null),P=Xe(A.b.geo()),w=A.g.empty?null:Xe(A.g.geo()),Mt=A.d.empty?null:Xe(A.d.geo());bd=A.H;for(let Vt of[1,-1]){let Nt=new fi;if(Nt.add(new Sn(P,Af)),w){Nt.add(new Sn(w,el));let W=new Sn(Mt,Tf);Md.push(W),Nt.add(W)}Nt.scale.x=Vt,ms.add(Nt)}ms.visible=!1,R.add(ms)}let Nr=null;function h1(y){return(Nr===null||y-Nr>_e+30+ss*1.2||Nr-y>320)&&(Nr=y+nn(ss*4.5,12,150)),Nr}function f1(y){let _=u1(y);if(y===0||y===4){let A=_.p,P=qe-A.z,w=A.x-Cn(P,0,0).x,Mt=(1-dn(1.5,2.6,Math.abs(w)))*(1-dn(_e/2+.5,_e/2+4,Math.abs(P-qe)));Mt>0&&A.y<yd+.9&&(Va(P)>.5?A.x+=(w<0?-1:1)*Math.max(0,2.4-Math.abs(w))*Mt:A.y=Lt(A.y,yd+.9,Mt))}return _}function u1(y){let _=d1(y===3&&bf?0:y),A=qe-_.p.z,P=y===1||y===5||y===7||y===8?0:Va(A);if(h&&(y===0||y===4&&fr[4].d<60)){let Nt=V.reduce((Q,lt)=>Math.min(Q,Math.abs(lt.s-A)),1e9),W=1-dn(x+16,x+50,Nt),et=Cn(A,0,0);W&&(_.p.x=Lt(_.p.x,et.x+nn(_.p.x-et.x,-7.6,12.2),W),_.p.y=Lt(_.p.y,nn(_.p.y,2,4.3),W))}if(!h&&!c&&(y===0||y===4)){let Nt=null,W=1e9;for(let Q of V.concat(qt)){let lt=Math.abs(Q.s-A);lt<W&&(W=lt,Nt=Q)}let et=Nt&&Nt.tp!=="small"?1-dn((Nt.ph||x)+12,(Nt.ph||x)+45,W):0;if(et>0){let Q=Cn(A,0,0),lt=_.p.x-Q.x;Math.abs(lt)>1.7&&(_.p.y=Lt(_.p.y,Math.min(_.p.y,4.1),et)),lt>5.6&&(_.p.x=Lt(_.p.x,Q.x+5.6,et))}}if(!P)return _;let w=_.p,Mt=Cn(A,0,0),Vt=w.x-Mt.x;if(c&&y!==2){let Nt=En(A),W=Nt.OL-Nt.OR>2?Nt.OR+.2:Nt.XR-.2;return w.x=Lt(w.x,Mt.x+nn(Vt,Nt.XL+.2,W),P),w.y=Lt(w.y,nn(w.y,.9,4.4),P),_}if(y===2){let Nt=Cn(A-6,-2.55,2.7),W=Cn(A+30,-1.7,2.2);return w.lerp(Nt,P),_.t.lerp(W,P),_.f=Lt(_.f,62,P),_}return w.x=Lt(w.x,Mt.x+nn(Vt,-2.5,6.8),P),w.y=Lt(w.y,nn(w.y,.9,5.6),P),_}function d1(y){let _=wo(qe,_e/2),A=za<Ga,P=co(),w=fr[y];if(y===0&&P>0&&w.yaw===hr[0].yaw&&w.pit===hr[0].pit&&(w={yaw:Lt(w.yaw,c?2.72:2.86,P),pit:Lt(w.pit,c?.13:.05,P),d:Lt(w.d,c?_e*1.1+6:27,P)}),y===5){let yt=Dr.g,vt=yt.rotation.y,zt=Math.cos(vt),he=Math.sin(vt),oe=(Ue,un,xn)=>new Wt(yt.position.x+zt*Ue+he*xn,un,yt.position.z-he*Ue+zt*xn),Ee=(A?.2:.38)+w.yaw*qs*-1,de=qs*(Sf-Math.min(A?.68:.95,Sf-.3));return{p:oe(de,wf,tl+.12),t:oe(de+qs*Math.cos(Ee)*20,wf-1.1-w.pit*26,tl+.12-Math.sin(Ee)*20),f:A?74:60}}if(y===6){let yt=h1(_),vt=l1(yt),zt=c?vt>.5?-2.75:En(yt).XL-2.4:h?-6:vt>.5?-3.6:-6.4,he=Cn(yt,zt,0);he.y=c?vt>.5?1.75:Math.max(1.5,yn(yt,zt)+1.6):h||vt>.5?2.6:Math.max(1.5,yn(yt,zt)+1.7);let oe=_-yt,Ee=Lt(_,_-_e,dn(-30,_e+30,oe)),de=Cn(Ee+w.yaw*-Math.max(8,Math.abs(Ee-yt)),0,(c?1.3:1.9)-w.pit*14),Ue=Math.hypot(Ee-yt,6);return{p:he,t:de,f:nn(2*Math.atan((c?5:7)*w.d/Ue)*57.3,20,A?80:66)}}if(y===7){if(c){let vt=c.K;return{p:Cn(qe-_e*.1,-vt.W-1.25,.62),t:Cn(_-vt.ax[0]+6+w.yaw*-9,-vt.W+.5,.62-w.pit*9),f:A?74:60}}let yt=qe+Dr.off-(tn&&!tn.goods||d?11:8);return{p:Cn(yt,2.75,.72),t:Cn(yt+9+w.yaw*9,1.15,.55-w.pit*9),f:A?72:56}}if(y===8){let yt=wo(qe,-_e/2),vt=Cn(yt+(c?.45:.2),c&&!c.K.tr?-.2:0,c?Math.max(1.3,c.K.ey):3.05),zt=Cn(yt-70,0,(c?c.K.ey-2.4:2.2)-w.pit*40),he=Math.atan2(zt.x-vt.x,vt.z-zt.z)+w.yaw;return{p:vt,t:new Wt(vt.x+Math.sin(he)*70,zt.y,vt.z-Math.cos(he)*70),f:A?74:60}}if(c&&y===1){let yt=Cn(_-.45,.36,c.K.ey),vt=Cn(_+70,0,c.K.ey-2.4-w.pit*40),zt=Math.atan2(vt.x-yt.x,yt.z-vt.z)+w.yaw;return{p:yt,t:new Wt(yt.x+Math.sin(zt)*70,vt.y,yt.z-Math.cos(zt)*70),f:A?74:60}}if(c&&y===2){let yt=Math.max(2.5,(_e*.55+4.5)*w.d),vt=Lt(1.2,2.3,nn(w.d)),zt=Cn(qe,-yt,vt),he=Cn(qe+w.yaw*40,0,1.55-w.pit*14),oe=Cn(_+3.4,-3.05,1.85),Ee=Cn(_-5.5+w.yaw*12,-1.5,1.5-w.pit*8);return{p:zt.lerp(oe,P),t:he.lerp(Ee,P),f:Lt(A?72:56,A?76:64,P)}}if(y===1){let yt=Cn(_-.2,0,3.05),vt=Cn(_+70,0,2.2-w.pit*40),zt=Math.atan2(vt.x-yt.x,yt.z-vt.z)+w.yaw;return{p:yt,t:new Wt(yt.x+Math.sin(zt)*70,vt.y,yt.z-Math.cos(zt)*70),f:A?72:58}}if(y===2){let yt=1-P,vt=nn(w.d),zt=qe+Lt(d?_e/2-H-ts-3.4:tn?_e/2-Ne-Gt-jt-Gt-(tn.goods?2.9:1.12*Ms)-1.5:_e/2-53,Lt(d?_e/2-H*1.5-ts-(d.me?2:0):tn?_e/2-Ne-Gt*1.5-jt-1:_e/2-2*ds-1.5*To-1,_e*(A?.36:.28),yt),dn(.25,.9,w.d));return{p:Cn(zt+Lt(2,Lt(-2.5,4,yt),vt),-Math.max(3.4,Lt(6.3,17,yt)*w.d),Lt(1.5,Lt(2.75,3.3,yt),vt)),t:Cn(zt+Lt(2,Lt(1.2,A?1:8,yt),vt)+w.yaw*40,0,Lt(1.2,1.9,vt)-w.pit*14),f:A?Lt(74,66,yt):Lt(66,52,yt)}}let Mt=y===4&&Va(_-10);Mt>.01&&(w={...w,d:Lt(w.d,Math.min(w.d,26),Mt)});let Vt=y===3?Cn(qe+_e*.18,0,0):c?Cn(y===4?qe:_-Math.min(13,_e*.5),0,y===4?1.7:1.3):y===4?Cn(Lt(_-10,qe,dn(60,230,w.d)),0,1.9):Cn(_-13,0,2.4),Nt=Math.atan2(Sa(_-13),1)+w.yaw+Math.PI,W=w.d*(A?y===3?1.25:1.12:1),et=Math.cos(w.pit),Q=new Wt(Vt.x+Math.sin(Nt)*et*W,Vt.y+Math.sin(w.pit)*W,Vt.z-Math.cos(Nt)*et*W),lt=qe-Q.z;if(Q.y=Math.max(Q.y,(y!==3&&ni(lt,0)?-9:yn(lt,Q.x+So(qe)-So(lt)))+1.6,P>.5&&y===4?2.6:.75),y===0){Vt.y+=1.2;let yt=c?4:7;Vt.x-=Math.sin(Nt)*yt*et,Vt.z+=Math.cos(Nt)*yt*et}return Vt.y-=W*(A?.12:.05),{p:Q,t:Vt,f:A?60:48}}let Ys=new Wt,si=new sn,Ef=new sn;function p1(y){let _=t.T||{dl:1,gw:0,fr:.5},A=Ii==="day"?1:Ii==="night"?0:_.dl,P=Ii==="auto"?_.gw*Math.min(1,_.dl*3+.25):0;if(Ln===null)Ln=A,lr=P;else{let Nt=e.reduced?1:1-Math.exp(-y*2.2);Ln+=(A-Ln)*Nt,lr+=(P-lr)*Nt}let w=1-Ln,Mt=(Ii==="auto"?nn(_.fr,.04,.96):.36)*Math.PI;C.top.value.set("#050a1f").lerp(si.set("#2f7fd0"),Ln).lerp(si.set("#4a5f9c"),lr*.6),C.hor.value.set("#1b2a4a").lerp(si.set("#c6dff0"),Ln).lerp(si.set("#f3b184"),lr*.75),C.sunC.value.set("#fff0d0").lerp(si.set("#ff9a4a"),lr).multiplyScalar(Ln),C.nt.value=w,C.tm.value=$i,C.sd.value.set(-Math.cos(Mt)*.9,Math.max(.06,Math.sin(Mt)*.95),.42).normalize(),R.fog.color.copy(C.hor.value),z.material.color.copy(C.hor.value).lerp(si.set("#050a1f").lerp(Ef.set("#5f86a0"),Ln),.42);let Vt=Ln>.5;$.color.set(Vt?"#fff1da":"#9fb6ff").lerp(si.set("#ffb070"),lr*.7*Ln),$.intensity=Vt?2.7*dn(.5,.9,Ln)+.05:.75*dn(.5,.1,Ln)+.05,$.target.position.copy(Ys),$.position.copy(Ys).addScaledVector(Vt?C.sd.value:C.md.value,320),T.intensity=Lt(.55,1.55,Ln),T.color.set("#7f97d8").lerp(si.set("#dcecff"),Ln),T.groundColor.set("#1d2238").lerp(si.set("#8f8a68"),Ln);{let Nt=co();T.intensity+=Nt*(.35+.75*w),T.color.lerp(si.set("#ffe2b4"),Nt*w*.6),T.groundColor.lerp(si.set("#a89a80"),Nt*.5)}bt.color.setRGB(Lt(1,.13,Ln),Lt(1,.2,Ln),Lt(1,.36,Ln)),Ct.color.setRGB(Lt(1,.03,Ln),Lt(1,.035,Ln),Lt(1,.045,Ln)),mt.envMapIntensity=Lt(.04,.42,Ln)*(1-lr*.35),Ut.envMapIntensity=Lt(.05,.95,Ln)*(1-lr*.3),at.color.setScalar(Lt(1,.8,Ln)),ot.opacity=.13*w;for(let Nt of Ht)Nt.emissiveIntensity=.55*w;Tt.color.set("#59627a").lerp(si.set("#3a4048"),Ln),Z.opacity=.5*w,O.material.opacity=dn(.55,1,w),O.visible=w>.5,Y.intensity=w*300,Ws.material.opacity=(.15+.75*w)*(vi?.5:1)}let li=0;function m1(y){let _=Va(qe-b.position.z);li=ao?_:li+(_-li)*Math.min(1,y*5),I.material.color.copy(C.hor.value).lerp(si.set("#1d2740").lerp(Ef.set("#ffffff"),Ln),.7),!(li<.01)&&($.intensity*=1-li,T.intensity=Lt(T.intensity,.85,li),T.color.lerp(si.set("#ffe6bf"),li),T.groundColor.lerp(si.set("#6a5c48"),li),R.fog.color.lerp(si.set("#1c1915"),li),Ct.color.lerp(si.setRGB(1,1,1),li),mt.envMapIntensity*=1-li*.8,Ut.envMapIntensity*=1-li*.85,ot.opacity=Math.max(ot.opacity,.13*li),Y.intensity=Math.max(Y.intensity,240*li),Ws.material.opacity=Math.max(Ws.material.opacity,.7*li))}function Sd(){_d=nl?0:s(".r3-b").offsetHeight;let y=t,_=(W,et)=>{let Q=s(W);Q.textContent!==et&&(Q.textContent=et)},A=W=>String(W).padStart(2,"0"),P,w;if(y.done)P="Arrived",w=y.st[y.st.length-1][0];else if(y.halt>=0){let W=Math.max(0,Math.round(y.left*3600));P="Stopped, leaves in "+(W>=3600?Math.floor(W/3600)+" h "+Math.floor(W%3600/60)+" min":Math.floor(W/60)+":"+A(W%60)),w=y.st[y.halt][0]}else{let W=Math.max(0,y.nx[2]-y.km);P=`Next stop in ${W<10?W.toFixed(1):Math.round(W)} km`,w=y.nx[0]}{let W=ni(qe+_e/2-20),et=qe+_e/2-20,Q=me.find(yt=>yt[4]&&et>yt[0]&&et<yt[1]),lt=yt=>yt>=1?yt.toFixed(1)+" km":Math.round(yt*100)*10+" m";_("[data-rt]",W?(W[2]||"Tunnel")+", "+lt(W[3]):Q?Q[4]:$t),_("[data-ld]",y.land||"")}_("[data-v]",String(Math.round(y.kmh))),_("[data-nl]",P),_("[data-nx]",w),_("[data-q]",(y.pct*100).toFixed(1)+"%");let Mt=y.info||{},Vt=Mt.max||160,Nt=nn(y.kmh/Vt);_("[data-a]",(Mt.done||Math.round(y.km))+" km done"),_("[data-b]",(Mt.left||Math.round(Math.max(0,y.tot-y.km)))+" km left"),Rf(),_("[data-mx]","up to "+Vt),s("[data-g]").setAttribute("stroke-dasharray",(Nt*100).toFixed(1)+" 100"),s("[data-h]").style.transform=`rotate(${(180*Nt-90).toFixed(1)}deg)`,_("[data-st]",Mt.status||""),_("[data-tr]",Mt.trip||""),_("[data-al]",Mt.all||""),s("[data-f]").style.width=(y.km/y.tot*100).toFixed(3)+"%"}let Ha=n.details!=null?n.details:i.clientWidth>900,nl=!1,wd=0,Ad=y=>{nl=y,i.classList.toggle("z",y);let _=s(".r3-h");clearTimeout(wd),_.classList.toggle("y",y),y&&(r.focus({preventScroll:!0}),wd=setTimeout(()=>_.classList.remove("y"),2200))},Td=()=>{s("[data-dt]").hidden=!Ha,s("[data-i]").setAttribute("aria-pressed",Ha)},Gy=()=>Ii==="auto"?(t.T?t.T.dl:1)<.5:Ii==="night",Ur="auto",ji=0,ws=0,Vy=!1,g1=()=>Ur==="auto"?t.wx||"clear":Ur;function Ed(){let y=s("[data-wx]"),_={auto:"Auto",clear:"Clear",rain:"Rain",fog:"Fog"}[Ur],A={auto:"clear",clear:"rain",rain:"fog",fog:"the ride's own weather"}[Ur];y.innerHTML=Fy[Ur]+`<span>${_}</span>`,y.title=Ur==="auto"?"Weather of this ride today":"Weather: "+_.toLowerCase(),y.setAttribute("aria-label",`Weather: ${_.toLowerCase()}. Switch to ${A}`)}let x1=e.saver?450:e.phone?800:1500,Fr={cp:{value:new Wt},of:{value:new Wt},vl:{value:new Wt},op:{value:0},sd:{value:0},c:{value:new sn}},Rd=new hs({uniforms:Fr,transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 cp,of,vl;uniform float sd;attribute float e;varying float a;void main(){vec3 bx=vec3(34.,20.,34.);vec3 p=mod(position*bx+of-cp,bx)-bx*.5;float d=length(p);a=(1.-e)*smoothstep(17.,9.,d)*smoothstep(.7,2.5,d);if(sd!=0.&&p.x*sd<1.1)a=0.;vec3 q=p+cp-vl*.045*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"uniform float op;uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*op);}"}),Cd=(()=>{let y=new Kn,_=[],A=[];for(let w=0;w<x1;w++){let Mt=Ke(w,1),Vt=Ke(w,2),Nt=Ke(w,3);_.push(Mt,Vt,Nt,Mt,Vt,Nt),A.push(0,1)}y.setAttribute("position",new gn(_,3)),y.setAttribute("e",new gn(A,1));let P=new oa(y,Rd);return P.frustumCulled=!1,P.visible=!1,R.add(P),on.push(y,Rd),P})();function _1(y){let _=ao||e.reduced?1:Math.min(1,y*.9),A=g1();ji+=((A==="rain"?1:0)-ji)*_,ws+=((A==="fog"?1:0)-ws)*_;let P=Math.max(ji*.8,ws*.9);if(R.fog.near=Lt(220,ws>ji?14:70,Math.max(ji,ws)),R.fog.far=Lt(e.saver?680:1080,ws>ji?230:560,Math.max(ji,ws)),ut.color.setScalar(1-.2*ji),P<.01)return;si.set("#1a2233").lerp(Ef.set(ws>ji?"#cfd6da":"#9aa7b0"),Ln),C.hor.value.lerp(si,P),C.top.value.lerp(si.multiplyScalar(ws>ji?.97:.8),P),C.sunC.value.multiplyScalar(1-P),R.fog.color.copy(C.hor.value),z.material.color.lerp(C.hor.value,ws>ji?.96*P:.75*P),$.intensity*=1-.85*P,T.intensity*=1-.08*P,T.color.lerp(si.set("#c4ccd4").multiplyScalar(Lt(.6,1,Ln)),P*.6),O.material.opacity*=1-P,Ut.envMapIntensity*=1-.5*P;let w=.35*P*Ln;Ct.color.lerp(si.setRGB(1,1,1),w),Ws.material.opacity=Math.max(Ws.material.opacity,.55*P)}function y1(){let y=ji*(1-li)*(1-Va(qe-b.position.z));if(Cd.visible=y>.02,!Cd.visible)return;let _=Fr.vl.value.set(1.2,-11,nn(ss,0,16)),A=Math.min(.1,Id);Fr.of.value.addScaledVector(_,A);let P=Fr.of.value;P.set(P.x%34,P.y%20,P.z%34),Fr.cp.value.copy(b.position),Fr.op.value=.62*y,Fr.sd.value=bn===5?qs:0,Fr.c.value.set("#7f8ca0").lerp(si.set("#e6eef4"),Ln)}let Id=0;function Rf(){let y=s("[data-dn]"),_=new Date,A=String(_.getHours()).padStart(2,"0")+":"+String(_.getMinutes()).padStart(2,"0"),P=Ii+A;y.dataset.k!==P&&(y.dataset.k=P,y.innerHTML=(Ii==="auto"?Oy:Ii==="day"?By:ky)+`<span>${Ii==="auto"?"Live "+A:Ii==="day"?"Day":"Night"}</span>`,y.title=Ii==="auto"?"Light follows the real time of day":Ii==="day"?"Always day":"Always night",y.setAttribute("aria-label",Ii==="auto"?`Light: live time, ${A}. Switch to day`:Ii==="day"?"Light: day. Switch to night":"Light: night. Switch to live time"))}let Pd=null,Ld=()=>Pd||(Pd=Be.reduce((y,_)=>_.off<y.off?_:y,Be[0]));function Dd(y){if(Uo=3,D=y===8?F+60:E+(_e>300?120:0),U=y===8?E+(_e>300?120:0):F,y===5&&(bn===5||!qs)&&(qs=qs?-qs:He(Ze(qe),"sea")>.4&&!(h&&!c)?1:-1),y===6&&(Nr=null),y===bn){Object.assign(fr[y],hr[y]);return}ka={p:b.position.clone(),t:Ys.clone(),f:b.fov},rs=e.reduced?1:0,bn=y,y>4&&rs<1&&y!==6&&(rs=1),y===4&&co()>.5&&(fr[4].yaw=2.86,fr[4].pit=.06),i.querySelectorAll("[data-c]").forEach(_=>_.setAttribute("aria-pressed",+_.dataset.c===y))}function v1(){let y=i.clientWidth,_=i.clientHeight,A=e.dpr();!y||!_||y===za&&_===Ga&&A===md||(za=y,Ga=_,md=A,o.setPixelRatio(A),o.setSize(y,_,!1),b.aspect=y/_)}function Nd(y){if(Kc)return;Mf=requestAnimationFrame(Nd);let _=e.fps();if(!_||y-jc<1e3/_-3)return;let A=jc?Math.min(.5,(y-jc)/1e3):0,P=Math.min(.1,A);jc=y,$i+=P;let w=n.get();if(!w){n.close();return}t=w,t.key!==Ot&&(Le(),ao=!0);let Mt=t.km*Et;if(ss+=(t.kmh/3.6*(Et/1e3)-ss)*Math.min(1,P*4),ao||Math.abs(Mt-qe)>400){if(ao)for(let vt of[...Ss.values()])Ca(vt);qe=Mt,Hc(qe,99),s(".r3-l").classList.add("x"),ao=!1}else t.halt>=0||t.done?qe+=(Mt-qe)*Math.min(1,P*3):(qe+=ss*P,qe+=(Mt-qe)*Math.min(1,P*1.5));Hc(qe,1),v1();for(let vt of Ss.values())vt.g.position.set(vt.cx-So(qe),0,qe-vt.s0);No+=((t.halt>=0?t.doors:t.done&&mi.in&&mi.ti>2&&mi.ti<60?1:0)-No)*Math.min(1,P*6);for(let vt of Be){let zt=wo(qe,vt.off),he=vt.h||8,oe=Cn(zt+he,0,0),Ee=Cn(zt-he,0,0);if(vt.g.position.set((oe.x+Ee.x)/2,ss>1?Math.sin($i*6+vt.off)*.012:0,(oe.z+Ee.z)/2),vt.g.rotation.y=Math.atan2(Ee.x-oe.x,Ee.z-oe.z),vt.sl)vt.sl[0].position.z=-No*d.DH*.94,vt.sl[1].position.z=No*d.DH*.94;else if(vt.d)vt.d.position.z=No*1.24;else if(vt.leaf)for(let de of vt.leaf)de.rotation.y=No*1.45*(de.userData.k||1)}e1(qe-xd),xd=qe;for(let vt of Ss.values())for(let zt of vt.T)zt.rotation.z=zt.userData.a+$i*.2094;if(n1(A),n.metro&&c1(A),!c&&Po&&ud(),c&&(ud(),o1(A),s1(A),a1(),t1()),bn===4&&(Uo+=A,!e.reduced&&!Or.size&&Uo>(co()>.5?15:3))){let vt=fr[4],zt=co(),he=Math.min(1,A*1.2)*zt;vt.yaw+=A*.16*dn(3,5,Uo)*(1-zt)+(Math.round((vt.yaw-2.86)/6.2832)*6.2832+2.86-vt.yaw)*he,vt.pit+=(.06-vt.pit)*he}{let vt=ni(qe+_e/2,0),zt=bn===3&&vt&&qe-_e/2>vt[0]+10&&qe+_e/2<vt[1]-70?1:0;zt!==bf&&(bf=zt,rs=1)}let Vt=f1(bn);if(rs<1&&ka){rs=Math.min(1,rs+A/1.3);let vt=rs*rs*(3-2*rs);b.position.lerpVectors(ka.p,Vt.p,vt),Ys.lerpVectors(ka.t,Vt.t,vt),b.fov=Lt(ka.f,Vt.f,vt)}else b.position.copy(Vt.p),Ys.copy(Vt.t),b.fov=Vt.f;Qc+=((bn===2?co()*dn(.25,.9,fr[2].d)*_d:0)-Qc)*(ao||e.reduced?1:Math.min(1,A*3)),b.lookAt(Ys),Qc>1?b.setViewOffset(za,Ga,0,Qc,za,Ga):(b.clearViewOffset(),b.updateProjectionMatrix()),X.position.set(b.position.x,0,b.position.z),O.position.copy(X.position),z.position.copy(X.position);let Nt=Ze(qe),W=(Nt[0].sn?1-Nt[2]:0)+(Nt[1].sn?Nt[2]:0);I.visible=W>.4,I.position.copy(b.position).setY(0);let et=30+He(Nt,"far")*1.5;if(z.scale.y=z.scale.y<5?et:z.scale.y+(et-z.scale.y)*Math.min(1,P*.4),I.scale.y=z.scale.y,p1(A),Id=A,_1(A),m1(A),$.castShadow&&gd!==bn){gd=bn;let vt=$.shadow.camera,zt=bn===3?210:75;vt.up.set(0,0,1),vt.left=-zt,vt.right=zt,vt.bottom=-Math.max(zt,210),vt.top=Math.max(zt,210),vt.updateProjectionMatrix()}let Q=wo(qe,_e/2),lt=Cn(Q+.1,0,wn),yt=Cn(Q+60,0,-1);Y.position.copy(lt),Y.target.position.copy(yt),Ws.position.copy(lt),Ws.lookAt(b.position),Ws.visible=bn!==1&&b.position.clone().sub(lt).dot(yt.sub(lt))>0,Be[0].g.visible=bn!==1||rs<.85;{let vt=Ld();vt!==Be[0]?vt.g.visible=bn!==8||rs<.85:bn===8&&(vt.g.visible=rs<.85)}if(bn===8){let vt=wo(qe,-_e/2);Y.position.copy(Cn(vt-.2,0,3)),Y.target.position.copy(Cn(vt-60,0,-.5)),Y.intensity*=.45}if((Dr!==Be[0]&&Dr!==Ld()||bn===5)&&(Dr.g.visible=bn!==5),ms.visible=bn===5,bn===5){ms.position.copy(Dr.g.position),ms.rotation.y=Dr.g.rotation.y,ms.position.x+=Math.sin(ms.rotation.y)*tl,ms.position.z+=Math.cos(ms.rotation.y)*tl,ms.children[0].visible=qs>0,ms.children[1].visible=qs<0;let vt=Lt(.42,.86,Ln)*(1-.3*li);Af.color.setRGB(vt,vt*Lt(.92,.98,Ln),vt*Lt(.78,.94,Ln)),el.opacity=.025+.04*Ln*(1-li);let zt=ji*(1-li);for(let he of Md)he.visible=zt>.02,he.position.y=-((vd=(vd+.0016*(1+ss*.04))%1)*bd);Tf.opacity=.5*zt}(bn===5||bn===1||bn===8)&&(Ws.visible=!1),y1(),M(),o.render(R,b),y-pd>120&&(pd=y,Sd(),n.cam&&n.cam({mode:bn,deep:li,rain:ji*(1-li),fog:ws,away:bn===6&&Nr!=null?Math.max(0,Math.abs(qe-Nr)-_e/2):0}))}let Or=new Map,Wa=0,Fo=null,M1=()=>bn===0||bn===3||bn===4,Ud=(y,_)=>{let A=fr[bn];Uo=0,M1()?(A.yaw+=y,A.pit=nn(A.pit+_,bn===3?.2:bn===4?-.04:.03,1.5)):bn===5?(A.yaw=nn(A.yaw-y*.5,-1.1,1.1),A.pit=nn(A.pit-_*.4,-.3,.3)):(A.yaw=nn(A.yaw-y*.5,-.9,.9),A.pit=nn(A.pit-_*.4,-.16,.14))},Cf=y=>{let _=fr[bn];Uo=0,bn===0?_.d=nn(_.d*y,9,90):bn===4?_.d=nn(_.d*y,6.5,260):bn===6?_.d=nn(_.d*y,.5,2):bn===2?_.d=nn(_.d*y,.24,1.8):bn===3&&(_.d=nn(_.d*y,c?35:70,Math.max(330,_e*1.1)))};r.addEventListener("pointerdown",y=>{try{r.setPointerCapture(y.pointerId)}catch{}Or.set(y.pointerId,[y.clientX,y.clientY]),Wa=0,Fo=Or.size===1&&y.button===0?[y.clientX,y.clientY,y.timeStamp]:null}),r.addEventListener("pointermove",y=>{let _=Or.get(y.pointerId);if(!_)return;let A=y.clientX-_[0],P=y.clientY-_[1];if(Or.set(y.pointerId,[y.clientX,y.clientY]),Or.size===2){let[w,Mt]=[...Or.values()],Vt=Math.hypot(w[0]-Mt[0],w[1]-Mt[1]);Wa&&Cf(Wa/Vt),Wa=Vt}else Ud(A*.006,P*.005)});let Fd=y=>{Or.delete(y.pointerId),Wa=0};r.addEventListener("pointerup",y=>{Fd(y),Fo&&y.timeStamp-Fo[2]<350&&Math.hypot(y.clientX-Fo[0],y.clientY-Fo[1])<8&&Ad(!nl),Fo=null}),r.addEventListener("pointercancel",Fd),r.addEventListener("wheel",y=>{y.preventDefault(),Cf(Math.exp(y.deltaY*.001))},{passive:!1}),i.addEventListener("click",y=>{let _=y.target.closest("button");_&&(_.dataset.c!=null?Dd(+_.dataset.c):_.hasAttribute("data-tt")?n.timetable():_.hasAttribute("data-i")?(Ha=!Ha,Td(),n.onDetails&&n.onDetails(Ha)):_.hasAttribute("data-x")?n.close():_.hasAttribute("data-wx")?(Ur={auto:"clear",clear:"rain",rain:"fog",fog:"auto"}[Ur],Ed()):_.hasAttribute("data-dn")&&(Ii={auto:"day",day:"night",night:"auto"}[Ii],Rf()))});function Od(y){if(document.querySelector("dialog[open]"))return;let _=document.activeElement,A={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[y.key];if(nl&&(y.key==="Escape"||y.key==="Tab"))y.preventDefault(),Ad(!1);else if(y.key==="Escape")y.preventDefault(),n.close();else if(/^[1-9]$/.test(y.key))Dd(Y0[+y.key-1][0]);else if(A&&_===r)y.preventDefault(),Ud(...A);else if(_===r&&/^[+=-]$/.test(y.key))Cf(y.key==="-"?1.1:.9);else if(y.key==="Tab"){let P=[...i.querySelectorAll("button,canvas")],w=P.indexOf(_);y.preventDefault(),P[(w+(y.shiftKey?P.length-1:1)+P.length)%P.length].focus()}y.stopImmediatePropagation()}addEventListener("keydown",Od,!0),r.addEventListener("webglcontextlost",y=>{y.preventDefault(),Kc||n.close("lost")}),Td(),Rf(),Le(),Ed(),Sd(),s("[data-x]").focus({preventScroll:!0});let b1=setTimeout(()=>{Mf=requestAnimationFrame(Nd)},60);return{el:i,close(){if(!Kc){Kc=!0,clearTimeout(b1),cancelAnimationFrame(Mf),removeEventListener("keydown",Od,!0);for(let y of[...Ss.values()])Ca(y);for(let y of on)y.dispose();for(let y of[X,O,z,I])y.geometry.dispose(),y.material.dispose();for(let y of[nt,ut,bt,it,Tt,mt,Ct,Z,ot,It,Bt,G,q])y.dispose();$.shadow.dispose(),B&&B.shadow.dispose(),o.dispose(),o.forceContextLoss(),i.remove()}},info:()=>({calls:o.info.render.calls,tris:o.info.render.triangles,chunks:Ss.size,geo:o.info.memory.geometries,tex:o.info.memory.textures})}}export{_b as open};
