/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js 6fd758050853. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */
var Ku=0,ch=1,ju=2;var ur=1,Qu=2,Qr=3,qs=0,Yn=1,gi=2,fr=0,to=1,Ys=2,hh=3,uh=4,tf=5;var dr=100,ef=101,nf=102,sf=103,rf=104,of=200,af=201,lf=202,cf=203,fh=204,dh=205,hf=206,uf=207,ff=208,df=209,pf=210,mf=211,gf=212,xf=213,_f=214,Ka=0,ja=1,Qa=2,kr=3,tl=4,el=5,nl=6,il=7,Cl=0,vf=1,yf=2,as=0,ph=1,mh=2,gh=3,xh=4,_h=5,vh=6,yh=7;var Mh=300,pr=301,eo=302,no=303,Rl=304,Gr=1e3,ts=1001,sl=1002,Hn=1003,Mf=1004;var ta=1005;var hi=1006,Il=1007;var Ss=1008;var xi=1009,bh=1010,Sh=1011,io=1012,Pl=1013,Xi=1014,Fi=1015,qi=1016,Ll=1017,Dl=1018,mr=1020,wh=35902,Ah=35899,Th=1021,Eh=1022,Yi=1023,Ms=1026,ws=1027,Nl=1028,Ul=1029,Zs=1030,Fl=1031;var Ol=1033,ea=33776,na=33777,ia=33778,sa=33779,Bl=35840,zl=35841,kl=35842,Gl=35843,Vl=36196,Hl=37492,Wl=37496,Xl=37488,ql=37489,ra=37490,Yl=37491,Zl=37808,Jl=37809,$l=37810,Kl=37811,jl=37812,Ql=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,lc=36492,cc=36494,hc=36495,uc=36283,fc=36284,oa=36285,dc=36286;var Ro=2300,rl=2301,Ja=2302,th=2303,eh=2400,nh=2401,ih=2402;var bf=3200;var aa=0,Sf=1,As="",qn="srgb",Io="srgb-linear",Po="linear",fn="srgb";var $a=7680;var wf=519,Af=512,Tf=513,Ef=514,Ch=515,Cf=516,Rf=517,Rh=518,Ih=519,If=35044;var Ph="300 es",Di=2e3,Vr=2001;function Nd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ud(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){let i=Lo("canvas");return i.style.display="block",i}var yu={},Hr=null;function Lh(...i){let t="THREE."+i.shift();Hr?Hr("log",t,...i):console.log(t,...i)}function Lf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=Lf(i);let t="THREE."+i.shift();if(Hr)Hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ge(...i){i=Lf(i);let t="THREE."+i.shift();if(Hr)Hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Co(...i){let t=i.join(" ");t in yu||(yu[t]=!0,Oe(...i))}function Df(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nf={[Ka]:Ka,[Qa]:nl,[tl]:tl,[kr]:el,[ja]:ja,[nl]:Qa,[il]:il,[el]:kr},es=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pc=Math.PI/180,Do=180/Math.PI;function la(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[e&63|128]+$n[e>>8&255]+"-"+$n[e>>16&255]+$n[e>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function Fd(i,t){return(i%t+t)%t}function Lc(i,t,e){return(1-e)*i+e*t}function Uf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Od(i,t){if(t.constructor===Float32Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bd(i,t){if(t.constructor===Float32Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bh=class Bh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=sn(this.x,t.x,e.x),this.y=sn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=sn(this.x,t,e),this.y=sn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bh.prototype.isVector2=!0;var en=Bh,ns=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(f!==x||c!==u||l!==m||h!==g){let p=c*u+l*m+h*g+f*x;p<0&&(u=-u,m=-m,g=-g,x=-x,p=-p);let d=1-a;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);d=Math.sin(d*v)/T,a=Math.sin(a*v)/T,c=c*d+u*a,l=l*d+m*a,h=h*d+g*a,f=f*d+x*a}else{c=c*d+u*a,l=l*d+m*a,h=h*d+g*a,f=f*d+x*a;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*m-l*u,t[e+1]=c*g+h*u+l*f-a*m,t[e+2]=l*g+h*m+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f-u*m*g;break;case"YXZ":this._x=u*h*f+l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f+u*m*g;break;case"ZXY":this._x=u*h*f-l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f-u*m*g;break;case"ZYX":this._x=u*h*f-l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f+u*m*g;break;case"YZX":this._x=u*h*f+l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f-u*m*g;break;case"XZY":this._x=u*h*f-l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f+u*m*g;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zh=class zh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=sn(this.x,t.x,e.x),this.y=sn(this.y,t.y,e.y),this.z=sn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=sn(this.x,t,e),this.y=sn(this.y,t,e),this.z=sn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zh.prototype.isVector3=!0;var gt=zh,Dc=new gt,Mu=new ns,kh=class kh{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],g=n[8],x=s[0],p=s[3],d=s[6],v=s[1],T=s[4],b=s[7],L=s[2],E=s[5],_=s[8];return r[0]=o*x+a*v+c*L,r[3]=o*p+a*T+c*E,r[6]=o*d+a*b+c*_,r[1]=l*x+h*v+f*L,r[4]=l*p+h*T+f*E,r[7]=l*d+h*b+f*_,r[2]=u*x+m*v+g*L,r[5]=u*p+m*T+g*E,r[8]=u*d+m*b+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,m=l*r-o*c,g=e*f+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Co("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(t,e)),this}rotate(t){return Co("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-t)),this}translate(t,e){return Co("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kh.prototype.isMatrix3=!0;var He=kh,Nc=new He,bu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zd(){let i={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fn&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fn&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Io]:{primaries:t,whitePoint:n,transfer:Po,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:t,whitePoint:n,transfer:fn,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),i}var tn=zd();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ar,ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ar===void 0&&(Ar=Lo("canvas")),Ar.width=t.width,Ar.height=t.height;let s=Ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ar}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ys(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ys(e[n]/255)*255):e[n]=ys(e[n]);return{data:e,width:t.width,height:t.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kd=0,Wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=la(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Gd=0,Fc=new gt,ui=class i extends es{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ts,s=ts,r=hi,o=Ss,a=Yi,c=xi,l=i.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=la(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new en(0,0),this.repeat=new en(1,1),this.center=new en(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=Mh;ui.DEFAULT_ANISOTROPY=1;var Gh=class Gh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],g=c[9],x=c[2],p=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,b=(m+1)/2,L=(d+1)/2,E=(h+u)/4,_=(f+x)/4,w=(g+p)/4;return T>b&&T>L?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=_/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=w/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=_/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=sn(this.x,t.x,e.x),this.y=sn(this.y,t.y,e.y),this.z=sn(this.z,t.z,e.z),this.w=sn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=sn(this.x,t,e),this.y=sn(this.y,t,e),this.z=sn(this.z,t,e),this.w=sn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gh.prototype.isVector4=!0;var bn=Gh,al=class extends es{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new bn(0,0,t,e),this.scissorTest=!1,this.viewport=new bn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ui({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},No=class extends ui{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends ui{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var El=class El{constructor(t,e,n,s,r,o,a,c,l,h,f,u,m,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,m,g,x,p)}set(t,e,n,s,r,o,a,c,l,h,f,u,m,g,x,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new El().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),o=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+g*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,m=c*f,g=l*h,x=l*f;e[0]=u+x*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,m=c*f,g=l*h,x=l*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,m=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-m,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,m=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-u*f,e[8]=g*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*c,m=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=o*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vd,t,Hd)}lookAt(t,e,n){let s=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Ns.crossVectors(n,bi),Ns.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Ns.crossVectors(n,bi)),Ns.normalize(),wa.crossVectors(bi,Ns),s[0]=Ns.x,s[4]=wa.x,s[8]=bi.x,s[1]=Ns.y,s[5]=wa.y,s[9]=bi.y,s[2]=Ns.z,s[6]=wa.z,s[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],g=n[2],x=n[6],p=n[10],d=n[14],v=n[3],T=n[7],b=n[11],L=n[15],E=s[0],_=s[4],w=s[8],Q=s[12],O=s[1],V=s[5],tt=s[9],Y=s[13],A=s[2],B=s[6],j=s[10],G=s[14],xt=s[3],H=s[7],rt=s[11],st=s[15];return r[0]=o*E+a*O+c*A+l*xt,r[4]=o*_+a*V+c*B+l*H,r[8]=o*w+a*tt+c*j+l*rt,r[12]=o*Q+a*Y+c*G+l*st,r[1]=h*E+f*O+u*A+m*xt,r[5]=h*_+f*V+u*B+m*H,r[9]=h*w+f*tt+u*j+m*rt,r[13]=h*Q+f*Y+u*G+m*st,r[2]=g*E+x*O+p*A+d*xt,r[6]=g*_+x*V+p*B+d*H,r[10]=g*w+x*tt+p*j+d*rt,r[14]=g*Q+x*Y+p*G+d*st,r[3]=v*E+T*O+b*A+L*xt,r[7]=v*_+T*V+b*B+L*H,r[11]=v*w+T*tt+b*j+L*rt,r[15]=v*Q+T*Y+b*G+L*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],g=t[3],x=t[7],p=t[11],d=t[15],v=c*m-l*u,T=a*m-l*f,b=a*u-c*f,L=o*m-l*h,E=o*u-c*h,_=o*f-a*h;return e*(x*v-p*T+d*b)-n*(g*v-p*L+d*E)+s*(g*T-x*L+d*_)-r*(g*b-x*E+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],g=t[12],x=t[13],p=t[14],d=t[15],v=e*a-n*o,T=e*c-s*o,b=e*l-r*o,L=n*c-s*a,E=n*l-r*a,_=s*l-r*c,w=h*x-f*g,Q=h*p-u*g,O=h*d-m*g,V=f*p-u*x,tt=f*d-m*x,Y=u*d-m*p,A=v*Y-T*tt+b*V+L*O-E*Q+_*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/A;return t[0]=(a*Y-c*tt+l*V)*B,t[1]=(s*tt-n*Y-r*V)*B,t[2]=(x*_-p*E+d*L)*B,t[3]=(u*E-f*_-m*L)*B,t[4]=(c*O-o*Y-l*Q)*B,t[5]=(e*Y-s*O+r*Q)*B,t[6]=(p*b-g*_-d*T)*B,t[7]=(h*_-u*b+m*T)*B,t[8]=(o*tt-a*O+l*w)*B,t[9]=(n*O-e*tt-r*w)*B,t[10]=(g*E-x*b+d*v)*B,t[11]=(f*b-h*E-m*v)*B,t[12]=(a*Q-o*V-c*w)*B,t[13]=(e*V-n*Q+s*w)*B,t[14]=(x*T-g*L-p*v)*B,t[15]=(h*L-f*T+u*v)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,m=r*h,g=r*f,x=o*h,p=o*f,d=a*f,v=c*l,T=c*h,b=c*f,L=n.x,E=n.y,_=n.z;return s[0]=(1-(x+d))*L,s[1]=(m+b)*L,s[2]=(g-T)*L,s[3]=0,s[4]=(m-b)*E,s[5]=(1-(u+d))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(g+T)*_,s[9]=(p-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Tr.set(s[0],s[1],s[2]).length(),a=Tr.set(s[4],s[5],s[6]).length(),c=Tr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zi.copy(this);let l=1/o,h=1/a,f=1/c;return zi.elements[0]*=l,zi.elements[1]*=l,zi.elements[2]*=l,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=f,zi.elements[9]*=f,zi.elements[10]*=f,e.setFromRotationMatrix(zi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Di,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Di)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Vr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Di,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Di)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Vr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};El.prototype.isMatrix4=!0;var on=El,Tr=new gt,zi=new on,Vd=new gt(0,0,0),Hd=new gt(1,1,1),Ns=new gt,wa=new gt,bi=new gt,wu=new on,Au=new ns,is=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-sn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(sn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Au.setFromEuler(this),this.setFromQuaternion(Au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wd=0,Tu=new gt,Er=new ns,ms=new on,Aa=new gt,Mo=new gt,Xd=new gt,qd=new ns,Eu=new gt(1,0,0),Cu=new gt(0,1,0),Ru=new gt(0,0,1),Iu={type:"added"},Yd={type:"removed"},Cr={type:"childadded",child:null},Oc={type:"childremoved",child:null},Un=class i extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=la(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new gt,e=new is,n=new ns,s=new gt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new on},normalMatrix:{value:new He}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(Eu,t)}rotateY(t){return this.rotateOnAxis(Cu,t)}rotateZ(t){return this.rotateOnAxis(Ru,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eu,t)}translateY(t){return this.translateOnAxis(Cu,t)}translateZ(t){return this.translateOnAxis(Ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Aa.copy(t):Aa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(Mo,Aa,this.up):ms.lookAt(Aa,Mo,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(ms),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iu),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yd),Oc.child=t,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iu),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,Xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Un.DEFAULT_UP=new gt(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zd={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new gt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new gt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new gt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new gt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),d=this._getHandJoint(l,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&u>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function Bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Be=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,tn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=tn.workingColorSpace){return this.r=t,this.g=e,this.b=n,tn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=tn.workingColorSpace){if(t=Fd(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bc(o,r,t+1/3),this.g=Bc(o,r,t),this.b=Bc(o,r,t-1/3)}return tn.colorSpaceToWorking(this,s),this}setStyle(t,e=qn){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qn){let n=Ff[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qn){return tn.workingToColorSpace(Kn.copy(this),t),Math.round(sn(Kn.r*255,0,255))*65536+Math.round(sn(Kn.g*255,0,255))*256+Math.round(sn(Kn.b*255,0,255))}getHexString(t=qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=tn.workingColorSpace){tn.workingToColorSpace(Kn.copy(this),e);let n=Kn.r,s=Kn.g,r=Kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=tn.workingColorSpace){return tn.workingToColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=qn){tn.workingToColorSpace(Kn.copy(this),t);let e=Kn.r,n=Kn.g,s=Kn.b;return t!==qn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Us),this.setHSL(Us.h+t,Us.s+e,Us.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Us),t.getHSL(Ta);let n=Lc(Us.h,Ta.h,e),s=Lc(Us.s,Ta.s,e),r=Lc(Us.l,Ta.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new Be;Be.NAMES=Ff;var Fo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Oo=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ki=new gt,gs=new gt,zc=new gt,xs=new gt,Rr=new gt,Ir=new gt,Pu=new gt,kc=new gt,Gc=new gt,Vc=new gt,Hc=new bn,Wc=new bn,Xc=new bn,zs=class i{constructor(t=new gt,e=new gt,n=new gt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ki.subVectors(t,e),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ki.subVectors(s,e),gs.subVectors(n,e),zc.subVectors(t,e);let o=ki.dot(ki),a=ki.dot(gs),c=ki.dot(zc),l=gs.dot(gs),h=gs.dot(zc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,xs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xs.x),c.addScaledVector(o,xs.y),c.addScaledVector(a,xs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Hc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Hc.fromBufferAttribute(t,e),Wc.fromBufferAttribute(t,n),Xc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Hc,r.x),o.addScaledVector(Wc,r.y),o.addScaledVector(Xc,r.z),o}static isFrontFacing(t,e,n,s){return ki.subVectors(n,e),gs.subVectors(t,e),ki.cross(gs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),ki.cross(gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Rr.subVectors(s,n),Ir.subVectors(r,n),kc.subVectors(t,n);let c=Rr.dot(kc),l=Ir.dot(kc);if(c<=0&&l<=0)return e.copy(n);Gc.subVectors(t,s);let h=Rr.dot(Gc),f=Ir.dot(Gc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Rr,o);Vc.subVectors(t,r);let m=Rr.dot(Vc),g=Ir.dot(Vc);if(g>=0&&m<=g)return e.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ir,a);let p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return Pu.subVectors(r,s),a=(f-h)/(f-h+(m-g)),e.copy(s).addScaledVector(Pu,a);let d=1/(p+x+u);return o=x*d,a=u*d,e.copy(n).addScaledVector(Rr,o).addScaledVector(Ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ss=class{constructor(t=new gt(1/0,1/0,1/0),e=new gt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gi):Gi.fromBufferAttribute(r,o),Gi.applyMatrix4(t.matrixWorld),this.expandByPoint(Gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gi),Gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bo),Ca.subVectors(this.max,bo),Pr.subVectors(t.a,bo),Lr.subVectors(t.b,bo),Dr.subVectors(t.c,bo),Fs.subVectors(Lr,Pr),Os.subVectors(Dr,Lr),or.subVectors(Pr,Dr);let e=[0,-Fs.z,Fs.y,0,-Os.z,Os.y,0,-or.z,or.y,Fs.z,0,-Fs.x,Os.z,0,-Os.x,or.z,0,-or.x,-Fs.y,Fs.x,0,-Os.y,Os.x,0,-or.y,or.x,0];return!qc(e,Pr,Lr,Dr,Ca)||(e=[1,0,0,0,1,0,0,0,1],!qc(e,Pr,Lr,Dr,Ca))?!1:(Ra.crossVectors(Fs,Os),e=[Ra.x,Ra.y,Ra.z],qc(e,Pr,Lr,Dr,Ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_s),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_s=[new gt,new gt,new gt,new gt,new gt,new gt,new gt,new gt],Gi=new gt,Ea=new ss,Pr=new gt,Lr=new gt,Dr=new gt,Fs=new gt,Os=new gt,or=new gt,bo=new gt,Ca=new gt,Ra=new gt,ar=new gt;function qc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ar.fromArray(i,r);let a=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),c=t.dot(ar),l=e.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Nn=new gt,Ia=new en,Jd=0,Hi=class extends es{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=If,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix3(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Od(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bd(t,this.array)}};var Bo=class extends Hi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zo=class extends Hi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ln=class extends Hi{constructor(t,e,n){super(new Float32Array(t),e,n)}},$d=new ss,So=new gt,Yc=new gt,rs=class{constructor(t=new gt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$d.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add(Yc)),this.expandByPoint(So.copy(t.center).sub(Yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kd=0,Li=new on,Zc=new Un,Nr=new gt,Si=new ss,wo=new ss,Vn=new gt,Fn=class i extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=la(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nd(t)?zo:Bo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,n){return Li.makeTranslation(t,e,n),this.applyMatrix4(Li),this}scale(t,e,n){return Li.makeScale(t,e,n),this.applyMatrix4(Li),this}lookAt(t){return Zc.lookAt(t),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ln(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new gt(-1/0,-1/0,-1/0),new gt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new gt,1/0);return}if(t){let n=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Vn.addVectors(Si.min,wo.min),Si.expandByPoint(Vn),Vn.addVectors(Si.max,wo.max),Si.expandByPoint(Vn)):(Si.expandByPoint(wo.min),Si.expandByPoint(wo.max))}Si.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Vn.fromBufferAttribute(a,l),c&&(Nr.fromBufferAttribute(t,l),Vn.add(Nr)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Hi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let Q=0;Q<n.count;Q++)a[Q]=new gt,c[Q]=new gt;let h=new gt,f=new gt,u=new gt,m=new en,g=new en,x=new en,p=new gt,d=new gt;function v(Q,O,V){l[Q]=l[O]=l[V]=1,h.fromBufferAttribute(n,Q),f.fromBufferAttribute(n,O),u.fromBufferAttribute(n,V),m.fromBufferAttribute(r,Q),g.fromBufferAttribute(r,O),x.fromBufferAttribute(r,V),f.sub(h),u.sub(h),g.sub(m),x.sub(m);let tt=1/(g.x*x.y-x.x*g.y);isFinite(tt)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(tt),d.copy(u).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(tt),a[Q].add(p),a[O].add(p),a[V].add(p),c[Q].add(d),c[O].add(d),c[V].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let Q=0,O=T.length;Q<O;++Q){let V=T[Q],tt=V.start,Y=V.count;for(let A=tt,B=tt+Y;A<B;A+=3)v(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let b=new gt,L=new gt,E=new gt,_=new gt;function w(Q){E.fromBufferAttribute(s,Q),_.copy(E);let O=a[Q];b.copy(O),b.sub(E.multiplyScalar(E.dot(O))).normalize(),L.crossVectors(_,O);let tt=L.dot(c[Q])<0?-1:1;o.setXYZW(Q,b.x,b.y,b.z,tt)}for(let Q=0,O=n.count;Q<O;++Q)l[Q]&&w(Q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Hi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new gt,r=new gt,o=new gt,a=new gt,c=new gt,l=new gt,h=new gt,f=new gt;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vn.fromBufferAttribute(t,e),Vn.normalize(),t.setXYZ(e,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),m=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let d=0;d<h;d++)u[g++]=l[m++]}return new Hi(u,h,f)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jc=new gt,jd=new gt,Qd=new He,Vi=class{constructor(t=new gt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jc.subVectors(n,e).cross(jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qd.getNormalMatrix(t),s=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},tp=0,Wi=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=la(),this.name="",this.type="Material",this.blending=to,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=dh,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new en().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new en().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var vs=new gt,$c=new gt,Pa=new gt,La=new gt,qr=class{constructor(t=new gt,e=new gt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vs.copy(this.origin).addScaledVector(this.direction,e),vs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$c.copy(t).add(e).multiplyScalar(.5),Pa.copy(e).sub(t).normalize(),La.copy(this.origin).sub($c);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Pa),a=La.dot(this.direction),c=-La.dot(Pa),l=La.lengthSq(),h=Math.abs(1-o*o),f,u,m,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,m=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy($c).addScaledVector(Pa,u),m}intersectSphere(t,e){if(t.radius<0)return null;vs.subVectors(t.center,this.origin);let n=vs.dot(this.direction),s=vs.dot(vs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,m=t.z-o.z,g=e.x-o.x,x=e.y-o.y,p=e.z-o.z,d=n.x-o.x,v=n.y-o.y,T=n.z-o.z,b=Math.abs(c),L=Math.abs(l),E=Math.abs(h),_,w,Q,O,V,tt,Y,A,B,j,G,xt;if(b>=L&&b>=E?(Q=c,tt=f,B=g,xt=d,c>=0?(_=l,w=h,O=u,V=m,Y=x,A=p,j=v,G=T):(_=h,w=l,O=m,V=u,Y=p,A=x,j=T,G=v)):L>=E?(Q=l,tt=u,B=x,xt=v,l>=0?(_=h,w=c,O=m,V=f,Y=p,A=g,j=T,G=d):(_=c,w=h,O=f,V=m,Y=g,A=p,j=d,G=T)):(Q=h,tt=m,B=p,xt=T,h>=0?(_=c,w=l,O=f,V=u,Y=g,A=x,j=d,G=v):(_=l,w=c,O=u,V=f,Y=x,A=g,j=v,G=d)),Q===0)return null;let H=_/Q,rt=w/Q,st=1/Q,St=O-H*tt,Bt=V-rt*tt,lt=Y-H*B,Ot=A-rt*B,ae=j-H*xt,Zt=G-rt*xt,qt=ae*Ot-Zt*lt,pt=St*Zt-Bt*ae,Nt=lt*Bt-Ot*St;if(s){if(qt<0||pt<0||Nt<0)return null}else if((qt<0||pt<0||Nt<0)&&(qt>0||pt>0||Nt>0))return null;let F=qt+pt+Nt;if(F===0)return null;let I=st*(qt*tt+pt*B+Nt*xt);return(F>0?I<0:I>0)?null:this.at(I/F,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lu=new on,lr=new qr,Da=new rs,Du=new gt,Na=new gt,Ua=new gt,Fa=new gt,Kc=new gt,Oa=new gt,Nu=new gt,Ba=new gt,mn=class extends Un{constructor(t=new Fn,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Kc.fromBufferAttribute(f,t),o?Oa.addScaledVector(Kc,h):Oa.addScaledVector(Kc.sub(e),h))}e.add(Oa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(Da.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Da,Du)===null||lr.origin.distanceToSquared(Du)>(t.far-t.near)**2))&&(Lu.copy(r).invert(),lr.copy(t.ray).applyMatrix4(Lu),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],d=o[p.materialIndex],v=Math.max(p.start,m.start),T=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let b=v,L=T;b<L;b+=3){let E=a.getX(b),_=a.getX(b+1),w=a.getX(b+2);s=za(this,d,t,n,l,h,f,E,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let v=a.getX(p),T=a.getX(p+1),b=a.getX(p+2);s=za(this,o,t,n,l,h,f,v,T,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],d=o[p.materialIndex],v=Math.max(p.start,m.start),T=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let b=v,L=T;b<L;b+=3){let E=b,_=b+1,w=b+2;s=za(this,d,t,n,l,h,f,E,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let v=p,T=p+1,b=p+2;s=za(this,o,t,n,l,h,f,v,T,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function ep(i,t,e,n,s,r,o,a){let c;if(t.side===Yn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===qs,a),c===null)return null;Ba.copy(a),Ba.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ba);return l<e.near||l>e.far?null:{distance:l,point:Ba.clone(),object:i}}function za(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Na),i.getVertexPosition(c,Ua),i.getVertexPosition(l,Fa);let h=ep(i,t,e,n,Na,Ua,Fa,Nu);if(h){let f=new gt;zs.getBarycoord(Nu,Na,Ua,Fa,f),s&&(h.uv=zs.getInterpolatedAttribute(s,a,c,l,f,new en)),r&&(h.uv1=zs.getInterpolatedAttribute(r,a,c,l,f,new en)),o&&(h.normal=zs.getInterpolatedAttribute(o,a,c,l,f,new gt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new gt,materialIndex:0};zs.getNormal(Na,Ua,Fa,u.normal),h.face=u,h.barycoord=f}return h}var ko=class extends ui{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Hn,h=Hn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Go=class extends Hi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ur=new on,Uu=new on,ka=[],Fu=new ss,np=new on,Ao=new mn,To=new rs,ks=class extends mn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Go(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,np)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ur),Fu.copy(t.boundingBox).applyMatrix4(Ur),this.boundingBox.union(Fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ur),To.copy(t.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),t.ray.intersectsSphere(To)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),Uu.multiplyMatrices(n,Ur),Ao.matrixWorld=Uu,Ao.raycast(t,ka);for(let o=0,a=ka.length;o<a;o++){let c=ka[o];c.instanceId=r,c.object=this,e.push(c)}ka.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ko(new Float32Array(s*this.count),s,this.count,Nl,Fi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cr=new rs,ip=new en(.5,.5),Ga=new gt,Gs=class{constructor(t=new Vi,e=new Vi,n=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],m=r[7],g=r[8],x=r[9],p=r[10],d=r[11],v=r[12],T=r[13],b=r[14],L=r[15];if(s[0].setComponents(l-o,m-h,d-g,L-v).normalize(),s[1].setComponents(l+o,m+h,d+g,L+v).normalize(),s[2].setComponents(l+a,m+f,d+x,L+T).normalize(),s[3].setComponents(l-a,m-f,d-x,L-T).normalize(),n)s[4].setComponents(c,u,p,b).normalize(),s[5].setComponents(l-c,m-u,d-p,L-b).normalize();else if(s[4].setComponents(l-c,m-u,d-p,L-b).normalize(),e===Di)s[5].setComponents(l+c,m+u,d+p,L+b).normalize();else if(e===Vr)s[5].setComponents(c,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=ip.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ga.x=s.normal.x>0?t.max.x:t.min.x,Ga.y=s.normal.y>0?t.max.y:t.min.y,Ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ou=new on,cl=class i{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ou.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gs),n[s].setFromProjectionMatrix(Ou,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Yr=class extends Wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},hl=new gt,ul=new gt,Bu=new on,Eo=new qr,Va=new rs,jc=new gt,zu=new gt,fl=class extends Un{constructor(t=new Fn,e=new Yr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)hl.fromBufferAttribute(e,s-1),ul.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=hl.distanceTo(ul);t.setAttribute("lineDistance",new ln(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,t.ray.intersectsSphere(Va)===!1)return;Bu.copy(s).invert(),Eo.copy(t.ray).applyMatrix4(Bu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=l){let d=h.getX(x),v=h.getX(x+1),T=Ha(this,t,Eo,c,d,v,x);T&&e.push(T)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(m),d=Ha(this,t,Eo,c,x,p,g-1);d&&e.push(d)}}else{let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=l){let d=Ha(this,t,Eo,c,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){let x=Ha(this,t,Eo,c,g-1,m,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ha(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(hl.fromBufferAttribute(a,s),ul.fromBufferAttribute(a,r),e.distanceSqToSegment(hl,ul,jc,zu)>n)return;jc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(jc);if(!(l<t.near||l>t.far))return{distance:l,point:zu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ku=new gt,Gu=new gt,Vo=class extends fl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ku.fromBufferAttribute(e,s),Gu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ku.distanceTo(Gu);t.setAttribute("lineDistance",new ln(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hr=class extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vu=new on,sh=new qr,Wa=new rs,Xa=new gt,Zr=class extends Un{constructor(t=new Fn,e=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,t.ray.intersectsSphere(Wa)===!1)return;Vu.copy(s).invert(),sh.copy(t.ray).applyMatrix4(Vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=u,x=m;g<x;g++){let p=l.getX(g);Xa.fromBufferAttribute(f,p),Hu(Xa,p,c,s,t,e,this)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=u,x=m;g<x;g++)Xa.fromBufferAttribute(f,g),Hu(Xa,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hu(i,t,e,n,s,r,o){let a=sh.distanceSqToPoint(i);if(a<e){let c=new gt;sh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ho=class extends ui{constructor(t=[],e=pr,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jr=class extends ui{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bs=class extends ui{constructor(t,e,n=Xi,s,r,o,a=Hn,c=Hn,l,h=Ms,f=1){if(h!==Ms&&h!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Wo=class extends bs{constructor(t,e=Xi,n=pr,s,r,o=Hn,a=Hn,c,l=Ms){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xo=class extends ui{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$r=class i extends Fn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ln(l,3)),this.setAttribute("normal",new ln(h,3)),this.setAttribute("uv",new ln(f,2));function g(x,p,d,v,T,b,L,E,_,w,Q){let O=b/_,V=L/w,tt=b/2,Y=L/2,A=E/2,B=_+1,j=w+1,G=0,xt=0,H=new gt;for(let rt=0;rt<j;rt++){let st=rt*V-Y;for(let St=0;St<B;St++){let Bt=St*O-tt;H[x]=Bt*v,H[p]=st*T,H[d]=A,l.push(H.x,H.y,H.z),H[x]=0,H[p]=0,H[d]=E>0?1:-1,h.push(H.x,H.y,H.z),f.push(St/_),f.push(1-rt/w),G+=1}}for(let rt=0;rt<w;rt++)for(let st=0;st<_;st++){let St=u+st+B*rt,Bt=u+st+B*(rt+1),lt=u+(st+1)+B*(rt+1),Ot=u+(st+1)+B*rt;c.push(St,Bt,Ot),c.push(Bt,lt,Ot),xt+=6}a.addGroup(m,xt,Q),m+=xt,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ni=class i extends Fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,m=[],g=[],x=[],p=[];for(let d=0;d<h;d++){let v=d*u-o;for(let T=0;T<l;T++){let b=T*f-r;g.push(b,-v,0),x.push(0,0,1),p.push(T/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<a;v++){let T=v+l*d,b=v+l*(d+1),L=v+1+l*(d+1),E=v+1+l*d;m.push(T,b,E),m.push(b,L,E)}this.setIndex(m),this.setAttribute("position",new ln(g,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var qo=class i extends Fn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new gt,u=new gt,m=[],g=[],x=[],p=[];for(let d=0;d<=n;d++){let v=[],T=d/n,b=o+T*a,L=t*Math.cos(b),E=Math.sqrt(t*t-L*L),_=0;d===0&&o===0?_=.5/e:d===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let Q=w/e,O=s+Q*r;f.x=-E*Math.cos(O),f.y=L,f.z=E*Math.sin(O),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(Q+_,1-T),v.push(l++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let T=h[d][v+1],b=h[d][v],L=h[d+1][v],E=h[d+1][v+1];(d!==0||o>0)&&m.push(T,b,E),(d!==n-1||c<Math.PI)&&m.push(b,L,E)}this.setIndex(m),this.setAttribute("position",new ln(g,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function gr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wu(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ti(i){let t={};for(let e=0;e<i.length;e++){let n=gr(i[e]);for(let s in n)t[s]=n[s]}return t}function Wu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:tn.workingColorSpace}var Of={clone:gr,merge:ti},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new en().fromArray(s.value);break;case"v3":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new He().fromArray(s.value);break;case"m4":this.uniforms[n].value=new on().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dl=class extends Ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vs=class extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new en(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var os=class extends Wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new en(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pl=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ml=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nh:r=t,a=2*e-n;break;case ih:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nh:o=t,c=2*n-e;break;case ih:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,d=-u*p+2*u*x-u*g,v=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,T=(-1-m)*p+(1.5+m)*x+.5*g,b=m*p-m*x;for(let L=0;L!==a;++L)r[L]=d*o[h+L]+v*o[l+L]+T*o[c+L]+b*o[f+L];return r}},xl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},_l=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vl=class extends Hs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),x=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*x+o[c+p]*g;return r}let u=a*2,m=t-1;for(let g=0;g!==a;++g){let x=o[l+g],p=o[c+g],d=m*u+g*2,v=f[d],T=f[d+1],b=t*u+g*2,L=h[b],E=h[b+1],_=lp(n,e,v,L,s);r[g]=Bf(_,x,T,E,p)}return r}};function Bf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ap(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function lp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Bf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=ap(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fr(e,this.TimeBufferType),this.values=Fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fr(t.times,Array),values:Fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),qa(t.settings)&&(n.settings={inTangents:Fr(t.settings.inTangents,Array),outTangents:Fr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case rl:e=this.InterpolantFactoryMethodLinear;break;case Ja:e=this.InterpolantFactoryMethodSmooth;break;case th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return Ja;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;qa(this.settings)&&(Xu(this.settings.inTangents,t),Xu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;qa(this.settings)&&(qu(this.settings.inTangents,t),qu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ge("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ge("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ud(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ge("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,m=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=rl;var Ws=class extends Ai{constructor(t,e,n){super(t,e,n)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ro;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}};yl.prototype.ValueTypeName="color";var Ml=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="number";var bl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ns.slerpFlat(r,0,o,l-a,o,l,c);return r}},Yo=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends Ai{constructor(t,e,n){super(t,e,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Ro;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="vector";var wl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zf=new wl,Al=class{constructor(t){this.manager=t!==void 0?t:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends Un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Zo=class extends Kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Qc=new on,Yu=new gt,Zu=new gt,Jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new en(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new en(1,1),this._viewportCount=1,this._viewports=[new bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yu),Zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Qc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Qc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ya=new gt,Za=new ns,Qi=new gt,$o=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ya,Za,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ya,Za,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,Qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bs=new gt,Ju=new en,$u=new en,jn=class extends $o{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(Pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,$u),e.subVectors($u,Ju)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rh=class extends Jo{constructor(){super(new jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Do*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ko=class extends Kr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new rh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var jo=class extends $o{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oh=class extends Jo{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qo=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Or=-90,Br=1,jr=class extends Un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jn(Or,Br,t,e);s.layers=this.layers,this.add(s);let r=new jn(Or,Br,t,e);r.layers=this.layers,this.add(r);let o=new jn(Or,Br,t,e);o.layers=this.layers,this.add(o);let a=new jn(Or,Br,t,e);a.layers=this.layers,this.add(a);let c=new jn(Or,Br,t,e);c.layers=this.layers,this.add(c);let l=new jn(Or,Br,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Tl=class extends jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",cp=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",hp="[^"+Uh.replace("\\.","")+"]",up=/((?:WC+[\/:])*)/.source.replace("WC",Fh),fp=/(WCOD+)?/.source.replace("WCOD",hp),dp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),mp=new RegExp("^"+up+fp+dp+pp+"$"),gp=["material","materials","bones","map"],ah=class{constructor(t,e,n){let s=n||vn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},vn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cp,"")}static parseTrackName(t){let e=mp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ge("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vn.Composite=ah;vn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vn.prototype.GetterByBindingType=[vn.prototype._getValue_direct,vn.prototype._getValue_array,vn.prototype._getValue_arrayElement,vn.prototype._getValue_toArray];vn.prototype.SetterByBindingTypeAndVersioning=[[vn.prototype._setValue_direct,vn.prototype._setValue_direct_setNeedsUpdate,vn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_array,vn.prototype._setValue_array_setNeedsUpdate,vn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_arrayElement,vn.prototype._setValue_arrayElement_setNeedsUpdate,vn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_fromArray,vn.prototype._setValue_fromArray_setNeedsUpdate,vn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ox=new Float32Array(1);var Vh=class Vh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Vh.prototype.isMatrix2=!0;var lh=Vh;function Oh(i,t,e,n){let s=xp(n);switch(e){case Th:return i*t;case Nl:return i*t/s.components*s.byteLength;case Ul:return i*t/s.components*s.byteLength;case Zs:return i*t*2/s.components*s.byteLength;case Fl:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case Yi:return i*t*4/s.components*s.byteLength;case Ol:return i*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:case Gl:return Math.max(i,16)*Math.max(t,8)/4;case Bl:case kl:return Math.max(i,8)*Math.max(t,8)/2;case Vl:case Hl:case Xl:case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wl:case ra:case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lc:case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oa:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xp(i){switch(i){case xi:case bh:return{byteLength:1,components:1};case io:case Sh:case qi:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Xi:case Pl:case Fi:return{byteLength:4,components:1};case wh:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ad(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vp(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<f.length;m++){let g=f[u],x=f[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let m=0,g=f.length;m<g;m++){let x=f[m];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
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
#endif`,xm=`uniform sampler2D dfgLUT;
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
}`,_m=`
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s0=`float getShadowMask() {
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
}`,r0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,a0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y0=`uniform sampler2D t2D;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform float backgroundBlurriness;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,T0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,C0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,F0=`#define LAMBERT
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
}`,O0=`#define MATCAP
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
}`,B0=`#define MATCAP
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
}`,z0=`#define NORMAL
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
}`,k0=`#define NORMAL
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
}`,G0=`#define PHONG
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
}`,V0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,W0=`#define STANDARD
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
}`,X0=`#define TOON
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
}`,q0=`#define TOON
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
}`,Y0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,$0=`uniform vec3 color;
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
}`,K0=`uniform float rotation;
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
}`,j0=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:yp,alphahash_pars_fragment:Mp,alphamap_fragment:bp,alphamap_pars_fragment:Sp,alphatest_fragment:wp,alphatest_pars_fragment:Ap,aomap_fragment:Tp,aomap_pars_fragment:Ep,batching_pars_vertex:Cp,batching_vertex:Rp,begin_vertex:Ip,beginnormal_vertex:Pp,bsdfs:Lp,iridescence_fragment:Dp,bumpmap_pars_fragment:Np,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Fp,clipping_planes_pars_vertex:Op,clipping_planes_vertex:Bp,color_fragment:zp,color_pars_fragment:kp,color_pars_vertex:Gp,color_vertex:Vp,common:Hp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:qp,emissivemap_fragment:Yp,emissivemap_pars_fragment:Zp,colorspace_fragment:Jp,colorspace_pars_fragment:$p,envmap_fragment:Kp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Qp,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:nm,fog_pars_vertex:im,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:om,lightmap_pars_fragment:am,lights_lambert_fragment:lm,lights_lambert_pars_fragment:cm,lights_pars_begin:hm,lights_toon_fragment:fm,lights_toon_pars_fragment:dm,lights_phong_fragment:pm,lights_phong_pars_fragment:mm,lights_physical_fragment:gm,lights_physical_pars_fragment:xm,lights_fragment_begin:_m,lights_fragment_maps:vm,lights_fragment_end:ym,lightprobes_pars_fragment:Mm,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:wm,logdepthbuf_vertex:Am,map_fragment:Tm,map_pars_fragment:Em,map_particle_fragment:Cm,map_particle_pars_fragment:Rm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Lm,morphcolor_vertex:Dm,morphnormal_vertex:Nm,morphtarget_pars_vertex:Um,morphtarget_vertex:Fm,normal_fragment_begin:Om,normal_fragment_maps:Bm,normal_pars_fragment:zm,normal_pars_vertex:km,normal_vertex:Gm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:qm,opaque_fragment:Ym,packing:Zm,premultiplied_alpha_fragment:Jm,project_vertex:$m,dithering_fragment:Km,dithering_pars_fragment:jm,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:t0,shadowmap_pars_fragment:e0,shadowmap_pars_vertex:n0,shadowmap_vertex:i0,shadowmask_pars_fragment:s0,skinbase_vertex:r0,skinning_pars_vertex:o0,skinning_vertex:a0,skinnormal_vertex:l0,specularmap_fragment:c0,specularmap_pars_fragment:h0,tonemapping_fragment:u0,tonemapping_pars_fragment:f0,transmission_fragment:d0,transmission_pars_fragment:p0,uv_pars_fragment:m0,uv_pars_vertex:g0,uv_vertex:x0,worldpos_vertex:_0,background_vert:v0,background_frag:y0,backgroundCube_vert:M0,backgroundCube_frag:b0,cube_vert:S0,cube_frag:w0,depth_vert:A0,depth_frag:T0,distance_vert:E0,distance_frag:C0,equirect_vert:R0,equirect_frag:I0,linedashed_vert:P0,linedashed_frag:L0,meshbasic_vert:D0,meshbasic_frag:N0,meshlambert_vert:U0,meshlambert_frag:F0,meshmatcap_vert:O0,meshmatcap_frag:B0,meshnormal_vert:z0,meshnormal_frag:k0,meshphong_vert:G0,meshphong_frag:V0,meshphysical_vert:H0,meshphysical_frag:W0,meshtoon_vert:X0,meshtoon_frag:q0,points_vert:Y0,points_frag:Z0,shadow_vert:J0,shadow_frag:$0,sprite_vert:K0,sprite_frag:j0},Me={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new en(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new en(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},cs={basic:{uniforms:ti([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:ti([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:ti([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:ti([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:ti([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Be(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:ti([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:ti([Me.points,Me.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:ti([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:ti([Me.common,Me.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:ti([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:ti([Me.sprite,Me.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:ti([Me.common,Me.displacementmap,{referencePosition:{value:new gt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:ti([Me.lights,Me.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};cs.physical={uniforms:ti([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new en(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new en},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new en},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var pc={r:0,b:0,g:0},Q0=new on,ld=new He;ld.set(-1,0,0,0,1,0,0,0,1);function tg(i,t,e,n,s,r){let o=new Be(0),a=s===!0?0:1,c,l,h=null,f=0,u=null;function m(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let b=v.backgroundBlurriness>0;T=t.get(T,b)}return T}function g(v){let T=!1,b=m(v);b===null?p(o,a):b&&b.isColor&&(p(b,1),T=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,T){let b=m(T);b&&b.isCubeTexture?(l===void 0&&(l=new mn(new $r(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:gr(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(L,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ld),l.material.toneMapped=tn.getTransfer(b.colorSpace)!==fn,(h!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new mn(new Ni(2,2),new Ui({name:"BackgroundMaterial",uniforms:gr(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=tn.getTransfer(b.colorSpace)!==fn,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,T){v.getRGB(pc,Nh(i)),e.buffers.color.setClear(pc.r,pc.g,pc.b,T,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,T=1){o.set(v),a=T,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:g,addToRenderList:x,dispose:d}}function eg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(V,tt,Y,A,B){let j=!1,G=f(V,A,Y,tt);r!==G&&(r=G,l(r.object)),j=m(V,A,Y,B),j&&g(V,A,Y,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,b(V,tt,Y,A),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(V){return i.bindVertexArray(V)}function h(V){return i.deleteVertexArray(V)}function f(V,tt,Y,A){let B=A.wireframe===!0,j=n[tt.id];j===void 0&&(j={},n[tt.id]=j);let G=V.isInstancedMesh===!0?V.id:0,xt=j[G];xt===void 0&&(xt={},j[G]=xt);let H=xt[Y.id];H===void 0&&(H={},xt[Y.id]=H);let rt=H[B];return rt===void 0&&(rt=u(c()),H[B]=rt),rt}function u(V){let tt=[],Y=[],A=[];for(let B=0;B<e;B++)tt[B]=0,Y[B]=0,A[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:tt,enabledAttributes:Y,attributeDivisors:A,object:V,attributes:{},index:null}}function m(V,tt,Y,A){let B=r.attributes,j=tt.attributes,G=0,xt=Y.getAttributes();for(let H in xt)if(xt[H].location>=0){let st=B[H],St=j[H];if(St===void 0&&(H==="instanceMatrix"&&V.instanceMatrix&&(St=V.instanceMatrix),H==="instanceColor"&&V.instanceColor&&(St=V.instanceColor)),st===void 0||st.attribute!==St||St&&st.data!==St.data)return!0;G++}return r.attributesNum!==G||r.index!==A}function g(V,tt,Y,A){let B={},j=tt.attributes,G=0,xt=Y.getAttributes();for(let H in xt)if(xt[H].location>=0){let st=j[H];st===void 0&&(H==="instanceMatrix"&&V.instanceMatrix&&(st=V.instanceMatrix),H==="instanceColor"&&V.instanceColor&&(st=V.instanceColor));let St={};St.attribute=st,st&&st.data&&(St.data=st.data),B[H]=St,G++}r.attributes=B,r.attributesNum=G,r.index=A}function x(){let V=r.newAttributes;for(let tt=0,Y=V.length;tt<Y;tt++)V[tt]=0}function p(V){d(V,0)}function d(V,tt){let Y=r.newAttributes,A=r.enabledAttributes,B=r.attributeDivisors;Y[V]=1,A[V]===0&&(i.enableVertexAttribArray(V),A[V]=1),B[V]!==tt&&(i.vertexAttribDivisor(V,tt),B[V]=tt)}function v(){let V=r.newAttributes,tt=r.enabledAttributes;for(let Y=0,A=tt.length;Y<A;Y++)tt[Y]!==V[Y]&&(i.disableVertexAttribArray(Y),tt[Y]=0)}function T(V,tt,Y,A,B,j,G){G===!0?i.vertexAttribIPointer(V,tt,Y,B,j):i.vertexAttribPointer(V,tt,Y,A,B,j)}function b(V,tt,Y,A){x();let B=A.attributes,j=Y.getAttributes(),G=tt.defaultAttributeValues;for(let xt in j){let H=j[xt];if(H.location>=0){let rt=B[xt];if(rt===void 0&&(xt==="instanceMatrix"&&V.instanceMatrix&&(rt=V.instanceMatrix),xt==="instanceColor"&&V.instanceColor&&(rt=V.instanceColor)),rt!==void 0){let st=rt.normalized,St=rt.itemSize,Bt=t.get(rt);if(Bt===void 0)continue;let lt=Bt.buffer,Ot=Bt.type,ae=Bt.bytesPerElement,Zt=Ot===i.INT||Ot===i.UNSIGNED_INT||rt.gpuType===Pl;if(rt.isInterleavedBufferAttribute){let qt=rt.data,pt=qt.isInterleavedBuffer===!0?qt.stride:qt.itemSize,Nt=rt.offset;if(qt.isInstancedInterleavedBuffer||qt.isInstancedBufferAttribute){for(let F=0;F<H.locationSize;F++)d(H.location+F,qt.meshPerAttribute);V.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=qt.meshPerAttribute*qt.count)}else for(let F=0;F<H.locationSize;F++)p(H.location+F);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let F=0;F<H.locationSize;F++)T(H.location+F,St/H.locationSize,Ot,st,pt*ae,(Nt+St/H.locationSize*F)*ae,Zt)}else{if(rt.isInstancedBufferAttribute){for(let qt=0;qt<H.locationSize;qt++)d(H.location+qt,rt.meshPerAttribute);V.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let qt=0;qt<H.locationSize;qt++)p(H.location+qt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let qt=0;qt<H.locationSize;qt++)T(H.location+qt,St/H.locationSize,Ot,st,St*ae,St/H.locationSize*qt*ae,Zt)}}else if(G!==void 0){let st=G[xt];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(H.location,st);break;case 3:i.vertexAttrib3fv(H.location,st);break;case 4:i.vertexAttrib4fv(H.location,st);break;default:i.vertexAttrib1fv(H.location,st)}}}}v()}function L(){Q();for(let V in n){let tt=n[V];for(let Y in tt){let A=tt[Y];for(let B in A){let j=A[B];for(let G in j)h(j[G].object),delete j[G];delete A[B]}}delete n[V]}}function E(V){if(n[V.id]===void 0)return;let tt=n[V.id];for(let Y in tt){let A=tt[Y];for(let B in A){let j=A[B];for(let G in j)h(j[G].object),delete j[G];delete A[B]}}delete n[V.id]}function _(V){for(let tt in n){let Y=n[tt];for(let A in Y){let B=Y[A];if(B[V.id]===void 0)continue;let j=B[V.id];for(let G in j)h(j[G].object),delete j[G];delete B[V.id]}}}function w(V){for(let tt in n){let Y=n[tt],A=V.isInstancedMesh===!0?V.id:0,B=Y[A];if(B!==void 0){for(let j in B){let G=B[j];for(let xt in G)h(G[xt].object),delete G[xt];delete B[j]}delete Y[A],Object.keys(Y).length===0&&delete n[tt]}}}function Q(){O(),o=!0,r!==s&&(r=s,l(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:Q,resetDefaultState:O,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function ng(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ig(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Yi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==xi&&_!==Fi&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Oe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:b,maxSamples:L,samples:E}}function sg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Vi,a=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,T=v*4,b=d.clippingState||null;c.value=b,b=h(g,u,T,m);for(let L=0;L!==T;++L)b[L]=e[L];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let d=m+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<d)&&(p=new Float32Array(d));for(let T=0,b=m;T!==x;++T,b+=4)o.copy(f[T]).applyMatrix4(v,a),o.normal.toArray(p,b),p[b+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var ua=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ho(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $r(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:fr});r.uniforms.tEquirect.value=e;let o=new mn(s,r),a=e.minFilter;return e.minFilter===Ss&&(e.minFilter=hi),new jr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},kf=256,rg=3,og=20,cd=256,hd=16,ag=3,lg=new gt,cg=new Be,gc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new jr(1,10,null),this._boxMesh=new mn(new $r(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=lg}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(cg));let p=new jr(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kf,Uf(t))}_fromTexture(t,e){t.mapping===pr||t.mapping===eo?this._setSize(t.image.length===0?kf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gf(t,!1,!1),n=Math.log2(t)-rg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===pr||t.mapping===eo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hg(),this._integrationMaterial=ug());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ag)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(cd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Gf(i,t,e){return new ua(i,{minFilter:Ss,generateMipmaps:t,type:qi,colorSpace:Io,depthBuffer:e})}function fa(i,t,e){return new Ui({name:i,uniforms:t,vertexShader:$e.cube_vert,fragmentShader:e,side:Yn,blending:fr,depthTest:!1,depthWrite:!1})}function hg(){return fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cd}u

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
	`)}function ug(){return fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hd}},`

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
	`)}function fg(){return fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${og}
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
	`)}function Vf(){return fa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(){return fa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?o(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===no||m===Rl)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new ua(g.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===no||m===Rl,x=m===pr||m===eo;if(g||x){let p=e.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new gc(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new gc(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,m){return m===no?u.mapping=pr:m===Rl&&(u.mapping=eo),u}function c(u){let m=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&m++;return m===g}function l(u){let m=u.target;m.removeEventListener("dispose",l);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Co("WebGLRenderer: "+n+" extension not supported."),s}}}function mg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function f(g){let x=g.index,p=g.attributes.position,d=0;if(p===void 0)return;let v=x!==null?x.array.length:p.array.length/3-1,T=p.count>=65535?zo:Bo,b=new T(Math.ceil(v/3)*6,1),L=b.array;if(x!==null){let _=x.array;d=x.version;for(let w=0,Q=0;w<v;w+=3){let O=_[w+0],V=_[w+1],tt=_[w+2];L[Q++]=O,L[Q++]=V,L[Q++]=V,L[Q++]=tt,L[Q++]=tt,L[Q++]=O}}else{d=p.version;for(let _=0,w=0;_<v;_+=3){let Q=_+0,O=_+1,V=_+2;L[w++]=Q,L[w++]=O,L[w++]=O,L[w++]=V,L[w++]=V,L[w++]=Q}}b.version=d;let E=r.get(g);E&&t.remove(E),r.set(g,b)}function u(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&f(g)}else f(g);return r.get(g)}function m(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function gg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*o,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=u[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function xg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _g(i,t,e){let n=new WeakMap,s=new bn;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let Q=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",Q)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;m===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let b=a.attributes.position.count*T,L=1;b>t.maxTextureSize&&(L=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*L*4*f),_=new No(E,b,L,f);_.type=Fi,_.needsUpdate=!0;let w=T*4;for(let O=0;O<f;O++){let V=p[O],tt=d[O],Y=v[O],A=b*L*4*O;for(let B=0;B<V.count;B++){let j=B*w;m===!0&&(s.fromBufferAttribute(V,B),E[A+j+0]=s.x,E[A+j+1]=s.y,E[A+j+2]=s.z,E[A+j+3]=0),g===!0&&(s.fromBufferAttribute(tt,B),E[A+j+4]=s.x,E[A+j+5]=s.y,E[A+j+6]=s.z,E[A+j+7]=0),x===!0&&(s.fromBufferAttribute(Y,B),E[A+j+8]=s.x,E[A+j+9]=s.y,E[A+j+10]=s.z,E[A+j+11]=Y.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new en(b,L)},n.set(a,u),a.addEventListener("dispose",Q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function vg(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var yg={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[xh]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[yh]:"NEUTRAL_TONE_MAPPING",[_h]:"CUSTOM_TONE_MAPPING"};function Mg(i,t,e,n,s,r){let o=new wi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Fn;h.setAttribute("position",new ln([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ln([0,2,0,0,2,0],2));let f=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new mn(h,f),m=new jo(-1,1,1,-1,0,1),g=null,x=null,p=!1,d,v=null,T=[],b=!1;this.setSize=function(L,E){o.setSize(L,E),a!==null&&a.setSize(L,E),c!==null&&c.setSize(L,E);for(let _=0;_<T.length;_++){let w=T[_];w.setSize&&w.setSize(L,E)}},this.setEffects=function(L){T=L,b=T.length>0&&T[0].isRenderPass===!0;let E=o.width,_=o.height;T.length>0&&a===null&&(a=new wi(E,_,{type:qi,depthBuffer:!1,stencilBuffer:!1}),c=new wi(E,_,{type:qi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&T.some(Q=>Q.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new bs(E,_),r===!0&&(l.format=ws,l.type=mr)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let Q=0;Q<T.length;Q++){let O=T[Q];O.setSize&&O.setSize(E,_),w&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(L,E){if(p||L.toneMapping===as&&T.length===0)return!1;if(v=E,E!==null){let _=E.width,w=E.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return b===!1&&L.setRenderTarget(o),d=L.toneMapping,L.toneMapping=as,!0},this.hasRenderPass=function(){return b},this.end=function(L,E){L.toneMapping=d,p=!0;let _=o,w=a;for(let Q=0;Q<T.length;Q++){let O=T[Q];O.enabled!==!1&&(O.render(L,w,_,E),O.needsSwap!==!1&&(_=w,w=w===a?c:a))}if(g!==L.outputColorSpace||x!==L.toneMapping){g=L.outputColorSpace,x=L.toneMapping,f.defines={},tn.getTransfer(g)===fn&&(f.defines.SRGB_TRANSFER="");let Q=yg[x];Q&&(f.defines[Q]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,L.setRenderTarget(v),L.render(u,m),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var ud=new ui,fd=new bs(1,1),dd=new Wo(1),pd=new No,md=new ll,gd=new Ho,Wf=[],Xf=[],qf=new Float32Array(16),Yf=new Float32Array(9),Zf=new Float32Array(4);function ro(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wf[s];if(r===void 0&&(r=new Float32Array(s),Wf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function zn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _c(i,t){let e=Xf[t];e===void 0&&(e=new Int32Array(t),Xf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;i.uniform2fv(this.addr,t),zn(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Bn(e,t))return;i.uniform3fv(this.addr,t),zn(e,t)}}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;i.uniform4fv(this.addr,t),zn(e,t)}}function Tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),zn(e,t)}else{if(Bn(e,n))return;Zf.set(n),i.uniformMatrix2fv(this.addr,!1,Zf),zn(e,n)}}function Eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),zn(e,t)}else{if(Bn(e,n))return;Yf.set(n),i.uniformMatrix3fv(this.addr,!1,Yf),zn(e,n)}}function Cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),zn(e,t)}else{if(Bn(e,n))return;qf.set(n),i.uniformMatrix4fv(this.addr,!1,qf),zn(e,n)}}function Rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;i.uniform2iv(this.addr,t),zn(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;i.uniform3iv(this.addr,t),zn(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;i.uniform4iv(this.addr,t),zn(e,t)}}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;i.uniform2uiv(this.addr,t),zn(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;i.uniform3uiv(this.addr,t),zn(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;i.uniform4uiv(this.addr,t),zn(e,t)}}function vc(i){return i.version===0&&(i.compareFunction=Ih,i.needsUpdate=!0),i}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vc(fd):r=ud,e.setTexture2D(t||r,s)}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||md,s)}function zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vc(dd):r=gd,e.setTextureCube(t||r,s)}function kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pd,s)}function Gg(i){switch(i){case 5126:return bg;case 35664:return Sg;case 35665:return wg;case 35666:return Ag;case 35674:return Tg;case 35675:return Eg;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Ig;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ng;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return kg}}function Vg(i,t){i.uniform1fv(this.addr,t)}function Hg(i,t){let e=ro(t,this.size,2);i.uniform2fv(this.addr,e)}function Wg(i,t){let e=ro(t,this.size,3);i.uniform3fv(this.addr,e)}function Xg(i,t){let e=ro(t,this.size,4);i.uniform4fv(this.addr,e)}function qg(i,t){let e=ro(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yg(i,t){let e=ro(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zg(i,t){let e=ro(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jg(i,t){i.uniform1iv(this.addr,t)}function $g(i,t){i.uniform2iv(this.addr,t)}function Kg(i,t){i.uniform3iv(this.addr,t)}function jg(i,t){i.uniform4iv(this.addr,t)}function Qg(i,t){i.uniform1uiv(this.addr,t)}function t1(i,t){i.uniform2uiv(this.addr,t)}function e1(i,t){i.uniform3uiv(this.addr,t)}function n1(i,t){i.uniform4uiv(this.addr,t)}function i1(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=vc(fd):o=ud;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function s1(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||md,r[o])}function r1(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vc(dd):o=gd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function o1(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pd,r[o])}function a1(i){switch(i){case 5126:return Vg;case 35664:return Hg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return $g;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return Qg;case 36294:return t1;case 36295:return e1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return o1}}var Xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gg(e.type)}},qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a1(e.type)}},Yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function Jf(i,t){i.seq.push(t),i.map[t.id]=t}function l1(i,t,e){let n=i.name,s=n.length;for(Hh.lastIndex=0;;){let r=Hh.exec(n),o=Hh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Jf(e,l===void 0?new Xh(a,i,t):new qh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Yh(a),Jf(e,f)),e=f}}}var so=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);l1(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $f(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var c1=37297,h1=0;function u1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Kf=new He;function f1(i){tn._getMatrix(Kf,tn.workingColorSpace,i);let t=`mat3( ${Kf.elements.map(e=>e.toFixed(4))} )`;switch(tn.getTransfer(i)){case Po:return[t,"LinearTransferOETF"];case fn:return[t,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+u1(i.getShaderSource(t),a)}else return r}function d1(i,t){let e=f1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p1={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[xh]:"ACESFilmic",[vh]:"AgX",[yh]:"Neutral",[_h]:"Custom"};function m1(i,t){let e=p1[t];return e===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mc=new gt;function g1(){tn.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function _1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function v1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ha(i){return i!==""}function Qf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function td(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(i){return i.replace(y1,M1)}function M1(i,t){let e=$e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zh(e)}var b1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(i){return i.replace(b1,S1)}function S1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var w1={[ur]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function A1(i){return w1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T1={[eo]:"ENVMAP_MODE_REFRACTION"};function E1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":T1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C1={[Cl]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function R1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":C1[i.combine]||"ENVMAP_BLENDING_NONE"}function I1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=A1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=E1(e),f=R1(e),u=x1(e),m=_1(r),g=s.createProgram(),x,p,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ha).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ha).join(`
`),p.length>0&&(p+=`
`)):(x=[nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),p=[nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?$e.tonemapping_pars_fragment:"",e.toneMapping!==as?m1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,d1("linearToOutputTexel",e.outputColorSpace),g1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),o=Zh(o),o=Qf(o,e),o=td(o,e),a=Zh(a),a=Qf(a,e),a=td(a,e),o=ed(o),a=ed(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=d+x+o,T=d+p+a,b=$f(s,s.VERTEX_SHADER,v),L=$f(s,s.FRAGMENT_SHADER,T);s.attachShader(g,b),s.attachShader(g,L),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(O){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(g)||"",tt=s.getShaderInfoLog(b)||"",Y=s.getShaderInfoLog(L)||"",A=V.trim(),B=tt.trim(),j=Y.trim(),G=!0,xt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,L);else{let H=jf(s,b,"vertex"),rt=jf(s,L,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+A+`
`+H+`
`+rt)}else A!==""?Oe("WebGLProgram: Program Info Log:",A):(B===""||j==="")&&(xt=!1);xt&&(O.diagnostics={runnable:G,programLog:A,vertexShader:{log:B,prefix:x},fragmentShader:{log:j,prefix:p}})}s.deleteShader(b),s.deleteShader(L),_=new so(s,g),w=v1(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let Q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(g,c1)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=L,this}var P1=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $h(t),e.set(t,n)),n}},$h=class{constructor(t){this.id=P1++,this.code=t,this.usedTimes=0}};function L1(i){return i===Zs||i===ra||i===oa}function D1(i,t,e,n,s,r){let o=new Uo,a=new Jh,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,w,Q,O,V,tt){let Y=O.fog,A=V.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?O.environment:null,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||B,j),xt=u[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Oe("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let rt=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,st=rt!==void 0?rt.length:0,St=0;A.morphAttributes.position!==void 0&&(St=1),A.morphAttributes.normal!==void 0&&(St=2),A.morphAttributes.color!==void 0&&(St=3);let Bt,lt,Ot,ae;if(xt){let _e=cs[xt];Bt=_e.vertexShader,lt=_e.fragmentShader}else{Bt=_.vertexShader,lt=_.fragmentShader;let _e=a.getVertexShaderStage(_),an=a.getFragmentShaderStage(_);a.update(_,_e,an),Ot=_e.id,ae=an.id}let Zt=i.getRenderTarget(),qt=i.state.buffers.depth.getReversed(),pt=V.isInstancedMesh===!0,Nt=V.isBatchedMesh===!0,F=!!_.map,I=!!_.matcap,k=!!G,Z=k&&G.isPMREMTexture===!0,vt=!!_.aoMap,ot=!!_.lightMap,nt=!!_.bumpMap&&_.wireframe===!1,dt=!!_.normalMap,$=!!_.displacementMap,ct=!!_.emissiveMap,Et=!!_.metalnessMap,it=!!_.roughnessMap,ht=_.anisotropy>0,C=_.clearcoat>0,Yt=_.diffuseRoughness>0,Jt=_.dispersion>0,Gt=_.retroreflectivity>0,X=_.iridescence>0,Qt=_.sheen>0,yt=_.transmission>0,Ae=ht&&!!_.anisotropyMap,R=C&&!!_.clearcoatMap,M=C&&!!_.clearcoatNormalMap,et=C&&!!_.clearcoatRoughnessMap,wt=Yt&&!!_.diffuseRoughnessMap,At=X&&!!_.iridescenceMap,Kt=X&&!!_.iridescenceThicknessMap,Ht=Qt&&!!_.sheenColorMap,Ct=Qt&&!!_.sheenRoughnessMap,Lt=!!_.specularMap,re=!!_.specularColorMap,z=!!_.specularIntensityMap,_t=yt&&!!_.transmissionMap,bt=yt&&!!_.thicknessMap,oe=!!_.gradientMap,ne=!!_.alphaMap,le=_.alphaTest>0,Ie=!!_.alphaHash,Ye=!!_.extensions,te=as;_.toneMapped&&(Zt===null||Zt.isXRRenderTarget===!0)&&(te=i.toneMapping);let De=Z?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Xe={shaderID:xt,shaderType:_.type,shaderName:_.name,vertexShader:Bt,fragmentShader:lt,defines:_.defines,customVertexShaderID:Ot,customFragmentShaderID:ae,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Nt,batchingColor:Nt&&V._colorsTexture!==null,instancing:pt,instancingColor:pt&&V.instanceColor!==null,instancingMorph:pt&&V.morphTexture!==null,outputColorSpace:Zt===null?i.outputColorSpace:Zt.isXRRenderTarget===!0?Zt.texture.colorSpace:tn.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:F,matcap:I,envMap:k,envMapMode:k&&G.mapping,envMapPMREM:Z,envMapMaxLod:Z?De.length-1:null,envMapSize:Z?De[0].width:null,aoMap:vt,lightMap:ot,bumpMap:nt,normalMap:dt,displacementMap:$,emissiveMap:ct,normalMapObjectSpace:dt&&_.normalMapType===Sf,normalMapTangentSpace:dt&&_.normalMapType===aa,packedNormalMap:dt&&_.normalMapType===aa&&L1(_.normalMap.format),metalnessMap:Et,roughnessMap:it,anisotropy:ht,anisotropyMap:Ae,clearcoat:C,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:et,diffuseRoughness:Yt,diffuseRoughnessMap:wt,dispersion:Jt,retroreflection:Gt,iridescence:X,iridescenceMap:At,iridescenceThicknessMap:Kt,sheen:Qt,sheenColorMap:Ht,sheenRoughnessMap:Ct,specularMap:Lt,specularColorMap:re,specularIntensityMap:z,transmission:yt,transmissionMap:_t,thicknessMap:bt,gradientMap:oe,opaque:_.transparent===!1&&_.blending===to&&_.alphaToCoverage===!1,alphaMap:ne,alphaTest:le,alphaHash:Ie,combine:_.combine,mapUv:F&&m(_.map.channel),aoMapUv:vt&&m(_.aoMap.channel),lightMapUv:ot&&m(_.lightMap.channel),bumpMapUv:nt&&m(_.bumpMap.channel),normalMapUv:dt&&m(_.normalMap.channel),displacementMapUv:$&&m(_.displacementMap.channel),emissiveMapUv:ct&&m(_.emissiveMap.channel),metalnessMapUv:Et&&m(_.metalnessMap.channel),roughnessMapUv:it&&m(_.roughnessMap.channel),anisotropyMapUv:Ae&&m(_.anisotropyMap.channel),clearcoatMapUv:R&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:At&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Kt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&m(_.sheenRoughnessMap.channel),specularMapUv:Lt&&m(_.specularMap.channel),specularColorMapUv:re&&m(_.specularColorMap.channel),specularIntensityMapUv:z&&m(_.specularIntensityMap.channel),transmissionMapUv:_t&&m(_.transmissionMap.channel),thicknessMapUv:bt&&m(_.thicknessMap.channel),alphaMapUv:ne&&m(_.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(dt||ht),vertexNormals:!!A.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!A.attributes.uv&&(F||ne),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||A.attributes.normal===void 0&&dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:qt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:St,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:tt.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:F&&_.map.isVideoTexture===!0&&tn.getTransfer(_.map.colorSpace)===fn,decodeVideoTextureEmissive:ct&&_.emissiveMap.isVideoTexture===!0&&tn.getTransfer(_.emissiveMap.colorSpace)===fn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===gi,flipSided:_.side===Yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ye&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&_.extensions.multiDraw===!0||Nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let Q in _.defines)w.push(Q),w.push(_.defines[Q]);return _.isRawShaderMaterial===!1&&(p(w,_),d(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function d(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let w=u[_.type],Q;if(w){let O=cs[w];Q=Of.clone(O.uniforms)}else Q=_.uniforms;return Q}function T(_,w){let Q=h.get(w);return Q!==void 0?++Q.usedTimes:(Q=new I1(i,w,_,s),l.push(Q),h.set(w,Q)),Q}function b(_){if(--_.usedTimes===0){let w=l.indexOf(_);l[w]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function L(_){a.remove(_)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:b,releaseShaderCache:L,programs:l,dispose:E}}function N1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function U1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function id(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,g,x,p,d){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:m,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:d},i[t]=v):(v.id=u.id,v.object=u,v.geometry=m,v.material=g,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=d),t++,v}function c(u,m,g,x,p,d,v){v.reversedDepth===!0&&(p=-p);let T=a(u,m,g,x,p,d);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):e.push(T)}function l(u,m,g,x,p,d){let v=a(u,m,g,x,p,d);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,m){e.length>1&&e.sort(u||U1),n.length>1&&n.sort(m||id),s.length>1&&s.sort(m||id)}function f(){for(let u=t,m=i.length;u<m;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function F1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new sd,i.set(n,[o])):s>=r.length?(o=new sd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function O1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new gt,color:new Be};break;case"SpotLight":e={position:new gt,direction:new gt,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new gt,color:new Be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new gt,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":e={color:new Be,position:new gt,halfWidth:new gt,halfHeight:new gt};break}return i[t.id]=e,e}}}function B1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new en};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new en};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new en,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var z1=0;function k1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G1(i){let t=new O1,e=B1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new gt);let s=new gt,r=new on,o=new on;function a(l){let h=0,f=0,u=0;for(let tt=0;tt<9;tt++)n.probe[tt].set(0,0,0);let m=0,g=0,x=0,p=0,d=0,v=0,T=0,b=0,L=0,E=0,_=0,w=0,Q=0,O=0;l.sort(k1);for(let tt=0,Y=l.length;tt<Y;tt++){let A=l[tt],B=A.color,j=A.intensity,G=A.distance,xt=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Zs?xt=A.shadow.map.texture:xt=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=B.r*j,f+=B.g*j,u+=B.b*j;else if(A.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(A.sh.coefficients[H],j);O++}else if(A.isSunLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let rt=A.shadow,st=e.get(A);st.shadowIntensity=rt.intensity,st.shadowBias=rt.bias,st.shadowNormalBias=rt.normalBias,st.shadowRadius=rt.radius,st.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),n.sunShadow[g]=st,n.sunShadowMap[g]=xt;let St=rt.getViewportCount();for(let Bt=0;Bt<St;Bt++)n.sunShadowMatrix[x+Bt]=rt.getMatrix(Bt),n.sunShadowCascade[x+Bt]=rt._cascadeData[Bt];x+=St,g++}n.sun[m]=H,m++}else if(A.isDirectionalLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let rt=A.shadow,st=e.get(A);st.shadowIntensity=rt.intensity,st.shadowBias=rt.bias,st.shadowNormalBias=rt.normalBias,st.shadowRadius=rt.radius,st.shadowMapSize=rt.mapSize,n.directionalShadow[p]=st,n.directionalShadowMap[p]=xt,n.directionalShadowMatrix[p]=A.shadow.matrix,L++}n.directional[p]=H,p++}else if(A.isSpotLight){let H=t.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(B).multiplyScalar(j),H.distance=G,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,n.spot[v]=H;let rt=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,rt.updateMatrices(A),A.castShadow&&Q++),n.spotLightMatrix[v]=rt.matrix,A.castShadow){let st=e.get(A);st.shadowIntensity=rt.intensity,st.shadowBias=rt.bias,st.shadowNormalBias=rt.normalBias,st.shadowRadius=rt.radius,st.shadowMapSize=rt.mapSize,n.spotShadow[v]=st,n.spotShadowMap[v]=xt,_++}v++}else if(A.isRectAreaLight){let H=t.get(A);H.color.copy(B).multiplyScalar(j),H.halfWidth.set(A.width*.5,0,0),H.halfHeight.set(0,A.height*.5,0),n.rectArea[T]=H,T++}else if(A.isPointLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){let rt=A.shadow,st=e.get(A);st.shadowIntensity=rt.intensity,st.shadowBias=rt.bias,st.shadowNormalBias=rt.normalBias,st.shadowRadius=rt.radius,st.shadowMapSize=rt.mapSize,st.shadowCameraNear=rt.camera.near,st.shadowCameraFar=rt.camera.far,n.pointShadow[d]=st,n.pointShadowMap[d]=xt,n.pointShadowMatrix[d]=A.shadow.matrix,E++}n.point[d]=H,d++}else if(A.isHemisphereLight){let H=t.get(A);H.skyColor.copy(A.color).multiplyScalar(j),H.groundColor.copy(A.groundColor).multiplyScalar(j),n.hemi[b]=H,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let V=n.hash;(V.sunLength!==m||V.directionalLength!==p||V.pointLength!==d||V.spotLength!==v||V.rectAreaLength!==T||V.hemiLength!==b||V.numSunShadows!==g||V.numDirectionalShadows!==L||V.numPointShadows!==E||V.numSpotShadows!==_||V.numSpotMaps!==w||V.numLightProbes!==O)&&(n.sun.length=m,n.directional.length=p,n.spot.length=v,n.rectArea.length=T,n.point.length=d,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-Q,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=Q,n.numLightProbes=O,V.sunLength=m,V.directionalLength=p,V.pointLength=d,V.spotLength=v,V.rectAreaLength=T,V.hemiLength=b,V.numSunShadows=g,V.numDirectionalShadows=L,V.numPointShadows=E,V.numSpotShadows=_,V.numSpotMaps=w,V.numLightProbes=O,n.version=z1++)}function c(l,h){let f=0,u=0,m=0,g=0,x=0,p=0,d=h.matrixWorldInverse;for(let v=0,T=l.length;v<T;v++){let b=l[v];if(b.isSunLight){let L=n.sun[f];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(d),f++}else if(b.isDirectionalLight){let L=n.directional[u];L.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(d),u++}else if(b.isSpotLight){let L=n.spot[g];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(d),L.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let L=n.rectArea[x];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(d),o.identity(),r.copy(b.matrixWorld),r.premultiply(d),o.extractRotation(r),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let L=n.point[m];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(d),m++}else if(b.isHemisphereLight){let L=n.hemi[p];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(d),p++}}}return{setup:a,setupView:c,state:n}}function rd(i){let t=new G1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function V1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new rd(i),t.set(s,[a])):r>=o.length?(a=new rd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var H1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W1=`uniform sampler2D shadow_pass;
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
}`,X1=[new gt(1,0,0),new gt(-1,0,0),new gt(0,1,0),new gt(0,-1,0),new gt(0,0,1),new gt(0,0,-1)],q1=[new gt(0,-1,0),new gt(0,-1,0),new gt(0,0,1),new gt(0,0,-1),new gt(0,-1,0),new gt(0,-1,0)],od=new on,ca=new gt,Wh=new gt;function Y1(i,t,e){let n=new Gs,s=new en,r=new en,o=new bn,a=new pl,c=new ml,l={},h=e.maxTextureSize,f={[qs]:Yn,[Yn]:qs,[gi]:gi},u=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new en},radius:{value:4}},vertexShader:H1,fragmentShader:W1}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new Fn;g.setAttribute("position",new Hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new mn(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let d=this.type;this.render=function(E,_,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Qu&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);let Q=i.getRenderTarget(),O=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),tt=i.state;tt.setBlending(fr),tt.buffers.depth.getReversed()===!0?tt.buffers.color.setClear(0,0,0,0):tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let Y=d!==this.type;Y&&_.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(B=>B.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,B=E.length;A<B;A++){let j=E[A],G=j.shadow;if(G===void 0){Oe("WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let xt=G.getFrameExtents();s.multiply(xt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/xt.x),s.x=r.x*xt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/xt.y),s.y=r.y*xt.y,G.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||Y===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Qr){if(j.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new wi(s.x,s.y,{format:Zs,type:qi,minFilter:hi,magFilter:hi,generateMipmaps:!1}),G.map.texture.name=j.name+".shadowMap",G.map.depthTexture=new bs(s.x,s.y,Fi),G.map.depthTexture.name=j.name+".shadowMapDepth",G.map.depthTexture.format=Ms,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Hn,G.map.depthTexture.magFilter=Hn}else j.isPointLight?(G.map=new ua(s.x),G.map.depthTexture=new Wo(s.x,Xi)):(G.map=new wi(s.x,s.y),G.map.depthTexture=new bs(s.x,s.y,Xi)),G.map.depthTexture.name=j.name+".shadowMap",G.map.depthTexture.format=Ms,this.type===ur?(G.map.depthTexture.compareFunction=H?Rh:Ch,G.map.depthTexture.minFilter=hi,G.map.depthTexture.magFilter=hi):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Hn,G.map.depthTexture.magFilter=Hn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let rt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();j.isPointLight!==!0&&G.updateMatrices(j,w);let st=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let St=0;St<rt;St++){let Bt=G.getCamera(St);if(j.isPointLight){let lt=G.camera,Ot=G.matrix,ae=j.distance||lt.far;ae!==lt.far&&(lt.far=ae,lt.updateProjectionMatrix()),ca.setFromMatrixPosition(j.matrixWorld),lt.position.copy(ca),Wh.copy(lt.position),Wh.add(X1[St]),lt.up.copy(q1[St]),lt.lookAt(Wh),lt.updateMatrixWorld(),Ot.makeTranslation(-ca.x,-ca.y,-ca.z),od.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(od,lt.coordinateSystem,lt.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,St),i.clear();else{St===0&&(i.setRenderTarget(G.map),i.clear());let lt=G.getViewport(St);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),tt.viewport(o)}n=G.getFrustum(St),b(_,w,Bt,j,st,this.type)}G.isPointLightShadow!==!0&&this.type===Qr&&v(G,w),G.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(Q,O,V)};function v(E,_){let w=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new wi(s.x,s.y,{format:Zs,type:qi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,w,u,x,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,w,m,x,null)}function T(E,_,w,Q){let O=null,V=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(V!==void 0)O=V;else if(O=w.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let tt=O.uuid,Y=_.uuid,A=l[tt];A===void 0&&(A={},l[tt]=A);let B=A[Y];B===void 0&&(B=O.clone(),A[Y]=B,_.addEventListener("dispose",L)),O=B}if(O.visible=_.visible,O.wireframe=_.wireframe,Q===Qr?O.side=_.shadowSide!==null?_.shadowSide:_.side:O.side=_.shadowSide!==null?_.shadowSide:f[_.side],O.alphaMap=_.alphaMap,O.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,O.map=_.map,O.clipShadows=_.clipShadows,O.clippingPlanes=_.clippingPlanes,O.clipIntersection=_.clipIntersection,O.displacementMap=_.displacementMap,O.displacementScale=_.displacementScale,O.displacementBias=_.displacementBias,O.wireframeLinewidth=_.wireframeLinewidth,O.linewidth=_.linewidth,w.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let tt=i.properties.get(O);tt.light=w}return O}function b(E,_,w,Q,O,V){if(E.visible===!1)return;if(E.layers.test(O)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&V===Qr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let A=t.update(E),B=E.material;if(Array.isArray(B)){let j=A.groups;for(let G=0,xt=j.length;G<xt;G++){let H=j[G],rt=B[H.materialIndex];if(rt&&rt.visible){let st=T(E,rt,Q,V);E.onBeforeShadow(i,E,_,w,A,st,H),i.renderBufferDirect(w,null,A,st,E,H),E.onAfterShadow(i,E,_,w,A,st,H)}}}else if(B.visible){let j=T(E,B,Q,V);E.onBeforeShadow(i,E,_,w,A,j,null),i.renderBufferDirect(w,null,A,j,E,null),E.onAfterShadow(i,E,_,w,A,j,null)}}let Y=E.children;for(let A=0,B=Y.length;A<B;A++)b(Y[A],_,w,Q,O,V)}function L(E){E.target.removeEventListener("dispose",L);for(let w in l){let Q=l[w],O=E.target.uuid;O in Q&&(Q[O].dispose(),delete Q[O])}}}function Z1(i,t){function e(){let z=!1,_t=new bn,bt=null,oe=new bn(0,0,0,0);return{setMask:function(ne){bt!==ne&&!z&&(i.colorMask(ne,ne,ne,ne),bt=ne)},setLocked:function(ne){z=ne},setClear:function(ne,le,Ie,Ye,te){te===!0&&(ne*=Ye,le*=Ye,Ie*=Ye),_t.set(ne,le,Ie,Ye),oe.equals(_t)===!1&&(i.clearColor(ne,le,Ie,Ye),oe.copy(_t))},reset:function(){z=!1,bt=null,oe.set(-1,0,0,0)}}}function n(){let z=!1,_t=!1,bt=null,oe=null,ne=null;return{setReversed:function(le){if(_t!==le){let Ie=t.get("EXT_clip_control");le?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),_t=le;let Ye=ne;ne=null,this.setClear(Ye)}},getReversed:function(){return _t},setTest:function(le){le?qt(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(le){bt!==le&&!z&&(i.depthMask(le),bt=le)},setFunc:function(le){if(_t&&(le=Nf[le]),oe!==le){switch(le){case Ka:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case el:i.depthFunc(i.GEQUAL);break;case nl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=le}},setLocked:function(le){z=le},setClear:function(le){ne!==le&&(ne=le,_t&&(le=1-le),i.clearDepth(le))},reset:function(){z=!1,bt=null,oe=null,ne=null,_t=!1}}}function s(){let z=!1,_t=null,bt=null,oe=null,ne=null,le=null,Ie=null,Ye=null,te=null;return{setTest:function(De){z||(De?qt(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(De){_t!==De&&!z&&(i.stencilMask(De),_t=De)},setFunc:function(De,Xe,_e){(bt!==De||oe!==Xe||ne!==_e)&&(i.stencilFunc(De,Xe,_e),bt=De,oe=Xe,ne=_e)},setOp:function(De,Xe,_e){(le!==De||Ie!==Xe||Ye!==_e)&&(i.stencilOp(De,Xe,_e),le=De,Ie=Xe,Ye=_e)},setLocked:function(De){z=De},setClear:function(De){te!==De&&(i.clearStencil(De),te=De)},reset:function(){z=!1,_t=null,bt=null,oe=null,ne=null,le=null,Ie=null,Ye=null,te=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},f={},u={},m=new WeakMap,g=[],x=null,p=!1,d=null,v=null,T=null,b=null,L=null,E=null,_=null,w=new Be(0,0,0),Q=0,O=!1,V=null,tt=null,Y=null,A=null,B=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,xt=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=xt>=1):H.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=xt>=2);let rt=null,st={},St=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),lt=new bn().fromArray(St),Ot=new bn().fromArray(Bt);function ae(z,_t,bt,oe){let ne=new Uint8Array(4),le=i.createTexture();i.bindTexture(z,le),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<bt;Ie++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(_t+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return le}let Zt={};Zt[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Zt[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Zt[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Zt[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),qt(i.DEPTH_TEST),o.setFunc(kr),nt(!1),dt(ch),qt(i.CULL_FACE),vt(fr);function qt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function pt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Nt(z,_t){return u[z]!==_t?(i.bindFramebuffer(z,_t),u[z]=_t,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_t),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function F(z,_t){let bt=g,oe=!1;if(z){bt=m.get(_t),bt===void 0&&(bt=[],m.set(_t,bt));let ne=z.textures;if(bt.length!==ne.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Ie=ne.length;le<Ie;le++)bt[le]=i.COLOR_ATTACHMENT0+le;bt.length=ne.length,oe=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,oe=!0);oe&&i.drawBuffers(bt)}function I(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let k={[dr]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};k[sf]=i.MIN,k[rf]=i.MAX;let Z={[of]:i.ZERO,[af]:i.ONE,[lf]:i.SRC_COLOR,[fh]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[hf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[dh]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[xf]:i.CONSTANT_ALPHA,[_f]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(z,_t,bt,oe,ne,le,Ie,Ye,te,De){if(z===fr){p===!0&&(pt(i.BLEND),p=!1);return}if(p===!1&&(qt(i.BLEND),p=!0),z!==tf){if(z!==d||De!==O){if((v!==dr||L!==dr)&&(i.blendEquation(i.FUNC_ADD),v=dr,L=dr),De)switch(z){case to:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ys:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",z);break}else switch(z){case to:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",z);break}T=null,b=null,E=null,_=null,w.set(0,0,0),Q=0,d=z,O=De}return}ne=ne||_t,le=le||bt,Ie=Ie||oe,(_t!==v||ne!==L)&&(i.blendEquationSeparate(k[_t],k[ne]),v=_t,L=ne),(bt!==T||oe!==b||le!==E||Ie!==_)&&(i.blendFuncSeparate(Z[bt],Z[oe],Z[le],Z[Ie]),T=bt,b=oe,E=le,_=Ie),(Ye.equals(w)===!1||te!==Q)&&(i.blendColor(Ye.r,Ye.g,Ye.b,te),w.copy(Ye),Q=te),d=z,O=!1}function ot(z,_t){z.side===gi?pt(i.CULL_FACE):qt(i.CULL_FACE);let bt=z.side===Yn;_t&&(bt=!bt),nt(bt),z.blending===to&&z.transparent===!1?vt(fr):vt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let oe=z.stencilWrite;a.setTest(oe),oe&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ct(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?qt(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(z){V!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),V=z)}function dt(z){z!==Ku?(qt(i.CULL_FACE),z!==tt&&(z===ch?i.cullFace(i.BACK):z===ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),tt=z}function $(z){z!==Y&&(G&&i.lineWidth(z),Y=z)}function ct(z,_t,bt){z?(qt(i.POLYGON_OFFSET_FILL),(A!==_t||B!==bt)&&(A=_t,B=bt,o.getReversed()&&(_t=-_t,bt=-bt),i.polygonOffset(_t,bt))):pt(i.POLYGON_OFFSET_FILL)}function Et(z){z?qt(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function it(z){z===void 0&&(z=i.TEXTURE0+j-1),rt!==z&&(i.activeTexture(z),rt=z)}function ht(z,_t,bt){bt===void 0&&(rt===null?bt=i.TEXTURE0+j-1:bt=rt);let oe=st[bt];oe===void 0&&(oe={type:void 0,texture:void 0},st[bt]=oe),(oe.type!==z||oe.texture!==_t)&&(rt!==bt&&(i.activeTexture(bt),rt=bt),i.bindTexture(z,_t||Zt[z]),oe.type=z,oe.texture=_t)}function C(){let z=st[rt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Yt(){try{i.compressedTexImage2D(...arguments)}catch(z){Ge("WebGLState:",z)}}function Jt(){try{i.compressedTexImage3D(...arguments)}catch(z){Ge("WebGLState:",z)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(z){Ge("WebGLState:",z)}}function X(){try{i.texSubImage3D(...arguments)}catch(z){Ge("WebGLState:",z)}}function Qt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Ge("WebGLState:",z)}}function yt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Ge("WebGLState:",z)}}function Ae(){try{i.texStorage2D(...arguments)}catch(z){Ge("WebGLState:",z)}}function R(){try{i.texStorage3D(...arguments)}catch(z){Ge("WebGLState:",z)}}function M(){try{i.texImage2D(...arguments)}catch(z){Ge("WebGLState:",z)}}function et(){try{i.texImage3D(...arguments)}catch(z){Ge("WebGLState:",z)}}function wt(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function At(z,_t){f[z]!==_t&&(i.pixelStorei(z,_t),f[z]=_t)}function Kt(z){lt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),lt.copy(z))}function Ht(z){Ot.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ot.copy(z))}function Ct(z,_t){let bt=l.get(_t);bt===void 0&&(bt=new WeakMap,l.set(_t,bt));let oe=bt.get(z);oe===void 0&&(oe=i.getUniformBlockIndex(_t,z.name),i.uniformBlockBinding(_t,oe,oe),bt.set(z,oe))}function Lt(z,_t,bt){let ne=l.get(_t).get(z);c[ne]!==bt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ne,bt),c[ne]=bt)}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},rt=null,st={},u={},c={},m=new WeakMap,g=[],x=null,p=!1,d=null,v=null,T=null,b=null,L=null,E=null,_=null,w=new Be(0,0,0),Q=0,O=!1,V=null,tt=null,Y=null,A=null,B=null,lt.set(0,0,i.canvas.width,i.canvas.height),Ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:qt,disable:pt,bindFramebuffer:Nt,drawBuffers:F,useProgram:I,setBlending:vt,setMaterial:ot,setFlipSided:nt,setCullFace:dt,setLineWidth:$,setPolygonOffset:ct,setScissorTest:Et,activeTexture:it,bindTexture:ht,unbindTexture:C,compressedTexImage2D:Yt,compressedTexImage3D:Jt,texImage2D:M,texImage3D:et,pixelStorei:At,getParameter:wt,updateUBOMapping:Ct,uniformBlockBinding:Lt,texStorage2D:Ae,texStorage3D:R,texSubImage2D:Gt,texSubImage3D:X,compressedTexSubImage2D:Qt,compressedTexSubImage3D:yt,scissor:Kt,viewport:Ht,reset:re}}function J1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new en,h=new WeakMap,f=new Set,u,m=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,M){return p?new OffscreenCanvas(R,M):Lo("canvas")}function v(R,M,et){let wt=1,At=Ae(R);if((At.width>et||At.height>et)&&(wt=et/Math.max(At.width,At.height)),wt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Kt=Math.floor(wt*At.width),Ht=Math.floor(wt*At.height);u===void 0&&(u=d(Kt,Ht));let Ct=M?d(Kt,Ht):u;return Ct.width=Kt,Ct.height=Ht,Ct.getContext("2d").drawImage(R,0,0,Kt,Ht),Oe("WebGLRenderer: Texture has been resized from ("+At.width+"x"+At.height+") to ("+Kt+"x"+Ht+")."),Ct}else return"data"in R&&Oe("WebGLRenderer: Image in DataTexture is too big ("+At.width+"x"+At.height+")."),R;return R}function T(R){return R.generateMipmaps}function b(R){i.generateMipmap(R)}function L(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,M,et,wt,At,Kt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ht;wt&&(Ht=t.get("EXT_texture_norm16"),Ht||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Ct=M;if(M===i.RED&&(et===i.FLOAT&&(Ct=i.R32F),et===i.HALF_FLOAT&&(Ct=i.R16F),et===i.UNSIGNED_BYTE&&(Ct=i.R8),et===i.UNSIGNED_SHORT&&Ht&&(Ct=Ht.R16_EXT),et===i.SHORT&&Ht&&(Ct=Ht.R16_SNORM_EXT)),M===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(Ct=i.R8UI),et===i.UNSIGNED_SHORT&&(Ct=i.R16UI),et===i.UNSIGNED_INT&&(Ct=i.R32UI),et===i.BYTE&&(Ct=i.R8I),et===i.SHORT&&(Ct=i.R16I),et===i.INT&&(Ct=i.R32I)),M===i.RG&&(et===i.FLOAT&&(Ct=i.RG32F),et===i.HALF_FLOAT&&(Ct=i.RG16F),et===i.UNSIGNED_BYTE&&(Ct=i.RG8),et===i.UNSIGNED_SHORT&&Ht&&(Ct=Ht.RG16_EXT),et===i.SHORT&&Ht&&(Ct=Ht.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(Ct=i.RG8UI),et===i.UNSIGNED_SHORT&&(Ct=i.RG16UI),et===i.UNSIGNED_INT&&(Ct=i.RG32UI),et===i.BYTE&&(Ct=i.RG8I),et===i.SHORT&&(Ct=i.RG16I),et===i.INT&&(Ct=i.RG32I)),M===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(Ct=i.RGB8UI),et===i.UNSIGNED_SHORT&&(Ct=i.RGB16UI),et===i.UNSIGNED_INT&&(Ct=i.RGB32UI),et===i.BYTE&&(Ct=i.RGB8I),et===i.SHORT&&(Ct=i.RGB16I),et===i.INT&&(Ct=i.RGB32I)),M===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(Ct=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(Ct=i.RGBA16UI),et===i.UNSIGNED_INT&&(Ct=i.RGBA32UI),et===i.BYTE&&(Ct=i.RGBA8I),et===i.SHORT&&(Ct=i.RGBA16I),et===i.INT&&(Ct=i.RGBA32I)),M===i.RGB&&(et===i.UNSIGNED_SHORT&&Ht&&(Ct=Ht.RGB16_EXT),et===i.SHORT&&Ht&&(Ct=Ht.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(Ct=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(Ct=i.R11F_G11F_B10F)),M===i.RGBA){let Lt=Kt?Po:tn.getTransfer(At);et===i.FLOAT&&(Ct=i.RGBA32F),et===i.HALF_FLOAT&&(Ct=i.RGBA16F),et===i.UNSIGNED_BYTE&&(Ct=Lt===fn?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&Ht&&(Ct=Ht.RGBA16_EXT),et===i.SHORT&&Ht&&(Ct=Ht.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(Ct=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(Ct=i.RGB5_A1)}return(Ct===i.R16F||Ct===i.R32F||Ct===i.RG16F||Ct===i.RG32F||Ct===i.RGBA16F||Ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Ct}function _(R,M){let et;return R?M===null||M===Xi||M===mr?et=i.DEPTH24_STENCIL8:M===Fi?et=i.DEPTH32F_STENCIL8:M===io&&(et=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Xi||M===mr?et=i.DEPTH_COMPONENT24:M===Fi?et=i.DEPTH_COMPONENT32F:M===io&&(et=i.DEPTH_COMPONENT16),et}function w(R,M){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Hn&&R.minFilter!==hi?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function Q(R){let M=new WeakRef(R);n.get(R).__ref=M,g.add(M),x.register(R,M,M)}function O(R){let M=n.get(R).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function V(R){Y(R.target)}function tt(R){A(R.target)}function Y(R){R.removeEventListener("dispose",V),O(R),j(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function A(R){R.removeEventListener("dispose",tt),O(R),xt(R)}function B(){for(let R of g){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?A(M):Y(M))}g.clear(),f.clear()}function j(R){let M=n.get(R);if(M.__webglInit===void 0)return;let et=R.source,wt=m.get(et);if(wt){let At=wt[M.__cacheKey];At.usedTimes--,At.usedTimes===0&&G(R),Object.keys(wt).length===0&&m.delete(et)}n.remove(R)}function G(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let et=R.source,wt=m.get(et);delete wt[M.__cacheKey],o.memory.textures--}function xt(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let et=R.depthTexture;if(et&&et.renderTarget===R&&Y(et),R.isWebGLCubeRenderTarget)for(let At=0;At<6;At++){if(Array.isArray(M.__webglFramebuffer[At]))for(let Kt=0;Kt<M.__webglFramebuffer[At].length;Kt++)i.deleteFramebuffer(M.__webglFramebuffer[At][Kt]);else i.deleteFramebuffer(M.__webglFramebuffer[At]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[At])}else{if(Array.isArray(M.__webglFramebuffer))for(let At=0;At<M.__webglFramebuffer.length;At++)i.deleteFramebuffer(M.__webglFramebuffer[At]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let At=0;At<M.__webglColorRenderbuffer.length;At++)M.__webglColorRenderbuffer[At]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[At]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let wt=R.textures;for(let At=0,Kt=wt.length;At<Kt;At++){let Ht=n.get(wt[At]);Ht.__webglTexture&&(i.deleteTexture(Ht.__webglTexture),o.memory.textures--),n.remove(wt[At])}n.remove(R)}let H=0;function rt(){H=0}function st(){return H}function St(R){H=R}function Bt(){let R=H;return R>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function lt(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Ot(R,M){let et=n.get(R);if(R.isVideoTexture&&Qt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&et.__version!==R.version){let wt=R.image;if(wt===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(et,R,M);return}}else R.isExternalTexture&&(et.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+M)}function ae(R,M){let et=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&et.__version!==R.version){ot(et,R,M);return}else R.isExternalTexture&&(et.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+M)}function Zt(R,M){let et=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&et.__version!==R.version){ot(et,R,M);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+M)}function qt(R,M){let et=n.get(R);if(R.version>0&&et.__version!==R.version){nt(et,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+M)}let pt={[Gr]:i.REPEAT,[ts]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},Nt={[Hn]:i.NEAREST,[Mf]:i.NEAREST_MIPMAP_NEAREST,[ta]:i.NEAREST_MIPMAP_LINEAR,[hi]:i.LINEAR,[Il]:i.LINEAR_MIPMAP_NEAREST,[Ss]:i.LINEAR_MIPMAP_LINEAR},F={[Af]:i.NEVER,[Ih]:i.ALWAYS,[Tf]:i.LESS,[Ch]:i.LEQUAL,[Ef]:i.EQUAL,[Rh]:i.GEQUAL,[Cf]:i.GREATER,[Rf]:i.NOTEQUAL};function I(R,M){if(M.type===Fi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===hi||M.magFilter===Il||M.magFilter===ta||M.magFilter===Ss||M.minFilter===hi||M.minFilter===Il||M.minFilter===ta||M.minFilter===Ss)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,pt[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,pt[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,pt[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Nt[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Nt[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,F[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Hn||M.minFilter!==ta&&M.minFilter!==Ss||M.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function k(R,M){let et=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",V),Q(M));let wt=M.source,At=m.get(wt);At===void 0&&(At={},m.set(wt,At));let Kt=lt(M);if(Kt!==R.__cacheKey){At[Kt]===void 0&&(At[Kt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,et=!0),At[Kt].usedTimes++;let Ht=At[R.__cacheKey];Ht!==void 0&&(At[R.__cacheKey].usedTimes--,Ht.usedTimes===0&&G(M)),R.__cacheKey=Kt,R.__webglTexture=At[Kt].texture}return et}function Z(R,M,et){return Math.floor(Math.floor(R/et)/M)}function vt(R,M,et,wt){let Kt=R.updateRanges;if(Kt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,et,wt,M.data);else{Kt.sort((z,_t)=>z.start-_t.start);let Ht=0;for(let z=1;z<Kt.length;z++){let _t=Kt[Ht],bt=Kt[z],oe=_t.start+_t.count,ne=Z(bt.start,M.width,4),le=Z(_t.start,M.width,4);bt.start<=oe+1&&ne===le&&Z(bt.start+bt.count-1,M.width,4)===ne?_t.count=Math.max(_t.count,bt.start+bt.count-_t.start):(++Ht,Kt[Ht]=bt)}Kt.length=Ht+1;let Ct=e.getParameter(i.UNPACK_ROW_LENGTH),Lt=e.getParameter(i.UNPACK_SKIP_PIXELS),re=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let z=0,_t=Kt.length;z<_t;z++){let bt=Kt[z],oe=Math.floor(bt.start/4),ne=Math.ceil(bt.count/4),le=oe%M.width,Ie=Math.floor(oe/M.width),Ye=ne,te=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,le),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),e.texSubImage2D(i.TEXTURE_2D,0,le,Ie,Ye,te,et,wt,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function ot(R,M,et){let wt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(wt=i.TEXTURE_3D);let At=k(R,M),Kt=M.source;e.bindTexture(wt,R.__webglTexture,i.TEXTURE0+et);let Ht=n.get(Kt);if(Kt.version!==Ht.__version||At===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let te=tn.getPrimaries(tn.workingColorSpace),De=M.colorSpace===As?null:tn.getPrimaries(M.colorSpace),Xe=M.colorSpace===As||te===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Lt=v(M.image,!1,s.maxTextureSize);Lt=yt(M,Lt);let re=r.convert(M.format,M.colorSpace),z=r.convert(M.type),_t=E(M.internalFormat,re,z,M.normalized,M.colorSpace,M.isVideoTexture);I(wt,M);let bt,oe=M.mipmaps,ne=M.isVideoTexture!==!0,le=Ht.__version===void 0||At===!0,Ie=Kt.dataReady,Ye=w(M,Lt);if(M.isDepthTexture)_t=_(M.format===ws,M.type),le&&(ne?e.texStorage2D(i.TEXTURE_2D,1,_t,Lt.width,Lt.height):e.texImage2D(i.TEXTURE_2D,0,_t,Lt.width,Lt.height,0,re,z,null));else if(M.isDataTexture)if(oe.length>0){ne&&le&&e.texStorage2D(i.TEXTURE_2D,Ye,_t,oe[0].width,oe[0].height);for(let te=0,De=oe.length;te<De;te++)bt=oe[te],ne?Ie&&e.texSubImage2D(i.TEXTURE_2D,te,0,0,bt.width,bt.height,re,z,bt.data):e.texImage2D(i.TEXTURE_2D,te,_t,bt.width,bt.height,0,re,z,bt.data);M.generateMipmaps=!1}else ne?(le&&e.texStorage2D(i.TEXTURE_2D,Ye,_t,Lt.width,Lt.height),Ie&&vt(M,Lt,re,z)):e.texImage2D(i.TEXTURE_2D,0,_t,Lt.width,Lt.height,0,re,z,Lt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ne&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,_t,oe[0].width,oe[0].height,Lt.depth);for(let te=0,De=oe.length;te<De;te++)if(bt=oe[te],M.format!==Yi)if(re!==null)if(ne){if(Ie)if(M.layerUpdates.size>0){let Xe=Oh(bt.width,bt.height,M.format,M.type);for(let _e of M.layerUpdates){let an=bt.data.subarray(_e*Xe/bt.data.BYTES_PER_ELEMENT,(_e+1)*Xe/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,_e,bt.width,bt.height,1,re,an)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,bt.width,bt.height,Lt.depth,re,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,_t,bt.width,bt.height,Lt.depth,0,bt.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?Ie&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,bt.width,bt.height,Lt.depth,re,z,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,te,_t,bt.width,bt.height,Lt.depth,0,re,z,bt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ne&&le&&e.texStorage2D(i.TEXTURE_2D,Ye,_t,oe[0].width,oe[0].height);for(let te=0,De=oe.length;te<De;te++)bt=oe[te],M.format!==Yi?re!==null?ne?Ie&&e.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,bt.width,bt.height,re,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,te,_t,bt.width,bt.height,0,bt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?Ie&&e.texSubImage2D(i.TEXTURE_2D,te,0,0,bt.width,bt.height,re,z,bt.data):e.texImage2D(i.TEXTURE_2D,te,_t,bt.width,bt.height,0,re,z,bt.data)}else if(M.isDataArrayTexture)if(ne){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,_t,Lt.width,Lt.height,Lt.depth),Ie)if(M.layerUpdates.size>0){let te=Oh(Lt.width,Lt.height,M.format,M.type);for(let De of M.layerUpdates){let Xe=Lt.data.subarray(De*te/Lt.data.BYTES_PER_ELEMENT,(De+1)*te/Lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,Lt.width,Lt.height,1,re,z,Xe)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Lt.width,Lt.height,Lt.depth,re,z,Lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,Lt.width,Lt.height,Lt.depth,0,re,z,Lt.data);else if(M.isData3DTexture)ne?(le&&e.texStorage3D(i.TEXTURE_3D,Ye,_t,Lt.width,Lt.height,Lt.depth),Ie&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Lt.width,Lt.height,Lt.depth,re,z,Lt.data)):e.texImage3D(i.TEXTURE_3D,0,_t,Lt.width,Lt.height,Lt.depth,0,re,z,Lt.data);else if(M.isFramebufferTexture){if(le)if(ne)e.texStorage2D(i.TEXTURE_2D,Ye,_t,Lt.width,Lt.height);else{let te=Lt.width,De=Lt.height;for(let Xe=0;Xe<Ye;Xe++)e.texImage2D(i.TEXTURE_2D,Xe,_t,te,De,0,re,z,null),te>>=1,De>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let te=i.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),Lt.parentNode!==te){te.appendChild(Lt),f.add(M),te.onpaint=De=>{let Xe=De.changedElements;for(let _e of f)Xe.includes(_e.image)&&(_e.needsUpdate=!0)},te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Lt);else{let Xe=i.RGBA,_e=i.RGBA,an=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,_e,an,Lt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ne&&le){let te=Ae(oe[0]);e.texStorage2D(i.TEXTURE_2D,Ye,_t,te.width,te.height)}for(let te=0,De=oe.length;te<De;te++)bt=oe[te],ne?Ie&&e.texSubImage2D(i.TEXTURE_2D,te,0,0,re,z,bt):e.texImage2D(i.TEXTURE_2D,te,_t,re,z,bt);M.generateMipmaps=!1}else if(ne){if(le){let te=Ae(Lt);e.texStorage2D(i.TEXTURE_2D,Ye,_t,te.width,te.height)}Ie&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,re,z,Lt)}else e.texImage2D(i.TEXTURE_2D,0,_t,re,z,Lt);T(M)&&M.mipmapsAutoUpdate===!0&&b(wt),Ht.__version=Kt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function nt(R,M,et){if(M.image.length!==6)return;let wt=k(R,M),At=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+et);let Kt=n.get(At);if(At.version!==Kt.__version||wt===!0){e.activeTexture(i.TEXTURE0+et);let Ht=tn.getPrimaries(tn.workingColorSpace),Ct=M.colorSpace===As?null:tn.getPrimaries(M.colorSpace),Lt=M.colorSpace===As||Ht===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let re=M.isCompressedTexture||M.image[0].isCompressedTexture,z=M.image[0]&&M.image[0].isDataTexture,_t=[];for(let _e=0;_e<6;_e++)!re&&!z?_t[_e]=v(M.image[_e],!0,s.maxCubemapSize):_t[_e]=z?M.image[_e].image:M.image[_e],_t[_e]=yt(M,_t[_e]);let bt=_t[0],oe=r.convert(M.format,M.colorSpace),ne=r.convert(M.type),le=E(M.internalFormat,oe,ne,M.normalized,M.colorSpace),Ie=M.isVideoTexture!==!0,Ye=Kt.__version===void 0||wt===!0,te=At.dataReady,De=w(M,bt);I(i.TEXTURE_CUBE_MAP,M);let Xe;if(M.isDepthTexture){if(le=_(M.format===ws,M.type),Ye)if(Ie)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,bt.width,bt.height);else for(let _e=0;_e<6;_e++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,bt.width,bt.height,0,oe,ne,null)}else if(re){Ie&&Ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,De,le,bt.width,bt.height);for(let _e=0;_e<6;_e++){Xe=_t[_e].mipmaps;for(let an=0;an<Xe.length;an++){let Sn=Xe[an];M.format!==Yi?oe!==null?Ie?te&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,an,0,0,Sn.width,Sn.height,oe,Sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,an,le,Sn.width,Sn.height,0,Sn.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,an,0,0,Sn.width,Sn.height,oe,ne,Sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,an,le,Sn.width,Sn.height,0,oe,ne,Sn.data)}}}else{if(Xe=M.mipmaps,Ie&&Ye){Xe.length>0&&De++;let _e=Ae(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,De,le,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(z){Ie?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,_t[_e].width,_t[_e].height,oe,ne,_t[_e].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,_t[_e].width,_t[_e].height,0,oe,ne,_t[_e].data);for(let an=0;an<Xe.length;an++){let Ci=Xe[an].image[_e].image;Ie?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,an+1,0,0,Ci.width,Ci.height,oe,ne,Ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,an+1,le,Ci.width,Ci.height,0,oe,ne,Ci.data)}}else{Ie?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,oe,ne,_t[_e]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,oe,ne,_t[_e]);for(let an=0;an<Xe.length;an++){let Sn=Xe[an];Ie?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,an+1,0,0,oe,ne,Sn.image[_e]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,an+1,le,oe,ne,Sn.image[_e])}}}T(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Kt.__version=At.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function dt(R,M,et,wt,At,Kt){let Ht=r.convert(et.format,et.colorSpace),Ct=r.convert(et.type),Lt=E(et.internalFormat,Ht,Ct,et.normalized,et.colorSpace),re=n.get(M),z=n.get(et);if(z.__renderTarget=M,!re.__hasExternalTextures){let _t=Math.max(1,M.width>>Kt),bt=Math.max(1,M.height>>Kt);At===i.TEXTURE_3D||At===i.TEXTURE_2D_ARRAY?e.texImage3D(At,Kt,Lt,_t,bt,M.depth,0,Ht,Ct,null):e.texImage2D(At,Kt,Lt,_t,bt,0,Ht,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),X(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,At,z.__webglTexture,0,Gt(M)):(At===i.TEXTURE_2D||At>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&At<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,At,z.__webglTexture,Kt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(R,M,et){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let wt=M.depthTexture,At=wt&&wt.isDepthTexture?wt.type:null,Kt=_(M.stencilBuffer,At),Ht=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;X(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(M),Kt,M.width,M.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(M),Kt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Kt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,R)}else{let wt=M.textures;for(let At=0;At<wt.length;At++){let Kt=wt[At],Ht=r.convert(Kt.format,Kt.colorSpace),Ct=r.convert(Kt.type),Lt=E(Kt.internalFormat,Ht,Ct,Kt.normalized,Kt.colorSpace);X(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(M),Lt,M.width,M.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(M),Lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(R,M,et){let wt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let At=n.get(M.depthTexture);At.__renderTarget=M;let Kt=wt?M.depthTexture.image[0]:M.depthTexture.image;(!At.__webglTexture||Kt.width!==M.width||Kt.height!==M.height)&&(Kt.width=M.width,Kt.height=M.height,M.depthTexture.needsUpdate=!0),wt?qt(M.depthTexture,0):Ot(M.depthTexture,0);let Ht=At.__webglTexture,Ct=Gt(M),Lt=wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,re=M.depthTexture.format===ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ms)X(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Lt,Ht,0,Ct):i.framebufferTexture2D(i.FRAMEBUFFER,re,Lt,Ht,0);else if(M.depthTexture.format===ws)X(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Lt,Ht,0,Ct):i.framebufferTexture2D(i.FRAMEBUFFER,re,Lt,Ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(R){let M=n.get(R),et=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let wt=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),wt){let At=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,wt.removeEventListener("dispose",At)};wt.addEventListener("dispose",At),M.__depthDisposeCallback=At}M.__boundDepthTexture=wt}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(et)for(let wt=0;wt<6;wt++)ct(M.__webglFramebuffer[wt],R,wt);else R.texture.mipmaps.length>0?ct(M.__webglFramebuffer[0],R,0):ct(M.__webglFramebuffer,R,0);else if(et){M.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[wt]),M.__webglDepthbuffer[wt]===void 0)M.__webglDepthbuffer[wt]=i.createRenderbuffer(),$(M.__webglDepthbuffer[wt],R,!1);else{let At=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Kt=M.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,Kt),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,Kt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),$(M.__webglDepthbuffer,R,!1);else{let At=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Kt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Kt),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,Kt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(R,M,et){let wt=n.get(R);M!==void 0&&dt(wt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&Et(R)}function ht(R){let M=R.texture,et=n.get(R),wt=n.get(M);R.addEventListener("dispose",tt),Q(R);let At=R.textures,Kt=R.isWebGLCubeRenderTarget===!0,Ht=At.length>1;if(Ht||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=M.version,o.memory.textures++),Kt){et.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(M.mipmaps.length>0){et.__webglFramebuffer[Ct]=[];for(let Lt=0;Lt<M.mipmaps.length;Lt++)et.__webglFramebuffer[Ct][Lt]=i.createFramebuffer()}else et.__webglFramebuffer[Ct]=i.createFramebuffer()}else{if(M.mipmaps.length>0){et.__webglFramebuffer=[];for(let Ct=0;Ct<M.mipmaps.length;Ct++)et.__webglFramebuffer[Ct]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let Ct=0,Lt=At.length;Ct<Lt;Ct++){let re=n.get(At[Ct]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&X(R)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Ct=0;Ct<At.length;Ct++){let Lt=At[Ct];et.__webglColorRenderbuffer[Ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[Ct]);let re=r.convert(Lt.format,Lt.colorSpace),z=r.convert(Lt.type),_t=E(Lt.internalFormat,re,z,Lt.normalized,Lt.colorSpace,R.isXRRenderTarget===!0),bt=Gt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,_t,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,et.__webglColorRenderbuffer[Ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),$(et.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Kt){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),I(i.TEXTURE_CUBE_MAP,M);for(let Ct=0;Ct<6;Ct++)if(M.mipmaps.length>0)for(let Lt=0;Lt<M.mipmaps.length;Lt++)dt(et.__webglFramebuffer[Ct][Lt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Lt);else dt(et.__webglFramebuffer[Ct],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);T(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Ht){for(let Ct=0,Lt=At.length;Ct<Lt;Ct++){let re=At[Ct],z=n.get(re),_t=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(_t=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,z.__webglTexture),I(_t,re),dt(et.__webglFramebuffer,R,re,i.COLOR_ATTACHMENT0+Ct,_t,0),T(re)&&b(_t)}e.unbindTexture()}else{let Ct=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ct=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,wt.__webglTexture),I(Ct,M),M.mipmaps.length>0)for(let Lt=0;Lt<M.mipmaps.length;Lt++)dt(et.__webglFramebuffer[Lt],R,M,i.COLOR_ATTACHMENT0,Ct,Lt);else dt(et.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,Ct,0);T(M)?b(Ct):M.mipmaps.length>0&&i.texParameteri(Ct,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Et(R)}function C(R){let M=R.textures;for(let et=0,wt=M.length;et<wt;et++){let At=M[et];if(T(At)&&At.mipmapsAutoUpdate===!0){let Kt=L(R),Ht=n.get(At).__webglTexture;e.bindTexture(Kt,Ht),b(Kt),e.unbindTexture()}}}let Yt=[];function Jt(R){if(R.samples>0){if(X(R)===!1){let M=R.textures,et=R.width,wt=R.height,At=i.COLOR_BUFFER_BIT,Kt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(R),Ct=M.length>1;if(Ct)for(let re=0;re<M.length;re++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let re=0;re<M.length;re++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(At|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(At|=i.STENCIL_BUFFER_BIT)),Ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[re]);let z=n.get(M[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,et,wt,0,0,et,wt,At,i.NEAREST),c===!0&&(Yt.length=0,Yt.push(i.COLOR_ATTACHMENT0+re),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Yt.push(Kt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ct)for(let re=0;re<M.length;re++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[re]);let z=n.get(M[re]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Gt(R){return Math.min(s.maxSamples,R.samples)}function X(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Qt(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function yt(R,M){let et=R.colorSpace,wt=R.format,At=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||et!==Io&&et!==As&&(tn.getTransfer(et)===fn?(wt!==Yi||At!==xi)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",et)),M}function Ae(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Bt,this.resetTextureUnits=rt,this.getTextureUnits=st,this.setTextureUnits=St,this.setTexture2D=Ot,this.setTexture2DArray=ae,this.setTexture3D=Zt,this.setTextureCube=qt,this.rebindTextures=it,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=X,this.dispose=B}function $1(i,t){function e(n,s=As){let r,o=tn.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Fi)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Eh)return i.RGB;if(n===Yi)return i.RGBA;if(n===Ms)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===Zs)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(o===fn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===zl||n===kl||n===Gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===ra||n===Yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vl||n===Hl)return o===fn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xl)return r.COMPRESSED_R11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ra)return r.COMPRESSED_RG11_EAC;if(n===Yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===cc||n===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return o===fn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===fc||n===oa||n===dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var K1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j1=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ui({vertexShader:K1,fragmentShader:j1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mn(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends es{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new Kh,d={},v=e.getContextAttributes(),T=null,b=null,L=[],E=[],_=new en,w=null,Q=null,O=new jn;O.viewport=new bn;let V=new jn;V.viewport=new bn;let tt=[O,V],Y=new Tl,A=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let Ot=L[lt];return Ot===void 0&&(Ot=new Xr,L[lt]=Ot),Ot.getTargetRaySpace()},this.getControllerGrip=function(lt){let Ot=L[lt];return Ot===void 0&&(Ot=new Xr,L[lt]=Ot),Ot.getGripSpace()},this.getHand=function(lt){let Ot=L[lt];return Ot===void 0&&(Ot=new Xr,L[lt]=Ot),Ot.getHandSpace()};function j(lt){let Ot=E.indexOf(lt.inputSource);if(Ot===-1)return;let ae=L[Ot];ae!==void 0&&(ae.update(lt.inputSource,lt.frame,l||o),ae.dispatchEvent({type:lt.type,data:lt.inputSource}))}function G(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",xt);for(let lt=0;lt<L.length;lt++){let Ot=E[lt];Ot!==null&&(E[lt]=null,L[lt].disconnect(Ot))}A=null,B=null,p.reset();for(let lt in d)delete d[lt];if(t.setRenderTarget(T),m=null,u=null,f=null,s=null,b=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),Q!==null){let lt=Q.camera;lt.fov=Q.fov,lt.zoom=Q.zoom,lt.updateProjectionMatrix(),Q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",G),s.addEventListener("inputsourceschange",xt),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Zt=null,qt=null;v.depth&&(qt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ae=v.stencil?ws:Ms,Zt=v.stencil?mr:Xi);let pt={colorFormat:e.RGBA8,depthFormat:qt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new wi(u.textureWidth,u.textureHeight,{format:Yi,type:xi,depthTexture:new bs(u.textureWidth,u.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ae),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new wi(m.framebufferWidth,m.framebufferHeight,{format:Yi,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function xt(lt){for(let Ot=0;Ot<lt.removed.length;Ot++){let ae=lt.removed[Ot],Zt=E.indexOf(ae);Zt>=0&&(E[Zt]=null,L[Zt].disconnect(ae))}for(let Ot=0;Ot<lt.added.length;Ot++){let ae=lt.added[Ot],Zt=E.indexOf(ae);if(Zt===-1){for(let pt=0;pt<L.length;pt++)if(pt>=E.length){E.push(ae),Zt=pt;break}else if(E[pt]===null){E[pt]=ae,Zt=pt;break}if(Zt===-1)break}let qt=L[Zt];qt&&qt.connect(ae)}}function H(lt,Ot){Ot===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(Ot.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let Ot=lt.near,ae=lt.far;p.texture!==null&&(p.depthNear>0&&(Ot=p.depthNear),p.depthFar>0&&(ae=p.depthFar)),Y.near=V.near=O.near=Ot,Y.far=V.far=O.far=ae,(A!==Y.near||B!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),A=Y.near,B=Y.far),Y.layers.mask=lt.layers.mask|6,O.layers.mask=Y.layers.mask&-5,V.layers.mask=Y.layers.mask&-3;let Zt=lt.parent,qt=Y.cameras;H(Y,Zt);for(let pt=0;pt<qt.length;pt++)H(qt[pt],Zt);Y.projectionMatrix.copy(O.projectionMatrix),Y.projectionMatrixInverse.copy(O.projectionMatrixInverse),Q===null&&lt.isPerspectiveCamera&&(Q={camera:lt,fov:lt.fov,zoom:lt.zoom}),rt(lt,Y,Zt)};function rt(lt,Ot,ae){ae===null?lt.matrix.copy(Ot.matrixWorld):(lt.matrix.copy(ae.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(Ot.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(Ot.projectionMatrix),lt.projectionMatrixInverse.copy(Ot.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Do*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(lt){c=lt,u!==null&&(u.fixedFoveation=lt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=lt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Y)},this.getCameraTexture=function(lt){return d[lt]};let st=null;function St(lt,Ot){if(h=Ot.getViewerPose(l||o),g=Ot,h!==null){let ae=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let Zt=!1;ae.length!==Y.cameras.length&&(Y.cameras.length=0,Zt=!0);for(let F=0;F<ae.length;F++){let I=ae[F],k=null;if(m!==null)k=m.getViewport(I);else{let vt=f.getViewSubImage(u,I);k=vt.viewport,F===0&&(t.setRenderTargetTextures(b,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(b))}let Z=tt[F];Z===void 0&&(Z=new jn,Z.layers.enable(F),Z.viewport=new bn,tt[F]=Z),Z.matrix.fromArray(I.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(I.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(k.x,k.y,k.width,k.height),F===0&&(Y.matrix.copy(Z.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Zt===!0&&Y.cameras.push(Z)}let qt=s.enabledFeatures;if(qt&&qt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let F=f.getDepthInformation(ae[0]);F&&F.isValid&&F.texture&&p.init(F,s.renderState)}if(qt&&qt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let F=0;F<ae.length;F++){let I=ae[F].camera;if(I){let k=d[I];k||(k=new Xo,d[I]=k);let Z=f.getCameraImage(I);k.sourceTexture=Z}}}}for(let ae=0;ae<L.length;ae++){let Zt=E[ae],qt=L[ae];Zt!==null&&qt!==void 0&&qt.update(Zt,Ot,l||o)}st&&st(lt,Ot),Ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ot}),g=null}let Bt=new ad;Bt.setAnimationLoop(St),this.setAnimationLoop=function(lt){st=lt},this.dispose=function(){}}},Q1=new on,xd=new He;xd.set(-1,0,0,0,1,0,0,0,1);function tx(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Nh(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,v,T,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,b)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,v,T):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Yn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Yn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let v=t.get(d),T=v.envMap,b=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xd),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,v,T){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*v,p.scale.value=T*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,v){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Yn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let v=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ex(i,t,e,n){let s={},r={};function o(v,T){let b=T.program;n.uniformBlockBinding(v,b,s[v.id])}function a(v,T){let b=s[v.id];b===void 0&&(g(v),b=c(v),s[v.id]=b,v.addEventListener("dispose",p));let L=T.program;n.updateUBOMapping(v,L);let E=t.render.frame;r[v.id]!==E&&(l(v),r[v.id]=E)}function c(v){let T=i.createBuffer(),b=v.__size,L=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,L),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(v){let T=s[v.id],b=v.uniforms,L=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,_=b.length;E<_;E++){let w=b[E];if(Array.isArray(w))for(let Q=0,O=w.length;Q<O;Q++)h(w[Q],E,Q,L);else h(w,E,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,b,L){if(u(v,T,b,L)===!0){let E=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let Q=0;Q<_.length;Q++){let O=_[Q],V=x(O,!0);f(O,v.__data,w),w+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function f(v,T,b){typeof v=="number"||typeof v=="boolean"?T[b]=v:v.isMatrix3?(T[b]=v.elements[0],T[b+1]=v.elements[1],T[b+2]=v.elements[2],T[b+3]=0,T[b+4]=v.elements[3],T[b+5]=v.elements[4],T[b+6]=v.elements[5],T[b+7]=0,T[b+8]=v.elements[6],T[b+9]=v.elements[7],T[b+10]=v.elements[8],T[b+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-b),b):v.toArray(T,b)}function u(v,T,b,L){let E=v.value,_=T+"_"+b;if(Array.isArray(E)){L[_]===void 0&&(L[_]=[]);let w=L[_],Q=!1;for(let O=0;O<E.length;O++)m(E[O],w,O)===!0&&(Q=!0);return Q}return m(E,L,_)}function m(v,T,b){if(T[b]===void 0)return typeof v=="number"||typeof v=="boolean"?T[b]=v:ArrayBuffer.isView(v)?T[b]=v.slice():T[b]=v.clone(),!0;{let L=T[b];if(typeof v=="number"||typeof v=="boolean"){if(L!==v)return T[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(L.equals(v)===!1)return L.copy(v),!0}}return!1}function g(v){let T=v.uniforms,b=0,L=16;for(let _=0,w=T.length;_<w;_++){let Q=Array.isArray(T[_])?T[_]:[T[_]];for(let O=0,V=Q.length;O<V;O++){let tt=Q[O],Y=Array.isArray(tt.value)?tt.value:[tt.value],A=Array.isArray(T[_])||Array.isArray(tt.value),B=b;for(let G=0,xt=Y.length;G<xt;G++){let H=Y[G],rt=x(H,A),st=b%L,St=st%rt.boundary,Bt=st+St;b+=St,Bt!==0&&L-Bt<rt.storage&&(b+=L-Bt),G===0&&(B=b),b+=rt.storage}let j=tt.type==="int"?Int32Array:tt.type==="uint"?Uint32Array:Float32Array;tt.__data=new j((b-B)/Float32Array.BYTES_PER_ELEMENT),tt.__offset=B}}let E=b%L;return E>0&&(b+=L-E),v.__size=b,v.__cache={},this}function x(v,T){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(v){let T=v.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:d}}var nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function ix(){return ls===null&&(ls=new ko(nx,16,16,Zs,qi),ls.name="DFG_LUT",ls.minFilter=hi,ls.magFilter=hi,ls.wrapS=ts,ls.wrapT=ts,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var xc=class{constructor(t={}){let{canvas:e=Pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=xi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=m,p=new Set([Ol,Fl,Ul]),d=new Set([xi,Xi,io,mr,Ll,Dl]),v=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},L=null,E=null,_=[],w=[],Q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,V=!1,tt=null,Y=null,A=null,B=null;this._outputColorSpace=qn;let j=0,G=0,xt=null,H=-1,rt=null,st=new bn,St=new bn,Bt=null,lt=new Be(0),Ot=0,ae=e.width,Zt=e.height,qt=1,pt=null,Nt=null,F=new bn(0,0,ae,Zt),I=new bn(0,0,ae,Zt),k=!1,Z=new Gs,vt=new cl,ot=!1,nt=!1,dt=new on,$=new gt,ct=new bn,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ht(){return xt===null?qt:1}let C=n;function Yt(S,q){return e.getContext(S,q)}let Jt,Gt,X,Qt,yt,Ae,R,M,et,wt,At,Kt,Ht,Ct,Lt,re,z,_t,bt,oe,ne,le,Ie;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",De,!1),e.addEventListener("webglcontextrestored",Xe,!1),e.addEventListener("webglcontextcreationerror",_e,!1),C===null){let q="webgl2";if(C=Yt(q,S),C===null)throw Yt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(S){throw e.removeEventListener("webglcontextlost",De,!1),e.removeEventListener("webglcontextrestored",Xe,!1),e.removeEventListener("webglcontextcreationerror",_e,!1),Ge("WebGLRenderer: "+S.message),S}function Ye(){Jt=new pg(C),Jt.init(),ne=new $1(C,Jt),Gt=new ig(C,Jt,t,ne),X=new Z1(C,Jt),Gt.reversedDepthBuffer&&u&&X.buffers.depth.setReversed(!0),Y=C.createFramebuffer(),A=C.createFramebuffer(),B=C.createFramebuffer(),Qt=new xg(C),yt=new N1,Ae=new J1(C,Jt,X,yt,Gt,ne,Qt),R=new dg(O),M=new vp(C),le=new eg(C,M),et=new mg(C,M,Qt,le),wt=new vg(C,et,M,le,Qt),_t=new _g(C,Gt,Ae),Lt=new sg(yt),At=new D1(O,R,Jt,Gt,le,Lt),Kt=new tx(O,yt),Ht=new F1,Ct=new V1(Jt),z=new tg(O,R,X,wt,g,c),re=new Y1(O,wt,Gt),Ie=new ex(C,Qt,Gt,X),bt=new ng(C,Jt,Qt),oe=new gg(C,Jt,Qt),Qt.programs=At.programs,O.capabilities=Gt,O.extensions=Jt,O.properties=yt,O.renderLists=Ht,O.shadowMap=re,O.state=X,O.info=Qt}x!==xi&&(Q=new Mg(x,e.width,e.height,a,s,r));let te=new jh(O,C);this.xr=te,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=Jt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Jt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return qt},this.setPixelRatio=function(S){S!==void 0&&(qt=S,this.setSize(ae,Zt,!1))},this.getSize=function(S){return S.set(ae,Zt)},this.setSize=function(S,q,Mt=!0){if(te.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=S,Zt=q,e.width=Math.floor(S*qt),e.height=Math.floor(q*qt),Mt===!0&&(e.style.width=S+"px",e.style.height=q+"px"),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,S,q)},this.getDrawingBufferSize=function(S){return S.set(ae*qt,Zt*qt).floor()},this.setDrawingBufferSize=function(S,q,Mt){ae=S,Zt=q,qt=Mt,e.width=Math.floor(S*Mt),e.height=Math.floor(q*Mt),this.setViewport(0,0,S,q)},this.setEffects=function(S){if(x===xi){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let q=0;q<S.length;q++)if(S[q].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(st)},this.getViewport=function(S){return S.copy(F)},this.setViewport=function(S,q,Mt,ft){S.isVector4?F.set(S.x,S.y,S.z,S.w):F.set(S,q,Mt,ft),X.viewport(st.copy(F).multiplyScalar(ht()).round())},this.getScissor=function(S){return S.copy(I)},this.setScissor=function(S,q,Mt,ft){S.isVector4?I.set(S.x,S.y,S.z,S.w):I.set(S,q,Mt,ft),X.scissor(St.copy(I).multiplyScalar(ht()).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(S){X.setScissorTest(k=S)},this.setOpaqueSort=function(S){pt=S},this.setTransparentSort=function(S){Nt=S},this.getClearColor=function(S){return S.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(S=!0,q=!0,Mt=!0){let ft=0;if(S){let J=!1;if(xt!==null){let he=xt.texture.format;J=p.has(he)}if(J){let he=xt.texture.type,Se=d.has(he),kt=z.getClearColor(),fe=z.getClearAlpha(),Te=kt.r,Re=kt.g,Ee=kt.b;Se?(v[0]=Te,v[1]=Re,v[2]=Ee,v[3]=fe,C.clearBufferuiv(C.COLOR,0,v)):(T[0]=Te,T[1]=Re,T[2]=Ee,T[3]=fe,C.clearBufferiv(C.COLOR,0,T))}else ft|=C.COLOR_BUFFER_BIT}q&&(ft|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Mt&&(ft|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ft!==0&&C.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),tt=S},this.dispose=function(){e.removeEventListener("webglcontextlost",De,!1),e.removeEventListener("webglcontextrestored",Xe,!1),e.removeEventListener("webglcontextcreationerror",_e,!1),z.dispose(),Ht.dispose(),Ct.dispose(),Ae.dispose(),yt.dispose(),R.dispose(),wt.dispose(),et.dispose(),le.dispose(),Ie.dispose(),At.dispose(),te.dispose(),te.removeEventListener("sessionstart",ya),te.removeEventListener("sessionend",vr),ri.stop()};function De(S){S.preventDefault(),Lh("WebGLRenderer: Context Lost."),V=!0}function Xe(){Lh("WebGLRenderer: Context Restored."),V=!1;let S=Qt.autoReset,q=re.enabled,Mt=re.autoUpdate,ft=re.needsUpdate,J=re.type;Ye(),Qt.autoReset=S,re.enabled=q,re.autoUpdate=Mt,re.needsUpdate=ft,re.type=J}function _e(S){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function an(S){let q=S.target;q.removeEventListener("dispose",an),Sn(q)}function Sn(S){Ci(S),yt.remove(S)}function Ci(S){let q=yt.get(S).programs;q!==void 0&&(q.forEach(function(Mt){At.releaseProgram(Mt)}),S.isShaderMaterial&&At.releaseShaderCache(S))}this.renderBufferDirect=function(S,q,Mt,ft,J,he){q===null&&(q=Et);let Se=J.isMesh&&J.matrixWorld.determinantAffine()<0,kt=Tn(S,q,Mt,ft,J);X.setMaterial(ft,Se);let fe=Mt.index,Te=1;if(ft.wireframe===!0){if(fe=et.getWireframeAttribute(Mt),fe===void 0)return;Te=2}let Re=Mt.drawRange,Ee=Mt.attributes.position,be=Re.start*Te,Ze=(Re.start+Re.count)*Te;he!==null&&(be=Math.max(be,he.start*Te),Ze=Math.min(Ze,(he.start+he.count)*Te)),fe!==null?(be=Math.max(be,0),Ze=Math.min(Ze,fe.count)):Ee!=null&&(be=Math.max(be,0),Ze=Math.min(Ze,Ee.count));let Mn=Ze-be;if(Mn<0||Mn===1/0)return;le.setup(J,ft,kt,Mt,fe);let cn,un=bt;if(fe!==null&&(cn=M.get(fe),un=oe,un.setIndex(cn)),J.isMesh)ft.wireframe===!0?(X.setLineWidth(ft.wireframeLinewidth*ht()),un.setMode(C.LINES)):un.setMode(C.TRIANGLES);else if(J.isLine){let En=ft.linewidth;En===void 0&&(En=1),X.setLineWidth(En*ht()),J.isLineSegments?un.setMode(C.LINES):J.isLineLoop?un.setMode(C.LINE_LOOP):un.setMode(C.LINE_STRIP)}else J.isPoints?un.setMode(C.POINTS):J.isSprite&&un.setMode(C.TRIANGLES);if(J.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))un.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let En=J._multiDrawStarts,we=J._multiDrawCounts,Cn=J._multiDrawCount,rn=fe?M.get(fe).bytesPerElement:1,mi=yt.get(ft).currentProgram.getUniforms();for(let On=0;On<Cn;On++)mi.setValue(C,"_gl_DrawID",On),un.render(En[On]/rn,we[On])}else if(J.isInstancedMesh)un.renderInstances(be,Mn,J.count);else if(Mt.isInstancedBufferGeometry){let En=Mt._maxInstanceCount!==void 0?Mt._maxInstanceCount:1/0,we=Math.min(Mt.instanceCount,En);un.renderInstances(be,Mn,we)}else un.render(be,Mn)};function pi(S,q,Mt,ft){tt!==null&&S.isNodeMaterial&&tt.setObject(ft,S),ot===!0&&Lt.setState(S,Mt,!1),S.transparent===!0&&S.side===gi&&S.forceSinglePass===!1?(S.side=Yn,S.needsUpdate=!0,Bi(S,q,ft),S.side=qs,S.needsUpdate=!0,Bi(S,q,ft),S.side=gi):Bi(S,q,ft)}this.compile=function(S,q,Mt=null){Mt===null&&(Mt=S),tt!==null&&tt.renderStart(S,q,Mt),E=Ct.get(Mt),E.init(q),w.push(E),Mt.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),S!==Mt&&S.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),E.setupLights(),tt!==null&&tt.updateLights(E.state.lightsArray),nt=this.localClippingEnabled,ot=Lt.init(this.clippingPlanes,nt),ot===!0&&Lt.setGlobalState(this.clippingPlanes,q),tt!==null&&re.render(E.state.shadowsArray,Mt,q);let ft=new Set;return S.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let he=J.material;if(he)if(Array.isArray(he))for(let Se=0;Se<he.length;Se++){let kt=he[Se];pi(kt,Mt,q,J),ft.add(kt)}else pi(he,Mt,q,J),ft.add(he)}),E=w.pop(),tt!==null&&tt.renderEnd(),ft},this.compileAsync=function(S,q,Mt=null){let ft=this.compile(S,q,Mt);return new Promise(J=>{function he(){if(ft.forEach(function(Se){let fe=yt.get(Se).currentProgram;(fe===void 0||fe.isReady())&&ft.delete(Se)}),ft.size===0){J(S);return}setTimeout(he,10)}Jt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let yi=null;function ho(S){yi&&yi(S)}function ya(){ri.stop()}function vr(){ri.start()}let ri=new ad;ri.setAnimationLoop(ho),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(S){yi=S,te.setAnimationLoop(S),S===null?ri.stop():ri.start()},te.addEventListener("sessionstart",ya),te.addEventListener("sessionend",vr),this.render=function(S,q){if(q!==void 0&&q.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;tt!==null&&tt.renderStart(S,q);let Mt=te.enabled===!0&&te.isPresenting===!0,ft=Q!==null&&(xt===null||Mt)&&Q.begin(O,xt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(q),q=te.getCamera()),S.isScene===!0&&S.onBeforeRender(O,S,q,xt),E=Ct.get(S,w.length),E.init(q),E.state.textureUnits=Ae.getTextureUnits(),w.push(E),dt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?vt.setFromArrayCamera(q):Z.setFromProjectionMatrix(dt,Di,q.reversedDepth),nt=this.localClippingEnabled,ot=Lt.init(this.clippingPlanes,nt),L=Ht.get(S,_.length),L.init(),_.push(L),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Se=O.xr.getDepthSensingMesh();Se!==null&&ds(Se,q,-1/0,O.sortObjects)}ds(S,q,0,O.sortObjects),L.finish(),tt!==null&&tt.updateLights(E.state.lightsArray),O.sortObjects===!0&&L.sort(pt,Nt),it=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,it&&z.addToRenderList(L,S),this.info.autoReset===!0&&this.info.reset(),ot===!0&&Lt.beginShadows();let J=E.state.shadowsArray;if(re.render(J,S,q),ot===!0&&Lt.endShadows(),(ft&&Q.hasRenderPass())===!1){let Se=L.opaque,kt=L.transmissive;if(E.setupLights(),q.isArrayCamera){let fe=q.cameras;if(kt.length>0)for(let Te=0,Re=fe.length;Te<Re;Te++){let Ee=fe[Te];uo(Se,kt,S,Ee)}it&&z.render(S);for(let Te=0,Re=fe.length;Te<Re;Te++){let Ee=fe[Te];Rs(L,S,Ee,Ee.viewport)}}else kt.length>0&&uo(Se,kt,S,q),it&&z.render(S),Rs(L,S,q)}xt!==null&&G===0&&(Ae.updateMultisampleRenderTarget(xt),Ae.updateRenderTargetMipmap(xt)),ft&&Q.end(O),S.isScene===!0&&S.onAfterRender(O,S,q),le.resetDefaultState(),H=-1,rt=null,w.pop(),w.length>0?(E=w[w.length-1],Ae.setTextureUnits(E.state.textureUnits),ot===!0&&Lt.setGlobalState(O.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?L=_[_.length-1]:L=null,tt!==null&&tt.renderEnd()};function ds(S,q,Mt,ft){if(S.visible===!1)return;if(S.layers.test(q.layers)){if(S.isGroup)Mt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(q);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Se=q.isArrayCamera?vt:Z;if(!S.frustumCulled||S.intersectsFrustum(Se)){ft&&ct.setFromMatrixPosition(S.matrixWorld).applyMatrix4(dt);let kt=wt.update(S),fe=S.material;fe.visible&&L.push(S,kt,fe,Mt,ct.z,null,q)}}else if(S.isMesh||S.isLine||S.isPoints){let Se=q.isArrayCamera?vt:Z;if(!S.frustumCulled||S.intersectsFrustum(Se)){let kt=wt.update(S),fe=S.material;if(ft&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ct.copy(S.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),ct.copy(kt.boundingSphere.center)),ct.applyMatrix4(S.matrixWorld).applyMatrix4(dt)),Array.isArray(fe)){let Te=kt.groups;for(let Re=0,Ee=Te.length;Re<Ee;Re++){let be=Te[Re],Ze=fe[be.materialIndex];Ze&&Ze.visible&&L.push(S,kt,Ze,Mt,ct.z,be,q)}}else fe.visible&&L.push(S,kt,fe,Mt,ct.z,null,q)}}}let he=S.children;for(let Se=0,kt=he.length;Se<kt;Se++)ds(he[Se],q,Mt,ft)}function Rs(S,q,Mt,ft){let{opaque:J,transmissive:he,transparent:Se}=S;E.setupLightsView(Mt),ot===!0&&Lt.setGlobalState(O.clippingPlanes,Mt),ft&&X.viewport(st.copy(ft)),J.length>0&&Ji(J,q,Mt),he.length>0&&Ji(he,q,Mt),Se.length>0&&Ji(Se,q,Mt),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function uo(S,q,Mt,ft){if((Mt.isScene===!0?Mt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ft.id]===void 0){let be=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ft.id]=new wi(1,1,{generateMipmaps:!0,type:be?qi:xi,minFilter:Ss,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tn.workingColorSpace})}let he=E.state.transmissionRenderTarget[ft.id],Se=ft.viewport||st;he.setSize(Se.z*O.transmissionResolutionScale,Se.w*O.transmissionResolutionScale);let kt=O.getRenderTarget(),fe=O.getActiveCubeFace(),Te=O.getActiveMipmapLevel();O.setRenderTarget(he),O.getClearColor(lt),Ot=O.getClearAlpha(),Ot<1&&O.setClearColor(16777215,.5),O.clear(),it&&z.render(Mt);let Re=O.toneMapping;O.toneMapping=as;let Ee=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),E.setupLightsView(ft),ot===!0&&Lt.setGlobalState(O.clippingPlanes,ft),Ji(S,Mt,ft),Ae.updateMultisampleRenderTarget(he),Ae.updateRenderTargetMipmap(he),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Ze=0,Mn=q.length;Ze<Mn;Ze++){let cn=q[Ze],{object:un,geometry:En,material:we,group:Cn}=cn;if(we.side===gi&&un.layers.test(ft.layers)){let rn=we.side;we.side=Yn,we.needsUpdate=!0,er(un,Mt,ft,En,we,Cn),we.side=rn,we.needsUpdate=!0,be=!0}}be===!0&&(Ae.updateMultisampleRenderTarget(he),Ae.updateRenderTargetMipmap(he))}O.setRenderTarget(kt,fe,Te),O.setClearColor(lt,Ot),Ee!==void 0&&(ft.viewport=Ee),O.toneMapping=Re}function Ji(S,q,Mt){let ft=q.isScene===!0?q.overrideMaterial:null;for(let J=0,he=S.length;J<he;J++){let Se=S[J],{object:kt,geometry:fe,group:Te}=Se,Re=Se.material;Re.allowOverride===!0&&ft!==null&&(Re=ft),kt.layers.test(Mt.layers)&&er(kt,q,Mt,fe,Re,Te)}}function er(S,q,Mt,ft,J,he){tt!==null&&J.isNodeMaterial&&tt.setObject(S,J),S.onBeforeRender(O,q,Mt,ft,J,he),S.modelViewMatrix.multiplyMatrices(Mt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),J.onBeforeRender(O,q,Mt,ft,S,he),J.transparent===!0&&J.side===gi&&J.forceSinglePass===!1?(J.side=Yn,J.needsUpdate=!0,O.renderBufferDirect(Mt,q,ft,J,S,he),J.side=qs,J.needsUpdate=!0,O.renderBufferDirect(Mt,q,ft,J,S,he),J.side=gi):O.renderBufferDirect(Mt,q,ft,J,S,he),S.onAfterRender(O,q,Mt,ft,J,he)}function nr(S){let q=0;for(let Mt of S)Mt.texture!==null&&q++;return q}function Bi(S,q,Mt){q.isScene!==!0&&(q=Et);let ft=yt.get(S),J=E.state.lights,he=E.state.shadowsArray,Se=J.state.version,kt=At.getParameters(S,J.state,he,q,Mt,E.state.lightProbeGridArray),fe=At.getProgramCacheKey(kt),Te=ft.programs;ft.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?q.environment:null,ft.fog=q.fog;let Re=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;ft.envMap=R.get(S.envMap||ft.environment,Re),ft.envMapRotation=ft.environment!==null&&S.envMap===null?q.environmentRotation:S.envMapRotation,Te===void 0&&(S.addEventListener("dispose",an),Te=new Map,ft.programs=Te,ft.programVariants=new Map);let Ee=Te.get(fe);if(Ee!==void 0){if(ft.currentProgram===Ee&&ft.lightsStateVersion===Se)return fo(S,kt),Ee}else kt.uniforms=At.getUniforms(S),tt!==null&&S.isNodeMaterial&&tt.build(S,Mt,kt),S.onBeforeCompile(kt,O),Ee=At.acquireProgram(kt,fe),Te.set(fe,Ee),ft.uniforms=kt.uniforms;let be=ft.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(be.clippingPlanes=Lt.uniform),fo(S,kt),ft.needsLights=yr(S),ft.lightsStateVersion=Se,ft.needsLights&&(be.ambientLightColor.value=J.state.ambient,be.lightProbe.value=J.state.probe,be.sunLights.value=J.state.sun,be.sunLightShadows.value=J.state.sunShadow,be.directionalLights.value=J.state.directional,be.directionalLightShadows.value=J.state.directionalShadow,be.spotLights.value=J.state.spot,be.spotLightShadows.value=J.state.spotShadow,be.rectAreaLights.value=J.state.rectArea,be.ltc_1.value=J.state.rectAreaLTC1,be.ltc_2.value=J.state.rectAreaLTC2,be.pointLights.value=J.state.point,be.pointLightShadows.value=J.state.pointShadow,be.hemisphereLights.value=J.state.hemi,be.sunShadowMatrix.value=J.state.sunShadowMatrix,be.sunShadowCascade.value=J.state.sunShadowCascade,be.directionalShadowMatrix.value=J.state.directionalShadowMatrix,be.spotLightMatrix.value=J.state.spotLightMatrix,be.spotLightMap.value=J.state.spotLightMap,be.pointShadowMatrix.value=J.state.pointShadowMatrix),ft.numLightProbeGrids=nr(E.state.lightProbeGridArray),ft.currentProgram=Ee,ft.uniformsList=null,Ee}function ir(S,q,Mt,ft,J){let he=yt.get(S),Se=he.currentProgram.id+","+ft+","+J,kt=he.programVariants.get(Se);return kt===void 0?(kt=Bi(S,q,Mt),he.programVariants.set(Se,kt)):(he.currentProgram=kt,he.uniformsList=null,he.outputColorSpace=ft,he.toneMapping=J),kt}function Is(S){if(S.uniformsList===null){let q=S.currentProgram.getUniforms();S.uniformsList=so.seqWithValue(q.seq,S.uniforms)}return S.uniformsList}function fo(S,q){let Mt=yt.get(S);Mt.outputColorSpace=q.outputColorSpace,Mt.batching=q.batching,Mt.batchingColor=q.batchingColor,Mt.instancing=q.instancing,Mt.instancingColor=q.instancingColor,Mt.instancingMorph=q.instancingMorph,Mt.skinning=q.skinning,Mt.morphTargets=q.morphTargets,Mt.morphNormals=q.morphNormals,Mt.morphColors=q.morphColors,Mt.morphTargetsCount=q.morphTargetsCount,Mt.numClippingPlanes=q.numClippingPlanes,Mt.numIntersection=q.numClipIntersection,Mt.vertexAlphas=q.vertexAlphas,Mt.vertexTangents=q.vertexTangents,Mt.toneMapping=q.toneMapping}function Tn(S,q,Mt,ft,J){q.isScene!==!0&&(q=Et),Ae.resetTextureUnits();let he=q.fog,Se=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial?q.environment:null,kt=xt===null?O.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:tn.workingColorSpace,fe=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial&&!ft.envMap||ft.isMeshPhongMaterial&&!ft.envMap,Te=R.get(ft.envMap||Se,fe),Re=ft.vertexColors===!0&&!!Mt.attributes.color&&Mt.attributes.color.itemSize===4,Ee=!!Mt.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),be=!!Mt.morphAttributes.position,Ze=!!Mt.morphAttributes.normal,Mn=!!Mt.morphAttributes.color,cn=as;ft.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(cn=O.toneMapping);let un=Mt.morphAttributes.position||Mt.morphAttributes.normal||Mt.morphAttributes.color,En=un!==void 0?un.length:0,we=yt.get(ft),Cn=E.state.lights;if(ot===!0&&(nt===!0||S!==rt)){let qe=S===rt&&ft.id===H;Lt.setState(ft,S,qe)}let rn=!1,mi=!1;ft.version===we.__version?we.needsLights&&we.lightsStateVersion!==Cn.state.version||J.isBatchedMesh&&we.batching===!1||!J.isBatchedMesh&&we.batching===!0||J.isBatchedMesh&&we.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&we.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&we.instancing===!1||!J.isInstancedMesh&&we.instancing===!0||J.isSkinnedMesh&&we.skinning===!1||!J.isSkinnedMesh&&we.skinning===!0||J.isInstancedMesh&&we.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&we.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&we.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&we.instancingMorph===!1&&J.morphTexture!==null||we.envMap!==Te||ft.fog===!0&&we.fog!==he||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Lt.numPlanes||we.numIntersection!==Lt.numIntersection)||we.vertexAlphas!==Re||we.vertexTangents!==Ee||we.morphTargets!==be||we.morphNormals!==Ze||we.morphColors!==Mn||we.morphTargetsCount!==En||we.numLightProbeGrids!==nr(E.state.lightProbeGridArray)?rn=!0:(we.outputColorSpace!==kt||we.toneMapping!==cn)&&(mi=!0):(rn=!0,we.__version=ft.version);let On=we.currentProgram;(rn===!0||mi===!0)&&(On=mi===!0?ir(ft,q,J,kt,cn):Bi(ft,q,J),tt&&ft.isNodeMaterial&&tt.onUpdateProgram(ft,On,we));let sr=!1,oi=!1,$i=!1,je=On.getUniforms(),wn=we.uniforms;if(X.useProgram(On.program)&&(sr=!0,oi=!0,$i=!0),ft.id!==H&&(H=ft.id,oi=!0),sr||rt!==S){X.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),je.setValue(C,"projectionMatrix",S.projectionMatrix),je.setValue(C,"viewMatrix",S.matrixWorldInverse);let xn=je.map.cameraPosition;xn!==void 0&&xn.setValue(C,$.setFromMatrixPosition(S.matrixWorld)),Gt.logarithmicDepthBuffer&&je.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&je.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),rt!==S&&(rt=S,oi=!0,$i=!0)}if(we.needsLights&&(Cn.state.sunShadowMap.length>0&&je.setValue(C,"sunShadowMap",Cn.state.sunShadowMap,Ae),Cn.state.directionalShadowMap.length>0&&je.setValue(C,"directionalShadowMap",Cn.state.directionalShadowMap,Ae),Cn.state.spotShadowMap.length>0&&je.setValue(C,"spotShadowMap",Cn.state.spotShadowMap,Ae),Cn.state.pointShadowMap.length>0&&je.setValue(C,"pointShadowMap",Cn.state.pointShadowMap,Ae)),J.isSkinnedMesh){je.setOptional(C,J,"bindMatrix"),je.setOptional(C,J,"bindMatrixInverse");let qe=J.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),je.setValue(C,"boneTexture",qe.boneTexture,Ae))}J.isBatchedMesh&&(je.setOptional(C,J,"batchingTexture"),je.setValue(C,"batchingTexture",J._matricesTexture,Ae),je.setOptional(C,J,"batchingIdTexture"),je.setValue(C,"batchingIdTexture",J._indirectTexture,Ae),je.setOptional(C,J,"batchingColorTexture"),J._colorsTexture!==null&&je.setValue(C,"batchingColorTexture",J._colorsTexture,Ae));let Rn=Mt.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&_t.update(J,Mt,On),(oi||we.receiveShadow!==J.receiveShadow)&&(we.receiveShadow=J.receiveShadow,je.setValue(C,"receiveShadow",J.receiveShadow)),(ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial)&&ft.envMap===null&&q.environment!==null&&(wn.envMapIntensity.value=q.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=ix()),oi){if(je.setValue(C,"toneMappingExposure",O.toneMappingExposure),we.needsLights&&Ps(wn,$i),he&&ft.fog===!0&&Kt.refreshFogUniforms(wn,he),Kt.refreshMaterialUniforms(wn,ft,qt,Zt,E.state.transmissionRenderTarget[S.id]),we.needsLights&&we.numLightProbeGrids>0){let qe=b,xn=0;for(let Mi of E.state.lightProbeGridArray)Mi.texture!==null&&(qe.textures[xn]=Mi.texture,qe.min[xn]=Mi.boundingBox.min,qe.max[xn]=Mi.boundingBox.max,qe.resolution[xn]=Mi.resolution,xn++);for(let Mi in qe)qe[Mi].length=xn;wn.probesSH.value=qe.textures,wn.probesMin.value=qe.min,wn.probesMax.value=qe.max,wn.probesResolution.value=qe.resolution}so.upload(C,Is(we),wn,Ae)}if(ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(so.upload(C,Is(we),wn,Ae),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&je.setValue(C,"center",J.center),je.setValue(C,"modelViewMatrix",J.modelViewMatrix),je.setValue(C,"normalMatrix",J.normalMatrix),je.setValue(C,"modelMatrix",J.matrixWorld),ft.uniformsGroups!==void 0){let qe=ft.uniformsGroups;for(let xn=0,Mi=qe.length;xn<Mi;xn++){let br=qe[xn];Ie.update(br,On),Ie.bind(br,On)}}return On}function Ps(S,q){S.ambientLightColor.needsUpdate=q,S.lightProbe.needsUpdate=q,S.sunLights.needsUpdate=q,S.sunLightShadows.needsUpdate=q,S.directionalLights.needsUpdate=q,S.directionalLightShadows.needsUpdate=q,S.pointLights.needsUpdate=q,S.pointLightShadows.needsUpdate=q,S.spotLights.needsUpdate=q,S.spotLightShadows.needsUpdate=q,S.rectAreaLights.needsUpdate=q,S.hemisphereLights.needsUpdate=q}function yr(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return xt},this.setRenderTargetTextures=function(S,q,Mt){let ft=yt.get(S);ft.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),yt.get(S.texture).__webglTexture=q,yt.get(S.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:Mt,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,q){let Mt=yt.get(S);Mt.__webglFramebuffer=q,Mt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(S,q=0,Mt=0){xt=S,j=q,G=Mt;let ft=null,J=!1,he=!1;if(S){let kt=yt.get(S);if(kt.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(C.FRAMEBUFFER,kt.__webglFramebuffer),st.copy(S.viewport),St.copy(S.scissor),Bt=S.scissorTest,X.viewport(st),X.scissor(St),X.setScissorTest(Bt),H=-1;return}else if(kt.__webglFramebuffer===void 0)Ae.setupRenderTarget(S);else if(kt.__hasExternalTextures)Ae.rebindTextures(S,yt.get(S.texture).__webglTexture,yt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Re=S.depthTexture;if(kt.__boundDepthTexture!==Re){if(Re!==null&&yt.has(Re)&&(S.width!==Re.image.width||S.height!==Re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(S)}}let fe=S.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(he=!0);let Te=yt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Te[q])?ft=Te[q][Mt]:ft=Te[q],J=!0):S.samples>0&&Ae.useMultisampledRTT(S)===!1?ft=yt.get(S).__webglMultisampledFramebuffer:Array.isArray(Te)?ft=Te[Mt]:ft=Te,st.copy(S.viewport),St.copy(S.scissor),Bt=S.scissorTest}else st.copy(F).multiplyScalar(qt).floor(),St.copy(I).multiplyScalar(qt).floor(),Bt=k;if(Mt!==0&&(ft=Y),X.bindFramebuffer(C.FRAMEBUFFER,ft)&&X.drawBuffers(S,ft),X.viewport(st),X.scissor(St),X.setScissorTest(Bt),J){let kt=yt.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+q,kt.__webglTexture,Mt)}else if(he){let kt=q;for(let fe=0;fe<S.textures.length;fe++){let Te=yt.get(S.textures[fe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+fe,Te.__webglTexture,Mt,kt)}}else if(S!==null&&Mt!==0){let kt=yt.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,kt.__webglTexture,Mt)}H=-1};function Mr(S){let q=yt.get(S);return(q.__readFormat!==S.format||q.__readType!==S.type)&&(q.__readFormat=S.format,q.__readType=S.type,q.__formatReadable=Gt.textureFormatReadable(S.format),q.__typeReadable=Gt.textureTypeReadable(S.type)),q}this.readRenderTargetPixels=function(S,q,Mt,ft,J,he,Se,kt=0){if(!(S&&S.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=yt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(fe=fe[Se],Array.isArray(fe)&&(fe=fe[0])),fe){X.bindFramebuffer(C.FRAMEBUFFER,fe);try{let Te=S.textures[kt],Re=Te.format,Ee=Te.type;S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+kt);let be=Mr(Te);if(be.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=S.width-ft&&Mt>=0&&Mt<=S.height-J&&C.readPixels(q,Mt,ft,J,ne.convert(Re),ne.convert(Ee),he)}finally{let Te=xt!==null?yt.get(xt).__webglFramebuffer:null;X.bindFramebuffer(C.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(S,q,Mt,ft,J,he,Se,kt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=yt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(fe=fe[Se],Array.isArray(fe)&&(fe=fe[0])),fe)if(q>=0&&q<=S.width-ft&&Mt>=0&&Mt<=S.height-J){X.bindFramebuffer(C.FRAMEBUFFER,fe);let Te=S.textures[kt],Re=Te.format,Ee=Te.type;S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+kt);let be=Mr(Te);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ze),C.bufferData(C.PIXEL_PACK_BUFFER,he.byteLength,C.STREAM_READ),C.readPixels(q,Mt,ft,J,ne.convert(Re),ne.convert(Ee),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null);let Mn=xt!==null?yt.get(xt).__webglFramebuffer:null;X.bindFramebuffer(C.FRAMEBUFFER,Mn);let cn=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Df(C,cn,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ze),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,he),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Ze),C.deleteSync(cn),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,q=null,Mt=0){let ft=Math.pow(2,-Mt),J=Math.floor(S.image.width*ft),he=Math.floor(S.image.height*ft),Se=q!==null?q.x:0,kt=q!==null?q.y:0;Ae.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,Mt,0,0,Se,kt,J,he),X.unbindTexture()},this.copyTextureToTexture=function(S,q,Mt=null,ft=null,J=0,he=0){let Se,kt,fe,Te,Re,Ee,be,Ze,Mn,cn=S.isCompressedTexture?S.mipmaps[he]:S.image;if(Mt!==null)Se=Mt.max.x-Mt.min.x,kt=Mt.max.y-Mt.min.y,fe=Mt.isBox3?Mt.max.z-Mt.min.z:1,Te=Mt.min.x,Re=Mt.min.y,Ee=Mt.isBox3?Mt.min.z:0;else{let je=Math.pow(2,-J);Se=Math.floor(cn.width*je),kt=Math.floor(cn.height*je),S.isDataArrayTexture?fe=cn.depth:S.isData3DTexture?fe=Math.floor(cn.depth*je):fe=1,Te=0,Re=0,Ee=0}ft!==null?(be=ft.x,Ze=ft.y,Mn=ft.z):(be=0,Ze=0,Mn=0);let un=ne.convert(q.format),En=ne.convert(q.type),we;q.isData3DTexture?(Ae.setTexture3D(q,0),we=C.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ae.setTexture2DArray(q,0),we=C.TEXTURE_2D_ARRAY):(Ae.setTexture2D(q,0),we=C.TEXTURE_2D),X.activeTexture(C.TEXTURE0),X.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,q.flipY),X.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),X.pixelStorei(C.UNPACK_ALIGNMENT,q.unpackAlignment);let Cn=X.getParameter(C.UNPACK_ROW_LENGTH),rn=X.getParameter(C.UNPACK_IMAGE_HEIGHT),mi=X.getParameter(C.UNPACK_SKIP_PIXELS),On=X.getParameter(C.UNPACK_SKIP_ROWS),sr=X.getParameter(C.UNPACK_SKIP_IMAGES);X.pixelStorei(C.UNPACK_ROW_LENGTH,cn.width),X.pixelStorei(C.UNPACK_IMAGE_HEIGHT,cn.height),X.pixelStorei(C.UNPACK_SKIP_PIXELS,Te),X.pixelStorei(C.UNPACK_SKIP_ROWS,Re),X.pixelStorei(C.UNPACK_SKIP_IMAGES,Ee);let oi=S.isDataArrayTexture||S.isData3DTexture,$i=q.isDataArrayTexture||q.isData3DTexture;if(S.isDepthTexture){let je=yt.get(S),wn=yt.get(q),Rn=yt.get(je.__renderTarget),qe=yt.get(wn.__renderTarget);X.bindFramebuffer(C.READ_FRAMEBUFFER,Rn.__webglFramebuffer),X.bindFramebuffer(C.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let xn=0;xn<fe;xn++)oi&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yt.get(S).__webglTexture,J,Ee+xn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yt.get(q).__webglTexture,he,Mn+xn)),C.blitFramebuffer(Te,Re,Te+Se,Re+kt,be,Ze,be+Se,Ze+kt,C.DEPTH_BUFFER_BIT,C.NEAREST);X.bindFramebuffer(C.READ_FRAMEBUFFER,null),X.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(J!==0||S.isRenderTargetTexture||yt.has(S)){let je=yt.get(S),wn=yt.get(q);X.bindFramebuffer(C.READ_FRAMEBUFFER,A),X.bindFramebuffer(C.DRAW_FRAMEBUFFER,B);for(let Rn=0;Rn<fe;Rn++)oi?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,je.__webglTexture,J,Ee+Rn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,je.__webglTexture,J),$i?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,wn.__webglTexture,he,Mn+Rn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,wn.__webglTexture,he),J!==0?C.blitFramebuffer(Te,Re,Te+Se,Re+kt,be,Ze,be+Se,Ze+kt,C.COLOR_BUFFER_BIT,C.NEAREST):$i?C.copyTexSubImage3D(we,he,be,Ze,Mn+Rn,Te,Re,Se,kt):C.copyTexSubImage2D(we,he,be,Ze,Te,Re,Se,kt);X.bindFramebuffer(C.READ_FRAMEBUFFER,null),X.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else $i?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(we,he,be,Ze,Mn,Se,kt,fe,un,En,cn.data):q.isCompressedArrayTexture?C.compressedTexSubImage3D(we,he,be,Ze,Mn,Se,kt,fe,un,cn.data):C.texSubImage3D(we,he,be,Ze,Mn,Se,kt,fe,un,En,cn):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,he,be,Ze,Se,kt,un,En,cn.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,he,be,Ze,cn.width,cn.height,un,cn.data):C.texSubImage2D(C.TEXTURE_2D,he,be,Ze,Se,kt,un,En,cn);X.pixelStorei(C.UNPACK_ROW_LENGTH,Cn),X.pixelStorei(C.UNPACK_IMAGE_HEIGHT,rn),X.pixelStorei(C.UNPACK_SKIP_PIXELS,mi),X.pixelStorei(C.UNPACK_SKIP_ROWS,On),X.pixelStorei(C.UNPACK_SKIP_IMAGES,sr),he===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&C.generateMipmap(we),X.unbindTexture()},this.initRenderTarget=function(S){yt.get(S).__webglFramebuffer===void 0&&Ae.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ae.setTextureCube(S,0):S.isData3DTexture?Ae.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ae.setTexture2DArray(S,0):Ae.setTexture2D(S,0),X.unbindTexture()},this.resetState=function(){j=0,G=0,xt=null,X.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=tn._getDrawingBufferColorSpace(t),e.unpackColorSpace=tn._getUnpackColorSpace()}};var hn=(i,t=0,e=1)=>i<t?t:i>e?e:i,Pt=(i,t,e)=>i+(t-i)*e,gn=(i,t,e)=>{let n=hn((e-i)/(t-i));return n*n*(3-2*n)},dn=(i,t=0)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},ru=i=>{let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Es=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return Pt(Pt(dn(e,n),dn(e+1,n),o),Pt(dn(e,n+1),dn(e+1,n+1),o),a)},oo=(i,t)=>Es(i,t)*.6+Es(i*2.3+7,t*2.3+3)*.28+Es(i*5.1,t*5.1+9)*.12,xr=i=>120*Math.sin(i/1150)+42*Math.sin(i/340+1),ma=i=>120/1150*Math.cos(i/1150)+42/340*Math.cos(i/340+1),yc=(i,t)=>{let e=r=>Math.hypot(1,ma(r)),n=e(i),s=i+t;for(let r=0;r<3;r++){let o=e(s);s+=(t-(s-i)/6*(n+4*e((i+s)/2)+o))/o}return s},_d=new Map,W=i=>{let t=_d.get(i);if(!t){let e=new Be(i);t=[e.r,e.g,e.b],_d.set(i,t)}return t},ie=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],si=(i,t,e)=>[Pt(i[0],t[0],e),Pt(i[1],t[1],e),Pt(i[2],t[2],e)],yn=(i,t,e,n)=>[i.x+i.rx*t-i.rz*n,i.y+e,i.z+i.rz*t+i.rx*n],$t={x:0,y:0,z:0,rx:1,rz:0},Ve=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=e[0]-t[0],a=e[1]-t[1],c=e[2]-t[2],l=n[0]-t[0],h=n[1]-t[1],f=n[2]-t[2],u=a*f-c*h,m=c*l-o*f,g=o*h-a*l,x=Math.hypot(u,m,g)||1;r=[u/x,m/x,g/x]}this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let o=0;o<3;o++)this.n.push(r[0],r[1],r[2]),this.c.push(s[0],s[1],s[2])}quad(t,e,n,s,r,o){this.tri(t,e,n,r,o),this.tri(t,n,s,r,o)}squad(t,e,n,s,r,o,a,c,l){let h=[t,e,n,t,n,s],f=[r,o,a,r,a,c];for(let u=0;u<6;u++)this.p.push(...h[u]),this.n.push(...f[u]),this.c.push(...l)}up(t,e,n,s,r){(e[2]-t[2])*(n[0]-t[0])-(e[0]-t[0])*(n[2]-t[2])<0?this.quad(s,n,e,t,r):this.quad(t,e,n,s,r)}box(t,e,n,s,r,o,a,c,l){let h=(T,b,L)=>yn(t,T,b,L),f=h(e,s,a),u=h(n,s,a),m=h(n,r,a),g=h(e,r,a),x=h(e,s,o),p=h(n,s,o),d=h(n,r,o),v=h(e,r,o);this.quad(f,u,m,g,c),this.quad(p,x,v,d,c),this.quad(u,p,d,m,c),this.quad(x,f,g,v,c),this.quad(g,m,d,v,l||c)}gable(t,e,n,s,r,o,a,c,l){let h=(v,T,b)=>yn(t,v,T,b),f=(e+n)/2,u=h(e,s,a),m=h(n,s,a),g=h(f,s+r,a),x=h(e,s,o),p=h(n,s,o),d=h(f,s+r,o);this.quad(m,p,d,g,c),this.quad(x,u,g,d,c),this.tri(u,m,g,l),this.tri(p,x,d,l)}geo(){let t=new Fn;return t.setAttribute("position",new ln(this.p,3)),t.setAttribute("normal",new ln(this.n,3)),t.setAttribute("color",new ln(this.c,3)),t}get empty(){return!this.p.length}},fs={city:{r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:["#7f8a64","#8a8871","#767f5e","#94907c"],lf:["#4f7d3a","#3f6d35","#5f8a44"],ex:[["temple",.12]]},plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:["#86a24c","#a7ad55","#6f9443","#c2b066","#7c9a48"],lf:["#4d8039","#3d6f33","#6a9447"],ex:[["cow",1.6],["temple",.12]]},deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:["#a39a5c","#b39c62","#8d9350","#a98a58","#94985a"],lf:["#5f8240","#73904a","#4f7338"],ex:[["turbine",.22],["rock",3],["cow",.6]]},hills:{r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:["#4f7d3c","#5d8a43","#467236","#6b8f4a","#58803f"],lf:["#2f6630","#3d7636","#4f8a3e","#2a5a2d"],ex:[["rock",4]]},coast:{r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:["#6f9a4a","#84a655","#5f8c42","#9aa862"],lf:["#3f7d3a","#569145","#357034"]},desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:["#d3b27a","#c9a66c","#dcbd88","#c59f65"],lf:["#8a8a48","#77803f"],ex:[["camel",1.2],["rock",1]]},south:{r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:["#6da045","#86b04e","#5d9040","#9bb45a","#6aa7a6"],lf:["#3f8038","#2f6e31","#579444"],ex:[["gopuram",.14],["cow",.8]]},east:{r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:["#4e7a38","#5a843f","#436d33","#658c46"],lf:["#2d6630","#387234","#4b8540","#25562a"]},kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:["#6e8e5a","#7fa05e","#5f8250","#9ab070","#6c8c50"],lf:["#2f5a3e","#3a6a44","#c8642e","#5e8a3e"],ex:[["rock",4]]},punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:["#e0c244","#e8cc4c","#7faf4a","#8fb855","#b8a060"],lf:["#4f7a3a","#5e8a3e","#6a9447"],ex:[["dome",.14],["cow",1.6,"#2c2b2e"]]},kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:["#4e9a4a","#5fae54","#3e8a44","#6bb05c"],lf:["#2f6e36","#3a7d3c","#5ea04a"],ex:[["church",.1],["temple",.08]]},cape:{r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:["#c9b48a","#b8a478","#a8966a","#9aa066"],lf:["#3f7a3a","#4f8a44"],ex:[["rock",7]]}},sx={rcity:"city",rplains:"plains",rdeccan:"deccan",rcoast:"coast",rghat:"hills",rdesert:"desert",rsouth:"south",rtemple:"deccan",rnarmada:"plains",rforest:"east"},rx=(i,t)=>({...fs[i],ex:[],...t}),Ln=(i,t,...e)=>{for(let n of e)fs[n]=rx(i,t)};Ln("city",{},"wcity","mumbai");Ln("coast",{hs:1.2},"ocean","subsea");fs.ocean.oc=1;Ln("kashmir",{pop:0,g:["#6e9a50","#7ea44e","#8eb45e","#6e9a48"],lf:["#2f5a3a","#3a6a3e","#4f8a3e"],ex:[["rock",3],["church",.06]]},"alpine");Ln("kashmir",{pine:.35,pop:.1,tr:40,hs:.4,g:["#6e7a62","#7e8a6a","#8e967a","#a49e88"],ex:[["rock",8]]},"mount","pass");Ln("kashmir",{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:["#b8a47a","#c2ae82","#a8986e","#b4a276"],ex:[["rock",8]]},"plateau","leh","lahaul","barren");Ln("desert",{r:14,l:14,far:30,g:["#f0f4f8","#e6eef6","#dce8f2","#eef4fa"],tr:0,hs:0,ex:[["rock",1.5,"#c9dbe8"]]},"polar");Ln("desert",{r:26,l:22,far:60,g:["#e2b474","#e8be80","#deb070","#d8a866"],tr:2,hs:0,ex:[["camel",1.4]]},"dunes");Ln("desert",{ex:[["camel",1.4]]},"jodhpur");Ln("desert",{palm:.8,tr:10,tw:1.5,g:["#e0c894","#e6d0a0","#dcc490","#d2b884"]},"gulf");Ln("desert",{mt:150,tc:1,tr:5,g:["#c88a5a","#d2966a","#dca676","#bc7e52"],ex:[["rock",5]]},"mesa");Ln("desert",{tr:12,g:["#c0663a","#c8703e","#d2804a","#a85834"],ex:[["rock",3]]},"outback");Ln("desert",{tr:14,g:["#c8b46a","#d2be72","#c4b066","#dcc880"],lf:["#7f8a42","#6f7f3a"]},"savanna");Ln("desert",{g:["#c8946a","#d2a070","#dcac7c","#bc8a5e"],tr:8},"kalahari");Ln("south",{palm:.85,fld:.9,g:["#8fb458","#a8c46a","#7ea04a","#c9b07a"]},"nile");Ln("south",{palm:.3,g:["#6da045","#7cc453","#6ab0b8","#8fd068"]},"paddy");Ln("plains",{palm:0,ex:[["church",.1],["cow",1.6]],g:["#8eb45e","#a8c46a","#d8cc68","#7ea44e"]},"euro");Ln("plains",{palm:0,tr:8,g:["#e2c860","#d8bc56","#8eb45e","#c8b05e"],ex:[["cow",1.6]]},"prairie");Ln("plains",{palm:0,tr:4,hs:.5,fld:0,g:["#9aa460","#a8b06a","#b8b878","#98a05e"],ex:[["cow",1]]},"steppe");Ln("coast",{palm:.15,g:["#a8a46a","#b8b47a","#c8bc86","#9a9a62"],lf:["#5f7a42","#4f6a3a"]},"med");Ln("east",{palm:.35,tr:200,g:["#2e6a36","#3e8a3e","#2e7a34","#4e9a44"]},"jungle");Ln("east",{pine:.85,palm:0,tr:170,g:["#4e6e50","#5e7e5a","#6e8a64","#4e6e4e"]},"taiga");for(let i in fs)for(let t of["oc","mt","tc","lag","pine","pop","wf"])fs[i][t]=fs[i][t]||0;var ao=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900],An=120,ei=8,Cs=23,Ti=3.5,ga=6.4,kn=null,lo=.7,Qh=1.6,Wn=.5,va=i=>i<.1?Pt(1.4,Qh,i/.1):i<.76?Qh:Qh*Math.pow(Math.max(0,1-Math.pow((i-.76)/.24,2.5)),1/2.1),vd=i=>{let t=i.length,e=[],n=[],s=[];for(let r=0;r<t-1;r++)e.push(i[r+1][0]-i[r][0]),n.push((i[r+1][1]-i[r][1])/e[r]);for(let r=0;r<t;r++)s.push(r===0?n[0]:r===t-1?n[t-2]:n[r-1]*n[r]<=0?0:2*n[r-1]*n[r]/(n[r-1]+n[r]));return r=>{let o=0;for(;o<t-2&&i[o+1][0]<r;)o++;let a=hn((r-i[o][0])/e[o]),c=a*a,l=c*a;return i[o][1]*(2*l-3*c+1)+e[o]*s[o]*(l-2*c+a)+i[o+1][1]*(3*c-2*l)+e[o]*s[o+1]*(l-c)}},hs=[[0,1],[.4,.985],[.7,.9],[.88,.74],[.97,.56],[1,.42]],Js=[[0,1],[.3,.985],[.55,.9],[.75,.76],[.9,.58],[.98,.43],[1,.36]],ox={duck:{L:8.5,top:[[0,1],[.25,.965],[.5,.83],[.7,.65],[.85,.5],[.95,.4],[1,.31]],wid:Js},arrow:{L:9.5,top:[[0,1],[.25,.95],[.5,.8],[.75,.58],[.93,.4],[1,.3]],wid:Js},bullet:{L:5,top:[[0,1],[.3,.975],[.6,.87],[.8,.72],[.93,.55],[1,.38]],wid:hs},swan:{L:10.2,top:[[0,1],[.18,.96],[.36,.8],[.52,.6],[.68,.46],[.85,.37],[.96,.31],[1,.28]],wid:Js},beak:{L:9,top:[[0,1],[.12,1.02],[.3,.97],[.48,.82],[.63,.63],[.8,.49],[.93,.4],[1,.3]],wid:Js},wedge:{L:6.5,top:[[0,1],[.3,.9],[.65,.69],[.85,.53],[.95,.43],[1,.32]],wid:hs},needle:{L:10.5,top:[[0,1],[.25,.95],[.5,.81],[.72,.63],[.9,.46],[1,.33]],wid:Js},shovel:{L:8,top:[[0,1],[.15,.98],[.32,.86],[.48,.66],[.62,.54],[.85,.44],[.96,.36],[1,.29]],wid:Js},orca:{L:7,top:[[0,1],[.25,1],[.55,.9],[.78,.7],[.92,.5],[1,.34]],wid:hs},blunt:{L:4.2,top:[[0,1],[.4,.98],[.7,.86],[.88,.7],[.97,.55],[1,.44]],wid:hs},slope:{L:5,top:[[0,1],[.3,.88],[.65,.68],[.9,.52],[1,.38]],wid:hs},dome:{L:5.4,top:[[0,1],[.35,.98],[.65,.84],[.85,.64],[.95,.5],[1,.38]],wid:hs},box:{L:2.6,top:[[0,1],[.5,.97],[.8,.86],[.94,.7],[1,.52]],wid:[[0,1],[.5,.985],[.8,.93],[.95,.8],[1,.62]]},chin:{L:4.4,top:[[0,1],[.25,.97],[.5,.8],[.72,.56],[.92,.44],[1,.34]],wid:hs},aero:{L:6.6,top:[[0,1],[.3,.97],[.6,.82],[.82,.62],[.95,.45],[1,.34]],wid:Js},prow:{L:5,top:[[0,1],[.3,.93],[.6,.74],[.85,.5],[1,.34]],wid:Js},visor:{L:3.4,top:[[0,1],[.45,.985],[.72,.88],[.9,.7],[.98,.54],[1,.44]],wid:hs},step:{L:5.8,top:[[0,1],[.15,.98],[.34,.82],[.5,.64],[.75,.55],[.92,.46],[1,.36]],wid:hs},arc:{L:6,top:[[0,1],[.35,.95],[.65,.77],[.88,.54],[1,.35]],wid:hs}};function ax(i,t,e){let n=ox[i];if(Cs=t?25:23,Ti=e?4.2:3.5,ga=n?n.L:6.4,kn=null,!n)return;let s=vd(n.top),r=vd(n.wid),o=a=>{for(let c=0;c<1;c+=.005)if(s(c)<a)return Math.asin(c)*2/Math.PI;return .8};kn={top:s,wid:r,ls:hn(ga/5.2,1,1.75),w:[Math.max(.1,o(.965)-.02),Math.min(.8,o(ga<4.5?.78:.7))]}}var ni=(i,t)=>{let e=i<=1?i:2-i,n=i<=1?1:-1,s=t*t,r=kn?Math.sin(t*Math.PI/2):0,o=Ti*(kn?kn.top(r):Math.pow(1-Math.pow(t*.93,2.35),.53)),a=.16*s*s;return[n*va(e)*(kn?kn.wid(r):Math.pow(1-Math.pow(t*.94,2.9),.42)),Wn+a+e*(o-a)]};function Ec(i){let t=i.g.map(([n,s])=>[n,W(s)]),e=(i.bands||[]).map(([n,s,r])=>[n,n+s,W(r)]);return n=>{for(let a of e)if(n>=a[0]&&n<a[1])return a[2];let s=0;for(;s<t.length-1&&t[s+1][0]<=n;)s++;let r=t[s],o=t[Math.min(s+1,t.length-1)];return si(r[1],o[1],o[0]>r[0]?hn((n-r[0])/(o[0]-r[0])):0)}}function Mc(i,t){let e=[0,.05,.1,ou,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(let[n]of i.g)e.push(1-n);for(let[n,s]of i.bands||[])e.push(1-n,1-n-s);if(t){e.push(.2,.5);for(let n=1;n<24;n++)e.push(n/24);for(let n=0;n<34;n++)e.push(.7+n*.0088)}return e.filter(n=>n>=0&&n<=1).sort((n,s)=>n-s).filter((n,s,r)=>!s||n-r[s-1]>.004)}function Gn(i,t,e,n,s,r,o,a,c=a){for(let l=0;l<o;l++){let h=l/o*6.2832,f=(l+1)/o*6.2832,u=Math.sin(h),m=Math.cos(h),g=Math.sin(f),x=Math.cos(f),p=n+u*r,d=s+m*r,v=n+g*r,T=s+x*r;i.squad([t,p,d],[e,p,d],[e,v,T],[t,v,T],[0,u,m],[0,u,m],[0,g,x],[0,g,x],a),c&&(i.tri([e,n,s],[e,v,T],[e,p,d],c),i.tri([t,n,s],[t,p,d],[t,v,T],c))}}function Jn(i,t,e,n,s,r,o,a,c=a){for(let l=0;l<o;l++){let h=l/o*6.2832,f=(l+1)/o*6.2832,u=Math.sin(h),m=Math.cos(h),g=Math.sin(f),x=Math.cos(f),p=t+m*r,d=e+u*r,v=t+x*r,T=e+g*r;i.squad([p,n,d],[p,s,d],[v,s,T],[v,n,T],[m,0,u],[m,0,u],[x,0,g],[x,0,g],a),i.tri([t,s,e],[v,s,T],[p,s,d],c)}}function xa(i,t,e,n,s){let r=(a,c)=>[a,c[1],c[0]],o=0;for(let a=0;a<4;a++){let c=n[a],l=n[(a+1)%4];o+=c[0]*l[1]-l[0]*c[1]}o>0&&(n=[...n].reverse()),i.quad(...n.map(a=>r(e,a)),s),i.quad(...[...n].reverse().map(a=>r(t,a)),s);for(let a=0;a<4;a++){let c=n[a],l=n[(a+1)%4];i.quad(r(t,c),r(t,l),r(e,l),r(e,c),s)}}var Qs=.46,Zi=1.3,ou=.16;function lx(i){let t=new Ve,e=W("#a9b1bb"),n=W("#5d6672"),s=W("#14181d"),r=W("#8b949f");if(Gn(t,-.8,.8,0,0,.085,8,n,null),i>20)for(let o of[-.42,.3])Gn(t,o,o+.12,0,0,.3,i,r,W("#777f8a"));for(let o of[1,-1]){let a=(c,l)=>o>0?[c,l]:[-l,-c];Gn(t,...a(.765,.8),0,0,Qs+.032,i,e),Gn(t,...a(.8,.93),0,0,Qs,i,e,e),Gn(t,...a(.93,.938),0,0,Qs*.83,i,n);for(let c=0;c<6;c++){let l=c/6*6.2832;Gn(t,...a(.938,.946),Math.sin(l)*.255,Math.cos(l)*.255,.062,i>20?8:5,s)}Gn(t,...a(.938,.975),0,0,.15,i>20?12:6,r)}return t}function cx(i){let t=new Ve,e=W("#4b5461"),n=W("#7a8491"),s=W("#1b2026"),r=W("#c9962e"),o=i?14:6;for(let a of[1,-1]){let c=(h,f)=>a>0?[h,f]:[-f,-h],l=(h,f,u,m)=>xa(t,...c(h,f),u,m);l(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],e);for(let h of[1,-1]){let f=u=>u.map(m=>[m[0]*h,m[1]]);l(1.04,1.17,f([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),e),l(1.04,1.17,f([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),e),l(1.06,1.15,f([[.5,.46],[.5,.56],[Zi,.53],[Zi,.4]]),n),Gn(t,...c(.99,1.17),Qs,h*Zi,.145,o,e,n),Gn(t,...c(1.17,1.2),Qs,h*Zi,.085,o,n,s);for(let u=0;u<(i?4:2);u++)Jn(t,a*1.1,h*Zi,.6+u*.05,.63+u*.05,.095,o,u%2?n:r);t.box($t,...c(.7,1),.86,.98,h*1.74-.05,h*1.74+.05,e),i&&t.box($t,...c(.8,.9),.08,.5,h*1.86-.025,h*1.86+.025,s)}for(let h=0;h<4;h++)Jn(t,a*1.02,0,.64+h*.09,.715+h*.09,h%2?.24:.27,o,s);Gn(t,...c(1.17,1.2),.54,-.42,.05,8,n),t.box($t,...c(1.18,1.25),.6,.66,-.95,.25,r),t.box($t,...c(1.17,1.23),.58,.68,.25,.75,n)}t.box($t,-1.04,1.04,.46,.7,-.28,.28,e);for(let a of[1,-1])t.box($t,-.62,.28,.28,.66,a*.72-.24,a*.72+.24,s),t.box($t,.3,.66,.4,.66,a*.86-.12,a*.86+.12,n);return t}function yd(i,t,e){let n=new Ve,s=new Ve,r=new Ve,o=new Ve,a=new Ve,c=new Ve,l=new Ve,h=new Ve,f=[],u=[],m=Ec(i),g=-Cs/2,x=Cs/2,p=t?g+ga:g,d=Mc(i,!1),v=.2,T=W("#b9bfc8"),b=W("#12181f"),L=W("#0b1016"),E=W("#59616b"),_=I=>I>.93&&!i.rf?si(m(1-I),T,.55):m(1-I),w=d.reduce((I,k)=>Math.abs(k-ou)<Math.abs(I-ou)?k:I,9),Q=Wn+w*Ti,O=[t?p+2.45:g+4,x-4],V=O.map(I=>[I-2.02,I+2.02]),tt=I=>p-ga*Math.sin(I*Math.PI/2),Y=I=>[...I,...I.slice(0,-1).reverse().map(k=>2-k)],A=(I,k)=>{let Z=ni(hn(I-.004,0,2),k),vt=ni(hn(I+.004,0,2),k),ot=vt[1]-Z[1],nt=Z[0]-vt[0],dt=0,$=Math.hypot(ot,nt)||1;if(ot/=$,nt/=$,k>0){let Et=Math.min(1,k+.02),it=Math.max(0,k-.02),ht=ni(I,Et),C=ni(I,it),Yt=tt(Et)-tt(it)||-.01;dt=-(ot*(ht[0]-C[0])+nt*(ht[1]-C[1]))/Yt}let ct=Math.hypot(ot,nt,dt)||1;return[ot/ct,nt/ct,dt/ct]};{let I=Y(d),k=t?p:g+v,Z=x-v;for(let nt=0;nt<I.length-1;nt++){let dt=ni(I[nt],0),$=ni(I[nt+1],0),ct=(I[nt]+I[nt+1])/2,Et=ct<=1?ct:2-ct,it=A(I[nt],0),ht=A(I[nt+1],0);for(let[C,Yt]of Et<w?[[k,V[0][0]],[V[0][1],V[1][0]],[V[1][1],Z]]:[[k,Z]])Yt>C&&n.squad([dt[0],dt[1],C],[$[0],$[1],C],[$[0],$[1],Yt],[dt[0],dt[1],Yt],it,ht,ht,it,_(Et))}let vt=(nt,dt,$,ct,Et)=>{let it=e?5:3,ht=Gt=>{let X=Gt/it*Math.PI/2,Qt=1-Math.cos(X),yt=Math.sin(X);return C.map(Ae=>{let R=ni(Ae,$),M=A(Ae,$),et=Math.hypot(M[0],M[1])||1,wt=M[0]/et,At=M[1]/et;return{p:[R[0]-wt*ct*Qt,Math.max(Wn,R[1]-At*ct*Qt),nt+dt*ct*yt],n:[wt*Math.cos(X),At*Math.cos(X),dt*yt]}})},C=$?Y(Mc(i,!0)):I,Yt=ht(0);for(let Gt=1;Gt<=it;Gt++){let X=ht(Gt);for(let Qt=0;Qt<C.length-1;Qt++){let yt=(C[Qt]+C[Qt+1])/2,Ae=Et(yt<=1?yt:2-yt),R=Yt[Qt],M=Yt[Qt+1],et=X[Qt+1],wt=X[Qt];dt>0?n.squad(R.p,M.p,et.p,wt.p,R.n,M.n,et.n,wt.n,Ae):n.squad(wt.p,et.p,M.p,R.p,wt.n,et.n,M.n,R.n,Ae)}Yt=X}let Jt=C.length-1;for(let Gt=0;Gt<Jt/2;Gt++){let X=Yt[Gt].p,Qt=Yt[Gt+1].p,yt=Yt[Jt-Gt-1].p,Ae=Yt[Jt-Gt].p,R=(C[Gt]+C[Gt+1])/2,M=Et(R);dt>0?n.quad(Ae,X,Qt,yt,M,[0,0,1]):n.quad(X,Ae,yt,Qt,M,[0,0,-1])}},ot=nt=>ie(_(nt),.8);if(vt(x-v,1,0,v,ot),!t)vt(g+v,-1,0,v,ot);else{let nt=Y(Mc(i,e)),dt=nt.length-1,$=nt.map(ct=>{let Et=ni(ct,1);return{p:[Et[0],Et[1],tt(1)],n:A(ct,1)}});for(let ct=0;ct<dt/2;ct++){let Et=$[ct],it=$[ct+1],ht=$[dt-ct-1],C=$[dt-ct];n.squad(Et.p,C.p,ht.p,it.p,Et.n,C.n,ht.n,it.n,m(1-(nt[ct]+nt[ct+1])/2))}}}let B=(I,k,Z,vt,ot)=>n.quad([-I,k,Z],[I,k,Z],[I,k,vt],[-I,k,vt],ot,[0,-1,0]);for(let[I,k]of V)B(1.58,Q,I,k,b),n.quad([-1.56,Wn,I],[1.56,Wn,I],[1.56,Q,I],[-1.56,Q,I],b,[0,0,1]),n.quad([1.56,Wn,k],[-1.56,Wn,k],[-1.56,Q,k],[1.56,Q,k],b,[0,0,-1]);B(1.4,Wn,V[0][1],V[1][0],b);let j=(I,k)=>va(hn((I-Wn)/Ti,0,1))+k,G=(I,k,Z,vt,ot)=>{let nt=0,dt=0;for(let $ of Z)nt+=$[0]/Z.length,dt+=$[1]/Z.length;for(let $=0;$<Z.length;$++){let ct=Z[$],Et=Z[($+1)%Z.length],it=ht=>[k*j(ht[1],vt),ht[1],ht[0]];k>0?I.tri(it([nt,dt]),it(Et),it(ct),ot,[1,0,0]):I.tri(it([nt,dt]),it(ct),it(Et),ot,[-1,0,0])}},xt=(I,k,Z,vt,ot,nt=e?4:2)=>{let dt=[];for(let[$,ct,Et]of[[k-ot,vt-ot,0],[I+ot,vt-ot,1],[I+ot,Z+ot,2],[k-ot,Z+ot,3]])for(let it=0;it<=nt;it++){let ht=(Et+it/nt)*Math.PI/2;dt.push([$+Math.cos(ht)*ot,ct+Math.sin(ht)*ot])}return dt},H=(I,k,Z,vt,ot,nt,dt,$)=>{let ct=[ot,...d.filter(Et=>Et>ot+.002&&Et<nt-.002),nt];for(let Et=0;Et<ct.length-1;Et++){let it=ni(ct[Et],0),ht=ni(ct[Et+1],0),C=k*(it[0]+dt),Yt=k*(ht[0]+dt);k>0?I.quad([C,it[1],vt],[C,it[1],Z],[Yt,ht[1],Z],[Yt,ht[1],vt],$):I.quad([C,it[1],Z],[C,it[1],vt],[Yt,ht[1],vt],[Yt,ht[1],Z],$)}},rt=I=>Wn+I*Ti;if(t){let I=Mc(i,e),k=Y(I),Z=[];{let dt=e?44:20;for(let $=0;$<=dt;$++)Z.push(1-Math.pow(1-$/dt,1.25))}for(let dt=0;dt<Z.length-1;dt++){let $=Z[dt],ct=Z[dt+1],Et=($+ct)/2;for(let it=0;it<k.length-1;it++){let ht=ni(k[it],$),C=ni(k[it+1],$),Yt=ni(k[it+1],ct),Jt=ni(k[it],ct),Gt=(k[it]+k[it+1])/2,X=Gt<=1?Gt:2-Gt;n.squad([Jt[0],Jt[1],tt(ct)],[Yt[0],Yt[1],tt(ct)],[C[0],C[1],tt($)],[ht[0],ht[1],tt($)],A(k[it],ct),A(k[it+1],ct),A(k[it+1],$),A(k[it],$),si(_(X),m(1-X),gn(.02,.2,$)))}}let vt=(dt,$,ct,Et,it,ht)=>ot(dt,(C,Yt)=>[Pt(Pt($[0][0],$[1][0],C),Pt($[3][0],$[2][0],C),Yt),Pt(Pt($[0][1],$[1][1],C),Pt($[3][1],$[2][1],C),Yt)],ct,Et,it,ht),ot=(dt,$,ct,Et,it=6,ht=3)=>{let C=(Yt,Jt)=>{let[Gt,X]=$(Yt,Jt),Qt=ni(Gt,X),yt=A(Gt,X);return[[Qt[0]+yt[0]*ct,Qt[1]+yt[1]*ct,tt(X)+yt[2]*ct],yt]};for(let Yt=0;Yt<it;Yt++)for(let Jt=0;Jt<ht;Jt++){let Gt=C(Yt/it,Jt/ht),X=C((Yt+1)/it,Jt/ht),Qt=C((Yt+1)/it,(Jt+1)/ht),yt=C(Yt/it,(Jt+1)/ht),Ae=[0,1,2].map(et=>X[0][et]-Gt[0][et]),R=[0,1,2].map(et=>Qt[0][et]-Gt[0][et]);(Ae[1]*R[2]-Ae[2]*R[1])*Gt[1][0]+(Ae[2]*R[0]-Ae[0]*R[2])*Gt[1][1]+(Ae[0]*R[1]-Ae[1]*R[0])*Gt[1][2]>0?dt.squad(Gt[0],X[0],Qt[0],yt[0],Gt[1],X[1],Qt[1],yt[1],Et):dt.squad(yt[0],Qt[0],X[0],Gt[0],yt[1],Qt[1],X[1],Gt[1],Et)}},nt=dt=>($,ct)=>{let Et=(ct-.5)*2,it=Pt(kn?kn.w[0]:.27,kn?kn.w[1]:.78,ct)+Et*dt*.5,ht=Math.pow(Math.max(0,1-Math.pow(Math.abs(Et),3.2)),.5)*(.245-.07*Math.abs(Et))+dt;return[1+($*2-1)*ht,it]};ot(s,nt(.012),.012,E,e?28:12,e?48:20),ot(r,nt(0),.022,L,e?28:12,e?48:20);for(let dt of[0,1]){let $=ht=>dt?2-ht:ht,ct=ht=>ht.map(C=>[$(C[0]),C[1]]),Et=ht=>ct(kn?ht.map(C=>[C[0],1-(1-C[1])*kn.ls]):ht),it=ht=>kn?Pt(kn.w[0],kn.w[1],(ht-.27)/.51):ht;vt(r,Et([[.5,.8],[.46,.985],[.6,.985],[.66,.8]]),.012,L,8,3),vt(l,Et([[.535,.865],[.505,.97],[.57,.97],[.6,.865]]),.03,[1,1,1],5,2),vt(l,Et([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1),vt(h,Et([[.515,.815],[.49,.965],[.5,.965],[.528,.815]]),.03,[1,1,1],6,1),vt(r,ct([[.5,.07],[.5,.2],[.7,.17],[.7,.07]]),.012,L,4,3),vt(s,ct([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,E,14,1),vt(s,ct([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,E,1,8);for(let[ht,C]of[[[.955,.735],[.86,.56]]])vt(s,ct([[ht[0],it(ht[1])],[C[0],it(C[1])],[C[0]+.012,it(C[1])+.008],[ht[0]+.012,it(ht[1])+.008]]),.035,W("#2b3138"),6,1)}kn||vt(s,[[.9,.8],[1.1,.8],[1.1,.806],[.9,.806]],.008,E,6,1);{let dt=tt(1)-.005,$=.78,ct=1.18;for(let[Et,it,ht,C]of[[-.36,.36,$,$+.02],[-.36,.36,ct,ct+.02],[-.38,-.36,$,ct+.02],[.36,.38,$,ct+.02]])s.box($t,Et,it,ht,C,dt-.02,dt+.1,E)}{let dt=[];for(let Et=0;Et<=10;Et++){let it=.42+Et*.058,ht=ni(0,it);dt.push([ht[0]*.97,tt(it)])}let $=[...dt,...dt.map(Et=>[-Et[0],Et[1]]).reverse()],ct=W("#2a3038");$.splice(11,0,[.4,tt(1)-.17],[-.4,tt(1)-.17]);for(let Et=0;Et<$.length-1;Et++){let it=$[Et],ht=$[Et+1];s.quad([ht[0],.14,ht[1]+.12],[it[0],.14,it[1]+.12],[it[0],.6,it[1]],[ht[0],.6,ht[1]],ct),s.quad([ht[0],.2,ht[1]+.09],[it[0],.2,it[1]+.09],[it[0],.25,it[1]+.06],[ht[0],.25,ht[1]+.06],W("#c9962e"))}}u.push([p+4.75,p+10.4])}let st=i.win!=="box",St=1-i.wy,Bt=1-i.wy-i.wh,lt=[t?p+1.5:g+1.8,x-1.8],Ot=lt[0]+1.1,ae=lt[1]-1.1,Zt=[1,.83,.55],qt=[.98,.9,.72];for(let I of[1,-1]){let k=I>0?a:c;(i.wy2!=null?[[Bt,St],[1-i.wy2-i.wh,1-i.wy2]]:[[Bt,St]]).forEach(([$,ct],Et)=>{let it=rt($),ht=rt(ct);st&&(G(s,I,xt(Ot-.2,ae+.2,it-.1,ht+.1,.16),.008,E),G(r,I,xt(Ot-.17,ae+.17,it-.07,ht+.07,.14),.014,L));let C=Math.max(4,Math.round((ae-Ot)/1.75)),Yt=(ae-Ot)/C;for(let Jt=0;Jt<C;Jt++){let Gt=Ot+Jt*Yt+.09,X=Ot+(Jt+1)*Yt-.09;if(st?Jt&&H(s,I,Gt-.12,Gt-.06,$-.01,ct+.01,.02,W("#262d35")):(G(s,I,xt(Gt-.07,X+.07,it-.07,ht+.07,.14),.01,E),G(r,I,xt(Gt,X,it,ht,.1),.016,L)),!Et&&Jt===(I>0?0:C-1)&&st){f.push([I,Gt+.04,X-.04,it+.3*(ht-it),it+.78*(ht-it)]);continue}let Qt=Jt%5===3?qt:Zt,yt=Pt(it,ht,.4),Ae=.022;if(G(o,I,xt(Gt+.05,X-.05,yt,ht-.05,.07,2),Ae,Qt),e&&!Et)for(let M of[1,3]){let et=dn(Jt*7+M,I*3+(t?9:2));if(et>.68)continue;let wt=Pt(Gt+.05,X-.05,(M+.5)/5),At=yt+.02,Kt=W(di[(et*97|0)%di.length]);G(s,I,xt(wt-.15,wt+.15,At-.05,At+.13,.05,2),.026,ie(Kt,.5)),G(s,I,xt(wt-.085,wt+.085,At+.12,At+.32,.08,3),.026,ie(W(Ei[(et*61|0)%Ei.length]),.6))}let R=e?5:1;for(let M=0;M<R;M++){let et=Pt(Gt+.05,X-.05,M/R),wt=Pt(Gt+.05,X-.05,(M+1)/R);G(o,I,[[et,it+.05],[et,yt+.07*(M%2?1:0)],[wt,yt+.07*(M%2?1:0)],[wt,it+.05]].reverse(),Ae,ie(Qt,M%2?.26:.9))}}});let Z=w+.012,vt=Ti>4?.62:.74;for(let $ of lt){H(s,I,$-.72,$+.72,Z-.012,vt+.018,.006,E),H(s,I,$-.64,$+.64,Z,vt,.012,b),H(o,I,$-.6,$+.6,Z,vt,.016,[.9,.74,.5]);for(let ht of[-.36,.36])H(s,I,$+ht-.02,$+ht+.02,Z,vt,.02,W("#e0b13a"));let ct=[Z,...d.filter(ht=>ht>Z+.003&&ht<vt-.003),vt];for(let ht=0;ht<ct.length-1;ht++)H(k,I,$-.62,$+.62,ct[ht],ct[ht+1],.034,ie(m(1-(ct[ht]+ct[ht+1])/2),.95));let Et=vt-.29,it=vt-.05;G(k,I,xt($-.31,$+.31,rt(Et),rt(it),.13),.04,b),G(k,I,xt($-.27,$+.27,rt(Et+.01),rt(it-.01),.1),.046,W("#1d2a38")),G(k,I,xt($+.4,$+.47,rt(.36),rt(.5),.03,1),.05,W("#aeb6bf")),G(s,I,xt($-.12,$+.12,rt(vt+.025),rt(vt+.042),.02,1),.03,W("#d98a2b")),H(s,I,$-.6,$+.6,Z-.03,Z-.012,.07,W("#c7ccd2"))}H(s,I,t?p:g+v,x-v,.806,.811,.008,E);let ot=V[0][1]+.35,nt=V[1][0]-.35,dt=5;for(let $=0;$<=dt;$++){let ct=Pt(ot,nt,$/dt);H(s,I,ct-.012,ct+.012,.02,w+.03,.006,E)}if(H(s,I,ot,nt,w+.028,w+.033,.006,E),e)for(let $ of[0,2,3]){let ct=Pt(ot,nt,$/dt)+.3,Et=Pt(ot,nt,($+1)/dt)-.3;H(s,I,ct,Et,.045,w-.012,.008,W("#2a3139"));for(let it=0;it<5;it++)H(s,I,ct+.06,Et-.06,.052+it*.018,.058+it*.018,.016,W("#79828d"))}for(let[$,ct]of V)for(let[Et,it]of[[$,1],[ct,-1]]){let ht=ie(_(w-.02),.97),C=.2,Yt=Q;G(n,I,it>0?[[Et,Yt],[Et,Yt-C],[Et+C*.3,Yt-C*.3],[Et+C,Yt]]:[[Et,Yt],[Et-C,Yt],[Et-C*.3,Yt-C*.3],[Et,Yt-C]],0,ht)}}let pt=W("#a7aeb8"),Nt=Wn+Ti,F=W("#2c333c");for(let I of t?[1,7.5]:[-7.5,0,7.5]){let k=I-1.6,Z=I+1.6,vt=Nt-.3,ot=Nt+.14,nt=(it,ht,C)=>[it,ht,C],dt=1.12,$=.94,ct=.18,Et=ie(pt,1.1);if(n.quad(nt(-$,ot,Z-ct),nt($,ot,Z-ct),nt($,ot,k+ct),nt(-$,ot,k+ct),Et),n.quad(nt(dt,vt,Z),nt(dt,vt,k),nt($,ot,k+ct),nt($,ot,Z-ct),pt),n.quad(nt(-dt,vt,k),nt(-dt,vt,Z),nt(-$,ot,Z-ct),nt(-$,ot,k+ct),pt),n.quad(nt(-dt,vt,Z),nt(dt,vt,Z),nt($,ot,Z-ct),nt(-$,ot,Z-ct),pt),n.quad(nt(dt,vt,k),nt(-dt,vt,k),nt(-$,ot,k+ct),nt($,ot,k+ct),pt),e)for(let it of[-.72,.72]){Jn(s,0,I+it,ot-.02,ot+.035,.5,18,ie(pt,.8),ie(pt,.8)),Jn(s,0,I+it,ot,ot+.04,.43,18,F);for(let ht=0;ht<3;ht++){let C=ht*1.047,Yt=Math.sin(C)*.43,Jt=Math.cos(C)*.43,Gt=.022;s.up([-Jt-Yt*Gt,ot+.05,I+it-Yt+Jt*Gt],[-Jt+Yt*Gt,ot+.05,I+it-Yt-Jt*Gt],[Jt+Yt*Gt,ot+.05,I+it+Yt-Jt*Gt],[Jt-Yt*Gt,ot+.05,I+it+Yt+Jt*Gt],W("#8d96a1"))}Jn(s,0,I+it,ot,ot+.06,.1,10,pt)}}for(let I of[-1.22,1.22])s.box($t,I-.05,I+.05,rt(va(.94)>1.2?.955:.93)-.02,rt(.965),t?p+.6:g+.6,x-.6,ie(pt,.82));if(t){s.box($t,-.05,.05,Nt-.05,Nt+.3,p+.5,p+.75,F);for(let I of[-.16,.16])Gn(s,I-.05,I+.05,Nt+.03,p-.1,.06,8,W("#c7ccd2"))}{let I=V[0][1]+.4,k=V[1][0]-.4,Z=(I+k)/2;for(let[vt,ot,nt,dt]of[[I,Z-1.4,1.22,.2],[Z-1.1,Z+.9,1.1,.28],[Z+1.2,k,1.22,.18]])s.box($t,-nt,nt,dt,Wn+.04,vt,ot,F);if(e)for(let vt of[1,-1])Gn(s,vt>0?.5:-1.16,vt>0?1.16:-.5,.3,Z+1.05,.12,10,W("#6c7682"))}for(let I of t?[x-1.1]:[g+1.1,x-1.1])s.box($t,-.35,.35,.62,.95,I-.6,I+.6,F);return{body:n,det:s,gls:r,glow:o,doorR:a,doorL:c,lamp:l,tail:h,led:f,name:u,bg:O,dz:lt}}function hx(i){let t=new Ve,e=W("#2b3138"),n=W("#454e59"),s=i?8:4,r=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],o=-lo/2-.04,a=lo/2+.04,c=(h,f)=>[va(h)*f,1+(h*Ti+Wn-1)*f],l=h=>{let f=r.map(u=>c(u,h));return[...f,...f.slice(0,-1).reverse().map(u=>[-u[0],u[1]])]};for(let h=0;h<s;h++){let f=Pt(o,a,h/s),u=Pt(o,a,(h+1)/s),m=l(h%2?.93:.87),g=l(h%2?.87:.93);for(let x=0;x<m.length-1;x++)t.quad([m[x][0],m[x][1],f],[m[x+1][0],m[x+1][1],f],[g[x+1][0],g[x+1][1],u],[g[x][0],g[x][1],u],h%2?e:n)}t.box($t,-.2,.2,.62,.86,o-.5,a+.5,e),t.box($t,-.3,.3,.56,.92,-.1,.1,W("#6c7682"));for(let h of[-.85,-.6,.6,.85])for(let f=0;f<4;f++){let u=d=>.95-.28*Math.sin(d*Math.PI),m=f/4,g=(f+1)/4,x=Pt(o,a,m),p=Pt(o,a,g);xa(t,h-.03,h+.03,[[x,u(m)],[p,u(g)],[p,u(g)-.06],[x,u(m)-.06]],W("#1b2026"))}return t}function tu(i,t,e){let n=[],s=[],r=[];for(let[a,c,l,h,f]of i){let u=p=>a*(e||va((p-Wn)/Ti)+t),[m,g]=a>0?[l,c]:[c,l],x=[[u(h),h,m,0,0],[u(h),h,g,1,0],[u(f),f,g,1,1],[u(f),f,m,0,1]];for(let p of[0,1,2,0,2,3])n.push(x[p][0],x[p][1],x[p][2]),s.push(x[p][3],x[p][4]),r.push(a,0,0)}let o=new Fn;return o.setAttribute("position",new ln(n,3)),o.setAttribute("normal",new ln(r,3)),o.setAttribute("uv",new ln(s,2)),o}function eu(i="#39424e"){let t=new Ve,e=W(i),n=Wn+Ti,s=(r,o,a,c,l,h)=>{let f=[r-h,o,a],u=[r+h,o,a],m=[r+h,c,l],g=[r-h,c,l];t.quad(f,u,m,g,e,[0,1,0]),t.quad(u,f,g,m,e,[0,1,0])};t.box($t,-.75,.75,n-.05,n+.2,-.9,.9,e);for(let r of[-.45,.45])s(r,n+.2,.7,n+.85,-.8,.05),s(r*.8,n+.85,-.8,5.5,.15,.035);return t.box($t,-.9,.9,5.46,5.53,.02,.12,e),t.box($t,-.9,.9,5.46,5.53,.3,.4,e),t}var Zn=23,ii=.64,nu=.45,us=20.6,wc=1.62,_i=1.05,Ks=2.95,Oi=Zn/5.4,$s=.52*Oi,Ts=.46,js=1.25;function Ke(i,t,e,n,s){let[r,o,a]=t,c=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],l=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],h=(c[1]*l[2]-c[2]*l[1])*e[0]+(c[2]*l[0]-c[0]*l[2])*e[1]+(c[0]*l[1]-c[1]*l[0])*e[2],f=s||[e,e,e,e];h>=0?i.squad(...t,...f,n):i.squad(t[3],t[2],t[1],t[0],f[3],f[2],f[1],f[0],n)}var Pn=(i,t,e,n,s)=>{let r=o=>[t*e,o[1],o[0]];for(let o=1;o<n.length-1;o++){let a=n[0],c=n[o],l=n[o+1];((c[1]-a[1])*(l[0]-a[0])-(c[0]-a[0])*(l[1]-a[1]))*t>0?i.tri(r(a),r(c),r(l),s,[t,0,0]):i.tri(r(a),r(l),r(c),s,[t,0,0])}},We=(i,t,e,n,s,r,o,a)=>Pn(i,t,e,[[n,r],[s,r],[s,o],[n,o]],a),vi=(i,t,e,n,s,r=2)=>{let o=[];for(let[a,c,l]of[[t-s,n-s,0],[i+s,n-s,1],[i+s,e+s,2],[t-s,e+s,3]])for(let h=0;h<=r;h++){let f=(l+h/r)*Math.PI/2;o.push([a+Math.cos(f)*s,c+Math.sin(f)*s])}return o},Ad=(i,t,e,n)=>{let s=(t-i-e*n)/(e+1);return Array.from({length:e},(r,o)=>i+s+o*(n+s))};function iu(i){let t=i.p.length;for(let e=0;e<t;e+=3)i.p.push(-i.p[e],i.p[e+1],-i.p[e+2]),i.n.push(-i.n[e],i.n[e+1],-i.n[e+2]),i.c.push(i.c[e],i.c[e+1],i.c[e+2]);return i}function Ac(i,t,e,n,s=1){let r=W("#6A6561"),o=W("#1C1D21"),a=n?12:7,c=(h,f)=>e>0?[t+h*s,t+f*s]:[t-f*s,t-h*s],l=(h,f,u,m,g,x)=>{let[p,d]=c(u,m);for(let v=0;v<a;v++){let T=v/a*6.2832,b=(v+1)/a*6.2832,L=[Math.cos(T),Math.sin(T)],E=[Math.cos(b),Math.sin(b)];Ke(i,[[h+L[0]*g,f+L[1]*g,p],[h+L[0]*g,f+L[1]*g,d],[h+E[0]*g,f+E[1]*g,d],[h+E[0]*g,f+E[1]*g,p]],[L[0],L[1],0],x);let _=e>0?d:p;i.tri(...e>0?[[h,f,_],[h+L[0]*g,f+L[1]*g,_],[h+E[0]*g,f+E[1]*g,_]]:[[h,f,_],[h+E[0]*g,f+E[1]*g,_],[h+L[0]*g,f+L[1]*g,_]],x)}};for(let h of[-.87,.87])l(h,1.08,0,.36,.12,r),l(h,1.08,.36,.5,.085,W("#A8ACB2")),l(h,1.08,.49,.55,.23,o);i.box($t,-.16,.16,.94,1.16,...c(0,.42),o),i.box($t,-.06,.06,.72,1,...c(.3,.5),r);for(let h of[-.5,.5])i.box($t,h-.035,h+.035,.55,1,...c(.08,.16),o)}function ux(i,t,e,n){let s=new Ve,r=new Ve,o=new Ve,a=new Ve,c=new Ve,l=new Ve,h=[],f=i.k==="dd",u=i.k||"g",m=f?.95:_i,g=f?3.35:Ks,x=F=>m+(1-F)*g,p=-Zn/2,d=Zn/2,v=wc,T=(F,I=0)=>dn(F*7+n*31,I+3),b=F=>W(F),L=b("#B9BCC1"),E=b("#15181d"),_=b("#2c3037"),w=b("#6a7078"),Q=b("#0d131a"),O=b("#aab1b9"),V=b(i.rail||"#D8DCE2"),tt=i.g?Ec(i):null,Y=b(i.door||i.g[Math.min(1,i.g.length-1)][1]),A=F=>F<.15?tt?si(tt(.02),L,.7):L:tt?tt(F):b(u==="icf"?F<.33?i.body:F<.64?i.band:i.body2:u==="lhb"?F<.71?i.body:i.low:u==="vis"&&F>.78&&F<.85?i.teal:i.body),B=i.four?[$s,$s+(Zn-2*$s)/3,Zn-$s-(Zn-2*$s)/3,Zn-$s].map(F=>p+F):[p+$s,d-$s],j=js-.06,G=x(f?.24:.2);{let F=new Set([.15,1,(m+g-j)/g,(m+g-G)/g]);if(i.g){for(let[ot]of i.g)F.add(ot);for(let[ot,nt]of i.bands||[])F.add(ot),F.add(ot+nt)}else for(let ot of u==="icf"?[.33,.64]:u==="lhb"?[.71]:u==="vis"?[.78,.85]:[])F.add(ot);let I=[...F].filter(ot=>ot>=.15&&ot<=1).sort((ot,nt)=>ot-nt),k=[p,...B.flatMap(ot=>[ot-Ts,ot+Ts]),d];for(let ot of[1,-1])for(let nt=0;nt<I.length-1;nt++){let dt=x(I[nt+1]),$=x(I[nt]),ct=(I[nt]+I[nt+1])/2,Et=A(ct);if(!(I[nt+1]-I[nt]<.001))for(let it=0;it<k.length-1;it++)it%2&&(dt+$)/2>j&&(dt+$)/2<G||We(s,ot,v,k[it],k[it+1],dt,$,Et)}let Z=t?9:5,vt=[];for(let ot=0;ot<=Z*2;ot++){let nt=ot/(Z*2)*Math.PI,dt=Math.sin(nt),$=Math.cos(nt);vt.push([[Math.sign($)*Math.pow(Math.abs($),.72)*v,x(.15)+Math.pow(dt,.86)*g*.15],[$*.9,dt+.12]])}for(let ot=0;ot<vt.length-1;ot++){let[nt,dt]=vt[ot],[$,ct]=vt[ot+1],Et=A(.15-Math.sin((ot+.5)/(Z*2)*Math.PI)*.15);Ke(s,[[nt[0],nt[1],p],[nt[0],nt[1],d],[$[0],$[1],d],[$[0],$[1],p]],[(dt[0]+ct[0])/2,(dt[1]+ct[1])/2,0],Et,[[...dt,0],[...dt,0],[...ct,0],[...ct,0]]);for(let[it,ht]of[[p,-1],[d,1]])Ke(s,[[nt[0],nt[1],it],[$[0],$[1],it],[$[0],m,it],[nt[0],m,it]],[0,0,ht],ie(A(.9),.85))}for(let ot of[p+.02,d-.02])for(let nt of[-v,v])r.box($t,nt-.03,nt+.03,m,x(.15),ot-.05,ot+.05,ie(A(.3),.8));for(let ot of[1,-1])r.box($t,...ot>0?[v-.02,v+.035]:[-v-.035,-v+.02],x(.15)-.03,x(.15)+.02,p,d,ie(L,.75)),We(r,ot,v+.006,p,d,m,m+.05,_);Ke(s,[[-v,m,p],[v,m,p],[v,m,d],[-v,m,d]],[0,-1,0],E)}let xt=(F,I,k=.004)=>{for(let Z of[1,-1])for(let vt of[1,-1])Pn(r,Z,v+k,F.map(([ot,nt])=>[vt*(Zn/2-ot*Oi),x(nt)]),b(I))};if(u==="lhb"&&(xt([[0,.15],[.37,.71],[.37,1],[0,1]],i.low),i.flash))for(let F of[0,.1])for(let I of[1,-1])Pn(r,I,v+.005,[[.82+F,.88],[.87+F,.88],[1.02+F,.7],[.97+F,.7]].map(([k,Z])=>[d-k*Oi,x(Z)]),b(i.body));if(u==="vis"&&(xt([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],i.teal),xt([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],i.teal),xt([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],i.body,.006)),f)for(let F of[1,-1])Pn(r,F,v+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([I,k])=>[d-I*Oi,x(k)]),b(i.mid));if(f){let F=1.66*Oi;r.box($t,-v,v,.42,m,p+F,d-F,b(i.mid))}let H=0,rt=[.98,.92,.76],st=[1,.82,.52],St=(F,I,k,Z,vt)=>{let ot=H++,nt=x(Z),dt=x(k),$=F+I;for(let ct of[1,-1]){let Et=ot*2+(ct>0?1:0);if(Pn(r,ct,v+.008,vi(F-.06,$+.06,nt-.06,dt+.06,vt?.03:.12),vt?O:w),vt&&T(Et,9)<.1){for(let ht=0;ht<6;ht++)We(r,ct,v+.014,F,$,Pt(nt,dt,ht/6)+.012,Pt(nt,dt,(ht+1)/6),b(ht%2?"#86a9b5":"#A4CFDD"));continue}Pn(o,ct,v+.014,vi(F,$,nt,dt,vt?.02:.09),Q);let it=vt?st:rt;if(T(Et,5)<.9&&Pn(a,ct,v+.018,vi(F+.03,$-.03,nt+.03,dt-.03,.04),ie(it,.8)),t){let ht=I>1.2?2:1;for(let C=0;C<ht;C++)if(T(Et,C)<.72){let Yt=Pt(F,$,(C+.5)/ht)+(T(Et,C+20)-.5)*.2,Jt=nt+.02,Gt=ie(W(di[T(Et,C+40)*di.length|0]),.55);Pn(r,ct,v+.021,vi(Yt-.19,Yt+.19,Jt,Jt+.24,.07),Gt),Pn(r,ct,v+.021,vi(Yt-.095,Yt+.095,Jt+.23,Jt+.45,.09,3),ie(W(Ei[T(Et,C+60)*Ei.length|0]),.65))}}if(vt)for(let ht=1;ht<(t?6:3);ht++){let C=Pt(nt,dt,ht/(t?6:3));We(r,ct,v+.028,F,$,C-.011,C+.011,b("#c3cad1"))}else We(o,ct,v+.02,F+.05,F+.05,nt,dt,Q)}},Bt=(F,I,k,Z,vt,ot,nt)=>Ad(F,I,k,Z).forEach(dt=>St(dt,Z,vt,ot,nt)),lt=Ts+.28,Ot=B[0]+lt,ae=B[B.length-1]-lt,Zt=F=>d-F*Oi,qt=F=>{for(let k of[1,-1]){let Z=x(.95),vt=x(.2);We(r,k,v+.006,F-1.12-.08,F+1.12+.08,Z-.04,vt+.08,ie(Y,.5)),We(r,k,v+.012,F-1.12,F+1.12,Z,vt,si(Y,[1,1,1],.12));for(let ot=1;ot<(t?11:5);ot++){let nt=Pt(Z,vt,ot/(t?11:5));We(r,k,v+.018,F-1.12,F+1.12,nt-.014,nt+.014,ie(Y,.6))}We(r,k,v+.02,F-.02,F+.02,Z,vt,E);for(let ot of[-.2,.2])r.box($t,...k>0?[v+.01,v+.06]:[-v-.06,-v-.01],1.95,2.3,F+ot-.025,F+ot+.025,b("#E4E6EA"));r.box($t,...k>0?[v,v+.05]:[-v-.05,-v],vt+.07,vt+.12,F-1.12-1,F+1.12+1,w)}};if(i.van){let F=u==="icf"||u==="g",I=F?1:1.45;i.van===1?(qt(Zt(1.95)),Bt(Ot,Zt(2.42),F?6:4,I,.34,.6,F&&u==="icf"),St(Zt(1.42),.8,.34,.6,0)):(qt(Zt(1.5)),qt(Zt(3.9)),Bt(Zt(3.35),Zt(2.05),2,I,.34,.6,F))}else if(u==="icf")i.tin?Bt(Ot,ae,9,1.28,.36,.61,0):B.slice(1).forEach((F,I)=>Bt(B[I]+lt,F-lt,i.four?3:11,i.four?1.15:1.02,.36,.61,1));else if(u==="lhb")Bt(Ot,ae,i.n,i.w*Oi,.31,.59,0);else if(u==="vis"){Bt(Ot+.6,ae-.6,6,2.25,.2,.68,0);let F=Ot+.6,I=ae-.6,k=6;for(let Z=0;Z<k;Z++){let vt=Pt(F,I,Z/k)+.12,ot=Pt(F,I,(Z+1)/k)-.12;for(let nt of[1,-1]){let dt=(ct,Et,it)=>[nt*ct,Et,it],$=x(0);Ke(o,[dt(1.42,$-.16,vt),dt(1.42,$-.16,ot),dt(.18,$+.035,ot),dt(.18,$+.035,vt)],[nt*.3,1,0],b("#2a5a68")),Ke(a,[dt(1.4,$-.13,vt+.05),dt(1.4,$-.13,ot-.05),dt(.2,$+.055,ot-.05),dt(.2,$+.055,vt+.05)],[nt*.3,1,0],[.6,.5,.34])}}}else f?(Bt(Ot+.4,ae-.4,7,1.35,.2,.42,0),Bt(p+1.75*Oi,d-1.75*Oi,6,1.3,.7,.93,0)):Bt(Ot,ae,9,1.3,i.wy||.28,(i.wy||.28)+(i.wh||.26),0);let pt=b("#b9b3a4"),Nt=(F,I,k,Z,vt)=>{let ot=W(di[T(Z,71)*di.length|0]),nt=W(Ei[T(Z,72)*Ei.length|0]),dt=js;F.box($t,I-.11,I+.11,dt,dt+.8,k-.15,k+.15,b("#2b3240")),F.box($t,I-.13,I+.13,dt+.78,dt+1.38,k-.2,k+.2,ot),F.box($t,I-.1,I+.1,dt+1.42,dt+1.66,k-.095,k+.095,nt),F.box($t,I-.11,I+.11,dt+1.6,dt+1.72,k-.105,k+.105,E),F.box($t,...vt>0?[I,I+.42]:[I-.42,I],dt+1.1,dt+1.2,k+.17,k+.26,nt)};if(B.forEach((F,I)=>{for(let k of[1,-1]){let Z=F-Ts,vt=F+Ts,ot=k*.55,nt=k*v,dt=[k,0,0];Ke(r,[[ot,j,Z],[ot,j,vt],[ot,G,vt],[ot,G,Z]],dt,pt),Ke(a,[[ot+k*.02,j,Z],[ot+k*.02,j,vt],[ot+k*.02,G,vt],[ot+k*.02,G,Z]],dt,[.62,.5,.32]),Ke(r,[[ot,j,Z],[nt,j,Z],[nt,G,Z],[ot,G,Z]],[0,0,1],ie(pt,.8)),Ke(r,[[ot,j,vt],[nt,j,vt],[nt,G,vt],[ot,G,vt]],[0,0,-1],ie(pt,.8)),Ke(r,[[ot,j,Z],[nt,j,Z],[nt,j,vt],[ot,j,vt]],[0,1,0],b("#6b655b")),Ke(r,[[ot,G,Z],[nt,G,Z],[nt,G,vt],[ot,G,vt]],[0,-1,0],ie(pt,.6));for(let $ of[-1,1])Jn(r,k*(v+.055),F+$*(Ts+.09),1.35,2.75,.02,t?6:4,V);for(let[$,ct]of[[.98,0],[.68,-.06]])r.box($t,...k>0?[v-.28+ct,v+.02+ct]:[-v-.02-ct,-v+.28-ct],$-.03,$,F-.42,F+.42,b("#9aa0a8"));for(let $ of[-.42,.42])r.box($t,...k>0?[v-.1,v-.06]:[-v+.06,-v+.1],.66,m,F+$-.02,F+$+.02,_);i.four&&T(I*3+(k>0?1:0),77)<.5&&Nt(r,k*(v-.32),F+.2,I*3+(k>0?1:0),k)}}),!i.four){let F=(I,k,Z,vt)=>{I.box({x:k,y:0,z:Z,rx:1,rz:0},-.025,.025,j,G,0,Ts*2,Y);for(let ot of[1,-1])We(I,ot,vt*0+ot*k+.03,Z+.22,Z+.7,2.3,2.95,w),We(I,ot,ot*k+.034,Z+.26,Z+.66,2.34,2.91,Q),We(I,ot,ot*k+.034,Z+.78,Z+.85,1.95,2.2,b("#d8dce2"))};F(c,0,0,1);for(let I of B)F(r,v-.06,I-Ts,1)}{let F=x(0);if(i.ac||u==="lhb"||u==="g")for(let I of[-Zn*.3,Zn*.3]){let k=I<0?1:-1;if(r.box($t,-1,1,F-.1,F+.2,I-1.7,I+1.7,b("#a5aab1")),r.box($t,-.8,.8,F+.2,F+.25,I-1.5,I+1.5,b("#8b9098")),t)for(let Z of[-.8,.8])Jn(r,0,I+Z,F+.25,F+.28,.48,14,_)}else if(u==="icf")for(let I=0;I<6;I++)for(let k of[-.62,.62]){let Z=Pt(p+2.4,d-2.4,I/5);r.box($t,k-.16,k+.16,F-.14,F+.06,Z-.22,Z+.22,b("#8f949b"))}if(t&&u!=="vis")for(let I=1;I<9;I++){let k=Pt(p,d,I/9);r.box($t,-.9,.9,F-.06,F+.012,k-.02,k+.02,ie(L,.8))}}if(!f){let F=b("#4b4f57");if(r.box($t,-1.2,1.2,.46,m,-4.2,-2.5,b("#5A5E66")),r.box($t,-1.25,1.25,.38,m,-1.9,.5,F),t)for(let I=0;I<5;I++)for(let k of[1,-1])We(r,k,1.255,-1.75+I*.46,-1.45+I*.46,.46,.95,b("#343840"));r.box($t,-1.2,1.2,.5,m,1.3,2.7,b("#61656D")),Gn(r,-1.1,1.1,.72,3.7,.26,10,b("#6B7078"))}for(let F of[-.95,.95])r.box($t,F-.06,F+.06,.9,m,p+.1,d-.1,_);Ac(r,p,-1,t,.58),Ac(r,d,1,t,.58);for(let[F,I]of[[p,-1],[d,1]]){let k=I>0?[F,F+.06]:[F-.06,F];r.box($t,-.62,.62,js-.1,3.3,...k,E)}if(e){r.box($t,-.45,.45,js,3.2,d+.05,d+.1,ie(A(.9),.8));for(let F of[-1.2,1.2])r.box($t,F-.14,F+.14,1.6,1.92,d,d+.09,E),l.box($t,F-.09,F+.09,1.67,1.85,d+.09,d+.11,[1,1,1]);r.box($t,-1.42,-.82,2.35,2.85,d+.01,d+.05,b("#F2C230"));for(let[F,I,k,Z]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])r.box($t,F,I,k,Z,d+.05,d+.06,E);{let F=(I,k)=>[I,k,d+.06];Ke(r,[F(-1.1,2.78),F(-1.04,2.78),F(-.96,2.42),F(-1,2.42)],[0,0,1],E),Ke(r,[F(-.92,2.78),F(-.86,2.78),F(-.96,2.42),F(-1,2.42)],[0,0,1],E)}}return!i.van&&!f&&u!=="vis"&&h.push([-1.7,1.7]),{body:s,det:r,gls:o,glow:a,name:h,leaf:c.empty?null:c,tail:l,DD:B,bg:[p+1.12*Oi,d-1.12*Oi],ny:[x(.268),x(.172)],dcol:Y}}function fx(i){let t=i.kind==="metro",e=i.S||{},n=i.c||[],s=i.s||"band",[r,o]=n,a=(m,g,x)=>[m,g,m,g,x],c=t?{band:[a(.66,.77,r),a(.79,.825,o)],twin:[a(.62,.68,r),a(.71,.77,o)],skirt:[a(.7,.93,r),a(.64,.675,o)],roof:[a(.15,.17,r),a(.74,.79,o),a(.81,.84,r)],split:[a(.6,.65,o)],wave:[[.56,.66,.76,.86,r],[.68,.715,.88,.915,o]]}[s]:e.ac?[a(.605,.68,e.line),a(.82,.85,e.line)]:[a(.65,.672,e.line)];if(i.kind==="mu"){let m=Ec(e),g=W("#aeb4bb");return{me:!1,L:20.8,n:i.n,d:[.27,.73],DH:.92,st:e.bands.map(([x,p,d])=>a(x,x+p,d)),base:x=>x<.15?si(g,m(0),x<.1?0:.35):m(x),rows:e.g.map(x=>x[0]).filter(x=>x>.2&&x<1),see:!0,ac:!1,door:e.g[e.g.length-1][1],face:e.cab,cf:W(e.cab),dz:i.diesel,NZ:.75,lean:.32,tp:.1}}let l=(i.b||["#F6F8FA","#DDE2E8","#B9C0C9"]).map(W),h=t?null:[e.top,e.top2,e.low,e.low2].map(W),f=t?W(r):null,u=t?m=>m<.15?s==="roof"||s==="split"?f:si(l[0],W("#c3c9d1"),.5):s==="split"&&m<.6?f:m<.6?si(l[0],l[1],m/.6):si(l[1],l[2],(m-.6)/.4):m=>m<.15?si(W(e.roof),h[0],m<.1?0:.35):m<.62?si(h[0],h[1],m/.62):si(h[2],h[3],(m-.62)/.38);return{me:t,L:t?21.6:20.8,n:i.n,d:t?[.2,.5,.8]:[.27,.73],DH:t?.78:.92,st:c,base:u,see:!!e.see,ac:t||!!e.ac,door:t?"#D3D9E0":e.door,face:t?i.f||"#1C2633":e.low,NZ:t?1.75:.75,lean:t?1:.32,tp:t?.2:.1}}function dx(i,t,e,n,s){let r=new Ve,o=new Ve,a=new Ve,c=new Ve,l=new Ve,h=new Ve,f=new Ve,u=new Ve,m=i.L,g=wc,x=Ks,p=_i,d=pt=>p+(1-pt)*x,v=-m/2,T=m/2,b=t<0?v+i.NZ:v,L=t>0?T-i.NZ:T,E=i.d.map(pt=>v+m*pt),_=i.DH,w=(pt,Nt=0)=>dn(pt*7+s*31,Nt+3),Q=W("#15181d"),O=W("#2c3037"),V=W("#5d646e"),tt=W("#0d131a"),Y=js-.06,A=d(i.me?.13:.19),B=pt=>1-(pt-p)/x,j=(pt,Nt)=>Pt(pt[0],pt[2],(Nt-v)/m),G=(pt,Nt)=>Pt(pt[1],pt[3],(Nt-v)/m),xt=(pt,Nt,F,I,k)=>{for(let Z of i.st)Pn(pt,Nt,F,[[I,d(G(Z,I))],[k,d(G(Z,k))],[k,d(j(Z,k))],[I,d(j(Z,I))]],W(Z[4]))},H=[.15,.3,.45,.6,.62,.8,1,...i.rows||[]].sort((pt,Nt)=>pt-Nt);{let pt=[...H,B(Y),B(A)].filter(F=>F>=.15).sort((F,I)=>F-I),Nt=[b,...E.flatMap(F=>[F-_,F+_]),L];for(let F of[1,-1]){for(let I=0;I<pt.length-1;I++){let k=d(pt[I+1]),Z=d(pt[I]);if(!(Z-k<.004))for(let vt=0;vt<Nt.length-1;vt++)vt%2&&(k+Z)/2>Y&&(k+Z)/2<A||We(r,F,g,Nt[vt],Nt[vt+1],k,Z,i.base((pt[I]+pt[I+1])/2))}for(let I=0;I<Nt.length-1;I+=2)xt(o,F,g+.004,Nt[I],Nt[I+1]);We(o,F,g+.006,b,L,p,p+.07,O),o.box($t,...F>0?[g-.02,g+.035]:[-g-.035,-g+.02],d(.15)-.025,d(.15)+.02,b,L,ie(i.base(.1),.75))}Ke(r,[[-g,p,v],[g,p,v],[g,p,T],[-g,p,T]],[0,-1,0],Q)}let rt=e?9:5,st=[],St=t>0?T:v,Bt=[...new Set([...i.rows||[],1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...i.st.flatMap(pt=>[j(pt,St),G(pt,St)])])].filter(pt=>pt>=.15).sort((pt,Nt)=>Nt-pt);for(let pt of Bt)st.push([g,d(pt),1,0,pt]);for(let pt=1;pt<rt*2;pt++){let Nt=pt/(rt*2)*Math.PI,F=Math.sin(Nt),I=Math.cos(Nt);st.push([Math.sign(I)*Math.pow(Math.abs(I),.72)*g,d(.15)+Math.pow(F,.86)*x*.15,I*.9,F+.12,.15-F*.15])}for(let pt of[...Bt].reverse())st.push([-g,d(pt),-1,0,pt]);for(let pt=0;pt<st.length-1;pt++){let Nt=st[pt],F=st[pt+1],I=(Nt[4]+F[4])/2;I<.15&&Ke(r,[[Nt[0],Nt[1],b],[Nt[0],Nt[1],L],[F[0],F[1],L],[F[0],F[1],b]],[Nt[2]+F[2],Nt[3]+F[3],0],i.base(I),[[Nt[2],Nt[3],0],[Nt[2],Nt[3],0],[F[2],F[3],0],[F[2],F[3],0]]);for(let[k,Z]of[[v,-1],[T,1]])Z!==t&&Ke(r,[[Nt[0],Nt[1],k],[F[0],F[1],k],[F[0],p,k],[Nt[0],p,k]],[0,0,Z],ie(i.base(.9),.8))}if(t){let pt=t<0?b:L,Nt=t<0?v:T,F=it=>(it-p)/x,I=it=>{for(let ht of i.st)if(it>=j(ht,Nt)&&it<G(ht,Nt))return W(ht[4]);return i.base(it)},k=e?8:4,Z=(it,ht)=>{let C=1-Math.cos(ht*Math.PI/2),Yt=Math.sin(ht*Math.PI/2);return[it[0]*(1-i.tp*C),p+(it[1]-p)*(1-.035*C*F(it[1])),pt+t*(i.NZ*Yt-i.lean*F(it[1])*Yt*Yt)]},vt=(it,ht)=>{let C=Math.sin(ht*Math.PI/2);return[it[2]*(1-C*.8),it[3]*(1-C*.8)+C*.15,t*C]},ot=W(i.face);for(let it=0;it<k;it++)for(let ht=0;ht<st.length-1;ht++){let C=st[ht],Yt=st[ht+1],Jt=it/k,Gt=(it+1)/k,X=(C[4]+Yt[4])/2,Qt=i.me&&X>.06&&X<.56&&Jt>=.24||i.cf&&X>.13&&Jt>=.24?ot:I(X);Ke(r,[Z(C,Jt),Z(C,Gt),Z(Yt,Gt),Z(Yt,Jt)],[C[2]+Yt[2],C[3]+Yt[3],t*(Jt+Gt)*.6],Qt,[vt(C,Jt),vt(C,Gt),vt(Yt,Gt),vt(Yt,Jt)])}let nt=st.length-1,dt=[0,.12,t];for(let it=0;it<nt/2-.5;it++){let ht=st[it],C=st[it+1],Yt=st[nt-it-1],Jt=st[nt-it],Gt=(ht[4]+C[4])/2;Ke(r,[Z(ht,1),Z(C,1),Z(Yt,1),Z(Jt,1)],dt,i.me?Gt<.56?ot:I(Gt):i.cf&&Gt>.13?ot:I(Gt))}let $=(it,ht,C=.012)=>{let Yt=Z([it/(1-i.tp),d(ht)],1);return[Yt[0],Yt[1],Yt[2]+t*C]},ct=(it,ht,C,Yt,Jt,Gt,X)=>{for(let Qt of ht<0&&C>0?[0]:[1,-1]){let yt=Qt||1;Ke(it,[$(yt*ht,Jt,Gt),$(yt*C,Jt,Gt),$(yt*C,Yt,Gt),$(yt*ht,Yt,Gt)],dt,X)}},Et=(it,ht,C,Yt,Jt,Gt)=>{for(let X of[1,-1]){let Qt=[],yt=e?14:8;for(let R=0;R<yt;R++){let M=R/yt*6.2832;Qt.push($(X*ht+Math.cos(M)*Yt,C+Math.sin(M)*Yt/x,Jt))}let Ae=$(X*ht,C,Jt);for(let R=0;R<yt;R++){let M=Qt[R],et=Qt[(R+1)%yt];Ke(it,[Ae,M,et,et],dt,Gt)}}};if(i.me)ct(a,-1.16,1.16,.2,.53,.014,tt),ct(o,-.012,.012,.2,.53,.02,V),ct(o,-1.1,1.1,.905,.915,.012,V),ct(a,.62,1.2,.6,.68,.014,tt),ct(f,.7,1.12,.615,.64,.03,[1,1,1]),ct(u,.7,1.12,.652,.668,.03,[1,1,1]),o.box($t,-.28,.28,.62,.98,...t<0?[v-.28,v+.4]:[T-.4,T+.28],O),ct(o,.2,.215,.3,.52,.03,O);else{ct(o,.04,1.34,.225,.545,.01,V),ct(a,.08,1.3,.24,.53,.018,tt),ct(o,.5,.52,.36,.53,.03,O),ct(o,-.02,.02,.2,.93,.014,ie(i.base(.8),.6)),Et(o,1.02,.735,.2,.014,O),Et(f,1.02,.735,.15,.03,[1,1,1]),Et(u,1.02,.86,.085,.03,[1,1,1]),Et(o,.55,.8,.1,.02,W("#2a2d34")),ct(o,.25,.42,.78,.83,.016,Q);let it=t<0?v:T;Ac(o,it,t,e,.7);for(let ht of[1,-1])o.box($t,ht*1.1-.5,ht*1.1+.5,.35,.95,...t<0?[it-.02,it+.1]:[it-.1,it+.02],O);for(let ht of[1,-1]){let C=t<0?b+.12:L-1.3,Yt=C+1.18;We(o,ht,g+.006,C-.05,Yt+.05,d(.55),d(.215),V),We(a,ht,g+.012,C,Yt,d(.535),d(.23),tt),We(o,ht,g+.02,C+.57,C+.62,d(.535),d(.23),V)}}i.led={e:t,P:[$(-t*.74,.205,.03),$(t*.74,.205,.03),$(t*.74,.145,.03),$(-t*.74,.145,.03)]},i.me&&(i.led.P=[$(-t*.7,.185,.03),$(t*.7,.185,.03),$(t*.7,.12,.03),$(-t*.7,.12,.03)]),ct(o,-.8,.8,i.me?.112:.137,i.me?.192:.213,.016,Q)}let lt=t?i.led.P:null,Ot=0,ae=(pt,Nt,F,I,k)=>{let Z=Ot++,vt=d(I),ot=d(F);for(let nt of[1,-1]){let dt=Z*2+(nt>0?1:0);if(Pn(o,nt,g+.008,vi(pt-.06,Nt+.06,vt-.06,ot+.06,k===2?.03:.13),V),Pn(a,nt,g+.014,vi(pt,Nt,vt,ot,k===2?.02:.1),tt),w(dt,5)<.94&&Pn(c,nt,g+.018,vi(pt+.03,Nt-.03,vt+.03,ot-.03,.05),ie(i.ac?[.95,.95,.86]:[1,.86,.58],.8)),e){let ct=Math.max(1,Math.round((Nt-pt)/.62));for(let Et=0;Et<ct;Et++)if(w(dt,Et)<.8){let it=Pt(pt,Nt,(Et+.5)/ct)+(w(dt,Et+20)-.5)*.16,ht=w(dt,Et+30)<(i.me?.55:.35)?.2:0,C=vt+.02;Pn(o,nt,g+.021,vi(it-.17,it+.17,C,C+.24+ht,.07),ie(W(di[w(dt,Et+40)*di.length|0]),.55)),Pn(o,nt,g+.021,vi(it-.09,it+.09,C+.23+ht,C+.44+ht,.085,3),ie(W(Ei[w(dt,Et+60)*Ei.length|0]),.65))}}let $=W("#cfd5db");if(k===2)for(let ct of[.34,.67])We(o,nt,g+.028,pt,Nt,Pt(vt,ot,ct)-.018,Pt(vt,ot,ct)+.018,$);if(k){let ct=(pt+Nt)/2;We(o,nt,g+.028,ct-.02,ct+.02,vt,ot,$)}}};{let pt=[v+(t<0?i.me?3:99:.12),...E.flatMap(Nt=>[Nt-_-.12,Nt+_+.12]),T-(t>0?i.me?3:99:.12)];for(let Nt=0;Nt<pt.length;Nt+=2){let F=pt[Nt],I=pt[Nt+1];if(i.me)I-F>.9&&ae(F+.2,I-.2,.18,.56,0);else if(I>F){let k=Nt===0||Nt===pt.length-2?2:3,Z=1.6;for(let vt of Ad(F,I,k,Z))ae(vt,vt+Z,.245,.525,i.ac?1:2)}}}let Zt=W(i.me?"#d8dbde":"#c9c4b4"),qt=(pt,Nt,F,I)=>{let k=js;o.box($t,pt-.11,pt+.11,k,k+.8,Nt-.15,Nt+.15,W("#2b3240")),o.box($t,pt-.13,pt+.13,k+.78,k+1.38,Nt-.2,Nt+.2,W(di[w(F,71)*di.length|0])),o.box($t,pt-.1,pt+.1,k+1.42,k+1.66,Nt-.095,Nt+.095,W(Ei[w(F,72)*Ei.length|0])),o.box($t,pt-.11,pt+.11,k+1.6,k+1.72,Nt-.105,Nt+.105,Q)};if(E.forEach((pt,Nt)=>{for(let F of[1,-1]){let I=pt-_,k=pt+_,Z=F*.5,vt=F*g,ot=[F,0,0];if(Ke(o,[[Z,Y,I],[Z,Y,k],[Z,A,k],[Z,A,I]],ot,Zt),Ke(c,[[Z+F*.02,Y,I],[Z+F*.02,Y,k],[Z+F*.02,A,k],[Z+F*.02,A,I]],ot,i.ac?[.72,.7,.62]:[.62,.52,.34]),Ke(o,[[Z,Y,I],[vt,Y,I],[vt,A,I],[Z,A,I]],[0,0,1],ie(Zt,.8)),Ke(o,[[Z,Y,k],[vt,Y,k],[vt,A,k],[Z,A,k]],[0,0,-1],ie(Zt,.8)),Ke(o,[[Z,Y,I],[vt,Y,I],[vt,Y,k],[Z,Y,k]],[0,1,0],W("#6b655b")),Ke(o,[[Z,A,I],[vt,A,I],[vt,A,k],[Z,A,k]],[0,-1,0],ie(Zt,.6)),Jn(o,F*1.05,pt,js,A,.022,5,W("#e3b93a")),i.ac)for(let nt of[-1,1]){let dt=F>0?o:nt<0?l:h,$=Math.min(pt,pt+nt*_),ct=Math.max(pt,pt+nt*_),Et=g+.03;if(i.me)for(let it=0;it<H.length-1;it++){let ht=Math.max(d(H[it+1]),Y-.03),C=Math.min(d(H[it]),A+.03);C>ht&&We(dt,F,Et,$,ct,ht,C,i.base((H[it]+H[it+1])/2))}else We(dt,F,Et,$,ct,Y-.03,A+.03,W(i.door));i.me&&We(dt,F,Et,$,ct,A-.05,A+.03,i.base(.2)),xt(dt,F,Et+.004,$,ct),We(dt,F,Et+.008,nt<0?ct-.025:$,nt<0?ct:$+.025,Y,A,Q);for(let it of[$,ct])We(dt,F,Et+.006,it-.012,it+.012,Y-.03,A+.03,V);Pn(dt,F,Et+.008,vi($+.13,ct-.13,d(.55),d(.2),.1),V),Pn(dt,F,Et+.012,vi($+.17,ct-.17,d(.54),d(.212),.08),tt)}else{for(let nt of[I,k])We(o,F,g+.01,nt-.07,nt+.07,Y-.05,A+.07,W(i.door));We(o,F,g+.01,I,k,A,A+.07,W(i.door)),We(o,F,g+.012,I,k,Y-.06,Y,W("#aeb4bb"));for(let[nt,dt]of[[-.5,.8],[.5,.8],[0,.45]])w(Nt*9+nt*4,F+5)<dt&&qt(F*(g-.3+(nt?0:-.4)),pt+nt,Nt*9+nt*4+F,F)}}}),i.ac)for(let pt of E)for(let Nt of[1,-1])o.box($t,...Nt>0?[g,g+.06]:[-g-.06,-g],A+.04,A+.1,pt-_*2,pt+_*2,V);{let pt=d(0),Nt=W("#a5aab1");if(i.ac){for(let I of[-m*.28,m*.28])if(o.box($t,-1,1,pt-.12,pt+.2,I-1.6,I+1.6,Nt),o.box($t,-.8,.8,pt+.2,pt+.25,I-1.4,I+1.4,W("#8b9098")),e)for(let k of[-.75,.75])Jn(o,0,I+k,pt+.25,pt+.28,.46,14,O)}else for(let I=0;I<7;I++)if(!(n&&Math.abs(I-3)<2))for(let k of[-.6,.6])o.box($t,k-.16,k+.16,pt-.14,pt+.07,Pt(v+2.2,T-2.2,I/6)-.2,Pt(v+2.2,T-2.2,I/6)+.2,Nt);for(let I of[-1.05,1.05])o.box($t,I-.04,I+.04,pt-.17,pt-.05,b+.4,L-.4,ie(Nt,.8));if(i.dz&&t){o.box($t,-.7,.7,pt-.1,pt+.22,-1.6,1.6,W("#5b6068"));for(let I of[-.8,.8])Jn(o,0,I,pt+.2,pt+.42,.2,e?12:7,W("#3a3d43"),Q)}let F=i.me?[v+3.9,T-3.9]:[v+3.3,T-3.3];for(let[I,k,Z,vt,ot]of[[F[0]+2.3,-2.3,1.2,.42,"#4B5058"],[-1.9,1.1,1.25,.36,"#646A73"],[1.5,F[1]-2.3,1.2,.45,"#4B5058"]])if(o.box($t,-Z,Z,vt,p,I,k,W(ot)),e)for(let nt of[1,-1])for(let dt=I+.25;dt<k-.4;dt+=.5)We(o,nt,Z+.005,dt,dt+.3,vt+.12,.94,ie(W(ot),.72));for(let I of[-.95,.95])o.box($t,I-.06,I+.06,.9,p,b+.1,L-.1,O);for(let I of[-1,1])I!==t&&o.box($t,-.2,.2,.6,.92,...I<0?[v-.34,v+.6]:[T-.6,T+.34],O);return{body:r,det:o,gls:a,glow:c,lA:l,lB:h,lamp:f,tail:u,bg:F,DC:E,ledP:lt}}}function Md(i){let t=new Ve,e=W("#2B2D33"),n=W("#43464e"),s=i?8:4;for(let r=0;r<s;r++){let o=Pt(-ii/2,ii/2,r/s),a=Pt(-ii/2,ii/2,(r+1)/s),c=r%2?1.46:1.37;t.box($t,-c,c,r%2?1.32:1.38,r%2?3.74:3.66,o,a,r%2?e:n)}return t}function bd(i,t,e,n,s,r){let o=l=>t*(l<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-l)/.1,2))):1),a=(l,h)=>[l*o(h),e(h),-(i-n(h)-s*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(l),r)),1/r)))],c=(l,h)=>{let f=a(hn(l-.01,-1,1),h),u=a(hn(l+.01,-1,1),h),m=a(l,Math.max(0,h-.01)),g=a(l,Math.min(1,h+.01)),x=[u[0]-f[0],u[1]-f[1],u[2]-f[2]],p=[m[0]-g[0],m[1]-g[1],m[2]-g[2]],d=[x[1]*p[2]-x[2]*p[1],x[2]*p[0]-x[0]*p[2],x[0]*p[1]-x[1]*p[0]],v=Math.hypot(...d)||1;return d=d.map(T=>T/v),d[2]>0?d.map(T=>-T):d};return{at:a,N:c,wf:o,shell(l,h,f,u,m){let g=[];for(let x=0;x<=f;x++)g.push(Math.sin((x/f-.5)*Math.PI));for(let x=0;x<h.length-1;x++){let p=h[x],d=h[x+1],v=u((p+d)/2);for(let T=0;T<f;T++)Ke(l,[a(g[T],p),a(g[T+1],p),a(g[T+1],d),a(g[T],d)],[0,.05,-1],v,[c(g[T],p),c(g[T+1],p),c(g[T+1],d),c(g[T],d)]);for(let T of[1,-1]){let b=a(T,p),L=a(T,d),E=p<.1?.6:0;Ke(l,[b,L,[L[0],L[1],m],[b[0],b[1],m]],[T,E,0],v)}}for(let x=0;x<f;x++){let p=a(g[x],0),d=a(g[x+1],0);l.up(p,d,[d[0],d[1],m],[p[0],p[1],m],u(0))}},sheet(l,h,f,u,m=5,g=3){let x=(p,d)=>{let v=Pt(Pt(h[0][0],h[1][0],p),Pt(h[3][0],h[2][0],p),d),T=Pt(Pt(h[0][1],h[1][1],p),Pt(h[3][1],h[2][1],p),d),b=a(v,T),L=c(v,T);return[[b[0]+L[0]*f,b[1]+L[1]*f,b[2]+L[2]*f],L]};for(let p=0;p<m;p++)for(let d=0;d<g;d++){let v=x(p/m,d/g),T=x((p+1)/m,d/g),b=x((p+1)/m,(d+1)/g),L=x(p/m,(d+1)/g);Ke(l,[v[0],T[0],b[0],L[0]],v[1],u,[v[1],T[1],b[1],L[1]])}}}}var Sd=i=>t=>{for(let e=0;e<i.length-1;e++)if(t<=i[e+1][0])return Pt(i[e][1],i[e+1][1],hn((t-i[e][0])/(i[e+1][0]-i[e][0])));return i[i.length-1][1]};function px(i,t){let e=new Ve,n=new Ve,s=new Ve,r=new Ve,o=new Ve,a=new Ve,c=new Ve,l=us/2-.55,h=1.55,f=w=>_i+(1-w)*Ks,u=w=>W(w),m=u("#15181d"),g=u("#33353b"),x=u("#0d141c"),p=u(i.rail),d=u("#50565f"),v=u("#9aa0a8"),T=i.k==="hood",b=i.k==="dual",L=[1,1,1],E=(w,Q=-1)=>{let O=-l,V=u("#2b2e34");for(let[tt,Y]of[[-1.4,0],[0,1.4]]){let A=tt<0?[tt,Y]:[tt,Y];Ke(w,[[A[0],.95,O+(tt<0?.1:-.12)],[A[1],.95,O+(tt<0?-.12:.1)],[A[1],.28,O+(tt<0?-.3:.02)],[A[0],.28,O+(tt<0?.02:-.3)]],[0,0,-1],V);for(let B=0;B<4;B++){let j=(B+.5)/4,G=Pt(A[0],A[1],j),xt=O+(tt<0?Pt(.08,-.16,j):Pt(-.16,.08,j))-.06;w.box($t,G-.05,G+.05,.34,.9,xt-.03,xt,p)}}w.box($t,-1.45,1.45,.94,1.06,O-.02,O+.4,g),Ac(w,O,-1,t)},_=(w,Q,O,V,tt,Y,A,B,j)=>{let G=f(A),xt=f(Y);We(w,Q,O+.004,V-.05,tt+.05,G-.05,xt+.05,ie(d,.8)),We(w,Q,O+.009,V,tt,G,xt,j?u("#33363B"):m);for(let H=0;H<B;H++)if(j){let rt=Pt(V,tt,(H+.5)/B),st=(tt-V)/B*.28;We(w,Q,O+.02,rt-st,rt+st,G,xt,u("#85888C"))}else{let rt=Pt(G,xt,(H+.5)/B),st=(xt-G)/B*.28;We(w,Q,O+.02,V,tt,rt-st,rt+st,u("#6d7279"))}};if(!T&&!b){let w=i.k==="aero",Q=w?A=>1.77*Math.pow(hn((.7-A)/.7),1.9):Sd([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),O=bd(l,h,f,Q,w?1.15:.42,w?2.5:4.5),V=i.lou,tt=A=>A<.035?u("#A9ADB3"):u(V?A<.6?i.body:A<.69?i.s1:A<.74?i.body:i.low:A<.58?i.body:A<.66?i.s1:A<.72?i.s2:i.low),Y=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];O.shell(e,Y,t?22:12,tt,0);for(let A of[1,-1]){let B=(j,G)=>[A*j,G];O.sheet(n,[B(.05,.1),B(w?.74:.86,.1),B(w?.8:.9,.41),B(.05,.41)],.012,m),O.sheet(s,[B(.075,.12),B(w?.71:.83,.12),B(w?.77:.87,.39),B(.075,.39)],.022,x),O.sheet(n,[B(.3,.4),B(.33,.4),B(.5,.17),B(.48,.17)],.05,u("#20242b"),1,3),O.sheet(n,[B(.52,.6),B(.82,.6),B(.82,.7),B(.52,.7)],.015,m,3,2),O.sheet(r,[B(.69,.615),B(.79,.615),B(.79,.685),B(.69,.685)],.03,L,2,2),O.sheet(o,[B(.55,.615),B(.65,.615),B(.65,.685),B(.55,.685)],.03,L,2,2),O.sheet(n,[B(.3,.8),B(.9,.8),B(.9,.82),B(.3,.82)],.04,p,4,1)}O.sheet(n,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,m,4,2);for(let A of[-.2,.03])O.sheet(r,[[A,.48],[A+.17,.48],[A+.17,.56],[A,.56]],.03,L,2,2);for(let A of[1,-1]){let B=H=>-(l-H*Ks),j=h;Pn(n,A,j+.004,(w?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([H,rt])=>[B(H),f(rt)]),d),Pn(s,A,j+.01,(w?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([H,rt])=>[B(H),f(rt)]),x);let G=B(.92),xt=B(.68);for(let H of[[G-.02,G],[xt,xt+.02]])We(n,A,j+.005,H[0]+.02-.02,H[1]+.01,f(.95),f(.09),d);We(n,A,j+.005,xt,G,f(.095),f(.085),d),We(s,A,j+.01,xt-.12-.46+0,xt-.12,f(.36),f(.14),x);for(let H of[xt+.09,G-.09-0])Jn(n,A*(j+.06),H+(H===xt+.09,0),1.15,2.85,.02,5,p);for(let H of[.5,.78])n.box($t,...A>0?[1.2,1.6]:[-1.6,-1.2],H-.03,H,G,xt,u("#7C7F85"));if(V)for(let H of[1.6,2.05,2.5])_(n,A,j,B(H)+0,B(H)+1.05,.2,.51,t?7:4,0);else _(n,A,j,-5.4,-2.1,.17,.48,t?16:8,1),w||_(n,A,j,-1.55,-.75,.27,.39,4,0);We(n,A,j+.003,-l+3.2,0,f(.972),f(.96),d)}{let A=f(0);n.box($t,-.95,.95,A-.02,A+.1,-6.6,-3.6,u("#8D9197")),n.box($t,-.9,.9,A-.02,A+.22,-1.9,0,u("#7f848b")),n.box($t,-.03,.03,A+.42,A+.47,-5.2,0,u("#4C4F55"));for(let B of[-5,-3.2,-1.4])Jn(n,0,B,A+.08,A+.43,.07,7,u("#7A3A2C"));Gn(n,.35,.4,A+.1,-6.9,.07,6,v);for(let B of[-.45,-.2])n.box($t,B-.05,B+.05,A,A+.12,-8.2,-7.7,u("#c7ccd2"))}n.box($t,-1.3,1.3,.42,_i,-2.9,-1.7,u("#57534F")),n.box($t,-1.35,1.35,.36,_i,-1.4,0,u("#6A6561")),E(n),Ke(e,[[-h,_i,-l+.3],[h,_i,-l+.3],[h,_i,0],[-h,_i,0]],[0,-1,0],m);for(let A of[e,n,s])iu(A)}else{let w=u(i.body),Q=u(i.deck),O=f(.86),V=(Y,A,B,j,G=.95)=>{n.box($t,Y-.02,Y+.02,O+G-.04,O+G,A,B,p),n.box($t,Y-.015,Y+.015,O+G*.5,O+G*.5+.03,A,B,p);for(let xt=0;xt<=j;xt++){let H=Pt(A,B,xt/j);n.box($t,Y-.02,Y+.02,O,O+G,H-.02,H+.02,p)}},tt=(Y,A,B,j,G,xt=1)=>{let rt=[[Y,O],[Y,Pt(O,A,.22)],[Y,f(.6)],[Y,f(.51)],[Y,f(.36)],[Y,f(.34)],[Y,A-.28],[Y-.084,A-.084],[Y-.28,A],[0,A]].filter((st,St,Bt)=>!St||st[1]>=Bt[St-1][1]);for(let st of[1,-1])for(let St=0;St<rt.length-1;St++){let Bt=rt[St],lt=rt[St+1],Ot=[(lt[1]-Bt[1])*st,Bt[0]-lt[0],0],ae=Math.hypot(Ot[0],Ot[1])||1;if(!(ae<.001)&&(Ke(e,[[st*Bt[0],Bt[1],B],[st*lt[0],lt[1],B],[st*lt[0],lt[1],j],[st*Bt[0],Bt[1],j]],Ot.map(Zt=>Zt/ae),G(1-((Bt[1]+lt[1])/2-_i)/Ks)),xt))for(let[Zt,qt]of[[B,-1],[j,1]])Ke(e,[[st*Bt[0],Bt[1],Zt],[st*lt[0],lt[1],Zt],[0,lt[1],Zt],[0,Bt[1],Zt]],[0,0,qt],G(1-((Bt[1]+lt[1])/2-_i)/Ks))}};e.box($t,-1.52,1.52,_i-.08,O,-l,l,Q);for(let Y of[1,-1])We(n,Y,1.525,-l,l,O-.05,O-.02,u("#d9dce0"));Gn(n,-1.2,1.2,.62,-1.1,.36,t?14:8,u("#4E4A48")),n.box($t,-1.2,1.2,.28,_i-.1,-1.1,1.1,u("#4E4A48")),Gn(n,-1.2,1.2,.62,1.1,.36,t?14:8,u("#4E4A48"));for(let Y of[1,-1])for(let A of[1,-1])for(let B=0;B<3;B++)n.box($t,...Y>0?[1.25,1.56]:[-1.56,-1.25],.42+B*.24,.45+B*.24,A*(l-.45)-.28,A*(l-.45)+.28,p);{let Y=new Ve;E(Y),iu(Y);for(let A of["p","n","c"])for(let B of Y[A])n[A].push(B)}if(b){let Y=st=>u(st<.34?i.body:st<.51?i.w:st<.64?i.ye:i.body),A=st=>u(st<.54?i.cab:st<.67?i.ye:i.body),B=-l+3.35,j=new Ve,G=new Ve,xt=new Ve,H=bd(l-.12,1.5,f,Sd([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);tt(1.18,f(.05),B,-B,Y,0),H.shell(j,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],t?18:10,A,B),Ke(j,[[-1.5,O,B],[1.5,O,B],[1.5,f(.03),B],[-1.5,f(.03),B]],[0,0,1],u(i.cab));for(let st of[1,-1]){let St=(lt,Ot)=>[st*lt,Ot],Bt=lt=>-(l-lt*Ks);H.sheet(G,[St(.05,.13),St(.82,.13),St(.86,.43),St(.05,.43)],.012,m),H.sheet(xt,[St(.08,.15),St(.79,.15),St(.83,.41),St(.08,.41)],.022,x),H.sheet(G,[St(.3,.42),St(.33,.42),St(.5,.2),St(.48,.2)],.05,m,1,3),H.sheet(G,[St(.5,.69),St(.82,.69),St(.82,.78),St(.5,.78)],.015,m,3,2),H.sheet(r,[St(.68,.7),St(.8,.7),St(.8,.77),St(.68,.77)],.03,L,2,2),H.sheet(o,[St(.53,.7),St(.64,.7),St(.64,.77),St(.53,.77)],.03,L,2,2);for(let[lt,Ot]of[[.4,.6],[.68,.92]])We(G,st,1.505,Bt(Ot)-.04-0,Bt(lt)+.04-0,f(.44),f(.14),d),We(xt,st,1.512,Bt(Ot),Bt(lt),f(.42),f(.16),x)}H.sheet(G,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,m,4,2);for(let st of[-.19,.03])H.sheet(r,[[st,.57],[st+.16,.57],[st+.16,.65],[st,.65]],.03,L,2,2);for(let[st,St]of[[j,e],[G,n],[xt,s]]){iu(st);for(let Bt of["p","n","c"])for(let lt of st[Bt])St[Bt].push(lt)}for(let st of[-1.46,1.46])V(st,B+.1,-B-.1,t?11:7);for(let st of[1,-1]){_(n,st,1.18,-B-3.6,-B-.4,.18,.72,t?16:8,1);for(let St=0;St<=6;St++){let Bt=Pt(B+.4,-B-4.1,St/6);if(We(n,st,1.186,Bt-.012,Bt+.012,O,f(.14),d),St<6&&t)for(let lt=0;lt<5;lt++)We(n,st,1.187,Bt+.25,Bt+.95,f(.3+lt*.04),f(.315+lt*.04),ie(w,.55))}}let rt=f(.05);for(let st of[-3.4,-1.9,3.6])Jn(n,0,st,rt-.02,rt+.12,.55,t?14:8,ie(w,.75),m);n.box($t,-.25,.25,rt,rt+.34,.3,1.2,u("#3E4046"))}else{let Y=H=>u(H>=.36&&H<.6?i.band:i.body),A=-l+1.35,B=A+1.35,j=B+2.1,G=l-1.35;tt(1.05,f(.1),A,B+.1,Y),tt(1.15,f(.07),j-.1,G,Y);{let rt=f(-.03),st=f(.12);for(let St of[1,-1]){for(let[Bt,lt]of[[.12,.36],[.36,.6],[.6,.86]])We(e,St,1.5,B,j,f(lt),f(Bt),Y((Bt+lt)/2));Ke(e,[[St*1.5,st,B],[St*1.5,st,j],[St*.9,rt,j],[St*.9,rt,B]],[St*.6,.8,0],ie(w,.75));for(let[Bt,lt]of[[B+.18,B+.95],[B+1.12,B+1.9]])Pn(n,St,1.5+.006,vi(Bt-.06,lt+.06,2.6,3.45,.08),u("#E8E4D8")),Pn(s,St,1.5+.014,vi(Bt,lt,2.66,3.39,.06),x)}e.up([-.9,rt,B],[.9,rt,B],[.9,rt,j],[-.9,rt,j],ie(w,.75));for(let[St,Bt]of[[B,-1],[j,1]]){for(let[lt,Ot]of[[.12,.36],[.36,.6],[.6,.86]])Ke(e,[[-1.5,f(Ot),St],[1.5,f(Ot),St],[1.5,f(lt),St],[-1.5,f(lt),St]],[0,0,Bt],Y((lt+Ot)/2));Ke(e,[[-1.5,st,St],[1.5,st,St],[.9,rt,St],[-.9,rt,St]],[0,0,Bt],w);for(let lt of[1,-1]){let Ot=(Zt,qt)=>lt>0?[Zt,qt]:[-qt,-Zt],ae=Bt*.012;for(let[Zt,qt,pt,Nt]of[[.03,u("#E8E4D8"),n,0],[0,x,s,Bt*.008]]){let[F,I]=Ot(1.1-Zt,1.42+Zt);Ke(pt,[[F,2.66-Zt,St+ae+Nt],[I,2.66-Zt,St+ae+Nt],[I,3.38+Zt,St+ae+Nt],[F,3.38+Zt,St+ae+Nt]],[0,0,Bt],qt)}}}}for(let[H,rt,st]of[[r,A,-1],[a,G,1]]){let St=f(.16);n.box($t,-.34,.34,St-.16,St+.16,...st<0?[rt-.08,rt]:[rt,rt+.08],m);for(let Bt of[-.16,.16])H.box($t,Bt-.11,Bt+.11,St-.11,St+.11,...st<0?[rt-.1,rt-.08]:[rt+.08,rt+.1],L)}for(let H of[-.75,.75])o.box($t,H-.08,H+.08,2,2.16,A-.04,A-.01,L);for(let H of[-1.46,1.46])V(H,j+.1,l-.1,t?9:6),V(H,-l+.1,B-.1,2);for(let H of[-l+.08,l-.08])for(let rt of[[-1.46,-.45],[.45,1.46]]){n.box($t,rt[0],rt[1],O+.91,O+.95,H-.02,H+.02,p);for(let st of rt)n.box($t,st-.02,st+.02,O,O+.95,H-.02,H+.02,p)}for(let H of[1,-1]){_(n,H,1.15,G-3,G-.4,.2,.7,t?13:7,1);for(let rt=0;rt<=7;rt++){let st=Pt(j+.3,G-3.4,rt/7);if(We(n,H,1.156,st-.012,st+.012,O,f(.18),d),rt<7&&t&&rt%2===0)for(let St=0;St<6;St++)We(n,H,1.157,st+.2,st+.85,f(.26+St*.045),f(.28+St*.045),ie(w,.5))}}let xt=f(.07);for(let H of[G-1,G-2.5])Jn(n,0,H,xt-.02,xt+.1,.6,t?14:8,ie(w,.75),m);n.box($t,-.2,.2,xt,xt+.32,.6,1.4,u("#3E4046")),n.box($t,-.5,.5,xt-.02,xt+.12,-1.6,-.4,ie(w,.7))}}return{body:e,det:n,gls:s,lamp:r,tail:o,lampB:a,bg:[-l+3.75,l-3.75],elec:!T&&!b}}var co=1.75,au=.54;function mx(i){let t=new Ve,e=W("#4A4644"),n=W("#8a847e"),s=W("#1d1b1a"),r=i?12:6;for(let o of[1,-1]){let a=(c,l)=>o>0?[c,l]:[-l,-c];xa(t,...a(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],e),xa(t,...a(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],e),xa(t,...a(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],e);for(let c of[-co,0,co])t.box($t,...a(1.02,1.22),au-.18,.78,c-.24,c+.24,W("#5d5854")),Gn(t,...a(1.22,1.27),au,c,.13,r,n,s);for(let c of[-co/2,co/2])for(let l=0;l<(i?4:2);l++)Jn(t,o*1.14,c,.36+l*.09,.41+l*.09,.13,r,l%2?n:s);Gn(t,...a(1.16,1.3),.86,-2.15,.12,r,W("#33302E")),Gn(t,...a(1.16,1.3),.86,2.15,.12,r,W("#33302E"))}return t.box($t,-1.04,1.04,.5,.95,-2.3,2.3,s),t}function gx(i){let t=document.createElement("canvas");t.width=1024,t.height=96;let e=t.getContext("2d");e.fillStyle="#F4F1E4",e.fillRect(0,0,1024,96),e.strokeStyle="#B4272D",e.lineWidth=8,e.strokeRect(4,4,1016,88),e.fillStyle="#1B2A52",e.font="700 56px 'IBM Plex Sans',sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i.toUpperCase(),512,51,960);let n=new Jr(t);return n.colorSpace=qn,n.anisotropy=8,n}var da=(()=>{let i=(1+Math.sqrt(5))/2;return{v:[[-1,i,0],[1,i,0],[-1,-i,0],[1,-i,0],[0,-1,i],[0,1,i],[0,-1,-i],[0,1,-i],[i,0,-1],[i,0,1],[-i,0,-1],[-i,0,1]].map(e=>{let n=Math.hypot(...e);return e.map(s=>s/n)}),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})();function tr(i,t,e,n,s,r,o,a){let c=da.v.map(l=>{let h=.82+a()*.34;return[t+l[0]*s*h,e+l[1]*r*h,n+l[2]*s*h]});for(let[l,h,f]of da.f)i.tri(c[l],c[h],c[f],ie(o,.82+(da.v[l][1]+da.v[h][1]+da.v[f][1])/3*.26))}function bc(i,t,e,n,s,r,o,a,c=0,l=0){for(let f=0;f<5;f++){let u=f/5*6.2832,m=(f+1)/5*6.2832;i.quad([t+Math.cos(m)*r,e,n+Math.sin(m)*r],[t+Math.cos(u)*r,e,n+Math.sin(u)*r],[t+c+Math.cos(u)*o,e+s,n+l+Math.sin(u)*o],[t+c+Math.cos(m)*o,e+s,n+l+Math.sin(m)*o],a)}}var fi=(i,t)=>i[t()*i.length|0];function xx(i,t,e,n,s,r,o,a){let c=ie(W(fi(s.lf,o)),.85+o()*.35);if(r){let f=6.5+o()*5,u=(o()-.5)*2.6,m=(o()-.5)*2.6,g=a?6:8,x=o()*6,p=[t+u,e+f,n+m];bc(i,t,e,n,f,.2,.13,W("#8a7355"),u,m);for(let d=0;d<g;d++){let v=x+d/g*6.2832,T=Math.cos(v),b=Math.sin(v),L=2.6+o()*.9,E=[p[0]+T*L*.55,p[1]+.55,p[2]+b*L*.55],_=[p[0]+T*L,p[1]-.9-o()*.6,p[2]+b*L],w=.42,Q=[E[0]-b*w,E[1]-.16,E[2]+T*w],O=[E[0]+b*w,E[1]-.16,E[2]-T*w],V=ie(c,.6);i.tri(p,Q,E,c),i.tri(p,E,O,c),i.tri(Q,_,E,c),i.tri(E,_,O,c),i.tri(p,E,Q,V),i.tri(p,O,E,V),i.tri(Q,E,_,V),i.tri(E,O,_,V)}return}if(s.pine||s.pop){let f=o();if(f<s.pine){let u=8+o()*9,m=u*.2,g=ie(W(s.lf[o()<.5?0:1]),.8+o()*.35),x=a?5:7;bc(i,t,e,n,u*.25,.25,.2,W("#5a4433"));for(let p=0;p<3;p++){let d=e+u*(.16+p*.25),v=d+u*.36,T=m*(1-p*.26);for(let b=0;b<x;b++){let L=b/x*6.2832,E=(b+1)/x*6.2832;i.tri([t+Math.cos(E)*T,d,n+Math.sin(E)*T],[t+Math.cos(L)*T,d,n+Math.sin(L)*T],[t,v,n],ie(g,1+p*.1))}}return}if(f<s.pine+s.pop){let u=10+o()*7;bc(i,t,e,n,u*.4,.2,.14,W("#8d8573")),tr(i,t,e+u*.55,n,u*.1,u*.46,ie(W(s.lf[s.lf.length-1]),.9+o()*.25),o);return}}let l=.75+o()*.75,h=2.2*l;bc(i,t,e,n,h+.6,.22*l,.15*l,W("#6b5138")),tr(i,t,e+h+1.5*l,n,2.3*l,1.9*l,c,o),a||tr(i,t+(o()-.5)*2.2*l,e+h+2.5*l,n+(o()-.5)*2.2*l,1.5*l,1.3*l,ie(c,1.12),o)}var _x=(i,t,e,n,s,r)=>tr(i,t,e+.35,n,.9+r()*.8,.7+r()*.4,ie(W(fi(s.lf,r)),.9),r),vx=["#efe6d2","#e8d3b4","#d9e2e0","#e9c9b4","#f2efe6","#cfd9c4","#e6dcc0"],yx=["#a6492f","#8f3f2c","#b55a38","#7d7468","#9a4a35"],Mx=["#d8d2c6","#c9cfd6","#e2d5c0","#b9c2cc","#dcc9b6","#cfc7bd","#a9b4c0"];function Tc(i,t,e,n,s,r,o,a,c){let l=[c,.8*c,.5*c],h=(f,u)=>yn(t,e,f,u);n>0?i.quad(h(s,a),h(s,o),h(r,o),h(r,a),l):i.quad(h(s,o),h(s,a),h(r,a),h(r,o),l)}function bx(i,t,e,n){let s=5+n()*3.5,r=6+n()*4,o=3+n()*.8,a=n()<.3,c=a?o*1.9:o,l=W(fi(vx,n));i.box(e,-s/2,s/2,-1.5,c,-r/2,r/2,l),n()<.7?i.gable(e,-s/2-.5,s/2+.5,c,1.5+n()*.9,-r/2-.5,r/2+.5,W(fi(yx,n)),l):(i.box(e,-s/2-.2,s/2+.2,c,c+.35,-r/2-.2,r/2+.2,ie(l,.86)),i.box(e,-s/2+.4,-s/2+1.7,c+.35,c+1.5,-.7,.7,W("#23272d")));for(let h=0;h<(a?2:1);h++)for(let f of[1,-1])for(let u of[-r*.27,r*.2])n()<.72&&Tc(t,e,f*(s/2+.03),f,h*o*.95+1,h*o*.95+2.1,u,u+1.1,1)}function Sx(i,t,e,n){let s=11+n()*9,r=13+n()*13,o=3+(n()*n()*18|0),a=o*3.1,c=W(fi(Mx,n));i.box(e,-s/2,s/2,-2,a,-r/2,r/2,c,ie(c,.8)),i.box(e,-s/2-.25,s/2+.25,a,a+.7,-r/2-.25,r/2+.25,ie(c,.88)),i.box(e,-1.8,1.8,a+.7,a+3,-2,2,ie(c,.92)),n()<.4&&i.box(e,-s/2-.4,s/2+.4,0,3,-r/2-.4,r/2+.4,W(fi(["#b5553a","#2f6f8f","#8a6a2f","#5d7a45"],n)));let l=Math.max(3,r/3.4|0),h=Math.max(2,s/3.6|0),f=()=>n()<.62?1:.22;for(let u=0;u<o;u++){let m=u*3.1+1;for(let g of[1,-1])for(let x=0;x<l;x++)if(n()<.78){let p=-r/2+(x+.22)*r/l;Tc(t,e,g*(s/2+.04),g,m,m+1.35,p,p+r/l*.56,f())}for(let g=0;g<h;g++)if(n()<.75){let x=-s/2+(g+.22)*s/h,p=x+s/h*.56,d=f(),v=[d,.8*d,.5*d],T=r/2+.04;t.quad(yn(e,x,m,T),yn(e,p,m,T),yn(e,p,m+1.35,T),yn(e,x,m+1.35,T),v),t.quad(yn(e,p,m,-T),yn(e,x,m,-T),yn(e,x,m+1.35,-T),yn(e,p,m+1.35,-T),v)}}}var Sc=(i,t,e,n,s,r,o,a,c)=>{for(let l=0;l<a;l++){let h=l/a*6.2832,f=(l+1)/a*6.2832;i.tri(yn(t,e+Math.cos(f)*s,r,n+Math.sin(f)*s),yn(t,e+Math.cos(h)*s,r,n+Math.sin(h)*s),yn(t,e,o,n),c)}},su={cow(i,t,e,n){n=W(n||fi(["#efe9dc","#c9a27a","#6a4a34","#e6dccb"],e));let s=ie(n,.8);i.box(t,-.32,.32,.75,1.4,-.95,.85,n);for(let o of[-.22,.22])for(let a of[-.8,.7])i.box(t,o-.08,o+.08,-.1,.78,a-.08,a+.08,s);let r=e()<.5;i.box(t,-.17,.17,r?.35:1.15,r?.75:1.6,-1.5,-.95,n);for(let o of[-.2,.2])i.box(t,o-.04,o+.04,r?.7:1.58,r?.95:1.85,-1.12,-1.02,s)},camel(i,t,e){let n=W("#b58a55"),s=ie(n,.8);i.box(t,-.4,.4,1.5,2.3,-1.2,1.1,n),Sc(i,t,0,0,.75,2.2,3.1,6,n);for(let r of[-.28,.28])for(let o of[-1,.9])i.box(t,r-.09,r+.09,-.1,1.6,o-.09,o+.09,s);i.box(t,-.16,.16,1.9,3.1,-1.75,-1.35,n),i.box(t,-.17,.17,2.9,3.25,-2.3,-1.4,n)},rock(i,t,e){let n=.7+e()*2.2;tr(i,t.x,t.y+n*.2,t.z,n*(1+e()*.5),n*.75,ie(W("#857d6e"),.85+e()*.3),e)},turbine(i,t,e){let n=W("#eef1f3"),s=62;for(let o=0;o<8;o++){let a=o/8*6.2832,c=(o+1)/8*6.2832,l=(h,f,u)=>yn(t,Math.cos(h)*f,u,Math.sin(h)*f);i.quad(l(a,2,-2),l(a,1.1,s),l(c,1.1,s),l(c,2,-2),n)}i.box(t,-1.3,1.3,s-.4,s+2.2,-3.4,3,n);let r=e()*2;for(let o=0;o<3;o++){let a=r+o*2.0944,c=Math.cos(a),l=Math.sin(a),h=(f,u,m)=>yn(t,c*f-l*u,s+1+l*f+c*u,m);for(let f of[-3.9,-3.6]){let u=[h(0,-1,f),h(9,-1.6,f),h(29,-.2,f),h(29,.2,f),h(0,1,f)];for(let m=1;m<4;m++)f<-3.7?i.tri(u[0],u[m+1],u[m],n):i.tri(u[0],u[m],u[m+1],n)}}},temple(i,t,e){let n=W(fi(["#f0e6d2","#e8b87a","#efe0c8"],e));i.box(t,-4,4,-1,.8,-5,5,ie(n,.85)),i.box(t,-2.6,2.6,.8,4,-3.4,3.4,n);for(let s=0;s<6;s++){let r=2.5*(1-s*s*.024);i.box(t,-r,r,4+s*1.3,5.3+s*1.3,-r+.8,r+.8,ie(n,s%2?.9:1))}i.box(t,-.35,.35,11.8,12.9,.45,1.15,W("#d8a52e")),i.box(t,-.05,.05,12.9,16,.75,.85,W("#8a6a3a")),i.box(t,.05,1.6,14.9,15.9,.78,.82,W("#e8731f"))},gopuram(i,t,e){let n=["#d9a55a","#4f9aa0","#c8604a","#e2c06a","#6a9a5a"];i.box(t,-7,7,-1,4.5,-4.6,4.6,W("#cbb594"));for(let s=0;s<7;s++){let r=6.2-s*.62,o=3.9-s*.36,a=4.5+s*2.3;i.box(t,-r,r,a,a+1.9,-o,o,W(n[s%5])),i.box(t,-r-.25,r+.25,a+1.9,a+2.3,-o-.25,o+.25,W("#efe2c6"))}i.box(t,-2.3,2.3,20.6,22.4,-1.2,1.2,W("#c8604a"));for(let s of[-1.6,-.5,.5,1.6])i.box(t,s-.14,s+.14,22.4,23.6,-.14,.14,W("#e0b23a"))},dome(i,t,e){let n=W("#f6f4ee"),s=(r,o,a)=>yn(t,r,o,a);i.box(t,-7,7,-1,6,-7,7,n),i.box(t,-7.4,7.4,6,6.6,-7.4,7.4,ie(n,.93));for(let[r,o,a]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){let c=s(r,6.6+a*.5,o),l=W(a>2?"#e5b73b":"#f6f4ee");tr(i,c[0],c[1]+a*.35,c[2],a,a*.95,l,()=>.53),Sc(i,t,r,o,a*.2,6.6+a*1.5,6.6+a*2.4,5,W("#d8a52e"))}i.box(t,11.9,12.1,-1,19,-.1,.1,W("#e8731f")),i.box(t,12.1,14,17,18.6,-.04,.04,W("#e8731f"))},church(i,t,e){let n=W("#f7f3ea");i.box(t,-4,4,-1,6,-8,8,n),i.gable(t,-4.5,4.5,6,3.2,-8.4,8.4,W("#b4502e"),n),i.box(t,-2,2,-1,12,-10.5,-7.5,n),Sc(i,t,0,-9,2.7,12,17,4,W("#b4502e")),i.box(t,-.1,.1,16.8,19,-9.1,-8.9,n),i.box(t,-.65,.65,17.9,18.1,-9.1,-8.9,n)},taj(i,t){let e=W("#f6f1e7"),n=ie(e,.9);i.box(t,-48,48,-2,6,-48,48,n),i.box(t,-28,28,6,30,-28,28,e);let s=28.1;for(let[o,a,c]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){let l=c>10&&o?17:6;i.box(t,o-a/2,o+a/2,l,c+6,-s,s,W("#a9a08f")),i.box(t,-s,s,l,c+6,o-a/2,o+a/2,W("#a9a08f"))}let r=(o,a,c,l,h)=>{let f=c*.92,u=l;for(let m=1;m<=8;m++){let g=m/8,x=c*(m<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((g-.25)/.75,2)))*1.04),p=l+c*2*g;for(let d=0;d<h;d++){let v=d/h*6.2832,T=(d+1)/h*6.2832,b=(E,_,w)=>yn(t,o+Math.cos(E)*_,w,a+Math.sin(E)*_),L=E=>[Math.cos(E)*.8,.5,Math.sin(E)*.8];i.squad(b(v,f,u),b(v,x,p),b(T,x,p),b(T,f,u),L(v),L(v),L(T),L(T),e)}f=x,u=p}Sc(i,t,o,a,c*.06,l+c*1.95,l+c*2.6,5,W("#c79a3a"))};i.box(t,-12,12,30,33,-12,12,e),r(0,0,13,33,20);for(let o of[-18,18])for(let a of[-18,18])r(o,a,5,30,10);for(let o of[-45,45])for(let a of[-45,45]){for(let c=0;c<8;c++){let l=c/8*6.2832,h=(c+1)/8*6.2832,f=(u,m,g)=>yn(t,o+Math.cos(u)*m,g,a+Math.sin(u)*m);i.quad(f(l,2.6,6),f(l,1.9,44),f(h,1.9,44),f(h,2.6,6),e)}r(o,a,2.4,44,8)}}};function wd(i,t,e){let n=e(),s=W(fi(["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520"],e)),r=W("#15181c"),o=W("#27313d");if(n<.34){let a=W("#e9c21d"),c=W("#2c7a3a");i.box(t,-1.25,1.2,.35,1,-.62,.62,c),i.box(t,-1.2,.75,1,1.72,-.6,.6,a),i.box(t,.72,1.05,1.02,1.6,-.5,.5,o),i.box(t,-1,.5,1.12,1.6,-.62,.62,o);for(let[l,h]of[[-.8,.5],[-.8,-.5],[1,0]])i.box(t,l-.24,l+.24,0,.48,h-.07,h+.07,r)}else if(n<.8){i.box(t,-2,2,.35,.95,-.82,.82,s),i.box(t,-1.35,.95,.95,1.48,-.72,.72,o,s);for(let a of[-1.3,1.3])for(let c of[-.75,.75])i.box(t,a-.32,a+.32,0,.64,c-.1,c+.1,r)}else{i.box(t,-3.4,1.6,.8,2.7,-1.1,1.1,s),i.box(t,1.7,3.2,.6,2.4,-1.05,1.05,W("#d97a1e")),i.box(t,3.2,3.23,1.5,2.2,-.95,.95,o);for(let a of[-2.5,2.4])for(let c of[-.95,.95])i.box(t,a-.48,a+.48,0,.95,c-.14,c+.14,r)}}var di=["#d8574a","#3f7fb8","#e0a63a","#5a9a5a","#f0ece2","#8a5aa0","#2f3e52","#d47aa0","#4aa7a0"],Ei=["#8a5a3a","#a06c48","#6f4730"];function pa(i,t,e){let n=.92+e()*.14;i.box(t,-.17,.17,0,.82*n,-.11,.11,W(fi(["#2b3240","#3d3a36","#4a5568","#6a3a4a"],e))),i.box(t,-.23,.23,.8*n,1.42*n,-.14,.14,W(fi(di,e))),i.box(t,-.11,.11,1.44*n,1.7*n,-.11,.11,W(fi(Ei,e)),W("#1c1a1a")),e()<.4&&i.box(t,.3,.62,0,.6,-.16,.16,W(fi(["#2f4a6a","#7a3434","#333333"],e)))}function _r(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Jr(n);return s.colorSpace=qn,s}var wx=()=>{let i=_r(256,256,t=>{let e=ru(7);t.fillStyle="#8c857c",t.fillRect(0,0,256,256);for(let n=0;n<5200;n++){let s=90+e()*95|0;t.fillStyle=`rgb(${s+8},${s+3},${s-4})`,t.fillRect(e()*256,e()*256,2+e()*3,2+e()*3)}for(let n=0;n<4;n++){let s=n*64+18;t.fillStyle="rgba(30,26,22,.35)",t.fillRect(38,s-2,180,32),t.fillStyle="#bdb8ae",t.fillRect(40,s,176,26),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(40,s,176,4),t.fillStyle="#4c463f";for(let r of[74,170])t.fillRect(r-2,s+6,14,13)}});return i.wrapS=i.wrapT=Gr,i},Ax=(i,t)=>_r(768,128,e=>{e.fillStyle="#d8d0be",e.fillRect(0,0,768,128),e.strokeStyle="#4a4438",e.lineWidth=6,e.strokeRect(8,8,752,112),e.fillStyle="#2b2720",e.textAlign="center",e.textBaseline="middle",_a(e,i.toUpperCase(),384,50,710,58),_a(e,t,384,98,600,32)}),Tx=(i,t)=>_r(512,160,e=>{e.fillStyle="#f7c81e",e.fillRect(0,0,512,160),e.strokeStyle="#15130c",e.lineWidth=7,e.strokeRect(9,9,494,142),e.fillStyle="#15130c",e.textAlign="center",e.textBaseline="middle";let n=(s,r,o)=>{do e.font=`700 ${o}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`,o-=2;while(e.measureText(s).width>464&&o>16);e.fillText(s,256,r)};t&&t!==i?(n(t,52,52),n(i.toUpperCase(),112,44)):n(i.toUpperCase(),82,56)}),Ex=()=>{let i=_r(64,64,t=>{let e=t.createLinearGradient(0,0,0,64);for(let[n,s]of[[0,"#4d86c9"],[.38,"#a9cbe8"],[.49,"#f4f8fb"],[.52,"#b9b49a"],[.62,"#77745c"],[1,"#3d3c34"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,64,64)});return i.mapping=no,i},Td='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif',_a=(i,t,e,n,s,r)=>{do i.font=`700 ${r}px ${Td}`,r-=2;while(i.measureText(t).width>s&&r>12);i.fillText(t,e,n)},Cx=(i,t)=>_r(448,128,e=>{e.fillStyle="#0a0c0f",e.fillRect(0,0,448,128),e.fillStyle="#ffab2e",e.textAlign="center",e.textBaseline="middle",t&&t!==i?(_a(e,t,224,40,420,52),_a(e,i.toUpperCase(),224,94,420,46)):_a(e,i.toUpperCase(),224,66,420,60)}),Rx=(i,t)=>_r(1024,64,e=>{e.fillStyle=i,e.textAlign="center",e.textBaseline="middle",e.font=`700 46px ${Td}`,e.fillText(t||"\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924   VANDE BHARAT",512,34,1e3)}),Ix=()=>_r(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),Px=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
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
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`,Lx='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',Dx='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',Nx='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',Ux=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function fM(i){let t=i.get(),e=i.q,n=document.createElement("div");n.className="r3",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","3D ride: "+t.name),n.innerHTML=`<style>${Px}</style><canvas tabindex="0" role="img" aria-label="3D view of the train. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${Ux(t.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${["Chase","Front","Side","Aerial","Orbit"].map((P,y)=>`<button type="button" data-c="${y}" aria-pressed="${!y}">${P}</button>`).join("")}</div></div>
   <div class="r3-h" aria-hidden="true">${e.phone?"Tap":"Click"} again to show the controls</div>
   <div class="r3-l" role="status">Building the line\u2026</div>`,document.body.appendChild(n);let s=P=>n.querySelector(P),r=s("canvas"),o;try{o=new xc({canvas:r,antialias:!e.saver,powerPreference:e.saver?"low-power":"default"})}catch(P){throw n.remove(),P}let a=i.hsr||null,c=i.metro||a?10.4:0,l=i.metro?62:130,h=i.unit?fx(i.unit):null;h&&(h.c=i.unit.c);let f=e.saver?.35:e.phone?.65:1,u=e.saver?720:1200,m=e.saver?360:600;ax(a&&a.nose,a&&!a.semi,a&&a.dd),o.outputColorSpace=qn,o.shadowMap.enabled=!e.saver,o.shadowMap.type=ur;let g=new Oo,x=new jn(50,1,.3,4200);g.fog=new Fo("#bcd3e6",220,e.saver?680:1080);let p=new Zo("#dcebff","#8b8468",1.5),d=new Qo("#fff2dc",2.6),v=new Ko("#fff3d6",0,220,.27,1,1);if(g.add(p,d,d.target,v,v.target),!e.saver){let P=e.phone?1024:2048;d.castShadow=!0,d.shadow.mapSize.set(P,P),d.shadow.bias=-6e-4,d.shadow.normalBias=.06,d.shadow.camera.near=10,d.shadow.camera.far=700}let T={top:{value:new Be},hor:{value:new Be},sunC:{value:new Be},sd:{value:new gt(0,1,0)},md:{value:new gt(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}},b=new mn(new qo(3800,32,20),new Ui({uniforms:T,side:Yn,depthWrite:!1,fog:!1,defines:e.saver?{}:{CL:1},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));b.renderOrder=-10,b.frustumCulled=!1,g.add(b);let L=(()=>{let P=ru(11),y=[];for(let N=0;N<900;N++){let Ut=P()*6.2832,Rt=.06+P()*.94,Wt=Math.sqrt(1-Rt*Rt);y.push(Math.cos(Ut)*Wt*3600,Rt*3600,Math.sin(Ut)*Wt*3600)}let D=new Fn;D.setAttribute("position",new ln(y,3));let K=new Zr(D,new hr({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));return K.renderOrder=-9,K.frustumCulled=!1,K})();g.add(L);let E=(()=>{let P=new Fn,y=180,D=[],K=[];for(let Ut=0;Ut<=y;Ut++){let Rt=Ut/y*6.2832;if(D.push(Math.sin(Rt)*1500,-1,Math.cos(Rt)*1500,Math.sin(Rt)*1500,.2+oo(Math.cos(Rt)*5+20,Math.sin(Rt)*5+20),Math.cos(Rt)*1500),Ut<y){let Wt=Ut*2;K.push(Wt,Wt+1,Wt+2,Wt+1,Wt+3,Wt+2)}}P.setAttribute("position",new ln(D,3)),P.setIndex(K);let N=new mn(P,new Qn({color:"#88aaaa",fog:!1,side:gi,depthWrite:!1}));return N.frustumCulled=!1,N.renderOrder=-8,N})(),_=(()=>{let P=E.geometry.attributes.position.array,y=[],D=[],K=180;for(let Rt=0;Rt<=K;Rt++){let Wt=P[Rt*6],ut=P[Rt*6+2],me=P[Rt*6+4],zt=.6+.07*Es(Rt*1.3,5);if(y.push(Wt*.999,Math.min(me,zt),ut*.999,Wt*.999,Math.max(me,zt*0+Math.min(me,zt)),ut*.999),Rt<K){let ue=Rt*2;D.push(ue,ue+1,ue+2,ue+1,ue+3,ue+2)}}let N=new Fn;N.setAttribute("position",new ln(y,3)),N.setIndex(D);let Ut=new mn(N,new Qn({color:"#ffffff",fog:!1,side:gi,depthWrite:!1}));return Ut.frustumCulled=!1,Ut.renderOrder=-7,Ut.visible=!1,Ut})();g.add(E,_);let w=wx(),Q=Ix(),O=new os({vertexColors:!0}),V=new Qn({vertexColors:!0}),tt=new os({map:w}),Y=new Yr({color:"#3a4048"}),A=new Vs({vertexColors:!0,roughness:.42,metalness:.08}),B=new Qn({vertexColors:!0,transparent:!0,blending:Ys,depthWrite:!1,fog:!1}),j=new Vs({vertexColors:!0,roughness:.07,metalness:.35}),G=new Qn({color:"#ffffff"}),xt=new Qn({color:"#4a1a1c"}),H=new hr({map:Q,color:"#ffe3a8",size:5,transparent:!0,blending:Ys,depthWrite:!1}),rt=new Qn({color:"#ffca7a",transparent:!0,opacity:0,blending:Ys,depthWrite:!1}),st=new Qn({color:"#ffffff"}),St=new Qn({vertexColors:!0,side:gi}),Bt=new Qn({color:"#ff3333"}),lt=[];if(w.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),!e.saver){let P=Ex();A.envMap=j.envMap=P,A.roughness=.34}let Ot="",ae="",Zt=1e3,qt=[],pt=[],Nt=[],F=[],I=[],k=[],Z=0;function vt(){ae=t.key,Mr=-1,Tn={i:-1,ti:-1e3,T:0},Zt=1e3*Math.min(1,(a?320:150)/(t.tot/Math.max(.01,t.Lh||1))),qt=t.st.map(D=>({s:D[2]*Zt,en:D[0],mr:D[1]})),pt=t.rg.map(D=>[D[0]*Zt,fs[sx[D[1]]||D[1]]||fs.plains]);let P=D=>qt.reduce((K,N)=>Math.abs(N.s-D)<Math.abs(K-D)?N.s:K,-1e9),y=D=>{let K=P((D[0]+D[1])/2);return K<D[0]+(D[1]-D[0])/2?D[0]=Math.max(D[0],K+l+190):D[1]=Math.min(D[1],K-l-190),D};F=(t.tn||[]).map(D=>{let K=(D[0]+D[1])/2*Zt,N=Math.max(170,(D[1]-D[0])*Zt);return y([K-N/2,K+N/2,D[2],D[1]-D[0]])}).filter(D=>D[1]-D[0]>120),Nt=(t.br||[]).filter(D=>!c||D[2]).map(D=>{let K=D[3]||"",N=K&&K!=="Chenab Bridge",Ut=D[2]?K?N?"v":"a":"r":"m",Rt=Ut==="m"?hn(D[1]*2e3,24,60):N?D[1]*2e3:hn(D[1]*1e3,160,900);return y([D[0]*Zt-Rt/2,D[0]*Zt+Rt/2,{m:5,r:15,v:K==="Panval viaduct"?60:38,a:130}[Ut],Ut,K,Ut==="m"?14:Ut==="r"?70:Ut==="v"?90:220])}).filter(D=>D[1]-D[0]>20&&!F.some(K=>K[1]>D[0]-D[5]-30&&K[0]<D[1]+D[5]+30)).sort((D,K)=>D[0]-K[0]),I=(t.gt||[]).map(D=>D*Zt).filter(D=>Math.abs(P(D)-D)>l+120&&!F.some(K=>D>K[0]-90&&D<K[1]+90)&&!Nt.some(K=>D>K[0]-K[5]-30&&D<K[1]+K[5]+30)),t.rg.forEach((D,K)=>{let N=D[0]*Zt,Ut=(K+1<t.rg.length?t.rg[K+1][0]:t.tot)*Zt;if(!(Ut-N<500)){if(D[1]==="subsea"){let Rt=y([N+150,Ut-150,"Undersea tunnel",(Ut-N)/Zt]);Rt[1]-Rt[0]>200&&F.push(Rt)}else if(D[1]==="ocean"){let Rt=y([N+120,Ut-120,15,"o","Sea bridge",90]);Rt[1]-Rt[0]>200&&(Nt=Nt.filter(Wt=>Wt[1]<Rt[0]-160||Wt[0]>Rt[1]+160),Nt.push(Rt),I=I.filter(Wt=>Wt<Rt[0]-150||Wt>Rt[1]+150))}}}),F=F.filter(D=>!Nt.some(K=>K[3]==="o"&&D[1]>K[0]-140&&D[0]<K[1]+140)),k=[],dt=null,t.st.forEach((D,K)=>{D[0]==="Agra"&&k.push([D[2]*Zt+700,-330,"taj"],[D[2]*Zt-900,-330,"taj"])}),Z=dn(t.st.length,Math.round(t.tot*10))*1e6|0;{let D=t.st[t.st.length-1];G.map&&G.map.dispose(),G.map=Cx(D[0],D[1]),G.needsUpdate=!0}s("[data-tk]").innerHTML=t.st.slice(1,-1).map(D=>`<u style="left:${(D[2]/t.tot*100).toFixed(2)}%"></u>`).join(""),Ot=t.st[0][0]+" \u2192 "+t.st[t.st.length-1][0],s("[data-rt]").textContent=Ot}let ot=P=>{let y=0;for(;y<pt.length-1&&pt[y+1][0]<=P;)y++;let D=pt[y][1],K=pt[y+1],N=pt[y-1],Ut=280;return K&&K[0]-P<Ut?[D,K[1],.5*(1-(K[0]-P)/Ut)]:N&&P-pt[y][0]<Ut?[D,N[1],.5*(1-(P-pt[y][0])/Ut)]:[D,D,0]},nt=(P,y)=>Pt(P[0][y],P[1][y],P[2]),dt=null,$=[],ct=[],Et=[],it=P=>{let y=Math.floor(P/100);if(y!==dt){dt=y;let D=y*100-240,K=D+580;$=F.filter(N=>N[1]>D&&N[0]<K),ct=Nt.filter(N=>N[1]+N[5]>D&&N[0]-N[5]<K),Et=I.filter(N=>N>D&&N<K)}},ht=P=>{it(P);let y=0;for(let D of ct)y=Math.max(y,gn(D[0]-D[5],D[0]+D[5]*.12,P)*(1-gn(D[1]-D[5]*.12,D[1]+D[5],P)));return y},C=(P,y=0)=>{for(let D of F)if(P>D[0]-y&&P<D[1]+y)return D;return null},Yt=(P,y)=>{let D=1-Math.abs(2*Es(P,y)-1),K=1-Math.abs(2*Es(P*2.1+9,y*2.1+4)-1);return Math.pow(D*.68+K*.32,1.6)};function Jt(P,y,D){D=D||ot(P),it(P);let K=Math.abs(y),N=nt(D,"r"),Ut=nt(D,"l"),Rt=nt(D,"sea"),Wt=nt(D,"mt"),ut=nt(D,"tc"),me=nt(D,"lag"),zt=-.9-c;if(y>13?zt+=gn(13,N>40?190:130,y)*N*(.25+1.1*oo(P/210,y/170+3)):y<-31&&(zt+=gn(31,Ut<0?170:150,K)*Ut*(.25+1.1*oo(P/230+40,y/180))),K>330&&(zt+=gn(330,820,K)*nt(D,"far")*oo(P/420+9,y/400)*(y>0?1-Rt:1)),Wt&&K>95&&(zt+=gn(95,560,K)*Wt*Yt(P/560+(y<0?31:0),y/430+(y<0?17:0))*(y>0?1-Rt:1)),ut&&zt>12){let ue=zt/42,de=Math.floor(ue);zt=Pt(zt,(de+gn(.45,.95,ue-de))*42,ut)}if(Rt&&y>32&&(zt=Pt(zt,-6-c,gn(34,60+14*Es(P/70,5),y)*Rt)),me&&y<-36&&(zt=Pt(zt,-4.5-c,gn(38,52+10*Es(P/60,8),K)*(1-gn(150,175+30*Es(P/90,3),K))*me)),!(Rt>.3&&y>30))for(let ue of Et){let de=(1-gn(7,34,Math.abs(P-ue)))*(1-gn(70,170,K));de&&(zt=Pt(zt,-.9-c,de))}if(ct.length){let ue=ht(P);if(ue){let de=15,pe=0;for(let ye of ct)P>ye[0]-ye[5]&&P<ye[1]+ye[5]&&(de=ye[2],pe=ye[3]==="o");zt=Pt(zt,-de+(K>300&&!pe?6:0)+(de>20?K*.12*(.4+oo(P/90,y/90)):0),ue)}}for(let ue of $){let de=Math.max(ue[0]-P,P-ue[1]);if(de>130)continue;let pe=1-.55*gn(60,330,K),ye=de<=0?17+Math.min(70,-de*.3)*(.45+oo(P/90,y/90)):17,Pe=de<=0?1:1-gn(0,130,de),Fe=Pt(zt,Math.max(zt,ye*pe),Pe);zt=de<=0?Fe:y<-6.4?Pt(zt,Fe,hn((-6.4-y)/7.6)):y>11.2?Pt(zt,Fe,hn((y-11.2)/6.8)):zt}return zt}let Gt=new Map;function X(P,y,D,K){let N=ma(y),Ut=Math.hypot(1,N);return[xr(y)-P.cx+D/Ut,K,-(y-P.s0)+D*N/Ut]}function Qt(P,y,D,K,N=0){let Ut=X(P,y,D,K),Rt=Math.atan2(ma(y),1)+N;return{x:Ut[0],y:Ut[1],z:Ut[2],rx:Math.cos(Rt),rz:Math.sin(Rt)}}function yt(P,y,D,K,N,Ut,Rt,Wt=15){let ut=Math.max(1,Math.ceil((K-D)/Wt));for(let me=0;me<ut;me++){let zt=Pt(D,K,me/ut),ue=Pt(D,K,(me+1)/ut);P.quad(X(y,ue,...N),X(y,ue,...Ut),X(y,zt,...Ut),X(y,zt,...N),Rt)}}let Ae=W("#8d959e");function R(P){let y={i:P,s0:P*An,cx:xr(P*An),g:new ci,own:[]},D=y.s0,K=D+An,N=new Ve,Ut=new Ve,Rt=[],Wt=[],ut=ru(Z+P*7919),me=ot(D+An/2),zt=ut()<me[2]?me[1]:me[0],ue=qt.filter(U=>U.s+l+60>D&&U.s-l-60<K),de=U=>(y.own.push(U),U),pe=W("#e2cf9c"),ye=W("#7d7866"),Pe=W("#6b5f52"),Fe=W("#f3f7fb"),nn=W("#8d8560"),In=[];for(let U=0;U<=ei;U++)In.push(D+An*U/ei);let go=F.filter(U=>U[1]>D-40&&U[0]<K+40);for(let U of go)for(let Dt of[U[0],U[1]])Dt>D+.1&&Dt<K-.1&&In.push(Dt-.002,Dt+.002);In.sort((U,Dt)=>U-Dt);let Ki=In.map(U=>{let Dt=ot(U);return ao.map(It=>X(y,U,It,Jt(U,It,Dt)))});for(let U=0;U<In.length-1;U++){if(In[U+1]-In[U]<.01)continue;let Dt=(In[U]+In[U+1])/2,It=In[U+1]-In[U],jt=Math.min(ei-1,Math.floor((Dt-D)/An*ei)),ge=ot(Dt),xe=ht(Dt),mt=xe>.15&&ct.some(at=>at[2]>20&&Dt>at[0]-at[5]&&Dt<at[1]+at[5]),Tt=nt(ge,"sea"),Vt=nt(ge,"lag");for(let at=0;at<ao.length-1;at++){let ce=(ao[at]+ao[at+1])/2,Xt=Ki[U][at],Ce=Ki[U][at+1],Ue=Ki[U+1][at+1],se=Ki[U+1][at],Ft=dn(P*ei+jt,at+50)<ge[2]?ge[1]:ge[0],ee=Ft.fld&&Math.abs(ce)>28&&dn(Math.floor(Dt/45),at*3+1)<Ft.fld?dn(Math.floor(Dt/60),at+9):dn(P*ei+jt,at),ve=(Xt[1]+Ce[1]+Ue[1]+se[1])/4,Le=Math.max(Math.abs(Xt[1]-Ce[1])/(ao[at+1]-ao[at]),Math.abs(Xt[1]-se[1])/It),ze=ie(W(Ft.g[ee*Ft.g.length|0]),.93+dn(P*ei+jt,at+7)*.14);(!Ft.fld||Ft.mt>300)&&(ze=si(ze,W(Ft.g[0]),.82)),Tt>.5&&ce>28&&ve<-1.3-c?ze=ie(pe,.95+dn(jt,at)*.08):Vt>.5&&ce<-30&&ve<-2-c||xe>.15&&!mt?ze=nn:Le>.95?ze=si(Ft.mt>200||Ft.tc?Pe:ye,ze,.15+dn(jt+P*ei,at)*.35):ce>-14&&ce<18&&ve<2&&(ze=ie(ze,.9)),Ft.sn&&ve>Ft.sn*(.8+.4*dn(P*ei+jt,at+3))&&(ze=Le>1.3?si(ze,Fe,.45):ie(Fe,.93+dn(jt,at)*.07)),N.up(Xt,Ce,Ue,se,ze)}}if(nt(me,"sea")>.05){for(let U=0;U<ei;U++)for(let[Dt,It]of[[38,80],[80,200],[200,420],[420,900]]){let jt=D+An*U/ei,ge=jt+An/ei;N.up(X(y,jt,Dt,-2.5-c),X(y,jt,It,-2.5-c),X(y,ge,It,-2.5-c),X(y,ge,Dt,-2.5-c),ie(W(Dt<50?"#58b3b4":Dt<120?"#2f93a8":"#1f7596"),.94+dn(P*ei+U,Dt)*.13))}if(ut()<.45){let U=Qt(y,D+ut()*An,170+ut()*260,-2.5-c,ut()*6),Dt=[yn(U,0,1.2,-2.5),yn(U,0,1.2,3),yn(U,0,8,0)],It=W("#f5f0e4");N.box(U,-1.1,1.1,0,1,-4,4,W(fi(["#b8433a","#2f5f8f","#e0a63a"],ut))),N.tri(Dt[0],Dt[1],Dt[2],It),N.tri(Dt[1],Dt[0],Dt[2],It)}}if(nt(me,"vr")&&(P%7+7)%7===3){let U=Qt(y,D+40,330,-2.5-c),Dt=W("#6e6157");for(let jt=0;jt<7;jt++){let ge=yn(U,(ut()-.5)*70,0,(ut()-.5)*60);tr(N,ge[0],ge[1],ge[2],16+ut()*12,6+ut()*4,Dt,ut)}su.temple(N,{...U,y:U.y+7},ut);let It={...yn(U,30,0,10)};N.box(U,24,34,0,14,-5,5,W("#9a8f82")),N.box(U,27,31,14,38,-2,2,W("#8e8070"));{let jt=yn(U,29,40,0);tr(N,...jt,2.2,2.6,W("#8e8070"),ut)}}if(nt(me,"lag")>.05){for(let U=0;U<ei;U+=2){let Dt=D+An*U/ei,It=Dt+An/ei*2;N.up(X(y,Dt,-230,-2.1-c),X(y,Dt,-34,-2.1-c),X(y,It,-34,-2.1-c),X(y,It,-230,-2.1-c),ie(W("#5d9a96"),.94+dn(P,U)*.12))}if(ut()<.35){let U=Qt(y,D+ut()*An,-80-ut()*50,-2.1-c,ut()*.6),Dt=W("#8a6a45");N.box(U,-2,2,0,1,-8,8,W("#4a3524")),N.box(U,-1.7,1.7,1,2.6,-5.5,6,Dt),N.gable(U,-2.1,2.1,2.6,1,-6,6.5,W("#b08d5c"),Dt)}}for(let U of Nt){let Dt=U[5],It=U[2],jt=U[3],ge=Math.max(U[0]-Dt,D),xe=Math.min(U[1]+Dt,K);if(xe<=ge)continue;if(It<20)for(let[Xt,Ce]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])N.up(X(y,ge,Xt,-It*.8),X(y,ge,Ce,-It*.8),X(y,xe,Ce,-It*.8),X(y,xe,Xt,-It*.8),ie(W("#3f86a0"),.95+dn(P,Xt)*.1));else{let Xt=(U[0]+U[1])/2,Ce=Math.min(16,(U[1]-U[0])*.16);for(let Ue=0;Ue<2;Ue++){let se=Math.max(ge,Xt-Ce+Ue*Ce),Ft=Math.min(xe,Xt+Ue*Ce);if(Ft>se)for(let[ee,ve]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])N.up(X(y,se,ee,-It+Math.max(Math.abs(ee),0)*.11+1.4),X(y,se,ve,-It+Math.abs(ve)*.11+1.4),X(y,Ft,ve,-It+Math.abs(ve)*.11+1.4),X(y,Ft,ee,-It+Math.abs(ee)*.11+1.4),ie(W("#6fa9b4"),.95+Ue*.06))}}if(c)continue;let mt=jt==="m"?4:30,Tt=Math.max(U[0]-mt,D),Vt=Math.min(U[1]+mt,K),at=W(jt==="a"?"#8f9aa4":"#6f7c8a"),ce=W("#bdb6a8");if(!(Vt<=Tt))if(jt==="v"){let Xt=(Ce,Ue,se,Ft,ee)=>{yt(N,y,Tt,Vt,[Ue,se],[Ue,Ft],ee),yt(N,y,Tt,Vt,[Ce,Ft],[Ce,se],ee),yt(N,y,Tt,Vt,[Ue,Ft],[Ce,Ft],ie(ee,1.08))};if(Xt(-3.6,-3.3,-1.1,.5,ce),Xt(8,8.3,-1.1,.5,ce),yt(N,y,Tt,Vt,[8,-.95],[-3.3,-.95],ie(ce,.8)),U[2]>50){yt(N,y,Tt,Vt,[8.3,-3.4],[8.3,-1.1],ce),yt(N,y,Tt,Vt,[-3.6,-1.1],[-3.6,-3.4],ce),yt(N,y,Tt,Vt,[-3.6,-3.4],[8.3,-3.4],ie(ce,.7));for(let Ce=Math.ceil((Tt-U[0])/40)*40+U[0];Ce<Vt;Ce+=40){let Ue=Jt(Ce,2,0);if(Ue>-6)continue;let se=Qt(y,Ce,2.35,0);for(let Ft=0;Ft<4;Ft++){let ee=Pt(Ue-2,-3.4,Ft/4),ve=Pt(Ue-2,-3.4,(Ft+1)/4),Le=3.6-Ft*.45;N.box(se,-Le,Le,ee,ve,-Le*.55,Le*.55,ce)}}}else for(let se=Math.floor((Tt-U[0])/16)*16+U[0];se<Vt;se+=16)for(let Ft=0;Ft<8;Ft++){let ee=se+16*Ft/8,ve=se+16*(Ft+1)/8;if(ee<Tt-.01||ee>=Vt)continue;let Le=_n=>{let li=hn((_n*16-8)/6.4,-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-li*li))},ze=Math.min(Jt(ee,0),Jt(ve,0))-2,ke=Ft===0||Ft===7,Je=ke?Math.min(ze,-4):Le(Ft/8),Ne=ke?Math.min(ze,-4):Le((Ft+1)/8),Qe=ie(W("#8d7f6d"),.92+dn(Math.round(ee),Ft)*.14);if(N.quad(X(y,ee,8.3,Je),X(y,ve,8.3,Ne),X(y,ve,8.3,-1.1),X(y,ee,8.3,-1.1),Qe),N.quad(X(y,ve,-3.6,Ne),X(y,ee,-3.6,Je),X(y,ee,-3.6,-1.1),X(y,ve,-3.6,-1.1),Qe),!ke)N.quad(X(y,ee,-3.6,Je),X(y,ve,-3.6,Ne),X(y,ve,8.3,Ne),X(y,ee,8.3,Je),ie(Qe,.75));else{let _n=Ft?ee:ve,li=Ft?1:-1,pn=[X(y,_n,-3.6,ze),X(y,_n,8.3,ze),X(y,_n,8.3,Le(Ft?Ft/8:1/8)),X(y,_n,-3.6,Le(Ft?Ft/8:1/8))];N.quad(...Ft?pn:pn.reverse(),ie(Qe,.8))}}}else{for(let Xt of[0,4.7])yt(N,y,Tt,Vt,[Xt+2,-2.6],[Xt+2,-.3],at),yt(N,y,Tt,Vt,[Xt-2,-.3],[Xt-2,-2.6],at),yt(N,y,Tt,Vt,[Xt-2,-2.6],[Xt+2,-2.6],at);for(let Xt of[-2.6,7.3])yt(N,y,Tt,Vt,[Xt+.06,.75],[Xt-.06,.75],W("#c7ced6")),yt(N,y,Tt,Vt,[Xt+.05,.65],[Xt+.05,.75],at),yt(N,y,Tt,Vt,[Xt-.05,.75],[Xt-.05,.65],at);if(jt==="m")for(let Xt of[U[0]+1,(U[0]+U[1])/2,U[1]-1])Xt>=D&&Xt<K&&N.box(Qt(y,Xt,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,W("#b9b2a4"));else if(jt==="r"||jt==="o")for(let Xt=Math.ceil(Tt/30)*30;Xt<Vt;Xt+=30)N.box(Qt(y,Xt,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,W("#b9b2a4"));else{let Xt=(U[0]+U[1])/2,Ce=(U[1]-U[0])*.36,Ue=se=>-4-(It-26)*Math.pow(Math.min(1,Math.abs(se-Xt)/Ce),2);for(let se=Math.max(D,Math.ceil((Xt-Ce)/10)*10);se<Math.min(K,Xt+Ce);se+=10)for(let Ft of[-3,7.7]){let ee=Math.min(se+10,Xt+Ce),ve=X(y,se,Ft,Ue(se)),Le=X(y,ee,Ft,Ue(ee)),ze=1.6,ke=_n=>[_n[0],_n[1]+ze,_n[2]],Je=_n=>[_n[0],_n[1]-ze,_n[2]],Ne=.9,Qe=(_n,li)=>[_n[0]+li,_n[1],_n[2]];N.quad(Qe(Je(ve),Ne),Qe(Je(Le),Ne),Qe(ke(Le),Ne),Qe(ke(ve),Ne),at),N.quad(Qe(Je(Le),-Ne),Qe(Je(ve),-Ne),Qe(ke(ve),-Ne),Qe(ke(Le),-Ne),at),N.up(Qe(ke(ve),-Ne),Qe(ke(ve),Ne),Qe(ke(Le),Ne),Qe(ke(Le),-Ne),ie(at,1.1)),N.quad(Qe(Je(ve),-Ne),Qe(Je(Le),-Ne),Qe(Je(Le),Ne),Qe(Je(ve),Ne),ie(at,.7))}for(let se=Math.ceil(Tt/30)*30;se<Vt;se+=30){let Ft=Math.abs(se-Xt)<Ce,ee=Ft?Ue(se):Jt(se,2,0)-2;if(ee<-3.5)for(let ve of[-3,7.7])N.box(Qt(y,se,ve,0),-.7,.7,ee,-2.6,-.7,.7,at);Ft&&ee<-6&&N.box(Qt(y,se,2.35,0),-5.3,5.3,ee-.5,ee+.5,-.5,.5,at)}}if(jt==="r"&&U[1]-U[0]>=160){let Xt=U[0]-5,Ce=U[1]+5,Ue=Math.max(Xt,D),se=Math.min(Ce,K),Ft=8.6;if(se>Ue)for(let ee of[-2.9,7.6])yt(N,y,Ue,se,[ee+.2,Ft],[ee-.2,Ft],at),yt(N,y,Ue,se,[ee+.2,Ft-.45],[ee+.2,Ft],at),yt(N,y,Ue,se,[ee-.2,Ft],[ee-.2,Ft-.45],at),yt(N,y,Ue,se,[ee-.2,Ft-.45],[ee+.2,Ft-.45],at);for(let ee=Xt,ve=0;ee<=Ce+.1;ee+=10,ve++)if(!(ee<D||ee>=K)){for(let Le of[-2.9,7.6])if(N.box(Qt(y,ee,Le,0),-.14,.14,-.6,Ft,-.16,.16,at),ee+10<=Ce+.1)for(let ze of[1,-1]){let ke=ve%2?[-.3,Ft-.2]:[Ft-.2,-.3],Je=X(y,ee,Le,ke[0]),Ne=X(y,ee+10,Le,ke[1]),Qe=.17,_n=[[Je[0],Je[1]-Qe,Je[2]],[Ne[0],Ne[1]-Qe,Ne[2]],[Ne[0],Ne[1]+Qe,Ne[2]],[Je[0],Je[1]+Qe,Je[2]]];N.quad(...ze>0?_n:_n.reverse(),at)}N.box(Qt(y,ee,2.35,0),-5.2,5.2,Ft-.5,Ft-.1,-.12,.12,at)}}else if(jt==="m")for(let Xt=Math.ceil(Tt/5)*5;Xt<Vt;Xt+=5)for(let Ce of[-2.6,7.3])N.box(Qt(y,Xt,Ce,0),-.05,.05,-.4,.75,-.05,.05,at)}}for(let U of go){let Dt=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let xe=1;xe<10;xe++){let mt=Math.PI*(1-xe/10);Dt.push([2.35+5.85*Math.cos(mt),3.8+5*Math.sin(mt)])}Dt.push([8.2,3.8],[8.2,1.4],[8.2,-1]);let It=Math.max(U[0],D),jt=Math.min(U[1],K),ge=new Ve;if(jt>It){let xe=Math.max(1,Math.ceil((jt-It)/6));for(let mt=0;mt<xe;mt++){let Tt=Pt(It,jt,mt/xe),Vt=Pt(It,jt,(mt+1)/xe),at=(Tt+Vt)/2,ce=Math.abs((at%24+24)%24-12)/12,Xt=Math.min(at-U[0],U[1]-at),Ce=Math.max(0,1-Xt/40);for(let Ue=0;Ue<Dt.length-1;Ue++){let se=Dt[Ue],Ft=Dt[Ue+1],ee=1-Math.abs((se[1]+Ft[1])/2-4.4)/6,ve=.16+.5*(1-ce)*Math.max(.25,ee)+Ce*.3;ge.quad(X(y,Tt,...se),X(y,Tt,...Ft),X(y,Vt,...Ft),X(y,Vt,...se),ie(si([.62,.55,.44],[.75,.8,.85],Ce),ve*(.94+.1*dn(Math.round(at),Ue))))}ge.up(X(y,Tt,-3.5,-.9),X(y,Tt,8.2,-.9),X(y,Vt,8.2,-.9),X(y,Vt,-3.5,-.9),ie([.4,.36,.3],.3+.4*(1-ce)+Ce*.4))}for(let[mt,Tt]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]])(mt<0?1:-1)>0?yt(ge,y,It,jt,[mt,Tt+.1],[mt,Tt],[.05,.05,.06]):yt(ge,y,It,jt,[mt,Tt],[mt,Tt+.1],[.05,.05,.06]);for(let mt=Math.ceil(It/24)*24;mt<jt;mt+=24)for(let[Tt,Vt]of[[-3.4,.14],[7.96,.14]])ge.box(Qt(y,mt,Tt,0),0,Vt,4.3,4.5,-.7,.7,[1,.9,.66]);y.g.add(new mn(de(ge.geo()),St))}for(let[xe,mt]of[[U[0],-1],[U[1],1]]){if(xe<D||xe>=K)continue;let Tt=se=>ie(W("#a2988a"),.9+dn(se,3)*.2),Vt=xe+mt*.35,at=(se,Ft,ee=Vt)=>X(y,ee,se,Ft),ce=(se,Ft)=>N.quad(...mt<0?se:[...se].reverse(),Ft),Xt=12.2;for(let se=0;se<Dt.length-1;se++){let Ft=Dt[se],ee=Dt[se+1];Math.abs(Ft[0]-ee[0])>.01&&ce([at(...Ft),at(...ee),at(ee[0],Xt),at(Ft[0],Xt)].map((ke,Je)=>ke),Tt(se));let ve=ke=>{let Je=ke[0]-2.35,Ne=Math.max(0,ke[1]-3.8),Qe=Math.hypot(Je,Ne)||1;return[ke[0]+Je/Qe*.9,ke[1]+Ne/Qe*.9]},Le=xe+mt*.6;ce([at(...Ft,Le),at(...ee,Le),at(...ve(ee),Le),at(...ve(Ft),Le)],ie(W("#c9c0b0"),se%2?1:.9));let ze=[at(...Ft,xe),at(...ee,xe),at(...ee,Le),at(...Ft,Le)];N.quad(...mt<0?ze:ze.reverse(),ie(W("#8d8474"),.8))}if(c)for(let se=0;se<7;se++)for(let Ft=0;Ft<6;Ft++){let ee=Pt(-14.5,18.5,Ft/6),ve=Pt(-14.5,18.5,(Ft+1)/6),Le=Pt(-2-c,-1.2,se/7),ze=Pt(-2-c,-1.2,(se+1)/7);ce([at(ee,Le),at(ve,Le),at(ve,ze),at(ee,ze)],Tt(Ft*5+se*3))}for(let[se,Ft]of[[-14.5,-3.5],[8.2,18.5]])for(let ee=-1.2;ee<Xt;ee+=1.675)for(let ve=0;ve<4;ve++)ce([at(Pt(se,Ft,ve/4),ee),at(Pt(se,Ft,(ve+1)/4),ee),at(Pt(se,Ft,(ve+1)/4),ee+1.675),at(Pt(se,Ft,ve/4),ee+1.675)],Tt(ve*7+Math.round(ee*9)));let Ce=Qt(y,xe,2.35,0),Ue=mt<0?[-.4,.9]:[-.9,.4];if(N.box(Ce,-17.2,16.6,Xt,Xt+.8,...mt<0?[-.6,.9]:[-.9,.6],W("#bdb4a4")),N.box(Ce,-14,14,Xt+.8,Xt+2.6,...mt<0?[-.1,.9]:[-.9,.1],W("#9a9082")),ce([at(-14.5,Xt+.7),at(18.5,Xt+.7),at(18.5,18),at(-14.5,18)].map((se,Ft)=>se),Pe),U[2]){let se=de(Ax(U[2],U[3]>=1?U[3].toFixed(1)+" km":Math.round(U[3]*1e3/10)*10+" m")),Ft=de(new os({map:se,emissive:"#ffffff",emissiveMap:se,emissiveIntensity:0})),ee=de(new Ni(9,1.5)),ve=new mn(ee,Ft),Le=X(y,xe+mt*.72,2.35,10.95);lt.push(Ft),ve.position.set(...Le),ve.rotation.y=-Math.atan2(Ce.rz,Ce.rx)+(mt<0?0:Math.PI),y.g.add(ve)}}}for(let U of I){if(U<D||U>=K)continue;let Dt=W("#4b4b50"),It=mt=>Jt(U,mt)+.08,jt=[-260,-170,-100,-60,-30,-14,-6.4];for(let mt=0;mt<jt.length-1;mt++)N.up(X(y,U-3.2,jt[mt],It(jt[mt])),X(y,U-3.2,jt[mt+1],It(jt[mt+1])),X(y,U+3.2,jt[mt+1],It(jt[mt+1])),X(y,U+3.2,jt[mt],It(jt[mt])),Dt);let ge=[11.2,18,30,60,100,170,260];for(let mt=0;mt<(nt(ot(U),"sea")>.3?1:ge.length-1);mt++)N.up(X(y,U-3.2,ge[mt],It(ge[mt])),X(y,U-3.2,ge[mt+1],It(ge[mt+1])),X(y,U+3.2,ge[mt+1],It(ge[mt+1])),X(y,U+3.2,ge[mt],It(ge[mt])),Dt);for(let[mt,Tt,Vt,at]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])N.up(X(y,U-3.2,mt,Vt),X(y,U-3.2,Tt,at),X(y,U+3.2,Tt,at),X(y,U+3.2,mt,Vt),W("#5a5752"));for(let[mt,Tt]of[[-5.2,1],[10,-1]]){let Vt=Qt(y,U,mt,-.8);N.box(Vt,-.25,.25,0,1.2,Tt*4-.25,Tt*4+.25,W("#d8d4c8"));for(let at=0;at<8;at++)N.box(Vt,-.05,.05,1,1.12,Tt*4-(Tt>0?(at+1)*1.02:-at*1.02),Tt*4-(Tt>0?at*1.02:-(at+1)*1.02),W(at%2?"#f4f2ec":"#c62828"));N.box(Vt,-.06,.06,0,3,Tt*-4.6-.06,Tt*-4.6+.06,Ae);for(let at of[-.3,.3])N.box(Vt,-.16,.16,2.5,2.8,Tt*-4.6+at-.14,Tt*-4.6+at+.14,W("#e8382c"))}let xe=Qt(y,U+9,-11,-.9);N.box(xe,-1.8,1.8,0,2.9,-1.8,1.8,W("#e8dfc8")),N.gable(xe,-2.2,2.2,2.9,1.1,-2.2,2.2,W("#9a4a2a"),W("#e8dfc8")),Tc(Ut,xe,1.84,1,1.1,2.1,-1.2,-.1,1),pa(N,Qt(y,U+5.5,-7.6,-.85),ut);for(let[mt,Tt]of nt(ot(U),"sea")>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let Vt=mt;for(let at=0,ce=2+ut()*3|0;at<ce;at++){let Xt=Vt+Tt*2.4,Ce=Qt(y,U+(Tt<0?1.5:-1.5),Xt,It(Xt),Tt<0?0:Math.PI);wd(N,Ce,ut),Vt+=Tt*7}for(let at=0;at<3;at++)pa(N,Qt(y,U+(ut()-.5)*5,mt+Tt*(ut()*1.2-.8),It(mt)-.05,ut()*6),ut)}}if(!c){let U=[],Dt=[],It=[],ge=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(let Tt of[0,4.7])for(let Vt=0;Vt<8;Vt++){let at=D+An*Vt/8,ce=at+An/8;for(let Xt=0;Xt<3;Xt++){let Ce=ge[Xt],Ue=ge[Xt+1];for(let[se,Ft]of[[at,Ce],[at,Ue],[ce,Ue],[at,Ce],[ce,Ue],[ce,Ce]])U.push(...X(y,se,Tt+Ft[0],Ft[1])),Dt.push(Xt===0?-.5:Xt===2?.5:0,Xt===1?1:.86,0),It.push(Ft[2],(se-D)/2.4)}}let xe=de(new Fn);xe.setAttribute("position",new ln(U,3)),xe.setAttribute("normal",new ln(Dt,3)),xe.setAttribute("uv",new ln(It,2));let mt=new mn(xe,tt);mt.receiveShadow=!0,y.g.add(mt)}let xo=W("#9aa0a6"),ji=W("#6e5a4a"),Ri=W("#8d959e"),Ic=W("#7a3b2c");for(let U of[-.84,.84,3.86,5.54])yt(N,y,D,K,[U+.04,0],[U-.04,0],xo),yt(N,y,D,K,[U+.04,-.17],[U+.04,0],ji),yt(N,y,D,K,[U-.04,0],[U-.04,-.17],ji);for(let U of[D+30,D+90]){if(C(U,3)||c&&qt.some(It=>Math.abs(It.s-U)<l+4))continue;let Dt=qt.some(It=>Math.abs(It.s-U)<l+8);for(let[It,jt]of[[Dt?-9.3:-3.3,0],[Dt?13.6:8,4.7]]){let ge=Qt(y,U,It,0),xe=Math.sign(jt-It),mt=Math.abs(jt-It),Tt=(Vt,at)=>N.box(ge,xe>0?.1:-mt-.2,xe>0?mt+.2:-.1,Vt,Vt+at,-.04,.04,Ri);N.box(ge,-.13,.13,-1.4,7.9,-.13,.13,Ri),Tt(7.05,.08),Tt(5.85,.06),N.box(ge,xe>0?.2:-.65,xe>0?.65:-.2,6.94,7.24,-.09,.09,Ic)}}for(let U of[0,4.7])for(let Dt of[D+30,D+90])for(let It=0;It<6;It++){let jt=It/6,ge=(It+1)/6,xe=Dt+60*jt,mt=Dt+60*ge,Tt=at=>7.1-4*at*(1-at)*1.05,Vt=(jt+ge)/2;Rt.push(...X(y,xe,U,Tt(jt)),...X(y,mt,U,Tt(ge)),...X(y,xe,U,5.53),...X(y,mt,U,5.53),...X(y,(xe+mt)/2,U,Tt(Vt)),...X(y,(xe+mt)/2,U,5.53))}if(c){let U=W("#cfcabf"),Dt=ie(U,.72),It=-.9-c,jt=W("#45454b"),ge=mt=>ht(mt)>.02;yt(N,y,D,K,[7.9,-.28],[-3.2,-.28],ie(U,.8));for(let[mt,Tt,Vt,at]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]])yt(N,y,D,K,[Tt,Vt],[Tt,at],U),yt(N,y,D,K,[mt,at],[mt,Vt],U),yt(N,y,D,K,[Tt,at],[mt,at],ie(U,1.07));yt(N,y,D,K,[8.2,-1.45],[8.2,-1.1],U),yt(N,y,D,K,[-3.5,-1.1],[-3.5,-1.45],U),yt(N,y,D,K,[5,-3.1],[8.2,-1.45],Dt),yt(N,y,D,K,[-3.5,-1.45],[-.3,-3.1],Dt),yt(N,y,D,K,[-.3,-3.1],[5,-3.1],ie(Dt,.85));for(let mt of[-.84,.84,3.86,5.54])for(let Tt=D;Tt<K;Tt+=3)N.box(Qt(y,Tt+1.5,mt,0),-.3,.3,-.3,-.16,-1.05,1.05,ie(U,.7));for(let mt=Math.ceil(D/30)*30;mt<K;mt+=30){let Tt=Qt(y,mt,2.35,0),Vt=ge(mt)?Jt(mt,2.35)-2:It-.4;for(let at=0;at<2;at++){let ce=at?.85:1.25,Xt=at?1.45:1.1;N.box(Tt,-Xt,Xt,Vt,-4.5,-ce,ce,U)}for(let at=0;at<3;at++){let ce=1.7+at*.85;N.box(Tt,-ce,ce,-4.5+at*.48,-4.02+at*.48,-1.25,1.25,ie(U,.97+at*.03))}N.box(Tt,-1.15,1.15,It,It+1.1,-1.35,1.35,W("#e5c33c"))}let xe=(mt,Tt,Vt,at)=>yt(N,y,D,K,[Tt,It+Vt],[mt,It+Vt],at,15);if(a)!C(D+An/2,40)&&ht(D+An/2)<.02&&ht(D)<.02&&ht(K)<.02&&xe(-9.2,-5.4,.1,W("#a3967c"));else{for(let[mt,Tt]of[[-9.6,.6],[4.1,14.3]])xe(mt,Tt,.1,jt);xe(.6,4.1,.3,W("#8f9a6a"));for(let mt of[.6,4.1])yt(N,y,D,K,mt<2?[mt,It+.3]:[mt,It+.1],mt<2?[mt,It+.1]:[mt,It+.3],W("#d9d4c6"),15);for(let[mt,Tt]of[[-12.6,-9.6],[14.3,17.3]]){xe(mt,Tt,.26,W("#b9b1a1"));let Vt=mt<0?Tt:mt;yt(N,y,D,K,mt<0?[Vt,It+.1]:[Vt,It+.26],mt<0?[Vt,It+.26]:[Vt,It+.1],W("#d9d4c6"),15)}for(let mt=Math.ceil(D/8)*8;mt<K;mt+=8)for(let Tt of[-6.2,-2.8,7.5,10.9])N.up(X(y,mt,Tt-.08,It+.13),X(y,mt,Tt+.08,It+.13),X(y,mt+3,Tt+.08,It+.13),X(y,mt+3,Tt-.08,It+.13),W("#ece8da"));for(let[mt,Tt]of[[-11.2,1],[15.9,-1]])for(let Vt=Math.ceil(D/40)*40;Vt<K;Vt+=40){let at=Qt(y,Vt+10,mt,It+.2);N.box(at,-.08,.08,0,7,-.08,.08,W("#7d858e")),N.box(at,Tt>0?0:-2.4,Tt>0?2.4:0,6.9,7.02,-.05,.05,W("#7d858e")),Ut.box(at,Tt>0?1.5:-2.5,Tt>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]),Wt.push(...X(y,Vt+10,mt+Tt*2,It+7))}for(let mt=0;mt<(e.saver?2:6);mt++){let Tt=ut()<.5?-10.2-ut()*2:14.8+ut()*2;pa(N,Qt(y,D+ut()*An,Tt,It+.26,ut()*6.28),ut)}}for(let mt of ue){let Tt=mt.s-l,Vt=mt.s+l,at=Math.max(Tt,D),ce=Math.min(Vt,K),Xt=W("#d3cfc6"),Ce=W("#aab0b7"),Ue=W(a?a.line:(h&&h.c||["#2A7AD0"])[0]),se=W("#e9ecef"),Ft=W("#c9d0d6"),ee=W("#8a929b");if(ce>at){for(let[Le,ze,ke]of[[-9.2,-1.78,1],[6.48,13.9,0]]){yt(N,y,at,ce,[ze,.82],[Le,.82],Xt),yt(N,y,at,ce,[ze,-1.2],[ze,.82],Ce),yt(N,y,at,ce,[Le,.82],[Le,-1.2],Ce);let Je=ke?ze-.75:Le+.6;yt(N,y,at,ce,[Je+.18,.835],[Je,.835],W("#f2c230"));let Ne=ke?Le:ze,Qe=ke?-1:1,_n=(pn,ps,yo)=>{yt(N,y,at,ce,[Ne+.07,pn],[Ne+.07,ps],yo),yt(N,y,at,ce,[Ne-.07,ps],[Ne-.07,pn],yo)};_n(.82,1.9,se),_n(1.9,2.1,Ue),_n(4.5,4.75,Ue),yt(Ut,y,at,ce,[Ne+.03,2.1],[Ne+.03,4.5],[.5,.62,.7]),yt(Ut,y,at,ce,[Ne-.03,4.5],[Ne-.03,2.1],[.5,.62,.7]);let li=[];for(let pn=0;pn<=7;pn++){let ps=pn/7;li.push([ke?Pt(Ne-1.1,.2,ps):Pt(4.5,Ne+1.1,ps),ke?4.55+4.3*Math.sin(ps*1.45):4.55+4.3*Math.sin((1-ps)*1.45)])}for(let pn=0;pn<7;pn++)yt(N,y,at,ce,li[pn+1],li[pn],ie(se,.94+pn%2*.04)),yt(N,y,at,ce,[li[pn][0],li[pn][1]-.14],[li[pn+1][0],li[pn+1][1]-.14],ie(Ft,.9));for(let pn=Math.ceil(at/12)*12;pn<ce;pn+=12){let ps=Qt(y,pn,Ne,0);N.box(ps,-.14,.14,-1.2,4.8,-.14,.14,ee);for(let Sa=0;Sa<7;Sa++){let _u=li[Sa],vu=li[Sa+1],Ii=X(y,pn,_u[0],_u[1]-.4),Pi=X(y,pn,vu[0],vu[1]-.4),Ds=.07;N.quad([Ii[0],Ii[1],Ii[2]+Ds],[Pi[0],Pi[1],Pi[2]+Ds],[Pi[0],Pi[1]+.3,Pi[2]+Ds],[Ii[0],Ii[1]+.3,Ii[2]+Ds],ee),N.quad([Pi[0],Pi[1],Pi[2]-Ds],[Ii[0],Ii[1],Ii[2]-Ds],[Ii[0],Ii[1]+.3,Ii[2]-Ds],[Pi[0],Pi[1]+.3,Pi[2]-Ds],ee)}let yo=ke?Ne+3:Ne-3;Ut.box(Qt(y,pn+4,yo,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]),Wt.push(...X(y,pn+4,yo,5.5)),Math.round(pn/12)%3===1&&N.box(Qt(y,pn+6,ke?Ne+1.1:Ne-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,Ue)}}yt(N,y,at,ce,[13.9,-5.6],[13.9,-1.2],Xt),yt(N,y,at,ce,[-9.2,-1.2],[-9.2,-5.6],Xt),yt(N,y,at,ce,[-9.2,-5.6],[13.9,-5.6],ie(Xt,.6)),yt(N,y,at,ce,[13.97,-1.6],[13.97,-1.2],Ue),yt(N,y,at,ce,[-9.27,-1.2],[-9.27,-1.6],Ue);for(let[Le,ze]of[[-9.2,-1],[13.9,1]]){for(let ke=Math.ceil(at/5)*5;ke<ce-4;ke+=5){let Je=X(y,ke+.4,Le+ze*.04,-4.7),Ne=X(y,ke+4.4,Le+ze*.04,-4.7),Qe=[Je,Ne,[Ne[0],-2.1,Ne[2]],[Je[0],-2.1,Je[2]]];Ut.quad(...ze>0?Qe:Qe.reverse(),[.86,.8,.62])}for(let ke=Math.ceil(at/24)*24;ke<ce;ke+=24)N.box(Qt(y,ke,Le-ze*1.1,0),-.55,.55,It,-5.6,-.55,.55,U)}let ve=Math.round((ce-at)/5*(e.saver?.5:1));for(let Le=0;Le<ve;Le++){let ze=at+ut()*(ce-at),ke=ut()<.65?-7-ut()*1.8:8.2+ut()*5;pa(N,Qt(y,ze,ke,.82,ut()*6.28),ut)}}for(let[ve,Le]of[[Tt,-1],[Vt,1]])if(ve>=D&&ve<K){let ze=Qt(y,ve,2.35,0);for(let[ke,Je]of[[-11.55,-4.2],[4.2,11.55]])N.box(ze,ke,Je,-5.6,.82,-.12,.12,Xt);N.box(ze,-11.55,11.55,-5.6,-3.1,-.12,.12,Xt)}for(let[ve,Le]of[[-9.2,-1],[13.9,1]])for(let ze=0;ze<12;ze++){let ke=mt.s-10-ze*1.5;if(ke<D||ke>=K)continue;let Je=Pt(-4.6,It,ze/12),Ne=Qt(y,ke,ve+Le*1.5,0);N.box(Ne,-1.3,1.3,Je-.7,Je,-.8,.8,Ce);for(let Qe of[-1.3,1.3])N.box(Ne,Qe-.05,Qe+.05,Je,Je+1.1,-.8,.8,Ue);ze%3===0&&N.box(Ne,-1.5,1.5,Je+2.6,Je+2.75,-2.4,2.4,se)}}}for(let U of ue){if(!c){let It=Math.max(U.s-l,D),jt=Math.min(U.s+l,K);if(jt>It){let ge=W("#c9c2b4"),xe=W("#9d968a"),mt=W("#5b7f9d"),Tt=W("#dfe6ea");for(let[at,ce,Xt]of[[-9.8,-1.78,1],[6.48,14.2,0]]){yt(N,y,It,jt,[ce,.82],[at,.82],ge),yt(N,y,It,jt,[ce,-1],[ce,.82],xe),yt(N,y,It,jt,[at,.82],[at,-1],xe);{let ve=Xt?ce-.75:at+.6;yt(N,y,It,jt,[ve+.16,.835],[ve,.835],W("#f2c230"))}let Ce=Xt?at-.4:at+.75,Ue=Xt?ce-.75:ce+.4,se=(Ce+Ue)/2,Ft=Math.max(It,U.s-95),ee=Math.min(jt,U.s+95);ee>Ft&&(yt(N,y,Ft,ee,[Ue,4.75],[se,5.25],mt),yt(N,y,Ft,ee,[se,5.25],[Ce,4.75],mt),yt(N,y,Ft,ee,[se,5.13],[Ue,4.63],Tt),yt(N,y,Ft,ee,[Ce,4.63],[se,5.13],Tt),yt(N,y,Ft,ee,[Ue+.01,4.5],[Ue+.01,4.78],Tt),yt(N,y,Ft,ee,[Ce-.01,4.78],[Ce-.01,4.5],Tt));for(let ve=Math.ceil(It/15)*15;ve<jt;ve+=15)if(Math.abs(ve-U.s)<96){let Le=Qt(y,ve,se,.82);N.box(Le,-.14,.14,0,4.3,-.14,.14,Tt),N.box(Le,-2.6,2.6,3.75,3.87,-.06,.06,Tt),Ut.box(Le,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]),Wt.push(...X(y,ve,se-1.3,4.3)),Math.round(ve/15)%2&&N.box(Qt(y,ve+6,se,.82),-.35,.35,.05,.5,-1.2,1.2,W("#3f6f8f"))}else if(!Xt||ve<U.s||ve>U.s+120){let Le=Qt(y,ve,(at+ce)/2,.82);N.box(Le,-.07,.07,0,4.6,-.07,.07,Ri),Ut.box(Le,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]),Wt.push(...X(y,ve,(at+ce)/2,5.2))}}let Vt=Math.round((jt-It)/5*(e.saver?.5:1));for(let at=0;at<Vt;at++){let ce=It+ut()*(jt-It),Xt=ut()<.72?-3.1-ut()*5:7.9+ut()*5;(Xt>0||ce<U.s+84)&&pa(N,Qt(y,ce,Xt<0?Math.min(Xt,-7.2):Xt,.82,ut()*6.28),ut)}}if(U.s>=D&&U.s<K){let ge=zt===fs.city,xe=Qt(y,U.s-18,-17.5,-.9),mt=W(ge?"#e9d9b8":"#f0e4c8"),Tt=ge?11:6,Vt=ge?34:20;N.box(xe,-5.5,5.5,0,Tt,-Vt,Vt,mt),N.gable(xe,-6.4,6.4,Tt,3,-Vt-1,Vt+1,W("#a6492f"),mt),N.box(xe,5.5,6.6,Tt*.45,Tt*.45+.3,-Vt,Vt,W("#5b7f9d"));for(let at=-Vt+2;at<Vt-2;at+=4)for(let ce=1.2;ce<Tt-1.5;ce+=3.6)Tc(Ut,xe,5.54,1,ce,ce+1.9,at,at+1.7,ut()<.8?1:.3)}}let Dt=(c?[[U.s-34,-8.7,1],[U.s-34,13.4,-1],[U.s+20,-8.7,1],[U.s+20,13.4,-1]]:[[U.s-88,-8.9,1],[U.s-88,13.4,-1],[U.s-20,13.4,-1],[U.s+46,-8.9,1],[U.s+46,13.4,-1],[U.s-122,-5.8,0],[U.s+126,-5.8,0]]).filter(It=>It[0]>=D&&It[0]<K);if(Dt.length){let It=de(Tx(U.en,U.mr)),jt=de(new os({map:It,emissive:"#ffffff",emissiveMap:It,emissiveIntensity:0})),ge=de(new Ni(4.6,1.44));lt.push(jt);for(let[xe,mt,Tt]of Dt){let Vt=Qt(y,xe,mt,.82);for(let at of[0,Math.PI]){let ce=new mn(ge,jt);ce.rotation.y=Tt*Math.PI/2-Math.atan2(Vt.rz,Vt.rx)+at,ce.position.set(Vt.x+Math.sin(ce.rotation.y)*.02,2.95,Vt.z+Math.cos(ce.rotation.y)*.02),y.g.add(ce)}for(let at of[-2.1,2.1])Tt?N.box(Vt,-.06,.06,0,2.8,at-.06,at+.06,Ri):N.box(Vt,at-.06,at+.06,0,2.8,-.16,-.05,Ri)}}}let _o=nt(me,"sea")>.1,vo=(U,Dt,It)=>ht(U)>.02&&!(Math.abs(Dt)>40&&ct.some(jt=>jt[2]>20&&Math.abs(U-(jt[0]+jt[1])/2)>26))||Et.some(jt=>Math.abs(jt-U)<9+It)||zt.lag&&Dt<-32&&Dt>-190||Dt>-34-It&&Dt<20+It&&ue.some(jt=>Math.abs(jt.s-U)<l+25)?!1:Dt<-33-It||Dt>14.5+It,rr=(U,Dt)=>{for(let It=0;It<6;It++){let jt=D+ut()*An,ge=ut(),xe=ut()<.5?-(33.1+U+ge*ge*Dt):14.6+U+ge*ge*(_o?16:Dt);if(vo(jt,xe,U))return[jt,xe]}return null},ba=Math.round(nt(me,"tr")*f*(ue.length?.7:1));for(let U=0;U<ba;U++){let Dt=rr(1.5,zt.tr>100?330:260);if(Dt){let It=Jt(...Dt);if(zt.sn&&It>zt.sn*.8)continue;xx(N,...X(y,Dt[0],Dt[1],It-.15),zt,ut()<zt.palm,ut,Math.abs(Dt[1])>90)}}for(let U=0;U<26*f;U++){let Dt=rr(0,50);Dt&&_x(N,...X(y,Dt[0],Dt[1],Jt(...Dt)-.1),zt,ut)}for(let U=0;U<70*f;U++){let Dt=D+ut()*An,It=ut()<.75?-6.6-ut()*24:11.4+ut()*5;if(ht(Dt)>.02||C(Dt,1)||Et.some(Vt=>Math.abs(Vt-Dt)<5)||ue.some(Vt=>Math.abs(Vt.s-Dt)<l+25))continue;let[jt,ge,xe]=X(y,Dt,It,Jt(Dt,It)-.05),mt=ie(W(fi(zt.lf,ut)),1+ut()*.5),Tt=.3+ut()*.5;for(let Vt=0;Vt<3;Vt++){let at=ut()*6.28,ce=Math.cos(at)*.35,Xt=Math.sin(at)*.35,Ce=[jt+ce*1.4,ge+Tt,xe+Xt*1.4];N.tri([jt-Xt*.4,ge,xe+ce*.4],[jt+Xt*.4,ge,xe-ce*.4],Ce,mt,[0,1,0]),N.tri([jt+Xt*.4,ge,xe-ce*.4],[jt-Xt*.4,ge,xe+ce*.4],Ce,mt,[0,1,0])}}for(let U=0,Dt=zt.hs*(.5+ut());U<Dt;U++){let It=rr(6,120);It&&bx(N,Ut,Qt(y,It[0],It[1],Jt(...It),(ut()-.5)*.9+(ut()<.5?0:1.57)),ut)}for(let[U,Dt,It]of zt.ex||[])for(let jt=0,ge=Dt*(.4+1.2*ut())+ut()|0;jt<ge;jt++){let xe=U==="turbine",mt=rr(U==="rock"||U==="cow"||U==="camel"?1:U==="gopuram"||U==="dome"?14:xe?120:9,xe?240:U==="cow"?28:U==="rock"?70:60);if(!mt)continue;let Tt=Jt(...mt);Math.abs(Tt-Jt(mt[0],mt[1]+3))>2.4&&U!=="rock"||su[U](N,Qt(y,mt[0],mt[1],Tt,xe?(ut()-.5)*.5:U==="cow"||U==="camel"||U==="rock"?ut()*6.28:ut()<.5?0:1.57),ut,It)}for(let U of k)U[0]>=D&&U[0]<K&&su[U[2]](N,Qt(y,U[0],U[1],Jt(U[0],U[1])-1),ut);if(ut()<nt(me,"wf")&&!ue.length){let U=D+20+ut()*80;if(!ht(U)&&!C(U,40)){let Dt=[200,170,145,120,100,86,74,62,52,42,34],It=Jt(U,200),jt=1.6+ut()*1.6;for(let ge=0;ge<Dt.length-1;ge++){let xe=Jt(U,Dt[ge])+.5,mt=Jt(U,Dt[ge+1])+.5;xe-mt>1.5&&N.up(X(y,U-jt,Dt[ge],xe),X(y,U+jt,Dt[ge],xe),X(y,U+jt*1.2,Dt[ge+1],mt),X(y,U-jt*1.2,Dt[ge+1],mt),ie([.86,.93,.97],.9+ut()*.12))}}}for(let U=0;U<zt.tw*(e.saver?.5:1);U++){let Dt=rr(12,260);Dt&&Sx(N,Ut,Qt(y,Dt[0],Dt[1],Jt(...Dt),(ut()-.5)*.3),ut)}if(zt===fs.city&&!c&&!ue.length&&!Nt.some(U=>U[1]+80>D&&U[0]-80<K))for(let U of[-31,13.2]){let Dt=W("#b3a994");yt(N,y,D,K,[U+.12,-1],[U+.12,1.1],Dt,30),yt(N,y,D,K,[U-.12,1.1],[U-.12,-1],Dt,30),yt(N,y,D,K,[U+.12,1.1],[U-.12,1.1],ie(Dt,1.1),30)}{let U=new mn(de(N.geo()),O);U.castShadow=U.receiveShadow=!0,y.g.add(U)}Ut.empty||y.g.add(new mn(de(Ut.geo()),V));let Dn=(U,Dt,It)=>{let jt=de(new Fn);jt.setAttribute("position",new ln(U,3)),y.g.add(new Dt(jt,It))};Dn(Rt,Vo,Y),Wt.length&&!e.saver&&Dn(Wt,Zr,H),g.add(y.g),Gt.set(P,y)}function M(P){g.remove(P.g);for(let y of P.own){y.dispose();let D=lt.indexOf(y);D>=0&&lt.splice(D,1)}Gt.delete(P.i)}function et(P,y){let D=Math.floor((P-m)/An),K=Math.floor((P+u)/An),N=Math.floor(P/An);for(let Ut of[...Gt.values()])(Ut.i<D-1||Ut.i>K+1)&&M(Ut);for(let Ut=0,Rt=0;Ut<=K-N&&Rt<y;Ut++)for(let Wt of Ut?[N+Ut,N-Ut]:[N])Wt>=D&&Wt<=K&&!Gt.has(Wt)&&Rt<y&&(R(Wt),Rt++)}let wt=i.rake||null,At=h?h.L:0,Kt=h?h.n:wt?wt.cars.length+1:8,Ht=h?Kt*At+(Kt-1)*ii:wt?us+nu-ii+(Kt-1)*(Zn+ii)+(wt.rear?nu+us:0):Kt*Cs+(Kt-1)*lo,Ct=wt||h?js:1.1,Lt=h?1.9:wt?{hood:3.5,dual:2.25}[wt.eng.k]||2.45:kn?Wn+Ti*.2:1.7,re=[],z=[],_t=P=>(z.push(P),P),bt=!e.saver,oe=[],ne=[],le=new Vs({vertexColors:!0,roughness:.6,metalness:.2}),Ie=wt||h?[1,1,1]:Ec(i.livery)(1-.285),Ye=Ie[0]*.3+Ie[1]*.59+Ie[2]*.11,te=!wt&&!h&&(a?!!a.text:i.livery.wy2==null&&1-i.livery.wy-i.livery.wh>.36),De=new Vs({map:wt?_t(gx(wt.name)):te?_t(Rx(Ye>.35?"#10204a":"#f6f8fb",a&&a.text)):null,transparent:!0,depthWrite:!1,roughness:.5});if(h)Xe();else if(wt)_e();else{let P=Rt=>{let Wt=(ut,me,zt)=>ut.empty?null:[_t(ut.geo()),me,zt];return{m:[Wt(Rt.body,A,1),Wt(Rt.det,A,0),Wt(Rt.gls,j,0),Wt(Rt.glow,B,-1),Rt.led.length?[_t(tu(Rt.led,.024)),G,-1]:null,te&&Rt.name.length?[_t(tu([1,-1].map(ut=>[ut,Rt.name[0][0],Rt.name[0][1],Wn+.24*Ti,Wn+.33*Ti]),.012)),De,-1]:null].filter(Boolean),r:_t(Rt.doorR.geo()),l:_t(Rt.doorL.geo()),h:Rt.lamp.empty?null:_t(Rt.lamp.geo()),t:Rt.tail.empty?null:_t(Rt.tail.geo()),bg:Rt.bg,dz:Rt.dz}},y=P(yd(i.livery,!0,bt)),D=P(yd(i.livery,!1,bt)),K=_t(eu().geo()),N=_t(hx(bt).geo()),Ut=_t(new Ni(3.2,Cs-2));Ut.rotateX(-Math.PI/2);for(let Rt=0;Rt<Kt;Rt++){let Wt=Rt===Kt-1,ut=Rt===0||Wt?y:D,me=new ci,zt=new ci,ue=(Pe,Fe,nn)=>{let In=new mn(Pe,Fe);return In.castShadow=nn>0,In.receiveShadow=nn>=0,zt.add(In),In};for(let Pe of ut.m)ue(...Pe);let de=ue(ut.r,A,1),pe=ue(ut.l,A,1);if(ut.h&&ue(ut.h,Rt?Bt:st,-1),ut.t&&ue(ut.t,Rt?Bt:xt,-1),(Rt===2||Rt===5)&&ue(K,A,1),Wt&&(zt.rotation.y=Math.PI),me.add(zt),!Wt){let Pe=new mn(N,A);Pe.castShadow=Pe.receiveShadow=!0,Pe.position.z=Cs/2+lo/2,me.add(Pe)}for(let Pe of[-3.5,3.5]){let Fe=new mn(Ut,rt);Fe.position.set(Pe,-.12,0),me.add(Fe)}g.add(me);let ye={g:me,d:Wt?de:pe,off:Ht/2-Cs/2-Rt*(Cs+lo)};re.push(ye);for(let Pe of ut.bg)oe.push({c:ye,z:Wt?-Pe:Pe,ax:[-Zi,Zi],k:1});for(let Pe of ut.dz)ne.push(ye.off-(Wt?-Pe:Pe))}}function Xe(){let P=h,y={},D=_t(Md(bt).geo()),K=_t(eu("#8a3a30").geo()),N=_t(new Ni(3.2,At-2)),Ut=Kt-1;N.rotateX(-Math.PI/2);for(let Rt=0;Rt<Kt;Rt++){let Wt=Rt===0?-1:Rt===Ut?1:0,ut=P.dz?!1:P.me?Rt===1||Kt>3&&Rt===Kt-2:Rt%3===1,me=Wt+"|"+(ut?1:0)+"|"+(Wt?0:Rt%2),zt=new ci,ue=(ye,Pe,Fe)=>{let nn=new mn(ye,Pe);return nn.castShadow=Fe>0,nn.receiveShadow=Fe>=0,zt.add(nn),nn},de=y[me]||(y[me]=(()=>{let ye=dx(P,Wt,bt,ut,Rt+2),Pe=Fe=>Fe.empty?null:_t(Fe.geo());return{...ye,G:[[Pe(ye.body),A,1],[Pe(ye.det),A,0],[Pe(ye.gls),j,0],[Pe(ye.glow),B,-1],[Pe(ye.lamp),Wt<0?st:xt,-1],[Pe(ye.tail),Wt>0?Bt:xt,-1]].filter(Fe=>Fe[0]),A:Pe(ye.lA),B2:Pe(ye.lB)}})());for(let ye of de.G)ue(...ye);if(de.ledP){let ye=new Fn,Pe=[];for(let Fe of[0,1,2,0,2,3])Pe.push(...de.ledP[Fe]);ye.setAttribute("position",new ln(Pe,3)),ye.setAttribute("uv",new ln([0,0,1,0,1,1,0,0,1,1,0,1],2)),ue(_t(ye),G,-1)}ut&&ue(K,A,1),Rt<Ut&&(ue(D,A,1).position.z=At/2+ii/2);for(let ye of[-3.5,3.5])ue(N,rt,-1).position.set(ye,-.12,0);let pe={g:zt,off:Ht/2-At/2-Rt*(At+ii),sl:de.A?[ue(de.A,A,0),ue(de.B2,A,0)]:null};g.add(zt),re.push(pe);for(let ye of de.bg)oe.push({c:pe,z:ye,ax:[-Zi,Zi],k:1});for(let ye of de.DC)ne.push(pe.off-ye)}}function _e(){let P={},y=_t(new Ni(3.2,Zn-2)),D=_t(Md(bt).geo()),K=(Wt,ut,me,zt)=>{let ue=new mn(ut,me);return ue.castShadow=zt>0,ue.receiveShadow=zt>=0,Wt.add(ue),ue},N=(Wt,ut,me)=>{for(let[zt,ue,de]of me)if(zt&&!zt.empty){let pe=ut+me.indexOf(me.find(ye=>ye[0]===zt));K(Wt,P[pe]||(P[pe]=_t(zt.geo())),ue,de)}};y.rotateX(-Math.PI/2);let Ut=px(wt.eng,bt);for(let Wt of wt.rear?[0,1]:[0]){let ut=new ci,me=ut;if(Wt&&(ut.rotation.y=Math.PI),N(me,"e",[[Ut.body,A,1],[Ut.det,A,1],[Ut.gls,j,0],[Ut.lamp,Wt?xt:st,-1],[Ut.tail,Wt?Bt:xt,-1],[Ut.lampB,xt,-1]]),Ut.elec){let de=_t(eu("#b8362a").geo()),pe=K(me,de,A,1);pe.position.z=us/2-4.2;{let ye=new Ve,Pe=W("#b8362a"),Fe=_i+Ks;ye.box($t,-.75,.75,Fe-.05,Fe+.2,-.9,.9,Pe);for(let nn of[-.45,.45])ye.box($t,nn-.05,nn+.05,Fe+.24,Fe+.32,-.8,.75,Pe),ye.box($t,nn-.03,nn+.03,Fe+.34,Fe+.4,-.75,.4,Pe);for(let nn of[-.15,.15])ye.box($t,-.9,.9,Fe+.42,Fe+.48,nn-.05,nn+.05,Pe);K(me,_t(ye.geo()),A,1).position.z=-us/2+4.2}}let zt=new ci;zt.add(ut),g.add(zt);let ue={g:zt,off:Wt?us/2-Ht/2:Ht/2-us/2,h:8};re.push(ue);for(let de of Ut.bg)oe.push({c:ue,z:de,ax:[-co,0,co],k:au/Qs,e:1})}let Rt={};wt.cars.forEach((Wt,ut)=>{let me=ut===wt.cars.length-1,zt=me&&!wt.rear,ue=ut%2,de=Wt.id+(zt?"L":"")+(Wt.van?"":ue),pe=Rt[de]||(Rt[de]=ux(Wt,bt,zt,ut+3)),ye=new ci;if(N(ye,"c"+de,[[pe.body,A,1],[pe.det,A,0],[pe.gls,j,0],[pe.glow,B,-1],[pe.tail,Bt,-1]]),pe.name.length){let Fe="n"+pe.ny;K(ye,P[Fe]||(P[Fe]=_t(tu([1,-1].map(nn=>[nn,...pe.name[0],...pe.ny]),0,wc+.02))),De,-1)}me||(K(ye,D,A,1).position.z=Zn/2+ii/2);for(let Fe of[-3.5,3.5])K(ye,y,rt,-1).position.set(Fe,-.12,0);let Pe={g:ye,off:Ht/2-us-nu-Zn/2-ut*(Zn+ii),leaf:[]};if(pe.leaf){let Fe="l"+de;P[Fe]=P[Fe]||_t(pe.leaf.geo());for(let nn of pe.DD){let In=K(ye,P[Fe],A,0);In.position.set(-wc+.06,0,nn-Ts),Pe.leaf.push(In)}}g.add(ye),re.push(Pe);for(let Fe of pe.bg)oe.push({c:Pe,z:Fe,ax:[-Zi,Zi],k:1});for(let Fe of pe.DD)ne.push(Pe.off-Fe)})}let an=new ks(_t(cx(bt).geo()),le,oe.filter(P=>!P.e).length),Sn=wt?new ks(_t(mx(bt).geo()),le,wt.rear?4:2):null,Ci=new ks(_t(lx(bt?28:14).geo()),le,oe.reduce((P,y)=>P+y.ax.length,0)),pi=new on,yi=new on,ho=0;for(let P of[an,Ci,Sn])P&&(P.frustumCulled=!1,P.receiveShadow=!0,g.add(P),z.push(P));z.push(le,De,j,G,xt);function ya(P){P>0&&P<20&&(ho=(ho+Math.min(P/Qs,.42))%6.2832);let y=0,D=0,K=0;for(let N of oe){let Ut=N.c.g.rotation.y,Rt=Math.sin(Ut),Wt=Math.cos(Ut),ut=N.c.g.position;pi.makeRotationY(Ut).setPosition(ut.x+Rt*N.z,0,ut.z+Wt*N.z),N.e?Sn.setMatrixAt(K++,pi):an.setMatrixAt(D++,pi),yi.makeRotationX(-ho),N.k!==1&&yi.scale({x:1,y:N.k,z:N.k});for(let me of N.ax){let zt=N.z+me;pi.makeRotationY(Ut).setPosition(ut.x+Rt*zt,Qs*N.k,ut.z+Wt*zt).multiply(yi),Ci.setMatrixAt(y++,pi)}}Sn&&(Sn.instanceMatrix.needsUpdate=!0),an.instanceMatrix.needsUpdate=Ci.instanceMatrix.needsUpdate=!0}let vr=3.4,ri=[];{let P=e.saver?2:1;for(let y=0;y<ne.length;y+=P)for(let D=0;D<7;D++)ri.push([y,D])}let ds=P=>{let y=new Ve;return P(y),_t(y.geo())},Rs=[1,1,1],uo=new os({vertexColors:!0}),Ji=(P,y)=>{let D=new ks(P,uo,y);return D.frustumCulled=!1,D.castShadow=!e.saver,D.visible=!1,D.setColorAt(0,new Be),g.add(D),z.push(D),D},er=Ji(ds(P=>{P.box($t,-.2,.2,.8,1.4,-.12,.12,Rs),P.box($t,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5])}),ri.length),nr=Ji(ds(P=>{Jn(P,0,0,1.46,1.66,.105,8,Rs),Jn(P,0,.02,1.6,1.73,.115,8,[.09,.07,.07])}),ri.length),Bi=Ji(ds(P=>P.box($t,-.075,.075,-.8,.02,-.085,.085,Rs)),ri.length*2),ir=Ji(ds(P=>{P.box($t,-.05,.05,-.56,0,-.06,.06,Rs)}),ri.length*2),Is=Ji(ds(P=>{P.box($t,-.17,.17,.1,.62,-.11,.11,Rs),P.box($t,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4])}),ri.length),fo=[er,nr,Bi,ir,Is];z.push(uo);let Tn={i:-1,ti:-1e3,T:0},Ps=new on,yr=new on().makeScale(0,0,0),Mr=-1;function S(P){if(t.halt>=0||t.done){let ut=t.done?t.st.length-1:t.halt,me=t.done?1e3:t.wait?t.wait*3600:60;Tn.i!==ut||!Tn.in?Tn={i:ut,ti:t.done?he>1?0:1e3:me-t.left*3600,T:me,in:1}:Tn.ti=t.done?Tn.ti+P:me-t.left*3600}else{Tn.in=0;let ut=-1,me=520;qt.forEach((zt,ue)=>{let de=Math.abs(zt.s-J);de<me&&(!t.stops||t.stops[ue])&&(me=de,ut=ue)}),ut!==Tn.i?Tn={i:ut,ti:ut>=0&&qt[ut].s<J-2?1e3:-1e3,T:60}:Tn.ti>-999&&(Tn.ti+=P)}let y=Tn.i>=0&&Math.abs(qt[Tn.i].s-J)<520&&kt!==3;for(let ut of fo)ut.visible=y;if(!y)return;let D=Tn.i,K=qt[D].s,N=Tn.ti,Ut=Mr!==D,Rt=new Be,Wt=ut=>{let me=W(ut);return Rt.setRGB(me[0],me[1],me[2])};ri.forEach(([ut,me],zt)=>{let ue=Dn=>dn(D*131+ut*17+me*5,Dn),de=D===0?0:1+Math.floor(dn(D*7+ut,3)*3),pe=D===qt.length-1?0:1+Math.floor(dn(D*5+ut,8)*4),ye=me<3,Pe=ye?me:me-3,Fe=hn((Tn.T-vr-4)/(1+de+pe*1.1+1),.25,1),nn=yc(K,ne[ut]),In=dn(D,ut)<.5?1:-1;if(Ut){er.setColorAt(zt,Wt(di[ue(1)*di.length|0])),nr.setColorAt(zt,Wt(Ei[ue(2)*Ei.length|0]));let Dn=Wt(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][ue(3)*4|0]);Bi.setColorAt(zt*2,Dn),Bi.setColorAt(zt*2+1,Dn);let U=Wt(di[ue(1)*di.length|0]).multiplyScalar(.88);ir.setColorAt(zt*2,U),ir.setColorAt(zt*2+1,U),Is.setColorAt(zt,Wt(["#1f2a38","#7a2e2e","#2f5d50","#5b4a7a"][ue(4)*4|0]))}let go=Dn=>{if(ye){if(Pe>=de)return null;let mt=Dn-vr-.3-Pe*Fe;if(mt<0)return null;let Tt=K-18+(ue(5)-.5)*9,Vt=-3.7-ue(6)*.6,at=1.15+ue(7)*.4;if(mt<1){let ee=mt;return[nn+(ue(8)-.5)*.3,Pt(-1,-2.7,ee),ee<.42?Ct:.82]}let ce=2.2/at,Xt=mt-1;if(Xt<ce){let ee=Xt/ce;return[Pt(nn,nn+Math.sign(Tt-nn)*1.4,ee),Pt(-2.7,Vt,ee),.82]}let Ce=nn+Math.sign(Tt-nn)*1.4,Ue=Math.abs(Tt-Ce),se=(Xt-ce)*at;if(se<Ue)return[Ce+Math.sign(Tt-Ce)*se,Vt,.82];let Ft=se-Ue;return Ft<5?[Tt,Vt-Ft,.82]:null}if(Pe>=pe)return null;let U=(Dn-vr-.3-(de+.4)*Fe)/(1.1*Fe),Dt=U<=0?0:Math.floor(U)+gn(0,.5,U%1),It=mt=>[nn+In*(.75+mt*.68),-2.75-mt%2*.1,.82],jt=Pe-Math.min(Dt,Pe);if(U>Pe){let mt=U-Pe;if(mt>=1)return null;let Tt=It(0);return mt<.45?[Pt(Tt[0],nn,mt/.45),Pt(Tt[1],-2.45,mt/.45),.82]:[nn,Pt(-2.45,-.9,(mt-.45)/.55),mt>.62?Ct:.82]}let ge=gn(-3,2.2,Dn),xe=It(jt);return[Pt(nn+(ue(9)-.5)*5,xe[0],ge),Pt(-3.1-ue(10)*1.5,xe[1],ge),.82]},Ki=go(N);if(!Ki||Math.abs(Ki[0]-J)>420){for(let Dn of[er,nr,Is])Dn.setMatrixAt(zt,yr);for(let Dn of[Bi,ir])Dn.setMatrixAt(zt*2,yr),Dn.setMatrixAt(zt*2+1,yr);return}let xo=go(N+.12),ji=qe(Ki[0],Ki[1],Ki[2]+re[0].g.position.y*0),Ri=xo&&qe(xo[0],xo[1],0),Ic=Ri?Math.hypot(Ri.x-ji.x,Ri.z-ji.z)/.12:1,_o=Ic>.15,vo=.9+ue(11)*.16,rr=Ri&&_o?Math.atan2(Ri.x-ji.x,Ri.z-ji.z):Math.PI/2+(N<-2?(ue(12)-.5)*2.4:0),ba=_o?Math.sin(En*7.5+zt)*.5:0;pi.makeRotationY(rr).scale({x:vo,y:vo,z:vo}).setPosition(ji.x,ji.y,ji.z),er.setMatrixAt(zt,pi),nr.setMatrixAt(zt,pi);for(let Dn of[0,1]){let U=Dn?-1:1;yi.makeRotationX(ba*U).setPosition(U*.1,.8,0),Ps.multiplyMatrices(pi,yi),Bi.setMatrixAt(zt*2+Dn,Ps),yi.makeRotationX(-ba*U*.8).setPosition(U*.255,1.37,0),Ps.multiplyMatrices(pi,yi),ir.setMatrixAt(zt*2+Dn,Ps)}ue(13)<.5?(yi.makeTranslation(.36,0,_o?-.25:0),Ps.multiplyMatrices(pi,yi),Is.setMatrixAt(zt,Ps)):Is.setMatrixAt(zt,yr)}),Mr=D;for(let ut of fo)ut.instanceMatrix.needsUpdate=!0,Ut&&(ut.instanceColor.needsUpdate=!0)}let q=[];if(i.metro){let P=new os({vertexColors:!0}),y=D=>{let K=0;return()=>dn(D*13+7,++K)};z.push(P);for(let D=0;D<(e.saver?8:18);D++){let K=new Ve;wd(K,{...$t},y(D));let N=new mn(_t(K.geo()),P),Ut=D%2===0;N.castShadow=!0,g.add(N),q.push({m:N,x:(Ut?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(D>>1)%3],v:(Ut?1:-1)*(8+dn(D,4)*6),q:dn(D,9)*640})}}function Mt(P){for(let y of q){y.q+=y.v*P;let D=((y.q-J)%640+640)%640-260,K=qe(J+D,y.x,-.8-c),N=qe(J+D+4,y.x,0);y.m.position.copy(K),y.m.rotation.y=Math.atan2(-(N.z-K.z),N.x-K.x)+(y.v<0?Math.PI:0)}}let ft=new mn(_t(new Ni(9,9)),_t(new Qn({map:Q,color:"#fff1cf",transparent:!0,opacity:0,blending:Ys,depthWrite:!1})));g.add(ft);let J=0,he=0,Se=0,kt=0,fe=1,Te=null,Re="auto",Ee=null,be=0,Ze=0,Mn=0,cn=!1,un=0,En=0,we=0,Cn=0,rn=0,mi=!0,On=-1,sr=0,oi=0,$i=0,je=0,wn=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30}],Rn=wn.map(P=>({...P})),qe=(P,y,D)=>{let K=ma(P),N=Math.hypot(1,K);return new gt(xr(P)-xr(J)+y/N,D,-(P-J)+y*K/N)},xn=()=>{let P=1e9;for(let y of qt)P=Math.min(P,Math.abs(y.s-J));return 1-gn(120,340,P)},Mi=P=>{let y=C(P,12);return y?gn(-12,6,Math.min(P-y[0],y[1]-P)):0},br=0;function Ed(P){let y=Cd(P===3&&br?0:P),D=J-y.p.z,K=P===1?0:Mi(D);if(c&&(P===0||P===4&&Rn[4].d<60)){let Wt=qt.reduce((zt,ue)=>Math.min(zt,Math.abs(ue.s-D)),1e9),ut=1-gn(l+16,l+50,Wt),me=qe(D,0,0);ut&&(y.p.x=Pt(y.p.x,me.x+hn(y.p.x-me.x,-7.6,12.2),ut),y.p.y=Pt(y.p.y,hn(y.p.y,2,4.3),ut))}if(!K)return y;let N=y.p,Ut=qe(D,0,0),Rt=N.x-Ut.x;if(P===2){let Wt=qe(D-6,-2.55,2.7),ut=qe(D+30,-1.7,2.2);return N.lerp(Wt,K),y.t.lerp(ut,K),y.f=Pt(y.f,62,K),y}return N.x=Pt(N.x,Ut.x+hn(Rt,-2.5,6.8),K),N.y=Pt(N.y,hn(N.y,.9,5.6),K),y}function Cd(P){let y=yc(J,Ht/2),D=we<Cn,K=xn(),N=Rn[P];if(P===0&&K>0&&N.yaw===wn[0].yaw&&N.pit===wn[0].pit&&(N={yaw:Pt(N.yaw,2.86,K),pit:Pt(N.pit,.05,K),d:Pt(N.d,27,K)}),P===1){let de=qe(y-.2,0,3.05),pe=qe(y+70,0,2.2-N.pit*40),ye=Math.atan2(pe.x-de.x,de.z-pe.z)+N.yaw;return{p:de,t:new gt(de.x+Math.sin(ye)*70,pe.y,de.z-Math.cos(ye)*70),f:D?72:58}}if(P===2){let de=1-K,pe=hn(N.d),ye=J+Pt(h?Ht/2-At-ii-3.4:wt?Ht/2-us-ii-Zn-ii-1.12*Oi-1.5:Ht/2-53,Pt(h?Ht/2-At*1.5-ii-(h.me?2:0):wt?Ht/2-us-ii*1.5-Zn-1:Ht/2-2*Cs-1.5*lo-1,Ht*(D?.36:.28),de),gn(.25,.9,N.d));return{p:qe(ye+Pt(2,Pt(-2.5,4,de),pe),-Math.max(3.4,Pt(6.3,17,de)*N.d),Pt(1.5,Pt(2.75,3.3,de),pe)),t:qe(ye+Pt(2,Pt(1.2,D?1:8,de),pe)+N.yaw*40,0,Pt(1.2,1.9,pe)-N.pit*14),f:D?Pt(74,66,de):Pt(66,52,de)}}let Ut=P===4&&Mi(y-10);Ut>.01&&(N={...N,d:Pt(N.d,Math.min(N.d,26),Ut)});let Rt=P===3?qe(J+Ht*.18,0,0):P===4?qe(Pt(y-10,J,gn(60,230,N.d)),0,1.9):qe(y-13,0,2.4),Wt=Math.atan2(ma(y-13),1)+N.yaw+Math.PI,ut=N.d*(D?P===3?1.25:1.12:1),me=Math.cos(N.pit),zt=new gt(Rt.x+Math.sin(Wt)*me*ut,Rt.y+Math.sin(N.pit)*ut,Rt.z-Math.cos(Wt)*me*ut),ue=J-zt.z;return zt.y=Math.max(zt.y,(P!==3&&C(ue,0)?-9:Jt(ue,zt.x+xr(J)-xr(ue)))+1.6,K>.5&&P===4?2.6:.75),P===0&&(Rt.y+=1.2,Rt.x-=Math.sin(Wt)*7*me,Rt.z+=Math.cos(Wt)*7*me),Rt.y-=ut*(D?.12:.05),{p:zt,t:Rt,f:D?60:48}}let Sr=new gt,Xn=new Be,lu=new Be;function Rd(P){let y=t.T||{dl:1,gw:0,fr:.5},D=Re==="day"?1:Re==="night"?0:y.dl,K=Re==="auto"?y.gw*Math.min(1,y.dl*3+.25):0;if(Ee===null)Ee=D,be=K;else{let Wt=e.reduced?1:1-Math.exp(-P*2.2);Ee+=(D-Ee)*Wt,be+=(K-be)*Wt}let N=1-Ee,Ut=(Re==="auto"?hn(y.fr,.04,.96):.36)*Math.PI;T.top.value.set("#050a1f").lerp(Xn.set("#2f7fd0"),Ee).lerp(Xn.set("#4a5f9c"),be*.6),T.hor.value.set("#1b2a4a").lerp(Xn.set("#c6dff0"),Ee).lerp(Xn.set("#f3b184"),be*.75),T.sunC.value.set("#fff0d0").lerp(Xn.set("#ff9a4a"),be).multiplyScalar(Ee),T.nt.value=N,T.tm.value=En,T.sd.value.set(-Math.cos(Ut)*.9,Math.max(.06,Math.sin(Ut)*.95),.42).normalize(),g.fog.color.copy(T.hor.value),E.material.color.copy(T.hor.value).lerp(Xn.set("#050a1f").lerp(lu.set("#5f86a0"),Ee),.42);let Rt=Ee>.5;d.color.set(Rt?"#fff1da":"#9fb6ff").lerp(Xn.set("#ffb070"),be*.7*Ee),d.intensity=Rt?2.7*gn(.5,.9,Ee)+.05:.75*gn(.5,.1,Ee)+.05,d.target.position.copy(Sr),d.position.copy(Sr).addScaledVector(Rt?T.sd.value:T.md.value,320),p.intensity=Pt(.55,1.55,Ee),p.color.set("#7f97d8").lerp(Xn.set("#dcecff"),Ee),p.groundColor.set("#1d2238").lerp(Xn.set("#8f8a68"),Ee);{let Wt=xn();p.intensity+=Wt*(.35+.75*N),p.color.lerp(Xn.set("#ffe2b4"),Wt*N*.6),p.groundColor.lerp(Xn.set("#a89a80"),Wt*.5)}V.color.setRGB(Pt(1,.13,Ee),Pt(1,.2,Ee),Pt(1,.36,Ee)),B.color.setRGB(Pt(1,.03,Ee),Pt(1,.035,Ee),Pt(1,.045,Ee)),A.envMapIntensity=Pt(.04,.42,Ee)*(1-be*.35),j.envMapIntensity=Pt(.05,.95,Ee)*(1-be*.3),G.color.setScalar(Pt(1,.8,Ee)),rt.opacity=.13*N;for(let Wt of lt)Wt.emissiveIntensity=.55*N;Y.color.set("#59627a").lerp(Xn.set("#3a4048"),Ee),H.opacity=.5*N,L.material.opacity=gn(.55,1,N),L.visible=N>.5,v.intensity=N*300,ft.material.opacity=(.15+.75*N)*(kn?.5:1)}let ai=0;function Id(P){let y=Mi(J-x.position.z);ai=mi?y:ai+(y-ai)*Math.min(1,P*5),_.material.color.copy(T.hor.value).lerp(Xn.set("#1d2740").lerp(lu.set("#ffffff"),Ee),.7),!(ai<.01)&&(d.intensity*=1-ai,p.intensity=Pt(p.intensity,.85,ai),p.color.lerp(Xn.set("#ffe6bf"),ai),p.groundColor.lerp(Xn.set("#6a5c48"),ai),g.fog.color.lerp(Xn.set("#1c1915"),ai),B.color.lerp(Xn.setRGB(1,1,1),ai),A.envMapIntensity*=1-ai*.8,j.envMapIntensity*=1-ai*.85,rt.opacity=Math.max(rt.opacity,.13*ai),v.intensity=Math.max(v.intensity,240*ai),ft.material.opacity=Math.max(ft.material.opacity,.7*ai))}function cu(){$i=Ma?0:s(".r3-b").offsetHeight;let P=t,y=(ut,me)=>{let zt=s(ut);zt.textContent!==me&&(zt.textContent=me)},D=ut=>String(ut).padStart(2,"0"),K,N;if(P.done)K="Arrived",N=P.st[P.st.length-1][0];else if(P.halt>=0){let ut=Math.max(0,Math.round(P.left*3600));K="Stopped, leaves in "+(ut>=3600?Math.floor(ut/3600)+" h "+Math.floor(ut%3600/60)+" min":Math.floor(ut/60)+":"+D(ut%60)),N=P.st[P.halt][0]}else{let ut=Math.max(0,P.nx[2]-P.km);K=`Next stop in ${ut<10?ut.toFixed(1):Math.round(ut)} km`,N=P.nx[0]}{let ut=C(J+Ht/2-20),me=J+Ht/2-20,zt=Nt.find(de=>de[4]&&me>de[0]&&me<de[1]),ue=de=>de>=1?de.toFixed(1)+" km":Math.round(de*100)*10+" m";y("[data-rt]",ut?(ut[2]||"Tunnel")+", "+ue(ut[3]):zt?zt[4]:Ot),y("[data-ld]",P.land||"")}y("[data-v]",String(Math.round(P.kmh))),y("[data-nl]",K),y("[data-nx]",N),y("[data-q]",(P.pct*100).toFixed(1)+"%");let Ut=P.info||{},Rt=Ut.max||160,Wt=hn(P.kmh/Rt);y("[data-a]",(Ut.done||Math.round(P.km))+" km done"),y("[data-b]",(Ut.left||Math.round(Math.max(0,P.tot-P.km)))+" km left"),Cc(),y("[data-mx]","up to "+Rt),s("[data-g]").setAttribute("stroke-dasharray",(Wt*100).toFixed(1)+" 100"),s("[data-h]").style.transform=`rotate(${(180*Wt-90).toFixed(1)}deg)`,y("[data-st]",Ut.status||""),y("[data-tr]",Ut.trip||""),y("[data-al]",Ut.all||""),s("[data-f]").style.width=(P.km/P.tot*100).toFixed(3)+"%"}let po=i.details!=null?i.details:n.clientWidth>900,Ma=!1,hu=0,uu=P=>{Ma=P,n.classList.toggle("z",P);let y=s(".r3-h");clearTimeout(hu),y.classList.toggle("y",P),P&&(r.focus({preventScroll:!0}),hu=setTimeout(()=>y.classList.remove("y"),2200))},fu=()=>{s("[data-dt]").hidden=!po,s("[data-i]").setAttribute("aria-pressed",po)},Fx=()=>Re==="auto"?(t.T?t.T.dl:1)<.5:Re==="night";function Cc(){let P=s("[data-dn]"),y=new Date,D=String(y.getHours()).padStart(2,"0")+":"+String(y.getMinutes()).padStart(2,"0"),K=Re+D;P.dataset.k!==K&&(P.dataset.k=K,P.innerHTML=(Re==="auto"?Lx:Re==="day"?Dx:Nx)+`<span>${Re==="auto"?"Live "+D:Re==="day"?"Day":"Night"}</span>`,P.title=Re==="auto"?"Light follows the real time of day":Re==="day"?"Always day":"Always night",P.setAttribute("aria-label",Re==="auto"?`Light: live time, ${D}. Switch to day`:Re==="day"?"Light: day. Switch to night":"Light: night. Switch to live time"))}function du(P){if(oi=3,P===kt){Object.assign(Rn[P],wn[P]);return}Te={p:x.position.clone(),t:Sr.clone(),f:x.fov},fe=e.reduced?1:0,kt=P,P===4&&xn()>.5&&(Rn[4].yaw=2.86,Rn[4].pit=.06),n.querySelectorAll("[data-c]").forEach(y=>y.setAttribute("aria-pressed",+y.dataset.c===P))}function Pd(){let P=n.clientWidth,y=n.clientHeight,D=e.dpr();!P||!y||P===we&&y===Cn&&D===rn||(we=P,Cn=y,rn=D,o.setPixelRatio(D),o.setSize(P,y,!1),x.aspect=P/y)}function pu(P){if(cn)return;Mn=requestAnimationFrame(pu);let y=e.fps();if(!y||P-Ze<1e3/y-3)return;let D=Ze?Math.min(.5,(P-Ze)/1e3):0,K=Math.min(.1,D);Ze=P,En+=K;let N=i.get();if(!N){i.close();return}t=N,t.key!==ae&&(vt(),mi=!0);let Ut=t.km*Zt;if(he+=(t.kmh/3.6*(Zt/1e3)-he)*Math.min(1,K*4),mi||Math.abs(Ut-J)>400){if(mi)for(let pe of[...Gt.values()])M(pe);J=Ut,et(J,99),s(".r3-l").classList.add("x"),mi=!1}else t.halt>=0||t.done?J+=(Ut-J)*Math.min(1,K*3):(J+=he*K,J+=(Ut-J)*Math.min(1,K*1.5));et(J,1),Pd();for(let pe of Gt.values())pe.g.position.set(pe.cx-xr(J),0,J-pe.s0);Se+=((t.halt>=0?t.doors:t.done&&Tn.in&&Tn.ti>2&&Tn.ti<60?1:0)-Se)*Math.min(1,K*6);for(let pe of re){let ye=yc(J,pe.off),Pe=qe(ye+8,0,0),Fe=qe(ye-8,0,0);if(pe.g.position.set((Pe.x+Fe.x)/2,he>1?Math.sin(En*6+pe.off)*.012:0,(Pe.z+Fe.z)/2),pe.g.rotation.y=Math.atan2(Fe.x-Pe.x,Fe.z-Pe.z),pe.sl)pe.sl[0].position.z=-Se*h.DH*.94,pe.sl[1].position.z=Se*h.DH*.94;else if(pe.d)pe.d.position.z=Se*1.24;else if(pe.leaf)for(let nn of pe.leaf)nn.rotation.y=Se*1.45}if(ya(J-sr),sr=J,S(D),i.metro&&Mt(D),kt===4&&(oi+=D,!e.reduced&&!Ls.size&&oi>(xn()>.5?15:3))){let pe=Rn[4],ye=xn(),Pe=Math.min(1,D*1.2)*ye;pe.yaw+=D*.16*gn(3,5,oi)*(1-ye)+(Math.round((pe.yaw-2.86)/6.2832)*6.2832+2.86-pe.yaw)*Pe,pe.pit+=(.06-pe.pit)*Pe}{let pe=C(J+Ht/2,0),ye=kt===3&&pe&&J-Ht/2>pe[0]+10&&J+Ht/2<pe[1]-70?1:0;ye!==br&&(br=ye,fe=1)}let Rt=Ed(kt);if(fe<1&&Te){fe=Math.min(1,fe+D/1.3);let pe=fe*fe*(3-2*fe);x.position.lerpVectors(Te.p,Rt.p,pe),Sr.lerpVectors(Te.t,Rt.t,pe),x.fov=Pt(Te.f,Rt.f,pe)}else x.position.copy(Rt.p),Sr.copy(Rt.t),x.fov=Rt.f;je+=((kt===2?xn()*gn(.25,.9,Rn[2].d)*$i:0)-je)*(mi||e.reduced?1:Math.min(1,D*3)),x.lookAt(Sr),je>1?x.setViewOffset(we,Cn,0,je,we,Cn):(x.clearViewOffset(),x.updateProjectionMatrix()),b.position.set(x.position.x,0,x.position.z),L.position.copy(b.position),E.position.copy(b.position);let Wt=ot(J),ut=(Wt[0].sn?1-Wt[2]:0)+(Wt[1].sn?Wt[2]:0);_.visible=ut>.4,_.position.copy(x.position).setY(0);let me=30+nt(Wt,"far")*1.5;if(E.scale.y=E.scale.y<5?me:E.scale.y+(me-E.scale.y)*Math.min(1,K*.4),_.scale.y=E.scale.y,Rd(D),Id(D),d.castShadow&&On!==kt){On=kt;let pe=d.shadow.camera,ye=kt===3?210:75;pe.left=pe.bottom=-ye,pe.right=pe.top=ye,pe.updateProjectionMatrix()}let zt=yc(J,Ht/2),ue=qe(zt+.1,0,Lt),de=qe(zt+60,0,-1);v.position.copy(ue),v.target.position.copy(de),ft.position.copy(ue),ft.lookAt(x.position),ft.visible=kt!==1&&x.position.clone().sub(ue).dot(de.sub(ue))>0,re[0].g.visible=kt!==1||fe<.85,o.render(g,x),P-un>120&&(un=P,cu())}let Ls=new Map,mo=0,wr=null,Ld=()=>kt===0||kt>=3,mu=(P,y)=>{let D=Rn[kt];oi=0,Ld()?(D.yaw+=P,D.pit=hn(D.pit+y,kt===3?.2:kt===4?-.04:.03,1.5)):(D.yaw=hn(D.yaw-P*.5,-.9,.9),D.pit=hn(D.pit-y*.4,-.16,.14))},Rc=P=>{let y=Rn[kt];oi=0,kt===0?y.d=hn(y.d*P,9,90):kt===4?y.d=hn(y.d*P,6.5,260):kt===2?y.d=hn(y.d*P,.24,1.8):kt===3&&(y.d=hn(y.d*P,70,330))};r.addEventListener("pointerdown",P=>{try{r.setPointerCapture(P.pointerId)}catch{}Ls.set(P.pointerId,[P.clientX,P.clientY]),mo=0,wr=Ls.size===1&&P.button===0?[P.clientX,P.clientY,P.timeStamp]:null}),r.addEventListener("pointermove",P=>{let y=Ls.get(P.pointerId);if(!y)return;let D=P.clientX-y[0],K=P.clientY-y[1];if(Ls.set(P.pointerId,[P.clientX,P.clientY]),Ls.size===2){let[N,Ut]=[...Ls.values()],Rt=Math.hypot(N[0]-Ut[0],N[1]-Ut[1]);mo&&Rc(mo/Rt),mo=Rt}else mu(D*.006,K*.005)});let gu=P=>{Ls.delete(P.pointerId),mo=0};r.addEventListener("pointerup",P=>{gu(P),wr&&P.timeStamp-wr[2]<350&&Math.hypot(P.clientX-wr[0],P.clientY-wr[1])<8&&uu(!Ma),wr=null}),r.addEventListener("pointercancel",gu),r.addEventListener("wheel",P=>{P.preventDefault(),Rc(Math.exp(P.deltaY*.001))},{passive:!1}),n.addEventListener("click",P=>{let y=P.target.closest("button");y&&(y.dataset.c!=null?du(+y.dataset.c):y.hasAttribute("data-tt")?i.timetable():y.hasAttribute("data-i")?(po=!po,fu(),i.onDetails&&i.onDetails(po)):y.hasAttribute("data-x")?i.close():y.hasAttribute("data-dn")&&(Re={auto:"day",day:"night",night:"auto"}[Re],Cc()))});function xu(P){if(document.querySelector("dialog[open]"))return;let y=document.activeElement,D={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[P.key];if(Ma&&(P.key==="Escape"||P.key==="Tab"))P.preventDefault(),uu(!1);else if(P.key==="Escape")P.preventDefault(),i.close();else if(/^[1-5]$/.test(P.key))du(+P.key-1);else if(D&&y===r)P.preventDefault(),mu(...D);else if(y===r&&/^[+=-]$/.test(P.key))Rc(P.key==="-"?1.1:.9);else if(P.key==="Tab"){let K=[...n.querySelectorAll("button,canvas")],N=K.indexOf(y);P.preventDefault(),K[(N+(P.shiftKey?K.length-1:1)+K.length)%K.length].focus()}P.stopImmediatePropagation()}addEventListener("keydown",xu,!0),r.addEventListener("webglcontextlost",P=>{P.preventDefault(),cn||i.close("lost")}),fu(),Cc(),vt(),cu(),s("[data-x]").focus({preventScroll:!0});let Dd=setTimeout(()=>{Mn=requestAnimationFrame(pu)},60);return{el:n,close(){if(!cn){cn=!0,clearTimeout(Dd),cancelAnimationFrame(Mn),removeEventListener("keydown",xu,!0);for(let P of[...Gt.values()])M(P);for(let P of z)P.dispose();for(let P of[b,L,E,_])P.geometry.dispose(),P.material.dispose();for(let P of[St,O,V,tt,Y,A,B,H,rt,st,Bt,w,Q])P.dispose();d.shadow.dispose(),o.dispose(),o.forceContextLoss(),n.remove()}},info:()=>({calls:o.info.render.calls,tris:o.info.render.triangles,chunks:Gt.size,geo:o.info.memory.geometries,tex:o.info.memory.textures})}}export{fM as open};
