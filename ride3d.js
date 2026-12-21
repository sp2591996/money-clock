/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js 95e621a5547c. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */
var $d=0,Xf=1,jd=2;var uo=1,Kd=2,aa=3,qr=0,Ti=1,Hi=2,po=0,ca=1,_r=2,qf=3,Yf=4,Qd=5;var mo=100,tp=101,ep=102,np=103,ip=104,sp=200,rp=201,op=202,ap=203,Zf=204,Jf=205,cp=206,lp=207,hp=208,fp=209,up=210,dp=211,pp=212,mp=213,gp=214,dl=0,pl=1,ml=2,qo=3,gl=4,xl=5,_l=6,yl=7,Wl=0,xp=1,_p=2,Zs=0,$f=1,jf=2,Kf=3,Qf=4,tu=5,eu=6,nu=7;var iu=300,go=301,la=302,ha=303,Xl=304,Yo=1e3,Gs=1001,vl=1002,_i=1003,yp=1004;var lc=1005;var Bi=1006,ql=1007;var yr=1008;var Wi=1009,su=1010,ru=1011,fa=1012,Yl=1013,As=1014,ds=1015,Ts=1016,Zl=1017,Jl=1018,xo=1020,ou=35902,au=35899,cu=1021,lu=1022,Es=1023,mr=1026,vr=1027,$l=1028,jl=1029,Yr=1030,Kl=1031;var Ql=1033,hc=33776,fc=33777,uc=33778,dc=33779,th=35840,eh=35841,nh=35842,ih=35843,sh=36196,rh=37492,oh=37496,ah=37488,ch=37489,pc=37490,lh=37491,hh=37808,fh=37809,uh=37810,dh=37811,ph=37812,mh=37813,gh=37814,xh=37815,_h=37816,yh=37817,vh=37818,Mh=37819,bh=37820,Sh=37821,wh=36492,Ah=36494,Th=36495,Eh=36283,Rh=36284,mc=36285,Ch=36286;var za=2300,Ml=2301,fl=2302,Ff=2303,Of=2400,Bf=2401,kf=2402;var vp=3200;var gc=0,Mp=1,Mr="",wi="srgb",Ga="srgb-linear",Va="linear",Pn="srgb";var ul=7680;var bp=519,Sp=512,wp=513,Ap=514,hu=515,Tp=516,Ep=517,fu=518,uu=519,Rp=35044;var du="300 es",us=2e3,Zo=2001;function im(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cp(){let i=Ha("canvas");return i.style.display="block",i}var yd={},Jo=null;function pu(...i){let t="THREE."+i.shift();Jo?Jo("log",t,...i):console.log(t,...i)}function Ip(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Ip(i);let t="THREE."+i.shift();if(Jo)Jo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function on(...i){i=Ip(i);let t="THREE."+i.shift();if(Jo)Jo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ka(...i){let t=i.join(" ");t in yd||(yd[t]=!0,Ke(...i))}function Pp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Lp={[dl]:dl,[ml]:_l,[gl]:gl,[qo]:xl,[pl]:pl,[_l]:ml,[yl]:yl,[xl]:qo},Vs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var df=Math.PI/180,Wa=180/Math.PI;function xc(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ci[i&255]+Ci[i>>8&255]+Ci[i>>16&255]+Ci[i>>24&255]+"-"+Ci[t&255]+Ci[t>>8&255]+"-"+Ci[t>>16&15|64]+Ci[t>>24&255]+"-"+Ci[e&63|128]+Ci[e>>8&255]+"-"+Ci[e>>16&255]+Ci[e>>24&255]+Ci[n&255]+Ci[n>>8&255]+Ci[n>>16&255]+Ci[n>>24&255]).toLowerCase()}function Tn(i,t,e){return Math.max(t,Math.min(e,i))}function rm(i,t){return(i%t+t)%t}function pf(i,t,e){return(1-e)*i+e*t}function Dp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function om(i,t){if(t.constructor===Float32Array)return i;let e=mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function am(i,t){if(t.constructor===Float32Array)return i;let e=mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vu=class vu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Tn(this.x,t.x,e.x),this.y=Tn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Tn(this.x,t,e),this.y=Tn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vu.prototype.isVector2=!0;var wn=vu,Hs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],f=r[o+0],u=r[o+1],d=r[o+2],x=r[o+3];if(p!==x||l!==f||c!==u||h!==d){let m=l*f+c*u+h*d+p*x;m<0&&(f=-f,u=-u,d=-d,x=-x,m=-m);let g=1-a;if(m<.9995){let A=Math.acos(m),B=Math.sin(A);g=Math.sin(g*A)/B,a=Math.sin(a*A)/B,l=l*g+f*a,c=c*g+u*a,h=h*g+d*a,p=p*g+x*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+d*a,p=p*g+x*a;let A=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=A,c*=A,h*=A,p*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[o],f=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+h*p+l*u-c*f,t[e+1]=l*d+h*f+c*p-a*u,t[e+2]=c*d+h*u+a*f-l*p,t[e+3]=h*d-a*p-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(r/2),f=l(n/2),u=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*p+c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p-f*u*d;break;case"YXZ":this._x=f*h*p+c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p+f*u*d;break;case"ZXY":this._x=f*h*p-c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p-f*u*d;break;case"ZYX":this._x=f*h*p-c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p+f*u*d;break;case"YZX":this._x=f*h*p+c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p-f*u*d;break;case"XZY":this._x=f*h*p-c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p+f*u*d;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],f=n+a+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>p){let u=2*Math.sqrt(1+n-a-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>p){let u=2*Math.sqrt(1+a-n-p);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Tn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mu=class Mu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*c+o*p-a*h,this.y=n+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Tn(this.x,t.x,e.x),this.y=Tn(this.y,t.y,e.y),this.z=Tn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Tn(this.x,t,e),this.y=Tn(this.y,t,e),this.z=Tn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mf.copy(this).projectOnVector(t),this.sub(mf)}reflect(t){return this.sub(mf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mu.prototype.isVector3=!0;var Gt=Mu,mf=new Gt,vd=new Hs,bu=class bu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],f=n[2],u=n[5],d=n[8],x=s[0],m=s[3],g=s[6],A=s[1],B=s[4],L=s[7],F=s[2],T=s[5],b=s[8];return r[0]=o*x+a*A+l*F,r[3]=o*m+a*B+l*T,r[6]=o*g+a*L+l*b,r[1]=c*x+h*A+p*F,r[4]=c*m+h*B+p*T,r[7]=c*g+h*L+p*b,r[2]=f*x+u*A+d*F,r[5]=f*m+u*B+d*T,r[8]=f*g+u*L+d*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,f=a*l-h*r,u=c*r-o*l,d=e*p+n*f+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=p*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ka("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gf.makeScale(t,e)),this}rotate(t){return ka("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gf.makeRotation(-t)),this}translate(t,e){return ka("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bu.prototype.isMatrix3=!0;var an=bu,gf=new an,Md=new an().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new an().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cm(){let i={enabled:!0,workingColorSpace:Ga,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pn&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pn&&(s.r=Xo(s.r),s.g=Xo(s.g),s.b=Xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mr?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ga]:{primaries:t,whitePoint:n,transfer:Va,toXYZ:Md,fromXYZ:bd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:t,whitePoint:n,transfer:Pn,toXYZ:Md,fromXYZ:bd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}}),i}var Sn=cm();function pr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Po,bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Po===void 0&&(Po=Ha("canvas")),Po.width=t.width,Po.height=t.height;let s=Po.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Po}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ha("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pr(e[n]/255)*255):e[n]=pr(e[n]);return{data:e,width:t.width,height:t.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lm=0,$o=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=xc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xf(s[o].image)):r.push(xf(s[o]))}else r=xf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var hm=0,_f=new Gt,ki=class i extends Vs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gs,s=Gs,r=Bi,o=yr,a=Es,l=Wi,c=i.DEFAULT_ANISOTROPY,h=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=xc(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wn(0,0),this.repeat=new wn(1,1),this.center=new wn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new an,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_f).x}get height(){return this.source.getSize(_f).y}get depth(){return this.source.getSize(_f).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ke(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ke(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yo:t.x=t.x-Math.floor(t.x);break;case Gs:t.x=t.x<0?0:1;break;case vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yo:t.y=t.y-Math.floor(t.y);break;case Gs:t.y=t.y<0?0:1;break;case vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ki.DEFAULT_IMAGE=null;ki.DEFAULT_MAPPING=iu;ki.DEFAULT_ANISOTROPY=1;var Su=class Su{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],f=l[1],u=l[5],d=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+x)<.1&&Math.abs(d+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let B=(c+1)/2,L=(u+1)/2,F=(g+1)/2,T=(h+f)/4,b=(p+x)/4,w=(d+m)/4;return B>L&&B>F?B<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(B),s=T/n,r=b/n):L>F?L<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(L),n=T/s,r=w/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=b/r,s=w/r),this.set(n,s,r,e),this}let A=Math.sqrt((m-d)*(m-d)+(p-x)*(p-x)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(m-d)/A,this.y=(p-x)/A,this.z=(f-h)/A,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Tn(this.x,t.x,e.x),this.y=Tn(this.y,t.y,e.y),this.z=Tn(this.z,t.z,e.z),this.w=Tn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Tn(this.x,t,e),this.y=Tn(this.y,t,e),this.z=Tn(this.z,t,e),this.w=Tn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Su.prototype.isVector4=!0;var Yn=Su,Sl=class extends Vs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Yn(0,0,t,e),this.scissorTest=!1,this.viewport=new Yn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ki({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $o(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},es=class extends Sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xa=class extends ki{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wl=class extends ki{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Hl=class Hl{constructor(t,e,n,s,r,o,a,l,c,h,p,f,u,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,p,f,u,d,x,m)}set(t,e,n,s,r,o,a,l,c,h,p,f,u,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=f,g[3]=u,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Lo.setFromMatrixColumn(t,0).length(),r=1/Lo.setFromMatrixColumn(t,1).length(),o=1/Lo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*p,d=a*h,x=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=u+d*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=d+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*p,d=c*h,x=c*p;e[0]=f+x*a,e[4]=d*a-u,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=u*a-d,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*p,d=c*h,x=c*p;e[0]=f-x*a,e[4]=-o*p,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*p,d=a*h,x=a*p;e[0]=l*h,e[4]=d*c-u,e[8]=f*c+x,e[1]=l*p,e[5]=x*c+f,e[9]=u*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=x-f*p,e[8]=d*p+u,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*p+d,e[10]=f-x*p}else if(t.order==="XZY"){let f=o*l,u=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=f*p+x,e[5]=o*h,e[9]=u*p-d,e[2]=d*p-u,e[6]=a*h,e[10]=x*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fm,t,um)}lookAt(t,e,n){let s=this.elements;return Qi.subVectors(t,e),Qi.lengthSq()===0&&(Qi.z=1),Qi.normalize(),Fr.crossVectors(n,Qi),Fr.lengthSq()===0&&(Math.abs(n.z)===1?Qi.x+=1e-4:Qi.z+=1e-4,Qi.normalize(),Fr.crossVectors(n,Qi)),Fr.normalize(),zc.crossVectors(Qi,Fr),s[0]=Fr.x,s[4]=zc.x,s[8]=Qi.x,s[1]=Fr.y,s[5]=zc.y,s[9]=Qi.y,s[2]=Fr.z,s[6]=zc.z,s[10]=Qi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],f=n[9],u=n[13],d=n[2],x=n[6],m=n[10],g=n[14],A=n[3],B=n[7],L=n[11],F=n[15],T=s[0],b=s[4],w=s[8],$=s[12],q=s[1],O=s[5],N=s[9],G=s[13],M=s[2],C=s[6],H=s[10],U=s[14],k=s[3],R=s[7],z=s[11],X=s[15];return r[0]=o*T+a*q+l*M+c*k,r[4]=o*b+a*O+l*C+c*R,r[8]=o*w+a*N+l*H+c*z,r[12]=o*$+a*G+l*U+c*X,r[1]=h*T+p*q+f*M+u*k,r[5]=h*b+p*O+f*C+u*R,r[9]=h*w+p*N+f*H+u*z,r[13]=h*$+p*G+f*U+u*X,r[2]=d*T+x*q+m*M+g*k,r[6]=d*b+x*O+m*C+g*R,r[10]=d*w+x*N+m*H+g*z,r[14]=d*$+x*G+m*U+g*X,r[3]=A*T+B*q+L*M+F*k,r[7]=A*b+B*O+L*C+F*R,r[11]=A*w+B*N+L*H+F*z,r[15]=A*$+B*G+L*U+F*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],u=t[14],d=t[3],x=t[7],m=t[11],g=t[15],A=l*u-c*f,B=a*u-c*p,L=a*f-l*p,F=o*u-c*h,T=o*f-l*h,b=o*p-a*h;return e*(x*A-m*B+g*L)-n*(d*A-m*F+g*T)+s*(d*B-x*F+g*b)-r*(d*L-x*T+m*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],u=t[11],d=t[12],x=t[13],m=t[14],g=t[15],A=e*a-n*o,B=e*l-s*o,L=e*c-r*o,F=n*l-s*a,T=n*c-r*a,b=s*c-r*l,w=h*x-p*d,$=h*m-f*d,q=h*g-u*d,O=p*m-f*x,N=p*g-u*x,G=f*g-u*m,M=A*G-B*N+L*O+F*q-T*$+b*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return t[0]=(a*G-l*N+c*O)*C,t[1]=(s*N-n*G-r*O)*C,t[2]=(x*b-m*T+g*F)*C,t[3]=(f*T-p*b-u*F)*C,t[4]=(l*q-o*G-c*$)*C,t[5]=(e*G-s*q+r*$)*C,t[6]=(m*L-d*b-g*B)*C,t[7]=(h*b-f*L+u*B)*C,t[8]=(o*N-a*q+c*w)*C,t[9]=(n*q-e*N-r*w)*C,t[10]=(d*T-x*L+g*A)*C,t[11]=(p*L-h*T-u*A)*C,t[12]=(a*$-o*O-l*w)*C,t[13]=(e*O-n*$+s*w)*C,t[14]=(x*B-d*F-m*A)*C,t[15]=(h*F-p*B+f*A)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,f=r*c,u=r*h,d=r*p,x=o*h,m=o*p,g=a*p,A=l*c,B=l*h,L=l*p,F=n.x,T=n.y,b=n.z;return s[0]=(1-(x+g))*F,s[1]=(u+L)*F,s[2]=(d-B)*F,s[3]=0,s[4]=(u-L)*T,s[5]=(1-(f+g))*T,s[6]=(m+A)*T,s[7]=0,s[8]=(d+B)*b,s[9]=(m-A)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Lo.set(s[0],s[1],s[2]).length(),a=Lo.set(s[4],s[5],s[6]).length(),l=Lo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ys.copy(this);let c=1/o,h=1/a,p=1/l;return ys.elements[0]*=c,ys.elements[1]*=c,ys.elements[2]*=c,ys.elements[4]*=h,ys.elements[5]*=h,ys.elements[6]*=h,ys.elements[8]*=p,ys.elements[9]*=p,ys.elements[10]*=p,e.setFromRotationMatrix(ys),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=us,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,x;if(l)d=r/(o-r),x=o*r/(o-r);else if(a===us)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Zo)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=us,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),d,x;if(l)d=1/(o-r),x=o/(o-r);else if(a===us)d=-2/(o-r),x=-(o+r)/(o-r);else if(a===Zo)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Hl.prototype.isMatrix4=!0;var En=Hl,Lo=new Gt,ys=new En,fm=new Gt(0,0,0),um=new Gt(1,1,1),Fr=new Gt,zc=new Gt,Qi=new Gt,Sd=new En,wd=new Hs,Ws=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wd.setFromEuler(this),this.setFromQuaternion(wd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ws.DEFAULT_ORDER="XYZ";var qa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dm=0,Ad=new Gt,Do=new Hs,lr=new En,Gc=new Gt,La=new Gt,pm=new Gt,mm=new Hs,Td=new Gt(1,0,0),Ed=new Gt(0,1,0),Rd=new Gt(0,0,1),Cd={type:"added"},gm={type:"removed"},No={type:"childadded",child:null},yf={type:"childremoved",child:null},hi=class i extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=xc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Gt,e=new Ws,n=new Hs,s=new Gt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new En},normalMatrix:{value:new an}}),this.matrix=new En,this.matrixWorld=new En,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Do.setFromAxisAngle(t,e),this.quaternion.multiply(Do),this}rotateOnWorldAxis(t,e){return Do.setFromAxisAngle(t,e),this.quaternion.premultiply(Do),this}rotateX(t){return this.rotateOnAxis(Td,t)}rotateY(t){return this.rotateOnAxis(Ed,t)}rotateZ(t){return this.rotateOnAxis(Rd,t)}translateOnAxis(t,e){return Ad.copy(t).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Td,t)}translateY(t){return this.translateOnAxis(Ed,t)}translateZ(t){return this.translateOnAxis(Rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gc.copy(t):Gc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(La,Gc,this.up):lr.lookAt(Gc,La,this.up),this.quaternion.setFromRotationMatrix(lr),s&&(lr.extractRotation(s.matrixWorld),Do.setFromRotationMatrix(lr),this.quaternion.premultiply(Do.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(on("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cd),No.child=t,this.dispatchEvent(No),No.child=null):on("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gm),yf.child=t,this.dispatchEvent(yf),yf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),lr.multiply(t.parent.matrixWorld)),t.applyMatrix4(lr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cd),No.child=t,this.dispatchEvent(No),No.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,t,pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),f=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hi.DEFAULT_UP=new Gt(0,1,0);hi.DEFAULT_MATRIX_AUTO_UPDATE=!0;hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=class extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}},xm={type:"move"},jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Gt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Gt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Gt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Gt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,d=.005;c.inputState.pinching&&f>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Or={h:0,s:0,l:0},Vc={h:0,s:0,l:0};function vf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ze=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Sn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Sn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Sn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Sn.workingColorSpace){if(t=rm(t,1),e=Tn(e,0,1),n=Tn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vf(o,r,t+1/3),this.g=vf(o,r,t),this.b=vf(o,r,t-1/3)}return Sn.colorSpaceToWorking(this,s),this}setStyle(t,e=wi){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ke("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ke("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wi){let n=Np[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ke("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}copyLinearToSRGB(t){return this.r=Xo(t.r),this.g=Xo(t.g),this.b=Xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wi){return Sn.workingToColorSpace(Ii.copy(this),t),Math.round(Tn(Ii.r*255,0,255))*65536+Math.round(Tn(Ii.g*255,0,255))*256+Math.round(Tn(Ii.b*255,0,255))}getHexString(t=wi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Sn.workingColorSpace){Sn.workingToColorSpace(Ii.copy(this),e);let n=Ii.r,s=Ii.g,r=Ii.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Sn.workingColorSpace){return Sn.workingToColorSpace(Ii.copy(this),e),t.r=Ii.r,t.g=Ii.g,t.b=Ii.b,t}getStyle(t=wi){Sn.workingToColorSpace(Ii.copy(this),t);let e=Ii.r,n=Ii.g,s=Ii.b;return t!==wi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Or),this.setHSL(Or.h+t,Or.s+e,Or.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Or),t.getHSL(Vc);let n=pf(Or.h,Vc.h,e),s=pf(Or.s,Vc.s,e),r=pf(Or.l,Vc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ii=new Ze;Ze.NAMES=Np;var Ya=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ze(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Za=class extends hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ws,this.environmentIntensity=1,this.environmentRotation=new Ws,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vs=new Gt,hr=new Gt,Mf=new Gt,fr=new Gt,Uo=new Gt,Fo=new Gt,Id=new Gt,bf=new Gt,Sf=new Gt,wf=new Gt,Af=new Yn,Tf=new Yn,Ef=new Yn,Gr=class i{constructor(t=new Gt,e=new Gt,n=new Gt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vs.subVectors(t,e),s.cross(vs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vs.subVectors(s,e),hr.subVectors(n,e),Mf.subVectors(t,e);let o=vs.dot(vs),a=vs.dot(hr),l=vs.dot(Mf),c=hr.dot(hr),h=hr.dot(Mf),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,u=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-u-d,d,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fr.x),l.addScaledVector(o,fr.y),l.addScaledVector(a,fr.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Af.setScalar(0),Tf.setScalar(0),Ef.setScalar(0),Af.fromBufferAttribute(t,e),Tf.fromBufferAttribute(t,n),Ef.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Af,r.x),o.addScaledVector(Tf,r.y),o.addScaledVector(Ef,r.z),o}static isFrontFacing(t,e,n,s){return vs.subVectors(n,e),hr.subVectors(t,e),vs.cross(hr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vs.subVectors(this.c,this.b),hr.subVectors(this.a,this.b),vs.cross(hr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Uo.subVectors(s,n),Fo.subVectors(r,n),bf.subVectors(t,n);let l=Uo.dot(bf),c=Fo.dot(bf);if(l<=0&&c<=0)return e.copy(n);Sf.subVectors(t,s);let h=Uo.dot(Sf),p=Fo.dot(Sf);if(h>=0&&p<=h)return e.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Uo,o);wf.subVectors(t,r);let u=Uo.dot(wf),d=Fo.dot(wf);if(d>=0&&u<=d)return e.copy(r);let x=u*c-l*d;if(x<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Fo,a);let m=h*d-u*p;if(m<=0&&p-h>=0&&u-d>=0)return Id.subVectors(r,s),a=(p-h)/(p-h+(u-d)),e.copy(s).addScaledVector(Id,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(Uo,o).addScaledVector(Fo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xs=class{constructor(t=new Gt(1/0,1/0,1/0),e=new Gt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ms.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ms.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ms.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ms):Ms.fromBufferAttribute(r,o),Ms.applyMatrix4(t.matrixWorld),this.expandByPoint(Ms);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hc.copy(n.boundingBox)),Hc.applyMatrix4(t.matrixWorld),this.union(Hc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ms),Ms.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Da),Wc.subVectors(this.max,Da),Oo.subVectors(t.a,Da),Bo.subVectors(t.b,Da),ko.subVectors(t.c,Da),Br.subVectors(Bo,Oo),kr.subVectors(ko,Bo),ao.subVectors(Oo,ko);let e=[0,-Br.z,Br.y,0,-kr.z,kr.y,0,-ao.z,ao.y,Br.z,0,-Br.x,kr.z,0,-kr.x,ao.z,0,-ao.x,-Br.y,Br.x,0,-kr.y,kr.x,0,-ao.y,ao.x,0];return!Rf(e,Oo,Bo,ko,Wc)||(e=[1,0,0,0,1,0,0,0,1],!Rf(e,Oo,Bo,ko,Wc))?!1:(Xc.crossVectors(Br,kr),e=[Xc.x,Xc.y,Xc.z],Rf(e,Oo,Bo,ko,Wc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ms).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ms).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ur),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ur=[new Gt,new Gt,new Gt,new Gt,new Gt,new Gt,new Gt,new Gt],Ms=new Gt,Hc=new Xs,Oo=new Gt,Bo=new Gt,ko=new Gt,Br=new Gt,kr=new Gt,ao=new Gt,Da=new Gt,Wc=new Gt,Xc=new Gt,co=new Gt;function Rf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){co.fromArray(i,r);let a=s.x*Math.abs(co.x)+s.y*Math.abs(co.y)+s.z*Math.abs(co.z),l=t.dot(co),c=e.dot(co),h=n.dot(co);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var li=new Gt,qc=new wn,_m=0,Ss=class extends Vs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_m++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rp,this.updateRanges=[],this.gpuType=ds,this.version=0,this._normalizationScale=t!==void 0?mu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qc.fromBufferAttribute(this,e),qc.applyMatrix3(t),this.setXY(e,qc.x,qc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyMatrix3(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyMatrix4(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyNormalMatrix(t),this.setXYZ(e,li.x,li.y,li.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.transformDirection(t),this.setXYZ(e,li.x,li.y,li.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):om(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.array)}};var Ja=class extends Ss{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $a=class extends Ss{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var un=class extends Ss{constructor(t,e,n){super(new Float32Array(t),e,n)}},ym=new Xs,Na=new Gt,Cf=new Gt,qs=class{constructor(t=new Gt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ym.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Na.subVectors(t,this.center);let e=Na.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Na,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Na.copy(t.center).add(Cf)),this.expandByPoint(Na.copy(t.center).sub(Cf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vm=0,fs=new En,If=new hi,zo=new Gt,ts=new Xs,Ua=new Xs,xi=new Gt,Zn=class i extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=xc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(im(t)?$a:Ja)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new an().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fs.makeRotationFromQuaternion(t),this.applyMatrix4(fs),this}rotateX(t){return fs.makeRotationX(t),this.applyMatrix4(fs),this}rotateY(t){return fs.makeRotationY(t),this.applyMatrix4(fs),this}rotateZ(t){return fs.makeRotationZ(t),this.applyMatrix4(fs),this}translate(t,e,n){return fs.makeTranslation(t,e,n),this.applyMatrix4(fs),this}scale(t,e,n){return fs.makeScale(t,e,n),this.applyMatrix4(fs),this}lookAt(t){return If.lookAt(t),If.updateMatrix(),this.applyMatrix4(If.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zo).negate(),this.translate(zo.x,zo.y,zo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new un(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){on("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Gt(-1/0,-1/0,-1/0),new Gt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ts.setFromBufferAttribute(r),this.morphTargetsRelative?(xi.addVectors(this.boundingBox.min,ts.min),this.boundingBox.expandByPoint(xi),xi.addVectors(this.boundingBox.max,ts.max),this.boundingBox.expandByPoint(xi)):(this.boundingBox.expandByPoint(ts.min),this.boundingBox.expandByPoint(ts.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&on('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){on("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Gt,1/0);return}if(t){let n=this.boundingSphere.center;if(ts.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ua.setFromBufferAttribute(a),this.morphTargetsRelative?(xi.addVectors(ts.min,Ua.min),ts.expandByPoint(xi),xi.addVectors(ts.max,Ua.max),ts.expandByPoint(xi)):(ts.expandByPoint(Ua.min),ts.expandByPoint(Ua.max))}ts.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xi.fromBufferAttribute(a,c),l&&(zo.fromBufferAttribute(t,c),xi.add(zo)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&on('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){on("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ss(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let $=0;$<n.count;$++)a[$]=new Gt,l[$]=new Gt;let h=new Gt,p=new Gt,f=new Gt,u=new wn,d=new wn,x=new wn,m=new Gt,g=new Gt;function A($,q,O){c[$]=c[q]=c[O]=1,h.fromBufferAttribute(n,$),p.fromBufferAttribute(n,q),f.fromBufferAttribute(n,O),u.fromBufferAttribute(r,$),d.fromBufferAttribute(r,q),x.fromBufferAttribute(r,O),p.sub(h),f.sub(h),d.sub(u),x.sub(u);let N=1/(d.x*x.y-x.x*d.y);isFinite(N)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(N),g.copy(f).multiplyScalar(d.x).addScaledVector(p,-x.x).multiplyScalar(N),a[$].add(m),a[q].add(m),a[O].add(m),l[$].add(g),l[q].add(g),l[O].add(g))}let B=this.groups;B.length===0&&(B=[{start:0,count:t.count}]);for(let $=0,q=B.length;$<q;++$){let O=B[$],N=O.start,G=O.count;for(let M=N,C=N+G;M<C;M+=3)A(t.getX(M+0),t.getX(M+1),t.getX(M+2))}let L=new Gt,F=new Gt,T=new Gt,b=new Gt;function w($){T.fromBufferAttribute(s,$),b.copy(T);let q=a[$];L.copy(q),L.sub(T.multiplyScalar(T.dot(q))).normalize(),F.crossVectors(b,q);let N=F.dot(l[$])<0?-1:1;o.setXYZW($,L.x,L.y,L.z,N)}for(let $=0,q=n.count;$<q;++$)c[$]&&w($);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ss(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new Gt,r=new Gt,o=new Gt,a=new Gt,l=new Gt,c=new Gt,h=new Gt,p=new Gt;if(t)for(let f=0,u=t.count;f<u;f+=3){let d=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,f=new c.constructor(l.length*h),u=0,d=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)f[d++]=c[u++]}return new Ss(f,h,p)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let u=c[p];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pf=new Gt,Mm=new Gt,bm=new an,bs=class{constructor(t=new Gt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pf.subVectors(n,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Pf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bm.getNormalMatrix(t),s=this.coplanarPoint(Pf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sm=0,ws=class extends Vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=xc(),this.name="",this.type="Material",this.blending=ca,this.side=qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zf,this.blendDst=Jf,this.blendEquation=mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ul,this.stencilZFail=ul,this.stencilZPass=ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ke(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ke(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wn().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wn().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var dr=new Gt,Lf=new Gt,Yc=new Gt,Zc=new Gt,Ko=class{constructor(t=new Gt,e=new Gt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=dr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dr.copy(this.origin).addScaledVector(this.direction,e),dr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lf.copy(t).add(e).multiplyScalar(.5),Yc.copy(e).sub(t).normalize(),Zc.copy(this.origin).sub(Lf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Yc),a=Zc.dot(this.direction),l=-Zc.dot(Yc),c=Zc.lengthSq(),h=Math.abs(1-o*o),p,f,u,d;if(h>0)if(p=o*l-a,f=o*a-l,d=r*h,p>=0)if(f>=-d)if(f<=d){let x=1/h;p*=x,f*=x,u=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f<=-d?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c):f<=d?(p=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Lf).addScaledVector(Yc,f),u}intersectSphere(t,e){if(t.radius<0)return null;dr.subVectors(t.center,this.origin);let n=dr.dot(this.direction),s=dr.dot(dr)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,dr)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,f=t.y-o.y,u=t.z-o.z,d=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,A=n.y-o.y,B=n.z-o.z,L=Math.abs(l),F=Math.abs(c),T=Math.abs(h),b,w,$,q,O,N,G,M,C,H,U,k;if(L>=F&&L>=T?($=l,N=p,C=d,k=g,l>=0?(b=c,w=h,q=f,O=u,G=x,M=m,H=A,U=B):(b=h,w=c,q=u,O=f,G=m,M=x,H=B,U=A)):F>=T?($=c,N=f,C=x,k=A,c>=0?(b=h,w=l,q=u,O=p,G=m,M=d,H=B,U=g):(b=l,w=h,q=p,O=u,G=d,M=m,H=g,U=B)):($=h,N=u,C=m,k=B,h>=0?(b=l,w=c,q=p,O=f,G=d,M=x,H=g,U=A):(b=c,w=l,q=f,O=p,G=x,M=d,H=A,U=g)),$===0)return null;let R=b/$,z=w/$,X=1/$,ct=q-R*N,xt=O-z*N,st=G-R*C,vt=M-z*C,ht=H-R*k,At=U-z*k,Lt=ht*vt-At*st,ot=ct*At-xt*ht,Ct=st*xt-vt*ct;if(s){if(Lt<0||ot<0||Ct<0)return null}else if((Lt<0||ot<0||Ct<0)&&(Lt>0||ot>0||Ct>0))return null;let J=Lt+ot+Ct;if(J===0)return null;let Y=X*(Lt*N+ot*C+Ct*k);return(J>0?Y<0:Y>0)?null:this.at(Y/J,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ri=class extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ws,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pd=new En,lo=new Ko,Jc=new qs,Ld=new Gt,$c=new Gt,jc=new Gt,Kc=new Gt,Df=new Gt,Qc=new Gt,Dd=new Gt,tl=new Gt,mn=class extends hi{constructor(t=new Zn,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Qc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],p=r[l];h!==0&&(Df.fromBufferAttribute(p,t),o?Qc.addScaledVector(Df,h):Qc.addScaledVector(Df.sub(e),h))}e.add(Qc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jc.copy(n.boundingSphere),Jc.applyMatrix4(r),lo.copy(t.ray).recast(t.near),!(Jc.containsPoint(lo.origin)===!1&&(lo.intersectSphere(Jc,Ld)===null||lo.origin.distanceToSquared(Ld)>(t.far-t.near)**2))&&(Pd.copy(r).invert(),lo.copy(t.ray).applyMatrix4(Pd),!(n.boundingBox!==null&&lo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lo)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o[m.materialIndex],A=Math.max(m.start,u.start),B=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let L=A,F=B;L<F;L+=3){let T=a.getX(L),b=a.getX(L+1),w=a.getX(L+2);s=el(this,g,t,n,c,h,p,T,b,w),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=d,g=x;m<g;m+=3){let A=a.getX(m),B=a.getX(m+1),L=a.getX(m+2);s=el(this,o,t,n,c,h,p,A,B,L),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o[m.materialIndex],A=Math.max(m.start,u.start),B=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let L=A,F=B;L<F;L+=3){let T=L,b=L+1,w=L+2;s=el(this,g,t,n,c,h,p,T,b,w),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=d,g=x;m<g;m+=3){let A=m,B=m+1,L=m+2;s=el(this,o,t,n,c,h,p,A,B,L),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function wm(i,t,e,n,s,r,o,a){let l;if(t.side===Ti?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===qr,a),l===null)return null;tl.copy(a),tl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tl);return c<e.near||c>e.far?null:{distance:c,point:tl.clone(),object:i}}function el(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,$c),i.getVertexPosition(l,jc),i.getVertexPosition(c,Kc);let h=wm(i,t,e,n,$c,jc,Kc,Dd);if(h){let p=new Gt;Gr.getBarycoord(Dd,$c,jc,Kc,p),s&&(h.uv=Gr.getInterpolatedAttribute(s,a,l,c,p,new wn)),r&&(h.uv1=Gr.getInterpolatedAttribute(r,a,l,c,p,new wn)),o&&(h.normal=Gr.getInterpolatedAttribute(o,a,l,c,p,new Gt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Gt,materialIndex:0};Gr.getNormal($c,jc,Kc,f.normal),h.face=f,h.barycoord=p}return h}var ja=class extends ki{constructor(t=null,e=1,n=1,s,r,o,a,l,c=_i,h=_i,p,f){super(null,o,a,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ka=class extends Ss{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Go=new En,Nd=new En,nl=[],Ud=new Xs,Am=new En,Fa=new mn,Oa=new qs,Ys=class extends mn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ka(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Am)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Go),Ud.copy(t.boundingBox).applyMatrix4(Go),this.boundingBox.union(Ud)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Go),Oa.copy(t.boundingSphere).applyMatrix4(Go),this.boundingSphere.union(Oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(n),t.ray.intersectsSphere(Oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Go),Nd.multiplyMatrices(n,Go),Fa.matrixWorld=Nd,Fa.raycast(t,nl);for(let o=0,a=nl.length;o<a;o++){let l=nl[o];l.instanceId=r,l.object=this,e.push(l)}nl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ka(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ja(new Float32Array(s*this.count),s,this.count,$l,ds));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ho=new qs,Tm=new wn(.5,.5),il=new Gt,Vr=class{constructor(t=new bs,e=new bs,n=new bs,s=new bs,r=new bs,o=new bs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=us,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],u=r[7],d=r[8],x=r[9],m=r[10],g=r[11],A=r[12],B=r[13],L=r[14],F=r[15];if(s[0].setComponents(c-o,u-h,g-d,F-A).normalize(),s[1].setComponents(c+o,u+h,g+d,F+A).normalize(),s[2].setComponents(c+a,u+p,g+x,F+B).normalize(),s[3].setComponents(c-a,u-p,g-x,F-B).normalize(),n)s[4].setComponents(l,f,m,L).normalize(),s[5].setComponents(c-l,u-f,g-m,F-L).normalize();else if(s[4].setComponents(c-l,u-f,g-m,F-L).normalize(),e===us)s[5].setComponents(c+l,u+f,g+m,F+L).normalize();else if(e===Zo)s[5].setComponents(l,f,m,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ho.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ho.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ho)}intersectsSprite(t){ho.center.set(0,0,0);let e=Tm.distanceTo(t.center);return ho.radius=.7071067811865476+e,ho.applyMatrix4(t.matrixWorld),this.intersectsSphere(ho)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(il.x=s.normal.x>0?t.max.x:t.min.x,il.y=s.normal.y>0?t.max.y:t.min.y,il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fd=new En,Al=class i{constructor(){this.coordinateSystem=us,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vr),n[s].setFromProjectionMatrix(Fd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qo=class extends ws{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Tl=new Gt,El=new Gt,Od=new En,Ba=new Ko,sl=new qs,Nf=new Gt,Bd=new Gt,Rl=class extends hi{constructor(t=new Zn,e=new Qo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Tl.fromBufferAttribute(e,s-1),El.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Tl.distanceTo(El);t.setAttribute("lineDistance",new un(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,t.ray.intersectsSphere(sl)===!1)return;Od.copy(s).invert(),Ba.copy(t.ray).applyMatrix4(Od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=u,m=d-1;x<m;x+=c){let g=h.getX(x),A=h.getX(x+1),B=rl(this,t,Ba,l,g,A,x);B&&e.push(B)}if(this.isLineLoop){let x=h.getX(d-1),m=h.getX(u),g=rl(this,t,Ba,l,x,m,d-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=u,m=d-1;x<m;x+=c){let g=rl(this,t,Ba,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=rl(this,t,Ba,l,d-1,u,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Tl.fromBufferAttribute(a,s),El.fromBufferAttribute(a,r),e.distanceSqToSegment(Tl,El,Nf,Bd)>n)return;Nf.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Nf);if(!(c<t.near||c>t.far))return{distance:c,point:Bd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var kd=new Gt,zd=new Gt,ta=class extends Rl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)kd.fromBufferAttribute(e,s),zd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kd.distanceTo(zd);t.setAttribute("lineDistance",new un(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fo=class extends ws{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gd=new En,zf=new Ko,ol=new qs,al=new Gt,ea=class extends hi{constructor(t=new Zn,e=new fo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(s),ol.radius+=r,t.ray.intersectsSphere(ol)===!1)return;Gd.copy(s).invert(),zf.copy(t.ray).applyMatrix4(Gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let d=f,x=u;d<x;d++){let m=c.getX(d);al.fromBufferAttribute(p,m),Vd(al,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let d=f,x=u;d<x;d++)al.fromBufferAttribute(p,d),Vd(al,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vd(i,t,e,n,s,r,o){let a=zf.distanceSqToPoint(i);if(a<e){let l=new Gt;zf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Qa=class extends ki{constructor(t=[],e=go,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},na=class extends ki{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gr=class extends ki{constructor(t,e,n=As,s,r,o,a=_i,l=_i,c,h=mr,p=1){if(h!==mr&&h!==vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $o(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},tc=class extends gr{constructor(t,e=As,n=go,s,r,o=_i,a=_i,l,c=mr){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ec=class extends ki{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ia=class i extends Zn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],f=0,u=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new un(c,3)),this.setAttribute("normal",new un(h,3)),this.setAttribute("uv",new un(p,2));function d(x,m,g,A,B,L,F,T,b,w,$){let q=L/b,O=F/w,N=L/2,G=F/2,M=T/2,C=b+1,H=w+1,U=0,k=0,R=new Gt;for(let z=0;z<H;z++){let X=z*O-G;for(let ct=0;ct<C;ct++){let xt=ct*q-N;R[x]=xt*A,R[m]=X*B,R[g]=M,c.push(R.x,R.y,R.z),R[x]=0,R[m]=0,R[g]=T>0?1:-1,h.push(R.x,R.y,R.z),p.push(ct/b),p.push(1-z/w),U+=1}}for(let z=0;z<w;z++)for(let X=0;X<b;X++){let ct=f+X+C*z,xt=f+X+C*(z+1),st=f+(X+1)+C*(z+1),vt=f+(X+1)+C*z;l.push(ct,xt,vt),l.push(xt,st,vt),k+=6}a.addGroup(u,k,$),u+=k,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ns=class i extends Zn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=t/a,f=e/l,u=[],d=[],x=[],m=[];for(let g=0;g<h;g++){let A=g*f-o;for(let B=0;B<c;B++){let L=B*p-r;d.push(L,-A,0),x.push(0,0,1),m.push(B/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let A=0;A<a;A++){let B=A+c*g,L=A+c*(g+1),F=A+1+c*(g+1),T=A+1+c*g;u.push(B,L,T),u.push(L,F,T)}this.setIndex(u),this.setAttribute("position",new un(d,3)),this.setAttribute("normal",new un(x,3)),this.setAttribute("uv",new un(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var nc=class i extends Zn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new Gt,f=new Gt,u=[],d=[],x=[],m=[];for(let g=0;g<=n;g++){let A=[],B=g/n,L=o+B*a,F=t*Math.cos(L),T=Math.sqrt(t*t-F*F),b=0;g===0&&o===0?b=.5/e:g===n&&l===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){let $=w/e,q=s+$*r;p.x=-T*Math.cos(q),p.y=F,p.z=T*Math.sin(q),d.push(p.x,p.y,p.z),f.copy(p).normalize(),x.push(f.x,f.y,f.z),m.push($+b,1-B),A.push(c++)}h.push(A)}for(let g=0;g<n;g++)for(let A=0;A<e;A++){let B=h[g][A+1],L=h[g][A],F=h[g+1][A],T=h[g+1][A+1];(g!==0||o>0)&&u.push(B,L,T),(g!==n-1||l<Math.PI)&&u.push(L,F,T)}this.setIndex(u),this.setAttribute("position",new un(d,3)),this.setAttribute("normal",new un(x,3)),this.setAttribute("uv",new un(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function _o(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hd(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pi(i){let t={};for(let e=0;e<i.length;e++){let n=_o(i[e]);for(let s in n)t[s]=n[s]}return t}function Hd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Em(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sn.workingColorSpace}var Up={clone:_o,merge:Pi},Rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,is=class extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rm,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_o(t.uniforms),this.uniformsGroups=Em(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new wn().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Yn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new an().fromArray(s.value);break;case"m4":this.uniforms[n].value=new En().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cl=class extends is{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xr=class extends ws{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new wn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ws,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ss=class extends ws{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new wn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ws,this.combine=Wl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Il=class extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pl=class extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends Hr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Of,endingEnd:Of}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bf:r=t,a=2*e-n;break;case kf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bf:o=t,l=2*n-e;break;case kf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,u=this._weightNext,d=(n-e)/(s-e),x=d*d,m=x*d,g=-f*m+2*f*x-f*d,A=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*d+1,B=(-1-u)*m+(1.5+u)*x+.5*d,L=u*m-u*x;for(let F=0;F!==a;++F)r[F]=g*o[h+F]+A*o[c+F]+B*o[l+F]+L*o[p+F];return r}},Dl=class extends Hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),p=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*h;return r}},Nl=class extends Hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ul=class extends Hr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let d=(n-e)/(s-e),x=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*d;return r}let f=a*2,u=t-1;for(let d=0;d!==a;++d){let x=o[c+d],m=o[l+d],g=u*f+d*2,A=p[g],B=p[g+1],L=t*f+d*2,F=h[L],T=h[L+1],b=Pm(n,e,A,F,s);r[d]=Fp(b,x,B,T,m)}return r}};function Fp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Im(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Pm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Fp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Im(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var rs=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vo(e,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vo(t.times,Array),values:Vo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),cl(t.settings)&&(n.settings={inTangents:Vo(t.settings.inTangents,Array),outTangents:Vo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ul(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case za:e=this.InterpolantFactoryMethodDiscrete;break;case Ml:e=this.InterpolantFactoryMethodLinear;break;case fl:e=this.InterpolantFactoryMethodSmooth;break;case Ff:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return Ff}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;cl(this.settings)&&(Wd(this.settings.inTangents,t),Wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;cl(this.settings)&&(Xd(this.settings.inTangents,t),Xd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(on("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(on("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){on("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){on("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){on("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*n,f=p-n,u=p+n;for(let d=0;d!==n;++d){let x=e[p+d];if(x!==e[f+d]||x!==e[u+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[p+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}rs.prototype.ValueTypeName="";rs.prototype.TimeBufferType=Float32Array;rs.prototype.ValueBufferType=Float32Array;rs.prototype.DefaultInterpolation=Ml;var Wr=class extends rs{constructor(t,e,n){super(t,e,n)}};Wr.prototype.ValueTypeName="bool";Wr.prototype.ValueBufferType=Array;Wr.prototype.DefaultInterpolation=za;Wr.prototype.InterpolantFactoryMethodLinear=void 0;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}};Fl.prototype.ValueTypeName="color";var Ol=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="number";var Bl=class extends Hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Hs.slerpFlat(r,0,o,c-a,o,c,l);return r}},ic=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};ic.prototype.ValueTypeName="quaternion";ic.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends rs{constructor(t,e,n){super(t,e,n)}};Xr.prototype.ValueTypeName="string";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=za;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}};kl.prototype.ValueTypeName="vector";var zl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let u=c[p],d=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Op=new zl,Gl=class{constructor(t){this.manager=t!==void 0?t:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var sa=class extends hi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},sc=class extends sa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Uf=new En,qd=new Gt,Yd=new Gt,rc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wn(512,512),this.mapType=Wi,this.map=null,this.mapPass=null,this.matrix=new En,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new wn(1,1),this._viewportCount=1,this._viewports=[new Yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qd.setFromMatrixPosition(t.matrixWorld),e.position.copy(qd),Yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Uf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Uf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Zo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Uf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ll=new Gt,hl=new Hs,zs=new Gt,oc=class extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new En,this.projectionMatrix=new En,this.projectionMatrixInverse=new En,this.coordinateSystem=us,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ll,hl,zs),zs.x===1&&zs.y===1&&zs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,hl,zs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ll,hl,zs),zs.x===1&&zs.y===1&&zs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,hl,zs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zr=new Gt,Zd=new wn,Jd=new wn,Ai=class extends oc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(df*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(df*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zr.x,zr.y).multiplyScalar(-t/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zr.x,zr.y).multiplyScalar(-t/zr.z)}getViewSize(t,e){return this.getViewBounds(t,Zd,Jd),e.subVectors(Jd,Zd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(df*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gf=class extends rc{constructor(){super(new Ai(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Wa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ac=class extends sa{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var cc=class extends oc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vf=class extends rc{constructor(){super(new cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.shadow=new Vf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ho=-90,Wo=1,oa=class extends hi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ai(Ho,Wo,t,e);s.layers=this.layers,this.add(s);let r=new Ai(Ho,Wo,t,e);r.layers=this.layers,this.add(r);let o=new Ai(Ho,Wo,t,e);o.layers=this.layers,this.add(o);let a=new Ai(Ho,Wo,t,e);a.layers=this.layers,this.add(a);let l=new Ai(Ho,Wo,t,e);l.layers=this.layers,this.add(l);let c=new Ai(Ho,Wo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===us)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,f,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Vl=class extends Ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xu="\\[\\]\\.:\\/",Lm=new RegExp("["+xu+"]","g"),_u="[^"+xu+"]",Dm="[^"+xu.replace("\\.","")+"]",Nm=/((?:WC+[\/:])*)/.source.replace("WC",_u),Um=/(WCOD+)?/.source.replace("WCOD",Dm),Fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),Om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),Bm=new RegExp("^"+Nm+Um+Fm+Om+"$"),km=["material","materials","bones","map"],Hf=class{constructor(t,e,n){let s=n||Wn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Wn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(t){let e=Bm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);km.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){on("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){on("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){on("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){on("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){on("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){on("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){on("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;on("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){on("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){on("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wn.Composite=Hf;Wn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wn.prototype.GetterByBindingType=[Wn.prototype._getValue_direct,Wn.prototype._getValue_array,Wn.prototype._getValue_arrayElement,Wn.prototype._getValue_toArray];Wn.prototype.SetterByBindingTypeAndVersioning=[[Wn.prototype._setValue_direct,Wn.prototype._setValue_direct_setNeedsUpdate,Wn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wn.prototype._setValue_array,Wn.prototype._setValue_array_setNeedsUpdate,Wn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wn.prototype._setValue_arrayElement,Wn.prototype._setValue_arrayElement_setNeedsUpdate,Wn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wn.prototype._setValue_fromArray,Wn.prototype._setValue_fromArray_setNeedsUpdate,Wn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sy=new Float32Array(1);var wu=class wu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};wu.prototype.isMatrix2=!0;var Wf=wu;function yu(i,t,e,n){let s=zm(n);switch(e){case cu:return i*t;case $l:return i*t/s.components*s.byteLength;case jl:return i*t/s.components*s.byteLength;case Yr:return i*t*2/s.components*s.byteLength;case Kl:return i*t*2/s.components*s.byteLength;case lu:return i*t*3/s.components*s.byteLength;case Es:return i*t*4/s.components*s.byteLength;case Ql:return i*t*4/s.components*s.byteLength;case hc:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eh:case ih:return Math.max(i,16)*Math.max(t,8)/4;case th:case nh:return Math.max(i,8)*Math.max(t,8)/2;case sh:case rh:case ah:case ch:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oh:case pc:case lh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ph:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _h:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wh:case Ah:case Th:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Eh:case Rh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mc:case Ch:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zm(i){switch(i){case Wi:case su:return{byteLength:1,components:1};case fa:case ru:case Ts:return{byteLength:2,components:1};case Zl:case Jl:return{byteLength:2,components:4};case As:case Yl:case ds:return{byteLength:4,components:1};case ou:case au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function r0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,p=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,h);else{p.sort((u,d)=>u.start-d.start);let f=0;for(let u=1;u<p.length;u++){let d=p[f],x=p[u];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++f,p[f]=x)}p.length=f+1;for(let u=0,d=p.length;u<d;u++){let x=p[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jm=`#ifdef USE_AOMAP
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
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jm=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n1=`#ifdef USE_IRIDESCENCE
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
#endif`,i1=`#ifdef USE_BUMPMAP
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,l1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,u1=`#define PI 3.141592653589793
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
} // validated`,d1=`vec3 transformedNormal = objectNormal;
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
#endif`,p1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_1="gl_FragColor = linearToOutputTexel( gl_FragColor );",y1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C1=`#ifdef USE_GRADIENTMAP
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
}`,I1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,N1=`#ifdef USE_ENVMAP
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
#endif`,U1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k1=`PhysicalMaterial material;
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
#endif`,z1=`uniform sampler2D dfgLUT;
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
}`,G1=`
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
#endif`,V1=`#if defined( RE_IndirectDiffuse )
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
#endif`,H1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,X1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K1=`#if defined( USE_POINTS_UV )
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
#endif`,Q1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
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
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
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
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform float backgroundBlurriness;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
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
}`,Jg=`#if DEPTH_PACKING == 3200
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
}`,$g=`#define DISTANCE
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
}`,jg=`#define DISTANCE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t2=`uniform float scale;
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
}`,e2=`uniform vec3 diffuse;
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
}`,n2=`#include <common>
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
}`,i2=`uniform vec3 diffuse;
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
}`,s2=`#define LAMBERT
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
}`,r2=`#define LAMBERT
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
}`,o2=`#define MATCAP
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
}`,a2=`#define MATCAP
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
}`,c2=`#define NORMAL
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
}`,l2=`#define NORMAL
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
}`,h2=`#define PHONG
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
}`,f2=`#define PHONG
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
}`,u2=`#define STANDARD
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
}`,d2=`#define STANDARD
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
}`,p2=`#define TOON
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
}`,m2=`#define TOON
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
}`,g2=`uniform float size;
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
}`,x2=`uniform vec3 diffuse;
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
}`,_2=`#include <common>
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
}`,y2=`uniform vec3 color;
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
}`,v2=`uniform float rotation;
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
}`,M2=`uniform vec3 diffuse;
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
}`,hn={alphahash_fragment:Hm,alphahash_pars_fragment:Wm,alphamap_fragment:Xm,alphamap_pars_fragment:qm,alphatest_fragment:Ym,alphatest_pars_fragment:Zm,aomap_fragment:Jm,aomap_pars_fragment:$m,batching_pars_vertex:jm,batching_vertex:Km,begin_vertex:Qm,beginnormal_vertex:t1,bsdfs:e1,iridescence_fragment:n1,bumpmap_pars_fragment:i1,clipping_planes_fragment:s1,clipping_planes_pars_fragment:r1,clipping_planes_pars_vertex:o1,clipping_planes_vertex:a1,color_fragment:c1,color_pars_fragment:l1,color_pars_vertex:h1,color_vertex:f1,common:u1,defaultnormal_vertex:d1,displacementmap_pars_vertex:p1,displacementmap_vertex:m1,emissivemap_fragment:g1,emissivemap_pars_fragment:x1,colorspace_fragment:_1,colorspace_pars_fragment:y1,envmap_fragment:v1,envmap_common_pars_fragment:M1,envmap_pars_fragment:b1,envmap_pars_vertex:S1,envmap_physical_pars_fragment:N1,envmap_vertex:w1,fog_vertex:A1,fog_pars_vertex:T1,fog_fragment:E1,fog_pars_fragment:R1,gradientmap_pars_fragment:C1,lightmap_pars_fragment:I1,lights_lambert_fragment:P1,lights_lambert_pars_fragment:L1,lights_pars_begin:D1,lights_toon_fragment:U1,lights_toon_pars_fragment:F1,lights_phong_fragment:O1,lights_phong_pars_fragment:B1,lights_physical_fragment:k1,lights_physical_pars_fragment:z1,lights_fragment_begin:G1,lights_fragment_maps:V1,lights_fragment_end:H1,lightprobes_pars_fragment:W1,logdepthbuf_fragment:X1,logdepthbuf_pars_fragment:q1,logdepthbuf_pars_vertex:Y1,logdepthbuf_vertex:Z1,map_fragment:J1,map_pars_fragment:$1,map_particle_fragment:j1,map_particle_pars_fragment:K1,metalnessmap_fragment:Q1,metalnessmap_pars_fragment:tg,morphinstance_vertex:eg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:og,normal_fragment_maps:ag,normal_pars_fragment:cg,normal_pars_vertex:lg,normal_vertex:hg,normalmap_pars_fragment:fg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:xg,premultiplied_alpha_fragment:_g,project_vertex:yg,dithering_fragment:vg,dithering_pars_fragment:Mg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Ag,shadowmap_vertex:Tg,shadowmask_pars_fragment:Eg,skinbase_vertex:Rg,skinning_pars_vertex:Cg,skinning_vertex:Ig,skinnormal_vertex:Pg,specularmap_fragment:Lg,specularmap_pars_fragment:Dg,tonemapping_fragment:Ng,tonemapping_pars_fragment:Ug,transmission_fragment:Fg,transmission_pars_fragment:Og,uv_pars_fragment:Bg,uv_pars_vertex:kg,uv_vertex:zg,worldpos_vertex:Gg,background_vert:Vg,background_frag:Hg,backgroundCube_vert:Wg,backgroundCube_frag:Xg,cube_vert:qg,cube_frag:Yg,depth_vert:Zg,depth_frag:Jg,distance_vert:$g,distance_frag:jg,equirect_vert:Kg,equirect_frag:Qg,linedashed_vert:t2,linedashed_frag:e2,meshbasic_vert:n2,meshbasic_frag:i2,meshlambert_vert:s2,meshlambert_frag:r2,meshmatcap_vert:o2,meshmatcap_frag:a2,meshnormal_vert:c2,meshnormal_frag:l2,meshphong_vert:h2,meshphong_frag:f2,meshphysical_vert:u2,meshphysical_frag:d2,meshtoon_vert:p2,meshtoon_frag:m2,points_vert:g2,points_frag:x2,shadow_vert:_2,shadow_frag:y2,sprite_vert:v2,sprite_frag:M2},Ie={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new an},alphaMap:{value:null},alphaMapTransform:{value:new an},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new an}},envmap:{envMap:{value:null},envMapRotation:{value:new an},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new an}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new an}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new an},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new an},normalScale:{value:new wn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new an},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new an}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new an}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new an}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new an},alphaTest:{value:0},uvTransform:{value:new an}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new wn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new an},alphaMap:{value:null},alphaMapTransform:{value:new an},alphaTest:{value:0}}},$s={basic:{uniforms:Pi([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:hn.meshbasic_vert,fragmentShader:hn.meshbasic_frag},lambert:{uniforms:Pi([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:hn.meshlambert_vert,fragmentShader:hn.meshlambert_frag},phong:{uniforms:Pi([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:hn.meshphong_vert,fragmentShader:hn.meshphong_frag},standard:{uniforms:Pi([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hn.meshphysical_vert,fragmentShader:hn.meshphysical_frag},toon:{uniforms:Pi([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ze(0)}}]),vertexShader:hn.meshtoon_vert,fragmentShader:hn.meshtoon_frag},matcap:{uniforms:Pi([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:hn.meshmatcap_vert,fragmentShader:hn.meshmatcap_frag},points:{uniforms:Pi([Ie.points,Ie.fog]),vertexShader:hn.points_vert,fragmentShader:hn.points_frag},dashed:{uniforms:Pi([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hn.linedashed_vert,fragmentShader:hn.linedashed_frag},depth:{uniforms:Pi([Ie.common,Ie.displacementmap]),vertexShader:hn.depth_vert,fragmentShader:hn.depth_frag},normal:{uniforms:Pi([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:hn.meshnormal_vert,fragmentShader:hn.meshnormal_frag},sprite:{uniforms:Pi([Ie.sprite,Ie.fog]),vertexShader:hn.sprite_vert,fragmentShader:hn.sprite_frag},background:{uniforms:{uvTransform:{value:new an},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:hn.background_vert,fragmentShader:hn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new an}},vertexShader:hn.backgroundCube_vert,fragmentShader:hn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:hn.cube_vert,fragmentShader:hn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hn.equirect_vert,fragmentShader:hn.equirect_frag},distance:{uniforms:Pi([Ie.common,Ie.displacementmap,{referencePosition:{value:new Gt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:hn.distance_vert,fragmentShader:hn.distance_frag},shadow:{uniforms:Pi([Ie.lights,Ie.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:hn.shadow_vert,fragmentShader:hn.shadow_frag}};$s.physical={uniforms:Pi([$s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new an},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new an},clearcoatNormalScale:{value:new wn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new an},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new an},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new an},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new an},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new an},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new an},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new an},transmissionSamplerSize:{value:new wn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new an},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new an},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new an},anisotropyVector:{value:new wn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new an}}]),vertexShader:hn.meshphysical_vert,fragmentShader:hn.meshphysical_frag};var Ih={r:0,b:0,g:0},b2=new En,o0=new an;o0.set(-1,0,0,0,1,0,0,0,1);function S2(i,t,e,n,s,r){let o=new Ze(0),a=s===!0?0:1,l,c,h=null,p=0,f=null;function u(A){let B=A.isScene===!0?A.background:null;if(B&&B.isTexture){let L=A.backgroundBlurriness>0;B=t.get(B,L)}return B}function d(A){let B=!1,L=u(A);L===null?m(o,a):L&&L.isColor&&(m(L,1),B=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?e.buffers.color.setClear(0,0,0,1,r):F==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||B)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,B){let L=u(B);L&&L.isCubeTexture?(c===void 0&&(c=new mn(new ia(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:_o($s.backgroundCube.uniforms),vertexShader:$s.backgroundCube.vertexShader,fragmentShader:$s.backgroundCube.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(F,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=L,c.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b2.makeRotationFromEuler(B.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(o0),c.material.toneMapped=Sn.getTransfer(L.colorSpace)!==Pn,(h!==L||p!==L.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=L,p=L.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new mn(new ns(2,2),new is({name:"BackgroundMaterial",uniforms:_o($s.background.uniforms),vertexShader:$s.background.vertexShader,fragmentShader:$s.background.fragmentShader,side:qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,l.material.toneMapped=Sn.getTransfer(L.colorSpace)!==Pn,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||p!==L.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=L,p=L.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function m(A,B){A.getRGB(Ih,gu(i)),e.buffers.color.setClear(Ih.r,Ih.g,Ih.b,B,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,B=1){o.set(A),a=B,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,m(o,a)},render:d,addToRenderList:x,dispose:g}}function w2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(O,N,G,M,C){let H=!1,U=p(O,M,G,N);r!==U&&(r=U,c(r.object)),H=u(O,M,G,C),H&&d(O,M,G,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,L(O,N,G,M),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function p(O,N,G,M){let C=M.wireframe===!0,H=n[N.id];H===void 0&&(H={},n[N.id]=H);let U=O.isInstancedMesh===!0?O.id:0,k=H[U];k===void 0&&(k={},H[U]=k);let R=k[G.id];R===void 0&&(R={},k[G.id]=R);let z=R[C];return z===void 0&&(z=f(l()),R[C]=z),z}function f(O){let N=[],G=[],M=[];for(let C=0;C<e;C++)N[C]=0,G[C]=0,M[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:M,object:O,attributes:{},index:null}}function u(O,N,G,M){let C=r.attributes,H=N.attributes,U=0,k=G.getAttributes();for(let R in k)if(k[R].location>=0){let X=C[R],ct=H[R];if(ct===void 0&&(R==="instanceMatrix"&&O.instanceMatrix&&(ct=O.instanceMatrix),R==="instanceColor"&&O.instanceColor&&(ct=O.instanceColor)),X===void 0||X.attribute!==ct||ct&&X.data!==ct.data)return!0;U++}return r.attributesNum!==U||r.index!==M}function d(O,N,G,M){let C={},H=N.attributes,U=0,k=G.getAttributes();for(let R in k)if(k[R].location>=0){let X=H[R];X===void 0&&(R==="instanceMatrix"&&O.instanceMatrix&&(X=O.instanceMatrix),R==="instanceColor"&&O.instanceColor&&(X=O.instanceColor));let ct={};ct.attribute=X,X&&X.data&&(ct.data=X.data),C[R]=ct,U++}r.attributes=C,r.attributesNum=U,r.index=M}function x(){let O=r.newAttributes;for(let N=0,G=O.length;N<G;N++)O[N]=0}function m(O){g(O,0)}function g(O,N){let G=r.newAttributes,M=r.enabledAttributes,C=r.attributeDivisors;G[O]=1,M[O]===0&&(i.enableVertexAttribArray(O),M[O]=1),C[O]!==N&&(i.vertexAttribDivisor(O,N),C[O]=N)}function A(){let O=r.newAttributes,N=r.enabledAttributes;for(let G=0,M=N.length;G<M;G++)N[G]!==O[G]&&(i.disableVertexAttribArray(G),N[G]=0)}function B(O,N,G,M,C,H,U){U===!0?i.vertexAttribIPointer(O,N,G,C,H):i.vertexAttribPointer(O,N,G,M,C,H)}function L(O,N,G,M){x();let C=M.attributes,H=G.getAttributes(),U=N.defaultAttributeValues;for(let k in H){let R=H[k];if(R.location>=0){let z=C[k];if(z===void 0&&(k==="instanceMatrix"&&O.instanceMatrix&&(z=O.instanceMatrix),k==="instanceColor"&&O.instanceColor&&(z=O.instanceColor)),z!==void 0){let X=z.normalized,ct=z.itemSize,xt=t.get(z);if(xt===void 0)continue;let st=xt.buffer,vt=xt.type,ht=xt.bytesPerElement,At=vt===i.INT||vt===i.UNSIGNED_INT||z.gpuType===Yl;if(z.isInterleavedBufferAttribute){let Lt=z.data,ot=Lt.isInterleavedBuffer===!0?Lt.stride:Lt.itemSize,Ct=z.offset;if(Lt.isInstancedInterleavedBuffer||Lt.isInstancedBufferAttribute){for(let J=0;J<R.locationSize;J++)g(R.location+J,Lt.meshPerAttribute);O.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let J=0;J<R.locationSize;J++)m(R.location+J);i.bindBuffer(i.ARRAY_BUFFER,st);for(let J=0;J<R.locationSize;J++)B(R.location+J,ct/R.locationSize,vt,X,ot*ht,(Ct+ct/R.locationSize*J)*ht,At)}else{if(z.isInstancedBufferAttribute){for(let Lt=0;Lt<R.locationSize;Lt++)g(R.location+Lt,z.meshPerAttribute);O.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Lt=0;Lt<R.locationSize;Lt++)m(R.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Lt=0;Lt<R.locationSize;Lt++)B(R.location+Lt,ct/R.locationSize,vt,X,ct*ht,ct/R.locationSize*Lt*ht,At)}}else if(U!==void 0){let X=U[k];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(R.location,X);break;case 3:i.vertexAttrib3fv(R.location,X);break;case 4:i.vertexAttrib4fv(R.location,X);break;default:i.vertexAttrib1fv(R.location,X)}}}}A()}function F(){$();for(let O in n){let N=n[O];for(let G in N){let M=N[G];for(let C in M){let H=M[C];for(let U in H)h(H[U].object),delete H[U];delete M[C]}}delete n[O]}}function T(O){if(n[O.id]===void 0)return;let N=n[O.id];for(let G in N){let M=N[G];for(let C in M){let H=M[C];for(let U in H)h(H[U].object),delete H[U];delete M[C]}}delete n[O.id]}function b(O){for(let N in n){let G=n[N];for(let M in G){let C=G[M];if(C[O.id]===void 0)continue;let H=C[O.id];for(let U in H)h(H[U].object),delete H[U];delete C[O.id]}}}function w(O){for(let N in n){let G=n[N],M=O.isInstancedMesh===!0?O.id:0,C=G[M];if(C!==void 0){for(let H in C){let U=C[H];for(let k in U)h(U[k].object),delete U[k];delete C[H]}delete G[M],Object.keys(G).length===0&&delete n[N]}}}function $(){q(),o=!0,r!==s&&(r=s,c(r.object))}function q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:$,resetDefaultState:q,dispose:F,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function A2(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function T2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Es&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let w=b===Ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Wi&&b!==ds&&!w&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),B=i.getParameter(i.MAX_VARYING_VECTORS),L=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:A,maxVaryings:B,maxFragmentUniforms:L,maxSamples:F,samples:T}}function E2(i){let t=this,e=null,n=0,s=!1,r=!1,o=new bs,a=new an,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||n!==0||s;return s=f,n=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,u){let d=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,g=i.get(p);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let A=r?0:n,B=A*4,L=g.clippingState||null;l.value=L,L=h(d,f,B,u);for(let F=0;F!==B;++F)L[F]=e[F];g.clippingState=L,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,f,u,d){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,d!==!0||m===null){let g=u+x*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<g)&&(m=new Float32Array(g));for(let B=0,L=u;B!==x;++B,L+=4)o.copy(p[B]).applyMatrix4(A,a),o.normal.toArray(m,L),m[L+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var vc=class extends es{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ia(5,5,5),r=new is({name:"CubemapFromEquirect",uniforms:_o(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ti,blending:po});r.uniforms.tEquirect.value=e;let o=new mn(s,r),a=e.minFilter;return e.minFilter===yr&&(e.minFilter=Bi),new oa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Bp=256,R2=3,C2=20,a0=256,c0=16,I2=3,P2=new Gt,L2=new Ze,Lh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new oa(1,10,null),this._boxMesh=new mn(new ia(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=P2}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(L2));let m=new oa(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bp,Dp(t))}_fromTexture(t,e){t.mapping===go||t.mapping===la?this._setSize(t.image.length===0?Bp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=kp(t,!1,!1),n=Math.log2(t)-R2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===go||t.mapping===la?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=D2(),this._integrationMaterial=N2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/c0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-I2)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(a0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=U2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function kp(i,t,e){return new vc(i,{minFilter:yr,generateMipmaps:t,type:Ts,colorSpace:Ga,depthBuffer:e})}function Mc(i,t,e){return new is({name:i,uniforms:t,vertexShader:hn.cube_vert,fragmentShader:e,side:Ti,blending:po,depthTest:!1,depthWrite:!1})}function D2(){return Mc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${a0}u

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
	`)}function N2(){return Mc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c0}},`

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
	`)}function U2(){return Mc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C2}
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
	`)}function zp(){return Mc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gp(){return Mc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function F2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===ha||u===Xl)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new vc(d.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,d=u===ha||u===Xl,x=u===go||u===la;if(d||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Lh(i)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let A=f.image;return d&&A&&A.height>0||x&&A&&l(A)?(n===null&&(n=new Lh(i)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===ha?f.mapping=go:u===Xl&&(f.mapping=la),f}function l(f){let u=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&u++;return u===d}function c(f){let u=f.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function O2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ka("WebGLRenderer: "+n+" extension not supported."),s}}}function B2(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function p(d){let x=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let A=x!==null?x.array.length:m.array.length/3-1,B=m.count>=65535?$a:Ja,L=new B(Math.ceil(A/3)*6,1),F=L.array;if(x!==null){let b=x.array;g=x.version;for(let w=0,$=0;w<A;w+=3){let q=b[w+0],O=b[w+1],N=b[w+2];F[$++]=q,F[$++]=O,F[$++]=O,F[$++]=N,F[$++]=N,F[$++]=q}}else{g=m.version;for(let b=0,w=0;b<A;b+=3){let $=b+0,q=b+1,O=b+2;F[w++]=$,F[w++]=q,F[w++]=q,F[w++]=O,F[w++]=O,F[w++]=$}}L.version=g;let T=r.get(d);T&&t.remove(T),r.set(d,L)}function f(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&p(d)}else p(d);return r.get(d)}function u(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function k2(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*o),e.update(f,n,1)}function c(p,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,p*o,u),e.update(f,n,u))}function h(p,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function z2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:on("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function G2(i,t,e){let n=new WeakMap,s=new Yn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==p){let $=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",$)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],B=0;u===!0&&(B=1),d===!0&&(B=2),x===!0&&(B=3);let L=a.attributes.position.count*B,F=1;L>t.maxTextureSize&&(F=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);let T=new Float32Array(L*F*4*p),b=new Xa(T,L,F,p);b.type=ds,b.needsUpdate=!0;let w=B*4;for(let q=0;q<p;q++){let O=m[q],N=g[q],G=A[q],M=L*F*4*q;for(let C=0;C<O.count;C++){let H=C*w;u===!0&&(s.fromBufferAttribute(O,C),T[M+H+0]=s.x,T[M+H+1]=s.y,T[M+H+2]=s.z,T[M+H+3]=0),d===!0&&(s.fromBufferAttribute(N,C),T[M+H+4]=s.x,T[M+H+5]=s.y,T[M+H+6]=s.z,T[M+H+7]=0),x===!0&&(s.fromBufferAttribute(G,C),T[M+H+8]=s.x,T[M+H+9]=s.y,T[M+H+10]=s.z,T[M+H+11]=G.itemSize===4?s.w:1)}}f={count:p,texture:b,size:new wn(L,F)},n.set(a,f),a.addEventListener("dispose",$)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let d=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function V2(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var H2={[$f]:"LINEAR_TONE_MAPPING",[jf]:"REINHARD_TONE_MAPPING",[Kf]:"CINEON_TONE_MAPPING",[Qf]:"ACES_FILMIC_TONE_MAPPING",[eu]:"AGX_TONE_MAPPING",[nu]:"NEUTRAL_TONE_MAPPING",[tu]:"CUSTOM_TONE_MAPPING"};function W2(i,t,e,n,s,r){let o=new es(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Zn;h.setAttribute("position",new un([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new un([0,2,0,0,2,0],2));let p=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new mn(h,p),u=new cc(-1,1,1,-1,0,1),d=null,x=null,m=!1,g,A=null,B=[],L=!1;this.setSize=function(F,T){o.setSize(F,T),a!==null&&a.setSize(F,T),l!==null&&l.setSize(F,T);for(let b=0;b<B.length;b++){let w=B[b];w.setSize&&w.setSize(F,T)}},this.setEffects=function(F){B=F,L=B.length>0&&B[0].isRenderPass===!0;let T=o.width,b=o.height;B.length>0&&a===null&&(a=new es(T,b,{type:Ts,depthBuffer:!1,stencilBuffer:!1}),l=new es(T,b,{type:Ts,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&B.some($=>$.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new gr(T,b),r===!0&&(c.format=vr,c.type=xo)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let $=0;$<B.length;$++){let q=B[$];q.setSize&&q.setSize(T,b),w&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(c)}},this.begin=function(F,T){if(m||F.toneMapping===Zs&&B.length===0)return!1;if(A=T,T!==null){let b=T.width,w=T.height;(o.width!==b||o.height!==w)&&this.setSize(b,w)}return L===!1&&F.setRenderTarget(o),g=F.toneMapping,F.toneMapping=Zs,!0},this.hasRenderPass=function(){return L},this.end=function(F,T){F.toneMapping=g,m=!0;let b=o,w=a;for(let $=0;$<B.length;$++){let q=B[$];q.enabled!==!1&&(q.render(F,w,b,T),q.needsSwap!==!1&&(b=w,w=w===a?l:a))}if(d!==F.outputColorSpace||x!==F.toneMapping){d=F.outputColorSpace,x=F.toneMapping,p.defines={},Sn.getTransfer(d)===Pn&&(p.defines.SRGB_TRANSFER="");let $=H2[x];$&&(p.defines[$]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=b.texture,F.setRenderTarget(A),F.render(f,u),A=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var l0=new ki,h0=new gr(1,1),f0=new tc(1),u0=new Xa,d0=new wl,p0=new Qa,Vp=[],Hp=[],Wp=new Float32Array(16),Xp=new Float32Array(9),qp=new Float32Array(4);function da(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ui(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function di(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nh(i,t){let e=Hp[t];e===void 0&&(e=new Int32Array(t),Hp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function X2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function q2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;i.uniform2fv(this.addr,t),di(e,t)}}function Y2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ui(e,t))return;i.uniform3fv(this.addr,t),di(e,t)}}function Z2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;i.uniform4fv(this.addr,t),di(e,t)}}function J2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ui(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),di(e,t)}else{if(ui(e,n))return;qp.set(n),i.uniformMatrix2fv(this.addr,!1,qp),di(e,n)}}function $2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ui(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),di(e,t)}else{if(ui(e,n))return;Xp.set(n),i.uniformMatrix3fv(this.addr,!1,Xp),di(e,n)}}function j2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ui(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),di(e,t)}else{if(ui(e,n))return;Wp.set(n),i.uniformMatrix4fv(this.addr,!1,Wp),di(e,n)}}function K2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Q2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;i.uniform2iv(this.addr,t),di(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ui(e,t))return;i.uniform3iv(this.addr,t),di(e,t)}}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;i.uniform4iv(this.addr,t),di(e,t)}}function nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;i.uniform2uiv(this.addr,t),di(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ui(e,t))return;i.uniform3uiv(this.addr,t),di(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;i.uniform4uiv(this.addr,t),di(e,t)}}function Uh(i){return i.version===0&&(i.compareFunction=uu,i.needsUpdate=!0),i}function ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Uh(h0):r=l0,e.setTexture2D(t||r,s)}function ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||d0,s)}function cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Uh(f0):r=p0,e.setTextureCube(t||r,s)}function lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||u0,s)}function hx(i){switch(i){case 5126:return X2;case 35664:return q2;case 35665:return Y2;case 35666:return Z2;case 35674:return J2;case 35675:return $2;case 35676:return j2;case 5124:case 35670:return K2;case 35667:case 35671:return Q2;case 35668:case 35672:return tx;case 35669:case 35673:return ex;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return lx}}function fx(i,t){i.uniform1fv(this.addr,t)}function ux(i,t){let e=da(t,this.size,2);i.uniform2fv(this.addr,e)}function dx(i,t){let e=da(t,this.size,3);i.uniform3fv(this.addr,e)}function px(i,t){let e=da(t,this.size,4);i.uniform4fv(this.addr,e)}function mx(i,t){let e=da(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gx(i,t){let e=da(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xx(i,t){let e=da(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _x(i,t){i.uniform1iv(this.addr,t)}function yx(i,t){i.uniform2iv(this.addr,t)}function vx(i,t){i.uniform3iv(this.addr,t)}function Mx(i,t){i.uniform4iv(this.addr,t)}function bx(i,t){i.uniform1uiv(this.addr,t)}function Sx(i,t){i.uniform2uiv(this.addr,t)}function wx(i,t){i.uniform3uiv(this.addr,t)}function Ax(i,t){i.uniform4uiv(this.addr,t)}function Tx(i,t,e){let n=this.cache,s=t.length,r=Nh(e,s);ui(n,r)||(i.uniform1iv(this.addr,r),di(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Uh(h0):o=l0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ex(i,t,e){let n=this.cache,s=t.length,r=Nh(e,s);ui(n,r)||(i.uniform1iv(this.addr,r),di(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||d0,r[o])}function Rx(i,t,e){let n=this.cache,s=t.length,r=Nh(e,s);ui(n,r)||(i.uniform1iv(this.addr,r),di(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Uh(f0):o=p0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Cx(i,t,e){let n=this.cache,s=t.length,r=Nh(e,s);ui(n,r)||(i.uniform1iv(this.addr,r),di(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||u0,r[o])}function Ix(i){switch(i){case 5126:return fx;case 35664:return ux;case 35665:return dx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return vx;case 35669:case 35673:return Mx;case 5125:return bx;case 36294:return Sx;case 36295:return wx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}var Eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hx(e.type)}},Ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ix(e.type)}},Cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Au=/(\w+)(\])?(\[|\.)?/g;function Yp(i,t){i.seq.push(t),i.map[t.id]=t}function Px(i,t,e){let n=i.name,s=n.length;for(Au.lastIndex=0;;){let r=Au.exec(n),o=Au.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yp(e,c===void 0?new Eu(a,i,t):new Ru(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Cu(a),Yp(e,p)),e=p}}}var ua=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Px(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Zp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Lx=37297,Dx=0;function Nx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Jp=new an;function Ux(i){Sn._getMatrix(Jp,Sn.workingColorSpace,i);let t=`mat3( ${Jp.elements.map(e=>e.toFixed(4))} )`;switch(Sn.getTransfer(i)){case Va:return[t,"LinearTransferOETF"];case Pn:return[t,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $p(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Nx(i.getShaderSource(t),a)}else return r}function Fx(i,t){let e=Ux(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ox={[$f]:"Linear",[jf]:"Reinhard",[Kf]:"Cineon",[Qf]:"ACESFilmic",[eu]:"AgX",[nu]:"Neutral",[tu]:"Custom"};function Bx(i,t){let e=Ox[t];return e===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ph=new Gt;function kx(){Sn.getLuminanceCoefficients(Ph);let i=Ph.x.toFixed(4),t=Ph.y.toFixed(4),e=Ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yc).join(`
`)}function Gx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function yc(i){return i!==""}function jp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(i){return i.replace(Hx,Wx)}function Wx(i,t){let e=hn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Iu(e)}var Xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qp(i){return i.replace(Xx,qx)}function qx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function t0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Yx={[uo]:"SHADOWMAP_TYPE_PCF",[aa]:"SHADOWMAP_TYPE_VSM"};function Zx(i){return Yx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jx={[la]:"ENVMAP_MODE_REFRACTION"};function $x(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jx={[Wl]:"ENVMAP_BLENDING_MULTIPLY",[xp]:"ENVMAP_BLENDING_MIX",[_p]:"ENVMAP_BLENDING_ADD"};function Kx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jx[i.combine]||"ENVMAP_BLENDING_NONE"}function Qx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Zx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$x(e),p=Kx(e),f=zx(e),u=Gx(r),d=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(yc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(yc).join(`
`),m.length>0&&(m+=`
`)):(x=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yc).join(`
`),m=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zs?"#define TONE_MAPPING":"",e.toneMapping!==Zs?hn.tonemapping_pars_fragment:"",e.toneMapping!==Zs?Bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",hn.colorspace_pars_fragment,Fx("linearToOutputTexel",e.outputColorSpace),kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yc).join(`
`)),o=Iu(o),o=jp(o,e),o=Kp(o,e),a=Iu(a),a=jp(a,e),a=Kp(a,e),o=Qp(o),a=Qp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=g+x+o,B=g+m+a,L=Zp(s,s.VERTEX_SHADER,A),F=Zp(s,s.FRAGMENT_SHADER,B);s.attachShader(d,L),s.attachShader(d,F),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function T(q){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(L)||"",G=s.getShaderInfoLog(F)||"",M=O.trim(),C=N.trim(),H=G.trim(),U=!0,k=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,L,F);else{let R=$p(s,L,"vertex"),z=$p(s,F,"fragment");on("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+M+`
`+R+`
`+z)}else M!==""?Ke("WebGLProgram: Program Info Log:",M):(C===""||H==="")&&(k=!1);k&&(q.diagnostics={runnable:U,programLog:M,vertexShader:{log:C,prefix:x},fragmentShader:{log:H,prefix:m}})}s.deleteShader(L),s.deleteShader(F),b=new ua(s,d),w=Vx(s,d)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let $=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=s.getProgramParameter(d,Lx)),$},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=L,this.fragmentShader=F,this}var t_=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lu(t),e.set(t,n)),n}},Lu=class{constructor(t){this.id=t_++,this.code=t,this.usedTimes=0}};function e_(i){return i===Yr||i===pc||i===mc}function n_(i,t,e,n,s,r){let o=new qa,a=new Pu,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(b){return l.add(b),b===0?"uv":`uv${b}`}function d(b,w,$,q,O,N){let G=q.fog,M=O.geometry,C=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?q.environment:null,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,U=t.get(b.envMap||C,H),k=f[b.type],R=n.precision;b.precision!==null&&(R=n.getMaxPrecision(b.precision),R!==b.precision&&Ke("WebGLProgram.getParameters:",b.precision,"not supported, using",R,"instead."));let z=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,X=z!==void 0?z.length:0,ct=0;M.morphAttributes.position!==void 0&&(ct=1),M.morphAttributes.normal!==void 0&&(ct=2),M.morphAttributes.color!==void 0&&(ct=3);let xt,st,vt,ht;if(k){let Ee=$s[k];xt=Ee.vertexShader,st=Ee.fragmentShader}else{xt=b.vertexShader,st=b.fragmentShader;let Ee=a.getVertexShaderStage(b),xn=a.getFragmentShaderStage(b);a.update(b,Ee,xn),vt=Ee.id,ht=xn.id}let At=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),ot=O.isInstancedMesh===!0,Ct=O.isBatchedMesh===!0,J=!!b.map,Y=!!b.matcap,rt=!!U,_t=rt&&U.isPMREMTexture===!0,Ht=!!b.aoMap,Dt=!!b.lightMap,Ft=!!b.bumpMap&&b.wireframe===!1,Ot=!!b.normalMap,yt=!!b.displacementMap,kt=!!b.emissiveMap,re=!!b.metalnessMap,Rt=!!b.roughnessMap,bt=b.anisotropy>0,Z=b.clearcoat>0,fe=b.diffuseRoughness>0,ge=b.dispersion>0,de=b.retroreflectivity>0,oe=b.iridescence>0,We=b.sheen>0,Me=b.transmission>0,Ne=bt&&!!b.anisotropyMap,j=Z&&!!b.clearcoatMap,I=Z&&!!b.clearcoatNormalMap,Tt=Z&&!!b.clearcoatRoughnessMap,le=fe&&!!b.diffuseRoughnessMap,ie=oe&&!!b.iridescenceMap,ye=oe&&!!b.iridescenceThicknessMap,Te=We&&!!b.sheenColorMap,Qt=We&&!!b.sheenRoughnessMap,ee=!!b.specularMap,we=!!b.specularColorMap,it=!!b.specularIntensityMap,se=Me&&!!b.transmissionMap,ne=Me&&!!b.thicknessMap,dt=!!b.gradientMap,qt=!!b.alphaMap,Zt=b.alphaTest>0,He=!!b.alphaHash,fn=!!b.extensions,xe=Zs;b.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Xe=_t?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Re={shaderID:k,shaderType:b.type,shaderName:b.name,vertexShader:xt,fragmentShader:st,defines:b.defines,customVertexShaderID:vt,customFragmentShaderID:ht,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:R,batching:Ct,batchingColor:Ct&&O._colorsTexture!==null,instancing:ot,instancingColor:ot&&O.instanceColor!==null,instancingMorph:ot&&O.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Sn.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:J,matcap:Y,envMap:rt,envMapMode:rt&&U.mapping,envMapPMREM:_t,envMapMaxLod:_t?Xe.length-1:null,envMapSize:_t?Xe[0].width:null,aoMap:Ht,lightMap:Dt,bumpMap:Ft,normalMap:Ot,displacementMap:yt,emissiveMap:kt,normalMapObjectSpace:Ot&&b.normalMapType===Mp,normalMapTangentSpace:Ot&&b.normalMapType===gc,packedNormalMap:Ot&&b.normalMapType===gc&&e_(b.normalMap.format),metalnessMap:re,roughnessMap:Rt,anisotropy:bt,anisotropyMap:Ne,clearcoat:Z,clearcoatMap:j,clearcoatNormalMap:I,clearcoatRoughnessMap:Tt,diffuseRoughness:fe,diffuseRoughnessMap:le,dispersion:ge,retroreflection:de,iridescence:oe,iridescenceMap:ie,iridescenceThicknessMap:ye,sheen:We,sheenColorMap:Te,sheenRoughnessMap:Qt,specularMap:ee,specularColorMap:we,specularIntensityMap:it,transmission:Me,transmissionMap:se,thicknessMap:ne,gradientMap:dt,opaque:b.transparent===!1&&b.blending===ca&&b.alphaToCoverage===!1,alphaMap:qt,alphaTest:Zt,alphaHash:He,combine:b.combine,mapUv:J&&u(b.map.channel),aoMapUv:Ht&&u(b.aoMap.channel),lightMapUv:Dt&&u(b.lightMap.channel),bumpMapUv:Ft&&u(b.bumpMap.channel),normalMapUv:Ot&&u(b.normalMap.channel),displacementMapUv:yt&&u(b.displacementMap.channel),emissiveMapUv:kt&&u(b.emissiveMap.channel),metalnessMapUv:re&&u(b.metalnessMap.channel),roughnessMapUv:Rt&&u(b.roughnessMap.channel),anisotropyMapUv:Ne&&u(b.anisotropyMap.channel),clearcoatMapUv:j&&u(b.clearcoatMap.channel),clearcoatNormalMapUv:I&&u(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&u(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&u(b.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&u(b.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&u(b.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&u(b.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&u(b.sheenRoughnessMap.channel),specularMapUv:ee&&u(b.specularMap.channel),specularColorMapUv:we&&u(b.specularColorMap.channel),specularIntensityMapUv:it&&u(b.specularIntensityMap.channel),transmissionMapUv:se&&u(b.transmissionMap.channel),thicknessMapUv:ne&&u(b.thicknessMap.channel),alphaMapUv:qt&&u(b.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(Ot||bt),vertexNormals:!!M.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!M.attributes.uv&&(J||qt),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||M.attributes.normal===void 0&&Ot===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Lt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ct,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&$.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:J&&b.map.isVideoTexture===!0&&Sn.getTransfer(b.map.colorSpace)===Pn,decodeVideoTextureEmissive:kt&&b.emissiveMap.isVideoTexture===!0&&Sn.getTransfer(b.emissiveMap.colorSpace)===Pn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Hi,flipSided:b.side===Ti,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:fn&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fn&&b.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function x(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let $ in b.defines)w.push($),w.push(b.defines[$]);return b.isRawShaderMaterial===!1&&(m(w,b),g(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function m(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function g(b,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function A(b){let w=f[b.type],$;if(w){let q=$s[w];$=Up.clone(q.uniforms)}else $=b.uniforms;return $}function B(b,w){let $=h.get(w);return $!==void 0?++$.usedTimes:($=new Qx(i,w,b,s),c.push($),h.set(w,$)),$}function L(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function F(b){a.remove(b)}function T(){a.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:A,acquireProgram:B,releaseProgram:L,releaseShaderCache:F,programs:c,dispose:T}}function i_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function s_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function e0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function n0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,d,x,m,g){let A=i[t];return A===void 0?(A={id:f.id,object:f,geometry:u,material:d,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[t]=A):(A.id=f.id,A.object=f,A.geometry=u,A.material=d,A.materialVariant=o(f),A.groupOrder=x,A.renderOrder=f.renderOrder,A.z=m,A.group=g),t++,A}function l(f,u,d,x,m,g,A){A.reversedDepth===!0&&(m=-m);let B=a(f,u,d,x,m,g);d.transmission>0?n.push(B):d.transparent===!0?s.push(B):e.push(B)}function c(f,u,d,x,m,g){let A=a(f,u,d,x,m,g);d.transmission>0?n.unshift(A):d.transparent===!0?s.unshift(A):e.unshift(A)}function h(f,u){e.length>1&&e.sort(f||s_),n.length>1&&n.sort(u||e0),s.length>1&&s.sort(u||e0)}function p(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function r_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new n0,i.set(n,[o])):s>=r.length?(o=new n0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function o_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Gt,color:new Ze};break;case"SpotLight":e={position:new Gt,direction:new Gt,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Gt,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Gt,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":e={color:new Ze,position:new Gt,halfWidth:new Gt,halfHeight:new Gt};break}return i[t.id]=e,e}}}function a_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wn};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wn};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wn,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var c_=0;function l_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function h_(i){let t=new o_,e=a_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Gt);let s=new Gt,r=new En,o=new En;function a(c){let h=0,p=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let u=0,d=0,x=0,m=0,g=0,A=0,B=0,L=0,F=0,T=0,b=0,w=0,$=0,q=0;c.sort(l_);for(let N=0,G=c.length;N<G;N++){let M=c[N],C=M.color,H=M.intensity,U=M.distance,k=null;if(M.shadow&&M.shadow.map&&(M.shadow.map.texture.format===Yr?k=M.shadow.map.texture:k=M.shadow.map.depthTexture||M.shadow.map.texture),M.isAmbientLight)h+=C.r*H,p+=C.g*H,f+=C.b*H;else if(M.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(M.sh.coefficients[R],H);q++}else if(M.isSunLight){let R=t.get(M);if(R.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let z=M.shadow,X=e.get(M);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[d]=X,n.sunShadowMap[d]=k;let ct=z.getViewportCount();for(let xt=0;xt<ct;xt++)n.sunShadowMatrix[x+xt]=z.getMatrix(xt),n.sunShadowCascade[x+xt]=z._cascadeData[xt];x+=ct,d++}n.sun[u]=R,u++}else if(M.isDirectionalLight){let R=t.get(M);if(R.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let z=M.shadow,X=e.get(M);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=M.shadow.matrix,F++}n.directional[m]=R,m++}else if(M.isSpotLight){let R=t.get(M);R.position.setFromMatrixPosition(M.matrixWorld),R.color.copy(C).multiplyScalar(H),R.distance=U,R.coneCos=Math.cos(M.angle),R.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),R.decay=M.decay,n.spot[A]=R;let z=M.shadow;if(M.map&&(n.spotLightMap[w]=M.map,w++,z.updateMatrices(M),M.castShadow&&$++),n.spotLightMatrix[A]=z.matrix,M.castShadow){let X=e.get(M);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,n.spotShadow[A]=X,n.spotShadowMap[A]=k,b++}A++}else if(M.isRectAreaLight){let R=t.get(M);R.color.copy(C).multiplyScalar(H),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),n.rectArea[B]=R,B++}else if(M.isPointLight){let R=t.get(M);if(R.color.copy(M.color).multiplyScalar(M.intensity),R.distance=M.distance,R.decay=M.decay,M.castShadow){let z=M.shadow,X=e.get(M);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,X.shadowCameraNear=z.camera.near,X.shadowCameraFar=z.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=M.shadow.matrix,T++}n.point[g]=R,g++}else if(M.isHemisphereLight){let R=t.get(M);R.skyColor.copy(M.color).multiplyScalar(H),R.groundColor.copy(M.groundColor).multiplyScalar(H),n.hemi[L]=R,L++}}B>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;let O=n.hash;(O.sunLength!==u||O.directionalLength!==m||O.pointLength!==g||O.spotLength!==A||O.rectAreaLength!==B||O.hemiLength!==L||O.numSunShadows!==d||O.numDirectionalShadows!==F||O.numPointShadows!==T||O.numSpotShadows!==b||O.numSpotMaps!==w||O.numLightProbes!==q)&&(n.sun.length=u,n.directional.length=m,n.spot.length=A,n.rectArea.length=B,n.point.length=g,n.hemi.length=L,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.directionalShadowMatrix.length=F,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+w-$,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=$,n.numLightProbes=q,O.sunLength=u,O.directionalLength=m,O.pointLength=g,O.spotLength=A,O.rectAreaLength=B,O.hemiLength=L,O.numSunShadows=d,O.numDirectionalShadows=F,O.numPointShadows=T,O.numSpotShadows=b,O.numSpotMaps=w,O.numLightProbes=q,n.version=c_++)}function l(c,h){let p=0,f=0,u=0,d=0,x=0,m=0,g=h.matrixWorldInverse;for(let A=0,B=c.length;A<B;A++){let L=c[A];if(L.isSunLight){let F=n.sun[p];F.direction.setFromMatrixPosition(L.matrixWorld),F.direction.transformDirection(g),p++}else if(L.isDirectionalLight){let F=n.directional[f];F.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(g),f++}else if(L.isSpotLight){let F=n.spot[d];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(g),F.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(g),d++}else if(L.isRectAreaLight){let F=n.rectArea[x];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(g),o.identity(),r.copy(L.matrixWorld),r.premultiply(g),o.extractRotation(r),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),F.halfWidth.applyMatrix4(o),F.halfHeight.applyMatrix4(o),x++}else if(L.isPointLight){let F=n.point[u];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(g),u++}else if(L.isHemisphereLight){let F=n.hemi[m];F.direction.setFromMatrixPosition(L.matrixWorld),F.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function i0(i){let t=new h_(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function f_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new i0(i),t.set(s,[a])):r>=o.length?(a=new i0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`,p_=[new Gt(1,0,0),new Gt(-1,0,0),new Gt(0,1,0),new Gt(0,-1,0),new Gt(0,0,1),new Gt(0,0,-1)],m_=[new Gt(0,-1,0),new Gt(0,-1,0),new Gt(0,0,1),new Gt(0,0,-1),new Gt(0,-1,0),new Gt(0,-1,0)],s0=new En,_c=new Gt,Tu=new Gt;function g_(i,t,e){let n=new Vr,s=new wn,r=new wn,o=new Yn,a=new Il,l=new Pl,c={},h=e.maxTextureSize,p={[qr]:Ti,[Ti]:qr,[Hi]:Hi},f=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wn},radius:{value:4}},vertexShader:u_,fragmentShader:d_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let d=new Zn;d.setAttribute("position",new Ss(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new mn(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uo;let g=this.type;this.render=function(T,b,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Kd&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=uo);let $=i.getRenderTarget(),q=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),N=i.state;N.setBlending(po),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=g!==this.type;G&&b.traverse(function(M){M.material&&(Array.isArray(M.material)?M.material.forEach(C=>C.needsUpdate=!0):M.material.needsUpdate=!0)});for(let M=0,C=T.length;M<C;M++){let H=T[M],U=H.shadow;if(U===void 0){Ke("WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let k=U.getFrameExtents();s.multiply(k),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,U.mapSize.y=r.y));let R=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=R,U.map===null||G===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===aa){if(H.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new es(s.x,s.y,{format:Yr,type:Ts,minFilter:Bi,magFilter:Bi,generateMipmaps:!1}),U.map.texture.name=H.name+".shadowMap",U.map.depthTexture=new gr(s.x,s.y,ds),U.map.depthTexture.name=H.name+".shadowMapDepth",U.map.depthTexture.format=mr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=_i,U.map.depthTexture.magFilter=_i}else H.isPointLight?(U.map=new vc(s.x),U.map.depthTexture=new tc(s.x,As)):(U.map=new es(s.x,s.y),U.map.depthTexture=new gr(s.x,s.y,As)),U.map.depthTexture.name=H.name+".shadowMap",U.map.depthTexture.format=mr,this.type===uo?(U.map.depthTexture.compareFunction=R?fu:hu,U.map.depthTexture.minFilter=Bi,U.map.depthTexture.magFilter=Bi):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=_i,U.map.depthTexture.magFilter=_i);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();H.isPointLight!==!0&&U.updateMatrices(H,w);let X=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let ct=0;ct<z;ct++){let xt=U.getCamera(ct);if(H.isPointLight){let st=U.camera,vt=U.matrix,ht=H.distance||st.far;ht!==st.far&&(st.far=ht,st.updateProjectionMatrix()),_c.setFromMatrixPosition(H.matrixWorld),st.position.copy(_c),Tu.copy(st.position),Tu.add(p_[ct]),st.up.copy(m_[ct]),st.lookAt(Tu),st.updateMatrixWorld(),vt.makeTranslation(-_c.x,-_c.y,-_c.z),s0.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),U._frustum.setFromProjectionMatrix(s0,st.coordinateSystem,st.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ct),i.clear();else{ct===0&&(i.setRenderTarget(U.map),i.clear());let st=U.getViewport(ct);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),N.viewport(o)}n=U.getFrustum(ct),L(b,w,xt,H,X,this.type)}U.isPointLightShadow!==!0&&this.type===aa&&A(U,w),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget($,q,O)};function A(T,b){let w=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new es(s.x,s.y,{format:Yr,type:Ts}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,w,f,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,w,u,x,null)}function B(T,b,w,$){let q=null,O=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)q=O;else if(q=w.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=q.uuid,G=b.uuid,M=c[N];M===void 0&&(M={},c[N]=M);let C=M[G];C===void 0&&(C=q.clone(),M[G]=C,b.addEventListener("dispose",F)),q=C}if(q.visible=b.visible,q.wireframe=b.wireframe,$===aa?q.side=b.shadowSide!==null?b.shadowSide:b.side:q.side=b.shadowSide!==null?b.shadowSide:p[b.side],q.alphaMap=b.alphaMap,q.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,q.map=b.map,q.clipShadows=b.clipShadows,q.clippingPlanes=b.clippingPlanes,q.clipIntersection=b.clipIntersection,q.displacementMap=b.displacementMap,q.displacementScale=b.displacementScale,q.displacementBias=b.displacementBias,q.wireframeLinewidth=b.wireframeLinewidth,q.linewidth=b.linewidth,w.isPointLight===!0&&q.isMeshDistanceMaterial===!0){let N=i.properties.get(q);N.light=w}return q}function L(T,b,w,$,q,O){if(T.visible===!1)return;if(T.layers.test(q)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===aa)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let M=t.update(T),C=T.material;if(Array.isArray(C)){let H=M.groups;for(let U=0,k=H.length;U<k;U++){let R=H[U],z=C[R.materialIndex];if(z&&z.visible){let X=B(T,z,$,O);T.onBeforeShadow(i,T,b,w,M,X,R),i.renderBufferDirect(w,null,M,X,T,R),T.onAfterShadow(i,T,b,w,M,X,R)}}}else if(C.visible){let H=B(T,C,$,O);T.onBeforeShadow(i,T,b,w,M,H,null),i.renderBufferDirect(w,null,M,H,T,null),T.onAfterShadow(i,T,b,w,M,H,null)}}let G=T.children;for(let M=0,C=G.length;M<C;M++)L(G[M],b,w,$,q,O)}function F(T){T.target.removeEventListener("dispose",F);for(let w in c){let $=c[w],q=T.target.uuid;q in $&&($[q].dispose(),delete $[q])}}}function x_(i,t){function e(){let it=!1,se=new Yn,ne=null,dt=new Yn(0,0,0,0);return{setMask:function(qt){ne!==qt&&!it&&(i.colorMask(qt,qt,qt,qt),ne=qt)},setLocked:function(qt){it=qt},setClear:function(qt,Zt,He,fn,xe){xe===!0&&(qt*=fn,Zt*=fn,He*=fn),se.set(qt,Zt,He,fn),dt.equals(se)===!1&&(i.clearColor(qt,Zt,He,fn),dt.copy(se))},reset:function(){it=!1,ne=null,dt.set(-1,0,0,0)}}}function n(){let it=!1,se=!1,ne=null,dt=null,qt=null;return{setReversed:function(Zt){if(se!==Zt){let He=t.get("EXT_clip_control");Zt?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),se=Zt;let fn=qt;qt=null,this.setClear(fn)}},getReversed:function(){return se},setTest:function(Zt){Zt?Lt(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(Zt){ne!==Zt&&!it&&(i.depthMask(Zt),ne=Zt)},setFunc:function(Zt){if(se&&(Zt=Lp[Zt]),dt!==Zt){switch(Zt){case dl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case qo:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case xl:i.depthFunc(i.GEQUAL);break;case _l:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=Zt}},setLocked:function(Zt){it=Zt},setClear:function(Zt){qt!==Zt&&(qt=Zt,se&&(Zt=1-Zt),i.clearDepth(Zt))},reset:function(){it=!1,ne=null,dt=null,qt=null,se=!1}}}function s(){let it=!1,se=null,ne=null,dt=null,qt=null,Zt=null,He=null,fn=null,xe=null;return{setTest:function(Xe){it||(Xe?Lt(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(Xe){se!==Xe&&!it&&(i.stencilMask(Xe),se=Xe)},setFunc:function(Xe,Re,Ee){(ne!==Xe||dt!==Re||qt!==Ee)&&(i.stencilFunc(Xe,Re,Ee),ne=Xe,dt=Re,qt=Ee)},setOp:function(Xe,Re,Ee){(Zt!==Xe||He!==Re||fn!==Ee)&&(i.stencilOp(Xe,Re,Ee),Zt=Xe,He=Re,fn=Ee)},setLocked:function(Xe){it=Xe},setClear:function(Xe){xe!==Xe&&(i.clearStencil(Xe),xe=Xe)},reset:function(){it=!1,se=null,ne=null,dt=null,qt=null,Zt=null,He=null,fn=null,xe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},p={},f={},u=new WeakMap,d=[],x=null,m=!1,g=null,A=null,B=null,L=null,F=null,T=null,b=null,w=new Ze(0,0,0),$=0,q=!1,O=null,N=null,G=null,M=null,C=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(R)[1]),U=k>=1):R.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),U=k>=2);let z=null,X={},ct=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),st=new Yn().fromArray(ct),vt=new Yn().fromArray(xt);function ht(it,se,ne,dt){let qt=new Uint8Array(4),Zt=i.createTexture();i.bindTexture(it,Zt),i.texParameteri(it,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(it,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<ne;He++)it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,qt):i.texImage2D(se+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qt);return Zt}let At={};At[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Lt(i.DEPTH_TEST),o.setFunc(qo),Ft(!1),Ot(Xf),Lt(i.CULL_FACE),Ht(po);function Lt(it){h[it]!==!0&&(i.enable(it),h[it]=!0)}function ot(it){h[it]!==!1&&(i.disable(it),h[it]=!1)}function Ct(it,se){return f[it]!==se?(i.bindFramebuffer(it,se),f[it]=se,it===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=se),it===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=se),!0):!1}function J(it,se){let ne=d,dt=!1;if(it){ne=u.get(se),ne===void 0&&(ne=[],u.set(se,ne));let qt=it.textures;if(ne.length!==qt.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Zt=0,He=qt.length;Zt<He;Zt++)ne[Zt]=i.COLOR_ATTACHMENT0+Zt;ne.length=qt.length,dt=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,dt=!0);dt&&i.drawBuffers(ne)}function Y(it){return x!==it?(i.useProgram(it),x=it,!0):!1}let rt={[mo]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[ep]:i.FUNC_REVERSE_SUBTRACT};rt[np]=i.MIN,rt[ip]=i.MAX;let _t={[sp]:i.ZERO,[rp]:i.ONE,[op]:i.SRC_COLOR,[Zf]:i.SRC_ALPHA,[up]:i.SRC_ALPHA_SATURATE,[hp]:i.DST_COLOR,[cp]:i.DST_ALPHA,[ap]:i.ONE_MINUS_SRC_COLOR,[Jf]:i.ONE_MINUS_SRC_ALPHA,[fp]:i.ONE_MINUS_DST_COLOR,[lp]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[pp]:i.ONE_MINUS_CONSTANT_COLOR,[mp]:i.CONSTANT_ALPHA,[gp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ht(it,se,ne,dt,qt,Zt,He,fn,xe,Xe){if(it===po){m===!0&&(ot(i.BLEND),m=!1);return}if(m===!1&&(Lt(i.BLEND),m=!0),it!==Qd){if(it!==g||Xe!==q){if((A!==mo||F!==mo)&&(i.blendEquation(i.FUNC_ADD),A=mo,F=mo),Xe)switch(it){case ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFunc(i.ONE,i.ONE);break;case qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:on("WebGLState: Invalid blending: ",it);break}else switch(it){case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qf:on("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yf:on("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:on("WebGLState: Invalid blending: ",it);break}B=null,L=null,T=null,b=null,w.set(0,0,0),$=0,g=it,q=Xe}return}qt=qt||se,Zt=Zt||ne,He=He||dt,(se!==A||qt!==F)&&(i.blendEquationSeparate(rt[se],rt[qt]),A=se,F=qt),(ne!==B||dt!==L||Zt!==T||He!==b)&&(i.blendFuncSeparate(_t[ne],_t[dt],_t[Zt],_t[He]),B=ne,L=dt,T=Zt,b=He),(fn.equals(w)===!1||xe!==$)&&(i.blendColor(fn.r,fn.g,fn.b,xe),w.copy(fn),$=xe),g=it,q=!1}function Dt(it,se){it.side===Hi?ot(i.CULL_FACE):Lt(i.CULL_FACE);let ne=it.side===Ti;se&&(ne=!ne),Ft(ne),it.blending===ca&&it.transparent===!1?Ht(po):Ht(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),o.setFunc(it.depthFunc),o.setTest(it.depthTest),o.setMask(it.depthWrite),r.setMask(it.colorWrite);let dt=it.stencilWrite;a.setTest(dt),dt&&(a.setMask(it.stencilWriteMask),a.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),a.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),kt(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(it){O!==it&&(it?i.frontFace(i.CW):i.frontFace(i.CCW),O=it)}function Ot(it){it!==$d?(Lt(i.CULL_FACE),it!==N&&(it===Xf?i.cullFace(i.BACK):it===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),N=it}function yt(it){it!==G&&(U&&i.lineWidth(it),G=it)}function kt(it,se,ne){it?(Lt(i.POLYGON_OFFSET_FILL),(M!==se||C!==ne)&&(M=se,C=ne,o.getReversed()&&(se=-se,ne=-ne),i.polygonOffset(se,ne))):ot(i.POLYGON_OFFSET_FILL)}function re(it){it?Lt(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function Rt(it){it===void 0&&(it=i.TEXTURE0+H-1),z!==it&&(i.activeTexture(it),z=it)}function bt(it,se,ne){ne===void 0&&(z===null?ne=i.TEXTURE0+H-1:ne=z);let dt=X[ne];dt===void 0&&(dt={type:void 0,texture:void 0},X[ne]=dt),(dt.type!==it||dt.texture!==se)&&(z!==ne&&(i.activeTexture(ne),z=ne),i.bindTexture(it,se||At[it]),dt.type=it,dt.texture=se)}function Z(){let it=X[z];it!==void 0&&it.type!==void 0&&(i.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(it){on("WebGLState:",it)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(it){on("WebGLState:",it)}}function de(){try{i.texSubImage2D(...arguments)}catch(it){on("WebGLState:",it)}}function oe(){try{i.texSubImage3D(...arguments)}catch(it){on("WebGLState:",it)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(it){on("WebGLState:",it)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(it){on("WebGLState:",it)}}function Ne(){try{i.texStorage2D(...arguments)}catch(it){on("WebGLState:",it)}}function j(){try{i.texStorage3D(...arguments)}catch(it){on("WebGLState:",it)}}function I(){try{i.texImage2D(...arguments)}catch(it){on("WebGLState:",it)}}function Tt(){try{i.texImage3D(...arguments)}catch(it){on("WebGLState:",it)}}function le(it){return p[it]!==void 0?p[it]:i.getParameter(it)}function ie(it,se){p[it]!==se&&(i.pixelStorei(it,se),p[it]=se)}function ye(it){st.equals(it)===!1&&(i.scissor(it.x,it.y,it.z,it.w),st.copy(it))}function Te(it){vt.equals(it)===!1&&(i.viewport(it.x,it.y,it.z,it.w),vt.copy(it))}function Qt(it,se){let ne=c.get(se);ne===void 0&&(ne=new WeakMap,c.set(se,ne));let dt=ne.get(it);dt===void 0&&(dt=i.getUniformBlockIndex(se,it.name),i.uniformBlockBinding(se,dt,dt),ne.set(it,dt))}function ee(it,se,ne){let qt=c.get(se).get(it);l[qt]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,qt,ne),l[qt]=ne)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},z=null,X={},f={},l={},u=new WeakMap,d=[],x=null,m=!1,g=null,A=null,B=null,L=null,F=null,T=null,b=null,w=new Ze(0,0,0),$=0,q=!1,O=null,N=null,G=null,M=null,C=null,st.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Lt,disable:ot,bindFramebuffer:Ct,drawBuffers:J,useProgram:Y,setBlending:Ht,setMaterial:Dt,setFlipSided:Ft,setCullFace:Ot,setLineWidth:yt,setPolygonOffset:kt,setScissorTest:re,activeTexture:Rt,bindTexture:bt,unbindTexture:Z,compressedTexImage2D:fe,compressedTexImage3D:ge,texImage2D:I,texImage3D:Tt,pixelStorei:ie,getParameter:le,updateUBOMapping:Qt,uniformBlockBinding:ee,texStorage2D:Ne,texStorage3D:j,texSubImage2D:de,texSubImage3D:oe,compressedTexSubImage2D:We,compressedTexSubImage3D:Me,scissor:ye,viewport:Te,reset:we}}function __(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wn,h=new WeakMap,p=new Set,f,u=new WeakMap,d=new Set,x=new FinalizationRegistry(j=>d.delete(j)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(j,I){return m?new OffscreenCanvas(j,I):Ha("canvas")}function A(j,I,Tt){let le=1,ie=Ne(j);if((ie.width>Tt||ie.height>Tt)&&(le=Tt/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&j instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&j instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&j instanceof ImageBitmap||typeof VideoFrame<"u"&&j instanceof VideoFrame){let ye=Math.floor(le*ie.width),Te=Math.floor(le*ie.height);f===void 0&&(f=g(ye,Te));let Qt=I?g(ye,Te):f;return Qt.width=ye,Qt.height=Te,Qt.getContext("2d").drawImage(j,0,0,ye,Te),Ke("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ye+"x"+Te+")."),Qt}else return"data"in j&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),j;return j}function B(j){return j.generateMipmaps}function L(j){i.generateMipmap(j)}function F(j){return j.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:j.isWebGL3DRenderTarget?i.TEXTURE_3D:j.isWebGLArrayRenderTarget||j.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(j,I,Tt,le,ie,ye=!1){if(j!==null){if(i[j]!==void 0)return i[j];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+j+"'")}let Te;le&&(Te=t.get("EXT_texture_norm16"),Te||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Qt=I;if(I===i.RED&&(Tt===i.FLOAT&&(Qt=i.R32F),Tt===i.HALF_FLOAT&&(Qt=i.R16F),Tt===i.UNSIGNED_BYTE&&(Qt=i.R8),Tt===i.UNSIGNED_SHORT&&Te&&(Qt=Te.R16_EXT),Tt===i.SHORT&&Te&&(Qt=Te.R16_SNORM_EXT)),I===i.RED_INTEGER&&(Tt===i.UNSIGNED_BYTE&&(Qt=i.R8UI),Tt===i.UNSIGNED_SHORT&&(Qt=i.R16UI),Tt===i.UNSIGNED_INT&&(Qt=i.R32UI),Tt===i.BYTE&&(Qt=i.R8I),Tt===i.SHORT&&(Qt=i.R16I),Tt===i.INT&&(Qt=i.R32I)),I===i.RG&&(Tt===i.FLOAT&&(Qt=i.RG32F),Tt===i.HALF_FLOAT&&(Qt=i.RG16F),Tt===i.UNSIGNED_BYTE&&(Qt=i.RG8),Tt===i.UNSIGNED_SHORT&&Te&&(Qt=Te.RG16_EXT),Tt===i.SHORT&&Te&&(Qt=Te.RG16_SNORM_EXT)),I===i.RG_INTEGER&&(Tt===i.UNSIGNED_BYTE&&(Qt=i.RG8UI),Tt===i.UNSIGNED_SHORT&&(Qt=i.RG16UI),Tt===i.UNSIGNED_INT&&(Qt=i.RG32UI),Tt===i.BYTE&&(Qt=i.RG8I),Tt===i.SHORT&&(Qt=i.RG16I),Tt===i.INT&&(Qt=i.RG32I)),I===i.RGB_INTEGER&&(Tt===i.UNSIGNED_BYTE&&(Qt=i.RGB8UI),Tt===i.UNSIGNED_SHORT&&(Qt=i.RGB16UI),Tt===i.UNSIGNED_INT&&(Qt=i.RGB32UI),Tt===i.BYTE&&(Qt=i.RGB8I),Tt===i.SHORT&&(Qt=i.RGB16I),Tt===i.INT&&(Qt=i.RGB32I)),I===i.RGBA_INTEGER&&(Tt===i.UNSIGNED_BYTE&&(Qt=i.RGBA8UI),Tt===i.UNSIGNED_SHORT&&(Qt=i.RGBA16UI),Tt===i.UNSIGNED_INT&&(Qt=i.RGBA32UI),Tt===i.BYTE&&(Qt=i.RGBA8I),Tt===i.SHORT&&(Qt=i.RGBA16I),Tt===i.INT&&(Qt=i.RGBA32I)),I===i.RGB&&(Tt===i.UNSIGNED_SHORT&&Te&&(Qt=Te.RGB16_EXT),Tt===i.SHORT&&Te&&(Qt=Te.RGB16_SNORM_EXT),Tt===i.UNSIGNED_INT_5_9_9_9_REV&&(Qt=i.RGB9_E5),Tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Qt=i.R11F_G11F_B10F)),I===i.RGBA){let ee=ye?Va:Sn.getTransfer(ie);Tt===i.FLOAT&&(Qt=i.RGBA32F),Tt===i.HALF_FLOAT&&(Qt=i.RGBA16F),Tt===i.UNSIGNED_BYTE&&(Qt=ee===Pn?i.SRGB8_ALPHA8:i.RGBA8),Tt===i.UNSIGNED_SHORT&&Te&&(Qt=Te.RGBA16_EXT),Tt===i.SHORT&&Te&&(Qt=Te.RGBA16_SNORM_EXT),Tt===i.UNSIGNED_SHORT_4_4_4_4&&(Qt=i.RGBA4),Tt===i.UNSIGNED_SHORT_5_5_5_1&&(Qt=i.RGB5_A1)}return(Qt===i.R16F||Qt===i.R32F||Qt===i.RG16F||Qt===i.RG32F||Qt===i.RGBA16F||Qt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Qt}function b(j,I){let Tt;return j?I===null||I===As||I===xo?Tt=i.DEPTH24_STENCIL8:I===ds?Tt=i.DEPTH32F_STENCIL8:I===fa&&(Tt=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===As||I===xo?Tt=i.DEPTH_COMPONENT24:I===ds?Tt=i.DEPTH_COMPONENT32F:I===fa&&(Tt=i.DEPTH_COMPONENT16),Tt}function w(j,I){return B(j)===!0||j.isFramebufferTexture&&j.minFilter!==_i&&j.minFilter!==Bi?Math.log2(Math.max(I.width,I.height))+1:j.mipmaps.length>0?j.mipmaps.length:j.isCompressedTexture&&Array.isArray(j.image)?I.mipmaps.length:1}function $(j){let I=new WeakRef(j);n.get(j).__ref=I,d.add(I),x.register(j,I,I)}function q(j){let I=n.get(j).__ref;I!==void 0&&(d.delete(I),x.unregister(I))}function O(j){G(j.target)}function N(j){M(j.target)}function G(j){j.removeEventListener("dispose",O),q(j),H(j),j.isVideoTexture&&h.delete(j),j.isHTMLTexture&&p.delete(j)}function M(j){j.removeEventListener("dispose",N),q(j),k(j)}function C(){for(let j of d){let I=j.deref();I!==void 0&&(I.isRenderTarget===!0?M(I):G(I))}d.clear(),p.clear()}function H(j){let I=n.get(j);if(I.__webglInit===void 0)return;let Tt=j.source,le=u.get(Tt);if(le){let ie=le[I.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&U(j),Object.keys(le).length===0&&u.delete(Tt)}n.remove(j)}function U(j){let I=n.get(j);i.deleteTexture(I.__webglTexture);let Tt=j.source,le=u.get(Tt);delete le[I.__cacheKey],o.memory.textures--}function k(j){let I=n.get(j);I.__depthDisposeCallback&&I.__depthDisposeCallback();let Tt=j.depthTexture;if(Tt&&Tt.renderTarget===j&&G(Tt),j.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(I.__webglFramebuffer[ie]))for(let ye=0;ye<I.__webglFramebuffer[ie].length;ye++)i.deleteFramebuffer(I.__webglFramebuffer[ie][ye]);else i.deleteFramebuffer(I.__webglFramebuffer[ie]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[ie])}else{if(Array.isArray(I.__webglFramebuffer))for(let ie=0;ie<I.__webglFramebuffer.length;ie++)i.deleteFramebuffer(I.__webglFramebuffer[ie]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ie=0;ie<I.__webglColorRenderbuffer.length;ie++)I.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[ie]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let le=j.textures;for(let ie=0,ye=le.length;ie<ye;ie++){let Te=n.get(le[ie]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(le[ie])}n.remove(j)}let R=0;function z(){R=0}function X(){return R}function ct(j){R=j}function xt(){let j=R;return j>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(j+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,j}function st(j){let I=[];return I.push(j.wrapS),I.push(j.wrapT),I.push(j.wrapR||0),I.push(j.magFilter),I.push(j.minFilter),I.push(j.anisotropy),I.push(j.internalFormat),I.push(j.format),I.push(j.type),I.push(j.generateMipmaps),I.push(j.mipmapsAutoUpdate),I.push(j.premultiplyAlpha),I.push(j.flipY),I.push(j.unpackAlignment),I.push(j.colorSpace),I.join()}function vt(j,I){let Tt=n.get(j);if(j.isVideoTexture&&We(j),j.isRenderTargetTexture===!1&&j.isExternalTexture!==!0&&j.version>0&&Tt.__version!==j.version){let le=j.image;if(le===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(Tt,j,I);return}}else j.isExternalTexture&&(Tt.__webglTexture=j.sourceTexture?j.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Tt.__webglTexture,i.TEXTURE0+I)}function ht(j,I){let Tt=n.get(j);if(j.isRenderTargetTexture===!1&&j.version>0&&Tt.__version!==j.version){Dt(Tt,j,I);return}else j.isExternalTexture&&(Tt.__webglTexture=j.sourceTexture?j.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Tt.__webglTexture,i.TEXTURE0+I)}function At(j,I){let Tt=n.get(j);if(j.isRenderTargetTexture===!1&&j.version>0&&Tt.__version!==j.version){Dt(Tt,j,I);return}e.bindTexture(i.TEXTURE_3D,Tt.__webglTexture,i.TEXTURE0+I)}function Lt(j,I){let Tt=n.get(j);if(j.version>0&&Tt.__version!==j.version){Ft(Tt,j,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture,i.TEXTURE0+I)}let ot={[Yo]:i.REPEAT,[Gs]:i.CLAMP_TO_EDGE,[vl]:i.MIRRORED_REPEAT},Ct={[_i]:i.NEAREST,[yp]:i.NEAREST_MIPMAP_NEAREST,[lc]:i.NEAREST_MIPMAP_LINEAR,[Bi]:i.LINEAR,[ql]:i.LINEAR_MIPMAP_NEAREST,[yr]:i.LINEAR_MIPMAP_LINEAR},J={[Sp]:i.NEVER,[uu]:i.ALWAYS,[wp]:i.LESS,[hu]:i.LEQUAL,[Ap]:i.EQUAL,[fu]:i.GEQUAL,[Tp]:i.GREATER,[Ep]:i.NOTEQUAL};function Y(j,I){if(I.type===ds&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===Bi||I.magFilter===ql||I.magFilter===lc||I.magFilter===yr||I.minFilter===Bi||I.minFilter===ql||I.minFilter===lc||I.minFilter===yr)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(j,i.TEXTURE_WRAP_S,ot[I.wrapS]),i.texParameteri(j,i.TEXTURE_WRAP_T,ot[I.wrapT]),(j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY)&&i.texParameteri(j,i.TEXTURE_WRAP_R,ot[I.wrapR]),i.texParameteri(j,i.TEXTURE_MAG_FILTER,Ct[I.magFilter]),i.texParameteri(j,i.TEXTURE_MIN_FILTER,Ct[I.minFilter]),I.compareFunction&&(i.texParameteri(j,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(j,i.TEXTURE_COMPARE_FUNC,J[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===_i||I.minFilter!==lc&&I.minFilter!==yr||I.type===ds&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let Tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(j,Tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function rt(j,I){let Tt=!1;j.__webglInit===void 0&&(j.__webglInit=!0,I.addEventListener("dispose",O),$(I));let le=I.source,ie=u.get(le);ie===void 0&&(ie={},u.set(le,ie));let ye=st(I);if(ye!==j.__cacheKey){ie[ye]===void 0&&(ie[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Tt=!0),ie[ye].usedTimes++;let Te=ie[j.__cacheKey];Te!==void 0&&(ie[j.__cacheKey].usedTimes--,Te.usedTimes===0&&U(I)),j.__cacheKey=ye,j.__webglTexture=ie[ye].texture}return Tt}function _t(j,I,Tt){return Math.floor(Math.floor(j/Tt)/I)}function Ht(j,I,Tt,le){let ye=j.updateRanges;if(ye.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,Tt,le,I.data);else{ye.sort((it,se)=>it.start-se.start);let Te=0;for(let it=1;it<ye.length;it++){let se=ye[Te],ne=ye[it],dt=se.start+se.count,qt=_t(ne.start,I.width,4),Zt=_t(se.start,I.width,4);ne.start<=dt+1&&qt===Zt&&_t(ne.start+ne.count-1,I.width,4)===qt?se.count=Math.max(se.count,ne.start+ne.count-se.start):(++Te,ye[Te]=ne)}ye.length=Te+1;let Qt=e.getParameter(i.UNPACK_ROW_LENGTH),ee=e.getParameter(i.UNPACK_SKIP_PIXELS),we=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let it=0,se=ye.length;it<se;it++){let ne=ye[it],dt=Math.floor(ne.start/4),qt=Math.ceil(ne.count/4),Zt=dt%I.width,He=Math.floor(dt/I.width),fn=qt,xe=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Zt),e.pixelStorei(i.UNPACK_SKIP_ROWS,He),e.texSubImage2D(i.TEXTURE_2D,0,Zt,He,fn,xe,Tt,le,I.data)}j.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Qt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),e.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function Dt(j,I,Tt){let le=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(le=i.TEXTURE_3D);let ie=rt(j,I),ye=I.source;e.bindTexture(le,j.__webglTexture,i.TEXTURE0+Tt);let Te=n.get(ye);if(ye.version!==Te.__version||ie===!0){if(e.activeTexture(i.TEXTURE0+Tt),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let xe=Sn.getPrimaries(Sn.workingColorSpace),Xe=I.colorSpace===Mr?null:Sn.getPrimaries(I.colorSpace),Re=I.colorSpace===Mr||xe===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}e.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment);let ee=A(I.image,!1,s.maxTextureSize);ee=Me(I,ee);let we=r.convert(I.format,I.colorSpace),it=r.convert(I.type),se=T(I.internalFormat,we,it,I.normalized,I.colorSpace,I.isVideoTexture);Y(le,I);let ne,dt=I.mipmaps,qt=I.isVideoTexture!==!0,Zt=Te.__version===void 0||ie===!0,He=ye.dataReady,fn=w(I,ee);if(I.isDepthTexture)se=b(I.format===vr,I.type),Zt&&(qt?e.texStorage2D(i.TEXTURE_2D,1,se,ee.width,ee.height):e.texImage2D(i.TEXTURE_2D,0,se,ee.width,ee.height,0,we,it,null));else if(I.isDataTexture)if(dt.length>0){qt&&Zt&&e.texStorage2D(i.TEXTURE_2D,fn,se,dt[0].width,dt[0].height);for(let xe=0,Xe=dt.length;xe<Xe;xe++)ne=dt[xe],qt?He&&e.texSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,we,it,ne.data):e.texImage2D(i.TEXTURE_2D,xe,se,ne.width,ne.height,0,we,it,ne.data);I.generateMipmaps=!1}else qt?(Zt&&e.texStorage2D(i.TEXTURE_2D,fn,se,ee.width,ee.height),He&&Ht(I,ee,we,it)):e.texImage2D(i.TEXTURE_2D,0,se,ee.width,ee.height,0,we,it,ee.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){qt&&Zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fn,se,dt[0].width,dt[0].height,ee.depth);for(let xe=0,Xe=dt.length;xe<Xe;xe++)if(ne=dt[xe],I.format!==Es)if(we!==null)if(qt){if(He)if(I.layerUpdates.size>0){let Re=yu(ne.width,ne.height,I.format,I.type);for(let Ee of I.layerUpdates){let xn=ne.data.subarray(Ee*Re/ne.data.BYTES_PER_ELEMENT,(Ee+1)*Re/ne.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ee,ne.width,ne.height,1,we,xn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ne.width,ne.height,ee.depth,we,ne.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,se,ne.width,ne.height,ee.depth,0,ne.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?He&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ne.width,ne.height,ee.depth,we,it,ne.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xe,se,ne.width,ne.height,ee.depth,0,we,it,ne.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{qt&&Zt&&e.texStorage2D(i.TEXTURE_2D,fn,se,dt[0].width,dt[0].height);for(let xe=0,Xe=dt.length;xe<Xe;xe++)ne=dt[xe],I.format!==Es?we!==null?qt?He&&e.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,we,ne.data):e.compressedTexImage2D(i.TEXTURE_2D,xe,se,ne.width,ne.height,0,ne.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?He&&e.texSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,we,it,ne.data):e.texImage2D(i.TEXTURE_2D,xe,se,ne.width,ne.height,0,we,it,ne.data)}else if(I.isDataArrayTexture)if(qt){if(Zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fn,se,ee.width,ee.height,ee.depth),He)if(I.layerUpdates.size>0){let xe=yu(ee.width,ee.height,I.format,I.type);for(let Xe of I.layerUpdates){let Re=ee.data.subarray(Xe*xe/ee.data.BYTES_PER_ELEMENT,(Xe+1)*xe/ee.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,ee.width,ee.height,1,we,it,Re)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,we,it,ee.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,se,ee.width,ee.height,ee.depth,0,we,it,ee.data);else if(I.isData3DTexture)qt?(Zt&&e.texStorage3D(i.TEXTURE_3D,fn,se,ee.width,ee.height,ee.depth),He&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,we,it,ee.data)):e.texImage3D(i.TEXTURE_3D,0,se,ee.width,ee.height,ee.depth,0,we,it,ee.data);else if(I.isFramebufferTexture){if(Zt)if(qt)e.texStorage2D(i.TEXTURE_2D,fn,se,ee.width,ee.height);else{let xe=ee.width,Xe=ee.height;for(let Re=0;Re<fn;Re++)e.texImage2D(i.TEXTURE_2D,Re,se,xe,Xe,0,we,it,null),xe>>=1,Xe>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),ee.parentNode!==xe){xe.appendChild(ee),p.add(I),xe.onpaint=Xe=>{let Re=Xe.changedElements;for(let Ee of p)Re.includes(Ee.image)&&(Ee.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let Re=i.RGBA,Ee=i.RGBA,xn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Re,Ee,xn,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(qt&&Zt){let xe=Ne(dt[0]);e.texStorage2D(i.TEXTURE_2D,fn,se,xe.width,xe.height)}for(let xe=0,Xe=dt.length;xe<Xe;xe++)ne=dt[xe],qt?He&&e.texSubImage2D(i.TEXTURE_2D,xe,0,0,we,it,ne):e.texImage2D(i.TEXTURE_2D,xe,se,we,it,ne);I.generateMipmaps=!1}else if(qt){if(Zt){let xe=Ne(ee);e.texStorage2D(i.TEXTURE_2D,fn,se,xe.width,xe.height)}He&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,we,it,ee)}else e.texImage2D(i.TEXTURE_2D,0,se,we,it,ee);B(I)&&I.mipmapsAutoUpdate===!0&&L(le),Te.__version=ye.version,I.onUpdate&&I.onUpdate(I)}j.__version=I.version}function Ft(j,I,Tt){if(I.image.length!==6)return;let le=rt(j,I),ie=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+Tt);let ye=n.get(ie);if(ie.version!==ye.__version||le===!0){e.activeTexture(i.TEXTURE0+Tt);let Te=Sn.getPrimaries(Sn.workingColorSpace),Qt=I.colorSpace===Mr?null:Sn.getPrimaries(I.colorSpace),ee=I.colorSpace===Mr||Te===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let we=I.isCompressedTexture||I.image[0].isCompressedTexture,it=I.image[0]&&I.image[0].isDataTexture,se=[];for(let Ee=0;Ee<6;Ee++)!we&&!it?se[Ee]=A(I.image[Ee],!0,s.maxCubemapSize):se[Ee]=it?I.image[Ee].image:I.image[Ee],se[Ee]=Me(I,se[Ee]);let ne=se[0],dt=r.convert(I.format,I.colorSpace),qt=r.convert(I.type),Zt=T(I.internalFormat,dt,qt,I.normalized,I.colorSpace),He=I.isVideoTexture!==!0,fn=ye.__version===void 0||le===!0,xe=ie.dataReady,Xe=w(I,ne);Y(i.TEXTURE_CUBE_MAP,I);let Re;if(I.isDepthTexture){if(Zt=b(I.format===vr,I.type),fn)if(He)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Zt,ne.width,ne.height);else for(let Ee=0;Ee<6;Ee++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Zt,ne.width,ne.height,0,dt,qt,null)}else if(we){He&&fn&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Zt,ne.width,ne.height);for(let Ee=0;Ee<6;Ee++){Re=se[Ee].mipmaps;for(let xn=0;xn<Re.length;xn++){let ai=Re[xn];I.format!==Es?dt!==null?He?xe&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,xn,0,0,ai.width,ai.height,dt,ai.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,xn,Zt,ai.width,ai.height,0,ai.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?xe&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,xn,0,0,ai.width,ai.height,dt,qt,ai.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,xn,Zt,ai.width,ai.height,0,dt,qt,ai.data)}}}else{if(Re=I.mipmaps,He&&fn){Re.length>0&&Xe++;let Ee=Ne(se[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Zt,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(it){He?xe&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,se[Ee].width,se[Ee].height,dt,qt,se[Ee].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Zt,se[Ee].width,se[Ee].height,0,dt,qt,se[Ee].data);for(let xn=0;xn<Re.length;xn++){let Ds=Re[xn].image[Ee].image;He?xe&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,xn+1,0,0,Ds.width,Ds.height,dt,qt,Ds.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,xn+1,Zt,Ds.width,Ds.height,0,dt,qt,Ds.data)}}else{He?xe&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,dt,qt,se[Ee]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Zt,dt,qt,se[Ee]);for(let xn=0;xn<Re.length;xn++){let ai=Re[xn];He?xe&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,xn+1,0,0,dt,qt,ai.image[Ee]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,xn+1,Zt,dt,qt,ai.image[Ee])}}}B(I)&&I.mipmapsAutoUpdate===!0&&L(i.TEXTURE_CUBE_MAP),ye.__version=ie.version,I.onUpdate&&I.onUpdate(I)}j.__version=I.version}function Ot(j,I,Tt,le,ie,ye){let Te=r.convert(Tt.format,Tt.colorSpace),Qt=r.convert(Tt.type),ee=T(Tt.internalFormat,Te,Qt,Tt.normalized,Tt.colorSpace),we=n.get(I),it=n.get(Tt);if(it.__renderTarget=I,!we.__hasExternalTextures){let se=Math.max(1,I.width>>ye),ne=Math.max(1,I.height>>ye);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?e.texImage3D(ie,ye,ee,se,ne,I.depth,0,Te,Qt,null):e.texImage2D(ie,ye,ee,se,ne,0,Te,Qt,null)}e.bindFramebuffer(i.FRAMEBUFFER,j),oe(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ie,it.__webglTexture,0,de(I)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,ie,it.__webglTexture,ye),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(j,I,Tt){if(i.bindRenderbuffer(i.RENDERBUFFER,j),I.depthBuffer){let le=I.depthTexture,ie=le&&le.isDepthTexture?le.type:null,ye=b(I.stencilBuffer,ie),Te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(I),ye,I.width,I.height):Tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(I),ye,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,ye,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,j)}else{let le=I.textures;for(let ie=0;ie<le.length;ie++){let ye=le[ie],Te=r.convert(ye.format,ye.colorSpace),Qt=r.convert(ye.type),ee=T(ye.internalFormat,Te,Qt,ye.normalized,ye.colorSpace);oe(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(I),ee,I.width,I.height):Tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(I),ee,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,ee,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(j,I,Tt){let le=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,j),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(I.depthTexture);ie.__renderTarget=I;let ye=le?I.depthTexture.image[0]:I.depthTexture.image;(!ie.__webglTexture||ye.width!==I.width||ye.height!==I.height)&&(ye.width=I.width,ye.height=I.height,I.depthTexture.needsUpdate=!0),le?Lt(I.depthTexture,0):vt(I.depthTexture,0);let Te=ie.__webglTexture,Qt=de(I),ee=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt:i.TEXTURE_2D,we=I.depthTexture.format===vr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(I.depthTexture.format===mr)oe(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ee,Te,0,Qt):i.framebufferTexture2D(i.FRAMEBUFFER,we,ee,Te,0);else if(I.depthTexture.format===vr)oe(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ee,Te,0,Qt):i.framebufferTexture2D(i.FRAMEBUFFER,we,ee,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(j){let I=n.get(j),Tt=j.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==j.depthTexture){let le=j.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),le){let ie=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),I.__depthDisposeCallback=ie}I.__boundDepthTexture=le}if(j.depthTexture&&!I.__autoAllocateDepthBuffer)if(Tt)for(let le=0;le<6;le++)kt(I.__webglFramebuffer[le],j,le);else j.texture.mipmaps.length>0?kt(I.__webglFramebuffer[0],j,0):kt(I.__webglFramebuffer,j,0);else if(Tt){I.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[le]),I.__webglDepthbuffer[le]===void 0)I.__webglDepthbuffer[le]=i.createRenderbuffer(),yt(I.__webglDepthbuffer[le],j,!1);else{let ie=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=I.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ye)}}else if(j.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),yt(I.__webglDepthbuffer,j,!1);else{let ie=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ye)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(j,I,Tt){let le=n.get(j);I!==void 0&&Ot(le.__webglFramebuffer,j,j.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Tt!==void 0&&re(j)}function bt(j){let I=j.texture,Tt=n.get(j),le=n.get(I);j.addEventListener("dispose",N),$(j);let ie=j.textures,ye=j.isWebGLCubeRenderTarget===!0,Te=ie.length>1;if(Te||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=I.version,o.memory.textures++),ye){Tt.__webglFramebuffer=[];for(let Qt=0;Qt<6;Qt++)if(I.mipmaps.length>0){Tt.__webglFramebuffer[Qt]=[];for(let ee=0;ee<I.mipmaps.length;ee++)Tt.__webglFramebuffer[Qt][ee]=i.createFramebuffer()}else Tt.__webglFramebuffer[Qt]=i.createFramebuffer()}else{if(I.mipmaps.length>0){Tt.__webglFramebuffer=[];for(let Qt=0;Qt<I.mipmaps.length;Qt++)Tt.__webglFramebuffer[Qt]=i.createFramebuffer()}else Tt.__webglFramebuffer=i.createFramebuffer();if(Te)for(let Qt=0,ee=ie.length;Qt<ee;Qt++){let we=n.get(ie[Qt]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),o.memory.textures++)}if(j.samples>0&&oe(j)===!1){Tt.__webglMultisampledFramebuffer=i.createFramebuffer(),Tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);for(let Qt=0;Qt<ie.length;Qt++){let ee=ie[Qt];Tt.__webglColorRenderbuffer[Qt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Qt]);let we=r.convert(ee.format,ee.colorSpace),it=r.convert(ee.type),se=T(ee.internalFormat,we,it,ee.normalized,ee.colorSpace,j.isXRRenderTarget===!0),ne=de(j);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,se,j.width,j.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Qt])}i.bindRenderbuffer(i.RENDERBUFFER,null),j.depthBuffer&&(Tt.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(Tt.__webglDepthRenderbuffer,j,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){e.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Y(i.TEXTURE_CUBE_MAP,I);for(let Qt=0;Qt<6;Qt++)if(I.mipmaps.length>0)for(let ee=0;ee<I.mipmaps.length;ee++)Ot(Tt.__webglFramebuffer[Qt][ee],j,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,ee);else Ot(Tt.__webglFramebuffer[Qt],j,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,0);B(I)?L(i.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Te){for(let Qt=0,ee=ie.length;Qt<ee;Qt++){let we=ie[Qt],it=n.get(we),se=i.TEXTURE_2D;(j.isWebGL3DRenderTarget||j.isWebGLArrayRenderTarget)&&(se=j.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(se,it.__webglTexture),Y(se,we),Ot(Tt.__webglFramebuffer,j,we,i.COLOR_ATTACHMENT0+Qt,se,0),B(we)&&L(se)}e.unbindTexture()}else{let Qt=i.TEXTURE_2D;if((j.isWebGL3DRenderTarget||j.isWebGLArrayRenderTarget)&&(Qt=j.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Qt,le.__webglTexture),Y(Qt,I),I.mipmaps.length>0)for(let ee=0;ee<I.mipmaps.length;ee++)Ot(Tt.__webglFramebuffer[ee],j,I,i.COLOR_ATTACHMENT0,Qt,ee);else Ot(Tt.__webglFramebuffer,j,I,i.COLOR_ATTACHMENT0,Qt,0);B(I)?L(Qt):I.mipmaps.length>0&&i.texParameteri(Qt,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}j.depthBuffer&&re(j)}function Z(j){let I=j.textures;for(let Tt=0,le=I.length;Tt<le;Tt++){let ie=I[Tt];if(B(ie)&&ie.mipmapsAutoUpdate===!0){let ye=F(j),Te=n.get(ie).__webglTexture;e.bindTexture(ye,Te),L(ye),e.unbindTexture()}}}let fe=[];function ge(j){if(j.samples>0){if(oe(j)===!1){let I=j.textures,Tt=j.width,le=j.height,ie=i.COLOR_BUFFER_BIT,ye=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(j),Qt=I.length>1;if(Qt)for(let we=0;we<I.length;we++)e.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),j.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<I.length;we++){if(j.resolveDepthBuffer&&(j.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),j.stencilBuffer&&j.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),Qt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let it=n.get(I[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,Tt,le,0,0,Tt,le,ie,i.NEAREST),l===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+we),j.depthBuffer&&j.storeMultisampledDepthBuffer===!1&&fe.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Qt)for(let we=0;we<I.length;we++){e.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let it=n.get(I[we]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(j.depthBuffer&&j.storeMultisampledDepthBuffer===!1&&l){let I=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function de(j){return Math.min(s.maxSamples,j.samples)}function oe(j){let I=n.get(j);return j.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function We(j){let I=o.render.frame;h.get(j)!==I&&(h.set(j,I),j.update())}function Me(j,I){let Tt=j.colorSpace,le=j.format,ie=j.type;return j.isCompressedTexture===!0||j.isVideoTexture===!0||Tt!==Ga&&Tt!==Mr&&(Sn.getTransfer(Tt)===Pn?(le!==Es||ie!==Wi)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):on("WebGLTextures: Unsupported texture color space:",Tt)),I}function Ne(j){return typeof HTMLImageElement<"u"&&j instanceof HTMLImageElement?(c.width=j.naturalWidth||j.width,c.height=j.naturalHeight||j.height):typeof VideoFrame<"u"&&j instanceof VideoFrame?(c.width=j.displayWidth,c.height=j.displayHeight):(c.width=j.width,c.height=j.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=z,this.getTextureUnits=X,this.setTextureUnits=ct,this.setTexture2D=vt,this.setTexture2DArray=ht,this.setTexture3D=At,this.setTextureCube=Lt,this.rebindTextures=Rt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=oe,this.dispose=C}function y_(i,t){function e(n,s=Mr){let r,o=Sn.getTransfer(s);if(n===Wi)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return i.BYTE;if(n===ru)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===As)return i.UNSIGNED_INT;if(n===ds)return i.FLOAT;if(n===Ts)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===lu)return i.RGB;if(n===Es)return i.RGBA;if(n===mr)return i.DEPTH_COMPONENT;if(n===vr)return i.DEPTH_STENCIL;if(n===$l)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===Yr)return i.RG;if(n===Kl)return i.RG_INTEGER;if(n===Ql)return i.RGBA_INTEGER;if(n===hc||n===fc||n===uc||n===dc)if(o===Pn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===th||n===eh||n===nh||n===ih)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sh||n===rh||n===oh||n===ah||n===ch||n===pc||n===lh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sh||n===rh)return o===Pn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oh)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ah)return r.COMPRESSED_R11_EAC;if(n===ch)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pc)return r.COMPRESSED_RG11_EAC;if(n===lh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hh||n===fh||n===uh||n===dh||n===ph||n===mh||n===gh||n===xh||n===_h||n===yh||n===vh||n===Mh||n===bh||n===Sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hh)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fh)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uh)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dh)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ph)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mh)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gh)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xh)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_h)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yh)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vh)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mh)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bh)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sh)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wh||n===Ah||n===Th)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wh)return o===Pn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eh||n===Rh||n===mc||n===Ch)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var v_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ec(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new is({vertexShader:v_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mn(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends Vs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,f=null,u=null,d=null,x=typeof XRWebGLBinding<"u",m=new Du,g={},A=e.getContextAttributes(),B=null,L=null,F=[],T=[],b=new wn,w=null,$=null,q=new Ai;q.viewport=new Yn;let O=new Ai;O.viewport=new Yn;let N=[q,O],G=new Vl,M=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let vt=F[st];return vt===void 0&&(vt=new jo,F[st]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(st){let vt=F[st];return vt===void 0&&(vt=new jo,F[st]=vt),vt.getGripSpace()},this.getHand=function(st){let vt=F[st];return vt===void 0&&(vt=new jo,F[st]=vt),vt.getHandSpace()};function H(st){let vt=T.indexOf(st.inputSource);if(vt===-1)return;let ht=F[vt];ht!==void 0&&(ht.update(st.inputSource,st.frame,c||o),ht.dispatchEvent({type:st.type,data:st.inputSource}))}function U(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",k);for(let st=0;st<F.length;st++){let vt=T[st];vt!==null&&(T[st]=null,F[st].disconnect(vt))}M=null,C=null,m.reset();for(let st in g)delete g[st];if(t.setRenderTarget(B),u=null,f=null,p=null,s=null,L=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),$!==null){let st=$.camera;st.fov=$.fov,st.zoom=$.zoom,st.updateProjectionMatrix(),$=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(B=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",U),s.addEventListener("inputsourceschange",k),A.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,At=null,Lt=null;A.depth&&(Lt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=A.stencil?vr:mr,At=A.stencil?xo:As);let ot={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),L=new es(f.textureWidth,f.textureHeight,{format:Es,type:Wi,depthTexture:new gr(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ht={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),L=new es(u.framebufferWidth,u.framebufferHeight,{format:Es,type:Wi,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(st){for(let vt=0;vt<st.removed.length;vt++){let ht=st.removed[vt],At=T.indexOf(ht);At>=0&&(T[At]=null,F[At].disconnect(ht))}for(let vt=0;vt<st.added.length;vt++){let ht=st.added[vt],At=T.indexOf(ht);if(At===-1){for(let ot=0;ot<F.length;ot++)if(ot>=T.length){T.push(ht),At=ot;break}else if(T[ot]===null){T[ot]=ht,At=ot;break}if(At===-1)break}let Lt=F[At];Lt&&Lt.connect(ht)}}function R(st,vt){vt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(vt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let vt=st.near,ht=st.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),G.near=O.near=q.near=vt,G.far=O.far=q.far=ht,(M!==G.near||C!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),M=G.near,C=G.far),G.layers.mask=st.layers.mask|6,q.layers.mask=G.layers.mask&-5,O.layers.mask=G.layers.mask&-3;let At=st.parent,Lt=G.cameras;R(G,At);for(let ot=0;ot<Lt.length;ot++)R(Lt[ot],At);G.projectionMatrix.copy(q.projectionMatrix),G.projectionMatrixInverse.copy(q.projectionMatrixInverse),$===null&&st.isPerspectiveCamera&&($={camera:st,fov:st.fov,zoom:st.zoom}),z(st,G,At)};function z(st,vt,ht){ht===null?st.matrix.copy(vt.matrixWorld):(st.matrix.copy(ht.matrixWorld),st.matrix.invert(),st.matrix.multiply(vt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(vt.projectionMatrix),st.projectionMatrixInverse.copy(vt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Wa*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(st){l=st,f!==null&&(f.fixedFoveation=st),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=st)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(st){return g[st]};let X=null;function ct(st,vt){if(h=vt.getViewerPose(c||o),d=vt,h!==null){let ht=h.views;u!==null&&(t.setRenderTargetFramebuffer(L,u.framebuffer),t.setRenderTarget(L));let At=!1;ht.length!==G.cameras.length&&(G.cameras.length=0,At=!0);for(let J=0;J<ht.length;J++){let Y=ht[J],rt=null;if(u!==null)rt=u.getViewport(Y);else{let Ht=p.getViewSubImage(f,Y);rt=Ht.viewport,J===0&&(t.setRenderTargetTextures(L,Ht.colorTexture,Ht.depthStencilTexture),t.setRenderTarget(L))}let _t=N[J];_t===void 0&&(_t=new Ai,_t.layers.enable(J),_t.viewport=new Yn,N[J]=_t),_t.matrix.fromArray(Y.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(Y.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(rt.x,rt.y,rt.width,rt.height),J===0&&(G.matrix.copy(_t.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),At===!0&&G.cameras.push(_t)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let J=p.getDepthInformation(ht[0]);J&&J.isValid&&J.texture&&m.init(J,s.renderState)}if(Lt&&Lt.includes("camera-access")&&x){t.state.unbindTexture(),p=n.getBinding();for(let J=0;J<ht.length;J++){let Y=ht[J].camera;if(Y){let rt=g[Y];rt||(rt=new ec,g[Y]=rt);let _t=p.getCameraImage(Y);rt.sourceTexture=_t}}}}for(let ht=0;ht<F.length;ht++){let At=T[ht],Lt=F[ht];At!==null&&Lt!==void 0&&Lt.update(At,vt,c||o)}X&&X(st,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),d=null}let xt=new r0;xt.setAnimationLoop(ct),this.setAnimationLoop=function(st){X=st},this.dispose=function(){}}},b_=new En,m0=new an;m0.set(-1,0,0,0,1,0,0,0,1);function S_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,gu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,A,B,L){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,L)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,A,B):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ti&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ti&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let A=t.get(g),B=A.envMap,L=A.envMapRotation;B&&(m.envMap.value=B,m.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(L)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(m0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,A,B){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*A,m.scale.value=B*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,A){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ti&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let A=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w_(i,t,e,n){let s={},r={};function o(A,B){let L=B.program;n.uniformBlockBinding(A,L,s[A.id])}function a(A,B){let L=s[A.id];L===void 0&&(d(A),L=l(A),s[A.id]=L,A.addEventListener("dispose",m));let F=B.program;n.updateUBOMapping(A,F);let T=t.render.frame;r[A.id]!==T&&(c(A),r[A.id]=T)}function l(A){let B=i.createBuffer(),L=A.__size,F=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,B),i.bufferData(i.UNIFORM_BUFFER,L,F),i.bindBuffer(i.UNIFORM_BUFFER,null),B}function c(A){let B=s[A.id],L=A.uniforms,F=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,B);for(let T=0,b=L.length;T<b;T++){let w=L[T];if(Array.isArray(w))for(let $=0,q=w.length;$<q;$++)h(w[$],T,$,F);else h(w,T,0,F)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(A,B,L,F){if(f(A,B,L,F)===!0){let T=A.__offset,b=A.value;if(Array.isArray(b)){let w=0;for(let $=0;$<b.length;$++){let q=b[$],O=x(q,!0);p(q,A.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(b,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,A.__data)}}function p(A,B,L){typeof A=="number"||typeof A=="boolean"?B[L]=A:A.isMatrix3?(B[L]=A.elements[0],B[L+1]=A.elements[1],B[L+2]=A.elements[2],B[L+3]=0,B[L+4]=A.elements[3],B[L+5]=A.elements[4],B[L+6]=A.elements[5],B[L+7]=0,B[L+8]=A.elements[6],B[L+9]=A.elements[7],B[L+10]=A.elements[8],B[L+11]=0):ArrayBuffer.isView(A)?B.set(A.subarray(0,B.length-L),L):A.toArray(B,L)}function f(A,B,L,F){let T=A.value,b=B+"_"+L;if(Array.isArray(T)){F[b]===void 0&&(F[b]=[]);let w=F[b],$=!1;for(let q=0;q<T.length;q++)u(T[q],w,q)===!0&&($=!0);return $}return u(T,F,b)}function u(A,B,L){if(B[L]===void 0)return typeof A=="number"||typeof A=="boolean"?B[L]=A:ArrayBuffer.isView(A)?B[L]=A.slice():B[L]=A.clone(),!0;{let F=B[L];if(typeof A=="number"||typeof A=="boolean"){if(F!==A)return B[L]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(F.equals(A)===!1)return F.copy(A),!0}}return!1}function d(A){let B=A.uniforms,L=0,F=16;for(let b=0,w=B.length;b<w;b++){let $=Array.isArray(B[b])?B[b]:[B[b]];for(let q=0,O=$.length;q<O;q++){let N=$[q],G=Array.isArray(N.value)?N.value:[N.value],M=Array.isArray(B[b])||Array.isArray(N.value),C=L;for(let U=0,k=G.length;U<k;U++){let R=G[U],z=x(R,M),X=L%F,ct=X%z.boundary,xt=X+ct;L+=ct,xt!==0&&F-xt<z.storage&&(L+=F-xt),U===0&&(C=L),L+=z.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((L-C)/Float32Array.BYTES_PER_ELEMENT),N.__offset=C}}let T=L%F;return T>0&&(L+=F-T),A.__size=L,A.__cache={},this}function x(A,B){let L={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(L.boundary=4,L.storage=4):A.isVector2?(L.boundary=8,L.storage=8):A.isVector3||A.isColor?(L.boundary=16,L.storage=12):A.isVector4?(L.boundary=16,L.storage=16):A.isMatrix3?(L.boundary=16,L.storage=48):A.isMatrix4?(L.boundary=16,L.storage=64):A.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(L.boundary=16,L.storage=A.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",A),B===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function m(A){let B=A.target;B.removeEventListener("dispose",m),i.deleteBuffer(s[B.id]),delete s[B.id],delete r[B.id]}function g(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:o,update:a,dispose:g}}var A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Js=null;function T_(){return Js===null&&(Js=new ja(A_,16,16,Yr,Ts),Js.name="DFG_LUT",Js.minFilter=Bi,Js.magFilter=Bi,Js.wrapS=Gs,Js.wrapT=Gs,Js.generateMipmaps=!1,Js.needsUpdate=!0),Js}var Dh=class{constructor(t={}){let{canvas:e=Cp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Wi}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=u,m=new Set([Ql,Kl,jl]),g=new Set([Wi,As,fa,xo,Zl,Jl]),A=new Uint32Array(4),B=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]},F=null,T=null,b=[],w=[],$=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let q=this,O=!1,N=null,G=null,M=null,C=null;this._outputColorSpace=wi;let H=0,U=0,k=null,R=-1,z=null,X=new Yn,ct=new Yn,xt=null,st=new Ze(0),vt=0,ht=e.width,At=e.height,Lt=1,ot=null,Ct=null,J=new Yn(0,0,ht,At),Y=new Yn(0,0,ht,At),rt=!1,_t=new Vr,Ht=new Al,Dt=!1,Ft=!1,Ot=new En,yt=new Gt,kt=new Yn,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function bt(){return k===null?Lt:1}let Z=n;function fe(V,gt){return e.getContext(V,gt)}let ge,de,oe,We,Me,Ne,j,I,Tt,le,ie,ye,Te,Qt,ee,we,it,se,ne,dt,qt,Zt,He;try{let V={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xe,!1),e.addEventListener("webglcontextrestored",Re,!1),e.addEventListener("webglcontextcreationerror",Ee,!1),Z===null){let gt="webgl2";if(Z=fe(gt,V),Z===null)throw fe(gt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fn()}catch(V){throw e.removeEventListener("webglcontextlost",Xe,!1),e.removeEventListener("webglcontextrestored",Re,!1),e.removeEventListener("webglcontextcreationerror",Ee,!1),on("WebGLRenderer: "+V.message),V}function fn(){ge=new O2(Z),ge.init(),qt=new y_(Z,ge),de=new T2(Z,ge,t,qt),oe=new x_(Z,ge),de.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),G=Z.createFramebuffer(),M=Z.createFramebuffer(),C=Z.createFramebuffer(),We=new z2(Z),Me=new i_,Ne=new __(Z,ge,oe,Me,de,qt,We),j=new F2(q),I=new Vm(Z),Zt=new w2(Z,I),Tt=new B2(Z,I,We,Zt),le=new V2(Z,Tt,I,Zt,We),se=new G2(Z,de,Ne),ee=new E2(Me),ie=new n_(q,j,ge,de,Zt,ee),ye=new S_(q,Me),Te=new r_,Qt=new f_(ge),it=new S2(q,j,oe,le,d,l),we=new g_(q,le,de),He=new w_(Z,We,de,oe),ne=new A2(Z,ge,We),dt=new k2(Z,ge,We),We.programs=ie.programs,q.capabilities=de,q.extensions=ge,q.properties=Me,q.renderLists=Te,q.shadowMap=we,q.state=oe,q.info=We}x!==Wi&&($=new W2(x,e.width,e.height,a,s,r));let xe=new Nu(q,Z);this.xr=xe,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let V=ge.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=ge.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return Lt},this.setPixelRatio=function(V){V!==void 0&&(Lt=V,this.setSize(ht,At,!1))},this.getSize=function(V){return V.set(ht,At)},this.setSize=function(V,gt,Jt=!0){if(xe.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=V,At=gt,e.width=Math.floor(V*Lt),e.height=Math.floor(gt*Lt),Jt===!0&&(e.style.width=V+"px",e.style.height=gt+"px"),$!==null&&$.setSize(e.width,e.height),this.setViewport(0,0,V,gt)},this.getDrawingBufferSize=function(V){return V.set(ht*Lt,At*Lt).floor()},this.setDrawingBufferSize=function(V,gt,Jt){ht=V,At=gt,Lt=Jt,e.width=Math.floor(V*Jt),e.height=Math.floor(gt*Jt),this.setViewport(0,0,V,gt)},this.setEffects=function(V){if(x===Wi){on("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(V){for(let gt=0;gt<V.length;gt++)if(V[gt].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(V||[])},this.getCurrentViewport=function(V){return V.copy(X)},this.getViewport=function(V){return V.copy(J)},this.setViewport=function(V,gt,Jt,Nt){V.isVector4?J.set(V.x,V.y,V.z,V.w):J.set(V,gt,Jt,Nt),oe.viewport(X.copy(J).multiplyScalar(bt()).round())},this.getScissor=function(V){return V.copy(Y)},this.setScissor=function(V,gt,Jt,Nt){V.isVector4?Y.set(V.x,V.y,V.z,V.w):Y.set(V,gt,Jt,Nt),oe.scissor(ct.copy(Y).multiplyScalar(bt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(V){oe.setScissorTest(rt=V)},this.setOpaqueSort=function(V){ot=V},this.setTransparentSort=function(V){Ct=V},this.getClearColor=function(V){return V.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(V=!0,gt=!0,Jt=!0){let Nt=0;if(V){let zt=!1;if(k!==null){let be=k.texture.format;zt=m.has(be)}if(zt){let be=k.texture.type,Le=g.has(be),Se=it.getClearColor(),Ce=it.getClearAlpha(),ke=Se.r,sn=Se.g,vn=Se.b;Le?(A[0]=ke,A[1]=sn,A[2]=vn,A[3]=Ce,Z.clearBufferuiv(Z.COLOR,0,A)):(B[0]=ke,B[1]=sn,B[2]=vn,B[3]=Ce,Z.clearBufferiv(Z.COLOR,0,B))}else Nt|=Z.COLOR_BUFFER_BIT}gt&&(Nt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Jt&&(Nt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Nt!==0&&Z.clear(Nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(V){V.setRenderer(this),N=V},this.dispose=function(){e.removeEventListener("webglcontextlost",Xe,!1),e.removeEventListener("webglcontextrestored",Re,!1),e.removeEventListener("webglcontextcreationerror",Ee,!1),it.dispose(),Te.dispose(),Qt.dispose(),Ne.dispose(),Me.dispose(),j.dispose(),le.dispose(),Tt.dispose(),Zt.dispose(),He.dispose(),ie.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Ye),xe.removeEventListener("sessionend",Ns),fi.stop()};function Xe(V){V.preventDefault(),pu("WebGLRenderer: Context Lost."),O=!0}function Re(){pu("WebGLRenderer: Context Restored."),O=!1;let V=We.autoReset,gt=we.enabled,Jt=we.autoUpdate,Nt=we.needsUpdate,zt=we.type;fn(),We.autoReset=V,we.enabled=gt,we.autoUpdate=Jt,we.needsUpdate=Nt,we.type=zt}function Ee(V){on("WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function xn(V){let gt=V.target;gt.removeEventListener("dispose",xn),ai(gt)}function ai(V){Ds(V),Me.remove(V)}function Ds(V){let gt=Me.get(V).programs;gt!==void 0&&(gt.forEach(function(Jt){ie.releaseProgram(Jt)}),V.isShaderMaterial&&ie.releaseShaderCache(V))}this.renderBufferDirect=function(V,gt,Jt,Nt,zt,be){gt===null&&(gt=re);let Le=zt.isMesh&&zt.matrixWorld.determinantAffine()<0,Se=gi(V,gt,Jt,Nt,zt);oe.setMaterial(Nt,Le);let Ce=Jt.index,ke=1;if(Nt.wireframe===!0){if(Ce=Tt.getWireframeAttribute(Jt),Ce===void 0)return;ke=2}let sn=Jt.drawRange,vn=Jt.attributes.position,Be=sn.start*ke,dn=(sn.start+sn.count)*ke;be!==null&&(Be=Math.max(Be,be.start*ke),dn=Math.min(dn,(be.start+be.count)*ke)),Ce!==null?(Be=Math.max(Be,0),dn=Math.min(dn,Ce.count)):vn!=null&&(Be=Math.max(Be,0),dn=Math.min(dn,vn.count));let Vn=dn-Be;if(Vn<0||Vn===1/0)return;Zt.setup(zt,Nt,Se,Jt,Ce);let Cn,je=ne;if(Ce!==null&&(Cn=I.get(Ce),je=dt,je.setIndex(Cn)),zt.isMesh)Nt.wireframe===!0?(oe.setLineWidth(Nt.wireframeLinewidth*bt()),je.setMode(Z.LINES)):je.setMode(Z.TRIANGLES);else if(zt.isLine){let Mn=Nt.linewidth;Mn===void 0&&(Mn=1),oe.setLineWidth(Mn*bt()),zt.isLineSegments?je.setMode(Z.LINES):zt.isLineLoop?je.setMode(Z.LINE_LOOP):je.setMode(Z.LINE_STRIP)}else zt.isPoints?je.setMode(Z.POINTS):zt.isSprite&&je.setMode(Z.TRIANGLES);if(zt.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))je.renderMultiDraw(zt._multiDrawStarts,zt._multiDrawCounts,zt._multiDrawCount);else{let Mn=zt._multiDrawStarts,Fe=zt._multiDrawCounts,vi=zt._multiDrawCount,Rn=Ce?I.get(Ce).bytesPerElement:1,xs=Me.get(Nt).currentProgram.getUniforms();for(let ni=0;ni<vi;ni++)xs.setValue(Z,"_gl_DrawID",ni),je.render(Mn[ni]/Rn,Fe[ni])}else if(zt.isInstancedMesh)je.renderInstances(Be,Vn,zt.count);else if(Jt.isInstancedBufferGeometry){let Mn=Jt._maxInstanceCount!==void 0?Jt._maxInstanceCount:1/0,Fe=Math.min(Jt.instanceCount,Mn);je.renderInstances(Be,Vn,Fe)}else je.render(Be,Vn)};function Ec(V,gt,Jt,Nt){N!==null&&V.isNodeMaterial&&N.setObject(Nt,V),Dt===!0&&ee.setState(V,Jt,!1),V.transparent===!0&&V.side===Hi&&V.forceSinglePass===!1?(V.side=Ti,V.needsUpdate=!0,gs(V,gt,Nt),V.side=qr,V.needsUpdate=!0,gs(V,gt,Nt),V.side=Hi):gs(V,gt,Nt)}this.compile=function(V,gt,Jt=null){Jt===null&&(Jt=V),N!==null&&N.renderStart(V,gt,Jt),T=Qt.get(Jt),T.init(gt),w.push(T),Jt.traverseVisible(function(zt){zt.isLight&&zt.layers.test(gt.layers)&&(T.pushLight(zt),zt.castShadow&&T.pushShadow(zt))}),V!==Jt&&V.traverseVisible(function(zt){zt.isLight&&zt.layers.test(gt.layers)&&(T.pushLight(zt),zt.castShadow&&T.pushShadow(zt))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Ft=this.localClippingEnabled,Dt=ee.init(this.clippingPlanes,Ft),Dt===!0&&ee.setGlobalState(this.clippingPlanes,gt),N!==null&&we.render(T.state.shadowsArray,Jt,gt);let Nt=new Set;return V.traverse(function(zt){if(!(zt.isMesh||zt.isPoints||zt.isLine||zt.isSprite))return;let be=zt.material;if(be)if(Array.isArray(be))for(let Le=0;Le<be.length;Le++){let Se=be[Le];Ec(Se,Jt,gt,zt),Nt.add(Se)}else Ec(be,Jt,gt,zt),Nt.add(be)}),T=w.pop(),N!==null&&N.renderEnd(),Nt},this.compileAsync=function(V,gt,Jt=null){let Nt=this.compile(V,gt,Jt);return new Promise(zt=>{function be(){if(Nt.forEach(function(Le){let Ce=Me.get(Le).currentProgram;(Ce===void 0||Ce.isReady())&&Nt.delete(Le)}),Nt.size===0){zt(V);return}setTimeout(be,10)}ge.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Qr=null;function Rc(V){Qr&&Qr(V)}function Ye(){fi.stop()}function Ns(){fi.start()}let fi=new r0;fi.setAnimationLoop(Rc),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(V){Qr=V,xe.setAnimationLoop(V),V===null?fi.stop():fi.start()},xe.addEventListener("sessionstart",Ye),xe.addEventListener("sessionend",Ns),this.render=function(V,gt){if(gt!==void 0&&gt.isCamera!==!0){on("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;N!==null&&N.renderStart(V,gt);let Jt=xe.enabled===!0&&xe.isPresenting===!0,Nt=$!==null&&(k===null||Jt)&&$.begin(q,k);if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),gt.parent===null&&gt.matrixWorldAutoUpdate===!0&&gt.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(gt),gt=xe.getCamera()),V.isScene===!0&&V.onBeforeRender(q,V,gt,k),T=Qt.get(V,w.length),T.init(gt),T.state.textureUnits=Ne.getTextureUnits(),w.push(T),Ot.multiplyMatrices(gt.projectionMatrix,gt.matrixWorldInverse),gt.isArrayCamera?Ht.setFromArrayCamera(gt):_t.setFromProjectionMatrix(Ot,us,gt.reversedDepth),Ft=this.localClippingEnabled,Dt=ee.init(this.clippingPlanes,Ft),F=Te.get(V,b.length),F.init(),b.push(F),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Le=q.xr.getDepthSensingMesh();Le!==null&&er(Le,gt,-1/0,q.sortObjects)}er(V,gt,0,q.sortObjects),F.finish(),N!==null&&N.updateLights(T.state.lightsArray),q.sortObjects===!0&&F.sort(ot,Ct),Rt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Rt&&it.addToRenderList(F,V),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&ee.beginShadows();let zt=T.state.shadowsArray;if(we.render(zt,V,gt),Dt===!0&&ee.endShadows(),(Nt&&$.hasRenderPass())===!1){let Le=F.opaque,Se=F.transmissive;if(T.setupLights(),gt.isArrayCamera){let Ce=gt.cameras;if(Se.length>0)for(let ke=0,sn=Ce.length;ke<sn;ke++){let vn=Ce[ke];va(Le,Se,V,vn)}Rt&&it.render(V);for(let ke=0,sn=Ce.length;ke<sn;ke++){let vn=Ce[ke];nr(F,V,vn,vn.viewport)}}else Se.length>0&&va(Le,Se,V,gt),Rt&&it.render(V),nr(F,V,gt)}k!==null&&U===0&&(Ne.updateMultisampleRenderTarget(k),Ne.updateRenderTargetMipmap(k)),Nt&&$.end(q),V.isScene===!0&&V.onAfterRender(q,V,gt),Zt.resetDefaultState(),R=-1,z=null,w.pop(),w.length>0?(T=w[w.length-1],Ne.setTextureUnits(T.state.textureUnits),Dt===!0&&ee.setGlobalState(q.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?F=b[b.length-1]:F=null,N!==null&&N.renderEnd()};function er(V,gt,Jt,Nt){if(V.visible===!1)return;if(V.layers.test(gt.layers)){if(V.isGroup)Jt=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(gt);else if(V.isLight)T.pushLight(V),V.castShadow&&T.pushShadow(V);else if(V.isSprite){let Le=gt.isArrayCamera?Ht:_t;if(!V.frustumCulled||V.intersectsFrustum(Le)){Nt&&kt.setFromMatrixPosition(V.matrixWorld).applyMatrix4(Ot);let Se=le.update(V),Ce=V.material;Ce.visible&&F.push(V,Se,Ce,Jt,kt.z,null,gt)}}else if(V.isMesh||V.isLine||V.isPoints){let Le=gt.isArrayCamera?Ht:_t;if(!V.frustumCulled||V.intersectsFrustum(Le)){let Se=le.update(V),Ce=V.material;if(Nt&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),kt.copy(V.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),kt.copy(Se.boundingSphere.center)),kt.applyMatrix4(V.matrixWorld).applyMatrix4(Ot)),Array.isArray(Ce)){let ke=Se.groups;for(let sn=0,vn=ke.length;sn<vn;sn++){let Be=ke[sn],dn=Ce[Be.materialIndex];dn&&dn.visible&&F.push(V,Se,dn,Jt,kt.z,Be,gt)}}else Ce.visible&&F.push(V,Se,Ce,Jt,kt.z,null,gt)}}}let be=V.children;for(let Le=0,Se=be.length;Le<Se;Le++)er(be[Le],gt,Jt,Nt)}function nr(V,gt,Jt,Nt){let{opaque:zt,transmissive:be,transparent:Le}=V;T.setupLightsView(Jt),Dt===!0&&ee.setGlobalState(q.clippingPlanes,Jt),Nt&&oe.viewport(X.copy(Nt)),zt.length>0&&ir(zt,gt,Jt),be.length>0&&ir(be,gt,Jt),Le.length>0&&ir(Le,gt,Jt),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function va(V,gt,Jt,Nt){if((Jt.isScene===!0?Jt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Nt.id]===void 0){let Be=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Nt.id]=new es(1,1,{generateMipmaps:!0,type:Be?Ts:Wi,minFilter:yr,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sn.workingColorSpace})}let be=T.state.transmissionRenderTarget[Nt.id],Le=Nt.viewport||X;be.setSize(Le.z*q.transmissionResolutionScale,Le.w*q.transmissionResolutionScale);let Se=q.getRenderTarget(),Ce=q.getActiveCubeFace(),ke=q.getActiveMipmapLevel();q.setRenderTarget(be),q.getClearColor(st),vt=q.getClearAlpha(),vt<1&&q.setClearColor(16777215,.5),q.clear(),Rt&&it.render(Jt);let sn=q.toneMapping;q.toneMapping=Zs;let vn=Nt.viewport;if(Nt.viewport!==void 0&&(Nt.viewport=void 0),T.setupLightsView(Nt),Dt===!0&&ee.setGlobalState(q.clippingPlanes,Nt),ir(V,Jt,Nt),Ne.updateMultisampleRenderTarget(be),Ne.updateRenderTargetMipmap(be),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let dn=0,Vn=gt.length;dn<Vn;dn++){let Cn=gt[dn],{object:je,geometry:Mn,material:Fe,group:vi}=Cn;if(Fe.side===Hi&&je.layers.test(Nt.layers)){let Rn=Fe.side;Fe.side=Ti,Fe.needsUpdate=!0,sr(je,Jt,Nt,Mn,Fe,vi),Fe.side=Rn,Fe.needsUpdate=!0,Be=!0}}Be===!0&&(Ne.updateMultisampleRenderTarget(be),Ne.updateRenderTargetMipmap(be))}q.setRenderTarget(Se,Ce,ke),q.setClearColor(st,vt),vn!==void 0&&(Nt.viewport=vn),q.toneMapping=sn}function ir(V,gt,Jt){let Nt=gt.isScene===!0?gt.overrideMaterial:null;for(let zt=0,be=V.length;zt<be;zt++){let Le=V[zt],{object:Se,geometry:Ce,group:ke}=Le,sn=Le.material;sn.allowOverride===!0&&Nt!==null&&(sn=Nt),Se.layers.test(Jt.layers)&&sr(Se,gt,Jt,Ce,sn,ke)}}function sr(V,gt,Jt,Nt,zt,be){N!==null&&zt.isNodeMaterial&&N.setObject(V,zt),V.onBeforeRender(q,gt,Jt,Nt,zt,be),V.modelViewMatrix.multiplyMatrices(Jt.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),zt.onBeforeRender(q,gt,Jt,Nt,V,be),zt.transparent===!0&&zt.side===Hi&&zt.forceSinglePass===!1?(zt.side=Ti,zt.needsUpdate=!0,q.renderBufferDirect(Jt,gt,Nt,zt,V,be),zt.side=qr,zt.needsUpdate=!0,q.renderBufferDirect(Jt,gt,Nt,zt,V,be),zt.side=Hi):q.renderBufferDirect(Jt,gt,Nt,zt,V,be),V.onAfterRender(q,gt,Jt,Nt,zt,be)}function Ar(V){let gt=0;for(let Jt of V)Jt.texture!==null&&gt++;return gt}function gs(V,gt,Jt){gt.isScene!==!0&&(gt=re);let Nt=Me.get(V),zt=T.state.lights,be=T.state.shadowsArray,Le=zt.state.version,Se=ie.getParameters(V,zt.state,be,gt,Jt,T.state.lightProbeGridArray),Ce=ie.getProgramCacheKey(Se),ke=Nt.programs;Nt.environment=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?gt.environment:null,Nt.fog=gt.fog;let sn=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap;Nt.envMap=j.get(V.envMap||Nt.environment,sn),Nt.envMapRotation=Nt.environment!==null&&V.envMap===null?gt.environmentRotation:V.envMapRotation,ke===void 0&&(V.addEventListener("dispose",xn),ke=new Map,Nt.programs=ke,Nt.programVariants=new Map);let vn=ke.get(Ce);if(vn!==void 0){if(Nt.currentProgram===vn&&Nt.lightsStateVersion===Le)return Cc(V,Se),vn}else Se.uniforms=ie.getUniforms(V),N!==null&&V.isNodeMaterial&&N.build(V,Jt,Se),V.onBeforeCompile(Se,q),vn=ie.acquireProgram(Se,Ce),ke.set(Ce,vn),Nt.uniforms=Se.uniforms;let Be=Nt.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(Be.clippingPlanes=ee.uniform),Cc(V,Se),Nt.needsLights=rn(V),Nt.lightsStateVersion=Le,Nt.needsLights&&(Be.ambientLightColor.value=zt.state.ambient,Be.lightProbe.value=zt.state.probe,Be.sunLights.value=zt.state.sun,Be.sunLightShadows.value=zt.state.sunShadow,Be.directionalLights.value=zt.state.directional,Be.directionalLightShadows.value=zt.state.directionalShadow,Be.spotLights.value=zt.state.spot,Be.spotLightShadows.value=zt.state.spotShadow,Be.rectAreaLights.value=zt.state.rectArea,Be.ltc_1.value=zt.state.rectAreaLTC1,Be.ltc_2.value=zt.state.rectAreaLTC2,Be.pointLights.value=zt.state.point,Be.pointLightShadows.value=zt.state.pointShadow,Be.hemisphereLights.value=zt.state.hemi,Be.sunShadowMatrix.value=zt.state.sunShadowMatrix,Be.sunShadowCascade.value=zt.state.sunShadowCascade,Be.directionalShadowMatrix.value=zt.state.directionalShadowMatrix,Be.spotLightMatrix.value=zt.state.spotLightMatrix,Be.spotLightMap.value=zt.state.spotLightMap,Be.pointShadowMatrix.value=zt.state.pointShadowMatrix),Nt.numLightProbeGrids=Ar(T.state.lightProbeGridArray),Nt.currentProgram=vn,Nt.uniformsList=null,vn}function nn(V,gt,Jt,Nt,zt){let be=Me.get(V),Le=be.currentProgram.id+","+Nt+","+zt,Se=be.programVariants.get(Le);return Se===void 0?(Se=gs(V,gt,Jt),be.programVariants.set(Le,Se)):(be.currentProgram=Se,be.uniformsList=null,be.outputColorSpace=Nt,be.toneMapping=zt),Se}function wo(V){if(V.uniformsList===null){let gt=V.currentProgram.getUniforms();V.uniformsList=ua.seqWithValue(gt.seq,V.uniforms)}return V.uniformsList}function Cc(V,gt){let Jt=Me.get(V);Jt.outputColorSpace=gt.outputColorSpace,Jt.batching=gt.batching,Jt.batchingColor=gt.batchingColor,Jt.instancing=gt.instancing,Jt.instancingColor=gt.instancingColor,Jt.instancingMorph=gt.instancingMorph,Jt.skinning=gt.skinning,Jt.morphTargets=gt.morphTargets,Jt.morphNormals=gt.morphNormals,Jt.morphColors=gt.morphColors,Jt.morphTargetsCount=gt.morphTargetsCount,Jt.numClippingPlanes=gt.numClippingPlanes,Jt.numIntersection=gt.numClipIntersection,Jt.vertexAlphas=gt.vertexAlphas,Jt.vertexTangents=gt.vertexTangents,Jt.toneMapping=gt.toneMapping}function gi(V,gt,Jt,Nt,zt){gt.isScene!==!0&&(gt=re),Ne.resetTextureUnits();let be=gt.fog,Le=Nt.isMeshStandardMaterial||Nt.isMeshLambertMaterial||Nt.isMeshPhongMaterial?gt.environment:null,Se=k===null?q.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Sn.workingColorSpace,Ce=Nt.isMeshStandardMaterial||Nt.isMeshLambertMaterial&&!Nt.envMap||Nt.isMeshPhongMaterial&&!Nt.envMap,ke=j.get(Nt.envMap||Le,Ce),sn=Nt.vertexColors===!0&&!!Jt.attributes.color&&Jt.attributes.color.itemSize===4,vn=!!Jt.attributes.tangent&&(!!Nt.normalMap||Nt.anisotropy>0),Be=!!Jt.morphAttributes.position,dn=!!Jt.morphAttributes.normal,Vn=!!Jt.morphAttributes.color,Cn=Zs;Nt.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Cn=q.toneMapping);let je=Jt.morphAttributes.position||Jt.morphAttributes.normal||Jt.morphAttributes.color,Mn=je!==void 0?je.length:0,Fe=Me.get(Nt),vi=T.state.lights;if(Dt===!0&&(Ft===!0||V!==z)){let Ln=V===z&&Nt.id===R;ee.setState(Nt,V,Ln)}let Rn=!1,xs=!1;Nt.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==vi.state.version||zt.isBatchedMesh&&Fe.batching===!1||!zt.isBatchedMesh&&Fe.batching===!0||zt.isBatchedMesh&&Fe.batchingColor===!0&&zt._colorsTexture===null||zt.isBatchedMesh&&Fe.batchingColor===!1&&zt._colorsTexture!==null||zt.isInstancedMesh&&Fe.instancing===!1||!zt.isInstancedMesh&&Fe.instancing===!0||zt.isSkinnedMesh&&Fe.skinning===!1||!zt.isSkinnedMesh&&Fe.skinning===!0||zt.isInstancedMesh&&Fe.instancingColor===!0&&zt.instanceColor===null||zt.isInstancedMesh&&Fe.instancingColor===!1&&zt.instanceColor!==null||zt.isInstancedMesh&&Fe.instancingMorph===!0&&zt.morphTexture===null||zt.isInstancedMesh&&Fe.instancingMorph===!1&&zt.morphTexture!==null||Fe.envMap!==ke||Nt.fog===!0&&Fe.fog!==be||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ee.numPlanes||Fe.numIntersection!==ee.numIntersection)||Fe.vertexAlphas!==sn||Fe.vertexTangents!==vn||Fe.morphTargets!==Be||Fe.morphNormals!==dn||Fe.morphColors!==Vn||Fe.morphTargetsCount!==Mn||Fe.numLightProbeGrids!==Ar(T.state.lightProbeGridArray)?Rn=!0:(Fe.outputColorSpace!==Se||Fe.toneMapping!==Cn)&&(xs=!0):(Rn=!0,Fe.__version=Nt.version);let ni=Fe.currentProgram;(Rn===!0||xs===!0)&&(ni=xs===!0?nn(Nt,gt,zt,Se,Cn):gs(Nt,gt,zt),N&&Nt.isNodeMaterial&&N.onUpdateProgram(Nt,ni,Fe));let Us=!1,Ui=!1,Ji=!1,bn=ni.getUniforms(),Nn=Fe.uniforms;if(oe.useProgram(ni.program)&&(Us=!0,Ui=!0,Ji=!0),Nt.id!==R&&(R=Nt.id,Ui=!0),Us||z!==V){oe.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),bn.setValue(Z,"projectionMatrix",V.projectionMatrix),bn.setValue(Z,"viewMatrix",V.matrixWorldInverse);let Hn=bn.map.cameraPosition;Hn!==void 0&&Hn.setValue(Z,yt.setFromMatrixPosition(V.matrixWorld)),de.logarithmicDepthBuffer&&bn.setValue(Z,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(Nt.isMeshPhongMaterial||Nt.isMeshToonMaterial||Nt.isMeshLambertMaterial||Nt.isMeshBasicMaterial||Nt.isMeshStandardMaterial||Nt.isShaderMaterial)&&bn.setValue(Z,"isOrthographic",V.isOrthographicCamera===!0),z!==V&&(z=V,Ui=!0,Ji=!0)}if(Fe.needsLights&&(vi.state.sunShadowMap.length>0&&bn.setValue(Z,"sunShadowMap",vi.state.sunShadowMap,Ne),vi.state.directionalShadowMap.length>0&&bn.setValue(Z,"directionalShadowMap",vi.state.directionalShadowMap,Ne),vi.state.spotShadowMap.length>0&&bn.setValue(Z,"spotShadowMap",vi.state.spotShadowMap,Ne),vi.state.pointShadowMap.length>0&&bn.setValue(Z,"pointShadowMap",vi.state.pointShadowMap,Ne)),zt.isSkinnedMesh){bn.setOptional(Z,zt,"bindMatrix"),bn.setOptional(Z,zt,"bindMatrixInverse");let Ln=zt.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),bn.setValue(Z,"boneTexture",Ln.boneTexture,Ne))}zt.isBatchedMesh&&(bn.setOptional(Z,zt,"batchingTexture"),bn.setValue(Z,"batchingTexture",zt._matricesTexture,Ne),bn.setOptional(Z,zt,"batchingIdTexture"),bn.setValue(Z,"batchingIdTexture",zt._indirectTexture,Ne),bn.setOptional(Z,zt,"batchingColorTexture"),zt._colorsTexture!==null&&bn.setValue(Z,"batchingColorTexture",zt._colorsTexture,Ne));let Mi=Jt.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&se.update(zt,Jt,ni),(Ui||Fe.receiveShadow!==zt.receiveShadow)&&(Fe.receiveShadow=zt.receiveShadow,bn.setValue(Z,"receiveShadow",zt.receiveShadow)),(Nt.isMeshStandardMaterial||Nt.isMeshLambertMaterial||Nt.isMeshPhongMaterial)&&Nt.envMap===null&&gt.environment!==null&&(Nn.envMapIntensity.value=gt.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=T_()),Ui){if(bn.setValue(Z,"toneMappingExposure",q.toneMappingExposure),Fe.needsLights&&Ei(Nn,Ji),be&&Nt.fog===!0&&ye.refreshFogUniforms(Nn,be),ye.refreshMaterialUniforms(Nn,Nt,Lt,At,T.state.transmissionRenderTarget[V.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Ln=L,Hn=0;for(let Ri of T.state.lightProbeGridArray)Ri.texture!==null&&(Ln.textures[Hn]=Ri.texture,Ln.min[Hn]=Ri.boundingBox.min,Ln.max[Hn]=Ri.boundingBox.max,Ln.resolution[Hn]=Ri.resolution,Hn++);for(let Ri in Ln)Ln[Ri].length=Hn;Nn.probesSH.value=Ln.textures,Nn.probesMin.value=Ln.min,Nn.probesMax.value=Ln.max,Nn.probesResolution.value=Ln.resolution}ua.upload(Z,wo(Fe),Nn,Ne)}if(Nt.isShaderMaterial&&Nt.uniformsNeedUpdate===!0&&(ua.upload(Z,wo(Fe),Nn,Ne),Nt.uniformsNeedUpdate=!1),Nt.isSpriteMaterial&&bn.setValue(Z,"center",zt.center),bn.setValue(Z,"modelViewMatrix",zt.modelViewMatrix),bn.setValue(Z,"normalMatrix",zt.normalMatrix),bn.setValue(Z,"modelMatrix",zt.matrixWorld),Nt.uniformsGroups!==void 0){let Ln=Nt.uniformsGroups;for(let Hn=0,Ri=Ln.length;Hn<Ri;Hn++){let Tr=Ln[Hn];He.update(Tr,ni),He.bind(Tr,ni)}}return ni}function Ei(V,gt){V.ambientLightColor.needsUpdate=gt,V.lightProbe.needsUpdate=gt,V.sunLights.needsUpdate=gt,V.sunLightShadows.needsUpdate=gt,V.directionalLights.needsUpdate=gt,V.directionalLightShadows.needsUpdate=gt,V.pointLights.needsUpdate=gt,V.pointLightShadows.needsUpdate=gt,V.spotLights.needsUpdate=gt,V.spotLightShadows.needsUpdate=gt,V.rectAreaLights.needsUpdate=gt,V.hemisphereLights.needsUpdate=gt}function rn(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(V,gt,Jt){let Nt=Me.get(V);Nt.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,Nt.__autoAllocateDepthBuffer===!1&&(Nt.__useRenderToTexture=!1),Me.get(V.texture).__webglTexture=gt,Me.get(V.depthTexture).__webglTexture=Nt.__autoAllocateDepthBuffer?void 0:Jt,Nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,gt){let Jt=Me.get(V);Jt.__webglFramebuffer=gt,Jt.__useDefaultFramebuffer=gt===void 0},this.setRenderTarget=function(V,gt=0,Jt=0){k=V,H=gt,U=Jt;let Nt=null,zt=!1,be=!1;if(V){let Se=Me.get(V);if(Se.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(Z.FRAMEBUFFER,Se.__webglFramebuffer),X.copy(V.viewport),ct.copy(V.scissor),xt=V.scissorTest,oe.viewport(X),oe.scissor(ct),oe.setScissorTest(xt),R=-1;return}else if(Se.__webglFramebuffer===void 0)Ne.setupRenderTarget(V);else if(Se.__hasExternalTextures)Ne.rebindTextures(V,Me.get(V.texture).__webglTexture,Me.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let sn=V.depthTexture;if(Se.__boundDepthTexture!==sn){if(sn!==null&&Me.has(sn)&&(V.width!==sn.image.width||V.height!==sn.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(V)}}let Ce=V.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(be=!0);let ke=Me.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(ke[gt])?Nt=ke[gt][Jt]:Nt=ke[gt],zt=!0):V.samples>0&&Ne.useMultisampledRTT(V)===!1?Nt=Me.get(V).__webglMultisampledFramebuffer:Array.isArray(ke)?Nt=ke[Jt]:Nt=ke,X.copy(V.viewport),ct.copy(V.scissor),xt=V.scissorTest}else X.copy(J).multiplyScalar(Lt).floor(),ct.copy(Y).multiplyScalar(Lt).floor(),xt=rt;if(Jt!==0&&(Nt=G),oe.bindFramebuffer(Z.FRAMEBUFFER,Nt)&&oe.drawBuffers(V,Nt),oe.viewport(X),oe.scissor(ct),oe.setScissorTest(xt),zt){let Se=Me.get(V.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Se.__webglTexture,Jt)}else if(be){let Se=gt;for(let Ce=0;Ce<V.textures.length;Ce++){let ke=Me.get(V.textures[Ce]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ce,ke.__webglTexture,Jt,Se)}}else if(V!==null&&Jt!==0){let Se=Me.get(V.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Se.__webglTexture,Jt)}R=-1};function Ma(V){let gt=Me.get(V);return(gt.__readFormat!==V.format||gt.__readType!==V.type)&&(gt.__readFormat=V.format,gt.__readType=V.type,gt.__formatReadable=de.textureFormatReadable(V.format),gt.__typeReadable=de.textureTypeReadable(V.type)),gt}this.readRenderTargetPixels=function(V,gt,Jt,Nt,zt,be,Le,Se=0){if(!(V&&V.isWebGLRenderTarget)){on("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Me.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){oe.bindFramebuffer(Z.FRAMEBUFFER,Ce);try{let ke=V.textures[Se],sn=ke.format,vn=ke.type;V.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Se);let Be=Ma(ke);if(Be.__formatReadable===!1){on("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){on("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}gt>=0&&gt<=V.width-Nt&&Jt>=0&&Jt<=V.height-zt&&Z.readPixels(gt,Jt,Nt,zt,qt.convert(sn),qt.convert(vn),be)}finally{let ke=k!==null?Me.get(k).__webglFramebuffer:null;oe.bindFramebuffer(Z.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(V,gt,Jt,Nt,zt,be,Le,Se=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Me.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(gt>=0&&gt<=V.width-Nt&&Jt>=0&&Jt<=V.height-zt){oe.bindFramebuffer(Z.FRAMEBUFFER,Ce);let ke=V.textures[Se],sn=ke.format,vn=ke.type;V.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Se);let Be=Ma(ke);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dn=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,dn),Z.bufferData(Z.PIXEL_PACK_BUFFER,be.byteLength,Z.STREAM_READ),Z.readPixels(gt,Jt,Nt,zt,qt.convert(sn),qt.convert(vn),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Vn=k!==null?Me.get(k).__webglFramebuffer:null;oe.bindFramebuffer(Z.FRAMEBUFFER,Vn);let Cn=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Pp(Z,Cn,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,dn),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,be),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(dn),Z.deleteSync(Cn),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,gt=null,Jt=0){let Nt=Math.pow(2,-Jt),zt=Math.floor(V.image.width*Nt),be=Math.floor(V.image.height*Nt),Le=gt!==null?gt.x:0,Se=gt!==null?gt.y:0;Ne.setTexture2D(V,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,Jt,0,0,Le,Se,zt,be),oe.unbindTexture()},this.copyTextureToTexture=function(V,gt,Jt=null,Nt=null,zt=0,be=0){let Le,Se,Ce,ke,sn,vn,Be,dn,Vn,Cn=V.isCompressedTexture?V.mipmaps[be]:V.image;if(Jt!==null)Le=Jt.max.x-Jt.min.x,Se=Jt.max.y-Jt.min.y,Ce=Jt.isBox3?Jt.max.z-Jt.min.z:1,ke=Jt.min.x,sn=Jt.min.y,vn=Jt.isBox3?Jt.min.z:0;else{let bn=Math.pow(2,-zt);Le=Math.floor(Cn.width*bn),Se=Math.floor(Cn.height*bn),V.isDataArrayTexture?Ce=Cn.depth:V.isData3DTexture?Ce=Math.floor(Cn.depth*bn):Ce=1,ke=0,sn=0,vn=0}Nt!==null?(Be=Nt.x,dn=Nt.y,Vn=Nt.z):(Be=0,dn=0,Vn=0);let je=qt.convert(gt.format),Mn=qt.convert(gt.type),Fe;gt.isData3DTexture?(Ne.setTexture3D(gt,0),Fe=Z.TEXTURE_3D):gt.isDataArrayTexture||gt.isCompressedArrayTexture?(Ne.setTexture2DArray(gt,0),Fe=Z.TEXTURE_2D_ARRAY):(Ne.setTexture2D(gt,0),Fe=Z.TEXTURE_2D),oe.activeTexture(Z.TEXTURE0),oe.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,gt.flipY),oe.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,gt.premultiplyAlpha),oe.pixelStorei(Z.UNPACK_ALIGNMENT,gt.unpackAlignment);let vi=oe.getParameter(Z.UNPACK_ROW_LENGTH),Rn=oe.getParameter(Z.UNPACK_IMAGE_HEIGHT),xs=oe.getParameter(Z.UNPACK_SKIP_PIXELS),ni=oe.getParameter(Z.UNPACK_SKIP_ROWS),Us=oe.getParameter(Z.UNPACK_SKIP_IMAGES);oe.pixelStorei(Z.UNPACK_ROW_LENGTH,Cn.width),oe.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Cn.height),oe.pixelStorei(Z.UNPACK_SKIP_PIXELS,ke),oe.pixelStorei(Z.UNPACK_SKIP_ROWS,sn),oe.pixelStorei(Z.UNPACK_SKIP_IMAGES,vn);let Ui=V.isDataArrayTexture||V.isData3DTexture,Ji=gt.isDataArrayTexture||gt.isData3DTexture;if(V.isDepthTexture){let bn=Me.get(V),Nn=Me.get(gt),Mi=Me.get(bn.__renderTarget),Ln=Me.get(Nn.__renderTarget);oe.bindFramebuffer(Z.READ_FRAMEBUFFER,Mi.__webglFramebuffer),oe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ln.__webglFramebuffer);for(let Hn=0;Hn<Ce;Hn++)Ui&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Me.get(V).__webglTexture,zt,vn+Hn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Me.get(gt).__webglTexture,be,Vn+Hn)),Z.blitFramebuffer(ke,sn,ke+Le,sn+Se,Be,dn,Be+Le,dn+Se,Z.DEPTH_BUFFER_BIT,Z.NEAREST);oe.bindFramebuffer(Z.READ_FRAMEBUFFER,null),oe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(zt!==0||V.isRenderTargetTexture||Me.has(V)){let bn=Me.get(V),Nn=Me.get(gt);oe.bindFramebuffer(Z.READ_FRAMEBUFFER,M),oe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,C);for(let Mi=0;Mi<Ce;Mi++)Ui?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,bn.__webglTexture,zt,vn+Mi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,bn.__webglTexture,zt),Ji?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Nn.__webglTexture,be,Vn+Mi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Nn.__webglTexture,be),zt!==0?Z.blitFramebuffer(ke,sn,ke+Le,sn+Se,Be,dn,Be+Le,dn+Se,Z.COLOR_BUFFER_BIT,Z.NEAREST):Ji?Z.copyTexSubImage3D(Fe,be,Be,dn,Vn+Mi,ke,sn,Le,Se):Z.copyTexSubImage2D(Fe,be,Be,dn,ke,sn,Le,Se);oe.bindFramebuffer(Z.READ_FRAMEBUFFER,null),oe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ji?V.isDataTexture||V.isData3DTexture?Z.texSubImage3D(Fe,be,Be,dn,Vn,Le,Se,Ce,je,Mn,Cn.data):gt.isCompressedArrayTexture?Z.compressedTexSubImage3D(Fe,be,Be,dn,Vn,Le,Se,Ce,je,Cn.data):Z.texSubImage3D(Fe,be,Be,dn,Vn,Le,Se,Ce,je,Mn,Cn):V.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,be,Be,dn,Le,Se,je,Mn,Cn.data):V.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,be,Be,dn,Cn.width,Cn.height,je,Cn.data):Z.texSubImage2D(Z.TEXTURE_2D,be,Be,dn,Le,Se,je,Mn,Cn);oe.pixelStorei(Z.UNPACK_ROW_LENGTH,vi),oe.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Rn),oe.pixelStorei(Z.UNPACK_SKIP_PIXELS,xs),oe.pixelStorei(Z.UNPACK_SKIP_ROWS,ni),oe.pixelStorei(Z.UNPACK_SKIP_IMAGES,Us),be===0&&gt.generateMipmaps===!0&&gt.mipmapsAutoUpdate===!0&&Z.generateMipmap(Fe),oe.unbindTexture()},this.initRenderTarget=function(V){Me.get(V).__webglFramebuffer===void 0&&Ne.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?Ne.setTextureCube(V,0):V.isData3DTexture?Ne.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?Ne.setTexture2DArray(V,0):Ne.setTexture2D(V,0),oe.unbindTexture()},this.resetState=function(){H=0,U=0,k=null,oe.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Sn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Sn._getUnpackColorSpace()}};var $e=(i,t=0,e=1)=>i<t?t:i>e?e:i,Bt=(i,t,e)=>i+(t-i)*e,gn=(i,t,e)=>{let n=$e((e-i)/(t-i));return n*n*(3-2*n)},Je=(i,t=0)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Hh=i=>{let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},wr=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return Bt(Bt(Je(e,n),Je(e+1,n),o),Bt(Je(e,n+1),Je(e+1,n+1),o),a)},yo=(i,t)=>wr(i,t)*.6+wr(i*2.3+7,t*2.3+3)*.28+wr(i*5.1,t*5.1+9)*.12,vo=i=>120*Math.sin(i/1150)+42*Math.sin(i/340+1),xa=i=>120/1150*Math.cos(i/1150)+42/340*Math.cos(i/340+1),Mo=(i,t)=>{let e=r=>Math.hypot(1,xa(r)),n=e(i),s=i+t;for(let r=0;r<3;r++){let o=e(s);s+=(t-(s-i)/6*(n+4*e((i+s)/2)+o))/o}return s},g0=new Map,y=i=>{let t=g0.get(i);if(!t){let e=new Ze(i);t=[e.r,e.g,e.b],g0.set(i,t)}return t},nt=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],ei=(i,t,e)=>[Bt(i[0],t[0],e),Bt(i[1],t[1],e),Bt(i[2],t[2],e)],Kt=(i,t,e,n)=>[i.x+i.rx*t-i.rz*n,i.y+e,i.z+i.rz*t+i.rx*n],lt={x:0,y:0,z:0,rx:1,rz:0},Pe=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=n[0]-t[0],h=n[1]-t[1],p=n[2]-t[2],f=a*p-l*h,u=l*c-o*p,d=o*h-a*c,x=Math.hypot(f,u,d)||1;r=[f/x,u/x,d/x]}this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let o=0;o<3;o++)this.n.push(r[0],r[1],r[2]),this.c.push(s[0],s[1],s[2])}quad(t,e,n,s,r,o){this.tri(t,e,n,r,o),this.tri(t,n,s,r,o)}squad(t,e,n,s,r,o,a,l,c){let h=[t,e,n,t,n,s],p=[r,o,a,r,a,l];for(let f=0;f<6;f++)this.p.push(...h[f]),this.n.push(...p[f]),this.c.push(...c)}up(t,e,n,s,r){(e[2]-t[2])*(n[0]-t[0])-(e[0]-t[0])*(n[2]-t[2])<0?this.quad(s,n,e,t,r):this.quad(t,e,n,s,r)}box(t,e,n,s,r,o,a,l,c){let h=(B,L,F)=>Kt(t,B,L,F),p=h(e,s,a),f=h(n,s,a),u=h(n,r,a),d=h(e,r,a),x=h(e,s,o),m=h(n,s,o),g=h(n,r,o),A=h(e,r,o);this.quad(p,f,u,d,l),this.quad(m,x,A,g,l),this.quad(f,m,g,u,l),this.quad(x,p,d,A,l),this.quad(d,u,g,A,c||l)}gable(t,e,n,s,r,o,a,l,c){let h=(A,B,L)=>Kt(t,A,B,L),p=(e+n)/2,f=h(e,s,a),u=h(n,s,a),d=h(p,s+r,a),x=h(e,s,o),m=h(n,s,o),g=h(p,s+r,o);this.quad(u,m,g,d,l),this.quad(x,f,d,g,l),this.tri(f,u,d,c),this.tri(m,x,g,c)}geo(){let t=new Zn;return t.setAttribute("position",new un(this.p,3)),t.setAttribute("normal",new un(this.n,3)),t.setAttribute("color",new un(this.c,3)),t}get empty(){return!this.p.length}},Ps={city:{r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:["#7f8a64","#8a8871","#767f5e","#94907c"],lf:["#4f7d3a","#3f6d35","#5f8a44"],ex:[["temple",.12]]},plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:["#86a24c","#a7ad55","#6f9443","#c2b066","#7c9a48"],lf:["#4d8039","#3d6f33","#6a9447"],ex:[["cow",1.6],["temple",.12]]},deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:["#a39a5c","#b39c62","#8d9350","#a98a58","#94985a"],lf:["#5f8240","#73904a","#4f7338"],ex:[["turbine",.22],["rock",3],["cow",.6]]},hills:{r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:["#4f7d3c","#5d8a43","#467236","#6b8f4a","#58803f"],lf:["#2f6630","#3d7636","#4f8a3e","#2a5a2d"],ex:[["rock",4]]},coast:{r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:["#6f9a4a","#84a655","#5f8c42","#9aa862"],lf:["#3f7d3a","#569145","#357034"]},desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:["#d3b27a","#c9a66c","#dcbd88","#c59f65"],lf:["#8a8a48","#77803f"],ex:[["camel",1.2],["rock",1]]},south:{r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:["#6da045","#86b04e","#5d9040","#9bb45a","#6aa7a6"],lf:["#3f8038","#2f6e31","#579444"],ex:[["gopuram",.14],["cow",.8]]},east:{r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:["#4e7a38","#5a843f","#436d33","#658c46"],lf:["#2d6630","#387234","#4b8540","#25562a"]},kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:["#6e8e5a","#7fa05e","#5f8250","#9ab070","#6c8c50"],lf:["#2f5a3e","#3a6a44","#c8642e","#5e8a3e"],ex:[["rock",4]]},punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:["#e0c244","#e8cc4c","#7faf4a","#8fb855","#b8a060"],lf:["#4f7a3a","#5e8a3e","#6a9447"],ex:[["dome",.14],["cow",1.6,"#2c2b2e"]]},kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:["#4e9a4a","#5fae54","#3e8a44","#6bb05c"],lf:["#2f6e36","#3a7d3c","#5ea04a"],ex:[["church",.1],["temple",.08]]},creek:{r:0,l:1,far:30,lag:1,sea:0,tr:20,palm:.25,hs:.6,tw:1.2,fld:0,g:["#7e9468","#90997a","#6e8a5e","#a3a283"],lf:["#3f6e42","#4d7c48","#356238"],ex:[["mangrove",26],["salt",2.2],["flamingo",2.4],["pylon",.5]]},bhorghat:{r:120,l:-40,far:230,mt:330,tc:.85,sea:0,tr:200,palm:.02,hs:.3,tw:0,fld:0,wf:.6,rk:1,g:["#3f7a3c","#4c8a40","#357038","#5a9448","#468038"],lf:["#2a6230","#357236","#478a3c","#245628"],ex:[["rock",6,"#4a4e4c"],["banana",.8]]},maval:{r:24,l:3,far:130,mt:170,tc:.9,sea:0,lag:.9,tr:46,palm:.05,hs:1.8,tw:0,fld:.95,g:["#6cb848","#86cc5c","#5aa844","#9ad468","#78c070"],lf:["#3e7e38","#4f8f42","#356f30"],ex:[["buffalo",1.6],["banana",.8],["temple",.1],["paddy",3]]},fort:{r:34,l:14,far:90,mt:240,tc:1,sea:0,tr:34,palm:.02,hs:1.2,tw:0,fld:.35,g:["#a29e5c","#8f9850","#b3a468","#7f9048","#97935a"],lf:["#6a7e40","#5f7a3a","#7a8c4a"],ex:[["fort",.42],["rock",6,"#5c584e"],["sheep",.6],["cow",.5]]},cane:{r:3,l:2.5,far:24,sea:0,tr:24,palm:.1,hs:2,tw:0,fld:1,g:["#78ae44","#8cbc52","#689c3a","#9cc65e","#a08a5a"],lf:["#4d8039","#5f9040","#3f7434"],ex:[["cane",11],["mill",.1],["cow",1.2],["banana",1],["bullock",.4]]},vine:{r:14,l:8,far:50,mt:110,tc:.95,sea:0,tr:20,palm:.04,hs:1.5,tw:0,fld:.8,g:["#a4a65c","#8ca04e","#b49a62","#7c9448"],lf:["#5a8238","#4f7a34","#6c9444"],ex:[["vine",13],["onionshed",.5],["rock",1]]},onion:{r:7,l:6,far:34,mt:40,tc:.8,sea:0,tr:14,palm:0,hs:1.5,tw:0,fld:.9,g:["#b48e5a","#c2a06c","#8f9c50","#a5845a","#7c944c"],lf:["#75843f","#68803a","#86904c"],ex:[["turbine",.45],["onionshed",.7],["sheep",1.3],["onionrow",6],["rock",2]]},jambha:{r:16,l:20,far:60,sea:0,tr:58,palm:.38,hs:1.8,tw:0,fld:.2,g:["#b5623a","#a85632","#c0744a","#8c8a48","#9c5230"],lf:["#2f6a36","#3f7c3c","#4f8c42"],ex:[["rock",7,"#7c4028"],["laterite",2.2],["temple",.12]]},cotton:{r:2.5,l:2,far:14,sea:0,tr:20,palm:.03,hs:1.4,tw:0,fld:1,g:["#5e5142","#6c5c4a","#7c8a4a","#54483a","#8a9452"],lf:["#5f8240","#6f8f48","#4f7438"],ex:[["cotton",12],["banana",1.2],["cow",1],["bullock",.6]]},works:{r:3,l:2,far:30,mt:40,tc:.8,sea:0,tr:24,palm:.06,hs:1.5,tw:2.2,fld:0,g:["#8f907a","#9c9a86","#7f8a68","#a5a08e"],lf:["#4f7d3a","#5f8a44","#43703a"],ex:[["factory",2.6],["wtank",.6],["pylon",.5]]},beach:{r:0,l:14,far:50,sea:1,tr:40,palm:.95,hs:1.2,tw:0,fld:0,g:["#e2cf9c","#d8c48c","#a8b066","#e6d6a8"],lf:["#3f8a3a","#569145","#357034"],ex:[["fboat",2.6],["seafort",.1],["trawler",.5]]},estuary:{r:0,l:0,far:40,sea:1,lag:1,est:1,tr:0,palm:.5,hs:0,tw:0,fld:0,g:["#7e9468","#8c9a72"],lf:["#3f6e42"],ex:[["trawler",1.6],["seafort",.04]]},mango:{r:14,l:18,far:70,sea:0,tr:20,palm:.25,hs:1.4,tw:0,fld:.2,g:["#a8663c","#8c9a48","#b4724a","#7e9040"],lf:["#2f6a36","#3a7438","#4a8240"],ex:[["mangorow",6],["laterite",1.4],["crates",1],["rock",2,"#7c4028"]]},tirth:{r:3,l:3,far:30,sea:0,lag:1,tr:26,palm:.1,hs:5,tw:0,fld:.2,g:["#98a060","#a8a46c","#8a9654","#b0a67a"],lf:["#3f7a36","#4f8a3e","#5f8a44"],ex:[["ghats",1.7],["temple",1.4],["deepmala",.9]]},caves:{r:26,l:16,far:70,mt:190,tc:1,sea:0,tr:26,palm:.02,hs:.7,tw:0,fld:.2,g:["#a09a5e","#8e944e","#b0a068","#7e8a48"],lf:["#6a7e40","#5f7a3a","#4f7a3a"],ex:[["cave",.6],["rock",7,"#57534a"],["sheep",.4]]},straw:{r:34,l:26,far:130,mt:170,tc:.7,sea:0,tr:60,pop:.45,palm:0,hs:1.4,tw:0,fld:.5,rk:1,g:["#7ea84a","#8a6a44","#8eb458","#6a9440"],lf:["#3f7438","#4e8444","#356a34"],ex:[["strawrow",7],["poly",1.4],["stall",.9],["rock",1,"#57534a"]]},kaas:{r:10,l:2,vl:1,far:120,mt:240,tc:1,sea:0,tr:4,palm:0,hs:.1,tw:0,fld:0,rk:1,g:["#8e9c56","#a09a5a","#7e9450"],lf:["#5f7a3a","#6a7e40"],ex:[["flowers",12],["rock",9,"#4e4a46"],["cow",.4]]},raja:{r:24,l:14,far:70,mt:150,tc:1,sea:0,tr:24,palm:.05,hs:2.4,tw:0,fld:.45,g:["#a2a45e","#8a9a50","#b0a266","#7c9248"],lf:["#4f7a36","#5f8a44","#456f34"],ex:[["wada",.8],["buruj",1],["deepmala",.5],["fort",.5],["temple",.4]]},rajwada:{r:22,l:4,far:60,mt:60,tc:.4,sea:0,lag:1,tr:9,palm:.2,hs:2,tw:0,fld:0,g:["#d6b684","#c8a872","#dcbe90","#bfa068"],lf:["#8a8e4c","#75803f"],ex:[["lakepalace",.3],["palace",.35],["chhatri",1.4],["camel",1.2],["rock",2,"#a88660"]]},tiger:{r:22,l:14,far:90,sea:0,tr:170,palm:.02,hs:.05,tw:0,fld:0,g:["#8e9246","#a49a50","#7a8a40","#b0a058"],lf:["#3e6a32","#4f7a38","#6a8a40","#35602e"],ex:[["bamboo",5],["chital",1],["tigers",.35],["safari",.5],["rock",3,"#6a6456"]]},chai:{r:78,l:-14,far:170,mt:230,sea:0,tr:26,pop:.35,palm:0,hs:.6,tw:0,fld:0,g:["#5fa848","#4f9a3e","#6cb850","#458e3a"],lf:["#3a7a3a","#4a8a44","#7ea47a"],ex:[["tearow",24],["teafac",.16],["rock",1]]},shola:{r:58,l:22,far:160,mt:190,sea:0,tr:8,palm:0,hs:.1,tw:0,fld:0,g:["#a8b45a","#98ac50","#b8c268","#8ea04a"],lf:["#2c5a34","#36683a"],ex:[["sholawood",5],["toda",.4],["buffalo",.8],["rock",2,"#8a8878"]]},darj:{r:95,l:-60,far:330,mt:620,sn:330,sea:0,tr:80,pine:.65,palm:0,hs:1.2,tw:0,fld:0,g:["#4f8e48","#5c9e4c","#457f42","#64a854"],lf:["#2c5a3c","#386a44","#4f8a4a"],ex:[["tearow",13],["flags",.7],["rock",2]]},deodar:{r:88,l:-30,far:270,mt:420,sn:300,sea:0,tr:190,pine:.93,palm:0,hs:.1,tw:0,fld:0,g:["#5e8a52","#6a9858","#4f7e4a","#86a060"],lf:["#28543a","#326444","#5a8a4a"],ex:[["hutk",1.6],["rock",5,"#8a8c88"]]},garhwal:{r:125,l:4,far:330,mt:520,sn:430,lag:1,sea:0,tr:56,pine:.55,palm:0,hs:.4,tw:0,fld:0,g:["#8a9458","#9aa05a","#7a8a50","#a8985e"],lf:["#4a6e46","#5a7e4a","#7a9450"],ex:[["terrace",4],["hutk",.8],["temple",.25],["rock",8,"#8e887a"]]},aravli:{r:42,l:18,far:80,mt:150,tc:.15,sea:0,tr:15,palm:0,hs:.8,tw:0,fld:.1,g:["#b89a6a","#a8906a","#c4a878","#9c8458"],lf:["#7e8646","#8a8e4c","#6e7a40"],ex:[["rock",13,"#a07c5c"],["fort",.22],["chhatri",.25],["camel",.6],["sheep",.6]]},satpura:{r:52,l:24,far:120,mt:260,tc:1,sea:0,tr:125,palm:.02,hs:.3,tw:0,fld:.1,wf:.12,g:["#8e8440","#a4683c","#7e8a40","#b05e40"],lf:["#5e7a34","#7e8a3a","#4f6e30"],ex:[["rock",12,"#b05e40"],["bamboo",2.6],["chital",.4]]},araku:{r:80,l:-18,far:165,mt:220,sea:0,tr:90,palm:.05,hs:.8,tw:0,fld:.25,wf:.1,g:["#6e9a44","#8a6a3e","#7eaa4c","#a8643e"],lf:["#3e7038","#4e8044","#5e9048"],ex:[["niger",6],["banana",2],["cow",1],["rock",2]]},hampi:{r:12,l:9,far:40,mt:40,sea:0,tr:16,palm:.55,hs:1,tw:0,fld:.7,g:["#a8a052","#7eb04c","#b8925e","#8aa04a"],lf:["#3f7a3a","#5a8a40","#6e8040"],ex:[["boulders",9],["mandapa",.4],["banana",4],["cow",.6],["bullock",.3]]},khasi:{r:26,l:3,vl:1,far:170,mt:230,tc:.95,wf:.6,sea:0,tr:75,pine:.45,palm:0,hs:.6,tw:0,fld:0,g:["#58a04c","#68b054","#4c9444","#7cc062"],lf:["#2f6640","#35703a","#4a8a48"],ex:[["monolith",.8],["rock",5,"#6e746e"]]},cape:{r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:["#c9b48a","#b8a478","#a8966a","#9aa066"],lf:["#3f7a3a","#4f8a44"],ex:[["rock",7]]}},C0={rcity:"city",rplains:"plains",rdeccan:"deccan",rcoast:"coast",rghat:"hills",rdesert:"desert",rsouth:"south",rtemple:"deccan",rnarmada:"plains",rforest:"east",rkerala:"kerala",rkashmir:"kashmir",rcreek:"creek",rbhorghat:"bhorghat",rmaval:"maval",rfort:"fort",rcane:"cane",rvine:"vine",ronion:"onion",rjambha:"jambha",rcotton:"cotton",rworks:"works",rbeach:"beach",restuary:"estuary",rmango:"mango",rtirth:"tirth",rcaves:"caves",rstraw:"straw",rkaas:"kaas",rraja:"raja",rrajwada:"rajwada",rtiger:"tiger"},E_=(i,t)=>({...Ps[i],ex:[],...t}),oi=(i,t,...e)=>{for(let n of e)Ps[n]=E_(i,t)};oi("city",{},"wcity","mumbai");oi("coast",{hs:1.2},"ocean","subsea");Ps.ocean.oc=1;oi("kashmir",{pop:0,g:["#6e9a50","#7ea44e","#8eb45e","#6e9a48"],lf:["#2f5a3a","#3a6a3e","#4f8a3e"],ex:[["rock",3],["church",.06]]},"alpine");oi("kashmir",{pine:.35,pop:.1,tr:40,hs:.4,g:["#6e7a62","#7e8a6a","#8e967a","#a49e88"],ex:[["rock",8]]},"mount","pass");oi("kashmir",{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:["#b8a47a","#c2ae82","#a8986e","#b4a276"],ex:[["rock",8]]},"plateau","leh","lahaul","barren");oi("desert",{r:14,l:14,far:30,g:["#f0f4f8","#e6eef6","#dce8f2","#eef4fa"],tr:0,hs:0,ex:[["rock",1.5,"#c9dbe8"]]},"polar");oi("desert",{r:26,l:22,far:60,g:["#e2b474","#e8be80","#deb070","#d8a866"],tr:2,hs:0,ex:[["camel",1.4]]},"dunes");oi("desert",{ex:[["camel",1.4]]},"jodhpur");oi("desert",{palm:.8,tr:10,tw:1.5,g:["#e0c894","#e6d0a0","#dcc490","#d2b884"]},"gulf");oi("desert",{mt:150,tc:1,tr:5,g:["#c88a5a","#d2966a","#dca676","#bc7e52"],ex:[["rock",5]]},"mesa");oi("desert",{tr:12,g:["#c0663a","#c8703e","#d2804a","#a85834"],ex:[["rock",3]]},"outback");oi("desert",{tr:14,g:["#c8b46a","#d2be72","#c4b066","#dcc880"],lf:["#7f8a42","#6f7f3a"]},"savanna");oi("desert",{g:["#c8946a","#d2a070","#dcac7c","#bc8a5e"],tr:8},"kalahari");oi("south",{palm:.85,fld:.9,g:["#8fb458","#a8c46a","#7ea04a","#c9b07a"]},"nile");oi("south",{palm:.3,g:["#6da045","#7cc453","#6ab0b8","#8fd068"]},"paddy");oi("plains",{palm:0,ex:[["church",.1],["cow",1.6]],g:["#8eb45e","#a8c46a","#d8cc68","#7ea44e"]},"euro");oi("plains",{palm:0,tr:8,g:["#e2c860","#d8bc56","#8eb45e","#c8b05e"],ex:[["cow",1.6]]},"prairie");oi("plains",{palm:0,tr:4,hs:.5,fld:0,g:["#9aa460","#a8b06a","#b8b878","#98a05e"],ex:[["cow",1]]},"steppe");oi("coast",{palm:.15,g:["#a8a46a","#b8b47a","#c8bc86","#9a9a62"],lf:["#5f7a42","#4f6a3a"]},"med");oi("east",{palm:.35,tr:200,g:["#2e6a36","#3e8a3e","#2e7a34","#4e9a44"]},"jungle");oi("east",{pine:.85,palm:0,tr:170,g:["#4e6e50","#5e7e5a","#6e8a64","#4e6e4e"]},"taiga");var Gu={mum:{g:["#8a8a72","#7f8668","#94907c"]},sub:{tw:6},pun:{hs:2},del:{tr:26,g:["#a09470","#8f8c66","#b0a27c"]},jai:{r:7,l:5,mt:120,far:40,tr:9,g:["#c8a47e","#b89670","#d0b088"]},kol:{tr:26,palm:.3,lag:0},blr:{tr:40,lf:["#3f7a3a","#4e9048","#a878c8"],tw:3},che:{palm:.75,tr:28},hyd:{r:8,l:7,tr:20,ex:[["boulders",2.2],["temple",.06]]},baz:{tr:26,hs:4}};for(let i in Gu)Ps["ct"+i]={...Ps.city,tw:0,hs:0,tr:18,cty:1,ct:i,...Gu[i]};Ps.city.cty=1;for(let i of["chai","shola","darj","deodar","garhwal","aravli","satpura","araku","hampi","khasi",...Object.keys(Gu).map(t=>"ct"+t)])C0["r"+i]=i;for(let i in Ps)for(let t of["cty","vl","rk","est","oc","mt","tc","lag","pine","pop","wf"])Ps[i][t]=Ps[i][t]||0;var R_=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900];{let i="lights_fragment_begin",t="vDirectionalShadowCoord[ i ] ) : 1.0;";if(!hn[i].includes(t))throw new Error("v71 shadow join");hn[i]=hn[i].replace(t,t+`
		#if ( UNROLLED_LOOP_INDEX == 0 ) && ( NUM_DIR_LIGHT_SHADOWS > 1 )
		if ( receiveShadow ) { vec2 q71 = abs( vDirectionalShadowCoord[ 0 ].xy / vDirectionalShadowCoord[ 0 ].w - .5 ) * 2.; float w71 = smoothstep( .84, .97, max( q71.x, q71.y ) );
			if ( w71 > 0. ) directLight.color *= mix( 1., getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowIntensity, directionalLightShadows[ 1 ].shadowBias, directionalLightShadows[ 1 ].shadowRadius, vDirectionalShadowCoord[ 1 ] ), w71 ); }
		#endif`)}var kn=120,Jn=8,Ks=23,as=3.5,wc=6.4,pi=null,So=.7,Uu=1.6,yi=.5,Tc=i=>i<.1?Bt(1.4,Uu,i/.1):i<.76?Uu:Uu*Math.pow(Math.max(0,1-Math.pow((i-.76)/.24,2.5)),1/2.1),x0=i=>{let t=i.length,e=[],n=[],s=[];for(let r=0;r<t-1;r++)e.push(i[r+1][0]-i[r][0]),n.push((i[r+1][1]-i[r][1])/e[r]);for(let r=0;r<t;r++)s.push(r===0?n[0]:r===t-1?n[t-2]:n[r-1]*n[r]<=0?0:2*n[r-1]*n[r]/(n[r-1]+n[r]));return r=>{let o=0;for(;o<t-2&&i[o+1][0]<r;)o++;let a=$e((r-i[o][0])/e[o]),l=a*a,c=l*a;return i[o][1]*(2*c-3*l+1)+e[o]*s[o]*(c-2*l+a)+i[o+1][1]*(3*l-2*c)+e[o]*s[o+1]*(c-l)}},js=[[0,1],[.4,.985],[.7,.9],[.88,.74],[.97,.56],[1,.42]],Zr=[[0,1],[.3,.985],[.55,.9],[.75,.76],[.9,.58],[.98,.43],[1,.36]],C_={duck:{L:8.5,top:[[0,1],[.25,.965],[.5,.83],[.7,.65],[.85,.5],[.95,.4],[1,.31]],wid:Zr},arrow:{L:9.5,top:[[0,1],[.25,.95],[.5,.8],[.75,.58],[.93,.4],[1,.3]],wid:Zr},bullet:{L:5,top:[[0,1],[.3,.975],[.6,.87],[.8,.72],[.93,.55],[1,.38]],wid:js},swan:{L:10.2,top:[[0,1],[.18,.96],[.36,.8],[.52,.6],[.68,.46],[.85,.37],[.96,.31],[1,.28]],wid:Zr},beak:{L:9,top:[[0,1],[.12,1.02],[.3,.97],[.48,.82],[.63,.63],[.8,.49],[.93,.4],[1,.3]],wid:Zr},wedge:{L:6.5,top:[[0,1],[.3,.9],[.65,.69],[.85,.53],[.95,.43],[1,.32]],wid:js},needle:{L:10.5,top:[[0,1],[.25,.95],[.5,.81],[.72,.63],[.9,.46],[1,.33]],wid:Zr},shovel:{L:8,top:[[0,1],[.15,.98],[.32,.86],[.48,.66],[.62,.54],[.85,.44],[.96,.36],[1,.29]],wid:Zr},orca:{L:7,top:[[0,1],[.25,1],[.55,.9],[.78,.7],[.92,.5],[1,.34]],wid:js},blunt:{L:4.2,top:[[0,1],[.4,.98],[.7,.86],[.88,.7],[.97,.55],[1,.44]],wid:js},slope:{L:5,top:[[0,1],[.3,.88],[.65,.68],[.9,.52],[1,.38]],wid:js},dome:{L:5.4,top:[[0,1],[.35,.98],[.65,.84],[.85,.64],[.95,.5],[1,.38]],wid:js},box:{L:2.6,top:[[0,1],[.5,.97],[.8,.86],[.94,.7],[1,.52]],wid:[[0,1],[.5,.985],[.8,.93],[.95,.8],[1,.62]]},chin:{L:4.4,top:[[0,1],[.25,.97],[.5,.8],[.72,.56],[.92,.44],[1,.34]],wid:js},aero:{L:6.6,top:[[0,1],[.3,.97],[.6,.82],[.82,.62],[.95,.45],[1,.34]],wid:Zr},prow:{L:5,top:[[0,1],[.3,.93],[.6,.74],[.85,.5],[1,.34]],wid:Zr},visor:{L:3.4,top:[[0,1],[.45,.985],[.72,.88],[.9,.7],[.98,.54],[1,.44]],wid:js},step:{L:5.8,top:[[0,1],[.15,.98],[.34,.82],[.5,.64],[.75,.55],[.92,.46],[1,.36]],wid:js},arc:{L:6,top:[[0,1],[.35,.95],[.65,.77],[.88,.54],[1,.35]],wid:js}};function I_(i,t,e){let n=C_[i];if(Ks=t?25:23,as=e?4.2:3.5,wc=n?n.L:6.4,pi=null,!n)return;let s=x0(n.top),r=x0(n.wid),o=a=>{for(let l=0;l<1;l+=.005)if(s(l)<a)return Math.asin(l)*2/Math.PI;return .8};pi={top:s,wid:r,ls:$e(wc/5.2,1,1.75),w:[Math.max(.1,o(.965)-.02),Math.min(.8,o(wc<4.5?.78:.7))]}}var Li=(i,t)=>{let e=i<=1?i:2-i,n=i<=1?1:-1,s=t*t,r=pi?Math.sin(t*Math.PI/2):0,o=as*(pi?pi.top(r):Math.pow(1-Math.pow(t*.93,2.35),.53)),a=.16*s*s;return[n*Tc(e)*(pi?pi.wid(r):Math.pow(1-Math.pow(t*.94,2.9),.42)),yi+a+e*(o-a)]};function Yh(i){let t=i.g.map(([n,s])=>[n,y(s)]),e=(i.bands||[]).map(([n,s,r])=>[n,n+s,y(r)]);return n=>{for(let a of e)if(n>=a[0]&&n<a[1])return a[2];let s=0;for(;s<t.length-1&&t[s+1][0]<=n;)s++;let r=t[s],o=t[Math.min(s+1,t.length-1)];return ei(r[1],o[1],o[0]>r[0]?$e((n-r[0])/(o[0]-r[0])):0)}}function Fh(i,t){let e=[0,.05,.1,Vu,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(let[n]of i.g)e.push(1-n);for(let[n,s]of i.bands||[])e.push(1-n,1-n-s);if(t){e.push(.2,.5);for(let n=1;n<24;n++)e.push(n/24);for(let n=0;n<34;n++)e.push(.7+n*.0088)}return e.filter(n=>n>=0&&n<=1).sort((n,s)=>n-s).filter((n,s,r)=>!s||n-r[s-1]>.004)}function On(i,t,e,n,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,p=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),d=Math.sin(p),x=Math.cos(p),m=n+f*r,g=s+u*r,A=n+d*r,B=s+x*r;i.squad([t,m,g],[e,m,g],[e,A,B],[t,A,B],[0,f,u],[0,f,u],[0,d,x],[0,d,x],a),l&&(i.tri([e,n,s],[e,A,B],[e,m,g],l),i.tri([t,n,s],[t,m,g],[t,A,B],l))}}function Xn(i,t,e,n,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,p=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),d=Math.sin(p),x=Math.cos(p),m=t+u*r,g=e+f*r,A=t+x*r,B=e+d*r;i.squad([m,n,g],[m,s,g],[A,s,B],[A,n,B],[u,0,f],[u,0,f],[x,0,d],[x,0,d],a),i.tri([t,s,e],[A,s,B],[m,s,g],l)}}function Qs(i,t,e,n,s){let r=(a,l)=>[a,l[1],l[0]],o=0;for(let a=0;a<4;a++){let l=n[a],c=n[(a+1)%4];o+=l[0]*c[1]-c[0]*l[1]}o>0&&(n=[...n].reverse()),i.quad(...n.map(a=>r(e,a)),s),i.quad(...[...n].reverse().map(a=>r(t,a)),s);for(let a=0;a<4;a++){let l=n[a],c=n[(a+1)%4];i.quad(r(t,l),r(t,c),r(e,c),r(e,l),s)}}var tr=.46,Cs=1.3,Vu=.16;function P_(i){let t=new Pe,e=y("#a9b1bb"),n=y("#5d6672"),s=y("#14181d"),r=y("#8b949f");if(On(t,-.8,.8,0,0,.085,8,n,null),i>20)for(let o of[-.42,.3])On(t,o,o+.12,0,0,.3,i,r,y("#777f8a"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];On(t,...a(.765,.8),0,0,tr+.032,i,e),On(t,...a(.8,.93),0,0,tr,i,e,e),On(t,...a(.93,.938),0,0,tr*.83,i,n);for(let l=0;l<6;l++){let c=l/6*6.2832;On(t,...a(.938,.946),Math.sin(c)*.255,Math.cos(c)*.255,.062,i>20?8:5,s)}On(t,...a(.938,.975),0,0,.15,i>20?12:6,r)}return t}function L_(i){let t=new Pe,e=y("#4b5461"),n=y("#7a8491"),s=y("#1b2026"),r=y("#c9962e"),o=i?14:6;for(let a of[1,-1]){let l=(h,p)=>a>0?[h,p]:[-p,-h],c=(h,p,f,u)=>Qs(t,...l(h,p),f,u);c(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],e);for(let h of[1,-1]){let p=f=>f.map(u=>[u[0]*h,u[1]]);c(1.04,1.17,p([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),e),c(1.04,1.17,p([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),e),c(1.06,1.15,p([[.5,.46],[.5,.56],[Cs,.53],[Cs,.4]]),n),On(t,...l(.99,1.17),tr,h*Cs,.145,o,e,n),On(t,...l(1.17,1.2),tr,h*Cs,.085,o,n,s);for(let f=0;f<(i?4:2);f++)Xn(t,a*1.1,h*Cs,.6+f*.05,.63+f*.05,.095,o,f%2?n:r);t.box(lt,...l(.7,1),.86,.98,h*1.74-.05,h*1.74+.05,e),i&&t.box(lt,...l(.8,.9),.08,.5,h*1.86-.025,h*1.86+.025,s)}for(let h=0;h<4;h++)Xn(t,a*1.02,0,.64+h*.09,.715+h*.09,h%2?.24:.27,o,s);On(t,...l(1.17,1.2),.54,-.42,.05,8,n),t.box(lt,...l(1.18,1.25),.6,.66,-.95,.25,r),t.box(lt,...l(1.17,1.23),.58,.68,.25,.75,n)}t.box(lt,-1.04,1.04,.46,.7,-.28,.28,e);for(let a of[1,-1])t.box(lt,-.62,.28,.28,.66,a*.72-.24,a*.72+.24,s),t.box(lt,.3,.66,.4,.66,a*.86-.12,a*.86+.12,n);return t}function _0(i,t,e){let n=new Pe,s=new Pe,r=new Pe,o=new Pe,a=new Pe,l=new Pe,c=new Pe,h=new Pe,p=[],f=[],u=Yh(i),d=-Ks/2,x=Ks/2,m=t?d+wc:d,g=Fh(i,!1),A=.2,B=y("#b9bfc8"),L=y("#12181f"),F=y("#0b1016"),T=y("#59616b"),b=Y=>Y>.93&&!i.rf?ei(u(1-Y),B,.55):u(1-Y),w=g.reduce((Y,rt)=>Math.abs(rt-Vu)<Math.abs(Y-Vu)?rt:Y,9),$=yi+w*as,q=[t?m+2.45:d+4,x-4],O=q.map(Y=>[Y-2.02,Y+2.02]),N=Y=>m-wc*Math.sin(Y*Math.PI/2),G=Y=>[...Y,...Y.slice(0,-1).reverse().map(rt=>2-rt)],M=(Y,rt)=>{let _t=Li($e(Y-.004,0,2),rt),Ht=Li($e(Y+.004,0,2),rt),Dt=Ht[1]-_t[1],Ft=_t[0]-Ht[0],Ot=0,yt=Math.hypot(Dt,Ft)||1;if(Dt/=yt,Ft/=yt,rt>0){let re=Math.min(1,rt+.02),Rt=Math.max(0,rt-.02),bt=Li(Y,re),Z=Li(Y,Rt),fe=N(re)-N(Rt)||-.01;Ot=-(Dt*(bt[0]-Z[0])+Ft*(bt[1]-Z[1]))/fe}let kt=Math.hypot(Dt,Ft,Ot)||1;return[Dt/kt,Ft/kt,Ot/kt]};{let Y=G(g),rt=t?m:d+A,_t=x-A;for(let Ft=0;Ft<Y.length-1;Ft++){let Ot=Li(Y[Ft],0),yt=Li(Y[Ft+1],0),kt=(Y[Ft]+Y[Ft+1])/2,re=kt<=1?kt:2-kt,Rt=M(Y[Ft],0),bt=M(Y[Ft+1],0);for(let[Z,fe]of re<w?[[rt,O[0][0]],[O[0][1],O[1][0]],[O[1][1],_t]]:[[rt,_t]])fe>Z&&n.squad([Ot[0],Ot[1],Z],[yt[0],yt[1],Z],[yt[0],yt[1],fe],[Ot[0],Ot[1],fe],Rt,bt,bt,Rt,b(re))}let Ht=(Ft,Ot,yt,kt,re)=>{let Rt=e?5:3,bt=de=>{let oe=de/Rt*Math.PI/2,We=1-Math.cos(oe),Me=Math.sin(oe);return Z.map(Ne=>{let j=Li(Ne,yt),I=M(Ne,yt),Tt=Math.hypot(I[0],I[1])||1,le=I[0]/Tt,ie=I[1]/Tt;return{p:[j[0]-le*kt*We,Math.max(yi,j[1]-ie*kt*We),Ft+Ot*kt*Me],n:[le*Math.cos(oe),ie*Math.cos(oe),Ot*Me]}})},Z=yt?G(Fh(i,!0)):Y,fe=bt(0);for(let de=1;de<=Rt;de++){let oe=bt(de);for(let We=0;We<Z.length-1;We++){let Me=(Z[We]+Z[We+1])/2,Ne=re(Me<=1?Me:2-Me),j=fe[We],I=fe[We+1],Tt=oe[We+1],le=oe[We];Ot>0?n.squad(j.p,I.p,Tt.p,le.p,j.n,I.n,Tt.n,le.n,Ne):n.squad(le.p,Tt.p,I.p,j.p,le.n,Tt.n,I.n,j.n,Ne)}fe=oe}let ge=Z.length-1;for(let de=0;de<ge/2;de++){let oe=fe[de].p,We=fe[de+1].p,Me=fe[ge-de-1].p,Ne=fe[ge-de].p,j=(Z[de]+Z[de+1])/2,I=re(j);Ot>0?n.quad(Ne,oe,We,Me,I,[0,0,1]):n.quad(oe,Ne,Me,We,I,[0,0,-1])}},Dt=Ft=>nt(b(Ft),.8);if(Ht(x-A,1,0,A,Dt),!t)Ht(d+A,-1,0,A,Dt);else{let Ft=G(Fh(i,e)),Ot=Ft.length-1,yt=Ft.map(kt=>{let re=Li(kt,1);return{p:[re[0],re[1],N(1)],n:M(kt,1)}});for(let kt=0;kt<Ot/2;kt++){let re=yt[kt],Rt=yt[kt+1],bt=yt[Ot-kt-1],Z=yt[Ot-kt];n.squad(re.p,Z.p,bt.p,Rt.p,re.n,Z.n,bt.n,Rt.n,u(1-(Ft[kt]+Ft[kt+1])/2))}}}let C=(Y,rt,_t,Ht,Dt)=>n.quad([-Y,rt,_t],[Y,rt,_t],[Y,rt,Ht],[-Y,rt,Ht],Dt,[0,-1,0]);for(let[Y,rt]of O)C(1.58,$,Y,rt,L),n.quad([-1.56,yi,Y],[1.56,yi,Y],[1.56,$,Y],[-1.56,$,Y],L,[0,0,1]),n.quad([1.56,yi,rt],[-1.56,yi,rt],[-1.56,$,rt],[1.56,$,rt],L,[0,0,-1]);C(1.4,yi,O[0][1],O[1][0],L);let H=(Y,rt)=>Tc($e((Y-yi)/as,0,1))+rt,U=(Y,rt,_t,Ht,Dt)=>{let Ft=0,Ot=0;for(let yt of _t)Ft+=yt[0]/_t.length,Ot+=yt[1]/_t.length;for(let yt=0;yt<_t.length;yt++){let kt=_t[yt],re=_t[(yt+1)%_t.length],Rt=bt=>[rt*H(bt[1],Ht),bt[1],bt[0]];rt>0?Y.tri(Rt([Ft,Ot]),Rt(re),Rt(kt),Dt,[1,0,0]):Y.tri(Rt([Ft,Ot]),Rt(kt),Rt(re),Dt,[-1,0,0])}},k=(Y,rt,_t,Ht,Dt,Ft=e?4:2)=>{let Ot=[];for(let[yt,kt,re]of[[rt-Dt,Ht-Dt,0],[Y+Dt,Ht-Dt,1],[Y+Dt,_t+Dt,2],[rt-Dt,_t+Dt,3]])for(let Rt=0;Rt<=Ft;Rt++){let bt=(re+Rt/Ft)*Math.PI/2;Ot.push([yt+Math.cos(bt)*Dt,kt+Math.sin(bt)*Dt])}return Ot},R=(Y,rt,_t,Ht,Dt,Ft,Ot,yt)=>{let kt=[Dt,...g.filter(re=>re>Dt+.002&&re<Ft-.002),Ft];for(let re=0;re<kt.length-1;re++){let Rt=Li(kt[re],0),bt=Li(kt[re+1],0),Z=rt*(Rt[0]+Ot),fe=rt*(bt[0]+Ot);rt>0?Y.quad([Z,Rt[1],Ht],[Z,Rt[1],_t],[fe,bt[1],_t],[fe,bt[1],Ht],yt):Y.quad([Z,Rt[1],_t],[Z,Rt[1],Ht],[fe,bt[1],Ht],[fe,bt[1],_t],yt)}},z=Y=>yi+Y*as;if(t){let Y=Fh(i,e),rt=G(Y),_t=[];{let Ot=e?44:20;for(let yt=0;yt<=Ot;yt++)_t.push(1-Math.pow(1-yt/Ot,1.25))}for(let Ot=0;Ot<_t.length-1;Ot++){let yt=_t[Ot],kt=_t[Ot+1],re=(yt+kt)/2;for(let Rt=0;Rt<rt.length-1;Rt++){let bt=Li(rt[Rt],yt),Z=Li(rt[Rt+1],yt),fe=Li(rt[Rt+1],kt),ge=Li(rt[Rt],kt),de=(rt[Rt]+rt[Rt+1])/2,oe=de<=1?de:2-de;n.squad([ge[0],ge[1],N(kt)],[fe[0],fe[1],N(kt)],[Z[0],Z[1],N(yt)],[bt[0],bt[1],N(yt)],M(rt[Rt],kt),M(rt[Rt+1],kt),M(rt[Rt+1],yt),M(rt[Rt],yt),ei(b(oe),u(1-oe),gn(.02,.2,yt)))}}let Ht=(Ot,yt,kt,re,Rt,bt)=>Dt(Ot,(Z,fe)=>[Bt(Bt(yt[0][0],yt[1][0],Z),Bt(yt[3][0],yt[2][0],Z),fe),Bt(Bt(yt[0][1],yt[1][1],Z),Bt(yt[3][1],yt[2][1],Z),fe)],kt,re,Rt,bt),Dt=(Ot,yt,kt,re,Rt=6,bt=3)=>{let Z=(fe,ge)=>{let[de,oe]=yt(fe,ge),We=Li(de,oe),Me=M(de,oe);return[[We[0]+Me[0]*kt,We[1]+Me[1]*kt,N(oe)+Me[2]*kt],Me]};for(let fe=0;fe<Rt;fe++)for(let ge=0;ge<bt;ge++){let de=Z(fe/Rt,ge/bt),oe=Z((fe+1)/Rt,ge/bt),We=Z((fe+1)/Rt,(ge+1)/bt),Me=Z(fe/Rt,(ge+1)/bt),Ne=[0,1,2].map(Tt=>oe[0][Tt]-de[0][Tt]),j=[0,1,2].map(Tt=>We[0][Tt]-de[0][Tt]);(Ne[1]*j[2]-Ne[2]*j[1])*de[1][0]+(Ne[2]*j[0]-Ne[0]*j[2])*de[1][1]+(Ne[0]*j[1]-Ne[1]*j[0])*de[1][2]>0?Ot.squad(de[0],oe[0],We[0],Me[0],de[1],oe[1],We[1],Me[1],re):Ot.squad(Me[0],We[0],oe[0],de[0],Me[1],We[1],oe[1],de[1],re)}},Ft=Ot=>(yt,kt)=>{let re=(kt-.5)*2,Rt=Bt(pi?pi.w[0]:.27,pi?pi.w[1]:.78,kt)+re*Ot*.5,bt=Math.pow(Math.max(0,1-Math.pow(Math.abs(re),3.2)),.5)*(.245-.07*Math.abs(re))+Ot;return[1+(yt*2-1)*bt,Rt]};Dt(s,Ft(.012),.012,T,e?28:12,e?48:20),Dt(r,Ft(0),.022,F,e?28:12,e?48:20);for(let Ot of[0,1]){let yt=bt=>Ot?2-bt:bt,kt=bt=>bt.map(Z=>[yt(Z[0]),Z[1]]),re=bt=>kt(pi?bt.map(Z=>[Z[0],1-(1-Z[1])*pi.ls]):bt),Rt=bt=>pi?Bt(pi.w[0],pi.w[1],(bt-.27)/.51):bt;Ht(r,re([[.5,.8],[.46,.985],[.6,.985],[.66,.8]]),.012,F,8,3),Ht(c,re([[.535,.865],[.505,.97],[.57,.97],[.6,.865]]),.03,[1,1,1],5,2),Ht(c,re([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1),Ht(h,re([[.515,.815],[.49,.965],[.5,.965],[.528,.815]]),.03,[1,1,1],6,1),Ht(r,kt([[.5,.07],[.5,.2],[.7,.17],[.7,.07]]),.012,F,4,3),Ht(s,kt([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,T,14,1),Ht(s,kt([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,T,1,8);for(let[bt,Z]of[[[.955,.735],[.86,.56]]])Ht(s,kt([[bt[0],Rt(bt[1])],[Z[0],Rt(Z[1])],[Z[0]+.012,Rt(Z[1])+.008],[bt[0]+.012,Rt(bt[1])+.008]]),.035,y("#2b3138"),6,1)}pi||Ht(s,[[.9,.8],[1.1,.8],[1.1,.806],[.9,.806]],.008,T,6,1);{let Ot=N(1)-.005,yt=.78,kt=1.18;for(let[re,Rt,bt,Z]of[[-.36,.36,yt,yt+.02],[-.36,.36,kt,kt+.02],[-.38,-.36,yt,kt+.02],[.36,.38,yt,kt+.02]])s.box(lt,re,Rt,bt,Z,Ot-.02,Ot+.1,T)}{let Ot=[];for(let re=0;re<=10;re++){let Rt=.42+re*.058,bt=Li(0,Rt);Ot.push([bt[0]*.97,N(Rt)])}let yt=[...Ot,...Ot.map(re=>[-re[0],re[1]]).reverse()],kt=y("#2a3038");yt.splice(11,0,[.4,N(1)-.17],[-.4,N(1)-.17]);for(let re=0;re<yt.length-1;re++){let Rt=yt[re],bt=yt[re+1];s.quad([bt[0],.14,bt[1]+.12],[Rt[0],.14,Rt[1]+.12],[Rt[0],.6,Rt[1]],[bt[0],.6,bt[1]],kt),s.quad([bt[0],.2,bt[1]+.09],[Rt[0],.2,Rt[1]+.09],[Rt[0],.25,Rt[1]+.06],[bt[0],.25,bt[1]+.06],y("#c9962e"))}}f.push([m+4.75,m+10.4])}let X=i.win!=="box",ct=1-i.wy,xt=1-i.wy-i.wh,st=[t?m+1.5:d+1.8,x-1.8],vt=st[0]+1.1,ht=st[1]-1.1,At=[1,.83,.55],Lt=[.98,.9,.72];for(let Y of[1,-1]){let rt=Y>0?a:l;(i.wy2!=null?[[xt,ct],[1-i.wy2-i.wh,1-i.wy2]]:[[xt,ct]]).forEach(([yt,kt],re)=>{let Rt=z(yt),bt=z(kt);X&&(U(s,Y,k(vt-.2,ht+.2,Rt-.1,bt+.1,.16),.008,T),U(r,Y,k(vt-.17,ht+.17,Rt-.07,bt+.07,.14),.014,F));let Z=Math.max(4,Math.round((ht-vt)/1.75)),fe=(ht-vt)/Z;for(let ge=0;ge<Z;ge++){let de=vt+ge*fe+.09,oe=vt+(ge+1)*fe-.09;if(X?ge&&R(s,Y,de-.12,de-.06,yt-.01,kt+.01,.02,y("#262d35")):(U(s,Y,k(de-.07,oe+.07,Rt-.07,bt+.07,.14),.01,T),U(r,Y,k(de,oe,Rt,bt,.1),.016,F)),!re&&ge===(Y>0?0:Z-1)&&X){p.push([Y,de+.04,oe-.04,Rt+.3*(bt-Rt),Rt+.78*(bt-Rt)]);continue}let We=ge%5===3?Lt:At,Me=Bt(Rt,bt,.4),Ne=.022;if(U(o,Y,k(de+.05,oe-.05,Me,bt-.05,.07,2),Ne,We),e&&!re)for(let I of[1,3]){let Tt=Je(ge*7+I,Y*3+(t?9:2));if(Tt>.68)continue;let le=Bt(de+.05,oe-.05,(I+.5)/5),ie=Me+.02,ye=y(ti[(Tt*97|0)%ti.length]);U(s,Y,k(le-.15,le+.15,ie-.05,ie+.13,.05,2),.026,nt(ye,.5)),U(s,Y,k(le-.085,le+.085,ie+.12,ie+.32,.08,3),.026,nt(y(Ni[(Tt*61|0)%Ni.length]),.6))}let j=e?5:1;for(let I=0;I<j;I++){let Tt=Bt(de+.05,oe-.05,I/j),le=Bt(de+.05,oe-.05,(I+1)/j);U(o,Y,[[Tt,Rt+.05],[Tt,Me+.07*(I%2?1:0)],[le,Me+.07*(I%2?1:0)],[le,Rt+.05]].reverse(),Ne,nt(We,I%2?.26:.9))}}});let _t=w+.012,Ht=as>4?.62:.74;for(let yt of st){R(s,Y,yt-.72,yt+.72,_t-.012,Ht+.018,.006,T),R(s,Y,yt-.64,yt+.64,_t,Ht,.012,L),R(o,Y,yt-.6,yt+.6,_t,Ht,.016,[.9,.74,.5]);for(let bt of[-.36,.36])R(s,Y,yt+bt-.02,yt+bt+.02,_t,Ht,.02,y("#e0b13a"));let kt=[_t,...g.filter(bt=>bt>_t+.003&&bt<Ht-.003),Ht];for(let bt=0;bt<kt.length-1;bt++)R(rt,Y,yt-.62,yt+.62,kt[bt],kt[bt+1],.034,nt(u(1-(kt[bt]+kt[bt+1])/2),.95));let re=Ht-.29,Rt=Ht-.05;U(rt,Y,k(yt-.31,yt+.31,z(re),z(Rt),.13),.04,L),U(rt,Y,k(yt-.27,yt+.27,z(re+.01),z(Rt-.01),.1),.046,y("#1d2a38")),U(rt,Y,k(yt+.4,yt+.47,z(.36),z(.5),.03,1),.05,y("#aeb6bf")),U(s,Y,k(yt-.12,yt+.12,z(Ht+.025),z(Ht+.042),.02,1),.03,y("#d98a2b")),R(s,Y,yt-.6,yt+.6,_t-.03,_t-.012,.07,y("#c7ccd2"))}R(s,Y,t?m:d+A,x-A,.806,.811,.008,T);let Dt=O[0][1]+.35,Ft=O[1][0]-.35,Ot=5;for(let yt=0;yt<=Ot;yt++){let kt=Bt(Dt,Ft,yt/Ot);R(s,Y,kt-.012,kt+.012,.02,w+.03,.006,T)}if(R(s,Y,Dt,Ft,w+.028,w+.033,.006,T),e)for(let yt of[0,2,3]){let kt=Bt(Dt,Ft,yt/Ot)+.3,re=Bt(Dt,Ft,(yt+1)/Ot)-.3;R(s,Y,kt,re,.045,w-.012,.008,y("#2a3139"));for(let Rt=0;Rt<5;Rt++)R(s,Y,kt+.06,re-.06,.052+Rt*.018,.058+Rt*.018,.016,y("#79828d"))}for(let[yt,kt]of O)for(let[re,Rt]of[[yt,1],[kt,-1]]){let bt=nt(b(w-.02),.97),Z=.2,fe=$;U(n,Y,Rt>0?[[re,fe],[re,fe-Z],[re+Z*.3,fe-Z*.3],[re+Z,fe]]:[[re,fe],[re-Z,fe],[re-Z*.3,fe-Z*.3],[re,fe-Z]],0,bt)}}let ot=y("#a7aeb8"),Ct=yi+as,J=y("#2c333c");for(let Y of t?[1,7.5]:[-7.5,0,7.5]){let rt=Y-1.6,_t=Y+1.6,Ht=Ct-.3,Dt=Ct+.14,Ft=(Rt,bt,Z)=>[Rt,bt,Z],Ot=1.12,yt=.94,kt=.18,re=nt(ot,1.1);if(n.quad(Ft(-yt,Dt,_t-kt),Ft(yt,Dt,_t-kt),Ft(yt,Dt,rt+kt),Ft(-yt,Dt,rt+kt),re),n.quad(Ft(Ot,Ht,_t),Ft(Ot,Ht,rt),Ft(yt,Dt,rt+kt),Ft(yt,Dt,_t-kt),ot),n.quad(Ft(-Ot,Ht,rt),Ft(-Ot,Ht,_t),Ft(-yt,Dt,_t-kt),Ft(-yt,Dt,rt+kt),ot),n.quad(Ft(-Ot,Ht,_t),Ft(Ot,Ht,_t),Ft(yt,Dt,_t-kt),Ft(-yt,Dt,_t-kt),ot),n.quad(Ft(Ot,Ht,rt),Ft(-Ot,Ht,rt),Ft(-yt,Dt,rt+kt),Ft(yt,Dt,rt+kt),ot),e)for(let Rt of[-.72,.72]){Xn(s,0,Y+Rt,Dt-.02,Dt+.035,.5,18,nt(ot,.8),nt(ot,.8)),Xn(s,0,Y+Rt,Dt,Dt+.04,.43,18,J);for(let bt=0;bt<3;bt++){let Z=bt*1.047,fe=Math.sin(Z)*.43,ge=Math.cos(Z)*.43,de=.022;s.up([-ge-fe*de,Dt+.05,Y+Rt-fe+ge*de],[-ge+fe*de,Dt+.05,Y+Rt-fe-ge*de],[ge+fe*de,Dt+.05,Y+Rt+fe-ge*de],[ge-fe*de,Dt+.05,Y+Rt+fe+ge*de],y("#8d96a1"))}Xn(s,0,Y+Rt,Dt,Dt+.06,.1,10,ot)}}for(let Y of[-1.22,1.22])s.box(lt,Y-.05,Y+.05,z(Tc(.94)>1.2?.955:.93)-.02,z(.965),t?m+.6:d+.6,x-.6,nt(ot,.82));if(t){s.box(lt,-.05,.05,Ct-.05,Ct+.3,m+.5,m+.75,J);for(let Y of[-.16,.16])On(s,Y-.05,Y+.05,Ct+.03,m-.1,.06,8,y("#c7ccd2"))}{let Y=O[0][1]+.4,rt=O[1][0]-.4,_t=(Y+rt)/2;for(let[Ht,Dt,Ft,Ot]of[[Y,_t-1.4,1.22,.2],[_t-1.1,_t+.9,1.1,.28],[_t+1.2,rt,1.22,.18]])s.box(lt,-Ft,Ft,Ot,yi+.04,Ht,Dt,J);if(e)for(let Ht of[1,-1])On(s,Ht>0?.5:-1.16,Ht>0?1.16:-.5,.3,_t+1.05,.12,10,y("#6c7682"))}for(let Y of t?[x-1.1]:[d+1.1,x-1.1])s.box(lt,-.35,.35,.62,.95,Y-.6,Y+.6,J);return{body:n,det:s,gls:r,glow:o,doorR:a,doorL:l,lamp:c,tail:h,led:p,name:f,bg:q,dz:st}}function D_(i){let t=new Pe,e=y("#2b3138"),n=y("#454e59"),s=i?8:4,r=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],o=-So/2-.04,a=So/2+.04,l=(h,p)=>[Tc(h)*p,1+(h*as+yi-1)*p],c=h=>{let p=r.map(f=>l(f,h));return[...p,...p.slice(0,-1).reverse().map(f=>[-f[0],f[1]])]};for(let h=0;h<s;h++){let p=Bt(o,a,h/s),f=Bt(o,a,(h+1)/s),u=c(h%2?.93:.87),d=c(h%2?.87:.93);for(let x=0;x<u.length-1;x++)t.quad([u[x][0],u[x][1],p],[u[x+1][0],u[x+1][1],p],[d[x+1][0],d[x+1][1],f],[d[x][0],d[x][1],f],h%2?e:n)}t.box(lt,-.2,.2,.62,.86,o-.5,a+.5,e),t.box(lt,-.3,.3,.56,.92,-.1,.1,y("#6c7682"));for(let h of[-.85,-.6,.6,.85])for(let p=0;p<4;p++){let f=g=>.95-.28*Math.sin(g*Math.PI),u=p/4,d=(p+1)/4,x=Bt(o,a,u),m=Bt(o,a,d);Qs(t,h-.03,h+.03,[[x,f(u)],[m,f(d)],[m,f(d)-.06],[x,f(u)-.06]],y("#1b2026"))}return t}function Fu(i,t,e){let n=[],s=[],r=[];for(let[a,l,c,h,p]of i){let f=m=>a*(e||Tc((m-yi)/as)+t),[u,d]=a>0?[c,l]:[l,c],x=[[f(h),h,u,0,0],[f(h),h,d,1,0],[f(p),p,d,1,1],[f(p),p,u,0,1]];for(let m of[0,1,2,0,2,3])n.push(x[m][0],x[m][1],x[m][2]),s.push(x[m][3],x[m][4]),r.push(a,0,0)}let o=new Zn;return o.setAttribute("position",new un(n,3)),o.setAttribute("normal",new un(r,3)),o.setAttribute("uv",new un(s,2)),o}function Ou(i="#39424e",t=5.53){let e=new Pe,n=y(i),s=yi+as,r=s+Math.max(.85,(t-s-.2)*.52),o=(a,l,c,h,p,f)=>{let u=[a-f,l,c],d=[a+f,l,c],x=[a+f,h,p],m=[a-f,h,p];e.quad(u,d,x,m,n,[0,1,0]),e.quad(d,u,m,x,n,[0,1,0])};e.box(lt,-.75,.75,s-.05,s+.2,-.9,.9,n);for(let a of[-.45,.45])o(a,s+.2,.7,r,-.8,.05),o(a*.8,r,-.8,t-.03,.15,.035);return e.box(lt,-.9,.9,t-.07,t,.02,.12,n),e.box(lt,-.9,.9,t-.07,t,.3,.4,n),e}var Di=23,qi=.64,Bu=.45,Rs=20.6,Wh=1.62,Xi=1.05,$r=2.95,ps=Di/5.4,Jr=.52*ps,br=.46,jr=1.25;function Ve(i,t,e,n,s){let[r,o,a]=t,l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],c=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],h=(l[1]*c[2]-l[2]*c[1])*e[0]+(l[2]*c[0]-l[0]*c[2])*e[1]+(l[0]*c[1]-l[1]*c[0])*e[2],p=s||[e,e,e,e];h>=0?i.squad(...t,...p,n):i.squad(t[3],t[2],t[1],t[0],p[3],p[2],p[1],p[0],n)}var Gn=(i,t,e,n,s)=>{let r=o=>[t*e,o[1],o[0]];for(let o=1;o<n.length-1;o++){let a=n[0],l=n[o],c=n[o+1];((l[1]-a[1])*(c[0]-a[0])-(l[0]-a[0])*(c[1]-a[1]))*t>0?i.tri(r(a),r(l),r(c),s,[t,0,0]):i.tri(r(a),r(c),r(l),s,[t,0,0])}},ze=(i,t,e,n,s,r,o,a)=>Gn(i,t,e,[[n,r],[s,r],[s,o],[n,o]],a),mi=(i,t,e,n,s,r=2)=>{let o=[];for(let[a,l,c]of[[t-s,n-s,0],[i+s,n-s,1],[i+s,e+s,2],[t-s,e+s,3]])for(let h=0;h<=r;h++){let p=(c+h/r)*Math.PI/2;o.push([a+Math.cos(p)*s,l+Math.sin(p)*s])}return o},I0=(i,t,e,n)=>{let s=(t-i-e*n)/(e+1);return Array.from({length:e},(r,o)=>i+s+o*(n+s))};function ku(i){let t=i.p.length;for(let e=0;e<t;e+=3)i.p.push(-i.p[e],i.p[e+1],-i.p[e+2]),i.n.push(-i.n[e],i.n[e+1],-i.n[e+2]),i.c.push(i.c[e],i.c[e+1],i.c[e+2]);return i}function ya(i,t,e,n,s=1){let r=y("#6A6561"),o=y("#1C1D21"),a=n?12:7,l=(h,p)=>e>0?[t+h*s,t+p*s]:[t-p*s,t-h*s],c=(h,p,f,u,d,x)=>{let[m,g]=l(f,u);for(let A=0;A<a;A++){let B=A/a*6.2832,L=(A+1)/a*6.2832,F=[Math.cos(B),Math.sin(B)],T=[Math.cos(L),Math.sin(L)];Ve(i,[[h+F[0]*d,p+F[1]*d,m],[h+F[0]*d,p+F[1]*d,g],[h+T[0]*d,p+T[1]*d,g],[h+T[0]*d,p+T[1]*d,m]],[F[0],F[1],0],x);let b=e>0?g:m;i.tri(...e>0?[[h,p,b],[h+F[0]*d,p+F[1]*d,b],[h+T[0]*d,p+T[1]*d,b]]:[[h,p,b],[h+T[0]*d,p+T[1]*d,b],[h+F[0]*d,p+F[1]*d,b]],x)}};for(let h of[-.87,.87])c(h,1.08,0,.36,.12,r),c(h,1.08,.36,.5,.085,y("#A8ACB2")),c(h,1.08,.49,.55,.23,o);i.box(lt,-.16,.16,.94,1.16,...l(0,.42),o),i.box(lt,-.06,.06,.72,1,...l(.3,.5),r);for(let h of[-.5,.5])i.box(lt,h-.035,h+.035,.55,1,...l(.08,.16),o)}function N_(i,t,e,n){let s=new Pe,r=new Pe,o=new Pe,a=new Pe,l=new Pe,c=new Pe,h=[],p=i.k==="dd",f=i.k||"g",u=p?.95:Xi,d=p?3.35:$r,x=J=>u+(1-J)*d,m=-Di/2,g=Di/2,A=Wh,B=(J,Y=0)=>Je(J*7+n*31,Y+3),L=J=>y(J),F=L("#B9BCC1"),T=L("#15181d"),b=L("#2c3037"),w=L("#6a7078"),$=L("#0d131a"),q=L("#aab1b9"),O=L(i.rail||"#D8DCE2"),N=i.g?Yh(i):null,G=L(i.door||i.g[Math.min(1,i.g.length-1)][1]),M=J=>J<.15?N?ei(N(.02),F,.7):F:N?N(J):L(f==="icf"?J<.33?i.body:J<.64?i.band:i.body2:f==="lhb"?J<.71?i.body:i.low:f==="vis"&&J>.78&&J<.85?i.teal:i.body),C=i.four?[Jr,Jr+(Di-2*Jr)/3,Di-Jr-(Di-2*Jr)/3,Di-Jr].map(J=>m+J):[m+Jr,g-Jr],H=jr-.06,U=x(p?.24:.2);{let J=new Set([.15,1,(u+d-H)/d,(u+d-U)/d]);if(i.g){for(let[Dt]of i.g)J.add(Dt);for(let[Dt,Ft]of i.bands||[])J.add(Dt),J.add(Dt+Ft)}else for(let Dt of f==="icf"?[.33,.64]:f==="lhb"?[.71]:f==="vis"?[.78,.85]:[])J.add(Dt);let Y=[...J].filter(Dt=>Dt>=.15&&Dt<=1).sort((Dt,Ft)=>Dt-Ft),rt=[m,...C.flatMap(Dt=>[Dt-br,Dt+br]),g];for(let Dt of[1,-1])for(let Ft=0;Ft<Y.length-1;Ft++){let Ot=x(Y[Ft+1]),yt=x(Y[Ft]),kt=(Y[Ft]+Y[Ft+1])/2,re=M(kt);if(!(Y[Ft+1]-Y[Ft]<.001))for(let Rt=0;Rt<rt.length-1;Rt++)Rt%2&&(Ot+yt)/2>H&&(Ot+yt)/2<U||ze(s,Dt,A,rt[Rt],rt[Rt+1],Ot,yt,re)}let _t=t?9:5,Ht=[];for(let Dt=0;Dt<=_t*2;Dt++){let Ft=Dt/(_t*2)*Math.PI,Ot=Math.sin(Ft),yt=Math.cos(Ft);Ht.push([[Math.sign(yt)*Math.pow(Math.abs(yt),.72)*A,x(.15)+Math.pow(Ot,.86)*d*.15],[yt*.9,Ot+.12]])}for(let Dt=0;Dt<Ht.length-1;Dt++){let[Ft,Ot]=Ht[Dt],[yt,kt]=Ht[Dt+1],re=M(.15-Math.sin((Dt+.5)/(_t*2)*Math.PI)*.15);Ve(s,[[Ft[0],Ft[1],m],[Ft[0],Ft[1],g],[yt[0],yt[1],g],[yt[0],yt[1],m]],[(Ot[0]+kt[0])/2,(Ot[1]+kt[1])/2,0],re,[[...Ot,0],[...Ot,0],[...kt,0],[...kt,0]]);for(let[Rt,bt]of[[m,-1],[g,1]])Ve(s,[[Ft[0],Ft[1],Rt],[yt[0],yt[1],Rt],[yt[0],u,Rt],[Ft[0],u,Rt]],[0,0,bt],nt(M(.9),.85))}for(let Dt of[m+.02,g-.02])for(let Ft of[-A,A])r.box(lt,Ft-.03,Ft+.03,u,x(.15),Dt-.05,Dt+.05,nt(M(.3),.8));for(let Dt of[1,-1])r.box(lt,...Dt>0?[A-.02,A+.035]:[-A-.035,-A+.02],x(.15)-.03,x(.15)+.02,m,g,nt(F,.75)),ze(r,Dt,A+.006,m,g,u,u+.05,b);Ve(s,[[-A,u,m],[A,u,m],[A,u,g],[-A,u,g]],[0,-1,0],T)}let k=(J,Y,rt=.004)=>{for(let _t of[1,-1])for(let Ht of[1,-1])Gn(r,_t,A+rt,J.map(([Dt,Ft])=>[Ht*(Di/2-Dt*ps),x(Ft)]),L(Y))};if(f==="lhb"&&(k([[0,.15],[.37,.71],[.37,1],[0,1]],i.low),i.flash))for(let J of[0,.1])for(let Y of[1,-1])Gn(r,Y,A+.005,[[.82+J,.88],[.87+J,.88],[1.02+J,.7],[.97+J,.7]].map(([rt,_t])=>[g-rt*ps,x(_t)]),L(i.body));if(f==="vis"&&(k([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],i.teal),k([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],i.teal),k([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],i.body,.006)),p)for(let J of[1,-1])Gn(r,J,A+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([Y,rt])=>[g-Y*ps,x(rt)]),L(i.mid));if(p){let J=1.66*ps;r.box(lt,-A,A,.42,u,m+J,g-J,L(i.mid))}let R=0,z=[.98,.92,.76],X=[1,.82,.52],ct=(J,Y,rt,_t,Ht)=>{let Dt=R++,Ft=x(_t),Ot=x(rt),yt=J+Y;for(let kt of[1,-1]){let re=Dt*2+(kt>0?1:0);if(Gn(r,kt,A+.008,mi(J-.06,yt+.06,Ft-.06,Ot+.06,Ht?.03:.12),Ht?q:w),Ht&&B(re,9)<.1){for(let bt=0;bt<6;bt++)ze(r,kt,A+.014,J,yt,Bt(Ft,Ot,bt/6)+.012,Bt(Ft,Ot,(bt+1)/6),L(bt%2?"#86a9b5":"#A4CFDD"));continue}Gn(o,kt,A+.014,mi(J,yt,Ft,Ot,Ht?.02:.09),$);let Rt=Ht?X:z;if(B(re,5)<.9&&Gn(a,kt,A+.018,mi(J+.03,yt-.03,Ft+.03,Ot-.03,.04),nt(Rt,.8)),t){let bt=Y>1.2?2:1;for(let Z=0;Z<bt;Z++)if(B(re,Z)<.72){let fe=Bt(J,yt,(Z+.5)/bt)+(B(re,Z+20)-.5)*.2,ge=Ft+.02,de=nt(y(ti[B(re,Z+40)*ti.length|0]),.55);Gn(r,kt,A+.021,mi(fe-.19,fe+.19,ge,ge+.24,.07),de),Gn(r,kt,A+.021,mi(fe-.095,fe+.095,ge+.23,ge+.45,.09,3),nt(y(Ni[B(re,Z+60)*Ni.length|0]),.65))}}if(Ht)for(let bt=1;bt<(t?6:3);bt++){let Z=Bt(Ft,Ot,bt/(t?6:3));ze(r,kt,A+.028,J,yt,Z-.011,Z+.011,L("#c3cad1"))}else ze(o,kt,A+.02,J+.05,J+.05,Ft,Ot,$)}},xt=(J,Y,rt,_t,Ht,Dt,Ft)=>I0(J,Y,rt,_t).forEach(Ot=>ct(Ot,_t,Ht,Dt,Ft)),st=br+.28,vt=C[0]+st,ht=C[C.length-1]-st,At=J=>g-J*ps,Lt=J=>{for(let rt of[1,-1]){let _t=x(.95),Ht=x(.2);ze(r,rt,A+.006,J-1.12-.08,J+1.12+.08,_t-.04,Ht+.08,nt(G,.5)),ze(r,rt,A+.012,J-1.12,J+1.12,_t,Ht,ei(G,[1,1,1],.12));for(let Dt=1;Dt<(t?11:5);Dt++){let Ft=Bt(_t,Ht,Dt/(t?11:5));ze(r,rt,A+.018,J-1.12,J+1.12,Ft-.014,Ft+.014,nt(G,.6))}ze(r,rt,A+.02,J-.02,J+.02,_t,Ht,T);for(let Dt of[-.2,.2])r.box(lt,...rt>0?[A+.01,A+.06]:[-A-.06,-A-.01],1.95,2.3,J+Dt-.025,J+Dt+.025,L("#E4E6EA"));r.box(lt,...rt>0?[A,A+.05]:[-A-.05,-A],Ht+.07,Ht+.12,J-1.12-1,J+1.12+1,w)}};if(i.van){let J=f==="icf"||f==="g",Y=J?1:1.45;i.van===1?(Lt(At(1.95)),xt(vt,At(2.42),J?6:4,Y,.34,.6,J&&f==="icf"),ct(At(1.42),.8,.34,.6,0)):(Lt(At(1.5)),Lt(At(3.9)),xt(At(3.35),At(2.05),2,Y,.34,.6,J))}else if(f==="icf")i.tin?xt(vt,ht,9,1.28,.36,.61,0):C.slice(1).forEach((J,Y)=>xt(C[Y]+st,J-st,i.four?3:11,i.four?1.15:1.02,.36,.61,1));else if(f==="lhb")xt(vt,ht,i.n,i.w*ps,.31,.59,0);else if(f==="vis"){xt(vt+.6,ht-.6,6,2.25,.2,.68,0);let J=vt+.6,Y=ht-.6,rt=6;for(let _t=0;_t<rt;_t++){let Ht=Bt(J,Y,_t/rt)+.12,Dt=Bt(J,Y,(_t+1)/rt)-.12;for(let Ft of[1,-1]){let Ot=(kt,re,Rt)=>[Ft*kt,re,Rt],yt=x(0);Ve(o,[Ot(1.42,yt-.16,Ht),Ot(1.42,yt-.16,Dt),Ot(.18,yt+.035,Dt),Ot(.18,yt+.035,Ht)],[Ft*.3,1,0],L("#2a5a68")),Ve(a,[Ot(1.4,yt-.13,Ht+.05),Ot(1.4,yt-.13,Dt-.05),Ot(.2,yt+.055,Dt-.05),Ot(.2,yt+.055,Ht+.05)],[Ft*.3,1,0],[.6,.5,.34])}}}else p?(xt(vt+.4,ht-.4,7,1.35,.2,.42,0),xt(m+1.75*ps,g-1.75*ps,6,1.3,.7,.93,0)):xt(vt,ht,9,1.3,i.wy||.28,(i.wy||.28)+(i.wh||.26),0);let ot=L("#b9b3a4"),Ct=(J,Y,rt,_t,Ht)=>{let Dt=y(ti[B(_t,71)*ti.length|0]),Ft=y(Ni[B(_t,72)*Ni.length|0]),Ot=jr;J.box(lt,Y-.11,Y+.11,Ot,Ot+.8,rt-.15,rt+.15,L("#2b3240")),J.box(lt,Y-.13,Y+.13,Ot+.78,Ot+1.38,rt-.2,rt+.2,Dt),J.box(lt,Y-.1,Y+.1,Ot+1.42,Ot+1.66,rt-.095,rt+.095,Ft),J.box(lt,Y-.11,Y+.11,Ot+1.6,Ot+1.72,rt-.105,rt+.105,T),J.box(lt,...Ht>0?[Y,Y+.42]:[Y-.42,Y],Ot+1.1,Ot+1.2,rt+.17,rt+.26,Ft)};if(C.forEach((J,Y)=>{for(let rt of[1,-1]){let _t=J-br,Ht=J+br,Dt=rt*.55,Ft=rt*A,Ot=[rt,0,0];Ve(r,[[Dt,H,_t],[Dt,H,Ht],[Dt,U,Ht],[Dt,U,_t]],Ot,ot),Ve(a,[[Dt+rt*.02,H,_t],[Dt+rt*.02,H,Ht],[Dt+rt*.02,U,Ht],[Dt+rt*.02,U,_t]],Ot,[.62,.5,.32]),Ve(r,[[Dt,H,_t],[Ft,H,_t],[Ft,U,_t],[Dt,U,_t]],[0,0,1],nt(ot,.8)),Ve(r,[[Dt,H,Ht],[Ft,H,Ht],[Ft,U,Ht],[Dt,U,Ht]],[0,0,-1],nt(ot,.8)),Ve(r,[[Dt,H,_t],[Ft,H,_t],[Ft,H,Ht],[Dt,H,Ht]],[0,1,0],L("#6b655b")),Ve(r,[[Dt,U,_t],[Ft,U,_t],[Ft,U,Ht],[Dt,U,Ht]],[0,-1,0],nt(ot,.6));for(let yt of[-1,1])Xn(r,rt*(A+.055),J+yt*(br+.09),1.35,2.75,.02,t?6:4,O);for(let[yt,kt]of[[.98,0],[.68,-.06]])r.box(lt,...rt>0?[A-.28+kt,A+.02+kt]:[-A-.02-kt,-A+.28-kt],yt-.03,yt,J-.42,J+.42,L("#9aa0a8"));for(let yt of[-.42,.42])r.box(lt,...rt>0?[A-.1,A-.06]:[-A+.06,-A+.1],.66,u,J+yt-.02,J+yt+.02,b);i.four&&B(Y*3+(rt>0?1:0),77)<.5&&Ct(r,rt*(A-.32),J+.2,Y*3+(rt>0?1:0),rt)}}),!i.four){let J=(Y,rt,_t,Ht)=>{Y.box({x:rt,y:0,z:_t,rx:1,rz:0},-.025,.025,H,U,0,br*2,G);for(let Dt of[1,-1])ze(Y,Dt,Ht*0+Dt*rt+.03,_t+.22,_t+.7,2.3,2.95,w),ze(Y,Dt,Dt*rt+.034,_t+.26,_t+.66,2.34,2.91,$),ze(Y,Dt,Dt*rt+.034,_t+.78,_t+.85,1.95,2.2,L("#d8dce2"))};J(l,0,0,1);for(let Y of C)J(r,A-.06,Y-br,1)}{let J=x(0);if(i.ac||f==="lhb"||f==="g")for(let Y of[-Di*.3,Di*.3]){let rt=Y<0?1:-1;if(r.box(lt,-1,1,J-.1,J+.2,Y-1.7,Y+1.7,L("#a5aab1")),r.box(lt,-.8,.8,J+.2,J+.25,Y-1.5,Y+1.5,L("#8b9098")),t)for(let _t of[-.8,.8])Xn(r,0,Y+_t,J+.25,J+.28,.48,14,b)}else if(f==="icf")for(let Y=0;Y<6;Y++)for(let rt of[-.62,.62]){let _t=Bt(m+2.4,g-2.4,Y/5);r.box(lt,rt-.16,rt+.16,J-.14,J+.06,_t-.22,_t+.22,L("#8f949b"))}if(t&&f!=="vis")for(let Y=1;Y<9;Y++){let rt=Bt(m,g,Y/9);r.box(lt,-.9,.9,J-.06,J+.012,rt-.02,rt+.02,nt(F,.8))}}if(!p){let J=L("#4b4f57");if(r.box(lt,-1.2,1.2,.46,u,-4.2,-2.5,L("#5A5E66")),r.box(lt,-1.25,1.25,.38,u,-1.9,.5,J),t)for(let Y=0;Y<5;Y++)for(let rt of[1,-1])ze(r,rt,1.255,-1.75+Y*.46,-1.45+Y*.46,.46,.95,L("#343840"));r.box(lt,-1.2,1.2,.5,u,1.3,2.7,L("#61656D")),On(r,-1.1,1.1,.72,3.7,.26,10,L("#6B7078"))}for(let J of[-.95,.95])r.box(lt,J-.06,J+.06,.9,u,m+.1,g-.1,b);ya(r,m,-1,t,.58),ya(r,g,1,t,.58);for(let[J,Y]of[[m,-1],[g,1]]){let rt=Y>0?[J,J+.06]:[J-.06,J];r.box(lt,-.62,.62,jr-.1,3.3,...rt,T)}if(e){r.box(lt,-.45,.45,jr,3.2,g+.05,g+.1,nt(M(.9),.8));for(let J of[-1.2,1.2])r.box(lt,J-.14,J+.14,1.6,1.92,g,g+.09,T),c.box(lt,J-.09,J+.09,1.67,1.85,g+.09,g+.11,[1,1,1]);r.box(lt,-1.42,-.82,2.35,2.85,g+.01,g+.05,L("#F2C230"));for(let[J,Y,rt,_t]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])r.box(lt,J,Y,rt,_t,g+.05,g+.06,T);{let J=(Y,rt)=>[Y,rt,g+.06];Ve(r,[J(-1.1,2.78),J(-1.04,2.78),J(-.96,2.42),J(-1,2.42)],[0,0,1],T),Ve(r,[J(-.92,2.78),J(-.86,2.78),J(-.96,2.42),J(-1,2.42)],[0,0,1],T)}}return!i.van&&!p&&f!=="vis"&&h.push([-1.7,1.7]),{body:s,det:r,gls:o,glow:a,name:h,leaf:l.empty?null:l,tail:c,DD:C,bg:[m+1.12*ps,g-1.12*ps],ny:[x(.268),x(.172)],dcol:G}}var P0=16.2,U_=1.28,Oh=5.2,Qe=1.2,Xh=1.02;function zu(i,t,e,n,s){let r=e.map((o,a)=>{let l=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],h=c[0]-l[0],p=c[1]-l[1],f=Math.hypot(h,p)||1;return[h/f,-p/f]});for(let o=0;o<n.length-1;o++){let a=Math.sin(n[o]),l=Math.cos(n[o]),c=Math.sin(n[o+1]),h=Math.cos(n[o+1]),p=(n[o]+n[o+1])/2;for(let f=0;f<e.length-1;f++){let[u,d]=[e[f],e[f+1]],[x,m]=[r[f],r[f+1]],g=[(x[0]+m[0])/2,(x[1]+m[1])/2];Ve(i,[[l*u[1],t+a*u[1],u[0]],[l*d[1],t+a*d[1],d[0]],[h*d[1],t+c*d[1],d[0]],[h*u[1],t+c*u[1],u[0]]],[Math.cos(p)*g[0],Math.sin(p)*g[0],g[1]],s(Math.sin(p),(u[0]+d[0])/2),[[l*x[0],a*x[0],x[1]],[l*m[0],a*m[0],m[1]],[h*m[0],c*m[0],m[1]],[h*x[0],c*x[0],x[1]]])}}}function pa(i,t,e,n,s,r,o,a,l=a,c=.8){let h=[];for(let p=0;p<=o;p++){let f=p/o*Math.PI,u=Math.sin(f),d=Math.cos(f);h.push([Math.sign(d)*Math.pow(Math.abs(d),c)*t,e+Math.pow(u,.9)*n,d*.7,u+.15])}for(let p=0;p<o;p++){let f=h[p],u=h[p+1],d=[f[2],f[3],0],x=[u[2],u[3],0];Ve(i,[[f[0],f[1],s],[f[0],f[1],r],[u[0],u[1],r],[u[0],u[1],s]],[(d[0]+x[0])/2,(d[1]+x[1])/2,0],a,[d,d,x,x]);for(let[m,g]of[[s,-1],[r,1]])Ve(i,[[f[0],f[1],m],[u[0],u[1],m],[u[0],e-.01,m],[f[0],e-.01,m]],[0,0,g],l)}}var Bh=(i,t,e,n,s,r,o,a,l,c)=>{let h=Math.hypot(r-n,o-s)||1,p=-(o-s)/h*a,f=(r-n)/h*a;Qs(i,...t>0?[e,e+l]:[-e-l,-e],[[n+p,s+f],[r+p,o+f],[r-p,o-f],[n-p,s-f]],c)};function F_(i){let t=new Pe,e=y("#54463f"),n=y("#8a7a70"),s=y("#1d1b1a"),r=y("#8d6a3c"),o=i?12:6;for(let a of[1,-1]){let l=(h,p)=>a>0?[h,p]:[-p,-h],c=(h,p,f,u)=>Qs(t,...l(h,p),f,u);c(1.02,1.2,[[-.62,.66],[.62,.66],[.62,.84],[-.62,.84]],e),c(1.02,1.2,[[-.55,.2],[.55,.2],[.55,.34],[-.55,.34]],e);for(let h of[1,-1]){let p=f=>f.map(u=>[u[0]*h,u[1]]);c(1.02,1.2,p([[.6,.66],[.6,.84],[1.3,.72],[1.3,.58]]),e),c(1.02,1.2,p([[.42,.2],[.42,.68],[.6,.68],[.6,.3]]),e),c(1.02,1.18,p([[.5,.2],[.58,.34],[.86,.6],[.94,.5]]),e),On(t,...l(1,1.24),tr,h*Xh,.15,o,e,n),On(t,...l(1.24,1.27),tr,h*Xh,.09,o,n,s)}for(let h of[-.26,0,.26])for(let p=0;p<(i?4:2);p++)Xn(t,a*1.12,h,.35+p*.08,.39+p*.08,.11,o,p%2?n:r)}t.box(lt,-1.1,1.1,.5,.8,-.24,.24,e);for(let a of[1,-1])t.box(lt,-.85,.85,.36,.46,a*.5-.06,a*.5+.06,s);return t.box(lt,-.2,.2,.8,.95,-.2,.2,s),t}function O_(i,t,e){let n=new Pe,s=new Pe,r=new Pe,o=new Pe,a=new Pe,l=[],c=M=>y(M),h=i.t,p=P0/2,f=.85,u=-p+f,d=p-f,x=1.52,m=d-u,g=h==="ds",A=c("#E9B622"),B=c("#33353B"),L=c(g?"#8E3A30":"#33353B"),F=c("#15181d"),T=t?14:8,b=[1,-1],w=M=>b.forEach(M),$=(M,C,H,U=[-1.36,-.5,.5,1.36])=>{for(let k of U)s.box(lt,k-.025,k+.025,Qe,H,M-.025,M+.025,A);for(let k of[Bt(Qe,H,.5),H])s.box(lt,U[0],U[U.length-1],k-.025,k+.025,M-.025,M+.025,A);w(k=>{for(let R of[Bt(Qe,H,.5),H])s.box(lt,k*1.36-.025,k*1.36+.025,R-.025,R+.025,Math.min(M,C),Math.max(M,C),A)})},q=M=>{for(let C of[-1,1])$(C*(p-.12),C*(d+.06),M)};s.box(lt,-.34,.34,.86,Qe,-p+.05,p-.05,B),w(M=>s.box(lt,...M>0?[1.28,1.46]:[-1.46,-1.28],.95,Qe,-p+.08,p-.08,L));for(let M of[-1,1])s.box(lt,-1.46,1.46,.88,Qe,...M>0?[p-.28,p-.02]:[-p+.02,-p+.28],L);s.box(lt,-1.4,1.4,Qe-.05,Qe,-p+.1,p-.1,nt(L,.8));for(let M of[-Oh,Oh])s.box(lt,-1.3,1.3,.92,1.16,M-.22,M+.22,B);ya(s,-p,-1,t,1.15),ya(s,p,1,t,1.15),h!=="boxn"&&h!=="bcfc"&&(zu(s,.72,[[-1.3,.02],[-1.28,.2],[-1.15,.27],[.5,.27],[.63,.2],[.65,.02]],Array.from({length:T+1},(M,C)=>C/T*6.2832),()=>c("#54504E")),s.box(lt,-.9,.9,.6,.95,1.1,1.35,B));{let M=h==="boxn"||h==="bcfc"?u+.5:m*.14,C=h==="boxn"||h==="bcfc"?1.45:.82,H=.3,U=c(g?"#E0A820":"#B5382E");w(k=>{for(let R=0;R<10;R++){let z=R/10*6.2832,X=(R+1)/10*6.2832;Bh(s,k,1.56,M+Math.cos(z)*H,C+Math.sin(z)*H,M+Math.cos(X)*H,C+Math.sin(X)*H,.022,.04,U)}Bh(s,k,1.56,M-H,C,M+H,C,.018,.03,U),Bh(s,k,1.56,M,C-H,M,C+H,.018,.03,U),On(s,...k>0?[1.4,1.6]:[-1.6,-1.4],C,M,.04,6,B)})}let O=(M,C,H=x)=>{w(U=>ze(n,U,H,u,d,Qe,M,C));for(let[U,k]of[[u,-1],[d,1]])Ve(n,[[-H,Qe,U],[H,Qe,U],[H,M,U],[-H,M,U]],[0,0,k],nt(C,.92))},N=(M,C,H,U,k=.06,R=.055)=>w(z=>s.box(lt,...z>0?[x,x+R]:[-x-R,-x],C,H,M-k,M+k,U)),G=(M,C,H=.62)=>{l.push([0,M,M+H*3.1,C,C+H,"a"+i.i])};if(h==="bcn"){let M=c("#A63A32"),C=nt(M,.66),H=3.42,U=-1.3,k=1.3;O(H,M),pa(n,x+.04,H,.56,u-.05,d+.05,t?14:8,c("#A9ACB0"),nt(M,.9),.6);for(let R=1;R<12;R++){let z=u+R*m/12;pa(s,x+.05,H+.012,.565,z-.025,z+.025,t?10:6,c("#85888d"),c("#85888d"),.6)}t&&w(R=>{for(let z=1;z<11;z++)ze(s,R,x+.004,u,d,Qe+z*(H-Qe)/11-.008,Qe+z*(H-Qe)/11+.008,nt(M,.82))});for(let R=0;R<=5;R++)for(let z of[u+R*(U-u)/5,k+R*(d-k)/5])N($e(z,u+.06,d-.06),Qe,H,C);w(R=>{let z=(X,ct)=>R>0?[x+X,x+ct]:[-x-ct,-x-X];s.box(lt,...z(0,.06),Qe+.06,H-.08,U+.1,k-.1,ei(M,[1,1,1],.05)),s.box(lt,...z(.02,.09),H-.1,H-.02,U-.5,k+.5,C),s.box(lt,...z(.02,.09),Qe,Qe+.07,U-.5,k+.5,C);for(let X of[-.012,0])ze(s,R,x+.064,X-.012,X+.014,Qe+.07,H-.1,C);ze(s,R,x+.064,U+.1,k-.1,2.28,2.32,C);for(let X of[-.22,.18])s.box(lt,...z(.06,.1),2,2.75,X-.02,X+.02,c("#D8C6B8")),s.box(lt,...z(.06,.1),2.3,2.36,X-.16,X+.16,c("#D8C6B8"));for(let X of[u+.2,d-1.05])ze(s,R,x+.065,X,X+.85,1.48,1.64,A)});for(let[R,z]of[[u,-1],[d,1]])for(let X of[-.75,0,.75])s.box(lt,X-.05,X+.05,Qe,H,...z>0?[R,R+.05]:[R-.05,R],C);q(2.95),G(u+1.35,2.42)}else if(h==="tank"){let H=Math.asin(.15),U=[];{let ht=t?14:8;for(let At=0;At<=ht;At++)U.push(H+At/ht*(Math.PI-2*H));U.push(Math.PI+H);for(let At=1;At<=ht;At++)U.push(Math.PI+H+At/ht*(Math.PI-2*H));U.push(2*Math.PI+H)}let k=c("#F3F1EC"),R=c("#E5641E"),z=[[0,.002],[.03,.35],[.12,.72],[.28,1],[.5,1.2],[.75,1.3]],X=ht=>u-.05+ht,ct=ht=>d+.05-ht;zu(n,2.72,[...z.map(ht=>[X(ht[0]),ht[1]*1.3/1.3]),...[...z].reverse().map(ht=>[ct(ht[0]),ht[1]*1.3/1.3])],U,(ht,At)=>Math.abs(ht)<.14&&Math.abs(At)<d-.5?R:k);let xt=Array.from({length:(t?24:14)+1},(ht,At)=>At/(t?24:14)*6.2832);for(let ht of[.16,.36,.64,.84]){let At=u+m*ht;zu(s,2.72,[[At-.07,1.3],[At-.065,1.3+.022],[At+.065,1.3+.022],[At+.07,1.3]],xt,()=>c("#B9BCC1"))}for(let ht of[.16,.84]){let At=u+m*ht;w(Lt=>Qs(s,...Lt>0?[.55,1.2]:[-1.2,-.55],[[At-.38,Qe],[At+.38,Qe],[At+.2,1.95],[At-.2,1.95]],c("#4A4D53")))}let st=2.72+1.3,vt=c("#A6AAB0");Xn(s,0,0,st-.1,st+.28,.42,T,c("#C3C6CB"),c("#8E9298")),Xn(s,0,0,st+.2,st+.25,.5,T,c("#8E9298")),s.box(lt,-.5,.5,st-.02,st+.03,-3.6,3.6,c("#8f939a"));for(let ht of[-.5,.5])for(let[At,Lt]of[[-3.6,-.7],[.7,3.6]]){for(let ot of[.24,.45])s.box(lt,ht-.018,ht+.018,st+ot-.018,st+ot+.018,At,Lt,vt);for(let ot of[At,(At+Lt)/2,Lt])s.box(lt,ht-.018,ht+.018,st-.1,st+.45,ot-.018,ot+.018,vt)}w(ht=>{let At=Lt=>ht>0?[1.4000000000000001+Lt,1.44+Lt]:[-1.44-Lt,-1.4000000000000001-Lt];for(let Lt of[-.22,.22])s.box(lt,...At(0),Qe,2.72+.75,Lt-.02,Lt+.02,vt);for(let Lt=0;Lt<9;Lt++)s.box(lt,...At(0),Qe+.15+Lt*.26,Qe+.18+Lt*.26,-.22,.22,vt);for(let Lt of[-.22,.22]){let ot=[[ht*1.42,3.47],[ht*.9359999999999999,3.838],[ht*.5,st+.02]];for(let Ct=0;Ct<2;Ct++){let[J,Y]=[ot[Ct],ot[Ct+1]];Ve(s,[[J[0],J[1],Lt-.02],[J[0],J[1],Lt+.02],[Y[0],Y[1],Lt+.02],[Y[0],Y[1],Lt-.02]],[ht*.5,.8,0],vt)}}}),q(2.35),l.push([0,u+m*.2,u+m*.2+1.75,2.72+.28,2.72+.86,"b"+i.i,1.3-.02]),l.push([0,u+m*.7,u+m*.7+1.1,2.72-.5,2.72+.5,"h"+i.hz,1.3+.045])}else if(h==="ds"){let C=Qe+.02,H=m/2-.04,U=1.22,k=t?24:10;for(let R=0;R<2;R++)for(let z=0;z<2;z++){let X=c(i.cs[R][z]),ct=nt(X,.62),xt=R?u:u+H+.08,st=xt+H,vt=C+z*2.6,ht=vt+2.6-.02,At=.05,Lt=[];for(let ot=0;ot<k;ot++){let Ct=(st-xt-.24)/k,J=xt+.12+ot*Ct;Lt.push([J,U],[J+Ct*.3,U],[J+Ct*.5,U-At],[J+Ct*.8,U-At])}if(Lt.push([st-.12,U]),w(ot=>{for(let Ct=0;Ct<Lt.length-1;Ct++){let J=Lt[Ct],Y=Lt[Ct+1],rt=(J[1]-Y[1])/Math.max(.001,Y[0]-J[0]);Ve(n,[[ot*J[1],vt+.12,J[0]],[ot*Y[1],vt+.12,Y[0]],[ot*Y[1],ht-.1,Y[0]],[ot*J[1],ht-.1,J[0]]],[ot,0,rt],J[1]<U&&Y[1]<U?nt(X,.9):X)}for(let[Ct,J]of[[vt,vt+.13],[ht-.11,ht]])s.box(lt,...ot>0?[U-.08,U+.012]:[-U-.012,-U+.08],Ct,J,xt,st,ct);for(let Ct of[xt,st-.13])s.box(lt,...ot>0?[U-.1,U+.014]:[-U-.014,-U+.1],vt,ht,Ct,Ct+.13,ct);for(let Ct of[xt-.005,st-.165])for(let J of[vt-.005,ht-.1])s.box(lt,...ot>0?[U-.12,U+.022]:[-U-.022,-U+.12],J,J+.11,Ct,Ct+.17,F)}),n.box(lt,-U+.05,U-.05,ht-.05,ht-.015,xt+.02,st-.02,X),t)for(let ot=1;ot<14;ot++){let Ct=Bt(xt,st,ot/14);s.box(lt,-U+.12,U-.12,ht-.02,ht+.006,Ct-.07,Ct+.07,nt(X,.86))}for(let[ot,Ct]of[[xt,-1],[st,1]]){Ve(n,[[-U+.05,vt,ot+Ct*-.03],[U-.05,vt,ot+Ct*-.03],[U-.05,ht,ot+Ct*-.03],[-U+.05,ht,ot+Ct*-.03]],[0,0,Ct],nt(X,.92));for(let J of[[vt,vt+.13],[ht-.11,ht]])s.box(lt,-U,U,...J,...Ct>0?[ot-.04,ot]:[ot,ot+.04],ct);if(Ct>0){s.box(lt,-.02,.02,vt+.13,ht-.1,ot-.03,ot-.01,F);for(let J of[-.85,-.35,.35,.85])s.box(lt,J-.025,J+.025,vt+.1,ht-.08,ot-.02,ot+.035,c("#b9bec6"))}}i.nm[R][z]&&l.push([0,xt+.5,xt+.5+H*.62,vt+1,vt+1.75,"n"+i.nm[R][z]+(i.dk[R][z]?1:0),U+.02])}for(let R=0;R<7;R++){let z=Bt(u+.1,d-.1,R/6);w(X=>s.box(lt,...X>0?[1.2,1.5]:[-1.5,-1.2],Qe-.14,Qe+.06,z-.1,z+.1,A))}for(let R of[-1,1])$(R*(p-.12),R*(d+.1),2.3)}else if(h==="boxn"){let M=c("#4A7296"),C=ei(M,[1,1,1],.12),H=nt(M,.66),U=3.62,k=2.12,R=1.5,z=(i.ore?["#7E4028","#5E2E1C","#9A5638"]:["#24262B","#15161A","#3C4048"]).map(c);w(At=>ze(n,At,R,u,d,k,U,M));for(let[At,Lt]of[[u,-1],[d,1]])Ve(n,[[-R,k,At],[R,k,At],[R,U,At],[-R,U,At]],[0,0,Lt],nt(M,.94));w(At=>{ze(s,At,R+.004,u,d,k-.02,k+.1,H);for(let Lt=0;Lt<6;Lt++){let ot=u+Lt*m/6,Ct=ot+m/6;Bh(s,At,R,...Lt%2?[ot,U-.1,Ct,k+.12]:[ot,k+.12,Ct,U-.1],.085,.055,C)}for(let Lt=0;Lt<=6;Lt++){let ot=$e(u+Lt*m/6,u+.09,d-.09);s.box(lt,...At>0?[R,R+.1]:[-R-.1,-R],k-.05,U,ot-.09,ot+.09,H)}s.box(lt,...At>0?[R-.08,R+.12]:[-R-.12,-R+.08],U-.05,U+.07,u-.08,d+.08,C);for(let Lt of[u+.15,d-.95])ze(s,At,R+.06,Lt,Lt+.8,2.52,2.66,A)});for(let[At,Lt]of[[u,-1],[d,1]]){s.box(lt,-R-.1,R+.1,U-.05,U+.07,At-.08,At+.08,C);for(let ot of[-.9,0,.9])s.box(lt,ot-.06,ot+.06,k,U,...Lt>0?[At,At+.07]:[At-.07,At],H)}let X=.62,ct=.5,xt=.95,st=nt(M,.72),vt=[-3.08,0,3.08],ht=[u+.2,-1.54,1.54,d-.2];vt.forEach((At,Lt)=>{let ot=ht[Lt],Ct=ht[Lt+1];w(J=>Ve(n,[[J*R,k,ot],[J*R,k,Ct],[J*xt,X,At+ct],[J*xt,X,At-ct]],[J,-.3,0],st)),Ve(n,[[-R,k,ot],[R,k,ot],[xt,X,At-ct],[-xt,X,At-ct]],[0,-.3,-1],nt(st,.85)),Ve(n,[[-R,k,Ct],[R,k,Ct],[xt,X,At+ct],[-xt,X,At+ct]],[0,-.3,1],nt(st,.85)),s.box(lt,-xt-.1,xt+.1,X-.2,X+.08,At-ct-.06,At+ct+.06,c("#6A5B52")),w(J=>On(s,...J>0?[xt+.08,xt+.22]:[-xt-.22,-xt-.08],X-.06,At,.13,T,c("#A89A8E")))});for(let[At,Lt]of[[u,-1],[d,1]])for(let ot of[-1.3,1.3])Qs(s,ot-.05,ot+.05,[[At-.04,Qe],[At+.04,Qe],[At+.04,k],[At-.04,k]],H);{let At=t?54:24,Lt=t?10:6,ot=(J,Y)=>{let rt=J/At,_t=Y/Lt*2-1,Ht=Math.min(1,Math.min(rt,1-rt)*14);return U-.1+(.1+.34*Math.abs(Math.sin(rt*Math.PI*3))*(1-_t*_t*.75)+.16*Je(J*31+Y,i.i*7+3)*(1-_t*_t*.4))*Ht},Ct=(J,Y)=>[(Y/Lt*2-1)*(R-.06),ot(J,Y),Bt(u+.06,d-.06,J/At)];for(let J=0;J<At;J++)for(let Y=0;Y<Lt;Y++){let rt=z[Math.floor(Je(J*7+Y,i.i)*3)],_t=Ct(J,Y),Ht=Ct(J,Y+1),Dt=Ct(J+1,Y+1),Ft=Ct(J+1,Y);n.up(_t,Ht,Dt,Ft,rt)}}q(2.35),l.push([0,u+.3,u+2.1,3,3.56,"a"+i.i,R+.012])}else if(h==="acr"){let M=c("#2E5A8A"),C=c("#1E3E66"),H=c("#244A74"),U=3.95;O(U,M),pa(n,x+.02,U,.3,u,d,t?10:6,nt(M,1.1),M,.6);for(let k=0;k<=14;k++)N($e(u+k*m/14,u+.06,d-.06),Qe,U,H,.05);w(k=>{let R=k>0?[x,x+.075]:[-x-.075,-x];s.box(lt,...R,2.5,2.66,u,d,C),s.box(lt,...R,U-.12,U,u,d,C);for(let z=0;z<14;z++)for(let[X,ct]of[[1.72,2.36],[2.95,3.62]]){if(z>0&&z<3&&X>2)continue;let xt=u+z*m/14+.12,st=u+(z+1)*m/14-.12,vt=t?4:2;for(let ht=0;ht<vt;ht++)ze(s,k,x+.006,xt,st,Bt(X,ct,ht/vt),Bt(X,ct,(ht+.55)/vt),F)}}),l.push([0,u+1.35,u+3.1,2.98,3.6,"a"+i.i]);for(let[k,R]of[[u,-1],[d,1]]){s.box(lt,-.02,.02,Qe,U,...R>0?[k,k+.03]:[k-.03,k],F);for(let z of[-.7,.7])s.box(lt,z-.03,z+.03,Qe+.1,U-.1,...R>0?[k,k+.07]:[k-.07,k],c("#9fb3c8"))}q(2.3)}else if(h==="bcfc"){let M=c("#8E9298"),C=c("#74787E"),H=3.3,U=2.05;w(X=>ze(n,X,x,u,d,U,H,M));for(let[X,ct]of[[u,-1],[d,1]])Ve(n,[[-x,U,X],[x,U,X],[x,H,X],[-x,H,X]],[0,0,ct],nt(M,.92));pa(n,x,H,.6,u,d,t?14:8,ei(M,[1,1,1],.12),nt(M,.92),.75);for(let X=0;X<=8;X++)N($e(u+X*m/8,u+.06,d-.06),U,H,C);let k=[-3.3,0,3.3],R=[u+.2,-1.65,1.65,d-.2],z=.66;k.forEach((X,ct)=>{let xt=R[ct],st=R[ct+1],vt=nt(M,.8);w(ht=>Ve(n,[[ht*x,U,xt],[ht*x,U,st],[ht*.8,z,X+.35],[ht*.8,z,X-.35]],[ht,-.3,0],vt)),Ve(n,[[-x,U,xt],[x,U,xt],[.8,z,X-.35],[-.8,z,X-.35]],[0,-.3,-1],nt(vt,.85)),Ve(n,[[-x,U,st],[x,U,st],[.8,z,X+.35],[-.8,z,X+.35]],[0,-.3,1],nt(vt,.85)),On(s,-1.1,1.1,z-.04,X,.14,T,c("#55585F")),Xn(s,0,X,H+.52,H+.72,.34,T,c("#6f737a"),c("#5b5f66"))}),s.box(lt,-.75,-.45,H+.58,H+.62,u+.2,d-.2,c("#5b5f66")),s.box(lt,.45,.75,H+.58,H+.62,u+.2,d-.2,c("#5b5f66"));for(let[X,ct]of[[u,-1],[d,1]])for(let xt of[-1.3,1.3])Qs(s,xt-.05,xt+.05,[[X-.04,Qe],[X+.04,Qe],[X+.04,U],[X-.04,U]],C);q(2.35),l.push([0,u+.3,u+1.9,2.5,3.05,"a"+i.i])}else if(h==="vpu"){let M=c("#8E3A26"),C=c("#6E2A1A"),H=3.5;O(H,M),pa(n,x+.02,H,.48,u-.03,d+.03,t?14:8,c("#8d9096"),nt(M,.9),.65),w(U=>{let k=(R,z)=>U>0?[x+R,x+z]:[-x-z,-x-R];ze(s,U,x+.004,u,d,3.16,3.3,c("#F2C230"));for(let R of[.3,.7]){let z=u+m*R;s.box(lt,...k(0,.05),Qe+.05,3.02,z-1.2,z+1.2,C),s.box(lt,...k(.02,.08),3.02,3.1,z-1.9,z+1.9,nt(C,.8)),ze(s,U,x+.055,z-.015,z+.015,Qe+.08,3,F);for(let X of[-.15,.15])s.box(lt,...k(.05,.09),1.95,2.5,z+X-.02,z+X+.02,c("#D8C6B8"));if(t)for(let X=1;X<8;X++)for(let ct of[-1.15,.05])ze(s,U,x+.054,z+ct,z+ct+1.1,Qe+.05+X*.23,Qe+.066+X*.23,nt(C,.8))}for(let R of[.06,.5,.94]){let z=u+m*R;for(let X=0;X<4;X++)ze(s,U,x+.006,z-.35,z+.35,2.75+X*.09,2.8+X*.09,F)}});for(let[U,k]of[[u,-1],[d,1]])for(let R of[-.75,0,.75])s.box(lt,R-.05,R+.05,Qe,H,...k>0?[U,U+.05]:[U-.05,U],C);q(2.3),l.push([0,-1.45,1.45,2.35,2.85,"k"])}else{let M=c("#A63A32"),C=p-3.05,H=3.5,U=[[-C+.75,-C+2],[C-2,C-.75]];w(k=>ze(n,k,x,-C,C,Qe,H,M));for(let k of[-1,1])Ve(n,[[-x,Qe,k*C],[x,Qe,k*C],[x,H,k*C],[-x,H,k*C]],[0,0,k],nt(M,.92));pa(n,x+.12,H,.42,-p+.05,p-.05,t?14:8,c("#A9ACB1"),c("#8f9297"),.6),Ve(n,[[-x-.1,H,-p+.06],[x+.1,H,-p+.06],[x+.1,H,p-.06],[-x-.1,H,p-.06]],[0,-1,0],c("#d9d5c8")),Xn(s,.5,C-1,H+.3,H+.8,.1,8,c("#3E4046"));for(let k=0;k<=9;k++)N($e(-C+k*2*C/9,-C+.05,C-.05),Qe,H,nt(M,.8),.03,.02);w(k=>{ze(s,k,x+.03,-C,C,1.62,1.74,A);for(let[R,z]of U)Gn(s,k,x+.032,mi(R-.07,z+.07,2.18,3.17,.06),c("#E8E4D8")),Gn(r,k,x+.038,mi(R,z,2.25,3.1,.05),c("#0d131a")),Gn(o,k,x+.044,mi(R+.03,z-.03,2.28,3.07,.05),nt([1,.83,.52],.75));s.box(lt,...k>0?[x+.02,x+.05]:[-x-.05,-x-.02],Qe+.04,3.22,-.6,.6,nt(M,.76)),Gn(r,k,x+.056,mi(-.34,.34,2.45,3.05,.05),c("#0d131a")),Gn(o,k,x+.062,mi(-.31,.31,2.48,3.02,.05),nt([1,.83,.52],.75));for(let R of[-.72,.72])Xn(s,k*(x+.07),R,1.4,2.9,.02,5,A);for(let R of[.5,.82])s.box(lt,...k>0?[1.2,1.58]:[-1.58,-1.2],R-.03,R,-.6,.6,c("#7C7F85"))});for(let k of[-1,1]){s.box(lt,-.42,.42,Qe,3.2,...k>0?[C,C+.03]:[-C-.03,-C],nt(M,.76));{let z=k*(C+.035);Ve(r,[[-.25,2.4,z],[.25,2.4,z],[.25,3,z],[-.25,3,z]],[0,0,k],c("#0d131a")),Ve(o,[[-.23,2.42,z+k*.006],[.23,2.42,z+k*.006],[.23,2.98,z+k*.006],[-.23,2.98,z+k*.006]],[0,0,k],[.8,.66,.42])}let R=k*(p-.14);for(let z of[-1.42,1.42])s.box(lt,z-.035,z+.035,Qe,H+.02,R-.035,R+.035,A);for(let z of[-.95,-.48,0,.48,.95])s.box(lt,z-.02,z+.02,Qe,2.25,R-.02,R+.02,A);for(let z of[1.75,2.25])s.box(lt,-1.42,1.42,z-.025,z+.025,R-.025,R+.025,A);w(z=>{for(let X of[1.75,2.25])s.box(lt,z*1.42-.025,z*1.42+.025,X-.025,X+.025,Math.min(R,k*(C+.9)),Math.max(R,k*(C+.9)),A);for(let X=0;X<3;X++){let ct=Bt(R,k*(C+.9),(X+1)/3);s.box(lt,z*1.42-.02,z*1.42+.02,Qe,2.25,ct-.02,ct+.02,A)}})}{let k=0;os(s,{x:.75,y:Qe,z:p-1.3,rx:1,rz:0},()=>[.3,.35,.4,.6,.5,.9][k++%6])}if(e){let k=p;s.box(lt,-.14,.14,2.36,2.68,k-.12,k-.02,F),a.box(lt,-.1,.1,2.42,2.62,k-.02,k,[1,1,1]);for(let R of[-1.25,1.25])s.box(lt,R-.12,R+.12,1.34,1.6,k-.08,k,F),a.box(lt,R-.08,R+.08,1.39,1.55,k,k+.02,[1,1,1]);s.box(lt,.5,1.1,2.42,2.92,k-.1,k-.06,c("#F2C230"));for(let[R,z,X,ct]of[[.57,.63,2.5,2.84],[.57,.75,2.5,2.56]])s.box(lt,R,z,X,ct,k-.06,k-.05,F);{let R=(z,X)=>[z,X,k-.05];Ve(s,[R(.8,2.84),R(.86,2.84),R(.94,2.5),R(.9,2.5)],[0,0,1],F),Ve(s,[R(.98,2.84),R(1.04,2.84),R(.94,2.5),R(.9,2.5)],[0,0,1],F)}}l.push([0,-C+2.15,-C+3.6,2,2.4,"g"]),l.push([0,C-3.35,C-2.15,2,2.4,"v"])}return{body:n,det:s,gls:r,glow:o,tail:a,bg:[-Oh,Oh],mk:l.map(M=>[M[1],M[2],M[3],M[4],M[5],M[6]||x+.06])}}function B_(i){let t=new Map;for(let r of i){let o="rgba(255,255,255,.9)",a="rgba(30,34,40,.88)";r.t==="tank"?(t.set("b"+r.i,["BTPN",r.no,a]),t.set("h"+r.hz,[r.hz,null,"#15161A","#F28C28"])):r.t==="ds"?r.nm.forEach((l,c)=>l.forEach((h,p)=>{h&&t.set("n"+h+(r.dk[c][p]?1:0),[h,null,r.dk[c][p]?a:o])})):r.t==="vpu"?t.set("k",["KISAN RAIL",null,o]):r.t==="brk"?(t.set("g",["GUARD",null,o]),t.set("v",["BVZI",null,o])):t.set("a"+r.i,[{bcn:"BCNA",boxn:"BOBRN",acr:"BCACBM",bcfc:"BCFC"}[r.t],r.no,r.t==="bcfc"?a:o])}let e=Math.ceil(t.size/4),n=new Map,s=Ls(1024,e*96,r=>{let o=0;r.textBaseline="middle";for(let[a,[l,c,h,p]]of t){let f=o%4*256,u=Math.floor(o/4)*96;n.set(a,[f/1024,1-(u+96)/(e*96),(f+256)/1024,1-u/(e*96)]),o++,p&&(r.fillStyle="#15161A",r.fillRect(f+1,u+1,254,94),r.fillStyle=p,r.fillRect(f+8,u+6,240,84)),r.fillStyle=h,r.textAlign=c?"left":"center";let d=(x,m,g,A)=>{r.font=`${A} ${g}px "IBM Plex Sans",sans-serif`,r.fillText(x,c?f+4:f+128,m,246)};c?(d(l,u+32,54,700),d(c,u+76,32,600)):d(l,u+50,p?74:58,700)}});return s.anisotropy=8,{t:s,at:n}}function k_(i,t){let e=[],n=[],s=[];for(let[o,a,l,c,h,p]of i){let f=t.get(h);if(f)for(let u of[1,-1]){let[d,x]=u>0?[a,o]:[o,a],m=[[l,d,f[0],f[1]],[l,x,f[2],f[1]],[c,x,f[2],f[3]],[c,d,f[0],f[3]]];for(let g of[0,1,2,0,2,3])e.push(u*p,m[g][0],m[g][1]),n.push(u,0,0),s.push(m[g][2],m[g][3])}}if(!e.length)return null;let r=new Zn;return r.setAttribute("position",new un(e,3)),r.setAttribute("normal",new un(n,3)),r.setAttribute("uv",new un(s,2)),r}function z_(i){let t=i.kind==="metro",e=i.S||{},n=i.c||[],s=i.s||"band",[r,o]=n,a=(u,d,x)=>[u,d,u,d,x],l=t?{band:[a(.66,.77,r),a(.79,.825,o)],twin:[a(.62,.68,r),a(.71,.77,o)],skirt:[a(.7,.93,r),a(.64,.675,o)],roof:[a(.15,.17,r),a(.74,.79,o),a(.81,.84,r)],split:[a(.6,.65,o)],wave:[[.56,.66,.76,.86,r],[.68,.715,.88,.915,o]]}[s]:e.ac?[a(.605,.68,e.line),a(.82,.85,e.line)]:[a(.65,.672,e.line)];if(i.kind==="mu"){let u=Yh(e),d=y("#aeb4bb");return{me:!1,L:20.8,n:i.n,d:[.27,.73],DH:.92,st:e.bands.map(([x,m,g])=>a(x,x+m,g)),base:x=>x<.15?ei(d,u(0),x<.1?0:.35):u(x),rows:e.g.map(x=>x[0]).filter(x=>x>.2&&x<1),see:!0,ac:!1,door:e.g[e.g.length-1][1],face:e.cab,cf:y(e.cab),dz:i.diesel,NZ:.75,lean:.32,tp:.1}}let c=(i.b||["#F6F8FA","#DDE2E8","#B9C0C9"]).map(y),h=t?null:[e.top,e.top2,e.low,e.low2].map(y),p=t?y(r):null,f=t?u=>u<.15?s==="roof"||s==="split"?p:ei(c[0],y("#c3c9d1"),.5):s==="split"&&u<.6?p:u<.6?ei(c[0],c[1],u/.6):ei(c[1],c[2],(u-.6)/.4):u=>u<.15?ei(y(e.roof),h[0],u<.1?0:.35):u<.62?ei(h[0],h[1],u/.62):ei(h[2],h[3],(u-.62)/.38);return{me:t,L:t?21.6:20.8,n:i.n,d:t?[.2,.5,.8]:[.27,.73],DH:t?.78:.92,st:l,base:f,see:!!e.see,ac:t||!!e.ac,door:t?"#D3D9E0":e.door,face:t?i.f||"#1C2633":e.low,NZ:t?1.75:.75,lean:t?1:.32,tp:t?.2:.1}}function G_(i,t,e,n,s){let r=new Pe,o=new Pe,a=new Pe,l=new Pe,c=new Pe,h=new Pe,p=new Pe,f=new Pe,u=i.L,d=Wh,x=$r,m=Xi,g=ot=>m+(1-ot)*x,A=-u/2,B=u/2,L=t<0?A+i.NZ:A,F=t>0?B-i.NZ:B,T=i.d.map(ot=>A+u*ot),b=i.DH,w=(ot,Ct=0)=>Je(ot*7+s*31,Ct+3),$=y("#15181d"),q=y("#2c3037"),O=y("#5d646e"),N=y("#0d131a"),G=jr-.06,M=g(i.me?.13:.19),C=ot=>1-(ot-m)/x,H=(ot,Ct)=>Bt(ot[0],ot[2],(Ct-A)/u),U=(ot,Ct)=>Bt(ot[1],ot[3],(Ct-A)/u),k=(ot,Ct,J,Y,rt)=>{for(let _t of i.st)Gn(ot,Ct,J,[[Y,g(U(_t,Y))],[rt,g(U(_t,rt))],[rt,g(H(_t,rt))],[Y,g(H(_t,Y))]],y(_t[4]))},R=[.15,.3,.45,.6,.62,.8,1,...i.rows||[]].sort((ot,Ct)=>ot-Ct);{let ot=[...R,C(G),C(M)].filter(J=>J>=.15).sort((J,Y)=>J-Y),Ct=[L,...T.flatMap(J=>[J-b,J+b]),F];for(let J of[1,-1]){for(let Y=0;Y<ot.length-1;Y++){let rt=g(ot[Y+1]),_t=g(ot[Y]);if(!(_t-rt<.004))for(let Ht=0;Ht<Ct.length-1;Ht++)Ht%2&&(rt+_t)/2>G&&(rt+_t)/2<M||ze(r,J,d,Ct[Ht],Ct[Ht+1],rt,_t,i.base((ot[Y]+ot[Y+1])/2))}for(let Y=0;Y<Ct.length-1;Y+=2)k(o,J,d+.004,Ct[Y],Ct[Y+1]);ze(o,J,d+.006,L,F,m,m+.07,q),o.box(lt,...J>0?[d-.02,d+.035]:[-d-.035,-d+.02],g(.15)-.025,g(.15)+.02,L,F,nt(i.base(.1),.75))}Ve(r,[[-d,m,A],[d,m,A],[d,m,B],[-d,m,B]],[0,-1,0],$)}let z=e?9:5,X=[],ct=t>0?B:A,xt=[...new Set([...i.rows||[],1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...i.st.flatMap(ot=>[H(ot,ct),U(ot,ct)])])].filter(ot=>ot>=.15).sort((ot,Ct)=>Ct-ot);for(let ot of xt)X.push([d,g(ot),1,0,ot]);for(let ot=1;ot<z*2;ot++){let Ct=ot/(z*2)*Math.PI,J=Math.sin(Ct),Y=Math.cos(Ct);X.push([Math.sign(Y)*Math.pow(Math.abs(Y),.72)*d,g(.15)+Math.pow(J,.86)*x*.15,Y*.9,J+.12,.15-J*.15])}for(let ot of[...xt].reverse())X.push([-d,g(ot),-1,0,ot]);for(let ot=0;ot<X.length-1;ot++){let Ct=X[ot],J=X[ot+1],Y=(Ct[4]+J[4])/2;Y<.15&&Ve(r,[[Ct[0],Ct[1],L],[Ct[0],Ct[1],F],[J[0],J[1],F],[J[0],J[1],L]],[Ct[2]+J[2],Ct[3]+J[3],0],i.base(Y),[[Ct[2],Ct[3],0],[Ct[2],Ct[3],0],[J[2],J[3],0],[J[2],J[3],0]]);for(let[rt,_t]of[[A,-1],[B,1]])_t!==t&&Ve(r,[[Ct[0],Ct[1],rt],[J[0],J[1],rt],[J[0],m,rt],[Ct[0],m,rt]],[0,0,_t],nt(i.base(.9),.8))}if(t){let ot=t<0?L:F,Ct=t<0?A:B,J=Rt=>(Rt-m)/x,Y=Rt=>{for(let bt of i.st)if(Rt>=H(bt,Ct)&&Rt<U(bt,Ct))return y(bt[4]);return i.base(Rt)},rt=e?8:4,_t=(Rt,bt)=>{let Z=1-Math.cos(bt*Math.PI/2),fe=Math.sin(bt*Math.PI/2);return[Rt[0]*(1-i.tp*Z),m+(Rt[1]-m)*(1-.035*Z*J(Rt[1])),ot+t*(i.NZ*fe-i.lean*J(Rt[1])*fe*fe)]},Ht=(Rt,bt)=>{let Z=Math.sin(bt*Math.PI/2);return[Rt[2]*(1-Z*.8),Rt[3]*(1-Z*.8)+Z*.15,t*Z]},Dt=y(i.face);for(let Rt=0;Rt<rt;Rt++)for(let bt=0;bt<X.length-1;bt++){let Z=X[bt],fe=X[bt+1],ge=Rt/rt,de=(Rt+1)/rt,oe=(Z[4]+fe[4])/2,We=i.me&&oe>.06&&oe<.56&&ge>=.24||i.cf&&oe>.13&&ge>=.24?Dt:Y(oe);Ve(r,[_t(Z,ge),_t(Z,de),_t(fe,de),_t(fe,ge)],[Z[2]+fe[2],Z[3]+fe[3],t*(ge+de)*.6],We,[Ht(Z,ge),Ht(Z,de),Ht(fe,de),Ht(fe,ge)])}let Ft=X.length-1,Ot=[0,.12,t];for(let Rt=0;Rt<Ft/2-.5;Rt++){let bt=X[Rt],Z=X[Rt+1],fe=X[Ft-Rt-1],ge=X[Ft-Rt],de=(bt[4]+Z[4])/2;Ve(r,[_t(bt,1),_t(Z,1),_t(fe,1),_t(ge,1)],Ot,i.me?de<.56?Dt:Y(de):i.cf&&de>.13?Dt:Y(de))}let yt=(Rt,bt,Z=.012)=>{let fe=_t([Rt/(1-i.tp),g(bt)],1);return[fe[0],fe[1],fe[2]+t*Z]},kt=(Rt,bt,Z,fe,ge,de,oe)=>{for(let We of bt<0&&Z>0?[0]:[1,-1]){let Me=We||1;Ve(Rt,[yt(Me*bt,ge,de),yt(Me*Z,ge,de),yt(Me*Z,fe,de),yt(Me*bt,fe,de)],Ot,oe)}},re=(Rt,bt,Z,fe,ge,de)=>{for(let oe of[1,-1]){let We=[],Me=e?14:8;for(let j=0;j<Me;j++){let I=j/Me*6.2832;We.push(yt(oe*bt+Math.cos(I)*fe,Z+Math.sin(I)*fe/x,ge))}let Ne=yt(oe*bt,Z,ge);for(let j=0;j<Me;j++){let I=We[j],Tt=We[(j+1)%Me];Ve(Rt,[Ne,I,Tt,Tt],Ot,de)}}};if(i.me)kt(a,-1.16,1.16,.2,.53,.014,N),kt(o,-.012,.012,.2,.53,.02,O),kt(o,-1.1,1.1,.905,.915,.012,O),kt(a,.62,1.2,.6,.68,.014,N),kt(p,.7,1.12,.615,.64,.03,[1,1,1]),kt(f,.7,1.12,.652,.668,.03,[1,1,1]),o.box(lt,-.28,.28,.62,.98,...t<0?[A-.28,A+.4]:[B-.4,B+.28],q),kt(o,.2,.215,.3,.52,.03,q);else{kt(o,.04,1.34,.225,.545,.01,O),kt(a,.08,1.3,.24,.53,.018,N),kt(o,.5,.52,.36,.53,.03,q),kt(o,-.02,.02,.2,.93,.014,nt(i.base(.8),.6)),re(o,1.02,.735,.2,.014,q),re(p,1.02,.735,.15,.03,[1,1,1]),re(f,1.02,.86,.085,.03,[1,1,1]),re(o,.55,.8,.1,.02,y("#2a2d34")),kt(o,.25,.42,.78,.83,.016,$);let Rt=t<0?A:B;ya(o,Rt,t,e,.7);for(let bt of[1,-1])o.box(lt,bt*1.1-.5,bt*1.1+.5,.35,.95,...t<0?[Rt-.02,Rt+.1]:[Rt-.1,Rt+.02],q);for(let bt of[1,-1]){let Z=t<0?L+.12:F-1.3,fe=Z+1.18;ze(o,bt,d+.006,Z-.05,fe+.05,g(.55),g(.215),O),ze(a,bt,d+.012,Z,fe,g(.535),g(.23),N),ze(o,bt,d+.02,Z+.57,Z+.62,g(.535),g(.23),O)}}i.led={e:t,P:[yt(-t*.74,.205,.03),yt(t*.74,.205,.03),yt(t*.74,.145,.03),yt(-t*.74,.145,.03)]},i.me&&(i.led.P=[yt(-t*.7,.185,.03),yt(t*.7,.185,.03),yt(t*.7,.12,.03),yt(-t*.7,.12,.03)]),kt(o,-.8,.8,i.me?.112:.137,i.me?.192:.213,.016,$)}let st=t?i.led.P:null,vt=0,ht=(ot,Ct,J,Y,rt)=>{let _t=vt++,Ht=g(Y),Dt=g(J);for(let Ft of[1,-1]){let Ot=_t*2+(Ft>0?1:0);if(Gn(o,Ft,d+.008,mi(ot-.06,Ct+.06,Ht-.06,Dt+.06,rt===2?.03:.13),O),Gn(a,Ft,d+.014,mi(ot,Ct,Ht,Dt,rt===2?.02:.1),N),w(Ot,5)<.94&&Gn(l,Ft,d+.018,mi(ot+.03,Ct-.03,Ht+.03,Dt-.03,.05),nt(i.ac?[.95,.95,.86]:[1,.86,.58],.8)),e){let kt=Math.max(1,Math.round((Ct-ot)/.62));for(let re=0;re<kt;re++)if(w(Ot,re)<.8){let Rt=Bt(ot,Ct,(re+.5)/kt)+(w(Ot,re+20)-.5)*.16,bt=w(Ot,re+30)<(i.me?.55:.35)?.2:0,Z=Ht+.02;Gn(o,Ft,d+.021,mi(Rt-.17,Rt+.17,Z,Z+.24+bt,.07),nt(y(ti[w(Ot,re+40)*ti.length|0]),.55)),Gn(o,Ft,d+.021,mi(Rt-.09,Rt+.09,Z+.23+bt,Z+.44+bt,.085,3),nt(y(Ni[w(Ot,re+60)*Ni.length|0]),.65))}}let yt=y("#cfd5db");if(rt===2)for(let kt of[.34,.67])ze(o,Ft,d+.028,ot,Ct,Bt(Ht,Dt,kt)-.018,Bt(Ht,Dt,kt)+.018,yt);if(rt){let kt=(ot+Ct)/2;ze(o,Ft,d+.028,kt-.02,kt+.02,Ht,Dt,yt)}}};{let ot=[A+(t<0?i.me?3:99:.12),...T.flatMap(Ct=>[Ct-b-.12,Ct+b+.12]),B-(t>0?i.me?3:99:.12)];for(let Ct=0;Ct<ot.length;Ct+=2){let J=ot[Ct],Y=ot[Ct+1];if(i.me)Y-J>.9&&ht(J+.2,Y-.2,.18,.56,0);else if(Y>J){let rt=Ct===0||Ct===ot.length-2?2:3,_t=1.6;for(let Ht of I0(J,Y,rt,_t))ht(Ht,Ht+_t,.245,.525,i.ac?1:2)}}}let At=y(i.me?"#d8dbde":"#c9c4b4"),Lt=(ot,Ct,J,Y)=>{let rt=jr;o.box(lt,ot-.11,ot+.11,rt,rt+.8,Ct-.15,Ct+.15,y("#2b3240")),o.box(lt,ot-.13,ot+.13,rt+.78,rt+1.38,Ct-.2,Ct+.2,y(ti[w(J,71)*ti.length|0])),o.box(lt,ot-.1,ot+.1,rt+1.42,rt+1.66,Ct-.095,Ct+.095,y(Ni[w(J,72)*Ni.length|0])),o.box(lt,ot-.11,ot+.11,rt+1.6,rt+1.72,Ct-.105,Ct+.105,$)};if(T.forEach((ot,Ct)=>{for(let J of[1,-1]){let Y=ot-b,rt=ot+b,_t=J*.5,Ht=J*d,Dt=[J,0,0];if(Ve(o,[[_t,G,Y],[_t,G,rt],[_t,M,rt],[_t,M,Y]],Dt,At),Ve(l,[[_t+J*.02,G,Y],[_t+J*.02,G,rt],[_t+J*.02,M,rt],[_t+J*.02,M,Y]],Dt,i.ac?[.72,.7,.62]:[.62,.52,.34]),Ve(o,[[_t,G,Y],[Ht,G,Y],[Ht,M,Y],[_t,M,Y]],[0,0,1],nt(At,.8)),Ve(o,[[_t,G,rt],[Ht,G,rt],[Ht,M,rt],[_t,M,rt]],[0,0,-1],nt(At,.8)),Ve(o,[[_t,G,Y],[Ht,G,Y],[Ht,G,rt],[_t,G,rt]],[0,1,0],y("#6b655b")),Ve(o,[[_t,M,Y],[Ht,M,Y],[Ht,M,rt],[_t,M,rt]],[0,-1,0],nt(At,.6)),Xn(o,J*1.05,ot,jr,M,.022,5,y("#e3b93a")),i.ac)for(let Ft of[-1,1]){let Ot=J>0?o:Ft<0?c:h,yt=Math.min(ot,ot+Ft*b),kt=Math.max(ot,ot+Ft*b),re=d+.03;if(i.me)for(let Rt=0;Rt<R.length-1;Rt++){let bt=Math.max(g(R[Rt+1]),G-.03),Z=Math.min(g(R[Rt]),M+.03);Z>bt&&ze(Ot,J,re,yt,kt,bt,Z,i.base((R[Rt]+R[Rt+1])/2))}else ze(Ot,J,re,yt,kt,G-.03,M+.03,y(i.door));i.me&&ze(Ot,J,re,yt,kt,M-.05,M+.03,i.base(.2)),k(Ot,J,re+.004,yt,kt),ze(Ot,J,re+.008,Ft<0?kt-.025:yt,Ft<0?kt:yt+.025,G,M,$);for(let Rt of[yt,kt])ze(Ot,J,re+.006,Rt-.012,Rt+.012,G-.03,M+.03,O);Gn(Ot,J,re+.008,mi(yt+.13,kt-.13,g(.55),g(.2),.1),O),Gn(Ot,J,re+.012,mi(yt+.17,kt-.17,g(.54),g(.212),.08),N)}else{for(let Ft of[Y,rt])ze(o,J,d+.01,Ft-.07,Ft+.07,G-.05,M+.07,y(i.door));ze(o,J,d+.01,Y,rt,M,M+.07,y(i.door)),ze(o,J,d+.012,Y,rt,G-.06,G,y("#aeb4bb"));for(let[Ft,Ot]of[[-.5,.8],[.5,.8],[0,.45]])w(Ct*9+Ft*4,J+5)<Ot&&Lt(J*(d-.3+(Ft?0:-.4)),ot+Ft,Ct*9+Ft*4+J,J)}}}),i.ac)for(let ot of T)for(let Ct of[1,-1])o.box(lt,...Ct>0?[d,d+.06]:[-d-.06,-d],M+.04,M+.1,ot-b*2,ot+b*2,O);{let ot=g(0),Ct=y("#a5aab1");if(i.ac){for(let Y of[-u*.28,u*.28])if(o.box(lt,-1,1,ot-.12,ot+.2,Y-1.6,Y+1.6,Ct),o.box(lt,-.8,.8,ot+.2,ot+.25,Y-1.4,Y+1.4,y("#8b9098")),e)for(let rt of[-.75,.75])Xn(o,0,Y+rt,ot+.25,ot+.28,.46,14,q)}else for(let Y=0;Y<7;Y++)if(!(n&&Math.abs(Y-3)<2))for(let rt of[-.6,.6])o.box(lt,rt-.16,rt+.16,ot-.14,ot+.07,Bt(A+2.2,B-2.2,Y/6)-.2,Bt(A+2.2,B-2.2,Y/6)+.2,Ct);for(let Y of[-1.05,1.05])o.box(lt,Y-.04,Y+.04,ot-.17,ot-.05,L+.4,F-.4,nt(Ct,.8));if(i.dz&&t){o.box(lt,-.7,.7,ot-.1,ot+.22,-1.6,1.6,y("#5b6068"));for(let Y of[-.8,.8])Xn(o,0,Y,ot+.2,ot+.42,.2,e?12:7,y("#3a3d43"),$)}let J=i.me?[A+3.9,B-3.9]:[A+3.3,B-3.3];for(let[Y,rt,_t,Ht,Dt]of[[J[0]+2.3,-2.3,1.2,.42,"#4B5058"],[-1.9,1.1,1.25,.36,"#646A73"],[1.5,J[1]-2.3,1.2,.45,"#4B5058"]])if(o.box(lt,-_t,_t,Ht,m,Y,rt,y(Dt)),e)for(let Ft of[1,-1])for(let Ot=Y+.25;Ot<rt-.4;Ot+=.5)ze(o,Ft,_t+.005,Ot,Ot+.3,Ht+.12,.94,nt(y(Dt),.72));for(let Y of[-.95,.95])o.box(lt,Y-.06,Y+.06,.9,m,L+.1,F-.1,q);for(let Y of[-1,1])Y!==t&&o.box(lt,-.2,.2,.6,.92,...Y<0?[A-.34,A+.6]:[B-.6,B+.34],q);return{body:r,det:o,gls:a,glow:l,lA:c,lB:h,lamp:p,tail:f,bg:J,DC:T,ledP:st}}}function y0(i){let t=new Pe,e=y("#2B2D33"),n=y("#43464e"),s=i?8:4;for(let r=0;r<s;r++){let o=Bt(-qi/2,qi/2,r/s),a=Bt(-qi/2,qi/2,(r+1)/s),l=r%2?1.46:1.37;t.box(lt,-l,l,r%2?1.32:1.38,r%2?3.74:3.66,o,a,r%2?e:n)}return t}function v0(i,t,e,n,s,r){let o=c=>t*(c<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-c)/.1,2))):1),a=(c,h)=>[c*o(h),e(h),-(i-n(h)-s*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(c),r)),1/r)))],l=(c,h)=>{let p=a($e(c-.01,-1,1),h),f=a($e(c+.01,-1,1),h),u=a(c,Math.max(0,h-.01)),d=a(c,Math.min(1,h+.01)),x=[f[0]-p[0],f[1]-p[1],f[2]-p[2]],m=[u[0]-d[0],u[1]-d[1],u[2]-d[2]],g=[x[1]*m[2]-x[2]*m[1],x[2]*m[0]-x[0]*m[2],x[0]*m[1]-x[1]*m[0]],A=Math.hypot(...g)||1;return g=g.map(B=>B/A),g[2]>0?g.map(B=>-B):g};return{at:a,N:l,wf:o,shell(c,h,p,f,u){let d=[];for(let x=0;x<=p;x++)d.push(Math.sin((x/p-.5)*Math.PI));for(let x=0;x<h.length-1;x++){let m=h[x],g=h[x+1],A=f((m+g)/2);for(let B=0;B<p;B++)Ve(c,[a(d[B],m),a(d[B+1],m),a(d[B+1],g),a(d[B],g)],[0,.05,-1],A,[l(d[B],m),l(d[B+1],m),l(d[B+1],g),l(d[B],g)]);for(let B of[1,-1]){let L=a(B,m),F=a(B,g),T=m<.1?.6:0;Ve(c,[L,F,[F[0],F[1],u],[L[0],L[1],u]],[B,T,0],A)}}for(let x=0;x<p;x++){let m=a(d[x],0),g=a(d[x+1],0);c.up(m,g,[g[0],g[1],u],[m[0],m[1],u],f(0))}},sheet(c,h,p,f,u=5,d=3){let x=(m,g)=>{let A=Bt(Bt(h[0][0],h[1][0],m),Bt(h[3][0],h[2][0],m),g),B=Bt(Bt(h[0][1],h[1][1],m),Bt(h[3][1],h[2][1],m),g),L=a(A,B),F=l(A,B);return[[L[0]+F[0]*p,L[1]+F[1]*p,L[2]+F[2]*p],F]};for(let m=0;m<u;m++)for(let g=0;g<d;g++){let A=x(m/u,g/d),B=x((m+1)/u,g/d),L=x((m+1)/u,(g+1)/d),F=x(m/u,(g+1)/d);Ve(c,[A[0],B[0],L[0],F[0]],A[1],f,[A[1],B[1],L[1],F[1]])}}}}var M0=i=>t=>{for(let e=0;e<i.length-1;e++)if(t<=i[e+1][0])return Bt(i[e][1],i[e+1][1],$e((t-i[e][0])/(i[e+1][0]-i[e][0])));return i[i.length-1][1]};function V_(i,t){let e=new Pe,n=new Pe,s=new Pe,r=new Pe,o=new Pe,a=new Pe,l=new Pe,c=Rs/2-.55,h=1.55,p=w=>Xi+(1-w)*$r,f=w=>y(w),u=f("#15181d"),d=f("#33353b"),x=f("#0d141c"),m=f(i.rail),g=f("#50565f"),A=f("#9aa0a8"),B=i.k==="hood",L=i.k==="dual",F=[1,1,1],T=(w,$=-1)=>{let q=-c,O=f("#2b2e34");for(let[N,G]of[[-1.4,0],[0,1.4]]){let M=N<0?[N,G]:[N,G];Ve(w,[[M[0],.95,q+(N<0?.1:-.12)],[M[1],.95,q+(N<0?-.12:.1)],[M[1],.28,q+(N<0?-.3:.02)],[M[0],.28,q+(N<0?.02:-.3)]],[0,0,-1],O);for(let C=0;C<4;C++){let H=(C+.5)/4,U=Bt(M[0],M[1],H),k=q+(N<0?Bt(.08,-.16,H):Bt(-.16,.08,H))-.06;w.box(lt,U-.05,U+.05,.34,.9,k-.03,k,m)}}w.box(lt,-1.45,1.45,.94,1.06,q-.02,q+.4,d),ya(w,q,-1,t)},b=(w,$,q,O,N,G,M,C,H)=>{let U=p(M),k=p(G);ze(w,$,q+.004,O-.05,N+.05,U-.05,k+.05,nt(g,.8)),ze(w,$,q+.009,O,N,U,k,H?f("#33363B"):u);for(let R=0;R<C;R++)if(H){let z=Bt(O,N,(R+.5)/C),X=(N-O)/C*.28;ze(w,$,q+.02,z-X,z+X,U,k,f("#85888C"))}else{let z=Bt(U,k,(R+.5)/C),X=(k-U)/C*.28;ze(w,$,q+.02,O,N,z-X,z+X,f("#6d7279"))}};if(!B&&!L){let w=i.k==="aero",$=w?M=>1.77*Math.pow($e((.7-M)/.7),1.9):M0([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),q=v0(c,h,p,$,w?1.15:.42,w?2.5:4.5),O=i.lou,N=M=>M<.035?f("#A9ADB3"):f(O?M<.6?i.body:M<.69?i.s1:M<.74?i.body:i.low:M<.58?i.body:M<.66?i.s1:M<.72?i.s2:i.low),G=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];q.shell(e,G,t?22:12,N,0);for(let M of[1,-1]){let C=(H,U)=>[M*H,U];q.sheet(n,[C(.05,.1),C(w?.74:.86,.1),C(w?.8:.9,.41),C(.05,.41)],.012,u),q.sheet(s,[C(.075,.12),C(w?.71:.83,.12),C(w?.77:.87,.39),C(.075,.39)],.022,x),q.sheet(n,[C(.3,.4),C(.33,.4),C(.5,.17),C(.48,.17)],.05,f("#20242b"),1,3),q.sheet(n,[C(.52,.6),C(.82,.6),C(.82,.7),C(.52,.7)],.015,u,3,2),q.sheet(r,[C(.69,.615),C(.79,.615),C(.79,.685),C(.69,.685)],.03,F,2,2),q.sheet(o,[C(.55,.615),C(.65,.615),C(.65,.685),C(.55,.685)],.03,F,2,2),q.sheet(n,[C(.3,.8),C(.9,.8),C(.9,.82),C(.3,.82)],.04,m,4,1)}q.sheet(n,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,u,4,2);for(let M of[-.2,.03])q.sheet(r,[[M,.48],[M+.17,.48],[M+.17,.56],[M,.56]],.03,F,2,2);for(let M of[1,-1]){let C=R=>-(c-R*$r),H=h;Gn(n,M,H+.004,(w?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([R,z])=>[C(R),p(z)]),g),Gn(s,M,H+.01,(w?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([R,z])=>[C(R),p(z)]),x);let U=C(.92),k=C(.68);for(let R of[[U-.02,U],[k,k+.02]])ze(n,M,H+.005,R[0]+.02-.02,R[1]+.01,p(.95),p(.09),g);ze(n,M,H+.005,k,U,p(.095),p(.085),g),ze(s,M,H+.01,k-.12-.46+0,k-.12,p(.36),p(.14),x);for(let R of[k+.09,U-.09-0])Xn(n,M*(H+.06),R+(R===k+.09,0),1.15,2.85,.02,5,m);for(let R of[.5,.78])n.box(lt,...M>0?[1.2,1.6]:[-1.6,-1.2],R-.03,R,U,k,f("#7C7F85"));if(O)for(let R of[1.6,2.05,2.5])b(n,M,H,C(R)+0,C(R)+1.05,.2,.51,t?7:4,0);else b(n,M,H,-5.4,-2.1,.17,.48,t?16:8,1),w||b(n,M,H,-1.55,-.75,.27,.39,4,0);ze(n,M,H+.003,-c+3.2,0,p(.972),p(.96),g)}{let M=p(0);n.box(lt,-.95,.95,M-.02,M+.1,-6.6,-3.6,f("#8D9197")),n.box(lt,-.9,.9,M-.02,M+.22,-1.9,0,f("#7f848b")),n.box(lt,-.03,.03,M+.42,M+.47,-5.2,0,f("#4C4F55"));for(let C of[-5,-3.2,-1.4])Xn(n,0,C,M+.08,M+.43,.07,7,f("#7A3A2C"));On(n,.35,.4,M+.1,-6.9,.07,6,A);for(let C of[-.45,-.2])n.box(lt,C-.05,C+.05,M,M+.12,-8.2,-7.7,f("#c7ccd2"))}n.box(lt,-1.3,1.3,.42,Xi,-2.9,-1.7,f("#57534F")),n.box(lt,-1.35,1.35,.36,Xi,-1.4,0,f("#6A6561")),T(n),Ve(e,[[-h,Xi,-c+.3],[h,Xi,-c+.3],[h,Xi,0],[-h,Xi,0]],[0,-1,0],u);for(let M of[e,n,s])ku(M)}else{let w=f(i.body),$=f(i.deck),q=p(.86),O=(G,M,C,H,U=.95)=>{n.box(lt,G-.02,G+.02,q+U-.04,q+U,M,C,m),n.box(lt,G-.015,G+.015,q+U*.5,q+U*.5+.03,M,C,m);for(let k=0;k<=H;k++){let R=Bt(M,C,k/H);n.box(lt,G-.02,G+.02,q,q+U,R-.02,R+.02,m)}},N=(G,M,C,H,U,k=1)=>{let z=[[G,q],[G,Bt(q,M,.22)],[G,p(.6)],[G,p(.51)],[G,p(.36)],[G,p(.34)],[G,M-.28],[G-.084,M-.084],[G-.28,M],[0,M]].filter((X,ct,xt)=>!ct||X[1]>=xt[ct-1][1]);for(let X of[1,-1])for(let ct=0;ct<z.length-1;ct++){let xt=z[ct],st=z[ct+1],vt=[(st[1]-xt[1])*X,xt[0]-st[0],0],ht=Math.hypot(vt[0],vt[1])||1;if(!(ht<.001)&&(Ve(e,[[X*xt[0],xt[1],C],[X*st[0],st[1],C],[X*st[0],st[1],H],[X*xt[0],xt[1],H]],vt.map(At=>At/ht),U(1-((xt[1]+st[1])/2-Xi)/$r)),k))for(let[At,Lt]of[[C,-1],[H,1]])Ve(e,[[X*xt[0],xt[1],At],[X*st[0],st[1],At],[0,st[1],At],[0,xt[1],At]],[0,0,Lt],U(1-((xt[1]+st[1])/2-Xi)/$r))}};e.box(lt,-1.52,1.52,Xi-.08,q,-c,c,$);for(let G of[1,-1])ze(n,G,1.525,-c,c,q-.05,q-.02,f("#d9dce0"));On(n,-1.2,1.2,.62,-1.1,.36,t?14:8,f("#4E4A48")),n.box(lt,-1.2,1.2,.28,Xi-.1,-1.1,1.1,f("#4E4A48")),On(n,-1.2,1.2,.62,1.1,.36,t?14:8,f("#4E4A48"));for(let G of[1,-1])for(let M of[1,-1])for(let C=0;C<3;C++)n.box(lt,...G>0?[1.25,1.56]:[-1.56,-1.25],.42+C*.24,.45+C*.24,M*(c-.45)-.28,M*(c-.45)+.28,m);{let G=new Pe;T(G),ku(G);for(let M of["p","n","c"])for(let C of G[M])n[M].push(C)}if(L){let G=X=>f(X<.34?i.body:X<.51?i.w:X<.64?i.ye:i.body),M=X=>f(X<.54?i.cab:X<.67?i.ye:i.body),C=-c+3.35,H=new Pe,U=new Pe,k=new Pe,R=v0(c-.12,1.5,p,M0([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);N(1.18,p(.05),C,-C,G,0),R.shell(H,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],t?18:10,M,C),Ve(H,[[-1.5,q,C],[1.5,q,C],[1.5,p(.03),C],[-1.5,p(.03),C]],[0,0,1],f(i.cab));for(let X of[1,-1]){let ct=(st,vt)=>[X*st,vt],xt=st=>-(c-st*$r);R.sheet(U,[ct(.05,.13),ct(.82,.13),ct(.86,.43),ct(.05,.43)],.012,u),R.sheet(k,[ct(.08,.15),ct(.79,.15),ct(.83,.41),ct(.08,.41)],.022,x),R.sheet(U,[ct(.3,.42),ct(.33,.42),ct(.5,.2),ct(.48,.2)],.05,u,1,3),R.sheet(U,[ct(.5,.69),ct(.82,.69),ct(.82,.78),ct(.5,.78)],.015,u,3,2),R.sheet(r,[ct(.68,.7),ct(.8,.7),ct(.8,.77),ct(.68,.77)],.03,F,2,2),R.sheet(o,[ct(.53,.7),ct(.64,.7),ct(.64,.77),ct(.53,.77)],.03,F,2,2);for(let[st,vt]of[[.4,.6],[.68,.92]])ze(U,X,1.505,xt(vt)-.04-0,xt(st)+.04-0,p(.44),p(.14),g),ze(k,X,1.512,xt(vt),xt(st),p(.42),p(.16),x)}R.sheet(U,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,u,4,2);for(let X of[-.19,.03])R.sheet(r,[[X,.57],[X+.16,.57],[X+.16,.65],[X,.65]],.03,F,2,2);for(let[X,ct]of[[H,e],[U,n],[k,s]]){ku(X);for(let xt of["p","n","c"])for(let st of X[xt])ct[xt].push(st)}for(let X of[-1.46,1.46])O(X,C+.1,-C-.1,t?11:7);for(let X of[1,-1]){b(n,X,1.18,-C-3.6,-C-.4,.18,.72,t?16:8,1);for(let ct=0;ct<=6;ct++){let xt=Bt(C+.4,-C-4.1,ct/6);if(ze(n,X,1.186,xt-.012,xt+.012,q,p(.14),g),ct<6&&t)for(let st=0;st<5;st++)ze(n,X,1.187,xt+.25,xt+.95,p(.3+st*.04),p(.315+st*.04),nt(w,.55))}}let z=p(.05);for(let X of[-3.4,-1.9,3.6])Xn(n,0,X,z-.02,z+.12,.55,t?14:8,nt(w,.75),u);n.box(lt,-.25,.25,z,z+.34,.3,1.2,f("#3E4046"))}else{let G=R=>f(R>=.36&&R<.6?i.band:i.body),M=-c+1.35,C=M+1.35,H=C+2.1,U=c-1.35;N(1.05,p(.1),M,C+.1,G),N(1.15,p(.07),H-.1,U,G);{let z=p(-.03),X=p(.12);for(let ct of[1,-1]){for(let[xt,st]of[[.12,.36],[.36,.6],[.6,.86]])ze(e,ct,1.5,C,H,p(st),p(xt),G((xt+st)/2));Ve(e,[[ct*1.5,X,C],[ct*1.5,X,H],[ct*.9,z,H],[ct*.9,z,C]],[ct*.6,.8,0],nt(w,.75));for(let[xt,st]of[[C+.18,C+.95],[C+1.12,C+1.9]])Gn(n,ct,1.5+.006,mi(xt-.06,st+.06,2.6,3.45,.08),f("#E8E4D8")),Gn(s,ct,1.5+.014,mi(xt,st,2.66,3.39,.06),x)}e.up([-.9,z,C],[.9,z,C],[.9,z,H],[-.9,z,H],nt(w,.75));for(let[ct,xt]of[[C,-1],[H,1]]){for(let[st,vt]of[[.12,.36],[.36,.6],[.6,.86]])Ve(e,[[-1.5,p(vt),ct],[1.5,p(vt),ct],[1.5,p(st),ct],[-1.5,p(st),ct]],[0,0,xt],G((st+vt)/2));Ve(e,[[-1.5,X,ct],[1.5,X,ct],[.9,z,ct],[-.9,z,ct]],[0,0,xt],w);for(let st of[1,-1]){let vt=(At,Lt)=>st>0?[At,Lt]:[-Lt,-At],ht=xt*.012;for(let[At,Lt,ot,Ct]of[[.03,f("#E8E4D8"),n,0],[0,x,s,xt*.008]]){let[J,Y]=vt(1.1-At,1.42+At);Ve(ot,[[J,2.66-At,ct+ht+Ct],[Y,2.66-At,ct+ht+Ct],[Y,3.38+At,ct+ht+Ct],[J,3.38+At,ct+ht+Ct]],[0,0,xt],Lt)}}}}for(let[R,z,X]of[[r,M,-1],[a,U,1]]){let ct=p(.16);n.box(lt,-.34,.34,ct-.16,ct+.16,...X<0?[z-.08,z]:[z,z+.08],u);for(let xt of[-.16,.16])R.box(lt,xt-.11,xt+.11,ct-.11,ct+.11,...X<0?[z-.1,z-.08]:[z+.08,z+.1],F)}for(let R of[-.75,.75])o.box(lt,R-.08,R+.08,2,2.16,M-.04,M-.01,F);for(let R of[-1.46,1.46])O(R,H+.1,c-.1,t?9:6),O(R,-c+.1,C-.1,2);for(let R of[-c+.08,c-.08])for(let z of[[-1.46,-.45],[.45,1.46]]){n.box(lt,z[0],z[1],q+.91,q+.95,R-.02,R+.02,m);for(let X of z)n.box(lt,X-.02,X+.02,q,q+.95,R-.02,R+.02,m)}for(let R of[1,-1]){b(n,R,1.15,U-3,U-.4,.2,.7,t?13:7,1);for(let z=0;z<=7;z++){let X=Bt(H+.3,U-3.4,z/7);if(ze(n,R,1.156,X-.012,X+.012,q,p(.18),g),z<7&&t&&z%2===0)for(let ct=0;ct<6;ct++)ze(n,R,1.157,X+.2,X+.85,p(.26+ct*.045),p(.28+ct*.045),nt(w,.5))}}let k=p(.07);for(let R of[U-1,U-2.5])Xn(n,0,R,k-.02,k+.1,.6,t?14:8,nt(w,.75),u);n.box(lt,-.2,.2,k,k+.32,.6,1.4,f("#3E4046")),n.box(lt,-.5,.5,k-.02,k+.12,-1.6,-.4,nt(w,.7))}}return{body:e,det:n,gls:s,lamp:r,tail:o,lampB:a,bg:[-c+3.75,c-3.75],elec:!B&&!L}}var _a=1.75,Hu=.54;function H_(i){let t=new Pe,e=y("#4A4644"),n=y("#8a847e"),s=y("#1d1b1a"),r=i?12:6;for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Qs(t,...a(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],e),Qs(t,...a(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],e),Qs(t,...a(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],e);for(let l of[-_a,0,_a])t.box(lt,...a(1.02,1.22),Hu-.18,.78,l-.24,l+.24,y("#5d5854")),On(t,...a(1.22,1.27),Hu,l,.13,r,n,s);for(let l of[-_a/2,_a/2])for(let c=0;c<(i?4:2);c++)Xn(t,o*1.14,l,.36+c*.09,.41+c*.09,.13,r,c%2?n:s);On(t,...a(1.16,1.3),.86,-2.15,.12,r,y("#33302E")),On(t,...a(1.16,1.3),.86,2.15,.12,r,y("#33302E"))}return t.box(lt,-1.04,1.04,.5,.95,-2.3,2.3,s),t}function W_(i){let t=document.createElement("canvas");t.width=1024,t.height=96;let e=t.getContext("2d");e.fillStyle="#F4F1E4",e.fillRect(0,0,1024,96),e.strokeStyle="#B4272D",e.lineWidth=8,e.strokeRect(4,4,1016,88),e.fillStyle="#1B2A52",e.font="700 56px 'IBM Plex Sans',sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i.toUpperCase(),512,51,960);let n=new na(t);return n.colorSpace=wi,n.anisotropy=8,n}var bc=(()=>{let i=(1+Math.sqrt(5))/2;return{v:[[-1,i,0],[1,i,0],[-1,-i,0],[1,-i,0],[0,-1,i],[0,1,i],[0,-1,-i],[0,1,-i],[i,0,-1],[i,0,1],[-i,0,-1],[-i,0,1]].map(e=>{let n=Math.hypot(...e);return e.map(s=>s/n)}),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})();function Fn(i,t,e,n,s,r,o,a){let l=bc.v.map(c=>{let h=.82+a()*.34;return[t+c[0]*s*h,e+c[1]*r*h,n+c[2]*s*h]});for(let[c,h,p]of bc.f)i.tri(l[c],l[h],l[p],nt(o,.82+(bc.v[c][1]+bc.v[h][1]+bc.v[p][1])/3*.26))}function zn(i,t,e,n,s,r,o,a,l=0,c=0){for(let p=0;p<5;p++){let f=p/5*6.2832,u=(p+1)/5*6.2832;i.quad([t+Math.cos(u)*r,e,n+Math.sin(u)*r],[t+Math.cos(f)*r,e,n+Math.sin(f)*r],[t+l+Math.cos(f)*o,e+s,n+c+Math.sin(f)*o],[t+l+Math.cos(u)*o,e+s,n+c+Math.sin(u)*o],a)}}var tn=(i,t)=>i[t()*i.length|0];function b0(i,t,e,n,s,r,o,a){let l=nt(y(tn(s.lf,o)),.85+o()*.35);if(r){let p=6.5+o()*5,f=(o()-.5)*2.6,u=(o()-.5)*2.6,d=a?6:8,x=o()*6,m=[t+f,e+p,n+u];zn(i,t,e,n,p,.2,.13,y("#8a7355"),f,u);for(let g=0;g<d;g++){let A=x+g/d*6.2832,B=Math.cos(A),L=Math.sin(A),F=2.6+o()*.9,T=[m[0]+B*F*.55,m[1]+.55,m[2]+L*F*.55],b=[m[0]+B*F,m[1]-.9-o()*.6,m[2]+L*F],w=.42,$=[T[0]-L*w,T[1]-.16,T[2]+B*w],q=[T[0]+L*w,T[1]-.16,T[2]-B*w],O=nt(l,.6);i.tri(m,$,T,l),i.tri(m,T,q,l),i.tri($,b,T,l),i.tri(T,b,q,l),i.tri(m,T,$,O),i.tri(m,q,T,O),i.tri($,T,b,O),i.tri(T,q,b,O)}return}if(s.pine||s.pop){let p=o();if(p<s.pine){let f=8+o()*9,u=f*.2,d=nt(y(s.lf[o()<.5?0:1]),.8+o()*.35),x=a?5:7;zn(i,t,e,n,f*.25,.25,.2,y("#5a4433"));for(let m=0;m<3;m++){let g=e+f*(.16+m*.25),A=g+f*.36,B=u*(1-m*.26);for(let L=0;L<x;L++){let F=L/x*6.2832,T=(L+1)/x*6.2832;i.tri([t+Math.cos(T)*B,g,n+Math.sin(T)*B],[t+Math.cos(F)*B,g,n+Math.sin(F)*B],[t,A,n],nt(d,1+m*.1))}}return}if(p<s.pine+s.pop){let f=10+o()*7;zn(i,t,e,n,f*.4,.2,.14,y("#8d8573")),Fn(i,t,e+f*.55,n,f*.1,f*.46,nt(y(s.lf[s.lf.length-1]),.9+o()*.25),o);return}}let c=.75+o()*.75,h=2.2*c;zn(i,t,e,n,h+.6,.22*c,.15*c,y("#6b5138")),Fn(i,t,e+h+1.5*c,n,2.3*c,1.9*c,l,o),a||Fn(i,t+(o()-.5)*2.2*c,e+h+2.5*c,n+(o()-.5)*2.2*c,1.5*c,1.3*c,nt(l,1.12),o)}var X_=(i,t,e,n,s,r)=>Fn(i,t,e+.35,n,.9+r()*.8,.7+r()*.4,nt(y(tn(s.lf,r)),.9),r),L0=["#efe6d2","#e8d3b4","#d9e2e0","#e9c9b4","#f2efe6","#cfd9c4","#e6dcc0"],q_=["#a6492f","#8f3f2c","#b55a38","#7d7468","#9a4a35"],Y_=["#d8d2c6","#c9cfd6","#e2d5c0","#b9c2cc","#dcc9b6","#cfc7bd","#a9b4c0"];function Yi(i,t,e,n,s,r,o,a,l){let c=[l,.8*l,.5*l],h=(p,f)=>Kt(t,e,p,f);n>0?i.quad(h(s,a),h(s,o),h(r,o),h(r,a),c):i.quad(h(s,o),h(s,a),h(r,a),h(r,o),c)}function Z_(i,t,e,n){let s=5+n()*3.5,r=6+n()*4,o=3+n()*.8,a=n()<.3,l=a?o*1.9:o,c=y(tn(L0,n));i.box(e,-s/2,s/2,-1.5,l,-r/2,r/2,c),n()<.7?i.gable(e,-s/2-.5,s/2+.5,l,1.5+n()*.9,-r/2-.5,r/2+.5,y(tn(q_,n)),c):(i.box(e,-s/2-.2,s/2+.2,l,l+.35,-r/2-.2,r/2+.2,nt(c,.86)),i.box(e,-s/2+.4,-s/2+1.7,l+.35,l+1.5,-.7,.7,y("#23272d")));for(let h=0;h<(a?2:1);h++)for(let p of[1,-1])for(let f of[-r*.27,r*.2])n()<.72&&Yi(t,e,p*(s/2+.03),p,h*o*.95+1,h*o*.95+2.1,f,f+1.1,1)}function J_(i,t,e,n){let s=11+n()*9,r=13+n()*13,o=3+(n()*n()*18|0),a=o*3.1,l=y(tn(Y_,n));i.box(e,-s/2,s/2,-2,a,-r/2,r/2,l,nt(l,.8)),i.box(e,-s/2-.25,s/2+.25,a,a+.7,-r/2-.25,r/2+.25,nt(l,.88)),i.box(e,-1.8,1.8,a+.7,a+3,-2,2,nt(l,.92)),n()<.4&&i.box(e,-s/2-.4,s/2+.4,0,3,-r/2-.4,r/2+.4,y(tn(["#b5553a","#2f6f8f","#8a6a2f","#5d7a45"],n)));let c=Math.max(3,r/3.4|0),h=Math.max(2,s/3.6|0),p=()=>n()<.62?1:.22;for(let f=0;f<o;f++){let u=f*3.1+1;for(let d of[1,-1])for(let x=0;x<c;x++)if(n()<.78){let m=-r/2+(x+.22)*r/c;Yi(t,e,d*(s/2+.04),d,u,u+1.35,m,m+r/c*.56,p())}for(let d=0;d<h;d++)if(n()<.75){let x=-s/2+(d+.22)*s/h,m=x+s/h*.56,g=p(),A=[g,.8*g,.5*g],B=r/2+.04;t.quad(Kt(e,x,u,B),Kt(e,m,u,B),Kt(e,m,u+1.35,B),Kt(e,x,u+1.35,B),A),t.quad(Kt(e,m,u,-B),Kt(e,x,u,-B),Kt(e,x,u+1.35,-B),Kt(e,m,u+1.35,-B),A)}}}var zi=(i,t,e,n,s,r,o,a,l)=>{for(let c=0;c<a;c++){let h=c/a*6.2832,p=(c+1)/a*6.2832;i.tri(Kt(t,e+Math.cos(p)*s,r,n+Math.sin(p)*s),Kt(t,e+Math.cos(h)*s,r,n+Math.sin(h)*s),Kt(t,e,o,n),l)}},$_=(i,t,e,n,s,r)=>{let o=(x,m,g)=>[t.x+t.rx*x-t.rz*g,t.y+m,t.z+t.rz*x+t.rx*g],a=o(-e,-1,s),l=o(e,-1,s),c=o(e,n,s),h=o(-e,n,s),p=o(-e,-1,-s),f=o(e,-1,-s),u=o(e,n,-s),d=o(-e,n,-s);i.quad(a,l,c,h,r),i.quad(f,p,d,u,r),i.quad(l,f,u,c,r),i.quad(p,a,h,d,r),i.up(h,c,u,d,nt(r,1.1))},j_=new Set(["mangrove","flamingo","salt"]),Is=(i,t,e,n)=>{let s=Kt(i,t,e,n);return{...i,x:s[0],y:s[1],z:s[2]}},ms={strawrow(i,t,e){for(let n=0;n<5;n++){let s=n*1.7-3.4;i.box(t,s-.45,s+.45,-.5,.22,-12,12,y("#7a4e34"));for(let r=-11.5;r<12;r+=1.15){i.box(t,s-.34,s+.34,.2,.58,r-.4,r+.4,nt(y("#3f8a3a"),.85+e()*.3));for(let o=0;o<2;o++){let a=e()<.5?-.4:.4,l=r+(e()-.5)*.7;i.box(t,s+a-.09,s+a+.09,.28,.5,l-.09,l+.09,y("#e02b3a"))}}}os(i,Is(t,.85*(e()<.5?1:-1),0,(e()-.5)*18),e)},poly(i,t,e){for(let n=0;n<3;n++){let s=n*6.4-6.4;for(let r=0;r<8;r++){let o=r/8*Math.PI,a=(r+1)/8*Math.PI,l=s-Math.cos(o)*3.1,c=s-Math.cos(a)*3.1,h=.8+Math.sin(o)*2.7,p=.8+Math.sin(a)*2.7,f=nt(y("#eef4f4"),r%2?.94:1);i.quad(Kt(t,l,h,11),Kt(t,c,p,11),Kt(t,c,p,-11),Kt(t,l,h,-11),f);for(let u of[11,-11]){let d=Kt(t,s,.6,u),x=Kt(t,l,h,u),m=Kt(t,c,p,u);u>0?i.tri(d,m,x,nt(f,.88)):i.tri(d,x,m,nt(f,.88))}}i.box(t,s-3.1,s+3.1,-.6,.8,-11,11,y("#dfe8e8"))}},stall(i,t,e){i.box(t,-2.6,2.6,-.4,1,-.8,.8,y("#a8764a"));for(let n of[-2.5,2.5])for(let s of[-1.4,1.4])i.box(t,n-.06,n+.06,-.4,2.6,s-.06,s+.06,y("#6a4a2e"));for(let n=0;n<6;n++)i.box(t,n-3,n-2,2.6,2.75,-1.7,1.7,y(n%2?"#f6f2ea":"#e02b3a"));for(let n=0;n<12;n++){let s=-2.3+n*.42;i.box(t,s-.15,s+.15,1,1.24,-.4,.4,y("#e02b3a"))}os(i,Is(t,0,0,-1.3),e),os(i,Is(t,1.2,0,1.6),e)},flowers(i,t,e){let n=["#b85ac8","#f4c63a","#f6f2f8","#e86aa0"],s=n[e()*4|0];for(let r=0;r<46;r++){let o=e()*6.28,a=Math.sqrt(e())*11,l=Math.cos(o)*a,c=Math.sin(o)*a,h=.2+e()*.3;i.box(t,l-h,l+h,-.5,.18+e()*.2,c-h,c+h,y(e()<.7?s:n[e()*4|0]))}},wada(i,t,e){let n=y("#6e675a"),s=y("#8a5a34");i.box(t,-5,5,-1,6,-15,15,n),i.box(t,-4.6,4.6,6,10,-13,13,s);for(let r=0;r<9;r++){let o=r*2.8-11.2;for(let a of[-4.65,4.65])i.box(t,a-.06,a+.06,6.9,9.2,o-.8,o+.8,y("#2e2018"))}i.gable(t,-6,6,10,3,-14.5,14.5,y("#a3482c"),s);for(let r of[-5.05,5.05])i.box(t,r-.06,r+.06,-1,4,-1.9,1.9,y("#241a12")),i.box(t,r-.06,r+.06,4,5,-1.1,1.1,y("#241a12"));for(let r of[-15,15])zn(i,...Kt(t,5,-1,r),9.5,2.6,2.1,n);i.box(t,-.08,.08,13,20,-.08,.08,y("#4a3a2a")),i.box(t,-.03,.03,17.6,19.8,.08,3.4,y("#f26a1b"))},buruj(i,t,e){let n=y("#6e675a");zn(i,...Kt(t,0,-2,0),10,5,4.1,n),i.box(t,-2.8,2.8,7.8,8.05,-2.8,2.8,nt(n,1.1));for(let s=0;s<10;s++){let r=s*.6283;i.box(Is(t,Math.cos(r)*3.8,0,Math.sin(r)*3.8),-.55,.55,7.7,9.2,-.55,.55,nt(n,.9+e()*.2))}i.box(t,-1.7,1.7,-2,5,-18,-4,nt(n,.95)),i.box(t,-1.7,1.7,-2,5,4,18,nt(n,.95));for(let s=-17;s<18;s+=2)Math.abs(s)>4&&i.box(t,-1.7,-1.1,5,6.1,s-.6,s+.6,n);i.box(t,-.35,.35,8.3,8.95,-.5,4.6,y("#24262a")),i.box(t,-.07,.07,8,15,-.07,.07,y("#4a3a2a")),i.box(t,-.03,.03,12.7,14.8,.07,2.9,y("#f26a1b"))},chhatri(i,t,e){let n=y("#e0bc92");i.box(t,-3,3,-1,.8,-3,3,nt(n,.9));for(let r=0;r<8;r++){let o=r*.785,a=Math.cos(o)*2.3,l=Math.sin(o)*2.3;i.box(t,a-.16,a+.16,.8,4,l-.16,l+.16,n)}i.box(t,-2.9,2.9,4,4.4,-2.9,2.9,nt(n,1.06));let s=Kt(t,0,4.5,0);Fn(i,...s,2.3,2.1,y("#f2e2c6"),()=>.5),i.box(t,-.07,.07,6.4,7.6,-.07,.07,y("#d8a52e"))},palace(i,t,e){let n=y(tn(["#e6a883","#f2e6d0","#e6c49a"],e)),s=nt(n,.72);i.box(t,-8,8,-2,9,-30,30,n),i.box(t,-6,6,9,15,-21,21,nt(n,1.05)),i.box(t,-4,4,15,20,-9,9,n);for(let[r,o,a,l]of[[8.04,1,14,4],[6.04,10,10,13],[-8.04,1,14,4],[-6.04,10,10,13]])for(let c=0;c<a;c++){let h=(c-(a-1)/2)*4.1;i.box(t,r-.06,r+.06,o,l,h-1.05,h+1.05,s),i.box(t,r-.06,r+.06,l,l+.7,h-.6,h+.6,s)}for(let[r,o,a,l]of[[-7,9,-29,2],[7,9,-29,2],[-7,9,29,2],[7,9,29,2],[5,15,-20,1.7],[5,15,20,1.7],[-5,15,-20,1.7],[-5,15,20,1.7],[0,20,0,3.4]]){for(let h of[-.7,.7])for(let p of[-.7,.7])i.box(t,r+l*h-.2,r+l*h+.2,o,o+2.6,a+l*p-.2,a+l*p+.2,n);i.box(t,r-l,r+l,o+2.6,o+3,a-l,a+l,nt(n,1.08));let c=Kt(t,r,o+3.1,a);Fn(i,...c,l*.95,l*.9,y("#f6ead4"),()=>.5),i.box(t,r-.07,r+.07,o+3+l*.8,o+4.2+l*.9,a-.07,a+.07,y("#d8a52e"))}},lakepalace(i,t,e){i.box(t,-14,14,-4,1.4,-36,36,y("#d8c6a8")),ms.palace(i,Is(t,0,3,0),()=>.5);for(let n=0;n<10;n++){let s=n*7-31.5,r=Kt(t,n%2?11:-11,1.4,s);zn(i,...r,2.4,.25,.2,y("#6b5138")),Fn(i,r[0],r[1]+3.4,r[2],1.7,1.6,y("#4f8a44"),e)}},bamboo(i,t,e){for(let n=0;n<16;n++){let s=e()*6.28,r=6+e()*5,o=.5+e()*1.6,a=nt(y(e()<.5?"#8fa84a":"#6e8e3a"),.85+e()*.3),l=Math.cos(s)*.7,c=Math.sin(s)*.7,h=l+Math.cos(s)*o,p=c+Math.sin(s)*o,f=.09,u=Kt(t,l-f,-.5,c),d=Kt(t,l+f,-.5,c),x=Kt(t,h+f,r,p),m=Kt(t,h-f,r,p);i.quad(u,d,x,m,a),i.quad(d,u,m,x,a);let g=Kt(t,h,r*.86,p);Fn(i,...g,.95,.8,nt(a,.9),e)}},chital(i,t,e){for(let n=0;n<6;n++){let s=Is(t,(e()-.5)*13,0,(e()-.5)*13);s.y+=.02;let r=y("#b5703a");i.box(s,-.22,.22,.75,1.2,-.6,.6,r);for(let o of[-.15,.15])for(let a of[-.5,.5])i.box(s,o-.05,o+.05,-.3,.78,a-.05,a+.05,nt(r,.8));i.box(s,-.1,.1,1.05,1.75,.5,.72,r),i.box(s,-.11,.11,1.65,1.9,.6,1.05,r);for(let o of[-.4,-.1,.2])i.box(s,-.235,.235,.98,1.06,o,o+.08,y("#f6ecdc"));if(e()<.5)for(let o of[-.1,.1])i.box(s,o*2-.02,o*2+.02,1.9,2.6,.55,.6,y("#6a4a2e")),i.box(s,o*3-.02,o*3+.02,2.25,2.6,.6,.8,y("#6a4a2e"))}},tigers(i,t,e){let n=y("#e8862a"),s=y("#221a14"),r=y("#f8eedc");i.box(t,-.3,.3,.6,1.2,-1,1,n),i.box(t,-.26,.26,.52,.62,-.9,.9,r);for(let o of[-.2,.2])for(let a of[-.8,.8])i.box(t,o-.1,o+.1,-.3,.65,a-.12,a+.12,n);for(let o=0;o<7;o++)i.box(t,-.315,.315,.72,1.215,-.85+o*.28,-.77+o*.28,s);i.box(t,-.27,.27,.85,1.38,1,1.5,n),i.box(t,-.16,.16,.87,1.07,1.5,1.66,r);for(let o of[-.2,.2])i.box(t,o-.07,o+.07,1.36,1.5,1.1,1.2,s);i.box(t,-.05,.05,1,1.1,-1.8,-1,n),i.box(t,-.05,.05,1.05,1.5,-1.9,-1.78,s)},safari(i,t,e){let n=y("#5a7040"),s=y("#1e2022");i.box(t,-.85,.85,.5,1.15,-2.1,2.1,n),i.box(t,-.8,.8,1.15,1.25,.9,2.05,nt(n,1.1)),i.box(t,-.8,.8,1.15,1.7,.8,.86,y("#9ab0b8"));for(let r of[-.8,.8])for(let o of[-1.3,1.35])i.box(t,r-.14,r+.14,0,.75,o-.37,o+.37,s);for(let r=0;r<3;r++)for(let o of[-.4,.4]){let a=.2-r*.85,l=1+r*.18;i.box(t,o-.22,o+.22,l,l+.65,a-.16,a+.16,y(tn(["#c8b48a","#8a9a6a","#d8d0c0","#b8684a"],e))),i.box(t,o-.12,o+.12,l+.67,l+.95,a-.12,a+.12,y("#8a5a3a"))}},fboat(i,t,e){let n=y(tn(["#2f6ea8","#c0392b","#2e8c5a","#e0a63a"],e)),s=y("#f4e9cf"),r=(l,c,h)=>Kt(t,l,c,h),o=[[.1,.5,-4.6],[1.05,.1,-2],[1.1,0,1.6],[.5,.2,3.4]],a=[1.5,1.15,1.1,1.25];for(let l of[1,-1])for(let c=0;c<3;c++){let h=r(l*o[c][0],a[c],o[c][2]),p=r(l*o[c+1][0],a[c+1],o[c+1][2]),f=r(l*o[c+1][0]*.45,o[c+1][1],o[c+1][2]),u=r(l*o[c][0]*.45,o[c][1],o[c][2]);i.quad(h,p,f,u,n),i.quad(u,f,p,h,n)}i.up(r(-.9,.85,-2),r(.9,.85,-2),r(.9,.85,2.4),r(-.9,.85,2.4),s),i.box(t,-.5,.5,.2,1.2,3.1,3.5,n),i.box(t,-.06,.06,.6,4.4,-.2,-.08,y("#6a4a2e")),i.box(t,.06,1.2,3.6,4.3,-.17,-.12,y("#ef6c2a"))},trawler(i,t,e){let n=y(tn(["#2f6ea8","#b8433a","#2e8c5a"],e));i.box(t,-2.1,2.1,-1,1.3,-6,6,n),i.gable(t,-2.1,2.1,1.3,.7,-7.6,-6,n,n),i.box(t,-2.2,2.2,1.3,1.6,-6.2,6.1,y("#f4c63a")),i.box(t,-1.4,1.4,1.6,4.1,1.6,4.8,y("#f2efe6")),i.box(t,-1.45,1.45,2.8,3.5,1.5,4.9,y("#2b3a48")),i.box(t,-1.7,1.7,4.1,4.35,1.2,5.2,n),i.box(t,-.1,.1,1.6,8.5,-1.2,-1,y("#6a4a2e")),i.box(t,.1,1.9,7.4,8.4,-1.15,-1.07,y("#ef6c2a"))},seafort(i,t,e){let n=y("#6e6658"),s=16;for(let r=0;r<s;r++){let o=r/s*6.2832,a=(r+1)/s*6.2832,l=Math.cos(o)*62,c=Math.sin(o)*38,h=Math.cos(a)*62,p=Math.sin(a)*38,f=11,u=nt(n,.88+e()*.2);i.quad(Kt(t,h,-4,p),Kt(t,l,-4,c),Kt(t,l,f,c),Kt(t,h,f,p),u),i.quad(Kt(t,l,-4,c),Kt(t,h,-4,p),Kt(t,h,f,p),Kt(t,l,f,c),nt(u,.8)),zn(i,...Kt(t,l,-4,c),17,5.4,4.8,nt(n,.95)),i.up(Kt(t,0,9,0),Kt(t,l,9,c),Kt(t,h,9,p),Kt(t,0,9,0),y("#8e9a58"))}i.box(t,-9,4,9,15,-6,5,y("#8a8070"));for(let r=0;r<7;r++){let o=Kt(t,(e()-.5)*70,9,(e()-.5)*38);zn(i,...o,5,.3,.2,y("#6b5138")),Fn(i,o[0],o[1]+6,o[2],2.6,2.2,y("#3f7d3a"),e)}i.box(t,-.2,.2,9,30,-.2,.2,y("#4a4038")),i.box(t,.2,7,24.6,29.6,-.06,.06,y("#ff7a1a"))},mangorow(i,t,e){for(let n=0;n<2;n++)for(let s=0;s<4;s++){let r=Kt(t,n*8.5-4+e(),-.3,s*8-12+e()),o=nt(y("#34703a"),.85+e()*.3);zn(i,...r,2.4,.34,.24,y("#5f4a36")),Fn(i,r[0],r[1]+4,r[2],3.1,2.4,o,e);for(let a=0;a<9;a++){let l=e()*6.28,c=r[1]+2.4+e()*2.2,h=2.75,p=y(e()<.7?"#f6b52c":"#e8842a"),f=r[0]+Math.cos(l)*h,u=r[2]+Math.sin(l)*h;i.box({x:f,y:c,z:u,rx:1,rz:0},-.17,.17,0,.42,-.17,.17,p)}}},crates(i,t,e){for(let n=0;n<9;n++){let s=n%3*1.25-1.8,r=n<6?0:.62,o=(n<6?n/3|0:.5)*1-.5;i.box(t,s,s+1.1,r,r+.55,o,o+.85,y("#b98a52")),i.box(t,s+.08,s+1.02,r+.5,r+.63,o+.08,o+.77,y("#f6b52c"))}},deepmala(i,t,e){let n=y("#57524e");i.box(t,-2.4,2.4,-1,1.2,-2.4,2.4,nt(n,1.2)),zn(i,...Kt(t,0,1.2,0),12,1.5,.7,n);for(let s=0;s<6;s++)for(let r=0;r<8;r++){let o=r*.785,a=1.75-s*.14,l=Math.cos(o)*a,c=Math.sin(o)*a;i.box(t,l-.16,l+.16,2.6+s*1.75,2.85+s*1.75,c-.16,c+.16,y("#c9a45a"))}i.box(t,-.9,.9,13.2,13.7,-.9,.9,nt(n,1.2))},ghats(i,t,e){let n=y("#b5aca0");for(let s=0;s<8;s++)i.box(t,-9+s*1.15,9,-5,-2.6+s*.42,-19,19,nt(n,.8+s*.035));for(let s of[-15,15])i.box(t,-3,1,.4,4.4,s-2,s+2,y("#e9dcc0")),zi(i,t,-1,s,2.5,4.4,9.4,8,y("#e88a3c"));for(let s=0;s<14;s++){let r=e()*7|0,o=-8.4+r*1.15,a=-2.6+r*.42,l=(e()-.5)*32;i.box(t,o-.18,o+.18,a,a+1.3,l-.22,l+.22,y(tn(["#c8322e","#f2a81e","#f4f0e6","#2e7aae","#7a3a8a"],e))),i.box(t,o-.12,o+.12,a+1.32,a+1.6,l-.12,l+.12,y("#8a5a3a"))}for(let s of[-8,0,8])i.box(t,-9.6,-9.5,-3,3.2,s,s+.1,y("#6a4a2e")),i.box(t,-9.57,-9.53,2.3,3.2,s+.1,s+1.7,y("#f26a1b"))},cave(i,t,e){let n=y("#6a6656"),s=y("#1d1a15"),r=y("#a39a7e"),o=46,a=24;i.box(t,-16,10,-12,a,-o,o,n,y("#8e8a56")),i.box(t,-16,11.5,7.5,9,-o-2,o+2,nt(n,.8)),i.box(t,-18,7,a,a+9,-o*.7,o*.8,nt(n,1.1),y("#8e944e"));for(let l=0;l<5;l++){let c=(l-2)*17,h=l===2,p=h?7.4:5.4,f=h?13:6.6;if(i.box(t,10,10.1,0,f,c-p,c+p,s),h)for(let u=0;u<6;u++){let d=p*(1-u*u/30);i.box(t,10,10.14,f+u*.8,f+u*.8+.8,c-d*.8,c+d*.8,s)}for(let u=0;u<5;u++){let d=c-p+.6+u*(p*2-1.2)/4;i.box(t,10.1,11.6,0,f,d-.55,d+.55,r),i.box(t,10.1,11.9,f-.9,f,d-.95,d+.95,nt(r,.9))}i.box(t,10,12.2,f,f+1,c-p-.8,c+p+.8,nt(r,.95)),i.box(t,10,13.4,-1.5,0,c-p-1,c+p+1,nt(r,.8))}},mangrove(i,t,e){let n=nt(y(tn(["#3f6e42","#4d7c48","#356238"],e)),.85+e()*.3),s=-.35;for(let r=0;r<5;r++){let o=r*1.257,a=Math.cos(o),l=Math.sin(o),c=Kt(t,a*1.1,s-.3,l*1.1),h=Kt(t,a*.2,1,l*.2);i.tri(c,[h[0]+.1,h[1],h[2]],[h[0]-.1,h[1],h[2]],y("#5d4a36")),i.tri(c,[h[0]-.1,h[1],h[2]],[h[0]+.1,h[1],h[2]],y("#5d4a36"))}Fn(i,t.x,t.y+1.7,t.z,1.9+e(),1.2+e()*.5,n,e)},salt(i,t,e){for(let n=0;n<5;n++)zi(i,t,n%2*3.4-1.7,n*2.6-5,1.5+e()*.5,-.2,1.5+e()*.5,8,nt(y("#f2f4f3"),.92+e()*.08));i.box(t,-5,5,-.6,.05,-8,-7.6,y("#8d7d64")),i.box(t,-5,5,-.6,.05,7.6,8,y("#8d7d64"))},flamingo(i,t,e){for(let n=0;n<9;n++){let s=(e()-.5)*11,r=(e()-.5)*11,o=nt(y("#f3a1b0"),.9+e()*.15),a=e()<.5,l=y("#d9657c");i.box(t,s-.03,s+.03,-.4,.7,r-.06,r,l),i.box(t,s-.03,s+.03,-.4,.7,r+.1,r+.16,l),i.box(t,s-.16,s+.16,.65,1,r-.3,r+.32,o),i.box(t,s-.04,s+.04,a?.15:.95,a?.95:1.5,r-.42,r-.34,o),i.box(t,s-.05,s+.05,a?.1:1.42,a?.2:1.54,r-.6,r-.34,o)}},pylon(i,t,e){let n=y("#8b949c");for(let s of[-2.4,2.4])for(let r of[-2.4,2.4])for(let a=0;a<7;a++){let l=1-a/7*.86;i.box(t,s*l-.11,s*l+.11,a*4.2-1,a*4.2+3.5,r*l-.11,r*l+.11,n)}for(let s=1;s<7;s++){let r=2.4*(1-s/7*.86);for(let o of[-r,r])i.box(t,-r,r,s*4.2-.1,s*4.2+.1,o-.05,o+.05,n);for(let o of[-r,r])i.box(t,o-.05,o+.05,s*4.2-.1,s*4.2+.1,-r,r,n)}for(let s of[20,24,28])i.box(t,-5+(s-20)*.2,5-(s-20)*.2,s,s+.25,-.2,.2,n)},buffalo(i,t,e){ms.cow(i,t,e,"#33302f")},paddy(i,t,e){for(let n=0;n<4;n++){let s=.05+n*.35,r=n*4.6-9,o=nt(y("#7ccc54"),.9+e()*.2);i.box(t,r,r+4.4,s-2,s,-9,9,o),i.box(t,r-.25,r+.1,s-2,s+.2,-9,9,y("#5c7a3a"));for(let a=0;a<16;a++){let l=r+.5+e()*3.6,c=(e()-.5)*17;i.box(t,l-.1,l+.1,s,s+.45,c-.5,c+.5,nt(o,1.12))}}},fort(i,t,e){let n=y("#5f5a50"),s=26+e()*16,r=44,o=34,a=y("#8f8a58"),l=y("#6b6656"),c=(d,x,m)=>[[-d,m,-x*.5],[-d*.5,m,-x],[d*.5,m,-x],[d,m,-x*.5],[d,m,x*.5],[d*.5,m,x],[-d*.5,m,x],[-d,m,x*.5]].map(g=>Kt(t,...g)),h=c(r*2.3,o*2.6,-14).map(d=>t.gy?[d[0],t.gy(d)-3,d[2]]:d),p=c(r*1.2,o*1.2,s*.62),f=c(r,o,s);for(let d=0;d<8;d++){let x=(d+1)%8;i.quad(h[x],h[d],p[d],p[x],nt(a,.9+e()*.14)),i.quad(p[x],p[d],f[d],f[x],nt(l,.86+e()*.2))}for(let d=1;d<7;d++)i.up(f[0],f[d],f[d+1],f[0],nt(a,1.06));for(let d=0;d<8;d++){let x=(d+1)%8,m=f[d],g=f[x],A=Math.max(2,Math.round(Math.hypot(g[0]-m[0],g[2]-m[2])/3));for(let B=0;B<A;B++){let L=(B+.5)/A,F=Bt(m[0],g[0],L),T=Bt(m[2],g[2],L),b={x:F,y:m[1],z:T,rx:(g[0]-m[0])/Math.hypot(g[0]-m[0],g[2]-m[2]),rz:(g[2]-m[2])/Math.hypot(g[0]-m[0],g[2]-m[2]),c:t.c},w=Math.hypot(g[0]-m[0],g[2]-m[2])/A/2;$_(i,b,w,3.4+B%2*.9,.7,nt(n,.9+e()*.2))}zn(i,m[0],m[1]-3,m[2],9,3.4,2.9,nt(n,.95))}i.box(t,-.15,.15,s,s+13,-.15,.15,y("#4a4038"));let u=y("#ff7a1a");for(let d of[0,.05])i.quad(Kt(t,.1,s+12.8,d),Kt(t,.1,s+8.4,d),Kt(t,5.4,s+9,d),Kt(t,5.4,s+12.2,d),u,[0,1,0]);i.quad(Kt(t,5.4,s+12.2,0),Kt(t,5.4,s+9,0),Kt(t,.1,s+8.4,0),Kt(t,.1,s+12.8,0),u,[0,1,0]),i.box(t,8,14,s,s+4,-3,3,y("#8a8070")),i.gable(t,7.6,14.4,s+4,2,-3.4,3.4,y("#7a4a34"),y("#8a8070"))},sheep(i,t,e){for(let s=0;s<14;s++){let r=(e()-.5)*9,o=(e()-.5)*12,a=e()<.2?y("#4a4038"):nt(y("#ece4d4"),.88+e()*.14);i.box(t,r-.2,r+.2,.3,.8,o-.45,o+.4,a),i.box(t,r-.1,r+.1,.55,.95,o-.7,o-.45,nt(a,.8));for(let l of[-.13,.13])for(let c of[-.32,.28])i.box(t,r+l-.04,r+l+.04,-.1,.32,o+c-.04,o+c+.04,nt(a,.6))}let n=5.6;i.box(t,n-.22,n+.22,0,1.4,-.15,.15,y("#f2ede0")),i.box(t,n-.12,n+.12,1.42,1.66,-.12,.12,y("#8a5a3a")),i.box(t,n-.2,n+.2,1.62,1.84,-.2,.2,y("#c8322e")),i.box(t,n+.36,n+.41,0,1.9,-.02,.03,y("#6a5138"))},cane(i,t,e){let n=5+e()*3,s=8+e()*5,r=2.5+e()*.7;i.box(t,-n,n,-1.2,r*.55,-s,s,nt(y("#5f8f36"),.8));for(let o=-n;o<=n;o+=.95)for(let a=-s;a<=s;a+=1.25){let l=o+(e()-.5)*.5,c=a+(e()-.5)*.6,h=r+e()*.8,p=e()*3.14,f=Math.cos(p)*.55,u=Math.sin(p)*.55,d=nt(y("#7cb046"),.78+e()*.4),x=Kt(t,l,h,c),m=Kt(t,l+f,r*.5,c+u),g=Kt(t,l-f,r*.5,c-u);i.tri(m,x,g,d,[0,1,0]),i.tri(g,x,m,d,[0,1,0]),e()<.22&&i.box(t,l-.07,l+.07,h-.1,h+.7,c-.07,c+.07,y("#e2d8c2"))}},mill(i,t,e){let n=y("#c4c9cc");i.box(t,-10,10,-1,9,-26,10,n);for(let s=0;s<3;s++)i.gable(t,-10.5,10.5,9,3.4,-26+s*12,-14.4+s*12,y("#7a8894"),n);i.box(t,-6,6,-1,14,10,20,nt(n,.9)),zn(i,...Kt(t,0,-1,26),44,2.1,1.3,y("#b0654a")),zn(i,...Kt(t,0,36,26),3,1.62,1.5,y("#f0ece2"));for(let s=0;s<5;s++)Fn(i,...Kt(t,2+s*4,46+s*3.2,26+s*2),2.2+s*1.1,1.6+s*.7,y("#e2e4e4"),e);for(let s=0;s<3;s++)i.box(t,13,16,.6,2.8,-20+s*8,-14.6+s*8,y("#7a9a48")),i.box(t,13.2,15.8,-.2,.6,-20+s*8,-14.6+s*8,y("#3a3f45"))},banana(i,t,e){for(let n=0;n<7;n++){let s=n%3*2.6-2.6+e(),r=(n/3|0)*2.8-2.8+e(),o=1.7+e()*.9,a=Kt(t,s,o,r);zn(i,...Kt(t,s,-.2,r),o,.17,.13,y("#86935a"));for(let l=0;l<6;l++){let c=l*1.05+e(),h=Math.cos(c),p=Math.sin(c),f=nt(y("#62a84a"),.85+e()*.3),u=[a[0]+h*1.1,a[1]+.9,a[2]+p*1.1],d=[a[0]+h*2.1,a[1]+.1,a[2]+p*2.1],x=[u[0]-p*.35,u[1],u[2]+h*.35],m=[u[0]+p*.35,u[1],u[2]-h*.35];for(let g of[[a,x,m],[a,m,x],[x,d,m],[m,d,x]])i.tri(...g,f,[0,1,0])}}},bullock(i,t,e){for(let s of[-.75,.75]){let r=Kt(t,s,0,-2.6);ms.cow(i,{...t,x:r[0],y:r[1],z:r[2]},e,"#ece6da")}let n=y("#8a6238");i.box(t,-.9,.9,.95,1.1,-.6,2.2,n),i.box(t,-.95,-.88,1.1,1.7,-.6,2.2,n),i.box(t,.88,.95,1.1,1.7,-.6,2.2,n),i.box(t,-.06,.06,.95,1.06,-3,-.5,n),i.box(t,-.85,.85,1.1,2.2,-.4,2.1,y("#9ab45a"));for(let s of[-1.05,1.05])for(let r=0;r<8;r++){let o=r*.785,a=Kt(t,s,.8+Math.sin(o)*.75,.8+Math.cos(o)*.75),l=Kt(t,s,.8+Math.sin(o+.785)*.75,.8+Math.cos(o+.785)*.75),c=Kt(t,s,.8,.8);i.tri(a,l,c,n),i.tri(l,a,c,n)}},vine(i,t,e){let s=8+e()*5;for(let r=0;r<4;r++){let o=r*2.7-4;for(let a=-s;a<=s;a+=3.2)i.box(t,o-.06,o+.06,-.4,1.9,a-.06,a+.06,y("#8a7458"));for(let a=-s;a<s;a+=1.5){let l=1.72+e()*.2,c=nt(y("#5d9440"),.82+e()*.36);i.box(t,o-.85,o+.85,l-.25-e()*.35,l+.16,a,a+1.56,c,nt(c,1.1)),e()<.6&&i.box(t,o+(e()-.5)*.9-.1,o+(e()-.5)*.2+.22,1.05,1.45,a+.5,a+.75,y("#5d3268"))}}},onionshed(i,t,e){let n=y("#7a5c3c");i.box(t,-1.1,1.1,.5,2.1,-6,6,y("#cf7f72"));for(let s=-6;s<=6;s+=.6)for(let r of[-1.16,1.16])i.box(t,r-.05,r+.05,s%1.8<.05?-.4:.45,2.4,s-.06,s+.06,n);i.gable(t,-1.9,1.9,2.4,.8,-6.5,6.5,y("#a2a9ae"),n)},onionrow(i,t,e){for(let n=-5;n<=5;n+=1)for(let s=-7;s<=7;s+=1.15){if(e()<.15)continue;let r=nt(y("#6f9c52"),.85+e()*.35),o=Kt(t,n,.48+e()*.15,s),a=Kt(t,n,-.1,s-.3),l=Kt(t,n,-.1,s+.3);i.tri(o,a,l,r,[0,1,0]),i.tri(o,l,a,r,[0,1,0])}},laterite(i,t,e){let n=y("#a8522e"),s=9+e()*8;for(let r=-s;r<s;r+=1.2)i.box(t,-.28,.28,-.8,1+e()*.16,r,r+1.14,nt(n,.84+e()*.3))},cotton(i,t,e){for(let n=-6;n<=6;n+=1.7)for(let s=-9;s<=9;s+=1.35){let r=nt(y("#6c8a40"),.8+e()*.4),o=n+(e()-.5)*.3,a=s+(e()-.5)*.3,l=.62,c=.95+e()*.3;for(let h=0;h<4;h++){let p=h*1.571+.5,f=p+1.571;i.tri(Kt(t,o+Math.cos(f)*l,.1,a+Math.sin(f)*l),Kt(t,o+Math.cos(p)*l,.1,a+Math.sin(p)*l),Kt(t,o,c,a),nt(r,.85+h*.08))}for(let h=0;h<3;h++){let p=e()*6.28,f=.4+e()*.45,u=.4*(1-f*.4),d=.13,x=o+Math.cos(p)*u,m=a+Math.sin(p)*u,g=[1,1,.97];i.tri(Kt(t,x-d,f,m+d),Kt(t,x+d,f,m+d),Kt(t,x,f+.26,m),g,[0,1,0]),i.tri(Kt(t,x+d,f,m-d),Kt(t,x-d,f,m-d),Kt(t,x,f+.26,m),g,[0,1,0]),i.tri(Kt(t,x+d,f,m+d),Kt(t,x+d,f,m-d),Kt(t,x,f+.26,m),g,[0,1,0]),i.tri(Kt(t,x-d,f,m-d),Kt(t,x-d,f,m+d),Kt(t,x,f+.26,m),g,[0,1,0])}}},factory(i,t,e){let n=y(tn(["#8fa9bd","#c5c9c6","#b88a70","#9fb0a2"],e)),s=16+e()*16,r=10+e()*5;i.box(t,-r,r,-2,6.4,-s,s,n,nt(n,.85));let o=Math.round(s/4),a=2*s/o;for(let l=0;l<o;l++){let c=-s+l*a,h=Kt(t,-r,6.4,c),p=Kt(t,r,6.4,c),f=Kt(t,r,9.2,c),u=Kt(t,-r,9.2,c),d=Kt(t,-r,6.4,c+a),x=Kt(t,r,6.4,c+a),m=y("#9cc4d8"),g=nt(y("#d5dadd"),.95);i.quad(p,h,u,f,m),i.up(u,f,x,d,g),i.tri(h,d,u,n),i.tri(x,p,f,n)}for(let l of[-r-.04,r+.04])i.box(t,l-.03,l+.03,3.6,4.9,-s+1.5,s-1.5,y("#33506a")),i.box(t,l-.05,l+.05,0,3,-2.2,2.2,y("#4c535b"));e()<.5&&zn(i,...Kt(t,r-2,6,s-4),11,.6,.5,y("#c9ced2"))},wtank(i,t,e){let n=y("#d9dddd");for(let s of[-2.6,2.6])for(let r of[-2.6,2.6])i.box(t,s-.25,s+.25,-2,16,r-.25,r+.25,nt(n,.85));for(let s of[5,10.5])for(let r of[-2.6,2.6])i.box(t,-2.6,2.6,s,s+.3,r-.12,r+.12,nt(n,.85)),i.box(t,r-.12,r+.12,s,s+.3,-2.6,2.6,nt(n,.85));zn(i,...Kt(t,0,16,0),5.5,4.2,4.4,n),zi(i,t,0,0,4.6,21.5,23.2,10,nt(n,.92)),zn(i,...Kt(t,0,18,0),1.3,4.36,4.4,y("#2a6fb0"))},cow(i,t,e,n){n=y(n||tn(["#efe9dc","#c9a27a","#6a4a34","#e6dccb"],e));let s=nt(n,.8);i.box(t,-.32,.32,.75,1.4,-.95,.85,n);for(let o of[-.22,.22])for(let a of[-.8,.7])i.box(t,o-.08,o+.08,-.1,.78,a-.08,a+.08,s);let r=e()<.5;i.box(t,-.17,.17,r?.35:1.15,r?.75:1.6,-1.5,-.95,n);for(let o of[-.2,.2])i.box(t,o-.04,o+.04,r?.7:1.58,r?.95:1.85,-1.12,-1.02,s)},camel(i,t,e){let n=y("#b58a55"),s=nt(n,.8);i.box(t,-.4,.4,1.5,2.3,-1.2,1.1,n),zi(i,t,0,0,.75,2.2,3.1,6,n);for(let r of[-.28,.28])for(let o of[-1,.9])i.box(t,r-.09,r+.09,-.1,1.6,o-.09,o+.09,s);i.box(t,-.16,.16,1.9,3.1,-1.75,-1.35,n),i.box(t,-.17,.17,2.9,3.25,-2.3,-1.4,n)},rock(i,t,e,n){let s=.7+e()*2.2;Fn(i,t.x,t.y+s*.2,t.z,s*(1+e()*.5),s*.75,nt(y(n||"#857d6e"),.85+e()*.3),e)},turbine(i,t,e){let n=y("#eef1f3"),s=62;for(let r=0;r<8;r++){let o=r/8*6.2832,a=(r+1)/8*6.2832,l=(c,h,p)=>Kt(t,Math.cos(c)*h,p,Math.sin(c)*h);i.quad(l(o,2,-2),l(o,1.1,s),l(a,1.1,s),l(a,2,-2),n)}i.box(t,-1.3,1.3,s-.4,s+2.2,-3.4,3,n),t.c.T.push([t,e()*2])},rotor(i){let t=y("#eef1f3");for(let e=0;e<3;e++){let n=e*2.0944,s=Math.cos(n),r=Math.sin(n),o=(a,l,c)=>[s*a-r*l,r*a+s*l,c];for(let a of[-3.9,-3.6]){let l=[o(0,-1,a),o(9,-1.6,a),o(29,-.2,a),o(29,.2,a),o(0,1,a)];for(let c=1;c<4;c++)a<-3.7?i.tri(l[0],l[c+1],l[c],t):i.tri(l[0],l[c],l[c+1],t)}}},temple(i,t,e){let n=y(tn(["#f0e6d2","#e8b87a","#efe0c8"],e));i.box(t,-4,4,-1,.8,-5,5,nt(n,.85)),i.box(t,-2.6,2.6,.8,4,-3.4,3.4,n);for(let s=0;s<6;s++){let r=2.5*(1-s*s*.024);i.box(t,-r,r,4+s*1.3,5.3+s*1.3,-r+.8,r+.8,nt(n,s%2?.9:1))}i.box(t,-.35,.35,11.8,12.9,.45,1.15,y("#d8a52e")),i.box(t,-.05,.05,12.9,16,.75,.85,y("#8a6a3a")),i.box(t,.05,1.6,14.9,15.9,.78,.82,y("#e8731f"))},gopuram(i,t,e){let n=["#d9a55a","#4f9aa0","#c8604a","#e2c06a","#6a9a5a"];i.box(t,-7,7,-1,4.5,-4.6,4.6,y("#cbb594"));for(let s=0;s<7;s++){let r=6.2-s*.62,o=3.9-s*.36,a=4.5+s*2.3;i.box(t,-r,r,a,a+1.9,-o,o,y(n[s%5])),i.box(t,-r-.25,r+.25,a+1.9,a+2.3,-o-.25,o+.25,y("#efe2c6"))}i.box(t,-2.3,2.3,20.6,22.4,-1.2,1.2,y("#c8604a"));for(let s of[-1.6,-.5,.5,1.6])i.box(t,s-.14,s+.14,22.4,23.6,-.14,.14,y("#e0b23a"))},dome(i,t,e){let n=y("#f6f4ee"),s=(r,o,a)=>Kt(t,r,o,a);i.box(t,-7,7,-1,6,-7,7,n),i.box(t,-7.4,7.4,6,6.6,-7.4,7.4,nt(n,.93));for(let[r,o,a]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){let l=s(r,6.6+a*.5,o),c=y(a>2?"#e5b73b":"#f6f4ee");Fn(i,l[0],l[1]+a*.35,l[2],a,a*.95,c,()=>.53),zi(i,t,r,o,a*.2,6.6+a*1.5,6.6+a*2.4,5,y("#d8a52e"))}i.box(t,11.9,12.1,-1,19,-.1,.1,y("#e8731f")),i.box(t,12.1,14,17,18.6,-.04,.04,y("#e8731f"))},church(i,t,e){let n=y("#f7f3ea");i.box(t,-4,4,-1,6,-8,8,n),i.gable(t,-4.5,4.5,6,3.2,-8.4,8.4,y("#b4502e"),n),i.box(t,-2,2,-1,12,-10.5,-7.5,n),zi(i,t,0,-9,2.7,12,17,4,y("#b4502e")),i.box(t,-.1,.1,16.8,19,-9.1,-8.9,n),i.box(t,-.65,.65,17.9,18.1,-9.1,-8.9,n)},taj(i,t){let e=y("#f6f1e7"),n=nt(e,.9);i.box(t,-48,48,-2,6,-48,48,n),i.box(t,-28,28,6,30,-28,28,e);let s=28.1;for(let[o,a,l]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){let c=l>10&&o?17:6;i.box(t,o-a/2,o+a/2,c,l+6,-s,s,y("#a9a08f")),i.box(t,-s,s,c,l+6,o-a/2,o+a/2,y("#a9a08f"))}let r=(o,a,l,c,h)=>{let p=l*.92,f=c;for(let u=1;u<=8;u++){let d=u/8,x=l*(u<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((d-.25)/.75,2)))*1.04),m=c+l*2*d;for(let g=0;g<h;g++){let A=g/h*6.2832,B=(g+1)/h*6.2832,L=(T,b,w)=>Kt(t,o+Math.cos(T)*b,w,a+Math.sin(T)*b),F=T=>[Math.cos(T)*.8,.5,Math.sin(T)*.8];i.squad(L(A,p,f),L(A,x,m),L(B,x,m),L(B,p,f),F(A),F(A),F(B),F(B),e)}p=x,f=m}zi(i,t,o,a,l*.06,c+l*1.95,c+l*2.6,5,y("#c79a3a"))};i.box(t,-12,12,30,33,-12,12,e),r(0,0,13,33,20);for(let o of[-18,18])for(let a of[-18,18])r(o,a,5,30,10);for(let o of[-45,45])for(let a of[-45,45]){for(let l=0;l<8;l++){let c=l/8*6.2832,h=(l+1)/8*6.2832,p=(f,u,d)=>Kt(t,o+Math.cos(f)*u,d,a+Math.sin(f)*u);i.quad(p(c,2.6,6),p(c,1.9,44),p(h,1.9,44),p(h,2.6,6),e)}r(o,a,2.4,44,8)}}};Object.assign(ms,{tearow(i,t,e){for(let n=0;n<6;n++){let s=n*2-5;for(let r=-11;r<11;r+=1.8){let o=nt(y("#4f9a3a"),.85+e()*.32);i.box(t,s-.72,s+.72,-.8,.72+e()*.16,r,r+1.62,nt(o,.8),o)}}if(e()<.5)for(let n=0;n<3;n++){let s=Is(t,(n-1)*2+1-0,0,(e()-.5)*14);os(i,{...t,...s},e)}},teafac(i,t,e){let n=y("#e8e4d6");i.box(t,-8,8,-2,9,-20,20,n),i.gable(t,-8.8,8.8,9,3.6,-20.8,20.8,y("#4f8a6e"),n);for(let s of[-8.05,8.05])for(let r of[1,5])for(let o=-18;o<18;o+=3)i.box(t,s-.05,s+.05,r,r+2.2,o,o+2,y("#42525c"));zn(i,...Kt(t,5,9,-15),9,.8,.6,y("#9a5a42"))},sholawood(i,t,e){for(let n=0;n<11;n++){let s=e()*6.28,r=Math.sqrt(e())*10,o=Kt(t,Math.cos(s)*r,-.4,Math.sin(s)*r),a=nt(y(tn(["#2c5a34","#36683a","#285030"],e)),.9+e()*.25),l=2.2+e()*2;zn(i,...o,l+.5,.3,.2,y("#5b4a38")),Fn(i,o[0],o[1]+l+1.4,o[2],3+e(),2.2+e()*.8,a,e)}},toda(i,t,e){let s=y("#b08e54"),r=2.6;for(let o=0;o<8;o++){let a=o/8*Math.PI,l=(o+1)/8*Math.PI;i.quad(Kt(t,-Math.cos(a)*r,Math.sin(a)*r-.2,3),Kt(t,-Math.cos(l)*r,Math.sin(l)*r-.2,3),Kt(t,-Math.cos(l)*r,Math.sin(l)*r-.2,-3),Kt(t,-Math.cos(a)*r,Math.sin(a)*r-.2,-3),nt(s,o%2?.92:1));for(let c of[1,-1]){let h=Kt(t,0,-.2,c*2.8),p=Kt(t,-Math.cos(a)*r,Math.sin(a)*r-.2,c*2.8),f=Kt(t,-Math.cos(l)*r,Math.sin(l)*r-.2,c*2.8);c>0?i.tri(h,f,p,y("#7a5a3a")):i.tri(h,p,f,y("#7a5a3a"))}}i.box(t,-.45,.45,-.2,.9,2.7,2.86,y("#1e1610"))},hutk(i,t,e){let n=y("#8a5a34");i.box(t,-3.4,3.4,-2.5,2.6,-4.4,4.4,y("#9a9286")),i.box(t,-4.2,4.2,2.6,5,-5.2,5.2,n);for(let s of[-4.24,4.24])for(let r=-4.4;r<4.6;r+=1.8)i.box(t,s-.05,s+.05,3.1,4.4,r,r+1,y("#2c221a"));i.gable(t,-5,5,5,2.7,-6,6,y("#5e6870"),n)},flags(i,t,e){let n=["#2f6fc0","#f4f4f0","#d8423a","#3e9a4e","#f0c83a"];for(let s=0;s<3;s++){let r=s*3-3;for(let o of[-9,9])i.box(t,r-.08,r+.08,-1,6.4,o-.08,o+.08,y("#6a5a48"));for(let o=0;o<16;o++){let a=(o+.5)/16,l=a*18-9,c=6.2-2.2*Math.sin(a*Math.PI);i.box(t,r-.03,r+.03,c-.75,c,l-.42,l+.42,y(n[(o+s)%5]))}}i.box(t,5,8,-1,1.4,-1.5,1.5,y("#f2efe6")),zi(i,t,6.5,0,1.3,1.4,4.2,8,y("#f2efe6")),zi(i,t,6.5,0,.4,4,5.8,6,y("#d8a52e"))},terrace(i,t,e){for(let n=0;n<6;n++){let s=.1+n*1.15,r=n*4.4-11,o=nt(y(tn(["#8ec05a","#c8c25a","#6fa84a","#b0903e"],e)),.92+e()*.14);i.box(t,r,r+4.6,s-4,s,-16+n,16-n,y("#7a6a50"),o)}},niger(i,t,e){i.box(t,-9,9,-1,.18,-12,12,y("#6e9a3e"));for(let n=0;n<150;n++){let s=(e()-.5)*17.6,r=(e()-.5)*23.6,o=.5+e()*.45,a=.3+e()*.25;i.up(Kt(t,s-a,o,r-a),Kt(t,s+a,o,r-a),Kt(t,s+a,o,r+a),Kt(t,s-a,o,r+a),nt(y("#f6c81e"),.9+e()*.16))}},boulders(i,t,e){let n=9+(e()*7|0);for(let s=0;s<n;s++){let r=s<n*.55?0:s<n*.85?1:2,o=e()*6.28,a=[9,5,1.6][r]*Math.sqrt(e()),l=[4.2,3.3,2.4][r]*(.7+e()*.6),c=Kt(t,Math.cos(o)*a,[1.2,5.6,9.4][r],Math.sin(o)*a);Fn(i,c[0],c[1],c[2],l*1.15,l,nt(y(tn(["#b8906c","#c89e78","#a8805e"],e)),.9+e()*.2),e)}},mandapa(i,t,e){let n=y("#b89470");i.box(t,-6,6,-1.5,1,-9,9,nt(n,.85));for(let s of[-5,-1.7,1.7,5])for(let r=-8;r<=8;r+=3.2)i.box(t,s-.36,s+.36,1,4.8,r-.36,r+.36,n);i.box(t,-6.4,6.4,4.8,5.6,-9.4,9.4,nt(n,1.06));for(let s=0;s<5;s++){let r=3-s*.5;i.box(t,-r,r,5.6+s*1.5,7.1+s*1.5,-r,r,nt(n,s%2?.9:1))}},monolith(i,t,e){for(let n=0;n<5;n++){let s=[2.6,4,6.2,3.6,2.2][n];i.box(t,-.35,.35,-1,s,n*1.5-3.6,n*1.5-2.6,nt(y("#747a74"),.85+e()*.25))}i.box(t,1,2.6,.3,.75,-2.4,1.4,y("#7e857c")),i.box(t,1.3,1.6,-.6,.3,-2,1,y("#6e746e"))},l71mum(i,t,e){let n=y("#c8a874"),s=y("#6a7a74");i.box(t,-9,9,-2,15,-34,34,n),i.gable(t,-9.6,9.6,15,4,-34.6,34.6,y("#8a4a34"),n);for(let r of[-31,31,0]){let o=r?22:27,a=r?4.4:6.4;i.box(t,-10,10,-2,o,r-a,r+a,nt(n,1.05)),r?zi(i,t,0,r,a*1.2,o,o+9,6,s):(Fn(i,...Kt(t,0,o+1,0),7,8,s,()=>.5),zi(i,t,0,0,.6,o+8,o+15,5,s))}for(let r of[-9.05,9.05])for(let o=-26;o<=26;o+=3.4)if(Math.abs(o)>7)for(let a of[1.5,7,11.4])i.box(t,r-.04,r+.04,a,a+2.9,o-.95,o+.95,y("#efe0be")),i.box(t,r-.07,r+.07,a,a+2.4,o-.6,o+.6,y("#34343a"))},l71del(i,t,e){let n=y("#b8583e"),s=y("#f2e8d6");i.box(t,-20,20,-2,2.6,-20,20,nt(n,.85)),i.box(t,-12,12,2.6,14,-12,12,n);for(let r of[1,-1])for(let o of[-8,0,8]){let a=o?2:3,l=o?9:12;i.box(t,o-a,o+a,2.6,l,r*12.02-.08,r*12.02+.08,s),i.box(t,r*12.02-.08,r*12.02+.08,2.6,l,o-a,o+a,s),i.box(t,o-a*.6,o+a*.6,2.6,l-1.6,r*12.1-.08,r*12.1+.08,y("#5a2a20")),i.box(t,r*12.1-.08,r*12.1+.08,2.6,l-1.6,o-a*.6,o+a*.6,y("#5a2a20"))}i.box(t,-6.4,6.4,14,17.4,-6.4,6.4,s),Fn(i,...Kt(t,0,20.4,0),7,8,s,()=>.5),zi(i,t,0,0,.4,27,32,5,y("#d8a52e"));for(let r of[-9.4,9.4])for(let o of[-9.4,9.4])i.box(t,r-1.6,r+1.6,14,16.4,o-1.6,o+1.6,n),Fn(i,...Kt(t,r,16.9,o),2,2,s,()=>.5)},l71jai(i,t,e){let n=y("#d8826a"),s=y("#fbe6d8");for(let r=0;r<5;r++){let o=22-r*3.8;i.box(t,-3.6+r*.3,3.6-r*.3,r*4.4-(r?0:2),(r+1)*4.4,-o,o,n),i.box(t,-3.8+r*.3,3.8-r*.3,(r+1)*4.4-.4,(r+1)*4.4,-o,o,s);for(let a of[1,-1])for(let l=-o+1.6;l<o-1;l+=3.2){let c=a*(3.6-r*.3);i.box(t,Math.min(c,c+a*.8),Math.max(c,c+a*.8),r*4.4+.9,r*4.4+3.3,l-.95,l+.95,s),i.box(t,Math.min(c,c+a*.86),Math.max(c,c+a*.86),r*4.4+1.3,r*4.4+2.8,l-.5,l+.5,y("#6a2e28"))}}for(let r of[-5,0,5])Fn(i,...Kt(t,0,22.6,r),1.6,1.7,s,()=>.5)},l71kol(i,t,e){let n=y("#f4f0e6"),s=nt(n,.88);i.box(t,-13,13,-2,2,-32,32,s),i.box(t,-10,10,2,14,-28,28,n);for(let r of[-10.3,10.3])for(let o=-26;o<=26;o+=3.2)i.box(t,r-.35,r+.35,2,12.6,o-.45,o+.45,nt(n,1.04));for(let r of[-10.06,10.06])for(let o=-24.4;o<=25;o+=3.2)i.box(t,r-.03,r+.03,3.4,10,o-.8,o+.8,y("#5a6670"));i.box(t,-7,7,14,19,-7,7,n),Fn(i,...Kt(t,0,22,0),7.6,8.6,n,()=>.5),zi(i,t,0,0,.7,29.5,35,5,s);for(let r of[-25,25])i.box(t,-4,4,14,18,r-3,r+3,n),Fn(i,...Kt(t,0,19,r),3.4,3.6,n,()=>.5)},l71blr(i,t,e){for(let[n,s,r]of[[-15,46,"#5e8fac"],[4,66,"#7fb0c4"],[21,38,"#4f7f98"]]){let o=y(r);i.box(t,-9,9,-2,s,n-7.4,n+7.4,o);for(let a=3.6;a<s;a+=3.6)i.box(t,-9.1,9.1,a,a+.5,n-7.5,n+7.5,nt(o,1.25));i.box(t,-6,6,s,s+4,n-4,n+4,nt(o,.8))}},l71hyd(i,t,e){let n=y("#e6d4ac"),s=y("#c8b488");i.box(t,-9,9,11,19,-9,9,n),i.box(t,-9.6,9.6,18.6,19.4,-9.6,9.6,s);for(let r of[-9,9])for(let o of[-9,9]){let a=Kt(t,r,-2,o);zn(i,...a,40,2.1,1.6,n);for(let l of[12,20,29])i.box(t,r-2.7,r+2.7,l,l+.8,o-2.7,o+2.7,s);Fn(i,...Kt(t,r,39,o),2,2.8,n,()=>.5),zi(i,t,r,o,.3,41,45,4,s)}for(let r of[1,-1])for(let o of[-6.6,6.6])i.box(t,o-1.2,o+1.2,-2,11,r*9-.8,r*9+.8,n),i.box(t,r*9-.8,r*9+.8,-2,11,o-1.2,o+1.2,n)},l71baz(i,t,e){let n=y("#d8b888");i.box(t,-2.6,2.6,-2,19,-2.6,2.6,n),i.box(t,-3.2,3.2,19,19.8,-3.2,3.2,nt(n,.85));for(let s of[1,-1])i.box(t,-1.7,1.7,14,17.4,s*2.62-.06,s*2.62+.06,y("#f6f2e6")),i.box(t,s*2.62-.06,s*2.62+.06,14,17.4,-1.7,1.7,y("#f6f2e6")),i.box(t,-.12,.12,15.6,17,s*2.7-.06,s*2.7+.06,y("#22242a")),i.box(t,s*2.7-.06,s*2.7+.06,15.6,17,-.12,.12,y("#22242a"));zi(i,t,0,0,4.2,19.8,25,4,y("#a8482e"))}});var S0={mum:{w:["#c9b48c","#b8a07a","#d8c8a4","#a89c8a","#c4a06c"],t:"#f2e8d2",f:[3,5],k:"arch",r:"tile",bal:1,lm:"l71mum"},sub:{w:["#e4e0d6","#c8d2d8","#d8c4b4","#b8c4c8","#e8d8bc"],t:"#8fa0ac",f:[8,18],k:"sq",r:"flat",low:.45},pun:{w:["#e2c6a0","#d8a878","#eadfc8","#c98a64","#e8d2b8"],t:"#8a5a34",f:[4,8],k:"sq",r:"flat",bal:1,lm:"wada"},del:{w:["#b8664a","#d8c4a0","#c47a58","#e2d4bc","#a85a42"],t:"#f0e2c8",f:[2,4],k:"arch",r:"chh",lm:"l71del"},jai:{w:["#d98e72","#e09c80","#cf8266","#e6aa8c","#d88a6a"],t:"#fbede0",f:[2,4],k:"jhar",r:"chh",lm:"l71jai"},kol:{w:["#e2c468","#d8b050","#c8886a","#e8d8a8","#d0a058"],t:"#fbf4e0",f:[3,4],k:"shut",r:"para",bal:1,cl:1,lm:"l71kol"},blr:{w:["#7fa6bc","#9cb8c6","#6a93ac","#d8dcd8","#88aeb8"],t:"#dde8ec",f:[6,14],k:"glass",r:"flat",lm:"l71blr"},che:{w:["#8ec4bc","#f0c8a0","#e8a8a0","#b8d0e4","#f2dc98"],t:"#ffffff",f:[2,4],k:"sq",r:"flat",bal:1,lm:"gopuram"},hyd:{w:["#e6dac2","#d8c8aa","#f0e8d8","#c8b490","#dccdb0"],t:"#fffaee",f:[3,6],k:"arch",r:"para",lm:"l71hyd"},baz:{w:["#e8c890","#a8c8b8","#e4b0a0","#d8d0b8","#c8b8d8"],t:"#8a6a4a",f:[1,3],k:"sq",r:"tile",lm:"l71baz"}};function w0(i,t,e,n,s,r,o,a,l,c){let h=(F,T)=>n>0?[F,T]:[-T,-F],p=-n,f=y(a.t),u=y(tn(a.w,l)),d=y("#38404a"),x=(F,T,b,w,$,q)=>{let O=-n*F,N=(G,M)=>Kt(e,O,G,M);p>0?i.quad(N(T,$),N(T,w),N(b,w),N(b,$),q):i.quad(N(T,w),N(T,$),N(b,$),N(b,w),q)};if(a.low&&!c&&l()<a.low){for(let F=-s/2;F<s/2-1;F+=4.2){let T=2.6+l()*2.4,b=l()*1.4;i.box(e,...h(b,b+6),-1.5,T,F,F+4,y(tn(["#b87858","#8fa49c","#c8a878","#a88878"],l))),i.box(e,...h(b-.6,b+6.4),T,T+.16,F-.2,F+4.3,y(tn(["#2f78c0","#2f78c0","#8e8478","#3a86c8"],l))),Yi(t,e,-n*(-b+.03),p,.9,2,F+1,F+2.3,l()<.7?1:.2)}return}let m=c?3.6:0,g=m+(o-(c?1:0))*3.2,A=a.k==="glass",B=Math.max(2,Math.round(s/(A?3.4:3))),L=s/B;i.box(e,...h(0,r),-2,g,-s/2,s/2,u,nt(u,.8));for(let F=c?1:0;F<o;F++){let T=c?m+(F-1)*3.2:F*3.2;if(A){x(.05,T+.7,T+3.05,-s/2+.2,s/2-.2,y(F%2?"#4f7f9a":"#5e90ac"));for(let b=0;b<B;b++)l()<.5&&Yi(t,e,-n*.09,p,T+.9,T+2.8,-s/2+b*L+.2,-s/2+(b+1)*L-.2,.8);continue}i.box(e,...h(-.22,0),T+3.02,T+3.2,-s/2-.15,s/2+.15,f);for(let b=0;b<B;b++){let w=-s/2+(b+.5)*L,$=a.k==="jhar"?.95:.66;a.k==="jhar"?(i.box(e,...h(-.7,0),T+.6,T+2.5,w-$,w+$,f),i.gable(Is(e,-n*.35,0,w),-.5,.5,T+2.5,.55,-$,$,f,f)):a.k==="arch"?(x(.05,T+.7,T+2.45,w-.9,w+.9,f),x(.05,T+2.45,T+2.8,w-.5,w+.5,f)):a.k==="shut"&&(x(.06,T+.7,T+2.4,w-1.15,w-.68,y("#2f6e4a")),x(.06,T+.7,T+2.4,w+.68,w+1.15,y("#2f6e4a")));let q=a.k==="jhar"?.74:.09;x(q,T+.85,T+2.35,w-$*.72,w+$*.72,d),l()<.62&&Yi(t,e,-n*(q+.03),p,T+.85,T+2.35,w-$*.72,w+$*.72,1),!c&&l()<.16&&i.box(e,...h(-.55,0),T+.5,T+1.1,w+.75,w+1.45,y("#dde2e2"))}if(a.bal&&F&&l()<.6){i.box(e,...h(-1.1,0),T-.02,T+.12,-s/2+.4,s/2-.4,nt(u,.85)),i.box(e,...h(-1.12,-1.04),T+.95,T+1.05,-s/2+.4,s/2-.4,y(a.cl?"#3a4a44":"#7a5438"));for(let b=-s/2+.4;b<s/2-.3;b+=1.1)i.box(e,...h(-1.12,-1.04),T+.1,T+1,b-.03,b+.03,y(a.cl?"#3a4a44":"#7a5438"));if(!c)for(let b=-s/2+1;b<s/2-1.4;b+=1.5)l()<.6&&x(1.16,T+.1,T+1,b,b+1,y(tn(["#e05a4a","#f2c84a","#4a8ac8","#f4f0e8","#5aa06a"],l)))}}if(a.cl&&c)for(let F=0;F<=B;F++)i.box(e,...h(-1.3,-.95),0,g,-s/2+F*L-.17,-s/2+F*L+.17,f);if(a.r==="tile"){let F=s/2+.4,T=Kt(e,-n*.7,g,F),b=Kt(e,-n*.7,g,-F),w=Kt(e,n*r/2,g+2.7,-F),$=Kt(e,n*r/2,g+2.7,F),q=Kt(e,n*(r+.6),g,F),O=Kt(e,n*(r+.6),g,-F),N=y(tn(["#a8482e","#9a4a35","#b0583a"],l));i.up(T,b,w,$,N),i.up(q,O,w,$,nt(N,.9));for(let[G,M,C]of[[T,q,$],[b,O,w]])i.tri(G,M,C,u),i.tri(M,G,C,u)}else if(i.box(e,...h(-.25,r+.2),g,g+.5,-s/2-.2,s/2+.2,f),a.r==="chh")for(let F of[-s*.38,0,s*.38]){let T=F?.9:1.4,b=Kt(e,n*1.7,g+.5+T*2,F);for(let w of[-T,T])for(let $ of[-T,T])i.box(Is(e,n*1.7,0,F),w-.12,w+.12,g+.5,g+.5+T*1.8,$-.12,$+.12,u);i.box(Is(e,n*1.7,0,F),-T-.25,T+.25,g+.5+T*1.8,g+.7+T*1.8,-T-.25,T+.25,f),Fn(i,b[0],b[1]+T*.35,b[2],T*1.05,T*.95,f,()=>.5)}else if(a.r==="para"){i.box(e,...h(-.2,.1),g+1.3,g+1.5,-s/2-.2,s/2+.2,f);for(let F=-s/2;F<=s/2;F+=1.2)i.box(e,...h(-.15,.05),g+.5,g+1.3,F-.12,F+.12,f)}else i.box(e,...h(r*.4,r*.4+3),g+.5,g+3,-1.6,1.6,nt(u,.9)),i.box(e,...h(1.4,2.8),g+.5,g+2,s*.2,s*.2+1.4,y("#1f242a"));if(c)for(let F=-s/2+.3;F+2.8<s/2+.2;F+=3.2)Yi(t,e,-n*.05,p,.25,2.5,F,F+2.8,l()<.8?1:.2),x(.03,.2,2.55,F,F+2.8,y("#4a4238")),i.box(e,...h(-1.1,0),2.72,2.84,F-.1,F+2.9,y(tn(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],l))),i.box(e,...h(-.14,0),2.9,3.55,F,F+2.8,y(a.k==="jhar"?"#fbede0":tn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],l))),a.k==="jhar"&&x(.17,3.12,3.34,F+.5,F+2.3,y("#8a3a2a"));else for(let F of[-s*.36,s*.3])i.box(e,...h(-.16,0),-1,g,F-.08,F+.08,y("#6e6458"))}function A0(i,t,e){let n=e(),s=y(tn(["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520"],e)),r=y("#15181c"),o=y("#27313d");if(n<.34){let a=y("#e9c21d"),l=y("#2c7a3a");i.box(t,-1.25,1.2,.35,1,-.62,.62,l),i.box(t,-1.2,.75,1,1.72,-.6,.6,a),i.box(t,.72,1.05,1.02,1.6,-.5,.5,o),i.box(t,-1,.5,1.12,1.6,-.62,.62,o);for(let[c,h]of[[-.8,.5],[-.8,-.5],[1,0]])i.box(t,c-.24,c+.24,0,.48,h-.07,h+.07,r)}else if(n<.8){i.box(t,-2,2,.35,.95,-.82,.82,s),i.box(t,-1.35,.95,.95,1.48,-.72,.72,o,s);for(let a of[-1.3,1.3])for(let l of[-.75,.75])i.box(t,a-.32,a+.32,0,.64,l-.1,l+.1,r)}else{i.box(t,-3.4,1.6,.8,2.7,-1.1,1.1,s),i.box(t,1.7,3.2,.6,2.4,-1.05,1.05,y("#d97a1e")),i.box(t,3.2,3.23,1.5,2.2,-.95,.95,o);for(let a of[-2.5,2.4])for(let l of[-.95,.95])i.box(t,a-.48,a+.48,0,.95,l-.14,l+.14,r)}}var ti=["#d8574a","#3f7fb8","#e0a63a","#5a9a5a","#f0ece2","#8a5aa0","#2f3e52","#d47aa0","#4aa7a0"],Ni=["#8a5a3a","#a06c48","#6f4730"];function os(i,t,e){let n=.92+e()*.14;i.box(t,-.17,.17,0,.82*n,-.11,.11,y(tn(["#2b3240","#3d3a36","#4a5568","#6a3a4a"],e))),i.box(t,-.23,.23,.8*n,1.42*n,-.14,.14,y(tn(ti,e))),i.box(t,-.11,.11,1.44*n,1.7*n,-.11,.11,y(tn(Ni,e)),y("#1c1a1a")),e()<.4&&i.box(t,.3,.62,0,.6,-.16,.16,y(tn(["#2f4a6a","#7a3434","#333333"],e)))}function Ls(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new na(n);return s.colorSpace=wi,s}var K_=()=>{let i=Ls(256,256,t=>{let e=Hh(7);t.fillStyle="#8c857c",t.fillRect(0,0,256,256);for(let n=0;n<5200;n++){let s=90+e()*95|0;t.fillStyle=`rgb(${s+8},${s+3},${s-4})`,t.fillRect(e()*256,e()*256,2+e()*3,2+e()*3)}for(let n=0;n<4;n++){let s=n*64+18;t.fillStyle="rgba(30,26,22,.35)",t.fillRect(38,s-2,180,32),t.fillStyle="#bdb8ae",t.fillRect(40,s,176,26),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(40,s,176,4),t.fillStyle="#4c463f";for(let r of[74,170])t.fillRect(r-2,s+6,14,13)}});return i.wrapS=i.wrapT=Yo,i},T0=(i,t)=>Ls(768,128,e=>{e.fillStyle="#d8d0be",e.fillRect(0,0,768,128),e.strokeStyle="#4a4438",e.lineWidth=6,e.strokeRect(8,8,752,112),e.fillStyle="#2b2720",e.textAlign="center",e.textBaseline="middle",Kr(e,i.toUpperCase(),384,50,710,58),Kr(e,t,384,98,600,32)}),Q_=(i,t)=>Ls(512,160,e=>{e.fillStyle="#f7c81e",e.fillRect(0,0,512,160),e.strokeStyle="#15130c",e.lineWidth=7,e.strokeRect(9,9,494,142),e.fillStyle="#15130c",e.textAlign="center",e.textBaseline="middle";let n=(s,r,o)=>{do e.font=`700 ${o}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`,o-=2;while(e.measureText(s).width>464&&o>16);e.fillText(s,256,r)};t&&t!==i?(n(t,52,52),n(i.toUpperCase(),112,44)):n(i.toUpperCase(),82,56)}),ty=()=>{let i=Ls(64,64,t=>{let e=t.createLinearGradient(0,0,0,64);for(let[n,s]of[[0,"#4d86c9"],[.38,"#a9cbe8"],[.49,"#f4f8fb"],[.52,"#b9b49a"],[.62,"#77745c"],[1,"#3d3c34"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,64,64)});return i.mapping=ha,i},qh='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif',Kr=(i,t,e,n,s,r)=>{do i.font=`700 ${r}px ${qh}`,r-=2;while(i.measureText(t).width>s&&r>12);i.fillText(t,e,n)},ey=(i,t)=>Ls(448,128,e=>{e.fillStyle="#0a0c0f",e.fillRect(0,0,448,128),e.fillStyle="#ffab2e",e.textAlign="center",e.textBaseline="middle",t&&t!==i?(Kr(e,t,224,40,420,52),Kr(e,i.toUpperCase(),224,94,420,46)):Kr(e,i.toUpperCase(),224,66,420,60)}),ny=(i,t)=>Ls(1024,64,e=>{e.fillStyle=i,e.textAlign="center",e.textBaseline="middle",e.font=`700 46px ${qh}`,e.fillText(t||"\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924   VANDE BHARAT",512,34,1e3)}),iy=()=>Ls(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),bo={kaccha:{n:1,m:0,w:3,l:.4,c:"#a9825a",sh:"#a07a50"},single:{n:1,m:0,w:3,l:.6,c:"#4b4a4a",sh:"#a88b62",ln:1},semi:{n:1,m:0,w:3,l:.8,c:"#55504a",sh:"#a88b62"},pukka:{n:1,m:0,w:3.2,l:1.2,c:"#46464b",sh:"#b39a72",pole:1,ln:1},state:{n:1,m:0,w:3.5,l:1.5,c:"#404046",sh:"#a08c68",pole:1,ln:2},nh2:{n:1,m:0,w:3.6,l:1.9,c:"#3d3d43",sh:"#4a4a50",pole:1,ln:2},ghat:{n:1,m:0,w:3.6,l:.9,c:"#3d3d43",sh:"#6a6a6c",ln:3},city:{n:2,m:1,w:3.3,l:.35,c:"#3c3c42",sh:"#3c3c42",lamp:34,ln:2},nh4:{n:2,m:4.4,w:3.6,l:2.1,c:"#3b3b41",sh:"#47474d",ln:2},nh6:{n:3,m:4.4,w:3.6,l:2.3,c:"#38383e",sh:"#45454b",lamp:60,ln:2},nh8:{n:4,m:2.4,w:3.6,l:2.4,c:"#38383e",sh:"#45454b",lamp:50,rail:1,ln:2},acx:{n:3,m:5,w:3.6,l:2.9,c:"#9c9b93",sh:"#89887f",rail:1,ln:2}},sy=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-56,-42,-31,-23,-17,-12,-8,-4.4,7,11,15,20,26,32,40,52,68,90,118,150,195,250,322,392,475,580,710,900],Zi=(i,t,e,n,s,r,o)=>{let a=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=n[0]-t[0],p=n[1]-t[1],f=n[2]-t[2],u=s[0]-t[0],d=s[1]-t[1],x=s[2]-t[2],m=Math.hypot(a,l,c)<1e-6?[p*x-f*d,f*u-h*x,h*d-p*u]:[l*f-c*p,c*h-a*f,a*p-l*h];m[0]*(t[0]+n[0]-2*o[0])+m[1]*(t[1]+n[1]-2*o[1])+m[2]*(t[2]+n[2]-2*o[2])<0?i.quad(s,n,e,t,r):i.quad(t,e,n,s,r)},Wu=class{constructor(){this.p=[],this.n=[],this.u=[]}add(t,e,n,s,[r,o,a,l]){let c=e[0]-t[0],h=e[1]-t[1],p=e[2]-t[2],f=s[0]-t[0],u=s[1]-t[1],d=s[2]-t[2],x=h*d-p*u,m=p*f-c*d,g=c*u-h*f,A=Math.hypot(x,m,g)||1,B=[t,e,n,s],L=[[r,o],[a,o],[a,l],[r,l]];for(let F of[0,1,2,0,2,3])this.p.push(...B[F]),this.n.push(x/A,m/A,g/A),this.u.push(...L[F])}get empty(){return!this.p.length}geo(){let t=new Zn;return t.setAttribute("position",new un(this.p,3)),t.setAttribute("normal",new un(this.n,3)),t.setAttribute("uv",new un(this.u,2)),t}};function ry(i,t=.27){let e=new Pe,n=y("#17181b"),s=y("#b8bec6"),r=y("#50565e");On(e,-t/2,t/2,0,0,.5,i,n,y("#1d1f23"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];On(e,...a(t/2,t/2+.012),0,0,.31,i,s,s),On(e,...a(t/2+.012,t/2+.02),0,0,.2,i,r,r),On(e,...a(t/2+.02,t/2+.06),0,0,.1,8,s,s);for(let l=0;l<8;l++){let c=l/8*6.2832;e.box(lt,...a(t/2+.02,t/2+.04),Math.sin(c)*.15-.02,Math.sin(c)*.15+.02,Math.cos(c)*.15-.02,Math.cos(c)*.15+.02,s)}}return e}var ma={ord:{L:11.2,W:1.25,H:3.1,y0:.46,r:.5,ax:[2.75,8.35],dual:[0,1],nose:[.5,.22,.35],wy:[1.5,2.4],w:[2.05,10.7],n:8,bars:1,dr:[[.72,1.72]],ey:2.25,carrier:1,fl:1},ac:{L:12,W:1.3,H:3.55,y0:.4,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.75,2.85],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.45,fl:1.1},ace:{L:12,W:1.3,H:3.4,y0:.38,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.65,2.75],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1,pod:"#e3e7ea"},slp:{L:12.4,W:1.3,H:3.75,y0:.4,r:.5,ax:[2.9,8.7,10],dual:[0,1,0],nose:[.95,.42,.4],wy:[1.5,2.15],wy2:[2.55,3.2],w:[2.2,12],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1.1},gt:{L:14.4,W:1.3,H:3.95,y0:.38,r:.52,ax:[3,10.3,11.65],dual:[0,1,0],nose:[1.5,.62,.42],wy:[1.55,2.25],wy2:[2.65,3.35],w:[2.6,13.9],n:9,strip:1,dr:[[1.5,2.4]],ey:2.4,fl:1.1},city:{L:11.8,W:1.28,H:3.1,y0:.3,r:.48,ax:[3,8.9],dual:[0,1],nose:[.42,.2,.3],wy:[1.2,2.35],w:[2,11.3],n:8,strip:1,dr:[[.6,1.75],[5.1,6.35]],ey:2,fl:.55,tanks:1},ecity:{L:12,W:1.28,H:3.05,y0:.28,r:.48,ax:[3.05,9],dual:[0,1],nose:[.45,.22,.3],wy:[1.15,2.35],w:[2,11.5],n:8,strip:1,dr:[[.6,1.8],[5.2,6.5]],ey:2,fl:.5,pod:"#e9edef"},tt:{L:6.6,W:.98,H:2.7,y0:.34,r:.37,ax:[1.15,4.85],dual:[0,1],nose:[1.35,.86,.22],wy:[1.35,2.05],w:[2.7,6.3],n:4,strip:1,dr:[[1.75,2.6]],ey:1.75,fl:.6,rack:1,van:1},tmp:{L:5.3,W:.86,H:2.15,y0:.3,r:.33,ax:[.95,4.1],dual:[0,0],nose:[.75,.72,.2],wy:[1.15,1.75],w:[1.55,5],n:3,dr:[[1.75,2.6]],ey:1.55,fl:.5,van:1,st:1},tvan:{L:6,W:.94,H:2.5,y0:.34,r:.36,ax:[1.1,4.5],dual:[0,1],nose:[1.15,.84,.22],wy:[1.3,1.95],w:[2.1,5.7],n:3,dr:[[1.95,2.8]],ey:1.7,fl:.6,rack:1,bull:1,van:1,st:1},evan:{L:6,W:.95,H:2.4,y0:.26,r:.35,ax:[1.15,4.6],dual:[0,0],nose:[1.15,.84,.22],wy:[1.2,1.9],w:[2.1,5.7],n:3,strip:1,dr:[[1.95,2.85]],ey:1.65,fl:.5,batt:1,van:1,st:1},mb:{L:7.4,W:1.05,H:2.85,y0:.4,r:.4,ax:[1.35,5.5],dual:[0,1],nose:[.8,.5,.28],wy:[1.35,2.2],w:[1.7,7.1],n:5,bars:1,dr:[[1.95,2.85]],ey:1.95,fl:.8,st:1},midi:{L:8.9,W:1.15,H:3,y0:.4,r:.44,ax:[1.6,6.5],dual:[0,1],nose:[.75,.42,.32],wy:[1.4,2.35],w:[1.9,8.6],n:6,strip:1,dr:[[2.4,3.3]],ey:2.05,fl:.8,st:1},tbus:{L:11,W:1.25,H:3.4,y0:.42,r:.48,ax:[2.5,8,9.2],dual:[0,1,0],nose:[.75,.34,.38],wy:[1.6,2.55],w:[2.9,10.7],n:7,bars:1,dr:[[.8,1.7]],ey:2.3,fl:1,rack:1,bull:1,st:1},truck:{L:9.2,W:1.22,H:2.95,y0:.62,r:.52,ax:[1.35,6.5,7.85],dual:[0,1,1],cab:2.1,nose:[.35,.12,.25],wy:[1.75,2.5],ey:2.35,fl:1.2,truck:1},cont:{L:16.2,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:12.2,tx:[8.4,9.75,11.1],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1},tanker:{L:14.8,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:10.8,tx:[8.2,9.5],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1}},oy="\u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930 \u0930\u093E\u091C\u094D\u092F \u092E\u093E\u0930\u094D\u0917 \u092A\u0930\u093F\u0935\u0939\u0928 \u092E\u0939\u093E\u092E\u0902\u0921\u0933",kh=i=>{let t=y(i).map(e=>Math.pow(e,.45454545454545453));return t[0]*.3+t[1]*.59+t[2]*.11},ay=(i,t)=>"#"+new Ze(i).multiplyScalar(t).getHexString();function cy(i,t,e,n,s,r){let o=e.cl,a=t.L,l=t.H,c=t.y0,h=e.kind,p=l-c,f=g=>l-g*p,u=(g,A,B,L,F)=>{i.fillStyle=F;let T=n(g),b=n(A);i.fillRect(Math.min(T,b),s(L),Math.abs(b-T),s(B)-s(L))},d=(g,A,B,L,F,T,b,w)=>{let $=O=>n(a*(1-O)),q=O=>s(f(O));i.fillStyle=w,i.beginPath(),i.moveTo($(0),q(g)),i.bezierCurveTo($(B[0]),q(B[1]),$(L[0]),q(L[1]),$(F[0]),q(F[1])),i.bezierCurveTo($(T[0]),q(T[1]),$(b[0]),q(b[1]),$(0),q(A)),i.closePath(),i.fill()},x=t.wy[0],m=kh(o[0])>.5?"#1b2540":"#ffffff";if(h==="ord")u(0,a,c,l,o[1]),u(0,a,c,x-.06,o[0]),u(0,a,c+.52,c+.6,o[2]||"#f2c22e"),u(0,a,c,c+.07,"#22262c"),u(0,a,2.46,2.5,o[0]),r(oy,a*.55,2.66,.24,a*.72,o[0]),r((e.lb?e.lb+"   ":"")+e.o+" \u2013 "+e.d,a*.6,1.24,.26,a*.5,"#fff6e0");else if(h==="ac"||h==="ace")u(0,a,c,l,o[0]),d(.5,1.04,[.13,.5],[.2,.52],[.6,1.04],[.4,1.04],[.2,1.04],o[1]),d(.6,.74,[.2,.56],[.4,.84],[.82,.95],[.5,.8],[.3,.86],o[2]),u(0,a*.88,c,c+.09,"#edbe2e"),r(e.lb,a*.42,1.2,.46,a*.34,o[1]),h==="ace"&&r("ELECTRIC",a*.82,.95,.22,2,"#ffffff");else if(h==="slp"||h==="gt")u(0,a,c,l,o[0]),d(.02,.36,[.04,.42],[.1,.6],[.5,1],[.36,.8],[.06,.72],o[1]),o[2]&&(u(a*.1,a*.68,c+.22,c+.28,o[2]),d(.8,.9,[.1,.9],[.2,.95],[.4,1.04],[.2,1.04],[.1,1.04],o[2])),r(e.lb,a*.42,1.12,.42,a*.34,m);else if(h==="ecity")u(0,a,c,l,o[0]),u(0,a,l-.16,l,o[1]),d(.62,1.04,[.1,.6],[.22,.62],[.42,1.04],[.3,1.04],[.1,1.04],o[1]),d(.56,.66,[.12,.5],[.25,.58],[.5,1.04],[.36,.8],[.14,.66],o[2]),u(0,a*.4,c,c+.22,o[2]),r(e.lb,a*.34,.86,.32,2,"#15304e"),r("ELECTRIC",a*.64,.86,.22,1.3,o[2]);else if(h==="city"){let g=kh(o[0])>.75;u(0,a,c,l,o[0]),g?d(.64,1.04,[.3,.64],[.6,.78],[1,.74],[.9,1.04],[.2,1.04],o[1]):(u(0,a,c,c+.5,ay(o[0],.72)),u(0,a,c+.62,c+.72,o[1])),u(0,a,c+.46,c+.5,o[2]||"#f2c230"),r(e.lb,a*.36,.55,.28,2,g?o[1]:"#fff3d8"),r("CNG",a*.64,.55,.24,1,"#f2c230")}else if(h==="tt")u(0,a,c,l,o[0]),d(.52,.98,[.2,.5],[.45,.6],[.9,.86],[.6,.9],[.3,1],o[1]),r(e.lb,a*.52,1,.24,2,m);else{u(0,a,c,l,o[0]);let g=c+(x-c)*.62,A=o[2]||o[1];u(0,a,c,g,A),u(0,a,g,g+.1,o[1]),u(0,a,l-.12,l,o[1]),h==="evan"&&d(.6,1.04,[.2,.55],[.4,.7],[.7,1.04],[.5,1.04],[.2,1.04],"#3fae6a"),r(e.lb,a*.56,c+(g-c)*.55,Math.min(.32,(g-c)*.55),t.ax[1]-t.ax[0]-1.2,kh(A)>.6?"#1b2540":"#ffffff")}u(0,a,c,c+.06,"#1c2026");for(let g of t.ax)i.fillStyle="#0c0e11",i.beginPath(),i.arc(n(g),s(t.r),Math.abs(s(0)-s(t.r+.12)),0,7),i.fill()}var ly=(i,t,e)=>{let n=e?2048:1024,s=n/4,r=Ls(n,n*.625,o=>{o.textAlign="center",o.textBaseline="middle",i.truck||[1,-1].forEach((h,p)=>{o.save(),o.beginPath(),o.rect(0,p*s,n,s),o.clip();let f=n/i.L,u=s/(i.H-i.y0),d=g=>h>0?n-g*f:g*f,x=g=>p*s+(i.H-g)*u;cy(o,i,t,d,x,(g,A,B,L,F,T)=>{if(!g)return;o.save(),o.translate(d(A),x(B)),o.scale(f/u,1),o.fillStyle=T;let b=L*u*1.1;do o.font=`800 ${b}px ${qh}`,b-=2;while(o.measureText(g).width*(f/u)>F*f&&b>8);o.fillText(g,0,0),o.restore()}),o.restore()});let a=s*2,l=n*.125,c=n/4;(t.signs||[]).forEach(([h,p,f,u=2],d)=>{f&&(o.fillStyle=f,o.fillRect(d*c,a,c,l)),o.save(),o.translate((d+.5)*c,a+l/2),o.scale(2/u,1),o.fillStyle=p;let x=l*.68;do o.font=`800 ${x}px ${qh}`,x-=2;while(o.measureText(h).width>c*.92*u/2&&x>8);o.fillText(h,0,0),o.restore()})});return r.anisotropy=4,r},Sr=i=>[i/4+.002,.002,(i+1)/4-.002,.198];function D0(i,t,e,n,s,r,o){let{W:a,H:l,y0:c,wy:h}=i,[p,f,u]=i.nose,d=l-.3,x=i.van?h[0]-.12:i.truck?h[0]:h[0]-.25,m=Math.min(d-.02,i.truck?h[1]+.05:Math.max(h[1],i.wy2?i.wy2[0]:0)+.12),g=[[a,c],[a,Math.min(c+.35,x-.1)],[a,x],[a,m],[a,d],[a-.04,d+.14],[a-.15,l-.06],[a-.42,l],[0,l+.03]],A=g.length,B=[0,(c+l)/2,0],L=-e/2,F=(O,N)=>{let G=O<0?p:.22,M=O<0?u:.14,C=N*Math.PI/2,H=M*(1-Math.cos(C)),U=G*Math.sin(C),k=O<0?f:.06;return g.map(([R,z])=>{let X=gn(x-.05,l,z);return[R*(a-H)/a,z>d?z-H*.55:z<c+.1?z+H*.15:z,O*(e/2-G+U*(1-k*X))]})},T=O=>[-O[0],O[1],O[2]],b=[0,.4,.7,.88,1],w=(O,N)=>(N<0?n:r)(O);for(let O of[-1,1]){let N=F(O,0);for(let G=1;G<b.length;G++){let M=F(O,b[G]);for(let C=0;C<A-1;C++){let H=(g[C][1]+g[C+1][1])/2,U=C===2&&G>(O<0?1:3)&&!(O>0&&i.truck),k=U?t.gk:C>=5?s:w(H,O),R=U?t.gls:t.body;Zi(R,N[C],M[C],M[C+1],N[C+1],k,B),Zi(R,T(N[C]),T(M[C]),T(M[C+1]),T(N[C+1]),k,B)}N=M}for(let G=0;G<A-1;G++){let M=(g[G][1]+g[G+1][1])/2,C=G===2&&!(O>0&&i.truck);Zi(C?t.gls:t.body,N[G],N[G+1],T(N[G+1]),T(N[G]),C?t.gk:G>=5?s:w(M,O),[0,N[G][1],0])}}t.front=O=>L+p*f*gn(x-.05,l,O);let $=F(-1,0),q=F(1,0);for(let O=o?4:0;O<A-1;O++){let N=O>=5?s:n((g[O][1]+g[O+1][1])/2);Zi(t.body,$[O],q[O],q[O+1],$[O+1],N,B),Zi(t.body,T($[O]),T(q[O]),T(q[O+1]),T($[O+1]),N,B)}if(Zi(t.body,$[0],q[0],T(q[0]),T($[0]),y("#15181c"),B),o){let O=L+p,N=e/2-.22,G=C=>1-.4*(l-C)/(l-c),M=C=>(C-L)/e;t.tx.add([a,c,N],[a,c,O],[a,d,O],[a,d,N],[1-M(N),.6,1-M(O),G(d)]),t.tx.add([-a,c,O],[-a,c,N],[-a,d,N],[-a,d,O],[M(O),.2,M(N),G(d)-.4])}}var zh=()=>({body:new Pe,det:new Pe,gls:new Pe,glow:new Pe,lamp:new Pe,tail:new Pe,amb:new Pe,tx:new Wu,gk:y("#1d2833")}),Ac=(i,t,e,n,s,r,o,a)=>{let l=[t*e,r,n],c=[t*e,r,s],h=[t*e,o,s],p=[t*e,o,n];t>0?i.quad(c,l,p,h,a):i.quad(l,c,h,p,a)};function N0(i,t,e,n){let{W:s,H:r,y0:o}=t,a=i.det,l=y("#1a1d22"),c=y("#b9c0c8"),h=-e/2,p=i.front,f=t.truck?o+.42:o+.36,u=t.van;a.box(lt,-s+.1,s-.1,o-.12,o+.2,h-.09,h+.25,n||y("#2a2e34"));for(let x of[1,-1]){let m=(A,B)=>x>0?[A,B]:[-B,-A];a.box(lt,...m(s-.56,s-.2),f-.02,f+.2,p(f)-.03,p(f)+.2,c),i.lamp.box(lt,...m(s-.53,s-.35),f+.02,f+.17,p(f)-.045,p(f)-.02,[1,1,1]),i.amb.box(lt,...m(s-.32,s-.23),f+.02,f+.17,p(f)-.045,p(f)-.02,[1,1,1]);let g=t.truck?t.wy[1]+.1:u?t.wy[0]+.1:r-.45;a.box(lt,...m(s-.08,s+.28),g,g+.04,h+.12,h+.17,l),a.box(lt,...m(s+.14,s+.32),g-(u?.02:.42),g+(u?.2:.03),h+.1,h+.2,l)}a.box(lt,-.42,.42,f+.02,f+.17,p(f)-.02,p(f)+.1,l);for(let x=0;x<3;x++)a.box(lt,-.4,.4,f+.04+x*.045,f+.055+x*.045,p(f)-.03,p(f),c);a.box(lt,-.26,.26,o-.02,o+.1,h-.105,h-.08,y("#f2c230"));let d=u?t.wy[0]-.12:t.truck?t.wy[0]:t.wy[0]-.25;for(let x of[-.5,.3]){let m=p(d)-.02,g=p(d+.55)-.02;a.quad([x,d+.02,m],[x-.03,d+.02,m],[x+.3,d+.55,g],[x+.33,d+.55,g],l)}}function Gh(i,t,e,n,s=t.W){for(let r of[1,-1]){let o=(a,l)=>r>0?[a,l]:[-l,-a];i.det.box(lt,...o(s-.32,s-.06),n,n+.46,e-.04,e+.03,y("#2a1416")),i.tail.box(lt,...o(s-.3,s-.08),n+.2,n+.43,e+.03,e+.045,[1,1,1]),i.amb.box(lt,...o(s-.3,s-.08),n+.03,n+.17,e+.03,e+.045,[1,1,1])}i.det.box(lt,-s+.05,s-.05,t.y0-.12,t.y0+.14,e-.2,e+.06,y("#2a2e34"))}function hy(i,t){let e=zh(),{L:n,W:s,H:r,y0:o,wy:a}=i,l=t.kind,c=t.cl,h=-n/2,p=y("#12161b"),f=y("#263544"),u=y(c[0]),d=Hh(91+n*10|0),x=e.det,m=a[0],g=y(c[1]||c[0]),A=y(c[2]||c[1]||c[0]),B=l==="ord"?N=>N<m-.3?u:g:i.st?N=>N<m-.35?A:u:()=>u,L=l==="ord"||l==="ecity"?g:nt(u,kh(c[0])>.6?.97:1.12);D0(i,e,n,B,L,B,!0),N0(e,i,n);let F=[a].concat(i.wy2?[i.wy2]:[]),T=(i.w[1]-i.w[0])/i.n,b=!!i.wy2,w=t.ac||b;for(let N of[1,-1])for(let[G,M]of F){let C=(z,X,ct,xt,st,vt,ht)=>Ac(z,N,X,h+ct,h+xt,st,vt,ht),H=(z,X)=>N<0&&i.dr.find(ct=>X>ct[0]-.02&&z<ct[1]+.02),U=(z,X)=>{if(i.strip||C(x,s+.006,z-.04,X+.04,G-.05,M+.05,p),C(e.gls,s+.012,z,X,G,M,nt(f,.85+d()*.4)),C(e.glow,s+.024,z,X,G,M,nt([1,.82,.52],.45+d()*.45)),!b&&d()<.8){let ct=Bt(z,X,.35+d()*.3),xt=nt(y(tn(Ni,d)),.62),st=nt(y(tn(ti,d)),.5),vt=G+(M-G)*.42;C(x,s+.016,ct-.2,ct+.2,G,vt-.02,st),C(x,s+.016,ct-.1,ct+.1,vt,vt+.25,xt),C(x,s+.018,ct-.11,ct+.11,vt+.17,vt+.27,nt(p,1.3))}if(w){let ct=nt(y(b?"#8a5a3a":l==="ac"?"#3d5f94":"#4a6a5a"),.7);C(x,s+.02,z,z+(X-z)*.16,G,M,ct),C(x,s+.02,X-(X-z)*.16,X,G,M,ct)}if(i.bars){C(x,s+.02,(z+X)/2-.02,(z+X)/2+.02,G,M,y("#b9c0c8"));for(let ct of[.22,.4])C(x,s+.02,z,X,G+(M-G)*ct,G+(M-G)*ct+.025,y("#b9c0c8"))}};if(i.strip)for(let[z,X]of N>0?[[i.nose[0],i.w[1]]]:[[i.nose[0],i.dr[0][0]]].concat(i.dr.map((ct,xt)=>[ct[1],i.dr[xt+1]?i.dr[xt+1][0]:i.w[1]])))X-z>.05&&C(x,s+.006,z,X,G-.07,M+.07,p);for(let z=0;z<i.n;z++){let X=i.w[0]+z*T+.05,ct=i.w[0]+(z+1)*T-.05,xt=H(X,ct);xt?xt[0]-X>.35?U(X,xt[0]-.06):ct-xt[1]>.35&&U(xt[1]+.06,ct):U(X,ct)}let k=i.nose[0]*.8,R=(N<0?i.dr[0][0]:i.w[0])-.08;R-k>.4&&G===m&&(C(x,s+.01,k,R,G-.05,M+.05,p),C(e.gls,s+.016,k+.05,R-.05,G,M,f))}let $=Math.min(a[1]+.16,r-.34);e.doors=[];for(let[N,G]of i.dr){let M=h+N,C=h+G,H=(z,X,ct,xt,st,vt,ht)=>Ac(z,-1,X,ct,xt,st,vt,ht),U=G-N,k=Math.max(1,Math.round((i.fl-o)/.28));H(x,s+.026,M-.05,C+.05,o-.02,$+.05,y("#31363d")),H(x,s+.029,M,C,o,$,y("#0b0d10"));for(let z=0;z<k;z++)H(x,s+.031,M,C,o+z*(i.fl-o)/k+.2,o+z*(i.fl-o)/k+.25,y("#9aa1a9"));H(e.glow,s+.033,M,C,o,$,[.5,.42,.28]);let R=(z,X)=>{let ct=new Pe,xt=l==="ord"||i.van?i.st?A:u:p,st=i.van||i.bars?m:.75,vt=(ht,At,Lt,ot,Ct,J,Y)=>ct.box(lt,Lt,ot,ht,At,X>0?Ct:-J,X>0?J:-Ct,Y);return vt(o+.02,$,-.025,.025,0,z,xt),vt(st+.05,$-.1,-.035,-.025,.09,z-.09,f),vt(o+.14,Math.max(o+.3,st-.12),-.035,-.025,.09,z-.09,i.van||i.bars?nt(xt,.85):f),vt(st-.02,st+.4,-.07,-.035,z-.12,z-.09,y("#f2c230")),ct};U>1.05?e.doors.push([M,R(U/2-.01,1),1],[C,R(U/2-.01,-1),-1]):e.doors.push([M,R(U,1),1])}e.gate=i.dr.map(([N,G])=>h+(N+G)/2);let q=(N,G,M,C,H)=>x.box(lt,-N,N,r-.02,r+G,h+M,h+C,H),O=y("#8b929b");if(i.carrier||i.rack){let N=n*(i.carrier?.42:i.van?.4:.24),G=n-.35,M=s-.14,C=i.carrier?.32:.26,H=i.carrier?O:p;for(let R of[.1,C]){for(let z of[1,-1])x.box(lt,z*M-.02,z*M+.02,r+R-.04,r+R,h+N,h+G,H);for(let z of[N,G])x.box(lt,-M,M,r+R-.04,r+R,h+z-.02,h+z+.02,H)}for(let R=N;R<=G+.01;R+=(G-N)/6){for(let z of[1,-1])x.box(lt,z*M-.02,z*M+.02,r-.08,r+C,h+R-.02,h+R+.02,H);x.box(lt,-M,M,r+.06,r+.1,h+R-.03,h+R+.03,H)}let U=["#7a3434","#2f4a6a","#4c6b3c","#8a6a2f","#3d3a36","#a0522d"];for(let R=N+.2;R<G-.7;){let z=.5+d()*.5;if(d()<(i.carrier?.45:.8)){let X=-M+.12+d()*.5;x.box(lt,X,Math.min(M-.08,X+.6+d()*.6),r+.1,r+.32+d()*.34,h+R,Math.min(h+G-.05,h+R+z),y(tn(U,d)))}R+=z+.08}let k=n/2+.05;for(let R of[.35,.75])x.box(lt,R-.02,R+.02,o+.6,r+.1,k-.02,k+.03,H);for(let R=o+.75;R<r;R+=.32)x.box(lt,.35,.75,R,R+.035,k-.01,k+.03,H)}if(i.tanks){for(let N of[-.75,-.25,.25,.75])x.box(lt,N-.2,N+.2,r,r+.32,-2.4,2,nt(y("#d3d8dd"),N>0?1:.95));x.box(lt,-1,1,r-.02,r+.12,-2.6,2.2,O)}if(i.pod){let N=y(i.pod);q(s-.2,.34,n*.18,n*.46,N),q(s-.2,.34,n*.5,n*.76,N);for(let G of[1,-1])for(let M of[.2,.52])for(let C=0;C<4;C++)Ac(x,G,s-.19,h+n*M+C*.7,h+n*M+C*.7+.5,r+.08,r+.26,p)}else t.ac&&!i.van&&(q(s-.35,.24,n*.4,n*.66,nt(L,.94)),q(s-.5,.1,n*.12,n*.2,nt(L,.9)));if(i.bull){for(let N of[-.5,0,.5])x.box(lt,N-.03,N+.03,o-.1,o+.75,h-.2,h-.14,p);for(let N of[.1,.45,.75])x.box(lt,-s+.2,s-.2,o+N-.03,o+N+.03,h-.2,h-.14,p)}i.batt&&x.box(lt,-s+.1,s-.1,o-.1,o+.03,-1.2,1.5,y("#39424d")),Gh(e,i,n/2,o+.25);{let N=n/2+.012,G=s-.42;x.quad([-G,m+.05,N],[G,m+.05,N],[G,a[1],N],[-G,a[1],N],p),e.gls.quad([-G+.06,m+.1,N+.006],[G-.06,m+.1,N+.006],[G-.06,a[1]-.05,N+.006],[-G+.06,a[1]-.05,N+.006],f),e.tx.add([-.3,o+.7,N+.01],[.3,o+.7,N+.01],[.3,o+.88,N+.01],[-.3,o+.88,N+.01],Sr(0))}if(!i.van){let N=r-.36,G=r-.1,M=e.front,C=Math.min(.95,s-.35),H=M(N)-.04,U=(k,R,z,X,ct,xt)=>k.quad([R,z,ct],[-R,z,ct],[-R,X,ct],[R,X,ct],xt);x.box(lt,-C-.06,C+.06,N-.03,G+.03,H+.004,H+.5,p),e.led=[[C,N,H],[-C,N,H],[-C,G,H],[C,G,H]]}return e.wh=i.ax.map((N,G)=>({z:h+N,x:s-.15,dual:i.dual[G]})),[{o:e,L:n,off:0,h:n*.28}]}function fy(i,t,e){let{L:n,W:s,H:r,y0:o,cab:a}=i,l=t.kind,c=t.cl,h=!!i.tr,p=h?6.1:n,f=y("#1b1e23"),u=y("#3a3f47"),d=y("#b9c0c8"),x=y(c[2]||"#f28c28"),m=-p/2,g=zh(),A=zh(),B=m+a/2;D0(i,A,a,()=>x,nt(x,1.05),()=>nt(x,.85),!1),N0(A,i,a,l==="truck"?y("#c0392b"):null);for(let O of["body","det","gls","glow","lamp","tail","amb"]){let N=A[O],G=g[O];for(let M=0;M<N.p.length;M+=3)G.p.push(N.p[M],N.p[M+1],N.p[M+2]+B);for(let M of N.n)G.n.push(M);for(let M of N.c)G.c.push(M)}let L=g.det;for(let O of[1,-1]){let N=(G,M,C,H,U,k,R)=>Ac(G,O,M,C,H,U,k,R);N(L,s+.008,m+.42,m+a-.4,i.wy[0]-.05,i.wy[1]+.05,f),N(g.gls,s+.014,m+.48,m+a-.46,i.wy[0],i.wy[1],y("#2b3b4a"));for(let G of[m+.4,m+a-.4])N(L,s+.008,G,G+.03,o+.1,i.wy[1],nt(x,.6));L.box(lt,...O>0?[s,s+.12]:[-s-.12,-s],o-.15,o-.08,m+.5,m+1.1,d),N(L,s+.008,m+.36,m+a-.1,o+.5,o+.56,l==="truck"?y("#f2c230"):nt(x,.75))}for(let O of[-.45,.45])L.box(lt,O-.07,O+.07,.72,.95,m+.6,p/2-.1,u);if(L.box(lt,s-.62,s-.06,.42,.92,m+a+.25,m+a+1.35,d),L.box(lt,-s+.06,-s+.55,.45,.9,m+a+.25,m+a+.95,u),g.wh=i.ax.map((O,N)=>({z:m+O,x:s-.14,dual:i.dual[N]})),l==="truck"){let O=m+a+.12,N=n/2,G=1.02,M=2.75,C=7,H=(N-O)/C,U=y(c[0]),k=y("#f2c230"),R=y("#c0392b");L.box(lt,-s,s,G-.14,G,O,N,y("#2a7a3a")),g.body.box(lt,-s+.03,s-.03,G,M,O,N,U);for(let X of[1,-1]){let ct=(xt,st)=>X>0?[s-.03+xt,s-.03+st]:[-s+.03-st,-s+.03-xt];for(let xt=0;xt<=C;xt++){let st=O+xt*H;L.box(lt,...ct(0,.05),G,M+.04,Math.max(O,st-.05),Math.min(N,st+.05),k)}for(let xt of[G+.02,G+.58,G+1.14,M-.06])L.box(lt,...ct(0,.045),xt,xt+.08,O,N,xt>M-.1?R:k);for(let xt=0;xt<C;xt++)for(let st=0;st<3;st++){let vt=O+(xt+.5)*H,ht=G+.36+st*.56,At=.16,Lt=X*(s-.012);Zi(L,[Lt,ht-At,vt],[Lt,ht,vt+At],[Lt,ht+At,vt],[Lt,ht,vt-At],(xt+st)%2?k:R,[0,ht,vt])}}let z=y(t.load||"#66793a");for(let X=0;X<6;X++){let xt=Bt(O+.06,N-.1,X/6),st=Bt(O+.06,N-.1,(X+1)/6),vt=ht=>.62*Math.sqrt($e(Math.min(ht,1-ht)*4.8+.15));for(let ht=0;ht<9;ht++){let At=Y=>{let rt=Math.PI*Y/9;return[-Math.cos(rt)*(s-.02),Math.pow(Math.sin(rt),.6)]},Lt=At(ht),ot=At(ht+1),Ct=vt(X/6),J=vt((X+1)/6);Zi(g.body,[Lt[0],M+Lt[1]*Ct,xt],[ot[0],M+ot[1]*Ct,xt],[ot[0],M+ot[1]*J,st],[Lt[0],M+Lt[1]*J,st],nt(z,.9+.16*((X+ht)%2)),[0,1.5,(xt+st)/2])}}for(let X of[O+.06,N-.1])g.body.box(lt,-s+.1,s-.1,M-.1,M+.22,X-.02,X+.02,nt(z,.85));return L.box(lt,-s+.05,s-.05,r-.02,r+.42,m+.35,m+.5,R),g.tx.add([s-.14,r+.05,m+.34],[-s+.14,r+.05,m+.34],[-s+.14,r+.36,m+.34],[s-.14,r+.36,m+.34],Sr(1)),L.box(lt,-s+.02,s-.02,G+.05,M,N-.02,N+.03,k),L.box(lt,-s+.12,s-.12,G+.62,M-.1,N+.03,N+.04,U),g.tx.add([-s+.15,G+.14,N+.045],[s-.15,G+.14,N+.045],[s-.15,G+.56,N+.045],[-s+.15,G+.56,N+.045],Sr(0)),g.tx.add([-.7,G+1.02,N+.045],[.7,G+1.02,N+.045],[.7,G+1.42,N+.045],[-.7,G+1.42,N+.045],Sr(2)),Gh(g,{...i,y0:.72},N,.56,1.1),[{o:g,L:p,off:0,h:2.6}]}L.box(lt,-.5,.5,.95,1.12,m+3.9,m+5.1,f),L.box(lt,-s+.1,s-.1,r,r+.7,m+.9,m+1.9,nt(x,1.02)),Gh(g,{...i,y0:.72},p/2,.6,1.1);let F=zh(),T=F.det,b=i.tr,w=-b/2,$=b/2;for(let O of[-.5,.5])T.box(lt,O-.09,O+.09,.98,1.24,w+.2,$-.05,u);let q=i.tx.map(O=>w+O);for(let O of[1,-1]){let N=(G,M)=>O>0?[G,M]:[-M,-G];for(let G of[.62,.85])T.box(lt,...N(s-.085,s-.035),G,G+.08,w+3.4,q[0]-.75,d);T.box(lt,...N(.64,.76),.2,1,w+2.6,w+2.75,u);for(let G of q)T.box(lt,...N(s-.42,s),1.1,1.14,G-.6,G+.6,f)}if(l==="cont"){let O=y(c[0]),N=1.28,G=3.98,M=1.22,C=(U,k,R)=>U>0?[M+k,M+R]:[-M-R,-M-k];F.body.box(lt,-M,M,N,G,w,$,O,nt(O,1.12));let H=e?46:24;for(let U of[1,-1]){for(let z=0;z<H;z++){let X=w+.25+(z+.5)*(b-.5)/H;Ac(T,U,M+.02,X-.06,X+.06,N+.14,G-.14,nt(O,.82))}for(let z of[w,$-.16])T.box(lt,...C(U,0,.03),N,G,z,z+.16,nt(O,.7));for(let z of[N,G-.13])T.box(lt,...C(U,0,.03),z,z+.13,w,$,nt(O,.7));let k=U>0?[1.9,-4.6]:[-4.6,1.9],R=U>0?[-1,-4.2]:[-4.2,-1];F.tx.add([U*(M+.034),2.75,k[0]],[U*(M+.034),2.75,k[1]],[U*(M+.034),3.6,k[1]],[U*(M+.034),3.6,k[0]],Sr(1)),F.tx.add([U*(M+.034),2.15,R[0]],[U*(M+.034),2.15,R[1]],[U*(M+.034),2.5,R[1]],[U*(M+.034),2.5,R[0]],Sr(2))}for(let U of[-.8,-.25,.25,.8])T.box(lt,U-.02,U+.02,N+.1,G-.1,$+.01,$+.05,d);T.box(lt,-.01,.01,N,G,$,$+.015,f)}else{let O=e?24:14,N=t.lpg?1.15:.98,G=t.lpg?1.15:1.22,M=1.32+N,C=y(c[0]),H=y(c[1]),U=[[w,.02],[w+.06,.62],[w+.22,.88],[w+.5,1],[$-.5,1],[$-.22,.88],[$-.06,.62],[$,.02]];for(let k=0;k<U.length-1;k++)for(let R=0;R<O;R++){let z=(st,vt)=>{let ht=st/O*6.2832;return[Math.sin(ht)*G*U[vt][1],M+Math.cos(ht)*N*U[vt][1],U[vt][0]]},X=st=>{let vt=st/O*6.2832,ht=k<3?-.6:k>3?.6:0,At=1-Math.abs(ht)*.4;return[Math.sin(vt)*At,Math.cos(vt)*At,ht]},ct=Math.cos((R+.5)/O*6.2832),xt=ct<.02&&ct>-.4?H:C;F.body.squad(z(R,k),z(R,k+1),z(R+1,k+1),z(R+1,k),X(R),X(R),X(R+1),X(R+1),xt)}for(let k of[1,-1]){let R=k*(G+.02),z=k>0?[2.6,-2.6]:[-2.6,2.6],X=k>0?[$-.9,$-1.9]:[$-1.9,$-.9];F.tx.add([R*.99,M+.1,z[0]],[R*.99,M+.1,z[1]],[R*.93,M+.5,z[1]],[R*.93,M+.5,z[0]],Sr(1)),F.tx.add([R,M-.38,X[0]],[R,M-.38,X[1]],[R,M+.02,X[1]],[R,M+.02,X[0]],Sr(2))}for(let k=0;k<5;k++){let R=w+1+k*(b-2)/4;T.box(lt,-.8,.8,1.2,1.5,R-.08,R+.08,u)}if(!t.lpg){T.box(lt,-.3,.3,M+N-.02,M+N+.05,w+.6,$-.6,d);for(let k=0;k<4;k++)Xn(T,0,w+1.6+k*(b-3.2)/3,M+N,M+N+.16,.24,12,d,d)}for(let k of[-.22,.22])T.box(lt,k-.02,k+.02,1.2,M+N,$+.02,$+.06,d);for(let k=1.35;k<M+N;k+=.3)T.box(lt,-.22,.22,k,k+.03,$+.02,$+.06,d)}return Gh(F,{...i,y0:.72},$,.6,1.15),F.tx.add([-.3,.9,$+.065],[.3,.9,$+.065],[.3,1.08,$+.065],[-.3,1.08,$+.065],Sr(0)),F.wh=q.map(O=>({z:O,x:s-.14,dual:1})),[{o:g,L:p,off:n/2-p/2,h:1.6},{o:F,L:b,off:-n/2+b/2,h:3.4}]}function Sc(i,t,e,n){let s=y("#15181c"),r=y("#27313d"),o=(f,u,d)=>{for(let x of f)for(let m of[d,-d])i.box(t,x-u,x+u,0,u*2,m-.1,m+.1,s)},a=["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520","#f4f4f2","#8a1f2b"],l=y(tn(a,e)),c=(f,u,d)=>{for(let x of[u,-u])i.box(t,f-.02,f+.02,d,d+.14,x-.1,x+.1,y("#d8322b"))};if(n==="auto"){let f=y("#e9c21d"),u=y("#2c7a3a");return i.box(t,-1.25,1.2,.35,1,-.62,.62,u),i.box(t,-1.2,.75,1,1.72,-.6,.6,f),i.box(t,.72,1.05,1.02,1.6,-.5,.5,r),i.box(t,-1,.5,1.12,1.6,-.62,.62,r),o([-.8],.24,.5),i.box(t,.76,1.24,0,.48,-.07,.07,s),c(-1.26,.45,.6),[1.22,.3,.75]}if(n==="scoot"){i.box(t,-.75,.6,.35,.75,-.13,.13,l),i.box(t,.45,.65,.5,1.05,-.1,.1,l),i.box(t,.45,.52,1,1.06,-.35,.35,s);for(let f of[-.65,.68])i.box(t,f-.28,f+.28,0,.56,-.06,.06,s);return i.box(t,-.35,.05,.78,1.35,-.22,.22,y(tn(ti,e))),i.box(t,-.28,0,1.38,1.66,-.13,.13,y(tn(["#23272d","#c0392b","#eceff1"],e))),i.box(t,-.1,.35,.6,.8,-.2,.2,y("#2b3240")),e()<.5&&(i.box(t,-.75,-.4,.8,1.35,-.2,.2,y(tn(ti,e))),i.box(t,-.7,-.44,1.38,1.62,-.12,.12,y("#1c1a1a"))),[.66,0,.85]}if(n==="car"||n==="jeep"){let f=n==="jeep",u=f?.25:0,d=f?2.15:1.95;i.box(t,-d,d,.3+u*.3,.9+u,-.82,.82,l);let x=[[-d+.15,.9+u],[d-.95,.9+u],[d-1.55,1.45+u*1.4],[-d+(f?.2:.7),1.45+u*1.4]],m=(A,B)=>Kt(t,x[A][0],x[A][1],B*(A<2?.76:.66)),g=Kt(t,0,1.1,0);return Zi(i,m(0,1),m(1,1),m(2,1),m(3,1),r,g),Zi(i,m(0,-1),m(1,-1),m(2,-1),m(3,-1),r,g),Zi(i,m(1,-1),m(1,1),m(2,1),m(2,-1),r,g),Zi(i,m(0,-1),m(0,1),m(3,1),m(3,-1),r,g),Zi(i,m(3,-1),m(3,1),m(2,1),m(2,-1),l,g),o([-d+.7,d-.75],f?.36:.31,.76),c(-d-.01,.62,.62+u),[d+.01,.6,.62+u]}if(n==="van")return i.box(t,-2.3,1.9,.35,2,-.85,.85,l),i.box(t,1.9,2.35,.35,1.2,-.82,.82,l),i.box(t,1.9,1.96,1.2,1.85,-.75,.75,r),i.box(t,-2.1,1.7,1.2,1.75,-.865,.865,r),o([-1.5,1.5],.34,.78),c(-2.31,.7,.7),[2.36,.6,.7];if(n==="bus"){let f=tn([["#b8322c","#efe6d0"],["#f4f4f2","#2e86c1"],["#f4f4f2","#ee7d1f"],["#b8322c","#efe6d0"]],e);i.box(t,-5.4,5.4,.45,1.45,-1.22,1.22,y(f[0])),i.box(t,-5.4,5.4,1.45,3.05,-1.22,1.22,y(f[1])),i.box(t,-5.1,4.6,1.55,2.4,-1.235,1.235,r);for(let u=0;u<7;u++)i.box(t,-5+u*1.4,-4.9+u*1.4,1.55,2.4,-1.245,1.245,y(f[1]));return i.box(t,5.4,5.43,1.4,2.6,-1.1,1.1,r),o([-3.2,3],.48,1.08),c(-5.41,1,.8),[5.42,.9,.75]}let h=y(tn(["#1f5fa8","#b8382e","#3c8a57","#e0a63a","#8c949e","#d9dde2"],e)),p=y(tn(["#d97a1e","#eceff1","#c0392b","#2e6fb0"],e));if(e()<.3){for(let f=0;f<8;f++){let u=f/8*6.2832,d=(f+1)/8*6.2832,x=(m,g)=>Kt(t,g,1.95+Math.cos(m)*.9,Math.sin(m)*1.1);Zi(i,x(u,-4),x(d,-4),x(d,1.4),x(u,1.4),nt(y("#d9dde2"),.9+.1*(f%2)),Kt(t,-1.3,1.95,0))}i.box(t,-4.02,-3.98,1.2,2.7,-.8,.8,y("#c9ced4")),i.box(t,-4,1.5,.8,1.05,-.6,.6,s)}else i.box(t,-4,1.5,.95,2.9+e()*.6,-1.15,1.15,h),i.box(t,-4,1.5,.78,.95,-1.1,1.1,s),i.box(t,-4.02,-4,1.1,2.6,-1,1,nt(h,.8));return i.box(t,1.6,3.5,.6,2.6,-1.12,1.12,p),i.box(t,3.5,3.53,1.6,2.4,-1,1,r),i.box(t,2.2,3.2,1.65,2.35,-1.135,1.135,r),o([-3.1,-1.9,2.6],.48,1),c(-4.02,.9,.8),[3.52,.8,.9]}var Vh=55,E0=i=>i<0||Je(i,44)<.15?null:{s:(i+.15+Je(i,41)*.6)*Vh,l:Je(i,42)<.6},ga=(i,t="#0b6b3a",e=512,n=192)=>Ls(e,n,s=>{s.fillStyle=t,s.fillRect(0,0,e,n),s.strokeStyle="#ffffff",s.lineWidth=n*.03,s.strokeRect(n*.05,n*.05,e-n*.1,n*.9),s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle",i.forEach((r,o)=>Kr(s,r,e/2,n*(o+.5+.12)/(i.length+.24),e-n*.3,n*.72/i.length))}),uy=(i,t,e)=>Ls(96,128,n=>{n.fillStyle="#f4f2ea",n.fillRect(0,0,96,128),n.fillStyle=e,n.fillRect(0,0,96,44),n.fillStyle="#1b1b1e",n.textAlign="center",n.textBaseline="middle",Kr(n,i,48,66,86,20),Kr(n,String(t),48,102,80,36)}),dy=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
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
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`,py={vb:{p:1.98,w:1.74,h:.43,r:.13,wl:"#ece9e2",fr:"#23272e",st:"#2d568c",s2:"#d98a35",fl:"#6b7078",seat:"chair",blind:"#b9b4a8"},ac:{p:1.72,w:1.36,h:.36,r:.1,wl:"#e8e0cf",fr:"#3b3f46",st:"#3c5f8c",s2:"#f1ede3",fl:"#75695a",seat:"chair",cur:"#9a5140"},slp:{p:2.5,w:1.34,h:.42,r:.06,wl:"#ddd6bf",fr:"#8d949b",st:"#2c5f8e",fl:"#7a746a",seat:"berth",bars:[.17,.34,.51,.68],sill:1},emu:{p:1.72,w:1.34,h:.37,r:.06,wl:"#e2e6e1",fr:"#868e95",st:"#3d7d88",s2:"#3d7d88",fl:"#82867f",seat:"bench",bars:[.16,.32,.48],rail:1},metro:{p:2.1,w:1.84,h:.46,r:.17,wl:"#eef1f3",fr:"#23272e",st:"#b5bdc4",fl:"#8f959b",seat:"long",rail:1},coach:{p:1.85,w:1.72,r:.1,wl:"#dcdad5",fr:"#1f2329",st:"#4a3550",s2:"#f1ede3",fl:"#55504c",seat:"chair",cur:"#7a5a6a"},cbus:{p:1.6,w:1.46,r:.08,wl:"#dfe2e3",fr:"#2a2f36",st:"#2f6f8f",s2:"#2f6f8f",fl:"#6b7076",seat:"bench",rail:1},bus:{p:1.5,w:1.34,r:.06,wl:"#d9d4c6",fr:"#5b626a",st:"#8d3d36",s2:"#8d3d36",fl:"#6e675d",seat:"bench",bars:[.2,.38],mul:1},cab:{p:2.5,w:1.42,r:.1,h:.36,wl:"#9aa0a5",fr:"#23272e",st:"#3a3f47",fl:"#4c5056",seat:"",one:1}};function my(i,t,e,n){let s=py[i],r=new Pe,o=new Pe,a=new Pe,l=y(s.wl),c=y(s.fr),h=y(s.st),p=n?n[0]:e-s.h,f=n?n[1]:e+s.h,u=n?f+.34:e+1,d=n?Math.min(p-.75,e-1.1):e-1.28,x=-.3,m=.1,g=s.one?x-s.p/2:-5.2,A=s.one?x+s.p/2:3.1,B=(w,$,q,O,N,G,M)=>r.box(lt,w,$,q,O,N,G,M),L=(w,$,q,O=[1,1,1,1])=>{let N=M=>nt($,O[M]),G=r.c.length;r.quad(w[0],w[1],w[2],w[3],$,q),[0,1,2,0,2,3].forEach((M,C)=>{let H=N(M);r.c[G+C*3]=H[0],r.c[G+C*3+1]=H[1],r.c[G+C*3+2]=H[2]})},F=w=>{let $=Math.sin(w*127.1+3.7)*43758.5453;return $-Math.floor($)},T=(w,$)=>{let q=s.r+$,O=[],N=s.w/2+$,G=p-$,M=f+$;for(let[C,H,U]of[[w+N-q,M-q,0],[w-N+q,M-q,1],[w-N+q,G+q,2],[w+N-q,G+q,3]])for(let k=0;k<=6;k++){let R=(U+k/6)*Math.PI/2;O.push([C+Math.cos(R)*q,H+Math.sin(R)*q])}return O},b=(w,$,q)=>{let O=$*(t-m),N=$*t,G=T(w,0),M=T(w,.028),C=w-s.p/2,H=w+s.p/2,U=p-.16,k=f+.13,R=G.length,z=[-$,0,0],X=xt=>{let st=Math.floor(xt/7);return[st===0||st===3?H:C,st<2?k:U]};for(let xt=0;xt<R;xt++){let st=(xt+1)%R,vt=M[xt],ht=M[st],At=X(xt),Lt=X(st);L([[O,vt[1],vt[0]],[O,ht[1],ht[0]],[O,Lt[1],Lt[0]],[O,At[1],At[0]]],l,z,[.97,.97,.84,.84]);let ot=G[xt],Ct=G[st],J=O-$*.012;L([[J,ot[1],ot[0]],[J,Ct[1],Ct[0]],[J,ht[1],ht[0]],[J,vt[1],vt[0]]],c,z,[1.15,1.15,.95,.95]),L([[J,vt[1],vt[0]],[J,ht[1],ht[0]],[O,ht[1],ht[0]],[O,vt[1],vt[0]]],c,z,[.8,.8,.8,.8]);let Y=(ot[1]+Ct[1])/2,rt=Y<e-.2?1.12:Y>e+.2?.62:.86;L([[J,ot[1],ot[0]],[J,Ct[1],Ct[0]],[N,Ct[1],Ct[0]],[N,ot[1],ot[0]]],ei(l,c,.35),z,[rt*.85,rt*.85,rt,rt])}L([[O,d,C],[O,d,H],[O,U,H],[O,U,C]],nt(l,.9),z,[.5,.5,.9,.9]),L([[O,k,C],[O,k,H],[O-$*.04,u-.18,H],[O-$*.04,u-.18,C]],l,z,[.84,.84,.78,.78]);let ct=O-$*(s.sill?.07:.045);if(r.box(lt,Math.min(ct,O),Math.max(ct,O),U+.06,U+.085,C,H,nt(l,.98)),!!q){if(s.bars)for(let xt of s.bars){let st=p+xt;r.box(lt,t-.047,t-.037,st,st+.01,w-s.w/2,w+s.w/2,y("#9aa2a9"))}if(s.mul&&r.box(lt,t-.07,t-.03,p,f,w+s.w*.24,w+s.w*.24+.03,c),s.blind&&(B(t-m-.02,t-m+.03,f-.085,f+.05,w-s.w/2-.02,w+s.w/2+.02,y(s.blind)),B(t-m-.026,t-m+.036,f-.1,f-.085,w-s.w/2-.02,w+s.w/2+.02,nt(y(s.blind),.8))),s.cur){let xt=y(s.cur);B(t-m-.075,t-m-.06,f+.07,f+.085,C,H,y("#b9b2a2"));for(let st of[-1,1]){let At=w+st*(s.w/2+.03);for(let Lt=0;Lt<9;Lt++){let ot=At-st*Lt*.17/9,Ct=At-st*(Lt+1)*.17/9,J=t-m-.04-(Lt%2?.045:0),Y=t-m-.04-(Lt%2?0:.045),rt=Lt%2?1.02:.74;L([[J,p-.08,ot],[Y,p-.08,Ct],[Y,f+.08,Ct],[J,f+.08,ot]],xt,[-1,0,0],[rt*.82,rt*.82,rt,rt])}}}if(!s.bars){let xt=t-.03,st=(vt,ht)=>[xt,Bt(p,f,ht),w+s.w*(vt-.5)];for(let[vt,ht,At]of[[.62,.1,.5],[.75,.035,.36]])o.quad(st(vt,0),st(vt+ht,0),st(vt+ht+.16,1),st(vt+.16,1),[At,At,At],[-1,0,0]);for(let vt=0;vt<70;vt++){let ht=w+(F(vt+w*9)-.5)*s.w,At=p+F(vt*3.1+5)*(f-p),Lt=.012+F(vt*7.7)*.05,ot=.0028+F(vt*1.9)*.003,Ct=.5+F(vt*5.3)*.4;for(let J of[0,f-p])a.quad([xt-.004,At+J,ht],[xt-.004,At+J,ht+ot],[xt-.004,At+J+Lt,ht+ot+Lt*.5],[xt-.004,At+J+Lt,ht+Lt*.5],[Ct,Ct,Ct],[-1,0,0])}}}};if(s.one)b(x,1,1),L([[t-m,u,g],[t-m,u,A],[t-1.5,u+.06,A],[t-1.5,u+.06,g]],nt(l,.8),[0,-1,0]);else{for(let O=-2;O<=1;O++){let N=x+O*s.p;if(N-s.p/2<A&&N+s.p/2>g-s.p)for(let G of[1,-1])b(N,G,G>0)}let w=x-2.5*s.p,$=x+1.5*s.p,q=t-m;L([[-q,d,w],[q,d,w],[q,d,$],[-q,d,$]],y(s.fl),[0,1,0],[.6,.6,.8,.8]);for(let O of[1,-1])L([[O*(q-.04),u-.18,w],[O*(q-.04),u-.18,$],[O*(q-.36),u,$],[O*(q-.36),u,w]],l,[0,-1,0],[.8,.8,.9,.9]);L([[-q+.36,u,w],[q-.36,u,w],[q-.36,u,$],[-q+.36,u,$]],l,[0,-1,0],[.9,.9,.96,.96]);for(let O of[-q*.42,q*.42])L([[O-.05,u-.006,w],[O+.05,u-.006,w],[O+.05,u-.006,$],[O-.05,u-.006,$]],[1.25,1.22,1.12],[0,-1,0]);for(let[O,N]of[[w,1],[$,-1]]){L([[-q,d,O],[q,d,O],[q,u,O],[-q,u,O]],l,[0,0,N],[.6,.6,.86,.86]);let G=O+N*.01;L([[-.36,d,G],[.36,d,G],[.36,d+1.95,G],[-.36,d+1.95,G]],c,[0,0,N],[1.5,1.5,1.9,1.9]),L([[-.2,d+1,G+N*.01],[.2,d+1,G+N*.01],[.2,d+1.75,G+N*.01],[-.2,d+1.75,G+N*.01]],y("#9fb4c4"),[0,0,N])}if(s.seat==="chair"||s.seat==="bench"){let O=s.seat==="bench",N=O?.98:1.17,G=O?1.05:1,M=[[t-m-.5,t-m-.06],[t-m-.98,t-m-.54]],C=y(s.s2),H=M.concat(M.map(([U,k])=>[-k,-U])).filter(([U,k])=>t>1.45||Math.abs(U+k)/2>.3);for(let U=1;U<5;U++){let k=.12-G*U-.06;if(k<w+.3)break;for(let[R,z]of H){B(R,z,d+.38,d+N-.1,k-.09,k,h);for(let ct=0;ct<16;ct++){let xt=ct/16,st=(ct+1)/16,vt=(1-Math.sqrt(1-xt*xt))*.62;B(R+vt*.16,z-vt*.16,d+N-.1+xt*.1,d+N-.1+st*.1,k-.085,k-.005,h)}O?B(R+.02,z-.02,d+N+0,d+N+.03,k-.07,k-.04,y("#b7bec4")):(B(R+.05,z-.05,d+N-.24,d+N-.02,k-.095,k+.006,C),B(R+.06,z-.06,d+.66,d+.9,k,k+.022,y("#70757c")),B(R+.18,z-.18,d+.9,d+.925,k,k+.03,c),B(R+.04,z-.04,d+.42,d+.6,k,k+.016,nt(h,.7))),B(R,z,d+.36,d+.46,k-.56,k-.08,nt(h,.9))}}for(let[U,k]of M)B(U,k,d+.36,d+.46,-.1,.5,nt(h,.95));for(let[U,k]of H)B(U,k,d+.4,d+N-.1,.62,.72,h)}if(s.seat==="berth")for(let O of[1,-1])for(let N of[-1.5,1]){let G=O>0?t-m-1.75:-t+m,M=O>0?t-m:-t+m+.62;if(O<0&&N<0)continue;let C=N<0?1:-1,H=(U,k)=>C>0?[N+U,N+k]:[N-k,N-U];B(G,M,d,u-.02,N-.03,N+.03,nt(l,.95)),B(G+.05,M-.02,d+.62,d+1.12,...H(.03,.1),h),B(G+.05,M-.02,d+.36,d+.46,...H(.03,.62),h),B(G+.05,M-.02,d+1.66,d+1.73,...H(.03,.66),h),B(G+.05,M-.02,d+1.64,d+1.66,...H(.03,.68),y("#9aa2a9")),B(G+.06,G+.085,d+1.66,u,...H(.6,.62),y("#9aa2a9"))}if(s.seat==="long")for(let O of[1,-1]){let N=O>0?t-m-.46:-t+m,G=O>0?t-m:-t+m+.46,M=O>0?G-.07:N,C=O>0?G:N+.07;B(N,G,d+.4,d+.45,-1.55,1.4,h),B(M,C,d+.45,p-.2,-1.55,1.4,h);for(let U=-1.1;U<1.4;U+=.46)B(M-(O>0?.004:0),C+(O>0?0:.004),d+.45,p-.2,U-.006,U+.006,nt(h,.6));let H=O*(t-m-.5);B(H-.017,H+.017,d,u,-1.6,-1.566,y("#d3d9de")),B(H-.017,H+.017,d,u,1.45,1.484,y("#d3d9de"))}if(s.rail)for(let O of[1,-1]){let N=O*(t-m-.3),G=u-.3,M=y("#d3d9de"),C=y(i==="metro"?"#e8a23a":"#e9ecee");B(N-.015,N+.015,G,G+.03,w,$,M);for(let H=-4.3;H<2.4;H+=.42){B(N-.01,N+.01,G-.13,G,H-.014,H+.014,y("#4b5057"));for(let U of[-.052,.04])B(N-.008,N+.008,G-.25,G-.13,H+U,H+U+.012,C);B(N-.008,N+.008,G-.26,G-.246,H-.052,H+.052,C),B(N-.008,N+.008,G-.142,G-.13,H-.052,H+.052,C)}}if(s.sill){let O=d+.8,N=-.95,G=y("#b9c0c6");B(t-m-.34,t-m,O,O+.022,-1.12,-.5,y("#b8a98a")),zn(r,t-m-.1,O+.02,N,.19,.034,.034,y("#8fbcd8")),zn(r,t-m-.1,O+.21,N,.05,.03,.013,y("#8fbcd8")),zn(r,t-m-.1,O+.26,N,.022,.016,.016,y("#2c6fb0")),zn(r,t-m-.14,O+.02,-.68,.085,.026,.034,G)}}for(let w=0;w<r.n.length;w+=3){let $=r.n,q=$[w+1]>.5?1.1:$[w+1]<-.5?.94:Math.abs($[w+2])>.5?.88:.95;for(let O=0;O<3;O++)r.c[w+O]*=q}return{b:r,g:o,d:a,H:f-p,y0:p,y1:f}}var R0=[[0,"Chase","Follow from behind"],[1,"Front","What the driver sees"],[8,"Back","What the guard sees, looking back down the line"],[5,"Window","Window seat. Press again for the other side"],[2,"Side","From the side"],[7,"Wheels","Down by the wheels"],[6,"Passing","Stand beside the line and watch it go by"],[3,"Aerial","From the air"],[4,"Orbit","Turn all round it"]],gy={auto:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M9 2v1M3 8h1M4.8 3.8l.7.7M13.2 3.8l-.7.7M8 19h9a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 8 13a3 3 0 0 0 0 6z"/></svg>',clear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 5v3M4.5 9l1.8 1.6M19.5 9l-1.8 1.6M8 21h8"/></svg>',rain:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 7 8a3 3 0 0 0 0 6zM8 18l-1 3M12.5 18l-1 3M17 18l-1 3"/></svg>',fog:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11h10a3 3 0 0 0 .3-6A5.5 5.5 0 0 0 7 6a2.5 2.5 0 0 0 0 5zM4 15h16M6 19h12"/></svg>'},xy='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',_y='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',yy='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',vy=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function K3(i){let t=i.get(),e=i.q,n=document.createElement("div");n.className="r3",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","3D ride: "+t.name),n.innerHTML=`<style>${dy}</style><canvas tabindex="0" role="img" aria-label="3D view of the ride. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${vy(t.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-wx></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${R0.map(([S,_,P])=>`<button type="button" data-c="${S}" aria-pressed="${!S}" title="${P}">${_}</button>`).join("")}</div></div>
   <div class="r3-h" aria-hidden="true">${e.phone?"Tap":"Click"} again to show the controls</div>
   <div class="r3-l" role="status">${i.road?"Building the road\u2026":"Building the line\u2026"}</div>`,document.body.appendChild(n);let s=S=>n.querySelector(S),r=s("canvas"),o;try{o=new Dh({canvas:r,antialias:!e.saver,powerPreference:e.saver?"low-power":"default"})}catch(S){throw n.remove(),S}let a=i.unit?z_(i.unit):null,l=i.hsr||null,c=i.road||null,h=i.metro||l?10.4:0,p=c?0:a?a.n*(a.L+qi):i.rake?(i.rake.cars.length+1)*(Di+qi)+Rs:16*(Ks+So),f=c?-.3:-.9-h,u=c?sy:R_,d=a,x=c?45:Math.max(i.metro?62:130,Math.min(i.rake&&i.rake.goods?170:300,p/2+9)),m=x;d&&(d.c=i.unit.c);let g=e.saver?.35:e.phone?.65:1,A=e.saver?720:1200,B=e.saver?360:600,L=A,F=B;c&&(c.K=ma[c.kind]||ma.ord,c.truck=!!c.K.truck,c.city=/city/.test(c.kind)),I_(l&&l.nose,l&&!l.semi,l&&l.dd),o.outputColorSpace=wi,o.shadowMap.enabled=!e.saver,o.shadowMap.type=uo;let T=new Za,b=new Ai(50,1,.3,4200);T.fog=new Ya("#bcd3e6",220,e.saver?680:1080);let w=new sc("#dcebff","#8b8468",1.5),$=new ra("#fff2dc",2.6),q=new ac("#fff3d6",0,220,.27,1,1);if(T.add(w,$,$.target,q,q.target),!e.saver){let S=e.phone?1024:2048;$.castShadow=!0,$.shadow.mapSize.set(S,S*2),$.shadow.bias=-6e-4,$.shadow.normalBias=.06,$.shadow.camera.near=10,$.shadow.camera.far=700}let O=e.saver?null:new ra("#000000",0),N=new Ai(1,1,.01,.02),G=null;if(O){let S=e.phone?1024:2048,_=O.shadow,P=600;O.castShadow=!0,_.mapSize.set(S,S),_.bias=-.0012,_.normalBias=.5,_.autoUpdate=!1,Object.assign(_.camera,{near:10,far:1700,left:-P,right:P,bottom:-P,top:P}),_.camera.updateProjectionMatrix(),T.add(O,O.target),N.position.set(0,9e4,0),N.lookAt(0,1e5,1)}function M(){if(!O)return;let S=$.position.clone().sub($.target.position).normalize(),_=T.children.reduce((D,E)=>D+(E.userData.ch71?E.id:0),0);if(G&&G.n===_&&G.p.distanceTo(Bs)<45&&G.d.dot(S)>.99995)return;G={n:_,p:Bs.clone(),d:S},O.target.position.copy(Bs),O.position.copy(Bs).addScaledVector(S,800),O.shadow.needsUpdate=!0;let P=T.children.filter(D=>D.visible&&!D.isLight&&!D.userData.ch71);P.forEach(D=>D.visible=!1),$.shadow.autoUpdate=!1,o.render(T,N),$.shadow.autoUpdate=!0,P.forEach(D=>D.visible=!0)}let C={top:{value:new Ze},hor:{value:new Ze},sunC:{value:new Ze},sd:{value:new Gt(0,1,0)},md:{value:new Gt(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}},H=new mn(new nc(3800,32,20),new is({uniforms:C,side:Ti,depthWrite:!1,fog:!1,defines:e.saver?{}:{CL:1},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));H.renderOrder=-10,H.frustumCulled=!1,T.add(H);let U=(()=>{let S=Hh(11),_=[];for(let E=0;E<900;E++){let Pt=S()*6.2832,Et=.06+S()*.94,Wt=Math.sqrt(1-Et*Et);_.push(Math.cos(Pt)*Wt*3600,Et*3600,Math.sin(Pt)*Wt*3600)}let P=new Zn;P.setAttribute("position",new un(_,3));let D=new ea(P,new fo({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));return D.renderOrder=-9,D.frustumCulled=!1,D})();T.add(U);let k=(()=>{let S=new Zn,_=180,P=[],D=[];for(let Pt=0;Pt<=_;Pt++){let Et=Pt/_*6.2832;if(P.push(Math.sin(Et)*1500,-1,Math.cos(Et)*1500,Math.sin(Et)*1500,.2+yo(Math.cos(Et)*5+20,Math.sin(Et)*5+20),Math.cos(Et)*1500),Pt<_){let Wt=Pt*2;D.push(Wt,Wt+1,Wt+2,Wt+1,Wt+3,Wt+2)}}S.setAttribute("position",new un(P,3)),S.setIndex(D);let E=new mn(S,new ri({color:"#88aaaa",fog:!1,side:Hi,depthWrite:!1}));return E.frustumCulled=!1,E.renderOrder=-8,E})(),R=(()=>{let S=k.geometry.attributes.position.array,_=[],P=[],D=180;for(let Et=0;Et<=D;Et++){let Wt=S[Et*6],W=S[Et*6+2],pt=S[Et*6+4],Mt=.6+.07*wr(Et*1.3,5);if(_.push(Wt*.999,Math.min(pt,Mt),W*.999,Wt*.999,Math.max(pt,Mt*0+Math.min(pt,Mt)),W*.999),Et<D){let ae=Et*2;P.push(ae,ae+1,ae+2,ae+1,ae+3,ae+2)}}let E=new Zn;E.setAttribute("position",new un(_,3)),E.setIndex(P);let Pt=new mn(E,new ri({color:"#ffffff",fog:!1,side:Hi,depthWrite:!1}));return Pt.frustumCulled=!1,Pt.renderOrder=-7,Pt.visible=!1,Pt})();T.add(k,R);let z=K_(),X=iy(),ct=new ss({vertexColors:!0}),xt=new ri({vertexColors:!0}),st=new ss({map:z}),vt=new Qo({color:"#3a4048"}),ht=new xr({vertexColors:!0,roughness:.42,metalness:.08}),At=new ri({vertexColors:!0,transparent:!0,blending:_r,depthWrite:!1,fog:!1}),Lt=new xr({vertexColors:!0,roughness:.07,metalness:.35}),ot=new ri({color:"#ffffff"}),Ct=new ri({color:"#4a1a1c"}),J=new fo({map:X,color:"#ffe3a8",size:5,transparent:!0,blending:_r,depthWrite:!1}),Y=new ri({color:"#ffca7a",transparent:!0,opacity:0,blending:_r,depthWrite:!1}),rt=new ri({color:"#ffffff"}),_t=new ri({vertexColors:!0,side:Hi}),Ht=new ri({color:"#ff3333"}),Dt=new ri({color:"#ff3333"}),Ft=new ri({color:"#b0641c"}),Ot=[];if(z.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),!e.saver){let S=ty();ht.envMap=Lt.envMap=S,ht.roughness=.34}let yt=[[-1e9,"nh2"]],kt=null,re="",Rt="",bt=1e3,Z=[],fe=[],ge=[],de=[],oe=[],We=[],Me=0;function Ne(){if(Rt=t.key,Zh=-1,ci={i:-1,ti:-1e3,T:0},bt=1e3*Math.min(1,(l?320:c?95:150)/(t.tot/Math.max(.01,t.Lh||1))),Z=t.st.map(P=>({s:P[2]*bt,en:P[0],mr:P[1],tag:P[3]})),!c){let P=1e9;for(let D=1;D<Z.length;D++)P=Math.min(P,Math.abs(Z[D].s-Z[D-1].s));x=Math.min(m,Math.max(i.metro?62:130,P*.4))}c&&(yt=(t.rb&&t.rb.length?t.rb:[[0,"nh2"]]).map(P=>[P[0]*bt,bo[P[1]]?P[1]:"nh2"]),yt[0][0]=-1e9,xe=NaN),fe=t.rg.map(P=>[P[0]*bt,Ps[C0[P[1]]||P[1]]||Ps.plains]);let S=P=>Z.reduce((D,E)=>Math.abs(E.s-P)<Math.abs(D-P)?E.s:D,-1e9),_=P=>{let D=S((P[0]+P[1])/2);return D<P[0]+(P[1]-P[0])/2?P[0]=Math.max(P[0],D+x+(c?75:190)):P[1]=Math.min(P[1],D-x-(c?75:190)),P};if(c){let P=(t.rx||[]).map(D=>{let E=/tunnel|uwt/.test(D[2]),Pt=(D[0]+D[1])/2*bt,Et=$e((D[1]-D[0])*bt,E?170:D[2]==="bridge"?60:130,E||D[2]==="elev"?9e3:700);return[E,D,_([Pt-Et/2,Pt+Et/2])]}).filter(D=>D[2][1]-D[2][0]>50);de=P.filter(D=>D[0]).map(([,D,E])=>[E[0],E[1],(D[3]||"").split(" \xB7 ")[0],D[1]-D[0]]),ge=P.filter(D=>!D[0]).map(([,D,E])=>{let Pt=D[2]==="bridge"||/river|creek|sea|setu|lake/i.test(D[3]||"");return[E[0],E[1],Pt?11:8,Pt?"c":"f",D[3]||"",Pt?50:110]}).sort((D,E)=>D[0]-E[0]),ge=ge.filter((D,E)=>!de.some(Pt=>Pt[1]>D[0]-D[5]-40&&Pt[0]<D[1]+D[5]+40)&&!(E&&ge[E-1][1]+ge[E-1][5]+D[5]+10>D[0])),oe=[]}else de=(t.tn||[]).map(P=>{let D=(P[0]+P[1])/2*bt,E=Math.max(170,(P[1]-P[0])*bt);return _([D-E/2,D+E/2,P[2],P[1]-P[0]])}).filter(P=>P[1]-P[0]>120),ge=(t.br||[]).filter(P=>!h||P[2]).map(P=>{let D=P[3]||"",E=D&&D!=="Chenab Bridge",Pt=P[2]?D?E?"v":"a":"r":"m",Et=Pt==="m"?$e(P[1]*2e3,24,60):E?P[1]*2e3:$e(P[1]*1e3,160,900);return _([P[0]*bt-Et/2,P[0]*bt+Et/2,{m:5,r:15,v:D==="Panval viaduct"?60:38,a:130}[Pt],Pt,D,Pt==="m"?14:Pt==="r"?70:Pt==="v"?90:220])}).filter(P=>P[1]-P[0]>20&&!de.some(D=>D[1]>P[0]-P[5]-30&&D[0]<P[1]+P[5]+30)).sort((P,D)=>P[0]-D[0]),oe=(t.gt||[]).map(P=>P*bt).filter(P=>Math.abs(S(P)-P)>x+120&&!de.some(D=>P>D[0]-90&&P<D[1]+90)&&!ge.some(D=>P>D[0]-D[5]-30&&P<D[1]+D[5]+30));t.rg.forEach((P,D)=>{let E=P[0]*bt,Pt=(D+1<t.rg.length?t.rg[D+1][0]:t.tot)*bt;if(!(Pt-E<500)){if(P[1]==="subsea"){let Et=_([E+150,Pt-150,"Undersea tunnel",(Pt-E)/bt]);Et[1]-Et[0]>200&&de.push(Et)}else if(P[1]==="ocean"){let Et=_([E+120,Pt-120,15,"o","Sea bridge",90]);Et[1]-Et[0]>200&&(ge=ge.filter(Wt=>Wt[1]<Et[0]-160||Wt[0]>Et[1]+160),ge.push(Et),oe=oe.filter(Wt=>Wt<Et[0]-150||Wt>Et[1]+150))}}}),de=de.filter(P=>!ge.some(D=>D[3]==="o"&&P[1]>D[0]-140&&P[0]<D[1]+140)),We=[],Tt=null,t.st.forEach((P,D)=>{P[0]==="Agra"&&We.push([P[2]*bt+700,-330,"taj"],[P[2]*bt-900,-330,"taj"])}),Me=Je(t.st.length,Math.round(t.tot*10))*1e6|0;{let P=t.st[t.st.length-1];ot.map&&ot.map.dispose(),ot.map=ey(P[0],P[1]),ot.needsUpdate=!0}s("[data-tk]").innerHTML=t.st.slice(1,-1).map(P=>`<u style="left:${(P[2]/t.tot*100).toFixed(2)}%"></u>`).join(""),re=t.st[0][0]+" \u2192 "+t.st[t.st.length-1][0],s("[data-rt]").textContent=re}let j=S=>{let _=0;for(;_<fe.length-1&&fe[_+1][0]<=S;)_++;let P=fe[_][1],D=fe[_+1],E=fe[_-1],Pt=280;return D&&D[0]-S<Pt?[P,D[1],.5*(1-(D[0]-S)/Pt)]:E&&S-fe[_][0]<Pt?[P,E[1],.5*(1-(S-fe[_][0])/Pt)]:[P,P,0]},I=(S,_)=>Bt(S[0][_],S[1][_],S[2]),Tt=null,le=[],ie=[],ye=[],Te=S=>{let _=Math.floor(S/100);if(_!==Tt){Tt=_;let P=_*100-240,D=P+580;le=de.filter(E=>E[1]>P&&E[0]<D),ie=ge.filter(E=>E[1]+E[5]>P&&E[0]-E[5]<D),ye=oe.filter(E=>E>P&&E<D)}},Qt=S=>{Te(S);let _=0;for(let P of ie)_=Math.max(_,gn(P[0]-P[5],P[0]+P[5]*.12,S)*(1-gn(P[1]-P[5]*.12,P[1]+P[5],S)));return _},ee=(S,_=0)=>{for(let P of de)if(S>P[0]-_&&S<P[1]+_)return P;return null},we=(S,_)=>{let P=1-Math.abs(2*wr(S,_)-1),D=1-Math.abs(2*wr(S*2.1+9,_*2.1+4)-1);return Math.pow(P*.68+D*.32,1.6)};function it(S,_,P){P=P||j(S),Te(S);let D=Math.abs(_),E=I(P,"r"),Pt=I(P,"l"),Et=I(P,"sea"),Wt=I(P,"mt"),W=I(P,"tc"),pt=I(P,"lag"),Mt=f,ae=0,$t=null;c&&($t=Re(S),ae=1-gn(60,130,Ee(S)[0]));let jt=c?$t.XR+2+6*ae:13,te=c?Bt(14,40,ae)-Math.min(0,$t.XL+6):31;if(_>jt?Mt+=gn(jt,(E>40?190:130)+jt-13,_)*E*(.25+1.1*yo(S/210,_/170+3)):_<-te&&(Mt+=gn(te,Pt<0?170:150,D)*Pt*(.25+1.1*yo(S/230+40,_/180))),D>330&&(Mt+=gn(330,820,D)*I(P,"far")*yo(S/420+9,_/400)*(_>0?1-Et:1)),Wt&&D>95&&(Mt+=gn(95,560,D)*Wt*we(S/560+(_<0?31:0),_/430+(_<0?17:0))*(_>0?1-Et:1)),W&&Mt>12){let ve=Mt/42,De=Math.floor(ve);Mt=Bt(Mt,(De+gn(.45,.95,ve-De))*42,W)}if(Et&&_>32){let ve=c?_-Math.max(0,$t.XR-22):_;Mt=Bt(Mt,-6-h,gn(34,60+14*wr(S/70,5),ve)*Et)}if(pt&&_<-36&&(Mt=Bt(Mt,-4.5-h,gn(38,52+10*wr(S/60,8),D)*(1-gn(150,175+30*wr(S/90,3),D))*pt)),!(Et>.3&&_>30))for(let ve of ye){let De=(1-gn(7,34,Math.abs(S-ve)))*(1-gn(70,170,D));De&&(Mt=Bt(Mt,-.9-h,De))}if(ie.length){let ve=Qt(S);if(ve){let De=15,ln=0;for(let _n of ie)S>_n[0]-_n[5]&&S<_n[1]+_n[5]&&(De=_n[2],ln=_n[3]==="o");Mt=Bt(Mt,-De+(D>300&&!ln?6:0)+(De>20?D*.12*(.4+yo(S/90,_/90)):0),ve)}}for(let ve of le){let De=Math.max(ve[0]-S,S-ve[1]);if(De>130)continue;let ln=1-.55*gn(60,330,D),_n=De<=0?17+Math.min(70,-De*.3)*(.45+yo(S/90,_/90)):17,jn=De<=0?1:1-gn(0,130,De),Un=Bt(Mt,Math.max(Mt,_n*ln),jn);if(c){let Bn=$t.XL-2.5,Qn=$t.XR+2.5;Mt=De<=0?Un:_<Bn?Bt(Mt,Un,$e((Bn-_)/7)):_>Qn?Bt(Mt,Un,$e((_-Qn)/7)):Mt}else Mt=De<=0?Un:_<-6.4?Bt(Mt,Un,$e((-6.4-_)/7.6)):_>11.2?Bt(Mt,Un,$e((_-11.2)/6.8)):Mt}let he=I(P,"vl");he&&_<-42&&(Mt=Bt(Mt,-150+60*yo(S/160,_/120),he*gn(42,190,-_)*(1-gn(480,820,-_))));let _e=I(P,"est");return _e&&_>-330&&(Mt=Bt(Mt,Math.min(Mt,-6-h),_e*(h?1:gn(13,24,Math.abs(_-2)))*(1-gn(250,330,-_)))),Mt}let se=new Map,ne=null;function dt(S,_,P,D){let E=xa(_),Pt=Math.hypot(1,E);return[vo(_)-S.cx+P/Pt,D,-(_-S.s0)+P*E/Pt]}function qt(S,_,P,D,E=0){let Pt=dt(S,_,P,D),Et=Math.atan2(xa(_),1)+E;return{c:S,x:Pt[0],y:Pt[1],z:Pt[2],rx:Math.cos(Et),rz:Math.sin(Et)}}function Zt(S,_,P,D,E,Pt,Et,Wt=15){let W=Math.max(1,Math.ceil((D-P)/Wt));for(let pt=0;pt<W;pt++){let Mt=Bt(P,D,pt/W),ae=Bt(P,D,(pt+1)/W);S.quad(dt(_,ae,...E),dt(_,ae,...Pt),dt(_,Mt,...Pt),dt(_,Mt,...E),Et)}}let He=y("#8d959e"),fn=S=>{let _=S.n*S.w-S.w/2,P=_+S.m;return[-S.w/2,_,P,P+S.n*S.w,S.l,S.w]},xe=NaN,Xe=null;function Re(S){if(S===xe)return Xe;let _=0;for(;_<yt.length-1&&yt[_+1][0]<=S;)_++;let P=bo[yt[_][1]],D=yt[_+1],E=yt[_-1],Pt=P,Et=0;D&&D[0]-S<40?(Pt=bo[D[1]],Et=.5*(1-(D[0]-S)/40)):E&&S-yt[_][0]<40&&(Pt=bo[E[1]],Et=.5*(1-(S-yt[_][0])/40));let Wt=fn(P),W=Et?fn(Pt):Wt,pt=Wt.map((Mt,ae)=>Bt(Mt,W[ae],Et));return xe=S,Xe={L:pt[0],OR:pt[1],OL:pt[2],OE:pt[3],sh:pt[4],w:pt[5],A:P,ty:yt[_][1],XL:pt[0]-pt[4],XR:pt[3]+pt[4],t:Et}}let Ee=S=>{let _=1e9,P=null;for(let D of Z){let E=Math.abs(D.s-S);E<_&&(_=E,P=D)}return[_,P]},xn=S=>/toll/i.test(S.en)||!c.city&&/check ?naka/i.test(S.en)?"toll":c.truck?"truck":S.tag||/mall|dhaba|food/i.test(S.en)?"food":"bus";function ai(S,_,P,D,E,Pt,Et,Wt,W,pt,Mt,ae,$t){let jt=!e.saver,te=(v,K,et,at,ft,Yt=_,tt=P,St=D,mt=15)=>{let Q=Math.max(1,Math.ceil((tt-Yt)/mt)),Xt=(wt,Ut)=>typeof wt=="function"?wt(Ut):wt;for(let wt=0;wt<Q;wt++){let Ut=Bt(Yt,tt,wt/Q),ue=Bt(Yt,tt,(wt+1)/Q),Vt=Re(Ut),ut=Re(ue),It=dt(S,ue,Xt(K,ut),Xt(at,ut)),ce=dt(S,ue,Xt(v,ut),Xt(et,ut)),pe=dt(S,Ut,Xt(v,Vt),Xt(et,Vt)),Ae=dt(S,Ut,Xt(K,Vt),Xt(at,Vt));St.quad(It,ce,pe,Ae,typeof ft=="function"?ft(Re((Ut+ue)/2),(Ut+ue)/2):ft)}},he=(v,K,et,at,ft,Yt,tt)=>te(v,K,et,et,at,ft,Yt,tt),_e=(v,K,et,at,ft,Yt,tt,St,mt,Q=D)=>Q.box(qt(S,v,K,0),et,at,ft,Yt,tt,St,mt),ve=(v,K,et,at,ft,Yt,tt)=>{ae(v);let St=ae(new ss({map:v,emissive:"#ffffff",emissiveMap:v,emissiveIntensity:0})),mt=new mn(ae(new ns(K,et)),St),Q=qt(S,at,ft,0);return Ot.push(St),mt.rotation.y=tt-Math.atan2(Q.rz,Q.rx),mt.position.set(Q.x,Yt,Q.z),S.g.add(mt),mt},De=(v,K,et,at=8)=>{let ft=qt(S,v,K,0),Yt=y("#8a929b");D.box(ft,-.08,.08,0,at,-.08,.08,Yt),D.box(ft,et>0?0:-2.2,et>0?2.2:0,at-.1,at+.02,-.05,.05,Yt),E.box(ft,et>0?1.4:-2.3,et>0?2.3:-1.4,at-.2,at-.1,-.16,.16,[1,.9,.68]),Et.push(...dt(S,v,K+et*1.85,at-.3))},ln=(v,K,et=0)=>{for(let at=Math.ceil((_-et)/v)*v+et;at<P;at+=v)K(at,Re(at))},_n=(v,K=0)=>ee(v,K),jn=v=>Qt(v)>.02,Un=v=>Wt.find(K=>Math.abs(K.s-v)<x+12),Bn=y("#e9e6dc"),Qn=y("#eeb82e"),In=y("#c4c0b8"),ks=y("#22252a"),qn=y("#9aa2ab"),Io=y("#6f8f46");he(v=>v.XL,v=>v.L,-.025,v=>y(v.A.sh)),he(v=>v.OE,v=>v.XR,-.025,v=>y(v.A.sh));let Kn=(v,K)=>nt(y(v.A.c),.95+Je(Math.round(K),3)*.1);he(v=>v.L,v=>v.OR,0,Kn),he(v=>v.OL,v=>v.OE,0,Kn),te(v=>v.XL-1.5,v=>v.XL,-.4,-.025,v=>nt(y(v.A.sh),.85)),te(v=>v.XR,v=>v.XR+1.5,-.025,-.4,v=>nt(y(v.A.sh),.85));for(let v=0;v<Jn;v++){let K=_+v*15,et=K+15,at=Re(K+7.5),ft=at.A,Yt=.03;if(!ft.ln)continue;let tt=(St,mt,Q)=>he(Xt=>St(Xt)-mt/2,Xt=>St(Xt)+mt/2,Yt,Q,K,et);ft.ln>1&&(tt(St=>St.L+.14,.12,Bn),tt(St=>St.OE-.14,.12,Bn)),ft.m&&(tt(St=>St.OR-.14,.12,Qn),tt(St=>St.OL+.14,.12,Qn)),ft.ln===3&&(tt(St=>St.OR-.1,.1,Qn),tt(St=>St.OR+.1,.1,Qn))}ln(9,(v,K)=>{if(!K.A.ln||K.t>.3)return;let et=at=>D.up(dt(S,v,at-.07,.03),dt(S,v,at+.07,.03),dt(S,v+3,at+.07,.03),dt(S,v+3,at-.07,.03),Bn);!K.A.m&&K.A.ln!==3&&et(K.OR);for(let at=1;at<K.A.n;at++)et(K.L+at*K.w),et(K.OL+at*K.w)});for(let v=0;v<Jn;v++){let K=_+v*15,et=K+15,at=Re(K+7.5),ft=at.A;if(at.OL-at.OR<.7)continue;let Yt=(mt,Q,Xt,wt)=>he(mt,Q,Xt,wt,K,et),tt=mt=>mt.OR,St=mt=>mt.OL;if(ft.rail){if(Yt(tt,St,.02,nt(y(ft.sh),.95)),ft===bo.nh8){let mt=Q=>(Q.OR+Q.OL)/2;te(Q=>mt(Q)-.3,Q=>mt(Q)-.12,0,.9,In,K,et),te(Q=>mt(Q)+.12,Q=>mt(Q)+.3,.9,0,In,K,et),Yt(Q=>mt(Q)-.12,Q=>mt(Q)+.12,.9,nt(In,1.05))}}else te(tt,tt,0,.24,In,K,et),te(St,St,.24,0,In,K,et),Yt(tt,Q=>Q.OR+.25,.24,In),Yt(Q=>Q.OL-.25,St,.24,In),Yt(Q=>Q.OR+.25,Q=>Q.OL-.25,.24,ft.m>2?Io:nt(In,.9))}Wt.some(v=>xn(v)==="toll")||ln(5,(v,K)=>{let et=K.OL-K.OR,at=(K.OR+K.OL)/2;if(!(et<.7||_n(v,4)||jn(v)&&et>2)){if(et>2&&!K.A.rail){if(W()<.9){let ft=dt(S,v+W()*2,at+(W()-.5)*.8,.75);Fn(D,...ft,.8+W()*.4,.6+W()*.35,nt(y(tn(pt.lf,W)),.95+W()*.2),W),W()<.5&&Fn(D,ft[0]+.3,ft[1]+.45,ft[2],.38,.25,y(tn(["#d9487d","#e8e4da","#e07a3a"],W)),W)}}else if(et<2){for(let ft=0;ft<4;ft++){let Yt=qt(S,v+ft*1.25,at,.24);D.box(Yt,-.03,.03,0,.95,-.03,.03,y("#2f7a4a"))}te(ft=>(ft.OR+ft.OL)/2-.02,ft=>(ft.OR+ft.OL)/2-.02,1,1.08,y("#2f7a4a"),v,v+5),te(ft=>(ft.OR+ft.OL)/2+.02,ft=>(ft.OR+ft.OL)/2+.02,1.08,1,y("#2f7a4a"),v,v+5)}}});let Si=(v,K,et,at)=>{te(ft=>v(ft)+(K>0?.05:-.05),ft=>v(ft)+(K>0?.05:-.05),...K>0?[.78,.48]:[.48,.78],qn,et,at),te(ft=>v(ft)-(K>0?.03:-.03),ft=>v(ft)-(K>0?.03:-.03),...K>0?[.48,.78]:[.78,.48],nt(qn,.75),et,at)};for(let v=0;v<Jn;v++){let K=_+v*15,et=K+15,at=K+7.5,ft=Re(at);if(!ft.A.rail||_n(at,12)||jn(at))continue;let Yt=[];Un(at)||Yt.push([tt=>tt.XL-.3,1],[tt=>tt.XR+.3,-1]),ft.ty==="acx"&&Yt.push([tt=>tt.OR+.6,-1],[tt=>tt.OL-.6,1]);for(let[tt,St]of Yt){Si(tt,St,K,et);for(let mt=0;mt<(jt?4:2);mt++)_e(K+2+mt*3.75,tt(ft),-.05,.05,-.3,.8,-.05,.05,nt(qn,.7))}}for(let v=0;v<Jn;v++){let K=_+v*15,et=K+15,at=K+7.5,ft=Re(at);if(!(_n(at,10)||jn(at))){if(ft.ty==="city"){let Yt=y("#b4aca0");Un(at)||he(tt=>tt.XL-13.5,tt=>tt.XL-3,-.06,nt(y("#9d968a"),1),K,et);for(let tt of[1,0]){if(tt&&Un(at))continue;let St=tt?Q=>Q.XL-3:Q=>Q.XR,mt=tt?Q=>Q.XL:Q=>Q.XR+3;he(St,mt,.17,Yt,K,et),te(tt?mt:St,tt?mt:St,...tt?[.17,-.02]:[-.02,.17],In,K,et),te(tt?St:mt,tt?St:mt,...tt?[-.4,.17]:[.17,-.4],In,K,et);for(let Q=0;Q<(jt?8:0);Q++){let Xt=K+Q*1.875,wt=tt?Ut=>Ut.XL+.005:Ut=>Ut.XR-.005;te(wt,wt,...tt?[.17,-.02]:[-.02,.17],Q%2?ks:Qn,Xt,Xt+1.875),he(tt?Ut=>Ut.XL-.28:Ut=>Ut.XR,tt?Ut=>Ut.XL:Ut=>Ut.XR+.28,.18,Q%2?ks:Qn,Xt,Xt+1.875)}}}else if(ft.ty==="ghat"&&!Un(at))for(let Yt=0;Yt<6;Yt++)for(let tt of I(Mt,"l")<0?[ft.XL-.35]:[ft.XL-.35,ft.XR+.35])_e(K+1.25+Yt*2.5,tt,-.2,.2,-.5,.72,-.85,.85,Yt&1?Bn:ks)}}for(let v=Math.floor(_/Vh);v*Vh<P;v++){let K=E0(v);if(!K||K.s<_||K.s>=P)continue;let et=Re(K.s);if(et.ty!=="city"||_n(K.s,10)||jn(K.s)||K.l&&Z.some(tt=>Math.abs(tt.s-K.s)<x+16)||Z.some(tt=>xn(tt)==="toll"&&Math.abs(tt.s-K.s)<70))continue;let at=qt(S,K.s,K.l?et.XL-2.45:et.XR+2.45,.17),ft=y(["#c0392b","#1f7a4d","#1f5fa8","#d98a1f"][v&3]),Yt=y("#f4efe2");D.box(at,-.42,.42,.45,.95,-.95,.95,ft),D.box(at,-.48,.48,.95,1,-1.02,1.02,y("#c9cdd2"));for(let tt of[-.65,.65])D.box(at,-.5,.5,0,.5,tt-.05,tt+.05,y("#22252a"));for(let tt of[-.95,.95])D.box(at,-.03,.03,1,2.15,tt-.03,tt+.03,qn);for(let tt=0;tt<4;tt++)D.box(at,-.75,.75,2.15,2.22,-1.15+tt*.575,-.575+tt*.575,tt&1?Yt:ft);for(let[tt,St,mt]of[[-.6,.28,"#b9bec4"],[0,.16,"#e0a63a"],[.55,.22,"#8a5a35"]])D.box(at,-.2,.2,1,1+St,tt-.2,tt+.2,y(mt));jt&&(E.box(at,-.06,.06,2.02,2.12,-.06,.06,[1,.93,.75]),Et.push(...dt(S,K.s,K.l?et.XL-2.45:et.XR+2.45,2.2)))}for(let v of["city","nh6","nh8"])ln(bo[v].lamp,(K,et)=>{if(et.ty!==v||_n(K,4)||et.OL-et.OR<.7||Wt.some(ft=>xn(ft)==="toll"&&Math.abs(ft.s-K)<30))return;let at=(et.OR+et.OL)/2;De(K,at,-1,v==="city"?8:10),De(K,at,1,v==="city"?8:10)});ln(45,(v,K)=>{if(!K.A.pole||_n(v,20)||jn(v)||_n(v+45,20))return;let et=K.XR+4.2,at=it(v,et),ft=y("#9c968a"),Yt=Re(v+45),tt=Yt.XR+4.2,St=it(v+45,tt);if(_e(v,et,-.11,.11,at-.5,at+8,-.11,.11,ft),_e(v,et,-.9,.9,at+7.4,at+7.52,-.05,.05,ft),!jn(v+45)&&Yt.A.pole)for(let mt of[-.8,0,.8])for(let Q=0;Q<4;Q++){let Xt=wt=>dt(S,v+45*wt,Bt(et,tt,wt)+mt,Bt(at,St,wt)+7.6-2.4*wt*(1-wt));Pt.push(...Xt(Q/4),...Xt((Q+1)/4))}}),pt.tr>6&&ln(17,(v,K)=>{if(!/state|nh2|pukka|single/.test(K.ty)||_n(v,12)||jn(v)||Un(v)||W()<.35)return;let et=K.XR+2+W()*1.2,at=dt(S,v+W()*5,et,it(v,et)-.1);if(b0(D,...at,pt,W()<pt.palm*.4,W,!1),!pt.pine)for(let[ft,Yt]of[[0,"#f2efe6"],[.5,"#b8322c"],[.9,"#f2efe6"]])D.box({...lt,x:at[0],y:at[1],z:at[2]},-.27,.27,ft+.1,ft+.5,-.27,.27,y(Yt))});let so=v=>Z.find(K=>K.s>v+60)||Z[Z.length-1];ln(bt*(bt>400?1:Math.ceil(700/bt)),(v,K)=>{if(v<bt*.5||_n(v,6)||jn(v)||Un(v))return;let et=so(v),at=K.XL-(K.ty==="city"?3.4:1.1),ft=/nh|acx/.test(K.ty)?"#f2c230":K.ty==="pukka"||K.ty==="single"?"#ff8a1a":"#2e9d4a";_e(v,at,-.32,.32,-.5,.92,-.14,.14,Bn),_e(v,at,-.33,.33,.62,.93,-.145,.145,y(ft)),ve(uy(et.en,Math.max(1,Math.round((et.s-v)/bt)),ft),.64,.86,v-.16,at,.47,0)}),ln(3600,(v,K)=>{if(_n(v,60)||_n(v+120,60)||jn(v)||Un(v))return;let et=Z.indexOf(so(v)),at=Z.slice(et,et+2).map(ft=>ft.en+"   "+Math.max(1,Math.round((ft.s-v)/bt)));if(K.A.n>1){let ft=y("#5c7a68"),Yt=K.XL-.9,tt=(K.OR+K.OL)/2,St=6.1;for(let wt of[Yt,tt])_e(v,wt,-.16,.16,-.5,St+2.3,-.16,.16,ft);for(let wt of[St+.2,St+1.9])te(()=>Yt,()=>tt,wt,wt,ft,v-.1,v+.1);let mt=qt(S,v,0,0);for(let wt of[St,St+1.9])D.box(mt,Yt,tt,wt,wt+.16,-.12,.12,ft);let Q=(Yt+tt)/2,Xt=Math.min(7,(tt-Yt)*.75);D.box(mt,Q-Xt/2-.05,Q+Xt/2+.05,St-.1,St+2.35,-.1,.14,ft),ve(ga(at,"#0b6b3a",768,256),Xt,2.4,v-.16,Q,St+1.12,0)}else{let ft=K.XL-2;for(let Yt of[-1.1,1.1])_e(v,ft+Yt,-.05,.05,-.5,3.3,-.05,.05,qn);_e(v,ft,-1.45,1.45,1.95,3.3,.02,.06,qn),ve(ga(at,"#0b6b3a",512,224),2.8,1.26,v,ft,2.63,0)}},2100);for(let v of ge){let K=v[5],et=Math.max(v[0]-K,_),at=Math.min(v[1]+K,P);if(at<=et)continue;let ft=mt=>mt.XL-.1,Yt=mt=>mt.XR+.1,tt=v[3]==="f",St=(mt,Q)=>{te(mt,mt,...Q>0?[.95,-.03]:[-.03,.95],In,et,at);let Xt=wt=>mt(wt)-Q*.28;te(Xt,Xt,...Q>0?[-1.5,.95]:[.95,-1.5],nt(In,.93),et,at),he(Q>0?Xt:mt,Q>0?mt:Xt,.95,nt(In,1.06),et,at)};St(ft,1),St(Yt,-1),te(mt=>Yt(mt)+.28,mt=>ft(mt)-.28,-1.5,-1.5,nt(In,.6),et,at);for(let mt=Math.ceil(et/6)*6;mt<at;mt+=6){let Q=Re(mt),Xt=Math.min(it(mt,Q.XL-1),it(mt,Q.XR+1));if(Xt>-3.4){let wt=Ut=>Ut;for(let[Ut,ue]of[[Q.XL-.38,-1],[Q.XR+.38,1]]){let Vt=Re(Math.min(at,mt+6)),ut=ue<0?Vt.XL-.38:Vt.XR+.38;te(()=>wt(Ut),()=>wt(Ut),...ue<0?[-4,-1.4]:[-1.4,-4],nt(In,.88),mt,Math.min(at,mt+6),D,6)}}else if(Math.round(mt/6)%5===0){let wt=(Q.XL+Q.XR)/2,Ut=(Q.XR-Q.XL)/2,ue=Ut>9?3:2;for(let Vt=0;Vt<ue;Vt++)_e(mt,wt+(Vt-(ue-1)/2)*Ut*.75,-.8,.8,Xt-2,-2.4,-.8,.8,nt(In,.92));_e(mt,wt,-Ut,Ut,-2.4,-1.5,-1.1,1.1,In)}}for(let mt=Math.ceil(et/30)*30;mt<at;mt+=30)!/city|nh6|nh8/.test(Re(mt).ty)&&v[1]-v[0]>90&&De(mt+15,Re(mt+15).XL-.24,1,8);if(tt){let mt=(v[0]+v[1])/2,Q=(Xt,wt)=>I(Mt,"lag")>.05?Math.max(it(Xt,wt),-1.3):it(Xt,wt);if(mt>=_&&mt<P&&!/sea|metro/i.test(v[4]||"")){let Xt=Q(mt,0)+.1,wt=y("#45454b");for(let Ut=-170;Ut<170;Ut+=8.5)D.up(dt(S,mt-5,Ut,Q(mt-5,Ut)+.2),dt(S,mt-5,Ut+8.5,Q(mt-5,Ut+8.5)+.2),dt(S,mt+5,Ut+8.5,Q(mt+5,Ut+8.5)+.2),dt(S,mt+5,Ut,Q(mt+5,Ut)+.2),wt);for(let Ut=0;Ut<7;Ut++){let ue=-70+W()*150,Vt=W()<.5;Sc(D,qt(S,mt+(Vt?2.4:-2.4),ue,Q(mt,ue)+.14,Vt?0:Math.PI),W,tn(["car","auto","scoot","van","bus"],W))}}}}for(let v of $t){let K=Re((v[0]+v[1])/2),et=K.OL-K.OR>2,at=et?[[K.XL-.5,K.OR+.6],[K.OL-.6,K.XR+.5]]:[[K.XL-.5,K.XR+.5]],ft=Math.max(v[0],_),Yt=Math.min(v[1],P),tt=4,St=new Pe,mt=0,Q=at.map(([wt,Ut])=>{let ue=(wt+Ut)/2,Vt=(Ut-wt)/2,ut=Math.min(3.6,Vt*.62),It=[[wt,-.4],[wt,1.5],[wt,tt]];for(let ce=1;ce<10;ce++){let pe=Math.PI*(1-ce/10);It.push([ue+Vt*Math.cos(pe),tt+ut*Math.sin(pe)])}return It.push([Ut,tt],[Ut,1.5],[Ut,-.4]),mt=Math.max(mt,tt+ut),It}),Xt=mt+1.6;if(Yt>ft){let wt=Math.max(1,Math.ceil((Yt-ft)/6));Q.forEach((Ut,ue)=>{let Vt=Ut[0][0],ut=Ut[Ut.length-1][0];for(let It=0;It<wt;It++){let ce=Bt(ft,Yt,It/wt),pe=Bt(ft,Yt,(It+1)/wt),Ae=(ce+pe)/2,Oe=Math.abs((Ae%18+18)%18-9)/9,Ge=Math.max(0,1-Math.min(Ae-v[0],v[1]-Ae)/40);for(let me=0;me<Ut.length-1;me++){let qe=Ut[me],en=Ut[me+1],Dn=(qe[1]+en[1])/2,yn=.24+.5*(1-Oe)*Math.max(.35,1-Math.abs(Dn-4.2)/6)+Ge*.3;St.quad(dt(S,ce,...qe),dt(S,ce,...en),dt(S,pe,...en),dt(S,pe,...qe),nt(Dn<2.2?ei([.82,.78,.66],[.8,.84,.88],Ge):ei([.6,.55,.46],[.75,.8,.85],Ge),yn*(.94+.1*Je(Math.round(Ae),me))))}St.up(dt(S,ce,Vt,.015),dt(S,ce,ut,.015),dt(S,pe,ut,.015),dt(S,pe,Vt,.015),nt([.34,.33,.32],.35+.45*(1-Oe)+Ge*.4));for(let me of ue?[K.OL+.14,K.OE-.14]:[K.L+.14,et?K.OR-.14:K.OE-.14])St.up(dt(S,ce,me-.06,.04),dt(S,ce,me+.06,.04),dt(S,pe,me+.06,.04),dt(S,pe,me-.06,.04),[.5,.48,.42])}for(let It=1;It<K.A.n;It++)for(let ce of et?[(ue?K.OL:K.L)+It*K.w]:[K.L+It*K.w,K.OL+It*K.w])for(let pe=Math.ceil(ft/9)*9;pe<Yt;pe+=9)St.up(dt(S,pe,ce-.07,.04),dt(S,pe,ce+.07,.04),dt(S,pe+3,ce+.07,.04),dt(S,pe+3,ce-.07,.04),[.5,.48,.42]);for(let It=Math.ceil(ft/18)*18;It<Yt;It+=18)for(let ce of[Vt+.12,ut-.12])St.box(qt(S,It,ce,0),-.1,.1,4.4,4.62,-.9,.9,[1,.93,.74])}),S.g.add(new mn(ae(St.geo()),_t))}for(let[wt,Ut]of[[v[0],-1],[v[1],1]]){if(wt<_||wt>=P)continue;let ue=me=>nt(y("#b0a898"),.92+Je(me,3)*.16),Vt=wt+Ut*.35,ut=(me,qe,en=Vt)=>dt(S,en,me,qe),It=(me,qe)=>D.quad(...Ut<0?me:[...me].reverse(),qe),ce=K.XL-10,pe=K.XR+10;Q.forEach(me=>{let qe=(me[0][0]+me[me.length-1][0])/2;for(let en=0;en<me.length-1;en++){let Dn=me[en],yn=me[en+1];Math.abs(Dn[0]-yn[0])>.01&&It([ut(...Dn),ut(...yn),ut(yn[0],Xt),ut(Dn[0],Xt)],ue(en));let ls=oo=>{let Pa=oo[0]-qe,Fi=Math.max(0,oo[1]-tt),Oi=Math.hypot(Pa,Fi)||1;return[oo[0]+Pa/Oi*.5,oo[1]+Fi/Oi*.5]},hs=wt+Ut*.6;It([ut(...Dn,hs),ut(...yn,hs),ut(...ls(yn),hs),ut(...ls(Dn),hs)],en&1?Bn:ks);let ro=[ut(...Dn,wt),ut(...yn,wt),ut(...yn,hs),ut(...Dn,hs)];D.quad(...Ut<0?ro:ro.reverse(),nt(In,.7))}});let Ae=[ce,...at.flat(),pe];for(let me=0;me<Ae.length;me+=2)for(let qe=-.5;qe<Xt;qe+=(Xt+.5)/5)for(let en=0;en<3;en++)It([ut(Bt(Ae[me],Ae[me+1],en/3),qe),ut(Bt(Ae[me],Ae[me+1],(en+1)/3),qe),ut(Bt(Ae[me],Ae[me+1],(en+1)/3),qe+(Xt+.5)/5),ut(Bt(Ae[me],Ae[me+1],en/3),qe+(Xt+.5)/5)],ue(en*7+Math.round(qe*9)+me));let Oe=qt(S,wt,(ce+pe)/2,0),Ge=(pe-ce)/2;D.box(Oe,-Ge-.6,Ge+.6,Xt,Xt+.8,...Ut<0?[-.6,.9]:[-.9,.6],In),It([ut(ce,Xt+.7),ut(pe,Xt+.7),ut(pe,18.4),ut(ce,18.4)],y("#6b5f52")),v[2]&&ve(T0(v[2],v[3]>=1?v[3].toFixed(1)+" km":Math.round(v[3]*100)*10+" m"),7.5,1.25,wt+Ut*.66,et?(at[0][0]+at[0][1])/2:(ce+pe)/2,Xt-.75,Ut<0?0:Math.PI)}}for(let v of Wt){let K=xn(v),et=Math.max(v.s-x,_),at=Math.min(v.s+x,P),ft=Re(v.s),Yt=Ut=>Ut>=_&&Ut<P,tt=c.city||pt.cty,St=y("#c9c2b4"),mt=y("#b8312f"),Q=y("#efe6d0"),Xt=y("#dfe6ea");if(K==="toll"){let Ut=qt(S,v.s,0,0);if(Yt(v.s)){let ue=ft.XL-2.2,Vt=ft.XR+2.2;D.box(Ut,ue,Vt,5.5,6.9,-7,7,Xt),D.box(Ut,ue-.1,Vt+.1,5.9,6.5,-7.1,7.1,y("#1f5fa8"));for(let It=ue+2;It<Vt-1;It+=4)E.box(Ut,It-.8,It+.8,5.42,5.5,-4,4,[1,.96,.85]),Et.push(...dt(S,v.s,It,5.3));let ut=[];for(let It=0;It<=ft.A.n;It++)ut.push(It?ft.L+It*ft.w:ft.L-.35);for(let It=0;It<=ft.A.n;It++)ut.push(It<ft.A.n?ft.OL+It*ft.w:ft.OE+.35);for(let It of ut)D.box(Ut,It-.2,It+.2,0,.26,-9,9,Qn),D.box(Ut,It-.18,It+.18,0,5.5,-5.2,-4.9,qn),D.box(Ut,It-.18,It+.18,0,5.5,4.9,5.2,qn),D.box(Ut,It-.2,It+.2,.26,2.5,-1.1,1.1,Xt),Yi(E,Ut,It+.22,1,1.2,2.1,-.8,.8,1),Yi(E,Ut,It-.22,-1,1.2,2.1,-.8,.8,1),D.box(Ut,It-.06,It+.06,.2,1.2,-2.6,-2.45,Qn),D.box(Ut,It-.05,It+.05,1.1,4,-2.56,-2.48,mt),E.box(Ut,It-.16,It+.16,4.6,4.9,7.05,7.2,[.2,1,.35]);ve(ga([v.mr&&v.mr!==v.en?v.mr:v.en,v.en===v.mr?"TOLL PLAZA":v.en.toUpperCase()],"#1f5fa8",1024,128),Math.min(12,(Vt-ue)*.6),1.2,v.s-7.15,(ft.XL+ft.OR)/2+1,6.2,0),D.box(qt(S,v.s-4,ue-9,0),-3.5,3.5,-.4,3.4,-7,7,Q)}continue}if(at>et&&(he(K==="bus"&&tt?-9:-40,ue=>ue.XL,ue=>K==="bus"&&tt?-.02:-.05,y(K==="bus"?"#8e8c86":"#a3988a"),et,at),K==="bus"&&(he(-8.6,-1.95,.16,St,et,at),te(-1.95,-1.95,.16,-.03,nt(St,.8),et,at),he(-2.15,-1.95,.17,Qn,et,at),te(-8.6,-8.6,-.05,.16,nt(St,.8),et,at))),K==="bus"){let Ut=nn/2-1.6;for(let Vt=0;Vt<(tt?2:3);Vt++){let ut=v.s+Ut-16+Vt*8;if(!Yt(ut))continue;let It=qt(S,ut,0,.16),ce=tt?Xt:mt;D.box(It,-8.3,-3.5,2.95,3.1,-4,4,ce),D.box(It,-3.56,-3.44,2.75,3.15,-4,4,tt?y("#1f6fb2"):Q);for(let pe of[-3.6,3.6])D.box(It,-7.95,-7.8,0,3,pe-.06,pe+.06,qn);D.box(It,-7.95,-7.85,tt?1.9:0,tt?2.95:2.2,-4,4,tt?Xt:Q),D.box(It,-7.6,-7.1,.4,.48,-2.8,2.8,y("#8a5a35"));for(let pe of[-2.4,2.4])D.box(It,-7.4,-7.3,0,.4,pe-.05,pe+.05,qn);E.box(It,-6.4,-5.4,2.9,2.95,-1.2,1.2,[1,.95,.82]),Et.push(...dt(S,ut,-5.9,2.9)),Vt===0&&D.box(It,-7.7,-4.6,.3,2.4,4.02,4.12,qn)}if((Vt=>!!Yt(Vt))(v.s+Ut-22.5)){let Vt=v.s+Ut-22.5,ut=-6;for(let It of[-2,2])_e(Vt,ut+It,-.06,.06,0,3.9,-.06,.06,qn);_e(Vt,ut,-2.3,2.3,2.5,3.95,.02,.08,mt),ve(ga([v.mr||v.en,...v.mr&&v.mr!==v.en?[v.en.toUpperCase()]:[]],"#b8312f",512,160),4.5,1.4,Vt,ut,3.22,0);{let It=S.g.children[S.g.children.length-1].clone(),ce=qt(S,Vt+.1,ut,0);It.rotation.y+=Math.PI,It.position.set(ce.x,3.22,ce.z),S.g.add(It)}}if(!tt&&Yt(v.s)){let Vt=qt(S,v.s-2,-27,-.1);D.box(Vt,-5,5,0,4.6,-15,15,Q),D.box(Vt,-5.4,9,4.6,4.95,-15.6,15.6,mt);for(let ut=-13;ut<=13;ut+=5.2)D.box(Vt,8,8.3,0,4.6,ut-.15,ut+.15,Q),Yi(E,Vt,5.04,1,1,3,ut-1.6,ut+1.6,W()<.8?1:.35);E.box(Vt,5.5,8.5,4.5,4.6,-12,12,[.8,.74,.6]),ve(ga([(v.mr||v.en)+" \u092C\u0938\u0938\u094D\u0925\u093E\u0928\u0915"],"#b8312f",1024,96),13,1.2,v.s-2,-17.9,5.7,Math.PI/2),D.box(Vt,8.8,9,5.05,6.35,-6.6,6.6,mt);for(let ut=0;ut<3;ut++){let It=v.s+[-27,24,31][ut];Yt(It)&&Sc(D,qt(S,It,-16-ut%2*2,-.04,ut?-.35:.35),W,"bus")}}}else{if(Yt(v.s)){let Ut=qt(S,v.s,-30,-.1),ue=y(K==="truck"?"#d98a3a":"#e9d9b8"),Vt=K==="food";D.box(Ut,-6,6,0,Vt?5.5:3.6,-13,13,ue),D.box(Ut,-6.6,Vt?9:10.5,Vt?5.5:3.6,Vt?5.9:3.8,-13.8,13.8,y(Vt?"#c0392b":"#7d7468"));for(let ut=-11;ut<=11;ut+=4.4)D.box(Ut,8.2,8.4,0,Vt?5.5:3.6,ut-.1,ut+.1,qn),Yi(E,Ut,6.04,1,.6,Vt?3.4:2.5,ut-1.6,ut+1.6,1),Vt||(D.box(Ut,7,9.4,.7,.76,ut-.5,ut+.5,y("#8a5a35")),os(D,qt(S,v.s-ut-1,-21.4,-.05,W()*6),W));for(let ut=-12;ut<=12;ut+=1.2)E.box(Ut,10.4,10.5,Vt?5.2:3.4,Vt?5.32:3.52,ut-.05,ut+.05,tn([[1,.8,.3],[.4,1,.5],[1,.4,.4],[.5,.7,1]],W));Et.push(...dt(S,v.s-8,-20,3.4),...dt(S,v.s+8,-20,3.4)),ve(ga([v.mr&&v.mr!==v.en?v.mr:v.en,K==="truck"?"\u0922\u093E\u092C\u093E  \xB7  PARKING":"FOOD PLAZA"],K==="truck"?"#1f5fa8":"#b8312f",768,160),9,1.8,v.s,-19.2,Vt?7:4.9,Math.PI/2),D.box(Ut,10.5,10.7,Vt?5.9:3.8,Vt?8:5.9,-4.7,4.7,qn)}for(let Ut=0;Ut<6;Ut++){let ue=v.s-36+Ut*12+W()*4;Yt(ue)&&Math.abs(ue-v.s)>5&&Sc(D,qt(S,ue,-13.5-W()*2,-.03,(W()<.5?0:Math.PI)+.2),W,tn(K==="truck"?["truck","truck","jeep"]:["car","bus","jeep","van","car"],W))}}let wt=K==="truck"?3:at>et?Math.round((at-et)/(tt?6:7)*(e.saver?.5:1)):0;for(let Ut=0;Ut<wt;Ut++){let ue=et+W()*Math.max(0,at-et);if(Math.abs(ue-v.s-nn*.3)<9&&K==="bus"){os(D,qt(S,ue,-6-W()*1.1,.16,W()*6.28),W);continue}os(D,qt(S,ue,K==="bus"?-4.6-W()*3:-11-W()*8,K==="bus"?.16:-.04,W()*6.28),W)}}if(pt.cty||pt.hs>1.5&&Wt.length)for(let v of[1,0])for(let K=_+6;K<P-4;){let et=8+W()*5,at=K+et/2,ft=Re(at);if(K+=et+(W()<.25?6:.6),ft.ty==="acx"||_n(at,60)||jn(at)||Un(at)&&v||W()<.12)continue;let Yt=1+(W()*(pt.cty?4:2)|0),tt=3.5+Yt*3.1-3.1,St=8+W()*3,mt=v?ft.XL-(ft.ty==="city"?13.5:15):ft.XR+(ft.ty==="city"?4.6:8),Q=qt(S,at,mt,it(at,mt)),Xt=v?-1:1,wt=y(tn(L0,W)),Ut=(ut,It)=>Xt>0?[ut,It]:[-It,-ut];if(pt.ct){let ut=S0[pt.ct];w0(D,E,Q,Xt,et,St,Math.max(2,Math.min(9,ut.f[0]+(W()*(ut.f[1]-ut.f[0]+1)|0))),ut,W,1);continue}D.box(Q,...Ut(0,St),-.5,tt+.4,-et/2,et/2,wt,nt(wt,.8));let ue=-Xt,Vt=Xt>0?-.03:.03;for(let ut=-et/2+.4,It=0;ut+3<et/2+.2;ut+=3.4,It++)Yi(E,Q,Vt,ue,.25,2.5,ut,ut+2.9,W()<.8?1:.2),D.box(Q,...Ut(-.9,0),2.75,2.85,ut-.1,ut+3,y(tn(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],W))),D.box(Q,...Ut(-.14,0),2.9,3.6,ut,ut+2.9,y(tn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],W)));for(let ut=1;ut<Yt;ut++)for(let It=-et/2+1;It<et/2-1.4;It+=2.6)Yi(E,Q,Vt,ue,.9+ut*3.1,2.3+ut*3.1,It,It+1.3,W()<.6?1:.25);for(let ut=1;ut<Yt;ut++)W()<.6&&D.box(Q,...Ut(-.9,0),ut*3.1+.35,ut*3.1+.45,-et/2+.6,et/2-.6,nt(wt,.85))}}function Ds(){let S=c.K,_=S.truck?fy(S,c,Nt):hy(S,c),P=rn(ly(S,c,Nt&&!e.phone)),D=rn(new xr({map:P,alphaTest:.45,roughness:.4,metalness:.05,envMap:ht.envMap}));kt=D;for(let E of _){let Pt=E.o,Et=new si,Wt=(pt,Mt,ae)=>{let $t=new mn(rn(pt),Mt);return $t.castShadow=ae>0,$t.receiveShadow=ae>=0,Et.add($t),$t};for(let[pt,Mt,ae]of[[Pt.body,ht,1],[Pt.det,ht,0],[Pt.tx,D,1],[Pt.gls,Lt,0],[Pt.glow,At,-1],[Pt.lamp,rt,-1],[Pt.tail,Dt,-1],[Pt.amb,Ft,-1]])pt.empty||Wt(pt.geo(),Mt,ae);if(Pt.led){let pt=new Zn,Mt=[];for(let ae of[0,1,2,0,2,3])Mt.push(...Pt.led[ae]);pt.setAttribute("position",new un(Mt,3)),pt.setAttribute("uv",new un([0,0,1,0,1,1,0,0,1,1,0,1],2)),Wt(pt,ot,-1)}let W={g:Et,off:E.off,h:E.h,leaf:[]};for(let[pt,Mt,ae]of Pt.doors||[]){let $t=Wt(Mt.geo(),ht,0);$t.position.set(-S.W-.06,0,pt),$t.userData.k=ae,W.leaf.push($t)}for(let pt of Pt.gate||[])be.push(W.off-pt);T.add(Et),gi.push(W);for(let pt of Pt.wh)for(let Mt of[1,-1])gt.push({c:W,z:pt.z,x:Mt*(pt.x-(pt.dual?.13:0)),r:S.r,w:pt.dual?1.9:1})}V=new Ys(rn(ry(Nt?30:16).geo()),Le,gt.length),V.frustumCulled=!1,V.castShadow=!0,T.add(V),Ei.push(V)}function Ec(S){let _={i:S,s0:S*kn,cx:vo(S*kn),g:new si,own:[],T:[]},P=_.s0,D=P+kn,E=new Pe,Pt=new Pe,Et=[],Wt=[],W=(_.g.userData.ch71=1,Hh(Me+S*7919)),pt=j(P+kn/2),Mt=W()<pt[2]?pt[1]:pt[0],ae=Z.filter(v=>v.s+x+60>P&&v.s-x-60<D),$t=v=>(_.own.push(v),v),jt=y("#e2cf9c"),te=y("#7d7866"),he=y("#6b5f52"),_e=y("#f3f7fb"),ve=y("#8d8560"),De=[];for(let v=0;v<=Jn;v++)De.push(P+kn*v/Jn);let ln=de.filter(v=>v[1]>P-40&&v[0]<D+40);for(let v of ln)for(let K of[v[0],v[1]])K>P+.1&&K<D-.1&&De.push(K-.002,K+.002);De.sort((v,K)=>v-K);let _n=De.map(v=>{let K=j(v);return u.map(et=>dt(_,v,et,it(v,et,K)))});for(let v=0;v<De.length-1;v++){if(De[v+1]-De[v]<.01)continue;let K=(De[v]+De[v+1])/2,et=De[v+1]-De[v],at=Math.min(Jn-1,Math.floor((K-P)/kn*Jn)),ft=j(K),Yt=Qt(K),tt=Yt>.15&&ie.some(Q=>(Q[2]>20||Q[3]==="f")&&K>Q[0]-Q[5]&&K<Q[1]+Q[5]),St=I(ft,"sea"),mt=I(ft,"lag");for(let Q=0;Q<u.length-1;Q++){let Xt=(u[Q]+u[Q+1])/2,wt=_n[v][Q],Ut=_n[v][Q+1],ue=_n[v+1][Q+1],Vt=_n[v+1][Q],ut=Je(S*Jn+at,Q+50)<ft[2]?ft[1]:ft[0],It=ut.fld&&Math.abs(Xt)>28&&Je(Math.floor(K/45),Q*3+1)<ut.fld?Je(Math.floor(K/60),Q+9):Je(S*Jn+at,Q),ce=(wt[1]+Ut[1]+ue[1]+Vt[1])/4,pe=Math.max(Math.abs(wt[1]-Ut[1])/(u[Q+1]-u[Q]),Math.abs(wt[1]-Vt[1])/et),Ae=nt(y(ut.g[It*ut.g.length|0]),.93+Je(S*Jn+at,Q+7)*.14);(!ut.fld||ut.mt>300)&&(Ae=ei(Ae,y(ut.g[0]),.82)),St>.5&&Xt>28&&ce<-1.3-h?Ae=nt(jt,.95+Je(at,Q)*.08):mt>.5&&Xt<-30&&ce<-2-h||Yt>.15&&!tt?Ae=ve:pe>.95?Ae=ei(ut.mt>200||ut.tc?he:te,Ae,.15+Je(at+S*Jn,Q)*.35):Xt>-14&&Xt<18&&ce<2&&(Ae=nt(Ae,.9)),ut.sn&&ce>ut.sn*(.8+.4*Je(S*Jn+at,Q+3))&&(Ae=pe>1.3?ei(Ae,_e,.45):nt(_e,.93+Je(at,Q)*.07)),E.up(wt,Ut,ue,Vt,Ae)}}if(I(pt,"est")>.05)for(let v=0;v<Jn;v++)for(let[K,et]of[[-340,-120],[-120,-30],[-30,38]]){let at=P+kn*v/Jn,ft=at+kn/Jn;E.up(dt(_,at,K,-2.5-h),dt(_,at,et,-2.5-h),dt(_,ft,et,-2.5-h),dt(_,ft,K,-2.5-h),nt(y(K<-200?"#2f93a8":"#3f9cae"),.94+Je(S*Jn+v,K)*.13))}if(I(pt,"sea")>.05){for(let v=0;v<Jn;v++)for(let[K,et]of[[38,80],[80,200],[200,420],[420,900]]){let at=P+kn*v/Jn,ft=at+kn/Jn;E.up(dt(_,at,K,-2.5-h),dt(_,at,et,-2.5-h),dt(_,ft,et,-2.5-h),dt(_,ft,K,-2.5-h),nt(y(K<50?"#58b3b4":K<120?"#2f93a8":"#1f7596"),.94+Je(S*Jn+v,K)*.13))}if(W()<.45){let v=qt(_,P+W()*kn,170+W()*260,-2.5-h,W()*6),K=[Kt(v,0,1.2,-2.5),Kt(v,0,1.2,3),Kt(v,0,8,0)],et=y("#f5f0e4");E.box(v,-1.1,1.1,0,1,-4,4,y(tn(["#b8433a","#2f5f8f","#e0a63a"],W))),E.tri(K[0],K[1],K[2],et),E.tri(K[1],K[0],K[2],et)}}if(I(pt,"vr")&&(S%7+7)%7===3){let v=qt(_,P+40,330,-2.5-h),K=y("#6e6157");for(let at=0;at<7;at++){let ft=Kt(v,(W()-.5)*70,0,(W()-.5)*60);Fn(E,ft[0],ft[1],ft[2],16+W()*12,6+W()*4,K,W)}ms.temple(E,{...v,y:v.y+7},W);let et={...Kt(v,30,0,10)};E.box(v,24,34,0,14,-5,5,y("#9a8f82")),E.box(v,27,31,14,38,-2,2,y("#8e8070"));{let at=Kt(v,29,40,0);Fn(E,...at,2.2,2.6,y("#8e8070"),W)}}if(I(pt,"lag")>.05&&I(pt,"est")<.5){for(let v=0;v<Jn;v+=2){let K=P+kn*v/Jn,et=K+kn/Jn*2;E.up(dt(_,K,-230,-2.1-h),dt(_,K,-34,-2.1-h),dt(_,et,-34,-2.1-h),dt(_,et,-230,-2.1-h),nt(y("#5d9a96"),.94+Je(S,v)*.12))}if(W()<.35){let v=qt(_,P+W()*kn,-80-W()*50,-2.1-h,W()*.6),K=y("#8a6a45");E.box(v,-2,2,0,1,-8,8,y("#4a3524")),E.box(v,-1.7,1.7,1,2.6,-5.5,6,K),E.gable(v,-2.1,2.1,2.6,1,-6,6.5,y("#b08d5c"),K)}}for(let v of ge){let K=v[5],et=v[2],at=v[3],ft=Math.max(v[0]-K,P),Yt=Math.min(v[1]+K,D);if(Yt<=ft)continue;if(at!=="f")if(et<20)for(let[wt,Ut]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])E.up(dt(_,ft,wt,-et*.8),dt(_,ft,Ut,-et*.8),dt(_,Yt,Ut,-et*.8),dt(_,Yt,wt,-et*.8),nt(y("#3f86a0"),.95+Je(S,wt)*.1));else{let wt=(v[0]+v[1])/2,Ut=Math.min(16,(v[1]-v[0])*.16);for(let ue=0;ue<2;ue++){let Vt=Math.max(ft,wt-Ut+ue*Ut),ut=Math.min(Yt,wt+ue*Ut);if(ut>Vt)for(let[It,ce]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])E.up(dt(_,Vt,It,-et+Math.max(Math.abs(It),0)*.11+1.4),dt(_,Vt,ce,-et+Math.abs(ce)*.11+1.4),dt(_,ut,ce,-et+Math.abs(ce)*.11+1.4),dt(_,ut,It,-et+Math.abs(It)*.11+1.4),nt(y("#6fa9b4"),.95+ue*.06))}}if(h||c)continue;let tt=at==="m"?4:30,St=Math.max(v[0]-tt,P),mt=Math.min(v[1]+tt,D),Q=y(at==="a"?"#8f9aa4":"#6f7c8a"),Xt=y("#bdb6a8");if(!(mt<=St))if(at==="v"){let wt=(Ut,ue,Vt,ut,It)=>{Zt(E,_,St,mt,[ue,Vt],[ue,ut],It),Zt(E,_,St,mt,[Ut,ut],[Ut,Vt],It),Zt(E,_,St,mt,[ue,ut],[Ut,ut],nt(It,1.08))};if(wt(-3.6,-3.3,-1.1,.5,Xt),wt(8,8.3,-1.1,.5,Xt),Zt(E,_,St,mt,[8,-.95],[-3.3,-.95],nt(Xt,.8)),v[2]>50){Zt(E,_,St,mt,[8.3,-3.4],[8.3,-1.1],Xt),Zt(E,_,St,mt,[-3.6,-1.1],[-3.6,-3.4],Xt),Zt(E,_,St,mt,[-3.6,-3.4],[8.3,-3.4],nt(Xt,.7));for(let Ut=Math.ceil((St-v[0])/40)*40+v[0];Ut<mt;Ut+=40){let ue=it(Ut,2,0);if(ue>-6)continue;let Vt=qt(_,Ut,2.35,0);for(let ut=0;ut<4;ut++){let It=Bt(ue-2,-3.4,ut/4),ce=Bt(ue-2,-3.4,(ut+1)/4),pe=3.6-ut*.45;E.box(Vt,-pe,pe,It,ce,-pe*.55,pe*.55,Xt)}}}else for(let Vt=Math.floor((St-v[0])/16)*16+v[0];Vt<mt;Vt+=16)for(let ut=0;ut<8;ut++){let It=Vt+16*ut/8,ce=Vt+16*(ut+1)/8;if(It<St-.01||It>=mt)continue;let pe=en=>{let Dn=$e((en*16-8)/6.4,-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-Dn*Dn))},Ae=Math.min(it(It,0),it(ce,0))-2,Oe=ut===0||ut===7,Ge=Oe?Math.min(Ae,-4):pe(ut/8),me=Oe?Math.min(Ae,-4):pe((ut+1)/8),qe=nt(y("#8d7f6d"),.92+Je(Math.round(It),ut)*.14);if(E.quad(dt(_,It,8.3,Ge),dt(_,ce,8.3,me),dt(_,ce,8.3,-1.1),dt(_,It,8.3,-1.1),qe),E.quad(dt(_,ce,-3.6,me),dt(_,It,-3.6,Ge),dt(_,It,-3.6,-1.1),dt(_,ce,-3.6,-1.1),qe),!Oe)E.quad(dt(_,It,-3.6,Ge),dt(_,ce,-3.6,me),dt(_,ce,8.3,me),dt(_,It,8.3,Ge),nt(qe,.75));else{let en=ut?It:ce,Dn=ut?1:-1,yn=[dt(_,en,-3.6,Ae),dt(_,en,8.3,Ae),dt(_,en,8.3,pe(ut?ut/8:1/8)),dt(_,en,-3.6,pe(ut?ut/8:1/8))];E.quad(...ut?yn:yn.reverse(),nt(qe,.8))}}}else{for(let wt of[0,4.7])Zt(E,_,St,mt,[wt+2,-2.6],[wt+2,-.3],Q),Zt(E,_,St,mt,[wt-2,-.3],[wt-2,-2.6],Q),Zt(E,_,St,mt,[wt-2,-2.6],[wt+2,-2.6],Q);for(let wt of[-2.6,7.3])Zt(E,_,St,mt,[wt+.06,.75],[wt-.06,.75],y("#c7ced6")),Zt(E,_,St,mt,[wt+.05,.65],[wt+.05,.75],Q),Zt(E,_,St,mt,[wt-.05,.75],[wt-.05,.65],Q);if(at==="m")for(let wt of[v[0]+1,(v[0]+v[1])/2,v[1]-1])wt>=P&&wt<D&&E.box(qt(_,wt,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,y("#b9b2a4"));else if(at==="r"||at==="o")for(let wt=Math.ceil(St/30)*30;wt<mt;wt+=30)E.box(qt(_,wt,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,y("#b9b2a4"));else{let wt=(v[0]+v[1])/2,Ut=(v[1]-v[0])*.36,ue=Vt=>-4-(et-26)*Math.pow(Math.min(1,Math.abs(Vt-wt)/Ut),2);for(let Vt=Math.max(P,Math.ceil((wt-Ut)/10)*10);Vt<Math.min(D,wt+Ut);Vt+=10)for(let ut of[-3,7.7]){let It=Math.min(Vt+10,wt+Ut),ce=dt(_,Vt,ut,ue(Vt)),pe=dt(_,It,ut,ue(It)),Ae=1.6,Oe=en=>[en[0],en[1]+Ae,en[2]],Ge=en=>[en[0],en[1]-Ae,en[2]],me=.9,qe=(en,Dn)=>[en[0]+Dn,en[1],en[2]];E.quad(qe(Ge(ce),me),qe(Ge(pe),me),qe(Oe(pe),me),qe(Oe(ce),me),Q),E.quad(qe(Ge(pe),-me),qe(Ge(ce),-me),qe(Oe(ce),-me),qe(Oe(pe),-me),Q),E.up(qe(Oe(ce),-me),qe(Oe(ce),me),qe(Oe(pe),me),qe(Oe(pe),-me),nt(Q,1.1)),E.quad(qe(Ge(ce),-me),qe(Ge(pe),-me),qe(Ge(pe),me),qe(Ge(ce),me),nt(Q,.7))}for(let Vt=Math.ceil(St/30)*30;Vt<mt;Vt+=30){let ut=Math.abs(Vt-wt)<Ut,It=ut?ue(Vt):it(Vt,2,0)-2;if(It<-3.5)for(let ce of[-3,7.7])E.box(qt(_,Vt,ce,0),-.7,.7,It,-2.6,-.7,.7,Q);ut&&It<-6&&E.box(qt(_,Vt,2.35,0),-5.3,5.3,It-.5,It+.5,-.5,.5,Q)}}if(at==="r"&&v[1]-v[0]>=160){let wt=v[0]-5,Ut=v[1]+5,ue=Math.max(wt,P),Vt=Math.min(Ut,D),ut=sr?9.4:8.6;if(Vt>ue)for(let It of[-2.9,7.6])Zt(E,_,ue,Vt,[It+.2,ut],[It-.2,ut],Q),Zt(E,_,ue,Vt,[It+.2,ut-.45],[It+.2,ut],Q),Zt(E,_,ue,Vt,[It-.2,ut],[It-.2,ut-.45],Q),Zt(E,_,ue,Vt,[It-.2,ut-.45],[It+.2,ut-.45],Q);for(let It=wt,ce=0;It<=Ut+.1;It+=10,ce++)if(!(It<P||It>=D)){for(let pe of[-2.9,7.6])if(E.box(qt(_,It,pe,0),-.14,.14,-.6,ut,-.16,.16,Q),It+10<=Ut+.1)for(let Ae of[1,-1]){let Oe=ce%2?[-.3,ut-.2]:[ut-.2,-.3],Ge=dt(_,It,pe,Oe[0]),me=dt(_,It+10,pe,Oe[1]),qe=.17,en=[[Ge[0],Ge[1]-qe,Ge[2]],[me[0],me[1]-qe,me[2]],[me[0],me[1]+qe,me[2]],[Ge[0],Ge[1]+qe,Ge[2]]];E.quad(...Ae>0?en:en.reverse(),Q)}E.box(qt(_,It,2.35,0),-5.2,5.2,ut-.5,ut-.1,-.12,.12,Q)}}else if(at==="m")for(let wt=Math.ceil(St/5)*5;wt<mt;wt+=5)for(let Ut of[-2.6,7.3])E.box(qt(_,wt,Ut,0),-.05,.05,-.4,.75,-.05,.05,Q)}}for(let v of c?[]:ln){let K=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let Yt=1;Yt<10;Yt++){let tt=Math.PI*(1-Yt/10);K.push([2.35+5.85*Math.cos(tt),3.8+5*Math.sin(tt)])}K.push([8.2,3.8],[8.2,1.4],[8.2,-1]);let et=Math.max(v[0],P),at=Math.min(v[1],D),ft=new Pe;if(at>et){let Yt=Math.max(1,Math.ceil((at-et)/6));for(let tt=0;tt<Yt;tt++){let St=Bt(et,at,tt/Yt),mt=Bt(et,at,(tt+1)/Yt),Q=(St+mt)/2,Xt=Math.abs((Q%24+24)%24-12)/12,wt=Math.min(Q-v[0],v[1]-Q),Ut=Math.max(0,1-wt/40);for(let ue=0;ue<K.length-1;ue++){let Vt=K[ue],ut=K[ue+1],It=1-Math.abs((Vt[1]+ut[1])/2-4.4)/6,ce=.16+.5*(1-Xt)*Math.max(.25,It)+Ut*.3;ft.quad(dt(_,St,...Vt),dt(_,St,...ut),dt(_,mt,...ut),dt(_,mt,...Vt),nt(ei([.62,.55,.44],[.75,.8,.85],Ut),ce*(.94+.1*Je(Math.round(Q),ue))))}ft.up(dt(_,St,-3.5,-.9),dt(_,St,8.2,-.9),dt(_,mt,8.2,-.9),dt(_,mt,-3.5,-.9),nt([.4,.36,.3],.3+.4*(1-Xt)+Ut*.4))}for(let[tt,St]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]])(tt<0?1:-1)>0?Zt(ft,_,et,at,[tt,St+.1],[tt,St],[.05,.05,.06]):Zt(ft,_,et,at,[tt,St],[tt,St+.1],[.05,.05,.06]);for(let tt=Math.ceil(et/24)*24;tt<at;tt+=24)for(let[St,mt]of[[-3.4,.14],[7.96,.14]])ft.box(qt(_,tt,St,0),0,mt,4.3,4.5,-.7,.7,[1,.9,.66]);_.g.add(new mn($t(ft.geo()),_t))}for(let[Yt,tt]of[[v[0],-1],[v[1],1]]){if(Yt<P||Yt>=D)continue;let St=Vt=>nt(y("#a2988a"),.9+Je(Vt,3)*.2),mt=Yt+tt*.35,Q=(Vt,ut,It=mt)=>dt(_,It,Vt,ut),Xt=(Vt,ut)=>E.quad(...tt<0?Vt:[...Vt].reverse(),ut),wt=12.2;for(let Vt=0;Vt<K.length-1;Vt++){let ut=K[Vt],It=K[Vt+1];Math.abs(ut[0]-It[0])>.01&&Xt([Q(...ut),Q(...It),Q(It[0],wt),Q(ut[0],wt)].map((Oe,Ge)=>Oe),St(Vt));let ce=Oe=>{let Ge=Oe[0]-2.35,me=Math.max(0,Oe[1]-3.8),qe=Math.hypot(Ge,me)||1;return[Oe[0]+Ge/qe*.9,Oe[1]+me/qe*.9]},pe=Yt+tt*.6;Xt([Q(...ut,pe),Q(...It,pe),Q(...ce(It),pe),Q(...ce(ut),pe)],nt(y("#c9c0b0"),Vt%2?1:.9));let Ae=[Q(...ut,Yt),Q(...It,Yt),Q(...It,pe),Q(...ut,pe)];E.quad(...tt<0?Ae:Ae.reverse(),nt(y("#8d8474"),.8))}if(h)for(let Vt=0;Vt<7;Vt++)for(let ut=0;ut<6;ut++){let It=Bt(-14.5,18.5,ut/6),ce=Bt(-14.5,18.5,(ut+1)/6),pe=Bt(-2-h,-1.2,Vt/7),Ae=Bt(-2-h,-1.2,(Vt+1)/7);Xt([Q(It,pe),Q(ce,pe),Q(ce,Ae),Q(It,Ae)],St(ut*5+Vt*3))}for(let[Vt,ut]of[[-14.5,-3.5],[8.2,18.5]])for(let It=-1.2;It<wt;It+=1.675)for(let ce=0;ce<4;ce++)Xt([Q(Bt(Vt,ut,ce/4),It),Q(Bt(Vt,ut,(ce+1)/4),It),Q(Bt(Vt,ut,(ce+1)/4),It+1.675),Q(Bt(Vt,ut,ce/4),It+1.675)],St(ce*7+Math.round(It*9)));let Ut=qt(_,Yt,2.35,0),ue=tt<0?[-.4,.9]:[-.9,.4];if(E.box(Ut,-17.2,16.6,wt,wt+.8,...tt<0?[-.6,.9]:[-.9,.6],y("#bdb4a4")),E.box(Ut,-14,14,wt+.8,wt+2.6,...tt<0?[-.1,.9]:[-.9,.1],y("#9a9082")),Xt([Q(-14.5,wt+.7),Q(18.5,wt+.7),Q(18.5,18),Q(-14.5,18)].map((Vt,ut)=>Vt),he),v[2]){let Vt=$t(T0(v[2],v[3]>=1?v[3].toFixed(1)+" km":Math.round(v[3]*1e3/10)*10+" m")),ut=$t(new ss({map:Vt,emissive:"#ffffff",emissiveMap:Vt,emissiveIntensity:0})),It=$t(new ns(9,1.5)),ce=new mn(It,ut),pe=dt(_,Yt+tt*.72,2.35,10.95);Ot.push(ut),ce.position.set(...pe),ce.rotation.y=-Math.atan2(Ut.rz,Ut.rx)+(tt<0?0:Math.PI),_.g.add(ce)}}}for(let v of oe){if(v<P||v>=D)continue;let K=y("#4b4b50"),et=tt=>(I(pt,"lag")>.05?Math.max(it(v-3,tt),it(v+3,tt),-1.4):it(v,tt))+.1,at=[];for(let tt=-260;tt<-14;tt+=12)at.push(tt);at.push(-14,-6.4);for(let tt=0;tt<at.length-1;tt++)E.up(dt(_,v-3.2,at[tt],et(at[tt])),dt(_,v-3.2,at[tt+1],et(at[tt+1])),dt(_,v+3.2,at[tt+1],et(at[tt+1])),dt(_,v+3.2,at[tt],et(at[tt])),K);let ft=[11.2,18,30,60,100,170,260];for(let tt=0;tt<(I(j(v),"sea")>.3?1:ft.length-1);tt++)E.up(dt(_,v-3.2,ft[tt],et(ft[tt])),dt(_,v-3.2,ft[tt+1],et(ft[tt+1])),dt(_,v+3.2,ft[tt+1],et(ft[tt+1])),dt(_,v+3.2,ft[tt],et(ft[tt])),K);for(let[tt,St,mt,Q]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])E.up(dt(_,v-3.2,tt,mt),dt(_,v-3.2,St,Q),dt(_,v+3.2,St,Q),dt(_,v+3.2,tt,mt),y("#5a5752"));for(let[tt,St]of[[-5.2,1],[10,-1]]){let mt=qt(_,v,tt,-.8);E.box(mt,-.25,.25,0,1.2,St*4-.25,St*4+.25,y("#d8d4c8"));for(let Q=0;Q<8;Q++)E.box(mt,-.05,.05,1,1.12,St*4-(St>0?(Q+1)*1.02:-Q*1.02),St*4-(St>0?Q*1.02:-(Q+1)*1.02),y(Q%2?"#f4f2ec":"#c62828"));E.box(mt,-.06,.06,0,3,St*-4.6-.06,St*-4.6+.06,He);for(let Q of[-.3,.3])E.box(mt,-.16,.16,2.5,2.8,St*-4.6+Q-.14,St*-4.6+Q+.14,y("#e8382c"))}let Yt=qt(_,v+9,-11,-.9);E.box(Yt,-1.8,1.8,0,2.9,-1.8,1.8,y("#e8dfc8")),E.gable(Yt,-2.2,2.2,2.9,1.1,-2.2,2.2,y("#9a4a2a"),y("#e8dfc8")),Yi(Pt,Yt,1.84,1,1.1,2.1,-1.2,-.1,1),os(E,qt(_,v+5.5,-7.6,-.85),W);for(let[tt,St]of I(j(v),"sea")>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let mt=tt;for(let Q=0,Xt=2+W()*3|0;Q<Xt;Q++){let wt=mt+St*2.4,Ut=qt(_,v+(St<0?1.5:-1.5),wt,et(wt),St<0?0:Math.PI);A0(E,Ut,W),mt+=St*7}for(let Q=0;Q<3;Q++)os(E,qt(_,v+(W()-.5)*5,tt+St*(W()*1.2-.8),et(tt)-.05,W()*6),W)}}if(!h&&!c){let v=[],K=[],et=[],ft=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(let St of[0,4.7])for(let mt=0;mt<8;mt++){let Q=P+kn*mt/8,Xt=Q+kn/8;for(let wt=0;wt<3;wt++){let Ut=ft[wt],ue=ft[wt+1];for(let[Vt,ut]of[[Q,Ut],[Q,ue],[Xt,ue],[Q,Ut],[Xt,ue],[Xt,Ut]])v.push(...dt(_,Vt,St+ut[0],ut[1])),K.push(wt===0?-.5:wt===2?.5:0,wt===1?1:.86,0),et.push(ut[2],(Vt-P)/2.4)}}let Yt=$t(new Zn);Yt.setAttribute("position",new un(v,3)),Yt.setAttribute("normal",new un(K,3)),Yt.setAttribute("uv",new un(et,2));let tt=new mn(Yt,st);tt.receiveShadow=!0,_.g.add(tt)}if(i.unit&&i.unit.rack&&I(pt,"rk")>.5)for(let v of[0,4.7]){E.box(qt(_,P,v,0),-.001,.001,-.3,-.29,0,.01,y("#555555")),Zt(E,_,P,D,[v+.07,-.1],[v-.07,-.1],y("#6a7078")),Zt(E,_,P,D,[v+.07,-.3],[v+.07,-.1],y("#4e545c")),Zt(E,_,P,D,[v-.07,-.1],[v-.07,-.3],y("#4e545c"));for(let K=P;K<D;K+=.8)E.box(qt(_,K,v,0),-.07,.07,-.1,.03,-.2,.2,y("#8a9098"))}let jn=y("#9aa0a6"),Un=y("#6e5a4a"),Bn=y("#8d959e"),Qn=y("#7a3b2c");for(let v of c?[]:[-.84,.84,3.86,5.54])Zt(E,_,P,D,[v+.04,0],[v-.04,0],jn),Zt(E,_,P,D,[v+.04,-.17],[v+.04,0],Un),Zt(E,_,P,D,[v-.04,0],[v-.04,-.17],Un);for(let v of c?[]:[P+30,P+90]){if(ee(v,3)||h&&Z.some(et=>Math.abs(et.s-v)<x+4))continue;let K=Z.some(et=>Math.abs(et.s-v)<x+8);for(let[et,at]of[[K?-9.3:-3.3,0],[K?13.6:8,4.7]]){let ft=qt(_,v,et,0),Yt=Math.sign(at-et),tt=Math.abs(at-et),St=(mt,Q)=>E.box(ft,Yt>0?.1:-tt-.2,Yt>0?tt+.2:-.1,mt,mt+Q,-.04,.04,Bn);E.box(ft,-.13,.13,-1.4,gs+.8,-.13,.13,Bn),St(gs-.05,.08),St(Ar+.32,.06),E.box(ft,Yt>0?.2:-.65,Yt>0?.65:-.2,gs-.16,gs+.14,-.09,.09,Qn)}}for(let v of c?[]:[0,4.7])for(let K of[P+30,P+90])for(let et=0;et<6;et++){let at=et/6,ft=(et+1)/6,Yt=K+60*at,tt=K+60*ft,St=Q=>gs-4*Q*(1-Q)*1.05,mt=(at+ft)/2;Et.push(...dt(_,Yt,v,St(at)),...dt(_,tt,v,St(ft)),...dt(_,Yt,v,Ar),...dt(_,tt,v,Ar),...dt(_,(Yt+tt)/2,v,St(mt)),...dt(_,(Yt+tt)/2,v,Ar))}if(h){let v=y("#cfcabf"),K=nt(v,.72),et=-.9-h,at=y("#45454b"),ft=tt=>Qt(tt)>.02;Zt(E,_,P,D,[7.9,-.28],[-3.2,-.28],nt(v,.8));for(let[tt,St,mt,Q]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]])Zt(E,_,P,D,[St,mt],[St,Q],v),Zt(E,_,P,D,[tt,Q],[tt,mt],v),Zt(E,_,P,D,[St,Q],[tt,Q],nt(v,1.07));Zt(E,_,P,D,[8.2,-1.45],[8.2,-1.1],v),Zt(E,_,P,D,[-3.5,-1.1],[-3.5,-1.45],v),Zt(E,_,P,D,[5,-3.1],[8.2,-1.45],K),Zt(E,_,P,D,[-3.5,-1.45],[-.3,-3.1],K),Zt(E,_,P,D,[-.3,-3.1],[5,-3.1],nt(K,.85));for(let tt of[-.84,.84,3.86,5.54])for(let St=P;St<D;St+=3)E.box(qt(_,St+1.5,tt,0),-.3,.3,-.3,-.16,-1.05,1.05,nt(v,.7));for(let tt=Math.ceil(P/30)*30;tt<D;tt+=30){let St=qt(_,tt,2.35,0),mt=ft(tt)?it(tt,2.35)-2:et-.4;for(let Q=0;Q<2;Q++){let Xt=Q?.85:1.25,wt=Q?1.45:1.1;E.box(St,-wt,wt,mt,-4.5,-Xt,Xt,v)}for(let Q=0;Q<3;Q++){let Xt=1.7+Q*.85;E.box(St,-Xt,Xt,-4.5+Q*.48,-4.02+Q*.48,-1.25,1.25,nt(v,.97+Q*.03))}E.box(St,-1.15,1.15,et,et+1.1,-1.35,1.35,y("#e5c33c"))}let Yt=(tt,St,mt,Q)=>Zt(E,_,P,D,[St,et+mt],[tt,et+mt],Q,15);if(l)!ee(P+kn/2,40)&&Qt(P+kn/2)<.02&&Qt(P)<.02&&Qt(D)<.02&&Yt(-9.2,-5.4,.1,y("#a3967c"));else{for(let[tt,St]of[[-9.6,.6],[4.1,14.3]])Yt(tt,St,.1,at);Yt(.6,4.1,.3,y("#8f9a6a"));for(let tt of[.6,4.1])Zt(E,_,P,D,tt<2?[tt,et+.3]:[tt,et+.1],tt<2?[tt,et+.1]:[tt,et+.3],y("#d9d4c6"),15);for(let[tt,St]of[[-12.6,-9.6],[14.3,17.3]]){Yt(tt,St,.26,y("#b9b1a1"));let mt=tt<0?St:tt;Zt(E,_,P,D,tt<0?[mt,et+.1]:[mt,et+.26],tt<0?[mt,et+.26]:[mt,et+.1],y("#d9d4c6"),15)}for(let tt=Math.ceil(P/8)*8;tt<D;tt+=8)for(let St of[-6.2,-2.8,7.5,10.9])E.up(dt(_,tt,St-.08,et+.13),dt(_,tt,St+.08,et+.13),dt(_,tt+3,St+.08,et+.13),dt(_,tt+3,St-.08,et+.13),y("#ece8da"));for(let[tt,St]of[[-11.2,1],[15.9,-1]])for(let mt=Math.ceil(P/40)*40;mt<D;mt+=40){let Q=qt(_,mt+10,tt,et+.2);E.box(Q,-.08,.08,0,7,-.08,.08,y("#7d858e")),E.box(Q,St>0?0:-2.4,St>0?2.4:0,6.9,7.02,-.05,.05,y("#7d858e")),Pt.box(Q,St>0?1.5:-2.5,St>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]),Wt.push(...dt(_,mt+10,tt+St*2,et+7))}for(let tt=0;tt<(e.saver?2:6);tt++){let St=W()<.5?-10.2-W()*2:14.8+W()*2;os(E,qt(_,P+W()*kn,St,et+.26,W()*6.28),W)}}for(let tt of ae){let St=tt.s-x,mt=tt.s+x,Q=Math.max(St,P),Xt=Math.min(mt,D),wt=y("#d3cfc6"),Ut=y("#aab0b7"),ue=y(l?l.line:(d&&d.c||["#2A7AD0"])[0]),Vt=y("#e9ecef"),ut=y("#c9d0d6"),It=y("#8a929b");if(Xt>Q){for(let[pe,Ae,Oe]of[[-9.2,-1.78,1],[6.48,13.9,0]]){Zt(E,_,Q,Xt,[Ae,.82],[pe,.82],wt),Zt(E,_,Q,Xt,[Ae,-1.2],[Ae,.82],Ut),Zt(E,_,Q,Xt,[pe,.82],[pe,-1.2],Ut);let Ge=Oe?Ae-.75:pe+.6;Zt(E,_,Q,Xt,[Ge+.18,.835],[Ge,.835],y("#f2c230"));let me=Oe?pe:Ae,qe=Oe?-1:1,en=(yn,ls,hs)=>{Zt(E,_,Q,Xt,[me+.07,yn],[me+.07,ls],hs),Zt(E,_,Q,Xt,[me-.07,ls],[me-.07,yn],hs)};en(.82,1.9,Vt),en(1.9,2.1,ue),en(4.5,4.75,ue),Zt(Pt,_,Q,Xt,[me+.03,2.1],[me+.03,4.5],[.5,.62,.7]),Zt(Pt,_,Q,Xt,[me-.03,4.5],[me-.03,2.1],[.5,.62,.7]);let Dn=[];for(let yn=0;yn<=7;yn++){let ls=yn/7;Dn.push([Oe?Bt(me-1.1,.2,ls):Bt(4.5,me+1.1,ls),Oe?4.55+4.3*Math.sin(ls*1.45):4.55+4.3*Math.sin((1-ls)*1.45)])}for(let yn=0;yn<7;yn++)Zt(E,_,Q,Xt,Dn[yn+1],Dn[yn],nt(Vt,.94+yn%2*.04)),Zt(E,_,Q,Xt,[Dn[yn][0],Dn[yn][1]-.14],[Dn[yn+1][0],Dn[yn+1][1]-.14],nt(ut,.9));for(let yn=Math.ceil(Q/12)*12;yn<Xt;yn+=12){let ls=qt(_,yn,me,0);E.box(ls,-.14,.14,-1.2,4.8,-.14,.14,It);for(let ro=0;ro<7;ro++){let oo=Dn[ro],Pa=Dn[ro+1],Fi=dt(_,yn,oo[0],oo[1]-.4),Oi=dt(_,yn,Pa[0],Pa[1]-.4),Ur=.07;E.quad([Fi[0],Fi[1],Fi[2]+Ur],[Oi[0],Oi[1],Oi[2]+Ur],[Oi[0],Oi[1]+.3,Oi[2]+Ur],[Fi[0],Fi[1]+.3,Fi[2]+Ur],It),E.quad([Oi[0],Oi[1],Oi[2]-Ur],[Fi[0],Fi[1],Fi[2]-Ur],[Fi[0],Fi[1]+.3,Fi[2]-Ur],[Oi[0],Oi[1]+.3,Oi[2]-Ur],It)}let hs=Oe?me+3:me-3;Pt.box(qt(_,yn+4,hs,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]),Wt.push(...dt(_,yn+4,hs,5.5)),Math.round(yn/12)%3===1&&E.box(qt(_,yn+6,Oe?me+1.1:me-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,ue)}}if(i.unit&&i.unit.ft){let pe=y("#7a7264");for(let[Ae,Oe]of[[-9.2,-1],[13.9,1]]){Zt(E,_,Q,Xt,Oe>0?[Ae+.5,-5.8]:[Ae-.5,3.1],Oe>0?[Ae+.5,3.1]:[Ae-.5,-5.8],pe),Zt(E,_,Q,Xt,Oe>0?[Ae-.12,3.1]:[Ae+.12,.8],Oe>0?[Ae-.12,.8]:[Ae+.12,3.1],nt(pe,1.1)),Zt(E,_,Q,Xt,Oe>0?[Ae+.5,3.1]:[Ae+.12,3.1],Oe>0?[Ae-.12,3.1]:[Ae-.5,3.1],nt(pe,1.2));for(let Ge=Math.ceil(Q/2.4)*2.4;Ge<Xt-1.4;Ge+=2.4)E.box(qt(_,Ge+.7,Ae+Oe*.19,0),-.31,.31,3.1,4.1,-.7,.7,nt(pe,.95+Je(Math.round(Ge),3)*.15));for(let Ge of[St+3,tt.s,mt-3])if(Ge>=P&&Ge<D){let me=qt(_,Ge,Ae+Oe*1.6,0),qe=Kt(me,0,et,0);zn(E,...qe,6.2-et,3.4,2.8,pe),E.box(me,-2,2,6.1,6.3,-2,2,nt(pe,1.1));for(let en=0;en<8;en++){let Dn=en*.785;E.box(Is(me,Math.cos(Dn)*2.6,0,Math.sin(Dn)*2.6),-.5,.5,6,7.3,-.5,.5,nt(pe,1.08))}E.box(me,-.07,.07,6.2,14,-.07,.07,y("#4a3a2a")),E.box(me,-.03,.03,11.2,13.8,.07,3.4,y("#f26a1b"))}}}Zt(E,_,Q,Xt,[13.9,-5.6],[13.9,-1.2],wt),Zt(E,_,Q,Xt,[-9.2,-1.2],[-9.2,-5.6],wt),Zt(E,_,Q,Xt,[-9.2,-5.6],[13.9,-5.6],nt(wt,.6)),Zt(E,_,Q,Xt,[13.97,-1.6],[13.97,-1.2],ue),Zt(E,_,Q,Xt,[-9.27,-1.2],[-9.27,-1.6],ue);for(let[pe,Ae]of[[-9.2,-1],[13.9,1]]){for(let Oe=Math.ceil(Q/5)*5;Oe<Xt-4;Oe+=5){let Ge=dt(_,Oe+.4,pe+Ae*.04,-4.7),me=dt(_,Oe+4.4,pe+Ae*.04,-4.7),qe=[Ge,me,[me[0],-2.1,me[2]],[Ge[0],-2.1,Ge[2]]];Pt.quad(...Ae>0?qe:qe.reverse(),[.86,.8,.62])}for(let Oe=Math.ceil(Q/24)*24;Oe<Xt;Oe+=24)E.box(qt(_,Oe,pe-Ae*1.1,0),-.55,.55,et,-5.6,-.55,.55,v)}let ce=Math.round((Xt-Q)/5*(e.saver?.5:1));for(let pe=0;pe<ce;pe++){let Ae=Q+W()*(Xt-Q),Oe=W()<.65?-7-W()*1.8:8.2+W()*5;os(E,qt(_,Ae,Oe,.82,W()*6.28),W)}}for(let[ce,pe]of[[St,-1],[mt,1]])if(ce>=P&&ce<D){let Ae=qt(_,ce,2.35,0);for(let[Oe,Ge]of[[-11.55,-4.2],[4.2,11.55]])E.box(Ae,Oe,Ge,-5.6,.82,-.12,.12,wt);E.box(Ae,-11.55,11.55,-5.6,-3.1,-.12,.12,wt)}for(let[ce,pe]of[[-9.2,-1],[13.9,1]])for(let Ae=0;Ae<12;Ae++){let Oe=tt.s-10-Ae*1.5;if(Oe<P||Oe>=D)continue;let Ge=Bt(-4.6,et,Ae/12),me=qt(_,Oe,ce+pe*1.5,0);E.box(me,-1.3,1.3,Ge-.7,Ge,-.8,.8,Ut);for(let qe of[-1.3,1.3])E.box(me,qe-.05,qe+.05,Ge,Ge+1.1,-.8,.8,ue);Ae%3===0&&E.box(me,-1.5,1.5,Ge+2.6,Ge+2.75,-2.4,2.4,Vt)}}}c&&ai(_,P,D,E,Pt,Et,Wt,ae,W,Mt,pt,$t,ln);for(let v of c?[]:ae){if(!h){let et=Math.max(v.s-x,P),at=Math.min(v.s+x,D);if(at>et){let ft=y("#c9c2b4"),Yt=y("#9d968a"),tt=y("#5b7f9d"),St=y("#dfe6ea");for(let[Q,Xt,wt]of[[-9.8,-1.78,1],[6.48,14.2,0]]){Zt(E,_,et,at,[Xt,.82],[Q,.82],ft),Zt(E,_,et,at,[Xt,-1],[Xt,.82],Yt),Zt(E,_,et,at,[Q,.82],[Q,-1],Yt);{let ce=wt?Xt-.75:Q+.6;Zt(E,_,et,at,[ce+.16,.835],[ce,.835],y("#f2c230"))}let Ut=wt?Q-.4:Q+.75,ue=wt?Xt-.75:Xt+.4,Vt=(Ut+ue)/2,ut=Math.max(et,v.s-95),It=Math.min(at,v.s+95);It>ut&&(Zt(E,_,ut,It,[ue,4.75],[Vt,5.25],tt),Zt(E,_,ut,It,[Vt,5.25],[Ut,4.75],tt),Zt(E,_,ut,It,[Vt,5.13],[ue,4.63],St),Zt(E,_,ut,It,[Ut,4.63],[Vt,5.13],St),Zt(E,_,ut,It,[ue+.01,4.5],[ue+.01,4.78],St),Zt(E,_,ut,It,[Ut-.01,4.78],[Ut-.01,4.5],St));for(let ce=Math.ceil(et/15)*15;ce<at;ce+=15)if(Math.abs(ce-v.s)<96){let pe=qt(_,ce,Vt,.82);E.box(pe,-.14,.14,0,4.3,-.14,.14,St),E.box(pe,-2.6,2.6,3.75,3.87,-.06,.06,St),Pt.box(pe,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]),Wt.push(...dt(_,ce,Vt-1.3,4.3)),Math.round(ce/15)%2&&E.box(qt(_,ce+6,Vt,.82),-.35,.35,.05,.5,-1.2,1.2,y("#3f6f8f"))}else if(!wt||ce<v.s||ce>v.s+120){let pe=qt(_,ce,(Q+Xt)/2,.82);E.box(pe,-.07,.07,0,4.6,-.07,.07,Bn),Pt.box(pe,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]),Wt.push(...dt(_,ce,(Q+Xt)/2,5.2))}}let mt=Math.round((at-et)/5*(e.saver?.5:1));for(let Q=0;Q<mt;Q++){let Xt=et+W()*(at-et),wt=W()<.72?-3.1-W()*5:7.9+W()*5;(wt>0||Xt<v.s+84)&&os(E,qt(_,Xt,wt<0?Math.min(wt,-7.2):wt,.82,W()*6.28),W)}}if(v.s>=P&&v.s<D){let ft=!!Mt.cty,Yt=qt(_,v.s-18,-17.5,-.9),tt=y(ft?"#e9d9b8":"#f0e4c8"),St=ft?11:6,mt=ft?34:20;E.box(Yt,-5.5,5.5,0,St,-mt,mt,tt),E.gable(Yt,-6.4,6.4,St,3,-mt-1,mt+1,y("#a6492f"),tt),E.box(Yt,5.5,6.6,St*.45,St*.45+.3,-mt,mt,y("#5b7f9d"));for(let Q=-mt+2;Q<mt-2;Q+=4)for(let Xt=1.2;Xt<St-1.5;Xt+=3.6)Yi(Pt,Yt,5.54,1,Xt,Xt+1.9,Q,Q+1.7,W()<.8?1:.3)}}let K=(h?[[v.s-34,-8.7,1],[v.s-34,13.4,-1],[v.s+20,-8.7,1],[v.s+20,13.4,-1]]:[[v.s-88,-8.9,1],[v.s-88,13.4,-1],[v.s-20,13.4,-1],[v.s+46,-8.9,1],[v.s+46,13.4,-1],[v.s-122,-5.8,0],[v.s+126,-5.8,0]]).filter(et=>et[0]>=P&&et[0]<D);if(K.length){let et=$t(Q_(v.en,v.mr)),at=$t(new ss({map:et,emissive:"#ffffff",emissiveMap:et,emissiveIntensity:0})),ft=$t(new ns(4.6,1.44));Ot.push(at);for(let[Yt,tt,St]of K){let mt=qt(_,Yt,tt,.82);for(let Q of[0,Math.PI]){let Xt=new mn(ft,at);Xt.rotation.y=St*Math.PI/2-Math.atan2(mt.rz,mt.rx)+Q,Xt.position.set(mt.x+Math.sin(Xt.rotation.y)*.02,2.95,mt.z+Math.cos(Xt.rotation.y)*.02),_.g.add(Xt)}for(let Q of[-2.1,2.1])St?E.box(mt,-.06,.06,0,2.8,Q-.06,Q+.06,Bn):E.box(mt,Q-.06,Q+.06,0,2.8,-.16,-.05,Bn)}}}let In=I(pt,"sea")>.1,ks=(v,K,et)=>{if(Qt(v)>.02&&!(Math.abs(K)>40&&ie.some(at=>at[3]==="f"||at[2]>20&&Math.abs(v-(at[0]+at[1])/2)>26))||ye.some(at=>Math.abs(at-v)<9+et)||Mt.lag&&K<-32&&K>-190)return!1;if(c){let at=Re(v);return K>-43-et&&K<at.XR+16+et&&ae.some(ft=>Math.abs(ft.s-v)<x+25)?!1:K<-16-et-(at.ty==="city"&&et>3?16:0)||K>at.XR+3+et+(at.ty==="city"&&et>3?14:0)}return K>-34-et&&K<20+et&&ae.some(at=>Math.abs(at.s-v)<x+25)?!1:K<-33-et||K>14.5+et},qn=(v,K)=>{for(let et=0;et<6;et++){let at=P+W()*kn,ft=W(),Yt=c?W()<.5?-(16.1+v+ft*ft*K):Re(at).XR+3.1+v+ft*ft*(In?16:K):W()<.5?-(33.1+v+ft*ft*K):14.6+v+ft*ft*(In?16:K);if(ks(at,Yt,v))return[at,Yt]}return null},Io=Math.round(I(pt,"tr")*g*(ae.length?.7:1));for(let v=0;v<Io;v++){let K=qn(1.5,Mt.tr>100?330:260);if(K){let et=it(...K);if(Mt.sn&&et>Mt.sn*.8)continue;b0(E,...dt(_,K[0],K[1],et-.15),Mt,W()<Mt.palm,W,Math.abs(K[1])>90)}}for(let v=0;v<26*g;v++){let K=qn(0,50);K&&X_(E,...dt(_,K[0],K[1],it(...K)-.1),Mt,W)}for(let v=0;v<70*g;v++){let K=P+W()*kn,et=c?W()<.6?Re(K).XL-1.6-(Re(K).ty==="city"?3:0)-W()*14:Re(K).XR+1.6+(Re(K).ty==="city"?3:0)+W()*6:W()<.75?-6.6-W()*24:11.4+W()*5;if(Qt(K)>.02||ee(K,1)||ye.some(mt=>Math.abs(mt-K)<5)||ae.some(mt=>Math.abs(mt.s-K)<x+25))continue;let[at,ft,Yt]=dt(_,K,et,it(K,et)-.05),tt=nt(y(tn(Mt.lf,W)),1+W()*.5),St=.3+W()*.5;for(let mt=0;mt<3;mt++){let Q=W()*6.28,Xt=Math.cos(Q)*.35,wt=Math.sin(Q)*.35,Ut=[at+Xt*1.4,ft+St,Yt+wt*1.4];E.tri([at-wt*.4,ft,Yt+Xt*.4],[at+wt*.4,ft,Yt-Xt*.4],Ut,tt,[0,1,0]),E.tri([at+wt*.4,ft,Yt-Xt*.4],[at-wt*.4,ft,Yt+Xt*.4],Ut,tt,[0,1,0])}}for(let v=0,K=Mt.hs*(.5+W());v<K;v++){let et=qn(6,120);et&&Z_(E,Pt,qt(_,et[0],et[1],it(...et),(W()-.5)*.9+(W()<.5?0:1.57)),W)}let Kn={tearow:[8,70,1],teafac:[22,120,1],sholawood:[11,120,1],toda:[4,40,1],hutk:[6,90,1],flags:[9,50,1],terrace:[14,120,1],niger:[11,70,1],boulders:[12,130,1],mandapa:[10,90],monolith:[4,40,1],mangrove:[1.5,60,1],salt:[9,70],flamingo:[7,50],pylon:[6,120],buffalo:[1,28],paddy:[11,60],fort:[128,110,1],sheep:[8,60],cane:[9,55],mill:[30,110],banana:[5,40,1],bullock:[3,40],vine:[8,50],onionshed:[7,60],onionrow:[7,30],laterite:[4,40,1],cotton:[7,40],factory:[24,90],wtank:[8,80],fboat:[3,12],mangorow:[9,50],crates:[3,20],deepmala:[4,30],cave:[62,60,1],strawrow:[9,40],poly:[14,60],stall:[5,14],flowers:[11,60,1],wada:[17,50],buruj:[19,45],palace:[42,70],chhatri:[5,50],bamboo:[3,45,1],chital:[8,30],tigers:[2,14],safari:[3,16]},Si={lakepalace:[-105,-12],seafort:[300,90],trawler:[95,150],ghats:[-40,0]};for(let[v,K,et]of Mt.ex||[])for(let at=0,ft=K>4&&Kn[v]?K*Math.max(.5,g):K,Yt=ft*(.4+1.2*W())+W()|0;at<Yt;at++){let tt=Kn[v],St=v==="turbine",mt=Si[v];if(mt){if(v==="ghats"&&c)continue;let wt=P+W()*kn,Ut=(v==="trawler"&&Mt.est&&W()<.5?-1:1)*mt[0]+(mt[1]?W()*mt[1]*(v==="trawler"&&Mt.est?.5:1):0);if(Qt(wt)>.02||ee(wt,40)||v==="ghats"&&ae.some(ue=>Math.abs(ue.s-wt)<x+30))continue;ms[v](E,qt(_,wt,Ut,v==="ghats"?.2:-2.5-h,v==="ghats"||v==="lakepalace"?0:W()*6),W,et);continue}if(tt){let wt=null;if(j_.has(v)&&Mt.lag){for(let Vt=0;Vt<6&&!wt;Vt++){let ut=P+W()*kn,It=-(v==="mangrove"?31+W()*9:v==="salt"?178+W()*40:46+W()*26);Qt(ut)<.02&&!ee(ut,5)&&!ae.some(ce=>Math.abs(ce.s-ut)<x+25)&&!(c&&It>-45)&&(wt=[ut,It])}if(!wt&&v!=="mangrove")continue}if(wt||(wt=qn(tt[0],tt[1])),!wt)continue;let Ut=it(...wt);if(v==="fort"){if([-92,-46,46,92].some(ut=>Qt(wt[0]+ut)>.02))continue;let Vt=qt(_,wt[0],wt[1],Ut,0);Vt.gy=ut=>{let It=0,ce=1e9;for(let Oe=-60;Oe<=60;Oe+=5){let Ge=dt(_,wt[0]+Oe*2,wt[1],0),me=(Ge[0]-ut[0])**2+(Ge[2]-ut[2])**2;me<ce&&(ce=me,It=wt[0]+Oe*2)}let pe=dt(_,It,0,0),Ae=dt(_,It,1,0);return it(It,(ut[0]-pe[0])*(Ae[0]-pe[0])+(ut[2]-pe[2])*(Ae[2]-pe[2]))},ms.fort(E,Vt,W,et);continue}if(!tt[2]&&Math.abs(Ut-it(wt[0],wt[1]+4))>1.8)continue;let ue=v==="cane"||v==="tearow"||v==="niger"||v==="vine"||v==="cotton"||v==="onionrow"||v==="laterite"||v==="paddy"||v==="strawrow"||v==="poly";ms[v](E,qt(_,wt[0],wt[1],v==="flamingo"&&Mt.lag?-1.8-h:Ut,ue?(W()-.5)*.12:v==="cave"?wt[1]>0?Math.PI:0:v==="fort"?W()*.6:(W()-.5)*.3+(W()<.5?0:1.57)),W,et);continue}let Q=qn(v==="rock"||v==="cow"||v==="camel"?1:v==="gopuram"||v==="dome"?14:St?120:9,St?240:v==="cow"?28:v==="rock"?70:60);if(!Q)continue;let Xt=it(...Q);Math.abs(Xt-it(Q[0],Q[1]+3))>2.4&&v!=="rock"||ms[v](E,qt(_,Q[0],Q[1],Xt,St?(W()-.5)*.5:v==="cow"||v==="camel"||v==="rock"?W()*6.28:W()<.5?0:1.57),W,et)}for(let v of We)v[0]>=P&&v[0]<D&&ms[v[2]](E,qt(_,v[0],v[1],it(v[0],v[1])-1),W);if(W()<I(pt,"wf")&&!ae.length){let v=P+20+W()*80;if(!Qt(v)&&!ee(v,40)){let K=[200,170,145,120,100,86,74,62,52,42,34],et=it(v,200),at=1.6+W()*1.6;for(let ft=0;ft<K.length-1;ft++){let Yt=it(v,K[ft])+.5,tt=it(v,K[ft+1])+.5;Yt-tt>Math.max(1.5,(K[ft]-K[ft+1])*.36)&&E.up(dt(_,v-at,K[ft],Yt),dt(_,v+at,K[ft],Yt),dt(_,v+at*1.2,K[ft+1],tt),dt(_,v-at*1.2,K[ft+1],tt),nt([.86,.93,.97],.9+W()*.12))}}}for(let v=0;v<Mt.tw*(e.saver?.5:1);v++){let K=qn(12,260);K&&J_(E,Pt,qt(_,K[0],K[1],it(...K),(W()-.5)*.3),W)}if(Mt.ct){let v=S0[Mt.ct],K=()=>v.f[0]+(W()*(v.f[1]-v.f[0]+1)|0);for(let et of[1,0])for(let at=c?1:0;at<(e.saver||e.phone?2:3);at++)for(let ft=P+W()*8;ft<D-6;){let Yt=9+W()*7,tt=ft+Yt/2;if(ft+=Yt+(W()<.35?8+W()*8:1.5),tt>D-3)break;let St=9+W()*4,mt=(h?[21,42,74]:[19,40,72])[at]+W()*5,Q=c?Re(tt):null,Xt=et?-(mt+17)-(c?14:0):c?Q.XR+24+mt*.6+W()*6:mt;if(W()<.1||Qt(tt)>.02||ee(tt,30)||ye.some(ue=>Math.abs(ue-tt)<Yt/2+8)||(!at||c)&&ae.some(ue=>Math.abs(ue.s-tt)<x+28))continue;let wt=Xt+(et?-St:St),Ut=Math.min(it(tt,Xt),it(tt,wt));Math.abs(it(tt,Xt)-it(tt,wt))>5||w0(E,Pt,qt(_,tt,Xt,Ut),et?-1:1,Yt,St,Math.max(1,at?K():Math.min(6,K())),v,W,0)}if(v.lm&&W()<.26){let et=qn(v.lm==="gopuram"?10:36,60);(et&&Math.abs(et[1])>50||et&&v.lm==="gopuram")&&ms[v.lm](E,qt(_,et[0],et[1],it(...et),(W()-.5)*.3),W)}}if(Mt.cty&&!h&&!c&&!ae.length&&!ge.some(v=>v[1]+80>P&&v[0]-80<D))for(let v of[-31,13.2]){let K=y("#b3a994");Zt(E,_,P,D,[v+.12,-1],[v+.12,1.1],K,30),Zt(E,_,P,D,[v-.12,1.1],[v-.12,-1],K,30),Zt(E,_,P,D,[v+.12,1.1],[v-.12,1.1],nt(K,1.1),30)}_.T=_.T.map(([v,K])=>{if(!ne){let at=new Pe;ms.rotor(at),Ei.push(ne=at.geo())}let et=new mn(ne,ct);return et.castShadow=!0,et.position.set(v.x,v.y+63,v.z),et.rotation.y=-Math.atan2(v.rz,v.rx),et.userData.a=K,_.g.add(et),et});{let v=new mn($t(E.geo()),ct);v.castShadow=v.receiveShadow=!0,_.g.add(v)}Pt.empty||_.g.add(new mn($t(Pt.geo()),xt));let so=(v,K,et)=>{let at=$t(new Zn);at.setAttribute("position",new un(v,3)),_.g.add(new K(at,et))};so(Et,ta,vt),Wt.length&&!e.saver&&so(Wt,ea,J),T.add(_.g),se.set(S,_)}function Qr(S){T.remove(S.g);for(let _ of S.own){_.dispose();let P=Ot.indexOf(_);P>=0&&Ot.splice(P,1)}se.delete(S.i)}function Rc(S,_){let P=Math.floor((S-F)/kn),D=Math.floor((S+L)/kn),E=Math.floor(S/kn);for(let Pt of[...se.values()])(Pt.i<P-1||Pt.i>D+1)&&Qr(Pt);for(let Pt=0,Et=0;Pt<=D-E&&Et<_;Pt++)for(let Wt of Pt?[E+Pt,E-Pt]:[E])Wt>=P&&Wt<=D&&!se.has(Wt)&&Et<_&&(Ec(Wt),Et++)}let Ye=i.rake||null,Ns=d?d.L:0,fi=d?d.n:Ye?Ye.cars.length+1:16,er=Ye&&Ye.goods?P0:Di,nr=Ye&&Ye.goods?U_:qi,va=Ye&&Ye.goods?.64:Bu,ir=Ye&&Ye.dual?Rs*2+.02:Rs,sr=Ye&&Ye.dual,Ar=sr?7.03:5.53,gs=sr?8.2:7.1,nn=c?(ma[c.kind]||ma.ord).L:d?fi*Ns+(fi-1)*qi:Ye?ir+va-nr+(fi-1)*(er+nr)+(Ye.rear?Bu+Rs:0):fi*Ks+(fi-1)*So,wo=c?(ma[c.kind]||ma.ord).fl:Ye||d?jr:1.1,Cc=c?.85:d?1.9:Ye?{hood:3.5,dual:2.25}[Ye.eng.k]||2.45:pi?yi+as*.2:1.7,gi=[],Ei=[],rn=S=>(Ei.push(S),S),Ma=null,V=null,gt=[],Jt=0,Nt=!e.saver,zt=[],be=[],Le=new xr({vertexColors:!0,roughness:.6,metalness:.2}),Se=Ye||d||c?[1,1,1]:Yh(i.livery)(1-.285),Ce=Se[0]*.3+Se[1]*.59+Se[2]*.11,ke=!Ye&&!d&&!c&&(l?!!l.text:i.livery.wy2==null&&1-i.livery.wy-i.livery.wh>.36),sn=new xr({map:Ye?rn(Ye.goods?(Ma=B_(Ye.cars)).t:W_(Ye.name)):ke?rn(ny(Ce>.35?"#10204a":"#f6f8fb",l&&l.text)):null,transparent:!0,depthWrite:!1,roughness:.5});if(c)Ds();else if(d)vn();else if(Ye)Be();else{let S=Et=>{let Wt=(W,pt,Mt)=>W.empty?null:[rn(W.geo()),pt,Mt];return{m:[Wt(Et.body,ht,1),Wt(Et.det,ht,0),Wt(Et.gls,Lt,0),Wt(Et.glow,At,-1),Et.led.length?[rn(Fu(Et.led,.024)),ot,-1]:null,ke&&Et.name.length?[rn(Fu([1,-1].map(W=>[W,Et.name[0][0],Et.name[0][1],yi+.24*as,yi+.33*as]),.012)),sn,-1]:null].filter(Boolean),r:rn(Et.doorR.geo()),l:rn(Et.doorL.geo()),h:Et.lamp.empty?null:rn(Et.lamp.geo()),t:Et.tail.empty?null:rn(Et.tail.geo()),bg:Et.bg,dz:Et.dz}},_=S(_0(i.livery,!0,Nt)),P=S(_0(i.livery,!1,Nt)),D=rn(Ou().geo()),E=rn(D_(Nt).geo()),Pt=rn(new ns(3.2,Ks-2));Pt.rotateX(-Math.PI/2);for(let Et=0;Et<fi;Et++){let Wt=Et===fi-1,W=Et===0||Wt?_:P,pt=new si,Mt=new si,ae=(he,_e,ve)=>{let De=new mn(he,_e);return De.castShadow=ve>0,De.receiveShadow=ve>=0,Mt.add(De),De};for(let he of W.m)ae(...he);let $t=ae(W.r,ht,1),jt=ae(W.l,ht,1);if(W.h&&ae(W.h,Et?Ht:rt,-1),W.t&&ae(W.t,Et?Ht:Ct,-1),(Et===2||Et===5)&&ae(D,ht,1),Wt&&(Mt.rotation.y=Math.PI),pt.add(Mt),!Wt){let he=new mn(E,ht);he.castShadow=he.receiveShadow=!0,he.position.z=Ks/2+So/2,pt.add(he)}for(let he of[-3.5,3.5]){let _e=new mn(Pt,Y);_e.position.set(he,-.12,0),pt.add(_e)}T.add(pt);let te={g:pt,d:Wt?$t:jt,off:nn/2-Ks/2-Et*(Ks+So)};gi.push(te);for(let he of W.bg)zt.push({c:te,z:Wt?-he:he,ax:[-Cs,Cs],k:1});for(let he of W.dz)be.push(te.off-(Wt?-he:he))}}function vn(){let S=d,_={},P=rn(y0(Nt).geo()),D=rn(Ou("#8a3a30").geo()),E=rn(new ns(3.2,Ns-2)),Pt=fi-1;E.rotateX(-Math.PI/2);for(let Et=0;Et<fi;Et++){let Wt=Et===0?-1:Et===Pt?1:0,W=S.dz?!1:S.me?Et===1||fi>3&&Et===fi-2:Et%3===1,pt=Wt+"|"+(W?1:0)+"|"+(Wt?0:Et%2),Mt=new si,ae=(te,he,_e)=>{let ve=new mn(te,he);return ve.castShadow=_e>0,ve.receiveShadow=_e>=0,Mt.add(ve),ve},$t=_[pt]||(_[pt]=(()=>{let te=G_(S,Wt,Nt,W,Et+2),he=_e=>_e.empty?null:rn(_e.geo());return{...te,G:[[he(te.body),ht,1],[he(te.det),ht,0],[he(te.gls),Lt,0],[he(te.glow),At,-1],[he(te.lamp),Wt<0?rt:Ct,-1],[he(te.tail),Wt>0?Ht:Ct,-1]].filter(_e=>_e[0]),A:he(te.lA),B2:he(te.lB)}})());for(let te of $t.G)ae(...te);if($t.ledP){let te=new Zn,he=[];for(let _e of[0,1,2,0,2,3])he.push(...$t.ledP[_e]);te.setAttribute("position",new un(he,3)),te.setAttribute("uv",new un([0,0,1,0,1,1,0,0,1,1,0,1],2)),ae(rn(te),ot,-1)}W&&ae(D,ht,1),Et<Pt&&(ae(P,ht,1).position.z=Ns/2+qi/2);for(let te of[-3.5,3.5])ae(E,Y,-1).position.set(te,-.12,0);let jt={g:Mt,off:nn/2-Ns/2-Et*(Ns+qi),sl:$t.A?[ae($t.A,ht,0),ae($t.B2,ht,0)]:null};T.add(Mt),gi.push(jt);for(let te of $t.bg)zt.push({c:jt,z:te,ax:[-Cs,Cs],k:1});for(let te of $t.DC)be.push(jt.off-te)}}function Be(){let S={},_=rn(new ns(3.2,Di-2)),P=rn(y0(Nt).geo()),D=(Wt,W,pt,Mt)=>{let ae=new mn(W,pt);return ae.castShadow=Mt>0,ae.receiveShadow=Mt>=0,Wt.add(ae),ae},E=(Wt,W,pt)=>{for(let[Mt,ae,$t]of pt)if(Mt&&!Mt.empty){let jt=W+pt.indexOf(pt.find(te=>te[0]===Mt));D(Wt,S[jt]||(S[jt]=rn(Mt.geo())),ae,$t)}};_.rotateX(-Math.PI/2);let Pt=V_(Ye.eng,Nt);for(let Wt of Ye.rear?[0,1]:sr?[0,2]:[0]){let W=new si,pt=W;if(Wt===1&&(W.rotation.y=Math.PI),E(pt,"e",[[Pt.body,ht,1],[Pt.det,ht,1],[Pt.gls,Lt,0],[Pt.lamp,Wt?Ct:rt,-1],[Pt.tail,Wt===1?Ht:Ct,-1],[Pt.lampB,Ct,-1]]),Pt.elec){let $t=rn(Ou("#b8362a",Ar).geo()),jt=D(pt,$t,ht,1);jt.position.z=Rs/2-4.2;{let te=new Pe,he=y("#b8362a"),_e=Xi+$r;te.box(lt,-.75,.75,_e-.05,_e+.2,-.9,.9,he);for(let ve of[-.45,.45])te.box(lt,ve-.05,ve+.05,_e+.24,_e+.32,-.8,.75,he),te.box(lt,ve-.03,ve+.03,_e+.34,_e+.4,-.75,.4,he);for(let ve of[-.15,.15])te.box(lt,-.9,.9,_e+.42,_e+.48,ve-.05,ve+.05,he);D(pt,rn(te.geo()),ht,1).position.z=-Rs/2+4.2}}let Mt=new si;Mt.add(W),T.add(Mt);let ae={g:Mt,off:Wt===1?Rs/2-nn/2:nn/2-Rs/2-(Wt?Rs+.02:0),h:8};gi.push(ae);for(let $t of Pt.bg)zt.push({c:ae,z:$t,ax:[-_a,0,_a],k:Hu/tr,e:1})}if(Ye.goods){Ye.cars.forEach((Wt,W)=>{let pt=O_(Wt,Nt,W===Ye.cars.length-1),Mt=new si,ae=k_(pt.mk,Ma.at);E(Mt,"w"+W,[[pt.body,ht,1],[pt.det,ht,1],[pt.gls,Lt,0],[pt.glow,At,-1],[pt.tail,Ht,-1]]),ae&&D(Mt,rn(ae),sn,-1);let $t={g:Mt,off:nn/2-ir-va-er/2-W*(er+nr)};T.add(Mt),gi.push($t);for(let jt of pt.bg)zt.push({c:$t,z:jt,ax:[-Xh,Xh],k:1})});return}let Et={};Ye.cars.forEach((Wt,W)=>{let pt=W===Ye.cars.length-1,Mt=pt&&!Ye.rear,ae=W%2,$t=Wt.id+(Mt?"L":"")+(Wt.van?"":ae),jt=Et[$t]||(Et[$t]=N_(Wt,Nt,Mt,W+3)),te=new si;if(E(te,"c"+$t,[[jt.body,ht,1],[jt.det,ht,0],[jt.gls,Lt,0],[jt.glow,At,-1],[jt.tail,Ht,-1]]),jt.name.length){let _e="n"+jt.ny;D(te,S[_e]||(S[_e]=rn(Fu([1,-1].map(ve=>[ve,...jt.name[0],...jt.ny]),0,Wh+.02))),sn,-1)}pt||(D(te,P,ht,1).position.z=Di/2+qi/2);for(let _e of[-3.5,3.5])D(te,_,Y,-1).position.set(_e,-.12,0);let he={g:te,off:nn/2-Rs-Bu-Di/2-W*(Di+qi),leaf:[]};if(jt.leaf){let _e="l"+$t;S[_e]=S[_e]||rn(jt.leaf.geo());for(let ve of jt.DD){let De=D(te,S[_e],ht,0);De.position.set(-Wh+.06,0,ve-br),he.leaf.push(De)}}T.add(te),gi.push(he);for(let _e of jt.bg)zt.push({c:he,z:_e,ax:[-Cs,Cs],k:1});for(let _e of jt.DD)be.push(he.off-_e)})}let dn=new Ys(rn((Ye&&Ye.goods?F_:L_)(Nt).geo()),Le,Math.max(1,zt.filter(S=>!S.e).length)),Vn=Ye?new Ys(rn(H_(Nt).geo()),Le,Ye.rear||sr?4:2):null,Cn=new Ys(rn(P_(Nt?28:14).geo()),Le,Math.max(1,zt.reduce((S,_)=>S+_.ax.length,0))),je=new En,Mn=new En,Fe=0;for(let S of[dn,Cn,Vn])S&&(S.frustumCulled=!1,S.receiveShadow=!0,T.add(S),Ei.push(S));c&&(dn.visible=Cn.visible=!1),Ei.push(Le,sn,Lt,ot,Ct,Dt,Ft);let vi=()=>{let S=t&&(t.halt>=0||t.red||t.kmh<$i*3.6/(bt/1e3)-4);Dt.color.set(S?"#ff2a20":"#7a1512")};function Rn(S){S>0&&S<20&&(Fe=(Fe+Math.min(S/tr,.42))%6.2832);let _=0,P=0,D=0;if(V){Jt+=$e(S,-.2,.2),gt.forEach((E,Pt)=>{let Et=E.c.g.rotation.y,Wt=Math.sin(Et),W=Math.cos(Et),pt=E.c.g.position;Mn.makeRotationX(-(Jt/E.r)%6.2832).scale({x:E.w,y:E.r*2,z:E.r*2}),je.makeRotationY(Et).setPosition(pt.x+W*E.x+Wt*E.z,E.r,pt.z-Wt*E.x+W*E.z).multiply(Mn),V.setMatrixAt(Pt,je)}),V.instanceMatrix.needsUpdate=!0;return}for(let E of zt){let Pt=E.c.g.rotation.y,Et=Math.sin(Pt),Wt=Math.cos(Pt),W=E.c.g.position;je.makeRotationY(Pt).setPosition(W.x+Et*E.z,0,W.z+Wt*E.z),E.e?Vn.setMatrixAt(D++,je):dn.setMatrixAt(P++,je),Mn.makeRotationX(-Fe),E.k!==1&&Mn.scale({x:1,y:E.k,z:E.k});for(let pt of E.ax){let Mt=E.z+pt;je.makeRotationY(Pt).setPosition(W.x+Et*Mt,tr*E.k,W.z+Wt*Mt).multiply(Mn),Cn.setMatrixAt(_++,je)}}Vn&&(Vn.instanceMatrix.needsUpdate=!0),dn.instanceMatrix.needsUpdate=Cn.instanceMatrix.needsUpdate=!0}let xs=3.4,ni=[],Us=()=>Math.max(1,ni.length);{let S=Math.max(1,Math.ceil(be.length/(e.saver?14:34)));for(let _=0;_<be.length;_+=S)for(let P=0;P<7;P++)ni.push([_,P])}let Ui=S=>{let _=new Pe;return S(_),rn(_.geo())},Ji=[1,1,1],bn=new ss({vertexColors:!0}),Nn=(S,_)=>{let P=new Ys(S,bn,_);return P.frustumCulled=!1,P.castShadow=!e.saver,P.visible=!1,P.setColorAt(0,new Ze),T.add(P),Ei.push(P),P},Mi=Nn(Ui(S=>{S.box(lt,-.2,.2,.8,1.4,-.12,.12,Ji),S.box(lt,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5])}),Us()),Ln=Nn(Ui(S=>{Xn(S,0,0,1.46,1.66,.105,8,Ji),Xn(S,0,.02,1.6,1.73,.115,8,[.09,.07,.07])}),Us()),Hn=Nn(Ui(S=>S.box(lt,-.075,.075,-.8,.02,-.085,.085,Ji)),Us()*2),Ri=Nn(Ui(S=>{S.box(lt,-.05,.05,-.56,0,-.06,.06,Ji)}),Us()*2),Tr=Nn(Ui(S=>{S.box(lt,-.17,.17,.1,.62,-.11,.11,Ji),S.box(lt,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4])}),Us()),Xu=[Mi,Ln,Hn,Ri,Tr];Ei.push(bn);let Er=c?.16:.82,ci={i:-1,ti:-1e3,T:0},Gi=new En,Rr=new En().makeScale(0,0,0),Zh=-1;function U0(S){if(t.halt>=0||t.done){let W=t.done?t.st.length-1:t.halt,pt=t.done?1e3:t.wait?t.wait*3600:60;ci.i!==W||!ci.in?ci={i:W,ti:t.done?$i>1?0:1e3:pt-t.left*3600,T:pt,in:1}:ci.ti=t.done?ci.ti+S:pt-t.left*3600}else{ci.in=0;let W=-1,pt=520;Z.forEach((Mt,ae)=>{let $t=Math.abs(Mt.s-Ue);$t<pt&&(!t.stops||t.stops[ae])&&(pt=$t,W=ae)}),W!==ci.i?ci={i:W,ti:W>=0&&Z[W].s<Ue-2?1e3:-1e3,T:60}:ci.ti>-999&&(ci.ti+=S)}let _=ni.length>0&&ci.i>=0&&Math.abs(Z[ci.i].s-Ue)<520&&pn!==3&&!(c&&xn(Z[ci.i])==="toll");for(let W of Xu)W.visible=_;if(!_)return;let P=ci.i,D=Z[P].s,E=ci.ti,Pt=Zh!==P,Et=new Ze,Wt=W=>{let pt=y(W);return Et.setRGB(pt[0],pt[1],pt[2])};ni.forEach(([W,pt],Mt)=>{let ae=Kn=>Je(P*131+W*17+pt*5,Kn),$t=P===0?0:1+Math.floor(Je(P*7+W,3)*3),jt=P===Z.length-1?0:1+Math.floor(Je(P*5+W,8)*4),te=pt<3,he=te?pt:pt-3,_e=$e((ci.T-xs-4)/(1+$t+jt*1.1+1),.25,1),ve=Mo(D,be[W]),De=Je(P,W)<.5?1:-1;if(Pt){Mi.setColorAt(Mt,Wt(ti[ae(1)*ti.length|0])),Ln.setColorAt(Mt,Wt(Ni[ae(2)*Ni.length|0]));let Kn=Wt(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][ae(3)*4|0]);Hn.setColorAt(Mt*2,Kn),Hn.setColorAt(Mt*2+1,Kn);let Si=Wt(ti[ae(1)*ti.length|0]).multiplyScalar(.88);Ri.setColorAt(Mt*2,Si),Ri.setColorAt(Mt*2+1,Si),Tr.setColorAt(Mt,Wt(["#1f2a38","#7a2e2e","#2f5d50","#5b4a7a"][ae(4)*4|0]))}let ln=Kn=>{if(te){if(he>=$t)return null;let ft=Kn-xs-.3-he*_e;if(ft<0)return null;let Yt=D-(c?14:18)+(ae(5)-.5)*9,tt=-3.7-ae(6)*.6,St=1.15+ae(7)*.4;if(ft<1){let Vt=ft;return[ve+(ae(8)-.5)*.3,Bt(-1,-2.7,Vt),Vt<.42?wo:Er]}let mt=2.2/St,Q=ft-1;if(Q<mt){let Vt=Q/mt;return[Bt(ve,ve+Math.sign(Yt-ve)*1.4,Vt),Bt(-2.7,tt,Vt),Er]}let Xt=ve+Math.sign(Yt-ve)*1.4,wt=Math.abs(Yt-Xt),Ut=(Q-mt)*St;if(Ut<wt)return[Xt+Math.sign(Yt-Xt)*Ut,tt,Er];let ue=Ut-wt;return ue<5?[Yt,tt-ue,Er]:null}if(he>=jt)return null;let Si=(Kn-xs-.3-($t+.4)*_e)/(1.1*_e),so=Si<=0?0:Math.floor(Si)+gn(0,.5,Si%1),v=ft=>[ve+De*(.75+ft*.68),-2.75-ft%2*.1,Er],K=he-Math.min(so,he);if(Si>he){let ft=Si-he;if(ft>=1)return null;let Yt=v(0);return ft<.45?[Bt(Yt[0],ve,ft/.45),Bt(Yt[1],-2.45,ft/.45),Er]:[ve,Bt(-2.45,-.9,(ft-.45)/.55),ft>.62?wo:Er]}let et=gn(-3,2.2,Kn),at=v(K);return[Bt(ve+(ae(9)-.5)*5,at[0],et),Bt(-3.1-ae(10)*1.5,at[1],et),Er]},_n=ln(E);if(!_n||Math.abs(_n[0]-Ue)>420){for(let Kn of[Mi,Ln,Tr])Kn.setMatrixAt(Mt,Rr);for(let Kn of[Hn,Ri])Kn.setMatrixAt(Mt*2,Rr),Kn.setMatrixAt(Mt*2+1,Rr);return}let jn=ln(E+.12),Un=cn(_n[0],_n[1],_n[2]+gi[0].g.position.y*0),Bn=jn&&cn(jn[0],jn[1],0),Qn=Bn?Math.hypot(Bn.x-Un.x,Bn.z-Un.z)/.12:1,In=Qn>.15,ks=.9+ae(11)*.16,qn=Bn&&In?Math.atan2(Bn.x-Un.x,Bn.z-Un.z):Math.PI/2+(E<-2?(ae(12)-.5)*2.4:0),Io=In?Math.sin(Ki*7.5+Mt)*.5:0;je.makeRotationY(qn).scale({x:ks,y:ks,z:ks}).setPosition(Un.x,Un.y,Un.z),Mi.setMatrixAt(Mt,je),Ln.setMatrixAt(Mt,je);for(let Kn of[0,1]){let Si=Kn?-1:1;Mn.makeRotationX(Io*Si).setPosition(Si*.1,.8,0),Gi.multiplyMatrices(je,Mn),Hn.setMatrixAt(Mt*2+Kn,Gi),Mn.makeRotationX(-Io*Si*.8).setPosition(Si*.255,1.37,0),Gi.multiplyMatrices(je,Mn),Ri.setMatrixAt(Mt*2+Kn,Gi)}ae(13)<.5?(Mn.makeTranslation(.36,0,In?-.25:0),Gi.multiplyMatrices(je,Mn),Tr.setMatrixAt(Mt,Gi)):Tr.setMatrixAt(Mt,Rr)}),Zh=P;for(let W of Xu)W.instanceMatrix.needsUpdate=!0,Pt&&(W.instanceColor.needsUpdate=!0)}let Jh=c?e.saver?12:30:0,$h=c?e.saver?8:16:0,Ao=Math.max(1,Jh+$h),Ic=c?Nn(Mi.geometry,Ao):null,Pc=c?Nn(Ln.geometry,Ao):null,Lc=c?Nn(Hn.geometry,Ao*2):null,ba=c?Nn(Ri.geometry,Ao*2):null,Sa=c?Nn(Ui(S=>{S.box(lt,-.09,.09,-.02,.02,-.09,.09,[.95,.95,.92]),S.box(lt,-.06,.06,.02,.09,-.06,.06,[.85,.58,.2])}),Ao):null,jh=[Ic,Pc,Lc,ba,Sa],qu=!1,Yu=(S,_)=>!(Re(S).ty!=="city"||ee(S,10)||Qt(S)>.02);function F0(){let S=pn!==3||e.saver===!1;for(let W of jh)W.visible=S;if(!S)return;let _=new Ze,P=W=>{let pt=y(W);return _.setRGB(pt[0],pt[1],pt[2])},D=["#2b3240","#3d3a36","#4a5568","#6a3a4a"],E=W=>{for(let pt of[Ic,Pc,Sa])pt.setMatrixAt(W,Rr);for(let pt of[Lc,ba])pt.setMatrixAt(W*2,Rr),pt.setMatrixAt(W*2+1,Rr)},Pt=(W,pt,Mt,ae,$t,jt,te)=>{let he=cn(pt,Mt,ae),_e=.9+Je(W,61)*.16,ve=jt>2,De=ve?11:7.2,ln=jt?Math.sin(Ki*De+W*1.7)*(ve?.95:.5):0,_n=ve?Math.abs(Math.sin(Ki*De+W*1.7))*.09:0,jn=xa(pt);je.makeRotationY($t==null?0:$t+Math.atan2(jn,-1)-Math.PI).scale({x:_e,y:_e,z:_e}).setPosition(he.x,he.y+_n,he.z),Ic.setMatrixAt(W,je),Pc.setMatrixAt(W,je);let Un=te?gn(-.2,.7,Math.sin(Ki*1.5+W*2.3)):0;for(let Bn of[0,1]){let Qn=Bn?-1:1;if(Mn.makeRotationX(ln*Qn).setPosition(Qn*.1,.8,0),Gi.multiplyMatrices(je,Mn),Lc.setMatrixAt(W*2+Bn,Gi),te&&!Bn){let In=-.95-Un*1.15;Mn.makeRotationX(In).scale({x:1,y:.72,z:1}).setPosition(.2,1.36,.03),Gi.multiplyMatrices(je,Mn),ba.setMatrixAt(W*2,Gi),Mn.makeTranslation(.2,1.36-Math.cos(In)*.4+.03,.03-Math.sin(In)*.4),Gi.multiplyMatrices(je,Mn),Sa.setMatrixAt(W,Gi)}else Mn.makeRotationX(ve?-.9-ln*Qn*.8:te?-.75:-ln*Qn*.8).setPosition(Qn*.255,1.37,0),Gi.multiplyMatrices(je,Mn),ba.setMatrixAt(W*2+Bn,Gi)}te||Sa.setMatrixAt(W,Rr)};if(!qu){qu=!0;for(let W=0;W<Ao;W++){let pt=Mt=>Je(W*97+31,Mt);Ic.setColorAt(W,P(ti[pt(1)*ti.length|0])),Pc.setColorAt(W,P(Ni[pt(2)*Ni.length|0])),Sa.setColorAt(W,_.setRGB(1,1,1));for(let Mt of[0,1])Lc.setColorAt(W*2+Mt,P(D[pt(3)*4|0])),ba.setColorAt(W*2+Mt,P(ti[pt(1)*ti.length|0]).multiplyScalar(.88))}for(let W of jh)W.instanceColor.needsUpdate=!0}let Et=210;for(let W=0;W<Jh;W++){let pt=ln=>Je(W*53+11,ln),Mt=W%6===5,ae=W%6===2,$t=pt(1)<.5?1:-1,jt=Mt?2.7+pt(2)*.8:1.05+pt(2)*.5,te=Ue-70+((pt(3)*Et+$t*jt*Ki-Ue)%Et+Et)%Et,he=pt(4)<.55;if(!Yu(te)){E(W);continue}let _e=Re(te),ve=he?_e.XL-.5-pt(5)*.85:_e.XR+.5+pt(5)*.85,De=.17;if(he){let ln=0;for(let _n of Z)xn(_n)==="bus"&&(ln=Math.max(ln,gn(x+16,x,Math.abs(_n.s-te))));ln>0&&(ve=Bt(ve,-8.3,ln),ve<_e.XL-3&&(De=ln>=1?.16:-.06))}Pt(W,te,ve,De,$t>0?0:Math.PI,jt,ae)}let Wt=Math.round(Ue/Vh);for(let W=0;W<$h/4;W++){let pt=Wt-1+W,Mt=E0(pt),ae=(pt%4+4)%4;for(let $t=0;$t<4;$t++){let jt=Jh+(ae*4+$t)%$h;if(!Mt||!Yu(Mt.s)||Mt.l&&Z.some(De=>Math.abs(De.s-Mt.s)<x+16)||Z.some(De=>xn(De)==="toll"&&Math.abs(De.s-Mt.s)<70)){E(jt);continue}let te=Re(Mt.s),he=Mt.l?-1:1,_e=Mt.l?te.XL:te.XR,ve=Mt.l?Math.PI/2:-Math.PI/2;$t===0?Pt(jt,Mt.s,_e+he*3.35,0,-ve,0,1):Pt(jt,Mt.s+($t-2)*.95,_e+he*(1.55+Je(pt,$t+50)*.25),.17,ve+($t-2)*.45*he,0,1)}}for(let W of jh)W.instanceMatrix.needsUpdate=!0}let Dc=[],O0=7;if(c){let S=new ss({vertexColors:!0});Ei.push(S);let _={city:["auto","car","scoot","car","bus","van","scoot","car"],x:["car","truck","car","jeep","bus","truck","car","van"],v:["car","scoot","jeep","truck","auto","bus","scoot","van"]},P=e.saver?8:22,D=c.kind==="city"||c.kind==="ecity";for(let E=0;E<P+3;E++){let Pt=0,Et=()=>Je(E*13+7+O0,++Pt),Wt=E>=P?_.x:D?_.city:E%3?_.x:_.v,W=Wt[E%8],pt=new Pe,Mt=Sc(pt,{...lt},Et,W),ae=new si,$t=new mn(rn(pt.geo()),S),jt=new Pe,te=new Pe;$t.castShadow=!0,ae.add($t);for(let ve of Mt[1]?[Mt[1],-Mt[1]]:[0])jt.box(lt,Mt[0],Mt[0]+.03,Mt[2],Mt[2]+.14,ve-.12,ve+.12,[1,1,1]);ae.add(new mn(rn(jt.geo()),rt)),T.add(ae);let he=E>=P,_e=he||E%5>2;Dc.push({m:ae,ty:W,own:he?E-P+1:0,fw:_e,j:E%3+(E%7===3?1:0),v:(_e?1:-1)*((W==="auto"||W==="scoot"?9:W==="truck"||W==="bus"?13:18)+Je(E,4)*5),q:Je(E,9)*700,gap:0})}}else if(i.metro){let S=new ss({vertexColors:!0}),_=P=>{let D=0;return()=>Je(P*13+7,++D)};Ei.push(S);for(let P=0;P<(e.saver?8:18);P++){let D=new Pe;A0(D,{...lt},_(P));let E=new mn(rn(D.geo()),S),Pt=P%2===0;E.castShadow=!0,T.add(E),Dc.push({m:E,x:(Pt?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(P>>1)%3],v:(Pt?1:-1)*(8+Je(P,4)*6),q:Je(P,9)*640})}}function B0(S){let _=To&&t.jam,P=t.halt>=0||t.done||$i<1.5;for(let D of Dc){let E,Pt;if(D.own){if(_){D.m.visible=!1,D.gap=420,D.back=220;continue}D.own===3&&(D.back=Math.max(0,(D.back||0)-5*S));let W=[0,62,128,-70][D.own]+18*Math.sin(Ki*.045+D.own*2);D.own<3?(D.gap=$e(D.gap+(P?10:-3)*S,0,420),E=nn/2+W+D.gap):E=-nn/2+W-(D.back||0),Pt=0;let pt=Re(Ue+E);if(D.gap>300||D.own===3&&io()>.2||pt.A===bo.kaccha){D.m.visible=!1;continue}}else{if(D.q+=D.v*S,E=((D.q-Ue)%700+700)%700-240,_&&(E>_.x*bt-8&&E<to+30||E<8-_.y*bt&&E>-eo-30||!D.fw&&Ue+E>_.a*bt-40&&Ue+E<_.b*bt+to)?D.hid=1:Math.abs(E)>200&&(D.hid=0),D.hid){D.m.visible=!1;continue}let W=Re(Ue+E),pt=W.A.n;if(/auto|scoot/.test(D.ty)&&!/city|state|pukka|single|semi|nh2|kaccha/.test(W.ty)||D.fw&&(pt<2||W.t>.2)||!D.fw&&D.j>=pt){D.m.visible=!1;continue}Pt=D.fw?W.L+W.w*(1.5+D.j%(pt-1)):W.OL+W.w*(pt-1-D.j+.5)}let Et=cn(Ue+E,Pt,0),Wt=cn(Ue+E+4,Pt,0);D.m.visible=!0,D.m.position.copy(Et),D.m.rotation.y=Math.atan2(-(Wt.z-Et.z),Wt.x-Et.x)+(D.fw?0:Math.PI)}}let rr=[],to=e.saver?95:190,eo=e.saver?45:85,Kh=e.saver?14:28,To=null,Qh=null,tf=0,ef=0;if(c){let S=new ss({vertexColors:!0});Ei.push(S),["car","auto","scoot","bus","car","van","truck","jeep","car","auto","scoot","truck","bus","car","van","scoot","car","bus","jeep","truck"].forEach((_,P)=>{let D=0,E=new Pe,Pt=new Pe,Et=Sc(E,{...lt},()=>++D<4?(P*.381+D*.13+.07)%1:Je(P*29+5,D),_);for(let Mt of Et[1]?[Et[1],-Et[1]]:[0])Pt.box(lt,Et[0],Et[0]+.03,Et[2],Et[2]+.14,Mt-.12,Mt+.12,[1,1,1]);let Wt=rn(E.geo());Wt.computeBoundingBox();let W=(Mt,ae)=>{let $t=new Ys(Mt,ae,Kh);return $t.frustumCulled=!1,$t.visible=!1,T.add($t),Ei.push($t),$t},pt=W(Wt,S);pt.castShadow=!e.saver,rr.push({ty:_,m:pt,l:W(rn(Pt.geo()),rt),a:Wt.boundingBox.min.x,e:Wt.boundingBox.max.x})})}function k0(S){Qh=S,To=[],tf=ef=0;let _=0,P=/acx|nh8/.test(Re(Ue).ty),D=rr.map(()=>0),E=to+eo,Pt=()=>Je(S*7+13,++_);for(let Et=0;Et<(e.saver?4:8);Et++){let Wt=Et%2===0,W=Et>>1,pt=Wt&&W===0;for(let Mt of pt?[1,-1]:[0]){let ae=pt?nn/2+3.2:0,$t=pt?Mt>0?to:eo:E;for(let jt=0;jt<60;jt++){let te=-1;for(let ve=0;ve<12;ve++){let De=Pt()*rr.length|0,ln=rr[De];if(!(D[De]>=(/bus|truck/.test(ln.ty)?Kh*.3:Kh)||P&&/auto|scoot/.test(ln.ty)||pt&&Mt<0&&jt===0&&/bus|truck/.test(ln.ty))){te=De;break}}if(te<0)break;let he=rr[te],_e=he.e-he.a;if(ae+_e>$t)break;D[te]++,To.push({v:te,fw:Wt,j:W,own:pt?Mt:0,p:ae+_e/2,sh:(Pt()-.5)*.35,c:(he.a+he.e)/2}),ae+=_e+1.3+Pt()*1.9}}}}function z0(S){let _=t.jam;if(!(!!_&&t.halt<0&&!t.done)){if(To){To=null,Qh=null;for(let pt of rr)pt.m.visible=pt.l.visible=!1}return}Qh!==_.id&&k0(_.id);let D=_.x*bt,E=_.y*bt,Pt=_.a*bt,Et=_.b*bt,Wt=to+eo,W=rr.map(()=>0);tf+=Math.sin(Ki*.17)*1.1*S,ef+=($i+2.2+Math.sin(Ki*.4))*S;for(let pt of To){let Mt;if(pt.own)Mt=pt.own*(pt.p+.45*(1+Math.sin(Ki*.5-pt.p*.09)))+(pt.own>0?D:-E);else if(pt.fw){let ln=((pt.p+tf*(pt.j&1?1:-1))%Wt+Wt)%Wt-eo;Mt=ln>=0?ln+D:ln-E}else if(Mt=((pt.p-ef)%Wt+Wt)%Wt-eo,Ue+Mt<Pt-25||Ue+Mt>Et+to*.8)continue;if(Mt>to+25||Mt<-eo-25)continue;let ae=Re(Ue+Mt);if(pt.j>=ae.A.n||ae.t>.5)continue;let $t=(pt.own?0:pt.fw?ae.L+ae.w*(pt.j+.5):ae.OL+ae.w*(ae.A.n-1-pt.j+.5))+pt.sh,jt=pt.fw?1:-1,te=cn(Ue+Mt,$t,0),he=cn(Ue+Mt+4,$t,0),_e=rr[pt.v],ve=W[pt.v]++,De=Math.atan2(-(he.z-te.z),he.x-te.x)+(pt.fw?0:Math.PI);je.makeRotationY(De).setPosition(te.x-Math.cos(De)*pt.c,te.y,te.z+Math.sin(De)*pt.c),_e.m.setMatrixAt(ve,je),_e.l.setMatrixAt(ve,je)}rr.forEach((pt,Mt)=>{pt.m.count=pt.l.count=W[Mt],pt.m.visible=pt.l.visible=W[Mt]>0,pt.m.instanceMatrix.needsUpdate=pt.l.instanceMatrix.needsUpdate=!0})}let Cr=new si,wa=null,Zu=!1,nf=["#ff3b30","#2ee36a"].map(S=>rn(new ri({color:S})));if(c){let S=new Pe,_=y("#39414b");for(let P of[-2.9])S.box(lt,P-.07,P+.07,-.3,5.6,-.07,.07,_),S.box(lt,P,.9,5.4,5.52,-.05,.05,_);for(let[P,D]of[[-2.9,3.1],[.6,5]])S.box(lt,P-.2,P+.2,D-.5,D+.55,-.14,.1,y("#15181c"));Cr.add(new mn(rn(S.geo()),ct));for(let[P,D]of[[0,.28],[1,-.28]])for(let[E,Pt]of[[-2.9,3.1],[.6,5]]){let Et=new Pe;Xn(Et,0,0,0,.03,.13,14,[1,1,1],[1,1,1]);let Wt=rn(Et.geo());Wt.rotateX(Math.PI/2);let W=new mn(Wt,nf[P]);W.position.set(E,Pt+D,.11),W.userData.i=P,Cr.add(W)}Cr.visible=!1,T.add(Cr)}function G0(){let S=!!t.red;if(S&&!Zu&&(wa=Mo(Ue,nn/2+$e($i*1.9,5,34))),Zu=S,Cr.visible=wa!=null&&wa>Ue-120,!Cr.visible)return;let _=cn(wa,0,0),P=cn(wa+2,0,0);Cr.position.copy(_),Cr.rotation.y=Math.atan2(_.x-P.x,_.z-P.z),nf[0].color.set(S?"#ff3b30":"#3a1210"),nf[1].color.set(S?"#0d3318":"#2ee36a")}function V0(S){for(let _ of Dc){_.q+=_.v*S;let P=((_.q-Ue)%640+640)%640-260,D=cn(Ue+P,_.x,-.8-h),E=cn(Ue+P+4,_.x,0);_.m.position.copy(D),_.m.rotation.y=Math.atan2(-(E.z-D.z),E.x-D.x)+(_.v<0?Math.PI:0)}}let Fs=new mn(rn(new ns(c?4.5:9,c?4.5:9)),rn(new ri({map:X,color:"#fff1cf",transparent:!0,opacity:0,blending:_r,depthWrite:!1})));T.add(Fs);let Ue=0,$i=0,Eo=0,pn=0,ji=1,Aa=null,bi="auto",An=null,or=0,Nc=0,sf=0,Uc=!1,Ju=0,Ki=0,Ta=0,Ea=0,$u=0,no=!0,ju=-1,Ku=0,Ro=0,Qu=0,Fc=0,ar=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1}];ar.push({yaw:0,pit:0,d:0}),c||(ar[3].d=Math.max(170,nn*.5)),c&&(ar[0].d=nn*1.15+6,ar[3].d=95,ar[4].d=nn*1.1+5);let cr=ar.map(S=>({...S})),cn=(S,_,P)=>{let D=xa(S),E=Math.hypot(1,D);return new Gt(vo(S)-vo(Ue)+_/E,P,-(S-Ue)+_*D/E)},io=()=>{let S=1e9;for(let _ of Z)(!c||xn(_)!=="toll")&&(S=Math.min(S,Math.abs(_.s-Ue)));return c?1-gn(45,130,S):1-gn(120,340,S)},H0=S=>{let _=1e9;for(let P of Z)(!c||xn(P)==="bus")&&(_=Math.min(_,Math.abs(P.s-S)));return _<x-4?1:0},Ra=S=>{let _=ee(S,12);return _?gn(-12,6,Math.min(S-_[0],_[1]-S)):0},rf=0,td=c?c.K.H+.3:sr?6.45:4.35,Ir=c||Ye&&Ye.goods?gi[0]:gi[Math.min(2,gi.length-1)],of=c?c.K.W:Ye&&Ye.goods?1.5:1.6,af=c?c.K.truck?c.K.ey:(c.K.wy[0]+c.K.wy[1])/2+.1:wo+1.28,Oc=c?c.K.truck?-Ir.off*0-(c.K.tr?6.1:nn)/2+1.15:-nn*.12:Ye&&Ye.goods?-5:2.2,Os=0,ed=0,cf=new ri({vertexColors:!0,side:2,fog:!1}),Bc=new ri({vertexColors:!0,side:2,transparent:!0,opacity:.1,blending:_r,depthWrite:!1,fog:!1}),lf=Bc.clone(),cs=new si,nd=[];Ei.push(cf,Bc,lf);let id=1;{let S=c?c.K.bars:Ye&&!Ye.goods&&Ye.cars.some(Et=>/sl|gs|mail|icf/i.test(Et.id||"")),_=c?c.truck?"cab":S?"bus":/city/.test(c.kind)?"cbus":"coach":Ye?Ye.goods?"cab":S?"slp":"ac":i.unit?i.unit.kind==="metro"?"metro":"emu":"vb",P=my(_,of,af,c&&!c.K.truck?c.K.wy:null),D=rn(P.b.geo()),E=P.g.empty?null:rn(P.g.geo()),Pt=P.d.empty?null:rn(P.d.geo());id=P.H;for(let Et of[1,-1]){let Wt=new si;if(Wt.add(new mn(D,cf)),E){Wt.add(new mn(E,Bc));let W=new mn(Pt,lf);nd.push(W),Wt.add(W)}Wt.scale.x=Et,cs.add(Wt)}cs.visible=!1,T.add(cs)}let Pr=null;function W0(S){return(Pr===null||S-Pr>nn+30+$i*1.2||Pr-S>320)&&(Pr=S+$e($i*4.5,12,150)),Pr}function X0(S){let _=q0(S);if(S===0||S===4){let P=_.p,D=Ue-P.z,E=P.x-cn(D,0,0).x,Pt=(1-gn(1.5,2.6,Math.abs(E)))*(1-gn(nn/2+.5,nn/2+4,Math.abs(D-Ue)));Pt>0&&P.y<td+.9&&(Ra(D)>.5?P.x+=(E<0?-1:1)*Math.max(0,2.4-Math.abs(E))*Pt:P.y=Bt(P.y,td+.9,Pt))}return _}function q0(S){let _=Y0(S===3&&rf?0:S),P=Ue-_.p.z,D=S===1||S===5||S===7||S===8?0:Ra(P);if(h&&(S===0||S===4&&cr[4].d<60)){let Wt=Z.reduce((Mt,ae)=>Math.min(Mt,Math.abs(ae.s-P)),1e9),W=1-gn(x+16,x+50,Wt),pt=cn(P,0,0);W&&(_.p.x=Bt(_.p.x,pt.x+$e(_.p.x-pt.x,-7.6,12.2),W),_.p.y=Bt(_.p.y,$e(_.p.y,2,4.3),W))}if(!D)return _;let E=_.p,Pt=cn(P,0,0),Et=E.x-Pt.x;if(c&&S!==2){let Wt=Re(P),W=Wt.OL-Wt.OR>2?Wt.OR+.2:Wt.XR-.2;return E.x=Bt(E.x,Pt.x+$e(Et,Wt.XL+.2,W),D),E.y=Bt(E.y,$e(E.y,.9,4.4),D),_}if(S===2){let Wt=cn(P-6,-2.55,2.7),W=cn(P+30,-1.7,2.2);return E.lerp(Wt,D),_.t.lerp(W,D),_.f=Bt(_.f,62,D),_}return E.x=Bt(E.x,Pt.x+$e(Et,-2.5,6.8),D),E.y=Bt(E.y,$e(E.y,.9,5.6),D),_}function Y0(S){let _=Mo(Ue,nn/2),P=Ta<Ea,D=io(),E=cr[S];if(S===0&&D>0&&E.yaw===ar[0].yaw&&E.pit===ar[0].pit&&(E={yaw:Bt(E.yaw,c?2.72:2.86,D),pit:Bt(E.pit,c?.13:.05,D),d:Bt(E.d,c?nn*1.1+6:27,D)}),S===5){let $t=Ir.g,jt=$t.rotation.y,te=Math.cos(jt),he=Math.sin(jt),_e=(ln,_n,jn)=>new Gt($t.position.x+te*ln+he*jn,_n,$t.position.z-he*ln+te*jn),ve=(P?.2:.38)+E.yaw*Os*-1,De=Os*(of-Math.min(P?.68:.95,of-.3));return{p:_e(De,af,Oc+.12),t:_e(De+Os*Math.cos(ve)*20,af-1.1-E.pit*26,Oc+.12-Math.sin(ve)*20),f:P?74:60}}if(S===6){let $t=W0(_),jt=H0($t),te=c?jt>.5?-2.75:Re($t).XL-2.4:h?-6:jt>.5?-3.6:-6.4,he=cn($t,te,0);he.y=c?jt>.5?1.75:Math.max(1.5,it($t,te)+1.6):h||jt>.5?2.6:Math.max(1.5,it($t,te)+1.7);let _e=_-$t,ve=Bt(_,_-nn,gn(-30,nn+30,_e)),De=cn(ve+E.yaw*-Math.max(8,Math.abs(ve-$t)),0,(c?1.3:1.9)-E.pit*14),ln=Math.hypot(ve-$t,6);return{p:he,t:De,f:$e(2*Math.atan((c?5:7)*E.d/ln)*57.3,20,P?80:66)}}if(S===7){if(c){let jt=c.K;return{p:cn(Ue-nn*.1,-jt.W-1.25,.62),t:cn(_-jt.ax[0]+6+E.yaw*-9,-jt.W+.5,.62-E.pit*9),f:P?74:60}}let $t=Ue+Ir.off-(Ye&&!Ye.goods||d?11:8);return{p:cn($t,2.75,.72),t:cn($t+9+E.yaw*9,1.15,.55-E.pit*9),f:P?72:56}}if(S===8){let $t=Mo(Ue,-nn/2),jt=cn($t+(c?.45:.2),c&&!c.K.tr?-.2:0,c?Math.max(1.3,c.K.ey):3.05),te=cn($t-70,0,(c?c.K.ey-2.4:2.2)-E.pit*40),he=Math.atan2(te.x-jt.x,jt.z-te.z)+E.yaw;return{p:jt,t:new Gt(jt.x+Math.sin(he)*70,te.y,jt.z-Math.cos(he)*70),f:P?74:60}}if(c&&S===1){let $t=cn(_-.45,.36,c.K.ey),jt=cn(_+70,0,c.K.ey-2.4-E.pit*40),te=Math.atan2(jt.x-$t.x,$t.z-jt.z)+E.yaw;return{p:$t,t:new Gt($t.x+Math.sin(te)*70,jt.y,$t.z-Math.cos(te)*70),f:P?74:60}}if(c&&S===2){let $t=Math.max(2.5,(nn*.55+4.5)*E.d),jt=Bt(1.2,2.3,$e(E.d)),te=cn(Ue,-$t,jt),he=cn(Ue+E.yaw*40,0,1.55-E.pit*14),_e=cn(_+3.4,-3.05,1.85),ve=cn(_-5.5+E.yaw*12,-1.5,1.5-E.pit*8);return{p:te.lerp(_e,D),t:he.lerp(ve,D),f:Bt(P?72:56,P?76:64,D)}}if(S===1){let $t=cn(_-.2,0,3.05),jt=cn(_+70,0,2.2-E.pit*40),te=Math.atan2(jt.x-$t.x,$t.z-jt.z)+E.yaw;return{p:$t,t:new Gt($t.x+Math.sin(te)*70,jt.y,$t.z-Math.cos(te)*70),f:P?72:58}}if(S===2){let $t=1-D,jt=$e(E.d),te=Ue+Bt(d?nn/2-Ns-qi-3.4:Ye?nn/2-ir-nr-er-nr-(Ye.goods?2.9:1.12*ps)-1.5:nn/2-53,Bt(d?nn/2-Ns*1.5-qi-(d.me?2:0):Ye?nn/2-ir-nr*1.5-er-1:nn/2-2*Ks-1.5*So-1,nn*(P?.36:.28),$t),gn(.25,.9,E.d));return{p:cn(te+Bt(2,Bt(-2.5,4,$t),jt),-Math.max(3.4,Bt(6.3,17,$t)*E.d),Bt(1.5,Bt(2.75,3.3,$t),jt)),t:cn(te+Bt(2,Bt(1.2,P?1:8,$t),jt)+E.yaw*40,0,Bt(1.2,1.9,jt)-E.pit*14),f:P?Bt(74,66,$t):Bt(66,52,$t)}}let Pt=S===4&&Ra(_-10);Pt>.01&&(E={...E,d:Bt(E.d,Math.min(E.d,26),Pt)});let Et=S===3?cn(Ue+nn*.18,0,0):c?cn(S===4?Ue:_-Math.min(13,nn*.5),0,S===4?1.7:1.3):S===4?cn(Bt(_-10,Ue,gn(60,230,E.d)),0,1.9):cn(_-13,0,2.4),Wt=Math.atan2(xa(_-13),1)+E.yaw+Math.PI,W=E.d*(P?S===3?1.25:1.12:1),pt=Math.cos(E.pit),Mt=new Gt(Et.x+Math.sin(Wt)*pt*W,Et.y+Math.sin(E.pit)*W,Et.z-Math.cos(Wt)*pt*W),ae=Ue-Mt.z;if(Mt.y=Math.max(Mt.y,(S!==3&&ee(ae,0)?-9:it(ae,Mt.x+vo(Ue)-vo(ae)))+1.6,D>.5&&S===4?2.6:.75),S===0){Et.y+=1.2;let $t=c?4:7;Et.x-=Math.sin(Wt)*$t*pt,Et.z+=Math.cos(Wt)*$t*pt}return Et.y-=W*(P?.12:.05),{p:Mt,t:Et,f:P?60:48}}let Bs=new Gt,$n=new Ze,hf=new Ze;function Z0(S){let _=t.T||{dl:1,gw:0,fr:.5},P=bi==="day"?1:bi==="night"?0:_.dl,D=bi==="auto"?_.gw*Math.min(1,_.dl*3+.25):0;if(An===null)An=P,or=D;else{let Wt=e.reduced?1:1-Math.exp(-S*2.2);An+=(P-An)*Wt,or+=(D-or)*Wt}let E=1-An,Pt=(bi==="auto"?$e(_.fr,.04,.96):.36)*Math.PI;C.top.value.set("#050a1f").lerp($n.set("#2f7fd0"),An).lerp($n.set("#4a5f9c"),or*.6),C.hor.value.set("#1b2a4a").lerp($n.set("#c6dff0"),An).lerp($n.set("#f3b184"),or*.75),C.sunC.value.set("#fff0d0").lerp($n.set("#ff9a4a"),or).multiplyScalar(An),C.nt.value=E,C.tm.value=Ki,C.sd.value.set(-Math.cos(Pt)*.9,Math.max(.06,Math.sin(Pt)*.95),.42).normalize(),T.fog.color.copy(C.hor.value),k.material.color.copy(C.hor.value).lerp($n.set("#050a1f").lerp(hf.set("#5f86a0"),An),.42);let Et=An>.5;$.color.set(Et?"#fff1da":"#9fb6ff").lerp($n.set("#ffb070"),or*.7*An),$.intensity=Et?2.7*gn(.5,.9,An)+.05:.75*gn(.5,.1,An)+.05,$.target.position.copy(Bs),$.position.copy(Bs).addScaledVector(Et?C.sd.value:C.md.value,320),w.intensity=Bt(.55,1.55,An),w.color.set("#7f97d8").lerp($n.set("#dcecff"),An),w.groundColor.set("#1d2238").lerp($n.set("#8f8a68"),An);{let Wt=io();w.intensity+=Wt*(.35+.75*E),w.color.lerp($n.set("#ffe2b4"),Wt*E*.6),w.groundColor.lerp($n.set("#a89a80"),Wt*.5)}xt.color.setRGB(Bt(1,.13,An),Bt(1,.2,An),Bt(1,.36,An)),At.color.setRGB(Bt(1,.03,An),Bt(1,.035,An),Bt(1,.045,An)),ht.envMapIntensity=Bt(.04,.42,An)*(1-or*.35),Lt.envMapIntensity=Bt(.05,.95,An)*(1-or*.3),ot.color.setScalar(Bt(1,.8,An)),Y.opacity=.13*E;for(let Wt of Ot)Wt.emissiveIntensity=.55*E;vt.color.set("#59627a").lerp($n.set("#3a4048"),An),J.opacity=.5*E,U.material.opacity=gn(.55,1,E),U.visible=E>.5,q.intensity=E*300,Fs.material.opacity=(.15+.75*E)*(pi?.5:1)}let ii=0;function J0(S){let _=Ra(Ue-b.position.z);ii=no?_:ii+(_-ii)*Math.min(1,S*5),R.material.color.copy(C.hor.value).lerp($n.set("#1d2740").lerp(hf.set("#ffffff"),An),.7),!(ii<.01)&&($.intensity*=1-ii,w.intensity=Bt(w.intensity,.85,ii),w.color.lerp($n.set("#ffe6bf"),ii),w.groundColor.lerp($n.set("#6a5c48"),ii),T.fog.color.lerp($n.set("#1c1915"),ii),At.color.lerp($n.setRGB(1,1,1),ii),ht.envMapIntensity*=1-ii*.8,Lt.envMapIntensity*=1-ii*.85,Y.opacity=Math.max(Y.opacity,.13*ii),q.intensity=Math.max(q.intensity,240*ii),Fs.material.opacity=Math.max(Fs.material.opacity,.7*ii))}function sd(){Qu=kc?0:s(".r3-b").offsetHeight;let S=t,_=(W,pt)=>{let Mt=s(W);Mt.textContent!==pt&&(Mt.textContent=pt)},P=W=>String(W).padStart(2,"0"),D,E;if(S.done)D="Arrived",E=S.st[S.st.length-1][0];else if(S.halt>=0){let W=Math.max(0,Math.round(S.left*3600));D="Stopped, leaves in "+(W>=3600?Math.floor(W/3600)+" h "+Math.floor(W%3600/60)+" min":Math.floor(W/60)+":"+P(W%60)),E=S.st[S.halt][0]}else{let W=Math.max(0,S.nx[2]-S.km);D=`Next stop in ${W<10?W.toFixed(1):Math.round(W)} km`,E=S.nx[0]}{let W=ee(Ue+nn/2-20),pt=Ue+nn/2-20,Mt=ge.find($t=>$t[4]&&pt>$t[0]&&pt<$t[1]),ae=$t=>$t>=1?$t.toFixed(1)+" km":Math.round($t*100)*10+" m";_("[data-rt]",W?(W[2]||"Tunnel")+", "+ae(W[3]):Mt?Mt[4]:re),_("[data-ld]",S.land||"")}_("[data-v]",String(Math.round(S.kmh))),_("[data-nl]",D),_("[data-nx]",E),_("[data-q]",(S.pct*100).toFixed(1)+"%");let Pt=S.info||{},Et=Pt.max||160,Wt=$e(S.kmh/Et);_("[data-a]",(Pt.done||Math.round(S.km))+" km done"),_("[data-b]",(Pt.left||Math.round(Math.max(0,S.tot-S.km)))+" km left"),ff(),_("[data-mx]","up to "+Et),s("[data-g]").setAttribute("stroke-dasharray",(Wt*100).toFixed(1)+" 100"),s("[data-h]").style.transform=`rotate(${(180*Wt-90).toFixed(1)}deg)`,_("[data-st]",Pt.status||""),_("[data-tr]",Pt.trip||""),_("[data-al]",Pt.all||""),s("[data-f]").style.width=(S.km/S.tot*100).toFixed(3)+"%"}let Ca=i.details!=null?i.details:n.clientWidth>900,kc=!1,rd=0,od=S=>{kc=S,n.classList.toggle("z",S);let _=s(".r3-h");clearTimeout(rd),_.classList.toggle("y",S),S&&(r.focus({preventScroll:!0}),rd=setTimeout(()=>_.classList.remove("y"),2200))},ad=()=>{s("[data-dt]").hidden=!Ca,s("[data-i]").setAttribute("aria-pressed",Ca)},My=()=>bi==="auto"?(t.T?t.T.dl:1)<.5:bi==="night",Lr="auto",Vi=0,_s=0,by=!1,$0=()=>Lr==="auto"?t.wx||"clear":Lr;function cd(){let S=s("[data-wx]"),_={auto:"Auto",clear:"Clear",rain:"Rain",fog:"Fog"}[Lr],P={auto:"clear",clear:"rain",rain:"fog",fog:"the ride's own weather"}[Lr];S.innerHTML=gy[Lr]+`<span>${_}</span>`,S.title=Lr==="auto"?"Weather of this ride today":"Weather: "+_.toLowerCase(),S.setAttribute("aria-label",`Weather: ${_.toLowerCase()}. Switch to ${P}`)}let j0=e.saver?450:e.phone?800:1500,Dr={cp:{value:new Gt},of:{value:new Gt},vl:{value:new Gt},op:{value:0},sd:{value:0},c:{value:new Ze}},ld=new is({uniforms:Dr,transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 cp,of,vl;uniform float sd;attribute float e;varying float a;void main(){vec3 bx=vec3(34.,20.,34.);vec3 p=mod(position*bx+of-cp,bx)-bx*.5;float d=length(p);a=(1.-e)*smoothstep(17.,9.,d)*smoothstep(.7,2.5,d);if(sd!=0.&&p.x*sd<1.1)a=0.;vec3 q=p+cp-vl*.045*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"uniform float op;uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*op);}"}),hd=(()=>{let S=new Zn,_=[],P=[];for(let E=0;E<j0;E++){let Pt=Je(E,1),Et=Je(E,2),Wt=Je(E,3);_.push(Pt,Et,Wt,Pt,Et,Wt),P.push(0,1)}S.setAttribute("position",new un(_,3)),S.setAttribute("e",new un(P,1));let D=new ta(S,ld);return D.frustumCulled=!1,D.visible=!1,T.add(D),Ei.push(S,ld),D})();function K0(S){let _=no||e.reduced?1:Math.min(1,S*.9),P=$0();Vi+=((P==="rain"?1:0)-Vi)*_,_s+=((P==="fog"?1:0)-_s)*_;let D=Math.max(Vi*.8,_s*.9);if(T.fog.near=Bt(220,_s>Vi?14:70,Math.max(Vi,_s)),T.fog.far=Bt(e.saver?680:1080,_s>Vi?230:560,Math.max(Vi,_s)),ct.color.setScalar(1-.2*Vi),D<.01)return;$n.set("#1a2233").lerp(hf.set(_s>Vi?"#cfd6da":"#9aa7b0"),An),C.hor.value.lerp($n,D),C.top.value.lerp($n.multiplyScalar(_s>Vi?.97:.8),D),C.sunC.value.multiplyScalar(1-D),T.fog.color.copy(C.hor.value),k.material.color.lerp(C.hor.value,_s>Vi?.96*D:.75*D),$.intensity*=1-.85*D,w.intensity*=1-.08*D,w.color.lerp($n.set("#c4ccd4").multiplyScalar(Bt(.6,1,An)),D*.6),U.material.opacity*=1-D,Lt.envMapIntensity*=1-.5*D;let E=.35*D*An;At.color.lerp($n.setRGB(1,1,1),E),Fs.material.opacity=Math.max(Fs.material.opacity,.55*D)}function Q0(){let S=Vi*(1-ii)*(1-Ra(Ue-b.position.z));if(hd.visible=S>.02,!hd.visible)return;let _=Dr.vl.value.set(1.2,-11,$e($i,0,16)),P=Math.min(.1,fd);Dr.of.value.addScaledVector(_,P);let D=Dr.of.value;D.set(D.x%34,D.y%20,D.z%34),Dr.cp.value.copy(b.position),Dr.op.value=.62*S,Dr.sd.value=pn===5?Os:0,Dr.c.value.set("#7f8ca0").lerp($n.set("#e6eef4"),An)}let fd=0;function ff(){let S=s("[data-dn]"),_=new Date,P=String(_.getHours()).padStart(2,"0")+":"+String(_.getMinutes()).padStart(2,"0"),D=bi+P;S.dataset.k!==D&&(S.dataset.k=D,S.innerHTML=(bi==="auto"?xy:bi==="day"?_y:yy)+`<span>${bi==="auto"?"Live "+P:bi==="day"?"Day":"Night"}</span>`,S.title=bi==="auto"?"Light follows the real time of day":bi==="day"?"Always day":"Always night",S.setAttribute("aria-label",bi==="auto"?`Light: live time, ${P}. Switch to day`:bi==="day"?"Light: day. Switch to night":"Light: night. Switch to live time"))}let ud=null,dd=()=>ud||(ud=gi.reduce((S,_)=>_.off<S.off?_:S,gi[0]));function pd(S){if(Ro=3,L=S===8?B+60:A+(nn>300?120:0),F=S===8?A+(nn>300?120:0):B,S===5&&(pn===5||!Os)&&(Os=Os?-Os:I(j(Ue),"sea")>.4&&!(h&&!c)?1:-1),S===6&&(Pr=null),S===pn){Object.assign(cr[S],ar[S]);return}Aa={p:b.position.clone(),t:Bs.clone(),f:b.fov},ji=e.reduced?1:0,pn=S,S>4&&ji<1&&S!==6&&(ji=1),S===4&&io()>.5&&(cr[4].yaw=2.86,cr[4].pit=.06),n.querySelectorAll("[data-c]").forEach(_=>_.setAttribute("aria-pressed",+_.dataset.c===S))}function tm(){let S=n.clientWidth,_=n.clientHeight,P=e.dpr();!S||!_||S===Ta&&_===Ea&&P===$u||(Ta=S,Ea=_,$u=P,o.setPixelRatio(P),o.setSize(S,_,!1),b.aspect=S/_)}function md(S){if(Uc)return;sf=requestAnimationFrame(md);let _=e.fps();if(!_||S-Nc<1e3/_-3)return;let P=Nc?Math.min(.5,(S-Nc)/1e3):0,D=Math.min(.1,P);Nc=S,Ki+=D;let E=i.get();if(!E){i.close();return}t=E,t.key!==Rt&&(Ne(),no=!0);let Pt=t.km*bt;if($i+=(t.kmh/3.6*(bt/1e3)-$i)*Math.min(1,D*4),no||Math.abs(Pt-Ue)>400){if(no)for(let jt of[...se.values()])Qr(jt);Ue=Pt,Rc(Ue,99),s(".r3-l").classList.add("x"),no=!1}else t.halt>=0||t.done?Ue+=(Pt-Ue)*Math.min(1,D*3):(Ue+=$i*D,Ue+=(Pt-Ue)*Math.min(1,D*1.5));Rc(Ue,1),tm();for(let jt of se.values())jt.g.position.set(jt.cx-vo(Ue),0,Ue-jt.s0);Eo+=((t.halt>=0?t.doors:t.done&&ci.in&&ci.ti>2&&ci.ti<60?1:0)-Eo)*Math.min(1,D*6);for(let jt of gi){let te=Mo(Ue,jt.off),he=jt.h||8,_e=cn(te+he,0,0),ve=cn(te-he,0,0);if(jt.g.position.set((_e.x+ve.x)/2,$i>1?Math.sin(Ki*6+jt.off)*.012:0,(_e.z+ve.z)/2),jt.g.rotation.y=Math.atan2(ve.x-_e.x,ve.z-_e.z),jt.sl)jt.sl[0].position.z=-Eo*d.DH*.94,jt.sl[1].position.z=Eo*d.DH*.94;else if(jt.d)jt.d.position.z=Eo*1.24;else if(jt.leaf)for(let De of jt.leaf)De.rotation.y=Eo*1.45*(De.userData.k||1)}Rn(Ue-Ku),Ku=Ue;for(let jt of se.values())for(let te of jt.T)te.rotation.z=te.userData.a+Ki*.2094;if(U0(P),i.metro&&V0(P),c&&(F0(),z0(P),B0(P),G0(),vi()),pn===4&&(Ro+=P,!e.reduced&&!Nr.size&&Ro>(io()>.5?15:3))){let jt=cr[4],te=io(),he=Math.min(1,P*1.2)*te;jt.yaw+=P*.16*gn(3,5,Ro)*(1-te)+(Math.round((jt.yaw-2.86)/6.2832)*6.2832+2.86-jt.yaw)*he,jt.pit+=(.06-jt.pit)*he}{let jt=ee(Ue+nn/2,0),te=pn===3&&jt&&Ue-nn/2>jt[0]+10&&Ue+nn/2<jt[1]-70?1:0;te!==rf&&(rf=te,ji=1)}let Et=X0(pn);if(ji<1&&Aa){ji=Math.min(1,ji+P/1.3);let jt=ji*ji*(3-2*ji);b.position.lerpVectors(Aa.p,Et.p,jt),Bs.lerpVectors(Aa.t,Et.t,jt),b.fov=Bt(Aa.f,Et.f,jt)}else b.position.copy(Et.p),Bs.copy(Et.t),b.fov=Et.f;Fc+=((pn===2?io()*gn(.25,.9,cr[2].d)*Qu:0)-Fc)*(no||e.reduced?1:Math.min(1,P*3)),b.lookAt(Bs),Fc>1?b.setViewOffset(Ta,Ea,0,Fc,Ta,Ea):(b.clearViewOffset(),b.updateProjectionMatrix()),H.position.set(b.position.x,0,b.position.z),U.position.copy(H.position),k.position.copy(H.position);let Wt=j(Ue),W=(Wt[0].sn?1-Wt[2]:0)+(Wt[1].sn?Wt[2]:0);R.visible=W>.4,R.position.copy(b.position).setY(0);let pt=30+I(Wt,"far")*1.5;if(k.scale.y=k.scale.y<5?pt:k.scale.y+(pt-k.scale.y)*Math.min(1,D*.4),R.scale.y=k.scale.y,Z0(P),fd=P,K0(P),J0(P),$.castShadow&&ju!==pn){ju=pn;let jt=$.shadow.camera,te=pn===3?210:75;jt.up.set(0,0,1),jt.left=-te,jt.right=te,jt.bottom=-Math.max(te,210),jt.top=Math.max(te,210),jt.updateProjectionMatrix()}let Mt=Mo(Ue,nn/2),ae=cn(Mt+.1,0,Cc),$t=cn(Mt+60,0,-1);q.position.copy(ae),q.target.position.copy($t),Fs.position.copy(ae),Fs.lookAt(b.position),Fs.visible=pn!==1&&b.position.clone().sub(ae).dot($t.sub(ae))>0,gi[0].g.visible=pn!==1||ji<.85;{let jt=dd();jt!==gi[0]?jt.g.visible=pn!==8||ji<.85:pn===8&&(jt.g.visible=ji<.85)}if(pn===8){let jt=Mo(Ue,-nn/2);q.position.copy(cn(jt-.2,0,3)),q.target.position.copy(cn(jt-60,0,-.5)),q.intensity*=.45}if((Ir!==gi[0]&&Ir!==dd()||pn===5)&&(Ir.g.visible=pn!==5),cs.visible=pn===5,pn===5){cs.position.copy(Ir.g.position),cs.rotation.y=Ir.g.rotation.y,cs.position.x+=Math.sin(cs.rotation.y)*Oc,cs.position.z+=Math.cos(cs.rotation.y)*Oc,cs.children[0].visible=Os>0,cs.children[1].visible=Os<0;let jt=Bt(.42,.86,An)*(1-.3*ii);cf.color.setRGB(jt,jt*Bt(.92,.98,An),jt*Bt(.78,.94,An)),Bc.opacity=.025+.04*An*(1-ii);let te=Vi*(1-ii);for(let he of nd)he.visible=te>.02,he.position.y=-((ed=(ed+.0016*(1+$i*.04))%1)*id);lf.opacity=.5*te}(pn===5||pn===1||pn===8)&&(Fs.visible=!1),Q0(),M(),o.render(T,b),S-Ju>120&&(Ju=S,sd(),i.cam&&i.cam({mode:pn,deep:ii,rain:Vi*(1-ii),fog:_s,away:pn===6&&Pr!=null?Math.max(0,Math.abs(Ue-Pr)-nn/2):0}))}let Nr=new Map,Ia=0,Co=null,em=()=>pn===0||pn===3||pn===4,gd=(S,_)=>{let P=cr[pn];Ro=0,em()?(P.yaw+=S,P.pit=$e(P.pit+_,pn===3?.2:pn===4?-.04:.03,1.5)):pn===5?(P.yaw=$e(P.yaw-S*.5,-1.1,1.1),P.pit=$e(P.pit-_*.4,-.3,.3)):(P.yaw=$e(P.yaw-S*.5,-.9,.9),P.pit=$e(P.pit-_*.4,-.16,.14))},uf=S=>{let _=cr[pn];Ro=0,pn===0?_.d=$e(_.d*S,9,90):pn===4?_.d=$e(_.d*S,6.5,260):pn===6?_.d=$e(_.d*S,.5,2):pn===2?_.d=$e(_.d*S,.24,1.8):pn===3&&(_.d=$e(_.d*S,c?35:70,Math.max(330,nn*1.1)))};r.addEventListener("pointerdown",S=>{try{r.setPointerCapture(S.pointerId)}catch{}Nr.set(S.pointerId,[S.clientX,S.clientY]),Ia=0,Co=Nr.size===1&&S.button===0?[S.clientX,S.clientY,S.timeStamp]:null}),r.addEventListener("pointermove",S=>{let _=Nr.get(S.pointerId);if(!_)return;let P=S.clientX-_[0],D=S.clientY-_[1];if(Nr.set(S.pointerId,[S.clientX,S.clientY]),Nr.size===2){let[E,Pt]=[...Nr.values()],Et=Math.hypot(E[0]-Pt[0],E[1]-Pt[1]);Ia&&uf(Ia/Et),Ia=Et}else gd(P*.006,D*.005)});let xd=S=>{Nr.delete(S.pointerId),Ia=0};r.addEventListener("pointerup",S=>{xd(S),Co&&S.timeStamp-Co[2]<350&&Math.hypot(S.clientX-Co[0],S.clientY-Co[1])<8&&od(!kc),Co=null}),r.addEventListener("pointercancel",xd),r.addEventListener("wheel",S=>{S.preventDefault(),uf(Math.exp(S.deltaY*.001))},{passive:!1}),n.addEventListener("click",S=>{let _=S.target.closest("button");_&&(_.dataset.c!=null?pd(+_.dataset.c):_.hasAttribute("data-tt")?i.timetable():_.hasAttribute("data-i")?(Ca=!Ca,ad(),i.onDetails&&i.onDetails(Ca)):_.hasAttribute("data-x")?i.close():_.hasAttribute("data-wx")?(Lr={auto:"clear",clear:"rain",rain:"fog",fog:"auto"}[Lr],cd()):_.hasAttribute("data-dn")&&(bi={auto:"day",day:"night",night:"auto"}[bi],ff()))});function _d(S){if(document.querySelector("dialog[open]"))return;let _=document.activeElement,P={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[S.key];if(kc&&(S.key==="Escape"||S.key==="Tab"))S.preventDefault(),od(!1);else if(S.key==="Escape")S.preventDefault(),i.close();else if(/^[1-9]$/.test(S.key))pd(R0[+S.key-1][0]);else if(P&&_===r)S.preventDefault(),gd(...P);else if(_===r&&/^[+=-]$/.test(S.key))uf(S.key==="-"?1.1:.9);else if(S.key==="Tab"){let D=[...n.querySelectorAll("button,canvas")],E=D.indexOf(_);S.preventDefault(),D[(E+(S.shiftKey?D.length-1:1)+D.length)%D.length].focus()}S.stopImmediatePropagation()}addEventListener("keydown",_d,!0),r.addEventListener("webglcontextlost",S=>{S.preventDefault(),Uc||i.close("lost")}),ad(),ff(),Ne(),cd(),sd(),s("[data-x]").focus({preventScroll:!0});let nm=setTimeout(()=>{sf=requestAnimationFrame(md)},60);return{el:n,close(){if(!Uc){Uc=!0,clearTimeout(nm),cancelAnimationFrame(sf),removeEventListener("keydown",_d,!0);for(let S of[...se.values()])Qr(S);for(let S of Ei)S.dispose();for(let S of[H,U,k,R])S.geometry.dispose(),S.material.dispose();for(let S of[_t,ct,xt,st,vt,ht,At,J,Y,rt,Ht,z,X])S.dispose();$.shadow.dispose(),O&&O.shadow.dispose(),o.dispose(),o.forceContextLoss(),n.remove()}},info:()=>({calls:o.info.render.calls,tris:o.info.render.triangles,chunks:se.size,geo:o.info.memory.geometries,tex:o.info.memory.textures})}}export{K3 as open};
