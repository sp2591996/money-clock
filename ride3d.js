/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js 96a1a5b65dc2. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */
var Ep=0,_u=1,Rp=2;var wo=1,Cp=2,va=3,io=0,Oi=1,Zi=2,Ao=0,Ma=1,Ir=2,yu=3,vu=4,Ip=5;var To=100,Pp=101,Lp=102,Dp=103,Np=104,Up=200,Fp=201,Op=202,Bp=203,Mu=204,bu=205,kp=206,zp=207,Gp=208,Vp=209,Hp=210,Wp=211,Xp=212,qp=213,Yp=214,Fl=0,Ol=1,Bl=2,ra=3,kl=4,zl=5,Gl=6,Vl=7,dh=0,Zp=1,Jp=2,lr=0,Su=1,wu=2,Au=3,Tu=4,Eu=5,Ru=6,Cu=7;var Iu=300,Eo=301,ba=302,Sa=303,ph=304,oa=1e3,nr=1001,Hl=1002,Ii=1003,$p=1004;var Ic=1005;var qi=1006,mh=1007;var Pr=1008;var es=1009,Pu=1010,Lu=1011,wa=1012,gh=1013,Hs=1014,As=1015,Ws=1016,xh=1017,_h=1018,Ro=1020,Du=35902,Nu=35899,Uu=1021,Fu=1022,Xs=1023,Rr=1026,Lr=1027,yh=1028,vh=1029,so=1030,Mh=1031;var bh=1033,Pc=33776,Lc=33777,Dc=33778,Nc=33779,Sh=35840,wh=35841,Ah=35842,Th=35843,Eh=36196,Rh=37492,Ch=37496,Ih=37488,Ph=37489,Uc=37490,Lh=37491,Dh=37808,Nh=37809,Uh=37810,Fh=37811,Oh=37812,Bh=37813,kh=37814,zh=37815,Gh=37816,Vh=37817,Hh=37818,Wh=37819,Xh=37820,qh=37821,Yh=36492,Zh=36494,Jh=36495,$h=36283,jh=36284,Fc=36285,Kh=36286;var ac=2300,Wl=2301,Nl=2302,lu=2303,hu=2400,fu=2401,uu=2402;var jp=3200;var Oc=0,Kp=1,Dr="",Ui="srgb",cc="srgb-linear",lc="linear",Bn="srgb";var Ul=7680;var Qp=519,t0=512,e0=513,n0=514,Ou=515,i0=516,s0=517,Bu=518,ku=519,r0=35044;var zu="300 es",ws=2e3,aa=2001;function B1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function k1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function hc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function o0(){let n=hc("canvas");return n.style.display="block",n}var $d={},ca=null;function Gu(...n){let t="THREE."+n.shift();ca?ca("log",t,...n):console.log(t,...n)}function a0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function rn(...n){n=a0(n);let t="THREE."+n.shift();if(ca)ca("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function fn(...n){n=a0(n);let t="THREE."+n.shift();if(ca)ca("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function oc(...n){let t=n.join(" ");t in $d||($d[t]=!0,rn(...n))}function c0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var l0={[Fl]:Fl,[Bl]:Gl,[kl]:kl,[ra]:zl,[Ol]:Ol,[Gl]:Bl,[Vl]:Vl,[zl]:ra},ir=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},zi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zf=Math.PI/180,fc=180/Math.PI;function Bc(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zi[n&255]+zi[n>>8&255]+zi[n>>16&255]+zi[n>>24&255]+"-"+zi[t&255]+zi[t>>8&255]+"-"+zi[t>>16&15|64]+zi[t>>24&255]+"-"+zi[e&63|128]+zi[e>>8&255]+"-"+zi[e>>16&255]+zi[e>>24&255]+zi[i&255]+zi[i>>8&255]+zi[i>>16&255]+zi[i>>24&255]).toLowerCase()}function Dn(n,t,e){return Math.max(t,Math.min(e,n))}function z1(n,t){return(n%t+t)%t}function Gf(n,t,e){return(1-e)*n+e*t}function h0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function G1(n,t){if(t.constructor===Float32Array)return n;let e=Vu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function V1(n,t){if(t.constructor===Float32Array)return n;let e=Vu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Yu=class Yu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Dn(this.x,t.x,e.x),this.y=Dn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Dn(this.x,t,e),this.y=Dn(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Dn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yu.prototype.isVector2=!0;var Cn=Yu,sr=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],f=r[o+0],u=r[o+1],d=r[o+2],x=r[o+3];if(p!==x||l!==f||c!==u||h!==d){let m=l*f+c*u+h*d+p*x;m<0&&(f=-f,u=-u,d=-d,x=-x,m=-m);let g=1-a;if(m<.9995){let E=Math.acos(m),F=Math.sin(E);g=Math.sin(g*E)/F,a=Math.sin(a*E)/F,l=l*g+f*a,c=c*g+u*a,h=h*g+d*a,p=p*g+x*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+d*a,p=p*g+x*a;let E=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=E,c*=E,h*=E,p*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[o],f=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+h*p+l*u-c*f,t[e+1]=l*d+h*f+c*p-a*u,t[e+2]=c*d+h*u+a*f-l*p,t[e+3]=h*d-a*p-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),p=a(r/2),f=l(i/2),u=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*p+c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p-f*u*d;break;case"YXZ":this._x=f*h*p+c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p+f*u*d;break;case"ZXY":this._x=f*h*p-c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p-f*u*d;break;case"ZYX":this._x=f*h*p-c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p+f*u*d;break;case"YZX":this._x=f*h*p+c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p-f*u*d;break;case"XZY":this._x=f*h*p-c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p+f*u*d;break;default:rn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],f=i+a+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>p){let u=2*Math.sqrt(1+i-a-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>p){let u=2*Math.sqrt(1+a-i-p);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Dn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zu=class Zu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),p=2*(r*i-o*e);return this.x=e+l*c+o*p-a*h,this.y=i+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Dn(this.x,t.x,e.x),this.y=Dn(this.y,t.y,e.y),this.z=Dn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Dn(this.x,t,e),this.y=Dn(this.y,t,e),this.z=Dn(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Dn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vf.copy(this).projectOnVector(t),this.sub(Vf)}reflect(t){return this.sub(Vf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zu.prototype.isVector3=!0;var qt=Zu,Vf=new qt,jd=new sr,Ju=class Ju{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],p=i[7],f=i[2],u=i[5],d=i[8],x=s[0],m=s[3],g=s[6],E=s[1],F=s[4],D=s[7],U=s[2],C=s[5],S=s[8];return r[0]=o*x+a*E+l*U,r[3]=o*m+a*F+l*C,r[6]=o*g+a*D+l*S,r[1]=c*x+h*E+p*U,r[4]=c*m+h*F+p*C,r[7]=c*g+h*D+p*S,r[2]=f*x+u*E+d*U,r[5]=f*m+u*F+d*C,r[8]=f*g+u*D+d*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,f=a*l-h*r,u=c*r-o*l,d=e*p+i*f+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=p*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return oc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hf.makeScale(t,e)),this}rotate(t){return oc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hf.makeRotation(-t)),this}translate(t,e){return oc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ju.prototype.isMatrix3=!0;var dn=Ju,Hf=new dn,Kd=new dn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qd=new dn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H1(){let n={enabled:!0,workingColorSpace:cc,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Bn&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Bn&&(s.r=sa(s.r),s.g=sa(s.g),s.b=sa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dr?lc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cc]:{primaries:t,whitePoint:i,transfer:lc,toXYZ:Kd,fromXYZ:Qd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:t,whitePoint:i,transfer:Bn,toXYZ:Kd,fromXYZ:Qd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}}),n}var Rn=H1();function Er(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wo,Xl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Wo===void 0&&(Wo=hc("canvas")),Wo.width=t.width,Wo.height=t.height;let s=Wo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Wo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Er(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Er(e[i]/255)*255):e[i]=Er(e[i]);return{data:e,width:t.width,height:t.height}}else return rn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},W1=0,la=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=Bc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wf(s[o].image)):r.push(Wf(s[o]))}else r=Wf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(rn("Texture: Unable to serialize Texture."),{})}var X1=0,Xf=new qt,Yi=class n extends ir{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=nr,s=nr,r=qi,o=Pr,a=Xs,l=es,c=n.DEFAULT_ANISOTROPY,h=Dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Bc(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Cn(0,0),this.repeat=new Cn(1,1),this.center=new Cn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xf).x}get height(){return this.source.getSize(Xf).y}get depth(){return this.source.getSize(Xf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){rn(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){rn(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oa:t.x=t.x-Math.floor(t.x);break;case nr:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oa:t.y=t.y-Math.floor(t.y);break;case nr:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yi.DEFAULT_IMAGE=null;Yi.DEFAULT_MAPPING=Iu;Yi.DEFAULT_ANISOTROPY=1;var $u=class $u{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],f=l[1],u=l[5],d=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+x)<.1&&Math.abs(d+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let F=(c+1)/2,D=(u+1)/2,U=(g+1)/2,C=(h+f)/4,S=(p+x)/4,T=(d+m)/4;return F>D&&F>U?F<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(F),s=C/i,r=S/i):D>U?D<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(D),i=C/s,r=T/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=S/r,s=T/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-d)*(m-d)+(p-x)*(p-x)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-d)/E,this.y=(p-x)/E,this.z=(f-h)/E,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Dn(this.x,t.x,e.x),this.y=Dn(this.y,t.y,e.y),this.z=Dn(this.z,t.z,e.z),this.w=Dn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Dn(this.x,t,e),this.y=Dn(this.y,t,e),this.z=Dn(this.z,t,e),this.w=Dn(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Dn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$u.prototype.isVector4=!0;var Kn=$u,ql=class extends ir{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Kn(0,0,t,e),this.scissorTest=!1,this.viewport=new Kn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Yi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new la(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fs=class extends ql{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},uc=class extends Yi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends Yi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var uh=class uh{constructor(t,e,i,s,r,o,a,l,c,h,p,f,u,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,p,f,u,d,x,m)}set(t,e,i,s,r,o,a,l,c,h,p,f,u,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=f,g[3]=u,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uh().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Xo.setFromMatrixColumn(t,0).length(),r=1/Xo.setFromMatrixColumn(t,1).length(),o=1/Xo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*p,d=a*h,x=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=u+d*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=d+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*p,d=c*h,x=c*p;e[0]=f+x*a,e[4]=d*a-u,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=u*a-d,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*p,d=c*h,x=c*p;e[0]=f-x*a,e[4]=-o*p,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*p,d=a*h,x=a*p;e[0]=l*h,e[4]=d*c-u,e[8]=f*c+x,e[1]=l*p,e[5]=x*c+f,e[9]=u*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=x-f*p,e[8]=d*p+u,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*p+d,e[10]=f-x*p}else if(t.order==="XZY"){let f=o*l,u=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=f*p+x,e[5]=o*h,e[9]=u*p-d,e[2]=d*p-u,e[6]=a*h,e[10]=x*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(q1,t,Y1)}lookAt(t,e,i){let s=this.elements;return ls.subVectors(t,e),ls.lengthSq()===0&&(ls.z=1),ls.normalize(),Yr.crossVectors(i,ls),Yr.lengthSq()===0&&(Math.abs(i.z)===1?ls.x+=1e-4:ls.z+=1e-4,ls.normalize(),Yr.crossVectors(i,ls)),Yr.normalize(),ll.crossVectors(ls,Yr),s[0]=Yr.x,s[4]=ll.x,s[8]=ls.x,s[1]=Yr.y,s[5]=ll.y,s[9]=ls.y,s[2]=Yr.z,s[6]=ll.z,s[10]=ls.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],p=i[5],f=i[9],u=i[13],d=i[2],x=i[6],m=i[10],g=i[14],E=i[3],F=i[7],D=i[11],U=i[15],C=s[0],S=s[4],T=s[8],$=s[12],Y=s[1],B=s[5],N=s[9],k=s[13],b=s[2],I=s[6],X=s[10],O=s[14],z=s[3],P=s[7],V=s[11],q=s[15];return r[0]=o*C+a*Y+l*b+c*z,r[4]=o*S+a*B+l*I+c*P,r[8]=o*T+a*N+l*X+c*V,r[12]=o*$+a*k+l*O+c*q,r[1]=h*C+p*Y+f*b+u*z,r[5]=h*S+p*B+f*I+u*P,r[9]=h*T+p*N+f*X+u*V,r[13]=h*$+p*k+f*O+u*q,r[2]=d*C+x*Y+m*b+g*z,r[6]=d*S+x*B+m*I+g*P,r[10]=d*T+x*N+m*X+g*V,r[14]=d*$+x*k+m*O+g*q,r[3]=E*C+F*Y+D*b+U*z,r[7]=E*S+F*B+D*I+U*P,r[11]=E*T+F*N+D*X+U*V,r[15]=E*$+F*k+D*O+U*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],u=t[14],d=t[3],x=t[7],m=t[11],g=t[15],E=l*u-c*f,F=a*u-c*p,D=a*f-l*p,U=o*u-c*h,C=o*f-l*h,S=o*p-a*h;return e*(x*E-m*F+g*D)-i*(d*E-m*U+g*C)+s*(d*F-x*U+g*S)-r*(d*D-x*C+m*S)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],u=t[11],d=t[12],x=t[13],m=t[14],g=t[15],E=e*a-i*o,F=e*l-s*o,D=e*c-r*o,U=i*l-s*a,C=i*c-r*a,S=s*c-r*l,T=h*x-p*d,$=h*m-f*d,Y=h*g-u*d,B=p*m-f*x,N=p*g-u*x,k=f*g-u*m,b=E*k-F*N+D*B+U*Y-C*$+S*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/b;return t[0]=(a*k-l*N+c*B)*I,t[1]=(s*N-i*k-r*B)*I,t[2]=(x*S-m*C+g*U)*I,t[3]=(f*C-p*S-u*U)*I,t[4]=(l*Y-o*k-c*$)*I,t[5]=(e*k-s*Y+r*$)*I,t[6]=(m*D-d*S-g*F)*I,t[7]=(h*S-f*D+u*F)*I,t[8]=(o*N-a*Y+c*T)*I,t[9]=(i*Y-e*N-r*T)*I,t[10]=(d*C-x*D+g*E)*I,t[11]=(p*D-h*C-u*E)*I,t[12]=(a*$-o*B-l*T)*I,t[13]=(e*B-i*$+s*T)*I,t[14]=(x*F-d*U-m*E)*I,t[15]=(h*U-p*F+f*E)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,f=r*c,u=r*h,d=r*p,x=o*h,m=o*p,g=a*p,E=l*c,F=l*h,D=l*p,U=i.x,C=i.y,S=i.z;return s[0]=(1-(x+g))*U,s[1]=(u+D)*U,s[2]=(d-F)*U,s[3]=0,s[4]=(u-D)*C,s[5]=(1-(f+g))*C,s[6]=(m+E)*C,s[7]=0,s[8]=(d+F)*S,s[9]=(m-E)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Xo.set(s[0],s[1],s[2]).length(),a=Xo.set(s[4],s[5],s[6]).length(),l=Xo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Fs.copy(this);let c=1/o,h=1/a,p=1/l;return Fs.elements[0]*=c,Fs.elements[1]*=c,Fs.elements[2]*=c,Fs.elements[4]*=h,Fs.elements[5]*=h,Fs.elements[6]*=h,Fs.elements[8]*=p,Fs.elements[9]*=p,Fs.elements[10]*=p,e.setFromRotationMatrix(Fs),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ws,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),d,x;if(l)d=r/(o-r),x=o*r/(o-r);else if(a===ws)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===aa)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ws,l=!1){let c=this.elements,h=2/(e-t),p=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),d,x;if(l)d=1/(o-r),x=o/(o-r);else if(a===ws)d=-2/(o-r),x=-(o+r)/(o-r);else if(a===aa)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};uh.prototype.isMatrix4=!0;var In=uh,Xo=new qt,Fs=new In,q1=new qt(0,0,0),Y1=new qt(1,1,1),Yr=new qt,ll=new qt,ls=new qt,tp=new In,ep=new sr,rr=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:rn("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return tp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ep.setFromEuler(this),this.setFromQuaternion(ep,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rr.DEFAULT_ORDER="XYZ";var dc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Z1=0,np=new qt,qo=new sr,br=new In,hl=new qt,Qa=new qt,J1=new qt,$1=new sr,ip=new qt(1,0,0),sp=new qt(0,1,0),rp=new qt(0,0,1),op={type:"added"},j1={type:"removed"},Yo={type:"childadded",child:null},qf={type:"childremoved",child:null},_i=class n extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=Bc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new qt,e=new rr,i=new sr,s=new qt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new In},normalMatrix:{value:new dn}}),this.matrix=new In,this.matrixWorld=new In,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qo.setFromAxisAngle(t,e),this.quaternion.multiply(qo),this}rotateOnWorldAxis(t,e){return qo.setFromAxisAngle(t,e),this.quaternion.premultiply(qo),this}rotateX(t){return this.rotateOnAxis(ip,t)}rotateY(t){return this.rotateOnAxis(sp,t)}rotateZ(t){return this.rotateOnAxis(rp,t)}translateOnAxis(t,e){return np.copy(t).applyQuaternion(this.quaternion),this.position.add(np.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ip,t)}translateY(t){return this.translateOnAxis(sp,t)}translateZ(t){return this.translateOnAxis(rp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hl.copy(t):hl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(Qa,hl,this.up):br.lookAt(hl,Qa,this.up),this.quaternion.setFromRotationMatrix(br),s&&(br.extractRotation(s.matrixWorld),qo.setFromRotationMatrix(br),this.quaternion.premultiply(qo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(op),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null):fn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(j1),qf.child=t,this.dispatchEvent(qf),qf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),br.multiply(t.parent.matrixWorld)),t.applyMatrix4(br),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(op),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,t,J1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,$1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),f=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_i.DEFAULT_UP=new qt(0,1,0);_i.DEFAULT_MATRIX_AUTO_UPDATE=!0;_i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=class extends _i{constructor(){super(),this.isGroup=!0,this.type="Group"}},K1={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new qt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new qt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new qt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new qt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,d=.005;c.inputState.pinching&&f>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new li;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zr={h:0,s:0,l:0},fl={h:0,s:0,l:0};function Yf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var nn=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ui){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Rn.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Rn.workingColorSpace){return this.r=t,this.g=e,this.b=i,Rn.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Rn.workingColorSpace){if(t=z1(t,1),e=Dn(e,0,1),i=Dn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Yf(o,r,t+1/3),this.g=Yf(o,r,t),this.b=Yf(o,r,t-1/3)}return Rn.colorSpaceToWorking(this,s),this}setStyle(t,e=Ui){function i(r){r!==void 0&&parseFloat(r)<1&&rn("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:rn("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);rn("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ui){let i=f0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):rn("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}copyLinearToSRGB(t){return this.r=sa(t.r),this.g=sa(t.g),this.b=sa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ui){return Rn.workingToColorSpace(Gi.copy(this),t),Math.round(Dn(Gi.r*255,0,255))*65536+Math.round(Dn(Gi.g*255,0,255))*256+Math.round(Dn(Gi.b*255,0,255))}getHexString(t=Ui){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Rn.workingColorSpace){Rn.workingToColorSpace(Gi.copy(this),e);let i=Gi.r,s=Gi.g,r=Gi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Rn.workingColorSpace){return Rn.workingToColorSpace(Gi.copy(this),e),t.r=Gi.r,t.g=Gi.g,t.b=Gi.b,t}getStyle(t=Ui){Rn.workingToColorSpace(Gi.copy(this),t);let e=Gi.r,i=Gi.g,s=Gi.b;return t!==Ui?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Zr),this.setHSL(Zr.h+t,Zr.s+e,Zr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zr),t.getHSL(fl);let i=Gf(Zr.h,fl.h,e),s=Gf(Zr.s,fl.s,e),r=Gf(Zr.l,fl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gi=new nn;nn.NAMES=f0;var pc=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new nn(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mc=class extends _i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rr,this.environmentIntensity=1,this.environmentRotation=new rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Os=new qt,Sr=new qt,Zf=new qt,wr=new qt,Zo=new qt,Jo=new qt,ap=new qt,Jf=new qt,$f=new qt,jf=new qt,Kf=new Kn,Qf=new Kn,tu=new Kn,Kr=class n{constructor(t=new qt,e=new qt,i=new qt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Os.subVectors(t,e),s.cross(Os);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Os.subVectors(s,e),Sr.subVectors(i,e),Zf.subVectors(t,e);let o=Os.dot(Os),a=Os.dot(Sr),l=Os.dot(Zf),c=Sr.dot(Sr),h=Sr.dot(Zf),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,u=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-u-d,d,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wr)===null?!1:wr.x>=0&&wr.y>=0&&wr.x+wr.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,wr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wr.x),l.addScaledVector(o,wr.y),l.addScaledVector(a,wr.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Kf.setScalar(0),Qf.setScalar(0),tu.setScalar(0),Kf.fromBufferAttribute(t,e),Qf.fromBufferAttribute(t,i),tu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kf,r.x),o.addScaledVector(Qf,r.y),o.addScaledVector(tu,r.z),o}static isFrontFacing(t,e,i,s){return Os.subVectors(i,e),Sr.subVectors(t,e),Os.cross(Sr).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Os.subVectors(this.c,this.b),Sr.subVectors(this.a,this.b),Os.cross(Sr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Zo.subVectors(s,i),Jo.subVectors(r,i),Jf.subVectors(t,i);let l=Zo.dot(Jf),c=Jo.dot(Jf);if(l<=0&&c<=0)return e.copy(i);$f.subVectors(t,s);let h=Zo.dot($f),p=Jo.dot($f);if(h>=0&&p<=h)return e.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Zo,o);jf.subVectors(t,r);let u=Zo.dot(jf),d=Jo.dot(jf);if(d>=0&&u<=d)return e.copy(r);let x=u*c-l*d;if(x<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(Jo,a);let m=h*d-u*p;if(m<=0&&p-h>=0&&u-d>=0)return ap.subVectors(r,s),a=(p-h)/(p-h+(u-d)),e.copy(s).addScaledVector(ap,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(i).addScaledVector(Zo,o).addScaledVector(Jo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},or=class{constructor(t=new qt(1/0,1/0,1/0),e=new qt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bs):Bs.fromBufferAttribute(r,o),Bs.applyMatrix4(t.matrixWorld),this.expandByPoint(Bs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ul.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ul.copy(i.boundingBox)),ul.applyMatrix4(t.matrixWorld),this.union(ul)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bs),Bs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tc),dl.subVectors(this.max,tc),$o.subVectors(t.a,tc),jo.subVectors(t.b,tc),Ko.subVectors(t.c,tc),Jr.subVectors(jo,$o),$r.subVectors(Ko,jo),yo.subVectors($o,Ko);let e=[0,-Jr.z,Jr.y,0,-$r.z,$r.y,0,-yo.z,yo.y,Jr.z,0,-Jr.x,$r.z,0,-$r.x,yo.z,0,-yo.x,-Jr.y,Jr.x,0,-$r.y,$r.x,0,-yo.y,yo.x,0];return!eu(e,$o,jo,Ko,dl)||(e=[1,0,0,0,1,0,0,0,1],!eu(e,$o,jo,Ko,dl))?!1:(pl.crossVectors(Jr,$r),e=[pl.x,pl.y,pl.z],eu(e,$o,jo,Ko,dl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ar),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ar=[new qt,new qt,new qt,new qt,new qt,new qt,new qt,new qt],Bs=new qt,ul=new or,$o=new qt,jo=new qt,Ko=new qt,Jr=new qt,$r=new qt,yo=new qt,tc=new qt,dl=new qt,pl=new qt,vo=new qt;function eu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){vo.fromArray(n,r);let a=s.x*Math.abs(vo.x)+s.y*Math.abs(vo.y)+s.z*Math.abs(vo.z),l=t.dot(vo),c=e.dot(vo),h=i.dot(vo);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var xi=new qt,ml=new Cn,Q1=0,zs=class extends ir{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=r0,this.updateRanges=[],this.gpuType=As,this.version=0,this._normalizationScale=t!==void 0?Vu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ml.fromBufferAttribute(this,e),ml.applyMatrix3(t),this.setXY(e,ml.x,ml.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix3(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix4(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xi.fromBufferAttribute(this,e),xi.applyNormalMatrix(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xi.fromBufferAttribute(this,e),xi.transformDirection(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):G1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):V1(t,this.array)}};var gc=class extends zs{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xc=class extends zs{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var mn=class extends zs{constructor(t,e,i){super(new Float32Array(t),e,i)}},tm=new or,ec=new qt,nu=new qt,ar=class{constructor(t=new qt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):tm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ec.subVectors(t,this.center);let e=ec.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ec,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ec.copy(t.center).add(nu)),this.expandByPoint(ec.copy(t.center).sub(nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},em=0,Ss=new In,iu=new _i,Qo=new qt,hs=new or,nc=new or,Ci=new qt,$n=class n extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Bc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(B1(t)?xc:gc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new dn().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ss.makeRotationFromQuaternion(t),this.applyMatrix4(Ss),this}rotateX(t){return Ss.makeRotationX(t),this.applyMatrix4(Ss),this}rotateY(t){return Ss.makeRotationY(t),this.applyMatrix4(Ss),this}rotateZ(t){return Ss.makeRotationZ(t),this.applyMatrix4(Ss),this}translate(t,e,i){return Ss.makeTranslation(t,e,i),this.applyMatrix4(Ss),this}scale(t,e,i){return Ss.makeScale(t,e,i),this.applyMatrix4(Ss),this}lookAt(t){return iu.lookAt(t),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qo).negate(),this.translate(Qo.x,Qo.y,Qo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&rn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new qt(-1/0,-1/0,-1/0),new qt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];hs.setFromBufferAttribute(r),this.morphTargetsRelative?(Ci.addVectors(this.boundingBox.min,hs.min),this.boundingBox.expandByPoint(Ci),Ci.addVectors(this.boundingBox.max,hs.max),this.boundingBox.expandByPoint(Ci)):(this.boundingBox.expandByPoint(hs.min),this.boundingBox.expandByPoint(hs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new qt,1/0);return}if(t){let i=this.boundingSphere.center;if(hs.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];nc.setFromBufferAttribute(a),this.morphTargetsRelative?(Ci.addVectors(hs.min,nc.min),hs.expandByPoint(Ci),Ci.addVectors(hs.max,nc.max),hs.expandByPoint(Ci)):(hs.expandByPoint(nc.min),hs.expandByPoint(nc.max))}hs.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ci.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ci));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ci.fromBufferAttribute(a,c),l&&(Qo.fromBufferAttribute(t,c),Ci.add(Qo)),s=Math.max(s,i.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new zs(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let $=0;$<i.count;$++)a[$]=new qt,l[$]=new qt;let h=new qt,p=new qt,f=new qt,u=new Cn,d=new Cn,x=new Cn,m=new qt,g=new qt;function E($,Y,B){c[$]=c[Y]=c[B]=1,h.fromBufferAttribute(i,$),p.fromBufferAttribute(i,Y),f.fromBufferAttribute(i,B),u.fromBufferAttribute(r,$),d.fromBufferAttribute(r,Y),x.fromBufferAttribute(r,B),p.sub(h),f.sub(h),d.sub(u),x.sub(u);let N=1/(d.x*x.y-x.x*d.y);isFinite(N)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(N),g.copy(f).multiplyScalar(d.x).addScaledVector(p,-x.x).multiplyScalar(N),a[$].add(m),a[Y].add(m),a[B].add(m),l[$].add(g),l[Y].add(g),l[B].add(g))}let F=this.groups;F.length===0&&(F=[{start:0,count:t.count}]);for(let $=0,Y=F.length;$<Y;++$){let B=F[$],N=B.start,k=B.count;for(let b=N,I=N+k;b<I;b+=3)E(t.getX(b+0),t.getX(b+1),t.getX(b+2))}let D=new qt,U=new qt,C=new qt,S=new qt;function T($){C.fromBufferAttribute(s,$),S.copy(C);let Y=a[$];D.copy(Y),D.sub(C.multiplyScalar(C.dot(Y))).normalize(),U.crossVectors(S,Y);let N=U.dot(l[$])<0?-1:1;o.setXYZW($,D.x,D.y,D.z,N)}for(let $=0,Y=i.count;$<Y;++$)c[$]&&T($);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new zs(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new qt,r=new qt,o=new qt,a=new qt,l=new qt,c=new qt,h=new qt,p=new qt;if(t)for(let f=0,u=t.count;f<u;f+=3){let d=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ci.fromBufferAttribute(t,e),Ci.normalize(),t.setXYZ(e,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,f=new c.constructor(l.length*h),u=0,d=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)f[d++]=c[u++]}return new zs(f,h,p)}if(this.index===null)return rn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let u=c[p];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var su=new qt,nm=new qt,im=new dn,ks=class{constructor(t=new qt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=su.subVectors(i,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||im.getNormalMatrix(t),s=this.coplanarPoint(su).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sm=0,Gs=class extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Bc(),this.name="",this.type="Material",this.blending=Ma,this.side=io,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mu,this.blendDst=bu,this.blendEquation=To,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nn(0,0,0),this.blendAlpha=0,this.depthFunc=ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ul,this.stencilZFail=Ul,this.stencilZPass=Ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){rn(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){rn(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new nn().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ks().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Cn().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Cn().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Tr=new qt,ru=new qt,gl=new qt,xl=new qt,fa=class{constructor(t=new qt,e=new qt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tr.copy(this.origin).addScaledVector(this.direction,e),Tr.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ru.copy(t).add(e).multiplyScalar(.5),gl.copy(e).sub(t).normalize(),xl.copy(this.origin).sub(ru);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gl),a=xl.dot(this.direction),l=-xl.dot(gl),c=xl.lengthSq(),h=Math.abs(1-o*o),p,f,u,d;if(h>0)if(p=o*l-a,f=o*a-l,d=r*h,p>=0)if(f>=-d)if(f<=d){let x=1/h;p*=x,f*=x,u=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f<=-d?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c):f<=d?(p=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ru).addScaledVector(gl,f),u}intersectSphere(t,e){if(t.radius<0)return null;Tr.subVectors(t.center,this.origin);let i=Tr.dot(this.direction),s=Tr.dot(Tr)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Tr)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,f=t.y-o.y,u=t.z-o.z,d=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,E=i.y-o.y,F=i.z-o.z,D=Math.abs(l),U=Math.abs(c),C=Math.abs(h),S,T,$,Y,B,N,k,b,I,X,O,z;if(D>=U&&D>=C?($=l,N=p,I=d,z=g,l>=0?(S=c,T=h,Y=f,B=u,k=x,b=m,X=E,O=F):(S=h,T=c,Y=u,B=f,k=m,b=x,X=F,O=E)):U>=C?($=c,N=f,I=x,z=E,c>=0?(S=h,T=l,Y=u,B=p,k=m,b=d,X=F,O=g):(S=l,T=h,Y=p,B=u,k=d,b=m,X=g,O=F)):($=h,N=u,I=m,z=F,h>=0?(S=l,T=c,Y=p,B=f,k=d,b=x,X=g,O=E):(S=c,T=l,Y=f,B=p,k=x,b=d,X=E,O=g)),$===0)return null;let P=S/$,V=T/$,q=1/$,mt=Y-P*N,St=B-V*N,st=k-P*I,Et=b-V*I,_t=X-P*z,Pt=O-V*z,Ft=_t*Et-Pt*st,lt=mt*Pt-St*_t,Ut=st*St-Et*mt;if(s){if(Ft<0||lt<0||Ut<0)return null}else if((Ft<0||lt<0||Ut<0)&&(Ft>0||lt>0||Ut>0))return null;let Z=Ft+lt+Ut;if(Z===0)return null;let ct=q*(Ft*N+lt*I+Ut*z);return(Z>0?ct<0:ct>0)?null:this.at(ct/Z,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hi=class extends Gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cp=new In,Mo=new fa,_l=new ar,lp=new qt,yl=new qt,vl=new qt,Ml=new qt,ou=new qt,bl=new qt,hp=new qt,Sl=new qt,Sn=class extends _i{constructor(t=new $n,e=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],p=r[l];h!==0&&(ou.fromBufferAttribute(p,t),o?bl.addScaledVector(ou,h):bl.addScaledVector(ou.sub(e),h))}e.add(bl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(r),Mo.copy(t.ray).recast(t.near),!(_l.containsPoint(Mo.origin)===!1&&(Mo.intersectSphere(_l,lp)===null||Mo.origin.distanceToSquared(lp)>(t.far-t.near)**2))&&(cp.copy(r).invert(),Mo.copy(t.ray).applyMatrix4(cp),!(i.boundingBox!==null&&Mo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Mo)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o[m.materialIndex],E=Math.max(m.start,u.start),F=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let D=E,U=F;D<U;D+=3){let C=a.getX(D),S=a.getX(D+1),T=a.getX(D+2);s=wl(this,g,t,i,c,h,p,C,S,T),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=d,g=x;m<g;m+=3){let E=a.getX(m),F=a.getX(m+1),D=a.getX(m+2);s=wl(this,o,t,i,c,h,p,E,F,D),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o[m.materialIndex],E=Math.max(m.start,u.start),F=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let D=E,U=F;D<U;D+=3){let C=D,S=D+1,T=D+2;s=wl(this,g,t,i,c,h,p,C,S,T),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=d,g=x;m<g;m+=3){let E=m,F=m+1,D=m+2;s=wl(this,o,t,i,c,h,p,E,F,D),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function rm(n,t,e,i,s,r,o,a){let l;if(t.side===Oi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===io,a),l===null)return null;Sl.copy(a),Sl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Sl);return c<e.near||c>e.far?null:{distance:c,point:Sl.clone(),object:n}}function wl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,yl),n.getVertexPosition(l,vl),n.getVertexPosition(c,Ml);let h=rm(n,t,e,i,yl,vl,Ml,hp);if(h){let p=new qt;Kr.getBarycoord(hp,yl,vl,Ml,p),s&&(h.uv=Kr.getInterpolatedAttribute(s,a,l,c,p,new Cn)),r&&(h.uv1=Kr.getInterpolatedAttribute(r,a,l,c,p,new Cn)),o&&(h.normal=Kr.getInterpolatedAttribute(o,a,l,c,p,new qt),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new qt,materialIndex:0};Kr.getNormal(yl,vl,Ml,f.normal),h.face=f,h.barycoord=p}return h}var _c=class extends Yi{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ii,h=Ii,p,f){super(null,o,a,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yc=class extends zs{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ta=new In,fp=new In,Al=[],up=new or,om=new In,ic=new Sn,sc=new ar,cr=class extends Sn{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,om)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new or),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ta),up.copy(t.boundingBox).applyMatrix4(ta),this.boundingBox.union(up)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ta),sc.copy(t.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(sc)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ic.geometry=this.geometry,ic.material=this.material,ic.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(i),t.ray.intersectsSphere(sc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ta),fp.multiplyMatrices(i,ta),ic.matrixWorld=fp,ic.raycast(t,Al);for(let o=0,a=Al.length;o<a;o++){let l=Al[o];l.instanceId=r,l.object=this,e.push(l)}Al.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _c(new Float32Array(s*this.count),s,this.count,yh,As));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bo=new ar,am=new Cn(.5,.5),Tl=new qt,Qr=class{constructor(t=new ks,e=new ks,i=new ks,s=new ks,r=new ks,o=new ks){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ws,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],u=r[7],d=r[8],x=r[9],m=r[10],g=r[11],E=r[12],F=r[13],D=r[14],U=r[15];if(s[0].setComponents(c-o,u-h,g-d,U-E).normalize(),s[1].setComponents(c+o,u+h,g+d,U+E).normalize(),s[2].setComponents(c+a,u+p,g+x,U+F).normalize(),s[3].setComponents(c-a,u-p,g-x,U-F).normalize(),i)s[4].setComponents(l,f,m,D).normalize(),s[5].setComponents(c-l,u-f,g-m,U-D).normalize();else if(s[4].setComponents(c-l,u-f,g-m,U-D).normalize(),e===ws)s[5].setComponents(c+l,u+f,g+m,U+D).normalize();else if(e===aa)s[5].setComponents(l,f,m,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bo)}intersectsSprite(t){bo.center.set(0,0,0);let e=am.distanceTo(t.center);return bo.radius=.7071067811865476+e,bo.applyMatrix4(t.matrixWorld),this.intersectsSphere(bo)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Tl.x=s.normal.x>0?t.max.x:t.min.x,Tl.y=s.normal.y>0?t.max.y:t.min.y,Tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dp=new In,Zl=class n{constructor(){this.coordinateSystem=ws,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];dp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qr),i[s].setFromProjectionMatrix(dp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ua=class extends Gs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Jl=new qt,$l=new qt,pp=new In,rc=new fa,El=new ar,au=new qt,mp=new qt,jl=class extends _i{constructor(t=new $n,e=new ua){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Jl.fromBufferAttribute(e,s-1),$l.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Jl.distanceTo($l);t.setAttribute("lineDistance",new mn(i,1))}else rn("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(s),El.radius+=r,t.ray.intersectsSphere(El)===!1)return;pp.copy(s).invert(),rc.copy(t.ray).applyMatrix4(pp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=u,m=d-1;x<m;x+=c){let g=h.getX(x),E=h.getX(x+1),F=Rl(this,t,rc,l,g,E,x);F&&e.push(F)}if(this.isLineLoop){let x=h.getX(d-1),m=h.getX(u),g=Rl(this,t,rc,l,x,m,d-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=u,m=d-1;x<m;x+=c){let g=Rl(this,t,rc,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Rl(this,t,rc,l,d-1,u,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Rl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Jl.fromBufferAttribute(a,s),$l.fromBufferAttribute(a,r),e.distanceSqToSegment(Jl,$l,au,mp)>i)return;au.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(au);if(!(c<t.near||c>t.far))return{distance:c,point:mp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var gp=new qt,xp=new qt,da=class extends jl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)gp.fromBufferAttribute(e,s),xp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+gp.distanceTo(xp);t.setAttribute("lineDistance",new mn(i,1))}else rn("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var So=class extends Gs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_p=new In,du=new fa,Cl=new ar,Il=new qt,pa=class extends _i{constructor(t=new $n,e=new So){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(s),Cl.radius+=r,t.ray.intersectsSphere(Cl)===!1)return;_p.copy(s).invert(),du.copy(t.ray).applyMatrix4(_p);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,p=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let d=f,x=u;d<x;d++){let m=c.getX(d);Il.fromBufferAttribute(p,m),yp(Il,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let d=f,x=u;d<x;d++)Il.fromBufferAttribute(p,d),yp(Il,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yp(n,t,e,i,s,r,o){let a=du.distanceSqToPoint(n);if(a<e){let l=new qt;du.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var vc=class extends Yi{constructor(t=[],e=Eo,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ma=class extends Yi{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Cr=class extends Yi{constructor(t,e,i=Hs,s,r,o,a=Ii,l=Ii,c,h=Rr,p=1){if(h!==Rr&&h!==Lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new la(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mc=class extends Cr{constructor(t,e=Hs,i=Eo,s,r,o=Ii,a=Ii,l,c=Rr){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},bc=class extends Yi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ga=class n extends $n{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],f=0,u=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new mn(c,3)),this.setAttribute("normal",new mn(h,3)),this.setAttribute("uv",new mn(p,2));function d(x,m,g,E,F,D,U,C,S,T,$){let Y=D/S,B=U/T,N=D/2,k=U/2,b=C/2,I=S+1,X=T+1,O=0,z=0,P=new qt;for(let V=0;V<X;V++){let q=V*B-k;for(let mt=0;mt<I;mt++){let St=mt*Y-N;P[x]=St*E,P[m]=q*F,P[g]=b,c.push(P.x,P.y,P.z),P[x]=0,P[m]=0,P[g]=C>0?1:-1,h.push(P.x,P.y,P.z),p.push(mt/S),p.push(1-V/T),O+=1}}for(let V=0;V<T;V++)for(let q=0;q<S;q++){let mt=f+q+I*V,St=f+q+I*(V+1),st=f+(q+1)+I*(V+1),Et=f+(q+1)+I*V;l.push(mt,St,Et),l.push(St,st,Et),z+=6}a.addGroup(u,z,$),u+=z,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var us=class n extends $n{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,p=t/a,f=e/l,u=[],d=[],x=[],m=[];for(let g=0;g<h;g++){let E=g*f-o;for(let F=0;F<c;F++){let D=F*p-r;d.push(D,-E,0),x.push(0,0,1),m.push(F/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let E=0;E<a;E++){let F=E+c*g,D=E+c*(g+1),U=E+1+c*(g+1),C=E+1+c*g;u.push(F,D,C),u.push(D,U,C)}this.setIndex(u),this.setAttribute("position",new mn(d,3)),this.setAttribute("normal",new mn(x,3)),this.setAttribute("uv",new mn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Sc=class n extends $n{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new qt,f=new qt,u=[],d=[],x=[],m=[];for(let g=0;g<=i;g++){let E=[],F=g/i,D=o+F*a,U=t*Math.cos(D),C=Math.sqrt(t*t-U*U),S=0;g===0&&o===0?S=.5/e:g===i&&l===Math.PI&&(S=-.5/e);for(let T=0;T<=e;T++){let $=T/e,Y=s+$*r;p.x=-C*Math.cos(Y),p.y=U,p.z=C*Math.sin(Y),d.push(p.x,p.y,p.z),f.copy(p).normalize(),x.push(f.x,f.y,f.z),m.push($+S,1-F),E.push(c++)}h.push(E)}for(let g=0;g<i;g++)for(let E=0;E<e;E++){let F=h[g][E+1],D=h[g][E],U=h[g+1][E],C=h[g+1][E+1];(g!==0||o>0)&&u.push(F,D,C),(g!==i-1||l<Math.PI)&&u.push(D,U,C)}this.setIndex(u),this.setAttribute("position",new mn(d,3)),this.setAttribute("normal",new mn(x,3)),this.setAttribute("uv",new mn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Co(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(vp(s))s.isRenderTargetTexture?(rn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(vp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Vi(n){let t={};for(let e=0;e<n.length;e++){let i=Co(n[e]);for(let s in i)t[s]=i[s]}return t}function vp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function cm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Rn.workingColorSpace}var u0={clone:Co,merge:Vi},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ds=class extends Gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Co(t.uniforms),this.uniformsGroups=cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new nn().setHex(s.value);break;case"v2":this.uniforms[i].value=new Cn().fromArray(s.value);break;case"v3":this.uniforms[i].value=new qt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Kn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new dn().fromArray(s.value);break;case"m4":this.uniforms[i].value=new In().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kl=class extends ds{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vs=class extends Gs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new Cn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ps=class extends Gs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new Cn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.combine=dh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ql=class extends Gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},th=class extends Gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ea(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Pl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var to=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eh=class extends to{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fu:r=t,a=2*e-i;break;case uu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:o=t,l=2*i-e;break;case uu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,u=this._weightNext,d=(i-e)/(s-e),x=d*d,m=x*d,g=-f*m+2*f*x-f*d,E=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*d+1,F=(-1-u)*m+(1.5+u)*x+.5*d,D=u*m-u*x;for(let U=0;U!==a;++U)r[U]=g*o[h+U]+E*o[c+U]+F*o[l+U]+D*o[p+U];return r}},nh=class extends to{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),p=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*h;return r}},ih=class extends to{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sh=class extends to{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let d=(i-e)/(s-e),x=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*d;return r}let f=a*2,u=t-1;for(let d=0;d!==a;++d){let x=o[c+d],m=o[l+d],g=u*f+d*2,E=p[g],F=p[g+1],D=t*f+d*2,U=h[D],C=h[D+1],S=um(i,e,E,U,s);r[d]=d0(S,x,F,C,m)}return r}};function d0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function fm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function um(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=d0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=fm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ms=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ea(e,this.TimeBufferType),this.values=ea(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ea(t.times,Array),values:ea(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Pl(t.settings)&&(i.settings={inTangents:ea(t.settings.inTangents,Array),outTangents:ea(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ac:e=this.InterpolantFactoryMethodDiscrete;break;case Wl:e=this.InterpolantFactoryMethodLinear;break;case Nl:e=this.InterpolantFactoryMethodSmooth;break;case lu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return rn("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ac;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return Nl;case this.InterpolantFactoryMethodBezier:return lu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Pl(this.settings)&&(Mp(this.settings.inTangents,t),Mp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Pl(this.settings)&&(bp(this.settings.inTangents,t),bp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fn("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(fn("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){fn("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){fn("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&k1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){fn("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Nl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*i,f=p-i,u=p+i;for(let d=0;d!==i;++d){let x=e[p+d];if(x!==e[f+d]||x!==e[u+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,f=o*i;for(let u=0;u!==i;++u)e[f+u]=e[p+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Pl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function bp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ms.prototype.ValueTypeName="";ms.prototype.TimeBufferType=Float32Array;ms.prototype.ValueBufferType=Float32Array;ms.prototype.DefaultInterpolation=Wl;var eo=class extends ms{constructor(t,e,i){super(t,e,i)}};eo.prototype.ValueTypeName="bool";eo.prototype.ValueBufferType=Array;eo.prototype.DefaultInterpolation=ac;eo.prototype.InterpolantFactoryMethodLinear=void 0;eo.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends ms{constructor(t,e,i,s){super(t,e,i,s)}};rh.prototype.ValueTypeName="color";var oh=class extends ms{constructor(t,e,i,s){super(t,e,i,s)}};oh.prototype.ValueTypeName="number";var ah=class extends to{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)sr.slerpFlat(r,0,o,c-a,o,c,l);return r}},wc=class extends ms{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ah(this.times,this.values,this.getValueSize(),t)}};wc.prototype.ValueTypeName="quaternion";wc.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends ms{constructor(t,e,i){super(t,e,i)}};no.prototype.ValueTypeName="string";no.prototype.ValueBufferType=Array;no.prototype.DefaultInterpolation=ac;no.prototype.InterpolantFactoryMethodLinear=void 0;no.prototype.InterpolantFactoryMethodSmooth=void 0;var ch=class extends ms{constructor(t,e,i,s){super(t,e,i,s)}};ch.prototype.ValueTypeName="vector";var lh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let u=c[p],d=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},p0=new lh,hh=class{constructor(t){this.manager=t!==void 0?t:p0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hh.DEFAULT_MATERIAL_NAME="__DEFAULT";var xa=class extends _i{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new nn(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ac=class extends xa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nn(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},cu=new In,Sp=new qt,wp=new qt,Tc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Cn(512,512),this.mapType=es,this.map=null,this.mapPass=null,this.matrix=new In,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new Cn(1,1),this._viewportCount=1,this._viewports=[new Kn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sp),wp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(cu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===aa||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ll=new qt,Dl=new sr,er=new qt,Ec=class extends _i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new In,this.projectionMatrix=new In,this.projectionMatrixInverse=new In,this.coordinateSystem=ws,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ll,Dl,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Dl,er.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ll,Dl,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Dl,er.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},jr=new qt,Ap=new Cn,Tp=new Cn,Fi=class extends Ec{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fc*2*Math.atan(Math.tan(zf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jr.x,jr.y).multiplyScalar(-t/jr.z),jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jr.x,jr.y).multiplyScalar(-t/jr.z)}getViewSize(t,e){return this.getViewBounds(t,Ap,Tp),e.subVectors(Tp,Ap)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zf*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pu=class extends Tc{constructor(){super(new Fi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=fc*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Rc=class extends xa{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.target=new _i,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new pu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Cc=class extends Ec{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mu=class extends Tc{constructor(){super(new Cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_a=class extends xa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.target=new _i,this.shadow=new mu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var na=-90,ia=1,ya=class extends _i{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fi(na,ia,t,e);s.layers=this.layers,this.add(s);let r=new Fi(na,ia,t,e);r.layers=this.layers,this.add(r);let o=new Fi(na,ia,t,e);o.layers=this.layers,this.add(o);let a=new Fi(na,ia,t,e);a.layers=this.layers,this.add(a);let l=new Fi(na,ia,t,e);l.layers=this.layers,this.add(l);let c=new Fi(na,ia,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ws)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,f,u),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},fh=class extends Fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wu="\\[\\]\\.:\\/",dm=new RegExp("["+Wu+"]","g"),Xu="[^"+Wu+"]",pm="[^"+Wu.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",Xu),gm=/(WCOD+)?/.source.replace("WCOD",pm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),_m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),ym=new RegExp("^"+mm+gm+xm+_m+"$"),vm=["material","materials","bones","map"],gu=class{constructor(t,e,i){let s=i||Jn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Jn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(t){let e=ym.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){rn("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){fn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){fn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){fn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;fn("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jn.Composite=gu;Jn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jn.prototype.GetterByBindingType=[Jn.prototype._getValue_direct,Jn.prototype._getValue_array,Jn.prototype._getValue_arrayElement,Jn.prototype._getValue_toArray];Jn.prototype.SetterByBindingTypeAndVersioning=[[Jn.prototype._setValue_direct,Jn.prototype._setValue_direct_setNeedsUpdate,Jn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jn.prototype._setValue_array,Jn.prototype._setValue_array_setNeedsUpdate,Jn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jn.prototype._setValue_arrayElement,Jn.prototype._setValue_arrayElement_setNeedsUpdate,Jn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jn.prototype._setValue_fromArray,Jn.prototype._setValue_fromArray_setNeedsUpdate,Jn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);var ju=class ju{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};ju.prototype.isMatrix2=!0;var xu=ju;function qu(n,t,e,i){let s=Mm(i);switch(e){case Uu:return n*t;case yh:return n*t/s.components*s.byteLength;case vh:return n*t/s.components*s.byteLength;case so:return n*t*2/s.components*s.byteLength;case Mh:return n*t*2/s.components*s.byteLength;case Fu:return n*t*3/s.components*s.byteLength;case Xs:return n*t*4/s.components*s.byteLength;case bh:return n*t*4/s.components*s.byteLength;case Pc:case Lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Dc:case Nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wh:case Th:return Math.max(n,16)*Math.max(t,8)/4;case Sh:case Ah:return Math.max(n,8)*Math.max(t,8)/2;case Eh:case Rh:case Ih:case Ph:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ch:case Uc:case Lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Uh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Bh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case kh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case zh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Wh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Xh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case qh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Yh:case Zh:case Jh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $h:case jh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fc:case Kh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(n){switch(n){case es:case Pu:return{byteLength:1,components:1};case wa:case Lu:case Ws:return{byteLength:2,components:1};case xh:case _h:return{byteLength:2,components:4};case Hs:case gh:case As:return{byteLength:4,components:1};case Du:case Nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?rn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function F0(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Sm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,h);else{p.sort((u,d)=>u.start-d.start);let f=0;for(let u=1;u<p.length;u++){let d=p[f],x=p[u];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++f,p[f]=x)}p.length=f+1;for(let u=0,d=p.length;u<d;u++){let x=p[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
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
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Om=`#ifdef USE_IRIDESCENCE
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
#endif`,Bm=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,Mg=`uniform sampler2D dfgLUT;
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
}`,bg=`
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c2=`float getShadowMask() {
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
}`,l2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h2=`#ifdef USE_SKINNING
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
#endif`,f2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u2=`#ifdef USE_SKINNING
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
#endif`,d2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x2=`#ifdef USE_TRANSMISSION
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
#endif`,_2=`#ifdef USE_TRANSMISSION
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
#endif`,y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w2=`uniform sampler2D t2D;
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
}`,A2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T2=`uniform float backgroundBlurriness;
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
}`,E2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C2=`#include <common>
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
}`,I2=`#if DEPTH_PACKING == 3200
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
}`,P2=`#define DISTANCE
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
}`,L2=`#define DISTANCE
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
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U2=`uniform float scale;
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
}`,F2=`uniform vec3 diffuse;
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
}`,O2=`#include <common>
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
}`,B2=`uniform vec3 diffuse;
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
}`,k2=`#define LAMBERT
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
}`,z2=`#define LAMBERT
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
}`,G2=`#define MATCAP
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
}`,V2=`#define MATCAP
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
}`,H2=`#define NORMAL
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
}`,W2=`#define NORMAL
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
}`,X2=`#define PHONG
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
}`,q2=`#define PHONG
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
}`,Y2=`#define STANDARD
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
}`,Z2=`#define STANDARD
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
}`,J2=`#define TOON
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
}`,$2=`#define TOON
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
}`,j2=`uniform float size;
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
}`,K2=`uniform vec3 diffuse;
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
}`,Q2=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,ex=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,_n={alphahash_fragment:wm,alphahash_pars_fragment:Am,alphamap_fragment:Tm,alphamap_pars_fragment:Em,alphatest_fragment:Rm,alphatest_pars_fragment:Cm,aomap_fragment:Im,aomap_pars_fragment:Pm,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Nm,beginnormal_vertex:Um,bsdfs:Fm,iridescence_fragment:Om,bumpmap_pars_fragment:Bm,clipping_planes_fragment:km,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Vm,color_fragment:Hm,color_pars_fragment:Wm,color_pars_vertex:Xm,color_vertex:qm,common:Ym,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Jm,displacementmap_vertex:$m,emissivemap_fragment:jm,emissivemap_pars_fragment:Km,colorspace_fragment:Qm,colorspace_pars_fragment:tg,envmap_fragment:eg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:ag,fog_fragment:cg,fog_pars_fragment:lg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:fg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:xg,lights_phong_fragment:_g,lights_phong_pars_fragment:yg,lights_physical_fragment:vg,lights_physical_pars_fragment:Mg,lights_fragment_begin:bg,lights_fragment_maps:Sg,lights_fragment_end:wg,lightprobes_pars_fragment:Ag,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Cg,map_fragment:Ig,map_pars_fragment:Pg,map_particle_fragment:Lg,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:Bg,morphtarget_pars_vertex:kg,morphtarget_vertex:zg,normal_fragment_begin:Gg,normal_fragment_maps:Vg,normal_pars_fragment:Hg,normal_pars_vertex:Wg,normal_vertex:Xg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:$g,opaque_fragment:jg,packing:Kg,premultiplied_alpha_fragment:Qg,project_vertex:t2,dithering_fragment:e2,dithering_pars_fragment:n2,roughnessmap_fragment:i2,roughnessmap_pars_fragment:s2,shadowmap_pars_fragment:r2,shadowmap_pars_vertex:o2,shadowmap_vertex:a2,shadowmask_pars_fragment:c2,skinbase_vertex:l2,skinning_pars_vertex:h2,skinning_vertex:f2,skinnormal_vertex:u2,specularmap_fragment:d2,specularmap_pars_fragment:p2,tonemapping_fragment:m2,tonemapping_pars_fragment:g2,transmission_fragment:x2,transmission_pars_fragment:_2,uv_pars_fragment:y2,uv_pars_vertex:v2,uv_vertex:M2,worldpos_vertex:b2,background_vert:S2,background_frag:w2,backgroundCube_vert:A2,backgroundCube_frag:T2,cube_vert:E2,cube_frag:R2,depth_vert:C2,depth_frag:I2,distance_vert:P2,distance_frag:L2,equirect_vert:D2,equirect_frag:N2,linedashed_vert:U2,linedashed_frag:F2,meshbasic_vert:O2,meshbasic_frag:B2,meshlambert_vert:k2,meshlambert_frag:z2,meshmatcap_vert:G2,meshmatcap_frag:V2,meshnormal_vert:H2,meshnormal_frag:W2,meshphong_vert:X2,meshphong_frag:q2,meshphysical_vert:Y2,meshphysical_frag:Z2,meshtoon_vert:J2,meshtoon_frag:$2,points_vert:j2,points_frag:K2,shadow_vert:Q2,shadow_frag:tx,sprite_vert:ex,sprite_frag:nx},Ve={common:{diffuse:{value:new nn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dn},alphaMap:{value:null},alphaMapTransform:{value:new dn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dn}},envmap:{envMap:{value:null},envMapRotation:{value:new dn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dn},normalScale:{value:new Cn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new nn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dn},alphaTest:{value:0},uvTransform:{value:new dn}},sprite:{diffuse:{value:new nn(16777215)},opacity:{value:1},center:{value:new Cn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dn},alphaMap:{value:null},alphaMapTransform:{value:new dn},alphaTest:{value:0}}},fr={basic:{uniforms:Vi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:_n.meshbasic_vert,fragmentShader:_n.meshbasic_frag},lambert:{uniforms:Vi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new nn(0)},envMapIntensity:{value:1}}]),vertexShader:_n.meshlambert_vert,fragmentShader:_n.meshlambert_frag},phong:{uniforms:Vi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new nn(0)},specular:{value:new nn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_n.meshphong_vert,fragmentShader:_n.meshphong_frag},standard:{uniforms:Vi([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new nn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_n.meshphysical_vert,fragmentShader:_n.meshphysical_frag},toon:{uniforms:Vi([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new nn(0)}}]),vertexShader:_n.meshtoon_vert,fragmentShader:_n.meshtoon_frag},matcap:{uniforms:Vi([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:_n.meshmatcap_vert,fragmentShader:_n.meshmatcap_frag},points:{uniforms:Vi([Ve.points,Ve.fog]),vertexShader:_n.points_vert,fragmentShader:_n.points_frag},dashed:{uniforms:Vi([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_n.linedashed_vert,fragmentShader:_n.linedashed_frag},depth:{uniforms:Vi([Ve.common,Ve.displacementmap]),vertexShader:_n.depth_vert,fragmentShader:_n.depth_frag},normal:{uniforms:Vi([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:_n.meshnormal_vert,fragmentShader:_n.meshnormal_frag},sprite:{uniforms:Vi([Ve.sprite,Ve.fog]),vertexShader:_n.sprite_vert,fragmentShader:_n.sprite_frag},background:{uniforms:{uvTransform:{value:new dn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_n.background_vert,fragmentShader:_n.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dn}},vertexShader:_n.backgroundCube_vert,fragmentShader:_n.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_n.cube_vert,fragmentShader:_n.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_n.equirect_vert,fragmentShader:_n.equirect_frag},distance:{uniforms:Vi([Ve.common,Ve.displacementmap,{referencePosition:{value:new qt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_n.distance_vert,fragmentShader:_n.distance_frag},shadow:{uniforms:Vi([Ve.lights,Ve.fog,{color:{value:new nn(0)},opacity:{value:1}}]),vertexShader:_n.shadow_vert,fragmentShader:_n.shadow_frag}};fr.physical={uniforms:Vi([fr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dn},clearcoatNormalScale:{value:new Cn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dn},sheen:{value:0},sheenColor:{value:new nn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dn},transmissionSamplerSize:{value:new Cn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dn},attenuationDistance:{value:0},attenuationColor:{value:new nn(0)},specularColor:{value:new nn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dn},anisotropyVector:{value:new Cn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dn}}]),vertexShader:_n.meshphysical_vert,fragmentShader:_n.meshphysical_frag};var Qh={r:0,b:0,g:0},ix=new In,O0=new dn;O0.set(-1,0,0,0,1,0,0,0,1);function sx(n,t,e,i,s,r){let o=new nn(0),a=s===!0?0:1,l,c,h=null,p=0,f=null;function u(E){let F=E.isScene===!0?E.background:null;if(F&&F.isTexture){let D=E.backgroundBlurriness>0;F=t.get(F,D)}return F}function d(E){let F=!1,D=u(E);D===null?m(o,a):D&&D.isColor&&(m(D,1),F=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?e.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||F)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(E,F){let D=u(F);D&&D.isCubeTexture?(c===void 0&&(c=new Sn(new ga(1,1,1),new ds({name:"BackgroundCubeMaterial",uniforms:Co(fr.backgroundCube.uniforms),vertexShader:fr.backgroundCube.vertexShader,fragmentShader:fr.backgroundCube.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(U,C,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=D,c.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(F.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(O0),c.material.toneMapped=Rn.getTransfer(D.colorSpace)!==Bn,(h!==D||p!==D.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=D,p=D.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new Sn(new us(2,2),new ds({name:"BackgroundMaterial",uniforms:Co(fr.background.uniforms),vertexShader:fr.background.vertexShader,fragmentShader:fr.background.fragmentShader,side:io,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,l.material.toneMapped=Rn.getTransfer(D.colorSpace)!==Bn,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(h!==D||p!==D.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=D,p=D.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,F){E.getRGB(Qh,Hu(n)),e.buffers.color.setClear(Qh.r,Qh.g,Qh.b,F,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,F=1){o.set(E),a=F,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,m(o,a)},render:d,addToRenderList:x,dispose:g}}function rx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(B,N,k,b,I){let X=!1,O=p(B,b,k,N);r!==O&&(r=O,c(r.object)),X=u(B,b,k,I),X&&d(B,b,k,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,D(B,N,k,b),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function p(B,N,k,b){let I=b.wireframe===!0,X=i[N.id];X===void 0&&(X={},i[N.id]=X);let O=B.isInstancedMesh===!0?B.id:0,z=X[O];z===void 0&&(z={},X[O]=z);let P=z[k.id];P===void 0&&(P={},z[k.id]=P);let V=P[I];return V===void 0&&(V=f(l()),P[I]=V),V}function f(B){let N=[],k=[],b=[];for(let I=0;I<e;I++)N[I]=0,k[I]=0,b[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:b,object:B,attributes:{},index:null}}function u(B,N,k,b){let I=r.attributes,X=N.attributes,O=0,z=k.getAttributes();for(let P in z)if(z[P].location>=0){let q=I[P],mt=X[P];if(mt===void 0&&(P==="instanceMatrix"&&B.instanceMatrix&&(mt=B.instanceMatrix),P==="instanceColor"&&B.instanceColor&&(mt=B.instanceColor)),q===void 0||q.attribute!==mt||mt&&q.data!==mt.data)return!0;O++}return r.attributesNum!==O||r.index!==b}function d(B,N,k,b){let I={},X=N.attributes,O=0,z=k.getAttributes();for(let P in z)if(z[P].location>=0){let q=X[P];q===void 0&&(P==="instanceMatrix"&&B.instanceMatrix&&(q=B.instanceMatrix),P==="instanceColor"&&B.instanceColor&&(q=B.instanceColor));let mt={};mt.attribute=q,q&&q.data&&(mt.data=q.data),I[P]=mt,O++}r.attributes=I,r.attributesNum=O,r.index=b}function x(){let B=r.newAttributes;for(let N=0,k=B.length;N<k;N++)B[N]=0}function m(B){g(B,0)}function g(B,N){let k=r.newAttributes,b=r.enabledAttributes,I=r.attributeDivisors;k[B]=1,b[B]===0&&(n.enableVertexAttribArray(B),b[B]=1),I[B]!==N&&(n.vertexAttribDivisor(B,N),I[B]=N)}function E(){let B=r.newAttributes,N=r.enabledAttributes;for(let k=0,b=N.length;k<b;k++)N[k]!==B[k]&&(n.disableVertexAttribArray(k),N[k]=0)}function F(B,N,k,b,I,X,O){O===!0?n.vertexAttribIPointer(B,N,k,I,X):n.vertexAttribPointer(B,N,k,b,I,X)}function D(B,N,k,b){x();let I=b.attributes,X=k.getAttributes(),O=N.defaultAttributeValues;for(let z in X){let P=X[z];if(P.location>=0){let V=I[z];if(V===void 0&&(z==="instanceMatrix"&&B.instanceMatrix&&(V=B.instanceMatrix),z==="instanceColor"&&B.instanceColor&&(V=B.instanceColor)),V!==void 0){let q=V.normalized,mt=V.itemSize,St=t.get(V);if(St===void 0)continue;let st=St.buffer,Et=St.type,_t=St.bytesPerElement,Pt=Et===n.INT||Et===n.UNSIGNED_INT||V.gpuType===gh;if(V.isInterleavedBufferAttribute){let Ft=V.data,lt=Ft.isInterleavedBuffer===!0?Ft.stride:Ft.itemSize,Ut=V.offset;if(Ft.isInstancedInterleavedBuffer||Ft.isInstancedBufferAttribute){for(let Z=0;Z<P.locationSize;Z++)g(P.location+Z,Ft.meshPerAttribute);B.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let Z=0;Z<P.locationSize;Z++)m(P.location+Z);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Z=0;Z<P.locationSize;Z++)F(P.location+Z,mt/P.locationSize,Et,q,lt*_t,(Ut+mt/P.locationSize*Z)*_t,Pt)}else{if(V.isInstancedBufferAttribute){for(let Ft=0;Ft<P.locationSize;Ft++)g(P.location+Ft,V.meshPerAttribute);B.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Ft=0;Ft<P.locationSize;Ft++)m(P.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Ft=0;Ft<P.locationSize;Ft++)F(P.location+Ft,mt/P.locationSize,Et,q,mt*_t,mt/P.locationSize*Ft*_t,Pt)}}else if(O!==void 0){let q=O[z];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(P.location,q);break;case 3:n.vertexAttrib3fv(P.location,q);break;case 4:n.vertexAttrib4fv(P.location,q);break;default:n.vertexAttrib1fv(P.location,q)}}}}E()}function U(){$();for(let B in i){let N=i[B];for(let k in N){let b=N[k];for(let I in b){let X=b[I];for(let O in X)h(X[O].object),delete X[O];delete b[I]}}delete i[B]}}function C(B){if(i[B.id]===void 0)return;let N=i[B.id];for(let k in N){let b=N[k];for(let I in b){let X=b[I];for(let O in X)h(X[O].object),delete X[O];delete b[I]}}delete i[B.id]}function S(B){for(let N in i){let k=i[N];for(let b in k){let I=k[b];if(I[B.id]===void 0)continue;let X=I[B.id];for(let O in X)h(X[O].object),delete X[O];delete I[B.id]}}}function T(B){for(let N in i){let k=i[N],b=B.isInstancedMesh===!0?B.id:0,I=k[b];if(I!==void 0){for(let X in I){let O=I[X];for(let z in O)h(O[z].object),delete O[z];delete I[X]}delete k[b],Object.keys(k).length===0&&delete i[N]}}}function $(){Y(),o=!0,r!==s&&(r=s,c(r.object))}function Y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:$,resetDefaultState:Y,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfObject:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function ox(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ax(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Xs&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===Ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==es&&S!==As&&!T&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(rn("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&rn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&rn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),F=n.getParameter(n.MAX_VARYING_VECTORS),D=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:E,maxVaryings:F,maxFragmentUniforms:D,maxSamples:U,samples:C}}function cx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ks,a=new dn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||i!==0||s;return s=f,i=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,u){let d=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,g=n.get(p);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let E=r?0:i,F=E*4,D=g.clippingState||null;l.value=D,D=h(d,f,F,u);for(let U=0;U!==F;++U)D[U]=e[U];g.clippingState=D,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,f,u,d){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,d!==!0||m===null){let g=u+x*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<g)&&(m=new Float32Array(g));for(let F=0,D=u;F!==x;++F,D+=4)o.copy(p[F]).applyMatrix4(E,a),o.normal.toArray(m,D),m[D+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Gc=class extends fs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new vc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ga(5,5,5),r=new ds({name:"CubemapFromEquirect",uniforms:Co(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Oi,blending:Ao});r.uniforms.tEquirect.value=e;let o=new Sn(s,r),a=e.minFilter;return e.minFilter===Pr&&(e.minFilter=qi),new ya(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},m0=256,lx=3,hx=20,B0=256,k0=16,fx=3,ux=new qt,dx=new nn,ef=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ya(1,10,null),this._boxMesh=new Sn(new ga(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=ux}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(dx));let m=new ya(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(m0,h0(t))}_fromTexture(t,e){t.mapping===Eo||t.mapping===ba?this._setSize(t.image.length===0?m0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=g0(t,!1,!1),i=Math.log2(t)-lx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=g0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Eo||t.mapping===ba?(this._cubemapMaterial===null&&(this._cubemapMaterial=_0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=x0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=px(),this._integrationMaterial=mx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/k0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-fx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(B0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function g0(n,t,e){return new Gc(n,{minFilter:Pr,generateMipmaps:t,type:Ws,colorSpace:cc,depthBuffer:e})}function Vc(n,t,e){return new ds({name:n,uniforms:t,vertexShader:_n.cube_vert,fragmentShader:e,side:Oi,blending:Ao,depthTest:!1,depthWrite:!1})}function px(){return Vc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${B0}u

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
	`)}function mx(){return Vc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:k0}},`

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
	`)}function gx(){return Vc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hx}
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
	`)}function x0(){return Vc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _0(){return Vc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Sa||u===ph)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new Gc(d.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,d=u===Sa||u===ph,x=u===Eo||u===ba;if(d||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new ef(n)),m=d?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let E=f.image;return d&&E&&E.height>0||x&&E&&l(E)?(i===null&&(i=new ef(n)),m=d?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===Sa?f.mapping=Eo:u===ph&&(f.mapping=ba),f}function l(f){let u=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&u++;return u===d}function c(f){let u=f.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function _x(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&oc("WebGLRenderer: "+i+" extension not supported."),s}}}function yx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function p(d){let x=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let E=x!==null?x.array.length:m.array.length/3-1,F=m.count>=65535?xc:gc,D=new F(Math.ceil(E/3)*6,1),U=D.array;if(x!==null){let S=x.array;g=x.version;for(let T=0,$=0;T<E;T+=3){let Y=S[T+0],B=S[T+1],N=S[T+2];U[$++]=Y,U[$++]=B,U[$++]=B,U[$++]=N,U[$++]=N,U[$++]=Y}}else{g=m.version;for(let S=0,T=0;S<E;S+=3){let $=S+0,Y=S+1,B=S+2;U[T++]=$,U[T++]=Y,U[T++]=Y,U[T++]=B,U[T++]=B,U[T++]=$}}D.version=g;let C=r.get(d);C&&t.remove(C),r.set(d,D)}function f(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&p(d)}else p(d);return r.get(d)}function u(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function vx(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*o),e.update(f,i,1)}function c(p,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,p*o,u),e.update(f,i,u))}function h(p,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Mx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:fn("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function bx(n,t,e){let i=new WeakMap,s=new Kn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==p){let $=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",$)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],F=0;u===!0&&(F=1),d===!0&&(F=2),x===!0&&(F=3);let D=a.attributes.position.count*F,U=1;D>t.maxTextureSize&&(U=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);let C=new Float32Array(D*U*4*p),S=new uc(C,D,U,p);S.type=As,S.needsUpdate=!0;let T=F*4;for(let Y=0;Y<p;Y++){let B=m[Y],N=g[Y],k=E[Y],b=D*U*4*Y;for(let I=0;I<B.count;I++){let X=I*T;u===!0&&(s.fromBufferAttribute(B,I),C[b+X+0]=s.x,C[b+X+1]=s.y,C[b+X+2]=s.z,C[b+X+3]=0),d===!0&&(s.fromBufferAttribute(N,I),C[b+X+4]=s.x,C[b+X+5]=s.y,C[b+X+6]=s.z,C[b+X+7]=0),x===!0&&(s.fromBufferAttribute(k,I),C[b+X+8]=s.x,C[b+X+9]=s.y,C[b+X+10]=s.z,C[b+X+11]=k.itemSize===4?s.w:1)}}f={count:p,texture:S,size:new Cn(D,U)},i.set(a,f),a.addEventListener("dispose",$)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let d=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Sx(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var wx={[Su]:"LINEAR_TONE_MAPPING",[wu]:"REINHARD_TONE_MAPPING",[Au]:"CINEON_TONE_MAPPING",[Tu]:"ACES_FILMIC_TONE_MAPPING",[Ru]:"AGX_TONE_MAPPING",[Cu]:"NEUTRAL_TONE_MAPPING",[Eu]:"CUSTOM_TONE_MAPPING"};function Ax(n,t,e,i,s,r){let o=new fs(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new $n;h.setAttribute("position",new mn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mn([0,2,0,0,2,0],2));let p=new Kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Sn(h,p),u=new Cc(-1,1,1,-1,0,1),d=null,x=null,m=!1,g,E=null,F=[],D=!1;this.setSize=function(U,C){o.setSize(U,C),a!==null&&a.setSize(U,C),l!==null&&l.setSize(U,C);for(let S=0;S<F.length;S++){let T=F[S];T.setSize&&T.setSize(U,C)}},this.setEffects=function(U){F=U,D=F.length>0&&F[0].isRenderPass===!0;let C=o.width,S=o.height;F.length>0&&a===null&&(a=new fs(C,S,{type:Ws,depthBuffer:!1,stencilBuffer:!1}),l=new fs(C,S,{type:Ws,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&F.some($=>$.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Cr(C,S),r===!0&&(c.format=Lr,c.type=Ro)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let $=0;$<F.length;$++){let Y=F[$];Y.setSize&&Y.setSize(C,S),T&&Y.needsDepthTexture===!0&&Y.setDepthTexture&&Y.setDepthTexture(c)}},this.begin=function(U,C){if(m||U.toneMapping===lr&&F.length===0)return!1;if(E=C,C!==null){let S=C.width,T=C.height;(o.width!==S||o.height!==T)&&this.setSize(S,T)}return D===!1&&U.setRenderTarget(o),g=U.toneMapping,U.toneMapping=lr,!0},this.hasRenderPass=function(){return D},this.end=function(U,C){U.toneMapping=g,m=!0;let S=o,T=a;for(let $=0;$<F.length;$++){let Y=F[$];Y.enabled!==!1&&(Y.render(U,T,S,C),Y.needsSwap!==!1&&(S=T,T=T===a?l:a))}if(d!==U.outputColorSpace||x!==U.toneMapping){d=U.outputColorSpace,x=U.toneMapping,p.defines={},Rn.getTransfer(d)===Bn&&(p.defines.SRGB_TRANSFER="");let $=wx[x];$&&(p.defines[$]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=S.texture,U.setRenderTarget(E),U.render(f,u),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var z0=new Yi,G0=new Cr(1,1),V0=new Mc(1),H0=new uc,W0=new Yl,X0=new vc,y0=[],v0=[],M0=new Float32Array(16),b0=new Float32Array(9),S0=new Float32Array(4);function Ta(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=y0[s];if(r===void 0&&(r=new Float32Array(s),y0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Si(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function wi(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function sf(n,t){let e=v0[t];e===void 0&&(e=new Int32Array(t),v0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Tx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Si(e,t))return;n.uniform2fv(this.addr,t),wi(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Si(e,t))return;n.uniform3fv(this.addr,t),wi(e,t)}}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Si(e,t))return;n.uniform4fv(this.addr,t),wi(e,t)}}function Ix(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Si(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),wi(e,t)}else{if(Si(e,i))return;S0.set(i),n.uniformMatrix2fv(this.addr,!1,S0),wi(e,i)}}function Px(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Si(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),wi(e,t)}else{if(Si(e,i))return;b0.set(i),n.uniformMatrix3fv(this.addr,!1,b0),wi(e,i)}}function Lx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Si(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),wi(e,t)}else{if(Si(e,i))return;M0.set(i),n.uniformMatrix4fv(this.addr,!1,M0),wi(e,i)}}function Dx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Si(e,t))return;n.uniform2iv(this.addr,t),wi(e,t)}}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Si(e,t))return;n.uniform3iv(this.addr,t),wi(e,t)}}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Si(e,t))return;n.uniform4iv(this.addr,t),wi(e,t)}}function Ox(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Si(e,t))return;n.uniform2uiv(this.addr,t),wi(e,t)}}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Si(e,t))return;n.uniform3uiv(this.addr,t),wi(e,t)}}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Si(e,t))return;n.uniform4uiv(this.addr,t),wi(e,t)}}function rf(n){return n.version===0&&(n.compareFunction=ku,n.needsUpdate=!0),n}function Gx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=rf(G0):r=z0,e.setTexture2D(t||r,s)}function Vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||W0,s)}function Hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=rf(V0):r=X0,e.setTextureCube(t||r,s)}function Wx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||H0,s)}function Xx(n){switch(n){case 5126:return Tx;case 35664:return Ex;case 35665:return Rx;case 35666:return Cx;case 35674:return Ix;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return kx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}}function qx(n,t){n.uniform1fv(this.addr,t)}function Yx(n,t){let e=Ta(t,this.size,2);n.uniform2fv(this.addr,e)}function Zx(n,t){let e=Ta(t,this.size,3);n.uniform3fv(this.addr,e)}function Jx(n,t){let e=Ta(t,this.size,4);n.uniform4fv(this.addr,e)}function $x(n,t){let e=Ta(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function jx(n,t){let e=Ta(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Kx(n,t){let e=Ta(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Qx(n,t){n.uniform1iv(this.addr,t)}function t_(n,t){n.uniform2iv(this.addr,t)}function e_(n,t){n.uniform3iv(this.addr,t)}function n_(n,t){n.uniform4iv(this.addr,t)}function i_(n,t){n.uniform1uiv(this.addr,t)}function s_(n,t){n.uniform2uiv(this.addr,t)}function r_(n,t){n.uniform3uiv(this.addr,t)}function o_(n,t){n.uniform4uiv(this.addr,t)}function a_(n,t,e){let i=this.cache,s=t.length,r=sf(e,s);Si(i,r)||(n.uniform1iv(this.addr,r),wi(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=rf(G0):o=z0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function c_(n,t,e){let i=this.cache,s=t.length,r=sf(e,s);Si(i,r)||(n.uniform1iv(this.addr,r),wi(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||W0,r[o])}function l_(n,t,e){let i=this.cache,s=t.length,r=sf(e,s);Si(i,r)||(n.uniform1iv(this.addr,r),wi(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=rf(V0):o=X0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function h_(n,t,e){let i=this.cache,s=t.length,r=sf(e,s);Si(i,r)||(n.uniform1iv(this.addr,r),wi(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||H0,r[o])}function f_(n){switch(n){case 5126:return qx;case 35664:return Yx;case 35665:return Zx;case 35666:return Jx;case 35674:return $x;case 35675:return jx;case 35676:return Kx;case 5124:case 35670:return Qx;case 35667:case 35671:return t_;case 35668:case 35672:return e_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return h_}}var td=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xx(e.type)}},ed=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f_(e.type)}},nd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ku=/(\w+)(\])?(\[|\.)?/g;function w0(n,t){n.seq.push(t),n.map[t.id]=t}function u_(n,t,e){let i=n.name,s=i.length;for(Ku.lastIndex=0;;){let r=Ku.exec(i),o=Ku.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){w0(e,c===void 0?new td(a,n,t):new ed(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new nd(a),w0(e,p)),e=p}}}var Aa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);u_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function A0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var d_=37297,p_=0;function m_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var T0=new dn;function g_(n){Rn._getMatrix(T0,Rn.workingColorSpace,n);let t=`mat3( ${T0.elements.map(e=>e.toFixed(4))} )`;switch(Rn.getTransfer(n)){case lc:return[t,"LinearTransferOETF"];case Bn:return[t,"sRGBTransferOETF"];default:return rn("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function E0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+m_(n.getShaderSource(t),a)}else return r}function x_(n,t){let e=g_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var __={[Su]:"Linear",[wu]:"Reinhard",[Au]:"Cineon",[Tu]:"ACESFilmic",[Ru]:"AgX",[Cu]:"Neutral",[Eu]:"Custom"};function y_(n,t){let e=__[t];return e===void 0?(rn("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tf=new qt;function v_(){Rn.getLuminanceCoefficients(tf);let n=tf.x.toFixed(4),t=tf.y.toFixed(4),e=tf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zc).join(`
`)}function b_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function S_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function zc(n){return n!==""}function R0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function C0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(n){return n.replace(w_,A_)}function A_(n,t){let e=_n[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return id(e)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function I0(n){return n.replace(T_,E_)}function E_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function P0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var R_={[wo]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function C_(n){return R_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var I_={[ba]:"ENVMAP_MODE_REFRACTION"};function P_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":I_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var L_={[dh]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[Jp]:"ENVMAP_BLENDING_ADD"};function D_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":L_[n.combine]||"ENVMAP_BLENDING_NONE"}function N_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=C_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=P_(e),p=D_(e),f=M_(e),u=b_(r),d=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(zc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(zc).join(`
`),m.length>0&&(m+=`
`)):(x=[P0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zc).join(`
`),m=[P0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==lr?"#define TONE_MAPPING":"",e.toneMapping!==lr?_n.tonemapping_pars_fragment:"",e.toneMapping!==lr?y_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_n.colorspace_pars_fragment,x_("linearToOutputTexel",e.outputColorSpace),v_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zc).join(`
`)),o=id(o),o=R0(o,e),o=C0(o,e),a=id(a),a=R0(a,e),a=C0(a,e),o=I0(o),a=I0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=g+x+o,F=g+m+a,D=A0(s,s.VERTEX_SHADER,E),U=A0(s,s.FRAGMENT_SHADER,F);s.attachShader(d,D),s.attachShader(d,U),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function C(Y){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(D)||"",k=s.getShaderInfoLog(U)||"",b=B.trim(),I=N.trim(),X=k.trim(),O=!0,z=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,D,U);else{let P=E0(s,D,"vertex"),V=E0(s,U,"fragment");fn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+Y.name+`
Material Type: `+Y.type+`

Program Info Log: `+b+`
`+P+`
`+V)}else b!==""?rn("WebGLProgram: Program Info Log:",b):(I===""||X==="")&&(z=!1);z&&(Y.diagnostics={runnable:O,programLog:b,vertexShader:{log:I,prefix:x},fragmentShader:{log:X,prefix:m}})}s.deleteShader(D),s.deleteShader(U),S=new Aa(s,d),T=S_(s,d)}let S;this.getUniforms=function(){return S===void 0&&C(this),S};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let $=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=s.getProgramParameter(d,d_)),$},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=D,this.fragmentShader=U,this}var U_=0,sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new rd(t),e.set(t,i)),i}},rd=class{constructor(t){this.id=U_++,this.code=t,this.usedTimes=0}};function F_(n){return n===so||n===Uc||n===Fc}function O_(n,t,e,i,s,r){let o=new dc,a=new sd,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(S){return l.add(S),S===0?"uv":`uv${S}`}function d(S,T,$,Y,B,N){let k=Y.fog,b=B.geometry,I=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?Y.environment:null,X=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,O=t.get(S.envMap||I,X),z=f[S.type],P=i.precision;S.precision!==null&&(P=i.getMaxPrecision(S.precision),P!==S.precision&&rn("WebGLProgram.getParameters:",S.precision,"not supported, using",P,"instead."));let V=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,q=V!==void 0?V.length:0,mt=0;b.morphAttributes.position!==void 0&&(mt=1),b.morphAttributes.normal!==void 0&&(mt=2),b.morphAttributes.color!==void 0&&(mt=3);let St,st,Et,_t;if(z){let ke=fr[z];St=ke.vertexShader,st=ke.fragmentShader}else{St=S.vertexShader,st=S.fragmentShader;let ke=a.getVertexShaderStage(S),En=a.getFragmentShaderStage(S);a.update(S,ke,En),Et=ke.id,_t=En.id}let Pt=n.getRenderTarget(),Ft=n.state.buffers.depth.getReversed(),lt=B.isInstancedMesh===!0,Ut=B.isBatchedMesh===!0,Z=!!S.map,ct=!!S.matcap,Dt=!!O,it=Dt&&O.isPMREMTexture===!0,zt=!!S.aoMap,Gt=!!S.lightMap,Yt=!!S.bumpMap&&S.wireframe===!1,Ht=!!S.normalMap,Ot=!!S.displacementMap,Zt=!!S.emissiveMap,$t=!!S.metalnessMap,kt=!!S.roughnessMap,Ct=S.anisotropy>0,H=S.clearcoat>0,Wt=S.diffuseRoughness>0,ie=S.dispersion>0,me=S.retroreflectivity>0,se=S.iridescence>0,Ae=S.sheen>0,_e=S.transmission>0,ge=Ct&&!!S.anisotropyMap,J=H&&!!S.clearcoatMap,L=H&&!!S.clearcoatNormalMap,Lt=H&&!!S.clearcoatRoughnessMap,fe=Wt&&!!S.diffuseRoughnessMap,te=se&&!!S.iridescenceMap,ye=se&&!!S.iridescenceThicknessMap,Me=Ae&&!!S.sheenColorMap,ae=Ae&&!!S.sheenRoughnessMap,ce=!!S.specularMap,Ee=!!S.specularColorMap,ft=!!S.specularIntensityMap,ue=_e&&!!S.transmissionMap,re=_e&&!!S.thicknessMap,Ne=!!S.gradientMap,Te=!!S.alphaMap,Ce=S.alphaTest>0,Qe=!!S.alphaHash,yn=!!S.extensions,ve=lr;S.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(ve=n.toneMapping);let Ue=it?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,pn={shaderID:z,shaderType:S.type,shaderName:S.name,vertexShader:St,fragmentShader:st,defines:S.defines,customVertexShaderID:Et,customFragmentShaderID:_t,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:P,batching:Ut,batchingColor:Ut&&B._colorsTexture!==null,instancing:lt,instancingColor:lt&&B.instanceColor!==null,instancingMorph:lt&&B.morphTexture!==null,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Rn.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Z,matcap:ct,envMap:Dt,envMapMode:Dt&&O.mapping,envMapPMREM:it,envMapMaxLod:it?Ue.length-1:null,envMapSize:it?Ue[0].width:null,aoMap:zt,lightMap:Gt,bumpMap:Yt,normalMap:Ht,displacementMap:Ot,emissiveMap:Zt,normalMapObjectSpace:Ht&&S.normalMapType===Kp,normalMapTangentSpace:Ht&&S.normalMapType===Oc,packedNormalMap:Ht&&S.normalMapType===Oc&&F_(S.normalMap.format),metalnessMap:$t,roughnessMap:kt,anisotropy:Ct,anisotropyMap:ge,clearcoat:H,clearcoatMap:J,clearcoatNormalMap:L,clearcoatRoughnessMap:Lt,diffuseRoughness:Wt,diffuseRoughnessMap:fe,dispersion:ie,retroreflection:me,iridescence:se,iridescenceMap:te,iridescenceThicknessMap:ye,sheen:Ae,sheenColorMap:Me,sheenRoughnessMap:ae,specularMap:ce,specularColorMap:Ee,specularIntensityMap:ft,transmission:_e,transmissionMap:ue,thicknessMap:re,gradientMap:Ne,opaque:S.transparent===!1&&S.blending===Ma&&S.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ce,alphaHash:Qe,combine:S.combine,mapUv:Z&&u(S.map.channel),aoMapUv:zt&&u(S.aoMap.channel),lightMapUv:Gt&&u(S.lightMap.channel),bumpMapUv:Yt&&u(S.bumpMap.channel),normalMapUv:Ht&&u(S.normalMap.channel),displacementMapUv:Ot&&u(S.displacementMap.channel),emissiveMapUv:Zt&&u(S.emissiveMap.channel),metalnessMapUv:$t&&u(S.metalnessMap.channel),roughnessMapUv:kt&&u(S.roughnessMap.channel),anisotropyMapUv:ge&&u(S.anisotropyMap.channel),clearcoatMapUv:J&&u(S.clearcoatMap.channel),clearcoatNormalMapUv:L&&u(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&u(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&u(S.diffuseRoughnessMap.channel),iridescenceMapUv:te&&u(S.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&u(S.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&u(S.sheenColorMap.channel),sheenRoughnessMapUv:ae&&u(S.sheenRoughnessMap.channel),specularMapUv:ce&&u(S.specularMap.channel),specularColorMapUv:Ee&&u(S.specularColorMap.channel),specularIntensityMapUv:ft&&u(S.specularIntensityMap.channel),transmissionMapUv:ue&&u(S.transmissionMap.channel),thicknessMapUv:re&&u(S.thicknessMap.channel),alphaMapUv:Te&&u(S.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(Ht||Ct),vertexNormals:!!b.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!b.attributes.uv&&(Z||Te),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||b.attributes.normal===void 0&&Ht===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ft,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:mt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&$.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:Z&&S.map.isVideoTexture===!0&&Rn.getTransfer(S.map.colorSpace)===Bn,decodeVideoTextureEmissive:Zt&&S.emissiveMap.isVideoTexture===!0&&Rn.getTransfer(S.emissiveMap.colorSpace)===Bn,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Zi,flipSided:S.side===Oi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:yn&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yn&&S.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return pn.vertexUv1s=l.has(1),pn.vertexUv2s=l.has(2),pn.vertexUv3s=l.has(3),l.clear(),pn}function x(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let $ in S.defines)T.push($),T.push(S.defines[$]);return S.isRawShaderMaterial===!1&&(m(T,S),g(T,S),T.push(n.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function m(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapPMREM),S.push(T.envMapMaxLod),S.push(T.envMapSize),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.diffuseRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.numSunLights),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numSunLightShadows),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.numLightProbeGrids),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function g(S,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),S.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),S.push(o.mask)}function E(S){let T=f[S.type],$;if(T){let Y=fr[T];$=u0.clone(Y.uniforms)}else $=S.uniforms;return $}function F(S,T){let $=h.get(T);return $!==void 0?++$.usedTimes:($=new N_(n,T,S,s),c.push($),h.set(T,$)),$}function D(S){if(--S.usedTimes===0){let T=c.indexOf(S);c[T]=c[c.length-1],c.pop(),h.delete(S.cacheKey),S.destroy()}}function U(S){a.remove(S)}function C(){a.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:E,acquireProgram:F,releaseProgram:D,releaseShaderCache:U,programs:c,dispose:C}}function B_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function k_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function L0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function D0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,d,x,m,g){let E=n[t];return E===void 0?(E={id:f.id,object:f,geometry:u,material:d,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},n[t]=E):(E.id=f.id,E.object=f,E.geometry=u,E.material=d,E.materialVariant=o(f),E.groupOrder=x,E.renderOrder=f.renderOrder,E.z=m,E.group=g),t++,E}function l(f,u,d,x,m,g,E){E.reversedDepth===!0&&(m=-m);let F=a(f,u,d,x,m,g);d.transmission>0?i.push(F):d.transparent===!0?s.push(F):e.push(F)}function c(f,u,d,x,m,g){let E=a(f,u,d,x,m,g);d.transmission>0?i.unshift(E):d.transparent===!0?s.unshift(E):e.unshift(E)}function h(f,u){e.length>1&&e.sort(f||k_),i.length>1&&i.sort(u||L0),s.length>1&&s.sort(u||L0)}function p(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function z_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new D0,n.set(i,[o])):s>=r.length?(o=new D0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function G_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new qt,color:new nn};break;case"SpotLight":e={position:new qt,direction:new qt,color:new nn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new qt,color:new nn,distance:0,decay:0};break;case"HemisphereLight":e={direction:new qt,skyColor:new nn,groundColor:new nn};break;case"RectAreaLight":e={color:new nn,position:new qt,halfWidth:new qt,halfHeight:new qt};break}return n[t.id]=e,e}}}function V_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Cn};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Cn};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Cn,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var H_=0;function W_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function X_(n){let t=new G_,e=V_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new qt);let s=new qt,r=new In,o=new In;function a(c){let h=0,p=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let u=0,d=0,x=0,m=0,g=0,E=0,F=0,D=0,U=0,C=0,S=0,T=0,$=0,Y=0;c.sort(W_);for(let N=0,k=c.length;N<k;N++){let b=c[N],I=b.color,X=b.intensity,O=b.distance,z=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===so?z=b.shadow.map.texture:z=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=I.r*X,p+=I.g*X,f+=I.b*X;else if(b.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(b.sh.coefficients[P],X);Y++}else if(b.isSunLight){let P=t.get(b);if(P.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let V=b.shadow,q=e.get(b);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[d]=q,i.sunShadowMap[d]=z;let mt=V.getViewportCount();for(let St=0;St<mt;St++)i.sunShadowMatrix[x+St]=V.getMatrix(St),i.sunShadowCascade[x+St]=V._cascadeData[St];x+=mt,d++}i.sun[u]=P,u++}else if(b.isDirectionalLight){let P=t.get(b);if(P.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let V=b.shadow,q=e.get(b);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=b.shadow.matrix,U++}i.directional[m]=P,m++}else if(b.isSpotLight){let P=t.get(b);P.position.setFromMatrixPosition(b.matrixWorld),P.color.copy(I).multiplyScalar(X),P.distance=O,P.coneCos=Math.cos(b.angle),P.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),P.decay=b.decay,i.spot[E]=P;let V=b.shadow;if(b.map&&(i.spotLightMap[T]=b.map,T++,V.updateMatrices(b),b.castShadow&&$++),i.spotLightMatrix[E]=V.matrix,b.castShadow){let q=e.get(b);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,i.spotShadow[E]=q,i.spotShadowMap[E]=z,S++}E++}else if(b.isRectAreaLight){let P=t.get(b);P.color.copy(I).multiplyScalar(X),P.halfWidth.set(b.width*.5,0,0),P.halfHeight.set(0,b.height*.5,0),i.rectArea[F]=P,F++}else if(b.isPointLight){let P=t.get(b);if(P.color.copy(b.color).multiplyScalar(b.intensity),P.distance=b.distance,P.decay=b.decay,b.castShadow){let V=b.shadow,q=e.get(b);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=b.shadow.matrix,C++}i.point[g]=P,g++}else if(b.isHemisphereLight){let P=t.get(b);P.skyColor.copy(b.color).multiplyScalar(X),P.groundColor.copy(b.groundColor).multiplyScalar(X),i.hemi[D]=P,D++}}F>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;let B=i.hash;(B.sunLength!==u||B.directionalLength!==m||B.pointLength!==g||B.spotLength!==E||B.rectAreaLength!==F||B.hemiLength!==D||B.numSunShadows!==d||B.numDirectionalShadows!==U||B.numPointShadows!==C||B.numSpotShadows!==S||B.numSpotMaps!==T||B.numLightProbes!==Y)&&(i.sun.length=u,i.directional.length=m,i.spot.length=E,i.rectArea.length=F,i.point.length=g,i.hemi.length=D,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=U,i.directionalShadowMap.length=U,i.directionalShadowMatrix.length=U,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+T-$,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=$,i.numLightProbes=Y,B.sunLength=u,B.directionalLength=m,B.pointLength=g,B.spotLength=E,B.rectAreaLength=F,B.hemiLength=D,B.numSunShadows=d,B.numDirectionalShadows=U,B.numPointShadows=C,B.numSpotShadows=S,B.numSpotMaps=T,B.numLightProbes=Y,i.version=H_++)}function l(c,h){let p=0,f=0,u=0,d=0,x=0,m=0,g=h.matrixWorldInverse;for(let E=0,F=c.length;E<F;E++){let D=c[E];if(D.isSunLight){let U=i.sun[p];U.direction.setFromMatrixPosition(D.matrixWorld),U.direction.transformDirection(g),p++}else if(D.isDirectionalLight){let U=i.directional[f];U.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(g),f++}else if(D.isSpotLight){let U=i.spot[d];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(g),U.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(g),d++}else if(D.isRectAreaLight){let U=i.rectArea[x];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(g),o.identity(),r.copy(D.matrixWorld),r.premultiply(g),o.extractRotation(r),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),U.halfWidth.applyMatrix4(o),U.halfHeight.applyMatrix4(o),x++}else if(D.isPointLight){let U=i.point[u];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(g),u++}else if(D.isHemisphereLight){let U=i.hemi[m];U.direction.setFromMatrixPosition(D.matrixWorld),U.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function N0(n){let t=new X_(n),e=[],i=[],s=[];function r(p){h.camera=p,e.length=0,i.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){i.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function q_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new N0(n),t.set(s,[a])):r>=o.length?(a=new N0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
}`,J_=[new qt(1,0,0),new qt(-1,0,0),new qt(0,1,0),new qt(0,-1,0),new qt(0,0,1),new qt(0,0,-1)],$_=[new qt(0,-1,0),new qt(0,-1,0),new qt(0,0,1),new qt(0,0,-1),new qt(0,-1,0),new qt(0,-1,0)],U0=new In,kc=new qt,Qu=new qt;function j_(n,t,e){let i=new Qr,s=new Cn,r=new Cn,o=new Kn,a=new Ql,l=new th,c={},h=e.maxTextureSize,p={[io]:Oi,[Oi]:io,[Zi]:Zi},f=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Cn},radius:{value:4}},vertexShader:Y_,fragmentShader:Z_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let d=new $n;d.setAttribute("position",new zs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Sn(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let g=this.type;this.render=function(C,S,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===Cp&&(rn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wo);let $=n.getRenderTarget(),Y=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ao),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=g!==this.type;k&&S.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(I=>I.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,I=C.length;b<I;b++){let X=C[b],O=X.shadow;if(O===void 0){rn("WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let z=O.getFrameExtents();s.multiply(z),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,O.mapSize.y=r.y));let P=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=P,O.map===null||k===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===va){if(X.isPointLight){rn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new fs(s.x,s.y,{format:so,type:Ws,minFilter:qi,magFilter:qi,generateMipmaps:!1}),O.map.texture.name=X.name+".shadowMap",O.map.depthTexture=new Cr(s.x,s.y,As),O.map.depthTexture.name=X.name+".shadowMapDepth",O.map.depthTexture.format=Rr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ii,O.map.depthTexture.magFilter=Ii}else X.isPointLight?(O.map=new Gc(s.x),O.map.depthTexture=new Mc(s.x,Hs)):(O.map=new fs(s.x,s.y),O.map.depthTexture=new Cr(s.x,s.y,Hs)),O.map.depthTexture.name=X.name+".shadowMap",O.map.depthTexture.format=Rr,this.type===wo?(O.map.depthTexture.compareFunction=P?Bu:Ou,O.map.depthTexture.minFilter=qi,O.map.depthTexture.magFilter=qi):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ii,O.map.depthTexture.magFilter=Ii);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let V=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();X.isPointLight!==!0&&O.updateMatrices(X,T);let q=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:T.layers;for(let mt=0;mt<V;mt++){let St=O.getCamera(mt);if(X.isPointLight){let st=O.camera,Et=O.matrix,_t=X.distance||st.far;_t!==st.far&&(st.far=_t,st.updateProjectionMatrix()),kc.setFromMatrixPosition(X.matrixWorld),st.position.copy(kc),Qu.copy(st.position),Qu.add(J_[mt]),st.up.copy($_[mt]),st.lookAt(Qu),st.updateMatrixWorld(),Et.makeTranslation(-kc.x,-kc.y,-kc.z),U0.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),O._frustum.setFromProjectionMatrix(U0,st.coordinateSystem,st.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,mt),n.clear();else{mt===0&&(n.setRenderTarget(O.map),n.clear());let st=O.getViewport(mt);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),N.viewport(o)}i=O.getFrustum(mt),D(S,T,St,X,q,this.type)}O.isPointLightShadow!==!0&&this.type===va&&E(O,T),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget($,Y,B)};function E(C,S){let T=t.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null?C.mapPass=new fs(s.x,s.y,{format:so,type:Ws}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(S,null,T,f,x,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(S,null,T,u,x,null)}function F(C,S,T,$){let Y=null,B=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(B!==void 0)Y=B;else if(Y=T.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let N=Y.uuid,k=S.uuid,b=c[N];b===void 0&&(b={},c[N]=b);let I=b[k];I===void 0&&(I=Y.clone(),b[k]=I,S.addEventListener("dispose",U)),Y=I}if(Y.visible=S.visible,Y.wireframe=S.wireframe,$===va?Y.side=S.shadowSide!==null?S.shadowSide:S.side:Y.side=S.shadowSide!==null?S.shadowSide:p[S.side],Y.alphaMap=S.alphaMap,Y.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,Y.map=S.map,Y.clipShadows=S.clipShadows,Y.clippingPlanes=S.clippingPlanes,Y.clipIntersection=S.clipIntersection,Y.displacementMap=S.displacementMap,Y.displacementScale=S.displacementScale,Y.displacementBias=S.displacementBias,Y.wireframeLinewidth=S.wireframeLinewidth,Y.linewidth=S.linewidth,T.isPointLight===!0&&Y.isMeshDistanceMaterial===!0){let N=n.properties.get(Y);N.light=T}return Y}function D(C,S,T,$,Y,B){if(C.visible===!1)return;if(C.layers.test(Y)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&B===va)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let b=t.update(C),I=C.material;if(Array.isArray(I)){let X=b.groups;for(let O=0,z=X.length;O<z;O++){let P=X[O],V=I[P.materialIndex];if(V&&V.visible){let q=F(C,V,$,B);C.onBeforeShadow(n,C,S,T,b,q,P),n.renderBufferDirect(T,null,b,q,C,P),C.onAfterShadow(n,C,S,T,b,q,P)}}}else if(I.visible){let X=F(C,I,$,B);C.onBeforeShadow(n,C,S,T,b,X,null),n.renderBufferDirect(T,null,b,X,C,null),C.onAfterShadow(n,C,S,T,b,X,null)}}let k=C.children;for(let b=0,I=k.length;b<I;b++)D(k[b],S,T,$,Y,B)}function U(C){C.target.removeEventListener("dispose",U);for(let T in c){let $=c[T],Y=C.target.uuid;Y in $&&($[Y].dispose(),delete $[Y])}}}function K_(n,t){function e(){let ft=!1,ue=new Kn,re=null,Ne=new Kn(0,0,0,0);return{setMask:function(Te){re!==Te&&!ft&&(n.colorMask(Te,Te,Te,Te),re=Te)},setLocked:function(Te){ft=Te},setClear:function(Te,Ce,Qe,yn,ve){ve===!0&&(Te*=yn,Ce*=yn,Qe*=yn),ue.set(Te,Ce,Qe,yn),Ne.equals(ue)===!1&&(n.clearColor(Te,Ce,Qe,yn),Ne.copy(ue))},reset:function(){ft=!1,re=null,Ne.set(-1,0,0,0)}}}function i(){let ft=!1,ue=!1,re=null,Ne=null,Te=null;return{setReversed:function(Ce){if(ue!==Ce){let Qe=t.get("EXT_clip_control");Ce?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),ue=Ce;let yn=Te;Te=null,this.setClear(yn)}},getReversed:function(){return ue},setTest:function(Ce){Ce?Ft(n.DEPTH_TEST):lt(n.DEPTH_TEST)},setMask:function(Ce){re!==Ce&&!ft&&(n.depthMask(Ce),re=Ce)},setFunc:function(Ce){if(ue&&(Ce=l0[Ce]),Ne!==Ce){switch(Ce){case Fl:n.depthFunc(n.NEVER);break;case Ol:n.depthFunc(n.ALWAYS);break;case Bl:n.depthFunc(n.LESS);break;case ra:n.depthFunc(n.LEQUAL);break;case kl:n.depthFunc(n.EQUAL);break;case zl:n.depthFunc(n.GEQUAL);break;case Gl:n.depthFunc(n.GREATER);break;case Vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=Ce}},setLocked:function(Ce){ft=Ce},setClear:function(Ce){Te!==Ce&&(Te=Ce,ue&&(Ce=1-Ce),n.clearDepth(Ce))},reset:function(){ft=!1,re=null,Ne=null,Te=null,ue=!1}}}function s(){let ft=!1,ue=null,re=null,Ne=null,Te=null,Ce=null,Qe=null,yn=null,ve=null;return{setTest:function(Ue){ft||(Ue?Ft(n.STENCIL_TEST):lt(n.STENCIL_TEST))},setMask:function(Ue){ue!==Ue&&!ft&&(n.stencilMask(Ue),ue=Ue)},setFunc:function(Ue,pn,ke){(re!==Ue||Ne!==pn||Te!==ke)&&(n.stencilFunc(Ue,pn,ke),re=Ue,Ne=pn,Te=ke)},setOp:function(Ue,pn,ke){(Ce!==Ue||Qe!==pn||yn!==ke)&&(n.stencilOp(Ue,pn,ke),Ce=Ue,Qe=pn,yn=ke)},setLocked:function(Ue){ft=Ue},setClear:function(Ue){ve!==Ue&&(n.clearStencil(Ue),ve=Ue)},reset:function(){ft=!1,ue=null,re=null,Ne=null,Te=null,Ce=null,Qe=null,yn=null,ve=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},p={},f={},u=new WeakMap,d=[],x=null,m=!1,g=null,E=null,F=null,D=null,U=null,C=null,S=null,T=new nn(0,0,0),$=0,Y=!1,B=null,N=null,k=null,b=null,I=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,z=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(P)[1]),O=z>=1):P.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),O=z>=2);let V=null,q={},mt=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),st=new Kn().fromArray(mt),Et=new Kn().fromArray(St);function _t(ft,ue,re,Ne){let Te=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(ft,Ce),n.texParameteri(ft,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ft,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<re;Qe++)ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(ue+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Ce}let Pt={};Pt[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ft(n.DEPTH_TEST),o.setFunc(ra),Yt(!1),Ht(_u),Ft(n.CULL_FACE),zt(Ao);function Ft(ft){h[ft]!==!0&&(n.enable(ft),h[ft]=!0)}function lt(ft){h[ft]!==!1&&(n.disable(ft),h[ft]=!1)}function Ut(ft,ue){return f[ft]!==ue?(n.bindFramebuffer(ft,ue),f[ft]=ue,ft===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ue),ft===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function Z(ft,ue){let re=d,Ne=!1;if(ft){re=u.get(ue),re===void 0&&(re=[],u.set(ue,re));let Te=ft.textures;if(re.length!==Te.length||re[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,Qe=Te.length;Ce<Qe;Ce++)re[Ce]=n.COLOR_ATTACHMENT0+Ce;re.length=Te.length,Ne=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(re)}function ct(ft){return x!==ft?(n.useProgram(ft),x=ft,!0):!1}let Dt={[To]:n.FUNC_ADD,[Pp]:n.FUNC_SUBTRACT,[Lp]:n.FUNC_REVERSE_SUBTRACT};Dt[Dp]=n.MIN,Dt[Np]=n.MAX;let it={[Up]:n.ZERO,[Fp]:n.ONE,[Op]:n.SRC_COLOR,[Mu]:n.SRC_ALPHA,[Hp]:n.SRC_ALPHA_SATURATE,[Gp]:n.DST_COLOR,[kp]:n.DST_ALPHA,[Bp]:n.ONE_MINUS_SRC_COLOR,[bu]:n.ONE_MINUS_SRC_ALPHA,[Vp]:n.ONE_MINUS_DST_COLOR,[zp]:n.ONE_MINUS_DST_ALPHA,[Wp]:n.CONSTANT_COLOR,[Xp]:n.ONE_MINUS_CONSTANT_COLOR,[qp]:n.CONSTANT_ALPHA,[Yp]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(ft,ue,re,Ne,Te,Ce,Qe,yn,ve,Ue){if(ft===Ao){m===!0&&(lt(n.BLEND),m=!1);return}if(m===!1&&(Ft(n.BLEND),m=!0),ft!==Ip){if(ft!==g||Ue!==Y){if((E!==To||U!==To)&&(n.blendEquation(n.FUNC_ADD),E=To,U=To),Ue)switch(ft){case Ma:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ir:n.blendFunc(n.ONE,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:fn("WebGLState: Invalid blending: ",ft);break}else switch(ft){case Ma:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yu:fn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vu:fn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fn("WebGLState: Invalid blending: ",ft);break}F=null,D=null,C=null,S=null,T.set(0,0,0),$=0,g=ft,Y=Ue}return}Te=Te||ue,Ce=Ce||re,Qe=Qe||Ne,(ue!==E||Te!==U)&&(n.blendEquationSeparate(Dt[ue],Dt[Te]),E=ue,U=Te),(re!==F||Ne!==D||Ce!==C||Qe!==S)&&(n.blendFuncSeparate(it[re],it[Ne],it[Ce],it[Qe]),F=re,D=Ne,C=Ce,S=Qe),(yn.equals(T)===!1||ve!==$)&&(n.blendColor(yn.r,yn.g,yn.b,ve),T.copy(yn),$=ve),g=ft,Y=!1}function Gt(ft,ue){ft.side===Zi?lt(n.CULL_FACE):Ft(n.CULL_FACE);let re=ft.side===Oi;ue&&(re=!re),Yt(re),ft.blending===Ma&&ft.transparent===!1?zt(Ao):zt(ft.blending,ft.blendEquation,ft.blendSrc,ft.blendDst,ft.blendEquationAlpha,ft.blendSrcAlpha,ft.blendDstAlpha,ft.blendColor,ft.blendAlpha,ft.premultipliedAlpha),o.setFunc(ft.depthFunc),o.setTest(ft.depthTest),o.setMask(ft.depthWrite),r.setMask(ft.colorWrite);let Ne=ft.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(ft.stencilWriteMask),a.setFunc(ft.stencilFunc,ft.stencilRef,ft.stencilFuncMask),a.setOp(ft.stencilFail,ft.stencilZFail,ft.stencilZPass)),Zt(ft.polygonOffset,ft.polygonOffsetFactor,ft.polygonOffsetUnits),ft.alphaToCoverage===!0?Ft(n.SAMPLE_ALPHA_TO_COVERAGE):lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(ft){B!==ft&&(ft?n.frontFace(n.CW):n.frontFace(n.CCW),B=ft)}function Ht(ft){ft!==Ep?(Ft(n.CULL_FACE),ft!==N&&(ft===_u?n.cullFace(n.BACK):ft===Rp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):lt(n.CULL_FACE),N=ft}function Ot(ft){ft!==k&&(O&&n.lineWidth(ft),k=ft)}function Zt(ft,ue,re){ft?(Ft(n.POLYGON_OFFSET_FILL),(b!==ue||I!==re)&&(b=ue,I=re,o.getReversed()&&(ue=-ue,re=-re),n.polygonOffset(ue,re))):lt(n.POLYGON_OFFSET_FILL)}function $t(ft){ft?Ft(n.SCISSOR_TEST):lt(n.SCISSOR_TEST)}function kt(ft){ft===void 0&&(ft=n.TEXTURE0+X-1),V!==ft&&(n.activeTexture(ft),V=ft)}function Ct(ft,ue,re){re===void 0&&(V===null?re=n.TEXTURE0+X-1:re=V);let Ne=q[re];Ne===void 0&&(Ne={type:void 0,texture:void 0},q[re]=Ne),(Ne.type!==ft||Ne.texture!==ue)&&(V!==re&&(n.activeTexture(re),V=re),n.bindTexture(ft,ue||Pt[ft]),Ne.type=ft,Ne.texture=ue)}function H(){let ft=q[V];ft!==void 0&&ft.type!==void 0&&(n.bindTexture(ft.type,null),ft.type=void 0,ft.texture=void 0)}function Wt(){try{n.compressedTexImage2D(...arguments)}catch(ft){fn("WebGLState:",ft)}}function ie(){try{n.compressedTexImage3D(...arguments)}catch(ft){fn("WebGLState:",ft)}}function me(){try{n.texSubImage2D(...arguments)}catch(ft){fn("WebGLState:",ft)}}function se(){try{n.texSubImage3D(...arguments)}catch(ft){fn("WebGLState:",ft)}}function Ae(){try{n.compressedTexSubImage2D(...arguments)}catch(ft){fn("WebGLState:",ft)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(ft){fn("WebGLState:",ft)}}function ge(){try{n.texStorage2D(...arguments)}catch(ft){fn("WebGLState:",ft)}}function J(){try{n.texStorage3D(...arguments)}catch(ft){fn("WebGLState:",ft)}}function L(){try{n.texImage2D(...arguments)}catch(ft){fn("WebGLState:",ft)}}function Lt(){try{n.texImage3D(...arguments)}catch(ft){fn("WebGLState:",ft)}}function fe(ft){return p[ft]!==void 0?p[ft]:n.getParameter(ft)}function te(ft,ue){p[ft]!==ue&&(n.pixelStorei(ft,ue),p[ft]=ue)}function ye(ft){st.equals(ft)===!1&&(n.scissor(ft.x,ft.y,ft.z,ft.w),st.copy(ft))}function Me(ft){Et.equals(ft)===!1&&(n.viewport(ft.x,ft.y,ft.z,ft.w),Et.copy(ft))}function ae(ft,ue){let re=c.get(ue);re===void 0&&(re=new WeakMap,c.set(ue,re));let Ne=re.get(ft);Ne===void 0&&(Ne=n.getUniformBlockIndex(ue,ft.name),n.uniformBlockBinding(ue,Ne,Ne),re.set(ft,Ne))}function ce(ft,ue,re){let Te=c.get(ue).get(ft);l[Te]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,re),l[Te]=re)}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},V=null,q={},f={},l={},u=new WeakMap,d=[],x=null,m=!1,g=null,E=null,F=null,D=null,U=null,C=null,S=null,T=new nn(0,0,0),$=0,Y=!1,B=null,N=null,k=null,b=null,I=null,st.set(0,0,n.canvas.width,n.canvas.height),Et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ft,disable:lt,bindFramebuffer:Ut,drawBuffers:Z,useProgram:ct,setBlending:zt,setMaterial:Gt,setFlipSided:Yt,setCullFace:Ht,setLineWidth:Ot,setPolygonOffset:Zt,setScissorTest:$t,activeTexture:kt,bindTexture:Ct,unbindTexture:H,compressedTexImage2D:Wt,compressedTexImage3D:ie,texImage2D:L,texImage3D:Lt,pixelStorei:te,getParameter:fe,updateUBOMapping:ae,uniformBlockBinding:ce,texStorage2D:ge,texStorage3D:J,texSubImage2D:me,texSubImage3D:se,compressedTexSubImage2D:Ae,compressedTexSubImage3D:_e,scissor:ye,viewport:Me,reset:Ee}}function Q_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Cn,h=new WeakMap,p=new Set,f,u=new WeakMap,d=new Set,x=new FinalizationRegistry(J=>d.delete(J)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(J,L){return m?new OffscreenCanvas(J,L):hc("canvas")}function E(J,L,Lt){let fe=1,te=ge(J);if((te.width>Lt||te.height>Lt)&&(fe=Lt/Math.max(te.width,te.height)),fe<1)if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap||typeof VideoFrame<"u"&&J instanceof VideoFrame){let ye=Math.floor(fe*te.width),Me=Math.floor(fe*te.height);f===void 0&&(f=g(ye,Me));let ae=L?g(ye,Me):f;return ae.width=ye,ae.height=Me,ae.getContext("2d").drawImage(J,0,0,ye,Me),rn("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ye+"x"+Me+")."),ae}else return"data"in J&&rn("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),J;return J}function F(J){return J.generateMipmaps}function D(J){n.generateMipmap(J)}function U(J){return J.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:J.isWebGL3DRenderTarget?n.TEXTURE_3D:J.isWebGLArrayRenderTarget||J.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(J,L,Lt,fe,te,ye=!1){if(J!==null){if(n[J]!==void 0)return n[J];rn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+J+"'")}let Me;fe&&(Me=t.get("EXT_texture_norm16"),Me||rn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=L;if(L===n.RED&&(Lt===n.FLOAT&&(ae=n.R32F),Lt===n.HALF_FLOAT&&(ae=n.R16F),Lt===n.UNSIGNED_BYTE&&(ae=n.R8),Lt===n.UNSIGNED_SHORT&&Me&&(ae=Me.R16_EXT),Lt===n.SHORT&&Me&&(ae=Me.R16_SNORM_EXT)),L===n.RED_INTEGER&&(Lt===n.UNSIGNED_BYTE&&(ae=n.R8UI),Lt===n.UNSIGNED_SHORT&&(ae=n.R16UI),Lt===n.UNSIGNED_INT&&(ae=n.R32UI),Lt===n.BYTE&&(ae=n.R8I),Lt===n.SHORT&&(ae=n.R16I),Lt===n.INT&&(ae=n.R32I)),L===n.RG&&(Lt===n.FLOAT&&(ae=n.RG32F),Lt===n.HALF_FLOAT&&(ae=n.RG16F),Lt===n.UNSIGNED_BYTE&&(ae=n.RG8),Lt===n.UNSIGNED_SHORT&&Me&&(ae=Me.RG16_EXT),Lt===n.SHORT&&Me&&(ae=Me.RG16_SNORM_EXT)),L===n.RG_INTEGER&&(Lt===n.UNSIGNED_BYTE&&(ae=n.RG8UI),Lt===n.UNSIGNED_SHORT&&(ae=n.RG16UI),Lt===n.UNSIGNED_INT&&(ae=n.RG32UI),Lt===n.BYTE&&(ae=n.RG8I),Lt===n.SHORT&&(ae=n.RG16I),Lt===n.INT&&(ae=n.RG32I)),L===n.RGB_INTEGER&&(Lt===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),Lt===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),Lt===n.UNSIGNED_INT&&(ae=n.RGB32UI),Lt===n.BYTE&&(ae=n.RGB8I),Lt===n.SHORT&&(ae=n.RGB16I),Lt===n.INT&&(ae=n.RGB32I)),L===n.RGBA_INTEGER&&(Lt===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),Lt===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),Lt===n.UNSIGNED_INT&&(ae=n.RGBA32UI),Lt===n.BYTE&&(ae=n.RGBA8I),Lt===n.SHORT&&(ae=n.RGBA16I),Lt===n.INT&&(ae=n.RGBA32I)),L===n.RGB&&(Lt===n.UNSIGNED_SHORT&&Me&&(ae=Me.RGB16_EXT),Lt===n.SHORT&&Me&&(ae=Me.RGB16_SNORM_EXT),Lt===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),Lt===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),L===n.RGBA){let ce=ye?lc:Rn.getTransfer(te);Lt===n.FLOAT&&(ae=n.RGBA32F),Lt===n.HALF_FLOAT&&(ae=n.RGBA16F),Lt===n.UNSIGNED_BYTE&&(ae=ce===Bn?n.SRGB8_ALPHA8:n.RGBA8),Lt===n.UNSIGNED_SHORT&&Me&&(ae=Me.RGBA16_EXT),Lt===n.SHORT&&Me&&(ae=Me.RGBA16_SNORM_EXT),Lt===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),Lt===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ae}function S(J,L){let Lt;return J?L===null||L===Hs||L===Ro?Lt=n.DEPTH24_STENCIL8:L===As?Lt=n.DEPTH32F_STENCIL8:L===wa&&(Lt=n.DEPTH24_STENCIL8,rn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Hs||L===Ro?Lt=n.DEPTH_COMPONENT24:L===As?Lt=n.DEPTH_COMPONENT32F:L===wa&&(Lt=n.DEPTH_COMPONENT16),Lt}function T(J,L){return F(J)===!0||J.isFramebufferTexture&&J.minFilter!==Ii&&J.minFilter!==qi?Math.log2(Math.max(L.width,L.height))+1:J.mipmaps.length>0?J.mipmaps.length:J.isCompressedTexture&&Array.isArray(J.image)?L.mipmaps.length:1}function $(J){let L=new WeakRef(J);i.get(J).__ref=L,d.add(L),x.register(J,L,L)}function Y(J){let L=i.get(J).__ref;L!==void 0&&(d.delete(L),x.unregister(L))}function B(J){k(J.target)}function N(J){b(J.target)}function k(J){J.removeEventListener("dispose",B),Y(J),X(J),J.isVideoTexture&&h.delete(J),J.isHTMLTexture&&p.delete(J)}function b(J){J.removeEventListener("dispose",N),Y(J),z(J)}function I(){for(let J of d){let L=J.deref();L!==void 0&&(L.isRenderTarget===!0?b(L):k(L))}d.clear(),p.clear()}function X(J){let L=i.get(J);if(L.__webglInit===void 0)return;let Lt=J.source,fe=u.get(Lt);if(fe){let te=fe[L.__cacheKey];te.usedTimes--,te.usedTimes===0&&O(J),Object.keys(fe).length===0&&u.delete(Lt)}i.remove(J)}function O(J){let L=i.get(J);n.deleteTexture(L.__webglTexture);let Lt=J.source,fe=u.get(Lt);delete fe[L.__cacheKey],o.memory.textures--}function z(J){let L=i.get(J);L.__depthDisposeCallback&&L.__depthDisposeCallback();let Lt=J.depthTexture;if(Lt&&Lt.renderTarget===J&&k(Lt),J.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(L.__webglFramebuffer[te]))for(let ye=0;ye<L.__webglFramebuffer[te].length;ye++)n.deleteFramebuffer(L.__webglFramebuffer[te][ye]);else n.deleteFramebuffer(L.__webglFramebuffer[te]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[te])}else{if(Array.isArray(L.__webglFramebuffer))for(let te=0;te<L.__webglFramebuffer.length;te++)n.deleteFramebuffer(L.__webglFramebuffer[te]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let te=0;te<L.__webglColorRenderbuffer.length;te++)L.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[te]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let fe=J.textures;for(let te=0,ye=fe.length;te<ye;te++){let Me=i.get(fe[te]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),o.memory.textures--),i.remove(fe[te])}i.remove(J)}let P=0;function V(){P=0}function q(){return P}function mt(J){P=J}function St(){let J=P;return J>=s.maxTextures&&rn("WebGLTextures: Trying to use "+(J+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,J}function st(J){let L=[];return L.push(J.wrapS),L.push(J.wrapT),L.push(J.wrapR||0),L.push(J.magFilter),L.push(J.minFilter),L.push(J.anisotropy),L.push(J.internalFormat),L.push(J.format),L.push(J.type),L.push(J.generateMipmaps),L.push(J.mipmapsAutoUpdate),L.push(J.premultiplyAlpha),L.push(J.flipY),L.push(J.unpackAlignment),L.push(J.colorSpace),L.join()}function Et(J,L){let Lt=i.get(J);if(J.isVideoTexture&&Ae(J),J.isRenderTargetTexture===!1&&J.isExternalTexture!==!0&&J.version>0&&Lt.__version!==J.version){let fe=J.image;if(fe===null)rn("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)rn("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(Lt,J,L);return}}else J.isExternalTexture&&(Lt.__webglTexture=J.sourceTexture?J.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Lt.__webglTexture,n.TEXTURE0+L)}function _t(J,L){let Lt=i.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&Lt.__version!==J.version){Gt(Lt,J,L);return}else J.isExternalTexture&&(Lt.__webglTexture=J.sourceTexture?J.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Lt.__webglTexture,n.TEXTURE0+L)}function Pt(J,L){let Lt=i.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&Lt.__version!==J.version){Gt(Lt,J,L);return}e.bindTexture(n.TEXTURE_3D,Lt.__webglTexture,n.TEXTURE0+L)}function Ft(J,L){let Lt=i.get(J);if(J.version>0&&Lt.__version!==J.version){Yt(Lt,J,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Lt.__webglTexture,n.TEXTURE0+L)}let lt={[oa]:n.REPEAT,[nr]:n.CLAMP_TO_EDGE,[Hl]:n.MIRRORED_REPEAT},Ut={[Ii]:n.NEAREST,[$p]:n.NEAREST_MIPMAP_NEAREST,[Ic]:n.NEAREST_MIPMAP_LINEAR,[qi]:n.LINEAR,[mh]:n.LINEAR_MIPMAP_NEAREST,[Pr]:n.LINEAR_MIPMAP_LINEAR},Z={[t0]:n.NEVER,[ku]:n.ALWAYS,[e0]:n.LESS,[Ou]:n.LEQUAL,[n0]:n.EQUAL,[Bu]:n.GEQUAL,[i0]:n.GREATER,[s0]:n.NOTEQUAL};function ct(J,L){if(L.type===As&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===qi||L.magFilter===mh||L.magFilter===Ic||L.magFilter===Pr||L.minFilter===qi||L.minFilter===mh||L.minFilter===Ic||L.minFilter===Pr)&&rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(J,n.TEXTURE_WRAP_S,lt[L.wrapS]),n.texParameteri(J,n.TEXTURE_WRAP_T,lt[L.wrapT]),(J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY)&&n.texParameteri(J,n.TEXTURE_WRAP_R,lt[L.wrapR]),n.texParameteri(J,n.TEXTURE_MAG_FILTER,Ut[L.magFilter]),n.texParameteri(J,n.TEXTURE_MIN_FILTER,Ut[L.minFilter]),L.compareFunction&&(n.texParameteri(J,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(J,n.TEXTURE_COMPARE_FUNC,Z[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Ii||L.minFilter!==Ic&&L.minFilter!==Pr||L.type===As&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let Lt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(J,Lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function Dt(J,L){let Lt=!1;J.__webglInit===void 0&&(J.__webglInit=!0,L.addEventListener("dispose",B),$(L));let fe=L.source,te=u.get(fe);te===void 0&&(te={},u.set(fe,te));let ye=st(L);if(ye!==J.__cacheKey){te[ye]===void 0&&(te[ye]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Lt=!0),te[ye].usedTimes++;let Me=te[J.__cacheKey];Me!==void 0&&(te[J.__cacheKey].usedTimes--,Me.usedTimes===0&&O(L)),J.__cacheKey=ye,J.__webglTexture=te[ye].texture}return Lt}function it(J,L,Lt){return Math.floor(Math.floor(J/Lt)/L)}function zt(J,L,Lt,fe){let ye=J.updateRanges;if(ye.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,Lt,fe,L.data);else{ye.sort((ft,ue)=>ft.start-ue.start);let Me=0;for(let ft=1;ft<ye.length;ft++){let ue=ye[Me],re=ye[ft],Ne=ue.start+ue.count,Te=it(re.start,L.width,4),Ce=it(ue.start,L.width,4);re.start<=Ne+1&&Te===Ce&&it(re.start+re.count-1,L.width,4)===Te?ue.count=Math.max(ue.count,re.start+re.count-ue.start):(++Me,ye[Me]=re)}ye.length=Me+1;let ae=e.getParameter(n.UNPACK_ROW_LENGTH),ce=e.getParameter(n.UNPACK_SKIP_PIXELS),Ee=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let ft=0,ue=ye.length;ft<ue;ft++){let re=ye[ft],Ne=Math.floor(re.start/4),Te=Math.ceil(re.count/4),Ce=Ne%L.width,Qe=Math.floor(Ne/L.width),yn=Te,ve=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),e.pixelStorei(n.UNPACK_SKIP_ROWS,Qe),e.texSubImage2D(n.TEXTURE_2D,0,Ce,Qe,yn,ve,Lt,fe,L.data)}J.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ae),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function Gt(J,L,Lt){let fe=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(fe=n.TEXTURE_3D);let te=Dt(J,L),ye=L.source;e.bindTexture(fe,J.__webglTexture,n.TEXTURE0+Lt);let Me=i.get(ye);if(ye.version!==Me.__version||te===!0){if(e.activeTexture(n.TEXTURE0+Lt),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let ve=Rn.getPrimaries(Rn.workingColorSpace),Ue=L.colorSpace===Dr?null:Rn.getPrimaries(L.colorSpace),pn=L.colorSpace===Dr||ve===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pn)}e.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment);let ce=E(L.image,!1,s.maxTextureSize);ce=_e(L,ce);let Ee=r.convert(L.format,L.colorSpace),ft=r.convert(L.type),ue=C(L.internalFormat,Ee,ft,L.normalized,L.colorSpace,L.isVideoTexture);ct(fe,L);let re,Ne=L.mipmaps,Te=L.isVideoTexture!==!0,Ce=Me.__version===void 0||te===!0,Qe=ye.dataReady,yn=T(L,ce);if(L.isDepthTexture)ue=S(L.format===Lr,L.type),Ce&&(Te?e.texStorage2D(n.TEXTURE_2D,1,ue,ce.width,ce.height):e.texImage2D(n.TEXTURE_2D,0,ue,ce.width,ce.height,0,Ee,ft,null));else if(L.isDataTexture)if(Ne.length>0){Te&&Ce&&e.texStorage2D(n.TEXTURE_2D,yn,ue,Ne[0].width,Ne[0].height);for(let ve=0,Ue=Ne.length;ve<Ue;ve++)re=Ne[ve],Te?Qe&&e.texSubImage2D(n.TEXTURE_2D,ve,0,0,re.width,re.height,Ee,ft,re.data):e.texImage2D(n.TEXTURE_2D,ve,ue,re.width,re.height,0,Ee,ft,re.data);L.generateMipmaps=!1}else Te?(Ce&&e.texStorage2D(n.TEXTURE_2D,yn,ue,ce.width,ce.height),Qe&&zt(L,ce,Ee,ft)):e.texImage2D(n.TEXTURE_2D,0,ue,ce.width,ce.height,0,Ee,ft,ce.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Te&&Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yn,ue,Ne[0].width,Ne[0].height,ce.depth);for(let ve=0,Ue=Ne.length;ve<Ue;ve++)if(re=Ne[ve],L.format!==Xs)if(Ee!==null)if(Te){if(Qe)if(L.layerUpdates.size>0){let pn=qu(re.width,re.height,L.format,L.type);for(let ke of L.layerUpdates){let En=re.data.subarray(ke*pn/re.data.BYTES_PER_ELEMENT,(ke+1)*pn/re.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,ke,re.width,re.height,1,Ee,En)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,re.width,re.height,ce.depth,Ee,re.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,ue,re.width,re.height,ce.depth,0,re.data,0,0);else rn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Qe&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,re.width,re.height,ce.depth,Ee,ft,re.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ve,ue,re.width,re.height,ce.depth,0,Ee,ft,re.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Te&&Ce&&e.texStorage2D(n.TEXTURE_2D,yn,ue,Ne[0].width,Ne[0].height);for(let ve=0,Ue=Ne.length;ve<Ue;ve++)re=Ne[ve],L.format!==Xs?Ee!==null?Te?Qe&&e.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,re.width,re.height,Ee,re.data):e.compressedTexImage2D(n.TEXTURE_2D,ve,ue,re.width,re.height,0,re.data):rn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Qe&&e.texSubImage2D(n.TEXTURE_2D,ve,0,0,re.width,re.height,Ee,ft,re.data):e.texImage2D(n.TEXTURE_2D,ve,ue,re.width,re.height,0,Ee,ft,re.data)}else if(L.isDataArrayTexture)if(Te){if(Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yn,ue,ce.width,ce.height,ce.depth),Qe)if(L.layerUpdates.size>0){let ve=qu(ce.width,ce.height,L.format,L.type);for(let Ue of L.layerUpdates){let pn=ce.data.subarray(Ue*ve/ce.data.BYTES_PER_ELEMENT,(Ue+1)*ve/ce.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,ce.width,ce.height,1,Ee,ft,pn)}L.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ee,ft,ce.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ue,ce.width,ce.height,ce.depth,0,Ee,ft,ce.data);else if(L.isData3DTexture)Te?(Ce&&e.texStorage3D(n.TEXTURE_3D,yn,ue,ce.width,ce.height,ce.depth),Qe&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ee,ft,ce.data)):e.texImage3D(n.TEXTURE_3D,0,ue,ce.width,ce.height,ce.depth,0,Ee,ft,ce.data);else if(L.isFramebufferTexture){if(Ce)if(Te)e.texStorage2D(n.TEXTURE_2D,yn,ue,ce.width,ce.height);else{let ve=ce.width,Ue=ce.height;for(let pn=0;pn<yn;pn++)e.texImage2D(n.TEXTURE_2D,pn,ue,ve,Ue,0,Ee,ft,null),ve>>=1,Ue>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in n){let ve=n.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),ce.parentNode!==ve){ve.appendChild(ce),p.add(L),ve.onpaint=Ue=>{let pn=Ue.changedElements;for(let ke of p)pn.includes(ke.image)&&(ke.needsUpdate=!0)},ve.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ce);else{let pn=n.RGBA,ke=n.RGBA,En=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,pn,ke,En,ce)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Te&&Ce){let ve=ge(Ne[0]);e.texStorage2D(n.TEXTURE_2D,yn,ue,ve.width,ve.height)}for(let ve=0,Ue=Ne.length;ve<Ue;ve++)re=Ne[ve],Te?Qe&&e.texSubImage2D(n.TEXTURE_2D,ve,0,0,Ee,ft,re):e.texImage2D(n.TEXTURE_2D,ve,ue,Ee,ft,re);L.generateMipmaps=!1}else if(Te){if(Ce){let ve=ge(ce);e.texStorage2D(n.TEXTURE_2D,yn,ue,ve.width,ve.height)}Qe&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,ft,ce)}else e.texImage2D(n.TEXTURE_2D,0,ue,Ee,ft,ce);F(L)&&L.mipmapsAutoUpdate===!0&&D(fe),Me.__version=ye.version,L.onUpdate&&L.onUpdate(L)}J.__version=L.version}function Yt(J,L,Lt){if(L.image.length!==6)return;let fe=Dt(J,L),te=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+Lt);let ye=i.get(te);if(te.version!==ye.__version||fe===!0){e.activeTexture(n.TEXTURE0+Lt);let Me=Rn.getPrimaries(Rn.workingColorSpace),ae=L.colorSpace===Dr?null:Rn.getPrimaries(L.colorSpace),ce=L.colorSpace===Dr||Me===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ee=L.isCompressedTexture||L.image[0].isCompressedTexture,ft=L.image[0]&&L.image[0].isDataTexture,ue=[];for(let ke=0;ke<6;ke++)!Ee&&!ft?ue[ke]=E(L.image[ke],!0,s.maxCubemapSize):ue[ke]=ft?L.image[ke].image:L.image[ke],ue[ke]=_e(L,ue[ke]);let re=ue[0],Ne=r.convert(L.format,L.colorSpace),Te=r.convert(L.type),Ce=C(L.internalFormat,Ne,Te,L.normalized,L.colorSpace),Qe=L.isVideoTexture!==!0,yn=ye.__version===void 0||fe===!0,ve=te.dataReady,Ue=T(L,re);ct(n.TEXTURE_CUBE_MAP,L);let pn;if(L.isDepthTexture){if(Ce=S(L.format===Lr,L.type),yn)if(Qe)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ce,re.width,re.height);else for(let ke=0;ke<6;ke++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,re.width,re.height,0,Ne,Te,null)}else if(Ee){Qe&&yn&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,Ce,re.width,re.height);for(let ke=0;ke<6;ke++){pn=ue[ke].mipmaps;for(let En=0;En<pn.length;En++){let jn=pn[En];L.format!==Xs?Ne!==null?Qe?ve&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,En,0,0,jn.width,jn.height,Ne,jn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,En,Ce,jn.width,jn.height,0,jn.data):rn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?ve&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,En,0,0,jn.width,jn.height,Ne,Te,jn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,En,Ce,jn.width,jn.height,0,Ne,Te,jn.data)}}}else{if(pn=L.mipmaps,Qe&&yn){pn.length>0&&Ue++;let ke=ge(ue[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,Ce,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(ft){Qe?ve&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ue[ke].width,ue[ke].height,Ne,Te,ue[ke].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,ue[ke].width,ue[ke].height,0,Ne,Te,ue[ke].data);for(let En=0;En<pn.length;En++){let Rs=pn[En].image[ke].image;Qe?ve&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,En+1,0,0,Rs.width,Rs.height,Ne,Te,Rs.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,En+1,Ce,Rs.width,Rs.height,0,Ne,Te,Rs.data)}}else{Qe?ve&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Ne,Te,ue[ke]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,Ne,Te,ue[ke]);for(let En=0;En<pn.length;En++){let jn=pn[En];Qe?ve&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,En+1,0,0,Ne,Te,jn.image[ke]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,En+1,Ce,Ne,Te,jn.image[ke])}}}F(L)&&L.mipmapsAutoUpdate===!0&&D(n.TEXTURE_CUBE_MAP),ye.__version=te.version,L.onUpdate&&L.onUpdate(L)}J.__version=L.version}function Ht(J,L,Lt,fe,te,ye){let Me=r.convert(Lt.format,Lt.colorSpace),ae=r.convert(Lt.type),ce=C(Lt.internalFormat,Me,ae,Lt.normalized,Lt.colorSpace),Ee=i.get(L),ft=i.get(Lt);if(ft.__renderTarget=L,!Ee.__hasExternalTextures){let ue=Math.max(1,L.width>>ye),re=Math.max(1,L.height>>ye);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?e.texImage3D(te,ye,ce,ue,re,L.depth,0,Me,ae,null):e.texImage2D(te,ye,ce,ue,re,0,Me,ae,null)}e.bindFramebuffer(n.FRAMEBUFFER,J),se(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,te,ft.__webglTexture,0,me(L)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,te,ft.__webglTexture,ye),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(J,L,Lt){if(n.bindRenderbuffer(n.RENDERBUFFER,J),L.depthBuffer){let fe=L.depthTexture,te=fe&&fe.isDepthTexture?fe.type:null,ye=S(L.stencilBuffer,te),Me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;se(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me(L),ye,L.width,L.height):Lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,me(L),ye,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,ye,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,J)}else{let fe=L.textures;for(let te=0;te<fe.length;te++){let ye=fe[te],Me=r.convert(ye.format,ye.colorSpace),ae=r.convert(ye.type),ce=C(ye.internalFormat,Me,ae,ye.normalized,ye.colorSpace);se(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me(L),ce,L.width,L.height):Lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,me(L),ce,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,ce,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Zt(J,L,Lt){let fe=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,J),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(L.depthTexture);te.__renderTarget=L;let ye=fe?L.depthTexture.image[0]:L.depthTexture.image;(!te.__webglTexture||ye.width!==L.width||ye.height!==L.height)&&(ye.width=L.width,ye.height=L.height,L.depthTexture.needsUpdate=!0),fe?Ft(L.depthTexture,0):Et(L.depthTexture,0);let Me=te.__webglTexture,ae=me(L),ce=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt:n.TEXTURE_2D,Ee=L.depthTexture.format===Lr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(L.depthTexture.format===Rr)se(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ce,Me,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ce,Me,0);else if(L.depthTexture.format===Lr)se(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ce,Me,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ce,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(J){let L=i.get(J),Lt=J.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==J.depthTexture){let fe=J.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),fe){let te=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,fe.removeEventListener("dispose",te)};fe.addEventListener("dispose",te),L.__depthDisposeCallback=te}L.__boundDepthTexture=fe}if(J.depthTexture&&!L.__autoAllocateDepthBuffer)if(Lt)for(let fe=0;fe<6;fe++)Zt(L.__webglFramebuffer[fe],J,fe);else J.texture.mipmaps.length>0?Zt(L.__webglFramebuffer[0],J,0):Zt(L.__webglFramebuffer,J,0);else if(Lt){L.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[fe]),L.__webglDepthbuffer[fe]===void 0)L.__webglDepthbuffer[fe]=n.createRenderbuffer(),Ot(L.__webglDepthbuffer[fe],J,!1);else{let te=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=L.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ye)}}else if(J.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),Ot(L.__webglDepthbuffer,J,!1);else{let te=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ye)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(J,L,Lt){let fe=i.get(J);L!==void 0&&Ht(fe.__webglFramebuffer,J,J.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Lt!==void 0&&$t(J)}function Ct(J){let L=J.texture,Lt=i.get(J),fe=i.get(L);J.addEventListener("dispose",N),$(J);let te=J.textures,ye=J.isWebGLCubeRenderTarget===!0,Me=te.length>1;if(Me||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=L.version,o.memory.textures++),ye){Lt.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(L.mipmaps.length>0){Lt.__webglFramebuffer[ae]=[];for(let ce=0;ce<L.mipmaps.length;ce++)Lt.__webglFramebuffer[ae][ce]=n.createFramebuffer()}else Lt.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(L.mipmaps.length>0){Lt.__webglFramebuffer=[];for(let ae=0;ae<L.mipmaps.length;ae++)Lt.__webglFramebuffer[ae]=n.createFramebuffer()}else Lt.__webglFramebuffer=n.createFramebuffer();if(Me)for(let ae=0,ce=te.length;ae<ce;ae++){let Ee=i.get(te[ae]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(J.samples>0&&se(J)===!1){Lt.__webglMultisampledFramebuffer=n.createFramebuffer(),Lt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);for(let ae=0;ae<te.length;ae++){let ce=te[ae];Lt.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Lt.__webglColorRenderbuffer[ae]);let Ee=r.convert(ce.format,ce.colorSpace),ft=r.convert(ce.type),ue=C(ce.internalFormat,Ee,ft,ce.normalized,ce.colorSpace,J.isXRRenderTarget===!0),re=me(J);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,ue,J.width,J.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),J.depthBuffer&&(Lt.__webglDepthRenderbuffer=n.createRenderbuffer(),Ot(Lt.__webglDepthRenderbuffer,J,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){e.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),ct(n.TEXTURE_CUBE_MAP,L);for(let ae=0;ae<6;ae++)if(L.mipmaps.length>0)for(let ce=0;ce<L.mipmaps.length;ce++)Ht(Lt.__webglFramebuffer[ae][ce],J,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ce);else Ht(Lt.__webglFramebuffer[ae],J,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);F(L)?D(n.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(Me){for(let ae=0,ce=te.length;ae<ce;ae++){let Ee=te[ae],ft=i.get(Ee),ue=n.TEXTURE_2D;(J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(ue=J.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ue,ft.__webglTexture),ct(ue,Ee),Ht(Lt.__webglFramebuffer,J,Ee,n.COLOR_ATTACHMENT0+ae,ue,0),F(Ee)&&D(ue)}e.unbindTexture()}else{let ae=n.TEXTURE_2D;if((J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(ae=J.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ae,fe.__webglTexture),ct(ae,L),L.mipmaps.length>0)for(let ce=0;ce<L.mipmaps.length;ce++)Ht(Lt.__webglFramebuffer[ce],J,L,n.COLOR_ATTACHMENT0,ae,ce);else Ht(Lt.__webglFramebuffer,J,L,n.COLOR_ATTACHMENT0,ae,0);F(L)?D(ae):L.mipmaps.length>0&&n.texParameteri(ae,n.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}J.depthBuffer&&$t(J)}function H(J){let L=J.textures;for(let Lt=0,fe=L.length;Lt<fe;Lt++){let te=L[Lt];if(F(te)&&te.mipmapsAutoUpdate===!0){let ye=U(J),Me=i.get(te).__webglTexture;e.bindTexture(ye,Me),D(ye),e.unbindTexture()}}}let Wt=[];function ie(J){if(J.samples>0){if(se(J)===!1){let L=J.textures,Lt=J.width,fe=J.height,te=n.COLOR_BUFFER_BIT,ye=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(J),ae=L.length>1;if(ae)for(let Ee=0;Ee<L.length;Ee++)e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),J.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ee=0;Ee<L.length;Ee++){if(J.resolveDepthBuffer&&(J.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),J.stencilBuffer&&J.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ee]);let ft=i.get(L[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ft,0)}n.blitFramebuffer(0,0,Lt,fe,0,0,Lt,fe,te,n.NEAREST),l===!0&&(Wt.length=0,Wt.push(n.COLOR_ATTACHMENT0+Ee),J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&Wt.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Ee=0;Ee<L.length;Ee++){e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ee]);let ft=i.get(L[Ee]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&l){let L=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function me(J){return Math.min(s.maxSamples,J.samples)}function se(J){let L=i.get(J);return J.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Ae(J){let L=o.render.frame;h.get(J)!==L&&(h.set(J,L),J.update())}function _e(J,L){let Lt=J.colorSpace,fe=J.format,te=J.type;return J.isCompressedTexture===!0||J.isVideoTexture===!0||Lt!==cc&&Lt!==Dr&&(Rn.getTransfer(Lt)===Bn?(fe!==Xs||te!==es)&&rn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fn("WebGLTextures: Unsupported texture color space:",Lt)),L}function ge(J){return typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement?(c.width=J.naturalWidth||J.width,c.height=J.naturalHeight||J.height):typeof VideoFrame<"u"&&J instanceof VideoFrame?(c.width=J.displayWidth,c.height=J.displayHeight):(c.width=J.width,c.height=J.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=V,this.getTextureUnits=q,this.setTextureUnits=mt,this.setTexture2D=Et,this.setTexture2DArray=_t,this.setTexture3D=Pt,this.setTextureCube=Ft,this.rebindTextures=kt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=se,this.dispose=I}function ty(n,t){function e(i,s=Dr){let r,o=Rn.getTransfer(s);if(i===es)return n.UNSIGNED_BYTE;if(i===xh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_h)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pu)return n.BYTE;if(i===Lu)return n.SHORT;if(i===wa)return n.UNSIGNED_SHORT;if(i===gh)return n.INT;if(i===Hs)return n.UNSIGNED_INT;if(i===As)return n.FLOAT;if(i===Ws)return n.HALF_FLOAT;if(i===Uu)return n.ALPHA;if(i===Fu)return n.RGB;if(i===Xs)return n.RGBA;if(i===Rr)return n.DEPTH_COMPONENT;if(i===Lr)return n.DEPTH_STENCIL;if(i===yh)return n.RED;if(i===vh)return n.RED_INTEGER;if(i===so)return n.RG;if(i===Mh)return n.RG_INTEGER;if(i===bh)return n.RGBA_INTEGER;if(i===Pc||i===Lc||i===Dc||i===Nc)if(o===Bn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sh||i===wh||i===Ah||i===Th)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eh||i===Rh||i===Ch||i===Ih||i===Ph||i===Uc||i===Lh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Eh||i===Rh)return o===Bn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ch)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ih)return r.COMPRESSED_R11_EAC;if(i===Ph)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Uc)return r.COMPRESSED_RG11_EAC;if(i===Lh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dh||i===Nh||i===Uh||i===Fh||i===Oh||i===Bh||i===kh||i===zh||i===Gh||i===Vh||i===Hh||i===Wh||i===Xh||i===qh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dh)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nh)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uh)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fh)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oh)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bh)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kh)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zh)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gh)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vh)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hh)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wh)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xh)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qh)return o===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yh||i===Zh||i===Jh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yh)return o===Bn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$h||i===jh||i===Fc||i===Kh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$h)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ro?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new bc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ds({vertexShader:ey,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Sn(new us(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ad=class extends ir{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,f=null,u=null,d=null,x=typeof XRWebGLBinding<"u",m=new od,g={},E=e.getContextAttributes(),F=null,D=null,U=[],C=[],S=new Cn,T=null,$=null,Y=new Fi;Y.viewport=new Kn;let B=new Fi;B.viewport=new Kn;let N=[Y,B],k=new fh,b=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let Et=U[st];return Et===void 0&&(Et=new ha,U[st]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(st){let Et=U[st];return Et===void 0&&(Et=new ha,U[st]=Et),Et.getGripSpace()},this.getHand=function(st){let Et=U[st];return Et===void 0&&(Et=new ha,U[st]=Et),Et.getHandSpace()};function X(st){let Et=C.indexOf(st.inputSource);if(Et===-1)return;let _t=U[Et];_t!==void 0&&(_t.update(st.inputSource,st.frame,c||o),_t.dispatchEvent({type:st.type,data:st.inputSource}))}function O(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",z);for(let st=0;st<U.length;st++){let Et=C[st];Et!==null&&(C[st]=null,U[st].disconnect(Et))}b=null,I=null,m.reset();for(let st in g)delete g[st];if(t.setRenderTarget(F),u=null,f=null,p=null,s=null,D=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(S.width,S.height,!1),$!==null){let st=$.camera;st.fov=$.fov,st.zoom=$.zoom,st.updateProjectionMatrix(),$=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,i.isPresenting===!0&&rn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,i.isPresenting===!0&&rn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(F=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",O),s.addEventListener("inputsourceschange",z),E.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Pt=null,Ft=null;E.depth&&(Ft=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=E.stencil?Lr:Rr,Pt=E.stencil?Ro:Hs);let lt={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(lt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),D=new fs(f.textureWidth,f.textureHeight,{format:Xs,type:es,depthTexture:new Cr(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let _t={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),D=new fs(u.framebufferWidth,u.framebufferHeight,{format:Xs,type:es,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(st){for(let Et=0;Et<st.removed.length;Et++){let _t=st.removed[Et],Pt=C.indexOf(_t);Pt>=0&&(C[Pt]=null,U[Pt].disconnect(_t))}for(let Et=0;Et<st.added.length;Et++){let _t=st.added[Et],Pt=C.indexOf(_t);if(Pt===-1){for(let lt=0;lt<U.length;lt++)if(lt>=C.length){C.push(_t),Pt=lt;break}else if(C[lt]===null){C[lt]=_t,Pt=lt;break}if(Pt===-1)break}let Ft=U[Pt];Ft&&Ft.connect(_t)}}function P(st,Et){Et===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(Et.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let Et=st.near,_t=st.far;m.texture!==null&&(m.depthNear>0&&(Et=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),k.near=B.near=Y.near=Et,k.far=B.far=Y.far=_t,(b!==k.near||I!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),b=k.near,I=k.far),k.layers.mask=st.layers.mask|6,Y.layers.mask=k.layers.mask&-5,B.layers.mask=k.layers.mask&-3;let Pt=st.parent,Ft=k.cameras;P(k,Pt);for(let lt=0;lt<Ft.length;lt++)P(Ft[lt],Pt);k.projectionMatrix.copy(Y.projectionMatrix),k.projectionMatrixInverse.copy(Y.projectionMatrixInverse),$===null&&st.isPerspectiveCamera&&($={camera:st,fov:st.fov,zoom:st.zoom}),V(st,k,Pt)};function V(st,Et,_t){_t===null?st.matrix.copy(Et.matrixWorld):(st.matrix.copy(_t.matrixWorld),st.matrix.invert(),st.matrix.multiply(Et.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(Et.projectionMatrix),st.projectionMatrixInverse.copy(Et.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=fc*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(st){l=st,f!==null&&(f.fixedFoveation=st),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=st)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(st){return g[st]};let q=null;function mt(st,Et){if(h=Et.getViewerPose(c||o),d=Et,h!==null){let _t=h.views;u!==null&&(t.setRenderTargetFramebuffer(D,u.framebuffer),t.setRenderTarget(D));let Pt=!1;_t.length!==k.cameras.length&&(k.cameras.length=0,Pt=!0);for(let Z=0;Z<_t.length;Z++){let ct=_t[Z],Dt=null;if(u!==null)Dt=u.getViewport(ct);else{let zt=p.getViewSubImage(f,ct);Dt=zt.viewport,Z===0&&(t.setRenderTargetTextures(D,zt.colorTexture,zt.depthStencilTexture),t.setRenderTarget(D))}let it=N[Z];it===void 0&&(it=new Fi,it.layers.enable(Z),it.viewport=new Kn,N[Z]=it),it.matrix.fromArray(ct.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ct.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),Z===0&&(k.matrix.copy(it.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Pt===!0&&k.cameras.push(it)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=i.getBinding();let Z=p.getDepthInformation(_t[0]);Z&&Z.isValid&&Z.texture&&m.init(Z,s.renderState)}if(Ft&&Ft.includes("camera-access")&&x){t.state.unbindTexture(),p=i.getBinding();for(let Z=0;Z<_t.length;Z++){let ct=_t[Z].camera;if(ct){let Dt=g[ct];Dt||(Dt=new bc,g[ct]=Dt);let it=p.getCameraImage(ct);Dt.sourceTexture=it}}}}for(let _t=0;_t<U.length;_t++){let Pt=C[_t],Ft=U[_t];Pt!==null&&Ft!==void 0&&Ft.update(Pt,Et,c||o)}q&&q(st,Et),Et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Et}),d=null}let St=new F0;St.setAnimationLoop(mt),this.setAnimationLoop=function(st){q=st},this.dispose=function(){}}},iy=new In,q0=new dn;q0.set(-1,0,0,0,1,0,0,0,1);function sy(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Hu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,E,F,D){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,D)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,E,F):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Oi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Oi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let E=t.get(g),F=E.envMap,D=E.envMapRotation;F&&(m.envMap.value=F,m.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(D)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(q0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,E,F){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*E,m.scale.value=F*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,E){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Oi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let E=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ry(n,t,e,i){let s={},r={};function o(E,F){let D=F.program;i.uniformBlockBinding(E,D,s[E.id])}function a(E,F){let D=s[E.id];D===void 0&&(d(E),D=l(E),s[E.id]=D,E.addEventListener("dispose",m));let U=F.program;i.updateUBOMapping(E,U);let C=t.render.frame;r[E.id]!==C&&(c(E),r[E.id]=C)}function l(E){let F=n.createBuffer(),D=E.__size,U=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,F),n.bufferData(n.UNIFORM_BUFFER,D,U),n.bindBuffer(n.UNIFORM_BUFFER,null),F}function c(E){let F=s[E.id],D=E.uniforms,U=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,F);for(let C=0,S=D.length;C<S;C++){let T=D[C];if(Array.isArray(T))for(let $=0,Y=T.length;$<Y;$++)h(T[$],C,$,U);else h(T,C,0,U)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(E,F,D,U){if(f(E,F,D,U)===!0){let C=E.__offset,S=E.value;if(Array.isArray(S)){let T=0;for(let $=0;$<S.length;$++){let Y=S[$],B=x(Y,!0);p(Y,E.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(S,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,E.__data)}}function p(E,F,D){typeof E=="number"||typeof E=="boolean"?F[D]=E:E.isMatrix3?(F[D]=E.elements[0],F[D+1]=E.elements[1],F[D+2]=E.elements[2],F[D+3]=0,F[D+4]=E.elements[3],F[D+5]=E.elements[4],F[D+6]=E.elements[5],F[D+7]=0,F[D+8]=E.elements[6],F[D+9]=E.elements[7],F[D+10]=E.elements[8],F[D+11]=0):ArrayBuffer.isView(E)?F.set(E.subarray(0,F.length-D),D):E.toArray(F,D)}function f(E,F,D,U){let C=E.value,S=F+"_"+D;if(Array.isArray(C)){U[S]===void 0&&(U[S]=[]);let T=U[S],$=!1;for(let Y=0;Y<C.length;Y++)u(C[Y],T,Y)===!0&&($=!0);return $}return u(C,U,S)}function u(E,F,D){if(F[D]===void 0)return typeof E=="number"||typeof E=="boolean"?F[D]=E:ArrayBuffer.isView(E)?F[D]=E.slice():F[D]=E.clone(),!0;{let U=F[D];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return F[D]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(U.equals(E)===!1)return U.copy(E),!0}}return!1}function d(E){let F=E.uniforms,D=0,U=16;for(let S=0,T=F.length;S<T;S++){let $=Array.isArray(F[S])?F[S]:[F[S]];for(let Y=0,B=$.length;Y<B;Y++){let N=$[Y],k=Array.isArray(N.value)?N.value:[N.value],b=Array.isArray(F[S])||Array.isArray(N.value),I=D;for(let O=0,z=k.length;O<z;O++){let P=k[O],V=x(P,b),q=D%U,mt=q%V.boundary,St=q+mt;D+=mt,St!==0&&U-St<V.storage&&(D+=U-St),O===0&&(I=D),D+=V.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((D-I)/Float32Array.BYTES_PER_ELEMENT),N.__offset=I}}let C=D%U;return C>0&&(D+=U-C),E.__size=D,E.__cache={},this}function x(E,F){let D={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(D.boundary=4,D.storage=4):E.isVector2?(D.boundary=8,D.storage=8):E.isVector3||E.isColor?(D.boundary=16,D.storage=12):E.isVector4?(D.boundary=16,D.storage=16):E.isMatrix3?(D.boundary=16,D.storage=48):E.isMatrix4?(D.boundary=16,D.storage=64):E.isTexture?rn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(D.boundary=16,D.storage=E.byteLength):rn("WebGLRenderer: Unsupported uniform value type.",E),F===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function m(E){let F=E.target;F.removeEventListener("dispose",m),n.deleteBuffer(s[F.id]),delete s[F.id],delete r[F.id]}function g(){for(let E in s)n.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:g}}var oy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hr=null;function ay(){return hr===null&&(hr=new _c(oy,16,16,so,Ws),hr.name="DFG_LUT",hr.minFilter=qi,hr.magFilter=qi,hr.wrapS=nr,hr.wrapT=nr,hr.generateMipmaps=!1,hr.needsUpdate=!0),hr}var nf=class{constructor(t={}){let{canvas:e=o0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:u=es}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=u,m=new Set([bh,Mh,vh]),g=new Set([es,Hs,wa,Ro,xh,_h]),E=new Uint32Array(4),F=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},U=null,C=null,S=[],T=[],$=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Y=this,B=!1,N=null,k=null,b=null,I=null;this._outputColorSpace=Ui;let X=0,O=0,z=null,P=-1,V=null,q=new Kn,mt=new Kn,St=null,st=new nn(0),Et=0,_t=e.width,Pt=e.height,Ft=1,lt=null,Ut=null,Z=new Kn(0,0,_t,Pt),ct=new Kn(0,0,_t,Pt),Dt=!1,it=new Qr,zt=new Zl,Gt=!1,Yt=!1,Ht=new In,Ot=new qt,Zt=new Kn,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Ct(){return z===null?Ft:1}let H=i;function Wt(W,et){return e.getContext(W,et)}let ie,me,se,Ae,_e,ge,J,L,Lt,fe,te,ye,Me,ae,ce,Ee,ft,ue,re,Ne,Te,Ce,Qe;try{let W={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ue,!1),e.addEventListener("webglcontextrestored",pn,!1),e.addEventListener("webglcontextcreationerror",ke,!1),H===null){let et="webgl2";if(H=Wt(et,W),H===null)throw Wt(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yn()}catch(W){throw e.removeEventListener("webglcontextlost",Ue,!1),e.removeEventListener("webglcontextrestored",pn,!1),e.removeEventListener("webglcontextcreationerror",ke,!1),fn("WebGLRenderer: "+W.message),W}function yn(){ie=new _x(H),ie.init(),Te=new ty(H,ie),me=new ax(H,ie,t,Te),se=new K_(H,ie),me.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),k=H.createFramebuffer(),b=H.createFramebuffer(),I=H.createFramebuffer(),Ae=new Mx(H),_e=new B_,ge=new Q_(H,ie,se,_e,me,Te,Ae),J=new xx(Y),L=new Sm(H),Ce=new rx(H,L),Lt=new yx(H,L,Ae,Ce),fe=new Sx(H,Lt,L,Ce,Ae),ue=new bx(H,me,ge),ce=new cx(_e),te=new O_(Y,J,ie,me,Ce,ce),ye=new sy(Y,_e),Me=new z_,ae=new q_(ie),ft=new sx(Y,J,se,fe,d,l),Ee=new j_(Y,fe,me),Qe=new ry(H,Ae,me,se),re=new ox(H,ie,Ae),Ne=new vx(H,ie,Ae),Ae.programs=te.programs,Y.capabilities=me,Y.extensions=ie,Y.properties=_e,Y.renderLists=Me,Y.shadowMap=Ee,Y.state=se,Y.info=Ae}x!==es&&($=new Ax(x,e.width,e.height,a,s,r));let ve=new ad(Y,H);this.xr=ve,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let W=ie.get("WEBGL_lose_context");W&&W.loseContext()},this.forceContextRestore=function(){let W=ie.get("WEBGL_lose_context");W&&W.restoreContext()},this.getPixelRatio=function(){return Ft},this.setPixelRatio=function(W){W!==void 0&&(Ft=W,this.setSize(_t,Pt,!1))},this.getSize=function(W){return W.set(_t,Pt)},this.setSize=function(W,et,jt=!0){if(ve.isPresenting){rn("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=W,Pt=et,e.width=Math.floor(W*Ft),e.height=Math.floor(et*Ft),jt===!0&&(e.style.width=W+"px",e.style.height=et+"px"),$!==null&&$.setSize(e.width,e.height),this.setViewport(0,0,W,et)},this.getDrawingBufferSize=function(W){return W.set(_t*Ft,Pt*Ft).floor()},this.setDrawingBufferSize=function(W,et,jt){_t=W,Pt=et,Ft=jt,e.width=Math.floor(W*jt),e.height=Math.floor(et*jt),this.setViewport(0,0,W,et)},this.setEffects=function(W){if(x===es){fn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(W){for(let et=0;et<W.length;et++)if(W[et].isOutputPass===!0){rn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(W||[])},this.getCurrentViewport=function(W){return W.copy(q)},this.getViewport=function(W){return W.copy(Z)},this.setViewport=function(W,et,jt,Vt){W.isVector4?Z.set(W.x,W.y,W.z,W.w):Z.set(W,et,jt,Vt),se.viewport(q.copy(Z).multiplyScalar(Ct()).round())},this.getScissor=function(W){return W.copy(ct)},this.setScissor=function(W,et,jt,Vt){W.isVector4?ct.set(W.x,W.y,W.z,W.w):ct.set(W,et,jt,Vt),se.scissor(mt.copy(ct).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(W){se.setScissorTest(Dt=W)},this.setOpaqueSort=function(W){lt=W},this.setTransparentSort=function(W){Ut=W},this.getClearColor=function(W){return W.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(W=!0,et=!0,jt=!0){let Vt=0;if(W){let Xt=!1;if(z!==null){let Ie=z.texture.format;Xt=m.has(Ie)}if(Xt){let Ie=z.texture.type,Ye=g.has(Ie),Le=ft.getClearColor(),Be=ft.getClearAlpha(),Je=Le.r,an=Le.g,Se=Le.b;Ye?(E[0]=Je,E[1]=an,E[2]=Se,E[3]=Be,H.clearBufferuiv(H.COLOR,0,E)):(F[0]=Je,F[1]=an,F[2]=Se,F[3]=Be,H.clearBufferiv(H.COLOR,0,F))}else Vt|=H.COLOR_BUFFER_BIT}et&&(Vt|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),jt&&(Vt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Vt!==0&&H.clear(Vt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(W){W.setRenderer(this),N=W},this.dispose=function(){e.removeEventListener("webglcontextlost",Ue,!1),e.removeEventListener("webglcontextrestored",pn,!1),e.removeEventListener("webglcontextcreationerror",ke,!1),ft.dispose(),Me.dispose(),ae.dispose(),ge.dispose(),_e.dispose(),J.dispose(),fe.dispose(),Lt.dispose(),Ce.dispose(),Qe.dispose(),te.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",vn),ve.removeEventListener("sessionend",xs),Cs.stop()};function Ue(W){W.preventDefault(),Gu("WebGLRenderer: Context Lost."),B=!0}function pn(){Gu("WebGLRenderer: Context Restored."),B=!1;let W=Ae.autoReset,et=Ee.enabled,jt=Ee.autoUpdate,Vt=Ee.needsUpdate,Xt=Ee.type;yn(),Ae.autoReset=W,Ee.enabled=et,Ee.autoUpdate=jt,Ee.needsUpdate=Vt,Ee.type=Xt}function ke(W){fn("WebGLRenderer: A WebGL context could not be created. Reason: ",W.statusMessage)}function En(W){let et=W.target;et.removeEventListener("dispose",En),jn(et)}function jn(W){Rs(W),_e.remove(W)}function Rs(W){let et=_e.get(W).programs;et!==void 0&&(et.forEach(function(jt){te.releaseProgram(jt)}),W.isShaderMaterial&&te.releaseShaderCache(W))}this.renderBufferDirect=function(W,et,jt,Vt,Xt,Ie){et===null&&(et=$t);let Ye=Xt.isMesh&&Xt.matrixWorld.determinantAffine()<0,Le=_f(W,et,jt,Vt,Xt);se.setMaterial(Vt,Ye);let Be=jt.index,Je=1;if(Vt.wireframe===!0){if(Be=Lt.getWireframeAttribute(jt),Be===void 0)return;Je=2}let an=jt.drawRange,Se=jt.attributes.position,Ze=an.start*Je,wn=(an.start+an.count)*Je;Ie!==null&&(Ze=Math.max(Ze,Ie.start*Je),wn=Math.min(wn,(Ie.start+Ie.count)*Je)),Be!==null?(Ze=Math.max(Ze,0),wn=Math.min(wn,Be.count)):Se!=null&&(Ze=Math.max(Ze,0),wn=Math.min(wn,Se.count));let un=wn-Ze;if(un<0||un===1/0)return;Ce.setup(Xt,Vt,Le,jt,Be);let bn,ze=re;if(Be!==null&&(bn=L.get(Be),ze=Ne,ze.setIndex(bn)),Xt.isMesh)Vt.wireframe===!0?(se.setLineWidth(Vt.wireframeLinewidth*Ct()),ze.setMode(H.LINES)):ze.setMode(H.TRIANGLES);else if(Xt.isLine){let vi=Vt.linewidth;vi===void 0&&(vi=1),se.setLineWidth(vi*Ct()),Xt.isLineSegments?ze.setMode(H.LINES):Xt.isLineLoop?ze.setMode(H.LINE_LOOP):ze.setMode(H.LINE_STRIP)}else Xt.isPoints?ze.setMode(H.POINTS):Xt.isSprite&&ze.setMode(H.TRIANGLES);if(Xt.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))ze.renderMultiDraw(Xt._multiDrawStarts,Xt._multiDrawCounts,Xt._multiDrawCount);else{let vi=Xt._multiDrawStarts,We=Xt._multiDrawCounts,Mi=Xt._multiDrawCount,Nn=Be?L.get(Be).bytesPerElement:1,ei=_e.get(Vt).currentProgram.getUniforms();for(let Yn=0;Yn<Mi;Yn++)ei.setValue(H,"_gl_DrawID",Yn),ze.render(vi[Yn]/Nn,We[Yn])}else if(Xt.isInstancedMesh)ze.renderInstances(Ze,un,Xt.count);else if(jt.isInstancedBufferGeometry){let vi=jt._maxInstanceCount!==void 0?jt._maxInstanceCount:1/0,We=Math.min(jt.instanceCount,vi);ze.renderInstances(Ze,un,We)}else ze.render(Ze,un)};function oi(W,et,jt,Vt){N!==null&&W.isNodeMaterial&&N.setObject(Vt,W),Gt===!0&&ce.setState(W,jt,!1),W.transparent===!0&&W.side===Zi&&W.forceSinglePass===!1?(W.side=Oi,W.needsUpdate=!0,Or(W,et,Vt),W.side=io,W.needsUpdate=!0,Or(W,et,Vt),W.side=Zi):Or(W,et,Vt)}this.compile=function(W,et,jt=null){jt===null&&(jt=W),N!==null&&N.renderStart(W,et,jt),C=ae.get(jt),C.init(et),T.push(C),jt.traverseVisible(function(Xt){Xt.isLight&&Xt.layers.test(et.layers)&&(C.pushLight(Xt),Xt.castShadow&&C.pushShadow(Xt))}),W!==jt&&W.traverseVisible(function(Xt){Xt.isLight&&Xt.layers.test(et.layers)&&(C.pushLight(Xt),Xt.castShadow&&C.pushShadow(Xt))}),C.setupLights(),N!==null&&N.updateLights(C.state.lightsArray),Yt=this.localClippingEnabled,Gt=ce.init(this.clippingPlanes,Yt),Gt===!0&&ce.setGlobalState(this.clippingPlanes,et),N!==null&&Ee.render(C.state.shadowsArray,jt,et);let Vt=new Set;return W.traverse(function(Xt){if(!(Xt.isMesh||Xt.isPoints||Xt.isLine||Xt.isSprite))return;let Ie=Xt.material;if(Ie)if(Array.isArray(Ie))for(let Ye=0;Ye<Ie.length;Ye++){let Le=Ie[Ye];oi(Le,jt,et,Xt),Vt.add(Le)}else oi(Ie,jt,et,Xt),Vt.add(Ie)}),C=T.pop(),N!==null&&N.renderEnd(),Vt},this.compileAsync=function(W,et,jt=null){let Vt=this.compile(W,et,jt);return new Promise(Xt=>{function Ie(){if(Vt.forEach(function(Ye){let Be=_e.get(Ye).currentProgram;(Be===void 0||Be.isReady())&&Vt.delete(Ye)}),Vt.size===0){Xt(W);return}setTimeout(Ie,10)}ie.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Ei=null;function xf(W){Ei&&Ei(W)}function vn(){Cs.stop()}function xs(){Cs.start()}let Cs=new F0;Cs.setAnimationLoop(xf),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(W){Ei=W,ve.setAnimationLoop(W),W===null?Cs.stop():Cs.start()},ve.addEventListener("sessionstart",vn),ve.addEventListener("sessionend",xs),this.render=function(W,et){if(et!==void 0&&et.isCamera!==!0){fn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;N!==null&&N.renderStart(W,et);let jt=ve.enabled===!0&&ve.isPresenting===!0,Vt=$!==null&&(z===null||jt)&&$.begin(Y,z);if(W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(et),et=ve.getCamera()),W.isScene===!0&&W.onBeforeRender(Y,W,et,z),C=ae.get(W,T.length),C.init(et),C.state.textureUnits=ge.getTextureUnits(),T.push(C),Ht.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?zt.setFromArrayCamera(et):it.setFromProjectionMatrix(Ht,ws,et.reversedDepth),Yt=this.localClippingEnabled,Gt=ce.init(this.clippingPlanes,Yt),U=Me.get(W,S.length),U.init(),S.push(U),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let Ye=Y.xr.getDepthSensingMesh();Ye!==null&&oe(Ye,et,-1/0,Y.sortObjects)}oe(W,et,0,Y.sortObjects),U.finish(),N!==null&&N.updateLights(C.state.lightsArray),Y.sortObjects===!0&&U.sort(lt,Ut),kt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,kt&&ft.addToRenderList(U,W),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&ce.beginShadows();let Xt=C.state.shadowsArray;if(Ee.render(Xt,W,et),Gt===!0&&ce.endShadows(),(Vt&&$.hasRenderPass())===!1){let Ye=U.opaque,Le=U.transmissive;if(C.setupLights(),et.isArrayCamera){let Be=et.cameras;if(Le.length>0)for(let Je=0,an=Be.length;Je<an;Je++){let Se=Be[Je];Ge(Ye,Le,W,Se)}kt&&ft.render(W);for(let Je=0,an=Be.length;Je<an;Je++){let Se=Be[Je];Oe(U,W,Se,Se.viewport)}}else Le.length>0&&Ge(Ye,Le,W,et),kt&&ft.render(W),Oe(U,W,et)}z!==null&&O===0&&(ge.updateMultisampleRenderTarget(z),ge.updateRenderTargetMipmap(z)),Vt&&$.end(Y),W.isScene===!0&&W.onAfterRender(Y,W,et),Ce.resetDefaultState(),P=-1,V=null,T.pop(),T.length>0?(C=T[T.length-1],ge.setTextureUnits(C.state.textureUnits),Gt===!0&&ce.setGlobalState(Y.clippingPlanes,C.state.camera)):C=null,S.pop(),S.length>0?U=S[S.length-1]:U=null,N!==null&&N.renderEnd()};function oe(W,et,jt,Vt){if(W.visible===!1)return;if(W.layers.test(et.layers)){if(W.isGroup)jt=W.renderOrder;else if(W.isLOD)W.autoUpdate===!0&&W.update(et);else if(W.isLight)C.pushLight(W),W.castShadow&&C.pushShadow(W);else if(W.isSprite){let Ye=et.isArrayCamera?zt:it;if(!W.frustumCulled||W.intersectsFrustum(Ye)){Vt&&Zt.setFromMatrixPosition(W.matrixWorld).applyMatrix4(Ht);let Le=fe.update(W),Be=W.material;Be.visible&&U.push(W,Le,Be,jt,Zt.z,null,et)}}else if(W.isMesh||W.isLine||W.isPoints){let Ye=et.isArrayCamera?zt:it;if(!W.frustumCulled||W.intersectsFrustum(Ye)){let Le=fe.update(W),Be=W.material;if(Vt&&(W.boundingSphere!==void 0?(W.boundingSphere===null&&W.computeBoundingSphere(),Zt.copy(W.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Zt.copy(Le.boundingSphere.center)),Zt.applyMatrix4(W.matrixWorld).applyMatrix4(Ht)),Array.isArray(Be)){let Je=Le.groups;for(let an=0,Se=Je.length;an<Se;an++){let Ze=Je[an],wn=Be[Ze.materialIndex];wn&&wn.visible&&U.push(W,Le,wn,jt,Zt.z,Ze,et)}}else Be.visible&&U.push(W,Le,Be,jt,Zt.z,null,et)}}}let Ie=W.children;for(let Ye=0,Le=Ie.length;Ye<Le;Ye++)oe(Ie[Ye],et,jt,Vt)}function Oe(W,et,jt,Vt){let{opaque:Xt,transmissive:Ie,transparent:Ye}=W;C.setupLightsView(jt),Gt===!0&&ce.setGlobalState(Y.clippingPlanes,jt),Vt&&se.viewport(q.copy(Vt)),Xt.length>0&&No(Xt,et,jt),Ie.length>0&&No(Ie,et,jt),Ye.length>0&&No(Ye,et,jt),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Ge(W,et,jt,Vt){if((jt.isScene===!0?jt.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[Vt.id]===void 0){let Ze=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[Vt.id]=new fs(1,1,{generateMipmaps:!0,type:Ze?Ws:es,minFilter:Pr,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rn.workingColorSpace})}let Ie=C.state.transmissionRenderTarget[Vt.id],Ye=Vt.viewport||q;Ie.setSize(Ye.z*Y.transmissionResolutionScale,Ye.w*Y.transmissionResolutionScale);let Le=Y.getRenderTarget(),Be=Y.getActiveCubeFace(),Je=Y.getActiveMipmapLevel();Y.setRenderTarget(Ie),Y.getClearColor(st),Et=Y.getClearAlpha(),Et<1&&Y.setClearColor(16777215,.5),Y.clear(),kt&&ft.render(jt);let an=Y.toneMapping;Y.toneMapping=lr;let Se=Vt.viewport;if(Vt.viewport!==void 0&&(Vt.viewport=void 0),C.setupLightsView(Vt),Gt===!0&&ce.setGlobalState(Y.clippingPlanes,Vt),No(W,jt,Vt),ge.updateMultisampleRenderTarget(Ie),ge.updateRenderTargetMipmap(Ie),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let wn=0,un=et.length;wn<un;wn++){let bn=et[wn],{object:ze,geometry:vi,material:We,group:Mi}=bn;if(We.side===Zi&&ze.layers.test(Vt.layers)){let Nn=We.side;We.side=Oi,We.needsUpdate=!0,Na(ze,jt,Vt,vi,We,Mi),We.side=Nn,We.needsUpdate=!0,Ze=!0}}Ze===!0&&(ge.updateMultisampleRenderTarget(Ie),ge.updateRenderTargetMipmap(Ie))}Y.setRenderTarget(Le,Be,Je),Y.setClearColor(st,Et),Se!==void 0&&(Vt.viewport=Se),Y.toneMapping=an}function No(W,et,jt){let Vt=et.isScene===!0?et.overrideMaterial:null;for(let Xt=0,Ie=W.length;Xt<Ie;Xt++){let Ye=W[Xt],{object:Le,geometry:Be,group:Je}=Ye,an=Ye.material;an.allowOverride===!0&&Vt!==null&&(an=Vt),Le.layers.test(jt.layers)&&Na(Le,et,jt,Be,an,Je)}}function Na(W,et,jt,Vt,Xt,Ie){N!==null&&Xt.isNodeMaterial&&N.setObject(W,Xt),W.onBeforeRender(Y,et,jt,Vt,Xt,Ie),W.modelViewMatrix.multiplyMatrices(jt.matrixWorldInverse,W.matrixWorld),W.normalMatrix.getNormalMatrix(W.modelViewMatrix),Xt.onBeforeRender(Y,et,jt,Vt,W,Ie),Xt.transparent===!0&&Xt.side===Zi&&Xt.forceSinglePass===!1?(Xt.side=Oi,Xt.needsUpdate=!0,Y.renderBufferDirect(jt,et,Vt,Xt,W,Ie),Xt.side=io,Xt.needsUpdate=!0,Y.renderBufferDirect(jt,et,Vt,Xt,W,Ie),Xt.side=Zi):Y.renderBufferDirect(jt,et,Vt,Xt,W,Ie),W.onAfterRender(Y,et,jt,Vt,Xt,Ie)}function Uo(W){let et=0;for(let jt of W)jt.texture!==null&&et++;return et}function Or(W,et,jt){et.isScene!==!0&&(et=$t);let Vt=_e.get(W),Xt=C.state.lights,Ie=C.state.shadowsArray,Ye=Xt.state.version,Le=te.getParameters(W,Xt.state,Ie,et,jt,C.state.lightProbeGridArray),Be=te.getProgramCacheKey(Le),Je=Vt.programs;Vt.environment=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?et.environment:null,Vt.fog=et.fog;let an=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap;Vt.envMap=J.get(W.envMap||Vt.environment,an),Vt.envMapRotation=Vt.environment!==null&&W.envMap===null?et.environmentRotation:W.envMapRotation,Je===void 0&&(W.addEventListener("dispose",En),Je=new Map,Vt.programs=Je,Vt.programVariants=new Map);let Se=Je.get(Be);if(Se!==void 0){if(Vt.currentProgram===Se&&Vt.lightsStateVersion===Ye)return Wi(W,Le),Se}else Le.uniforms=te.getUniforms(W),N!==null&&W.isNodeMaterial&&N.build(W,jt,Le),W.onBeforeCompile(Le,Y),Se=te.acquireProgram(Le,Be),Je.set(Be,Se),Vt.uniforms=Le.uniforms;let Ze=Vt.uniforms;return(!W.isShaderMaterial&&!W.isRawShaderMaterial||W.clipping===!0)&&(Ze.clippingPlanes=ce.uniform),Wi(W,Le),Vt.needsLights=vf(W),Vt.lightsStateVersion=Ye,Vt.needsLights&&(Ze.ambientLightColor.value=Xt.state.ambient,Ze.lightProbe.value=Xt.state.probe,Ze.sunLights.value=Xt.state.sun,Ze.sunLightShadows.value=Xt.state.sunShadow,Ze.directionalLights.value=Xt.state.directional,Ze.directionalLightShadows.value=Xt.state.directionalShadow,Ze.spotLights.value=Xt.state.spot,Ze.spotLightShadows.value=Xt.state.spotShadow,Ze.rectAreaLights.value=Xt.state.rectArea,Ze.ltc_1.value=Xt.state.rectAreaLTC1,Ze.ltc_2.value=Xt.state.rectAreaLTC2,Ze.pointLights.value=Xt.state.point,Ze.pointLightShadows.value=Xt.state.pointShadow,Ze.hemisphereLights.value=Xt.state.hemi,Ze.sunShadowMatrix.value=Xt.state.sunShadowMatrix,Ze.sunShadowCascade.value=Xt.state.sunShadowCascade,Ze.directionalShadowMatrix.value=Xt.state.directionalShadowMatrix,Ze.spotLightMatrix.value=Xt.state.spotLightMatrix,Ze.spotLightMap.value=Xt.state.spotLightMap,Ze.pointShadowMatrix.value=Xt.state.pointShadowMatrix),Vt.numLightProbeGrids=Uo(C.state.lightProbeGridArray),Vt.currentProgram=Se,Vt.uniformsList=null,Se}function An(W,et,jt,Vt,Xt){let Ie=_e.get(W),Ye=Ie.currentProgram.id+","+Vt+","+Xt,Le=Ie.programVariants.get(Ye);return Le===void 0?(Le=Or(W,et,jt),Ie.programVariants.set(Ye,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=Vt,Ie.toneMapping=Xt),Le}function Yc(W){if(W.uniformsList===null){let et=W.currentProgram.getUniforms();W.uniformsList=Aa.seqWithValue(et.seq,W.uniforms)}return W.uniformsList}function Wi(W,et){let jt=_e.get(W);jt.outputColorSpace=et.outputColorSpace,jt.batching=et.batching,jt.batchingColor=et.batchingColor,jt.instancing=et.instancing,jt.instancingColor=et.instancingColor,jt.instancingMorph=et.instancingMorph,jt.skinning=et.skinning,jt.morphTargets=et.morphTargets,jt.morphNormals=et.morphNormals,jt.morphColors=et.morphColors,jt.morphTargetsCount=et.morphTargetsCount,jt.numClippingPlanes=et.numClippingPlanes,jt.numIntersection=et.numClipIntersection,jt.vertexAlphas=et.vertexAlphas,jt.vertexTangents=et.vertexTangents,jt.toneMapping=et.toneMapping}function _f(W,et,jt,Vt,Xt){et.isScene!==!0&&(et=$t),ge.resetTextureUnits();let Ie=et.fog,Ye=Vt.isMeshStandardMaterial||Vt.isMeshLambertMaterial||Vt.isMeshPhongMaterial?et.environment:null,Le=z===null?Y.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Rn.workingColorSpace,Be=Vt.isMeshStandardMaterial||Vt.isMeshLambertMaterial&&!Vt.envMap||Vt.isMeshPhongMaterial&&!Vt.envMap,Je=J.get(Vt.envMap||Ye,Be),an=Vt.vertexColors===!0&&!!jt.attributes.color&&jt.attributes.color.itemSize===4,Se=!!jt.attributes.tangent&&(!!Vt.normalMap||Vt.anisotropy>0),Ze=!!jt.morphAttributes.position,wn=!!jt.morphAttributes.normal,un=!!jt.morphAttributes.color,bn=lr;Vt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(bn=Y.toneMapping);let ze=jt.morphAttributes.position||jt.morphAttributes.normal||jt.morphAttributes.color,vi=ze!==void 0?ze.length:0,We=_e.get(Vt),Mi=C.state.lights;if(Gt===!0&&(Yt===!0||W!==V)){let Zn=W===V&&Vt.id===P;ce.setState(Vt,W,Zn)}let Nn=!1,ei=!1;Vt.version===We.__version?We.needsLights&&We.lightsStateVersion!==Mi.state.version||Xt.isBatchedMesh&&We.batching===!1||!Xt.isBatchedMesh&&We.batching===!0||Xt.isBatchedMesh&&We.batchingColor===!0&&Xt._colorsTexture===null||Xt.isBatchedMesh&&We.batchingColor===!1&&Xt._colorsTexture!==null||Xt.isInstancedMesh&&We.instancing===!1||!Xt.isInstancedMesh&&We.instancing===!0||Xt.isSkinnedMesh&&We.skinning===!1||!Xt.isSkinnedMesh&&We.skinning===!0||Xt.isInstancedMesh&&We.instancingColor===!0&&Xt.instanceColor===null||Xt.isInstancedMesh&&We.instancingColor===!1&&Xt.instanceColor!==null||Xt.isInstancedMesh&&We.instancingMorph===!0&&Xt.morphTexture===null||Xt.isInstancedMesh&&We.instancingMorph===!1&&Xt.morphTexture!==null||We.envMap!==Je||Vt.fog===!0&&We.fog!==Ie||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ce.numPlanes||We.numIntersection!==ce.numIntersection)||We.vertexAlphas!==an||We.vertexTangents!==Se||We.morphTargets!==Ze||We.morphNormals!==wn||We.morphColors!==un||We.morphTargetsCount!==vi||We.numLightProbeGrids!==Uo(C.state.lightProbeGridArray)?Nn=!0:(We.outputColorSpace!==Le||We.toneMapping!==bn)&&(ei=!0):(Nn=!0,We.__version=Vt.version);let Yn=We.currentProgram;(Nn===!0||ei===!0)&&(Yn=ei===!0?An(Vt,et,Xt,Le,bn):Or(Vt,et,Xt),N&&Vt.isNodeMaterial&&N.onUpdateProgram(Vt,Yn,We));let _s=!1,ji=!1,Is=!1,Pn=Yn.getUniforms(),ui=We.uniforms;if(se.useProgram(Yn.program)&&(_s=!0,ji=!0,Is=!0),Vt.id!==P&&(P=Vt.id,ji=!0),_s||V!==W){se.buffers.depth.getReversed()&&W.reversedDepth!==!0&&(W._reversedDepth=!0,W.updateProjectionMatrix()),Pn.setValue(H,"projectionMatrix",W.projectionMatrix),Pn.setValue(H,"viewMatrix",W.matrixWorldInverse);let di=Pn.map.cameraPosition;di!==void 0&&di.setValue(H,Ot.setFromMatrixPosition(W.matrixWorld)),me.logarithmicDepthBuffer&&Pn.setValue(H,"logDepthBufFC",2/(Math.log(W.far+1)/Math.LN2)),(Vt.isMeshPhongMaterial||Vt.isMeshToonMaterial||Vt.isMeshLambertMaterial||Vt.isMeshBasicMaterial||Vt.isMeshStandardMaterial||Vt.isShaderMaterial)&&Pn.setValue(H,"isOrthographic",W.isOrthographicCamera===!0),V!==W&&(V=W,ji=!0,Is=!0)}if(We.needsLights&&(Mi.state.sunShadowMap.length>0&&Pn.setValue(H,"sunShadowMap",Mi.state.sunShadowMap,ge),Mi.state.directionalShadowMap.length>0&&Pn.setValue(H,"directionalShadowMap",Mi.state.directionalShadowMap,ge),Mi.state.spotShadowMap.length>0&&Pn.setValue(H,"spotShadowMap",Mi.state.spotShadowMap,ge),Mi.state.pointShadowMap.length>0&&Pn.setValue(H,"pointShadowMap",Mi.state.pointShadowMap,ge)),Xt.isSkinnedMesh){Pn.setOptional(H,Xt,"bindMatrix"),Pn.setOptional(H,Xt,"bindMatrixInverse");let Zn=Xt.skeleton;Zn&&(Zn.boneTexture===null&&Zn.computeBoneTexture(),Pn.setValue(H,"boneTexture",Zn.boneTexture,ge))}Xt.isBatchedMesh&&(Pn.setOptional(H,Xt,"batchingTexture"),Pn.setValue(H,"batchingTexture",Xt._matricesTexture,ge),Pn.setOptional(H,Xt,"batchingIdTexture"),Pn.setValue(H,"batchingIdTexture",Xt._indirectTexture,ge),Pn.setOptional(H,Xt,"batchingColorTexture"),Xt._colorsTexture!==null&&Pn.setValue(H,"batchingColorTexture",Xt._colorsTexture,ge));let ki=jt.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&ue.update(Xt,jt,Yn),(ji||We.receiveShadow!==Xt.receiveShadow)&&(We.receiveShadow=Xt.receiveShadow,Pn.setValue(H,"receiveShadow",Xt.receiveShadow)),(Vt.isMeshStandardMaterial||Vt.isMeshLambertMaterial||Vt.isMeshPhongMaterial)&&Vt.envMap===null&&et.environment!==null&&(ui.envMapIntensity.value=et.environmentIntensity),ui.dfgLUT!==void 0&&(ui.dfgLUT.value=ay()),ji){if(Pn.setValue(H,"toneMappingExposure",Y.toneMappingExposure),We.needsLights&&yf(ui,Is),Ie&&Vt.fog===!0&&ye.refreshFogUniforms(ui,Ie),ye.refreshMaterialUniforms(ui,Vt,Ft,Pt,C.state.transmissionRenderTarget[W.id]),We.needsLights&&We.numLightProbeGrids>0){let Zn=D,di=0;for(let Ki of C.state.lightProbeGridArray)Ki.texture!==null&&(Zn.textures[di]=Ki.texture,Zn.min[di]=Ki.boundingBox.min,Zn.max[di]=Ki.boundingBox.max,Zn.resolution[di]=Ki.resolution,di++);for(let Ki in Zn)Zn[Ki].length=di;ui.probesSH.value=Zn.textures,ui.probesMin.value=Zn.min,ui.probesMax.value=Zn.max,ui.probesResolution.value=Zn.resolution}Aa.upload(H,Yc(We),ui,ge)}if(Vt.isShaderMaterial&&Vt.uniformsNeedUpdate===!0&&(Aa.upload(H,Yc(We),ui,ge),Vt.uniformsNeedUpdate=!1),Vt.isSpriteMaterial&&Pn.setValue(H,"center",Xt.center),Pn.setValue(H,"modelViewMatrix",Xt.modelViewMatrix),Pn.setValue(H,"normalMatrix",Xt.normalMatrix),Pn.setValue(H,"modelMatrix",Xt.matrixWorld),Vt.uniformsGroups!==void 0){let Zn=Vt.uniformsGroups;for(let di=0,Ki=Zn.length;di<Ki;di++){let uo=Zn[di];Qe.update(uo,Yn),Qe.bind(uo,Yn)}}return Yn}function yf(W,et){W.ambientLightColor.needsUpdate=et,W.lightProbe.needsUpdate=et,W.sunLights.needsUpdate=et,W.sunLightShadows.needsUpdate=et,W.directionalLights.needsUpdate=et,W.directionalLightShadows.needsUpdate=et,W.pointLights.needsUpdate=et,W.pointLightShadows.needsUpdate=et,W.spotLights.needsUpdate=et,W.spotLightShadows.needsUpdate=et,W.rectAreaLights.needsUpdate=et,W.hemisphereLights.needsUpdate=et}function vf(W){return W.isMeshLambertMaterial||W.isMeshToonMaterial||W.isMeshPhongMaterial||W.isMeshStandardMaterial||W.isShadowMaterial||W.isShaderMaterial&&W.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(W,et,jt){let Vt=_e.get(W);Vt.__autoAllocateDepthBuffer=W.resolveDepthBuffer===!1,Vt.__autoAllocateDepthBuffer===!1&&(Vt.__useRenderToTexture=!1),_e.get(W.texture).__webglTexture=et,_e.get(W.depthTexture).__webglTexture=Vt.__autoAllocateDepthBuffer?void 0:jt,Vt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(W,et){let jt=_e.get(W);jt.__webglFramebuffer=et,jt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(W,et=0,jt=0){z=W,X=et,O=jt;let Vt=null,Xt=!1,Ie=!1;if(W){let Le=_e.get(W);if(Le.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(H.FRAMEBUFFER,Le.__webglFramebuffer),q.copy(W.viewport),mt.copy(W.scissor),St=W.scissorTest,se.viewport(q),se.scissor(mt),se.setScissorTest(St),P=-1;return}else if(Le.__webglFramebuffer===void 0)ge.setupRenderTarget(W);else if(Le.__hasExternalTextures)ge.rebindTextures(W,_e.get(W.texture).__webglTexture,_e.get(W.depthTexture).__webglTexture);else if(W.depthBuffer){let an=W.depthTexture;if(Le.__boundDepthTexture!==an){if(an!==null&&_e.has(an)&&(W.width!==an.image.width||W.height!==an.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(W)}}let Be=W.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ie=!0);let Je=_e.get(W).__webglFramebuffer;W.isWebGLCubeRenderTarget?(Array.isArray(Je[et])?Vt=Je[et][jt]:Vt=Je[et],Xt=!0):W.samples>0&&ge.useMultisampledRTT(W)===!1?Vt=_e.get(W).__webglMultisampledFramebuffer:Array.isArray(Je)?Vt=Je[jt]:Vt=Je,q.copy(W.viewport),mt.copy(W.scissor),St=W.scissorTest}else q.copy(Z).multiplyScalar(Ft).floor(),mt.copy(ct).multiplyScalar(Ft).floor(),St=Dt;if(jt!==0&&(Vt=k),se.bindFramebuffer(H.FRAMEBUFFER,Vt)&&se.drawBuffers(W,Vt),se.viewport(q),se.scissor(mt),se.setScissorTest(St),Xt){let Le=_e.get(W.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+et,Le.__webglTexture,jt)}else if(Ie){let Le=et;for(let Be=0;Be<W.textures.length;Be++){let Je=_e.get(W.textures[Be]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Be,Je.__webglTexture,jt,Le)}}else if(W!==null&&jt!==0){let Le=_e.get(W.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Le.__webglTexture,jt)}P=-1};function Fo(W){let et=_e.get(W);return(et.__readFormat!==W.format||et.__readType!==W.type)&&(et.__readFormat=W.format,et.__readType=W.type,et.__formatReadable=me.textureFormatReadable(W.format),et.__typeReadable=me.textureTypeReadable(W.type)),et}this.readRenderTargetPixels=function(W,et,jt,Vt,Xt,Ie,Ye,Le=0){if(!(W&&W.isWebGLRenderTarget)){fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=_e.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&Ye!==void 0&&(Be=Be[Ye],Array.isArray(Be)&&(Be=Be[0])),Be){se.bindFramebuffer(H.FRAMEBUFFER,Be);try{let Je=W.textures[Le],an=Je.format,Se=Je.type;W.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Le);let Ze=Fo(Je);if(Ze.__formatReadable===!1){fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=W.width-Vt&&jt>=0&&jt<=W.height-Xt&&H.readPixels(et,jt,Vt,Xt,Te.convert(an),Te.convert(Se),Ie)}finally{let Je=z!==null?_e.get(z).__webglFramebuffer:null;se.bindFramebuffer(H.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(W,et,jt,Vt,Xt,Ie,Ye,Le=0){if(!(W&&W.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=_e.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&Ye!==void 0&&(Be=Be[Ye],Array.isArray(Be)&&(Be=Be[0])),Be)if(et>=0&&et<=W.width-Vt&&jt>=0&&jt<=W.height-Xt){se.bindFramebuffer(H.FRAMEBUFFER,Be);let Je=W.textures[Le],an=Je.format,Se=Je.type;W.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Le);let Ze=Fo(Je);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,wn),H.bufferData(H.PIXEL_PACK_BUFFER,Ie.byteLength,H.STREAM_READ),H.readPixels(et,jt,Vt,Xt,Te.convert(an),Te.convert(Se),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let un=z!==null?_e.get(z).__webglFramebuffer:null;se.bindFramebuffer(H.FRAMEBUFFER,un);let bn=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await c0(H,bn,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,wn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ie),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(wn),H.deleteSync(bn),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(W,et=null,jt=0){let Vt=Math.pow(2,-jt),Xt=Math.floor(W.image.width*Vt),Ie=Math.floor(W.image.height*Vt),Ye=et!==null?et.x:0,Le=et!==null?et.y:0;ge.setTexture2D(W,0),H.copyTexSubImage2D(H.TEXTURE_2D,jt,0,0,Ye,Le,Xt,Ie),se.unbindTexture()},this.copyTextureToTexture=function(W,et,jt=null,Vt=null,Xt=0,Ie=0){let Ye,Le,Be,Je,an,Se,Ze,wn,un,bn=W.isCompressedTexture?W.mipmaps[Ie]:W.image;if(jt!==null)Ye=jt.max.x-jt.min.x,Le=jt.max.y-jt.min.y,Be=jt.isBox3?jt.max.z-jt.min.z:1,Je=jt.min.x,an=jt.min.y,Se=jt.isBox3?jt.min.z:0;else{let Pn=Math.pow(2,-Xt);Ye=Math.floor(bn.width*Pn),Le=Math.floor(bn.height*Pn),W.isDataArrayTexture?Be=bn.depth:W.isData3DTexture?Be=Math.floor(bn.depth*Pn):Be=1,Je=0,an=0,Se=0}Vt!==null?(Ze=Vt.x,wn=Vt.y,un=Vt.z):(Ze=0,wn=0,un=0);let ze=Te.convert(et.format),vi=Te.convert(et.type),We;et.isData3DTexture?(ge.setTexture3D(et,0),We=H.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(ge.setTexture2DArray(et,0),We=H.TEXTURE_2D_ARRAY):(ge.setTexture2D(et,0),We=H.TEXTURE_2D),se.activeTexture(H.TEXTURE0),se.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,et.flipY),se.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),se.pixelStorei(H.UNPACK_ALIGNMENT,et.unpackAlignment);let Mi=se.getParameter(H.UNPACK_ROW_LENGTH),Nn=se.getParameter(H.UNPACK_IMAGE_HEIGHT),ei=se.getParameter(H.UNPACK_SKIP_PIXELS),Yn=se.getParameter(H.UNPACK_SKIP_ROWS),_s=se.getParameter(H.UNPACK_SKIP_IMAGES);se.pixelStorei(H.UNPACK_ROW_LENGTH,bn.width),se.pixelStorei(H.UNPACK_IMAGE_HEIGHT,bn.height),se.pixelStorei(H.UNPACK_SKIP_PIXELS,Je),se.pixelStorei(H.UNPACK_SKIP_ROWS,an),se.pixelStorei(H.UNPACK_SKIP_IMAGES,Se);let ji=W.isDataArrayTexture||W.isData3DTexture,Is=et.isDataArrayTexture||et.isData3DTexture;if(W.isDepthTexture){let Pn=_e.get(W),ui=_e.get(et),ki=_e.get(Pn.__renderTarget),Zn=_e.get(ui.__renderTarget);se.bindFramebuffer(H.READ_FRAMEBUFFER,ki.__webglFramebuffer),se.bindFramebuffer(H.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let di=0;di<Be;di++)ji&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_e.get(W).__webglTexture,Xt,Se+di),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_e.get(et).__webglTexture,Ie,un+di)),H.blitFramebuffer(Je,an,Je+Ye,an+Le,Ze,wn,Ze+Ye,wn+Le,H.DEPTH_BUFFER_BIT,H.NEAREST);se.bindFramebuffer(H.READ_FRAMEBUFFER,null),se.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Xt!==0||W.isRenderTargetTexture||_e.has(W)){let Pn=_e.get(W),ui=_e.get(et);se.bindFramebuffer(H.READ_FRAMEBUFFER,b),se.bindFramebuffer(H.DRAW_FRAMEBUFFER,I);for(let ki=0;ki<Be;ki++)ji?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pn.__webglTexture,Xt,Se+ki):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pn.__webglTexture,Xt),Is?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ui.__webglTexture,Ie,un+ki):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ui.__webglTexture,Ie),Xt!==0?H.blitFramebuffer(Je,an,Je+Ye,an+Le,Ze,wn,Ze+Ye,wn+Le,H.COLOR_BUFFER_BIT,H.NEAREST):Is?H.copyTexSubImage3D(We,Ie,Ze,wn,un+ki,Je,an,Ye,Le):H.copyTexSubImage2D(We,Ie,Ze,wn,Je,an,Ye,Le);se.bindFramebuffer(H.READ_FRAMEBUFFER,null),se.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Is?W.isDataTexture||W.isData3DTexture?H.texSubImage3D(We,Ie,Ze,wn,un,Ye,Le,Be,ze,vi,bn.data):et.isCompressedArrayTexture?H.compressedTexSubImage3D(We,Ie,Ze,wn,un,Ye,Le,Be,ze,bn.data):H.texSubImage3D(We,Ie,Ze,wn,un,Ye,Le,Be,ze,vi,bn):W.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ie,Ze,wn,Ye,Le,ze,vi,bn.data):W.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ie,Ze,wn,bn.width,bn.height,ze,bn.data):H.texSubImage2D(H.TEXTURE_2D,Ie,Ze,wn,Ye,Le,ze,vi,bn);se.pixelStorei(H.UNPACK_ROW_LENGTH,Mi),se.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Nn),se.pixelStorei(H.UNPACK_SKIP_PIXELS,ei),se.pixelStorei(H.UNPACK_SKIP_ROWS,Yn),se.pixelStorei(H.UNPACK_SKIP_IMAGES,_s),Ie===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&H.generateMipmap(We),se.unbindTexture()},this.initRenderTarget=function(W){_e.get(W).__webglFramebuffer===void 0&&ge.setupRenderTarget(W)},this.initTexture=function(W){W.isCubeTexture?ge.setTextureCube(W,0):W.isData3DTexture?ge.setTexture3D(W,0):W.isDataArrayTexture||W.isCompressedArrayTexture?ge.setTexture2DArray(W,0):ge.setTexture2D(W,0),se.unbindTexture()},this.resetState=function(){X=0,O=0,z=null,se.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ws}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Rn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Rn._getUnpackColorSpace()}};var tn=(n,t=0,e=1)=>n<t?t:n>e?e:n,Nt=(n,t,e)=>n+(t-n)*e,hn=(n,t,e)=>{let i=tn((e-n)/(t-n));return i*i*(3-2*i)},je=(n,t=0)=>{let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},df=n=>{let t=n|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Fr=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return Nt(Nt(je(e,i),je(e+1,i),o),Nt(je(e,i+1),je(e+1,i+1),o),a)},Io=(n,t)=>Fr(n,t)*.6+Fr(n*2.3+7,t*2.3+3)*.28+Fr(n*5.1,t*5.1+9)*.12,Po=n=>120*Math.sin(n/1150)+42*Math.sin(n/340+1),Ia=n=>120/1150*Math.cos(n/1150)+42/340*Math.cos(n/340+1),ro=(n,t)=>{let e=r=>Math.hypot(1,Ia(r)),i=e(n),s=n+t;for(let r=0;r<3;r++){let o=e(s);s+=(t-(s-n)/6*(i+4*e((n+s)/2)+o))/o}return s},Y0=new Map,v=n=>{let t=Y0.get(n);if(!t){let e=new nn(n);t=[e.r,e.g,e.b],Y0.set(n,t)}return t},Q=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],ri=(n,t,e)=>[Nt(n[0],t[0],e),Nt(n[1],t[1],e),Nt(n[2],t[2],e)],ne=(n,t,e,i)=>[n.x+n.rx*t-n.rz*i,n.y+e,n.z+n.rz*t+n.rx*i],ut={x:0,y:0,z:0,rx:1,rz:0},He=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,i,s,r){if(!r){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=i[0]-t[0],h=i[1]-t[1],p=i[2]-t[2],f=a*p-l*h,u=l*c-o*p,d=o*h-a*c,x=Math.hypot(f,u,d)||1;r=[f/x,u/x,d/x]}this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],i[0],i[1],i[2]);for(let o=0;o<3;o++)this.n.push(r[0],r[1],r[2]),this.c.push(s[0],s[1],s[2])}quad(t,e,i,s,r,o){this.tri(t,e,i,r,o),this.tri(t,i,s,r,o)}squad(t,e,i,s,r,o,a,l,c){let h=[t,e,i,t,i,s],p=[r,o,a,r,a,l];for(let f=0;f<6;f++)this.p.push(...h[f]),this.n.push(...p[f]),this.c.push(...c)}up(t,e,i,s,r){(e[2]-t[2])*(i[0]-t[0])-(e[0]-t[0])*(i[2]-t[2])<0?this.quad(s,i,e,t,r):this.quad(t,e,i,s,r)}box(t,e,i,s,r,o,a,l,c){let h=(F,D,U)=>ne(t,F,D,U),p=h(e,s,a),f=h(i,s,a),u=h(i,r,a),d=h(e,r,a),x=h(e,s,o),m=h(i,s,o),g=h(i,r,o),E=h(e,r,o);this.quad(p,f,u,d,l),this.quad(m,x,E,g,l),this.quad(f,m,g,u,l),this.quad(x,p,d,E,l),this.quad(d,u,g,E,c||l)}gable(t,e,i,s,r,o,a,l,c){let h=(E,F,D)=>ne(t,E,F,D),p=(e+i)/2,f=h(e,s,a),u=h(i,s,a),d=h(p,s+r,a),x=h(e,s,o),m=h(i,s,o),g=h(p,s+r,o);this.quad(u,m,g,d,l),this.quad(x,f,d,g,l),this.tri(f,u,d,c),this.tri(m,x,g,c)}geo(){let t=new $n;return t.setAttribute("position",new mn(this.p,3)),t.setAttribute("normal",new mn(this.n,3)),t.setAttribute("color",new mn(this.c,3)),t}get empty(){return!this.p.length}},Js={city:{r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:["#7f8a64","#8a8871","#767f5e","#94907c"],lf:["#4f7d3a","#3f6d35","#5f8a44"],ex:[["temple",.12]]},plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:["#86a24c","#a7ad55","#6f9443","#c2b066","#7c9a48"],lf:["#4d8039","#3d6f33","#6a9447"],ex:[["cow",1.6],["temple",.12]]},deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:["#a39a5c","#b39c62","#8d9350","#a98a58","#94985a"],lf:["#5f8240","#73904a","#4f7338"],ex:[["turbine",.22],["rock",3],["cow",.6]]},hills:{r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:["#4f7d3c","#5d8a43","#467236","#6b8f4a","#58803f"],lf:["#2f6630","#3d7636","#4f8a3e","#2a5a2d"],ex:[["rock",4]]},coast:{r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:["#6f9a4a","#84a655","#5f8c42","#9aa862"],lf:["#3f7d3a","#569145","#357034"]},desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:["#d3b27a","#c9a66c","#dcbd88","#c59f65"],lf:["#8a8a48","#77803f"],ex:[["camel",1.2],["rock",1]]},south:{r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:["#6da045","#86b04e","#5d9040","#9bb45a","#6aa7a6"],lf:["#3f8038","#2f6e31","#579444"],ex:[["gopuram",.14],["cow",.8]]},east:{r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:["#4e7a38","#5a843f","#436d33","#658c46"],lf:["#2d6630","#387234","#4b8540","#25562a"]},kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:["#6e8e5a","#7fa05e","#5f8250","#9ab070","#6c8c50"],lf:["#2f5a3e","#3a6a44","#c8642e","#5e8a3e"],ex:[["rock",4]]},punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:["#e0c244","#e8cc4c","#7faf4a","#8fb855","#b8a060"],lf:["#4f7a3a","#5e8a3e","#6a9447"],ex:[["dome",.14],["cow",1.6,"#2c2b2e"]]},kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:["#4e9a4a","#5fae54","#3e8a44","#6bb05c"],lf:["#2f6e36","#3a7d3c","#5ea04a"],ex:[["church",.1],["temple",.08]]},creek:{r:0,l:1,far:30,lag:1,sea:0,tr:20,palm:.25,hs:.6,tw:1.2,fld:0,g:["#7e9468","#90997a","#6e8a5e","#a3a283"],lf:["#3f6e42","#4d7c48","#356238"],ex:[["mangrove",26],["salt",2.2],["flamingo",2.4],["pylon",.5]]},bhorghat:{r:120,l:-40,far:230,mt:330,tc:.85,sea:0,tr:200,palm:.02,hs:.3,tw:0,fld:0,wf:.6,rk:1,g:["#3f7a3c","#4c8a40","#357038","#5a9448","#468038"],lf:["#2a6230","#357236","#478a3c","#245628"],ex:[["rock",6,"#4a4e4c"],["banana",.8]]},maval:{r:24,l:3,far:130,mt:170,tc:.9,sea:0,lag:.9,tr:46,palm:.05,hs:1.8,tw:0,fld:.95,g:["#6cb848","#86cc5c","#5aa844","#9ad468","#78c070"],lf:["#3e7e38","#4f8f42","#356f30"],ex:[["buffalo",1.6],["banana",.8],["temple",.1],["paddy",3]]},fort:{r:34,l:14,far:90,mt:240,tc:1,sea:0,tr:34,palm:.02,hs:1.2,tw:0,fld:.35,g:["#a29e5c","#8f9850","#b3a468","#7f9048","#97935a"],lf:["#6a7e40","#5f7a3a","#7a8c4a"],ex:[["fort",.42],["rock",6,"#5c584e"],["sheep",.6],["cow",.5]]},cane:{r:3,l:2.5,far:24,sea:0,tr:24,palm:.1,hs:2,tw:0,fld:1,g:["#78ae44","#8cbc52","#689c3a","#9cc65e","#a08a5a"],lf:["#4d8039","#5f9040","#3f7434"],ex:[["cane",11],["mill",.1],["cow",1.2],["banana",1],["bullock",.4]]},vine:{r:14,l:8,far:50,mt:110,tc:.95,sea:0,tr:20,palm:.04,hs:1.5,tw:0,fld:.8,g:["#a4a65c","#8ca04e","#b49a62","#7c9448"],lf:["#5a8238","#4f7a34","#6c9444"],ex:[["vine",13],["onionshed",.5],["rock",1]]},onion:{r:7,l:6,far:34,mt:40,tc:.8,sea:0,tr:14,palm:0,hs:1.5,tw:0,fld:.9,g:["#b48e5a","#c2a06c","#8f9c50","#a5845a","#7c944c"],lf:["#75843f","#68803a","#86904c"],ex:[["turbine",.45],["onionshed",.7],["sheep",1.3],["onionrow",6],["rock",2]]},jambha:{r:16,l:20,far:60,sea:0,tr:58,palm:.38,hs:1.8,tw:0,fld:.2,g:["#b5623a","#a85632","#c0744a","#8c8a48","#9c5230"],lf:["#2f6a36","#3f7c3c","#4f8c42"],ex:[["rock",7,"#7c4028"],["laterite",2.2],["temple",.12]]},cotton:{r:2.5,l:2,far:14,sea:0,tr:20,palm:.03,hs:1.4,tw:0,fld:1,g:["#5e5142","#6c5c4a","#7c8a4a","#54483a","#8a9452"],lf:["#5f8240","#6f8f48","#4f7438"],ex:[["cotton",12],["banana",1.2],["cow",1],["bullock",.6]]},works:{r:3,l:2,far:30,mt:40,tc:.8,sea:0,tr:24,palm:.06,hs:1.5,tw:2.2,fld:0,g:["#8f907a","#9c9a86","#7f8a68","#a5a08e"],lf:["#4f7d3a","#5f8a44","#43703a"],ex:[["factory",2.6],["wtank",.6],["pylon",.5]]},beach:{r:0,l:14,far:50,sea:1,tr:40,palm:.95,hs:1.2,tw:0,fld:0,g:["#e2cf9c","#d8c48c","#a8b066","#e6d6a8"],lf:["#3f8a3a","#569145","#357034"],ex:[["fboat",2.6],["seafort",.1],["trawler",.5]]},estuary:{r:0,l:0,far:40,sea:1,lag:1,est:1,tr:0,palm:.5,hs:0,tw:0,fld:0,g:["#7e9468","#8c9a72"],lf:["#3f6e42"],ex:[["trawler",1.6],["seafort",.04]]},mango:{r:14,l:18,far:70,sea:0,tr:20,palm:.25,hs:1.4,tw:0,fld:.2,g:["#a8663c","#8c9a48","#b4724a","#7e9040"],lf:["#2f6a36","#3a7438","#4a8240"],ex:[["mangorow",6],["laterite",1.4],["crates",1],["rock",2,"#7c4028"]]},tirth:{r:3,l:3,far:30,sea:0,lag:1,tr:26,palm:.1,hs:5,tw:0,fld:.2,g:["#98a060","#a8a46c","#8a9654","#b0a67a"],lf:["#3f7a36","#4f8a3e","#5f8a44"],ex:[["ghats",1.7],["temple",1.4],["deepmala",.9]]},caves:{r:26,l:16,far:70,mt:190,tc:1,sea:0,tr:26,palm:.02,hs:.7,tw:0,fld:.2,g:["#a09a5e","#8e944e","#b0a068","#7e8a48"],lf:["#6a7e40","#5f7a3a","#4f7a3a"],ex:[["cave",.6],["rock",7,"#57534a"],["sheep",.4]]},straw:{r:34,l:26,far:130,mt:170,tc:.7,sea:0,tr:60,pop:.45,palm:0,hs:1.4,tw:0,fld:.5,rk:1,g:["#7ea84a","#8a6a44","#8eb458","#6a9440"],lf:["#3f7438","#4e8444","#356a34"],ex:[["strawrow",7],["poly",1.4],["stall",.9],["rock",1,"#57534a"]]},kaas:{r:10,l:2,vl:1,far:120,mt:240,tc:1,sea:0,tr:4,palm:0,hs:.1,tw:0,fld:0,rk:1,g:["#8e9c56","#a09a5a","#7e9450"],lf:["#5f7a3a","#6a7e40"],ex:[["flowers",12],["rock",9,"#4e4a46"],["cow",.4]]},raja:{r:24,l:14,far:70,mt:150,tc:1,sea:0,tr:24,palm:.05,hs:2.4,tw:0,fld:.45,g:["#a2a45e","#8a9a50","#b0a266","#7c9248"],lf:["#4f7a36","#5f8a44","#456f34"],ex:[["wada",.8],["buruj",1],["deepmala",.5],["fort",.5],["temple",.4]]},rajwada:{r:22,l:4,far:60,mt:60,tc:.4,sea:0,lag:1,tr:9,palm:.2,hs:2,tw:0,fld:0,g:["#d6b684","#c8a872","#dcbe90","#bfa068"],lf:["#8a8e4c","#75803f"],ex:[["lakepalace",.3],["palace",.35],["chhatri",1.4],["camel",1.2],["rock",2,"#a88660"]]},tiger:{r:22,l:14,far:90,sea:0,tr:170,palm:.02,hs:.05,tw:0,fld:0,g:["#8e9246","#a49a50","#7a8a40","#b0a058"],lf:["#3e6a32","#4f7a38","#6a8a40","#35602e"],ex:[["bamboo",5],["chital",1],["tigers",.35],["safari",.5],["rock",3,"#6a6456"]]},chai:{r:78,l:-14,far:170,mt:230,sea:0,tr:26,pop:.35,palm:0,hs:.6,tw:0,fld:0,g:["#5fa848","#4f9a3e","#6cb850","#458e3a"],lf:["#3a7a3a","#4a8a44","#7ea47a"],ex:[["tearow",24],["teafac",.16],["rock",1]]},shola:{r:58,l:22,far:160,mt:190,sea:0,tr:8,palm:0,hs:.1,tw:0,fld:0,g:["#a8b45a","#98ac50","#b8c268","#8ea04a"],lf:["#2c5a34","#36683a"],ex:[["sholawood",5],["toda",.4],["buffalo",.8],["rock",2,"#8a8878"]]},darj:{r:95,l:-60,far:330,mt:620,sn:330,sea:0,tr:80,pine:.65,palm:0,hs:1.2,tw:0,fld:0,g:["#4f8e48","#5c9e4c","#457f42","#64a854"],lf:["#2c5a3c","#386a44","#4f8a4a"],ex:[["tearow",13],["flags",.7],["rock",2]]},deodar:{r:88,l:-30,far:270,mt:420,sn:300,sea:0,tr:190,pine:.93,palm:0,hs:.1,tw:0,fld:0,g:["#5e8a52","#6a9858","#4f7e4a","#86a060"],lf:["#28543a","#326444","#5a8a4a"],ex:[["hutk",1.6],["rock",5,"#8a8c88"]]},garhwal:{r:125,l:4,far:330,mt:520,sn:430,lag:1,sea:0,tr:56,pine:.55,palm:0,hs:.4,tw:0,fld:0,g:["#8a9458","#9aa05a","#7a8a50","#a8985e"],lf:["#4a6e46","#5a7e4a","#7a9450"],ex:[["terrace",4],["hutk",.8],["temple",.25],["rock",8,"#8e887a"]]},aravli:{r:42,l:18,far:80,mt:150,tc:.15,sea:0,tr:15,palm:0,hs:.8,tw:0,fld:.1,g:["#b89a6a","#a8906a","#c4a878","#9c8458"],lf:["#7e8646","#8a8e4c","#6e7a40"],ex:[["rock",13,"#a07c5c"],["fort",.22],["chhatri",.25],["camel",.6],["sheep",.6]]},satpura:{r:52,l:24,far:120,mt:260,tc:1,sea:0,tr:125,palm:.02,hs:.3,tw:0,fld:.1,wf:.12,g:["#8e8440","#a4683c","#7e8a40","#b05e40"],lf:["#5e7a34","#7e8a3a","#4f6e30"],ex:[["rock",12,"#b05e40"],["bamboo",2.6],["chital",.4]]},araku:{r:80,l:-18,far:165,mt:220,sea:0,tr:90,palm:.05,hs:.8,tw:0,fld:.25,wf:.1,g:["#6e9a44","#8a6a3e","#7eaa4c","#a8643e"],lf:["#3e7038","#4e8044","#5e9048"],ex:[["niger",6],["banana",2],["cow",1],["rock",2]]},hampi:{r:12,l:9,far:40,mt:40,sea:0,tr:16,palm:.55,hs:1,tw:0,fld:.7,g:["#a8a052","#7eb04c","#b8925e","#8aa04a"],lf:["#3f7a3a","#5a8a40","#6e8040"],ex:[["boulders",9],["mandapa",.4],["banana",4],["cow",.6],["bullock",.3]]},khasi:{r:26,l:3,vl:1,far:170,mt:230,tc:.95,wf:.6,sea:0,tr:75,pine:.45,palm:0,hs:.6,tw:0,fld:0,g:["#58a04c","#68b054","#4c9444","#7cc062"],lf:["#2f6640","#35703a","#4a8a48"],ex:[["monolith",.8],["rock",5,"#6e746e"]]},cape:{r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:["#c9b48a","#b8a478","#a8966a","#9aa066"],lf:["#3f7a3a","#4f8a44"],ex:[["rock",7]]}},o1={rcity:"city",rplains:"plains",rdeccan:"deccan",rcoast:"coast",rghat:"hills",rdesert:"desert",rsouth:"south",rtemple:"deccan",rnarmada:"plains",rforest:"east",rkerala:"kerala",rkashmir:"kashmir",rcreek:"creek",rbhorghat:"bhorghat",rmaval:"maval",rfort:"fort",rcane:"cane",rvine:"vine",ronion:"onion",rjambha:"jambha",rcotton:"cotton",rworks:"works",rbeach:"beach",restuary:"estuary",rmango:"mango",rtirth:"tirth",rcaves:"caves",rstraw:"straw",rkaas:"kaas",rraja:"raja",rrajwada:"rajwada",rtiger:"tiger"},cy=(n,t)=>({...Js[n],ex:[],...t}),fi=(n,t,...e)=>{for(let i of e)Js[i]=cy(n,t)};fi("city",{},"wcity","mumbai");fi("coast",{hs:1.2},"ocean","subsea");Js.ocean.oc=1;fi("kashmir",{pop:0,g:["#6e9a50","#7ea44e","#8eb45e","#6e9a48"],lf:["#2f5a3a","#3a6a3e","#4f8a3e"],ex:[["rock",3],["church",.06]]},"alpine");fi("kashmir",{pine:.35,pop:.1,tr:40,hs:.4,g:["#6e7a62","#7e8a6a","#8e967a","#a49e88"],ex:[["rock",8]]},"mount","pass");fi("kashmir",{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:["#b8a47a","#c2ae82","#a8986e","#b4a276"],ex:[["rock",8]]},"plateau","leh","lahaul","barren");fi("desert",{r:14,l:14,far:30,g:["#f0f4f8","#e6eef6","#dce8f2","#eef4fa"],tr:0,hs:0,ex:[["rock",1.5,"#c9dbe8"]]},"polar");fi("desert",{r:26,l:22,far:60,g:["#e2b474","#e8be80","#deb070","#d8a866"],tr:2,hs:0,ex:[["camel",1.4]]},"dunes");fi("desert",{ex:[["camel",1.4]]},"jodhpur");fi("desert",{palm:.8,tr:10,tw:1.5,g:["#e0c894","#e6d0a0","#dcc490","#d2b884"]},"gulf");fi("desert",{mt:150,tc:1,tr:5,g:["#c88a5a","#d2966a","#dca676","#bc7e52"],ex:[["rock",5]]},"mesa");fi("desert",{tr:12,g:["#c0663a","#c8703e","#d2804a","#a85834"],ex:[["rock",3]]},"outback");fi("desert",{tr:14,g:["#c8b46a","#d2be72","#c4b066","#dcc880"],lf:["#7f8a42","#6f7f3a"]},"savanna");fi("desert",{g:["#c8946a","#d2a070","#dcac7c","#bc8a5e"],tr:8},"kalahari");fi("south",{palm:.85,fld:.9,g:["#8fb458","#a8c46a","#7ea04a","#c9b07a"]},"nile");fi("south",{palm:.3,g:["#6da045","#7cc453","#6ab0b8","#8fd068"]},"paddy");fi("plains",{palm:0,ex:[["church",.1],["cow",1.6]],g:["#8eb45e","#a8c46a","#d8cc68","#7ea44e"]},"euro");fi("plains",{palm:0,tr:8,g:["#e2c860","#d8bc56","#8eb45e","#c8b05e"],ex:[["cow",1.6]]},"prairie");fi("plains",{palm:0,tr:4,hs:.5,fld:0,g:["#9aa460","#a8b06a","#b8b878","#98a05e"],ex:[["cow",1]]},"steppe");fi("coast",{palm:.15,g:["#a8a46a","#b8b47a","#c8bc86","#9a9a62"],lf:["#5f7a42","#4f6a3a"]},"med");fi("east",{palm:.35,tr:200,g:["#2e6a36","#3e8a3e","#2e7a34","#4e9a44"]},"jungle");fi("east",{pine:.85,palm:0,tr:170,g:["#4e6e50","#5e7e5a","#6e8a64","#4e6e4e"]},"taiga");var pd={mum:{g:["#8a8a72","#7f8668","#94907c"]},sub:{tw:6},pun:{hs:2},del:{tr:26,g:["#a09470","#8f8c66","#b0a27c"]},jai:{r:7,l:5,mt:120,far:40,tr:9,g:["#c8a47e","#b89670","#d0b088"]},kol:{tr:26,palm:.3,lag:0},blr:{tr:40,lf:["#3f7a3a","#4e9048","#a878c8"],tw:3},che:{palm:.75,tr:28},hyd:{r:8,l:7,tr:20,ex:[["boulders",2.2],["temple",.06]]},baz:{tr:26,hs:4}};for(let n in pd)Js["ct"+n]={...Js.city,tw:0,hs:0,tr:18,cty:1,ct:n,...pd[n]};Js.city.cty=1;for(let n of["chai","shola","darj","deodar","garhwal","aravli","satpura","araku","hampi","khasi",...Object.keys(pd).map(t=>"ct"+t)])o1["r"+n]=n;for(let n in Js)for(let t of["cty","vl","rk","est","oc","mt","tc","lag","pine","pop","wf"])Js[n][t]=Js[n][t]||0;var ly=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900];{let n="lights_fragment_begin",t="vDirectionalShadowCoord[ i ] ) : 1.0;";if(!_n[n].includes(t))throw new Error("v71 shadow join");_n[n]=_n[n].replace(t,t+`
		#if ( UNROLLED_LOOP_INDEX == 0 ) && ( NUM_DIR_LIGHT_SHADOWS > 1 )
		if ( receiveShadow ) { vec2 q71 = abs( vDirectionalShadowCoord[ 0 ].xy / vDirectionalShadowCoord[ 0 ].w - .5 ) * 2.; float w71 = smoothstep( .84, .97, max( q71.x, q71.y ) );
			if ( w71 > 0. ) directLight.color *= mix( 1., getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowIntensity, directionalLightShadows[ 1 ].shadowBias, directionalLightShadows[ 1 ].shadowRadius, vDirectionalShadowCoord[ 1 ] ), w71 ); }
		#endif`)}var Hn=120,Qn=8,ns=23,Xn=3.5,lo=6.4,yi=null,Do=.7,cd=1.6,Ai=.5,qc=n=>n<.1?Nt(1.4,cd,n/.1):n<.76?cd:cd*Math.pow(Math.max(0,1-Math.pow((n-.76)/.24,2.5)),1/2.1),Z0=n=>{let t=n.length,e=[],i=[],s=[];for(let r=0;r<t-1;r++)e.push(n[r+1][0]-n[r][0]),i.push((n[r+1][1]-n[r][1])/e[r]);for(let r=0;r<t;r++)s.push(r===0?i[0]:r===t-1?i[t-2]:i[r-1]*i[r]<=0?0:2*i[r-1]*i[r]/(i[r-1]+i[r]));return r=>{let o=0;for(;o<t-2&&n[o+1][0]<r;)o++;let a=tn((r-n[o][0])/e[o]),l=a*a,c=l*a;return n[o][1]*(2*c-3*l+1)+e[o]*s[o]*(c-2*l+a)+n[o+1][1]*(3*l-2*c)+e[o]*s[o+1]*(c-l)}},ur=[[0,1],[.4,.985],[.7,.9],[.88,.74],[.97,.56],[1,.42]],oo=[[0,1],[.3,.985],[.55,.9],[.75,.76],[.9,.58],[.98,.43],[1,.36]],hy={duck:{L:8.5,top:[[0,1],[.25,.965],[.5,.83],[.7,.65],[.85,.5],[.95,.4],[1,.31]],wid:oo},arrow:{L:9.5,top:[[0,1],[.25,.95],[.5,.8],[.75,.58],[.93,.4],[1,.3]],wid:oo},bullet:{L:5,top:[[0,1],[.3,.975],[.6,.87],[.8,.72],[.93,.55],[1,.38]],wid:ur},swan:{L:10.2,top:[[0,1],[.18,.96],[.36,.8],[.52,.6],[.68,.46],[.85,.37],[.96,.31],[1,.28]],wid:oo},beak:{L:9,top:[[0,1],[.12,1.02],[.3,.97],[.48,.82],[.63,.63],[.8,.49],[.93,.4],[1,.3]],wid:oo},wedge:{L:6.5,top:[[0,1],[.3,.9],[.65,.69],[.85,.53],[.95,.43],[1,.32]],wid:ur},needle:{L:10.5,top:[[0,1],[.25,.95],[.5,.81],[.72,.63],[.9,.46],[1,.33]],wid:oo},shovel:{L:8,top:[[0,1],[.15,.98],[.32,.86],[.48,.66],[.62,.54],[.85,.44],[.96,.36],[1,.29]],wid:oo},orca:{L:7,top:[[0,1],[.25,1],[.55,.9],[.78,.7],[.92,.5],[1,.34]],wid:ur},vb:{L:5.466,top:[[0,1],[.12,.99],[.26,.935],[.386,.86],[.55,.71],[.71,.534],[.8,.485],[.91,.41],[.97,.34],[1,.27]],wid:[[0,1],[.4,.975],[.6,.9],[.75,.78],[.9,.63],[1,.5]]},blunt:{L:4.2,top:[[0,1],[.4,.98],[.7,.86],[.88,.7],[.97,.55],[1,.44]],wid:ur},slope:{L:5,top:[[0,1],[.3,.88],[.65,.68],[.9,.52],[1,.38]],wid:ur},dome:{L:5.4,top:[[0,1],[.35,.98],[.65,.84],[.85,.64],[.95,.5],[1,.38]],wid:ur},box:{L:2.6,top:[[0,1],[.5,.97],[.8,.86],[.94,.7],[1,.52]],wid:[[0,1],[.5,.985],[.8,.93],[.95,.8],[1,.62]]},chin:{L:4.4,top:[[0,1],[.25,.97],[.5,.8],[.72,.56],[.92,.44],[1,.34]],wid:ur},aero:{L:6.6,top:[[0,1],[.3,.97],[.6,.82],[.82,.62],[.95,.45],[1,.34]],wid:oo},prow:{L:5,top:[[0,1],[.3,.93],[.6,.74],[.85,.5],[1,.34]],wid:oo},visor:{L:3.4,top:[[0,1],[.45,.985],[.72,.88],[.9,.7],[.98,.54],[1,.44]],wid:ur},step:{L:5.8,top:[[0,1],[.15,.98],[.34,.82],[.5,.64],[.75,.55],[.92,.46],[1,.36]],wid:ur},arc:{L:6,top:[[0,1],[.35,.95],[.65,.77],[.88,.54],[1,.35]],wid:ur}};function fy(n,t,e){let i=hy[n];if(ns=t?25:23,Xn=e?4.2:3.5,lo=i?i.L:6.4,yi=null,!i)return;let s=Z0(i.top),r=Z0(i.wid),o=a=>{for(let l=0;l<1;l+=.005)if(s(l)<a)return Math.asin(l)*2/Math.PI;return .8};yi={top:s,wid:r,ls:tn(lo/5.2,1,1.75),w:[Math.max(.1,o(.965)-.02),Math.min(.8,o(lo<4.5?.78:.7))]}}var Bi=(n,t)=>{let e=n<=1?n:2-n,i=n<=1?1:-1,s=t*t,r=yi?Math.sin(t*Math.PI/2):0,o=Xn*(yi?yi.top(r):Math.pow(1-Math.pow(t*.93,2.35),.53)),a=.16*s*s;return[i*qc(e)*(yi?yi.wid(r):Math.pow(1-Math.pow(t*.94,2.9),.42)),Ai+a+e*(o-a)]};function gf(n){let t=n.g.map(([i,s])=>[i,v(s)]),e=(n.bands||[]).map(([i,s,r])=>[i,i+s,v(r)]);return i=>{for(let a of e)if(i>=a[0]&&i<a[1])return a[2];let s=0;for(;s<t.length-1&&t[s+1][0]<=i;)s++;let r=t[s],o=t[Math.min(s+1,t.length-1)];return ri(r[1],o[1],o[0]>r[0]?tn((i-r[0])/(o[0]-r[0])):0)}}function of(n,t){let e=[0,.05,.1,md,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(let[i]of n.g)e.push(1-i);for(let[i,s]of n.bands||[])e.push(1-i,1-i-s);if(t){e.push(.2,.5);for(let i=1;i<24;i++)e.push(i/24);for(let i=0;i<34;i++)e.push(.7+i*.0088)}return e.filter(i=>i>=0&&i<=1).sort((i,s)=>i-s).filter((i,s,r)=>!s||i-r[s-1]>.004)}function Gn(n,t,e,i,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,p=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),d=Math.sin(p),x=Math.cos(p),m=i+f*r,g=s+u*r,E=i+d*r,F=s+x*r;n.squad([t,m,g],[e,m,g],[e,E,F],[t,E,F],[0,f,u],[0,f,u],[0,d,x],[0,d,x],a),l&&(n.tri([e,i,s],[e,E,F],[e,m,g],l),n.tri([t,i,s],[t,m,g],[t,E,F],l))}}function Vn(n,t,e,i,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,p=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),d=Math.sin(p),x=Math.cos(p),m=t+u*r,g=e+f*r,E=t+x*r,F=e+d*r;n.squad([m,i,g],[m,s,g],[E,s,F],[E,i,F],[u,0,f],[u,0,f],[x,0,d],[x,0,d],a),n.tri([t,s,e],[E,s,F],[m,s,g],l)}}function dr(n,t,e,i,s){let r=(a,l)=>[a,l[1],l[0]],o=0;for(let a=0;a<4;a++){let l=i[a],c=i[(a+1)%4];o+=l[0]*c[1]-c[0]*l[1]}o>0&&(i=[...i].reverse()),n.quad(...i.map(a=>r(e,a)),s),n.quad(...[...i].reverse().map(a=>r(t,a)),s);for(let a=0;a<4;a++){let l=i[a],c=i[(a+1)%4];n.quad(r(t,l),r(t,c),r(e,c),r(e,l),s)}}var pr=.46,Ys=1.3,md=.16;function uy(n){let t=new He,e=v("#a9b1bb"),i=v("#5d6672"),s=v("#14181d"),r=v("#8b949f");if(Gn(t,-.8,.8,0,0,.085,8,i,null),n>20)for(let o of[-.42,.3])Gn(t,o,o+.12,0,0,.3,n,r,v("#777f8a"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Gn(t,...a(.765,.8),0,0,pr+.032,n,e),Gn(t,...a(.8,.93),0,0,pr,n,e,e),Gn(t,...a(.93,.938),0,0,pr*.83,n,i);for(let l=0;l<6;l++){let c=l/6*6.2832;Gn(t,...a(.938,.946),Math.sin(c)*.255,Math.cos(c)*.255,.062,n>20?8:5,s)}Gn(t,...a(.938,.975),0,0,.15,n>20?12:6,r)}return t}function dy(n){let t=new He,e=v("#4b5461"),i=v("#7a8491"),s=v("#1b2026"),r=v("#c9962e"),o=n?14:6;for(let a of[1,-1]){let l=(h,p)=>a>0?[h,p]:[-p,-h],c=(h,p,f,u)=>dr(t,...l(h,p),f,u);c(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],e);for(let h of[1,-1]){let p=f=>f.map(u=>[u[0]*h,u[1]]);c(1.04,1.17,p([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),e),c(1.04,1.17,p([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),e),c(1.06,1.15,p([[.5,.46],[.5,.56],[Ys,.53],[Ys,.4]]),i),Gn(t,...l(.99,1.17),pr,h*Ys,.145,o,e,i),Gn(t,...l(1.17,1.2),pr,h*Ys,.085,o,i,s);for(let f=0;f<(n?4:2);f++)Vn(t,a*1.1,h*Ys,.6+f*.05,.63+f*.05,.095,o,f%2?i:r);t.box(ut,...l(.7,1),.86,.98,h*1.74-.05,h*1.74+.05,e),n&&t.box(ut,...l(.8,.9),.08,.5,h*1.86-.025,h*1.86+.025,s)}for(let h=0;h<4;h++)Vn(t,a*1.02,0,.64+h*.09,.715+h*.09,h%2?.24:.27,o,s);Gn(t,...l(1.17,1.2),.54,-.42,.05,8,i),t.box(ut,...l(1.18,1.25),.6,.66,-.95,.25,r),t.box(ut,...l(1.17,1.23),.58,.68,.25,.75,i)}t.box(ut,-1.04,1.04,.46,.7,-.28,.28,e);for(let a of[1,-1])t.box(ut,-.62,.28,.28,.66,a*.72-.24,a*.72+.24,s),t.box(ut,.3,.66,.4,.66,a*.86-.12,a*.86+.12,i);return t}function J0(n,t,e){let i=new He,s=new He,r=new He,o=new He,a=new He,l=new He,c=new He,h=new He,p=[],f=[],u=[],d=n.vb?()=>[1,1,1]:gf(n),x=-ns/2,m=ns/2,g=t?x+lo:x,E=of(n,!1),F=.2,D=v("#b9bfc8"),U=v("#12181f"),C=v("#0b1016"),S=v("#59616b"),T=it=>it>.93&&!n.rf?ri(d(1-it),D,.55):d(1-it),$=E.reduce((it,zt)=>Math.abs(zt-md)<Math.abs(it-md)?zt:it,9),Y=Ai+$*Xn,B=[t?g+2.45:x+4,m-4],N=B.map(it=>[it-2.02,it+2.02]),k=it=>g-lo*Math.sin(it*Math.PI/2),b=it=>[...it,...it.slice(0,-1).reverse().map(zt=>2-zt)],I=(it,zt)=>{let Gt=Bi(tn(it-.004,0,2),zt),Yt=Bi(tn(it+.004,0,2),zt),Ht=Yt[1]-Gt[1],Ot=Gt[0]-Yt[0],Zt=0,$t=Math.hypot(Ht,Ot)||1;if(Ht/=$t,Ot/=$t,zt>0){let Ct=Math.min(1,zt+.02),H=Math.max(0,zt-.02),Wt=Bi(it,Ct),ie=Bi(it,H),me=k(Ct)-k(H)||-.01;Zt=-(Ht*(Wt[0]-ie[0])+Ot*(Wt[1]-ie[1]))/me}let kt=Math.hypot(Ht,Ot,Zt)||1;return[Ht/kt,Ot/kt,Zt/kt]};{let it=b(E),zt=t?g:x+F,Gt=m-F;for(let Ot=0;Ot<it.length-1;Ot++){let Zt=Bi(it[Ot],0),$t=Bi(it[Ot+1],0),kt=(it[Ot]+it[Ot+1])/2,Ct=kt<=1?kt:2-kt,H=I(it[Ot],0),Wt=I(it[Ot+1],0);for(let[ie,me]of Ct<$?[[zt,N[0][0]],[N[0][1],N[1][0]],[N[1][1],Gt]]:[[zt,Gt]])me>ie&&i.squad([Zt[0],Zt[1],ie],[$t[0],$t[1],ie],[$t[0],$t[1],me],[Zt[0],Zt[1],me],H,Wt,Wt,H,T(Ct))}let Yt=(Ot,Zt,$t,kt,Ct)=>{let H=e?5:3,Wt=Ae=>{let _e=Ae/H*Math.PI/2,ge=1-Math.cos(_e),J=Math.sin(_e);return ie.map(L=>{let Lt=Bi(L,$t),fe=I(L,$t),te=Math.hypot(fe[0],fe[1])||1,ye=fe[0]/te,Me=fe[1]/te;return{p:[Lt[0]-ye*kt*ge,Math.max(Ai,Lt[1]-Me*kt*ge),Ot+Zt*kt*J],n:[ye*Math.cos(_e),Me*Math.cos(_e),Zt*J]}})},ie=$t?b(of(n,!0)):it,me=Wt(0);for(let Ae=1;Ae<=H;Ae++){let _e=Wt(Ae);for(let ge=0;ge<ie.length-1;ge++){let J=(ie[ge]+ie[ge+1])/2,L=Ct(J<=1?J:2-J),Lt=me[ge],fe=me[ge+1],te=_e[ge+1],ye=_e[ge];Zt>0?i.squad(Lt.p,fe.p,te.p,ye.p,Lt.n,fe.n,te.n,ye.n,L):i.squad(ye.p,te.p,fe.p,Lt.p,ye.n,te.n,fe.n,Lt.n,L)}me=_e}let se=ie.length-1;for(let Ae=0;Ae<se/2;Ae++){let _e=me[Ae].p,ge=me[Ae+1].p,J=me[se-Ae-1].p,L=me[se-Ae].p,Lt=(ie[Ae]+ie[Ae+1])/2,fe=Ct(Lt);Zt>0?i.quad(L,_e,ge,J,fe,[0,0,1]):i.quad(_e,L,J,ge,fe,[0,0,-1])}},Ht=Ot=>Q(T(Ot),.8);if(Yt(m-F,1,0,F,Ht),!t)Yt(x+F,-1,0,F,Ht);else{let Ot=b(of(n,e)),Zt=Ot.length-1,$t=Ot.map(kt=>{let Ct=Bi(kt,1);return{p:[Ct[0],Ct[1],k(1)],n:I(kt,1)}});for(let kt=0;kt<Zt/2;kt++){let Ct=$t[kt],H=$t[kt+1],Wt=$t[Zt-kt-1],ie=$t[Zt-kt];i.squad(Ct.p,ie.p,Wt.p,H.p,Ct.n,ie.n,Wt.n,H.n,d(1-(Ot[kt]+Ot[kt+1])/2))}}}let X=(it,zt,Gt,Yt,Ht)=>i.quad([-it,zt,Gt],[it,zt,Gt],[it,zt,Yt],[-it,zt,Yt],Ht,[0,-1,0]);for(let[it,zt]of N)X(1.58,Y,it,zt,U),i.quad([-1.56,Ai,it],[1.56,Ai,it],[1.56,Y,it],[-1.56,Y,it],U,[0,0,1]),i.quad([1.56,Ai,zt],[-1.56,Ai,zt],[-1.56,Y,zt],[1.56,Y,zt],U,[0,0,-1]);X(1.4,Ai,N[0][1],N[1][0],U);let O=(it,zt)=>qc(tn((it-Ai)/Xn,0,1))+zt,z=(it,zt,Gt,Yt,Ht)=>{let Ot=0,Zt=0;for(let $t of Gt)Ot+=$t[0]/Gt.length,Zt+=$t[1]/Gt.length;for(let $t=0;$t<Gt.length;$t++){let kt=Gt[$t],Ct=Gt[($t+1)%Gt.length],H=Wt=>[zt*O(Wt[1],Yt),Wt[1],Wt[0]];zt>0?it.tri(H([Ot,Zt]),H(Ct),H(kt),Ht,[1,0,0]):it.tri(H([Ot,Zt]),H(kt),H(Ct),Ht,[-1,0,0])}},P=(it,zt,Gt,Yt,Ht,Ot=e?4:2)=>{let Zt=[];for(let[$t,kt,Ct]of[[zt-Ht,Yt-Ht,0],[it+Ht,Yt-Ht,1],[it+Ht,Gt+Ht,2],[zt-Ht,Gt+Ht,3]])for(let H=0;H<=Ot;H++){let Wt=(Ct+H/Ot)*Math.PI/2;Zt.push([$t+Math.cos(Wt)*Ht,kt+Math.sin(Wt)*Ht])}return Zt},V=(it,zt,Gt,Yt,Ht,Ot,Zt,$t)=>{let kt=[Ht,...E.filter(Ct=>Ct>Ht+.002&&Ct<Ot-.002),Ot];for(let Ct=0;Ct<kt.length-1;Ct++){let H=Bi(kt[Ct],0),Wt=Bi(kt[Ct+1],0),ie=zt*(H[0]+Zt),me=zt*(Wt[0]+Zt);zt>0?it.quad([ie,H[1],Yt],[ie,H[1],Gt],[me,Wt[1],Gt],[me,Wt[1],Yt],$t):it.quad([ie,H[1],Gt],[ie,H[1],Yt],[me,Wt[1],Yt],[me,Wt[1],Gt],$t)}},q=it=>Ai+it*Xn;if(t){let it=of(n,e),zt=b(it),Gt=[];{let Ot=e?44:20;for(let Zt=0;Zt<=Ot;Zt++)Gt.push(1-Math.pow(1-Zt/Ot,1.25))}for(let Ot=0;Ot<Gt.length-1;Ot++){let Zt=Gt[Ot],$t=Gt[Ot+1],kt=(Zt+$t)/2;for(let Ct=0;Ct<zt.length-1;Ct++){let H=Bi(zt[Ct],Zt),Wt=Bi(zt[Ct+1],Zt),ie=Bi(zt[Ct+1],$t),me=Bi(zt[Ct],$t),se=(zt[Ct]+zt[Ct+1])/2,Ae=se<=1?se:2-se;i.squad([me[0],me[1],k($t)],[ie[0],ie[1],k($t)],[Wt[0],Wt[1],k(Zt)],[H[0],H[1],k(Zt)],I(zt[Ct],$t),I(zt[Ct+1],$t),I(zt[Ct+1],Zt),I(zt[Ct],Zt),ri(T(Ae),d(1-Ae),hn(.02,.2,Zt)))}}let Yt=(Ot,Zt,$t,kt,Ct,H)=>Ht(Ot,(Wt,ie)=>[Nt(Nt(Zt[0][0],Zt[1][0],Wt),Nt(Zt[3][0],Zt[2][0],Wt),ie),Nt(Nt(Zt[0][1],Zt[1][1],Wt),Nt(Zt[3][1],Zt[2][1],Wt),ie)],$t,kt,Ct,H),Ht=(Ot,Zt,$t,kt,Ct=6,H=3)=>{let Wt=(ie,me)=>{let[se,Ae]=Zt(ie,me),_e=Bi(se,Ae),ge=I(se,Ae);return[[_e[0]+ge[0]*$t,_e[1]+ge[1]*$t,k(Ae)+ge[2]*$t],ge]};for(let ie=0;ie<Ct;ie++)for(let me=0;me<H;me++){let se=Wt(ie/Ct,me/H),Ae=Wt((ie+1)/Ct,me/H),_e=Wt((ie+1)/Ct,(me+1)/H),ge=Wt(ie/Ct,(me+1)/H),J=[0,1,2].map(fe=>Ae[0][fe]-se[0][fe]),L=[0,1,2].map(fe=>_e[0][fe]-se[0][fe]);(J[1]*L[2]-J[2]*L[1])*se[1][0]+(J[2]*L[0]-J[0]*L[2])*se[1][1]+(J[0]*L[1]-J[1]*L[0])*se[1][2]>0?Ot.squad(se[0],Ae[0],_e[0],ge[0],se[1],Ae[1],_e[1],ge[1],kt):Ot.squad(ge[0],_e[0],Ae[0],se[0],ge[1],_e[1],Ae[1],se[1],kt)}};if(n.vb){let Ot=Wt=>Math.asin(tn(1-(Wt-22)/146*Xn/lo))*2/Math.PI,Zt=(Wt,ie)=>{let me=Ot(Wt),se=.16*me**4,Ae=Xn*yi.top(Math.sin(me*Math.PI/2));return tn(((206-ie)/146*Xn-se)/(Ae-se))},$t=Wt=>.76+.24*Math.pow(1-Math.pow(Wt,2.1),.4),kt=(Wt,ie)=>[Zt(Wt,ie),Ot(Wt)],Ct=(Wt,ie,me,se,Ae)=>(_e,ge)=>{let J=(ge-.5)*2,L=1-$t(Nt(se,Ae,ge)+Wt);return[1+(_e*2-1)*L*Math.pow(Math.max(0,1-Math.pow(Math.abs(J),9)),.3),Ot(Nt(ie+Wt*40,me-Wt*40,ge))]};Ht(r,Ct(0,232,94,.6,.8),.02,C,e?28:12,e?40:16),n.saf&&!n.slp&&Ht(s,Ct(0,88,58,.7,.62),.01,v("#77706a"),e?16:8,8);for(let Wt of[0,1]){let ie=me=>me.map(([se,Ae])=>{let[_e,ge]=kt(se,Ae);return[Wt?2-_e:_e,ge]});Yt(c,ie([[91,136],[114,131],[109,141],[91,143]]),.03,[1,1,1],6,3),Yt(h,ie([[87,145],[110,142.5],[109,144.5],[86,147.5]]),.03,[1,1,1],6,1),Yt(r,ie([[198,118],[228,92],[260,92],[260,125]]),.012,C,6,6),Yt(s,ie([[206,115],[230,95],[241,95],[222,116]]),.02,v("#4a6070"),4,4)}let H=(Wt,ie,[me,se,Ae,_e],ge=6)=>{for(let J=0;J<ge;J++)for(let L=0;L<ge;L++){let Lt=(ae,ce)=>{let[Ee,ft]=Wt(ae,ce),ue=Bi(Ee,ft),re=I(Ee,ft);return[ue[0]+re[0]*ie,ue[1]+re[1]*ie,(ft?k(ft):Wt(ae,ce)[2])+re[2]*ie,...re,Nt(me,se,ae),Nt(Ae,_e,ce)]},fe=Lt(J/ge,L/ge),te=Lt((J+1)/ge,L/ge),ye=Lt((J+1)/ge,(L+1)/ge),Me=Lt(J/ge,(L+1)/ge);u.push(fe,te,ye,fe,ye,Me)}};for(let Wt of[0,1]){let ie=(me,se,Ae,_e)=>(ge,J)=>{let L=Wt?Nt(me,se,ge):Nt(se,me,ge),Lt=Nt(_e,Ae,J),fe=L>=22+lo/Xn*146,te=fe?(206-Lt)/146:Zt(L,Lt);return[Wt?2-te:te,fe?0:Ot(L),x+(L-22)/146*Xn]};H(ie(...n.saf?[196,254,177.5,206]:[172,240,166,200]),.016,[0,.5,0,1]),n.saf&&H(ie(355,389,105,139),.018,[.5,.75,0,1])}H((Wt,ie)=>[1+(Wt*2-1)*(1-$t(.11)),Ot(Nt(38,54,ie))],.014,[.75,1,0,.5]),H((Wt,ie)=>[1+(Wt*2-1)*(1-$t(.35)),Ot(Nt(166,184,ie))],.034,[.75,1,.75,1])}else{let Ot=Zt=>($t,kt)=>{let Ct=(kt-.5)*2,H=Nt(yi?yi.w[0]:.27,yi?yi.w[1]:.78,kt)+Ct*Zt*.5,Wt=Math.pow(Math.max(0,1-Math.pow(Math.abs(Ct),3.2)),.5)*(.245-.07*Math.abs(Ct))+Zt;return[1+($t*2-1)*Wt,H]};Ht(s,Ot(.012),.012,S,e?28:12,e?48:20),Ht(r,Ot(0),.022,C,e?28:12,e?48:20);for(let Zt of[0,1]){let $t=Wt=>Zt?2-Wt:Wt,kt=Wt=>Wt.map(ie=>[$t(ie[0]),ie[1]]),Ct=Wt=>kt(yi?Wt.map(ie=>[ie[0],1-(1-ie[1])*yi.ls]):Wt),H=Wt=>yi?Nt(yi.w[0],yi.w[1],(Wt-.27)/.51):Wt;Yt(r,Ct([[.5,.8],[.46,.985],[.6,.985],[.66,.8]]),.012,C,8,3),Yt(c,Ct([[.535,.865],[.505,.97],[.57,.97],[.6,.865]]),.03,[1,1,1],5,2),Yt(c,Ct([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1),Yt(h,Ct([[.515,.815],[.49,.965],[.5,.965],[.528,.815]]),.03,[1,1,1],6,1),Yt(r,kt([[.5,.07],[.5,.2],[.7,.17],[.7,.07]]),.012,C,4,3),Yt(s,kt([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,S,14,1),Yt(s,kt([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,S,1,8);for(let[Wt,ie]of[[[.955,.735],[.86,.56]]])Yt(s,kt([[Wt[0],H(Wt[1])],[ie[0],H(ie[1])],[ie[0]+.012,H(ie[1])+.008],[Wt[0]+.012,H(Wt[1])+.008]]),.035,v("#2b3138"),6,1)}yi||Yt(s,[[.9,.8],[1.1,.8],[1.1,.806],[.9,.806]],.008,S,6,1)}{let Ot=k(1)-.005,Zt=.78,$t=1.18;for(let[kt,Ct,H,Wt]of[[-.36,.36,Zt,Zt+.02],[-.36,.36,$t,$t+.02],[-.38,-.36,Zt,$t+.02],[.36,.38,Zt,$t+.02]])s.box(ut,kt,Ct,H,Wt,Ot-.02,Ot+.1,S)}{let Ot=[];for(let kt=0;kt<=10;kt++){let Ct=.42+kt*.058,H=Bi(0,Ct);Ot.push([H[0]*.97,k(Ct)])}let Zt=[...Ot,...Ot.map(kt=>[-kt[0],kt[1]]).reverse()],$t=v(n.vb?"#3b4148":"#2a3038");Zt.splice(11,0,[.4,k(1)-.17],[-.4,k(1)-.17]);for(let kt=0;kt<Zt.length-1;kt++){let Ct=Zt[kt],H=Zt[kt+1];s.quad([H[0],.14,H[1]+.12],[Ct[0],.14,Ct[1]+.12],[Ct[0],.6,Ct[1]],[H[0],.6,H[1]],$t),n.vb||s.quad([H[0],.2,H[1]+.09],[Ct[0],.2,Ct[1]+.09],[Ct[0],.25,Ct[1]+.06],[H[0],.25,H[1]+.06],v("#c9962e"))}}n.vb||f.push([g+4.75,g+10.4])}let mt=n.win!=="box",St=1-n.wy,st=1-n.wy-n.wh,Et=[t?g+1.5:x+1.8,m-1.8],_t=n.vb&&t?x+(n.slp?418:378)/146*Xn+.2:Et[0]+1.1,Pt=Et[1]-1.1,Ft=[1,.83,.55],lt=[.98,.9,.72];for(let it of[1,-1]){let zt=it>0?a:l;(n.wy2!=null?[[st,St],[1-n.wy2-n.wh,1-n.wy2]]:[[st,St]]).forEach(([$t,kt],Ct)=>{let H=q($t),Wt=q(kt);(mt||n.slp)&&(z(s,it,P(_t-.2,Pt+.2,H-.1,Wt+.1,.16),.008,S),z(r,it,P(_t-.17,Pt+.17,H-.07,Wt+.07,.14),.014,C));let ie=Math.max(4,Math.round((Pt-_t)/(n.slp?1.63:1.75))),me=(Pt-_t)/ie,se=n.slp?.28:.09;for(let Ae=0;Ae<ie;Ae++){let _e=_t+Ae*me+se,ge=_t+(Ae+1)*me-se;if(mt?Ae&&V(s,it,_e-.12,_e-.06,$t-.01,kt+.01,.02,v("#262d35")):(z(s,it,P(_e-.07,ge+.07,H-.07,Wt+.07,.14),.01,S),z(r,it,P(_e,ge,H,Wt,.1),.016,C)),!Ct&&Ae===(it>0?0:ie-1)&&mt){p.push([it,_e+.04,ge-.04,H+.3*(Wt-H),H+.78*(Wt-H)]);continue}let J=Ae%5===3?lt:Ft,L=Nt(H,Wt,.4),Lt=.022;if(z(o,it,P(_e+.05,ge-.05,L,Wt-.05,.07,2),Lt,J),e&&!Ct)for(let te of[1,3]){let ye=je(Ae*7+te,it*3+(t?9:2));if(ye>.68)continue;let Me=Nt(_e+.05,ge-.05,(te+.5)/5),ae=L+.02,ce=v(ti[(ye*97|0)%ti.length]);z(s,it,P(Me-.15,Me+.15,ae-.05,ae+.13,.05,2),.026,Q(ce,.5)),z(s,it,P(Me-.085,Me+.085,ae+.12,ae+.32,.08,3),.026,Q(v(Pi[(ye*61|0)%Pi.length]),.6))}let fe=e?5:1;for(let te=0;te<fe;te++){let ye=Nt(_e+.05,ge-.05,te/fe),Me=Nt(_e+.05,ge-.05,(te+1)/fe);z(o,it,[[ye,H+.05],[ye,L+.07*(te%2?1:0)],[Me,L+.07*(te%2?1:0)],[Me,H+.05]].reverse(),Lt,Q(J,te%2?.26:.9))}}});let Gt=$+.012,Yt=Xn>4?.62:.74;for(let $t of Et){V(s,it,$t-.72,$t+.72,Gt-.012,Yt+.018,.006,S),V(s,it,$t-.64,$t+.64,Gt,Yt,.012,U),V(o,it,$t-.6,$t+.6,Gt,Yt,.016,[.9,.74,.5]);for(let Wt of[-.36,.36])V(s,it,$t+Wt-.02,$t+Wt+.02,Gt,Yt,.02,v("#e0b13a"));let kt=[Gt,...E.filter(Wt=>Wt>Gt+.003&&Wt<Yt-.003),Yt];for(let Wt=0;Wt<kt.length-1;Wt++)V(zt,it,$t-.62,$t+.62,kt[Wt],kt[Wt+1],.034,n.vb?v(n.door):Q(d(1-(kt[Wt]+kt[Wt+1])/2),.95));let Ct=Yt-.29,H=Yt-.05;z(zt,it,P($t-.31,$t+.31,q(Ct),q(H),.13),.04,U),z(zt,it,P($t-.27,$t+.27,q(Ct+.01),q(H-.01),.1),.046,v("#1d2a38")),z(zt,it,P($t+.4,$t+.47,q(.36),q(.5),.03,1),.05,v("#aeb6bf")),z(s,it,P($t-.12,$t+.12,q(Yt+.025),q(Yt+.042),.02,1),.03,v("#d98a2b")),V(s,it,$t-.6,$t+.6,Gt-.03,Gt-.012,.07,v("#c7ccd2"))}V(s,it,t?g:x+F,m-F,.806,.811,.008,S);let Ht=N[0][1]+.35,Ot=N[1][0]-.35,Zt=5;for(let $t=0;$t<=Zt;$t++){let kt=Nt(Ht,Ot,$t/Zt);V(s,it,kt-.012,kt+.012,.02,$+.03,.006,S)}if(V(s,it,Ht,Ot,$+.028,$+.033,.006,S),e)for(let $t of[0,2,3]){let kt=Nt(Ht,Ot,$t/Zt)+.3,Ct=Nt(Ht,Ot,($t+1)/Zt)-.3;V(s,it,kt,Ct,.045,$-.012,.008,v("#2a3139"));for(let H=0;H<5;H++)V(s,it,kt+.06,Ct-.06,.052+H*.018,.058+H*.018,.016,v("#79828d"))}for(let[$t,kt]of N)for(let[Ct,H]of[[$t,1],[kt,-1]]){let Wt=Q(T($-.02),.97),ie=.2,me=Y;z(i,it,H>0?[[Ct,me],[Ct,me-ie],[Ct+ie*.3,me-ie*.3],[Ct+ie,me]]:[[Ct,me],[Ct-ie,me],[Ct-ie*.3,me-ie*.3],[Ct,me-ie]],0,Wt)}}let Ut=n.vb?s:i,Z=v("#a7aeb8"),ct=Ai+Xn,Dt=v("#2c333c");for(let it of t?[1,7.5]:[-7.5,0,7.5]){let zt=it-1.6,Gt=it+1.6,Yt=ct-.3,Ht=ct+.14,Ot=(H,Wt,ie)=>[H,Wt,ie],Zt=1.12,$t=.94,kt=.18,Ct=Q(Z,1.1);if(Ut.quad(Ot(-$t,Ht,Gt-kt),Ot($t,Ht,Gt-kt),Ot($t,Ht,zt+kt),Ot(-$t,Ht,zt+kt),Ct),Ut.quad(Ot(Zt,Yt,Gt),Ot(Zt,Yt,zt),Ot($t,Ht,zt+kt),Ot($t,Ht,Gt-kt),Z),Ut.quad(Ot(-Zt,Yt,zt),Ot(-Zt,Yt,Gt),Ot(-$t,Ht,Gt-kt),Ot(-$t,Ht,zt+kt),Z),Ut.quad(Ot(-Zt,Yt,Gt),Ot(Zt,Yt,Gt),Ot($t,Ht,Gt-kt),Ot(-$t,Ht,Gt-kt),Z),Ut.quad(Ot(Zt,Yt,zt),Ot(-Zt,Yt,zt),Ot(-$t,Ht,zt+kt),Ot($t,Ht,zt+kt),Z),e)for(let H of[-.72,.72]){Vn(s,0,it+H,Ht-.02,Ht+.035,.5,18,Q(Z,.8),Q(Z,.8)),Vn(s,0,it+H,Ht,Ht+.04,.43,18,Dt);for(let Wt=0;Wt<3;Wt++){let ie=Wt*1.047,me=Math.sin(ie)*.43,se=Math.cos(ie)*.43,Ae=.022;s.up([-se-me*Ae,Ht+.05,it+H-me+se*Ae],[-se+me*Ae,Ht+.05,it+H-me-se*Ae],[se+me*Ae,Ht+.05,it+H+me-se*Ae],[se-me*Ae,Ht+.05,it+H+me+se*Ae],v("#8d96a1"))}Vn(s,0,it+H,Ht,Ht+.06,.1,10,Z)}}for(let it of[-1.22,1.22])s.box(ut,it-.05,it+.05,q(qc(.94)>1.2?.955:.93)-.02,q(.965),t?g+.6:x+.6,m-.6,Q(Z,.82));if(t){s.box(ut,-.05,.05,ct-.05,ct+.3,g+.5,g+.75,Dt);for(let it of[-.16,.16])Gn(s,it-.05,it+.05,ct+.03,g-.1,.06,8,v("#c7ccd2"))}{let it=N[0][1]+.4,zt=N[1][0]-.4,Gt=(it+zt)/2;for(let[Yt,Ht,Ot,Zt]of[[it,Gt-1.4,1.22,.2],[Gt-1.1,Gt+.9,1.1,.28],[Gt+1.2,zt,1.22,.18]])s.box(ut,-Ot,Ot,Zt,Ai+.04,Yt,Ht,Dt);if(e)for(let Yt of[1,-1])Gn(s,Yt>0?.5:-1.16,Yt>0?1.16:-.5,.3,Gt+1.05,.12,10,v("#6c7682"))}for(let it of t?[m-1.1]:[x+1.1,m-1.1])s.box(ut,-.35,.35,.62,.95,it-.6,it+.6,Dt);return{body:i,det:s,gls:r,glow:o,doorR:a,doorL:l,lamp:c,tail:h,led:p,name:f,bg:B,dz:Et,stk:u}}function py(n){let t=new He,e=v("#2b3138"),i=v("#454e59"),s=n?8:4,r=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],o=-Do/2-.04,a=Do/2+.04,l=(h,p)=>[qc(h)*p,1+(h*Xn+Ai-1)*p],c=h=>{let p=r.map(f=>l(f,h));return[...p,...p.slice(0,-1).reverse().map(f=>[-f[0],f[1]])]};for(let h=0;h<s;h++){let p=Nt(o,a,h/s),f=Nt(o,a,(h+1)/s),u=c(h%2?.93:.87),d=c(h%2?.87:.93);for(let x=0;x<u.length-1;x++)t.quad([u[x][0],u[x][1],p],[u[x+1][0],u[x+1][1],p],[d[x+1][0],d[x+1][1],f],[d[x][0],d[x][1],f],h%2?e:i)}t.box(ut,-.2,.2,.62,.86,o-.5,a+.5,e),t.box(ut,-.3,.3,.56,.92,-.1,.1,v("#6c7682"));for(let h of[-.85,-.6,.6,.85])for(let p=0;p<4;p++){let f=g=>.95-.28*Math.sin(g*Math.PI),u=p/4,d=(p+1)/4,x=Nt(o,a,u),m=Nt(o,a,d);dr(t,h-.03,h+.03,[[x,f(u)],[m,f(d)],[m,f(d)-.06],[x,f(u)-.06]],v("#1b2026"))}return t}function ld(n,t,e){let i=[],s=[],r=[];for(let[a,l,c,h,p]of n){let f=m=>a*(e||qc((m-Ai)/Xn)+t),[u,d]=a>0?[c,l]:[l,c],x=[[f(h),h,u,0,0],[f(h),h,d,1,0],[f(p),p,d,1,1],[f(p),p,u,0,1]];for(let m of[0,1,2,0,2,3])i.push(x[m][0],x[m][1],x[m][2]),s.push(x[m][3],x[m][4]),r.push(a,0,0)}let o=new $n;return o.setAttribute("position",new mn(i,3)),o.setAttribute("normal",new mn(r,3)),o.setAttribute("uv",new mn(s,2)),o}function hd(n="#39424e",t=5.53){let e=new He,i=v(n),s=Ai+Xn,r=s+Math.max(.85,(t-s-.2)*.52),o=(a,l,c,h,p,f)=>{let u=[a-f,l,c],d=[a+f,l,c],x=[a+f,h,p],m=[a-f,h,p];e.quad(u,d,x,m,i,[0,1,0]),e.quad(d,u,m,x,i,[0,1,0])};e.box(ut,-.75,.75,s-.05,s+.2,-.9,.9,i);for(let a of[-.45,.45])o(a,s+.2,.7,r,-.8,.05),o(a*.8,r,-.8,t-.03,.15,.035);return e.box(ut,-.9,.9,t-.07,t,.02,.12,i),e.box(ut,-.9,.9,t-.07,t,.3,.4,i),e}var Hi=23,ss=.64,fd=.45,qs=20.6,pf=1.62,is=1.05,co=2.95,Ts=Hi/5.4,ao=.52*Ts,Nr=.46,ho=1.25;function Ke(n,t,e,i,s){let[r,o,a]=t,l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],c=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],h=(l[1]*c[2]-l[2]*c[1])*e[0]+(l[2]*c[0]-l[0]*c[2])*e[1]+(l[0]*c[1]-l[1]*c[0])*e[2],p=s||[e,e,e,e];h>=0?n.squad(...t,...p,i):n.squad(t[3],t[2],t[1],t[0],p[3],p[2],p[1],p[0],i)}var qn=(n,t,e,i,s)=>{let r=o=>[t*e,o[1],o[0]];for(let o=1;o<i.length-1;o++){let a=i[0],l=i[o],c=i[o+1];((l[1]-a[1])*(c[0]-a[0])-(l[0]-a[0])*(c[1]-a[1]))*t>0?n.tri(r(a),r(l),r(c),s,[t,0,0]):n.tri(r(a),r(c),r(l),s,[t,0,0])}},$e=(n,t,e,i,s,r,o,a)=>qn(n,t,e,[[i,r],[s,r],[s,o],[i,o]],a),Ti=(n,t,e,i,s,r=2)=>{let o=[];for(let[a,l,c]of[[t-s,i-s,0],[n+s,i-s,1],[n+s,e+s,2],[t-s,e+s,3]])for(let h=0;h<=r;h++){let p=(c+h/r)*Math.PI/2;o.push([a+Math.cos(p)*s,l+Math.sin(p)*s])}return o},a1=(n,t,e,i)=>{let s=(t-n-e*i)/(e+1);return Array.from({length:e},(r,o)=>n+s+o*(i+s))};function ud(n){let t=n.p.length;for(let e=0;e<t;e+=3)n.p.push(-n.p[e],n.p[e+1],-n.p[e+2]),n.n.push(-n.n[e],n.n[e+1],-n.n[e+2]),n.c.push(n.c[e],n.c[e+1],n.c[e+2]);return n}function La(n,t,e,i,s=1){let r=v("#6A6561"),o=v("#1C1D21"),a=i?12:7,l=(h,p)=>e>0?[t+h*s,t+p*s]:[t-p*s,t-h*s],c=(h,p,f,u,d,x)=>{let[m,g]=l(f,u);for(let E=0;E<a;E++){let F=E/a*6.2832,D=(E+1)/a*6.2832,U=[Math.cos(F),Math.sin(F)],C=[Math.cos(D),Math.sin(D)];Ke(n,[[h+U[0]*d,p+U[1]*d,m],[h+U[0]*d,p+U[1]*d,g],[h+C[0]*d,p+C[1]*d,g],[h+C[0]*d,p+C[1]*d,m]],[U[0],U[1],0],x);let S=e>0?g:m;n.tri(...e>0?[[h,p,S],[h+U[0]*d,p+U[1]*d,S],[h+C[0]*d,p+C[1]*d,S]]:[[h,p,S],[h+C[0]*d,p+C[1]*d,S],[h+U[0]*d,p+U[1]*d,S]],x)}};for(let h of[-.87,.87])c(h,1.08,0,.36,.12,r),c(h,1.08,.36,.5,.085,v("#A8ACB2")),c(h,1.08,.49,.55,.23,o);n.box(ut,-.16,.16,.94,1.16,...l(0,.42),o),n.box(ut,-.06,.06,.72,1,...l(.3,.5),r);for(let h of[-.5,.5])n.box(ut,h-.035,h+.035,.55,1,...l(.08,.16),o)}function my(n,t,e,i){let s=new He,r=new He,o=new He,a=new He,l=new He,c=new He,h=[],p=n.k==="dd",f=n.k||"g",u=p?.95:is,d=p?3.35:co,x=Z=>u+(1-Z)*d,m=-Hi/2,g=Hi/2,E=pf,F=(Z,ct=0)=>je(Z*7+i*31,ct+3),D=Z=>v(Z),U=D("#B9BCC1"),C=D("#15181d"),S=D("#2c3037"),T=D("#6a7078"),$=D("#0d131a"),Y=D("#aab1b9"),B=D(n.rail||"#D8DCE2"),N=n.g?gf(n):null,k=D(n.door||n.g[Math.min(1,n.g.length-1)][1]),b=Z=>Z<.15?N?ri(N(.02),U,.7):U:N?N(Z):D(f==="icf"?Z<.33?n.body:Z<.64?n.band:n.body2:f==="lhb"?Z<.71?n.body:n.low:f==="vis"&&Z>.78&&Z<.85?n.teal:n.body),I=n.four?[ao,ao+(Hi-2*ao)/3,Hi-ao-(Hi-2*ao)/3,Hi-ao].map(Z=>m+Z):[m+ao,g-ao],X=ho-.06,O=x(p?.24:.2);{let Z=new Set([.15,1,(u+d-X)/d,(u+d-O)/d]);if(n.g){for(let[Gt]of n.g)Z.add(Gt);for(let[Gt,Yt]of n.bands||[])Z.add(Gt),Z.add(Gt+Yt)}else for(let Gt of f==="icf"?[.33,.64]:f==="lhb"?[.71]:f==="vis"?[.78,.85]:[])Z.add(Gt);let ct=[...Z].filter(Gt=>Gt>=.15&&Gt<=1).sort((Gt,Yt)=>Gt-Yt),Dt=[m,...I.flatMap(Gt=>[Gt-Nr,Gt+Nr]),g];for(let Gt of[1,-1])for(let Yt=0;Yt<ct.length-1;Yt++){let Ht=x(ct[Yt+1]),Ot=x(ct[Yt]),Zt=(ct[Yt]+ct[Yt+1])/2,$t=b(Zt);if(!(ct[Yt+1]-ct[Yt]<.001))for(let kt=0;kt<Dt.length-1;kt++)kt%2&&(Ht+Ot)/2>X&&(Ht+Ot)/2<O||$e(s,Gt,E,Dt[kt],Dt[kt+1],Ht,Ot,$t)}let it=t?9:5,zt=[];for(let Gt=0;Gt<=it*2;Gt++){let Yt=Gt/(it*2)*Math.PI,Ht=Math.sin(Yt),Ot=Math.cos(Yt);zt.push([[Math.sign(Ot)*Math.pow(Math.abs(Ot),.72)*E,x(.15)+Math.pow(Ht,.86)*d*.15],[Ot*.9,Ht+.12]])}for(let Gt=0;Gt<zt.length-1;Gt++){let[Yt,Ht]=zt[Gt],[Ot,Zt]=zt[Gt+1],$t=b(.15-Math.sin((Gt+.5)/(it*2)*Math.PI)*.15);Ke(s,[[Yt[0],Yt[1],m],[Yt[0],Yt[1],g],[Ot[0],Ot[1],g],[Ot[0],Ot[1],m]],[(Ht[0]+Zt[0])/2,(Ht[1]+Zt[1])/2,0],$t,[[...Ht,0],[...Ht,0],[...Zt,0],[...Zt,0]]);for(let[kt,Ct]of[[m,-1],[g,1]])Ke(s,[[Yt[0],Yt[1],kt],[Ot[0],Ot[1],kt],[Ot[0],u,kt],[Yt[0],u,kt]],[0,0,Ct],Q(b(.9),.85))}for(let Gt of[m+.02,g-.02])for(let Yt of[-E,E])r.box(ut,Yt-.03,Yt+.03,u,x(.15),Gt-.05,Gt+.05,Q(b(.3),.8));for(let Gt of[1,-1])r.box(ut,...Gt>0?[E-.02,E+.035]:[-E-.035,-E+.02],x(.15)-.03,x(.15)+.02,m,g,Q(U,.75)),$e(r,Gt,E+.006,m,g,u,u+.05,S);Ke(s,[[-E,u,m],[E,u,m],[E,u,g],[-E,u,g]],[0,-1,0],C)}let z=(Z,ct,Dt=.004)=>{for(let it of[1,-1])for(let zt of[1,-1])qn(r,it,E+Dt,Z.map(([Gt,Yt])=>[zt*(Hi/2-Gt*Ts),x(Yt)]),D(ct))};if(f==="lhb"&&(z([[0,.15],[.37,.71],[.37,1],[0,1]],n.low),n.flash))for(let Z of[0,.1])for(let ct of[1,-1])qn(r,ct,E+.005,[[.82+Z,.88],[.87+Z,.88],[1.02+Z,.7],[.97+Z,.7]].map(([Dt,it])=>[g-Dt*Ts,x(it)]),D(n.body));if(f==="vis"&&(z([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],n.teal),z([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],n.teal),z([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],n.body,.006)),p)for(let Z of[1,-1])qn(r,Z,E+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([ct,Dt])=>[g-ct*Ts,x(Dt)]),D(n.mid));if(p){let Z=1.66*Ts;r.box(ut,-E,E,.42,u,m+Z,g-Z,D(n.mid))}let P=0,V=[.98,.92,.76],q=[1,.82,.52],mt=(Z,ct,Dt,it,zt)=>{let Gt=P++,Yt=x(it),Ht=x(Dt),Ot=Z+ct;for(let Zt of[1,-1]){let $t=Gt*2+(Zt>0?1:0);if(qn(r,Zt,E+.008,Ti(Z-.06,Ot+.06,Yt-.06,Ht+.06,zt?.03:.12),zt?Y:T),zt&&F($t,9)<.1){for(let Ct=0;Ct<6;Ct++)$e(r,Zt,E+.014,Z,Ot,Nt(Yt,Ht,Ct/6)+.012,Nt(Yt,Ht,(Ct+1)/6),D(Ct%2?"#86a9b5":"#A4CFDD"));continue}qn(o,Zt,E+.014,Ti(Z,Ot,Yt,Ht,zt?.02:.09),$);let kt=zt?q:V;if(F($t,5)<.9&&qn(a,Zt,E+.018,Ti(Z+.03,Ot-.03,Yt+.03,Ht-.03,.04),Q(kt,.8)),t){let Ct=ct>1.2?2:1;for(let H=0;H<Ct;H++)if(F($t,H)<.72){let Wt=Nt(Z,Ot,(H+.5)/Ct)+(F($t,H+20)-.5)*.2,ie=Yt+.02,me=Q(v(ti[F($t,H+40)*ti.length|0]),.55);qn(r,Zt,E+.021,Ti(Wt-.19,Wt+.19,ie,ie+.24,.07),me),qn(r,Zt,E+.021,Ti(Wt-.095,Wt+.095,ie+.23,ie+.45,.09,3),Q(v(Pi[F($t,H+60)*Pi.length|0]),.65))}}if(zt)for(let Ct=1;Ct<(t?6:3);Ct++){let H=Nt(Yt,Ht,Ct/(t?6:3));$e(r,Zt,E+.028,Z,Ot,H-.011,H+.011,D("#c3cad1"))}else $e(o,Zt,E+.02,Z+.05,Z+.05,Yt,Ht,$)}},St=(Z,ct,Dt,it,zt,Gt,Yt)=>a1(Z,ct,Dt,it).forEach(Ht=>mt(Ht,it,zt,Gt,Yt)),st=Nr+.28,Et=I[0]+st,_t=I[I.length-1]-st,Pt=Z=>g-Z*Ts,Ft=Z=>{for(let Dt of[1,-1]){let it=x(.95),zt=x(.2);$e(r,Dt,E+.006,Z-1.12-.08,Z+1.12+.08,it-.04,zt+.08,Q(k,.5)),$e(r,Dt,E+.012,Z-1.12,Z+1.12,it,zt,ri(k,[1,1,1],.12));for(let Gt=1;Gt<(t?11:5);Gt++){let Yt=Nt(it,zt,Gt/(t?11:5));$e(r,Dt,E+.018,Z-1.12,Z+1.12,Yt-.014,Yt+.014,Q(k,.6))}$e(r,Dt,E+.02,Z-.02,Z+.02,it,zt,C);for(let Gt of[-.2,.2])r.box(ut,...Dt>0?[E+.01,E+.06]:[-E-.06,-E-.01],1.95,2.3,Z+Gt-.025,Z+Gt+.025,D("#E4E6EA"));r.box(ut,...Dt>0?[E,E+.05]:[-E-.05,-E],zt+.07,zt+.12,Z-1.12-1,Z+1.12+1,T)}};if(n.van){let Z=f==="icf"||f==="g",ct=Z?1:1.45;n.van===1?(Ft(Pt(1.95)),St(Et,Pt(2.42),Z?6:4,ct,.34,.6,Z&&f==="icf"),mt(Pt(1.42),.8,.34,.6,0)):(Ft(Pt(1.5)),Ft(Pt(3.9)),St(Pt(3.35),Pt(2.05),2,ct,.34,.6,Z))}else if(f==="icf")n.tin?St(Et,_t,9,1.28,.36,.61,0):I.slice(1).forEach((Z,ct)=>St(I[ct]+st,Z-st,n.four?3:11,n.four?1.15:1.02,.36,.61,1));else if(f==="lhb")St(Et,_t,n.n,n.w*Ts,.31,.59,0);else if(f==="vis"){St(Et+.6,_t-.6,6,2.25,.2,.68,0);let Z=Et+.6,ct=_t-.6,Dt=6;for(let it=0;it<Dt;it++){let zt=Nt(Z,ct,it/Dt)+.12,Gt=Nt(Z,ct,(it+1)/Dt)-.12;for(let Yt of[1,-1]){let Ht=(Zt,$t,kt)=>[Yt*Zt,$t,kt],Ot=x(0);Ke(o,[Ht(1.42,Ot-.16,zt),Ht(1.42,Ot-.16,Gt),Ht(.18,Ot+.035,Gt),Ht(.18,Ot+.035,zt)],[Yt*.3,1,0],D("#2a5a68")),Ke(a,[Ht(1.4,Ot-.13,zt+.05),Ht(1.4,Ot-.13,Gt-.05),Ht(.2,Ot+.055,Gt-.05),Ht(.2,Ot+.055,zt+.05)],[Yt*.3,1,0],[.6,.5,.34])}}}else p?(St(Et+.4,_t-.4,7,1.35,.2,.42,0),St(m+1.75*Ts,g-1.75*Ts,6,1.3,.7,.93,0)):St(Et,_t,9,1.3,n.wy||.28,(n.wy||.28)+(n.wh||.26),0);let lt=D("#b9b3a4"),Ut=(Z,ct,Dt,it,zt)=>{let Gt=v(ti[F(it,71)*ti.length|0]),Yt=v(Pi[F(it,72)*Pi.length|0]),Ht=ho;Z.box(ut,ct-.11,ct+.11,Ht,Ht+.8,Dt-.15,Dt+.15,D("#2b3240")),Z.box(ut,ct-.13,ct+.13,Ht+.78,Ht+1.38,Dt-.2,Dt+.2,Gt),Z.box(ut,ct-.1,ct+.1,Ht+1.42,Ht+1.66,Dt-.095,Dt+.095,Yt),Z.box(ut,ct-.11,ct+.11,Ht+1.6,Ht+1.72,Dt-.105,Dt+.105,C),Z.box(ut,...zt>0?[ct,ct+.42]:[ct-.42,ct],Ht+1.1,Ht+1.2,Dt+.17,Dt+.26,Yt)};if(I.forEach((Z,ct)=>{for(let Dt of[1,-1]){let it=Z-Nr,zt=Z+Nr,Gt=Dt*.55,Yt=Dt*E,Ht=[Dt,0,0];Ke(r,[[Gt,X,it],[Gt,X,zt],[Gt,O,zt],[Gt,O,it]],Ht,lt),Ke(a,[[Gt+Dt*.02,X,it],[Gt+Dt*.02,X,zt],[Gt+Dt*.02,O,zt],[Gt+Dt*.02,O,it]],Ht,[.62,.5,.32]),Ke(r,[[Gt,X,it],[Yt,X,it],[Yt,O,it],[Gt,O,it]],[0,0,1],Q(lt,.8)),Ke(r,[[Gt,X,zt],[Yt,X,zt],[Yt,O,zt],[Gt,O,zt]],[0,0,-1],Q(lt,.8)),Ke(r,[[Gt,X,it],[Yt,X,it],[Yt,X,zt],[Gt,X,zt]],[0,1,0],D("#6b655b")),Ke(r,[[Gt,O,it],[Yt,O,it],[Yt,O,zt],[Gt,O,zt]],[0,-1,0],Q(lt,.6));for(let Ot of[-1,1])Vn(r,Dt*(E+.055),Z+Ot*(Nr+.09),1.35,2.75,.02,t?6:4,B);for(let[Ot,Zt]of[[.98,0],[.68,-.06]])r.box(ut,...Dt>0?[E-.28+Zt,E+.02+Zt]:[-E-.02-Zt,-E+.28-Zt],Ot-.03,Ot,Z-.42,Z+.42,D("#9aa0a8"));for(let Ot of[-.42,.42])r.box(ut,...Dt>0?[E-.1,E-.06]:[-E+.06,-E+.1],.66,u,Z+Ot-.02,Z+Ot+.02,S);n.four&&F(ct*3+(Dt>0?1:0),77)<.5&&Ut(r,Dt*(E-.32),Z+.2,ct*3+(Dt>0?1:0),Dt)}}),!n.four){let Z=(ct,Dt,it,zt)=>{ct.box({x:Dt,y:0,z:it,rx:1,rz:0},-.025,.025,X,O,0,Nr*2,k);for(let Gt of[1,-1])$e(ct,Gt,zt*0+Gt*Dt+.03,it+.22,it+.7,2.3,2.95,T),$e(ct,Gt,Gt*Dt+.034,it+.26,it+.66,2.34,2.91,$),$e(ct,Gt,Gt*Dt+.034,it+.78,it+.85,1.95,2.2,D("#d8dce2"))};Z(l,0,0,1);for(let ct of I)Z(r,E-.06,ct-Nr,1)}{let Z=x(0);if(n.ac||f==="lhb"||f==="g")for(let ct of[-Hi*.3,Hi*.3]){let Dt=ct<0?1:-1;if(r.box(ut,-1,1,Z-.1,Z+.2,ct-1.7,ct+1.7,D("#a5aab1")),r.box(ut,-.8,.8,Z+.2,Z+.25,ct-1.5,ct+1.5,D("#8b9098")),t)for(let it of[-.8,.8])Vn(r,0,ct+it,Z+.25,Z+.28,.48,14,S)}else if(f==="icf")for(let ct=0;ct<6;ct++)for(let Dt of[-.62,.62]){let it=Nt(m+2.4,g-2.4,ct/5);r.box(ut,Dt-.16,Dt+.16,Z-.14,Z+.06,it-.22,it+.22,D("#8f949b"))}if(t&&f!=="vis")for(let ct=1;ct<9;ct++){let Dt=Nt(m,g,ct/9);r.box(ut,-.9,.9,Z-.06,Z+.012,Dt-.02,Dt+.02,Q(U,.8))}}if(!p){let Z=D("#4b4f57");if(r.box(ut,-1.2,1.2,.46,u,-4.2,-2.5,D("#5A5E66")),r.box(ut,-1.25,1.25,.38,u,-1.9,.5,Z),t)for(let ct=0;ct<5;ct++)for(let Dt of[1,-1])$e(r,Dt,1.255,-1.75+ct*.46,-1.45+ct*.46,.46,.95,D("#343840"));r.box(ut,-1.2,1.2,.5,u,1.3,2.7,D("#61656D")),Gn(r,-1.1,1.1,.72,3.7,.26,10,D("#6B7078"))}for(let Z of[-.95,.95])r.box(ut,Z-.06,Z+.06,.9,u,m+.1,g-.1,S);La(r,m,-1,t,.58),La(r,g,1,t,.58);for(let[Z,ct]of[[m,-1],[g,1]]){let Dt=ct>0?[Z,Z+.06]:[Z-.06,Z];r.box(ut,-.62,.62,ho-.1,3.3,...Dt,C)}if(e){r.box(ut,-.45,.45,ho,3.2,g+.05,g+.1,Q(b(.9),.8));for(let Z of[-1.2,1.2])r.box(ut,Z-.14,Z+.14,1.6,1.92,g,g+.09,C),c.box(ut,Z-.09,Z+.09,1.67,1.85,g+.09,g+.11,[1,1,1]);r.box(ut,-1.42,-.82,2.35,2.85,g+.01,g+.05,D("#F2C230"));for(let[Z,ct,Dt,it]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])r.box(ut,Z,ct,Dt,it,g+.05,g+.06,C);{let Z=(ct,Dt)=>[ct,Dt,g+.06];Ke(r,[Z(-1.1,2.78),Z(-1.04,2.78),Z(-.96,2.42),Z(-1,2.42)],[0,0,1],C),Ke(r,[Z(-.92,2.78),Z(-.86,2.78),Z(-.96,2.42),Z(-1,2.42)],[0,0,1],C)}}return!n.van&&!p&&f!=="vis"&&h.push([-1.7,1.7]),{body:s,det:r,gls:o,glow:a,name:h,leaf:l.empty?null:l,tail:c,DD:I,bg:[m+1.12*Ts,g-1.12*Ts],ny:[x(.268),x(.172)],dcol:k}}var c1=16.2,gy=1.28,af=5.2,on=1.2,mf=1.02;function dd(n,t,e,i,s){let r=e.map((o,a)=>{let l=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],h=c[0]-l[0],p=c[1]-l[1],f=Math.hypot(h,p)||1;return[h/f,-p/f]});for(let o=0;o<i.length-1;o++){let a=Math.sin(i[o]),l=Math.cos(i[o]),c=Math.sin(i[o+1]),h=Math.cos(i[o+1]),p=(i[o]+i[o+1])/2;for(let f=0;f<e.length-1;f++){let[u,d]=[e[f],e[f+1]],[x,m]=[r[f],r[f+1]],g=[(x[0]+m[0])/2,(x[1]+m[1])/2];Ke(n,[[l*u[1],t+a*u[1],u[0]],[l*d[1],t+a*d[1],d[0]],[h*d[1],t+c*d[1],d[0]],[h*u[1],t+c*u[1],u[0]]],[Math.cos(p)*g[0],Math.sin(p)*g[0],g[1]],s(Math.sin(p),(u[0]+d[0])/2),[[l*x[0],a*x[0],x[1]],[l*m[0],a*m[0],m[1]],[h*m[0],c*m[0],m[1]],[h*x[0],c*x[0],x[1]]])}}}function Ea(n,t,e,i,s,r,o,a,l=a,c=.8){let h=[];for(let p=0;p<=o;p++){let f=p/o*Math.PI,u=Math.sin(f),d=Math.cos(f);h.push([Math.sign(d)*Math.pow(Math.abs(d),c)*t,e+Math.pow(u,.9)*i,d*.7,u+.15])}for(let p=0;p<o;p++){let f=h[p],u=h[p+1],d=[f[2],f[3],0],x=[u[2],u[3],0];Ke(n,[[f[0],f[1],s],[f[0],f[1],r],[u[0],u[1],r],[u[0],u[1],s]],[(d[0]+x[0])/2,(d[1]+x[1])/2,0],a,[d,d,x,x]);for(let[m,g]of[[s,-1],[r,1]])Ke(n,[[f[0],f[1],m],[u[0],u[1],m],[u[0],e-.01,m],[f[0],e-.01,m]],[0,0,g],l)}}var cf=(n,t,e,i,s,r,o,a,l,c)=>{let h=Math.hypot(r-i,o-s)||1,p=-(o-s)/h*a,f=(r-i)/h*a;dr(n,...t>0?[e,e+l]:[-e-l,-e],[[i+p,s+f],[r+p,o+f],[r-p,o-f],[i-p,s-f]],c)};function xy(n){let t=new He,e=v("#54463f"),i=v("#8a7a70"),s=v("#1d1b1a"),r=v("#8d6a3c"),o=n?12:6;for(let a of[1,-1]){let l=(h,p)=>a>0?[h,p]:[-p,-h],c=(h,p,f,u)=>dr(t,...l(h,p),f,u);c(1.02,1.2,[[-.62,.66],[.62,.66],[.62,.84],[-.62,.84]],e),c(1.02,1.2,[[-.55,.2],[.55,.2],[.55,.34],[-.55,.34]],e);for(let h of[1,-1]){let p=f=>f.map(u=>[u[0]*h,u[1]]);c(1.02,1.2,p([[.6,.66],[.6,.84],[1.3,.72],[1.3,.58]]),e),c(1.02,1.2,p([[.42,.2],[.42,.68],[.6,.68],[.6,.3]]),e),c(1.02,1.18,p([[.5,.2],[.58,.34],[.86,.6],[.94,.5]]),e),Gn(t,...l(1,1.24),pr,h*mf,.15,o,e,i),Gn(t,...l(1.24,1.27),pr,h*mf,.09,o,i,s)}for(let h of[-.26,0,.26])for(let p=0;p<(n?4:2);p++)Vn(t,a*1.12,h,.35+p*.08,.39+p*.08,.11,o,p%2?i:r)}t.box(ut,-1.1,1.1,.5,.8,-.24,.24,e);for(let a of[1,-1])t.box(ut,-.85,.85,.36,.46,a*.5-.06,a*.5+.06,s);return t.box(ut,-.2,.2,.8,.95,-.2,.2,s),t}function _y(n,t,e){let i=new He,s=new He,r=new He,o=new He,a=new He,l=[],c=b=>v(b),h=n.t,p=c1/2,f=.85,u=-p+f,d=p-f,x=1.52,m=d-u,g=h==="ds",E=c("#E9B622"),F=c("#33353B"),D=c(g?"#8E3A30":"#33353B"),U=c("#15181d"),C=t?14:8,S=[1,-1],T=b=>S.forEach(b),$=(b,I,X,O=[-1.36,-.5,.5,1.36])=>{for(let z of O)s.box(ut,z-.025,z+.025,on,X,b-.025,b+.025,E);for(let z of[Nt(on,X,.5),X])s.box(ut,O[0],O[O.length-1],z-.025,z+.025,b-.025,b+.025,E);T(z=>{for(let P of[Nt(on,X,.5),X])s.box(ut,z*1.36-.025,z*1.36+.025,P-.025,P+.025,Math.min(b,I),Math.max(b,I),E)})},Y=b=>{for(let I of[-1,1])$(I*(p-.12),I*(d+.06),b)};s.box(ut,-.34,.34,.86,on,-p+.05,p-.05,F),T(b=>s.box(ut,...b>0?[1.28,1.46]:[-1.46,-1.28],.95,on,-p+.08,p-.08,D));for(let b of[-1,1])s.box(ut,-1.46,1.46,.88,on,...b>0?[p-.28,p-.02]:[-p+.02,-p+.28],D);s.box(ut,-1.4,1.4,on-.05,on,-p+.1,p-.1,Q(D,.8));for(let b of[-af,af])s.box(ut,-1.3,1.3,.92,1.16,b-.22,b+.22,F);La(s,-p,-1,t,1.15),La(s,p,1,t,1.15),h!=="boxn"&&h!=="bcfc"&&(dd(s,.72,[[-1.3,.02],[-1.28,.2],[-1.15,.27],[.5,.27],[.63,.2],[.65,.02]],Array.from({length:C+1},(b,I)=>I/C*6.2832),()=>c("#54504E")),s.box(ut,-.9,.9,.6,.95,1.1,1.35,F));{let b=h==="boxn"||h==="bcfc"?u+.5:m*.14,I=h==="boxn"||h==="bcfc"?1.45:.82,X=.3,O=c(g?"#E0A820":"#B5382E");T(z=>{for(let P=0;P<10;P++){let V=P/10*6.2832,q=(P+1)/10*6.2832;cf(s,z,1.56,b+Math.cos(V)*X,I+Math.sin(V)*X,b+Math.cos(q)*X,I+Math.sin(q)*X,.022,.04,O)}cf(s,z,1.56,b-X,I,b+X,I,.018,.03,O),cf(s,z,1.56,b,I-X,b,I+X,.018,.03,O),Gn(s,...z>0?[1.4,1.6]:[-1.6,-1.4],I,b,.04,6,F)})}let B=(b,I,X=x)=>{T(O=>$e(i,O,X,u,d,on,b,I));for(let[O,z]of[[u,-1],[d,1]])Ke(i,[[-X,on,O],[X,on,O],[X,b,O],[-X,b,O]],[0,0,z],Q(I,.92))},N=(b,I,X,O,z=.06,P=.055)=>T(V=>s.box(ut,...V>0?[x,x+P]:[-x-P,-x],I,X,b-z,b+z,O)),k=(b,I,X=.62)=>{l.push([0,b,b+X*3.1,I,I+X,"a"+n.i])};if(h==="bcn"){let b=c("#A63A32"),I=Q(b,.66),X=3.42,O=-1.3,z=1.3;B(X,b),Ea(i,x+.04,X,.56,u-.05,d+.05,t?14:8,c("#A9ACB0"),Q(b,.9),.6);for(let P=1;P<12;P++){let V=u+P*m/12;Ea(s,x+.05,X+.012,.565,V-.025,V+.025,t?10:6,c("#85888d"),c("#85888d"),.6)}t&&T(P=>{for(let V=1;V<11;V++)$e(s,P,x+.004,u,d,on+V*(X-on)/11-.008,on+V*(X-on)/11+.008,Q(b,.82))});for(let P=0;P<=5;P++)for(let V of[u+P*(O-u)/5,z+P*(d-z)/5])N(tn(V,u+.06,d-.06),on,X,I);T(P=>{let V=(q,mt)=>P>0?[x+q,x+mt]:[-x-mt,-x-q];s.box(ut,...V(0,.06),on+.06,X-.08,O+.1,z-.1,ri(b,[1,1,1],.05)),s.box(ut,...V(.02,.09),X-.1,X-.02,O-.5,z+.5,I),s.box(ut,...V(.02,.09),on,on+.07,O-.5,z+.5,I);for(let q of[-.012,0])$e(s,P,x+.064,q-.012,q+.014,on+.07,X-.1,I);$e(s,P,x+.064,O+.1,z-.1,2.28,2.32,I);for(let q of[-.22,.18])s.box(ut,...V(.06,.1),2,2.75,q-.02,q+.02,c("#D8C6B8")),s.box(ut,...V(.06,.1),2.3,2.36,q-.16,q+.16,c("#D8C6B8"));for(let q of[u+.2,d-1.05])$e(s,P,x+.065,q,q+.85,1.48,1.64,E)});for(let[P,V]of[[u,-1],[d,1]])for(let q of[-.75,0,.75])s.box(ut,q-.05,q+.05,on,X,...V>0?[P,P+.05]:[P-.05,P],I);Y(2.95),k(u+1.35,2.42)}else if(h==="tank"){let X=Math.asin(.15),O=[];{let _t=t?14:8;for(let Pt=0;Pt<=_t;Pt++)O.push(X+Pt/_t*(Math.PI-2*X));O.push(Math.PI+X);for(let Pt=1;Pt<=_t;Pt++)O.push(Math.PI+X+Pt/_t*(Math.PI-2*X));O.push(2*Math.PI+X)}let z=c("#F3F1EC"),P=c("#E5641E"),V=[[0,.002],[.03,.35],[.12,.72],[.28,1],[.5,1.2],[.75,1.3]],q=_t=>u-.05+_t,mt=_t=>d+.05-_t;dd(i,2.72,[...V.map(_t=>[q(_t[0]),_t[1]*1.3/1.3]),...[...V].reverse().map(_t=>[mt(_t[0]),_t[1]*1.3/1.3])],O,(_t,Pt)=>Math.abs(_t)<.14&&Math.abs(Pt)<d-.5?P:z);let St=Array.from({length:(t?24:14)+1},(_t,Pt)=>Pt/(t?24:14)*6.2832);for(let _t of[.16,.36,.64,.84]){let Pt=u+m*_t;dd(s,2.72,[[Pt-.07,1.3],[Pt-.065,1.3+.022],[Pt+.065,1.3+.022],[Pt+.07,1.3]],St,()=>c("#B9BCC1"))}for(let _t of[.16,.84]){let Pt=u+m*_t;T(Ft=>dr(s,...Ft>0?[.55,1.2]:[-1.2,-.55],[[Pt-.38,on],[Pt+.38,on],[Pt+.2,1.95],[Pt-.2,1.95]],c("#4A4D53")))}let st=2.72+1.3,Et=c("#A6AAB0");Vn(s,0,0,st-.1,st+.28,.42,C,c("#C3C6CB"),c("#8E9298")),Vn(s,0,0,st+.2,st+.25,.5,C,c("#8E9298")),s.box(ut,-.5,.5,st-.02,st+.03,-3.6,3.6,c("#8f939a"));for(let _t of[-.5,.5])for(let[Pt,Ft]of[[-3.6,-.7],[.7,3.6]]){for(let lt of[.24,.45])s.box(ut,_t-.018,_t+.018,st+lt-.018,st+lt+.018,Pt,Ft,Et);for(let lt of[Pt,(Pt+Ft)/2,Ft])s.box(ut,_t-.018,_t+.018,st-.1,st+.45,lt-.018,lt+.018,Et)}T(_t=>{let Pt=Ft=>_t>0?[1.4000000000000001+Ft,1.44+Ft]:[-1.44-Ft,-1.4000000000000001-Ft];for(let Ft of[-.22,.22])s.box(ut,...Pt(0),on,2.72+.75,Ft-.02,Ft+.02,Et);for(let Ft=0;Ft<9;Ft++)s.box(ut,...Pt(0),on+.15+Ft*.26,on+.18+Ft*.26,-.22,.22,Et);for(let Ft of[-.22,.22]){let lt=[[_t*1.42,3.47],[_t*.9359999999999999,3.838],[_t*.5,st+.02]];for(let Ut=0;Ut<2;Ut++){let[Z,ct]=[lt[Ut],lt[Ut+1]];Ke(s,[[Z[0],Z[1],Ft-.02],[Z[0],Z[1],Ft+.02],[ct[0],ct[1],Ft+.02],[ct[0],ct[1],Ft-.02]],[_t*.5,.8,0],Et)}}}),Y(2.35),l.push([0,u+m*.2,u+m*.2+1.75,2.72+.28,2.72+.86,"b"+n.i,1.3-.02]),l.push([0,u+m*.7,u+m*.7+1.1,2.72-.5,2.72+.5,"h"+n.hz,1.3+.045])}else if(h==="ds"){let I=on+.02,X=m/2-.04,O=1.22,z=t?24:10;for(let P=0;P<2;P++)for(let V=0;V<2;V++){let q=c(n.cs[P][V]),mt=Q(q,.62),St=P?u:u+X+.08,st=St+X,Et=I+V*2.6,_t=Et+2.6-.02,Pt=.05,Ft=[];for(let lt=0;lt<z;lt++){let Ut=(st-St-.24)/z,Z=St+.12+lt*Ut;Ft.push([Z,O],[Z+Ut*.3,O],[Z+Ut*.5,O-Pt],[Z+Ut*.8,O-Pt])}if(Ft.push([st-.12,O]),T(lt=>{for(let Ut=0;Ut<Ft.length-1;Ut++){let Z=Ft[Ut],ct=Ft[Ut+1],Dt=(Z[1]-ct[1])/Math.max(.001,ct[0]-Z[0]);Ke(i,[[lt*Z[1],Et+.12,Z[0]],[lt*ct[1],Et+.12,ct[0]],[lt*ct[1],_t-.1,ct[0]],[lt*Z[1],_t-.1,Z[0]]],[lt,0,Dt],Z[1]<O&&ct[1]<O?Q(q,.9):q)}for(let[Ut,Z]of[[Et,Et+.13],[_t-.11,_t]])s.box(ut,...lt>0?[O-.08,O+.012]:[-O-.012,-O+.08],Ut,Z,St,st,mt);for(let Ut of[St,st-.13])s.box(ut,...lt>0?[O-.1,O+.014]:[-O-.014,-O+.1],Et,_t,Ut,Ut+.13,mt);for(let Ut of[St-.005,st-.165])for(let Z of[Et-.005,_t-.1])s.box(ut,...lt>0?[O-.12,O+.022]:[-O-.022,-O+.12],Z,Z+.11,Ut,Ut+.17,U)}),i.box(ut,-O+.05,O-.05,_t-.05,_t-.015,St+.02,st-.02,q),t)for(let lt=1;lt<14;lt++){let Ut=Nt(St,st,lt/14);s.box(ut,-O+.12,O-.12,_t-.02,_t+.006,Ut-.07,Ut+.07,Q(q,.86))}for(let[lt,Ut]of[[St,-1],[st,1]]){Ke(i,[[-O+.05,Et,lt+Ut*-.03],[O-.05,Et,lt+Ut*-.03],[O-.05,_t,lt+Ut*-.03],[-O+.05,_t,lt+Ut*-.03]],[0,0,Ut],Q(q,.92));for(let Z of[[Et,Et+.13],[_t-.11,_t]])s.box(ut,-O,O,...Z,...Ut>0?[lt-.04,lt]:[lt,lt+.04],mt);if(Ut>0){s.box(ut,-.02,.02,Et+.13,_t-.1,lt-.03,lt-.01,U);for(let Z of[-.85,-.35,.35,.85])s.box(ut,Z-.025,Z+.025,Et+.1,_t-.08,lt-.02,lt+.035,c("#b9bec6"))}}n.nm[P][V]&&l.push([0,St+.5,St+.5+X*.62,Et+1,Et+1.75,"n"+n.nm[P][V]+(n.dk[P][V]?1:0),O+.02])}for(let P=0;P<7;P++){let V=Nt(u+.1,d-.1,P/6);T(q=>s.box(ut,...q>0?[1.2,1.5]:[-1.5,-1.2],on-.14,on+.06,V-.1,V+.1,E))}for(let P of[-1,1])$(P*(p-.12),P*(d+.1),2.3)}else if(h==="boxn"){let b=c("#4A7296"),I=ri(b,[1,1,1],.12),X=Q(b,.66),O=3.62,z=2.12,P=1.5,V=(n.ore?["#7E4028","#5E2E1C","#9A5638"]:["#24262B","#15161A","#3C4048"]).map(c);T(Pt=>$e(i,Pt,P,u,d,z,O,b));for(let[Pt,Ft]of[[u,-1],[d,1]])Ke(i,[[-P,z,Pt],[P,z,Pt],[P,O,Pt],[-P,O,Pt]],[0,0,Ft],Q(b,.94));T(Pt=>{$e(s,Pt,P+.004,u,d,z-.02,z+.1,X);for(let Ft=0;Ft<6;Ft++){let lt=u+Ft*m/6,Ut=lt+m/6;cf(s,Pt,P,...Ft%2?[lt,O-.1,Ut,z+.12]:[lt,z+.12,Ut,O-.1],.085,.055,I)}for(let Ft=0;Ft<=6;Ft++){let lt=tn(u+Ft*m/6,u+.09,d-.09);s.box(ut,...Pt>0?[P,P+.1]:[-P-.1,-P],z-.05,O,lt-.09,lt+.09,X)}s.box(ut,...Pt>0?[P-.08,P+.12]:[-P-.12,-P+.08],O-.05,O+.07,u-.08,d+.08,I);for(let Ft of[u+.15,d-.95])$e(s,Pt,P+.06,Ft,Ft+.8,2.52,2.66,E)});for(let[Pt,Ft]of[[u,-1],[d,1]]){s.box(ut,-P-.1,P+.1,O-.05,O+.07,Pt-.08,Pt+.08,I);for(let lt of[-.9,0,.9])s.box(ut,lt-.06,lt+.06,z,O,...Ft>0?[Pt,Pt+.07]:[Pt-.07,Pt],X)}let q=.62,mt=.5,St=.95,st=Q(b,.72),Et=[-3.08,0,3.08],_t=[u+.2,-1.54,1.54,d-.2];Et.forEach((Pt,Ft)=>{let lt=_t[Ft],Ut=_t[Ft+1];T(Z=>Ke(i,[[Z*P,z,lt],[Z*P,z,Ut],[Z*St,q,Pt+mt],[Z*St,q,Pt-mt]],[Z,-.3,0],st)),Ke(i,[[-P,z,lt],[P,z,lt],[St,q,Pt-mt],[-St,q,Pt-mt]],[0,-.3,-1],Q(st,.85)),Ke(i,[[-P,z,Ut],[P,z,Ut],[St,q,Pt+mt],[-St,q,Pt+mt]],[0,-.3,1],Q(st,.85)),s.box(ut,-St-.1,St+.1,q-.2,q+.08,Pt-mt-.06,Pt+mt+.06,c("#6A5B52")),T(Z=>Gn(s,...Z>0?[St+.08,St+.22]:[-St-.22,-St-.08],q-.06,Pt,.13,C,c("#A89A8E")))});for(let[Pt,Ft]of[[u,-1],[d,1]])for(let lt of[-1.3,1.3])dr(s,lt-.05,lt+.05,[[Pt-.04,on],[Pt+.04,on],[Pt+.04,z],[Pt-.04,z]],X);{let Pt=t?54:24,Ft=t?10:6,lt=(Z,ct)=>{let Dt=Z/Pt,it=ct/Ft*2-1,zt=Math.min(1,Math.min(Dt,1-Dt)*14);return O-.1+(.1+.34*Math.abs(Math.sin(Dt*Math.PI*3))*(1-it*it*.75)+.16*je(Z*31+ct,n.i*7+3)*(1-it*it*.4))*zt},Ut=(Z,ct)=>[(ct/Ft*2-1)*(P-.06),lt(Z,ct),Nt(u+.06,d-.06,Z/Pt)];for(let Z=0;Z<Pt;Z++)for(let ct=0;ct<Ft;ct++){let Dt=V[Math.floor(je(Z*7+ct,n.i)*3)],it=Ut(Z,ct),zt=Ut(Z,ct+1),Gt=Ut(Z+1,ct+1),Yt=Ut(Z+1,ct);i.up(it,zt,Gt,Yt,Dt)}}Y(2.35),l.push([0,u+.3,u+2.1,3,3.56,"a"+n.i,P+.012])}else if(h==="acr"){let b=c("#2E5A8A"),I=c("#1E3E66"),X=c("#244A74"),O=3.95;B(O,b),Ea(i,x+.02,O,.3,u,d,t?10:6,Q(b,1.1),b,.6);for(let z=0;z<=14;z++)N(tn(u+z*m/14,u+.06,d-.06),on,O,X,.05);T(z=>{let P=z>0?[x,x+.075]:[-x-.075,-x];s.box(ut,...P,2.5,2.66,u,d,I),s.box(ut,...P,O-.12,O,u,d,I);for(let V=0;V<14;V++)for(let[q,mt]of[[1.72,2.36],[2.95,3.62]]){if(V>0&&V<3&&q>2)continue;let St=u+V*m/14+.12,st=u+(V+1)*m/14-.12,Et=t?4:2;for(let _t=0;_t<Et;_t++)$e(s,z,x+.006,St,st,Nt(q,mt,_t/Et),Nt(q,mt,(_t+.55)/Et),U)}}),l.push([0,u+1.35,u+3.1,2.98,3.6,"a"+n.i]);for(let[z,P]of[[u,-1],[d,1]]){s.box(ut,-.02,.02,on,O,...P>0?[z,z+.03]:[z-.03,z],U);for(let V of[-.7,.7])s.box(ut,V-.03,V+.03,on+.1,O-.1,...P>0?[z,z+.07]:[z-.07,z],c("#9fb3c8"))}Y(2.3)}else if(h==="bcfc"){let b=c("#8E9298"),I=c("#74787E"),X=3.3,O=2.05;T(q=>$e(i,q,x,u,d,O,X,b));for(let[q,mt]of[[u,-1],[d,1]])Ke(i,[[-x,O,q],[x,O,q],[x,X,q],[-x,X,q]],[0,0,mt],Q(b,.92));Ea(i,x,X,.6,u,d,t?14:8,ri(b,[1,1,1],.12),Q(b,.92),.75);for(let q=0;q<=8;q++)N(tn(u+q*m/8,u+.06,d-.06),O,X,I);let z=[-3.3,0,3.3],P=[u+.2,-1.65,1.65,d-.2],V=.66;z.forEach((q,mt)=>{let St=P[mt],st=P[mt+1],Et=Q(b,.8);T(_t=>Ke(i,[[_t*x,O,St],[_t*x,O,st],[_t*.8,V,q+.35],[_t*.8,V,q-.35]],[_t,-.3,0],Et)),Ke(i,[[-x,O,St],[x,O,St],[.8,V,q-.35],[-.8,V,q-.35]],[0,-.3,-1],Q(Et,.85)),Ke(i,[[-x,O,st],[x,O,st],[.8,V,q+.35],[-.8,V,q+.35]],[0,-.3,1],Q(Et,.85)),Gn(s,-1.1,1.1,V-.04,q,.14,C,c("#55585F")),Vn(s,0,q,X+.52,X+.72,.34,C,c("#6f737a"),c("#5b5f66"))}),s.box(ut,-.75,-.45,X+.58,X+.62,u+.2,d-.2,c("#5b5f66")),s.box(ut,.45,.75,X+.58,X+.62,u+.2,d-.2,c("#5b5f66"));for(let[q,mt]of[[u,-1],[d,1]])for(let St of[-1.3,1.3])dr(s,St-.05,St+.05,[[q-.04,on],[q+.04,on],[q+.04,O],[q-.04,O]],I);Y(2.35),l.push([0,u+.3,u+1.9,2.5,3.05,"a"+n.i])}else if(h==="vpu"){let b=c("#8E3A26"),I=c("#6E2A1A"),X=3.5;B(X,b),Ea(i,x+.02,X,.48,u-.03,d+.03,t?14:8,c("#8d9096"),Q(b,.9),.65),T(O=>{let z=(P,V)=>O>0?[x+P,x+V]:[-x-V,-x-P];$e(s,O,x+.004,u,d,3.16,3.3,c("#F2C230"));for(let P of[.3,.7]){let V=u+m*P;s.box(ut,...z(0,.05),on+.05,3.02,V-1.2,V+1.2,I),s.box(ut,...z(.02,.08),3.02,3.1,V-1.9,V+1.9,Q(I,.8)),$e(s,O,x+.055,V-.015,V+.015,on+.08,3,U);for(let q of[-.15,.15])s.box(ut,...z(.05,.09),1.95,2.5,V+q-.02,V+q+.02,c("#D8C6B8"));if(t)for(let q=1;q<8;q++)for(let mt of[-1.15,.05])$e(s,O,x+.054,V+mt,V+mt+1.1,on+.05+q*.23,on+.066+q*.23,Q(I,.8))}for(let P of[.06,.5,.94]){let V=u+m*P;for(let q=0;q<4;q++)$e(s,O,x+.006,V-.35,V+.35,2.75+q*.09,2.8+q*.09,U)}});for(let[O,z]of[[u,-1],[d,1]])for(let P of[-.75,0,.75])s.box(ut,P-.05,P+.05,on,X,...z>0?[O,O+.05]:[O-.05,O],I);Y(2.3),l.push([0,-1.45,1.45,2.35,2.85,"k"])}else{let b=c("#A63A32"),I=p-3.05,X=3.5,O=[[-I+.75,-I+2],[I-2,I-.75]];T(z=>$e(i,z,x,-I,I,on,X,b));for(let z of[-1,1])Ke(i,[[-x,on,z*I],[x,on,z*I],[x,X,z*I],[-x,X,z*I]],[0,0,z],Q(b,.92));Ea(i,x+.12,X,.42,-p+.05,p-.05,t?14:8,c("#A9ACB1"),c("#8f9297"),.6),Ke(i,[[-x-.1,X,-p+.06],[x+.1,X,-p+.06],[x+.1,X,p-.06],[-x-.1,X,p-.06]],[0,-1,0],c("#d9d5c8")),Vn(s,.5,I-1,X+.3,X+.8,.1,8,c("#3E4046"));for(let z=0;z<=9;z++)N(tn(-I+z*2*I/9,-I+.05,I-.05),on,X,Q(b,.8),.03,.02);T(z=>{$e(s,z,x+.03,-I,I,1.62,1.74,E);for(let[P,V]of O)qn(s,z,x+.032,Ti(P-.07,V+.07,2.18,3.17,.06),c("#E8E4D8")),qn(r,z,x+.038,Ti(P,V,2.25,3.1,.05),c("#0d131a")),qn(o,z,x+.044,Ti(P+.03,V-.03,2.28,3.07,.05),Q([1,.83,.52],.75));s.box(ut,...z>0?[x+.02,x+.05]:[-x-.05,-x-.02],on+.04,3.22,-.6,.6,Q(b,.76)),qn(r,z,x+.056,Ti(-.34,.34,2.45,3.05,.05),c("#0d131a")),qn(o,z,x+.062,Ti(-.31,.31,2.48,3.02,.05),Q([1,.83,.52],.75));for(let P of[-.72,.72])Vn(s,z*(x+.07),P,1.4,2.9,.02,5,E);for(let P of[.5,.82])s.box(ut,...z>0?[1.2,1.58]:[-1.58,-1.2],P-.03,P,-.6,.6,c("#7C7F85"))});for(let z of[-1,1]){s.box(ut,-.42,.42,on,3.2,...z>0?[I,I+.03]:[-I-.03,-I],Q(b,.76));{let V=z*(I+.035);Ke(r,[[-.25,2.4,V],[.25,2.4,V],[.25,3,V],[-.25,3,V]],[0,0,z],c("#0d131a")),Ke(o,[[-.23,2.42,V+z*.006],[.23,2.42,V+z*.006],[.23,2.98,V+z*.006],[-.23,2.98,V+z*.006]],[0,0,z],[.8,.66,.42])}let P=z*(p-.14);for(let V of[-1.42,1.42])s.box(ut,V-.035,V+.035,on,X+.02,P-.035,P+.035,E);for(let V of[-.95,-.48,0,.48,.95])s.box(ut,V-.02,V+.02,on,2.25,P-.02,P+.02,E);for(let V of[1.75,2.25])s.box(ut,-1.42,1.42,V-.025,V+.025,P-.025,P+.025,E);T(V=>{for(let q of[1.75,2.25])s.box(ut,V*1.42-.025,V*1.42+.025,q-.025,q+.025,Math.min(P,z*(I+.9)),Math.max(P,z*(I+.9)),E);for(let q=0;q<3;q++){let mt=Nt(P,z*(I+.9),(q+1)/3);s.box(ut,V*1.42-.02,V*1.42+.02,on,2.25,mt-.02,mt+.02,E)}})}{let z=0;rs(s,{x:.75,y:on,z:p-1.3,rx:1,rz:0},()=>[.3,.35,.4,.6,.5,.9][z++%6])}if(e){let z=p;s.box(ut,-.14,.14,2.36,2.68,z-.12,z-.02,U),a.box(ut,-.1,.1,2.42,2.62,z-.02,z,[1,1,1]);for(let P of[-1.25,1.25])s.box(ut,P-.12,P+.12,1.34,1.6,z-.08,z,U),a.box(ut,P-.08,P+.08,1.39,1.55,z,z+.02,[1,1,1]);s.box(ut,.5,1.1,2.42,2.92,z-.1,z-.06,c("#F2C230"));for(let[P,V,q,mt]of[[.57,.63,2.5,2.84],[.57,.75,2.5,2.56]])s.box(ut,P,V,q,mt,z-.06,z-.05,U);{let P=(V,q)=>[V,q,z-.05];Ke(s,[P(.8,2.84),P(.86,2.84),P(.94,2.5),P(.9,2.5)],[0,0,1],U),Ke(s,[P(.98,2.84),P(1.04,2.84),P(.94,2.5),P(.9,2.5)],[0,0,1],U)}}l.push([0,-I+2.15,-I+3.6,2,2.4,"g"]),l.push([0,I-3.35,I-2.15,2,2.4,"v"])}return{body:i,det:s,gls:r,glow:o,tail:a,bg:[-af,af],mk:l.map(b=>[b[1],b[2],b[3],b[4],b[5],b[6]||x+.06])}}function yy(n){let t=new Map;for(let r of n){let o="rgba(255,255,255,.9)",a="rgba(30,34,40,.88)";r.t==="tank"?(t.set("b"+r.i,["BTPN",r.no,a]),t.set("h"+r.hz,[r.hz,null,"#15161A","#F28C28"])):r.t==="ds"?r.nm.forEach((l,c)=>l.forEach((h,p)=>{h&&t.set("n"+h+(r.dk[c][p]?1:0),[h,null,r.dk[c][p]?a:o])})):r.t==="vpu"?t.set("k",["KISAN RAIL",null,o]):r.t==="brk"?(t.set("g",["GUARD",null,o]),t.set("v",["BVZI",null,o])):t.set("a"+r.i,[{bcn:"BCNA",boxn:"BOBRN",acr:"BCACBM",bcfc:"BCFC"}[r.t],r.no,r.t==="bcfc"?a:o])}let e=Math.ceil(t.size/4),i=new Map,s=gs(1024,e*96,r=>{let o=0;r.textBaseline="middle";for(let[a,[l,c,h,p]]of t){let f=o%4*256,u=Math.floor(o/4)*96;i.set(a,[f/1024,1-(u+96)/(e*96),(f+256)/1024,1-u/(e*96)]),o++,p&&(r.fillStyle="#15161A",r.fillRect(f+1,u+1,254,94),r.fillStyle=p,r.fillRect(f+8,u+6,240,84)),r.fillStyle=h,r.textAlign=c?"left":"center";let d=(x,m,g,E)=>{r.font=`${E} ${g}px "IBM Plex Sans",sans-serif`,r.fillText(x,c?f+4:f+128,m,246)};c?(d(l,u+32,54,700),d(c,u+76,32,600)):d(l,u+50,p?74:58,700)}});return s.anisotropy=8,{t:s,at:i}}function vy(n,t){let e=[],i=[],s=[];for(let[o,a,l,c,h,p]of n){let f=t.get(h);if(f)for(let u of[1,-1]){let[d,x]=u>0?[a,o]:[o,a],m=[[l,d,f[0],f[1]],[l,x,f[2],f[1]],[c,x,f[2],f[3]],[c,d,f[0],f[3]]];for(let g of[0,1,2,0,2,3])e.push(u*p,m[g][0],m[g][1]),i.push(u,0,0),s.push(m[g][2],m[g][3])}}if(!e.length)return null;let r=new $n;return r.setAttribute("position",new mn(e,3)),r.setAttribute("normal",new mn(i,3)),r.setAttribute("uv",new mn(s,2)),r}function My(n){let t=n.kind==="metro",e=n.S||{},i=n.c||[],s=n.s||"band",[r,o]=i,a=(u,d,x)=>[u,d,u,d,x],l=t?{band:[a(.66,.77,r),a(.79,.825,o)],twin:[a(.62,.68,r),a(.71,.77,o)],skirt:[a(.7,.93,r),a(.64,.675,o)],roof:[a(.15,.17,r),a(.74,.79,o),a(.81,.84,r)],split:[a(.6,.65,o)],wave:[[.56,.66,.76,.86,r],[.68,.715,.88,.915,o]]}[s]:e.ac?[a(.605,.68,e.line),a(.82,.85,e.line)]:[a(.65,.672,e.line)];if(n.kind==="mu"){let u=gf(e),d=v("#aeb4bb");return{me:!1,L:20.8,n:n.n,d:[.27,.73],DH:.92,st:e.bands.map(([x,m,g])=>a(x,x+m,g)),base:x=>x<.15?ri(d,u(0),x<.1?0:.35):u(x),rows:e.g.map(x=>x[0]).filter(x=>x>.2&&x<1),see:!0,ac:!1,door:e.g[e.g.length-1][1],face:e.cab,cf:v(e.cab),dz:n.diesel,NZ:.75,lean:.32,tp:.1}}let c=(n.b||["#F6F8FA","#DDE2E8","#B9C0C9"]).map(v),h=t?null:[e.top,e.top2,e.low,e.low2].map(v),p=t?v(r):null,f=t?u=>u<.15?s==="roof"||s==="split"?p:ri(c[0],v("#c3c9d1"),.5):s==="split"&&u<.6?p:u<.6?ri(c[0],c[1],u/.6):ri(c[1],c[2],(u-.6)/.4):u=>u<.15?ri(v(e.roof),h[0],u<.1?0:.35):u<.62?ri(h[0],h[1],u/.62):ri(h[2],h[3],(u-.62)/.38);return{me:t,L:t?21.6:20.8,n:n.n,d:t?[.2,.5,.8]:[.27,.73],DH:t?.78:.92,st:l,base:f,see:!!e.see,ac:t||!!e.ac,door:t?"#D3D9E0":e.door,face:t?n.f||"#1C2633":e.low,NZ:t?1.75:.75,lean:t?1:.32,tp:t?.2:.1}}function by(n,t,e,i,s){let r=new He,o=new He,a=new He,l=new He,c=new He,h=new He,p=new He,f=new He,u=n.L,d=pf,x=co,m=is,g=lt=>m+(1-lt)*x,E=-u/2,F=u/2,D=t<0?E+n.NZ:E,U=t>0?F-n.NZ:F,C=n.d.map(lt=>E+u*lt),S=n.DH,T=(lt,Ut=0)=>je(lt*7+s*31,Ut+3),$=v("#15181d"),Y=v("#2c3037"),B=v("#5d646e"),N=v("#0d131a"),k=ho-.06,b=g(n.me?.13:.19),I=lt=>1-(lt-m)/x,X=(lt,Ut)=>Nt(lt[0],lt[2],(Ut-E)/u),O=(lt,Ut)=>Nt(lt[1],lt[3],(Ut-E)/u),z=(lt,Ut,Z,ct,Dt)=>{for(let it of n.st)qn(lt,Ut,Z,[[ct,g(O(it,ct))],[Dt,g(O(it,Dt))],[Dt,g(X(it,Dt))],[ct,g(X(it,ct))]],v(it[4]))},P=[.15,.3,.45,.6,.62,.8,1,...n.rows||[]].sort((lt,Ut)=>lt-Ut);{let lt=[...P,I(k),I(b)].filter(Z=>Z>=.15).sort((Z,ct)=>Z-ct),Ut=[D,...C.flatMap(Z=>[Z-S,Z+S]),U];for(let Z of[1,-1]){for(let ct=0;ct<lt.length-1;ct++){let Dt=g(lt[ct+1]),it=g(lt[ct]);if(!(it-Dt<.004))for(let zt=0;zt<Ut.length-1;zt++)zt%2&&(Dt+it)/2>k&&(Dt+it)/2<b||$e(r,Z,d,Ut[zt],Ut[zt+1],Dt,it,n.base((lt[ct]+lt[ct+1])/2))}for(let ct=0;ct<Ut.length-1;ct+=2)z(o,Z,d+.004,Ut[ct],Ut[ct+1]);$e(o,Z,d+.006,D,U,m,m+.07,Y),o.box(ut,...Z>0?[d-.02,d+.035]:[-d-.035,-d+.02],g(.15)-.025,g(.15)+.02,D,U,Q(n.base(.1),.75))}Ke(r,[[-d,m,E],[d,m,E],[d,m,F],[-d,m,F]],[0,-1,0],$)}let V=e?9:5,q=[],mt=t>0?F:E,St=[...new Set([...n.rows||[],1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...n.st.flatMap(lt=>[X(lt,mt),O(lt,mt)])])].filter(lt=>lt>=.15).sort((lt,Ut)=>Ut-lt);for(let lt of St)q.push([d,g(lt),1,0,lt]);for(let lt=1;lt<V*2;lt++){let Ut=lt/(V*2)*Math.PI,Z=Math.sin(Ut),ct=Math.cos(Ut);q.push([Math.sign(ct)*Math.pow(Math.abs(ct),.72)*d,g(.15)+Math.pow(Z,.86)*x*.15,ct*.9,Z+.12,.15-Z*.15])}for(let lt of[...St].reverse())q.push([-d,g(lt),-1,0,lt]);for(let lt=0;lt<q.length-1;lt++){let Ut=q[lt],Z=q[lt+1],ct=(Ut[4]+Z[4])/2;ct<.15&&Ke(r,[[Ut[0],Ut[1],D],[Ut[0],Ut[1],U],[Z[0],Z[1],U],[Z[0],Z[1],D]],[Ut[2]+Z[2],Ut[3]+Z[3],0],n.base(ct),[[Ut[2],Ut[3],0],[Ut[2],Ut[3],0],[Z[2],Z[3],0],[Z[2],Z[3],0]]);for(let[Dt,it]of[[E,-1],[F,1]])it!==t&&Ke(r,[[Ut[0],Ut[1],Dt],[Z[0],Z[1],Dt],[Z[0],m,Dt],[Ut[0],m,Dt]],[0,0,it],Q(n.base(.9),.8))}if(t){let lt=t<0?D:U,Ut=t<0?E:F,Z=kt=>(kt-m)/x,ct=kt=>{for(let Ct of n.st)if(kt>=X(Ct,Ut)&&kt<O(Ct,Ut))return v(Ct[4]);return n.base(kt)},Dt=e?8:4,it=(kt,Ct)=>{let H=1-Math.cos(Ct*Math.PI/2),Wt=Math.sin(Ct*Math.PI/2);return[kt[0]*(1-n.tp*H),m+(kt[1]-m)*(1-.035*H*Z(kt[1])),lt+t*(n.NZ*Wt-n.lean*Z(kt[1])*Wt*Wt)]},zt=(kt,Ct)=>{let H=Math.sin(Ct*Math.PI/2);return[kt[2]*(1-H*.8),kt[3]*(1-H*.8)+H*.15,t*H]},Gt=v(n.face);for(let kt=0;kt<Dt;kt++)for(let Ct=0;Ct<q.length-1;Ct++){let H=q[Ct],Wt=q[Ct+1],ie=kt/Dt,me=(kt+1)/Dt,se=(H[4]+Wt[4])/2,Ae=n.me&&se>.06&&se<.56&&ie>=.24||n.cf&&se>.13&&ie>=.24?Gt:ct(se);Ke(r,[it(H,ie),it(H,me),it(Wt,me),it(Wt,ie)],[H[2]+Wt[2],H[3]+Wt[3],t*(ie+me)*.6],Ae,[zt(H,ie),zt(H,me),zt(Wt,me),zt(Wt,ie)])}let Yt=q.length-1,Ht=[0,.12,t];for(let kt=0;kt<Yt/2-.5;kt++){let Ct=q[kt],H=q[kt+1],Wt=q[Yt-kt-1],ie=q[Yt-kt],me=(Ct[4]+H[4])/2;Ke(r,[it(Ct,1),it(H,1),it(Wt,1),it(ie,1)],Ht,n.me?me<.56?Gt:ct(me):n.cf&&me>.13?Gt:ct(me))}let Ot=(kt,Ct,H=.012)=>{let Wt=it([kt/(1-n.tp),g(Ct)],1);return[Wt[0],Wt[1],Wt[2]+t*H]},Zt=(kt,Ct,H,Wt,ie,me,se)=>{for(let Ae of Ct<0&&H>0?[0]:[1,-1]){let _e=Ae||1;Ke(kt,[Ot(_e*Ct,ie,me),Ot(_e*H,ie,me),Ot(_e*H,Wt,me),Ot(_e*Ct,Wt,me)],Ht,se)}},$t=(kt,Ct,H,Wt,ie,me)=>{for(let se of[1,-1]){let Ae=[],_e=e?14:8;for(let J=0;J<_e;J++){let L=J/_e*6.2832;Ae.push(Ot(se*Ct+Math.cos(L)*Wt,H+Math.sin(L)*Wt/x,ie))}let ge=Ot(se*Ct,H,ie);for(let J=0;J<_e;J++){let L=Ae[J],Lt=Ae[(J+1)%_e];Ke(kt,[ge,L,Lt,Lt],Ht,me)}}};if(n.me)Zt(a,-1.16,1.16,.2,.53,.014,N),Zt(o,-.012,.012,.2,.53,.02,B),Zt(o,-1.1,1.1,.905,.915,.012,B),Zt(a,.62,1.2,.6,.68,.014,N),Zt(p,.7,1.12,.615,.64,.03,[1,1,1]),Zt(f,.7,1.12,.652,.668,.03,[1,1,1]),o.box(ut,-.28,.28,.62,.98,...t<0?[E-.28,E+.4]:[F-.4,F+.28],Y),Zt(o,.2,.215,.3,.52,.03,Y);else{Zt(o,.04,1.34,.225,.545,.01,B),Zt(a,.08,1.3,.24,.53,.018,N),Zt(o,.5,.52,.36,.53,.03,Y),Zt(o,-.02,.02,.2,.93,.014,Q(n.base(.8),.6)),$t(o,1.02,.735,.2,.014,Y),$t(p,1.02,.735,.15,.03,[1,1,1]),$t(f,1.02,.86,.085,.03,[1,1,1]),$t(o,.55,.8,.1,.02,v("#2a2d34")),Zt(o,.25,.42,.78,.83,.016,$);let kt=t<0?E:F;La(o,kt,t,e,.7);for(let Ct of[1,-1])o.box(ut,Ct*1.1-.5,Ct*1.1+.5,.35,.95,...t<0?[kt-.02,kt+.1]:[kt-.1,kt+.02],Y);for(let Ct of[1,-1]){let H=t<0?D+.12:U-1.3,Wt=H+1.18;$e(o,Ct,d+.006,H-.05,Wt+.05,g(.55),g(.215),B),$e(a,Ct,d+.012,H,Wt,g(.535),g(.23),N),$e(o,Ct,d+.02,H+.57,H+.62,g(.535),g(.23),B)}}n.led={e:t,P:[Ot(-t*.74,.205,.03),Ot(t*.74,.205,.03),Ot(t*.74,.145,.03),Ot(-t*.74,.145,.03)]},n.me&&(n.led.P=[Ot(-t*.7,.185,.03),Ot(t*.7,.185,.03),Ot(t*.7,.12,.03),Ot(-t*.7,.12,.03)]),Zt(o,-.8,.8,n.me?.112:.137,n.me?.192:.213,.016,$)}let st=t?n.led.P:null,Et=0,_t=(lt,Ut,Z,ct,Dt)=>{let it=Et++,zt=g(ct),Gt=g(Z);for(let Yt of[1,-1]){let Ht=it*2+(Yt>0?1:0);if(qn(o,Yt,d+.008,Ti(lt-.06,Ut+.06,zt-.06,Gt+.06,Dt===2?.03:.13),B),qn(a,Yt,d+.014,Ti(lt,Ut,zt,Gt,Dt===2?.02:.1),N),T(Ht,5)<.94&&qn(l,Yt,d+.018,Ti(lt+.03,Ut-.03,zt+.03,Gt-.03,.05),Q(n.ac?[.95,.95,.86]:[1,.86,.58],.8)),e){let Zt=Math.max(1,Math.round((Ut-lt)/.62));for(let $t=0;$t<Zt;$t++)if(T(Ht,$t)<.8){let kt=Nt(lt,Ut,($t+.5)/Zt)+(T(Ht,$t+20)-.5)*.16,Ct=T(Ht,$t+30)<(n.me?.55:.35)?.2:0,H=zt+.02;qn(o,Yt,d+.021,Ti(kt-.17,kt+.17,H,H+.24+Ct,.07),Q(v(ti[T(Ht,$t+40)*ti.length|0]),.55)),qn(o,Yt,d+.021,Ti(kt-.09,kt+.09,H+.23+Ct,H+.44+Ct,.085,3),Q(v(Pi[T(Ht,$t+60)*Pi.length|0]),.65))}}let Ot=v("#cfd5db");if(Dt===2)for(let Zt of[.34,.67])$e(o,Yt,d+.028,lt,Ut,Nt(zt,Gt,Zt)-.018,Nt(zt,Gt,Zt)+.018,Ot);if(Dt){let Zt=(lt+Ut)/2;$e(o,Yt,d+.028,Zt-.02,Zt+.02,zt,Gt,Ot)}}};{let lt=[E+(t<0?n.me?3:99:.12),...C.flatMap(Ut=>[Ut-S-.12,Ut+S+.12]),F-(t>0?n.me?3:99:.12)];for(let Ut=0;Ut<lt.length;Ut+=2){let Z=lt[Ut],ct=lt[Ut+1];if(n.me)ct-Z>.9&&_t(Z+.2,ct-.2,.18,.56,0);else if(ct>Z){let Dt=Ut===0||Ut===lt.length-2?2:3,it=1.6;for(let zt of a1(Z,ct,Dt,it))_t(zt,zt+it,.245,.525,n.ac?1:2)}}}let Pt=v(n.me?"#d8dbde":"#c9c4b4"),Ft=(lt,Ut,Z,ct)=>{let Dt=ho;o.box(ut,lt-.11,lt+.11,Dt,Dt+.8,Ut-.15,Ut+.15,v("#2b3240")),o.box(ut,lt-.13,lt+.13,Dt+.78,Dt+1.38,Ut-.2,Ut+.2,v(ti[T(Z,71)*ti.length|0])),o.box(ut,lt-.1,lt+.1,Dt+1.42,Dt+1.66,Ut-.095,Ut+.095,v(Pi[T(Z,72)*Pi.length|0])),o.box(ut,lt-.11,lt+.11,Dt+1.6,Dt+1.72,Ut-.105,Ut+.105,$)};if(C.forEach((lt,Ut)=>{for(let Z of[1,-1]){let ct=lt-S,Dt=lt+S,it=Z*.5,zt=Z*d,Gt=[Z,0,0];if(Ke(o,[[it,k,ct],[it,k,Dt],[it,b,Dt],[it,b,ct]],Gt,Pt),Ke(l,[[it+Z*.02,k,ct],[it+Z*.02,k,Dt],[it+Z*.02,b,Dt],[it+Z*.02,b,ct]],Gt,n.ac?[.72,.7,.62]:[.62,.52,.34]),Ke(o,[[it,k,ct],[zt,k,ct],[zt,b,ct],[it,b,ct]],[0,0,1],Q(Pt,.8)),Ke(o,[[it,k,Dt],[zt,k,Dt],[zt,b,Dt],[it,b,Dt]],[0,0,-1],Q(Pt,.8)),Ke(o,[[it,k,ct],[zt,k,ct],[zt,k,Dt],[it,k,Dt]],[0,1,0],v("#6b655b")),Ke(o,[[it,b,ct],[zt,b,ct],[zt,b,Dt],[it,b,Dt]],[0,-1,0],Q(Pt,.6)),Vn(o,Z*1.05,lt,ho,b,.022,5,v("#e3b93a")),n.ac)for(let Yt of[-1,1]){let Ht=Z>0?o:Yt<0?c:h,Ot=Math.min(lt,lt+Yt*S),Zt=Math.max(lt,lt+Yt*S),$t=d+.03;if(n.me)for(let kt=0;kt<P.length-1;kt++){let Ct=Math.max(g(P[kt+1]),k-.03),H=Math.min(g(P[kt]),b+.03);H>Ct&&$e(Ht,Z,$t,Ot,Zt,Ct,H,n.base((P[kt]+P[kt+1])/2))}else $e(Ht,Z,$t,Ot,Zt,k-.03,b+.03,v(n.door));n.me&&$e(Ht,Z,$t,Ot,Zt,b-.05,b+.03,n.base(.2)),z(Ht,Z,$t+.004,Ot,Zt),$e(Ht,Z,$t+.008,Yt<0?Zt-.025:Ot,Yt<0?Zt:Ot+.025,k,b,$);for(let kt of[Ot,Zt])$e(Ht,Z,$t+.006,kt-.012,kt+.012,k-.03,b+.03,B);qn(Ht,Z,$t+.008,Ti(Ot+.13,Zt-.13,g(.55),g(.2),.1),B),qn(Ht,Z,$t+.012,Ti(Ot+.17,Zt-.17,g(.54),g(.212),.08),N)}else{for(let Yt of[ct,Dt])$e(o,Z,d+.01,Yt-.07,Yt+.07,k-.05,b+.07,v(n.door));$e(o,Z,d+.01,ct,Dt,b,b+.07,v(n.door)),$e(o,Z,d+.012,ct,Dt,k-.06,k,v("#aeb4bb"));for(let[Yt,Ht]of[[-.5,.8],[.5,.8],[0,.45]])T(Ut*9+Yt*4,Z+5)<Ht&&Ft(Z*(d-.3+(Yt?0:-.4)),lt+Yt,Ut*9+Yt*4+Z,Z)}}}),n.ac)for(let lt of C)for(let Ut of[1,-1])o.box(ut,...Ut>0?[d,d+.06]:[-d-.06,-d],b+.04,b+.1,lt-S*2,lt+S*2,B);{let lt=g(0),Ut=v("#a5aab1");if(n.ac){for(let ct of[-u*.28,u*.28])if(o.box(ut,-1,1,lt-.12,lt+.2,ct-1.6,ct+1.6,Ut),o.box(ut,-.8,.8,lt+.2,lt+.25,ct-1.4,ct+1.4,v("#8b9098")),e)for(let Dt of[-.75,.75])Vn(o,0,ct+Dt,lt+.25,lt+.28,.46,14,Y)}else for(let ct=0;ct<7;ct++)if(!(i&&Math.abs(ct-3)<2))for(let Dt of[-.6,.6])o.box(ut,Dt-.16,Dt+.16,lt-.14,lt+.07,Nt(E+2.2,F-2.2,ct/6)-.2,Nt(E+2.2,F-2.2,ct/6)+.2,Ut);for(let ct of[-1.05,1.05])o.box(ut,ct-.04,ct+.04,lt-.17,lt-.05,D+.4,U-.4,Q(Ut,.8));if(n.dz&&t){o.box(ut,-.7,.7,lt-.1,lt+.22,-1.6,1.6,v("#5b6068"));for(let ct of[-.8,.8])Vn(o,0,ct,lt+.2,lt+.42,.2,e?12:7,v("#3a3d43"),$)}let Z=n.me?[E+3.9,F-3.9]:[E+3.3,F-3.3];for(let[ct,Dt,it,zt,Gt]of[[Z[0]+2.3,-2.3,1.2,.42,"#4B5058"],[-1.9,1.1,1.25,.36,"#646A73"],[1.5,Z[1]-2.3,1.2,.45,"#4B5058"]])if(o.box(ut,-it,it,zt,m,ct,Dt,v(Gt)),e)for(let Yt of[1,-1])for(let Ht=ct+.25;Ht<Dt-.4;Ht+=.5)$e(o,Yt,it+.005,Ht,Ht+.3,zt+.12,.94,Q(v(Gt),.72));for(let ct of[-.95,.95])o.box(ut,ct-.06,ct+.06,.9,m,D+.1,U-.1,Y);for(let ct of[-1,1])ct!==t&&o.box(ut,-.2,.2,.6,.92,...ct<0?[E-.34,E+.6]:[F-.6,F+.34],Y);return{body:r,det:o,gls:a,glow:l,lA:c,lB:h,lamp:p,tail:f,bg:Z,DC:C,ledP:st}}}function $0(n){let t=new He,e=v("#2B2D33"),i=v("#43464e"),s=n?8:4;for(let r=0;r<s;r++){let o=Nt(-ss/2,ss/2,r/s),a=Nt(-ss/2,ss/2,(r+1)/s),l=r%2?1.46:1.37;t.box(ut,-l,l,r%2?1.32:1.38,r%2?3.74:3.66,o,a,r%2?e:i)}return t}function j0(n,t,e,i,s,r){let o=c=>t*(c<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-c)/.1,2))):1),a=(c,h)=>[c*o(h),e(h),-(n-i(h)-s*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(c),r)),1/r)))],l=(c,h)=>{let p=a(tn(c-.01,-1,1),h),f=a(tn(c+.01,-1,1),h),u=a(c,Math.max(0,h-.01)),d=a(c,Math.min(1,h+.01)),x=[f[0]-p[0],f[1]-p[1],f[2]-p[2]],m=[u[0]-d[0],u[1]-d[1],u[2]-d[2]],g=[x[1]*m[2]-x[2]*m[1],x[2]*m[0]-x[0]*m[2],x[0]*m[1]-x[1]*m[0]],E=Math.hypot(...g)||1;return g=g.map(F=>F/E),g[2]>0?g.map(F=>-F):g};return{at:a,N:l,wf:o,shell(c,h,p,f,u){let d=[];for(let x=0;x<=p;x++)d.push(Math.sin((x/p-.5)*Math.PI));for(let x=0;x<h.length-1;x++){let m=h[x],g=h[x+1],E=f((m+g)/2);for(let F=0;F<p;F++)Ke(c,[a(d[F],m),a(d[F+1],m),a(d[F+1],g),a(d[F],g)],[0,.05,-1],E,[l(d[F],m),l(d[F+1],m),l(d[F+1],g),l(d[F],g)]);for(let F of[1,-1]){let D=a(F,m),U=a(F,g),C=m<.1?.6:0;Ke(c,[D,U,[U[0],U[1],u],[D[0],D[1],u]],[F,C,0],E)}}for(let x=0;x<p;x++){let m=a(d[x],0),g=a(d[x+1],0);c.up(m,g,[g[0],g[1],u],[m[0],m[1],u],f(0))}},sheet(c,h,p,f,u=5,d=3){let x=(m,g)=>{let E=Nt(Nt(h[0][0],h[1][0],m),Nt(h[3][0],h[2][0],m),g),F=Nt(Nt(h[0][1],h[1][1],m),Nt(h[3][1],h[2][1],m),g),D=a(E,F),U=l(E,F);return[[D[0]+U[0]*p,D[1]+U[1]*p,D[2]+U[2]*p],U]};for(let m=0;m<u;m++)for(let g=0;g<d;g++){let E=x(m/u,g/d),F=x((m+1)/u,g/d),D=x((m+1)/u,(g+1)/d),U=x(m/u,(g+1)/d);Ke(c,[E[0],F[0],D[0],U[0]],E[1],f,[E[1],F[1],D[1],U[1]])}}}}var K0=n=>t=>{for(let e=0;e<n.length-1;e++)if(t<=n[e+1][0])return Nt(n[e][1],n[e+1][1],tn((t-n[e][0])/(n[e+1][0]-n[e][0])));return n[n.length-1][1]};function Sy(n,t){let e=new He,i=new He,s=new He,r=new He,o=new He,a=new He,l=new He,c=qs/2-.55,h=1.55,p=T=>is+(1-T)*co,f=T=>v(T),u=f("#15181d"),d=f("#33353b"),x=f("#0d141c"),m=f(n.rail),g=f("#50565f"),E=f("#9aa0a8"),F=n.k==="hood",D=n.k==="dual",U=[1,1,1],C=(T,$=-1)=>{let Y=-c,B=f("#2b2e34");for(let[N,k]of[[-1.4,0],[0,1.4]]){let b=N<0?[N,k]:[N,k];Ke(T,[[b[0],.95,Y+(N<0?.1:-.12)],[b[1],.95,Y+(N<0?-.12:.1)],[b[1],.28,Y+(N<0?-.3:.02)],[b[0],.28,Y+(N<0?.02:-.3)]],[0,0,-1],B);for(let I=0;I<4;I++){let X=(I+.5)/4,O=Nt(b[0],b[1],X),z=Y+(N<0?Nt(.08,-.16,X):Nt(-.16,.08,X))-.06;T.box(ut,O-.05,O+.05,.34,.9,z-.03,z,m)}}T.box(ut,-1.45,1.45,.94,1.06,Y-.02,Y+.4,d),La(T,Y,-1,t)},S=(T,$,Y,B,N,k,b,I,X)=>{let O=p(b),z=p(k);$e(T,$,Y+.004,B-.05,N+.05,O-.05,z+.05,Q(g,.8)),$e(T,$,Y+.009,B,N,O,z,X?f("#33363B"):u);for(let P=0;P<I;P++)if(X){let V=Nt(B,N,(P+.5)/I),q=(N-B)/I*.28;$e(T,$,Y+.02,V-q,V+q,O,z,f("#85888C"))}else{let V=Nt(O,z,(P+.5)/I),q=(z-O)/I*.28;$e(T,$,Y+.02,B,N,V-q,V+q,f("#6d7279"))}};if(!F&&!D){let T=n.k==="aero",$=T?b=>1.77*Math.pow(tn((.7-b)/.7),1.9):K0([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),Y=j0(c,h,p,$,T?1.15:.42,T?2.5:4.5),B=n.lou,N=b=>b<.035?f("#A9ADB3"):f(B?b<.6?n.body:b<.69?n.s1:b<.74?n.body:n.low:b<.58?n.body:b<.66?n.s1:b<.72?n.s2:n.low),k=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];Y.shell(e,k,t?22:12,N,0);for(let b of[1,-1]){let I=(X,O)=>[b*X,O];Y.sheet(i,[I(.05,.1),I(T?.74:.86,.1),I(T?.8:.9,.41),I(.05,.41)],.012,u),Y.sheet(s,[I(.075,.12),I(T?.71:.83,.12),I(T?.77:.87,.39),I(.075,.39)],.022,x),Y.sheet(i,[I(.3,.4),I(.33,.4),I(.5,.17),I(.48,.17)],.05,f("#20242b"),1,3),Y.sheet(i,[I(.52,.6),I(.82,.6),I(.82,.7),I(.52,.7)],.015,u,3,2),Y.sheet(r,[I(.69,.615),I(.79,.615),I(.79,.685),I(.69,.685)],.03,U,2,2),Y.sheet(o,[I(.55,.615),I(.65,.615),I(.65,.685),I(.55,.685)],.03,U,2,2),Y.sheet(i,[I(.3,.8),I(.9,.8),I(.9,.82),I(.3,.82)],.04,m,4,1)}Y.sheet(i,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,u,4,2);for(let b of[-.2,.03])Y.sheet(r,[[b,.48],[b+.17,.48],[b+.17,.56],[b,.56]],.03,U,2,2);for(let b of[1,-1]){let I=P=>-(c-P*co),X=h;qn(i,b,X+.004,(T?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([P,V])=>[I(P),p(V)]),g),qn(s,b,X+.01,(T?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([P,V])=>[I(P),p(V)]),x);let O=I(.92),z=I(.68);for(let P of[[O-.02,O],[z,z+.02]])$e(i,b,X+.005,P[0]+.02-.02,P[1]+.01,p(.95),p(.09),g);$e(i,b,X+.005,z,O,p(.095),p(.085),g),$e(s,b,X+.01,z-.12-.46+0,z-.12,p(.36),p(.14),x);for(let P of[z+.09,O-.09-0])Vn(i,b*(X+.06),P+(P===z+.09,0),1.15,2.85,.02,5,m);for(let P of[.5,.78])i.box(ut,...b>0?[1.2,1.6]:[-1.6,-1.2],P-.03,P,O,z,f("#7C7F85"));if(B)for(let P of[1.6,2.05,2.5])S(i,b,X,I(P)+0,I(P)+1.05,.2,.51,t?7:4,0);else S(i,b,X,-5.4,-2.1,.17,.48,t?16:8,1),T||S(i,b,X,-1.55,-.75,.27,.39,4,0);$e(i,b,X+.003,-c+3.2,0,p(.972),p(.96),g)}{let b=p(0);i.box(ut,-.95,.95,b-.02,b+.1,-6.6,-3.6,f("#8D9197")),i.box(ut,-.9,.9,b-.02,b+.22,-1.9,0,f("#7f848b")),i.box(ut,-.03,.03,b+.42,b+.47,-5.2,0,f("#4C4F55"));for(let I of[-5,-3.2,-1.4])Vn(i,0,I,b+.08,b+.43,.07,7,f("#7A3A2C"));Gn(i,.35,.4,b+.1,-6.9,.07,6,E);for(let I of[-.45,-.2])i.box(ut,I-.05,I+.05,b,b+.12,-8.2,-7.7,f("#c7ccd2"))}i.box(ut,-1.3,1.3,.42,is,-2.9,-1.7,f("#57534F")),i.box(ut,-1.35,1.35,.36,is,-1.4,0,f("#6A6561")),C(i),Ke(e,[[-h,is,-c+.3],[h,is,-c+.3],[h,is,0],[-h,is,0]],[0,-1,0],u);for(let b of[e,i,s])ud(b)}else{let T=f(n.body),$=f(n.deck),Y=p(.86),B=(k,b,I,X,O=.95)=>{i.box(ut,k-.02,k+.02,Y+O-.04,Y+O,b,I,m),i.box(ut,k-.015,k+.015,Y+O*.5,Y+O*.5+.03,b,I,m);for(let z=0;z<=X;z++){let P=Nt(b,I,z/X);i.box(ut,k-.02,k+.02,Y,Y+O,P-.02,P+.02,m)}},N=(k,b,I,X,O,z=1)=>{let V=[[k,Y],[k,Nt(Y,b,.22)],[k,p(.6)],[k,p(.51)],[k,p(.36)],[k,p(.34)],[k,b-.28],[k-.084,b-.084],[k-.28,b],[0,b]].filter((q,mt,St)=>!mt||q[1]>=St[mt-1][1]);for(let q of[1,-1])for(let mt=0;mt<V.length-1;mt++){let St=V[mt],st=V[mt+1],Et=[(st[1]-St[1])*q,St[0]-st[0],0],_t=Math.hypot(Et[0],Et[1])||1;if(!(_t<.001)&&(Ke(e,[[q*St[0],St[1],I],[q*st[0],st[1],I],[q*st[0],st[1],X],[q*St[0],St[1],X]],Et.map(Pt=>Pt/_t),O(1-((St[1]+st[1])/2-is)/co)),z))for(let[Pt,Ft]of[[I,-1],[X,1]])Ke(e,[[q*St[0],St[1],Pt],[q*st[0],st[1],Pt],[0,st[1],Pt],[0,St[1],Pt]],[0,0,Ft],O(1-((St[1]+st[1])/2-is)/co))}};e.box(ut,-1.52,1.52,is-.08,Y,-c,c,$);for(let k of[1,-1])$e(i,k,1.525,-c,c,Y-.05,Y-.02,f("#d9dce0"));Gn(i,-1.2,1.2,.62,-1.1,.36,t?14:8,f("#4E4A48")),i.box(ut,-1.2,1.2,.28,is-.1,-1.1,1.1,f("#4E4A48")),Gn(i,-1.2,1.2,.62,1.1,.36,t?14:8,f("#4E4A48"));for(let k of[1,-1])for(let b of[1,-1])for(let I=0;I<3;I++)i.box(ut,...k>0?[1.25,1.56]:[-1.56,-1.25],.42+I*.24,.45+I*.24,b*(c-.45)-.28,b*(c-.45)+.28,m);{let k=new He;C(k),ud(k);for(let b of["p","n","c"])for(let I of k[b])i[b].push(I)}if(D){let k=q=>f(q<.34?n.body:q<.51?n.w:q<.64?n.ye:n.body),b=q=>f(q<.54?n.cab:q<.67?n.ye:n.body),I=-c+3.35,X=new He,O=new He,z=new He,P=j0(c-.12,1.5,p,K0([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);N(1.18,p(.05),I,-I,k,0),P.shell(X,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],t?18:10,b,I),Ke(X,[[-1.5,Y,I],[1.5,Y,I],[1.5,p(.03),I],[-1.5,p(.03),I]],[0,0,1],f(n.cab));for(let q of[1,-1]){let mt=(st,Et)=>[q*st,Et],St=st=>-(c-st*co);P.sheet(O,[mt(.05,.13),mt(.82,.13),mt(.86,.43),mt(.05,.43)],.012,u),P.sheet(z,[mt(.08,.15),mt(.79,.15),mt(.83,.41),mt(.08,.41)],.022,x),P.sheet(O,[mt(.3,.42),mt(.33,.42),mt(.5,.2),mt(.48,.2)],.05,u,1,3),P.sheet(O,[mt(.5,.69),mt(.82,.69),mt(.82,.78),mt(.5,.78)],.015,u,3,2),P.sheet(r,[mt(.68,.7),mt(.8,.7),mt(.8,.77),mt(.68,.77)],.03,U,2,2),P.sheet(o,[mt(.53,.7),mt(.64,.7),mt(.64,.77),mt(.53,.77)],.03,U,2,2);for(let[st,Et]of[[.4,.6],[.68,.92]])$e(O,q,1.505,St(Et)-.04-0,St(st)+.04-0,p(.44),p(.14),g),$e(z,q,1.512,St(Et),St(st),p(.42),p(.16),x)}P.sheet(O,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,u,4,2);for(let q of[-.19,.03])P.sheet(r,[[q,.57],[q+.16,.57],[q+.16,.65],[q,.65]],.03,U,2,2);for(let[q,mt]of[[X,e],[O,i],[z,s]]){ud(q);for(let St of["p","n","c"])for(let st of q[St])mt[St].push(st)}for(let q of[-1.46,1.46])B(q,I+.1,-I-.1,t?11:7);for(let q of[1,-1]){S(i,q,1.18,-I-3.6,-I-.4,.18,.72,t?16:8,1);for(let mt=0;mt<=6;mt++){let St=Nt(I+.4,-I-4.1,mt/6);if($e(i,q,1.186,St-.012,St+.012,Y,p(.14),g),mt<6&&t)for(let st=0;st<5;st++)$e(i,q,1.187,St+.25,St+.95,p(.3+st*.04),p(.315+st*.04),Q(T,.55))}}let V=p(.05);for(let q of[-3.4,-1.9,3.6])Vn(i,0,q,V-.02,V+.12,.55,t?14:8,Q(T,.75),u);i.box(ut,-.25,.25,V,V+.34,.3,1.2,f("#3E4046"))}else{let k=P=>f(P>=.36&&P<.6?n.band:n.body),b=-c+1.35,I=b+1.35,X=I+2.1,O=c-1.35;N(1.05,p(.1),b,I+.1,k),N(1.15,p(.07),X-.1,O,k);{let V=p(-.03),q=p(.12);for(let mt of[1,-1]){for(let[St,st]of[[.12,.36],[.36,.6],[.6,.86]])$e(e,mt,1.5,I,X,p(st),p(St),k((St+st)/2));Ke(e,[[mt*1.5,q,I],[mt*1.5,q,X],[mt*.9,V,X],[mt*.9,V,I]],[mt*.6,.8,0],Q(T,.75));for(let[St,st]of[[I+.18,I+.95],[I+1.12,I+1.9]])qn(i,mt,1.5+.006,Ti(St-.06,st+.06,2.6,3.45,.08),f("#E8E4D8")),qn(s,mt,1.5+.014,Ti(St,st,2.66,3.39,.06),x)}e.up([-.9,V,I],[.9,V,I],[.9,V,X],[-.9,V,X],Q(T,.75));for(let[mt,St]of[[I,-1],[X,1]]){for(let[st,Et]of[[.12,.36],[.36,.6],[.6,.86]])Ke(e,[[-1.5,p(Et),mt],[1.5,p(Et),mt],[1.5,p(st),mt],[-1.5,p(st),mt]],[0,0,St],k((st+Et)/2));Ke(e,[[-1.5,q,mt],[1.5,q,mt],[.9,V,mt],[-.9,V,mt]],[0,0,St],T);for(let st of[1,-1]){let Et=(Pt,Ft)=>st>0?[Pt,Ft]:[-Ft,-Pt],_t=St*.012;for(let[Pt,Ft,lt,Ut]of[[.03,f("#E8E4D8"),i,0],[0,x,s,St*.008]]){let[Z,ct]=Et(1.1-Pt,1.42+Pt);Ke(lt,[[Z,2.66-Pt,mt+_t+Ut],[ct,2.66-Pt,mt+_t+Ut],[ct,3.38+Pt,mt+_t+Ut],[Z,3.38+Pt,mt+_t+Ut]],[0,0,St],Ft)}}}}for(let[P,V,q]of[[r,b,-1],[a,O,1]]){let mt=p(.16);i.box(ut,-.34,.34,mt-.16,mt+.16,...q<0?[V-.08,V]:[V,V+.08],u);for(let St of[-.16,.16])P.box(ut,St-.11,St+.11,mt-.11,mt+.11,...q<0?[V-.1,V-.08]:[V+.08,V+.1],U)}for(let P of[-.75,.75])o.box(ut,P-.08,P+.08,2,2.16,b-.04,b-.01,U);for(let P of[-1.46,1.46])B(P,X+.1,c-.1,t?9:6),B(P,-c+.1,I-.1,2);for(let P of[-c+.08,c-.08])for(let V of[[-1.46,-.45],[.45,1.46]]){i.box(ut,V[0],V[1],Y+.91,Y+.95,P-.02,P+.02,m);for(let q of V)i.box(ut,q-.02,q+.02,Y,Y+.95,P-.02,P+.02,m)}for(let P of[1,-1]){S(i,P,1.15,O-3,O-.4,.2,.7,t?13:7,1);for(let V=0;V<=7;V++){let q=Nt(X+.3,O-3.4,V/7);if($e(i,P,1.156,q-.012,q+.012,Y,p(.18),g),V<7&&t&&V%2===0)for(let mt=0;mt<6;mt++)$e(i,P,1.157,q+.2,q+.85,p(.26+mt*.045),p(.28+mt*.045),Q(T,.5))}}let z=p(.07);for(let P of[O-1,O-2.5])Vn(i,0,P,z-.02,z+.1,.6,t?14:8,Q(T,.75),u);i.box(ut,-.2,.2,z,z+.32,.6,1.4,f("#3E4046")),i.box(ut,-.5,.5,z-.02,z+.12,-1.6,-.4,Q(T,.7))}}return{body:e,det:i,gls:s,lamp:r,tail:o,lampB:a,bg:[-c+3.75,c-3.75],elec:!F&&!D}}var Pa=1.75,gd=.54;function wy(n){let t=new He,e=v("#4A4644"),i=v("#8a847e"),s=v("#1d1b1a"),r=n?12:6;for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];dr(t,...a(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],e),dr(t,...a(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],e),dr(t,...a(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],e);for(let l of[-Pa,0,Pa])t.box(ut,...a(1.02,1.22),gd-.18,.78,l-.24,l+.24,v("#5d5854")),Gn(t,...a(1.22,1.27),gd,l,.13,r,i,s);for(let l of[-Pa/2,Pa/2])for(let c=0;c<(n?4:2);c++)Vn(t,o*1.14,l,.36+c*.09,.41+c*.09,.13,r,c%2?i:s);Gn(t,...a(1.16,1.3),.86,-2.15,.12,r,v("#33302E")),Gn(t,...a(1.16,1.3),.86,2.15,.12,r,v("#33302E"))}return t.box(ut,-1.04,1.04,.5,.95,-2.3,2.3,s),t}function Ay(n){let t=document.createElement("canvas");t.width=1024,t.height=96;let e=t.getContext("2d");e.fillStyle="#F4F1E4",e.fillRect(0,0,1024,96),e.strokeStyle="#B4272D",e.lineWidth=8,e.strokeRect(4,4,1016,88),e.fillStyle="#1B2A52",e.font="700 56px 'IBM Plex Sans',sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(n.toUpperCase(),512,51,960);let i=new ma(t);return i.colorSpace=Ui,i.anisotropy=8,i}var Hc=(()=>{let n=(1+Math.sqrt(5))/2;return{v:[[-1,n,0],[1,n,0],[-1,-n,0],[1,-n,0],[0,-1,n],[0,1,n],[0,-1,-n],[0,1,-n],[n,0,-1],[n,0,1],[-n,0,-1],[-n,0,1]].map(e=>{let i=Math.hypot(...e);return e.map(s=>s/i)}),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})();function zn(n,t,e,i,s,r,o,a){let l=Hc.v.map(c=>{let h=.82+a()*.34;return[t+c[0]*s*h,e+c[1]*r*h,i+c[2]*s*h]});for(let[c,h,p]of Hc.f)n.tri(l[c],l[h],l[p],Q(o,.82+(Hc.v[c][1]+Hc.v[h][1]+Hc.v[p][1])/3*.26))}function Wn(n,t,e,i,s,r,o,a,l=0,c=0){for(let p=0;p<5;p++){let f=p/5*6.2832,u=(p+1)/5*6.2832;n.quad([t+Math.cos(u)*r,e,i+Math.sin(u)*r],[t+Math.cos(f)*r,e,i+Math.sin(f)*r],[t+l+Math.cos(f)*o,e+s,i+c+Math.sin(f)*o],[t+l+Math.cos(u)*o,e+s,i+c+Math.sin(u)*o],a)}}var sn=(n,t)=>n[t()*n.length|0];function Q0(n,t,e,i,s,r,o,a){let l=Q(v(sn(s.lf,o)),.85+o()*.35);if(r){let p=6.5+o()*5,f=(o()-.5)*2.6,u=(o()-.5)*2.6,d=a?6:8,x=o()*6,m=[t+f,e+p,i+u];Wn(n,t,e,i,p,.2,.13,v("#8a7355"),f,u);for(let g=0;g<d;g++){let E=x+g/d*6.2832,F=Math.cos(E),D=Math.sin(E),U=2.6+o()*.9,C=[m[0]+F*U*.55,m[1]+.55,m[2]+D*U*.55],S=[m[0]+F*U,m[1]-.9-o()*.6,m[2]+D*U],T=.42,$=[C[0]-D*T,C[1]-.16,C[2]+F*T],Y=[C[0]+D*T,C[1]-.16,C[2]-F*T],B=Q(l,.6);n.tri(m,$,C,l),n.tri(m,C,Y,l),n.tri($,S,C,l),n.tri(C,S,Y,l),n.tri(m,C,$,B),n.tri(m,Y,C,B),n.tri($,C,S,B),n.tri(C,Y,S,B)}return}if(s.pine||s.pop){let p=o();if(p<s.pine){let f=8+o()*9,u=f*.2,d=Q(v(s.lf[o()<.5?0:1]),.8+o()*.35),x=a?5:7;Wn(n,t,e,i,f*.25,.25,.2,v("#5a4433"));for(let m=0;m<3;m++){let g=e+f*(.16+m*.25),E=g+f*.36,F=u*(1-m*.26);for(let D=0;D<x;D++){let U=D/x*6.2832,C=(D+1)/x*6.2832;n.tri([t+Math.cos(C)*F,g,i+Math.sin(C)*F],[t+Math.cos(U)*F,g,i+Math.sin(U)*F],[t,E,i],Q(d,1+m*.1))}}return}if(p<s.pine+s.pop){let f=10+o()*7;Wn(n,t,e,i,f*.4,.2,.14,v("#8d8573")),zn(n,t,e+f*.55,i,f*.1,f*.46,Q(v(s.lf[s.lf.length-1]),.9+o()*.25),o);return}}let c=.75+o()*.75,h=2.2*c;Wn(n,t,e,i,h+.6,.22*c,.15*c,v("#6b5138")),zn(n,t,e+h+1.5*c,i,2.3*c,1.9*c,l,o),a||zn(n,t+(o()-.5)*2.2*c,e+h+2.5*c,i+(o()-.5)*2.2*c,1.5*c,1.3*c,Q(l,1.12),o)}var Ty=(n,t,e,i,s,r)=>zn(n,t,e+.35,i,.9+r()*.8,.7+r()*.4,Q(v(sn(s.lf,r)),.9),r),l1=["#efe6d2","#e8d3b4","#d9e2e0","#e9c9b4","#f2efe6","#cfd9c4","#e6dcc0"],Ey=["#a6492f","#8f3f2c","#b55a38","#7d7468","#9a4a35"],Ry=["#d8d2c6","#c9cfd6","#e2d5c0","#b9c2cc","#dcc9b6","#cfc7bd","#a9b4c0"];function Ji(n,t,e,i,s,r,o,a,l){let c=[l,.8*l,.5*l],h=(p,f)=>ne(t,e,p,f);i>0?n.quad(h(s,a),h(s,o),h(r,o),h(r,a),c):n.quad(h(s,o),h(s,a),h(r,a),h(r,o),c)}function Cy(n,t,e,i){let s=5+i()*3.5,r=6+i()*4,o=3+i()*.8,a=i()<.3,l=a?o*1.9:o,c=v(sn(l1,i));n.box(e,-s/2,s/2,-1.5,l,-r/2,r/2,c),i()<.7?n.gable(e,-s/2-.5,s/2+.5,l,1.5+i()*.9,-r/2-.5,r/2+.5,v(sn(Ey,i)),c):(n.box(e,-s/2-.2,s/2+.2,l,l+.35,-r/2-.2,r/2+.2,Q(c,.86)),n.box(e,-s/2+.4,-s/2+1.7,l+.35,l+1.5,-.7,.7,v("#23272d")));for(let h=0;h<(a?2:1);h++)for(let p of[1,-1])for(let f of[-r*.27,r*.2])i()<.72&&Ji(t,e,p*(s/2+.03),p,h*o*.95+1,h*o*.95+2.1,f,f+1.1,1)}function Iy(n,t,e,i){let s=11+i()*9,r=13+i()*13,o=3+(i()*i()*18|0),a=o*3.1,l=v(sn(Ry,i));n.box(e,-s/2,s/2,-2,a,-r/2,r/2,l,Q(l,.8)),n.box(e,-s/2-.25,s/2+.25,a,a+.7,-r/2-.25,r/2+.25,Q(l,.88)),n.box(e,-1.8,1.8,a+.7,a+3,-2,2,Q(l,.92)),i()<.4&&n.box(e,-s/2-.4,s/2+.4,0,3,-r/2-.4,r/2+.4,v(sn(["#b5553a","#2f6f8f","#8a6a2f","#5d7a45"],i)));let c=Math.max(3,r/3.4|0),h=Math.max(2,s/3.6|0),p=()=>i()<.62?1:.22;for(let f=0;f<o;f++){let u=f*3.1+1;for(let d of[1,-1])for(let x=0;x<c;x++)if(i()<.78){let m=-r/2+(x+.22)*r/c;Ji(t,e,d*(s/2+.04),d,u,u+1.35,m,m+r/c*.56,p())}for(let d=0;d<h;d++)if(i()<.75){let x=-s/2+(d+.22)*s/h,m=x+s/h*.56,g=p(),E=[g,.8*g,.5*g],F=r/2+.04;t.quad(ne(e,x,u,F),ne(e,m,u,F),ne(e,m,u+1.35,F),ne(e,x,u+1.35,F),E),t.quad(ne(e,m,u,-F),ne(e,x,u,-F),ne(e,x,u+1.35,-F),ne(e,m,u+1.35,-F),E)}}}var $i=(n,t,e,i,s,r,o,a,l)=>{for(let c=0;c<a;c++){let h=c/a*6.2832,p=(c+1)/a*6.2832;n.tri(ne(t,e+Math.cos(p)*s,r,i+Math.sin(p)*s),ne(t,e+Math.cos(h)*s,r,i+Math.sin(h)*s),ne(t,e,o,i),l)}},Py=(n,t,e,i,s,r)=>{let o=(x,m,g)=>[t.x+t.rx*x-t.rz*g,t.y+m,t.z+t.rz*x+t.rx*g],a=o(-e,-1,s),l=o(e,-1,s),c=o(e,i,s),h=o(-e,i,s),p=o(-e,-1,-s),f=o(e,-1,-s),u=o(e,i,-s),d=o(-e,i,-s);n.quad(a,l,c,h,r),n.quad(f,p,d,u,r),n.quad(l,f,u,c,r),n.quad(p,a,h,d,r),n.up(h,c,u,d,Q(r,1.1))},Ly=new Set(["mangrove","flamingo","salt"]),Zs=(n,t,e,i)=>{let s=ne(n,t,e,i);return{...n,x:s[0],y:s[1],z:s[2]}},Es={strawrow(n,t,e){for(let i=0;i<5;i++){let s=i*1.7-3.4;n.box(t,s-.45,s+.45,-.5,.22,-12,12,v("#7a4e34"));for(let r=-11.5;r<12;r+=1.15){n.box(t,s-.34,s+.34,.2,.58,r-.4,r+.4,Q(v("#3f8a3a"),.85+e()*.3));for(let o=0;o<2;o++){let a=e()<.5?-.4:.4,l=r+(e()-.5)*.7;n.box(t,s+a-.09,s+a+.09,.28,.5,l-.09,l+.09,v("#e02b3a"))}}}rs(n,Zs(t,.85*(e()<.5?1:-1),0,(e()-.5)*18),e)},poly(n,t,e){for(let i=0;i<3;i++){let s=i*6.4-6.4;for(let r=0;r<8;r++){let o=r/8*Math.PI,a=(r+1)/8*Math.PI,l=s-Math.cos(o)*3.1,c=s-Math.cos(a)*3.1,h=.8+Math.sin(o)*2.7,p=.8+Math.sin(a)*2.7,f=Q(v("#eef4f4"),r%2?.94:1);n.quad(ne(t,l,h,11),ne(t,c,p,11),ne(t,c,p,-11),ne(t,l,h,-11),f);for(let u of[11,-11]){let d=ne(t,s,.6,u),x=ne(t,l,h,u),m=ne(t,c,p,u);u>0?n.tri(d,m,x,Q(f,.88)):n.tri(d,x,m,Q(f,.88))}}n.box(t,s-3.1,s+3.1,-.6,.8,-11,11,v("#dfe8e8"))}},stall(n,t,e){n.box(t,-2.6,2.6,-.4,1,-.8,.8,v("#a8764a"));for(let i of[-2.5,2.5])for(let s of[-1.4,1.4])n.box(t,i-.06,i+.06,-.4,2.6,s-.06,s+.06,v("#6a4a2e"));for(let i=0;i<6;i++)n.box(t,i-3,i-2,2.6,2.75,-1.7,1.7,v(i%2?"#f6f2ea":"#e02b3a"));for(let i=0;i<12;i++){let s=-2.3+i*.42;n.box(t,s-.15,s+.15,1,1.24,-.4,.4,v("#e02b3a"))}rs(n,Zs(t,0,0,-1.3),e),rs(n,Zs(t,1.2,0,1.6),e)},flowers(n,t,e){let i=["#b85ac8","#f4c63a","#f6f2f8","#e86aa0"],s=i[e()*4|0];for(let r=0;r<46;r++){let o=e()*6.28,a=Math.sqrt(e())*11,l=Math.cos(o)*a,c=Math.sin(o)*a,h=.2+e()*.3;n.box(t,l-h,l+h,-.5,.18+e()*.2,c-h,c+h,v(e()<.7?s:i[e()*4|0]))}},wada(n,t,e){let i=v("#6e675a"),s=v("#8a5a34");n.box(t,-5,5,-1,6,-15,15,i),n.box(t,-4.6,4.6,6,10,-13,13,s);for(let r=0;r<9;r++){let o=r*2.8-11.2;for(let a of[-4.65,4.65])n.box(t,a-.06,a+.06,6.9,9.2,o-.8,o+.8,v("#2e2018"))}n.gable(t,-6,6,10,3,-14.5,14.5,v("#a3482c"),s);for(let r of[-5.05,5.05])n.box(t,r-.06,r+.06,-1,4,-1.9,1.9,v("#241a12")),n.box(t,r-.06,r+.06,4,5,-1.1,1.1,v("#241a12"));for(let r of[-15,15])Wn(n,...ne(t,5,-1,r),9.5,2.6,2.1,i);n.box(t,-.08,.08,13,20,-.08,.08,v("#4a3a2a")),n.box(t,-.03,.03,17.6,19.8,.08,3.4,v("#f26a1b"))},buruj(n,t,e){let i=v("#6e675a");Wn(n,...ne(t,0,-2,0),10,5,4.1,i),n.box(t,-2.8,2.8,7.8,8.05,-2.8,2.8,Q(i,1.1));for(let s=0;s<10;s++){let r=s*.6283;n.box(Zs(t,Math.cos(r)*3.8,0,Math.sin(r)*3.8),-.55,.55,7.7,9.2,-.55,.55,Q(i,.9+e()*.2))}n.box(t,-1.7,1.7,-2,5,-18,-4,Q(i,.95)),n.box(t,-1.7,1.7,-2,5,4,18,Q(i,.95));for(let s=-17;s<18;s+=2)Math.abs(s)>4&&n.box(t,-1.7,-1.1,5,6.1,s-.6,s+.6,i);n.box(t,-.35,.35,8.3,8.95,-.5,4.6,v("#24262a")),n.box(t,-.07,.07,8,15,-.07,.07,v("#4a3a2a")),n.box(t,-.03,.03,12.7,14.8,.07,2.9,v("#f26a1b"))},chhatri(n,t,e){let i=v("#e0bc92");n.box(t,-3,3,-1,.8,-3,3,Q(i,.9));for(let r=0;r<8;r++){let o=r*.785,a=Math.cos(o)*2.3,l=Math.sin(o)*2.3;n.box(t,a-.16,a+.16,.8,4,l-.16,l+.16,i)}n.box(t,-2.9,2.9,4,4.4,-2.9,2.9,Q(i,1.06));let s=ne(t,0,4.5,0);zn(n,...s,2.3,2.1,v("#f2e2c6"),()=>.5),n.box(t,-.07,.07,6.4,7.6,-.07,.07,v("#d8a52e"))},palace(n,t,e){let i=v(sn(["#e6a883","#f2e6d0","#e6c49a"],e)),s=Q(i,.72);n.box(t,-8,8,-2,9,-30,30,i),n.box(t,-6,6,9,15,-21,21,Q(i,1.05)),n.box(t,-4,4,15,20,-9,9,i);for(let[r,o,a,l]of[[8.04,1,14,4],[6.04,10,10,13],[-8.04,1,14,4],[-6.04,10,10,13]])for(let c=0;c<a;c++){let h=(c-(a-1)/2)*4.1;n.box(t,r-.06,r+.06,o,l,h-1.05,h+1.05,s),n.box(t,r-.06,r+.06,l,l+.7,h-.6,h+.6,s)}for(let[r,o,a,l]of[[-7,9,-29,2],[7,9,-29,2],[-7,9,29,2],[7,9,29,2],[5,15,-20,1.7],[5,15,20,1.7],[-5,15,-20,1.7],[-5,15,20,1.7],[0,20,0,3.4]]){for(let h of[-.7,.7])for(let p of[-.7,.7])n.box(t,r+l*h-.2,r+l*h+.2,o,o+2.6,a+l*p-.2,a+l*p+.2,i);n.box(t,r-l,r+l,o+2.6,o+3,a-l,a+l,Q(i,1.08));let c=ne(t,r,o+3.1,a);zn(n,...c,l*.95,l*.9,v("#f6ead4"),()=>.5),n.box(t,r-.07,r+.07,o+3+l*.8,o+4.2+l*.9,a-.07,a+.07,v("#d8a52e"))}},lakepalace(n,t,e){n.box(t,-14,14,-4,1.4,-36,36,v("#d8c6a8")),Es.palace(n,Zs(t,0,3,0),()=>.5);for(let i=0;i<10;i++){let s=i*7-31.5,r=ne(t,i%2?11:-11,1.4,s);Wn(n,...r,2.4,.25,.2,v("#6b5138")),zn(n,r[0],r[1]+3.4,r[2],1.7,1.6,v("#4f8a44"),e)}},bamboo(n,t,e){for(let i=0;i<16;i++){let s=e()*6.28,r=6+e()*5,o=.5+e()*1.6,a=Q(v(e()<.5?"#8fa84a":"#6e8e3a"),.85+e()*.3),l=Math.cos(s)*.7,c=Math.sin(s)*.7,h=l+Math.cos(s)*o,p=c+Math.sin(s)*o,f=.09,u=ne(t,l-f,-.5,c),d=ne(t,l+f,-.5,c),x=ne(t,h+f,r,p),m=ne(t,h-f,r,p);n.quad(u,d,x,m,a),n.quad(d,u,m,x,a);let g=ne(t,h,r*.86,p);zn(n,...g,.95,.8,Q(a,.9),e)}},chital(n,t,e){for(let i=0;i<6;i++){let s=Zs(t,(e()-.5)*13,0,(e()-.5)*13);s.y+=.02;let r=v("#b5703a");n.box(s,-.22,.22,.75,1.2,-.6,.6,r);for(let o of[-.15,.15])for(let a of[-.5,.5])n.box(s,o-.05,o+.05,-.3,.78,a-.05,a+.05,Q(r,.8));n.box(s,-.1,.1,1.05,1.75,.5,.72,r),n.box(s,-.11,.11,1.65,1.9,.6,1.05,r);for(let o of[-.4,-.1,.2])n.box(s,-.235,.235,.98,1.06,o,o+.08,v("#f6ecdc"));if(e()<.5)for(let o of[-.1,.1])n.box(s,o*2-.02,o*2+.02,1.9,2.6,.55,.6,v("#6a4a2e")),n.box(s,o*3-.02,o*3+.02,2.25,2.6,.6,.8,v("#6a4a2e"))}},tigers(n,t,e){let i=v("#e8862a"),s=v("#221a14"),r=v("#f8eedc");n.box(t,-.3,.3,.6,1.2,-1,1,i),n.box(t,-.26,.26,.52,.62,-.9,.9,r);for(let o of[-.2,.2])for(let a of[-.8,.8])n.box(t,o-.1,o+.1,-.3,.65,a-.12,a+.12,i);for(let o=0;o<7;o++)n.box(t,-.315,.315,.72,1.215,-.85+o*.28,-.77+o*.28,s);n.box(t,-.27,.27,.85,1.38,1,1.5,i),n.box(t,-.16,.16,.87,1.07,1.5,1.66,r);for(let o of[-.2,.2])n.box(t,o-.07,o+.07,1.36,1.5,1.1,1.2,s);n.box(t,-.05,.05,1,1.1,-1.8,-1,i),n.box(t,-.05,.05,1.05,1.5,-1.9,-1.78,s)},safari(n,t,e){let i=v("#5a7040"),s=v("#1e2022");n.box(t,-.85,.85,.5,1.15,-2.1,2.1,i),n.box(t,-.8,.8,1.15,1.25,.9,2.05,Q(i,1.1)),n.box(t,-.8,.8,1.15,1.7,.8,.86,v("#9ab0b8"));for(let r of[-.8,.8])for(let o of[-1.3,1.35])n.box(t,r-.14,r+.14,0,.75,o-.37,o+.37,s);for(let r=0;r<3;r++)for(let o of[-.4,.4]){let a=.2-r*.85,l=1+r*.18;n.box(t,o-.22,o+.22,l,l+.65,a-.16,a+.16,v(sn(["#c8b48a","#8a9a6a","#d8d0c0","#b8684a"],e))),n.box(t,o-.12,o+.12,l+.67,l+.95,a-.12,a+.12,v("#8a5a3a"))}},fboat(n,t,e){let i=v(sn(["#2f6ea8","#c0392b","#2e8c5a","#e0a63a"],e)),s=v("#f4e9cf"),r=(l,c,h)=>ne(t,l,c,h),o=[[.1,.5,-4.6],[1.05,.1,-2],[1.1,0,1.6],[.5,.2,3.4]],a=[1.5,1.15,1.1,1.25];for(let l of[1,-1])for(let c=0;c<3;c++){let h=r(l*o[c][0],a[c],o[c][2]),p=r(l*o[c+1][0],a[c+1],o[c+1][2]),f=r(l*o[c+1][0]*.45,o[c+1][1],o[c+1][2]),u=r(l*o[c][0]*.45,o[c][1],o[c][2]);n.quad(h,p,f,u,i),n.quad(u,f,p,h,i)}n.up(r(-.9,.85,-2),r(.9,.85,-2),r(.9,.85,2.4),r(-.9,.85,2.4),s),n.box(t,-.5,.5,.2,1.2,3.1,3.5,i),n.box(t,-.06,.06,.6,4.4,-.2,-.08,v("#6a4a2e")),n.box(t,.06,1.2,3.6,4.3,-.17,-.12,v("#ef6c2a"))},trawler(n,t,e){let i=v(sn(["#2f6ea8","#b8433a","#2e8c5a"],e));n.box(t,-2.1,2.1,-1,1.3,-6,6,i),n.gable(t,-2.1,2.1,1.3,.7,-7.6,-6,i,i),n.box(t,-2.2,2.2,1.3,1.6,-6.2,6.1,v("#f4c63a")),n.box(t,-1.4,1.4,1.6,4.1,1.6,4.8,v("#f2efe6")),n.box(t,-1.45,1.45,2.8,3.5,1.5,4.9,v("#2b3a48")),n.box(t,-1.7,1.7,4.1,4.35,1.2,5.2,i),n.box(t,-.1,.1,1.6,8.5,-1.2,-1,v("#6a4a2e")),n.box(t,.1,1.9,7.4,8.4,-1.15,-1.07,v("#ef6c2a"))},seafort(n,t,e){let i=v("#6e6658"),s=16;for(let r=0;r<s;r++){let o=r/s*6.2832,a=(r+1)/s*6.2832,l=Math.cos(o)*62,c=Math.sin(o)*38,h=Math.cos(a)*62,p=Math.sin(a)*38,f=11,u=Q(i,.88+e()*.2);n.quad(ne(t,h,-4,p),ne(t,l,-4,c),ne(t,l,f,c),ne(t,h,f,p),u),n.quad(ne(t,l,-4,c),ne(t,h,-4,p),ne(t,h,f,p),ne(t,l,f,c),Q(u,.8)),Wn(n,...ne(t,l,-4,c),17,5.4,4.8,Q(i,.95)),n.up(ne(t,0,9,0),ne(t,l,9,c),ne(t,h,9,p),ne(t,0,9,0),v("#8e9a58"))}n.box(t,-9,4,9,15,-6,5,v("#8a8070"));for(let r=0;r<7;r++){let o=ne(t,(e()-.5)*70,9,(e()-.5)*38);Wn(n,...o,5,.3,.2,v("#6b5138")),zn(n,o[0],o[1]+6,o[2],2.6,2.2,v("#3f7d3a"),e)}n.box(t,-.2,.2,9,30,-.2,.2,v("#4a4038")),n.box(t,.2,7,24.6,29.6,-.06,.06,v("#ff7a1a"))},mangorow(n,t,e){for(let i=0;i<2;i++)for(let s=0;s<4;s++){let r=ne(t,i*8.5-4+e(),-.3,s*8-12+e()),o=Q(v("#34703a"),.85+e()*.3);Wn(n,...r,2.4,.34,.24,v("#5f4a36")),zn(n,r[0],r[1]+4,r[2],3.1,2.4,o,e);for(let a=0;a<9;a++){let l=e()*6.28,c=r[1]+2.4+e()*2.2,h=2.75,p=v(e()<.7?"#f6b52c":"#e8842a"),f=r[0]+Math.cos(l)*h,u=r[2]+Math.sin(l)*h;n.box({x:f,y:c,z:u,rx:1,rz:0},-.17,.17,0,.42,-.17,.17,p)}}},crates(n,t,e){for(let i=0;i<9;i++){let s=i%3*1.25-1.8,r=i<6?0:.62,o=(i<6?i/3|0:.5)*1-.5;n.box(t,s,s+1.1,r,r+.55,o,o+.85,v("#b98a52")),n.box(t,s+.08,s+1.02,r+.5,r+.63,o+.08,o+.77,v("#f6b52c"))}},deepmala(n,t,e){let i=v("#57524e");n.box(t,-2.4,2.4,-1,1.2,-2.4,2.4,Q(i,1.2)),Wn(n,...ne(t,0,1.2,0),12,1.5,.7,i);for(let s=0;s<6;s++)for(let r=0;r<8;r++){let o=r*.785,a=1.75-s*.14,l=Math.cos(o)*a,c=Math.sin(o)*a;n.box(t,l-.16,l+.16,2.6+s*1.75,2.85+s*1.75,c-.16,c+.16,v("#c9a45a"))}n.box(t,-.9,.9,13.2,13.7,-.9,.9,Q(i,1.2))},ghats(n,t,e){let i=v("#b5aca0");for(let s=0;s<8;s++)n.box(t,-9+s*1.15,9,-5,-2.6+s*.42,-19,19,Q(i,.8+s*.035));for(let s of[-15,15])n.box(t,-3,1,.4,4.4,s-2,s+2,v("#e9dcc0")),$i(n,t,-1,s,2.5,4.4,9.4,8,v("#e88a3c"));for(let s=0;s<14;s++){let r=e()*7|0,o=-8.4+r*1.15,a=-2.6+r*.42,l=(e()-.5)*32;n.box(t,o-.18,o+.18,a,a+1.3,l-.22,l+.22,v(sn(["#c8322e","#f2a81e","#f4f0e6","#2e7aae","#7a3a8a"],e))),n.box(t,o-.12,o+.12,a+1.32,a+1.6,l-.12,l+.12,v("#8a5a3a"))}for(let s of[-8,0,8])n.box(t,-9.6,-9.5,-3,3.2,s,s+.1,v("#6a4a2e")),n.box(t,-9.57,-9.53,2.3,3.2,s+.1,s+1.7,v("#f26a1b"))},cave(n,t,e){let i=v("#6a6656"),s=v("#1d1a15"),r=v("#a39a7e"),o=46,a=24;n.box(t,-16,10,-12,a,-o,o,i,v("#8e8a56")),n.box(t,-16,11.5,7.5,9,-o-2,o+2,Q(i,.8)),n.box(t,-18,7,a,a+9,-o*.7,o*.8,Q(i,1.1),v("#8e944e"));for(let l=0;l<5;l++){let c=(l-2)*17,h=l===2,p=h?7.4:5.4,f=h?13:6.6;if(n.box(t,10,10.1,0,f,c-p,c+p,s),h)for(let u=0;u<6;u++){let d=p*(1-u*u/30);n.box(t,10,10.14,f+u*.8,f+u*.8+.8,c-d*.8,c+d*.8,s)}for(let u=0;u<5;u++){let d=c-p+.6+u*(p*2-1.2)/4;n.box(t,10.1,11.6,0,f,d-.55,d+.55,r),n.box(t,10.1,11.9,f-.9,f,d-.95,d+.95,Q(r,.9))}n.box(t,10,12.2,f,f+1,c-p-.8,c+p+.8,Q(r,.95)),n.box(t,10,13.4,-1.5,0,c-p-1,c+p+1,Q(r,.8))}},mangrove(n,t,e){let i=Q(v(sn(["#3f6e42","#4d7c48","#356238"],e)),.85+e()*.3),s=-.35;for(let r=0;r<5;r++){let o=r*1.257,a=Math.cos(o),l=Math.sin(o),c=ne(t,a*1.1,s-.3,l*1.1),h=ne(t,a*.2,1,l*.2);n.tri(c,[h[0]+.1,h[1],h[2]],[h[0]-.1,h[1],h[2]],v("#5d4a36")),n.tri(c,[h[0]-.1,h[1],h[2]],[h[0]+.1,h[1],h[2]],v("#5d4a36"))}zn(n,t.x,t.y+1.7,t.z,1.9+e(),1.2+e()*.5,i,e)},salt(n,t,e){for(let i=0;i<5;i++)$i(n,t,i%2*3.4-1.7,i*2.6-5,1.5+e()*.5,-.2,1.5+e()*.5,8,Q(v("#f2f4f3"),.92+e()*.08));n.box(t,-5,5,-.6,.05,-8,-7.6,v("#8d7d64")),n.box(t,-5,5,-.6,.05,7.6,8,v("#8d7d64"))},flamingo(n,t,e){for(let i=0;i<9;i++){let s=(e()-.5)*11,r=(e()-.5)*11,o=Q(v("#f3a1b0"),.9+e()*.15),a=e()<.5,l=v("#d9657c");n.box(t,s-.03,s+.03,-.4,.7,r-.06,r,l),n.box(t,s-.03,s+.03,-.4,.7,r+.1,r+.16,l),n.box(t,s-.16,s+.16,.65,1,r-.3,r+.32,o),n.box(t,s-.04,s+.04,a?.15:.95,a?.95:1.5,r-.42,r-.34,o),n.box(t,s-.05,s+.05,a?.1:1.42,a?.2:1.54,r-.6,r-.34,o)}},pylon(n,t,e){let i=v("#8b949c");for(let s of[-2.4,2.4])for(let r of[-2.4,2.4])for(let a=0;a<7;a++){let l=1-a/7*.86;n.box(t,s*l-.11,s*l+.11,a*4.2-1,a*4.2+3.5,r*l-.11,r*l+.11,i)}for(let s=1;s<7;s++){let r=2.4*(1-s/7*.86);for(let o of[-r,r])n.box(t,-r,r,s*4.2-.1,s*4.2+.1,o-.05,o+.05,i);for(let o of[-r,r])n.box(t,o-.05,o+.05,s*4.2-.1,s*4.2+.1,-r,r,i)}for(let s of[20,24,28])n.box(t,-5+(s-20)*.2,5-(s-20)*.2,s,s+.25,-.2,.2,i)},buffalo(n,t,e){Es.cow(n,t,e,"#33302f")},paddy(n,t,e){for(let i=0;i<4;i++){let s=.05+i*.35,r=i*4.6-9,o=Q(v("#7ccc54"),.9+e()*.2);n.box(t,r,r+4.4,s-2,s,-9,9,o),n.box(t,r-.25,r+.1,s-2,s+.2,-9,9,v("#5c7a3a"));for(let a=0;a<16;a++){let l=r+.5+e()*3.6,c=(e()-.5)*17;n.box(t,l-.1,l+.1,s,s+.45,c-.5,c+.5,Q(o,1.12))}}},fort(n,t,e){let i=v("#5f5a50"),s=26+e()*16,r=44,o=34,a=v("#8f8a58"),l=v("#6b6656"),c=(d,x,m)=>[[-d,m,-x*.5],[-d*.5,m,-x],[d*.5,m,-x],[d,m,-x*.5],[d,m,x*.5],[d*.5,m,x],[-d*.5,m,x],[-d,m,x*.5]].map(g=>ne(t,...g)),h=c(r*2.3,o*2.6,-14).map(d=>t.gy?[d[0],t.gy(d)-3,d[2]]:d),p=c(r*1.2,o*1.2,s*.62),f=c(r,o,s);for(let d=0;d<8;d++){let x=(d+1)%8;n.quad(h[x],h[d],p[d],p[x],Q(a,.9+e()*.14)),n.quad(p[x],p[d],f[d],f[x],Q(l,.86+e()*.2))}for(let d=1;d<7;d++)n.up(f[0],f[d],f[d+1],f[0],Q(a,1.06));for(let d=0;d<8;d++){let x=(d+1)%8,m=f[d],g=f[x],E=Math.max(2,Math.round(Math.hypot(g[0]-m[0],g[2]-m[2])/3));for(let F=0;F<E;F++){let D=(F+.5)/E,U=Nt(m[0],g[0],D),C=Nt(m[2],g[2],D),S={x:U,y:m[1],z:C,rx:(g[0]-m[0])/Math.hypot(g[0]-m[0],g[2]-m[2]),rz:(g[2]-m[2])/Math.hypot(g[0]-m[0],g[2]-m[2]),c:t.c},T=Math.hypot(g[0]-m[0],g[2]-m[2])/E/2;Py(n,S,T,3.4+F%2*.9,.7,Q(i,.9+e()*.2))}Wn(n,m[0],m[1]-3,m[2],9,3.4,2.9,Q(i,.95))}n.box(t,-.15,.15,s,s+13,-.15,.15,v("#4a4038"));let u=v("#ff7a1a");for(let d of[0,.05])n.quad(ne(t,.1,s+12.8,d),ne(t,.1,s+8.4,d),ne(t,5.4,s+9,d),ne(t,5.4,s+12.2,d),u,[0,1,0]);n.quad(ne(t,5.4,s+12.2,0),ne(t,5.4,s+9,0),ne(t,.1,s+8.4,0),ne(t,.1,s+12.8,0),u,[0,1,0]),n.box(t,8,14,s,s+4,-3,3,v("#8a8070")),n.gable(t,7.6,14.4,s+4,2,-3.4,3.4,v("#7a4a34"),v("#8a8070"))},sheep(n,t,e){for(let s=0;s<14;s++){let r=(e()-.5)*9,o=(e()-.5)*12,a=e()<.2?v("#4a4038"):Q(v("#ece4d4"),.88+e()*.14);n.box(t,r-.2,r+.2,.3,.8,o-.45,o+.4,a),n.box(t,r-.1,r+.1,.55,.95,o-.7,o-.45,Q(a,.8));for(let l of[-.13,.13])for(let c of[-.32,.28])n.box(t,r+l-.04,r+l+.04,-.1,.32,o+c-.04,o+c+.04,Q(a,.6))}let i=5.6;n.box(t,i-.22,i+.22,0,1.4,-.15,.15,v("#f2ede0")),n.box(t,i-.12,i+.12,1.42,1.66,-.12,.12,v("#8a5a3a")),n.box(t,i-.2,i+.2,1.62,1.84,-.2,.2,v("#c8322e")),n.box(t,i+.36,i+.41,0,1.9,-.02,.03,v("#6a5138"))},cane(n,t,e){let i=5+e()*3,s=8+e()*5,r=2.5+e()*.7;n.box(t,-i,i,-1.2,r*.55,-s,s,Q(v("#5f8f36"),.8));for(let o=-i;o<=i;o+=.95)for(let a=-s;a<=s;a+=1.25){let l=o+(e()-.5)*.5,c=a+(e()-.5)*.6,h=r+e()*.8,p=e()*3.14,f=Math.cos(p)*.55,u=Math.sin(p)*.55,d=Q(v("#7cb046"),.78+e()*.4),x=ne(t,l,h,c),m=ne(t,l+f,r*.5,c+u),g=ne(t,l-f,r*.5,c-u);n.tri(m,x,g,d,[0,1,0]),n.tri(g,x,m,d,[0,1,0]),e()<.22&&n.box(t,l-.07,l+.07,h-.1,h+.7,c-.07,c+.07,v("#e2d8c2"))}},mill(n,t,e){let i=v("#c4c9cc");n.box(t,-10,10,-1,9,-26,10,i);for(let s=0;s<3;s++)n.gable(t,-10.5,10.5,9,3.4,-26+s*12,-14.4+s*12,v("#7a8894"),i);n.box(t,-6,6,-1,14,10,20,Q(i,.9)),Wn(n,...ne(t,0,-1,26),44,2.1,1.3,v("#b0654a")),Wn(n,...ne(t,0,36,26),3,1.62,1.5,v("#f0ece2"));for(let s=0;s<5;s++)zn(n,...ne(t,2+s*4,46+s*3.2,26+s*2),2.2+s*1.1,1.6+s*.7,v("#e2e4e4"),e);for(let s=0;s<3;s++)n.box(t,13,16,.6,2.8,-20+s*8,-14.6+s*8,v("#7a9a48")),n.box(t,13.2,15.8,-.2,.6,-20+s*8,-14.6+s*8,v("#3a3f45"))},banana(n,t,e){for(let i=0;i<7;i++){let s=i%3*2.6-2.6+e(),r=(i/3|0)*2.8-2.8+e(),o=1.7+e()*.9,a=ne(t,s,o,r);Wn(n,...ne(t,s,-.2,r),o,.17,.13,v("#86935a"));for(let l=0;l<6;l++){let c=l*1.05+e(),h=Math.cos(c),p=Math.sin(c),f=Q(v("#62a84a"),.85+e()*.3),u=[a[0]+h*1.1,a[1]+.9,a[2]+p*1.1],d=[a[0]+h*2.1,a[1]+.1,a[2]+p*2.1],x=[u[0]-p*.35,u[1],u[2]+h*.35],m=[u[0]+p*.35,u[1],u[2]-h*.35];for(let g of[[a,x,m],[a,m,x],[x,d,m],[m,d,x]])n.tri(...g,f,[0,1,0])}}},bullock(n,t,e){for(let s of[-.75,.75]){let r=ne(t,s,0,-2.6);Es.cow(n,{...t,x:r[0],y:r[1],z:r[2]},e,"#ece6da")}let i=v("#8a6238");n.box(t,-.9,.9,.95,1.1,-.6,2.2,i),n.box(t,-.95,-.88,1.1,1.7,-.6,2.2,i),n.box(t,.88,.95,1.1,1.7,-.6,2.2,i),n.box(t,-.06,.06,.95,1.06,-3,-.5,i),n.box(t,-.85,.85,1.1,2.2,-.4,2.1,v("#9ab45a"));for(let s of[-1.05,1.05])for(let r=0;r<8;r++){let o=r*.785,a=ne(t,s,.8+Math.sin(o)*.75,.8+Math.cos(o)*.75),l=ne(t,s,.8+Math.sin(o+.785)*.75,.8+Math.cos(o+.785)*.75),c=ne(t,s,.8,.8);n.tri(a,l,c,i),n.tri(l,a,c,i)}},vine(n,t,e){let s=8+e()*5;for(let r=0;r<4;r++){let o=r*2.7-4;for(let a=-s;a<=s;a+=3.2)n.box(t,o-.06,o+.06,-.4,1.9,a-.06,a+.06,v("#8a7458"));for(let a=-s;a<s;a+=1.5){let l=1.72+e()*.2,c=Q(v("#5d9440"),.82+e()*.36);n.box(t,o-.85,o+.85,l-.25-e()*.35,l+.16,a,a+1.56,c,Q(c,1.1)),e()<.6&&n.box(t,o+(e()-.5)*.9-.1,o+(e()-.5)*.2+.22,1.05,1.45,a+.5,a+.75,v("#5d3268"))}}},onionshed(n,t,e){let i=v("#7a5c3c");n.box(t,-1.1,1.1,.5,2.1,-6,6,v("#cf7f72"));for(let s=-6;s<=6;s+=.6)for(let r of[-1.16,1.16])n.box(t,r-.05,r+.05,s%1.8<.05?-.4:.45,2.4,s-.06,s+.06,i);n.gable(t,-1.9,1.9,2.4,.8,-6.5,6.5,v("#a2a9ae"),i)},onionrow(n,t,e){for(let i=-5;i<=5;i+=1)for(let s=-7;s<=7;s+=1.15){if(e()<.15)continue;let r=Q(v("#6f9c52"),.85+e()*.35),o=ne(t,i,.48+e()*.15,s),a=ne(t,i,-.1,s-.3),l=ne(t,i,-.1,s+.3);n.tri(o,a,l,r,[0,1,0]),n.tri(o,l,a,r,[0,1,0])}},laterite(n,t,e){let i=v("#a8522e"),s=9+e()*8;for(let r=-s;r<s;r+=1.2)n.box(t,-.28,.28,-.8,1+e()*.16,r,r+1.14,Q(i,.84+e()*.3))},cotton(n,t,e){for(let i=-6;i<=6;i+=1.7)for(let s=-9;s<=9;s+=1.35){let r=Q(v("#6c8a40"),.8+e()*.4),o=i+(e()-.5)*.3,a=s+(e()-.5)*.3,l=.62,c=.95+e()*.3;for(let h=0;h<4;h++){let p=h*1.571+.5,f=p+1.571;n.tri(ne(t,o+Math.cos(f)*l,.1,a+Math.sin(f)*l),ne(t,o+Math.cos(p)*l,.1,a+Math.sin(p)*l),ne(t,o,c,a),Q(r,.85+h*.08))}for(let h=0;h<3;h++){let p=e()*6.28,f=.4+e()*.45,u=.4*(1-f*.4),d=.13,x=o+Math.cos(p)*u,m=a+Math.sin(p)*u,g=[1,1,.97];n.tri(ne(t,x-d,f,m+d),ne(t,x+d,f,m+d),ne(t,x,f+.26,m),g,[0,1,0]),n.tri(ne(t,x+d,f,m-d),ne(t,x-d,f,m-d),ne(t,x,f+.26,m),g,[0,1,0]),n.tri(ne(t,x+d,f,m+d),ne(t,x+d,f,m-d),ne(t,x,f+.26,m),g,[0,1,0]),n.tri(ne(t,x-d,f,m-d),ne(t,x-d,f,m+d),ne(t,x,f+.26,m),g,[0,1,0])}}},factory(n,t,e){let i=v(sn(["#8fa9bd","#c5c9c6","#b88a70","#9fb0a2"],e)),s=16+e()*16,r=10+e()*5;n.box(t,-r,r,-2,6.4,-s,s,i,Q(i,.85));let o=Math.round(s/4),a=2*s/o;for(let l=0;l<o;l++){let c=-s+l*a,h=ne(t,-r,6.4,c),p=ne(t,r,6.4,c),f=ne(t,r,9.2,c),u=ne(t,-r,9.2,c),d=ne(t,-r,6.4,c+a),x=ne(t,r,6.4,c+a),m=v("#9cc4d8"),g=Q(v("#d5dadd"),.95);n.quad(p,h,u,f,m),n.up(u,f,x,d,g),n.tri(h,d,u,i),n.tri(x,p,f,i)}for(let l of[-r-.04,r+.04])n.box(t,l-.03,l+.03,3.6,4.9,-s+1.5,s-1.5,v("#33506a")),n.box(t,l-.05,l+.05,0,3,-2.2,2.2,v("#4c535b"));e()<.5&&Wn(n,...ne(t,r-2,6,s-4),11,.6,.5,v("#c9ced2"))},wtank(n,t,e){let i=v("#d9dddd");for(let s of[-2.6,2.6])for(let r of[-2.6,2.6])n.box(t,s-.25,s+.25,-2,16,r-.25,r+.25,Q(i,.85));for(let s of[5,10.5])for(let r of[-2.6,2.6])n.box(t,-2.6,2.6,s,s+.3,r-.12,r+.12,Q(i,.85)),n.box(t,r-.12,r+.12,s,s+.3,-2.6,2.6,Q(i,.85));Wn(n,...ne(t,0,16,0),5.5,4.2,4.4,i),$i(n,t,0,0,4.6,21.5,23.2,10,Q(i,.92)),Wn(n,...ne(t,0,18,0),1.3,4.36,4.4,v("#2a6fb0"))},cow(n,t,e,i){i=v(i||sn(["#efe9dc","#c9a27a","#6a4a34","#e6dccb"],e));let s=Q(i,.8);n.box(t,-.32,.32,.75,1.4,-.95,.85,i);for(let o of[-.22,.22])for(let a of[-.8,.7])n.box(t,o-.08,o+.08,-.1,.78,a-.08,a+.08,s);let r=e()<.5;n.box(t,-.17,.17,r?.35:1.15,r?.75:1.6,-1.5,-.95,i);for(let o of[-.2,.2])n.box(t,o-.04,o+.04,r?.7:1.58,r?.95:1.85,-1.12,-1.02,s)},camel(n,t,e){let i=v("#b58a55"),s=Q(i,.8);n.box(t,-.4,.4,1.5,2.3,-1.2,1.1,i),$i(n,t,0,0,.75,2.2,3.1,6,i);for(let r of[-.28,.28])for(let o of[-1,.9])n.box(t,r-.09,r+.09,-.1,1.6,o-.09,o+.09,s);n.box(t,-.16,.16,1.9,3.1,-1.75,-1.35,i),n.box(t,-.17,.17,2.9,3.25,-2.3,-1.4,i)},rock(n,t,e,i){let s=.7+e()*2.2;zn(n,t.x,t.y+s*.2,t.z,s*(1+e()*.5),s*.75,Q(v(i||"#857d6e"),.85+e()*.3),e)},turbine(n,t,e){let i=v("#eef1f3"),s=62;for(let r=0;r<8;r++){let o=r/8*6.2832,a=(r+1)/8*6.2832,l=(c,h,p)=>ne(t,Math.cos(c)*h,p,Math.sin(c)*h);n.quad(l(o,2,-2),l(o,1.1,s),l(a,1.1,s),l(a,2,-2),i)}n.box(t,-1.3,1.3,s-.4,s+2.2,-3.4,3,i),t.c.T.push([t,e()*2])},rotor(n){let t=v("#eef1f3");for(let e=0;e<3;e++){let i=e*2.0944,s=Math.cos(i),r=Math.sin(i),o=(a,l,c)=>[s*a-r*l,r*a+s*l,c];for(let a of[-3.9,-3.6]){let l=[o(0,-1,a),o(9,-1.6,a),o(29,-.2,a),o(29,.2,a),o(0,1,a)];for(let c=1;c<4;c++)a<-3.7?n.tri(l[0],l[c+1],l[c],t):n.tri(l[0],l[c],l[c+1],t)}}},temple(n,t,e){let i=v(sn(["#f0e6d2","#e8b87a","#efe0c8"],e));n.box(t,-4,4,-1,.8,-5,5,Q(i,.85)),n.box(t,-2.6,2.6,.8,4,-3.4,3.4,i);for(let s=0;s<6;s++){let r=2.5*(1-s*s*.024);n.box(t,-r,r,4+s*1.3,5.3+s*1.3,-r+.8,r+.8,Q(i,s%2?.9:1))}n.box(t,-.35,.35,11.8,12.9,.45,1.15,v("#d8a52e")),n.box(t,-.05,.05,12.9,16,.75,.85,v("#8a6a3a")),n.box(t,.05,1.6,14.9,15.9,.78,.82,v("#e8731f"))},gopuram(n,t,e){let i=["#d9a55a","#4f9aa0","#c8604a","#e2c06a","#6a9a5a"];n.box(t,-7,7,-1,4.5,-4.6,4.6,v("#cbb594"));for(let s=0;s<7;s++){let r=6.2-s*.62,o=3.9-s*.36,a=4.5+s*2.3;n.box(t,-r,r,a,a+1.9,-o,o,v(i[s%5])),n.box(t,-r-.25,r+.25,a+1.9,a+2.3,-o-.25,o+.25,v("#efe2c6"))}n.box(t,-2.3,2.3,20.6,22.4,-1.2,1.2,v("#c8604a"));for(let s of[-1.6,-.5,.5,1.6])n.box(t,s-.14,s+.14,22.4,23.6,-.14,.14,v("#e0b23a"))},dome(n,t,e){let i=v("#f6f4ee"),s=(r,o,a)=>ne(t,r,o,a);n.box(t,-7,7,-1,6,-7,7,i),n.box(t,-7.4,7.4,6,6.6,-7.4,7.4,Q(i,.93));for(let[r,o,a]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){let l=s(r,6.6+a*.5,o),c=v(a>2?"#e5b73b":"#f6f4ee");zn(n,l[0],l[1]+a*.35,l[2],a,a*.95,c,()=>.53),$i(n,t,r,o,a*.2,6.6+a*1.5,6.6+a*2.4,5,v("#d8a52e"))}n.box(t,11.9,12.1,-1,19,-.1,.1,v("#e8731f")),n.box(t,12.1,14,17,18.6,-.04,.04,v("#e8731f"))},church(n,t,e){let i=v("#f7f3ea");n.box(t,-4,4,-1,6,-8,8,i),n.gable(t,-4.5,4.5,6,3.2,-8.4,8.4,v("#b4502e"),i),n.box(t,-2,2,-1,12,-10.5,-7.5,i),$i(n,t,0,-9,2.7,12,17,4,v("#b4502e")),n.box(t,-.1,.1,16.8,19,-9.1,-8.9,i),n.box(t,-.65,.65,17.9,18.1,-9.1,-8.9,i)},taj(n,t){let e=v("#f6f1e7"),i=Q(e,.9);n.box(t,-48,48,-2,6,-48,48,i),n.box(t,-28,28,6,30,-28,28,e);let s=28.1;for(let[o,a,l]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){let c=l>10&&o?17:6;n.box(t,o-a/2,o+a/2,c,l+6,-s,s,v("#a9a08f")),n.box(t,-s,s,c,l+6,o-a/2,o+a/2,v("#a9a08f"))}let r=(o,a,l,c,h)=>{let p=l*.92,f=c;for(let u=1;u<=8;u++){let d=u/8,x=l*(u<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((d-.25)/.75,2)))*1.04),m=c+l*2*d;for(let g=0;g<h;g++){let E=g/h*6.2832,F=(g+1)/h*6.2832,D=(C,S,T)=>ne(t,o+Math.cos(C)*S,T,a+Math.sin(C)*S),U=C=>[Math.cos(C)*.8,.5,Math.sin(C)*.8];n.squad(D(E,p,f),D(E,x,m),D(F,x,m),D(F,p,f),U(E),U(E),U(F),U(F),e)}p=x,f=m}$i(n,t,o,a,l*.06,c+l*1.95,c+l*2.6,5,v("#c79a3a"))};n.box(t,-12,12,30,33,-12,12,e),r(0,0,13,33,20);for(let o of[-18,18])for(let a of[-18,18])r(o,a,5,30,10);for(let o of[-45,45])for(let a of[-45,45]){for(let l=0;l<8;l++){let c=l/8*6.2832,h=(l+1)/8*6.2832,p=(f,u,d)=>ne(t,o+Math.cos(f)*u,d,a+Math.sin(f)*u);n.quad(p(c,2.6,6),p(c,1.9,44),p(h,1.9,44),p(h,2.6,6),e)}r(o,a,2.4,44,8)}}};Object.assign(Es,{tearow(n,t,e){for(let i=0;i<6;i++){let s=i*2-5;for(let r=-11;r<11;r+=1.8){let o=Q(v("#4f9a3a"),.85+e()*.32);n.box(t,s-.72,s+.72,-.8,.72+e()*.16,r,r+1.62,Q(o,.8),o)}}if(e()<.5)for(let i=0;i<3;i++){let s=Zs(t,(i-1)*2+1-0,0,(e()-.5)*14);rs(n,{...t,...s},e)}},teafac(n,t,e){let i=v("#e8e4d6");n.box(t,-8,8,-2,9,-20,20,i),n.gable(t,-8.8,8.8,9,3.6,-20.8,20.8,v("#4f8a6e"),i);for(let s of[-8.05,8.05])for(let r of[1,5])for(let o=-18;o<18;o+=3)n.box(t,s-.05,s+.05,r,r+2.2,o,o+2,v("#42525c"));Wn(n,...ne(t,5,9,-15),9,.8,.6,v("#9a5a42"))},sholawood(n,t,e){for(let i=0;i<11;i++){let s=e()*6.28,r=Math.sqrt(e())*10,o=ne(t,Math.cos(s)*r,-.4,Math.sin(s)*r),a=Q(v(sn(["#2c5a34","#36683a","#285030"],e)),.9+e()*.25),l=2.2+e()*2;Wn(n,...o,l+.5,.3,.2,v("#5b4a38")),zn(n,o[0],o[1]+l+1.4,o[2],3+e(),2.2+e()*.8,a,e)}},toda(n,t,e){let s=v("#b08e54"),r=2.6;for(let o=0;o<8;o++){let a=o/8*Math.PI,l=(o+1)/8*Math.PI;n.quad(ne(t,-Math.cos(a)*r,Math.sin(a)*r-.2,3),ne(t,-Math.cos(l)*r,Math.sin(l)*r-.2,3),ne(t,-Math.cos(l)*r,Math.sin(l)*r-.2,-3),ne(t,-Math.cos(a)*r,Math.sin(a)*r-.2,-3),Q(s,o%2?.92:1));for(let c of[1,-1]){let h=ne(t,0,-.2,c*2.8),p=ne(t,-Math.cos(a)*r,Math.sin(a)*r-.2,c*2.8),f=ne(t,-Math.cos(l)*r,Math.sin(l)*r-.2,c*2.8);c>0?n.tri(h,f,p,v("#7a5a3a")):n.tri(h,p,f,v("#7a5a3a"))}}n.box(t,-.45,.45,-.2,.9,2.7,2.86,v("#1e1610"))},hutk(n,t,e){let i=v("#8a5a34");n.box(t,-3.4,3.4,-2.5,2.6,-4.4,4.4,v("#9a9286")),n.box(t,-4.2,4.2,2.6,5,-5.2,5.2,i);for(let s of[-4.24,4.24])for(let r=-4.4;r<4.6;r+=1.8)n.box(t,s-.05,s+.05,3.1,4.4,r,r+1,v("#2c221a"));n.gable(t,-5,5,5,2.7,-6,6,v("#5e6870"),i)},flags(n,t,e){let i=["#2f6fc0","#f4f4f0","#d8423a","#3e9a4e","#f0c83a"];for(let s=0;s<3;s++){let r=s*3-3;for(let o of[-9,9])n.box(t,r-.08,r+.08,-1,6.4,o-.08,o+.08,v("#6a5a48"));for(let o=0;o<16;o++){let a=(o+.5)/16,l=a*18-9,c=6.2-2.2*Math.sin(a*Math.PI);n.box(t,r-.03,r+.03,c-.75,c,l-.42,l+.42,v(i[(o+s)%5]))}}n.box(t,5,8,-1,1.4,-1.5,1.5,v("#f2efe6")),$i(n,t,6.5,0,1.3,1.4,4.2,8,v("#f2efe6")),$i(n,t,6.5,0,.4,4,5.8,6,v("#d8a52e"))},terrace(n,t,e){for(let i=0;i<6;i++){let s=.1+i*1.15,r=i*4.4-11,o=Q(v(sn(["#8ec05a","#c8c25a","#6fa84a","#b0903e"],e)),.92+e()*.14);n.box(t,r,r+4.6,s-4,s,-16+i,16-i,v("#7a6a50"),o)}},niger(n,t,e){n.box(t,-9,9,-1,.18,-12,12,v("#6e9a3e"));for(let i=0;i<150;i++){let s=(e()-.5)*17.6,r=(e()-.5)*23.6,o=.5+e()*.45,a=.3+e()*.25;n.up(ne(t,s-a,o,r-a),ne(t,s+a,o,r-a),ne(t,s+a,o,r+a),ne(t,s-a,o,r+a),Q(v("#f6c81e"),.9+e()*.16))}},boulders(n,t,e){let i=9+(e()*7|0);for(let s=0;s<i;s++){let r=s<i*.55?0:s<i*.85?1:2,o=e()*6.28,a=[9,5,1.6][r]*Math.sqrt(e()),l=[4.2,3.3,2.4][r]*(.7+e()*.6),c=ne(t,Math.cos(o)*a,[1.2,5.6,9.4][r],Math.sin(o)*a);zn(n,c[0],c[1],c[2],l*1.15,l,Q(v(sn(["#b8906c","#c89e78","#a8805e"],e)),.9+e()*.2),e)}},mandapa(n,t,e){let i=v("#b89470");n.box(t,-6,6,-1.5,1,-9,9,Q(i,.85));for(let s of[-5,-1.7,1.7,5])for(let r=-8;r<=8;r+=3.2)n.box(t,s-.36,s+.36,1,4.8,r-.36,r+.36,i);n.box(t,-6.4,6.4,4.8,5.6,-9.4,9.4,Q(i,1.06));for(let s=0;s<5;s++){let r=3-s*.5;n.box(t,-r,r,5.6+s*1.5,7.1+s*1.5,-r,r,Q(i,s%2?.9:1))}},monolith(n,t,e){for(let i=0;i<5;i++){let s=[2.6,4,6.2,3.6,2.2][i];n.box(t,-.35,.35,-1,s,i*1.5-3.6,i*1.5-2.6,Q(v("#747a74"),.85+e()*.25))}n.box(t,1,2.6,.3,.75,-2.4,1.4,v("#7e857c")),n.box(t,1.3,1.6,-.6,.3,-2,1,v("#6e746e"))},l71mum(n,t,e){let i=v("#c8a874"),s=v("#6a7a74");n.box(t,-9,9,-2,15,-34,34,i),n.gable(t,-9.6,9.6,15,4,-34.6,34.6,v("#8a4a34"),i);for(let r of[-31,31,0]){let o=r?22:27,a=r?4.4:6.4;n.box(t,-10,10,-2,o,r-a,r+a,Q(i,1.05)),r?$i(n,t,0,r,a*1.2,o,o+9,6,s):(zn(n,...ne(t,0,o+1,0),7,8,s,()=>.5),$i(n,t,0,0,.6,o+8,o+15,5,s))}for(let r of[-9.05,9.05])for(let o=-26;o<=26;o+=3.4)if(Math.abs(o)>7)for(let a of[1.5,7,11.4])n.box(t,r-.04,r+.04,a,a+2.9,o-.95,o+.95,v("#efe0be")),n.box(t,r-.07,r+.07,a,a+2.4,o-.6,o+.6,v("#34343a"))},l71del(n,t,e){let i=v("#b8583e"),s=v("#f2e8d6");n.box(t,-20,20,-2,2.6,-20,20,Q(i,.85)),n.box(t,-12,12,2.6,14,-12,12,i);for(let r of[1,-1])for(let o of[-8,0,8]){let a=o?2:3,l=o?9:12;n.box(t,o-a,o+a,2.6,l,r*12.02-.08,r*12.02+.08,s),n.box(t,r*12.02-.08,r*12.02+.08,2.6,l,o-a,o+a,s),n.box(t,o-a*.6,o+a*.6,2.6,l-1.6,r*12.1-.08,r*12.1+.08,v("#5a2a20")),n.box(t,r*12.1-.08,r*12.1+.08,2.6,l-1.6,o-a*.6,o+a*.6,v("#5a2a20"))}n.box(t,-6.4,6.4,14,17.4,-6.4,6.4,s),zn(n,...ne(t,0,20.4,0),7,8,s,()=>.5),$i(n,t,0,0,.4,27,32,5,v("#d8a52e"));for(let r of[-9.4,9.4])for(let o of[-9.4,9.4])n.box(t,r-1.6,r+1.6,14,16.4,o-1.6,o+1.6,i),zn(n,...ne(t,r,16.9,o),2,2,s,()=>.5)},l71jai(n,t,e){let i=v("#d8826a"),s=v("#fbe6d8");for(let r=0;r<5;r++){let o=22-r*3.8;n.box(t,-3.6+r*.3,3.6-r*.3,r*4.4-(r?0:2),(r+1)*4.4,-o,o,i),n.box(t,-3.8+r*.3,3.8-r*.3,(r+1)*4.4-.4,(r+1)*4.4,-o,o,s);for(let a of[1,-1])for(let l=-o+1.6;l<o-1;l+=3.2){let c=a*(3.6-r*.3);n.box(t,Math.min(c,c+a*.8),Math.max(c,c+a*.8),r*4.4+.9,r*4.4+3.3,l-.95,l+.95,s),n.box(t,Math.min(c,c+a*.86),Math.max(c,c+a*.86),r*4.4+1.3,r*4.4+2.8,l-.5,l+.5,v("#6a2e28"))}}for(let r of[-5,0,5])zn(n,...ne(t,0,22.6,r),1.6,1.7,s,()=>.5)},l71kol(n,t,e){let i=v("#f4f0e6"),s=Q(i,.88);n.box(t,-13,13,-2,2,-32,32,s),n.box(t,-10,10,2,14,-28,28,i);for(let r of[-10.3,10.3])for(let o=-26;o<=26;o+=3.2)n.box(t,r-.35,r+.35,2,12.6,o-.45,o+.45,Q(i,1.04));for(let r of[-10.06,10.06])for(let o=-24.4;o<=25;o+=3.2)n.box(t,r-.03,r+.03,3.4,10,o-.8,o+.8,v("#5a6670"));n.box(t,-7,7,14,19,-7,7,i),zn(n,...ne(t,0,22,0),7.6,8.6,i,()=>.5),$i(n,t,0,0,.7,29.5,35,5,s);for(let r of[-25,25])n.box(t,-4,4,14,18,r-3,r+3,i),zn(n,...ne(t,0,19,r),3.4,3.6,i,()=>.5)},l71blr(n,t,e){for(let[i,s,r]of[[-15,46,"#5e8fac"],[4,66,"#7fb0c4"],[21,38,"#4f7f98"]]){let o=v(r);n.box(t,-9,9,-2,s,i-7.4,i+7.4,o);for(let a=3.6;a<s;a+=3.6)n.box(t,-9.1,9.1,a,a+.5,i-7.5,i+7.5,Q(o,1.25));n.box(t,-6,6,s,s+4,i-4,i+4,Q(o,.8))}},l71hyd(n,t,e){let i=v("#e6d4ac"),s=v("#c8b488");n.box(t,-9,9,11,19,-9,9,i),n.box(t,-9.6,9.6,18.6,19.4,-9.6,9.6,s);for(let r of[-9,9])for(let o of[-9,9]){let a=ne(t,r,-2,o);Wn(n,...a,40,2.1,1.6,i);for(let l of[12,20,29])n.box(t,r-2.7,r+2.7,l,l+.8,o-2.7,o+2.7,s);zn(n,...ne(t,r,39,o),2,2.8,i,()=>.5),$i(n,t,r,o,.3,41,45,4,s)}for(let r of[1,-1])for(let o of[-6.6,6.6])n.box(t,o-1.2,o+1.2,-2,11,r*9-.8,r*9+.8,i),n.box(t,r*9-.8,r*9+.8,-2,11,o-1.2,o+1.2,i)},l71baz(n,t,e){let i=v("#d8b888");n.box(t,-2.6,2.6,-2,19,-2.6,2.6,i),n.box(t,-3.2,3.2,19,19.8,-3.2,3.2,Q(i,.85));for(let s of[1,-1])n.box(t,-1.7,1.7,14,17.4,s*2.62-.06,s*2.62+.06,v("#f6f2e6")),n.box(t,s*2.62-.06,s*2.62+.06,14,17.4,-1.7,1.7,v("#f6f2e6")),n.box(t,-.12,.12,15.6,17,s*2.7-.06,s*2.7+.06,v("#22242a")),n.box(t,s*2.7-.06,s*2.7+.06,15.6,17,-.12,.12,v("#22242a"));$i(n,t,0,0,4.2,19.8,25,4,v("#a8482e"))}});var t1={mum:{w:["#c9b48c","#b8a07a","#d8c8a4","#a89c8a","#c4a06c"],t:"#f2e8d2",f:[3,5],k:"arch",r:"tile",bal:1,lm:"l71mum"},sub:{w:["#e4e0d6","#c8d2d8","#d8c4b4","#b8c4c8","#e8d8bc"],t:"#8fa0ac",f:[8,18],k:"sq",r:"flat",low:.45},pun:{w:["#e2c6a0","#d8a878","#eadfc8","#c98a64","#e8d2b8"],t:"#8a5a34",f:[4,8],k:"sq",r:"flat",bal:1,lm:"wada"},del:{w:["#b8664a","#d8c4a0","#c47a58","#e2d4bc","#a85a42"],t:"#f0e2c8",f:[2,4],k:"arch",r:"chh",lm:"l71del"},jai:{w:["#d98e72","#e09c80","#cf8266","#e6aa8c","#d88a6a"],t:"#fbede0",f:[2,4],k:"jhar",r:"chh",lm:"l71jai"},kol:{w:["#e2c468","#d8b050","#c8886a","#e8d8a8","#d0a058"],t:"#fbf4e0",f:[3,4],k:"shut",r:"para",bal:1,cl:1,lm:"l71kol"},blr:{w:["#7fa6bc","#9cb8c6","#6a93ac","#d8dcd8","#88aeb8"],t:"#dde8ec",f:[6,14],k:"glass",r:"flat",lm:"l71blr"},che:{w:["#8ec4bc","#f0c8a0","#e8a8a0","#b8d0e4","#f2dc98"],t:"#ffffff",f:[2,4],k:"sq",r:"flat",bal:1,lm:"gopuram"},hyd:{w:["#e6dac2","#d8c8aa","#f0e8d8","#c8b490","#dccdb0"],t:"#fffaee",f:[3,6],k:"arch",r:"para",lm:"l71hyd"},baz:{w:["#e8c890","#a8c8b8","#e4b0a0","#d8d0b8","#c8b8d8"],t:"#8a6a4a",f:[1,3],k:"sq",r:"tile",lm:"l71baz"}};function e1(n,t,e,i,s,r,o,a,l,c){let h=(U,C)=>i>0?[U,C]:[-C,-U],p=-i,f=v(a.t),u=v(sn(a.w,l)),d=v("#38404a"),x=(U,C,S,T,$,Y)=>{let B=-i*U,N=(k,b)=>ne(e,B,k,b);p>0?n.quad(N(C,$),N(C,T),N(S,T),N(S,$),Y):n.quad(N(C,T),N(C,$),N(S,$),N(S,T),Y)};if(a.low&&!c&&l()<a.low){for(let U=-s/2;U<s/2-1;U+=4.2){let C=2.6+l()*2.4,S=l()*1.4;n.box(e,...h(S,S+6),-1.5,C,U,U+4,v(sn(["#b87858","#8fa49c","#c8a878","#a88878"],l))),n.box(e,...h(S-.6,S+6.4),C,C+.16,U-.2,U+4.3,v(sn(["#2f78c0","#2f78c0","#8e8478","#3a86c8"],l))),Ji(t,e,-i*(-S+.03),p,.9,2,U+1,U+2.3,l()<.7?1:.2)}return}let m=c?3.6:0,g=m+(o-(c?1:0))*3.2,E=a.k==="glass",F=Math.max(2,Math.round(s/(E?3.4:3))),D=s/F;n.box(e,...h(0,r),-2,g,-s/2,s/2,u,Q(u,.8));for(let U=c?1:0;U<o;U++){let C=c?m+(U-1)*3.2:U*3.2;if(E){x(.05,C+.7,C+3.05,-s/2+.2,s/2-.2,v(U%2?"#4f7f9a":"#5e90ac"));for(let S=0;S<F;S++)l()<.5&&Ji(t,e,-i*.09,p,C+.9,C+2.8,-s/2+S*D+.2,-s/2+(S+1)*D-.2,.8);continue}n.box(e,...h(-.22,0),C+3.02,C+3.2,-s/2-.15,s/2+.15,f);for(let S=0;S<F;S++){let T=-s/2+(S+.5)*D,$=a.k==="jhar"?.95:.66;a.k==="jhar"?(n.box(e,...h(-.7,0),C+.6,C+2.5,T-$,T+$,f),n.gable(Zs(e,-i*.35,0,T),-.5,.5,C+2.5,.55,-$,$,f,f)):a.k==="arch"?(x(.05,C+.7,C+2.45,T-.9,T+.9,f),x(.05,C+2.45,C+2.8,T-.5,T+.5,f)):a.k==="shut"&&(x(.06,C+.7,C+2.4,T-1.15,T-.68,v("#2f6e4a")),x(.06,C+.7,C+2.4,T+.68,T+1.15,v("#2f6e4a")));let Y=a.k==="jhar"?.74:.09;x(Y,C+.85,C+2.35,T-$*.72,T+$*.72,d),l()<.62&&Ji(t,e,-i*(Y+.03),p,C+.85,C+2.35,T-$*.72,T+$*.72,1),!c&&l()<.16&&n.box(e,...h(-.55,0),C+.5,C+1.1,T+.75,T+1.45,v("#dde2e2"))}if(a.bal&&U&&l()<.6){n.box(e,...h(-1.1,0),C-.02,C+.12,-s/2+.4,s/2-.4,Q(u,.85)),n.box(e,...h(-1.12,-1.04),C+.95,C+1.05,-s/2+.4,s/2-.4,v(a.cl?"#3a4a44":"#7a5438"));for(let S=-s/2+.4;S<s/2-.3;S+=1.1)n.box(e,...h(-1.12,-1.04),C+.1,C+1,S-.03,S+.03,v(a.cl?"#3a4a44":"#7a5438"));if(!c)for(let S=-s/2+1;S<s/2-1.4;S+=1.5)l()<.6&&x(1.16,C+.1,C+1,S,S+1,v(sn(["#e05a4a","#f2c84a","#4a8ac8","#f4f0e8","#5aa06a"],l)))}}if(a.cl&&c)for(let U=0;U<=F;U++)n.box(e,...h(-1.3,-.95),0,g,-s/2+U*D-.17,-s/2+U*D+.17,f);if(a.r==="tile"){let U=s/2+.4,C=ne(e,-i*.7,g,U),S=ne(e,-i*.7,g,-U),T=ne(e,i*r/2,g+2.7,-U),$=ne(e,i*r/2,g+2.7,U),Y=ne(e,i*(r+.6),g,U),B=ne(e,i*(r+.6),g,-U),N=v(sn(["#a8482e","#9a4a35","#b0583a"],l));n.up(C,S,T,$,N),n.up(Y,B,T,$,Q(N,.9));for(let[k,b,I]of[[C,Y,$],[S,B,T]])n.tri(k,b,I,u),n.tri(b,k,I,u)}else if(n.box(e,...h(-.25,r+.2),g,g+.5,-s/2-.2,s/2+.2,f),a.r==="chh")for(let U of[-s*.38,0,s*.38]){let C=U?.9:1.4,S=ne(e,i*1.7,g+.5+C*2,U);for(let T of[-C,C])for(let $ of[-C,C])n.box(Zs(e,i*1.7,0,U),T-.12,T+.12,g+.5,g+.5+C*1.8,$-.12,$+.12,u);n.box(Zs(e,i*1.7,0,U),-C-.25,C+.25,g+.5+C*1.8,g+.7+C*1.8,-C-.25,C+.25,f),zn(n,S[0],S[1]+C*.35,S[2],C*1.05,C*.95,f,()=>.5)}else if(a.r==="para"){n.box(e,...h(-.2,.1),g+1.3,g+1.5,-s/2-.2,s/2+.2,f);for(let U=-s/2;U<=s/2;U+=1.2)n.box(e,...h(-.15,.05),g+.5,g+1.3,U-.12,U+.12,f)}else n.box(e,...h(r*.4,r*.4+3),g+.5,g+3,-1.6,1.6,Q(u,.9)),n.box(e,...h(1.4,2.8),g+.5,g+2,s*.2,s*.2+1.4,v("#1f242a"));if(c)for(let U=-s/2+.3;U+2.8<s/2+.2;U+=3.2)Ji(t,e,-i*.05,p,.25,2.5,U,U+2.8,l()<.8?1:.2),x(.03,.2,2.55,U,U+2.8,v("#4a4238")),n.box(e,...h(-1.1,0),2.72,2.84,U-.1,U+2.9,v(sn(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],l))),n.box(e,...h(-.14,0),2.9,3.55,U,U+2.8,v(a.k==="jhar"?"#fbede0":sn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],l))),a.k==="jhar"&&x(.17,3.12,3.34,U+.5,U+2.3,v("#8a3a2a"));else for(let U of[-s*.36,s*.3])n.box(e,...h(-.16,0),-1,g,U-.08,U+.08,v("#6e6458"))}function n1(n,t,e){let i=e(),s=v(sn(["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520"],e)),r=v("#15181c"),o=v("#27313d");if(i<.34){let a=v("#e9c21d"),l=v("#2c7a3a");n.box(t,-1.25,1.2,.35,1,-.62,.62,l),n.box(t,-1.2,.75,1,1.72,-.6,.6,a),n.box(t,.72,1.05,1.02,1.6,-.5,.5,o),n.box(t,-1,.5,1.12,1.6,-.62,.62,o);for(let[c,h]of[[-.8,.5],[-.8,-.5],[1,0]])n.box(t,c-.24,c+.24,0,.48,h-.07,h+.07,r)}else if(i<.8){n.box(t,-2,2,.35,.95,-.82,.82,s),n.box(t,-1.35,.95,.95,1.48,-.72,.72,o,s);for(let a of[-1.3,1.3])for(let l of[-.75,.75])n.box(t,a-.32,a+.32,0,.64,l-.1,l+.1,r)}else{n.box(t,-3.4,1.6,.8,2.7,-1.1,1.1,s),n.box(t,1.7,3.2,.6,2.4,-1.05,1.05,v("#d97a1e")),n.box(t,3.2,3.23,1.5,2.2,-.95,.95,o);for(let a of[-2.5,2.4])for(let l of[-.95,.95])n.box(t,a-.48,a+.48,0,.95,l-.14,l+.14,r)}}var ti=["#d8574a","#3f7fb8","#e0a63a","#5a9a5a","#f0ece2","#8a5aa0","#2f3e52","#d47aa0","#4aa7a0"],Pi=["#8a5a3a","#a06c48","#6f4730"];function rs(n,t,e){let i=.92+e()*.14;n.box(t,-.17,.17,0,.82*i,-.11,.11,v(sn(["#2b3240","#3d3a36","#4a5568","#6a3a4a"],e))),n.box(t,-.23,.23,.8*i,1.42*i,-.14,.14,v(sn(ti,e))),n.box(t,-.11,.11,1.44*i,1.7*i,-.11,.11,v(sn(Pi,e)),v("#1c1a1a")),e()<.4&&n.box(t,.3,.62,0,.6,-.16,.16,v(sn(["#2f4a6a","#7a3434","#333333"],e)))}function gs(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new ma(i);return s.colorSpace=Ui,s}var Dy=()=>{let n=gs(256,256,t=>{let e=df(7);t.fillStyle="#8c857c",t.fillRect(0,0,256,256);for(let i=0;i<5200;i++){let s=90+e()*95|0;t.fillStyle=`rgb(${s+8},${s+3},${s-4})`,t.fillRect(e()*256,e()*256,2+e()*3,2+e()*3)}for(let i=0;i<4;i++){let s=i*64+18;t.fillStyle="rgba(30,26,22,.35)",t.fillRect(38,s-2,180,32),t.fillStyle="#bdb8ae",t.fillRect(40,s,176,26),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(40,s,176,4),t.fillStyle="#4c463f";for(let r of[74,170])t.fillRect(r-2,s+6,14,13)}});return n.wrapS=n.wrapT=oa,n},i1=(n,t)=>gs(768,128,e=>{e.fillStyle="#d8d0be",e.fillRect(0,0,768,128),e.strokeStyle="#4a4438",e.lineWidth=6,e.strokeRect(8,8,752,112),e.fillStyle="#2b2720",e.textAlign="center",e.textBaseline="middle",fo(e,n.toUpperCase(),384,50,710,58),fo(e,t,384,98,600,32)}),Ny=(n,t)=>gs(512,160,e=>{e.fillStyle="#f7c81e",e.fillRect(0,0,512,160),e.strokeStyle="#15130c",e.lineWidth=7,e.strokeRect(9,9,494,142),e.fillStyle="#15130c",e.textAlign="center",e.textBaseline="middle";let i=(s,r,o)=>{do e.font=`700 ${o}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`,o-=2;while(e.measureText(s).width>464&&o>16);e.fillText(s,256,r)};t&&t!==n?(i(t,52,52),i(n.toUpperCase(),112,44)):i(n.toUpperCase(),82,56)}),Uy=()=>{let n=gs(64,64,t=>{let e=t.createLinearGradient(0,0,0,64);for(let[i,s]of[[0,"#4d86c9"],[.38,"#a9cbe8"],[.49,"#f4f8fb"],[.52,"#b9b49a"],[.62,"#77745c"],[1,"#3d3c34"]])e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,64,64)});return n.mapping=Sa,n},Da='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif',fo=(n,t,e,i,s,r)=>{do n.font=`700 ${r}px ${Da}`,r-=2;while(n.measureText(t).width>s&&r>12);n.fillText(t,e,i)},Fy=(n,t)=>gs(448,128,e=>{e.fillStyle="#0a0c0f",e.fillRect(0,0,448,128),e.fillStyle="#ffab2e",e.textAlign="center",e.textBaseline="middle",t&&t!==n?(fo(e,t,224,40,420,52),fo(e,n.toUpperCase(),224,94,420,46)):fo(e,n.toUpperCase(),224,66,420,60)}),Oy=(n,t)=>gs(1024,64,e=>{e.fillStyle=n,e.textAlign="center",e.textBaseline="middle",e.font=`700 46px ${Da}`,e.fillText(t||"\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924   VANDE BHARAT",512,34,1e3)}),By=()=>gs(64,64,n=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,64,64)}),Lo={kaccha:{n:1,m:0,w:3,l:.4,c:"#a9825a",sh:"#a07a50"},single:{n:1,m:0,w:3,l:.6,c:"#4b4a4a",sh:"#a88b62",ln:1},semi:{n:1,m:0,w:3,l:.8,c:"#55504a",sh:"#a88b62"},pukka:{n:1,m:0,w:3.2,l:1.2,c:"#46464b",sh:"#b39a72",pole:1,ln:1},state:{n:1,m:0,w:3.5,l:1.5,c:"#404046",sh:"#a08c68",pole:1,ln:2},nh2:{n:1,m:0,w:3.6,l:1.9,c:"#3d3d43",sh:"#4a4a50",pole:1,ln:2},ghat:{n:1,m:0,w:3.6,l:.9,c:"#3d3d43",sh:"#6a6a6c",ln:3},city:{n:2,m:1,w:3.3,l:.35,c:"#3c3c42",sh:"#3c3c42",lamp:34,ln:2},nh4:{n:2,m:4.4,w:3.6,l:2.1,c:"#3b3b41",sh:"#47474d",ln:2},nh6:{n:3,m:4.4,w:3.6,l:2.3,c:"#38383e",sh:"#45454b",lamp:60,ln:2},nh8:{n:4,m:2.4,w:3.6,l:2.4,c:"#38383e",sh:"#45454b",lamp:50,rail:1,ln:2},acx:{n:3,m:5,w:3.6,l:2.9,c:"#9c9b93",sh:"#89887f",rail:1,ln:2}},ky=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-56,-42,-31,-23,-17,-12,-8,-4.4,7,11,15,20,26,32,40,52,68,90,118,150,195,250,322,392,475,580,710,900],os=(n,t,e,i,s,r,o)=>{let a=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=i[0]-t[0],p=i[1]-t[1],f=i[2]-t[2],u=s[0]-t[0],d=s[1]-t[1],x=s[2]-t[2],m=Math.hypot(a,l,c)<1e-6?[p*x-f*d,f*u-h*x,h*d-p*u]:[l*f-c*p,c*h-a*f,a*p-l*h];m[0]*(t[0]+i[0]-2*o[0])+m[1]*(t[1]+i[1]-2*o[1])+m[2]*(t[2]+i[2]-2*o[2])<0?n.quad(s,i,e,t,r):n.quad(t,e,i,s,r)},xd=class{constructor(){this.p=[],this.n=[],this.u=[]}add(t,e,i,s,[r,o,a,l]){let c=e[0]-t[0],h=e[1]-t[1],p=e[2]-t[2],f=s[0]-t[0],u=s[1]-t[1],d=s[2]-t[2],x=h*d-p*u,m=p*f-c*d,g=c*u-h*f,E=Math.hypot(x,m,g)||1,F=[t,e,i,s],D=[[r,o],[a,o],[a,l],[r,l]];for(let U of[0,1,2,0,2,3])this.p.push(...F[U]),this.n.push(x/E,m/E,g/E),this.u.push(...D[U])}get empty(){return!this.p.length}geo(){let t=new $n;return t.setAttribute("position",new mn(this.p,3)),t.setAttribute("normal",new mn(this.n,3)),t.setAttribute("uv",new mn(this.u,2)),t}};function zy(n,t=.27){let e=new He,i=v("#17181b"),s=v("#b8bec6"),r=v("#50565e");Gn(e,-t/2,t/2,0,0,.5,n,i,v("#1d1f23"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Gn(e,...a(t/2,t/2+.012),0,0,.31,n,s,s),Gn(e,...a(t/2+.012,t/2+.02),0,0,.2,n,r,r),Gn(e,...a(t/2+.02,t/2+.06),0,0,.1,8,s,s);for(let l=0;l<8;l++){let c=l/8*6.2832;e.box(ut,...a(t/2+.02,t/2+.04),Math.sin(c)*.15-.02,Math.sin(c)*.15+.02,Math.cos(c)*.15-.02,Math.cos(c)*.15+.02,s)}}return e}var Ra={ord:{L:11.2,W:1.25,H:3.1,y0:.46,r:.5,ax:[2.75,8.35],dual:[0,1],nose:[.5,.22,.35],wy:[1.5,2.4],w:[2.05,10.7],n:8,bars:1,dr:[[.72,1.72]],ey:2.25,carrier:1,fl:1},ac:{L:12,W:1.3,H:3.55,y0:.4,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.75,2.85],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.45,fl:1.1},ace:{L:12,W:1.3,H:3.4,y0:.38,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.65,2.75],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1,pod:"#e3e7ea"},slp:{L:12.4,W:1.3,H:3.75,y0:.4,r:.5,ax:[2.9,8.7,10],dual:[0,1,0],nose:[.95,.42,.4],wy:[1.5,2.15],wy2:[2.55,3.2],w:[2.2,12],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1.1},gt:{L:14.4,W:1.3,H:3.95,y0:.38,r:.52,ax:[3,10.3,11.65],dual:[0,1,0],nose:[1.5,.62,.42],wy:[1.55,2.25],wy2:[2.65,3.35],w:[2.6,13.9],n:9,strip:1,dr:[[1.5,2.4]],ey:2.4,fl:1.1},city:{L:11.8,W:1.28,H:3.1,y0:.3,r:.48,ax:[3,8.9],dual:[0,1],nose:[.42,.2,.3],wy:[1.2,2.35],w:[2,11.3],n:8,strip:1,dr:[[.6,1.75],[5.1,6.35]],ey:2,fl:.55,tanks:1},ecity:{L:12,W:1.28,H:3.05,y0:.28,r:.48,ax:[3.05,9],dual:[0,1],nose:[.45,.22,.3],wy:[1.15,2.35],w:[2,11.5],n:8,strip:1,dr:[[.6,1.8],[5.2,6.5]],ey:2,fl:.5,pod:"#e9edef"},tt:{L:6.6,W:.98,H:2.7,y0:.34,r:.37,ax:[1.15,4.85],dual:[0,1],nose:[1.35,.86,.22],wy:[1.35,2.05],w:[2.7,6.3],n:4,strip:1,dr:[[1.75,2.6]],ey:1.75,fl:.6,rack:1,van:1},tmp:{L:5.3,W:.86,H:2.15,y0:.3,r:.33,ax:[.95,4.1],dual:[0,0],nose:[.75,.72,.2],wy:[1.15,1.75],w:[1.55,5],n:3,dr:[[1.75,2.6]],ey:1.55,fl:.5,van:1,st:1},tvan:{L:6,W:.94,H:2.5,y0:.34,r:.36,ax:[1.1,4.5],dual:[0,1],nose:[1.15,.84,.22],wy:[1.3,1.95],w:[2.1,5.7],n:3,dr:[[1.95,2.8]],ey:1.7,fl:.6,rack:1,bull:1,van:1,st:1},evan:{L:6,W:.95,H:2.4,y0:.26,r:.35,ax:[1.15,4.6],dual:[0,0],nose:[1.15,.84,.22],wy:[1.2,1.9],w:[2.1,5.7],n:3,strip:1,dr:[[1.95,2.85]],ey:1.65,fl:.5,batt:1,van:1,st:1},mb:{L:7.4,W:1.05,H:2.85,y0:.4,r:.4,ax:[1.35,5.5],dual:[0,1],nose:[.8,.5,.28],wy:[1.35,2.2],w:[1.7,7.1],n:5,bars:1,dr:[[1.95,2.85]],ey:1.95,fl:.8,st:1},midi:{L:8.9,W:1.15,H:3,y0:.4,r:.44,ax:[1.6,6.5],dual:[0,1],nose:[.75,.42,.32],wy:[1.4,2.35],w:[1.9,8.6],n:6,strip:1,dr:[[2.4,3.3]],ey:2.05,fl:.8,st:1},tbus:{L:11,W:1.25,H:3.4,y0:.42,r:.48,ax:[2.5,8,9.2],dual:[0,1,0],nose:[.75,.34,.38],wy:[1.6,2.55],w:[2.9,10.7],n:7,bars:1,dr:[[.8,1.7]],ey:2.3,fl:1,rack:1,bull:1,st:1},truck:{L:9.2,W:1.22,H:2.95,y0:.62,r:.52,ax:[1.35,6.5,7.85],dual:[0,1,1],cab:2.1,nose:[.35,.12,.25],wy:[1.75,2.5],ey:2.35,fl:1.2,truck:1},cont:{L:16.2,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:12.2,tx:[8.4,9.75,11.1],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1},tanker:{L:14.8,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:10.8,tx:[8.2,9.5],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1}},Gy="\u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930 \u0930\u093E\u091C\u094D\u092F \u092E\u093E\u0930\u094D\u0917 \u092A\u0930\u093F\u0935\u0939\u0928 \u092E\u0939\u093E\u092E\u0902\u0921\u0933",lf=n=>{let t=v(n).map(e=>Math.pow(e,.45454545454545453));return t[0]*.3+t[1]*.59+t[2]*.11},Vy=(n,t)=>"#"+new nn(n).multiplyScalar(t).getHexString();function Hy(n,t,e,i,s,r){let o=e.cl,a=t.L,l=t.H,c=t.y0,h=e.kind,p=l-c,f=g=>l-g*p,u=(g,E,F,D,U)=>{n.fillStyle=U;let C=i(g),S=i(E);n.fillRect(Math.min(C,S),s(D),Math.abs(S-C),s(F)-s(D))},d=(g,E,F,D,U,C,S,T)=>{let $=B=>i(a*(1-B)),Y=B=>s(f(B));n.fillStyle=T,n.beginPath(),n.moveTo($(0),Y(g)),n.bezierCurveTo($(F[0]),Y(F[1]),$(D[0]),Y(D[1]),$(U[0]),Y(U[1])),n.bezierCurveTo($(C[0]),Y(C[1]),$(S[0]),Y(S[1]),$(0),Y(E)),n.closePath(),n.fill()},x=t.wy[0],m=lf(o[0])>.5?"#1b2540":"#ffffff";if(h==="ord")u(0,a,c,l,o[1]),u(0,a,c,x-.06,o[0]),u(0,a,c+.52,c+.6,o[2]||"#f2c22e"),u(0,a,c,c+.07,"#22262c"),u(0,a,2.46,2.5,o[0]),r(Gy,a*.55,2.66,.24,a*.72,o[0]),r((e.lb?e.lb+"   ":"")+e.o+" \u2013 "+e.d,a*.6,1.24,.26,a*.5,"#fff6e0");else if(h==="ac"||h==="ace")u(0,a,c,l,o[0]),d(.5,1.04,[.13,.5],[.2,.52],[.6,1.04],[.4,1.04],[.2,1.04],o[1]),d(.6,.74,[.2,.56],[.4,.84],[.82,.95],[.5,.8],[.3,.86],o[2]),u(0,a*.88,c,c+.09,"#edbe2e"),r(e.lb,a*.42,1.2,.46,a*.34,o[1]),h==="ace"&&r("ELECTRIC",a*.82,.95,.22,2,"#ffffff");else if(h==="slp"||h==="gt")u(0,a,c,l,o[0]),d(.02,.36,[.04,.42],[.1,.6],[.5,1],[.36,.8],[.06,.72],o[1]),o[2]&&(u(a*.1,a*.68,c+.22,c+.28,o[2]),d(.8,.9,[.1,.9],[.2,.95],[.4,1.04],[.2,1.04],[.1,1.04],o[2])),r(e.lb,a*.42,1.12,.42,a*.34,m);else if(h==="ecity")u(0,a,c,l,o[0]),u(0,a,l-.16,l,o[1]),d(.62,1.04,[.1,.6],[.22,.62],[.42,1.04],[.3,1.04],[.1,1.04],o[1]),d(.56,.66,[.12,.5],[.25,.58],[.5,1.04],[.36,.8],[.14,.66],o[2]),u(0,a*.4,c,c+.22,o[2]),r(e.lb,a*.34,.86,.32,2,"#15304e"),r("ELECTRIC",a*.64,.86,.22,1.3,o[2]);else if(h==="city"){let g=lf(o[0])>.75;u(0,a,c,l,o[0]),g?d(.64,1.04,[.3,.64],[.6,.78],[1,.74],[.9,1.04],[.2,1.04],o[1]):(u(0,a,c,c+.5,Vy(o[0],.72)),u(0,a,c+.62,c+.72,o[1])),u(0,a,c+.46,c+.5,o[2]||"#f2c230"),r(e.lb,a*.36,.55,.28,2,g?o[1]:"#fff3d8"),r("CNG",a*.64,.55,.24,1,"#f2c230")}else if(h==="tt")u(0,a,c,l,o[0]),d(.52,.98,[.2,.5],[.45,.6],[.9,.86],[.6,.9],[.3,1],o[1]),r(e.lb,a*.52,1,.24,2,m);else{u(0,a,c,l,o[0]);let g=c+(x-c)*.62,E=o[2]||o[1];u(0,a,c,g,E),u(0,a,g,g+.1,o[1]),u(0,a,l-.12,l,o[1]),h==="evan"&&d(.6,1.04,[.2,.55],[.4,.7],[.7,1.04],[.5,1.04],[.2,1.04],"#3fae6a"),r(e.lb,a*.56,c+(g-c)*.55,Math.min(.32,(g-c)*.55),t.ax[1]-t.ax[0]-1.2,lf(E)>.6?"#1b2540":"#ffffff")}u(0,a,c,c+.06,"#1c2026");for(let g of t.ax)n.fillStyle="#0c0e11",n.beginPath(),n.arc(i(g),s(t.r),Math.abs(s(0)-s(t.r+.12)),0,7),n.fill()}var Wy=(n,t,e)=>{let i=e?2048:1024,s=i/4,r=gs(i,i*.625,o=>{o.textAlign="center",o.textBaseline="middle",n.truck||[1,-1].forEach((h,p)=>{o.save(),o.beginPath(),o.rect(0,p*s,i,s),o.clip();let f=i/n.L,u=s/(n.H-n.y0),d=g=>h>0?i-g*f:g*f,x=g=>p*s+(n.H-g)*u;Hy(o,n,t,d,x,(g,E,F,D,U,C)=>{if(!g)return;o.save(),o.translate(d(E),x(F)),o.scale(f/u,1),o.fillStyle=C;let S=D*u*1.1;do o.font=`800 ${S}px ${Da}`,S-=2;while(o.measureText(g).width*(f/u)>U*f&&S>8);o.fillText(g,0,0),o.restore()}),o.restore()});let a=s*2,l=i*.125,c=i/4;(t.signs||[]).forEach(([h,p,f,u=2],d)=>{f&&(o.fillStyle=f,o.fillRect(d*c,a,c,l)),o.save(),o.translate((d+.5)*c,a+l/2),o.scale(2/u,1),o.fillStyle=p;let x=l*.68;do o.font=`800 ${x}px ${Da}`,x-=2;while(o.measureText(h).width>c*.92*u/2&&x>8);o.fillText(h,0,0),o.restore()})});return r.anisotropy=4,r},Ur=n=>[n/4+.002,.002,(n+1)/4-.002,.198];function h1(n,t,e,i,s,r,o){let{W:a,H:l,y0:c,wy:h}=n,[p,f,u]=n.nose,d=l-.3,x=n.van?h[0]-.12:n.truck?h[0]:h[0]-.25,m=Math.min(d-.02,n.truck?h[1]+.05:Math.max(h[1],n.wy2?n.wy2[0]:0)+.12),g=[[a,c],[a,Math.min(c+.35,x-.1)],[a,x],[a,m],[a,d],[a-.04,d+.14],[a-.15,l-.06],[a-.42,l],[0,l+.03]],E=g.length,F=[0,(c+l)/2,0],D=-e/2,U=(B,N)=>{let k=B<0?p:.22,b=B<0?u:.14,I=N*Math.PI/2,X=b*(1-Math.cos(I)),O=k*Math.sin(I),z=B<0?f:.06;return g.map(([P,V])=>{let q=hn(x-.05,l,V);return[P*(a-X)/a,V>d?V-X*.55:V<c+.1?V+X*.15:V,B*(e/2-k+O*(1-z*q))]})},C=B=>[-B[0],B[1],B[2]],S=[0,.4,.7,.88,1],T=(B,N)=>(N<0?i:r)(B);for(let B of[-1,1]){let N=U(B,0);for(let k=1;k<S.length;k++){let b=U(B,S[k]);for(let I=0;I<E-1;I++){let X=(g[I][1]+g[I+1][1])/2,O=I===2&&k>(B<0?1:3)&&!(B>0&&n.truck),z=O?t.gk:I>=5?s:T(X,B),P=O?t.gls:t.body;os(P,N[I],b[I],b[I+1],N[I+1],z,F),os(P,C(N[I]),C(b[I]),C(b[I+1]),C(N[I+1]),z,F)}N=b}for(let k=0;k<E-1;k++){let b=(g[k][1]+g[k+1][1])/2,I=k===2&&!(B>0&&n.truck);os(I?t.gls:t.body,N[k],N[k+1],C(N[k+1]),C(N[k]),I?t.gk:k>=5?s:T(b,B),[0,N[k][1],0])}}t.front=B=>D+p*f*hn(x-.05,l,B);let $=U(-1,0),Y=U(1,0);for(let B=o?4:0;B<E-1;B++){let N=B>=5?s:i((g[B][1]+g[B+1][1])/2);os(t.body,$[B],Y[B],Y[B+1],$[B+1],N,F),os(t.body,C($[B]),C(Y[B]),C(Y[B+1]),C($[B+1]),N,F)}if(os(t.body,$[0],Y[0],C(Y[0]),C($[0]),v("#15181c"),F),o){let B=D+p,N=e/2-.22,k=I=>1-.4*(l-I)/(l-c),b=I=>(I-D)/e;t.tx.add([a,c,N],[a,c,B],[a,d,B],[a,d,N],[1-b(N),.6,1-b(B),k(d)]),t.tx.add([-a,c,B],[-a,c,N],[-a,d,N],[-a,d,B],[b(B),.2,b(N),k(d)-.4])}}var hf=()=>({body:new He,det:new He,gls:new He,glow:new He,lamp:new He,tail:new He,amb:new He,tx:new xd,gk:v("#1d2833")}),Xc=(n,t,e,i,s,r,o,a)=>{let l=[t*e,r,i],c=[t*e,r,s],h=[t*e,o,s],p=[t*e,o,i];t>0?n.quad(c,l,p,h,a):n.quad(l,c,h,p,a)};function f1(n,t,e,i){let{W:s,H:r,y0:o}=t,a=n.det,l=v("#1a1d22"),c=v("#b9c0c8"),h=-e/2,p=n.front,f=t.truck?o+.42:o+.36,u=t.van;a.box(ut,-s+.1,s-.1,o-.12,o+.2,h-.09,h+.25,i||v("#2a2e34"));for(let x of[1,-1]){let m=(E,F)=>x>0?[E,F]:[-F,-E];a.box(ut,...m(s-.56,s-.2),f-.02,f+.2,p(f)-.03,p(f)+.2,c),n.lamp.box(ut,...m(s-.53,s-.35),f+.02,f+.17,p(f)-.045,p(f)-.02,[1,1,1]),n.amb.box(ut,...m(s-.32,s-.23),f+.02,f+.17,p(f)-.045,p(f)-.02,[1,1,1]);let g=t.truck?t.wy[1]+.1:u?t.wy[0]+.1:r-.45;a.box(ut,...m(s-.08,s+.28),g,g+.04,h+.12,h+.17,l),a.box(ut,...m(s+.14,s+.32),g-(u?.02:.42),g+(u?.2:.03),h+.1,h+.2,l)}a.box(ut,-.42,.42,f+.02,f+.17,p(f)-.02,p(f)+.1,l);for(let x=0;x<3;x++)a.box(ut,-.4,.4,f+.04+x*.045,f+.055+x*.045,p(f)-.03,p(f),c);a.box(ut,-.26,.26,o-.02,o+.1,h-.105,h-.08,v("#f2c230"));let d=u?t.wy[0]-.12:t.truck?t.wy[0]:t.wy[0]-.25;for(let x of[-.5,.3]){let m=p(d)-.02,g=p(d+.55)-.02;a.quad([x,d+.02,m],[x-.03,d+.02,m],[x+.3,d+.55,g],[x+.33,d+.55,g],l)}}function ff(n,t,e,i,s=t.W){for(let r of[1,-1]){let o=(a,l)=>r>0?[a,l]:[-l,-a];n.det.box(ut,...o(s-.32,s-.06),i,i+.46,e-.04,e+.03,v("#2a1416")),n.tail.box(ut,...o(s-.3,s-.08),i+.2,i+.43,e+.03,e+.045,[1,1,1]),n.amb.box(ut,...o(s-.3,s-.08),i+.03,i+.17,e+.03,e+.045,[1,1,1])}n.det.box(ut,-s+.05,s-.05,t.y0-.12,t.y0+.14,e-.2,e+.06,v("#2a2e34"))}function Xy(n,t){let e=hf(),{L:i,W:s,H:r,y0:o,wy:a}=n,l=t.kind,c=t.cl,h=-i/2,p=v("#12161b"),f=v("#263544"),u=v(c[0]),d=df(91+i*10|0),x=e.det,m=a[0],g=v(c[1]||c[0]),E=v(c[2]||c[1]||c[0]),F=l==="ord"?N=>N<m-.3?u:g:n.st?N=>N<m-.35?E:u:()=>u,D=l==="ord"||l==="ecity"?g:Q(u,lf(c[0])>.6?.97:1.12);h1(n,e,i,F,D,F,!0),f1(e,n,i);let U=[a].concat(n.wy2?[n.wy2]:[]),C=(n.w[1]-n.w[0])/n.n,S=!!n.wy2,T=t.ac||S;for(let N of[1,-1])for(let[k,b]of U){let I=(V,q,mt,St,st,Et,_t)=>Xc(V,N,q,h+mt,h+St,st,Et,_t),X=(V,q)=>N<0&&n.dr.find(mt=>q>mt[0]-.02&&V<mt[1]+.02),O=(V,q)=>{if(n.strip||I(x,s+.006,V-.04,q+.04,k-.05,b+.05,p),I(e.gls,s+.012,V,q,k,b,Q(f,.85+d()*.4)),I(e.glow,s+.024,V,q,k,b,Q([1,.82,.52],.45+d()*.45)),!S&&d()<.8){let mt=Nt(V,q,.35+d()*.3),St=Q(v(sn(Pi,d)),.62),st=Q(v(sn(ti,d)),.5),Et=k+(b-k)*.42;I(x,s+.016,mt-.2,mt+.2,k,Et-.02,st),I(x,s+.016,mt-.1,mt+.1,Et,Et+.25,St),I(x,s+.018,mt-.11,mt+.11,Et+.17,Et+.27,Q(p,1.3))}if(T){let mt=Q(v(S?"#8a5a3a":l==="ac"?"#3d5f94":"#4a6a5a"),.7);I(x,s+.02,V,V+(q-V)*.16,k,b,mt),I(x,s+.02,q-(q-V)*.16,q,k,b,mt)}if(n.bars){I(x,s+.02,(V+q)/2-.02,(V+q)/2+.02,k,b,v("#b9c0c8"));for(let mt of[.22,.4])I(x,s+.02,V,q,k+(b-k)*mt,k+(b-k)*mt+.025,v("#b9c0c8"))}};if(n.strip)for(let[V,q]of N>0?[[n.nose[0],n.w[1]]]:[[n.nose[0],n.dr[0][0]]].concat(n.dr.map((mt,St)=>[mt[1],n.dr[St+1]?n.dr[St+1][0]:n.w[1]])))q-V>.05&&I(x,s+.006,V,q,k-.07,b+.07,p);for(let V=0;V<n.n;V++){let q=n.w[0]+V*C+.05,mt=n.w[0]+(V+1)*C-.05,St=X(q,mt);St?St[0]-q>.35?O(q,St[0]-.06):mt-St[1]>.35&&O(St[1]+.06,mt):O(q,mt)}let z=n.nose[0]*.8,P=(N<0?n.dr[0][0]:n.w[0])-.08;P-z>.4&&k===m&&(I(x,s+.01,z,P,k-.05,b+.05,p),I(e.gls,s+.016,z+.05,P-.05,k,b,f))}let $=Math.min(a[1]+.16,r-.34);e.doors=[];for(let[N,k]of n.dr){let b=h+N,I=h+k,X=(V,q,mt,St,st,Et,_t)=>Xc(V,-1,q,mt,St,st,Et,_t),O=k-N,z=Math.max(1,Math.round((n.fl-o)/.28));X(x,s+.026,b-.05,I+.05,o-.02,$+.05,v("#31363d")),X(x,s+.029,b,I,o,$,v("#0b0d10"));for(let V=0;V<z;V++)X(x,s+.031,b,I,o+V*(n.fl-o)/z+.2,o+V*(n.fl-o)/z+.25,v("#9aa1a9"));X(e.glow,s+.033,b,I,o,$,[.5,.42,.28]);let P=(V,q)=>{let mt=new He,St=l==="ord"||n.van?n.st?E:u:p,st=n.van||n.bars?m:.75,Et=(_t,Pt,Ft,lt,Ut,Z,ct)=>mt.box(ut,Ft,lt,_t,Pt,q>0?Ut:-Z,q>0?Z:-Ut,ct);return Et(o+.02,$,-.025,.025,0,V,St),Et(st+.05,$-.1,-.035,-.025,.09,V-.09,f),Et(o+.14,Math.max(o+.3,st-.12),-.035,-.025,.09,V-.09,n.van||n.bars?Q(St,.85):f),Et(st-.02,st+.4,-.07,-.035,V-.12,V-.09,v("#f2c230")),mt};O>1.05?e.doors.push([b,P(O/2-.01,1),1],[I,P(O/2-.01,-1),-1]):e.doors.push([b,P(O,1),1])}e.gate=n.dr.map(([N,k])=>h+(N+k)/2);let Y=(N,k,b,I,X)=>x.box(ut,-N,N,r-.02,r+k,h+b,h+I,X),B=v("#8b929b");if(n.carrier||n.rack){let N=i*(n.carrier?.42:n.van?.4:.24),k=i-.35,b=s-.14,I=n.carrier?.32:.26,X=n.carrier?B:p;for(let P of[.1,I]){for(let V of[1,-1])x.box(ut,V*b-.02,V*b+.02,r+P-.04,r+P,h+N,h+k,X);for(let V of[N,k])x.box(ut,-b,b,r+P-.04,r+P,h+V-.02,h+V+.02,X)}for(let P=N;P<=k+.01;P+=(k-N)/6){for(let V of[1,-1])x.box(ut,V*b-.02,V*b+.02,r-.08,r+I,h+P-.02,h+P+.02,X);x.box(ut,-b,b,r+.06,r+.1,h+P-.03,h+P+.03,X)}let O=["#7a3434","#2f4a6a","#4c6b3c","#8a6a2f","#3d3a36","#a0522d"];for(let P=N+.2;P<k-.7;){let V=.5+d()*.5;if(d()<(n.carrier?.45:.8)){let q=-b+.12+d()*.5;x.box(ut,q,Math.min(b-.08,q+.6+d()*.6),r+.1,r+.32+d()*.34,h+P,Math.min(h+k-.05,h+P+V),v(sn(O,d)))}P+=V+.08}let z=i/2+.05;for(let P of[.35,.75])x.box(ut,P-.02,P+.02,o+.6,r+.1,z-.02,z+.03,X);for(let P=o+.75;P<r;P+=.32)x.box(ut,.35,.75,P,P+.035,z-.01,z+.03,X)}if(n.tanks){for(let N of[-.75,-.25,.25,.75])x.box(ut,N-.2,N+.2,r,r+.32,-2.4,2,Q(v("#d3d8dd"),N>0?1:.95));x.box(ut,-1,1,r-.02,r+.12,-2.6,2.2,B)}if(n.pod){let N=v(n.pod);Y(s-.2,.34,i*.18,i*.46,N),Y(s-.2,.34,i*.5,i*.76,N);for(let k of[1,-1])for(let b of[.2,.52])for(let I=0;I<4;I++)Xc(x,k,s-.19,h+i*b+I*.7,h+i*b+I*.7+.5,r+.08,r+.26,p)}else t.ac&&!n.van&&(Y(s-.35,.24,i*.4,i*.66,Q(D,.94)),Y(s-.5,.1,i*.12,i*.2,Q(D,.9)));if(n.bull){for(let N of[-.5,0,.5])x.box(ut,N-.03,N+.03,o-.1,o+.75,h-.2,h-.14,p);for(let N of[.1,.45,.75])x.box(ut,-s+.2,s-.2,o+N-.03,o+N+.03,h-.2,h-.14,p)}n.batt&&x.box(ut,-s+.1,s-.1,o-.1,o+.03,-1.2,1.5,v("#39424d")),ff(e,n,i/2,o+.25);{let N=i/2+.012,k=s-.42;x.quad([-k,m+.05,N],[k,m+.05,N],[k,a[1],N],[-k,a[1],N],p),e.gls.quad([-k+.06,m+.1,N+.006],[k-.06,m+.1,N+.006],[k-.06,a[1]-.05,N+.006],[-k+.06,a[1]-.05,N+.006],f),e.tx.add([-.3,o+.7,N+.01],[.3,o+.7,N+.01],[.3,o+.88,N+.01],[-.3,o+.88,N+.01],Ur(0))}if(!n.van){let N=r-.36,k=r-.1,b=e.front,I=Math.min(.95,s-.35),X=b(N)-.04,O=(z,P,V,q,mt,St)=>z.quad([P,V,mt],[-P,V,mt],[-P,q,mt],[P,q,mt],St);x.box(ut,-I-.06,I+.06,N-.03,k+.03,X+.004,X+.5,p),e.led=[[I,N,X],[-I,N,X],[-I,k,X],[I,k,X]]}return e.wh=n.ax.map((N,k)=>({z:h+N,x:s-.15,dual:n.dual[k]})),[{o:e,L:i,off:0,h:i*.28}]}function qy(n,t,e){let{L:i,W:s,H:r,y0:o,cab:a}=n,l=t.kind,c=t.cl,h=!!n.tr,p=h?6.1:i,f=v("#1b1e23"),u=v("#3a3f47"),d=v("#b9c0c8"),x=v(c[2]||"#f28c28"),m=-p/2,g=hf(),E=hf(),F=m+a/2;h1(n,E,a,()=>x,Q(x,1.05),()=>Q(x,.85),!1),f1(E,n,a,l==="truck"?v("#c0392b"):null);for(let B of["body","det","gls","glow","lamp","tail","amb"]){let N=E[B],k=g[B];for(let b=0;b<N.p.length;b+=3)k.p.push(N.p[b],N.p[b+1],N.p[b+2]+F);for(let b of N.n)k.n.push(b);for(let b of N.c)k.c.push(b)}let D=g.det;for(let B of[1,-1]){let N=(k,b,I,X,O,z,P)=>Xc(k,B,b,I,X,O,z,P);N(D,s+.008,m+.42,m+a-.4,n.wy[0]-.05,n.wy[1]+.05,f),N(g.gls,s+.014,m+.48,m+a-.46,n.wy[0],n.wy[1],v("#2b3b4a"));for(let k of[m+.4,m+a-.4])N(D,s+.008,k,k+.03,o+.1,n.wy[1],Q(x,.6));D.box(ut,...B>0?[s,s+.12]:[-s-.12,-s],o-.15,o-.08,m+.5,m+1.1,d),N(D,s+.008,m+.36,m+a-.1,o+.5,o+.56,l==="truck"?v("#f2c230"):Q(x,.75))}for(let B of[-.45,.45])D.box(ut,B-.07,B+.07,.72,.95,m+.6,p/2-.1,u);if(D.box(ut,s-.62,s-.06,.42,.92,m+a+.25,m+a+1.35,d),D.box(ut,-s+.06,-s+.55,.45,.9,m+a+.25,m+a+.95,u),g.wh=n.ax.map((B,N)=>({z:m+B,x:s-.14,dual:n.dual[N]})),l==="truck"){let B=m+a+.12,N=i/2,k=1.02,b=2.75,I=7,X=(N-B)/I,O=v(c[0]),z=v("#f2c230"),P=v("#c0392b");D.box(ut,-s,s,k-.14,k,B,N,v("#2a7a3a")),g.body.box(ut,-s+.03,s-.03,k,b,B,N,O);for(let q of[1,-1]){let mt=(St,st)=>q>0?[s-.03+St,s-.03+st]:[-s+.03-st,-s+.03-St];for(let St=0;St<=I;St++){let st=B+St*X;D.box(ut,...mt(0,.05),k,b+.04,Math.max(B,st-.05),Math.min(N,st+.05),z)}for(let St of[k+.02,k+.58,k+1.14,b-.06])D.box(ut,...mt(0,.045),St,St+.08,B,N,St>b-.1?P:z);for(let St=0;St<I;St++)for(let st=0;st<3;st++){let Et=B+(St+.5)*X,_t=k+.36+st*.56,Pt=.16,Ft=q*(s-.012);os(D,[Ft,_t-Pt,Et],[Ft,_t,Et+Pt],[Ft,_t+Pt,Et],[Ft,_t,Et-Pt],(St+st)%2?z:P,[0,_t,Et])}}let V=v(t.load||"#66793a");for(let q=0;q<6;q++){let St=Nt(B+.06,N-.1,q/6),st=Nt(B+.06,N-.1,(q+1)/6),Et=_t=>.62*Math.sqrt(tn(Math.min(_t,1-_t)*4.8+.15));for(let _t=0;_t<9;_t++){let Pt=ct=>{let Dt=Math.PI*ct/9;return[-Math.cos(Dt)*(s-.02),Math.pow(Math.sin(Dt),.6)]},Ft=Pt(_t),lt=Pt(_t+1),Ut=Et(q/6),Z=Et((q+1)/6);os(g.body,[Ft[0],b+Ft[1]*Ut,St],[lt[0],b+lt[1]*Ut,St],[lt[0],b+lt[1]*Z,st],[Ft[0],b+Ft[1]*Z,st],Q(V,.9+.16*((q+_t)%2)),[0,1.5,(St+st)/2])}}for(let q of[B+.06,N-.1])g.body.box(ut,-s+.1,s-.1,b-.1,b+.22,q-.02,q+.02,Q(V,.85));return D.box(ut,-s+.05,s-.05,r-.02,r+.42,m+.35,m+.5,P),g.tx.add([s-.14,r+.05,m+.34],[-s+.14,r+.05,m+.34],[-s+.14,r+.36,m+.34],[s-.14,r+.36,m+.34],Ur(1)),D.box(ut,-s+.02,s-.02,k+.05,b,N-.02,N+.03,z),D.box(ut,-s+.12,s-.12,k+.62,b-.1,N+.03,N+.04,O),g.tx.add([-s+.15,k+.14,N+.045],[s-.15,k+.14,N+.045],[s-.15,k+.56,N+.045],[-s+.15,k+.56,N+.045],Ur(0)),g.tx.add([-.7,k+1.02,N+.045],[.7,k+1.02,N+.045],[.7,k+1.42,N+.045],[-.7,k+1.42,N+.045],Ur(2)),ff(g,{...n,y0:.72},N,.56,1.1),[{o:g,L:p,off:0,h:2.6}]}D.box(ut,-.5,.5,.95,1.12,m+3.9,m+5.1,f),D.box(ut,-s+.1,s-.1,r,r+.7,m+.9,m+1.9,Q(x,1.02)),ff(g,{...n,y0:.72},p/2,.6,1.1);let U=hf(),C=U.det,S=n.tr,T=-S/2,$=S/2;for(let B of[-.5,.5])C.box(ut,B-.09,B+.09,.98,1.24,T+.2,$-.05,u);let Y=n.tx.map(B=>T+B);for(let B of[1,-1]){let N=(k,b)=>B>0?[k,b]:[-b,-k];for(let k of[.62,.85])C.box(ut,...N(s-.085,s-.035),k,k+.08,T+3.4,Y[0]-.75,d);C.box(ut,...N(.64,.76),.2,1,T+2.6,T+2.75,u);for(let k of Y)C.box(ut,...N(s-.42,s),1.1,1.14,k-.6,k+.6,f)}if(l==="cont"){let B=v(c[0]),N=1.28,k=3.98,b=1.22,I=(O,z,P)=>O>0?[b+z,b+P]:[-b-P,-b-z];U.body.box(ut,-b,b,N,k,T,$,B,Q(B,1.12));let X=e?46:24;for(let O of[1,-1]){for(let V=0;V<X;V++){let q=T+.25+(V+.5)*(S-.5)/X;Xc(C,O,b+.02,q-.06,q+.06,N+.14,k-.14,Q(B,.82))}for(let V of[T,$-.16])C.box(ut,...I(O,0,.03),N,k,V,V+.16,Q(B,.7));for(let V of[N,k-.13])C.box(ut,...I(O,0,.03),V,V+.13,T,$,Q(B,.7));let z=O>0?[1.9,-4.6]:[-4.6,1.9],P=O>0?[-1,-4.2]:[-4.2,-1];U.tx.add([O*(b+.034),2.75,z[0]],[O*(b+.034),2.75,z[1]],[O*(b+.034),3.6,z[1]],[O*(b+.034),3.6,z[0]],Ur(1)),U.tx.add([O*(b+.034),2.15,P[0]],[O*(b+.034),2.15,P[1]],[O*(b+.034),2.5,P[1]],[O*(b+.034),2.5,P[0]],Ur(2))}for(let O of[-.8,-.25,.25,.8])C.box(ut,O-.02,O+.02,N+.1,k-.1,$+.01,$+.05,d);C.box(ut,-.01,.01,N,k,$,$+.015,f)}else{let B=e?24:14,N=t.lpg?1.15:.98,k=t.lpg?1.15:1.22,b=1.32+N,I=v(c[0]),X=v(c[1]),O=[[T,.02],[T+.06,.62],[T+.22,.88],[T+.5,1],[$-.5,1],[$-.22,.88],[$-.06,.62],[$,.02]];for(let z=0;z<O.length-1;z++)for(let P=0;P<B;P++){let V=(st,Et)=>{let _t=st/B*6.2832;return[Math.sin(_t)*k*O[Et][1],b+Math.cos(_t)*N*O[Et][1],O[Et][0]]},q=st=>{let Et=st/B*6.2832,_t=z<3?-.6:z>3?.6:0,Pt=1-Math.abs(_t)*.4;return[Math.sin(Et)*Pt,Math.cos(Et)*Pt,_t]},mt=Math.cos((P+.5)/B*6.2832),St=mt<.02&&mt>-.4?X:I;U.body.squad(V(P,z),V(P,z+1),V(P+1,z+1),V(P+1,z),q(P),q(P),q(P+1),q(P+1),St)}for(let z of[1,-1]){let P=z*(k+.02),V=z>0?[2.6,-2.6]:[-2.6,2.6],q=z>0?[$-.9,$-1.9]:[$-1.9,$-.9];U.tx.add([P*.99,b+.1,V[0]],[P*.99,b+.1,V[1]],[P*.93,b+.5,V[1]],[P*.93,b+.5,V[0]],Ur(1)),U.tx.add([P,b-.38,q[0]],[P,b-.38,q[1]],[P,b+.02,q[1]],[P,b+.02,q[0]],Ur(2))}for(let z=0;z<5;z++){let P=T+1+z*(S-2)/4;C.box(ut,-.8,.8,1.2,1.5,P-.08,P+.08,u)}if(!t.lpg){C.box(ut,-.3,.3,b+N-.02,b+N+.05,T+.6,$-.6,d);for(let z=0;z<4;z++)Vn(C,0,T+1.6+z*(S-3.2)/3,b+N,b+N+.16,.24,12,d,d)}for(let z of[-.22,.22])C.box(ut,z-.02,z+.02,1.2,b+N,$+.02,$+.06,d);for(let z=1.35;z<b+N;z+=.3)C.box(ut,-.22,.22,z,z+.03,$+.02,$+.06,d)}return ff(U,{...n,y0:.72},$,.6,1.15),U.tx.add([-.3,.9,$+.065],[.3,.9,$+.065],[.3,1.08,$+.065],[-.3,1.08,$+.065],Ur(0)),U.wh=Y.map(B=>({z:B,x:s-.14,dual:1})),[{o:g,L:p,off:i/2-p/2,h:1.6},{o:U,L:S,off:-i/2+S/2,h:3.4}]}function Wc(n,t,e,i){let s=v("#15181c"),r=v("#27313d"),o=(f,u,d)=>{for(let x of f)for(let m of[d,-d])n.box(t,x-u,x+u,0,u*2,m-.1,m+.1,s)},a=["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520","#f4f4f2","#8a1f2b"],l=v(sn(a,e)),c=(f,u,d)=>{for(let x of[u,-u])n.box(t,f-.02,f+.02,d,d+.14,x-.1,x+.1,v("#d8322b"))};if(i==="auto"){let f=v("#e9c21d"),u=v("#2c7a3a");return n.box(t,-1.25,1.2,.35,1,-.62,.62,u),n.box(t,-1.2,.75,1,1.72,-.6,.6,f),n.box(t,.72,1.05,1.02,1.6,-.5,.5,r),n.box(t,-1,.5,1.12,1.6,-.62,.62,r),o([-.8],.24,.5),n.box(t,.76,1.24,0,.48,-.07,.07,s),c(-1.26,.45,.6),[1.22,.3,.75]}if(i==="scoot"){n.box(t,-.75,.6,.35,.75,-.13,.13,l),n.box(t,.45,.65,.5,1.05,-.1,.1,l),n.box(t,.45,.52,1,1.06,-.35,.35,s);for(let f of[-.65,.68])n.box(t,f-.28,f+.28,0,.56,-.06,.06,s);return n.box(t,-.35,.05,.78,1.35,-.22,.22,v(sn(ti,e))),n.box(t,-.28,0,1.38,1.66,-.13,.13,v(sn(["#23272d","#c0392b","#eceff1"],e))),n.box(t,-.1,.35,.6,.8,-.2,.2,v("#2b3240")),e()<.5&&(n.box(t,-.75,-.4,.8,1.35,-.2,.2,v(sn(ti,e))),n.box(t,-.7,-.44,1.38,1.62,-.12,.12,v("#1c1a1a"))),[.66,0,.85]}if(i==="car"||i==="jeep"){let f=i==="jeep",u=f?.25:0,d=f?2.15:1.95;n.box(t,-d,d,.3+u*.3,.9+u,-.82,.82,l);let x=[[-d+.15,.9+u],[d-.95,.9+u],[d-1.55,1.45+u*1.4],[-d+(f?.2:.7),1.45+u*1.4]],m=(E,F)=>ne(t,x[E][0],x[E][1],F*(E<2?.76:.66)),g=ne(t,0,1.1,0);return os(n,m(0,1),m(1,1),m(2,1),m(3,1),r,g),os(n,m(0,-1),m(1,-1),m(2,-1),m(3,-1),r,g),os(n,m(1,-1),m(1,1),m(2,1),m(2,-1),r,g),os(n,m(0,-1),m(0,1),m(3,1),m(3,-1),r,g),os(n,m(3,-1),m(3,1),m(2,1),m(2,-1),l,g),o([-d+.7,d-.75],f?.36:.31,.76),c(-d-.01,.62,.62+u),[d+.01,.6,.62+u]}if(i==="van")return n.box(t,-2.3,1.9,.35,2,-.85,.85,l),n.box(t,1.9,2.35,.35,1.2,-.82,.82,l),n.box(t,1.9,1.96,1.2,1.85,-.75,.75,r),n.box(t,-2.1,1.7,1.2,1.75,-.865,.865,r),o([-1.5,1.5],.34,.78),c(-2.31,.7,.7),[2.36,.6,.7];if(i==="bus"){let f=sn([["#b8322c","#efe6d0"],["#f4f4f2","#2e86c1"],["#f4f4f2","#ee7d1f"],["#b8322c","#efe6d0"]],e);n.box(t,-5.4,5.4,.45,1.45,-1.22,1.22,v(f[0])),n.box(t,-5.4,5.4,1.45,3.05,-1.22,1.22,v(f[1])),n.box(t,-5.1,4.6,1.55,2.4,-1.235,1.235,r);for(let u=0;u<7;u++)n.box(t,-5+u*1.4,-4.9+u*1.4,1.55,2.4,-1.245,1.245,v(f[1]));return n.box(t,5.4,5.43,1.4,2.6,-1.1,1.1,r),o([-3.2,3],.48,1.08),c(-5.41,1,.8),[5.42,.9,.75]}let h=v(sn(["#1f5fa8","#b8382e","#3c8a57","#e0a63a","#8c949e","#d9dde2"],e)),p=v(sn(["#d97a1e","#eceff1","#c0392b","#2e6fb0"],e));if(e()<.3){for(let f=0;f<8;f++){let u=f/8*6.2832,d=(f+1)/8*6.2832,x=(m,g)=>ne(t,g,1.95+Math.cos(m)*.9,Math.sin(m)*1.1);os(n,x(u,-4),x(d,-4),x(d,1.4),x(u,1.4),Q(v("#d9dde2"),.9+.1*(f%2)),ne(t,-1.3,1.95,0))}n.box(t,-4.02,-3.98,1.2,2.7,-.8,.8,v("#c9ced4")),n.box(t,-4,1.5,.8,1.05,-.6,.6,s)}else n.box(t,-4,1.5,.95,2.9+e()*.6,-1.15,1.15,h),n.box(t,-4,1.5,.78,.95,-1.1,1.1,s),n.box(t,-4.02,-4,1.1,2.6,-1,1,Q(h,.8));return n.box(t,1.6,3.5,.6,2.6,-1.12,1.12,p),n.box(t,3.5,3.53,1.6,2.4,-1,1,r),n.box(t,2.2,3.2,1.65,2.35,-1.135,1.135,r),o([-3.1,-1.9,2.6],.48,1),c(-4.02,.9,.8),[3.52,.8,.9]}var uf=55,s1=n=>n<0||je(n,44)<.15?null:{s:(n+.15+je(n,41)*.6)*uf,l:je(n,42)<.6},Ca=(n,t="#0b6b3a",e=512,i=192)=>gs(e,i,s=>{s.fillStyle=t,s.fillRect(0,0,e,i),s.strokeStyle="#ffffff",s.lineWidth=i*.03,s.strokeRect(i*.05,i*.05,e-i*.1,i*.9),s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle",n.forEach((r,o)=>fo(s,r,e/2,i*(o+.5+.12)/(n.length+.24),e-i*.3,i*.72/n.length))}),Yy=(n,t,e)=>gs(96,128,i=>{i.fillStyle="#f4f2ea",i.fillRect(0,0,96,128),i.fillStyle=e,i.fillRect(0,0,96,44),i.fillStyle="#1b1b1e",i.textAlign="center",i.textBaseline="middle",fo(i,n,48,66,86,20),fo(i,String(t),48,102,80,36)}),Zy=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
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
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`,Jy={vb:{p:1.98,w:1.74,h:.43,r:.13,wl:"#ece9e2",fr:"#23272e",st:"#2d568c",s2:"#d98a35",fl:"#6b7078",seat:"chair",blind:"#b9b4a8"},ac:{p:1.72,w:1.36,h:.36,r:.1,wl:"#e8e0cf",fr:"#3b3f46",st:"#3c5f8c",s2:"#f1ede3",fl:"#75695a",seat:"chair",cur:"#9a5140"},slp:{p:2.5,w:1.34,h:.42,r:.06,wl:"#ddd6bf",fr:"#8d949b",st:"#2c5f8e",fl:"#7a746a",seat:"berth",bars:[.17,.34,.51,.68],sill:1},emu:{p:1.72,w:1.34,h:.37,r:.06,wl:"#e2e6e1",fr:"#868e95",st:"#3d7d88",s2:"#3d7d88",fl:"#82867f",seat:"bench",bars:[.16,.32,.48],rail:1},metro:{p:2.1,w:1.84,h:.46,r:.17,wl:"#eef1f3",fr:"#23272e",st:"#b5bdc4",fl:"#8f959b",seat:"long",rail:1},coach:{p:1.85,w:1.72,r:.1,wl:"#dcdad5",fr:"#1f2329",st:"#4a3550",s2:"#f1ede3",fl:"#55504c",seat:"chair",cur:"#7a5a6a"},cbus:{p:1.6,w:1.46,r:.08,wl:"#dfe2e3",fr:"#2a2f36",st:"#2f6f8f",s2:"#2f6f8f",fl:"#6b7076",seat:"bench",rail:1},bus:{p:1.5,w:1.34,r:.06,wl:"#d9d4c6",fr:"#5b626a",st:"#8d3d36",s2:"#8d3d36",fl:"#6e675d",seat:"bench",bars:[.2,.38],mul:1},cab:{p:2.5,w:1.42,r:.1,h:.36,wl:"#9aa0a5",fr:"#23272e",st:"#3a3f47",fl:"#4c5056",seat:"",one:1}};function $y(n,t,e,i){let s=Jy[n],r=new He,o=new He,a=new He,l=v(s.wl),c=v(s.fr),h=v(s.st),p=i?i[0]:e-s.h,f=i?i[1]:e+s.h,u=i?f+.34:e+1,d=i?Math.min(p-.75,e-1.1):e-1.28,x=-.3,m=.1,g=s.one?x-s.p/2:-5.2,E=s.one?x+s.p/2:3.1,F=(T,$,Y,B,N,k,b)=>r.box(ut,T,$,Y,B,N,k,b),D=(T,$,Y,B=[1,1,1,1])=>{let N=b=>Q($,B[b]),k=r.c.length;r.quad(T[0],T[1],T[2],T[3],$,Y),[0,1,2,0,2,3].forEach((b,I)=>{let X=N(b);r.c[k+I*3]=X[0],r.c[k+I*3+1]=X[1],r.c[k+I*3+2]=X[2]})},U=T=>{let $=Math.sin(T*127.1+3.7)*43758.5453;return $-Math.floor($)},C=(T,$)=>{let Y=s.r+$,B=[],N=s.w/2+$,k=p-$,b=f+$;for(let[I,X,O]of[[T+N-Y,b-Y,0],[T-N+Y,b-Y,1],[T-N+Y,k+Y,2],[T+N-Y,k+Y,3]])for(let z=0;z<=6;z++){let P=(O+z/6)*Math.PI/2;B.push([I+Math.cos(P)*Y,X+Math.sin(P)*Y])}return B},S=(T,$,Y)=>{let B=$*(t-m),N=$*t,k=C(T,0),b=C(T,.028),I=T-s.p/2,X=T+s.p/2,O=p-.16,z=f+.13,P=k.length,V=[-$,0,0],q=St=>{let st=Math.floor(St/7);return[st===0||st===3?X:I,st<2?z:O]};for(let St=0;St<P;St++){let st=(St+1)%P,Et=b[St],_t=b[st],Pt=q(St),Ft=q(st);D([[B,Et[1],Et[0]],[B,_t[1],_t[0]],[B,Ft[1],Ft[0]],[B,Pt[1],Pt[0]]],l,V,[.97,.97,.84,.84]);let lt=k[St],Ut=k[st],Z=B-$*.012;D([[Z,lt[1],lt[0]],[Z,Ut[1],Ut[0]],[Z,_t[1],_t[0]],[Z,Et[1],Et[0]]],c,V,[1.15,1.15,.95,.95]),D([[Z,Et[1],Et[0]],[Z,_t[1],_t[0]],[B,_t[1],_t[0]],[B,Et[1],Et[0]]],c,V,[.8,.8,.8,.8]);let ct=(lt[1]+Ut[1])/2,Dt=ct<e-.2?1.12:ct>e+.2?.62:.86;D([[Z,lt[1],lt[0]],[Z,Ut[1],Ut[0]],[N,Ut[1],Ut[0]],[N,lt[1],lt[0]]],ri(l,c,.35),V,[Dt*.85,Dt*.85,Dt,Dt])}D([[B,d,I],[B,d,X],[B,O,X],[B,O,I]],Q(l,.9),V,[.5,.5,.9,.9]),D([[B,z,I],[B,z,X],[B-$*.04,u-.18,X],[B-$*.04,u-.18,I]],l,V,[.84,.84,.78,.78]);let mt=B-$*(s.sill?.07:.045);if(r.box(ut,Math.min(mt,B),Math.max(mt,B),O+.06,O+.085,I,X,Q(l,.98)),!!Y){if(s.bars)for(let St of s.bars){let st=p+St;r.box(ut,t-.047,t-.037,st,st+.01,T-s.w/2,T+s.w/2,v("#9aa2a9"))}if(s.mul&&r.box(ut,t-.07,t-.03,p,f,T+s.w*.24,T+s.w*.24+.03,c),s.blind&&(F(t-m-.02,t-m+.03,f-.085,f+.05,T-s.w/2-.02,T+s.w/2+.02,v(s.blind)),F(t-m-.026,t-m+.036,f-.1,f-.085,T-s.w/2-.02,T+s.w/2+.02,Q(v(s.blind),.8))),s.cur){let St=v(s.cur);F(t-m-.075,t-m-.06,f+.07,f+.085,I,X,v("#b9b2a2"));for(let st of[-1,1]){let Pt=T+st*(s.w/2+.03);for(let Ft=0;Ft<9;Ft++){let lt=Pt-st*Ft*.17/9,Ut=Pt-st*(Ft+1)*.17/9,Z=t-m-.04-(Ft%2?.045:0),ct=t-m-.04-(Ft%2?0:.045),Dt=Ft%2?1.02:.74;D([[Z,p-.08,lt],[ct,p-.08,Ut],[ct,f+.08,Ut],[Z,f+.08,lt]],St,[-1,0,0],[Dt*.82,Dt*.82,Dt,Dt])}}}if(!s.bars){let St=t-.03,st=(Et,_t)=>[St,Nt(p,f,_t),T+s.w*(Et-.5)];for(let[Et,_t,Pt]of[[.62,.1,.5],[.75,.035,.36]])o.quad(st(Et,0),st(Et+_t,0),st(Et+_t+.16,1),st(Et+.16,1),[Pt,Pt,Pt],[-1,0,0]);for(let Et=0;Et<70;Et++){let _t=T+(U(Et+T*9)-.5)*s.w,Pt=p+U(Et*3.1+5)*(f-p),Ft=.012+U(Et*7.7)*.05,lt=.0028+U(Et*1.9)*.003,Ut=.5+U(Et*5.3)*.4;for(let Z of[0,f-p])a.quad([St-.004,Pt+Z,_t],[St-.004,Pt+Z,_t+lt],[St-.004,Pt+Z+Ft,_t+lt+Ft*.5],[St-.004,Pt+Z+Ft,_t+Ft*.5],[Ut,Ut,Ut],[-1,0,0])}}}};if(s.one)S(x,1,1),D([[t-m,u,g],[t-m,u,E],[t-1.5,u+.06,E],[t-1.5,u+.06,g]],Q(l,.8),[0,-1,0]);else{for(let B=-2;B<=1;B++){let N=x+B*s.p;if(N-s.p/2<E&&N+s.p/2>g-s.p)for(let k of[1,-1])S(N,k,k>0)}let T=x-2.5*s.p,$=x+1.5*s.p,Y=t-m;D([[-Y,d,T],[Y,d,T],[Y,d,$],[-Y,d,$]],v(s.fl),[0,1,0],[.6,.6,.8,.8]);for(let B of[1,-1])D([[B*(Y-.04),u-.18,T],[B*(Y-.04),u-.18,$],[B*(Y-.36),u,$],[B*(Y-.36),u,T]],l,[0,-1,0],[.8,.8,.9,.9]);D([[-Y+.36,u,T],[Y-.36,u,T],[Y-.36,u,$],[-Y+.36,u,$]],l,[0,-1,0],[.9,.9,.96,.96]);for(let B of[-Y*.42,Y*.42])D([[B-.05,u-.006,T],[B+.05,u-.006,T],[B+.05,u-.006,$],[B-.05,u-.006,$]],[1.25,1.22,1.12],[0,-1,0]);for(let[B,N]of[[T,1],[$,-1]]){D([[-Y,d,B],[Y,d,B],[Y,u,B],[-Y,u,B]],l,[0,0,N],[.6,.6,.86,.86]);let k=B+N*.01;D([[-.36,d,k],[.36,d,k],[.36,d+1.95,k],[-.36,d+1.95,k]],c,[0,0,N],[1.5,1.5,1.9,1.9]),D([[-.2,d+1,k+N*.01],[.2,d+1,k+N*.01],[.2,d+1.75,k+N*.01],[-.2,d+1.75,k+N*.01]],v("#9fb4c4"),[0,0,N])}if(s.seat==="chair"||s.seat==="bench"){let B=s.seat==="bench",N=B?.98:1.17,k=B?1.05:1,b=[[t-m-.5,t-m-.06],[t-m-.98,t-m-.54]],I=v(s.s2),X=b.concat(b.map(([O,z])=>[-z,-O])).filter(([O,z])=>t>1.45||Math.abs(O+z)/2>.3);for(let O=1;O<5;O++){let z=.12-k*O-.06;if(z<T+.3)break;for(let[P,V]of X){F(P,V,d+.38,d+N-.1,z-.09,z,h);for(let mt=0;mt<16;mt++){let St=mt/16,st=(mt+1)/16,Et=(1-Math.sqrt(1-St*St))*.62;F(P+Et*.16,V-Et*.16,d+N-.1+St*.1,d+N-.1+st*.1,z-.085,z-.005,h)}B?F(P+.02,V-.02,d+N+0,d+N+.03,z-.07,z-.04,v("#b7bec4")):(F(P+.05,V-.05,d+N-.24,d+N-.02,z-.095,z+.006,I),F(P+.06,V-.06,d+.66,d+.9,z,z+.022,v("#70757c")),F(P+.18,V-.18,d+.9,d+.925,z,z+.03,c),F(P+.04,V-.04,d+.42,d+.6,z,z+.016,Q(h,.7))),F(P,V,d+.36,d+.46,z-.56,z-.08,Q(h,.9))}}for(let[O,z]of b)F(O,z,d+.36,d+.46,-.1,.5,Q(h,.95));for(let[O,z]of X)F(O,z,d+.4,d+N-.1,.62,.72,h)}if(s.seat==="berth")for(let B of[1,-1])for(let N of[-1.5,1]){let k=B>0?t-m-1.75:-t+m,b=B>0?t-m:-t+m+.62;if(B<0&&N<0)continue;let I=N<0?1:-1,X=(O,z)=>I>0?[N+O,N+z]:[N-z,N-O];F(k,b,d,u-.02,N-.03,N+.03,Q(l,.95)),F(k+.05,b-.02,d+.62,d+1.12,...X(.03,.1),h),F(k+.05,b-.02,d+.36,d+.46,...X(.03,.62),h),F(k+.05,b-.02,d+1.66,d+1.73,...X(.03,.66),h),F(k+.05,b-.02,d+1.64,d+1.66,...X(.03,.68),v("#9aa2a9")),F(k+.06,k+.085,d+1.66,u,...X(.6,.62),v("#9aa2a9"))}if(s.seat==="long")for(let B of[1,-1]){let N=B>0?t-m-.46:-t+m,k=B>0?t-m:-t+m+.46,b=B>0?k-.07:N,I=B>0?k:N+.07;F(N,k,d+.4,d+.45,-1.55,1.4,h),F(b,I,d+.45,p-.2,-1.55,1.4,h);for(let O=-1.1;O<1.4;O+=.46)F(b-(B>0?.004:0),I+(B>0?0:.004),d+.45,p-.2,O-.006,O+.006,Q(h,.6));let X=B*(t-m-.5);F(X-.017,X+.017,d,u,-1.6,-1.566,v("#d3d9de")),F(X-.017,X+.017,d,u,1.45,1.484,v("#d3d9de"))}if(s.rail)for(let B of[1,-1]){let N=B*(t-m-.3),k=u-.3,b=v("#d3d9de"),I=v(n==="metro"?"#e8a23a":"#e9ecee");F(N-.015,N+.015,k,k+.03,T,$,b);for(let X=-4.3;X<2.4;X+=.42){F(N-.01,N+.01,k-.13,k,X-.014,X+.014,v("#4b5057"));for(let O of[-.052,.04])F(N-.008,N+.008,k-.25,k-.13,X+O,X+O+.012,I);F(N-.008,N+.008,k-.26,k-.246,X-.052,X+.052,I),F(N-.008,N+.008,k-.142,k-.13,X-.052,X+.052,I)}}if(s.sill){let B=d+.8,N=-.95,k=v("#b9c0c6");F(t-m-.34,t-m,B,B+.022,-1.12,-.5,v("#b8a98a")),Wn(r,t-m-.1,B+.02,N,.19,.034,.034,v("#8fbcd8")),Wn(r,t-m-.1,B+.21,N,.05,.03,.013,v("#8fbcd8")),Wn(r,t-m-.1,B+.26,N,.022,.016,.016,v("#2c6fb0")),Wn(r,t-m-.14,B+.02,-.68,.085,.026,.034,k)}}for(let T=0;T<r.n.length;T+=3){let $=r.n,Y=$[T+1]>.5?1.1:$[T+1]<-.5?.94:Math.abs($[T+2])>.5?.88:.95;for(let B=0;B<3;B++)r.c[T+B]*=Y}return{b:r,g:o,d:a,H:f-p,y0:p,y1:f}}var r1=[[0,"Chase","Follow from behind"],[1,"Front","What the driver sees"],[8,"Back","What the guard sees, looking back down the line"],[5,"Window","Window seat. Press again for the other side"],[2,"Side","From the side"],[7,"Wheels","Down by the wheels"],[6,"Passing","Stand beside the line and watch it go by"],[3,"Aerial","From the air"],[4,"Orbit","Turn all round it"]],jy={auto:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M9 2v1M3 8h1M4.8 3.8l.7.7M13.2 3.8l-.7.7M8 19h9a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 8 13a3 3 0 0 0 0 6z"/></svg>',clear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 5v3M4.5 9l1.8 1.6M19.5 9l-1.8 1.6M8 21h8"/></svg>',rain:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 7 8a3 3 0 0 0 0 6zM8 18l-1 3M12.5 18l-1 3M17 18l-1 3"/></svg>',fog:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11h10a3 3 0 0 0 .3-6A5.5 5.5 0 0 0 7 6a2.5 2.5 0 0 0 0 5zM4 15h16M6 19h12"/></svg>'},Ky='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',Qy='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',tv='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',ev=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Db(n){let t=n.get(),e=n.q,i=document.createElement("div");i.className="r3",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","3D ride: "+t.name),i.innerHTML=`<style>${Zy}</style><canvas tabindex="0" role="img" aria-label="3D view of the ride. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${ev(t.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-wx></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${r1.map(([y,_,A])=>`<button type="button" data-c="${y}" aria-pressed="${!y}" title="${A}">${_}</button>`).join("")}</div><label class="r3-fl" hidden>Look at <select class="r3-foc" aria-label="Which coach Orbit and Window look at"></select></label></div>
   <div class="r3-h" aria-hidden="true">${e.phone?"Tap":"Click"} again to show the controls</div>
   <div class="r3-l" role="status">${n.road?"Building the road\u2026":"Building the line\u2026"}</div>`,document.body.appendChild(i);let s=y=>i.querySelector(y),r=s("canvas"),o;try{o=new nf({canvas:r,antialias:!e.saver,powerPreference:e.saver?"low-power":"default"})}catch(y){throw i.remove(),y}let a=n.unit?My(n.unit):null,l=n.hsr||null,c=n.road||null,h=n.metro||l?10.4:0,p=c?0:a?a.n*(a.L+ss):n.rake?(n.rake.cars.length+1)*(Hi+ss)+qs:16*(ns+Do),f=c?-.3:-.9-h,u=c?ky:ly,d=a,x=c?45:Math.max(n.metro?62:130,Math.min(n.rake&&n.rake.goods?170:300,p/2+9)),m=x;d&&(d.c=n.unit.c);let g=e.saver?.35:e.phone?.65:1,E=e.saver?720:1200,F=e.saver?360:600,D=E,U=F;c&&(c.K=Ra[c.kind]||Ra.ord,c.truck=!!c.K.truck,c.city=/city/.test(c.kind)),fy(n.livery&&n.livery.vb&&!n.rake&&!n.unit?"vb":l&&l.nose,l&&!l.semi,l&&l.dd),o.outputColorSpace=Ui,o.shadowMap.enabled=!e.saver,o.shadowMap.type=wo;let C=new mc,S=new Fi(50,1,.3,4200);C.fog=new pc("#bcd3e6",220,e.saver?680:1080);let T=new Ac("#dcebff","#8b8468",1.5),$=new _a("#fff2dc",2.6),Y=new Rc("#fff3d6",0,220,.27,1,1);if(C.add(T,$,$.target,Y,Y.target),!e.saver){let y=e.phone?1024:2048;$.castShadow=!0,$.shadow.mapSize.set(y,y*2),$.shadow.bias=-6e-4,$.shadow.normalBias=.06,$.shadow.camera.near=10,$.shadow.camera.far=700}let B=e.saver?null:new _a("#000000",0),N=new Fi(1,1,.01,.02),k=null;if(B){let y=e.phone?1024:2048,_=B.shadow,A=600;B.castShadow=!0,_.mapSize.set(y,y),_.bias=-.0012,_.normalBias=.5,_.autoUpdate=!1,Object.assign(_.camera,{near:10,far:1700,left:-A,right:A,bottom:-A,top:A}),_.camera.updateProjectionMatrix(),C.add(B,B.target),N.position.set(0,9e4,0),N.lookAt(0,1e5,1)}function b(){if(!B)return;let y=$.position.clone().sub($.target.position).normalize(),_=C.children.reduce((R,M)=>R+(M.userData.ch71?M.id:0),0);if(k&&k.n===_&&k.p.distanceTo(tr)<45&&k.d.dot(y)>.99995)return;k={n:_,p:tr.clone(),d:y},B.target.position.copy(tr),B.position.copy(tr).addScaledVector(y,800),B.shadow.needsUpdate=!0;let A=C.children.filter(R=>R.visible&&!R.isLight&&!R.userData.ch71);A.forEach(R=>R.visible=!1),$.shadow.autoUpdate=!1,o.render(C,N),$.shadow.autoUpdate=!0,A.forEach(R=>R.visible=!0)}let I={top:{value:new nn},hor:{value:new nn},sunC:{value:new nn},sd:{value:new qt(0,1,0)},md:{value:new qt(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}},X=new Sn(new Sc(3800,32,20),new ds({uniforms:I,side:Oi,depthWrite:!1,fog:!1,defines:e.saver?{}:{CL:1},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));X.renderOrder=-10,X.frustumCulled=!1,C.add(X);let O=(()=>{let y=df(11),_=[];for(let M=0;M<900;M++){let yt=y()*6.2832,Rt=.06+y()*.94,bt=Math.sqrt(1-Rt*Rt);_.push(Math.cos(yt)*bt*3600,Rt*3600,Math.sin(yt)*bt*3600)}let A=new $n;A.setAttribute("position",new mn(_,3));let R=new pa(A,new So({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));return R.renderOrder=-9,R.frustumCulled=!1,R})();C.add(O);let z=(()=>{let y=new $n,_=180,A=[],R=[];for(let yt=0;yt<=_;yt++){let Rt=yt/_*6.2832;if(A.push(Math.sin(Rt)*1500,-1,Math.cos(Rt)*1500,Math.sin(Rt)*1500,.2+Io(Math.cos(Rt)*5+20,Math.sin(Rt)*5+20),Math.cos(Rt)*1500),yt<_){let bt=yt*2;R.push(bt,bt+1,bt+2,bt+1,bt+3,bt+2)}}y.setAttribute("position",new mn(A,3)),y.setIndex(R);let M=new Sn(y,new hi({color:"#88aaaa",fog:!1,side:Zi,depthWrite:!1}));return M.frustumCulled=!1,M.renderOrder=-8,M})(),P=(()=>{let y=z.geometry.attributes.position.array,_=[],A=[],R=180;for(let Rt=0;Rt<=R;Rt++){let bt=y[Rt*6],G=y[Rt*6+2],K=y[Rt*6+4],j=.6+.07*Fr(Rt*1.3,5);if(_.push(bt*.999,Math.min(K,j),G*.999,bt*.999,Math.max(K,j*0+Math.min(K,j)),G*.999),Rt<R){let at=Rt*2;A.push(at,at+1,at+2,at+1,at+3,at+2)}}let M=new $n;M.setAttribute("position",new mn(_,3)),M.setIndex(A);let yt=new Sn(M,new hi({color:"#ffffff",fog:!1,side:Zi,depthWrite:!1}));return yt.frustumCulled=!1,yt.renderOrder=-7,yt.visible=!1,yt})();C.add(z,P);let V=Dy(),q=By(),mt=new ps({vertexColors:!0}),St=new hi({vertexColors:!0}),st=new ps({map:V}),Et=new ua({color:"#3a4048"}),_t=new Vs({vertexColors:!0,roughness:.42,metalness:.08}),Pt=new hi({vertexColors:!0,transparent:!0,blending:Ir,depthWrite:!1,fog:!1}),Ft=new Vs({vertexColors:!0,roughness:.07,metalness:.35}),lt=new hi({color:"#ffffff"}),Ut=new hi({color:"#4a1a1c"}),Z=new So({map:q,color:"#ffe3a8",size:5,transparent:!0,blending:Ir,depthWrite:!1}),ct=new hi({color:"#ffca7a",transparent:!0,opacity:0,blending:Ir,depthWrite:!1}),Dt=new hi({color:"#ffffff"}),it=new hi({vertexColors:!0,side:Zi}),zt=new hi({color:"#ff3333"}),Gt=new hi({color:"#ff3333"}),Yt=new hi({color:"#b0641c"}),Ht=[];if(V.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),!e.saver){let y=Uy();_t.envMap=Ft.envMap=y,_t.roughness=.34}let Ot=[[-1e9,"nh2"]],Zt=null,$t="",kt="",Ct=1e3,H=[],Wt=0,ie=0,me=[],se=null,Ae=0,_e=[],ge=[],J=[],L=[],Lt=[],fe=[],te=0,ye=/Mumbai|CSMT|Pune|Delhi|Howrah|Kolkata|Chennai|Bengaluru|Bangalore|Hyderabad|Secunderabad|Ahmedabad|Nagpur|Lucknow|Kanpur|Jaipur|Bhopal|Surat|Vadodara|Patna|Varanasi|Prayagraj|Agra|Thane|Dadar|Kalyan|Nashik|Solapur|Madgaon|Guwahati|Indore|Vijayawada|Itarsi|Jhansi|Gwalior|Ludhiana|Amritsar|Chandigarh|Coimbatore|Madurai|Ernakulam|Mangaluru|Bhubaneswar|Junction|Central|Terminus/,Me=(y,_,A)=>!y.ps&&(_===0||_===A-1)?"term":ye.test(y.en)?"giant":y.ps?je(y.s|0,5)<.35?"mid":"small":"mid",ae={small:[],mid:[-4.7],giant:[-4.7,14.8,19.5],term:[-4.7,14.8,19.5]},ce={small:[[-6.6,-1.78,1],[6.48,9.6,0]],mid:[[-12.6,-6.48,1],[6.48,14.2,0]],giant:[[-14.6,-6.48,1],[6.48,13.02,2],[21.28,30,0]],term:[[-16.6,-6.48,1],[6.48,13.02,2],[21.28,30,0]]},Ee=y=>c&&Wi(y)==="bus"&&!(c.city||(ve(y.s)||{}).cty);function ft(){if(se)return;se=[],_e=[];let y=200;try{y=Se}catch{}if(h||H.forEach((_,A)=>{let R=!t.stops||t.stops[A];if(c){R&&Ee(_)&&se.push([_.s-58,_.s-26,_.s+8,_.s+40,-16]);return}let M=Math.max(_.ph,y+20);_.in=M,R&&ae[_.tp].length&&se.push([_.s-M-95,_.s-M-35,_.s+_.ph+35,_.s+_.ph+95,-4.7])}),!c&&!h)for(let _ of H.concat(me))_.tp!=="small"&&_e.push([_.s-(_.in||_.ph)-110,_.s+_.ph+110,_.tp==="mid"?17:33,_.tp==="mid"?15:19])}function ue(y){ft();let _=0;for(let A of se)y>A[0]&&y<A[3]&&(_=Math.min(_,A[4]*hn(A[0],A[1],y)*(1-hn(A[2],A[3],y))));return _}function re(y,_){return/CSMT|Chhatrapati|Victoria/i.test(_.en)?{k:"city",st:"gothic",wall:"#cdb38a",roof:"#5f7f63",pv:"#c9c2b4",cn:"#6b4f3a"}:_.tp==="term"||_.tp==="giant"&&/Central|Howrah|Junction|Jn\b/i.test(_.en)?{k:"city",st:"colonial",wall:"#b4553a",roof:"#6e3b2a",pv:"#c9c2b4",cn:"#7a2e2e"}:y&&y.cty?{k:"city",st:"flat",wall:"#d9dde0",roof:"#46607a",pv:"#bdbdb8",cn:"#2f6f8f"}:Ue(y,"sea")>.2||Ue(y,"lag")>.2?{k:"coast",st:"tile",wall:"#b5553a",roof:"#9a3b26",pv:"#c4b59c",cn:"#8a3a2a",rise:3.8}:Ue(y,"mt")>.25||y&&y.hs>1.6?{k:"hill",st:"hill",wall:"#8b7a66",roof:"#3f6b4a",pv:"#b9b2a6",cn:"#3f6b4a",rise:4.5}:y&&y.ex&&y.ex.some(A=>A[0]==="camel")?{k:"desert",st:"desert",wall:"#d8a866",roof:"#c08a4a",pv:"#d6c3a0",cn:"#b5743a"}:{k:"plain",st:"tile",wall:"#f0e4c8",roof:"#a6492f",pv:"#c9c2b4",cn:"#5b7f9d",rise:3}}let Ne=["chai","vada","fruit","snack","juice","books"];function Te(y){if(c){if(Ee(y))return[12,20,28,36].map((Rt,bt)=>({q:y.s+Rt,x:-29,y:0,k:["vada","chai","snack","fruit"][bt]}));let yt=Wi(y);return yt==="food"||yt==="truck"?[{q:y.s-7,x:-21.5,y:0,k:"chai"},{q:y.s+5,x:-21.5,y:0,k:"vada"}]:[]}let _={small:0,mid:3,giant:5,term:6}[y.tp]||0,A=ce[y.tp][0],R=y.ph||x,M=[];for(let yt=0;yt<_;yt++)M.push({q:y.s<1?y.s+15+(R-25)*(yt+.5)/_:y.s-R*.85+(R*.85+70)*(yt+.5)/_,x:A[0]+1.5,y:.82,k:Ne[((je(y.s|0,yt+70)*6|0)+yt)%6]});return M}function Ce(y,_,A,R,M){let yt=v("#8a5a35"),Rt=v("#c9c9c9"),bt=K=>v(K);if(R==="snack"||R==="books"){let K=bt(R==="books"?"#2e6b3f":"#c0392b");if(y.box(A,-1,1,0,2.3,-1.4,1.4,bt("#efe6d0")),y.box(A,-1.1,1.25,2.3,2.55,-1.55,1.55,K),y.box(A,1,1.3,.9,1,-1.4,1.4,yt),y.box(A,1.02,1.04,2.32,2.52,-1.2,1.2,bt("#f4f2ea")),R==="books")for(let j=-1.2;j<1.1;j+=.22)y.box(A,.85,1,1.1,1.35+je(j*9|0,3)*.15,j,j+.18,bt(sn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#7a2e6a","#e8731f"],M)));else{_.box(A,1.01,1.02,1.2,2.1,-1.2,1.2,[1,.93,.75]);for(let j=-1.1;j<1.1;j+=.3)y.box(A,1.05,1.2,1,1.18,j,j+.2,bt(sn(["#f2c230","#e8731f","#c0392b","#2f6f8f"],M)))}return}let G={chai:"#1f5fa8",vada:"#c0392b",fruit:"#2f7d3a",juice:"#f2c230"}[R]||"#c0392b";y.box(A,-.6,.6,.75,.95,-1,1,yt);for(let K of[-.9,.9])for(let j of[-.5,.5])y.box(A,j-.04,j+.04,0,.75,K-.04,K+.04,Rt);if(y.box(A,-.05,.05,.95,2.3,-.05,.05,Rt),y.box(A,-1.1,1.1,2.3,2.4,-1.3,1.3,bt(G)),y.box(A,-.8,.8,2.4,2.5,-.9,.9,bt(G)),R==="chai"){y.box(A,-.2,.2,.95,1.4,.4,.8,bt("#b8bcc2"));for(let K=-.6;K<.2;K+=.2)y.box(A,.3,.38,.95,1.05,K,K+.08,[.95,.85,.6])}else if(R==="vada"){y.box(A,-.35,.35,.95,1.1,.2,.85,bt("#2a2a2a")),y.box(A,-.25,.25,1.08,1.12,.3,.75,bt("#d9a23a"));for(let K=-.8;K<0;K+=.18)y.box(A,.2,.36,.95,1.03,K,K+.14,bt("#c98a2e"))}else if(R==="fruit")for(let K=-.85;K<.8;K+=.34)for(let j of[-.3,.2])y.box(A,j-.2,j+.2,.95,1.12,K,K+.3,bt(sn(["#e8731f","#f2c230","#c0392b","#5aa02c","#7a2e6a"],M)));else{y.box(A,-.4,.1,.95,1.6,-.3,.4,bt("#3f8a4a")),y.box(A,-.3,0,1.6,1.7,-.2,.3,bt("#d0d0d0"));for(let K=.5;K<.9;K+=.15)y.box(A,.2,.3,.95,1.12,K,K+.1,[.85,.9,.4])}}function Qe(y,_,A,R,M,yt,Rt){let bt=R.tp,G={small:[2.6,4,7],mid:[5.5,6,20],giant:[7,12,46],term:[9,15,64]}[bt],K=bt==="mid"&&yt.k==="city",j=G[0],at=K?11:G[1],gt=K?34:G[2],vt=Oe(A,R.s-(bt==="small"?6:18),M-j-2.2,-.9),Bt=v(yt.wall),le=v(yt.roof),ee=yt.st;y.box(vt,-j,j,0,at,-gt,gt,Bt);let Re=(de,De,ln)=>{for(let xn=-gt+2;xn<gt-2;xn+=ln)for(let Un=de;Un<at-De;Un+=3.6)Ji(_,vt,j+.04,1,Un,Un+1.9,xn,xn+Math.min(1.7,ln-1),Rt()<.8?1:.3)};if(ee==="flat"){y.box(vt,-j-.6,j+1.4,at,at+.5,-gt-.6,gt+.6,le);for(let de=1.2;de<at-1;de+=3.6)Ji(_,vt,j+.04,1,de,de+2.6,-gt+1,gt-1,Rt()<.8?1:.4);y.box(vt,j,j+3.2,3.4,3.7,-8,8,le)}else if(ee==="gothic"){y.gable(vt,-j-.6,j+.6,at,4,-gt-1,gt+1,le,Bt),Re(1.2,1.5,4),y.box(vt,-5,5,at,at+9,-5,5,Bt),y.box(vt,-3.6,3.6,at+9,at+12,-3.6,3.6,le),y.box(vt,-2.2,2.2,at+12,at+14.5,-2.2,2.2,le),y.box(vt,-.3,.3,at+14.5,at+17.5,-.3,.3,v("#c9a227"));for(let de of[-gt+2,gt-2,-gt*.5,gt*.5])y.box(vt,-1.3,1.3,at,at+6,de-1.3,de+1.3,Bt),y.box(vt,-.7,.7,at+6,at+9.5,de-.7,de+.7,le);y.box(vt,j,j+3,3.6,4,-7,7,Bt);for(let de of[-6.5,-2,2,6.5])y.box(vt,j+2.6,j+3,0,3.6,de-.3,de+.3,Bt)}else if(ee==="colonial"){y.gable(vt,-j-.6,j+.6,at,3.4,-gt-1,gt+1,le,Bt),Re(1.2,1.5,4),y.box(vt,-3.2,3.2,at,at+10,-3.2,3.2,Bt),y.gable(vt,-3.6,3.6,at+10,2.6,-3.6,3.6,le,Bt),_.box(vt,3.22,3.26,at+5,at+7.6,-1.3,1.3,[1,.97,.85]),y.box(vt,j,j+3,3.6,4,-9,9,le);for(let de of[-8.5,-3,3,8.5])y.box(vt,j+2.6,j+3,0,3.6,de-.3,de+.3,v("#efe6d0"))}else if(ee==="desert"){y.box(vt,-j-.3,j+.3,at,at+.5,-gt-.3,gt+.3,le),Re(1.2,1.5,4);for(let de of[-gt*.6,0,gt*.6]){for(let[De,ln]of[[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]])y.box(vt,De-.15,De+.15,at+.5,at+2.4,de+ln-.15,de+ln+.15,Bt);y.box(vt,-1.6,1.6,at+2.4,at+2.7,de-1.6,de+1.6,Bt),y.box(vt,-1.1,1.1,at+2.7,at+3.5,de-1.1,de+1.1,le),y.box(vt,-.5,.5,at+3.5,at+4,de-.5,de+.5,le)}}else if(ee==="hill"){y.box(vt,-j-.05,j+.05,0,1.4,-gt-.05,gt+.05,v("#7d7468")),y.gable(vt,-j-.9,j+.9,at,yt.rise,-gt-1.2,gt+1.2,le,Bt),Re(1.6,1.2,3.2);for(let de=-gt;de<=gt;de+=2)y.box(vt,j+.02,j+.12,1.4,at,de-.06,de+.06,v("#5a4636"))}else y.gable(vt,-j-.9,j+.9,at,yt.rise||3,-gt-1,gt+1,le,Bt),Re(1.2,1.5,4),bt!=="small"&&y.box(vt,j,j+1.1,at*.45,at*.45+.3,-gt,gt,v(yt.cn))}function yn(){if(kt=t.key,Tf=-1,pi={i:-1,ti:-1e3,T:0},Ct=1e3*Math.min(1,(l?320:c?95:150)/(t.tot/Math.max(.01,t.Lh||1))),H=t.st.map(A=>({s:A[2]*Ct,en:A[0],mr:A[1],tag:A[3]})),!c){let A=1e9;for(let R=1;R<H.length;R++)A=Math.min(A,Math.abs(H[R].s-H[R-1].s));x=Math.min(m,Math.max(n.metro?62:130,A*.4))}if(Ae=!!t.rv&&!c,se=null,H.forEach((A,R)=>{A.tp=Me(A,R,H.length),A.ph=x}),me=[],!c&&!h){let A=-1e9;for(let R of t.pass||[]){let M={s:R[2]*Ct,en:R[0],mr:R[1],ps:1};M.s-A<420||H.some(yt=>Math.abs(yt.s-M.s)<x*2+300)||(M.tp=Me(M,-1,0),M.ph=Math.min(x,M.tp==="small"?60:M.tp==="mid"?100:x),me.push(M),A=M.s)}}c&&(Ot=(t.rb&&t.rb.length?t.rb:[[0,"nh2"]]).map(A=>[A[0]*Ct,Lo[A[1]]?A[1]:"nh2"]),Ot[0][0]=-1e9,Uo=NaN),ge=t.rg.map(A=>[A[0]*Ct,Js[o1[A[1]]||A[1]]||Js.plains]);let y=A=>H.reduce((R,M)=>Math.abs(M.s-A)<Math.abs(R-A)?M.s:R,-1e9),_=A=>{let R=y((A[0]+A[1])/2);return R<A[0]+(A[1]-A[0])/2?A[0]=Math.max(A[0],R+x+(c?75:190)):A[1]=Math.min(A[1],R-x-(c?75:190)),A};if(c){let A=(t.rx||[]).map(R=>{let M=/tunnel|uwt/.test(R[2]),yt=(R[0]+R[1])/2*Ct,Rt=tn((R[1]-R[0])*Ct,M?170:R[2]==="bridge"?60:130,M||R[2]==="elev"?9e3:700);return[M,R,_([yt-Rt/2,yt+Rt/2])]}).filter(R=>R[2][1]-R[2][0]>50);L=A.filter(R=>R[0]).map(([,R,M])=>[M[0],M[1],(R[3]||"").split(" \xB7 ")[0],R[1]-R[0]]),J=A.filter(R=>!R[0]).map(([,R,M])=>{let yt=R[2]==="bridge"||/river|creek|sea|setu|lake/i.test(R[3]||"");return[M[0],M[1],yt?11:8,yt?"c":"f",R[3]||"",yt?50:110]}).sort((R,M)=>R[0]-M[0]),J=J.filter((R,M)=>!L.some(yt=>yt[1]>R[0]-R[5]-40&&yt[0]<R[1]+R[5]+40)&&!(M&&J[M-1][1]+J[M-1][5]+R[5]+10>R[0])),Lt=[]}else L=(t.tn||[]).map(A=>{let R=(A[0]+A[1])/2*Ct,M=Math.max(170,(A[1]-A[0])*Ct);return _([R-M/2,R+M/2,A[2],A[1]-A[0]])}).filter(A=>A[1]-A[0]>120),J=(t.br||[]).filter(A=>!h||A[2]).map(A=>{let R=A[3]||"",M=R&&R!=="Chenab Bridge",yt=A[2]?R?M?"v":"a":"r":"m",Rt=yt==="m"?tn(A[1]*2e3,24,60):M?A[1]*2e3:tn(A[1]*1e3,160,900);return _([A[0]*Ct-Rt/2,A[0]*Ct+Rt/2,{m:5,r:15,v:R==="Panval viaduct"?60:38,a:130}[yt],yt,R,yt==="m"?14:yt==="r"?70:yt==="v"?90:220])}).filter(A=>A[1]-A[0]>20&&!L.some(R=>R[1]>A[0]-A[5]-30&&R[0]<A[1]+A[5]+30)).sort((A,R)=>A[0]-R[0]),Lt=(t.gt||[]).map(A=>A*Ct).filter(A=>Math.abs(y(A)-A)>x+120&&!L.some(R=>A>R[0]-90&&A<R[1]+90)&&!J.some(R=>A>R[0]-R[5]-30&&A<R[1]+R[5]+30));t.rg.forEach((A,R)=>{let M=A[0]*Ct,yt=(R+1<t.rg.length?t.rg[R+1][0]:t.tot)*Ct;if(!(yt-M<500)){if(A[1]==="subsea"){let Rt=_([M+150,yt-150,"Undersea tunnel",(yt-M)/Ct]);Rt[1]-Rt[0]>200&&L.push(Rt)}else if(A[1]==="ocean"){let Rt=_([M+120,yt-120,15,"o","Sea bridge",90]);Rt[1]-Rt[0]>200&&(J=J.filter(bt=>bt[1]<Rt[0]-160||bt[0]>Rt[1]+160),J.push(Rt),Lt=Lt.filter(bt=>bt<Rt[0]-150||bt>Rt[1]+150))}}}),L=L.filter(A=>!J.some(R=>R[3]==="o"&&A[1]>R[0]-140&&A[0]<R[1]+140)),fe=[],pn=null,t.st.forEach((A,R)=>{A[0]==="Agra"&&fe.push([A[2]*Ct+700,-330,"taj"],[A[2]*Ct-900,-330,"taj"])}),te=je(t.st.length,Math.round(t.tot*10))*1e6|0;{let A=t.st[t.st.length-1];lt.map&&lt.map.dispose(),lt.map=Fy(A[0],A[1]),lt.needsUpdate=!0}s("[data-tk]").innerHTML=t.st.slice(1,-1).map(A=>`<u style="left:${(A[2]/t.tot*100).toFixed(2)}%"></u>`).join(""),$t=t.st[0][0]+" \u2192 "+t.st[t.st.length-1][0],s("[data-rt]").textContent=$t}let ve=y=>{let _=0;for(;_<ge.length-1&&ge[_+1][0]<=y;)_++;let A=ge[_][1],R=ge[_+1],M=ge[_-1],yt=280;return R&&R[0]-y<yt?[A,R[1],.5*(1-(R[0]-y)/yt)]:M&&y-ge[_][0]<yt?[A,M[1],.5*(1-(y-ge[_][0])/yt)]:[A,A,0]},Ue=(y,_)=>Nt(y[0][_],y[1][_],y[2]),pn=null,ke=[],En=[],jn=[],Rs=y=>{let _=Math.floor(y/100);if(_!==pn){pn=_;let A=_*100-240,R=A+580;ke=L.filter(M=>M[1]>A&&M[0]<R),En=J.filter(M=>M[1]+M[5]>A&&M[0]-M[5]<R),jn=Lt.filter(M=>M>A&&M<R)}},oi=y=>{Rs(y);let _=0;for(let A of En)_=Math.max(_,hn(A[0]-A[5],A[0]+A[5]*.12,y)*(1-hn(A[1]-A[5]*.12,A[1]+A[5],y)));return _},Ei=(y,_=0)=>{for(let A of L)if(y>A[0]-_&&y<A[1]+_)return A;return null},xf=(y,_)=>{let A=1-Math.abs(2*Fr(y,_)-1),R=1-Math.abs(2*Fr(y*2.1+9,_*2.1+4)-1);return Math.pow(A*.68+R*.32,1.6)};function vn(y,_,A){let R=_;Ae&&(_=4.7-_),A=A||ve(y),Rs(y);let M=Math.abs(_),yt=Ue(A,"r"),Rt=Ue(A,"l"),bt=Ue(A,"sea"),G=Ue(A,"mt"),K=Ue(A,"tc"),j=Ue(A,"lag"),at=f,gt=0,vt=null;c&&(vt=An(y),gt=1-hn(60,130,Yc(y)[0]));let Bt=c?vt.XR+2+6*gt:13,le=c?Nt(14,40,gt)-Math.min(0,vt.XL+6):31;if(_>Bt?at+=hn(Bt,(yt>40?190:130)+Bt-13,_)*yt*(.25+1.1*Io(y/210,_/170+3)):_<-le&&(at+=hn(le,Rt<0?170:150,M)*Rt*(.25+1.1*Io(y/230+40,_/180))),M>330&&(at+=hn(330,820,M)*Ue(A,"far")*Io(y/420+9,_/400)*(_>0?1-bt:1)),G&&M>95&&(at+=hn(95,560,M)*G*xf(y/560+(_<0?31:0),_/430+(_<0?17:0))*(_>0?1-bt:1)),K&&at>12){let de=at/42,De=Math.floor(de);at=Nt(at,(De+hn(.45,.95,de-De))*42,K)}if(bt&&_>32){let de=c?_-Math.max(0,vt.XR-22):_;at=Nt(at,-6-h,hn(34,60+14*Fr(y/70,5),de)*bt)}if(j&&_<-36&&(at=Nt(at,-4.5-h,hn(38,52+10*Fr(y/60,8),M)*(1-hn(150,175+30*Fr(y/90,3),M))*j)),!(bt>.3&&_>30))for(let de of jn){let De=(1-hn(7,34,Math.abs(y-de)))*(1-hn(70,170,M));De&&(at=Nt(at,-.9-h,De))}if(En.length){let de=oi(y);if(de){let De=15,ln=0;for(let xn of En)y>xn[0]-xn[5]&&y<xn[1]+xn[5]&&(De=xn[2],ln=xn[3]==="o");at=Nt(at,-De+(M>300&&!ln?6:0)+(De>20?M*.12*(.4+Io(y/90,_/90)):0),de)}}for(let de of ke){let De=Math.max(de[0]-y,y-de[1]);if(De>130)continue;let ln=1-.55*hn(60,330,M),xn=De<=0?17+Math.min(70,-De*.3)*(.45+Io(y/90,_/90)):17,Un=De<=0?1:1-hn(0,130,De),Fn=Nt(at,Math.max(at,xn*ln),Un);if(c){let kn=vt.XL-2.5,On=vt.XR+2.5;at=De<=0?Fn:_<kn?Nt(at,Fn,tn((kn-_)/7)):_>On?Nt(at,Fn,tn((_-On)/7)):at}else at=De<=0?Fn:_<-6.4?Nt(at,Fn,tn((-6.4-_)/7.6)):_>11.2?Nt(at,Fn,tn((_-11.2)/6.8)):at}let ee=Ue(A,"vl");ee&&_<-42&&(at=Nt(at,-150+60*Io(y/160,_/120),ee*hn(42,190,-_)*(1-hn(480,820,-_))));let Re=Ue(A,"est");if(Re&&_>-330&&(at=Nt(at,Math.min(at,-6-h),Re*(h?1:hn(13,24,Math.abs(_-2)))*(1-hn(250,330,-_)))),!c&&!h){ft();for(let de of _e)if(y>de[0]&&y<de[1]){let De=hn(de[0],de[0]+40,y)*(1-hn(de[1]-40,de[1],y))*(1-hn(de[2],de[2]+16,R))*(1-hn(de[3],de[3]+16,-R));De&&(at=Nt(at,Math.min(at,f),De))}}return at}let xs=new Map,Cs=null;function oe(y,_,A,R){let M=Ia(_),yt=Math.hypot(1,M);return[Po(_)-y.cx+A/yt,R,-(_-y.s0)+A*M/yt]}function Oe(y,_,A,R,M=0){let yt=oe(y,_,A,R),Rt=Math.atan2(Ia(_),1)+M;return{c:y,x:yt[0],y:yt[1],z:yt[2],rx:Math.cos(Rt),rz:Math.sin(Rt)}}function Ge(y,_,A,R,M,yt,Rt,bt=15){let G=Math.max(1,Math.ceil((R-A)/bt));for(let K=0;K<G;K++){let j=Nt(A,R,K/G),at=Nt(A,R,(K+1)/G);y.quad(oe(_,at,...M),oe(_,at,...yt),oe(_,j,...yt),oe(_,j,...M),Rt)}}let No=v("#8d959e"),Na=y=>{let _=y.n*y.w-y.w/2,A=_+y.m;return[-y.w/2,_,A,A+y.n*y.w,y.l,y.w]},Uo=NaN,Or=null;function An(y){if(y===Uo)return Or;let _=0;for(;_<Ot.length-1&&Ot[_+1][0]<=y;)_++;let A=Lo[Ot[_][1]],R=Ot[_+1],M=Ot[_-1],yt=A,Rt=0;R&&R[0]-y<40?(yt=Lo[R[1]],Rt=.5*(1-(R[0]-y)/40)):M&&y-Ot[_][0]<40&&(yt=Lo[M[1]],Rt=.5*(1-(y-Ot[_][0])/40));let bt=Na(A),G=Rt?Na(yt):bt,K=bt.map((j,at)=>Nt(j,G[at],Rt));return Uo=y,Or={L:K[0],OR:K[1],OL:K[2],OE:K[3],sh:K[4],w:K[5],A,ty:Ot[_][1],XL:K[0]-K[4],XR:K[3]+K[4],t:Rt}}let Yc=y=>{let _=1e9,A=null;for(let R of H){let M=Math.abs(R.s-y);M<_&&(_=M,A=R)}return[_,A]},Wi=y=>/toll/i.test(y.en)||!c.city&&/check ?naka/i.test(y.en)?"toll":c.truck?"truck":y.tag||/mall|dhaba|food/i.test(y.en)?"food":"bus";function _f(y,_,A,R,M,yt,Rt,bt,G,K,j,at,gt){let vt=!e.saver,Bt=(ht,w,tt,nt,dt,It=_,Tt=A,pt=R,xt=15)=>{let At=Math.max(1,Math.ceil((Tt-It)/xt)),rt=(Jt,ot)=>typeof Jt=="function"?Jt(ot):Jt;for(let Jt=0;Jt<At;Jt++){let ot=Nt(It,Tt,Jt/At),he=Nt(It,Tt,(Jt+1)/At),Kt=An(ot),Mt=An(he),wt=oe(y,he,rt(w,Mt),rt(nt,Mt)),Qt=oe(y,he,rt(ht,Mt),rt(tt,Mt)),pe=oe(y,ot,rt(ht,Kt),rt(tt,Kt)),we=oe(y,ot,rt(w,Kt),rt(nt,Kt));pt.quad(wt,Qt,pe,we,typeof dt=="function"?dt(An((ot+he)/2),(ot+he)/2):dt)}},le=(ht,w,tt,nt,dt,It,Tt)=>Bt(ht,w,tt,tt,nt,dt,It,Tt),ee=(ht,w,tt,nt,dt,It,Tt,pt,xt,At=R)=>At.box(Oe(y,ht,w,0),tt,nt,dt,It,Tt,pt,xt),Re=(ht,w,tt,nt,dt,It,Tt)=>{at(ht);let pt=at(new ps({map:ht,emissive:"#ffffff",emissiveMap:ht,emissiveIntensity:0})),xt=new Sn(at(new us(w,tt)),pt),At=Oe(y,nt,dt,0);return Ht.push(pt),xt.rotation.y=Tt-Math.atan2(At.rz,At.rx),xt.position.set(At.x,It,At.z),y.g.add(xt),xt},de=(ht,w,tt,nt=8)=>{let dt=Oe(y,ht,w,0),It=v("#8a929b");R.box(dt,-.08,.08,0,nt,-.08,.08,It),R.box(dt,tt>0?0:-2.2,tt>0?2.2:0,nt-.1,nt+.02,-.05,.05,It),M.box(dt,tt>0?1.4:-2.3,tt>0?2.3:-1.4,nt-.2,nt-.1,-.16,.16,[1,.9,.68]),Rt.push(...oe(y,ht,w+tt*1.85,nt-.3))},De=(ht,w,tt=0)=>{for(let nt=Math.ceil((_-tt)/ht)*ht+tt;nt<A;nt+=ht)w(nt,An(nt))},ln=(ht,w=0)=>Ei(ht,w),xn=ht=>oi(ht)>.02,Un=ht=>bt.find(w=>Math.abs(w.s-ht)<x+12),Fn=v("#e9e6dc"),kn=v("#eeb82e"),On=v("#c4c0b8"),Ns=v("#22252a"),ci=v("#9aa2ab"),Us=v("#6f8f46");le(ht=>ht.XL,ht=>ht.L,-.025,ht=>v(ht.A.sh)),le(ht=>ht.OE,ht=>ht.XR,-.025,ht=>v(ht.A.sh));let _o=(ht,w)=>Q(v(ht.A.c),.95+je(Math.round(w),3)*.1);le(ht=>ht.L,ht=>ht.OR,0,_o),le(ht=>ht.OL,ht=>ht.OE,0,_o),Bt(ht=>ht.XL-1.5,ht=>ht.XL,-.4,-.025,ht=>Q(v(ht.A.sh),.85)),Bt(ht=>ht.XR,ht=>ht.XR+1.5,-.025,-.4,ht=>Q(v(ht.A.sh),.85));for(let ht=0;ht<Qn;ht++){let w=_+ht*15,tt=w+15,nt=An(w+7.5),dt=nt.A,It=.03;if(!dt.ln)continue;let Tt=(pt,xt,At)=>le(rt=>pt(rt)-xt/2,rt=>pt(rt)+xt/2,It,At,w,tt);dt.ln>1&&(Tt(pt=>pt.L+.14,.12,Fn),Tt(pt=>pt.OE-.14,.12,Fn)),dt.m&&(Tt(pt=>pt.OR-.14,.12,kn),Tt(pt=>pt.OL+.14,.12,kn)),dt.ln===3&&(Tt(pt=>pt.OR-.1,.1,kn),Tt(pt=>pt.OR+.1,.1,kn))}De(9,(ht,w)=>{if(!w.A.ln||w.t>.3)return;let tt=nt=>R.up(oe(y,ht,nt-.07,.03),oe(y,ht,nt+.07,.03),oe(y,ht+3,nt+.07,.03),oe(y,ht+3,nt-.07,.03),Fn);!w.A.m&&w.A.ln!==3&&tt(w.OR);for(let nt=1;nt<w.A.n;nt++)tt(w.L+nt*w.w),tt(w.OL+nt*w.w)});for(let ht=0;ht<Qn;ht++){let w=_+ht*15,tt=w+15,nt=An(w+7.5),dt=nt.A;if(nt.OL-nt.OR<.7)continue;let It=(xt,At,rt,Jt)=>le(xt,At,rt,Jt,w,tt),Tt=xt=>xt.OR,pt=xt=>xt.OL;if(dt.rail){if(It(Tt,pt,.02,Q(v(dt.sh),.95)),dt===Lo.nh8){let xt=At=>(At.OR+At.OL)/2;Bt(At=>xt(At)-.3,At=>xt(At)-.12,0,.9,On,w,tt),Bt(At=>xt(At)+.12,At=>xt(At)+.3,.9,0,On,w,tt),It(At=>xt(At)-.12,At=>xt(At)+.12,.9,Q(On,1.05))}}else Bt(Tt,Tt,0,.24,On,w,tt),Bt(pt,pt,.24,0,On,w,tt),It(Tt,At=>At.OR+.25,.24,On),It(At=>At.OL-.25,pt,.24,On),It(At=>At.OR+.25,At=>At.OL-.25,.24,dt.m>2?Us:Q(On,.9))}bt.some(ht=>Wi(ht)==="toll")||De(5,(ht,w)=>{let tt=w.OL-w.OR,nt=(w.OR+w.OL)/2;if(!(tt<.7||ln(ht,4)||xn(ht)&&tt>2)){if(tt>2&&!w.A.rail){if(G()<.9){let dt=oe(y,ht+G()*2,nt+(G()-.5)*.8,.75);zn(R,...dt,.8+G()*.4,.6+G()*.35,Q(v(sn(K.lf,G)),.95+G()*.2),G),G()<.5&&zn(R,dt[0]+.3,dt[1]+.45,dt[2],.38,.25,v(sn(["#d9487d","#e8e4da","#e07a3a"],G)),G)}}else if(tt<2){for(let dt=0;dt<4;dt++){let It=Oe(y,ht+dt*1.25,nt,.24);R.box(It,-.03,.03,0,.95,-.03,.03,v("#2f7a4a"))}Bt(dt=>(dt.OR+dt.OL)/2-.02,dt=>(dt.OR+dt.OL)/2-.02,1,1.08,v("#2f7a4a"),ht,ht+5),Bt(dt=>(dt.OR+dt.OL)/2+.02,dt=>(dt.OR+dt.OL)/2+.02,1.08,1,v("#2f7a4a"),ht,ht+5)}}});let si=(ht,w,tt,nt)=>{Bt(dt=>ht(dt)+(w>0?.05:-.05),dt=>ht(dt)+(w>0?.05:-.05),...w>0?[.78,.48]:[.48,.78],ci,tt,nt),Bt(dt=>ht(dt)-(w>0?.03:-.03),dt=>ht(dt)-(w>0?.03:-.03),...w>0?[.48,.78]:[.78,.48],Q(ci,.75),tt,nt)};for(let ht=0;ht<Qn;ht++){let w=_+ht*15,tt=w+15,nt=w+7.5,dt=An(nt);if(!dt.A.rail||ln(nt,12)||xn(nt))continue;let It=[];Un(nt)||It.push([Tt=>Tt.XL-.3,1],[Tt=>Tt.XR+.3,-1]),dt.ty==="acx"&&It.push([Tt=>Tt.OR+.6,-1],[Tt=>Tt.OL-.6,1]);for(let[Tt,pt]of It){si(Tt,pt,w,tt);for(let xt=0;xt<(vt?4:2);xt++)ee(w+2+xt*3.75,Tt(dt),-.05,.05,-.3,.8,-.05,.05,Q(ci,.7))}}for(let ht=0;ht<Qn;ht++){let w=_+ht*15,tt=w+15,nt=w+7.5,dt=An(nt);if(!(ln(nt,10)||xn(nt))){if(dt.ty==="city"){let It=v("#b4aca0");Un(nt)||le(Tt=>Tt.XL-13.5,Tt=>Tt.XL-3,-.06,Q(v("#9d968a"),1),w,tt);for(let Tt of[1,0]){if(Tt&&Un(nt))continue;let pt=Tt?At=>At.XL-3:At=>At.XR,xt=Tt?At=>At.XL:At=>At.XR+3;le(pt,xt,.17,It,w,tt),Bt(Tt?xt:pt,Tt?xt:pt,...Tt?[.17,-.02]:[-.02,.17],On,w,tt),Bt(Tt?pt:xt,Tt?pt:xt,...Tt?[-.4,.17]:[.17,-.4],On,w,tt);for(let At=0;At<(vt?8:0);At++){let rt=w+At*1.875,Jt=Tt?ot=>ot.XL+.005:ot=>ot.XR-.005;Bt(Jt,Jt,...Tt?[.17,-.02]:[-.02,.17],At%2?Ns:kn,rt,rt+1.875),le(Tt?ot=>ot.XL-.28:ot=>ot.XR,Tt?ot=>ot.XL:ot=>ot.XR+.28,.18,At%2?Ns:kn,rt,rt+1.875)}}}else if(dt.ty==="ghat"&&!Un(nt))for(let It=0;It<6;It++)for(let Tt of Ue(j,"l")<0?[dt.XL-.35]:[dt.XL-.35,dt.XR+.35])ee(w+1.25+It*2.5,Tt,-.2,.2,-.5,.72,-.85,.85,It&1?Fn:Ns)}}for(let ht=Math.floor(_/uf);ht*uf<A;ht++){let w=s1(ht);if(!w||w.s<_||w.s>=A)continue;let tt=An(w.s);if(tt.ty!=="city"||ln(w.s,10)||xn(w.s)||w.l&&H.some(Tt=>Math.abs(Tt.s-w.s)<x+16)||H.some(Tt=>Wi(Tt)==="toll"&&Math.abs(Tt.s-w.s)<70))continue;let nt=Oe(y,w.s,w.l?tt.XL-2.45:tt.XR+2.45,.17),dt=v(["#c0392b","#1f7a4d","#1f5fa8","#d98a1f"][ht&3]),It=v("#f4efe2");R.box(nt,-.42,.42,.45,.95,-.95,.95,dt),R.box(nt,-.48,.48,.95,1,-1.02,1.02,v("#c9cdd2"));for(let Tt of[-.65,.65])R.box(nt,-.5,.5,0,.5,Tt-.05,Tt+.05,v("#22252a"));for(let Tt of[-.95,.95])R.box(nt,-.03,.03,1,2.15,Tt-.03,Tt+.03,ci);for(let Tt=0;Tt<4;Tt++)R.box(nt,-.75,.75,2.15,2.22,-1.15+Tt*.575,-.575+Tt*.575,Tt&1?It:dt);for(let[Tt,pt,xt]of[[-.6,.28,"#b9bec4"],[0,.16,"#e0a63a"],[.55,.22,"#8a5a35"]])R.box(nt,-.2,.2,1,1+pt,Tt-.2,Tt+.2,v(xt));vt&&(M.box(nt,-.06,.06,2.02,2.12,-.06,.06,[1,.93,.75]),Rt.push(...oe(y,w.s,w.l?tt.XL-2.45:tt.XR+2.45,2.2)))}for(let ht of["city","nh6","nh8"])De(Lo[ht].lamp,(w,tt)=>{if(tt.ty!==ht||ln(w,4)||tt.OL-tt.OR<.7||bt.some(dt=>Wi(dt)==="toll"&&Math.abs(dt.s-w)<30))return;let nt=(tt.OR+tt.OL)/2;de(w,nt,-1,ht==="city"?8:10),de(w,nt,1,ht==="city"?8:10)});De(45,(ht,w)=>{if(!w.A.pole||ln(ht,20)||xn(ht)||ln(ht+45,20))return;let tt=w.XR+4.2,nt=vn(ht,tt),dt=v("#9c968a"),It=An(ht+45),Tt=It.XR+4.2,pt=vn(ht+45,Tt);if(ee(ht,tt,-.11,.11,nt-.5,nt+8,-.11,.11,dt),ee(ht,tt,-.9,.9,nt+7.4,nt+7.52,-.05,.05,dt),!xn(ht+45)&&It.A.pole)for(let xt of[-.8,0,.8])for(let At=0;At<4;At++){let rt=Jt=>oe(y,ht+45*Jt,Nt(tt,Tt,Jt)+xt,Nt(nt,pt,Jt)+7.6-2.4*Jt*(1-Jt));yt.push(...rt(At/4),...rt((At+1)/4))}}),K.tr>6&&De(17,(ht,w)=>{if(!/state|nh2|pukka|single/.test(w.ty)||ln(ht,12)||xn(ht)||Un(ht)||G()<.35)return;let tt=w.XR+2+G()*1.2,nt=oe(y,ht+G()*5,tt,vn(ht,tt)-.1);if(Q0(R,...nt,K,G()<K.palm*.4,G,!1),!K.pine)for(let[dt,It]of[[0,"#f2efe6"],[.5,"#b8322c"],[.9,"#f2efe6"]])R.box({...ut,x:nt[0],y:nt[1],z:nt[2]},-.27,.27,dt+.1,dt+.5,-.27,.27,v(It))});let Ri=ht=>H.find(w=>w.s>ht+60)||H[H.length-1];De(Ct*(Ct>400?1:Math.ceil(700/Ct)),(ht,w)=>{if(ht<Ct*.5||ln(ht,6)||xn(ht)||Un(ht))return;let tt=Ri(ht),nt=w.XL-(w.ty==="city"?3.4:1.1),dt=/nh|acx/.test(w.ty)?"#f2c230":w.ty==="pukka"||w.ty==="single"?"#ff8a1a":"#2e9d4a";ee(ht,nt,-.32,.32,-.5,.92,-.14,.14,Fn),ee(ht,nt,-.33,.33,.62,.93,-.145,.145,v(dt)),Re(Yy(tt.en,Math.max(1,Math.round((tt.s-ht)/Ct)),dt),.64,.86,ht-.16,nt,.47,0)}),De(3600,(ht,w)=>{if(ln(ht,60)||ln(ht+120,60)||xn(ht)||Un(ht))return;let tt=H.indexOf(Ri(ht)),nt=H.slice(tt,tt+2).map(dt=>dt.en+"   "+Math.max(1,Math.round((dt.s-ht)/Ct)));if(w.A.n>1){let dt=v("#5c7a68"),It=w.XL-.9,Tt=(w.OR+w.OL)/2,pt=6.1;for(let Jt of[It,Tt])ee(ht,Jt,-.16,.16,-.5,pt+2.3,-.16,.16,dt);for(let Jt of[pt+.2,pt+1.9])Bt(()=>It,()=>Tt,Jt,Jt,dt,ht-.1,ht+.1);let xt=Oe(y,ht,0,0);for(let Jt of[pt,pt+1.9])R.box(xt,It,Tt,Jt,Jt+.16,-.12,.12,dt);let At=(It+Tt)/2,rt=Math.min(7,(Tt-It)*.75);R.box(xt,At-rt/2-.05,At+rt/2+.05,pt-.1,pt+2.35,-.1,.14,dt),Re(Ca(nt,"#0b6b3a",768,256),rt,2.4,ht-.16,At,pt+1.12,0)}else{let dt=w.XL-2;for(let It of[-1.1,1.1])ee(ht,dt+It,-.05,.05,-.5,3.3,-.05,.05,ci);ee(ht,dt,-1.45,1.45,1.95,3.3,.02,.06,ci),Re(Ca(nt,"#0b6b3a",512,224),2.8,1.26,ht,dt,2.63,0)}},2100);for(let ht of J){let w=ht[5],tt=Math.max(ht[0]-w,_),nt=Math.min(ht[1]+w,A);if(nt<=tt)continue;let dt=xt=>xt.XL-.1,It=xt=>xt.XR+.1,Tt=ht[3]==="f",pt=(xt,At)=>{Bt(xt,xt,...At>0?[.95,-.03]:[-.03,.95],On,tt,nt);let rt=Jt=>xt(Jt)-At*.28;Bt(rt,rt,...At>0?[-1.5,.95]:[.95,-1.5],Q(On,.93),tt,nt),le(At>0?rt:xt,At>0?xt:rt,.95,Q(On,1.06),tt,nt)};pt(dt,1),pt(It,-1),Bt(xt=>It(xt)+.28,xt=>dt(xt)-.28,-1.5,-1.5,Q(On,.6),tt,nt);for(let xt=Math.ceil(tt/6)*6;xt<nt;xt+=6){let At=An(xt),rt=Math.min(vn(xt,At.XL-1),vn(xt,At.XR+1));if(rt>-3.4){let Jt=ot=>ot;for(let[ot,he]of[[At.XL-.38,-1],[At.XR+.38,1]]){let Kt=An(Math.min(nt,xt+6)),Mt=he<0?Kt.XL-.38:Kt.XR+.38;Bt(()=>Jt(ot),()=>Jt(ot),...he<0?[-4,-1.4]:[-1.4,-4],Q(On,.88),xt,Math.min(nt,xt+6),R,6)}}else if(Math.round(xt/6)%5===0){let Jt=(At.XL+At.XR)/2,ot=(At.XR-At.XL)/2,he=ot>9?3:2;for(let Kt=0;Kt<he;Kt++)ee(xt,Jt+(Kt-(he-1)/2)*ot*.75,-.8,.8,rt-2,-2.4,-.8,.8,Q(On,.92));ee(xt,Jt,-ot,ot,-2.4,-1.5,-1.1,1.1,On)}}for(let xt=Math.ceil(tt/30)*30;xt<nt;xt+=30)!/city|nh6|nh8/.test(An(xt).ty)&&ht[1]-ht[0]>90&&de(xt+15,An(xt+15).XL-.24,1,8);if(Tt){let xt=(ht[0]+ht[1])/2,At=(rt,Jt)=>Ue(j,"lag")>.05?Math.max(vn(rt,Jt),-1.3):vn(rt,Jt);if(xt>=_&&xt<A&&!/sea|metro/i.test(ht[4]||"")){let rt=At(xt,0)+.1,Jt=v("#45454b");for(let ot=-170;ot<170;ot+=8.5)R.up(oe(y,xt-5,ot,At(xt-5,ot)+.2),oe(y,xt-5,ot+8.5,At(xt-5,ot+8.5)+.2),oe(y,xt+5,ot+8.5,At(xt+5,ot+8.5)+.2),oe(y,xt+5,ot,At(xt+5,ot)+.2),Jt);for(let ot=0;ot<7;ot++){let he=-70+G()*150,Kt=G()<.5;Wc(R,Oe(y,xt+(Kt?2.4:-2.4),he,At(xt,he)+.14,Kt?0:Math.PI),G,sn(["car","auto","scoot","van","bus"],G))}}}}for(let ht of gt){let w=An((ht[0]+ht[1])/2),tt=w.OL-w.OR>2,nt=tt?[[w.XL-.5,w.OR+.6],[w.OL-.6,w.XR+.5]]:[[w.XL-.5,w.XR+.5]],dt=Math.max(ht[0],_),It=Math.min(ht[1],A),Tt=4,pt=new He,xt=0,At=nt.map(([Jt,ot])=>{let he=(Jt+ot)/2,Kt=(ot-Jt)/2,Mt=Math.min(3.6,Kt*.62),wt=[[Jt,-.4],[Jt,1.5],[Jt,Tt]];for(let Qt=1;Qt<10;Qt++){let pe=Math.PI*(1-Qt/10);wt.push([he+Kt*Math.cos(pe),Tt+Mt*Math.sin(pe)])}return wt.push([ot,Tt],[ot,1.5],[ot,-.4]),xt=Math.max(xt,Tt+Mt),wt}),rt=xt+1.6;if(It>dt){let Jt=Math.max(1,Math.ceil((It-dt)/6));At.forEach((ot,he)=>{let Kt=ot[0][0],Mt=ot[ot.length-1][0];for(let wt=0;wt<Jt;wt++){let Qt=Nt(dt,It,wt/Jt),pe=Nt(dt,It,(wt+1)/Jt),we=(Qt+pe)/2,Pe=Math.abs((we%18+18)%18-9)/9,Fe=Math.max(0,1-Math.min(we-ht[0],ht[1]-we)/40);for(let xe=0;xe<ot.length-1;xe++){let be=ot[xe],qe=ot[xe+1],en=(be[1]+qe[1])/2,cn=.24+.5*(1-Pe)*Math.max(.35,1-Math.abs(en-4.2)/6)+Fe*.3;pt.quad(oe(y,Qt,...be),oe(y,Qt,...qe),oe(y,pe,...qe),oe(y,pe,...be),Q(en<2.2?ri([.82,.78,.66],[.8,.84,.88],Fe):ri([.6,.55,.46],[.75,.8,.85],Fe),cn*(.94+.1*je(Math.round(we),xe))))}pt.up(oe(y,Qt,Kt,.015),oe(y,Qt,Mt,.015),oe(y,pe,Mt,.015),oe(y,pe,Kt,.015),Q([.34,.33,.32],.35+.45*(1-Pe)+Fe*.4));for(let xe of he?[w.OL+.14,w.OE-.14]:[w.L+.14,tt?w.OR-.14:w.OE-.14])pt.up(oe(y,Qt,xe-.06,.04),oe(y,Qt,xe+.06,.04),oe(y,pe,xe+.06,.04),oe(y,pe,xe-.06,.04),[.5,.48,.42])}for(let wt=1;wt<w.A.n;wt++)for(let Qt of tt?[(he?w.OL:w.L)+wt*w.w]:[w.L+wt*w.w,w.OL+wt*w.w])for(let pe=Math.ceil(dt/9)*9;pe<It;pe+=9)pt.up(oe(y,pe,Qt-.07,.04),oe(y,pe,Qt+.07,.04),oe(y,pe+3,Qt+.07,.04),oe(y,pe+3,Qt-.07,.04),[.5,.48,.42]);for(let wt=Math.ceil(dt/18)*18;wt<It;wt+=18)for(let Qt of[Kt+.12,Mt-.12])pt.box(Oe(y,wt,Qt,0),-.1,.1,4.4,4.62,-.9,.9,[1,.93,.74])}),y.g.add(new Sn(at(pt.geo()),it))}for(let[Jt,ot]of[[ht[0],-1],[ht[1],1]]){if(Jt<_||Jt>=A)continue;let he=xe=>Q(v("#b0a898"),.92+je(xe,3)*.16),Kt=Jt+ot*.35,Mt=(xe,be,qe=Kt)=>oe(y,qe,xe,be),wt=(xe,be)=>R.quad(...ot<0?xe:[...xe].reverse(),be),Qt=w.XL-10,pe=w.XR+10;At.forEach(xe=>{let be=(xe[0][0]+xe[xe.length-1][0])/2;for(let qe=0;qe<xe.length-1;qe++){let en=xe[qe],cn=xe[qe+1];Math.abs(en[0]-cn[0])>.01&&wt([Mt(...en),Mt(...cn),Mt(cn[0],rt),Mt(en[0],rt)],he(qe));let Mn=Ni=>{let Xr=Ni[0]-be,Mr=Math.max(0,Ni[1]-Tt),gi=Math.hypot(Xr,Mr)||1;return[Ni[0]+Xr/gi*.5,Ni[1]+Mr/gi*.5]},mi=Jt+ot*.6;wt([Mt(...en,mi),Mt(...cn,mi),Mt(...Mn(cn),mi),Mt(...Mn(en),mi)],qe&1?Fn:Ns);let Ms=[Mt(...en,Jt),Mt(...cn,Jt),Mt(...cn,mi),Mt(...en,mi)];R.quad(...ot<0?Ms:Ms.reverse(),Q(On,.7))}});let we=[Qt,...nt.flat(),pe];for(let xe=0;xe<we.length;xe+=2)for(let be=-.5;be<rt;be+=(rt+.5)/5)for(let qe=0;qe<3;qe++)wt([Mt(Nt(we[xe],we[xe+1],qe/3),be),Mt(Nt(we[xe],we[xe+1],(qe+1)/3),be),Mt(Nt(we[xe],we[xe+1],(qe+1)/3),be+(rt+.5)/5),Mt(Nt(we[xe],we[xe+1],qe/3),be+(rt+.5)/5)],he(qe*7+Math.round(be*9)+xe));let Pe=Oe(y,Jt,(Qt+pe)/2,0),Fe=(pe-Qt)/2;R.box(Pe,-Fe-.6,Fe+.6,rt,rt+.8,...ot<0?[-.6,.9]:[-.9,.6],On),wt([Mt(Qt,rt+.7),Mt(pe,rt+.7),Mt(pe,18.4),Mt(Qt,18.4)],v("#6b5f52")),ht[2]&&Re(i1(ht[2],ht[3]>=1?ht[3].toFixed(1)+" km":Math.round(ht[3]*100)*10+" m"),7.5,1.25,Jt+ot*.66,tt?(nt[0][0]+nt[0][1])/2:(Qt+pe)/2,rt-.75,ot<0?0:Math.PI)}}for(let ht of bt){let w=Wi(ht),tt=Math.max(ht.s-x,_),nt=Math.min(ht.s+x,A),dt=An(ht.s),It=ot=>ot>=_&&ot<A,Tt=c.city||K.cty,pt=v("#c9c2b4"),xt=v("#b8312f"),At=v("#efe6d0"),rt=v("#dfe6ea");if(w==="toll"){let ot=Oe(y,ht.s,0,0);if(It(ht.s)){let he=dt.XL-2.2,Kt=dt.XR+2.2;R.box(ot,he,Kt,5.5,6.9,-7,7,rt),R.box(ot,he-.1,Kt+.1,5.9,6.5,-7.1,7.1,v("#1f5fa8"));for(let wt=he+2;wt<Kt-1;wt+=4)M.box(ot,wt-.8,wt+.8,5.42,5.5,-4,4,[1,.96,.85]),Rt.push(...oe(y,ht.s,wt,5.3));let Mt=[];for(let wt=0;wt<=dt.A.n;wt++)Mt.push(wt?dt.L+wt*dt.w:dt.L-.35);for(let wt=0;wt<=dt.A.n;wt++)Mt.push(wt<dt.A.n?dt.OL+wt*dt.w:dt.OE+.35);for(let wt of Mt)R.box(ot,wt-.2,wt+.2,0,.26,-9,9,kn),R.box(ot,wt-.18,wt+.18,0,5.5,-5.2,-4.9,ci),R.box(ot,wt-.18,wt+.18,0,5.5,4.9,5.2,ci),R.box(ot,wt-.2,wt+.2,.26,2.5,-1.1,1.1,rt),Ji(M,ot,wt+.22,1,1.2,2.1,-.8,.8,1),Ji(M,ot,wt-.22,-1,1.2,2.1,-.8,.8,1),R.box(ot,wt-.06,wt+.06,.2,1.2,-2.6,-2.45,kn),R.box(ot,wt-.05,wt+.05,1.1,4,-2.56,-2.48,xt),M.box(ot,wt-.16,wt+.16,4.6,4.9,7.05,7.2,[.2,1,.35]);Re(Ca([ht.mr&&ht.mr!==ht.en?ht.mr:ht.en,ht.en===ht.mr?"TOLL PLAZA":ht.en.toUpperCase()],"#1f5fa8",1024,128),Math.min(12,(Kt-he)*.6),1.2,ht.s-7.15,(dt.XL+dt.OR)/2+1,6.2,0),R.box(Oe(y,ht.s-4,he-9,0),-3.5,3.5,-.4,3.4,-7,7,At)}continue}if(nt>tt){if(le(w==="bus"&&Tt?-9:-40,he=>he.XL,he=>w==="bus"&&Tt?-.02:-.05,v(w==="bus"?"#8e8c86":"#a3988a"),tt,nt),w==="bus"&&Tt)le(-8.6,-1.95,.16,pt,tt,nt),Bt(-1.95,-1.95,.16,-.03,Q(pt,.8),tt,nt),le(-2.15,-1.95,.17,kn,tt,nt),Bt(-8.6,-8.6,-.05,.16,Q(pt,.8),tt,nt);else if(w==="bus"){let he=Math.max(tt,ht.s-26),Kt=Math.min(nt,ht.s+6);Kt>he&&(le(-22.5,-18.4,.16,pt,he,Kt),Bt(-18.4,-18.4,.16,-.03,Q(pt,.8),he,Kt),le(-18.6,-18.4,.17,kn,he,Kt),Bt(-22.5,-22.5,-.05,.16,Q(pt,.8),he,Kt))}}if(w==="bus"){let ot=Se/2-1.6;for(let Kt=0;Kt<(Tt?2:0);Kt++){let Mt=ht.s+ot-16+Kt*8;if(!It(Mt))continue;let wt=Oe(y,Mt,0,.16),Qt=Tt?rt:xt;R.box(wt,-8.3,-3.5,2.95,3.1,-4,4,Qt),R.box(wt,-3.56,-3.44,2.75,3.15,-4,4,Tt?v("#1f6fb2"):At);for(let pe of[-3.6,3.6])R.box(wt,-7.95,-7.8,0,3,pe-.06,pe+.06,ci);R.box(wt,-7.95,-7.85,Tt?1.9:0,Tt?2.95:2.2,-4,4,Tt?rt:At),R.box(wt,-7.6,-7.1,.4,.48,-2.8,2.8,v("#8a5a35"));for(let pe of[-2.4,2.4])R.box(wt,-7.4,-7.3,0,.4,pe-.05,pe+.05,ci);M.box(wt,-6.4,-5.4,2.9,2.95,-1.2,1.2,[1,.95,.82]),Rt.push(...oe(y,Mt,-5.9,2.9)),Kt===0&&R.box(wt,-7.7,-4.6,.3,2.4,4.02,4.12,ci)}if(!Tt&&It(ht.s-10)){let Kt=Oe(y,ht.s-10,-20.5,.16);R.box(Kt,-2.6,2.6,3.2,3.42,-16.5,16.5,xt),R.box(Kt,2.45,2.65,2.75,3.2,-16.5,16.5,At);for(let Mt=-16;Mt<=16;Mt+=4)R.box(Kt,-1.95,-1.8,0,3.2,Mt-.08,Mt+.08,ci);R.box(Kt,-2.05,-1.95,0,2.2,-16,16,At);for(let Mt=-14;Mt<14;Mt+=4)R.box(Kt,-1.7,-1.2,.42,.5,Mt,Mt+2.6,v("#8a5a35"));for(let Mt=-15;Mt<=15;Mt+=6)M.box(Kt,-.5,.5,3.14,3.2,Mt-.8,Mt+.8,[1,.95,.82]),Rt.push(...oe(y,ht.s-10+Mt,-20.5,3.1));for(let Mt=0;Mt<6;Mt++){let wt=-15+Mt*5.5;R.box(Kt,2.66,2.7,2.8,3.15,wt,wt+1,kn)}}if(!Tt)for(let Kt of Te(ht))It(Kt.q)&&Ce(R,M,Oe(y,Kt.q,Kt.x,Kt.y),Kt.k,G);if((Kt=>!!It(Kt))(ht.s+ot-22.5)){let Kt=ht.s+ot-22.5,Mt=-6;for(let wt of[-2,2])ee(Kt,Mt+wt,-.06,.06,0,3.9,-.06,.06,ci);ee(Kt,Mt,-2.3,2.3,2.5,3.95,.02,.08,xt),Re(Ca([ht.mr||ht.en,...ht.mr&&ht.mr!==ht.en?[ht.en.toUpperCase()]:[]],"#b8312f",512,160),4.5,1.4,Kt,Mt,3.22,0);{let wt=y.g.children[y.g.children.length-1].clone(),Qt=Oe(y,Kt+.1,Mt,0);wt.rotation.y+=Math.PI,wt.position.set(Qt.x,3.22,Qt.z),y.g.add(wt)}}if(!Tt&&It(ht.s)){let Kt=Oe(y,ht.s-2,-40,-.1);R.box(Kt,-5,5,0,4.6,-15,15,At),R.box(Kt,-5.4,9,4.6,4.95,-15.6,15.6,xt);for(let Mt=-13;Mt<=13;Mt+=5.2)R.box(Kt,8,8.3,0,4.6,Mt-.15,Mt+.15,At),Ji(M,Kt,5.04,1,1,3,Mt-1.6,Mt+1.6,G()<.8?1:.35);M.box(Kt,5.5,8.5,4.5,4.6,-12,12,[.8,.74,.6]),Re(Ca([(ht.mr||ht.en)+" \u092C\u0938\u0938\u094D\u0925\u093E\u0928\u0915"],"#b8312f",1024,96),13,1.2,ht.s-2,-30.9,5.7,Math.PI/2),R.box(Kt,8.8,9,5.05,6.35,-6.6,6.6,xt);for(let Mt=0;Mt<3;Mt++){let wt=ht.s+[-54,-45,-36][Mt];It(wt)&&Wc(R,Oe(y,wt,-27,-.04,.5),G,"bus")}}}else{if(It(ht.s)){let ot=Oe(y,ht.s,-30,-.1),he=v(w==="truck"?"#d98a3a":"#e9d9b8"),Kt=w==="food";R.box(ot,-6,6,0,Kt?5.5:3.6,-13,13,he),R.box(ot,-6.6,Kt?9:10.5,Kt?5.5:3.6,Kt?5.9:3.8,-13.8,13.8,v(Kt?"#c0392b":"#7d7468"));for(let Mt=-11;Mt<=11;Mt+=4.4)R.box(ot,8.2,8.4,0,Kt?5.5:3.6,Mt-.1,Mt+.1,ci),Ji(M,ot,6.04,1,.6,Kt?3.4:2.5,Mt-1.6,Mt+1.6,1),Kt||(R.box(ot,7,9.4,.7,.76,Mt-.5,Mt+.5,v("#8a5a35")),rs(R,Oe(y,ht.s-Mt-1,-21.4,-.05,G()*6),G));for(let Mt=-12;Mt<=12;Mt+=1.2)M.box(ot,10.4,10.5,Kt?5.2:3.4,Kt?5.32:3.52,Mt-.05,Mt+.05,sn([[1,.8,.3],[.4,1,.5],[1,.4,.4],[.5,.7,1]],G));Rt.push(...oe(y,ht.s-8,-20,3.4),...oe(y,ht.s+8,-20,3.4)),Re(Ca([ht.mr&&ht.mr!==ht.en?ht.mr:ht.en,w==="truck"?"\u0922\u093E\u092C\u093E  \xB7  PARKING":"FOOD PLAZA"],w==="truck"?"#1f5fa8":"#b8312f",768,160),9,1.8,ht.s,-19.2,Kt?7:4.9,Math.PI/2),R.box(ot,10.5,10.7,Kt?5.9:3.8,Kt?8:5.9,-4.7,4.7,ci)}for(let ot of Te(ht))It(ot.q)&&Ce(R,M,Oe(y,ot.q,ot.x,ot.y),ot.k,G);for(let ot=0;ot<6;ot++){let he=ht.s-36+ot*12+G()*4;It(he)&&Math.abs(he-ht.s)>5&&Wc(R,Oe(y,he,-13.5-G()*2,-.03,(G()<.5?0:Math.PI)+.2),G,sn(w==="truck"?["truck","truck","jeep"]:["car","bus","jeep","van","car"],G))}}let Jt=w==="truck"?3:nt>tt?Math.round((nt-tt)/(Tt?6:7)*(e.saver?.5:1)):0;for(let ot=0;ot<Jt;ot++){let he=tt+G()*Math.max(0,nt-tt);if(w==="bus"&&!Tt){let Kt=ht.s-26+G()*32;It(Kt)&&rs(R,Oe(y,Kt,-19.4-G()*2.8,.16,G()*6.28),G);continue}if(Math.abs(he-ht.s-Se*.3)<9&&w==="bus"){rs(R,Oe(y,he,-6-G()*1.1,.16,G()*6.28),G);continue}rs(R,Oe(y,he,w==="bus"?-4.6-G()*3:-11-G()*8,w==="bus"?.16:-.04,G()*6.28),G)}}if(K.cty||K.hs>1.5&&bt.length)for(let ht of[1,0])for(let w=_+6;w<A-4;){let tt=8+G()*5,nt=w+tt/2,dt=An(nt);if(w+=tt+(G()<.25?6:.6),dt.ty==="acx"||ln(nt,60)||xn(nt)||Un(nt)&&ht||G()<.12)continue;let It=1+(G()*(K.cty?4:2)|0),Tt=3.5+It*3.1-3.1,pt=8+G()*3,xt=ht?dt.XL-(dt.ty==="city"?13.5:15):dt.XR+(dt.ty==="city"?4.6:8),At=Oe(y,nt,xt,vn(nt,xt)),rt=ht?-1:1,Jt=v(sn(l1,G)),ot=(Mt,wt)=>rt>0?[Mt,wt]:[-wt,-Mt];if(K.ct){let Mt=t1[K.ct];e1(R,M,At,rt,tt,pt,Math.max(2,Math.min(9,Mt.f[0]+(G()*(Mt.f[1]-Mt.f[0]+1)|0))),Mt,G,1);continue}R.box(At,...ot(0,pt),-.5,Tt+.4,-tt/2,tt/2,Jt,Q(Jt,.8));let he=-rt,Kt=rt>0?-.03:.03;for(let Mt=-tt/2+.4,wt=0;Mt+3<tt/2+.2;Mt+=3.4,wt++)Ji(M,At,Kt,he,.25,2.5,Mt,Mt+2.9,G()<.8?1:.2),R.box(At,...ot(-.9,0),2.75,2.85,Mt-.1,Mt+3,v(sn(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],G))),R.box(At,...ot(-.14,0),2.9,3.6,Mt,Mt+2.9,v(sn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],G)));for(let Mt=1;Mt<It;Mt++)for(let wt=-tt/2+1;wt<tt/2-1.4;wt+=2.6)Ji(M,At,Kt,he,.9+Mt*3.1,2.3+Mt*3.1,wt,wt+1.3,G()<.6?1:.25);for(let Mt=1;Mt<It;Mt++)G()<.6&&R.box(At,...ot(-.9,0),Mt*3.1+.35,Mt*3.1+.45,-tt/2+.6,tt/2-.6,Q(Jt,.85))}}function yf(){let y=c.K,_=y.truck?qy(y,c,ei):Xy(y,c),A=ze(Wy(y,c,ei&&!e.phone)),R=ze(new Vs({map:A,alphaTest:.45,roughness:.4,metalness:.05,envMap:_t.envMap}));Zt=R;for(let M of _){let yt=M.o,Rt=new li,bt=(K,j,at)=>{let gt=new Sn(ze(K),j);return gt.castShadow=at>0,gt.receiveShadow=at>=0,Rt.add(gt),gt};for(let[K,j,at]of[[yt.body,_t,1],[yt.det,_t,0],[yt.tx,R,1],[yt.gls,Ft,0],[yt.glow,Pt,-1],[yt.lamp,Dt,-1],[yt.tail,Gt,-1],[yt.amb,Yt,-1]])K.empty||bt(K.geo(),j,at);if(yt.led){let K=new $n,j=[];for(let at of[0,1,2,0,2,3])j.push(...yt.led[at]);K.setAttribute("position",new mn(j,3)),K.setAttribute("uv",new mn([0,0,1,0,1,1,0,0,1,1,0,1],2)),bt(K,lt,-1)}let G={g:Rt,off:M.off,h:M.h,leaf:[]};for(let[K,j,at]of yt.doors||[]){let gt=bt(j.geo(),_t,0);gt.position.set(-y.W-.06,0,K),gt.userData.k=at,G.leaf.push(gt)}for(let K of yt.gate||[])_s.push(G.off-K);C.add(Rt),un.push(G);for(let K of yt.wh)for(let j of[1,-1])Mi.push({c:G,z:K.z,x:j*(K.x-(K.dual?.13:0)),r:y.r,w:K.dual?1.9:1})}We=new cr(ze(zy(ei?30:16).geo()),ji,Mi.length),We.frustumCulled=!1,We.castShadow=!0,C.add(We),bn.push(We)}function vf(y){let _={i:y,s0:y*Hn,cx:Po(y*Hn),g:new li,own:[],T:[]},A=_.s0,R=A+Hn,M=new He,yt=new He,Rt=[],bt=[],G=(_.g.userData.ch71=1,df(te+y*7919)),K=ve(A+Hn/2),j=G()<K[2]?K[1]:K[0],at=H.filter(w=>w.s+x+60>A&&w.s-x-60<R),gt=w=>(_.own.push(w),w),vt=v("#e2cf9c"),Bt=v("#7d7866"),le=v("#6b5f52"),ee=v("#f3f7fb"),Re=v("#8d8560"),de=[];for(let w=0;w<=Qn;w++)de.push(A+Hn*w/Qn);let De=L.filter(w=>w[1]>A-40&&w[0]<R+40);for(let w of De)for(let tt of[w[0],w[1]])tt>A+.1&&tt<R-.1&&de.push(tt-.002,tt+.002);de.sort((w,tt)=>w-tt);let ln=de.map(w=>{let tt=ve(w);return u.map(nt=>oe(_,w,nt,vn(w,nt,tt)))});for(let w=0;w<de.length-1;w++){if(de[w+1]-de[w]<.01)continue;let tt=(de[w]+de[w+1])/2,nt=de[w+1]-de[w],dt=Math.min(Qn-1,Math.floor((tt-A)/Hn*Qn)),It=ve(tt),Tt=oi(tt),pt=Tt>.15&&En.some(rt=>(rt[2]>20||rt[3]==="f")&&tt>rt[0]-rt[5]&&tt<rt[1]+rt[5]),xt=Ue(It,"sea"),At=Ue(It,"lag");for(let rt=0;rt<u.length-1;rt++){let Jt=(u[rt]+u[rt+1])/2,ot=ln[w][rt],he=ln[w][rt+1],Kt=ln[w+1][rt+1],Mt=ln[w+1][rt],wt=je(y*Qn+dt,rt+50)<It[2]?It[1]:It[0],Qt=wt.fld&&Math.abs(Jt)>28&&je(Math.floor(tt/45),rt*3+1)<wt.fld?je(Math.floor(tt/60),rt+9):je(y*Qn+dt,rt),pe=(ot[1]+he[1]+Kt[1]+Mt[1])/4,we=Math.max(Math.abs(ot[1]-he[1])/(u[rt+1]-u[rt]),Math.abs(ot[1]-Mt[1])/nt),Pe=Q(v(wt.g[Qt*wt.g.length|0]),.93+je(y*Qn+dt,rt+7)*.14);(!wt.fld||wt.mt>300)&&(Pe=ri(Pe,v(wt.g[0]),.82)),xt>.5&&(Ae?4.7-Jt:Jt)>28&&pe<-1.3-h?Pe=Q(vt,.95+je(dt,rt)*.08):At>.5&&(Ae?4.7-Jt:Jt)<-30&&pe<-2-h||Tt>.15&&!pt?Pe=Re:we>.95?Pe=ri(wt.mt>200||wt.tc?le:Bt,Pe,.15+je(dt+y*Qn,rt)*.35):Jt>-14&&Jt<18&&pe<2&&(Pe=Q(Pe,.9)),wt.sn&&pe>wt.sn*(.8+.4*je(y*Qn+dt,rt+3))&&(Pe=we>1.3?ri(Pe,ee,.45):Q(ee,.93+je(dt,rt)*.07)),M.up(ot,he,Kt,Mt,Pe)}}if(Ue(K,"est")>.05)for(let w=0;w<Qn;w++)for(let[tt,nt]of[[-340,-120],[-120,-30],[-30,38]]){let dt=A+Hn*w/Qn,It=dt+Hn/Qn;M.up(oe(_,dt,tt,-2.5-h),oe(_,dt,nt,-2.5-h),oe(_,It,nt,-2.5-h),oe(_,It,tt,-2.5-h),Q(v(tt<-200?"#2f93a8":"#3f9cae"),.94+je(y*Qn+w,tt)*.13))}if(Ue(K,"sea")>.05){for(let w=0;w<Qn;w++)for(let[tt,nt]of[[38,80],[80,200],[200,420],[420,900]]){let dt=A+Hn*w/Qn,It=dt+Hn/Qn;M.up(oe(_,dt,tt,-2.5-h),oe(_,dt,nt,-2.5-h),oe(_,It,nt,-2.5-h),oe(_,It,tt,-2.5-h),Q(v(tt<50?"#58b3b4":tt<120?"#2f93a8":"#1f7596"),.94+je(y*Qn+w,tt)*.13))}if(G()<.45){let w=Oe(_,A+G()*Hn,170+G()*260,-2.5-h,G()*6),tt=[ne(w,0,1.2,-2.5),ne(w,0,1.2,3),ne(w,0,8,0)],nt=v("#f5f0e4");M.box(w,-1.1,1.1,0,1,-4,4,v(sn(["#b8433a","#2f5f8f","#e0a63a"],G))),M.tri(tt[0],tt[1],tt[2],nt),M.tri(tt[1],tt[0],tt[2],nt)}}if(Ue(K,"vr")&&(y%7+7)%7===3){let w=Oe(_,A+40,Ae?-325:330,-2.5-h),tt=v("#6e6157");for(let dt=0;dt<7;dt++){let It=ne(w,(G()-.5)*70,0,(G()-.5)*60);zn(M,It[0],It[1],It[2],16+G()*12,6+G()*4,tt,G)}Es.temple(M,{...w,y:w.y+7},G);let nt={...ne(w,30,0,10)};M.box(w,24,34,0,14,-5,5,v("#9a8f82")),M.box(w,27,31,14,38,-2,2,v("#8e8070"));{let dt=ne(w,29,40,0);zn(M,...dt,2.2,2.6,v("#8e8070"),G)}}if(Ue(K,"lag")>.05&&Ue(K,"est")<.5){for(let w=0;w<Qn;w+=2){let tt=A+Hn*w/Qn,nt=tt+Hn/Qn*2;M.up(oe(_,tt,-230,-2.1-h),oe(_,tt,-34,-2.1-h),oe(_,nt,-34,-2.1-h),oe(_,nt,-230,-2.1-h),Q(v("#5d9a96"),.94+je(y,w)*.12))}if(G()<.35){let w=Oe(_,A+G()*Hn,-80-G()*50,-2.1-h,G()*.6),tt=v("#8a6a45");M.box(w,-2,2,0,1,-8,8,v("#4a3524")),M.box(w,-1.7,1.7,1,2.6,-5.5,6,tt),M.gable(w,-2.1,2.1,2.6,1,-6,6.5,v("#b08d5c"),tt)}}for(let w of J){let tt=w[5],nt=w[2],dt=w[3],It=Math.max(w[0]-tt,A),Tt=Math.min(w[1]+tt,R);if(Tt<=It)continue;if(dt!=="f")if(nt<20)for(let[ot,he]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])M.up(oe(_,It,ot,-nt*.8),oe(_,It,he,-nt*.8),oe(_,Tt,he,-nt*.8),oe(_,Tt,ot,-nt*.8),Q(v("#3f86a0"),.95+je(y,ot)*.1));else{let ot=(w[0]+w[1])/2,he=Math.min(16,(w[1]-w[0])*.16);for(let Kt=0;Kt<2;Kt++){let Mt=Math.max(It,ot-he+Kt*he),wt=Math.min(Tt,ot+Kt*he);if(wt>Mt)for(let[Qt,pe]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])M.up(oe(_,Mt,Qt,-nt+Math.max(Math.abs(Qt),0)*.11+1.4),oe(_,Mt,pe,-nt+Math.abs(pe)*.11+1.4),oe(_,wt,pe,-nt+Math.abs(pe)*.11+1.4),oe(_,wt,Qt,-nt+Math.abs(Qt)*.11+1.4),Q(v("#6fa9b4"),.95+Kt*.06))}}if(h||c)continue;let pt=dt==="m"?4:30,xt=Math.max(w[0]-pt,A),At=Math.min(w[1]+pt,R),rt=v(dt==="a"?"#8f9aa4":"#6f7c8a"),Jt=v("#bdb6a8");if(!(At<=xt))if(dt==="v"){let ot=(he,Kt,Mt,wt,Qt)=>{Ge(M,_,xt,At,[Kt,Mt],[Kt,wt],Qt),Ge(M,_,xt,At,[he,wt],[he,Mt],Qt),Ge(M,_,xt,At,[Kt,wt],[he,wt],Q(Qt,1.08))};if(ot(-3.6,-3.3,-1.1,.5,Jt),ot(8,8.3,-1.1,.5,Jt),Ge(M,_,xt,At,[8,-.95],[-3.3,-.95],Q(Jt,.8)),w[2]>50){Ge(M,_,xt,At,[8.3,-3.4],[8.3,-1.1],Jt),Ge(M,_,xt,At,[-3.6,-1.1],[-3.6,-3.4],Jt),Ge(M,_,xt,At,[-3.6,-3.4],[8.3,-3.4],Q(Jt,.7));for(let he=Math.ceil((xt-w[0])/40)*40+w[0];he<At;he+=40){let Kt=vn(he,2,0);if(Kt>-6)continue;let Mt=Oe(_,he,2.35,0);for(let wt=0;wt<4;wt++){let Qt=Nt(Kt-2,-3.4,wt/4),pe=Nt(Kt-2,-3.4,(wt+1)/4),we=3.6-wt*.45;M.box(Mt,-we,we,Qt,pe,-we*.55,we*.55,Jt)}}}else for(let Mt=Math.floor((xt-w[0])/16)*16+w[0];Mt<At;Mt+=16)for(let wt=0;wt<8;wt++){let Qt=Mt+16*wt/8,pe=Mt+16*(wt+1)/8;if(Qt<xt-.01||Qt>=At)continue;let we=en=>{let cn=tn((en*16-8)/6.4,-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-cn*cn))},Pe=Math.min(vn(Qt,0),vn(pe,0))-2,Fe=wt===0||wt===7,xe=Fe?Math.min(Pe,-4):we(wt/8),be=Fe?Math.min(Pe,-4):we((wt+1)/8),qe=Q(v("#8d7f6d"),.92+je(Math.round(Qt),wt)*.14);if(M.quad(oe(_,Qt,8.3,xe),oe(_,pe,8.3,be),oe(_,pe,8.3,-1.1),oe(_,Qt,8.3,-1.1),qe),M.quad(oe(_,pe,-3.6,be),oe(_,Qt,-3.6,xe),oe(_,Qt,-3.6,-1.1),oe(_,pe,-3.6,-1.1),qe),!Fe)M.quad(oe(_,Qt,-3.6,xe),oe(_,pe,-3.6,be),oe(_,pe,8.3,be),oe(_,Qt,8.3,xe),Q(qe,.75));else{let en=wt?Qt:pe,cn=wt?1:-1,Mn=[oe(_,en,-3.6,Pe),oe(_,en,8.3,Pe),oe(_,en,8.3,we(wt?wt/8:1/8)),oe(_,en,-3.6,we(wt?wt/8:1/8))];M.quad(...wt?Mn:Mn.reverse(),Q(qe,.8))}}}else{for(let ot of[0,4.7])Ge(M,_,xt,At,[ot+2,-2.6],[ot+2,-.3],rt),Ge(M,_,xt,At,[ot-2,-.3],[ot-2,-2.6],rt),Ge(M,_,xt,At,[ot-2,-2.6],[ot+2,-2.6],rt);for(let ot of[-2.6,7.3])Ge(M,_,xt,At,[ot+.06,.75],[ot-.06,.75],v("#c7ced6")),Ge(M,_,xt,At,[ot+.05,.65],[ot+.05,.75],rt),Ge(M,_,xt,At,[ot-.05,.75],[ot-.05,.65],rt);if(dt==="m")for(let ot of[w[0]+1,(w[0]+w[1])/2,w[1]-1])ot>=A&&ot<R&&M.box(Oe(_,ot,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,v("#b9b2a4"));else if(dt==="r"||dt==="o")for(let ot=Math.ceil(xt/30)*30;ot<At;ot+=30)M.box(Oe(_,ot,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,v("#b9b2a4"));else{let ot=(w[0]+w[1])/2,he=(w[1]-w[0])*.36,Kt=Mt=>-4-(nt-26)*Math.pow(Math.min(1,Math.abs(Mt-ot)/he),2);for(let Mt=Math.max(A,Math.ceil((ot-he)/10)*10);Mt<Math.min(R,ot+he);Mt+=10)for(let wt of[-3,7.7]){let Qt=Math.min(Mt+10,ot+he),pe=oe(_,Mt,wt,Kt(Mt)),we=oe(_,Qt,wt,Kt(Qt)),Pe=1.6,Fe=en=>[en[0],en[1]+Pe,en[2]],xe=en=>[en[0],en[1]-Pe,en[2]],be=.9,qe=(en,cn)=>[en[0]+cn,en[1],en[2]];M.quad(qe(xe(pe),be),qe(xe(we),be),qe(Fe(we),be),qe(Fe(pe),be),rt),M.quad(qe(xe(we),-be),qe(xe(pe),-be),qe(Fe(pe),-be),qe(Fe(we),-be),rt),M.up(qe(Fe(pe),-be),qe(Fe(pe),be),qe(Fe(we),be),qe(Fe(we),-be),Q(rt,1.1)),M.quad(qe(xe(pe),-be),qe(xe(we),-be),qe(xe(we),be),qe(xe(pe),be),Q(rt,.7))}for(let Mt=Math.ceil(xt/30)*30;Mt<At;Mt+=30){let wt=Math.abs(Mt-ot)<he,Qt=wt?Kt(Mt):vn(Mt,2,0)-2;if(Qt<-3.5)for(let pe of[-3,7.7])M.box(Oe(_,Mt,pe,0),-.7,.7,Qt,-2.6,-.7,.7,rt);wt&&Qt<-6&&M.box(Oe(_,Mt,2.35,0),-5.3,5.3,Qt-.5,Qt+.5,-.5,.5,rt)}}if(dt==="r"&&w[1]-w[0]>=160){let ot=w[0]-5,he=w[1]+5,Kt=Math.max(ot,A),Mt=Math.min(he,R),wt=Be?9.4:8.6;if(Mt>Kt)for(let Qt of[-2.9,7.6])Ge(M,_,Kt,Mt,[Qt+.2,wt],[Qt-.2,wt],rt),Ge(M,_,Kt,Mt,[Qt+.2,wt-.45],[Qt+.2,wt],rt),Ge(M,_,Kt,Mt,[Qt-.2,wt],[Qt-.2,wt-.45],rt),Ge(M,_,Kt,Mt,[Qt-.2,wt-.45],[Qt+.2,wt-.45],rt);for(let Qt=ot,pe=0;Qt<=he+.1;Qt+=10,pe++)if(!(Qt<A||Qt>=R)){for(let we of[-2.9,7.6])if(M.box(Oe(_,Qt,we,0),-.14,.14,-.6,wt,-.16,.16,rt),Qt+10<=he+.1)for(let Pe of[1,-1]){let Fe=pe%2?[-.3,wt-.2]:[wt-.2,-.3],xe=oe(_,Qt,we,Fe[0]),be=oe(_,Qt+10,we,Fe[1]),qe=.17,en=[[xe[0],xe[1]-qe,xe[2]],[be[0],be[1]-qe,be[2]],[be[0],be[1]+qe,be[2]],[xe[0],xe[1]+qe,xe[2]]];M.quad(...Pe>0?en:en.reverse(),rt)}M.box(Oe(_,Qt,2.35,0),-5.2,5.2,wt-.5,wt-.1,-.12,.12,rt)}}else if(dt==="m")for(let ot=Math.ceil(xt/5)*5;ot<At;ot+=5)for(let he of[-2.6,7.3])M.box(Oe(_,ot,he,0),-.05,.05,-.4,.75,-.05,.05,rt)}}for(let w of c?[]:De){let tt=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let Tt=1;Tt<10;Tt++){let pt=Math.PI*(1-Tt/10);tt.push([2.35+5.85*Math.cos(pt),3.8+5*Math.sin(pt)])}tt.push([8.2,3.8],[8.2,1.4],[8.2,-1]);let nt=Math.max(w[0],A),dt=Math.min(w[1],R),It=new He;if(dt>nt){let Tt=Math.max(1,Math.ceil((dt-nt)/6));for(let pt=0;pt<Tt;pt++){let xt=Nt(nt,dt,pt/Tt),At=Nt(nt,dt,(pt+1)/Tt),rt=(xt+At)/2,Jt=Math.abs((rt%24+24)%24-12)/12,ot=Math.min(rt-w[0],w[1]-rt),he=Math.max(0,1-ot/40);for(let Kt=0;Kt<tt.length-1;Kt++){let Mt=tt[Kt],wt=tt[Kt+1],Qt=1-Math.abs((Mt[1]+wt[1])/2-4.4)/6,pe=.16+.5*(1-Jt)*Math.max(.25,Qt)+he*.3;It.quad(oe(_,xt,...Mt),oe(_,xt,...wt),oe(_,At,...wt),oe(_,At,...Mt),Q(ri([.62,.55,.44],[.75,.8,.85],he),pe*(.94+.1*je(Math.round(rt),Kt))))}It.up(oe(_,xt,-3.5,-.9),oe(_,xt,8.2,-.9),oe(_,At,8.2,-.9),oe(_,At,-3.5,-.9),Q([.4,.36,.3],.3+.4*(1-Jt)+he*.4))}for(let[pt,xt]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]])(pt<0?1:-1)>0?Ge(It,_,nt,dt,[pt,xt+.1],[pt,xt],[.05,.05,.06]):Ge(It,_,nt,dt,[pt,xt],[pt,xt+.1],[.05,.05,.06]);for(let pt=Math.ceil(nt/24)*24;pt<dt;pt+=24)for(let[xt,At]of[[-3.4,.14],[7.96,.14]])It.box(Oe(_,pt,xt,0),0,At,4.3,4.5,-.7,.7,[1,.9,.66]);_.g.add(new Sn(gt(It.geo()),it))}for(let[Tt,pt]of[[w[0],-1],[w[1],1]]){if(Tt<A||Tt>=R)continue;let xt=Mt=>Q(v("#a2988a"),.9+je(Mt,3)*.2),At=Tt+pt*.35,rt=(Mt,wt,Qt=At)=>oe(_,Qt,Mt,wt),Jt=(Mt,wt)=>M.quad(...pt<0?Mt:[...Mt].reverse(),wt),ot=12.2;for(let Mt=0;Mt<tt.length-1;Mt++){let wt=tt[Mt],Qt=tt[Mt+1];Math.abs(wt[0]-Qt[0])>.01&&Jt([rt(...wt),rt(...Qt),rt(Qt[0],ot),rt(wt[0],ot)].map((Fe,xe)=>Fe),xt(Mt));let pe=Fe=>{let xe=Fe[0]-2.35,be=Math.max(0,Fe[1]-3.8),qe=Math.hypot(xe,be)||1;return[Fe[0]+xe/qe*.9,Fe[1]+be/qe*.9]},we=Tt+pt*.6;Jt([rt(...wt,we),rt(...Qt,we),rt(...pe(Qt),we),rt(...pe(wt),we)],Q(v("#c9c0b0"),Mt%2?1:.9));let Pe=[rt(...wt,Tt),rt(...Qt,Tt),rt(...Qt,we),rt(...wt,we)];M.quad(...pt<0?Pe:Pe.reverse(),Q(v("#8d8474"),.8))}if(h)for(let Mt=0;Mt<7;Mt++)for(let wt=0;wt<6;wt++){let Qt=Nt(-14.5,18.5,wt/6),pe=Nt(-14.5,18.5,(wt+1)/6),we=Nt(-2-h,-1.2,Mt/7),Pe=Nt(-2-h,-1.2,(Mt+1)/7);Jt([rt(Qt,we),rt(pe,we),rt(pe,Pe),rt(Qt,Pe)],xt(wt*5+Mt*3))}for(let[Mt,wt]of[[-14.5,-3.5],[8.2,18.5]])for(let Qt=-1.2;Qt<ot;Qt+=1.675)for(let pe=0;pe<4;pe++)Jt([rt(Nt(Mt,wt,pe/4),Qt),rt(Nt(Mt,wt,(pe+1)/4),Qt),rt(Nt(Mt,wt,(pe+1)/4),Qt+1.675),rt(Nt(Mt,wt,pe/4),Qt+1.675)],xt(pe*7+Math.round(Qt*9)));let he=Oe(_,Tt,2.35,0),Kt=pt<0?[-.4,.9]:[-.9,.4];if(M.box(he,-17.2,16.6,ot,ot+.8,...pt<0?[-.6,.9]:[-.9,.6],v("#bdb4a4")),M.box(he,-14,14,ot+.8,ot+2.6,...pt<0?[-.1,.9]:[-.9,.1],v("#9a9082")),Jt([rt(-14.5,ot+.7),rt(18.5,ot+.7),rt(18.5,18),rt(-14.5,18)].map((Mt,wt)=>Mt),le),w[2]){let Mt=gt(i1(w[2],w[3]>=1?w[3].toFixed(1)+" km":Math.round(w[3]*1e3/10)*10+" m")),wt=gt(new ps({map:Mt,emissive:"#ffffff",emissiveMap:Mt,emissiveIntensity:0})),Qt=gt(new us(9,1.5)),pe=new Sn(Qt,wt),we=oe(_,Tt+pt*.72,2.35,10.95);Ht.push(wt),pe.position.set(...we),pe.rotation.y=-Math.atan2(he.rz,he.rx)+(pt<0?0:Math.PI),_.g.add(pe)}}}for(let w of Lt){if(w<A||w>=R)continue;let tt=v("#4b4b50"),nt=pt=>(Ue(K,"lag")>.05?Math.max(vn(w-3,pt),vn(w+3,pt),-1.4):vn(w,pt))+.1,dt=[];for(let pt=-260;pt<-14;pt+=12)dt.push(pt);dt.push(-14,-6.4);for(let pt=0;pt<dt.length-1;pt++)M.up(oe(_,w-3.2,dt[pt],nt(dt[pt])),oe(_,w-3.2,dt[pt+1],nt(dt[pt+1])),oe(_,w+3.2,dt[pt+1],nt(dt[pt+1])),oe(_,w+3.2,dt[pt],nt(dt[pt])),tt);let It=[11.2,18,30,60,100,170,260];for(let pt=0;pt<(Ue(ve(w),"sea")>.3?1:It.length-1);pt++)M.up(oe(_,w-3.2,It[pt],nt(It[pt])),oe(_,w-3.2,It[pt+1],nt(It[pt+1])),oe(_,w+3.2,It[pt+1],nt(It[pt+1])),oe(_,w+3.2,It[pt],nt(It[pt])),tt);for(let[pt,xt,At,rt]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])M.up(oe(_,w-3.2,pt,At),oe(_,w-3.2,xt,rt),oe(_,w+3.2,xt,rt),oe(_,w+3.2,pt,At),v("#5a5752"));for(let[pt,xt]of[[-5.2,1],[10,-1]]){let At=Oe(_,w,pt,-.8);M.box(At,-.25,.25,0,1.2,xt*4-.25,xt*4+.25,v("#d8d4c8"));for(let rt=0;rt<8;rt++)M.box(At,-.05,.05,1,1.12,xt*4-(xt>0?(rt+1)*1.02:-rt*1.02),xt*4-(xt>0?rt*1.02:-(rt+1)*1.02),v(rt%2?"#f4f2ec":"#c62828"));M.box(At,-.06,.06,0,3,xt*-4.6-.06,xt*-4.6+.06,No);for(let rt of[-.3,.3])M.box(At,-.16,.16,2.5,2.8,xt*-4.6+rt-.14,xt*-4.6+rt+.14,v("#e8382c"))}let Tt=Oe(_,w+9,-11,-.9);M.box(Tt,-1.8,1.8,0,2.9,-1.8,1.8,v("#e8dfc8")),M.gable(Tt,-2.2,2.2,2.9,1.1,-2.2,2.2,v("#9a4a2a"),v("#e8dfc8")),Ji(yt,Tt,1.84,1,1.1,2.1,-1.2,-.1,1),rs(M,Oe(_,w+5.5,-7.6,-.85),G);for(let[pt,xt]of Ue(ve(w),"sea")>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let At=pt;for(let rt=0,Jt=2+G()*3|0;rt<Jt;rt++){let ot=At+xt*2.4,he=Oe(_,w+(xt<0?1.5:-1.5),ot,nt(ot),xt<0?0:Math.PI);n1(M,he,G),At+=xt*7}for(let rt=0;rt<3;rt++)rs(M,Oe(_,w+(G()-.5)*5,pt+xt*(G()*1.2-.8),nt(pt)-.05,G()*6),G)}}if(!h&&!c){let w=[],tt=[],nt=[],It=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(let xt of[0,4.7])for(let At=0;At<8;At++){let rt=A+Hn*At/8,Jt=rt+Hn/8;for(let ot=0;ot<3;ot++){let he=It[ot],Kt=It[ot+1];for(let[Mt,wt]of[[rt,he],[rt,Kt],[Jt,Kt],[rt,he],[Jt,Kt],[Jt,he]])w.push(...oe(_,Mt,xt+wt[0],wt[1])),tt.push(ot===0?-.5:ot===2?.5:0,ot===1?1:.86,0),nt.push(wt[2],(Mt-A)/2.4)}}let Tt=gt(new $n);Tt.setAttribute("position",new mn(w,3)),Tt.setAttribute("normal",new mn(tt,3)),Tt.setAttribute("uv",new mn(nt,2));let pt=new Sn(Tt,st);pt.receiveShadow=!0,_.g.add(pt)}if(n.unit&&n.unit.rack&&Ue(K,"rk")>.5)for(let w of[0,4.7]){M.box(Oe(_,A,w,0),-.001,.001,-.3,-.29,0,.01,v("#555555")),Ge(M,_,A,R,[w+.07,-.1],[w-.07,-.1],v("#6a7078")),Ge(M,_,A,R,[w+.07,-.3],[w+.07,-.1],v("#4e545c")),Ge(M,_,A,R,[w-.07,-.1],[w-.07,-.3],v("#4e545c"));for(let tt=A;tt<R;tt+=.8)M.box(Oe(_,tt,w,0),-.07,.07,-.1,.03,-.2,.2,v("#8a9098"))}let xn=v("#9aa0a6"),Un=v("#6e5a4a"),Fn=v("#8d959e"),kn=v("#7a3b2c");for(let w of c?[]:[-.84,.84,3.86,5.54])Ge(M,_,A,R,[w+.04,0],[w-.04,0],xn),Ge(M,_,A,R,[w+.04,-.17],[w+.04,0],Un),Ge(M,_,A,R,[w-.04,0],[w-.04,-.17],Un);for(let w of c?[]:[A+30,A+90]){if(Ei(w,3)||h&&H.some(nt=>Math.abs(nt.s-w)<x+4))continue;let tt=H.some(nt=>Math.abs(nt.s-w)<x+8);for(let[nt,dt]of[[tt?-9.3:-3.3,0],[tt?13.6:8,4.7]]){let It=Oe(_,w,nt,0),Tt=Math.sign(dt-nt),pt=Math.abs(dt-nt),xt=(At,rt)=>M.box(It,Tt>0?.1:-pt-.2,Tt>0?pt+.2:-.1,At,At+rt,-.04,.04,Fn);M.box(It,-.13,.13,-1.4,an+.8,-.13,.13,Fn),xt(an-.05,.08),xt(Je+.32,.06),M.box(It,Tt>0?.2:-.65,Tt>0?.65:-.2,an-.16,an+.14,-.09,.09,kn)}}for(let w of c?[]:[0,4.7])for(let tt of[A+30,A+90])for(let nt=0;nt<6;nt++){let dt=nt/6,It=(nt+1)/6,Tt=tt+60*dt,pt=tt+60*It,xt=rt=>an-4*rt*(1-rt)*1.05,At=(dt+It)/2;Rt.push(...oe(_,Tt,w,xt(dt)),...oe(_,pt,w,xt(It)),...oe(_,Tt,w,Je),...oe(_,pt,w,Je),...oe(_,(Tt+pt)/2,w,xt(At)),...oe(_,(Tt+pt)/2,w,Je))}if(h){let w=v("#cfcabf"),tt=Q(w,.72),nt=-.9-h,dt=v("#45454b"),It=pt=>oi(pt)>.02;Ge(M,_,A,R,[7.9,-.28],[-3.2,-.28],Q(w,.8));for(let[pt,xt,At,rt]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]])Ge(M,_,A,R,[xt,At],[xt,rt],w),Ge(M,_,A,R,[pt,rt],[pt,At],w),Ge(M,_,A,R,[xt,rt],[pt,rt],Q(w,1.07));Ge(M,_,A,R,[8.2,-1.45],[8.2,-1.1],w),Ge(M,_,A,R,[-3.5,-1.1],[-3.5,-1.45],w),Ge(M,_,A,R,[5,-3.1],[8.2,-1.45],tt),Ge(M,_,A,R,[-3.5,-1.45],[-.3,-3.1],tt),Ge(M,_,A,R,[-.3,-3.1],[5,-3.1],Q(tt,.85));for(let pt of[-.84,.84,3.86,5.54])for(let xt=A;xt<R;xt+=3)M.box(Oe(_,xt+1.5,pt,0),-.3,.3,-.3,-.16,-1.05,1.05,Q(w,.7));for(let pt=Math.ceil(A/30)*30;pt<R;pt+=30){let xt=Oe(_,pt,2.35,0),At=It(pt)?vn(pt,2.35)-2:nt-.4;for(let rt=0;rt<2;rt++){let Jt=rt?.85:1.25,ot=rt?1.45:1.1;M.box(xt,-ot,ot,At,-4.5,-Jt,Jt,w)}for(let rt=0;rt<3;rt++){let Jt=1.7+rt*.85;M.box(xt,-Jt,Jt,-4.5+rt*.48,-4.02+rt*.48,-1.25,1.25,Q(w,.97+rt*.03))}M.box(xt,-1.15,1.15,nt,nt+1.1,-1.35,1.35,v("#e5c33c"))}let Tt=(pt,xt,At,rt)=>Ge(M,_,A,R,[xt,nt+At],[pt,nt+At],rt,15);if(l)!Ei(A+Hn/2,40)&&oi(A+Hn/2)<.02&&oi(A)<.02&&oi(R)<.02&&Tt(-9.2,-5.4,.1,v("#a3967c"));else{for(let[pt,xt]of[[-9.6,.6],[4.1,14.3]])Tt(pt,xt,.1,dt);Tt(.6,4.1,.3,v("#8f9a6a"));for(let pt of[.6,4.1])Ge(M,_,A,R,pt<2?[pt,nt+.3]:[pt,nt+.1],pt<2?[pt,nt+.1]:[pt,nt+.3],v("#d9d4c6"),15);for(let[pt,xt]of[[-12.6,-9.6],[14.3,17.3]]){Tt(pt,xt,.26,v("#b9b1a1"));let At=pt<0?xt:pt;Ge(M,_,A,R,pt<0?[At,nt+.1]:[At,nt+.26],pt<0?[At,nt+.26]:[At,nt+.1],v("#d9d4c6"),15)}for(let pt=Math.ceil(A/8)*8;pt<R;pt+=8)for(let xt of[-6.2,-2.8,7.5,10.9])M.up(oe(_,pt,xt-.08,nt+.13),oe(_,pt,xt+.08,nt+.13),oe(_,pt+3,xt+.08,nt+.13),oe(_,pt+3,xt-.08,nt+.13),v("#ece8da"));for(let[pt,xt]of[[-11.2,1],[15.9,-1]])for(let At=Math.ceil(A/40)*40;At<R;At+=40){let rt=Oe(_,At+10,pt,nt+.2);M.box(rt,-.08,.08,0,7,-.08,.08,v("#7d858e")),M.box(rt,xt>0?0:-2.4,xt>0?2.4:0,6.9,7.02,-.05,.05,v("#7d858e")),yt.box(rt,xt>0?1.5:-2.5,xt>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]),bt.push(...oe(_,At+10,pt+xt*2,nt+7))}for(let pt=0;pt<(e.saver?2:6);pt++){let xt=G()<.5?-10.2-G()*2:14.8+G()*2;rs(M,Oe(_,A+G()*Hn,xt,nt+.26,G()*6.28),G)}}for(let pt of at){let xt=pt.s-x,At=pt.s+x,rt=Math.max(xt,A),Jt=Math.min(At,R),ot=v("#d3cfc6"),he=v("#aab0b7"),Kt=v(l?l.line:(d&&d.c||["#2A7AD0"])[0]),Mt=v("#e9ecef"),wt=v("#c9d0d6"),Qt=v("#8a929b");if(Jt>rt){for(let[we,Pe,Fe]of[[-9.2,-1.78,1],[6.48,13.9,0]]){Ge(M,_,rt,Jt,[Pe,.82],[we,.82],ot),Ge(M,_,rt,Jt,[Pe,-1.2],[Pe,.82],he),Ge(M,_,rt,Jt,[we,.82],[we,-1.2],he);let xe=Fe?Pe-.75:we+.6;Ge(M,_,rt,Jt,[xe+.18,.835],[xe,.835],v("#f2c230"));let be=Fe?we:Pe,qe=Fe?-1:1,en=(Mn,mi,Ms)=>{Ge(M,_,rt,Jt,[be+.07,Mn],[be+.07,mi],Ms),Ge(M,_,rt,Jt,[be-.07,mi],[be-.07,Mn],Ms)};en(.82,1.9,Mt),en(1.9,2.1,Kt),en(4.5,4.75,Kt),Ge(yt,_,rt,Jt,[be+.03,2.1],[be+.03,4.5],[.5,.62,.7]),Ge(yt,_,rt,Jt,[be-.03,4.5],[be-.03,2.1],[.5,.62,.7]);let cn=[];for(let Mn=0;Mn<=7;Mn++){let mi=Mn/7;cn.push([Fe?Nt(be-1.1,.2,mi):Nt(4.5,be+1.1,mi),Fe?4.55+4.3*Math.sin(mi*1.45):4.55+4.3*Math.sin((1-mi)*1.45)])}for(let Mn=0;Mn<7;Mn++)Ge(M,_,rt,Jt,cn[Mn+1],cn[Mn],Q(Mt,.94+Mn%2*.04)),Ge(M,_,rt,Jt,[cn[Mn][0],cn[Mn][1]-.14],[cn[Mn+1][0],cn[Mn+1][1]-.14],Q(wt,.9));for(let Mn=Math.ceil(rt/12)*12;Mn<Jt;Mn+=12){let mi=Oe(_,Mn,be,0);M.box(mi,-.14,.14,-1.2,4.8,-.14,.14,Qt);for(let Ni=0;Ni<7;Ni++){let Xr=cn[Ni],Mr=cn[Ni+1],gi=oe(_,Mn,Xr[0],Xr[1]-.4),bs=oe(_,Mn,Mr[0],Mr[1]-.4),qr=.07;M.quad([gi[0],gi[1],gi[2]+qr],[bs[0],bs[1],bs[2]+qr],[bs[0],bs[1]+.3,bs[2]+qr],[gi[0],gi[1]+.3,gi[2]+qr],Qt),M.quad([bs[0],bs[1],bs[2]-qr],[gi[0],gi[1],gi[2]-qr],[gi[0],gi[1]+.3,gi[2]-qr],[bs[0],bs[1]+.3,bs[2]-qr],Qt)}let Ms=Fe?be+3:be-3;yt.box(Oe(_,Mn+4,Ms,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]),bt.push(...oe(_,Mn+4,Ms,5.5)),Math.round(Mn/12)%3===1&&M.box(Oe(_,Mn+6,Fe?be+1.1:be-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,Kt)}}if(n.unit&&n.unit.ft){let we=v("#7a7264");for(let[Pe,Fe]of[[-9.2,-1],[13.9,1]]){Ge(M,_,rt,Jt,Fe>0?[Pe+.5,-5.8]:[Pe-.5,3.1],Fe>0?[Pe+.5,3.1]:[Pe-.5,-5.8],we),Ge(M,_,rt,Jt,Fe>0?[Pe-.12,3.1]:[Pe+.12,.8],Fe>0?[Pe-.12,.8]:[Pe+.12,3.1],Q(we,1.1)),Ge(M,_,rt,Jt,Fe>0?[Pe+.5,3.1]:[Pe+.12,3.1],Fe>0?[Pe-.12,3.1]:[Pe-.5,3.1],Q(we,1.2));for(let xe=Math.ceil(rt/2.4)*2.4;xe<Jt-1.4;xe+=2.4)M.box(Oe(_,xe+.7,Pe+Fe*.19,0),-.31,.31,3.1,4.1,-.7,.7,Q(we,.95+je(Math.round(xe),3)*.15));for(let xe of[xt+3,pt.s,At-3])if(xe>=A&&xe<R){let be=Oe(_,xe,Pe+Fe*1.6,0),qe=ne(be,0,nt,0);Wn(M,...qe,6.2-nt,3.4,2.8,we),M.box(be,-2,2,6.1,6.3,-2,2,Q(we,1.1));for(let en=0;en<8;en++){let cn=en*.785;M.box(Zs(be,Math.cos(cn)*2.6,0,Math.sin(cn)*2.6),-.5,.5,6,7.3,-.5,.5,Q(we,1.08))}M.box(be,-.07,.07,6.2,14,-.07,.07,v("#4a3a2a")),M.box(be,-.03,.03,11.2,13.8,.07,3.4,v("#f26a1b"))}}}Ge(M,_,rt,Jt,[13.9,-5.6],[13.9,-1.2],ot),Ge(M,_,rt,Jt,[-9.2,-1.2],[-9.2,-5.6],ot),Ge(M,_,rt,Jt,[-9.2,-5.6],[13.9,-5.6],Q(ot,.6)),Ge(M,_,rt,Jt,[13.97,-1.6],[13.97,-1.2],Kt),Ge(M,_,rt,Jt,[-9.27,-1.2],[-9.27,-1.6],Kt);for(let[we,Pe]of[[-9.2,-1],[13.9,1]]){for(let Fe=Math.ceil(rt/5)*5;Fe<Jt-4;Fe+=5){let xe=oe(_,Fe+.4,we+Pe*.04,-4.7),be=oe(_,Fe+4.4,we+Pe*.04,-4.7),qe=[xe,be,[be[0],-2.1,be[2]],[xe[0],-2.1,xe[2]]];yt.quad(...Pe>0?qe:qe.reverse(),[.86,.8,.62])}for(let Fe=Math.ceil(rt/24)*24;Fe<Jt;Fe+=24)M.box(Oe(_,Fe,we-Pe*1.1,0),-.55,.55,nt,-5.6,-.55,.55,w)}let pe=Math.round((Jt-rt)/5*(e.saver?.5:1));for(let we=0;we<pe;we++){let Pe=rt+G()*(Jt-rt),Fe=G()<.65?-7-G()*1.8:8.2+G()*5;rs(M,Oe(_,Pe,Fe,.82,G()*6.28),G)}}for(let[pe,we]of[[xt,-1],[At,1]])if(pe>=A&&pe<R){let Pe=Oe(_,pe,2.35,0);for(let[Fe,xe]of[[-11.55,-4.2],[4.2,11.55]])M.box(Pe,Fe,xe,-5.6,.82,-.12,.12,ot);M.box(Pe,-11.55,11.55,-5.6,-3.1,-.12,.12,ot)}for(let[pe,we]of[[-9.2,-1],[13.9,1]])for(let Pe=0;Pe<12;Pe++){let Fe=pt.s-10-Pe*1.5;if(Fe<A||Fe>=R)continue;let xe=Nt(-4.6,nt,Pe/12),be=Oe(_,Fe,pe+we*1.5,0);M.box(be,-1.3,1.3,xe-.7,xe,-.8,.8,he);for(let qe of[-1.3,1.3])M.box(be,qe-.05,qe+.05,xe,xe+1.1,-.8,.8,Kt);Pe%3===0&&M.box(be,-1.5,1.5,xe+2.6,xe+2.75,-2.4,2.4,Mt)}}}c&&_f(_,A,R,M,yt,Rt,bt,at,G,j,K,gt,De),ft();let On=c||h?[]:me.filter(w=>w.s+w.ph+200>A&&w.s-w.ph-200<R&&!Ei(w.s,w.ph)&&oi(w.s)<.02&&oi(w.s-w.ph)<.02&&oi(w.s+w.ph)<.02);for(let w of c?[]:at.concat(On)){let tt=w.ph||x,nt=ce[w.tp]||ce.mid;if(!h){let It=Math.max(w.s-tt,A),Tt=Math.min(w.s+tt,R),pt=w.tp==="small",xt=re(ve(w.s),w),At=rt=>rt>=A&&rt<R;{let rt=w.in||tt,Jt=w.s-rt-95,ot=w.s-rt-35,he=w.s+tt+35,Kt=w.s+tt+95,Mt=v("#7d746a"),wt=v("#6b625a");for(let Qt of ae[w.tp]||[]){let pe=Qt>9?4.7:0,we=Qt-pe,Pe=Math.max(ot,A),Fe=Math.min(he,R);if(Fe>Pe){Ge(M,_,Pe,Fe,[Qt+2.2,-.16],[Qt-2.2,-.16],Mt);for(let xe of[-.84,.84]){let be=Qt+xe;Ge(M,_,Pe,Fe,[be+.04,0],[be-.04,0],xn),Ge(M,_,Pe,Fe,[be+.04,-.15],[be+.04,0],Un),Ge(M,_,Pe,Fe,[be-.04,0],[be-.04,-.15],Un)}for(let xe=Math.ceil(Pe/.9)*.9;xe<Fe;xe+=.9)M.box(Oe(_,xe,Qt,-.16),-1.3,1.3,0,.06,-.12,.12,wt)}for(let[xe,be,qe]of[[Jt,ot,1],[he,Kt,0]])for(let en=xe+Math.max(0,Math.ceil((A-xe)/1.5))*1.5;en<Math.min(be,R);en+=1.5){let cn=Math.min(en+1.5,be),Mn=Mr=>{let gi=hn(xe,be,Mr);return pe+we*(qe?gi:1-gi)},mi=Mn(en),Ms=Mn(cn),Ni=cn-en,Xr=-Math.atan2(Ms-mi,Ni);for(let Mr of[-.84,.84]){let gi=Oe(_,en+Ni/2,(mi+Ms)/2+Mr,0,Xr);M.box(gi,-.05,.05,-.15,0,-Ni/2-.06,Ni/2+.06,xn)}M.box(Oe(_,en+Ni/2,(mi+Ms)/2,-.17,Xr),-1.5,1.5,0,.05,-Ni/2,Ni/2,Mt)}}}if(Tt>It){let rt=v(xt.pv),Jt=v("#9d968a"),ot=v(xt.cn),he=v("#dfe6ea"),Kt=v("#f2c230");for(let[Qt,pe,we]of nt){if(Ge(M,_,It,Tt,[pe,.82],[Qt,.82],rt),Ge(M,_,It,Tt,[pe,-1],[pe,.82],Jt),Ge(M,_,It,Tt,[Qt,.82],[Qt,-1],Jt),we!==0){let cn=pe-.75;Ge(M,_,It,Tt,[cn+.16,.835],[cn,.835],Kt)}if(we!==1){let cn=Qt+.6;Ge(M,_,It,Tt,[cn+.16,.835],[cn,.835],Kt)}let Pe=we===1?Qt-.4:Qt+.75,Fe=we===0?pe+.4:pe-.75,xe=(Pe+Fe)/2,be=pt?10:w.tp==="mid"?95:Math.min(tt,170),qe=Math.max(It,w.s-be),en=Math.min(Tt,w.s+be);en>qe&&(Ge(M,_,qe,en,[Fe,4.75],[xe,5.25],ot),Ge(M,_,qe,en,[xe,5.25],[Pe,4.75],ot),Ge(M,_,qe,en,[xe,5.13],[Fe,4.63],he),Ge(M,_,qe,en,[Pe,4.63],[xe,5.13],he),Ge(M,_,qe,en,[Fe+.01,4.5],[Fe+.01,4.78],he),Ge(M,_,qe,en,[Pe-.01,4.78],[Pe-.01,4.5],he));for(let cn=Math.ceil(It/15)*15;cn<Tt;cn+=15)if(Math.abs(cn-w.s)<be+1){let Mn=Oe(_,cn,xe,.82);M.box(Mn,-.14,.14,0,4.3,-.14,.14,he),M.box(Mn,-2.6,2.6,3.75,3.87,-.06,.06,he),yt.box(Mn,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]),bt.push(...oe(_,cn,xe-1.3,4.3)),Math.round(cn/15)%2&&!pt&&M.box(Oe(_,cn+6,xe,.82),-.35,.35,.05,.5,-1.2,1.2,v("#3f6f8f"))}else if(we!==1||cn<w.s||cn>w.s+120){let Mn=Oe(_,cn,(Qt+pe)/2,.82);M.box(Mn,-.07,.07,0,4.6,-.07,.07,Fn),yt.box(Mn,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]),bt.push(...oe(_,cn,(Qt+pe)/2,5.2))}}let Mt={small:.45,mid:1,giant:1.5,term:2.3}[w.tp]*(e.saver?.5:1),wt=Math.round((Tt-It)/5*Mt);for(let Qt=0;Qt<wt;Qt++){let pe=nt[G()*nt.length|0],we=It+G()*(Tt-It),Pe=Nt(pe[0]+.6,pe[1]-(pe[2]===0?.6:1.3),G());pe[0]<0&&we>=w.s+84||rs(M,Oe(_,we,Pe,.82,G()*6.28),G)}for(let Qt of Te(w))At(Qt.q)&&Ce(M,yt,Oe(_,Qt.q,Qt.x,.82),Qt.k,G)}w.s>=A&&w.s<R&&Qe(M,yt,_,w,nt[0][0],xt,G)}let dt=(h?[[w.s-34,-8.7,1],[w.s-34,13.4,-1],[w.s+20,-8.7,1],[w.s+20,13.4,-1]]:(()=>{let It=ce[w.tp]||ce.mid,Tt=It[0],pt=It[It.length-1],xt=w.ph||x,At=Tt[0]+.9,rt=pt[1]-.8,Jt=(Tt[0]+Tt[1])/2,ot=Math.min(46,xt*.35);return[[w.s-xt*.68,At,1],[w.s-xt*.68,rt,-1],[w.s-20,rt,-1],[w.s+ot,At,1],[w.s+ot,rt,-1],[w.s-xt+8,Jt,0],[w.s+xt-4,Jt,0]]})()).filter(It=>It[0]>=A&&It[0]<R);if(dt.length){let It=gt(Ny(w.en,w.mr)),Tt=gt(new ps({map:It,emissive:"#ffffff",emissiveMap:It,emissiveIntensity:0})),pt=gt(new us(4.6,1.44));Ht.push(Tt);for(let[xt,At,rt]of dt){let Jt=Oe(_,xt,At,.82);for(let ot of[0,Math.PI]){let he=new Sn(pt,Tt);he.rotation.y=rt*Math.PI/2-Math.atan2(Jt.rz,Jt.rx)+ot,he.position.set(Jt.x+Math.sin(he.rotation.y)*.02,2.95,Jt.z+Math.cos(he.rotation.y)*.02),_.g.add(he)}for(let ot of[-2.1,2.1])rt?M.box(Jt,-.06,.06,0,2.8,ot-.06,ot+.06,Fn):M.box(Jt,ot-.06,ot+.06,0,2.8,-.16,-.05,Fn)}}}let Ns=Ue(K,"sea")>.1,ci=(w,tt,nt)=>{if(oi(w)>.02&&!(Math.abs(tt)>40&&En.some(dt=>dt[3]==="f"||dt[2]>20&&Math.abs(w-(dt[0]+dt[1])/2)>26))||jn.some(dt=>Math.abs(dt-w)<9+nt)||j.lag&&(Ae?4.7-tt:tt)<-32&&(Ae?4.7-tt:tt)>-190)return!1;if(c){let dt=An(w);return tt>-43-nt&&tt<dt.XR+16+nt&&at.some(It=>Math.abs(It.s-w)<x+25)?!1:tt<-16-nt-(dt.ty==="city"&&nt>3?16:0)||tt>dt.XR+3+nt+(dt.ty==="city"&&nt>3?14:0)}return tt>-34-nt&&tt<36+nt&&at.concat(me).some(dt=>w>dt.s-(dt.in||dt.ph||x)-110&&w<dt.s+(dt.ph||x)+110)?!1:tt<-33-nt||tt>14.5+nt},Us=(w,tt)=>{for(let nt=0;nt<6;nt++){let dt=A+G()*Hn,It=G(),Tt=c?G()<.5?-(16.1+w+It*It*tt):An(dt).XR+3.1+w+It*It*(Ns?16:tt):G()<.5?-(33.1+w+It*It*tt):14.6+w+It*It*(Ns?16:tt);if(ci(dt,Tt,w))return[dt,Tt]}return null},_o=Math.round(Ue(K,"tr")*g*(at.length?.7:1));for(let w=0;w<_o;w++){let tt=Us(1.5,j.tr>100?330:260);if(tt){let nt=vn(...tt);if(j.sn&&nt>j.sn*.8)continue;Q0(M,...oe(_,tt[0],tt[1],nt-.15),j,G()<j.palm,G,Math.abs(tt[1])>90)}}for(let w=0;w<26*g;w++){let tt=Us(0,50);tt&&Ty(M,...oe(_,tt[0],tt[1],vn(...tt)-.1),j,G)}for(let w=0;w<70*g;w++){let tt=A+G()*Hn,nt=c?G()<.6?An(tt).XL-1.6-(An(tt).ty==="city"?3:0)-G()*14:An(tt).XR+1.6+(An(tt).ty==="city"?3:0)+G()*6:G()<.75?-6.6-G()*24:11.4+G()*5;if(oi(tt)>.02||Ei(tt,1)||jn.some(At=>Math.abs(At-tt)<5)||at.some(At=>Math.abs(At.s-tt)<x+25))continue;let[dt,It,Tt]=oe(_,tt,nt,vn(tt,nt)-.05),pt=Q(v(sn(j.lf,G)),1+G()*.5),xt=.3+G()*.5;for(let At=0;At<3;At++){let rt=G()*6.28,Jt=Math.cos(rt)*.35,ot=Math.sin(rt)*.35,he=[dt+Jt*1.4,It+xt,Tt+ot*1.4];M.tri([dt-ot*.4,It,Tt+Jt*.4],[dt+ot*.4,It,Tt-Jt*.4],he,pt,[0,1,0]),M.tri([dt+ot*.4,It,Tt-Jt*.4],[dt-ot*.4,It,Tt+Jt*.4],he,pt,[0,1,0])}}for(let w=0,tt=j.hs*(.5+G());w<tt;w++){let nt=Us(6,120);nt&&Cy(M,yt,Oe(_,nt[0],nt[1],vn(...nt),(G()-.5)*.9+(G()<.5?0:1.57)),G)}let si={tearow:[8,70,1],teafac:[22,120,1],sholawood:[11,120,1],toda:[4,40,1],hutk:[6,90,1],flags:[9,50,1],terrace:[14,120,1],niger:[11,70,1],boulders:[12,130,1],mandapa:[10,90],monolith:[4,40,1],mangrove:[1.5,60,1],salt:[9,70],flamingo:[7,50],pylon:[6,120],buffalo:[1,28],paddy:[11,60],fort:[128,110,1],sheep:[8,60],cane:[9,55],mill:[30,110],banana:[5,40,1],bullock:[3,40],vine:[8,50],onionshed:[7,60],onionrow:[7,30],laterite:[4,40,1],cotton:[7,40],factory:[24,90],wtank:[8,80],fboat:[3,12],mangorow:[9,50],crates:[3,20],deepmala:[4,30],cave:[62,60,1],strawrow:[9,40],poly:[14,60],stall:[5,14],flowers:[11,60,1],wada:[17,50],buruj:[19,45],palace:[42,70],chhatri:[5,50],bamboo:[3,45,1],chital:[8,30],tigers:[2,14],safari:[3,16]},Ri={lakepalace:[-105,-12],seafort:[300,90],trawler:[95,150],ghats:[-40,0]};for(let[w,tt,nt]of j.ex||[])for(let dt=0,It=tt>4&&si[w]?tt*Math.max(.5,g):tt,Tt=It*(.4+1.2*G())+G()|0;dt<Tt;dt++){let pt=si[w],xt=w==="turbine",At=Ri[w];if(At){if(w==="ghats"&&c)continue;let ot=A+G()*Hn,he=(w==="trawler"&&j.est&&G()<.5?-1:1)*At[0]+(At[1]?G()*At[1]*(w==="trawler"&&j.est?.5:1):0);if(oi(ot)>.02||Ei(ot,40)||w==="ghats"&&at.some(Kt=>Math.abs(Kt.s-ot)<x+30))continue;Es[w](M,Oe(_,ot,Ae?4.7-he:he,w==="ghats"?.2:-2.5-h,w==="ghats"||w==="lakepalace"?0:G()*6),G,nt);continue}if(pt){let ot=null;if(Ly.has(w)&&j.lag){for(let Mt=0;Mt<6&&!ot;Mt++){let wt=A+G()*Hn,Qt=(Ae?-1:1)*-(w==="mangrove"?31+G()*9:w==="salt"?178+G()*40:46+G()*26);oi(wt)<.02&&!Ei(wt,5)&&!at.some(pe=>Math.abs(pe.s-wt)<x+25)&&!(c&&Qt>-45)&&(ot=[wt,Qt])}if(!ot&&w!=="mangrove")continue}if(ot||(ot=Us(pt[0],pt[1])),!ot)continue;let he=vn(...ot);if(w==="fort"){if([-92,-46,46,92].some(wt=>oi(ot[0]+wt)>.02))continue;let Mt=Oe(_,ot[0],ot[1],he,0);Mt.gy=wt=>{let Qt=0,pe=1e9;for(let Fe=-60;Fe<=60;Fe+=5){let xe=oe(_,ot[0]+Fe*2,ot[1],0),be=(xe[0]-wt[0])**2+(xe[2]-wt[2])**2;be<pe&&(pe=be,Qt=ot[0]+Fe*2)}let we=oe(_,Qt,0,0),Pe=oe(_,Qt,1,0);return vn(Qt,(wt[0]-we[0])*(Pe[0]-we[0])+(wt[2]-we[2])*(Pe[2]-we[2]))},Es.fort(M,Mt,G,nt);continue}if(!pt[2]&&Math.abs(he-vn(ot[0],ot[1]+4))>1.8)continue;let Kt=w==="cane"||w==="tearow"||w==="niger"||w==="vine"||w==="cotton"||w==="onionrow"||w==="laterite"||w==="paddy"||w==="strawrow"||w==="poly";Es[w](M,Oe(_,ot[0],ot[1],w==="flamingo"&&j.lag?-1.8-h:he,Kt?(G()-.5)*.12:w==="cave"?ot[1]>0?Math.PI:0:w==="fort"?G()*.6:(G()-.5)*.3+(G()<.5?0:1.57)),G,nt);continue}let rt=Us(w==="rock"||w==="cow"||w==="camel"?1:w==="gopuram"||w==="dome"?14:xt?120:9,xt?240:w==="cow"?28:w==="rock"?70:60);if(!rt)continue;let Jt=vn(...rt);Math.abs(Jt-vn(rt[0],rt[1]+3))>2.4&&w!=="rock"||Es[w](M,Oe(_,rt[0],rt[1],Jt,xt?(G()-.5)*.5:w==="cow"||w==="camel"||w==="rock"?G()*6.28:G()<.5?0:1.57),G,nt)}for(let w of fe)w[0]>=A&&w[0]<R&&Es[w[2]](M,Oe(_,w[0],w[1],vn(w[0],w[1])-1),G);if(G()<Ue(K,"wf")&&!at.length){let w=A+20+G()*80;if(!oi(w)&&!Ei(w,40)){let tt=[200,170,145,120,100,86,74,62,52,42,34],nt=vn(w,200),dt=1.6+G()*1.6;for(let It=0;It<tt.length-1;It++){let Tt=vn(w,tt[It])+.5,pt=vn(w,tt[It+1])+.5;Tt-pt>Math.max(1.5,(tt[It]-tt[It+1])*.36)&&M.up(oe(_,w-dt,tt[It],Tt),oe(_,w+dt,tt[It],Tt),oe(_,w+dt*1.2,tt[It+1],pt),oe(_,w-dt*1.2,tt[It+1],pt),Q([.86,.93,.97],.9+G()*.12))}}}for(let w=0;w<j.tw*(e.saver?.5:1);w++){let tt=Us(12,260);tt&&Iy(M,yt,Oe(_,tt[0],tt[1],vn(...tt),(G()-.5)*.3),G)}if(j.ct){let w=t1[j.ct],tt=()=>w.f[0]+(G()*(w.f[1]-w.f[0]+1)|0);for(let nt of[1,0])for(let dt=c?1:0;dt<(e.saver||e.phone?2:3);dt++)for(let It=A+G()*8;It<R-6;){let Tt=9+G()*7,pt=It+Tt/2;if(It+=Tt+(G()<.35?8+G()*8:1.5),pt>R-3)break;let xt=9+G()*4,At=(h?[21,42,74]:[19,40,72])[dt]+G()*5,rt=c?An(pt):null,Jt=nt?-(At+17)-(c?14:0):c?rt.XR+24+At*.6+G()*6:At;if(G()<.1||oi(pt)>.02||Ei(pt,30)||jn.some(Kt=>Math.abs(Kt-pt)<Tt/2+8)||(!dt||c)&&at.some(Kt=>Math.abs(Kt.s-pt)<x+28))continue;let ot=Jt+(nt?-xt:xt),he=Math.min(vn(pt,Jt),vn(pt,ot));Math.abs(vn(pt,Jt)-vn(pt,ot))>5||e1(M,yt,Oe(_,pt,Jt,he),nt?-1:1,Tt,xt,Math.max(1,dt?tt():Math.min(6,tt())),w,G,0)}if(w.lm&&G()<.26){let nt=Us(w.lm==="gopuram"?10:36,60);(nt&&Math.abs(nt[1])>50||nt&&w.lm==="gopuram")&&Es[w.lm](M,Oe(_,nt[0],nt[1],vn(...nt),(G()-.5)*.3),G)}}if(j.cty&&!h&&!c&&!at.length&&!J.some(w=>w[1]+80>A&&w[0]-80<R))for(let w of[-31,13.2]){let tt=v("#b3a994");Ge(M,_,A,R,[w+.12,-1],[w+.12,1.1],tt,30),Ge(M,_,A,R,[w-.12,1.1],[w-.12,-1],tt,30),Ge(M,_,A,R,[w+.12,1.1],[w-.12,1.1],Q(tt,1.1),30)}_.T=_.T.map(([w,tt])=>{if(!Cs){let dt=new He;Es.rotor(dt),bn.push(Cs=dt.geo())}let nt=new Sn(Cs,mt);return nt.castShadow=!0,nt.position.set(w.x,w.y+63,w.z),nt.rotation.y=-Math.atan2(w.rz,w.rx),nt.userData.a=tt,_.g.add(nt),nt});{let w=new Sn(gt(M.geo()),mt);w.castShadow=w.receiveShadow=!0,_.g.add(w)}yt.empty||_.g.add(new Sn(gt(yt.geo()),St));let ht=(w,tt,nt)=>{let dt=gt(new $n);dt.setAttribute("position",new mn(w,3)),_.g.add(new tt(dt,nt))};ht(Rt,da,Et),bt.length&&!e.saver&&ht(bt,pa,Z),C.add(_.g),xs.set(y,_)}function Fo(y){C.remove(y.g);for(let _ of y.own){_.dispose();let A=Ht.indexOf(_);A>=0&&Ht.splice(A,1)}xs.delete(y.i)}function W(y,_){let A=Math.floor((y-U)/Hn),R=Math.floor((y+D)/Hn),M=Math.floor(y/Hn);for(let yt of[...xs.values()])(yt.i<A-1||yt.i>R+1)&&Fo(yt);for(let yt=0,Rt=0;yt<=R-M&&Rt<_;yt++)for(let bt of yt?[M+yt,M-yt]:[M])bt>=A&&bt<=R&&!xs.has(bt)&&Rt<_&&(vf(bt),Rt++)}let et=n.rake||null,jt=d?d.L:0,Vt=d?d.n:et?et.cars.length+1:16,Xt=et&&et.goods?c1:Hi,Ie=et&&et.goods?gy:ss,Ye=et&&et.goods?.64:fd,Le=et&&et.dual?qs*2+.02:qs,Be=et&&et.dual,Je=Be?7.03:5.53,an=Be?8.2:7.1,Se=c?(Ra[c.kind]||Ra.ord).L:d?Vt*jt+(Vt-1)*ss:et?Le+Ye-Ie+(Vt-1)*(Xt+Ie)+(et.rear?fd+qs:0):Vt*ns+(Vt-1)*Do,Ze=c?(Ra[c.kind]||Ra.ord).fl:et||d?ho:1.1,wn=n.livery&&n.livery.vb&&!et&&!d&&!c?2.2:c?.85:d?1.9:et?{hood:3.5,dual:2.25}[et.eng.k]||2.45:yi?Ai+Xn*.2:1.7,un=[],bn=[],ze=y=>(bn.push(y),y),vi=null,We=null,Mi=[],Nn=0,ei=!e.saver,Yn=[],_s=[],ji=new Vs({vertexColors:!0,roughness:.6,metalness:.2}),Is=et||d||c?[1,1,1]:gf(n.livery)(1-.285),Pn=Is[0]*.3+Is[1]*.59+Is[2]*.11,ui=!(n.livery&&n.livery.vb)&&!et&&!d&&!c&&(l?!!l.text:n.livery.wy2==null&&1-n.livery.wy-n.livery.wh>.36),ki=new Vs({map:et?ze(et.goods?(vi=yy(et.cars)).t:Ay(et.name)):ui?ze(Oy(Pn>.35?"#10204a":"#f6f8fb",l&&l.text)):null,transparent:!0,depthWrite:!1,roughness:.5});if(c)yf();else if(d)Zn();else if(et)di();else{let y=n.livery,_=y.vb&&(()=>{let j=e.saver||e.phone?2048:4096,at=ns/Xn*146,gt=22,vt=j/8,Bt=ee=>{let Re=ze(gs(j,vt,de=>{de.setTransform(j/at,0,0,vt/146,-(ee?gt:0)*j/at,-60*vt/146);let De=ee?[gt+(lo+1.5)/Xn*146,gt+at-1.8/Xn*146]:[1.8/Xn*146,at-1.8/Xn*146];y.pt(de,y,ee,(ee?gt:0)+at,De,1.44/Xn*146,ln=>ln)}));return Re.anisotropy=8,new Vs({vertexColors:!0,map:Re,roughness:.42,metalness:.08})},le=ze(gs(1024,256,ee=>{ee.fillStyle=y.txt,ee.textAlign="center",ee.textBaseline="alphabetic",ee.font='700 128px "Nirmala UI","Noto Sans Devanagari",sans-serif',ee.fillText("\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924",256,140,500),ee.font=`600 54px ${Da}`,ee.fillText("E X P R E S S",256,212,470),ee.fillStyle="#f4f1ec",ee.beginPath(),ee.arc(640,128,124,0,7),ee.fill(),ee.fillStyle="#26272b",ee.setTransform(7.3,0,0,7.3,640-372*7.3,128-122*7.3),ee.fill(new Path2D("M362 125q4-9 12-7l7-2 1 8-3 5h-14z")),ee.setTransform(1,0,0,1,0,0);for(let[Re,de]of[["#c8372b",60],["#f5d58a",34]])ee.fillStyle=Re,ee.beginPath(),ee.arc(896,192,de,0,7),ee.fill();ee.fillStyle="#0a0d10",ee.fillRect(768,0,256,64),ee.fillStyle="#ffb03a",ee.font=`700 50px ${Da}`,ee.fillText("22225",896,50)}));return le.anisotropy=8,{a:Bt(!0),c:Bt(!1),s:new Vs({map:le,transparent:!0,depthWrite:!1,roughness:.5,side:Zi,emissive:"#ffffff",emissiveMap:le,emissiveIntensity:.12})}})(),A=j=>{let at=j.geo(),gt=[];for(let vt=0;vt<j.p.length;vt+=3)gt.push(tn((j.p[vt+2]+ns/2)/ns),tn((j.p[vt+1]-Ai)/Xn,.002,.998));return at.setAttribute("uv",new mn(gt,2)),ze(at)},R=j=>{let at=new $n,gt=[],vt=[],Bt=[];for(let le of j)gt.push(le[0],le[1],le[2]),vt.push(le[3],le[4],le[5]),Bt.push(le[6],le[7]);for(let[le,ee,Re]of[["position",gt,3],["normal",vt,3],["uv",Bt,2]])at.setAttribute(le,new mn(ee,Re));return ze(at)},M=(j,at)=>{let gt=(vt,Bt,le)=>vt.empty?null:[ze(vt.geo()),Bt,le];return{m:[at?[A(j.body),at,1]:gt(j.body,_t,1),gt(j.det,_t,0),gt(j.gls,Ft,0),gt(j.glow,Pt,-1),j.stk.length?[R(j.stk),_.s,-1]:null,j.led.length?[ze(ld(j.led,.024)),lt,-1]:null,ui&&j.name.length?[ze(ld([1,-1].map(vt=>[vt,j.name[0][0],j.name[0][1],Ai+.24*Xn,Ai+.33*Xn]),.012)),ki,-1]:null].filter(Boolean),r:ze(j.doorR.geo()),l:ze(j.doorL.geo()),h:j.lamp.empty?null:ze(j.lamp.geo()),t:j.tail.empty?null:ze(j.tail.geo()),bg:j.bg,dz:j.dz}},yt=M(J0(n.livery,!0,ei),_&&_.a),Rt=M(J0(n.livery,!1,ei),_&&_.c),bt=ze(hd().geo()),G=ze(py(ei).geo()),K=ze(new us(3.2,ns-2));K.rotateX(-Math.PI/2);for(let j=0;j<Vt;j++){let at=j===Vt-1,gt=j===0||at?yt:Rt,vt=new li,Bt=new li,le=(De,ln,xn)=>{let Un=new Sn(De,ln);return Un.castShadow=xn>0,Un.receiveShadow=xn>=0,Bt.add(Un),Un};for(let De of gt.m)le(...De);let ee=le(gt.r,_t,1),Re=le(gt.l,_t,1);if(gt.h&&le(gt.h,j?zt:Dt,-1),gt.t&&le(gt.t,j?zt:Ut,-1),(j===2||j===5)&&le(bt,_t,1),at&&(Bt.rotation.y=Math.PI),vt.add(Bt),!at){let De=new Sn(G,_t);De.castShadow=De.receiveShadow=!0,De.position.z=ns/2+Do/2,vt.add(De)}for(let De of[-3.5,3.5]){let ln=new Sn(K,ct);ln.position.set(De,-.12,0),vt.add(ln)}C.add(vt);let de={g:vt,d:at?ee:Re,off:Se/2-ns/2-j*(ns+Do)};un.push(de);for(let De of gt.bg)Yn.push({c:de,z:at?-De:De,ax:[-Ys,Ys],k:1});for(let De of gt.dz)_s.push(de.off-(at?-De:De))}}function Zn(){let y=d,_={},A=ze($0(ei).geo()),R=ze(hd("#8a3a30").geo()),M=ze(new us(3.2,jt-2)),yt=Vt-1;M.rotateX(-Math.PI/2);for(let Rt=0;Rt<Vt;Rt++){let bt=Rt===0?-1:Rt===yt?1:0,G=y.dz?!1:y.me?Rt===1||Vt>3&&Rt===Vt-2:Rt%3===1,K=bt+"|"+(G?1:0)+"|"+(bt?0:Rt%2),j=new li,at=(Bt,le,ee)=>{let Re=new Sn(Bt,le);return Re.castShadow=ee>0,Re.receiveShadow=ee>=0,j.add(Re),Re},gt=_[K]||(_[K]=(()=>{let Bt=by(y,bt,ei,G,Rt+2),le=ee=>ee.empty?null:ze(ee.geo());return{...Bt,G:[[le(Bt.body),_t,1],[le(Bt.det),_t,0],[le(Bt.gls),Ft,0],[le(Bt.glow),Pt,-1],[le(Bt.lamp),bt<0?Dt:Ut,-1],[le(Bt.tail),bt>0?zt:Ut,-1]].filter(ee=>ee[0]),A:le(Bt.lA),B2:le(Bt.lB)}})());for(let Bt of gt.G)at(...Bt);if(gt.ledP){let Bt=new $n,le=[];for(let ee of[0,1,2,0,2,3])le.push(...gt.ledP[ee]);Bt.setAttribute("position",new mn(le,3)),Bt.setAttribute("uv",new mn([0,0,1,0,1,1,0,0,1,1,0,1],2)),at(ze(Bt),lt,-1)}G&&at(R,_t,1),Rt<yt&&(at(A,_t,1).position.z=jt/2+ss/2);for(let Bt of[-3.5,3.5])at(M,ct,-1).position.set(Bt,-.12,0);let vt={g:j,off:Se/2-jt/2-Rt*(jt+ss),sl:gt.A?[at(gt.A,_t,0),at(gt.B2,_t,0)]:null};C.add(j),un.push(vt);for(let Bt of gt.bg)Yn.push({c:vt,z:Bt,ax:[-Ys,Ys],k:1});for(let Bt of gt.DC)_s.push(vt.off-Bt)}}function di(){let y={},_=ze(new us(3.2,Hi-2)),A=ze($0(ei).geo()),R=(bt,G,K,j)=>{let at=new Sn(G,K);return at.castShadow=j>0,at.receiveShadow=j>=0,bt.add(at),at},M=(bt,G,K)=>{for(let[j,at,gt]of K)if(j&&!j.empty){let vt=G+K.indexOf(K.find(Bt=>Bt[0]===j));R(bt,y[vt]||(y[vt]=ze(j.geo())),at,gt)}};_.rotateX(-Math.PI/2);let yt=Sy(et.eng,ei);for(let bt of et.rear?[0,1]:Be?[0,2]:[0]){let G=new li,K=G;if(bt===1&&(G.rotation.y=Math.PI),M(K,"e",[[yt.body,_t,1],[yt.det,_t,1],[yt.gls,Ft,0],[yt.lamp,bt?Ut:Dt,-1],[yt.tail,bt===1?zt:Ut,-1],[yt.lampB,Ut,-1]]),yt.elec){let gt=ze(hd("#b8362a",Je).geo()),vt=R(K,gt,_t,1);vt.position.z=qs/2-4.2;{let Bt=new He,le=v("#b8362a"),ee=is+co;Bt.box(ut,-.75,.75,ee-.05,ee+.2,-.9,.9,le);for(let Re of[-.45,.45])Bt.box(ut,Re-.05,Re+.05,ee+.24,ee+.32,-.8,.75,le),Bt.box(ut,Re-.03,Re+.03,ee+.34,ee+.4,-.75,.4,le);for(let Re of[-.15,.15])Bt.box(ut,-.9,.9,ee+.42,ee+.48,Re-.05,Re+.05,le);R(K,ze(Bt.geo()),_t,1).position.z=-qs/2+4.2}}let j=new li;j.add(G),C.add(j);let at={g:j,off:bt===1?qs/2-Se/2:Se/2-qs/2-(bt?qs+.02:0),h:8};un.push(at);for(let gt of yt.bg)Yn.push({c:at,z:gt,ax:[-Pa,0,Pa],k:gd/pr,e:1})}if(et.goods){et.cars.forEach((bt,G)=>{let K=_y(bt,ei,G===et.cars.length-1),j=new li,at=vy(K.mk,vi.at);M(j,"w"+G,[[K.body,_t,1],[K.det,_t,1],[K.gls,Ft,0],[K.glow,Pt,-1],[K.tail,zt,-1]]),at&&R(j,ze(at),ki,-1);let gt={g:j,off:Se/2-Le-Ye-Xt/2-G*(Xt+Ie)};C.add(j),un.push(gt);for(let vt of K.bg)Yn.push({c:gt,z:vt,ax:[-mf,mf],k:1})});return}let Rt={};et.cars.forEach((bt,G)=>{let K=G===et.cars.length-1,j=K&&!et.rear,at=G%2,gt=bt.id+(j?"L":"")+(bt.van?"":at),vt=Rt[gt]||(Rt[gt]=my(bt,ei,j,G+3)),Bt=new li;if(M(Bt,"c"+gt,[[vt.body,_t,1],[vt.det,_t,0],[vt.gls,Ft,0],[vt.glow,Pt,-1],[vt.tail,zt,-1]]),vt.name.length){let ee="n"+vt.ny;R(Bt,y[ee]||(y[ee]=ze(ld([1,-1].map(Re=>[Re,...vt.name[0],...vt.ny]),0,pf+.02))),ki,-1)}K||(R(Bt,A,_t,1).position.z=Hi/2+ss/2);for(let ee of[-3.5,3.5])R(Bt,_,ct,-1).position.set(ee,-.12,0);let le={g:Bt,off:Se/2-qs-fd-Hi/2-G*(Hi+ss),leaf:[]};if(vt.leaf){let ee="l"+gt;y[ee]=y[ee]||ze(vt.leaf.geo());for(let Re of vt.DD){let de=R(Bt,y[ee],_t,0);de.position.set(-pf+.06,0,Re-Nr),le.leaf.push(de)}}C.add(Bt),un.push(le);for(let ee of vt.bg)Yn.push({c:le,z:ee,ax:[-Ys,Ys],k:1});for(let ee of vt.DD)_s.push(le.off-ee)})}let Ki=new cr(ze((et&&et.goods?xy:dy)(ei).geo()),ji,Math.max(1,Yn.filter(y=>!y.e).length)),uo=et?new cr(ze(wy(ei).geo()),ji,et.rear||Be?4:2):null,Zc=new cr(ze(uy(ei?28:14).geo()),ji,Math.max(1,Yn.reduce((y,_)=>y+_.ax.length,0))),ni=new In,bi=new In,Mf=0;for(let y of[Ki,Zc,uo])y&&(y.frustumCulled=!1,y.receiveShadow=!0,C.add(y),bn.push(y));c&&(Ki.visible=Zc.visible=!1),bn.push(ji,ki,Ft,lt,Ut,Gt,Yt);let u1=()=>{let y=t&&(t.halt>=0||t.red||t.kmh<Li*3.6/(Ct/1e3)-4);Gt.color.set(y?"#ff2a20":"#7a1512")};function d1(y){y>0&&y<20&&(Mf=(Mf+Math.min(y/pr,.42))%6.2832);let _=0,A=0,R=0;if(We){Nn+=tn(y,-.2,.2),Mi.forEach((M,yt)=>{let Rt=M.c.g.rotation.y,bt=Math.sin(Rt),G=Math.cos(Rt),K=M.c.g.position;bi.makeRotationX(-(Nn/M.r)%6.2832).scale({x:M.w,y:M.r*2,z:M.r*2}),ni.makeRotationY(Rt).setPosition(K.x+G*M.x+bt*M.z,M.r,K.z-bt*M.x+G*M.z).multiply(bi),We.setMatrixAt(yt,ni)}),We.instanceMatrix.needsUpdate=!0;return}for(let M of Yn){let yt=M.c.g.rotation.y,Rt=Math.sin(yt),bt=Math.cos(yt),G=M.c.g.position;ni.makeRotationY(yt).setPosition(G.x+Rt*M.z,0,G.z+bt*M.z),M.e?uo.setMatrixAt(R++,ni):Ki.setMatrixAt(A++,ni),bi.makeRotationX(-Mf),M.k!==1&&bi.scale({x:1,y:M.k,z:M.k});for(let K of M.ax){let j=M.z+K;ni.makeRotationY(yt).setPosition(G.x+Rt*j,pr*M.k,G.z+bt*j).multiply(bi),Zc.setMatrixAt(_++,ni)}}uo&&(uo.instanceMatrix.needsUpdate=!0),Ki.instanceMatrix.needsUpdate=Zc.instanceMatrix.needsUpdate=!0}let bf=3.4,Jc=[],Ua=()=>Math.max(1,Jc.length);{let y=Math.max(1,Math.ceil(_s.length/(e.saver?14:34)));for(let _=0;_<_s.length;_+=y)for(let A=0;A<7;A++)Jc.push([_,A])}let mr=y=>{let _=new He;return y(_),ze(_.geo())},gr=[1,1,1],_d=new ps({vertexColors:!0}),as=(y,_)=>{let A=new cr(y,_d,_);return A.frustumCulled=!1,A.castShadow=!e.saver,A.visible=!1,A.setColorAt(0,new nn),C.add(A),bn.push(A),A},Fa=as(mr(y=>{y.box(ut,-.2,.2,.8,1.4,-.12,.12,gr),y.box(ut,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5])}),Ua()),Oa=as(mr(y=>{Vn(y,0,0,1.46,1.66,.105,8,gr),Vn(y,0,.02,1.6,1.73,.115,8,[.09,.07,.07])}),Ua()),Oo=as(mr(y=>y.box(ut,-.075,.075,-.8,.02,-.085,.085,gr)),Ua()*2),Bo=as(mr(y=>{y.box(ut,-.05,.05,-.56,0,-.06,.06,gr)}),Ua()*2),Ba=as(mr(y=>{y.box(ut,-.17,.17,.1,.62,-.11,.11,gr),y.box(ut,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4])}),Ua()),yd=[Fa,Oa,Oo,Bo,Ba];bn.push(_d);let Sf=as(mr(y=>{y.box(ut,-.21,.21,0,.62,-.13,.13,gr),y.box(ut,-.06,.06,.6,.68,-.06,.06,[.7,.6,.5])}),60),wf=as(mr(y=>{Vn(y,0,0,.66,.88,.105,8,gr),Vn(y,0,.02,.82,.93,.115,8,[.09,.07,.07])}),60),Af=as(mr(y=>{y.box(ut,-.19,.19,-.06,.08,-.5,.05,gr),y.box(ut,-.17,.17,-.5,0,-.55,-.4,gr)}),60),$c=[Sf,wf,Af],vd=-1,ka=new In,jc=new In;function p1(){let y=gn===5&&!(et&&et.goods);for(let j of $c)j.visible=y;if(!y)return;let _=Qs,A=c?Se/2-2.4:(d?jt:et?Xt:ns)/2-1.6,R=ol-1.2,M=c?[-(ys-.45),-(ys-1),ys-1,ys-.45]:[-(ys-.45),-(ys-1),ys-1.05,ys-.5],yt=Ls*(ys-.5),Rt=0;_.g.updateMatrixWorld();let bt=new nn,G=j=>{let at=v(j);return bt.setRGB(at[0],at[1],at[2])},K=vd!==un.indexOf(_);for(let j=-A+.8;j<A-.4&&Rt<60;j+=1.7)for(let at of M){if(Rt>=60)break;let gt=Bt=>je(Rt*13+(j*10|0)+un.indexOf(_)*101,Bt);if(Math.abs(j-$a)<1&&Math.sign(at)===Math.sign(yt)||gt(1)<.18){for(let Bt of $c)Bt.setMatrixAt(Rt,$s);Rt++;continue}K&&(Sf.setColorAt(Rt,G(ti[gt(2)*ti.length|0])),wf.setColorAt(Rt,G(Pi[gt(3)*Pi.length|0])),Af.setColorAt(Rt,G(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][gt(4)*4|0])));let vt=Math.sin(Xi*(.6+gt(5))+Rt)*.04;jc.makeRotationY(Math.PI+(gt(6)-.5)*.3).setPosition(at,R,j),ka.multiplyMatrices(_.g.matrixWorld,jc),Sf.setMatrixAt(Rt,ka),Af.setMatrixAt(Rt,ka),jc.makeRotationX(vt),ka.multiply(jc),wf.setMatrixAt(Rt,ka),Rt++}for(;Rt<60;Rt++)for(let j of $c)j.setMatrixAt(Rt,$s);vd=un.indexOf(_);for(let j of $c)j.instanceMatrix.needsUpdate=!0,K&&(j.instanceColor.needsUpdate=!0)}let Br=c?.16:.82,pi={i:-1,ti:-1e3,T:0},Qi=new In,$s=new In().makeScale(0,0,0),Tf=-1;function m1(y){if(t.halt>=0||t.done){let G=t.done?t.st.length-1:t.halt,K=t.done?1e3:t.wait?t.wait*3600:60;pi.i!==G||!pi.in?pi={i:G,ti:t.done?Li>1?0:1e3:K-t.left*3600,T:K,in:1}:pi.ti=t.done?pi.ti+y:K-t.left*3600}else{pi.in=0;let G=-1,K=520;H.forEach((j,at)=>{let gt=Math.abs(j.s-Xe);gt<K&&(!t.stops||t.stops[at])&&(K=gt,G=at)}),G!==pi.i?pi={i:G,ti:G>=0&&H[G].s<Xe-2?1e3:-1e3,T:60}:pi.ti>-999&&(pi.ti+=y)}let _=Jc.length>0&&pi.i>=0&&Math.abs(H[pi.i].s-Xe)<520&&gn!==3&&!(c&&Wi(H[pi.i])==="toll");for(let G of yd)G.visible=_;if(!_)return;let A=pi.i,R=H[A].s,M=pi.ti,yt=Tf!==A,Rt=new nn,bt=G=>{let K=v(G);return Rt.setRGB(K[0],K[1],K[2])};Jc.forEach(([G,K],j)=>{let at=si=>je(A*131+G*17+K*5,si),gt=H.length-1,vt=A===0?0:A===gt?4+Math.floor(je(A*7+G,3)*4):1+Math.floor(je(A*7+G,3)*3),Bt=A===gt?0:A===0?4+Math.floor(je(A*5+G,8)*4):1+Math.floor(je(A*5+G,8)*4),le=A===gt?!0:A===0?!1:K<3,ee=A===0||A===gt||le?K:K-3,Re=tn((pi.T-bf-4)/(1+vt+Bt*1.1+1),.25,1),de=ro(R,_s[G]),De=je(A,G)<.5?1:-1;if(yt){Fa.setColorAt(j,bt(ti[at(1)*ti.length|0])),Oa.setColorAt(j,bt(Pi[at(2)*Pi.length|0]));let si=bt(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][at(3)*4|0]);Oo.setColorAt(j*2,si),Oo.setColorAt(j*2+1,si);let Ri=bt(ti[at(1)*ti.length|0]).multiplyScalar(.88);Bo.setColorAt(j*2,Ri),Bo.setColorAt(j*2+1,Ri),Ba.setColorAt(j,bt(["#1f2a38","#7a2e2e","#2f5d50","#5b4a7a"][at(4)*4|0]))}let ln=si=>{if(le){if(ee>=vt)return null;let It=si-bf-.3-ee*Re;if(It<0)return null;let Tt=R-(c?14:18)+(at(5)-.5)*9,pt=-3.7-at(6)*.6,xt=1.15+at(7)*.4;if(It<1){let Mt=It;return[de+(at(8)-.5)*.3,Nt(-1,-2.7,Mt),Mt<.42?Ze:Br]}let At=2.2/xt,rt=It-1;if(rt<At){let Mt=rt/At;return[Nt(de,de+Math.sign(Tt-de)*1.4,Mt),Nt(-2.7,pt,Mt),Br]}let Jt=de+Math.sign(Tt-de)*1.4,ot=Math.abs(Tt-Jt),he=(rt-At)*xt;if(he<ot)return[Jt+Math.sign(Tt-Jt)*he,pt,Br];let Kt=he-ot;return Kt<5?[Tt,pt-Kt,Br]:null}if(ee>=Bt)return null;let Ri=(si-bf-.3-(vt+.4)*Re)/(1.1*Re),ht=Ri<=0?0:Math.floor(Ri)+hn(0,.5,Ri%1),w=It=>[de+De*(.75+It*.68),-2.75-It%2*.1,Br],tt=ee-Math.min(ht,ee);if(Ri>ee){let It=Ri-ee;if(It>=1)return null;let Tt=w(0);return It<.45?[Nt(Tt[0],de,It/.45),Nt(Tt[1],-2.45,It/.45),Br]:[de,Nt(-2.45,-.9,(It-.45)/.55),It>.62?Ze:Br]}let nt=hn(-3,2.2,si),dt=w(tt);return[Nt(de+(at(9)-.5)*5,dt[0],nt),Nt(-3.1-at(10)*1.5,dt[1],nt),Br]},xn=ln(M);if(!xn||Math.abs(xn[0]-Xe)>420){for(let si of[Fa,Oa,Ba])si.setMatrixAt(j,$s);for(let si of[Oo,Bo])si.setMatrixAt(j*2,$s),si.setMatrixAt(j*2+1,$s);return}let Un=ln(M+.12),Fn=Tn(xn[0],xn[1],xn[2]+un[0].g.position.y*0),kn=Un&&Tn(Un[0],Un[1],0),On=kn?Math.hypot(kn.x-Fn.x,kn.z-Fn.z)/.12:1,Ns=On>.15,ci=.9+at(11)*.16,Us=kn&&Ns?Math.atan2(kn.x-Fn.x,kn.z-Fn.z):Math.PI/2+(M<-2?(at(12)-.5)*2.4:0),_o=Ns?Math.sin(Xi*7.5+j)*.5:0;ni.makeRotationY(Us).scale({x:ci,y:ci,z:ci}).setPosition(Fn.x,Fn.y,Fn.z),Fa.setMatrixAt(j,ni),Oa.setMatrixAt(j,ni);for(let si of[0,1]){let Ri=si?-1:1;bi.makeRotationX(_o*Ri).setPosition(Ri*.1,.8,0),Qi.multiplyMatrices(ni,bi),Oo.setMatrixAt(j*2+si,Qi),bi.makeRotationX(-_o*Ri*.8).setPosition(Ri*.255,1.37,0),Qi.multiplyMatrices(ni,bi),Bo.setMatrixAt(j*2+si,Qi)}at(13)<.5?(bi.makeTranslation(.36,0,Ns?-.25:0),Qi.multiplyMatrices(ni,bi),Ba.setMatrixAt(j,Qi)):Ba.setMatrixAt(j,$s)}),Tf=A;for(let G of yd)G.instanceMatrix.needsUpdate=!0,yt&&(G.instanceColor.needsUpdate=!0)}let Kc=c?e.saver?12:30:0,Qc=c?e.saver?8:16:0,ko=h?0:e.saver?16:34,za=c||ko>0,zo=Math.max(1,Kc+Qc+ko),tl=za?as(Fa.geometry,zo):null,el=za?as(Oa.geometry,zo):null,nl=za?as(Oo.geometry,zo*2):null,Ga=za?as(Bo.geometry,zo*2):null,Va=za?as(mr(y=>{y.box(ut,-.09,.09,-.02,.02,-.09,.09,[.95,.95,.92]),y.box(ut,-.06,.06,.02,.09,-.06,.06,[.85,.58,.2])}),zo):null,Ef=[tl,el,nl,Ga,Va],Md=!1,bd=(y,_)=>!(An(y).ty!=="city"||Ei(y,10)||oi(y)>.02);function Sd(){let y=gn!==3||e.saver===!1;for(let G of Ef)G.visible=y;if(!y)return;let _=new nn,A=G=>{let K=v(G);return _.setRGB(K[0],K[1],K[2])},R=["#2b3240","#3d3a36","#4a5568","#6a3a4a"],M=G=>{for(let K of[tl,el,Va])K.setMatrixAt(G,$s);for(let K of[nl,Ga])K.setMatrixAt(G*2,$s),K.setMatrixAt(G*2+1,$s)},yt=(G,K,j,at,gt,vt,Bt)=>{let le=Ks(K,j,at),ee=.9+je(G,61)*.16,Re=vt>2,de=Re?11:7.2,De=vt?Math.sin(Xi*de+G*1.7)*(Re?.95:.5):0,ln=Re?Math.abs(Math.sin(Xi*de+G*1.7))*.09:0,xn=Ia(K);ni.makeRotationY(gt==null?0:gt+Math.atan2(xn,-1)-Math.PI).scale({x:ee,y:ee,z:ee}).setPosition(le.x,le.y+ln,le.z),tl.setMatrixAt(G,ni),el.setMatrixAt(G,ni);let Un=Bt?hn(-.2,.7,Math.sin(Xi*1.5+G*2.3)):0;for(let Fn of[0,1]){let kn=Fn?-1:1;if(bi.makeRotationX(De*kn).setPosition(kn*.1,.8,0),Qi.multiplyMatrices(ni,bi),nl.setMatrixAt(G*2+Fn,Qi),Bt&&!Fn){let On=-.95-Un*1.15;bi.makeRotationX(On).scale({x:1,y:.72,z:1}).setPosition(.2,1.36,.03),Qi.multiplyMatrices(ni,bi),Ga.setMatrixAt(G*2,Qi),bi.makeTranslation(.2,1.36-Math.cos(On)*.4+.03,.03-Math.sin(On)*.4),Qi.multiplyMatrices(ni,bi),Va.setMatrixAt(G,Qi)}else bi.makeRotationX(Re?-.9-De*kn*.8:Bt?-.75:-De*kn*.8).setPosition(kn*.255,1.37,0),Qi.multiplyMatrices(ni,bi),Ga.setMatrixAt(G*2+Fn,Qi)}Bt||Va.setMatrixAt(G,$s)};if(!Md){Md=!0;for(let G=0;G<zo;G++){let K=j=>je(G*97+31,j);tl.setColorAt(G,A(ti[K(1)*ti.length|0])),el.setColorAt(G,A(Pi[K(2)*Pi.length|0])),Va.setColorAt(G,_.setRGB(1,1,1));for(let j of[0,1])nl.setColorAt(G*2+j,A(R[K(3)*4|0])),Ga.setColorAt(G*2+j,A(ti[K(1)*ti.length|0]).multiplyScalar(.88))}for(let G of Ef)G.instanceColor.needsUpdate=!0}let Rt=210;for(let G=0;G<Kc;G++){let K=De=>je(G*53+11,De),j=G%6===5,at=G%6===2,gt=K(1)<.5?1:-1,vt=j?2.7+K(2)*.8:1.05+K(2)*.5,Bt=Xe-70+((K(3)*Rt+gt*vt*Xi-Xe)%Rt+Rt)%Rt,le=K(4)<.55;if(!bd(Bt)){M(G);continue}let ee=An(Bt),Re=le?ee.XL-.5-K(5)*.85:ee.XR+.5+K(5)*.85,de=.17;if(le){let De=0;for(let ln of H)Wi(ln)==="bus"&&(De=Math.max(De,hn(x+16,x,Math.abs(ln.s-Bt))));De>0&&(Re=Nt(Re,-8.3,De),Re<ee.XL-3&&(de=De>=1?.16:-.06))}yt(G,Bt,Re,de,gt>0?0:Math.PI,vt,at)}let bt=Math.round(Xe/uf);for(let G=0;G<Qc/4;G++){let K=bt-1+G,j=s1(K),at=(K%4+4)%4;for(let gt=0;gt<4;gt++){let vt=Kc+(at*4+gt)%Qc;if(!j||!bd(j.s)||j.l&&H.some(de=>Math.abs(de.s-j.s)<x+16)||H.some(de=>Wi(de)==="toll"&&Math.abs(de.s-j.s)<70)){M(vt);continue}let Bt=An(j.s),le=j.l?-1:1,ee=j.l?Bt.XL:Bt.XR,Re=j.l?Math.PI/2:-Math.PI/2;gt===0?yt(vt,j.s,ee+le*3.35,0,-Re,0,1):yt(vt,j.s+(gt-2)*.95,ee+le*(1.55+je(K,gt+50)*.25),.17,Re+(gt-2)*.45*le,0,1)}}{let G=Kc+Qc,K=null,j=600;for(let gt of H.concat(me))if(c?Wi(gt)!=="toll":gt.tp!=="small"){let vt=Math.abs(gt.s-Xe);vt<j&&(j=vt,K=gt)}let at=G;if(K&&!h)for(let gt of Te(K)){if(at+4>G+ko)break;yt(at++,gt.q,gt.x-.8,gt.y,-Math.PI/2,0,1);for(let vt=0;vt<3;vt++)yt(at,gt.q+(vt-1)*.95,gt.x+1.55+je(at,9)*.35,gt.y,Math.PI/2+(vt-1)*.45,0,1),at++}if(K&&!c&&!h){let gt=ce[K.tp],vt=K.ph||x;for(;at<G+ko;at++){let Bt=Un=>je(at*29+(K.s|0),Un),le=gt[Bt(1)*gt.length|0],ee=vt*1.6,Re=1+Bt(2)*.5,de=(Bt(3)*2*ee+Re*Xi)%(2*ee),De=de<ee?de:2*ee-de,ln=K.s<1?K.s+5+De*.55:K.s-vt*.8+De,xn=Nt(le[0]+.8,le[1]-1.3,Bt(4));if(le[0]<0&&ln>K.s+84&&K.s>=1){M(at);continue}yt(at,ln,xn,.82,de<ee?0:Math.PI,Re,0)}}for(;at<G+ko;at++)M(at)}for(let G of Ef)G.instanceMatrix.needsUpdate=!0}let Ha=[],g1=7;if(c){let y=new ps({vertexColors:!0});bn.push(y);let _={city:["auto","car","scoot","car","bus","van","scoot","car"],x:["car","truck","car","jeep","bus","truck","car","van"],v:["car","scoot","jeep","truck","auto","bus","scoot","van"]},A=e.saver?8:22,R=c.kind==="city"||c.kind==="ecity";for(let M=0;M<A+3;M++){let yt=0,Rt=()=>je(M*13+7+g1,++yt),bt=M>=A?_.x:R?_.city:M%3?_.x:_.v,G=bt[M%8],K=new He,j=Wc(K,{...ut},Rt,G),at=new li,gt=new Sn(ze(K.geo()),y),vt=new He,Bt=new He;gt.castShadow=!0,at.add(gt);for(let Re of j[1]?[j[1],-j[1]]:[0])vt.box(ut,j[0],j[0]+.03,j[2],j[2]+.14,Re-.12,Re+.12,[1,1,1]);at.add(new Sn(ze(vt.geo()),Dt)),C.add(at);let le=M>=A,ee=le||M%5>2;Ha.push({m:at,ty:G,own:le?M-A+1:0,fw:ee,j:M%3+(M%7===3?1:0),v:(ee?1:-1)*((G==="auto"||G==="scoot"?9:G==="truck"||G==="bus"?13:18)+je(M,4)*5),q:je(M,9)*700,gap:0})}}else if(n.metro){let y=new ps({vertexColors:!0}),_=A=>{let R=0;return()=>je(A*13+7,++R)};bn.push(y);for(let A=0;A<(e.saver?8:18);A++){let R=new He;n1(R,{...ut},_(A));let M=new Sn(ze(R.geo()),y),yt=A%2===0;M.castShadow=!0,C.add(M),Ha.push({m:M,x:(yt?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(A>>1)%3],v:(yt?1:-1)*(8+je(A,4)*6),q:je(A,9)*640})}}function x1(y){let _=Go&&t.jam,A=t.halt>=0||t.done||Li<1.5;_1(y);for(let R of Ha){let M,yt;if(R.own){if(_){R.m.visible=!1,R.gap=420,R.back=220;continue}R.own===3&&(R.back=Math.max(0,(R.back||0)-5*y));let G=[0,62,128,-70][R.own]+18*Math.sin(Xi*.045+R.own*2);R.own<3?(R.gap=tn(R.gap+(A?10:-3)*y,0,420),M=Se/2+G+R.gap):M=-Se/2+G-(R.back||0),yt=0;let K=An(Xe+M);if(R.gap>300||R.own===3&&zr()>.2||K.A===Lo.kaccha){R.m.visible=!1;continue}}else{if(R.cv==null&&(R.cv=R.v),R.q+=R.cv*y,M=((R.q-Xe)%700+700)%700-240,_&&(M>_.x*Ct-8&&M<po+30||M<8-_.y*Ct&&M>-mo-30||!R.fw&&Xe+M>_.a*Ct-40&&Xe+M<_.b*Ct+po)?R.hid=1:Math.abs(M)>200&&(R.hid=0),R.hid){R.m.visible=!1;continue}let G=An(Xe+M),K=G.A.n;if(/auto|scoot/.test(R.ty)&&!/city|state|pukka|single|semi|nh2|kaccha/.test(G.ty)||R.fw&&(K<2||G.t>.2)||!R.fw&&R.j>=K){R.m.visible=!1;continue}(R.k==null||R.k>=K)&&(R.k=R.fw?1+R.j%(K-1):R.j),yt=R.fw?G.L+G.w*(R.k+.5):G.OL+G.w*(K-1-R.k+.5),R.xo=R.xo==null||Math.abs(R.xo-yt)>6?yt:R.xo+tn(yt-R.xo,-1.7*y,1.7*y),yt=R.xo,R.dd=M,R.n=K,R.lw=G.w,R.lL=R.fw?G.L:G.OL}let Rt=Ks(Xe+M,yt,0),bt=Ks(Xe+M+4,yt,0);R.m.visible=!0,R.m.position.copy(Rt),R.m.rotation.y=Math.atan2(-(bt.z-Rt.z),bt.x-Rt.x)+(R.fw?0:Math.PI)}}let Wa={truck:10,bus:12,van:5,jeep:4.6,car:4.6,auto:3,scoot:2.2};function _1(y){let _=Ha.filter(M=>!M.own&&M.m.visible&&M.dd!=null&&M.xo!=null);for(let M of _){let yt=Math.sign(M.v)||1,Rt=Math.abs(M.v),bt=Wa[M.ty]||5,G=bt/2+6+Rt*.8,K=null,j=1e9;for(let gt of _)if(gt!==M&&gt.fw===M.fw&&Math.abs(gt.xo-M.xo)<1.9){let vt=(gt.dd-M.dd)*yt-(Wa[gt.ty]||5)/2;vt>-bt/2&&vt<j&&(j=vt,K=gt)}if(M.fw&&yt>0&&Math.abs(M.xo-Wt)<1.9){let gt=-M.dd-Se/2;gt>-bt/2&&gt<j&&(j=gt,K={cv:Li,us:1})}let at=K?Math.abs(K.cv):Rt;if(K&&j<G*1.8&&at<Rt-.4&&M.n>1&&!M.chg){let gt=vt=>M.fw?M.lL+M.lw*(vt+.5):M.lL+M.lw*(M.n-1-vt+.5);for(let vt of[M.k+1,M.k-1]){if(vt<0||vt>=M.n)continue;let Bt=gt(vt),le=!_.some(ee=>ee!==M&&ee.fw===M.fw&&Math.abs(ee.xo-Bt)<1.9&&(ee.dd-M.dd)*yt>-bt-8&&(ee.dd-M.dd)*yt<G+10);if(le&&M.fw&&Math.abs(Bt-Wt)<1.9&&Math.abs(M.dd)<Se/2+bt+10&&(le=!1),le){M.k=vt,M.chg=3;break}}}M.chg&&(M.chg=Math.max(0,M.chg-y)),M.cv=yt*(K&&j<G?Math.max(0,Math.min(Rt,at*(j<G*.45?.5:.95))):Math.min(Rt,Math.abs(M.cv||0)+2.5*y))}let A=An(Xe);if(A.A.n<2||zr()>.05)ie=0;else{let M=_.find(bt=>bt.fw&&Math.abs(bt.xo-Wt)<1.9&&bt.dd>Se/2&&bt.dd<Se/2+45&&bt.cv<Li-1),yt=bt=>!_.some(G=>G.fw&&Math.abs(G.xo-bt)<1.9&&Math.abs(G.dd)<Se/2+(Wa[G.ty]||5)/2+12),Rt=(bt,G)=>_.find(K=>K.fw&&Math.abs(K.xo-bt)<1.9&&K.dd>0&&K.dd-(Wa[K.ty]||5)/2-Se/2<G&&Math.abs(K.cv)<Li+.5);M&&ie===0&&yt(A.w)&&!Rt(A.w,110)?ie=A.w:ie&&(!_.some(bt=>bt.fw&&Math.abs(bt.xo)<1.9&&bt.dd>-Se/2-14&&bt.dd<Se/2+30)||Rt(Wt,30))&&yt(0)&&(ie=0)}for(let M of _)if(M.fw&&Math.abs(M.xo-Wt)<2.2&&M.dd>0&&M.dd-(Wa[M.ty]||5)/2-Se/2<22){if(M.n>1&&!M.chg){let yt=M.k===0?1:M.k-1,Rt=M.lL+M.lw*(yt+.5);if(Math.abs(Rt-ie)>1.9&&!_.some(bt=>bt!==M&&bt.fw&&Math.abs(bt.xo-Rt)<1.9&&Math.abs(bt.dd-M.dd)<14)){M.k=yt,M.chg=3;continue}}M.cv=Math.max(M.cv,Li+1.5)}Wt+=tn(ie-Wt,-1.1*y,1.1*y)}let xr=[],po=e.saver?95:190,mo=e.saver?45:85,Rf=e.saver?14:28,Go=null,Cf=null,If=0,Pf=0;if(c){let y=new ps({vertexColors:!0});bn.push(y),["car","auto","scoot","bus","car","van","truck","jeep","car","auto","scoot","truck","bus","car","van","scoot","car","bus","jeep","truck"].forEach((_,A)=>{let R=0,M=new He,yt=new He,Rt=Wc(M,{...ut},()=>++R<4?(A*.381+R*.13+.07)%1:je(A*29+5,R),_);for(let j of Rt[1]?[Rt[1],-Rt[1]]:[0])yt.box(ut,Rt[0],Rt[0]+.03,Rt[2],Rt[2]+.14,j-.12,j+.12,[1,1,1]);let bt=ze(M.geo());bt.computeBoundingBox();let G=(j,at)=>{let gt=new cr(j,at,Rf);return gt.frustumCulled=!1,gt.visible=!1,C.add(gt),bn.push(gt),gt},K=G(bt,y);K.castShadow=!e.saver,xr.push({ty:_,m:K,l:G(ze(yt.geo()),Dt),a:bt.boundingBox.min.x,e:bt.boundingBox.max.x})})}function y1(y){Cf=y,Go=[],If=Pf=0;let _=0,A=/acx|nh8/.test(An(Xe).ty),R=xr.map(()=>0),M=po+mo,yt=()=>je(y*7+13,++_);for(let Rt=0;Rt<(e.saver?4:8);Rt++){let bt=Rt%2===0,G=Rt>>1,K=bt&&G===0;for(let j of K?[1,-1]:[0]){let at=K?Se/2+3.2:0,gt=K?j>0?po:mo:M;for(let vt=0;vt<60;vt++){let Bt=-1;for(let Re=0;Re<12;Re++){let de=yt()*xr.length|0,De=xr[de];if(!(R[de]>=(/bus|truck/.test(De.ty)?Rf*.3:Rf)||A&&/auto|scoot/.test(De.ty)||K&&j<0&&vt===0&&/bus|truck/.test(De.ty))){Bt=de;break}}if(Bt<0)break;let le=xr[Bt],ee=le.e-le.a;if(at+ee>gt)break;R[Bt]++,Go.push({v:Bt,fw:bt,j:G,own:K?j:0,p:at+ee/2,sh:(yt()-.5)*.35,c:(le.a+le.e)/2}),at+=ee+1.3+yt()*1.9}}}}function v1(y){let _=t.jam;if(!(!!_&&t.halt<0&&!t.done)){if(Go){Go=null,Cf=null;for(let K of xr)K.m.visible=K.l.visible=!1}return}Cf!==_.id&&y1(_.id);let R=_.x*Ct,M=_.y*Ct,yt=_.a*Ct,Rt=_.b*Ct,bt=po+mo,G=xr.map(()=>0);If+=Math.sin(Xi*.17)*1.1*y,Pf+=(Li+2.2+Math.sin(Xi*.4))*y;for(let K of Go){let j;if(K.own)j=K.own*(K.p+.45*(1+Math.sin(Xi*.5-K.p*.09)))+(K.own>0?R:-M);else if(K.fw){let De=((K.p+If*(K.j&1?1:-1))%bt+bt)%bt-mo;j=De>=0?De+R:De-M}else if(j=((K.p-Pf)%bt+bt)%bt-mo,Xe+j<yt-25||Xe+j>Rt+po*.8)continue;if(j>po+25||j<-mo-25)continue;let at=An(Xe+j);if(K.j>=at.A.n||at.t>.5)continue;let gt=(K.own?0:K.fw?at.L+at.w*(K.j+.5):at.OL+at.w*(at.A.n-1-K.j+.5))+K.sh,vt=K.fw?1:-1,Bt=Ks(Xe+j,gt,0),le=Ks(Xe+j+4,gt,0),ee=xr[K.v],Re=G[K.v]++,de=Math.atan2(-(le.z-Bt.z),le.x-Bt.x)+(K.fw?0:Math.PI);ni.makeRotationY(de).setPosition(Bt.x-Math.cos(de)*K.c,Bt.y,Bt.z+Math.sin(de)*K.c),ee.m.setMatrixAt(Re,ni),ee.l.setMatrixAt(Re,ni)}xr.forEach((K,j)=>{K.m.count=K.l.count=G[j],K.m.visible=K.l.visible=G[j]>0,K.m.instanceMatrix.needsUpdate=K.l.instanceMatrix.needsUpdate=!0})}let kr=new li,Xa=null,wd=!1,Lf=["#ff3b30","#2ee36a"].map(y=>ze(new hi({color:y})));if(c){let y=new He,_=v("#39414b");for(let A of[-2.9])y.box(ut,A-.07,A+.07,-.3,5.6,-.07,.07,_),y.box(ut,A,.9,5.4,5.52,-.05,.05,_);for(let[A,R]of[[-2.9,3.1],[.6,5]])y.box(ut,A-.2,A+.2,R-.5,R+.55,-.14,.1,v("#15181c"));kr.add(new Sn(ze(y.geo()),mt));for(let[A,R]of[[0,.28],[1,-.28]])for(let[M,yt]of[[-2.9,3.1],[.6,5]]){let Rt=new He;Vn(Rt,0,0,0,.03,.13,14,[1,1,1],[1,1,1]);let bt=ze(Rt.geo());bt.rotateX(Math.PI/2);let G=new Sn(bt,Lf[A]);G.position.set(M,yt+R,.11),G.userData.i=A,kr.add(G)}kr.visible=!1,C.add(kr)}function M1(){let y=!!t.red;if(y&&!wd&&(Xa=ro(Xe,Se/2+tn(Li*1.9,5,34))),wd=y,kr.visible=Xa!=null&&Xa>Xe-120,!kr.visible)return;let _=Ks(Xa,0,0),A=Ks(Xa+2,0,0);kr.position.copy(_),kr.rotation.y=Math.atan2(_.x-A.x,_.z-A.z),Lf[0].color.set(y?"#ff3b30":"#3a1210"),Lf[1].color.set(y?"#0d3318":"#2ee36a")}function b1(y){for(let _ of Ha){_.q+=_.v*y;let A=((_.q-Xe)%640+640)%640-260,R=Ks(Xe+A,_.x,-.8-h),M=Ks(Xe+A+4,_.x,0);_.m.position.copy(R),_.m.rotation.y=Math.atan2(-(M.z-R.z),M.x-R.x)+(_.v<0?Math.PI:0)}}let js=new Sn(ze(new us(c?4.5:9,c?4.5:9)),ze(new hi({map:q,color:"#fff1cf",transparent:!0,opacity:0,blending:Ir,depthWrite:!1})));C.add(js);let Xe=0,Li=0,Vo=0,gn=0,cs=1,qa=null,Di="auto",Ln=null,_r=0,il=0,Df=0,sl=!1,Ad=0,Xi=0,Ya=0,Za=0,Td=0,go=!0,Ed=-1,Rd=0,xo=0,Cd=0,rl=0,yr=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1}];yr.push({yaw:0,pit:0,d:0}),c||(yr[3].d=Math.max(170,Se*.5)),c&&(yr[0].d=Se*1.15+6,yr[3].d=95,yr[4].d=Se*1.1+5);let Ps=yr.map(y=>({...y})),Ks=(y,_,A)=>{let R=Ia(y),M=Math.hypot(1,R);return new qt(Po(y)-Po(Xe)+_/M,A,-(y-Xe)+_*R/M)},Tn=(y,_,A)=>Ks(y,_+ue(y)+(c?Wt:0),A),zr=()=>{let y=1e9;for(let _ of H)(!c||Wi(_)!=="toll")&&(y=Math.min(y,Math.abs(_.s-Xe)));return c?1-hn(45,130,y):1-hn(120,340,y)},S1=y=>{let _=1e9;for(let A of H)(!c||Wi(A)==="bus")&&(_=Math.min(_,Math.abs(A.s-y)));return _<x-4?1:0},Ja=y=>{let _=Ei(y,12);return _?hn(-12,6,Math.min(y-_[0],_[1]-y)):0},Nf=0,Id=c?c.K.H+.3:Be?6.45:4.35,Pd=c||et&&et.goods?un[0]:un[Math.min(2,un.length-1)],Qs=Pd,vr=-1,ys=c?c.K.W:et&&et.goods?1.5:1.6,ol=c?c.K.truck?c.K.ey:(c.K.wy[0]+c.K.wy[1])/2+.1:Ze+1.28,$a=c?c.K.truck?-Qs.off*0-(c.K.tr?6.1:Se)/2+1.15:-Se*.12:et&&et.goods?-5:2.2,Ls=0,Ld=0,Uf=new hi({vertexColors:!0,side:2,fog:!1}),al=new hi({vertexColors:!0,side:2,transparent:!0,opacity:.1,blending:Ir,depthWrite:!1,fog:!1}),Ff=al.clone(),vs=new li,Dd=[];bn.push(Uf,al,Ff);let Nd=1;{let y=c?c.K.bars:et&&!et.goods&&et.cars.some(Rt=>/sl|gs|mail|icf/i.test(Rt.id||"")),_=c?c.truck?"cab":y?"bus":/city/.test(c.kind)?"cbus":"coach":et?et.goods?"cab":y?"slp":"ac":n.unit?n.unit.kind==="metro"?"metro":"emu":"vb",A=$y(_,ys,ol,c&&!c.K.truck?c.K.wy:null),R=ze(A.b.geo()),M=A.g.empty?null:ze(A.g.geo()),yt=A.d.empty?null:ze(A.d.geo());Nd=A.H;for(let Rt of[1,-1]){let bt=new li;if(bt.add(new Sn(R,Uf)),M){bt.add(new Sn(M,al));let G=new Sn(yt,Ff);Dd.push(G),bt.add(G)}bt.scale.x=Rt,vs.add(bt)}vs.visible=!1,C.add(vs)}let Gr=null;function w1(y){return(Gr===null||y-Gr>Se+30+Li*1.2||Gr-y>320)&&(Gr=y+tn(Li*4.5,12,150)),Gr}function A1(y){let _=T1(y);if(y===0||y===4){let A=_.p,R=Xe-A.z,M=A.x-Tn(R,0,0).x,yt=(1-hn(1.5,2.6,Math.abs(M)))*(1-hn(Se/2+.5,Se/2+4,Math.abs(R-Xe)));yt>0&&A.y<Id+.9&&(Ja(R)>.5?A.x+=(M<0?-1:1)*Math.max(0,2.4-Math.abs(M))*yt:A.y=Nt(A.y,Id+.9,yt))}return _}function T1(y){let _=E1(y===3&&Nf?0:y),A=Xe-_.p.z,R=y===1||y===5||y===7||y===8?0:Ja(A);if(h&&(y===0||y===4&&Ps[4].d<60)){let bt=H.reduce((j,at)=>Math.min(j,Math.abs(at.s-A)),1e9),G=1-hn(x+16,x+50,bt),K=Tn(A,0,0);G&&(_.p.x=Nt(_.p.x,K.x+tn(_.p.x-K.x,-7.6,12.2),G),_.p.y=Nt(_.p.y,tn(_.p.y,2,4.3),G))}if(!h&&!c&&(y===0||y===4)){let bt=null,G=1e9;for(let j of H.concat(me)){let at=Math.abs(j.s-A);at<G&&(G=at,bt=j)}let K=bt&&bt.tp!=="small"?1-hn((bt.ph||x)+12,(bt.ph||x)+45,G):0;if(K>0){let j=Tn(A,0,0),at=_.p.x-j.x;Math.abs(at)>1.7&&(_.p.y=Nt(_.p.y,Math.min(_.p.y,4.1),K)),at>5.6&&(_.p.x=Nt(_.p.x,j.x+5.6,K))}}if(!R)return _;let M=_.p,yt=Tn(A,0,0),Rt=M.x-yt.x;if(c&&y!==2){let bt=An(A),G=bt.OL-bt.OR>2?bt.OR+.2:bt.XR-.2;return M.x=Nt(M.x,yt.x+tn(Rt,bt.XL+.2,G),R),M.y=Nt(M.y,tn(M.y,.9,4.4),R),_}if(y===2){let bt=Tn(A-6,-2.55,2.7),G=Tn(A+30,-1.7,2.2);return M.lerp(bt,R),_.t.lerp(G,R),_.f=Nt(_.f,62,R),_}return M.x=Nt(M.x,yt.x+tn(Rt,-2.5,6.8),R),M.y=Nt(M.y,tn(M.y,.9,5.6),R),_}function E1(y){let _=ro(Xe,Se/2),A=Ya<Za,R=zr(),M=Ps[y];if(y===0&&R>0&&M.yaw===yr[0].yaw&&M.pit===yr[0].pit&&(M={yaw:Nt(M.yaw,c?2.72:2.86,R),pit:Nt(M.pit,c?.13:.05,R),d:Nt(M.d,c?Se*1.1+6:27,R)}),y===5){let gt=Qs.g,vt=gt.rotation.y,Bt=Math.cos(vt),le=Math.sin(vt),ee=(De,ln,xn)=>new qt(gt.position.x+Bt*De+le*xn,ln,gt.position.z-le*De+Bt*xn),Re=(A?.2:.38)+M.yaw*Ls*-1,de=Ls*(ys-Math.min(A?.68:.95,ys-.3));return{p:ee(de,ol,$a+.12),t:ee(de+Ls*Math.cos(Re)*20,ol-1.1-M.pit*26,$a+.12-Math.sin(Re)*20),f:A?74:60}}if(y===6){let gt=w1(_),vt=S1(gt),Bt=c?vt>.5?-2.75:An(gt).XL-2.4:h?-6:vt>.5?-3.6:-6.4,le=Tn(gt,Bt,0);le.y=c?vt>.5?1.75:Math.max(1.5,vn(gt,Bt)+1.6):h||vt>.5?2.6:Math.max(1.5,vn(gt,Bt)+1.7);let ee=_-gt,Re=Nt(_,_-Se,hn(-30,Se+30,ee)),de=Tn(Re+M.yaw*-Math.max(8,Math.abs(Re-gt)),0,(c?1.3:1.9)-M.pit*14),De=Math.hypot(Re-gt,6);return{p:le,t:de,f:tn(2*Math.atan((c?5:7)*M.d/De)*57.3,20,A?80:66)}}if(y===7){if(c){let vt=c.K;return{p:Tn(Xe-Se*.1,-vt.W-1.25,.62),t:Tn(_-vt.ax[0]+6+M.yaw*-9,-vt.W+.5,.62-M.pit*9),f:A?74:60}}let gt=Xe+Qs.off-(et&&!et.goods||d?11:8);return{p:Tn(gt,2.75,.72),t:Tn(gt+9+M.yaw*9,1.15,.55-M.pit*9),f:A?72:56}}if(y===8){let gt=ro(Xe,-Se/2),vt=Tn(gt+(c?.45:.2),c&&!c.K.tr?-.2:0,c?Math.max(1.3,c.K.ey):3.05),Bt=Tn(gt-70,0,(c?c.K.ey-2.4:2.2)-M.pit*40),le=Math.atan2(Bt.x-vt.x,vt.z-Bt.z)+M.yaw;return{p:vt,t:new qt(vt.x+Math.sin(le)*70,Bt.y,vt.z-Math.cos(le)*70),f:A?74:60}}if(c&&y===1){let gt=Tn(_-.45,.36,c.K.ey),vt=Tn(_+70,0,c.K.ey-2.4-M.pit*40),Bt=Math.atan2(vt.x-gt.x,gt.z-vt.z)+M.yaw;return{p:gt,t:new qt(gt.x+Math.sin(Bt)*70,vt.y,gt.z-Math.cos(Bt)*70),f:A?74:60}}if(c&&y===2){let gt=Math.max(2.5,(Se*.55+4.5)*M.d),vt=Nt(1.2,2.3,tn(M.d)),Bt=Tn(Xe,-gt,vt),le=Tn(Xe+M.yaw*40,0,1.55-M.pit*14),ee=Tn(_+3.4,-3.05,1.85),Re=Tn(_-5.5+M.yaw*12,-1.5,1.5-M.pit*8);return{p:Bt.lerp(ee,R),t:le.lerp(Re,R),f:Nt(A?72:56,A?76:64,R)}}if(y===1){let gt=Tn(_-.2,0,3.05),vt=Tn(_+70,0,2.2-M.pit*40),Bt=Math.atan2(vt.x-gt.x,gt.z-vt.z)+M.yaw;return{p:gt,t:new qt(gt.x+Math.sin(Bt)*70,vt.y,gt.z-Math.cos(Bt)*70),f:A?72:58}}if(y===2){let gt=1-R,vt=tn(M.d),Bt=Xe+Nt(d?Se/2-jt-ss-3.4:et?Se/2-Le-Ie-Xt-Ie-(et.goods?2.9:1.12*Ts)-1.5:Se/2-53,Nt(d?Se/2-jt*1.5-ss-(d.me?2:0):et?Se/2-Le-Ie*1.5-Xt-1:Se/2-2*ns-1.5*Do-1,Se*(A?.36:.28),gt),hn(.25,.9,M.d));return{p:Tn(Bt+Nt(2,Nt(-2.5,4,gt),vt),-Math.max(3.4,Nt(6.3,17,gt)*M.d),Nt(1.5,Nt(2.75,3.3,gt),vt)),t:Tn(Bt+Nt(2,Nt(1.2,A?1:8,gt),vt)+M.yaw*40,0,Nt(1.2,1.9,vt)-M.pit*14),f:A?Nt(74,66,gt):Nt(66,52,gt)}}let yt=y===4&&Ja(_-10);yt>.01&&(M={...M,d:Nt(M.d,Math.min(M.d,26),yt)});let Rt=y===3?Tn(Xe+Se*.18,0,0):c?Tn(y===4?Xe:_-Math.min(13,Se*.5),0,y===4?1.7:1.3):y===4?vr>=0&&un[vr]?Tn(ro(Xe,un[vr].off),0,1.9):Tn(Nt(_-10,Xe,hn(60,230,M.d)),0,1.9):Tn(_-13,0,2.4),bt=Math.atan2(Ia(_-13),1)+M.yaw+Math.PI,G=M.d*(A?y===3?1.25:1.12:1),K=Math.cos(M.pit),j=new qt(Rt.x+Math.sin(bt)*K*G,Rt.y+Math.sin(M.pit)*G,Rt.z-Math.cos(bt)*K*G),at=Xe-j.z;if(j.y=Math.max(j.y,(y!==3&&Ei(at,0)?-9:vn(at,j.x+Po(Xe)-Po(at)))+1.6,R>.5&&y===4?2.6:.75),y===0){Rt.y+=1.2;let gt=c?4:7;Rt.x-=Math.sin(bt)*gt*K,Rt.z+=Math.cos(bt)*gt*K}return Rt.y-=G*(A?.12:.05),{p:j,t:Rt,f:A?60:48}}let tr=new qt,ii=new nn,Of=new nn;function R1(y){let _=t.T||{dl:1,gw:0,fr:.5},A=Di==="day"?1:Di==="night"?0:_.dl,R=Di==="auto"?_.gw*Math.min(1,_.dl*3+.25):0;if(Ln===null)Ln=A,_r=R;else{let bt=e.reduced?1:1-Math.exp(-y*2.2);Ln+=(A-Ln)*bt,_r+=(R-_r)*bt}let M=1-Ln,yt=(Di==="auto"?tn(_.fr,.04,.96):.36)*Math.PI;I.top.value.set("#050a1f").lerp(ii.set("#2f7fd0"),Ln).lerp(ii.set("#4a5f9c"),_r*.6),I.hor.value.set("#1b2a4a").lerp(ii.set("#c6dff0"),Ln).lerp(ii.set("#f3b184"),_r*.75),I.sunC.value.set("#fff0d0").lerp(ii.set("#ff9a4a"),_r).multiplyScalar(Ln),I.nt.value=M,I.tm.value=Xi,I.sd.value.set(-Math.cos(yt)*.9,Math.max(.06,Math.sin(yt)*.95),.42).normalize(),C.fog.color.copy(I.hor.value),z.material.color.copy(I.hor.value).lerp(ii.set("#050a1f").lerp(Of.set("#5f86a0"),Ln),.42);let Rt=Ln>.5;$.color.set(Rt?"#fff1da":"#9fb6ff").lerp(ii.set("#ffb070"),_r*.7*Ln),$.intensity=Rt?2.7*hn(.5,.9,Ln)+.05:.75*hn(.5,.1,Ln)+.05,$.target.position.copy(tr),$.position.copy(tr).addScaledVector(Rt?I.sd.value:I.md.value,320),T.intensity=Nt(.55,1.55,Ln),T.color.set("#7f97d8").lerp(ii.set("#dcecff"),Ln),T.groundColor.set("#1d2238").lerp(ii.set("#8f8a68"),Ln);{let bt=zr();T.intensity+=bt*(.35+.75*M),T.color.lerp(ii.set("#ffe2b4"),bt*M*.6),T.groundColor.lerp(ii.set("#a89a80"),bt*.5)}St.color.setRGB(Nt(1,.13,Ln),Nt(1,.2,Ln),Nt(1,.36,Ln)),Pt.color.setRGB(Nt(1,.03,Ln),Nt(1,.035,Ln),Nt(1,.045,Ln)),_t.envMapIntensity=Nt(.04,.42,Ln)*(1-_r*.35),Ft.envMapIntensity=Nt(.05,.95,Ln)*(1-_r*.3),lt.color.setScalar(Nt(1,.8,Ln)),ct.opacity=.13*M;for(let bt of Ht)bt.emissiveIntensity=.55*M;Et.color.set("#59627a").lerp(ii.set("#3a4048"),Ln),Z.opacity=.5*M,O.material.opacity=hn(.55,1,M),O.visible=M>.5,Y.intensity=M*300,js.material.opacity=(.15+.75*M)*(yi?.5:1)}let ai=0;function C1(y){let _=Ja(Xe-S.position.z);ai=go?_:ai+(_-ai)*Math.min(1,y*5),P.material.color.copy(I.hor.value).lerp(ii.set("#1d2740").lerp(Of.set("#ffffff"),Ln),.7),!(ai<.01)&&($.intensity*=1-ai,T.intensity=Nt(T.intensity,.85,ai),T.color.lerp(ii.set("#ffe6bf"),ai),T.groundColor.lerp(ii.set("#6a5c48"),ai),C.fog.color.lerp(ii.set("#1c1915"),ai),Pt.color.lerp(ii.setRGB(1,1,1),ai),_t.envMapIntensity*=1-ai*.8,Ft.envMapIntensity*=1-ai*.85,ct.opacity=Math.max(ct.opacity,.13*ai),Y.intensity=Math.max(Y.intensity,240*ai),js.material.opacity=Math.max(js.material.opacity,.7*ai))}function Ud(){Cd=cl?0:s(".r3-b").offsetHeight;let y=t,_=(G,K)=>{let j=s(G);j.textContent!==K&&(j.textContent=K)},A=G=>String(G).padStart(2,"0"),R,M;if(y.done)R="Arrived",M=y.st[y.st.length-1][0];else if(y.halt>=0){let G=Math.max(0,Math.round(y.left*3600));R="Stopped, leaves in "+(G>=3600?Math.floor(G/3600)+" h "+Math.floor(G%3600/60)+" min":Math.floor(G/60)+":"+A(G%60)),M=y.st[y.halt][0]}else{let G=Math.max(0,y.nx[2]-y.km);R=`Next stop in ${G<10?G.toFixed(1):Math.round(G)} km`,M=y.nx[0]}{let G=Ei(Xe+Se/2-20),K=Xe+Se/2-20,j=J.find(gt=>gt[4]&&K>gt[0]&&K<gt[1]),at=gt=>gt>=1?gt.toFixed(1)+" km":Math.round(gt*100)*10+" m";_("[data-rt]",G?(G[2]||"Tunnel")+", "+at(G[3]):j?j[4]:$t),_("[data-ld]",y.land||"")}_("[data-v]",String(Math.round(y.kmh))),_("[data-nl]",R),_("[data-nx]",M),_("[data-q]",(y.pct*100).toFixed(1)+"%");let yt=y.info||{},Rt=yt.max||160,bt=tn(y.kmh/Rt);_("[data-a]",(yt.done||Math.round(y.km))+" km done"),_("[data-b]",(yt.left||Math.round(Math.max(0,y.tot-y.km)))+" km left"),Bf(),_("[data-mx]","up to "+Rt),s("[data-g]").setAttribute("stroke-dasharray",(bt*100).toFixed(1)+" 100"),s("[data-h]").style.transform=`rotate(${(180*bt-90).toFixed(1)}deg)`,_("[data-st]",yt.status||""),_("[data-tr]",yt.trip||""),_("[data-al]",yt.all||""),s("[data-f]").style.width=(y.km/y.tot*100).toFixed(3)+"%"}let ja=n.details!=null?n.details:i.clientWidth>900,cl=!1,Fd=0,Od=y=>{cl=y,i.classList.toggle("z",y);let _=s(".r3-h");clearTimeout(Fd),_.classList.toggle("y",y),y&&(r.focus({preventScroll:!0}),Fd=setTimeout(()=>_.classList.remove("y"),2200))},Bd=()=>{s("[data-dt]").hidden=!ja,s("[data-i]").setAttribute("aria-pressed",ja)},nv=()=>Di==="auto"?(t.T?t.T.dl:1)<.5:Di==="night",Vr="auto",ts=0,Ds=0,iv=!1,I1=()=>Vr==="auto"?t.wx||"clear":Vr;function kd(){let y=s("[data-wx]"),_={auto:"Auto",clear:"Clear",rain:"Rain",fog:"Fog"}[Vr],A={auto:"clear",clear:"rain",rain:"fog",fog:"the ride's own weather"}[Vr];y.innerHTML=jy[Vr]+`<span>${_}</span>`,y.title=Vr==="auto"?"Weather of this ride today":"Weather: "+_.toLowerCase(),y.setAttribute("aria-label",`Weather: ${_.toLowerCase()}. Switch to ${A}`)}let P1=e.saver?450:e.phone?800:1500,Hr={cp:{value:new qt},of:{value:new qt},vl:{value:new qt},op:{value:0},sd:{value:0},c:{value:new nn}},zd=new ds({uniforms:Hr,transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 cp,of,vl;uniform float sd;attribute float e;varying float a;void main(){vec3 bx=vec3(34.,20.,34.);vec3 p=mod(position*bx+of-cp,bx)-bx*.5;float d=length(p);a=(1.-e)*smoothstep(17.,9.,d)*smoothstep(.7,2.5,d);if(sd!=0.&&p.x*sd<1.1)a=0.;vec3 q=p+cp-vl*.045*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"uniform float op;uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*op);}"}),Gd=(()=>{let y=new $n,_=[],A=[];for(let M=0;M<P1;M++){let yt=je(M,1),Rt=je(M,2),bt=je(M,3);_.push(yt,Rt,bt,yt,Rt,bt),A.push(0,1)}y.setAttribute("position",new mn(_,3)),y.setAttribute("e",new mn(A,1));let R=new da(y,zd);return R.frustumCulled=!1,R.visible=!1,C.add(R),bn.push(y,zd),R})();function L1(y){let _=go||e.reduced?1:Math.min(1,y*.9),A=I1();ts+=((A==="rain"?1:0)-ts)*_,Ds+=((A==="fog"?1:0)-Ds)*_;let R=Math.max(ts*.8,Ds*.9);if(C.fog.near=Nt(220,Ds>ts?14:70,Math.max(ts,Ds)),C.fog.far=Nt(e.saver?680:1080,Ds>ts?230:560,Math.max(ts,Ds)),mt.color.setScalar(1-.2*ts),R<.01)return;ii.set("#1a2233").lerp(Of.set(Ds>ts?"#cfd6da":"#9aa7b0"),Ln),I.hor.value.lerp(ii,R),I.top.value.lerp(ii.multiplyScalar(Ds>ts?.97:.8),R),I.sunC.value.multiplyScalar(1-R),C.fog.color.copy(I.hor.value),z.material.color.lerp(I.hor.value,Ds>ts?.96*R:.75*R),$.intensity*=1-.85*R,T.intensity*=1-.08*R,T.color.lerp(ii.set("#c4ccd4").multiplyScalar(Nt(.6,1,Ln)),R*.6),O.material.opacity*=1-R,Ft.envMapIntensity*=1-.5*R;let M=.35*R*Ln;Pt.color.lerp(ii.setRGB(1,1,1),M),js.material.opacity=Math.max(js.material.opacity,.55*R)}function D1(){let y=ts*(1-ai)*(1-Ja(Xe-S.position.z));if(Gd.visible=y>.02,!Gd.visible)return;let _=Hr.vl.value.set(1.2,-11,tn(Li,0,16)),A=Math.min(.1,Vd);Hr.of.value.addScaledVector(_,A);let R=Hr.of.value;R.set(R.x%34,R.y%20,R.z%34),Hr.cp.value.copy(S.position),Hr.op.value=.62*y,Hr.sd.value=gn===5?Ls:0,Hr.c.value.set("#7f8ca0").lerp(ii.set("#e6eef4"),Ln)}let Vd=0;function Bf(){let y=s("[data-dn]"),_=new Date,A=String(_.getHours()).padStart(2,"0")+":"+String(_.getMinutes()).padStart(2,"0"),R=Di+A;y.dataset.k!==R&&(y.dataset.k=R,y.innerHTML=(Di==="auto"?Ky:Di==="day"?Qy:tv)+`<span>${Di==="auto"?"Live "+A:Di==="day"?"Day":"Night"}</span>`,y.title=Di==="auto"?"Light follows the real time of day":Di==="day"?"Always day":"Always night",y.setAttribute("aria-label",Di==="auto"?`Light: live time, ${A}. Switch to day`:Di==="day"?"Light: day. Switch to night":"Light: night. Switch to live time"))}let Hd=null,Wd=()=>Hd||(Hd=un.reduce((y,_)=>_.off<y.off?_:y,un[0]));function Xd(y){if(xo=3,D=y===8?F+60:E+(Se>300?120:0),U=y===8?E+(Se>300?120:0):F,y===5&&(gn===5||!Ls)&&(Ls=Ls?-Ls:Ue(ve(Xe),"sea")>.4&&!(h&&!c)?1:-1),y===6&&(Gr=null),y===gn){Object.assign(Ps[y],yr[y]);return}qa={p:S.position.clone(),t:tr.clone(),f:S.fov},cs=e.reduced?1:0,gn=y,y>4&&cs<1&&y!==6&&(cs=1),y===4&&zr()>.5&&(Ps[4].yaw=2.86,Ps[4].pit=.06),i.querySelectorAll("[data-c]").forEach(_=>_.setAttribute("aria-pressed",+_.dataset.c===y)),N1()}function N1(){let y=i.querySelector(".r3-fl"),_=i.querySelector(".r3-foc");if(!(!y||!_)){if(!_.options.length){let A=[["-1",c?"Whole bus":"Whole train"]];c||un.forEach((R,M)=>A.push([M,M===0?et?"Engine":"Front coach":M===un.length-1?"Last coach":"Coach "+(M+1)])),_.innerHTML=A.map(([R,M])=>`<option value="${R}">${M}</option>`).join(""),_.onchange=()=>{vr=+_.value,Qs=vr>=0&&un[vr]?un[vr]:Pd,xo=0,gn===4&&vr>=0&&(Ps[4].d=Math.min(Ps[4].d,22))}}y.hidden=c||!(gn===4||gn===5)}}function U1(){let y=i.clientWidth,_=i.clientHeight,A=e.dpr();!y||!_||y===Ya&&_===Za&&A===Td||(Ya=y,Za=_,Td=A,o.setPixelRatio(A),o.setSize(y,_,!1),S.aspect=y/_)}function qd(y){if(sl)return;Df=requestAnimationFrame(qd);let _=e.fps();if(!_||y-il<1e3/_-3)return;let A=il?Math.min(.5,(y-il)/1e3):0,R=Math.min(.1,A);il=y,Xi+=R;let M=n.get();if(!M){n.close();return}t=M,t.key!==kt&&(yn(),go=!0);let yt=t.km*Ct;if(Li+=(t.kmh/3.6*(Ct/1e3)-Li)*Math.min(1,R*4),go||Math.abs(yt-Xe)>400){if(go)for(let vt of[...xs.values()])Fo(vt);Xe=yt,W(Xe,99),s(".r3-l").classList.add("x"),go=!1}else t.halt>=0||t.done?Xe+=(yt-Xe)*Math.min(1,R*3):(Xe+=Li*R,Xe+=(yt-Xe)*Math.min(1,R*1.5));W(Xe,1),U1();for(let vt of xs.values())vt.g.position.set(vt.cx-Po(Xe),0,Xe-vt.s0);Vo+=((t.halt>=0?t.doors:t.done&&pi.in&&pi.ti>2&&pi.ti<60?1:0)-Vo)*Math.min(1,R*6);for(let vt of un){let Bt=ro(Xe,vt.off),le=vt.h||8,ee=Tn(Bt+le,0,0),Re=Tn(Bt-le,0,0);if(vt.g.position.set((ee.x+Re.x)/2,Li>1?Math.sin(Xi*6+vt.off)*.012:0,(ee.z+Re.z)/2),vt.g.rotation.y=Math.atan2(Re.x-ee.x,Re.z-ee.z),vt.sl)vt.sl[0].position.z=-Vo*d.DH*.94,vt.sl[1].position.z=Vo*d.DH*.94;else if(vt.d)vt.d.position.z=Vo*1.24;else if(vt.leaf)for(let de of vt.leaf)de.rotation.y=Vo*1.45*(de.userData.k||1)}d1(Xe-Rd),Rd=Xe;for(let vt of xs.values())for(let Bt of vt.T)Bt.rotation.z=Bt.userData.a+Xi*.2094;if(m1(A),p1(),n.metro&&b1(A),!c&&ko&&Sd(),c&&(Sd(),v1(A),x1(A),M1(),u1()),gn===4&&(xo+=A,!e.reduced&&!Wr.size&&xo>(zr()>.5?15:3))){let vt=Ps[4],Bt=zr(),le=Math.min(1,A*1.2)*Bt;vt.yaw+=A*.16*hn(3,5,xo)*(1-Bt)+(Math.round((vt.yaw-2.86)/6.2832)*6.2832+2.86-vt.yaw)*le,vt.pit+=(.06-vt.pit)*le}{let vt=Ei(Xe+Se/2,0),Bt=gn===3&&vt&&Xe-Se/2>vt[0]+10&&Xe+Se/2<vt[1]-70?1:0;Bt!==Nf&&(Nf=Bt,cs=1)}let Rt=A1(gn);if(cs<1&&qa){cs=Math.min(1,cs+A/1.3);let vt=cs*cs*(3-2*cs);S.position.lerpVectors(qa.p,Rt.p,vt),tr.lerpVectors(qa.t,Rt.t,vt),S.fov=Nt(qa.f,Rt.f,vt)}else S.position.copy(Rt.p),tr.copy(Rt.t),S.fov=Rt.f;rl+=((gn===2?zr()*hn(.25,.9,Ps[2].d)*Cd:0)-rl)*(go||e.reduced?1:Math.min(1,A*3)),S.lookAt(tr),rl>1?S.setViewOffset(Ya,Za,0,rl,Ya,Za):(S.clearViewOffset(),S.updateProjectionMatrix()),X.position.set(S.position.x,0,S.position.z),O.position.copy(X.position),z.position.copy(X.position);let bt=ve(Xe),G=(bt[0].sn?1-bt[2]:0)+(bt[1].sn?bt[2]:0);P.visible=G>.4,P.position.copy(S.position).setY(0);let K=30+Ue(bt,"far")*1.5;if(z.scale.y=z.scale.y<5?K:z.scale.y+(K-z.scale.y)*Math.min(1,R*.4),P.scale.y=z.scale.y,R1(A),Vd=A,L1(A),C1(A),$.castShadow&&Ed!==gn){Ed=gn;let vt=$.shadow.camera,Bt=gn===3?210:75;vt.up.set(0,0,1),vt.left=-Bt,vt.right=Bt,vt.bottom=-Math.max(Bt,210),vt.top=Math.max(Bt,210),vt.updateProjectionMatrix()}let j=ro(Xe,Se/2),at=Tn(j+.1,0,wn),gt=Tn(j+60,0,-1);Y.position.copy(at),Y.target.position.copy(gt),js.position.copy(at),js.lookAt(S.position),js.visible=gn!==1&&S.position.clone().sub(at).dot(gt.sub(at))>0,un[0].g.visible=gn!==1||cs<.85;{let vt=Wd();vt!==un[0]?vt.g.visible=gn!==8||cs<.85:gn===8&&(vt.g.visible=cs<.85)}if(gn===8){let vt=ro(Xe,-Se/2);Y.position.copy(Tn(vt-.2,0,3)),Y.target.position.copy(Tn(vt-60,0,-.5)),Y.intensity*=.45}if((Qs!==un[0]&&Qs!==Wd()||gn===5)&&(Qs.g.visible=gn!==5),vs.visible=gn===5,gn===5){vs.position.copy(Qs.g.position),vs.rotation.y=Qs.g.rotation.y,vs.position.x+=Math.sin(vs.rotation.y)*$a,vs.position.z+=Math.cos(vs.rotation.y)*$a,vs.children[0].visible=Ls>0,vs.children[1].visible=Ls<0;let vt=Nt(.42,.86,Ln)*(1-.3*ai);Uf.color.setRGB(vt,vt*Nt(.92,.98,Ln),vt*Nt(.78,.94,Ln)),al.opacity=.025+.04*Ln*(1-ai);let Bt=ts*(1-ai);for(let le of Dd)le.visible=Bt>.02,le.position.y=-((Ld=(Ld+.0016*(1+Li*.04))%1)*Nd);Ff.opacity=.5*Bt}(gn===5||gn===1||gn===8)&&(js.visible=!1),D1(),b(),o.render(C,S),y-Ad>120&&(Ad=y,Ud(),n.cam&&n.cam({mode:gn,deep:ai,rain:ts*(1-ai),fog:Ds,away:gn===6&&Gr!=null?Math.max(0,Math.abs(Xe-Gr)-Se/2):0}))}let Wr=new Map,Ka=0,Ho=null,F1=()=>gn===0||gn===3||gn===4,Yd=(y,_)=>{let A=Ps[gn];xo=0,F1()?(A.yaw+=y,A.pit=tn(A.pit+_,gn===3?.2:gn===4?-.04:.03,1.5)):gn===5?(A.yaw=tn(A.yaw-y*.5,-2.7,2.7),A.pit=tn(A.pit-_*.4,-.3,.3)):(A.yaw=tn(A.yaw-y*.5,-.9,.9),A.pit=tn(A.pit-_*.4,-.16,.14))},kf=y=>{let _=Ps[gn];xo=0,gn===0?_.d=tn(_.d*y,9,90):gn===4?_.d=tn(_.d*y,vr>=0?3:6.5,1500):gn===6?_.d=tn(_.d*y,.5,2):gn===2?_.d=tn(_.d*y,.24,1.8):gn===3&&(_.d=tn(_.d*y,c?35:70,Math.max(330,Se*1.1)))};r.addEventListener("pointerdown",y=>{try{r.setPointerCapture(y.pointerId)}catch{}Wr.set(y.pointerId,[y.clientX,y.clientY]),Ka=0,Ho=Wr.size===1&&y.button===0?[y.clientX,y.clientY,y.timeStamp]:null}),r.addEventListener("pointermove",y=>{let _=Wr.get(y.pointerId);if(!_)return;let A=y.clientX-_[0],R=y.clientY-_[1];if(Wr.set(y.pointerId,[y.clientX,y.clientY]),Wr.size===2){let[M,yt]=[...Wr.values()],Rt=Math.hypot(M[0]-yt[0],M[1]-yt[1]);Ka&&kf(Ka/Rt),Ka=Rt}else Yd(A*.006,R*.005)});let Zd=y=>{Wr.delete(y.pointerId),Ka=0};r.addEventListener("pointerup",y=>{Zd(y),Ho&&y.timeStamp-Ho[2]<350&&Math.hypot(y.clientX-Ho[0],y.clientY-Ho[1])<8&&Od(!cl),Ho=null}),r.addEventListener("pointercancel",Zd),r.addEventListener("wheel",y=>{y.preventDefault(),kf(Math.exp(y.deltaY*.001))},{passive:!1}),i.addEventListener("click",y=>{let _=y.target.closest("button");_&&(_.dataset.c!=null?Xd(+_.dataset.c):_.hasAttribute("data-tt")?n.timetable():_.hasAttribute("data-i")?(ja=!ja,Bd(),n.onDetails&&n.onDetails(ja)):_.hasAttribute("data-x")?n.close():_.hasAttribute("data-wx")?(Vr={auto:"clear",clear:"rain",rain:"fog",fog:"auto"}[Vr],kd()):_.hasAttribute("data-dn")&&(Di={auto:"day",day:"night",night:"auto"}[Di],Bf()))});function Jd(y){if(document.querySelector("dialog[open]"))return;let _=document.activeElement,A={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[y.key];if(cl&&(y.key==="Escape"||y.key==="Tab"))y.preventDefault(),Od(!1);else if(y.key==="Escape")y.preventDefault(),n.close();else if(/^[1-9]$/.test(y.key))Xd(r1[+y.key-1][0]);else if(A&&_===r)y.preventDefault(),Yd(...A);else if(_===r&&/^[+=-]$/.test(y.key))kf(y.key==="-"?1.1:.9);else if(y.key==="Tab"){let R=[...i.querySelectorAll("button,canvas")],M=R.indexOf(_);y.preventDefault(),R[(M+(y.shiftKey?R.length-1:1)+R.length)%R.length].focus()}y.stopImmediatePropagation()}addEventListener("keydown",Jd,!0),r.addEventListener("webglcontextlost",y=>{y.preventDefault(),sl||n.close("lost")}),Bd(),Bf(),yn(),kd(),Ud(),s("[data-x]").focus({preventScroll:!0});let O1=setTimeout(()=>{Df=requestAnimationFrame(qd)},60);return{el:i,close(){if(!sl){sl=!0,clearTimeout(O1),cancelAnimationFrame(Df),removeEventListener("keydown",Jd,!0);for(let y of[...xs.values()])Fo(y);for(let y of bn)y.dispose();for(let y of[X,O,z,P])y.geometry.dispose(),y.material.dispose();for(let y of[it,mt,St,st,Et,_t,Pt,Z,ct,Dt,zt,V,q])y.dispose();$.shadow.dispose(),B&&B.shadow.dispose(),o.dispose(),o.forceContextLoss(),i.remove()}},info:()=>({calls:o.info.render.calls,tris:o.info.render.triangles,chunks:xs.size,geo:o.info.memory.geometries,tex:o.info.memory.textures})}}export{Db as open};
