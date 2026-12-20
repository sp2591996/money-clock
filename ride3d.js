/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js f0293c5063b4. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */
var Bd=0,Of=1,kd=2;var ro=1,zd=2,ta=3,zr=0,Ai=1,Gi=2,oo=0,ea=1,Gr=2,Bf=3,kf=4,Gd=5;var ao=100,Vd=101,Hd=102,Wd=103,Xd=104,qd=200,Yd=201,Zd=202,Jd=203,zf=204,Gf=205,$d=206,jd=207,Kd=208,Qd=209,tp=210,ep=211,np=212,ip=213,sp=214,ll=0,hl=1,fl=2,zo=3,ul=4,dl=5,pl=6,ml=7,zl=0,rp=1,op=2,Xs=0,Vf=1,Hf=2,Wf=3,Xf=4,qf=5,Yf=6,Zf=7;var Jf=300,co=301,na=302,ia=303,Gl=304,Go=1e3,Bs=1001,gl=1002,yi=1003,ap=1004;var ac=1005;var Bi=1006,Vl=1007;var dr=1008;var Vi=1009,$f=1010,jf=1011,sa=1012,Hl=1013,ws=1014,us=1015,As=1016,Wl=1017,Xl=1018,lo=1020,Kf=35902,Qf=35899,tu=1021,eu=1022,Ts=1023,hr=1026,pr=1027,ql=1028,Yl=1029,Vr=1030,Zl=1031;var Jl=1033,cc=33776,lc=33777,hc=33778,fc=33779,$l=35840,jl=35841,Kl=35842,Ql=35843,th=36196,eh=37492,nh=37496,ih=37488,sh=37489,uc=37490,rh=37491,oh=37808,ah=37809,ch=37810,lh=37811,hh=37812,fh=37813,uh=37814,dh=37815,ph=37816,mh=37817,gh=37818,xh=37819,_h=37820,yh=37821,vh=36492,Mh=36494,bh=36495,Sh=36283,wh=36284,dc=36285,Ah=36286;var Oa=2300,xl=2301,al=2302,Rf=2303,Cf=2400,If=2401,Pf=2402;var cp=3200;var pc=0,lp=1,mr="",wi="srgb",Ba="srgb-linear",ka="linear",In="srgb";var cl=7680;var hp=519,fp=512,up=513,dp=514,nu=515,pp=516,mp=517,iu=518,su=519,gp=35044;var ru="300 es",fs=2e3,Vo=2001;function V0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function H0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xp(){let i=za("canvas");return i.style.display="block",i}var ad={},Ho=null;function ou(...i){let t="THREE."+i.shift();Ho?Ho("log",t,...i):console.log(t,...i)}function _p(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=_p(i);let t="THREE."+i.shift();if(Ho)Ho("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function en(...i){i=_p(i);let t="THREE."+i.shift();if(Ho)Ho("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fa(...i){let t=i.join(" ");t in ad||(ad[t]=!0,$e(...i))}function yp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vp={[ll]:ll,[fl]:pl,[ul]:ul,[zo]:dl,[hl]:hl,[pl]:fl,[ml]:ml,[dl]:zo},ks=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rf=Math.PI/180,Ga=180/Math.PI;function mc(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ei[i&255]+Ei[i>>8&255]+Ei[i>>16&255]+Ei[i>>24&255]+"-"+Ei[t&255]+Ei[t>>8&255]+"-"+Ei[t>>16&15|64]+Ei[t>>24&255]+"-"+Ei[e&63|128]+Ei[e>>8&255]+"-"+Ei[e>>16&255]+Ei[e>>24&255]+Ei[n&255]+Ei[n>>8&255]+Ei[n>>16&255]+Ei[n>>24&255]).toLowerCase()}function wn(i,t,e){return Math.max(t,Math.min(e,i))}function W0(i,t){return(i%t+t)%t}function of(i,t,e){return(1-e)*i+e*t}function Mp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function au(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function X0(i,t){if(t.constructor===Float32Array)return i;let e=au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function q0(i,t){if(t.constructor===Float32Array)return i;let e=au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var uu=class uu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=wn(this.x,t.x,e.x),this.y=wn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=wn(this.x,t,e),this.y=wn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(wn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uu.prototype.isVector2=!0;var Mn=uu,zs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],f=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(p!==x||l!==f||c!==u||h!==m){let d=l*f+c*u+h*m+p*x;d<0&&(f=-f,u=-u,m=-m,x=-x,d=-d);let g=1-a;if(d<.9995){let b=Math.acos(d),O=Math.sin(b);g=Math.sin(g*b)/O,a=Math.sin(a*b)/O,l=l*g+f*a,c=c*g+u*a,h=h*g+m*a,p=p*g+x*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+m*a,p=p*g+x*a;let b=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=b,c*=b,h*=b,p*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*p+l*u-c*f,t[e+1]=l*m+h*f+c*p-a*u,t[e+2]=c*m+h*u+a*f-l*p,t[e+3]=h*m-a*p-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(r/2),f=l(n/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*p+c*u*m,this._y=c*u*p-f*h*m,this._z=c*h*m+f*u*p,this._w=c*h*p-f*u*m;break;case"YXZ":this._x=f*h*p+c*u*m,this._y=c*u*p-f*h*m,this._z=c*h*m-f*u*p,this._w=c*h*p+f*u*m;break;case"ZXY":this._x=f*h*p-c*u*m,this._y=c*u*p+f*h*m,this._z=c*h*m+f*u*p,this._w=c*h*p-f*u*m;break;case"ZYX":this._x=f*h*p-c*u*m,this._y=c*u*p+f*h*m,this._z=c*h*m-f*u*p,this._w=c*h*p+f*u*m;break;case"YZX":this._x=f*h*p+c*u*m,this._y=c*u*p+f*h*m,this._z=c*h*m-f*u*p,this._w=c*h*p-f*u*m;break;case"XZY":this._x=f*h*p-c*u*m,this._y=c*u*p-f*h*m,this._z=c*h*m+f*u*p,this._w=c*h*p+f*u*m;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],f=n+a+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>p){let u=2*Math.sqrt(1+n-a-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>p){let u=2*Math.sqrt(1+a-n-p);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(wn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},du=class du{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*c+o*p-a*h,this.y=n+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=wn(this.x,t.x,e.x),this.y=wn(this.y,t.y,e.y),this.z=wn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=wn(this.x,t,e),this.y=wn(this.y,t,e),this.z=wn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return af.copy(this).projectOnVector(t),this.sub(af)}reflect(t){return this.sub(af.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(wn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};du.prototype.isVector3=!0;var Bt=du,af=new Bt,cd=new zs,pu=class pu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],f=n[2],u=n[5],m=n[8],x=s[0],d=s[3],g=s[6],b=s[1],O=s[4],R=s[7],z=s[2],L=s[5],M=s[8];return r[0]=o*x+a*b+l*z,r[3]=o*d+a*O+l*L,r[6]=o*g+a*R+l*M,r[1]=c*x+h*b+p*z,r[4]=c*d+h*O+p*L,r[7]=c*g+h*R+p*M,r[2]=f*x+u*b+m*z,r[5]=f*d+u*O+m*L,r[8]=f*g+u*R+m*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,f=a*l-h*r,u=c*r-o*l,m=e*p+n*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=p*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Fa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cf.makeScale(t,e)),this}rotate(t){return Fa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cf.makeRotation(-t)),this}translate(t,e){return Fa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};pu.prototype.isMatrix3=!0;var nn=pu,cf=new nn,ld=new nn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new nn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y0(){let i={enabled:!0,workingColorSpace:Ba,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===In&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===In&&(s.r=ko(s.r),s.g=ko(s.g),s.b=ko(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mr?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ba]:{primaries:t,whitePoint:n,transfer:ka,toXYZ:ld,fromXYZ:hd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:t,whitePoint:n,transfer:In,toXYZ:ld,fromXYZ:hd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}}),i}var vn=Y0();function lr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ko(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ao,_l=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ao===void 0&&(Ao=za("canvas")),Ao.width=t.width,Ao.height=t.height;let s=Ao.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ao}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=za("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=lr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(lr(e[n]/255)*255):e[n]=lr(e[n]);return{data:e,width:t.width,height:t.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Z0=0,Wo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=mc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lf(s[o].image)):r.push(lf(s[o]))}else r=lf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var J0=0,hf=new Bt,ki=class i extends ks{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bs,s=Bs,r=Bi,o=dr,a=Ts,l=Vi,c=i.DEFAULT_ANISOTROPY,h=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=mc(),this.name="",this.source=new Wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mn(0,0),this.repeat=new Mn(1,1),this.center=new Mn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hf).x}get height(){return this.source.getSize(hf).y}get depth(){return this.source.getSize(hf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Go:t.x=t.x-Math.floor(t.x);break;case Bs:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Go:t.y=t.y-Math.floor(t.y);break;case Bs:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ki.DEFAULT_IMAGE=null;ki.DEFAULT_MAPPING=Jf;ki.DEFAULT_ANISOTROPY=1;var mu=class mu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],f=l[1],u=l[5],m=l[9],x=l[2],d=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-x)<.01&&Math.abs(m-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+x)<.1&&Math.abs(m+d)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(c+1)/2,R=(u+1)/2,z=(g+1)/2,L=(h+f)/4,M=(p+x)/4,E=(m+d)/4;return O>R&&O>z?O<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(O),s=L/n,r=M/n):R>z?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=L/s,r=E/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=M/r,s=E/r),this.set(n,s,r,e),this}let b=Math.sqrt((d-m)*(d-m)+(p-x)*(p-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(d-m)/b,this.y=(p-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=wn(this.x,t.x,e.x),this.y=wn(this.y,t.y,e.y),this.z=wn(this.z,t.z,e.z),this.w=wn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=wn(this.x,t,e),this.y=wn(this.y,t,e),this.z=wn(this.z,t,e),this.w=wn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mu.prototype.isVector4=!0;var Wn=mu,yl=class extends ks{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Wn(0,0,t,e),this.scissorTest=!1,this.viewport=new Wn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ki({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ts=class extends yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Va=class extends ki{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yi,this.minFilter=yi,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends ki{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yi,this.minFilter=yi,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var kl=class kl{constructor(t,e,n,s,r,o,a,l,c,h,p,f,u,m,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,p,f,u,m,x,d)}set(t,e,n,s,r,o,a,l,c,h,p,f,u,m,x,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=f,g[3]=u,g[7]=m,g[11]=x,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/To.setFromMatrixColumn(t,0).length(),r=1/To.setFromMatrixColumn(t,1).length(),o=1/To.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*p,m=a*h,x=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=u+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*p,m=c*h,x=c*p;e[0]=f+x*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*p,m=c*h,x=c*p;e[0]=f-x*a,e[4]=-o*p,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*p,m=a*h,x=a*p;e[0]=l*h,e[4]=m*c-u,e[8]=f*c+x,e[1]=l*p,e[5]=x*c+f,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*p,e[8]=m*p+u,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*p+m,e[10]=f-x*p}else if(t.order==="XZY"){let f=o*l,u=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=f*p+x,e[5]=o*h,e[9]=u*p-m,e[2]=m*p-u,e[6]=a*h,e[10]=x*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($0,t,j0)}lookAt(t,e,n){let s=this.elements;return Ki.subVectors(t,e),Ki.lengthSq()===0&&(Ki.z=1),Ki.normalize(),Ir.crossVectors(n,Ki),Ir.lengthSq()===0&&(Math.abs(n.z)===1?Ki.x+=1e-4:Ki.z+=1e-4,Ki.normalize(),Ir.crossVectors(n,Ki)),Ir.normalize(),Fc.crossVectors(Ki,Ir),s[0]=Ir.x,s[4]=Fc.x,s[8]=Ki.x,s[1]=Ir.y,s[5]=Fc.y,s[9]=Ki.y,s[2]=Ir.z,s[6]=Fc.z,s[10]=Ki.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],f=n[9],u=n[13],m=n[2],x=n[6],d=n[10],g=n[14],b=n[3],O=n[7],R=n[11],z=n[15],L=s[0],M=s[4],E=s[8],et=s[12],$=s[1],W=s[5],G=s[9],X=s[13],y=s[2],C=s[6],J=s[10],D=s[14],B=s[3],w=s[7],U=s[11],k=s[15];return r[0]=o*L+a*$+l*y+c*B,r[4]=o*M+a*W+l*C+c*w,r[8]=o*E+a*G+l*J+c*U,r[12]=o*et+a*X+l*D+c*k,r[1]=h*L+p*$+f*y+u*B,r[5]=h*M+p*W+f*C+u*w,r[9]=h*E+p*G+f*J+u*U,r[13]=h*et+p*X+f*D+u*k,r[2]=m*L+x*$+d*y+g*B,r[6]=m*M+x*W+d*C+g*w,r[10]=m*E+x*G+d*J+g*U,r[14]=m*et+x*X+d*D+g*k,r[3]=b*L+O*$+R*y+z*B,r[7]=b*M+O*W+R*C+z*w,r[11]=b*E+O*G+R*J+z*U,r[15]=b*et+O*X+R*D+z*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],u=t[14],m=t[3],x=t[7],d=t[11],g=t[15],b=l*u-c*f,O=a*u-c*p,R=a*f-l*p,z=o*u-c*h,L=o*f-l*h,M=o*p-a*h;return e*(x*b-d*O+g*R)-n*(m*b-d*z+g*L)+s*(m*O-x*z+g*M)-r*(m*R-x*L+d*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],u=t[11],m=t[12],x=t[13],d=t[14],g=t[15],b=e*a-n*o,O=e*l-s*o,R=e*c-r*o,z=n*l-s*a,L=n*c-r*a,M=s*c-r*l,E=h*x-p*m,et=h*d-f*m,$=h*g-u*m,W=p*d-f*x,G=p*g-u*x,X=f*g-u*d,y=b*X-O*G+R*W+z*$-L*et+M*E;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/y;return t[0]=(a*X-l*G+c*W)*C,t[1]=(s*G-n*X-r*W)*C,t[2]=(x*M-d*L+g*z)*C,t[3]=(f*L-p*M-u*z)*C,t[4]=(l*$-o*X-c*et)*C,t[5]=(e*X-s*$+r*et)*C,t[6]=(d*R-m*M-g*O)*C,t[7]=(h*M-f*R+u*O)*C,t[8]=(o*G-a*$+c*E)*C,t[9]=(n*$-e*G-r*E)*C,t[10]=(m*L-x*R+g*b)*C,t[11]=(p*R-h*L-u*b)*C,t[12]=(a*et-o*W-l*E)*C,t[13]=(e*W-n*et+s*E)*C,t[14]=(x*O-m*z-d*b)*C,t[15]=(h*z-p*O+f*b)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,f=r*c,u=r*h,m=r*p,x=o*h,d=o*p,g=a*p,b=l*c,O=l*h,R=l*p,z=n.x,L=n.y,M=n.z;return s[0]=(1-(x+g))*z,s[1]=(u+R)*z,s[2]=(m-O)*z,s[3]=0,s[4]=(u-R)*L,s[5]=(1-(f+g))*L,s[6]=(d+b)*L,s[7]=0,s[8]=(m+O)*M,s[9]=(d-b)*M,s[10]=(1-(f+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=To.set(s[0],s[1],s[2]).length(),a=To.set(s[4],s[5],s[6]).length(),l=To.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_s.copy(this);let c=1/o,h=1/a,p=1/l;return _s.elements[0]*=c,_s.elements[1]*=c,_s.elements[2]*=c,_s.elements[4]*=h,_s.elements[5]*=h,_s.elements[6]*=h,_s.elements[8]*=p,_s.elements[9]*=p,_s.elements[10]*=p,e.setFromRotationMatrix(_s),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=fs,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===fs)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Vo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=fs,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===fs)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Vo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};kl.prototype.isMatrix4=!0;var An=kl,To=new Bt,_s=new An,$0=new Bt(0,0,0),j0=new Bt(1,1,1),Ir=new Bt,Fc=new Bt,Ki=new Bt,fd=new An,ud=new zs,Gs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(wn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(wn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ud.setFromEuler(this),this.setFromQuaternion(ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gs.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},K0=0,dd=new Bt,Eo=new zs,sr=new An,Oc=new Bt,Ca=new Bt,Q0=new Bt,tm=new zs,pd=new Bt(1,0,0),md=new Bt(0,1,0),gd=new Bt(0,0,1),xd={type:"added"},em={type:"removed"},Ro={type:"childadded",child:null},ff={type:"childremoved",child:null},oi=class i extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=mc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Bt,e=new Gs,n=new zs,s=new Bt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new An},normalMatrix:{value:new nn}}),this.matrix=new An,this.matrixWorld=new An,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Eo.setFromAxisAngle(t,e),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(t,e){return Eo.setFromAxisAngle(t,e),this.quaternion.premultiply(Eo),this}rotateX(t){return this.rotateOnAxis(pd,t)}rotateY(t){return this.rotateOnAxis(md,t)}rotateZ(t){return this.rotateOnAxis(gd,t)}translateOnAxis(t,e){return dd.copy(t).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pd,t)}translateY(t){return this.translateOnAxis(md,t)}translateZ(t){return this.translateOnAxis(gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oc.copy(t):Oc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(Ca,Oc,this.up):sr.lookAt(Oc,Ca,this.up),this.quaternion.setFromRotationMatrix(sr),s&&(sr.extractRotation(s.matrixWorld),Eo.setFromRotationMatrix(sr),this.quaternion.premultiply(Eo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(en("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xd),Ro.child=t,this.dispatchEvent(Ro),Ro.child=null):en("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(em),ff.child=t,this.dispatchEvent(ff),ff.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sr.multiply(t.parent.matrixWorld)),t.applyMatrix4(sr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xd),Ro.child=t,this.dispatchEvent(Ro),Ro.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,t,Q0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};oi.DEFAULT_UP=new Bt(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},Xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Bt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Bt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Bt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Bt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),g=this._getHandJoint(c,x);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},Bc={h:0,s:0,l:0};function uf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ye=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,vn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=vn.workingColorSpace){return this.r=t,this.g=e,this.b=n,vn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=vn.workingColorSpace){if(t=W0(t,1),e=wn(e,0,1),n=wn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=uf(o,r,t+1/3),this.g=uf(o,r,t),this.b=uf(o,r,t-1/3)}return vn.colorSpaceToWorking(this,s),this}setStyle(t,e=wi){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wi){let n=bp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}copyLinearToSRGB(t){return this.r=ko(t.r),this.g=ko(t.g),this.b=ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wi){return vn.workingToColorSpace(Ri.copy(this),t),Math.round(wn(Ri.r*255,0,255))*65536+Math.round(wn(Ri.g*255,0,255))*256+Math.round(wn(Ri.b*255,0,255))}getHexString(t=wi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=vn.workingColorSpace){vn.workingToColorSpace(Ri.copy(this),e);let n=Ri.r,s=Ri.g,r=Ri.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=vn.workingColorSpace){return vn.workingToColorSpace(Ri.copy(this),e),t.r=Ri.r,t.g=Ri.g,t.b=Ri.b,t}getStyle(t=wi){vn.workingToColorSpace(Ri.copy(this),t);let e=Ri.r,n=Ri.g,s=Ri.b;return t!==wi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pr),this.setHSL(Pr.h+t,Pr.s+e,Pr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pr),t.getHSL(Bc);let n=of(Pr.h,Bc.h,e),s=of(Pr.s,Bc.s,e),r=of(Pr.l,Bc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ri=new Ye;Ye.NAMES=bp;var Wa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xa=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gs,this.environmentIntensity=1,this.environmentRotation=new Gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ys=new Bt,rr=new Bt,df=new Bt,or=new Bt,Co=new Bt,Io=new Bt,_d=new Bt,pf=new Bt,mf=new Bt,gf=new Bt,xf=new Wn,_f=new Wn,yf=new Wn,Ur=class i{constructor(t=new Bt,e=new Bt,n=new Bt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ys.subVectors(t,e),s.cross(ys);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ys.subVectors(s,e),rr.subVectors(n,e),df.subVectors(t,e);let o=ys.dot(ys),a=ys.dot(rr),l=ys.dot(df),c=rr.dot(rr),h=rr.dot(df),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,u=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,or.x),l.addScaledVector(o,or.y),l.addScaledVector(a,or.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return xf.setScalar(0),_f.setScalar(0),yf.setScalar(0),xf.fromBufferAttribute(t,e),_f.fromBufferAttribute(t,n),yf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xf,r.x),o.addScaledVector(_f,r.y),o.addScaledVector(yf,r.z),o}static isFrontFacing(t,e,n,s){return ys.subVectors(n,e),rr.subVectors(t,e),ys.cross(rr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ys.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),ys.cross(rr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Co.subVectors(s,n),Io.subVectors(r,n),pf.subVectors(t,n);let l=Co.dot(pf),c=Io.dot(pf);if(l<=0&&c<=0)return e.copy(n);mf.subVectors(t,s);let h=Co.dot(mf),p=Io.dot(mf);if(h>=0&&p<=h)return e.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Co,o);gf.subVectors(t,r);let u=Co.dot(gf),m=Io.dot(gf);if(m>=0&&u<=m)return e.copy(r);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Io,a);let d=h*m-u*p;if(d<=0&&p-h>=0&&u-m>=0)return _d.subVectors(r,s),a=(p-h)/(p-h+(u-m)),e.copy(s).addScaledVector(_d,a);let g=1/(d+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(Co,o).addScaledVector(Io,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vs=class{constructor(t=new Bt(1/0,1/0,1/0),e=new Bt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vs):vs.fromBufferAttribute(r,o),vs.applyMatrix4(t.matrixWorld),this.expandByPoint(vs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kc.copy(n.boundingBox)),kc.applyMatrix4(t.matrixWorld),this.union(kc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vs),vs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ia),zc.subVectors(this.max,Ia),Po.subVectors(t.a,Ia),Lo.subVectors(t.b,Ia),Do.subVectors(t.c,Ia),Lr.subVectors(Lo,Po),Dr.subVectors(Do,Lo),to.subVectors(Po,Do);let e=[0,-Lr.z,Lr.y,0,-Dr.z,Dr.y,0,-to.z,to.y,Lr.z,0,-Lr.x,Dr.z,0,-Dr.x,to.z,0,-to.x,-Lr.y,Lr.x,0,-Dr.y,Dr.x,0,-to.y,to.x,0];return!vf(e,Po,Lo,Do,zc)||(e=[1,0,0,0,1,0,0,0,1],!vf(e,Po,Lo,Do,zc))?!1:(Gc.crossVectors(Lr,Dr),e=[Gc.x,Gc.y,Gc.z],vf(e,Po,Lo,Do,zc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ar),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ar=[new Bt,new Bt,new Bt,new Bt,new Bt,new Bt,new Bt,new Bt],vs=new Bt,kc=new Vs,Po=new Bt,Lo=new Bt,Do=new Bt,Lr=new Bt,Dr=new Bt,to=new Bt,Ia=new Bt,zc=new Bt,Gc=new Bt,eo=new Bt;function vf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){eo.fromArray(i,r);let a=s.x*Math.abs(eo.x)+s.y*Math.abs(eo.y)+s.z*Math.abs(eo.z),l=t.dot(eo),c=e.dot(eo),h=n.dot(eo);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var si=new Bt,Vc=new Mn,im=0,bs=class extends ks{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gp,this.updateRanges=[],this.gpuType=us,this.version=0,this._normalizationScale=t!==void 0?au(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vc.fromBufferAttribute(this,e),Vc.applyMatrix3(t),this.setXY(e,Vc.x,Vc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)si.fromBufferAttribute(this,e),si.applyMatrix3(t),this.setXYZ(e,si.x,si.y,si.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)si.fromBufferAttribute(this,e),si.applyMatrix4(t),this.setXYZ(e,si.x,si.y,si.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)si.fromBufferAttribute(this,e),si.applyNormalMatrix(t),this.setXYZ(e,si.x,si.y,si.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)si.fromBufferAttribute(this,e),si.transformDirection(t),this.setXYZ(e,si.x,si.y,si.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):X0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):q0(t,this.array)}};var qa=class extends bs{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ya=class extends bs{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var cn=class extends bs{constructor(t,e,n){super(new Float32Array(t),e,n)}},sm=new Vs,Pa=new Bt,Mf=new Bt,Hs=class{constructor(t=new Bt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pa.subVectors(t,this.center);let e=Pa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pa.copy(t.center).add(Mf)),this.expandByPoint(Pa.copy(t.center).sub(Mf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rm=0,hs=new An,bf=new oi,No=new Bt,Qi=new Vs,La=new Vs,_i=new Bt,Xn=class i extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=mc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(V0(t)?Ya:qa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hs.makeRotationFromQuaternion(t),this.applyMatrix4(hs),this}rotateX(t){return hs.makeRotationX(t),this.applyMatrix4(hs),this}rotateY(t){return hs.makeRotationY(t),this.applyMatrix4(hs),this}rotateZ(t){return hs.makeRotationZ(t),this.applyMatrix4(hs),this}translate(t,e,n){return hs.makeTranslation(t,e,n),this.applyMatrix4(hs),this}scale(t,e,n){return hs.makeScale(t,e,n),this.applyMatrix4(hs),this}lookAt(t){return bf.lookAt(t),bf.updateMatrix(),this.applyMatrix4(bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new cn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){en("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Bt(-1/0,-1/0,-1/0),new Bt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qi.setFromBufferAttribute(r),this.morphTargetsRelative?(_i.addVectors(this.boundingBox.min,Qi.min),this.boundingBox.expandByPoint(_i),_i.addVectors(this.boundingBox.max,Qi.max),this.boundingBox.expandByPoint(_i)):(this.boundingBox.expandByPoint(Qi.min),this.boundingBox.expandByPoint(Qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&en('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){en("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Bt,1/0);return}if(t){let n=this.boundingSphere.center;if(Qi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];La.setFromBufferAttribute(a),this.morphTargetsRelative?(_i.addVectors(Qi.min,La.min),Qi.expandByPoint(_i),_i.addVectors(Qi.max,La.max),Qi.expandByPoint(_i)):(Qi.expandByPoint(La.min),Qi.expandByPoint(La.max))}Qi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)_i.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_i));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_i.fromBufferAttribute(a,c),l&&(No.fromBufferAttribute(t,c),_i.add(No)),s=Math.max(s,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&en('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){en("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bs(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let et=0;et<n.count;et++)a[et]=new Bt,l[et]=new Bt;let h=new Bt,p=new Bt,f=new Bt,u=new Mn,m=new Mn,x=new Mn,d=new Bt,g=new Bt;function b(et,$,W){c[et]=c[$]=c[W]=1,h.fromBufferAttribute(n,et),p.fromBufferAttribute(n,$),f.fromBufferAttribute(n,W),u.fromBufferAttribute(r,et),m.fromBufferAttribute(r,$),x.fromBufferAttribute(r,W),p.sub(h),f.sub(h),m.sub(u),x.sub(u);let G=1/(m.x*x.y-x.x*m.y);isFinite(G)&&(d.copy(p).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(G),g.copy(f).multiplyScalar(m.x).addScaledVector(p,-x.x).multiplyScalar(G),a[et].add(d),a[$].add(d),a[W].add(d),l[et].add(g),l[$].add(g),l[W].add(g))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let et=0,$=O.length;et<$;++et){let W=O[et],G=W.start,X=W.count;for(let y=G,C=G+X;y<C;y+=3)b(t.getX(y+0),t.getX(y+1),t.getX(y+2))}let R=new Bt,z=new Bt,L=new Bt,M=new Bt;function E(et){L.fromBufferAttribute(s,et),M.copy(L);let $=a[et];R.copy($),R.sub(L.multiplyScalar(L.dot($))).normalize(),z.crossVectors(M,$);let G=z.dot(l[et])<0?-1:1;o.setXYZW(et,R.x,R.y,R.z,G)}for(let et=0,$=n.count;et<$;++et)c[et]&&E(et);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new bs(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new Bt,r=new Bt,o=new Bt,a=new Bt,l=new Bt,c=new Bt,h=new Bt,p=new Bt;if(t)for(let f=0,u=t.count;f<u;f+=3){let m=t.getX(f+0),x=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,d),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_i.fromBufferAttribute(t,e),_i.normalize(),t.setXYZ(e,_i.x,_i.y,_i.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,f=new c.constructor(l.length*h),u=0,m=0;for(let x=0,d=l.length;x<d;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)f[m++]=c[u++]}return new bs(f,h,p)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let u=c[p];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sf=new Bt,om=new Bt,am=new nn,Ms=class{constructor(t=new Bt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sf.subVectors(n,e).cross(om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||am.getNormalMatrix(t),s=this.coplanarPoint(Sf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cm=0,Ss=class extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=mc(),this.name="",this.type="Material",this.blending=ea,this.side=zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zf,this.blendDst=Gf,this.blendEquation=ao,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ms().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Mn().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mn().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var cr=new Bt,wf=new Bt,Hc=new Bt,Wc=new Bt,qo=class{constructor(t=new Bt,e=new Bt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cr.copy(this.origin).addScaledVector(this.direction,e),cr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wf.copy(t).add(e).multiplyScalar(.5),Hc.copy(e).sub(t).normalize(),Wc.copy(this.origin).sub(wf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Hc),a=Wc.dot(this.direction),l=-Wc.dot(Hc),c=Wc.lengthSq(),h=Math.abs(1-o*o),p,f,u,m;if(h>0)if(p=o*l-a,f=o*a-l,m=r*h,p>=0)if(f>=-m)if(f<=m){let x=1/h;p*=x,f*=x,u=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f<=-m?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c):f<=m?(p=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(wf).addScaledVector(Hc,f),u}intersectSphere(t,e){if(t.radius<0)return null;cr.subVectors(t.center,this.origin);let n=cr.dot(this.direction),s=cr.dot(cr)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,cr)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,f=t.y-o.y,u=t.z-o.z,m=e.x-o.x,x=e.y-o.y,d=e.z-o.z,g=n.x-o.x,b=n.y-o.y,O=n.z-o.z,R=Math.abs(l),z=Math.abs(c),L=Math.abs(h),M,E,et,$,W,G,X,y,C,J,D,B;if(R>=z&&R>=L?(et=l,G=p,C=m,B=g,l>=0?(M=c,E=h,$=f,W=u,X=x,y=d,J=b,D=O):(M=h,E=c,$=u,W=f,X=d,y=x,J=O,D=b)):z>=L?(et=c,G=f,C=x,B=b,c>=0?(M=h,E=l,$=u,W=p,X=d,y=m,J=O,D=g):(M=l,E=h,$=p,W=u,X=m,y=d,J=g,D=O)):(et=h,G=u,C=d,B=O,h>=0?(M=l,E=c,$=p,W=f,X=m,y=x,J=g,D=b):(M=c,E=l,$=f,W=p,X=x,y=m,J=b,D=g)),et===0)return null;let w=M/et,U=E/et,k=1/et,nt=$-w*G,wt=W-U*G,it=X-w*C,Ct=y-U*C,Et=J-w*B,Ut=D-U*B,Xt=Et*Ct-Ut*it,at=nt*Ut-wt*Et,zt=it*wt-Ct*nt;if(s){if(Xt<0||at<0||zt<0)return null}else if((Xt<0||at<0||zt<0)&&(Xt>0||at>0||zt>0))return null;let q=Xt+at+zt;if(q===0)return null;let H=k*(Xt*G+at*C+zt*B);return(q>0?H<0:H>0)?null:this.at(H/q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends Ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gs,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yd=new An,no=new qo,Xc=new Hs,vd=new Bt,qc=new Bt,Yc=new Bt,Zc=new Bt,Af=new Bt,Jc=new Bt,Md=new Bt,$c=new Bt,gn=class extends oi{constructor(t=new Xn,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Jc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],p=r[l];h!==0&&(Af.fromBufferAttribute(p,t),o?Jc.addScaledVector(Af,h):Jc.addScaledVector(Af.sub(e),h))}e.add(Jc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xc.copy(n.boundingSphere),Xc.applyMatrix4(r),no.copy(t.ray).recast(t.near),!(Xc.containsPoint(no.origin)===!1&&(no.intersectSphere(Xc,vd)===null||no.origin.distanceToSquared(vd)>(t.far-t.near)**2))&&(yd.copy(r).invert(),no.copy(t.ray).applyMatrix4(yd),!(n.boundingBox!==null&&no.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,no)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let d=f[m],g=o[d.materialIndex],b=Math.max(d.start,u.start),O=Math.min(a.count,Math.min(d.start+d.count,u.start+u.count));for(let R=b,z=O;R<z;R+=3){let L=a.getX(R),M=a.getX(R+1),E=a.getX(R+2);s=jc(this,g,t,n,c,h,p,L,M,E),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let d=m,g=x;d<g;d+=3){let b=a.getX(d),O=a.getX(d+1),R=a.getX(d+2);s=jc(this,o,t,n,c,h,p,b,O,R),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let d=f[m],g=o[d.materialIndex],b=Math.max(d.start,u.start),O=Math.min(l.count,Math.min(d.start+d.count,u.start+u.count));for(let R=b,z=O;R<z;R+=3){let L=R,M=R+1,E=R+2;s=jc(this,g,t,n,c,h,p,L,M,E),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let d=m,g=x;d<g;d+=3){let b=d,O=d+1,R=d+2;s=jc(this,o,t,n,c,h,p,b,O,R),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function lm(i,t,e,n,s,r,o,a){let l;if(t.side===Ai?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===zr,a),l===null)return null;$c.copy(a),$c.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($c);return c<e.near||c>e.far?null:{distance:c,point:$c.clone(),object:i}}function jc(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,qc),i.getVertexPosition(l,Yc),i.getVertexPosition(c,Zc);let h=lm(i,t,e,n,qc,Yc,Zc,Md);if(h){let p=new Bt;Ur.getBarycoord(Md,qc,Yc,Zc,p),s&&(h.uv=Ur.getInterpolatedAttribute(s,a,l,c,p,new Mn)),r&&(h.uv1=Ur.getInterpolatedAttribute(r,a,l,c,p,new Mn)),o&&(h.normal=Ur.getInterpolatedAttribute(o,a,l,c,p,new Bt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Bt,materialIndex:0};Ur.getNormal(qc,Yc,Zc,f.normal),h.face=f,h.barycoord=p}return h}var Za=class extends ki{constructor(t=null,e=1,n=1,s,r,o,a,l,c=yi,h=yi,p,f){super(null,o,a,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ja=class extends bs{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Uo=new An,bd=new An,Kc=[],Sd=new Vs,hm=new An,Da=new gn,Na=new Hs,Ws=class extends gn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ja(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Uo),Sd.copy(t.boundingBox).applyMatrix4(Uo),this.boundingBox.union(Sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Uo),Na.copy(t.boundingSphere).applyMatrix4(Uo),this.boundingSphere.union(Na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),t.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Uo),bd.multiplyMatrices(n,Uo),Da.matrixWorld=bd,Da.raycast(t,Kc);for(let o=0,a=Kc.length;o<a;o++){let l=Kc[o];l.instanceId=r,l.object=this,e.push(l)}Kc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ja(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Za(new Float32Array(s*this.count),s,this.count,ql,us));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},io=new Hs,fm=new Mn(.5,.5),Qc=new Bt,Fr=class{constructor(t=new Ms,e=new Ms,n=new Ms,s=new Ms,r=new Ms,o=new Ms){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fs,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],u=r[7],m=r[8],x=r[9],d=r[10],g=r[11],b=r[12],O=r[13],R=r[14],z=r[15];if(s[0].setComponents(c-o,u-h,g-m,z-b).normalize(),s[1].setComponents(c+o,u+h,g+m,z+b).normalize(),s[2].setComponents(c+a,u+p,g+x,z+O).normalize(),s[3].setComponents(c-a,u-p,g-x,z-O).normalize(),n)s[4].setComponents(l,f,d,R).normalize(),s[5].setComponents(c-l,u-f,g-d,z-R).normalize();else if(s[4].setComponents(c-l,u-f,g-d,z-R).normalize(),e===fs)s[5].setComponents(c+l,u+f,g+d,z+R).normalize();else if(e===Vo)s[5].setComponents(l,f,d,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),io.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),io.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(io)}intersectsSprite(t){io.center.set(0,0,0);let e=fm.distanceTo(t.center);return io.radius=.7071067811865476+e,io.applyMatrix4(t.matrixWorld),this.intersectsSphere(io)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qc.x=s.normal.x>0?t.max.x:t.min.x,Qc.y=s.normal.y>0?t.max.y:t.min.y,Qc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wd=new An,Ml=class i{constructor(){this.coordinateSystem=fs,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fr),n[s].setFromProjectionMatrix(wd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Yo=class extends Ss{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},bl=new Bt,Sl=new Bt,Ad=new An,Ua=new qo,tl=new Hs,Tf=new Bt,Td=new Bt,wl=class extends oi{constructor(t=new Xn,e=new Yo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)bl.fromBufferAttribute(e,s-1),Sl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=bl.distanceTo(Sl);t.setAttribute("lineDistance",new cn(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,t.ray.intersectsSphere(tl)===!1)return;Ad.copy(s).invert(),Ua.copy(t.ray).applyMatrix4(Ad);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=u,d=m-1;x<d;x+=c){let g=h.getX(x),b=h.getX(x+1),O=el(this,t,Ua,l,g,b,x);O&&e.push(O)}if(this.isLineLoop){let x=h.getX(m-1),d=h.getX(u),g=el(this,t,Ua,l,x,d,m-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=u,d=m-1;x<d;x+=c){let g=el(this,t,Ua,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=el(this,t,Ua,l,m-1,u,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function el(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(bl.fromBufferAttribute(a,s),Sl.fromBufferAttribute(a,r),e.distanceSqToSegment(bl,Sl,Tf,Td)>n)return;Tf.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Tf);if(!(c<t.near||c>t.far))return{distance:c,point:Td.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ed=new Bt,Rd=new Bt,Zo=class extends wl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ed.fromBufferAttribute(e,s),Rd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ed.distanceTo(Rd);t.setAttribute("lineDistance",new cn(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var so=class extends Ss{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cd=new An,Lf=new qo,nl=new Hs,il=new Bt,Jo=class extends oi{constructor(t=new Xn,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,t.ray.intersectsSphere(nl)===!1)return;Cd.copy(s).invert(),Lf.copy(t.ray).applyMatrix4(Cd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=f,x=u;m<x;m++){let d=c.getX(m);il.fromBufferAttribute(p,d),Id(il,d,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let m=f,x=u;m<x;m++)il.fromBufferAttribute(p,m),Id(il,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Id(i,t,e,n,s,r,o){let a=Lf.distanceSqToPoint(i);if(a<e){let l=new Bt;Lf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $a=class extends ki{constructor(t=[],e=co,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$o=class extends ki{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fr=class extends ki{constructor(t,e,n=ws,s,r,o,a=yi,l=yi,c,h=hr,p=1){if(h!==hr&&h!==pr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ja=class extends fr{constructor(t,e=ws,n=co,s,r,o=yi,a=yi,l,c=hr){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ka=class extends ki{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jo=class i extends Xn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],f=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(h,3)),this.setAttribute("uv",new cn(p,2));function m(x,d,g,b,O,R,z,L,M,E,et){let $=R/M,W=z/E,G=R/2,X=z/2,y=L/2,C=M+1,J=E+1,D=0,B=0,w=new Bt;for(let U=0;U<J;U++){let k=U*W-X;for(let nt=0;nt<C;nt++){let wt=nt*$-G;w[x]=wt*b,w[d]=k*O,w[g]=y,c.push(w.x,w.y,w.z),w[x]=0,w[d]=0,w[g]=L>0?1:-1,h.push(w.x,w.y,w.z),p.push(nt/M),p.push(1-U/E),D+=1}}for(let U=0;U<E;U++)for(let k=0;k<M;k++){let nt=f+k+C*U,wt=f+k+C*(U+1),it=f+(k+1)+C*(U+1),Ct=f+(k+1)+C*U;l.push(nt,wt,Ct),l.push(wt,it,Ct),B+=6}a.addGroup(u,B,et),u+=B,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var es=class i extends Xn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=t/a,f=e/l,u=[],m=[],x=[],d=[];for(let g=0;g<h;g++){let b=g*f-o;for(let O=0;O<c;O++){let R=O*p-r;m.push(R,-b,0),x.push(0,0,1),d.push(O/a),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let O=b+c*g,R=b+c*(g+1),z=b+1+c*(g+1),L=b+1+c*g;u.push(O,R,L),u.push(R,z,L)}this.setIndex(u),this.setAttribute("position",new cn(m,3)),this.setAttribute("normal",new cn(x,3)),this.setAttribute("uv",new cn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qa=class i extends Xn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new Bt,f=new Bt,u=[],m=[],x=[],d=[];for(let g=0;g<=n;g++){let b=[],O=g/n,R=o+O*a,z=t*Math.cos(R),L=Math.sqrt(t*t-z*z),M=0;g===0&&o===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let et=E/e,$=s+et*r;p.x=-L*Math.cos($),p.y=z,p.z=L*Math.sin($),m.push(p.x,p.y,p.z),f.copy(p).normalize(),x.push(f.x,f.y,f.z),d.push(et+M,1-O),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let O=h[g][b+1],R=h[g][b],z=h[g+1][b],L=h[g+1][b+1];(g!==0||o>0)&&u.push(O,R,L),(g!==n-1||l<Math.PI)&&u.push(R,z,L)}this.setIndex(u),this.setAttribute("position",new cn(m,3)),this.setAttribute("normal",new cn(x,3)),this.setAttribute("uv",new cn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ho(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Pd(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Pd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ii(i){let t={};for(let e=0;e<i.length;e++){let n=ho(i[e]);for(let s in n)t[s]=n[s]}return t}function Pd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function um(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var Sp={clone:ho,merge:Ii},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ns=class extends Ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ho(t.uniforms),this.uniformsGroups=um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new Mn().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new An().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Al=class extends ns{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ur=class extends Ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new Mn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var is=class extends Ss{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new Mn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gs,this.combine=zl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Tl=class extends Ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},El=class extends Ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Or=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends Or{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cf,endingEnd:Cf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case If:r=t,a=2*e-n;break;case Pf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case If:o=t,l=2*n-e;break;case Pf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),x=m*m,d=x*m,g=-f*d+2*f*x-f*m,b=(1+f)*d+(-1.5-2*f)*x+(-.5+f)*m+1,O=(-1-u)*d+(1.5+u)*x+.5*m,R=u*d-u*x;for(let z=0;z!==a;++z)r[z]=g*o[h+z]+b*o[c+z]+O*o[l+z]+R*o[p+z];return r}},Cl=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),p=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*h;return r}},Il=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pl=class extends Or{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let m=(n-e)/(s-e),x=1-m;for(let d=0;d!==a;++d)r[d]=o[c+d]*x+o[l+d]*m;return r}let f=a*2,u=t-1;for(let m=0;m!==a;++m){let x=o[c+m],d=o[l+m],g=u*f+m*2,b=p[g],O=p[g+1],R=t*f+m*2,z=h[R],L=h[R+1],M=gm(n,e,b,z,s);r[m]=wp(M,x,O,L,d)}return r}};function wp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function mm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function gm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=wp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=mm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ss=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fo(e,this.TimeBufferType),this.values=Fo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fo(t.times,Array),values:Fo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),sl(t.settings)&&(n.settings={inTangents:Fo(t.settings.inTangents,Array),outTangents:Fo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Oa:e=this.InterpolantFactoryMethodDiscrete;break;case xl:e=this.InterpolantFactoryMethodLinear;break;case al:e=this.InterpolantFactoryMethodSmooth;break;case Rf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oa;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return al;case this.InterpolantFactoryMethodBezier:return Rf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;sl(this.settings)&&(Ld(this.settings.inTangents,t),Ld(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;sl(this.settings)&&(Dd(this.settings.inTangents,t),Dd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(en("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(en("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){en("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){en("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&H0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){en("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===al,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*n,f=p-n,u=p+n;for(let m=0;m!==n;++m){let x=e[p+m];if(x!==e[f+m]||x!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[p+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,sl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ld(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Dd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ss.prototype.ValueTypeName="";ss.prototype.TimeBufferType=Float32Array;ss.prototype.ValueBufferType=Float32Array;ss.prototype.DefaultInterpolation=xl;var Br=class extends ss{constructor(t,e,n){super(t,e,n)}};Br.prototype.ValueTypeName="bool";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=Oa;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}};Ll.prototype.ValueTypeName="color";var Dl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="number";var Nl=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)zs.slerpFlat(r,0,o,c-a,o,c,l);return r}},tc=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}};tc.prototype.ValueTypeName="quaternion";tc.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends ss{constructor(t,e,n){super(t,e,n)}};kr.prototype.ValueTypeName="string";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Oa;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}};Ul.prototype.ValueTypeName="vector";var Fl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let u=c[p],m=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ap=new Fl,Ol=class{constructor(t){this.manager=t!==void 0?t:Ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends oi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ec=class extends Ko{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ef=new An,Nd=new Bt,Ud=new Bt,nc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mn(512,512),this.mapType=Vi,this.map=null,this.mapPass=null,this.matrix=new An,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new Mn(1,1),this._viewportCount=1,this._viewports=[new Wn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nd),Ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ud),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ef.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ef,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ef)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rl=new Bt,ol=new zs,Os=new Bt,ic=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new An,this.projectionMatrix=new An,this.projectionMatrixInverse=new An,this.coordinateSystem=fs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rl,ol,Os),Os.x===1&&Os.y===1&&Os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,ol,Os.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(rl,ol,Os),Os.x===1&&Os.y===1&&Os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,ol,Os.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Nr=new Bt,Fd=new Mn,Od=new Mn,Ci=class extends ic{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(rf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nr.x,Nr.y).multiplyScalar(-t/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nr.x,Nr.y).multiplyScalar(-t/Nr.z)}getViewSize(t,e){return this.getViewBounds(t,Fd,Od),e.subVectors(Od,Fd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rf*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Df=class extends nc{constructor(){super(new Ci(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ga*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},sc=class extends Ko{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Df}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var rc=class extends ic{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nf=class extends nc{constructor(){super(new rc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oc=class extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new Nf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Oo=-90,Bo=1,Qo=class extends oi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ci(Oo,Bo,t,e);s.layers=this.layers,this.add(s);let r=new Ci(Oo,Bo,t,e);r.layers=this.layers,this.add(r);let o=new Ci(Oo,Bo,t,e);o.layers=this.layers,this.add(o);let a=new Ci(Oo,Bo,t,e);a.layers=this.layers,this.add(a);let l=new Ci(Oo,Bo,t,e);l.layers=this.layers,this.add(l);let c=new Ci(Oo,Bo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===fs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,f,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Bl=class extends Ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var lu="\\[\\]\\.:\\/",xm=new RegExp("["+lu+"]","g"),hu="[^"+lu+"]",_m="[^"+lu.replace("\\.","")+"]",ym=/((?:WC+[\/:])*)/.source.replace("WC",hu),vm=/(WCOD+)?/.source.replace("WCOD",_m),Mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),Sm=new RegExp("^"+ym+vm+Mm+bm+"$"),wm=["material","materials","bones","map"],Uf=class{constructor(t,e,n){let s=n||On.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},On=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(t){let e=Sm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){en("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){en("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){en("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){en("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){en("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){en("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){en("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;en("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){en("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){en("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};On.Composite=Uf;On.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};On.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};On.prototype.GetterByBindingType=[On.prototype._getValue_direct,On.prototype._getValue_array,On.prototype._getValue_arrayElement,On.prototype._getValue_toArray];On.prototype.SetterByBindingTypeAndVersioning=[[On.prototype._setValue_direct,On.prototype._setValue_direct_setNeedsUpdate,On.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[On.prototype._setValue_array,On.prototype._setValue_array_setNeedsUpdate,On.prototype._setValue_array_setMatrixWorldNeedsUpdate],[On.prototype._setValue_arrayElement,On.prototype._setValue_arrayElement_setNeedsUpdate,On.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[On.prototype._setValue_fromArray,On.prototype._setValue_fromArray_setNeedsUpdate,On.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ay=new Float32Array(1);var gu=class gu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};gu.prototype.isMatrix2=!0;var Ff=gu;function fu(i,t,e,n){let s=Am(n);switch(e){case tu:return i*t;case ql:return i*t/s.components*s.byteLength;case Yl:return i*t/s.components*s.byteLength;case Vr:return i*t*2/s.components*s.byteLength;case Zl:return i*t*2/s.components*s.byteLength;case eu:return i*t*3/s.components*s.byteLength;case Ts:return i*t*4/s.components*s.byteLength;case Jl:return i*t*4/s.components*s.byteLength;case cc:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hc:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jl:case Ql:return Math.max(i,16)*Math.max(t,8)/4;case $l:case Kl:return Math.max(i,8)*Math.max(t,8)/2;case th:case eh:case ih:case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nh:case uc:case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ch:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _h:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vh:case Mh:case bh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sh:case wh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dc:case Ah:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Am(i){switch(i){case Vi:case $f:return{byteLength:1,components:1};case sa:case jf:case As:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case ws:case Hl:case us:return{byteLength:4,components:1};case Kf:case Qf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Yp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Em(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,p=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,h);else{p.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<p.length;u++){let m=p[f],x=p[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,p[f]=x)}p.length=f+1;for(let u=0,m=p.length;u<m;u++){let x=p[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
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
#endif`,Um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,Om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i1="gl_FragColor = linearToOutputTexel( gl_FragColor );",s1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p1=`#ifdef USE_GRADIENTMAP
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
}`,m1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,y1=`#ifdef USE_ENVMAP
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
#endif`,v1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w1=`PhysicalMaterial material;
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
#endif`,A1=`uniform sampler2D dfgLUT;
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
}`,T1=`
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
#endif`,E1=`#if defined( RE_IndirectDiffuse )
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
#endif`,R1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,I1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O1=`#if defined( USE_POINTS_UV )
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
#endif`,B1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G1=`#if defined( USE_MORPHCOLORS )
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
#endif`,V1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`#ifdef USE_MORPHTARGETS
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
#endif`,W1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ug=`float getShadowMask() {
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rg=`uniform sampler2D t2D;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform float backgroundBlurriness;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`#include <common>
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
}`,Ng=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define NORMAL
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,Qg=`#define TOON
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
}`,tx=`#define TOON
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
}`,ex=`uniform float size;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 color;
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
}`,rx=`uniform float rotation;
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
}`,ox=`uniform vec3 diffuse;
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
}`,mn={alphahash_fragment:Rm,alphahash_pars_fragment:Cm,alphamap_fragment:Im,alphamap_pars_fragment:Pm,alphatest_fragment:Lm,alphatest_pars_fragment:Dm,aomap_fragment:Nm,aomap_pars_fragment:Um,batching_pars_vertex:Fm,batching_vertex:Om,begin_vertex:Bm,beginnormal_vertex:km,bsdfs:zm,iridescence_fragment:Gm,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Wm,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:qm,color_fragment:Ym,color_pars_fragment:Zm,color_pars_vertex:Jm,color_vertex:$m,common:jm,defaultnormal_vertex:Km,displacementmap_pars_vertex:Qm,displacementmap_vertex:t1,emissivemap_fragment:e1,emissivemap_pars_fragment:n1,colorspace_fragment:i1,colorspace_pars_fragment:s1,envmap_fragment:r1,envmap_common_pars_fragment:o1,envmap_pars_fragment:a1,envmap_pars_vertex:c1,envmap_physical_pars_fragment:y1,envmap_vertex:l1,fog_vertex:h1,fog_pars_vertex:f1,fog_fragment:u1,fog_pars_fragment:d1,gradientmap_pars_fragment:p1,lightmap_pars_fragment:m1,lights_lambert_fragment:g1,lights_lambert_pars_fragment:x1,lights_pars_begin:_1,lights_toon_fragment:v1,lights_toon_pars_fragment:M1,lights_phong_fragment:b1,lights_phong_pars_fragment:S1,lights_physical_fragment:w1,lights_physical_pars_fragment:A1,lights_fragment_begin:T1,lights_fragment_maps:E1,lights_fragment_end:R1,lightprobes_pars_fragment:C1,logdepthbuf_fragment:I1,logdepthbuf_pars_fragment:P1,logdepthbuf_pars_vertex:L1,logdepthbuf_vertex:D1,map_fragment:N1,map_pars_fragment:U1,map_particle_fragment:F1,map_particle_pars_fragment:O1,metalnessmap_fragment:B1,metalnessmap_pars_fragment:k1,morphinstance_vertex:z1,morphcolor_vertex:G1,morphnormal_vertex:V1,morphtarget_pars_vertex:H1,morphtarget_vertex:W1,normal_fragment_begin:X1,normal_fragment_maps:q1,normal_pars_fragment:Y1,normal_pars_vertex:Z1,normal_vertex:J1,normalmap_pars_fragment:$1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:K1,clearcoat_pars_fragment:Q1,iridescence_pars_fragment:tg,opaque_fragment:eg,packing:ng,premultiplied_alpha_fragment:ig,project_vertex:sg,dithering_fragment:rg,dithering_pars_fragment:og,roughnessmap_fragment:ag,roughnessmap_pars_fragment:cg,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:hg,shadowmap_vertex:fg,shadowmask_pars_fragment:ug,skinbase_vertex:dg,skinning_pars_vertex:pg,skinning_vertex:mg,skinnormal_vertex:gg,specularmap_fragment:xg,specularmap_pars_fragment:_g,tonemapping_fragment:yg,tonemapping_pars_fragment:vg,transmission_fragment:Mg,transmission_pars_fragment:bg,uv_pars_fragment:Sg,uv_pars_vertex:wg,uv_vertex:Ag,worldpos_vertex:Tg,background_vert:Eg,background_frag:Rg,backgroundCube_vert:Cg,backgroundCube_frag:Ig,cube_vert:Pg,cube_frag:Lg,depth_vert:Dg,depth_frag:Ng,distance_vert:Ug,distance_frag:Fg,equirect_vert:Og,equirect_frag:Bg,linedashed_vert:kg,linedashed_frag:zg,meshbasic_vert:Gg,meshbasic_frag:Vg,meshlambert_vert:Hg,meshlambert_frag:Wg,meshmatcap_vert:Xg,meshmatcap_frag:qg,meshnormal_vert:Yg,meshnormal_frag:Zg,meshphong_vert:Jg,meshphong_frag:$g,meshphysical_vert:jg,meshphysical_frag:Kg,meshtoon_vert:Qg,meshtoon_frag:tx,points_vert:ex,points_frag:nx,shadow_vert:ix,shadow_frag:sx,sprite_vert:rx,sprite_frag:ox},Pe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nn}},envmap:{envMap:{value:null},envMapRotation:{value:new nn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nn},normalScale:{value:new Mn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0},uvTransform:{value:new nn}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Mn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}}},Ys={basic:{uniforms:Ii([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:mn.meshbasic_vert,fragmentShader:mn.meshbasic_frag},lambert:{uniforms:Ii([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:mn.meshlambert_vert,fragmentShader:mn.meshlambert_frag},phong:{uniforms:Ii([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mn.meshphong_vert,fragmentShader:mn.meshphong_frag},standard:{uniforms:Ii([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mn.meshphysical_vert,fragmentShader:mn.meshphysical_frag},toon:{uniforms:Ii([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:mn.meshtoon_vert,fragmentShader:mn.meshtoon_frag},matcap:{uniforms:Ii([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:mn.meshmatcap_vert,fragmentShader:mn.meshmatcap_frag},points:{uniforms:Ii([Pe.points,Pe.fog]),vertexShader:mn.points_vert,fragmentShader:mn.points_frag},dashed:{uniforms:Ii([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mn.linedashed_vert,fragmentShader:mn.linedashed_frag},depth:{uniforms:Ii([Pe.common,Pe.displacementmap]),vertexShader:mn.depth_vert,fragmentShader:mn.depth_frag},normal:{uniforms:Ii([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:mn.meshnormal_vert,fragmentShader:mn.meshnormal_frag},sprite:{uniforms:Ii([Pe.sprite,Pe.fog]),vertexShader:mn.sprite_vert,fragmentShader:mn.sprite_frag},background:{uniforms:{uvTransform:{value:new nn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mn.background_vert,fragmentShader:mn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nn}},vertexShader:mn.backgroundCube_vert,fragmentShader:mn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mn.cube_vert,fragmentShader:mn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mn.equirect_vert,fragmentShader:mn.equirect_frag},distance:{uniforms:Ii([Pe.common,Pe.displacementmap,{referencePosition:{value:new Bt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mn.distance_vert,fragmentShader:mn.distance_frag},shadow:{uniforms:Ii([Pe.lights,Pe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:mn.shadow_vert,fragmentShader:mn.shadow_frag}};Ys.physical={uniforms:Ii([Ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nn},clearcoatNormalScale:{value:new Mn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nn},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nn},transmissionSamplerSize:{value:new Mn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nn},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nn},anisotropyVector:{value:new Mn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nn}}]),vertexShader:mn.meshphysical_vert,fragmentShader:mn.meshphysical_frag};var Th={r:0,b:0,g:0},ax=new An,Zp=new nn;Zp.set(-1,0,0,0,1,0,0,0,1);function cx(i,t,e,n,s,r){let o=new Ye(0),a=s===!0?0:1,l,c,h=null,p=0,f=null;function u(b){let O=b.isScene===!0?b.background:null;if(O&&O.isTexture){let R=b.backgroundBlurriness>0;O=t.get(O,R)}return O}function m(b){let O=!1,R=u(b);R===null?d(o,a):R&&R.isColor&&(d(R,1),O=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?e.buffers.color.setClear(0,0,0,1,r):z==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||O)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,O){let R=u(O);R&&R.isCubeTexture?(c===void 0&&(c=new gn(new jo(1,1,1),new ns({name:"BackgroundCubeMaterial",uniforms:ho(Ys.backgroundCube.uniforms),vertexShader:Ys.backgroundCube.vertexShader,fragmentShader:Ys.backgroundCube.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(z,L,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=R,c.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ax.makeRotationFromEuler(O.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zp),c.material.toneMapped=vn.getTransfer(R.colorSpace)!==In,(h!==R||p!==R.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=R,p=R.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new gn(new es(2,2),new ns({name:"BackgroundMaterial",uniforms:ho(Ys.background.uniforms),vertexShader:Ys.background.vertexShader,fragmentShader:Ys.background.fragmentShader,side:zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,l.material.toneMapped=vn.getTransfer(R.colorSpace)!==In,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||p!==R.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=R,p=R.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,O){b.getRGB(Th,cu(i)),e.buffers.color.setClear(Th.r,Th.g,Th.b,O,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,O=1){o.set(b),a=O,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,d(o,a)},render:m,addToRenderList:x,dispose:g}}function lx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(W,G,X,y,C){let J=!1,D=p(W,y,X,G);r!==D&&(r=D,c(r.object)),J=u(W,y,X,C),J&&m(W,y,X,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,R(W,G,X,y),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function p(W,G,X,y){let C=y.wireframe===!0,J=n[G.id];J===void 0&&(J={},n[G.id]=J);let D=W.isInstancedMesh===!0?W.id:0,B=J[D];B===void 0&&(B={},J[D]=B);let w=B[X.id];w===void 0&&(w={},B[X.id]=w);let U=w[C];return U===void 0&&(U=f(l()),w[C]=U),U}function f(W){let G=[],X=[],y=[];for(let C=0;C<e;C++)G[C]=0,X[C]=0,y[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:X,attributeDivisors:y,object:W,attributes:{},index:null}}function u(W,G,X,y){let C=r.attributes,J=G.attributes,D=0,B=X.getAttributes();for(let w in B)if(B[w].location>=0){let k=C[w],nt=J[w];if(nt===void 0&&(w==="instanceMatrix"&&W.instanceMatrix&&(nt=W.instanceMatrix),w==="instanceColor"&&W.instanceColor&&(nt=W.instanceColor)),k===void 0||k.attribute!==nt||nt&&k.data!==nt.data)return!0;D++}return r.attributesNum!==D||r.index!==y}function m(W,G,X,y){let C={},J=G.attributes,D=0,B=X.getAttributes();for(let w in B)if(B[w].location>=0){let k=J[w];k===void 0&&(w==="instanceMatrix"&&W.instanceMatrix&&(k=W.instanceMatrix),w==="instanceColor"&&W.instanceColor&&(k=W.instanceColor));let nt={};nt.attribute=k,k&&k.data&&(nt.data=k.data),C[w]=nt,D++}r.attributes=C,r.attributesNum=D,r.index=y}function x(){let W=r.newAttributes;for(let G=0,X=W.length;G<X;G++)W[G]=0}function d(W){g(W,0)}function g(W,G){let X=r.newAttributes,y=r.enabledAttributes,C=r.attributeDivisors;X[W]=1,y[W]===0&&(i.enableVertexAttribArray(W),y[W]=1),C[W]!==G&&(i.vertexAttribDivisor(W,G),C[W]=G)}function b(){let W=r.newAttributes,G=r.enabledAttributes;for(let X=0,y=G.length;X<y;X++)G[X]!==W[X]&&(i.disableVertexAttribArray(X),G[X]=0)}function O(W,G,X,y,C,J,D){D===!0?i.vertexAttribIPointer(W,G,X,C,J):i.vertexAttribPointer(W,G,X,y,C,J)}function R(W,G,X,y){x();let C=y.attributes,J=X.getAttributes(),D=G.defaultAttributeValues;for(let B in J){let w=J[B];if(w.location>=0){let U=C[B];if(U===void 0&&(B==="instanceMatrix"&&W.instanceMatrix&&(U=W.instanceMatrix),B==="instanceColor"&&W.instanceColor&&(U=W.instanceColor)),U!==void 0){let k=U.normalized,nt=U.itemSize,wt=t.get(U);if(wt===void 0)continue;let it=wt.buffer,Ct=wt.type,Et=wt.bytesPerElement,Ut=Ct===i.INT||Ct===i.UNSIGNED_INT||U.gpuType===Hl;if(U.isInterleavedBufferAttribute){let Xt=U.data,at=Xt.isInterleavedBuffer===!0?Xt.stride:Xt.itemSize,zt=U.offset;if(Xt.isInstancedInterleavedBuffer||Xt.isInstancedBufferAttribute){for(let q=0;q<w.locationSize;q++)g(w.location+q,Xt.meshPerAttribute);W.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=Xt.meshPerAttribute*Xt.count)}else for(let q=0;q<w.locationSize;q++)d(w.location+q);i.bindBuffer(i.ARRAY_BUFFER,it);for(let q=0;q<w.locationSize;q++)O(w.location+q,nt/w.locationSize,Ct,k,at*Et,(zt+nt/w.locationSize*q)*Et,Ut)}else{if(U.isInstancedBufferAttribute){for(let Xt=0;Xt<w.locationSize;Xt++)g(w.location+Xt,U.meshPerAttribute);W.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let Xt=0;Xt<w.locationSize;Xt++)d(w.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Xt=0;Xt<w.locationSize;Xt++)O(w.location+Xt,nt/w.locationSize,Ct,k,nt*Et,nt/w.locationSize*Xt*Et,Ut)}}else if(D!==void 0){let k=D[B];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(w.location,k);break;case 3:i.vertexAttrib3fv(w.location,k);break;case 4:i.vertexAttrib4fv(w.location,k);break;default:i.vertexAttrib1fv(w.location,k)}}}}b()}function z(){et();for(let W in n){let G=n[W];for(let X in G){let y=G[X];for(let C in y){let J=y[C];for(let D in J)h(J[D].object),delete J[D];delete y[C]}}delete n[W]}}function L(W){if(n[W.id]===void 0)return;let G=n[W.id];for(let X in G){let y=G[X];for(let C in y){let J=y[C];for(let D in J)h(J[D].object),delete J[D];delete y[C]}}delete n[W.id]}function M(W){for(let G in n){let X=n[G];for(let y in X){let C=X[y];if(C[W.id]===void 0)continue;let J=C[W.id];for(let D in J)h(J[D].object),delete J[D];delete C[W.id]}}}function E(W){for(let G in n){let X=n[G],y=W.isInstancedMesh===!0?W.id:0,C=X[y];if(C!==void 0){for(let J in C){let D=C[J];for(let B in D)h(D[B].object),delete D[B];delete C[J]}delete X[y],Object.keys(X).length===0&&delete n[G]}}}function et(){$(),o=!0,r!==s&&(r=s,c(r.object))}function $(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:et,resetDefaultState:$,dispose:z,releaseStatesOfGeometry:L,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:d,disableUnusedAttributes:b}}function hx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function fx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Ts&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let E=M===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Vi&&M!==us&&!E&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),O=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=i.getParameter(i.MAX_SAMPLES),L=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:b,maxVaryings:O,maxFragmentUniforms:R,maxSamples:z,samples:L}}function ux(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ms,a=new nn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||n!==0||s;return s=f,n=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,u){let m=p.clippingPlanes,x=p.clipIntersection,d=p.clipShadows,g=i.get(p);if(!s||m===null||m.length===0||r&&!d)r?h(null):c();else{let b=r?0:n,O=b*4,R=g.clippingState||null;l.value=R,R=h(m,f,O,u);for(let z=0;z!==O;++z)R[z]=e[z];g.clippingState=R,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,f,u,m){let x=p!==null?p.length:0,d=null;if(x!==0){if(d=l.value,m!==!0||d===null){let g=u+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(d===null||d.length<g)&&(d=new Float32Array(g));for(let O=0,R=u;O!==x;++O,R+=4)o.copy(p[O]).applyMatrix4(b,a),o.normal.toArray(d,R),d[R+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var _c=class extends ts{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $a(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jo(5,5,5),r=new ns({name:"CubemapFromEquirect",uniforms:ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ai,blending:oo});r.uniforms.tEquirect.value=e;let o=new gn(s,r),a=e.minFilter;return e.minFilter===dr&&(e.minFilter=Bi),new Qo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Tp=256,dx=3,px=20,Jp=256,$p=16,mx=3,gx=new Bt,xx=new Ye,Rh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qo(1,10,null),this._boxMesh=new gn(new jo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=gx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(xx));let d=new Qo(n,s,h);return d.position.copy(a),d.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tp,Mp(t))}_fromTexture(t,e){t.mapping===co||t.mapping===na?this._setSize(t.image.length===0?Tp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ep(t,!1,!1),n=Math.log2(t)-dx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ep(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===co||t.mapping===na?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_x(),this._integrationMaterial=yx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$p);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-mx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Jp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Ep(i,t,e){return new _c(i,{minFilter:dr,generateMipmaps:t,type:As,colorSpace:Ba,depthBuffer:e})}function yc(i,t,e){return new ns({name:i,uniforms:t,vertexShader:mn.cube_vert,fragmentShader:e,side:Ai,blending:oo,depthTest:!1,depthWrite:!1})}function _x(){return yc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jp}u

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
	`)}function yx(){return yc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$p}},`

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
	`)}function vx(){return yc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${px}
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
	`)}function Rp(){return yc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cp(){return yc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===ia||u===Gl)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new _c(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,m=u===ia||u===Gl,x=u===co||u===na;if(m||x){let d=e.get(f),g=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Rh(i)),d=m?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let b=f.image;return m&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new Rh(i)),d=m?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function a(f,u){return u===ia?f.mapping=co:u===Gl&&(f.mapping=na),f}function l(f){let u=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&u++;return u===m}function c(f){let u=f.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function bx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fa("WebGLRenderer: "+n+" extension not supported."),s}}}function Sx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let d in m.attributes)t.remove(m.attributes[d]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let d in x)t.update(x[d],i.ARRAY_BUFFER)}function p(m){let x=m.index,d=m.attributes.position,g=0;if(d===void 0)return;let b=x!==null?x.array.length:d.array.length/3-1,O=d.count>=65535?Ya:qa,R=new O(Math.ceil(b/3)*6,1),z=R.array;if(x!==null){let M=x.array;g=x.version;for(let E=0,et=0;E<b;E+=3){let $=M[E+0],W=M[E+1],G=M[E+2];z[et++]=$,z[et++]=W,z[et++]=W,z[et++]=G,z[et++]=G,z[et++]=$}}else{g=d.version;for(let M=0,E=0;M<b;M+=3){let et=M+0,$=M+1,W=M+2;z[E++]=et,z[E++]=$,z[E++]=$,z[E++]=W,z[E++]=W,z[E++]=et}}R.version=g;let L=r.get(m);L&&t.remove(L),r.set(m,R)}function f(m){let x=r.get(m);if(x){let d=m.index;d!==null&&x.version<d.version&&p(m)}else p(m);return r.get(m)}function u(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function wx(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*o),e.update(f,n,1)}function c(p,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,p*o,u),e.update(f,n,u))}function h(p,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,u);let x=0;for(let d=0;d<u;d++)x+=f[d];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ax(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:en("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Tx(i,t,e){let n=new WeakMap,s=new Wn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==p){let et=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",et)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],O=0;u===!0&&(O=1),m===!0&&(O=2),x===!0&&(O=3);let R=a.attributes.position.count*O,z=1;R>t.maxTextureSize&&(z=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let L=new Float32Array(R*z*4*p),M=new Va(L,R,z,p);M.type=us,M.needsUpdate=!0;let E=O*4;for(let $=0;$<p;$++){let W=d[$],G=g[$],X=b[$],y=R*z*4*$;for(let C=0;C<W.count;C++){let J=C*E;u===!0&&(s.fromBufferAttribute(W,C),L[y+J+0]=s.x,L[y+J+1]=s.y,L[y+J+2]=s.z,L[y+J+3]=0),m===!0&&(s.fromBufferAttribute(G,C),L[y+J+4]=s.x,L[y+J+5]=s.y,L[y+J+6]=s.z,L[y+J+7]=0),x===!0&&(s.fromBufferAttribute(X,C),L[y+J+8]=s.x,L[y+J+9]=s.y,L[y+J+10]=s.z,L[y+J+11]=X.itemSize===4?s.w:1)}}f={count:p,texture:M,size:new Mn(R,z)},n.set(a,f),a.addEventListener("dispose",et)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ex(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Rx={[Vf]:"LINEAR_TONE_MAPPING",[Hf]:"REINHARD_TONE_MAPPING",[Wf]:"CINEON_TONE_MAPPING",[Xf]:"ACES_FILMIC_TONE_MAPPING",[Yf]:"AGX_TONE_MAPPING",[Zf]:"NEUTRAL_TONE_MAPPING",[qf]:"CUSTOM_TONE_MAPPING"};function Cx(i,t,e,n,s,r){let o=new ts(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Xn;h.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new cn([0,2,0,0,2,0],2));let p=new Al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gn(h,p),u=new rc(-1,1,1,-1,0,1),m=null,x=null,d=!1,g,b=null,O=[],R=!1;this.setSize=function(z,L){o.setSize(z,L),a!==null&&a.setSize(z,L),l!==null&&l.setSize(z,L);for(let M=0;M<O.length;M++){let E=O[M];E.setSize&&E.setSize(z,L)}},this.setEffects=function(z){O=z,R=O.length>0&&O[0].isRenderPass===!0;let L=o.width,M=o.height;O.length>0&&a===null&&(a=new ts(L,M,{type:As,depthBuffer:!1,stencilBuffer:!1}),l=new ts(L,M,{type:As,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&O.some(et=>et.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new fr(L,M),r===!0&&(c.format=pr,c.type=lo)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let et=0;et<O.length;et++){let $=O[et];$.setSize&&$.setSize(L,M),E&&$.needsDepthTexture===!0&&$.setDepthTexture&&$.setDepthTexture(c)}},this.begin=function(z,L){if(d||z.toneMapping===Xs&&O.length===0)return!1;if(b=L,L!==null){let M=L.width,E=L.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return R===!1&&z.setRenderTarget(o),g=z.toneMapping,z.toneMapping=Xs,!0},this.hasRenderPass=function(){return R},this.end=function(z,L){z.toneMapping=g,d=!0;let M=o,E=a;for(let et=0;et<O.length;et++){let $=O[et];$.enabled!==!1&&($.render(z,E,M,L),$.needsSwap!==!1&&(M=E,E=E===a?l:a))}if(m!==z.outputColorSpace||x!==z.toneMapping){m=z.outputColorSpace,x=z.toneMapping,p.defines={},vn.getTransfer(m)===In&&(p.defines.SRGB_TRANSFER="");let et=Rx[x];et&&(p.defines[et]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=M.texture,z.setRenderTarget(b),z.render(f,u),b=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var jp=new ki,Kp=new fr(1,1),Qp=new ja(1),t0=new Va,e0=new vl,n0=new $a,Ip=[],Pp=[],Lp=new Float32Array(16),Dp=new Float32Array(9),Np=new Float32Array(4);function oa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ip[s];if(r===void 0&&(r=new Float32Array(s),Ip[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ui(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function di(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ih(i,t){let e=Pp[t];e===void 0&&(e=new Int32Array(t),Pp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ix(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;i.uniform2fv(this.addr,t),di(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ui(e,t))return;i.uniform3fv(this.addr,t),di(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;i.uniform4fv(this.addr,t),di(e,t)}}function Nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ui(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),di(e,t)}else{if(ui(e,n))return;Np.set(n),i.uniformMatrix2fv(this.addr,!1,Np),di(e,n)}}function Ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ui(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),di(e,t)}else{if(ui(e,n))return;Dp.set(n),i.uniformMatrix3fv(this.addr,!1,Dp),di(e,n)}}function Fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ui(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),di(e,t)}else{if(ui(e,n))return;Lp.set(n),i.uniformMatrix4fv(this.addr,!1,Lp),di(e,n)}}function Ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;i.uniform2iv(this.addr,t),di(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ui(e,t))return;i.uniform3iv(this.addr,t),di(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;i.uniform4iv(this.addr,t),di(e,t)}}function Gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;i.uniform2uiv(this.addr,t),di(e,t)}}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ui(e,t))return;i.uniform3uiv(this.addr,t),di(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;i.uniform4uiv(this.addr,t),di(e,t)}}function Ph(i){return i.version===0&&(i.compareFunction=su,i.needsUpdate=!0),i}function Xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ph(Kp):r=jp,e.setTexture2D(t||r,s)}function qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||e0,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ph(Qp):r=n0,e.setTextureCube(t||r,s)}function Zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||t0,s)}function Jx(i){switch(i){case 5126:return Ix;case 35664:return Px;case 35665:return Lx;case 35666:return Dx;case 35674:return Nx;case 35675:return Ux;case 35676:return Fx;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return kx;case 35669:case 35673:return zx;case 5125:return Gx;case 36294:return Vx;case 36295:return Hx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Zx}}function $x(i,t){i.uniform1fv(this.addr,t)}function jx(i,t){let e=oa(t,this.size,2);i.uniform2fv(this.addr,e)}function Kx(i,t){let e=oa(t,this.size,3);i.uniform3fv(this.addr,e)}function Qx(i,t){let e=oa(t,this.size,4);i.uniform4fv(this.addr,e)}function t2(i,t){let e=oa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function e2(i,t){let e=oa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function n2(i,t){let e=oa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function i2(i,t){i.uniform1iv(this.addr,t)}function s2(i,t){i.uniform2iv(this.addr,t)}function r2(i,t){i.uniform3iv(this.addr,t)}function o2(i,t){i.uniform4iv(this.addr,t)}function a2(i,t){i.uniform1uiv(this.addr,t)}function c2(i,t){i.uniform2uiv(this.addr,t)}function l2(i,t){i.uniform3uiv(this.addr,t)}function h2(i,t){i.uniform4uiv(this.addr,t)}function f2(i,t,e){let n=this.cache,s=t.length,r=Ih(e,s);ui(n,r)||(i.uniform1iv(this.addr,r),di(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ph(Kp):o=jp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function u2(i,t,e){let n=this.cache,s=t.length,r=Ih(e,s);ui(n,r)||(i.uniform1iv(this.addr,r),di(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||e0,r[o])}function d2(i,t,e){let n=this.cache,s=t.length,r=Ih(e,s);ui(n,r)||(i.uniform1iv(this.addr,r),di(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ph(Qp):o=n0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function p2(i,t,e){let n=this.cache,s=t.length,r=Ih(e,s);ui(n,r)||(i.uniform1iv(this.addr,r),di(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||t0,r[o])}function m2(i){switch(i){case 5126:return $x;case 35664:return jx;case 35665:return Kx;case 35666:return Qx;case 35674:return t2;case 35675:return e2;case 35676:return n2;case 5124:case 35670:return i2;case 35667:case 35671:return s2;case 35668:case 35672:return r2;case 35669:case 35673:return o2;case 5125:return a2;case 36294:return c2;case 36295:return l2;case 36296:return h2;case 35678:case 36198:case 36298:case 36306:case 35682:return f2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return p2}}var yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jx(e.type)}},vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m2(e.type)}},Mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},xu=/(\w+)(\])?(\[|\.)?/g;function Up(i,t){i.seq.push(t),i.map[t.id]=t}function g2(i,t,e){let n=i.name,s=n.length;for(xu.lastIndex=0;;){let r=xu.exec(n),o=xu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Up(e,c===void 0?new yu(a,i,t):new vu(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Mu(a),Up(e,p)),e=p}}}var ra=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);g2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Fp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var x2=37297,_2=0;function y2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Op=new nn;function v2(i){vn._getMatrix(Op,vn.workingColorSpace,i);let t=`mat3( ${Op.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(i)){case ka:return[t,"LinearTransferOETF"];case In:return[t,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+y2(i.getShaderSource(t),a)}else return r}function M2(i,t){let e=v2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b2={[Vf]:"Linear",[Hf]:"Reinhard",[Wf]:"Cineon",[Xf]:"ACESFilmic",[Yf]:"AgX",[Zf]:"Neutral",[qf]:"Custom"};function S2(i,t){let e=b2[t];return e===void 0?($e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Eh=new Bt;function w2(){vn.getLuminanceCoefficients(Eh);let i=Eh.x.toFixed(4),t=Eh.y.toFixed(4),e=Eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xc).join(`
`)}function T2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xc(i){return i!==""}function kp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R2=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(i){return i.replace(R2,C2)}function C2(i,t){let e=mn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bu(e)}var I2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gp(i){return i.replace(I2,P2)}function P2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var L2={[ro]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function D2(i){return L2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var N2={[na]:"ENVMAP_MODE_REFRACTION"};function U2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":N2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var F2={[zl]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[op]:"ENVMAP_BLENDING_ADD"};function O2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":F2[i.combine]||"ENVMAP_BLENDING_NONE"}function B2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=D2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=U2(e),p=O2(e),f=A2(e),u=T2(r),m=s.createProgram(),x,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(xc).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(xc).join(`
`),d.length>0&&(d+=`
`)):(x=[Vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xc).join(`
`),d=[Vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xs?"#define TONE_MAPPING":"",e.toneMapping!==Xs?mn.tonemapping_pars_fragment:"",e.toneMapping!==Xs?S2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",mn.colorspace_pars_fragment,M2("linearToOutputTexel",e.outputColorSpace),w2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xc).join(`
`)),o=bu(o),o=kp(o,e),o=zp(o,e),a=bu(a),a=kp(a,e),a=zp(a,e),o=Gp(o),a=Gp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=g+x+o,O=g+d+a,R=Fp(s,s.VERTEX_SHADER,b),z=Fp(s,s.FRAGMENT_SHADER,O);s.attachShader(m,R),s.attachShader(m,z),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function L($){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(m)||"",G=s.getShaderInfoLog(R)||"",X=s.getShaderInfoLog(z)||"",y=W.trim(),C=G.trim(),J=X.trim(),D=!0,B=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,R,z);else{let w=Bp(s,R,"vertex"),U=Bp(s,z,"fragment");en("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+$.name+`
Material Type: `+$.type+`

Program Info Log: `+y+`
`+w+`
`+U)}else y!==""?$e("WebGLProgram: Program Info Log:",y):(C===""||J==="")&&(B=!1);B&&($.diagnostics={runnable:D,programLog:y,vertexShader:{log:C,prefix:x},fragmentShader:{log:J,prefix:d}})}s.deleteShader(R),s.deleteShader(z),M=new ra(s,m),E=E2(s,m)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let et=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return et===!1&&(et=s.getProgramParameter(m,x2)),et},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=z,this}var k2=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wu(t),e.set(t,n)),n}},wu=class{constructor(t){this.id=k2++,this.code=t,this.usedTimes=0}};function z2(i){return i===Vr||i===uc||i===dc}function G2(i,t,e,n,s,r){let o=new Ha,a=new Su,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,E,et,$,W,G){let X=$.fog,y=W.geometry,C=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?$.environment:null,J=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,D=t.get(M.envMap||C,J),B=f[M.type],w=n.precision;M.precision!==null&&(w=n.getMaxPrecision(M.precision),w!==M.precision&&$e("WebGLProgram.getParameters:",M.precision,"not supported, using",w,"instead."));let U=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,k=U!==void 0?U.length:0,nt=0;y.morphAttributes.position!==void 0&&(nt=1),y.morphAttributes.normal!==void 0&&(nt=2),y.morphAttributes.color!==void 0&&(nt=3);let wt,it,Ct,Et;if(B){let Re=Ys[B];wt=Re.vertexShader,it=Re.fragmentShader}else{wt=M.vertexShader,it=M.fragmentShader;let Re=a.getVertexShaderStage(M),Tn=a.getFragmentShaderStage(M);a.update(M,Re,Tn),Ct=Re.id,Et=Tn.id}let Ut=i.getRenderTarget(),Xt=i.state.buffers.depth.getReversed(),at=W.isInstancedMesh===!0,zt=W.isBatchedMesh===!0,q=!!M.map,H=!!M.matcap,st=!!D,pt=st&&D.isPMREMTexture===!0,Gt=!!M.aoMap,It=!!M.lightMap,Dt=!!M.bumpMap&&M.wireframe===!1,Ft=!!M.normalMap,ct=!!M.displacementMap,yt=!!M.emissiveMap,ie=!!M.metalnessMap,_t=!!M.roughnessMap,Lt=M.anisotropy>0,Z=M.clearcoat>0,fe=M.diffuseRoughness>0,Te=M.dispersion>0,de=M.retroreflectivity>0,se=M.iridescence>0,Ce=M.sheen>0,xe=M.transmission>0,Ne=Lt&&!!M.anisotropyMap,Y=Z&&!!M.clearcoatMap,A=Z&&!!M.clearcoatNormalMap,At=Z&&!!M.clearcoatRoughnessMap,ae=fe&&!!M.diffuseRoughnessMap,te=se&&!!M.iridescenceMap,_e=se&&!!M.iridescenceThicknessMap,le=Ce&&!!M.sheenColorMap,ee=Ce&&!!M.sheenRoughnessMap,oe=!!M.specularMap,ut=!!M.specularColorMap,K=!!M.specularIntensityMap,Rt=xe&&!!M.transmissionMap,ne=xe&&!!M.thicknessMap,Me=!!M.gradientMap,me=!!M.alphaMap,ye=M.alphaTest>0,ge=!!M.alphaHash,ln=!!M.extensions,ue=Xs;M.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Xe=pt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,on={shaderID:B,shaderType:M.type,shaderName:M.name,vertexShader:wt,fragmentShader:it,defines:M.defines,customVertexShaderID:Ct,customFragmentShaderID:Et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:w,batching:zt,batchingColor:zt&&W._colorsTexture!==null,instancing:at,instancingColor:at&&W.instanceColor!==null,instancingMorph:at&&W.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:vn.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:q,matcap:H,envMap:st,envMapMode:st&&D.mapping,envMapPMREM:pt,envMapMaxLod:pt?Xe.length-1:null,envMapSize:pt?Xe[0].width:null,aoMap:Gt,lightMap:It,bumpMap:Dt,normalMap:Ft,displacementMap:ct,emissiveMap:yt,normalMapObjectSpace:Ft&&M.normalMapType===lp,normalMapTangentSpace:Ft&&M.normalMapType===pc,packedNormalMap:Ft&&M.normalMapType===pc&&z2(M.normalMap.format),metalnessMap:ie,roughnessMap:_t,anisotropy:Lt,anisotropyMap:Ne,clearcoat:Z,clearcoatMap:Y,clearcoatNormalMap:A,clearcoatRoughnessMap:At,diffuseRoughness:fe,diffuseRoughnessMap:ae,dispersion:Te,retroreflection:de,iridescence:se,iridescenceMap:te,iridescenceThicknessMap:_e,sheen:Ce,sheenColorMap:le,sheenRoughnessMap:ee,specularMap:oe,specularColorMap:ut,specularIntensityMap:K,transmission:xe,transmissionMap:Rt,thicknessMap:ne,gradientMap:Me,opaque:M.transparent===!1&&M.blending===ea&&M.alphaToCoverage===!1,alphaMap:me,alphaTest:ye,alphaHash:ge,combine:M.combine,mapUv:q&&u(M.map.channel),aoMapUv:Gt&&u(M.aoMap.channel),lightMapUv:It&&u(M.lightMap.channel),bumpMapUv:Dt&&u(M.bumpMap.channel),normalMapUv:Ft&&u(M.normalMap.channel),displacementMapUv:ct&&u(M.displacementMap.channel),emissiveMapUv:yt&&u(M.emissiveMap.channel),metalnessMapUv:ie&&u(M.metalnessMap.channel),roughnessMapUv:_t&&u(M.roughnessMap.channel),anisotropyMapUv:Ne&&u(M.anisotropyMap.channel),clearcoatMapUv:Y&&u(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&u(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&u(M.diffuseRoughnessMap.channel),iridescenceMapUv:te&&u(M.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&u(M.iridescenceThicknessMap.channel),sheenColorMapUv:le&&u(M.sheenColorMap.channel),sheenRoughnessMapUv:ee&&u(M.sheenRoughnessMap.channel),specularMapUv:oe&&u(M.specularMap.channel),specularColorMapUv:ut&&u(M.specularColorMap.channel),specularIntensityMapUv:K&&u(M.specularIntensityMap.channel),transmissionMapUv:Rt&&u(M.transmissionMap.channel),thicknessMapUv:ne&&u(M.thicknessMap.channel),alphaMapUv:me&&u(M.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(Ft||Lt),vertexNormals:!!y.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!y.attributes.uv&&(q||me),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||y.attributes.normal===void 0&&Ft===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Xt,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:nt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:G.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&et.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:q&&M.map.isVideoTexture===!0&&vn.getTransfer(M.map.colorSpace)===In,decodeVideoTextureEmissive:yt&&M.emissiveMap.isVideoTexture===!0&&vn.getTransfer(M.emissiveMap.colorSpace)===In,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Gi,flipSided:M.side===Ai,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ln&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ln&&M.extensions.multiDraw===!0||zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return on.vertexUv1s=l.has(1),on.vertexUv2s=l.has(2),on.vertexUv3s=l.has(3),l.clear(),on}function x(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let et in M.defines)E.push(et),E.push(M.defines[et]);return M.isRawShaderMaterial===!1&&(d(E,M),g(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function d(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function g(M,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function b(M){let E=f[M.type],et;if(E){let $=Ys[E];et=Sp.clone($.uniforms)}else et=M.uniforms;return et}function O(M,E){let et=h.get(E);return et!==void 0?++et.usedTimes:(et=new B2(i,E,M,s),c.push(et),h.set(E,et)),et}function R(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function z(M){a.remove(M)}function L(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:b,acquireProgram:O,releaseProgram:R,releaseShaderCache:z,programs:c,dispose:L}}function V2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function H2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,m,x,d,g){let b=i[t];return b===void 0?(b={id:f.id,object:f,geometry:u,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:g},i[t]=b):(b.id=f.id,b.object=f,b.geometry=u,b.material=m,b.materialVariant=o(f),b.groupOrder=x,b.renderOrder=f.renderOrder,b.z=d,b.group=g),t++,b}function l(f,u,m,x,d,g,b){b.reversedDepth===!0&&(d=-d);let O=a(f,u,m,x,d,g);m.transmission>0?n.push(O):m.transparent===!0?s.push(O):e.push(O)}function c(f,u,m,x,d,g){let b=a(f,u,m,x,d,g);m.transmission>0?n.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function h(f,u){e.length>1&&e.sort(f||H2),n.length>1&&n.sort(u||Hp),s.length>1&&s.sort(u||Hp)}function p(){for(let f=t,u=i.length;f<u;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function W2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Wp,i.set(n,[o])):s>=r.length?(o=new Wp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function X2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Bt,color:new Ye};break;case"SpotLight":e={position:new Bt,direction:new Bt,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Bt,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Bt,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":e={color:new Ye,position:new Bt,halfWidth:new Bt,halfHeight:new Bt};break}return i[t.id]=e,e}}}function q2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mn};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mn};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mn,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Y2=0;function Z2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function J2(i){let t=new X2,e=q2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Bt);let s=new Bt,r=new An,o=new An;function a(c){let h=0,p=0,f=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let u=0,m=0,x=0,d=0,g=0,b=0,O=0,R=0,z=0,L=0,M=0,E=0,et=0,$=0;c.sort(Z2);for(let G=0,X=c.length;G<X;G++){let y=c[G],C=y.color,J=y.intensity,D=y.distance,B=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Vr?B=y.shadow.map.texture:B=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)h+=C.r*J,p+=C.g*J,f+=C.b*J;else if(y.isLightProbe){for(let w=0;w<9;w++)n.probe[w].addScaledVector(y.sh.coefficients[w],J);$++}else if(y.isSunLight){let w=t.get(y);if(w.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let U=y.shadow,k=e.get(y);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[m]=k,n.sunShadowMap[m]=B;let nt=U.getViewportCount();for(let wt=0;wt<nt;wt++)n.sunShadowMatrix[x+wt]=U.getMatrix(wt),n.sunShadowCascade[x+wt]=U._cascadeData[wt];x+=nt,m++}n.sun[u]=w,u++}else if(y.isDirectionalLight){let w=t.get(y);if(w.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let U=y.shadow,k=e.get(y);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=y.shadow.matrix,z++}n.directional[d]=w,d++}else if(y.isSpotLight){let w=t.get(y);w.position.setFromMatrixPosition(y.matrixWorld),w.color.copy(C).multiplyScalar(J),w.distance=D,w.coneCos=Math.cos(y.angle),w.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),w.decay=y.decay,n.spot[b]=w;let U=y.shadow;if(y.map&&(n.spotLightMap[E]=y.map,E++,U.updateMatrices(y),y.castShadow&&et++),n.spotLightMatrix[b]=U.matrix,y.castShadow){let k=e.get(y);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,n.spotShadow[b]=k,n.spotShadowMap[b]=B,M++}b++}else if(y.isRectAreaLight){let w=t.get(y);w.color.copy(C).multiplyScalar(J),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),n.rectArea[O]=w,O++}else if(y.isPointLight){let w=t.get(y);if(w.color.copy(y.color).multiplyScalar(y.intensity),w.distance=y.distance,w.decay=y.decay,y.castShadow){let U=y.shadow,k=e.get(y);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,k.shadowCameraNear=U.camera.near,k.shadowCameraFar=U.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=y.shadow.matrix,L++}n.point[g]=w,g++}else if(y.isHemisphereLight){let w=t.get(y);w.skyColor.copy(y.color).multiplyScalar(J),w.groundColor.copy(y.groundColor).multiplyScalar(J),n.hemi[R]=w,R++}}O>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;let W=n.hash;(W.sunLength!==u||W.directionalLength!==d||W.pointLength!==g||W.spotLength!==b||W.rectAreaLength!==O||W.hemiLength!==R||W.numSunShadows!==m||W.numDirectionalShadows!==z||W.numPointShadows!==L||W.numSpotShadows!==M||W.numSpotMaps!==E||W.numLightProbes!==$)&&(n.sun.length=u,n.directional.length=d,n.spot.length=b,n.rectArea.length=O,n.point.length=g,n.hemi.length=R,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=z,n.directionalShadowMap.length=z,n.directionalShadowMatrix.length=z,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+E-et,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=et,n.numLightProbes=$,W.sunLength=u,W.directionalLength=d,W.pointLength=g,W.spotLength=b,W.rectAreaLength=O,W.hemiLength=R,W.numSunShadows=m,W.numDirectionalShadows=z,W.numPointShadows=L,W.numSpotShadows=M,W.numSpotMaps=E,W.numLightProbes=$,n.version=Y2++)}function l(c,h){let p=0,f=0,u=0,m=0,x=0,d=0,g=h.matrixWorldInverse;for(let b=0,O=c.length;b<O;b++){let R=c[b];if(R.isSunLight){let z=n.sun[p];z.direction.setFromMatrixPosition(R.matrixWorld),z.direction.transformDirection(g),p++}else if(R.isDirectionalLight){let z=n.directional[f];z.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(g),f++}else if(R.isSpotLight){let z=n.spot[m];z.position.setFromMatrixPosition(R.matrixWorld),z.position.applyMatrix4(g),z.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(g),m++}else if(R.isRectAreaLight){let z=n.rectArea[x];z.position.setFromMatrixPosition(R.matrixWorld),z.position.applyMatrix4(g),o.identity(),r.copy(R.matrixWorld),r.premultiply(g),o.extractRotation(r),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),z.halfWidth.applyMatrix4(o),z.halfHeight.applyMatrix4(o),x++}else if(R.isPointLight){let z=n.point[u];z.position.setFromMatrixPosition(R.matrixWorld),z.position.applyMatrix4(g),u++}else if(R.isHemisphereLight){let z=n.hemi[d];z.direction.setFromMatrixPosition(R.matrixWorld),z.direction.transformDirection(g),d++}}}return{setup:a,setupView:l,state:n}}function Xp(i){let t=new J2(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function $2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xp(i),t.set(s,[a])):r>=o.length?(a=new Xp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var j2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K2=`uniform sampler2D shadow_pass;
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
}`,Q2=[new Bt(1,0,0),new Bt(-1,0,0),new Bt(0,1,0),new Bt(0,-1,0),new Bt(0,0,1),new Bt(0,0,-1)],t_=[new Bt(0,-1,0),new Bt(0,-1,0),new Bt(0,0,1),new Bt(0,0,-1),new Bt(0,-1,0),new Bt(0,-1,0)],qp=new An,gc=new Bt,_u=new Bt;function e_(i,t,e){let n=new Fr,s=new Mn,r=new Mn,o=new Wn,a=new Tl,l=new El,c={},h=e.maxTextureSize,p={[zr]:Ai,[Ai]:zr,[Gi]:Gi},f=new ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mn},radius:{value:4}},vertexShader:j2,fragmentShader:K2}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new Xn;m.setAttribute("position",new bs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gn(m,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let g=this.type;this.render=function(L,M,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||L.length===0)return;this.type===zd&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);let et=i.getRenderTarget(),$=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),G=i.state;G.setBlending(oo),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let X=g!==this.type;X&&M.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(C=>C.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,C=L.length;y<C;y++){let J=L[y],D=J.shadow;if(D===void 0){$e("WebGLShadowMap:",J,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let B=D.getFrameExtents();s.multiply(B),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,D.mapSize.y=r.y));let w=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=w,D.map===null||X===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===ta){if(J.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new ts(s.x,s.y,{format:Vr,type:As,minFilter:Bi,magFilter:Bi,generateMipmaps:!1}),D.map.texture.name=J.name+".shadowMap",D.map.depthTexture=new fr(s.x,s.y,us),D.map.depthTexture.name=J.name+".shadowMapDepth",D.map.depthTexture.format=hr,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=yi,D.map.depthTexture.magFilter=yi}else J.isPointLight?(D.map=new _c(s.x),D.map.depthTexture=new ja(s.x,ws)):(D.map=new ts(s.x,s.y),D.map.depthTexture=new fr(s.x,s.y,ws)),D.map.depthTexture.name=J.name+".shadowMap",D.map.depthTexture.format=hr,this.type===ro?(D.map.depthTexture.compareFunction=w?iu:nu,D.map.depthTexture.minFilter=Bi,D.map.depthTexture.magFilter=Bi):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=yi,D.map.depthTexture.magFilter=yi);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let U=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();J.isPointLight!==!0&&D.updateMatrices(J,E);let k=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:E.layers;for(let nt=0;nt<U;nt++){let wt=D.getCamera(nt);if(J.isPointLight){let it=D.camera,Ct=D.matrix,Et=J.distance||it.far;Et!==it.far&&(it.far=Et,it.updateProjectionMatrix()),gc.setFromMatrixPosition(J.matrixWorld),it.position.copy(gc),_u.copy(it.position),_u.add(Q2[nt]),it.up.copy(t_[nt]),it.lookAt(_u),it.updateMatrixWorld(),Ct.makeTranslation(-gc.x,-gc.y,-gc.z),qp.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),D._frustum.setFromProjectionMatrix(qp,it.coordinateSystem,it.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(D.map),i.clear());let it=D.getViewport(nt);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),G.viewport(o)}n=D.getFrustum(nt),R(M,E,wt,J,k,this.type)}D.isPointLightShadow!==!0&&this.type===ta&&b(D,E),D.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(et,$,W)};function b(L,M){let E=t.update(x);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,u.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),L.mapPass===null?L.mapPass=new ts(s.x,s.y,{format:Vr,type:As}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),f.uniforms.shadow_pass.value=L.map.depthTexture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(M,null,E,f,x,null),u.uniforms.shadow_pass.value=L.mapPass.texture,u.uniforms.resolution.value.set(L.map.width,L.map.height),u.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(M,null,E,u,x,null)}function O(L,M,E,et){let $=null,W=E.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(W!==void 0)$=W;else if($=E.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let G=$.uuid,X=M.uuid,y=c[G];y===void 0&&(y={},c[G]=y);let C=y[X];C===void 0&&(C=$.clone(),y[X]=C,M.addEventListener("dispose",z)),$=C}if($.visible=M.visible,$.wireframe=M.wireframe,et===ta?$.side=M.shadowSide!==null?M.shadowSide:M.side:$.side=M.shadowSide!==null?M.shadowSide:p[M.side],$.alphaMap=M.alphaMap,$.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,$.map=M.map,$.clipShadows=M.clipShadows,$.clippingPlanes=M.clippingPlanes,$.clipIntersection=M.clipIntersection,$.displacementMap=M.displacementMap,$.displacementScale=M.displacementScale,$.displacementBias=M.displacementBias,$.wireframeLinewidth=M.wireframeLinewidth,$.linewidth=M.linewidth,E.isPointLight===!0&&$.isMeshDistanceMaterial===!0){let G=i.properties.get($);G.light=E}return $}function R(L,M,E,et,$,W){if(L.visible===!1)return;if(L.layers.test($)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&W===ta)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,L.matrixWorld);let y=t.update(L),C=L.material;if(Array.isArray(C)){let J=y.groups;for(let D=0,B=J.length;D<B;D++){let w=J[D],U=C[w.materialIndex];if(U&&U.visible){let k=O(L,U,et,W);L.onBeforeShadow(i,L,M,E,y,k,w),i.renderBufferDirect(E,null,y,k,L,w),L.onAfterShadow(i,L,M,E,y,k,w)}}}else if(C.visible){let J=O(L,C,et,W);L.onBeforeShadow(i,L,M,E,y,J,null),i.renderBufferDirect(E,null,y,J,L,null),L.onAfterShadow(i,L,M,E,y,J,null)}}let X=L.children;for(let y=0,C=X.length;y<C;y++)R(X[y],M,E,et,$,W)}function z(L){L.target.removeEventListener("dispose",z);for(let E in c){let et=c[E],$=L.target.uuid;$ in et&&(et[$].dispose(),delete et[$])}}}function n_(i,t){function e(){let K=!1,Rt=new Wn,ne=null,Me=new Wn(0,0,0,0);return{setMask:function(me){ne!==me&&!K&&(i.colorMask(me,me,me,me),ne=me)},setLocked:function(me){K=me},setClear:function(me,ye,ge,ln,ue){ue===!0&&(me*=ln,ye*=ln,ge*=ln),Rt.set(me,ye,ge,ln),Me.equals(Rt)===!1&&(i.clearColor(me,ye,ge,ln),Me.copy(Rt))},reset:function(){K=!1,ne=null,Me.set(-1,0,0,0)}}}function n(){let K=!1,Rt=!1,ne=null,Me=null,me=null;return{setReversed:function(ye){if(Rt!==ye){let ge=t.get("EXT_clip_control");ye?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),Rt=ye;let ln=me;me=null,this.setClear(ln)}},getReversed:function(){return Rt},setTest:function(ye){ye?Xt(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(ye){ne!==ye&&!K&&(i.depthMask(ye),ne=ye)},setFunc:function(ye){if(Rt&&(ye=vp[ye]),Me!==ye){switch(ye){case ll:i.depthFunc(i.NEVER);break;case hl:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case zo:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case dl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=ye}},setLocked:function(ye){K=ye},setClear:function(ye){me!==ye&&(me=ye,Rt&&(ye=1-ye),i.clearDepth(ye))},reset:function(){K=!1,ne=null,Me=null,me=null,Rt=!1}}}function s(){let K=!1,Rt=null,ne=null,Me=null,me=null,ye=null,ge=null,ln=null,ue=null;return{setTest:function(Xe){K||(Xe?Xt(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(Xe){Rt!==Xe&&!K&&(i.stencilMask(Xe),Rt=Xe)},setFunc:function(Xe,on,Re){(ne!==Xe||Me!==on||me!==Re)&&(i.stencilFunc(Xe,on,Re),ne=Xe,Me=on,me=Re)},setOp:function(Xe,on,Re){(ye!==Xe||ge!==on||ln!==Re)&&(i.stencilOp(Xe,on,Re),ye=Xe,ge=on,ln=Re)},setLocked:function(Xe){K=Xe},setClear:function(Xe){ue!==Xe&&(i.clearStencil(Xe),ue=Xe)},reset:function(){K=!1,Rt=null,ne=null,Me=null,me=null,ye=null,ge=null,ln=null,ue=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},p={},f={},u=new WeakMap,m=[],x=null,d=!1,g=null,b=null,O=null,R=null,z=null,L=null,M=null,E=new Ye(0,0,0),et=0,$=!1,W=null,G=null,X=null,y=null,C=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,B=0,w=i.getParameter(i.VERSION);w.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(w)[1]),D=B>=1):w.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(w)[1]),D=B>=2);let U=null,k={},nt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),it=new Wn().fromArray(nt),Ct=new Wn().fromArray(wt);function Et(K,Rt,ne,Me){let me=new Uint8Array(4),ye=i.createTexture();i.bindTexture(K,ye),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<ne;ge++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(Rt+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ye}let Ut={};Ut[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Xt(i.DEPTH_TEST),o.setFunc(zo),Dt(!1),Ft(Of),Xt(i.CULL_FACE),Gt(oo);function Xt(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function at(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function zt(K,Rt){return f[K]!==Rt?(i.bindFramebuffer(K,Rt),f[K]=Rt,K===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Rt),K===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function q(K,Rt){let ne=m,Me=!1;if(K){ne=u.get(Rt),ne===void 0&&(ne=[],u.set(Rt,ne));let me=K.textures;if(ne.length!==me.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,ge=me.length;ye<ge;ye++)ne[ye]=i.COLOR_ATTACHMENT0+ye;ne.length=me.length,Me=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,Me=!0);Me&&i.drawBuffers(ne)}function H(K){return x!==K?(i.useProgram(K),x=K,!0):!1}let st={[ao]:i.FUNC_ADD,[Vd]:i.FUNC_SUBTRACT,[Hd]:i.FUNC_REVERSE_SUBTRACT};st[Wd]=i.MIN,st[Xd]=i.MAX;let pt={[qd]:i.ZERO,[Yd]:i.ONE,[Zd]:i.SRC_COLOR,[zf]:i.SRC_ALPHA,[tp]:i.SRC_ALPHA_SATURATE,[Kd]:i.DST_COLOR,[$d]:i.DST_ALPHA,[Jd]:i.ONE_MINUS_SRC_COLOR,[Gf]:i.ONE_MINUS_SRC_ALPHA,[Qd]:i.ONE_MINUS_DST_COLOR,[jd]:i.ONE_MINUS_DST_ALPHA,[ep]:i.CONSTANT_COLOR,[np]:i.ONE_MINUS_CONSTANT_COLOR,[ip]:i.CONSTANT_ALPHA,[sp]:i.ONE_MINUS_CONSTANT_ALPHA};function Gt(K,Rt,ne,Me,me,ye,ge,ln,ue,Xe){if(K===oo){d===!0&&(at(i.BLEND),d=!1);return}if(d===!1&&(Xt(i.BLEND),d=!0),K!==Gd){if(K!==g||Xe!==$){if((b!==ao||z!==ao)&&(i.blendEquation(i.FUNC_ADD),b=ao,z=ao),Xe)switch(K){case ea:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gr:i.blendFunc(i.ONE,i.ONE);break;case Bf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:en("WebGLState: Invalid blending: ",K);break}else switch(K){case ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bf:en("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kf:en("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:en("WebGLState: Invalid blending: ",K);break}O=null,R=null,L=null,M=null,E.set(0,0,0),et=0,g=K,$=Xe}return}me=me||Rt,ye=ye||ne,ge=ge||Me,(Rt!==b||me!==z)&&(i.blendEquationSeparate(st[Rt],st[me]),b=Rt,z=me),(ne!==O||Me!==R||ye!==L||ge!==M)&&(i.blendFuncSeparate(pt[ne],pt[Me],pt[ye],pt[ge]),O=ne,R=Me,L=ye,M=ge),(ln.equals(E)===!1||ue!==et)&&(i.blendColor(ln.r,ln.g,ln.b,ue),E.copy(ln),et=ue),g=K,$=!1}function It(K,Rt){K.side===Gi?at(i.CULL_FACE):Xt(i.CULL_FACE);let ne=K.side===Ai;Rt&&(ne=!ne),Dt(ne),K.blending===ea&&K.transparent===!1?Gt(oo):Gt(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let Me=K.stencilWrite;a.setTest(Me),Me&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),yt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?Xt(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(K){W!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),W=K)}function Ft(K){K!==Bd?(Xt(i.CULL_FACE),K!==G&&(K===Of?i.cullFace(i.BACK):K===kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),G=K}function ct(K){K!==X&&(D&&i.lineWidth(K),X=K)}function yt(K,Rt,ne){K?(Xt(i.POLYGON_OFFSET_FILL),(y!==Rt||C!==ne)&&(y=Rt,C=ne,o.getReversed()&&(Rt=-Rt,ne=-ne),i.polygonOffset(Rt,ne))):at(i.POLYGON_OFFSET_FILL)}function ie(K){K?Xt(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function _t(K){K===void 0&&(K=i.TEXTURE0+J-1),U!==K&&(i.activeTexture(K),U=K)}function Lt(K,Rt,ne){ne===void 0&&(U===null?ne=i.TEXTURE0+J-1:ne=U);let Me=k[ne];Me===void 0&&(Me={type:void 0,texture:void 0},k[ne]=Me),(Me.type!==K||Me.texture!==Rt)&&(U!==ne&&(i.activeTexture(ne),U=ne),i.bindTexture(K,Rt||Ut[K]),Me.type=K,Me.texture=Rt)}function Z(){let K=k[U];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(K){en("WebGLState:",K)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(K){en("WebGLState:",K)}}function de(){try{i.texSubImage2D(...arguments)}catch(K){en("WebGLState:",K)}}function se(){try{i.texSubImage3D(...arguments)}catch(K){en("WebGLState:",K)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(K){en("WebGLState:",K)}}function xe(){try{i.compressedTexSubImage3D(...arguments)}catch(K){en("WebGLState:",K)}}function Ne(){try{i.texStorage2D(...arguments)}catch(K){en("WebGLState:",K)}}function Y(){try{i.texStorage3D(...arguments)}catch(K){en("WebGLState:",K)}}function A(){try{i.texImage2D(...arguments)}catch(K){en("WebGLState:",K)}}function At(){try{i.texImage3D(...arguments)}catch(K){en("WebGLState:",K)}}function ae(K){return p[K]!==void 0?p[K]:i.getParameter(K)}function te(K,Rt){p[K]!==Rt&&(i.pixelStorei(K,Rt),p[K]=Rt)}function _e(K){it.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),it.copy(K))}function le(K){Ct.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),Ct.copy(K))}function ee(K,Rt){let ne=c.get(Rt);ne===void 0&&(ne=new WeakMap,c.set(Rt,ne));let Me=ne.get(K);Me===void 0&&(Me=i.getUniformBlockIndex(Rt,K.name),i.uniformBlockBinding(Rt,Me,Me),ne.set(K,Me))}function oe(K,Rt,ne){let me=c.get(Rt).get(K);l[me]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ne),l[me]=ne)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},U=null,k={},f={},l={},u=new WeakMap,m=[],x=null,d=!1,g=null,b=null,O=null,R=null,z=null,L=null,M=null,E=new Ye(0,0,0),et=0,$=!1,W=null,G=null,X=null,y=null,C=null,it.set(0,0,i.canvas.width,i.canvas.height),Ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Xt,disable:at,bindFramebuffer:zt,drawBuffers:q,useProgram:H,setBlending:Gt,setMaterial:It,setFlipSided:Dt,setCullFace:Ft,setLineWidth:ct,setPolygonOffset:yt,setScissorTest:ie,activeTexture:_t,bindTexture:Lt,unbindTexture:Z,compressedTexImage2D:fe,compressedTexImage3D:Te,texImage2D:A,texImage3D:At,pixelStorei:te,getParameter:ae,updateUBOMapping:ee,uniformBlockBinding:oe,texStorage2D:Ne,texStorage3D:Y,texSubImage2D:de,texSubImage3D:se,compressedTexSubImage2D:Ce,compressedTexSubImage3D:xe,scissor:_e,viewport:le,reset:ut}}function i_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mn,h=new WeakMap,p=new Set,f,u=new WeakMap,m=new Set,x=new FinalizationRegistry(Y=>m.delete(Y)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(Y,A){return d?new OffscreenCanvas(Y,A):za("canvas")}function b(Y,A,At){let ae=1,te=Ne(Y);if((te.width>At||te.height>At)&&(ae=At/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let _e=Math.floor(ae*te.width),le=Math.floor(ae*te.height);f===void 0&&(f=g(_e,le));let ee=A?g(_e,le):f;return ee.width=_e,ee.height=le,ee.getContext("2d").drawImage(Y,0,0,_e,le),$e("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+_e+"x"+le+")."),ee}else return"data"in Y&&$e("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),Y;return Y}function O(Y){return Y.generateMipmaps}function R(Y){i.generateMipmap(Y)}function z(Y){return Y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?i.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(Y,A,At,ae,te,_e=!1){if(Y!==null){if(i[Y]!==void 0)return i[Y];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let le;ae&&(le=t.get("EXT_texture_norm16"),le||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=A;if(A===i.RED&&(At===i.FLOAT&&(ee=i.R32F),At===i.HALF_FLOAT&&(ee=i.R16F),At===i.UNSIGNED_BYTE&&(ee=i.R8),At===i.UNSIGNED_SHORT&&le&&(ee=le.R16_EXT),At===i.SHORT&&le&&(ee=le.R16_SNORM_EXT)),A===i.RED_INTEGER&&(At===i.UNSIGNED_BYTE&&(ee=i.R8UI),At===i.UNSIGNED_SHORT&&(ee=i.R16UI),At===i.UNSIGNED_INT&&(ee=i.R32UI),At===i.BYTE&&(ee=i.R8I),At===i.SHORT&&(ee=i.R16I),At===i.INT&&(ee=i.R32I)),A===i.RG&&(At===i.FLOAT&&(ee=i.RG32F),At===i.HALF_FLOAT&&(ee=i.RG16F),At===i.UNSIGNED_BYTE&&(ee=i.RG8),At===i.UNSIGNED_SHORT&&le&&(ee=le.RG16_EXT),At===i.SHORT&&le&&(ee=le.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(At===i.UNSIGNED_BYTE&&(ee=i.RG8UI),At===i.UNSIGNED_SHORT&&(ee=i.RG16UI),At===i.UNSIGNED_INT&&(ee=i.RG32UI),At===i.BYTE&&(ee=i.RG8I),At===i.SHORT&&(ee=i.RG16I),At===i.INT&&(ee=i.RG32I)),A===i.RGB_INTEGER&&(At===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),At===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),At===i.UNSIGNED_INT&&(ee=i.RGB32UI),At===i.BYTE&&(ee=i.RGB8I),At===i.SHORT&&(ee=i.RGB16I),At===i.INT&&(ee=i.RGB32I)),A===i.RGBA_INTEGER&&(At===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),At===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),At===i.UNSIGNED_INT&&(ee=i.RGBA32UI),At===i.BYTE&&(ee=i.RGBA8I),At===i.SHORT&&(ee=i.RGBA16I),At===i.INT&&(ee=i.RGBA32I)),A===i.RGB&&(At===i.UNSIGNED_SHORT&&le&&(ee=le.RGB16_EXT),At===i.SHORT&&le&&(ee=le.RGB16_SNORM_EXT),At===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),At===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),A===i.RGBA){let oe=_e?ka:vn.getTransfer(te);At===i.FLOAT&&(ee=i.RGBA32F),At===i.HALF_FLOAT&&(ee=i.RGBA16F),At===i.UNSIGNED_BYTE&&(ee=oe===In?i.SRGB8_ALPHA8:i.RGBA8),At===i.UNSIGNED_SHORT&&le&&(ee=le.RGBA16_EXT),At===i.SHORT&&le&&(ee=le.RGBA16_SNORM_EXT),At===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),At===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ee}function M(Y,A){let At;return Y?A===null||A===ws||A===lo?At=i.DEPTH24_STENCIL8:A===us?At=i.DEPTH32F_STENCIL8:A===sa&&(At=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ws||A===lo?At=i.DEPTH_COMPONENT24:A===us?At=i.DEPTH_COMPONENT32F:A===sa&&(At=i.DEPTH_COMPONENT16),At}function E(Y,A){return O(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==yi&&Y.minFilter!==Bi?Math.log2(Math.max(A.width,A.height))+1:Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?A.mipmaps.length:1}function et(Y){let A=new WeakRef(Y);n.get(Y).__ref=A,m.add(A),x.register(Y,A,A)}function $(Y){let A=n.get(Y).__ref;A!==void 0&&(m.delete(A),x.unregister(A))}function W(Y){X(Y.target)}function G(Y){y(Y.target)}function X(Y){Y.removeEventListener("dispose",W),$(Y),J(Y),Y.isVideoTexture&&h.delete(Y),Y.isHTMLTexture&&p.delete(Y)}function y(Y){Y.removeEventListener("dispose",G),$(Y),B(Y)}function C(){for(let Y of m){let A=Y.deref();A!==void 0&&(A.isRenderTarget===!0?y(A):X(A))}m.clear(),p.clear()}function J(Y){let A=n.get(Y);if(A.__webglInit===void 0)return;let At=Y.source,ae=u.get(At);if(ae){let te=ae[A.__cacheKey];te.usedTimes--,te.usedTimes===0&&D(Y),Object.keys(ae).length===0&&u.delete(At)}n.remove(Y)}function D(Y){let A=n.get(Y);i.deleteTexture(A.__webglTexture);let At=Y.source,ae=u.get(At);delete ae[A.__cacheKey],o.memory.textures--}function B(Y){let A=n.get(Y);A.__depthDisposeCallback&&A.__depthDisposeCallback();let At=Y.depthTexture;if(At&&At.renderTarget===Y&&X(At),Y.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let _e=0;_e<A.__webglFramebuffer[te].length;_e++)i.deleteFramebuffer(A.__webglFramebuffer[te][_e]);else i.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)i.deleteFramebuffer(A.__webglFramebuffer[te]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ae=Y.textures;for(let te=0,_e=ae.length;te<_e;te++){let le=n.get(ae[te]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(ae[te])}n.remove(Y)}let w=0;function U(){w=0}function k(){return w}function nt(Y){w=Y}function wt(){let Y=w;return Y>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(Y+1)+" texture units while this GPU supports only "+s.maxTextures),w+=1,Y}function it(Y){let A=[];return A.push(Y.wrapS),A.push(Y.wrapT),A.push(Y.wrapR||0),A.push(Y.magFilter),A.push(Y.minFilter),A.push(Y.anisotropy),A.push(Y.internalFormat),A.push(Y.format),A.push(Y.type),A.push(Y.generateMipmaps),A.push(Y.mipmapsAutoUpdate),A.push(Y.premultiplyAlpha),A.push(Y.flipY),A.push(Y.unpackAlignment),A.push(Y.colorSpace),A.join()}function Ct(Y,A){let At=n.get(Y);if(Y.isVideoTexture&&Ce(Y),Y.isRenderTargetTexture===!1&&Y.isExternalTexture!==!0&&Y.version>0&&At.__version!==Y.version){let ae=Y.image;if(ae===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{It(At,Y,A);return}}else Y.isExternalTexture&&(At.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,At.__webglTexture,i.TEXTURE0+A)}function Et(Y,A){let At=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&At.__version!==Y.version){It(At,Y,A);return}else Y.isExternalTexture&&(At.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,At.__webglTexture,i.TEXTURE0+A)}function Ut(Y,A){let At=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&At.__version!==Y.version){It(At,Y,A);return}e.bindTexture(i.TEXTURE_3D,At.__webglTexture,i.TEXTURE0+A)}function Xt(Y,A){let At=n.get(Y);if(Y.version>0&&At.__version!==Y.version){Dt(At,Y,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,At.__webglTexture,i.TEXTURE0+A)}let at={[Go]:i.REPEAT,[Bs]:i.CLAMP_TO_EDGE,[gl]:i.MIRRORED_REPEAT},zt={[yi]:i.NEAREST,[ap]:i.NEAREST_MIPMAP_NEAREST,[ac]:i.NEAREST_MIPMAP_LINEAR,[Bi]:i.LINEAR,[Vl]:i.LINEAR_MIPMAP_NEAREST,[dr]:i.LINEAR_MIPMAP_LINEAR},q={[fp]:i.NEVER,[su]:i.ALWAYS,[up]:i.LESS,[nu]:i.LEQUAL,[dp]:i.EQUAL,[iu]:i.GEQUAL,[pp]:i.GREATER,[mp]:i.NOTEQUAL};function H(Y,A){if(A.type===us&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Bi||A.magFilter===Vl||A.magFilter===ac||A.magFilter===dr||A.minFilter===Bi||A.minFilter===Vl||A.minFilter===ac||A.minFilter===dr)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Y,i.TEXTURE_WRAP_S,at[A.wrapS]),i.texParameteri(Y,i.TEXTURE_WRAP_T,at[A.wrapT]),(Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Y,i.TEXTURE_WRAP_R,at[A.wrapR]),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,zt[A.magFilter]),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,zt[A.minFilter]),A.compareFunction&&(i.texParameteri(Y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Y,i.TEXTURE_COMPARE_FUNC,q[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===yi||A.minFilter!==ac&&A.minFilter!==dr||A.type===us&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let At=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Y,At.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function st(Y,A){let At=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,A.addEventListener("dispose",W),et(A));let ae=A.source,te=u.get(ae);te===void 0&&(te={},u.set(ae,te));let _e=it(A);if(_e!==Y.__cacheKey){te[_e]===void 0&&(te[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,At=!0),te[_e].usedTimes++;let le=te[Y.__cacheKey];le!==void 0&&(te[Y.__cacheKey].usedTimes--,le.usedTimes===0&&D(A)),Y.__cacheKey=_e,Y.__webglTexture=te[_e].texture}return At}function pt(Y,A,At){return Math.floor(Math.floor(Y/At)/A)}function Gt(Y,A,At,ae){let _e=Y.updateRanges;if(_e.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,At,ae,A.data);else{_e.sort((K,Rt)=>K.start-Rt.start);let le=0;for(let K=1;K<_e.length;K++){let Rt=_e[le],ne=_e[K],Me=Rt.start+Rt.count,me=pt(ne.start,A.width,4),ye=pt(Rt.start,A.width,4);ne.start<=Me+1&&me===ye&&pt(ne.start+ne.count-1,A.width,4)===me?Rt.count=Math.max(Rt.count,ne.start+ne.count-Rt.start):(++le,_e[le]=ne)}_e.length=le+1;let ee=e.getParameter(i.UNPACK_ROW_LENGTH),oe=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let K=0,Rt=_e.length;K<Rt;K++){let ne=_e[K],Me=Math.floor(ne.start/4),me=Math.ceil(ne.count/4),ye=Me%A.width,ge=Math.floor(Me/A.width),ln=me,ue=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),e.pixelStorei(i.UNPACK_SKIP_ROWS,ge),e.texSubImage2D(i.TEXTURE_2D,0,ye,ge,ln,ue,At,ae,A.data)}Y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ee),e.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function It(Y,A,At){let ae=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ae=i.TEXTURE_3D);let te=st(Y,A),_e=A.source;e.bindTexture(ae,Y.__webglTexture,i.TEXTURE0+At);let le=n.get(_e);if(_e.version!==le.__version||te===!0){if(e.activeTexture(i.TEXTURE0+At),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ue=vn.getPrimaries(vn.workingColorSpace),Xe=A.colorSpace===mr?null:vn.getPrimaries(A.colorSpace),on=A.colorSpace===mr||ue===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,on)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let oe=b(A.image,!1,s.maxTextureSize);oe=xe(A,oe);let ut=r.convert(A.format,A.colorSpace),K=r.convert(A.type),Rt=L(A.internalFormat,ut,K,A.normalized,A.colorSpace,A.isVideoTexture);H(ae,A);let ne,Me=A.mipmaps,me=A.isVideoTexture!==!0,ye=le.__version===void 0||te===!0,ge=_e.dataReady,ln=E(A,oe);if(A.isDepthTexture)Rt=M(A.format===pr,A.type),ye&&(me?e.texStorage2D(i.TEXTURE_2D,1,Rt,oe.width,oe.height):e.texImage2D(i.TEXTURE_2D,0,Rt,oe.width,oe.height,0,ut,K,null));else if(A.isDataTexture)if(Me.length>0){me&&ye&&e.texStorage2D(i.TEXTURE_2D,ln,Rt,Me[0].width,Me[0].height);for(let ue=0,Xe=Me.length;ue<Xe;ue++)ne=Me[ue],me?ge&&e.texSubImage2D(i.TEXTURE_2D,ue,0,0,ne.width,ne.height,ut,K,ne.data):e.texImage2D(i.TEXTURE_2D,ue,Rt,ne.width,ne.height,0,ut,K,ne.data);A.generateMipmaps=!1}else me?(ye&&e.texStorage2D(i.TEXTURE_2D,ln,Rt,oe.width,oe.height),ge&&Gt(A,oe,ut,K)):e.texImage2D(i.TEXTURE_2D,0,Rt,oe.width,oe.height,0,ut,K,oe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){me&&ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ln,Rt,Me[0].width,Me[0].height,oe.depth);for(let ue=0,Xe=Me.length;ue<Xe;ue++)if(ne=Me[ue],A.format!==Ts)if(ut!==null)if(me){if(ge)if(A.layerUpdates.size>0){let on=fu(ne.width,ne.height,A.format,A.type);for(let Re of A.layerUpdates){let Tn=ne.data.subarray(Re*on/ne.data.BYTES_PER_ELEMENT,(Re+1)*on/ne.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Re,ne.width,ne.height,1,ut,Tn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,oe.depth,ut,ne.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,Rt,ne.width,ne.height,oe.depth,0,ne.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?ge&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,oe.depth,ut,K,ne.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ue,Rt,ne.width,ne.height,oe.depth,0,ut,K,ne.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{me&&ye&&e.texStorage2D(i.TEXTURE_2D,ln,Rt,Me[0].width,Me[0].height);for(let ue=0,Xe=Me.length;ue<Xe;ue++)ne=Me[ue],A.format!==Ts?ut!==null?me?ge&&e.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ne.width,ne.height,ut,ne.data):e.compressedTexImage2D(i.TEXTURE_2D,ue,Rt,ne.width,ne.height,0,ne.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?ge&&e.texSubImage2D(i.TEXTURE_2D,ue,0,0,ne.width,ne.height,ut,K,ne.data):e.texImage2D(i.TEXTURE_2D,ue,Rt,ne.width,ne.height,0,ut,K,ne.data)}else if(A.isDataArrayTexture)if(me){if(ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ln,Rt,oe.width,oe.height,oe.depth),ge)if(A.layerUpdates.size>0){let ue=fu(oe.width,oe.height,A.format,A.type);for(let Xe of A.layerUpdates){let on=oe.data.subarray(Xe*ue/oe.data.BYTES_PER_ELEMENT,(Xe+1)*ue/oe.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,oe.width,oe.height,1,ut,K,on)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ut,K,oe.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,oe.width,oe.height,oe.depth,0,ut,K,oe.data);else if(A.isData3DTexture)me?(ye&&e.texStorage3D(i.TEXTURE_3D,ln,Rt,oe.width,oe.height,oe.depth),ge&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ut,K,oe.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,oe.width,oe.height,oe.depth,0,ut,K,oe.data);else if(A.isFramebufferTexture){if(ye)if(me)e.texStorage2D(i.TEXTURE_2D,ln,Rt,oe.width,oe.height);else{let ue=oe.width,Xe=oe.height;for(let on=0;on<ln;on++)e.texImage2D(i.TEXTURE_2D,on,Rt,ue,Xe,0,ut,K,null),ue>>=1,Xe>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),oe.parentNode!==ue){ue.appendChild(oe),p.add(A),ue.onpaint=Xe=>{let on=Xe.changedElements;for(let Re of p)on.includes(Re.image)&&(Re.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let on=i.RGBA,Re=i.RGBA,Tn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,on,Re,Tn,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(me&&ye){let ue=Ne(Me[0]);e.texStorage2D(i.TEXTURE_2D,ln,Rt,ue.width,ue.height)}for(let ue=0,Xe=Me.length;ue<Xe;ue++)ne=Me[ue],me?ge&&e.texSubImage2D(i.TEXTURE_2D,ue,0,0,ut,K,ne):e.texImage2D(i.TEXTURE_2D,ue,Rt,ut,K,ne);A.generateMipmaps=!1}else if(me){if(ye){let ue=Ne(oe);e.texStorage2D(i.TEXTURE_2D,ln,Rt,ue.width,ue.height)}ge&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,K,oe)}else e.texImage2D(i.TEXTURE_2D,0,Rt,ut,K,oe);O(A)&&A.mipmapsAutoUpdate===!0&&R(ae),le.__version=_e.version,A.onUpdate&&A.onUpdate(A)}Y.__version=A.version}function Dt(Y,A,At){if(A.image.length!==6)return;let ae=st(Y,A),te=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+At);let _e=n.get(te);if(te.version!==_e.__version||ae===!0){e.activeTexture(i.TEXTURE0+At);let le=vn.getPrimaries(vn.workingColorSpace),ee=A.colorSpace===mr?null:vn.getPrimaries(A.colorSpace),oe=A.colorSpace===mr||le===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ut=A.isCompressedTexture||A.image[0].isCompressedTexture,K=A.image[0]&&A.image[0].isDataTexture,Rt=[];for(let Re=0;Re<6;Re++)!ut&&!K?Rt[Re]=b(A.image[Re],!0,s.maxCubemapSize):Rt[Re]=K?A.image[Re].image:A.image[Re],Rt[Re]=xe(A,Rt[Re]);let ne=Rt[0],Me=r.convert(A.format,A.colorSpace),me=r.convert(A.type),ye=L(A.internalFormat,Me,me,A.normalized,A.colorSpace),ge=A.isVideoTexture!==!0,ln=_e.__version===void 0||ae===!0,ue=te.dataReady,Xe=E(A,ne);H(i.TEXTURE_CUBE_MAP,A);let on;if(A.isDepthTexture){if(ye=M(A.format===pr,A.type),ln)if(ge)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,ne.width,ne.height);else for(let Re=0;Re<6;Re++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,ye,ne.width,ne.height,0,Me,me,null)}else if(ut){ge&&ln&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,ye,ne.width,ne.height);for(let Re=0;Re<6;Re++){on=Rt[Re].mipmaps;for(let Tn=0;Tn<on.length;Tn++){let Kn=on[Tn];A.format!==Ts?Me!==null?ge?ue&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tn,0,0,Kn.width,Kn.height,Me,Kn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tn,ye,Kn.width,Kn.height,0,Kn.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ue&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tn,0,0,Kn.width,Kn.height,Me,me,Kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tn,ye,Kn.width,Kn.height,0,Me,me,Kn.data)}}}else{if(on=A.mipmaps,ge&&ln){on.length>0&&Xe++;let Re=Ne(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,ye,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(K){ge?ue&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Rt[Re].width,Rt[Re].height,Me,me,Rt[Re].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,ye,Rt[Re].width,Rt[Re].height,0,Me,me,Rt[Re].data);for(let Tn=0;Tn<on.length;Tn++){let Ge=on[Tn].image[Re].image;ge?ue&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tn+1,0,0,Ge.width,Ge.height,Me,me,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tn+1,ye,Ge.width,Ge.height,0,Me,me,Ge.data)}}else{ge?ue&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Me,me,Rt[Re]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,ye,Me,me,Rt[Re]);for(let Tn=0;Tn<on.length;Tn++){let Kn=on[Tn];ge?ue&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tn+1,0,0,Me,me,Kn.image[Re]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tn+1,ye,Me,me,Kn.image[Re])}}}O(A)&&A.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),_e.__version=te.version,A.onUpdate&&A.onUpdate(A)}Y.__version=A.version}function Ft(Y,A,At,ae,te,_e){let le=r.convert(At.format,At.colorSpace),ee=r.convert(At.type),oe=L(At.internalFormat,le,ee,At.normalized,At.colorSpace),ut=n.get(A),K=n.get(At);if(K.__renderTarget=A,!ut.__hasExternalTextures){let Rt=Math.max(1,A.width>>_e),ne=Math.max(1,A.height>>_e);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?e.texImage3D(te,_e,oe,Rt,ne,A.depth,0,le,ee,null):e.texImage2D(te,_e,oe,Rt,ne,0,le,ee,null)}e.bindFramebuffer(i.FRAMEBUFFER,Y),se(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,te,K.__webglTexture,0,de(A)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,te,K.__webglTexture,_e),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(Y,A,At){if(i.bindRenderbuffer(i.RENDERBUFFER,Y),A.depthBuffer){let ae=A.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,_e=M(A.stencilBuffer,te),le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(A),_e,A.width,A.height):At?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(A),_e,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,_e,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Y)}else{let ae=A.textures;for(let te=0;te<ae.length;te++){let _e=ae[te],le=r.convert(_e.format,_e.colorSpace),ee=r.convert(_e.type),oe=L(_e.internalFormat,le,ee,_e.normalized,_e.colorSpace);se(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(A),oe,A.width,A.height):At?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(A),oe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,oe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(Y,A,At){let ae=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Y),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(A.depthTexture);te.__renderTarget=A;let _e=ae?A.depthTexture.image[0]:A.depthTexture.image;(!te.__webglTexture||_e.width!==A.width||_e.height!==A.height)&&(_e.width=A.width,_e.height=A.height,A.depthTexture.needsUpdate=!0),ae?Xt(A.depthTexture,0):Ct(A.depthTexture,0);let le=te.__webglTexture,ee=de(A),oe=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+At:i.TEXTURE_2D,ut=A.depthTexture.format===pr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===hr)se(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,oe,le,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ut,oe,le,0);else if(A.depthTexture.format===pr)se(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,oe,le,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ut,oe,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(Y){let A=n.get(Y),At=Y.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==Y.depthTexture){let ae=Y.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ae){let te=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),A.__depthDisposeCallback=te}A.__boundDepthTexture=ae}if(Y.depthTexture&&!A.__autoAllocateDepthBuffer)if(At)for(let ae=0;ae<6;ae++)yt(A.__webglFramebuffer[ae],Y,ae);else Y.texture.mipmaps.length>0?yt(A.__webglFramebuffer[0],Y,0):yt(A.__webglFramebuffer,Y,0);else if(At){A.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ae]),A.__webglDepthbuffer[ae]===void 0)A.__webglDepthbuffer[ae]=i.createRenderbuffer(),ct(A.__webglDepthbuffer[ae],Y,!1);else{let te=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,_e)}}else if(Y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ct(A.__webglDepthbuffer,Y,!1);else{let te=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,_e)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(Y,A,At){let ae=n.get(Y);A!==void 0&&Ft(ae.__webglFramebuffer,Y,Y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),At!==void 0&&ie(Y)}function Lt(Y){let A=Y.texture,At=n.get(Y),ae=n.get(A);Y.addEventListener("dispose",G),et(Y);let te=Y.textures,_e=Y.isWebGLCubeRenderTarget===!0,le=te.length>1;if(le||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=A.version,o.memory.textures++),_e){At.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(A.mipmaps.length>0){At.__webglFramebuffer[ee]=[];for(let oe=0;oe<A.mipmaps.length;oe++)At.__webglFramebuffer[ee][oe]=i.createFramebuffer()}else At.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(A.mipmaps.length>0){At.__webglFramebuffer=[];for(let ee=0;ee<A.mipmaps.length;ee++)At.__webglFramebuffer[ee]=i.createFramebuffer()}else At.__webglFramebuffer=i.createFramebuffer();if(le)for(let ee=0,oe=te.length;ee<oe;ee++){let ut=n.get(te[ee]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(Y.samples>0&&se(Y)===!1){At.__webglMultisampledFramebuffer=i.createFramebuffer(),At.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer);for(let ee=0;ee<te.length;ee++){let oe=te[ee];At.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,At.__webglColorRenderbuffer[ee]);let ut=r.convert(oe.format,oe.colorSpace),K=r.convert(oe.type),Rt=L(oe.internalFormat,ut,K,oe.normalized,oe.colorSpace,Y.isXRRenderTarget===!0),ne=de(Y);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Rt,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,At.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),Y.depthBuffer&&(At.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(At.__webglDepthRenderbuffer,Y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){e.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),H(i.TEXTURE_CUBE_MAP,A);for(let ee=0;ee<6;ee++)if(A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)Ft(At.__webglFramebuffer[ee][oe],Y,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,oe);else Ft(At.__webglFramebuffer[ee],Y,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);O(A)?R(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(le){for(let ee=0,oe=te.length;ee<oe;ee++){let ut=te[ee],K=n.get(ut),Rt=i.TEXTURE_2D;(Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(Rt=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,K.__webglTexture),H(Rt,ut),Ft(At.__webglFramebuffer,Y,ut,i.COLOR_ATTACHMENT0+ee,Rt,0),O(ut)&&R(Rt)}e.unbindTexture()}else{let ee=i.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(ee=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ee,ae.__webglTexture),H(ee,A),A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)Ft(At.__webglFramebuffer[oe],Y,A,i.COLOR_ATTACHMENT0,ee,oe);else Ft(At.__webglFramebuffer,Y,A,i.COLOR_ATTACHMENT0,ee,0);O(A)?R(ee):A.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}Y.depthBuffer&&ie(Y)}function Z(Y){let A=Y.textures;for(let At=0,ae=A.length;At<ae;At++){let te=A[At];if(O(te)&&te.mipmapsAutoUpdate===!0){let _e=z(Y),le=n.get(te).__webglTexture;e.bindTexture(_e,le),R(_e),e.unbindTexture()}}}let fe=[];function Te(Y){if(Y.samples>0){if(se(Y)===!1){let A=Y.textures,At=Y.width,ae=Y.height,te=i.COLOR_BUFFER_BIT,_e=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(Y),ee=A.length>1;if(ee)for(let ut=0;ut<A.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),Y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ut=0;ut<A.length;ut++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[ut]);let K=n.get(A[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,At,ae,0,0,At,ae,te,i.NEAREST),l===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+ut),Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&fe.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ut=0;ut<A.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,le.__webglColorRenderbuffer[ut]);let K=n.get(A[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&l){let A=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function de(Y){return Math.min(s.maxSamples,Y.samples)}function se(Y){let A=n.get(Y);return Y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ce(Y){let A=o.render.frame;h.get(Y)!==A&&(h.set(Y,A),Y.update())}function xe(Y,A){let At=Y.colorSpace,ae=Y.format,te=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||At!==Ba&&At!==mr&&(vn.getTransfer(At)===In?(ae!==Ts||te!==Vi)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):en("WebGLTextures: Unsupported texture color space:",At)),A}function Ne(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(c.width=Y.naturalWidth||Y.width,c.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(c.width=Y.displayWidth,c.height=Y.displayHeight):(c.width=Y.width,c.height=Y.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=U,this.getTextureUnits=k,this.setTextureUnits=nt,this.setTexture2D=Ct,this.setTexture2DArray=Et,this.setTexture3D=Ut,this.setTextureCube=Xt,this.rebindTextures=_t,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=se,this.dispose=C}function s_(i,t){function e(n,s=mr){let r,o=vn.getTransfer(s);if(n===Vi)return i.UNSIGNED_BYTE;if(n===Wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$f)return i.BYTE;if(n===jf)return i.SHORT;if(n===sa)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===us)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===tu)return i.ALPHA;if(n===eu)return i.RGB;if(n===Ts)return i.RGBA;if(n===hr)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===ql)return i.RED;if(n===Yl)return i.RED_INTEGER;if(n===Vr)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===Jl)return i.RGBA_INTEGER;if(n===cc||n===lc||n===hc||n===fc)if(o===In)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===jl||n===Kl||n===Ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===th||n===eh||n===nh||n===ih||n===sh||n===uc||n===rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===th||n===eh)return o===In?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ih)return r.COMPRESSED_R11_EAC;if(n===sh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===uc)return r.COMPRESSED_RG11_EAC;if(n===rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oh||n===ah||n===ch||n===lh||n===hh||n===fh||n===uh||n===dh||n===ph||n===mh||n===gh||n===xh||n===_h||n===yh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ah)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ch)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ph)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_h)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vh||n===Mh||n===bh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vh)return o===In?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sh||n===wh||n===dc||n===Ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ka(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ns({vertexShader:r_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gn(new es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends ks{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,f=null,u=null,m=null,x=typeof XRWebGLBinding<"u",d=new Au,g={},b=e.getContextAttributes(),O=null,R=null,z=[],L=[],M=new Mn,E=null,et=null,$=new Ci;$.viewport=new Wn;let W=new Ci;W.viewport=new Wn;let G=[$,W],X=new Bl,y=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let Ct=z[it];return Ct===void 0&&(Ct=new Xo,z[it]=Ct),Ct.getTargetRaySpace()},this.getControllerGrip=function(it){let Ct=z[it];return Ct===void 0&&(Ct=new Xo,z[it]=Ct),Ct.getGripSpace()},this.getHand=function(it){let Ct=z[it];return Ct===void 0&&(Ct=new Xo,z[it]=Ct),Ct.getHandSpace()};function J(it){let Ct=L.indexOf(it.inputSource);if(Ct===-1)return;let Et=z[Ct];Et!==void 0&&(Et.update(it.inputSource,it.frame,c||o),Et.dispatchEvent({type:it.type,data:it.inputSource}))}function D(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",B);for(let it=0;it<z.length;it++){let Ct=L[it];Ct!==null&&(L[it]=null,z[it].disconnect(Ct))}y=null,C=null,d.reset();for(let it in g)delete g[it];if(t.setRenderTarget(O),u=null,f=null,p=null,s=null,R=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),et!==null){let it=et.camera;it.fov=et.fov,it.zoom=et.zoom,it.updateProjectionMatrix(),et=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(O=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",D),s.addEventListener("inputsourceschange",B),b.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ut=null,Xt=null;b.depth&&(Xt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=b.stencil?pr:hr,Ut=b.stencil?lo:ws);let at={colorFormat:e.RGBA8,depthFormat:Xt,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(at),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),R=new ts(f.textureWidth,f.textureHeight,{format:Ts,type:Vi,depthTexture:new fr(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),R=new ts(u.framebufferWidth,u.framebufferHeight,{format:Ts,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function B(it){for(let Ct=0;Ct<it.removed.length;Ct++){let Et=it.removed[Ct],Ut=L.indexOf(Et);Ut>=0&&(L[Ut]=null,z[Ut].disconnect(Et))}for(let Ct=0;Ct<it.added.length;Ct++){let Et=it.added[Ct],Ut=L.indexOf(Et);if(Ut===-1){for(let at=0;at<z.length;at++)if(at>=L.length){L.push(Et),Ut=at;break}else if(L[at]===null){L[at]=Et,Ut=at;break}if(Ut===-1)break}let Xt=z[Ut];Xt&&Xt.connect(Et)}}function w(it,Ct){Ct===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(Ct.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let Ct=it.near,Et=it.far;d.texture!==null&&(d.depthNear>0&&(Ct=d.depthNear),d.depthFar>0&&(Et=d.depthFar)),X.near=W.near=$.near=Ct,X.far=W.far=$.far=Et,(y!==X.near||C!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),y=X.near,C=X.far),X.layers.mask=it.layers.mask|6,$.layers.mask=X.layers.mask&-5,W.layers.mask=X.layers.mask&-3;let Ut=it.parent,Xt=X.cameras;w(X,Ut);for(let at=0;at<Xt.length;at++)w(Xt[at],Ut);X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse),et===null&&it.isPerspectiveCamera&&(et={camera:it,fov:it.fov,zoom:it.zoom}),U(it,X,Ut)};function U(it,Ct,Et){Et===null?it.matrix.copy(Ct.matrixWorld):(it.matrix.copy(Et.matrixWorld),it.matrix.invert(),it.matrix.multiply(Ct.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(Ct.projectionMatrix),it.projectionMatrixInverse.copy(Ct.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Ga*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=it)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(X)},this.getCameraTexture=function(it){return g[it]};let k=null;function nt(it,Ct){if(h=Ct.getViewerPose(c||o),m=Ct,h!==null){let Et=h.views;u!==null&&(t.setRenderTargetFramebuffer(R,u.framebuffer),t.setRenderTarget(R));let Ut=!1;Et.length!==X.cameras.length&&(X.cameras.length=0,Ut=!0);for(let q=0;q<Et.length;q++){let H=Et[q],st=null;if(u!==null)st=u.getViewport(H);else{let Gt=p.getViewSubImage(f,H);st=Gt.viewport,q===0&&(t.setRenderTargetTextures(R,Gt.colorTexture,Gt.depthStencilTexture),t.setRenderTarget(R))}let pt=G[q];pt===void 0&&(pt=new Ci,pt.layers.enable(q),pt.viewport=new Wn,G[q]=pt),pt.matrix.fromArray(H.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(H.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(st.x,st.y,st.width,st.height),q===0&&(X.matrix.copy(pt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ut===!0&&X.cameras.push(pt)}let Xt=s.enabledFeatures;if(Xt&&Xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let q=p.getDepthInformation(Et[0]);q&&q.isValid&&q.texture&&d.init(q,s.renderState)}if(Xt&&Xt.includes("camera-access")&&x){t.state.unbindTexture(),p=n.getBinding();for(let q=0;q<Et.length;q++){let H=Et[q].camera;if(H){let st=g[H];st||(st=new Ka,g[H]=st);let pt=p.getCameraImage(H);st.sourceTexture=pt}}}}for(let Et=0;Et<z.length;Et++){let Ut=L[Et],Xt=z[Et];Ut!==null&&Xt!==void 0&&Xt.update(Ut,Ct,c||o)}k&&k(it,Ct),Ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ct}),m=null}let wt=new Yp;wt.setAnimationLoop(nt),this.setAnimationLoop=function(it){k=it},this.dispose=function(){}}},a_=new An,i0=new nn;i0.set(-1,0,0,0,1,0,0,0,1);function c_(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,cu(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,b,O,R){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),p(d,g)):g.isMeshPhongMaterial?(r(d,g),h(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),f(d,g),g.isMeshPhysicalMaterial&&u(d,g,R)):g.isMeshMatcapMaterial?(r(d,g),m(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),x(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(o(d,g),g.isLineDashedMaterial&&a(d,g)):g.isPointsMaterial?l(d,g,b,O):g.isSpriteMaterial?c(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===Ai&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===Ai&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let b=t.get(g),O=b.envMap,R=b.envMapRotation;O&&(d.envMap.value=O,d.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(R)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(i0),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function o(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function a(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,b,O){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*b,d.scale.value=O*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function p(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function f(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function u(d,g,b){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ai&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,g){g.matcap&&(d.matcap.value=g.matcap)}function x(d,g){let b=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l_(i,t,e,n){let s={},r={};function o(b,O){let R=O.program;n.uniformBlockBinding(b,R,s[b.id])}function a(b,O){let R=s[b.id];R===void 0&&(m(b),R=l(b),s[b.id]=R,b.addEventListener("dispose",d));let z=O.program;n.updateUBOMapping(b,z);let L=t.render.frame;r[b.id]!==L&&(c(b),r[b.id]=L)}function l(b){let O=i.createBuffer(),R=b.__size,z=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,O),i.bufferData(i.UNIFORM_BUFFER,R,z),i.bindBuffer(i.UNIFORM_BUFFER,null),O}function c(b){let O=s[b.id],R=b.uniforms,z=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,O);for(let L=0,M=R.length;L<M;L++){let E=R[L];if(Array.isArray(E))for(let et=0,$=E.length;et<$;et++)h(E[et],L,et,z);else h(E,L,0,z)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,O,R,z){if(f(b,O,R,z)===!0){let L=b.__offset,M=b.value;if(Array.isArray(M)){let E=0;for(let et=0;et<M.length;et++){let $=M[et],W=x($,!0);p($,b.__data,E),E+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else p(M,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,L,b.__data)}}function p(b,O,R){typeof b=="number"||typeof b=="boolean"?O[R]=b:b.isMatrix3?(O[R]=b.elements[0],O[R+1]=b.elements[1],O[R+2]=b.elements[2],O[R+3]=0,O[R+4]=b.elements[3],O[R+5]=b.elements[4],O[R+6]=b.elements[5],O[R+7]=0,O[R+8]=b.elements[6],O[R+9]=b.elements[7],O[R+10]=b.elements[8],O[R+11]=0):ArrayBuffer.isView(b)?O.set(b.subarray(0,O.length-R),R):b.toArray(O,R)}function f(b,O,R,z){let L=b.value,M=O+"_"+R;if(Array.isArray(L)){z[M]===void 0&&(z[M]=[]);let E=z[M],et=!1;for(let $=0;$<L.length;$++)u(L[$],E,$)===!0&&(et=!0);return et}return u(L,z,M)}function u(b,O,R){if(O[R]===void 0)return typeof b=="number"||typeof b=="boolean"?O[R]=b:ArrayBuffer.isView(b)?O[R]=b.slice():O[R]=b.clone(),!0;{let z=O[R];if(typeof b=="number"||typeof b=="boolean"){if(z!==b)return O[R]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(z.equals(b)===!1)return z.copy(b),!0}}return!1}function m(b){let O=b.uniforms,R=0,z=16;for(let M=0,E=O.length;M<E;M++){let et=Array.isArray(O[M])?O[M]:[O[M]];for(let $=0,W=et.length;$<W;$++){let G=et[$],X=Array.isArray(G.value)?G.value:[G.value],y=Array.isArray(O[M])||Array.isArray(G.value),C=R;for(let D=0,B=X.length;D<B;D++){let w=X[D],U=x(w,y),k=R%z,nt=k%U.boundary,wt=k+nt;R+=nt,wt!==0&&z-wt<U.storage&&(R+=z-wt),D===0&&(C=R),R+=U.storage}let J=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new J((R-C)/Float32Array.BYTES_PER_ELEMENT),G.__offset=C}}let L=R%z;return L>0&&(R+=z-L),b.__size=R,b.__cache={},this}function x(b,O){let R={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(R.boundary=4,R.storage=4):b.isVector2?(R.boundary=8,R.storage=8):b.isVector3||b.isColor?(R.boundary=16,R.storage=12):b.isVector4?(R.boundary=16,R.storage=16):b.isMatrix3?(R.boundary=16,R.storage=48):b.isMatrix4?(R.boundary=16,R.storage=64):b.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(R.boundary=16,R.storage=b.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",b),O===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function d(b){let O=b.target;O.removeEventListener("dispose",d),i.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:g}}var h_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qs=null;function f_(){return qs===null&&(qs=new Za(h_,16,16,Vr,As),qs.name="DFG_LUT",qs.minFilter=Bi,qs.magFilter=Bi,qs.wrapS=Bs,qs.wrapT=Bs,qs.generateMipmaps=!1,qs.needsUpdate=!0),qs}var Ch=class{constructor(t={}){let{canvas:e=xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Vi}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=u,d=new Set([Jl,Zl,Yl]),g=new Set([Vi,ws,sa,lo,Wl,Xl]),b=new Uint32Array(4),O=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]},z=null,L=null,M=[],E=[],et=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let $=this,W=!1,G=null,X=null,y=null,C=null;this._outputColorSpace=wi;let J=0,D=0,B=null,w=-1,U=null,k=new Wn,nt=new Wn,wt=null,it=new Ye(0),Ct=0,Et=e.width,Ut=e.height,Xt=1,at=null,zt=null,q=new Wn(0,0,Et,Ut),H=new Wn(0,0,Et,Ut),st=!1,pt=new Fr,Gt=new Ml,It=!1,Dt=!1,Ft=new An,ct=new Bt,yt=new Wn,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Lt(){return B===null?Xt:1}let Z=n;function fe(N,ht){return e.getContext(N,ht)}let Te,de,se,Ce,xe,Ne,Y,A,At,ae,te,_e,le,ee,oe,ut,K,Rt,ne,Me,me,ye,ge;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xe,!1),e.addEventListener("webglcontextrestored",on,!1),e.addEventListener("webglcontextcreationerror",Re,!1),Z===null){let ht="webgl2";if(Z=fe(ht,N),Z===null)throw fe(ht)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ln()}catch(N){throw e.removeEventListener("webglcontextlost",Xe,!1),e.removeEventListener("webglcontextrestored",on,!1),e.removeEventListener("webglcontextcreationerror",Re,!1),en("WebGLRenderer: "+N.message),N}function ln(){Te=new bx(Z),Te.init(),me=new s_(Z,Te),de=new fx(Z,Te,t,me),se=new n_(Z,Te),de.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),X=Z.createFramebuffer(),y=Z.createFramebuffer(),C=Z.createFramebuffer(),Ce=new Ax(Z),xe=new V2,Ne=new i_(Z,Te,se,xe,de,me,Ce),Y=new Mx($),A=new Em(Z),ye=new lx(Z,A),At=new Sx(Z,A,Ce,ye),ae=new Ex(Z,At,A,ye,Ce),Rt=new Tx(Z,de,Ne),oe=new ux(xe),te=new G2($,Y,Te,de,ye,oe),_e=new c_($,xe),le=new W2,ee=new $2(Te),K=new cx($,Y,se,ae,m,l),ut=new e_($,ae,de),ge=new l_(Z,Ce,de,se),ne=new hx(Z,Te,Ce),Me=new wx(Z,Te,Ce),Ce.programs=te.programs,$.capabilities=de,$.extensions=Te,$.properties=xe,$.renderLists=le,$.shadowMap=ut,$.state=se,$.info=Ce}x!==Vi&&(et=new Cx(x,e.width,e.height,a,s,r));let ue=new Tu($,Z);this.xr=ue,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let N=Te.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Te.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Xt},this.setPixelRatio=function(N){N!==void 0&&(Xt=N,this.setSize(Et,Ut,!1))},this.getSize=function(N){return N.set(Et,Ut)},this.setSize=function(N,ht,Jt=!0){if(ue.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=N,Ut=ht,e.width=Math.floor(N*Xt),e.height=Math.floor(ht*Xt),Jt===!0&&(e.style.width=N+"px",e.style.height=ht+"px"),et!==null&&et.setSize(e.width,e.height),this.setViewport(0,0,N,ht)},this.getDrawingBufferSize=function(N){return N.set(Et*Xt,Ut*Xt).floor()},this.setDrawingBufferSize=function(N,ht,Jt){Et=N,Ut=ht,Xt=Jt,e.width=Math.floor(N*Jt),e.height=Math.floor(ht*Jt),this.setViewport(0,0,N,ht)},this.setEffects=function(N){if(x===Vi){en("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let ht=0;ht<N.length;ht++)if(N[ht].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}et.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(k)},this.getViewport=function(N){return N.copy(q)},this.setViewport=function(N,ht,Jt,Ot){N.isVector4?q.set(N.x,N.y,N.z,N.w):q.set(N,ht,Jt,Ot),se.viewport(k.copy(q).multiplyScalar(Lt()).round())},this.getScissor=function(N){return N.copy(H)},this.setScissor=function(N,ht,Jt,Ot){N.isVector4?H.set(N.x,N.y,N.z,N.w):H.set(N,ht,Jt,Ot),se.scissor(nt.copy(H).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(N){se.setScissorTest(st=N)},this.setOpaqueSort=function(N){at=N},this.setTransparentSort=function(N){zt=N},this.getClearColor=function(N){return N.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(N=!0,ht=!0,Jt=!0){let Ot=0;if(N){let qt=!1;if(B!==null){let be=B.texture.format;qt=d.has(be)}if(qt){let be=B.texture.type,Ue=g.has(be),Se=K.getClearColor(),Ie=K.getClearAlpha(),Be=Se.r,Qe=Se.g,hn=Se.b;Ue?(b[0]=Be,b[1]=Qe,b[2]=hn,b[3]=Ie,Z.clearBufferuiv(Z.COLOR,0,b)):(O[0]=Be,O[1]=Qe,O[2]=hn,O[3]=Ie,Z.clearBufferiv(Z.COLOR,0,O))}else Ot|=Z.COLOR_BUFFER_BIT}ht&&(Ot|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Jt&&(Ot|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Ot!==0&&Z.clear(Ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),G=N},this.dispose=function(){e.removeEventListener("webglcontextlost",Xe,!1),e.removeEventListener("webglcontextrestored",on,!1),e.removeEventListener("webglcontextcreationerror",Re,!1),K.dispose(),le.dispose(),ee.dispose(),Ne.dispose(),xe.dispose(),Y.dispose(),ae.dispose(),At.dispose(),ye.dispose(),ge.dispose(),te.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Qs),ue.removeEventListener("sessionend",ma),as.stop()};function Xe(N){N.preventDefault(),ou("WebGLRenderer: Context Lost."),W=!0}function on(){ou("WebGLRenderer: Context Restored."),W=!1;let N=Ce.autoReset,ht=ut.enabled,Jt=ut.autoUpdate,Ot=ut.needsUpdate,qt=ut.type;ln(),Ce.autoReset=N,ut.enabled=ht,ut.autoUpdate=Jt,ut.needsUpdate=Ot,ut.type=qt}function Re(N){en("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Tn(N){let ht=N.target;ht.removeEventListener("dispose",Tn),Kn(ht)}function Kn(N){Ge(N),xe.remove(N)}function Ge(N){let ht=xe.get(N).programs;ht!==void 0&&(ht.forEach(function(Jt){te.releaseProgram(Jt)}),N.isShaderMaterial&&te.releaseShaderCache(N))}this.renderBufferDirect=function(N,ht,Jt,Ot,qt,be){ht===null&&(ht=ie);let Ue=qt.isMesh&&qt.matrixWorld.determinantAffine()<0,Se=Ds(N,ht,Jt,Ot,qt);se.setMaterial(Ot,Ue);let Ie=Jt.index,Be=1;if(Ot.wireframe===!0){if(Ie=At.getWireframeAttribute(Jt),Ie===void 0)return;Be=2}let Qe=Jt.drawRange,hn=Jt.attributes.position,ve=Qe.start*Be,qe=(Qe.start+Qe.count)*Be;be!==null&&(ve=Math.max(ve,be.start*Be),qe=Math.min(qe,(be.start+be.count)*Be)),Ie!==null?(ve=Math.max(ve,0),qe=Math.min(qe,Ie.count)):hn!=null&&(ve=Math.max(ve,0),qe=Math.min(qe,hn.count));let kn=qe-ve;if(kn<0||kn===1/0)return;ye.setup(qt,Ot,Se,Jt,Ie);let Ln,Pn=ne;if(Ie!==null&&(Ln=A.get(Ie),Pn=Me,Pn.setIndex(Ln)),qt.isMesh)Ot.wireframe===!0?(se.setLineWidth(Ot.wireframeLinewidth*Lt()),Pn.setMode(Z.LINES)):Pn.setMode(Z.TRIANGLES);else if(qt.isLine){let ii=Ot.linewidth;ii===void 0&&(ii=1),se.setLineWidth(ii*Lt()),qt.isLineSegments?Pn.setMode(Z.LINES):qt.isLineLoop?Pn.setMode(Z.LINE_LOOP):Pn.setMode(Z.LINE_STRIP)}else qt.isPoints?Pn.setMode(Z.POINTS):qt.isSprite&&Pn.setMode(Z.TRIANGLES);if(qt.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))Pn.renderMultiDraw(qt._multiDrawStarts,qt._multiDrawCounts,qt._multiDrawCount);else{let ii=qt._multiDrawStarts,Oe=qt._multiDrawCounts,Qn=qt._multiDrawCount,xn=Ie?A.get(Ie).bytesPerElement:1,qi=xe.get(Ot).currentProgram.getUniforms();for(let ci=0;ci<Qn;ci++)qi.setValue(Z,"_gl_DrawID",ci),Pn.render(ii[ci]/xn,Oe[ci])}else if(qt.isInstancedMesh)Pn.renderInstances(ve,kn,qt.count);else if(Jt.isInstancedBufferGeometry){let ii=Jt._maxInstanceCount!==void 0?Jt._maxInstanceCount:1/0,Oe=Math.min(Jt.instanceCount,ii);Pn.renderInstances(ve,kn,Oe)}else Pn.render(ve,kn)};function Ps(N,ht,Jt,Ot){G!==null&&N.isNodeMaterial&&G.setObject(Ot,N),It===!0&&oe.setState(N,Jt,!1),N.transparent===!0&&N.side===Gi&&N.forceSinglePass===!1?(N.side=Ai,N.needsUpdate=!0,$n(N,ht,Ot),N.side=zr,N.needsUpdate=!0,$n(N,ht,Ot),N.side=Gi):$n(N,ht,Ot)}this.compile=function(N,ht,Jt=null){Jt===null&&(Jt=N),G!==null&&G.renderStart(N,ht,Jt),L=ee.get(Jt),L.init(ht),E.push(L),Jt.traverseVisible(function(qt){qt.isLight&&qt.layers.test(ht.layers)&&(L.pushLight(qt),qt.castShadow&&L.pushShadow(qt))}),N!==Jt&&N.traverseVisible(function(qt){qt.isLight&&qt.layers.test(ht.layers)&&(L.pushLight(qt),qt.castShadow&&L.pushShadow(qt))}),L.setupLights(),G!==null&&G.updateLights(L.state.lightsArray),Dt=this.localClippingEnabled,It=oe.init(this.clippingPlanes,Dt),It===!0&&oe.setGlobalState(this.clippingPlanes,ht),G!==null&&ut.render(L.state.shadowsArray,Jt,ht);let Ot=new Set;return N.traverse(function(qt){if(!(qt.isMesh||qt.isPoints||qt.isLine||qt.isSprite))return;let be=qt.material;if(be)if(Array.isArray(be))for(let Ue=0;Ue<be.length;Ue++){let Se=be[Ue];Ps(Se,Jt,ht,qt),Ot.add(Se)}else Ps(be,Jt,ht,qt),Ot.add(be)}),L=E.pop(),G!==null&&G.renderEnd(),Ot},this.compileAsync=function(N,ht,Jt=null){let Ot=this.compile(N,ht,Jt);return new Promise(qt=>{function be(){if(Ot.forEach(function(Ue){let Ie=xe.get(Ue).currentProgram;(Ie===void 0||Ie.isReady())&&Ot.delete(Ue)}),Ot.size===0){qt(N);return}setTimeout(be,10)}Te.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Ni=null;function Zr(N){Ni&&Ni(N)}function Qs(){as.stop()}function ma(){as.start()}let as=new Yp;as.setAnimationLoop(Zr),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(N){Ni=N,ue.setAnimationLoop(N),N===null?as.stop():as.start()},ue.addEventListener("sessionstart",Qs),ue.addEventListener("sessionend",ma),this.render=function(N,ht){if(ht!==void 0&&ht.isCamera!==!0){en("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;G!==null&&G.renderStart(N,ht);let Jt=ue.enabled===!0&&ue.isPresenting===!0,Ot=et!==null&&(B===null||Jt)&&et.begin($,B);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ht.parent===null&&ht.matrixWorldAutoUpdate===!0&&ht.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(et===null||et.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(ht),ht=ue.getCamera()),N.isScene===!0&&N.onBeforeRender($,N,ht,B),L=ee.get(N,E.length),L.init(ht),L.state.textureUnits=Ne.getTextureUnits(),E.push(L),Ft.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),ht.isArrayCamera?Gt.setFromArrayCamera(ht):pt.setFromProjectionMatrix(Ft,fs,ht.reversedDepth),Dt=this.localClippingEnabled,It=oe.init(this.clippingPlanes,Dt),z=le.get(N,M.length),z.init(),M.push(z),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ue=$.xr.getDepthSensingMesh();Ue!==null&&Ls(Ue,ht,-1/0,$.sortObjects)}Ls(N,ht,0,$.sortObjects),z.finish(),G!==null&&G.updateLights(L.state.lightsArray),$.sortObjects===!0&&z.sort(at,zt),_t=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,_t&&K.addToRenderList(z,N),this.info.autoReset===!0&&this.info.reset(),It===!0&&oe.beginShadows();let qt=L.state.shadowsArray;if(ut.render(qt,N,ht),It===!0&&oe.endShadows(),(Ot&&et.hasRenderPass())===!1){let Ue=z.opaque,Se=z.transmissive;if(L.setupLights(),ht.isArrayCamera){let Ie=ht.cameras;if(Se.length>0)for(let Be=0,Qe=Ie.length;Be<Qe;Be++){let hn=Ie[Be];Mr(Ue,Se,N,hn)}_t&&K.render(N);for(let Be=0,Qe=Ie.length;Be<Qe;Be++){let hn=Ie[Be];vr(z,N,hn,hn.viewport)}}else Se.length>0&&Mr(Ue,Se,N,ht),_t&&K.render(N),vr(z,N,ht)}B!==null&&D===0&&(Ne.updateMultisampleRenderTarget(B),Ne.updateRenderTargetMipmap(B)),Ot&&et.end($),N.isScene===!0&&N.onAfterRender($,N,ht),ye.resetDefaultState(),w=-1,U=null,E.pop(),E.length>0?(L=E[E.length-1],Ne.setTextureUnits(L.state.textureUnits),It===!0&&oe.setGlobalState($.clippingPlanes,L.state.camera)):L=null,M.pop(),M.length>0?z=M[M.length-1]:z=null,G!==null&&G.renderEnd()};function Ls(N,ht,Jt,Ot){if(N.visible===!1)return;if(N.layers.test(ht.layers)){if(N.isGroup)Jt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ht);else if(N.isLight)L.pushLight(N),N.castShadow&&L.pushShadow(N);else if(N.isSprite){let Ue=ht.isArrayCamera?Gt:pt;if(!N.frustumCulled||N.intersectsFrustum(Ue)){Ot&&yt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Ft);let Se=ae.update(N),Ie=N.material;Ie.visible&&z.push(N,Se,Ie,Jt,yt.z,null,ht)}}else if(N.isMesh||N.isLine||N.isPoints){let Ue=ht.isArrayCamera?Gt:pt;if(!N.frustumCulled||N.intersectsFrustum(Ue)){let Se=ae.update(N),Ie=N.material;if(Ot&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),yt.copy(N.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),yt.copy(Se.boundingSphere.center)),yt.applyMatrix4(N.matrixWorld).applyMatrix4(Ft)),Array.isArray(Ie)){let Be=Se.groups;for(let Qe=0,hn=Be.length;Qe<hn;Qe++){let ve=Be[Qe],qe=Ie[ve.materialIndex];qe&&qe.visible&&z.push(N,Se,qe,Jt,yt.z,ve,ht)}}else Ie.visible&&z.push(N,Se,Ie,Jt,yt.z,null,ht)}}}let be=N.children;for(let Ue=0,Se=be.length;Ue<Se;Ue++)Ls(be[Ue],ht,Jt,Ot)}function vr(N,ht,Jt,Ot){let{opaque:qt,transmissive:be,transparent:Ue}=N;L.setupLightsView(Jt),It===!0&&oe.setGlobalState($.clippingPlanes,Jt),Ot&&se.viewport(k.copy(Ot)),qt.length>0&&Ze(qt,ht,Jt),be.length>0&&Ze(be,ht,Jt),Ue.length>0&&Ze(Ue,ht,Jt),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Mr(N,ht,Jt,Ot){if((Jt.isScene===!0?Jt.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[Ot.id]===void 0){let ve=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[Ot.id]=new ts(1,1,{generateMipmaps:!0,type:ve?As:Vi,minFilter:dr,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vn.workingColorSpace})}let be=L.state.transmissionRenderTarget[Ot.id],Ue=Ot.viewport||k;be.setSize(Ue.z*$.transmissionResolutionScale,Ue.w*$.transmissionResolutionScale);let Se=$.getRenderTarget(),Ie=$.getActiveCubeFace(),Be=$.getActiveMipmapLevel();$.setRenderTarget(be),$.getClearColor(it),Ct=$.getClearAlpha(),Ct<1&&$.setClearColor(16777215,.5),$.clear(),_t&&K.render(Jt);let Qe=$.toneMapping;$.toneMapping=Xs;let hn=Ot.viewport;if(Ot.viewport!==void 0&&(Ot.viewport=void 0),L.setupLightsView(Ot),It===!0&&oe.setGlobalState($.clippingPlanes,Ot),Ze(N,Jt,Ot),Ne.updateMultisampleRenderTarget(be),Ne.updateRenderTargetMipmap(be),Te.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let qe=0,kn=ht.length;qe<kn;qe++){let Ln=ht[qe],{object:Pn,geometry:ii,material:Oe,group:Qn}=Ln;if(Oe.side===Gi&&Pn.layers.test(Ot.layers)){let xn=Oe.side;Oe.side=Ai,Oe.needsUpdate=!0,xo(Pn,Jt,Ot,ii,Oe,Qn),Oe.side=xn,Oe.needsUpdate=!0,ve=!0}}ve===!0&&(Ne.updateMultisampleRenderTarget(be),Ne.updateRenderTargetMipmap(be))}$.setRenderTarget(Se,Ie,Be),$.setClearColor(it,Ct),hn!==void 0&&(Ot.viewport=hn),$.toneMapping=Qe}function Ze(N,ht,Jt){let Ot=ht.isScene===!0?ht.overrideMaterial:null;for(let qt=0,be=N.length;qt<be;qt++){let Ue=N[qt],{object:Se,geometry:Ie,group:Be}=Ue,Qe=Ue.material;Qe.allowOverride===!0&&Ot!==null&&(Qe=Ot),Se.layers.test(Jt.layers)&&xo(Se,ht,Jt,Ie,Qe,Be)}}function xo(N,ht,Jt,Ot,qt,be){G!==null&&qt.isNodeMaterial&&G.setObject(N,qt),N.onBeforeRender($,ht,Jt,Ot,qt,be),N.modelViewMatrix.multiplyMatrices(Jt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),qt.onBeforeRender($,ht,Jt,Ot,N,be),qt.transparent===!0&&qt.side===Gi&&qt.forceSinglePass===!1?(qt.side=Ai,qt.needsUpdate=!0,$.renderBufferDirect(Jt,ht,Ot,qt,N,be),qt.side=zr,qt.needsUpdate=!0,$.renderBufferDirect(Jt,ht,Ot,qt,N,be),qt.side=Gi):$.renderBufferDirect(Jt,ht,Ot,qt,N,be),N.onAfterRender($,ht,Jt,Ot,qt,be)}function Ac(N){let ht=0;for(let Jt of N)Jt.texture!==null&&ht++;return ht}function $n(N,ht,Jt){ht.isScene!==!0&&(ht=ie);let Ot=xe.get(N),qt=L.state.lights,be=L.state.shadowsArray,Ue=qt.state.version,Se=te.getParameters(N,qt.state,be,ht,Jt,L.state.lightProbeGridArray),Ie=te.getProgramCacheKey(Se),Be=Ot.programs;Ot.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?ht.environment:null,Ot.fog=ht.fog;let Qe=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;Ot.envMap=Y.get(N.envMap||Ot.environment,Qe),Ot.envMapRotation=Ot.environment!==null&&N.envMap===null?ht.environmentRotation:N.envMapRotation,Be===void 0&&(N.addEventListener("dispose",Tn),Be=new Map,Ot.programs=Be,Ot.programVariants=new Map);let hn=Be.get(Ie);if(hn!==void 0){if(Ot.currentProgram===hn&&Ot.lightsStateVersion===Ue)return ga(N,Se),hn}else Se.uniforms=te.getUniforms(N),G!==null&&N.isNodeMaterial&&G.build(N,Jt,Se),N.onBeforeCompile(Se,$),hn=te.acquireProgram(Se,Ie),Be.set(Ie,hn),Ot.uniforms=Se.uniforms;let ve=Ot.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(ve.clippingPlanes=oe.uniform),ga(N,Se),Ot.needsLights=Tc(N),Ot.lightsStateVersion=Ue,Ot.needsLights&&(ve.ambientLightColor.value=qt.state.ambient,ve.lightProbe.value=qt.state.probe,ve.sunLights.value=qt.state.sun,ve.sunLightShadows.value=qt.state.sunShadow,ve.directionalLights.value=qt.state.directional,ve.directionalLightShadows.value=qt.state.directionalShadow,ve.spotLights.value=qt.state.spot,ve.spotLightShadows.value=qt.state.spotShadow,ve.rectAreaLights.value=qt.state.rectArea,ve.ltc_1.value=qt.state.rectAreaLTC1,ve.ltc_2.value=qt.state.rectAreaLTC2,ve.pointLights.value=qt.state.point,ve.pointLightShadows.value=qt.state.pointShadow,ve.hemisphereLights.value=qt.state.hemi,ve.sunShadowMatrix.value=qt.state.sunShadowMatrix,ve.sunShadowCascade.value=qt.state.sunShadowCascade,ve.directionalShadowMatrix.value=qt.state.directionalShadowMatrix,ve.spotLightMatrix.value=qt.state.spotLightMatrix,ve.spotLightMap.value=qt.state.spotLightMap,ve.pointShadowMatrix.value=qt.state.pointShadowMatrix),Ot.numLightProbeGrids=Ac(L.state.lightProbeGridArray),Ot.currentProgram=hn,Ot.uniformsList=null,hn}function Ti(N,ht,Jt,Ot,qt){let be=xe.get(N),Ue=be.currentProgram.id+","+Ot+","+qt,Se=be.programVariants.get(Ue);return Se===void 0?(Se=$n(N,ht,Jt),be.programVariants.set(Ue,Se)):(be.currentProgram=Se,be.uniformsList=null,be.outputColorSpace=Ot,be.toneMapping=qt),Se}function tn(N){if(N.uniformsList===null){let ht=N.currentProgram.getUniforms();N.uniformsList=ra.seqWithValue(ht.seq,N.uniforms)}return N.uniformsList}function ga(N,ht){let Jt=xe.get(N);Jt.outputColorSpace=ht.outputColorSpace,Jt.batching=ht.batching,Jt.batchingColor=ht.batchingColor,Jt.instancing=ht.instancing,Jt.instancingColor=ht.instancingColor,Jt.instancingMorph=ht.instancingMorph,Jt.skinning=ht.skinning,Jt.morphTargets=ht.morphTargets,Jt.morphNormals=ht.morphNormals,Jt.morphColors=ht.morphColors,Jt.morphTargetsCount=ht.morphTargetsCount,Jt.numClippingPlanes=ht.numClippingPlanes,Jt.numIntersection=ht.numClipIntersection,Jt.vertexAlphas=ht.vertexAlphas,Jt.vertexTangents=ht.vertexTangents,Jt.toneMapping=ht.toneMapping}function Ds(N,ht,Jt,Ot,qt){ht.isScene!==!0&&(ht=ie),Ne.resetTextureUnits();let be=ht.fog,Ue=Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial||Ot.isMeshPhongMaterial?ht.environment:null,Se=B===null?$.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:vn.workingColorSpace,Ie=Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial&&!Ot.envMap||Ot.isMeshPhongMaterial&&!Ot.envMap,Be=Y.get(Ot.envMap||Ue,Ie),Qe=Ot.vertexColors===!0&&!!Jt.attributes.color&&Jt.attributes.color.itemSize===4,hn=!!Jt.attributes.tangent&&(!!Ot.normalMap||Ot.anisotropy>0),ve=!!Jt.morphAttributes.position,qe=!!Jt.morphAttributes.normal,kn=!!Jt.morphAttributes.color,Ln=Xs;Ot.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ln=$.toneMapping);let Pn=Jt.morphAttributes.position||Jt.morphAttributes.normal||Jt.morphAttributes.color,ii=Pn!==void 0?Pn.length:0,Oe=xe.get(Ot),Qn=L.state.lights;if(It===!0&&(Dt===!0||N!==U)){let Un=N===U&&Ot.id===w;oe.setState(Ot,N,Un)}let xn=!1,qi=!1;Ot.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Qn.state.version||qt.isBatchedMesh&&Oe.batching===!1||!qt.isBatchedMesh&&Oe.batching===!0||qt.isBatchedMesh&&Oe.batchingColor===!0&&qt._colorsTexture===null||qt.isBatchedMesh&&Oe.batchingColor===!1&&qt._colorsTexture!==null||qt.isInstancedMesh&&Oe.instancing===!1||!qt.isInstancedMesh&&Oe.instancing===!0||qt.isSkinnedMesh&&Oe.skinning===!1||!qt.isSkinnedMesh&&Oe.skinning===!0||qt.isInstancedMesh&&Oe.instancingColor===!0&&qt.instanceColor===null||qt.isInstancedMesh&&Oe.instancingColor===!1&&qt.instanceColor!==null||qt.isInstancedMesh&&Oe.instancingMorph===!0&&qt.morphTexture===null||qt.isInstancedMesh&&Oe.instancingMorph===!1&&qt.morphTexture!==null||Oe.envMap!==Be||Ot.fog===!0&&Oe.fog!==be||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==oe.numPlanes||Oe.numIntersection!==oe.numIntersection)||Oe.vertexAlphas!==Qe||Oe.vertexTangents!==hn||Oe.morphTargets!==ve||Oe.morphNormals!==qe||Oe.morphColors!==kn||Oe.morphTargetsCount!==ii||Oe.numLightProbeGrids!==Ac(L.state.lightProbeGridArray)?xn=!0:(Oe.outputColorSpace!==Se||Oe.toneMapping!==Ln)&&(qi=!0):(xn=!0,Oe.__version=Ot.version);let ci=Oe.currentProgram;(xn===!0||qi===!0)&&(ci=qi===!0?Ti(Ot,ht,qt,Se,Ln):$n(Ot,ht,qt),G&&Ot.isNodeMaterial&&G.onUpdateProgram(Ot,ci,Oe));let Ui=!1,zi=!1,Yi=!1,un=ci.getUniforms(),zn=Oe.uniforms;if(se.useProgram(ci.program)&&(Ui=!0,zi=!0,Yi=!0),Ot.id!==w&&(w=Ot.id,zi=!0),Ui||U!==N){se.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),un.setValue(Z,"projectionMatrix",N.projectionMatrix),un.setValue(Z,"viewMatrix",N.matrixWorldInverse);let Nn=un.map.cameraPosition;Nn!==void 0&&Nn.setValue(Z,ct.setFromMatrixPosition(N.matrixWorld)),de.logarithmicDepthBuffer&&un.setValue(Z,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(Ot.isMeshPhongMaterial||Ot.isMeshToonMaterial||Ot.isMeshLambertMaterial||Ot.isMeshBasicMaterial||Ot.isMeshStandardMaterial||Ot.isShaderMaterial)&&un.setValue(Z,"isOrthographic",N.isOrthographicCamera===!0),U!==N&&(U=N,zi=!0,Yi=!0)}if(Oe.needsLights&&(Qn.state.sunShadowMap.length>0&&un.setValue(Z,"sunShadowMap",Qn.state.sunShadowMap,Ne),Qn.state.directionalShadowMap.length>0&&un.setValue(Z,"directionalShadowMap",Qn.state.directionalShadowMap,Ne),Qn.state.spotShadowMap.length>0&&un.setValue(Z,"spotShadowMap",Qn.state.spotShadowMap,Ne),Qn.state.pointShadowMap.length>0&&un.setValue(Z,"pointShadowMap",Qn.state.pointShadowMap,Ne)),qt.isSkinnedMesh){un.setOptional(Z,qt,"bindMatrix"),un.setOptional(Z,qt,"bindMatrixInverse");let Un=qt.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),un.setValue(Z,"boneTexture",Un.boneTexture,Ne))}qt.isBatchedMesh&&(un.setOptional(Z,qt,"batchingTexture"),un.setValue(Z,"batchingTexture",qt._matricesTexture,Ne),un.setOptional(Z,qt,"batchingIdTexture"),un.setValue(Z,"batchingIdTexture",qt._indirectTexture,Ne),un.setOptional(Z,qt,"batchingColorTexture"),qt._colorsTexture!==null&&un.setValue(Z,"batchingColorTexture",qt._colorsTexture,Ne));let Mi=Jt.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&Rt.update(qt,Jt,ci),(zi||Oe.receiveShadow!==qt.receiveShadow)&&(Oe.receiveShadow=qt.receiveShadow,un.setValue(Z,"receiveShadow",qt.receiveShadow)),(Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial||Ot.isMeshPhongMaterial)&&Ot.envMap===null&&ht.environment!==null&&(zn.envMapIntensity.value=ht.environmentIntensity),zn.dfgLUT!==void 0&&(zn.dfgLUT.value=f_()),zi){if(un.setValue(Z,"toneMappingExposure",$.toneMappingExposure),Oe.needsLights&&xa(zn,Yi),be&&Ot.fog===!0&&_e.refreshFogUniforms(zn,be),_e.refreshMaterialUniforms(zn,Ot,Xt,Ut,L.state.transmissionRenderTarget[N.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Un=R,Nn=0;for(let Rn of L.state.lightProbeGridArray)Rn.texture!==null&&(Un.textures[Nn]=Rn.texture,Un.min[Nn]=Rn.boundingBox.min,Un.max[Nn]=Rn.boundingBox.max,Un.resolution[Nn]=Rn.resolution,Nn++);for(let Rn in Un)Un[Rn].length=Nn;zn.probesSH.value=Un.textures,zn.probesMin.value=Un.min,zn.probesMax.value=Un.max,zn.probesResolution.value=Un.resolution}ra.upload(Z,tn(Oe),zn,Ne)}if(Ot.isShaderMaterial&&Ot.uniformsNeedUpdate===!0&&(ra.upload(Z,tn(Oe),zn,Ne),Ot.uniformsNeedUpdate=!1),Ot.isSpriteMaterial&&un.setValue(Z,"center",qt.center),un.setValue(Z,"modelViewMatrix",qt.modelViewMatrix),un.setValue(Z,"normalMatrix",qt.normalMatrix),un.setValue(Z,"modelMatrix",qt.matrixWorld),Ot.uniformsGroups!==void 0){let Un=Ot.uniformsGroups;for(let Nn=0,Rn=Un.length;Nn<Rn;Nn++){let bi=Un[Nn];ge.update(bi,ci),ge.bind(bi,ci)}}return ci}function xa(N,ht){N.ambientLightColor.needsUpdate=ht,N.lightProbe.needsUpdate=ht,N.sunLights.needsUpdate=ht,N.sunLightShadows.needsUpdate=ht,N.directionalLights.needsUpdate=ht,N.directionalLightShadows.needsUpdate=ht,N.pointLights.needsUpdate=ht,N.pointLightShadows.needsUpdate=ht,N.spotLights.needsUpdate=ht,N.spotLightShadows.needsUpdate=ht,N.rectAreaLights.needsUpdate=ht,N.hemisphereLights.needsUpdate=ht}function Tc(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(N,ht,Jt){let Ot=xe.get(N);Ot.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,Ot.__autoAllocateDepthBuffer===!1&&(Ot.__useRenderToTexture=!1),xe.get(N.texture).__webglTexture=ht,xe.get(N.depthTexture).__webglTexture=Ot.__autoAllocateDepthBuffer?void 0:Jt,Ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,ht){let Jt=xe.get(N);Jt.__webglFramebuffer=ht,Jt.__useDefaultFramebuffer=ht===void 0},this.setRenderTarget=function(N,ht=0,Jt=0){B=N,J=ht,D=Jt;let Ot=null,qt=!1,be=!1;if(N){let Se=xe.get(N);if(Se.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(Z.FRAMEBUFFER,Se.__webglFramebuffer),k.copy(N.viewport),nt.copy(N.scissor),wt=N.scissorTest,se.viewport(k),se.scissor(nt),se.setScissorTest(wt),w=-1;return}else if(Se.__webglFramebuffer===void 0)Ne.setupRenderTarget(N);else if(Se.__hasExternalTextures)Ne.rebindTextures(N,xe.get(N.texture).__webglTexture,xe.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Qe=N.depthTexture;if(Se.__boundDepthTexture!==Qe){if(Qe!==null&&xe.has(Qe)&&(N.width!==Qe.image.width||N.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(N)}}let Ie=N.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(be=!0);let Be=xe.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Be[ht])?Ot=Be[ht][Jt]:Ot=Be[ht],qt=!0):N.samples>0&&Ne.useMultisampledRTT(N)===!1?Ot=xe.get(N).__webglMultisampledFramebuffer:Array.isArray(Be)?Ot=Be[Jt]:Ot=Be,k.copy(N.viewport),nt.copy(N.scissor),wt=N.scissorTest}else k.copy(q).multiplyScalar(Xt).floor(),nt.copy(H).multiplyScalar(Xt).floor(),wt=st;if(Jt!==0&&(Ot=X),se.bindFramebuffer(Z.FRAMEBUFFER,Ot)&&se.drawBuffers(N,Ot),se.viewport(k),se.scissor(nt),se.setScissorTest(wt),qt){let Se=xe.get(N.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Se.__webglTexture,Jt)}else if(be){let Se=ht;for(let Ie=0;Ie<N.textures.length;Ie++){let Be=xe.get(N.textures[Ie]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ie,Be.__webglTexture,Jt,Se)}}else if(N!==null&&Jt!==0){let Se=xe.get(N.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Se.__webglTexture,Jt)}w=-1};function gi(N){let ht=xe.get(N);return(ht.__readFormat!==N.format||ht.__readType!==N.type)&&(ht.__readFormat=N.format,ht.__readType=N.type,ht.__formatReadable=de.textureFormatReadable(N.format),ht.__typeReadable=de.textureTypeReadable(N.type)),ht}this.readRenderTargetPixels=function(N,ht,Jt,Ot,qt,be,Ue,Se=0){if(!(N&&N.isWebGLRenderTarget)){en("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=xe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){se.bindFramebuffer(Z.FRAMEBUFFER,Ie);try{let Be=N.textures[Se],Qe=Be.format,hn=Be.type;N.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Se);let ve=gi(Be);if(ve.__formatReadable===!1){en("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){en("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ht>=0&&ht<=N.width-Ot&&Jt>=0&&Jt<=N.height-qt&&Z.readPixels(ht,Jt,Ot,qt,me.convert(Qe),me.convert(hn),be)}finally{let Be=B!==null?xe.get(B).__webglFramebuffer:null;se.bindFramebuffer(Z.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(N,ht,Jt,Ot,qt,be,Ue,Se=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=xe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(ht>=0&&ht<=N.width-Ot&&Jt>=0&&Jt<=N.height-qt){se.bindFramebuffer(Z.FRAMEBUFFER,Ie);let Be=N.textures[Se],Qe=Be.format,hn=Be.type;N.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Se);let ve=gi(Be);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,qe),Z.bufferData(Z.PIXEL_PACK_BUFFER,be.byteLength,Z.STREAM_READ),Z.readPixels(ht,Jt,Ot,qt,me.convert(Qe),me.convert(hn),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let kn=B!==null?xe.get(B).__webglFramebuffer:null;se.bindFramebuffer(Z.FRAMEBUFFER,kn);let Ln=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await yp(Z,Ln,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,qe),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,be),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(qe),Z.deleteSync(Ln),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,ht=null,Jt=0){let Ot=Math.pow(2,-Jt),qt=Math.floor(N.image.width*Ot),be=Math.floor(N.image.height*Ot),Ue=ht!==null?ht.x:0,Se=ht!==null?ht.y:0;Ne.setTexture2D(N,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,Jt,0,0,Ue,Se,qt,be),se.unbindTexture()},this.copyTextureToTexture=function(N,ht,Jt=null,Ot=null,qt=0,be=0){let Ue,Se,Ie,Be,Qe,hn,ve,qe,kn,Ln=N.isCompressedTexture?N.mipmaps[be]:N.image;if(Jt!==null)Ue=Jt.max.x-Jt.min.x,Se=Jt.max.y-Jt.min.y,Ie=Jt.isBox3?Jt.max.z-Jt.min.z:1,Be=Jt.min.x,Qe=Jt.min.y,hn=Jt.isBox3?Jt.min.z:0;else{let un=Math.pow(2,-qt);Ue=Math.floor(Ln.width*un),Se=Math.floor(Ln.height*un),N.isDataArrayTexture?Ie=Ln.depth:N.isData3DTexture?Ie=Math.floor(Ln.depth*un):Ie=1,Be=0,Qe=0,hn=0}Ot!==null?(ve=Ot.x,qe=Ot.y,kn=Ot.z):(ve=0,qe=0,kn=0);let Pn=me.convert(ht.format),ii=me.convert(ht.type),Oe;ht.isData3DTexture?(Ne.setTexture3D(ht,0),Oe=Z.TEXTURE_3D):ht.isDataArrayTexture||ht.isCompressedArrayTexture?(Ne.setTexture2DArray(ht,0),Oe=Z.TEXTURE_2D_ARRAY):(Ne.setTexture2D(ht,0),Oe=Z.TEXTURE_2D),se.activeTexture(Z.TEXTURE0),se.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,ht.flipY),se.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ht.premultiplyAlpha),se.pixelStorei(Z.UNPACK_ALIGNMENT,ht.unpackAlignment);let Qn=se.getParameter(Z.UNPACK_ROW_LENGTH),xn=se.getParameter(Z.UNPACK_IMAGE_HEIGHT),qi=se.getParameter(Z.UNPACK_SKIP_PIXELS),ci=se.getParameter(Z.UNPACK_SKIP_ROWS),Ui=se.getParameter(Z.UNPACK_SKIP_IMAGES);se.pixelStorei(Z.UNPACK_ROW_LENGTH,Ln.width),se.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ln.height),se.pixelStorei(Z.UNPACK_SKIP_PIXELS,Be),se.pixelStorei(Z.UNPACK_SKIP_ROWS,Qe),se.pixelStorei(Z.UNPACK_SKIP_IMAGES,hn);let zi=N.isDataArrayTexture||N.isData3DTexture,Yi=ht.isDataArrayTexture||ht.isData3DTexture;if(N.isDepthTexture){let un=xe.get(N),zn=xe.get(ht),Mi=xe.get(un.__renderTarget),Un=xe.get(zn.__renderTarget);se.bindFramebuffer(Z.READ_FRAMEBUFFER,Mi.__webglFramebuffer),se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Un.__webglFramebuffer);for(let Nn=0;Nn<Ie;Nn++)zi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,xe.get(N).__webglTexture,qt,hn+Nn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,xe.get(ht).__webglTexture,be,kn+Nn)),Z.blitFramebuffer(Be,Qe,Be+Ue,Qe+Se,ve,qe,ve+Ue,qe+Se,Z.DEPTH_BUFFER_BIT,Z.NEAREST);se.bindFramebuffer(Z.READ_FRAMEBUFFER,null),se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(qt!==0||N.isRenderTargetTexture||xe.has(N)){let un=xe.get(N),zn=xe.get(ht);se.bindFramebuffer(Z.READ_FRAMEBUFFER,y),se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,C);for(let Mi=0;Mi<Ie;Mi++)zi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,un.__webglTexture,qt,hn+Mi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,un.__webglTexture,qt),Yi?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,zn.__webglTexture,be,kn+Mi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,zn.__webglTexture,be),qt!==0?Z.blitFramebuffer(Be,Qe,Be+Ue,Qe+Se,ve,qe,ve+Ue,qe+Se,Z.COLOR_BUFFER_BIT,Z.NEAREST):Yi?Z.copyTexSubImage3D(Oe,be,ve,qe,kn+Mi,Be,Qe,Ue,Se):Z.copyTexSubImage2D(Oe,be,ve,qe,Be,Qe,Ue,Se);se.bindFramebuffer(Z.READ_FRAMEBUFFER,null),se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Yi?N.isDataTexture||N.isData3DTexture?Z.texSubImage3D(Oe,be,ve,qe,kn,Ue,Se,Ie,Pn,ii,Ln.data):ht.isCompressedArrayTexture?Z.compressedTexSubImage3D(Oe,be,ve,qe,kn,Ue,Se,Ie,Pn,Ln.data):Z.texSubImage3D(Oe,be,ve,qe,kn,Ue,Se,Ie,Pn,ii,Ln):N.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,be,ve,qe,Ue,Se,Pn,ii,Ln.data):N.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,be,ve,qe,Ln.width,Ln.height,Pn,Ln.data):Z.texSubImage2D(Z.TEXTURE_2D,be,ve,qe,Ue,Se,Pn,ii,Ln);se.pixelStorei(Z.UNPACK_ROW_LENGTH,Qn),se.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,xn),se.pixelStorei(Z.UNPACK_SKIP_PIXELS,qi),se.pixelStorei(Z.UNPACK_SKIP_ROWS,ci),se.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ui),be===0&&ht.generateMipmaps===!0&&ht.mipmapsAutoUpdate===!0&&Z.generateMipmap(Oe),se.unbindTexture()},this.initRenderTarget=function(N){xe.get(N).__webglFramebuffer===void 0&&Ne.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Ne.setTextureCube(N,0):N.isData3DTexture?Ne.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Ne.setTexture2DArray(N,0):Ne.setTexture2D(N,0),se.unbindTexture()},this.resetState=function(){J=0,D=0,B=null,se.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(t),e.unpackColorSpace=vn._getUnpackColorSpace()}};var Je=(i,t=0,e=1)=>i<t?t:i>e?e:i,kt=(i,t,e)=>i+(t-i)*e,bn=(i,t,e)=>{let n=Je((e-i)/(t-i));return n*n*(3-2*n)},Ke=(i,t=0)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},kh=i=>{let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},yr=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return kt(kt(Ke(e,n),Ke(e+1,n),o),kt(Ke(e,n+1),Ke(e+1,n+1),o),a)},aa=(i,t)=>yr(i,t)*.6+yr(i*2.3+7,t*2.3+3)*.28+yr(i*5.1,t*5.1+9)*.12,fo=i=>120*Math.sin(i/1150)+42*Math.sin(i/340+1),ua=i=>120/1150*Math.cos(i/1150)+42/340*Math.cos(i/340+1),uo=(i,t)=>{let e=r=>Math.hypot(1,ua(r)),n=e(i),s=i+t;for(let r=0;r<3;r++){let o=e(s);s+=(t-(s-i)/6*(n+4*e((i+s)/2)+o))/o}return s},s0=new Map,P=i=>{let t=s0.get(i);if(!t){let e=new Ye(i);t=[e.r,e.g,e.b],s0.set(i,t)}return t},gt=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],ei=(i,t,e)=>[kt(i[0],t[0],e),kt(i[1],t[1],e),kt(i[2],t[2],e)],Ee=(i,t,e,n)=>[i.x+i.rx*t-i.rz*n,i.y+e,i.z+i.rz*t+i.rx*n],rt={x:0,y:0,z:0,rx:1,rz:0},De=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=n[0]-t[0],h=n[1]-t[1],p=n[2]-t[2],f=a*p-l*h,u=l*c-o*p,m=o*h-a*c,x=Math.hypot(f,u,m)||1;r=[f/x,u/x,m/x]}this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let o=0;o<3;o++)this.n.push(r[0],r[1],r[2]),this.c.push(s[0],s[1],s[2])}quad(t,e,n,s,r,o){this.tri(t,e,n,r,o),this.tri(t,n,s,r,o)}squad(t,e,n,s,r,o,a,l,c){let h=[t,e,n,t,n,s],p=[r,o,a,r,a,l];for(let f=0;f<6;f++)this.p.push(...h[f]),this.n.push(...p[f]),this.c.push(...c)}up(t,e,n,s,r){(e[2]-t[2])*(n[0]-t[0])-(e[0]-t[0])*(n[2]-t[2])<0?this.quad(s,n,e,t,r):this.quad(t,e,n,s,r)}box(t,e,n,s,r,o,a,l,c){let h=(O,R,z)=>Ee(t,O,R,z),p=h(e,s,a),f=h(n,s,a),u=h(n,r,a),m=h(e,r,a),x=h(e,s,o),d=h(n,s,o),g=h(n,r,o),b=h(e,r,o);this.quad(p,f,u,m,l),this.quad(d,x,b,g,l),this.quad(f,d,g,u,l),this.quad(x,p,m,b,l),this.quad(m,u,g,b,c||l)}gable(t,e,n,s,r,o,a,l,c){let h=(b,O,R)=>Ee(t,b,O,R),p=(e+n)/2,f=h(e,s,a),u=h(n,s,a),m=h(p,s+r,a),x=h(e,s,o),d=h(n,s,o),g=h(p,s+r,o);this.quad(u,d,g,m,l),this.quad(x,f,m,g,l),this.tri(f,u,m,c),this.tri(d,x,g,c)}geo(){let t=new Xn;return t.setAttribute("position",new cn(this.p,3)),t.setAttribute("normal",new cn(this.n,3)),t.setAttribute("color",new cn(this.c,3)),t}get empty(){return!this.p.length}},rs={city:{r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:["#7f8a64","#8a8871","#767f5e","#94907c"],lf:["#4f7d3a","#3f6d35","#5f8a44"],ex:[["temple",.12]]},plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:["#86a24c","#a7ad55","#6f9443","#c2b066","#7c9a48"],lf:["#4d8039","#3d6f33","#6a9447"],ex:[["cow",1.6],["temple",.12]]},deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:["#a39a5c","#b39c62","#8d9350","#a98a58","#94985a"],lf:["#5f8240","#73904a","#4f7338"],ex:[["turbine",.22],["rock",3],["cow",.6]]},hills:{r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:["#4f7d3c","#5d8a43","#467236","#6b8f4a","#58803f"],lf:["#2f6630","#3d7636","#4f8a3e","#2a5a2d"],ex:[["rock",4]]},coast:{r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:["#6f9a4a","#84a655","#5f8c42","#9aa862"],lf:["#3f7d3a","#569145","#357034"]},desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:["#d3b27a","#c9a66c","#dcbd88","#c59f65"],lf:["#8a8a48","#77803f"],ex:[["camel",1.2],["rock",1]]},south:{r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:["#6da045","#86b04e","#5d9040","#9bb45a","#6aa7a6"],lf:["#3f8038","#2f6e31","#579444"],ex:[["gopuram",.14],["cow",.8]]},east:{r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:["#4e7a38","#5a843f","#436d33","#658c46"],lf:["#2d6630","#387234","#4b8540","#25562a"]},kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:["#6e8e5a","#7fa05e","#5f8250","#9ab070","#6c8c50"],lf:["#2f5a3e","#3a6a44","#c8642e","#5e8a3e"],ex:[["rock",4]]},punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:["#e0c244","#e8cc4c","#7faf4a","#8fb855","#b8a060"],lf:["#4f7a3a","#5e8a3e","#6a9447"],ex:[["dome",.14],["cow",1.6,"#2c2b2e"]]},kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:["#4e9a4a","#5fae54","#3e8a44","#6bb05c"],lf:["#2f6e36","#3a7d3c","#5ea04a"],ex:[["church",.1],["temple",.08]]},creek:{r:0,l:1,far:30,lag:1,sea:0,tr:20,palm:.25,hs:.6,tw:1.2,fld:0,g:["#7e9468","#90997a","#6e8a5e","#a3a283"],lf:["#3f6e42","#4d7c48","#356238"],ex:[["mangrove",26],["salt",2.2],["flamingo",2.4],["pylon",.5]]},bhorghat:{r:120,l:-40,far:230,mt:330,tc:.85,sea:0,tr:200,palm:.02,hs:.3,tw:0,fld:0,wf:.6,g:["#3f7a3c","#4c8a40","#357038","#5a9448","#468038"],lf:["#2a6230","#357236","#478a3c","#245628"],ex:[["rock",6,"#4a4e4c"],["banana",.8]]},maval:{r:24,l:3,far:130,mt:170,tc:.9,sea:0,lag:.9,tr:46,palm:.05,hs:1.8,tw:0,fld:.95,g:["#6cb848","#86cc5c","#5aa844","#9ad468","#78c070"],lf:["#3e7e38","#4f8f42","#356f30"],ex:[["buffalo",1.6],["banana",.8],["temple",.1],["paddy",3]]},fort:{r:34,l:14,far:90,mt:240,tc:1,sea:0,tr:34,palm:.02,hs:1.2,tw:0,fld:.35,g:["#a29e5c","#8f9850","#b3a468","#7f9048","#97935a"],lf:["#6a7e40","#5f7a3a","#7a8c4a"],ex:[["fort",.42],["rock",6,"#5c584e"],["sheep",.6],["cow",.5]]},cane:{r:3,l:2.5,far:24,sea:0,tr:24,palm:.1,hs:2,tw:0,fld:1,g:["#78ae44","#8cbc52","#689c3a","#9cc65e","#a08a5a"],lf:["#4d8039","#5f9040","#3f7434"],ex:[["cane",11],["mill",.1],["cow",1.2],["banana",1],["bullock",.4]]},vine:{r:14,l:8,far:50,mt:110,tc:.95,sea:0,tr:20,palm:.04,hs:1.5,tw:0,fld:.8,g:["#a4a65c","#8ca04e","#b49a62","#7c9448"],lf:["#5a8238","#4f7a34","#6c9444"],ex:[["vine",13],["onionshed",.5],["rock",1]]},onion:{r:7,l:6,far:34,mt:40,tc:.8,sea:0,tr:14,palm:0,hs:1.5,tw:0,fld:.9,g:["#b48e5a","#c2a06c","#8f9c50","#a5845a","#7c944c"],lf:["#75843f","#68803a","#86904c"],ex:[["turbine",.45],["onionshed",.7],["sheep",1.3],["onionrow",6],["rock",2]]},jambha:{r:16,l:20,far:60,sea:0,tr:58,palm:.38,hs:1.8,tw:0,fld:.2,g:["#b5623a","#a85632","#c0744a","#8c8a48","#9c5230"],lf:["#2f6a36","#3f7c3c","#4f8c42"],ex:[["rock",7,"#7c4028"],["laterite",2.2],["temple",.12]]},cotton:{r:2.5,l:2,far:14,sea:0,tr:20,palm:.03,hs:1.4,tw:0,fld:1,g:["#5e5142","#6c5c4a","#7c8a4a","#54483a","#8a9452"],lf:["#5f8240","#6f8f48","#4f7438"],ex:[["cotton",12],["banana",1.2],["cow",1],["bullock",.6]]},works:{r:3,l:2,far:30,mt:40,tc:.8,sea:0,tr:24,palm:.06,hs:1.5,tw:2.2,fld:0,g:["#8f907a","#9c9a86","#7f8a68","#a5a08e"],lf:["#4f7d3a","#5f8a44","#43703a"],ex:[["factory",2.6],["wtank",.6],["pylon",.5]]},cape:{r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:["#c9b48a","#b8a478","#a8966a","#9aa066"],lf:["#3f7a3a","#4f8a44"],ex:[["rock",7]]}},u_={rcity:"city",rplains:"plains",rdeccan:"deccan",rcoast:"coast",rghat:"hills",rdesert:"desert",rsouth:"south",rtemple:"deccan",rnarmada:"plains",rforest:"east",rkerala:"kerala",rkashmir:"kashmir",rcreek:"creek",rbhorghat:"bhorghat",rmaval:"maval",rfort:"fort",rcane:"cane",rvine:"vine",ronion:"onion",rjambha:"jambha",rcotton:"cotton",rworks:"works"},d_=(i,t)=>({...rs[i],ex:[],...t}),ni=(i,t,...e)=>{for(let n of e)rs[n]=d_(i,t)};ni("city",{},"wcity","mumbai");ni("coast",{hs:1.2},"ocean","subsea");rs.ocean.oc=1;ni("kashmir",{pop:0,g:["#6e9a50","#7ea44e","#8eb45e","#6e9a48"],lf:["#2f5a3a","#3a6a3e","#4f8a3e"],ex:[["rock",3],["church",.06]]},"alpine");ni("kashmir",{pine:.35,pop:.1,tr:40,hs:.4,g:["#6e7a62","#7e8a6a","#8e967a","#a49e88"],ex:[["rock",8]]},"mount","pass");ni("kashmir",{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:["#b8a47a","#c2ae82","#a8986e","#b4a276"],ex:[["rock",8]]},"plateau","leh","lahaul","barren");ni("desert",{r:14,l:14,far:30,g:["#f0f4f8","#e6eef6","#dce8f2","#eef4fa"],tr:0,hs:0,ex:[["rock",1.5,"#c9dbe8"]]},"polar");ni("desert",{r:26,l:22,far:60,g:["#e2b474","#e8be80","#deb070","#d8a866"],tr:2,hs:0,ex:[["camel",1.4]]},"dunes");ni("desert",{ex:[["camel",1.4]]},"jodhpur");ni("desert",{palm:.8,tr:10,tw:1.5,g:["#e0c894","#e6d0a0","#dcc490","#d2b884"]},"gulf");ni("desert",{mt:150,tc:1,tr:5,g:["#c88a5a","#d2966a","#dca676","#bc7e52"],ex:[["rock",5]]},"mesa");ni("desert",{tr:12,g:["#c0663a","#c8703e","#d2804a","#a85834"],ex:[["rock",3]]},"outback");ni("desert",{tr:14,g:["#c8b46a","#d2be72","#c4b066","#dcc880"],lf:["#7f8a42","#6f7f3a"]},"savanna");ni("desert",{g:["#c8946a","#d2a070","#dcac7c","#bc8a5e"],tr:8},"kalahari");ni("south",{palm:.85,fld:.9,g:["#8fb458","#a8c46a","#7ea04a","#c9b07a"]},"nile");ni("south",{palm:.3,g:["#6da045","#7cc453","#6ab0b8","#8fd068"]},"paddy");ni("plains",{palm:0,ex:[["church",.1],["cow",1.6]],g:["#8eb45e","#a8c46a","#d8cc68","#7ea44e"]},"euro");ni("plains",{palm:0,tr:8,g:["#e2c860","#d8bc56","#8eb45e","#c8b05e"],ex:[["cow",1.6]]},"prairie");ni("plains",{palm:0,tr:4,hs:.5,fld:0,g:["#9aa460","#a8b06a","#b8b878","#98a05e"],ex:[["cow",1]]},"steppe");ni("coast",{palm:.15,g:["#a8a46a","#b8b47a","#c8bc86","#9a9a62"],lf:["#5f7a42","#4f6a3a"]},"med");ni("east",{palm:.35,tr:200,g:["#2e6a36","#3e8a3e","#2e7a34","#4e9a44"]},"jungle");ni("east",{pine:.85,palm:0,tr:170,g:["#4e6e50","#5e7e5a","#6e8a64","#4e6e4e"]},"taiga");for(let i in rs)for(let t of["oc","mt","tc","lag","pine","pop","wf"])rs[i][t]=rs[i][t]||0;var p_=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900],Jn=120,ai=8,$s=23,os=3.5,bc=6.4,pi=null,mo=.7,Eu=1.6,vi=.5,wc=i=>i<.1?kt(1.4,Eu,i/.1):i<.76?Eu:Eu*Math.pow(Math.max(0,1-Math.pow((i-.76)/.24,2.5)),1/2.1),r0=i=>{let t=i.length,e=[],n=[],s=[];for(let r=0;r<t-1;r++)e.push(i[r+1][0]-i[r][0]),n.push((i[r+1][1]-i[r][1])/e[r]);for(let r=0;r<t;r++)s.push(r===0?n[0]:r===t-1?n[t-2]:n[r-1]*n[r]<=0?0:2*n[r-1]*n[r]/(n[r-1]+n[r]));return r=>{let o=0;for(;o<t-2&&i[o+1][0]<r;)o++;let a=Je((r-i[o][0])/e[o]),l=a*a,c=l*a;return i[o][1]*(2*c-3*l+1)+e[o]*s[o]*(c-2*l+a)+i[o+1][1]*(3*l-2*c)+e[o]*s[o+1]*(c-l)}},Zs=[[0,1],[.4,.985],[.7,.9],[.88,.74],[.97,.56],[1,.42]],Hr=[[0,1],[.3,.985],[.55,.9],[.75,.76],[.9,.58],[.98,.43],[1,.36]],m_={duck:{L:8.5,top:[[0,1],[.25,.965],[.5,.83],[.7,.65],[.85,.5],[.95,.4],[1,.31]],wid:Hr},arrow:{L:9.5,top:[[0,1],[.25,.95],[.5,.8],[.75,.58],[.93,.4],[1,.3]],wid:Hr},bullet:{L:5,top:[[0,1],[.3,.975],[.6,.87],[.8,.72],[.93,.55],[1,.38]],wid:Zs},swan:{L:10.2,top:[[0,1],[.18,.96],[.36,.8],[.52,.6],[.68,.46],[.85,.37],[.96,.31],[1,.28]],wid:Hr},beak:{L:9,top:[[0,1],[.12,1.02],[.3,.97],[.48,.82],[.63,.63],[.8,.49],[.93,.4],[1,.3]],wid:Hr},wedge:{L:6.5,top:[[0,1],[.3,.9],[.65,.69],[.85,.53],[.95,.43],[1,.32]],wid:Zs},needle:{L:10.5,top:[[0,1],[.25,.95],[.5,.81],[.72,.63],[.9,.46],[1,.33]],wid:Hr},shovel:{L:8,top:[[0,1],[.15,.98],[.32,.86],[.48,.66],[.62,.54],[.85,.44],[.96,.36],[1,.29]],wid:Hr},orca:{L:7,top:[[0,1],[.25,1],[.55,.9],[.78,.7],[.92,.5],[1,.34]],wid:Zs},blunt:{L:4.2,top:[[0,1],[.4,.98],[.7,.86],[.88,.7],[.97,.55],[1,.44]],wid:Zs},slope:{L:5,top:[[0,1],[.3,.88],[.65,.68],[.9,.52],[1,.38]],wid:Zs},dome:{L:5.4,top:[[0,1],[.35,.98],[.65,.84],[.85,.64],[.95,.5],[1,.38]],wid:Zs},box:{L:2.6,top:[[0,1],[.5,.97],[.8,.86],[.94,.7],[1,.52]],wid:[[0,1],[.5,.985],[.8,.93],[.95,.8],[1,.62]]},chin:{L:4.4,top:[[0,1],[.25,.97],[.5,.8],[.72,.56],[.92,.44],[1,.34]],wid:Zs},aero:{L:6.6,top:[[0,1],[.3,.97],[.6,.82],[.82,.62],[.95,.45],[1,.34]],wid:Hr},prow:{L:5,top:[[0,1],[.3,.93],[.6,.74],[.85,.5],[1,.34]],wid:Hr},visor:{L:3.4,top:[[0,1],[.45,.985],[.72,.88],[.9,.7],[.98,.54],[1,.44]],wid:Zs},step:{L:5.8,top:[[0,1],[.15,.98],[.34,.82],[.5,.64],[.75,.55],[.92,.46],[1,.36]],wid:Zs},arc:{L:6,top:[[0,1],[.35,.95],[.65,.77],[.88,.54],[1,.35]],wid:Zs}};function g_(i,t,e){let n=m_[i];if($s=t?25:23,os=e?4.2:3.5,bc=n?n.L:6.4,pi=null,!n)return;let s=r0(n.top),r=r0(n.wid),o=a=>{for(let l=0;l<1;l+=.005)if(s(l)<a)return Math.asin(l)*2/Math.PI;return .8};pi={top:s,wid:r,ls:Je(bc/5.2,1,1.75),w:[Math.max(.1,o(.965)-.02),Math.min(.8,o(bc<4.5?.78:.7))]}}var Pi=(i,t)=>{let e=i<=1?i:2-i,n=i<=1?1:-1,s=t*t,r=pi?Math.sin(t*Math.PI/2):0,o=os*(pi?pi.top(r):Math.pow(1-Math.pow(t*.93,2.35),.53)),a=.16*s*s;return[n*wc(e)*(pi?pi.wid(r):Math.pow(1-Math.pow(t*.94,2.9),.42)),vi+a+e*(o-a)]};function Hh(i){let t=i.g.map(([n,s])=>[n,P(s)]),e=(i.bands||[]).map(([n,s,r])=>[n,n+s,P(r)]);return n=>{for(let a of e)if(n>=a[0]&&n<a[1])return a[2];let s=0;for(;s<t.length-1&&t[s+1][0]<=n;)s++;let r=t[s],o=t[Math.min(s+1,t.length-1)];return ei(r[1],o[1],o[0]>r[0]?Je((n-r[0])/(o[0]-r[0])):0)}}function Lh(i,t){let e=[0,.05,.1,Du,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(let[n]of i.g)e.push(1-n);for(let[n,s]of i.bands||[])e.push(1-n,1-n-s);if(t){e.push(.2,.5);for(let n=1;n<24;n++)e.push(n/24);for(let n=0;n<34;n++)e.push(.7+n*.0088)}return e.filter(n=>n>=0&&n<=1).sort((n,s)=>n-s).filter((n,s,r)=>!s||n-r[s-1]>.004)}function Dn(i,t,e,n,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,p=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),m=Math.sin(p),x=Math.cos(p),d=n+f*r,g=s+u*r,b=n+m*r,O=s+x*r;i.squad([t,d,g],[e,d,g],[e,b,O],[t,b,O],[0,f,u],[0,f,u],[0,m,x],[0,m,x],a),l&&(i.tri([e,n,s],[e,b,O],[e,d,g],l),i.tri([t,n,s],[t,d,g],[t,b,O],l))}}function Bn(i,t,e,n,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,p=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),m=Math.sin(p),x=Math.cos(p),d=t+u*r,g=e+f*r,b=t+x*r,O=e+m*r;i.squad([d,n,g],[d,s,g],[b,s,O],[b,n,O],[u,0,f],[u,0,f],[x,0,m],[x,0,m],a),i.tri([t,s,e],[b,s,O],[d,s,g],l)}}function js(i,t,e,n,s){let r=(a,l)=>[a,l[1],l[0]],o=0;for(let a=0;a<4;a++){let l=n[a],c=n[(a+1)%4];o+=l[0]*c[1]-c[0]*l[1]}o>0&&(n=[...n].reverse()),i.quad(...n.map(a=>r(e,a)),s),i.quad(...[...n].reverse().map(a=>r(t,a)),s);for(let a=0;a<4;a++){let l=n[a],c=n[(a+1)%4];i.quad(r(t,l),r(t,c),r(e,c),r(e,l),s)}}var Ks=.46,Cs=1.3,Du=.16;function x_(i){let t=new De,e=P("#a9b1bb"),n=P("#5d6672"),s=P("#14181d"),r=P("#8b949f");if(Dn(t,-.8,.8,0,0,.085,8,n,null),i>20)for(let o of[-.42,.3])Dn(t,o,o+.12,0,0,.3,i,r,P("#777f8a"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Dn(t,...a(.765,.8),0,0,Ks+.032,i,e),Dn(t,...a(.8,.93),0,0,Ks,i,e,e),Dn(t,...a(.93,.938),0,0,Ks*.83,i,n);for(let l=0;l<6;l++){let c=l/6*6.2832;Dn(t,...a(.938,.946),Math.sin(c)*.255,Math.cos(c)*.255,.062,i>20?8:5,s)}Dn(t,...a(.938,.975),0,0,.15,i>20?12:6,r)}return t}function __(i){let t=new De,e=P("#4b5461"),n=P("#7a8491"),s=P("#1b2026"),r=P("#c9962e"),o=i?14:6;for(let a of[1,-1]){let l=(h,p)=>a>0?[h,p]:[-p,-h],c=(h,p,f,u)=>js(t,...l(h,p),f,u);c(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],e);for(let h of[1,-1]){let p=f=>f.map(u=>[u[0]*h,u[1]]);c(1.04,1.17,p([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),e),c(1.04,1.17,p([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),e),c(1.06,1.15,p([[.5,.46],[.5,.56],[Cs,.53],[Cs,.4]]),n),Dn(t,...l(.99,1.17),Ks,h*Cs,.145,o,e,n),Dn(t,...l(1.17,1.2),Ks,h*Cs,.085,o,n,s);for(let f=0;f<(i?4:2);f++)Bn(t,a*1.1,h*Cs,.6+f*.05,.63+f*.05,.095,o,f%2?n:r);t.box(rt,...l(.7,1),.86,.98,h*1.74-.05,h*1.74+.05,e),i&&t.box(rt,...l(.8,.9),.08,.5,h*1.86-.025,h*1.86+.025,s)}for(let h=0;h<4;h++)Bn(t,a*1.02,0,.64+h*.09,.715+h*.09,h%2?.24:.27,o,s);Dn(t,...l(1.17,1.2),.54,-.42,.05,8,n),t.box(rt,...l(1.18,1.25),.6,.66,-.95,.25,r),t.box(rt,...l(1.17,1.23),.58,.68,.25,.75,n)}t.box(rt,-1.04,1.04,.46,.7,-.28,.28,e);for(let a of[1,-1])t.box(rt,-.62,.28,.28,.66,a*.72-.24,a*.72+.24,s),t.box(rt,.3,.66,.4,.66,a*.86-.12,a*.86+.12,n);return t}function o0(i,t,e){let n=new De,s=new De,r=new De,o=new De,a=new De,l=new De,c=new De,h=new De,p=[],f=[],u=Hh(i),m=-$s/2,x=$s/2,d=t?m+bc:m,g=Lh(i,!1),b=.2,O=P("#b9bfc8"),R=P("#12181f"),z=P("#0b1016"),L=P("#59616b"),M=H=>H>.93&&!i.rf?ei(u(1-H),O,.55):u(1-H),E=g.reduce((H,st)=>Math.abs(st-Du)<Math.abs(H-Du)?st:H,9),et=vi+E*os,$=[t?d+2.45:m+4,x-4],W=$.map(H=>[H-2.02,H+2.02]),G=H=>d-bc*Math.sin(H*Math.PI/2),X=H=>[...H,...H.slice(0,-1).reverse().map(st=>2-st)],y=(H,st)=>{let pt=Pi(Je(H-.004,0,2),st),Gt=Pi(Je(H+.004,0,2),st),It=Gt[1]-pt[1],Dt=pt[0]-Gt[0],Ft=0,ct=Math.hypot(It,Dt)||1;if(It/=ct,Dt/=ct,st>0){let ie=Math.min(1,st+.02),_t=Math.max(0,st-.02),Lt=Pi(H,ie),Z=Pi(H,_t),fe=G(ie)-G(_t)||-.01;Ft=-(It*(Lt[0]-Z[0])+Dt*(Lt[1]-Z[1]))/fe}let yt=Math.hypot(It,Dt,Ft)||1;return[It/yt,Dt/yt,Ft/yt]};{let H=X(g),st=t?d:m+b,pt=x-b;for(let Dt=0;Dt<H.length-1;Dt++){let Ft=Pi(H[Dt],0),ct=Pi(H[Dt+1],0),yt=(H[Dt]+H[Dt+1])/2,ie=yt<=1?yt:2-yt,_t=y(H[Dt],0),Lt=y(H[Dt+1],0);for(let[Z,fe]of ie<E?[[st,W[0][0]],[W[0][1],W[1][0]],[W[1][1],pt]]:[[st,pt]])fe>Z&&n.squad([Ft[0],Ft[1],Z],[ct[0],ct[1],Z],[ct[0],ct[1],fe],[Ft[0],Ft[1],fe],_t,Lt,Lt,_t,M(ie))}let Gt=(Dt,Ft,ct,yt,ie)=>{let _t=e?5:3,Lt=de=>{let se=de/_t*Math.PI/2,Ce=1-Math.cos(se),xe=Math.sin(se);return Z.map(Ne=>{let Y=Pi(Ne,ct),A=y(Ne,ct),At=Math.hypot(A[0],A[1])||1,ae=A[0]/At,te=A[1]/At;return{p:[Y[0]-ae*yt*Ce,Math.max(vi,Y[1]-te*yt*Ce),Dt+Ft*yt*xe],n:[ae*Math.cos(se),te*Math.cos(se),Ft*xe]}})},Z=ct?X(Lh(i,!0)):H,fe=Lt(0);for(let de=1;de<=_t;de++){let se=Lt(de);for(let Ce=0;Ce<Z.length-1;Ce++){let xe=(Z[Ce]+Z[Ce+1])/2,Ne=ie(xe<=1?xe:2-xe),Y=fe[Ce],A=fe[Ce+1],At=se[Ce+1],ae=se[Ce];Ft>0?n.squad(Y.p,A.p,At.p,ae.p,Y.n,A.n,At.n,ae.n,Ne):n.squad(ae.p,At.p,A.p,Y.p,ae.n,At.n,A.n,Y.n,Ne)}fe=se}let Te=Z.length-1;for(let de=0;de<Te/2;de++){let se=fe[de].p,Ce=fe[de+1].p,xe=fe[Te-de-1].p,Ne=fe[Te-de].p,Y=(Z[de]+Z[de+1])/2,A=ie(Y);Ft>0?n.quad(Ne,se,Ce,xe,A,[0,0,1]):n.quad(se,Ne,xe,Ce,A,[0,0,-1])}},It=Dt=>gt(M(Dt),.8);if(Gt(x-b,1,0,b,It),!t)Gt(m+b,-1,0,b,It);else{let Dt=X(Lh(i,e)),Ft=Dt.length-1,ct=Dt.map(yt=>{let ie=Pi(yt,1);return{p:[ie[0],ie[1],G(1)],n:y(yt,1)}});for(let yt=0;yt<Ft/2;yt++){let ie=ct[yt],_t=ct[yt+1],Lt=ct[Ft-yt-1],Z=ct[Ft-yt];n.squad(ie.p,Z.p,Lt.p,_t.p,ie.n,Z.n,Lt.n,_t.n,u(1-(Dt[yt]+Dt[yt+1])/2))}}}let C=(H,st,pt,Gt,It)=>n.quad([-H,st,pt],[H,st,pt],[H,st,Gt],[-H,st,Gt],It,[0,-1,0]);for(let[H,st]of W)C(1.58,et,H,st,R),n.quad([-1.56,vi,H],[1.56,vi,H],[1.56,et,H],[-1.56,et,H],R,[0,0,1]),n.quad([1.56,vi,st],[-1.56,vi,st],[-1.56,et,st],[1.56,et,st],R,[0,0,-1]);C(1.4,vi,W[0][1],W[1][0],R);let J=(H,st)=>wc(Je((H-vi)/os,0,1))+st,D=(H,st,pt,Gt,It)=>{let Dt=0,Ft=0;for(let ct of pt)Dt+=ct[0]/pt.length,Ft+=ct[1]/pt.length;for(let ct=0;ct<pt.length;ct++){let yt=pt[ct],ie=pt[(ct+1)%pt.length],_t=Lt=>[st*J(Lt[1],Gt),Lt[1],Lt[0]];st>0?H.tri(_t([Dt,Ft]),_t(ie),_t(yt),It,[1,0,0]):H.tri(_t([Dt,Ft]),_t(yt),_t(ie),It,[-1,0,0])}},B=(H,st,pt,Gt,It,Dt=e?4:2)=>{let Ft=[];for(let[ct,yt,ie]of[[st-It,Gt-It,0],[H+It,Gt-It,1],[H+It,pt+It,2],[st-It,pt+It,3]])for(let _t=0;_t<=Dt;_t++){let Lt=(ie+_t/Dt)*Math.PI/2;Ft.push([ct+Math.cos(Lt)*It,yt+Math.sin(Lt)*It])}return Ft},w=(H,st,pt,Gt,It,Dt,Ft,ct)=>{let yt=[It,...g.filter(ie=>ie>It+.002&&ie<Dt-.002),Dt];for(let ie=0;ie<yt.length-1;ie++){let _t=Pi(yt[ie],0),Lt=Pi(yt[ie+1],0),Z=st*(_t[0]+Ft),fe=st*(Lt[0]+Ft);st>0?H.quad([Z,_t[1],Gt],[Z,_t[1],pt],[fe,Lt[1],pt],[fe,Lt[1],Gt],ct):H.quad([Z,_t[1],pt],[Z,_t[1],Gt],[fe,Lt[1],Gt],[fe,Lt[1],pt],ct)}},U=H=>vi+H*os;if(t){let H=Lh(i,e),st=X(H),pt=[];{let Ft=e?44:20;for(let ct=0;ct<=Ft;ct++)pt.push(1-Math.pow(1-ct/Ft,1.25))}for(let Ft=0;Ft<pt.length-1;Ft++){let ct=pt[Ft],yt=pt[Ft+1],ie=(ct+yt)/2;for(let _t=0;_t<st.length-1;_t++){let Lt=Pi(st[_t],ct),Z=Pi(st[_t+1],ct),fe=Pi(st[_t+1],yt),Te=Pi(st[_t],yt),de=(st[_t]+st[_t+1])/2,se=de<=1?de:2-de;n.squad([Te[0],Te[1],G(yt)],[fe[0],fe[1],G(yt)],[Z[0],Z[1],G(ct)],[Lt[0],Lt[1],G(ct)],y(st[_t],yt),y(st[_t+1],yt),y(st[_t+1],ct),y(st[_t],ct),ei(M(se),u(1-se),bn(.02,.2,ct)))}}let Gt=(Ft,ct,yt,ie,_t,Lt)=>It(Ft,(Z,fe)=>[kt(kt(ct[0][0],ct[1][0],Z),kt(ct[3][0],ct[2][0],Z),fe),kt(kt(ct[0][1],ct[1][1],Z),kt(ct[3][1],ct[2][1],Z),fe)],yt,ie,_t,Lt),It=(Ft,ct,yt,ie,_t=6,Lt=3)=>{let Z=(fe,Te)=>{let[de,se]=ct(fe,Te),Ce=Pi(de,se),xe=y(de,se);return[[Ce[0]+xe[0]*yt,Ce[1]+xe[1]*yt,G(se)+xe[2]*yt],xe]};for(let fe=0;fe<_t;fe++)for(let Te=0;Te<Lt;Te++){let de=Z(fe/_t,Te/Lt),se=Z((fe+1)/_t,Te/Lt),Ce=Z((fe+1)/_t,(Te+1)/Lt),xe=Z(fe/_t,(Te+1)/Lt),Ne=[0,1,2].map(At=>se[0][At]-de[0][At]),Y=[0,1,2].map(At=>Ce[0][At]-de[0][At]);(Ne[1]*Y[2]-Ne[2]*Y[1])*de[1][0]+(Ne[2]*Y[0]-Ne[0]*Y[2])*de[1][1]+(Ne[0]*Y[1]-Ne[1]*Y[0])*de[1][2]>0?Ft.squad(de[0],se[0],Ce[0],xe[0],de[1],se[1],Ce[1],xe[1],ie):Ft.squad(xe[0],Ce[0],se[0],de[0],xe[1],Ce[1],se[1],de[1],ie)}},Dt=Ft=>(ct,yt)=>{let ie=(yt-.5)*2,_t=kt(pi?pi.w[0]:.27,pi?pi.w[1]:.78,yt)+ie*Ft*.5,Lt=Math.pow(Math.max(0,1-Math.pow(Math.abs(ie),3.2)),.5)*(.245-.07*Math.abs(ie))+Ft;return[1+(ct*2-1)*Lt,_t]};It(s,Dt(.012),.012,L,e?28:12,e?48:20),It(r,Dt(0),.022,z,e?28:12,e?48:20);for(let Ft of[0,1]){let ct=Lt=>Ft?2-Lt:Lt,yt=Lt=>Lt.map(Z=>[ct(Z[0]),Z[1]]),ie=Lt=>yt(pi?Lt.map(Z=>[Z[0],1-(1-Z[1])*pi.ls]):Lt),_t=Lt=>pi?kt(pi.w[0],pi.w[1],(Lt-.27)/.51):Lt;Gt(r,ie([[.5,.8],[.46,.985],[.6,.985],[.66,.8]]),.012,z,8,3),Gt(c,ie([[.535,.865],[.505,.97],[.57,.97],[.6,.865]]),.03,[1,1,1],5,2),Gt(c,ie([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1),Gt(h,ie([[.515,.815],[.49,.965],[.5,.965],[.528,.815]]),.03,[1,1,1],6,1),Gt(r,yt([[.5,.07],[.5,.2],[.7,.17],[.7,.07]]),.012,z,4,3),Gt(s,yt([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,L,14,1),Gt(s,yt([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,L,1,8);for(let[Lt,Z]of[[[.955,.735],[.86,.56]]])Gt(s,yt([[Lt[0],_t(Lt[1])],[Z[0],_t(Z[1])],[Z[0]+.012,_t(Z[1])+.008],[Lt[0]+.012,_t(Lt[1])+.008]]),.035,P("#2b3138"),6,1)}pi||Gt(s,[[.9,.8],[1.1,.8],[1.1,.806],[.9,.806]],.008,L,6,1);{let Ft=G(1)-.005,ct=.78,yt=1.18;for(let[ie,_t,Lt,Z]of[[-.36,.36,ct,ct+.02],[-.36,.36,yt,yt+.02],[-.38,-.36,ct,yt+.02],[.36,.38,ct,yt+.02]])s.box(rt,ie,_t,Lt,Z,Ft-.02,Ft+.1,L)}{let Ft=[];for(let ie=0;ie<=10;ie++){let _t=.42+ie*.058,Lt=Pi(0,_t);Ft.push([Lt[0]*.97,G(_t)])}let ct=[...Ft,...Ft.map(ie=>[-ie[0],ie[1]]).reverse()],yt=P("#2a3038");ct.splice(11,0,[.4,G(1)-.17],[-.4,G(1)-.17]);for(let ie=0;ie<ct.length-1;ie++){let _t=ct[ie],Lt=ct[ie+1];s.quad([Lt[0],.14,Lt[1]+.12],[_t[0],.14,_t[1]+.12],[_t[0],.6,_t[1]],[Lt[0],.6,Lt[1]],yt),s.quad([Lt[0],.2,Lt[1]+.09],[_t[0],.2,_t[1]+.09],[_t[0],.25,_t[1]+.06],[Lt[0],.25,Lt[1]+.06],P("#c9962e"))}}f.push([d+4.75,d+10.4])}let k=i.win!=="box",nt=1-i.wy,wt=1-i.wy-i.wh,it=[t?d+1.5:m+1.8,x-1.8],Ct=it[0]+1.1,Et=it[1]-1.1,Ut=[1,.83,.55],Xt=[.98,.9,.72];for(let H of[1,-1]){let st=H>0?a:l;(i.wy2!=null?[[wt,nt],[1-i.wy2-i.wh,1-i.wy2]]:[[wt,nt]]).forEach(([ct,yt],ie)=>{let _t=U(ct),Lt=U(yt);k&&(D(s,H,B(Ct-.2,Et+.2,_t-.1,Lt+.1,.16),.008,L),D(r,H,B(Ct-.17,Et+.17,_t-.07,Lt+.07,.14),.014,z));let Z=Math.max(4,Math.round((Et-Ct)/1.75)),fe=(Et-Ct)/Z;for(let Te=0;Te<Z;Te++){let de=Ct+Te*fe+.09,se=Ct+(Te+1)*fe-.09;if(k?Te&&w(s,H,de-.12,de-.06,ct-.01,yt+.01,.02,P("#262d35")):(D(s,H,B(de-.07,se+.07,_t-.07,Lt+.07,.14),.01,L),D(r,H,B(de,se,_t,Lt,.1),.016,z)),!ie&&Te===(H>0?0:Z-1)&&k){p.push([H,de+.04,se-.04,_t+.3*(Lt-_t),_t+.78*(Lt-_t)]);continue}let Ce=Te%5===3?Xt:Ut,xe=kt(_t,Lt,.4),Ne=.022;if(D(o,H,B(de+.05,se-.05,xe,Lt-.05,.07,2),Ne,Ce),e&&!ie)for(let A of[1,3]){let At=Ke(Te*7+A,H*3+(t?9:2));if(At>.68)continue;let ae=kt(de+.05,se-.05,(A+.5)/5),te=xe+.02,_e=P(jn[(At*97|0)%jn.length]);D(s,H,B(ae-.15,ae+.15,te-.05,te+.13,.05,2),.026,gt(_e,.5)),D(s,H,B(ae-.085,ae+.085,te+.12,te+.32,.08,3),.026,gt(P(Di[(At*61|0)%Di.length]),.6))}let Y=e?5:1;for(let A=0;A<Y;A++){let At=kt(de+.05,se-.05,A/Y),ae=kt(de+.05,se-.05,(A+1)/Y);D(o,H,[[At,_t+.05],[At,xe+.07*(A%2?1:0)],[ae,xe+.07*(A%2?1:0)],[ae,_t+.05]].reverse(),Ne,gt(Ce,A%2?.26:.9))}}});let pt=E+.012,Gt=os>4?.62:.74;for(let ct of it){w(s,H,ct-.72,ct+.72,pt-.012,Gt+.018,.006,L),w(s,H,ct-.64,ct+.64,pt,Gt,.012,R),w(o,H,ct-.6,ct+.6,pt,Gt,.016,[.9,.74,.5]);for(let Lt of[-.36,.36])w(s,H,ct+Lt-.02,ct+Lt+.02,pt,Gt,.02,P("#e0b13a"));let yt=[pt,...g.filter(Lt=>Lt>pt+.003&&Lt<Gt-.003),Gt];for(let Lt=0;Lt<yt.length-1;Lt++)w(st,H,ct-.62,ct+.62,yt[Lt],yt[Lt+1],.034,gt(u(1-(yt[Lt]+yt[Lt+1])/2),.95));let ie=Gt-.29,_t=Gt-.05;D(st,H,B(ct-.31,ct+.31,U(ie),U(_t),.13),.04,R),D(st,H,B(ct-.27,ct+.27,U(ie+.01),U(_t-.01),.1),.046,P("#1d2a38")),D(st,H,B(ct+.4,ct+.47,U(.36),U(.5),.03,1),.05,P("#aeb6bf")),D(s,H,B(ct-.12,ct+.12,U(Gt+.025),U(Gt+.042),.02,1),.03,P("#d98a2b")),w(s,H,ct-.6,ct+.6,pt-.03,pt-.012,.07,P("#c7ccd2"))}w(s,H,t?d:m+b,x-b,.806,.811,.008,L);let It=W[0][1]+.35,Dt=W[1][0]-.35,Ft=5;for(let ct=0;ct<=Ft;ct++){let yt=kt(It,Dt,ct/Ft);w(s,H,yt-.012,yt+.012,.02,E+.03,.006,L)}if(w(s,H,It,Dt,E+.028,E+.033,.006,L),e)for(let ct of[0,2,3]){let yt=kt(It,Dt,ct/Ft)+.3,ie=kt(It,Dt,(ct+1)/Ft)-.3;w(s,H,yt,ie,.045,E-.012,.008,P("#2a3139"));for(let _t=0;_t<5;_t++)w(s,H,yt+.06,ie-.06,.052+_t*.018,.058+_t*.018,.016,P("#79828d"))}for(let[ct,yt]of W)for(let[ie,_t]of[[ct,1],[yt,-1]]){let Lt=gt(M(E-.02),.97),Z=.2,fe=et;D(n,H,_t>0?[[ie,fe],[ie,fe-Z],[ie+Z*.3,fe-Z*.3],[ie+Z,fe]]:[[ie,fe],[ie-Z,fe],[ie-Z*.3,fe-Z*.3],[ie,fe-Z]],0,Lt)}}let at=P("#a7aeb8"),zt=vi+os,q=P("#2c333c");for(let H of t?[1,7.5]:[-7.5,0,7.5]){let st=H-1.6,pt=H+1.6,Gt=zt-.3,It=zt+.14,Dt=(_t,Lt,Z)=>[_t,Lt,Z],Ft=1.12,ct=.94,yt=.18,ie=gt(at,1.1);if(n.quad(Dt(-ct,It,pt-yt),Dt(ct,It,pt-yt),Dt(ct,It,st+yt),Dt(-ct,It,st+yt),ie),n.quad(Dt(Ft,Gt,pt),Dt(Ft,Gt,st),Dt(ct,It,st+yt),Dt(ct,It,pt-yt),at),n.quad(Dt(-Ft,Gt,st),Dt(-Ft,Gt,pt),Dt(-ct,It,pt-yt),Dt(-ct,It,st+yt),at),n.quad(Dt(-Ft,Gt,pt),Dt(Ft,Gt,pt),Dt(ct,It,pt-yt),Dt(-ct,It,pt-yt),at),n.quad(Dt(Ft,Gt,st),Dt(-Ft,Gt,st),Dt(-ct,It,st+yt),Dt(ct,It,st+yt),at),e)for(let _t of[-.72,.72]){Bn(s,0,H+_t,It-.02,It+.035,.5,18,gt(at,.8),gt(at,.8)),Bn(s,0,H+_t,It,It+.04,.43,18,q);for(let Lt=0;Lt<3;Lt++){let Z=Lt*1.047,fe=Math.sin(Z)*.43,Te=Math.cos(Z)*.43,de=.022;s.up([-Te-fe*de,It+.05,H+_t-fe+Te*de],[-Te+fe*de,It+.05,H+_t-fe-Te*de],[Te+fe*de,It+.05,H+_t+fe-Te*de],[Te-fe*de,It+.05,H+_t+fe+Te*de],P("#8d96a1"))}Bn(s,0,H+_t,It,It+.06,.1,10,at)}}for(let H of[-1.22,1.22])s.box(rt,H-.05,H+.05,U(wc(.94)>1.2?.955:.93)-.02,U(.965),t?d+.6:m+.6,x-.6,gt(at,.82));if(t){s.box(rt,-.05,.05,zt-.05,zt+.3,d+.5,d+.75,q);for(let H of[-.16,.16])Dn(s,H-.05,H+.05,zt+.03,d-.1,.06,8,P("#c7ccd2"))}{let H=W[0][1]+.4,st=W[1][0]-.4,pt=(H+st)/2;for(let[Gt,It,Dt,Ft]of[[H,pt-1.4,1.22,.2],[pt-1.1,pt+.9,1.1,.28],[pt+1.2,st,1.22,.18]])s.box(rt,-Dt,Dt,Ft,vi+.04,Gt,It,q);if(e)for(let Gt of[1,-1])Dn(s,Gt>0?.5:-1.16,Gt>0?1.16:-.5,.3,pt+1.05,.12,10,P("#6c7682"))}for(let H of t?[x-1.1]:[m+1.1,x-1.1])s.box(rt,-.35,.35,.62,.95,H-.6,H+.6,q);return{body:n,det:s,gls:r,glow:o,doorR:a,doorL:l,lamp:c,tail:h,led:p,name:f,bg:$,dz:it}}function y_(i){let t=new De,e=P("#2b3138"),n=P("#454e59"),s=i?8:4,r=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],o=-mo/2-.04,a=mo/2+.04,l=(h,p)=>[wc(h)*p,1+(h*os+vi-1)*p],c=h=>{let p=r.map(f=>l(f,h));return[...p,...p.slice(0,-1).reverse().map(f=>[-f[0],f[1]])]};for(let h=0;h<s;h++){let p=kt(o,a,h/s),f=kt(o,a,(h+1)/s),u=c(h%2?.93:.87),m=c(h%2?.87:.93);for(let x=0;x<u.length-1;x++)t.quad([u[x][0],u[x][1],p],[u[x+1][0],u[x+1][1],p],[m[x+1][0],m[x+1][1],f],[m[x][0],m[x][1],f],h%2?e:n)}t.box(rt,-.2,.2,.62,.86,o-.5,a+.5,e),t.box(rt,-.3,.3,.56,.92,-.1,.1,P("#6c7682"));for(let h of[-.85,-.6,.6,.85])for(let p=0;p<4;p++){let f=g=>.95-.28*Math.sin(g*Math.PI),u=p/4,m=(p+1)/4,x=kt(o,a,u),d=kt(o,a,m);js(t,h-.03,h+.03,[[x,f(u)],[d,f(m)],[d,f(m)-.06],[x,f(u)-.06]],P("#1b2026"))}return t}function Ru(i,t,e){let n=[],s=[],r=[];for(let[a,l,c,h,p]of i){let f=d=>a*(e||wc((d-vi)/os)+t),[u,m]=a>0?[c,l]:[l,c],x=[[f(h),h,u,0,0],[f(h),h,m,1,0],[f(p),p,m,1,1],[f(p),p,u,0,1]];for(let d of[0,1,2,0,2,3])n.push(x[d][0],x[d][1],x[d][2]),s.push(x[d][3],x[d][4]),r.push(a,0,0)}let o=new Xn;return o.setAttribute("position",new cn(n,3)),o.setAttribute("normal",new cn(r,3)),o.setAttribute("uv",new cn(s,2)),o}function Cu(i="#39424e",t=5.53){let e=new De,n=P(i),s=vi+os,r=s+Math.max(.85,(t-s-.2)*.52),o=(a,l,c,h,p,f)=>{let u=[a-f,l,c],m=[a+f,l,c],x=[a+f,h,p],d=[a-f,h,p];e.quad(u,m,x,d,n,[0,1,0]),e.quad(m,u,d,x,n,[0,1,0])};e.box(rt,-.75,.75,s-.05,s+.2,-.9,.9,n);for(let a of[-.45,.45])o(a,s+.2,.7,r,-.8,.05),o(a*.8,r,-.8,t-.03,.15,.035);return e.box(rt,-.9,.9,t-.07,t,.02,.12,n),e.box(rt,-.9,.9,t-.07,t,.3,.4,n),e}var Li=23,Wi=.64,Iu=.45,Es=20.6,zh=1.62,Hi=1.05,Xr=2.95,ds=Li/5.4,Wr=.52*ds,gr=.46,qr=1.25;function We(i,t,e,n,s){let[r,o,a]=t,l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],c=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],h=(l[1]*c[2]-l[2]*c[1])*e[0]+(l[2]*c[0]-l[0]*c[2])*e[1]+(l[0]*c[1]-l[1]*c[0])*e[2],p=s||[e,e,e,e];h>=0?i.squad(...t,...p,n):i.squad(t[3],t[2],t[1],t[0],p[3],p[2],p[1],p[0],n)}var Fn=(i,t,e,n,s)=>{let r=o=>[t*e,o[1],o[0]];for(let o=1;o<n.length-1;o++){let a=n[0],l=n[o],c=n[o+1];((l[1]-a[1])*(c[0]-a[0])-(l[0]-a[0])*(c[1]-a[1]))*t>0?i.tri(r(a),r(l),r(c),s,[t,0,0]):i.tri(r(a),r(c),r(l),s,[t,0,0])}},He=(i,t,e,n,s,r,o,a)=>Fn(i,t,e,[[n,r],[s,r],[s,o],[n,o]],a),mi=(i,t,e,n,s,r=2)=>{let o=[];for(let[a,l,c]of[[t-s,n-s,0],[i+s,n-s,1],[i+s,e+s,2],[t-s,e+s,3]])for(let h=0;h<=r;h++){let p=(c+h/r)*Math.PI/2;o.push([a+Math.cos(p)*s,l+Math.sin(p)*s])}return o},m0=(i,t,e,n)=>{let s=(t-i-e*n)/(e+1);return Array.from({length:e},(r,o)=>i+s+o*(n+s))};function Pu(i){let t=i.p.length;for(let e=0;e<t;e+=3)i.p.push(-i.p[e],i.p[e+1],-i.p[e+2]),i.n.push(-i.n[e],i.n[e+1],-i.n[e+2]),i.c.push(i.c[e],i.c[e+1],i.c[e+2]);return i}function pa(i,t,e,n,s=1){let r=P("#6A6561"),o=P("#1C1D21"),a=n?12:7,l=(h,p)=>e>0?[t+h*s,t+p*s]:[t-p*s,t-h*s],c=(h,p,f,u,m,x)=>{let[d,g]=l(f,u);for(let b=0;b<a;b++){let O=b/a*6.2832,R=(b+1)/a*6.2832,z=[Math.cos(O),Math.sin(O)],L=[Math.cos(R),Math.sin(R)];We(i,[[h+z[0]*m,p+z[1]*m,d],[h+z[0]*m,p+z[1]*m,g],[h+L[0]*m,p+L[1]*m,g],[h+L[0]*m,p+L[1]*m,d]],[z[0],z[1],0],x);let M=e>0?g:d;i.tri(...e>0?[[h,p,M],[h+z[0]*m,p+z[1]*m,M],[h+L[0]*m,p+L[1]*m,M]]:[[h,p,M],[h+L[0]*m,p+L[1]*m,M],[h+z[0]*m,p+z[1]*m,M]],x)}};for(let h of[-.87,.87])c(h,1.08,0,.36,.12,r),c(h,1.08,.36,.5,.085,P("#A8ACB2")),c(h,1.08,.49,.55,.23,o);i.box(rt,-.16,.16,.94,1.16,...l(0,.42),o),i.box(rt,-.06,.06,.72,1,...l(.3,.5),r);for(let h of[-.5,.5])i.box(rt,h-.035,h+.035,.55,1,...l(.08,.16),o)}function v_(i,t,e,n){let s=new De,r=new De,o=new De,a=new De,l=new De,c=new De,h=[],p=i.k==="dd",f=i.k||"g",u=p?.95:Hi,m=p?3.35:Xr,x=q=>u+(1-q)*m,d=-Li/2,g=Li/2,b=zh,O=(q,H=0)=>Ke(q*7+n*31,H+3),R=q=>P(q),z=R("#B9BCC1"),L=R("#15181d"),M=R("#2c3037"),E=R("#6a7078"),et=R("#0d131a"),$=R("#aab1b9"),W=R(i.rail||"#D8DCE2"),G=i.g?Hh(i):null,X=R(i.door||i.g[Math.min(1,i.g.length-1)][1]),y=q=>q<.15?G?ei(G(.02),z,.7):z:G?G(q):R(f==="icf"?q<.33?i.body:q<.64?i.band:i.body2:f==="lhb"?q<.71?i.body:i.low:f==="vis"&&q>.78&&q<.85?i.teal:i.body),C=i.four?[Wr,Wr+(Li-2*Wr)/3,Li-Wr-(Li-2*Wr)/3,Li-Wr].map(q=>d+q):[d+Wr,g-Wr],J=qr-.06,D=x(p?.24:.2);{let q=new Set([.15,1,(u+m-J)/m,(u+m-D)/m]);if(i.g){for(let[It]of i.g)q.add(It);for(let[It,Dt]of i.bands||[])q.add(It),q.add(It+Dt)}else for(let It of f==="icf"?[.33,.64]:f==="lhb"?[.71]:f==="vis"?[.78,.85]:[])q.add(It);let H=[...q].filter(It=>It>=.15&&It<=1).sort((It,Dt)=>It-Dt),st=[d,...C.flatMap(It=>[It-gr,It+gr]),g];for(let It of[1,-1])for(let Dt=0;Dt<H.length-1;Dt++){let Ft=x(H[Dt+1]),ct=x(H[Dt]),yt=(H[Dt]+H[Dt+1])/2,ie=y(yt);if(!(H[Dt+1]-H[Dt]<.001))for(let _t=0;_t<st.length-1;_t++)_t%2&&(Ft+ct)/2>J&&(Ft+ct)/2<D||He(s,It,b,st[_t],st[_t+1],Ft,ct,ie)}let pt=t?9:5,Gt=[];for(let It=0;It<=pt*2;It++){let Dt=It/(pt*2)*Math.PI,Ft=Math.sin(Dt),ct=Math.cos(Dt);Gt.push([[Math.sign(ct)*Math.pow(Math.abs(ct),.72)*b,x(.15)+Math.pow(Ft,.86)*m*.15],[ct*.9,Ft+.12]])}for(let It=0;It<Gt.length-1;It++){let[Dt,Ft]=Gt[It],[ct,yt]=Gt[It+1],ie=y(.15-Math.sin((It+.5)/(pt*2)*Math.PI)*.15);We(s,[[Dt[0],Dt[1],d],[Dt[0],Dt[1],g],[ct[0],ct[1],g],[ct[0],ct[1],d]],[(Ft[0]+yt[0])/2,(Ft[1]+yt[1])/2,0],ie,[[...Ft,0],[...Ft,0],[...yt,0],[...yt,0]]);for(let[_t,Lt]of[[d,-1],[g,1]])We(s,[[Dt[0],Dt[1],_t],[ct[0],ct[1],_t],[ct[0],u,_t],[Dt[0],u,_t]],[0,0,Lt],gt(y(.9),.85))}for(let It of[d+.02,g-.02])for(let Dt of[-b,b])r.box(rt,Dt-.03,Dt+.03,u,x(.15),It-.05,It+.05,gt(y(.3),.8));for(let It of[1,-1])r.box(rt,...It>0?[b-.02,b+.035]:[-b-.035,-b+.02],x(.15)-.03,x(.15)+.02,d,g,gt(z,.75)),He(r,It,b+.006,d,g,u,u+.05,M);We(s,[[-b,u,d],[b,u,d],[b,u,g],[-b,u,g]],[0,-1,0],L)}let B=(q,H,st=.004)=>{for(let pt of[1,-1])for(let Gt of[1,-1])Fn(r,pt,b+st,q.map(([It,Dt])=>[Gt*(Li/2-It*ds),x(Dt)]),R(H))};if(f==="lhb"&&(B([[0,.15],[.37,.71],[.37,1],[0,1]],i.low),i.flash))for(let q of[0,.1])for(let H of[1,-1])Fn(r,H,b+.005,[[.82+q,.88],[.87+q,.88],[1.02+q,.7],[.97+q,.7]].map(([st,pt])=>[g-st*ds,x(pt)]),R(i.body));if(f==="vis"&&(B([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],i.teal),B([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],i.teal),B([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],i.body,.006)),p)for(let q of[1,-1])Fn(r,q,b+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([H,st])=>[g-H*ds,x(st)]),R(i.mid));if(p){let q=1.66*ds;r.box(rt,-b,b,.42,u,d+q,g-q,R(i.mid))}let w=0,U=[.98,.92,.76],k=[1,.82,.52],nt=(q,H,st,pt,Gt)=>{let It=w++,Dt=x(pt),Ft=x(st),ct=q+H;for(let yt of[1,-1]){let ie=It*2+(yt>0?1:0);if(Fn(r,yt,b+.008,mi(q-.06,ct+.06,Dt-.06,Ft+.06,Gt?.03:.12),Gt?$:E),Gt&&O(ie,9)<.1){for(let Lt=0;Lt<6;Lt++)He(r,yt,b+.014,q,ct,kt(Dt,Ft,Lt/6)+.012,kt(Dt,Ft,(Lt+1)/6),R(Lt%2?"#86a9b5":"#A4CFDD"));continue}Fn(o,yt,b+.014,mi(q,ct,Dt,Ft,Gt?.02:.09),et);let _t=Gt?k:U;if(O(ie,5)<.9&&Fn(a,yt,b+.018,mi(q+.03,ct-.03,Dt+.03,Ft-.03,.04),gt(_t,.8)),t){let Lt=H>1.2?2:1;for(let Z=0;Z<Lt;Z++)if(O(ie,Z)<.72){let fe=kt(q,ct,(Z+.5)/Lt)+(O(ie,Z+20)-.5)*.2,Te=Dt+.02,de=gt(P(jn[O(ie,Z+40)*jn.length|0]),.55);Fn(r,yt,b+.021,mi(fe-.19,fe+.19,Te,Te+.24,.07),de),Fn(r,yt,b+.021,mi(fe-.095,fe+.095,Te+.23,Te+.45,.09,3),gt(P(Di[O(ie,Z+60)*Di.length|0]),.65))}}if(Gt)for(let Lt=1;Lt<(t?6:3);Lt++){let Z=kt(Dt,Ft,Lt/(t?6:3));He(r,yt,b+.028,q,ct,Z-.011,Z+.011,R("#c3cad1"))}else He(o,yt,b+.02,q+.05,q+.05,Dt,Ft,et)}},wt=(q,H,st,pt,Gt,It,Dt)=>m0(q,H,st,pt).forEach(Ft=>nt(Ft,pt,Gt,It,Dt)),it=gr+.28,Ct=C[0]+it,Et=C[C.length-1]-it,Ut=q=>g-q*ds,Xt=q=>{for(let st of[1,-1]){let pt=x(.95),Gt=x(.2);He(r,st,b+.006,q-1.12-.08,q+1.12+.08,pt-.04,Gt+.08,gt(X,.5)),He(r,st,b+.012,q-1.12,q+1.12,pt,Gt,ei(X,[1,1,1],.12));for(let It=1;It<(t?11:5);It++){let Dt=kt(pt,Gt,It/(t?11:5));He(r,st,b+.018,q-1.12,q+1.12,Dt-.014,Dt+.014,gt(X,.6))}He(r,st,b+.02,q-.02,q+.02,pt,Gt,L);for(let It of[-.2,.2])r.box(rt,...st>0?[b+.01,b+.06]:[-b-.06,-b-.01],1.95,2.3,q+It-.025,q+It+.025,R("#E4E6EA"));r.box(rt,...st>0?[b,b+.05]:[-b-.05,-b],Gt+.07,Gt+.12,q-1.12-1,q+1.12+1,E)}};if(i.van){let q=f==="icf"||f==="g",H=q?1:1.45;i.van===1?(Xt(Ut(1.95)),wt(Ct,Ut(2.42),q?6:4,H,.34,.6,q&&f==="icf"),nt(Ut(1.42),.8,.34,.6,0)):(Xt(Ut(1.5)),Xt(Ut(3.9)),wt(Ut(3.35),Ut(2.05),2,H,.34,.6,q))}else if(f==="icf")i.tin?wt(Ct,Et,9,1.28,.36,.61,0):C.slice(1).forEach((q,H)=>wt(C[H]+it,q-it,i.four?3:11,i.four?1.15:1.02,.36,.61,1));else if(f==="lhb")wt(Ct,Et,i.n,i.w*ds,.31,.59,0);else if(f==="vis"){wt(Ct+.6,Et-.6,6,2.25,.2,.68,0);let q=Ct+.6,H=Et-.6,st=6;for(let pt=0;pt<st;pt++){let Gt=kt(q,H,pt/st)+.12,It=kt(q,H,(pt+1)/st)-.12;for(let Dt of[1,-1]){let Ft=(yt,ie,_t)=>[Dt*yt,ie,_t],ct=x(0);We(o,[Ft(1.42,ct-.16,Gt),Ft(1.42,ct-.16,It),Ft(.18,ct+.035,It),Ft(.18,ct+.035,Gt)],[Dt*.3,1,0],R("#2a5a68")),We(a,[Ft(1.4,ct-.13,Gt+.05),Ft(1.4,ct-.13,It-.05),Ft(.2,ct+.055,It-.05),Ft(.2,ct+.055,Gt+.05)],[Dt*.3,1,0],[.6,.5,.34])}}}else p?(wt(Ct+.4,Et-.4,7,1.35,.2,.42,0),wt(d+1.75*ds,g-1.75*ds,6,1.3,.7,.93,0)):wt(Ct,Et,9,1.3,i.wy||.28,(i.wy||.28)+(i.wh||.26),0);let at=R("#b9b3a4"),zt=(q,H,st,pt,Gt)=>{let It=P(jn[O(pt,71)*jn.length|0]),Dt=P(Di[O(pt,72)*Di.length|0]),Ft=qr;q.box(rt,H-.11,H+.11,Ft,Ft+.8,st-.15,st+.15,R("#2b3240")),q.box(rt,H-.13,H+.13,Ft+.78,Ft+1.38,st-.2,st+.2,It),q.box(rt,H-.1,H+.1,Ft+1.42,Ft+1.66,st-.095,st+.095,Dt),q.box(rt,H-.11,H+.11,Ft+1.6,Ft+1.72,st-.105,st+.105,L),q.box(rt,...Gt>0?[H,H+.42]:[H-.42,H],Ft+1.1,Ft+1.2,st+.17,st+.26,Dt)};if(C.forEach((q,H)=>{for(let st of[1,-1]){let pt=q-gr,Gt=q+gr,It=st*.55,Dt=st*b,Ft=[st,0,0];We(r,[[It,J,pt],[It,J,Gt],[It,D,Gt],[It,D,pt]],Ft,at),We(a,[[It+st*.02,J,pt],[It+st*.02,J,Gt],[It+st*.02,D,Gt],[It+st*.02,D,pt]],Ft,[.62,.5,.32]),We(r,[[It,J,pt],[Dt,J,pt],[Dt,D,pt],[It,D,pt]],[0,0,1],gt(at,.8)),We(r,[[It,J,Gt],[Dt,J,Gt],[Dt,D,Gt],[It,D,Gt]],[0,0,-1],gt(at,.8)),We(r,[[It,J,pt],[Dt,J,pt],[Dt,J,Gt],[It,J,Gt]],[0,1,0],R("#6b655b")),We(r,[[It,D,pt],[Dt,D,pt],[Dt,D,Gt],[It,D,Gt]],[0,-1,0],gt(at,.6));for(let ct of[-1,1])Bn(r,st*(b+.055),q+ct*(gr+.09),1.35,2.75,.02,t?6:4,W);for(let[ct,yt]of[[.98,0],[.68,-.06]])r.box(rt,...st>0?[b-.28+yt,b+.02+yt]:[-b-.02-yt,-b+.28-yt],ct-.03,ct,q-.42,q+.42,R("#9aa0a8"));for(let ct of[-.42,.42])r.box(rt,...st>0?[b-.1,b-.06]:[-b+.06,-b+.1],.66,u,q+ct-.02,q+ct+.02,M);i.four&&O(H*3+(st>0?1:0),77)<.5&&zt(r,st*(b-.32),q+.2,H*3+(st>0?1:0),st)}}),!i.four){let q=(H,st,pt,Gt)=>{H.box({x:st,y:0,z:pt,rx:1,rz:0},-.025,.025,J,D,0,gr*2,X);for(let It of[1,-1])He(H,It,Gt*0+It*st+.03,pt+.22,pt+.7,2.3,2.95,E),He(H,It,It*st+.034,pt+.26,pt+.66,2.34,2.91,et),He(H,It,It*st+.034,pt+.78,pt+.85,1.95,2.2,R("#d8dce2"))};q(l,0,0,1);for(let H of C)q(r,b-.06,H-gr,1)}{let q=x(0);if(i.ac||f==="lhb"||f==="g")for(let H of[-Li*.3,Li*.3]){let st=H<0?1:-1;if(r.box(rt,-1,1,q-.1,q+.2,H-1.7,H+1.7,R("#a5aab1")),r.box(rt,-.8,.8,q+.2,q+.25,H-1.5,H+1.5,R("#8b9098")),t)for(let pt of[-.8,.8])Bn(r,0,H+pt,q+.25,q+.28,.48,14,M)}else if(f==="icf")for(let H=0;H<6;H++)for(let st of[-.62,.62]){let pt=kt(d+2.4,g-2.4,H/5);r.box(rt,st-.16,st+.16,q-.14,q+.06,pt-.22,pt+.22,R("#8f949b"))}if(t&&f!=="vis")for(let H=1;H<9;H++){let st=kt(d,g,H/9);r.box(rt,-.9,.9,q-.06,q+.012,st-.02,st+.02,gt(z,.8))}}if(!p){let q=R("#4b4f57");if(r.box(rt,-1.2,1.2,.46,u,-4.2,-2.5,R("#5A5E66")),r.box(rt,-1.25,1.25,.38,u,-1.9,.5,q),t)for(let H=0;H<5;H++)for(let st of[1,-1])He(r,st,1.255,-1.75+H*.46,-1.45+H*.46,.46,.95,R("#343840"));r.box(rt,-1.2,1.2,.5,u,1.3,2.7,R("#61656D")),Dn(r,-1.1,1.1,.72,3.7,.26,10,R("#6B7078"))}for(let q of[-.95,.95])r.box(rt,q-.06,q+.06,.9,u,d+.1,g-.1,M);pa(r,d,-1,t,.58),pa(r,g,1,t,.58);for(let[q,H]of[[d,-1],[g,1]]){let st=H>0?[q,q+.06]:[q-.06,q];r.box(rt,-.62,.62,qr-.1,3.3,...st,L)}if(e){r.box(rt,-.45,.45,qr,3.2,g+.05,g+.1,gt(y(.9),.8));for(let q of[-1.2,1.2])r.box(rt,q-.14,q+.14,1.6,1.92,g,g+.09,L),c.box(rt,q-.09,q+.09,1.67,1.85,g+.09,g+.11,[1,1,1]);r.box(rt,-1.42,-.82,2.35,2.85,g+.01,g+.05,R("#F2C230"));for(let[q,H,st,pt]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])r.box(rt,q,H,st,pt,g+.05,g+.06,L);{let q=(H,st)=>[H,st,g+.06];We(r,[q(-1.1,2.78),q(-1.04,2.78),q(-.96,2.42),q(-1,2.42)],[0,0,1],L),We(r,[q(-.92,2.78),q(-.86,2.78),q(-.96,2.42),q(-1,2.42)],[0,0,1],L)}}return!i.van&&!p&&f!=="vis"&&h.push([-1.7,1.7]),{body:s,det:r,gls:o,glow:a,name:h,leaf:l.empty?null:l,tail:c,DD:C,bg:[d+1.12*ds,g-1.12*ds],ny:[x(.268),x(.172)],dcol:X}}var g0=16.2,M_=1.28,Dh=5.2,je=1.2,Gh=1.02;function Lu(i,t,e,n,s){let r=e.map((o,a)=>{let l=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],h=c[0]-l[0],p=c[1]-l[1],f=Math.hypot(h,p)||1;return[h/f,-p/f]});for(let o=0;o<n.length-1;o++){let a=Math.sin(n[o]),l=Math.cos(n[o]),c=Math.sin(n[o+1]),h=Math.cos(n[o+1]),p=(n[o]+n[o+1])/2;for(let f=0;f<e.length-1;f++){let[u,m]=[e[f],e[f+1]],[x,d]=[r[f],r[f+1]],g=[(x[0]+d[0])/2,(x[1]+d[1])/2];We(i,[[l*u[1],t+a*u[1],u[0]],[l*m[1],t+a*m[1],m[0]],[h*m[1],t+c*m[1],m[0]],[h*u[1],t+c*u[1],u[0]]],[Math.cos(p)*g[0],Math.sin(p)*g[0],g[1]],s(Math.sin(p),(u[0]+m[0])/2),[[l*x[0],a*x[0],x[1]],[l*d[0],a*d[0],d[1]],[h*d[0],c*d[0],d[1]],[h*x[0],c*x[0],x[1]]])}}}function ca(i,t,e,n,s,r,o,a,l=a,c=.8){let h=[];for(let p=0;p<=o;p++){let f=p/o*Math.PI,u=Math.sin(f),m=Math.cos(f);h.push([Math.sign(m)*Math.pow(Math.abs(m),c)*t,e+Math.pow(u,.9)*n,m*.7,u+.15])}for(let p=0;p<o;p++){let f=h[p],u=h[p+1],m=[f[2],f[3],0],x=[u[2],u[3],0];We(i,[[f[0],f[1],s],[f[0],f[1],r],[u[0],u[1],r],[u[0],u[1],s]],[(m[0]+x[0])/2,(m[1]+x[1])/2,0],a,[m,m,x,x]);for(let[d,g]of[[s,-1],[r,1]])We(i,[[f[0],f[1],d],[u[0],u[1],d],[u[0],e-.01,d],[f[0],e-.01,d]],[0,0,g],l)}}var Nh=(i,t,e,n,s,r,o,a,l,c)=>{let h=Math.hypot(r-n,o-s)||1,p=-(o-s)/h*a,f=(r-n)/h*a;js(i,...t>0?[e,e+l]:[-e-l,-e],[[n+p,s+f],[r+p,o+f],[r-p,o-f],[n-p,s-f]],c)};function b_(i){let t=new De,e=P("#54463f"),n=P("#8a7a70"),s=P("#1d1b1a"),r=P("#8d6a3c"),o=i?12:6;for(let a of[1,-1]){let l=(h,p)=>a>0?[h,p]:[-p,-h],c=(h,p,f,u)=>js(t,...l(h,p),f,u);c(1.02,1.2,[[-.62,.66],[.62,.66],[.62,.84],[-.62,.84]],e),c(1.02,1.2,[[-.55,.2],[.55,.2],[.55,.34],[-.55,.34]],e);for(let h of[1,-1]){let p=f=>f.map(u=>[u[0]*h,u[1]]);c(1.02,1.2,p([[.6,.66],[.6,.84],[1.3,.72],[1.3,.58]]),e),c(1.02,1.2,p([[.42,.2],[.42,.68],[.6,.68],[.6,.3]]),e),c(1.02,1.18,p([[.5,.2],[.58,.34],[.86,.6],[.94,.5]]),e),Dn(t,...l(1,1.24),Ks,h*Gh,.15,o,e,n),Dn(t,...l(1.24,1.27),Ks,h*Gh,.09,o,n,s)}for(let h of[-.26,0,.26])for(let p=0;p<(i?4:2);p++)Bn(t,a*1.12,h,.35+p*.08,.39+p*.08,.11,o,p%2?n:r)}t.box(rt,-1.1,1.1,.5,.8,-.24,.24,e);for(let a of[1,-1])t.box(rt,-.85,.85,.36,.46,a*.5-.06,a*.5+.06,s);return t.box(rt,-.2,.2,.8,.95,-.2,.2,s),t}function S_(i,t,e){let n=new De,s=new De,r=new De,o=new De,a=new De,l=[],c=y=>P(y),h=i.t,p=g0/2,f=.85,u=-p+f,m=p-f,x=1.52,d=m-u,g=h==="ds",b=c("#E9B622"),O=c("#33353B"),R=c(g?"#8E3A30":"#33353B"),z=c("#15181d"),L=t?14:8,M=[1,-1],E=y=>M.forEach(y),et=(y,C,J,D=[-1.36,-.5,.5,1.36])=>{for(let B of D)s.box(rt,B-.025,B+.025,je,J,y-.025,y+.025,b);for(let B of[kt(je,J,.5),J])s.box(rt,D[0],D[D.length-1],B-.025,B+.025,y-.025,y+.025,b);E(B=>{for(let w of[kt(je,J,.5),J])s.box(rt,B*1.36-.025,B*1.36+.025,w-.025,w+.025,Math.min(y,C),Math.max(y,C),b)})},$=y=>{for(let C of[-1,1])et(C*(p-.12),C*(m+.06),y)};s.box(rt,-.34,.34,.86,je,-p+.05,p-.05,O),E(y=>s.box(rt,...y>0?[1.28,1.46]:[-1.46,-1.28],.95,je,-p+.08,p-.08,R));for(let y of[-1,1])s.box(rt,-1.46,1.46,.88,je,...y>0?[p-.28,p-.02]:[-p+.02,-p+.28],R);s.box(rt,-1.4,1.4,je-.05,je,-p+.1,p-.1,gt(R,.8));for(let y of[-Dh,Dh])s.box(rt,-1.3,1.3,.92,1.16,y-.22,y+.22,O);pa(s,-p,-1,t,1.15),pa(s,p,1,t,1.15),h!=="boxn"&&h!=="bcfc"&&(Lu(s,.72,[[-1.3,.02],[-1.28,.2],[-1.15,.27],[.5,.27],[.63,.2],[.65,.02]],Array.from({length:L+1},(y,C)=>C/L*6.2832),()=>c("#54504E")),s.box(rt,-.9,.9,.6,.95,1.1,1.35,O));{let y=h==="boxn"||h==="bcfc"?u+.5:d*.14,C=h==="boxn"||h==="bcfc"?1.45:.82,J=.3,D=c(g?"#E0A820":"#B5382E");E(B=>{for(let w=0;w<10;w++){let U=w/10*6.2832,k=(w+1)/10*6.2832;Nh(s,B,1.56,y+Math.cos(U)*J,C+Math.sin(U)*J,y+Math.cos(k)*J,C+Math.sin(k)*J,.022,.04,D)}Nh(s,B,1.56,y-J,C,y+J,C,.018,.03,D),Nh(s,B,1.56,y,C-J,y,C+J,.018,.03,D),Dn(s,...B>0?[1.4,1.6]:[-1.6,-1.4],C,y,.04,6,O)})}let W=(y,C,J=x)=>{E(D=>He(n,D,J,u,m,je,y,C));for(let[D,B]of[[u,-1],[m,1]])We(n,[[-J,je,D],[J,je,D],[J,y,D],[-J,y,D]],[0,0,B],gt(C,.92))},G=(y,C,J,D,B=.06,w=.055)=>E(U=>s.box(rt,...U>0?[x,x+w]:[-x-w,-x],C,J,y-B,y+B,D)),X=(y,C,J=.62)=>{l.push([0,y,y+J*3.1,C,C+J,"a"+i.i])};if(h==="bcn"){let y=c("#A63A32"),C=gt(y,.66),J=3.42,D=-1.3,B=1.3;W(J,y),ca(n,x+.04,J,.56,u-.05,m+.05,t?14:8,c("#A9ACB0"),gt(y,.9),.6);for(let w=1;w<12;w++){let U=u+w*d/12;ca(s,x+.05,J+.012,.565,U-.025,U+.025,t?10:6,c("#85888d"),c("#85888d"),.6)}t&&E(w=>{for(let U=1;U<11;U++)He(s,w,x+.004,u,m,je+U*(J-je)/11-.008,je+U*(J-je)/11+.008,gt(y,.82))});for(let w=0;w<=5;w++)for(let U of[u+w*(D-u)/5,B+w*(m-B)/5])G(Je(U,u+.06,m-.06),je,J,C);E(w=>{let U=(k,nt)=>w>0?[x+k,x+nt]:[-x-nt,-x-k];s.box(rt,...U(0,.06),je+.06,J-.08,D+.1,B-.1,ei(y,[1,1,1],.05)),s.box(rt,...U(.02,.09),J-.1,J-.02,D-.5,B+.5,C),s.box(rt,...U(.02,.09),je,je+.07,D-.5,B+.5,C);for(let k of[-.012,0])He(s,w,x+.064,k-.012,k+.014,je+.07,J-.1,C);He(s,w,x+.064,D+.1,B-.1,2.28,2.32,C);for(let k of[-.22,.18])s.box(rt,...U(.06,.1),2,2.75,k-.02,k+.02,c("#D8C6B8")),s.box(rt,...U(.06,.1),2.3,2.36,k-.16,k+.16,c("#D8C6B8"));for(let k of[u+.2,m-1.05])He(s,w,x+.065,k,k+.85,1.48,1.64,b)});for(let[w,U]of[[u,-1],[m,1]])for(let k of[-.75,0,.75])s.box(rt,k-.05,k+.05,je,J,...U>0?[w,w+.05]:[w-.05,w],C);$(2.95),X(u+1.35,2.42)}else if(h==="tank"){let J=Math.asin(.15),D=[];{let Et=t?14:8;for(let Ut=0;Ut<=Et;Ut++)D.push(J+Ut/Et*(Math.PI-2*J));D.push(Math.PI+J);for(let Ut=1;Ut<=Et;Ut++)D.push(Math.PI+J+Ut/Et*(Math.PI-2*J));D.push(2*Math.PI+J)}let B=c("#F3F1EC"),w=c("#E5641E"),U=[[0,.002],[.03,.35],[.12,.72],[.28,1],[.5,1.2],[.75,1.3]],k=Et=>u-.05+Et,nt=Et=>m+.05-Et;Lu(n,2.72,[...U.map(Et=>[k(Et[0]),Et[1]*1.3/1.3]),...[...U].reverse().map(Et=>[nt(Et[0]),Et[1]*1.3/1.3])],D,(Et,Ut)=>Math.abs(Et)<.14&&Math.abs(Ut)<m-.5?w:B);let wt=Array.from({length:(t?24:14)+1},(Et,Ut)=>Ut/(t?24:14)*6.2832);for(let Et of[.16,.36,.64,.84]){let Ut=u+d*Et;Lu(s,2.72,[[Ut-.07,1.3],[Ut-.065,1.3+.022],[Ut+.065,1.3+.022],[Ut+.07,1.3]],wt,()=>c("#B9BCC1"))}for(let Et of[.16,.84]){let Ut=u+d*Et;E(Xt=>js(s,...Xt>0?[.55,1.2]:[-1.2,-.55],[[Ut-.38,je],[Ut+.38,je],[Ut+.2,1.95],[Ut-.2,1.95]],c("#4A4D53")))}let it=2.72+1.3,Ct=c("#A6AAB0");Bn(s,0,0,it-.1,it+.28,.42,L,c("#C3C6CB"),c("#8E9298")),Bn(s,0,0,it+.2,it+.25,.5,L,c("#8E9298")),s.box(rt,-.5,.5,it-.02,it+.03,-3.6,3.6,c("#8f939a"));for(let Et of[-.5,.5])for(let[Ut,Xt]of[[-3.6,-.7],[.7,3.6]]){for(let at of[.24,.45])s.box(rt,Et-.018,Et+.018,it+at-.018,it+at+.018,Ut,Xt,Ct);for(let at of[Ut,(Ut+Xt)/2,Xt])s.box(rt,Et-.018,Et+.018,it-.1,it+.45,at-.018,at+.018,Ct)}E(Et=>{let Ut=Xt=>Et>0?[1.4000000000000001+Xt,1.44+Xt]:[-1.44-Xt,-1.4000000000000001-Xt];for(let Xt of[-.22,.22])s.box(rt,...Ut(0),je,2.72+.75,Xt-.02,Xt+.02,Ct);for(let Xt=0;Xt<9;Xt++)s.box(rt,...Ut(0),je+.15+Xt*.26,je+.18+Xt*.26,-.22,.22,Ct);for(let Xt of[-.22,.22]){let at=[[Et*1.42,3.47],[Et*.9359999999999999,3.838],[Et*.5,it+.02]];for(let zt=0;zt<2;zt++){let[q,H]=[at[zt],at[zt+1]];We(s,[[q[0],q[1],Xt-.02],[q[0],q[1],Xt+.02],[H[0],H[1],Xt+.02],[H[0],H[1],Xt-.02]],[Et*.5,.8,0],Ct)}}}),$(2.35),l.push([0,u+d*.2,u+d*.2+1.75,2.72+.28,2.72+.86,"b"+i.i,1.3-.02]),l.push([0,u+d*.7,u+d*.7+1.1,2.72-.5,2.72+.5,"h"+i.hz,1.3+.045])}else if(h==="ds"){let C=je+.02,J=d/2-.04,D=1.22,B=t?24:10;for(let w=0;w<2;w++)for(let U=0;U<2;U++){let k=c(i.cs[w][U]),nt=gt(k,.62),wt=w?u:u+J+.08,it=wt+J,Ct=C+U*2.6,Et=Ct+2.6-.02,Ut=.05,Xt=[];for(let at=0;at<B;at++){let zt=(it-wt-.24)/B,q=wt+.12+at*zt;Xt.push([q,D],[q+zt*.3,D],[q+zt*.5,D-Ut],[q+zt*.8,D-Ut])}if(Xt.push([it-.12,D]),E(at=>{for(let zt=0;zt<Xt.length-1;zt++){let q=Xt[zt],H=Xt[zt+1],st=(q[1]-H[1])/Math.max(.001,H[0]-q[0]);We(n,[[at*q[1],Ct+.12,q[0]],[at*H[1],Ct+.12,H[0]],[at*H[1],Et-.1,H[0]],[at*q[1],Et-.1,q[0]]],[at,0,st],q[1]<D&&H[1]<D?gt(k,.9):k)}for(let[zt,q]of[[Ct,Ct+.13],[Et-.11,Et]])s.box(rt,...at>0?[D-.08,D+.012]:[-D-.012,-D+.08],zt,q,wt,it,nt);for(let zt of[wt,it-.13])s.box(rt,...at>0?[D-.1,D+.014]:[-D-.014,-D+.1],Ct,Et,zt,zt+.13,nt);for(let zt of[wt-.005,it-.165])for(let q of[Ct-.005,Et-.1])s.box(rt,...at>0?[D-.12,D+.022]:[-D-.022,-D+.12],q,q+.11,zt,zt+.17,z)}),n.box(rt,-D+.05,D-.05,Et-.05,Et-.015,wt+.02,it-.02,k),t)for(let at=1;at<14;at++){let zt=kt(wt,it,at/14);s.box(rt,-D+.12,D-.12,Et-.02,Et+.006,zt-.07,zt+.07,gt(k,.86))}for(let[at,zt]of[[wt,-1],[it,1]]){We(n,[[-D+.05,Ct,at+zt*-.03],[D-.05,Ct,at+zt*-.03],[D-.05,Et,at+zt*-.03],[-D+.05,Et,at+zt*-.03]],[0,0,zt],gt(k,.92));for(let q of[[Ct,Ct+.13],[Et-.11,Et]])s.box(rt,-D,D,...q,...zt>0?[at-.04,at]:[at,at+.04],nt);if(zt>0){s.box(rt,-.02,.02,Ct+.13,Et-.1,at-.03,at-.01,z);for(let q of[-.85,-.35,.35,.85])s.box(rt,q-.025,q+.025,Ct+.1,Et-.08,at-.02,at+.035,c("#b9bec6"))}}i.nm[w][U]&&l.push([0,wt+.5,wt+.5+J*.62,Ct+1,Ct+1.75,"n"+i.nm[w][U]+(i.dk[w][U]?1:0),D+.02])}for(let w=0;w<7;w++){let U=kt(u+.1,m-.1,w/6);E(k=>s.box(rt,...k>0?[1.2,1.5]:[-1.5,-1.2],je-.14,je+.06,U-.1,U+.1,b))}for(let w of[-1,1])et(w*(p-.12),w*(m+.1),2.3)}else if(h==="boxn"){let y=c("#4A7296"),C=ei(y,[1,1,1],.12),J=gt(y,.66),D=3.62,B=2.12,w=1.5,U=(i.ore?["#7E4028","#5E2E1C","#9A5638"]:["#24262B","#15161A","#3C4048"]).map(c);E(Ut=>He(n,Ut,w,u,m,B,D,y));for(let[Ut,Xt]of[[u,-1],[m,1]])We(n,[[-w,B,Ut],[w,B,Ut],[w,D,Ut],[-w,D,Ut]],[0,0,Xt],gt(y,.94));E(Ut=>{He(s,Ut,w+.004,u,m,B-.02,B+.1,J);for(let Xt=0;Xt<6;Xt++){let at=u+Xt*d/6,zt=at+d/6;Nh(s,Ut,w,...Xt%2?[at,D-.1,zt,B+.12]:[at,B+.12,zt,D-.1],.085,.055,C)}for(let Xt=0;Xt<=6;Xt++){let at=Je(u+Xt*d/6,u+.09,m-.09);s.box(rt,...Ut>0?[w,w+.1]:[-w-.1,-w],B-.05,D,at-.09,at+.09,J)}s.box(rt,...Ut>0?[w-.08,w+.12]:[-w-.12,-w+.08],D-.05,D+.07,u-.08,m+.08,C);for(let Xt of[u+.15,m-.95])He(s,Ut,w+.06,Xt,Xt+.8,2.52,2.66,b)});for(let[Ut,Xt]of[[u,-1],[m,1]]){s.box(rt,-w-.1,w+.1,D-.05,D+.07,Ut-.08,Ut+.08,C);for(let at of[-.9,0,.9])s.box(rt,at-.06,at+.06,B,D,...Xt>0?[Ut,Ut+.07]:[Ut-.07,Ut],J)}let k=.62,nt=.5,wt=.95,it=gt(y,.72),Ct=[-3.08,0,3.08],Et=[u+.2,-1.54,1.54,m-.2];Ct.forEach((Ut,Xt)=>{let at=Et[Xt],zt=Et[Xt+1];E(q=>We(n,[[q*w,B,at],[q*w,B,zt],[q*wt,k,Ut+nt],[q*wt,k,Ut-nt]],[q,-.3,0],it)),We(n,[[-w,B,at],[w,B,at],[wt,k,Ut-nt],[-wt,k,Ut-nt]],[0,-.3,-1],gt(it,.85)),We(n,[[-w,B,zt],[w,B,zt],[wt,k,Ut+nt],[-wt,k,Ut+nt]],[0,-.3,1],gt(it,.85)),s.box(rt,-wt-.1,wt+.1,k-.2,k+.08,Ut-nt-.06,Ut+nt+.06,c("#6A5B52")),E(q=>Dn(s,...q>0?[wt+.08,wt+.22]:[-wt-.22,-wt-.08],k-.06,Ut,.13,L,c("#A89A8E")))});for(let[Ut,Xt]of[[u,-1],[m,1]])for(let at of[-1.3,1.3])js(s,at-.05,at+.05,[[Ut-.04,je],[Ut+.04,je],[Ut+.04,B],[Ut-.04,B]],J);{let Ut=t?54:24,Xt=t?10:6,at=(q,H)=>{let st=q/Ut,pt=H/Xt*2-1,Gt=Math.min(1,Math.min(st,1-st)*14);return D-.1+(.1+.34*Math.abs(Math.sin(st*Math.PI*3))*(1-pt*pt*.75)+.16*Ke(q*31+H,i.i*7+3)*(1-pt*pt*.4))*Gt},zt=(q,H)=>[(H/Xt*2-1)*(w-.06),at(q,H),kt(u+.06,m-.06,q/Ut)];for(let q=0;q<Ut;q++)for(let H=0;H<Xt;H++){let st=U[Math.floor(Ke(q*7+H,i.i)*3)],pt=zt(q,H),Gt=zt(q,H+1),It=zt(q+1,H+1),Dt=zt(q+1,H);n.up(pt,Gt,It,Dt,st)}}$(2.35),l.push([0,u+.3,u+2.1,3,3.56,"a"+i.i,w+.012])}else if(h==="acr"){let y=c("#2E5A8A"),C=c("#1E3E66"),J=c("#244A74"),D=3.95;W(D,y),ca(n,x+.02,D,.3,u,m,t?10:6,gt(y,1.1),y,.6);for(let B=0;B<=14;B++)G(Je(u+B*d/14,u+.06,m-.06),je,D,J,.05);E(B=>{let w=B>0?[x,x+.075]:[-x-.075,-x];s.box(rt,...w,2.5,2.66,u,m,C),s.box(rt,...w,D-.12,D,u,m,C);for(let U=0;U<14;U++)for(let[k,nt]of[[1.72,2.36],[2.95,3.62]]){if(U>0&&U<3&&k>2)continue;let wt=u+U*d/14+.12,it=u+(U+1)*d/14-.12,Ct=t?4:2;for(let Et=0;Et<Ct;Et++)He(s,B,x+.006,wt,it,kt(k,nt,Et/Ct),kt(k,nt,(Et+.55)/Ct),z)}}),l.push([0,u+1.35,u+3.1,2.98,3.6,"a"+i.i]);for(let[B,w]of[[u,-1],[m,1]]){s.box(rt,-.02,.02,je,D,...w>0?[B,B+.03]:[B-.03,B],z);for(let U of[-.7,.7])s.box(rt,U-.03,U+.03,je+.1,D-.1,...w>0?[B,B+.07]:[B-.07,B],c("#9fb3c8"))}$(2.3)}else if(h==="bcfc"){let y=c("#8E9298"),C=c("#74787E"),J=3.3,D=2.05;E(k=>He(n,k,x,u,m,D,J,y));for(let[k,nt]of[[u,-1],[m,1]])We(n,[[-x,D,k],[x,D,k],[x,J,k],[-x,J,k]],[0,0,nt],gt(y,.92));ca(n,x,J,.6,u,m,t?14:8,ei(y,[1,1,1],.12),gt(y,.92),.75);for(let k=0;k<=8;k++)G(Je(u+k*d/8,u+.06,m-.06),D,J,C);let B=[-3.3,0,3.3],w=[u+.2,-1.65,1.65,m-.2],U=.66;B.forEach((k,nt)=>{let wt=w[nt],it=w[nt+1],Ct=gt(y,.8);E(Et=>We(n,[[Et*x,D,wt],[Et*x,D,it],[Et*.8,U,k+.35],[Et*.8,U,k-.35]],[Et,-.3,0],Ct)),We(n,[[-x,D,wt],[x,D,wt],[.8,U,k-.35],[-.8,U,k-.35]],[0,-.3,-1],gt(Ct,.85)),We(n,[[-x,D,it],[x,D,it],[.8,U,k+.35],[-.8,U,k+.35]],[0,-.3,1],gt(Ct,.85)),Dn(s,-1.1,1.1,U-.04,k,.14,L,c("#55585F")),Bn(s,0,k,J+.52,J+.72,.34,L,c("#6f737a"),c("#5b5f66"))}),s.box(rt,-.75,-.45,J+.58,J+.62,u+.2,m-.2,c("#5b5f66")),s.box(rt,.45,.75,J+.58,J+.62,u+.2,m-.2,c("#5b5f66"));for(let[k,nt]of[[u,-1],[m,1]])for(let wt of[-1.3,1.3])js(s,wt-.05,wt+.05,[[k-.04,je],[k+.04,je],[k+.04,D],[k-.04,D]],C);$(2.35),l.push([0,u+.3,u+1.9,2.5,3.05,"a"+i.i])}else if(h==="vpu"){let y=c("#8E3A26"),C=c("#6E2A1A"),J=3.5;W(J,y),ca(n,x+.02,J,.48,u-.03,m+.03,t?14:8,c("#8d9096"),gt(y,.9),.65),E(D=>{let B=(w,U)=>D>0?[x+w,x+U]:[-x-U,-x-w];He(s,D,x+.004,u,m,3.16,3.3,c("#F2C230"));for(let w of[.3,.7]){let U=u+d*w;s.box(rt,...B(0,.05),je+.05,3.02,U-1.2,U+1.2,C),s.box(rt,...B(.02,.08),3.02,3.1,U-1.9,U+1.9,gt(C,.8)),He(s,D,x+.055,U-.015,U+.015,je+.08,3,z);for(let k of[-.15,.15])s.box(rt,...B(.05,.09),1.95,2.5,U+k-.02,U+k+.02,c("#D8C6B8"));if(t)for(let k=1;k<8;k++)for(let nt of[-1.15,.05])He(s,D,x+.054,U+nt,U+nt+1.1,je+.05+k*.23,je+.066+k*.23,gt(C,.8))}for(let w of[.06,.5,.94]){let U=u+d*w;for(let k=0;k<4;k++)He(s,D,x+.006,U-.35,U+.35,2.75+k*.09,2.8+k*.09,z)}});for(let[D,B]of[[u,-1],[m,1]])for(let w of[-.75,0,.75])s.box(rt,w-.05,w+.05,je,J,...B>0?[D,D+.05]:[D-.05,D],C);$(2.3),l.push([0,-1.45,1.45,2.35,2.85,"k"])}else{let y=c("#A63A32"),C=p-3.05,J=3.5,D=[[-C+.75,-C+2],[C-2,C-.75]];E(B=>He(n,B,x,-C,C,je,J,y));for(let B of[-1,1])We(n,[[-x,je,B*C],[x,je,B*C],[x,J,B*C],[-x,J,B*C]],[0,0,B],gt(y,.92));ca(n,x+.12,J,.42,-p+.05,p-.05,t?14:8,c("#A9ACB1"),c("#8f9297"),.6),We(n,[[-x-.1,J,-p+.06],[x+.1,J,-p+.06],[x+.1,J,p-.06],[-x-.1,J,p-.06]],[0,-1,0],c("#d9d5c8")),Bn(s,.5,C-1,J+.3,J+.8,.1,8,c("#3E4046"));for(let B=0;B<=9;B++)G(Je(-C+B*2*C/9,-C+.05,C-.05),je,J,gt(y,.8),.03,.02);E(B=>{He(s,B,x+.03,-C,C,1.62,1.74,b);for(let[w,U]of D)Fn(s,B,x+.032,mi(w-.07,U+.07,2.18,3.17,.06),c("#E8E4D8")),Fn(r,B,x+.038,mi(w,U,2.25,3.1,.05),c("#0d131a")),Fn(o,B,x+.044,mi(w+.03,U-.03,2.28,3.07,.05),gt([1,.83,.52],.75));s.box(rt,...B>0?[x+.02,x+.05]:[-x-.05,-x-.02],je+.04,3.22,-.6,.6,gt(y,.76)),Fn(r,B,x+.056,mi(-.34,.34,2.45,3.05,.05),c("#0d131a")),Fn(o,B,x+.062,mi(-.31,.31,2.48,3.02,.05),gt([1,.83,.52],.75));for(let w of[-.72,.72])Bn(s,B*(x+.07),w,1.4,2.9,.02,5,b);for(let w of[.5,.82])s.box(rt,...B>0?[1.2,1.58]:[-1.58,-1.2],w-.03,w,-.6,.6,c("#7C7F85"))});for(let B of[-1,1]){s.box(rt,-.42,.42,je,3.2,...B>0?[C,C+.03]:[-C-.03,-C],gt(y,.76));{let U=B*(C+.035);We(r,[[-.25,2.4,U],[.25,2.4,U],[.25,3,U],[-.25,3,U]],[0,0,B],c("#0d131a")),We(o,[[-.23,2.42,U+B*.006],[.23,2.42,U+B*.006],[.23,2.98,U+B*.006],[-.23,2.98,U+B*.006]],[0,0,B],[.8,.66,.42])}let w=B*(p-.14);for(let U of[-1.42,1.42])s.box(rt,U-.035,U+.035,je,J+.02,w-.035,w+.035,b);for(let U of[-.95,-.48,0,.48,.95])s.box(rt,U-.02,U+.02,je,2.25,w-.02,w+.02,b);for(let U of[1.75,2.25])s.box(rt,-1.42,1.42,U-.025,U+.025,w-.025,w+.025,b);E(U=>{for(let k of[1.75,2.25])s.box(rt,U*1.42-.025,U*1.42+.025,k-.025,k+.025,Math.min(w,B*(C+.9)),Math.max(w,B*(C+.9)),b);for(let k=0;k<3;k++){let nt=kt(w,B*(C+.9),(k+1)/3);s.box(rt,U*1.42-.02,U*1.42+.02,je,2.25,nt-.02,nt+.02,b)}})}{let B=0;xr(s,{x:.75,y:je,z:p-1.3,rx:1,rz:0},()=>[.3,.35,.4,.6,.5,.9][B++%6])}if(e){let B=p;s.box(rt,-.14,.14,2.36,2.68,B-.12,B-.02,z),a.box(rt,-.1,.1,2.42,2.62,B-.02,B,[1,1,1]);for(let w of[-1.25,1.25])s.box(rt,w-.12,w+.12,1.34,1.6,B-.08,B,z),a.box(rt,w-.08,w+.08,1.39,1.55,B,B+.02,[1,1,1]);s.box(rt,.5,1.1,2.42,2.92,B-.1,B-.06,c("#F2C230"));for(let[w,U,k,nt]of[[.57,.63,2.5,2.84],[.57,.75,2.5,2.56]])s.box(rt,w,U,k,nt,B-.06,B-.05,z);{let w=(U,k)=>[U,k,B-.05];We(s,[w(.8,2.84),w(.86,2.84),w(.94,2.5),w(.9,2.5)],[0,0,1],z),We(s,[w(.98,2.84),w(1.04,2.84),w(.94,2.5),w(.9,2.5)],[0,0,1],z)}}l.push([0,-C+2.15,-C+3.6,2,2.4,"g"]),l.push([0,C-3.35,C-2.15,2,2.4,"v"])}return{body:n,det:s,gls:r,glow:o,tail:a,bg:[-Dh,Dh],mk:l.map(y=>[y[1],y[2],y[3],y[4],y[5],y[6]||x+.06])}}function w_(i){let t=new Map;for(let r of i){let o="rgba(255,255,255,.9)",a="rgba(30,34,40,.88)";r.t==="tank"?(t.set("b"+r.i,["BTPN",r.no,a]),t.set("h"+r.hz,[r.hz,null,"#15161A","#F28C28"])):r.t==="ds"?r.nm.forEach((l,c)=>l.forEach((h,p)=>{h&&t.set("n"+h+(r.dk[c][p]?1:0),[h,null,r.dk[c][p]?a:o])})):r.t==="vpu"?t.set("k",["KISAN RAIL",null,o]):r.t==="brk"?(t.set("g",["GUARD",null,o]),t.set("v",["BVZI",null,o])):t.set("a"+r.i,[{bcn:"BCNA",boxn:"BOBRN",acr:"BCACBM",bcfc:"BCFC"}[r.t],r.no,r.t==="bcfc"?a:o])}let e=Math.ceil(t.size/4),n=new Map,s=Is(1024,e*96,r=>{let o=0;r.textBaseline="middle";for(let[a,[l,c,h,p]]of t){let f=o%4*256,u=Math.floor(o/4)*96;n.set(a,[f/1024,1-(u+96)/(e*96),(f+256)/1024,1-u/(e*96)]),o++,p&&(r.fillStyle="#15161A",r.fillRect(f+1,u+1,254,94),r.fillStyle=p,r.fillRect(f+8,u+6,240,84)),r.fillStyle=h,r.textAlign=c?"left":"center";let m=(x,d,g,b)=>{r.font=`${b} ${g}px "IBM Plex Sans",sans-serif`,r.fillText(x,c?f+4:f+128,d,246)};c?(m(l,u+32,54,700),m(c,u+76,32,600)):m(l,u+50,p?74:58,700)}});return s.anisotropy=8,{t:s,at:n}}function A_(i,t){let e=[],n=[],s=[];for(let[o,a,l,c,h,p]of i){let f=t.get(h);if(f)for(let u of[1,-1]){let[m,x]=u>0?[a,o]:[o,a],d=[[l,m,f[0],f[1]],[l,x,f[2],f[1]],[c,x,f[2],f[3]],[c,m,f[0],f[3]]];for(let g of[0,1,2,0,2,3])e.push(u*p,d[g][0],d[g][1]),n.push(u,0,0),s.push(d[g][2],d[g][3])}}if(!e.length)return null;let r=new Xn;return r.setAttribute("position",new cn(e,3)),r.setAttribute("normal",new cn(n,3)),r.setAttribute("uv",new cn(s,2)),r}function T_(i){let t=i.kind==="metro",e=i.S||{},n=i.c||[],s=i.s||"band",[r,o]=n,a=(u,m,x)=>[u,m,u,m,x],l=t?{band:[a(.66,.77,r),a(.79,.825,o)],twin:[a(.62,.68,r),a(.71,.77,o)],skirt:[a(.7,.93,r),a(.64,.675,o)],roof:[a(.15,.17,r),a(.74,.79,o),a(.81,.84,r)],split:[a(.6,.65,o)],wave:[[.56,.66,.76,.86,r],[.68,.715,.88,.915,o]]}[s]:e.ac?[a(.605,.68,e.line),a(.82,.85,e.line)]:[a(.65,.672,e.line)];if(i.kind==="mu"){let u=Hh(e),m=P("#aeb4bb");return{me:!1,L:20.8,n:i.n,d:[.27,.73],DH:.92,st:e.bands.map(([x,d,g])=>a(x,x+d,g)),base:x=>x<.15?ei(m,u(0),x<.1?0:.35):u(x),rows:e.g.map(x=>x[0]).filter(x=>x>.2&&x<1),see:!0,ac:!1,door:e.g[e.g.length-1][1],face:e.cab,cf:P(e.cab),dz:i.diesel,NZ:.75,lean:.32,tp:.1}}let c=(i.b||["#F6F8FA","#DDE2E8","#B9C0C9"]).map(P),h=t?null:[e.top,e.top2,e.low,e.low2].map(P),p=t?P(r):null,f=t?u=>u<.15?s==="roof"||s==="split"?p:ei(c[0],P("#c3c9d1"),.5):s==="split"&&u<.6?p:u<.6?ei(c[0],c[1],u/.6):ei(c[1],c[2],(u-.6)/.4):u=>u<.15?ei(P(e.roof),h[0],u<.1?0:.35):u<.62?ei(h[0],h[1],u/.62):ei(h[2],h[3],(u-.62)/.38);return{me:t,L:t?21.6:20.8,n:i.n,d:t?[.2,.5,.8]:[.27,.73],DH:t?.78:.92,st:l,base:f,see:!!e.see,ac:t||!!e.ac,door:t?"#D3D9E0":e.door,face:t?i.f||"#1C2633":e.low,NZ:t?1.75:.75,lean:t?1:.32,tp:t?.2:.1}}function E_(i,t,e,n,s){let r=new De,o=new De,a=new De,l=new De,c=new De,h=new De,p=new De,f=new De,u=i.L,m=zh,x=Xr,d=Hi,g=at=>d+(1-at)*x,b=-u/2,O=u/2,R=t<0?b+i.NZ:b,z=t>0?O-i.NZ:O,L=i.d.map(at=>b+u*at),M=i.DH,E=(at,zt=0)=>Ke(at*7+s*31,zt+3),et=P("#15181d"),$=P("#2c3037"),W=P("#5d646e"),G=P("#0d131a"),X=qr-.06,y=g(i.me?.13:.19),C=at=>1-(at-d)/x,J=(at,zt)=>kt(at[0],at[2],(zt-b)/u),D=(at,zt)=>kt(at[1],at[3],(zt-b)/u),B=(at,zt,q,H,st)=>{for(let pt of i.st)Fn(at,zt,q,[[H,g(D(pt,H))],[st,g(D(pt,st))],[st,g(J(pt,st))],[H,g(J(pt,H))]],P(pt[4]))},w=[.15,.3,.45,.6,.62,.8,1,...i.rows||[]].sort((at,zt)=>at-zt);{let at=[...w,C(X),C(y)].filter(q=>q>=.15).sort((q,H)=>q-H),zt=[R,...L.flatMap(q=>[q-M,q+M]),z];for(let q of[1,-1]){for(let H=0;H<at.length-1;H++){let st=g(at[H+1]),pt=g(at[H]);if(!(pt-st<.004))for(let Gt=0;Gt<zt.length-1;Gt++)Gt%2&&(st+pt)/2>X&&(st+pt)/2<y||He(r,q,m,zt[Gt],zt[Gt+1],st,pt,i.base((at[H]+at[H+1])/2))}for(let H=0;H<zt.length-1;H+=2)B(o,q,m+.004,zt[H],zt[H+1]);He(o,q,m+.006,R,z,d,d+.07,$),o.box(rt,...q>0?[m-.02,m+.035]:[-m-.035,-m+.02],g(.15)-.025,g(.15)+.02,R,z,gt(i.base(.1),.75))}We(r,[[-m,d,b],[m,d,b],[m,d,O],[-m,d,O]],[0,-1,0],et)}let U=e?9:5,k=[],nt=t>0?O:b,wt=[...new Set([...i.rows||[],1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...i.st.flatMap(at=>[J(at,nt),D(at,nt)])])].filter(at=>at>=.15).sort((at,zt)=>zt-at);for(let at of wt)k.push([m,g(at),1,0,at]);for(let at=1;at<U*2;at++){let zt=at/(U*2)*Math.PI,q=Math.sin(zt),H=Math.cos(zt);k.push([Math.sign(H)*Math.pow(Math.abs(H),.72)*m,g(.15)+Math.pow(q,.86)*x*.15,H*.9,q+.12,.15-q*.15])}for(let at of[...wt].reverse())k.push([-m,g(at),-1,0,at]);for(let at=0;at<k.length-1;at++){let zt=k[at],q=k[at+1],H=(zt[4]+q[4])/2;H<.15&&We(r,[[zt[0],zt[1],R],[zt[0],zt[1],z],[q[0],q[1],z],[q[0],q[1],R]],[zt[2]+q[2],zt[3]+q[3],0],i.base(H),[[zt[2],zt[3],0],[zt[2],zt[3],0],[q[2],q[3],0],[q[2],q[3],0]]);for(let[st,pt]of[[b,-1],[O,1]])pt!==t&&We(r,[[zt[0],zt[1],st],[q[0],q[1],st],[q[0],d,st],[zt[0],d,st]],[0,0,pt],gt(i.base(.9),.8))}if(t){let at=t<0?R:z,zt=t<0?b:O,q=_t=>(_t-d)/x,H=_t=>{for(let Lt of i.st)if(_t>=J(Lt,zt)&&_t<D(Lt,zt))return P(Lt[4]);return i.base(_t)},st=e?8:4,pt=(_t,Lt)=>{let Z=1-Math.cos(Lt*Math.PI/2),fe=Math.sin(Lt*Math.PI/2);return[_t[0]*(1-i.tp*Z),d+(_t[1]-d)*(1-.035*Z*q(_t[1])),at+t*(i.NZ*fe-i.lean*q(_t[1])*fe*fe)]},Gt=(_t,Lt)=>{let Z=Math.sin(Lt*Math.PI/2);return[_t[2]*(1-Z*.8),_t[3]*(1-Z*.8)+Z*.15,t*Z]},It=P(i.face);for(let _t=0;_t<st;_t++)for(let Lt=0;Lt<k.length-1;Lt++){let Z=k[Lt],fe=k[Lt+1],Te=_t/st,de=(_t+1)/st,se=(Z[4]+fe[4])/2,Ce=i.me&&se>.06&&se<.56&&Te>=.24||i.cf&&se>.13&&Te>=.24?It:H(se);We(r,[pt(Z,Te),pt(Z,de),pt(fe,de),pt(fe,Te)],[Z[2]+fe[2],Z[3]+fe[3],t*(Te+de)*.6],Ce,[Gt(Z,Te),Gt(Z,de),Gt(fe,de),Gt(fe,Te)])}let Dt=k.length-1,Ft=[0,.12,t];for(let _t=0;_t<Dt/2-.5;_t++){let Lt=k[_t],Z=k[_t+1],fe=k[Dt-_t-1],Te=k[Dt-_t],de=(Lt[4]+Z[4])/2;We(r,[pt(Lt,1),pt(Z,1),pt(fe,1),pt(Te,1)],Ft,i.me?de<.56?It:H(de):i.cf&&de>.13?It:H(de))}let ct=(_t,Lt,Z=.012)=>{let fe=pt([_t/(1-i.tp),g(Lt)],1);return[fe[0],fe[1],fe[2]+t*Z]},yt=(_t,Lt,Z,fe,Te,de,se)=>{for(let Ce of Lt<0&&Z>0?[0]:[1,-1]){let xe=Ce||1;We(_t,[ct(xe*Lt,Te,de),ct(xe*Z,Te,de),ct(xe*Z,fe,de),ct(xe*Lt,fe,de)],Ft,se)}},ie=(_t,Lt,Z,fe,Te,de)=>{for(let se of[1,-1]){let Ce=[],xe=e?14:8;for(let Y=0;Y<xe;Y++){let A=Y/xe*6.2832;Ce.push(ct(se*Lt+Math.cos(A)*fe,Z+Math.sin(A)*fe/x,Te))}let Ne=ct(se*Lt,Z,Te);for(let Y=0;Y<xe;Y++){let A=Ce[Y],At=Ce[(Y+1)%xe];We(_t,[Ne,A,At,At],Ft,de)}}};if(i.me)yt(a,-1.16,1.16,.2,.53,.014,G),yt(o,-.012,.012,.2,.53,.02,W),yt(o,-1.1,1.1,.905,.915,.012,W),yt(a,.62,1.2,.6,.68,.014,G),yt(p,.7,1.12,.615,.64,.03,[1,1,1]),yt(f,.7,1.12,.652,.668,.03,[1,1,1]),o.box(rt,-.28,.28,.62,.98,...t<0?[b-.28,b+.4]:[O-.4,O+.28],$),yt(o,.2,.215,.3,.52,.03,$);else{yt(o,.04,1.34,.225,.545,.01,W),yt(a,.08,1.3,.24,.53,.018,G),yt(o,.5,.52,.36,.53,.03,$),yt(o,-.02,.02,.2,.93,.014,gt(i.base(.8),.6)),ie(o,1.02,.735,.2,.014,$),ie(p,1.02,.735,.15,.03,[1,1,1]),ie(f,1.02,.86,.085,.03,[1,1,1]),ie(o,.55,.8,.1,.02,P("#2a2d34")),yt(o,.25,.42,.78,.83,.016,et);let _t=t<0?b:O;pa(o,_t,t,e,.7);for(let Lt of[1,-1])o.box(rt,Lt*1.1-.5,Lt*1.1+.5,.35,.95,...t<0?[_t-.02,_t+.1]:[_t-.1,_t+.02],$);for(let Lt of[1,-1]){let Z=t<0?R+.12:z-1.3,fe=Z+1.18;He(o,Lt,m+.006,Z-.05,fe+.05,g(.55),g(.215),W),He(a,Lt,m+.012,Z,fe,g(.535),g(.23),G),He(o,Lt,m+.02,Z+.57,Z+.62,g(.535),g(.23),W)}}i.led={e:t,P:[ct(-t*.74,.205,.03),ct(t*.74,.205,.03),ct(t*.74,.145,.03),ct(-t*.74,.145,.03)]},i.me&&(i.led.P=[ct(-t*.7,.185,.03),ct(t*.7,.185,.03),ct(t*.7,.12,.03),ct(-t*.7,.12,.03)]),yt(o,-.8,.8,i.me?.112:.137,i.me?.192:.213,.016,et)}let it=t?i.led.P:null,Ct=0,Et=(at,zt,q,H,st)=>{let pt=Ct++,Gt=g(H),It=g(q);for(let Dt of[1,-1]){let Ft=pt*2+(Dt>0?1:0);if(Fn(o,Dt,m+.008,mi(at-.06,zt+.06,Gt-.06,It+.06,st===2?.03:.13),W),Fn(a,Dt,m+.014,mi(at,zt,Gt,It,st===2?.02:.1),G),E(Ft,5)<.94&&Fn(l,Dt,m+.018,mi(at+.03,zt-.03,Gt+.03,It-.03,.05),gt(i.ac?[.95,.95,.86]:[1,.86,.58],.8)),e){let yt=Math.max(1,Math.round((zt-at)/.62));for(let ie=0;ie<yt;ie++)if(E(Ft,ie)<.8){let _t=kt(at,zt,(ie+.5)/yt)+(E(Ft,ie+20)-.5)*.16,Lt=E(Ft,ie+30)<(i.me?.55:.35)?.2:0,Z=Gt+.02;Fn(o,Dt,m+.021,mi(_t-.17,_t+.17,Z,Z+.24+Lt,.07),gt(P(jn[E(Ft,ie+40)*jn.length|0]),.55)),Fn(o,Dt,m+.021,mi(_t-.09,_t+.09,Z+.23+Lt,Z+.44+Lt,.085,3),gt(P(Di[E(Ft,ie+60)*Di.length|0]),.65))}}let ct=P("#cfd5db");if(st===2)for(let yt of[.34,.67])He(o,Dt,m+.028,at,zt,kt(Gt,It,yt)-.018,kt(Gt,It,yt)+.018,ct);if(st){let yt=(at+zt)/2;He(o,Dt,m+.028,yt-.02,yt+.02,Gt,It,ct)}}};{let at=[b+(t<0?i.me?3:99:.12),...L.flatMap(zt=>[zt-M-.12,zt+M+.12]),O-(t>0?i.me?3:99:.12)];for(let zt=0;zt<at.length;zt+=2){let q=at[zt],H=at[zt+1];if(i.me)H-q>.9&&Et(q+.2,H-.2,.18,.56,0);else if(H>q){let st=zt===0||zt===at.length-2?2:3,pt=1.6;for(let Gt of m0(q,H,st,pt))Et(Gt,Gt+pt,.245,.525,i.ac?1:2)}}}let Ut=P(i.me?"#d8dbde":"#c9c4b4"),Xt=(at,zt,q,H)=>{let st=qr;o.box(rt,at-.11,at+.11,st,st+.8,zt-.15,zt+.15,P("#2b3240")),o.box(rt,at-.13,at+.13,st+.78,st+1.38,zt-.2,zt+.2,P(jn[E(q,71)*jn.length|0])),o.box(rt,at-.1,at+.1,st+1.42,st+1.66,zt-.095,zt+.095,P(Di[E(q,72)*Di.length|0])),o.box(rt,at-.11,at+.11,st+1.6,st+1.72,zt-.105,zt+.105,et)};if(L.forEach((at,zt)=>{for(let q of[1,-1]){let H=at-M,st=at+M,pt=q*.5,Gt=q*m,It=[q,0,0];if(We(o,[[pt,X,H],[pt,X,st],[pt,y,st],[pt,y,H]],It,Ut),We(l,[[pt+q*.02,X,H],[pt+q*.02,X,st],[pt+q*.02,y,st],[pt+q*.02,y,H]],It,i.ac?[.72,.7,.62]:[.62,.52,.34]),We(o,[[pt,X,H],[Gt,X,H],[Gt,y,H],[pt,y,H]],[0,0,1],gt(Ut,.8)),We(o,[[pt,X,st],[Gt,X,st],[Gt,y,st],[pt,y,st]],[0,0,-1],gt(Ut,.8)),We(o,[[pt,X,H],[Gt,X,H],[Gt,X,st],[pt,X,st]],[0,1,0],P("#6b655b")),We(o,[[pt,y,H],[Gt,y,H],[Gt,y,st],[pt,y,st]],[0,-1,0],gt(Ut,.6)),Bn(o,q*1.05,at,qr,y,.022,5,P("#e3b93a")),i.ac)for(let Dt of[-1,1]){let Ft=q>0?o:Dt<0?c:h,ct=Math.min(at,at+Dt*M),yt=Math.max(at,at+Dt*M),ie=m+.03;if(i.me)for(let _t=0;_t<w.length-1;_t++){let Lt=Math.max(g(w[_t+1]),X-.03),Z=Math.min(g(w[_t]),y+.03);Z>Lt&&He(Ft,q,ie,ct,yt,Lt,Z,i.base((w[_t]+w[_t+1])/2))}else He(Ft,q,ie,ct,yt,X-.03,y+.03,P(i.door));i.me&&He(Ft,q,ie,ct,yt,y-.05,y+.03,i.base(.2)),B(Ft,q,ie+.004,ct,yt),He(Ft,q,ie+.008,Dt<0?yt-.025:ct,Dt<0?yt:ct+.025,X,y,et);for(let _t of[ct,yt])He(Ft,q,ie+.006,_t-.012,_t+.012,X-.03,y+.03,W);Fn(Ft,q,ie+.008,mi(ct+.13,yt-.13,g(.55),g(.2),.1),W),Fn(Ft,q,ie+.012,mi(ct+.17,yt-.17,g(.54),g(.212),.08),G)}else{for(let Dt of[H,st])He(o,q,m+.01,Dt-.07,Dt+.07,X-.05,y+.07,P(i.door));He(o,q,m+.01,H,st,y,y+.07,P(i.door)),He(o,q,m+.012,H,st,X-.06,X,P("#aeb4bb"));for(let[Dt,Ft]of[[-.5,.8],[.5,.8],[0,.45]])E(zt*9+Dt*4,q+5)<Ft&&Xt(q*(m-.3+(Dt?0:-.4)),at+Dt,zt*9+Dt*4+q,q)}}}),i.ac)for(let at of L)for(let zt of[1,-1])o.box(rt,...zt>0?[m,m+.06]:[-m-.06,-m],y+.04,y+.1,at-M*2,at+M*2,W);{let at=g(0),zt=P("#a5aab1");if(i.ac){for(let H of[-u*.28,u*.28])if(o.box(rt,-1,1,at-.12,at+.2,H-1.6,H+1.6,zt),o.box(rt,-.8,.8,at+.2,at+.25,H-1.4,H+1.4,P("#8b9098")),e)for(let st of[-.75,.75])Bn(o,0,H+st,at+.25,at+.28,.46,14,$)}else for(let H=0;H<7;H++)if(!(n&&Math.abs(H-3)<2))for(let st of[-.6,.6])o.box(rt,st-.16,st+.16,at-.14,at+.07,kt(b+2.2,O-2.2,H/6)-.2,kt(b+2.2,O-2.2,H/6)+.2,zt);for(let H of[-1.05,1.05])o.box(rt,H-.04,H+.04,at-.17,at-.05,R+.4,z-.4,gt(zt,.8));if(i.dz&&t){o.box(rt,-.7,.7,at-.1,at+.22,-1.6,1.6,P("#5b6068"));for(let H of[-.8,.8])Bn(o,0,H,at+.2,at+.42,.2,e?12:7,P("#3a3d43"),et)}let q=i.me?[b+3.9,O-3.9]:[b+3.3,O-3.3];for(let[H,st,pt,Gt,It]of[[q[0]+2.3,-2.3,1.2,.42,"#4B5058"],[-1.9,1.1,1.25,.36,"#646A73"],[1.5,q[1]-2.3,1.2,.45,"#4B5058"]])if(o.box(rt,-pt,pt,Gt,d,H,st,P(It)),e)for(let Dt of[1,-1])for(let Ft=H+.25;Ft<st-.4;Ft+=.5)He(o,Dt,pt+.005,Ft,Ft+.3,Gt+.12,.94,gt(P(It),.72));for(let H of[-.95,.95])o.box(rt,H-.06,H+.06,.9,d,R+.1,z-.1,$);for(let H of[-1,1])H!==t&&o.box(rt,-.2,.2,.6,.92,...H<0?[b-.34,b+.6]:[O-.6,O+.34],$);return{body:r,det:o,gls:a,glow:l,lA:c,lB:h,lamp:p,tail:f,bg:q,DC:L,ledP:it}}}function a0(i){let t=new De,e=P("#2B2D33"),n=P("#43464e"),s=i?8:4;for(let r=0;r<s;r++){let o=kt(-Wi/2,Wi/2,r/s),a=kt(-Wi/2,Wi/2,(r+1)/s),l=r%2?1.46:1.37;t.box(rt,-l,l,r%2?1.32:1.38,r%2?3.74:3.66,o,a,r%2?e:n)}return t}function c0(i,t,e,n,s,r){let o=c=>t*(c<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-c)/.1,2))):1),a=(c,h)=>[c*o(h),e(h),-(i-n(h)-s*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(c),r)),1/r)))],l=(c,h)=>{let p=a(Je(c-.01,-1,1),h),f=a(Je(c+.01,-1,1),h),u=a(c,Math.max(0,h-.01)),m=a(c,Math.min(1,h+.01)),x=[f[0]-p[0],f[1]-p[1],f[2]-p[2]],d=[u[0]-m[0],u[1]-m[1],u[2]-m[2]],g=[x[1]*d[2]-x[2]*d[1],x[2]*d[0]-x[0]*d[2],x[0]*d[1]-x[1]*d[0]],b=Math.hypot(...g)||1;return g=g.map(O=>O/b),g[2]>0?g.map(O=>-O):g};return{at:a,N:l,wf:o,shell(c,h,p,f,u){let m=[];for(let x=0;x<=p;x++)m.push(Math.sin((x/p-.5)*Math.PI));for(let x=0;x<h.length-1;x++){let d=h[x],g=h[x+1],b=f((d+g)/2);for(let O=0;O<p;O++)We(c,[a(m[O],d),a(m[O+1],d),a(m[O+1],g),a(m[O],g)],[0,.05,-1],b,[l(m[O],d),l(m[O+1],d),l(m[O+1],g),l(m[O],g)]);for(let O of[1,-1]){let R=a(O,d),z=a(O,g),L=d<.1?.6:0;We(c,[R,z,[z[0],z[1],u],[R[0],R[1],u]],[O,L,0],b)}}for(let x=0;x<p;x++){let d=a(m[x],0),g=a(m[x+1],0);c.up(d,g,[g[0],g[1],u],[d[0],d[1],u],f(0))}},sheet(c,h,p,f,u=5,m=3){let x=(d,g)=>{let b=kt(kt(h[0][0],h[1][0],d),kt(h[3][0],h[2][0],d),g),O=kt(kt(h[0][1],h[1][1],d),kt(h[3][1],h[2][1],d),g),R=a(b,O),z=l(b,O);return[[R[0]+z[0]*p,R[1]+z[1]*p,R[2]+z[2]*p],z]};for(let d=0;d<u;d++)for(let g=0;g<m;g++){let b=x(d/u,g/m),O=x((d+1)/u,g/m),R=x((d+1)/u,(g+1)/m),z=x(d/u,(g+1)/m);We(c,[b[0],O[0],R[0],z[0]],b[1],f,[b[1],O[1],R[1],z[1]])}}}}var l0=i=>t=>{for(let e=0;e<i.length-1;e++)if(t<=i[e+1][0])return kt(i[e][1],i[e+1][1],Je((t-i[e][0])/(i[e+1][0]-i[e][0])));return i[i.length-1][1]};function R_(i,t){let e=new De,n=new De,s=new De,r=new De,o=new De,a=new De,l=new De,c=Es/2-.55,h=1.55,p=E=>Hi+(1-E)*Xr,f=E=>P(E),u=f("#15181d"),m=f("#33353b"),x=f("#0d141c"),d=f(i.rail),g=f("#50565f"),b=f("#9aa0a8"),O=i.k==="hood",R=i.k==="dual",z=[1,1,1],L=(E,et=-1)=>{let $=-c,W=f("#2b2e34");for(let[G,X]of[[-1.4,0],[0,1.4]]){let y=G<0?[G,X]:[G,X];We(E,[[y[0],.95,$+(G<0?.1:-.12)],[y[1],.95,$+(G<0?-.12:.1)],[y[1],.28,$+(G<0?-.3:.02)],[y[0],.28,$+(G<0?.02:-.3)]],[0,0,-1],W);for(let C=0;C<4;C++){let J=(C+.5)/4,D=kt(y[0],y[1],J),B=$+(G<0?kt(.08,-.16,J):kt(-.16,.08,J))-.06;E.box(rt,D-.05,D+.05,.34,.9,B-.03,B,d)}}E.box(rt,-1.45,1.45,.94,1.06,$-.02,$+.4,m),pa(E,$,-1,t)},M=(E,et,$,W,G,X,y,C,J)=>{let D=p(y),B=p(X);He(E,et,$+.004,W-.05,G+.05,D-.05,B+.05,gt(g,.8)),He(E,et,$+.009,W,G,D,B,J?f("#33363B"):u);for(let w=0;w<C;w++)if(J){let U=kt(W,G,(w+.5)/C),k=(G-W)/C*.28;He(E,et,$+.02,U-k,U+k,D,B,f("#85888C"))}else{let U=kt(D,B,(w+.5)/C),k=(B-D)/C*.28;He(E,et,$+.02,W,G,U-k,U+k,f("#6d7279"))}};if(!O&&!R){let E=i.k==="aero",et=E?y=>1.77*Math.pow(Je((.7-y)/.7),1.9):l0([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),$=c0(c,h,p,et,E?1.15:.42,E?2.5:4.5),W=i.lou,G=y=>y<.035?f("#A9ADB3"):f(W?y<.6?i.body:y<.69?i.s1:y<.74?i.body:i.low:y<.58?i.body:y<.66?i.s1:y<.72?i.s2:i.low),X=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];$.shell(e,X,t?22:12,G,0);for(let y of[1,-1]){let C=(J,D)=>[y*J,D];$.sheet(n,[C(.05,.1),C(E?.74:.86,.1),C(E?.8:.9,.41),C(.05,.41)],.012,u),$.sheet(s,[C(.075,.12),C(E?.71:.83,.12),C(E?.77:.87,.39),C(.075,.39)],.022,x),$.sheet(n,[C(.3,.4),C(.33,.4),C(.5,.17),C(.48,.17)],.05,f("#20242b"),1,3),$.sheet(n,[C(.52,.6),C(.82,.6),C(.82,.7),C(.52,.7)],.015,u,3,2),$.sheet(r,[C(.69,.615),C(.79,.615),C(.79,.685),C(.69,.685)],.03,z,2,2),$.sheet(o,[C(.55,.615),C(.65,.615),C(.65,.685),C(.55,.685)],.03,z,2,2),$.sheet(n,[C(.3,.8),C(.9,.8),C(.9,.82),C(.3,.82)],.04,d,4,1)}$.sheet(n,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,u,4,2);for(let y of[-.2,.03])$.sheet(r,[[y,.48],[y+.17,.48],[y+.17,.56],[y,.56]],.03,z,2,2);for(let y of[1,-1]){let C=w=>-(c-w*Xr),J=h;Fn(n,y,J+.004,(E?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([w,U])=>[C(w),p(U)]),g),Fn(s,y,J+.01,(E?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([w,U])=>[C(w),p(U)]),x);let D=C(.92),B=C(.68);for(let w of[[D-.02,D],[B,B+.02]])He(n,y,J+.005,w[0]+.02-.02,w[1]+.01,p(.95),p(.09),g);He(n,y,J+.005,B,D,p(.095),p(.085),g),He(s,y,J+.01,B-.12-.46+0,B-.12,p(.36),p(.14),x);for(let w of[B+.09,D-.09-0])Bn(n,y*(J+.06),w+(w===B+.09,0),1.15,2.85,.02,5,d);for(let w of[.5,.78])n.box(rt,...y>0?[1.2,1.6]:[-1.6,-1.2],w-.03,w,D,B,f("#7C7F85"));if(W)for(let w of[1.6,2.05,2.5])M(n,y,J,C(w)+0,C(w)+1.05,.2,.51,t?7:4,0);else M(n,y,J,-5.4,-2.1,.17,.48,t?16:8,1),E||M(n,y,J,-1.55,-.75,.27,.39,4,0);He(n,y,J+.003,-c+3.2,0,p(.972),p(.96),g)}{let y=p(0);n.box(rt,-.95,.95,y-.02,y+.1,-6.6,-3.6,f("#8D9197")),n.box(rt,-.9,.9,y-.02,y+.22,-1.9,0,f("#7f848b")),n.box(rt,-.03,.03,y+.42,y+.47,-5.2,0,f("#4C4F55"));for(let C of[-5,-3.2,-1.4])Bn(n,0,C,y+.08,y+.43,.07,7,f("#7A3A2C"));Dn(n,.35,.4,y+.1,-6.9,.07,6,b);for(let C of[-.45,-.2])n.box(rt,C-.05,C+.05,y,y+.12,-8.2,-7.7,f("#c7ccd2"))}n.box(rt,-1.3,1.3,.42,Hi,-2.9,-1.7,f("#57534F")),n.box(rt,-1.35,1.35,.36,Hi,-1.4,0,f("#6A6561")),L(n),We(e,[[-h,Hi,-c+.3],[h,Hi,-c+.3],[h,Hi,0],[-h,Hi,0]],[0,-1,0],u);for(let y of[e,n,s])Pu(y)}else{let E=f(i.body),et=f(i.deck),$=p(.86),W=(X,y,C,J,D=.95)=>{n.box(rt,X-.02,X+.02,$+D-.04,$+D,y,C,d),n.box(rt,X-.015,X+.015,$+D*.5,$+D*.5+.03,y,C,d);for(let B=0;B<=J;B++){let w=kt(y,C,B/J);n.box(rt,X-.02,X+.02,$,$+D,w-.02,w+.02,d)}},G=(X,y,C,J,D,B=1)=>{let U=[[X,$],[X,kt($,y,.22)],[X,p(.6)],[X,p(.51)],[X,p(.36)],[X,p(.34)],[X,y-.28],[X-.084,y-.084],[X-.28,y],[0,y]].filter((k,nt,wt)=>!nt||k[1]>=wt[nt-1][1]);for(let k of[1,-1])for(let nt=0;nt<U.length-1;nt++){let wt=U[nt],it=U[nt+1],Ct=[(it[1]-wt[1])*k,wt[0]-it[0],0],Et=Math.hypot(Ct[0],Ct[1])||1;if(!(Et<.001)&&(We(e,[[k*wt[0],wt[1],C],[k*it[0],it[1],C],[k*it[0],it[1],J],[k*wt[0],wt[1],J]],Ct.map(Ut=>Ut/Et),D(1-((wt[1]+it[1])/2-Hi)/Xr)),B))for(let[Ut,Xt]of[[C,-1],[J,1]])We(e,[[k*wt[0],wt[1],Ut],[k*it[0],it[1],Ut],[0,it[1],Ut],[0,wt[1],Ut]],[0,0,Xt],D(1-((wt[1]+it[1])/2-Hi)/Xr))}};e.box(rt,-1.52,1.52,Hi-.08,$,-c,c,et);for(let X of[1,-1])He(n,X,1.525,-c,c,$-.05,$-.02,f("#d9dce0"));Dn(n,-1.2,1.2,.62,-1.1,.36,t?14:8,f("#4E4A48")),n.box(rt,-1.2,1.2,.28,Hi-.1,-1.1,1.1,f("#4E4A48")),Dn(n,-1.2,1.2,.62,1.1,.36,t?14:8,f("#4E4A48"));for(let X of[1,-1])for(let y of[1,-1])for(let C=0;C<3;C++)n.box(rt,...X>0?[1.25,1.56]:[-1.56,-1.25],.42+C*.24,.45+C*.24,y*(c-.45)-.28,y*(c-.45)+.28,d);{let X=new De;L(X),Pu(X);for(let y of["p","n","c"])for(let C of X[y])n[y].push(C)}if(R){let X=k=>f(k<.34?i.body:k<.51?i.w:k<.64?i.ye:i.body),y=k=>f(k<.54?i.cab:k<.67?i.ye:i.body),C=-c+3.35,J=new De,D=new De,B=new De,w=c0(c-.12,1.5,p,l0([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);G(1.18,p(.05),C,-C,X,0),w.shell(J,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],t?18:10,y,C),We(J,[[-1.5,$,C],[1.5,$,C],[1.5,p(.03),C],[-1.5,p(.03),C]],[0,0,1],f(i.cab));for(let k of[1,-1]){let nt=(it,Ct)=>[k*it,Ct],wt=it=>-(c-it*Xr);w.sheet(D,[nt(.05,.13),nt(.82,.13),nt(.86,.43),nt(.05,.43)],.012,u),w.sheet(B,[nt(.08,.15),nt(.79,.15),nt(.83,.41),nt(.08,.41)],.022,x),w.sheet(D,[nt(.3,.42),nt(.33,.42),nt(.5,.2),nt(.48,.2)],.05,u,1,3),w.sheet(D,[nt(.5,.69),nt(.82,.69),nt(.82,.78),nt(.5,.78)],.015,u,3,2),w.sheet(r,[nt(.68,.7),nt(.8,.7),nt(.8,.77),nt(.68,.77)],.03,z,2,2),w.sheet(o,[nt(.53,.7),nt(.64,.7),nt(.64,.77),nt(.53,.77)],.03,z,2,2);for(let[it,Ct]of[[.4,.6],[.68,.92]])He(D,k,1.505,wt(Ct)-.04-0,wt(it)+.04-0,p(.44),p(.14),g),He(B,k,1.512,wt(Ct),wt(it),p(.42),p(.16),x)}w.sheet(D,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,u,4,2);for(let k of[-.19,.03])w.sheet(r,[[k,.57],[k+.16,.57],[k+.16,.65],[k,.65]],.03,z,2,2);for(let[k,nt]of[[J,e],[D,n],[B,s]]){Pu(k);for(let wt of["p","n","c"])for(let it of k[wt])nt[wt].push(it)}for(let k of[-1.46,1.46])W(k,C+.1,-C-.1,t?11:7);for(let k of[1,-1]){M(n,k,1.18,-C-3.6,-C-.4,.18,.72,t?16:8,1);for(let nt=0;nt<=6;nt++){let wt=kt(C+.4,-C-4.1,nt/6);if(He(n,k,1.186,wt-.012,wt+.012,$,p(.14),g),nt<6&&t)for(let it=0;it<5;it++)He(n,k,1.187,wt+.25,wt+.95,p(.3+it*.04),p(.315+it*.04),gt(E,.55))}}let U=p(.05);for(let k of[-3.4,-1.9,3.6])Bn(n,0,k,U-.02,U+.12,.55,t?14:8,gt(E,.75),u);n.box(rt,-.25,.25,U,U+.34,.3,1.2,f("#3E4046"))}else{let X=w=>f(w>=.36&&w<.6?i.band:i.body),y=-c+1.35,C=y+1.35,J=C+2.1,D=c-1.35;G(1.05,p(.1),y,C+.1,X),G(1.15,p(.07),J-.1,D,X);{let U=p(-.03),k=p(.12);for(let nt of[1,-1]){for(let[wt,it]of[[.12,.36],[.36,.6],[.6,.86]])He(e,nt,1.5,C,J,p(it),p(wt),X((wt+it)/2));We(e,[[nt*1.5,k,C],[nt*1.5,k,J],[nt*.9,U,J],[nt*.9,U,C]],[nt*.6,.8,0],gt(E,.75));for(let[wt,it]of[[C+.18,C+.95],[C+1.12,C+1.9]])Fn(n,nt,1.5+.006,mi(wt-.06,it+.06,2.6,3.45,.08),f("#E8E4D8")),Fn(s,nt,1.5+.014,mi(wt,it,2.66,3.39,.06),x)}e.up([-.9,U,C],[.9,U,C],[.9,U,J],[-.9,U,J],gt(E,.75));for(let[nt,wt]of[[C,-1],[J,1]]){for(let[it,Ct]of[[.12,.36],[.36,.6],[.6,.86]])We(e,[[-1.5,p(Ct),nt],[1.5,p(Ct),nt],[1.5,p(it),nt],[-1.5,p(it),nt]],[0,0,wt],X((it+Ct)/2));We(e,[[-1.5,k,nt],[1.5,k,nt],[.9,U,nt],[-.9,U,nt]],[0,0,wt],E);for(let it of[1,-1]){let Ct=(Ut,Xt)=>it>0?[Ut,Xt]:[-Xt,-Ut],Et=wt*.012;for(let[Ut,Xt,at,zt]of[[.03,f("#E8E4D8"),n,0],[0,x,s,wt*.008]]){let[q,H]=Ct(1.1-Ut,1.42+Ut);We(at,[[q,2.66-Ut,nt+Et+zt],[H,2.66-Ut,nt+Et+zt],[H,3.38+Ut,nt+Et+zt],[q,3.38+Ut,nt+Et+zt]],[0,0,wt],Xt)}}}}for(let[w,U,k]of[[r,y,-1],[a,D,1]]){let nt=p(.16);n.box(rt,-.34,.34,nt-.16,nt+.16,...k<0?[U-.08,U]:[U,U+.08],u);for(let wt of[-.16,.16])w.box(rt,wt-.11,wt+.11,nt-.11,nt+.11,...k<0?[U-.1,U-.08]:[U+.08,U+.1],z)}for(let w of[-.75,.75])o.box(rt,w-.08,w+.08,2,2.16,y-.04,y-.01,z);for(let w of[-1.46,1.46])W(w,J+.1,c-.1,t?9:6),W(w,-c+.1,C-.1,2);for(let w of[-c+.08,c-.08])for(let U of[[-1.46,-.45],[.45,1.46]]){n.box(rt,U[0],U[1],$+.91,$+.95,w-.02,w+.02,d);for(let k of U)n.box(rt,k-.02,k+.02,$,$+.95,w-.02,w+.02,d)}for(let w of[1,-1]){M(n,w,1.15,D-3,D-.4,.2,.7,t?13:7,1);for(let U=0;U<=7;U++){let k=kt(J+.3,D-3.4,U/7);if(He(n,w,1.156,k-.012,k+.012,$,p(.18),g),U<7&&t&&U%2===0)for(let nt=0;nt<6;nt++)He(n,w,1.157,k+.2,k+.85,p(.26+nt*.045),p(.28+nt*.045),gt(E,.5))}}let B=p(.07);for(let w of[D-1,D-2.5])Bn(n,0,w,B-.02,B+.1,.6,t?14:8,gt(E,.75),u);n.box(rt,-.2,.2,B,B+.32,.6,1.4,f("#3E4046")),n.box(rt,-.5,.5,B-.02,B+.12,-1.6,-.4,gt(E,.7))}}return{body:e,det:n,gls:s,lamp:r,tail:o,lampB:a,bg:[-c+3.75,c-3.75],elec:!O&&!R}}var da=1.75,Nu=.54;function C_(i){let t=new De,e=P("#4A4644"),n=P("#8a847e"),s=P("#1d1b1a"),r=i?12:6;for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];js(t,...a(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],e),js(t,...a(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],e),js(t,...a(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],e);for(let l of[-da,0,da])t.box(rt,...a(1.02,1.22),Nu-.18,.78,l-.24,l+.24,P("#5d5854")),Dn(t,...a(1.22,1.27),Nu,l,.13,r,n,s);for(let l of[-da/2,da/2])for(let c=0;c<(i?4:2);c++)Bn(t,o*1.14,l,.36+c*.09,.41+c*.09,.13,r,c%2?n:s);Dn(t,...a(1.16,1.3),.86,-2.15,.12,r,P("#33302E")),Dn(t,...a(1.16,1.3),.86,2.15,.12,r,P("#33302E"))}return t.box(rt,-1.04,1.04,.5,.95,-2.3,2.3,s),t}function I_(i){let t=document.createElement("canvas");t.width=1024,t.height=96;let e=t.getContext("2d");e.fillStyle="#F4F1E4",e.fillRect(0,0,1024,96),e.strokeStyle="#B4272D",e.lineWidth=8,e.strokeRect(4,4,1016,88),e.fillStyle="#1B2A52",e.font="700 56px 'IBM Plex Sans',sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i.toUpperCase(),512,51,960);let n=new $o(t);return n.colorSpace=wi,n.anisotropy=8,n}var vc=(()=>{let i=(1+Math.sqrt(5))/2;return{v:[[-1,i,0],[1,i,0],[-1,-i,0],[1,-i,0],[0,-1,i],[0,1,i],[0,-1,-i],[0,1,-i],[i,0,-1],[i,0,1],[-i,0,-1],[-i,0,1]].map(e=>{let n=Math.hypot(...e);return e.map(s=>s/n)}),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})();function ps(i,t,e,n,s,r,o,a){let l=vc.v.map(c=>{let h=.82+a()*.34;return[t+c[0]*s*h,e+c[1]*r*h,n+c[2]*s*h]});for(let[c,h,p]of vc.f)i.tri(l[c],l[h],l[p],gt(o,.82+(vc.v[c][1]+vc.v[h][1]+vc.v[p][1])/3*.26))}function Rs(i,t,e,n,s,r,o,a,l=0,c=0){for(let p=0;p<5;p++){let f=p/5*6.2832,u=(p+1)/5*6.2832;i.quad([t+Math.cos(u)*r,e,n+Math.sin(u)*r],[t+Math.cos(f)*r,e,n+Math.sin(f)*r],[t+l+Math.cos(f)*o,e+s,n+c+Math.sin(f)*o],[t+l+Math.cos(u)*o,e+s,n+c+Math.sin(u)*o],a)}}var Sn=(i,t)=>i[t()*i.length|0];function h0(i,t,e,n,s,r,o,a){let l=gt(P(Sn(s.lf,o)),.85+o()*.35);if(r){let p=6.5+o()*5,f=(o()-.5)*2.6,u=(o()-.5)*2.6,m=a?6:8,x=o()*6,d=[t+f,e+p,n+u];Rs(i,t,e,n,p,.2,.13,P("#8a7355"),f,u);for(let g=0;g<m;g++){let b=x+g/m*6.2832,O=Math.cos(b),R=Math.sin(b),z=2.6+o()*.9,L=[d[0]+O*z*.55,d[1]+.55,d[2]+R*z*.55],M=[d[0]+O*z,d[1]-.9-o()*.6,d[2]+R*z],E=.42,et=[L[0]-R*E,L[1]-.16,L[2]+O*E],$=[L[0]+R*E,L[1]-.16,L[2]-O*E],W=gt(l,.6);i.tri(d,et,L,l),i.tri(d,L,$,l),i.tri(et,M,L,l),i.tri(L,M,$,l),i.tri(d,L,et,W),i.tri(d,$,L,W),i.tri(et,L,M,W),i.tri(L,$,M,W)}return}if(s.pine||s.pop){let p=o();if(p<s.pine){let f=8+o()*9,u=f*.2,m=gt(P(s.lf[o()<.5?0:1]),.8+o()*.35),x=a?5:7;Rs(i,t,e,n,f*.25,.25,.2,P("#5a4433"));for(let d=0;d<3;d++){let g=e+f*(.16+d*.25),b=g+f*.36,O=u*(1-d*.26);for(let R=0;R<x;R++){let z=R/x*6.2832,L=(R+1)/x*6.2832;i.tri([t+Math.cos(L)*O,g,n+Math.sin(L)*O],[t+Math.cos(z)*O,g,n+Math.sin(z)*O],[t,b,n],gt(m,1+d*.1))}}return}if(p<s.pine+s.pop){let f=10+o()*7;Rs(i,t,e,n,f*.4,.2,.14,P("#8d8573")),ps(i,t,e+f*.55,n,f*.1,f*.46,gt(P(s.lf[s.lf.length-1]),.9+o()*.25),o);return}}let c=.75+o()*.75,h=2.2*c;Rs(i,t,e,n,h+.6,.22*c,.15*c,P("#6b5138")),ps(i,t,e+h+1.5*c,n,2.3*c,1.9*c,l,o),a||ps(i,t+(o()-.5)*2.2*c,e+h+2.5*c,n+(o()-.5)*2.2*c,1.5*c,1.3*c,gt(l,1.12),o)}var P_=(i,t,e,n,s,r)=>ps(i,t,e+.35,n,.9+r()*.8,.7+r()*.4,gt(P(Sn(s.lf,r)),.9),r),x0=["#efe6d2","#e8d3b4","#d9e2e0","#e9c9b4","#f2efe6","#cfd9c4","#e6dcc0"],L_=["#a6492f","#8f3f2c","#b55a38","#7d7468","#9a4a35"],D_=["#d8d2c6","#c9cfd6","#e2d5c0","#b9c2cc","#dcc9b6","#cfc7bd","#a9b4c0"];function Js(i,t,e,n,s,r,o,a,l){let c=[l,.8*l,.5*l],h=(p,f)=>Ee(t,e,p,f);n>0?i.quad(h(s,a),h(s,o),h(r,o),h(r,a),c):i.quad(h(s,o),h(s,a),h(r,a),h(r,o),c)}function N_(i,t,e,n){let s=5+n()*3.5,r=6+n()*4,o=3+n()*.8,a=n()<.3,l=a?o*1.9:o,c=P(Sn(x0,n));i.box(e,-s/2,s/2,-1.5,l,-r/2,r/2,c),n()<.7?i.gable(e,-s/2-.5,s/2+.5,l,1.5+n()*.9,-r/2-.5,r/2+.5,P(Sn(L_,n)),c):(i.box(e,-s/2-.2,s/2+.2,l,l+.35,-r/2-.2,r/2+.2,gt(c,.86)),i.box(e,-s/2+.4,-s/2+1.7,l+.35,l+1.5,-.7,.7,P("#23272d")));for(let h=0;h<(a?2:1);h++)for(let p of[1,-1])for(let f of[-r*.27,r*.2])n()<.72&&Js(t,e,p*(s/2+.03),p,h*o*.95+1,h*o*.95+2.1,f,f+1.1,1)}function U_(i,t,e,n){let s=11+n()*9,r=13+n()*13,o=3+(n()*n()*18|0),a=o*3.1,l=P(Sn(D_,n));i.box(e,-s/2,s/2,-2,a,-r/2,r/2,l,gt(l,.8)),i.box(e,-s/2-.25,s/2+.25,a,a+.7,-r/2-.25,r/2+.25,gt(l,.88)),i.box(e,-1.8,1.8,a+.7,a+3,-2,2,gt(l,.92)),n()<.4&&i.box(e,-s/2-.4,s/2+.4,0,3,-r/2-.4,r/2+.4,P(Sn(["#b5553a","#2f6f8f","#8a6a2f","#5d7a45"],n)));let c=Math.max(3,r/3.4|0),h=Math.max(2,s/3.6|0),p=()=>n()<.62?1:.22;for(let f=0;f<o;f++){let u=f*3.1+1;for(let m of[1,-1])for(let x=0;x<c;x++)if(n()<.78){let d=-r/2+(x+.22)*r/c;Js(t,e,m*(s/2+.04),m,u,u+1.35,d,d+r/c*.56,p())}for(let m=0;m<h;m++)if(n()<.75){let x=-s/2+(m+.22)*s/h,d=x+s/h*.56,g=p(),b=[g,.8*g,.5*g],O=r/2+.04;t.quad(Ee(e,x,u,O),Ee(e,d,u,O),Ee(e,d,u+1.35,O),Ee(e,x,u+1.35,O),b),t.quad(Ee(e,d,u,-O),Ee(e,x,u,-O),Ee(e,x,u+1.35,-O),Ee(e,d,u+1.35,-O),b)}}}var la=(i,t,e,n,s,r,o,a,l)=>{for(let c=0;c<a;c++){let h=c/a*6.2832,p=(c+1)/a*6.2832;i.tri(Ee(t,e+Math.cos(p)*s,r,n+Math.sin(p)*s),Ee(t,e+Math.cos(h)*s,r,n+Math.sin(h)*s),Ee(t,e,o,n),l)}},F_=(i,t,e,n,s,r)=>{let o=(x,d,g)=>[t.x+t.rx*x-t.rz*g,t.y+d,t.z+t.rz*x+t.rx*g],a=o(-e,-1,s),l=o(e,-1,s),c=o(e,n,s),h=o(-e,n,s),p=o(-e,-1,-s),f=o(e,-1,-s),u=o(e,n,-s),m=o(-e,n,-s);i.quad(a,l,c,h,r),i.quad(f,p,m,u,r),i.quad(l,f,u,c,r),i.quad(p,a,h,m,r),i.up(h,c,u,m,gt(r,1.1))},O_=new Set(["mangrove","flamingo","salt"]),go={mangrove(i,t,e){let n=gt(P(Sn(["#3f6e42","#4d7c48","#356238"],e)),.85+e()*.3),s=-.35;for(let r=0;r<5;r++){let o=r*1.257,a=Math.cos(o),l=Math.sin(o),c=Ee(t,a*1.1,s-.3,l*1.1),h=Ee(t,a*.2,1,l*.2);i.tri(c,[h[0]+.1,h[1],h[2]],[h[0]-.1,h[1],h[2]],P("#5d4a36")),i.tri(c,[h[0]-.1,h[1],h[2]],[h[0]+.1,h[1],h[2]],P("#5d4a36"))}ps(i,t.x,t.y+1.7,t.z,1.9+e(),1.2+e()*.5,n,e)},salt(i,t,e){for(let n=0;n<5;n++)la(i,t,n%2*3.4-1.7,n*2.6-5,1.5+e()*.5,-.2,1.5+e()*.5,8,gt(P("#f2f4f3"),.92+e()*.08));i.box(t,-5,5,-.6,.05,-8,-7.6,P("#8d7d64")),i.box(t,-5,5,-.6,.05,7.6,8,P("#8d7d64"))},flamingo(i,t,e){for(let n=0;n<9;n++){let s=(e()-.5)*11,r=(e()-.5)*11,o=gt(P("#f3a1b0"),.9+e()*.15),a=e()<.5,l=P("#d9657c");i.box(t,s-.03,s+.03,-.4,.7,r-.06,r,l),i.box(t,s-.03,s+.03,-.4,.7,r+.1,r+.16,l),i.box(t,s-.16,s+.16,.65,1,r-.3,r+.32,o),i.box(t,s-.04,s+.04,a?.15:.95,a?.95:1.5,r-.42,r-.34,o),i.box(t,s-.05,s+.05,a?.1:1.42,a?.2:1.54,r-.6,r-.34,o)}},pylon(i,t,e){let n=P("#8b949c");for(let s of[-2.4,2.4])for(let r of[-2.4,2.4])for(let a=0;a<7;a++){let l=1-a/7*.86;i.box(t,s*l-.11,s*l+.11,a*4.2-1,a*4.2+3.5,r*l-.11,r*l+.11,n)}for(let s=1;s<7;s++){let r=2.4*(1-s/7*.86);for(let o of[-r,r])i.box(t,-r,r,s*4.2-.1,s*4.2+.1,o-.05,o+.05,n);for(let o of[-r,r])i.box(t,o-.05,o+.05,s*4.2-.1,s*4.2+.1,-r,r,n)}for(let s of[20,24,28])i.box(t,-5+(s-20)*.2,5-(s-20)*.2,s,s+.25,-.2,.2,n)},buffalo(i,t,e){go.cow(i,t,e,"#33302f")},paddy(i,t,e){for(let n=0;n<4;n++){let s=.05+n*.35,r=n*4.6-9,o=gt(P("#7ccc54"),.9+e()*.2);i.box(t,r,r+4.4,s-2,s,-9,9,o),i.box(t,r-.25,r+.1,s-2,s+.2,-9,9,P("#5c7a3a"));for(let a=0;a<16;a++){let l=r+.5+e()*3.6,c=(e()-.5)*17;i.box(t,l-.1,l+.1,s,s+.45,c-.5,c+.5,gt(o,1.12))}}},fort(i,t,e){let n=P("#5f5a50"),s=26+e()*16,r=44,o=34,a=P("#8f8a58"),l=P("#6b6656"),c=(m,x,d)=>[[-m,d,-x*.5],[-m*.5,d,-x],[m*.5,d,-x],[m,d,-x*.5],[m,d,x*.5],[m*.5,d,x],[-m*.5,d,x],[-m,d,x*.5]].map(g=>Ee(t,...g)),h=c(r*2.3,o*2.6,-14),p=c(r*1.2,o*1.2,s*.62),f=c(r,o,s);for(let m=0;m<8;m++){let x=(m+1)%8;i.quad(h[x],h[m],p[m],p[x],gt(a,.9+e()*.14)),i.quad(p[x],p[m],f[m],f[x],gt(l,.86+e()*.2))}for(let m=1;m<7;m++)i.up(f[0],f[m],f[m+1],f[0],gt(a,1.06));for(let m=0;m<8;m++){let x=(m+1)%8,d=f[m],g=f[x],b=Math.max(2,Math.round(Math.hypot(g[0]-d[0],g[2]-d[2])/3));for(let O=0;O<b;O++){let R=(O+.5)/b,z=kt(d[0],g[0],R),L=kt(d[2],g[2],R),M={x:z,y:d[1],z:L,rx:(g[0]-d[0])/Math.hypot(g[0]-d[0],g[2]-d[2]),rz:(g[2]-d[2])/Math.hypot(g[0]-d[0],g[2]-d[2]),c:t.c},E=Math.hypot(g[0]-d[0],g[2]-d[2])/b/2;F_(i,M,E,3.4+O%2*.9,.7,gt(n,.9+e()*.2))}Rs(i,d[0],d[1]-3,d[2],9,3.4,2.9,gt(n,.95))}i.box(t,-.15,.15,s,s+13,-.15,.15,P("#4a4038"));let u=P("#ff7a1a");for(let m of[0,.05])i.quad(Ee(t,.1,s+12.8,m),Ee(t,.1,s+8.4,m),Ee(t,5.4,s+9,m),Ee(t,5.4,s+12.2,m),u,[0,1,0]);i.quad(Ee(t,5.4,s+12.2,0),Ee(t,5.4,s+9,0),Ee(t,.1,s+8.4,0),Ee(t,.1,s+12.8,0),u,[0,1,0]),i.box(t,8,14,s,s+4,-3,3,P("#8a8070")),i.gable(t,7.6,14.4,s+4,2,-3.4,3.4,P("#7a4a34"),P("#8a8070"))},sheep(i,t,e){for(let s=0;s<14;s++){let r=(e()-.5)*9,o=(e()-.5)*12,a=e()<.2?P("#4a4038"):gt(P("#ece4d4"),.88+e()*.14);i.box(t,r-.2,r+.2,.3,.8,o-.45,o+.4,a),i.box(t,r-.1,r+.1,.55,.95,o-.7,o-.45,gt(a,.8));for(let l of[-.13,.13])for(let c of[-.32,.28])i.box(t,r+l-.04,r+l+.04,-.1,.32,o+c-.04,o+c+.04,gt(a,.6))}let n=5.6;i.box(t,n-.22,n+.22,0,1.4,-.15,.15,P("#f2ede0")),i.box(t,n-.12,n+.12,1.42,1.66,-.12,.12,P("#8a5a3a")),i.box(t,n-.2,n+.2,1.62,1.84,-.2,.2,P("#c8322e")),i.box(t,n+.36,n+.41,0,1.9,-.02,.03,P("#6a5138"))},cane(i,t,e){let n=5+e()*3,s=8+e()*5,r=2.5+e()*.7;i.box(t,-n,n,-1.2,r*.55,-s,s,gt(P("#5f8f36"),.8));for(let o=-n;o<=n;o+=.95)for(let a=-s;a<=s;a+=1.25){let l=o+(e()-.5)*.5,c=a+(e()-.5)*.6,h=r+e()*.8,p=e()*3.14,f=Math.cos(p)*.55,u=Math.sin(p)*.55,m=gt(P("#7cb046"),.78+e()*.4),x=Ee(t,l,h,c),d=Ee(t,l+f,r*.5,c+u),g=Ee(t,l-f,r*.5,c-u);i.tri(d,x,g,m,[0,1,0]),i.tri(g,x,d,m,[0,1,0]),e()<.22&&i.box(t,l-.07,l+.07,h-.1,h+.7,c-.07,c+.07,P("#e2d8c2"))}},mill(i,t,e){let n=P("#c4c9cc");i.box(t,-10,10,-1,9,-26,10,n);for(let s=0;s<3;s++)i.gable(t,-10.5,10.5,9,3.4,-26+s*12,-14.4+s*12,P("#7a8894"),n);i.box(t,-6,6,-1,14,10,20,gt(n,.9)),Rs(i,...Ee(t,0,-1,26),44,2.1,1.3,P("#b0654a")),Rs(i,...Ee(t,0,36,26),3,1.62,1.5,P("#f0ece2"));for(let s=0;s<5;s++)ps(i,...Ee(t,2+s*4,46+s*3.2,26+s*2),2.2+s*1.1,1.6+s*.7,P("#e2e4e4"),e);for(let s=0;s<3;s++)i.box(t,13,16,.6,2.8,-20+s*8,-14.6+s*8,P("#7a9a48")),i.box(t,13.2,15.8,-.2,.6,-20+s*8,-14.6+s*8,P("#3a3f45"))},banana(i,t,e){for(let n=0;n<7;n++){let s=n%3*2.6-2.6+e(),r=(n/3|0)*2.8-2.8+e(),o=1.7+e()*.9,a=Ee(t,s,o,r);Rs(i,...Ee(t,s,-.2,r),o,.17,.13,P("#86935a"));for(let l=0;l<6;l++){let c=l*1.05+e(),h=Math.cos(c),p=Math.sin(c),f=gt(P("#62a84a"),.85+e()*.3),u=[a[0]+h*1.1,a[1]+.9,a[2]+p*1.1],m=[a[0]+h*2.1,a[1]+.1,a[2]+p*2.1],x=[u[0]-p*.35,u[1],u[2]+h*.35],d=[u[0]+p*.35,u[1],u[2]-h*.35];for(let g of[[a,x,d],[a,d,x],[x,m,d],[d,m,x]])i.tri(...g,f,[0,1,0])}}},bullock(i,t,e){for(let s of[-.75,.75]){let r=Ee(t,s,0,-2.6);go.cow(i,{...t,x:r[0],y:r[1],z:r[2]},e,"#ece6da")}let n=P("#8a6238");i.box(t,-.9,.9,.95,1.1,-.6,2.2,n),i.box(t,-.95,-.88,1.1,1.7,-.6,2.2,n),i.box(t,.88,.95,1.1,1.7,-.6,2.2,n),i.box(t,-.06,.06,.95,1.06,-3,-.5,n),i.box(t,-.85,.85,1.1,2.2,-.4,2.1,P("#9ab45a"));for(let s of[-1.05,1.05])for(let r=0;r<8;r++){let o=r*.785,a=Ee(t,s,.8+Math.sin(o)*.75,.8+Math.cos(o)*.75),l=Ee(t,s,.8+Math.sin(o+.785)*.75,.8+Math.cos(o+.785)*.75),c=Ee(t,s,.8,.8);i.tri(a,l,c,n),i.tri(l,a,c,n)}},vine(i,t,e){let s=8+e()*5;for(let r=0;r<4;r++){let o=r*2.7-4;for(let a=-s;a<=s;a+=3.2)i.box(t,o-.06,o+.06,-.4,1.9,a-.06,a+.06,P("#8a7458"));for(let a=-s;a<s;a+=1.5){let l=1.72+e()*.2,c=gt(P("#5d9440"),.82+e()*.36);i.box(t,o-.85,o+.85,l-.25-e()*.35,l+.16,a,a+1.56,c,gt(c,1.1)),e()<.6&&i.box(t,o+(e()-.5)*.9-.1,o+(e()-.5)*.2+.22,1.05,1.45,a+.5,a+.75,P("#5d3268"))}}},onionshed(i,t,e){let n=P("#7a5c3c");i.box(t,-1.1,1.1,.5,2.1,-6,6,P("#cf7f72"));for(let s=-6;s<=6;s+=.6)for(let r of[-1.16,1.16])i.box(t,r-.05,r+.05,s%1.8<.05?-.4:.45,2.4,s-.06,s+.06,n);i.gable(t,-1.9,1.9,2.4,.8,-6.5,6.5,P("#a2a9ae"),n)},onionrow(i,t,e){for(let n=-5;n<=5;n+=1)for(let s=-7;s<=7;s+=1.15){if(e()<.15)continue;let r=gt(P("#6f9c52"),.85+e()*.35),o=Ee(t,n,.48+e()*.15,s),a=Ee(t,n,-.1,s-.3),l=Ee(t,n,-.1,s+.3);i.tri(o,a,l,r,[0,1,0]),i.tri(o,l,a,r,[0,1,0])}},laterite(i,t,e){let n=P("#a8522e"),s=9+e()*8;for(let r=-s;r<s;r+=1.2)i.box(t,-.28,.28,-.8,1+e()*.16,r,r+1.14,gt(n,.84+e()*.3))},cotton(i,t,e){for(let n=-6;n<=6;n+=1.7)for(let s=-9;s<=9;s+=1.35){let r=gt(P("#6c8a40"),.8+e()*.4),o=n+(e()-.5)*.3,a=s+(e()-.5)*.3,l=.62,c=.95+e()*.3;for(let h=0;h<4;h++){let p=h*1.571+.5,f=p+1.571;i.tri(Ee(t,o+Math.cos(f)*l,.1,a+Math.sin(f)*l),Ee(t,o+Math.cos(p)*l,.1,a+Math.sin(p)*l),Ee(t,o,c,a),gt(r,.85+h*.08))}for(let h=0;h<3;h++){let p=e()*6.28,f=.4+e()*.45,u=.4*(1-f*.4),m=.13,x=o+Math.cos(p)*u,d=a+Math.sin(p)*u,g=[1,1,.97];i.tri(Ee(t,x-m,f,d+m),Ee(t,x+m,f,d+m),Ee(t,x,f+.26,d),g,[0,1,0]),i.tri(Ee(t,x+m,f,d-m),Ee(t,x-m,f,d-m),Ee(t,x,f+.26,d),g,[0,1,0]),i.tri(Ee(t,x+m,f,d+m),Ee(t,x+m,f,d-m),Ee(t,x,f+.26,d),g,[0,1,0]),i.tri(Ee(t,x-m,f,d-m),Ee(t,x-m,f,d+m),Ee(t,x,f+.26,d),g,[0,1,0])}}},factory(i,t,e){let n=P(Sn(["#8fa9bd","#c5c9c6","#b88a70","#9fb0a2"],e)),s=16+e()*16,r=10+e()*5;i.box(t,-r,r,-2,6.4,-s,s,n,gt(n,.85));let o=Math.round(s/4),a=2*s/o;for(let l=0;l<o;l++){let c=-s+l*a,h=Ee(t,-r,6.4,c),p=Ee(t,r,6.4,c),f=Ee(t,r,9.2,c),u=Ee(t,-r,9.2,c),m=Ee(t,-r,6.4,c+a),x=Ee(t,r,6.4,c+a),d=P("#9cc4d8"),g=gt(P("#d5dadd"),.95);i.quad(p,h,u,f,d),i.up(u,f,x,m,g),i.tri(h,m,u,n),i.tri(x,p,f,n)}for(let l of[-r-.04,r+.04])i.box(t,l-.03,l+.03,3.6,4.9,-s+1.5,s-1.5,P("#33506a")),i.box(t,l-.05,l+.05,0,3,-2.2,2.2,P("#4c535b"));e()<.5&&Rs(i,...Ee(t,r-2,6,s-4),11,.6,.5,P("#c9ced2"))},wtank(i,t,e){let n=P("#d9dddd");for(let s of[-2.6,2.6])for(let r of[-2.6,2.6])i.box(t,s-.25,s+.25,-2,16,r-.25,r+.25,gt(n,.85));for(let s of[5,10.5])for(let r of[-2.6,2.6])i.box(t,-2.6,2.6,s,s+.3,r-.12,r+.12,gt(n,.85)),i.box(t,r-.12,r+.12,s,s+.3,-2.6,2.6,gt(n,.85));Rs(i,...Ee(t,0,16,0),5.5,4.2,4.4,n),la(i,t,0,0,4.6,21.5,23.2,10,gt(n,.92)),Rs(i,...Ee(t,0,18,0),1.3,4.36,4.4,P("#2a6fb0"))},cow(i,t,e,n){n=P(n||Sn(["#efe9dc","#c9a27a","#6a4a34","#e6dccb"],e));let s=gt(n,.8);i.box(t,-.32,.32,.75,1.4,-.95,.85,n);for(let o of[-.22,.22])for(let a of[-.8,.7])i.box(t,o-.08,o+.08,-.1,.78,a-.08,a+.08,s);let r=e()<.5;i.box(t,-.17,.17,r?.35:1.15,r?.75:1.6,-1.5,-.95,n);for(let o of[-.2,.2])i.box(t,o-.04,o+.04,r?.7:1.58,r?.95:1.85,-1.12,-1.02,s)},camel(i,t,e){let n=P("#b58a55"),s=gt(n,.8);i.box(t,-.4,.4,1.5,2.3,-1.2,1.1,n),la(i,t,0,0,.75,2.2,3.1,6,n);for(let r of[-.28,.28])for(let o of[-1,.9])i.box(t,r-.09,r+.09,-.1,1.6,o-.09,o+.09,s);i.box(t,-.16,.16,1.9,3.1,-1.75,-1.35,n),i.box(t,-.17,.17,2.9,3.25,-2.3,-1.4,n)},rock(i,t,e,n){let s=.7+e()*2.2;ps(i,t.x,t.y+s*.2,t.z,s*(1+e()*.5),s*.75,gt(P(n||"#857d6e"),.85+e()*.3),e)},turbine(i,t,e){let n=P("#eef1f3"),s=62;for(let r=0;r<8;r++){let o=r/8*6.2832,a=(r+1)/8*6.2832,l=(c,h,p)=>Ee(t,Math.cos(c)*h,p,Math.sin(c)*h);i.quad(l(o,2,-2),l(o,1.1,s),l(a,1.1,s),l(a,2,-2),n)}i.box(t,-1.3,1.3,s-.4,s+2.2,-3.4,3,n),t.c.T.push([t,e()*2])},rotor(i){let t=P("#eef1f3");for(let e=0;e<3;e++){let n=e*2.0944,s=Math.cos(n),r=Math.sin(n),o=(a,l,c)=>[s*a-r*l,r*a+s*l,c];for(let a of[-3.9,-3.6]){let l=[o(0,-1,a),o(9,-1.6,a),o(29,-.2,a),o(29,.2,a),o(0,1,a)];for(let c=1;c<4;c++)a<-3.7?i.tri(l[0],l[c+1],l[c],t):i.tri(l[0],l[c],l[c+1],t)}}},temple(i,t,e){let n=P(Sn(["#f0e6d2","#e8b87a","#efe0c8"],e));i.box(t,-4,4,-1,.8,-5,5,gt(n,.85)),i.box(t,-2.6,2.6,.8,4,-3.4,3.4,n);for(let s=0;s<6;s++){let r=2.5*(1-s*s*.024);i.box(t,-r,r,4+s*1.3,5.3+s*1.3,-r+.8,r+.8,gt(n,s%2?.9:1))}i.box(t,-.35,.35,11.8,12.9,.45,1.15,P("#d8a52e")),i.box(t,-.05,.05,12.9,16,.75,.85,P("#8a6a3a")),i.box(t,.05,1.6,14.9,15.9,.78,.82,P("#e8731f"))},gopuram(i,t,e){let n=["#d9a55a","#4f9aa0","#c8604a","#e2c06a","#6a9a5a"];i.box(t,-7,7,-1,4.5,-4.6,4.6,P("#cbb594"));for(let s=0;s<7;s++){let r=6.2-s*.62,o=3.9-s*.36,a=4.5+s*2.3;i.box(t,-r,r,a,a+1.9,-o,o,P(n[s%5])),i.box(t,-r-.25,r+.25,a+1.9,a+2.3,-o-.25,o+.25,P("#efe2c6"))}i.box(t,-2.3,2.3,20.6,22.4,-1.2,1.2,P("#c8604a"));for(let s of[-1.6,-.5,.5,1.6])i.box(t,s-.14,s+.14,22.4,23.6,-.14,.14,P("#e0b23a"))},dome(i,t,e){let n=P("#f6f4ee"),s=(r,o,a)=>Ee(t,r,o,a);i.box(t,-7,7,-1,6,-7,7,n),i.box(t,-7.4,7.4,6,6.6,-7.4,7.4,gt(n,.93));for(let[r,o,a]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){let l=s(r,6.6+a*.5,o),c=P(a>2?"#e5b73b":"#f6f4ee");ps(i,l[0],l[1]+a*.35,l[2],a,a*.95,c,()=>.53),la(i,t,r,o,a*.2,6.6+a*1.5,6.6+a*2.4,5,P("#d8a52e"))}i.box(t,11.9,12.1,-1,19,-.1,.1,P("#e8731f")),i.box(t,12.1,14,17,18.6,-.04,.04,P("#e8731f"))},church(i,t,e){let n=P("#f7f3ea");i.box(t,-4,4,-1,6,-8,8,n),i.gable(t,-4.5,4.5,6,3.2,-8.4,8.4,P("#b4502e"),n),i.box(t,-2,2,-1,12,-10.5,-7.5,n),la(i,t,0,-9,2.7,12,17,4,P("#b4502e")),i.box(t,-.1,.1,16.8,19,-9.1,-8.9,n),i.box(t,-.65,.65,17.9,18.1,-9.1,-8.9,n)},taj(i,t){let e=P("#f6f1e7"),n=gt(e,.9);i.box(t,-48,48,-2,6,-48,48,n),i.box(t,-28,28,6,30,-28,28,e);let s=28.1;for(let[o,a,l]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){let c=l>10&&o?17:6;i.box(t,o-a/2,o+a/2,c,l+6,-s,s,P("#a9a08f")),i.box(t,-s,s,c,l+6,o-a/2,o+a/2,P("#a9a08f"))}let r=(o,a,l,c,h)=>{let p=l*.92,f=c;for(let u=1;u<=8;u++){let m=u/8,x=l*(u<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((m-.25)/.75,2)))*1.04),d=c+l*2*m;for(let g=0;g<h;g++){let b=g/h*6.2832,O=(g+1)/h*6.2832,R=(L,M,E)=>Ee(t,o+Math.cos(L)*M,E,a+Math.sin(L)*M),z=L=>[Math.cos(L)*.8,.5,Math.sin(L)*.8];i.squad(R(b,p,f),R(b,x,d),R(O,x,d),R(O,p,f),z(b),z(b),z(O),z(O),e)}p=x,f=d}la(i,t,o,a,l*.06,c+l*1.95,c+l*2.6,5,P("#c79a3a"))};i.box(t,-12,12,30,33,-12,12,e),r(0,0,13,33,20);for(let o of[-18,18])for(let a of[-18,18])r(o,a,5,30,10);for(let o of[-45,45])for(let a of[-45,45]){for(let l=0;l<8;l++){let c=l/8*6.2832,h=(l+1)/8*6.2832,p=(f,u,m)=>Ee(t,o+Math.cos(f)*u,m,a+Math.sin(f)*u);i.quad(p(c,2.6,6),p(c,1.9,44),p(h,1.9,44),p(h,2.6,6),e)}r(o,a,2.4,44,8)}}};function f0(i,t,e){let n=e(),s=P(Sn(["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520"],e)),r=P("#15181c"),o=P("#27313d");if(n<.34){let a=P("#e9c21d"),l=P("#2c7a3a");i.box(t,-1.25,1.2,.35,1,-.62,.62,l),i.box(t,-1.2,.75,1,1.72,-.6,.6,a),i.box(t,.72,1.05,1.02,1.6,-.5,.5,o),i.box(t,-1,.5,1.12,1.6,-.62,.62,o);for(let[c,h]of[[-.8,.5],[-.8,-.5],[1,0]])i.box(t,c-.24,c+.24,0,.48,h-.07,h+.07,r)}else if(n<.8){i.box(t,-2,2,.35,.95,-.82,.82,s),i.box(t,-1.35,.95,.95,1.48,-.72,.72,o,s);for(let a of[-1.3,1.3])for(let l of[-.75,.75])i.box(t,a-.32,a+.32,0,.64,l-.1,l+.1,r)}else{i.box(t,-3.4,1.6,.8,2.7,-1.1,1.1,s),i.box(t,1.7,3.2,.6,2.4,-1.05,1.05,P("#d97a1e")),i.box(t,3.2,3.23,1.5,2.2,-.95,.95,o);for(let a of[-2.5,2.4])for(let l of[-.95,.95])i.box(t,a-.48,a+.48,0,.95,l-.14,l+.14,r)}}var jn=["#d8574a","#3f7fb8","#e0a63a","#5a9a5a","#f0ece2","#8a5aa0","#2f3e52","#d47aa0","#4aa7a0"],Di=["#8a5a3a","#a06c48","#6f4730"];function xr(i,t,e){let n=.92+e()*.14;i.box(t,-.17,.17,0,.82*n,-.11,.11,P(Sn(["#2b3240","#3d3a36","#4a5568","#6a3a4a"],e))),i.box(t,-.23,.23,.8*n,1.42*n,-.14,.14,P(Sn(jn,e))),i.box(t,-.11,.11,1.44*n,1.7*n,-.11,.11,P(Sn(Di,e)),P("#1c1a1a")),e()<.4&&i.box(t,.3,.62,0,.6,-.16,.16,P(Sn(["#2f4a6a","#7a3434","#333333"],e)))}function Is(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new $o(n);return s.colorSpace=wi,s}var B_=()=>{let i=Is(256,256,t=>{let e=kh(7);t.fillStyle="#8c857c",t.fillRect(0,0,256,256);for(let n=0;n<5200;n++){let s=90+e()*95|0;t.fillStyle=`rgb(${s+8},${s+3},${s-4})`,t.fillRect(e()*256,e()*256,2+e()*3,2+e()*3)}for(let n=0;n<4;n++){let s=n*64+18;t.fillStyle="rgba(30,26,22,.35)",t.fillRect(38,s-2,180,32),t.fillStyle="#bdb8ae",t.fillRect(40,s,176,26),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(40,s,176,4),t.fillStyle="#4c463f";for(let r of[74,170])t.fillRect(r-2,s+6,14,13)}});return i.wrapS=i.wrapT=Go,i},u0=(i,t)=>Is(768,128,e=>{e.fillStyle="#d8d0be",e.fillRect(0,0,768,128),e.strokeStyle="#4a4438",e.lineWidth=6,e.strokeRect(8,8,752,112),e.fillStyle="#2b2720",e.textAlign="center",e.textBaseline="middle",Yr(e,i.toUpperCase(),384,50,710,58),Yr(e,t,384,98,600,32)}),k_=(i,t)=>Is(512,160,e=>{e.fillStyle="#f7c81e",e.fillRect(0,0,512,160),e.strokeStyle="#15130c",e.lineWidth=7,e.strokeRect(9,9,494,142),e.fillStyle="#15130c",e.textAlign="center",e.textBaseline="middle";let n=(s,r,o)=>{do e.font=`700 ${o}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`,o-=2;while(e.measureText(s).width>464&&o>16);e.fillText(s,256,r)};t&&t!==i?(n(t,52,52),n(i.toUpperCase(),112,44)):n(i.toUpperCase(),82,56)}),z_=()=>{let i=Is(64,64,t=>{let e=t.createLinearGradient(0,0,0,64);for(let[n,s]of[[0,"#4d86c9"],[.38,"#a9cbe8"],[.49,"#f4f8fb"],[.52,"#b9b49a"],[.62,"#77745c"],[1,"#3d3c34"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,64,64)});return i.mapping=ia,i},Vh='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif',Yr=(i,t,e,n,s,r)=>{do i.font=`700 ${r}px ${Vh}`,r-=2;while(i.measureText(t).width>s&&r>12);i.fillText(t,e,n)},G_=(i,t)=>Is(448,128,e=>{e.fillStyle="#0a0c0f",e.fillRect(0,0,448,128),e.fillStyle="#ffab2e",e.textAlign="center",e.textBaseline="middle",t&&t!==i?(Yr(e,t,224,40,420,52),Yr(e,i.toUpperCase(),224,94,420,46)):Yr(e,i.toUpperCase(),224,66,420,60)}),V_=(i,t)=>Is(1024,64,e=>{e.fillStyle=i,e.textAlign="center",e.textBaseline="middle",e.font=`700 46px ${Vh}`,e.fillText(t||"\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924   VANDE BHARAT",512,34,1e3)}),H_=()=>Is(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),po={kaccha:{n:1,m:0,w:3,l:.4,c:"#a9825a",sh:"#a07a50"},single:{n:1,m:0,w:3,l:.6,c:"#4b4a4a",sh:"#a88b62",ln:1},semi:{n:1,m:0,w:3,l:.8,c:"#55504a",sh:"#a88b62"},pukka:{n:1,m:0,w:3.2,l:1.2,c:"#46464b",sh:"#b39a72",pole:1,ln:1},state:{n:1,m:0,w:3.5,l:1.5,c:"#404046",sh:"#a08c68",pole:1,ln:2},nh2:{n:1,m:0,w:3.6,l:1.9,c:"#3d3d43",sh:"#4a4a50",pole:1,ln:2},ghat:{n:1,m:0,w:3.6,l:.9,c:"#3d3d43",sh:"#6a6a6c",ln:3},city:{n:2,m:1,w:3.3,l:.35,c:"#3c3c42",sh:"#3c3c42",lamp:34,ln:2},nh4:{n:2,m:4.4,w:3.6,l:2.1,c:"#3b3b41",sh:"#47474d",ln:2},nh6:{n:3,m:4.4,w:3.6,l:2.3,c:"#38383e",sh:"#45454b",lamp:60,ln:2},nh8:{n:4,m:2.4,w:3.6,l:2.4,c:"#38383e",sh:"#45454b",lamp:50,rail:1,ln:2},acx:{n:3,m:5,w:3.6,l:2.9,c:"#9c9b93",sh:"#89887f",rail:1,ln:2}},W_=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-56,-42,-31,-23,-17,-12,-8,-4.4,7,11,15,20,26,32,40,52,68,90,118,150,195,250,322,392,475,580,710,900],Xi=(i,t,e,n,s,r,o)=>{let a=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=n[0]-t[0],p=n[1]-t[1],f=n[2]-t[2],u=s[0]-t[0],m=s[1]-t[1],x=s[2]-t[2],d=Math.hypot(a,l,c)<1e-6?[p*x-f*m,f*u-h*x,h*m-p*u]:[l*f-c*p,c*h-a*f,a*p-l*h];d[0]*(t[0]+n[0]-2*o[0])+d[1]*(t[1]+n[1]-2*o[1])+d[2]*(t[2]+n[2]-2*o[2])<0?i.quad(s,n,e,t,r):i.quad(t,e,n,s,r)},Uu=class{constructor(){this.p=[],this.n=[],this.u=[]}add(t,e,n,s,[r,o,a,l]){let c=e[0]-t[0],h=e[1]-t[1],p=e[2]-t[2],f=s[0]-t[0],u=s[1]-t[1],m=s[2]-t[2],x=h*m-p*u,d=p*f-c*m,g=c*u-h*f,b=Math.hypot(x,d,g)||1,O=[t,e,n,s],R=[[r,o],[a,o],[a,l],[r,l]];for(let z of[0,1,2,0,2,3])this.p.push(...O[z]),this.n.push(x/b,d/b,g/b),this.u.push(...R[z])}get empty(){return!this.p.length}geo(){let t=new Xn;return t.setAttribute("position",new cn(this.p,3)),t.setAttribute("normal",new cn(this.n,3)),t.setAttribute("uv",new cn(this.u,2)),t}};function X_(i,t=.27){let e=new De,n=P("#17181b"),s=P("#b8bec6"),r=P("#50565e");Dn(e,-t/2,t/2,0,0,.5,i,n,P("#1d1f23"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Dn(e,...a(t/2,t/2+.012),0,0,.31,i,s,s),Dn(e,...a(t/2+.012,t/2+.02),0,0,.2,i,r,r),Dn(e,...a(t/2+.02,t/2+.06),0,0,.1,8,s,s);for(let l=0;l<8;l++){let c=l/8*6.2832;e.box(rt,...a(t/2+.02,t/2+.04),Math.sin(c)*.15-.02,Math.sin(c)*.15+.02,Math.cos(c)*.15-.02,Math.cos(c)*.15+.02,s)}}return e}var ha={ord:{L:11.2,W:1.25,H:3.1,y0:.46,r:.5,ax:[2.75,8.35],dual:[0,1],nose:[.5,.22,.35],wy:[1.5,2.4],w:[2.05,10.7],n:8,bars:1,dr:[[.72,1.72]],ey:2.25,carrier:1,fl:1},ac:{L:12,W:1.3,H:3.55,y0:.4,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.75,2.85],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.45,fl:1.1},ace:{L:12,W:1.3,H:3.4,y0:.38,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.65,2.75],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1,pod:"#e3e7ea"},slp:{L:12.4,W:1.3,H:3.75,y0:.4,r:.5,ax:[2.9,8.7,10],dual:[0,1,0],nose:[.95,.42,.4],wy:[1.5,2.15],wy2:[2.55,3.2],w:[2.2,12],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1.1},gt:{L:14.4,W:1.3,H:3.95,y0:.38,r:.52,ax:[3,10.3,11.65],dual:[0,1,0],nose:[1.5,.62,.42],wy:[1.55,2.25],wy2:[2.65,3.35],w:[2.6,13.9],n:9,strip:1,dr:[[1.5,2.4]],ey:2.4,fl:1.1},city:{L:11.8,W:1.28,H:3.1,y0:.3,r:.48,ax:[3,8.9],dual:[0,1],nose:[.42,.2,.3],wy:[1.2,2.35],w:[2,11.3],n:8,strip:1,dr:[[.6,1.75],[5.1,6.35]],ey:2,fl:.55,tanks:1},ecity:{L:12,W:1.28,H:3.05,y0:.28,r:.48,ax:[3.05,9],dual:[0,1],nose:[.45,.22,.3],wy:[1.15,2.35],w:[2,11.5],n:8,strip:1,dr:[[.6,1.8],[5.2,6.5]],ey:2,fl:.5,pod:"#e9edef"},tt:{L:6.6,W:.98,H:2.7,y0:.34,r:.37,ax:[1.15,4.85],dual:[0,1],nose:[1.35,.86,.22],wy:[1.35,2.05],w:[2.7,6.3],n:4,strip:1,dr:[[1.75,2.6]],ey:1.75,fl:.6,rack:1,van:1},tmp:{L:5.3,W:.86,H:2.15,y0:.3,r:.33,ax:[.95,4.1],dual:[0,0],nose:[.75,.72,.2],wy:[1.15,1.75],w:[1.55,5],n:3,dr:[[1.75,2.6]],ey:1.55,fl:.5,van:1,st:1},tvan:{L:6,W:.94,H:2.5,y0:.34,r:.36,ax:[1.1,4.5],dual:[0,1],nose:[1.15,.84,.22],wy:[1.3,1.95],w:[2.1,5.7],n:3,dr:[[1.95,2.8]],ey:1.7,fl:.6,rack:1,bull:1,van:1,st:1},evan:{L:6,W:.95,H:2.4,y0:.26,r:.35,ax:[1.15,4.6],dual:[0,0],nose:[1.15,.84,.22],wy:[1.2,1.9],w:[2.1,5.7],n:3,strip:1,dr:[[1.95,2.85]],ey:1.65,fl:.5,batt:1,van:1,st:1},mb:{L:7.4,W:1.05,H:2.85,y0:.4,r:.4,ax:[1.35,5.5],dual:[0,1],nose:[.8,.5,.28],wy:[1.35,2.2],w:[1.7,7.1],n:5,bars:1,dr:[[1.95,2.85]],ey:1.95,fl:.8,st:1},midi:{L:8.9,W:1.15,H:3,y0:.4,r:.44,ax:[1.6,6.5],dual:[0,1],nose:[.75,.42,.32],wy:[1.4,2.35],w:[1.9,8.6],n:6,strip:1,dr:[[2.4,3.3]],ey:2.05,fl:.8,st:1},tbus:{L:11,W:1.25,H:3.4,y0:.42,r:.48,ax:[2.5,8,9.2],dual:[0,1,0],nose:[.75,.34,.38],wy:[1.6,2.55],w:[2.9,10.7],n:7,bars:1,dr:[[.8,1.7]],ey:2.3,fl:1,rack:1,bull:1,st:1},truck:{L:9.2,W:1.22,H:2.95,y0:.62,r:.52,ax:[1.35,6.5,7.85],dual:[0,1,1],cab:2.1,nose:[.35,.12,.25],wy:[1.75,2.5],ey:2.35,fl:1.2,truck:1},cont:{L:16.2,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:12.2,tx:[8.4,9.75,11.1],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1},tanker:{L:14.8,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:10.8,tx:[8.2,9.5],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1}},q_="\u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930 \u0930\u093E\u091C\u094D\u092F \u092E\u093E\u0930\u094D\u0917 \u092A\u0930\u093F\u0935\u0939\u0928 \u092E\u0939\u093E\u092E\u0902\u0921\u0933",Uh=i=>{let t=P(i).map(e=>Math.pow(e,.45454545454545453));return t[0]*.3+t[1]*.59+t[2]*.11},Y_=(i,t)=>"#"+new Ye(i).multiplyScalar(t).getHexString();function Z_(i,t,e,n,s,r){let o=e.cl,a=t.L,l=t.H,c=t.y0,h=e.kind,p=l-c,f=g=>l-g*p,u=(g,b,O,R,z)=>{i.fillStyle=z;let L=n(g),M=n(b);i.fillRect(Math.min(L,M),s(R),Math.abs(M-L),s(O)-s(R))},m=(g,b,O,R,z,L,M,E)=>{let et=W=>n(a*(1-W)),$=W=>s(f(W));i.fillStyle=E,i.beginPath(),i.moveTo(et(0),$(g)),i.bezierCurveTo(et(O[0]),$(O[1]),et(R[0]),$(R[1]),et(z[0]),$(z[1])),i.bezierCurveTo(et(L[0]),$(L[1]),et(M[0]),$(M[1]),et(0),$(b)),i.closePath(),i.fill()},x=t.wy[0],d=Uh(o[0])>.5?"#1b2540":"#ffffff";if(h==="ord")u(0,a,c,l,o[1]),u(0,a,c,x-.06,o[0]),u(0,a,c+.52,c+.6,o[2]||"#f2c22e"),u(0,a,c,c+.07,"#22262c"),u(0,a,2.46,2.5,o[0]),r(q_,a*.55,2.66,.24,a*.72,o[0]),r((e.lb?e.lb+"   ":"")+e.o+" \u2013 "+e.d,a*.6,1.24,.26,a*.5,"#fff6e0");else if(h==="ac"||h==="ace")u(0,a,c,l,o[0]),m(.5,1.04,[.13,.5],[.2,.52],[.6,1.04],[.4,1.04],[.2,1.04],o[1]),m(.6,.74,[.2,.56],[.4,.84],[.82,.95],[.5,.8],[.3,.86],o[2]),u(0,a*.88,c,c+.09,"#edbe2e"),r(e.lb,a*.42,1.2,.46,a*.34,o[1]),h==="ace"&&r("ELECTRIC",a*.82,.95,.22,2,"#ffffff");else if(h==="slp"||h==="gt")u(0,a,c,l,o[0]),m(.02,.36,[.04,.42],[.1,.6],[.5,1],[.36,.8],[.06,.72],o[1]),o[2]&&(u(a*.1,a*.68,c+.22,c+.28,o[2]),m(.8,.9,[.1,.9],[.2,.95],[.4,1.04],[.2,1.04],[.1,1.04],o[2])),r(e.lb,a*.42,1.12,.42,a*.34,d);else if(h==="ecity")u(0,a,c,l,o[0]),u(0,a,l-.16,l,o[1]),m(.62,1.04,[.1,.6],[.22,.62],[.42,1.04],[.3,1.04],[.1,1.04],o[1]),m(.56,.66,[.12,.5],[.25,.58],[.5,1.04],[.36,.8],[.14,.66],o[2]),u(0,a*.4,c,c+.22,o[2]),r(e.lb,a*.34,.86,.32,2,"#15304e"),r("ELECTRIC",a*.64,.86,.22,1.3,o[2]);else if(h==="city"){let g=Uh(o[0])>.75;u(0,a,c,l,o[0]),g?m(.64,1.04,[.3,.64],[.6,.78],[1,.74],[.9,1.04],[.2,1.04],o[1]):(u(0,a,c,c+.5,Y_(o[0],.72)),u(0,a,c+.62,c+.72,o[1])),u(0,a,c+.46,c+.5,o[2]||"#f2c230"),r(e.lb,a*.36,.55,.28,2,g?o[1]:"#fff3d8"),r("CNG",a*.64,.55,.24,1,"#f2c230")}else if(h==="tt")u(0,a,c,l,o[0]),m(.52,.98,[.2,.5],[.45,.6],[.9,.86],[.6,.9],[.3,1],o[1]),r(e.lb,a*.52,1,.24,2,d);else{u(0,a,c,l,o[0]);let g=c+(x-c)*.62,b=o[2]||o[1];u(0,a,c,g,b),u(0,a,g,g+.1,o[1]),u(0,a,l-.12,l,o[1]),h==="evan"&&m(.6,1.04,[.2,.55],[.4,.7],[.7,1.04],[.5,1.04],[.2,1.04],"#3fae6a"),r(e.lb,a*.56,c+(g-c)*.55,Math.min(.32,(g-c)*.55),t.ax[1]-t.ax[0]-1.2,Uh(b)>.6?"#1b2540":"#ffffff")}u(0,a,c,c+.06,"#1c2026");for(let g of t.ax)i.fillStyle="#0c0e11",i.beginPath(),i.arc(n(g),s(t.r),Math.abs(s(0)-s(t.r+.12)),0,7),i.fill()}var J_=(i,t,e)=>{let n=e?2048:1024,s=n/4,r=Is(n,n*.625,o=>{o.textAlign="center",o.textBaseline="middle",i.truck||[1,-1].forEach((h,p)=>{o.save(),o.beginPath(),o.rect(0,p*s,n,s),o.clip();let f=n/i.L,u=s/(i.H-i.y0),m=g=>h>0?n-g*f:g*f,x=g=>p*s+(i.H-g)*u;Z_(o,i,t,m,x,(g,b,O,R,z,L)=>{if(!g)return;o.save(),o.translate(m(b),x(O)),o.scale(f/u,1),o.fillStyle=L;let M=R*u*1.1;do o.font=`800 ${M}px ${Vh}`,M-=2;while(o.measureText(g).width*(f/u)>z*f&&M>8);o.fillText(g,0,0),o.restore()}),o.restore()});let a=s*2,l=n*.125,c=n/4;(t.signs||[]).forEach(([h,p,f,u=2],m)=>{f&&(o.fillStyle=f,o.fillRect(m*c,a,c,l)),o.save(),o.translate((m+.5)*c,a+l/2),o.scale(2/u,1),o.fillStyle=p;let x=l*.68;do o.font=`800 ${x}px ${Vh}`,x-=2;while(o.measureText(h).width>c*.92*u/2&&x>8);o.fillText(h,0,0),o.restore()})});return r.anisotropy=4,r},_r=i=>[i/4+.002,.002,(i+1)/4-.002,.198];function _0(i,t,e,n,s,r,o){let{W:a,H:l,y0:c,wy:h}=i,[p,f,u]=i.nose,m=l-.3,x=i.van?h[0]-.12:i.truck?h[0]:h[0]-.25,d=Math.min(m-.02,i.truck?h[1]+.05:Math.max(h[1],i.wy2?i.wy2[0]:0)+.12),g=[[a,c],[a,Math.min(c+.35,x-.1)],[a,x],[a,d],[a,m],[a-.04,m+.14],[a-.15,l-.06],[a-.42,l],[0,l+.03]],b=g.length,O=[0,(c+l)/2,0],R=-e/2,z=(W,G)=>{let X=W<0?p:.22,y=W<0?u:.14,C=G*Math.PI/2,J=y*(1-Math.cos(C)),D=X*Math.sin(C),B=W<0?f:.06;return g.map(([w,U])=>{let k=bn(x-.05,l,U);return[w*(a-J)/a,U>m?U-J*.55:U<c+.1?U+J*.15:U,W*(e/2-X+D*(1-B*k))]})},L=W=>[-W[0],W[1],W[2]],M=[0,.4,.7,.88,1],E=(W,G)=>(G<0?n:r)(W);for(let W of[-1,1]){let G=z(W,0);for(let X=1;X<M.length;X++){let y=z(W,M[X]);for(let C=0;C<b-1;C++){let J=(g[C][1]+g[C+1][1])/2,D=C===2&&X>(W<0?1:3)&&!(W>0&&i.truck),B=D?t.gk:C>=5?s:E(J,W),w=D?t.gls:t.body;Xi(w,G[C],y[C],y[C+1],G[C+1],B,O),Xi(w,L(G[C]),L(y[C]),L(y[C+1]),L(G[C+1]),B,O)}G=y}for(let X=0;X<b-1;X++){let y=(g[X][1]+g[X+1][1])/2,C=X===2&&!(W>0&&i.truck);Xi(C?t.gls:t.body,G[X],G[X+1],L(G[X+1]),L(G[X]),C?t.gk:X>=5?s:E(y,W),[0,G[X][1],0])}}t.front=W=>R+p*f*bn(x-.05,l,W);let et=z(-1,0),$=z(1,0);for(let W=o?4:0;W<b-1;W++){let G=W>=5?s:n((g[W][1]+g[W+1][1])/2);Xi(t.body,et[W],$[W],$[W+1],et[W+1],G,O),Xi(t.body,L(et[W]),L($[W]),L($[W+1]),L(et[W+1]),G,O)}if(Xi(t.body,et[0],$[0],L($[0]),L(et[0]),P("#15181c"),O),o){let W=R+p,G=e/2-.22,X=C=>1-.4*(l-C)/(l-c),y=C=>(C-R)/e;t.tx.add([a,c,G],[a,c,W],[a,m,W],[a,m,G],[1-y(G),.6,1-y(W),X(m)]),t.tx.add([-a,c,W],[-a,c,G],[-a,m,G],[-a,m,W],[y(W),.2,y(G),X(m)-.4])}}var Fh=()=>({body:new De,det:new De,gls:new De,glow:new De,lamp:new De,tail:new De,amb:new De,tx:new Uu,gk:P("#1d2833")}),Sc=(i,t,e,n,s,r,o,a)=>{let l=[t*e,r,n],c=[t*e,r,s],h=[t*e,o,s],p=[t*e,o,n];t>0?i.quad(c,l,p,h,a):i.quad(l,c,h,p,a)};function y0(i,t,e,n){let{W:s,H:r,y0:o}=t,a=i.det,l=P("#1a1d22"),c=P("#b9c0c8"),h=-e/2,p=i.front,f=t.truck?o+.42:o+.36,u=t.van;a.box(rt,-s+.1,s-.1,o-.12,o+.2,h-.09,h+.25,n||P("#2a2e34"));for(let x of[1,-1]){let d=(b,O)=>x>0?[b,O]:[-O,-b];a.box(rt,...d(s-.56,s-.2),f-.02,f+.2,p(f)-.03,p(f)+.2,c),i.lamp.box(rt,...d(s-.53,s-.35),f+.02,f+.17,p(f)-.045,p(f)-.02,[1,1,1]),i.amb.box(rt,...d(s-.32,s-.23),f+.02,f+.17,p(f)-.045,p(f)-.02,[1,1,1]);let g=t.truck?t.wy[1]+.1:u?t.wy[0]+.1:r-.45;a.box(rt,...d(s-.08,s+.28),g,g+.04,h+.12,h+.17,l),a.box(rt,...d(s+.14,s+.32),g-(u?.02:.42),g+(u?.2:.03),h+.1,h+.2,l)}a.box(rt,-.42,.42,f+.02,f+.17,p(f)-.02,p(f)+.1,l);for(let x=0;x<3;x++)a.box(rt,-.4,.4,f+.04+x*.045,f+.055+x*.045,p(f)-.03,p(f),c);a.box(rt,-.26,.26,o-.02,o+.1,h-.105,h-.08,P("#f2c230"));let m=u?t.wy[0]-.12:t.truck?t.wy[0]:t.wy[0]-.25;for(let x of[-.5,.3]){let d=p(m)-.02,g=p(m+.55)-.02;a.quad([x,m+.02,d],[x-.03,m+.02,d],[x+.3,m+.55,g],[x+.33,m+.55,g],l)}}function Oh(i,t,e,n,s=t.W){for(let r of[1,-1]){let o=(a,l)=>r>0?[a,l]:[-l,-a];i.det.box(rt,...o(s-.32,s-.06),n,n+.46,e-.04,e+.03,P("#2a1416")),i.tail.box(rt,...o(s-.3,s-.08),n+.2,n+.43,e+.03,e+.045,[1,1,1]),i.amb.box(rt,...o(s-.3,s-.08),n+.03,n+.17,e+.03,e+.045,[1,1,1])}i.det.box(rt,-s+.05,s-.05,t.y0-.12,t.y0+.14,e-.2,e+.06,P("#2a2e34"))}function $_(i,t){let e=Fh(),{L:n,W:s,H:r,y0:o,wy:a}=i,l=t.kind,c=t.cl,h=-n/2,p=P("#12161b"),f=P("#263544"),u=P(c[0]),m=kh(91+n*10|0),x=e.det,d=a[0],g=P(c[1]||c[0]),b=P(c[2]||c[1]||c[0]),O=l==="ord"?G=>G<d-.3?u:g:i.st?G=>G<d-.35?b:u:()=>u,R=l==="ord"||l==="ecity"?g:gt(u,Uh(c[0])>.6?.97:1.12);_0(i,e,n,O,R,O,!0),y0(e,i,n);let z=[a].concat(i.wy2?[i.wy2]:[]),L=(i.w[1]-i.w[0])/i.n,M=!!i.wy2,E=t.ac||M;for(let G of[1,-1])for(let[X,y]of z){let C=(U,k,nt,wt,it,Ct,Et)=>Sc(U,G,k,h+nt,h+wt,it,Ct,Et),J=(U,k)=>G<0&&i.dr.find(nt=>k>nt[0]-.02&&U<nt[1]+.02),D=(U,k)=>{if(i.strip||C(x,s+.006,U-.04,k+.04,X-.05,y+.05,p),C(e.gls,s+.012,U,k,X,y,gt(f,.85+m()*.4)),C(e.glow,s+.024,U,k,X,y,gt([1,.82,.52],.45+m()*.45)),!M&&m()<.8){let nt=kt(U,k,.35+m()*.3),wt=gt(P(Sn(Di,m)),.62),it=gt(P(Sn(jn,m)),.5),Ct=X+(y-X)*.42;C(x,s+.016,nt-.2,nt+.2,X,Ct-.02,it),C(x,s+.016,nt-.1,nt+.1,Ct,Ct+.25,wt),C(x,s+.018,nt-.11,nt+.11,Ct+.17,Ct+.27,gt(p,1.3))}if(E){let nt=gt(P(M?"#8a5a3a":l==="ac"?"#3d5f94":"#4a6a5a"),.7);C(x,s+.02,U,U+(k-U)*.16,X,y,nt),C(x,s+.02,k-(k-U)*.16,k,X,y,nt)}if(i.bars){C(x,s+.02,(U+k)/2-.02,(U+k)/2+.02,X,y,P("#b9c0c8"));for(let nt of[.22,.4])C(x,s+.02,U,k,X+(y-X)*nt,X+(y-X)*nt+.025,P("#b9c0c8"))}};if(i.strip)for(let[U,k]of G>0?[[i.nose[0],i.w[1]]]:[[i.nose[0],i.dr[0][0]]].concat(i.dr.map((nt,wt)=>[nt[1],i.dr[wt+1]?i.dr[wt+1][0]:i.w[1]])))k-U>.05&&C(x,s+.006,U,k,X-.07,y+.07,p);for(let U=0;U<i.n;U++){let k=i.w[0]+U*L+.05,nt=i.w[0]+(U+1)*L-.05,wt=J(k,nt);wt?wt[0]-k>.35?D(k,wt[0]-.06):nt-wt[1]>.35&&D(wt[1]+.06,nt):D(k,nt)}let B=i.nose[0]*.8,w=(G<0?i.dr[0][0]:i.w[0])-.08;w-B>.4&&X===d&&(C(x,s+.01,B,w,X-.05,y+.05,p),C(e.gls,s+.016,B+.05,w-.05,X,y,f))}let et=Math.min(a[1]+.16,r-.34);e.doors=[];for(let[G,X]of i.dr){let y=h+G,C=h+X,J=(U,k,nt,wt,it,Ct,Et)=>Sc(U,-1,k,nt,wt,it,Ct,Et),D=X-G,B=Math.max(1,Math.round((i.fl-o)/.28));J(x,s+.026,y-.05,C+.05,o-.02,et+.05,P("#31363d")),J(x,s+.029,y,C,o,et,P("#0b0d10"));for(let U=0;U<B;U++)J(x,s+.031,y,C,o+U*(i.fl-o)/B+.2,o+U*(i.fl-o)/B+.25,P("#9aa1a9"));J(e.glow,s+.033,y,C,o,et,[.5,.42,.28]);let w=(U,k)=>{let nt=new De,wt=l==="ord"||i.van?i.st?b:u:p,it=i.van||i.bars?d:.75,Ct=(Et,Ut,Xt,at,zt,q,H)=>nt.box(rt,Xt,at,Et,Ut,k>0?zt:-q,k>0?q:-zt,H);return Ct(o+.02,et,-.025,.025,0,U,wt),Ct(it+.05,et-.1,-.035,-.025,.09,U-.09,f),Ct(o+.14,Math.max(o+.3,it-.12),-.035,-.025,.09,U-.09,i.van||i.bars?gt(wt,.85):f),Ct(it-.02,it+.4,-.07,-.035,U-.12,U-.09,P("#f2c230")),nt};D>1.05?e.doors.push([y,w(D/2-.01,1),1],[C,w(D/2-.01,-1),-1]):e.doors.push([y,w(D,1),1])}e.gate=i.dr.map(([G,X])=>h+(G+X)/2);let $=(G,X,y,C,J)=>x.box(rt,-G,G,r-.02,r+X,h+y,h+C,J),W=P("#8b929b");if(i.carrier||i.rack){let G=n*(i.carrier?.42:i.van?.4:.24),X=n-.35,y=s-.14,C=i.carrier?.32:.26,J=i.carrier?W:p;for(let w of[.1,C]){for(let U of[1,-1])x.box(rt,U*y-.02,U*y+.02,r+w-.04,r+w,h+G,h+X,J);for(let U of[G,X])x.box(rt,-y,y,r+w-.04,r+w,h+U-.02,h+U+.02,J)}for(let w=G;w<=X+.01;w+=(X-G)/6){for(let U of[1,-1])x.box(rt,U*y-.02,U*y+.02,r-.08,r+C,h+w-.02,h+w+.02,J);x.box(rt,-y,y,r+.06,r+.1,h+w-.03,h+w+.03,J)}let D=["#7a3434","#2f4a6a","#4c6b3c","#8a6a2f","#3d3a36","#a0522d"];for(let w=G+.2;w<X-.7;){let U=.5+m()*.5;if(m()<(i.carrier?.45:.8)){let k=-y+.12+m()*.5;x.box(rt,k,Math.min(y-.08,k+.6+m()*.6),r+.1,r+.32+m()*.34,h+w,Math.min(h+X-.05,h+w+U),P(Sn(D,m)))}w+=U+.08}let B=n/2+.05;for(let w of[.35,.75])x.box(rt,w-.02,w+.02,o+.6,r+.1,B-.02,B+.03,J);for(let w=o+.75;w<r;w+=.32)x.box(rt,.35,.75,w,w+.035,B-.01,B+.03,J)}if(i.tanks){for(let G of[-.75,-.25,.25,.75])x.box(rt,G-.2,G+.2,r,r+.32,-2.4,2,gt(P("#d3d8dd"),G>0?1:.95));x.box(rt,-1,1,r-.02,r+.12,-2.6,2.2,W)}if(i.pod){let G=P(i.pod);$(s-.2,.34,n*.18,n*.46,G),$(s-.2,.34,n*.5,n*.76,G);for(let X of[1,-1])for(let y of[.2,.52])for(let C=0;C<4;C++)Sc(x,X,s-.19,h+n*y+C*.7,h+n*y+C*.7+.5,r+.08,r+.26,p)}else t.ac&&!i.van&&($(s-.35,.24,n*.4,n*.66,gt(R,.94)),$(s-.5,.1,n*.12,n*.2,gt(R,.9)));if(i.bull){for(let G of[-.5,0,.5])x.box(rt,G-.03,G+.03,o-.1,o+.75,h-.2,h-.14,p);for(let G of[.1,.45,.75])x.box(rt,-s+.2,s-.2,o+G-.03,o+G+.03,h-.2,h-.14,p)}i.batt&&x.box(rt,-s+.1,s-.1,o-.1,o+.03,-1.2,1.5,P("#39424d")),Oh(e,i,n/2,o+.25);{let G=n/2+.012,X=s-.42;x.quad([-X,d+.05,G],[X,d+.05,G],[X,a[1],G],[-X,a[1],G],p),e.gls.quad([-X+.06,d+.1,G+.006],[X-.06,d+.1,G+.006],[X-.06,a[1]-.05,G+.006],[-X+.06,a[1]-.05,G+.006],f),e.tx.add([-.3,o+.7,G+.01],[.3,o+.7,G+.01],[.3,o+.88,G+.01],[-.3,o+.88,G+.01],_r(0))}if(!i.van){let G=r-.36,X=r-.1,y=e.front,C=Math.min(.95,s-.35),J=y(G)-.04,D=(B,w,U,k,nt,wt)=>B.quad([w,U,nt],[-w,U,nt],[-w,k,nt],[w,k,nt],wt);x.box(rt,-C-.06,C+.06,G-.03,X+.03,J+.004,J+.5,p),e.led=[[C,G,J],[-C,G,J],[-C,X,J],[C,X,J]]}return e.wh=i.ax.map((G,X)=>({z:h+G,x:s-.15,dual:i.dual[X]})),[{o:e,L:n,off:0,h:n*.28}]}function j_(i,t,e){let{L:n,W:s,H:r,y0:o,cab:a}=i,l=t.kind,c=t.cl,h=!!i.tr,p=h?6.1:n,f=P("#1b1e23"),u=P("#3a3f47"),m=P("#b9c0c8"),x=P(c[2]||"#f28c28"),d=-p/2,g=Fh(),b=Fh(),O=d+a/2;_0(i,b,a,()=>x,gt(x,1.05),()=>gt(x,.85),!1),y0(b,i,a,l==="truck"?P("#c0392b"):null);for(let W of["body","det","gls","glow","lamp","tail","amb"]){let G=b[W],X=g[W];for(let y=0;y<G.p.length;y+=3)X.p.push(G.p[y],G.p[y+1],G.p[y+2]+O);for(let y of G.n)X.n.push(y);for(let y of G.c)X.c.push(y)}let R=g.det;for(let W of[1,-1]){let G=(X,y,C,J,D,B,w)=>Sc(X,W,y,C,J,D,B,w);G(R,s+.008,d+.42,d+a-.4,i.wy[0]-.05,i.wy[1]+.05,f),G(g.gls,s+.014,d+.48,d+a-.46,i.wy[0],i.wy[1],P("#2b3b4a"));for(let X of[d+.4,d+a-.4])G(R,s+.008,X,X+.03,o+.1,i.wy[1],gt(x,.6));R.box(rt,...W>0?[s,s+.12]:[-s-.12,-s],o-.15,o-.08,d+.5,d+1.1,m),G(R,s+.008,d+.36,d+a-.1,o+.5,o+.56,l==="truck"?P("#f2c230"):gt(x,.75))}for(let W of[-.45,.45])R.box(rt,W-.07,W+.07,.72,.95,d+.6,p/2-.1,u);if(R.box(rt,s-.62,s-.06,.42,.92,d+a+.25,d+a+1.35,m),R.box(rt,-s+.06,-s+.55,.45,.9,d+a+.25,d+a+.95,u),g.wh=i.ax.map((W,G)=>({z:d+W,x:s-.14,dual:i.dual[G]})),l==="truck"){let W=d+a+.12,G=n/2,X=1.02,y=2.75,C=7,J=(G-W)/C,D=P(c[0]),B=P("#f2c230"),w=P("#c0392b");R.box(rt,-s,s,X-.14,X,W,G,P("#2a7a3a")),g.body.box(rt,-s+.03,s-.03,X,y,W,G,D);for(let k of[1,-1]){let nt=(wt,it)=>k>0?[s-.03+wt,s-.03+it]:[-s+.03-it,-s+.03-wt];for(let wt=0;wt<=C;wt++){let it=W+wt*J;R.box(rt,...nt(0,.05),X,y+.04,Math.max(W,it-.05),Math.min(G,it+.05),B)}for(let wt of[X+.02,X+.58,X+1.14,y-.06])R.box(rt,...nt(0,.045),wt,wt+.08,W,G,wt>y-.1?w:B);for(let wt=0;wt<C;wt++)for(let it=0;it<3;it++){let Ct=W+(wt+.5)*J,Et=X+.36+it*.56,Ut=.16,Xt=k*(s-.012);Xi(R,[Xt,Et-Ut,Ct],[Xt,Et,Ct+Ut],[Xt,Et+Ut,Ct],[Xt,Et,Ct-Ut],(wt+it)%2?B:w,[0,Et,Ct])}}let U=P(t.load||"#66793a");for(let k=0;k<6;k++){let wt=kt(W+.06,G-.1,k/6),it=kt(W+.06,G-.1,(k+1)/6),Ct=Et=>.62*Math.sqrt(Je(Math.min(Et,1-Et)*4.8+.15));for(let Et=0;Et<9;Et++){let Ut=H=>{let st=Math.PI*H/9;return[-Math.cos(st)*(s-.02),Math.pow(Math.sin(st),.6)]},Xt=Ut(Et),at=Ut(Et+1),zt=Ct(k/6),q=Ct((k+1)/6);Xi(g.body,[Xt[0],y+Xt[1]*zt,wt],[at[0],y+at[1]*zt,wt],[at[0],y+at[1]*q,it],[Xt[0],y+Xt[1]*q,it],gt(U,.9+.16*((k+Et)%2)),[0,1.5,(wt+it)/2])}}for(let k of[W+.06,G-.1])g.body.box(rt,-s+.1,s-.1,y-.1,y+.22,k-.02,k+.02,gt(U,.85));return R.box(rt,-s+.05,s-.05,r-.02,r+.42,d+.35,d+.5,w),g.tx.add([s-.14,r+.05,d+.34],[-s+.14,r+.05,d+.34],[-s+.14,r+.36,d+.34],[s-.14,r+.36,d+.34],_r(1)),R.box(rt,-s+.02,s-.02,X+.05,y,G-.02,G+.03,B),R.box(rt,-s+.12,s-.12,X+.62,y-.1,G+.03,G+.04,D),g.tx.add([-s+.15,X+.14,G+.045],[s-.15,X+.14,G+.045],[s-.15,X+.56,G+.045],[-s+.15,X+.56,G+.045],_r(0)),g.tx.add([-.7,X+1.02,G+.045],[.7,X+1.02,G+.045],[.7,X+1.42,G+.045],[-.7,X+1.42,G+.045],_r(2)),Oh(g,{...i,y0:.72},G,.56,1.1),[{o:g,L:p,off:0,h:2.6}]}R.box(rt,-.5,.5,.95,1.12,d+3.9,d+5.1,f),R.box(rt,-s+.1,s-.1,r,r+.7,d+.9,d+1.9,gt(x,1.02)),Oh(g,{...i,y0:.72},p/2,.6,1.1);let z=Fh(),L=z.det,M=i.tr,E=-M/2,et=M/2;for(let W of[-.5,.5])L.box(rt,W-.09,W+.09,.98,1.24,E+.2,et-.05,u);let $=i.tx.map(W=>E+W);for(let W of[1,-1]){let G=(X,y)=>W>0?[X,y]:[-y,-X];for(let X of[.62,.85])L.box(rt,...G(s-.085,s-.035),X,X+.08,E+3.4,$[0]-.75,m);L.box(rt,...G(.64,.76),.2,1,E+2.6,E+2.75,u);for(let X of $)L.box(rt,...G(s-.42,s),1.1,1.14,X-.6,X+.6,f)}if(l==="cont"){let W=P(c[0]),G=1.28,X=3.98,y=1.22,C=(D,B,w)=>D>0?[y+B,y+w]:[-y-w,-y-B];z.body.box(rt,-y,y,G,X,E,et,W,gt(W,1.12));let J=e?46:24;for(let D of[1,-1]){for(let U=0;U<J;U++){let k=E+.25+(U+.5)*(M-.5)/J;Sc(L,D,y+.02,k-.06,k+.06,G+.14,X-.14,gt(W,.82))}for(let U of[E,et-.16])L.box(rt,...C(D,0,.03),G,X,U,U+.16,gt(W,.7));for(let U of[G,X-.13])L.box(rt,...C(D,0,.03),U,U+.13,E,et,gt(W,.7));let B=D>0?[1.9,-4.6]:[-4.6,1.9],w=D>0?[-1,-4.2]:[-4.2,-1];z.tx.add([D*(y+.034),2.75,B[0]],[D*(y+.034),2.75,B[1]],[D*(y+.034),3.6,B[1]],[D*(y+.034),3.6,B[0]],_r(1)),z.tx.add([D*(y+.034),2.15,w[0]],[D*(y+.034),2.15,w[1]],[D*(y+.034),2.5,w[1]],[D*(y+.034),2.5,w[0]],_r(2))}for(let D of[-.8,-.25,.25,.8])L.box(rt,D-.02,D+.02,G+.1,X-.1,et+.01,et+.05,m);L.box(rt,-.01,.01,G,X,et,et+.015,f)}else{let W=e?24:14,G=t.lpg?1.15:.98,X=t.lpg?1.15:1.22,y=1.32+G,C=P(c[0]),J=P(c[1]),D=[[E,.02],[E+.06,.62],[E+.22,.88],[E+.5,1],[et-.5,1],[et-.22,.88],[et-.06,.62],[et,.02]];for(let B=0;B<D.length-1;B++)for(let w=0;w<W;w++){let U=(it,Ct)=>{let Et=it/W*6.2832;return[Math.sin(Et)*X*D[Ct][1],y+Math.cos(Et)*G*D[Ct][1],D[Ct][0]]},k=it=>{let Ct=it/W*6.2832,Et=B<3?-.6:B>3?.6:0,Ut=1-Math.abs(Et)*.4;return[Math.sin(Ct)*Ut,Math.cos(Ct)*Ut,Et]},nt=Math.cos((w+.5)/W*6.2832),wt=nt<.02&&nt>-.4?J:C;z.body.squad(U(w,B),U(w,B+1),U(w+1,B+1),U(w+1,B),k(w),k(w),k(w+1),k(w+1),wt)}for(let B of[1,-1]){let w=B*(X+.02),U=B>0?[2.6,-2.6]:[-2.6,2.6],k=B>0?[et-.9,et-1.9]:[et-1.9,et-.9];z.tx.add([w*.99,y+.1,U[0]],[w*.99,y+.1,U[1]],[w*.93,y+.5,U[1]],[w*.93,y+.5,U[0]],_r(1)),z.tx.add([w,y-.38,k[0]],[w,y-.38,k[1]],[w,y+.02,k[1]],[w,y+.02,k[0]],_r(2))}for(let B=0;B<5;B++){let w=E+1+B*(M-2)/4;L.box(rt,-.8,.8,1.2,1.5,w-.08,w+.08,u)}if(!t.lpg){L.box(rt,-.3,.3,y+G-.02,y+G+.05,E+.6,et-.6,m);for(let B=0;B<4;B++)Bn(L,0,E+1.6+B*(M-3.2)/3,y+G,y+G+.16,.24,12,m,m)}for(let B of[-.22,.22])L.box(rt,B-.02,B+.02,1.2,y+G,et+.02,et+.06,m);for(let B=1.35;B<y+G;B+=.3)L.box(rt,-.22,.22,B,B+.03,et+.02,et+.06,m)}return Oh(z,{...i,y0:.72},et,.6,1.15),z.tx.add([-.3,.9,et+.065],[.3,.9,et+.065],[.3,1.08,et+.065],[-.3,1.08,et+.065],_r(0)),z.wh=$.map(W=>({z:W,x:s-.14,dual:1})),[{o:g,L:p,off:n/2-p/2,h:1.6},{o:z,L:M,off:-n/2+M/2,h:3.4}]}function Mc(i,t,e,n){let s=P("#15181c"),r=P("#27313d"),o=(f,u,m)=>{for(let x of f)for(let d of[m,-m])i.box(t,x-u,x+u,0,u*2,d-.1,d+.1,s)},a=["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520","#f4f4f2","#8a1f2b"],l=P(Sn(a,e)),c=(f,u,m)=>{for(let x of[u,-u])i.box(t,f-.02,f+.02,m,m+.14,x-.1,x+.1,P("#d8322b"))};if(n==="auto"){let f=P("#e9c21d"),u=P("#2c7a3a");return i.box(t,-1.25,1.2,.35,1,-.62,.62,u),i.box(t,-1.2,.75,1,1.72,-.6,.6,f),i.box(t,.72,1.05,1.02,1.6,-.5,.5,r),i.box(t,-1,.5,1.12,1.6,-.62,.62,r),o([-.8],.24,.5),i.box(t,.76,1.24,0,.48,-.07,.07,s),c(-1.26,.45,.6),[1.22,.3,.75]}if(n==="scoot"){i.box(t,-.75,.6,.35,.75,-.13,.13,l),i.box(t,.45,.65,.5,1.05,-.1,.1,l),i.box(t,.45,.52,1,1.06,-.35,.35,s);for(let f of[-.65,.68])i.box(t,f-.28,f+.28,0,.56,-.06,.06,s);return i.box(t,-.35,.05,.78,1.35,-.22,.22,P(Sn(jn,e))),i.box(t,-.28,0,1.38,1.66,-.13,.13,P(Sn(["#23272d","#c0392b","#eceff1"],e))),i.box(t,-.1,.35,.6,.8,-.2,.2,P("#2b3240")),e()<.5&&(i.box(t,-.75,-.4,.8,1.35,-.2,.2,P(Sn(jn,e))),i.box(t,-.7,-.44,1.38,1.62,-.12,.12,P("#1c1a1a"))),[.66,0,.85]}if(n==="car"||n==="jeep"){let f=n==="jeep",u=f?.25:0,m=f?2.15:1.95;i.box(t,-m,m,.3+u*.3,.9+u,-.82,.82,l);let x=[[-m+.15,.9+u],[m-.95,.9+u],[m-1.55,1.45+u*1.4],[-m+(f?.2:.7),1.45+u*1.4]],d=(b,O)=>Ee(t,x[b][0],x[b][1],O*(b<2?.76:.66)),g=Ee(t,0,1.1,0);return Xi(i,d(0,1),d(1,1),d(2,1),d(3,1),r,g),Xi(i,d(0,-1),d(1,-1),d(2,-1),d(3,-1),r,g),Xi(i,d(1,-1),d(1,1),d(2,1),d(2,-1),r,g),Xi(i,d(0,-1),d(0,1),d(3,1),d(3,-1),r,g),Xi(i,d(3,-1),d(3,1),d(2,1),d(2,-1),l,g),o([-m+.7,m-.75],f?.36:.31,.76),c(-m-.01,.62,.62+u),[m+.01,.6,.62+u]}if(n==="van")return i.box(t,-2.3,1.9,.35,2,-.85,.85,l),i.box(t,1.9,2.35,.35,1.2,-.82,.82,l),i.box(t,1.9,1.96,1.2,1.85,-.75,.75,r),i.box(t,-2.1,1.7,1.2,1.75,-.865,.865,r),o([-1.5,1.5],.34,.78),c(-2.31,.7,.7),[2.36,.6,.7];if(n==="bus"){let f=Sn([["#b8322c","#efe6d0"],["#f4f4f2","#2e86c1"],["#f4f4f2","#ee7d1f"],["#b8322c","#efe6d0"]],e);i.box(t,-5.4,5.4,.45,1.45,-1.22,1.22,P(f[0])),i.box(t,-5.4,5.4,1.45,3.05,-1.22,1.22,P(f[1])),i.box(t,-5.1,4.6,1.55,2.4,-1.235,1.235,r);for(let u=0;u<7;u++)i.box(t,-5+u*1.4,-4.9+u*1.4,1.55,2.4,-1.245,1.245,P(f[1]));return i.box(t,5.4,5.43,1.4,2.6,-1.1,1.1,r),o([-3.2,3],.48,1.08),c(-5.41,1,.8),[5.42,.9,.75]}let h=P(Sn(["#1f5fa8","#b8382e","#3c8a57","#e0a63a","#8c949e","#d9dde2"],e)),p=P(Sn(["#d97a1e","#eceff1","#c0392b","#2e6fb0"],e));if(e()<.3){for(let f=0;f<8;f++){let u=f/8*6.2832,m=(f+1)/8*6.2832,x=(d,g)=>Ee(t,g,1.95+Math.cos(d)*.9,Math.sin(d)*1.1);Xi(i,x(u,-4),x(m,-4),x(m,1.4),x(u,1.4),gt(P("#d9dde2"),.9+.1*(f%2)),Ee(t,-1.3,1.95,0))}i.box(t,-4.02,-3.98,1.2,2.7,-.8,.8,P("#c9ced4")),i.box(t,-4,1.5,.8,1.05,-.6,.6,s)}else i.box(t,-4,1.5,.95,2.9+e()*.6,-1.15,1.15,h),i.box(t,-4,1.5,.78,.95,-1.1,1.1,s),i.box(t,-4.02,-4,1.1,2.6,-1,1,gt(h,.8));return i.box(t,1.6,3.5,.6,2.6,-1.12,1.12,p),i.box(t,3.5,3.53,1.6,2.4,-1,1,r),i.box(t,2.2,3.2,1.65,2.35,-1.135,1.135,r),o([-3.1,-1.9,2.6],.48,1),c(-4.02,.9,.8),[3.52,.8,.9]}var Bh=55,d0=i=>i<0||Ke(i,44)<.15?null:{s:(i+.15+Ke(i,41)*.6)*Bh,l:Ke(i,42)<.6},fa=(i,t="#0b6b3a",e=512,n=192)=>Is(e,n,s=>{s.fillStyle=t,s.fillRect(0,0,e,n),s.strokeStyle="#ffffff",s.lineWidth=n*.03,s.strokeRect(n*.05,n*.05,e-n*.1,n*.9),s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle",i.forEach((r,o)=>Yr(s,r,e/2,n*(o+.5+.12)/(i.length+.24),e-n*.3,n*.72/i.length))}),K_=(i,t,e)=>Is(96,128,n=>{n.fillStyle="#f4f2ea",n.fillRect(0,0,96,128),n.fillStyle=e,n.fillRect(0,0,96,44),n.fillStyle="#1b1b1e",n.textAlign="center",n.textBaseline="middle",Yr(n,i,48,66,86,20),Yr(n,String(t),48,102,80,36)}),Q_=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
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
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`,p0=[[0,"Chase","Follow from behind"],[1,"Front","What the driver sees"],[8,"Back","What the guard sees, looking back down the line"],[5,"Window","Window seat. Press again for the other side"],[2,"Side","From the side"],[7,"Wheels","Down by the wheels"],[6,"Passing","Stand beside the line and watch it go by"],[3,"Aerial","From the air"],[4,"Orbit","Turn all round it"]],ty={auto:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M9 2v1M3 8h1M4.8 3.8l.7.7M13.2 3.8l-.7.7M8 19h9a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 8 13a3 3 0 0 0 0 6z"/></svg>',clear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 5v3M4.5 9l1.8 1.6M19.5 9l-1.8 1.6M8 21h8"/></svg>',rain:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 7 8a3 3 0 0 0 0 6zM8 18l-1 3M12.5 18l-1 3M17 18l-1 3"/></svg>',fog:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11h10a3 3 0 0 0 .3-6A5.5 5.5 0 0 0 7 6a2.5 2.5 0 0 0 0 5zM4 15h16M6 19h12"/></svg>'},ey='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',ny='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',iy='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',sy=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Fb(i){let t=i.get(),e=i.q,n=document.createElement("div");n.className="r3",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","3D ride: "+t.name),n.innerHTML=`<style>${Q_}</style><canvas tabindex="0" role="img" aria-label="3D view of the ride. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${sy(t.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-wx></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${p0.map(([v,_,T])=>`<button type="button" data-c="${v}" aria-pressed="${!v}" title="${T}">${_}</button>`).join("")}</div></div>
   <div class="r3-h" aria-hidden="true">${e.phone?"Tap":"Click"} again to show the controls</div>
   <div class="r3-l" role="status">${i.road?"Building the road\u2026":"Building the line\u2026"}</div>`,document.body.appendChild(n);let s=v=>n.querySelector(v),r=s("canvas"),o;try{o=new Ch({canvas:r,antialias:!e.saver,powerPreference:e.saver?"low-power":"default"})}catch(v){throw n.remove(),v}let a=i.unit?T_(i.unit):null,l=i.hsr||null,c=i.road||null,h=i.metro||l?10.4:0,p=c?0:a?a.n*(a.L+Wi):i.rake?(i.rake.cars.length+1)*(Li+Wi)+Es:16*($s+mo),f=c?-.3:-.9-h,u=c?W_:p_,m=a,x=c?45:Math.max(i.metro?62:130,Math.min(i.rake&&i.rake.goods?170:300,p/2+9)),d=x;m&&(m.c=i.unit.c);let g=e.saver?.35:e.phone?.65:1,b=e.saver?720:1200,O=e.saver?360:600,R=b,z=O;c&&(c.K=ha[c.kind]||ha.ord,c.truck=!!c.K.truck,c.city=/city/.test(c.kind)),g_(l&&l.nose,l&&!l.semi,l&&l.dd),o.outputColorSpace=wi,o.shadowMap.enabled=!e.saver,o.shadowMap.type=ro;let L=new Xa,M=new Ci(50,1,.3,4200);L.fog=new Wa("#bcd3e6",220,e.saver?680:1080);let E=new ec("#dcebff","#8b8468",1.5),et=new oc("#fff2dc",2.6),$=new sc("#fff3d6",0,220,.27,1,1);if(L.add(E,et,et.target,$,$.target),!e.saver){let v=e.phone?1024:2048;et.castShadow=!0,et.shadow.mapSize.set(v,v),et.shadow.bias=-6e-4,et.shadow.normalBias=.06,et.shadow.camera.near=10,et.shadow.camera.far=700}let W={top:{value:new Ye},hor:{value:new Ye},sunC:{value:new Ye},sd:{value:new Bt(0,1,0)},md:{value:new Bt(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}},G=new gn(new Qa(3800,32,20),new ns({uniforms:W,side:Ai,depthWrite:!1,fog:!1,defines:e.saver?{}:{CL:1},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));G.renderOrder=-10,G.frustumCulled=!1,L.add(G);let X=(()=>{let v=kh(11),_=[];for(let S=0;S<900;S++){let bt=v()*6.2832,vt=.06+v()*.94,Vt=Math.sqrt(1-vt*vt);_.push(Math.cos(bt)*Vt*3600,vt*3600,Math.sin(bt)*Vt*3600)}let T=new Xn;T.setAttribute("position",new cn(_,3));let I=new Jo(T,new so({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));return I.renderOrder=-9,I.frustumCulled=!1,I})();L.add(X);let y=(()=>{let v=new Xn,_=180,T=[],I=[];for(let bt=0;bt<=_;bt++){let vt=bt/_*6.2832;if(T.push(Math.sin(vt)*1500,-1,Math.cos(vt)*1500,Math.sin(vt)*1500,.2+aa(Math.cos(vt)*5+20,Math.sin(vt)*5+20),Math.cos(vt)*1500),bt<_){let Vt=bt*2;I.push(Vt,Vt+1,Vt+2,Vt+1,Vt+3,Vt+2)}}v.setAttribute("position",new cn(T,3)),v.setIndex(I);let S=new gn(v,new ti({color:"#88aaaa",fog:!1,side:Gi,depthWrite:!1}));return S.frustumCulled=!1,S.renderOrder=-8,S})(),C=(()=>{let v=y.geometry.attributes.position.array,_=[],T=[],I=180;for(let vt=0;vt<=I;vt++){let Vt=v[vt*6],V=v[vt*6+2],dt=v[vt*6+4],St=.6+.07*yr(vt*1.3,5);if(_.push(Vt*.999,Math.min(dt,St),V*.999,Vt*.999,Math.max(dt,St*0+Math.min(dt,St)),V*.999),vt<I){let re=vt*2;T.push(re,re+1,re+2,re+1,re+3,re+2)}}let S=new Xn;S.setAttribute("position",new cn(_,3)),S.setIndex(T);let bt=new gn(S,new ti({color:"#ffffff",fog:!1,side:Gi,depthWrite:!1}));return bt.frustumCulled=!1,bt.renderOrder=-7,bt.visible=!1,bt})();L.add(y,C);let J=B_(),D=H_(),B=new is({vertexColors:!0}),w=new ti({vertexColors:!0}),U=new is({map:J}),k=new Yo({color:"#3a4048"}),nt=new ur({vertexColors:!0,roughness:.42,metalness:.08}),wt=new ti({vertexColors:!0,transparent:!0,blending:Gr,depthWrite:!1,fog:!1}),it=new ur({vertexColors:!0,roughness:.07,metalness:.35}),Ct=new ti({color:"#ffffff"}),Et=new ti({color:"#4a1a1c"}),Ut=new so({map:D,color:"#ffe3a8",size:5,transparent:!0,blending:Gr,depthWrite:!1}),Xt=new ti({color:"#ffca7a",transparent:!0,opacity:0,blending:Gr,depthWrite:!1}),at=new ti({color:"#ffffff"}),zt=new ti({vertexColors:!0,side:Gi}),q=new ti({color:"#ff3333"}),H=new ti({color:"#ff3333"}),st=new ti({color:"#b0641c"}),pt=[];if(J.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),!e.saver){let v=z_();nt.envMap=it.envMap=v,nt.roughness=.34}let Gt=[[-1e9,"nh2"]],It=null,Dt="",Ft="",ct=1e3,yt=[],ie=[],_t=[],Lt=[],Z=[],fe=[],Te=0;function de(){if(Ft=t.key,Wh=-1,Rn={i:-1,ti:-1e3,T:0},ct=1e3*Math.min(1,(l?320:c?95:150)/(t.tot/Math.max(.01,t.Lh||1))),yt=t.st.map(T=>({s:T[2]*ct,en:T[0],mr:T[1],tag:T[3]})),!c){let T=1e9;for(let I=1;I<yt.length;I++)T=Math.min(T,Math.abs(yt[I].s-yt[I-1].s));x=Math.min(d,Math.max(i.metro?62:130,T*.4))}c&&(Gt=(t.rb&&t.rb.length?t.rb:[[0,"nh2"]]).map(T=>[T[0]*ct,po[T[1]]?T[1]:"nh2"]),Gt[0][0]=-1e9,me=NaN),ie=t.rg.map(T=>[T[0]*ct,rs[u_[T[1]]||T[1]]||rs.plains]);let v=T=>yt.reduce((I,S)=>Math.abs(S.s-T)<Math.abs(I-T)?S.s:I,-1e9),_=T=>{let I=v((T[0]+T[1])/2);return I<T[0]+(T[1]-T[0])/2?T[0]=Math.max(T[0],I+x+(c?75:190)):T[1]=Math.min(T[1],I-x-(c?75:190)),T};if(c){let T=(t.rx||[]).map(I=>{let S=/tunnel|uwt/.test(I[2]),bt=(I[0]+I[1])/2*ct,vt=Je((I[1]-I[0])*ct,S?170:I[2]==="bridge"?60:130,S||I[2]==="elev"?9e3:700);return[S,I,_([bt-vt/2,bt+vt/2])]}).filter(I=>I[2][1]-I[2][0]>50);Lt=T.filter(I=>I[0]).map(([,I,S])=>[S[0],S[1],(I[3]||"").split(" \xB7 ")[0],I[1]-I[0]]),_t=T.filter(I=>!I[0]).map(([,I,S])=>{let bt=I[2]==="bridge"||/river|creek|sea|setu|lake/i.test(I[3]||"");return[S[0],S[1],bt?11:8,bt?"c":"f",I[3]||"",bt?50:110]}).sort((I,S)=>I[0]-S[0]),_t=_t.filter((I,S)=>!Lt.some(bt=>bt[1]>I[0]-I[5]-40&&bt[0]<I[1]+I[5]+40)&&!(S&&_t[S-1][1]+_t[S-1][5]+I[5]+10>I[0])),Z=[]}else Lt=(t.tn||[]).map(T=>{let I=(T[0]+T[1])/2*ct,S=Math.max(170,(T[1]-T[0])*ct);return _([I-S/2,I+S/2,T[2],T[1]-T[0]])}).filter(T=>T[1]-T[0]>120),_t=(t.br||[]).filter(T=>!h||T[2]).map(T=>{let I=T[3]||"",S=I&&I!=="Chenab Bridge",bt=T[2]?I?S?"v":"a":"r":"m",vt=bt==="m"?Je(T[1]*2e3,24,60):S?T[1]*2e3:Je(T[1]*1e3,160,900);return _([T[0]*ct-vt/2,T[0]*ct+vt/2,{m:5,r:15,v:I==="Panval viaduct"?60:38,a:130}[bt],bt,I,bt==="m"?14:bt==="r"?70:bt==="v"?90:220])}).filter(T=>T[1]-T[0]>20&&!Lt.some(I=>I[1]>T[0]-T[5]-30&&I[0]<T[1]+T[5]+30)).sort((T,I)=>T[0]-I[0]),Z=(t.gt||[]).map(T=>T*ct).filter(T=>Math.abs(v(T)-T)>x+120&&!Lt.some(I=>T>I[0]-90&&T<I[1]+90)&&!_t.some(I=>T>I[0]-I[5]-30&&T<I[1]+I[5]+30));t.rg.forEach((T,I)=>{let S=T[0]*ct,bt=(I+1<t.rg.length?t.rg[I+1][0]:t.tot)*ct;if(!(bt-S<500)){if(T[1]==="subsea"){let vt=_([S+150,bt-150,"Undersea tunnel",(bt-S)/ct]);vt[1]-vt[0]>200&&Lt.push(vt)}else if(T[1]==="ocean"){let vt=_([S+120,bt-120,15,"o","Sea bridge",90]);vt[1]-vt[0]>200&&(_t=_t.filter(Vt=>Vt[1]<vt[0]-160||Vt[0]>vt[1]+160),_t.push(vt),Z=Z.filter(Vt=>Vt<vt[0]-150||Vt>vt[1]+150))}}}),Lt=Lt.filter(T=>!_t.some(I=>I[3]==="o"&&T[1]>I[0]-140&&T[0]<I[1]+140)),fe=[],xe=null,t.st.forEach((T,I)=>{T[0]==="Agra"&&fe.push([T[2]*ct+700,-330,"taj"],[T[2]*ct-900,-330,"taj"])}),Te=Ke(t.st.length,Math.round(t.tot*10))*1e6|0;{let T=t.st[t.st.length-1];Ct.map&&Ct.map.dispose(),Ct.map=G_(T[0],T[1]),Ct.needsUpdate=!0}s("[data-tk]").innerHTML=t.st.slice(1,-1).map(T=>`<u style="left:${(T[2]/t.tot*100).toFixed(2)}%"></u>`).join(""),Dt=t.st[0][0]+" \u2192 "+t.st[t.st.length-1][0],s("[data-rt]").textContent=Dt}let se=v=>{let _=0;for(;_<ie.length-1&&ie[_+1][0]<=v;)_++;let T=ie[_][1],I=ie[_+1],S=ie[_-1],bt=280;return I&&I[0]-v<bt?[T,I[1],.5*(1-(I[0]-v)/bt)]:S&&v-ie[_][0]<bt?[T,S[1],.5*(1-(v-ie[_][0])/bt)]:[T,T,0]},Ce=(v,_)=>kt(v[0][_],v[1][_],v[2]),xe=null,Ne=[],Y=[],A=[],At=v=>{let _=Math.floor(v/100);if(_!==xe){xe=_;let T=_*100-240,I=T+580;Ne=Lt.filter(S=>S[1]>T&&S[0]<I),Y=_t.filter(S=>S[1]+S[5]>T&&S[0]-S[5]<I),A=Z.filter(S=>S>T&&S<I)}},ae=v=>{At(v);let _=0;for(let T of Y)_=Math.max(_,bn(T[0]-T[5],T[0]+T[5]*.12,v)*(1-bn(T[1]-T[5]*.12,T[1]+T[5],v)));return _},te=(v,_=0)=>{for(let T of Lt)if(v>T[0]-_&&v<T[1]+_)return T;return null},_e=(v,_)=>{let T=1-Math.abs(2*yr(v,_)-1),I=1-Math.abs(2*yr(v*2.1+9,_*2.1+4)-1);return Math.pow(T*.68+I*.32,1.6)};function le(v,_,T){T=T||se(v),At(v);let I=Math.abs(_),S=Ce(T,"r"),bt=Ce(T,"l"),vt=Ce(T,"sea"),Vt=Ce(T,"mt"),V=Ce(T,"tc"),dt=Ce(T,"lag"),St=f,re=0,Yt=null;c&&(Yt=ge(v),re=1-bn(60,130,ln(v)[0]));let $t=c?Yt.XR+2+6*re:13,Qt=c?kt(14,40,re)-Math.min(0,Yt.XL+6):31;if(_>$t?St+=bn($t,(S>40?190:130)+$t-13,_)*S*(.25+1.1*aa(v/210,_/170+3)):_<-Qt&&(St+=bn(Qt,bt<0?170:150,I)*bt*(.25+1.1*aa(v/230+40,_/180))),I>330&&(St+=bn(330,820,I)*Ce(T,"far")*aa(v/420+9,_/400)*(_>0?1-vt:1)),Vt&&I>95&&(St+=bn(95,560,I)*Vt*_e(v/560+(_<0?31:0),_/430+(_<0?17:0))*(_>0?1-vt:1)),V&&St>12){let ce=St/42,he=Math.floor(ce);St=kt(St,(he+bn(.45,.95,ce-he))*42,V)}if(vt&&_>32){let ce=c?_-Math.max(0,Yt.XR-22):_;St=kt(St,-6-h,bn(34,60+14*yr(v/70,5),ce)*vt)}if(dt&&_<-36&&(St=kt(St,-4.5-h,bn(38,52+10*yr(v/60,8),I)*(1-bn(150,175+30*yr(v/90,3),I))*dt)),!(vt>.3&&_>30))for(let ce of A){let he=(1-bn(7,34,Math.abs(v-ce)))*(1-bn(70,170,I));he&&(St=kt(St,-.9-h,he))}if(Y.length){let ce=ae(v);if(ce){let he=15,we=0;for(let Ve of Y)v>Ve[0]-Ve[5]&&v<Ve[1]+Ve[5]&&(he=Ve[2],we=Ve[3]==="o");St=kt(St,-he+(I>300&&!we?6:0)+(he>20?I*.12*(.4+aa(v/90,_/90)):0),ce)}}for(let ce of Ne){let he=Math.max(ce[0]-v,v-ce[1]);if(he>130)continue;let we=1-.55*bn(60,330,I),Ve=he<=0?17+Math.min(70,-he*.3)*(.45+aa(v/90,_/90)):17,fn=he<=0?1:1-bn(0,130,he),_n=kt(St,Math.max(St,Ve*we),fn);if(c){let Gn=Yt.XL-2.5,Vn=Yt.XR+2.5;St=he<=0?_n:_<Gn?kt(St,_n,Je((Gn-_)/7)):_>Vn?kt(St,_n,Je((_-Vn)/7)):St}else St=he<=0?_n:_<-6.4?kt(St,_n,Je((-6.4-_)/7.6)):_>11.2?kt(St,_n,Je((_-11.2)/6.8)):St}return St}let ee=new Map,oe=null;function ut(v,_,T,I){let S=ua(_),bt=Math.hypot(1,S);return[fo(_)-v.cx+T/bt,I,-(_-v.s0)+T*S/bt]}function K(v,_,T,I,S=0){let bt=ut(v,_,T,I),vt=Math.atan2(ua(_),1)+S;return{c:v,x:bt[0],y:bt[1],z:bt[2],rx:Math.cos(vt),rz:Math.sin(vt)}}function Rt(v,_,T,I,S,bt,vt,Vt=15){let V=Math.max(1,Math.ceil((I-T)/Vt));for(let dt=0;dt<V;dt++){let St=kt(T,I,dt/V),re=kt(T,I,(dt+1)/V);v.quad(ut(_,re,...S),ut(_,re,...bt),ut(_,St,...bt),ut(_,St,...S),vt)}}let ne=P("#8d959e"),Me=v=>{let _=v.n*v.w-v.w/2,T=_+v.m;return[-v.w/2,_,T,T+v.n*v.w,v.l,v.w]},me=NaN,ye=null;function ge(v){if(v===me)return ye;let _=0;for(;_<Gt.length-1&&Gt[_+1][0]<=v;)_++;let T=po[Gt[_][1]],I=Gt[_+1],S=Gt[_-1],bt=T,vt=0;I&&I[0]-v<40?(bt=po[I[1]],vt=.5*(1-(I[0]-v)/40)):S&&v-Gt[_][0]<40&&(bt=po[S[1]],vt=.5*(1-(v-Gt[_][0])/40));let Vt=Me(T),V=vt?Me(bt):Vt,dt=Vt.map((St,re)=>kt(St,V[re],vt));return me=v,ye={L:dt[0],OR:dt[1],OL:dt[2],OE:dt[3],sh:dt[4],w:dt[5],A:T,ty:Gt[_][1],XL:dt[0]-dt[4],XR:dt[3]+dt[4],t:vt}}let ln=v=>{let _=1e9,T=null;for(let I of yt){let S=Math.abs(I.s-v);S<_&&(_=S,T=I)}return[_,T]},ue=v=>/toll/i.test(v.en)||!c.city&&/check ?naka/i.test(v.en)?"toll":c.truck?"truck":v.tag||/mall|dhaba|food/i.test(v.en)?"food":"bus";function Xe(v,_,T,I,S,bt,vt,Vt,V,dt,St,re,Yt){let $t=!e.saver,Qt=(F,j,ft,xt,mt,lt=_,ot=T,Nt=I,Q=15)=>{let Mt=Math.max(1,Math.ceil((ot-lt)/Q)),Wt=(Kt,Zt)=>typeof Kt=="function"?Kt(Zt):Kt;for(let Kt=0;Kt<Mt;Kt++){let Zt=kt(lt,ot,Kt/Mt),jt=kt(lt,ot,(Kt+1)/Mt),Pt=ge(Zt),Tt=ge(jt),Ht=ut(v,jt,Wt(j,Tt),Wt(xt,Tt)),pe=ut(v,jt,Wt(F,Tt),Wt(ft,Tt)),Ae=ut(v,Zt,Wt(F,Pt),Wt(ft,Pt)),ke=ut(v,Zt,Wt(j,Pt),Wt(xt,Pt));Nt.quad(Ht,pe,Ae,ke,typeof mt=="function"?mt(ge((Zt+jt)/2),(Zt+jt)/2):mt)}},ce=(F,j,ft,xt,mt,lt,ot)=>Qt(F,j,ft,ft,xt,mt,lt,ot),he=(F,j,ft,xt,mt,lt,ot,Nt,Q,Mt=I)=>Mt.box(K(v,F,j,0),ft,xt,mt,lt,ot,Nt,Q),we=(F,j,ft,xt,mt,lt,ot)=>{re(F);let Nt=re(new is({map:F,emissive:"#ffffff",emissiveMap:F,emissiveIntensity:0})),Q=new gn(re(new es(j,ft)),Nt),Mt=K(v,xt,mt,0);return pt.push(Nt),Q.rotation.y=ot-Math.atan2(Mt.rz,Mt.rx),Q.position.set(Mt.x,lt,Mt.z),v.g.add(Q),Q},Ve=(F,j,ft,xt=8)=>{let mt=K(v,F,j,0),lt=P("#8a929b");I.box(mt,-.08,.08,0,xt,-.08,.08,lt),I.box(mt,ft>0?0:-2.2,ft>0?2.2:0,xt-.1,xt+.02,-.05,.05,lt),S.box(mt,ft>0?1.4:-2.3,ft>0?2.3:-1.4,xt-.2,xt-.1,-.16,.16,[1,.9,.68]),vt.push(...ut(v,F,j+ft*1.85,xt-.3))},fn=(F,j,ft=0)=>{for(let xt=Math.ceil((_-ft)/F)*F+ft;xt<T;xt+=F)j(xt,ge(xt))},_n=(F,j=0)=>te(F,j),Gn=F=>ae(F)>.02,Vn=F=>Vt.find(j=>Math.abs(j.s-F)<x+12),Hn=P("#e9e6dc"),hi=P("#eeb82e"),Cn=P("#c4c0b8"),Fs=P("#22252a"),Yn=P("#9aa2ab"),wo=P("#6f8f46");ce(F=>F.XL,F=>F.L,-.025,F=>P(F.A.sh)),ce(F=>F.OE,F=>F.XR,-.025,F=>P(F.A.sh));let Zn=(F,j)=>gt(P(F.A.c),.95+Ke(Math.round(j),3)*.1);ce(F=>F.L,F=>F.OR,0,Zn),ce(F=>F.OL,F=>F.OE,0,Zn),Qt(F=>F.XL-1.5,F=>F.XL,-.4,-.025,F=>gt(P(F.A.sh),.85)),Qt(F=>F.XR,F=>F.XR+1.5,-.025,-.4,F=>gt(P(F.A.sh),.85));for(let F=0;F<ai;F++){let j=_+F*15,ft=j+15,xt=ge(j+7.5),mt=xt.A,lt=.03;if(!mt.ln)continue;let ot=(Nt,Q,Mt)=>ce(Wt=>Nt(Wt)-Q/2,Wt=>Nt(Wt)+Q/2,lt,Mt,j,ft);mt.ln>1&&(ot(Nt=>Nt.L+.14,.12,Hn),ot(Nt=>Nt.OE-.14,.12,Hn)),mt.m&&(ot(Nt=>Nt.OR-.14,.12,hi),ot(Nt=>Nt.OL+.14,.12,hi)),mt.ln===3&&(ot(Nt=>Nt.OR-.1,.1,hi),ot(Nt=>Nt.OR+.1,.1,hi))}fn(9,(F,j)=>{if(!j.A.ln||j.t>.3)return;let ft=xt=>I.up(ut(v,F,xt-.07,.03),ut(v,F,xt+.07,.03),ut(v,F+3,xt+.07,.03),ut(v,F+3,xt-.07,.03),Hn);!j.A.m&&j.A.ln!==3&&ft(j.OR);for(let xt=1;xt<j.A.n;xt++)ft(j.L+xt*j.w),ft(j.OL+xt*j.w)});for(let F=0;F<ai;F++){let j=_+F*15,ft=j+15,xt=ge(j+7.5),mt=xt.A;if(xt.OL-xt.OR<.7)continue;let lt=(Q,Mt,Wt,Kt)=>ce(Q,Mt,Wt,Kt,j,ft),ot=Q=>Q.OR,Nt=Q=>Q.OL;if(mt.rail){if(lt(ot,Nt,.02,gt(P(mt.sh),.95)),mt===po.nh8){let Q=Mt=>(Mt.OR+Mt.OL)/2;Qt(Mt=>Q(Mt)-.3,Mt=>Q(Mt)-.12,0,.9,Cn,j,ft),Qt(Mt=>Q(Mt)+.12,Mt=>Q(Mt)+.3,.9,0,Cn,j,ft),lt(Mt=>Q(Mt)-.12,Mt=>Q(Mt)+.12,.9,gt(Cn,1.05))}}else Qt(ot,ot,0,.24,Cn,j,ft),Qt(Nt,Nt,.24,0,Cn,j,ft),lt(ot,Mt=>Mt.OR+.25,.24,Cn),lt(Mt=>Mt.OL-.25,Nt,.24,Cn),lt(Mt=>Mt.OR+.25,Mt=>Mt.OL-.25,.24,mt.m>2?wo:gt(Cn,.9))}Vt.some(F=>ue(F)==="toll")||fn(5,(F,j)=>{let ft=j.OL-j.OR,xt=(j.OR+j.OL)/2;if(!(ft<.7||_n(F,4)||Gn(F)&&ft>2)){if(ft>2&&!j.A.rail){if(V()<.9){let mt=ut(v,F+V()*2,xt+(V()-.5)*.8,.75);ps(I,...mt,.8+V()*.4,.6+V()*.35,gt(P(Sn(dt.lf,V)),.95+V()*.2),V),V()<.5&&ps(I,mt[0]+.3,mt[1]+.45,mt[2],.38,.25,P(Sn(["#d9487d","#e8e4da","#e07a3a"],V)),V)}}else if(ft<2){for(let mt=0;mt<4;mt++){let lt=K(v,F+mt*1.25,xt,.24);I.box(lt,-.03,.03,0,.95,-.03,.03,P("#2f7a4a"))}Qt(mt=>(mt.OR+mt.OL)/2-.02,mt=>(mt.OR+mt.OL)/2-.02,1,1.08,P("#2f7a4a"),F,F+5),Qt(mt=>(mt.OR+mt.OL)/2+.02,mt=>(mt.OR+mt.OL)/2+.02,1.08,1,P("#2f7a4a"),F,F+5)}}});let xi=(F,j,ft,xt)=>{Qt(mt=>F(mt)+(j>0?.05:-.05),mt=>F(mt)+(j>0?.05:-.05),...j>0?[.78,.48]:[.48,.78],Yn,ft,xt),Qt(mt=>F(mt)-(j>0?.03:-.03),mt=>F(mt)-(j>0?.03:-.03),...j>0?[.48,.78]:[.78,.48],gt(Yn,.75),ft,xt)};for(let F=0;F<ai;F++){let j=_+F*15,ft=j+15,xt=j+7.5,mt=ge(xt);if(!mt.A.rail||_n(xt,12)||Gn(xt))continue;let lt=[];Vn(xt)||lt.push([ot=>ot.XL-.3,1],[ot=>ot.XR+.3,-1]),mt.ty==="acx"&&lt.push([ot=>ot.OR+.6,-1],[ot=>ot.OL-.6,1]);for(let[ot,Nt]of lt){xi(ot,Nt,j,ft);for(let Q=0;Q<($t?4:2);Q++)he(j+2+Q*3.75,ot(mt),-.05,.05,-.3,.8,-.05,.05,gt(Yn,.7))}}for(let F=0;F<ai;F++){let j=_+F*15,ft=j+15,xt=j+7.5,mt=ge(xt);if(!(_n(xt,10)||Gn(xt))){if(mt.ty==="city"){let lt=P("#b4aca0");Vn(xt)||ce(ot=>ot.XL-13.5,ot=>ot.XL-3,-.06,gt(P("#9d968a"),1),j,ft);for(let ot of[1,0]){if(ot&&Vn(xt))continue;let Nt=ot?Mt=>Mt.XL-3:Mt=>Mt.XR,Q=ot?Mt=>Mt.XL:Mt=>Mt.XR+3;ce(Nt,Q,.17,lt,j,ft),Qt(ot?Q:Nt,ot?Q:Nt,...ot?[.17,-.02]:[-.02,.17],Cn,j,ft),Qt(ot?Nt:Q,ot?Nt:Q,...ot?[-.4,.17]:[.17,-.4],Cn,j,ft);for(let Mt=0;Mt<($t?8:0);Mt++){let Wt=j+Mt*1.875,Kt=ot?Zt=>Zt.XL+.005:Zt=>Zt.XR-.005;Qt(Kt,Kt,...ot?[.17,-.02]:[-.02,.17],Mt%2?Fs:hi,Wt,Wt+1.875),ce(ot?Zt=>Zt.XL-.28:Zt=>Zt.XR,ot?Zt=>Zt.XL:Zt=>Zt.XR+.28,.18,Mt%2?Fs:hi,Wt,Wt+1.875)}}}else if(mt.ty==="ghat"&&!Vn(xt))for(let lt=0;lt<6;lt++)for(let ot of Ce(St,"l")<0?[mt.XL-.35]:[mt.XL-.35,mt.XR+.35])he(j+1.25+lt*2.5,ot,-.2,.2,-.5,.72,-.85,.85,lt&1?Hn:Fs)}}for(let F=Math.floor(_/Bh);F*Bh<T;F++){let j=d0(F);if(!j||j.s<_||j.s>=T)continue;let ft=ge(j.s);if(ft.ty!=="city"||_n(j.s,10)||Gn(j.s)||j.l&&yt.some(ot=>Math.abs(ot.s-j.s)<x+16)||yt.some(ot=>ue(ot)==="toll"&&Math.abs(ot.s-j.s)<70))continue;let xt=K(v,j.s,j.l?ft.XL-2.45:ft.XR+2.45,.17),mt=P(["#c0392b","#1f7a4d","#1f5fa8","#d98a1f"][F&3]),lt=P("#f4efe2");I.box(xt,-.42,.42,.45,.95,-.95,.95,mt),I.box(xt,-.48,.48,.95,1,-1.02,1.02,P("#c9cdd2"));for(let ot of[-.65,.65])I.box(xt,-.5,.5,0,.5,ot-.05,ot+.05,P("#22252a"));for(let ot of[-.95,.95])I.box(xt,-.03,.03,1,2.15,ot-.03,ot+.03,Yn);for(let ot=0;ot<4;ot++)I.box(xt,-.75,.75,2.15,2.22,-1.15+ot*.575,-.575+ot*.575,ot&1?lt:mt);for(let[ot,Nt,Q]of[[-.6,.28,"#b9bec4"],[0,.16,"#e0a63a"],[.55,.22,"#8a5a35"]])I.box(xt,-.2,.2,1,1+Nt,ot-.2,ot+.2,P(Q));$t&&(S.box(xt,-.06,.06,2.02,2.12,-.06,.06,[1,.93,.75]),vt.push(...ut(v,j.s,j.l?ft.XL-2.45:ft.XR+2.45,2.2)))}for(let F of["city","nh6","nh8"])fn(po[F].lamp,(j,ft)=>{if(ft.ty!==F||_n(j,4)||ft.OL-ft.OR<.7||Vt.some(mt=>ue(mt)==="toll"&&Math.abs(mt.s-j)<30))return;let xt=(ft.OR+ft.OL)/2;Ve(j,xt,-1,F==="city"?8:10),Ve(j,xt,1,F==="city"?8:10)});fn(45,(F,j)=>{if(!j.A.pole||_n(F,20)||Gn(F)||_n(F+45,20))return;let ft=j.XR+4.2,xt=le(F,ft),mt=P("#9c968a"),lt=ge(F+45),ot=lt.XR+4.2,Nt=le(F+45,ot);if(he(F,ft,-.11,.11,xt-.5,xt+8,-.11,.11,mt),he(F,ft,-.9,.9,xt+7.4,xt+7.52,-.05,.05,mt),!Gn(F+45)&&lt.A.pole)for(let Q of[-.8,0,.8])for(let Mt=0;Mt<4;Mt++){let Wt=Kt=>ut(v,F+45*Kt,kt(ft,ot,Kt)+Q,kt(xt,Nt,Kt)+7.6-2.4*Kt*(1-Kt));bt.push(...Wt(Mt/4),...Wt((Mt+1)/4))}}),dt.tr>6&&fn(17,(F,j)=>{if(!/state|nh2|pukka|single/.test(j.ty)||_n(F,12)||Gn(F)||Vn(F)||V()<.35)return;let ft=j.XR+2+V()*1.2,xt=ut(v,F+V()*5,ft,le(F,ft)-.1);if(h0(I,...xt,dt,V()<dt.palm*.4,V,!1),!dt.pine)for(let[mt,lt]of[[0,"#f2efe6"],[.5,"#b8322c"],[.9,"#f2efe6"]])I.box({...rt,x:xt[0],y:xt[1],z:xt[2]},-.27,.27,mt+.1,mt+.5,-.27,.27,P(lt))});let tt=F=>yt.find(j=>j.s>F+60)||yt[yt.length-1];fn(ct*(ct>400?1:Math.ceil(700/ct)),(F,j)=>{if(F<ct*.5||_n(F,6)||Gn(F)||Vn(F))return;let ft=tt(F),xt=j.XL-(j.ty==="city"?3.4:1.1),mt=/nh|acx/.test(j.ty)?"#f2c230":j.ty==="pukka"||j.ty==="single"?"#ff8a1a":"#2e9d4a";he(F,xt,-.32,.32,-.5,.92,-.14,.14,Hn),he(F,xt,-.33,.33,.62,.93,-.145,.145,P(mt)),we(K_(ft.en,Math.max(1,Math.round((ft.s-F)/ct)),mt),.64,.86,F-.16,xt,.47,0)}),fn(3600,(F,j)=>{if(_n(F,60)||_n(F+120,60)||Gn(F)||Vn(F))return;let ft=yt.indexOf(tt(F)),xt=yt.slice(ft,ft+2).map(mt=>mt.en+"   "+Math.max(1,Math.round((mt.s-F)/ct)));if(j.A.n>1){let mt=P("#5c7a68"),lt=j.XL-.9,ot=(j.OR+j.OL)/2,Nt=6.1;for(let Kt of[lt,ot])he(F,Kt,-.16,.16,-.5,Nt+2.3,-.16,.16,mt);for(let Kt of[Nt+.2,Nt+1.9])Qt(()=>lt,()=>ot,Kt,Kt,mt,F-.1,F+.1);let Q=K(v,F,0,0);for(let Kt of[Nt,Nt+1.9])I.box(Q,lt,ot,Kt,Kt+.16,-.12,.12,mt);let Mt=(lt+ot)/2,Wt=Math.min(7,(ot-lt)*.75);I.box(Q,Mt-Wt/2-.05,Mt+Wt/2+.05,Nt-.1,Nt+2.35,-.1,.14,mt),we(fa(xt,"#0b6b3a",768,256),Wt,2.4,F-.16,Mt,Nt+1.12,0)}else{let mt=j.XL-2;for(let lt of[-1.1,1.1])he(F,mt+lt,-.05,.05,-.5,3.3,-.05,.05,Yn);he(F,mt,-1.45,1.45,1.95,3.3,.02,.06,Yn),we(fa(xt,"#0b6b3a",512,224),2.8,1.26,F,mt,2.63,0)}},2100);for(let F of _t){let j=F[5],ft=Math.max(F[0]-j,_),xt=Math.min(F[1]+j,T);if(xt<=ft)continue;let mt=Q=>Q.XL-.1,lt=Q=>Q.XR+.1,ot=F[3]==="f",Nt=(Q,Mt)=>{Qt(Q,Q,...Mt>0?[.95,-.03]:[-.03,.95],Cn,ft,xt);let Wt=Kt=>Q(Kt)-Mt*.28;Qt(Wt,Wt,...Mt>0?[-1.5,.95]:[.95,-1.5],gt(Cn,.93),ft,xt),ce(Mt>0?Wt:Q,Mt>0?Q:Wt,.95,gt(Cn,1.06),ft,xt)};Nt(mt,1),Nt(lt,-1),Qt(Q=>lt(Q)+.28,Q=>mt(Q)-.28,-1.5,-1.5,gt(Cn,.6),ft,xt);for(let Q=Math.ceil(ft/6)*6;Q<xt;Q+=6){let Mt=ge(Q),Wt=Math.min(le(Q,Mt.XL-1),le(Q,Mt.XR+1));if(Wt>-3.4){let Kt=Zt=>Zt;for(let[Zt,jt]of[[Mt.XL-.38,-1],[Mt.XR+.38,1]]){let Pt=ge(Math.min(xt,Q+6)),Tt=jt<0?Pt.XL-.38:Pt.XR+.38;Qt(()=>Kt(Zt),()=>Kt(Zt),...jt<0?[-4,-1.4]:[-1.4,-4],gt(Cn,.88),Q,Math.min(xt,Q+6),I,6)}}else if(Math.round(Q/6)%5===0){let Kt=(Mt.XL+Mt.XR)/2,Zt=(Mt.XR-Mt.XL)/2,jt=Zt>9?3:2;for(let Pt=0;Pt<jt;Pt++)he(Q,Kt+(Pt-(jt-1)/2)*Zt*.75,-.8,.8,Wt-2,-2.4,-.8,.8,gt(Cn,.92));he(Q,Kt,-Zt,Zt,-2.4,-1.5,-1.1,1.1,Cn)}}for(let Q=Math.ceil(ft/30)*30;Q<xt;Q+=30)!/city|nh6|nh8/.test(ge(Q).ty)&&F[1]-F[0]>90&&Ve(Q+15,ge(Q+15).XL-.24,1,8);if(ot){let Q=(F[0]+F[1])/2;if(Q>=_&&Q<T&&!/sea|metro/i.test(F[4]||"")){let Mt=le(Q,0)+.1,Wt=P("#45454b");for(let Kt=-170;Kt<170;Kt+=34)I.up(ut(v,Q-5,Kt,le(Q-5,Kt)+.12),ut(v,Q-5,Kt+34,le(Q-5,Kt+34)+.12),ut(v,Q+5,Kt+34,le(Q+5,Kt+34)+.12),ut(v,Q+5,Kt,le(Q+5,Kt)+.12),Wt);for(let Kt=0;Kt<7;Kt++){let Zt=-70+V()*150,jt=V()<.5;Mc(I,K(v,Q+(jt?2.4:-2.4),Zt,le(Q,Zt)+.14,jt?0:Math.PI),V,Sn(["car","auto","scoot","van","bus"],V))}}}}for(let F of Yt){let j=ge((F[0]+F[1])/2),ft=j.OL-j.OR>2,xt=ft?[[j.XL-.5,j.OR+.6],[j.OL-.6,j.XR+.5]]:[[j.XL-.5,j.XR+.5]],mt=Math.max(F[0],_),lt=Math.min(F[1],T),ot=4,Nt=new De,Q=0,Mt=xt.map(([Kt,Zt])=>{let jt=(Kt+Zt)/2,Pt=(Zt-Kt)/2,Tt=Math.min(3.6,Pt*.62),Ht=[[Kt,-.4],[Kt,1.5],[Kt,ot]];for(let pe=1;pe<10;pe++){let Ae=Math.PI*(1-pe/10);Ht.push([jt+Pt*Math.cos(Ae),ot+Tt*Math.sin(Ae)])}return Ht.push([Zt,ot],[Zt,1.5],[Zt,-.4]),Q=Math.max(Q,ot+Tt),Ht}),Wt=Q+1.6;if(lt>mt){let Kt=Math.max(1,Math.ceil((lt-mt)/6));Mt.forEach((Zt,jt)=>{let Pt=Zt[0][0],Tt=Zt[Zt.length-1][0];for(let Ht=0;Ht<Kt;Ht++){let pe=kt(mt,lt,Ht/Kt),Ae=kt(mt,lt,(Ht+1)/Kt),ke=(pe+Ae)/2,sn=Math.abs((ke%18+18)%18-9)/9,ze=Math.max(0,1-Math.min(ke-F[0],F[1]-ke)/40);for(let Le=0;Le<Zt.length-1;Le++){let an=Zt[Le],yn=Zt[Le+1],pn=(an[1]+yn[1])/2,fi=.24+.5*(1-sn)*Math.max(.35,1-Math.abs(pn-4.2)/6)+ze*.3;Nt.quad(ut(v,pe,...an),ut(v,pe,...yn),ut(v,Ae,...yn),ut(v,Ae,...an),gt(pn<2.2?ei([.82,.78,.66],[.8,.84,.88],ze):ei([.6,.55,.46],[.75,.8,.85],ze),fi*(.94+.1*Ke(Math.round(ke),Le))))}Nt.up(ut(v,pe,Pt,.015),ut(v,pe,Tt,.015),ut(v,Ae,Tt,.015),ut(v,Ae,Pt,.015),gt([.34,.33,.32],.35+.45*(1-sn)+ze*.4));for(let Le of jt?[j.OL+.14,j.OE-.14]:[j.L+.14,ft?j.OR-.14:j.OE-.14])Nt.up(ut(v,pe,Le-.06,.04),ut(v,pe,Le+.06,.04),ut(v,Ae,Le+.06,.04),ut(v,Ae,Le-.06,.04),[.5,.48,.42])}for(let Ht=1;Ht<j.A.n;Ht++)for(let pe of ft?[(jt?j.OL:j.L)+Ht*j.w]:[j.L+Ht*j.w,j.OL+Ht*j.w])for(let Ae=Math.ceil(mt/9)*9;Ae<lt;Ae+=9)Nt.up(ut(v,Ae,pe-.07,.04),ut(v,Ae,pe+.07,.04),ut(v,Ae+3,pe+.07,.04),ut(v,Ae+3,pe-.07,.04),[.5,.48,.42]);for(let Ht=Math.ceil(mt/18)*18;Ht<lt;Ht+=18)for(let pe of[Pt+.12,Tt-.12])Nt.box(K(v,Ht,pe,0),-.1,.1,4.4,4.62,-.9,.9,[1,.93,.74])}),v.g.add(new gn(re(Nt.geo()),zt))}for(let[Kt,Zt]of[[F[0],-1],[F[1],1]]){if(Kt<_||Kt>=T)continue;let jt=Le=>gt(P("#b0a898"),.92+Ke(Le,3)*.16),Pt=Kt+Zt*.35,Tt=(Le,an,yn=Pt)=>ut(v,yn,Le,an),Ht=(Le,an)=>I.quad(...Zt<0?Le:[...Le].reverse(),an),pe=j.XL-10,Ae=j.XR+10;Mt.forEach(Le=>{let an=(Le[0][0]+Le[Le.length-1][0])/2;for(let yn=0;yn<Le.length-1;yn++){let pn=Le[yn],fi=Le[yn+1];Math.abs(pn[0]-fi[0])>.01&&Ht([Tt(...pn),Tt(...fi),Tt(fi[0],Wt),Tt(pn[0],Wt)],jt(yn));let Cr=Qr=>{let Fi=Qr[0]-an,Oi=Math.max(0,Qr[1]-ot),xs=Math.hypot(Fi,Oi)||1;return[Qr[0]+Fi/xs*.5,Qr[1]+Oi/xs*.5]},gs=Kt+Zt*.6;Ht([Tt(...pn,gs),Tt(...fi,gs),Tt(...Cr(fi),gs),Tt(...Cr(pn),gs)],yn&1?Hn:Fs);let Ra=[Tt(...pn,Kt),Tt(...fi,Kt),Tt(...fi,gs),Tt(...pn,gs)];I.quad(...Zt<0?Ra:Ra.reverse(),gt(Cn,.7))}});let ke=[pe,...xt.flat(),Ae];for(let Le=0;Le<ke.length;Le+=2)for(let an=-.5;an<Wt;an+=(Wt+.5)/5)for(let yn=0;yn<3;yn++)Ht([Tt(kt(ke[Le],ke[Le+1],yn/3),an),Tt(kt(ke[Le],ke[Le+1],(yn+1)/3),an),Tt(kt(ke[Le],ke[Le+1],(yn+1)/3),an+(Wt+.5)/5),Tt(kt(ke[Le],ke[Le+1],yn/3),an+(Wt+.5)/5)],jt(yn*7+Math.round(an*9)+Le));let sn=K(v,Kt,(pe+Ae)/2,0),ze=(Ae-pe)/2;I.box(sn,-ze-.6,ze+.6,Wt,Wt+.8,...Zt<0?[-.6,.9]:[-.9,.6],Cn),Ht([Tt(pe,Wt+.7),Tt(Ae,Wt+.7),Tt(Ae,18.4),Tt(pe,18.4)],P("#6b5f52")),F[2]&&we(u0(F[2],F[3]>=1?F[3].toFixed(1)+" km":Math.round(F[3]*100)*10+" m"),7.5,1.25,Kt+Zt*.66,ft?(xt[0][0]+xt[0][1])/2:(pe+Ae)/2,Wt-.75,Zt<0?0:Math.PI)}}for(let F of Vt){let j=ue(F),ft=Math.max(F.s-x,_),xt=Math.min(F.s+x,T),mt=ge(F.s),lt=Zt=>Zt>=_&&Zt<T,ot=c.city||dt===rs.city,Nt=P("#c9c2b4"),Q=P("#b8312f"),Mt=P("#efe6d0"),Wt=P("#dfe6ea");if(j==="toll"){let Zt=K(v,F.s,0,0);if(lt(F.s)){let jt=mt.XL-2.2,Pt=mt.XR+2.2;I.box(Zt,jt,Pt,5.5,6.9,-7,7,Wt),I.box(Zt,jt-.1,Pt+.1,5.9,6.5,-7.1,7.1,P("#1f5fa8"));for(let Ht=jt+2;Ht<Pt-1;Ht+=4)S.box(Zt,Ht-.8,Ht+.8,5.42,5.5,-4,4,[1,.96,.85]),vt.push(...ut(v,F.s,Ht,5.3));let Tt=[];for(let Ht=0;Ht<=mt.A.n;Ht++)Tt.push(Ht?mt.L+Ht*mt.w:mt.L-.35);for(let Ht=0;Ht<=mt.A.n;Ht++)Tt.push(Ht<mt.A.n?mt.OL+Ht*mt.w:mt.OE+.35);for(let Ht of Tt)I.box(Zt,Ht-.2,Ht+.2,0,.26,-9,9,hi),I.box(Zt,Ht-.18,Ht+.18,0,5.5,-5.2,-4.9,Yn),I.box(Zt,Ht-.18,Ht+.18,0,5.5,4.9,5.2,Yn),I.box(Zt,Ht-.2,Ht+.2,.26,2.5,-1.1,1.1,Wt),Js(S,Zt,Ht+.22,1,1.2,2.1,-.8,.8,1),Js(S,Zt,Ht-.22,-1,1.2,2.1,-.8,.8,1),I.box(Zt,Ht-.06,Ht+.06,.2,1.2,-2.6,-2.45,hi),I.box(Zt,Ht-.05,Ht+.05,1.1,4,-2.56,-2.48,Q),S.box(Zt,Ht-.16,Ht+.16,4.6,4.9,7.05,7.2,[.2,1,.35]);we(fa([F.mr&&F.mr!==F.en?F.mr:F.en,F.en===F.mr?"TOLL PLAZA":F.en.toUpperCase()],"#1f5fa8",1024,128),Math.min(12,(Pt-jt)*.6),1.2,F.s-7.15,(mt.XL+mt.OR)/2+1,6.2,0),I.box(K(v,F.s-4,jt-9,0),-3.5,3.5,-.4,3.4,-7,7,Mt)}continue}if(xt>ft&&(ce(j==="bus"&&ot?-9:-40,jt=>jt.XL,jt=>j==="bus"&&ot?-.02:-.05,P(j==="bus"?"#8e8c86":"#a3988a"),ft,xt),j==="bus"&&(ce(-8.6,-1.95,.16,Nt,ft,xt),Qt(-1.95,-1.95,.16,-.03,gt(Nt,.8),ft,xt),ce(-2.15,-1.95,.17,hi,ft,xt),Qt(-8.6,-8.6,-.05,.16,gt(Nt,.8),ft,xt))),j==="bus"){let Zt=Ze/2-1.6;for(let Pt=0;Pt<(ot?2:3);Pt++){let Tt=F.s+Zt-16+Pt*8;if(!lt(Tt))continue;let Ht=K(v,Tt,0,.16),pe=ot?Wt:Q;I.box(Ht,-8.3,-3.5,2.95,3.1,-4,4,pe),I.box(Ht,-3.56,-3.44,2.75,3.15,-4,4,ot?P("#1f6fb2"):Mt);for(let Ae of[-3.6,3.6])I.box(Ht,-7.95,-7.8,0,3,Ae-.06,Ae+.06,Yn);I.box(Ht,-7.95,-7.85,ot?1.9:0,ot?2.95:2.2,-4,4,ot?Wt:Mt),I.box(Ht,-7.6,-7.1,.4,.48,-2.8,2.8,P("#8a5a35"));for(let Ae of[-2.4,2.4])I.box(Ht,-7.4,-7.3,0,.4,Ae-.05,Ae+.05,Yn);S.box(Ht,-6.4,-5.4,2.9,2.95,-1.2,1.2,[1,.95,.82]),vt.push(...ut(v,Tt,-5.9,2.9)),Pt===0&&I.box(Ht,-7.7,-4.6,.3,2.4,4.02,4.12,Yn)}if((Pt=>!!lt(Pt))(F.s+Zt-22.5)){let Pt=F.s+Zt-22.5,Tt=-6;for(let Ht of[-2,2])he(Pt,Tt+Ht,-.06,.06,0,3.9,-.06,.06,Yn);he(Pt,Tt,-2.3,2.3,2.5,3.95,.02,.08,Q),we(fa([F.mr||F.en,...F.mr&&F.mr!==F.en?[F.en.toUpperCase()]:[]],"#b8312f",512,160),4.5,1.4,Pt,Tt,3.22,0);{let Ht=v.g.children[v.g.children.length-1].clone(),pe=K(v,Pt+.1,Tt,0);Ht.rotation.y+=Math.PI,Ht.position.set(pe.x,3.22,pe.z),v.g.add(Ht)}}if(!ot&&lt(F.s)){let Pt=K(v,F.s-2,-27,-.1);I.box(Pt,-5,5,0,4.6,-15,15,Mt),I.box(Pt,-5.4,9,4.6,4.95,-15.6,15.6,Q);for(let Tt=-13;Tt<=13;Tt+=5.2)I.box(Pt,8,8.3,0,4.6,Tt-.15,Tt+.15,Mt),Js(S,Pt,5.04,1,1,3,Tt-1.6,Tt+1.6,V()<.8?1:.35);S.box(Pt,5.5,8.5,4.5,4.6,-12,12,[.8,.74,.6]),we(fa([(F.mr||F.en)+" \u092C\u0938\u0938\u094D\u0925\u093E\u0928\u0915"],"#b8312f",1024,96),13,1.2,F.s-2,-17.9,5.7,Math.PI/2),I.box(Pt,8.8,9,5.05,6.35,-6.6,6.6,Q);for(let Tt=0;Tt<3;Tt++){let Ht=F.s+[-27,24,31][Tt];lt(Ht)&&Mc(I,K(v,Ht,-16-Tt%2*2,-.04,Tt?-.35:.35),V,"bus")}}}else{if(lt(F.s)){let Zt=K(v,F.s,-30,-.1),jt=P(j==="truck"?"#d98a3a":"#e9d9b8"),Pt=j==="food";I.box(Zt,-6,6,0,Pt?5.5:3.6,-13,13,jt),I.box(Zt,-6.6,Pt?9:10.5,Pt?5.5:3.6,Pt?5.9:3.8,-13.8,13.8,P(Pt?"#c0392b":"#7d7468"));for(let Tt=-11;Tt<=11;Tt+=4.4)I.box(Zt,8.2,8.4,0,Pt?5.5:3.6,Tt-.1,Tt+.1,Yn),Js(S,Zt,6.04,1,.6,Pt?3.4:2.5,Tt-1.6,Tt+1.6,1),Pt||(I.box(Zt,7,9.4,.7,.76,Tt-.5,Tt+.5,P("#8a5a35")),xr(I,K(v,F.s-Tt-1,-21.4,-.05,V()*6),V));for(let Tt=-12;Tt<=12;Tt+=1.2)S.box(Zt,10.4,10.5,Pt?5.2:3.4,Pt?5.32:3.52,Tt-.05,Tt+.05,Sn([[1,.8,.3],[.4,1,.5],[1,.4,.4],[.5,.7,1]],V));vt.push(...ut(v,F.s-8,-20,3.4),...ut(v,F.s+8,-20,3.4)),we(fa([F.mr&&F.mr!==F.en?F.mr:F.en,j==="truck"?"\u0922\u093E\u092C\u093E  \xB7  PARKING":"FOOD PLAZA"],j==="truck"?"#1f5fa8":"#b8312f",768,160),9,1.8,F.s,-19.2,Pt?7:4.9,Math.PI/2),I.box(Zt,10.5,10.7,Pt?5.9:3.8,Pt?8:5.9,-4.7,4.7,Yn)}for(let Zt=0;Zt<6;Zt++){let jt=F.s-36+Zt*12+V()*4;lt(jt)&&Math.abs(jt-F.s)>5&&Mc(I,K(v,jt,-13.5-V()*2,-.03,(V()<.5?0:Math.PI)+.2),V,Sn(j==="truck"?["truck","truck","jeep"]:["car","bus","jeep","van","car"],V))}}let Kt=j==="truck"?3:xt>ft?Math.round((xt-ft)/(ot?6:7)*(e.saver?.5:1)):0;for(let Zt=0;Zt<Kt;Zt++){let jt=ft+V()*Math.max(0,xt-ft);if(Math.abs(jt-F.s-Ze*.3)<9&&j==="bus"){xr(I,K(v,jt,-6-V()*1.1,.16,V()*6.28),V);continue}xr(I,K(v,jt,j==="bus"?-4.6-V()*3:-11-V()*8,j==="bus"?.16:-.04,V()*6.28),V)}}if(dt===rs.city||dt.hs>1.5&&Vt.length)for(let F of[1,0])for(let j=_+6;j<T-4;){let ft=8+V()*5,xt=j+ft/2,mt=ge(xt);if(j+=ft+(V()<.25?6:.6),mt.ty==="acx"||_n(xt,60)||Gn(xt)||Vn(xt)&&F||V()<.12)continue;let lt=1+(V()*(dt===rs.city?4:2)|0),ot=3.5+lt*3.1-3.1,Nt=8+V()*3,Q=F?mt.XL-(mt.ty==="city"?13.5:15):mt.XR+(mt.ty==="city"?4.6:8),Mt=K(v,xt,Q,le(xt,Q)),Wt=F?-1:1,Kt=P(Sn(x0,V)),Zt=(Tt,Ht)=>Wt>0?[Tt,Ht]:[-Ht,-Tt];I.box(Mt,...Zt(0,Nt),-.5,ot+.4,-ft/2,ft/2,Kt,gt(Kt,.8));let jt=-Wt,Pt=Wt>0?-.03:.03;for(let Tt=-ft/2+.4,Ht=0;Tt+3<ft/2+.2;Tt+=3.4,Ht++)Js(S,Mt,Pt,jt,.25,2.5,Tt,Tt+2.9,V()<.8?1:.2),I.box(Mt,...Zt(-.9,0),2.75,2.85,Tt-.1,Tt+3,P(Sn(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],V))),I.box(Mt,...Zt(-.14,0),2.9,3.6,Tt,Tt+2.9,P(Sn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],V)));for(let Tt=1;Tt<lt;Tt++)for(let Ht=-ft/2+1;Ht<ft/2-1.4;Ht+=2.6)Js(S,Mt,Pt,jt,.9+Tt*3.1,2.3+Tt*3.1,Ht,Ht+1.3,V()<.6?1:.25);for(let Tt=1;Tt<lt;Tt++)V()<.6&&I.box(Mt,...Zt(-.9,0),Tt*3.1+.35,Tt*3.1+.45,-ft/2+.6,ft/2-.6,gt(Kt,.85))}}function on(){let v=c.K,_=v.truck?j_(v,c,gi):$_(v,c),T=tn(J_(v,c,gi&&!e.phone)),I=tn(new ur({map:T,alphaTest:.45,roughness:.4,metalness:.05,envMap:nt.envMap}));It=I;for(let S of _){let bt=S.o,vt=new ri,Vt=(dt,St,re)=>{let Yt=new gn(tn(dt),St);return Yt.castShadow=re>0,Yt.receiveShadow=re>=0,vt.add(Yt),Yt};for(let[dt,St,re]of[[bt.body,nt,1],[bt.det,nt,0],[bt.tx,I,1],[bt.gls,it,0],[bt.glow,wt,-1],[bt.lamp,at,-1],[bt.tail,H,-1],[bt.amb,st,-1]])dt.empty||Vt(dt.geo(),St,re);if(bt.led){let dt=new Xn,St=[];for(let re of[0,1,2,0,2,3])St.push(...bt.led[re]);dt.setAttribute("position",new cn(St,3)),dt.setAttribute("uv",new cn([0,0,1,0,1,1,0,0,1,1,0,1],2)),Vt(dt,Ct,-1)}let V={g:vt,off:S.off,h:S.h,leaf:[]};for(let[dt,St,re]of bt.doors||[]){let Yt=Vt(St.geo(),nt,0);Yt.position.set(-v.W-.06,0,dt),Yt.userData.k=re,V.leaf.push(Yt)}for(let dt of bt.gate||[])ht.push(V.off-dt);L.add(vt),$n.push(V);for(let dt of bt.wh)for(let St of[1,-1])xa.push({c:V,z:dt.z,x:St*(dt.x-(dt.dual?.13:0)),r:v.r,w:dt.dual?1.9:1})}Ds=new Ws(tn(X_(gi?30:16).geo()),Jt,xa.length),Ds.frustumCulled=!1,Ds.castShadow=!0,L.add(Ds),Ti.push(Ds)}function Re(v){let _={i:v,s0:v*Jn,cx:fo(v*Jn),g:new ri,own:[],T:[]},T=_.s0,I=T+Jn,S=new De,bt=new De,vt=[],Vt=[],V=kh(Te+v*7919),dt=se(T+Jn/2),St=V()<dt[2]?dt[1]:dt[0],re=yt.filter(tt=>tt.s+x+60>T&&tt.s-x-60<I),Yt=tt=>(_.own.push(tt),tt),$t=P("#e2cf9c"),Qt=P("#7d7866"),ce=P("#6b5f52"),he=P("#f3f7fb"),we=P("#8d8560"),Ve=[];for(let tt=0;tt<=ai;tt++)Ve.push(T+Jn*tt/ai);let fn=Lt.filter(tt=>tt[1]>T-40&&tt[0]<I+40);for(let tt of fn)for(let F of[tt[0],tt[1]])F>T+.1&&F<I-.1&&Ve.push(F-.002,F+.002);Ve.sort((tt,F)=>tt-F);let _n=Ve.map(tt=>{let F=se(tt);return u.map(j=>ut(_,tt,j,le(tt,j,F)))});for(let tt=0;tt<Ve.length-1;tt++){if(Ve[tt+1]-Ve[tt]<.01)continue;let F=(Ve[tt]+Ve[tt+1])/2,j=Ve[tt+1]-Ve[tt],ft=Math.min(ai-1,Math.floor((F-T)/Jn*ai)),xt=se(F),mt=ae(F),lt=mt>.15&&Y.some(Q=>(Q[2]>20||Q[3]==="f")&&F>Q[0]-Q[5]&&F<Q[1]+Q[5]),ot=Ce(xt,"sea"),Nt=Ce(xt,"lag");for(let Q=0;Q<u.length-1;Q++){let Mt=(u[Q]+u[Q+1])/2,Wt=_n[tt][Q],Kt=_n[tt][Q+1],Zt=_n[tt+1][Q+1],jt=_n[tt+1][Q],Pt=Ke(v*ai+ft,Q+50)<xt[2]?xt[1]:xt[0],Tt=Pt.fld&&Math.abs(Mt)>28&&Ke(Math.floor(F/45),Q*3+1)<Pt.fld?Ke(Math.floor(F/60),Q+9):Ke(v*ai+ft,Q),Ht=(Wt[1]+Kt[1]+Zt[1]+jt[1])/4,pe=Math.max(Math.abs(Wt[1]-Kt[1])/(u[Q+1]-u[Q]),Math.abs(Wt[1]-jt[1])/j),Ae=gt(P(Pt.g[Tt*Pt.g.length|0]),.93+Ke(v*ai+ft,Q+7)*.14);(!Pt.fld||Pt.mt>300)&&(Ae=ei(Ae,P(Pt.g[0]),.82)),ot>.5&&Mt>28&&Ht<-1.3-h?Ae=gt($t,.95+Ke(ft,Q)*.08):Nt>.5&&Mt<-30&&Ht<-2-h||mt>.15&&!lt?Ae=we:pe>.95?Ae=ei(Pt.mt>200||Pt.tc?ce:Qt,Ae,.15+Ke(ft+v*ai,Q)*.35):Mt>-14&&Mt<18&&Ht<2&&(Ae=gt(Ae,.9)),Pt.sn&&Ht>Pt.sn*(.8+.4*Ke(v*ai+ft,Q+3))&&(Ae=pe>1.3?ei(Ae,he,.45):gt(he,.93+Ke(ft,Q)*.07)),S.up(Wt,Kt,Zt,jt,Ae)}}if(Ce(dt,"sea")>.05){for(let tt=0;tt<ai;tt++)for(let[F,j]of[[38,80],[80,200],[200,420],[420,900]]){let ft=T+Jn*tt/ai,xt=ft+Jn/ai;S.up(ut(_,ft,F,-2.5-h),ut(_,ft,j,-2.5-h),ut(_,xt,j,-2.5-h),ut(_,xt,F,-2.5-h),gt(P(F<50?"#58b3b4":F<120?"#2f93a8":"#1f7596"),.94+Ke(v*ai+tt,F)*.13))}if(V()<.45){let tt=K(_,T+V()*Jn,170+V()*260,-2.5-h,V()*6),F=[Ee(tt,0,1.2,-2.5),Ee(tt,0,1.2,3),Ee(tt,0,8,0)],j=P("#f5f0e4");S.box(tt,-1.1,1.1,0,1,-4,4,P(Sn(["#b8433a","#2f5f8f","#e0a63a"],V))),S.tri(F[0],F[1],F[2],j),S.tri(F[1],F[0],F[2],j)}}if(Ce(dt,"vr")&&(v%7+7)%7===3){let tt=K(_,T+40,330,-2.5-h),F=P("#6e6157");for(let ft=0;ft<7;ft++){let xt=Ee(tt,(V()-.5)*70,0,(V()-.5)*60);ps(S,xt[0],xt[1],xt[2],16+V()*12,6+V()*4,F,V)}go.temple(S,{...tt,y:tt.y+7},V);let j={...Ee(tt,30,0,10)};S.box(tt,24,34,0,14,-5,5,P("#9a8f82")),S.box(tt,27,31,14,38,-2,2,P("#8e8070"));{let ft=Ee(tt,29,40,0);ps(S,...ft,2.2,2.6,P("#8e8070"),V)}}if(Ce(dt,"lag")>.05){for(let tt=0;tt<ai;tt+=2){let F=T+Jn*tt/ai,j=F+Jn/ai*2;S.up(ut(_,F,-230,-2.1-h),ut(_,F,-34,-2.1-h),ut(_,j,-34,-2.1-h),ut(_,j,-230,-2.1-h),gt(P("#5d9a96"),.94+Ke(v,tt)*.12))}if(V()<.35){let tt=K(_,T+V()*Jn,-80-V()*50,-2.1-h,V()*.6),F=P("#8a6a45");S.box(tt,-2,2,0,1,-8,8,P("#4a3524")),S.box(tt,-1.7,1.7,1,2.6,-5.5,6,F),S.gable(tt,-2.1,2.1,2.6,1,-6,6.5,P("#b08d5c"),F)}}for(let tt of _t){let F=tt[5],j=tt[2],ft=tt[3],xt=Math.max(tt[0]-F,T),mt=Math.min(tt[1]+F,I);if(mt<=xt)continue;if(ft!=="f")if(j<20)for(let[Wt,Kt]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])S.up(ut(_,xt,Wt,-j*.8),ut(_,xt,Kt,-j*.8),ut(_,mt,Kt,-j*.8),ut(_,mt,Wt,-j*.8),gt(P("#3f86a0"),.95+Ke(v,Wt)*.1));else{let Wt=(tt[0]+tt[1])/2,Kt=Math.min(16,(tt[1]-tt[0])*.16);for(let Zt=0;Zt<2;Zt++){let jt=Math.max(xt,Wt-Kt+Zt*Kt),Pt=Math.min(mt,Wt+Zt*Kt);if(Pt>jt)for(let[Tt,Ht]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])S.up(ut(_,jt,Tt,-j+Math.max(Math.abs(Tt),0)*.11+1.4),ut(_,jt,Ht,-j+Math.abs(Ht)*.11+1.4),ut(_,Pt,Ht,-j+Math.abs(Ht)*.11+1.4),ut(_,Pt,Tt,-j+Math.abs(Tt)*.11+1.4),gt(P("#6fa9b4"),.95+Zt*.06))}}if(h||c)continue;let lt=ft==="m"?4:30,ot=Math.max(tt[0]-lt,T),Nt=Math.min(tt[1]+lt,I),Q=P(ft==="a"?"#8f9aa4":"#6f7c8a"),Mt=P("#bdb6a8");if(!(Nt<=ot))if(ft==="v"){let Wt=(Kt,Zt,jt,Pt,Tt)=>{Rt(S,_,ot,Nt,[Zt,jt],[Zt,Pt],Tt),Rt(S,_,ot,Nt,[Kt,Pt],[Kt,jt],Tt),Rt(S,_,ot,Nt,[Zt,Pt],[Kt,Pt],gt(Tt,1.08))};if(Wt(-3.6,-3.3,-1.1,.5,Mt),Wt(8,8.3,-1.1,.5,Mt),Rt(S,_,ot,Nt,[8,-.95],[-3.3,-.95],gt(Mt,.8)),tt[2]>50){Rt(S,_,ot,Nt,[8.3,-3.4],[8.3,-1.1],Mt),Rt(S,_,ot,Nt,[-3.6,-1.1],[-3.6,-3.4],Mt),Rt(S,_,ot,Nt,[-3.6,-3.4],[8.3,-3.4],gt(Mt,.7));for(let Kt=Math.ceil((ot-tt[0])/40)*40+tt[0];Kt<Nt;Kt+=40){let Zt=le(Kt,2,0);if(Zt>-6)continue;let jt=K(_,Kt,2.35,0);for(let Pt=0;Pt<4;Pt++){let Tt=kt(Zt-2,-3.4,Pt/4),Ht=kt(Zt-2,-3.4,(Pt+1)/4),pe=3.6-Pt*.45;S.box(jt,-pe,pe,Tt,Ht,-pe*.55,pe*.55,Mt)}}}else for(let jt=Math.floor((ot-tt[0])/16)*16+tt[0];jt<Nt;jt+=16)for(let Pt=0;Pt<8;Pt++){let Tt=jt+16*Pt/8,Ht=jt+16*(Pt+1)/8;if(Tt<ot-.01||Tt>=Nt)continue;let pe=an=>{let yn=Je((an*16-8)/6.4,-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-yn*yn))},Ae=Math.min(le(Tt,0),le(Ht,0))-2,ke=Pt===0||Pt===7,sn=ke?Math.min(Ae,-4):pe(Pt/8),ze=ke?Math.min(Ae,-4):pe((Pt+1)/8),Le=gt(P("#8d7f6d"),.92+Ke(Math.round(Tt),Pt)*.14);if(S.quad(ut(_,Tt,8.3,sn),ut(_,Ht,8.3,ze),ut(_,Ht,8.3,-1.1),ut(_,Tt,8.3,-1.1),Le),S.quad(ut(_,Ht,-3.6,ze),ut(_,Tt,-3.6,sn),ut(_,Tt,-3.6,-1.1),ut(_,Ht,-3.6,-1.1),Le),!ke)S.quad(ut(_,Tt,-3.6,sn),ut(_,Ht,-3.6,ze),ut(_,Ht,8.3,ze),ut(_,Tt,8.3,sn),gt(Le,.75));else{let an=Pt?Tt:Ht,yn=Pt?1:-1,pn=[ut(_,an,-3.6,Ae),ut(_,an,8.3,Ae),ut(_,an,8.3,pe(Pt?Pt/8:1/8)),ut(_,an,-3.6,pe(Pt?Pt/8:1/8))];S.quad(...Pt?pn:pn.reverse(),gt(Le,.8))}}}else{for(let Wt of[0,4.7])Rt(S,_,ot,Nt,[Wt+2,-2.6],[Wt+2,-.3],Q),Rt(S,_,ot,Nt,[Wt-2,-.3],[Wt-2,-2.6],Q),Rt(S,_,ot,Nt,[Wt-2,-2.6],[Wt+2,-2.6],Q);for(let Wt of[-2.6,7.3])Rt(S,_,ot,Nt,[Wt+.06,.75],[Wt-.06,.75],P("#c7ced6")),Rt(S,_,ot,Nt,[Wt+.05,.65],[Wt+.05,.75],Q),Rt(S,_,ot,Nt,[Wt-.05,.75],[Wt-.05,.65],Q);if(ft==="m")for(let Wt of[tt[0]+1,(tt[0]+tt[1])/2,tt[1]-1])Wt>=T&&Wt<I&&S.box(K(_,Wt,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,P("#b9b2a4"));else if(ft==="r"||ft==="o")for(let Wt=Math.ceil(ot/30)*30;Wt<Nt;Wt+=30)S.box(K(_,Wt,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,P("#b9b2a4"));else{let Wt=(tt[0]+tt[1])/2,Kt=(tt[1]-tt[0])*.36,Zt=jt=>-4-(j-26)*Math.pow(Math.min(1,Math.abs(jt-Wt)/Kt),2);for(let jt=Math.max(T,Math.ceil((Wt-Kt)/10)*10);jt<Math.min(I,Wt+Kt);jt+=10)for(let Pt of[-3,7.7]){let Tt=Math.min(jt+10,Wt+Kt),Ht=ut(_,jt,Pt,Zt(jt)),pe=ut(_,Tt,Pt,Zt(Tt)),Ae=1.6,ke=an=>[an[0],an[1]+Ae,an[2]],sn=an=>[an[0],an[1]-Ae,an[2]],ze=.9,Le=(an,yn)=>[an[0]+yn,an[1],an[2]];S.quad(Le(sn(Ht),ze),Le(sn(pe),ze),Le(ke(pe),ze),Le(ke(Ht),ze),Q),S.quad(Le(sn(pe),-ze),Le(sn(Ht),-ze),Le(ke(Ht),-ze),Le(ke(pe),-ze),Q),S.up(Le(ke(Ht),-ze),Le(ke(Ht),ze),Le(ke(pe),ze),Le(ke(pe),-ze),gt(Q,1.1)),S.quad(Le(sn(Ht),-ze),Le(sn(pe),-ze),Le(sn(pe),ze),Le(sn(Ht),ze),gt(Q,.7))}for(let jt=Math.ceil(ot/30)*30;jt<Nt;jt+=30){let Pt=Math.abs(jt-Wt)<Kt,Tt=Pt?Zt(jt):le(jt,2,0)-2;if(Tt<-3.5)for(let Ht of[-3,7.7])S.box(K(_,jt,Ht,0),-.7,.7,Tt,-2.6,-.7,.7,Q);Pt&&Tt<-6&&S.box(K(_,jt,2.35,0),-5.3,5.3,Tt-.5,Tt+.5,-.5,.5,Q)}}if(ft==="r"&&tt[1]-tt[0]>=160){let Wt=tt[0]-5,Kt=tt[1]+5,Zt=Math.max(Wt,T),jt=Math.min(Kt,I),Pt=Ls?9.4:8.6;if(jt>Zt)for(let Tt of[-2.9,7.6])Rt(S,_,Zt,jt,[Tt+.2,Pt],[Tt-.2,Pt],Q),Rt(S,_,Zt,jt,[Tt+.2,Pt-.45],[Tt+.2,Pt],Q),Rt(S,_,Zt,jt,[Tt-.2,Pt],[Tt-.2,Pt-.45],Q),Rt(S,_,Zt,jt,[Tt-.2,Pt-.45],[Tt+.2,Pt-.45],Q);for(let Tt=Wt,Ht=0;Tt<=Kt+.1;Tt+=10,Ht++)if(!(Tt<T||Tt>=I)){for(let pe of[-2.9,7.6])if(S.box(K(_,Tt,pe,0),-.14,.14,-.6,Pt,-.16,.16,Q),Tt+10<=Kt+.1)for(let Ae of[1,-1]){let ke=Ht%2?[-.3,Pt-.2]:[Pt-.2,-.3],sn=ut(_,Tt,pe,ke[0]),ze=ut(_,Tt+10,pe,ke[1]),Le=.17,an=[[sn[0],sn[1]-Le,sn[2]],[ze[0],ze[1]-Le,ze[2]],[ze[0],ze[1]+Le,ze[2]],[sn[0],sn[1]+Le,sn[2]]];S.quad(...Ae>0?an:an.reverse(),Q)}S.box(K(_,Tt,2.35,0),-5.2,5.2,Pt-.5,Pt-.1,-.12,.12,Q)}}else if(ft==="m")for(let Wt=Math.ceil(ot/5)*5;Wt<Nt;Wt+=5)for(let Kt of[-2.6,7.3])S.box(K(_,Wt,Kt,0),-.05,.05,-.4,.75,-.05,.05,Q)}}for(let tt of c?[]:fn){let F=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let mt=1;mt<10;mt++){let lt=Math.PI*(1-mt/10);F.push([2.35+5.85*Math.cos(lt),3.8+5*Math.sin(lt)])}F.push([8.2,3.8],[8.2,1.4],[8.2,-1]);let j=Math.max(tt[0],T),ft=Math.min(tt[1],I),xt=new De;if(ft>j){let mt=Math.max(1,Math.ceil((ft-j)/6));for(let lt=0;lt<mt;lt++){let ot=kt(j,ft,lt/mt),Nt=kt(j,ft,(lt+1)/mt),Q=(ot+Nt)/2,Mt=Math.abs((Q%24+24)%24-12)/12,Wt=Math.min(Q-tt[0],tt[1]-Q),Kt=Math.max(0,1-Wt/40);for(let Zt=0;Zt<F.length-1;Zt++){let jt=F[Zt],Pt=F[Zt+1],Tt=1-Math.abs((jt[1]+Pt[1])/2-4.4)/6,Ht=.16+.5*(1-Mt)*Math.max(.25,Tt)+Kt*.3;xt.quad(ut(_,ot,...jt),ut(_,ot,...Pt),ut(_,Nt,...Pt),ut(_,Nt,...jt),gt(ei([.62,.55,.44],[.75,.8,.85],Kt),Ht*(.94+.1*Ke(Math.round(Q),Zt))))}xt.up(ut(_,ot,-3.5,-.9),ut(_,ot,8.2,-.9),ut(_,Nt,8.2,-.9),ut(_,Nt,-3.5,-.9),gt([.4,.36,.3],.3+.4*(1-Mt)+Kt*.4))}for(let[lt,ot]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]])(lt<0?1:-1)>0?Rt(xt,_,j,ft,[lt,ot+.1],[lt,ot],[.05,.05,.06]):Rt(xt,_,j,ft,[lt,ot],[lt,ot+.1],[.05,.05,.06]);for(let lt=Math.ceil(j/24)*24;lt<ft;lt+=24)for(let[ot,Nt]of[[-3.4,.14],[7.96,.14]])xt.box(K(_,lt,ot,0),0,Nt,4.3,4.5,-.7,.7,[1,.9,.66]);_.g.add(new gn(Yt(xt.geo()),zt))}for(let[mt,lt]of[[tt[0],-1],[tt[1],1]]){if(mt<T||mt>=I)continue;let ot=jt=>gt(P("#a2988a"),.9+Ke(jt,3)*.2),Nt=mt+lt*.35,Q=(jt,Pt,Tt=Nt)=>ut(_,Tt,jt,Pt),Mt=(jt,Pt)=>S.quad(...lt<0?jt:[...jt].reverse(),Pt),Wt=12.2;for(let jt=0;jt<F.length-1;jt++){let Pt=F[jt],Tt=F[jt+1];Math.abs(Pt[0]-Tt[0])>.01&&Mt([Q(...Pt),Q(...Tt),Q(Tt[0],Wt),Q(Pt[0],Wt)].map((ke,sn)=>ke),ot(jt));let Ht=ke=>{let sn=ke[0]-2.35,ze=Math.max(0,ke[1]-3.8),Le=Math.hypot(sn,ze)||1;return[ke[0]+sn/Le*.9,ke[1]+ze/Le*.9]},pe=mt+lt*.6;Mt([Q(...Pt,pe),Q(...Tt,pe),Q(...Ht(Tt),pe),Q(...Ht(Pt),pe)],gt(P("#c9c0b0"),jt%2?1:.9));let Ae=[Q(...Pt,mt),Q(...Tt,mt),Q(...Tt,pe),Q(...Pt,pe)];S.quad(...lt<0?Ae:Ae.reverse(),gt(P("#8d8474"),.8))}if(h)for(let jt=0;jt<7;jt++)for(let Pt=0;Pt<6;Pt++){let Tt=kt(-14.5,18.5,Pt/6),Ht=kt(-14.5,18.5,(Pt+1)/6),pe=kt(-2-h,-1.2,jt/7),Ae=kt(-2-h,-1.2,(jt+1)/7);Mt([Q(Tt,pe),Q(Ht,pe),Q(Ht,Ae),Q(Tt,Ae)],ot(Pt*5+jt*3))}for(let[jt,Pt]of[[-14.5,-3.5],[8.2,18.5]])for(let Tt=-1.2;Tt<Wt;Tt+=1.675)for(let Ht=0;Ht<4;Ht++)Mt([Q(kt(jt,Pt,Ht/4),Tt),Q(kt(jt,Pt,(Ht+1)/4),Tt),Q(kt(jt,Pt,(Ht+1)/4),Tt+1.675),Q(kt(jt,Pt,Ht/4),Tt+1.675)],ot(Ht*7+Math.round(Tt*9)));let Kt=K(_,mt,2.35,0),Zt=lt<0?[-.4,.9]:[-.9,.4];if(S.box(Kt,-17.2,16.6,Wt,Wt+.8,...lt<0?[-.6,.9]:[-.9,.6],P("#bdb4a4")),S.box(Kt,-14,14,Wt+.8,Wt+2.6,...lt<0?[-.1,.9]:[-.9,.1],P("#9a9082")),Mt([Q(-14.5,Wt+.7),Q(18.5,Wt+.7),Q(18.5,18),Q(-14.5,18)].map((jt,Pt)=>jt),ce),tt[2]){let jt=Yt(u0(tt[2],tt[3]>=1?tt[3].toFixed(1)+" km":Math.round(tt[3]*1e3/10)*10+" m")),Pt=Yt(new is({map:jt,emissive:"#ffffff",emissiveMap:jt,emissiveIntensity:0})),Tt=Yt(new es(9,1.5)),Ht=new gn(Tt,Pt),pe=ut(_,mt+lt*.72,2.35,10.95);pt.push(Pt),Ht.position.set(...pe),Ht.rotation.y=-Math.atan2(Kt.rz,Kt.rx)+(lt<0?0:Math.PI),_.g.add(Ht)}}}for(let tt of Z){if(tt<T||tt>=I)continue;let F=P("#4b4b50"),j=lt=>le(tt,lt)+.08,ft=[-260,-170,-100,-60,-30,-14,-6.4];for(let lt=0;lt<ft.length-1;lt++)S.up(ut(_,tt-3.2,ft[lt],j(ft[lt])),ut(_,tt-3.2,ft[lt+1],j(ft[lt+1])),ut(_,tt+3.2,ft[lt+1],j(ft[lt+1])),ut(_,tt+3.2,ft[lt],j(ft[lt])),F);let xt=[11.2,18,30,60,100,170,260];for(let lt=0;lt<(Ce(se(tt),"sea")>.3?1:xt.length-1);lt++)S.up(ut(_,tt-3.2,xt[lt],j(xt[lt])),ut(_,tt-3.2,xt[lt+1],j(xt[lt+1])),ut(_,tt+3.2,xt[lt+1],j(xt[lt+1])),ut(_,tt+3.2,xt[lt],j(xt[lt])),F);for(let[lt,ot,Nt,Q]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])S.up(ut(_,tt-3.2,lt,Nt),ut(_,tt-3.2,ot,Q),ut(_,tt+3.2,ot,Q),ut(_,tt+3.2,lt,Nt),P("#5a5752"));for(let[lt,ot]of[[-5.2,1],[10,-1]]){let Nt=K(_,tt,lt,-.8);S.box(Nt,-.25,.25,0,1.2,ot*4-.25,ot*4+.25,P("#d8d4c8"));for(let Q=0;Q<8;Q++)S.box(Nt,-.05,.05,1,1.12,ot*4-(ot>0?(Q+1)*1.02:-Q*1.02),ot*4-(ot>0?Q*1.02:-(Q+1)*1.02),P(Q%2?"#f4f2ec":"#c62828"));S.box(Nt,-.06,.06,0,3,ot*-4.6-.06,ot*-4.6+.06,ne);for(let Q of[-.3,.3])S.box(Nt,-.16,.16,2.5,2.8,ot*-4.6+Q-.14,ot*-4.6+Q+.14,P("#e8382c"))}let mt=K(_,tt+9,-11,-.9);S.box(mt,-1.8,1.8,0,2.9,-1.8,1.8,P("#e8dfc8")),S.gable(mt,-2.2,2.2,2.9,1.1,-2.2,2.2,P("#9a4a2a"),P("#e8dfc8")),Js(bt,mt,1.84,1,1.1,2.1,-1.2,-.1,1),xr(S,K(_,tt+5.5,-7.6,-.85),V);for(let[lt,ot]of Ce(se(tt),"sea")>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let Nt=lt;for(let Q=0,Mt=2+V()*3|0;Q<Mt;Q++){let Wt=Nt+ot*2.4,Kt=K(_,tt+(ot<0?1.5:-1.5),Wt,j(Wt),ot<0?0:Math.PI);f0(S,Kt,V),Nt+=ot*7}for(let Q=0;Q<3;Q++)xr(S,K(_,tt+(V()-.5)*5,lt+ot*(V()*1.2-.8),j(lt)-.05,V()*6),V)}}if(!h&&!c){let tt=[],F=[],j=[],xt=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(let ot of[0,4.7])for(let Nt=0;Nt<8;Nt++){let Q=T+Jn*Nt/8,Mt=Q+Jn/8;for(let Wt=0;Wt<3;Wt++){let Kt=xt[Wt],Zt=xt[Wt+1];for(let[jt,Pt]of[[Q,Kt],[Q,Zt],[Mt,Zt],[Q,Kt],[Mt,Zt],[Mt,Kt]])tt.push(...ut(_,jt,ot+Pt[0],Pt[1])),F.push(Wt===0?-.5:Wt===2?.5:0,Wt===1?1:.86,0),j.push(Pt[2],(jt-T)/2.4)}}let mt=Yt(new Xn);mt.setAttribute("position",new cn(tt,3)),mt.setAttribute("normal",new cn(F,3)),mt.setAttribute("uv",new cn(j,2));let lt=new gn(mt,U);lt.receiveShadow=!0,_.g.add(lt)}let Gn=P("#9aa0a6"),Vn=P("#6e5a4a"),Hn=P("#8d959e"),hi=P("#7a3b2c");for(let tt of c?[]:[-.84,.84,3.86,5.54])Rt(S,_,T,I,[tt+.04,0],[tt-.04,0],Gn),Rt(S,_,T,I,[tt+.04,-.17],[tt+.04,0],Vn),Rt(S,_,T,I,[tt-.04,0],[tt-.04,-.17],Vn);for(let tt of c?[]:[T+30,T+90]){if(te(tt,3)||h&&yt.some(j=>Math.abs(j.s-tt)<x+4))continue;let F=yt.some(j=>Math.abs(j.s-tt)<x+8);for(let[j,ft]of[[F?-9.3:-3.3,0],[F?13.6:8,4.7]]){let xt=K(_,tt,j,0),mt=Math.sign(ft-j),lt=Math.abs(ft-j),ot=(Nt,Q)=>S.box(xt,mt>0?.1:-lt-.2,mt>0?lt+.2:-.1,Nt,Nt+Q,-.04,.04,Hn);S.box(xt,-.13,.13,-1.4,Mr+.8,-.13,.13,Hn),ot(Mr-.05,.08),ot(vr+.32,.06),S.box(xt,mt>0?.2:-.65,mt>0?.65:-.2,Mr-.16,Mr+.14,-.09,.09,hi)}}for(let tt of c?[]:[0,4.7])for(let F of[T+30,T+90])for(let j=0;j<6;j++){let ft=j/6,xt=(j+1)/6,mt=F+60*ft,lt=F+60*xt,ot=Q=>Mr-4*Q*(1-Q)*1.05,Nt=(ft+xt)/2;vt.push(...ut(_,mt,tt,ot(ft)),...ut(_,lt,tt,ot(xt)),...ut(_,mt,tt,vr),...ut(_,lt,tt,vr),...ut(_,(mt+lt)/2,tt,ot(Nt)),...ut(_,(mt+lt)/2,tt,vr))}if(h){let tt=P("#cfcabf"),F=gt(tt,.72),j=-.9-h,ft=P("#45454b"),xt=lt=>ae(lt)>.02;Rt(S,_,T,I,[7.9,-.28],[-3.2,-.28],gt(tt,.8));for(let[lt,ot,Nt,Q]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]])Rt(S,_,T,I,[ot,Nt],[ot,Q],tt),Rt(S,_,T,I,[lt,Q],[lt,Nt],tt),Rt(S,_,T,I,[ot,Q],[lt,Q],gt(tt,1.07));Rt(S,_,T,I,[8.2,-1.45],[8.2,-1.1],tt),Rt(S,_,T,I,[-3.5,-1.1],[-3.5,-1.45],tt),Rt(S,_,T,I,[5,-3.1],[8.2,-1.45],F),Rt(S,_,T,I,[-3.5,-1.45],[-.3,-3.1],F),Rt(S,_,T,I,[-.3,-3.1],[5,-3.1],gt(F,.85));for(let lt of[-.84,.84,3.86,5.54])for(let ot=T;ot<I;ot+=3)S.box(K(_,ot+1.5,lt,0),-.3,.3,-.3,-.16,-1.05,1.05,gt(tt,.7));for(let lt=Math.ceil(T/30)*30;lt<I;lt+=30){let ot=K(_,lt,2.35,0),Nt=xt(lt)?le(lt,2.35)-2:j-.4;for(let Q=0;Q<2;Q++){let Mt=Q?.85:1.25,Wt=Q?1.45:1.1;S.box(ot,-Wt,Wt,Nt,-4.5,-Mt,Mt,tt)}for(let Q=0;Q<3;Q++){let Mt=1.7+Q*.85;S.box(ot,-Mt,Mt,-4.5+Q*.48,-4.02+Q*.48,-1.25,1.25,gt(tt,.97+Q*.03))}S.box(ot,-1.15,1.15,j,j+1.1,-1.35,1.35,P("#e5c33c"))}let mt=(lt,ot,Nt,Q)=>Rt(S,_,T,I,[ot,j+Nt],[lt,j+Nt],Q,15);if(l)!te(T+Jn/2,40)&&ae(T+Jn/2)<.02&&ae(T)<.02&&ae(I)<.02&&mt(-9.2,-5.4,.1,P("#a3967c"));else{for(let[lt,ot]of[[-9.6,.6],[4.1,14.3]])mt(lt,ot,.1,ft);mt(.6,4.1,.3,P("#8f9a6a"));for(let lt of[.6,4.1])Rt(S,_,T,I,lt<2?[lt,j+.3]:[lt,j+.1],lt<2?[lt,j+.1]:[lt,j+.3],P("#d9d4c6"),15);for(let[lt,ot]of[[-12.6,-9.6],[14.3,17.3]]){mt(lt,ot,.26,P("#b9b1a1"));let Nt=lt<0?ot:lt;Rt(S,_,T,I,lt<0?[Nt,j+.1]:[Nt,j+.26],lt<0?[Nt,j+.26]:[Nt,j+.1],P("#d9d4c6"),15)}for(let lt=Math.ceil(T/8)*8;lt<I;lt+=8)for(let ot of[-6.2,-2.8,7.5,10.9])S.up(ut(_,lt,ot-.08,j+.13),ut(_,lt,ot+.08,j+.13),ut(_,lt+3,ot+.08,j+.13),ut(_,lt+3,ot-.08,j+.13),P("#ece8da"));for(let[lt,ot]of[[-11.2,1],[15.9,-1]])for(let Nt=Math.ceil(T/40)*40;Nt<I;Nt+=40){let Q=K(_,Nt+10,lt,j+.2);S.box(Q,-.08,.08,0,7,-.08,.08,P("#7d858e")),S.box(Q,ot>0?0:-2.4,ot>0?2.4:0,6.9,7.02,-.05,.05,P("#7d858e")),bt.box(Q,ot>0?1.5:-2.5,ot>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]),Vt.push(...ut(_,Nt+10,lt+ot*2,j+7))}for(let lt=0;lt<(e.saver?2:6);lt++){let ot=V()<.5?-10.2-V()*2:14.8+V()*2;xr(S,K(_,T+V()*Jn,ot,j+.26,V()*6.28),V)}}for(let lt of re){let ot=lt.s-x,Nt=lt.s+x,Q=Math.max(ot,T),Mt=Math.min(Nt,I),Wt=P("#d3cfc6"),Kt=P("#aab0b7"),Zt=P(l?l.line:(m&&m.c||["#2A7AD0"])[0]),jt=P("#e9ecef"),Pt=P("#c9d0d6"),Tt=P("#8a929b");if(Mt>Q){for(let[pe,Ae,ke]of[[-9.2,-1.78,1],[6.48,13.9,0]]){Rt(S,_,Q,Mt,[Ae,.82],[pe,.82],Wt),Rt(S,_,Q,Mt,[Ae,-1.2],[Ae,.82],Kt),Rt(S,_,Q,Mt,[pe,.82],[pe,-1.2],Kt);let sn=ke?Ae-.75:pe+.6;Rt(S,_,Q,Mt,[sn+.18,.835],[sn,.835],P("#f2c230"));let ze=ke?pe:Ae,Le=ke?-1:1,an=(pn,fi,Cr)=>{Rt(S,_,Q,Mt,[ze+.07,pn],[ze+.07,fi],Cr),Rt(S,_,Q,Mt,[ze-.07,fi],[ze-.07,pn],Cr)};an(.82,1.9,jt),an(1.9,2.1,Zt),an(4.5,4.75,Zt),Rt(bt,_,Q,Mt,[ze+.03,2.1],[ze+.03,4.5],[.5,.62,.7]),Rt(bt,_,Q,Mt,[ze-.03,4.5],[ze-.03,2.1],[.5,.62,.7]);let yn=[];for(let pn=0;pn<=7;pn++){let fi=pn/7;yn.push([ke?kt(ze-1.1,.2,fi):kt(4.5,ze+1.1,fi),ke?4.55+4.3*Math.sin(fi*1.45):4.55+4.3*Math.sin((1-fi)*1.45)])}for(let pn=0;pn<7;pn++)Rt(S,_,Q,Mt,yn[pn+1],yn[pn],gt(jt,.94+pn%2*.04)),Rt(S,_,Q,Mt,[yn[pn][0],yn[pn][1]-.14],[yn[pn+1][0],yn[pn+1][1]-.14],gt(Pt,.9));for(let pn=Math.ceil(Q/12)*12;pn<Mt;pn+=12){let fi=K(_,pn,ze,0);S.box(fi,-.14,.14,-1.2,4.8,-.14,.14,Tt);for(let gs=0;gs<7;gs++){let Ra=yn[gs],Qr=yn[gs+1],Fi=ut(_,pn,Ra[0],Ra[1]-.4),Oi=ut(_,pn,Qr[0],Qr[1]-.4),xs=.07;S.quad([Fi[0],Fi[1],Fi[2]+xs],[Oi[0],Oi[1],Oi[2]+xs],[Oi[0],Oi[1]+.3,Oi[2]+xs],[Fi[0],Fi[1]+.3,Fi[2]+xs],Tt),S.quad([Oi[0],Oi[1],Oi[2]-xs],[Fi[0],Fi[1],Fi[2]-xs],[Fi[0],Fi[1]+.3,Fi[2]-xs],[Oi[0],Oi[1]+.3,Oi[2]-xs],Tt)}let Cr=ke?ze+3:ze-3;bt.box(K(_,pn+4,Cr,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]),Vt.push(...ut(_,pn+4,Cr,5.5)),Math.round(pn/12)%3===1&&S.box(K(_,pn+6,ke?ze+1.1:ze-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,Zt)}}Rt(S,_,Q,Mt,[13.9,-5.6],[13.9,-1.2],Wt),Rt(S,_,Q,Mt,[-9.2,-1.2],[-9.2,-5.6],Wt),Rt(S,_,Q,Mt,[-9.2,-5.6],[13.9,-5.6],gt(Wt,.6)),Rt(S,_,Q,Mt,[13.97,-1.6],[13.97,-1.2],Zt),Rt(S,_,Q,Mt,[-9.27,-1.2],[-9.27,-1.6],Zt);for(let[pe,Ae]of[[-9.2,-1],[13.9,1]]){for(let ke=Math.ceil(Q/5)*5;ke<Mt-4;ke+=5){let sn=ut(_,ke+.4,pe+Ae*.04,-4.7),ze=ut(_,ke+4.4,pe+Ae*.04,-4.7),Le=[sn,ze,[ze[0],-2.1,ze[2]],[sn[0],-2.1,sn[2]]];bt.quad(...Ae>0?Le:Le.reverse(),[.86,.8,.62])}for(let ke=Math.ceil(Q/24)*24;ke<Mt;ke+=24)S.box(K(_,ke,pe-Ae*1.1,0),-.55,.55,j,-5.6,-.55,.55,tt)}let Ht=Math.round((Mt-Q)/5*(e.saver?.5:1));for(let pe=0;pe<Ht;pe++){let Ae=Q+V()*(Mt-Q),ke=V()<.65?-7-V()*1.8:8.2+V()*5;xr(S,K(_,Ae,ke,.82,V()*6.28),V)}}for(let[Ht,pe]of[[ot,-1],[Nt,1]])if(Ht>=T&&Ht<I){let Ae=K(_,Ht,2.35,0);for(let[ke,sn]of[[-11.55,-4.2],[4.2,11.55]])S.box(Ae,ke,sn,-5.6,.82,-.12,.12,Wt);S.box(Ae,-11.55,11.55,-5.6,-3.1,-.12,.12,Wt)}for(let[Ht,pe]of[[-9.2,-1],[13.9,1]])for(let Ae=0;Ae<12;Ae++){let ke=lt.s-10-Ae*1.5;if(ke<T||ke>=I)continue;let sn=kt(-4.6,j,Ae/12),ze=K(_,ke,Ht+pe*1.5,0);S.box(ze,-1.3,1.3,sn-.7,sn,-.8,.8,Kt);for(let Le of[-1.3,1.3])S.box(ze,Le-.05,Le+.05,sn,sn+1.1,-.8,.8,Zt);Ae%3===0&&S.box(ze,-1.5,1.5,sn+2.6,sn+2.75,-2.4,2.4,jt)}}}c&&Xe(_,T,I,S,bt,vt,Vt,re,V,St,dt,Yt,fn);for(let tt of c?[]:re){if(!h){let j=Math.max(tt.s-x,T),ft=Math.min(tt.s+x,I);if(ft>j){let xt=P("#c9c2b4"),mt=P("#9d968a"),lt=P("#5b7f9d"),ot=P("#dfe6ea");for(let[Q,Mt,Wt]of[[-9.8,-1.78,1],[6.48,14.2,0]]){Rt(S,_,j,ft,[Mt,.82],[Q,.82],xt),Rt(S,_,j,ft,[Mt,-1],[Mt,.82],mt),Rt(S,_,j,ft,[Q,.82],[Q,-1],mt);{let Ht=Wt?Mt-.75:Q+.6;Rt(S,_,j,ft,[Ht+.16,.835],[Ht,.835],P("#f2c230"))}let Kt=Wt?Q-.4:Q+.75,Zt=Wt?Mt-.75:Mt+.4,jt=(Kt+Zt)/2,Pt=Math.max(j,tt.s-95),Tt=Math.min(ft,tt.s+95);Tt>Pt&&(Rt(S,_,Pt,Tt,[Zt,4.75],[jt,5.25],lt),Rt(S,_,Pt,Tt,[jt,5.25],[Kt,4.75],lt),Rt(S,_,Pt,Tt,[jt,5.13],[Zt,4.63],ot),Rt(S,_,Pt,Tt,[Kt,4.63],[jt,5.13],ot),Rt(S,_,Pt,Tt,[Zt+.01,4.5],[Zt+.01,4.78],ot),Rt(S,_,Pt,Tt,[Kt-.01,4.78],[Kt-.01,4.5],ot));for(let Ht=Math.ceil(j/15)*15;Ht<ft;Ht+=15)if(Math.abs(Ht-tt.s)<96){let pe=K(_,Ht,jt,.82);S.box(pe,-.14,.14,0,4.3,-.14,.14,ot),S.box(pe,-2.6,2.6,3.75,3.87,-.06,.06,ot),bt.box(pe,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]),Vt.push(...ut(_,Ht,jt-1.3,4.3)),Math.round(Ht/15)%2&&S.box(K(_,Ht+6,jt,.82),-.35,.35,.05,.5,-1.2,1.2,P("#3f6f8f"))}else if(!Wt||Ht<tt.s||Ht>tt.s+120){let pe=K(_,Ht,(Q+Mt)/2,.82);S.box(pe,-.07,.07,0,4.6,-.07,.07,Hn),bt.box(pe,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]),Vt.push(...ut(_,Ht,(Q+Mt)/2,5.2))}}let Nt=Math.round((ft-j)/5*(e.saver?.5:1));for(let Q=0;Q<Nt;Q++){let Mt=j+V()*(ft-j),Wt=V()<.72?-3.1-V()*5:7.9+V()*5;(Wt>0||Mt<tt.s+84)&&xr(S,K(_,Mt,Wt<0?Math.min(Wt,-7.2):Wt,.82,V()*6.28),V)}}if(tt.s>=T&&tt.s<I){let xt=St===rs.city,mt=K(_,tt.s-18,-17.5,-.9),lt=P(xt?"#e9d9b8":"#f0e4c8"),ot=xt?11:6,Nt=xt?34:20;S.box(mt,-5.5,5.5,0,ot,-Nt,Nt,lt),S.gable(mt,-6.4,6.4,ot,3,-Nt-1,Nt+1,P("#a6492f"),lt),S.box(mt,5.5,6.6,ot*.45,ot*.45+.3,-Nt,Nt,P("#5b7f9d"));for(let Q=-Nt+2;Q<Nt-2;Q+=4)for(let Mt=1.2;Mt<ot-1.5;Mt+=3.6)Js(bt,mt,5.54,1,Mt,Mt+1.9,Q,Q+1.7,V()<.8?1:.3)}}let F=(h?[[tt.s-34,-8.7,1],[tt.s-34,13.4,-1],[tt.s+20,-8.7,1],[tt.s+20,13.4,-1]]:[[tt.s-88,-8.9,1],[tt.s-88,13.4,-1],[tt.s-20,13.4,-1],[tt.s+46,-8.9,1],[tt.s+46,13.4,-1],[tt.s-122,-5.8,0],[tt.s+126,-5.8,0]]).filter(j=>j[0]>=T&&j[0]<I);if(F.length){let j=Yt(k_(tt.en,tt.mr)),ft=Yt(new is({map:j,emissive:"#ffffff",emissiveMap:j,emissiveIntensity:0})),xt=Yt(new es(4.6,1.44));pt.push(ft);for(let[mt,lt,ot]of F){let Nt=K(_,mt,lt,.82);for(let Q of[0,Math.PI]){let Mt=new gn(xt,ft);Mt.rotation.y=ot*Math.PI/2-Math.atan2(Nt.rz,Nt.rx)+Q,Mt.position.set(Nt.x+Math.sin(Mt.rotation.y)*.02,2.95,Nt.z+Math.cos(Mt.rotation.y)*.02),_.g.add(Mt)}for(let Q of[-2.1,2.1])ot?S.box(Nt,-.06,.06,0,2.8,Q-.06,Q+.06,Hn):S.box(Nt,Q-.06,Q+.06,0,2.8,-.16,-.05,Hn)}}}let Cn=Ce(dt,"sea")>.1,Fs=(tt,F,j)=>{if(ae(tt)>.02&&!(Math.abs(F)>40&&Y.some(ft=>ft[3]==="f"||ft[2]>20&&Math.abs(tt-(ft[0]+ft[1])/2)>26))||A.some(ft=>Math.abs(ft-tt)<9+j)||St.lag&&F<-32&&F>-190)return!1;if(c){let ft=ge(tt);return F>-43-j&&F<ft.XR+16+j&&re.some(xt=>Math.abs(xt.s-tt)<x+25)?!1:F<-16-j-(ft.ty==="city"&&j>3?16:0)||F>ft.XR+3+j+(ft.ty==="city"&&j>3?14:0)}return F>-34-j&&F<20+j&&re.some(ft=>Math.abs(ft.s-tt)<x+25)?!1:F<-33-j||F>14.5+j},Yn=(tt,F)=>{for(let j=0;j<6;j++){let ft=T+V()*Jn,xt=V(),mt=c?V()<.5?-(16.1+tt+xt*xt*F):ge(ft).XR+3.1+tt+xt*xt*(Cn?16:F):V()<.5?-(33.1+tt+xt*xt*F):14.6+tt+xt*xt*(Cn?16:F);if(Fs(ft,mt,tt))return[ft,mt]}return null},wo=Math.round(Ce(dt,"tr")*g*(re.length?.7:1));for(let tt=0;tt<wo;tt++){let F=Yn(1.5,St.tr>100?330:260);if(F){let j=le(...F);if(St.sn&&j>St.sn*.8)continue;h0(S,...ut(_,F[0],F[1],j-.15),St,V()<St.palm,V,Math.abs(F[1])>90)}}for(let tt=0;tt<26*g;tt++){let F=Yn(0,50);F&&P_(S,...ut(_,F[0],F[1],le(...F)-.1),St,V)}for(let tt=0;tt<70*g;tt++){let F=T+V()*Jn,j=c?V()<.6?ge(F).XL-1.6-(ge(F).ty==="city"?3:0)-V()*14:ge(F).XR+1.6+(ge(F).ty==="city"?3:0)+V()*6:V()<.75?-6.6-V()*24:11.4+V()*5;if(ae(F)>.02||te(F,1)||A.some(Nt=>Math.abs(Nt-F)<5)||re.some(Nt=>Math.abs(Nt.s-F)<x+25))continue;let[ft,xt,mt]=ut(_,F,j,le(F,j)-.05),lt=gt(P(Sn(St.lf,V)),1+V()*.5),ot=.3+V()*.5;for(let Nt=0;Nt<3;Nt++){let Q=V()*6.28,Mt=Math.cos(Q)*.35,Wt=Math.sin(Q)*.35,Kt=[ft+Mt*1.4,xt+ot,mt+Wt*1.4];S.tri([ft-Wt*.4,xt,mt+Mt*.4],[ft+Wt*.4,xt,mt-Mt*.4],Kt,lt,[0,1,0]),S.tri([ft+Wt*.4,xt,mt-Mt*.4],[ft-Wt*.4,xt,mt+Mt*.4],Kt,lt,[0,1,0])}}for(let tt=0,F=St.hs*(.5+V());tt<F;tt++){let j=Yn(6,120);j&&N_(S,bt,K(_,j[0],j[1],le(...j),(V()-.5)*.9+(V()<.5?0:1.57)),V)}let Zn={mangrove:[1.5,60,1],salt:[9,70],flamingo:[7,50],pylon:[6,120],buffalo:[1,28],paddy:[11,60],fort:[75,120,1],sheep:[8,60],cane:[9,55],mill:[30,110],banana:[5,40,1],bullock:[3,40],vine:[8,50],onionshed:[7,60],onionrow:[7,30],laterite:[4,40,1],cotton:[7,40],factory:[24,90],wtank:[8,80]};for(let[tt,F,j]of St.ex||[])for(let ft=0,xt=F>4&&Zn[tt]?F*Math.max(.5,g):F,mt=xt*(.4+1.2*V())+V()|0;ft<mt;ft++){let lt=Zn[tt],ot=tt==="turbine";if(lt){let Mt=null;if(O_.has(tt)&&St.lag){for(let Zt=0;Zt<6&&!Mt;Zt++){let jt=T+V()*Jn,Pt=-(tt==="mangrove"?31+V()*9:tt==="salt"?178+V()*40:46+V()*26);ae(jt)<.02&&!te(jt,5)&&!re.some(Tt=>Math.abs(Tt.s-jt)<x+25)&&!(c&&Pt>-45)&&(Mt=[jt,Pt])}if(!Mt&&tt!=="mangrove")continue}if(Mt||(Mt=Yn(lt[0],lt[1])),!Mt)continue;let Wt=le(...Mt);if(!lt[2]&&Math.abs(Wt-le(Mt[0],Mt[1]+4))>1.8)continue;let Kt=tt==="cane"||tt==="vine"||tt==="cotton"||tt==="onionrow"||tt==="laterite"||tt==="paddy";go[tt](S,K(_,Mt[0],Mt[1],tt==="flamingo"&&St.lag?-1.8-h:Wt,Kt?(V()-.5)*.12:tt==="fort"?V()*.6:(V()-.5)*.3+(V()<.5?0:1.57)),V,j);continue}let Nt=Yn(tt==="rock"||tt==="cow"||tt==="camel"?1:tt==="gopuram"||tt==="dome"?14:ot?120:9,ot?240:tt==="cow"?28:tt==="rock"?70:60);if(!Nt)continue;let Q=le(...Nt);Math.abs(Q-le(Nt[0],Nt[1]+3))>2.4&&tt!=="rock"||go[tt](S,K(_,Nt[0],Nt[1],Q,ot?(V()-.5)*.5:tt==="cow"||tt==="camel"||tt==="rock"?V()*6.28:V()<.5?0:1.57),V,j)}for(let tt of fe)tt[0]>=T&&tt[0]<I&&go[tt[2]](S,K(_,tt[0],tt[1],le(tt[0],tt[1])-1),V);if(V()<Ce(dt,"wf")&&!re.length){let tt=T+20+V()*80;if(!ae(tt)&&!te(tt,40)){let F=[200,170,145,120,100,86,74,62,52,42,34],j=le(tt,200),ft=1.6+V()*1.6;for(let xt=0;xt<F.length-1;xt++){let mt=le(tt,F[xt])+.5,lt=le(tt,F[xt+1])+.5;mt-lt>1.5&&S.up(ut(_,tt-ft,F[xt],mt),ut(_,tt+ft,F[xt],mt),ut(_,tt+ft*1.2,F[xt+1],lt),ut(_,tt-ft*1.2,F[xt+1],lt),gt([.86,.93,.97],.9+V()*.12))}}}for(let tt=0;tt<St.tw*(e.saver?.5:1);tt++){let F=Yn(12,260);F&&U_(S,bt,K(_,F[0],F[1],le(...F),(V()-.5)*.3),V)}if(St===rs.city&&!h&&!c&&!re.length&&!_t.some(tt=>tt[1]+80>T&&tt[0]-80<I))for(let tt of[-31,13.2]){let F=P("#b3a994");Rt(S,_,T,I,[tt+.12,-1],[tt+.12,1.1],F,30),Rt(S,_,T,I,[tt-.12,1.1],[tt-.12,-1],F,30),Rt(S,_,T,I,[tt+.12,1.1],[tt-.12,1.1],gt(F,1.1),30)}_.T=_.T.map(([tt,F])=>{if(!oe){let ft=new De;go.rotor(ft),Ti.push(oe=ft.geo())}let j=new gn(oe,B);return j.castShadow=!0,j.position.set(tt.x,tt.y+63,tt.z),j.rotation.y=-Math.atan2(tt.rz,tt.rx),j.userData.a=F,_.g.add(j),j});{let tt=new gn(Yt(S.geo()),B);tt.castShadow=tt.receiveShadow=!0,_.g.add(tt)}bt.empty||_.g.add(new gn(Yt(bt.geo()),w));let xi=(tt,F,j)=>{let ft=Yt(new Xn);ft.setAttribute("position",new cn(tt,3)),_.g.add(new F(ft,j))};xi(vt,Zo,k),Vt.length&&!e.saver&&xi(Vt,Jo,Ut),L.add(_.g),ee.set(v,_)}function Tn(v){L.remove(v.g);for(let _ of v.own){_.dispose();let T=pt.indexOf(_);T>=0&&pt.splice(T,1)}ee.delete(v.i)}function Kn(v,_){let T=Math.floor((v-z)/Jn),I=Math.floor((v+R)/Jn),S=Math.floor(v/Jn);for(let bt of[...ee.values()])(bt.i<T-1||bt.i>I+1)&&Tn(bt);for(let bt=0,vt=0;bt<=I-S&&vt<_;bt++)for(let Vt of bt?[S+bt,S-bt]:[S])Vt>=T&&Vt<=I&&!ee.has(Vt)&&vt<_&&(Re(Vt),vt++)}let Ge=i.rake||null,Ps=m?m.L:0,Ni=m?m.n:Ge?Ge.cars.length+1:16,Zr=Ge&&Ge.goods?g0:Li,Qs=Ge&&Ge.goods?M_:Wi,ma=Ge&&Ge.goods?.64:Iu,as=Ge&&Ge.dual?Es*2+.02:Es,Ls=Ge&&Ge.dual,vr=Ls?7.03:5.53,Mr=Ls?8.2:7.1,Ze=c?(ha[c.kind]||ha.ord).L:m?Ni*Ps+(Ni-1)*Wi:Ge?as+ma-Qs+(Ni-1)*(Zr+Qs)+(Ge.rear?Iu+Es:0):Ni*$s+(Ni-1)*mo,xo=c?(ha[c.kind]||ha.ord).fl:Ge||m?qr:1.1,Ac=c?.85:m?1.9:Ge?{hood:3.5,dual:2.25}[Ge.eng.k]||2.45:pi?vi+os*.2:1.7,$n=[],Ti=[],tn=v=>(Ti.push(v),v),ga=null,Ds=null,xa=[],Tc=0,gi=!e.saver,N=[],ht=[],Jt=new ur({vertexColors:!0,roughness:.6,metalness:.2}),Ot=Ge||m||c?[1,1,1]:Hh(i.livery)(1-.285),qt=Ot[0]*.3+Ot[1]*.59+Ot[2]*.11,be=!Ge&&!m&&!c&&(l?!!l.text:i.livery.wy2==null&&1-i.livery.wy-i.livery.wh>.36),Ue=new ur({map:Ge?tn(Ge.goods?(ga=w_(Ge.cars)).t:I_(Ge.name)):be?tn(V_(qt>.35?"#10204a":"#f6f8fb",l&&l.text)):null,transparent:!0,depthWrite:!1,roughness:.5});if(c)on();else if(m)Se();else if(Ge)Ie();else{let v=vt=>{let Vt=(V,dt,St)=>V.empty?null:[tn(V.geo()),dt,St];return{m:[Vt(vt.body,nt,1),Vt(vt.det,nt,0),Vt(vt.gls,it,0),Vt(vt.glow,wt,-1),vt.led.length?[tn(Ru(vt.led,.024)),Ct,-1]:null,be&&vt.name.length?[tn(Ru([1,-1].map(V=>[V,vt.name[0][0],vt.name[0][1],vi+.24*os,vi+.33*os]),.012)),Ue,-1]:null].filter(Boolean),r:tn(vt.doorR.geo()),l:tn(vt.doorL.geo()),h:vt.lamp.empty?null:tn(vt.lamp.geo()),t:vt.tail.empty?null:tn(vt.tail.geo()),bg:vt.bg,dz:vt.dz}},_=v(o0(i.livery,!0,gi)),T=v(o0(i.livery,!1,gi)),I=tn(Cu().geo()),S=tn(y_(gi).geo()),bt=tn(new es(3.2,$s-2));bt.rotateX(-Math.PI/2);for(let vt=0;vt<Ni;vt++){let Vt=vt===Ni-1,V=vt===0||Vt?_:T,dt=new ri,St=new ri,re=(ce,he,we)=>{let Ve=new gn(ce,he);return Ve.castShadow=we>0,Ve.receiveShadow=we>=0,St.add(Ve),Ve};for(let ce of V.m)re(...ce);let Yt=re(V.r,nt,1),$t=re(V.l,nt,1);if(V.h&&re(V.h,vt?q:at,-1),V.t&&re(V.t,vt?q:Et,-1),(vt===2||vt===5)&&re(I,nt,1),Vt&&(St.rotation.y=Math.PI),dt.add(St),!Vt){let ce=new gn(S,nt);ce.castShadow=ce.receiveShadow=!0,ce.position.z=$s/2+mo/2,dt.add(ce)}for(let ce of[-3.5,3.5]){let he=new gn(bt,Xt);he.position.set(ce,-.12,0),dt.add(he)}L.add(dt);let Qt={g:dt,d:Vt?Yt:$t,off:Ze/2-$s/2-vt*($s+mo)};$n.push(Qt);for(let ce of V.bg)N.push({c:Qt,z:Vt?-ce:ce,ax:[-Cs,Cs],k:1});for(let ce of V.dz)ht.push(Qt.off-(Vt?-ce:ce))}}function Se(){let v=m,_={},T=tn(a0(gi).geo()),I=tn(Cu("#8a3a30").geo()),S=tn(new es(3.2,Ps-2)),bt=Ni-1;S.rotateX(-Math.PI/2);for(let vt=0;vt<Ni;vt++){let Vt=vt===0?-1:vt===bt?1:0,V=v.dz?!1:v.me?vt===1||Ni>3&&vt===Ni-2:vt%3===1,dt=Vt+"|"+(V?1:0)+"|"+(Vt?0:vt%2),St=new ri,re=(Qt,ce,he)=>{let we=new gn(Qt,ce);return we.castShadow=he>0,we.receiveShadow=he>=0,St.add(we),we},Yt=_[dt]||(_[dt]=(()=>{let Qt=E_(v,Vt,gi,V,vt+2),ce=he=>he.empty?null:tn(he.geo());return{...Qt,G:[[ce(Qt.body),nt,1],[ce(Qt.det),nt,0],[ce(Qt.gls),it,0],[ce(Qt.glow),wt,-1],[ce(Qt.lamp),Vt<0?at:Et,-1],[ce(Qt.tail),Vt>0?q:Et,-1]].filter(he=>he[0]),A:ce(Qt.lA),B2:ce(Qt.lB)}})());for(let Qt of Yt.G)re(...Qt);if(Yt.ledP){let Qt=new Xn,ce=[];for(let he of[0,1,2,0,2,3])ce.push(...Yt.ledP[he]);Qt.setAttribute("position",new cn(ce,3)),Qt.setAttribute("uv",new cn([0,0,1,0,1,1,0,0,1,1,0,1],2)),re(tn(Qt),Ct,-1)}V&&re(I,nt,1),vt<bt&&(re(T,nt,1).position.z=Ps/2+Wi/2);for(let Qt of[-3.5,3.5])re(S,Xt,-1).position.set(Qt,-.12,0);let $t={g:St,off:Ze/2-Ps/2-vt*(Ps+Wi),sl:Yt.A?[re(Yt.A,nt,0),re(Yt.B2,nt,0)]:null};L.add(St),$n.push($t);for(let Qt of Yt.bg)N.push({c:$t,z:Qt,ax:[-Cs,Cs],k:1});for(let Qt of Yt.DC)ht.push($t.off-Qt)}}function Ie(){let v={},_=tn(new es(3.2,Li-2)),T=tn(a0(gi).geo()),I=(Vt,V,dt,St)=>{let re=new gn(V,dt);return re.castShadow=St>0,re.receiveShadow=St>=0,Vt.add(re),re},S=(Vt,V,dt)=>{for(let[St,re,Yt]of dt)if(St&&!St.empty){let $t=V+dt.indexOf(dt.find(Qt=>Qt[0]===St));I(Vt,v[$t]||(v[$t]=tn(St.geo())),re,Yt)}};_.rotateX(-Math.PI/2);let bt=R_(Ge.eng,gi);for(let Vt of Ge.rear?[0,1]:Ls?[0,2]:[0]){let V=new ri,dt=V;if(Vt===1&&(V.rotation.y=Math.PI),S(dt,"e",[[bt.body,nt,1],[bt.det,nt,1],[bt.gls,it,0],[bt.lamp,Vt?Et:at,-1],[bt.tail,Vt===1?q:Et,-1],[bt.lampB,Et,-1]]),bt.elec){let Yt=tn(Cu("#b8362a",vr).geo()),$t=I(dt,Yt,nt,1);$t.position.z=Es/2-4.2;{let Qt=new De,ce=P("#b8362a"),he=Hi+Xr;Qt.box(rt,-.75,.75,he-.05,he+.2,-.9,.9,ce);for(let we of[-.45,.45])Qt.box(rt,we-.05,we+.05,he+.24,he+.32,-.8,.75,ce),Qt.box(rt,we-.03,we+.03,he+.34,he+.4,-.75,.4,ce);for(let we of[-.15,.15])Qt.box(rt,-.9,.9,he+.42,he+.48,we-.05,we+.05,ce);I(dt,tn(Qt.geo()),nt,1).position.z=-Es/2+4.2}}let St=new ri;St.add(V),L.add(St);let re={g:St,off:Vt===1?Es/2-Ze/2:Ze/2-Es/2-(Vt?Es+.02:0),h:8};$n.push(re);for(let Yt of bt.bg)N.push({c:re,z:Yt,ax:[-da,0,da],k:Nu/Ks,e:1})}if(Ge.goods){Ge.cars.forEach((Vt,V)=>{let dt=S_(Vt,gi,V===Ge.cars.length-1),St=new ri,re=A_(dt.mk,ga.at);S(St,"w"+V,[[dt.body,nt,1],[dt.det,nt,1],[dt.gls,it,0],[dt.glow,wt,-1],[dt.tail,q,-1]]),re&&I(St,tn(re),Ue,-1);let Yt={g:St,off:Ze/2-as-ma-Zr/2-V*(Zr+Qs)};L.add(St),$n.push(Yt);for(let $t of dt.bg)N.push({c:Yt,z:$t,ax:[-Gh,Gh],k:1})});return}let vt={};Ge.cars.forEach((Vt,V)=>{let dt=V===Ge.cars.length-1,St=dt&&!Ge.rear,re=V%2,Yt=Vt.id+(St?"L":"")+(Vt.van?"":re),$t=vt[Yt]||(vt[Yt]=v_(Vt,gi,St,V+3)),Qt=new ri;if(S(Qt,"c"+Yt,[[$t.body,nt,1],[$t.det,nt,0],[$t.gls,it,0],[$t.glow,wt,-1],[$t.tail,q,-1]]),$t.name.length){let he="n"+$t.ny;I(Qt,v[he]||(v[he]=tn(Ru([1,-1].map(we=>[we,...$t.name[0],...$t.ny]),0,zh+.02))),Ue,-1)}dt||(I(Qt,T,nt,1).position.z=Li/2+Wi/2);for(let he of[-3.5,3.5])I(Qt,_,Xt,-1).position.set(he,-.12,0);let ce={g:Qt,off:Ze/2-Es-Iu-Li/2-V*(Li+Wi),leaf:[]};if($t.leaf){let he="l"+Yt;v[he]=v[he]||tn($t.leaf.geo());for(let we of $t.DD){let Ve=I(Qt,v[he],nt,0);Ve.position.set(-zh+.06,0,we-gr),ce.leaf.push(Ve)}}L.add(Qt),$n.push(ce);for(let he of $t.bg)N.push({c:ce,z:he,ax:[-Cs,Cs],k:1});for(let he of $t.DD)ht.push(ce.off-he)})}let Be=new Ws(tn((Ge&&Ge.goods?b_:__)(gi).geo()),Jt,Math.max(1,N.filter(v=>!v.e).length)),Qe=Ge?new Ws(tn(C_(gi).geo()),Jt,Ge.rear||Ls?4:2):null,hn=new Ws(tn(x_(gi?28:14).geo()),Jt,Math.max(1,N.reduce((v,_)=>v+_.ax.length,0))),ve=new An,qe=new An,kn=0;for(let v of[Be,hn,Qe])v&&(v.frustumCulled=!1,v.receiveShadow=!0,L.add(v),Ti.push(v));c&&(Be.visible=hn.visible=!1),Ti.push(Jt,Ue,it,Ct,Et,H,st);let Ln=()=>{let v=t&&(t.halt>=0||t.red||t.kmh<cs*3.6/(ct/1e3)-4);H.color.set(v?"#ff2a20":"#7a1512")};function Pn(v){v>0&&v<20&&(kn=(kn+Math.min(v/Ks,.42))%6.2832);let _=0,T=0,I=0;if(Ds){Tc+=Je(v,-.2,.2),xa.forEach((S,bt)=>{let vt=S.c.g.rotation.y,Vt=Math.sin(vt),V=Math.cos(vt),dt=S.c.g.position;qe.makeRotationX(-(Tc/S.r)%6.2832).scale({x:S.w,y:S.r*2,z:S.r*2}),ve.makeRotationY(vt).setPosition(dt.x+V*S.x+Vt*S.z,S.r,dt.z-Vt*S.x+V*S.z).multiply(qe),Ds.setMatrixAt(bt,ve)}),Ds.instanceMatrix.needsUpdate=!0;return}for(let S of N){let bt=S.c.g.rotation.y,vt=Math.sin(bt),Vt=Math.cos(bt),V=S.c.g.position;ve.makeRotationY(bt).setPosition(V.x+vt*S.z,0,V.z+Vt*S.z),S.e?Qe.setMatrixAt(I++,ve):Be.setMatrixAt(T++,ve),qe.makeRotationX(-kn),S.k!==1&&qe.scale({x:1,y:S.k,z:S.k});for(let dt of S.ax){let St=S.z+dt;ve.makeRotationY(bt).setPosition(V.x+vt*St,Ks*S.k,V.z+Vt*St).multiply(qe),hn.setMatrixAt(_++,ve)}}Qe&&(Qe.instanceMatrix.needsUpdate=!0),Be.instanceMatrix.needsUpdate=hn.instanceMatrix.needsUpdate=!0}let ii=3.4,Oe=[],Qn=()=>Math.max(1,Oe.length);{let v=Math.max(1,Math.ceil(ht.length/(e.saver?14:34)));for(let _=0;_<ht.length;_+=v)for(let T=0;T<7;T++)Oe.push([_,T])}let xn=v=>{let _=new De;return v(_),tn(_.geo())},qi=[1,1,1],ci=new is({vertexColors:!0}),Ui=(v,_)=>{let T=new Ws(v,ci,_);return T.frustumCulled=!1,T.castShadow=!e.saver,T.visible=!1,T.setColorAt(0,new Ye),L.add(T),Ti.push(T),T},zi=Ui(xn(v=>{v.box(rt,-.2,.2,.8,1.4,-.12,.12,qi),v.box(rt,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5])}),Qn()),Yi=Ui(xn(v=>{Bn(v,0,0,1.46,1.66,.105,8,qi),Bn(v,0,.02,1.6,1.73,.115,8,[.09,.07,.07])}),Qn()),un=Ui(xn(v=>v.box(rt,-.075,.075,-.8,.02,-.085,.085,qi)),Qn()*2),zn=Ui(xn(v=>{v.box(rt,-.05,.05,-.56,0,-.06,.06,qi)}),Qn()*2),Mi=Ui(xn(v=>{v.box(rt,-.17,.17,.1,.62,-.11,.11,qi),v.box(rt,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4])}),Qn()),Un=[zi,Yi,un,zn,Mi];Ti.push(ci);let Nn=c?.16:.82,Rn={i:-1,ti:-1e3,T:0},bi=new An,br=new An().makeScale(0,0,0),Wh=-1;function v0(v){if(t.halt>=0||t.done){let V=t.done?t.st.length-1:t.halt,dt=t.done?1e3:t.wait?t.wait*3600:60;Rn.i!==V||!Rn.in?Rn={i:V,ti:t.done?cs>1?0:1e3:dt-t.left*3600,T:dt,in:1}:Rn.ti=t.done?Rn.ti+v:dt-t.left*3600}else{Rn.in=0;let V=-1,dt=520;yt.forEach((St,re)=>{let Yt=Math.abs(St.s-Fe);Yt<dt&&(!t.stops||t.stops[re])&&(dt=Yt,V=re)}),V!==Rn.i?Rn={i:V,ti:V>=0&&yt[V].s<Fe-2?1e3:-1e3,T:60}:Rn.ti>-999&&(Rn.ti+=v)}let _=Oe.length>0&&Rn.i>=0&&Math.abs(yt[Rn.i].s-Fe)<520&&dn!==3&&!(c&&ue(yt[Rn.i])==="toll");for(let V of Un)V.visible=_;if(!_)return;let T=Rn.i,I=yt[T].s,S=Rn.ti,bt=Wh!==T,vt=new Ye,Vt=V=>{let dt=P(V);return vt.setRGB(dt[0],dt[1],dt[2])};Oe.forEach(([V,dt],St)=>{let re=Zn=>Ke(T*131+V*17+dt*5,Zn),Yt=T===0?0:1+Math.floor(Ke(T*7+V,3)*3),$t=T===yt.length-1?0:1+Math.floor(Ke(T*5+V,8)*4),Qt=dt<3,ce=Qt?dt:dt-3,he=Je((Rn.T-ii-4)/(1+Yt+$t*1.1+1),.25,1),we=uo(I,ht[V]),Ve=Ke(T,V)<.5?1:-1;if(bt){zi.setColorAt(St,Vt(jn[re(1)*jn.length|0])),Yi.setColorAt(St,Vt(Di[re(2)*Di.length|0]));let Zn=Vt(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][re(3)*4|0]);un.setColorAt(St*2,Zn),un.setColorAt(St*2+1,Zn);let xi=Vt(jn[re(1)*jn.length|0]).multiplyScalar(.88);zn.setColorAt(St*2,xi),zn.setColorAt(St*2+1,xi),Mi.setColorAt(St,Vt(["#1f2a38","#7a2e2e","#2f5d50","#5b4a7a"][re(4)*4|0]))}let fn=Zn=>{if(Qt){if(ce>=Yt)return null;let mt=Zn-ii-.3-ce*he;if(mt<0)return null;let lt=I-(c?14:18)+(re(5)-.5)*9,ot=-3.7-re(6)*.6,Nt=1.15+re(7)*.4;if(mt<1){let Pt=mt;return[we+(re(8)-.5)*.3,kt(-1,-2.7,Pt),Pt<.42?xo:Nn]}let Q=2.2/Nt,Mt=mt-1;if(Mt<Q){let Pt=Mt/Q;return[kt(we,we+Math.sign(lt-we)*1.4,Pt),kt(-2.7,ot,Pt),Nn]}let Wt=we+Math.sign(lt-we)*1.4,Kt=Math.abs(lt-Wt),Zt=(Mt-Q)*Nt;if(Zt<Kt)return[Wt+Math.sign(lt-Wt)*Zt,ot,Nn];let jt=Zt-Kt;return jt<5?[lt,ot-jt,Nn]:null}if(ce>=$t)return null;let xi=(Zn-ii-.3-(Yt+.4)*he)/(1.1*he),tt=xi<=0?0:Math.floor(xi)+bn(0,.5,xi%1),F=mt=>[we+Ve*(.75+mt*.68),-2.75-mt%2*.1,Nn],j=ce-Math.min(tt,ce);if(xi>ce){let mt=xi-ce;if(mt>=1)return null;let lt=F(0);return mt<.45?[kt(lt[0],we,mt/.45),kt(lt[1],-2.45,mt/.45),Nn]:[we,kt(-2.45,-.9,(mt-.45)/.55),mt>.62?xo:Nn]}let ft=bn(-3,2.2,Zn),xt=F(j);return[kt(we+(re(9)-.5)*5,xt[0],ft),kt(-3.1-re(10)*1.5,xt[1],ft),Nn]},_n=fn(S);if(!_n||Math.abs(_n[0]-Fe)>420){for(let Zn of[zi,Yi,Mi])Zn.setMatrixAt(St,br);for(let Zn of[un,zn])Zn.setMatrixAt(St*2,br),Zn.setMatrixAt(St*2+1,br);return}let Gn=fn(S+.12),Vn=rn(_n[0],_n[1],_n[2]+$n[0].g.position.y*0),Hn=Gn&&rn(Gn[0],Gn[1],0),hi=Hn?Math.hypot(Hn.x-Vn.x,Hn.z-Vn.z)/.12:1,Cn=hi>.15,Fs=.9+re(11)*.16,Yn=Hn&&Cn?Math.atan2(Hn.x-Vn.x,Hn.z-Vn.z):Math.PI/2+(S<-2?(re(12)-.5)*2.4:0),wo=Cn?Math.sin(Ji*7.5+St)*.5:0;ve.makeRotationY(Yn).scale({x:Fs,y:Fs,z:Fs}).setPosition(Vn.x,Vn.y,Vn.z),zi.setMatrixAt(St,ve),Yi.setMatrixAt(St,ve);for(let Zn of[0,1]){let xi=Zn?-1:1;qe.makeRotationX(wo*xi).setPosition(xi*.1,.8,0),bi.multiplyMatrices(ve,qe),un.setMatrixAt(St*2+Zn,bi),qe.makeRotationX(-wo*xi*.8).setPosition(xi*.255,1.37,0),bi.multiplyMatrices(ve,qe),zn.setMatrixAt(St*2+Zn,bi)}re(13)<.5?(qe.makeTranslation(.36,0,Cn?-.25:0),bi.multiplyMatrices(ve,qe),Mi.setMatrixAt(St,bi)):Mi.setMatrixAt(St,br)}),Wh=T;for(let V of Un)V.instanceMatrix.needsUpdate=!0,bt&&(V.instanceColor.needsUpdate=!0)}let Xh=c?e.saver?12:30:0,qh=c?e.saver?8:16:0,_o=Math.max(1,Xh+qh),Ec=c?Ui(zi.geometry,_o):null,Rc=c?Ui(Yi.geometry,_o):null,Cc=c?Ui(un.geometry,_o*2):null,_a=c?Ui(zn.geometry,_o*2):null,ya=c?Ui(xn(v=>{v.box(rt,-.09,.09,-.02,.02,-.09,.09,[.95,.95,.92]),v.box(rt,-.06,.06,.02,.09,-.06,.06,[.85,.58,.2])}),_o):null,Yh=[Ec,Rc,Cc,_a,ya],Fu=!1,Ou=(v,_)=>!(ge(v).ty!=="city"||te(v,10)||ae(v)>.02);function M0(){let v=dn!==3||e.saver===!1;for(let V of Yh)V.visible=v;if(!v)return;let _=new Ye,T=V=>{let dt=P(V);return _.setRGB(dt[0],dt[1],dt[2])},I=["#2b3240","#3d3a36","#4a5568","#6a3a4a"],S=V=>{for(let dt of[Ec,Rc,ya])dt.setMatrixAt(V,br);for(let dt of[Cc,_a])dt.setMatrixAt(V*2,br),dt.setMatrixAt(V*2+1,br)},bt=(V,dt,St,re,Yt,$t,Qt)=>{let ce=rn(dt,St,re),he=.9+Ke(V,61)*.16,we=$t>2,Ve=we?11:7.2,fn=$t?Math.sin(Ji*Ve+V*1.7)*(we?.95:.5):0,_n=we?Math.abs(Math.sin(Ji*Ve+V*1.7))*.09:0,Gn=ua(dt);ve.makeRotationY(Yt==null?0:Yt+Math.atan2(Gn,-1)-Math.PI).scale({x:he,y:he,z:he}).setPosition(ce.x,ce.y+_n,ce.z),Ec.setMatrixAt(V,ve),Rc.setMatrixAt(V,ve);let Vn=Qt?bn(-.2,.7,Math.sin(Ji*1.5+V*2.3)):0;for(let Hn of[0,1]){let hi=Hn?-1:1;if(qe.makeRotationX(fn*hi).setPosition(hi*.1,.8,0),bi.multiplyMatrices(ve,qe),Cc.setMatrixAt(V*2+Hn,bi),Qt&&!Hn){let Cn=-.95-Vn*1.15;qe.makeRotationX(Cn).scale({x:1,y:.72,z:1}).setPosition(.2,1.36,.03),bi.multiplyMatrices(ve,qe),_a.setMatrixAt(V*2,bi),qe.makeTranslation(.2,1.36-Math.cos(Cn)*.4+.03,.03-Math.sin(Cn)*.4),bi.multiplyMatrices(ve,qe),ya.setMatrixAt(V,bi)}else qe.makeRotationX(we?-.9-fn*hi*.8:Qt?-.75:-fn*hi*.8).setPosition(hi*.255,1.37,0),bi.multiplyMatrices(ve,qe),_a.setMatrixAt(V*2+Hn,bi)}Qt||ya.setMatrixAt(V,br)};if(!Fu){Fu=!0;for(let V=0;V<_o;V++){let dt=St=>Ke(V*97+31,St);Ec.setColorAt(V,T(jn[dt(1)*jn.length|0])),Rc.setColorAt(V,T(Di[dt(2)*Di.length|0])),ya.setColorAt(V,_.setRGB(1,1,1));for(let St of[0,1])Cc.setColorAt(V*2+St,T(I[dt(3)*4|0])),_a.setColorAt(V*2+St,T(jn[dt(1)*jn.length|0]).multiplyScalar(.88))}for(let V of Yh)V.instanceColor.needsUpdate=!0}let vt=210;for(let V=0;V<Xh;V++){let dt=fn=>Ke(V*53+11,fn),St=V%6===5,re=V%6===2,Yt=dt(1)<.5?1:-1,$t=St?2.7+dt(2)*.8:1.05+dt(2)*.5,Qt=Fe-70+((dt(3)*vt+Yt*$t*Ji-Fe)%vt+vt)%vt,ce=dt(4)<.55;if(!Ou(Qt)){S(V);continue}let he=ge(Qt),we=ce?he.XL-.5-dt(5)*.85:he.XR+.5+dt(5)*.85,Ve=.17;if(ce){let fn=0;for(let _n of yt)ue(_n)==="bus"&&(fn=Math.max(fn,bn(x+16,x,Math.abs(_n.s-Qt))));fn>0&&(we=kt(we,-8.3,fn),we<he.XL-3&&(Ve=fn>=1?.16:-.06))}bt(V,Qt,we,Ve,Yt>0?0:Math.PI,$t,re)}let Vt=Math.round(Fe/Bh);for(let V=0;V<qh/4;V++){let dt=Vt-1+V,St=d0(dt),re=(dt%4+4)%4;for(let Yt=0;Yt<4;Yt++){let $t=Xh+(re*4+Yt)%qh;if(!St||!Ou(St.s)||St.l&&yt.some(Ve=>Math.abs(Ve.s-St.s)<x+16)||yt.some(Ve=>ue(Ve)==="toll"&&Math.abs(Ve.s-St.s)<70)){S($t);continue}let Qt=ge(St.s),ce=St.l?-1:1,he=St.l?Qt.XL:Qt.XR,we=St.l?Math.PI/2:-Math.PI/2;Yt===0?bt($t,St.s,he+ce*3.35,0,-we,0,1):bt($t,St.s+(Yt-2)*.95,he+ce*(1.55+Ke(dt,Yt+50)*.25),.17,we+(Yt-2)*.45*ce,0,1)}}for(let V of Yh)V.instanceMatrix.needsUpdate=!0}let Ic=[],b0=7;if(c){let v=new is({vertexColors:!0});Ti.push(v);let _={city:["auto","car","scoot","car","bus","van","scoot","car"],x:["car","truck","car","jeep","bus","truck","car","van"],v:["car","scoot","jeep","truck","auto","bus","scoot","van"]},T=e.saver?8:22,I=c.kind==="city"||c.kind==="ecity";for(let S=0;S<T+3;S++){let bt=0,vt=()=>Ke(S*13+7+b0,++bt),Vt=S>=T?_.x:I?_.city:S%3?_.x:_.v,V=Vt[S%8],dt=new De,St=Mc(dt,{...rt},vt,V),re=new ri,Yt=new gn(tn(dt.geo()),v),$t=new De,Qt=new De;Yt.castShadow=!0,re.add(Yt);for(let we of St[1]?[St[1],-St[1]]:[0])$t.box(rt,St[0],St[0]+.03,St[2],St[2]+.14,we-.12,we+.12,[1,1,1]);re.add(new gn(tn($t.geo()),at)),L.add(re);let ce=S>=T,he=ce||S%5>2;Ic.push({m:re,ty:V,own:ce?S-T+1:0,fw:he,j:S%3+(S%7===3?1:0),v:(he?1:-1)*((V==="auto"||V==="scoot"?9:V==="truck"||V==="bus"?13:18)+Ke(S,4)*5),q:Ke(S,9)*700,gap:0})}}else if(i.metro){let v=new is({vertexColors:!0}),_=T=>{let I=0;return()=>Ke(T*13+7,++I)};Ti.push(v);for(let T=0;T<(e.saver?8:18);T++){let I=new De;f0(I,{...rt},_(T));let S=new gn(tn(I.geo()),v),bt=T%2===0;S.castShadow=!0,L.add(S),Ic.push({m:S,x:(bt?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(T>>1)%3],v:(bt?1:-1)*(8+Ke(T,4)*6),q:Ke(T,9)*640})}}function S0(v){let _=yo&&t.jam,T=t.halt>=0||t.done||cs<1.5;for(let I of Ic){let S,bt;if(I.own){if(_){I.m.visible=!1,I.gap=420,I.back=220;continue}I.own===3&&(I.back=Math.max(0,(I.back||0)-5*v));let V=[0,62,128,-70][I.own]+18*Math.sin(Ji*.045+I.own*2);I.own<3?(I.gap=Je(I.gap+(T?10:-3)*v,0,420),S=Ze/2+V+I.gap):S=-Ze/2+V-(I.back||0),bt=0;let dt=ge(Fe+S);if(I.gap>300||I.own===3&&Kr()>.2||dt.A===po.kaccha){I.m.visible=!1;continue}}else{if(I.q+=I.v*v,S=((I.q-Fe)%700+700)%700-240,_&&(S>_.x*ct-8&&S<Jr+30||S<8-_.y*ct&&S>-$r-30||!I.fw&&Fe+S>_.a*ct-40&&Fe+S<_.b*ct+Jr)?I.hid=1:Math.abs(S)>200&&(I.hid=0),I.hid){I.m.visible=!1;continue}let V=ge(Fe+S),dt=V.A.n;if(/auto|scoot/.test(I.ty)&&!/city|state|pukka|single|semi|nh2|kaccha/.test(V.ty)||I.fw&&(dt<2||V.t>.2)||!I.fw&&I.j>=dt){I.m.visible=!1;continue}bt=I.fw?V.L+V.w*(1.5+I.j%(dt-1)):V.OL+V.w*(dt-1-I.j+.5)}let vt=rn(Fe+S,bt,0),Vt=rn(Fe+S+4,bt,0);I.m.visible=!0,I.m.position.copy(vt),I.m.rotation.y=Math.atan2(-(Vt.z-vt.z),Vt.x-vt.x)+(I.fw?0:Math.PI)}}let tr=[],Jr=e.saver?95:190,$r=e.saver?45:85,Zh=e.saver?14:28,yo=null,Jh=null,$h=0,jh=0;if(c){let v=new is({vertexColors:!0});Ti.push(v),["car","auto","scoot","bus","car","van","truck","jeep","car","auto","scoot","truck","bus","car","van","scoot","car","bus","jeep","truck"].forEach((_,T)=>{let I=0,S=new De,bt=new De,vt=Mc(S,{...rt},()=>++I<4?(T*.381+I*.13+.07)%1:Ke(T*29+5,I),_);for(let St of vt[1]?[vt[1],-vt[1]]:[0])bt.box(rt,vt[0],vt[0]+.03,vt[2],vt[2]+.14,St-.12,St+.12,[1,1,1]);let Vt=tn(S.geo());Vt.computeBoundingBox();let V=(St,re)=>{let Yt=new Ws(St,re,Zh);return Yt.frustumCulled=!1,Yt.visible=!1,L.add(Yt),Ti.push(Yt),Yt},dt=V(Vt,v);dt.castShadow=!e.saver,tr.push({ty:_,m:dt,l:V(tn(bt.geo()),at),a:Vt.boundingBox.min.x,e:Vt.boundingBox.max.x})})}function w0(v){Jh=v,yo=[],$h=jh=0;let _=0,T=/acx|nh8/.test(ge(Fe).ty),I=tr.map(()=>0),S=Jr+$r,bt=()=>Ke(v*7+13,++_);for(let vt=0;vt<(e.saver?4:8);vt++){let Vt=vt%2===0,V=vt>>1,dt=Vt&&V===0;for(let St of dt?[1,-1]:[0]){let re=dt?Ze/2+3.2:0,Yt=dt?St>0?Jr:$r:S;for(let $t=0;$t<60;$t++){let Qt=-1;for(let we=0;we<12;we++){let Ve=bt()*tr.length|0,fn=tr[Ve];if(!(I[Ve]>=(/bus|truck/.test(fn.ty)?Zh*.3:Zh)||T&&/auto|scoot/.test(fn.ty)||dt&&St<0&&$t===0&&/bus|truck/.test(fn.ty))){Qt=Ve;break}}if(Qt<0)break;let ce=tr[Qt],he=ce.e-ce.a;if(re+he>Yt)break;I[Qt]++,yo.push({v:Qt,fw:Vt,j:V,own:dt?St:0,p:re+he/2,sh:(bt()-.5)*.35,c:(ce.a+ce.e)/2}),re+=he+1.3+bt()*1.9}}}}function A0(v){let _=t.jam;if(!(!!_&&t.halt<0&&!t.done)){if(yo){yo=null,Jh=null;for(let dt of tr)dt.m.visible=dt.l.visible=!1}return}Jh!==_.id&&w0(_.id);let I=_.x*ct,S=_.y*ct,bt=_.a*ct,vt=_.b*ct,Vt=Jr+$r,V=tr.map(()=>0);$h+=Math.sin(Ji*.17)*1.1*v,jh+=(cs+2.2+Math.sin(Ji*.4))*v;for(let dt of yo){let St;if(dt.own)St=dt.own*(dt.p+.45*(1+Math.sin(Ji*.5-dt.p*.09)))+(dt.own>0?I:-S);else if(dt.fw){let fn=((dt.p+$h*(dt.j&1?1:-1))%Vt+Vt)%Vt-$r;St=fn>=0?fn+I:fn-S}else if(St=((dt.p-jh)%Vt+Vt)%Vt-$r,Fe+St<bt-25||Fe+St>vt+Jr*.8)continue;if(St>Jr+25||St<-$r-25)continue;let re=ge(Fe+St);if(dt.j>=re.A.n||re.t>.5)continue;let Yt=(dt.own?0:dt.fw?re.L+re.w*(dt.j+.5):re.OL+re.w*(re.A.n-1-dt.j+.5))+dt.sh,$t=dt.fw?1:-1,Qt=rn(Fe+St,Yt,0),ce=rn(Fe+St+4,Yt,0),he=tr[dt.v],we=V[dt.v]++,Ve=Math.atan2(-(ce.z-Qt.z),ce.x-Qt.x)+(dt.fw?0:Math.PI);ve.makeRotationY(Ve).setPosition(Qt.x-Math.cos(Ve)*dt.c,Qt.y,Qt.z+Math.sin(Ve)*dt.c),he.m.setMatrixAt(we,ve),he.l.setMatrixAt(we,ve)}tr.forEach((dt,St)=>{dt.m.count=dt.l.count=V[St],dt.m.visible=dt.l.visible=V[St]>0,dt.m.instanceMatrix.needsUpdate=dt.l.instanceMatrix.needsUpdate=!0})}let Sr=new ri,va=null,Bu=!1,Kh=["#ff3b30","#2ee36a"].map(v=>tn(new ti({color:v})));if(c){let v=new De,_=P("#39414b");for(let T of[-2.9])v.box(rt,T-.07,T+.07,-.3,5.6,-.07,.07,_),v.box(rt,T,.9,5.4,5.52,-.05,.05,_);for(let[T,I]of[[-2.9,3.1],[.6,5]])v.box(rt,T-.2,T+.2,I-.5,I+.55,-.14,.1,P("#15181c"));Sr.add(new gn(tn(v.geo()),B));for(let[T,I]of[[0,.28],[1,-.28]])for(let[S,bt]of[[-2.9,3.1],[.6,5]]){let vt=new De;Bn(vt,0,0,0,.03,.13,14,[1,1,1],[1,1,1]);let Vt=tn(vt.geo());Vt.rotateX(Math.PI/2);let V=new gn(Vt,Kh[T]);V.position.set(S,bt+I,.11),V.userData.i=T,Sr.add(V)}Sr.visible=!1,L.add(Sr)}function T0(){let v=!!t.red;if(v&&!Bu&&(va=uo(Fe,Ze/2+Je(cs*1.9,5,34))),Bu=v,Sr.visible=va!=null&&va>Fe-120,!Sr.visible)return;let _=rn(va,0,0),T=rn(va+2,0,0);Sr.position.copy(_),Sr.rotation.y=Math.atan2(_.x-T.x,_.z-T.z),Kh[0].color.set(v?"#ff3b30":"#3a1210"),Kh[1].color.set(v?"#0d3318":"#2ee36a")}function E0(v){for(let _ of Ic){_.q+=_.v*v;let T=((_.q-Fe)%640+640)%640-260,I=rn(Fe+T,_.x,-.8-h),S=rn(Fe+T+4,_.x,0);_.m.position.copy(I),_.m.rotation.y=Math.atan2(-(S.z-I.z),S.x-I.x)+(_.v<0?Math.PI:0)}}let Ns=new gn(tn(new es(c?4.5:9,c?4.5:9)),tn(new ti({map:D,color:"#fff1cf",transparent:!0,opacity:0,blending:Gr,depthWrite:!1})));L.add(Ns);let Fe=0,cs=0,vo=0,dn=0,Zi=1,Ma=null,Si="auto",En=null,er=0,Pc=0,Qh=0,Lc=!1,ku=0,Ji=0,ba=0,Sa=0,zu=0,jr=!0,Gu=-1,Vu=0,Mo=0,Hu=0,Dc=0,nr=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1}];nr.push({yaw:0,pit:0,d:0}),c||(nr[3].d=Math.max(170,Ze*.5)),c&&(nr[0].d=Ze*1.15+6,nr[3].d=95,nr[4].d=Ze*1.1+5);let ir=nr.map(v=>({...v})),rn=(v,_,T)=>{let I=ua(v),S=Math.hypot(1,I);return new Bt(fo(v)-fo(Fe)+_/S,T,-(v-Fe)+_*I/S)},Kr=()=>{let v=1e9;for(let _ of yt)(!c||ue(_)!=="toll")&&(v=Math.min(v,Math.abs(_.s-Fe)));return c?1-bn(45,130,v):1-bn(120,340,v)},R0=v=>{let _=1e9;for(let T of yt)(!c||ue(T)==="bus")&&(_=Math.min(_,Math.abs(T.s-v)));return _<x-4?1:0},wa=v=>{let _=te(v,12);return _?bn(-12,6,Math.min(v-_[0],_[1]-v)):0},tf=0,Wu=c?c.K.H+.3:Ls?6.45:4.35,wr=c||Ge&&Ge.goods?$n[0]:$n[Math.min(2,$n.length-1)],Xu=c?c.K.W:Ge&&Ge.goods?1.5:1.6,ls=c?c.K.truck?c.K.ey:(c.K.wy[0]+c.K.wy[1])/2+.1:xo+1.28,Nc=c?c.K.truck?-wr.off*0-(c.K.tr?6.1:Ze)/2+1.15:-Ze*.12:Ge&&Ge.goods?-5:2.2,Us=0,Aa=new ti({vertexColors:!0}),$i=new ri;Ti.push(Aa);{let v=new De,_=P(c?"#cfc9bd":"#dcd8cc"),T=P("#3a3f47"),I=P(c?"#8a3b34":"#2f5f86"),S=Xu,bt=[-.95,.75],vt=ls-.42,Vt=ls+.42,V=(Yt,$t,Qt,ce,he)=>v.box(rt,S-.07,S,Qt,ce,Yt,$t,he);V(-2.6,2.4,ls-1.4,vt,_),V(-2.6,2.4,Vt,ls+1.1,_),V(-1.12,bt[0],vt,Vt,_),V(bt[1],2.4,vt,Vt,_),V(-2.6,-2.45,vt,Vt,_),v.box(rt,S-.14,S,vt-.05,vt,-2.6,2.4,gt(_,.8));for(let[Yt,$t]of[[bt[0]-.04,bt[0]],[bt[1],bt[1]+.04]])v.box(rt,S-.1,S,vt,Vt,Yt,$t,T);if(v.box(rt,S-.1,S,Vt,Vt+.04,bt[0],bt[1],T),c?c.K.bars:Ge&&!Ge.goods&&Ge.cars.some(Yt=>/sl|gs|mail|icf/i.test(Yt.id||"")))for(let Yt of[.2,.4])v.box(rt,S-.06,S-.045,vt+Yt,vt+Yt+.018,bt[0],bt[1],P("#aab2ba"));else(!c||!c.truck)&&v.box(rt,S-.12,S-.07,vt,Vt+.1,bt[1]-.2,bt[1]+.1,gt(I,.8));!(c&&c.truck)&&!(Ge&&Ge.goods)&&(v.box(rt,S-1.05,S-.16,ls-1.1,ls-.08,-1.2,-1.08,I),v.box(rt,S-.95,S-.28,ls-.08,ls+.08,-1.2,-1.09,gt(I,1.15)),v.box(rt,S-.16,S-.1,ls-.62,ls-.56,-.9,.3,T));let St=new gn(tn(v.geo()),Aa),re=new gn(St.geometry,Aa);re.scale.x=-1,re.material=tn(new ti({vertexColors:!0,side:2})),$i.add(St,re),$i.visible=!1,L.add($i)}let Ar=null;function C0(v){return(Ar===null||v-Ar>Ze+30+cs*1.2||Ar-v>320)&&(Ar=v+Je(cs*4.5,12,150)),Ar}function I0(v){let _=P0(v);if(v===0||v===4){let T=_.p,I=Fe-T.z,S=T.x-rn(I,0,0).x,bt=(1-bn(1.5,2.6,Math.abs(S)))*(1-bn(Ze/2+.5,Ze/2+4,Math.abs(I-Fe)));bt>0&&T.y<Wu+.9&&(wa(I)>.5?T.x+=(S<0?-1:1)*Math.max(0,2.4-Math.abs(S))*bt:T.y=kt(T.y,Wu+.9,bt))}return _}function P0(v){let _=L0(v===3&&tf?0:v),T=Fe-_.p.z,I=v===1||v===5||v===7||v===8?0:wa(T);if(h&&(v===0||v===4&&ir[4].d<60)){let Vt=yt.reduce((St,re)=>Math.min(St,Math.abs(re.s-T)),1e9),V=1-bn(x+16,x+50,Vt),dt=rn(T,0,0);V&&(_.p.x=kt(_.p.x,dt.x+Je(_.p.x-dt.x,-7.6,12.2),V),_.p.y=kt(_.p.y,Je(_.p.y,2,4.3),V))}if(!I)return _;let S=_.p,bt=rn(T,0,0),vt=S.x-bt.x;if(c&&v!==2){let Vt=ge(T),V=Vt.OL-Vt.OR>2?Vt.OR+.2:Vt.XR-.2;return S.x=kt(S.x,bt.x+Je(vt,Vt.XL+.2,V),I),S.y=kt(S.y,Je(S.y,.9,4.4),I),_}if(v===2){let Vt=rn(T-6,-2.55,2.7),V=rn(T+30,-1.7,2.2);return S.lerp(Vt,I),_.t.lerp(V,I),_.f=kt(_.f,62,I),_}return S.x=kt(S.x,bt.x+Je(vt,-2.5,6.8),I),S.y=kt(S.y,Je(S.y,.9,5.6),I),_}function L0(v){let _=uo(Fe,Ze/2),T=ba<Sa,I=Kr(),S=ir[v];if(v===0&&I>0&&S.yaw===nr[0].yaw&&S.pit===nr[0].pit&&(S={yaw:kt(S.yaw,c?2.72:2.86,I),pit:kt(S.pit,c?.13:.05,I),d:kt(S.d,c?Ze*1.1+6:27,I)}),v===5){let Yt=wr.g,$t=Yt.rotation.y,Qt=Math.cos($t),ce=Math.sin($t),he=(fn,_n,Gn)=>new Bt(Yt.position.x+Qt*fn+ce*Gn,_n,Yt.position.z-ce*fn+Qt*Gn),we=.62+S.yaw*Us*-1,Ve=Us*(Xu-.62);return{p:he(Ve,ls,Nc+.12),t:he(Ve+Us*Math.cos(we)*20,ls-1.1-S.pit*26,Nc+.12-Math.sin(we)*20),f:T?74:60}}if(v===6){let Yt=C0(_),$t=R0(Yt),Qt=c?$t>.5?-2.75:ge(Yt).XL-2.4:h?-6:$t>.5?-3.6:-6.4,ce=rn(Yt,Qt,0);ce.y=c?$t>.5?1.75:Math.max(1.5,le(Yt,Qt)+1.6):h||$t>.5?2.6:Math.max(1.5,le(Yt,Qt)+1.7);let he=_-Yt,we=kt(_,_-Ze,bn(-30,Ze+30,he)),Ve=rn(we+S.yaw*-Math.max(8,Math.abs(we-Yt)),0,(c?1.3:1.9)-S.pit*14),fn=Math.hypot(we-Yt,6);return{p:ce,t:Ve,f:Je(2*Math.atan((c?5:7)*S.d/fn)*57.3,20,T?80:66)}}if(v===7){if(c){let $t=c.K;return{p:rn(Fe-Ze*.1,-$t.W-1.25,.62),t:rn(_-$t.ax[0]+6+S.yaw*-9,-$t.W+.5,.62-S.pit*9),f:T?74:60}}let Yt=Fe+wr.off-(Ge&&!Ge.goods||m?11:8);return{p:rn(Yt,2.75,.72),t:rn(Yt+9+S.yaw*9,1.15,.55-S.pit*9),f:T?72:56}}if(v===8){let Yt=uo(Fe,-Ze/2),$t=rn(Yt+(c?.45:.2),c&&!c.K.tr?-.2:0,c?Math.max(1.3,c.K.ey):3.05),Qt=rn(Yt-70,0,(c?c.K.ey-2.4:2.2)-S.pit*40),ce=Math.atan2(Qt.x-$t.x,$t.z-Qt.z)+S.yaw;return{p:$t,t:new Bt($t.x+Math.sin(ce)*70,Qt.y,$t.z-Math.cos(ce)*70),f:T?74:60}}if(c&&v===1){let Yt=rn(_-.45,.36,c.K.ey),$t=rn(_+70,0,c.K.ey-2.4-S.pit*40),Qt=Math.atan2($t.x-Yt.x,Yt.z-$t.z)+S.yaw;return{p:Yt,t:new Bt(Yt.x+Math.sin(Qt)*70,$t.y,Yt.z-Math.cos(Qt)*70),f:T?74:60}}if(c&&v===2){let Yt=Math.max(2.5,(Ze*.55+4.5)*S.d),$t=kt(1.2,2.3,Je(S.d)),Qt=rn(Fe,-Yt,$t),ce=rn(Fe+S.yaw*40,0,1.55-S.pit*14),he=rn(_+3.4,-3.05,1.85),we=rn(_-5.5+S.yaw*12,-1.5,1.5-S.pit*8);return{p:Qt.lerp(he,I),t:ce.lerp(we,I),f:kt(T?72:56,T?76:64,I)}}if(v===1){let Yt=rn(_-.2,0,3.05),$t=rn(_+70,0,2.2-S.pit*40),Qt=Math.atan2($t.x-Yt.x,Yt.z-$t.z)+S.yaw;return{p:Yt,t:new Bt(Yt.x+Math.sin(Qt)*70,$t.y,Yt.z-Math.cos(Qt)*70),f:T?72:58}}if(v===2){let Yt=1-I,$t=Je(S.d),Qt=Fe+kt(m?Ze/2-Ps-Wi-3.4:Ge?Ze/2-as-Qs-Zr-Qs-(Ge.goods?2.9:1.12*ds)-1.5:Ze/2-53,kt(m?Ze/2-Ps*1.5-Wi-(m.me?2:0):Ge?Ze/2-as-Qs*1.5-Zr-1:Ze/2-2*$s-1.5*mo-1,Ze*(T?.36:.28),Yt),bn(.25,.9,S.d));return{p:rn(Qt+kt(2,kt(-2.5,4,Yt),$t),-Math.max(3.4,kt(6.3,17,Yt)*S.d),kt(1.5,kt(2.75,3.3,Yt),$t)),t:rn(Qt+kt(2,kt(1.2,T?1:8,Yt),$t)+S.yaw*40,0,kt(1.2,1.9,$t)-S.pit*14),f:T?kt(74,66,Yt):kt(66,52,Yt)}}let bt=v===4&&wa(_-10);bt>.01&&(S={...S,d:kt(S.d,Math.min(S.d,26),bt)});let vt=v===3?rn(Fe+Ze*.18,0,0):c?rn(v===4?Fe:_-Math.min(13,Ze*.5),0,v===4?1.7:1.3):v===4?rn(kt(_-10,Fe,bn(60,230,S.d)),0,1.9):rn(_-13,0,2.4),Vt=Math.atan2(ua(_-13),1)+S.yaw+Math.PI,V=S.d*(T?v===3?1.25:1.12:1),dt=Math.cos(S.pit),St=new Bt(vt.x+Math.sin(Vt)*dt*V,vt.y+Math.sin(S.pit)*V,vt.z-Math.cos(Vt)*dt*V),re=Fe-St.z;if(St.y=Math.max(St.y,(v!==3&&te(re,0)?-9:le(re,St.x+fo(Fe)-fo(re)))+1.6,I>.5&&v===4?2.6:.75),v===0){vt.y+=1.2;let Yt=c?4:7;vt.x-=Math.sin(Vt)*Yt*dt,vt.z+=Math.cos(Vt)*Yt*dt}return vt.y-=V*(T?.12:.05),{p:St,t:vt,f:T?60:48}}let bo=new Bt,qn=new Ye,ef=new Ye;function D0(v){let _=t.T||{dl:1,gw:0,fr:.5},T=Si==="day"?1:Si==="night"?0:_.dl,I=Si==="auto"?_.gw*Math.min(1,_.dl*3+.25):0;if(En===null)En=T,er=I;else{let Vt=e.reduced?1:1-Math.exp(-v*2.2);En+=(T-En)*Vt,er+=(I-er)*Vt}let S=1-En,bt=(Si==="auto"?Je(_.fr,.04,.96):.36)*Math.PI;W.top.value.set("#050a1f").lerp(qn.set("#2f7fd0"),En).lerp(qn.set("#4a5f9c"),er*.6),W.hor.value.set("#1b2a4a").lerp(qn.set("#c6dff0"),En).lerp(qn.set("#f3b184"),er*.75),W.sunC.value.set("#fff0d0").lerp(qn.set("#ff9a4a"),er).multiplyScalar(En),W.nt.value=S,W.tm.value=Ji,W.sd.value.set(-Math.cos(bt)*.9,Math.max(.06,Math.sin(bt)*.95),.42).normalize(),L.fog.color.copy(W.hor.value),y.material.color.copy(W.hor.value).lerp(qn.set("#050a1f").lerp(ef.set("#5f86a0"),En),.42);let vt=En>.5;et.color.set(vt?"#fff1da":"#9fb6ff").lerp(qn.set("#ffb070"),er*.7*En),et.intensity=vt?2.7*bn(.5,.9,En)+.05:.75*bn(.5,.1,En)+.05,et.target.position.copy(bo),et.position.copy(bo).addScaledVector(vt?W.sd.value:W.md.value,320),E.intensity=kt(.55,1.55,En),E.color.set("#7f97d8").lerp(qn.set("#dcecff"),En),E.groundColor.set("#1d2238").lerp(qn.set("#8f8a68"),En);{let Vt=Kr();E.intensity+=Vt*(.35+.75*S),E.color.lerp(qn.set("#ffe2b4"),Vt*S*.6),E.groundColor.lerp(qn.set("#a89a80"),Vt*.5)}w.color.setRGB(kt(1,.13,En),kt(1,.2,En),kt(1,.36,En)),wt.color.setRGB(kt(1,.03,En),kt(1,.035,En),kt(1,.045,En)),nt.envMapIntensity=kt(.04,.42,En)*(1-er*.35),it.envMapIntensity=kt(.05,.95,En)*(1-er*.3),Ct.color.setScalar(kt(1,.8,En)),Xt.opacity=.13*S;for(let Vt of pt)Vt.emissiveIntensity=.55*S;k.color.set("#59627a").lerp(qn.set("#3a4048"),En),Ut.opacity=.5*S,X.material.opacity=bn(.55,1,S),X.visible=S>.5,$.intensity=S*300,Ns.material.opacity=(.15+.75*S)*(pi?.5:1)}let li=0;function N0(v){let _=wa(Fe-M.position.z);li=jr?_:li+(_-li)*Math.min(1,v*5),C.material.color.copy(W.hor.value).lerp(qn.set("#1d2740").lerp(ef.set("#ffffff"),En),.7),!(li<.01)&&(et.intensity*=1-li,E.intensity=kt(E.intensity,.85,li),E.color.lerp(qn.set("#ffe6bf"),li),E.groundColor.lerp(qn.set("#6a5c48"),li),L.fog.color.lerp(qn.set("#1c1915"),li),wt.color.lerp(qn.setRGB(1,1,1),li),nt.envMapIntensity*=1-li*.8,it.envMapIntensity*=1-li*.85,Xt.opacity=Math.max(Xt.opacity,.13*li),$.intensity=Math.max($.intensity,240*li),Ns.material.opacity=Math.max(Ns.material.opacity,.7*li))}function qu(){Hu=Uc?0:s(".r3-b").offsetHeight;let v=t,_=(V,dt)=>{let St=s(V);St.textContent!==dt&&(St.textContent=dt)},T=V=>String(V).padStart(2,"0"),I,S;if(v.done)I="Arrived",S=v.st[v.st.length-1][0];else if(v.halt>=0){let V=Math.max(0,Math.round(v.left*3600));I="Stopped, leaves in "+(V>=3600?Math.floor(V/3600)+" h "+Math.floor(V%3600/60)+" min":Math.floor(V/60)+":"+T(V%60)),S=v.st[v.halt][0]}else{let V=Math.max(0,v.nx[2]-v.km);I=`Next stop in ${V<10?V.toFixed(1):Math.round(V)} km`,S=v.nx[0]}{let V=te(Fe+Ze/2-20),dt=Fe+Ze/2-20,St=_t.find(Yt=>Yt[4]&&dt>Yt[0]&&dt<Yt[1]),re=Yt=>Yt>=1?Yt.toFixed(1)+" km":Math.round(Yt*100)*10+" m";_("[data-rt]",V?(V[2]||"Tunnel")+", "+re(V[3]):St?St[4]:Dt),_("[data-ld]",v.land||"")}_("[data-v]",String(Math.round(v.kmh))),_("[data-nl]",I),_("[data-nx]",S),_("[data-q]",(v.pct*100).toFixed(1)+"%");let bt=v.info||{},vt=bt.max||160,Vt=Je(v.kmh/vt);_("[data-a]",(bt.done||Math.round(v.km))+" km done"),_("[data-b]",(bt.left||Math.round(Math.max(0,v.tot-v.km)))+" km left"),nf(),_("[data-mx]","up to "+vt),s("[data-g]").setAttribute("stroke-dasharray",(Vt*100).toFixed(1)+" 100"),s("[data-h]").style.transform=`rotate(${(180*Vt-90).toFixed(1)}deg)`,_("[data-st]",bt.status||""),_("[data-tr]",bt.trip||""),_("[data-al]",bt.all||""),s("[data-f]").style.width=(v.km/v.tot*100).toFixed(3)+"%"}let Ta=i.details!=null?i.details:n.clientWidth>900,Uc=!1,Yu=0,Zu=v=>{Uc=v,n.classList.toggle("z",v);let _=s(".r3-h");clearTimeout(Yu),_.classList.toggle("y",v),v&&(r.focus({preventScroll:!0}),Yu=setTimeout(()=>_.classList.remove("y"),2200))},Ju=()=>{s("[data-dt]").hidden=!Ta,s("[data-i]").setAttribute("aria-pressed",Ta)},ry=()=>Si==="auto"?(t.T?t.T.dl:1)<.5:Si==="night",Tr="auto",ji=0,ms=0,oy=!1,U0=()=>Tr==="auto"?t.wx||"clear":Tr;function $u(){let v=s("[data-wx]"),_={auto:"Auto",clear:"Clear",rain:"Rain",fog:"Fog"}[Tr],T={auto:"clear",clear:"rain",rain:"fog",fog:"the ride's own weather"}[Tr];v.innerHTML=ty[Tr]+`<span>${_}</span>`,v.title=Tr==="auto"?"Weather of this ride today":"Weather: "+_.toLowerCase(),v.setAttribute("aria-label",`Weather: ${_.toLowerCase()}. Switch to ${T}`)}let F0=e.saver?450:e.phone?800:1500,Er={cp:{value:new Bt},of:{value:new Bt},vl:{value:new Bt},op:{value:0},sd:{value:0},c:{value:new Ye}},ju=new ns({uniforms:Er,transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 cp,of,vl;uniform float sd;attribute float e;varying float a;void main(){vec3 bx=vec3(34.,20.,34.);vec3 p=mod(position*bx+of-cp,bx)-bx*.5;float d=length(p);a=(1.-e)*smoothstep(17.,9.,d)*smoothstep(.7,2.5,d);if(sd!=0.&&p.x*sd<1.1)a=0.;vec3 q=p+cp-vl*.045*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"uniform float op;uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*op);}"}),Ku=(()=>{let v=new Xn,_=[],T=[];for(let S=0;S<F0;S++){let bt=Ke(S,1),vt=Ke(S,2),Vt=Ke(S,3);_.push(bt,vt,Vt,bt,vt,Vt),T.push(0,1)}v.setAttribute("position",new cn(_,3)),v.setAttribute("e",new cn(T,1));let I=new Zo(v,ju);return I.frustumCulled=!1,I.visible=!1,L.add(I),Ti.push(v,ju),I})();function O0(v){let _=jr||e.reduced?1:Math.min(1,v*.9),T=U0();ji+=((T==="rain"?1:0)-ji)*_,ms+=((T==="fog"?1:0)-ms)*_;let I=Math.max(ji*.8,ms*.9);if(L.fog.near=kt(220,ms>ji?14:70,Math.max(ji,ms)),L.fog.far=kt(e.saver?680:1080,ms>ji?230:560,Math.max(ji,ms)),B.color.setScalar(1-.2*ji),I<.01)return;qn.set("#1a2233").lerp(ef.set(ms>ji?"#cfd6da":"#9aa7b0"),En),W.hor.value.lerp(qn,I),W.top.value.lerp(qn.multiplyScalar(ms>ji?.97:.8),I),W.sunC.value.multiplyScalar(1-I),L.fog.color.copy(W.hor.value),y.material.color.lerp(W.hor.value,ms>ji?.96*I:.75*I),et.intensity*=1-.85*I,E.intensity*=1-.08*I,E.color.lerp(qn.set("#c4ccd4").multiplyScalar(kt(.6,1,En)),I*.6),X.material.opacity*=1-I,it.envMapIntensity*=1-.5*I;let S=.35*I*En;wt.color.lerp(qn.setRGB(1,1,1),S),Ns.material.opacity=Math.max(Ns.material.opacity,.55*I)}function B0(){let v=ji*(1-li)*(1-wa(Fe-M.position.z));if(Ku.visible=v>.02,!Ku.visible)return;let _=Er.vl.value.set(1.2,-11,Je(cs,0,16)),T=Math.min(.1,Qu);Er.of.value.addScaledVector(_,T);let I=Er.of.value;I.set(I.x%34,I.y%20,I.z%34),Er.cp.value.copy(M.position),Er.op.value=.62*v,Er.sd.value=dn===5?Us:0,Er.c.value.set("#7f8ca0").lerp(qn.set("#e6eef4"),En)}let Qu=0;function nf(){let v=s("[data-dn]"),_=new Date,T=String(_.getHours()).padStart(2,"0")+":"+String(_.getMinutes()).padStart(2,"0"),I=Si+T;v.dataset.k!==I&&(v.dataset.k=I,v.innerHTML=(Si==="auto"?ey:Si==="day"?ny:iy)+`<span>${Si==="auto"?"Live "+T:Si==="day"?"Day":"Night"}</span>`,v.title=Si==="auto"?"Light follows the real time of day":Si==="day"?"Always day":"Always night",v.setAttribute("aria-label",Si==="auto"?`Light: live time, ${T}. Switch to day`:Si==="day"?"Light: day. Switch to night":"Light: night. Switch to live time"))}let td=null,ed=()=>td||(td=$n.reduce((v,_)=>_.off<v.off?_:v,$n[0]));function nd(v){if(Mo=3,R=v===8?O+60:b+(Ze>300?120:0),z=v===8?b+(Ze>300?120:0):O,v===5&&(dn===5||!Us)&&(Us=Us?-Us:Ce(se(Fe),"sea")>.4&&!(h&&!c)?1:-1),v===6&&(Ar=null),v===dn){Object.assign(ir[v],nr[v]);return}Ma={p:M.position.clone(),t:bo.clone(),f:M.fov},Zi=e.reduced?1:0,dn=v,v>4&&Zi<1&&v!==6&&(Zi=1),v===4&&Kr()>.5&&(ir[4].yaw=2.86,ir[4].pit=.06),n.querySelectorAll("[data-c]").forEach(_=>_.setAttribute("aria-pressed",+_.dataset.c===v))}function k0(){let v=n.clientWidth,_=n.clientHeight,T=e.dpr();!v||!_||v===ba&&_===Sa&&T===zu||(ba=v,Sa=_,zu=T,o.setPixelRatio(T),o.setSize(v,_,!1),M.aspect=v/_)}function id(v){if(Lc)return;Qh=requestAnimationFrame(id);let _=e.fps();if(!_||v-Pc<1e3/_-3)return;let T=Pc?Math.min(.5,(v-Pc)/1e3):0,I=Math.min(.1,T);Pc=v,Ji+=I;let S=i.get();if(!S){i.close();return}t=S,t.key!==Ft&&(de(),jr=!0);let bt=t.km*ct;if(cs+=(t.kmh/3.6*(ct/1e3)-cs)*Math.min(1,I*4),jr||Math.abs(bt-Fe)>400){if(jr)for(let $t of[...ee.values()])Tn($t);Fe=bt,Kn(Fe,99),s(".r3-l").classList.add("x"),jr=!1}else t.halt>=0||t.done?Fe+=(bt-Fe)*Math.min(1,I*3):(Fe+=cs*I,Fe+=(bt-Fe)*Math.min(1,I*1.5));Kn(Fe,1),k0();for(let $t of ee.values())$t.g.position.set($t.cx-fo(Fe),0,Fe-$t.s0);vo+=((t.halt>=0?t.doors:t.done&&Rn.in&&Rn.ti>2&&Rn.ti<60?1:0)-vo)*Math.min(1,I*6);for(let $t of $n){let Qt=uo(Fe,$t.off),ce=$t.h||8,he=rn(Qt+ce,0,0),we=rn(Qt-ce,0,0);if($t.g.position.set((he.x+we.x)/2,cs>1?Math.sin(Ji*6+$t.off)*.012:0,(he.z+we.z)/2),$t.g.rotation.y=Math.atan2(we.x-he.x,we.z-he.z),$t.sl)$t.sl[0].position.z=-vo*m.DH*.94,$t.sl[1].position.z=vo*m.DH*.94;else if($t.d)$t.d.position.z=vo*1.24;else if($t.leaf)for(let Ve of $t.leaf)Ve.rotation.y=vo*1.45*(Ve.userData.k||1)}Pn(Fe-Vu),Vu=Fe;for(let $t of ee.values())for(let Qt of $t.T)Qt.rotation.z=Qt.userData.a+Ji*.2094;if(v0(T),i.metro&&E0(T),c&&(M0(),A0(T),S0(T),T0(),Ln()),dn===4&&(Mo+=T,!e.reduced&&!Rr.size&&Mo>(Kr()>.5?15:3))){let $t=ir[4],Qt=Kr(),ce=Math.min(1,T*1.2)*Qt;$t.yaw+=T*.16*bn(3,5,Mo)*(1-Qt)+(Math.round(($t.yaw-2.86)/6.2832)*6.2832+2.86-$t.yaw)*ce,$t.pit+=(.06-$t.pit)*ce}{let $t=te(Fe+Ze/2,0),Qt=dn===3&&$t&&Fe-Ze/2>$t[0]+10&&Fe+Ze/2<$t[1]-70?1:0;Qt!==tf&&(tf=Qt,Zi=1)}let vt=I0(dn);if(Zi<1&&Ma){Zi=Math.min(1,Zi+T/1.3);let $t=Zi*Zi*(3-2*Zi);M.position.lerpVectors(Ma.p,vt.p,$t),bo.lerpVectors(Ma.t,vt.t,$t),M.fov=kt(Ma.f,vt.f,$t)}else M.position.copy(vt.p),bo.copy(vt.t),M.fov=vt.f;Dc+=((dn===2?Kr()*bn(.25,.9,ir[2].d)*Hu:0)-Dc)*(jr||e.reduced?1:Math.min(1,T*3)),M.lookAt(bo),Dc>1?M.setViewOffset(ba,Sa,0,Dc,ba,Sa):(M.clearViewOffset(),M.updateProjectionMatrix()),G.position.set(M.position.x,0,M.position.z),X.position.copy(G.position),y.position.copy(G.position);let Vt=se(Fe),V=(Vt[0].sn?1-Vt[2]:0)+(Vt[1].sn?Vt[2]:0);C.visible=V>.4,C.position.copy(M.position).setY(0);let dt=30+Ce(Vt,"far")*1.5;if(y.scale.y=y.scale.y<5?dt:y.scale.y+(dt-y.scale.y)*Math.min(1,I*.4),C.scale.y=y.scale.y,D0(T),Qu=T,O0(T),N0(T),et.castShadow&&Gu!==dn){Gu=dn;let $t=et.shadow.camera,Qt=dn===3?210:75;$t.left=$t.bottom=-Qt,$t.right=$t.top=Qt,$t.updateProjectionMatrix()}let St=uo(Fe,Ze/2),re=rn(St+.1,0,Ac),Yt=rn(St+60,0,-1);$.position.copy(re),$.target.position.copy(Yt),Ns.position.copy(re),Ns.lookAt(M.position),Ns.visible=dn!==1&&M.position.clone().sub(re).dot(Yt.sub(re))>0,$n[0].g.visible=dn!==1||Zi<.85;{let $t=ed();$t!==$n[0]?$t.g.visible=dn!==8||Zi<.85:dn===8&&($t.g.visible=Zi<.85)}if(dn===8){let $t=uo(Fe,-Ze/2);$.position.copy(rn($t-.2,0,3)),$.target.position.copy(rn($t-60,0,-.5)),$.intensity*=.45}if((wr!==$n[0]&&wr!==ed()||dn===5)&&(wr.g.visible=dn!==5),$i.visible=dn===5,dn===5){$i.position.copy(wr.g.position),$i.rotation.y=wr.g.rotation.y,$i.position.x+=Math.sin($i.rotation.y)*Nc,$i.position.z+=Math.cos($i.rotation.y)*Nc,$i.children[0].visible=Us>0,$i.children[1].visible=Us<0;let $t=kt(.34,.8,En)*(1-.35*li);Aa.color.setRGB($t,$t*.97,$t*.92),$i.children[1].material.color.copy(Aa.color)}(dn===5||dn===1||dn===8)&&(Ns.visible=!1),B0(),o.render(L,M),v-ku>120&&(ku=v,qu(),i.cam&&i.cam({mode:dn,deep:li,rain:ji*(1-li),fog:ms,away:dn===6&&Ar!=null?Math.max(0,Math.abs(Fe-Ar)-Ze/2):0}))}let Rr=new Map,Ea=0,So=null,z0=()=>dn===0||dn===3||dn===4,sd=(v,_)=>{let T=ir[dn];Mo=0,z0()?(T.yaw+=v,T.pit=Je(T.pit+_,dn===3?.2:dn===4?-.04:.03,1.5)):dn===5?(T.yaw=Je(T.yaw-v*.5,-1.1,1.1),T.pit=Je(T.pit-_*.4,-.3,.3)):(T.yaw=Je(T.yaw-v*.5,-.9,.9),T.pit=Je(T.pit-_*.4,-.16,.14))},sf=v=>{let _=ir[dn];Mo=0,dn===0?_.d=Je(_.d*v,9,90):dn===4?_.d=Je(_.d*v,6.5,260):dn===6?_.d=Je(_.d*v,.5,2):dn===2?_.d=Je(_.d*v,.24,1.8):dn===3&&(_.d=Je(_.d*v,c?35:70,Math.max(330,Ze*1.1)))};r.addEventListener("pointerdown",v=>{try{r.setPointerCapture(v.pointerId)}catch{}Rr.set(v.pointerId,[v.clientX,v.clientY]),Ea=0,So=Rr.size===1&&v.button===0?[v.clientX,v.clientY,v.timeStamp]:null}),r.addEventListener("pointermove",v=>{let _=Rr.get(v.pointerId);if(!_)return;let T=v.clientX-_[0],I=v.clientY-_[1];if(Rr.set(v.pointerId,[v.clientX,v.clientY]),Rr.size===2){let[S,bt]=[...Rr.values()],vt=Math.hypot(S[0]-bt[0],S[1]-bt[1]);Ea&&sf(Ea/vt),Ea=vt}else sd(T*.006,I*.005)});let rd=v=>{Rr.delete(v.pointerId),Ea=0};r.addEventListener("pointerup",v=>{rd(v),So&&v.timeStamp-So[2]<350&&Math.hypot(v.clientX-So[0],v.clientY-So[1])<8&&Zu(!Uc),So=null}),r.addEventListener("pointercancel",rd),r.addEventListener("wheel",v=>{v.preventDefault(),sf(Math.exp(v.deltaY*.001))},{passive:!1}),n.addEventListener("click",v=>{let _=v.target.closest("button");_&&(_.dataset.c!=null?nd(+_.dataset.c):_.hasAttribute("data-tt")?i.timetable():_.hasAttribute("data-i")?(Ta=!Ta,Ju(),i.onDetails&&i.onDetails(Ta)):_.hasAttribute("data-x")?i.close():_.hasAttribute("data-wx")?(Tr={auto:"clear",clear:"rain",rain:"fog",fog:"auto"}[Tr],$u()):_.hasAttribute("data-dn")&&(Si={auto:"day",day:"night",night:"auto"}[Si],nf()))});function od(v){if(document.querySelector("dialog[open]"))return;let _=document.activeElement,T={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[v.key];if(Uc&&(v.key==="Escape"||v.key==="Tab"))v.preventDefault(),Zu(!1);else if(v.key==="Escape")v.preventDefault(),i.close();else if(/^[1-9]$/.test(v.key))nd(p0[+v.key-1][0]);else if(T&&_===r)v.preventDefault(),sd(...T);else if(_===r&&/^[+=-]$/.test(v.key))sf(v.key==="-"?1.1:.9);else if(v.key==="Tab"){let I=[...n.querySelectorAll("button,canvas")],S=I.indexOf(_);v.preventDefault(),I[(S+(v.shiftKey?I.length-1:1)+I.length)%I.length].focus()}v.stopImmediatePropagation()}addEventListener("keydown",od,!0),r.addEventListener("webglcontextlost",v=>{v.preventDefault(),Lc||i.close("lost")}),Ju(),nf(),de(),$u(),qu(),s("[data-x]").focus({preventScroll:!0});let G0=setTimeout(()=>{Qh=requestAnimationFrame(id)},60);return{el:n,close(){if(!Lc){Lc=!0,clearTimeout(G0),cancelAnimationFrame(Qh),removeEventListener("keydown",od,!0);for(let v of[...ee.values()])Tn(v);for(let v of Ti)v.dispose();for(let v of[G,X,y,C])v.geometry.dispose(),v.material.dispose();for(let v of[zt,B,w,U,k,nt,wt,Ut,Xt,at,q,J,D])v.dispose();et.shadow.dispose(),o.dispose(),o.forceContextLoss(),n.remove()}},info:()=>({calls:o.info.render.calls,tris:o.info.render.triangles,chunks:ee.size,geo:o.info.memory.geometries,tex:o.info.memory.textures})}}export{Fb as open};
