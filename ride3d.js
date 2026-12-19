/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js 16c01d1b4687. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */
var qu=0,sh=1,Yu=2;var lr=1,Zu=2,Zr=3,Hs=0,qn=1,fi=2,cr=0,Jr=1,Ws=2,rh=3,oh=4,Ju=5;var hr=100,$u=101,Ku=102,ju=103,Qu=104,tf=200,ef=201,nf=202,sf=203,ah=204,lh=205,rf=206,of=207,af=208,lf=209,cf=210,hf=211,uf=212,ff=213,df=214,qa=0,Ya=1,Za=2,Ur=3,Ja=4,$a=5,Ka=6,ja=7,Sl=0,pf=1,mf=2,rs=0,ch=1,hh=2,uh=3,fh=4,dh=5,ph=6,mh=7;var gh=300,ur=301,$r=302,Kr=303,wl=304,Fr=1e3,ji=1001,Qa=1002,Hn=1003,gf=1004;var Jo=1005;var oi=1006,Al=1007;var Ms=1008;var di=1009,xh=1010,_h=1011,jr=1012,Tl=1013,Hi=1014,Li=1015,Wi=1016,El=1017,Cl=1018,fr=1020,vh=35902,yh=35899,Mh=1021,bh=1022,Xi=1023,vs=1026,bs=1027,Rl=1028,Il=1029,Xs=1030,Pl=1031;var Ll=1033,$o=33776,Ko=33777,jo=33778,Qo=33779,Dl=35840,Nl=35841,Ul=35842,Fl=35843,Ol=36196,Bl=37492,zl=37496,kl=37488,Gl=37489,ta=37490,Vl=37491,Hl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,Zl=37813,Jl=37814,$l=37815,Kl=37816,jl=37817,Ql=37818,tc=37819,ec=37820,nc=37821,ic=36492,sc=36494,rc=36495,oc=36283,ac=36284,ea=36285,lc=36286;var wo=2300,tl=2301,Wa=2302,Jc=2303,$c=2400,Kc=2401,jc=2402;var xf=3200;var na=0,_f=1,Ss="",Xn="srgb",Ao="srgb-linear",To="linear",hn="srgb";var Xa=7680;var vf=519,yf=512,Mf=513,bf=514,Sh=515,Sf=516,wf=517,wh=518,Ah=519,Af=35044;var Th="300 es",Ri=2e3,Or=2001;function Rd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Id(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tf(){let i=Eo("canvas");return i.style.display="block",i}var mu={},Br=null;function Eh(...i){let t="THREE."+i.shift();Br?Br("log",t,...i):console.log(t,...i)}function Ef(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=Ef(i);let t="THREE."+i.shift();if(Br)Br("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ze(...i){i=Ef(i);let t="THREE."+i.shift();if(Br)Br("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function So(...i){let t=i.join(" ");t in mu||(mu[t]=!0,Ue(...i))}function Cf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rf={[qa]:qa,[Za]:Ka,[Ja]:Ja,[Ur]:$a,[Ya]:Ya,[Ka]:Za,[ja]:ja,[$a]:Ur},Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tc=Math.PI/180,Co=180/Math.PI;function ia(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[e&63|128]+Jn[e>>8&255]+"-"+Jn[e>>16&255]+Jn[e>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function Pd(i,t){return(i%t+t)%t}function Ec(i,t,e){return(1-e)*i+e*t}function If(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ld(i,t){if(t.constructor===Float32Array)return i;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Dd(i,t){if(t.constructor===Float32Array)return i;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Dh=class Dh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=en(this.x,t.x,e.x),this.y=en(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=en(this.x,t,e),this.y=en(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dh.prototype.isVector2=!0;var tn=Dh,ts=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(f!==_||c!==u||l!==m||h!==g){let p=c*u+l*m+h*g+f*_;p<0&&(u=-u,m=-m,g=-g,_=-_,p=-p);let d=1-a;if(p<.9995){let v=Math.acos(p),A=Math.sin(v);d=Math.sin(d*v)/A,a=Math.sin(a*v)/A,c=c*d+u*a,l=l*d+m*a,h=h*d+g*a,f=f*d+_*a}else{c=c*d+u*a,l=l*d+m*a,h=h*d+g*a,f=f*d+_*a;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*m-l*u,t[e+1]=c*g+h*u+l*f-a*m,t[e+2]=l*g+h*m+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f-u*m*g;break;case"YXZ":this._x=u*h*f+l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f+u*m*g;break;case"ZXY":this._x=u*h*f-l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f-u*m*g;break;case"ZYX":this._x=u*h*f-l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f+u*m*g;break;case"YZX":this._x=u*h*f+l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f-u*m*g;break;case"XZY":this._x=u*h*f-l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f+u*m*g;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nh=class Nh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=en(this.x,t.x,e.x),this.y=en(this.y,t.y,e.y),this.z=en(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=en(this.x,t,e),this.y=en(this.y,t,e),this.z=en(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nh.prototype.isVector3=!0;var gt=Nh,Cc=new gt,gu=new ts,Uh=class Uh{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],g=n[8],_=s[0],p=s[3],d=s[6],v=s[1],A=s[4],S=s[7],R=s[2],E=s[5],x=s[8];return r[0]=o*_+a*v+c*R,r[3]=o*p+a*A+c*E,r[6]=o*d+a*S+c*x,r[1]=l*_+h*v+f*R,r[4]=l*p+h*A+f*E,r[7]=l*d+h*S+f*x,r[2]=u*_+m*v+g*R,r[5]=u*p+m*A+g*E,r[8]=u*d+m*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,m=l*r-o*c,g=e*f+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return So("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rc.makeScale(t,e)),this}rotate(t){return So("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rc.makeRotation(-t)),this}translate(t,e){return So("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uh.prototype.isMatrix3=!0;var Ve=Uh,Rc=new Ve,xu=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){let i={enabled:!0,workingColorSpace:Ao,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===hn&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===hn&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?To:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ao]:{primaries:t,whitePoint:n,transfer:To,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:t,whitePoint:n,transfer:hn,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}var Qe=Nd();function _s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,el=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yr===void 0&&(yr=Eo("canvas")),yr.width=t.width,yr.height=t.height;let s=yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_s(e[n]/255)*255):e[n]=_s(e[n]);return{data:e,width:t.width,height:t.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ud=0,zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=ia(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ic(s[o].image)):r.push(Ic(s[o]))}else r=Ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?el.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Fd=0,Pc=new gt,ai=class i extends Qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ji,s=ji,r=oi,o=Ms,a=Xi,c=di,l=i.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ia(),this.name="",this.source=new zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tn(0,0),this.repeat=new tn(1,1),this.center=new tn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fr:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fr:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=gh;ai.DEFAULT_ANISOTROPY=1;var Fh=class Fh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],g=c[9],_=c[2],p=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,S=(m+1)/2,R=(d+1)/2,E=(h+u)/4,x=(f+_)/4,w=(g+p)/4;return A>S&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=x/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=en(this.x,t.x,e.x),this.y=en(this.y,t.y,e.y),this.z=en(this.z,t.z,e.z),this.w=en(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=en(this.x,t,e),this.y=en(this.y,t,e),this.z=en(this.z,t,e),this.w=en(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fh.prototype.isVector4=!0;var bn=Fh,nl=class extends Qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new bn(0,0,t,e),this.scissorTest=!1,this.viewport=new bn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ai({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ro=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var bl=class bl{constructor(t,e,n,s,r,o,a,c,l,h,f,u,m,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,m,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,f,u,m,g,_,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),o=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,m=c*f,g=l*h,_=l*f;e[0]=u+_*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,m=c*f,g=l*h,_=l*f;e[0]=u-_*a,e[4]=-o*f,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,m=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=g*l-m,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*f,e[8]=g*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+g,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=o*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Od,t,Bd)}lookAt(t,e,n){let s=this.elements;return _i.subVectors(t,e),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),Ps.crossVectors(n,_i),Ps.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),Ps.crossVectors(n,_i)),Ps.normalize(),va.crossVectors(_i,Ps),s[0]=Ps.x,s[4]=va.x,s[8]=_i.x,s[1]=Ps.y,s[5]=va.y,s[9]=_i.y,s[2]=Ps.z,s[6]=va.z,s[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],g=n[2],_=n[6],p=n[10],d=n[14],v=n[3],A=n[7],S=n[11],R=n[15],E=s[0],x=s[4],w=s[8],et=s[12],O=s[1],W=s[5],tt=s[9],G=s[13],T=s[2],z=s[6],K=s[10],V=s[14],vt=s[3],H=s[7],rt=s[11],st=s[15];return r[0]=o*E+a*O+c*T+l*vt,r[4]=o*x+a*W+c*z+l*H,r[8]=o*w+a*tt+c*K+l*rt,r[12]=o*et+a*G+c*V+l*st,r[1]=h*E+f*O+u*T+m*vt,r[5]=h*x+f*W+u*z+m*H,r[9]=h*w+f*tt+u*K+m*rt,r[13]=h*et+f*G+u*V+m*st,r[2]=g*E+_*O+p*T+d*vt,r[6]=g*x+_*W+p*z+d*H,r[10]=g*w+_*tt+p*K+d*rt,r[14]=g*et+_*G+p*V+d*st,r[3]=v*E+A*O+S*T+R*vt,r[7]=v*x+A*W+S*z+R*H,r[11]=v*w+A*tt+S*K+R*rt,r[15]=v*et+A*G+S*V+R*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],g=t[3],_=t[7],p=t[11],d=t[15],v=c*m-l*u,A=a*m-l*f,S=a*u-c*f,R=o*m-l*h,E=o*u-c*h,x=o*f-a*h;return e*(_*v-p*A+d*S)-n*(g*v-p*R+d*E)+s*(g*A-_*R+d*x)-r*(g*S-_*E+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],g=t[12],_=t[13],p=t[14],d=t[15],v=e*a-n*o,A=e*c-s*o,S=e*l-r*o,R=n*c-s*a,E=n*l-r*a,x=s*l-r*c,w=h*_-f*g,et=h*p-u*g,O=h*d-m*g,W=f*p-u*_,tt=f*d-m*_,G=u*d-m*p,T=v*G-A*tt+S*W+R*O-E*et+x*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/T;return t[0]=(a*G-c*tt+l*W)*z,t[1]=(s*tt-n*G-r*W)*z,t[2]=(_*x-p*E+d*R)*z,t[3]=(u*E-f*x-m*R)*z,t[4]=(c*O-o*G-l*et)*z,t[5]=(e*G-s*O+r*et)*z,t[6]=(p*S-g*x-d*A)*z,t[7]=(h*x-u*S+m*A)*z,t[8]=(o*tt-a*O+l*w)*z,t[9]=(n*O-e*tt-r*w)*z,t[10]=(g*E-_*S+d*v)*z,t[11]=(f*S-h*E-m*v)*z,t[12]=(a*et-o*W-c*w)*z,t[13]=(e*W-n*et+s*w)*z,t[14]=(_*A-g*R-p*v)*z,t[15]=(h*R-f*A+u*v)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,m=r*h,g=r*f,_=o*h,p=o*f,d=a*f,v=c*l,A=c*h,S=c*f,R=n.x,E=n.y,x=n.z;return s[0]=(1-(_+d))*R,s[1]=(m+S)*R,s[2]=(g-A)*R,s[3]=0,s[4]=(m-S)*E,s[5]=(1-(u+d))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(g+A)*x,s[9]=(p-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),c=Mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Oi.copy(this);let l=1/o,h=1/a,f=1/c;return Oi.elements[0]*=l,Oi.elements[1]*=l,Oi.elements[2]*=l,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=f,Oi.elements[9]*=f,Oi.elements[10]*=f,e.setFromRotationMatrix(Oi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Ri,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Ri)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Or)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ri,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Ri)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Or)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};bl.prototype.isMatrix4=!0;var sn=bl,Mr=new gt,Oi=new sn,Od=new gt(0,0,0),Bd=new gt(1,1,1),Ps=new gt,va=new gt,_i=new gt,vu=new sn,yu=new ts,es=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-en(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(en(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yu.setFromEuler(this),this.setFromQuaternion(yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zd=0,Mu=new gt,br=new ts,ds=new sn,ya=new gt,go=new gt,kd=new gt,Gd=new ts,bu=new gt(1,0,0),Su=new gt(0,1,0),wu=new gt(0,0,1),Au={type:"added"},Vd={type:"removed"},Sr={type:"childadded",child:null},Lc={type:"childremoved",child:null},Dn=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new gt,e=new es,n=new ts,s=new gt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new sn},normalMatrix:{value:new Ve}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(bu,t)}rotateY(t){return this.rotateOnAxis(Su,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return Mu.copy(t).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bu,t)}translateY(t){return this.translateOnAxis(Su,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ya.copy(t):ya.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(go,ya,this.up):ds.lookAt(ya,go,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),br.setFromRotationMatrix(ds),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ze("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Au),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vd),Lc.child=t,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Au),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,t,kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,Gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Dn.DEFAULT_UP=new gt(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hd={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new gt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new gt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new gt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new gt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),d=this._getHandJoint(l,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&u>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function Dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qe.workingColorSpace){if(t=Pd(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Dc(o,r,t+1/3),this.g=Dc(o,r,t),this.b=Dc(o,r,t-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(t,e=Xn){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xn){let n=Pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xn){return Qe.workingToColorSpace($n.copy(this),t),Math.round(en($n.r*255,0,255))*65536+Math.round(en($n.g*255,0,255))*256+Math.round(en($n.b*255,0,255))}getHexString(t=Xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qe.workingColorSpace){Qe.workingToColorSpace($n.copy(this),e);let n=$n.r,s=$n.g,r=$n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Qe.workingColorSpace){return Qe.workingToColorSpace($n.copy(this),e),t.r=$n.r,t.g=$n.g,t.b=$n.b,t}getStyle(t=Xn){Qe.workingToColorSpace($n.copy(this),t);let e=$n.r,n=$n.g,s=$n.b;return t!==Xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ls),this.setHSL(Ls.h+t,Ls.s+e,Ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ls),t.getHSL(Ma);let n=Ec(Ls.h,Ma.h,e),s=Ec(Ls.s,Ma.s,e),r=Ec(Ls.l,Ma.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new Fe;Fe.NAMES=Pf;var Po=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Lo=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bi=new gt,ps=new gt,Nc=new gt,ms=new gt,wr=new gt,Ar=new gt,Tu=new gt,Uc=new gt,Fc=new gt,Oc=new gt,Bc=new bn,zc=new bn,kc=new bn,Fs=class i{constructor(t=new gt,e=new gt,n=new gt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bi.subVectors(t,e),s.cross(Bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bi.subVectors(s,e),ps.subVectors(n,e),Nc.subVectors(t,e);let o=Bi.dot(Bi),a=Bi.dot(ps),c=Bi.dot(Nc),l=ps.dot(ps),h=ps.dot(Nc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ms)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ms.x),c.addScaledVector(o,ms.y),c.addScaledVector(a,ms.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Bc.setScalar(0),zc.setScalar(0),kc.setScalar(0),Bc.fromBufferAttribute(t,e),zc.fromBufferAttribute(t,n),kc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bc,r.x),o.addScaledVector(zc,r.y),o.addScaledVector(kc,r.z),o}static isFrontFacing(t,e,n,s){return Bi.subVectors(n,e),ps.subVectors(t,e),Bi.cross(ps).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Bi.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,n),Ar.subVectors(r,n),Uc.subVectors(t,n);let c=wr.dot(Uc),l=Ar.dot(Uc);if(c<=0&&l<=0)return e.copy(n);Fc.subVectors(t,s);let h=wr.dot(Fc),f=Ar.dot(Fc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(wr,o);Oc.subVectors(t,r);let m=wr.dot(Oc),g=Ar.dot(Oc);if(g>=0&&m<=g)return e.copy(r);let _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ar,a);let p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return Tu.subVectors(r,s),a=(f-h)/(f-h+(m-g)),e.copy(s).addScaledVector(Tu,a);let d=1/(p+_+u);return o=_*d,a=u*d,e.copy(n).addScaledVector(wr,o).addScaledVector(Ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ns=class{constructor(t=new gt(1/0,1/0,1/0),e=new gt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xo),Sa.subVectors(this.max,xo),Tr.subVectors(t.a,xo),Er.subVectors(t.b,xo),Cr.subVectors(t.c,xo),Ds.subVectors(Er,Tr),Ns.subVectors(Cr,Er),ir.subVectors(Tr,Cr);let e=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-ir.z,ir.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,ir.z,0,-ir.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-ir.y,ir.x,0];return!Gc(e,Tr,Er,Cr,Sa)||(e=[1,0,0,0,1,0,0,0,1],!Gc(e,Tr,Er,Cr,Sa))?!1:(wa.crossVectors(Ds,Ns),e=[wa.x,wa.y,wa.z],Gc(e,Tr,Er,Cr,Sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new gt,new gt,new gt,new gt,new gt,new gt,new gt,new gt],zi=new gt,ba=new ns,Tr=new gt,Er=new gt,Cr=new gt,Ds=new gt,Ns=new gt,ir=new gt,xo=new gt,Sa=new gt,wa=new gt,sr=new gt;function Gc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){sr.fromArray(i,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),c=t.dot(sr),l=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ln=new gt,Aa=new tn,Wd=0,Gi=class extends Qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Af,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=t!==void 0?Ch(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix3(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ld(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dd(t,this.array)}};var Do=class extends Gi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var No=class extends Gi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var on=class extends Gi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xd=new ns,_o=new gt,Vc=new gt,is=class{constructor(t=new gt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_o.subVectors(t,this.center);let e=_o.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_o,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_o.copy(t.center).add(Vc)),this.expandByPoint(_o.copy(t.center).sub(Vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qd=0,Ci=new sn,Hc=new Dn,Rr=new gt,vi=new ns,vo=new ns,Vn=new gt,Nn=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rd(t)?No:Do)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,n){return Ci.makeTranslation(t,e,n),this.applyMatrix4(Ci),this}scale(t,e,n){return Ci.makeScale(t,e,n),this.applyMatrix4(Ci),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new on(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new gt(-1/0,-1/0,-1/0),new gt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new gt,1/0);return}if(t){let n=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(Vn.addVectors(vi.min,vo.min),vi.expandByPoint(Vn),Vn.addVectors(vi.max,vo.max),vi.expandByPoint(Vn)):(vi.expandByPoint(vo.min),vi.expandByPoint(vo.max))}vi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Vn.fromBufferAttribute(a,l),c&&(Rr.fromBufferAttribute(t,l),Vn.add(Rr)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Gi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let et=0;et<n.count;et++)a[et]=new gt,c[et]=new gt;let h=new gt,f=new gt,u=new gt,m=new tn,g=new tn,_=new tn,p=new gt,d=new gt;function v(et,O,W){l[et]=l[O]=l[W]=1,h.fromBufferAttribute(n,et),f.fromBufferAttribute(n,O),u.fromBufferAttribute(n,W),m.fromBufferAttribute(r,et),g.fromBufferAttribute(r,O),_.fromBufferAttribute(r,W),f.sub(h),u.sub(h),g.sub(m),_.sub(m);let tt=1/(g.x*_.y-_.x*g.y);isFinite(tt)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(tt),d.copy(u).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(tt),a[et].add(p),a[O].add(p),a[W].add(p),c[et].add(d),c[O].add(d),c[W].add(d))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let et=0,O=A.length;et<O;++et){let W=A[et],tt=W.start,G=W.count;for(let T=tt,z=tt+G;T<z;T+=3)v(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let S=new gt,R=new gt,E=new gt,x=new gt;function w(et){E.fromBufferAttribute(s,et),x.copy(E);let O=a[et];S.copy(O),S.sub(E.multiplyScalar(E.dot(O))).normalize(),R.crossVectors(x,O);let tt=R.dot(c[et])<0?-1:1;o.setXYZW(et,S.x,S.y,S.z,tt)}for(let et=0,O=n.count;et<O;++et)l[et]&&w(et);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Gi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new gt,r=new gt,o=new gt,a=new gt,c=new gt,l=new gt,h=new gt,f=new gt;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vn.fromBufferAttribute(t,e),Vn.normalize(),t.setXYZ(e,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),m=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*h;for(let d=0;d<h;d++)u[g++]=l[m++]}return new Gi(u,h,f)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wc=new gt,Yd=new gt,Zd=new Ve,ki=class{constructor(t=new gt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wc.subVectors(n,e).cross(Yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zd.getNormalMatrix(t),s=this.coplanarPoint(Wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jd=0,Vi=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=Jr,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=lh,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ki().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tn().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tn().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xs=new gt,Xc=new gt,Ta=new gt,Ea=new gt,Gr=class{constructor(t=new gt,e=new gt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xc.copy(t).add(e).multiplyScalar(.5),Ta.copy(e).sub(t).normalize(),Ea.copy(this.origin).sub(Xc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ta),a=Ea.dot(this.direction),c=-Ea.dot(Ta),l=Ea.lengthSq(),h=Math.abs(1-o*o),f,u,m,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,m=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Xc).addScaledVector(Ta,u),m}intersectSphere(t,e){if(t.radius<0)return null;xs.subVectors(t.center,this.origin);let n=xs.dot(this.direction),s=xs.dot(xs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,m=t.z-o.z,g=e.x-o.x,_=e.y-o.y,p=e.z-o.z,d=n.x-o.x,v=n.y-o.y,A=n.z-o.z,S=Math.abs(c),R=Math.abs(l),E=Math.abs(h),x,w,et,O,W,tt,G,T,z,K,V,vt;if(S>=R&&S>=E?(et=c,tt=f,z=g,vt=d,c>=0?(x=l,w=h,O=u,W=m,G=_,T=p,K=v,V=A):(x=h,w=l,O=m,W=u,G=p,T=_,K=A,V=v)):R>=E?(et=l,tt=u,z=_,vt=v,l>=0?(x=h,w=c,O=m,W=f,G=p,T=g,K=A,V=d):(x=c,w=h,O=f,W=m,G=g,T=p,K=d,V=A)):(et=h,tt=m,z=p,vt=A,h>=0?(x=c,w=l,O=f,W=u,G=g,T=_,K=d,V=v):(x=l,w=c,O=u,W=f,G=_,T=g,K=v,V=d)),et===0)return null;let H=x/et,rt=w/et,st=1/et,yt=O-H*tt,zt=W-rt*tt,at=G-H*z,Bt=T-rt*z,Xt=K-H*vt,$t=V-rt*vt,Zt=Xt*Bt-$t*at,dt=yt*$t-zt*Xt,Ut=at*zt-Bt*yt;if(s){if(Zt<0||dt<0||Ut<0)return null}else if((Zt<0||dt<0||Ut<0)&&(Zt>0||dt>0||Ut>0))return null;let F=Zt+dt+Ut;if(F===0)return null;let P=st*(Zt*tt+dt*z+Ut*vt);return(F>0?P<0:P>0)?null:this.at(P/F,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jn=class extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Eu=new sn,rr=new Gr,Ca=new is,Cu=new gt,Ra=new gt,Ia=new gt,Pa=new gt,qc=new gt,La=new gt,Ru=new gt,Da=new gt,pn=class extends Dn{constructor(t=new Nn,e=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){La.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(qc.fromBufferAttribute(f,t),o?La.addScaledVector(qc,h):La.addScaledVector(qc.sub(e),h))}e.add(La)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(Ca.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Ca,Cu)===null||rr.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Eu.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let p=u[g],d=o[p.materialIndex],v=Math.max(p.start,m.start),A=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=v,R=A;S<R;S+=3){let E=a.getX(S),x=a.getX(S+1),w=a.getX(S+2);s=Na(this,d,t,n,l,h,f,E,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){let v=a.getX(p),A=a.getX(p+1),S=a.getX(p+2);s=Na(this,o,t,n,l,h,f,v,A,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let p=u[g],d=o[p.materialIndex],v=Math.max(p.start,m.start),A=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let S=v,R=A;S<R;S+=3){let E=S,x=S+1,w=S+2;s=Na(this,d,t,n,l,h,f,E,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){let v=p,A=p+1,S=p+2;s=Na(this,o,t,n,l,h,f,v,A,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function $d(i,t,e,n,s,r,o,a){let c;if(t.side===qn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Hs,a),c===null)return null;Da.copy(a),Da.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Da);return l<e.near||l>e.far?null:{distance:l,point:Da.clone(),object:i}}function Na(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ra),i.getVertexPosition(c,Ia),i.getVertexPosition(l,Pa);let h=$d(i,t,e,n,Ra,Ia,Pa,Ru);if(h){let f=new gt;Fs.getBarycoord(Ru,Ra,Ia,Pa,f),s&&(h.uv=Fs.getInterpolatedAttribute(s,a,c,l,f,new tn)),r&&(h.uv1=Fs.getInterpolatedAttribute(r,a,c,l,f,new tn)),o&&(h.normal=Fs.getInterpolatedAttribute(o,a,c,l,f,new gt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new gt,materialIndex:0};Fs.getNormal(Ra,Ia,Pa,u.normal),h.face=u,h.barycoord=f}return h}var Uo=class extends ai{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Hn,h=Hn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fo=class extends Gi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ir=new sn,Iu=new sn,Ua=[],Pu=new ns,Kd=new sn,yo=new pn,Mo=new is,Os=class extends pn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ns),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Pu.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Mo.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),t.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),Iu.multiplyMatrices(n,Ir),yo.matrixWorld=Iu,yo.raycast(t,Ua);for(let o=0,a=Ua.length;o<a;o++){let c=Ua[o];c.instanceId=r,c.object=this,e.push(c)}Ua.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Uo(new Float32Array(s*this.count),s,this.count,Rl,Li));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},or=new is,jd=new tn(.5,.5),Fa=new gt,Bs=class{constructor(t=new ki,e=new ki,n=new ki,s=new ki,r=new ki,o=new ki){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ri,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],m=r[7],g=r[8],_=r[9],p=r[10],d=r[11],v=r[12],A=r[13],S=r[14],R=r[15];if(s[0].setComponents(l-o,m-h,d-g,R-v).normalize(),s[1].setComponents(l+o,m+h,d+g,R+v).normalize(),s[2].setComponents(l+a,m+f,d+_,R+A).normalize(),s[3].setComponents(l-a,m-f,d-_,R-A).normalize(),n)s[4].setComponents(c,u,p,S).normalize(),s[5].setComponents(l-c,m-u,d-p,R-S).normalize();else if(s[4].setComponents(l-c,m-u,d-p,R-S).normalize(),e===Ri)s[5].setComponents(l+c,m+u,d+p,R+S).normalize();else if(e===Or)s[5].setComponents(c,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){or.center.set(0,0,0);let e=jd.distanceTo(t.center);return or.radius=.7071067811865476+e,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new sn,sl=class i{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix(Lu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Vr=class extends Vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},rl=new gt,ol=new gt,Du=new sn,bo=new Gr,Oa=new is,Yc=new gt,Nu=new gt,al=class extends Dn{constructor(t=new Nn,e=new Vr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)rl.fromBufferAttribute(e,s-1),ol.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=rl.distanceTo(ol);t.setAttribute("lineDistance",new on(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,t.ray.intersectsSphere(Oa)===!1)return;Du.copy(s).invert(),bo.copy(t.ray).applyMatrix4(Du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=m,p=g-1;_<p;_+=l){let d=h.getX(_),v=h.getX(_+1),A=Ba(this,t,bo,c,d,v,_);A&&e.push(A)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(m),d=Ba(this,t,bo,c,_,p,g-1);d&&e.push(d)}}else{let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=m,p=g-1;_<p;_+=l){let d=Ba(this,t,bo,c,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){let _=Ba(this,t,bo,c,g-1,m,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ba(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(rl.fromBufferAttribute(a,s),ol.fromBufferAttribute(a,r),e.distanceSqToSegment(rl,ol,Yc,Nu)>n)return;Yc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Yc);if(!(l<t.near||l>t.far))return{distance:l,point:Nu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Uu=new gt,Fu=new gt,Oo=class extends al{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Uu.fromBufferAttribute(e,s),Fu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uu.distanceTo(Fu);t.setAttribute("lineDistance",new on(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ar=class extends Vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ou=new sn,Qc=new Gr,za=new is,ka=new gt,Hr=class extends Dn{constructor(t=new Nn,e=new ar){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,t.ray.intersectsSphere(za)===!1)return;Ou.copy(s).invert(),Qc.copy(t.ray).applyMatrix4(Ou);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=u,_=m;g<_;g++){let p=l.getX(g);ka.fromBufferAttribute(f,p),Bu(ka,p,c,s,t,e,this)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=u,_=m;g<_;g++)ka.fromBufferAttribute(f,g),Bu(ka,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bu(i,t,e,n,s,r,o){let a=Qc.distanceSqToPoint(i);if(a<e){let c=new gt;Qc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Bo=class extends ai{constructor(t=[],e=ur,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wr=class extends ai{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class extends ai{constructor(t,e,n=Hi,s,r,o,a=Hn,c=Hn,l,h=vs,f=1){if(h!==vs&&h!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zo=class extends ys{constructor(t,e=Hi,n=ur,s,r,o=Hn,a=Hn,c,l=vs){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ko=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xr=class i extends Nn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new on(l,3)),this.setAttribute("normal",new on(h,3)),this.setAttribute("uv",new on(f,2));function g(_,p,d,v,A,S,R,E,x,w,et){let O=S/x,W=R/w,tt=S/2,G=R/2,T=E/2,z=x+1,K=w+1,V=0,vt=0,H=new gt;for(let rt=0;rt<K;rt++){let st=rt*W-G;for(let yt=0;yt<z;yt++){let zt=yt*O-tt;H[_]=zt*v,H[p]=st*A,H[d]=T,l.push(H.x,H.y,H.z),H[_]=0,H[p]=0,H[d]=E>0?1:-1,h.push(H.x,H.y,H.z),f.push(yt/x),f.push(1-rt/w),V+=1}}for(let rt=0;rt<w;rt++)for(let st=0;st<x;st++){let yt=u+st+z*rt,zt=u+st+z*(rt+1),at=u+(st+1)+z*(rt+1),Bt=u+(st+1)+z*rt;c.push(yt,zt,Bt),c.push(zt,at,Bt),vt+=6}a.addGroup(m,vt,et),m+=vt,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ii=class i extends Nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,m=[],g=[],_=[],p=[];for(let d=0;d<h;d++){let v=d*u-o;for(let A=0;A<l;A++){let S=A*f-r;g.push(S,-v,0),_.push(0,0,1),p.push(A/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<a;v++){let A=v+l*d,S=v+l*(d+1),R=v+1+l*(d+1),E=v+1+l*d;m.push(A,S,E),m.push(S,R,E)}this.setIndex(m),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(_,3)),this.setAttribute("uv",new on(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Go=class i extends Nn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new gt,u=new gt,m=[],g=[],_=[],p=[];for(let d=0;d<=n;d++){let v=[],A=d/n,S=o+A*a,R=t*Math.cos(S),E=Math.sqrt(t*t-R*R),x=0;d===0&&o===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let et=w/e,O=s+et*r;f.x=-E*Math.cos(O),f.y=R,f.z=E*Math.sin(O),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),p.push(et+x,1-A),v.push(l++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let A=h[d][v+1],S=h[d][v],R=h[d+1][v],E=h[d+1][v+1];(d!==0||o>0)&&m.push(A,S,E),(d!==n-1||c<Math.PI)&&m.push(S,R,E)}this.setIndex(m),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(_,3)),this.setAttribute("uv",new on(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zu(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qn(i){let t={};for(let e=0;e<i.length;e++){let n=dr(i[e]);for(let s in n)t[s]=n[s]}return t}function zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qe.workingColorSpace}var Lf={clone:dr,merge:Qn},tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=Qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new tn().fromArray(s.value);break;case"v3":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new sn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ll=class extends Pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zs=class extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new tn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ss=class extends Vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new tn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=Sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cl=class extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hl=class extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ks=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends ks{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kc:r=t,a=2*e-n;break;case jc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kc:o=t,c=2*n-e;break;case jc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,d=-u*p+2*u*_-u*g,v=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,A=(-1-m)*p+(1.5+m)*_+.5*g,S=m*p-m*_;for(let R=0;R!==a;++R)r[R]=d*o[h+R]+v*o[l+R]+A*o[c+R]+S*o[f+R];return r}},fl=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},dl=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pl=class extends ks{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),_=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*_+o[c+p]*g;return r}let u=a*2,m=t-1;for(let g=0;g!==a;++g){let _=o[l+g],p=o[c+g],d=m*u+g*2,v=f[d],A=f[d+1],S=t*u+g*2,R=h[S],E=h[S+1],x=ip(n,e,v,R,s);r[g]=Df(x,_,A,E,p)}return r}};function Df(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function np(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ip(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Df(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=np(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Mi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ga(t.settings)&&(n.settings={inTangents:Pr(t.settings.inTangents,Array),outTangents:Pr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wo:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break;case Jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ga(this.settings)&&(ku(this.settings.inTangents,t),ku(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ga(this.settings)&&(Gu(this.settings.inTangents,t),Gu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ze("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ze("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Id(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,m=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[u+g]||_!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=tl;var Gs=class extends Mi{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=wo;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="color";var gl=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}};gl.prototype.ValueTypeName="number";var xl=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ts.slerpFlat(r,0,o,l-a,o,l,c);return r}},Vo=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends Mi{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=wo;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="vector";var vl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new vl,yl=class{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends Dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ho=class extends qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zc=new sn,Vu=new gt,Hu=new gt,Wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tn(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new tn(1,1),this._viewportCount=1,this._viewports=[new bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vu),Hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Or||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Va=new gt,Ha=new ts,Ki=new gt,Xo=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Va,Ha,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Va,Ha,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Us=new gt,Wu=new tn,Xu=new tn,Kn=class extends Xo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(Tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Us.x,Us.y).multiplyScalar(-t/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-t/Us.z)}getViewSize(t,e){return this.getViewBounds(t,Wu,Xu),e.subVectors(Xu,Wu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},th=class extends Wo{constructor(){super(new Kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Co*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},qo=class extends qr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new th}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Yo=class extends Xo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eh=class extends Wo{constructor(){super(new Yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zo=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Lr=-90,Dr=1,Yr=class extends Dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(Lr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new Kn(Lr,Dr,t,e);r.layers=this.layers,this.add(r);let o=new Kn(Lr,Dr,t,e);o.layers=this.layers,this.add(o);let a=new Kn(Lr,Dr,t,e);a.layers=this.layers,this.add(a);let c=new Kn(Lr,Dr,t,e);c.layers=this.layers,this.add(c);let l=new Kn(Lr,Dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ml=class extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ih="\\[\\]\\.:\\/",sp=new RegExp("["+Ih+"]","g"),Ph="[^"+Ih+"]",rp="[^"+Ih.replace("\\.","")+"]",op=/((?:WC+[\/:])*)/.source.replace("WC",Ph),ap=/(WCOD+)?/.source.replace("WCOD",rp),lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),hp=new RegExp("^"+op+ap+lp+cp+"$"),up=["material","materials","bones","map"],nh=class{constructor(t,e,n){let s=n||yn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},yn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sp,"")}static parseTrackName(t){let e=hp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);up.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yn.Composite=nh;yn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yn.prototype.GetterByBindingType=[yn.prototype._getValue_direct,yn.prototype._getValue_array,yn.prototype._getValue_arrayElement,yn.prototype._getValue_toArray];yn.prototype.SetterByBindingTypeAndVersioning=[[yn.prototype._setValue_direct,yn.prototype._setValue_direct_setNeedsUpdate,yn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_array,yn.prototype._setValue_array_setNeedsUpdate,yn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_arrayElement,yn.prototype._setValue_arrayElement_setNeedsUpdate,yn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_fromArray,yn.prototype._setValue_fromArray_setNeedsUpdate,yn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ix=new Float32Array(1);var Oh=class Oh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Oh.prototype.isMatrix2=!0;var ih=Oh;function Lh(i,t,e,n){let s=fp(n);switch(e){case Mh:return i*t;case Rl:return i*t/s.components*s.byteLength;case Il:return i*t/s.components*s.byteLength;case Xs:return i*t*2/s.components*s.byteLength;case Pl:return i*t*2/s.components*s.byteLength;case bh:return i*t*3/s.components*s.byteLength;case Xi:return i*t*4/s.components*s.byteLength;case Ll:return i*t*4/s.components*s.byteLength;case $o:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Fl:return Math.max(i,16)*Math.max(t,8)/4;case Dl:case Ul:return Math.max(i,8)*Math.max(t,8)/2;case Ol:case Bl:case kl:case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zl:case ta:case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ic:case sc:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ea:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fp(i){switch(i){case di:case xh:return{byteLength:1,components:1};case jr:case _h:case Wi:return{byteLength:2,components:1};case El:case Cl:return{byteLength:2,components:4};case Hi:case Tl:case Li:return{byteLength:4,components:1};case vh:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function nd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pp(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<f.length;m++){let g=f[u],_=f[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let m=0,g=f.length;m<g;m++){let _=f[m];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mp=`#ifdef USE_AOMAP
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
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Rp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,zp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,fm=`uniform sampler2D dfgLUT;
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
}`,dm=`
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform float backgroundBlurriness;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,b0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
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
}`,E0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,R0=`uniform vec3 diffuse;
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
}`,I0=`#define LAMBERT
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
}`,P0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,D0=`#define MATCAP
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
}`,N0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
}`,F0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,z0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,G0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,H0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:xp,alphamap_pars_fragment:_p,alphatest_fragment:vp,alphatest_pars_fragment:yp,aomap_fragment:Mp,aomap_pars_fragment:bp,batching_pars_vertex:Sp,batching_vertex:wp,begin_vertex:Ap,beginnormal_vertex:Tp,bsdfs:Ep,iridescence_fragment:Cp,bumpmap_pars_fragment:Rp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Dp,color_fragment:Np,color_pars_fragment:Up,color_pars_vertex:Fp,color_vertex:Op,common:Bp,defaultnormal_vertex:zp,displacementmap_pars_vertex:kp,displacementmap_vertex:Gp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Hp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:Zp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:om,envmap_vertex:$p,fog_vertex:Kp,fog_pars_vertex:jp,fog_fragment:Qp,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:rm,lights_toon_fragment:am,lights_toon_pars_fragment:lm,lights_phong_fragment:cm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:fm,lights_fragment_begin:dm,lights_fragment_maps:pm,lights_fragment_end:mm,lightprobes_pars_fragment:gm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:ym,map_fragment:Mm,map_pars_fragment:bm,map_particle_fragment:Sm,map_particle_pars_fragment:wm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Tm,morphinstance_vertex:Em,morphcolor_vertex:Cm,morphnormal_vertex:Rm,morphtarget_pars_vertex:Im,morphtarget_vertex:Pm,normal_fragment_begin:Lm,normal_fragment_maps:Dm,normal_pars_fragment:Nm,normal_pars_vertex:Um,normal_vertex:Fm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:zm,clearcoat_pars_fragment:km,iridescence_pars_fragment:Gm,opaque_fragment:Vm,packing:Hm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:Ym,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Km,shadowmap_vertex:jm,shadowmask_pars_fragment:Qm,skinbase_vertex:t0,skinning_pars_vertex:e0,skinning_vertex:n0,skinnormal_vertex:i0,specularmap_fragment:s0,specularmap_pars_fragment:r0,tonemapping_fragment:o0,tonemapping_pars_fragment:a0,transmission_fragment:l0,transmission_pars_fragment:c0,uv_pars_fragment:h0,uv_pars_vertex:u0,uv_vertex:f0,worldpos_vertex:d0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:x0,cube_vert:_0,cube_frag:v0,depth_vert:y0,depth_frag:M0,distance_vert:b0,distance_frag:S0,equirect_vert:w0,equirect_frag:A0,linedashed_vert:T0,linedashed_frag:E0,meshbasic_vert:C0,meshbasic_frag:R0,meshlambert_vert:I0,meshlambert_frag:P0,meshmatcap_vert:L0,meshmatcap_frag:D0,meshnormal_vert:N0,meshnormal_frag:U0,meshphong_vert:F0,meshphong_frag:O0,meshphysical_vert:B0,meshphysical_frag:z0,meshtoon_vert:k0,meshtoon_frag:G0,points_vert:V0,points_frag:H0,shadow_vert:W0,shadow_frag:X0,sprite_vert:q0,sprite_frag:Y0},be={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new tn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new tn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},as={basic:{uniforms:Qn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Qn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Qn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Qn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Qn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Qn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Qn([be.points,be.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Qn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Qn([be.common,be.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Qn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Qn([be.sprite,be.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:Qn([be.common,be.displacementmap,{referencePosition:{value:new gt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:Qn([be.lights,be.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};as.physical={uniforms:Qn([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new tn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new tn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new tn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var cc={r:0,b:0,g:0},Z0=new sn,id=new Ve;id.set(-1,0,0,0,1,0,0,0,1);function J0(i,t,e,n,s,r){let o=new Fe(0),a=s===!0?0:1,c,l,h=null,f=0,u=null;function m(v){let A=v.isScene===!0?v.background:null;if(A&&A.isTexture){let S=v.backgroundBlurriness>0;A=t.get(A,S)}return A}function g(v){let A=!1,S=m(v);S===null?p(o,a):S&&S.isColor&&(p(S,1),A=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,A){let S=m(A);S&&S.isCubeTexture?(l===void 0&&(l=new pn(new Xr(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:dr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(id),l.material.toneMapped=Qe.getTransfer(S.colorSpace)!==hn,(h!==S||f!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new pn(new Ii(2,2),new Pi({name:"BackgroundMaterial",uniforms:dr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(S.colorSpace)!==hn,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,A){v.getRGB(cc,Rh(i)),e.buffers.color.setClear(cc.r,cc.g,cc.b,A,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,A=1){o.set(v),a=A,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:g,addToRenderList:_,dispose:d}}function $0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(W,tt,G,T,z){let K=!1,V=f(W,T,G,tt);r!==V&&(r=V,l(r.object)),K=m(W,T,G,z),K&&g(W,T,G,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,S(W,tt,G,T),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function f(W,tt,G,T){let z=T.wireframe===!0,K=n[tt.id];K===void 0&&(K={},n[tt.id]=K);let V=W.isInstancedMesh===!0?W.id:0,vt=K[V];vt===void 0&&(vt={},K[V]=vt);let H=vt[G.id];H===void 0&&(H={},vt[G.id]=H);let rt=H[z];return rt===void 0&&(rt=u(c()),H[z]=rt),rt}function u(W){let tt=[],G=[],T=[];for(let z=0;z<e;z++)tt[z]=0,G[z]=0,T[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:tt,enabledAttributes:G,attributeDivisors:T,object:W,attributes:{},index:null}}function m(W,tt,G,T){let z=r.attributes,K=tt.attributes,V=0,vt=G.getAttributes();for(let H in vt)if(vt[H].location>=0){let st=z[H],yt=K[H];if(yt===void 0&&(H==="instanceMatrix"&&W.instanceMatrix&&(yt=W.instanceMatrix),H==="instanceColor"&&W.instanceColor&&(yt=W.instanceColor)),st===void 0||st.attribute!==yt||yt&&st.data!==yt.data)return!0;V++}return r.attributesNum!==V||r.index!==T}function g(W,tt,G,T){let z={},K=tt.attributes,V=0,vt=G.getAttributes();for(let H in vt)if(vt[H].location>=0){let st=K[H];st===void 0&&(H==="instanceMatrix"&&W.instanceMatrix&&(st=W.instanceMatrix),H==="instanceColor"&&W.instanceColor&&(st=W.instanceColor));let yt={};yt.attribute=st,st&&st.data&&(yt.data=st.data),z[H]=yt,V++}r.attributes=z,r.attributesNum=V,r.index=T}function _(){let W=r.newAttributes;for(let tt=0,G=W.length;tt<G;tt++)W[tt]=0}function p(W){d(W,0)}function d(W,tt){let G=r.newAttributes,T=r.enabledAttributes,z=r.attributeDivisors;G[W]=1,T[W]===0&&(i.enableVertexAttribArray(W),T[W]=1),z[W]!==tt&&(i.vertexAttribDivisor(W,tt),z[W]=tt)}function v(){let W=r.newAttributes,tt=r.enabledAttributes;for(let G=0,T=tt.length;G<T;G++)tt[G]!==W[G]&&(i.disableVertexAttribArray(G),tt[G]=0)}function A(W,tt,G,T,z,K,V){V===!0?i.vertexAttribIPointer(W,tt,G,z,K):i.vertexAttribPointer(W,tt,G,T,z,K)}function S(W,tt,G,T){_();let z=T.attributes,K=G.getAttributes(),V=tt.defaultAttributeValues;for(let vt in K){let H=K[vt];if(H.location>=0){let rt=z[vt];if(rt===void 0&&(vt==="instanceMatrix"&&W.instanceMatrix&&(rt=W.instanceMatrix),vt==="instanceColor"&&W.instanceColor&&(rt=W.instanceColor)),rt!==void 0){let st=rt.normalized,yt=rt.itemSize,zt=t.get(rt);if(zt===void 0)continue;let at=zt.buffer,Bt=zt.type,Xt=zt.bytesPerElement,$t=Bt===i.INT||Bt===i.UNSIGNED_INT||rt.gpuType===Tl;if(rt.isInterleavedBufferAttribute){let Zt=rt.data,dt=Zt.isInterleavedBuffer===!0?Zt.stride:Zt.itemSize,Ut=rt.offset;if(Zt.isInstancedInterleavedBuffer||Zt.isInstancedBufferAttribute){for(let F=0;F<H.locationSize;F++)d(H.location+F,Zt.meshPerAttribute);W.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Zt.meshPerAttribute*Zt.count)}else for(let F=0;F<H.locationSize;F++)p(H.location+F);i.bindBuffer(i.ARRAY_BUFFER,at);for(let F=0;F<H.locationSize;F++)A(H.location+F,yt/H.locationSize,Bt,st,dt*Xt,(Ut+yt/H.locationSize*F)*Xt,$t)}else{if(rt.isInstancedBufferAttribute){for(let Zt=0;Zt<H.locationSize;Zt++)d(H.location+Zt,rt.meshPerAttribute);W.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Zt=0;Zt<H.locationSize;Zt++)p(H.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Zt=0;Zt<H.locationSize;Zt++)A(H.location+Zt,yt/H.locationSize,Bt,st,yt*Xt,yt/H.locationSize*Zt*Xt,$t)}}else if(V!==void 0){let st=V[vt];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(H.location,st);break;case 3:i.vertexAttrib3fv(H.location,st);break;case 4:i.vertexAttrib4fv(H.location,st);break;default:i.vertexAttrib1fv(H.location,st)}}}}v()}function R(){et();for(let W in n){let tt=n[W];for(let G in tt){let T=tt[G];for(let z in T){let K=T[z];for(let V in K)h(K[V].object),delete K[V];delete T[z]}}delete n[W]}}function E(W){if(n[W.id]===void 0)return;let tt=n[W.id];for(let G in tt){let T=tt[G];for(let z in T){let K=T[z];for(let V in K)h(K[V].object),delete K[V];delete T[z]}}delete n[W.id]}function x(W){for(let tt in n){let G=n[tt];for(let T in G){let z=G[T];if(z[W.id]===void 0)continue;let K=z[W.id];for(let V in K)h(K[V].object),delete K[V];delete z[W.id]}}}function w(W){for(let tt in n){let G=n[tt],T=W.isInstancedMesh===!0?W.id:0,z=G[T];if(z!==void 0){for(let K in z){let V=z[K];for(let vt in V)h(V[vt].object),delete V[vt];delete z[K]}delete G[T],Object.keys(G).length===0&&delete n[tt]}}}function et(){O(),o=!0,r!==s&&(r=s,l(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:et,resetDefaultState:O,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function K0(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function j0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Xi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==di&&x!==Li&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ue("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:S,maxSamples:R,samples:E}}function Q0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ki,a=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,A=v*4,S=d.clippingState||null;c.value=S,S=h(g,u,A,m);for(let R=0;R!==A;++R)S[R]=e[R];d.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,g){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let d=m+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<d)&&(p=new Float32Array(d));for(let A=0,S=m;A!==_;++A,S+=4)o.copy(f[A]).applyMatrix4(v,a),o.normal.toArray(p,S),p[S+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var oa=class extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xr(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:cr});r.uniforms.tEquirect.value=e;let o=new pn(s,r),a=e.minFilter;return e.minFilter===Ms&&(e.minFilter=oi),new Yr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Uf=256,tg=3,eg=20,sd=256,rd=16,ng=3,ig=new gt,sg=new Fe,uc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new pn(new Xr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ig}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(sg));let p=new Yr(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uf,If(t))}_fromTexture(t,e){t.mapping===ur||t.mapping===$r?this._setSize(t.image.length===0?Uf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ff(t,!1,!1),n=Math.log2(t)-tg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ff(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ur||t.mapping===$r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Of()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rg(),this._integrationMaterial=og());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ng)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(sd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ag());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Ff(i,t,e){return new oa(i,{minFilter:Ms,generateMipmaps:t,type:Wi,colorSpace:Ao,depthBuffer:e})}function aa(i,t,e){return new Pi({name:i,uniforms:t,vertexShader:Ze.cube_vert,fragmentShader:e,side:qn,blending:cr,depthTest:!1,depthWrite:!1})}function rg(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sd}u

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
	`)}function og(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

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
	`)}function ag(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eg}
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
	`)}function Of(){return aa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bf(){return aa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?o(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Kr||m===wl)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new oa(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",l),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===Kr||m===wl,_=m===ur||m===$r;if(g||_){let p=e.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new uc(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new uc(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,m){return m===Kr?u.mapping=ur:m===wl&&(u.mapping=$r),u}function c(u){let m=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&m++;return m===g}function l(u){let m=u.target;m.removeEventListener("dispose",l);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function cg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&So("WebGLRenderer: "+n+" extension not supported."),s}}}function hg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function f(g){let _=g.index,p=g.attributes.position,d=0;if(p===void 0)return;let v=_!==null?_.array.length:p.array.length/3-1,A=p.count>=65535?No:Do,S=new A(Math.ceil(v/3)*6,1),R=S.array;if(_!==null){let x=_.array;d=_.version;for(let w=0,et=0;w<v;w+=3){let O=x[w+0],W=x[w+1],tt=x[w+2];R[et++]=O,R[et++]=W,R[et++]=W,R[et++]=tt,R[et++]=tt,R[et++]=O}}else{d=p.version;for(let x=0,w=0;x<v;x+=3){let et=x+0,O=x+1,W=x+2;R[w++]=et,R[w++]=O,R[w++]=O,R[w++]=W,R[w++]=W,R[w++]=et}}S.version=d;let E=r.get(g);E&&t.remove(E),r.set(g,S)}function u(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&f(g)}else f(g);return r.get(g)}function m(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function ug(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*o,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let _=0;for(let p=0;p<m;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function fg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dg(i,t,e){let n=new WeakMap,s=new bn;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let et=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",et)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],A=0;m===!0&&(A=1),g===!0&&(A=2),_===!0&&(A=3);let S=a.attributes.position.count*A,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*R*4*f),x=new Ro(E,S,R,f);x.type=Li,x.needsUpdate=!0;let w=A*4;for(let O=0;O<f;O++){let W=p[O],tt=d[O],G=v[O],T=S*R*4*O;for(let z=0;z<W.count;z++){let K=z*w;m===!0&&(s.fromBufferAttribute(W,z),E[T+K+0]=s.x,E[T+K+1]=s.y,E[T+K+2]=s.z,E[T+K+3]=0),g===!0&&(s.fromBufferAttribute(tt,z),E[T+K+4]=s.x,E[T+K+5]=s.y,E[T+K+6]=s.z,E[T+K+7]=0),_===!0&&(s.fromBufferAttribute(G,z),E[T+K+8]=s.x,E[T+K+9]=s.y,E[T+K+10]=s.z,E[T+K+11]=G.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new tn(S,R)},n.set(a,u),a.addEventListener("dispose",et)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function pg(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var mg={[ch]:"LINEAR_TONE_MAPPING",[hh]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[fh]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[dh]:"CUSTOM_TONE_MAPPING"};function gg(i,t,e,n,s,r){let o=new yi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Nn;h.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new on([0,2,0,0,2,0],2));let f=new ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pn(h,f),m=new Yo(-1,1,1,-1,0,1),g=null,_=null,p=!1,d,v=null,A=[],S=!1;this.setSize=function(R,E){o.setSize(R,E),a!==null&&a.setSize(R,E),c!==null&&c.setSize(R,E);for(let x=0;x<A.length;x++){let w=A[x];w.setSize&&w.setSize(R,E)}},this.setEffects=function(R){A=R,S=A.length>0&&A[0].isRenderPass===!0;let E=o.width,x=o.height;A.length>0&&a===null&&(a=new yi(E,x,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),c=new yi(E,x,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&A.some(et=>et.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new ys(E,x),r===!0&&(l.format=bs,l.type=fr)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let et=0;et<A.length;et++){let O=A[et];O.setSize&&O.setSize(E,x),w&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(R,E){if(p||R.toneMapping===rs&&A.length===0)return!1;if(v=E,E!==null){let x=E.width,w=E.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return S===!1&&R.setRenderTarget(o),d=R.toneMapping,R.toneMapping=rs,!0},this.hasRenderPass=function(){return S},this.end=function(R,E){R.toneMapping=d,p=!0;let x=o,w=a;for(let et=0;et<A.length;et++){let O=A[et];O.enabled!==!1&&(O.render(R,w,x,E),O.needsSwap!==!1&&(x=w,w=w===a?c:a))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,f.defines={},Qe.getTransfer(g)===hn&&(f.defines.SRGB_TRANSFER="");let et=mg[_];et&&(f.defines[et]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(v),R.render(u,m),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var od=new ai,ad=new ys(1,1),ld=new zo(1),cd=new Ro,hd=new il,ud=new Bo,zf=[],kf=[],Gf=new Float32Array(16),Vf=new Float32Array(9),Hf=new Float32Array(4);function to(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function On(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dc(i,t){let e=kf[t];e===void 0&&(e=new Int32Array(t),kf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2fv(this.addr,t),Bn(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(On(e,t))return;i.uniform3fv(this.addr,t),Bn(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4fv(this.addr,t),Bn(e,t)}}function Mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),Bn(e,n)}}function bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),Bn(e,n)}}function Sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),Bn(e,n)}}function wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2iv(this.addr,t),Bn(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;i.uniform3iv(this.addr,t),Bn(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4iv(this.addr,t),Bn(e,t)}}function Cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2uiv(this.addr,t),Bn(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;i.uniform3uiv(this.addr,t),Bn(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4uiv(this.addr,t),Bn(e,t)}}function pc(i){return i.version===0&&(i.compareFunction=Ah,i.needsUpdate=!0),i}function Lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pc(ad):r=od,e.setTexture2D(t||r,s)}function Dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hd,s)}function Ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pc(ld):r=ud,e.setTextureCube(t||r,s)}function Ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cd,s)}function Fg(i){switch(i){case 5126:return xg;case 35664:return _g;case 35665:return vg;case 35666:return yg;case 35674:return Mg;case 35675:return bg;case 35676:return Sg;case 5124:case 35670:return wg;case 35667:case 35671:return Ag;case 35668:case 35672:return Tg;case 35669:case 35673:return Eg;case 5125:return Cg;case 36294:return Rg;case 36295:return Ig;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Ug}}function Og(i,t){i.uniform1fv(this.addr,t)}function Bg(i,t){let e=to(t,this.size,2);i.uniform2fv(this.addr,e)}function zg(i,t){let e=to(t,this.size,3);i.uniform3fv(this.addr,e)}function kg(i,t){let e=to(t,this.size,4);i.uniform4fv(this.addr,e)}function Gg(i,t){let e=to(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vg(i,t){let e=to(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hg(i,t){let e=to(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wg(i,t){i.uniform1iv(this.addr,t)}function Xg(i,t){i.uniform2iv(this.addr,t)}function qg(i,t){i.uniform3iv(this.addr,t)}function Yg(i,t){i.uniform4iv(this.addr,t)}function Zg(i,t){i.uniform1uiv(this.addr,t)}function Jg(i,t){i.uniform2uiv(this.addr,t)}function $g(i,t){i.uniform3uiv(this.addr,t)}function Kg(i,t){i.uniform4uiv(this.addr,t)}function jg(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=pc(ad):o=od;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Qg(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hd,r[o])}function t1(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=pc(ld):o=ud;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function e1(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cd,r[o])}function n1(i){switch(i){case 5126:return Og;case 35664:return Bg;case 35665:return zg;case 35666:return kg;case 35674:return Gg;case 35675:return Vg;case 35676:return Hg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return Jg;case 36295:return $g;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return e1}}var kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fg(e.type)}},Gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=n1(e.type)}},Vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function Wf(i,t){i.seq.push(t),i.map[t.id]=t}function i1(i,t,e){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),o=Bh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Wf(e,l===void 0?new kh(a,i,t):new Gh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Vh(a),Wf(e,f)),e=f}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);i1(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Xf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var s1=37297,r1=0;function o1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var qf=new Ve;function a1(i){Qe._getMatrix(qf,Qe.workingColorSpace,i);let t=`mat3( ${qf.elements.map(e=>e.toFixed(4))} )`;switch(Qe.getTransfer(i)){case To:return[t,"LinearTransferOETF"];case hn:return[t,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+o1(i.getShaderSource(t),a)}else return r}function l1(i,t){let e=a1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var c1={[ch]:"Linear",[hh]:"Reinhard",[uh]:"Cineon",[fh]:"ACESFilmic",[ph]:"AgX",[mh]:"Neutral",[dh]:"Custom"};function h1(i,t){let e=c1[t];return e===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hc=new gt;function u1(){Qe.getLuminanceCoefficients(hc);let i=hc.x.toFixed(4),t=hc.y.toFixed(4),e=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function d1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function p1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ra(i){return i!==""}function Zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(m1,g1)}function g1(i,t){let e=Ze[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(e)}var x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(x1,_1)}function _1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var v1={[lr]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function y1(i){return v1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M1={[$r]:"ENVMAP_MODE_REFRACTION"};function b1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":M1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S1={[Sl]:"ENVMAP_BLENDING_MULTIPLY",[pf]:"ENVMAP_BLENDING_MIX",[mf]:"ENVMAP_BLENDING_ADD"};function w1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":S1[i.combine]||"ENVMAP_BLENDING_NONE"}function A1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=y1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=b1(e),f=w1(e),u=f1(e),m=d1(r),g=s.createProgram(),_,p,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ra).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ra).join(`
`),p.length>0&&(p+=`
`)):(_=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),p=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?Ze.tonemapping_pars_fragment:"",e.toneMapping!==rs?h1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,l1("linearToOutputTexel",e.outputColorSpace),u1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),o=Hh(o),o=Zf(o,e),o=Jf(o,e),a=Hh(a),a=Zf(a,e),a=Jf(a,e),o=$f(o),a=$f(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=d+_+o,A=d+p+a,S=Xf(s,s.VERTEX_SHADER,v),R=Xf(s,s.FRAGMENT_SHADER,A);s.attachShader(g,S),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(O){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(g)||"",tt=s.getShaderInfoLog(S)||"",G=s.getShaderInfoLog(R)||"",T=W.trim(),z=tt.trim(),K=G.trim(),V=!0,vt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,R);else{let H=Yf(s,S,"vertex"),rt=Yf(s,R,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+T+`
`+H+`
`+rt)}else T!==""?Ue("WebGLProgram: Program Info Log:",T):(z===""||K==="")&&(vt=!1);vt&&(O.diagnostics={runnable:V,programLog:T,vertexShader:{log:z,prefix:_},fragmentShader:{log:K,prefix:p}})}s.deleteShader(S),s.deleteShader(R),x=new Qr(s,g),w=p1(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let et=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return et===!1&&(et=s.getProgramParameter(g,s1)),et},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=R,this}var T1=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xh(t),e.set(t,n)),n}},Xh=class{constructor(t){this.id=T1++,this.code=t,this.usedTimes=0}};function E1(i){return i===Xs||i===ta||i===ea}function C1(i,t,e,n,s,r){let o=new Io,a=new Wh,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,w,et,O,W,tt){let G=O.fog,T=W.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?O.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||z,K),vt=u[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&Ue("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let rt=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,st=rt!==void 0?rt.length:0,yt=0;T.morphAttributes.position!==void 0&&(yt=1),T.morphAttributes.normal!==void 0&&(yt=2),T.morphAttributes.color!==void 0&&(yt=3);let zt,at,Bt,Xt;if(vt){let xe=as[vt];zt=xe.vertexShader,at=xe.fragmentShader}else{zt=x.vertexShader,at=x.fragmentShader;let xe=a.getVertexShaderStage(x),nn=a.getFragmentShaderStage(x);a.update(x,xe,nn),Bt=xe.id,Xt=nn.id}let $t=i.getRenderTarget(),Zt=i.state.buffers.depth.getReversed(),dt=W.isInstancedMesh===!0,Ut=W.isBatchedMesh===!0,F=!!x.map,P=!!x.matcap,k=!!V,J=k&&V.isPMREMTexture===!0,xt=!!x.aoMap,Q=!!x.lightMap,ht=!!x.bumpMap&&x.wireframe===!1,ut=!!x.normalMap,$=!!x.displacementMap,lt=!!x.emissiveMap,Mt=!!x.metalnessMap,nt=!!x.roughnessMap,bt=x.anisotropy>0,L=x.clearcoat>0,Dt=x.diffuseRoughness>0,ce=x.dispersion>0,it=x.retroreflectivity>0,pt=x.iridescence>0,Ft=x.sheen>0,re=x.transmission>0,Te=bt&&!!x.anisotropyMap,C=L&&!!x.clearcoatMap,M=L&&!!x.clearcoatNormalMap,Y=L&&!!x.clearcoatRoughnessMap,Nt=Dt&&!!x.diffuseRoughnessMap,At=pt&&!!x.iridescenceMap,Gt=pt&&!!x.iridescenceThicknessMap,de=Ft&&!!x.sheenColorMap,Rt=Ft&&!!x.sheenRoughnessMap,Et=!!x.specularMap,ie=!!x.specularColorMap,B=!!x.specularIntensityMap,Tt=re&&!!x.transmissionMap,wt=re&&!!x.thicknessMap,se=!!x.gradientMap,te=!!x.alphaMap,oe=x.alphaTest>0,Re=!!x.alphaHash,We=!!x.extensions,Kt=rs;x.toneMapped&&($t===null||$t.isXRRenderTarget===!0)&&(Kt=i.toneMapping);let Pe=J?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Xe={shaderID:vt,shaderType:x.type,shaderName:x.name,vertexShader:zt,fragmentShader:at,defines:x.defines,customVertexShaderID:Bt,customFragmentShaderID:Xt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:Ut,batchingColor:Ut&&W._colorsTexture!==null,instancing:dt,instancingColor:dt&&W.instanceColor!==null,instancingMorph:dt&&W.morphTexture!==null,outputColorSpace:$t===null?i.outputColorSpace:$t.isXRRenderTarget===!0?$t.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:F,matcap:P,envMap:k,envMapMode:k&&V.mapping,envMapPMREM:J,envMapMaxLod:J?Pe.length-1:null,envMapSize:J?Pe[0].width:null,aoMap:xt,lightMap:Q,bumpMap:ht,normalMap:ut,displacementMap:$,emissiveMap:lt,normalMapObjectSpace:ut&&x.normalMapType===_f,normalMapTangentSpace:ut&&x.normalMapType===na,packedNormalMap:ut&&x.normalMapType===na&&E1(x.normalMap.format),metalnessMap:Mt,roughnessMap:nt,anisotropy:bt,anisotropyMap:Te,clearcoat:L,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:Y,diffuseRoughness:Dt,diffuseRoughnessMap:Nt,dispersion:ce,retroreflection:it,iridescence:pt,iridescenceMap:At,iridescenceThicknessMap:Gt,sheen:Ft,sheenColorMap:de,sheenRoughnessMap:Rt,specularMap:Et,specularColorMap:ie,specularIntensityMap:B,transmission:re,transmissionMap:Tt,thicknessMap:wt,gradientMap:se,opaque:x.transparent===!1&&x.blending===Jr&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:oe,alphaHash:Re,combine:x.combine,mapUv:F&&m(x.map.channel),aoMapUv:xt&&m(x.aoMap.channel),lightMapUv:Q&&m(x.lightMap.channel),bumpMapUv:ht&&m(x.bumpMap.channel),normalMapUv:ut&&m(x.normalMap.channel),displacementMapUv:$&&m(x.displacementMap.channel),emissiveMapUv:lt&&m(x.emissiveMap.channel),metalnessMapUv:Mt&&m(x.metalnessMap.channel),roughnessMapUv:nt&&m(x.roughnessMap.channel),anisotropyMapUv:Te&&m(x.anisotropyMap.channel),clearcoatMapUv:C&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Nt&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:At&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:de&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&m(x.sheenRoughnessMap.channel),specularMapUv:Et&&m(x.specularMap.channel),specularColorMapUv:ie&&m(x.specularColorMap.channel),specularIntensityMapUv:B&&m(x.specularIntensityMap.channel),transmissionMapUv:Tt&&m(x.transmissionMap.channel),thicknessMapUv:wt&&m(x.thicknessMap.channel),alphaMapUv:te&&m(x.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(ut||bt),vertexNormals:!!T.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!T.attributes.uv&&(F||te),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||T.attributes.normal===void 0&&ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Zt,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:yt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:tt.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&et.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:F&&x.map.isVideoTexture===!0&&Qe.getTransfer(x.map.colorSpace)===hn,decodeVideoTextureEmissive:lt&&x.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(x.emissiveMap.colorSpace)===hn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fi,flipSided:x.side===qn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:We&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&x.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let et in x.defines)w.push(et),w.push(x.defines[et]);return x.isRawShaderMaterial===!1&&(p(w,x),d(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function d(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let w=u[x.type],et;if(w){let O=as[w];et=Lf.clone(O.uniforms)}else et=x.uniforms;return et}function A(x,w){let et=h.get(w);return et!==void 0?++et.usedTimes:(et=new A1(i,w,x,s),l.push(et),h.set(w,et)),et}function S(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){a.remove(x)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:R,programs:l,dispose:E}}function R1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function I1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,g,_,p,d){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:m,material:g,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:d},i[t]=v):(v.id=u.id,v.object=u,v.geometry=m,v.material=g,v.materialVariant=o(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=p,v.group=d),t++,v}function c(u,m,g,_,p,d,v){v.reversedDepth===!0&&(p=-p);let A=a(u,m,g,_,p,d);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):e.push(A)}function l(u,m,g,_,p,d){let v=a(u,m,g,_,p,d);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,m){e.length>1&&e.sort(u||I1),n.length>1&&n.sort(m||jf),s.length>1&&s.sort(m||jf)}function f(){for(let u=t,m=i.length;u<m;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function P1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Qf,i.set(n,[o])):s>=r.length?(o=new Qf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function L1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new gt,color:new Fe};break;case"SpotLight":e={position:new gt,direction:new gt,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new gt,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new gt,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":e={color:new Fe,position:new gt,halfWidth:new gt,halfHeight:new gt};break}return i[t.id]=e,e}}}function D1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tn};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tn};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tn,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var N1=0;function U1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function F1(i){let t=new L1,e=D1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new gt);let s=new gt,r=new sn,o=new sn;function a(l){let h=0,f=0,u=0;for(let tt=0;tt<9;tt++)n.probe[tt].set(0,0,0);let m=0,g=0,_=0,p=0,d=0,v=0,A=0,S=0,R=0,E=0,x=0,w=0,et=0,O=0;l.sort(U1);for(let tt=0,G=l.length;tt<G;tt++){let T=l[tt],z=T.color,K=T.intensity,V=T.distance,vt=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Xs?vt=T.shadow.map.texture:vt=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=z.r*K,f+=z.g*K,u+=z.b*K;else if(T.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(T.sh.coefficients[H],K);O++}else if(T.isSunLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let rt=T.shadow,st=e.get(T);st.shadowIntensity=rt.intensity,st.shadowBias=rt.bias,st.shadowNormalBias=rt.normalBias,st.shadowRadius=rt.radius,st.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),n.sunShadow[g]=st,n.sunShadowMap[g]=vt;let yt=rt.getViewportCount();for(let zt=0;zt<yt;zt++)n.sunShadowMatrix[_+zt]=rt.getMatrix(zt),n.sunShadowCascade[_+zt]=rt._cascadeData[zt];_+=yt,g++}n.sun[m]=H,m++}else if(T.isDirectionalLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let rt=T.shadow,st=e.get(T);st.shadowIntensity=rt.intensity,st.shadowBias=rt.bias,st.shadowNormalBias=rt.normalBias,st.shadowRadius=rt.radius,st.shadowMapSize=rt.mapSize,n.directionalShadow[p]=st,n.directionalShadowMap[p]=vt,n.directionalShadowMatrix[p]=T.shadow.matrix,R++}n.directional[p]=H,p++}else if(T.isSpotLight){let H=t.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(z).multiplyScalar(K),H.distance=V,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,n.spot[v]=H;let rt=T.shadow;if(T.map&&(n.spotLightMap[w]=T.map,w++,rt.updateMatrices(T),T.castShadow&&et++),n.spotLightMatrix[v]=rt.matrix,T.castShadow){let st=e.get(T);st.shadowIntensity=rt.intensity,st.shadowBias=rt.bias,st.shadowNormalBias=rt.normalBias,st.shadowRadius=rt.radius,st.shadowMapSize=rt.mapSize,n.spotShadow[v]=st,n.spotShadowMap[v]=vt,x++}v++}else if(T.isRectAreaLight){let H=t.get(T);H.color.copy(z).multiplyScalar(K),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),n.rectArea[A]=H,A++}else if(T.isPointLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){let rt=T.shadow,st=e.get(T);st.shadowIntensity=rt.intensity,st.shadowBias=rt.bias,st.shadowNormalBias=rt.normalBias,st.shadowRadius=rt.radius,st.shadowMapSize=rt.mapSize,st.shadowCameraNear=rt.camera.near,st.shadowCameraFar=rt.camera.far,n.pointShadow[d]=st,n.pointShadowMap[d]=vt,n.pointShadowMatrix[d]=T.shadow.matrix,E++}n.point[d]=H,d++}else if(T.isHemisphereLight){let H=t.get(T);H.skyColor.copy(T.color).multiplyScalar(K),H.groundColor.copy(T.groundColor).multiplyScalar(K),n.hemi[S]=H,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let W=n.hash;(W.sunLength!==m||W.directionalLength!==p||W.pointLength!==d||W.spotLength!==v||W.rectAreaLength!==A||W.hemiLength!==S||W.numSunShadows!==g||W.numDirectionalShadows!==R||W.numPointShadows!==E||W.numSpotShadows!==x||W.numSpotMaps!==w||W.numLightProbes!==O)&&(n.sun.length=m,n.directional.length=p,n.spot.length=v,n.rectArea.length=A,n.point.length=d,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-et,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=et,n.numLightProbes=O,W.sunLength=m,W.directionalLength=p,W.pointLength=d,W.spotLength=v,W.rectAreaLength=A,W.hemiLength=S,W.numSunShadows=g,W.numDirectionalShadows=R,W.numPointShadows=E,W.numSpotShadows=x,W.numSpotMaps=w,W.numLightProbes=O,n.version=N1++)}function c(l,h){let f=0,u=0,m=0,g=0,_=0,p=0,d=h.matrixWorldInverse;for(let v=0,A=l.length;v<A;v++){let S=l[v];if(S.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(d),f++}else if(S.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),u++}else if(S.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),g++}else if(S.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(d),o.identity(),r.copy(S.matrixWorld),r.premultiply(d),o.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let R=n.point[m];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(d),m++}else if(S.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(d),p++}}}return{setup:a,setupView:c,state:n}}function td(i){let t=new F1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function O1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new td(i),t.set(s,[a])):r>=o.length?(a=new td(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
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
}`,k1=[new gt(1,0,0),new gt(-1,0,0),new gt(0,1,0),new gt(0,-1,0),new gt(0,0,1),new gt(0,0,-1)],G1=[new gt(0,-1,0),new gt(0,-1,0),new gt(0,0,1),new gt(0,0,-1),new gt(0,-1,0),new gt(0,-1,0)],ed=new sn,sa=new gt,zh=new gt;function V1(i,t,e){let n=new Bs,s=new tn,r=new tn,o=new bn,a=new cl,c=new hl,l={},h=e.maxTextureSize,f={[Hs]:qn,[qn]:Hs,[fi]:fi},u=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tn},radius:{value:4}},vertexShader:B1,fragmentShader:z1}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new Nn;g.setAttribute("position",new Gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pn(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let d=this.type;this.render=function(E,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Zu&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let et=i.getRenderTarget(),O=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),tt=i.state;tt.setBlending(cr),tt.buffers.depth.getReversed()===!0?tt.buffers.color.setClear(0,0,0,0):tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let G=d!==this.type;G&&x.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(z=>z.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,z=E.length;T<z;T++){let K=E[T],V=K.shadow;if(V===void 0){Ue("WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let vt=V.getFrameExtents();s.multiply(vt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/vt.x),s.x=r.x*vt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/vt.y),s.y=r.y*vt.y,V.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=H,V.map===null||G===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Zr){if(K.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new yi(s.x,s.y,{format:Xs,type:Wi,minFilter:oi,magFilter:oi,generateMipmaps:!1}),V.map.texture.name=K.name+".shadowMap",V.map.depthTexture=new ys(s.x,s.y,Li),V.map.depthTexture.name=K.name+".shadowMapDepth",V.map.depthTexture.format=vs,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Hn,V.map.depthTexture.magFilter=Hn}else K.isPointLight?(V.map=new oa(s.x),V.map.depthTexture=new zo(s.x,Hi)):(V.map=new yi(s.x,s.y),V.map.depthTexture=new ys(s.x,s.y,Hi)),V.map.depthTexture.name=K.name+".shadowMap",V.map.depthTexture.format=vs,this.type===lr?(V.map.depthTexture.compareFunction=H?wh:Sh,V.map.depthTexture.minFilter=oi,V.map.depthTexture.magFilter=oi):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Hn,V.map.depthTexture.magFilter=Hn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let rt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();K.isPointLight!==!0&&V.updateMatrices(K,w);let st=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let yt=0;yt<rt;yt++){let zt=V.getCamera(yt);if(K.isPointLight){let at=V.camera,Bt=V.matrix,Xt=K.distance||at.far;Xt!==at.far&&(at.far=Xt,at.updateProjectionMatrix()),sa.setFromMatrixPosition(K.matrixWorld),at.position.copy(sa),zh.copy(at.position),zh.add(k1[yt]),at.up.copy(G1[yt]),at.lookAt(zh),at.updateMatrixWorld(),Bt.makeTranslation(-sa.x,-sa.y,-sa.z),ed.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ed,at.coordinateSystem,at.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(V.map),i.clear());let at=V.getViewport(yt);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),tt.viewport(o)}n=V.getFrustum(yt),S(x,w,zt,K,st,this.type)}V.isPointLightShadow!==!0&&this.type===Zr&&v(V,w),V.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(et,O,W)};function v(E,x){let w=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new yi(s.x,s.y,{format:Xs,type:Wi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,_,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,w,m,_,null)}function A(E,x,w,et){let O=null,W=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(W!==void 0)O=W;else if(O=w.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let tt=O.uuid,G=x.uuid,T=l[tt];T===void 0&&(T={},l[tt]=T);let z=T[G];z===void 0&&(z=O.clone(),T[G]=z,x.addEventListener("dispose",R)),O=z}if(O.visible=x.visible,O.wireframe=x.wireframe,et===Zr?O.side=x.shadowSide!==null?x.shadowSide:x.side:O.side=x.shadowSide!==null?x.shadowSide:f[x.side],O.alphaMap=x.alphaMap,O.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,O.map=x.map,O.clipShadows=x.clipShadows,O.clippingPlanes=x.clippingPlanes,O.clipIntersection=x.clipIntersection,O.displacementMap=x.displacementMap,O.displacementScale=x.displacementScale,O.displacementBias=x.displacementBias,O.wireframeLinewidth=x.wireframeLinewidth,O.linewidth=x.linewidth,w.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let tt=i.properties.get(O);tt.light=w}return O}function S(E,x,w,et,O,W){if(E.visible===!1)return;if(E.layers.test(O)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&W===Zr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let T=t.update(E),z=E.material;if(Array.isArray(z)){let K=T.groups;for(let V=0,vt=K.length;V<vt;V++){let H=K[V],rt=z[H.materialIndex];if(rt&&rt.visible){let st=A(E,rt,et,W);E.onBeforeShadow(i,E,x,w,T,st,H),i.renderBufferDirect(w,null,T,st,E,H),E.onAfterShadow(i,E,x,w,T,st,H)}}}else if(z.visible){let K=A(E,z,et,W);E.onBeforeShadow(i,E,x,w,T,K,null),i.renderBufferDirect(w,null,T,K,E,null),E.onAfterShadow(i,E,x,w,T,K,null)}}let G=E.children;for(let T=0,z=G.length;T<z;T++)S(G[T],x,w,et,O,W)}function R(E){E.target.removeEventListener("dispose",R);for(let w in l){let et=l[w],O=E.target.uuid;O in et&&(et[O].dispose(),delete et[O])}}}function H1(i,t){function e(){let B=!1,Tt=new bn,wt=null,se=new bn(0,0,0,0);return{setMask:function(te){wt!==te&&!B&&(i.colorMask(te,te,te,te),wt=te)},setLocked:function(te){B=te},setClear:function(te,oe,Re,We,Kt){Kt===!0&&(te*=We,oe*=We,Re*=We),Tt.set(te,oe,Re,We),se.equals(Tt)===!1&&(i.clearColor(te,oe,Re,We),se.copy(Tt))},reset:function(){B=!1,wt=null,se.set(-1,0,0,0)}}}function n(){let B=!1,Tt=!1,wt=null,se=null,te=null;return{setReversed:function(oe){if(Tt!==oe){let Re=t.get("EXT_clip_control");oe?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),Tt=oe;let We=te;te=null,this.setClear(We)}},getReversed:function(){return Tt},setTest:function(oe){oe?Zt(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(oe){wt!==oe&&!B&&(i.depthMask(oe),wt=oe)},setFunc:function(oe){if(Tt&&(oe=Rf[oe]),se!==oe){switch(oe){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=oe}},setLocked:function(oe){B=oe},setClear:function(oe){te!==oe&&(te=oe,Tt&&(oe=1-oe),i.clearDepth(oe))},reset:function(){B=!1,wt=null,se=null,te=null,Tt=!1}}}function s(){let B=!1,Tt=null,wt=null,se=null,te=null,oe=null,Re=null,We=null,Kt=null;return{setTest:function(Pe){B||(Pe?Zt(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Pe){Tt!==Pe&&!B&&(i.stencilMask(Pe),Tt=Pe)},setFunc:function(Pe,Xe,xe){(wt!==Pe||se!==Xe||te!==xe)&&(i.stencilFunc(Pe,Xe,xe),wt=Pe,se=Xe,te=xe)},setOp:function(Pe,Xe,xe){(oe!==Pe||Re!==Xe||We!==xe)&&(i.stencilOp(Pe,Xe,xe),oe=Pe,Re=Xe,We=xe)},setLocked:function(Pe){B=Pe},setClear:function(Pe){Kt!==Pe&&(i.clearStencil(Pe),Kt=Pe)},reset:function(){B=!1,Tt=null,wt=null,se=null,te=null,oe=null,Re=null,We=null,Kt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},f={},u={},m=new WeakMap,g=[],_=null,p=!1,d=null,v=null,A=null,S=null,R=null,E=null,x=null,w=new Fe(0,0,0),et=0,O=!1,W=null,tt=null,G=null,T=null,z=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,vt=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(vt=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=vt>=1):H.indexOf("OpenGL ES")!==-1&&(vt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=vt>=2);let rt=null,st={},yt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),at=new bn().fromArray(yt),Bt=new bn().fromArray(zt);function Xt(B,Tt,wt,se){let te=new Uint8Array(4),oe=i.createTexture();i.bindTexture(B,oe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<wt;Re++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(Tt+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return oe}let $t={};$t[i.TEXTURE_2D]=Xt(i.TEXTURE_2D,i.TEXTURE_2D,1),$t[i.TEXTURE_CUBE_MAP]=Xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$t[i.TEXTURE_2D_ARRAY]=Xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$t[i.TEXTURE_3D]=Xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Zt(i.DEPTH_TEST),o.setFunc(Ur),ht(!1),ut(sh),Zt(i.CULL_FACE),xt(cr);function Zt(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function dt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ut(B,Tt){return u[B]!==Tt?(i.bindFramebuffer(B,Tt),u[B]=Tt,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Tt),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function F(B,Tt){let wt=g,se=!1;if(B){wt=m.get(Tt),wt===void 0&&(wt=[],m.set(Tt,wt));let te=B.textures;if(wt.length!==te.length||wt[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Re=te.length;oe<Re;oe++)wt[oe]=i.COLOR_ATTACHMENT0+oe;wt.length=te.length,se=!0}}else wt[0]!==i.BACK&&(wt[0]=i.BACK,se=!0);se&&i.drawBuffers(wt)}function P(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let k={[hr]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};k[ju]=i.MIN,k[Qu]=i.MAX;let J={[tf]:i.ZERO,[ef]:i.ONE,[nf]:i.SRC_COLOR,[ah]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[lh]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(B,Tt,wt,se,te,oe,Re,We,Kt,Pe){if(B===cr){p===!0&&(dt(i.BLEND),p=!1);return}if(p===!1&&(Zt(i.BLEND),p=!0),B!==Ju){if(B!==d||Pe!==O){if((v!==hr||R!==hr)&&(i.blendEquation(i.FUNC_ADD),v=hr,R=hr),Pe)switch(B){case Jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",B);break}else switch(B){case Jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",B);break}A=null,S=null,E=null,x=null,w.set(0,0,0),et=0,d=B,O=Pe}return}te=te||Tt,oe=oe||wt,Re=Re||se,(Tt!==v||te!==R)&&(i.blendEquationSeparate(k[Tt],k[te]),v=Tt,R=te),(wt!==A||se!==S||oe!==E||Re!==x)&&(i.blendFuncSeparate(J[wt],J[se],J[oe],J[Re]),A=wt,S=se,E=oe,x=Re),(We.equals(w)===!1||Kt!==et)&&(i.blendColor(We.r,We.g,We.b,Kt),w.copy(We),et=Kt),d=B,O=!1}function Q(B,Tt){B.side===fi?dt(i.CULL_FACE):Zt(i.CULL_FACE);let wt=B.side===qn;Tt&&(wt=!wt),ht(wt),B.blending===Jr&&B.transparent===!1?xt(cr):xt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let se=B.stencilWrite;a.setTest(se),se&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),lt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Zt(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(B){W!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),W=B)}function ut(B){B!==qu?(Zt(i.CULL_FACE),B!==tt&&(B===sh?i.cullFace(i.BACK):B===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),tt=B}function $(B){B!==G&&(V&&i.lineWidth(B),G=B)}function lt(B,Tt,wt){B?(Zt(i.POLYGON_OFFSET_FILL),(T!==Tt||z!==wt)&&(T=Tt,z=wt,o.getReversed()&&(Tt=-Tt,wt=-wt),i.polygonOffset(Tt,wt))):dt(i.POLYGON_OFFSET_FILL)}function Mt(B){B?Zt(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function nt(B){B===void 0&&(B=i.TEXTURE0+K-1),rt!==B&&(i.activeTexture(B),rt=B)}function bt(B,Tt,wt){wt===void 0&&(rt===null?wt=i.TEXTURE0+K-1:wt=rt);let se=st[wt];se===void 0&&(se={type:void 0,texture:void 0},st[wt]=se),(se.type!==B||se.texture!==Tt)&&(rt!==wt&&(i.activeTexture(wt),rt=wt),i.bindTexture(B,Tt||$t[B]),se.type=B,se.texture=Tt)}function L(){let B=st[rt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Dt(){try{i.compressedTexImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function it(){try{i.texSubImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function pt(){try{i.texSubImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function Te(){try{i.texStorage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function C(){try{i.texStorage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function M(){try{i.texImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function Y(){try{i.texImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function Nt(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function At(B,Tt){f[B]!==Tt&&(i.pixelStorei(B,Tt),f[B]=Tt)}function Gt(B){at.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),at.copy(B))}function de(B){Bt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Bt.copy(B))}function Rt(B,Tt){let wt=l.get(Tt);wt===void 0&&(wt=new WeakMap,l.set(Tt,wt));let se=wt.get(B);se===void 0&&(se=i.getUniformBlockIndex(Tt,B.name),i.uniformBlockBinding(Tt,se,se),wt.set(B,se))}function Et(B,Tt,wt){let te=l.get(Tt).get(B);c[te]!==wt&&(i.bindBufferBase(i.UNIFORM_BUFFER,te,wt),c[te]=wt)}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},rt=null,st={},u={},c={},m=new WeakMap,g=[],_=null,p=!1,d=null,v=null,A=null,S=null,R=null,E=null,x=null,w=new Fe(0,0,0),et=0,O=!1,W=null,tt=null,G=null,T=null,z=null,at.set(0,0,i.canvas.width,i.canvas.height),Bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Zt,disable:dt,bindFramebuffer:Ut,drawBuffers:F,useProgram:P,setBlending:xt,setMaterial:Q,setFlipSided:ht,setCullFace:ut,setLineWidth:$,setPolygonOffset:lt,setScissorTest:Mt,activeTexture:nt,bindTexture:bt,unbindTexture:L,compressedTexImage2D:Dt,compressedTexImage3D:ce,texImage2D:M,texImage3D:Y,pixelStorei:At,getParameter:Nt,updateUBOMapping:Rt,uniformBlockBinding:Et,texStorage2D:Te,texStorage3D:C,texSubImage2D:it,texSubImage3D:pt,compressedTexSubImage2D:Ft,compressedTexSubImage3D:re,scissor:Gt,viewport:de,reset:ie}}function W1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tn,h=new WeakMap,f=new Set,u,m=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,M){return p?new OffscreenCanvas(C,M):Eo("canvas")}function v(C,M,Y){let Nt=1,At=Te(C);if((At.width>Y||At.height>Y)&&(Nt=Y/Math.max(At.width,At.height)),Nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Gt=Math.floor(Nt*At.width),de=Math.floor(Nt*At.height);u===void 0&&(u=d(Gt,de));let Rt=M?d(Gt,de):u;return Rt.width=Gt,Rt.height=de,Rt.getContext("2d").drawImage(C,0,0,Gt,de),Ue("WebGLRenderer: Texture has been resized from ("+At.width+"x"+At.height+") to ("+Gt+"x"+de+")."),Rt}else return"data"in C&&Ue("WebGLRenderer: Image in DataTexture is too big ("+At.width+"x"+At.height+")."),C;return C}function A(C){return C.generateMipmaps}function S(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,M,Y,Nt,At,Gt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let de;Nt&&(de=t.get("EXT_texture_norm16"),de||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Rt=M;if(M===i.RED&&(Y===i.FLOAT&&(Rt=i.R32F),Y===i.HALF_FLOAT&&(Rt=i.R16F),Y===i.UNSIGNED_BYTE&&(Rt=i.R8),Y===i.UNSIGNED_SHORT&&de&&(Rt=de.R16_EXT),Y===i.SHORT&&de&&(Rt=de.R16_SNORM_EXT)),M===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Rt=i.R8UI),Y===i.UNSIGNED_SHORT&&(Rt=i.R16UI),Y===i.UNSIGNED_INT&&(Rt=i.R32UI),Y===i.BYTE&&(Rt=i.R8I),Y===i.SHORT&&(Rt=i.R16I),Y===i.INT&&(Rt=i.R32I)),M===i.RG&&(Y===i.FLOAT&&(Rt=i.RG32F),Y===i.HALF_FLOAT&&(Rt=i.RG16F),Y===i.UNSIGNED_BYTE&&(Rt=i.RG8),Y===i.UNSIGNED_SHORT&&de&&(Rt=de.RG16_EXT),Y===i.SHORT&&de&&(Rt=de.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Rt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(Rt=i.RG16UI),Y===i.UNSIGNED_INT&&(Rt=i.RG32UI),Y===i.BYTE&&(Rt=i.RG8I),Y===i.SHORT&&(Rt=i.RG16I),Y===i.INT&&(Rt=i.RG32I)),M===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Rt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(Rt=i.RGB16UI),Y===i.UNSIGNED_INT&&(Rt=i.RGB32UI),Y===i.BYTE&&(Rt=i.RGB8I),Y===i.SHORT&&(Rt=i.RGB16I),Y===i.INT&&(Rt=i.RGB32I)),M===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Rt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(Rt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(Rt=i.RGBA32UI),Y===i.BYTE&&(Rt=i.RGBA8I),Y===i.SHORT&&(Rt=i.RGBA16I),Y===i.INT&&(Rt=i.RGBA32I)),M===i.RGB&&(Y===i.UNSIGNED_SHORT&&de&&(Rt=de.RGB16_EXT),Y===i.SHORT&&de&&(Rt=de.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(Rt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(Rt=i.R11F_G11F_B10F)),M===i.RGBA){let Et=Gt?To:Qe.getTransfer(At);Y===i.FLOAT&&(Rt=i.RGBA32F),Y===i.HALF_FLOAT&&(Rt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(Rt=Et===hn?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&de&&(Rt=de.RGBA16_EXT),Y===i.SHORT&&de&&(Rt=de.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(Rt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(Rt=i.RGB5_A1)}return(Rt===i.R16F||Rt===i.R32F||Rt===i.RG16F||Rt===i.RG32F||Rt===i.RGBA16F||Rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Rt}function x(C,M){let Y;return C?M===null||M===Hi||M===fr?Y=i.DEPTH24_STENCIL8:M===Li?Y=i.DEPTH32F_STENCIL8:M===jr&&(Y=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Hi||M===fr?Y=i.DEPTH_COMPONENT24:M===Li?Y=i.DEPTH_COMPONENT32F:M===jr&&(Y=i.DEPTH_COMPONENT16),Y}function w(C,M){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==Hn&&C.minFilter!==oi?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function et(C){let M=new WeakRef(C);n.get(C).__ref=M,g.add(M),_.register(C,M,M)}function O(C){let M=n.get(C).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function W(C){G(C.target)}function tt(C){T(C.target)}function G(C){C.removeEventListener("dispose",W),O(C),K(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function T(C){C.removeEventListener("dispose",tt),O(C),vt(C)}function z(){for(let C of g){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?T(M):G(M))}g.clear(),f.clear()}function K(C){let M=n.get(C);if(M.__webglInit===void 0)return;let Y=C.source,Nt=m.get(Y);if(Nt){let At=Nt[M.__cacheKey];At.usedTimes--,At.usedTimes===0&&V(C),Object.keys(Nt).length===0&&m.delete(Y)}n.remove(C)}function V(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let Y=C.source,Nt=m.get(Y);delete Nt[M.__cacheKey],o.memory.textures--}function vt(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&G(Y),C.isWebGLCubeRenderTarget)for(let At=0;At<6;At++){if(Array.isArray(M.__webglFramebuffer[At]))for(let Gt=0;Gt<M.__webglFramebuffer[At].length;Gt++)i.deleteFramebuffer(M.__webglFramebuffer[At][Gt]);else i.deleteFramebuffer(M.__webglFramebuffer[At]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[At])}else{if(Array.isArray(M.__webglFramebuffer))for(let At=0;At<M.__webglFramebuffer.length;At++)i.deleteFramebuffer(M.__webglFramebuffer[At]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let At=0;At<M.__webglColorRenderbuffer.length;At++)M.__webglColorRenderbuffer[At]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[At]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Nt=C.textures;for(let At=0,Gt=Nt.length;At<Gt;At++){let de=n.get(Nt[At]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),n.remove(Nt[At])}n.remove(C)}let H=0;function rt(){H=0}function st(){return H}function yt(C){H=C}function zt(){let C=H;return C>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function at(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Bt(C,M){let Y=n.get(C);if(C.isVideoTexture&&Ft(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let Nt=C.image;if(Nt===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(Nt.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Y,C,M);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+M)}function Xt(C,M){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){Q(Y,C,M);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+M)}function $t(C,M){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){Q(Y,C,M);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+M)}function Zt(C,M){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){ht(Y,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+M)}let dt={[Fr]:i.REPEAT,[ji]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},Ut={[Hn]:i.NEAREST,[gf]:i.NEAREST_MIPMAP_NEAREST,[Jo]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[Al]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},F={[yf]:i.NEVER,[Ah]:i.ALWAYS,[Mf]:i.LESS,[Sh]:i.LEQUAL,[bf]:i.EQUAL,[wh]:i.GEQUAL,[Sf]:i.GREATER,[wf]:i.NOTEQUAL};function P(C,M){if(M.type===Li&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===oi||M.magFilter===Al||M.magFilter===Jo||M.magFilter===Ms||M.minFilter===oi||M.minFilter===Al||M.minFilter===Jo||M.minFilter===Ms)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,dt[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,dt[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,dt[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ut[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ut[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,F[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Hn||M.minFilter!==Jo&&M.minFilter!==Ms||M.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function k(C,M){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",W),et(M));let Nt=M.source,At=m.get(Nt);At===void 0&&(At={},m.set(Nt,At));let Gt=at(M);if(Gt!==C.__cacheKey){At[Gt]===void 0&&(At[Gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),At[Gt].usedTimes++;let de=At[C.__cacheKey];de!==void 0&&(At[C.__cacheKey].usedTimes--,de.usedTimes===0&&V(M)),C.__cacheKey=Gt,C.__webglTexture=At[Gt].texture}return Y}function J(C,M,Y){return Math.floor(Math.floor(C/Y)/M)}function xt(C,M,Y,Nt){let Gt=C.updateRanges;if(Gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,Y,Nt,M.data);else{Gt.sort((B,Tt)=>B.start-Tt.start);let de=0;for(let B=1;B<Gt.length;B++){let Tt=Gt[de],wt=Gt[B],se=Tt.start+Tt.count,te=J(wt.start,M.width,4),oe=J(Tt.start,M.width,4);wt.start<=se+1&&te===oe&&J(wt.start+wt.count-1,M.width,4)===te?Tt.count=Math.max(Tt.count,wt.start+wt.count-Tt.start):(++de,Gt[de]=wt)}Gt.length=de+1;let Rt=e.getParameter(i.UNPACK_ROW_LENGTH),Et=e.getParameter(i.UNPACK_SKIP_PIXELS),ie=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let B=0,Tt=Gt.length;B<Tt;B++){let wt=Gt[B],se=Math.floor(wt.start/4),te=Math.ceil(wt.count/4),oe=se%M.width,Re=Math.floor(se/M.width),We=te,Kt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),e.pixelStorei(i.UNPACK_SKIP_ROWS,Re),e.texSubImage2D(i.TEXTURE_2D,0,oe,Re,We,Kt,Y,Nt,M.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,ie)}}function Q(C,M,Y){let Nt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Nt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Nt=i.TEXTURE_3D);let At=k(C,M),Gt=M.source;e.bindTexture(Nt,C.__webglTexture,i.TEXTURE0+Y);let de=n.get(Gt);if(Gt.version!==de.__version||At===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Kt=Qe.getPrimaries(Qe.workingColorSpace),Pe=M.colorSpace===Ss?null:Qe.getPrimaries(M.colorSpace),Xe=M.colorSpace===Ss||Kt===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Et=v(M.image,!1,s.maxTextureSize);Et=re(M,Et);let ie=r.convert(M.format,M.colorSpace),B=r.convert(M.type),Tt=E(M.internalFormat,ie,B,M.normalized,M.colorSpace,M.isVideoTexture);P(Nt,M);let wt,se=M.mipmaps,te=M.isVideoTexture!==!0,oe=de.__version===void 0||At===!0,Re=Gt.dataReady,We=w(M,Et);if(M.isDepthTexture)Tt=x(M.format===bs,M.type),oe&&(te?e.texStorage2D(i.TEXTURE_2D,1,Tt,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,Tt,Et.width,Et.height,0,ie,B,null));else if(M.isDataTexture)if(se.length>0){te&&oe&&e.texStorage2D(i.TEXTURE_2D,We,Tt,se[0].width,se[0].height);for(let Kt=0,Pe=se.length;Kt<Pe;Kt++)wt=se[Kt],te?Re&&e.texSubImage2D(i.TEXTURE_2D,Kt,0,0,wt.width,wt.height,ie,B,wt.data):e.texImage2D(i.TEXTURE_2D,Kt,Tt,wt.width,wt.height,0,ie,B,wt.data);M.generateMipmaps=!1}else te?(oe&&e.texStorage2D(i.TEXTURE_2D,We,Tt,Et.width,Et.height),Re&&xt(M,Et,ie,B)):e.texImage2D(i.TEXTURE_2D,0,Tt,Et.width,Et.height,0,ie,B,Et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){te&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,We,Tt,se[0].width,se[0].height,Et.depth);for(let Kt=0,Pe=se.length;Kt<Pe;Kt++)if(wt=se[Kt],M.format!==Xi)if(ie!==null)if(te){if(Re)if(M.layerUpdates.size>0){let Xe=Lh(wt.width,wt.height,M.format,M.type);for(let xe of M.layerUpdates){let nn=wt.data.subarray(xe*Xe/wt.data.BYTES_PER_ELEMENT,(xe+1)*Xe/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Kt,0,0,xe,wt.width,wt.height,1,ie,nn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Kt,0,0,0,wt.width,wt.height,Et.depth,ie,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Kt,Tt,wt.width,wt.height,Et.depth,0,wt.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?Re&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Kt,0,0,0,wt.width,wt.height,Et.depth,ie,B,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Kt,Tt,wt.width,wt.height,Et.depth,0,ie,B,wt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{te&&oe&&e.texStorage2D(i.TEXTURE_2D,We,Tt,se[0].width,se[0].height);for(let Kt=0,Pe=se.length;Kt<Pe;Kt++)wt=se[Kt],M.format!==Xi?ie!==null?te?Re&&e.compressedTexSubImage2D(i.TEXTURE_2D,Kt,0,0,wt.width,wt.height,ie,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,Kt,Tt,wt.width,wt.height,0,wt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?Re&&e.texSubImage2D(i.TEXTURE_2D,Kt,0,0,wt.width,wt.height,ie,B,wt.data):e.texImage2D(i.TEXTURE_2D,Kt,Tt,wt.width,wt.height,0,ie,B,wt.data)}else if(M.isDataArrayTexture)if(te){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,We,Tt,Et.width,Et.height,Et.depth),Re)if(M.layerUpdates.size>0){let Kt=Lh(Et.width,Et.height,M.format,M.type);for(let Pe of M.layerUpdates){let Xe=Et.data.subarray(Pe*Kt/Et.data.BYTES_PER_ELEMENT,(Pe+1)*Kt/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,Et.width,Et.height,1,ie,B,Xe)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,ie,B,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,Et.width,Et.height,Et.depth,0,ie,B,Et.data);else if(M.isData3DTexture)te?(oe&&e.texStorage3D(i.TEXTURE_3D,We,Tt,Et.width,Et.height,Et.depth),Re&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,ie,B,Et.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,Et.width,Et.height,Et.depth,0,ie,B,Et.data);else if(M.isFramebufferTexture){if(oe)if(te)e.texStorage2D(i.TEXTURE_2D,We,Tt,Et.width,Et.height);else{let Kt=Et.width,Pe=Et.height;for(let Xe=0;Xe<We;Xe++)e.texImage2D(i.TEXTURE_2D,Xe,Tt,Kt,Pe,0,ie,B,null),Kt>>=1,Pe>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let Kt=i.canvas;if(Kt.hasAttribute("layoutsubtree")||Kt.setAttribute("layoutsubtree","true"),Et.parentNode!==Kt){Kt.appendChild(Et),f.add(M),Kt.onpaint=Pe=>{let Xe=Pe.changedElements;for(let xe of f)Xe.includes(xe.image)&&(xe.needsUpdate=!0)},Kt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Et);else{let Xe=i.RGBA,xe=i.RGBA,nn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,xe,nn,Et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(te&&oe){let Kt=Te(se[0]);e.texStorage2D(i.TEXTURE_2D,We,Tt,Kt.width,Kt.height)}for(let Kt=0,Pe=se.length;Kt<Pe;Kt++)wt=se[Kt],te?Re&&e.texSubImage2D(i.TEXTURE_2D,Kt,0,0,ie,B,wt):e.texImage2D(i.TEXTURE_2D,Kt,Tt,ie,B,wt);M.generateMipmaps=!1}else if(te){if(oe){let Kt=Te(Et);e.texStorage2D(i.TEXTURE_2D,We,Tt,Kt.width,Kt.height)}Re&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,B,Et)}else e.texImage2D(i.TEXTURE_2D,0,Tt,ie,B,Et);A(M)&&M.mipmapsAutoUpdate===!0&&S(Nt),de.__version=Gt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ht(C,M,Y){if(M.image.length!==6)return;let Nt=k(C,M),At=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);let Gt=n.get(At);if(At.version!==Gt.__version||Nt===!0){e.activeTexture(i.TEXTURE0+Y);let de=Qe.getPrimaries(Qe.workingColorSpace),Rt=M.colorSpace===Ss?null:Qe.getPrimaries(M.colorSpace),Et=M.colorSpace===Ss||de===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let ie=M.isCompressedTexture||M.image[0].isCompressedTexture,B=M.image[0]&&M.image[0].isDataTexture,Tt=[];for(let xe=0;xe<6;xe++)!ie&&!B?Tt[xe]=v(M.image[xe],!0,s.maxCubemapSize):Tt[xe]=B?M.image[xe].image:M.image[xe],Tt[xe]=re(M,Tt[xe]);let wt=Tt[0],se=r.convert(M.format,M.colorSpace),te=r.convert(M.type),oe=E(M.internalFormat,se,te,M.normalized,M.colorSpace),Re=M.isVideoTexture!==!0,We=Gt.__version===void 0||Nt===!0,Kt=At.dataReady,Pe=w(M,wt);P(i.TEXTURE_CUBE_MAP,M);let Xe;if(M.isDepthTexture){if(oe=x(M.format===bs,M.type),We)if(Re)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,oe,wt.width,wt.height);else for(let xe=0;xe<6;xe++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,oe,wt.width,wt.height,0,se,te,null)}else if(ie){Re&&We&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,oe,wt.width,wt.height);for(let xe=0;xe<6;xe++){Xe=Tt[xe].mipmaps;for(let nn=0;nn<Xe.length;nn++){let wn=Xe[nn];M.format!==Xi?se!==null?Re?Kt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nn,0,0,wn.width,wn.height,se,wn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nn,oe,wn.width,wn.height,0,wn.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?Kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nn,0,0,wn.width,wn.height,se,te,wn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nn,oe,wn.width,wn.height,0,se,te,wn.data)}}}else{if(Xe=M.mipmaps,Re&&We){Xe.length>0&&Pe++;let xe=Te(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,oe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(B){Re?Kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Tt[xe].width,Tt[xe].height,se,te,Tt[xe].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,oe,Tt[xe].width,Tt[xe].height,0,se,te,Tt[xe].data);for(let nn=0;nn<Xe.length;nn++){let In=Xe[nn].image[xe].image;Re?Kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nn+1,0,0,In.width,In.height,se,te,In.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nn+1,oe,In.width,In.height,0,se,te,In.data)}}else{Re?Kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,se,te,Tt[xe]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,oe,se,te,Tt[xe]);for(let nn=0;nn<Xe.length;nn++){let wn=Xe[nn];Re?Kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nn+1,0,0,se,te,wn.image[xe]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nn+1,oe,se,te,wn.image[xe])}}}A(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Gt.__version=At.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ut(C,M,Y,Nt,At,Gt){let de=r.convert(Y.format,Y.colorSpace),Rt=r.convert(Y.type),Et=E(Y.internalFormat,de,Rt,Y.normalized,Y.colorSpace),ie=n.get(M),B=n.get(Y);if(B.__renderTarget=M,!ie.__hasExternalTextures){let Tt=Math.max(1,M.width>>Gt),wt=Math.max(1,M.height>>Gt);At===i.TEXTURE_3D||At===i.TEXTURE_2D_ARRAY?e.texImage3D(At,Gt,Et,Tt,wt,M.depth,0,de,Rt,null):e.texImage2D(At,Gt,Et,Tt,wt,0,de,Rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,At,B.__webglTexture,0,it(M)):(At===i.TEXTURE_2D||At>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&At<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Nt,At,B.__webglTexture,Gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(C,M,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let Nt=M.depthTexture,At=Nt&&Nt.isDepthTexture?Nt.type:null,Gt=x(M.stencilBuffer,At),de=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(M),Gt,M.width,M.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(M),Gt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Gt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,C)}else{let Nt=M.textures;for(let At=0;At<Nt.length;At++){let Gt=Nt[At],de=r.convert(Gt.format,Gt.colorSpace),Rt=r.convert(Gt.type),Et=E(Gt.internalFormat,de,Rt,Gt.normalized,Gt.colorSpace);pt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(M),Et,M.width,M.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(M),Et,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Et,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(C,M,Y){let Nt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let At=n.get(M.depthTexture);At.__renderTarget=M;let Gt=Nt?M.depthTexture.image[0]:M.depthTexture.image;(!At.__webglTexture||Gt.width!==M.width||Gt.height!==M.height)&&(Gt.width=M.width,Gt.height=M.height,M.depthTexture.needsUpdate=!0),Nt?Zt(M.depthTexture,0):Bt(M.depthTexture,0);let de=At.__webglTexture,Rt=it(M),Et=Nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,ie=M.depthTexture.format===bs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===vs)pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,Et,de,0,Rt):i.framebufferTexture2D(i.FRAMEBUFFER,ie,Et,de,0);else if(M.depthTexture.format===bs)pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,Et,de,0,Rt):i.framebufferTexture2D(i.FRAMEBUFFER,ie,Et,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(C){let M=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let Nt=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Nt){let At=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Nt.removeEventListener("dispose",At)};Nt.addEventListener("dispose",At),M.__depthDisposeCallback=At}M.__boundDepthTexture=Nt}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(Y)for(let Nt=0;Nt<6;Nt++)lt(M.__webglFramebuffer[Nt],C,Nt);else C.texture.mipmaps.length>0?lt(M.__webglFramebuffer[0],C,0):lt(M.__webglFramebuffer,C,0);else if(Y){M.__webglDepthbuffer=[];for(let Nt=0;Nt<6;Nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Nt]),M.__webglDepthbuffer[Nt]===void 0)M.__webglDepthbuffer[Nt]=i.createRenderbuffer(),$(M.__webglDepthbuffer[Nt],C,!1);else{let At=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=M.__webglDepthbuffer[Nt];i.bindRenderbuffer(i.RENDERBUFFER,Gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,Gt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),$(M.__webglDepthbuffer,C,!1);else{let At=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,Gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(C,M,Y){let Nt=n.get(C);M!==void 0&&ut(Nt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Mt(C)}function bt(C){let M=C.texture,Y=n.get(C),Nt=n.get(M);C.addEventListener("dispose",tt),et(C);let At=C.textures,Gt=C.isWebGLCubeRenderTarget===!0,de=At.length>1;if(de||(Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture()),Nt.__version=M.version,o.memory.textures++),Gt){Y.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(M.mipmaps.length>0){Y.__webglFramebuffer[Rt]=[];for(let Et=0;Et<M.mipmaps.length;Et++)Y.__webglFramebuffer[Rt][Et]=i.createFramebuffer()}else Y.__webglFramebuffer[Rt]=i.createFramebuffer()}else{if(M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Rt=0;Rt<M.mipmaps.length;Rt++)Y.__webglFramebuffer[Rt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(de)for(let Rt=0,Et=At.length;Rt<Et;Rt++){let ie=n.get(At[Rt]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&pt(C)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Rt=0;Rt<At.length;Rt++){let Et=At[Rt];Y.__webglColorRenderbuffer[Rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Rt]);let ie=r.convert(Et.format,Et.colorSpace),B=r.convert(Et.type),Tt=E(Et.internalFormat,ie,B,Et.normalized,Et.colorSpace,C.isXRRenderTarget===!0),wt=it(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,Tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),$(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Gt){e.bindTexture(i.TEXTURE_CUBE_MAP,Nt.__webglTexture),P(i.TEXTURE_CUBE_MAP,M);for(let Rt=0;Rt<6;Rt++)if(M.mipmaps.length>0)for(let Et=0;Et<M.mipmaps.length;Et++)ut(Y.__webglFramebuffer[Rt][Et],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Et);else ut(Y.__webglFramebuffer[Rt],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);A(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(de){for(let Rt=0,Et=At.length;Rt<Et;Rt++){let ie=At[Rt],B=n.get(ie),Tt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,B.__webglTexture),P(Tt,ie),ut(Y.__webglFramebuffer,C,ie,i.COLOR_ATTACHMENT0+Rt,Tt,0),A(ie)&&S(Tt)}e.unbindTexture()}else{let Rt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Rt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,Nt.__webglTexture),P(Rt,M),M.mipmaps.length>0)for(let Et=0;Et<M.mipmaps.length;Et++)ut(Y.__webglFramebuffer[Et],C,M,i.COLOR_ATTACHMENT0,Rt,Et);else ut(Y.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,Rt,0);A(M)?S(Rt):M.mipmaps.length>0&&i.texParameteri(Rt,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Mt(C)}function L(C){let M=C.textures;for(let Y=0,Nt=M.length;Y<Nt;Y++){let At=M[Y];if(A(At)&&At.mipmapsAutoUpdate===!0){let Gt=R(C),de=n.get(At).__webglTexture;e.bindTexture(Gt,de),S(Gt),e.unbindTexture()}}}let Dt=[];function ce(C){if(C.samples>0){if(pt(C)===!1){let M=C.textures,Y=C.width,Nt=C.height,At=i.COLOR_BUFFER_BIT,Gt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(C),Rt=M.length>1;if(Rt)for(let ie=0;ie<M.length;ie++)e.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ie=0;ie<M.length;ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(At|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(At|=i.STENCIL_BUFFER_BIT)),Rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[ie]);let B=n.get(M[ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,Y,Nt,0,0,Y,Nt,At,i.NEAREST),c===!0&&(Dt.length=0,Dt.push(i.COLOR_ATTACHMENT0+ie),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Dt.push(Gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Rt)for(let ie=0;ie<M.length;ie++){e.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,de.__webglColorRenderbuffer[ie]);let B=n.get(M[ie]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function it(C){return Math.min(s.maxSamples,C.samples)}function pt(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ft(C){let M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function re(C,M){let Y=C.colorSpace,Nt=C.format,At=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==Ao&&Y!==Ss&&(Qe.getTransfer(Y)===hn?(Nt!==Xi||At!==di)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",Y)),M}function Te(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=zt,this.resetTextureUnits=rt,this.getTextureUnits=st,this.setTextureUnits=yt,this.setTexture2D=Bt,this.setTexture2DArray=Xt,this.setTexture3D=$t,this.setTextureCube=Zt,this.rebindTextures=nt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=pt,this.dispose=z}function X1(i,t){function e(n,s=Ss){let r,o=Qe.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===El)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return i.BYTE;if(n===_h)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Tl)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Li)return i.FLOAT;if(n===Wi)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===bh)return i.RGB;if(n===Xi)return i.RGBA;if(n===vs)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Ll)return i.RGBA_INTEGER;if(n===$o||n===Ko||n===jo||n===Qo)if(o===hn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===ta||n===Vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Bl)return o===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kl)return r.COMPRESSED_R11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return o===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===ac||n===ea||n===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y1=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ko(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pi({vertexShader:q1,fragmentShader:Y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pn(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends Qi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,g=null,_=typeof XRWebGLBinding<"u",p=new qh,d={},v=e.getContextAttributes(),A=null,S=null,R=[],E=[],x=new tn,w=null,et=null,O=new Kn;O.viewport=new bn;let W=new Kn;W.viewport=new bn;let tt=[O,W],G=new Ml,T=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let Bt=R[at];return Bt===void 0&&(Bt=new kr,R[at]=Bt),Bt.getTargetRaySpace()},this.getControllerGrip=function(at){let Bt=R[at];return Bt===void 0&&(Bt=new kr,R[at]=Bt),Bt.getGripSpace()},this.getHand=function(at){let Bt=R[at];return Bt===void 0&&(Bt=new kr,R[at]=Bt),Bt.getHandSpace()};function K(at){let Bt=E.indexOf(at.inputSource);if(Bt===-1)return;let Xt=R[Bt];Xt!==void 0&&(Xt.update(at.inputSource,at.frame,l||o),Xt.dispatchEvent({type:at.type,data:at.inputSource}))}function V(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",vt);for(let at=0;at<R.length;at++){let Bt=E[at];Bt!==null&&(E[at]=null,R[at].disconnect(Bt))}T=null,z=null,p.reset();for(let at in d)delete d[at];if(t.setRenderTarget(A),m=null,u=null,f=null,s=null,S=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),et!==null){let at=et.camera;at.fov=et.fov,at.zoom=et.zoom,at.updateProjectionMatrix(),et=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(at){l=at},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",V),s.addEventListener("inputsourceschange",vt),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Xt=null,$t=null,Zt=null;v.depth&&(Zt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Xt=v.stencil?bs:vs,$t=v.stencil?fr:Hi);let dt={colorFormat:e.RGBA8,depthFormat:Zt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new yi(u.textureWidth,u.textureHeight,{format:Xi,type:di,depthTexture:new ys(u.textureWidth,u.textureHeight,$t,void 0,void 0,void 0,void 0,void 0,void 0,Xt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Xt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Xt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new yi(m.framebufferWidth,m.framebufferHeight,{format:Xi,type:di,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function vt(at){for(let Bt=0;Bt<at.removed.length;Bt++){let Xt=at.removed[Bt],$t=E.indexOf(Xt);$t>=0&&(E[$t]=null,R[$t].disconnect(Xt))}for(let Bt=0;Bt<at.added.length;Bt++){let Xt=at.added[Bt],$t=E.indexOf(Xt);if($t===-1){for(let dt=0;dt<R.length;dt++)if(dt>=E.length){E.push(Xt),$t=dt;break}else if(E[dt]===null){E[dt]=Xt,$t=dt;break}if($t===-1)break}let Zt=R[$t];Zt&&Zt.connect(Xt)}}function H(at,Bt){Bt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(Bt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let Bt=at.near,Xt=at.far;p.texture!==null&&(p.depthNear>0&&(Bt=p.depthNear),p.depthFar>0&&(Xt=p.depthFar)),G.near=W.near=O.near=Bt,G.far=W.far=O.far=Xt,(T!==G.near||z!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),T=G.near,z=G.far),G.layers.mask=at.layers.mask|6,O.layers.mask=G.layers.mask&-5,W.layers.mask=G.layers.mask&-3;let $t=at.parent,Zt=G.cameras;H(G,$t);for(let dt=0;dt<Zt.length;dt++)H(Zt[dt],$t);G.projectionMatrix.copy(O.projectionMatrix),G.projectionMatrixInverse.copy(O.projectionMatrixInverse),et===null&&at.isPerspectiveCamera&&(et={camera:at,fov:at.fov,zoom:at.zoom}),rt(at,G,$t)};function rt(at,Bt,Xt){Xt===null?at.matrix.copy(Bt.matrixWorld):(at.matrix.copy(Xt.matrixWorld),at.matrix.invert(),at.matrix.multiply(Bt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(Bt.projectionMatrix),at.projectionMatrixInverse.copy(Bt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=Co*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(at){c=at,u!==null&&(u.fixedFoveation=at),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=at)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(at){return d[at]};let st=null;function yt(at,Bt){if(h=Bt.getViewerPose(l||o),g=Bt,h!==null){let Xt=h.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let $t=!1;Xt.length!==G.cameras.length&&(G.cameras.length=0,$t=!0);for(let F=0;F<Xt.length;F++){let P=Xt[F],k=null;if(m!==null)k=m.getViewport(P);else{let xt=f.getViewSubImage(u,P);k=xt.viewport,F===0&&(t.setRenderTargetTextures(S,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(S))}let J=tt[F];J===void 0&&(J=new Kn,J.layers.enable(F),J.viewport=new bn,tt[F]=J),J.matrix.fromArray(P.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(P.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(k.x,k.y,k.width,k.height),F===0&&(G.matrix.copy(J.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),$t===!0&&G.cameras.push(J)}let Zt=s.enabledFeatures;if(Zt&&Zt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let F=f.getDepthInformation(Xt[0]);F&&F.isValid&&F.texture&&p.init(F,s.renderState)}if(Zt&&Zt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let F=0;F<Xt.length;F++){let P=Xt[F].camera;if(P){let k=d[P];k||(k=new ko,d[P]=k);let J=f.getCameraImage(P);k.sourceTexture=J}}}}for(let Xt=0;Xt<R.length;Xt++){let $t=E[Xt],Zt=R[Xt];$t!==null&&Zt!==void 0&&Zt.update($t,Bt,l||o)}st&&st(at,Bt),Bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Bt}),g=null}let zt=new nd;zt.setAnimationLoop(yt),this.setAnimationLoop=function(at){st=at},this.dispose=function(){}}},Z1=new sn,fd=new Ve;fd.set(-1,0,0,0,1,0,0,0,1);function J1(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Rh(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,v,A,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,S)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,v,A):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===qn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===qn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let v=t.get(d),A=v.envMap,S=v.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(fd),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,v,A){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*v,p.scale.value=A*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,v){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){let v=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $1(i,t,e,n){let s={},r={};function o(v,A){let S=A.program;n.uniformBlockBinding(v,S,s[v.id])}function a(v,A){let S=s[v.id];S===void 0&&(g(v),S=c(v),s[v.id]=S,v.addEventListener("dispose",p));let R=A.program;n.updateUBOMapping(v,R);let E=t.render.frame;r[v.id]!==E&&(l(v),r[v.id]=E)}function c(v){let A=i.createBuffer(),S=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(v){let A=s[v.id],S=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,x=S.length;E<x;E++){let w=S[E];if(Array.isArray(w))for(let et=0,O=w.length;et<O;et++)h(w[et],E,et,R);else h(w,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,A,S,R){if(u(v,A,S,R)===!0){let E=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let et=0;et<x.length;et++){let O=x[et],W=_(O,!0);f(O,v.__data,w),w+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function f(v,A,S){typeof v=="number"||typeof v=="boolean"?A[S]=v:v.isMatrix3?(A[S]=v.elements[0],A[S+1]=v.elements[1],A[S+2]=v.elements[2],A[S+3]=0,A[S+4]=v.elements[3],A[S+5]=v.elements[4],A[S+6]=v.elements[5],A[S+7]=0,A[S+8]=v.elements[6],A[S+9]=v.elements[7],A[S+10]=v.elements[8],A[S+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-S),S):v.toArray(A,S)}function u(v,A,S,R){let E=v.value,x=A+"_"+S;if(Array.isArray(E)){R[x]===void 0&&(R[x]=[]);let w=R[x],et=!1;for(let O=0;O<E.length;O++)m(E[O],w,O)===!0&&(et=!0);return et}return m(E,R,x)}function m(v,A,S){if(A[S]===void 0)return typeof v=="number"||typeof v=="boolean"?A[S]=v:ArrayBuffer.isView(v)?A[S]=v.slice():A[S]=v.clone(),!0;{let R=A[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(v){let A=v.uniforms,S=0,R=16;for(let x=0,w=A.length;x<w;x++){let et=Array.isArray(A[x])?A[x]:[A[x]];for(let O=0,W=et.length;O<W;O++){let tt=et[O],G=Array.isArray(tt.value)?tt.value:[tt.value],T=Array.isArray(A[x])||Array.isArray(tt.value),z=S;for(let V=0,vt=G.length;V<vt;V++){let H=G[V],rt=_(H,T),st=S%R,yt=st%rt.boundary,zt=st+yt;S+=yt,zt!==0&&R-zt<rt.storage&&(S+=R-zt),V===0&&(z=S),S+=rt.storage}let K=tt.type==="int"?Int32Array:tt.type==="uint"?Uint32Array:Float32Array;tt.__data=new K((S-z)/Float32Array.BYTES_PER_ELEMENT),tt.__offset=z}}let E=S%R;return E>0&&(S+=R-E),v.__size=S,v.__cache={},this}function _(v,A){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){let A=v.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:d}}var K1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),os=null;function j1(){return os===null&&(os=new Uo(K1,16,16,Xs,Wi),os.name="DFG_LUT",os.minFilter=oi,os.magFilter=oi,os.wrapS=ji,os.wrapT=ji,os.generateMipmaps=!1,os.needsUpdate=!0),os}var fc=class{constructor(t={}){let{canvas:e=Tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=di}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=m,p=new Set([Ll,Pl,Il]),d=new Set([di,Hi,jr,fr,El,Cl]),v=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},R=null,E=null,x=[],w=[],et=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,W=!1,tt=null,G=null,T=null,z=null;this._outputColorSpace=Xn;let K=0,V=0,vt=null,H=-1,rt=null,st=new bn,yt=new bn,zt=null,at=new Fe(0),Bt=0,Xt=e.width,$t=e.height,Zt=1,dt=null,Ut=null,F=new bn(0,0,Xt,$t),P=new bn(0,0,Xt,$t),k=!1,J=new Bs,xt=new sl,Q=!1,ht=!1,ut=new sn,$=new gt,lt=new bn,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function bt(){return vt===null?Zt:1}let L=n;function Dt(b,X){return e.getContext(b,X)}let ce,it,pt,Ft,re,Te,C,M,Y,Nt,At,Gt,de,Rt,Et,ie,B,Tt,wt,se,te,oe,Re;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Pe,!1),e.addEventListener("webglcontextrestored",Xe,!1),e.addEventListener("webglcontextcreationerror",xe,!1),L===null){let X="webgl2";if(L=Dt(X,b),L===null)throw Dt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(b){throw e.removeEventListener("webglcontextlost",Pe,!1),e.removeEventListener("webglcontextrestored",Xe,!1),e.removeEventListener("webglcontextcreationerror",xe,!1),ze("WebGLRenderer: "+b.message),b}function We(){ce=new cg(L),ce.init(),te=new X1(L,ce),it=new j0(L,ce,t,te),pt=new H1(L,ce),it.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),G=L.createFramebuffer(),T=L.createFramebuffer(),z=L.createFramebuffer(),Ft=new fg(L),re=new R1,Te=new W1(L,ce,pt,re,it,te,Ft),C=new lg(O),M=new pp(L),oe=new $0(L,M),Y=new hg(L,M,Ft,oe),Nt=new pg(L,Y,M,oe,Ft),Tt=new dg(L,it,Te),Et=new Q0(re),At=new C1(O,C,ce,it,oe,Et),Gt=new J1(O,re),de=new P1,Rt=new O1(ce),B=new J0(O,C,pt,Nt,g,c),ie=new V1(O,Nt,it),Re=new $1(L,Ft,it,pt),wt=new K0(L,ce,Ft),se=new ug(L,ce,Ft),Ft.programs=At.programs,O.capabilities=it,O.extensions=ce,O.properties=re,O.renderLists=de,O.shadowMap=ie,O.state=pt,O.info=Ft}_!==di&&(et=new gg(_,e.width,e.height,a,s,r));let Kt=new Yh(O,L);this.xr=Kt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let b=ce.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ce.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Zt},this.setPixelRatio=function(b){b!==void 0&&(Zt=b,this.setSize(Xt,$t,!1))},this.getSize=function(b){return b.set(Xt,$t)},this.setSize=function(b,X,_t=!0){if(Kt.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Xt=b,$t=X,e.width=Math.floor(b*Zt),e.height=Math.floor(X*Zt),_t===!0&&(e.style.width=b+"px",e.style.height=X+"px"),et!==null&&et.setSize(e.width,e.height),this.setViewport(0,0,b,X)},this.getDrawingBufferSize=function(b){return b.set(Xt*Zt,$t*Zt).floor()},this.setDrawingBufferSize=function(b,X,_t){Xt=b,$t=X,Zt=_t,e.width=Math.floor(b*_t),e.height=Math.floor(X*_t),this.setViewport(0,0,b,X)},this.setEffects=function(b){if(_===di){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let X=0;X<b.length;X++)if(b[X].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}et.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(st)},this.getViewport=function(b){return b.copy(F)},this.setViewport=function(b,X,_t,Z){b.isVector4?F.set(b.x,b.y,b.z,b.w):F.set(b,X,_t,Z),pt.viewport(st.copy(F).multiplyScalar(bt()).round())},this.getScissor=function(b){return b.copy(P)},this.setScissor=function(b,X,_t,Z){b.isVector4?P.set(b.x,b.y,b.z,b.w):P.set(b,X,_t,Z),pt.scissor(yt.copy(P).multiplyScalar(bt()).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(b){pt.setScissorTest(k=b)},this.setOpaqueSort=function(b){dt=b},this.setTransparentSort=function(b){Ut=b},this.getClearColor=function(b){return b.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(b=!0,X=!0,_t=!0){let Z=0;if(b){let ft=!1;if(vt!==null){let ae=vt.texture.format;ft=p.has(ae)}if(ft){let ae=vt.texture.type,he=d.has(ae),ee=B.getClearColor(),_e=B.getClearAlpha(),ve=ee.r,we=ee.g,Ge=ee.b;he?(v[0]=ve,v[1]=we,v[2]=Ge,v[3]=_e,L.clearBufferuiv(L.COLOR,0,v)):(A[0]=ve,A[1]=we,A[2]=Ge,A[3]=_e,L.clearBufferiv(L.COLOR,0,A))}else Z|=L.COLOR_BUFFER_BIT}X&&(Z|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(Z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&L.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),tt=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Pe,!1),e.removeEventListener("webglcontextrestored",Xe,!1),e.removeEventListener("webglcontextcreationerror",xe,!1),B.dispose(),de.dispose(),Rt.dispose(),Te.dispose(),re.dispose(),C.dispose(),Nt.dispose(),Y.dispose(),oe.dispose(),Re.dispose(),At.dispose(),Kt.dispose(),Kt.removeEventListener("sessionstart",gr),Kt.removeEventListener("sessionend",Yi),gi.stop()};function Pe(b){b.preventDefault(),Eh("WebGLRenderer: Context Lost."),W=!0}function Xe(){Eh("WebGLRenderer: Context Restored."),W=!1;let b=Ft.autoReset,X=ie.enabled,_t=ie.autoUpdate,Z=ie.needsUpdate,ft=ie.type;We(),Ft.autoReset=b,ie.enabled=X,ie.autoUpdate=_t,ie.needsUpdate=Z,ie.type=ft}function xe(b){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function nn(b){let X=b.target;X.removeEventListener("dispose",nn),wn(X)}function wn(b){In(b),re.remove(b)}function In(b){let X=re.get(b).programs;X!==void 0&&(X.forEach(function(_t){At.releaseProgram(_t)}),b.isShaderMaterial&&At.releaseShaderCache(b))}this.renderBufferDirect=function(b,X,_t,Z,ft,ae){X===null&&(X=Mt);let he=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,ee=Cs(b,X,_t,Z,ft);pt.setMaterial(Z,he);let _e=_t.index,ve=1;if(Z.wireframe===!0){if(_e=Y.getWireframeAttribute(_t),_e===void 0)return;ve=2}let we=_t.drawRange,Ge=_t.attributes.position,Ee=we.start*ve,qe=(we.start+we.count)*ve;ae!==null&&(Ee=Math.max(Ee,ae.start*ve),qe=Math.min(qe,(ae.start+ae.count)*ve)),_e!==null?(Ee=Math.max(Ee,0),qe=Math.min(qe,_e.count)):Ge!=null&&(Ee=Math.max(Ee,0),qe=Math.min(qe,Ge.count));let _n=qe-Ee;if(_n<0||_n===1/0)return;oe.setup(ft,Z,ee,_t,_e);let fn,an=wt;if(_e!==null&&(fn=M.get(_e),an=se,an.setIndex(fn)),ft.isMesh)Z.wireframe===!0?(pt.setLineWidth(Z.wireframeLinewidth*bt()),an.setMode(L.LINES)):an.setMode(L.TRIANGLES);else if(ft.isLine){let Tn=Z.linewidth;Tn===void 0&&(Tn=1),pt.setLineWidth(Tn*bt()),ft.isLineSegments?an.setMode(L.LINES):ft.isLineLoop?an.setMode(L.LINE_LOOP):an.setMode(L.LINE_STRIP)}else ft.isPoints?an.setMode(L.POINTS):ft.isSprite&&an.setMode(L.TRIANGLES);if(ft.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))an.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let Tn=ft._multiDrawStarts,Ae=ft._multiDrawCounts,kn=ft._multiDrawCount,$e=_e?M.get(_e).bytesPerElement:1,Zi=re.get(Z).currentProgram.getUniforms();for(let Fn=0;Fn<kn;Fn++)Zi.setValue(L,"_gl_DrawID",Fn),an.render(Tn[Fn]/$e,Ae[Fn])}else if(ft.isInstancedMesh)an.renderInstances(Ee,_n,ft.count);else if(_t.isInstancedBufferGeometry){let Tn=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,Ae=Math.min(_t.instanceCount,Tn);an.renderInstances(Ee,_n,Ae)}else an.render(Ee,_n)};function Si(b,X,_t,Z){tt!==null&&b.isNodeMaterial&&tt.setObject(Z,b),Q===!0&&Et.setState(b,_t,!1),b.transparent===!0&&b.side===fi&&b.forceSinglePass===!1?(b.side=qn,b.needsUpdate=!0,Ni(b,X,Z),b.side=Hs,b.needsUpdate=!0,Ni(b,X,Z),b.side=fi):Ni(b,X,Z)}this.compile=function(b,X,_t=null){_t===null&&(_t=b),tt!==null&&tt.renderStart(b,X,_t),E=Rt.get(_t),E.init(X),w.push(E),_t.traverseVisible(function(ft){ft.isLight&&ft.layers.test(X.layers)&&(E.pushLight(ft),ft.castShadow&&E.pushShadow(ft))}),b!==_t&&b.traverseVisible(function(ft){ft.isLight&&ft.layers.test(X.layers)&&(E.pushLight(ft),ft.castShadow&&E.pushShadow(ft))}),E.setupLights(),tt!==null&&tt.updateLights(E.state.lightsArray),ht=this.localClippingEnabled,Q=Et.init(this.clippingPlanes,ht),Q===!0&&Et.setGlobalState(this.clippingPlanes,X),tt!==null&&ie.render(E.state.shadowsArray,_t,X);let Z=new Set;return b.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let ae=ft.material;if(ae)if(Array.isArray(ae))for(let he=0;he<ae.length;he++){let ee=ae[he];Si(ee,_t,X,ft),Z.add(ee)}else Si(ae,_t,X,ft),Z.add(ae)}),E=w.pop(),tt!==null&&tt.renderEnd(),Z},this.compileAsync=function(b,X,_t=null){let Z=this.compile(b,X,_t);return new Promise(ft=>{function ae(){if(Z.forEach(function(he){let _e=re.get(he).currentProgram;(_e===void 0||_e.isReady())&&Z.delete(he)}),Z.size===0){ft(b);return}setTimeout(ae,10)}ce.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Qs=null;function bc(b){Qs&&Qs(b)}function gr(){gi.stop()}function Yi(){gi.start()}let gi=new nd;gi.setAnimationLoop(bc),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(b){Qs=b,Kt.setAnimationLoop(b),b===null?gi.stop():gi.start()},Kt.addEventListener("sessionstart",gr),Kt.addEventListener("sessionend",Yi),this.render=function(b,X){if(X!==void 0&&X.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;tt!==null&&tt.renderStart(b,X);let _t=Kt.enabled===!0&&Kt.isPresenting===!0,Z=et!==null&&(vt===null||_t)&&et.begin(O,vt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Kt.enabled===!0&&Kt.isPresenting===!0&&(et===null||et.isCompositing()===!1)&&(Kt.cameraAutoUpdate===!0&&Kt.updateCamera(X),X=Kt.getCamera()),b.isScene===!0&&b.onBeforeRender(O,b,X,vt),E=Rt.get(b,w.length),E.init(X),E.state.textureUnits=Te.getTextureUnits(),w.push(E),ut.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?xt.setFromArrayCamera(X):J.setFromProjectionMatrix(ut,Ri,X.reversedDepth),ht=this.localClippingEnabled,Q=Et.init(this.clippingPlanes,ht),R=de.get(b,x.length),R.init(),x.push(R),this.info.render.frame++,Kt.enabled===!0&&Kt.isPresenting===!0){let he=O.xr.getDepthSensingMesh();he!==null&&hs(he,X,-1/0,O.sortObjects)}hs(b,X,0,O.sortObjects),R.finish(),tt!==null&&tt.updateLights(E.state.lightsArray),O.sortObjects===!0&&R.sort(dt,Ut),nt=Kt.enabled===!1||Kt.isPresenting===!1||Kt.hasDepthSensing()===!1,nt&&B.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),Q===!0&&Et.beginShadows();let ft=E.state.shadowsArray;if(ie.render(ft,b,X),Q===!0&&Et.endShadows(),(Z&&et.hasRenderPass())===!1){let he=R.opaque,ee=R.transmissive;if(E.setupLights(),X.isArrayCamera){let _e=X.cameras;if(ee.length>0)for(let ve=0,we=_e.length;ve<we;ve++){let Ge=_e[ve];Ts(he,ee,b,Ge)}nt&&B.render(b);for(let ve=0,we=_e.length;ve<we;ve++){let Ge=_e[ve];ro(R,b,Ge,Ge.viewport)}}else ee.length>0&&Ts(he,ee,b,X),nt&&B.render(b),ro(R,b,X)}vt!==null&&V===0&&(Te.updateMultisampleRenderTarget(vt),Te.updateRenderTargetMipmap(vt)),Z&&et.end(O),b.isScene===!0&&b.onAfterRender(O,b,X),oe.resetDefaultState(),H=-1,rt=null,w.pop(),w.length>0?(E=w[w.length-1],Te.setTextureUnits(E.state.textureUnits),Q===!0&&Et.setGlobalState(O.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,tt!==null&&tt.renderEnd()};function hs(b,X,_t,Z){if(b.visible===!1)return;if(b.layers.test(X.layers)){if(b.isGroup)_t=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(X);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let he=X.isArrayCamera?xt:J;if(!b.frustumCulled||b.intersectsFrustum(he)){Z&&lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ut);let ee=Nt.update(b),_e=b.material;_e.visible&&R.push(b,ee,_e,_t,lt.z,null,X)}}else if(b.isMesh||b.isLine||b.isPoints){let he=X.isArrayCamera?xt:J;if(!b.frustumCulled||b.intersectsFrustum(he)){let ee=Nt.update(b),_e=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),lt.copy(b.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),lt.copy(ee.boundingSphere.center)),lt.applyMatrix4(b.matrixWorld).applyMatrix4(ut)),Array.isArray(_e)){let ve=ee.groups;for(let we=0,Ge=ve.length;we<Ge;we++){let Ee=ve[we],qe=_e[Ee.materialIndex];qe&&qe.visible&&R.push(b,ee,qe,_t,lt.z,Ee,X)}}else _e.visible&&R.push(b,ee,_e,_t,lt.z,null,X)}}}let ae=b.children;for(let he=0,ee=ae.length;he<ee;he++)hs(ae[he],X,_t,Z)}function ro(b,X,_t,Z){let{opaque:ft,transmissive:ae,transparent:he}=b;E.setupLightsView(_t),Q===!0&&Et.setGlobalState(O.clippingPlanes,_t),Z&&pt.viewport(st.copy(Z)),ft.length>0&&us(ft,X,_t),ae.length>0&&us(ae,X,_t),he.length>0&&us(he,X,_t),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Ts(b,X,_t,Z){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){let Ee=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new yi(1,1,{generateMipmaps:!0,type:Ee?Wi:di,minFilter:Ms,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let ae=E.state.transmissionRenderTarget[Z.id],he=Z.viewport||st;ae.setSize(he.z*O.transmissionResolutionScale,he.w*O.transmissionResolutionScale);let ee=O.getRenderTarget(),_e=O.getActiveCubeFace(),ve=O.getActiveMipmapLevel();O.setRenderTarget(ae),O.getClearColor(at),Bt=O.getClearAlpha(),Bt<1&&O.setClearColor(16777215,.5),O.clear(),nt&&B.render(_t);let we=O.toneMapping;O.toneMapping=rs;let Ge=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),Q===!0&&Et.setGlobalState(O.clippingPlanes,Z),us(b,_t,Z),Te.updateMultisampleRenderTarget(ae),Te.updateRenderTargetMipmap(ae),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let qe=0,_n=X.length;qe<_n;qe++){let fn=X[qe],{object:an,geometry:Tn,material:Ae,group:kn}=fn;if(Ae.side===fi&&an.layers.test(Z.layers)){let $e=Ae.side;Ae.side=qn,Ae.needsUpdate=!0,tr(an,_t,Z,Tn,Ae,kn),Ae.side=$e,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(Te.updateMultisampleRenderTarget(ae),Te.updateRenderTargetMipmap(ae))}O.setRenderTarget(ee,_e,ve),O.setClearColor(at,Bt),Ge!==void 0&&(Z.viewport=Ge),O.toneMapping=we}function us(b,X,_t){let Z=X.isScene===!0?X.overrideMaterial:null;for(let ft=0,ae=b.length;ft<ae;ft++){let he=b[ft],{object:ee,geometry:_e,group:ve}=he,we=he.material;we.allowOverride===!0&&Z!==null&&(we=Z),ee.layers.test(_t.layers)&&tr(ee,X,_t,_e,we,ve)}}function tr(b,X,_t,Z,ft,ae){tt!==null&&ft.isNodeMaterial&&tt.setObject(b,ft),b.onBeforeRender(O,X,_t,Z,ft,ae),b.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ft.onBeforeRender(O,X,_t,Z,b,ae),ft.transparent===!0&&ft.side===fi&&ft.forceSinglePass===!1?(ft.side=qn,ft.needsUpdate=!0,O.renderBufferDirect(_t,X,Z,ft,b,ae),ft.side=Hs,ft.needsUpdate=!0,O.renderBufferDirect(_t,X,Z,ft,b,ae),ft.side=fi):O.renderBufferDirect(_t,X,Z,ft,b,ae),b.onAfterRender(O,X,_t,Z,ft,ae)}function Es(b){let X=0;for(let _t of b)_t.texture!==null&&X++;return X}function Ni(b,X,_t){X.isScene!==!0&&(X=Mt);let Z=re.get(b),ft=E.state.lights,ae=E.state.shadowsArray,he=ft.state.version,ee=At.getParameters(b,ft.state,ae,X,_t,E.state.lightProbeGridArray),_e=At.getProgramCacheKey(ee),ve=Z.programs;Z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?X.environment:null,Z.fog=X.fog;let we=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Z.envMap=C.get(b.envMap||Z.environment,we),Z.envMapRotation=Z.environment!==null&&b.envMap===null?X.environmentRotation:b.envMapRotation,ve===void 0&&(b.addEventListener("dispose",nn),ve=new Map,Z.programs=ve,Z.programVariants=new Map);let Ge=ve.get(_e);if(Ge!==void 0){if(Z.currentProgram===Ge&&Z.lightsStateVersion===he)return An(b,ee),Ge}else ee.uniforms=At.getUniforms(b),tt!==null&&b.isNodeMaterial&&tt.build(b,_t,ee),b.onBeforeCompile(ee,O),Ge=At.acquireProgram(ee,_e),ve.set(_e,Ge),Z.uniforms=ee.uniforms;let Ee=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ee.clippingPlanes=Et.uniform),An(b,ee),Z.needsLights=ao(b),Z.lightsStateVersion=he,Z.needsLights&&(Ee.ambientLightColor.value=ft.state.ambient,Ee.lightProbe.value=ft.state.probe,Ee.sunLights.value=ft.state.sun,Ee.sunLightShadows.value=ft.state.sunShadow,Ee.directionalLights.value=ft.state.directional,Ee.directionalLightShadows.value=ft.state.directionalShadow,Ee.spotLights.value=ft.state.spot,Ee.spotLightShadows.value=ft.state.spotShadow,Ee.rectAreaLights.value=ft.state.rectArea,Ee.ltc_1.value=ft.state.rectAreaLTC1,Ee.ltc_2.value=ft.state.rectAreaLTC2,Ee.pointLights.value=ft.state.point,Ee.pointLightShadows.value=ft.state.pointShadow,Ee.hemisphereLights.value=ft.state.hemi,Ee.sunShadowMatrix.value=ft.state.sunShadowMatrix,Ee.sunShadowCascade.value=ft.state.sunShadowCascade,Ee.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,Ee.spotLightMatrix.value=ft.state.spotLightMatrix,Ee.spotLightMap.value=ft.state.spotLightMap,Ee.pointShadowMatrix.value=ft.state.pointShadowMatrix),Z.numLightProbeGrids=Es(E.state.lightProbeGridArray),Z.currentProgram=Ge,Z.uniformsList=null,Ge}function er(b,X,_t,Z,ft){let ae=re.get(b),he=ae.currentProgram.id+","+Z+","+ft,ee=ae.programVariants.get(he);return ee===void 0?(ee=Ni(b,X,_t),ae.programVariants.set(he,ee)):(ae.currentProgram=ee,ae.uniformsList=null,ae.outputColorSpace=Z,ae.toneMapping=ft),ee}function oo(b){if(b.uniformsList===null){let X=b.currentProgram.getUniforms();b.uniformsList=Qr.seqWithValue(X.seq,b.uniforms)}return b.uniformsList}function An(b,X){let _t=re.get(b);_t.outputColorSpace=X.outputColorSpace,_t.batching=X.batching,_t.batchingColor=X.batchingColor,_t.instancing=X.instancing,_t.instancingColor=X.instancingColor,_t.instancingMorph=X.instancingMorph,_t.skinning=X.skinning,_t.morphTargets=X.morphTargets,_t.morphNormals=X.morphNormals,_t.morphColors=X.morphColors,_t.morphTargetsCount=X.morphTargetsCount,_t.numClippingPlanes=X.numClippingPlanes,_t.numIntersection=X.numClipIntersection,_t.vertexAlphas=X.vertexAlphas,_t.vertexTangents=X.vertexTangents,_t.toneMapping=X.toneMapping}function Cs(b,X,_t,Z,ft){X.isScene!==!0&&(X=Mt),Te.resetTextureUnits();let ae=X.fog,he=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?X.environment:null,ee=vt===null?O.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Qe.workingColorSpace,_e=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,ve=C.get(Z.envMap||he,_e),we=Z.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,Ge=!!_t.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ee=!!_t.morphAttributes.position,qe=!!_t.morphAttributes.normal,_n=!!_t.morphAttributes.color,fn=rs;Z.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(fn=O.toneMapping);let an=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,Tn=an!==void 0?an.length:0,Ae=re.get(Z),kn=E.state.lights;if(Q===!0&&(ht===!0||b!==rt)){let cn=b===rt&&Z.id===H;Et.setState(Z,b,cn)}let $e=!1,Zi=!1;Z.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==kn.state.version||ft.isBatchedMesh&&Ae.batching===!1||!ft.isBatchedMesh&&Ae.batching===!0||ft.isBatchedMesh&&Ae.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&Ae.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&Ae.instancing===!1||!ft.isInstancedMesh&&Ae.instancing===!0||ft.isSkinnedMesh&&Ae.skinning===!1||!ft.isSkinnedMesh&&Ae.skinning===!0||ft.isInstancedMesh&&Ae.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&Ae.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&Ae.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&Ae.instancingMorph===!1&&ft.morphTexture!==null||Ae.envMap!==ve||Z.fog===!0&&Ae.fog!==ae||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Et.numPlanes||Ae.numIntersection!==Et.numIntersection)||Ae.vertexAlphas!==we||Ae.vertexTangents!==Ge||Ae.morphTargets!==Ee||Ae.morphNormals!==qe||Ae.morphColors!==_n||Ae.morphTargetsCount!==Tn||Ae.numLightProbeGrids!==Es(E.state.lightProbeGridArray)?$e=!0:(Ae.outputColorSpace!==ee||Ae.toneMapping!==fn)&&(Zi=!0):($e=!0,Ae.__version=Z.version);let Fn=Ae.currentProgram;($e===!0||Zi===!0)&&(Fn=Zi===!0?er(Z,X,ft,ee,fn):Ni(Z,X,ft),tt&&Z.isNodeMaterial&&tt.onUpdateProgram(Z,Fn,Ae));let Ui=!1,Fi=!1,wi=!1,Ke=Fn.getUniforms(),gn=Ae.uniforms;if(pt.useProgram(Fn.program)&&(Ui=!0,Fi=!0,wi=!0),Z.id!==H&&(H=Z.id,Fi=!0),Ui||rt!==b){pt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ke.setValue(L,"projectionMatrix",b.projectionMatrix),Ke.setValue(L,"viewMatrix",b.matrixWorldInverse);let En=Ke.map.cameraPosition;En!==void 0&&En.setValue(L,$.setFromMatrixPosition(b.matrixWorld)),it.logarithmicDepthBuffer&&Ke.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ke.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),rt!==b&&(rt=b,Fi=!0,wi=!0)}if(Ae.needsLights&&(kn.state.sunShadowMap.length>0&&Ke.setValue(L,"sunShadowMap",kn.state.sunShadowMap,Te),kn.state.directionalShadowMap.length>0&&Ke.setValue(L,"directionalShadowMap",kn.state.directionalShadowMap,Te),kn.state.spotShadowMap.length>0&&Ke.setValue(L,"spotShadowMap",kn.state.spotShadowMap,Te),kn.state.pointShadowMap.length>0&&Ke.setValue(L,"pointShadowMap",kn.state.pointShadowMap,Te)),ft.isSkinnedMesh){Ke.setOptional(L,ft,"bindMatrix"),Ke.setOptional(L,ft,"bindMatrixInverse");let cn=ft.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Ke.setValue(L,"boneTexture",cn.boneTexture,Te))}ft.isBatchedMesh&&(Ke.setOptional(L,ft,"batchingTexture"),Ke.setValue(L,"batchingTexture",ft._matricesTexture,Te),Ke.setOptional(L,ft,"batchingIdTexture"),Ke.setValue(L,"batchingIdTexture",ft._indirectTexture,Te),Ke.setOptional(L,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Ke.setValue(L,"batchingColorTexture",ft._colorsTexture,Te));let ln=_t.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&Tt.update(ft,_t,Fn),(Fi||Ae.receiveShadow!==ft.receiveShadow)&&(Ae.receiveShadow=ft.receiveShadow,Ke.setValue(L,"receiveShadow",ft.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&X.environment!==null&&(gn.envMapIntensity.value=X.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=j1()),Fi){if(Ke.setValue(L,"toneMappingExposure",O.toneMappingExposure),Ae.needsLights&&xr(gn,wi),ae&&Z.fog===!0&&Gt.refreshFogUniforms(gn,ae),Gt.refreshMaterialUniforms(gn,Z,Zt,$t,E.state.transmissionRenderTarget[b.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let cn=S,En=0;for(let xi of E.state.lightProbeGridArray)xi.texture!==null&&(cn.textures[En]=xi.texture,cn.min[En]=xi.boundingBox.min,cn.max[En]=xi.boundingBox.max,cn.resolution[En]=xi.resolution,En++);for(let xi in cn)cn[xi].length=En;gn.probesSH.value=cn.textures,gn.probesMin.value=cn.min,gn.probesMax.value=cn.max,gn.probesResolution.value=cn.resolution}Qr.upload(L,oo(Ae),gn,Te)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Qr.upload(L,oo(Ae),gn,Te),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ke.setValue(L,"center",ft.center),Ke.setValue(L,"modelViewMatrix",ft.modelViewMatrix),Ke.setValue(L,"normalMatrix",ft.normalMatrix),Ke.setValue(L,"modelMatrix",ft.matrixWorld),Z.uniformsGroups!==void 0){let cn=Z.uniformsGroups;for(let En=0,xi=cn.length;En<xi;En++){let ma=cn[En];Re.update(ma,Fn),Re.bind(ma,Fn)}}return Fn}function xr(b,X){b.ambientLightColor.needsUpdate=X,b.lightProbe.needsUpdate=X,b.sunLights.needsUpdate=X,b.sunLightShadows.needsUpdate=X,b.directionalLights.needsUpdate=X,b.directionalLightShadows.needsUpdate=X,b.pointLights.needsUpdate=X,b.pointLightShadows.needsUpdate=X,b.spotLights.needsUpdate=X,b.spotLightShadows.needsUpdate=X,b.rectAreaLights.needsUpdate=X,b.hemisphereLights.needsUpdate=X}function ao(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return vt},this.setRenderTargetTextures=function(b,X,_t){let Z=re.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),re.get(b.texture).__webglTexture=X,re.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:_t,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,X){let _t=re.get(b);_t.__webglFramebuffer=X,_t.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(b,X=0,_t=0){vt=b,K=X,V=_t;let Z=null,ft=!1,ae=!1;if(b){let ee=re.get(b);if(ee.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(L.FRAMEBUFFER,ee.__webglFramebuffer),st.copy(b.viewport),yt.copy(b.scissor),zt=b.scissorTest,pt.viewport(st),pt.scissor(yt),pt.setScissorTest(zt),H=-1;return}else if(ee.__webglFramebuffer===void 0)Te.setupRenderTarget(b);else if(ee.__hasExternalTextures)Te.rebindTextures(b,re.get(b.texture).__webglTexture,re.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let we=b.depthTexture;if(ee.__boundDepthTexture!==we){if(we!==null&&re.has(we)&&(b.width!==we.image.width||b.height!==we.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(b)}}let _e=b.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ae=!0);let ve=re.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ve[X])?Z=ve[X][_t]:Z=ve[X],ft=!0):b.samples>0&&Te.useMultisampledRTT(b)===!1?Z=re.get(b).__webglMultisampledFramebuffer:Array.isArray(ve)?Z=ve[_t]:Z=ve,st.copy(b.viewport),yt.copy(b.scissor),zt=b.scissorTest}else st.copy(F).multiplyScalar(Zt).floor(),yt.copy(P).multiplyScalar(Zt).floor(),zt=k;if(_t!==0&&(Z=G),pt.bindFramebuffer(L.FRAMEBUFFER,Z)&&pt.drawBuffers(b,Z),pt.viewport(st),pt.scissor(yt),pt.setScissorTest(zt),ft){let ee=re.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee.__webglTexture,_t)}else if(ae){let ee=X;for(let _e=0;_e<b.textures.length;_e++){let ve=re.get(b.textures[_e]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+_e,ve.__webglTexture,_t,ee)}}else if(b!==null&&_t!==0){let ee=re.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ee.__webglTexture,_t)}H=-1};function pa(b){let X=re.get(b);return(X.__readFormat!==b.format||X.__readType!==b.type)&&(X.__readFormat=b.format,X.__readType=b.type,X.__formatReadable=it.textureFormatReadable(b.format),X.__typeReadable=it.textureTypeReadable(b.type)),X}this.readRenderTargetPixels=function(b,X,_t,Z,ft,ae,he,ee=0){if(!(b&&b.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&he!==void 0&&(_e=_e[he],Array.isArray(_e)&&(_e=_e[0])),_e){pt.bindFramebuffer(L.FRAMEBUFFER,_e);try{let ve=b.textures[ee],we=ve.format,Ge=ve.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ee);let Ee=pa(ve);if(Ee.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=b.width-Z&&_t>=0&&_t<=b.height-ft&&L.readPixels(X,_t,Z,ft,te.convert(we),te.convert(Ge),ae)}finally{let ve=vt!==null?re.get(vt).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(b,X,_t,Z,ft,ae,he,ee=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&he!==void 0&&(_e=_e[he],Array.isArray(_e)&&(_e=_e[0])),_e)if(X>=0&&X<=b.width-Z&&_t>=0&&_t<=b.height-ft){pt.bindFramebuffer(L.FRAMEBUFFER,_e);let ve=b.textures[ee],we=ve.format,Ge=ve.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ee);let Ee=pa(ve);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,qe),L.bufferData(L.PIXEL_PACK_BUFFER,ae.byteLength,L.STREAM_READ),L.readPixels(X,_t,Z,ft,te.convert(we),te.convert(Ge),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let _n=vt!==null?re.get(vt).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,_n);let fn=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Cf(L,fn,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,qe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ae),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(qe),L.deleteSync(fn),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,X=null,_t=0){let Z=Math.pow(2,-_t),ft=Math.floor(b.image.width*Z),ae=Math.floor(b.image.height*Z),he=X!==null?X.x:0,ee=X!==null?X.y:0;Te.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,_t,0,0,he,ee,ft,ae),pt.unbindTexture()},this.copyTextureToTexture=function(b,X,_t=null,Z=null,ft=0,ae=0){let he,ee,_e,ve,we,Ge,Ee,qe,_n,fn=b.isCompressedTexture?b.mipmaps[ae]:b.image;if(_t!==null)he=_t.max.x-_t.min.x,ee=_t.max.y-_t.min.y,_e=_t.isBox3?_t.max.z-_t.min.z:1,ve=_t.min.x,we=_t.min.y,Ge=_t.isBox3?_t.min.z:0;else{let Ke=Math.pow(2,-ft);he=Math.floor(fn.width*Ke),ee=Math.floor(fn.height*Ke),b.isDataArrayTexture?_e=fn.depth:b.isData3DTexture?_e=Math.floor(fn.depth*Ke):_e=1,ve=0,we=0,Ge=0}Z!==null?(Ee=Z.x,qe=Z.y,_n=Z.z):(Ee=0,qe=0,_n=0);let an=te.convert(X.format),Tn=te.convert(X.type),Ae;X.isData3DTexture?(Te.setTexture3D(X,0),Ae=L.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Te.setTexture2DArray(X,0),Ae=L.TEXTURE_2D_ARRAY):(Te.setTexture2D(X,0),Ae=L.TEXTURE_2D),pt.activeTexture(L.TEXTURE0),pt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,X.flipY),pt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),pt.pixelStorei(L.UNPACK_ALIGNMENT,X.unpackAlignment);let kn=pt.getParameter(L.UNPACK_ROW_LENGTH),$e=pt.getParameter(L.UNPACK_IMAGE_HEIGHT),Zi=pt.getParameter(L.UNPACK_SKIP_PIXELS),Fn=pt.getParameter(L.UNPACK_SKIP_ROWS),Ui=pt.getParameter(L.UNPACK_SKIP_IMAGES);pt.pixelStorei(L.UNPACK_ROW_LENGTH,fn.width),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fn.height),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,ve),pt.pixelStorei(L.UNPACK_SKIP_ROWS,we),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,Ge);let Fi=b.isDataArrayTexture||b.isData3DTexture,wi=X.isDataArrayTexture||X.isData3DTexture;if(b.isDepthTexture){let Ke=re.get(b),gn=re.get(X),ln=re.get(Ke.__renderTarget),cn=re.get(gn.__renderTarget);pt.bindFramebuffer(L.READ_FRAMEBUFFER,ln.__webglFramebuffer),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let En=0;En<_e;En++)Fi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,re.get(b).__webglTexture,ft,Ge+En),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,re.get(X).__webglTexture,ae,_n+En)),L.blitFramebuffer(ve,we,ve+he,we+ee,Ee,qe,Ee+he,qe+ee,L.DEPTH_BUFFER_BIT,L.NEAREST);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ft!==0||b.isRenderTargetTexture||re.has(b)){let Ke=re.get(b),gn=re.get(X);pt.bindFramebuffer(L.READ_FRAMEBUFFER,T),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,z);for(let ln=0;ln<_e;ln++)Fi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ke.__webglTexture,ft,Ge+ln):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ke.__webglTexture,ft),wi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gn.__webglTexture,ae,_n+ln):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gn.__webglTexture,ae),ft!==0?L.blitFramebuffer(ve,we,ve+he,we+ee,Ee,qe,Ee+he,qe+ee,L.COLOR_BUFFER_BIT,L.NEAREST):wi?L.copyTexSubImage3D(Ae,ae,Ee,qe,_n+ln,ve,we,he,ee):L.copyTexSubImage2D(Ae,ae,Ee,qe,ve,we,he,ee);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else wi?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Ae,ae,Ee,qe,_n,he,ee,_e,an,Tn,fn.data):X.isCompressedArrayTexture?L.compressedTexSubImage3D(Ae,ae,Ee,qe,_n,he,ee,_e,an,fn.data):L.texSubImage3D(Ae,ae,Ee,qe,_n,he,ee,_e,an,Tn,fn):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ae,Ee,qe,he,ee,an,Tn,fn.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ae,Ee,qe,fn.width,fn.height,an,fn.data):L.texSubImage2D(L.TEXTURE_2D,ae,Ee,qe,he,ee,an,Tn,fn);pt.pixelStorei(L.UNPACK_ROW_LENGTH,kn),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$e),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,Zi),pt.pixelStorei(L.UNPACK_SKIP_ROWS,Fn),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,Ui),ae===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&L.generateMipmap(Ae),pt.unbindTexture()},this.initRenderTarget=function(b){re.get(b).__webglFramebuffer===void 0&&Te.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Te.setTextureCube(b,0):b.isData3DTexture?Te.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Te.setTexture2DArray(b,0):Te.setTexture2D(b,0),pt.unbindTexture()},this.resetState=function(){K=0,V=0,vt=null,pt.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qe._getUnpackColorSpace()}};var mn=(i,t=0,e=1)=>i<t?t:i>e?e:i,Lt=(i,t,e)=>i+(t-i)*e,xn=(i,t,e)=>{let n=mn((e-i)/(t-i));return n*n*(3-2*n)},un=(i,t=0)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Qh=i=>{let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},As=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return Lt(Lt(un(e,n),un(e+1,n),o),Lt(un(e,n+1),un(e+1,n+1),o),a)},eo=(i,t)=>As(i,t)*.6+As(i*2.3+7,t*2.3+3)*.28+As(i*5.1,t*5.1+9)*.12,pr=i=>120*Math.sin(i/1150)+42*Math.sin(i/340+1),ha=i=>120/1150*Math.cos(i/1150)+42/340*Math.cos(i/340+1),mc=(i,t)=>{let e=r=>Math.hypot(1,ha(r)),n=e(i),s=i+t;for(let r=0;r<3;r++){let o=e(s);s+=(t-(s-i)/6*(n+4*e((i+s)/2)+o))/o}return s},dd=new Map,q=i=>{let t=dd.get(i);if(!t){let e=new Fe(i);t=[e.r,e.g,e.b],dd.set(i,t)}return t},Qt=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],li=(i,t,e)=>[Lt(i[0],t[0],e),Lt(i[1],t[1],e),Lt(i[2],t[2],e)],Mn=(i,t,e,n)=>[i.x+i.rx*t-i.rz*n,i.y+e,i.z+i.rz*t+i.rx*n],Yt={x:0,y:0,z:0,rx:1,rz:0},ke=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=e[0]-t[0],a=e[1]-t[1],c=e[2]-t[2],l=n[0]-t[0],h=n[1]-t[1],f=n[2]-t[2],u=a*f-c*h,m=c*l-o*f,g=o*h-a*l,_=Math.hypot(u,m,g)||1;r=[u/_,m/_,g/_]}this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let o=0;o<3;o++)this.n.push(r[0],r[1],r[2]),this.c.push(s[0],s[1],s[2])}quad(t,e,n,s,r,o){this.tri(t,e,n,r,o),this.tri(t,n,s,r,o)}squad(t,e,n,s,r,o,a,c,l){let h=[t,e,n,t,n,s],f=[r,o,a,r,a,c];for(let u=0;u<6;u++)this.p.push(...h[u]),this.n.push(...f[u]),this.c.push(...l)}up(t,e,n,s,r){(e[2]-t[2])*(n[0]-t[0])-(e[0]-t[0])*(n[2]-t[2])<0?this.quad(s,n,e,t,r):this.quad(t,e,n,s,r)}box(t,e,n,s,r,o,a,c,l){let h=(A,S,R)=>Mn(t,A,S,R),f=h(e,s,a),u=h(n,s,a),m=h(n,r,a),g=h(e,r,a),_=h(e,s,o),p=h(n,s,o),d=h(n,r,o),v=h(e,r,o);this.quad(f,u,m,g,c),this.quad(p,_,v,d,c),this.quad(u,p,d,m,c),this.quad(_,f,g,v,c),this.quad(g,m,d,v,l||c)}gable(t,e,n,s,r,o,a,c,l){let h=(v,A,S)=>Mn(t,v,A,S),f=(e+n)/2,u=h(e,s,a),m=h(n,s,a),g=h(f,s+r,a),_=h(e,s,o),p=h(n,s,o),d=h(f,s+r,o);this.quad(m,p,d,g,c),this.quad(_,u,g,d,c),this.tri(u,m,g,l),this.tri(p,_,d,l)}geo(){let t=new Nn;return t.setAttribute("position",new on(this.p,3)),t.setAttribute("normal",new on(this.n,3)),t.setAttribute("color",new on(this.c,3)),t}get empty(){return!this.p.length}},ls={city:{r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:["#7f8a64","#8a8871","#767f5e","#94907c"],lf:["#4f7d3a","#3f6d35","#5f8a44"],ex:[["temple",.12]]},plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:["#86a24c","#a7ad55","#6f9443","#c2b066","#7c9a48"],lf:["#4d8039","#3d6f33","#6a9447"],ex:[["cow",1.6],["temple",.12]]},deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:["#a39a5c","#b39c62","#8d9350","#a98a58","#94985a"],lf:["#5f8240","#73904a","#4f7338"],ex:[["turbine",.22],["rock",3],["cow",.6]]},hills:{r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:["#4f7d3c","#5d8a43","#467236","#6b8f4a","#58803f"],lf:["#2f6630","#3d7636","#4f8a3e","#2a5a2d"],ex:[["rock",4]]},coast:{r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:["#6f9a4a","#84a655","#5f8c42","#9aa862"],lf:["#3f7d3a","#569145","#357034"]},desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:["#d3b27a","#c9a66c","#dcbd88","#c59f65"],lf:["#8a8a48","#77803f"],ex:[["camel",1.2],["rock",1]]},south:{r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:["#6da045","#86b04e","#5d9040","#9bb45a","#6aa7a6"],lf:["#3f8038","#2f6e31","#579444"],ex:[["gopuram",.14],["cow",.8]]},east:{r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:["#4e7a38","#5a843f","#436d33","#658c46"],lf:["#2d6630","#387234","#4b8540","#25562a"]},kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:["#6e8e5a","#7fa05e","#5f8250","#9ab070","#6c8c50"],lf:["#2f5a3e","#3a6a44","#c8642e","#5e8a3e"],ex:[["rock",4]]},punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:["#e0c244","#e8cc4c","#7faf4a","#8fb855","#b8a060"],lf:["#4f7a3a","#5e8a3e","#6a9447"],ex:[["dome",.14],["cow",1.6,"#2c2b2e"]]},kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:["#4e9a4a","#5fae54","#3e8a44","#6bb05c"],lf:["#2f6e36","#3a7d3c","#5ea04a"],ex:[["church",.1],["temple",.08]]},cape:{r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:["#c9b48a","#b8a478","#a8966a","#9aa066"],lf:["#3f7a3a","#4f8a44"],ex:[["rock",7]]}},Q1={rcity:"city",rplains:"plains",rdeccan:"deccan",rcoast:"coast",rghat:"hills",rdesert:"desert",rsouth:"south",rtemple:"deccan",rnarmada:"plains",rforest:"east"},tx=(i,t)=>({...ls[i],ex:[],...t}),Rn=(i,t,...e)=>{for(let n of e)ls[n]=tx(i,t)};Rn("city",{},"wcity","mumbai");Rn("coast",{hs:1.2},"ocean","subsea");ls.ocean.oc=1;Rn("kashmir",{pop:0,g:["#6e9a50","#7ea44e","#8eb45e","#6e9a48"],lf:["#2f5a3a","#3a6a3e","#4f8a3e"],ex:[["rock",3],["church",.06]]},"alpine");Rn("kashmir",{pine:.35,pop:.1,tr:40,hs:.4,g:["#6e7a62","#7e8a6a","#8e967a","#a49e88"],ex:[["rock",8]]},"mount","pass");Rn("kashmir",{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:["#b8a47a","#c2ae82","#a8986e","#b4a276"],ex:[["rock",8]]},"plateau","leh","lahaul","barren");Rn("desert",{r:14,l:14,far:30,g:["#f0f4f8","#e6eef6","#dce8f2","#eef4fa"],tr:0,hs:0,ex:[["rock",1.5,"#c9dbe8"]]},"polar");Rn("desert",{r:26,l:22,far:60,g:["#e2b474","#e8be80","#deb070","#d8a866"],tr:2,hs:0,ex:[["camel",1.4]]},"dunes");Rn("desert",{ex:[["camel",1.4]]},"jodhpur");Rn("desert",{palm:.8,tr:10,tw:1.5,g:["#e0c894","#e6d0a0","#dcc490","#d2b884"]},"gulf");Rn("desert",{mt:150,tc:1,tr:5,g:["#c88a5a","#d2966a","#dca676","#bc7e52"],ex:[["rock",5]]},"mesa");Rn("desert",{tr:12,g:["#c0663a","#c8703e","#d2804a","#a85834"],ex:[["rock",3]]},"outback");Rn("desert",{tr:14,g:["#c8b46a","#d2be72","#c4b066","#dcc880"],lf:["#7f8a42","#6f7f3a"]},"savanna");Rn("desert",{g:["#c8946a","#d2a070","#dcac7c","#bc8a5e"],tr:8},"kalahari");Rn("south",{palm:.85,fld:.9,g:["#8fb458","#a8c46a","#7ea04a","#c9b07a"]},"nile");Rn("south",{palm:.3,g:["#6da045","#7cc453","#6ab0b8","#8fd068"]},"paddy");Rn("plains",{palm:0,ex:[["church",.1],["cow",1.6]],g:["#8eb45e","#a8c46a","#d8cc68","#7ea44e"]},"euro");Rn("plains",{palm:0,tr:8,g:["#e2c860","#d8bc56","#8eb45e","#c8b05e"],ex:[["cow",1.6]]},"prairie");Rn("plains",{palm:0,tr:4,hs:.5,fld:0,g:["#9aa460","#a8b06a","#b8b878","#98a05e"],ex:[["cow",1]]},"steppe");Rn("coast",{palm:.15,g:["#a8a46a","#b8b47a","#c8bc86","#9a9a62"],lf:["#5f7a42","#4f6a3a"]},"med");Rn("east",{palm:.35,tr:200,g:["#2e6a36","#3e8a3e","#2e7a34","#4e9a44"]},"jungle");Rn("east",{pine:.85,palm:0,tr:170,g:["#4e6e50","#5e7e5a","#6e8a64","#4e6e4e"]},"taiga");for(let i in ls)for(let t of["oc","mt","tc","lag","pine","pop","wf"])ls[i][t]=ls[i][t]||0;var no=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900],Un=120,ti=8,Zs=23,io=.7,Zh=1.6,Yn=.5,cs=3.5,pd=6.4,da=i=>i<.1?Lt(1.4,Zh,i/.1):i<.76?Zh:Zh*Math.pow(Math.max(0,1-Math.pow((i-.76)/.24,2.5)),1/2.1),ei=(i,t)=>{let e=i<=1?i:2-i,n=i<=1?1:-1,s=t*t,r=cs*Math.pow(1-Math.pow(t*.93,2.35),.53),o=.16*s*s;return[n*da(e)*Math.pow(1-Math.pow(t*.94,2.9),.42),Yn+o+e*(r-o)]};function nu(i){let t=i.g.map(([n,s])=>[n,q(s)]),e=(i.bands||[]).map(([n,s,r])=>[n,n+s,q(r)]);return n=>{for(let a of e)if(n>=a[0]&&n<a[1])return a[2];let s=0;for(;s<t.length-1&&t[s+1][0]<=n;)s++;let r=t[s],o=t[Math.min(s+1,t.length-1)];return li(r[1],o[1],o[0]>r[0]?mn((n-r[0])/(o[0]-r[0])):0)}}function gc(i,t){let e=[0,.05,.1,tu,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(let[n]of i.g)e.push(1-n);for(let[n,s]of i.bands||[])e.push(1-n,1-n-s);if(t){e.push(.2,.5);for(let n=1;n<24;n++)e.push(n/24);for(let n=0;n<34;n++)e.push(.7+n*.0088)}return e.filter(n=>n>=0&&n<=1).sort((n,s)=>n-s).filter((n,s,r)=>!s||n-r[s-1]>.004)}function zn(i,t,e,n,s,r,o,a,c=a){for(let l=0;l<o;l++){let h=l/o*6.2832,f=(l+1)/o*6.2832,u=Math.sin(h),m=Math.cos(h),g=Math.sin(f),_=Math.cos(f),p=n+u*r,d=s+m*r,v=n+g*r,A=s+_*r;i.squad([t,p,d],[e,p,d],[e,v,A],[t,v,A],[0,u,m],[0,u,m],[0,g,_],[0,g,_],a),c&&(i.tri([e,n,s],[e,v,A],[e,p,d],c),i.tri([t,n,s],[t,p,d],[t,v,A],c))}}function ii(i,t,e,n,s,r,o,a,c=a){for(let l=0;l<o;l++){let h=l/o*6.2832,f=(l+1)/o*6.2832,u=Math.sin(h),m=Math.cos(h),g=Math.sin(f),_=Math.cos(f),p=t+m*r,d=e+u*r,v=t+_*r,A=e+g*r;i.squad([p,n,d],[p,s,d],[v,s,A],[v,n,A],[m,0,u],[m,0,u],[_,0,g],[_,0,g],a),i.tri([t,s,e],[v,s,A],[p,s,d],c)}}function ua(i,t,e,n,s){let r=(a,c)=>[a,c[1],c[0]],o=0;for(let a=0;a<4;a++){let c=n[a],l=n[(a+1)%4];o+=c[0]*l[1]-l[0]*c[1]}o>0&&(n=[...n].reverse()),i.quad(...n.map(a=>r(e,a)),s),i.quad(...[...n].reverse().map(a=>r(t,a)),s);for(let a=0;a<4;a++){let c=n[a],l=n[(a+1)%4];i.quad(r(t,c),r(t,l),r(e,l),r(e,c),s)}}var Ks=.46,qi=1.3,tu=.16;function ex(i){let t=new ke,e=q("#a9b1bb"),n=q("#5d6672"),s=q("#14181d"),r=q("#8b949f");if(zn(t,-.8,.8,0,0,.085,8,n,null),i>20)for(let o of[-.42,.3])zn(t,o,o+.12,0,0,.3,i,r,q("#777f8a"));for(let o of[1,-1]){let a=(c,l)=>o>0?[c,l]:[-l,-c];zn(t,...a(.765,.8),0,0,Ks+.032,i,e),zn(t,...a(.8,.93),0,0,Ks,i,e,e),zn(t,...a(.93,.938),0,0,Ks*.83,i,n);for(let c=0;c<6;c++){let l=c/6*6.2832;zn(t,...a(.938,.946),Math.sin(l)*.255,Math.cos(l)*.255,.062,i>20?8:5,s)}zn(t,...a(.938,.975),0,0,.15,i>20?12:6,r)}return t}function nx(i){let t=new ke,e=q("#4b5461"),n=q("#7a8491"),s=q("#1b2026"),r=q("#c9962e"),o=i?14:6;for(let a of[1,-1]){let c=(h,f)=>a>0?[h,f]:[-f,-h],l=(h,f,u,m)=>ua(t,...c(h,f),u,m);l(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],e);for(let h of[1,-1]){let f=u=>u.map(m=>[m[0]*h,m[1]]);l(1.04,1.17,f([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),e),l(1.04,1.17,f([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),e),l(1.06,1.15,f([[.5,.46],[.5,.56],[qi,.53],[qi,.4]]),n),zn(t,...c(.99,1.17),Ks,h*qi,.145,o,e,n),zn(t,...c(1.17,1.2),Ks,h*qi,.085,o,n,s);for(let u=0;u<(i?4:2);u++)ii(t,a*1.1,h*qi,.6+u*.05,.63+u*.05,.095,o,u%2?n:r);t.box(Yt,...c(.7,1),.86,.98,h*1.74-.05,h*1.74+.05,e),i&&t.box(Yt,...c(.8,.9),.08,.5,h*1.86-.025,h*1.86+.025,s)}for(let h=0;h<4;h++)ii(t,a*1.02,0,.64+h*.09,.715+h*.09,h%2?.24:.27,o,s);zn(t,...c(1.17,1.2),.54,-.42,.05,8,n),t.box(Yt,...c(1.18,1.25),.6,.66,-.95,.25,r),t.box(Yt,...c(1.17,1.23),.58,.68,.25,.75,n)}t.box(Yt,-1.04,1.04,.46,.7,-.28,.28,e);for(let a of[1,-1])t.box(Yt,-.62,.28,.28,.66,a*.72-.24,a*.72+.24,s),t.box(Yt,.3,.66,.4,.66,a*.86-.12,a*.86+.12,n);return t}function md(i,t,e){let n=new ke,s=new ke,r=new ke,o=new ke,a=new ke,c=new ke,l=new ke,h=new ke,f=[],u=[],m=nu(i),g=-Zs/2,_=Zs/2,p=t?g+pd:g,d=gc(i,!1),v=.2,A=q("#b9bfc8"),S=q("#12181f"),R=q("#0b1016"),E=q("#59616b"),x=P=>P>.93?li(m(1-P),A,.55):m(1-P),w=d.reduce((P,k)=>Math.abs(k-tu)<Math.abs(P-tu)?k:P,9),et=Yn+w*cs,O=[t?p+2.45:g+4,_-4],W=O.map(P=>[P-2.02,P+2.02]),tt=P=>p-pd*Math.sin(P*Math.PI/2),G=P=>[...P,...P.slice(0,-1).reverse().map(k=>2-k)],T=(P,k)=>{let J=ei(mn(P-.004,0,2),k),xt=ei(mn(P+.004,0,2),k),Q=xt[1]-J[1],ht=J[0]-xt[0],ut=0,$=Math.hypot(Q,ht)||1;if(Q/=$,ht/=$,k>0){let Mt=Math.min(1,k+.02),nt=Math.max(0,k-.02),bt=ei(P,Mt),L=ei(P,nt),Dt=tt(Mt)-tt(nt)||-.01;ut=-(Q*(bt[0]-L[0])+ht*(bt[1]-L[1]))/Dt}let lt=Math.hypot(Q,ht,ut)||1;return[Q/lt,ht/lt,ut/lt]};{let P=G(d),k=t?p:g+v,J=_-v;for(let ht=0;ht<P.length-1;ht++){let ut=ei(P[ht],0),$=ei(P[ht+1],0),lt=(P[ht]+P[ht+1])/2,Mt=lt<=1?lt:2-lt,nt=T(P[ht],0),bt=T(P[ht+1],0);for(let[L,Dt]of Mt<w?[[k,W[0][0]],[W[0][1],W[1][0]],[W[1][1],J]]:[[k,J]])Dt>L&&n.squad([ut[0],ut[1],L],[$[0],$[1],L],[$[0],$[1],Dt],[ut[0],ut[1],Dt],nt,bt,bt,nt,x(Mt))}let xt=(ht,ut,$,lt,Mt)=>{let nt=e?5:3,bt=it=>{let pt=it/nt*Math.PI/2,Ft=1-Math.cos(pt),re=Math.sin(pt);return L.map(Te=>{let C=ei(Te,$),M=T(Te,$),Y=Math.hypot(M[0],M[1])||1,Nt=M[0]/Y,At=M[1]/Y;return{p:[C[0]-Nt*lt*Ft,Math.max(Yn,C[1]-At*lt*Ft),ht+ut*lt*re],n:[Nt*Math.cos(pt),At*Math.cos(pt),ut*re]}})},L=$?G(gc(i,!0)):P,Dt=bt(0);for(let it=1;it<=nt;it++){let pt=bt(it);for(let Ft=0;Ft<L.length-1;Ft++){let re=(L[Ft]+L[Ft+1])/2,Te=Mt(re<=1?re:2-re),C=Dt[Ft],M=Dt[Ft+1],Y=pt[Ft+1],Nt=pt[Ft];ut>0?n.squad(C.p,M.p,Y.p,Nt.p,C.n,M.n,Y.n,Nt.n,Te):n.squad(Nt.p,Y.p,M.p,C.p,Nt.n,Y.n,M.n,C.n,Te)}Dt=pt}let ce=L.length-1;for(let it=0;it<ce/2;it++){let pt=Dt[it].p,Ft=Dt[it+1].p,re=Dt[ce-it-1].p,Te=Dt[ce-it].p,C=(L[it]+L[it+1])/2,M=Mt(C);ut>0?n.quad(Te,pt,Ft,re,M,[0,0,1]):n.quad(pt,Te,re,Ft,M,[0,0,-1])}},Q=ht=>Qt(x(ht),.8);if(xt(_-v,1,0,v,Q),!t)xt(g+v,-1,0,v,Q);else{let ht=G(gc(i,e)),ut=ht.length-1,$=ht.map(lt=>{let Mt=ei(lt,1);return{p:[Mt[0],Mt[1],tt(1)],n:T(lt,1)}});for(let lt=0;lt<ut/2;lt++){let Mt=$[lt],nt=$[lt+1],bt=$[ut-lt-1],L=$[ut-lt];n.squad(Mt.p,L.p,bt.p,nt.p,Mt.n,L.n,bt.n,nt.n,m(1-(ht[lt]+ht[lt+1])/2))}}}let z=(P,k,J,xt,Q)=>n.quad([-P,k,J],[P,k,J],[P,k,xt],[-P,k,xt],Q,[0,-1,0]);for(let[P,k]of W)z(1.58,et,P,k,S),n.quad([-1.56,Yn,P],[1.56,Yn,P],[1.56,et,P],[-1.56,et,P],S,[0,0,1]),n.quad([1.56,Yn,k],[-1.56,Yn,k],[-1.56,et,k],[1.56,et,k],S,[0,0,-1]);z(1.4,Yn,W[0][1],W[1][0],S);let K=(P,k)=>da(mn((P-Yn)/cs,0,1))+k,V=(P,k,J,xt,Q)=>{let ht=0,ut=0;for(let $ of J)ht+=$[0]/J.length,ut+=$[1]/J.length;for(let $=0;$<J.length;$++){let lt=J[$],Mt=J[($+1)%J.length],nt=bt=>[k*K(bt[1],xt),bt[1],bt[0]];k>0?P.tri(nt([ht,ut]),nt(Mt),nt(lt),Q,[1,0,0]):P.tri(nt([ht,ut]),nt(lt),nt(Mt),Q,[-1,0,0])}},vt=(P,k,J,xt,Q,ht=e?4:2)=>{let ut=[];for(let[$,lt,Mt]of[[k-Q,xt-Q,0],[P+Q,xt-Q,1],[P+Q,J+Q,2],[k-Q,J+Q,3]])for(let nt=0;nt<=ht;nt++){let bt=(Mt+nt/ht)*Math.PI/2;ut.push([$+Math.cos(bt)*Q,lt+Math.sin(bt)*Q])}return ut},H=(P,k,J,xt,Q,ht,ut,$)=>{let lt=[Q,...d.filter(Mt=>Mt>Q+.002&&Mt<ht-.002),ht];for(let Mt=0;Mt<lt.length-1;Mt++){let nt=ei(lt[Mt],0),bt=ei(lt[Mt+1],0),L=k*(nt[0]+ut),Dt=k*(bt[0]+ut);k>0?P.quad([L,nt[1],xt],[L,nt[1],J],[Dt,bt[1],J],[Dt,bt[1],xt],$):P.quad([L,nt[1],J],[L,nt[1],xt],[Dt,bt[1],xt],[Dt,bt[1],J],$)}},rt=P=>Yn+P*cs;if(t){let P=gc(i,e),k=G(P),J=[];{let ut=e?44:20;for(let $=0;$<=ut;$++)J.push(1-Math.pow(1-$/ut,1.25))}for(let ut=0;ut<J.length-1;ut++){let $=J[ut],lt=J[ut+1],Mt=($+lt)/2;for(let nt=0;nt<k.length-1;nt++){let bt=ei(k[nt],$),L=ei(k[nt+1],$),Dt=ei(k[nt+1],lt),ce=ei(k[nt],lt),it=(k[nt]+k[nt+1])/2,pt=it<=1?it:2-it;n.squad([ce[0],ce[1],tt(lt)],[Dt[0],Dt[1],tt(lt)],[L[0],L[1],tt($)],[bt[0],bt[1],tt($)],T(k[nt],lt),T(k[nt+1],lt),T(k[nt+1],$),T(k[nt],$),li(x(pt),m(1-pt),xn(.02,.2,$)))}}let xt=(ut,$,lt,Mt,nt,bt)=>Q(ut,(L,Dt)=>[Lt(Lt($[0][0],$[1][0],L),Lt($[3][0],$[2][0],L),Dt),Lt(Lt($[0][1],$[1][1],L),Lt($[3][1],$[2][1],L),Dt)],lt,Mt,nt,bt),Q=(ut,$,lt,Mt,nt=6,bt=3)=>{let L=(Dt,ce)=>{let[it,pt]=$(Dt,ce),Ft=ei(it,pt),re=T(it,pt);return[[Ft[0]+re[0]*lt,Ft[1]+re[1]*lt,tt(pt)+re[2]*lt],re]};for(let Dt=0;Dt<nt;Dt++)for(let ce=0;ce<bt;ce++){let it=L(Dt/nt,ce/bt),pt=L((Dt+1)/nt,ce/bt),Ft=L((Dt+1)/nt,(ce+1)/bt),re=L(Dt/nt,(ce+1)/bt),Te=[0,1,2].map(Y=>pt[0][Y]-it[0][Y]),C=[0,1,2].map(Y=>Ft[0][Y]-it[0][Y]);(Te[1]*C[2]-Te[2]*C[1])*it[1][0]+(Te[2]*C[0]-Te[0]*C[2])*it[1][1]+(Te[0]*C[1]-Te[1]*C[0])*it[1][2]>0?ut.squad(it[0],pt[0],Ft[0],re[0],it[1],pt[1],Ft[1],re[1],Mt):ut.squad(re[0],Ft[0],pt[0],it[0],re[1],Ft[1],pt[1],it[1],Mt)}},ht=ut=>($,lt)=>{let Mt=(lt-.5)*2,nt=Lt(.27,.78,lt)+Mt*ut*.5,bt=Math.pow(Math.max(0,1-Math.pow(Math.abs(Mt),3.2)),.5)*(.245-.07*Math.abs(Mt))+ut;return[1+($*2-1)*bt,nt]};Q(s,ht(.012),.012,E,e?28:12,e?48:20),Q(r,ht(0),.022,R,e?28:12,e?48:20);for(let ut of[0,1]){let $=Mt=>ut?2-Mt:Mt,lt=Mt=>Mt.map(nt=>[$(nt[0]),nt[1]]);xt(r,lt([[.5,.8],[.46,.985],[.6,.985],[.66,.8]]),.012,R,8,3),xt(l,lt([[.535,.865],[.505,.97],[.57,.97],[.6,.865]]),.03,[1,1,1],5,2),xt(l,lt([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1),xt(h,lt([[.515,.815],[.49,.965],[.5,.965],[.528,.815]]),.03,[1,1,1],6,1),xt(r,lt([[.5,.07],[.5,.2],[.7,.17],[.7,.07]]),.012,R,4,3),xt(s,lt([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,E,14,1),xt(s,lt([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,E,1,8);for(let[Mt,nt]of[[[.955,.735],[.86,.56]]])xt(s,lt([[Mt[0],Mt[1]],[nt[0],nt[1]],[nt[0]+.012,nt[1]+.008],[Mt[0]+.012,Mt[1]+.008]]),.035,q("#2b3138"),6,1)}xt(s,[[.9,.8],[1.1,.8],[1.1,.806],[.9,.806]],.008,E,6,1);{let ut=tt(1)-.005,$=.78,lt=1.18;for(let[Mt,nt,bt,L]of[[-.36,.36,$,$+.02],[-.36,.36,lt,lt+.02],[-.38,-.36,$,lt+.02],[.36,.38,$,lt+.02]])s.box(Yt,Mt,nt,bt,L,ut-.02,ut+.1,E)}{let ut=[];for(let Mt=0;Mt<=10;Mt++){let nt=.42+Mt*.058,bt=ei(0,nt);ut.push([bt[0]*.97,tt(nt)])}let $=[...ut,...ut.map(Mt=>[-Mt[0],Mt[1]]).reverse()],lt=q("#2a3038");$.splice(11,0,[.4,tt(1)-.17],[-.4,tt(1)-.17]);for(let Mt=0;Mt<$.length-1;Mt++){let nt=$[Mt],bt=$[Mt+1];s.quad([bt[0],.14,bt[1]+.12],[nt[0],.14,nt[1]+.12],[nt[0],.6,nt[1]],[bt[0],.6,bt[1]],lt),s.quad([bt[0],.2,bt[1]+.09],[nt[0],.2,nt[1]+.09],[nt[0],.25,nt[1]+.06],[bt[0],.25,bt[1]+.06],q("#c9962e"))}}u.push([p+4.75,p+10.4])}let st=i.win!=="box",yt=1-i.wy,zt=1-i.wy-i.wh,at=[t?p+1.5:g+1.8,_-1.8],Bt=at[0]+1.1,Xt=at[1]-1.1,$t=[1,.83,.55],Zt=[.98,.9,.72];for(let P of[1,-1]){let k=P>0?a:c;(i.wy2!=null?[[zt,yt],[1-i.wy2-i.wh,1-i.wy2]]:[[zt,yt]]).forEach(([$,lt],Mt)=>{let nt=rt($),bt=rt(lt);st&&(V(s,P,vt(Bt-.2,Xt+.2,nt-.1,bt+.1,.16),.008,E),V(r,P,vt(Bt-.17,Xt+.17,nt-.07,bt+.07,.14),.014,R));let L=Math.max(4,Math.round((Xt-Bt)/1.75)),Dt=(Xt-Bt)/L;for(let ce=0;ce<L;ce++){let it=Bt+ce*Dt+.09,pt=Bt+(ce+1)*Dt-.09;if(st?ce&&H(s,P,it-.12,it-.06,$-.01,lt+.01,.02,q("#262d35")):(V(s,P,vt(it-.07,pt+.07,nt-.07,bt+.07,.14),.01,E),V(r,P,vt(it,pt,nt,bt,.1),.016,R)),!Mt&&ce===(P>0?0:L-1)&&st){f.push([P,it+.04,pt-.04,nt+.3*(bt-nt),nt+.78*(bt-nt)]);continue}let Ft=ce%5===3?Zt:$t,re=Lt(nt,bt,.4),Te=.022;if(V(o,P,vt(it+.05,pt-.05,re,bt-.05,.07,2),Te,Ft),e&&!Mt)for(let M of[1,3]){let Y=un(ce*7+M,P*3+(t?9:2));if(Y>.68)continue;let Nt=Lt(it+.05,pt-.05,(M+.5)/5),At=re+.02,Gt=q(hi[(Y*97|0)%hi.length]);V(s,P,vt(Nt-.15,Nt+.15,At-.05,At+.13,.05,2),.026,Qt(Gt,.5)),V(s,P,vt(Nt-.085,Nt+.085,At+.12,At+.32,.08,3),.026,Qt(q(bi[(Y*61|0)%bi.length]),.6))}let C=e?5:1;for(let M=0;M<C;M++){let Y=Lt(it+.05,pt-.05,M/C),Nt=Lt(it+.05,pt-.05,(M+1)/C);V(o,P,[[Y,nt+.05],[Y,re+.07*(M%2?1:0)],[Nt,re+.07*(M%2?1:0)],[Nt,nt+.05]].reverse(),Te,Qt(Ft,M%2?.26:.9))}}});let J=w+.012,xt=.74;for(let $ of at){H(s,P,$-.72,$+.72,J-.012,xt+.018,.006,E),H(s,P,$-.64,$+.64,J,xt,.012,S),H(o,P,$-.6,$+.6,J,xt,.016,[.9,.74,.5]);for(let Mt of[-.36,.36])H(s,P,$+Mt-.02,$+Mt+.02,J,xt,.02,q("#e0b13a"));let lt=[J,...d.filter(Mt=>Mt>J+.003&&Mt<xt-.003),xt];for(let Mt=0;Mt<lt.length-1;Mt++)H(k,P,$-.62,$+.62,lt[Mt],lt[Mt+1],.034,Qt(m(1-(lt[Mt]+lt[Mt+1])/2),.95));V(k,P,vt($-.31,$+.31,rt(.45),rt(.69),.13),.04,S),V(k,P,vt($-.27,$+.27,rt(.46),rt(.68),.1),.046,q("#1d2a38")),V(k,P,vt($+.4,$+.47,rt(.36),rt(.5),.03,1),.05,q("#aeb6bf")),V(s,P,vt($-.12,$+.12,rt(.765),rt(.782),.02,1),.03,q("#d98a2b")),H(s,P,$-.6,$+.6,J-.03,J-.012,.07,q("#c7ccd2"))}H(s,P,t?p:g+v,_-v,.806,.811,.008,E);let Q=W[0][1]+.35,ht=W[1][0]-.35,ut=5;for(let $=0;$<=ut;$++){let lt=Lt(Q,ht,$/ut);H(s,P,lt-.012,lt+.012,.02,w+.03,.006,E)}if(H(s,P,Q,ht,w+.028,w+.033,.006,E),e)for(let $ of[0,2,3]){let lt=Lt(Q,ht,$/ut)+.3,Mt=Lt(Q,ht,($+1)/ut)-.3;H(s,P,lt,Mt,.045,w-.012,.008,q("#2a3139"));for(let nt=0;nt<5;nt++)H(s,P,lt+.06,Mt-.06,.052+nt*.018,.058+nt*.018,.016,q("#79828d"))}for(let[$,lt]of W)for(let[Mt,nt]of[[$,1],[lt,-1]]){let bt=Qt(x(w-.02),.97),L=.2,Dt=et;V(n,P,nt>0?[[Mt,Dt],[Mt,Dt-L],[Mt+L*.3,Dt-L*.3],[Mt+L,Dt]]:[[Mt,Dt],[Mt-L,Dt],[Mt-L*.3,Dt-L*.3],[Mt,Dt-L]],0,bt)}}let dt=q("#a7aeb8"),Ut=Yn+cs,F=q("#2c333c");for(let P of t?[1,7.5]:[-7.5,0,7.5]){let k=P-1.6,J=P+1.6,xt=Ut-.3,Q=Ut+.14,ht=(nt,bt,L)=>[nt,bt,L],ut=1.12,$=.94,lt=.18,Mt=Qt(dt,1.1);if(n.quad(ht(-$,Q,J-lt),ht($,Q,J-lt),ht($,Q,k+lt),ht(-$,Q,k+lt),Mt),n.quad(ht(ut,xt,J),ht(ut,xt,k),ht($,Q,k+lt),ht($,Q,J-lt),dt),n.quad(ht(-ut,xt,k),ht(-ut,xt,J),ht(-$,Q,J-lt),ht(-$,Q,k+lt),dt),n.quad(ht(-ut,xt,J),ht(ut,xt,J),ht($,Q,J-lt),ht(-$,Q,J-lt),dt),n.quad(ht(ut,xt,k),ht(-ut,xt,k),ht(-$,Q,k+lt),ht($,Q,k+lt),dt),e)for(let nt of[-.72,.72]){ii(s,0,P+nt,Q-.02,Q+.035,.5,18,Qt(dt,.8),Qt(dt,.8)),ii(s,0,P+nt,Q,Q+.04,.43,18,F);for(let bt=0;bt<3;bt++){let L=bt*1.047,Dt=Math.sin(L)*.43,ce=Math.cos(L)*.43,it=.022;s.up([-ce-Dt*it,Q+.05,P+nt-Dt+ce*it],[-ce+Dt*it,Q+.05,P+nt-Dt-ce*it],[ce+Dt*it,Q+.05,P+nt+Dt-ce*it],[ce-Dt*it,Q+.05,P+nt+Dt+ce*it],q("#8d96a1"))}ii(s,0,P+nt,Q,Q+.06,.1,10,dt)}}for(let P of[-1.22,1.22])s.box(Yt,P-.05,P+.05,rt(da(.94)>1.2?.955:.93)-.02,rt(.965),t?p+.6:g+.6,_-.6,Qt(dt,.82));if(t){s.box(Yt,-.05,.05,Ut-.05,Ut+.3,p+.5,p+.75,F);for(let P of[-.16,.16])zn(s,P-.05,P+.05,Ut+.03,p-.1,.06,8,q("#c7ccd2"))}{let P=W[0][1]+.4,k=W[1][0]-.4,J=(P+k)/2;for(let[xt,Q,ht,ut]of[[P,J-1.4,1.22,.2],[J-1.1,J+.9,1.1,.28],[J+1.2,k,1.22,.18]])s.box(Yt,-ht,ht,ut,Yn+.04,xt,Q,F);if(e)for(let xt of[1,-1])zn(s,xt>0?.5:-1.16,xt>0?1.16:-.5,.3,J+1.05,.12,10,q("#6c7682"))}for(let P of t?[_-1.1]:[g+1.1,_-1.1])s.box(Yt,-.35,.35,.62,.95,P-.6,P+.6,F);return{body:n,det:s,gls:r,glow:o,doorR:a,doorL:c,lamp:l,tail:h,led:f,name:u,bg:O,dz:at}}function ix(i){let t=new ke,e=q("#2b3138"),n=q("#454e59"),s=i?8:4,r=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],o=-io/2-.04,a=io/2+.04,c=(h,f)=>[da(h)*f,1+(h*cs+Yn-1)*f],l=h=>{let f=r.map(u=>c(u,h));return[...f,...f.slice(0,-1).reverse().map(u=>[-u[0],u[1]])]};for(let h=0;h<s;h++){let f=Lt(o,a,h/s),u=Lt(o,a,(h+1)/s),m=l(h%2?.93:.87),g=l(h%2?.87:.93);for(let _=0;_<m.length-1;_++)t.quad([m[_][0],m[_][1],f],[m[_+1][0],m[_+1][1],f],[g[_+1][0],g[_+1][1],u],[g[_][0],g[_][1],u],h%2?e:n)}t.box(Yt,-.2,.2,.62,.86,o-.5,a+.5,e),t.box(Yt,-.3,.3,.56,.92,-.1,.1,q("#6c7682"));for(let h of[-.85,-.6,.6,.85])for(let f=0;f<4;f++){let u=d=>.95-.28*Math.sin(d*Math.PI),m=f/4,g=(f+1)/4,_=Lt(o,a,m),p=Lt(o,a,g);ua(t,h-.03,h+.03,[[_,u(m)],[p,u(g)],[p,u(g)-.06],[_,u(m)-.06]],q("#1b2026"))}return t}function Jh(i,t,e){let n=[],s=[],r=[];for(let[a,c,l,h,f]of i){let u=p=>a*(e||da((p-Yn)/cs)+t),[m,g]=a>0?[l,c]:[c,l],_=[[u(h),h,m,0,0],[u(h),h,g,1,0],[u(f),f,g,1,1],[u(f),f,m,0,1]];for(let p of[0,1,2,0,2,3])n.push(_[p][0],_[p][1],_[p][2]),s.push(_[p][3],_[p][4]),r.push(a,0,0)}let o=new Nn;return o.setAttribute("position",new on(n,3)),o.setAttribute("normal",new on(r,3)),o.setAttribute("uv",new on(s,2)),o}function $h(i="#39424e"){let t=new ke,e=q(i),n=Yn+cs,s=(r,o,a,c,l,h)=>{let f=[r-h,o,a],u=[r+h,o,a],m=[r+h,c,l],g=[r-h,c,l];t.quad(f,u,m,g,e,[0,1,0]),t.quad(u,f,g,m,e,[0,1,0])};t.box(Yt,-.75,.75,n-.05,n+.2,-.9,.9,e);for(let r of[-.45,.45])s(r,n+.2,.7,n+.85,-.8,.05),s(r*.8,n+.85,-.8,5.5,.15,.035);return t.box(Yt,-.9,.9,5.46,5.53,.02,.12,e),t.box(Yt,-.9,.9,5.46,5.53,.3,.4,e),t}var Zn=23,ni=.64,gd=.45,Ys=20.6,vc=1.62,pi=1.05,Js=2.95,Di=Zn/5.4,qs=.52*Di,ws=.46,$s=1.25;function Je(i,t,e,n,s){let[r,o,a]=t,c=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],l=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],h=(c[1]*l[2]-c[2]*l[1])*e[0]+(c[2]*l[0]-c[0]*l[2])*e[1]+(c[0]*l[1]-c[1]*l[0])*e[2],f=s||[e,e,e,e];h>=0?i.squad(...t,...f,n):i.squad(t[3],t[2],t[1],t[0],f[3],f[2],f[1],f[0],n)}var Cn=(i,t,e,n,s)=>{let r=o=>[t*e,o[1],o[0]];for(let o=1;o<n.length-1;o++){let a=n[0],c=n[o],l=n[o+1];((c[1]-a[1])*(l[0]-a[0])-(c[0]-a[0])*(l[1]-a[1]))*t>0?i.tri(r(a),r(c),r(l),s,[t,0,0]):i.tri(r(a),r(l),r(c),s,[t,0,0])}},He=(i,t,e,n,s,r,o,a)=>Cn(i,t,e,[[n,r],[s,r],[s,o],[n,o]],a),mi=(i,t,e,n,s,r=2)=>{let o=[];for(let[a,c,l]of[[t-s,n-s,0],[i+s,n-s,1],[i+s,e+s,2],[t-s,e+s,3]])for(let h=0;h<=r;h++){let f=(l+h/r)*Math.PI/2;o.push([a+Math.cos(f)*s,c+Math.sin(f)*s])}return o},Md=(i,t,e,n)=>{let s=(t-i-e*n)/(e+1);return Array.from({length:e},(r,o)=>i+s+o*(n+s))};function Kh(i){let t=i.p.length;for(let e=0;e<t;e+=3)i.p.push(-i.p[e],i.p[e+1],-i.p[e+2]),i.n.push(-i.n[e],i.n[e+1],-i.n[e+2]),i.c.push(i.c[e],i.c[e+1],i.c[e+2]);return i}function yc(i,t,e,n,s=1){let r=q("#6A6561"),o=q("#1C1D21"),a=n?12:7,c=(h,f)=>e>0?[t+h*s,t+f*s]:[t-f*s,t-h*s],l=(h,f,u,m,g,_)=>{let[p,d]=c(u,m);for(let v=0;v<a;v++){let A=v/a*6.2832,S=(v+1)/a*6.2832,R=[Math.cos(A),Math.sin(A)],E=[Math.cos(S),Math.sin(S)];Je(i,[[h+R[0]*g,f+R[1]*g,p],[h+R[0]*g,f+R[1]*g,d],[h+E[0]*g,f+E[1]*g,d],[h+E[0]*g,f+E[1]*g,p]],[R[0],R[1],0],_);let x=e>0?d:p;i.tri(...e>0?[[h,f,x],[h+R[0]*g,f+R[1]*g,x],[h+E[0]*g,f+E[1]*g,x]]:[[h,f,x],[h+E[0]*g,f+E[1]*g,x],[h+R[0]*g,f+R[1]*g,x]],_)}};for(let h of[-.87,.87])l(h,1.08,0,.36,.12,r),l(h,1.08,.36,.5,.085,q("#A8ACB2")),l(h,1.08,.49,.55,.23,o);i.box(Yt,-.16,.16,.94,1.16,...c(0,.42),o),i.box(Yt,-.06,.06,.72,1,...c(.3,.5),r);for(let h of[-.5,.5])i.box(Yt,h-.035,h+.035,.55,1,...c(.08,.16),o)}function sx(i,t,e,n){let s=new ke,r=new ke,o=new ke,a=new ke,c=new ke,l=new ke,h=[],f=i.k==="dd",u=i.k||"g",m=f?.95:pi,g=f?3.35:Js,_=F=>m+(1-F)*g,p=-Zn/2,d=Zn/2,v=vc,A=(F,P=0)=>un(F*7+n*31,P+3),S=F=>q(F),R=S("#B9BCC1"),E=S("#15181d"),x=S("#2c3037"),w=S("#6a7078"),et=S("#0d131a"),O=S("#aab1b9"),W=S(i.rail||"#D8DCE2"),tt=i.g?nu(i):null,G=S(i.door||i.g[Math.min(1,i.g.length-1)][1]),T=F=>F<.15?tt?li(tt(.02),R,.7):R:tt?tt(F):S(u==="icf"?F<.33?i.body:F<.64?i.band:i.body2:u==="lhb"?F<.71?i.body:i.low:u==="vis"&&F>.78&&F<.85?i.teal:i.body),z=i.four?[qs,qs+(Zn-2*qs)/3,Zn-qs-(Zn-2*qs)/3,Zn-qs].map(F=>p+F):[p+qs,d-qs],K=$s-.06,V=_(f?.24:.2);{let F=new Set([.15,1,(m+g-K)/g,(m+g-V)/g]);if(i.g){for(let[Q]of i.g)F.add(Q);for(let[Q,ht]of i.bands||[])F.add(Q),F.add(Q+ht)}else for(let Q of u==="icf"?[.33,.64]:u==="lhb"?[.71]:u==="vis"?[.78,.85]:[])F.add(Q);let P=[...F].filter(Q=>Q>=.15&&Q<=1).sort((Q,ht)=>Q-ht),k=[p,...z.flatMap(Q=>[Q-ws,Q+ws]),d];for(let Q of[1,-1])for(let ht=0;ht<P.length-1;ht++){let ut=_(P[ht+1]),$=_(P[ht]),lt=(P[ht]+P[ht+1])/2,Mt=T(lt);if(!(P[ht+1]-P[ht]<.001))for(let nt=0;nt<k.length-1;nt++)nt%2&&(ut+$)/2>K&&(ut+$)/2<V||He(s,Q,v,k[nt],k[nt+1],ut,$,Mt)}let J=t?9:5,xt=[];for(let Q=0;Q<=J*2;Q++){let ht=Q/(J*2)*Math.PI,ut=Math.sin(ht),$=Math.cos(ht);xt.push([[Math.sign($)*Math.pow(Math.abs($),.72)*v,_(.15)+Math.pow(ut,.86)*g*.15],[$*.9,ut+.12]])}for(let Q=0;Q<xt.length-1;Q++){let[ht,ut]=xt[Q],[$,lt]=xt[Q+1],Mt=T(.15-Math.sin((Q+.5)/(J*2)*Math.PI)*.15);Je(s,[[ht[0],ht[1],p],[ht[0],ht[1],d],[$[0],$[1],d],[$[0],$[1],p]],[(ut[0]+lt[0])/2,(ut[1]+lt[1])/2,0],Mt,[[...ut,0],[...ut,0],[...lt,0],[...lt,0]]);for(let[nt,bt]of[[p,-1],[d,1]])Je(s,[[ht[0],ht[1],nt],[$[0],$[1],nt],[$[0],m,nt],[ht[0],m,nt]],[0,0,bt],Qt(T(.9),.85))}for(let Q of[p+.02,d-.02])for(let ht of[-v,v])r.box(Yt,ht-.03,ht+.03,m,_(.15),Q-.05,Q+.05,Qt(T(.3),.8));for(let Q of[1,-1])r.box(Yt,...Q>0?[v-.02,v+.035]:[-v-.035,-v+.02],_(.15)-.03,_(.15)+.02,p,d,Qt(R,.75)),He(r,Q,v+.006,p,d,m,m+.05,x);Je(s,[[-v,m,p],[v,m,p],[v,m,d],[-v,m,d]],[0,-1,0],E)}let vt=(F,P,k=.004)=>{for(let J of[1,-1])for(let xt of[1,-1])Cn(r,J,v+k,F.map(([Q,ht])=>[xt*(Zn/2-Q*Di),_(ht)]),S(P))};if(u==="lhb"&&(vt([[0,.15],[.37,.71],[.37,1],[0,1]],i.low),i.flash))for(let F of[0,.1])for(let P of[1,-1])Cn(r,P,v+.005,[[.82+F,.88],[.87+F,.88],[1.02+F,.7],[.97+F,.7]].map(([k,J])=>[d-k*Di,_(J)]),S(i.body));if(u==="vis"&&(vt([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],i.teal),vt([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],i.teal),vt([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],i.body,.006)),f)for(let F of[1,-1])Cn(r,F,v+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([P,k])=>[d-P*Di,_(k)]),S(i.mid));if(f){let F=1.66*Di;r.box(Yt,-v,v,.42,m,p+F,d-F,S(i.mid))}let H=0,rt=[.98,.92,.76],st=[1,.82,.52],yt=(F,P,k,J,xt)=>{let Q=H++,ht=_(J),ut=_(k),$=F+P;for(let lt of[1,-1]){let Mt=Q*2+(lt>0?1:0);if(Cn(r,lt,v+.008,mi(F-.06,$+.06,ht-.06,ut+.06,xt?.03:.12),xt?O:w),xt&&A(Mt,9)<.1){for(let bt=0;bt<6;bt++)He(r,lt,v+.014,F,$,Lt(ht,ut,bt/6)+.012,Lt(ht,ut,(bt+1)/6),S(bt%2?"#86a9b5":"#A4CFDD"));continue}Cn(o,lt,v+.014,mi(F,$,ht,ut,xt?.02:.09),et);let nt=xt?st:rt;if(A(Mt,5)<.9&&Cn(a,lt,v+.018,mi(F+.03,$-.03,ht+.03,ut-.03,.04),Qt(nt,.8)),t){let bt=P>1.2?2:1;for(let L=0;L<bt;L++)if(A(Mt,L)<.72){let Dt=Lt(F,$,(L+.5)/bt)+(A(Mt,L+20)-.5)*.2,ce=ht+.02,it=Qt(q(hi[A(Mt,L+40)*hi.length|0]),.55);Cn(r,lt,v+.021,mi(Dt-.19,Dt+.19,ce,ce+.24,.07),it),Cn(r,lt,v+.021,mi(Dt-.095,Dt+.095,ce+.23,ce+.45,.09,3),Qt(q(bi[A(Mt,L+60)*bi.length|0]),.65))}}if(xt)for(let bt=1;bt<(t?6:3);bt++){let L=Lt(ht,ut,bt/(t?6:3));He(r,lt,v+.028,F,$,L-.011,L+.011,S("#c3cad1"))}else He(o,lt,v+.02,F+.05,F+.05,ht,ut,et)}},zt=(F,P,k,J,xt,Q,ht)=>Md(F,P,k,J).forEach(ut=>yt(ut,J,xt,Q,ht)),at=ws+.28,Bt=z[0]+at,Xt=z[z.length-1]-at,$t=F=>d-F*Di,Zt=F=>{for(let k of[1,-1]){let J=_(.95),xt=_(.2);He(r,k,v+.006,F-1.12-.08,F+1.12+.08,J-.04,xt+.08,Qt(G,.5)),He(r,k,v+.012,F-1.12,F+1.12,J,xt,li(G,[1,1,1],.12));for(let Q=1;Q<(t?11:5);Q++){let ht=Lt(J,xt,Q/(t?11:5));He(r,k,v+.018,F-1.12,F+1.12,ht-.014,ht+.014,Qt(G,.6))}He(r,k,v+.02,F-.02,F+.02,J,xt,E);for(let Q of[-.2,.2])r.box(Yt,...k>0?[v+.01,v+.06]:[-v-.06,-v-.01],1.95,2.3,F+Q-.025,F+Q+.025,S("#E4E6EA"));r.box(Yt,...k>0?[v,v+.05]:[-v-.05,-v],xt+.07,xt+.12,F-1.12-1,F+1.12+1,w)}};if(i.van){let F=u==="icf"||u==="g",P=F?1:1.45;i.van===1?(Zt($t(1.95)),zt(Bt,$t(2.42),F?6:4,P,.34,.6,F&&u==="icf"),yt($t(1.42),.8,.34,.6,0)):(Zt($t(1.5)),Zt($t(3.9)),zt($t(3.35),$t(2.05),2,P,.34,.6,F))}else if(u==="icf")i.tin?zt(Bt,Xt,9,1.28,.36,.61,0):z.slice(1).forEach((F,P)=>zt(z[P]+at,F-at,i.four?3:11,i.four?1.15:1.02,.36,.61,1));else if(u==="lhb")zt(Bt,Xt,i.n,i.w*Di,.31,.59,0);else if(u==="vis"){zt(Bt+.6,Xt-.6,6,2.25,.2,.68,0);let F=Bt+.6,P=Xt-.6,k=6;for(let J=0;J<k;J++){let xt=Lt(F,P,J/k)+.12,Q=Lt(F,P,(J+1)/k)-.12;for(let ht of[1,-1]){let ut=(lt,Mt,nt)=>[ht*lt,Mt,nt],$=_(0);Je(o,[ut(1.42,$-.16,xt),ut(1.42,$-.16,Q),ut(.18,$+.035,Q),ut(.18,$+.035,xt)],[ht*.3,1,0],S("#2a5a68")),Je(a,[ut(1.4,$-.13,xt+.05),ut(1.4,$-.13,Q-.05),ut(.2,$+.055,Q-.05),ut(.2,$+.055,xt+.05)],[ht*.3,1,0],[.6,.5,.34])}}}else f?(zt(Bt+.4,Xt-.4,7,1.35,.2,.42,0),zt(p+1.75*Di,d-1.75*Di,6,1.3,.7,.93,0)):zt(Bt,Xt,9,1.3,i.wy||.28,(i.wy||.28)+(i.wh||.26),0);let dt=S("#b9b3a4"),Ut=(F,P,k,J,xt)=>{let Q=q(hi[A(J,71)*hi.length|0]),ht=q(bi[A(J,72)*bi.length|0]),ut=$s;F.box(Yt,P-.11,P+.11,ut,ut+.8,k-.15,k+.15,S("#2b3240")),F.box(Yt,P-.13,P+.13,ut+.78,ut+1.38,k-.2,k+.2,Q),F.box(Yt,P-.1,P+.1,ut+1.42,ut+1.66,k-.095,k+.095,ht),F.box(Yt,P-.11,P+.11,ut+1.6,ut+1.72,k-.105,k+.105,E),F.box(Yt,...xt>0?[P,P+.42]:[P-.42,P],ut+1.1,ut+1.2,k+.17,k+.26,ht)};if(z.forEach((F,P)=>{for(let k of[1,-1]){let J=F-ws,xt=F+ws,Q=k*.55,ht=k*v,ut=[k,0,0];Je(r,[[Q,K,J],[Q,K,xt],[Q,V,xt],[Q,V,J]],ut,dt),Je(a,[[Q+k*.02,K,J],[Q+k*.02,K,xt],[Q+k*.02,V,xt],[Q+k*.02,V,J]],ut,[.62,.5,.32]),Je(r,[[Q,K,J],[ht,K,J],[ht,V,J],[Q,V,J]],[0,0,1],Qt(dt,.8)),Je(r,[[Q,K,xt],[ht,K,xt],[ht,V,xt],[Q,V,xt]],[0,0,-1],Qt(dt,.8)),Je(r,[[Q,K,J],[ht,K,J],[ht,K,xt],[Q,K,xt]],[0,1,0],S("#6b655b")),Je(r,[[Q,V,J],[ht,V,J],[ht,V,xt],[Q,V,xt]],[0,-1,0],Qt(dt,.6));for(let $ of[-1,1])ii(r,k*(v+.055),F+$*(ws+.09),1.35,2.75,.02,t?6:4,W);for(let[$,lt]of[[.98,0],[.68,-.06]])r.box(Yt,...k>0?[v-.28+lt,v+.02+lt]:[-v-.02-lt,-v+.28-lt],$-.03,$,F-.42,F+.42,S("#9aa0a8"));for(let $ of[-.42,.42])r.box(Yt,...k>0?[v-.1,v-.06]:[-v+.06,-v+.1],.66,m,F+$-.02,F+$+.02,x);i.four&&A(P*3+(k>0?1:0),77)<.5&&Ut(r,k*(v-.32),F+.2,P*3+(k>0?1:0),k)}}),!i.four){let F=(P,k,J,xt)=>{P.box({x:k,y:0,z:J,rx:1,rz:0},-.025,.025,K,V,0,ws*2,G);for(let Q of[1,-1])He(P,Q,xt*0+Q*k+.03,J+.22,J+.7,2.3,2.95,w),He(P,Q,Q*k+.034,J+.26,J+.66,2.34,2.91,et),He(P,Q,Q*k+.034,J+.78,J+.85,1.95,2.2,S("#d8dce2"))};F(c,0,0,1);for(let P of z)F(r,v-.06,P-ws,1)}{let F=_(0);if(i.ac||u==="lhb"||u==="g")for(let P of[-Zn*.3,Zn*.3]){let k=P<0?1:-1;if(r.box(Yt,-1,1,F-.1,F+.2,P-1.7,P+1.7,S("#a5aab1")),r.box(Yt,-.8,.8,F+.2,F+.25,P-1.5,P+1.5,S("#8b9098")),t)for(let J of[-.8,.8])ii(r,0,P+J,F+.25,F+.28,.48,14,x)}else if(u==="icf")for(let P=0;P<6;P++)for(let k of[-.62,.62]){let J=Lt(p+2.4,d-2.4,P/5);r.box(Yt,k-.16,k+.16,F-.14,F+.06,J-.22,J+.22,S("#8f949b"))}if(t&&u!=="vis")for(let P=1;P<9;P++){let k=Lt(p,d,P/9);r.box(Yt,-.9,.9,F-.06,F+.012,k-.02,k+.02,Qt(R,.8))}}if(!f){let F=S("#4b4f57");if(r.box(Yt,-1.2,1.2,.46,m,-4.2,-2.5,S("#5A5E66")),r.box(Yt,-1.25,1.25,.38,m,-1.9,.5,F),t)for(let P=0;P<5;P++)for(let k of[1,-1])He(r,k,1.255,-1.75+P*.46,-1.45+P*.46,.46,.95,S("#343840"));r.box(Yt,-1.2,1.2,.5,m,1.3,2.7,S("#61656D")),zn(r,-1.1,1.1,.72,3.7,.26,10,S("#6B7078"))}for(let F of[-.95,.95])r.box(Yt,F-.06,F+.06,.9,m,p+.1,d-.1,x);yc(r,p,-1,t,.58),yc(r,d,1,t,.58);for(let[F,P]of[[p,-1],[d,1]]){let k=P>0?[F,F+.06]:[F-.06,F];r.box(Yt,-.62,.62,$s-.1,3.3,...k,E)}if(e){r.box(Yt,-.45,.45,$s,3.2,d+.05,d+.1,Qt(T(.9),.8));for(let F of[-1.2,1.2])r.box(Yt,F-.14,F+.14,1.6,1.92,d,d+.09,E),l.box(Yt,F-.09,F+.09,1.67,1.85,d+.09,d+.11,[1,1,1]);r.box(Yt,-1.42,-.82,2.35,2.85,d+.01,d+.05,S("#F2C230"));for(let[F,P,k,J]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])r.box(Yt,F,P,k,J,d+.05,d+.06,E);{let F=(P,k)=>[P,k,d+.06];Je(r,[F(-1.1,2.78),F(-1.04,2.78),F(-.96,2.42),F(-1,2.42)],[0,0,1],E),Je(r,[F(-.92,2.78),F(-.86,2.78),F(-.96,2.42),F(-1,2.42)],[0,0,1],E)}}return!i.van&&!f&&u!=="vis"&&h.push([-1.7,1.7]),{body:s,det:r,gls:o,glow:a,name:h,leaf:c.empty?null:c,tail:l,DD:z,bg:[p+1.12*Di,d-1.12*Di],ny:[_(.268),_(.172)],dcol:G}}function rx(i){let t=i.kind==="metro",e=i.S||{},n=i.c||[],s=i.s||"band",[r,o]=n,a=(m,g,_)=>[m,g,m,g,_],c=t?{band:[a(.66,.77,r),a(.79,.825,o)],twin:[a(.62,.68,r),a(.71,.77,o)],skirt:[a(.7,.93,r),a(.64,.675,o)],roof:[a(.15,.17,r),a(.74,.79,o),a(.81,.84,r)],split:[a(.6,.65,o)],wave:[[.56,.66,.76,.86,r],[.68,.715,.88,.915,o]]}[s]:e.ac?[a(.605,.68,e.line),a(.82,.85,e.line)]:[a(.65,.672,e.line)],l=(i.b||["#F6F8FA","#DDE2E8","#B9C0C9"]).map(q),h=t?null:[e.top,e.top2,e.low,e.low2].map(q),f=t?q(r):null,u=t?m=>m<.15?s==="roof"||s==="split"?f:li(l[0],q("#c3c9d1"),.5):s==="split"&&m<.6?f:m<.6?li(l[0],l[1],m/.6):li(l[1],l[2],(m-.6)/.4):m=>m<.15?li(q(e.roof),h[0],m<.1?0:.35):m<.62?li(h[0],h[1],m/.62):li(h[2],h[3],(m-.62)/.38);return{me:t,L:t?21.6:20.8,n:i.n,d:t?[.2,.5,.8]:[.27,.73],DH:t?.78:.92,st:c,base:u,see:!!e.see,ac:t||!!e.ac,door:t?"#D3D9E0":e.door,face:t?i.f||"#1C2633":e.low,NZ:t?1.75:.75,lean:t?1:.32,tp:t?.2:.1}}function ox(i,t,e,n,s){let r=new ke,o=new ke,a=new ke,c=new ke,l=new ke,h=new ke,f=new ke,u=new ke,m=i.L,g=vc,_=Js,p=pi,d=dt=>p+(1-dt)*_,v=-m/2,A=m/2,S=t<0?v+i.NZ:v,R=t>0?A-i.NZ:A,E=i.d.map(dt=>v+m*dt),x=i.DH,w=(dt,Ut=0)=>un(dt*7+s*31,Ut+3),et=q("#15181d"),O=q("#2c3037"),W=q("#5d646e"),tt=q("#0d131a"),G=$s-.06,T=d(i.me?.13:.19),z=dt=>1-(dt-p)/_,K=(dt,Ut)=>Lt(dt[0],dt[2],(Ut-v)/m),V=(dt,Ut)=>Lt(dt[1],dt[3],(Ut-v)/m),vt=(dt,Ut,F,P,k)=>{for(let J of i.st)Cn(dt,Ut,F,[[P,d(V(J,P))],[k,d(V(J,k))],[k,d(K(J,k))],[P,d(K(J,P))]],q(J[4]))},H=[.15,.3,.45,.6,.62,.8,1];{let dt=[...H,z(G),z(T)].filter(F=>F>=.15).sort((F,P)=>F-P),Ut=[S,...E.flatMap(F=>[F-x,F+x]),R];for(let F of[1,-1]){for(let P=0;P<dt.length-1;P++){let k=d(dt[P+1]),J=d(dt[P]);if(!(J-k<.004))for(let xt=0;xt<Ut.length-1;xt++)xt%2&&(k+J)/2>G&&(k+J)/2<T||He(r,F,g,Ut[xt],Ut[xt+1],k,J,i.base((dt[P]+dt[P+1])/2))}for(let P=0;P<Ut.length-1;P+=2)vt(o,F,g+.004,Ut[P],Ut[P+1]);He(o,F,g+.006,S,R,p,p+.07,O),o.box(Yt,...F>0?[g-.02,g+.035]:[-g-.035,-g+.02],d(.15)-.025,d(.15)+.02,S,R,Qt(i.base(.1),.75))}Je(r,[[-g,p,v],[g,p,v],[g,p,A],[-g,p,A]],[0,-1,0],et)}let rt=e?9:5,st=[],yt=t>0?A:v,zt=[...new Set([1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...i.st.flatMap(dt=>[K(dt,yt),V(dt,yt)])])].filter(dt=>dt>=.15).sort((dt,Ut)=>Ut-dt);for(let dt of zt)st.push([g,d(dt),1,0,dt]);for(let dt=1;dt<rt*2;dt++){let Ut=dt/(rt*2)*Math.PI,F=Math.sin(Ut),P=Math.cos(Ut);st.push([Math.sign(P)*Math.pow(Math.abs(P),.72)*g,d(.15)+Math.pow(F,.86)*_*.15,P*.9,F+.12,.15-F*.15])}for(let dt of[...zt].reverse())st.push([-g,d(dt),-1,0,dt]);for(let dt=0;dt<st.length-1;dt++){let Ut=st[dt],F=st[dt+1],P=(Ut[4]+F[4])/2;P<.15&&Je(r,[[Ut[0],Ut[1],S],[Ut[0],Ut[1],R],[F[0],F[1],R],[F[0],F[1],S]],[Ut[2]+F[2],Ut[3]+F[3],0],i.base(P),[[Ut[2],Ut[3],0],[Ut[2],Ut[3],0],[F[2],F[3],0],[F[2],F[3],0]]);for(let[k,J]of[[v,-1],[A,1]])J!==t&&Je(r,[[Ut[0],Ut[1],k],[F[0],F[1],k],[F[0],p,k],[Ut[0],p,k]],[0,0,J],Qt(i.base(.9),.8))}if(t){let dt=t<0?S:R,Ut=t<0?v:A,F=nt=>(nt-p)/_,P=nt=>{for(let bt of i.st)if(nt>=K(bt,Ut)&&nt<V(bt,Ut))return q(bt[4]);return i.base(nt)},k=e?8:4,J=(nt,bt)=>{let L=1-Math.cos(bt*Math.PI/2),Dt=Math.sin(bt*Math.PI/2);return[nt[0]*(1-i.tp*L),p+(nt[1]-p)*(1-.035*L*F(nt[1])),dt+t*(i.NZ*Dt-i.lean*F(nt[1])*Dt*Dt)]},xt=(nt,bt)=>{let L=Math.sin(bt*Math.PI/2);return[nt[2]*(1-L*.8),nt[3]*(1-L*.8)+L*.15,t*L]},Q=q(i.face);for(let nt=0;nt<k;nt++)for(let bt=0;bt<st.length-1;bt++){let L=st[bt],Dt=st[bt+1],ce=nt/k,it=(nt+1)/k,pt=(L[4]+Dt[4])/2,Ft=i.me&&pt>.06&&pt<.56&&ce>=.24?Q:P(pt);Je(r,[J(L,ce),J(L,it),J(Dt,it),J(Dt,ce)],[L[2]+Dt[2],L[3]+Dt[3],t*(ce+it)*.6],Ft,[xt(L,ce),xt(L,it),xt(Dt,it),xt(Dt,ce)])}let ht=st.length-1,ut=[0,.12,t];for(let nt=0;nt<ht/2-.5;nt++){let bt=st[nt],L=st[nt+1],Dt=st[ht-nt-1],ce=st[ht-nt],it=(bt[4]+L[4])/2;Je(r,[J(bt,1),J(L,1),J(Dt,1),J(ce,1)],ut,i.me&&it<.56?Q:P(it))}let $=(nt,bt,L=.012)=>{let Dt=J([nt/(1-i.tp),d(bt)],1);return[Dt[0],Dt[1],Dt[2]+t*L]},lt=(nt,bt,L,Dt,ce,it,pt)=>{for(let Ft of bt<0&&L>0?[0]:[1,-1]){let re=Ft||1;Je(nt,[$(re*bt,ce,it),$(re*L,ce,it),$(re*L,Dt,it),$(re*bt,Dt,it)],ut,pt)}},Mt=(nt,bt,L,Dt,ce,it)=>{for(let pt of[1,-1]){let Ft=[],re=e?14:8;for(let C=0;C<re;C++){let M=C/re*6.2832;Ft.push($(pt*bt+Math.cos(M)*Dt,L+Math.sin(M)*Dt/_,ce))}let Te=$(pt*bt,L,ce);for(let C=0;C<re;C++){let M=Ft[C],Y=Ft[(C+1)%re];Je(nt,[Te,M,Y,Y],ut,it)}}};if(i.me)lt(a,-1.16,1.16,.2,.53,.014,tt),lt(o,-.012,.012,.2,.53,.02,W),lt(o,-1.1,1.1,.905,.915,.012,W),lt(a,.62,1.2,.6,.68,.014,tt),lt(f,.7,1.12,.615,.64,.03,[1,1,1]),lt(u,.7,1.12,.652,.668,.03,[1,1,1]),o.box(Yt,-.28,.28,.62,.98,...t<0?[v-.28,v+.4]:[A-.4,A+.28],O),lt(o,.2,.215,.3,.52,.03,O);else{lt(o,.04,1.34,.225,.545,.01,W),lt(a,.08,1.3,.24,.53,.018,tt),lt(o,.5,.52,.36,.53,.03,O),lt(o,-.02,.02,.2,.93,.014,Qt(i.base(.8),.6)),Mt(o,1.02,.735,.2,.014,O),Mt(f,1.02,.735,.15,.03,[1,1,1]),Mt(u,1.02,.86,.085,.03,[1,1,1]),Mt(o,.55,.8,.1,.02,q("#2a2d34")),lt(o,.25,.42,.78,.83,.016,et);let nt=t<0?v:A;yc(o,nt,t,e,.7);for(let bt of[1,-1])o.box(Yt,bt*1.1-.5,bt*1.1+.5,.35,.95,...t<0?[nt-.02,nt+.1]:[nt-.1,nt+.02],O);for(let bt of[1,-1]){let L=t<0?S+.12:R-1.3,Dt=L+1.18;He(o,bt,g+.006,L-.05,Dt+.05,d(.55),d(.215),W),He(a,bt,g+.012,L,Dt,d(.535),d(.23),tt),He(o,bt,g+.02,L+.57,L+.62,d(.535),d(.23),W)}}i.led={e:t,P:[$(-t*.74,.205,.03),$(t*.74,.205,.03),$(t*.74,.145,.03),$(-t*.74,.145,.03)]},i.me&&(i.led.P=[$(-t*.7,.185,.03),$(t*.7,.185,.03),$(t*.7,.12,.03),$(-t*.7,.12,.03)]),lt(o,-.8,.8,i.me?.112:.137,i.me?.192:.213,.016,et)}let at=t?i.led.P:null,Bt=0,Xt=(dt,Ut,F,P,k)=>{let J=Bt++,xt=d(P),Q=d(F);for(let ht of[1,-1]){let ut=J*2+(ht>0?1:0);if(Cn(o,ht,g+.008,mi(dt-.06,Ut+.06,xt-.06,Q+.06,k===2?.03:.13),W),Cn(a,ht,g+.014,mi(dt,Ut,xt,Q,k===2?.02:.1),tt),w(ut,5)<.94&&Cn(c,ht,g+.018,mi(dt+.03,Ut-.03,xt+.03,Q-.03,.05),Qt(i.ac?[.95,.95,.86]:[1,.86,.58],.8)),e){let lt=Math.max(1,Math.round((Ut-dt)/.62));for(let Mt=0;Mt<lt;Mt++)if(w(ut,Mt)<.8){let nt=Lt(dt,Ut,(Mt+.5)/lt)+(w(ut,Mt+20)-.5)*.16,bt=w(ut,Mt+30)<(i.me?.55:.35)?.2:0,L=xt+.02;Cn(o,ht,g+.021,mi(nt-.17,nt+.17,L,L+.24+bt,.07),Qt(q(hi[w(ut,Mt+40)*hi.length|0]),.55)),Cn(o,ht,g+.021,mi(nt-.09,nt+.09,L+.23+bt,L+.44+bt,.085,3),Qt(q(bi[w(ut,Mt+60)*bi.length|0]),.65))}}let $=q("#cfd5db");if(k===2)for(let lt of[.34,.67])He(o,ht,g+.028,dt,Ut,Lt(xt,Q,lt)-.018,Lt(xt,Q,lt)+.018,$);if(k){let lt=(dt+Ut)/2;He(o,ht,g+.028,lt-.02,lt+.02,xt,Q,$)}}};{let dt=[v+(t<0?i.me?3:99:.12),...E.flatMap(Ut=>[Ut-x-.12,Ut+x+.12]),A-(t>0?i.me?3:99:.12)];for(let Ut=0;Ut<dt.length;Ut+=2){let F=dt[Ut],P=dt[Ut+1];if(i.me)P-F>.9&&Xt(F+.2,P-.2,.18,.56,0);else if(P>F){let k=Ut===0||Ut===dt.length-2?2:3,J=1.6;for(let xt of Md(F,P,k,J))Xt(xt,xt+J,.245,.525,i.ac?1:2)}}}let $t=q(i.me?"#d8dbde":"#c9c4b4"),Zt=(dt,Ut,F,P)=>{let k=$s;o.box(Yt,dt-.11,dt+.11,k,k+.8,Ut-.15,Ut+.15,q("#2b3240")),o.box(Yt,dt-.13,dt+.13,k+.78,k+1.38,Ut-.2,Ut+.2,q(hi[w(F,71)*hi.length|0])),o.box(Yt,dt-.1,dt+.1,k+1.42,k+1.66,Ut-.095,Ut+.095,q(bi[w(F,72)*bi.length|0])),o.box(Yt,dt-.11,dt+.11,k+1.6,k+1.72,Ut-.105,Ut+.105,et)};if(E.forEach((dt,Ut)=>{for(let F of[1,-1]){let P=dt-x,k=dt+x,J=F*.5,xt=F*g,Q=[F,0,0];if(Je(o,[[J,G,P],[J,G,k],[J,T,k],[J,T,P]],Q,$t),Je(c,[[J+F*.02,G,P],[J+F*.02,G,k],[J+F*.02,T,k],[J+F*.02,T,P]],Q,i.ac?[.72,.7,.62]:[.62,.52,.34]),Je(o,[[J,G,P],[xt,G,P],[xt,T,P],[J,T,P]],[0,0,1],Qt($t,.8)),Je(o,[[J,G,k],[xt,G,k],[xt,T,k],[J,T,k]],[0,0,-1],Qt($t,.8)),Je(o,[[J,G,P],[xt,G,P],[xt,G,k],[J,G,k]],[0,1,0],q("#6b655b")),Je(o,[[J,T,P],[xt,T,P],[xt,T,k],[J,T,k]],[0,-1,0],Qt($t,.6)),ii(o,F*1.05,dt,$s,T,.022,5,q("#e3b93a")),i.ac)for(let ht of[-1,1]){let ut=F>0?o:ht<0?l:h,$=Math.min(dt,dt+ht*x),lt=Math.max(dt,dt+ht*x),Mt=g+.03;if(i.me)for(let nt=0;nt<H.length-1;nt++){let bt=Math.max(d(H[nt+1]),G-.03),L=Math.min(d(H[nt]),T+.03);L>bt&&He(ut,F,Mt,$,lt,bt,L,i.base((H[nt]+H[nt+1])/2))}else He(ut,F,Mt,$,lt,G-.03,T+.03,q(i.door));i.me&&He(ut,F,Mt,$,lt,T-.05,T+.03,i.base(.2)),vt(ut,F,Mt+.004,$,lt),He(ut,F,Mt+.008,ht<0?lt-.025:$,ht<0?lt:$+.025,G,T,et);for(let nt of[$,lt])He(ut,F,Mt+.006,nt-.012,nt+.012,G-.03,T+.03,W);Cn(ut,F,Mt+.008,mi($+.13,lt-.13,d(.55),d(.2),.1),W),Cn(ut,F,Mt+.012,mi($+.17,lt-.17,d(.54),d(.212),.08),tt)}else{for(let ht of[P,k])He(o,F,g+.01,ht-.07,ht+.07,G-.05,T+.07,q(i.door));He(o,F,g+.01,P,k,T,T+.07,q(i.door)),He(o,F,g+.012,P,k,G-.06,G,q("#aeb4bb"));for(let[ht,ut]of[[-.5,.8],[.5,.8],[0,.45]])w(Ut*9+ht*4,F+5)<ut&&Zt(F*(g-.3+(ht?0:-.4)),dt+ht,Ut*9+ht*4+F,F)}}}),i.ac)for(let dt of E)for(let Ut of[1,-1])o.box(Yt,...Ut>0?[g,g+.06]:[-g-.06,-g],T+.04,T+.1,dt-x*2,dt+x*2,W);{let dt=d(0),Ut=q("#a5aab1");if(i.ac){for(let P of[-m*.28,m*.28])if(o.box(Yt,-1,1,dt-.12,dt+.2,P-1.6,P+1.6,Ut),o.box(Yt,-.8,.8,dt+.2,dt+.25,P-1.4,P+1.4,q("#8b9098")),e)for(let k of[-.75,.75])ii(o,0,P+k,dt+.25,dt+.28,.46,14,O)}else for(let P=0;P<7;P++)if(!(n&&Math.abs(P-3)<2))for(let k of[-.6,.6])o.box(Yt,k-.16,k+.16,dt-.14,dt+.07,Lt(v+2.2,A-2.2,P/6)-.2,Lt(v+2.2,A-2.2,P/6)+.2,Ut);for(let P of[-1.05,1.05])o.box(Yt,P-.04,P+.04,dt-.17,dt-.05,S+.4,R-.4,Qt(Ut,.8));let F=i.me?[v+3.9,A-3.9]:[v+3.3,A-3.3];for(let[P,k,J,xt,Q]of[[F[0]+2.3,-2.3,1.2,.42,"#4B5058"],[-1.9,1.1,1.25,.36,"#646A73"],[1.5,F[1]-2.3,1.2,.45,"#4B5058"]])if(o.box(Yt,-J,J,xt,p,P,k,q(Q)),e)for(let ht of[1,-1])for(let ut=P+.25;ut<k-.4;ut+=.5)He(o,ht,J+.005,ut,ut+.3,xt+.12,.94,Qt(q(Q),.72));for(let P of[-.95,.95])o.box(Yt,P-.06,P+.06,.9,p,S+.1,R-.1,O);for(let P of[-1,1])P!==t&&o.box(Yt,-.2,.2,.6,.92,...P<0?[v-.34,v+.6]:[A-.6,A+.34],O);return{body:r,det:o,gls:a,glow:c,lA:l,lB:h,lamp:f,tail:u,bg:F,DC:E,ledP:at}}}function xd(i){let t=new ke,e=q("#2B2D33"),n=q("#43464e"),s=i?8:4;for(let r=0;r<s;r++){let o=Lt(-ni/2,ni/2,r/s),a=Lt(-ni/2,ni/2,(r+1)/s),c=r%2?1.46:1.37;t.box(Yt,-c,c,r%2?1.32:1.38,r%2?3.74:3.66,o,a,r%2?e:n)}return t}function _d(i,t,e,n,s,r){let o=l=>t*(l<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-l)/.1,2))):1),a=(l,h)=>[l*o(h),e(h),-(i-n(h)-s*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(l),r)),1/r)))],c=(l,h)=>{let f=a(mn(l-.01,-1,1),h),u=a(mn(l+.01,-1,1),h),m=a(l,Math.max(0,h-.01)),g=a(l,Math.min(1,h+.01)),_=[u[0]-f[0],u[1]-f[1],u[2]-f[2]],p=[m[0]-g[0],m[1]-g[1],m[2]-g[2]],d=[_[1]*p[2]-_[2]*p[1],_[2]*p[0]-_[0]*p[2],_[0]*p[1]-_[1]*p[0]],v=Math.hypot(...d)||1;return d=d.map(A=>A/v),d[2]>0?d.map(A=>-A):d};return{at:a,N:c,wf:o,shell(l,h,f,u,m){let g=[];for(let _=0;_<=f;_++)g.push(Math.sin((_/f-.5)*Math.PI));for(let _=0;_<h.length-1;_++){let p=h[_],d=h[_+1],v=u((p+d)/2);for(let A=0;A<f;A++)Je(l,[a(g[A],p),a(g[A+1],p),a(g[A+1],d),a(g[A],d)],[0,.05,-1],v,[c(g[A],p),c(g[A+1],p),c(g[A+1],d),c(g[A],d)]);for(let A of[1,-1]){let S=a(A,p),R=a(A,d),E=p<.1?.6:0;Je(l,[S,R,[R[0],R[1],m],[S[0],S[1],m]],[A,E,0],v)}}for(let _=0;_<f;_++){let p=a(g[_],0),d=a(g[_+1],0);l.up(p,d,[d[0],d[1],m],[p[0],p[1],m],u(0))}},sheet(l,h,f,u,m=5,g=3){let _=(p,d)=>{let v=Lt(Lt(h[0][0],h[1][0],p),Lt(h[3][0],h[2][0],p),d),A=Lt(Lt(h[0][1],h[1][1],p),Lt(h[3][1],h[2][1],p),d),S=a(v,A),R=c(v,A);return[[S[0]+R[0]*f,S[1]+R[1]*f,S[2]+R[2]*f],R]};for(let p=0;p<m;p++)for(let d=0;d<g;d++){let v=_(p/m,d/g),A=_((p+1)/m,d/g),S=_((p+1)/m,(d+1)/g),R=_(p/m,(d+1)/g);Je(l,[v[0],A[0],S[0],R[0]],v[1],u,[v[1],A[1],S[1],R[1]])}}}}var vd=i=>t=>{for(let e=0;e<i.length-1;e++)if(t<=i[e+1][0])return Lt(i[e][1],i[e+1][1],mn((t-i[e][0])/(i[e+1][0]-i[e][0])));return i[i.length-1][1]};function ax(i,t){let e=new ke,n=new ke,s=new ke,r=new ke,o=new ke,a=new ke,c=new ke,l=Ys/2-.55,h=1.55,f=w=>pi+(1-w)*Js,u=w=>q(w),m=u("#15181d"),g=u("#33353b"),_=u("#0d141c"),p=u(i.rail),d=u("#50565f"),v=u("#9aa0a8"),A=i.k==="hood",S=i.k==="dual",R=[1,1,1],E=(w,et=-1)=>{let O=-l,W=u("#2b2e34");for(let[tt,G]of[[-1.4,0],[0,1.4]]){let T=tt<0?[tt,G]:[tt,G];Je(w,[[T[0],.95,O+(tt<0?.1:-.12)],[T[1],.95,O+(tt<0?-.12:.1)],[T[1],.28,O+(tt<0?-.3:.02)],[T[0],.28,O+(tt<0?.02:-.3)]],[0,0,-1],W);for(let z=0;z<4;z++){let K=(z+.5)/4,V=Lt(T[0],T[1],K),vt=O+(tt<0?Lt(.08,-.16,K):Lt(-.16,.08,K))-.06;w.box(Yt,V-.05,V+.05,.34,.9,vt-.03,vt,p)}}w.box(Yt,-1.45,1.45,.94,1.06,O-.02,O+.4,g),yc(w,O,-1,t)},x=(w,et,O,W,tt,G,T,z,K)=>{let V=f(T),vt=f(G);He(w,et,O+.004,W-.05,tt+.05,V-.05,vt+.05,Qt(d,.8)),He(w,et,O+.009,W,tt,V,vt,K?u("#33363B"):m);for(let H=0;H<z;H++)if(K){let rt=Lt(W,tt,(H+.5)/z),st=(tt-W)/z*.28;He(w,et,O+.02,rt-st,rt+st,V,vt,u("#85888C"))}else{let rt=Lt(V,vt,(H+.5)/z),st=(vt-V)/z*.28;He(w,et,O+.02,W,tt,rt-st,rt+st,u("#6d7279"))}};if(!A&&!S){let w=i.k==="aero",et=w?T=>1.77*Math.pow(mn((.7-T)/.7),1.9):vd([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),O=_d(l,h,f,et,w?1.15:.42,w?2.5:4.5),W=i.lou,tt=T=>T<.035?u("#A9ADB3"):u(W?T<.6?i.body:T<.69?i.s1:T<.74?i.body:i.low:T<.58?i.body:T<.66?i.s1:T<.72?i.s2:i.low),G=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];O.shell(e,G,t?22:12,tt,0);for(let T of[1,-1]){let z=(K,V)=>[T*K,V];O.sheet(n,[z(.05,.1),z(w?.74:.86,.1),z(w?.8:.9,.41),z(.05,.41)],.012,m),O.sheet(s,[z(.075,.12),z(w?.71:.83,.12),z(w?.77:.87,.39),z(.075,.39)],.022,_),O.sheet(n,[z(.3,.4),z(.33,.4),z(.5,.17),z(.48,.17)],.05,u("#20242b"),1,3),O.sheet(n,[z(.52,.6),z(.82,.6),z(.82,.7),z(.52,.7)],.015,m,3,2),O.sheet(r,[z(.69,.615),z(.79,.615),z(.79,.685),z(.69,.685)],.03,R,2,2),O.sheet(o,[z(.55,.615),z(.65,.615),z(.65,.685),z(.55,.685)],.03,R,2,2),O.sheet(n,[z(.3,.8),z(.9,.8),z(.9,.82),z(.3,.82)],.04,p,4,1)}O.sheet(n,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,m,4,2);for(let T of[-.2,.03])O.sheet(r,[[T,.48],[T+.17,.48],[T+.17,.56],[T,.56]],.03,R,2,2);for(let T of[1,-1]){let z=H=>-(l-H*Js),K=h;Cn(n,T,K+.004,(w?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([H,rt])=>[z(H),f(rt)]),d),Cn(s,T,K+.01,(w?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([H,rt])=>[z(H),f(rt)]),_);let V=z(.92),vt=z(.68);for(let H of[[V-.02,V],[vt,vt+.02]])He(n,T,K+.005,H[0]+.02-.02,H[1]+.01,f(.95),f(.09),d);He(n,T,K+.005,vt,V,f(.095),f(.085),d),He(s,T,K+.01,vt-.12-.46+0,vt-.12,f(.36),f(.14),_);for(let H of[vt+.09,V-.09-0])ii(n,T*(K+.06),H+(H===vt+.09,0),1.15,2.85,.02,5,p);for(let H of[.5,.78])n.box(Yt,...T>0?[1.2,1.6]:[-1.6,-1.2],H-.03,H,V,vt,u("#7C7F85"));if(W)for(let H of[1.6,2.05,2.5])x(n,T,K,z(H)+0,z(H)+1.05,.2,.51,t?7:4,0);else x(n,T,K,-5.4,-2.1,.17,.48,t?16:8,1),w||x(n,T,K,-1.55,-.75,.27,.39,4,0);He(n,T,K+.003,-l+3.2,0,f(.972),f(.96),d)}{let T=f(0);n.box(Yt,-.95,.95,T-.02,T+.1,-6.6,-3.6,u("#8D9197")),n.box(Yt,-.9,.9,T-.02,T+.22,-1.9,0,u("#7f848b")),n.box(Yt,-.03,.03,T+.42,T+.47,-5.2,0,u("#4C4F55"));for(let z of[-5,-3.2,-1.4])ii(n,0,z,T+.08,T+.43,.07,7,u("#7A3A2C"));zn(n,.35,.4,T+.1,-6.9,.07,6,v);for(let z of[-.45,-.2])n.box(Yt,z-.05,z+.05,T,T+.12,-8.2,-7.7,u("#c7ccd2"))}n.box(Yt,-1.3,1.3,.42,pi,-2.9,-1.7,u("#57534F")),n.box(Yt,-1.35,1.35,.36,pi,-1.4,0,u("#6A6561")),E(n),Je(e,[[-h,pi,-l+.3],[h,pi,-l+.3],[h,pi,0],[-h,pi,0]],[0,-1,0],m);for(let T of[e,n,s])Kh(T)}else{let w=u(i.body),et=u(i.deck),O=f(.86),W=(G,T,z,K,V=.95)=>{n.box(Yt,G-.02,G+.02,O+V-.04,O+V,T,z,p),n.box(Yt,G-.015,G+.015,O+V*.5,O+V*.5+.03,T,z,p);for(let vt=0;vt<=K;vt++){let H=Lt(T,z,vt/K);n.box(Yt,G-.02,G+.02,O,O+V,H-.02,H+.02,p)}},tt=(G,T,z,K,V,vt=1)=>{let rt=[[G,O],[G,Lt(O,T,.22)],[G,f(.6)],[G,f(.51)],[G,f(.36)],[G,f(.34)],[G,T-.28],[G-.084,T-.084],[G-.28,T],[0,T]].filter((st,yt,zt)=>!yt||st[1]>=zt[yt-1][1]);for(let st of[1,-1])for(let yt=0;yt<rt.length-1;yt++){let zt=rt[yt],at=rt[yt+1],Bt=[(at[1]-zt[1])*st,zt[0]-at[0],0],Xt=Math.hypot(Bt[0],Bt[1])||1;if(!(Xt<.001)&&(Je(e,[[st*zt[0],zt[1],z],[st*at[0],at[1],z],[st*at[0],at[1],K],[st*zt[0],zt[1],K]],Bt.map($t=>$t/Xt),V(1-((zt[1]+at[1])/2-pi)/Js)),vt))for(let[$t,Zt]of[[z,-1],[K,1]])Je(e,[[st*zt[0],zt[1],$t],[st*at[0],at[1],$t],[0,at[1],$t],[0,zt[1],$t]],[0,0,Zt],V(1-((zt[1]+at[1])/2-pi)/Js))}};e.box(Yt,-1.52,1.52,pi-.08,O,-l,l,et);for(let G of[1,-1])He(n,G,1.525,-l,l,O-.05,O-.02,u("#d9dce0"));zn(n,-1.2,1.2,.62,-1.1,.36,t?14:8,u("#4E4A48")),n.box(Yt,-1.2,1.2,.28,pi-.1,-1.1,1.1,u("#4E4A48")),zn(n,-1.2,1.2,.62,1.1,.36,t?14:8,u("#4E4A48"));for(let G of[1,-1])for(let T of[1,-1])for(let z=0;z<3;z++)n.box(Yt,...G>0?[1.25,1.56]:[-1.56,-1.25],.42+z*.24,.45+z*.24,T*(l-.45)-.28,T*(l-.45)+.28,p);{let G=new ke;E(G),Kh(G);for(let T of["p","n","c"])for(let z of G[T])n[T].push(z)}if(S){let G=st=>u(st<.34?i.body:st<.51?i.w:st<.64?i.ye:i.body),T=st=>u(st<.54?i.cab:st<.67?i.ye:i.body),z=-l+3.35,K=new ke,V=new ke,vt=new ke,H=_d(l-.12,1.5,f,vd([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);tt(1.18,f(.05),z,-z,G,0),H.shell(K,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],t?18:10,T,z),Je(K,[[-1.5,O,z],[1.5,O,z],[1.5,f(.03),z],[-1.5,f(.03),z]],[0,0,1],u(i.cab));for(let st of[1,-1]){let yt=(at,Bt)=>[st*at,Bt],zt=at=>-(l-at*Js);H.sheet(V,[yt(.05,.13),yt(.82,.13),yt(.86,.43),yt(.05,.43)],.012,m),H.sheet(vt,[yt(.08,.15),yt(.79,.15),yt(.83,.41),yt(.08,.41)],.022,_),H.sheet(V,[yt(.3,.42),yt(.33,.42),yt(.5,.2),yt(.48,.2)],.05,m,1,3),H.sheet(V,[yt(.5,.69),yt(.82,.69),yt(.82,.78),yt(.5,.78)],.015,m,3,2),H.sheet(r,[yt(.68,.7),yt(.8,.7),yt(.8,.77),yt(.68,.77)],.03,R,2,2),H.sheet(o,[yt(.53,.7),yt(.64,.7),yt(.64,.77),yt(.53,.77)],.03,R,2,2);for(let[at,Bt]of[[.4,.6],[.68,.92]])He(V,st,1.505,zt(Bt)-.04-0,zt(at)+.04-0,f(.44),f(.14),d),He(vt,st,1.512,zt(Bt),zt(at),f(.42),f(.16),_)}H.sheet(V,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,m,4,2);for(let st of[-.19,.03])H.sheet(r,[[st,.57],[st+.16,.57],[st+.16,.65],[st,.65]],.03,R,2,2);for(let[st,yt]of[[K,e],[V,n],[vt,s]]){Kh(st);for(let zt of["p","n","c"])for(let at of st[zt])yt[zt].push(at)}for(let st of[-1.46,1.46])W(st,z+.1,-z-.1,t?11:7);for(let st of[1,-1]){x(n,st,1.18,-z-3.6,-z-.4,.18,.72,t?16:8,1);for(let yt=0;yt<=6;yt++){let zt=Lt(z+.4,-z-4.1,yt/6);if(He(n,st,1.186,zt-.012,zt+.012,O,f(.14),d),yt<6&&t)for(let at=0;at<5;at++)He(n,st,1.187,zt+.25,zt+.95,f(.3+at*.04),f(.315+at*.04),Qt(w,.55))}}let rt=f(.05);for(let st of[-3.4,-1.9,3.6])ii(n,0,st,rt-.02,rt+.12,.55,t?14:8,Qt(w,.75),m);n.box(Yt,-.25,.25,rt,rt+.34,.3,1.2,u("#3E4046"))}else{let G=H=>u(H>=.36&&H<.6?i.band:i.body),T=-l+1.35,z=T+1.35,K=z+2.1,V=l-1.35;tt(1.05,f(.1),T,z+.1,G),tt(1.15,f(.07),K-.1,V,G);{let rt=f(-.03),st=f(.12);for(let yt of[1,-1]){for(let[zt,at]of[[.12,.36],[.36,.6],[.6,.86]])He(e,yt,1.5,z,K,f(at),f(zt),G((zt+at)/2));Je(e,[[yt*1.5,st,z],[yt*1.5,st,K],[yt*.9,rt,K],[yt*.9,rt,z]],[yt*.6,.8,0],Qt(w,.75));for(let[zt,at]of[[z+.18,z+.95],[z+1.12,z+1.9]])Cn(n,yt,1.5+.006,mi(zt-.06,at+.06,2.6,3.45,.08),u("#E8E4D8")),Cn(s,yt,1.5+.014,mi(zt,at,2.66,3.39,.06),_)}e.up([-.9,rt,z],[.9,rt,z],[.9,rt,K],[-.9,rt,K],Qt(w,.75));for(let[yt,zt]of[[z,-1],[K,1]]){for(let[at,Bt]of[[.12,.36],[.36,.6],[.6,.86]])Je(e,[[-1.5,f(Bt),yt],[1.5,f(Bt),yt],[1.5,f(at),yt],[-1.5,f(at),yt]],[0,0,zt],G((at+Bt)/2));Je(e,[[-1.5,st,yt],[1.5,st,yt],[.9,rt,yt],[-.9,rt,yt]],[0,0,zt],w);for(let at of[1,-1]){let Bt=($t,Zt)=>at>0?[$t,Zt]:[-Zt,-$t],Xt=zt*.012;for(let[$t,Zt,dt,Ut]of[[.03,u("#E8E4D8"),n,0],[0,_,s,zt*.008]]){let[F,P]=Bt(1.1-$t,1.42+$t);Je(dt,[[F,2.66-$t,yt+Xt+Ut],[P,2.66-$t,yt+Xt+Ut],[P,3.38+$t,yt+Xt+Ut],[F,3.38+$t,yt+Xt+Ut]],[0,0,zt],Zt)}}}}for(let[H,rt,st]of[[r,T,-1],[a,V,1]]){let yt=f(.16);n.box(Yt,-.34,.34,yt-.16,yt+.16,...st<0?[rt-.08,rt]:[rt,rt+.08],m);for(let zt of[-.16,.16])H.box(Yt,zt-.11,zt+.11,yt-.11,yt+.11,...st<0?[rt-.1,rt-.08]:[rt+.08,rt+.1],R)}for(let H of[-.75,.75])o.box(Yt,H-.08,H+.08,2,2.16,T-.04,T-.01,R);for(let H of[-1.46,1.46])W(H,K+.1,l-.1,t?9:6),W(H,-l+.1,z-.1,2);for(let H of[-l+.08,l-.08])for(let rt of[[-1.46,-.45],[.45,1.46]]){n.box(Yt,rt[0],rt[1],O+.91,O+.95,H-.02,H+.02,p);for(let st of rt)n.box(Yt,st-.02,st+.02,O,O+.95,H-.02,H+.02,p)}for(let H of[1,-1]){x(n,H,1.15,V-3,V-.4,.2,.7,t?13:7,1);for(let rt=0;rt<=7;rt++){let st=Lt(K+.3,V-3.4,rt/7);if(He(n,H,1.156,st-.012,st+.012,O,f(.18),d),rt<7&&t&&rt%2===0)for(let yt=0;yt<6;yt++)He(n,H,1.157,st+.2,st+.85,f(.26+yt*.045),f(.28+yt*.045),Qt(w,.5))}}let vt=f(.07);for(let H of[V-1,V-2.5])ii(n,0,H,vt-.02,vt+.1,.6,t?14:8,Qt(w,.75),m);n.box(Yt,-.2,.2,vt,vt+.32,.6,1.4,u("#3E4046")),n.box(Yt,-.5,.5,vt-.02,vt+.12,-1.6,-.4,Qt(w,.7))}}return{body:e,det:n,gls:s,lamp:r,tail:o,lampB:a,bg:[-l+3.75,l-3.75],elec:!A&&!S}}var so=1.75,eu=.54;function lx(i){let t=new ke,e=q("#4A4644"),n=q("#8a847e"),s=q("#1d1b1a"),r=i?12:6;for(let o of[1,-1]){let a=(c,l)=>o>0?[c,l]:[-l,-c];ua(t,...a(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],e),ua(t,...a(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],e),ua(t,...a(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],e);for(let c of[-so,0,so])t.box(Yt,...a(1.02,1.22),eu-.18,.78,c-.24,c+.24,q("#5d5854")),zn(t,...a(1.22,1.27),eu,c,.13,r,n,s);for(let c of[-so/2,so/2])for(let l=0;l<(i?4:2);l++)ii(t,o*1.14,c,.36+l*.09,.41+l*.09,.13,r,l%2?n:s);zn(t,...a(1.16,1.3),.86,-2.15,.12,r,q("#33302E")),zn(t,...a(1.16,1.3),.86,2.15,.12,r,q("#33302E"))}return t.box(Yt,-1.04,1.04,.5,.95,-2.3,2.3,s),t}function cx(i){let t=document.createElement("canvas");t.width=1024,t.height=96;let e=t.getContext("2d");e.fillStyle="#F4F1E4",e.fillRect(0,0,1024,96),e.strokeStyle="#B4272D",e.lineWidth=8,e.strokeRect(4,4,1016,88),e.fillStyle="#1B2A52",e.font="700 56px 'IBM Plex Sans',sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i.toUpperCase(),512,51,960);let n=new Wr(t);return n.colorSpace=Xn,n.anisotropy=8,n}var la=(()=>{let i=(1+Math.sqrt(5))/2;return{v:[[-1,i,0],[1,i,0],[-1,-i,0],[1,-i,0],[0,-1,i],[0,1,i],[0,-1,-i],[0,1,-i],[i,0,-1],[i,0,1],[-i,0,-1],[-i,0,1]].map(e=>{let n=Math.hypot(...e);return e.map(s=>s/n)}),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})();function js(i,t,e,n,s,r,o,a){let c=la.v.map(l=>{let h=.82+a()*.34;return[t+l[0]*s*h,e+l[1]*r*h,n+l[2]*s*h]});for(let[l,h,f]of la.f)i.tri(c[l],c[h],c[f],Qt(o,.82+(la.v[l][1]+la.v[h][1]+la.v[f][1])/3*.26))}function xc(i,t,e,n,s,r,o,a,c=0,l=0){for(let f=0;f<5;f++){let u=f/5*6.2832,m=(f+1)/5*6.2832;i.quad([t+Math.cos(m)*r,e,n+Math.sin(m)*r],[t+Math.cos(u)*r,e,n+Math.sin(u)*r],[t+c+Math.cos(u)*o,e+s,n+l+Math.sin(u)*o],[t+c+Math.cos(m)*o,e+s,n+l+Math.sin(m)*o],a)}}var ci=(i,t)=>i[t()*i.length|0];function hx(i,t,e,n,s,r,o,a){let c=Qt(q(ci(s.lf,o)),.85+o()*.35);if(r){let f=6.5+o()*5,u=(o()-.5)*2.6,m=(o()-.5)*2.6,g=a?6:8,_=o()*6,p=[t+u,e+f,n+m];xc(i,t,e,n,f,.2,.13,q("#8a7355"),u,m);for(let d=0;d<g;d++){let v=_+d/g*6.2832,A=Math.cos(v),S=Math.sin(v),R=2.6+o()*.9,E=[p[0]+A*R*.55,p[1]+.55,p[2]+S*R*.55],x=[p[0]+A*R,p[1]-.9-o()*.6,p[2]+S*R],w=.42,et=[E[0]-S*w,E[1]-.16,E[2]+A*w],O=[E[0]+S*w,E[1]-.16,E[2]-A*w],W=Qt(c,.6);i.tri(p,et,E,c),i.tri(p,E,O,c),i.tri(et,x,E,c),i.tri(E,x,O,c),i.tri(p,E,et,W),i.tri(p,O,E,W),i.tri(et,E,x,W),i.tri(E,O,x,W)}return}if(s.pine||s.pop){let f=o();if(f<s.pine){let u=8+o()*9,m=u*.2,g=Qt(q(s.lf[o()<.5?0:1]),.8+o()*.35),_=a?5:7;xc(i,t,e,n,u*.25,.25,.2,q("#5a4433"));for(let p=0;p<3;p++){let d=e+u*(.16+p*.25),v=d+u*.36,A=m*(1-p*.26);for(let S=0;S<_;S++){let R=S/_*6.2832,E=(S+1)/_*6.2832;i.tri([t+Math.cos(E)*A,d,n+Math.sin(E)*A],[t+Math.cos(R)*A,d,n+Math.sin(R)*A],[t,v,n],Qt(g,1+p*.1))}}return}if(f<s.pine+s.pop){let u=10+o()*7;xc(i,t,e,n,u*.4,.2,.14,q("#8d8573")),js(i,t,e+u*.55,n,u*.1,u*.46,Qt(q(s.lf[s.lf.length-1]),.9+o()*.25),o);return}}let l=.75+o()*.75,h=2.2*l;xc(i,t,e,n,h+.6,.22*l,.15*l,q("#6b5138")),js(i,t,e+h+1.5*l,n,2.3*l,1.9*l,c,o),a||js(i,t+(o()-.5)*2.2*l,e+h+2.5*l,n+(o()-.5)*2.2*l,1.5*l,1.3*l,Qt(c,1.12),o)}var ux=(i,t,e,n,s,r)=>js(i,t,e+.35,n,.9+r()*.8,.7+r()*.4,Qt(q(ci(s.lf,r)),.9),r),fx=["#efe6d2","#e8d3b4","#d9e2e0","#e9c9b4","#f2efe6","#cfd9c4","#e6dcc0"],dx=["#a6492f","#8f3f2c","#b55a38","#7d7468","#9a4a35"],px=["#d8d2c6","#c9cfd6","#e2d5c0","#b9c2cc","#dcc9b6","#cfc7bd","#a9b4c0"];function Mc(i,t,e,n,s,r,o,a,c){let l=[c,.8*c,.5*c],h=(f,u)=>Mn(t,e,f,u);n>0?i.quad(h(s,a),h(s,o),h(r,o),h(r,a),l):i.quad(h(s,o),h(s,a),h(r,a),h(r,o),l)}function mx(i,t,e,n){let s=5+n()*3.5,r=6+n()*4,o=3+n()*.8,a=n()<.3,c=a?o*1.9:o,l=q(ci(fx,n));i.box(e,-s/2,s/2,-1.5,c,-r/2,r/2,l),n()<.7?i.gable(e,-s/2-.5,s/2+.5,c,1.5+n()*.9,-r/2-.5,r/2+.5,q(ci(dx,n)),l):(i.box(e,-s/2-.2,s/2+.2,c,c+.35,-r/2-.2,r/2+.2,Qt(l,.86)),i.box(e,-s/2+.4,-s/2+1.7,c+.35,c+1.5,-.7,.7,q("#23272d")));for(let h=0;h<(a?2:1);h++)for(let f of[1,-1])for(let u of[-r*.27,r*.2])n()<.72&&Mc(t,e,f*(s/2+.03),f,h*o*.95+1,h*o*.95+2.1,u,u+1.1,1)}function gx(i,t,e,n){let s=11+n()*9,r=13+n()*13,o=3+(n()*n()*18|0),a=o*3.1,c=q(ci(px,n));i.box(e,-s/2,s/2,-2,a,-r/2,r/2,c,Qt(c,.8)),i.box(e,-s/2-.25,s/2+.25,a,a+.7,-r/2-.25,r/2+.25,Qt(c,.88)),i.box(e,-1.8,1.8,a+.7,a+3,-2,2,Qt(c,.92)),n()<.4&&i.box(e,-s/2-.4,s/2+.4,0,3,-r/2-.4,r/2+.4,q(ci(["#b5553a","#2f6f8f","#8a6a2f","#5d7a45"],n)));let l=Math.max(3,r/3.4|0),h=Math.max(2,s/3.6|0),f=()=>n()<.62?1:.22;for(let u=0;u<o;u++){let m=u*3.1+1;for(let g of[1,-1])for(let _=0;_<l;_++)if(n()<.78){let p=-r/2+(_+.22)*r/l;Mc(t,e,g*(s/2+.04),g,m,m+1.35,p,p+r/l*.56,f())}for(let g=0;g<h;g++)if(n()<.75){let _=-s/2+(g+.22)*s/h,p=_+s/h*.56,d=f(),v=[d,.8*d,.5*d],A=r/2+.04;t.quad(Mn(e,_,m,A),Mn(e,p,m,A),Mn(e,p,m+1.35,A),Mn(e,_,m+1.35,A),v),t.quad(Mn(e,p,m,-A),Mn(e,_,m,-A),Mn(e,_,m+1.35,-A),Mn(e,p,m+1.35,-A),v)}}}var _c=(i,t,e,n,s,r,o,a,c)=>{for(let l=0;l<a;l++){let h=l/a*6.2832,f=(l+1)/a*6.2832;i.tri(Mn(t,e+Math.cos(f)*s,r,n+Math.sin(f)*s),Mn(t,e+Math.cos(h)*s,r,n+Math.sin(h)*s),Mn(t,e,o,n),c)}},jh={cow(i,t,e,n){n=q(n||ci(["#efe9dc","#c9a27a","#6a4a34","#e6dccb"],e));let s=Qt(n,.8);i.box(t,-.32,.32,.75,1.4,-.95,.85,n);for(let o of[-.22,.22])for(let a of[-.8,.7])i.box(t,o-.08,o+.08,-.1,.78,a-.08,a+.08,s);let r=e()<.5;i.box(t,-.17,.17,r?.35:1.15,r?.75:1.6,-1.5,-.95,n);for(let o of[-.2,.2])i.box(t,o-.04,o+.04,r?.7:1.58,r?.95:1.85,-1.12,-1.02,s)},camel(i,t,e){let n=q("#b58a55"),s=Qt(n,.8);i.box(t,-.4,.4,1.5,2.3,-1.2,1.1,n),_c(i,t,0,0,.75,2.2,3.1,6,n);for(let r of[-.28,.28])for(let o of[-1,.9])i.box(t,r-.09,r+.09,-.1,1.6,o-.09,o+.09,s);i.box(t,-.16,.16,1.9,3.1,-1.75,-1.35,n),i.box(t,-.17,.17,2.9,3.25,-2.3,-1.4,n)},rock(i,t,e){let n=.7+e()*2.2;js(i,t.x,t.y+n*.2,t.z,n*(1+e()*.5),n*.75,Qt(q("#857d6e"),.85+e()*.3),e)},turbine(i,t,e){let n=q("#eef1f3"),s=62;for(let o=0;o<8;o++){let a=o/8*6.2832,c=(o+1)/8*6.2832,l=(h,f,u)=>Mn(t,Math.cos(h)*f,u,Math.sin(h)*f);i.quad(l(a,2,-2),l(a,1.1,s),l(c,1.1,s),l(c,2,-2),n)}i.box(t,-1.3,1.3,s-.4,s+2.2,-3.4,3,n);let r=e()*2;for(let o=0;o<3;o++){let a=r+o*2.0944,c=Math.cos(a),l=Math.sin(a),h=(f,u,m)=>Mn(t,c*f-l*u,s+1+l*f+c*u,m);for(let f of[-3.9,-3.6]){let u=[h(0,-1,f),h(9,-1.6,f),h(29,-.2,f),h(29,.2,f),h(0,1,f)];for(let m=1;m<4;m++)f<-3.7?i.tri(u[0],u[m+1],u[m],n):i.tri(u[0],u[m],u[m+1],n)}}},temple(i,t,e){let n=q(ci(["#f0e6d2","#e8b87a","#efe0c8"],e));i.box(t,-4,4,-1,.8,-5,5,Qt(n,.85)),i.box(t,-2.6,2.6,.8,4,-3.4,3.4,n);for(let s=0;s<6;s++){let r=2.5*(1-s*s*.024);i.box(t,-r,r,4+s*1.3,5.3+s*1.3,-r+.8,r+.8,Qt(n,s%2?.9:1))}i.box(t,-.35,.35,11.8,12.9,.45,1.15,q("#d8a52e")),i.box(t,-.05,.05,12.9,16,.75,.85,q("#8a6a3a")),i.box(t,.05,1.6,14.9,15.9,.78,.82,q("#e8731f"))},gopuram(i,t,e){let n=["#d9a55a","#4f9aa0","#c8604a","#e2c06a","#6a9a5a"];i.box(t,-7,7,-1,4.5,-4.6,4.6,q("#cbb594"));for(let s=0;s<7;s++){let r=6.2-s*.62,o=3.9-s*.36,a=4.5+s*2.3;i.box(t,-r,r,a,a+1.9,-o,o,q(n[s%5])),i.box(t,-r-.25,r+.25,a+1.9,a+2.3,-o-.25,o+.25,q("#efe2c6"))}i.box(t,-2.3,2.3,20.6,22.4,-1.2,1.2,q("#c8604a"));for(let s of[-1.6,-.5,.5,1.6])i.box(t,s-.14,s+.14,22.4,23.6,-.14,.14,q("#e0b23a"))},dome(i,t,e){let n=q("#f6f4ee"),s=(r,o,a)=>Mn(t,r,o,a);i.box(t,-7,7,-1,6,-7,7,n),i.box(t,-7.4,7.4,6,6.6,-7.4,7.4,Qt(n,.93));for(let[r,o,a]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){let c=s(r,6.6+a*.5,o),l=q(a>2?"#e5b73b":"#f6f4ee");js(i,c[0],c[1]+a*.35,c[2],a,a*.95,l,()=>.53),_c(i,t,r,o,a*.2,6.6+a*1.5,6.6+a*2.4,5,q("#d8a52e"))}i.box(t,11.9,12.1,-1,19,-.1,.1,q("#e8731f")),i.box(t,12.1,14,17,18.6,-.04,.04,q("#e8731f"))},church(i,t,e){let n=q("#f7f3ea");i.box(t,-4,4,-1,6,-8,8,n),i.gable(t,-4.5,4.5,6,3.2,-8.4,8.4,q("#b4502e"),n),i.box(t,-2,2,-1,12,-10.5,-7.5,n),_c(i,t,0,-9,2.7,12,17,4,q("#b4502e")),i.box(t,-.1,.1,16.8,19,-9.1,-8.9,n),i.box(t,-.65,.65,17.9,18.1,-9.1,-8.9,n)},taj(i,t){let e=q("#f6f1e7"),n=Qt(e,.9);i.box(t,-48,48,-2,6,-48,48,n),i.box(t,-28,28,6,30,-28,28,e);let s=28.1;for(let[o,a,c]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){let l=c>10&&o?17:6;i.box(t,o-a/2,o+a/2,l,c+6,-s,s,q("#a9a08f")),i.box(t,-s,s,l,c+6,o-a/2,o+a/2,q("#a9a08f"))}let r=(o,a,c,l,h)=>{let f=c*.92,u=l;for(let m=1;m<=8;m++){let g=m/8,_=c*(m<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((g-.25)/.75,2)))*1.04),p=l+c*2*g;for(let d=0;d<h;d++){let v=d/h*6.2832,A=(d+1)/h*6.2832,S=(E,x,w)=>Mn(t,o+Math.cos(E)*x,w,a+Math.sin(E)*x),R=E=>[Math.cos(E)*.8,.5,Math.sin(E)*.8];i.squad(S(v,f,u),S(v,_,p),S(A,_,p),S(A,f,u),R(v),R(v),R(A),R(A),e)}f=_,u=p}_c(i,t,o,a,c*.06,l+c*1.95,l+c*2.6,5,q("#c79a3a"))};i.box(t,-12,12,30,33,-12,12,e),r(0,0,13,33,20);for(let o of[-18,18])for(let a of[-18,18])r(o,a,5,30,10);for(let o of[-45,45])for(let a of[-45,45]){for(let c=0;c<8;c++){let l=c/8*6.2832,h=(c+1)/8*6.2832,f=(u,m,g)=>Mn(t,o+Math.cos(u)*m,g,a+Math.sin(u)*m);i.quad(f(l,2.6,6),f(l,1.9,44),f(h,1.9,44),f(h,2.6,6),e)}r(o,a,2.4,44,8)}}};function yd(i,t,e){let n=e(),s=q(ci(["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520"],e)),r=q("#15181c"),o=q("#27313d");if(n<.34){let a=q("#e9c21d"),c=q("#2c7a3a");i.box(t,-1.25,1.2,.35,1,-.62,.62,c),i.box(t,-1.2,.75,1,1.72,-.6,.6,a),i.box(t,.72,1.05,1.02,1.6,-.5,.5,o),i.box(t,-1,.5,1.12,1.6,-.62,.62,o);for(let[l,h]of[[-.8,.5],[-.8,-.5],[1,0]])i.box(t,l-.24,l+.24,0,.48,h-.07,h+.07,r)}else if(n<.8){i.box(t,-2,2,.35,.95,-.82,.82,s),i.box(t,-1.35,.95,.95,1.48,-.72,.72,o,s);for(let a of[-1.3,1.3])for(let c of[-.75,.75])i.box(t,a-.32,a+.32,0,.64,c-.1,c+.1,r)}else{i.box(t,-3.4,1.6,.8,2.7,-1.1,1.1,s),i.box(t,1.7,3.2,.6,2.4,-1.05,1.05,q("#d97a1e")),i.box(t,3.2,3.23,1.5,2.2,-.95,.95,o);for(let a of[-2.5,2.4])for(let c of[-.95,.95])i.box(t,a-.48,a+.48,0,.95,c-.14,c+.14,r)}}var hi=["#d8574a","#3f7fb8","#e0a63a","#5a9a5a","#f0ece2","#8a5aa0","#2f3e52","#d47aa0","#4aa7a0"],bi=["#8a5a3a","#a06c48","#6f4730"];function ca(i,t,e){let n=.92+e()*.14;i.box(t,-.17,.17,0,.82*n,-.11,.11,q(ci(["#2b3240","#3d3a36","#4a5568","#6a3a4a"],e))),i.box(t,-.23,.23,.8*n,1.42*n,-.14,.14,q(ci(hi,e))),i.box(t,-.11,.11,1.44*n,1.7*n,-.11,.11,q(ci(bi,e)),q("#1c1a1a")),e()<.4&&i.box(t,.3,.62,0,.6,-.16,.16,q(ci(["#2f4a6a","#7a3434","#333333"],e)))}function mr(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Wr(n);return s.colorSpace=Xn,s}var xx=()=>{let i=mr(256,256,t=>{let e=Qh(7);t.fillStyle="#8c857c",t.fillRect(0,0,256,256);for(let n=0;n<5200;n++){let s=90+e()*95|0;t.fillStyle=`rgb(${s+8},${s+3},${s-4})`,t.fillRect(e()*256,e()*256,2+e()*3,2+e()*3)}for(let n=0;n<4;n++){let s=n*64+18;t.fillStyle="rgba(30,26,22,.35)",t.fillRect(38,s-2,180,32),t.fillStyle="#bdb8ae",t.fillRect(40,s,176,26),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(40,s,176,4),t.fillStyle="#4c463f";for(let r of[74,170])t.fillRect(r-2,s+6,14,13)}});return i.wrapS=i.wrapT=Fr,i},_x=(i,t)=>mr(768,128,e=>{e.fillStyle="#d8d0be",e.fillRect(0,0,768,128),e.strokeStyle="#4a4438",e.lineWidth=6,e.strokeRect(8,8,752,112),e.fillStyle="#2b2720",e.textAlign="center",e.textBaseline="middle",fa(e,i.toUpperCase(),384,50,710,58),fa(e,t,384,98,600,32)}),vx=(i,t)=>mr(512,160,e=>{e.fillStyle="#f7c81e",e.fillRect(0,0,512,160),e.strokeStyle="#15130c",e.lineWidth=7,e.strokeRect(9,9,494,142),e.fillStyle="#15130c",e.textAlign="center",e.textBaseline="middle";let n=(s,r,o)=>{do e.font=`700 ${o}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`,o-=2;while(e.measureText(s).width>464&&o>16);e.fillText(s,256,r)};t&&t!==i?(n(t,52,52),n(i.toUpperCase(),112,44)):n(i.toUpperCase(),82,56)}),yx=()=>{let i=mr(64,64,t=>{let e=t.createLinearGradient(0,0,0,64);for(let[n,s]of[[0,"#4d86c9"],[.38,"#a9cbe8"],[.49,"#f4f8fb"],[.52,"#b9b49a"],[.62,"#77745c"],[1,"#3d3c34"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,64,64)});return i.mapping=Kr,i},bd='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif',fa=(i,t,e,n,s,r)=>{do i.font=`700 ${r}px ${bd}`,r-=2;while(i.measureText(t).width>s&&r>12);i.fillText(t,e,n)},Mx=(i,t)=>mr(448,128,e=>{e.fillStyle="#0a0c0f",e.fillRect(0,0,448,128),e.fillStyle="#ffab2e",e.textAlign="center",e.textBaseline="middle",t&&t!==i?(fa(e,t,224,40,420,52),fa(e,i.toUpperCase(),224,94,420,46)):fa(e,i.toUpperCase(),224,66,420,60)}),bx=i=>mr(1024,64,t=>{t.fillStyle=i,t.textAlign="center",t.textBaseline="middle",t.font=`700 46px ${bd}`,t.fillText("\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924   VANDE BHARAT",512,34)}),Sx=()=>mr(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),wx=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
.r3 canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab}.r3 canvas:active{cursor:grabbing}
.r3 button{font:inherit;color:inherit;border:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.r3 button:focus-visible,.r3 canvas:focus-visible{outline:2px solid #fff;outline-offset:2px}.r3 canvas:focus-visible{outline-offset:-4px}
.r3-p{position:absolute;background:rgba(9,14,32,.68);backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),0 8px 28px rgba(0,0,0,.24)}
.r3-t{left:calc(14px + env(safe-area-inset-left));top:calc(14px + env(safe-area-inset-top));display:flex;align-items:center;gap:4px;border-radius:16px;padding:4px 16px 4px 4px;max-width:calc(100% - 270px)}
.r3 .r3-i{display:inline-grid;place-items:center;flex:none;width:44px;height:44px;border-radius:12px;background:transparent}.r3 .r3-i:hover{background:rgba(255,255,255,.12)}
.r3 svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.r3-t div{min-width:0}.r3-t b,.r3-t small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.r3-t b{font-size:14px;font-weight:700}.r3-t small{font-size:12px;color:rgba(255,255,255,.8)}
.r3-d{display:flex;gap:2px;right:calc(14px + env(safe-area-inset-right));top:calc(14px + env(safe-area-inset-top));border-radius:16px;padding:4px}.r3 .r3-d button{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 12px;border-radius:12px;background:transparent;font-weight:600}.r3 .r3-d button:hover,.r3 .r3-d button[aria-pressed=true]{background:rgba(255,255,255,.14)}
.r3-b{left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(860px,calc(100% - 28px));box-sizing:border-box;border-radius:18px;padding:9px 6px 6px 16px;display:flex;align-items:center;gap:18px;overflow:hidden}
.r3-v{flex:none;min-width:92px;display:flex;align-items:baseline;gap:5px}.r3-v b{font-size:28px;line-height:1;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-.02em}.r3-v small{font-size:13px;color:rgba(255,255,255,.8)}
.r3-n{flex:1;min-width:0}.r3-n small{display:block;font-size:12px;line-height:1.35;color:rgba(255,255,255,.8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.r3-n b{display:block;font-size:15px;font-weight:700;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.r3-g{position:absolute;left:0;right:0;top:0;height:4px;background:rgba(255,255,255,.2)}.r3-g i{position:absolute;left:0;top:0;bottom:0;background:#ffc94d}.r3-g u{position:absolute;top:0;width:2px;height:4px;margin-left:-1px;background:rgba(255,255,255,.75)}
.r3-c{flex:none;display:grid;grid-template-columns:repeat(5,66px);gap:2px}.r3 .r3-c button{min-height:44px;padding:0;border-radius:12px;background:transparent;font-weight:600;font-size:13px;color:rgba(255,255,255,.88)}.r3 .r3-c button:hover{background:rgba(255,255,255,.1)}.r3 .r3-c button[aria-pressed=true]{background:#fff;color:#10172e}
.r3-x{right:calc(14px + env(safe-area-inset-right));top:calc(74px + env(safe-area-inset-top));width:290px;max-width:calc(100% - 28px);box-sizing:border-box;border-radius:16px;padding:12px 14px;font-size:13px;font-variant-numeric:tabular-nums}.r3-x[hidden]{display:none}.r3-x p{margin:0 0 8px;line-height:1.4;color:#ffd88a;font-weight:600}.r3-x p:empty{display:none}
.r3-k{display:flex;align-items:center;gap:10px;margin-bottom:8px;color:rgba(255,255,255,.88)}.r3-k span{flex:1}.r3-k div{text-align:right}.r3-k small{display:block;font-size:12px;color:rgba(255,255,255,.8)}.r3-k b{font-size:16px}
.r3 .r3-m{flex:none;width:58px;height:32px;stroke-width:9;stroke:rgba(255,255,255,.22)}.r3 .r3-m [data-g]{stroke:#ffd88a}.r3 .r3-m line{stroke:#fff;stroke-width:4;transform-origin:60px 60px}.r3 .r3-m circle{fill:#fff;stroke:none}
.r3-e{display:flex;justify-content:space-between;gap:12px;margin-top:2px;color:rgba(255,255,255,.88)}.r3-e span:empty{display:none}
.r3 .r3-x button{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:44px;margin-top:10px;padding:0 12px;border-radius:12px;background:rgba(255,255,255,.1);font-weight:600;font-size:13px}.r3 .r3-x button:hover{background:rgba(255,255,255,.18)}.r3-x button svg{width:16px;height:16px}
.r3-p{transition:opacity .2s,visibility .2s}.r3.z .r3-p{opacity:0;visibility:hidden}
.r3-h{position:absolute;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 14px;border-radius:12px;background:rgba(9,14,32,.68);font-size:13px;font-weight:600;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .3s}.r3-h.y{opacity:1}
.r3-l{position:absolute;inset:0;display:grid;place-items:center;background:#0b1026;transition:opacity .45s;font-weight:600}.r3-l.x{opacity:0;pointer-events:none}
@media (max-width:700px){.r3-b{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 14px;padding:11px 6px 6px}.r3-v{min-width:84px;padding-left:8px}.r3-v b{font-size:26px}.r3-c{grid-column:1/-1;grid-template-columns:repeat(5,1fr)}.r3-n{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:baseline;gap:10px;padding-right:8px}.r3-n small{flex:none}.r3-t{max-width:calc(100% - 138px);box-sizing:border-box}.r3-d span{display:none}.r3 .r3-d button{padding:0;width:44px;justify-content:center}}
@media (max-height:480px){.r3-x{top:calc(70px + env(safe-area-inset-top));padding:8px 12px}.r3-x .r3-k{display:none}.r3 .r3-x button{margin-top:6px}}
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`,Ax='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',Tx='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',Ex='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',Cx=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function rM(i){let t=i.get(),e=i.q,n=document.createElement("div");n.className="r3",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","3D ride: "+t.name),n.innerHTML=`<style>${wx}</style><canvas tabindex="0" role="img" aria-label="3D view of the train. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${Cx(t.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${["Chase","Front","Side","Aerial","Orbit"].map((I,y)=>`<button type="button" data-c="${y}" aria-pressed="${!y}">${I}</button>`).join("")}</div></div>
   <div class="r3-h" aria-hidden="true">${e.phone?"Tap":"Click"} again to show the controls</div>
   <div class="r3-l" role="status">Building the line\u2026</div>`,document.body.appendChild(n);let s=I=>n.querySelector(I),r=s("canvas"),o;try{o=new fc({canvas:r,antialias:!e.saver,powerPreference:e.saver?"low-power":"default"})}catch(I){throw n.remove(),I}let a=i.metro?10.4:0,c=i.metro?62:130,l=i.unit?rx(i.unit):null;l&&(l.c=i.unit.c);let h=e.saver?.35:e.phone?.65:1,f=e.saver?720:1200,u=e.saver?360:600;o.outputColorSpace=Xn,o.shadowMap.enabled=!e.saver,o.shadowMap.type=lr;let m=new Lo,g=new Kn(50,1,.3,4200);m.fog=new Po("#bcd3e6",220,e.saver?680:1080);let _=new Ho("#dcebff","#8b8468",1.5),p=new Zo("#fff2dc",2.6),d=new qo("#fff3d6",0,220,.27,1,1);if(m.add(_,p,p.target,d,d.target),!e.saver){let I=e.phone?1024:2048;p.castShadow=!0,p.shadow.mapSize.set(I,I),p.shadow.bias=-6e-4,p.shadow.normalBias=.06,p.shadow.camera.near=10,p.shadow.camera.far=700}let v={top:{value:new Fe},hor:{value:new Fe},sunC:{value:new Fe},sd:{value:new gt(0,1,0)},md:{value:new gt(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}},A=new pn(new Go(3800,32,20),new Pi({uniforms:v,side:qn,depthWrite:!1,fog:!1,defines:e.saver?{}:{CL:1},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));A.renderOrder=-10,A.frustumCulled=!1,m.add(A);let S=(()=>{let I=Qh(11),y=[];for(let D=0;D<900;D++){let Ot=I()*6.2832,St=.06+I()*.94,Ht=Math.sqrt(1-St*St);y.push(Math.cos(Ot)*Ht*3600,St*3600,Math.sin(Ot)*Ht*3600)}let N=new Nn;N.setAttribute("position",new on(y,3));let j=new Hr(N,new ar({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));return j.renderOrder=-9,j.frustumCulled=!1,j})();m.add(S);let R=(()=>{let I=new Nn,y=180,N=[],j=[];for(let Ot=0;Ot<=y;Ot++){let St=Ot/y*6.2832;if(N.push(Math.sin(St)*1500,-1,Math.cos(St)*1500,Math.sin(St)*1500,.2+eo(Math.cos(St)*5+20,Math.sin(St)*5+20),Math.cos(St)*1500),Ot<y){let Ht=Ot*2;j.push(Ht,Ht+1,Ht+2,Ht+1,Ht+3,Ht+2)}}I.setAttribute("position",new on(N,3)),I.setIndex(j);let D=new pn(I,new jn({color:"#88aaaa",fog:!1,side:fi,depthWrite:!1}));return D.frustumCulled=!1,D.renderOrder=-8,D})(),E=(()=>{let I=R.geometry.attributes.position.array,y=[],N=[],j=180;for(let St=0;St<=j;St++){let Ht=I[St*6],ct=I[St*6+2],pe=I[St*6+4],kt=.6+.07*As(St*1.3,5);if(y.push(Ht*.999,Math.min(pe,kt),ct*.999,Ht*.999,Math.max(pe,kt*0+Math.min(pe,kt)),ct*.999),St<j){let Jt=St*2;N.push(Jt,Jt+1,Jt+2,Jt+1,Jt+3,Jt+2)}}let D=new Nn;D.setAttribute("position",new on(y,3)),D.setIndex(N);let Ot=new pn(D,new jn({color:"#ffffff",fog:!1,side:fi,depthWrite:!1}));return Ot.frustumCulled=!1,Ot.renderOrder=-7,Ot.visible=!1,Ot})();m.add(R,E);let x=xx(),w=Sx(),et=new ss({vertexColors:!0}),O=new jn({vertexColors:!0}),W=new ss({map:x}),tt=new Vr({color:"#3a4048"}),G=new zs({vertexColors:!0,roughness:.42,metalness:.08}),T=new jn({vertexColors:!0,transparent:!0,blending:Ws,depthWrite:!1,fog:!1}),z=new zs({vertexColors:!0,roughness:.07,metalness:.35}),K=new jn({color:"#ffffff"}),V=new jn({color:"#4a1a1c"}),vt=new ar({map:w,color:"#ffe3a8",size:5,transparent:!0,blending:Ws,depthWrite:!1}),H=new jn({color:"#ffca7a",transparent:!0,opacity:0,blending:Ws,depthWrite:!1}),rt=new jn({color:"#ffffff"}),st=new jn({vertexColors:!0,side:fi}),yt=new jn({color:"#ff3333"}),zt=[];if(x.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),!e.saver){let I=yx();G.envMap=z.envMap=I,G.roughness=.34}let at="",Bt="",Xt=1e3,$t=[],Zt=[],dt=[],Ut=[],F=[],P=[],k=0;function J(){Bt=t.key,ao=-1,An={i:-1,ti:-1e3,T:0},Xt=1e3*Math.min(1,150/(t.tot/Math.max(.01,t.Lh||1))),$t=t.st.map(N=>({s:N[2]*Xt,en:N[0],mr:N[1]})),Zt=t.rg.map(N=>[N[0]*Xt,ls[Q1[N[1]]||N[1]]||ls.plains]);let I=N=>$t.reduce((j,D)=>Math.abs(D.s-N)<Math.abs(j-N)?D.s:j,-1e9),y=N=>{let j=I((N[0]+N[1])/2);return j<N[0]+(N[1]-N[0])/2?N[0]=Math.max(N[0],j+c+190):N[1]=Math.min(N[1],j-c-190),N};Ut=(t.tn||[]).map(N=>{let j=(N[0]+N[1])/2*Xt,D=Math.max(170,(N[1]-N[0])*Xt);return y([j-D/2,j+D/2,N[2],N[1]-N[0]])}).filter(N=>N[1]-N[0]>120),dt=(t.br||[]).map(N=>{let j=N[3]||"",D=j&&j!=="Chenab Bridge",Ot=N[2]?j?D?"v":"a":"r":"m",St=Ot==="m"?mn(N[1]*2e3,24,60):D?N[1]*2e3:mn(N[1]*1e3,160,900);return y([N[0]*Xt-St/2,N[0]*Xt+St/2,{m:5,r:15,v:j==="Panval viaduct"?60:38,a:130}[Ot],Ot,j,Ot==="m"?14:Ot==="r"?70:Ot==="v"?90:220])}).filter(N=>N[1]-N[0]>20&&!Ut.some(j=>j[1]>N[0]-N[5]-30&&j[0]<N[1]+N[5]+30)).sort((N,j)=>N[0]-j[0]),F=(t.gt||[]).map(N=>N*Xt).filter(N=>Math.abs(I(N)-N)>c+120&&!Ut.some(j=>N>j[0]-90&&N<j[1]+90)&&!dt.some(j=>N>j[0]-j[5]-30&&N<j[1]+j[5]+30)),t.rg.forEach((N,j)=>{let D=N[0]*Xt,Ot=(j+1<t.rg.length?t.rg[j+1][0]:t.tot)*Xt;if(!(Ot-D<500)){if(N[1]==="subsea"){let St=y([D+150,Ot-150,"Undersea tunnel",(Ot-D)/Xt]);St[1]-St[0]>200&&Ut.push(St)}else if(N[1]==="ocean"){let St=y([D+120,Ot-120,15,"o","Sea bridge",90]);St[1]-St[0]>200&&(dt=dt.filter(Ht=>Ht[1]<St[0]-160||Ht[0]>St[1]+160),dt.push(St),F=F.filter(Ht=>Ht<St[0]-150||Ht>St[1]+150))}}}),Ut=Ut.filter(N=>!dt.some(j=>j[3]==="o"&&N[1]>j[0]-140&&N[0]<j[1]+140)),P=[],ht=null,t.st.forEach((N,j)=>{N[0]==="Agra"&&P.push([N[2]*Xt+700,-330,"taj"],[N[2]*Xt-900,-330,"taj"])}),k=un(t.st.length,Math.round(t.tot*10))*1e6|0;{let N=t.st[t.st.length-1];K.map&&K.map.dispose(),K.map=Mx(N[0],N[1]),K.needsUpdate=!0}s("[data-tk]").innerHTML=t.st.slice(1,-1).map(N=>`<u style="left:${(N[2]/t.tot*100).toFixed(2)}%"></u>`).join(""),at=t.st[0][0]+" \u2192 "+t.st[t.st.length-1][0],s("[data-rt]").textContent=at}let xt=I=>{let y=0;for(;y<Zt.length-1&&Zt[y+1][0]<=I;)y++;let N=Zt[y][1],j=Zt[y+1],D=Zt[y-1],Ot=280;return j&&j[0]-I<Ot?[N,j[1],.5*(1-(j[0]-I)/Ot)]:D&&I-Zt[y][0]<Ot?[N,D[1],.5*(1-(I-Zt[y][0])/Ot)]:[N,N,0]},Q=(I,y)=>Lt(I[0][y],I[1][y],I[2]),ht=null,ut=[],$=[],lt=[],Mt=I=>{let y=Math.floor(I/100);if(y!==ht){ht=y;let N=y*100-240,j=N+580;ut=Ut.filter(D=>D[1]>N&&D[0]<j),$=dt.filter(D=>D[1]+D[5]>N&&D[0]-D[5]<j),lt=F.filter(D=>D>N&&D<j)}},nt=I=>{Mt(I);let y=0;for(let N of $)y=Math.max(y,xn(N[0]-N[5],N[0]+N[5]*.12,I)*(1-xn(N[1]-N[5]*.12,N[1]+N[5],I)));return y},bt=(I,y=0)=>{for(let N of Ut)if(I>N[0]-y&&I<N[1]+y)return N;return null},L=(I,y)=>{let N=1-Math.abs(2*As(I,y)-1),j=1-Math.abs(2*As(I*2.1+9,y*2.1+4)-1);return Math.pow(N*.68+j*.32,1.6)};function Dt(I,y,N){N=N||xt(I),Mt(I);let j=Math.abs(y),D=Q(N,"r"),Ot=Q(N,"l"),St=Q(N,"sea"),Ht=Q(N,"mt"),ct=Q(N,"tc"),pe=Q(N,"lag"),kt=-.9-a;if(y>13?kt+=xn(13,D>40?190:130,y)*D*(.25+1.1*eo(I/210,y/170+3)):y<-31&&(kt+=xn(31,Ot<0?170:150,j)*Ot*(.25+1.1*eo(I/230+40,y/180))),j>330&&(kt+=xn(330,820,j)*Q(N,"far")*eo(I/420+9,y/400)*(y>0?1-St:1)),Ht&&j>95&&(kt+=xn(95,560,j)*Ht*L(I/560+(y<0?31:0),y/430+(y<0?17:0))*(y>0?1-St:1)),ct&&kt>12){let Jt=kt/42,ue=Math.floor(Jt);kt=Lt(kt,(ue+xn(.45,.95,Jt-ue))*42,ct)}if(St&&y>32&&(kt=Lt(kt,-6-a,xn(34,60+14*As(I/70,5),y)*St)),pe&&y<-36&&(kt=Lt(kt,-4.5-a,xn(38,52+10*As(I/60,8),j)*(1-xn(150,175+30*As(I/90,3),j))*pe)),!(St>.3&&y>30))for(let Jt of lt){let ue=(1-xn(7,34,Math.abs(I-Jt)))*(1-xn(70,170,j));ue&&(kt=Lt(kt,-.9-a,ue))}if($.length){let Jt=nt(I);if(Jt){let ue=15,ye=0;for(let me of $)I>me[0]-me[5]&&I<me[1]+me[5]&&(ue=me[2],ye=me[3]==="o");kt=Lt(kt,-ue+(j>300&&!ye?6:0)+(ue>20?j*.12*(.4+eo(I/90,y/90)):0),Jt)}}for(let Jt of ut){let ue=Math.max(Jt[0]-I,I-Jt[1]);if(ue>130)continue;let ye=1-.55*xn(60,330,j),me=ue<=0?17+Math.min(70,-ue*.3)*(.45+eo(I/90,y/90)):17,Le=ue<=0?1:1-xn(0,130,ue),rn=Lt(kt,Math.max(kt,me*ye),Le);kt=ue<=0?rn:y<-6.4?Lt(kt,rn,mn((-6.4-y)/7.6)):y>11.2?Lt(kt,rn,mn((y-11.2)/6.8)):kt}return kt}let ce=new Map;function it(I,y,N,j){let D=ha(y),Ot=Math.hypot(1,D);return[pr(y)-I.cx+N/Ot,j,-(y-I.s0)+N*D/Ot]}function pt(I,y,N,j,D=0){let Ot=it(I,y,N,j),St=Math.atan2(ha(y),1)+D;return{x:Ot[0],y:Ot[1],z:Ot[2],rx:Math.cos(St),rz:Math.sin(St)}}function Ft(I,y,N,j,D,Ot,St,Ht=15){let ct=Math.max(1,Math.ceil((j-N)/Ht));for(let pe=0;pe<ct;pe++){let kt=Lt(N,j,pe/ct),Jt=Lt(N,j,(pe+1)/ct);I.quad(it(y,Jt,...D),it(y,Jt,...Ot),it(y,kt,...Ot),it(y,kt,...D),St)}}let re=q("#8d959e");function Te(I){let y={i:I,s0:I*Un,cx:pr(I*Un),g:new ui,own:[]},N=y.s0,j=N+Un,D=new ke,Ot=new ke,St=[],Ht=[],ct=Qh(k+I*7919),pe=xt(N+Un/2),kt=ct()<pe[2]?pe[1]:pe[0],Jt=$t.filter(U=>U.s+c+60>N&&U.s-c-60<j),ue=U=>(y.own.push(U),U),ye=q("#e2cf9c"),me=q("#7d7866"),Le=q("#6b5f52"),rn=q("#f3f7fb"),Sn=q("#8d8560"),Gn=[];for(let U=0;U<=ti;U++)Gn.push(N+Un*U/ti);let ho=Ut.filter(U=>U[1]>N-40&&U[0]<j+40);for(let U of ho)for(let Pt of[U[0],U[1]])Pt>N+.1&&Pt<j-.1&&Gn.push(Pt-.002,Pt+.002);Gn.sort((U,Pt)=>U-Pt);let Ji=Gn.map(U=>{let Pt=xt(U);return no.map(It=>it(y,U,It,Dt(U,It,Pt)))});for(let U=0;U<Gn.length-1;U++){if(Gn[U+1]-Gn[U]<.01)continue;let Pt=(Gn[U]+Gn[U+1])/2,It=Gn[U+1]-Gn[U],jt=Math.min(ti-1,Math.floor((Pt-N)/Un*ti)),ge=xt(Pt),Me=nt(Pt),mt=Me>.15&&$.some(ot=>ot[2]>20&&Pt>ot[0]-ot[5]&&Pt<ot[1]+ot[5]),Ct=Q(ge,"sea"),Wt=Q(ge,"lag");for(let ot=0;ot<no.length-1;ot++){let le=(no[ot]+no[ot+1])/2,qt=Ji[U][ot],Ce=Ji[U][ot+1],Ne=Ji[U+1][ot+1],fe=Ji[U+1][ot],Vt=un(I*ti+jt,ot+50)<ge[2]?ge[1]:ge[0],ne=Vt.fld&&Math.abs(le)>28&&un(Math.floor(Pt/45),ot*3+1)<Vt.fld?un(Math.floor(Pt/60),ot+9):un(I*ti+jt,ot),Se=(qt[1]+Ce[1]+Ne[1]+fe[1])/4,Ie=Math.max(Math.abs(qt[1]-Ce[1])/(no[ot+1]-no[ot]),Math.abs(qt[1]-fe[1])/It),Oe=Qt(q(Vt.g[ne*Vt.g.length|0]),.93+un(I*ti+jt,ot+7)*.14);(!Vt.fld||Vt.mt>300)&&(Oe=li(Oe,q(Vt.g[0]),.82)),Ct>.5&&le>28&&Se<-1.3-a?Oe=Qt(ye,.95+un(jt,ot)*.08):Wt>.5&&le<-30&&Se<-2-a||Me>.15&&!mt?Oe=Sn:Ie>.95?Oe=li(Vt.mt>200||Vt.tc?Le:me,Oe,.15+un(jt+I*ti,ot)*.35):le>-14&&le<18&&Se<2&&(Oe=Qt(Oe,.9)),Vt.sn&&Se>Vt.sn*(.8+.4*un(I*ti+jt,ot+3))&&(Oe=Ie>1.3?li(Oe,rn,.45):Qt(rn,.93+un(jt,ot)*.07)),D.up(qt,Ce,Ne,fe,Oe)}}if(Q(pe,"sea")>.05){for(let U=0;U<ti;U++)for(let[Pt,It]of[[38,80],[80,200],[200,420],[420,900]]){let jt=N+Un*U/ti,ge=jt+Un/ti;D.up(it(y,jt,Pt,-2.5-a),it(y,jt,It,-2.5-a),it(y,ge,It,-2.5-a),it(y,ge,Pt,-2.5-a),Qt(q(Pt<50?"#58b3b4":Pt<120?"#2f93a8":"#1f7596"),.94+un(I*ti+U,Pt)*.13))}if(ct()<.45){let U=pt(y,N+ct()*Un,170+ct()*260,-2.5-a,ct()*6),Pt=[Mn(U,0,1.2,-2.5),Mn(U,0,1.2,3),Mn(U,0,8,0)],It=q("#f5f0e4");D.box(U,-1.1,1.1,0,1,-4,4,q(ci(["#b8433a","#2f5f8f","#e0a63a"],ct))),D.tri(Pt[0],Pt[1],Pt[2],It),D.tri(Pt[1],Pt[0],Pt[2],It)}}if(Q(pe,"vr")&&(I%7+7)%7===3){let U=pt(y,N+40,330,-2.5-a),Pt=q("#6e6157");for(let jt=0;jt<7;jt++){let ge=Mn(U,(ct()-.5)*70,0,(ct()-.5)*60);js(D,ge[0],ge[1],ge[2],16+ct()*12,6+ct()*4,Pt,ct)}jh.temple(D,{...U,y:U.y+7},ct);let It={...Mn(U,30,0,10)};D.box(U,24,34,0,14,-5,5,q("#9a8f82")),D.box(U,27,31,14,38,-2,2,q("#8e8070"));{let jt=Mn(U,29,40,0);js(D,...jt,2.2,2.6,q("#8e8070"),ct)}}if(Q(pe,"lag")>.05){for(let U=0;U<ti;U+=2){let Pt=N+Un*U/ti,It=Pt+Un/ti*2;D.up(it(y,Pt,-230,-2.1-a),it(y,Pt,-34,-2.1-a),it(y,It,-34,-2.1-a),it(y,It,-230,-2.1-a),Qt(q("#5d9a96"),.94+un(I,U)*.12))}if(ct()<.35){let U=pt(y,N+ct()*Un,-80-ct()*50,-2.1-a,ct()*.6),Pt=q("#8a6a45");D.box(U,-2,2,0,1,-8,8,q("#4a3524")),D.box(U,-1.7,1.7,1,2.6,-5.5,6,Pt),D.gable(U,-2.1,2.1,2.6,1,-6,6.5,q("#b08d5c"),Pt)}}for(let U of dt){let Pt=U[5],It=U[2],jt=U[3],ge=Math.max(U[0]-Pt,N),Me=Math.min(U[1]+Pt,j);if(Me<=ge)continue;if(It<20)for(let[qt,Ce]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])D.up(it(y,ge,qt,-It*.8),it(y,ge,Ce,-It*.8),it(y,Me,Ce,-It*.8),it(y,Me,qt,-It*.8),Qt(q("#3f86a0"),.95+un(I,qt)*.1));else{let qt=(U[0]+U[1])/2,Ce=Math.min(16,(U[1]-U[0])*.16);for(let Ne=0;Ne<2;Ne++){let fe=Math.max(ge,qt-Ce+Ne*Ce),Vt=Math.min(Me,qt+Ne*Ce);if(Vt>fe)for(let[ne,Se]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])D.up(it(y,fe,ne,-It+Math.max(Math.abs(ne),0)*.11+1.4),it(y,fe,Se,-It+Math.abs(Se)*.11+1.4),it(y,Vt,Se,-It+Math.abs(Se)*.11+1.4),it(y,Vt,ne,-It+Math.abs(ne)*.11+1.4),Qt(q("#6fa9b4"),.95+Ne*.06))}}if(a)continue;let mt=jt==="m"?4:30,Ct=Math.max(U[0]-mt,N),Wt=Math.min(U[1]+mt,j),ot=q(jt==="a"?"#8f9aa4":"#6f7c8a"),le=q("#bdb6a8");if(!(Wt<=Ct))if(jt==="v"){let qt=(Ce,Ne,fe,Vt,ne)=>{Ft(D,y,Ct,Wt,[Ne,fe],[Ne,Vt],ne),Ft(D,y,Ct,Wt,[Ce,Vt],[Ce,fe],ne),Ft(D,y,Ct,Wt,[Ne,Vt],[Ce,Vt],Qt(ne,1.08))};if(qt(-3.6,-3.3,-1.1,.5,le),qt(8,8.3,-1.1,.5,le),Ft(D,y,Ct,Wt,[8,-.95],[-3.3,-.95],Qt(le,.8)),U[2]>50){Ft(D,y,Ct,Wt,[8.3,-3.4],[8.3,-1.1],le),Ft(D,y,Ct,Wt,[-3.6,-1.1],[-3.6,-3.4],le),Ft(D,y,Ct,Wt,[-3.6,-3.4],[8.3,-3.4],Qt(le,.7));for(let Ce=Math.ceil((Ct-U[0])/40)*40+U[0];Ce<Wt;Ce+=40){let Ne=Dt(Ce,2,0);if(Ne>-6)continue;let fe=pt(y,Ce,2.35,0);for(let Vt=0;Vt<4;Vt++){let ne=Lt(Ne-2,-3.4,Vt/4),Se=Lt(Ne-2,-3.4,(Vt+1)/4),Ie=3.6-Vt*.45;D.box(fe,-Ie,Ie,ne,Se,-Ie*.55,Ie*.55,le)}}}else for(let fe=Math.floor((Ct-U[0])/16)*16+U[0];fe<Wt;fe+=16)for(let Vt=0;Vt<8;Vt++){let ne=fe+16*Vt/8,Se=fe+16*(Vt+1)/8;if(ne<Ct-.01||ne>=Wt)continue;let Ie=vn=>{let ri=mn((vn*16-8)/6.4,-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-ri*ri))},Oe=Math.min(Dt(ne,0),Dt(Se,0))-2,Be=Vt===0||Vt===7,Ye=Be?Math.min(Oe,-4):Ie(Vt/8),De=Be?Math.min(Oe,-4):Ie((Vt+1)/8),je=Qt(q("#8d7f6d"),.92+un(Math.round(ne),Vt)*.14);if(D.quad(it(y,ne,8.3,Ye),it(y,Se,8.3,De),it(y,Se,8.3,-1.1),it(y,ne,8.3,-1.1),je),D.quad(it(y,Se,-3.6,De),it(y,ne,-3.6,Ye),it(y,ne,-3.6,-1.1),it(y,Se,-3.6,-1.1),je),!Be)D.quad(it(y,ne,-3.6,Ye),it(y,Se,-3.6,De),it(y,Se,8.3,De),it(y,ne,8.3,Ye),Qt(je,.75));else{let vn=Vt?ne:Se,ri=Vt?1:-1,dn=[it(y,vn,-3.6,Oe),it(y,vn,8.3,Oe),it(y,vn,8.3,Ie(Vt?Vt/8:1/8)),it(y,vn,-3.6,Ie(Vt?Vt/8:1/8))];D.quad(...Vt?dn:dn.reverse(),Qt(je,.8))}}}else{for(let qt of[0,4.7])Ft(D,y,Ct,Wt,[qt+2,-2.6],[qt+2,-.3],ot),Ft(D,y,Ct,Wt,[qt-2,-.3],[qt-2,-2.6],ot),Ft(D,y,Ct,Wt,[qt-2,-2.6],[qt+2,-2.6],ot);for(let qt of[-2.6,7.3])Ft(D,y,Ct,Wt,[qt+.06,.75],[qt-.06,.75],q("#c7ced6")),Ft(D,y,Ct,Wt,[qt+.05,.65],[qt+.05,.75],ot),Ft(D,y,Ct,Wt,[qt-.05,.75],[qt-.05,.65],ot);if(jt==="m")for(let qt of[U[0]+1,(U[0]+U[1])/2,U[1]-1])qt>=N&&qt<j&&D.box(pt(y,qt,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,q("#b9b2a4"));else if(jt==="r"||jt==="o")for(let qt=Math.ceil(Ct/30)*30;qt<Wt;qt+=30)D.box(pt(y,qt,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,q("#b9b2a4"));else{let qt=(U[0]+U[1])/2,Ce=(U[1]-U[0])*.36,Ne=fe=>-4-(It-26)*Math.pow(Math.min(1,Math.abs(fe-qt)/Ce),2);for(let fe=Math.max(N,Math.ceil((qt-Ce)/10)*10);fe<Math.min(j,qt+Ce);fe+=10)for(let Vt of[-3,7.7]){let ne=Math.min(fe+10,qt+Ce),Se=it(y,fe,Vt,Ne(fe)),Ie=it(y,ne,Vt,Ne(ne)),Oe=1.6,Be=vn=>[vn[0],vn[1]+Oe,vn[2]],Ye=vn=>[vn[0],vn[1]-Oe,vn[2]],De=.9,je=(vn,ri)=>[vn[0]+ri,vn[1],vn[2]];D.quad(je(Ye(Se),De),je(Ye(Ie),De),je(Be(Ie),De),je(Be(Se),De),ot),D.quad(je(Ye(Ie),-De),je(Ye(Se),-De),je(Be(Se),-De),je(Be(Ie),-De),ot),D.up(je(Be(Se),-De),je(Be(Se),De),je(Be(Ie),De),je(Be(Ie),-De),Qt(ot,1.1)),D.quad(je(Ye(Se),-De),je(Ye(Ie),-De),je(Ye(Ie),De),je(Ye(Se),De),Qt(ot,.7))}for(let fe=Math.ceil(Ct/30)*30;fe<Wt;fe+=30){let Vt=Math.abs(fe-qt)<Ce,ne=Vt?Ne(fe):Dt(fe,2,0)-2;if(ne<-3.5)for(let Se of[-3,7.7])D.box(pt(y,fe,Se,0),-.7,.7,ne,-2.6,-.7,.7,ot);Vt&&ne<-6&&D.box(pt(y,fe,2.35,0),-5.3,5.3,ne-.5,ne+.5,-.5,.5,ot)}}if(jt==="r"&&U[1]-U[0]>=160){let qt=U[0]-5,Ce=U[1]+5,Ne=Math.max(qt,N),fe=Math.min(Ce,j),Vt=8.6;if(fe>Ne)for(let ne of[-2.9,7.6])Ft(D,y,Ne,fe,[ne+.2,Vt],[ne-.2,Vt],ot),Ft(D,y,Ne,fe,[ne+.2,Vt-.45],[ne+.2,Vt],ot),Ft(D,y,Ne,fe,[ne-.2,Vt],[ne-.2,Vt-.45],ot),Ft(D,y,Ne,fe,[ne-.2,Vt-.45],[ne+.2,Vt-.45],ot);for(let ne=qt,Se=0;ne<=Ce+.1;ne+=10,Se++)if(!(ne<N||ne>=j)){for(let Ie of[-2.9,7.6])if(D.box(pt(y,ne,Ie,0),-.14,.14,-.6,Vt,-.16,.16,ot),ne+10<=Ce+.1)for(let Oe of[1,-1]){let Be=Se%2?[-.3,Vt-.2]:[Vt-.2,-.3],Ye=it(y,ne,Ie,Be[0]),De=it(y,ne+10,Ie,Be[1]),je=.17,vn=[[Ye[0],Ye[1]-je,Ye[2]],[De[0],De[1]-je,De[2]],[De[0],De[1]+je,De[2]],[Ye[0],Ye[1]+je,Ye[2]]];D.quad(...Oe>0?vn:vn.reverse(),ot)}D.box(pt(y,ne,2.35,0),-5.2,5.2,Vt-.5,Vt-.1,-.12,.12,ot)}}else if(jt==="m")for(let qt=Math.ceil(Ct/5)*5;qt<Wt;qt+=5)for(let Ce of[-2.6,7.3])D.box(pt(y,qt,Ce,0),-.05,.05,-.4,.75,-.05,.05,ot)}}for(let U of ho){let Pt=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let Me=1;Me<10;Me++){let mt=Math.PI*(1-Me/10);Pt.push([2.35+5.85*Math.cos(mt),3.8+5*Math.sin(mt)])}Pt.push([8.2,3.8],[8.2,1.4],[8.2,-1]);let It=Math.max(U[0],N),jt=Math.min(U[1],j),ge=new ke;if(jt>It){let Me=Math.max(1,Math.ceil((jt-It)/6));for(let mt=0;mt<Me;mt++){let Ct=Lt(It,jt,mt/Me),Wt=Lt(It,jt,(mt+1)/Me),ot=(Ct+Wt)/2,le=Math.abs((ot%24+24)%24-12)/12,qt=Math.min(ot-U[0],U[1]-ot),Ce=Math.max(0,1-qt/40);for(let Ne=0;Ne<Pt.length-1;Ne++){let fe=Pt[Ne],Vt=Pt[Ne+1],ne=1-Math.abs((fe[1]+Vt[1])/2-4.4)/6,Se=.16+.5*(1-le)*Math.max(.25,ne)+Ce*.3;ge.quad(it(y,Ct,...fe),it(y,Ct,...Vt),it(y,Wt,...Vt),it(y,Wt,...fe),Qt(li([.62,.55,.44],[.75,.8,.85],Ce),Se*(.94+.1*un(Math.round(ot),Ne))))}ge.up(it(y,Ct,-3.5,-.9),it(y,Ct,8.2,-.9),it(y,Wt,8.2,-.9),it(y,Wt,-3.5,-.9),Qt([.4,.36,.3],.3+.4*(1-le)+Ce*.4))}for(let[mt,Ct]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]])(mt<0?1:-1)>0?Ft(ge,y,It,jt,[mt,Ct+.1],[mt,Ct],[.05,.05,.06]):Ft(ge,y,It,jt,[mt,Ct],[mt,Ct+.1],[.05,.05,.06]);for(let mt=Math.ceil(It/24)*24;mt<jt;mt+=24)for(let[Ct,Wt]of[[-3.4,.14],[7.96,.14]])ge.box(pt(y,mt,Ct,0),0,Wt,4.3,4.5,-.7,.7,[1,.9,.66]);y.g.add(new pn(ue(ge.geo()),st))}for(let[Me,mt]of[[U[0],-1],[U[1],1]]){if(Me<N||Me>=j)continue;let Ct=fe=>Qt(q("#a2988a"),.9+un(fe,3)*.2),Wt=Me+mt*.35,ot=(fe,Vt,ne=Wt)=>it(y,ne,fe,Vt),le=(fe,Vt)=>D.quad(...mt<0?fe:[...fe].reverse(),Vt),qt=12.2;for(let fe=0;fe<Pt.length-1;fe++){let Vt=Pt[fe],ne=Pt[fe+1];Math.abs(Vt[0]-ne[0])>.01&&le([ot(...Vt),ot(...ne),ot(ne[0],qt),ot(Vt[0],qt)].map((Be,Ye)=>Be),Ct(fe));let Se=Be=>{let Ye=Be[0]-2.35,De=Math.max(0,Be[1]-3.8),je=Math.hypot(Ye,De)||1;return[Be[0]+Ye/je*.9,Be[1]+De/je*.9]},Ie=Me+mt*.6;le([ot(...Vt,Ie),ot(...ne,Ie),ot(...Se(ne),Ie),ot(...Se(Vt),Ie)],Qt(q("#c9c0b0"),fe%2?1:.9));let Oe=[ot(...Vt,Me),ot(...ne,Me),ot(...ne,Ie),ot(...Vt,Ie)];D.quad(...mt<0?Oe:Oe.reverse(),Qt(q("#8d8474"),.8))}for(let[fe,Vt]of[[-14.5,-3.5],[8.2,18.5]])for(let ne=-1.2;ne<qt;ne+=1.675)for(let Se=0;Se<4;Se++)le([ot(Lt(fe,Vt,Se/4),ne),ot(Lt(fe,Vt,(Se+1)/4),ne),ot(Lt(fe,Vt,(Se+1)/4),ne+1.675),ot(Lt(fe,Vt,Se/4),ne+1.675)],Ct(Se*7+Math.round(ne*9)));let Ce=pt(y,Me,2.35,0),Ne=mt<0?[-.4,.9]:[-.9,.4];if(D.box(Ce,-17.2,16.6,qt,qt+.8,...mt<0?[-.6,.9]:[-.9,.6],q("#bdb4a4")),D.box(Ce,-14,14,qt+.8,qt+2.6,...mt<0?[-.1,.9]:[-.9,.1],q("#9a9082")),le([ot(-14.5,qt+.7),ot(18.5,qt+.7),ot(18.5,18),ot(-14.5,18)].map((fe,Vt)=>fe),Le),U[2]){let fe=ue(_x(U[2],U[3]>=1?U[3].toFixed(1)+" km":Math.round(U[3]*1e3/10)*10+" m")),Vt=ue(new ss({map:fe,emissive:"#ffffff",emissiveMap:fe,emissiveIntensity:0})),ne=ue(new Ii(9,1.5)),Se=new pn(ne,Vt),Ie=it(y,Me+mt*.72,2.35,10.95);zt.push(Vt),Se.position.set(...Ie),Se.rotation.y=-Math.atan2(Ce.rz,Ce.rx)+(mt<0?0:Math.PI),y.g.add(Se)}}}for(let U of F){if(U<N||U>=j)continue;let Pt=q("#4b4b50"),It=mt=>Dt(U,mt)+.08,jt=[-260,-170,-100,-60,-30,-14,-6.4];for(let mt=0;mt<jt.length-1;mt++)D.up(it(y,U-3.2,jt[mt],It(jt[mt])),it(y,U-3.2,jt[mt+1],It(jt[mt+1])),it(y,U+3.2,jt[mt+1],It(jt[mt+1])),it(y,U+3.2,jt[mt],It(jt[mt])),Pt);let ge=[11.2,18,30,60,100,170,260];for(let mt=0;mt<(Q(xt(U),"sea")>.3?1:ge.length-1);mt++)D.up(it(y,U-3.2,ge[mt],It(ge[mt])),it(y,U-3.2,ge[mt+1],It(ge[mt+1])),it(y,U+3.2,ge[mt+1],It(ge[mt+1])),it(y,U+3.2,ge[mt],It(ge[mt])),Pt);for(let[mt,Ct,Wt,ot]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])D.up(it(y,U-3.2,mt,Wt),it(y,U-3.2,Ct,ot),it(y,U+3.2,Ct,ot),it(y,U+3.2,mt,Wt),q("#5a5752"));for(let[mt,Ct]of[[-5.2,1],[10,-1]]){let Wt=pt(y,U,mt,-.8);D.box(Wt,-.25,.25,0,1.2,Ct*4-.25,Ct*4+.25,q("#d8d4c8"));for(let ot=0;ot<8;ot++)D.box(Wt,-.05,.05,1,1.12,Ct*4-(Ct>0?(ot+1)*1.02:-ot*1.02),Ct*4-(Ct>0?ot*1.02:-(ot+1)*1.02),q(ot%2?"#f4f2ec":"#c62828"));D.box(Wt,-.06,.06,0,3,Ct*-4.6-.06,Ct*-4.6+.06,re);for(let ot of[-.3,.3])D.box(Wt,-.16,.16,2.5,2.8,Ct*-4.6+ot-.14,Ct*-4.6+ot+.14,q("#e8382c"))}let Me=pt(y,U+9,-11,-.9);D.box(Me,-1.8,1.8,0,2.9,-1.8,1.8,q("#e8dfc8")),D.gable(Me,-2.2,2.2,2.9,1.1,-2.2,2.2,q("#9a4a2a"),q("#e8dfc8")),Mc(Ot,Me,1.84,1,1.1,2.1,-1.2,-.1,1),ca(D,pt(y,U+5.5,-7.6,-.85),ct);for(let[mt,Ct]of Q(xt(U),"sea")>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let Wt=mt;for(let ot=0,le=2+ct()*3|0;ot<le;ot++){let qt=Wt+Ct*2.4,Ce=pt(y,U+(Ct<0?1.5:-1.5),qt,It(qt),Ct<0?0:Math.PI);yd(D,Ce,ct),Wt+=Ct*7}for(let ot=0;ot<3;ot++)ca(D,pt(y,U+(ct()-.5)*5,mt+Ct*(ct()*1.2-.8),It(mt)-.05,ct()*6),ct)}}if(!a){let U=[],Pt=[],It=[],ge=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(let Ct of[0,4.7])for(let Wt=0;Wt<8;Wt++){let ot=N+Un*Wt/8,le=ot+Un/8;for(let qt=0;qt<3;qt++){let Ce=ge[qt],Ne=ge[qt+1];for(let[fe,Vt]of[[ot,Ce],[ot,Ne],[le,Ne],[ot,Ce],[le,Ne],[le,Ce]])U.push(...it(y,fe,Ct+Vt[0],Vt[1])),Pt.push(qt===0?-.5:qt===2?.5:0,qt===1?1:.86,0),It.push(Vt[2],(fe-N)/2.4)}}let Me=ue(new Nn);Me.setAttribute("position",new on(U,3)),Me.setAttribute("normal",new on(Pt,3)),Me.setAttribute("uv",new on(It,2));let mt=new pn(Me,W);mt.receiveShadow=!0,y.g.add(mt)}let uo=q("#9aa0a6"),$i=q("#6e5a4a"),Ai=q("#8d959e"),Ac=q("#7a3b2c");for(let U of[-.84,.84,3.86,5.54])Ft(D,y,N,j,[U+.04,0],[U-.04,0],uo),Ft(D,y,N,j,[U+.04,-.17],[U+.04,0],$i),Ft(D,y,N,j,[U-.04,0],[U-.04,-.17],$i);for(let U of[N+30,N+90]){if(bt(U,3)||a&&$t.some(It=>Math.abs(It.s-U)<c+4))continue;let Pt=$t.some(It=>Math.abs(It.s-U)<c+8);for(let[It,jt]of[[Pt?-9.3:-3.3,0],[Pt?13.6:8,4.7]]){let ge=pt(y,U,It,0),Me=Math.sign(jt-It),mt=Math.abs(jt-It),Ct=(Wt,ot)=>D.box(ge,Me>0?.1:-mt-.2,Me>0?mt+.2:-.1,Wt,Wt+ot,-.04,.04,Ai);D.box(ge,-.13,.13,-1.4,7.9,-.13,.13,Ai),Ct(7.05,.08),Ct(5.85,.06),D.box(ge,Me>0?.2:-.65,Me>0?.65:-.2,6.94,7.24,-.09,.09,Ac)}}for(let U of[0,4.7])for(let Pt of[N+30,N+90])for(let It=0;It<6;It++){let jt=It/6,ge=(It+1)/6,Me=Pt+60*jt,mt=Pt+60*ge,Ct=ot=>7.1-4*ot*(1-ot)*1.05,Wt=(jt+ge)/2;St.push(...it(y,Me,U,Ct(jt)),...it(y,mt,U,Ct(ge)),...it(y,Me,U,5.53),...it(y,mt,U,5.53),...it(y,(Me+mt)/2,U,Ct(Wt)),...it(y,(Me+mt)/2,U,5.53))}if(a){let U=q("#cfcabf"),Pt=Qt(U,.72),It=-.9-a,jt=q("#45454b"),ge=mt=>nt(mt)>.02;Ft(D,y,N,j,[7.9,-.28],[-3.2,-.28],Qt(U,.8));for(let[mt,Ct,Wt,ot]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]])Ft(D,y,N,j,[Ct,Wt],[Ct,ot],U),Ft(D,y,N,j,[mt,ot],[mt,Wt],U),Ft(D,y,N,j,[Ct,ot],[mt,ot],Qt(U,1.07));Ft(D,y,N,j,[8.2,-1.45],[8.2,-1.1],U),Ft(D,y,N,j,[-3.5,-1.1],[-3.5,-1.45],U),Ft(D,y,N,j,[5,-3.1],[8.2,-1.45],Pt),Ft(D,y,N,j,[-3.5,-1.45],[-.3,-3.1],Pt),Ft(D,y,N,j,[-.3,-3.1],[5,-3.1],Qt(Pt,.85));for(let mt of[-.84,.84,3.86,5.54])for(let Ct=N;Ct<j;Ct+=3)D.box(pt(y,Ct+1.5,mt,0),-.3,.3,-.3,-.16,-1.05,1.05,Qt(U,.7));for(let mt=Math.ceil(N/30)*30;mt<j;mt+=30){let Ct=pt(y,mt,2.35,0),Wt=ge(mt)?Dt(mt,2.35)-2:It-.4;for(let ot=0;ot<2;ot++){let le=ot?.85:1.25,qt=ot?1.45:1.1;D.box(Ct,-qt,qt,Wt,-4.5,-le,le,U)}for(let ot=0;ot<3;ot++){let le=1.7+ot*.85;D.box(Ct,-le,le,-4.5+ot*.48,-4.02+ot*.48,-1.25,1.25,Qt(U,.97+ot*.03))}D.box(Ct,-1.15,1.15,It,It+1.1,-1.35,1.35,q("#e5c33c"))}let Me=(mt,Ct,Wt,ot)=>Ft(D,y,N,j,[Ct,It+Wt],[mt,It+Wt],ot,15);for(let[mt,Ct]of[[-9.6,.6],[4.1,14.3]])Me(mt,Ct,.1,jt);Me(.6,4.1,.3,q("#8f9a6a"));for(let mt of[.6,4.1])Ft(D,y,N,j,mt<2?[mt,It+.3]:[mt,It+.1],mt<2?[mt,It+.1]:[mt,It+.3],q("#d9d4c6"),15);for(let[mt,Ct]of[[-12.6,-9.6],[14.3,17.3]]){Me(mt,Ct,.26,q("#b9b1a1"));let Wt=mt<0?Ct:mt;Ft(D,y,N,j,mt<0?[Wt,It+.1]:[Wt,It+.26],mt<0?[Wt,It+.26]:[Wt,It+.1],q("#d9d4c6"),15)}for(let mt=Math.ceil(N/8)*8;mt<j;mt+=8)for(let Ct of[-6.2,-2.8,7.5,10.9])D.up(it(y,mt,Ct-.08,It+.13),it(y,mt,Ct+.08,It+.13),it(y,mt+3,Ct+.08,It+.13),it(y,mt+3,Ct-.08,It+.13),q("#ece8da"));for(let[mt,Ct]of[[-11.2,1],[15.9,-1]])for(let Wt=Math.ceil(N/40)*40;Wt<j;Wt+=40){let ot=pt(y,Wt+10,mt,It+.2);D.box(ot,-.08,.08,0,7,-.08,.08,q("#7d858e")),D.box(ot,Ct>0?0:-2.4,Ct>0?2.4:0,6.9,7.02,-.05,.05,q("#7d858e")),Ot.box(ot,Ct>0?1.5:-2.5,Ct>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]),Ht.push(...it(y,Wt+10,mt+Ct*2,It+7))}for(let mt=0;mt<(e.saver?2:6);mt++){let Ct=ct()<.5?-10.2-ct()*2:14.8+ct()*2;ca(D,pt(y,N+ct()*Un,Ct,It+.26,ct()*6.28),ct)}for(let mt of Jt){let Ct=mt.s-c,Wt=mt.s+c,ot=Math.max(Ct,N),le=Math.min(Wt,j),qt=q("#d3cfc6"),Ce=q("#aab0b7"),Ne=q((l&&l.c||["#2A7AD0"])[0]),fe=q("#e9ecef"),Vt=q("#c9d0d6"),ne=q("#8a929b");if(le>ot){for(let[Ie,Oe,Be]of[[-9.2,-1.78,1],[6.48,13.9,0]]){Ft(D,y,ot,le,[Oe,.82],[Ie,.82],qt),Ft(D,y,ot,le,[Oe,-1.2],[Oe,.82],Ce),Ft(D,y,ot,le,[Ie,.82],[Ie,-1.2],Ce);let Ye=Be?Oe-.75:Ie+.6;Ft(D,y,ot,le,[Ye+.18,.835],[Ye,.835],q("#f2c230"));let De=Be?Ie:Oe,je=Be?-1:1,vn=(dn,fs,mo)=>{Ft(D,y,ot,le,[De+.07,dn],[De+.07,fs],mo),Ft(D,y,ot,le,[De-.07,fs],[De-.07,dn],mo)};vn(.82,1.9,fe),vn(1.9,2.1,Ne),vn(4.5,4.75,Ne),Ft(Ot,y,ot,le,[De+.03,2.1],[De+.03,4.5],[.5,.62,.7]),Ft(Ot,y,ot,le,[De-.03,4.5],[De-.03,2.1],[.5,.62,.7]);let ri=[];for(let dn=0;dn<=7;dn++){let fs=dn/7;ri.push([Be?Lt(De-1.1,.2,fs):Lt(4.5,De+1.1,fs),Be?4.55+4.3*Math.sin(fs*1.45):4.55+4.3*Math.sin((1-fs)*1.45)])}for(let dn=0;dn<7;dn++)Ft(D,y,ot,le,ri[dn+1],ri[dn],Qt(fe,.94+dn%2*.04)),Ft(D,y,ot,le,[ri[dn][0],ri[dn][1]-.14],[ri[dn+1][0],ri[dn+1][1]-.14],Qt(Vt,.9));for(let dn=Math.ceil(ot/12)*12;dn<le;dn+=12){let fs=pt(y,dn,De,0);D.box(fs,-.14,.14,-1.2,4.8,-.14,.14,ne);for(let _a=0;_a<7;_a++){let du=ri[_a],pu=ri[_a+1],Ti=it(y,dn,du[0],du[1]-.4),Ei=it(y,dn,pu[0],pu[1]-.4),Is=.07;D.quad([Ti[0],Ti[1],Ti[2]+Is],[Ei[0],Ei[1],Ei[2]+Is],[Ei[0],Ei[1]+.3,Ei[2]+Is],[Ti[0],Ti[1]+.3,Ti[2]+Is],ne),D.quad([Ei[0],Ei[1],Ei[2]-Is],[Ti[0],Ti[1],Ti[2]-Is],[Ti[0],Ti[1]+.3,Ti[2]-Is],[Ei[0],Ei[1]+.3,Ei[2]-Is],ne)}let mo=Be?De+3:De-3;Ot.box(pt(y,dn+4,mo,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]),Ht.push(...it(y,dn+4,mo,5.5)),Math.round(dn/12)%3===1&&D.box(pt(y,dn+6,Be?De+1.1:De-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,Ne)}}Ft(D,y,ot,le,[13.9,-5.6],[13.9,-1.2],qt),Ft(D,y,ot,le,[-9.2,-1.2],[-9.2,-5.6],qt),Ft(D,y,ot,le,[-9.2,-5.6],[13.9,-5.6],Qt(qt,.6)),Ft(D,y,ot,le,[13.97,-1.6],[13.97,-1.2],Ne),Ft(D,y,ot,le,[-9.27,-1.2],[-9.27,-1.6],Ne);for(let[Ie,Oe]of[[-9.2,-1],[13.9,1]]){for(let Be=Math.ceil(ot/5)*5;Be<le-4;Be+=5){let Ye=it(y,Be+.4,Ie+Oe*.04,-4.7),De=it(y,Be+4.4,Ie+Oe*.04,-4.7),je=[Ye,De,[De[0],-2.1,De[2]],[Ye[0],-2.1,Ye[2]]];Ot.quad(...Oe>0?je:je.reverse(),[.86,.8,.62])}for(let Be=Math.ceil(ot/24)*24;Be<le;Be+=24)D.box(pt(y,Be,Ie-Oe*1.1,0),-.55,.55,It,-5.6,-.55,.55,U)}let Se=Math.round((le-ot)/5*(e.saver?.5:1));for(let Ie=0;Ie<Se;Ie++){let Oe=ot+ct()*(le-ot),Be=ct()<.65?-7-ct()*1.8:8.2+ct()*5;ca(D,pt(y,Oe,Be,.82,ct()*6.28),ct)}}for(let[Se,Ie]of[[Ct,-1],[Wt,1]])if(Se>=N&&Se<j){let Oe=pt(y,Se,2.35,0);for(let[Be,Ye]of[[-11.55,-4.2],[4.2,11.55]])D.box(Oe,Be,Ye,-5.6,.82,-.12,.12,qt);D.box(Oe,-11.55,11.55,-5.6,-3.1,-.12,.12,qt)}for(let[Se,Ie]of[[-9.2,-1],[13.9,1]])for(let Oe=0;Oe<12;Oe++){let Be=mt.s-10-Oe*1.5;if(Be<N||Be>=j)continue;let Ye=Lt(-4.6,It,Oe/12),De=pt(y,Be,Se+Ie*1.5,0);D.box(De,-1.3,1.3,Ye-.7,Ye,-.8,.8,Ce);for(let je of[-1.3,1.3])D.box(De,je-.05,je+.05,Ye,Ye+1.1,-.8,.8,Ne);Oe%3===0&&D.box(De,-1.5,1.5,Ye+2.6,Ye+2.75,-2.4,2.4,fe)}}}for(let U of Jt){if(!a){let It=Math.max(U.s-c,N),jt=Math.min(U.s+c,j);if(jt>It){let ge=q("#c9c2b4"),Me=q("#9d968a"),mt=q("#5b7f9d"),Ct=q("#dfe6ea");for(let[ot,le,qt]of[[-9.8,-1.78,1],[6.48,14.2,0]]){Ft(D,y,It,jt,[le,.82],[ot,.82],ge),Ft(D,y,It,jt,[le,-1],[le,.82],Me),Ft(D,y,It,jt,[ot,.82],[ot,-1],Me);{let Se=qt?le-.75:ot+.6;Ft(D,y,It,jt,[Se+.16,.835],[Se,.835],q("#f2c230"))}let Ce=qt?ot-.4:ot+.75,Ne=qt?le-.75:le+.4,fe=(Ce+Ne)/2,Vt=Math.max(It,U.s-95),ne=Math.min(jt,U.s+95);ne>Vt&&(Ft(D,y,Vt,ne,[Ne,4.75],[fe,5.25],mt),Ft(D,y,Vt,ne,[fe,5.25],[Ce,4.75],mt),Ft(D,y,Vt,ne,[fe,5.13],[Ne,4.63],Ct),Ft(D,y,Vt,ne,[Ce,4.63],[fe,5.13],Ct),Ft(D,y,Vt,ne,[Ne+.01,4.5],[Ne+.01,4.78],Ct),Ft(D,y,Vt,ne,[Ce-.01,4.78],[Ce-.01,4.5],Ct));for(let Se=Math.ceil(It/15)*15;Se<jt;Se+=15)if(Math.abs(Se-U.s)<96){let Ie=pt(y,Se,fe,.82);D.box(Ie,-.14,.14,0,4.3,-.14,.14,Ct),D.box(Ie,-2.6,2.6,3.75,3.87,-.06,.06,Ct),Ot.box(Ie,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]),Ht.push(...it(y,Se,fe-1.3,4.3)),Math.round(Se/15)%2&&D.box(pt(y,Se+6,fe,.82),-.35,.35,.05,.5,-1.2,1.2,q("#3f6f8f"))}else if(!qt||Se<U.s||Se>U.s+120){let Ie=pt(y,Se,(ot+le)/2,.82);D.box(Ie,-.07,.07,0,4.6,-.07,.07,Ai),Ot.box(Ie,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]),Ht.push(...it(y,Se,(ot+le)/2,5.2))}}let Wt=Math.round((jt-It)/5*(e.saver?.5:1));for(let ot=0;ot<Wt;ot++){let le=It+ct()*(jt-It),qt=ct()<.72?-3.1-ct()*5:7.9+ct()*5;(qt>0||le<U.s+84)&&ca(D,pt(y,le,qt<0?Math.min(qt,-7.2):qt,.82,ct()*6.28),ct)}}if(U.s>=N&&U.s<j){let ge=kt===ls.city,Me=pt(y,U.s-18,-17.5,-.9),mt=q(ge?"#e9d9b8":"#f0e4c8"),Ct=ge?11:6,Wt=ge?34:20;D.box(Me,-5.5,5.5,0,Ct,-Wt,Wt,mt),D.gable(Me,-6.4,6.4,Ct,3,-Wt-1,Wt+1,q("#a6492f"),mt),D.box(Me,5.5,6.6,Ct*.45,Ct*.45+.3,-Wt,Wt,q("#5b7f9d"));for(let ot=-Wt+2;ot<Wt-2;ot+=4)for(let le=1.2;le<Ct-1.5;le+=3.6)Mc(Ot,Me,5.54,1,le,le+1.9,ot,ot+1.7,ct()<.8?1:.3)}}let Pt=(a?[[U.s-34,-8.7,1],[U.s-34,13.4,-1],[U.s+20,-8.7,1],[U.s+20,13.4,-1]]:[[U.s-88,-8.9,1],[U.s-88,13.4,-1],[U.s-20,13.4,-1],[U.s+46,-8.9,1],[U.s+46,13.4,-1],[U.s-122,-5.8,0],[U.s+126,-5.8,0]]).filter(It=>It[0]>=N&&It[0]<j);if(Pt.length){let It=ue(vx(U.en,U.mr)),jt=ue(new ss({map:It,emissive:"#ffffff",emissiveMap:It,emissiveIntensity:0})),ge=ue(new Ii(4.6,1.44));zt.push(jt);for(let[Me,mt,Ct]of Pt){let Wt=pt(y,Me,mt,.82);for(let ot of[0,Math.PI]){let le=new pn(ge,jt);le.rotation.y=Ct*Math.PI/2-Math.atan2(Wt.rz,Wt.rx)+ot,le.position.set(Wt.x+Math.sin(le.rotation.y)*.02,2.95,Wt.z+Math.cos(le.rotation.y)*.02),y.g.add(le)}for(let ot of[-2.1,2.1])Ct?D.box(Wt,-.06,.06,0,2.8,ot-.06,ot+.06,Ai):D.box(Wt,ot-.06,ot+.06,0,2.8,-.16,-.05,Ai)}}}let fo=Q(pe,"sea")>.1,po=(U,Pt,It)=>nt(U)>.02&&!(Math.abs(Pt)>40&&$.some(jt=>jt[2]>20&&Math.abs(U-(jt[0]+jt[1])/2)>26))||lt.some(jt=>Math.abs(jt-U)<9+It)||kt.lag&&Pt<-32&&Pt>-190||Pt>-34-It&&Pt<20+It&&Jt.some(jt=>Math.abs(jt.s-U)<c+25)?!1:Pt<-33-It||Pt>14.5+It,nr=(U,Pt)=>{for(let It=0;It<6;It++){let jt=N+ct()*Un,ge=ct(),Me=ct()<.5?-(33.1+U+ge*ge*Pt):14.6+U+ge*ge*(fo?16:Pt);if(po(jt,Me,U))return[jt,Me]}return null},xa=Math.round(Q(pe,"tr")*h*(Jt.length?.7:1));for(let U=0;U<xa;U++){let Pt=nr(1.5,kt.tr>100?330:260);if(Pt){let It=Dt(...Pt);if(kt.sn&&It>kt.sn*.8)continue;hx(D,...it(y,Pt[0],Pt[1],It-.15),kt,ct()<kt.palm,ct,Math.abs(Pt[1])>90)}}for(let U=0;U<26*h;U++){let Pt=nr(0,50);Pt&&ux(D,...it(y,Pt[0],Pt[1],Dt(...Pt)-.1),kt,ct)}for(let U=0;U<70*h;U++){let Pt=N+ct()*Un,It=ct()<.75?-6.6-ct()*24:11.4+ct()*5;if(nt(Pt)>.02||bt(Pt,1)||lt.some(Wt=>Math.abs(Wt-Pt)<5)||Jt.some(Wt=>Math.abs(Wt.s-Pt)<c+25))continue;let[jt,ge,Me]=it(y,Pt,It,Dt(Pt,It)-.05),mt=Qt(q(ci(kt.lf,ct)),1+ct()*.5),Ct=.3+ct()*.5;for(let Wt=0;Wt<3;Wt++){let ot=ct()*6.28,le=Math.cos(ot)*.35,qt=Math.sin(ot)*.35,Ce=[jt+le*1.4,ge+Ct,Me+qt*1.4];D.tri([jt-qt*.4,ge,Me+le*.4],[jt+qt*.4,ge,Me-le*.4],Ce,mt,[0,1,0]),D.tri([jt+qt*.4,ge,Me-le*.4],[jt-qt*.4,ge,Me+le*.4],Ce,mt,[0,1,0])}}for(let U=0,Pt=kt.hs*(.5+ct());U<Pt;U++){let It=nr(6,120);It&&mx(D,Ot,pt(y,It[0],It[1],Dt(...It),(ct()-.5)*.9+(ct()<.5?0:1.57)),ct)}for(let[U,Pt,It]of kt.ex||[])for(let jt=0,ge=Pt*(.4+1.2*ct())+ct()|0;jt<ge;jt++){let Me=U==="turbine",mt=nr(U==="rock"||U==="cow"||U==="camel"?1:U==="gopuram"||U==="dome"?14:Me?120:9,Me?240:U==="cow"?28:U==="rock"?70:60);if(!mt)continue;let Ct=Dt(...mt);Math.abs(Ct-Dt(mt[0],mt[1]+3))>2.4&&U!=="rock"||jh[U](D,pt(y,mt[0],mt[1],Ct,Me?(ct()-.5)*.5:U==="cow"||U==="camel"||U==="rock"?ct()*6.28:ct()<.5?0:1.57),ct,It)}for(let U of P)U[0]>=N&&U[0]<j&&jh[U[2]](D,pt(y,U[0],U[1],Dt(U[0],U[1])-1),ct);if(ct()<Q(pe,"wf")&&!Jt.length){let U=N+20+ct()*80;if(!nt(U)&&!bt(U,40)){let Pt=[200,170,145,120,100,86,74,62,52,42,34],It=Dt(U,200),jt=1.6+ct()*1.6;for(let ge=0;ge<Pt.length-1;ge++){let Me=Dt(U,Pt[ge])+.5,mt=Dt(U,Pt[ge+1])+.5;Me-mt>1.5&&D.up(it(y,U-jt,Pt[ge],Me),it(y,U+jt,Pt[ge],Me),it(y,U+jt*1.2,Pt[ge+1],mt),it(y,U-jt*1.2,Pt[ge+1],mt),Qt([.86,.93,.97],.9+ct()*.12))}}}for(let U=0;U<kt.tw*(e.saver?.5:1);U++){let Pt=nr(12,260);Pt&&gx(D,Ot,pt(y,Pt[0],Pt[1],Dt(...Pt),(ct()-.5)*.3),ct)}if(kt===ls.city&&!a&&!Jt.length&&!dt.some(U=>U[1]+80>N&&U[0]-80<j))for(let U of[-31,13.2]){let Pt=q("#b3a994");Ft(D,y,N,j,[U+.12,-1],[U+.12,1.1],Pt,30),Ft(D,y,N,j,[U-.12,1.1],[U-.12,-1],Pt,30),Ft(D,y,N,j,[U+.12,1.1],[U-.12,1.1],Qt(Pt,1.1),30)}{let U=new pn(ue(D.geo()),et);U.castShadow=U.receiveShadow=!0,y.g.add(U)}Ot.empty||y.g.add(new pn(ue(Ot.geo()),O));let Pn=(U,Pt,It)=>{let jt=ue(new Nn);jt.setAttribute("position",new on(U,3)),y.g.add(new Pt(jt,It))};Pn(St,Oo,tt),Ht.length&&!e.saver&&Pn(Ht,Hr,vt),m.add(y.g),ce.set(I,y)}function C(I){m.remove(I.g);for(let y of I.own){y.dispose();let N=zt.indexOf(y);N>=0&&zt.splice(N,1)}ce.delete(I.i)}function M(I,y){let N=Math.floor((I-u)/Un),j=Math.floor((I+f)/Un),D=Math.floor(I/Un);for(let Ot of[...ce.values()])(Ot.i<N-1||Ot.i>j+1)&&C(Ot);for(let Ot=0,St=0;Ot<=j-D&&St<y;Ot++)for(let Ht of Ot?[D+Ot,D-Ot]:[D])Ht>=N&&Ht<=j&&!ce.has(Ht)&&St<y&&(Te(Ht),St++)}let Y=i.rake||null,Nt=l?l.L:0,At=l?l.n:Y?Y.cars.length+1:8,Gt=l?At*Nt+(At-1)*ni:Y?Ys+gd-ni+(At-1)*(Zn+ni):At*Zs+(At-1)*io,de=Y||l?$s:1.1,Rt=l?1.9:Y?{hood:3.5,dual:2.25}[Y.eng.k]||2.45:1.7,Et=[],ie=[],B=I=>(ie.push(I),I),Tt=!e.saver,wt=[],se=[],te=new zs({vertexColors:!0,roughness:.6,metalness:.2}),oe=Y||l?[1,1,1]:nu(i.livery)(1-.285),Re=oe[0]*.3+oe[1]*.59+oe[2]*.11,We=!Y&&!l&&i.livery.wy2==null&&1-i.livery.wy-i.livery.wh>.36,Kt=new zs({map:Y?B(cx(Y.name)):We?B(bx(Re>.35?"#10204a":"#f6f8fb")):null,transparent:!0,depthWrite:!1,roughness:.5});if(l)Pe();else if(Y)Xe();else{let I=St=>{let Ht=(ct,pe,kt)=>ct.empty?null:[B(ct.geo()),pe,kt];return{m:[Ht(St.body,G,1),Ht(St.det,G,0),Ht(St.gls,z,0),Ht(St.glow,T,-1),St.led.length?[B(Jh(St.led,.024)),K,-1]:null,We&&St.name.length?[B(Jh([1,-1].map(ct=>[ct,St.name[0][0],St.name[0][1],Yn+.24*cs,Yn+.33*cs]),.012)),Kt,-1]:null].filter(Boolean),r:B(St.doorR.geo()),l:B(St.doorL.geo()),h:St.lamp.empty?null:B(St.lamp.geo()),t:St.tail.empty?null:B(St.tail.geo()),bg:St.bg,dz:St.dz}},y=I(md(i.livery,!0,Tt)),N=I(md(i.livery,!1,Tt)),j=B($h().geo()),D=B(ix(Tt).geo()),Ot=B(new Ii(3.2,Zs-2));Ot.rotateX(-Math.PI/2);for(let St=0;St<At;St++){let Ht=St===At-1,ct=St===0||Ht?y:N,pe=new ui,kt=new ui,Jt=(Le,rn,Sn)=>{let Gn=new pn(Le,rn);return Gn.castShadow=Sn>0,Gn.receiveShadow=Sn>=0,kt.add(Gn),Gn};for(let Le of ct.m)Jt(...Le);let ue=Jt(ct.r,G,1),ye=Jt(ct.l,G,1);if(ct.h&&Jt(ct.h,St?yt:rt,-1),ct.t&&Jt(ct.t,St?yt:V,-1),(St===2||St===5)&&Jt(j,G,1),Ht&&(kt.rotation.y=Math.PI),pe.add(kt),!Ht){let Le=new pn(D,G);Le.castShadow=Le.receiveShadow=!0,Le.position.z=Zs/2+io/2,pe.add(Le)}for(let Le of[-3.5,3.5]){let rn=new pn(Ot,H);rn.position.set(Le,-.12,0),pe.add(rn)}m.add(pe);let me={g:pe,d:Ht?ue:ye,off:Gt/2-Zs/2-St*(Zs+io)};Et.push(me);for(let Le of ct.bg)wt.push({c:me,z:Ht?-Le:Le,ax:[-qi,qi],k:1});for(let Le of ct.dz)se.push(me.off-(Ht?-Le:Le))}}function Pe(){let I=l,y={},N=B(xd(Tt).geo()),j=B($h("#8a3a30").geo()),D=B(new Ii(3.2,Nt-2)),Ot=At-1;D.rotateX(-Math.PI/2);for(let St=0;St<At;St++){let Ht=St===0?-1:St===Ot?1:0,ct=I.me?St===1||At>3&&St===At-2:St%3===1,pe=Ht+"|"+(ct?1:0)+"|"+(Ht?0:St%2),kt=new ui,Jt=(me,Le,rn)=>{let Sn=new pn(me,Le);return Sn.castShadow=rn>0,Sn.receiveShadow=rn>=0,kt.add(Sn),Sn},ue=y[pe]||(y[pe]=(()=>{let me=ox(I,Ht,Tt,ct,St+2),Le=rn=>rn.empty?null:B(rn.geo());return{...me,G:[[Le(me.body),G,1],[Le(me.det),G,0],[Le(me.gls),z,0],[Le(me.glow),T,-1],[Le(me.lamp),Ht<0?rt:V,-1],[Le(me.tail),Ht>0?yt:V,-1]].filter(rn=>rn[0]),A:Le(me.lA),B2:Le(me.lB)}})());for(let me of ue.G)Jt(...me);if(ue.ledP){let me=new Nn,Le=[];for(let rn of[0,1,2,0,2,3])Le.push(...ue.ledP[rn]);me.setAttribute("position",new on(Le,3)),me.setAttribute("uv",new on([0,0,1,0,1,1,0,0,1,1,0,1],2)),Jt(B(me),K,-1)}ct&&Jt(j,G,1),St<Ot&&(Jt(N,G,1).position.z=Nt/2+ni/2);for(let me of[-3.5,3.5])Jt(D,H,-1).position.set(me,-.12,0);let ye={g:kt,off:Gt/2-Nt/2-St*(Nt+ni),sl:ue.A?[Jt(ue.A,G,0),Jt(ue.B2,G,0)]:null};m.add(kt),Et.push(ye);for(let me of ue.bg)wt.push({c:ye,z:me,ax:[-qi,qi],k:1});for(let me of ue.DC)se.push(ye.off-me)}}function Xe(){let I={},y=B(new Ii(3.2,Zn-2)),N=B(xd(Tt).geo()),j=(St,Ht,ct,pe)=>{let kt=new pn(Ht,ct);return kt.castShadow=pe>0,kt.receiveShadow=pe>=0,St.add(kt),kt},D=(St,Ht,ct)=>{for(let[pe,kt,Jt]of ct)if(pe&&!pe.empty){let ue=Ht+ct.indexOf(ct.find(ye=>ye[0]===pe));j(St,I[ue]||(I[ue]=B(pe.geo())),kt,Jt)}};y.rotateX(-Math.PI/2);{let St=ax(Y.eng,Tt),Ht=new ui;if(D(Ht,"e",[[St.body,G,1],[St.det,G,1],[St.gls,z,0],[St.lamp,rt,-1],[St.tail,V,-1],[St.lampB,V,-1]]),St.elec){let pe=B($h("#b8362a").geo()),kt=j(Ht,pe,G,1);kt.position.z=Ys/2-4.2;{let Jt=new ke,ue=q("#b8362a"),ye=pi+Js;Jt.box(Yt,-.75,.75,ye-.05,ye+.2,-.9,.9,ue);for(let me of[-.45,.45])Jt.box(Yt,me-.05,me+.05,ye+.24,ye+.32,-.8,.75,ue),Jt.box(Yt,me-.03,me+.03,ye+.34,ye+.4,-.75,.4,ue);for(let me of[-.15,.15])Jt.box(Yt,-.9,.9,ye+.42,ye+.48,me-.05,me+.05,ue);j(Ht,B(Jt.geo()),G,1).position.z=-Ys/2+4.2}}m.add(Ht);let ct={g:Ht,off:Gt/2-Ys/2,h:8};Et.push(ct);for(let pe of St.bg)wt.push({c:ct,z:pe,ax:[-so,0,so],k:eu/Ks,e:1})}let Ot={};Y.cars.forEach((St,Ht)=>{let ct=Ht===Y.cars.length-1,pe=Ht%2,kt=St.id+(ct?"L":"")+(St.van?"":pe),Jt=Ot[kt]||(Ot[kt]=sx(St,Tt,ct,Ht+3)),ue=new ui;if(D(ue,"c"+kt,[[Jt.body,G,1],[Jt.det,G,0],[Jt.gls,z,0],[Jt.glow,T,-1],[Jt.tail,yt,-1]]),Jt.name.length){let me="n"+Jt.ny;j(ue,I[me]||(I[me]=B(Jh([1,-1].map(Le=>[Le,...Jt.name[0],...Jt.ny]),0,vc+.02))),Kt,-1)}ct||(j(ue,N,G,1).position.z=Zn/2+ni/2);for(let me of[-3.5,3.5])j(ue,y,H,-1).position.set(me,-.12,0);let ye={g:ue,off:Gt/2-Ys-gd-Zn/2-Ht*(Zn+ni),leaf:[]};if(Jt.leaf){let me="l"+kt;I[me]=I[me]||B(Jt.leaf.geo());for(let Le of Jt.DD){let rn=j(ue,I[me],G,0);rn.position.set(-vc+.06,0,Le-ws),ye.leaf.push(rn)}}m.add(ue),Et.push(ye);for(let me of Jt.bg)wt.push({c:ye,z:me,ax:[-qi,qi],k:1});for(let me of Jt.DD)se.push(ye.off-me)})}let xe=new Os(B(nx(Tt).geo()),te,wt.filter(I=>!I.e).length),nn=Y?new Os(B(lx(Tt).geo()),te,2):null,wn=new Os(B(ex(Tt?28:14).geo()),te,wt.reduce((I,y)=>I+y.ax.length,0)),In=new sn,Si=new sn,Qs=0;for(let I of[xe,wn,nn])I&&(I.frustumCulled=!1,I.receiveShadow=!0,m.add(I),ie.push(I));ie.push(te,Kt,z,K,V);function bc(I){I>0&&I<20&&(Qs=(Qs+Math.min(I/Ks,.42))%6.2832);let y=0,N=0,j=0;for(let D of wt){let Ot=D.c.g.rotation.y,St=Math.sin(Ot),Ht=Math.cos(Ot),ct=D.c.g.position;In.makeRotationY(Ot).setPosition(ct.x+St*D.z,0,ct.z+Ht*D.z),D.e?nn.setMatrixAt(j++,In):xe.setMatrixAt(N++,In),Si.makeRotationX(-Qs),D.k!==1&&Si.scale({x:1,y:D.k,z:D.k});for(let pe of D.ax){let kt=D.z+pe;In.makeRotationY(Ot).setPosition(ct.x+St*kt,Ks*D.k,ct.z+Ht*kt).multiply(Si),wn.setMatrixAt(y++,In)}}nn&&(nn.instanceMatrix.needsUpdate=!0),xe.instanceMatrix.needsUpdate=wn.instanceMatrix.needsUpdate=!0}let gr=3.4,Yi=[];{let I=e.saver?2:1;for(let y=0;y<se.length;y+=I)for(let N=0;N<7;N++)Yi.push([y,N])}let gi=I=>{let y=new ke;return I(y),B(y.geo())},hs=[1,1,1],ro=new ss({vertexColors:!0}),Ts=(I,y)=>{let N=new Os(I,ro,y);return N.frustumCulled=!1,N.castShadow=!e.saver,N.visible=!1,N.setColorAt(0,new Fe),m.add(N),ie.push(N),N},us=Ts(gi(I=>{I.box(Yt,-.2,.2,.8,1.4,-.12,.12,hs),I.box(Yt,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5])}),Yi.length),tr=Ts(gi(I=>{ii(I,0,0,1.46,1.66,.105,8,hs),ii(I,0,.02,1.6,1.73,.115,8,[.09,.07,.07])}),Yi.length),Es=Ts(gi(I=>I.box(Yt,-.075,.075,-.8,.02,-.085,.085,hs)),Yi.length*2),Ni=Ts(gi(I=>{I.box(Yt,-.05,.05,-.56,0,-.06,.06,hs)}),Yi.length*2),er=Ts(gi(I=>{I.box(Yt,-.17,.17,.1,.62,-.11,.11,hs),I.box(Yt,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4])}),Yi.length),oo=[us,tr,Es,Ni,er];ie.push(ro);let An={i:-1,ti:-1e3,T:0},Cs=new sn,xr=new sn().makeScale(0,0,0),ao=-1;function pa(I){if(t.halt>=0||t.done){let ct=t.done?t.st.length-1:t.halt,pe=t.done?1e3:t.wait?t.wait*3600:60;An.i!==ct||!An.in?An={i:ct,ti:t.done?ft>1?0:1e3:pe-t.left*3600,T:pe,in:1}:An.ti=t.done?An.ti+I:pe-t.left*3600}else{An.in=0;let ct=-1,pe=520;$t.forEach((kt,Jt)=>{let ue=Math.abs(kt.s-Z);ue<pe&&(!t.stops||t.stops[Jt])&&(pe=ue,ct=Jt)}),ct!==An.i?An={i:ct,ti:ct>=0&&$t[ct].s<Z-2?1e3:-1e3,T:60}:An.ti>-999&&(An.ti+=I)}let y=An.i>=0&&Math.abs($t[An.i].s-Z)<520&&he!==3;for(let ct of oo)ct.visible=y;if(!y)return;let N=An.i,j=$t[N].s,D=An.ti,Ot=ao!==N,St=new Fe,Ht=ct=>{let pe=q(ct);return St.setRGB(pe[0],pe[1],pe[2])};Yi.forEach(([ct,pe],kt)=>{let Jt=Pn=>un(N*131+ct*17+pe*5,Pn),ue=N===0?0:1+Math.floor(un(N*7+ct,3)*3),ye=N===$t.length-1?0:1+Math.floor(un(N*5+ct,8)*4),me=pe<3,Le=me?pe:pe-3,rn=mn((An.T-gr-4)/(1+ue+ye*1.1+1),.25,1),Sn=mc(j,se[ct]),Gn=un(N,ct)<.5?1:-1;if(Ot){us.setColorAt(kt,Ht(hi[Jt(1)*hi.length|0])),tr.setColorAt(kt,Ht(bi[Jt(2)*bi.length|0]));let Pn=Ht(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][Jt(3)*4|0]);Es.setColorAt(kt*2,Pn),Es.setColorAt(kt*2+1,Pn);let U=Ht(hi[Jt(1)*hi.length|0]).multiplyScalar(.88);Ni.setColorAt(kt*2,U),Ni.setColorAt(kt*2+1,U),er.setColorAt(kt,Ht(["#1f2a38","#7a2e2e","#2f5d50","#5b4a7a"][Jt(4)*4|0]))}let ho=Pn=>{if(me){if(Le>=ue)return null;let mt=Pn-gr-.3-Le*rn;if(mt<0)return null;let Ct=j-18+(Jt(5)-.5)*9,Wt=-3.7-Jt(6)*.6,ot=1.15+Jt(7)*.4;if(mt<1){let ne=mt;return[Sn+(Jt(8)-.5)*.3,Lt(-1,-2.7,ne),ne<.42?de:.82]}let le=2.2/ot,qt=mt-1;if(qt<le){let ne=qt/le;return[Lt(Sn,Sn+Math.sign(Ct-Sn)*1.4,ne),Lt(-2.7,Wt,ne),.82]}let Ce=Sn+Math.sign(Ct-Sn)*1.4,Ne=Math.abs(Ct-Ce),fe=(qt-le)*ot;if(fe<Ne)return[Ce+Math.sign(Ct-Ce)*fe,Wt,.82];let Vt=fe-Ne;return Vt<5?[Ct,Wt-Vt,.82]:null}if(Le>=ye)return null;let U=(Pn-gr-.3-(ue+.4)*rn)/(1.1*rn),Pt=U<=0?0:Math.floor(U)+xn(0,.5,U%1),It=mt=>[Sn+Gn*(.75+mt*.68),-2.75-mt%2*.1,.82],jt=Le-Math.min(Pt,Le);if(U>Le){let mt=U-Le;if(mt>=1)return null;let Ct=It(0);return mt<.45?[Lt(Ct[0],Sn,mt/.45),Lt(Ct[1],-2.45,mt/.45),.82]:[Sn,Lt(-2.45,-.9,(mt-.45)/.55),mt>.62?de:.82]}let ge=xn(-3,2.2,Pn),Me=It(jt);return[Lt(Sn+(Jt(9)-.5)*5,Me[0],ge),Lt(-3.1-Jt(10)*1.5,Me[1],ge),.82]},Ji=ho(D);if(!Ji||Math.abs(Ji[0]-Z)>420){for(let Pn of[us,tr,er])Pn.setMatrixAt(kt,xr);for(let Pn of[Es,Ni])Pn.setMatrixAt(kt*2,xr),Pn.setMatrixAt(kt*2+1,xr);return}let uo=ho(D+.12),$i=ln(Ji[0],Ji[1],Ji[2]+Et[0].g.position.y*0),Ai=uo&&ln(uo[0],uo[1],0),Ac=Ai?Math.hypot(Ai.x-$i.x,Ai.z-$i.z)/.12:1,fo=Ac>.15,po=.9+Jt(11)*.16,nr=Ai&&fo?Math.atan2(Ai.x-$i.x,Ai.z-$i.z):Math.PI/2+(D<-2?(Jt(12)-.5)*2.4:0),xa=fo?Math.sin(an*7.5+kt)*.5:0;In.makeRotationY(nr).scale({x:po,y:po,z:po}).setPosition($i.x,$i.y,$i.z),us.setMatrixAt(kt,In),tr.setMatrixAt(kt,In);for(let Pn of[0,1]){let U=Pn?-1:1;Si.makeRotationX(xa*U).setPosition(U*.1,.8,0),Cs.multiplyMatrices(In,Si),Es.setMatrixAt(kt*2+Pn,Cs),Si.makeRotationX(-xa*U*.8).setPosition(U*.255,1.37,0),Cs.multiplyMatrices(In,Si),Ni.setMatrixAt(kt*2+Pn,Cs)}Jt(13)<.5?(Si.makeTranslation(.36,0,fo?-.25:0),Cs.multiplyMatrices(In,Si),er.setMatrixAt(kt,Cs)):er.setMatrixAt(kt,xr)}),ao=N;for(let ct of oo)ct.instanceMatrix.needsUpdate=!0,Ot&&(ct.instanceColor.needsUpdate=!0)}let b=[];if(a){let I=new ss({vertexColors:!0}),y=N=>{let j=0;return()=>un(N*13+7,++j)};ie.push(I);for(let N=0;N<(e.saver?8:18);N++){let j=new ke;yd(j,{...Yt},y(N));let D=new pn(B(j.geo()),I),Ot=N%2===0;D.castShadow=!0,m.add(D),b.push({m:D,x:(Ot?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(N>>1)%3],v:(Ot?1:-1)*(8+un(N,4)*6),q:un(N,9)*640})}}function X(I){for(let y of b){y.q+=y.v*I;let N=((y.q-Z)%640+640)%640-260,j=ln(Z+N,y.x,-.8-a),D=ln(Z+N+4,y.x,0);y.m.position.copy(j),y.m.rotation.y=Math.atan2(-(D.z-j.z),D.x-j.x)+(y.v<0?Math.PI:0)}}let _t=new pn(B(new Ii(9,9)),B(new jn({map:w,color:"#fff1cf",transparent:!0,opacity:0,blending:Ws,depthWrite:!1})));m.add(_t);let Z=0,ft=0,ae=0,he=0,ee=1,_e=null,ve="auto",we=null,Ge=0,Ee=0,qe=0,_n=!1,fn=0,an=0,Tn=0,Ae=0,kn=0,$e=!0,Zi=-1,Fn=0,Ui=0,Fi=0,wi=0,Ke=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30}],gn=Ke.map(I=>({...I})),ln=(I,y,N)=>{let j=ha(I),D=Math.hypot(1,j);return new gt(pr(I)-pr(Z)+y/D,N,-(I-Z)+y*j/D)},cn=()=>{let I=1e9;for(let y of $t)I=Math.min(I,Math.abs(y.s-Z));return 1-xn(120,340,I)},En=I=>{let y=bt(I,12);return y?xn(-12,6,Math.min(I-y[0],y[1]-I)):0},xi=0;function ma(I){let y=Sd(I===3&&xi?0:I),N=Z-y.p.z,j=I===1?0:En(N);if(a&&(I===0||I===4&&gn[4].d<60)){let Ht=$t.reduce((kt,Jt)=>Math.min(kt,Math.abs(Jt.s-N)),1e9),ct=1-xn(c+16,c+50,Ht),pe=ln(N,0,0);ct&&(y.p.x=Lt(y.p.x,pe.x+mn(y.p.x-pe.x,-7.6,12.2),ct),y.p.y=Lt(y.p.y,mn(y.p.y,2,4.3),ct))}if(!j)return y;let D=y.p,Ot=ln(N,0,0),St=D.x-Ot.x;if(I===2){let Ht=ln(N-6,-2.55,2.7),ct=ln(N+30,-1.7,2.2);return D.lerp(Ht,j),y.t.lerp(ct,j),y.f=Lt(y.f,62,j),y}return D.x=Lt(D.x,Ot.x+mn(St,-2.5,6.8),j),D.y=Lt(D.y,mn(D.y,.9,5.6),j),y}function Sd(I){let y=mc(Z,Gt/2),N=Tn<Ae,j=cn(),D=gn[I];if(I===0&&j>0&&D.yaw===Ke[0].yaw&&D.pit===Ke[0].pit&&(D={yaw:Lt(D.yaw,2.86,j),pit:Lt(D.pit,.05,j),d:Lt(D.d,27,j)}),I===1){let ue=ln(y-.2,0,3.05),ye=ln(y+70,0,2.2-D.pit*40),me=Math.atan2(ye.x-ue.x,ue.z-ye.z)+D.yaw;return{p:ue,t:new gt(ue.x+Math.sin(me)*70,ye.y,ue.z-Math.cos(me)*70),f:N?72:58}}if(I===2){let ue=1-j,ye=mn(D.d),me=Z+Lt(l?Gt/2-Nt-ni-3.4:Y?Gt/2-Ys-ni-Zn-ni-1.12*Di-1.5:Gt/2-53,Lt(l?Gt/2-Nt*1.5-ni-(l.me?2:0):Y?Gt/2-Ys-ni*1.5-Zn-1:Gt/2-2*Zs-1.5*io-1,Gt*(N?.36:.28),ue),xn(.25,.9,D.d));return{p:ln(me+Lt(2,Lt(-2.5,4,ue),ye),-Math.max(3.4,Lt(6.3,17,ue)*D.d),Lt(1.5,Lt(2.75,3.3,ue),ye)),t:ln(me+Lt(2,Lt(1.2,N?1:8,ue),ye)+D.yaw*40,0,Lt(1.2,1.9,ye)-D.pit*14),f:N?Lt(74,66,ue):Lt(66,52,ue)}}let Ot=I===4&&En(y-10);Ot>.01&&(D={...D,d:Lt(D.d,Math.min(D.d,26),Ot)});let St=I===3?ln(Z+Gt*.18,0,0):I===4?ln(Lt(y-10,Z,xn(60,230,D.d)),0,1.9):ln(y-13,0,2.4),Ht=Math.atan2(ha(y-13),1)+D.yaw+Math.PI,ct=D.d*(N?I===3?1.25:1.12:1),pe=Math.cos(D.pit),kt=new gt(St.x+Math.sin(Ht)*pe*ct,St.y+Math.sin(D.pit)*ct,St.z-Math.cos(Ht)*pe*ct),Jt=Z-kt.z;return kt.y=Math.max(kt.y,(I!==3&&bt(Jt,0)?-9:Dt(Jt,kt.x+pr(Z)-pr(Jt)))+1.6,j>.5&&I===4?2.6:.75),I===0&&(St.y+=1.2,St.x-=Math.sin(Ht)*7*pe,St.z+=Math.cos(Ht)*7*pe),St.y-=ct*(N?.12:.05),{p:kt,t:St,f:N?60:48}}let _r=new gt,Wn=new Fe,iu=new Fe;function wd(I){let y=t.T||{dl:1,gw:0,fr:.5},N=ve==="day"?1:ve==="night"?0:y.dl,j=ve==="auto"?y.gw*Math.min(1,y.dl*3+.25):0;if(we===null)we=N,Ge=j;else{let Ht=e.reduced?1:1-Math.exp(-I*2.2);we+=(N-we)*Ht,Ge+=(j-Ge)*Ht}let D=1-we,Ot=(ve==="auto"?mn(y.fr,.04,.96):.36)*Math.PI;v.top.value.set("#050a1f").lerp(Wn.set("#2f7fd0"),we).lerp(Wn.set("#4a5f9c"),Ge*.6),v.hor.value.set("#1b2a4a").lerp(Wn.set("#c6dff0"),we).lerp(Wn.set("#f3b184"),Ge*.75),v.sunC.value.set("#fff0d0").lerp(Wn.set("#ff9a4a"),Ge).multiplyScalar(we),v.nt.value=D,v.tm.value=an,v.sd.value.set(-Math.cos(Ot)*.9,Math.max(.06,Math.sin(Ot)*.95),.42).normalize(),m.fog.color.copy(v.hor.value),R.material.color.copy(v.hor.value).lerp(Wn.set("#050a1f").lerp(iu.set("#5f86a0"),we),.42);let St=we>.5;p.color.set(St?"#fff1da":"#9fb6ff").lerp(Wn.set("#ffb070"),Ge*.7*we),p.intensity=St?2.7*xn(.5,.9,we)+.05:.75*xn(.5,.1,we)+.05,p.target.position.copy(_r),p.position.copy(_r).addScaledVector(St?v.sd.value:v.md.value,320),_.intensity=Lt(.55,1.55,we),_.color.set("#7f97d8").lerp(Wn.set("#dcecff"),we),_.groundColor.set("#1d2238").lerp(Wn.set("#8f8a68"),we);{let Ht=cn();_.intensity+=Ht*(.35+.75*D),_.color.lerp(Wn.set("#ffe2b4"),Ht*D*.6),_.groundColor.lerp(Wn.set("#a89a80"),Ht*.5)}O.color.setRGB(Lt(1,.13,we),Lt(1,.2,we),Lt(1,.36,we)),T.color.setRGB(Lt(1,.03,we),Lt(1,.035,we),Lt(1,.045,we)),G.envMapIntensity=Lt(.04,.42,we)*(1-Ge*.35),z.envMapIntensity=Lt(.05,.95,we)*(1-Ge*.3),K.color.setScalar(Lt(1,.8,we)),H.opacity=.13*D;for(let Ht of zt)Ht.emissiveIntensity=.55*D;tt.color.set("#59627a").lerp(Wn.set("#3a4048"),we),vt.opacity=.5*D,S.material.opacity=xn(.55,1,D),S.visible=D>.5,d.intensity=D*300,_t.material.opacity=.15+.75*D}let si=0;function Ad(I){let y=En(Z-g.position.z);si=$e?y:si+(y-si)*Math.min(1,I*5),E.material.color.copy(v.hor.value).lerp(Wn.set("#1d2740").lerp(iu.set("#ffffff"),we),.7),!(si<.01)&&(p.intensity*=1-si,_.intensity=Lt(_.intensity,.85,si),_.color.lerp(Wn.set("#ffe6bf"),si),_.groundColor.lerp(Wn.set("#6a5c48"),si),m.fog.color.lerp(Wn.set("#1c1915"),si),T.color.lerp(Wn.setRGB(1,1,1),si),G.envMapIntensity*=1-si*.8,z.envMapIntensity*=1-si*.85,H.opacity=Math.max(H.opacity,.13*si),d.intensity=Math.max(d.intensity,240*si),_t.material.opacity=Math.max(_t.material.opacity,.7*si))}function su(){Fi=ga?0:s(".r3-b").offsetHeight;let I=t,y=(ct,pe)=>{let kt=s(ct);kt.textContent!==pe&&(kt.textContent=pe)},N=ct=>String(ct).padStart(2,"0"),j,D;if(I.done)j="Arrived",D=I.st[I.st.length-1][0];else if(I.halt>=0){let ct=Math.max(0,Math.round(I.left*3600));j="Stopped, leaves in "+(ct>=3600?Math.floor(ct/3600)+" h "+Math.floor(ct%3600/60)+" min":Math.floor(ct/60)+":"+N(ct%60)),D=I.st[I.halt][0]}else{let ct=Math.max(0,I.nx[2]-I.km);j=`Next stop in ${ct<10?ct.toFixed(1):Math.round(ct)} km`,D=I.nx[0]}{let ct=bt(Z+Gt/2-20),pe=Z+Gt/2-20,kt=dt.find(ue=>ue[4]&&pe>ue[0]&&pe<ue[1]),Jt=ue=>ue>=1?ue.toFixed(1)+" km":Math.round(ue*100)*10+" m";y("[data-rt]",ct?(ct[2]||"Tunnel")+", "+Jt(ct[3]):kt?kt[4]:at),y("[data-ld]",I.land||"")}y("[data-v]",String(Math.round(I.kmh))),y("[data-nl]",j),y("[data-nx]",D),y("[data-q]",(I.pct*100).toFixed(1)+"%");let Ot=I.info||{},St=Ot.max||160,Ht=mn(I.kmh/St);y("[data-a]",(Ot.done||Math.round(I.km))+" km done"),y("[data-b]",(Ot.left||Math.round(Math.max(0,I.tot-I.km)))+" km left"),Sc(),y("[data-mx]","up to "+St),s("[data-g]").setAttribute("stroke-dasharray",(Ht*100).toFixed(1)+" 100"),s("[data-h]").style.transform=`rotate(${(180*Ht-90).toFixed(1)}deg)`,y("[data-st]",Ot.status||""),y("[data-tr]",Ot.trip||""),y("[data-al]",Ot.all||""),s("[data-f]").style.width=(I.km/I.tot*100).toFixed(3)+"%"}let lo=i.details!=null?i.details:n.clientWidth>900,ga=!1,ru=0,ou=I=>{ga=I,n.classList.toggle("z",I);let y=s(".r3-h");clearTimeout(ru),y.classList.toggle("y",I),I&&(r.focus({preventScroll:!0}),ru=setTimeout(()=>y.classList.remove("y"),2200))},au=()=>{s("[data-dt]").hidden=!lo,s("[data-i]").setAttribute("aria-pressed",lo)},Rx=()=>ve==="auto"?(t.T?t.T.dl:1)<.5:ve==="night";function Sc(){let I=s("[data-dn]"),y=new Date,N=String(y.getHours()).padStart(2,"0")+":"+String(y.getMinutes()).padStart(2,"0"),j=ve+N;I.dataset.k!==j&&(I.dataset.k=j,I.innerHTML=(ve==="auto"?Ax:ve==="day"?Tx:Ex)+`<span>${ve==="auto"?"Live "+N:ve==="day"?"Day":"Night"}</span>`,I.title=ve==="auto"?"Light follows the real time of day":ve==="day"?"Always day":"Always night",I.setAttribute("aria-label",ve==="auto"?`Light: live time, ${N}. Switch to day`:ve==="day"?"Light: day. Switch to night":"Light: night. Switch to live time"))}function lu(I){if(Ui=3,I===he){Object.assign(gn[I],Ke[I]);return}_e={p:g.position.clone(),t:_r.clone(),f:g.fov},ee=e.reduced?1:0,he=I,I===4&&cn()>.5&&(gn[4].yaw=2.86,gn[4].pit=.06),n.querySelectorAll("[data-c]").forEach(y=>y.setAttribute("aria-pressed",+y.dataset.c===I))}function Td(){let I=n.clientWidth,y=n.clientHeight,N=e.dpr();!I||!y||I===Tn&&y===Ae&&N===kn||(Tn=I,Ae=y,kn=N,o.setPixelRatio(N),o.setSize(I,y,!1),g.aspect=I/y)}function cu(I){if(_n)return;qe=requestAnimationFrame(cu);let y=e.fps();if(!y||I-Ee<1e3/y-3)return;let N=Ee?Math.min(.5,(I-Ee)/1e3):0,j=Math.min(.1,N);Ee=I,an+=j;let D=i.get();if(!D){i.close();return}t=D,t.key!==Bt&&(J(),$e=!0);let Ot=t.km*Xt;if(ft+=(t.kmh/3.6*(Xt/1e3)-ft)*Math.min(1,j*4),$e||Math.abs(Ot-Z)>400){if($e)for(let ye of[...ce.values()])C(ye);Z=Ot,M(Z,99),s(".r3-l").classList.add("x"),$e=!1}else t.halt>=0||t.done?Z+=(Ot-Z)*Math.min(1,j*3):(Z+=ft*j,Z+=(Ot-Z)*Math.min(1,j*1.5));M(Z,1),Td();for(let ye of ce.values())ye.g.position.set(ye.cx-pr(Z),0,Z-ye.s0);ae+=((t.halt>=0?t.doors:t.done&&An.in&&An.ti>2&&An.ti<60?1:0)-ae)*Math.min(1,j*6);for(let ye of Et){let me=mc(Z,ye.off),Le=ln(me+8,0,0),rn=ln(me-8,0,0);if(ye.g.position.set((Le.x+rn.x)/2,ft>1?Math.sin(an*6+ye.off)*.012:0,(Le.z+rn.z)/2),ye.g.rotation.y=Math.atan2(rn.x-Le.x,rn.z-Le.z),ye.sl)ye.sl[0].position.z=-ae*l.DH*.94,ye.sl[1].position.z=ae*l.DH*.94;else if(ye.d)ye.d.position.z=ae*1.24;else if(ye.leaf)for(let Sn of ye.leaf)Sn.rotation.y=ae*1.45}if(bc(Z-Fn),Fn=Z,pa(N),a&&X(N),he===4&&(Ui+=N,!e.reduced&&!Rs.size&&Ui>(cn()>.5?15:3))){let ye=gn[4],me=cn(),Le=Math.min(1,N*1.2)*me;ye.yaw+=N*.16*xn(3,5,Ui)*(1-me)+(Math.round((ye.yaw-2.86)/6.2832)*6.2832+2.86-ye.yaw)*Le,ye.pit+=(.06-ye.pit)*Le}{let ye=bt(Z+Gt/2,0),me=he===3&&ye&&Z-Gt/2>ye[0]+10&&Z+Gt/2<ye[1]-70?1:0;me!==xi&&(xi=me,ee=1)}let St=ma(he);if(ee<1&&_e){ee=Math.min(1,ee+N/1.3);let ye=ee*ee*(3-2*ee);g.position.lerpVectors(_e.p,St.p,ye),_r.lerpVectors(_e.t,St.t,ye),g.fov=Lt(_e.f,St.f,ye)}else g.position.copy(St.p),_r.copy(St.t),g.fov=St.f;wi+=((he===2?cn()*xn(.25,.9,gn[2].d)*Fi:0)-wi)*($e||e.reduced?1:Math.min(1,N*3)),g.lookAt(_r),wi>1?g.setViewOffset(Tn,Ae,0,wi,Tn,Ae):(g.clearViewOffset(),g.updateProjectionMatrix()),A.position.set(g.position.x,0,g.position.z),S.position.copy(A.position),R.position.copy(A.position);let Ht=xt(Z),ct=(Ht[0].sn?1-Ht[2]:0)+(Ht[1].sn?Ht[2]:0);E.visible=ct>.4,E.position.copy(g.position).setY(0);let pe=30+Q(Ht,"far")*1.5;if(R.scale.y=R.scale.y<5?pe:R.scale.y+(pe-R.scale.y)*Math.min(1,j*.4),E.scale.y=R.scale.y,wd(N),Ad(N),p.castShadow&&Zi!==he){Zi=he;let ye=p.shadow.camera,me=he===3?210:75;ye.left=ye.bottom=-me,ye.right=ye.top=me,ye.updateProjectionMatrix()}let kt=mc(Z,Gt/2),Jt=ln(kt+.1,0,Rt),ue=ln(kt+60,0,-1);d.position.copy(Jt),d.target.position.copy(ue),_t.position.copy(Jt),_t.lookAt(g.position),_t.visible=he!==1&&g.position.clone().sub(Jt).dot(ue.sub(Jt))>0,Et[0].g.visible=he!==1||ee<.85,o.render(m,g),I-fn>120&&(fn=I,su())}let Rs=new Map,co=0,vr=null,Ed=()=>he===0||he>=3,hu=(I,y)=>{let N=gn[he];Ui=0,Ed()?(N.yaw+=I,N.pit=mn(N.pit+y,he===3?.2:he===4?-.04:.03,1.5)):(N.yaw=mn(N.yaw-I*.5,-.9,.9),N.pit=mn(N.pit-y*.4,-.16,.14))},wc=I=>{let y=gn[he];Ui=0,he===0?y.d=mn(y.d*I,9,90):he===4?y.d=mn(y.d*I,6.5,260):he===2?y.d=mn(y.d*I,.24,1.8):he===3&&(y.d=mn(y.d*I,70,330))};r.addEventListener("pointerdown",I=>{try{r.setPointerCapture(I.pointerId)}catch{}Rs.set(I.pointerId,[I.clientX,I.clientY]),co=0,vr=Rs.size===1&&I.button===0?[I.clientX,I.clientY,I.timeStamp]:null}),r.addEventListener("pointermove",I=>{let y=Rs.get(I.pointerId);if(!y)return;let N=I.clientX-y[0],j=I.clientY-y[1];if(Rs.set(I.pointerId,[I.clientX,I.clientY]),Rs.size===2){let[D,Ot]=[...Rs.values()],St=Math.hypot(D[0]-Ot[0],D[1]-Ot[1]);co&&wc(co/St),co=St}else hu(N*.006,j*.005)});let uu=I=>{Rs.delete(I.pointerId),co=0};r.addEventListener("pointerup",I=>{uu(I),vr&&I.timeStamp-vr[2]<350&&Math.hypot(I.clientX-vr[0],I.clientY-vr[1])<8&&ou(!ga),vr=null}),r.addEventListener("pointercancel",uu),r.addEventListener("wheel",I=>{I.preventDefault(),wc(Math.exp(I.deltaY*.001))},{passive:!1}),n.addEventListener("click",I=>{let y=I.target.closest("button");y&&(y.dataset.c!=null?lu(+y.dataset.c):y.hasAttribute("data-tt")?i.timetable():y.hasAttribute("data-i")?(lo=!lo,au(),i.onDetails&&i.onDetails(lo)):y.hasAttribute("data-x")?i.close():y.hasAttribute("data-dn")&&(ve={auto:"day",day:"night",night:"auto"}[ve],Sc()))});function fu(I){if(document.querySelector("dialog[open]"))return;let y=document.activeElement,N={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[I.key];if(ga&&(I.key==="Escape"||I.key==="Tab"))I.preventDefault(),ou(!1);else if(I.key==="Escape")I.preventDefault(),i.close();else if(/^[1-5]$/.test(I.key))lu(+I.key-1);else if(N&&y===r)I.preventDefault(),hu(...N);else if(y===r&&/^[+=-]$/.test(I.key))wc(I.key==="-"?1.1:.9);else if(I.key==="Tab"){let j=[...n.querySelectorAll("button,canvas")],D=j.indexOf(y);I.preventDefault(),j[(D+(I.shiftKey?j.length-1:1)+j.length)%j.length].focus()}I.stopImmediatePropagation()}addEventListener("keydown",fu,!0),r.addEventListener("webglcontextlost",I=>{I.preventDefault(),_n||i.close("lost")}),au(),Sc(),J(),su(),s("[data-x]").focus({preventScroll:!0});let Cd=setTimeout(()=>{qe=requestAnimationFrame(cu)},60);return{el:n,close(){if(!_n){_n=!0,clearTimeout(Cd),cancelAnimationFrame(qe),removeEventListener("keydown",fu,!0);for(let I of[...ce.values()])C(I);for(let I of ie)I.dispose();for(let I of[A,S,R,E])I.geometry.dispose(),I.material.dispose();for(let I of[st,et,O,W,tt,G,T,vt,H,rt,yt,x,w])I.dispose();p.shadow.dispose(),o.dispose(),o.forceContextLoss(),n.remove()}},info:()=>({calls:o.info.render.calls,tris:o.info.render.triangles,chunks:ce.size,geo:o.info.memory.geometries,tex:o.info.memory.textures})}}export{rM as open};
