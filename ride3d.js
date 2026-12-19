/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js 420e69859ca4. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */
var df=0,Mh=1,pf=2;var pr=1,mf=2,io=3,Ks=0,$n=1,mi=2,mr=0,so=1,js=2,bh=3,Sh=4,gf=5;var gr=100,xf=101,_f=102,vf=103,yf=104,Mf=200,bf=201,Sf=202,wf=203,wh=204,Ah=205,Af=206,Tf=207,Ef=208,Cf=209,Rf=210,If=211,Pf=212,Lf=213,Df=214,ol=0,al=1,ll=2,Wr=3,cl=4,hl=5,ul=6,fl=7,Ol=0,Nf=1,Uf=2,os=0,Th=1,Eh=2,Ch=3,Rh=4,Ih=5,Ph=6,Lh=7;var Dh=300,xr=301,ro=302,oo=303,Bl=304,Xr=1e3,Qi=1001,dl=1002,qn=1003,Ff=1004;var sa=1005;var ai=1006,zl=1007;var Cs=1008;var gi=1009,Nh=1010,Uh=1011,ao=1012,kl=1013,qi=1014,Ui=1015,Yi=1016,Gl=1017,Vl=1018,_r=1020,Fh=35902,Oh=35899,Bh=1021,zh=1022,Zi=1023,Ts=1026,Rs=1027,Hl=1028,Wl=1029,Qs=1030,Xl=1031;var ql=1033,ra=33776,oa=33777,aa=33778,la=33779,Yl=35840,Zl=35841,Jl=35842,$l=35843,Kl=36196,jl=37492,Ql=37496,tc=37488,ec=37489,ca=37490,nc=37491,ic=37808,sc=37809,rc=37810,oc=37811,ac=37812,lc=37813,cc=37814,hc=37815,uc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,xc=36492,_c=36494,vc=36495,yc=36283,Mc=36284,ha=36285,bc=36286;var Do=2300,pl=2301,sl=2302,fh=2303,dh=2400,ph=2401,mh=2402;var Of=3200;var ua=0,Bf=1,Is="",Jn="srgb",No="srgb-linear",Uo="linear",mn="srgb";var rl=7680;var zf=519,kf=512,Gf=513,Vf=514,kh=515,Hf=516,Wf=517,Gh=518,Vh=519,Xf=35044;var Hh="300 es",Li=2e3,qr=2001;function Kd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qf(){let i=Fo("canvas");return i.style.display="block",i}var Uu={},Yr=null;function Wh(...i){let t="THREE."+i.shift();Yr?Yr("log",t,...i):console.log(t,...i)}function Yf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=Yf(i);let t="THREE."+i.shift();if(Yr)Yr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qe(...i){i=Yf(i);let t="THREE."+i.shift();if(Yr)Yr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Lo(...i){let t=i.join(" ");t in Uu||(Uu[t]=!0,ze(...i))}function Zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jf={[ol]:ol,[ll]:ul,[cl]:cl,[Wr]:hl,[al]:al,[ul]:ll,[fl]:fl,[hl]:Wr},ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hc=Math.PI/180,Oo=180/Math.PI;function fa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function un(i,t,e){return Math.max(t,Math.min(e,i))}function Qd(i,t){return(i%t+t)%t}function Wc(i,t,e){return(1-e)*i+e*t}function $f(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tp(i,t){if(t.constructor===Float32Array)return i;let e=Xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ep(i,t){if(t.constructor===Float32Array)return i;let e=Xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var $h=class $h{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=un(this.x,t.x,e.x),this.y=un(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=un(this.x,t,e),this.y=un(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$h.prototype.isVector2=!0;var on=$h,es=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(u!==x||c!==f||l!==d||h!==g){let p=c*f+l*d+h*g+u*x;p<0&&(f=-f,d=-d,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);m=Math.sin(m*v)/E,a=Math.sin(a*v)/E,c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+x*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+x*a;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(un(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kh=class Kh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=un(this.x,t.x,e.x),this.y=un(this.y,t.y,e.y),this.z=un(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=un(this.x,t,e),this.y=un(this.y,t,e),this.z=un(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xc.copy(this).projectOnVector(t),this.sub(Xc)}reflect(t){return this.sub(Xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kh.prototype.isVector3=!0;var Mt=Kh,Xc=new Mt,Fu=new es,jh=class jh{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],v=s[1],E=s[4],w=s[7],N=s[2],P=s[5],_=s[8];return r[0]=o*x+a*v+c*N,r[3]=o*p+a*E+c*P,r[6]=o*m+a*w+c*_,r[1]=l*x+h*v+u*N,r[4]=l*p+h*E+u*P,r[7]=l*m+h*w+u*_,r[2]=f*x+d*v+g*N,r[5]=f*p+d*E+g*P,r[8]=f*m+d*w+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Lo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(t,e)),this}rotate(t){return Lo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-t)),this}translate(t,e){return Lo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};jh.prototype.isMatrix3=!0;var Ze=jh,qc=new Ze,Ou=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){let i={enabled:!0,workingColorSpace:No,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mn&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mn&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[No]:{primaries:t,whitePoint:n,transfer:Uo,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:t,whitePoint:n,transfer:mn,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),i}var rn=np();function As(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rr===void 0&&(Rr=Fo("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=As(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(As(e[n]/255)*255):e[n]=As(e[n]);return{data:e,width:t.width,height:t.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ip=0,Zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=fa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yc(s[o].image)):r.push(Yc(s[o]))}else r=Yc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var sp=0,Zc=new Mt,li=class i extends ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qi,s=Qi,r=ai,o=Cs,a=Zi,c=gi,l=i.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=fa(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new on(0,0),this.repeat=new on(1,1),this.center=new on(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ze(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ze(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xr:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xr:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=Dh;li.DEFAULT_ANISOTROPY=1;var Qh=class Qh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,w=(d+1)/2,N=(m+1)/2,P=(h+f)/4,_=(u+x)/4,S=(g+p)/4;return E>w&&E>N?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=P/n,r=_/n):w>N?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=P/s,r=S/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=_/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=un(this.x,t.x,e.x),this.y=un(this.y,t.y,e.y),this.z=un(this.z,t.z,e.z),this.w=un(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=un(this.x,t,e),this.y=un(this.y,t,e),this.z=un(this.z,t,e),this.w=un(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qh.prototype.isVector4=!0;var wn=Qh,gl=class extends ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new wn(0,0,t,e),this.scissorTest=!1,this.viewport=new wn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new li({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends gl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Bo=class extends li{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends li{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fl=class Fl{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ir.setFromMatrixColumn(t,0).length(),r=1/Ir.setFromMatrixColumn(t,1).length(),o=1/Ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rp,t,op)}lookAt(t,e,n){let s=this.elements;return _i.subVectors(t,e),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),zs.crossVectors(n,_i),zs.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),zs.crossVectors(n,_i)),zs.normalize(),Da.crossVectors(_i,zs),s[0]=zs.x,s[4]=Da.x,s[8]=_i.x,s[1]=zs.y,s[5]=Da.y,s[9]=_i.y,s[2]=zs.z,s[6]=Da.z,s[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],E=n[7],w=n[11],N=n[15],P=s[0],_=s[4],S=s[8],it=s[12],W=s[1],Z=s[5],nt=s[9],tt=s[13],y=s[2],I=s[6],k=s[10],C=s[14],G=s[3],T=s[7],z=s[11],V=s[15];return r[0]=o*P+a*W+c*y+l*G,r[4]=o*_+a*Z+c*I+l*T,r[8]=o*S+a*nt+c*k+l*z,r[12]=o*it+a*tt+c*C+l*V,r[1]=h*P+u*W+f*y+d*G,r[5]=h*_+u*Z+f*I+d*T,r[9]=h*S+u*nt+f*k+d*z,r[13]=h*it+u*tt+f*C+d*V,r[2]=g*P+x*W+p*y+m*G,r[6]=g*_+x*Z+p*I+m*T,r[10]=g*S+x*nt+p*k+m*z,r[14]=g*it+x*tt+p*C+m*V,r[3]=v*P+E*W+w*y+N*G,r[7]=v*_+E*Z+w*I+N*T,r[11]=v*S+E*nt+w*k+N*z,r[15]=v*it+E*tt+w*C+N*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15],v=c*d-l*f,E=a*d-l*u,w=a*f-c*u,N=o*d-l*h,P=o*f-c*h,_=o*u-a*h;return e*(x*v-p*E+m*w)-n*(g*v-p*N+m*P)+s*(g*E-x*N+m*_)-r*(g*w-x*P+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=e*a-n*o,E=e*c-s*o,w=e*l-r*o,N=n*c-s*a,P=n*l-r*a,_=s*l-r*c,S=h*x-u*g,it=h*p-f*g,W=h*m-d*g,Z=u*p-f*x,nt=u*m-d*x,tt=f*m-d*p,y=v*tt-E*nt+w*Z+N*W-P*it+_*S;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/y;return t[0]=(a*tt-c*nt+l*Z)*I,t[1]=(s*nt-n*tt-r*Z)*I,t[2]=(x*_-p*P+m*N)*I,t[3]=(f*P-u*_-d*N)*I,t[4]=(c*W-o*tt-l*it)*I,t[5]=(e*tt-s*W+r*it)*I,t[6]=(p*w-g*_-m*E)*I,t[7]=(h*_-f*w+d*E)*I,t[8]=(o*nt-a*W+l*S)*I,t[9]=(n*W-e*nt-r*S)*I,t[10]=(g*P-x*w+m*v)*I,t[11]=(u*w-h*P-d*v)*I,t[12]=(a*it-o*Z-c*S)*I,t[13]=(e*Z-n*it+s*S)*I,t[14]=(x*E-g*N-p*v)*I,t[15]=(h*N-u*E+f*v)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,v=c*l,E=c*h,w=c*u,N=n.x,P=n.y,_=n.z;return s[0]=(1-(x+m))*N,s[1]=(d+w)*N,s[2]=(g-E)*N,s[3]=0,s[4]=(d-w)*P,s[5]=(1-(f+m))*P,s[6]=(p+v)*P,s[7]=0,s[8]=(g+E)*_,s[9]=(p-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ir.set(s[0],s[1],s[2]).length(),a=Ir.set(s[4],s[5],s[6]).length(),c=Ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ki.copy(this);let l=1/o,h=1/a,u=1/c;return ki.elements[0]*=l,ki.elements[1]*=l,ki.elements[2]*=l,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=u,ki.elements[9]*=u,ki.elements[10]*=u,e.setFromRotationMatrix(ki),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Li,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Li)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===qr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Li,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Li)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===qr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Fl.prototype.isMatrix4=!0;var fn=Fl,Ir=new Mt,ki=new fn,rp=new Mt(0,0,0),op=new Mt(1,1,1),zs=new Mt,Da=new Mt,_i=new Mt,zu=new fn,ku=new es,ns=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ku.setFromEuler(this),this.setFromQuaternion(ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER="XYZ";var zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ap=0,Gu=new Mt,Pr=new es,ys=new fn,Na=new Mt,Ao=new Mt,lp=new Mt,cp=new es,Vu=new Mt(1,0,0),Hu=new Mt(0,1,0),Wu=new Mt(0,0,1),Xu={type:"added"},hp={type:"removed"},Lr={type:"childadded",child:null},Jc={type:"childremoved",child:null},zn=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Mt,e=new ns,n=new es,s=new Mt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fn},normalMatrix:{value:new Ze}}),this.matrix=new fn,this.matrixWorld=new fn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Hu,t)}rotateZ(t){return this.rotateOnAxis(Wu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Hu,t)}translateZ(t){return this.translateOnAxis(Wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Na.copy(t):Na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(Ao,Na,this.up):ys.lookAt(Na,Ao,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(ys),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xu),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hp),Jc.child=t,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xu),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,t,lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zn.DEFAULT_UP=new Mt(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},up={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Mt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Mt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Mt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Mt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(up)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ks={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function $c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ke=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,rn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=rn.workingColorSpace){return this.r=t,this.g=e,this.b=n,rn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=rn.workingColorSpace){if(t=Qd(t,1),e=un(e,0,1),n=un(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$c(o,r,t+1/3),this.g=$c(o,r,t),this.b=$c(o,r,t-1/3)}return rn.colorSpaceToWorking(this,s),this}setStyle(t,e=Jn){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ze("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ze("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jn){let n=Kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ze("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jn){return rn.workingToColorSpace(jn.copy(this),t),Math.round(un(jn.r*255,0,255))*65536+Math.round(un(jn.g*255,0,255))*256+Math.round(un(jn.b*255,0,255))}getHexString(t=Jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=rn.workingColorSpace){rn.workingToColorSpace(jn.copy(this),e);let n=jn.r,s=jn.g,r=jn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=rn.workingColorSpace){return rn.workingToColorSpace(jn.copy(this),e),t.r=jn.r,t.g=jn.g,t.b=jn.b,t}getStyle(t=Jn){rn.workingToColorSpace(jn.copy(this),t);let e=jn.r,n=jn.g,s=jn.b;return t!==Jn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ks),this.setHSL(ks.h+t,ks.s+e,ks.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ks),t.getHSL(Ua);let n=Wc(ks.h,Ua.h,e),s=Wc(ks.s,Ua.s,e),r=Wc(ks.l,Ua.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new ke;ke.NAMES=Kf;var ko=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Go=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gi=new Mt,Ms=new Mt,Kc=new Mt,bs=new Mt,Dr=new Mt,Nr=new Mt,qu=new Mt,jc=new Mt,Qc=new Mt,th=new Mt,eh=new wn,nh=new wn,ih=new wn,Ws=class i{constructor(t=new Mt,e=new Mt,n=new Mt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gi.subVectors(t,e),s.cross(Gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gi.subVectors(s,e),Ms.subVectors(n,e),Kc.subVectors(t,e);let o=Gi.dot(Gi),a=Gi.dot(Ms),c=Gi.dot(Kc),l=Ms.dot(Ms),h=Ms.dot(Kc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,bs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bs.x),c.addScaledVector(o,bs.y),c.addScaledVector(a,bs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return eh.setScalar(0),nh.setScalar(0),ih.setScalar(0),eh.fromBufferAttribute(t,e),nh.fromBufferAttribute(t,n),ih.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(eh,r.x),o.addScaledVector(nh,r.y),o.addScaledVector(ih,r.z),o}static isFrontFacing(t,e,n,s){return Gi.subVectors(n,e),Ms.subVectors(t,e),Gi.cross(Ms).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),Ms.subVectors(this.a,this.b),Gi.cross(Ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Dr.subVectors(s,n),Nr.subVectors(r,n),jc.subVectors(t,n);let c=Dr.dot(jc),l=Nr.dot(jc);if(c<=0&&l<=0)return e.copy(n);Qc.subVectors(t,s);let h=Dr.dot(Qc),u=Nr.dot(Qc);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Dr,o);th.subVectors(t,r);let d=Dr.dot(th),g=Nr.dot(th);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Nr,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return qu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(qu,a);let m=1/(p+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(Dr,o).addScaledVector(Nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},is=class{constructor(t=new Mt(1/0,1/0,1/0),e=new Mt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vi):Vi.fromBufferAttribute(r,o),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(To),Oa.subVectors(this.max,To),Ur.subVectors(t.a,To),Fr.subVectors(t.b,To),Or.subVectors(t.c,To),Gs.subVectors(Fr,Ur),Vs.subVectors(Or,Fr),cr.subVectors(Ur,Or);let e=[0,-Gs.z,Gs.y,0,-Vs.z,Vs.y,0,-cr.z,cr.y,Gs.z,0,-Gs.x,Vs.z,0,-Vs.x,cr.z,0,-cr.x,-Gs.y,Gs.x,0,-Vs.y,Vs.x,0,-cr.y,cr.x,0];return!sh(e,Ur,Fr,Or,Oa)||(e=[1,0,0,0,1,0,0,0,1],!sh(e,Ur,Fr,Or,Oa))?!1:(Ba.crossVectors(Gs,Vs),e=[Ba.x,Ba.y,Ba.z],sh(e,Ur,Fr,Or,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ss=[new Mt,new Mt,new Mt,new Mt,new Mt,new Mt,new Mt,new Mt],Vi=new Mt,Fa=new is,Ur=new Mt,Fr=new Mt,Or=new Mt,Gs=new Mt,Vs=new Mt,cr=new Mt,To=new Mt,Oa=new Mt,Ba=new Mt,hr=new Mt;function sh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hr.fromArray(i,r);let a=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),c=t.dot(hr),l=e.dot(hr),h=n.dot(hr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Bn=new Mt,za=new on,fp=0,Wi=class extends ts{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xf,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=t!==void 0?Xh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix3(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ep(t,this.array)}};var Vo=class extends Wi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ho=class extends Wi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var an=class extends Wi{constructor(t,e,n){super(new Float32Array(t),e,n)}},dp=new is,Eo=new Mt,rh=new Mt,ss=class{constructor(t=new Mt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Eo.subVectors(t,this.center);let e=Eo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Eo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Eo.copy(t.center).add(rh)),this.expandByPoint(Eo.copy(t.center).sub(rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pp=0,Pi=new fn,oh=new zn,Br=new Mt,vi=new is,Co=new is,Xn=new Mt,Dn=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kd(t)?Ho:Vo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,n){return Pi.makeTranslation(t,e,n),this.applyMatrix4(Pi),this}scale(t,e,n){return Pi.makeScale(t,e,n),this.applyMatrix4(Pi),this}lookAt(t){return oh.lookAt(t),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new an(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Mt(-1/0,-1/0,-1/0),new Mt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Xn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Xn),Xn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Xn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Mt,1/0);return}if(t){let n=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(Xn.addVectors(vi.min,Co.min),vi.expandByPoint(Xn),Xn.addVectors(vi.max,Co.max),vi.expandByPoint(Xn)):(vi.expandByPoint(Co.min),vi.expandByPoint(Co.max))}vi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xn.fromBufferAttribute(a,l),c&&(Br.fromBufferAttribute(t,l),Xn.add(Br)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Wi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let it=0;it<n.count;it++)a[it]=new Mt,c[it]=new Mt;let h=new Mt,u=new Mt,f=new Mt,d=new on,g=new on,x=new on,p=new Mt,m=new Mt;function v(it,W,Z){l[it]=l[W]=l[Z]=1,h.fromBufferAttribute(n,it),u.fromBufferAttribute(n,W),f.fromBufferAttribute(n,Z),d.fromBufferAttribute(r,it),g.fromBufferAttribute(r,W),x.fromBufferAttribute(r,Z),u.sub(h),f.sub(h),g.sub(d),x.sub(d);let nt=1/(g.x*x.y-x.x*g.y);isFinite(nt)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(nt),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(nt),a[it].add(p),a[W].add(p),a[Z].add(p),c[it].add(m),c[W].add(m),c[Z].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let it=0,W=E.length;it<W;++it){let Z=E[it],nt=Z.start,tt=Z.count;for(let y=nt,I=nt+tt;y<I;y+=3)v(t.getX(y+0),t.getX(y+1),t.getX(y+2))}let w=new Mt,N=new Mt,P=new Mt,_=new Mt;function S(it){P.fromBufferAttribute(s,it),_.copy(P);let W=a[it];w.copy(W),w.sub(P.multiplyScalar(P.dot(W))).normalize(),N.crossVectors(_,W);let nt=N.dot(c[it])<0?-1:1;o.setXYZW(it,w.x,w.y,w.z,nt)}for(let it=0,W=n.count;it<W;++it)l[it]&&S(it);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Wi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new Mt,r=new Mt,o=new Mt,a=new Mt,c=new Mt,l=new Mt,h=new Mt,u=new Mt;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new Wi(f,h,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ah=new Mt,mp=new Mt,gp=new Ze,Hi=class{constructor(t=new Mt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ah.subVectors(n,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gp.getNormalMatrix(t),s=this.coplanarPoint(ah).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xp=0,Xi=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=fa(),this.name="",this.type="Material",this.blending=so,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wh,this.blendDst=Ah,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ze(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ze(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new on().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new on().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ws=new Mt,lh=new Mt,ka=new Mt,Ga=new Mt,$r=class{constructor(t=new Mt,e=new Mt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ws)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ws.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ws.copy(this.origin).addScaledVector(this.direction,e),ws.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lh.copy(t).add(e).multiplyScalar(.5),ka.copy(e).sub(t).normalize(),Ga.copy(this.origin).sub(lh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ka),a=Ga.dot(this.direction),c=-Ga.dot(ka),l=Ga.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lh).addScaledVector(ka,f),d}intersectSphere(t,e){if(t.radius<0)return null;ws.subVectors(t.center,this.origin);let n=ws.dot(this.direction),s=ws.dot(ws)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ws)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,x=e.y-o.y,p=e.z-o.z,m=n.x-o.x,v=n.y-o.y,E=n.z-o.z,w=Math.abs(c),N=Math.abs(l),P=Math.abs(h),_,S,it,W,Z,nt,tt,y,I,k,C,G;if(w>=N&&w>=P?(it=c,nt=u,I=g,G=m,c>=0?(_=l,S=h,W=f,Z=d,tt=x,y=p,k=v,C=E):(_=h,S=l,W=d,Z=f,tt=p,y=x,k=E,C=v)):N>=P?(it=l,nt=f,I=x,G=v,l>=0?(_=h,S=c,W=d,Z=u,tt=p,y=g,k=E,C=m):(_=c,S=h,W=u,Z=d,tt=g,y=p,k=m,C=E)):(it=h,nt=d,I=p,G=E,h>=0?(_=c,S=l,W=u,Z=f,tt=g,y=x,k=m,C=v):(_=l,S=c,W=f,Z=u,tt=x,y=g,k=v,C=m)),it===0)return null;let T=_/it,z=S/it,V=1/it,ht=W-T*nt,Ct=Z-z*nt,j=tt-T*I,Rt=y-z*I,wt=k-T*G,mt=C-z*G,St=wt*Rt-mt*j,Y=ht*mt-Ct*wt,xt=j*Ct-Rt*ht;if(s){if(St<0||Y<0||xt<0)return null}else if((St<0||Y<0||xt<0)&&(St>0||Y>0||xt>0))return null;let L=St+Y+xt;if(L===0)return null;let R=V*(St*nt+Y*I+xt*G);return(L>0?R<0:R>0)?null:this.at(R/L,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yu=new fn,ur=new $r,Va=new ss,Zu=new Mt,Ha=new Mt,Wa=new Mt,Xa=new Mt,ch=new Mt,qa=new Mt,Ju=new Mt,Ya=new Mt,xn=class extends zn{constructor(t=new Dn,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ch.fromBufferAttribute(u,t),o?qa.addScaledVector(ch,h):qa.addScaledVector(ch.sub(e),h))}e.add(qa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),ur.copy(t.ray).recast(t.near),!(Va.containsPoint(ur.origin)===!1&&(ur.intersectSphere(Va,Zu)===null||ur.origin.distanceToSquared(Zu)>(t.far-t.near)**2))&&(Yu.copy(r).invert(),ur.copy(t.ray).applyMatrix4(Yu),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ur)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),E=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let w=v,N=E;w<N;w+=3){let P=a.getX(w),_=a.getX(w+1),S=a.getX(w+2);s=Za(this,m,t,n,l,h,u,P,_,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),E=a.getX(p+1),w=a.getX(p+2);s=Za(this,o,t,n,l,h,u,v,E,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),E=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let w=v,N=E;w<N;w+=3){let P=w,_=w+1,S=w+2;s=Za(this,m,t,n,l,h,u,P,_,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let v=p,E=p+1,w=p+2;s=Za(this,o,t,n,l,h,u,v,E,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function _p(i,t,e,n,s,r,o,a){let c;if(t.side===$n?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ks,a),c===null)return null;Ya.copy(a),Ya.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ya);return l<e.near||l>e.far?null:{distance:l,point:Ya.clone(),object:i}}function Za(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ha),i.getVertexPosition(c,Wa),i.getVertexPosition(l,Xa);let h=_p(i,t,e,n,Ha,Wa,Xa,Ju);if(h){let u=new Mt;Ws.getBarycoord(Ju,Ha,Wa,Xa,u),s&&(h.uv=Ws.getInterpolatedAttribute(s,a,c,l,u,new on)),r&&(h.uv1=Ws.getInterpolatedAttribute(r,a,c,l,u,new on)),o&&(h.normal=Ws.getInterpolatedAttribute(o,a,c,l,u,new Mt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new Mt,materialIndex:0};Ws.getNormal(Ha,Wa,Xa,f.normal),h.face=f,h.barycoord=u}return h}var Wo=class extends li{constructor(t=null,e=1,n=1,s,r,o,a,c,l=qn,h=qn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xo=class extends Wi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new fn,$u=new fn,Ja=[],Ku=new is,vp=new fn,Ro=new xn,Io=new ss,Xs=class extends xn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),Ku.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(Ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),Io.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(n),t.ray.intersectsSphere(Io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),$u.multiplyMatrices(n,zr),Ro.matrixWorld=$u,Ro.raycast(t,Ja);for(let o=0,a=Ja.length;o<a;o++){let c=Ja[o];c.instanceId=r,c.object=this,e.push(c)}Ja.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wo(new Float32Array(s*this.count),s,this.count,Hl,Ui));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fr=new ss,yp=new on(.5,.5),$a=new Mt,qs=class{constructor(t=new Hi,e=new Hi,n=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Li,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],E=r[13],w=r[14],N=r[15];if(s[0].setComponents(l-o,d-h,m-g,N-v).normalize(),s[1].setComponents(l+o,d+h,m+g,N+v).normalize(),s[2].setComponents(l+a,d+u,m+x,N+E).normalize(),s[3].setComponents(l-a,d-u,m-x,N-E).normalize(),n)s[4].setComponents(c,f,p,w).normalize(),s[5].setComponents(l-c,d-f,m-p,N-w).normalize();else if(s[4].setComponents(l-c,d-f,m-p,N-w).normalize(),e===Li)s[5].setComponents(l+c,d+f,m+p,N+w).normalize();else if(e===qr)s[5].setComponents(c,f,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(t){fr.center.set(0,0,0);let e=yp.distanceTo(t.center);return fr.radius=.7071067811865476+e,fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($a.x=s.normal.x>0?t.max.x:t.min.x,$a.y=s.normal.y>0?t.max.y:t.min.y,$a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ju=new fn,_l=class i{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ju.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qs),n[s].setFromProjectionMatrix(ju,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Kr=class extends Xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},vl=new Mt,yl=new Mt,Qu=new fn,Po=new $r,Ka=new ss,hh=new Mt,tf=new Mt,Ml=class extends zn{constructor(t=new Dn,e=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)vl.fromBufferAttribute(e,s-1),yl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=vl.distanceTo(yl);t.setAttribute("lineDistance",new an(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,t.ray.intersectsSphere(Ka)===!1)return;Qu.copy(s).invert(),Po.copy(t.ray).applyMatrix4(Qu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=l){let m=h.getX(x),v=h.getX(x+1),E=ja(this,t,Po,c,m,v,x);E&&e.push(E)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=ja(this,t,Po,c,x,p,g-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=l){let m=ja(this,t,Po,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=ja(this,t,Po,c,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ja(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(vl.fromBufferAttribute(a,s),yl.fromBufferAttribute(a,r),e.distanceSqToSegment(vl,yl,hh,tf)>n)return;hh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(hh);if(!(l<t.near||l>t.far))return{distance:l,point:tf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ef=new Mt,nf=new Mt,qo=class extends Ml{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ef.fromBufferAttribute(e,s),nf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ef.distanceTo(nf);t.setAttribute("lineDistance",new an(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var dr=class extends Xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sf=new fn,gh=new $r,Qa=new ss,tl=new Mt,jr=class extends zn{constructor(t=new Dn,e=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,t.ray.intersectsSphere(Qa)===!1)return;sf.copy(s).invert(),gh.copy(t.ray).applyMatrix4(sf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=l.getX(g);tl.fromBufferAttribute(u,p),rf(tl,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)tl.fromBufferAttribute(u,g),rf(tl,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rf(i,t,e,n,s,r,o){let a=gh.distanceSqToPoint(i);if(a<e){let c=new Mt;gh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Yo=class extends li{constructor(t=[],e=xr,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qr=class extends li{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Es=class extends li{constructor(t,e,n=qi,s,r,o,a=qn,c=qn,l,h=Ts,u=1){if(h!==Ts&&h!==Rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zo=class extends Es{constructor(t,e=qi,n=xr,s,r,o=qn,a=qn,c,l=Ts){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jo=class extends li{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},to=class i extends Dn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new an(l,3)),this.setAttribute("normal",new an(h,3)),this.setAttribute("uv",new an(u,2));function g(x,p,m,v,E,w,N,P,_,S,it){let W=w/_,Z=N/S,nt=w/2,tt=N/2,y=P/2,I=_+1,k=S+1,C=0,G=0,T=new Mt;for(let z=0;z<k;z++){let V=z*Z-tt;for(let ht=0;ht<I;ht++){let Ct=ht*W-nt;T[x]=Ct*v,T[p]=V*E,T[m]=y,l.push(T.x,T.y,T.z),T[x]=0,T[p]=0,T[m]=P>0?1:-1,h.push(T.x,T.y,T.z),u.push(ht/_),u.push(1-z/S),C+=1}}for(let z=0;z<S;z++)for(let V=0;V<_;V++){let ht=f+V+I*z,Ct=f+V+I*(z+1),j=f+(V+1)+I*(z+1),Rt=f+(V+1)+I*z;c.push(ht,Ct,Rt),c.push(Ct,j,Rt),G+=6}a.addGroup(d,G,it),d+=G,f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Di=class i extends Dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*f-o;for(let E=0;E<l;E++){let w=E*u-r;g.push(w,-v,0),x.push(0,0,1),p.push(E/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let E=v+l*m,w=v+l*(m+1),N=v+1+l*(m+1),P=v+1+l*m;d.push(E,w,P),d.push(w,N,P)}this.setIndex(d),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(x,3)),this.setAttribute("uv",new an(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var $o=class i extends Dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new Mt,f=new Mt,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],E=m/n,w=o+E*a,N=t*Math.cos(w),P=Math.sqrt(t*t-N*N),_=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let it=S/e,W=s+it*r;u.x=-P*Math.cos(W),u.y=N,u.z=P*Math.sin(W),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(it+_,1-E),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let E=h[m][v+1],w=h[m][v],N=h[m+1][v],P=h[m+1][v+1];(m!==0||o>0)&&d.push(E,w,P),(m!==n-1||c<Math.PI)&&d.push(w,N,P)}this.setIndex(d),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(x,3)),this.setAttribute("uv",new an(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(of(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(of(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ni(i){let t={};for(let e=0;e<i.length;e++){let n=vr(i[e]);for(let s in n)t[s]=n[s]}return t}function of(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rn.workingColorSpace}var jf={clone:vr,merge:ni},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ni=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=Mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new on().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bl=class extends Ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ys=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new on(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rs=class extends Xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new on(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=Ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sl=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function el(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends Zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ph:r=t,a=2*e-n;break;case mh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ph:o=t,c=2*n-e;break;case mh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,E=(-1-d)*p+(1.5+d)*x+.5*g,w=d*p-d*x;for(let N=0;N!==a;++N)r[N]=m*o[h+N]+v*o[l+N]+E*o[c+N]+w*o[u+N];return r}},Tl=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},El=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cl=class extends Zs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),x=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*x+o[c+p]*g;return r}let f=a*2,d=t-1;for(let g=0;g!==a;++g){let x=o[l+g],p=o[c+g],m=d*f+g*2,v=u[m],E=u[m+1],w=t*f+g*2,N=h[w],P=h[w+1],_=Ap(n,e,v,N,s);r[g]=Qf(_,x,E,P,p)}return r}};function Qf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ap(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Qf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=wp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Mi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kr(e,this.TimeBufferType),this.values=kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:kr(t.times,Array),values:kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),el(t.settings)&&(n.settings={inTangents:kr(t.settings.inTangents,Array),outTangents:kr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Do:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case sl:e=this.InterpolantFactoryMethodSmooth;break;case fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;el(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;el(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){qe("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){qe("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&jd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){qe("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,el(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function af(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function lf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=pl;var Js=class extends Mi{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Do;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}};Rl.prototype.ValueTypeName="color";var Il=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}};Il.prototype.ValueTypeName="number";var Pl=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)es.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ko=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};Ko.prototype.ValueTypeName="quaternion";Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends Mi{constructor(t,e,n){super(t,e,n)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Do;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},td=new Dl,Nl=class{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},jo=class extends eo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uh=new fn,cf=new Mt,hf=new Mt,Qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new on(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new fn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new on(1,1),this._viewportCount=1,this._viewports=[new wn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(cf),hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===qr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nl=new Mt,il=new es,ji=new Mt,ta=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fn,this.projectionMatrix=new fn,this.projectionMatrixInverse=new fn,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nl,il,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(nl,il,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hs=new Mt,uf=new on,ff=new on,Qn=class extends ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(Hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z)}getViewSize(t,e){return this.getViewBounds(t,uf,ff),e.subVectors(ff,uf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xh=class extends Qo{constructor(){super(new Qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Oo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ea=class extends eo{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var na=class extends ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_h=class extends Qo{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new _h}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Gr=-90,Vr=1,no=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(Gr,Vr,t,e);s.layers=this.layers,this.add(s);let r=new Qn(Gr,Vr,t,e);r.layers=this.layers,this.add(r);let o=new Qn(Gr,Vr,t,e);o.layers=this.layers,this.add(o);let a=new Qn(Gr,Vr,t,e);a.layers=this.layers,this.add(a);let c=new Qn(Gr,Vr,t,e);c.layers=this.layers,this.add(c);let l=new Qn(Gr,Vr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ul=class extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yh="\\[\\]\\.:\\/",Tp=new RegExp("["+Yh+"]","g"),Zh="[^"+Yh+"]",Ep="[^"+Yh.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",Zh),Rp=/(WCOD+)?/.source.replace("WCOD",Ep),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),Pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),Lp=new RegExp("^"+Cp+Rp+Ip+Pp+"$"),Dp=["material","materials","bones","map"],vh=class{constructor(t,e,n){let s=n||bn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},bn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tp,"")}static parseTrackName(t){let e=Lp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bn.Composite=vh;bn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bn.prototype.GetterByBindingType=[bn.prototype._getValue_direct,bn.prototype._getValue_array,bn.prototype._getValue_arrayElement,bn.prototype._getValue_toArray];bn.prototype.SetterByBindingTypeAndVersioning=[[bn.prototype._setValue_direct,bn.prototype._setValue_direct_setNeedsUpdate,bn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_array,bn.prototype._setValue_array_setNeedsUpdate,bn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_arrayElement,bn.prototype._setValue_arrayElement_setNeedsUpdate,bn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_fromArray,bn.prototype._setValue_fromArray_setNeedsUpdate,bn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r_=new Float32Array(1);var tu=class tu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};tu.prototype.isMatrix2=!0;var yh=tu;function Jh(i,t,e,n){let s=Np(n);switch(e){case Bh:return i*t;case Hl:return i*t/s.components*s.byteLength;case Wl:return i*t/s.components*s.byteLength;case Qs:return i*t*2/s.components*s.byteLength;case Xl:return i*t*2/s.components*s.byteLength;case zh:return i*t*3/s.components*s.byteLength;case Zi:return i*t*4/s.components*s.byteLength;case ql:return i*t*4/s.components*s.byteLength;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:case $l:return Math.max(i,16)*Math.max(t,8)/4;case Yl:case Jl:return Math.max(i,8)*Math.max(t,8)/2;case Kl:case jl:case tc:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ql:case ca:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xc:case _c:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yc:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ha:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Np(i){switch(i){case gi:case Nh:return{byteLength:1,components:1};case ao:case Uh:case Yi:return{byteLength:2,components:1};case Gl:case Vl:return{byteLength:2,components:4};case qi:case kl:case Ui:return{byteLength:4,components:1};case Fh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fp(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,Kp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,om=`#define PI 3.141592653589793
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
} // validated`,am=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Nm=`uniform sampler2D dfgLUT;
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
}`,Um=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qm=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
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
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M0=`float getShadowMask() {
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
}`,b0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,w0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,T0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform float backgroundBlurriness;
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,W0=`#define DISTANCE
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
}`,X0=`#define DISTANCE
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,K0=`uniform vec3 diffuse;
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
}`,j0=`#define LAMBERT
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
}`,Q0=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,ag=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,dg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,tn={alphahash_fragment:Op,alphahash_pars_fragment:Bp,alphamap_fragment:zp,alphamap_pars_fragment:kp,alphatest_fragment:Gp,alphatest_pars_fragment:Vp,aomap_fragment:Hp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:Yp,beginnormal_vertex:Zp,bsdfs:Jp,iridescence_fragment:$p,bumpmap_pars_fragment:Kp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:tm,clipping_planes_vertex:em,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:om,defaultnormal_vertex:am,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:um,colorspace_fragment:fm,colorspace_pars_fragment:dm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Cm,envmap_vertex:_m,fog_vertex:vm,fog_pars_vertex:ym,fog_fragment:Mm,fog_pars_fragment:bm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:wm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Tm,lights_pars_begin:Em,lights_toon_fragment:Rm,lights_toon_pars_fragment:Im,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Nm,lights_fragment_begin:Um,lights_fragment_maps:Fm,lights_fragment_end:Om,lightprobes_pars_fragment:Bm,logdepthbuf_fragment:zm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Vm,map_fragment:Hm,map_pars_fragment:Wm,map_particle_fragment:Xm,map_particle_pars_fragment:qm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:Zm,morphinstance_vertex:Jm,morphcolor_vertex:$m,morphnormal_vertex:Km,morphtarget_pars_vertex:jm,morphtarget_vertex:Qm,normal_fragment_begin:t0,normal_fragment_maps:e0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:s0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:a0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:c0,opaque_fragment:h0,packing:u0,premultiplied_alpha_fragment:f0,project_vertex:d0,dithering_fragment:p0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:x0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:v0,shadowmap_vertex:y0,shadowmask_pars_fragment:M0,skinbase_vertex:b0,skinning_pars_vertex:S0,skinning_vertex:w0,skinnormal_vertex:A0,specularmap_fragment:T0,specularmap_pars_fragment:E0,tonemapping_fragment:C0,tonemapping_pars_fragment:R0,transmission_fragment:I0,transmission_pars_fragment:P0,uv_pars_fragment:L0,uv_pars_vertex:D0,uv_vertex:N0,worldpos_vertex:U0,background_vert:F0,background_frag:O0,backgroundCube_vert:B0,backgroundCube_frag:z0,cube_vert:k0,cube_frag:G0,depth_vert:V0,depth_frag:H0,distance_vert:W0,distance_frag:X0,equirect_vert:q0,equirect_frag:Y0,linedashed_vert:Z0,linedashed_frag:J0,meshbasic_vert:$0,meshbasic_frag:K0,meshlambert_vert:j0,meshlambert_frag:Q0,meshmatcap_vert:tg,meshmatcap_frag:eg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:og,meshphysical_frag:ag,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:fg,shadow_frag:dg,sprite_vert:pg,sprite_frag:mg},Se={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new on(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new on(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ls={basic:{uniforms:ni([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:tn.meshbasic_vert,fragmentShader:tn.meshbasic_frag},lambert:{uniforms:ni([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:tn.meshlambert_vert,fragmentShader:tn.meshlambert_frag},phong:{uniforms:ni([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tn.meshphong_vert,fragmentShader:tn.meshphong_frag},standard:{uniforms:ni([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag},toon:{uniforms:ni([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new ke(0)}}]),vertexShader:tn.meshtoon_vert,fragmentShader:tn.meshtoon_frag},matcap:{uniforms:ni([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:tn.meshmatcap_vert,fragmentShader:tn.meshmatcap_frag},points:{uniforms:ni([Se.points,Se.fog]),vertexShader:tn.points_vert,fragmentShader:tn.points_frag},dashed:{uniforms:ni([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tn.linedashed_vert,fragmentShader:tn.linedashed_frag},depth:{uniforms:ni([Se.common,Se.displacementmap]),vertexShader:tn.depth_vert,fragmentShader:tn.depth_frag},normal:{uniforms:ni([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:tn.meshnormal_vert,fragmentShader:tn.meshnormal_frag},sprite:{uniforms:ni([Se.sprite,Se.fog]),vertexShader:tn.sprite_vert,fragmentShader:tn.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tn.background_vert,fragmentShader:tn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:tn.backgroundCube_vert,fragmentShader:tn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tn.cube_vert,fragmentShader:tn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tn.equirect_vert,fragmentShader:tn.equirect_frag},distance:{uniforms:ni([Se.common,Se.displacementmap,{referencePosition:{value:new Mt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tn.distance_vert,fragmentShader:tn.distance_frag},shadow:{uniforms:ni([Se.lights,Se.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:tn.shadow_vert,fragmentShader:tn.shadow_frag}};ls.physical={uniforms:ni([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new on(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new on},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new on},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag};var Sc={r:0,b:0,g:0},gg=new fn,Sd=new Ze;Sd.set(-1,0,0,0,1,0,0,0,1);function xg(i,t,e,n,s,r){let o=new ke(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let w=v.backgroundBlurriness>0;E=t.get(E,w)}return E}function g(v){let E=!1,w=d(v);w===null?p(o,a):w&&w.isColor&&(p(w,1),E=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?e.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,E){let w=d(E);w&&w.isCubeTexture?(l===void 0&&(l=new xn(new to(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:vr(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(N,P,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(E.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sd),l.material.toneMapped=rn.getTransfer(w.colorSpace)!==mn,(h!==w||u!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,u=w.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new xn(new Di(2,2),new Ni({name:"BackgroundMaterial",uniforms:vr(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=rn.getTransfer(w.colorSpace)!==mn,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,u=w.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,E){v.getRGB(Sc,qh(i)),e.buffers.color.setClear(Sc.r,Sc.g,Sc.b,E,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,E=1){o.set(v),a=E,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:g,addToRenderList:x,dispose:m}}function _g(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(Z,nt,tt,y,I){let k=!1,C=u(Z,y,tt,nt);r!==C&&(r=C,l(r.object)),k=d(Z,y,tt,I),k&&g(Z,y,tt,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,w(Z,nt,tt,y),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function l(Z){return i.bindVertexArray(Z)}function h(Z){return i.deleteVertexArray(Z)}function u(Z,nt,tt,y){let I=y.wireframe===!0,k=n[nt.id];k===void 0&&(k={},n[nt.id]=k);let C=Z.isInstancedMesh===!0?Z.id:0,G=k[C];G===void 0&&(G={},k[C]=G);let T=G[tt.id];T===void 0&&(T={},G[tt.id]=T);let z=T[I];return z===void 0&&(z=f(c()),T[I]=z),z}function f(Z){let nt=[],tt=[],y=[];for(let I=0;I<e;I++)nt[I]=0,tt[I]=0,y[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:nt,enabledAttributes:tt,attributeDivisors:y,object:Z,attributes:{},index:null}}function d(Z,nt,tt,y){let I=r.attributes,k=nt.attributes,C=0,G=tt.getAttributes();for(let T in G)if(G[T].location>=0){let V=I[T],ht=k[T];if(ht===void 0&&(T==="instanceMatrix"&&Z.instanceMatrix&&(ht=Z.instanceMatrix),T==="instanceColor"&&Z.instanceColor&&(ht=Z.instanceColor)),V===void 0||V.attribute!==ht||ht&&V.data!==ht.data)return!0;C++}return r.attributesNum!==C||r.index!==y}function g(Z,nt,tt,y){let I={},k=nt.attributes,C=0,G=tt.getAttributes();for(let T in G)if(G[T].location>=0){let V=k[T];V===void 0&&(T==="instanceMatrix"&&Z.instanceMatrix&&(V=Z.instanceMatrix),T==="instanceColor"&&Z.instanceColor&&(V=Z.instanceColor));let ht={};ht.attribute=V,V&&V.data&&(ht.data=V.data),I[T]=ht,C++}r.attributes=I,r.attributesNum=C,r.index=y}function x(){let Z=r.newAttributes;for(let nt=0,tt=Z.length;nt<tt;nt++)Z[nt]=0}function p(Z){m(Z,0)}function m(Z,nt){let tt=r.newAttributes,y=r.enabledAttributes,I=r.attributeDivisors;tt[Z]=1,y[Z]===0&&(i.enableVertexAttribArray(Z),y[Z]=1),I[Z]!==nt&&(i.vertexAttribDivisor(Z,nt),I[Z]=nt)}function v(){let Z=r.newAttributes,nt=r.enabledAttributes;for(let tt=0,y=nt.length;tt<y;tt++)nt[tt]!==Z[tt]&&(i.disableVertexAttribArray(tt),nt[tt]=0)}function E(Z,nt,tt,y,I,k,C){C===!0?i.vertexAttribIPointer(Z,nt,tt,I,k):i.vertexAttribPointer(Z,nt,tt,y,I,k)}function w(Z,nt,tt,y){x();let I=y.attributes,k=tt.getAttributes(),C=nt.defaultAttributeValues;for(let G in k){let T=k[G];if(T.location>=0){let z=I[G];if(z===void 0&&(G==="instanceMatrix"&&Z.instanceMatrix&&(z=Z.instanceMatrix),G==="instanceColor"&&Z.instanceColor&&(z=Z.instanceColor)),z!==void 0){let V=z.normalized,ht=z.itemSize,Ct=t.get(z);if(Ct===void 0)continue;let j=Ct.buffer,Rt=Ct.type,wt=Ct.bytesPerElement,mt=Rt===i.INT||Rt===i.UNSIGNED_INT||z.gpuType===kl;if(z.isInterleavedBufferAttribute){let St=z.data,Y=St.isInterleavedBuffer===!0?St.stride:St.itemSize,xt=z.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let L=0;L<T.locationSize;L++)m(T.location+L,St.meshPerAttribute);Z.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let L=0;L<T.locationSize;L++)p(T.location+L);i.bindBuffer(i.ARRAY_BUFFER,j);for(let L=0;L<T.locationSize;L++)E(T.location+L,ht/T.locationSize,Rt,V,Y*wt,(xt+ht/T.locationSize*L)*wt,mt)}else{if(z.isInstancedBufferAttribute){for(let St=0;St<T.locationSize;St++)m(T.location+St,z.meshPerAttribute);Z.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let St=0;St<T.locationSize;St++)p(T.location+St);i.bindBuffer(i.ARRAY_BUFFER,j);for(let St=0;St<T.locationSize;St++)E(T.location+St,ht/T.locationSize,Rt,V,ht*wt,ht/T.locationSize*St*wt,mt)}}else if(C!==void 0){let V=C[G];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(T.location,V);break;case 3:i.vertexAttrib3fv(T.location,V);break;case 4:i.vertexAttrib4fv(T.location,V);break;default:i.vertexAttrib1fv(T.location,V)}}}}v()}function N(){it();for(let Z in n){let nt=n[Z];for(let tt in nt){let y=nt[tt];for(let I in y){let k=y[I];for(let C in k)h(k[C].object),delete k[C];delete y[I]}}delete n[Z]}}function P(Z){if(n[Z.id]===void 0)return;let nt=n[Z.id];for(let tt in nt){let y=nt[tt];for(let I in y){let k=y[I];for(let C in k)h(k[C].object),delete k[C];delete y[I]}}delete n[Z.id]}function _(Z){for(let nt in n){let tt=n[nt];for(let y in tt){let I=tt[y];if(I[Z.id]===void 0)continue;let k=I[Z.id];for(let C in k)h(k[C].object),delete k[C];delete I[Z.id]}}}function S(Z){for(let nt in n){let tt=n[nt],y=Z.isInstancedMesh===!0?Z.id:0,I=tt[y];if(I!==void 0){for(let k in I){let C=I[k];for(let G in C)h(C[G].object),delete C[G];delete I[k]}delete tt[y],Object.keys(tt).length===0&&delete n[nt]}}}function it(){W(),o=!0,r!==s&&(r=s,l(r.object))}function W(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:it,resetDefaultState:W,dispose:N,releaseStatesOfGeometry:P,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function vg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Zi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==gi&&_!==Ui&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ze("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:w,maxSamples:N,samples:P}}function Mg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Hi,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,E=v*4,w=m.clippingState||null;c.value=w,w=h(g,f,E,d);for(let N=0;N!==E;++N)w[N]=e[N];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,w=d;E!==x;++E,w+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var ma=class extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new to(5,5,5),r=new Ni({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:mr});r.uniforms.tEquirect.value=e;let o=new xn(s,r),a=e.minFilter;return e.minFilter===Cs&&(e.minFilter=ai),new no(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ed=256,bg=3,Sg=20,wd=256,Ad=16,wg=3,Ag=new Mt,Tg=new ke,Ac=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new no(1,10,null),this._boxMesh=new xn(new to(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ag}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Tg));let p=new no(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ed,$f(t))}_fromTexture(t,e){t.mapping===xr||t.mapping===ro?this._setSize(t.image.length===0?ed:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nd(t,!1,!1),n=Math.log2(t)-bg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===xr||t.mapping===ro?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=id()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Eg(),this._integrationMaterial=Cg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ad);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-wg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(wd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function nd(i,t,e){return new ma(i,{minFilter:Cs,generateMipmaps:t,type:Yi,colorSpace:No,depthBuffer:e})}function ga(i,t,e){return new Ni({name:i,uniforms:t,vertexShader:tn.cube_vert,fragmentShader:e,side:$n,blending:mr,depthTest:!1,depthWrite:!1})}function Eg(){return ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wd}u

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
	`)}function Cg(){return ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ad}},`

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
	`)}function Rg(){return ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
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
	`)}function id(){return ga("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sd(){return ga("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ig(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===oo||d===Bl)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new ma(g.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===oo||d===Bl,x=d===xr||d===ro;if(g||x){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ac(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return g&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new Ac(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===oo?f.mapping=xr:d===Bl&&(f.mapping=ro),f}function c(f){let d=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Lo("WebGLRenderer: "+n+" extension not supported."),s}}}function Lg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.array.length:p.array.length/3-1,E=p.count>=65535?Ho:Vo,w=new E(Math.ceil(v/3)*6,1),N=w.array;if(x!==null){let _=x.array;m=x.version;for(let S=0,it=0;S<v;S+=3){let W=_[S+0],Z=_[S+1],nt=_[S+2];N[it++]=W,N[it++]=Z,N[it++]=Z,N[it++]=nt,N[it++]=nt,N[it++]=W}}else{m=p.version;for(let _=0,S=0;_<v;_+=3){let it=_+0,W=_+1,Z=_+2;N[S++]=it,N[S++]=W,N[S++]=W,N[S++]=Z,N[S++]=Z,N[S++]=it}}w.version=m;let P=r.get(g);P&&t.remove(P),r.set(g,w)}function f(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function Dg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Ng(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ug(i,t,e){let n=new WeakMap,s=new wn;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let it=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",it)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let w=a.attributes.position.count*E,N=1;w>t.maxTextureSize&&(N=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let P=new Float32Array(w*N*4*u),_=new Bo(P,w,N,u);_.type=Ui,_.needsUpdate=!0;let S=E*4;for(let W=0;W<u;W++){let Z=p[W],nt=m[W],tt=v[W],y=w*N*4*W;for(let I=0;I<Z.count;I++){let k=I*S;d===!0&&(s.fromBufferAttribute(Z,I),P[y+k+0]=s.x,P[y+k+1]=s.y,P[y+k+2]=s.z,P[y+k+3]=0),g===!0&&(s.fromBufferAttribute(nt,I),P[y+k+4]=s.x,P[y+k+5]=s.y,P[y+k+6]=s.z,P[y+k+7]=0),x===!0&&(s.fromBufferAttribute(tt,I),P[y+k+8]=s.x,P[y+k+9]=s.y,P[y+k+10]=s.z,P[y+k+11]=tt.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new on(w,N)},n.set(a,f),a.addEventListener("dispose",it)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Fg(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Og={[Th]:"LINEAR_TONE_MAPPING",[Eh]:"REINHARD_TONE_MAPPING",[Ch]:"CINEON_TONE_MAPPING",[Rh]:"ACES_FILMIC_TONE_MAPPING",[Ph]:"AGX_TONE_MAPPING",[Lh]:"NEUTRAL_TONE_MAPPING",[Ih]:"CUSTOM_TONE_MAPPING"};function Bg(i,t,e,n,s,r){let o=new yi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Dn;h.setAttribute("position",new an([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new an([0,2,0,0,2,0],2));let u=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new xn(h,u),d=new na(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,v=null,E=[],w=!1;this.setSize=function(N,P){o.setSize(N,P),a!==null&&a.setSize(N,P),c!==null&&c.setSize(N,P);for(let _=0;_<E.length;_++){let S=E[_];S.setSize&&S.setSize(N,P)}},this.setEffects=function(N){E=N,w=E.length>0&&E[0].isRenderPass===!0;let P=o.width,_=o.height;E.length>0&&a===null&&(a=new yi(P,_,{type:Yi,depthBuffer:!1,stencilBuffer:!1}),c=new yi(P,_,{type:Yi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&E.some(it=>it.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new Es(P,_),r===!0&&(l.format=Rs,l.type=_r)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let it=0;it<E.length;it++){let W=E[it];W.setSize&&W.setSize(P,_),S&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(l)}},this.begin=function(N,P){if(p||N.toneMapping===os&&E.length===0)return!1;if(v=P,P!==null){let _=P.width,S=P.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return w===!1&&N.setRenderTarget(o),m=N.toneMapping,N.toneMapping=os,!0},this.hasRenderPass=function(){return w},this.end=function(N,P){N.toneMapping=m,p=!0;let _=o,S=a;for(let it=0;it<E.length;it++){let W=E[it];W.enabled!==!1&&(W.render(N,S,_,P),W.needsSwap!==!1&&(_=S,S=S===a?c:a))}if(g!==N.outputColorSpace||x!==N.toneMapping){g=N.outputColorSpace,x=N.toneMapping,u.defines={},rn.getTransfer(g)===mn&&(u.defines.SRGB_TRANSFER="");let it=Og[x];it&&(u.defines[it]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,N.setRenderTarget(v),N.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Td=new li,Ed=new Es(1,1),Cd=new Zo(1),Rd=new Bo,Id=new xl,Pd=new Yo,rd=[],od=[],ad=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function co(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function kn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ec(i,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2fv(this.addr,t),Gn(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(kn(e,t))return;i.uniform3fv(this.addr,t),Gn(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4fv(this.addr,t),Gn(e,t)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),Gn(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;ld.set(n),i.uniformMatrix3fv(this.addr,!1,ld),Gn(e,n)}}function Xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;ad.set(n),i.uniformMatrix4fv(this.addr,!1,ad),Gn(e,n)}}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2iv(this.addr,t),Gn(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3iv(this.addr,t),Gn(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4iv(this.addr,t),Gn(e,t)}}function $g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2uiv(this.addr,t),Gn(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3uiv(this.addr,t),Gn(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4uiv(this.addr,t),Gn(e,t)}}function Cc(i){return i.version===0&&(i.compareFunction=Vh,i.needsUpdate=!0),i}function t1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cc(Ed):r=Td,e.setTexture2D(t||r,s)}function e1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Id,s)}function n1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cc(Cd):r=Pd,e.setTextureCube(t||r,s)}function i1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rd,s)}function s1(i){switch(i){case 5126:return zg;case 35664:return kg;case 35665:return Gg;case 35666:return Vg;case 35674:return Hg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return $g;case 36294:return Kg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}function r1(i,t){i.uniform1fv(this.addr,t)}function o1(i,t){let e=co(t,this.size,2);i.uniform2fv(this.addr,e)}function a1(i,t){let e=co(t,this.size,3);i.uniform3fv(this.addr,e)}function l1(i,t){let e=co(t,this.size,4);i.uniform4fv(this.addr,e)}function c1(i,t){let e=co(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function h1(i,t){let e=co(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function u1(i,t){let e=co(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f1(i,t){i.uniform1iv(this.addr,t)}function d1(i,t){i.uniform2iv(this.addr,t)}function p1(i,t){i.uniform3iv(this.addr,t)}function m1(i,t){i.uniform4iv(this.addr,t)}function g1(i,t){i.uniform1uiv(this.addr,t)}function x1(i,t){i.uniform2uiv(this.addr,t)}function _1(i,t){i.uniform3uiv(this.addr,t)}function v1(i,t){i.uniform4uiv(this.addr,t)}function y1(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Cc(Ed):o=Td;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function M1(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Id,r[o])}function b1(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Cc(Cd):o=Pd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function S1(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rd,r[o])}function w1(i){switch(i){case 5126:return r1;case 35664:return o1;case 35665:return a1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return x1;case 36295:return _1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return S1}}var iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s1(e.type)}},su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w1(e.type)}},ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},eu=/(\w+)(\])?(\[|\.)?/g;function hd(i,t){i.seq.push(t),i.map[t.id]=t}function A1(i,t,e){let n=i.name,s=n.length;for(eu.lastIndex=0;;){let r=eu.exec(n),o=eu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){hd(e,l===void 0?new iu(a,i,t):new su(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ru(a),hd(e,u)),e=u}}}var lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);A1(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ud(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var T1=37297,E1=0;function C1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var fd=new Ze;function R1(i){rn._getMatrix(fd,rn.workingColorSpace,i);let t=`mat3( ${fd.elements.map(e=>e.toFixed(4))} )`;switch(rn.getTransfer(i)){case Uo:return[t,"LinearTransferOETF"];case mn:return[t,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+C1(i.getShaderSource(t),a)}else return r}function I1(i,t){let e=R1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var P1={[Th]:"Linear",[Eh]:"Reinhard",[Ch]:"Cineon",[Rh]:"ACESFilmic",[Ph]:"AgX",[Lh]:"Neutral",[Ih]:"Custom"};function L1(i,t){let e=P1[t];return e===void 0?(ze("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wc=new Mt;function D1(){rn.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),t=wc.y.toFixed(4),e=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function U1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function F1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function pa(i){return i!==""}function pd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function md(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(i){return i.replace(O1,B1)}function B1(i,t){let e=tn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ou(e)}var z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(i){return i.replace(z1,k1)}function k1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var G1={[pr]:"SHADOWMAP_TYPE_PCF",[io]:"SHADOWMAP_TYPE_VSM"};function V1(i){return G1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H1={[ro]:"ENVMAP_MODE_REFRACTION"};function W1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X1={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[Nf]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};function q1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":X1[i.combine]||"ENVMAP_BLENDING_NONE"}function Y1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=V1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=W1(e),u=q1(e),f=N1(e),d=U1(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(pa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(pa).join(`
`),p.length>0&&(p+=`
`)):(x=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),p=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?tn.tonemapping_pars_fragment:"",e.toneMapping!==os?L1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",tn.colorspace_pars_fragment,I1("linearToOutputTexel",e.outputColorSpace),D1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pa).join(`
`)),o=ou(o),o=pd(o,e),o=md(o,e),a=ou(a),a=pd(a,e),a=md(a,e),o=gd(o),a=gd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+o,E=m+p+a,w=ud(s,s.VERTEX_SHADER,v),N=ud(s,s.FRAGMENT_SHADER,E);s.attachShader(g,w),s.attachShader(g,N),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(W){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(g)||"",nt=s.getShaderInfoLog(w)||"",tt=s.getShaderInfoLog(N)||"",y=Z.trim(),I=nt.trim(),k=tt.trim(),C=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,N);else{let T=dd(s,w,"vertex"),z=dd(s,N,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+y+`
`+T+`
`+z)}else y!==""?ze("WebGLProgram: Program Info Log:",y):(I===""||k==="")&&(G=!1);G&&(W.diagnostics={runnable:C,programLog:y,vertexShader:{log:I,prefix:x},fragmentShader:{log:k,prefix:p}})}s.deleteShader(w),s.deleteShader(N),_=new lo(s,g),S=F1(s,g)}let _;this.getUniforms=function(){return _===void 0&&P(this),_};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let it=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return it===!1&&(it=s.getProgramParameter(g,T1)),it},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=N,this}var Z1=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lu(t),e.set(t,n)),n}},lu=class{constructor(t){this.id=Z1++,this.code=t,this.usedTimes=0}};function J1(i){return i===Qs||i===ca||i===ha}function $1(i,t,e,n,s,r){let o=new zo,a=new au,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,S,it,W,Z,nt){let tt=W.fog,y=Z.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?W.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,C=t.get(_.envMap||I,k),G=f[_.type],T=n.precision;_.precision!==null&&(T=n.getMaxPrecision(_.precision),T!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",T,"instead."));let z=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,V=z!==void 0?z.length:0,ht=0;y.morphAttributes.position!==void 0&&(ht=1),y.morphAttributes.normal!==void 0&&(ht=2),y.morphAttributes.color!==void 0&&(ht=3);let Ct,j,Rt,wt;if(G){let me=ls[G];Ct=me.vertexShader,j=me.fragmentShader}else{Ct=_.vertexShader,j=_.fragmentShader;let me=a.getVertexShaderStage(_),cn=a.getFragmentShaderStage(_);a.update(_,me,cn),Rt=me.id,wt=cn.id}let mt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Y=Z.isInstancedMesh===!0,xt=Z.isBatchedMesh===!0,L=!!_.map,R=!!_.matcap,X=!!C,Q=X&&C.isPMREMTexture===!0,bt=!!_.aoMap,lt=!!_.lightMap,rt=!!_.bumpMap&&_.wireframe===!1,gt=!!_.normalMap,st=!!_.displacementMap,dt=!!_.emissiveMap,Ut=!!_.metalnessMap,at=!!_.roughnessMap,pt=_.anisotropy>0,D=_.clearcoat>0,jt=_.diffuseRoughness>0,Qt=_.dispersion>0,Jt=_.retroreflectivity>0,K=_.iridescence>0,ne=_.sheen>0,Et=_.transmission>0,Ae=pt&&!!_.anisotropyMap,U=D&&!!_.clearcoatMap,b=D&&!!_.clearcoatNormalMap,ot=D&&!!_.clearcoatRoughnessMap,At=jt&&!!_.diffuseRoughnessMap,Dt=K&&!!_.iridescenceMap,te=K&&!!_.iridescenceThicknessMap,ue=ne&&!!_.sheenColorMap,Lt=ne&&!!_.sheenRoughnessMap,zt=!!_.specularMap,le=!!_.specularColorMap,q=!!_.specularIntensityMap,Ft=Et&&!!_.transmissionMap,It=Et&&!!_.thicknessMap,qt=!!_.gradientMap,re=!!_.alphaMap,fe=_.alphaTest>0,Te=!!_.alphaHash,We=!!_.extensions,kt=os;_.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(kt=i.toneMapping);let De=Q?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,Ue={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:Ct,fragmentShader:j,defines:_.defines,customVertexShaderID:Rt,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:T,batching:xt,batchingColor:xt&&Z._colorsTexture!==null,instancing:Y,instancingColor:Y&&Z.instanceColor!==null,instancingMorph:Y&&Z.morphTexture!==null,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:rn.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:L,matcap:R,envMap:X,envMapMode:X&&C.mapping,envMapPMREM:Q,envMapMaxLod:Q?De.length-1:null,envMapSize:Q?De[0].width:null,aoMap:bt,lightMap:lt,bumpMap:rt,normalMap:gt,displacementMap:st,emissiveMap:dt,normalMapObjectSpace:gt&&_.normalMapType===Bf,normalMapTangentSpace:gt&&_.normalMapType===ua,packedNormalMap:gt&&_.normalMapType===ua&&J1(_.normalMap.format),metalnessMap:Ut,roughnessMap:at,anisotropy:pt,anisotropyMap:Ae,clearcoat:D,clearcoatMap:U,clearcoatNormalMap:b,clearcoatRoughnessMap:ot,diffuseRoughness:jt,diffuseRoughnessMap:At,dispersion:Qt,retroreflection:Jt,iridescence:K,iridescenceMap:Dt,iridescenceThicknessMap:te,sheen:ne,sheenColorMap:ue,sheenRoughnessMap:Lt,specularMap:zt,specularColorMap:le,specularIntensityMap:q,transmission:Et,transmissionMap:Ft,thicknessMap:It,gradientMap:qt,opaque:_.transparent===!1&&_.blending===so&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:fe,alphaHash:Te,combine:_.combine,mapUv:L&&d(_.map.channel),aoMapUv:bt&&d(_.aoMap.channel),lightMapUv:lt&&d(_.lightMap.channel),bumpMapUv:rt&&d(_.bumpMap.channel),normalMapUv:gt&&d(_.normalMap.channel),displacementMapUv:st&&d(_.displacementMap.channel),emissiveMapUv:dt&&d(_.emissiveMap.channel),metalnessMapUv:Ut&&d(_.metalnessMap.channel),roughnessMapUv:at&&d(_.roughnessMap.channel),anisotropyMapUv:Ae&&d(_.anisotropyMap.channel),clearcoatMapUv:U&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Dt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:te&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&d(_.sheenRoughnessMap.channel),specularMapUv:zt&&d(_.specularMap.channel),specularColorMapUv:le&&d(_.specularColorMap.channel),specularIntensityMapUv:q&&d(_.specularIntensityMap.channel),transmissionMapUv:Ft&&d(_.transmissionMap.channel),thicknessMapUv:It&&d(_.thicknessMap.channel),alphaMapUv:re&&d(_.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(gt||pt),vertexNormals:!!y.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!y.attributes.uv&&(L||re),fog:!!tt,useFog:_.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||y.attributes.normal===void 0&&gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ht,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:nt.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&it.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:L&&_.map.isVideoTexture===!0&&rn.getTransfer(_.map.colorSpace)===mn,decodeVideoTextureEmissive:dt&&_.emissiveMap.isVideoTexture===!0&&rn.getTransfer(_.emissiveMap.colorSpace)===mn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mi,flipSided:_.side===$n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:We&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&_.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let it in _.defines)S.push(it),S.push(_.defines[it]);return _.isRawShaderMaterial===!1&&(p(S,_),m(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let S=f[_.type],it;if(S){let W=ls[S];it=jf.clone(W.uniforms)}else it=_.uniforms;return it}function E(_,S){let it=h.get(S);return it!==void 0?++it.usedTimes:(it=new Y1(i,S,_,s),l.push(it),h.set(S,it)),it}function w(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function N(_){a.remove(_)}function P(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:N,programs:l,dispose:P}}function K1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function j1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _d(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,x,p,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=p,v.group=m),t++,v}function c(f,d,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let E=a(f,d,g,x,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):e.push(E)}function l(f,d,g,x,p,m){let v=a(f,d,g,x,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||j1),n.length>1&&n.sort(d||_d),s.length>1&&s.sort(d||_d)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Q1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vd,i.set(n,[o])):s>=r.length?(o=new vd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Mt,color:new ke};break;case"SpotLight":e={position:new Mt,direction:new Mt,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Mt,color:new ke,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Mt,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":e={color:new ke,position:new Mt,halfWidth:new Mt,halfHeight:new Mt};break}return i[t.id]=e,e}}}function ex(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new on};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new on};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new on,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var nx=0;function ix(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sx(i){let t=new tx,e=ex(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Mt);let s=new Mt,r=new fn,o=new fn;function a(l){let h=0,u=0,f=0;for(let nt=0;nt<9;nt++)n.probe[nt].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,v=0,E=0,w=0,N=0,P=0,_=0,S=0,it=0,W=0;l.sort(ix);for(let nt=0,tt=l.length;nt<tt;nt++){let y=l[nt],I=y.color,k=y.intensity,C=y.distance,G=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Qs?G=y.shadow.map.texture:G=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)h+=I.r*k,u+=I.g*k,f+=I.b*k;else if(y.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(y.sh.coefficients[T],k);W++}else if(y.isSunLight){let T=t.get(y);if(T.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let z=y.shadow,V=e.get(y);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[g]=V,n.sunShadowMap[g]=G;let ht=z.getViewportCount();for(let Ct=0;Ct<ht;Ct++)n.sunShadowMatrix[x+Ct]=z.getMatrix(Ct),n.sunShadowCascade[x+Ct]=z._cascadeData[Ct];x+=ht,g++}n.sun[d]=T,d++}else if(y.isDirectionalLight){let T=t.get(y);if(T.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let z=y.shadow,V=e.get(y);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=y.shadow.matrix,N++}n.directional[p]=T,p++}else if(y.isSpotLight){let T=t.get(y);T.position.setFromMatrixPosition(y.matrixWorld),T.color.copy(I).multiplyScalar(k),T.distance=C,T.coneCos=Math.cos(y.angle),T.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),T.decay=y.decay,n.spot[v]=T;let z=y.shadow;if(y.map&&(n.spotLightMap[S]=y.map,S++,z.updateMatrices(y),y.castShadow&&it++),n.spotLightMatrix[v]=z.matrix,y.castShadow){let V=e.get(y);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=G,_++}v++}else if(y.isRectAreaLight){let T=t.get(y);T.color.copy(I).multiplyScalar(k),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),n.rectArea[E]=T,E++}else if(y.isPointLight){let T=t.get(y);if(T.color.copy(y.color).multiplyScalar(y.intensity),T.distance=y.distance,T.decay=y.decay,y.castShadow){let z=y.shadow,V=e.get(y);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,V.shadowCameraNear=z.camera.near,V.shadowCameraFar=z.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=y.shadow.matrix,P++}n.point[m]=T,m++}else if(y.isHemisphereLight){let T=t.get(y);T.skyColor.copy(y.color).multiplyScalar(k),T.groundColor.copy(y.groundColor).multiplyScalar(k),n.hemi[w]=T,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let Z=n.hash;(Z.sunLength!==d||Z.directionalLength!==p||Z.pointLength!==m||Z.spotLength!==v||Z.rectAreaLength!==E||Z.hemiLength!==w||Z.numSunShadows!==g||Z.numDirectionalShadows!==N||Z.numPointShadows!==P||Z.numSpotShadows!==_||Z.numSpotMaps!==S||Z.numLightProbes!==W)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-it,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=it,n.numLightProbes=W,Z.sunLength=d,Z.directionalLength=p,Z.pointLength=m,Z.spotLength=v,Z.rectAreaLength=E,Z.hemiLength=w,Z.numSunShadows=g,Z.numDirectionalShadows=N,Z.numPointShadows=P,Z.numSpotShadows=_,Z.numSpotMaps=S,Z.numLightProbes=W,n.version=nx++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let v=0,E=l.length;v<E;v++){let w=l[v];if(w.isSunLight){let N=n.sun[u];N.direction.setFromMatrixPosition(w.matrixWorld),N.direction.transformDirection(m),u++}else if(w.isDirectionalLight){let N=n.directional[f];N.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(m),f++}else if(w.isSpotLight){let N=n.spot[g];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(m),N.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(m),g++}else if(w.isRectAreaLight){let N=n.rectArea[x];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),N.halfWidth.applyMatrix4(o),N.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let N=n.point[d];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let N=n.hemi[p];N.direction.setFromMatrixPosition(w.matrixWorld),N.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function yd(i){let t=new sx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function rx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yd(i),t.set(s,[a])):r>=o.length?(a=new yd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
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
}`,lx=[new Mt(1,0,0),new Mt(-1,0,0),new Mt(0,1,0),new Mt(0,-1,0),new Mt(0,0,1),new Mt(0,0,-1)],cx=[new Mt(0,-1,0),new Mt(0,-1,0),new Mt(0,0,1),new Mt(0,0,-1),new Mt(0,-1,0),new Mt(0,-1,0)],Md=new fn,da=new Mt,nu=new Mt;function hx(i,t,e){let n=new qs,s=new on,r=new on,o=new wn,a=new Sl,c=new wl,l={},h=e.maxTextureSize,u={[Ks]:$n,[$n]:Ks,[mi]:mi},f=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new on},radius:{value:4}},vertexShader:ox,fragmentShader:ax}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Dn;g.setAttribute("position",new Wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xn(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let m=this.type;this.render=function(P,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;this.type===mf&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let it=i.getRenderTarget(),W=i.getActiveCubeFace(),Z=i.getActiveMipmapLevel(),nt=i.state;nt.setBlending(mr),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);let tt=m!==this.type;tt&&_.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(I=>I.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,I=P.length;y<I;y++){let k=P[y],C=k.shadow;if(C===void 0){ze("WebGLShadowMap:",k,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let G=C.getFrameExtents();s.multiply(G),r.copy(C.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,C.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,C.mapSize.y=r.y));let T=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=T,C.map===null||tt===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===io){if(k.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new yi(s.x,s.y,{format:Qs,type:Yi,minFilter:ai,magFilter:ai,generateMipmaps:!1}),C.map.texture.name=k.name+".shadowMap",C.map.depthTexture=new Es(s.x,s.y,Ui),C.map.depthTexture.name=k.name+".shadowMapDepth",C.map.depthTexture.format=Ts,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=qn,C.map.depthTexture.magFilter=qn}else k.isPointLight?(C.map=new ma(s.x),C.map.depthTexture=new Zo(s.x,qi)):(C.map=new yi(s.x,s.y),C.map.depthTexture=new Es(s.x,s.y,qi)),C.map.depthTexture.name=k.name+".shadowMap",C.map.depthTexture.format=Ts,this.type===pr?(C.map.depthTexture.compareFunction=T?Gh:kh,C.map.depthTexture.minFilter=ai,C.map.depthTexture.magFilter=ai):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=qn,C.map.depthTexture.magFilter=qn);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);let z=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();k.isPointLight!==!0&&C.updateMatrices(k,S);let V=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:S.layers;for(let ht=0;ht<z;ht++){let Ct=C.getCamera(ht);if(k.isPointLight){let j=C.camera,Rt=C.matrix,wt=k.distance||j.far;wt!==j.far&&(j.far=wt,j.updateProjectionMatrix()),da.setFromMatrixPosition(k.matrixWorld),j.position.copy(da),nu.copy(j.position),nu.add(lx[ht]),j.up.copy(cx[ht]),j.lookAt(nu),j.updateMatrixWorld(),Rt.makeTranslation(-da.x,-da.y,-da.z),Md.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),C._frustum.setFromProjectionMatrix(Md,j.coordinateSystem,j.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(C.map),i.clear());let j=C.getViewport(ht);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),nt.viewport(o)}n=C.getFrustum(ht),w(_,S,Ct,k,V,this.type)}C.isPointLightShadow!==!0&&this.type===io&&v(C,S),C.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(it,W,Z)};function v(P,_){let S=t.update(x);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null?P.mapPass=new yi(s.x,s.y,{format:Qs,type:Yi}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),f.uniforms.shadow_pass.value=P.map.depthTexture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(_,null,S,f,x,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(_,null,S,d,x,null)}function E(P,_,S,it){let W=null,Z=S.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(Z!==void 0)W=Z;else if(W=S.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let nt=W.uuid,tt=_.uuid,y=l[nt];y===void 0&&(y={},l[nt]=y);let I=y[tt];I===void 0&&(I=W.clone(),y[tt]=I,_.addEventListener("dispose",N)),W=I}if(W.visible=_.visible,W.wireframe=_.wireframe,it===io?W.side=_.shadowSide!==null?_.shadowSide:_.side:W.side=_.shadowSide!==null?_.shadowSide:u[_.side],W.alphaMap=_.alphaMap,W.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,W.map=_.map,W.clipShadows=_.clipShadows,W.clippingPlanes=_.clippingPlanes,W.clipIntersection=_.clipIntersection,W.displacementMap=_.displacementMap,W.displacementScale=_.displacementScale,W.displacementBias=_.displacementBias,W.wireframeLinewidth=_.wireframeLinewidth,W.linewidth=_.linewidth,S.isPointLight===!0&&W.isMeshDistanceMaterial===!0){let nt=i.properties.get(W);nt.light=S}return W}function w(P,_,S,it,W,Z){if(P.visible===!1)return;if(P.layers.test(W)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&Z===io)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,P.matrixWorld);let y=t.update(P),I=P.material;if(Array.isArray(I)){let k=y.groups;for(let C=0,G=k.length;C<G;C++){let T=k[C],z=I[T.materialIndex];if(z&&z.visible){let V=E(P,z,it,Z);P.onBeforeShadow(i,P,_,S,y,V,T),i.renderBufferDirect(S,null,y,V,P,T),P.onAfterShadow(i,P,_,S,y,V,T)}}}else if(I.visible){let k=E(P,I,it,Z);P.onBeforeShadow(i,P,_,S,y,k,null),i.renderBufferDirect(S,null,y,k,P,null),P.onAfterShadow(i,P,_,S,y,k,null)}}let tt=P.children;for(let y=0,I=tt.length;y<I;y++)w(tt[y],_,S,it,W,Z)}function N(P){P.target.removeEventListener("dispose",N);for(let S in l){let it=l[S],W=P.target.uuid;W in it&&(it[W].dispose(),delete it[W])}}}function ux(i,t){function e(){let q=!1,Ft=new wn,It=null,qt=new wn(0,0,0,0);return{setMask:function(re){It!==re&&!q&&(i.colorMask(re,re,re,re),It=re)},setLocked:function(re){q=re},setClear:function(re,fe,Te,We,kt){kt===!0&&(re*=We,fe*=We,Te*=We),Ft.set(re,fe,Te,We),qt.equals(Ft)===!1&&(i.clearColor(re,fe,Te,We),qt.copy(Ft))},reset:function(){q=!1,It=null,qt.set(-1,0,0,0)}}}function n(){let q=!1,Ft=!1,It=null,qt=null,re=null;return{setReversed:function(fe){if(Ft!==fe){let Te=t.get("EXT_clip_control");fe?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),Ft=fe;let We=re;re=null,this.setClear(We)}},getReversed:function(){return Ft},setTest:function(fe){fe?St(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(fe){It!==fe&&!q&&(i.depthMask(fe),It=fe)},setFunc:function(fe){if(Ft&&(fe=Jf[fe]),qt!==fe){switch(fe){case ol:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case Wr:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}qt=fe}},setLocked:function(fe){q=fe},setClear:function(fe){re!==fe&&(re=fe,Ft&&(fe=1-fe),i.clearDepth(fe))},reset:function(){q=!1,It=null,qt=null,re=null,Ft=!1}}}function s(){let q=!1,Ft=null,It=null,qt=null,re=null,fe=null,Te=null,We=null,kt=null;return{setTest:function(De){q||(De?St(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(De){Ft!==De&&!q&&(i.stencilMask(De),Ft=De)},setFunc:function(De,Ue,me){(It!==De||qt!==Ue||re!==me)&&(i.stencilFunc(De,Ue,me),It=De,qt=Ue,re=me)},setOp:function(De,Ue,me){(fe!==De||Te!==Ue||We!==me)&&(i.stencilOp(De,Ue,me),fe=De,Te=Ue,We=me)},setLocked:function(De){q=De},setClear:function(De){kt!==De&&(i.clearStencil(De),kt=De)},reset:function(){q=!1,Ft=null,It=null,qt=null,re=null,fe=null,Te=null,We=null,kt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],x=null,p=!1,m=null,v=null,E=null,w=null,N=null,P=null,_=null,S=new ke(0,0,0),it=0,W=!1,Z=null,nt=null,tt=null,y=null,I=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,G=0,T=i.getParameter(i.VERSION);T.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(T)[1]),C=G>=1):T.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),C=G>=2);let z=null,V={},ht=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),j=new wn().fromArray(ht),Rt=new wn().fromArray(Ct);function wt(q,Ft,It,qt){let re=new Uint8Array(4),fe=i.createTexture();i.bindTexture(q,fe),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<It;Te++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Ft,0,i.RGBA,1,1,qt,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(Ft+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return fe}let mt={};mt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(i.DEPTH_TEST),o.setFunc(Wr),rt(!1),gt(Mh),St(i.CULL_FACE),bt(mr);function St(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function Y(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function xt(q,Ft){return f[q]!==Ft?(i.bindFramebuffer(q,Ft),f[q]=Ft,q===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ft),q===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ft),!0):!1}function L(q,Ft){let It=g,qt=!1;if(q){It=d.get(Ft),It===void 0&&(It=[],d.set(Ft,It));let re=q.textures;if(It.length!==re.length||It[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Te=re.length;fe<Te;fe++)It[fe]=i.COLOR_ATTACHMENT0+fe;It.length=re.length,qt=!0}}else It[0]!==i.BACK&&(It[0]=i.BACK,qt=!0);qt&&i.drawBuffers(It)}function R(q){return x!==q?(i.useProgram(q),x=q,!0):!1}let X={[gr]:i.FUNC_ADD,[xf]:i.FUNC_SUBTRACT,[_f]:i.FUNC_REVERSE_SUBTRACT};X[vf]=i.MIN,X[yf]=i.MAX;let Q={[Mf]:i.ZERO,[bf]:i.ONE,[Sf]:i.SRC_COLOR,[wh]:i.SRC_ALPHA,[Rf]:i.SRC_ALPHA_SATURATE,[Ef]:i.DST_COLOR,[Af]:i.DST_ALPHA,[wf]:i.ONE_MINUS_SRC_COLOR,[Ah]:i.ONE_MINUS_SRC_ALPHA,[Cf]:i.ONE_MINUS_DST_COLOR,[Tf]:i.ONE_MINUS_DST_ALPHA,[If]:i.CONSTANT_COLOR,[Pf]:i.ONE_MINUS_CONSTANT_COLOR,[Lf]:i.CONSTANT_ALPHA,[Df]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(q,Ft,It,qt,re,fe,Te,We,kt,De){if(q===mr){p===!0&&(Y(i.BLEND),p=!1);return}if(p===!1&&(St(i.BLEND),p=!0),q!==gf){if(q!==m||De!==W){if((v!==gr||N!==gr)&&(i.blendEquation(i.FUNC_ADD),v=gr,N=gr),De)switch(q){case so:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case js:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",q);break}else switch(q){case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bh:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",q);break}E=null,w=null,P=null,_=null,S.set(0,0,0),it=0,m=q,W=De}return}re=re||Ft,fe=fe||It,Te=Te||qt,(Ft!==v||re!==N)&&(i.blendEquationSeparate(X[Ft],X[re]),v=Ft,N=re),(It!==E||qt!==w||fe!==P||Te!==_)&&(i.blendFuncSeparate(Q[It],Q[qt],Q[fe],Q[Te]),E=It,w=qt,P=fe,_=Te),(We.equals(S)===!1||kt!==it)&&(i.blendColor(We.r,We.g,We.b,kt),S.copy(We),it=kt),m=q,W=!1}function lt(q,Ft){q.side===mi?Y(i.CULL_FACE):St(i.CULL_FACE);let It=q.side===$n;Ft&&(It=!It),rt(It),q.blending===so&&q.transparent===!1?bt(mr):bt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let qt=q.stencilWrite;a.setTest(qt),qt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),dt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(q){Z!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),Z=q)}function gt(q){q!==df?(St(i.CULL_FACE),q!==nt&&(q===Mh?i.cullFace(i.BACK):q===pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),nt=q}function st(q){q!==tt&&(C&&i.lineWidth(q),tt=q)}function dt(q,Ft,It){q?(St(i.POLYGON_OFFSET_FILL),(y!==Ft||I!==It)&&(y=Ft,I=It,o.getReversed()&&(Ft=-Ft,It=-It),i.polygonOffset(Ft,It))):Y(i.POLYGON_OFFSET_FILL)}function Ut(q){q?St(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function at(q){q===void 0&&(q=i.TEXTURE0+k-1),z!==q&&(i.activeTexture(q),z=q)}function pt(q,Ft,It){It===void 0&&(z===null?It=i.TEXTURE0+k-1:It=z);let qt=V[It];qt===void 0&&(qt={type:void 0,texture:void 0},V[It]=qt),(qt.type!==q||qt.texture!==Ft)&&(z!==It&&(i.activeTexture(It),z=It),i.bindTexture(q,Ft||mt[q]),qt.type=q,qt.texture=Ft)}function D(){let q=V[z];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function Qt(){try{i.compressedTexImage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function Jt(){try{i.texSubImage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function K(){try{i.texSubImage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function Ae(){try{i.texStorage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function U(){try{i.texStorage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function b(){try{i.texImage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function ot(){try{i.texImage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function At(q){return u[q]!==void 0?u[q]:i.getParameter(q)}function Dt(q,Ft){u[q]!==Ft&&(i.pixelStorei(q,Ft),u[q]=Ft)}function te(q){j.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),j.copy(q))}function ue(q){Rt.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),Rt.copy(q))}function Lt(q,Ft){let It=l.get(Ft);It===void 0&&(It=new WeakMap,l.set(Ft,It));let qt=It.get(q);qt===void 0&&(qt=i.getUniformBlockIndex(Ft,q.name),i.uniformBlockBinding(Ft,qt,qt),It.set(q,qt))}function zt(q,Ft,It){let re=l.get(Ft).get(q);c[re]!==It&&(i.bindBufferBase(i.UNIFORM_BUFFER,re,It),c[re]=It)}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,V={},f={},c={},d=new WeakMap,g=[],x=null,p=!1,m=null,v=null,E=null,w=null,N=null,P=null,_=null,S=new ke(0,0,0),it=0,W=!1,Z=null,nt=null,tt=null,y=null,I=null,j.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:Y,bindFramebuffer:xt,drawBuffers:L,useProgram:R,setBlending:bt,setMaterial:lt,setFlipSided:rt,setCullFace:gt,setLineWidth:st,setPolygonOffset:dt,setScissorTest:Ut,activeTexture:at,bindTexture:pt,unbindTexture:D,compressedTexImage2D:jt,compressedTexImage3D:Qt,texImage2D:b,texImage3D:ot,pixelStorei:Dt,getParameter:At,updateUBOMapping:Lt,uniformBlockBinding:zt,texStorage2D:Ae,texStorage3D:U,texSubImage2D:Jt,texSubImage3D:K,compressedTexSubImage2D:ne,compressedTexSubImage3D:Et,scissor:te,viewport:ue,reset:le}}function fx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new on,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,x=new FinalizationRegistry(U=>g.delete(U)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,b){return p?new OffscreenCanvas(U,b):Fo("canvas")}function v(U,b,ot){let At=1,Dt=Ae(U);if((Dt.width>ot||Dt.height>ot)&&(At=ot/Math.max(Dt.width,Dt.height)),At<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let te=Math.floor(At*Dt.width),ue=Math.floor(At*Dt.height);f===void 0&&(f=m(te,ue));let Lt=b?m(te,ue):f;return Lt.width=te,Lt.height=ue,Lt.getContext("2d").drawImage(U,0,0,te,ue),ze("WebGLRenderer: Texture has been resized from ("+Dt.width+"x"+Dt.height+") to ("+te+"x"+ue+")."),Lt}else return"data"in U&&ze("WebGLRenderer: Image in DataTexture is too big ("+Dt.width+"x"+Dt.height+")."),U;return U}function E(U){return U.generateMipmaps}function w(U){i.generateMipmap(U)}function N(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(U,b,ot,At,Dt,te=!1){if(U!==null){if(i[U]!==void 0)return i[U];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ue;At&&(ue=t.get("EXT_texture_norm16"),ue||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Lt=b;if(b===i.RED&&(ot===i.FLOAT&&(Lt=i.R32F),ot===i.HALF_FLOAT&&(Lt=i.R16F),ot===i.UNSIGNED_BYTE&&(Lt=i.R8),ot===i.UNSIGNED_SHORT&&ue&&(Lt=ue.R16_EXT),ot===i.SHORT&&ue&&(Lt=ue.R16_SNORM_EXT)),b===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(Lt=i.R8UI),ot===i.UNSIGNED_SHORT&&(Lt=i.R16UI),ot===i.UNSIGNED_INT&&(Lt=i.R32UI),ot===i.BYTE&&(Lt=i.R8I),ot===i.SHORT&&(Lt=i.R16I),ot===i.INT&&(Lt=i.R32I)),b===i.RG&&(ot===i.FLOAT&&(Lt=i.RG32F),ot===i.HALF_FLOAT&&(Lt=i.RG16F),ot===i.UNSIGNED_BYTE&&(Lt=i.RG8),ot===i.UNSIGNED_SHORT&&ue&&(Lt=ue.RG16_EXT),ot===i.SHORT&&ue&&(Lt=ue.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(Lt=i.RG8UI),ot===i.UNSIGNED_SHORT&&(Lt=i.RG16UI),ot===i.UNSIGNED_INT&&(Lt=i.RG32UI),ot===i.BYTE&&(Lt=i.RG8I),ot===i.SHORT&&(Lt=i.RG16I),ot===i.INT&&(Lt=i.RG32I)),b===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(Lt=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(Lt=i.RGB16UI),ot===i.UNSIGNED_INT&&(Lt=i.RGB32UI),ot===i.BYTE&&(Lt=i.RGB8I),ot===i.SHORT&&(Lt=i.RGB16I),ot===i.INT&&(Lt=i.RGB32I)),b===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(Lt=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(Lt=i.RGBA16UI),ot===i.UNSIGNED_INT&&(Lt=i.RGBA32UI),ot===i.BYTE&&(Lt=i.RGBA8I),ot===i.SHORT&&(Lt=i.RGBA16I),ot===i.INT&&(Lt=i.RGBA32I)),b===i.RGB&&(ot===i.UNSIGNED_SHORT&&ue&&(Lt=ue.RGB16_EXT),ot===i.SHORT&&ue&&(Lt=ue.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(Lt=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(Lt=i.R11F_G11F_B10F)),b===i.RGBA){let zt=te?Uo:rn.getTransfer(Dt);ot===i.FLOAT&&(Lt=i.RGBA32F),ot===i.HALF_FLOAT&&(Lt=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(Lt=zt===mn?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&ue&&(Lt=ue.RGBA16_EXT),ot===i.SHORT&&ue&&(Lt=ue.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(Lt=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(Lt=i.RGB5_A1)}return(Lt===i.R16F||Lt===i.R32F||Lt===i.RG16F||Lt===i.RG32F||Lt===i.RGBA16F||Lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Lt}function _(U,b){let ot;return U?b===null||b===qi||b===_r?ot=i.DEPTH24_STENCIL8:b===Ui?ot=i.DEPTH32F_STENCIL8:b===ao&&(ot=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qi||b===_r?ot=i.DEPTH_COMPONENT24:b===Ui?ot=i.DEPTH_COMPONENT32F:b===ao&&(ot=i.DEPTH_COMPONENT16),ot}function S(U,b){return E(U)===!0||U.isFramebufferTexture&&U.minFilter!==qn&&U.minFilter!==ai?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function it(U){let b=new WeakRef(U);n.get(U).__ref=b,g.add(b),x.register(U,b,b)}function W(U){let b=n.get(U).__ref;b!==void 0&&(g.delete(b),x.unregister(b))}function Z(U){tt(U.target)}function nt(U){y(U.target)}function tt(U){U.removeEventListener("dispose",Z),W(U),k(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function y(U){U.removeEventListener("dispose",nt),W(U),G(U)}function I(){for(let U of g){let b=U.deref();b!==void 0&&(b.isRenderTarget===!0?y(b):tt(b))}g.clear(),u.clear()}function k(U){let b=n.get(U);if(b.__webglInit===void 0)return;let ot=U.source,At=d.get(ot);if(At){let Dt=At[b.__cacheKey];Dt.usedTimes--,Dt.usedTimes===0&&C(U),Object.keys(At).length===0&&d.delete(ot)}n.remove(U)}function C(U){let b=n.get(U);i.deleteTexture(b.__webglTexture);let ot=U.source,At=d.get(ot);delete At[b.__cacheKey],o.memory.textures--}function G(U){let b=n.get(U);b.__depthDisposeCallback&&b.__depthDisposeCallback();let ot=U.depthTexture;if(ot&&ot.renderTarget===U&&tt(ot),U.isWebGLCubeRenderTarget)for(let Dt=0;Dt<6;Dt++){if(Array.isArray(b.__webglFramebuffer[Dt]))for(let te=0;te<b.__webglFramebuffer[Dt].length;te++)i.deleteFramebuffer(b.__webglFramebuffer[Dt][te]);else i.deleteFramebuffer(b.__webglFramebuffer[Dt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Dt])}else{if(Array.isArray(b.__webglFramebuffer))for(let Dt=0;Dt<b.__webglFramebuffer.length;Dt++)i.deleteFramebuffer(b.__webglFramebuffer[Dt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Dt=0;Dt<b.__webglColorRenderbuffer.length;Dt++)b.__webglColorRenderbuffer[Dt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Dt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let At=U.textures;for(let Dt=0,te=At.length;Dt<te;Dt++){let ue=n.get(At[Dt]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(At[Dt])}n.remove(U)}let T=0;function z(){T=0}function V(){return T}function ht(U){T=U}function Ct(){let U=T;return U>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),T+=1,U}function j(U){let b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.mipmapsAutoUpdate),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function Rt(U,b){let ot=n.get(U);if(U.isVideoTexture&&ne(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ot.__version!==U.version){let At=U.image;if(At===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(ot,U,b);return}}else U.isExternalTexture&&(ot.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+b)}function wt(U,b){let ot=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ot.__version!==U.version){lt(ot,U,b);return}else U.isExternalTexture&&(ot.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+b)}function mt(U,b){let ot=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ot.__version!==U.version){lt(ot,U,b);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+b)}function St(U,b){let ot=n.get(U);if(U.version>0&&ot.__version!==U.version){rt(ot,U,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+b)}let Y={[Xr]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[dl]:i.MIRRORED_REPEAT},xt={[qn]:i.NEAREST,[Ff]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[ai]:i.LINEAR,[zl]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},L={[kf]:i.NEVER,[Vh]:i.ALWAYS,[Gf]:i.LESS,[kh]:i.LEQUAL,[Vf]:i.EQUAL,[Gh]:i.GEQUAL,[Hf]:i.GREATER,[Wf]:i.NOTEQUAL};function R(U,b){if(b.type===Ui&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ai||b.magFilter===zl||b.magFilter===sa||b.magFilter===Cs||b.minFilter===ai||b.minFilter===zl||b.minFilter===sa||b.minFilter===Cs)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,Y[b.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Y[b.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Y[b.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,xt[b.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,xt[b.minFilter]),b.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,L[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qn||b.minFilter!==sa&&b.minFilter!==Cs||b.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function X(U,b){let ot=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",Z),it(b));let At=b.source,Dt=d.get(At);Dt===void 0&&(Dt={},d.set(At,Dt));let te=j(b);if(te!==U.__cacheKey){Dt[te]===void 0&&(Dt[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),Dt[te].usedTimes++;let ue=Dt[U.__cacheKey];ue!==void 0&&(Dt[U.__cacheKey].usedTimes--,ue.usedTimes===0&&C(b)),U.__cacheKey=te,U.__webglTexture=Dt[te].texture}return ot}function Q(U,b,ot){return Math.floor(Math.floor(U/ot)/b)}function bt(U,b,ot,At){let te=U.updateRanges;if(te.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,ot,At,b.data);else{te.sort((q,Ft)=>q.start-Ft.start);let ue=0;for(let q=1;q<te.length;q++){let Ft=te[ue],It=te[q],qt=Ft.start+Ft.count,re=Q(It.start,b.width,4),fe=Q(Ft.start,b.width,4);It.start<=qt+1&&re===fe&&Q(It.start+It.count-1,b.width,4)===re?Ft.count=Math.max(Ft.count,It.start+It.count-Ft.start):(++ue,te[ue]=It)}te.length=ue+1;let Lt=e.getParameter(i.UNPACK_ROW_LENGTH),zt=e.getParameter(i.UNPACK_SKIP_PIXELS),le=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let q=0,Ft=te.length;q<Ft;q++){let It=te[q],qt=Math.floor(It.start/4),re=Math.ceil(It.count/4),fe=qt%b.width,Te=Math.floor(qt/b.width),We=re,kt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),e.pixelStorei(i.UNPACK_SKIP_ROWS,Te),e.texSubImage2D(i.TEXTURE_2D,0,fe,Te,We,kt,ot,At,b.data)}U.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function lt(U,b,ot){let At=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(At=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(At=i.TEXTURE_3D);let Dt=X(U,b),te=b.source;e.bindTexture(At,U.__webglTexture,i.TEXTURE0+ot);let ue=n.get(te);if(te.version!==ue.__version||Dt===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let kt=rn.getPrimaries(rn.workingColorSpace),De=b.colorSpace===Is?null:rn.getPrimaries(b.colorSpace),Ue=b.colorSpace===Is||kt===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let zt=v(b.image,!1,s.maxTextureSize);zt=Et(b,zt);let le=r.convert(b.format,b.colorSpace),q=r.convert(b.type),Ft=P(b.internalFormat,le,q,b.normalized,b.colorSpace,b.isVideoTexture);R(At,b);let It,qt=b.mipmaps,re=b.isVideoTexture!==!0,fe=ue.__version===void 0||Dt===!0,Te=te.dataReady,We=S(b,zt);if(b.isDepthTexture)Ft=_(b.format===Rs,b.type),fe&&(re?e.texStorage2D(i.TEXTURE_2D,1,Ft,zt.width,zt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,zt.width,zt.height,0,le,q,null));else if(b.isDataTexture)if(qt.length>0){re&&fe&&e.texStorage2D(i.TEXTURE_2D,We,Ft,qt[0].width,qt[0].height);for(let kt=0,De=qt.length;kt<De;kt++)It=qt[kt],re?Te&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,It.width,It.height,le,q,It.data):e.texImage2D(i.TEXTURE_2D,kt,Ft,It.width,It.height,0,le,q,It.data);b.generateMipmaps=!1}else re?(fe&&e.texStorage2D(i.TEXTURE_2D,We,Ft,zt.width,zt.height),Te&&bt(b,zt,le,q)):e.texImage2D(i.TEXTURE_2D,0,Ft,zt.width,zt.height,0,le,q,zt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,We,Ft,qt[0].width,qt[0].height,zt.depth);for(let kt=0,De=qt.length;kt<De;kt++)if(It=qt[kt],b.format!==Zi)if(le!==null)if(re){if(Te)if(b.layerUpdates.size>0){let Ue=Jh(It.width,It.height,b.format,b.type);for(let me of b.layerUpdates){let cn=It.data.subarray(me*Ue/It.data.BYTES_PER_ELEMENT,(me+1)*Ue/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,me,It.width,It.height,1,le,cn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,It.width,It.height,zt.depth,le,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,kt,Ft,It.width,It.height,zt.depth,0,It.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Te&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,It.width,It.height,zt.depth,le,q,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,kt,Ft,It.width,It.height,zt.depth,0,le,q,It.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{re&&fe&&e.texStorage2D(i.TEXTURE_2D,We,Ft,qt[0].width,qt[0].height);for(let kt=0,De=qt.length;kt<De;kt++)It=qt[kt],b.format!==Zi?le!==null?re?Te&&e.compressedTexSubImage2D(i.TEXTURE_2D,kt,0,0,It.width,It.height,le,It.data):e.compressedTexImage2D(i.TEXTURE_2D,kt,Ft,It.width,It.height,0,It.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Te&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,It.width,It.height,le,q,It.data):e.texImage2D(i.TEXTURE_2D,kt,Ft,It.width,It.height,0,le,q,It.data)}else if(b.isDataArrayTexture)if(re){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,We,Ft,zt.width,zt.height,zt.depth),Te)if(b.layerUpdates.size>0){let kt=Jh(zt.width,zt.height,b.format,b.type);for(let De of b.layerUpdates){let Ue=zt.data.subarray(De*kt/zt.data.BYTES_PER_ELEMENT,(De+1)*kt/zt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,zt.width,zt.height,1,le,q,Ue)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,zt.width,zt.height,zt.depth,le,q,zt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,zt.width,zt.height,zt.depth,0,le,q,zt.data);else if(b.isData3DTexture)re?(fe&&e.texStorage3D(i.TEXTURE_3D,We,Ft,zt.width,zt.height,zt.depth),Te&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,zt.width,zt.height,zt.depth,le,q,zt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,zt.width,zt.height,zt.depth,0,le,q,zt.data);else if(b.isFramebufferTexture){if(fe)if(re)e.texStorage2D(i.TEXTURE_2D,We,Ft,zt.width,zt.height);else{let kt=zt.width,De=zt.height;for(let Ue=0;Ue<We;Ue++)e.texImage2D(i.TEXTURE_2D,Ue,Ft,kt,De,0,le,q,null),kt>>=1,De>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let kt=i.canvas;if(kt.hasAttribute("layoutsubtree")||kt.setAttribute("layoutsubtree","true"),zt.parentNode!==kt){kt.appendChild(zt),u.add(b),kt.onpaint=De=>{let Ue=De.changedElements;for(let me of u)Ue.includes(me.image)&&(me.needsUpdate=!0)},kt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,zt);else{let Ue=i.RGBA,me=i.RGBA,cn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ue,me,cn,zt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(qt.length>0){if(re&&fe){let kt=Ae(qt[0]);e.texStorage2D(i.TEXTURE_2D,We,Ft,kt.width,kt.height)}for(let kt=0,De=qt.length;kt<De;kt++)It=qt[kt],re?Te&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,le,q,It):e.texImage2D(i.TEXTURE_2D,kt,Ft,le,q,It);b.generateMipmaps=!1}else if(re){if(fe){let kt=Ae(zt);e.texStorage2D(i.TEXTURE_2D,We,Ft,kt.width,kt.height)}Te&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,le,q,zt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,le,q,zt);E(b)&&b.mipmapsAutoUpdate===!0&&w(At),ue.__version=te.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function rt(U,b,ot){if(b.image.length!==6)return;let At=X(U,b),Dt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+ot);let te=n.get(Dt);if(Dt.version!==te.__version||At===!0){e.activeTexture(i.TEXTURE0+ot);let ue=rn.getPrimaries(rn.workingColorSpace),Lt=b.colorSpace===Is?null:rn.getPrimaries(b.colorSpace),zt=b.colorSpace===Is||ue===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let le=b.isCompressedTexture||b.image[0].isCompressedTexture,q=b.image[0]&&b.image[0].isDataTexture,Ft=[];for(let me=0;me<6;me++)!le&&!q?Ft[me]=v(b.image[me],!0,s.maxCubemapSize):Ft[me]=q?b.image[me].image:b.image[me],Ft[me]=Et(b,Ft[me]);let It=Ft[0],qt=r.convert(b.format,b.colorSpace),re=r.convert(b.type),fe=P(b.internalFormat,qt,re,b.normalized,b.colorSpace),Te=b.isVideoTexture!==!0,We=te.__version===void 0||At===!0,kt=Dt.dataReady,De=S(b,It);R(i.TEXTURE_CUBE_MAP,b);let Ue;if(b.isDepthTexture){if(fe=_(b.format===Rs,b.type),We)if(Te)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,It.width,It.height);else for(let me=0;me<6;me++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,It.width,It.height,0,qt,re,null)}else if(le){Te&&We&&e.texStorage2D(i.TEXTURE_CUBE_MAP,De,fe,It.width,It.height);for(let me=0;me<6;me++){Ue=Ft[me].mipmaps;for(let cn=0;cn<Ue.length;cn++){let Tn=Ue[cn];b.format!==Zi?qt!==null?Te?kt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,cn,0,0,Tn.width,Tn.height,qt,Tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,cn,fe,Tn.width,Tn.height,0,Tn.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,cn,0,0,Tn.width,Tn.height,qt,re,Tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,cn,fe,Tn.width,Tn.height,0,qt,re,Tn.data)}}}else{if(Ue=b.mipmaps,Te&&We){Ue.length>0&&De++;let me=Ae(Ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,De,fe,me.width,me.height)}for(let me=0;me<6;me++)if(q){Te?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ft[me].width,Ft[me].height,qt,re,Ft[me].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,Ft[me].width,Ft[me].height,0,qt,re,Ft[me].data);for(let cn=0;cn<Ue.length;cn++){let wi=Ue[cn].image[me].image;Te?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,cn+1,0,0,wi.width,wi.height,qt,re,wi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,cn+1,fe,wi.width,wi.height,0,qt,re,wi.data)}}else{Te?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,qt,re,Ft[me]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,qt,re,Ft[me]);for(let cn=0;cn<Ue.length;cn++){let Tn=Ue[cn];Te?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,cn+1,0,0,qt,re,Tn.image[me]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,cn+1,fe,qt,re,Tn.image[me])}}}E(b)&&b.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),te.__version=Dt.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function gt(U,b,ot,At,Dt,te){let ue=r.convert(ot.format,ot.colorSpace),Lt=r.convert(ot.type),zt=P(ot.internalFormat,ue,Lt,ot.normalized,ot.colorSpace),le=n.get(b),q=n.get(ot);if(q.__renderTarget=b,!le.__hasExternalTextures){let Ft=Math.max(1,b.width>>te),It=Math.max(1,b.height>>te);Dt===i.TEXTURE_3D||Dt===i.TEXTURE_2D_ARRAY?e.texImage3D(Dt,te,zt,Ft,It,b.depth,0,ue,Lt,null):e.texImage2D(Dt,te,zt,Ft,It,0,ue,Lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),K(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,Dt,q.__webglTexture,0,Jt(b)):(Dt===i.TEXTURE_2D||Dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,At,Dt,q.__webglTexture,te),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(U,b,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,U),b.depthBuffer){let At=b.depthTexture,Dt=At&&At.isDepthTexture?At.type:null,te=_(b.stencilBuffer,Dt),ue=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;K(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(b),te,b.width,b.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(b),te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,te,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,U)}else{let At=b.textures;for(let Dt=0;Dt<At.length;Dt++){let te=At[Dt],ue=r.convert(te.format,te.colorSpace),Lt=r.convert(te.type),zt=P(te.internalFormat,ue,Lt,te.normalized,te.colorSpace);K(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(b),zt,b.width,b.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(b),zt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,zt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(U,b,ot){let At=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Dt=n.get(b.depthTexture);Dt.__renderTarget=b;let te=At?b.depthTexture.image[0]:b.depthTexture.image;(!Dt.__webglTexture||te.width!==b.width||te.height!==b.height)&&(te.width=b.width,te.height=b.height,b.depthTexture.needsUpdate=!0),At?St(b.depthTexture,0):Rt(b.depthTexture,0);let ue=Dt.__webglTexture,Lt=Jt(b),zt=At?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,le=b.depthTexture.format===Rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ts)K(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,zt,ue,0,Lt):i.framebufferTexture2D(i.FRAMEBUFFER,le,zt,ue,0);else if(b.depthTexture.format===Rs)K(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,zt,ue,0,Lt):i.framebufferTexture2D(i.FRAMEBUFFER,le,zt,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(U){let b=n.get(U),ot=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){let At=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),At){let Dt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,At.removeEventListener("dispose",Dt)};At.addEventListener("dispose",Dt),b.__depthDisposeCallback=Dt}b.__boundDepthTexture=At}if(U.depthTexture&&!b.__autoAllocateDepthBuffer)if(ot)for(let At=0;At<6;At++)dt(b.__webglFramebuffer[At],U,At);else U.texture.mipmaps.length>0?dt(b.__webglFramebuffer[0],U,0):dt(b.__webglFramebuffer,U,0);else if(ot){b.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[At]),b.__webglDepthbuffer[At]===void 0)b.__webglDepthbuffer[At]=i.createRenderbuffer(),st(b.__webglDepthbuffer[At],U,!1);else{let Dt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer[At];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,te)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),st(b.__webglDepthbuffer,U,!1);else{let Dt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,te)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(U,b,ot){let At=n.get(U);b!==void 0&&gt(At.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&Ut(U)}function pt(U){let b=U.texture,ot=n.get(U),At=n.get(b);U.addEventListener("dispose",nt),it(U);let Dt=U.textures,te=U.isWebGLCubeRenderTarget===!0,ue=Dt.length>1;if(ue||(At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture()),At.__version=b.version,o.memory.textures++),te){ot.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(b.mipmaps.length>0){ot.__webglFramebuffer[Lt]=[];for(let zt=0;zt<b.mipmaps.length;zt++)ot.__webglFramebuffer[Lt][zt]=i.createFramebuffer()}else ot.__webglFramebuffer[Lt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){ot.__webglFramebuffer=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)ot.__webglFramebuffer[Lt]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(ue)for(let Lt=0,zt=Dt.length;Lt<zt;Lt++){let le=n.get(Dt[Lt]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&K(U)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let Lt=0;Lt<Dt.length;Lt++){let zt=Dt[Lt];ot.__webglColorRenderbuffer[Lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[Lt]);let le=r.convert(zt.format,zt.colorSpace),q=r.convert(zt.type),Ft=P(zt.internalFormat,le,q,zt.normalized,zt.colorSpace,U.isXRRenderTarget===!0),It=Jt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Ft,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[Lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),st(ot.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){e.bindTexture(i.TEXTURE_CUBE_MAP,At.__webglTexture),R(i.TEXTURE_CUBE_MAP,b);for(let Lt=0;Lt<6;Lt++)if(b.mipmaps.length>0)for(let zt=0;zt<b.mipmaps.length;zt++)gt(ot.__webglFramebuffer[Lt][zt],U,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,zt);else gt(ot.__webglFramebuffer[Lt],U,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);E(b)?w(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ue){for(let Lt=0,zt=Dt.length;Lt<zt;Lt++){let le=Dt[Lt],q=n.get(le),Ft=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ft=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ft,q.__webglTexture),R(Ft,le),gt(ot.__webglFramebuffer,U,le,i.COLOR_ATTACHMENT0+Lt,Ft,0),E(le)&&w(Ft)}e.unbindTexture()}else{let Lt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Lt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,At.__webglTexture),R(Lt,b),b.mipmaps.length>0)for(let zt=0;zt<b.mipmaps.length;zt++)gt(ot.__webglFramebuffer[zt],U,b,i.COLOR_ATTACHMENT0,Lt,zt);else gt(ot.__webglFramebuffer,U,b,i.COLOR_ATTACHMENT0,Lt,0);E(b)?w(Lt):b.mipmaps.length>0&&i.texParameteri(Lt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&Ut(U)}function D(U){let b=U.textures;for(let ot=0,At=b.length;ot<At;ot++){let Dt=b[ot];if(E(Dt)&&Dt.mipmapsAutoUpdate===!0){let te=N(U),ue=n.get(Dt).__webglTexture;e.bindTexture(te,ue),w(te),e.unbindTexture()}}}let jt=[];function Qt(U){if(U.samples>0){if(K(U)===!1){let b=U.textures,ot=U.width,At=U.height,Dt=i.COLOR_BUFFER_BIT,te=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(U),Lt=b.length>1;if(Lt)for(let le=0;le<b.length;le++)e.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let le=0;le<b.length;le++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Dt|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Dt|=i.STENCIL_BUFFER_BIT)),Lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let q=n.get(b[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,ot,At,0,0,ot,At,Dt,i.NEAREST),c===!0&&(jt.length=0,jt.push(i.COLOR_ATTACHMENT0+le),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&jt.push(te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Lt)for(let le=0;le<b.length;le++){e.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let q=n.get(b[le]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let b=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Jt(U){return Math.min(s.maxSamples,U.samples)}function K(U){let b=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ne(U){let b=o.render.frame;h.get(U)!==b&&(h.set(U,b),U.update())}function Et(U,b){let ot=U.colorSpace,At=U.format,Dt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ot!==No&&ot!==Is&&(rn.getTransfer(ot)===mn?(At!==Zi||Dt!==gi)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",ot)),b}function Ae(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=Ct,this.resetTextureUnits=z,this.getTextureUnits=V,this.setTextureUnits=ht,this.setTexture2D=Rt,this.setTexture2DArray=wt,this.setTexture3D=mt,this.setTextureCube=St,this.rebindTextures=at,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=K,this.dispose=I}function dx(i,t){function e(n,s=Is){let r,o=rn.getTransfer(s);if(n===gi)return i.UNSIGNED_BYTE;if(n===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===ao)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Ui)return i.FLOAT;if(n===Yi)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===zh)return i.RGB;if(n===Zi)return i.RGBA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===Rs)return i.DEPTH_STENCIL;if(n===Hl)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===Qs)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===ra||n===oa||n===aa||n===la)if(o===mn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Zl||n===Jl||n===$l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===jl||n===Ql||n===tc||n===ec||n===ca||n===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kl||n===jl)return o===mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===_c||n===vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return o===mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===Mc||n===ha||n===bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mx=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ni({vertexShader:px,fragmentShader:mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xn(new Di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends ts{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new cu,m={},v=e.getContextAttributes(),E=null,w=null,N=[],P=[],_=new on,S=null,it=null,W=new Qn;W.viewport=new wn;let Z=new Qn;Z.viewport=new wn;let nt=[W,Z],tt=new Ul,y=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Rt=N[j];return Rt===void 0&&(Rt=new Jr,N[j]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(j){let Rt=N[j];return Rt===void 0&&(Rt=new Jr,N[j]=Rt),Rt.getGripSpace()},this.getHand=function(j){let Rt=N[j];return Rt===void 0&&(Rt=new Jr,N[j]=Rt),Rt.getHandSpace()};function k(j){let Rt=P.indexOf(j.inputSource);if(Rt===-1)return;let wt=N[Rt];wt!==void 0&&(wt.update(j.inputSource,j.frame,l||o),wt.dispatchEvent({type:j.type,data:j.inputSource}))}function C(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",G);for(let j=0;j<N.length;j++){let Rt=P[j];Rt!==null&&(P[j]=null,N[j].disconnect(Rt))}y=null,I=null,p.reset();for(let j in m)delete m[j];if(t.setRenderTarget(E),d=null,f=null,u=null,s=null,w=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),it!==null){let j=it.camera;j.fov=it.fov,j.zoom=it.zoom,j.updateProjectionMatrix(),it=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",C),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,mt=null,St=null;v.depth&&(St=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?Rs:Ts,mt=v.stencil?_r:qi);let Y={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Y),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new yi(f.textureWidth,f.textureHeight,{format:Zi,type:gi,depthTexture:new Es(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new yi(d.framebufferWidth,d.framebufferHeight,{format:Zi,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(j){for(let Rt=0;Rt<j.removed.length;Rt++){let wt=j.removed[Rt],mt=P.indexOf(wt);mt>=0&&(P[mt]=null,N[mt].disconnect(wt))}for(let Rt=0;Rt<j.added.length;Rt++){let wt=j.added[Rt],mt=P.indexOf(wt);if(mt===-1){for(let Y=0;Y<N.length;Y++)if(Y>=P.length){P.push(wt),mt=Y;break}else if(P[Y]===null){P[Y]=wt,mt=Y;break}if(mt===-1)break}let St=N[mt];St&&St.connect(wt)}}function T(j,Rt){Rt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Rt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Rt=j.near,wt=j.far;p.texture!==null&&(p.depthNear>0&&(Rt=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),tt.near=Z.near=W.near=Rt,tt.far=Z.far=W.far=wt,(y!==tt.near||I!==tt.far)&&(s.updateRenderState({depthNear:tt.near,depthFar:tt.far}),y=tt.near,I=tt.far),tt.layers.mask=j.layers.mask|6,W.layers.mask=tt.layers.mask&-5,Z.layers.mask=tt.layers.mask&-3;let mt=j.parent,St=tt.cameras;T(tt,mt);for(let Y=0;Y<St.length;Y++)T(St[Y],mt);tt.projectionMatrix.copy(W.projectionMatrix),tt.projectionMatrixInverse.copy(W.projectionMatrixInverse),it===null&&j.isPerspectiveCamera&&(it={camera:j,fov:j.fov,zoom:j.zoom}),z(j,tt,mt)};function z(j,Rt,wt){wt===null?j.matrix.copy(Rt.matrixWorld):(j.matrix.copy(wt.matrixWorld),j.matrix.invert(),j.matrix.multiply(Rt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Rt.projectionMatrix),j.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Oo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return tt},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(tt)},this.getCameraTexture=function(j){return m[j]};let V=null;function ht(j,Rt){if(h=Rt.getViewerPose(l||o),g=Rt,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let mt=!1;wt.length!==tt.cameras.length&&(tt.cameras.length=0,mt=!0);for(let L=0;L<wt.length;L++){let R=wt[L],X=null;if(d!==null)X=d.getViewport(R);else{let bt=u.getViewSubImage(f,R);X=bt.viewport,L===0&&(t.setRenderTargetTextures(w,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(w))}let Q=nt[L];Q===void 0&&(Q=new Qn,Q.layers.enable(L),Q.viewport=new wn,nt[L]=Q),Q.matrix.fromArray(R.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(R.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(X.x,X.y,X.width,X.height),L===0&&(tt.matrix.copy(Q.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale)),mt===!0&&tt.cameras.push(Q)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(wt[0]);L&&L.isValid&&L.texture&&p.init(L,s.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<wt.length;L++){let R=wt[L].camera;if(R){let X=m[R];X||(X=new Jo,m[R]=X);let Q=u.getCameraImage(R);X.sourceTexture=Q}}}}for(let wt=0;wt<N.length;wt++){let mt=P[wt],St=N[wt];mt!==null&&St!==void 0&&St.update(mt,Rt,l||o)}V&&V(j,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),g=null}let Ct=new bd;Ct.setAnimationLoop(ht),this.setAnimationLoop=function(j){V=j},this.dispose=function(){}}},gx=new fn,Ld=new Ze;Ld.set(-1,0,0,0,1,0,0,0,1);function xx(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,qh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,E,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,E):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$n&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$n&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),E=v.envMap,w=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(gx.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ld),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=E*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$n&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _x(i,t,e,n){let s={},r={};function o(v,E){let w=E.program;n.uniformBlockBinding(v,w,s[v.id])}function a(v,E){let w=s[v.id];w===void 0&&(g(v),w=c(v),s[v.id]=w,v.addEventListener("dispose",p));let N=E.program;n.updateUBOMapping(v,N);let P=t.render.frame;r[v.id]!==P&&(l(v),r[v.id]=P)}function c(v){let E=i.createBuffer(),w=v.__size,N=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,N),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(v){let E=s[v.id],w=v.uniforms,N=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let P=0,_=w.length;P<_;P++){let S=w[P];if(Array.isArray(S))for(let it=0,W=S.length;it<W;it++)h(S[it],P,it,N);else h(S,P,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,w,N){if(f(v,E,w,N)===!0){let P=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let it=0;it<_.length;it++){let W=_[it],Z=x(W,!0);u(W,v.__data,S),S+=Z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,v.__data)}}function u(v,E,w){typeof v=="number"||typeof v=="boolean"?E[w]=v:v.isMatrix3?(E[w]=v.elements[0],E[w+1]=v.elements[1],E[w+2]=v.elements[2],E[w+3]=0,E[w+4]=v.elements[3],E[w+5]=v.elements[4],E[w+6]=v.elements[5],E[w+7]=0,E[w+8]=v.elements[6],E[w+9]=v.elements[7],E[w+10]=v.elements[8],E[w+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-w),w):v.toArray(E,w)}function f(v,E,w,N){let P=v.value,_=E+"_"+w;if(Array.isArray(P)){N[_]===void 0&&(N[_]=[]);let S=N[_],it=!1;for(let W=0;W<P.length;W++)d(P[W],S,W)===!0&&(it=!0);return it}return d(P,N,_)}function d(v,E,w){if(E[w]===void 0)return typeof v=="number"||typeof v=="boolean"?E[w]=v:ArrayBuffer.isView(v)?E[w]=v.slice():E[w]=v.clone(),!0;{let N=E[w];if(typeof v=="number"||typeof v=="boolean"){if(N!==v)return E[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(N.equals(v)===!1)return N.copy(v),!0}}return!1}function g(v){let E=v.uniforms,w=0,N=16;for(let _=0,S=E.length;_<S;_++){let it=Array.isArray(E[_])?E[_]:[E[_]];for(let W=0,Z=it.length;W<Z;W++){let nt=it[W],tt=Array.isArray(nt.value)?nt.value:[nt.value],y=Array.isArray(E[_])||Array.isArray(nt.value),I=w;for(let C=0,G=tt.length;C<G;C++){let T=tt[C],z=x(T,y),V=w%N,ht=V%z.boundary,Ct=V+ht;w+=ht,Ct!==0&&N-Ct<z.storage&&(w+=N-Ct),C===0&&(I=w),w+=z.storage}let k=nt.type==="int"?Int32Array:nt.type==="uint"?Uint32Array:Float32Array;nt.__data=new k((w-I)/Float32Array.BYTES_PER_ELEMENT),nt.__offset=I}}let P=w%N;return P>0&&(w+=N-P),v.__size=w,v.__cache={},this}function x(v,E){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(v){let E=v.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),as=null;function yx(){return as===null&&(as=new Wo(vx,16,16,Qs,Yi),as.name="DFG_LUT",as.minFilter=ai,as.magFilter=ai,as.wrapS=Qi,as.wrapT=Qi,as.generateMipmaps=!1,as.needsUpdate=!0),as}var Tc=class{constructor(t={}){let{canvas:e=qf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=gi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=d,p=new Set([ql,Xl,Wl]),m=new Set([gi,qi,ao,_r,Gl,Vl]),v=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},N=null,P=null,_=[],S=[],it=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let W=this,Z=!1,nt=null,tt=null,y=null,I=null;this._outputColorSpace=Jn;let k=0,C=0,G=null,T=-1,z=null,V=new wn,ht=new wn,Ct=null,j=new ke(0),Rt=0,wt=e.width,mt=e.height,St=1,Y=null,xt=null,L=new wn(0,0,wt,mt),R=new wn(0,0,wt,mt),X=!1,Q=new qs,bt=new _l,lt=!1,rt=!1,gt=new fn,st=new Mt,dt=new wn,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function pt(){return G===null?St:1}let D=n;function jt(A,$){return e.getContext(A,$)}let Qt,Jt,K,ne,Et,Ae,U,b,ot,At,Dt,te,ue,Lt,zt,le,q,Ft,It,qt,re,fe,Te;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",De,!1),e.addEventListener("webglcontextrestored",Ue,!1),e.addEventListener("webglcontextcreationerror",me,!1),D===null){let $="webgl2";if(D=jt($,A),D===null)throw jt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(A){throw e.removeEventListener("webglcontextlost",De,!1),e.removeEventListener("webglcontextrestored",Ue,!1),e.removeEventListener("webglcontextcreationerror",me,!1),qe("WebGLRenderer: "+A.message),A}function We(){Qt=new Pg(D),Qt.init(),re=new dx(D,Qt),Jt=new yg(D,Qt,t,re),K=new ux(D,Qt),Jt.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),tt=D.createFramebuffer(),y=D.createFramebuffer(),I=D.createFramebuffer(),ne=new Ng(D),Et=new K1,Ae=new fx(D,Qt,K,Et,Jt,re,ne),U=new Ig(W),b=new Fp(D),fe=new _g(D,b),ot=new Lg(D,b,ne,fe),At=new Fg(D,ot,b,fe,ne),Ft=new Ug(D,Jt,Ae),zt=new Mg(Et),Dt=new $1(W,U,Qt,Jt,fe,zt),te=new xx(W,Et),ue=new Q1,Lt=new rx(Qt),q=new xg(W,U,K,At,g,c),le=new hx(W,At,Jt),Te=new _x(D,ne,Jt,K),It=new vg(D,Qt,ne),qt=new Dg(D,Qt,ne),ne.programs=Dt.programs,W.capabilities=Jt,W.extensions=Qt,W.properties=Et,W.renderLists=ue,W.shadowMap=le,W.state=K,W.info=ne}x!==gi&&(it=new Bg(x,e.width,e.height,a,s,r));let kt=new hu(W,D);this.xr=kt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=Qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(A){A!==void 0&&(St=A,this.setSize(wt,mt,!1))},this.getSize=function(A){return A.set(wt,mt)},this.setSize=function(A,$,Tt=!0){if(kt.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=A,mt=$,e.width=Math.floor(A*St),e.height=Math.floor($*St),Tt===!0&&(e.style.width=A+"px",e.style.height=$+"px"),it!==null&&it.setSize(e.width,e.height),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(wt*St,mt*St).floor()},this.setDrawingBufferSize=function(A,$,Tt){wt=A,mt=$,St=Tt,e.width=Math.floor(A*Tt),e.height=Math.floor($*Tt),this.setViewport(0,0,A,$)},this.setEffects=function(A){if(x===gi){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let $=0;$<A.length;$++)if(A[$].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}it.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(L)},this.setViewport=function(A,$,Tt,_t){A.isVector4?L.set(A.x,A.y,A.z,A.w):L.set(A,$,Tt,_t),K.viewport(V.copy(L).multiplyScalar(pt()).round())},this.getScissor=function(A){return A.copy(R)},this.setScissor=function(A,$,Tt,_t){A.isVector4?R.set(A.x,A.y,A.z,A.w):R.set(A,$,Tt,_t),K.scissor(ht.copy(R).multiplyScalar(pt()).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(A){K.setScissorTest(X=A)},this.setOpaqueSort=function(A){Y=A},this.setTransparentSort=function(A){xt=A},this.getClearColor=function(A){return A.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(A=!0,$=!0,Tt=!0){let _t=0;if(A){let ut=!1;if(G!==null){let ce=G.texture.format;ut=p.has(ce)}if(ut){let ce=G.texture.type,we=m.has(ce),de=q.getClearColor(),Me=q.getClearAlpha(),Ce=de.r,Ye=de.g,Je=de.b;we?(v[0]=Ce,v[1]=Ye,v[2]=Je,v[3]=Me,D.clearBufferuiv(D.COLOR,0,v)):(E[0]=Ce,E[1]=Ye,E[2]=Je,E[3]=Me,D.clearBufferiv(D.COLOR,0,E))}else _t|=D.COLOR_BUFFER_BIT}$&&(_t|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Tt&&(_t|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_t!==0&&D.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),nt=A},this.dispose=function(){e.removeEventListener("webglcontextlost",De,!1),e.removeEventListener("webglcontextrestored",Ue,!1),e.removeEventListener("webglcontextcreationerror",me,!1),q.dispose(),ue.dispose(),Lt.dispose(),Ae.dispose(),Et.dispose(),U.dispose(),At.dispose(),ot.dispose(),fe.dispose(),Te.dispose(),Dt.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",Sa),kt.removeEventListener("sessionend",wa),Bi.stop()};function De(A){A.preventDefault(),Wh("WebGLRenderer: Context Lost."),Z=!0}function Ue(){Wh("WebGLRenderer: Context Restored."),Z=!1;let A=ne.autoReset,$=le.enabled,Tt=le.autoUpdate,_t=le.needsUpdate,ut=le.type;We(),ne.autoReset=A,le.enabled=$,le.autoUpdate=Tt,le.needsUpdate=_t,le.type=ut}function me(A){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function cn(A){let $=A.target;$.removeEventListener("dispose",cn),Tn($)}function Tn(A){wi(A),Et.remove(A)}function wi(A){let $=Et.get(A).programs;$!==void 0&&($.forEach(function(Tt){Dt.releaseProgram(Tt)}),A.isShaderMaterial&&Dt.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,Tt,_t,ut,ce){$===null&&($=Ut);let we=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,de=Ta(A,$,Tt,_t,ut);K.setMaterial(_t,we);let Me=Tt.index,Ce=1;if(_t.wireframe===!0){if(Me=ot.getWireframeAttribute(Tt),Me===void 0)return;Ce=2}let Ye=Tt.drawRange,Je=Tt.attributes.position,Yt=Ye.start*Ce,Ke=(Ye.start+Ye.count)*Ce;ce!==null&&(Yt=Math.max(Yt,ce.start*Ce),Ke=Math.min(Ke,(ce.start+ce.count)*Ce)),Me!==null?(Yt=Math.max(Yt,0),Ke=Math.min(Ke,Me.count)):Je!=null&&(Yt=Math.max(Yt,0),Ke=Math.min(Ke,Je.count));let vn=Ke-Yt;if(vn<0||vn===1/0)return;fe.setup(ut,_t,de,Tt,Me);let He,nn=It;if(Me!==null&&(He=b.get(Me),nn=qt,nn.setIndex(He)),ut.isMesh)_t.wireframe===!0?(K.setLineWidth(_t.wireframeLinewidth*pt()),nn.setMode(D.LINES)):nn.setMode(D.TRIANGLES);else if(ut.isLine){let Rn=_t.linewidth;Rn===void 0&&(Rn=1),K.setLineWidth(Rn*pt()),ut.isLineSegments?nn.setMode(D.LINES):ut.isLineLoop?nn.setMode(D.LINE_LOOP):nn.setMode(D.LINE_STRIP)}else ut.isPoints?nn.setMode(D.POINTS):ut.isSprite&&nn.setMode(D.TRIANGLES);if(ut.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))nn.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let Rn=ut._multiDrawStarts,xe=ut._multiDrawCounts,$e=ut._multiDrawCount,je=Me?b.get(Me).bytesPerElement:1,Ai=Et.get(_t).currentProgram.getUniforms();for(let Un=0;Un<$e;Un++)Ai.setValue(D,"_gl_DrawID",Un),nn.render(Rn[Un]/je,xe[Un])}else if(ut.isInstancedMesh)nn.renderInstances(Yt,vn,ut.count);else if(Tt.isInstancedBufferGeometry){let Rn=Tt._maxInstanceCount!==void 0?Tt._maxInstanceCount:1/0,xe=Math.min(Tt.instanceCount,Rn);nn.renderInstances(Yt,vn,xe)}else nn.render(Yt,vn)};function ba(A,$,Tt,_t){nt!==null&&A.isNodeMaterial&&nt.setObject(_t,A),lt===!0&&zt.setState(A,Tt,!1),A.transparent===!0&&A.side===mi&&A.forceSinglePass===!1?(A.side=$n,A.needsUpdate=!0,ps(A,$,_t),A.side=Ks,A.needsUpdate=!0,ps(A,$,_t),A.side=mi):ps(A,$,_t)}this.compile=function(A,$,Tt=null){Tt===null&&(Tt=A),nt!==null&&nt.renderStart(A,$,Tt),P=Lt.get(Tt),P.init($),S.push(P),Tt.traverseVisible(function(ut){ut.isLight&&ut.layers.test($.layers)&&(P.pushLight(ut),ut.castShadow&&P.pushShadow(ut))}),A!==Tt&&A.traverseVisible(function(ut){ut.isLight&&ut.layers.test($.layers)&&(P.pushLight(ut),ut.castShadow&&P.pushShadow(ut))}),P.setupLights(),nt!==null&&nt.updateLights(P.state.lightsArray),rt=this.localClippingEnabled,lt=zt.init(this.clippingPlanes,rt),lt===!0&&zt.setGlobalState(this.clippingPlanes,$),nt!==null&&le.render(P.state.shadowsArray,Tt,$);let _t=new Set;return A.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let ce=ut.material;if(ce)if(Array.isArray(ce))for(let we=0;we<ce.length;we++){let de=ce[we];ba(de,Tt,$,ut),_t.add(de)}else ba(ce,Tt,$,ut),_t.add(ce)}),P=S.pop(),nt!==null&&nt.renderEnd(),_t},this.compileAsync=function(A,$,Tt=null){let _t=this.compile(A,$,Tt);return new Promise(ut=>{function ce(){if(_t.forEach(function(we){let Me=Et.get(we).currentProgram;(Me===void 0||Me.isReady())&&_t.delete(we)}),_t.size===0){ut(A);return}setTimeout(ce,10)}Qt.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Mr=null;function br(A){Mr&&Mr(A)}function Sa(){Bi.stop()}function wa(){Bi.start()}let Bi=new bd;Bi.setAnimationLoop(br),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(A){Mr=A,kt.setAnimationLoop(A),A===null?Bi.stop():Bi.start()},kt.addEventListener("sessionstart",Sa),kt.addEventListener("sessionend",wa),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;nt!==null&&nt.renderStart(A,$);let Tt=kt.enabled===!0&&kt.isPresenting===!0,_t=it!==null&&(G===null||Tt)&&it.begin(W,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(it===null||it.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera($),$=kt.getCamera()),A.isScene===!0&&A.onBeforeRender(W,A,$,G),P=Lt.get(A,S.length),P.init($),P.state.textureUnits=Ae.getTextureUnits(),S.push(P),gt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?bt.setFromArrayCamera($):Q.setFromProjectionMatrix(gt,Li,$.reversedDepth),rt=this.localClippingEnabled,lt=zt.init(this.clippingPlanes,rt),N=ue.get(A,_.length),N.init(),_.push(N),this.info.render.frame++,kt.enabled===!0&&kt.isPresenting===!0){let we=W.xr.getDepthSensingMesh();we!==null&&Ns(we,$,-1/0,W.sortObjects)}Ns(A,$,0,W.sortObjects),N.finish(),nt!==null&&nt.updateLights(P.state.lightsArray),W.sortObjects===!0&&N.sort(Y,xt),at=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,at&&q.addToRenderList(N,A),this.info.autoReset===!0&&this.info.reset(),lt===!0&&zt.beginShadows();let ut=P.state.shadowsArray;if(le.render(ut,A,$),lt===!0&&zt.endShadows(),(_t&&it.hasRenderPass())===!1){let we=N.opaque,de=N.transmissive;if(P.setupLights(),$.isArrayCamera){let Me=$.cameras;if(de.length>0)for(let Ce=0,Ye=Me.length;Ce<Ye;Ce++){let Je=Me[Ce];fi(we,de,A,Je)}at&&q.render(A);for(let Ce=0,Ye=Me.length;Ce<Ye;Ce++){let Je=Me[Ce];Sr(N,A,Je,Je.viewport)}}else de.length>0&&fi(we,de,A,$),at&&q.render(A),Sr(N,A,$)}G!==null&&C===0&&(Ae.updateMultisampleRenderTarget(G),Ae.updateRenderTargetMipmap(G)),_t&&it.end(W),A.isScene===!0&&A.onAfterRender(W,A,$),fe.resetDefaultState(),T=-1,z=null,S.pop(),S.length>0?(P=S[S.length-1],Ae.setTextureUnits(P.state.textureUnits),lt===!0&&zt.setGlobalState(W.clippingPlanes,P.state.camera)):P=null,_.pop(),_.length>0?N=_[_.length-1]:N=null,nt!==null&&nt.renderEnd()};function Ns(A,$,Tt,_t){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)Tt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)P.pushLight(A),A.castShadow&&P.pushShadow(A);else if(A.isSprite){let we=$.isArrayCamera?bt:Q;if(!A.frustumCulled||A.intersectsFrustum(we)){_t&&dt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(gt);let de=At.update(A),Me=A.material;Me.visible&&N.push(A,de,Me,Tt,dt.z,null,$)}}else if(A.isMesh||A.isLine||A.isPoints){let we=$.isArrayCamera?bt:Q;if(!A.frustumCulled||A.intersectsFrustum(we)){let de=At.update(A),Me=A.material;if(_t&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),dt.copy(A.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),dt.copy(de.boundingSphere.center)),dt.applyMatrix4(A.matrixWorld).applyMatrix4(gt)),Array.isArray(Me)){let Ce=de.groups;for(let Ye=0,Je=Ce.length;Ye<Je;Ye++){let Yt=Ce[Ye],Ke=Me[Yt.materialIndex];Ke&&Ke.visible&&N.push(A,de,Ke,Tt,dt.z,Yt,$)}}else Me.visible&&N.push(A,de,Me,Tt,dt.z,null,$)}}}let ce=A.children;for(let we=0,de=ce.length;we<de;we++)Ns(ce[we],$,Tt,_t)}function Sr(A,$,Tt,_t){let{opaque:ut,transmissive:ce,transparent:we}=A;P.setupLightsView(Tt),lt===!0&&zt.setGlobalState(W.clippingPlanes,Tt),_t&&K.viewport(V.copy(_t)),ut.length>0&&di(ut,$,Tt),ce.length>0&&di(ce,$,Tt),we.length>0&&di(we,$,Tt),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function fi(A,$,Tt,_t){if((Tt.isScene===!0?Tt.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[_t.id]===void 0){let Yt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[_t.id]=new yi(1,1,{generateMipmaps:!0,type:Yt?Yi:gi,minFilter:Cs,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rn.workingColorSpace})}let ce=P.state.transmissionRenderTarget[_t.id],we=_t.viewport||V;ce.setSize(we.z*W.transmissionResolutionScale,we.w*W.transmissionResolutionScale);let de=W.getRenderTarget(),Me=W.getActiveCubeFace(),Ce=W.getActiveMipmapLevel();W.setRenderTarget(ce),W.getClearColor(j),Rt=W.getClearAlpha(),Rt<1&&W.setClearColor(16777215,.5),W.clear(),at&&q.render(Tt);let Ye=W.toneMapping;W.toneMapping=os;let Je=_t.viewport;if(_t.viewport!==void 0&&(_t.viewport=void 0),P.setupLightsView(_t),lt===!0&&zt.setGlobalState(W.clippingPlanes,_t),di(A,Tt,_t),Ae.updateMultisampleRenderTarget(ce),Ae.updateRenderTargetMipmap(ce),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ke=0,vn=$.length;Ke<vn;Ke++){let He=$[Ke],{object:nn,geometry:Rn,material:xe,group:$e}=He;if(xe.side===mi&&nn.layers.test(_t.layers)){let je=xe.side;xe.side=$n,xe.needsUpdate=!0,wr(nn,Tt,_t,Rn,xe,$e),xe.side=je,xe.needsUpdate=!0,Yt=!0}}Yt===!0&&(Ae.updateMultisampleRenderTarget(ce),Ae.updateRenderTargetMipmap(ce))}W.setRenderTarget(de,Me,Ce),W.setClearColor(j,Rt),Je!==void 0&&(_t.viewport=Je),W.toneMapping=Ye}function di(A,$,Tt){let _t=$.isScene===!0?$.overrideMaterial:null;for(let ut=0,ce=A.length;ut<ce;ut++){let we=A[ut],{object:de,geometry:Me,group:Ce}=we,Ye=we.material;Ye.allowOverride===!0&&_t!==null&&(Ye=_t),de.layers.test(Tt.layers)&&wr(de,$,Tt,Me,Ye,Ce)}}function wr(A,$,Tt,_t,ut,ce){nt!==null&&ut.isNodeMaterial&&nt.setObject(A,ut),A.onBeforeRender(W,$,Tt,_t,ut,ce),A.modelViewMatrix.multiplyMatrices(Tt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ut.onBeforeRender(W,$,Tt,_t,A,ce),ut.transparent===!0&&ut.side===mi&&ut.forceSinglePass===!1?(ut.side=$n,ut.needsUpdate=!0,W.renderBufferDirect(Tt,$,_t,ut,A,ce),ut.side=Ks,ut.needsUpdate=!0,W.renderBufferDirect(Tt,$,_t,ut,A,ce),ut.side=mi):W.renderBufferDirect(Tt,$,_t,ut,A,ce),A.onAfterRender(W,$,Tt,_t,ut,ce)}function Aa(A){let $=0;for(let Tt of A)Tt.texture!==null&&$++;return $}function ps(A,$,Tt){$.isScene!==!0&&($=Ut);let _t=Et.get(A),ut=P.state.lights,ce=P.state.shadowsArray,we=ut.state.version,de=Dt.getParameters(A,ut.state,ce,$,Tt,P.state.lightProbeGridArray),Me=Dt.getProgramCacheKey(de),Ce=_t.programs;_t.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?$.environment:null,_t.fog=$.fog;let Ye=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;_t.envMap=U.get(A.envMap||_t.environment,Ye),_t.envMapRotation=_t.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,Ce===void 0&&(A.addEventListener("dispose",cn),Ce=new Map,_t.programs=Ce,_t.programVariants=new Map);let Je=Ce.get(Me);if(Je!==void 0){if(_t.currentProgram===Je&&_t.lightsStateVersion===we)return Fs(A,de),Je}else de.uniforms=Dt.getUniforms(A),nt!==null&&A.isNodeMaterial&&nt.build(A,Tt,de),A.onBeforeCompile(de,W),Je=Dt.acquireProgram(de,Me),Ce.set(Me,Je),_t.uniforms=de.uniforms;let Yt=_t.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Yt.clippingPlanes=zt.uniform),Fs(A,de),_t.needsLights=Ar(A),_t.lightsStateVersion=we,_t.needsLights&&(Yt.ambientLightColor.value=ut.state.ambient,Yt.lightProbe.value=ut.state.probe,Yt.sunLights.value=ut.state.sun,Yt.sunLightShadows.value=ut.state.sunShadow,Yt.directionalLights.value=ut.state.directional,Yt.directionalLightShadows.value=ut.state.directionalShadow,Yt.spotLights.value=ut.state.spot,Yt.spotLightShadows.value=ut.state.spotShadow,Yt.rectAreaLights.value=ut.state.rectArea,Yt.ltc_1.value=ut.state.rectAreaLTC1,Yt.ltc_2.value=ut.state.rectAreaLTC2,Yt.pointLights.value=ut.state.point,Yt.pointLightShadows.value=ut.state.pointShadow,Yt.hemisphereLights.value=ut.state.hemi,Yt.sunShadowMatrix.value=ut.state.sunShadowMatrix,Yt.sunShadowCascade.value=ut.state.sunShadowCascade,Yt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,Yt.spotLightMatrix.value=ut.state.spotLightMatrix,Yt.spotLightMap.value=ut.state.spotLightMap,Yt.pointShadowMatrix.value=ut.state.pointShadowMatrix),_t.numLightProbeGrids=Aa(P.state.lightProbeGridArray),_t.currentProgram=Je,_t.uniformsList=null,Je}function ms(A,$,Tt,_t,ut){let ce=Et.get(A),we=ce.currentProgram.id+","+_t+","+ut,de=ce.programVariants.get(we);return de===void 0?(de=ps(A,$,Tt),ce.programVariants.set(we,de)):(ce.currentProgram=de,ce.uniformsList=null,ce.outputColorSpace=_t,ce.toneMapping=ut),de}function Us(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=lo.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function Fs(A,$){let Tt=Et.get(A);Tt.outputColorSpace=$.outputColorSpace,Tt.batching=$.batching,Tt.batchingColor=$.batchingColor,Tt.instancing=$.instancing,Tt.instancingColor=$.instancingColor,Tt.instancingMorph=$.instancingMorph,Tt.skinning=$.skinning,Tt.morphTargets=$.morphTargets,Tt.morphNormals=$.morphNormals,Tt.morphColors=$.morphColors,Tt.morphTargetsCount=$.morphTargetsCount,Tt.numClippingPlanes=$.numClippingPlanes,Tt.numIntersection=$.numClipIntersection,Tt.vertexAlphas=$.vertexAlphas,Tt.vertexTangents=$.vertexTangents,Tt.toneMapping=$.toneMapping}function Ta(A,$,Tt,_t,ut){$.isScene!==!0&&($=Ut),Ae.resetTextureUnits();let ce=$.fog,we=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial?$.environment:null,de=G===null?W.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:rn.workingColorSpace,Me=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial&&!_t.envMap||_t.isMeshPhongMaterial&&!_t.envMap,Ce=U.get(_t.envMap||we,Me),Ye=_t.vertexColors===!0&&!!Tt.attributes.color&&Tt.attributes.color.itemSize===4,Je=!!Tt.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),Yt=!!Tt.morphAttributes.position,Ke=!!Tt.morphAttributes.normal,vn=!!Tt.morphAttributes.color,He=os;_t.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(He=W.toneMapping);let nn=Tt.morphAttributes.position||Tt.morphAttributes.normal||Tt.morphAttributes.color,Rn=nn!==void 0?nn.length:0,xe=Et.get(_t),$e=P.state.lights;if(lt===!0&&(rt===!0||A!==z)){let pn=A===z&&_t.id===T;zt.setState(_t,A,pn)}let je=!1,Ai=!1;_t.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==$e.state.version||ut.isBatchedMesh&&xe.batching===!1||!ut.isBatchedMesh&&xe.batching===!0||ut.isBatchedMesh&&xe.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&xe.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&xe.instancing===!1||!ut.isInstancedMesh&&xe.instancing===!0||ut.isSkinnedMesh&&xe.skinning===!1||!ut.isSkinnedMesh&&xe.skinning===!0||ut.isInstancedMesh&&xe.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&xe.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&xe.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&xe.instancingMorph===!1&&ut.morphTexture!==null||xe.envMap!==Ce||_t.fog===!0&&xe.fog!==ce||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==zt.numPlanes||xe.numIntersection!==zt.numIntersection)||xe.vertexAlphas!==Ye||xe.vertexTangents!==Je||xe.morphTargets!==Yt||xe.morphNormals!==Ke||xe.morphColors!==vn||xe.morphTargetsCount!==Rn||xe.numLightProbeGrids!==Aa(P.state.lightProbeGridArray)?je=!0:(xe.outputColorSpace!==de||xe.toneMapping!==He)&&(Ai=!0):(je=!0,xe.__version=_t.version);let Un=xe.currentProgram;(je===!0||Ai===!0)&&(Un=Ai===!0?ms(_t,$,ut,de,He):ps(_t,$,ut),nt&&_t.isNodeMaterial&&nt.onUpdateProgram(_t,Un,xe));let gs=!1,zi=!1,Ti=!1,en=Un.getUniforms(),En=xe.uniforms;if(K.useProgram(Un.program)&&(gs=!0,zi=!0,Ti=!0),_t.id!==T&&(T=_t.id,zi=!0),gs||z!==A){K.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),en.setValue(D,"projectionMatrix",A.projectionMatrix),en.setValue(D,"viewMatrix",A.matrixWorldInverse);let Pn=en.map.cameraPosition;Pn!==void 0&&Pn.setValue(D,st.setFromMatrixPosition(A.matrixWorld)),Jt.logarithmicDepthBuffer&&en.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&en.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,zi=!0,Ti=!0)}if(xe.needsLights&&($e.state.sunShadowMap.length>0&&en.setValue(D,"sunShadowMap",$e.state.sunShadowMap,Ae),$e.state.directionalShadowMap.length>0&&en.setValue(D,"directionalShadowMap",$e.state.directionalShadowMap,Ae),$e.state.spotShadowMap.length>0&&en.setValue(D,"spotShadowMap",$e.state.spotShadowMap,Ae),$e.state.pointShadowMap.length>0&&en.setValue(D,"pointShadowMap",$e.state.pointShadowMap,Ae)),ut.isSkinnedMesh){en.setOptional(D,ut,"bindMatrix"),en.setOptional(D,ut,"bindMatrixInverse");let pn=ut.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),en.setValue(D,"boneTexture",pn.boneTexture,Ae))}ut.isBatchedMesh&&(en.setOptional(D,ut,"batchingTexture"),en.setValue(D,"batchingTexture",ut._matricesTexture,Ae),en.setOptional(D,ut,"batchingIdTexture"),en.setValue(D,"batchingIdTexture",ut._indirectTexture,Ae),en.setOptional(D,ut,"batchingColorTexture"),ut._colorsTexture!==null&&en.setValue(D,"batchingColorTexture",ut._colorsTexture,Ae));let pi=Tt.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&Ft.update(ut,Tt,Un),(zi||xe.receiveShadow!==ut.receiveShadow)&&(xe.receiveShadow=ut.receiveShadow,en.setValue(D,"receiveShadow",ut.receiveShadow)),(_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial)&&_t.envMap===null&&$.environment!==null&&(En.envMapIntensity.value=$.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=yx()),zi){if(en.setValue(D,"toneMappingExposure",W.toneMappingExposure),xe.needsLights&&or(En,Ti),ce&&_t.fog===!0&&te.refreshFogUniforms(En,ce),te.refreshMaterialUniforms(En,_t,St,mt,P.state.transmissionRenderTarget[A.id]),xe.needsLights&&xe.numLightProbeGrids>0){let pn=w,Pn=0;for(let Ei of P.state.lightProbeGridArray)Ei.texture!==null&&(pn.textures[Pn]=Ei.texture,pn.min[Pn]=Ei.boundingBox.min,pn.max[Pn]=Ei.boundingBox.max,pn.resolution[Pn]=Ei.resolution,Pn++);for(let Ei in pn)pn[Ei].length=Pn;En.probesSH.value=pn.textures,En.probesMin.value=pn.min,En.probesMax.value=pn.max,En.probesResolution.value=pn.resolution}lo.upload(D,Us(xe),En,Ae)}if(_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(lo.upload(D,Us(xe),En,Ae),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&en.setValue(D,"center",ut.center),en.setValue(D,"modelViewMatrix",ut.modelViewMatrix),en.setValue(D,"normalMatrix",ut.normalMatrix),en.setValue(D,"modelMatrix",ut.matrixWorld),_t.uniformsGroups!==void 0){let pn=_t.uniformsGroups;for(let Pn=0,Ei=pn.length;Pn<Ei;Pn++){let xs=pn[Pn];Te.update(xs,Un),Te.bind(xs,Un)}}return Un}function or(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.sunLights.needsUpdate=$,A.sunLightShadows.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function Ar(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,$,Tt){let _t=Et.get(A);_t.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,_t.__autoAllocateDepthBuffer===!1&&(_t.__useRenderToTexture=!1),Et.get(A.texture).__webglTexture=$,Et.get(A.depthTexture).__webglTexture=_t.__autoAllocateDepthBuffer?void 0:Tt,_t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,$){let Tt=Et.get(A);Tt.__webglFramebuffer=$,Tt.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,Tt=0){G=A,k=$,C=Tt;let _t=null,ut=!1,ce=!1;if(A){let de=Et.get(A);if(de.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(D.FRAMEBUFFER,de.__webglFramebuffer),V.copy(A.viewport),ht.copy(A.scissor),Ct=A.scissorTest,K.viewport(V),K.scissor(ht),K.setScissorTest(Ct),T=-1;return}else if(de.__webglFramebuffer===void 0)Ae.setupRenderTarget(A);else if(de.__hasExternalTextures)Ae.rebindTextures(A,Et.get(A.texture).__webglTexture,Et.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ye=A.depthTexture;if(de.__boundDepthTexture!==Ye){if(Ye!==null&&Et.has(Ye)&&(A.width!==Ye.image.width||A.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(A)}}let Me=A.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ce=!0);let Ce=Et.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ce[$])?_t=Ce[$][Tt]:_t=Ce[$],ut=!0):A.samples>0&&Ae.useMultisampledRTT(A)===!1?_t=Et.get(A).__webglMultisampledFramebuffer:Array.isArray(Ce)?_t=Ce[Tt]:_t=Ce,V.copy(A.viewport),ht.copy(A.scissor),Ct=A.scissorTest}else V.copy(L).multiplyScalar(St).floor(),ht.copy(R).multiplyScalar(St).floor(),Ct=X;if(Tt!==0&&(_t=tt),K.bindFramebuffer(D.FRAMEBUFFER,_t)&&K.drawBuffers(A,_t),K.viewport(V),K.scissor(ht),K.setScissorTest(Ct),ut){let de=Et.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+$,de.__webglTexture,Tt)}else if(ce){let de=$;for(let Me=0;Me<A.textures.length;Me++){let Ce=Et.get(A.textures[Me]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Me,Ce.__webglTexture,Tt,de)}}else if(A!==null&&Tt!==0){let de=Et.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,de.__webglTexture,Tt)}T=-1};function ar(A){let $=Et.get(A);return($.__readFormat!==A.format||$.__readType!==A.type)&&($.__readFormat=A.format,$.__readType=A.type,$.__formatReadable=Jt.textureFormatReadable(A.format),$.__typeReadable=Jt.textureTypeReadable(A.type)),$}this.readRenderTargetPixels=function(A,$,Tt,_t,ut,ce,we,de=0){if(!(A&&A.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we],Array.isArray(Me)&&(Me=Me[0])),Me){K.bindFramebuffer(D.FRAMEBUFFER,Me);try{let Ce=A.textures[de],Ye=Ce.format,Je=Ce.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);let Yt=ar(Ce);if(Yt.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-_t&&Tt>=0&&Tt<=A.height-ut&&D.readPixels($,Tt,_t,ut,re.convert(Ye),re.convert(Je),ce)}finally{let Ce=G!==null?Et.get(G).__webglFramebuffer:null;K.bindFramebuffer(D.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(A,$,Tt,_t,ut,ce,we,de=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we],Array.isArray(Me)&&(Me=Me[0])),Me)if($>=0&&$<=A.width-_t&&Tt>=0&&Tt<=A.height-ut){K.bindFramebuffer(D.FRAMEBUFFER,Me);let Ce=A.textures[de],Ye=Ce.format,Je=Ce.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);let Yt=ar(Ce);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ke),D.bufferData(D.PIXEL_PACK_BUFFER,ce.byteLength,D.STREAM_READ),D.readPixels($,Tt,_t,ut,re.convert(Ye),re.convert(Je),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let vn=G!==null?Et.get(G).__webglFramebuffer:null;K.bindFramebuffer(D.FRAMEBUFFER,vn);let He=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Zf(D,He,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ke),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ce),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ke),D.deleteSync(He),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,$=null,Tt=0){let _t=Math.pow(2,-Tt),ut=Math.floor(A.image.width*_t),ce=Math.floor(A.image.height*_t),we=$!==null?$.x:0,de=$!==null?$.y:0;Ae.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,Tt,0,0,we,de,ut,ce),K.unbindTexture()},this.copyTextureToTexture=function(A,$,Tt=null,_t=null,ut=0,ce=0){let we,de,Me,Ce,Ye,Je,Yt,Ke,vn,He=A.isCompressedTexture?A.mipmaps[ce]:A.image;if(Tt!==null)we=Tt.max.x-Tt.min.x,de=Tt.max.y-Tt.min.y,Me=Tt.isBox3?Tt.max.z-Tt.min.z:1,Ce=Tt.min.x,Ye=Tt.min.y,Je=Tt.isBox3?Tt.min.z:0;else{let en=Math.pow(2,-ut);we=Math.floor(He.width*en),de=Math.floor(He.height*en),A.isDataArrayTexture?Me=He.depth:A.isData3DTexture?Me=Math.floor(He.depth*en):Me=1,Ce=0,Ye=0,Je=0}_t!==null?(Yt=_t.x,Ke=_t.y,vn=_t.z):(Yt=0,Ke=0,vn=0);let nn=re.convert($.format),Rn=re.convert($.type),xe;$.isData3DTexture?(Ae.setTexture3D($,0),xe=D.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Ae.setTexture2DArray($,0),xe=D.TEXTURE_2D_ARRAY):(Ae.setTexture2D($,0),xe=D.TEXTURE_2D),K.activeTexture(D.TEXTURE0),K.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,$.flipY),K.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),K.pixelStorei(D.UNPACK_ALIGNMENT,$.unpackAlignment);let $e=K.getParameter(D.UNPACK_ROW_LENGTH),je=K.getParameter(D.UNPACK_IMAGE_HEIGHT),Ai=K.getParameter(D.UNPACK_SKIP_PIXELS),Un=K.getParameter(D.UNPACK_SKIP_ROWS),gs=K.getParameter(D.UNPACK_SKIP_IMAGES);K.pixelStorei(D.UNPACK_ROW_LENGTH,He.width),K.pixelStorei(D.UNPACK_IMAGE_HEIGHT,He.height),K.pixelStorei(D.UNPACK_SKIP_PIXELS,Ce),K.pixelStorei(D.UNPACK_SKIP_ROWS,Ye),K.pixelStorei(D.UNPACK_SKIP_IMAGES,Je);let zi=A.isDataArrayTexture||A.isData3DTexture,Ti=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){let en=Et.get(A),En=Et.get($),pi=Et.get(en.__renderTarget),pn=Et.get(En.__renderTarget);K.bindFramebuffer(D.READ_FRAMEBUFFER,pi.__webglFramebuffer),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let Pn=0;Pn<Me;Pn++)zi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.get(A).__webglTexture,ut,Je+Pn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.get($).__webglTexture,ce,vn+Pn)),D.blitFramebuffer(Ce,Ye,Ce+we,Ye+de,Yt,Ke,Yt+we,Ke+de,D.DEPTH_BUFFER_BIT,D.NEAREST);K.bindFramebuffer(D.READ_FRAMEBUFFER,null),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(ut!==0||A.isRenderTargetTexture||Et.has(A)){let en=Et.get(A),En=Et.get($);K.bindFramebuffer(D.READ_FRAMEBUFFER,y),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,I);for(let pi=0;pi<Me;pi++)zi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,en.__webglTexture,ut,Je+pi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,en.__webglTexture,ut),Ti?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,En.__webglTexture,ce,vn+pi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,En.__webglTexture,ce),ut!==0?D.blitFramebuffer(Ce,Ye,Ce+we,Ye+de,Yt,Ke,Yt+we,Ke+de,D.COLOR_BUFFER_BIT,D.NEAREST):Ti?D.copyTexSubImage3D(xe,ce,Yt,Ke,vn+pi,Ce,Ye,we,de):D.copyTexSubImage2D(xe,ce,Yt,Ke,Ce,Ye,we,de);K.bindFramebuffer(D.READ_FRAMEBUFFER,null),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ti?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(xe,ce,Yt,Ke,vn,we,de,Me,nn,Rn,He.data):$.isCompressedArrayTexture?D.compressedTexSubImage3D(xe,ce,Yt,Ke,vn,we,de,Me,nn,He.data):D.texSubImage3D(xe,ce,Yt,Ke,vn,we,de,Me,nn,Rn,He):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ce,Yt,Ke,we,de,nn,Rn,He.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ce,Yt,Ke,He.width,He.height,nn,He.data):D.texSubImage2D(D.TEXTURE_2D,ce,Yt,Ke,we,de,nn,Rn,He);K.pixelStorei(D.UNPACK_ROW_LENGTH,$e),K.pixelStorei(D.UNPACK_IMAGE_HEIGHT,je),K.pixelStorei(D.UNPACK_SKIP_PIXELS,Ai),K.pixelStorei(D.UNPACK_SKIP_ROWS,Un),K.pixelStorei(D.UNPACK_SKIP_IMAGES,gs),ce===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&D.generateMipmap(xe),K.unbindTexture()},this.initRenderTarget=function(A){Et.get(A).__webglFramebuffer===void 0&&Ae.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ae.setTextureCube(A,0):A.isData3DTexture?Ae.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ae.setTexture2DArray(A,0):Ae.setTexture2D(A,0),K.unbindTexture()},this.resetState=function(){k=0,C=0,G=null,K.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=rn._getDrawingBufferColorSpace(t),e.unpackColorSpace=rn._getUnpackColorSpace()}};var ln=(i,t=0,e=1)=>i<t?t:i>e?e:i,Pt=(i,t,e)=>i+(t-i)*e,_n=(i,t,e)=>{let n=ln((e-i)/(t-i));return n*n*(3-2*n)},dn=(i,t=0)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},_u=i=>{let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Ls=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return Pt(Pt(dn(e,n),dn(e+1,n),o),Pt(dn(e,n+1),dn(e+1,n+1),o),a)},ho=(i,t)=>Ls(i,t)*.6+Ls(i*2.3+7,t*2.3+3)*.28+Ls(i*5.1,t*5.1+9)*.12,yr=i=>120*Math.sin(i/1150)+42*Math.sin(i/340+1),_a=i=>120/1150*Math.cos(i/1150)+42/340*Math.cos(i/340+1),Rc=(i,t)=>{let e=r=>Math.hypot(1,_a(r)),n=e(i),s=i+t;for(let r=0;r<3;r++){let o=e(s);s+=(t-(s-i)/6*(n+4*e((i+s)/2)+o))/o}return s},Dd=new Map,J=i=>{let t=Dd.get(i);if(!t){let e=new ke(i);t=[e.r,e.g,e.b],Dd.set(i,t)}return t},Vt=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Hn=(i,t,e)=>[Pt(i[0],t[0],e),Pt(i[1],t[1],e),Pt(i[2],t[2],e)],Sn=(i,t,e,n)=>[i.x+i.rx*t-i.rz*n,i.y+e,i.z+i.rz*t+i.rx*n],yt={x:0,y:0,z:0,rx:1,rz:0},Oe=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=e[0]-t[0],a=e[1]-t[1],c=e[2]-t[2],l=n[0]-t[0],h=n[1]-t[1],u=n[2]-t[2],f=a*u-c*h,d=c*l-o*u,g=o*h-a*l,x=Math.hypot(f,d,g)||1;r=[f/x,d/x,g/x]}this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let o=0;o<3;o++)this.n.push(r[0],r[1],r[2]),this.c.push(s[0],s[1],s[2])}quad(t,e,n,s,r,o){this.tri(t,e,n,r,o),this.tri(t,n,s,r,o)}squad(t,e,n,s,r,o,a,c,l){let h=[t,e,n,t,n,s],u=[r,o,a,r,a,c];for(let f=0;f<6;f++)this.p.push(...h[f]),this.n.push(...u[f]),this.c.push(...l)}up(t,e,n,s,r){(e[2]-t[2])*(n[0]-t[0])-(e[0]-t[0])*(n[2]-t[2])<0?this.quad(s,n,e,t,r):this.quad(t,e,n,s,r)}box(t,e,n,s,r,o,a,c,l){let h=(E,w,N)=>Sn(t,E,w,N),u=h(e,s,a),f=h(n,s,a),d=h(n,r,a),g=h(e,r,a),x=h(e,s,o),p=h(n,s,o),m=h(n,r,o),v=h(e,r,o);this.quad(u,f,d,g,c),this.quad(p,x,v,m,c),this.quad(f,p,m,d,c),this.quad(x,u,g,v,c),this.quad(g,d,m,v,l||c)}gable(t,e,n,s,r,o,a,c,l){let h=(v,E,w)=>Sn(t,v,E,w),u=(e+n)/2,f=h(e,s,a),d=h(n,s,a),g=h(u,s+r,a),x=h(e,s,o),p=h(n,s,o),m=h(u,s+r,o);this.quad(d,p,m,g,c),this.quad(x,f,g,m,c),this.tri(f,d,g,l),this.tri(p,x,m,l)}geo(){let t=new Dn;return t.setAttribute("position",new an(this.p,3)),t.setAttribute("normal",new an(this.n,3)),t.setAttribute("color",new an(this.c,3)),t}get empty(){return!this.p.length}},us={city:{r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:["#7f8a64","#8a8871","#767f5e","#94907c"],lf:["#4f7d3a","#3f6d35","#5f8a44"],ex:[["temple",.12]]},plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:["#86a24c","#a7ad55","#6f9443","#c2b066","#7c9a48"],lf:["#4d8039","#3d6f33","#6a9447"],ex:[["cow",1.6],["temple",.12]]},deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:["#a39a5c","#b39c62","#8d9350","#a98a58","#94985a"],lf:["#5f8240","#73904a","#4f7338"],ex:[["turbine",.22],["rock",3],["cow",.6]]},hills:{r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:["#4f7d3c","#5d8a43","#467236","#6b8f4a","#58803f"],lf:["#2f6630","#3d7636","#4f8a3e","#2a5a2d"],ex:[["rock",4]]},coast:{r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:["#6f9a4a","#84a655","#5f8c42","#9aa862"],lf:["#3f7d3a","#569145","#357034"]},desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:["#d3b27a","#c9a66c","#dcbd88","#c59f65"],lf:["#8a8a48","#77803f"],ex:[["camel",1.2],["rock",1]]},south:{r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:["#6da045","#86b04e","#5d9040","#9bb45a","#6aa7a6"],lf:["#3f8038","#2f6e31","#579444"],ex:[["gopuram",.14],["cow",.8]]},east:{r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:["#4e7a38","#5a843f","#436d33","#658c46"],lf:["#2d6630","#387234","#4b8540","#25562a"]},kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:["#6e8e5a","#7fa05e","#5f8250","#9ab070","#6c8c50"],lf:["#2f5a3e","#3a6a44","#c8642e","#5e8a3e"],ex:[["rock",4]]},punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:["#e0c244","#e8cc4c","#7faf4a","#8fb855","#b8a060"],lf:["#4f7a3a","#5e8a3e","#6a9447"],ex:[["dome",.14],["cow",1.6,"#2c2b2e"]]},kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:["#4e9a4a","#5fae54","#3e8a44","#6bb05c"],lf:["#2f6e36","#3a7d3c","#5ea04a"],ex:[["church",.1],["temple",.08]]},cape:{r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:["#c9b48a","#b8a478","#a8966a","#9aa066"],lf:["#3f7a3a","#4f8a44"],ex:[["rock",7]]}},Mx={rcity:"city",rplains:"plains",rdeccan:"deccan",rcoast:"coast",rghat:"hills",rdesert:"desert",rsouth:"south",rtemple:"deccan",rnarmada:"plains",rforest:"east"},bx=(i,t)=>({...us[i],ex:[],...t}),Nn=(i,t,...e)=>{for(let n of e)us[n]=bx(i,t)};Nn("city",{},"wcity","mumbai");Nn("coast",{hs:1.2},"ocean","subsea");us.ocean.oc=1;Nn("kashmir",{pop:0,g:["#6e9a50","#7ea44e","#8eb45e","#6e9a48"],lf:["#2f5a3a","#3a6a3e","#4f8a3e"],ex:[["rock",3],["church",.06]]},"alpine");Nn("kashmir",{pine:.35,pop:.1,tr:40,hs:.4,g:["#6e7a62","#7e8a6a","#8e967a","#a49e88"],ex:[["rock",8]]},"mount","pass");Nn("kashmir",{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:["#b8a47a","#c2ae82","#a8986e","#b4a276"],ex:[["rock",8]]},"plateau","leh","lahaul","barren");Nn("desert",{r:14,l:14,far:30,g:["#f0f4f8","#e6eef6","#dce8f2","#eef4fa"],tr:0,hs:0,ex:[["rock",1.5,"#c9dbe8"]]},"polar");Nn("desert",{r:26,l:22,far:60,g:["#e2b474","#e8be80","#deb070","#d8a866"],tr:2,hs:0,ex:[["camel",1.4]]},"dunes");Nn("desert",{ex:[["camel",1.4]]},"jodhpur");Nn("desert",{palm:.8,tr:10,tw:1.5,g:["#e0c894","#e6d0a0","#dcc490","#d2b884"]},"gulf");Nn("desert",{mt:150,tc:1,tr:5,g:["#c88a5a","#d2966a","#dca676","#bc7e52"],ex:[["rock",5]]},"mesa");Nn("desert",{tr:12,g:["#c0663a","#c8703e","#d2804a","#a85834"],ex:[["rock",3]]},"outback");Nn("desert",{tr:14,g:["#c8b46a","#d2be72","#c4b066","#dcc880"],lf:["#7f8a42","#6f7f3a"]},"savanna");Nn("desert",{g:["#c8946a","#d2a070","#dcac7c","#bc8a5e"],tr:8},"kalahari");Nn("south",{palm:.85,fld:.9,g:["#8fb458","#a8c46a","#7ea04a","#c9b07a"]},"nile");Nn("south",{palm:.3,g:["#6da045","#7cc453","#6ab0b8","#8fd068"]},"paddy");Nn("plains",{palm:0,ex:[["church",.1],["cow",1.6]],g:["#8eb45e","#a8c46a","#d8cc68","#7ea44e"]},"euro");Nn("plains",{palm:0,tr:8,g:["#e2c860","#d8bc56","#8eb45e","#c8b05e"],ex:[["cow",1.6]]},"prairie");Nn("plains",{palm:0,tr:4,hs:.5,fld:0,g:["#9aa460","#a8b06a","#b8b878","#98a05e"],ex:[["cow",1]]},"steppe");Nn("coast",{palm:.15,g:["#a8a46a","#b8b47a","#c8bc86","#9a9a62"],lf:["#5f7a42","#4f6a3a"]},"med");Nn("east",{palm:.35,tr:200,g:["#2e6a36","#3e8a3e","#2e7a34","#4e9a44"]},"jungle");Nn("east",{pine:.85,palm:0,tr:170,g:["#4e6e50","#5e7e5a","#6e8a64","#4e6e4e"]},"taiga");for(let i in us)for(let t of["oc","mt","tc","lag","pine","pop","wf"])us[i][t]=us[i][t]||0;var uo=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900],In=120,ii=8,Ds=23,bi=3.5,va=6.4,Vn=null,mo=.7,uu=1.6,Yn=.5,Ma=i=>i<.1?Pt(1.4,uu,i/.1):i<.76?uu:uu*Math.pow(Math.max(0,1-Math.pow((i-.76)/.24,2.5)),1/2.1),Nd=i=>{let t=i.length,e=[],n=[],s=[];for(let r=0;r<t-1;r++)e.push(i[r+1][0]-i[r][0]),n.push((i[r+1][1]-i[r][1])/e[r]);for(let r=0;r<t;r++)s.push(r===0?n[0]:r===t-1?n[t-2]:n[r-1]*n[r]<=0?0:2*n[r-1]*n[r]/(n[r-1]+n[r]));return r=>{let o=0;for(;o<t-2&&i[o+1][0]<r;)o++;let a=ln((r-i[o][0])/e[o]),c=a*a,l=c*a;return i[o][1]*(2*l-3*c+1)+e[o]*s[o]*(l-2*c+a)+i[o+1][1]*(3*c-2*l)+e[o]*s[o+1]*(l-c)}},cs=[[0,1],[.4,.985],[.7,.9],[.88,.74],[.97,.56],[1,.42]],tr=[[0,1],[.3,.985],[.55,.9],[.75,.76],[.9,.58],[.98,.43],[1,.36]],Sx={duck:{L:8.5,top:[[0,1],[.25,.965],[.5,.83],[.7,.65],[.85,.5],[.95,.4],[1,.31]],wid:tr},arrow:{L:9.5,top:[[0,1],[.25,.95],[.5,.8],[.75,.58],[.93,.4],[1,.3]],wid:tr},bullet:{L:5,top:[[0,1],[.3,.975],[.6,.87],[.8,.72],[.93,.55],[1,.38]],wid:cs},swan:{L:10.2,top:[[0,1],[.18,.96],[.36,.8],[.52,.6],[.68,.46],[.85,.37],[.96,.31],[1,.28]],wid:tr},beak:{L:9,top:[[0,1],[.12,1.02],[.3,.97],[.48,.82],[.63,.63],[.8,.49],[.93,.4],[1,.3]],wid:tr},wedge:{L:6.5,top:[[0,1],[.3,.9],[.65,.69],[.85,.53],[.95,.43],[1,.32]],wid:cs},needle:{L:10.5,top:[[0,1],[.25,.95],[.5,.81],[.72,.63],[.9,.46],[1,.33]],wid:tr},shovel:{L:8,top:[[0,1],[.15,.98],[.32,.86],[.48,.66],[.62,.54],[.85,.44],[.96,.36],[1,.29]],wid:tr},orca:{L:7,top:[[0,1],[.25,1],[.55,.9],[.78,.7],[.92,.5],[1,.34]],wid:cs},blunt:{L:4.2,top:[[0,1],[.4,.98],[.7,.86],[.88,.7],[.97,.55],[1,.44]],wid:cs},slope:{L:5,top:[[0,1],[.3,.88],[.65,.68],[.9,.52],[1,.38]],wid:cs},dome:{L:5.4,top:[[0,1],[.35,.98],[.65,.84],[.85,.64],[.95,.5],[1,.38]],wid:cs},box:{L:2.6,top:[[0,1],[.5,.97],[.8,.86],[.94,.7],[1,.52]],wid:[[0,1],[.5,.985],[.8,.93],[.95,.8],[1,.62]]},chin:{L:4.4,top:[[0,1],[.25,.97],[.5,.8],[.72,.56],[.92,.44],[1,.34]],wid:cs},aero:{L:6.6,top:[[0,1],[.3,.97],[.6,.82],[.82,.62],[.95,.45],[1,.34]],wid:tr},prow:{L:5,top:[[0,1],[.3,.93],[.6,.74],[.85,.5],[1,.34]],wid:tr},visor:{L:3.4,top:[[0,1],[.45,.985],[.72,.88],[.9,.7],[.98,.54],[1,.44]],wid:cs},step:{L:5.8,top:[[0,1],[.15,.98],[.34,.82],[.5,.64],[.75,.55],[.92,.46],[1,.36]],wid:cs},arc:{L:6,top:[[0,1],[.35,.95],[.65,.77],[.88,.54],[1,.35]],wid:cs}};function wx(i,t,e){let n=Sx[i];if(Ds=t?25:23,bi=e?4.2:3.5,va=n?n.L:6.4,Vn=null,!n)return;let s=Nd(n.top),r=Nd(n.wid),o=a=>{for(let c=0;c<1;c+=.005)if(s(c)<a)return Math.asin(c)*2/Math.PI;return .8};Vn={top:s,wid:r,ls:ln(va/5.2,1,1.75),w:[Math.max(.1,o(.965)-.02),Math.min(.8,o(va<4.5?.78:.7))]}}var si=(i,t)=>{let e=i<=1?i:2-i,n=i<=1?1:-1,s=t*t,r=Vn?Math.sin(t*Math.PI/2):0,o=bi*(Vn?Vn.top(r):Math.pow(1-Math.pow(t*.93,2.35),.53)),a=.16*s*s;return[n*Ma(e)*(Vn?Vn.wid(r):Math.pow(1-Math.pow(t*.94,2.9),.42)),Yn+a+e*(o-a)]};function Bc(i){let t=i.g.map(([n,s])=>[n,J(s)]),e=(i.bands||[]).map(([n,s,r])=>[n,n+s,J(r)]);return n=>{for(let a of e)if(n>=a[0]&&n<a[1])return a[2];let s=0;for(;s<t.length-1&&t[s+1][0]<=n;)s++;let r=t[s],o=t[Math.min(s+1,t.length-1)];return Hn(r[1],o[1],o[0]>r[0]?ln((n-r[0])/(o[0]-r[0])):0)}}function Ic(i,t){let e=[0,.05,.1,vu,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(let[n]of i.g)e.push(1-n);for(let[n,s]of i.bands||[])e.push(1-n,1-n-s);if(t){e.push(.2,.5);for(let n=1;n<24;n++)e.push(n/24);for(let n=0;n<34;n++)e.push(.7+n*.0088)}return e.filter(n=>n>=0&&n<=1).sort((n,s)=>n-s).filter((n,s,r)=>!s||n-r[s-1]>.004)}function An(i,t,e,n,s,r,o,a,c=a){for(let l=0;l<o;l++){let h=l/o*6.2832,u=(l+1)/o*6.2832,f=Math.sin(h),d=Math.cos(h),g=Math.sin(u),x=Math.cos(u),p=n+f*r,m=s+d*r,v=n+g*r,E=s+x*r;i.squad([t,p,m],[e,p,m],[e,v,E],[t,v,E],[0,f,d],[0,f,d],[0,g,x],[0,g,x],a),c&&(i.tri([e,n,s],[e,v,E],[e,p,m],c),i.tri([t,n,s],[t,p,m],[t,v,E],c))}}function Cn(i,t,e,n,s,r,o,a,c=a){for(let l=0;l<o;l++){let h=l/o*6.2832,u=(l+1)/o*6.2832,f=Math.sin(h),d=Math.cos(h),g=Math.sin(u),x=Math.cos(u),p=t+d*r,m=e+f*r,v=t+x*r,E=e+g*r;i.squad([p,n,m],[p,s,m],[v,s,E],[v,n,E],[d,0,f],[d,0,f],[x,0,g],[x,0,g],a),i.tri([t,s,e],[v,s,E],[p,s,m],c)}}function fs(i,t,e,n,s){let r=(a,c)=>[a,c[1],c[0]],o=0;for(let a=0;a<4;a++){let c=n[a],l=n[(a+1)%4];o+=c[0]*l[1]-l[0]*c[1]}o>0&&(n=[...n].reverse()),i.quad(...n.map(a=>r(e,a)),s),i.quad(...[...n].reverse().map(a=>r(t,a)),s);for(let a=0;a<4;a++){let c=n[a],l=n[(a+1)%4];i.quad(r(t,c),r(t,l),r(e,l),r(e,c),s)}}var ds=.46,Ji=1.3,vu=.16;function Ax(i){let t=new Oe,e=J("#a9b1bb"),n=J("#5d6672"),s=J("#14181d"),r=J("#8b949f");if(An(t,-.8,.8,0,0,.085,8,n,null),i>20)for(let o of[-.42,.3])An(t,o,o+.12,0,0,.3,i,r,J("#777f8a"));for(let o of[1,-1]){let a=(c,l)=>o>0?[c,l]:[-l,-c];An(t,...a(.765,.8),0,0,ds+.032,i,e),An(t,...a(.8,.93),0,0,ds,i,e,e),An(t,...a(.93,.938),0,0,ds*.83,i,n);for(let c=0;c<6;c++){let l=c/6*6.2832;An(t,...a(.938,.946),Math.sin(l)*.255,Math.cos(l)*.255,.062,i>20?8:5,s)}An(t,...a(.938,.975),0,0,.15,i>20?12:6,r)}return t}function Tx(i){let t=new Oe,e=J("#4b5461"),n=J("#7a8491"),s=J("#1b2026"),r=J("#c9962e"),o=i?14:6;for(let a of[1,-1]){let c=(h,u)=>a>0?[h,u]:[-u,-h],l=(h,u,f,d)=>fs(t,...c(h,u),f,d);l(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],e);for(let h of[1,-1]){let u=f=>f.map(d=>[d[0]*h,d[1]]);l(1.04,1.17,u([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),e),l(1.04,1.17,u([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),e),l(1.06,1.15,u([[.5,.46],[.5,.56],[Ji,.53],[Ji,.4]]),n),An(t,...c(.99,1.17),ds,h*Ji,.145,o,e,n),An(t,...c(1.17,1.2),ds,h*Ji,.085,o,n,s);for(let f=0;f<(i?4:2);f++)Cn(t,a*1.1,h*Ji,.6+f*.05,.63+f*.05,.095,o,f%2?n:r);t.box(yt,...c(.7,1),.86,.98,h*1.74-.05,h*1.74+.05,e),i&&t.box(yt,...c(.8,.9),.08,.5,h*1.86-.025,h*1.86+.025,s)}for(let h=0;h<4;h++)Cn(t,a*1.02,0,.64+h*.09,.715+h*.09,h%2?.24:.27,o,s);An(t,...c(1.17,1.2),.54,-.42,.05,8,n),t.box(yt,...c(1.18,1.25),.6,.66,-.95,.25,r),t.box(yt,...c(1.17,1.23),.58,.68,.25,.75,n)}t.box(yt,-1.04,1.04,.46,.7,-.28,.28,e);for(let a of[1,-1])t.box(yt,-.62,.28,.28,.66,a*.72-.24,a*.72+.24,s),t.box(yt,.3,.66,.4,.66,a*.86-.12,a*.86+.12,n);return t}function Ud(i,t,e){let n=new Oe,s=new Oe,r=new Oe,o=new Oe,a=new Oe,c=new Oe,l=new Oe,h=new Oe,u=[],f=[],d=Bc(i),g=-Ds/2,x=Ds/2,p=t?g+va:g,m=Ic(i,!1),v=.2,E=J("#b9bfc8"),w=J("#12181f"),N=J("#0b1016"),P=J("#59616b"),_=R=>R>.93&&!i.rf?Hn(d(1-R),E,.55):d(1-R),S=m.reduce((R,X)=>Math.abs(X-vu)<Math.abs(R-vu)?X:R,9),it=Yn+S*bi,W=[t?p+2.45:g+4,x-4],Z=W.map(R=>[R-2.02,R+2.02]),nt=R=>p-va*Math.sin(R*Math.PI/2),tt=R=>[...R,...R.slice(0,-1).reverse().map(X=>2-X)],y=(R,X)=>{let Q=si(ln(R-.004,0,2),X),bt=si(ln(R+.004,0,2),X),lt=bt[1]-Q[1],rt=Q[0]-bt[0],gt=0,st=Math.hypot(lt,rt)||1;if(lt/=st,rt/=st,X>0){let Ut=Math.min(1,X+.02),at=Math.max(0,X-.02),pt=si(R,Ut),D=si(R,at),jt=nt(Ut)-nt(at)||-.01;gt=-(lt*(pt[0]-D[0])+rt*(pt[1]-D[1]))/jt}let dt=Math.hypot(lt,rt,gt)||1;return[lt/dt,rt/dt,gt/dt]};{let R=tt(m),X=t?p:g+v,Q=x-v;for(let rt=0;rt<R.length-1;rt++){let gt=si(R[rt],0),st=si(R[rt+1],0),dt=(R[rt]+R[rt+1])/2,Ut=dt<=1?dt:2-dt,at=y(R[rt],0),pt=y(R[rt+1],0);for(let[D,jt]of Ut<S?[[X,Z[0][0]],[Z[0][1],Z[1][0]],[Z[1][1],Q]]:[[X,Q]])jt>D&&n.squad([gt[0],gt[1],D],[st[0],st[1],D],[st[0],st[1],jt],[gt[0],gt[1],jt],at,pt,pt,at,_(Ut))}let bt=(rt,gt,st,dt,Ut)=>{let at=e?5:3,pt=Jt=>{let K=Jt/at*Math.PI/2,ne=1-Math.cos(K),Et=Math.sin(K);return D.map(Ae=>{let U=si(Ae,st),b=y(Ae,st),ot=Math.hypot(b[0],b[1])||1,At=b[0]/ot,Dt=b[1]/ot;return{p:[U[0]-At*dt*ne,Math.max(Yn,U[1]-Dt*dt*ne),rt+gt*dt*Et],n:[At*Math.cos(K),Dt*Math.cos(K),gt*Et]}})},D=st?tt(Ic(i,!0)):R,jt=pt(0);for(let Jt=1;Jt<=at;Jt++){let K=pt(Jt);for(let ne=0;ne<D.length-1;ne++){let Et=(D[ne]+D[ne+1])/2,Ae=Ut(Et<=1?Et:2-Et),U=jt[ne],b=jt[ne+1],ot=K[ne+1],At=K[ne];gt>0?n.squad(U.p,b.p,ot.p,At.p,U.n,b.n,ot.n,At.n,Ae):n.squad(At.p,ot.p,b.p,U.p,At.n,ot.n,b.n,U.n,Ae)}jt=K}let Qt=D.length-1;for(let Jt=0;Jt<Qt/2;Jt++){let K=jt[Jt].p,ne=jt[Jt+1].p,Et=jt[Qt-Jt-1].p,Ae=jt[Qt-Jt].p,U=(D[Jt]+D[Jt+1])/2,b=Ut(U);gt>0?n.quad(Ae,K,ne,Et,b,[0,0,1]):n.quad(K,Ae,Et,ne,b,[0,0,-1])}},lt=rt=>Vt(_(rt),.8);if(bt(x-v,1,0,v,lt),!t)bt(g+v,-1,0,v,lt);else{let rt=tt(Ic(i,e)),gt=rt.length-1,st=rt.map(dt=>{let Ut=si(dt,1);return{p:[Ut[0],Ut[1],nt(1)],n:y(dt,1)}});for(let dt=0;dt<gt/2;dt++){let Ut=st[dt],at=st[dt+1],pt=st[gt-dt-1],D=st[gt-dt];n.squad(Ut.p,D.p,pt.p,at.p,Ut.n,D.n,pt.n,at.n,d(1-(rt[dt]+rt[dt+1])/2))}}}let I=(R,X,Q,bt,lt)=>n.quad([-R,X,Q],[R,X,Q],[R,X,bt],[-R,X,bt],lt,[0,-1,0]);for(let[R,X]of Z)I(1.58,it,R,X,w),n.quad([-1.56,Yn,R],[1.56,Yn,R],[1.56,it,R],[-1.56,it,R],w,[0,0,1]),n.quad([1.56,Yn,X],[-1.56,Yn,X],[-1.56,it,X],[1.56,it,X],w,[0,0,-1]);I(1.4,Yn,Z[0][1],Z[1][0],w);let k=(R,X)=>Ma(ln((R-Yn)/bi,0,1))+X,C=(R,X,Q,bt,lt)=>{let rt=0,gt=0;for(let st of Q)rt+=st[0]/Q.length,gt+=st[1]/Q.length;for(let st=0;st<Q.length;st++){let dt=Q[st],Ut=Q[(st+1)%Q.length],at=pt=>[X*k(pt[1],bt),pt[1],pt[0]];X>0?R.tri(at([rt,gt]),at(Ut),at(dt),lt,[1,0,0]):R.tri(at([rt,gt]),at(dt),at(Ut),lt,[-1,0,0])}},G=(R,X,Q,bt,lt,rt=e?4:2)=>{let gt=[];for(let[st,dt,Ut]of[[X-lt,bt-lt,0],[R+lt,bt-lt,1],[R+lt,Q+lt,2],[X-lt,Q+lt,3]])for(let at=0;at<=rt;at++){let pt=(Ut+at/rt)*Math.PI/2;gt.push([st+Math.cos(pt)*lt,dt+Math.sin(pt)*lt])}return gt},T=(R,X,Q,bt,lt,rt,gt,st)=>{let dt=[lt,...m.filter(Ut=>Ut>lt+.002&&Ut<rt-.002),rt];for(let Ut=0;Ut<dt.length-1;Ut++){let at=si(dt[Ut],0),pt=si(dt[Ut+1],0),D=X*(at[0]+gt),jt=X*(pt[0]+gt);X>0?R.quad([D,at[1],bt],[D,at[1],Q],[jt,pt[1],Q],[jt,pt[1],bt],st):R.quad([D,at[1],Q],[D,at[1],bt],[jt,pt[1],bt],[jt,pt[1],Q],st)}},z=R=>Yn+R*bi;if(t){let R=Ic(i,e),X=tt(R),Q=[];{let gt=e?44:20;for(let st=0;st<=gt;st++)Q.push(1-Math.pow(1-st/gt,1.25))}for(let gt=0;gt<Q.length-1;gt++){let st=Q[gt],dt=Q[gt+1],Ut=(st+dt)/2;for(let at=0;at<X.length-1;at++){let pt=si(X[at],st),D=si(X[at+1],st),jt=si(X[at+1],dt),Qt=si(X[at],dt),Jt=(X[at]+X[at+1])/2,K=Jt<=1?Jt:2-Jt;n.squad([Qt[0],Qt[1],nt(dt)],[jt[0],jt[1],nt(dt)],[D[0],D[1],nt(st)],[pt[0],pt[1],nt(st)],y(X[at],dt),y(X[at+1],dt),y(X[at+1],st),y(X[at],st),Hn(_(K),d(1-K),_n(.02,.2,st)))}}let bt=(gt,st,dt,Ut,at,pt)=>lt(gt,(D,jt)=>[Pt(Pt(st[0][0],st[1][0],D),Pt(st[3][0],st[2][0],D),jt),Pt(Pt(st[0][1],st[1][1],D),Pt(st[3][1],st[2][1],D),jt)],dt,Ut,at,pt),lt=(gt,st,dt,Ut,at=6,pt=3)=>{let D=(jt,Qt)=>{let[Jt,K]=st(jt,Qt),ne=si(Jt,K),Et=y(Jt,K);return[[ne[0]+Et[0]*dt,ne[1]+Et[1]*dt,nt(K)+Et[2]*dt],Et]};for(let jt=0;jt<at;jt++)for(let Qt=0;Qt<pt;Qt++){let Jt=D(jt/at,Qt/pt),K=D((jt+1)/at,Qt/pt),ne=D((jt+1)/at,(Qt+1)/pt),Et=D(jt/at,(Qt+1)/pt),Ae=[0,1,2].map(ot=>K[0][ot]-Jt[0][ot]),U=[0,1,2].map(ot=>ne[0][ot]-Jt[0][ot]);(Ae[1]*U[2]-Ae[2]*U[1])*Jt[1][0]+(Ae[2]*U[0]-Ae[0]*U[2])*Jt[1][1]+(Ae[0]*U[1]-Ae[1]*U[0])*Jt[1][2]>0?gt.squad(Jt[0],K[0],ne[0],Et[0],Jt[1],K[1],ne[1],Et[1],Ut):gt.squad(Et[0],ne[0],K[0],Jt[0],Et[1],ne[1],K[1],Jt[1],Ut)}},rt=gt=>(st,dt)=>{let Ut=(dt-.5)*2,at=Pt(Vn?Vn.w[0]:.27,Vn?Vn.w[1]:.78,dt)+Ut*gt*.5,pt=Math.pow(Math.max(0,1-Math.pow(Math.abs(Ut),3.2)),.5)*(.245-.07*Math.abs(Ut))+gt;return[1+(st*2-1)*pt,at]};lt(s,rt(.012),.012,P,e?28:12,e?48:20),lt(r,rt(0),.022,N,e?28:12,e?48:20);for(let gt of[0,1]){let st=pt=>gt?2-pt:pt,dt=pt=>pt.map(D=>[st(D[0]),D[1]]),Ut=pt=>dt(Vn?pt.map(D=>[D[0],1-(1-D[1])*Vn.ls]):pt),at=pt=>Vn?Pt(Vn.w[0],Vn.w[1],(pt-.27)/.51):pt;bt(r,Ut([[.5,.8],[.46,.985],[.6,.985],[.66,.8]]),.012,N,8,3),bt(l,Ut([[.535,.865],[.505,.97],[.57,.97],[.6,.865]]),.03,[1,1,1],5,2),bt(l,Ut([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1),bt(h,Ut([[.515,.815],[.49,.965],[.5,.965],[.528,.815]]),.03,[1,1,1],6,1),bt(r,dt([[.5,.07],[.5,.2],[.7,.17],[.7,.07]]),.012,N,4,3),bt(s,dt([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,P,14,1),bt(s,dt([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,P,1,8);for(let[pt,D]of[[[.955,.735],[.86,.56]]])bt(s,dt([[pt[0],at(pt[1])],[D[0],at(D[1])],[D[0]+.012,at(D[1])+.008],[pt[0]+.012,at(pt[1])+.008]]),.035,J("#2b3138"),6,1)}Vn||bt(s,[[.9,.8],[1.1,.8],[1.1,.806],[.9,.806]],.008,P,6,1);{let gt=nt(1)-.005,st=.78,dt=1.18;for(let[Ut,at,pt,D]of[[-.36,.36,st,st+.02],[-.36,.36,dt,dt+.02],[-.38,-.36,st,dt+.02],[.36,.38,st,dt+.02]])s.box(yt,Ut,at,pt,D,gt-.02,gt+.1,P)}{let gt=[];for(let Ut=0;Ut<=10;Ut++){let at=.42+Ut*.058,pt=si(0,at);gt.push([pt[0]*.97,nt(at)])}let st=[...gt,...gt.map(Ut=>[-Ut[0],Ut[1]]).reverse()],dt=J("#2a3038");st.splice(11,0,[.4,nt(1)-.17],[-.4,nt(1)-.17]);for(let Ut=0;Ut<st.length-1;Ut++){let at=st[Ut],pt=st[Ut+1];s.quad([pt[0],.14,pt[1]+.12],[at[0],.14,at[1]+.12],[at[0],.6,at[1]],[pt[0],.6,pt[1]],dt),s.quad([pt[0],.2,pt[1]+.09],[at[0],.2,at[1]+.09],[at[0],.25,at[1]+.06],[pt[0],.25,pt[1]+.06],J("#c9962e"))}}f.push([p+4.75,p+10.4])}let V=i.win!=="box",ht=1-i.wy,Ct=1-i.wy-i.wh,j=[t?p+1.5:g+1.8,x-1.8],Rt=j[0]+1.1,wt=j[1]-1.1,mt=[1,.83,.55],St=[.98,.9,.72];for(let R of[1,-1]){let X=R>0?a:c;(i.wy2!=null?[[Ct,ht],[1-i.wy2-i.wh,1-i.wy2]]:[[Ct,ht]]).forEach(([st,dt],Ut)=>{let at=z(st),pt=z(dt);V&&(C(s,R,G(Rt-.2,wt+.2,at-.1,pt+.1,.16),.008,P),C(r,R,G(Rt-.17,wt+.17,at-.07,pt+.07,.14),.014,N));let D=Math.max(4,Math.round((wt-Rt)/1.75)),jt=(wt-Rt)/D;for(let Qt=0;Qt<D;Qt++){let Jt=Rt+Qt*jt+.09,K=Rt+(Qt+1)*jt-.09;if(V?Qt&&T(s,R,Jt-.12,Jt-.06,st-.01,dt+.01,.02,J("#262d35")):(C(s,R,G(Jt-.07,K+.07,at-.07,pt+.07,.14),.01,P),C(r,R,G(Jt,K,at,pt,.1),.016,N)),!Ut&&Qt===(R>0?0:D-1)&&V){u.push([R,Jt+.04,K-.04,at+.3*(pt-at),at+.78*(pt-at)]);continue}let ne=Qt%5===3?St:mt,Et=Pt(at,pt,.4),Ae=.022;if(C(o,R,G(Jt+.05,K-.05,Et,pt-.05,.07,2),Ae,ne),e&&!Ut)for(let b of[1,3]){let ot=dn(Qt*7+b,R*3+(t?9:2));if(ot>.68)continue;let At=Pt(Jt+.05,K-.05,(b+.5)/5),Dt=Et+.02,te=J(ui[(ot*97|0)%ui.length]);C(s,R,G(At-.15,At+.15,Dt-.05,Dt+.13,.05,2),.026,Vt(te,.5)),C(s,R,G(At-.085,At+.085,Dt+.12,Dt+.32,.08,3),.026,Vt(J(Si[(ot*61|0)%Si.length]),.6))}let U=e?5:1;for(let b=0;b<U;b++){let ot=Pt(Jt+.05,K-.05,b/U),At=Pt(Jt+.05,K-.05,(b+1)/U);C(o,R,[[ot,at+.05],[ot,Et+.07*(b%2?1:0)],[At,Et+.07*(b%2?1:0)],[At,at+.05]].reverse(),Ae,Vt(ne,b%2?.26:.9))}}});let Q=S+.012,bt=bi>4?.62:.74;for(let st of j){T(s,R,st-.72,st+.72,Q-.012,bt+.018,.006,P),T(s,R,st-.64,st+.64,Q,bt,.012,w),T(o,R,st-.6,st+.6,Q,bt,.016,[.9,.74,.5]);for(let pt of[-.36,.36])T(s,R,st+pt-.02,st+pt+.02,Q,bt,.02,J("#e0b13a"));let dt=[Q,...m.filter(pt=>pt>Q+.003&&pt<bt-.003),bt];for(let pt=0;pt<dt.length-1;pt++)T(X,R,st-.62,st+.62,dt[pt],dt[pt+1],.034,Vt(d(1-(dt[pt]+dt[pt+1])/2),.95));let Ut=bt-.29,at=bt-.05;C(X,R,G(st-.31,st+.31,z(Ut),z(at),.13),.04,w),C(X,R,G(st-.27,st+.27,z(Ut+.01),z(at-.01),.1),.046,J("#1d2a38")),C(X,R,G(st+.4,st+.47,z(.36),z(.5),.03,1),.05,J("#aeb6bf")),C(s,R,G(st-.12,st+.12,z(bt+.025),z(bt+.042),.02,1),.03,J("#d98a2b")),T(s,R,st-.6,st+.6,Q-.03,Q-.012,.07,J("#c7ccd2"))}T(s,R,t?p:g+v,x-v,.806,.811,.008,P);let lt=Z[0][1]+.35,rt=Z[1][0]-.35,gt=5;for(let st=0;st<=gt;st++){let dt=Pt(lt,rt,st/gt);T(s,R,dt-.012,dt+.012,.02,S+.03,.006,P)}if(T(s,R,lt,rt,S+.028,S+.033,.006,P),e)for(let st of[0,2,3]){let dt=Pt(lt,rt,st/gt)+.3,Ut=Pt(lt,rt,(st+1)/gt)-.3;T(s,R,dt,Ut,.045,S-.012,.008,J("#2a3139"));for(let at=0;at<5;at++)T(s,R,dt+.06,Ut-.06,.052+at*.018,.058+at*.018,.016,J("#79828d"))}for(let[st,dt]of Z)for(let[Ut,at]of[[st,1],[dt,-1]]){let pt=Vt(_(S-.02),.97),D=.2,jt=it;C(n,R,at>0?[[Ut,jt],[Ut,jt-D],[Ut+D*.3,jt-D*.3],[Ut+D,jt]]:[[Ut,jt],[Ut-D,jt],[Ut-D*.3,jt-D*.3],[Ut,jt-D]],0,pt)}}let Y=J("#a7aeb8"),xt=Yn+bi,L=J("#2c333c");for(let R of t?[1,7.5]:[-7.5,0,7.5]){let X=R-1.6,Q=R+1.6,bt=xt-.3,lt=xt+.14,rt=(at,pt,D)=>[at,pt,D],gt=1.12,st=.94,dt=.18,Ut=Vt(Y,1.1);if(n.quad(rt(-st,lt,Q-dt),rt(st,lt,Q-dt),rt(st,lt,X+dt),rt(-st,lt,X+dt),Ut),n.quad(rt(gt,bt,Q),rt(gt,bt,X),rt(st,lt,X+dt),rt(st,lt,Q-dt),Y),n.quad(rt(-gt,bt,X),rt(-gt,bt,Q),rt(-st,lt,Q-dt),rt(-st,lt,X+dt),Y),n.quad(rt(-gt,bt,Q),rt(gt,bt,Q),rt(st,lt,Q-dt),rt(-st,lt,Q-dt),Y),n.quad(rt(gt,bt,X),rt(-gt,bt,X),rt(-st,lt,X+dt),rt(st,lt,X+dt),Y),e)for(let at of[-.72,.72]){Cn(s,0,R+at,lt-.02,lt+.035,.5,18,Vt(Y,.8),Vt(Y,.8)),Cn(s,0,R+at,lt,lt+.04,.43,18,L);for(let pt=0;pt<3;pt++){let D=pt*1.047,jt=Math.sin(D)*.43,Qt=Math.cos(D)*.43,Jt=.022;s.up([-Qt-jt*Jt,lt+.05,R+at-jt+Qt*Jt],[-Qt+jt*Jt,lt+.05,R+at-jt-Qt*Jt],[Qt+jt*Jt,lt+.05,R+at+jt-Qt*Jt],[Qt-jt*Jt,lt+.05,R+at+jt+Qt*Jt],J("#8d96a1"))}Cn(s,0,R+at,lt,lt+.06,.1,10,Y)}}for(let R of[-1.22,1.22])s.box(yt,R-.05,R+.05,z(Ma(.94)>1.2?.955:.93)-.02,z(.965),t?p+.6:g+.6,x-.6,Vt(Y,.82));if(t){s.box(yt,-.05,.05,xt-.05,xt+.3,p+.5,p+.75,L);for(let R of[-.16,.16])An(s,R-.05,R+.05,xt+.03,p-.1,.06,8,J("#c7ccd2"))}{let R=Z[0][1]+.4,X=Z[1][0]-.4,Q=(R+X)/2;for(let[bt,lt,rt,gt]of[[R,Q-1.4,1.22,.2],[Q-1.1,Q+.9,1.1,.28],[Q+1.2,X,1.22,.18]])s.box(yt,-rt,rt,gt,Yn+.04,bt,lt,L);if(e)for(let bt of[1,-1])An(s,bt>0?.5:-1.16,bt>0?1.16:-.5,.3,Q+1.05,.12,10,J("#6c7682"))}for(let R of t?[x-1.1]:[g+1.1,x-1.1])s.box(yt,-.35,.35,.62,.95,R-.6,R+.6,L);return{body:n,det:s,gls:r,glow:o,doorR:a,doorL:c,lamp:l,tail:h,led:u,name:f,bg:W,dz:j}}function Ex(i){let t=new Oe,e=J("#2b3138"),n=J("#454e59"),s=i?8:4,r=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],o=-mo/2-.04,a=mo/2+.04,c=(h,u)=>[Ma(h)*u,1+(h*bi+Yn-1)*u],l=h=>{let u=r.map(f=>c(f,h));return[...u,...u.slice(0,-1).reverse().map(f=>[-f[0],f[1]])]};for(let h=0;h<s;h++){let u=Pt(o,a,h/s),f=Pt(o,a,(h+1)/s),d=l(h%2?.93:.87),g=l(h%2?.87:.93);for(let x=0;x<d.length-1;x++)t.quad([d[x][0],d[x][1],u],[d[x+1][0],d[x+1][1],u],[g[x+1][0],g[x+1][1],f],[g[x][0],g[x][1],f],h%2?e:n)}t.box(yt,-.2,.2,.62,.86,o-.5,a+.5,e),t.box(yt,-.3,.3,.56,.92,-.1,.1,J("#6c7682"));for(let h of[-.85,-.6,.6,.85])for(let u=0;u<4;u++){let f=m=>.95-.28*Math.sin(m*Math.PI),d=u/4,g=(u+1)/4,x=Pt(o,a,d),p=Pt(o,a,g);fs(t,h-.03,h+.03,[[x,f(d)],[p,f(g)],[p,f(g)-.06],[x,f(d)-.06]],J("#1b2026"))}return t}function fu(i,t,e){let n=[],s=[],r=[];for(let[a,c,l,h,u]of i){let f=p=>a*(e||Ma((p-Yn)/bi)+t),[d,g]=a>0?[l,c]:[c,l],x=[[f(h),h,d,0,0],[f(h),h,g,1,0],[f(u),u,g,1,1],[f(u),u,d,0,1]];for(let p of[0,1,2,0,2,3])n.push(x[p][0],x[p][1],x[p][2]),s.push(x[p][3],x[p][4]),r.push(a,0,0)}let o=new Dn;return o.setAttribute("position",new an(n,3)),o.setAttribute("normal",new an(r,3)),o.setAttribute("uv",new an(s,2)),o}function du(i="#39424e",t=5.53){let e=new Oe,n=J(i),s=Yn+bi,r=s+Math.max(.85,(t-s-.2)*.52),o=(a,c,l,h,u,f)=>{let d=[a-f,c,l],g=[a+f,c,l],x=[a+f,h,u],p=[a-f,h,u];e.quad(d,g,x,p,n,[0,1,0]),e.quad(g,d,p,x,n,[0,1,0])};e.box(yt,-.75,.75,s-.05,s+.2,-.9,.9,n);for(let a of[-.45,.45])o(a,s+.2,.7,r,-.8,.05),o(a*.8,r,-.8,t-.03,.15,.035);return e.box(yt,-.9,.9,t-.07,t,.02,.12,n),e.box(yt,-.9,.9,t-.07,t,.3,.4,n),e}var ci=23,Oi=.64,pu=.45,hs=20.6,Uc=1.62,xi=1.05,nr=2.95,Fi=ci/5.4,er=.52*Fi,Ps=.46,ir=1.25;function Le(i,t,e,n,s){let[r,o,a]=t,c=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],l=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],h=(c[1]*l[2]-c[2]*l[1])*e[0]+(c[2]*l[0]-c[0]*l[2])*e[1]+(c[0]*l[1]-c[1]*l[0])*e[2],u=s||[e,e,e,e];h>=0?i.squad(...t,...u,n):i.squad(t[3],t[2],t[1],t[0],u[3],u[2],u[1],u[0],n)}var yn=(i,t,e,n,s)=>{let r=o=>[t*e,o[1],o[0]];for(let o=1;o<n.length-1;o++){let a=n[0],c=n[o],l=n[o+1];((c[1]-a[1])*(l[0]-a[0])-(c[0]-a[0])*(l[1]-a[1]))*t>0?i.tri(r(a),r(c),r(l),s,[t,0,0]):i.tri(r(a),r(l),r(c),s,[t,0,0])}},Ie=(i,t,e,n,s,r,o,a)=>yn(i,t,e,[[n,r],[s,r],[s,o],[n,o]],a),Wn=(i,t,e,n,s,r=2)=>{let o=[];for(let[a,c,l]of[[t-s,n-s,0],[i+s,n-s,1],[i+s,e+s,2],[t-s,e+s,3]])for(let h=0;h<=r;h++){let u=(l+h/r)*Math.PI/2;o.push([a+Math.cos(u)*s,c+Math.sin(u)*s])}return o},kd=(i,t,e,n)=>{let s=(t-i-e*n)/(e+1);return Array.from({length:e},(r,o)=>i+s+o*(n+s))};function mu(i){let t=i.p.length;for(let e=0;e<t;e+=3)i.p.push(-i.p[e],i.p[e+1],-i.p[e+2]),i.n.push(-i.n[e],i.n[e+1],-i.n[e+2]),i.c.push(i.c[e],i.c[e+1],i.c[e+2]);return i}function xo(i,t,e,n,s=1){let r=J("#6A6561"),o=J("#1C1D21"),a=n?12:7,c=(h,u)=>e>0?[t+h*s,t+u*s]:[t-u*s,t-h*s],l=(h,u,f,d,g,x)=>{let[p,m]=c(f,d);for(let v=0;v<a;v++){let E=v/a*6.2832,w=(v+1)/a*6.2832,N=[Math.cos(E),Math.sin(E)],P=[Math.cos(w),Math.sin(w)];Le(i,[[h+N[0]*g,u+N[1]*g,p],[h+N[0]*g,u+N[1]*g,m],[h+P[0]*g,u+P[1]*g,m],[h+P[0]*g,u+P[1]*g,p]],[N[0],N[1],0],x);let _=e>0?m:p;i.tri(...e>0?[[h,u,_],[h+N[0]*g,u+N[1]*g,_],[h+P[0]*g,u+P[1]*g,_]]:[[h,u,_],[h+P[0]*g,u+P[1]*g,_],[h+N[0]*g,u+N[1]*g,_]],x)}};for(let h of[-.87,.87])l(h,1.08,0,.36,.12,r),l(h,1.08,.36,.5,.085,J("#A8ACB2")),l(h,1.08,.49,.55,.23,o);i.box(yt,-.16,.16,.94,1.16,...c(0,.42),o),i.box(yt,-.06,.06,.72,1,...c(.3,.5),r);for(let h of[-.5,.5])i.box(yt,h-.035,h+.035,.55,1,...c(.08,.16),o)}function Cx(i,t,e,n){let s=new Oe,r=new Oe,o=new Oe,a=new Oe,c=new Oe,l=new Oe,h=[],u=i.k==="dd",f=i.k||"g",d=u?.95:xi,g=u?3.35:nr,x=L=>d+(1-L)*g,p=-ci/2,m=ci/2,v=Uc,E=(L,R=0)=>dn(L*7+n*31,R+3),w=L=>J(L),N=w("#B9BCC1"),P=w("#15181d"),_=w("#2c3037"),S=w("#6a7078"),it=w("#0d131a"),W=w("#aab1b9"),Z=w(i.rail||"#D8DCE2"),nt=i.g?Bc(i):null,tt=w(i.door||i.g[Math.min(1,i.g.length-1)][1]),y=L=>L<.15?nt?Hn(nt(.02),N,.7):N:nt?nt(L):w(f==="icf"?L<.33?i.body:L<.64?i.band:i.body2:f==="lhb"?L<.71?i.body:i.low:f==="vis"&&L>.78&&L<.85?i.teal:i.body),I=i.four?[er,er+(ci-2*er)/3,ci-er-(ci-2*er)/3,ci-er].map(L=>p+L):[p+er,m-er],k=ir-.06,C=x(u?.24:.2);{let L=new Set([.15,1,(d+g-k)/g,(d+g-C)/g]);if(i.g){for(let[lt]of i.g)L.add(lt);for(let[lt,rt]of i.bands||[])L.add(lt),L.add(lt+rt)}else for(let lt of f==="icf"?[.33,.64]:f==="lhb"?[.71]:f==="vis"?[.78,.85]:[])L.add(lt);let R=[...L].filter(lt=>lt>=.15&&lt<=1).sort((lt,rt)=>lt-rt),X=[p,...I.flatMap(lt=>[lt-Ps,lt+Ps]),m];for(let lt of[1,-1])for(let rt=0;rt<R.length-1;rt++){let gt=x(R[rt+1]),st=x(R[rt]),dt=(R[rt]+R[rt+1])/2,Ut=y(dt);if(!(R[rt+1]-R[rt]<.001))for(let at=0;at<X.length-1;at++)at%2&&(gt+st)/2>k&&(gt+st)/2<C||Ie(s,lt,v,X[at],X[at+1],gt,st,Ut)}let Q=t?9:5,bt=[];for(let lt=0;lt<=Q*2;lt++){let rt=lt/(Q*2)*Math.PI,gt=Math.sin(rt),st=Math.cos(rt);bt.push([[Math.sign(st)*Math.pow(Math.abs(st),.72)*v,x(.15)+Math.pow(gt,.86)*g*.15],[st*.9,gt+.12]])}for(let lt=0;lt<bt.length-1;lt++){let[rt,gt]=bt[lt],[st,dt]=bt[lt+1],Ut=y(.15-Math.sin((lt+.5)/(Q*2)*Math.PI)*.15);Le(s,[[rt[0],rt[1],p],[rt[0],rt[1],m],[st[0],st[1],m],[st[0],st[1],p]],[(gt[0]+dt[0])/2,(gt[1]+dt[1])/2,0],Ut,[[...gt,0],[...gt,0],[...dt,0],[...dt,0]]);for(let[at,pt]of[[p,-1],[m,1]])Le(s,[[rt[0],rt[1],at],[st[0],st[1],at],[st[0],d,at],[rt[0],d,at]],[0,0,pt],Vt(y(.9),.85))}for(let lt of[p+.02,m-.02])for(let rt of[-v,v])r.box(yt,rt-.03,rt+.03,d,x(.15),lt-.05,lt+.05,Vt(y(.3),.8));for(let lt of[1,-1])r.box(yt,...lt>0?[v-.02,v+.035]:[-v-.035,-v+.02],x(.15)-.03,x(.15)+.02,p,m,Vt(N,.75)),Ie(r,lt,v+.006,p,m,d,d+.05,_);Le(s,[[-v,d,p],[v,d,p],[v,d,m],[-v,d,m]],[0,-1,0],P)}let G=(L,R,X=.004)=>{for(let Q of[1,-1])for(let bt of[1,-1])yn(r,Q,v+X,L.map(([lt,rt])=>[bt*(ci/2-lt*Fi),x(rt)]),w(R))};if(f==="lhb"&&(G([[0,.15],[.37,.71],[.37,1],[0,1]],i.low),i.flash))for(let L of[0,.1])for(let R of[1,-1])yn(r,R,v+.005,[[.82+L,.88],[.87+L,.88],[1.02+L,.7],[.97+L,.7]].map(([X,Q])=>[m-X*Fi,x(Q)]),w(i.body));if(f==="vis"&&(G([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],i.teal),G([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],i.teal),G([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],i.body,.006)),u)for(let L of[1,-1])yn(r,L,v+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([R,X])=>[m-R*Fi,x(X)]),w(i.mid));if(u){let L=1.66*Fi;r.box(yt,-v,v,.42,d,p+L,m-L,w(i.mid))}let T=0,z=[.98,.92,.76],V=[1,.82,.52],ht=(L,R,X,Q,bt)=>{let lt=T++,rt=x(Q),gt=x(X),st=L+R;for(let dt of[1,-1]){let Ut=lt*2+(dt>0?1:0);if(yn(r,dt,v+.008,Wn(L-.06,st+.06,rt-.06,gt+.06,bt?.03:.12),bt?W:S),bt&&E(Ut,9)<.1){for(let pt=0;pt<6;pt++)Ie(r,dt,v+.014,L,st,Pt(rt,gt,pt/6)+.012,Pt(rt,gt,(pt+1)/6),w(pt%2?"#86a9b5":"#A4CFDD"));continue}yn(o,dt,v+.014,Wn(L,st,rt,gt,bt?.02:.09),it);let at=bt?V:z;if(E(Ut,5)<.9&&yn(a,dt,v+.018,Wn(L+.03,st-.03,rt+.03,gt-.03,.04),Vt(at,.8)),t){let pt=R>1.2?2:1;for(let D=0;D<pt;D++)if(E(Ut,D)<.72){let jt=Pt(L,st,(D+.5)/pt)+(E(Ut,D+20)-.5)*.2,Qt=rt+.02,Jt=Vt(J(ui[E(Ut,D+40)*ui.length|0]),.55);yn(r,dt,v+.021,Wn(jt-.19,jt+.19,Qt,Qt+.24,.07),Jt),yn(r,dt,v+.021,Wn(jt-.095,jt+.095,Qt+.23,Qt+.45,.09,3),Vt(J(Si[E(Ut,D+60)*Si.length|0]),.65))}}if(bt)for(let pt=1;pt<(t?6:3);pt++){let D=Pt(rt,gt,pt/(t?6:3));Ie(r,dt,v+.028,L,st,D-.011,D+.011,w("#c3cad1"))}else Ie(o,dt,v+.02,L+.05,L+.05,rt,gt,it)}},Ct=(L,R,X,Q,bt,lt,rt)=>kd(L,R,X,Q).forEach(gt=>ht(gt,Q,bt,lt,rt)),j=Ps+.28,Rt=I[0]+j,wt=I[I.length-1]-j,mt=L=>m-L*Fi,St=L=>{for(let X of[1,-1]){let Q=x(.95),bt=x(.2);Ie(r,X,v+.006,L-1.12-.08,L+1.12+.08,Q-.04,bt+.08,Vt(tt,.5)),Ie(r,X,v+.012,L-1.12,L+1.12,Q,bt,Hn(tt,[1,1,1],.12));for(let lt=1;lt<(t?11:5);lt++){let rt=Pt(Q,bt,lt/(t?11:5));Ie(r,X,v+.018,L-1.12,L+1.12,rt-.014,rt+.014,Vt(tt,.6))}Ie(r,X,v+.02,L-.02,L+.02,Q,bt,P);for(let lt of[-.2,.2])r.box(yt,...X>0?[v+.01,v+.06]:[-v-.06,-v-.01],1.95,2.3,L+lt-.025,L+lt+.025,w("#E4E6EA"));r.box(yt,...X>0?[v,v+.05]:[-v-.05,-v],bt+.07,bt+.12,L-1.12-1,L+1.12+1,S)}};if(i.van){let L=f==="icf"||f==="g",R=L?1:1.45;i.van===1?(St(mt(1.95)),Ct(Rt,mt(2.42),L?6:4,R,.34,.6,L&&f==="icf"),ht(mt(1.42),.8,.34,.6,0)):(St(mt(1.5)),St(mt(3.9)),Ct(mt(3.35),mt(2.05),2,R,.34,.6,L))}else if(f==="icf")i.tin?Ct(Rt,wt,9,1.28,.36,.61,0):I.slice(1).forEach((L,R)=>Ct(I[R]+j,L-j,i.four?3:11,i.four?1.15:1.02,.36,.61,1));else if(f==="lhb")Ct(Rt,wt,i.n,i.w*Fi,.31,.59,0);else if(f==="vis"){Ct(Rt+.6,wt-.6,6,2.25,.2,.68,0);let L=Rt+.6,R=wt-.6,X=6;for(let Q=0;Q<X;Q++){let bt=Pt(L,R,Q/X)+.12,lt=Pt(L,R,(Q+1)/X)-.12;for(let rt of[1,-1]){let gt=(dt,Ut,at)=>[rt*dt,Ut,at],st=x(0);Le(o,[gt(1.42,st-.16,bt),gt(1.42,st-.16,lt),gt(.18,st+.035,lt),gt(.18,st+.035,bt)],[rt*.3,1,0],w("#2a5a68")),Le(a,[gt(1.4,st-.13,bt+.05),gt(1.4,st-.13,lt-.05),gt(.2,st+.055,lt-.05),gt(.2,st+.055,bt+.05)],[rt*.3,1,0],[.6,.5,.34])}}}else u?(Ct(Rt+.4,wt-.4,7,1.35,.2,.42,0),Ct(p+1.75*Fi,m-1.75*Fi,6,1.3,.7,.93,0)):Ct(Rt,wt,9,1.3,i.wy||.28,(i.wy||.28)+(i.wh||.26),0);let Y=w("#b9b3a4"),xt=(L,R,X,Q,bt)=>{let lt=J(ui[E(Q,71)*ui.length|0]),rt=J(Si[E(Q,72)*Si.length|0]),gt=ir;L.box(yt,R-.11,R+.11,gt,gt+.8,X-.15,X+.15,w("#2b3240")),L.box(yt,R-.13,R+.13,gt+.78,gt+1.38,X-.2,X+.2,lt),L.box(yt,R-.1,R+.1,gt+1.42,gt+1.66,X-.095,X+.095,rt),L.box(yt,R-.11,R+.11,gt+1.6,gt+1.72,X-.105,X+.105,P),L.box(yt,...bt>0?[R,R+.42]:[R-.42,R],gt+1.1,gt+1.2,X+.17,X+.26,rt)};if(I.forEach((L,R)=>{for(let X of[1,-1]){let Q=L-Ps,bt=L+Ps,lt=X*.55,rt=X*v,gt=[X,0,0];Le(r,[[lt,k,Q],[lt,k,bt],[lt,C,bt],[lt,C,Q]],gt,Y),Le(a,[[lt+X*.02,k,Q],[lt+X*.02,k,bt],[lt+X*.02,C,bt],[lt+X*.02,C,Q]],gt,[.62,.5,.32]),Le(r,[[lt,k,Q],[rt,k,Q],[rt,C,Q],[lt,C,Q]],[0,0,1],Vt(Y,.8)),Le(r,[[lt,k,bt],[rt,k,bt],[rt,C,bt],[lt,C,bt]],[0,0,-1],Vt(Y,.8)),Le(r,[[lt,k,Q],[rt,k,Q],[rt,k,bt],[lt,k,bt]],[0,1,0],w("#6b655b")),Le(r,[[lt,C,Q],[rt,C,Q],[rt,C,bt],[lt,C,bt]],[0,-1,0],Vt(Y,.6));for(let st of[-1,1])Cn(r,X*(v+.055),L+st*(Ps+.09),1.35,2.75,.02,t?6:4,Z);for(let[st,dt]of[[.98,0],[.68,-.06]])r.box(yt,...X>0?[v-.28+dt,v+.02+dt]:[-v-.02-dt,-v+.28-dt],st-.03,st,L-.42,L+.42,w("#9aa0a8"));for(let st of[-.42,.42])r.box(yt,...X>0?[v-.1,v-.06]:[-v+.06,-v+.1],.66,d,L+st-.02,L+st+.02,_);i.four&&E(R*3+(X>0?1:0),77)<.5&&xt(r,X*(v-.32),L+.2,R*3+(X>0?1:0),X)}}),!i.four){let L=(R,X,Q,bt)=>{R.box({x:X,y:0,z:Q,rx:1,rz:0},-.025,.025,k,C,0,Ps*2,tt);for(let lt of[1,-1])Ie(R,lt,bt*0+lt*X+.03,Q+.22,Q+.7,2.3,2.95,S),Ie(R,lt,lt*X+.034,Q+.26,Q+.66,2.34,2.91,it),Ie(R,lt,lt*X+.034,Q+.78,Q+.85,1.95,2.2,w("#d8dce2"))};L(c,0,0,1);for(let R of I)L(r,v-.06,R-Ps,1)}{let L=x(0);if(i.ac||f==="lhb"||f==="g")for(let R of[-ci*.3,ci*.3]){let X=R<0?1:-1;if(r.box(yt,-1,1,L-.1,L+.2,R-1.7,R+1.7,w("#a5aab1")),r.box(yt,-.8,.8,L+.2,L+.25,R-1.5,R+1.5,w("#8b9098")),t)for(let Q of[-.8,.8])Cn(r,0,R+Q,L+.25,L+.28,.48,14,_)}else if(f==="icf")for(let R=0;R<6;R++)for(let X of[-.62,.62]){let Q=Pt(p+2.4,m-2.4,R/5);r.box(yt,X-.16,X+.16,L-.14,L+.06,Q-.22,Q+.22,w("#8f949b"))}if(t&&f!=="vis")for(let R=1;R<9;R++){let X=Pt(p,m,R/9);r.box(yt,-.9,.9,L-.06,L+.012,X-.02,X+.02,Vt(N,.8))}}if(!u){let L=w("#4b4f57");if(r.box(yt,-1.2,1.2,.46,d,-4.2,-2.5,w("#5A5E66")),r.box(yt,-1.25,1.25,.38,d,-1.9,.5,L),t)for(let R=0;R<5;R++)for(let X of[1,-1])Ie(r,X,1.255,-1.75+R*.46,-1.45+R*.46,.46,.95,w("#343840"));r.box(yt,-1.2,1.2,.5,d,1.3,2.7,w("#61656D")),An(r,-1.1,1.1,.72,3.7,.26,10,w("#6B7078"))}for(let L of[-.95,.95])r.box(yt,L-.06,L+.06,.9,d,p+.1,m-.1,_);xo(r,p,-1,t,.58),xo(r,m,1,t,.58);for(let[L,R]of[[p,-1],[m,1]]){let X=R>0?[L,L+.06]:[L-.06,L];r.box(yt,-.62,.62,ir-.1,3.3,...X,P)}if(e){r.box(yt,-.45,.45,ir,3.2,m+.05,m+.1,Vt(y(.9),.8));for(let L of[-1.2,1.2])r.box(yt,L-.14,L+.14,1.6,1.92,m,m+.09,P),l.box(yt,L-.09,L+.09,1.67,1.85,m+.09,m+.11,[1,1,1]);r.box(yt,-1.42,-.82,2.35,2.85,m+.01,m+.05,w("#F2C230"));for(let[L,R,X,Q]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])r.box(yt,L,R,X,Q,m+.05,m+.06,P);{let L=(R,X)=>[R,X,m+.06];Le(r,[L(-1.1,2.78),L(-1.04,2.78),L(-.96,2.42),L(-1,2.42)],[0,0,1],P),Le(r,[L(-.92,2.78),L(-.86,2.78),L(-.96,2.42),L(-1,2.42)],[0,0,1],P)}}return!i.van&&!u&&f!=="vis"&&h.push([-1.7,1.7]),{body:s,det:r,gls:o,glow:a,name:h,leaf:c.empty?null:c,tail:l,DD:I,bg:[p+1.12*Fi,m-1.12*Fi],ny:[x(.268),x(.172)],dcol:tt}}var Gd=16.2,Rx=1.28,Pc=5.2,Ge=1.2,Fc=1.02;function gu(i,t,e,n,s){let r=e.map((o,a)=>{let c=e[Math.max(0,a-1)],l=e[Math.min(e.length-1,a+1)],h=l[0]-c[0],u=l[1]-c[1],f=Math.hypot(h,u)||1;return[h/f,-u/f]});for(let o=0;o<n.length-1;o++){let a=Math.sin(n[o]),c=Math.cos(n[o]),l=Math.sin(n[o+1]),h=Math.cos(n[o+1]),u=(n[o]+n[o+1])/2;for(let f=0;f<e.length-1;f++){let[d,g]=[e[f],e[f+1]],[x,p]=[r[f],r[f+1]],m=[(x[0]+p[0])/2,(x[1]+p[1])/2];Le(i,[[c*d[1],t+a*d[1],d[0]],[c*g[1],t+a*g[1],g[0]],[h*g[1],t+l*g[1],g[0]],[h*d[1],t+l*d[1],d[0]]],[Math.cos(u)*m[0],Math.sin(u)*m[0],m[1]],s(Math.sin(u),(d[0]+g[0])/2),[[c*x[0],a*x[0],x[1]],[c*p[0],a*p[0],p[1]],[h*p[0],l*p[0],p[1]],[h*x[0],l*x[0],x[1]]])}}}function fo(i,t,e,n,s,r,o,a,c=a,l=.8){let h=[];for(let u=0;u<=o;u++){let f=u/o*Math.PI,d=Math.sin(f),g=Math.cos(f);h.push([Math.sign(g)*Math.pow(Math.abs(g),l)*t,e+Math.pow(d,.9)*n,g*.7,d+.15])}for(let u=0;u<o;u++){let f=h[u],d=h[u+1],g=[f[2],f[3],0],x=[d[2],d[3],0];Le(i,[[f[0],f[1],s],[f[0],f[1],r],[d[0],d[1],r],[d[0],d[1],s]],[(g[0]+x[0])/2,(g[1]+x[1])/2,0],a,[g,g,x,x]);for(let[p,m]of[[s,-1],[r,1]])Le(i,[[f[0],f[1],p],[d[0],d[1],p],[d[0],e-.01,p],[f[0],e-.01,p]],[0,0,m],c)}}var Lc=(i,t,e,n,s,r,o,a,c,l)=>{let h=Math.hypot(r-n,o-s)||1,u=-(o-s)/h*a,f=(r-n)/h*a;fs(i,...t>0?[e,e+c]:[-e-c,-e],[[n+u,s+f],[r+u,o+f],[r-u,o-f],[n-u,s-f]],l)};function Ix(i){let t=new Oe,e=J("#54463f"),n=J("#8a7a70"),s=J("#1d1b1a"),r=J("#8d6a3c"),o=i?12:6;for(let a of[1,-1]){let c=(h,u)=>a>0?[h,u]:[-u,-h],l=(h,u,f,d)=>fs(t,...c(h,u),f,d);l(1.02,1.2,[[-.62,.66],[.62,.66],[.62,.84],[-.62,.84]],e),l(1.02,1.2,[[-.55,.2],[.55,.2],[.55,.34],[-.55,.34]],e);for(let h of[1,-1]){let u=f=>f.map(d=>[d[0]*h,d[1]]);l(1.02,1.2,u([[.6,.66],[.6,.84],[1.3,.72],[1.3,.58]]),e),l(1.02,1.2,u([[.42,.2],[.42,.68],[.6,.68],[.6,.3]]),e),l(1.02,1.18,u([[.5,.2],[.58,.34],[.86,.6],[.94,.5]]),e),An(t,...c(1,1.24),ds,h*Fc,.15,o,e,n),An(t,...c(1.24,1.27),ds,h*Fc,.09,o,n,s)}for(let h of[-.26,0,.26])for(let u=0;u<(i?4:2);u++)Cn(t,a*1.12,h,.35+u*.08,.39+u*.08,.11,o,u%2?n:r)}t.box(yt,-1.1,1.1,.5,.8,-.24,.24,e);for(let a of[1,-1])t.box(yt,-.85,.85,.36,.46,a*.5-.06,a*.5+.06,s);return t.box(yt,-.2,.2,.8,.95,-.2,.2,s),t}function Px(i,t,e){let n=new Oe,s=new Oe,r=new Oe,o=new Oe,a=new Oe,c=[],l=y=>J(y),h=i.t,u=Gd/2,f=.85,d=-u+f,g=u-f,x=1.52,p=g-d,m=h==="ds",v=l("#E9B622"),E=l("#33353B"),w=l(m?"#8E3A30":"#33353B"),N=l("#15181d"),P=t?14:8,_=[1,-1],S=y=>_.forEach(y),it=(y,I,k,C=[-1.36,-.5,.5,1.36])=>{for(let G of C)s.box(yt,G-.025,G+.025,Ge,k,y-.025,y+.025,v);for(let G of[Pt(Ge,k,.5),k])s.box(yt,C[0],C[C.length-1],G-.025,G+.025,y-.025,y+.025,v);S(G=>{for(let T of[Pt(Ge,k,.5),k])s.box(yt,G*1.36-.025,G*1.36+.025,T-.025,T+.025,Math.min(y,I),Math.max(y,I),v)})},W=y=>{for(let I of[-1,1])it(I*(u-.12),I*(g+.06),y)};s.box(yt,-.34,.34,.86,Ge,-u+.05,u-.05,E),S(y=>s.box(yt,...y>0?[1.28,1.46]:[-1.46,-1.28],.95,Ge,-u+.08,u-.08,w));for(let y of[-1,1])s.box(yt,-1.46,1.46,.88,Ge,...y>0?[u-.28,u-.02]:[-u+.02,-u+.28],w);s.box(yt,-1.4,1.4,Ge-.05,Ge,-u+.1,u-.1,Vt(w,.8));for(let y of[-Pc,Pc])s.box(yt,-1.3,1.3,.92,1.16,y-.22,y+.22,E);xo(s,-u,-1,t,1.15),xo(s,u,1,t,1.15),h!=="boxn"&&h!=="bcfc"&&(gu(s,.72,[[-1.3,.02],[-1.28,.2],[-1.15,.27],[.5,.27],[.63,.2],[.65,.02]],Array.from({length:P+1},(y,I)=>I/P*6.2832),()=>l("#54504E")),s.box(yt,-.9,.9,.6,.95,1.1,1.35,E));{let y=h==="boxn"||h==="bcfc"?d+.5:p*.14,I=h==="boxn"||h==="bcfc"?1.45:.82,k=.3,C=l(m?"#E0A820":"#B5382E");S(G=>{for(let T=0;T<10;T++){let z=T/10*6.2832,V=(T+1)/10*6.2832;Lc(s,G,1.56,y+Math.cos(z)*k,I+Math.sin(z)*k,y+Math.cos(V)*k,I+Math.sin(V)*k,.022,.04,C)}Lc(s,G,1.56,y-k,I,y+k,I,.018,.03,C),Lc(s,G,1.56,y,I-k,y,I+k,.018,.03,C),An(s,...G>0?[1.4,1.6]:[-1.6,-1.4],I,y,.04,6,E)})}let Z=(y,I,k=x)=>{S(C=>Ie(n,C,k,d,g,Ge,y,I));for(let[C,G]of[[d,-1],[g,1]])Le(n,[[-k,Ge,C],[k,Ge,C],[k,y,C],[-k,y,C]],[0,0,G],Vt(I,.92))},nt=(y,I,k,C,G=.06,T=.055)=>S(z=>s.box(yt,...z>0?[x,x+T]:[-x-T,-x],I,k,y-G,y+G,C)),tt=(y,I,k=.62)=>{c.push([0,y,y+k*3.1,I,I+k,"a"+i.i])};if(h==="bcn"){let y=l("#A63A32"),I=Vt(y,.66),k=3.42,C=-1.3,G=1.3;Z(k,y),fo(n,x+.04,k,.56,d-.05,g+.05,t?14:8,l("#A9ACB0"),Vt(y,.9),.6);for(let T=1;T<12;T++){let z=d+T*p/12;fo(s,x+.05,k+.012,.565,z-.025,z+.025,t?10:6,l("#85888d"),l("#85888d"),.6)}t&&S(T=>{for(let z=1;z<11;z++)Ie(s,T,x+.004,d,g,Ge+z*(k-Ge)/11-.008,Ge+z*(k-Ge)/11+.008,Vt(y,.82))});for(let T=0;T<=5;T++)for(let z of[d+T*(C-d)/5,G+T*(g-G)/5])nt(ln(z,d+.06,g-.06),Ge,k,I);S(T=>{let z=(V,ht)=>T>0?[x+V,x+ht]:[-x-ht,-x-V];s.box(yt,...z(0,.06),Ge+.06,k-.08,C+.1,G-.1,Hn(y,[1,1,1],.05)),s.box(yt,...z(.02,.09),k-.1,k-.02,C-.5,G+.5,I),s.box(yt,...z(.02,.09),Ge,Ge+.07,C-.5,G+.5,I);for(let V of[-.012,0])Ie(s,T,x+.064,V-.012,V+.014,Ge+.07,k-.1,I);Ie(s,T,x+.064,C+.1,G-.1,2.28,2.32,I);for(let V of[-.22,.18])s.box(yt,...z(.06,.1),2,2.75,V-.02,V+.02,l("#D8C6B8")),s.box(yt,...z(.06,.1),2.3,2.36,V-.16,V+.16,l("#D8C6B8"));for(let V of[d+.2,g-1.05])Ie(s,T,x+.065,V,V+.85,1.48,1.64,v)});for(let[T,z]of[[d,-1],[g,1]])for(let V of[-.75,0,.75])s.box(yt,V-.05,V+.05,Ge,k,...z>0?[T,T+.05]:[T-.05,T],I);W(2.95),tt(d+1.35,2.42)}else if(h==="tank"){let k=Math.asin(.15),C=[];{let wt=t?14:8;for(let mt=0;mt<=wt;mt++)C.push(k+mt/wt*(Math.PI-2*k));C.push(Math.PI+k);for(let mt=1;mt<=wt;mt++)C.push(Math.PI+k+mt/wt*(Math.PI-2*k));C.push(2*Math.PI+k)}let G=l("#F3F1EC"),T=l("#E5641E"),z=[[0,.002],[.03,.35],[.12,.72],[.28,1],[.5,1.2],[.75,1.3]],V=wt=>d-.05+wt,ht=wt=>g+.05-wt;gu(n,2.72,[...z.map(wt=>[V(wt[0]),wt[1]*1.3/1.3]),...[...z].reverse().map(wt=>[ht(wt[0]),wt[1]*1.3/1.3])],C,(wt,mt)=>Math.abs(wt)<.14&&Math.abs(mt)<g-.5?T:G);let Ct=Array.from({length:(t?24:14)+1},(wt,mt)=>mt/(t?24:14)*6.2832);for(let wt of[.16,.36,.64,.84]){let mt=d+p*wt;gu(s,2.72,[[mt-.07,1.3],[mt-.065,1.3+.022],[mt+.065,1.3+.022],[mt+.07,1.3]],Ct,()=>l("#B9BCC1"))}for(let wt of[.16,.84]){let mt=d+p*wt;S(St=>fs(s,...St>0?[.55,1.2]:[-1.2,-.55],[[mt-.38,Ge],[mt+.38,Ge],[mt+.2,1.95],[mt-.2,1.95]],l("#4A4D53")))}let j=2.72+1.3,Rt=l("#A6AAB0");Cn(s,0,0,j-.1,j+.28,.42,P,l("#C3C6CB"),l("#8E9298")),Cn(s,0,0,j+.2,j+.25,.5,P,l("#8E9298")),s.box(yt,-.5,.5,j-.02,j+.03,-3.6,3.6,l("#8f939a"));for(let wt of[-.5,.5])for(let[mt,St]of[[-3.6,-.7],[.7,3.6]]){for(let Y of[.24,.45])s.box(yt,wt-.018,wt+.018,j+Y-.018,j+Y+.018,mt,St,Rt);for(let Y of[mt,(mt+St)/2,St])s.box(yt,wt-.018,wt+.018,j-.1,j+.45,Y-.018,Y+.018,Rt)}S(wt=>{let mt=St=>wt>0?[1.4000000000000001+St,1.44+St]:[-1.44-St,-1.4000000000000001-St];for(let St of[-.22,.22])s.box(yt,...mt(0),Ge,2.72+.75,St-.02,St+.02,Rt);for(let St=0;St<9;St++)s.box(yt,...mt(0),Ge+.15+St*.26,Ge+.18+St*.26,-.22,.22,Rt);for(let St of[-.22,.22]){let Y=[[wt*1.42,3.47],[wt*.9359999999999999,3.838],[wt*.5,j+.02]];for(let xt=0;xt<2;xt++){let[L,R]=[Y[xt],Y[xt+1]];Le(s,[[L[0],L[1],St-.02],[L[0],L[1],St+.02],[R[0],R[1],St+.02],[R[0],R[1],St-.02]],[wt*.5,.8,0],Rt)}}}),W(2.35),c.push([0,d+p*.2,d+p*.2+1.75,2.72+.28,2.72+.86,"b"+i.i,1.3-.02]),c.push([0,d+p*.7,d+p*.7+1.1,2.72-.5,2.72+.5,"h"+i.hz,1.3+.045])}else if(h==="ds"){let I=Ge+.02,k=p/2-.04,C=1.22,G=t?24:10;for(let T=0;T<2;T++)for(let z=0;z<2;z++){let V=l(i.cs[T][z]),ht=Vt(V,.62),Ct=T?d:d+k+.08,j=Ct+k,Rt=I+z*2.6,wt=Rt+2.6-.02,mt=.05,St=[];for(let Y=0;Y<G;Y++){let xt=(j-Ct-.24)/G,L=Ct+.12+Y*xt;St.push([L,C],[L+xt*.3,C],[L+xt*.5,C-mt],[L+xt*.8,C-mt])}if(St.push([j-.12,C]),S(Y=>{for(let xt=0;xt<St.length-1;xt++){let L=St[xt],R=St[xt+1],X=(L[1]-R[1])/Math.max(.001,R[0]-L[0]);Le(n,[[Y*L[1],Rt+.12,L[0]],[Y*R[1],Rt+.12,R[0]],[Y*R[1],wt-.1,R[0]],[Y*L[1],wt-.1,L[0]]],[Y,0,X],L[1]<C&&R[1]<C?Vt(V,.9):V)}for(let[xt,L]of[[Rt,Rt+.13],[wt-.11,wt]])s.box(yt,...Y>0?[C-.08,C+.012]:[-C-.012,-C+.08],xt,L,Ct,j,ht);for(let xt of[Ct,j-.13])s.box(yt,...Y>0?[C-.1,C+.014]:[-C-.014,-C+.1],Rt,wt,xt,xt+.13,ht);for(let xt of[Ct-.005,j-.165])for(let L of[Rt-.005,wt-.1])s.box(yt,...Y>0?[C-.12,C+.022]:[-C-.022,-C+.12],L,L+.11,xt,xt+.17,N)}),n.box(yt,-C+.05,C-.05,wt-.05,wt-.015,Ct+.02,j-.02,V),t)for(let Y=1;Y<14;Y++){let xt=Pt(Ct,j,Y/14);s.box(yt,-C+.12,C-.12,wt-.02,wt+.006,xt-.07,xt+.07,Vt(V,.86))}for(let[Y,xt]of[[Ct,-1],[j,1]]){Le(n,[[-C+.05,Rt,Y+xt*-.03],[C-.05,Rt,Y+xt*-.03],[C-.05,wt,Y+xt*-.03],[-C+.05,wt,Y+xt*-.03]],[0,0,xt],Vt(V,.92));for(let L of[[Rt,Rt+.13],[wt-.11,wt]])s.box(yt,-C,C,...L,...xt>0?[Y-.04,Y]:[Y,Y+.04],ht);if(xt>0){s.box(yt,-.02,.02,Rt+.13,wt-.1,Y-.03,Y-.01,N);for(let L of[-.85,-.35,.35,.85])s.box(yt,L-.025,L+.025,Rt+.1,wt-.08,Y-.02,Y+.035,l("#b9bec6"))}}i.nm[T][z]&&c.push([0,Ct+.5,Ct+.5+k*.62,Rt+1,Rt+1.75,"n"+i.nm[T][z]+(i.dk[T][z]?1:0),C+.02])}for(let T=0;T<7;T++){let z=Pt(d+.1,g-.1,T/6);S(V=>s.box(yt,...V>0?[1.2,1.5]:[-1.5,-1.2],Ge-.14,Ge+.06,z-.1,z+.1,v))}for(let T of[-1,1])it(T*(u-.12),T*(g+.1),2.3)}else if(h==="boxn"){let y=l("#4A7296"),I=Hn(y,[1,1,1],.12),k=Vt(y,.66),C=3.62,G=2.12,T=1.5,z=(i.ore?["#7E4028","#5E2E1C","#9A5638"]:["#24262B","#15161A","#3C4048"]).map(l);S(mt=>Ie(n,mt,T,d,g,G,C,y));for(let[mt,St]of[[d,-1],[g,1]])Le(n,[[-T,G,mt],[T,G,mt],[T,C,mt],[-T,C,mt]],[0,0,St],Vt(y,.94));S(mt=>{Ie(s,mt,T+.004,d,g,G-.02,G+.1,k);for(let St=0;St<6;St++){let Y=d+St*p/6,xt=Y+p/6;Lc(s,mt,T,...St%2?[Y,C-.1,xt,G+.12]:[Y,G+.12,xt,C-.1],.085,.055,I)}for(let St=0;St<=6;St++){let Y=ln(d+St*p/6,d+.09,g-.09);s.box(yt,...mt>0?[T,T+.1]:[-T-.1,-T],G-.05,C,Y-.09,Y+.09,k)}s.box(yt,...mt>0?[T-.08,T+.12]:[-T-.12,-T+.08],C-.05,C+.07,d-.08,g+.08,I);for(let St of[d+.15,g-.95])Ie(s,mt,T+.06,St,St+.8,2.52,2.66,v)});for(let[mt,St]of[[d,-1],[g,1]]){s.box(yt,-T-.1,T+.1,C-.05,C+.07,mt-.08,mt+.08,I);for(let Y of[-.9,0,.9])s.box(yt,Y-.06,Y+.06,G,C,...St>0?[mt,mt+.07]:[mt-.07,mt],k)}let V=.62,ht=.5,Ct=.95,j=Vt(y,.72),Rt=[-3.08,0,3.08],wt=[d+.2,-1.54,1.54,g-.2];Rt.forEach((mt,St)=>{let Y=wt[St],xt=wt[St+1];S(L=>Le(n,[[L*T,G,Y],[L*T,G,xt],[L*Ct,V,mt+ht],[L*Ct,V,mt-ht]],[L,-.3,0],j)),Le(n,[[-T,G,Y],[T,G,Y],[Ct,V,mt-ht],[-Ct,V,mt-ht]],[0,-.3,-1],Vt(j,.85)),Le(n,[[-T,G,xt],[T,G,xt],[Ct,V,mt+ht],[-Ct,V,mt+ht]],[0,-.3,1],Vt(j,.85)),s.box(yt,-Ct-.1,Ct+.1,V-.2,V+.08,mt-ht-.06,mt+ht+.06,l("#6A5B52")),S(L=>An(s,...L>0?[Ct+.08,Ct+.22]:[-Ct-.22,-Ct-.08],V-.06,mt,.13,P,l("#A89A8E")))});for(let[mt,St]of[[d,-1],[g,1]])for(let Y of[-1.3,1.3])fs(s,Y-.05,Y+.05,[[mt-.04,Ge],[mt+.04,Ge],[mt+.04,G],[mt-.04,G]],k);{let mt=t?54:24,St=t?10:6,Y=(L,R)=>{let X=L/mt,Q=R/St*2-1,bt=Math.min(1,Math.min(X,1-X)*14);return C-.1+(.1+.34*Math.abs(Math.sin(X*Math.PI*3))*(1-Q*Q*.75)+.16*dn(L*31+R,i.i*7+3)*(1-Q*Q*.4))*bt},xt=(L,R)=>[(R/St*2-1)*(T-.06),Y(L,R),Pt(d+.06,g-.06,L/mt)];for(let L=0;L<mt;L++)for(let R=0;R<St;R++){let X=z[Math.floor(dn(L*7+R,i.i)*3)],Q=xt(L,R),bt=xt(L,R+1),lt=xt(L+1,R+1),rt=xt(L+1,R);n.up(Q,bt,lt,rt,X)}}W(2.35),c.push([0,d+.3,d+2.1,3,3.56,"a"+i.i,T+.012])}else if(h==="acr"){let y=l("#2E5A8A"),I=l("#1E3E66"),k=l("#244A74"),C=3.95;Z(C,y),fo(n,x+.02,C,.3,d,g,t?10:6,Vt(y,1.1),y,.6);for(let G=0;G<=14;G++)nt(ln(d+G*p/14,d+.06,g-.06),Ge,C,k,.05);S(G=>{let T=G>0?[x,x+.075]:[-x-.075,-x];s.box(yt,...T,2.5,2.66,d,g,I),s.box(yt,...T,C-.12,C,d,g,I);for(let z=0;z<14;z++)for(let[V,ht]of[[1.72,2.36],[2.95,3.62]]){if(z>0&&z<3&&V>2)continue;let Ct=d+z*p/14+.12,j=d+(z+1)*p/14-.12,Rt=t?4:2;for(let wt=0;wt<Rt;wt++)Ie(s,G,x+.006,Ct,j,Pt(V,ht,wt/Rt),Pt(V,ht,(wt+.55)/Rt),N)}}),c.push([0,d+1.35,d+3.1,2.98,3.6,"a"+i.i]);for(let[G,T]of[[d,-1],[g,1]]){s.box(yt,-.02,.02,Ge,C,...T>0?[G,G+.03]:[G-.03,G],N);for(let z of[-.7,.7])s.box(yt,z-.03,z+.03,Ge+.1,C-.1,...T>0?[G,G+.07]:[G-.07,G],l("#9fb3c8"))}W(2.3)}else if(h==="bcfc"){let y=l("#8E9298"),I=l("#74787E"),k=3.3,C=2.05;S(V=>Ie(n,V,x,d,g,C,k,y));for(let[V,ht]of[[d,-1],[g,1]])Le(n,[[-x,C,V],[x,C,V],[x,k,V],[-x,k,V]],[0,0,ht],Vt(y,.92));fo(n,x,k,.6,d,g,t?14:8,Hn(y,[1,1,1],.12),Vt(y,.92),.75);for(let V=0;V<=8;V++)nt(ln(d+V*p/8,d+.06,g-.06),C,k,I);let G=[-3.3,0,3.3],T=[d+.2,-1.65,1.65,g-.2],z=.66;G.forEach((V,ht)=>{let Ct=T[ht],j=T[ht+1],Rt=Vt(y,.8);S(wt=>Le(n,[[wt*x,C,Ct],[wt*x,C,j],[wt*.8,z,V+.35],[wt*.8,z,V-.35]],[wt,-.3,0],Rt)),Le(n,[[-x,C,Ct],[x,C,Ct],[.8,z,V-.35],[-.8,z,V-.35]],[0,-.3,-1],Vt(Rt,.85)),Le(n,[[-x,C,j],[x,C,j],[.8,z,V+.35],[-.8,z,V+.35]],[0,-.3,1],Vt(Rt,.85)),An(s,-1.1,1.1,z-.04,V,.14,P,l("#55585F")),Cn(s,0,V,k+.52,k+.72,.34,P,l("#6f737a"),l("#5b5f66"))}),s.box(yt,-.75,-.45,k+.58,k+.62,d+.2,g-.2,l("#5b5f66")),s.box(yt,.45,.75,k+.58,k+.62,d+.2,g-.2,l("#5b5f66"));for(let[V,ht]of[[d,-1],[g,1]])for(let Ct of[-1.3,1.3])fs(s,Ct-.05,Ct+.05,[[V-.04,Ge],[V+.04,Ge],[V+.04,C],[V-.04,C]],I);W(2.35),c.push([0,d+.3,d+1.9,2.5,3.05,"a"+i.i])}else if(h==="vpu"){let y=l("#8E3A26"),I=l("#6E2A1A"),k=3.5;Z(k,y),fo(n,x+.02,k,.48,d-.03,g+.03,t?14:8,l("#8d9096"),Vt(y,.9),.65),S(C=>{let G=(T,z)=>C>0?[x+T,x+z]:[-x-z,-x-T];Ie(s,C,x+.004,d,g,3.16,3.3,l("#F2C230"));for(let T of[.3,.7]){let z=d+p*T;s.box(yt,...G(0,.05),Ge+.05,3.02,z-1.2,z+1.2,I),s.box(yt,...G(.02,.08),3.02,3.1,z-1.9,z+1.9,Vt(I,.8)),Ie(s,C,x+.055,z-.015,z+.015,Ge+.08,3,N);for(let V of[-.15,.15])s.box(yt,...G(.05,.09),1.95,2.5,z+V-.02,z+V+.02,l("#D8C6B8"));if(t)for(let V=1;V<8;V++)for(let ht of[-1.15,.05])Ie(s,C,x+.054,z+ht,z+ht+1.1,Ge+.05+V*.23,Ge+.066+V*.23,Vt(I,.8))}for(let T of[.06,.5,.94]){let z=d+p*T;for(let V=0;V<4;V++)Ie(s,C,x+.006,z-.35,z+.35,2.75+V*.09,2.8+V*.09,N)}});for(let[C,G]of[[d,-1],[g,1]])for(let T of[-.75,0,.75])s.box(yt,T-.05,T+.05,Ge,k,...G>0?[C,C+.05]:[C-.05,C],I);W(2.3),c.push([0,-1.45,1.45,2.35,2.85,"k"])}else{let y=l("#A63A32"),I=u-3.05,k=3.5,C=[[-I+.75,-I+2],[I-2,I-.75]];S(G=>Ie(n,G,x,-I,I,Ge,k,y));for(let G of[-1,1])Le(n,[[-x,Ge,G*I],[x,Ge,G*I],[x,k,G*I],[-x,k,G*I]],[0,0,G],Vt(y,.92));fo(n,x+.12,k,.42,-u+.05,u-.05,t?14:8,l("#A9ACB1"),l("#8f9297"),.6),Le(n,[[-x-.1,k,-u+.06],[x+.1,k,-u+.06],[x+.1,k,u-.06],[-x-.1,k,u-.06]],[0,-1,0],l("#d9d5c8")),Cn(s,.5,I-1,k+.3,k+.8,.1,8,l("#3E4046"));for(let G=0;G<=9;G++)nt(ln(-I+G*2*I/9,-I+.05,I-.05),Ge,k,Vt(y,.8),.03,.02);S(G=>{Ie(s,G,x+.03,-I,I,1.62,1.74,v);for(let[T,z]of C)yn(s,G,x+.032,Wn(T-.07,z+.07,2.18,3.17,.06),l("#E8E4D8")),yn(r,G,x+.038,Wn(T,z,2.25,3.1,.05),l("#0d131a")),yn(o,G,x+.044,Wn(T+.03,z-.03,2.28,3.07,.05),Vt([1,.83,.52],.75));s.box(yt,...G>0?[x+.02,x+.05]:[-x-.05,-x-.02],Ge+.04,3.22,-.6,.6,Vt(y,.76)),yn(r,G,x+.056,Wn(-.34,.34,2.45,3.05,.05),l("#0d131a")),yn(o,G,x+.062,Wn(-.31,.31,2.48,3.02,.05),Vt([1,.83,.52],.75));for(let T of[-.72,.72])Cn(s,G*(x+.07),T,1.4,2.9,.02,5,v);for(let T of[.5,.82])s.box(yt,...G>0?[1.2,1.58]:[-1.58,-1.2],T-.03,T,-.6,.6,l("#7C7F85"))});for(let G of[-1,1]){s.box(yt,-.42,.42,Ge,3.2,...G>0?[I,I+.03]:[-I-.03,-I],Vt(y,.76));{let z=G*(I+.035);Le(r,[[-.25,2.4,z],[.25,2.4,z],[.25,3,z],[-.25,3,z]],[0,0,G],l("#0d131a")),Le(o,[[-.23,2.42,z+G*.006],[.23,2.42,z+G*.006],[.23,2.98,z+G*.006],[-.23,2.98,z+G*.006]],[0,0,G],[.8,.66,.42])}let T=G*(u-.14);for(let z of[-1.42,1.42])s.box(yt,z-.035,z+.035,Ge,k+.02,T-.035,T+.035,v);for(let z of[-.95,-.48,0,.48,.95])s.box(yt,z-.02,z+.02,Ge,2.25,T-.02,T+.02,v);for(let z of[1.75,2.25])s.box(yt,-1.42,1.42,z-.025,z+.025,T-.025,T+.025,v);S(z=>{for(let V of[1.75,2.25])s.box(yt,z*1.42-.025,z*1.42+.025,V-.025,V+.025,Math.min(T,G*(I+.9)),Math.max(T,G*(I+.9)),v);for(let V=0;V<3;V++){let ht=Pt(T,G*(I+.9),(V+1)/3);s.box(yt,z*1.42-.02,z*1.42+.02,Ge,2.25,ht-.02,ht+.02,v)}})}{let G=0;po(s,{x:.75,y:Ge,z:u-1.3,rx:1,rz:0},()=>[.3,.35,.4,.6,.5,.9][G++%6])}if(e){let G=u;s.box(yt,-.14,.14,2.36,2.68,G-.12,G-.02,N),a.box(yt,-.1,.1,2.42,2.62,G-.02,G,[1,1,1]);for(let T of[-1.25,1.25])s.box(yt,T-.12,T+.12,1.34,1.6,G-.08,G,N),a.box(yt,T-.08,T+.08,1.39,1.55,G,G+.02,[1,1,1]);s.box(yt,.5,1.1,2.42,2.92,G-.1,G-.06,l("#F2C230"));for(let[T,z,V,ht]of[[.57,.63,2.5,2.84],[.57,.75,2.5,2.56]])s.box(yt,T,z,V,ht,G-.06,G-.05,N);{let T=(z,V)=>[z,V,G-.05];Le(s,[T(.8,2.84),T(.86,2.84),T(.94,2.5),T(.9,2.5)],[0,0,1],N),Le(s,[T(.98,2.84),T(1.04,2.84),T(.94,2.5),T(.9,2.5)],[0,0,1],N)}}c.push([0,-I+2.15,-I+3.6,2,2.4,"g"]),c.push([0,I-3.35,I-2.15,2,2.4,"v"])}return{body:n,det:s,gls:r,glow:o,tail:a,bg:[-Pc,Pc],mk:c.map(y=>[y[1],y[2],y[3],y[4],y[5],y[6]||x+.06])}}function Lx(i){let t=new Map;for(let r of i){let o="rgba(255,255,255,.9)",a="rgba(30,34,40,.88)";r.t==="tank"?(t.set("b"+r.i,["BTPN",r.no,a]),t.set("h"+r.hz,[r.hz,null,"#15161A","#F28C28"])):r.t==="ds"?r.nm.forEach((c,l)=>c.forEach((h,u)=>{h&&t.set("n"+h+(r.dk[l][u]?1:0),[h,null,r.dk[l][u]?a:o])})):r.t==="vpu"?t.set("k",["KISAN RAIL",null,o]):r.t==="brk"?(t.set("g",["GUARD",null,o]),t.set("v",["BVZI",null,o])):t.set("a"+r.i,[{bcn:"BCNA",boxn:"BOBRN",acr:"BCACBM",bcfc:"BCFC"}[r.t],r.no,r.t==="bcfc"?a:o])}let e=Math.ceil(t.size/4),n=new Map,s=rr(1024,e*96,r=>{let o=0;r.textBaseline="middle";for(let[a,[c,l,h,u]]of t){let f=o%4*256,d=Math.floor(o/4)*96;n.set(a,[f/1024,1-(d+96)/(e*96),(f+256)/1024,1-d/(e*96)]),o++,u&&(r.fillStyle="#15161A",r.fillRect(f+1,d+1,254,94),r.fillStyle=u,r.fillRect(f+8,d+6,240,84)),r.fillStyle=h,r.textAlign=l?"left":"center";let g=(x,p,m,v)=>{r.font=`${v} ${m}px "IBM Plex Sans",sans-serif`,r.fillText(x,l?f+4:f+128,p,246)};l?(g(c,d+32,54,700),g(l,d+76,32,600)):g(c,d+50,u?74:58,700)}});return s.anisotropy=8,{t:s,at:n}}function Dx(i,t){let e=[],n=[],s=[];for(let[o,a,c,l,h,u]of i){let f=t.get(h);if(f)for(let d of[1,-1]){let[g,x]=d>0?[a,o]:[o,a],p=[[c,g,f[0],f[1]],[c,x,f[2],f[1]],[l,x,f[2],f[3]],[l,g,f[0],f[3]]];for(let m of[0,1,2,0,2,3])e.push(d*u,p[m][0],p[m][1]),n.push(d,0,0),s.push(p[m][2],p[m][3])}}if(!e.length)return null;let r=new Dn;return r.setAttribute("position",new an(e,3)),r.setAttribute("normal",new an(n,3)),r.setAttribute("uv",new an(s,2)),r}function Nx(i){let t=i.kind==="metro",e=i.S||{},n=i.c||[],s=i.s||"band",[r,o]=n,a=(d,g,x)=>[d,g,d,g,x],c=t?{band:[a(.66,.77,r),a(.79,.825,o)],twin:[a(.62,.68,r),a(.71,.77,o)],skirt:[a(.7,.93,r),a(.64,.675,o)],roof:[a(.15,.17,r),a(.74,.79,o),a(.81,.84,r)],split:[a(.6,.65,o)],wave:[[.56,.66,.76,.86,r],[.68,.715,.88,.915,o]]}[s]:e.ac?[a(.605,.68,e.line),a(.82,.85,e.line)]:[a(.65,.672,e.line)];if(i.kind==="mu"){let d=Bc(e),g=J("#aeb4bb");return{me:!1,L:20.8,n:i.n,d:[.27,.73],DH:.92,st:e.bands.map(([x,p,m])=>a(x,x+p,m)),base:x=>x<.15?Hn(g,d(0),x<.1?0:.35):d(x),rows:e.g.map(x=>x[0]).filter(x=>x>.2&&x<1),see:!0,ac:!1,door:e.g[e.g.length-1][1],face:e.cab,cf:J(e.cab),dz:i.diesel,NZ:.75,lean:.32,tp:.1}}let l=(i.b||["#F6F8FA","#DDE2E8","#B9C0C9"]).map(J),h=t?null:[e.top,e.top2,e.low,e.low2].map(J),u=t?J(r):null,f=t?d=>d<.15?s==="roof"||s==="split"?u:Hn(l[0],J("#c3c9d1"),.5):s==="split"&&d<.6?u:d<.6?Hn(l[0],l[1],d/.6):Hn(l[1],l[2],(d-.6)/.4):d=>d<.15?Hn(J(e.roof),h[0],d<.1?0:.35):d<.62?Hn(h[0],h[1],d/.62):Hn(h[2],h[3],(d-.62)/.38);return{me:t,L:t?21.6:20.8,n:i.n,d:t?[.2,.5,.8]:[.27,.73],DH:t?.78:.92,st:c,base:f,see:!!e.see,ac:t||!!e.ac,door:t?"#D3D9E0":e.door,face:t?i.f||"#1C2633":e.low,NZ:t?1.75:.75,lean:t?1:.32,tp:t?.2:.1}}function Ux(i,t,e,n,s){let r=new Oe,o=new Oe,a=new Oe,c=new Oe,l=new Oe,h=new Oe,u=new Oe,f=new Oe,d=i.L,g=Uc,x=nr,p=xi,m=Y=>p+(1-Y)*x,v=-d/2,E=d/2,w=t<0?v+i.NZ:v,N=t>0?E-i.NZ:E,P=i.d.map(Y=>v+d*Y),_=i.DH,S=(Y,xt=0)=>dn(Y*7+s*31,xt+3),it=J("#15181d"),W=J("#2c3037"),Z=J("#5d646e"),nt=J("#0d131a"),tt=ir-.06,y=m(i.me?.13:.19),I=Y=>1-(Y-p)/x,k=(Y,xt)=>Pt(Y[0],Y[2],(xt-v)/d),C=(Y,xt)=>Pt(Y[1],Y[3],(xt-v)/d),G=(Y,xt,L,R,X)=>{for(let Q of i.st)yn(Y,xt,L,[[R,m(C(Q,R))],[X,m(C(Q,X))],[X,m(k(Q,X))],[R,m(k(Q,R))]],J(Q[4]))},T=[.15,.3,.45,.6,.62,.8,1,...i.rows||[]].sort((Y,xt)=>Y-xt);{let Y=[...T,I(tt),I(y)].filter(L=>L>=.15).sort((L,R)=>L-R),xt=[w,...P.flatMap(L=>[L-_,L+_]),N];for(let L of[1,-1]){for(let R=0;R<Y.length-1;R++){let X=m(Y[R+1]),Q=m(Y[R]);if(!(Q-X<.004))for(let bt=0;bt<xt.length-1;bt++)bt%2&&(X+Q)/2>tt&&(X+Q)/2<y||Ie(r,L,g,xt[bt],xt[bt+1],X,Q,i.base((Y[R]+Y[R+1])/2))}for(let R=0;R<xt.length-1;R+=2)G(o,L,g+.004,xt[R],xt[R+1]);Ie(o,L,g+.006,w,N,p,p+.07,W),o.box(yt,...L>0?[g-.02,g+.035]:[-g-.035,-g+.02],m(.15)-.025,m(.15)+.02,w,N,Vt(i.base(.1),.75))}Le(r,[[-g,p,v],[g,p,v],[g,p,E],[-g,p,E]],[0,-1,0],it)}let z=e?9:5,V=[],ht=t>0?E:v,Ct=[...new Set([...i.rows||[],1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...i.st.flatMap(Y=>[k(Y,ht),C(Y,ht)])])].filter(Y=>Y>=.15).sort((Y,xt)=>xt-Y);for(let Y of Ct)V.push([g,m(Y),1,0,Y]);for(let Y=1;Y<z*2;Y++){let xt=Y/(z*2)*Math.PI,L=Math.sin(xt),R=Math.cos(xt);V.push([Math.sign(R)*Math.pow(Math.abs(R),.72)*g,m(.15)+Math.pow(L,.86)*x*.15,R*.9,L+.12,.15-L*.15])}for(let Y of[...Ct].reverse())V.push([-g,m(Y),-1,0,Y]);for(let Y=0;Y<V.length-1;Y++){let xt=V[Y],L=V[Y+1],R=(xt[4]+L[4])/2;R<.15&&Le(r,[[xt[0],xt[1],w],[xt[0],xt[1],N],[L[0],L[1],N],[L[0],L[1],w]],[xt[2]+L[2],xt[3]+L[3],0],i.base(R),[[xt[2],xt[3],0],[xt[2],xt[3],0],[L[2],L[3],0],[L[2],L[3],0]]);for(let[X,Q]of[[v,-1],[E,1]])Q!==t&&Le(r,[[xt[0],xt[1],X],[L[0],L[1],X],[L[0],p,X],[xt[0],p,X]],[0,0,Q],Vt(i.base(.9),.8))}if(t){let Y=t<0?w:N,xt=t<0?v:E,L=at=>(at-p)/x,R=at=>{for(let pt of i.st)if(at>=k(pt,xt)&&at<C(pt,xt))return J(pt[4]);return i.base(at)},X=e?8:4,Q=(at,pt)=>{let D=1-Math.cos(pt*Math.PI/2),jt=Math.sin(pt*Math.PI/2);return[at[0]*(1-i.tp*D),p+(at[1]-p)*(1-.035*D*L(at[1])),Y+t*(i.NZ*jt-i.lean*L(at[1])*jt*jt)]},bt=(at,pt)=>{let D=Math.sin(pt*Math.PI/2);return[at[2]*(1-D*.8),at[3]*(1-D*.8)+D*.15,t*D]},lt=J(i.face);for(let at=0;at<X;at++)for(let pt=0;pt<V.length-1;pt++){let D=V[pt],jt=V[pt+1],Qt=at/X,Jt=(at+1)/X,K=(D[4]+jt[4])/2,ne=i.me&&K>.06&&K<.56&&Qt>=.24||i.cf&&K>.13&&Qt>=.24?lt:R(K);Le(r,[Q(D,Qt),Q(D,Jt),Q(jt,Jt),Q(jt,Qt)],[D[2]+jt[2],D[3]+jt[3],t*(Qt+Jt)*.6],ne,[bt(D,Qt),bt(D,Jt),bt(jt,Jt),bt(jt,Qt)])}let rt=V.length-1,gt=[0,.12,t];for(let at=0;at<rt/2-.5;at++){let pt=V[at],D=V[at+1],jt=V[rt-at-1],Qt=V[rt-at],Jt=(pt[4]+D[4])/2;Le(r,[Q(pt,1),Q(D,1),Q(jt,1),Q(Qt,1)],gt,i.me?Jt<.56?lt:R(Jt):i.cf&&Jt>.13?lt:R(Jt))}let st=(at,pt,D=.012)=>{let jt=Q([at/(1-i.tp),m(pt)],1);return[jt[0],jt[1],jt[2]+t*D]},dt=(at,pt,D,jt,Qt,Jt,K)=>{for(let ne of pt<0&&D>0?[0]:[1,-1]){let Et=ne||1;Le(at,[st(Et*pt,Qt,Jt),st(Et*D,Qt,Jt),st(Et*D,jt,Jt),st(Et*pt,jt,Jt)],gt,K)}},Ut=(at,pt,D,jt,Qt,Jt)=>{for(let K of[1,-1]){let ne=[],Et=e?14:8;for(let U=0;U<Et;U++){let b=U/Et*6.2832;ne.push(st(K*pt+Math.cos(b)*jt,D+Math.sin(b)*jt/x,Qt))}let Ae=st(K*pt,D,Qt);for(let U=0;U<Et;U++){let b=ne[U],ot=ne[(U+1)%Et];Le(at,[Ae,b,ot,ot],gt,Jt)}}};if(i.me)dt(a,-1.16,1.16,.2,.53,.014,nt),dt(o,-.012,.012,.2,.53,.02,Z),dt(o,-1.1,1.1,.905,.915,.012,Z),dt(a,.62,1.2,.6,.68,.014,nt),dt(u,.7,1.12,.615,.64,.03,[1,1,1]),dt(f,.7,1.12,.652,.668,.03,[1,1,1]),o.box(yt,-.28,.28,.62,.98,...t<0?[v-.28,v+.4]:[E-.4,E+.28],W),dt(o,.2,.215,.3,.52,.03,W);else{dt(o,.04,1.34,.225,.545,.01,Z),dt(a,.08,1.3,.24,.53,.018,nt),dt(o,.5,.52,.36,.53,.03,W),dt(o,-.02,.02,.2,.93,.014,Vt(i.base(.8),.6)),Ut(o,1.02,.735,.2,.014,W),Ut(u,1.02,.735,.15,.03,[1,1,1]),Ut(f,1.02,.86,.085,.03,[1,1,1]),Ut(o,.55,.8,.1,.02,J("#2a2d34")),dt(o,.25,.42,.78,.83,.016,it);let at=t<0?v:E;xo(o,at,t,e,.7);for(let pt of[1,-1])o.box(yt,pt*1.1-.5,pt*1.1+.5,.35,.95,...t<0?[at-.02,at+.1]:[at-.1,at+.02],W);for(let pt of[1,-1]){let D=t<0?w+.12:N-1.3,jt=D+1.18;Ie(o,pt,g+.006,D-.05,jt+.05,m(.55),m(.215),Z),Ie(a,pt,g+.012,D,jt,m(.535),m(.23),nt),Ie(o,pt,g+.02,D+.57,D+.62,m(.535),m(.23),Z)}}i.led={e:t,P:[st(-t*.74,.205,.03),st(t*.74,.205,.03),st(t*.74,.145,.03),st(-t*.74,.145,.03)]},i.me&&(i.led.P=[st(-t*.7,.185,.03),st(t*.7,.185,.03),st(t*.7,.12,.03),st(-t*.7,.12,.03)]),dt(o,-.8,.8,i.me?.112:.137,i.me?.192:.213,.016,it)}let j=t?i.led.P:null,Rt=0,wt=(Y,xt,L,R,X)=>{let Q=Rt++,bt=m(R),lt=m(L);for(let rt of[1,-1]){let gt=Q*2+(rt>0?1:0);if(yn(o,rt,g+.008,Wn(Y-.06,xt+.06,bt-.06,lt+.06,X===2?.03:.13),Z),yn(a,rt,g+.014,Wn(Y,xt,bt,lt,X===2?.02:.1),nt),S(gt,5)<.94&&yn(c,rt,g+.018,Wn(Y+.03,xt-.03,bt+.03,lt-.03,.05),Vt(i.ac?[.95,.95,.86]:[1,.86,.58],.8)),e){let dt=Math.max(1,Math.round((xt-Y)/.62));for(let Ut=0;Ut<dt;Ut++)if(S(gt,Ut)<.8){let at=Pt(Y,xt,(Ut+.5)/dt)+(S(gt,Ut+20)-.5)*.16,pt=S(gt,Ut+30)<(i.me?.55:.35)?.2:0,D=bt+.02;yn(o,rt,g+.021,Wn(at-.17,at+.17,D,D+.24+pt,.07),Vt(J(ui[S(gt,Ut+40)*ui.length|0]),.55)),yn(o,rt,g+.021,Wn(at-.09,at+.09,D+.23+pt,D+.44+pt,.085,3),Vt(J(Si[S(gt,Ut+60)*Si.length|0]),.65))}}let st=J("#cfd5db");if(X===2)for(let dt of[.34,.67])Ie(o,rt,g+.028,Y,xt,Pt(bt,lt,dt)-.018,Pt(bt,lt,dt)+.018,st);if(X){let dt=(Y+xt)/2;Ie(o,rt,g+.028,dt-.02,dt+.02,bt,lt,st)}}};{let Y=[v+(t<0?i.me?3:99:.12),...P.flatMap(xt=>[xt-_-.12,xt+_+.12]),E-(t>0?i.me?3:99:.12)];for(let xt=0;xt<Y.length;xt+=2){let L=Y[xt],R=Y[xt+1];if(i.me)R-L>.9&&wt(L+.2,R-.2,.18,.56,0);else if(R>L){let X=xt===0||xt===Y.length-2?2:3,Q=1.6;for(let bt of kd(L,R,X,Q))wt(bt,bt+Q,.245,.525,i.ac?1:2)}}}let mt=J(i.me?"#d8dbde":"#c9c4b4"),St=(Y,xt,L,R)=>{let X=ir;o.box(yt,Y-.11,Y+.11,X,X+.8,xt-.15,xt+.15,J("#2b3240")),o.box(yt,Y-.13,Y+.13,X+.78,X+1.38,xt-.2,xt+.2,J(ui[S(L,71)*ui.length|0])),o.box(yt,Y-.1,Y+.1,X+1.42,X+1.66,xt-.095,xt+.095,J(Si[S(L,72)*Si.length|0])),o.box(yt,Y-.11,Y+.11,X+1.6,X+1.72,xt-.105,xt+.105,it)};if(P.forEach((Y,xt)=>{for(let L of[1,-1]){let R=Y-_,X=Y+_,Q=L*.5,bt=L*g,lt=[L,0,0];if(Le(o,[[Q,tt,R],[Q,tt,X],[Q,y,X],[Q,y,R]],lt,mt),Le(c,[[Q+L*.02,tt,R],[Q+L*.02,tt,X],[Q+L*.02,y,X],[Q+L*.02,y,R]],lt,i.ac?[.72,.7,.62]:[.62,.52,.34]),Le(o,[[Q,tt,R],[bt,tt,R],[bt,y,R],[Q,y,R]],[0,0,1],Vt(mt,.8)),Le(o,[[Q,tt,X],[bt,tt,X],[bt,y,X],[Q,y,X]],[0,0,-1],Vt(mt,.8)),Le(o,[[Q,tt,R],[bt,tt,R],[bt,tt,X],[Q,tt,X]],[0,1,0],J("#6b655b")),Le(o,[[Q,y,R],[bt,y,R],[bt,y,X],[Q,y,X]],[0,-1,0],Vt(mt,.6)),Cn(o,L*1.05,Y,ir,y,.022,5,J("#e3b93a")),i.ac)for(let rt of[-1,1]){let gt=L>0?o:rt<0?l:h,st=Math.min(Y,Y+rt*_),dt=Math.max(Y,Y+rt*_),Ut=g+.03;if(i.me)for(let at=0;at<T.length-1;at++){let pt=Math.max(m(T[at+1]),tt-.03),D=Math.min(m(T[at]),y+.03);D>pt&&Ie(gt,L,Ut,st,dt,pt,D,i.base((T[at]+T[at+1])/2))}else Ie(gt,L,Ut,st,dt,tt-.03,y+.03,J(i.door));i.me&&Ie(gt,L,Ut,st,dt,y-.05,y+.03,i.base(.2)),G(gt,L,Ut+.004,st,dt),Ie(gt,L,Ut+.008,rt<0?dt-.025:st,rt<0?dt:st+.025,tt,y,it);for(let at of[st,dt])Ie(gt,L,Ut+.006,at-.012,at+.012,tt-.03,y+.03,Z);yn(gt,L,Ut+.008,Wn(st+.13,dt-.13,m(.55),m(.2),.1),Z),yn(gt,L,Ut+.012,Wn(st+.17,dt-.17,m(.54),m(.212),.08),nt)}else{for(let rt of[R,X])Ie(o,L,g+.01,rt-.07,rt+.07,tt-.05,y+.07,J(i.door));Ie(o,L,g+.01,R,X,y,y+.07,J(i.door)),Ie(o,L,g+.012,R,X,tt-.06,tt,J("#aeb4bb"));for(let[rt,gt]of[[-.5,.8],[.5,.8],[0,.45]])S(xt*9+rt*4,L+5)<gt&&St(L*(g-.3+(rt?0:-.4)),Y+rt,xt*9+rt*4+L,L)}}}),i.ac)for(let Y of P)for(let xt of[1,-1])o.box(yt,...xt>0?[g,g+.06]:[-g-.06,-g],y+.04,y+.1,Y-_*2,Y+_*2,Z);{let Y=m(0),xt=J("#a5aab1");if(i.ac){for(let R of[-d*.28,d*.28])if(o.box(yt,-1,1,Y-.12,Y+.2,R-1.6,R+1.6,xt),o.box(yt,-.8,.8,Y+.2,Y+.25,R-1.4,R+1.4,J("#8b9098")),e)for(let X of[-.75,.75])Cn(o,0,R+X,Y+.25,Y+.28,.46,14,W)}else for(let R=0;R<7;R++)if(!(n&&Math.abs(R-3)<2))for(let X of[-.6,.6])o.box(yt,X-.16,X+.16,Y-.14,Y+.07,Pt(v+2.2,E-2.2,R/6)-.2,Pt(v+2.2,E-2.2,R/6)+.2,xt);for(let R of[-1.05,1.05])o.box(yt,R-.04,R+.04,Y-.17,Y-.05,w+.4,N-.4,Vt(xt,.8));if(i.dz&&t){o.box(yt,-.7,.7,Y-.1,Y+.22,-1.6,1.6,J("#5b6068"));for(let R of[-.8,.8])Cn(o,0,R,Y+.2,Y+.42,.2,e?12:7,J("#3a3d43"),it)}let L=i.me?[v+3.9,E-3.9]:[v+3.3,E-3.3];for(let[R,X,Q,bt,lt]of[[L[0]+2.3,-2.3,1.2,.42,"#4B5058"],[-1.9,1.1,1.25,.36,"#646A73"],[1.5,L[1]-2.3,1.2,.45,"#4B5058"]])if(o.box(yt,-Q,Q,bt,p,R,X,J(lt)),e)for(let rt of[1,-1])for(let gt=R+.25;gt<X-.4;gt+=.5)Ie(o,rt,Q+.005,gt,gt+.3,bt+.12,.94,Vt(J(lt),.72));for(let R of[-.95,.95])o.box(yt,R-.06,R+.06,.9,p,w+.1,N-.1,W);for(let R of[-1,1])R!==t&&o.box(yt,-.2,.2,.6,.92,...R<0?[v-.34,v+.6]:[E-.6,E+.34],W);return{body:r,det:o,gls:a,glow:c,lA:l,lB:h,lamp:u,tail:f,bg:L,DC:P,ledP:j}}}function Fd(i){let t=new Oe,e=J("#2B2D33"),n=J("#43464e"),s=i?8:4;for(let r=0;r<s;r++){let o=Pt(-Oi/2,Oi/2,r/s),a=Pt(-Oi/2,Oi/2,(r+1)/s),c=r%2?1.46:1.37;t.box(yt,-c,c,r%2?1.32:1.38,r%2?3.74:3.66,o,a,r%2?e:n)}return t}function Od(i,t,e,n,s,r){let o=l=>t*(l<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-l)/.1,2))):1),a=(l,h)=>[l*o(h),e(h),-(i-n(h)-s*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(l),r)),1/r)))],c=(l,h)=>{let u=a(ln(l-.01,-1,1),h),f=a(ln(l+.01,-1,1),h),d=a(l,Math.max(0,h-.01)),g=a(l,Math.min(1,h+.01)),x=[f[0]-u[0],f[1]-u[1],f[2]-u[2]],p=[d[0]-g[0],d[1]-g[1],d[2]-g[2]],m=[x[1]*p[2]-x[2]*p[1],x[2]*p[0]-x[0]*p[2],x[0]*p[1]-x[1]*p[0]],v=Math.hypot(...m)||1;return m=m.map(E=>E/v),m[2]>0?m.map(E=>-E):m};return{at:a,N:c,wf:o,shell(l,h,u,f,d){let g=[];for(let x=0;x<=u;x++)g.push(Math.sin((x/u-.5)*Math.PI));for(let x=0;x<h.length-1;x++){let p=h[x],m=h[x+1],v=f((p+m)/2);for(let E=0;E<u;E++)Le(l,[a(g[E],p),a(g[E+1],p),a(g[E+1],m),a(g[E],m)],[0,.05,-1],v,[c(g[E],p),c(g[E+1],p),c(g[E+1],m),c(g[E],m)]);for(let E of[1,-1]){let w=a(E,p),N=a(E,m),P=p<.1?.6:0;Le(l,[w,N,[N[0],N[1],d],[w[0],w[1],d]],[E,P,0],v)}}for(let x=0;x<u;x++){let p=a(g[x],0),m=a(g[x+1],0);l.up(p,m,[m[0],m[1],d],[p[0],p[1],d],f(0))}},sheet(l,h,u,f,d=5,g=3){let x=(p,m)=>{let v=Pt(Pt(h[0][0],h[1][0],p),Pt(h[3][0],h[2][0],p),m),E=Pt(Pt(h[0][1],h[1][1],p),Pt(h[3][1],h[2][1],p),m),w=a(v,E),N=c(v,E);return[[w[0]+N[0]*u,w[1]+N[1]*u,w[2]+N[2]*u],N]};for(let p=0;p<d;p++)for(let m=0;m<g;m++){let v=x(p/d,m/g),E=x((p+1)/d,m/g),w=x((p+1)/d,(m+1)/g),N=x(p/d,(m+1)/g);Le(l,[v[0],E[0],w[0],N[0]],v[1],f,[v[1],E[1],w[1],N[1]])}}}}var Bd=i=>t=>{for(let e=0;e<i.length-1;e++)if(t<=i[e+1][0])return Pt(i[e][1],i[e+1][1],ln((t-i[e][0])/(i[e+1][0]-i[e][0])));return i[i.length-1][1]};function Fx(i,t){let e=new Oe,n=new Oe,s=new Oe,r=new Oe,o=new Oe,a=new Oe,c=new Oe,l=hs/2-.55,h=1.55,u=S=>xi+(1-S)*nr,f=S=>J(S),d=f("#15181d"),g=f("#33353b"),x=f("#0d141c"),p=f(i.rail),m=f("#50565f"),v=f("#9aa0a8"),E=i.k==="hood",w=i.k==="dual",N=[1,1,1],P=(S,it=-1)=>{let W=-l,Z=f("#2b2e34");for(let[nt,tt]of[[-1.4,0],[0,1.4]]){let y=nt<0?[nt,tt]:[nt,tt];Le(S,[[y[0],.95,W+(nt<0?.1:-.12)],[y[1],.95,W+(nt<0?-.12:.1)],[y[1],.28,W+(nt<0?-.3:.02)],[y[0],.28,W+(nt<0?.02:-.3)]],[0,0,-1],Z);for(let I=0;I<4;I++){let k=(I+.5)/4,C=Pt(y[0],y[1],k),G=W+(nt<0?Pt(.08,-.16,k):Pt(-.16,.08,k))-.06;S.box(yt,C-.05,C+.05,.34,.9,G-.03,G,p)}}S.box(yt,-1.45,1.45,.94,1.06,W-.02,W+.4,g),xo(S,W,-1,t)},_=(S,it,W,Z,nt,tt,y,I,k)=>{let C=u(y),G=u(tt);Ie(S,it,W+.004,Z-.05,nt+.05,C-.05,G+.05,Vt(m,.8)),Ie(S,it,W+.009,Z,nt,C,G,k?f("#33363B"):d);for(let T=0;T<I;T++)if(k){let z=Pt(Z,nt,(T+.5)/I),V=(nt-Z)/I*.28;Ie(S,it,W+.02,z-V,z+V,C,G,f("#85888C"))}else{let z=Pt(C,G,(T+.5)/I),V=(G-C)/I*.28;Ie(S,it,W+.02,Z,nt,z-V,z+V,f("#6d7279"))}};if(!E&&!w){let S=i.k==="aero",it=S?y=>1.77*Math.pow(ln((.7-y)/.7),1.9):Bd([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),W=Od(l,h,u,it,S?1.15:.42,S?2.5:4.5),Z=i.lou,nt=y=>y<.035?f("#A9ADB3"):f(Z?y<.6?i.body:y<.69?i.s1:y<.74?i.body:i.low:y<.58?i.body:y<.66?i.s1:y<.72?i.s2:i.low),tt=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];W.shell(e,tt,t?22:12,nt,0);for(let y of[1,-1]){let I=(k,C)=>[y*k,C];W.sheet(n,[I(.05,.1),I(S?.74:.86,.1),I(S?.8:.9,.41),I(.05,.41)],.012,d),W.sheet(s,[I(.075,.12),I(S?.71:.83,.12),I(S?.77:.87,.39),I(.075,.39)],.022,x),W.sheet(n,[I(.3,.4),I(.33,.4),I(.5,.17),I(.48,.17)],.05,f("#20242b"),1,3),W.sheet(n,[I(.52,.6),I(.82,.6),I(.82,.7),I(.52,.7)],.015,d,3,2),W.sheet(r,[I(.69,.615),I(.79,.615),I(.79,.685),I(.69,.685)],.03,N,2,2),W.sheet(o,[I(.55,.615),I(.65,.615),I(.65,.685),I(.55,.685)],.03,N,2,2),W.sheet(n,[I(.3,.8),I(.9,.8),I(.9,.82),I(.3,.82)],.04,p,4,1)}W.sheet(n,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,d,4,2);for(let y of[-.2,.03])W.sheet(r,[[y,.48],[y+.17,.48],[y+.17,.56],[y,.56]],.03,N,2,2);for(let y of[1,-1]){let I=T=>-(l-T*nr),k=h;yn(n,y,k+.004,(S?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([T,z])=>[I(T),u(z)]),m),yn(s,y,k+.01,(S?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([T,z])=>[I(T),u(z)]),x);let C=I(.92),G=I(.68);for(let T of[[C-.02,C],[G,G+.02]])Ie(n,y,k+.005,T[0]+.02-.02,T[1]+.01,u(.95),u(.09),m);Ie(n,y,k+.005,G,C,u(.095),u(.085),m),Ie(s,y,k+.01,G-.12-.46+0,G-.12,u(.36),u(.14),x);for(let T of[G+.09,C-.09-0])Cn(n,y*(k+.06),T+(T===G+.09,0),1.15,2.85,.02,5,p);for(let T of[.5,.78])n.box(yt,...y>0?[1.2,1.6]:[-1.6,-1.2],T-.03,T,C,G,f("#7C7F85"));if(Z)for(let T of[1.6,2.05,2.5])_(n,y,k,I(T)+0,I(T)+1.05,.2,.51,t?7:4,0);else _(n,y,k,-5.4,-2.1,.17,.48,t?16:8,1),S||_(n,y,k,-1.55,-.75,.27,.39,4,0);Ie(n,y,k+.003,-l+3.2,0,u(.972),u(.96),m)}{let y=u(0);n.box(yt,-.95,.95,y-.02,y+.1,-6.6,-3.6,f("#8D9197")),n.box(yt,-.9,.9,y-.02,y+.22,-1.9,0,f("#7f848b")),n.box(yt,-.03,.03,y+.42,y+.47,-5.2,0,f("#4C4F55"));for(let I of[-5,-3.2,-1.4])Cn(n,0,I,y+.08,y+.43,.07,7,f("#7A3A2C"));An(n,.35,.4,y+.1,-6.9,.07,6,v);for(let I of[-.45,-.2])n.box(yt,I-.05,I+.05,y,y+.12,-8.2,-7.7,f("#c7ccd2"))}n.box(yt,-1.3,1.3,.42,xi,-2.9,-1.7,f("#57534F")),n.box(yt,-1.35,1.35,.36,xi,-1.4,0,f("#6A6561")),P(n),Le(e,[[-h,xi,-l+.3],[h,xi,-l+.3],[h,xi,0],[-h,xi,0]],[0,-1,0],d);for(let y of[e,n,s])mu(y)}else{let S=f(i.body),it=f(i.deck),W=u(.86),Z=(tt,y,I,k,C=.95)=>{n.box(yt,tt-.02,tt+.02,W+C-.04,W+C,y,I,p),n.box(yt,tt-.015,tt+.015,W+C*.5,W+C*.5+.03,y,I,p);for(let G=0;G<=k;G++){let T=Pt(y,I,G/k);n.box(yt,tt-.02,tt+.02,W,W+C,T-.02,T+.02,p)}},nt=(tt,y,I,k,C,G=1)=>{let z=[[tt,W],[tt,Pt(W,y,.22)],[tt,u(.6)],[tt,u(.51)],[tt,u(.36)],[tt,u(.34)],[tt,y-.28],[tt-.084,y-.084],[tt-.28,y],[0,y]].filter((V,ht,Ct)=>!ht||V[1]>=Ct[ht-1][1]);for(let V of[1,-1])for(let ht=0;ht<z.length-1;ht++){let Ct=z[ht],j=z[ht+1],Rt=[(j[1]-Ct[1])*V,Ct[0]-j[0],0],wt=Math.hypot(Rt[0],Rt[1])||1;if(!(wt<.001)&&(Le(e,[[V*Ct[0],Ct[1],I],[V*j[0],j[1],I],[V*j[0],j[1],k],[V*Ct[0],Ct[1],k]],Rt.map(mt=>mt/wt),C(1-((Ct[1]+j[1])/2-xi)/nr)),G))for(let[mt,St]of[[I,-1],[k,1]])Le(e,[[V*Ct[0],Ct[1],mt],[V*j[0],j[1],mt],[0,j[1],mt],[0,Ct[1],mt]],[0,0,St],C(1-((Ct[1]+j[1])/2-xi)/nr))}};e.box(yt,-1.52,1.52,xi-.08,W,-l,l,it);for(let tt of[1,-1])Ie(n,tt,1.525,-l,l,W-.05,W-.02,f("#d9dce0"));An(n,-1.2,1.2,.62,-1.1,.36,t?14:8,f("#4E4A48")),n.box(yt,-1.2,1.2,.28,xi-.1,-1.1,1.1,f("#4E4A48")),An(n,-1.2,1.2,.62,1.1,.36,t?14:8,f("#4E4A48"));for(let tt of[1,-1])for(let y of[1,-1])for(let I=0;I<3;I++)n.box(yt,...tt>0?[1.25,1.56]:[-1.56,-1.25],.42+I*.24,.45+I*.24,y*(l-.45)-.28,y*(l-.45)+.28,p);{let tt=new Oe;P(tt),mu(tt);for(let y of["p","n","c"])for(let I of tt[y])n[y].push(I)}if(w){let tt=V=>f(V<.34?i.body:V<.51?i.w:V<.64?i.ye:i.body),y=V=>f(V<.54?i.cab:V<.67?i.ye:i.body),I=-l+3.35,k=new Oe,C=new Oe,G=new Oe,T=Od(l-.12,1.5,u,Bd([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);nt(1.18,u(.05),I,-I,tt,0),T.shell(k,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],t?18:10,y,I),Le(k,[[-1.5,W,I],[1.5,W,I],[1.5,u(.03),I],[-1.5,u(.03),I]],[0,0,1],f(i.cab));for(let V of[1,-1]){let ht=(j,Rt)=>[V*j,Rt],Ct=j=>-(l-j*nr);T.sheet(C,[ht(.05,.13),ht(.82,.13),ht(.86,.43),ht(.05,.43)],.012,d),T.sheet(G,[ht(.08,.15),ht(.79,.15),ht(.83,.41),ht(.08,.41)],.022,x),T.sheet(C,[ht(.3,.42),ht(.33,.42),ht(.5,.2),ht(.48,.2)],.05,d,1,3),T.sheet(C,[ht(.5,.69),ht(.82,.69),ht(.82,.78),ht(.5,.78)],.015,d,3,2),T.sheet(r,[ht(.68,.7),ht(.8,.7),ht(.8,.77),ht(.68,.77)],.03,N,2,2),T.sheet(o,[ht(.53,.7),ht(.64,.7),ht(.64,.77),ht(.53,.77)],.03,N,2,2);for(let[j,Rt]of[[.4,.6],[.68,.92]])Ie(C,V,1.505,Ct(Rt)-.04-0,Ct(j)+.04-0,u(.44),u(.14),m),Ie(G,V,1.512,Ct(Rt),Ct(j),u(.42),u(.16),x)}T.sheet(C,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,d,4,2);for(let V of[-.19,.03])T.sheet(r,[[V,.57],[V+.16,.57],[V+.16,.65],[V,.65]],.03,N,2,2);for(let[V,ht]of[[k,e],[C,n],[G,s]]){mu(V);for(let Ct of["p","n","c"])for(let j of V[Ct])ht[Ct].push(j)}for(let V of[-1.46,1.46])Z(V,I+.1,-I-.1,t?11:7);for(let V of[1,-1]){_(n,V,1.18,-I-3.6,-I-.4,.18,.72,t?16:8,1);for(let ht=0;ht<=6;ht++){let Ct=Pt(I+.4,-I-4.1,ht/6);if(Ie(n,V,1.186,Ct-.012,Ct+.012,W,u(.14),m),ht<6&&t)for(let j=0;j<5;j++)Ie(n,V,1.187,Ct+.25,Ct+.95,u(.3+j*.04),u(.315+j*.04),Vt(S,.55))}}let z=u(.05);for(let V of[-3.4,-1.9,3.6])Cn(n,0,V,z-.02,z+.12,.55,t?14:8,Vt(S,.75),d);n.box(yt,-.25,.25,z,z+.34,.3,1.2,f("#3E4046"))}else{let tt=T=>f(T>=.36&&T<.6?i.band:i.body),y=-l+1.35,I=y+1.35,k=I+2.1,C=l-1.35;nt(1.05,u(.1),y,I+.1,tt),nt(1.15,u(.07),k-.1,C,tt);{let z=u(-.03),V=u(.12);for(let ht of[1,-1]){for(let[Ct,j]of[[.12,.36],[.36,.6],[.6,.86]])Ie(e,ht,1.5,I,k,u(j),u(Ct),tt((Ct+j)/2));Le(e,[[ht*1.5,V,I],[ht*1.5,V,k],[ht*.9,z,k],[ht*.9,z,I]],[ht*.6,.8,0],Vt(S,.75));for(let[Ct,j]of[[I+.18,I+.95],[I+1.12,I+1.9]])yn(n,ht,1.5+.006,Wn(Ct-.06,j+.06,2.6,3.45,.08),f("#E8E4D8")),yn(s,ht,1.5+.014,Wn(Ct,j,2.66,3.39,.06),x)}e.up([-.9,z,I],[.9,z,I],[.9,z,k],[-.9,z,k],Vt(S,.75));for(let[ht,Ct]of[[I,-1],[k,1]]){for(let[j,Rt]of[[.12,.36],[.36,.6],[.6,.86]])Le(e,[[-1.5,u(Rt),ht],[1.5,u(Rt),ht],[1.5,u(j),ht],[-1.5,u(j),ht]],[0,0,Ct],tt((j+Rt)/2));Le(e,[[-1.5,V,ht],[1.5,V,ht],[.9,z,ht],[-.9,z,ht]],[0,0,Ct],S);for(let j of[1,-1]){let Rt=(mt,St)=>j>0?[mt,St]:[-St,-mt],wt=Ct*.012;for(let[mt,St,Y,xt]of[[.03,f("#E8E4D8"),n,0],[0,x,s,Ct*.008]]){let[L,R]=Rt(1.1-mt,1.42+mt);Le(Y,[[L,2.66-mt,ht+wt+xt],[R,2.66-mt,ht+wt+xt],[R,3.38+mt,ht+wt+xt],[L,3.38+mt,ht+wt+xt]],[0,0,Ct],St)}}}}for(let[T,z,V]of[[r,y,-1],[a,C,1]]){let ht=u(.16);n.box(yt,-.34,.34,ht-.16,ht+.16,...V<0?[z-.08,z]:[z,z+.08],d);for(let Ct of[-.16,.16])T.box(yt,Ct-.11,Ct+.11,ht-.11,ht+.11,...V<0?[z-.1,z-.08]:[z+.08,z+.1],N)}for(let T of[-.75,.75])o.box(yt,T-.08,T+.08,2,2.16,y-.04,y-.01,N);for(let T of[-1.46,1.46])Z(T,k+.1,l-.1,t?9:6),Z(T,-l+.1,I-.1,2);for(let T of[-l+.08,l-.08])for(let z of[[-1.46,-.45],[.45,1.46]]){n.box(yt,z[0],z[1],W+.91,W+.95,T-.02,T+.02,p);for(let V of z)n.box(yt,V-.02,V+.02,W,W+.95,T-.02,T+.02,p)}for(let T of[1,-1]){_(n,T,1.15,C-3,C-.4,.2,.7,t?13:7,1);for(let z=0;z<=7;z++){let V=Pt(k+.3,C-3.4,z/7);if(Ie(n,T,1.156,V-.012,V+.012,W,u(.18),m),z<7&&t&&z%2===0)for(let ht=0;ht<6;ht++)Ie(n,T,1.157,V+.2,V+.85,u(.26+ht*.045),u(.28+ht*.045),Vt(S,.5))}}let G=u(.07);for(let T of[C-1,C-2.5])Cn(n,0,T,G-.02,G+.1,.6,t?14:8,Vt(S,.75),d);n.box(yt,-.2,.2,G,G+.32,.6,1.4,f("#3E4046")),n.box(yt,-.5,.5,G-.02,G+.12,-1.6,-.4,Vt(S,.7))}}return{body:e,det:n,gls:s,lamp:r,tail:o,lampB:a,bg:[-l+3.75,l-3.75],elec:!E&&!w}}var go=1.75,yu=.54;function Ox(i){let t=new Oe,e=J("#4A4644"),n=J("#8a847e"),s=J("#1d1b1a"),r=i?12:6;for(let o of[1,-1]){let a=(c,l)=>o>0?[c,l]:[-l,-c];fs(t,...a(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],e),fs(t,...a(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],e),fs(t,...a(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],e);for(let c of[-go,0,go])t.box(yt,...a(1.02,1.22),yu-.18,.78,c-.24,c+.24,J("#5d5854")),An(t,...a(1.22,1.27),yu,c,.13,r,n,s);for(let c of[-go/2,go/2])for(let l=0;l<(i?4:2);l++)Cn(t,o*1.14,c,.36+l*.09,.41+l*.09,.13,r,l%2?n:s);An(t,...a(1.16,1.3),.86,-2.15,.12,r,J("#33302E")),An(t,...a(1.16,1.3),.86,2.15,.12,r,J("#33302E"))}return t.box(yt,-1.04,1.04,.5,.95,-2.3,2.3,s),t}function Bx(i){let t=document.createElement("canvas");t.width=1024,t.height=96;let e=t.getContext("2d");e.fillStyle="#F4F1E4",e.fillRect(0,0,1024,96),e.strokeStyle="#B4272D",e.lineWidth=8,e.strokeRect(4,4,1016,88),e.fillStyle="#1B2A52",e.font="700 56px 'IBM Plex Sans',sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i.toUpperCase(),512,51,960);let n=new Qr(t);return n.colorSpace=Jn,n.anisotropy=8,n}var xa=(()=>{let i=(1+Math.sqrt(5))/2;return{v:[[-1,i,0],[1,i,0],[-1,-i,0],[1,-i,0],[0,-1,i],[0,1,i],[0,-1,-i],[0,1,-i],[i,0,-1],[i,0,1],[-i,0,-1],[-i,0,1]].map(e=>{let n=Math.hypot(...e);return e.map(s=>s/n)}),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})();function sr(i,t,e,n,s,r,o,a){let c=xa.v.map(l=>{let h=.82+a()*.34;return[t+l[0]*s*h,e+l[1]*r*h,n+l[2]*s*h]});for(let[l,h,u]of xa.f)i.tri(c[l],c[h],c[u],Vt(o,.82+(xa.v[l][1]+xa.v[h][1]+xa.v[u][1])/3*.26))}function Dc(i,t,e,n,s,r,o,a,c=0,l=0){for(let u=0;u<5;u++){let f=u/5*6.2832,d=(u+1)/5*6.2832;i.quad([t+Math.cos(d)*r,e,n+Math.sin(d)*r],[t+Math.cos(f)*r,e,n+Math.sin(f)*r],[t+c+Math.cos(f)*o,e+s,n+l+Math.sin(f)*o],[t+c+Math.cos(d)*o,e+s,n+l+Math.sin(d)*o],a)}}var hi=(i,t)=>i[t()*i.length|0];function zx(i,t,e,n,s,r,o,a){let c=Vt(J(hi(s.lf,o)),.85+o()*.35);if(r){let u=6.5+o()*5,f=(o()-.5)*2.6,d=(o()-.5)*2.6,g=a?6:8,x=o()*6,p=[t+f,e+u,n+d];Dc(i,t,e,n,u,.2,.13,J("#8a7355"),f,d);for(let m=0;m<g;m++){let v=x+m/g*6.2832,E=Math.cos(v),w=Math.sin(v),N=2.6+o()*.9,P=[p[0]+E*N*.55,p[1]+.55,p[2]+w*N*.55],_=[p[0]+E*N,p[1]-.9-o()*.6,p[2]+w*N],S=.42,it=[P[0]-w*S,P[1]-.16,P[2]+E*S],W=[P[0]+w*S,P[1]-.16,P[2]-E*S],Z=Vt(c,.6);i.tri(p,it,P,c),i.tri(p,P,W,c),i.tri(it,_,P,c),i.tri(P,_,W,c),i.tri(p,P,it,Z),i.tri(p,W,P,Z),i.tri(it,P,_,Z),i.tri(P,W,_,Z)}return}if(s.pine||s.pop){let u=o();if(u<s.pine){let f=8+o()*9,d=f*.2,g=Vt(J(s.lf[o()<.5?0:1]),.8+o()*.35),x=a?5:7;Dc(i,t,e,n,f*.25,.25,.2,J("#5a4433"));for(let p=0;p<3;p++){let m=e+f*(.16+p*.25),v=m+f*.36,E=d*(1-p*.26);for(let w=0;w<x;w++){let N=w/x*6.2832,P=(w+1)/x*6.2832;i.tri([t+Math.cos(P)*E,m,n+Math.sin(P)*E],[t+Math.cos(N)*E,m,n+Math.sin(N)*E],[t,v,n],Vt(g,1+p*.1))}}return}if(u<s.pine+s.pop){let f=10+o()*7;Dc(i,t,e,n,f*.4,.2,.14,J("#8d8573")),sr(i,t,e+f*.55,n,f*.1,f*.46,Vt(J(s.lf[s.lf.length-1]),.9+o()*.25),o);return}}let l=.75+o()*.75,h=2.2*l;Dc(i,t,e,n,h+.6,.22*l,.15*l,J("#6b5138")),sr(i,t,e+h+1.5*l,n,2.3*l,1.9*l,c,o),a||sr(i,t+(o()-.5)*2.2*l,e+h+2.5*l,n+(o()-.5)*2.2*l,1.5*l,1.3*l,Vt(c,1.12),o)}var kx=(i,t,e,n,s,r)=>sr(i,t,e+.35,n,.9+r()*.8,.7+r()*.4,Vt(J(hi(s.lf,r)),.9),r),Gx=["#efe6d2","#e8d3b4","#d9e2e0","#e9c9b4","#f2efe6","#cfd9c4","#e6dcc0"],Vx=["#a6492f","#8f3f2c","#b55a38","#7d7468","#9a4a35"],Hx=["#d8d2c6","#c9cfd6","#e2d5c0","#b9c2cc","#dcc9b6","#cfc7bd","#a9b4c0"];function Oc(i,t,e,n,s,r,o,a,c){let l=[c,.8*c,.5*c],h=(u,f)=>Sn(t,e,u,f);n>0?i.quad(h(s,a),h(s,o),h(r,o),h(r,a),l):i.quad(h(s,o),h(s,a),h(r,a),h(r,o),l)}function Wx(i,t,e,n){let s=5+n()*3.5,r=6+n()*4,o=3+n()*.8,a=n()<.3,c=a?o*1.9:o,l=J(hi(Gx,n));i.box(e,-s/2,s/2,-1.5,c,-r/2,r/2,l),n()<.7?i.gable(e,-s/2-.5,s/2+.5,c,1.5+n()*.9,-r/2-.5,r/2+.5,J(hi(Vx,n)),l):(i.box(e,-s/2-.2,s/2+.2,c,c+.35,-r/2-.2,r/2+.2,Vt(l,.86)),i.box(e,-s/2+.4,-s/2+1.7,c+.35,c+1.5,-.7,.7,J("#23272d")));for(let h=0;h<(a?2:1);h++)for(let u of[1,-1])for(let f of[-r*.27,r*.2])n()<.72&&Oc(t,e,u*(s/2+.03),u,h*o*.95+1,h*o*.95+2.1,f,f+1.1,1)}function Xx(i,t,e,n){let s=11+n()*9,r=13+n()*13,o=3+(n()*n()*18|0),a=o*3.1,c=J(hi(Hx,n));i.box(e,-s/2,s/2,-2,a,-r/2,r/2,c,Vt(c,.8)),i.box(e,-s/2-.25,s/2+.25,a,a+.7,-r/2-.25,r/2+.25,Vt(c,.88)),i.box(e,-1.8,1.8,a+.7,a+3,-2,2,Vt(c,.92)),n()<.4&&i.box(e,-s/2-.4,s/2+.4,0,3,-r/2-.4,r/2+.4,J(hi(["#b5553a","#2f6f8f","#8a6a2f","#5d7a45"],n)));let l=Math.max(3,r/3.4|0),h=Math.max(2,s/3.6|0),u=()=>n()<.62?1:.22;for(let f=0;f<o;f++){let d=f*3.1+1;for(let g of[1,-1])for(let x=0;x<l;x++)if(n()<.78){let p=-r/2+(x+.22)*r/l;Oc(t,e,g*(s/2+.04),g,d,d+1.35,p,p+r/l*.56,u())}for(let g=0;g<h;g++)if(n()<.75){let x=-s/2+(g+.22)*s/h,p=x+s/h*.56,m=u(),v=[m,.8*m,.5*m],E=r/2+.04;t.quad(Sn(e,x,d,E),Sn(e,p,d,E),Sn(e,p,d+1.35,E),Sn(e,x,d+1.35,E),v),t.quad(Sn(e,p,d,-E),Sn(e,x,d,-E),Sn(e,x,d+1.35,-E),Sn(e,p,d+1.35,-E),v)}}}var Nc=(i,t,e,n,s,r,o,a,c)=>{for(let l=0;l<a;l++){let h=l/a*6.2832,u=(l+1)/a*6.2832;i.tri(Sn(t,e+Math.cos(u)*s,r,n+Math.sin(u)*s),Sn(t,e+Math.cos(h)*s,r,n+Math.sin(h)*s),Sn(t,e,o,n),c)}},xu={cow(i,t,e,n){n=J(n||hi(["#efe9dc","#c9a27a","#6a4a34","#e6dccb"],e));let s=Vt(n,.8);i.box(t,-.32,.32,.75,1.4,-.95,.85,n);for(let o of[-.22,.22])for(let a of[-.8,.7])i.box(t,o-.08,o+.08,-.1,.78,a-.08,a+.08,s);let r=e()<.5;i.box(t,-.17,.17,r?.35:1.15,r?.75:1.6,-1.5,-.95,n);for(let o of[-.2,.2])i.box(t,o-.04,o+.04,r?.7:1.58,r?.95:1.85,-1.12,-1.02,s)},camel(i,t,e){let n=J("#b58a55"),s=Vt(n,.8);i.box(t,-.4,.4,1.5,2.3,-1.2,1.1,n),Nc(i,t,0,0,.75,2.2,3.1,6,n);for(let r of[-.28,.28])for(let o of[-1,.9])i.box(t,r-.09,r+.09,-.1,1.6,o-.09,o+.09,s);i.box(t,-.16,.16,1.9,3.1,-1.75,-1.35,n),i.box(t,-.17,.17,2.9,3.25,-2.3,-1.4,n)},rock(i,t,e){let n=.7+e()*2.2;sr(i,t.x,t.y+n*.2,t.z,n*(1+e()*.5),n*.75,Vt(J("#857d6e"),.85+e()*.3),e)},turbine(i,t,e){let n=J("#eef1f3"),s=62;for(let o=0;o<8;o++){let a=o/8*6.2832,c=(o+1)/8*6.2832,l=(h,u,f)=>Sn(t,Math.cos(h)*u,f,Math.sin(h)*u);i.quad(l(a,2,-2),l(a,1.1,s),l(c,1.1,s),l(c,2,-2),n)}i.box(t,-1.3,1.3,s-.4,s+2.2,-3.4,3,n);let r=e()*2;for(let o=0;o<3;o++){let a=r+o*2.0944,c=Math.cos(a),l=Math.sin(a),h=(u,f,d)=>Sn(t,c*u-l*f,s+1+l*u+c*f,d);for(let u of[-3.9,-3.6]){let f=[h(0,-1,u),h(9,-1.6,u),h(29,-.2,u),h(29,.2,u),h(0,1,u)];for(let d=1;d<4;d++)u<-3.7?i.tri(f[0],f[d+1],f[d],n):i.tri(f[0],f[d],f[d+1],n)}}},temple(i,t,e){let n=J(hi(["#f0e6d2","#e8b87a","#efe0c8"],e));i.box(t,-4,4,-1,.8,-5,5,Vt(n,.85)),i.box(t,-2.6,2.6,.8,4,-3.4,3.4,n);for(let s=0;s<6;s++){let r=2.5*(1-s*s*.024);i.box(t,-r,r,4+s*1.3,5.3+s*1.3,-r+.8,r+.8,Vt(n,s%2?.9:1))}i.box(t,-.35,.35,11.8,12.9,.45,1.15,J("#d8a52e")),i.box(t,-.05,.05,12.9,16,.75,.85,J("#8a6a3a")),i.box(t,.05,1.6,14.9,15.9,.78,.82,J("#e8731f"))},gopuram(i,t,e){let n=["#d9a55a","#4f9aa0","#c8604a","#e2c06a","#6a9a5a"];i.box(t,-7,7,-1,4.5,-4.6,4.6,J("#cbb594"));for(let s=0;s<7;s++){let r=6.2-s*.62,o=3.9-s*.36,a=4.5+s*2.3;i.box(t,-r,r,a,a+1.9,-o,o,J(n[s%5])),i.box(t,-r-.25,r+.25,a+1.9,a+2.3,-o-.25,o+.25,J("#efe2c6"))}i.box(t,-2.3,2.3,20.6,22.4,-1.2,1.2,J("#c8604a"));for(let s of[-1.6,-.5,.5,1.6])i.box(t,s-.14,s+.14,22.4,23.6,-.14,.14,J("#e0b23a"))},dome(i,t,e){let n=J("#f6f4ee"),s=(r,o,a)=>Sn(t,r,o,a);i.box(t,-7,7,-1,6,-7,7,n),i.box(t,-7.4,7.4,6,6.6,-7.4,7.4,Vt(n,.93));for(let[r,o,a]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){let c=s(r,6.6+a*.5,o),l=J(a>2?"#e5b73b":"#f6f4ee");sr(i,c[0],c[1]+a*.35,c[2],a,a*.95,l,()=>.53),Nc(i,t,r,o,a*.2,6.6+a*1.5,6.6+a*2.4,5,J("#d8a52e"))}i.box(t,11.9,12.1,-1,19,-.1,.1,J("#e8731f")),i.box(t,12.1,14,17,18.6,-.04,.04,J("#e8731f"))},church(i,t,e){let n=J("#f7f3ea");i.box(t,-4,4,-1,6,-8,8,n),i.gable(t,-4.5,4.5,6,3.2,-8.4,8.4,J("#b4502e"),n),i.box(t,-2,2,-1,12,-10.5,-7.5,n),Nc(i,t,0,-9,2.7,12,17,4,J("#b4502e")),i.box(t,-.1,.1,16.8,19,-9.1,-8.9,n),i.box(t,-.65,.65,17.9,18.1,-9.1,-8.9,n)},taj(i,t){let e=J("#f6f1e7"),n=Vt(e,.9);i.box(t,-48,48,-2,6,-48,48,n),i.box(t,-28,28,6,30,-28,28,e);let s=28.1;for(let[o,a,c]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){let l=c>10&&o?17:6;i.box(t,o-a/2,o+a/2,l,c+6,-s,s,J("#a9a08f")),i.box(t,-s,s,l,c+6,o-a/2,o+a/2,J("#a9a08f"))}let r=(o,a,c,l,h)=>{let u=c*.92,f=l;for(let d=1;d<=8;d++){let g=d/8,x=c*(d<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((g-.25)/.75,2)))*1.04),p=l+c*2*g;for(let m=0;m<h;m++){let v=m/h*6.2832,E=(m+1)/h*6.2832,w=(P,_,S)=>Sn(t,o+Math.cos(P)*_,S,a+Math.sin(P)*_),N=P=>[Math.cos(P)*.8,.5,Math.sin(P)*.8];i.squad(w(v,u,f),w(v,x,p),w(E,x,p),w(E,u,f),N(v),N(v),N(E),N(E),e)}u=x,f=p}Nc(i,t,o,a,c*.06,l+c*1.95,l+c*2.6,5,J("#c79a3a"))};i.box(t,-12,12,30,33,-12,12,e),r(0,0,13,33,20);for(let o of[-18,18])for(let a of[-18,18])r(o,a,5,30,10);for(let o of[-45,45])for(let a of[-45,45]){for(let c=0;c<8;c++){let l=c/8*6.2832,h=(c+1)/8*6.2832,u=(f,d,g)=>Sn(t,o+Math.cos(f)*d,g,a+Math.sin(f)*d);i.quad(u(l,2.6,6),u(l,1.9,44),u(h,1.9,44),u(h,2.6,6),e)}r(o,a,2.4,44,8)}}};function zd(i,t,e){let n=e(),s=J(hi(["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520"],e)),r=J("#15181c"),o=J("#27313d");if(n<.34){let a=J("#e9c21d"),c=J("#2c7a3a");i.box(t,-1.25,1.2,.35,1,-.62,.62,c),i.box(t,-1.2,.75,1,1.72,-.6,.6,a),i.box(t,.72,1.05,1.02,1.6,-.5,.5,o),i.box(t,-1,.5,1.12,1.6,-.62,.62,o);for(let[l,h]of[[-.8,.5],[-.8,-.5],[1,0]])i.box(t,l-.24,l+.24,0,.48,h-.07,h+.07,r)}else if(n<.8){i.box(t,-2,2,.35,.95,-.82,.82,s),i.box(t,-1.35,.95,.95,1.48,-.72,.72,o,s);for(let a of[-1.3,1.3])for(let c of[-.75,.75])i.box(t,a-.32,a+.32,0,.64,c-.1,c+.1,r)}else{i.box(t,-3.4,1.6,.8,2.7,-1.1,1.1,s),i.box(t,1.7,3.2,.6,2.4,-1.05,1.05,J("#d97a1e")),i.box(t,3.2,3.23,1.5,2.2,-.95,.95,o);for(let a of[-2.5,2.4])for(let c of[-.95,.95])i.box(t,a-.48,a+.48,0,.95,c-.14,c+.14,r)}}var ui=["#d8574a","#3f7fb8","#e0a63a","#5a9a5a","#f0ece2","#8a5aa0","#2f3e52","#d47aa0","#4aa7a0"],Si=["#8a5a3a","#a06c48","#6f4730"];function po(i,t,e){let n=.92+e()*.14;i.box(t,-.17,.17,0,.82*n,-.11,.11,J(hi(["#2b3240","#3d3a36","#4a5568","#6a3a4a"],e))),i.box(t,-.23,.23,.8*n,1.42*n,-.14,.14,J(hi(ui,e))),i.box(t,-.11,.11,1.44*n,1.7*n,-.11,.11,J(hi(Si,e)),J("#1c1a1a")),e()<.4&&i.box(t,.3,.62,0,.6,-.16,.16,J(hi(["#2f4a6a","#7a3434","#333333"],e)))}function rr(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Qr(n);return s.colorSpace=Jn,s}var qx=()=>{let i=rr(256,256,t=>{let e=_u(7);t.fillStyle="#8c857c",t.fillRect(0,0,256,256);for(let n=0;n<5200;n++){let s=90+e()*95|0;t.fillStyle=`rgb(${s+8},${s+3},${s-4})`,t.fillRect(e()*256,e()*256,2+e()*3,2+e()*3)}for(let n=0;n<4;n++){let s=n*64+18;t.fillStyle="rgba(30,26,22,.35)",t.fillRect(38,s-2,180,32),t.fillStyle="#bdb8ae",t.fillRect(40,s,176,26),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(40,s,176,4),t.fillStyle="#4c463f";for(let r of[74,170])t.fillRect(r-2,s+6,14,13)}});return i.wrapS=i.wrapT=Xr,i},Yx=(i,t)=>rr(768,128,e=>{e.fillStyle="#d8d0be",e.fillRect(0,0,768,128),e.strokeStyle="#4a4438",e.lineWidth=6,e.strokeRect(8,8,752,112),e.fillStyle="#2b2720",e.textAlign="center",e.textBaseline="middle",ya(e,i.toUpperCase(),384,50,710,58),ya(e,t,384,98,600,32)}),Zx=(i,t)=>rr(512,160,e=>{e.fillStyle="#f7c81e",e.fillRect(0,0,512,160),e.strokeStyle="#15130c",e.lineWidth=7,e.strokeRect(9,9,494,142),e.fillStyle="#15130c",e.textAlign="center",e.textBaseline="middle";let n=(s,r,o)=>{do e.font=`700 ${o}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`,o-=2;while(e.measureText(s).width>464&&o>16);e.fillText(s,256,r)};t&&t!==i?(n(t,52,52),n(i.toUpperCase(),112,44)):n(i.toUpperCase(),82,56)}),Jx=()=>{let i=rr(64,64,t=>{let e=t.createLinearGradient(0,0,0,64);for(let[n,s]of[[0,"#4d86c9"],[.38,"#a9cbe8"],[.49,"#f4f8fb"],[.52,"#b9b49a"],[.62,"#77745c"],[1,"#3d3c34"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,64,64)});return i.mapping=oo,i},Vd='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif',ya=(i,t,e,n,s,r)=>{do i.font=`700 ${r}px ${Vd}`,r-=2;while(i.measureText(t).width>s&&r>12);i.fillText(t,e,n)},$x=(i,t)=>rr(448,128,e=>{e.fillStyle="#0a0c0f",e.fillRect(0,0,448,128),e.fillStyle="#ffab2e",e.textAlign="center",e.textBaseline="middle",t&&t!==i?(ya(e,t,224,40,420,52),ya(e,i.toUpperCase(),224,94,420,46)):ya(e,i.toUpperCase(),224,66,420,60)}),Kx=(i,t)=>rr(1024,64,e=>{e.fillStyle=i,e.textAlign="center",e.textBaseline="middle",e.font=`700 46px ${Vd}`,e.fillText(t||"\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924   VANDE BHARAT",512,34,1e3)}),jx=()=>rr(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),Qx=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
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
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`,t_='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',e_='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',n_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',i_=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function NM(i){let t=i.get(),e=i.q,n=document.createElement("div");n.className="r3",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","3D ride: "+t.name),n.innerHTML=`<style>${Qx}</style><canvas tabindex="0" role="img" aria-label="3D view of the train. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${i_(t.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${["Chase","Front","Side","Aerial","Orbit"].map((F,M)=>`<button type="button" data-c="${M}" aria-pressed="${!M}">${F}</button>`).join("")}</div></div>
   <div class="r3-h" aria-hidden="true">${e.phone?"Tap":"Click"} again to show the controls</div>
   <div class="r3-l" role="status">Building the line\u2026</div>`,document.body.appendChild(n);let s=F=>n.querySelector(F),r=s("canvas"),o;try{o=new Tc({canvas:r,antialias:!e.saver,powerPreference:e.saver?"low-power":"default"})}catch(F){throw n.remove(),F}let a=i.hsr||null,c=i.metro||a?10.4:0,l=i.metro?62:130,h=i.unit?Nx(i.unit):null;h&&(h.c=i.unit.c);let u=e.saver?.35:e.phone?.65:1,f=e.saver?720:1200,d=e.saver?360:600;wx(a&&a.nose,a&&!a.semi,a&&a.dd),o.outputColorSpace=Jn,o.shadowMap.enabled=!e.saver,o.shadowMap.type=pr;let g=new Go,x=new Qn(50,1,.3,4200);g.fog=new ko("#bcd3e6",220,e.saver?680:1080);let p=new jo("#dcebff","#8b8468",1.5),m=new ia("#fff2dc",2.6),v=new ea("#fff3d6",0,220,.27,1,1);if(g.add(p,m,m.target,v,v.target),!e.saver){let F=e.phone?1024:2048;m.castShadow=!0,m.shadow.mapSize.set(F,F),m.shadow.bias=-6e-4,m.shadow.normalBias=.06,m.shadow.camera.near=10,m.shadow.camera.far=700}let E={top:{value:new ke},hor:{value:new ke},sunC:{value:new ke},sd:{value:new Mt(0,1,0)},md:{value:new Mt(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}},w=new xn(new $o(3800,32,20),new Ni({uniforms:E,side:$n,depthWrite:!1,fog:!1,defines:e.saver?{}:{CL:1},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));w.renderOrder=-10,w.frustumCulled=!1,g.add(w);let N=(()=>{let F=_u(11),M=[];for(let B=0;B<900;B++){let Ht=F()*6.2832,Ot=.06+F()*.94,Zt=Math.sqrt(1-Ot*Ot);M.push(Math.cos(Ht)*Zt*3600,Ot*3600,Math.sin(Ht)*Zt*3600)}let O=new Dn;O.setAttribute("position",new an(M,3));let et=new jr(O,new dr({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));return et.renderOrder=-9,et.frustumCulled=!1,et})();g.add(N);let P=(()=>{let F=new Dn,M=180,O=[],et=[];for(let Ht=0;Ht<=M;Ht++){let Ot=Ht/M*6.2832;if(O.push(Math.sin(Ot)*1500,-1,Math.cos(Ot)*1500,Math.sin(Ot)*1500,.2+ho(Math.cos(Ot)*5+20,Math.sin(Ot)*5+20),Math.cos(Ot)*1500),Ht<M){let Zt=Ht*2;et.push(Zt,Zt+1,Zt+2,Zt+1,Zt+3,Zt+2)}}F.setAttribute("position",new an(O,3)),F.setIndex(et);let B=new xn(F,new ei({color:"#88aaaa",fog:!1,side:mi,depthWrite:!1}));return B.frustumCulled=!1,B.renderOrder=-8,B})(),_=(()=>{let F=P.geometry.attributes.position.array,M=[],O=[],et=180;for(let Ot=0;Ot<=et;Ot++){let Zt=F[Ot*6],ft=F[Ot*6+2],he=F[Ot*6+4],Wt=.6+.07*Ls(Ot*1.3,5);if(M.push(Zt*.999,Math.min(he,Wt),ft*.999,Zt*.999,Math.max(he,Wt*0+Math.min(he,Wt)),ft*.999),Ot<et){let oe=Ot*2;O.push(oe,oe+1,oe+2,oe+1,oe+3,oe+2)}}let B=new Dn;B.setAttribute("position",new an(M,3)),B.setIndex(O);let Ht=new xn(B,new ei({color:"#ffffff",fog:!1,side:mi,depthWrite:!1}));return Ht.frustumCulled=!1,Ht.renderOrder=-7,Ht.visible=!1,Ht})();g.add(P,_);let S=qx(),it=jx(),W=new rs({vertexColors:!0}),Z=new ei({vertexColors:!0}),nt=new rs({map:S}),tt=new Kr({color:"#3a4048"}),y=new Ys({vertexColors:!0,roughness:.42,metalness:.08}),I=new ei({vertexColors:!0,transparent:!0,blending:js,depthWrite:!1,fog:!1}),k=new Ys({vertexColors:!0,roughness:.07,metalness:.35}),C=new ei({color:"#ffffff"}),G=new ei({color:"#4a1a1c"}),T=new dr({map:it,color:"#ffe3a8",size:5,transparent:!0,blending:js,depthWrite:!1}),z=new ei({color:"#ffca7a",transparent:!0,opacity:0,blending:js,depthWrite:!1}),V=new ei({color:"#ffffff"}),ht=new ei({vertexColors:!0,side:mi}),Ct=new ei({color:"#ff3333"}),j=[];if(S.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),!e.saver){let F=Jx();y.envMap=k.envMap=F,y.roughness=.34}let Rt="",wt="",mt=1e3,St=[],Y=[],xt=[],L=[],R=[],X=[],Q=0;function bt(){wt=t.key,de=-1,ut={i:-1,ti:-1e3,T:0},mt=1e3*Math.min(1,(a?320:150)/(t.tot/Math.max(.01,t.Lh||1))),St=t.st.map(O=>({s:O[2]*mt,en:O[0],mr:O[1]})),Y=t.rg.map(O=>[O[0]*mt,us[Mx[O[1]]||O[1]]||us.plains]);let F=O=>St.reduce((et,B)=>Math.abs(B.s-O)<Math.abs(et-O)?B.s:et,-1e9),M=O=>{let et=F((O[0]+O[1])/2);return et<O[0]+(O[1]-O[0])/2?O[0]=Math.max(O[0],et+l+190):O[1]=Math.min(O[1],et-l-190),O};L=(t.tn||[]).map(O=>{let et=(O[0]+O[1])/2*mt,B=Math.max(170,(O[1]-O[0])*mt);return M([et-B/2,et+B/2,O[2],O[1]-O[0]])}).filter(O=>O[1]-O[0]>120),xt=(t.br||[]).filter(O=>!c||O[2]).map(O=>{let et=O[3]||"",B=et&&et!=="Chenab Bridge",Ht=O[2]?et?B?"v":"a":"r":"m",Ot=Ht==="m"?ln(O[1]*2e3,24,60):B?O[1]*2e3:ln(O[1]*1e3,160,900);return M([O[0]*mt-Ot/2,O[0]*mt+Ot/2,{m:5,r:15,v:et==="Panval viaduct"?60:38,a:130}[Ht],Ht,et,Ht==="m"?14:Ht==="r"?70:Ht==="v"?90:220])}).filter(O=>O[1]-O[0]>20&&!L.some(et=>et[1]>O[0]-O[5]-30&&et[0]<O[1]+O[5]+30)).sort((O,et)=>O[0]-et[0]),R=(t.gt||[]).map(O=>O*mt).filter(O=>Math.abs(F(O)-O)>l+120&&!L.some(et=>O>et[0]-90&&O<et[1]+90)&&!xt.some(et=>O>et[0]-et[5]-30&&O<et[1]+et[5]+30)),t.rg.forEach((O,et)=>{let B=O[0]*mt,Ht=(et+1<t.rg.length?t.rg[et+1][0]:t.tot)*mt;if(!(Ht-B<500)){if(O[1]==="subsea"){let Ot=M([B+150,Ht-150,"Undersea tunnel",(Ht-B)/mt]);Ot[1]-Ot[0]>200&&L.push(Ot)}else if(O[1]==="ocean"){let Ot=M([B+120,Ht-120,15,"o","Sea bridge",90]);Ot[1]-Ot[0]>200&&(xt=xt.filter(Zt=>Zt[1]<Ot[0]-160||Zt[0]>Ot[1]+160),xt.push(Ot),R=R.filter(Zt=>Zt<Ot[0]-150||Zt>Ot[1]+150))}}}),L=L.filter(O=>!xt.some(et=>et[3]==="o"&&O[1]>et[0]-140&&O[0]<et[1]+140)),X=[],gt=null,t.st.forEach((O,et)=>{O[0]==="Agra"&&X.push([O[2]*mt+700,-330,"taj"],[O[2]*mt-900,-330,"taj"])}),Q=dn(t.st.length,Math.round(t.tot*10))*1e6|0;{let O=t.st[t.st.length-1];C.map&&C.map.dispose(),C.map=$x(O[0],O[1]),C.needsUpdate=!0}s("[data-tk]").innerHTML=t.st.slice(1,-1).map(O=>`<u style="left:${(O[2]/t.tot*100).toFixed(2)}%"></u>`).join(""),Rt=t.st[0][0]+" \u2192 "+t.st[t.st.length-1][0],s("[data-rt]").textContent=Rt}let lt=F=>{let M=0;for(;M<Y.length-1&&Y[M+1][0]<=F;)M++;let O=Y[M][1],et=Y[M+1],B=Y[M-1],Ht=280;return et&&et[0]-F<Ht?[O,et[1],.5*(1-(et[0]-F)/Ht)]:B&&F-Y[M][0]<Ht?[O,B[1],.5*(1-(F-Y[M][0])/Ht)]:[O,O,0]},rt=(F,M)=>Pt(F[0][M],F[1][M],F[2]),gt=null,st=[],dt=[],Ut=[],at=F=>{let M=Math.floor(F/100);if(M!==gt){gt=M;let O=M*100-240,et=O+580;st=L.filter(B=>B[1]>O&&B[0]<et),dt=xt.filter(B=>B[1]+B[5]>O&&B[0]-B[5]<et),Ut=R.filter(B=>B>O&&B<et)}},pt=F=>{at(F);let M=0;for(let O of dt)M=Math.max(M,_n(O[0]-O[5],O[0]+O[5]*.12,F)*(1-_n(O[1]-O[5]*.12,O[1]+O[5],F)));return M},D=(F,M=0)=>{for(let O of L)if(F>O[0]-M&&F<O[1]+M)return O;return null},jt=(F,M)=>{let O=1-Math.abs(2*Ls(F,M)-1),et=1-Math.abs(2*Ls(F*2.1+9,M*2.1+4)-1);return Math.pow(O*.68+et*.32,1.6)};function Qt(F,M,O){O=O||lt(F),at(F);let et=Math.abs(M),B=rt(O,"r"),Ht=rt(O,"l"),Ot=rt(O,"sea"),Zt=rt(O,"mt"),ft=rt(O,"tc"),he=rt(O,"lag"),Wt=-.9-c;if(M>13?Wt+=_n(13,B>40?190:130,M)*B*(.25+1.1*ho(F/210,M/170+3)):M<-31&&(Wt+=_n(31,Ht<0?170:150,et)*Ht*(.25+1.1*ho(F/230+40,M/180))),et>330&&(Wt+=_n(330,820,et)*rt(O,"far")*ho(F/420+9,M/400)*(M>0?1-Ot:1)),Zt&&et>95&&(Wt+=_n(95,560,et)*Zt*jt(F/560+(M<0?31:0),M/430+(M<0?17:0))*(M>0?1-Ot:1)),ft&&Wt>12){let oe=Wt/42,pe=Math.floor(oe);Wt=Pt(Wt,(pe+_n(.45,.95,oe-pe))*42,ft)}if(Ot&&M>32&&(Wt=Pt(Wt,-6-c,_n(34,60+14*Ls(F/70,5),M)*Ot)),he&&M<-36&&(Wt=Pt(Wt,-4.5-c,_n(38,52+10*Ls(F/60,8),et)*(1-_n(150,175+30*Ls(F/90,3),et))*he)),!(Ot>.3&&M>30))for(let oe of Ut){let pe=(1-_n(7,34,Math.abs(F-oe)))*(1-_n(70,170,et));pe&&(Wt=Pt(Wt,-.9-c,pe))}if(dt.length){let oe=pt(F);if(oe){let pe=15,ge=0;for(let be of dt)F>be[0]-be[5]&&F<be[1]+be[5]&&(pe=be[2],ge=be[3]==="o");Wt=Pt(Wt,-pe+(et>300&&!ge?6:0)+(pe>20?et*.12*(.4+ho(F/90,M/90)):0),oe)}}for(let oe of st){let pe=Math.max(oe[0]-F,F-oe[1]);if(pe>130)continue;let ge=1-.55*_n(60,330,et),be=pe<=0?17+Math.min(70,-pe*.3)*(.45+ho(F/90,M/90)):17,Re=pe<=0?1:1-_n(0,130,pe),Be=Pt(Wt,Math.max(Wt,be*ge),Re);Wt=pe<=0?Be:M<-6.4?Pt(Wt,Be,ln((-6.4-M)/7.6)):M>11.2?Pt(Wt,Be,ln((M-11.2)/6.8)):Wt}return Wt}let Jt=new Map;function K(F,M,O,et){let B=_a(M),Ht=Math.hypot(1,B);return[yr(M)-F.cx+O/Ht,et,-(M-F.s0)+O*B/Ht]}function ne(F,M,O,et,B=0){let Ht=K(F,M,O,et),Ot=Math.atan2(_a(M),1)+B;return{x:Ht[0],y:Ht[1],z:Ht[2],rx:Math.cos(Ot),rz:Math.sin(Ot)}}function Et(F,M,O,et,B,Ht,Ot,Zt=15){let ft=Math.max(1,Math.ceil((et-O)/Zt));for(let he=0;he<ft;he++){let Wt=Pt(O,et,he/ft),oe=Pt(O,et,(he+1)/ft);F.quad(K(M,oe,...B),K(M,oe,...Ht),K(M,Wt,...Ht),K(M,Wt,...B),Ot)}}let Ae=J("#8d959e");function U(F){let M={i:F,s0:F*In,cx:yr(F*In),g:new ti,own:[]},O=M.s0,et=O+In,B=new Oe,Ht=new Oe,Ot=[],Zt=[],ft=_u(Q+F*7919),he=lt(O+In/2),Wt=ft()<he[2]?he[1]:he[0],oe=St.filter(H=>H.s+l+60>O&&H.s-l-60<et),pe=H=>(M.own.push(H),H),ge=J("#e2cf9c"),be=J("#7d7866"),Re=J("#6b5f52"),Be=J("#f3f7fb"),hn=J("#8d8560"),Ln=[];for(let H=0;H<=ii;H++)Ln.push(O+In*H/ii);let yo=L.filter(H=>H[1]>O-40&&H[0]<et+40);for(let H of yo)for(let Gt of[H[0],H[1]])Gt>O+.1&&Gt<et-.1&&Ln.push(Gt-.002,Gt+.002);Ln.sort((H,Gt)=>H-Gt);let $i=Ln.map(H=>{let Gt=lt(H);return uo.map(Bt=>K(M,H,Bt,Qt(H,Bt,Gt)))});for(let H=0;H<Ln.length-1;H++){if(Ln[H+1]-Ln[H]<.01)continue;let Gt=(Ln[H]+Ln[H+1])/2,Bt=Ln[H+1]-Ln[H],ee=Math.min(ii-1,Math.floor((Gt-O)/In*ii)),_e=lt(Gt),ve=pt(Gt),vt=ve>.15&&dt.some(ct=>ct[2]>20&&Gt>ct[0]-ct[5]&&Gt<ct[1]+ct[5]),Nt=rt(_e,"sea"),$t=rt(_e,"lag");for(let ct=0;ct<uo.length-1;ct++){let ae=(uo[ct]+uo[ct+1])/2,Kt=$i[H][ct],Ee=$i[H][ct+1],Fe=$i[H+1][ct+1],se=$i[H+1][ct],Xt=dn(F*ii+ee,ct+50)<_e[2]?_e[1]:_e[0],ie=Xt.fld&&Math.abs(ae)>28&&dn(Math.floor(Gt/45),ct*3+1)<Xt.fld?dn(Math.floor(Gt/60),ct+9):dn(F*ii+ee,ct),ye=(Kt[1]+Ee[1]+Fe[1]+se[1])/4,Pe=Math.max(Math.abs(Kt[1]-Ee[1])/(uo[ct+1]-uo[ct]),Math.abs(Kt[1]-se[1])/Bt),Ve=Vt(J(Xt.g[ie*Xt.g.length|0]),.93+dn(F*ii+ee,ct+7)*.14);(!Xt.fld||Xt.mt>300)&&(Ve=Hn(Ve,J(Xt.g[0]),.82)),Nt>.5&&ae>28&&ye<-1.3-c?Ve=Vt(ge,.95+dn(ee,ct)*.08):$t>.5&&ae<-30&&ye<-2-c||ve>.15&&!vt?Ve=hn:Pe>.95?Ve=Hn(Xt.mt>200||Xt.tc?Re:be,Ve,.15+dn(ee+F*ii,ct)*.35):ae>-14&&ae<18&&ye<2&&(Ve=Vt(Ve,.9)),Xt.sn&&ye>Xt.sn*(.8+.4*dn(F*ii+ee,ct+3))&&(Ve=Pe>1.3?Hn(Ve,Be,.45):Vt(Be,.93+dn(ee,ct)*.07)),B.up(Kt,Ee,Fe,se,Ve)}}if(rt(he,"sea")>.05){for(let H=0;H<ii;H++)for(let[Gt,Bt]of[[38,80],[80,200],[200,420],[420,900]]){let ee=O+In*H/ii,_e=ee+In/ii;B.up(K(M,ee,Gt,-2.5-c),K(M,ee,Bt,-2.5-c),K(M,_e,Bt,-2.5-c),K(M,_e,Gt,-2.5-c),Vt(J(Gt<50?"#58b3b4":Gt<120?"#2f93a8":"#1f7596"),.94+dn(F*ii+H,Gt)*.13))}if(ft()<.45){let H=ne(M,O+ft()*In,170+ft()*260,-2.5-c,ft()*6),Gt=[Sn(H,0,1.2,-2.5),Sn(H,0,1.2,3),Sn(H,0,8,0)],Bt=J("#f5f0e4");B.box(H,-1.1,1.1,0,1,-4,4,J(hi(["#b8433a","#2f5f8f","#e0a63a"],ft))),B.tri(Gt[0],Gt[1],Gt[2],Bt),B.tri(Gt[1],Gt[0],Gt[2],Bt)}}if(rt(he,"vr")&&(F%7+7)%7===3){let H=ne(M,O+40,330,-2.5-c),Gt=J("#6e6157");for(let ee=0;ee<7;ee++){let _e=Sn(H,(ft()-.5)*70,0,(ft()-.5)*60);sr(B,_e[0],_e[1],_e[2],16+ft()*12,6+ft()*4,Gt,ft)}xu.temple(B,{...H,y:H.y+7},ft);let Bt={...Sn(H,30,0,10)};B.box(H,24,34,0,14,-5,5,J("#9a8f82")),B.box(H,27,31,14,38,-2,2,J("#8e8070"));{let ee=Sn(H,29,40,0);sr(B,...ee,2.2,2.6,J("#8e8070"),ft)}}if(rt(he,"lag")>.05){for(let H=0;H<ii;H+=2){let Gt=O+In*H/ii,Bt=Gt+In/ii*2;B.up(K(M,Gt,-230,-2.1-c),K(M,Gt,-34,-2.1-c),K(M,Bt,-34,-2.1-c),K(M,Bt,-230,-2.1-c),Vt(J("#5d9a96"),.94+dn(F,H)*.12))}if(ft()<.35){let H=ne(M,O+ft()*In,-80-ft()*50,-2.1-c,ft()*.6),Gt=J("#8a6a45");B.box(H,-2,2,0,1,-8,8,J("#4a3524")),B.box(H,-1.7,1.7,1,2.6,-5.5,6,Gt),B.gable(H,-2.1,2.1,2.6,1,-6,6.5,J("#b08d5c"),Gt)}}for(let H of xt){let Gt=H[5],Bt=H[2],ee=H[3],_e=Math.max(H[0]-Gt,O),ve=Math.min(H[1]+Gt,et);if(ve<=_e)continue;if(Bt<20)for(let[Kt,Ee]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])B.up(K(M,_e,Kt,-Bt*.8),K(M,_e,Ee,-Bt*.8),K(M,ve,Ee,-Bt*.8),K(M,ve,Kt,-Bt*.8),Vt(J("#3f86a0"),.95+dn(F,Kt)*.1));else{let Kt=(H[0]+H[1])/2,Ee=Math.min(16,(H[1]-H[0])*.16);for(let Fe=0;Fe<2;Fe++){let se=Math.max(_e,Kt-Ee+Fe*Ee),Xt=Math.min(ve,Kt+Fe*Ee);if(Xt>se)for(let[ie,ye]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])B.up(K(M,se,ie,-Bt+Math.max(Math.abs(ie),0)*.11+1.4),K(M,se,ye,-Bt+Math.abs(ye)*.11+1.4),K(M,Xt,ye,-Bt+Math.abs(ye)*.11+1.4),K(M,Xt,ie,-Bt+Math.abs(ie)*.11+1.4),Vt(J("#6fa9b4"),.95+Fe*.06))}}if(c)continue;let vt=ee==="m"?4:30,Nt=Math.max(H[0]-vt,O),$t=Math.min(H[1]+vt,et),ct=J(ee==="a"?"#8f9aa4":"#6f7c8a"),ae=J("#bdb6a8");if(!($t<=Nt))if(ee==="v"){let Kt=(Ee,Fe,se,Xt,ie)=>{Et(B,M,Nt,$t,[Fe,se],[Fe,Xt],ie),Et(B,M,Nt,$t,[Ee,Xt],[Ee,se],ie),Et(B,M,Nt,$t,[Fe,Xt],[Ee,Xt],Vt(ie,1.08))};if(Kt(-3.6,-3.3,-1.1,.5,ae),Kt(8,8.3,-1.1,.5,ae),Et(B,M,Nt,$t,[8,-.95],[-3.3,-.95],Vt(ae,.8)),H[2]>50){Et(B,M,Nt,$t,[8.3,-3.4],[8.3,-1.1],ae),Et(B,M,Nt,$t,[-3.6,-1.1],[-3.6,-3.4],ae),Et(B,M,Nt,$t,[-3.6,-3.4],[8.3,-3.4],Vt(ae,.7));for(let Ee=Math.ceil((Nt-H[0])/40)*40+H[0];Ee<$t;Ee+=40){let Fe=Qt(Ee,2,0);if(Fe>-6)continue;let se=ne(M,Ee,2.35,0);for(let Xt=0;Xt<4;Xt++){let ie=Pt(Fe-2,-3.4,Xt/4),ye=Pt(Fe-2,-3.4,(Xt+1)/4),Pe=3.6-Xt*.45;B.box(se,-Pe,Pe,ie,ye,-Pe*.55,Pe*.55,ae)}}}else for(let se=Math.floor((Nt-H[0])/16)*16+H[0];se<$t;se+=16)for(let Xt=0;Xt<8;Xt++){let ie=se+16*Xt/8,ye=se+16*(Xt+1)/8;if(ie<Nt-.01||ie>=$t)continue;let Pe=Mn=>{let oi=ln((Mn*16-8)/6.4,-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-oi*oi))},Ve=Math.min(Qt(ie,0),Qt(ye,0))-2,Xe=Xt===0||Xt===7,Qe=Xe?Math.min(Ve,-4):Pe(Xt/8),Ne=Xe?Math.min(Ve,-4):Pe((Xt+1)/8),sn=Vt(J("#8d7f6d"),.92+dn(Math.round(ie),Xt)*.14);if(B.quad(K(M,ie,8.3,Qe),K(M,ye,8.3,Ne),K(M,ye,8.3,-1.1),K(M,ie,8.3,-1.1),sn),B.quad(K(M,ye,-3.6,Ne),K(M,ie,-3.6,Qe),K(M,ie,-3.6,-1.1),K(M,ye,-3.6,-1.1),sn),!Xe)B.quad(K(M,ie,-3.6,Qe),K(M,ye,-3.6,Ne),K(M,ye,8.3,Ne),K(M,ie,8.3,Qe),Vt(sn,.75));else{let Mn=Xt?ie:ye,oi=Xt?1:-1,gn=[K(M,Mn,-3.6,Ve),K(M,Mn,8.3,Ve),K(M,Mn,8.3,Pe(Xt?Xt/8:1/8)),K(M,Mn,-3.6,Pe(Xt?Xt/8:1/8))];B.quad(...Xt?gn:gn.reverse(),Vt(sn,.8))}}}else{for(let Kt of[0,4.7])Et(B,M,Nt,$t,[Kt+2,-2.6],[Kt+2,-.3],ct),Et(B,M,Nt,$t,[Kt-2,-.3],[Kt-2,-2.6],ct),Et(B,M,Nt,$t,[Kt-2,-2.6],[Kt+2,-2.6],ct);for(let Kt of[-2.6,7.3])Et(B,M,Nt,$t,[Kt+.06,.75],[Kt-.06,.75],J("#c7ced6")),Et(B,M,Nt,$t,[Kt+.05,.65],[Kt+.05,.75],ct),Et(B,M,Nt,$t,[Kt-.05,.75],[Kt-.05,.65],ct);if(ee==="m")for(let Kt of[H[0]+1,(H[0]+H[1])/2,H[1]-1])Kt>=O&&Kt<et&&B.box(ne(M,Kt,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,J("#b9b2a4"));else if(ee==="r"||ee==="o")for(let Kt=Math.ceil(Nt/30)*30;Kt<$t;Kt+=30)B.box(ne(M,Kt,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,J("#b9b2a4"));else{let Kt=(H[0]+H[1])/2,Ee=(H[1]-H[0])*.36,Fe=se=>-4-(Bt-26)*Math.pow(Math.min(1,Math.abs(se-Kt)/Ee),2);for(let se=Math.max(O,Math.ceil((Kt-Ee)/10)*10);se<Math.min(et,Kt+Ee);se+=10)for(let Xt of[-3,7.7]){let ie=Math.min(se+10,Kt+Ee),ye=K(M,se,Xt,Fe(se)),Pe=K(M,ie,Xt,Fe(ie)),Ve=1.6,Xe=Mn=>[Mn[0],Mn[1]+Ve,Mn[2]],Qe=Mn=>[Mn[0],Mn[1]-Ve,Mn[2]],Ne=.9,sn=(Mn,oi)=>[Mn[0]+oi,Mn[1],Mn[2]];B.quad(sn(Qe(ye),Ne),sn(Qe(Pe),Ne),sn(Xe(Pe),Ne),sn(Xe(ye),Ne),ct),B.quad(sn(Qe(Pe),-Ne),sn(Qe(ye),-Ne),sn(Xe(ye),-Ne),sn(Xe(Pe),-Ne),ct),B.up(sn(Xe(ye),-Ne),sn(Xe(ye),Ne),sn(Xe(Pe),Ne),sn(Xe(Pe),-Ne),Vt(ct,1.1)),B.quad(sn(Qe(ye),-Ne),sn(Qe(Pe),-Ne),sn(Qe(Pe),Ne),sn(Qe(ye),Ne),Vt(ct,.7))}for(let se=Math.ceil(Nt/30)*30;se<$t;se+=30){let Xt=Math.abs(se-Kt)<Ee,ie=Xt?Fe(se):Qt(se,2,0)-2;if(ie<-3.5)for(let ye of[-3,7.7])B.box(ne(M,se,ye,0),-.7,.7,ie,-2.6,-.7,.7,ct);Xt&&ie<-6&&B.box(ne(M,se,2.35,0),-5.3,5.3,ie-.5,ie+.5,-.5,.5,ct)}}if(ee==="r"&&H[1]-H[0]>=160){let Kt=H[0]-5,Ee=H[1]+5,Fe=Math.max(Kt,O),se=Math.min(Ee,et),Xt=q?9.4:8.6;if(se>Fe)for(let ie of[-2.9,7.6])Et(B,M,Fe,se,[ie+.2,Xt],[ie-.2,Xt],ct),Et(B,M,Fe,se,[ie+.2,Xt-.45],[ie+.2,Xt],ct),Et(B,M,Fe,se,[ie-.2,Xt],[ie-.2,Xt-.45],ct),Et(B,M,Fe,se,[ie-.2,Xt-.45],[ie+.2,Xt-.45],ct);for(let ie=Kt,ye=0;ie<=Ee+.1;ie+=10,ye++)if(!(ie<O||ie>=et)){for(let Pe of[-2.9,7.6])if(B.box(ne(M,ie,Pe,0),-.14,.14,-.6,Xt,-.16,.16,ct),ie+10<=Ee+.1)for(let Ve of[1,-1]){let Xe=ye%2?[-.3,Xt-.2]:[Xt-.2,-.3],Qe=K(M,ie,Pe,Xe[0]),Ne=K(M,ie+10,Pe,Xe[1]),sn=.17,Mn=[[Qe[0],Qe[1]-sn,Qe[2]],[Ne[0],Ne[1]-sn,Ne[2]],[Ne[0],Ne[1]+sn,Ne[2]],[Qe[0],Qe[1]+sn,Qe[2]]];B.quad(...Ve>0?Mn:Mn.reverse(),ct)}B.box(ne(M,ie,2.35,0),-5.2,5.2,Xt-.5,Xt-.1,-.12,.12,ct)}}else if(ee==="m")for(let Kt=Math.ceil(Nt/5)*5;Kt<$t;Kt+=5)for(let Ee of[-2.6,7.3])B.box(ne(M,Kt,Ee,0),-.05,.05,-.4,.75,-.05,.05,ct)}}for(let H of yo){let Gt=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let ve=1;ve<10;ve++){let vt=Math.PI*(1-ve/10);Gt.push([2.35+5.85*Math.cos(vt),3.8+5*Math.sin(vt)])}Gt.push([8.2,3.8],[8.2,1.4],[8.2,-1]);let Bt=Math.max(H[0],O),ee=Math.min(H[1],et),_e=new Oe;if(ee>Bt){let ve=Math.max(1,Math.ceil((ee-Bt)/6));for(let vt=0;vt<ve;vt++){let Nt=Pt(Bt,ee,vt/ve),$t=Pt(Bt,ee,(vt+1)/ve),ct=(Nt+$t)/2,ae=Math.abs((ct%24+24)%24-12)/12,Kt=Math.min(ct-H[0],H[1]-ct),Ee=Math.max(0,1-Kt/40);for(let Fe=0;Fe<Gt.length-1;Fe++){let se=Gt[Fe],Xt=Gt[Fe+1],ie=1-Math.abs((se[1]+Xt[1])/2-4.4)/6,ye=.16+.5*(1-ae)*Math.max(.25,ie)+Ee*.3;_e.quad(K(M,Nt,...se),K(M,Nt,...Xt),K(M,$t,...Xt),K(M,$t,...se),Vt(Hn([.62,.55,.44],[.75,.8,.85],Ee),ye*(.94+.1*dn(Math.round(ct),Fe))))}_e.up(K(M,Nt,-3.5,-.9),K(M,Nt,8.2,-.9),K(M,$t,8.2,-.9),K(M,$t,-3.5,-.9),Vt([.4,.36,.3],.3+.4*(1-ae)+Ee*.4))}for(let[vt,Nt]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]])(vt<0?1:-1)>0?Et(_e,M,Bt,ee,[vt,Nt+.1],[vt,Nt],[.05,.05,.06]):Et(_e,M,Bt,ee,[vt,Nt],[vt,Nt+.1],[.05,.05,.06]);for(let vt=Math.ceil(Bt/24)*24;vt<ee;vt+=24)for(let[Nt,$t]of[[-3.4,.14],[7.96,.14]])_e.box(ne(M,vt,Nt,0),0,$t,4.3,4.5,-.7,.7,[1,.9,.66]);M.g.add(new xn(pe(_e.geo()),ht))}for(let[ve,vt]of[[H[0],-1],[H[1],1]]){if(ve<O||ve>=et)continue;let Nt=se=>Vt(J("#a2988a"),.9+dn(se,3)*.2),$t=ve+vt*.35,ct=(se,Xt,ie=$t)=>K(M,ie,se,Xt),ae=(se,Xt)=>B.quad(...vt<0?se:[...se].reverse(),Xt),Kt=12.2;for(let se=0;se<Gt.length-1;se++){let Xt=Gt[se],ie=Gt[se+1];Math.abs(Xt[0]-ie[0])>.01&&ae([ct(...Xt),ct(...ie),ct(ie[0],Kt),ct(Xt[0],Kt)].map((Xe,Qe)=>Xe),Nt(se));let ye=Xe=>{let Qe=Xe[0]-2.35,Ne=Math.max(0,Xe[1]-3.8),sn=Math.hypot(Qe,Ne)||1;return[Xe[0]+Qe/sn*.9,Xe[1]+Ne/sn*.9]},Pe=ve+vt*.6;ae([ct(...Xt,Pe),ct(...ie,Pe),ct(...ye(ie),Pe),ct(...ye(Xt),Pe)],Vt(J("#c9c0b0"),se%2?1:.9));let Ve=[ct(...Xt,ve),ct(...ie,ve),ct(...ie,Pe),ct(...Xt,Pe)];B.quad(...vt<0?Ve:Ve.reverse(),Vt(J("#8d8474"),.8))}if(c)for(let se=0;se<7;se++)for(let Xt=0;Xt<6;Xt++){let ie=Pt(-14.5,18.5,Xt/6),ye=Pt(-14.5,18.5,(Xt+1)/6),Pe=Pt(-2-c,-1.2,se/7),Ve=Pt(-2-c,-1.2,(se+1)/7);ae([ct(ie,Pe),ct(ye,Pe),ct(ye,Ve),ct(ie,Ve)],Nt(Xt*5+se*3))}for(let[se,Xt]of[[-14.5,-3.5],[8.2,18.5]])for(let ie=-1.2;ie<Kt;ie+=1.675)for(let ye=0;ye<4;ye++)ae([ct(Pt(se,Xt,ye/4),ie),ct(Pt(se,Xt,(ye+1)/4),ie),ct(Pt(se,Xt,(ye+1)/4),ie+1.675),ct(Pt(se,Xt,ye/4),ie+1.675)],Nt(ye*7+Math.round(ie*9)));let Ee=ne(M,ve,2.35,0),Fe=vt<0?[-.4,.9]:[-.9,.4];if(B.box(Ee,-17.2,16.6,Kt,Kt+.8,...vt<0?[-.6,.9]:[-.9,.6],J("#bdb4a4")),B.box(Ee,-14,14,Kt+.8,Kt+2.6,...vt<0?[-.1,.9]:[-.9,.1],J("#9a9082")),ae([ct(-14.5,Kt+.7),ct(18.5,Kt+.7),ct(18.5,18),ct(-14.5,18)].map((se,Xt)=>se),Re),H[2]){let se=pe(Yx(H[2],H[3]>=1?H[3].toFixed(1)+" km":Math.round(H[3]*1e3/10)*10+" m")),Xt=pe(new rs({map:se,emissive:"#ffffff",emissiveMap:se,emissiveIntensity:0})),ie=pe(new Di(9,1.5)),ye=new xn(ie,Xt),Pe=K(M,ve+vt*.72,2.35,10.95);j.push(Xt),ye.position.set(...Pe),ye.rotation.y=-Math.atan2(Ee.rz,Ee.rx)+(vt<0?0:Math.PI),M.g.add(ye)}}}for(let H of R){if(H<O||H>=et)continue;let Gt=J("#4b4b50"),Bt=vt=>Qt(H,vt)+.08,ee=[-260,-170,-100,-60,-30,-14,-6.4];for(let vt=0;vt<ee.length-1;vt++)B.up(K(M,H-3.2,ee[vt],Bt(ee[vt])),K(M,H-3.2,ee[vt+1],Bt(ee[vt+1])),K(M,H+3.2,ee[vt+1],Bt(ee[vt+1])),K(M,H+3.2,ee[vt],Bt(ee[vt])),Gt);let _e=[11.2,18,30,60,100,170,260];for(let vt=0;vt<(rt(lt(H),"sea")>.3?1:_e.length-1);vt++)B.up(K(M,H-3.2,_e[vt],Bt(_e[vt])),K(M,H-3.2,_e[vt+1],Bt(_e[vt+1])),K(M,H+3.2,_e[vt+1],Bt(_e[vt+1])),K(M,H+3.2,_e[vt],Bt(_e[vt])),Gt);for(let[vt,Nt,$t,ct]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])B.up(K(M,H-3.2,vt,$t),K(M,H-3.2,Nt,ct),K(M,H+3.2,Nt,ct),K(M,H+3.2,vt,$t),J("#5a5752"));for(let[vt,Nt]of[[-5.2,1],[10,-1]]){let $t=ne(M,H,vt,-.8);B.box($t,-.25,.25,0,1.2,Nt*4-.25,Nt*4+.25,J("#d8d4c8"));for(let ct=0;ct<8;ct++)B.box($t,-.05,.05,1,1.12,Nt*4-(Nt>0?(ct+1)*1.02:-ct*1.02),Nt*4-(Nt>0?ct*1.02:-(ct+1)*1.02),J(ct%2?"#f4f2ec":"#c62828"));B.box($t,-.06,.06,0,3,Nt*-4.6-.06,Nt*-4.6+.06,Ae);for(let ct of[-.3,.3])B.box($t,-.16,.16,2.5,2.8,Nt*-4.6+ct-.14,Nt*-4.6+ct+.14,J("#e8382c"))}let ve=ne(M,H+9,-11,-.9);B.box(ve,-1.8,1.8,0,2.9,-1.8,1.8,J("#e8dfc8")),B.gable(ve,-2.2,2.2,2.9,1.1,-2.2,2.2,J("#9a4a2a"),J("#e8dfc8")),Oc(Ht,ve,1.84,1,1.1,2.1,-1.2,-.1,1),po(B,ne(M,H+5.5,-7.6,-.85),ft);for(let[vt,Nt]of rt(lt(H),"sea")>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let $t=vt;for(let ct=0,ae=2+ft()*3|0;ct<ae;ct++){let Kt=$t+Nt*2.4,Ee=ne(M,H+(Nt<0?1.5:-1.5),Kt,Bt(Kt),Nt<0?0:Math.PI);zd(B,Ee,ft),$t+=Nt*7}for(let ct=0;ct<3;ct++)po(B,ne(M,H+(ft()-.5)*5,vt+Nt*(ft()*1.2-.8),Bt(vt)-.05,ft()*6),ft)}}if(!c){let H=[],Gt=[],Bt=[],_e=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(let Nt of[0,4.7])for(let $t=0;$t<8;$t++){let ct=O+In*$t/8,ae=ct+In/8;for(let Kt=0;Kt<3;Kt++){let Ee=_e[Kt],Fe=_e[Kt+1];for(let[se,Xt]of[[ct,Ee],[ct,Fe],[ae,Fe],[ct,Ee],[ae,Fe],[ae,Ee]])H.push(...K(M,se,Nt+Xt[0],Xt[1])),Gt.push(Kt===0?-.5:Kt===2?.5:0,Kt===1?1:.86,0),Bt.push(Xt[2],(se-O)/2.4)}}let ve=pe(new Dn);ve.setAttribute("position",new an(H,3)),ve.setAttribute("normal",new an(Gt,3)),ve.setAttribute("uv",new an(Bt,2));let vt=new xn(ve,nt);vt.receiveShadow=!0,M.g.add(vt)}let Mo=J("#9aa0a6"),Ki=J("#6e5a4a"),Ci=J("#8d959e"),Vc=J("#7a3b2c");for(let H of[-.84,.84,3.86,5.54])Et(B,M,O,et,[H+.04,0],[H-.04,0],Mo),Et(B,M,O,et,[H+.04,-.17],[H+.04,0],Ki),Et(B,M,O,et,[H-.04,0],[H-.04,-.17],Ki);for(let H of[O+30,O+90]){if(D(H,3)||c&&St.some(Bt=>Math.abs(Bt.s-H)<l+4))continue;let Gt=St.some(Bt=>Math.abs(Bt.s-H)<l+8);for(let[Bt,ee]of[[Gt?-9.3:-3.3,0],[Gt?13.6:8,4.7]]){let _e=ne(M,H,Bt,0),ve=Math.sign(ee-Bt),vt=Math.abs(ee-Bt),Nt=($t,ct)=>B.box(_e,ve>0?.1:-vt-.2,ve>0?vt+.2:-.1,$t,$t+ct,-.04,.04,Ci);B.box(_e,-.13,.13,-1.4,It+.8,-.13,.13,Ci),Nt(It-.05,.08),Nt(Ft+.32,.06),B.box(_e,ve>0?.2:-.65,ve>0?.65:-.2,It-.16,It+.14,-.09,.09,Vc)}}for(let H of[0,4.7])for(let Gt of[O+30,O+90])for(let Bt=0;Bt<6;Bt++){let ee=Bt/6,_e=(Bt+1)/6,ve=Gt+60*ee,vt=Gt+60*_e,Nt=ct=>It-4*ct*(1-ct)*1.05,$t=(ee+_e)/2;Ot.push(...K(M,ve,H,Nt(ee)),...K(M,vt,H,Nt(_e)),...K(M,ve,H,Ft),...K(M,vt,H,Ft),...K(M,(ve+vt)/2,H,Nt($t)),...K(M,(ve+vt)/2,H,Ft))}if(c){let H=J("#cfcabf"),Gt=Vt(H,.72),Bt=-.9-c,ee=J("#45454b"),_e=vt=>pt(vt)>.02;Et(B,M,O,et,[7.9,-.28],[-3.2,-.28],Vt(H,.8));for(let[vt,Nt,$t,ct]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]])Et(B,M,O,et,[Nt,$t],[Nt,ct],H),Et(B,M,O,et,[vt,ct],[vt,$t],H),Et(B,M,O,et,[Nt,ct],[vt,ct],Vt(H,1.07));Et(B,M,O,et,[8.2,-1.45],[8.2,-1.1],H),Et(B,M,O,et,[-3.5,-1.1],[-3.5,-1.45],H),Et(B,M,O,et,[5,-3.1],[8.2,-1.45],Gt),Et(B,M,O,et,[-3.5,-1.45],[-.3,-3.1],Gt),Et(B,M,O,et,[-.3,-3.1],[5,-3.1],Vt(Gt,.85));for(let vt of[-.84,.84,3.86,5.54])for(let Nt=O;Nt<et;Nt+=3)B.box(ne(M,Nt+1.5,vt,0),-.3,.3,-.3,-.16,-1.05,1.05,Vt(H,.7));for(let vt=Math.ceil(O/30)*30;vt<et;vt+=30){let Nt=ne(M,vt,2.35,0),$t=_e(vt)?Qt(vt,2.35)-2:Bt-.4;for(let ct=0;ct<2;ct++){let ae=ct?.85:1.25,Kt=ct?1.45:1.1;B.box(Nt,-Kt,Kt,$t,-4.5,-ae,ae,H)}for(let ct=0;ct<3;ct++){let ae=1.7+ct*.85;B.box(Nt,-ae,ae,-4.5+ct*.48,-4.02+ct*.48,-1.25,1.25,Vt(H,.97+ct*.03))}B.box(Nt,-1.15,1.15,Bt,Bt+1.1,-1.35,1.35,J("#e5c33c"))}let ve=(vt,Nt,$t,ct)=>Et(B,M,O,et,[Nt,Bt+$t],[vt,Bt+$t],ct,15);if(a)!D(O+In/2,40)&&pt(O+In/2)<.02&&pt(O)<.02&&pt(et)<.02&&ve(-9.2,-5.4,.1,J("#a3967c"));else{for(let[vt,Nt]of[[-9.6,.6],[4.1,14.3]])ve(vt,Nt,.1,ee);ve(.6,4.1,.3,J("#8f9a6a"));for(let vt of[.6,4.1])Et(B,M,O,et,vt<2?[vt,Bt+.3]:[vt,Bt+.1],vt<2?[vt,Bt+.1]:[vt,Bt+.3],J("#d9d4c6"),15);for(let[vt,Nt]of[[-12.6,-9.6],[14.3,17.3]]){ve(vt,Nt,.26,J("#b9b1a1"));let $t=vt<0?Nt:vt;Et(B,M,O,et,vt<0?[$t,Bt+.1]:[$t,Bt+.26],vt<0?[$t,Bt+.26]:[$t,Bt+.1],J("#d9d4c6"),15)}for(let vt=Math.ceil(O/8)*8;vt<et;vt+=8)for(let Nt of[-6.2,-2.8,7.5,10.9])B.up(K(M,vt,Nt-.08,Bt+.13),K(M,vt,Nt+.08,Bt+.13),K(M,vt+3,Nt+.08,Bt+.13),K(M,vt+3,Nt-.08,Bt+.13),J("#ece8da"));for(let[vt,Nt]of[[-11.2,1],[15.9,-1]])for(let $t=Math.ceil(O/40)*40;$t<et;$t+=40){let ct=ne(M,$t+10,vt,Bt+.2);B.box(ct,-.08,.08,0,7,-.08,.08,J("#7d858e")),B.box(ct,Nt>0?0:-2.4,Nt>0?2.4:0,6.9,7.02,-.05,.05,J("#7d858e")),Ht.box(ct,Nt>0?1.5:-2.5,Nt>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]),Zt.push(...K(M,$t+10,vt+Nt*2,Bt+7))}for(let vt=0;vt<(e.saver?2:6);vt++){let Nt=ft()<.5?-10.2-ft()*2:14.8+ft()*2;po(B,ne(M,O+ft()*In,Nt,Bt+.26,ft()*6.28),ft)}}for(let vt of oe){let Nt=vt.s-l,$t=vt.s+l,ct=Math.max(Nt,O),ae=Math.min($t,et),Kt=J("#d3cfc6"),Ee=J("#aab0b7"),Fe=J(a?a.line:(h&&h.c||["#2A7AD0"])[0]),se=J("#e9ecef"),Xt=J("#c9d0d6"),ie=J("#8a929b");if(ae>ct){for(let[Pe,Ve,Xe]of[[-9.2,-1.78,1],[6.48,13.9,0]]){Et(B,M,ct,ae,[Ve,.82],[Pe,.82],Kt),Et(B,M,ct,ae,[Ve,-1.2],[Ve,.82],Ee),Et(B,M,ct,ae,[Pe,.82],[Pe,-1.2],Ee);let Qe=Xe?Ve-.75:Pe+.6;Et(B,M,ct,ae,[Qe+.18,.835],[Qe,.835],J("#f2c230"));let Ne=Xe?Pe:Ve,sn=Xe?-1:1,Mn=(gn,vs,wo)=>{Et(B,M,ct,ae,[Ne+.07,gn],[Ne+.07,vs],wo),Et(B,M,ct,ae,[Ne-.07,vs],[Ne-.07,gn],wo)};Mn(.82,1.9,se),Mn(1.9,2.1,Fe),Mn(4.5,4.75,Fe),Et(Ht,M,ct,ae,[Ne+.03,2.1],[Ne+.03,4.5],[.5,.62,.7]),Et(Ht,M,ct,ae,[Ne-.03,4.5],[Ne-.03,2.1],[.5,.62,.7]);let oi=[];for(let gn=0;gn<=7;gn++){let vs=gn/7;oi.push([Xe?Pt(Ne-1.1,.2,vs):Pt(4.5,Ne+1.1,vs),Xe?4.55+4.3*Math.sin(vs*1.45):4.55+4.3*Math.sin((1-vs)*1.45)])}for(let gn=0;gn<7;gn++)Et(B,M,ct,ae,oi[gn+1],oi[gn],Vt(se,.94+gn%2*.04)),Et(B,M,ct,ae,[oi[gn][0],oi[gn][1]-.14],[oi[gn+1][0],oi[gn+1][1]-.14],Vt(Xt,.9));for(let gn=Math.ceil(ct/12)*12;gn<ae;gn+=12){let vs=ne(M,gn,Ne,0);B.box(vs,-.14,.14,-1.2,4.8,-.14,.14,ie);for(let La=0;La<7;La++){let Du=oi[La],Nu=oi[La+1],Ri=K(M,gn,Du[0],Du[1]-.4),Ii=K(M,gn,Nu[0],Nu[1]-.4),Bs=.07;B.quad([Ri[0],Ri[1],Ri[2]+Bs],[Ii[0],Ii[1],Ii[2]+Bs],[Ii[0],Ii[1]+.3,Ii[2]+Bs],[Ri[0],Ri[1]+.3,Ri[2]+Bs],ie),B.quad([Ii[0],Ii[1],Ii[2]-Bs],[Ri[0],Ri[1],Ri[2]-Bs],[Ri[0],Ri[1]+.3,Ri[2]-Bs],[Ii[0],Ii[1]+.3,Ii[2]-Bs],ie)}let wo=Xe?Ne+3:Ne-3;Ht.box(ne(M,gn+4,wo,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]),Zt.push(...K(M,gn+4,wo,5.5)),Math.round(gn/12)%3===1&&B.box(ne(M,gn+6,Xe?Ne+1.1:Ne-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,Fe)}}Et(B,M,ct,ae,[13.9,-5.6],[13.9,-1.2],Kt),Et(B,M,ct,ae,[-9.2,-1.2],[-9.2,-5.6],Kt),Et(B,M,ct,ae,[-9.2,-5.6],[13.9,-5.6],Vt(Kt,.6)),Et(B,M,ct,ae,[13.97,-1.6],[13.97,-1.2],Fe),Et(B,M,ct,ae,[-9.27,-1.2],[-9.27,-1.6],Fe);for(let[Pe,Ve]of[[-9.2,-1],[13.9,1]]){for(let Xe=Math.ceil(ct/5)*5;Xe<ae-4;Xe+=5){let Qe=K(M,Xe+.4,Pe+Ve*.04,-4.7),Ne=K(M,Xe+4.4,Pe+Ve*.04,-4.7),sn=[Qe,Ne,[Ne[0],-2.1,Ne[2]],[Qe[0],-2.1,Qe[2]]];Ht.quad(...Ve>0?sn:sn.reverse(),[.86,.8,.62])}for(let Xe=Math.ceil(ct/24)*24;Xe<ae;Xe+=24)B.box(ne(M,Xe,Pe-Ve*1.1,0),-.55,.55,Bt,-5.6,-.55,.55,H)}let ye=Math.round((ae-ct)/5*(e.saver?.5:1));for(let Pe=0;Pe<ye;Pe++){let Ve=ct+ft()*(ae-ct),Xe=ft()<.65?-7-ft()*1.8:8.2+ft()*5;po(B,ne(M,Ve,Xe,.82,ft()*6.28),ft)}}for(let[ye,Pe]of[[Nt,-1],[$t,1]])if(ye>=O&&ye<et){let Ve=ne(M,ye,2.35,0);for(let[Xe,Qe]of[[-11.55,-4.2],[4.2,11.55]])B.box(Ve,Xe,Qe,-5.6,.82,-.12,.12,Kt);B.box(Ve,-11.55,11.55,-5.6,-3.1,-.12,.12,Kt)}for(let[ye,Pe]of[[-9.2,-1],[13.9,1]])for(let Ve=0;Ve<12;Ve++){let Xe=vt.s-10-Ve*1.5;if(Xe<O||Xe>=et)continue;let Qe=Pt(-4.6,Bt,Ve/12),Ne=ne(M,Xe,ye+Pe*1.5,0);B.box(Ne,-1.3,1.3,Qe-.7,Qe,-.8,.8,Ee);for(let sn of[-1.3,1.3])B.box(Ne,sn-.05,sn+.05,Qe,Qe+1.1,-.8,.8,Fe);Ve%3===0&&B.box(Ne,-1.5,1.5,Qe+2.6,Qe+2.75,-2.4,2.4,se)}}}for(let H of oe){if(!c){let Bt=Math.max(H.s-l,O),ee=Math.min(H.s+l,et);if(ee>Bt){let _e=J("#c9c2b4"),ve=J("#9d968a"),vt=J("#5b7f9d"),Nt=J("#dfe6ea");for(let[ct,ae,Kt]of[[-9.8,-1.78,1],[6.48,14.2,0]]){Et(B,M,Bt,ee,[ae,.82],[ct,.82],_e),Et(B,M,Bt,ee,[ae,-1],[ae,.82],ve),Et(B,M,Bt,ee,[ct,.82],[ct,-1],ve);{let ye=Kt?ae-.75:ct+.6;Et(B,M,Bt,ee,[ye+.16,.835],[ye,.835],J("#f2c230"))}let Ee=Kt?ct-.4:ct+.75,Fe=Kt?ae-.75:ae+.4,se=(Ee+Fe)/2,Xt=Math.max(Bt,H.s-95),ie=Math.min(ee,H.s+95);ie>Xt&&(Et(B,M,Xt,ie,[Fe,4.75],[se,5.25],vt),Et(B,M,Xt,ie,[se,5.25],[Ee,4.75],vt),Et(B,M,Xt,ie,[se,5.13],[Fe,4.63],Nt),Et(B,M,Xt,ie,[Ee,4.63],[se,5.13],Nt),Et(B,M,Xt,ie,[Fe+.01,4.5],[Fe+.01,4.78],Nt),Et(B,M,Xt,ie,[Ee-.01,4.78],[Ee-.01,4.5],Nt));for(let ye=Math.ceil(Bt/15)*15;ye<ee;ye+=15)if(Math.abs(ye-H.s)<96){let Pe=ne(M,ye,se,.82);B.box(Pe,-.14,.14,0,4.3,-.14,.14,Nt),B.box(Pe,-2.6,2.6,3.75,3.87,-.06,.06,Nt),Ht.box(Pe,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]),Zt.push(...K(M,ye,se-1.3,4.3)),Math.round(ye/15)%2&&B.box(ne(M,ye+6,se,.82),-.35,.35,.05,.5,-1.2,1.2,J("#3f6f8f"))}else if(!Kt||ye<H.s||ye>H.s+120){let Pe=ne(M,ye,(ct+ae)/2,.82);B.box(Pe,-.07,.07,0,4.6,-.07,.07,Ci),Ht.box(Pe,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]),Zt.push(...K(M,ye,(ct+ae)/2,5.2))}}let $t=Math.round((ee-Bt)/5*(e.saver?.5:1));for(let ct=0;ct<$t;ct++){let ae=Bt+ft()*(ee-Bt),Kt=ft()<.72?-3.1-ft()*5:7.9+ft()*5;(Kt>0||ae<H.s+84)&&po(B,ne(M,ae,Kt<0?Math.min(Kt,-7.2):Kt,.82,ft()*6.28),ft)}}if(H.s>=O&&H.s<et){let _e=Wt===us.city,ve=ne(M,H.s-18,-17.5,-.9),vt=J(_e?"#e9d9b8":"#f0e4c8"),Nt=_e?11:6,$t=_e?34:20;B.box(ve,-5.5,5.5,0,Nt,-$t,$t,vt),B.gable(ve,-6.4,6.4,Nt,3,-$t-1,$t+1,J("#a6492f"),vt),B.box(ve,5.5,6.6,Nt*.45,Nt*.45+.3,-$t,$t,J("#5b7f9d"));for(let ct=-$t+2;ct<$t-2;ct+=4)for(let ae=1.2;ae<Nt-1.5;ae+=3.6)Oc(Ht,ve,5.54,1,ae,ae+1.9,ct,ct+1.7,ft()<.8?1:.3)}}let Gt=(c?[[H.s-34,-8.7,1],[H.s-34,13.4,-1],[H.s+20,-8.7,1],[H.s+20,13.4,-1]]:[[H.s-88,-8.9,1],[H.s-88,13.4,-1],[H.s-20,13.4,-1],[H.s+46,-8.9,1],[H.s+46,13.4,-1],[H.s-122,-5.8,0],[H.s+126,-5.8,0]]).filter(Bt=>Bt[0]>=O&&Bt[0]<et);if(Gt.length){let Bt=pe(Zx(H.en,H.mr)),ee=pe(new rs({map:Bt,emissive:"#ffffff",emissiveMap:Bt,emissiveIntensity:0})),_e=pe(new Di(4.6,1.44));j.push(ee);for(let[ve,vt,Nt]of Gt){let $t=ne(M,ve,vt,.82);for(let ct of[0,Math.PI]){let ae=new xn(_e,ee);ae.rotation.y=Nt*Math.PI/2-Math.atan2($t.rz,$t.rx)+ct,ae.position.set($t.x+Math.sin(ae.rotation.y)*.02,2.95,$t.z+Math.cos(ae.rotation.y)*.02),M.g.add(ae)}for(let ct of[-2.1,2.1])Nt?B.box($t,-.06,.06,0,2.8,ct-.06,ct+.06,Ci):B.box($t,ct-.06,ct+.06,0,2.8,-.16,-.05,Ci)}}}let bo=rt(he,"sea")>.1,So=(H,Gt,Bt)=>pt(H)>.02&&!(Math.abs(Gt)>40&&dt.some(ee=>ee[2]>20&&Math.abs(H-(ee[0]+ee[1])/2)>26))||Ut.some(ee=>Math.abs(ee-H)<9+Bt)||Wt.lag&&Gt<-32&&Gt>-190||Gt>-34-Bt&&Gt<20+Bt&&oe.some(ee=>Math.abs(ee.s-H)<l+25)?!1:Gt<-33-Bt||Gt>14.5+Bt,lr=(H,Gt)=>{for(let Bt=0;Bt<6;Bt++){let ee=O+ft()*In,_e=ft(),ve=ft()<.5?-(33.1+H+_e*_e*Gt):14.6+H+_e*_e*(bo?16:Gt);if(So(ee,ve,H))return[ee,ve]}return null},Pa=Math.round(rt(he,"tr")*u*(oe.length?.7:1));for(let H=0;H<Pa;H++){let Gt=lr(1.5,Wt.tr>100?330:260);if(Gt){let Bt=Qt(...Gt);if(Wt.sn&&Bt>Wt.sn*.8)continue;zx(B,...K(M,Gt[0],Gt[1],Bt-.15),Wt,ft()<Wt.palm,ft,Math.abs(Gt[1])>90)}}for(let H=0;H<26*u;H++){let Gt=lr(0,50);Gt&&kx(B,...K(M,Gt[0],Gt[1],Qt(...Gt)-.1),Wt,ft)}for(let H=0;H<70*u;H++){let Gt=O+ft()*In,Bt=ft()<.75?-6.6-ft()*24:11.4+ft()*5;if(pt(Gt)>.02||D(Gt,1)||Ut.some($t=>Math.abs($t-Gt)<5)||oe.some($t=>Math.abs($t.s-Gt)<l+25))continue;let[ee,_e,ve]=K(M,Gt,Bt,Qt(Gt,Bt)-.05),vt=Vt(J(hi(Wt.lf,ft)),1+ft()*.5),Nt=.3+ft()*.5;for(let $t=0;$t<3;$t++){let ct=ft()*6.28,ae=Math.cos(ct)*.35,Kt=Math.sin(ct)*.35,Ee=[ee+ae*1.4,_e+Nt,ve+Kt*1.4];B.tri([ee-Kt*.4,_e,ve+ae*.4],[ee+Kt*.4,_e,ve-ae*.4],Ee,vt,[0,1,0]),B.tri([ee+Kt*.4,_e,ve-ae*.4],[ee-Kt*.4,_e,ve+ae*.4],Ee,vt,[0,1,0])}}for(let H=0,Gt=Wt.hs*(.5+ft());H<Gt;H++){let Bt=lr(6,120);Bt&&Wx(B,Ht,ne(M,Bt[0],Bt[1],Qt(...Bt),(ft()-.5)*.9+(ft()<.5?0:1.57)),ft)}for(let[H,Gt,Bt]of Wt.ex||[])for(let ee=0,_e=Gt*(.4+1.2*ft())+ft()|0;ee<_e;ee++){let ve=H==="turbine",vt=lr(H==="rock"||H==="cow"||H==="camel"?1:H==="gopuram"||H==="dome"?14:ve?120:9,ve?240:H==="cow"?28:H==="rock"?70:60);if(!vt)continue;let Nt=Qt(...vt);Math.abs(Nt-Qt(vt[0],vt[1]+3))>2.4&&H!=="rock"||xu[H](B,ne(M,vt[0],vt[1],Nt,ve?(ft()-.5)*.5:H==="cow"||H==="camel"||H==="rock"?ft()*6.28:ft()<.5?0:1.57),ft,Bt)}for(let H of X)H[0]>=O&&H[0]<et&&xu[H[2]](B,ne(M,H[0],H[1],Qt(H[0],H[1])-1),ft);if(ft()<rt(he,"wf")&&!oe.length){let H=O+20+ft()*80;if(!pt(H)&&!D(H,40)){let Gt=[200,170,145,120,100,86,74,62,52,42,34],Bt=Qt(H,200),ee=1.6+ft()*1.6;for(let _e=0;_e<Gt.length-1;_e++){let ve=Qt(H,Gt[_e])+.5,vt=Qt(H,Gt[_e+1])+.5;ve-vt>1.5&&B.up(K(M,H-ee,Gt[_e],ve),K(M,H+ee,Gt[_e],ve),K(M,H+ee*1.2,Gt[_e+1],vt),K(M,H-ee*1.2,Gt[_e+1],vt),Vt([.86,.93,.97],.9+ft()*.12))}}}for(let H=0;H<Wt.tw*(e.saver?.5:1);H++){let Gt=lr(12,260);Gt&&Xx(B,Ht,ne(M,Gt[0],Gt[1],Qt(...Gt),(ft()-.5)*.3),ft)}if(Wt===us.city&&!c&&!oe.length&&!xt.some(H=>H[1]+80>O&&H[0]-80<et))for(let H of[-31,13.2]){let Gt=J("#b3a994");Et(B,M,O,et,[H+.12,-1],[H+.12,1.1],Gt,30),Et(B,M,O,et,[H-.12,1.1],[H-.12,-1],Gt,30),Et(B,M,O,et,[H+.12,1.1],[H-.12,1.1],Vt(Gt,1.1),30)}{let H=new xn(pe(B.geo()),W);H.castShadow=H.receiveShadow=!0,M.g.add(H)}Ht.empty||M.g.add(new xn(pe(Ht.geo()),Z));let On=(H,Gt,Bt)=>{let ee=pe(new Dn);ee.setAttribute("position",new an(H,3)),M.g.add(new Gt(ee,Bt))};On(Ot,qo,tt),Zt.length&&!e.saver&&On(Zt,jr,T),g.add(M.g),Jt.set(F,M)}function b(F){g.remove(F.g);for(let M of F.own){M.dispose();let O=j.indexOf(M);O>=0&&j.splice(O,1)}Jt.delete(F.i)}function ot(F,M){let O=Math.floor((F-d)/In),et=Math.floor((F+f)/In),B=Math.floor(F/In);for(let Ht of[...Jt.values()])(Ht.i<O-1||Ht.i>et+1)&&b(Ht);for(let Ht=0,Ot=0;Ht<=et-B&&Ot<M;Ht++)for(let Zt of Ht?[B+Ht,B-Ht]:[B])Zt>=O&&Zt<=et&&!Jt.has(Zt)&&Ot<M&&(U(Zt),Ot++)}let At=i.rake||null,Dt=h?h.L:0,te=h?h.n:At?At.cars.length+1:8,ue=At&&At.goods?Gd:ci,Lt=At&&At.goods?Rx:Oi,zt=At&&At.goods?.64:pu,le=At&&At.dual?hs*2+.02:hs,q=At&&At.dual,Ft=q?7.03:5.53,It=q?8.2:7.1,qt=h?te*Dt+(te-1)*Oi:At?le+zt-Lt+(te-1)*(ue+Lt)+(At.rear?pu+hs:0):te*Ds+(te-1)*mo,re=At||h?ir:1.1,fe=h?1.9:At?{hood:3.5,dual:2.25}[At.eng.k]||2.45:Vn?Yn+bi*.2:1.7,Te=[],We=[],kt=F=>(We.push(F),F),De=null,Ue=!e.saver,me=[],cn=[],Tn=new Ys({vertexColors:!0,roughness:.6,metalness:.2}),wi=At||h?[1,1,1]:Bc(i.livery)(1-.285),ba=wi[0]*.3+wi[1]*.59+wi[2]*.11,Mr=!At&&!h&&(a?!!a.text:i.livery.wy2==null&&1-i.livery.wy-i.livery.wh>.36),br=new Ys({map:At?kt(At.goods?(De=Lx(At.cars)).t:Bx(At.name)):Mr?kt(Kx(ba>.35?"#10204a":"#f6f8fb",a&&a.text)):null,transparent:!0,depthWrite:!1,roughness:.5});if(h)Sa();else if(At)wa();else{let F=Ot=>{let Zt=(ft,he,Wt)=>ft.empty?null:[kt(ft.geo()),he,Wt];return{m:[Zt(Ot.body,y,1),Zt(Ot.det,y,0),Zt(Ot.gls,k,0),Zt(Ot.glow,I,-1),Ot.led.length?[kt(fu(Ot.led,.024)),C,-1]:null,Mr&&Ot.name.length?[kt(fu([1,-1].map(ft=>[ft,Ot.name[0][0],Ot.name[0][1],Yn+.24*bi,Yn+.33*bi]),.012)),br,-1]:null].filter(Boolean),r:kt(Ot.doorR.geo()),l:kt(Ot.doorL.geo()),h:Ot.lamp.empty?null:kt(Ot.lamp.geo()),t:Ot.tail.empty?null:kt(Ot.tail.geo()),bg:Ot.bg,dz:Ot.dz}},M=F(Ud(i.livery,!0,Ue)),O=F(Ud(i.livery,!1,Ue)),et=kt(du().geo()),B=kt(Ex(Ue).geo()),Ht=kt(new Di(3.2,Ds-2));Ht.rotateX(-Math.PI/2);for(let Ot=0;Ot<te;Ot++){let Zt=Ot===te-1,ft=Ot===0||Zt?M:O,he=new ti,Wt=new ti,oe=(Re,Be,hn)=>{let Ln=new xn(Re,Be);return Ln.castShadow=hn>0,Ln.receiveShadow=hn>=0,Wt.add(Ln),Ln};for(let Re of ft.m)oe(...Re);let pe=oe(ft.r,y,1),ge=oe(ft.l,y,1);if(ft.h&&oe(ft.h,Ot?Ct:V,-1),ft.t&&oe(ft.t,Ot?Ct:G,-1),(Ot===2||Ot===5)&&oe(et,y,1),Zt&&(Wt.rotation.y=Math.PI),he.add(Wt),!Zt){let Re=new xn(B,y);Re.castShadow=Re.receiveShadow=!0,Re.position.z=Ds/2+mo/2,he.add(Re)}for(let Re of[-3.5,3.5]){let Be=new xn(Ht,z);Be.position.set(Re,-.12,0),he.add(Be)}g.add(he);let be={g:he,d:Zt?pe:ge,off:qt/2-Ds/2-Ot*(Ds+mo)};Te.push(be);for(let Re of ft.bg)me.push({c:be,z:Zt?-Re:Re,ax:[-Ji,Ji],k:1});for(let Re of ft.dz)cn.push(be.off-(Zt?-Re:Re))}}function Sa(){let F=h,M={},O=kt(Fd(Ue).geo()),et=kt(du("#8a3a30").geo()),B=kt(new Di(3.2,Dt-2)),Ht=te-1;B.rotateX(-Math.PI/2);for(let Ot=0;Ot<te;Ot++){let Zt=Ot===0?-1:Ot===Ht?1:0,ft=F.dz?!1:F.me?Ot===1||te>3&&Ot===te-2:Ot%3===1,he=Zt+"|"+(ft?1:0)+"|"+(Zt?0:Ot%2),Wt=new ti,oe=(be,Re,Be)=>{let hn=new xn(be,Re);return hn.castShadow=Be>0,hn.receiveShadow=Be>=0,Wt.add(hn),hn},pe=M[he]||(M[he]=(()=>{let be=Ux(F,Zt,Ue,ft,Ot+2),Re=Be=>Be.empty?null:kt(Be.geo());return{...be,G:[[Re(be.body),y,1],[Re(be.det),y,0],[Re(be.gls),k,0],[Re(be.glow),I,-1],[Re(be.lamp),Zt<0?V:G,-1],[Re(be.tail),Zt>0?Ct:G,-1]].filter(Be=>Be[0]),A:Re(be.lA),B2:Re(be.lB)}})());for(let be of pe.G)oe(...be);if(pe.ledP){let be=new Dn,Re=[];for(let Be of[0,1,2,0,2,3])Re.push(...pe.ledP[Be]);be.setAttribute("position",new an(Re,3)),be.setAttribute("uv",new an([0,0,1,0,1,1,0,0,1,1,0,1],2)),oe(kt(be),C,-1)}ft&&oe(et,y,1),Ot<Ht&&(oe(O,y,1).position.z=Dt/2+Oi/2);for(let be of[-3.5,3.5])oe(B,z,-1).position.set(be,-.12,0);let ge={g:Wt,off:qt/2-Dt/2-Ot*(Dt+Oi),sl:pe.A?[oe(pe.A,y,0),oe(pe.B2,y,0)]:null};g.add(Wt),Te.push(ge);for(let be of pe.bg)me.push({c:ge,z:be,ax:[-Ji,Ji],k:1});for(let be of pe.DC)cn.push(ge.off-be)}}function wa(){let F={},M=kt(new Di(3.2,ci-2)),O=kt(Fd(Ue).geo()),et=(Zt,ft,he,Wt)=>{let oe=new xn(ft,he);return oe.castShadow=Wt>0,oe.receiveShadow=Wt>=0,Zt.add(oe),oe},B=(Zt,ft,he)=>{for(let[Wt,oe,pe]of he)if(Wt&&!Wt.empty){let ge=ft+he.indexOf(he.find(be=>be[0]===Wt));et(Zt,F[ge]||(F[ge]=kt(Wt.geo())),oe,pe)}};M.rotateX(-Math.PI/2);let Ht=Fx(At.eng,Ue);for(let Zt of At.rear?[0,1]:q?[0,2]:[0]){let ft=new ti,he=ft;if(Zt===1&&(ft.rotation.y=Math.PI),B(he,"e",[[Ht.body,y,1],[Ht.det,y,1],[Ht.gls,k,0],[Ht.lamp,Zt?G:V,-1],[Ht.tail,Zt===1?Ct:G,-1],[Ht.lampB,G,-1]]),Ht.elec){let pe=kt(du("#b8362a",Ft).geo()),ge=et(he,pe,y,1);ge.position.z=hs/2-4.2;{let be=new Oe,Re=J("#b8362a"),Be=xi+nr;be.box(yt,-.75,.75,Be-.05,Be+.2,-.9,.9,Re);for(let hn of[-.45,.45])be.box(yt,hn-.05,hn+.05,Be+.24,Be+.32,-.8,.75,Re),be.box(yt,hn-.03,hn+.03,Be+.34,Be+.4,-.75,.4,Re);for(let hn of[-.15,.15])be.box(yt,-.9,.9,Be+.42,Be+.48,hn-.05,hn+.05,Re);et(he,kt(be.geo()),y,1).position.z=-hs/2+4.2}}let Wt=new ti;Wt.add(ft),g.add(Wt);let oe={g:Wt,off:Zt===1?hs/2-qt/2:qt/2-hs/2-(Zt?hs+.02:0),h:8};Te.push(oe);for(let pe of Ht.bg)me.push({c:oe,z:pe,ax:[-go,0,go],k:yu/ds,e:1})}if(At.goods){At.cars.forEach((Zt,ft)=>{let he=Px(Zt,Ue,ft===At.cars.length-1),Wt=new ti,oe=Dx(he.mk,De.at);B(Wt,"w"+ft,[[he.body,y,1],[he.det,y,1],[he.gls,k,0],[he.glow,I,-1],[he.tail,Ct,-1]]),oe&&et(Wt,kt(oe),br,-1);let pe={g:Wt,off:qt/2-le-zt-ue/2-ft*(ue+Lt)};g.add(Wt),Te.push(pe);for(let ge of he.bg)me.push({c:pe,z:ge,ax:[-Fc,Fc],k:1})});return}let Ot={};At.cars.forEach((Zt,ft)=>{let he=ft===At.cars.length-1,Wt=he&&!At.rear,oe=ft%2,pe=Zt.id+(Wt?"L":"")+(Zt.van?"":oe),ge=Ot[pe]||(Ot[pe]=Cx(Zt,Ue,Wt,ft+3)),be=new ti;if(B(be,"c"+pe,[[ge.body,y,1],[ge.det,y,0],[ge.gls,k,0],[ge.glow,I,-1],[ge.tail,Ct,-1]]),ge.name.length){let Be="n"+ge.ny;et(be,F[Be]||(F[Be]=kt(fu([1,-1].map(hn=>[hn,...ge.name[0],...ge.ny]),0,Uc+.02))),br,-1)}he||(et(be,O,y,1).position.z=ci/2+Oi/2);for(let Be of[-3.5,3.5])et(be,M,z,-1).position.set(Be,-.12,0);let Re={g:be,off:qt/2-hs-pu-ci/2-ft*(ci+Oi),leaf:[]};if(ge.leaf){let Be="l"+pe;F[Be]=F[Be]||kt(ge.leaf.geo());for(let hn of ge.DD){let Ln=et(be,F[Be],y,0);Ln.position.set(-Uc+.06,0,hn-Ps),Re.leaf.push(Ln)}}g.add(be),Te.push(Re);for(let Be of ge.bg)me.push({c:Re,z:Be,ax:[-Ji,Ji],k:1});for(let Be of ge.DD)cn.push(Re.off-Be)})}let Bi=new Xs(kt((At&&At.goods?Ix:Tx)(Ue).geo()),Tn,me.filter(F=>!F.e).length),Ns=At?new Xs(kt(Ox(Ue).geo()),Tn,At.rear||q?4:2):null,Sr=new Xs(kt(Ax(Ue?28:14).geo()),Tn,me.reduce((F,M)=>F+M.ax.length,0)),fi=new fn,di=new fn,wr=0;for(let F of[Bi,Sr,Ns])F&&(F.frustumCulled=!1,F.receiveShadow=!0,g.add(F),We.push(F));We.push(Tn,br,k,C,G);function Aa(F){F>0&&F<20&&(wr=(wr+Math.min(F/ds,.42))%6.2832);let M=0,O=0,et=0;for(let B of me){let Ht=B.c.g.rotation.y,Ot=Math.sin(Ht),Zt=Math.cos(Ht),ft=B.c.g.position;fi.makeRotationY(Ht).setPosition(ft.x+Ot*B.z,0,ft.z+Zt*B.z),B.e?Ns.setMatrixAt(et++,fi):Bi.setMatrixAt(O++,fi),di.makeRotationX(-wr),B.k!==1&&di.scale({x:1,y:B.k,z:B.k});for(let he of B.ax){let Wt=B.z+he;fi.makeRotationY(Ht).setPosition(ft.x+Ot*Wt,ds*B.k,ft.z+Zt*Wt).multiply(di),Sr.setMatrixAt(M++,fi)}}Ns&&(Ns.instanceMatrix.needsUpdate=!0),Bi.instanceMatrix.needsUpdate=Sr.instanceMatrix.needsUpdate=!0}let ps=3.4,ms=[];{let F=e.saver?2:1;for(let M=0;M<cn.length;M+=F)for(let O=0;O<7;O++)ms.push([M,O])}let Us=F=>{let M=new Oe;return F(M),kt(M.geo())},Fs=[1,1,1],Ta=new rs({vertexColors:!0}),or=(F,M)=>{let O=new Xs(F,Ta,M);return O.frustumCulled=!1,O.castShadow=!e.saver,O.visible=!1,O.setColorAt(0,new ke),g.add(O),We.push(O),O},Ar=or(Us(F=>{F.box(yt,-.2,.2,.8,1.4,-.12,.12,Fs),F.box(yt,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5])}),ms.length),ar=or(Us(F=>{Cn(F,0,0,1.46,1.66,.105,8,Fs),Cn(F,0,.02,1.6,1.73,.115,8,[.09,.07,.07])}),ms.length),A=or(Us(F=>F.box(yt,-.075,.075,-.8,.02,-.085,.085,Fs)),ms.length*2),$=or(Us(F=>{F.box(yt,-.05,.05,-.56,0,-.06,.06,Fs)}),ms.length*2),Tt=or(Us(F=>{F.box(yt,-.17,.17,.1,.62,-.11,.11,Fs),F.box(yt,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4])}),ms.length),_t=[Ar,ar,A,$,Tt];We.push(Ta);let ut={i:-1,ti:-1e3,T:0},ce=new fn,we=new fn().makeScale(0,0,0),de=-1;function Me(F){if(t.halt>=0||t.done){let ft=t.done?t.st.length-1:t.halt,he=t.done?1e3:t.wait?t.wait*3600:60;ut.i!==ft||!ut.in?ut={i:ft,ti:t.done?Ke>1?0:1e3:he-t.left*3600,T:he,in:1}:ut.ti=t.done?ut.ti+F:he-t.left*3600}else{ut.in=0;let ft=-1,he=520;St.forEach((Wt,oe)=>{let pe=Math.abs(Wt.s-Yt);pe<he&&(!t.stops||t.stops[oe])&&(he=pe,ft=oe)}),ft!==ut.i?ut={i:ft,ti:ft>=0&&St[ft].s<Yt-2?1e3:-1e3,T:60}:ut.ti>-999&&(ut.ti+=F)}let M=ut.i>=0&&Math.abs(St[ut.i].s-Yt)<520&&He!==3;for(let ft of _t)ft.visible=M;if(!M)return;let O=ut.i,et=St[O].s,B=ut.ti,Ht=de!==O,Ot=new ke,Zt=ft=>{let he=J(ft);return Ot.setRGB(he[0],he[1],he[2])};ms.forEach(([ft,he],Wt)=>{let oe=On=>dn(O*131+ft*17+he*5,On),pe=O===0?0:1+Math.floor(dn(O*7+ft,3)*3),ge=O===St.length-1?0:1+Math.floor(dn(O*5+ft,8)*4),be=he<3,Re=be?he:he-3,Be=ln((ut.T-ps-4)/(1+pe+ge*1.1+1),.25,1),hn=Rc(et,cn[ft]),Ln=dn(O,ft)<.5?1:-1;if(Ht){Ar.setColorAt(Wt,Zt(ui[oe(1)*ui.length|0])),ar.setColorAt(Wt,Zt(Si[oe(2)*Si.length|0]));let On=Zt(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][oe(3)*4|0]);A.setColorAt(Wt*2,On),A.setColorAt(Wt*2+1,On);let H=Zt(ui[oe(1)*ui.length|0]).multiplyScalar(.88);$.setColorAt(Wt*2,H),$.setColorAt(Wt*2+1,H),Tt.setColorAt(Wt,Zt(["#1f2a38","#7a2e2e","#2f5d50","#5b4a7a"][oe(4)*4|0]))}let yo=On=>{if(be){if(Re>=pe)return null;let vt=On-ps-.3-Re*Be;if(vt<0)return null;let Nt=et-18+(oe(5)-.5)*9,$t=-3.7-oe(6)*.6,ct=1.15+oe(7)*.4;if(vt<1){let ie=vt;return[hn+(oe(8)-.5)*.3,Pt(-1,-2.7,ie),ie<.42?re:.82]}let ae=2.2/ct,Kt=vt-1;if(Kt<ae){let ie=Kt/ae;return[Pt(hn,hn+Math.sign(Nt-hn)*1.4,ie),Pt(-2.7,$t,ie),.82]}let Ee=hn+Math.sign(Nt-hn)*1.4,Fe=Math.abs(Nt-Ee),se=(Kt-ae)*ct;if(se<Fe)return[Ee+Math.sign(Nt-Ee)*se,$t,.82];let Xt=se-Fe;return Xt<5?[Nt,$t-Xt,.82]:null}if(Re>=ge)return null;let H=(On-ps-.3-(pe+.4)*Be)/(1.1*Be),Gt=H<=0?0:Math.floor(H)+_n(0,.5,H%1),Bt=vt=>[hn+Ln*(.75+vt*.68),-2.75-vt%2*.1,.82],ee=Re-Math.min(Gt,Re);if(H>Re){let vt=H-Re;if(vt>=1)return null;let Nt=Bt(0);return vt<.45?[Pt(Nt[0],hn,vt/.45),Pt(Nt[1],-2.45,vt/.45),.82]:[hn,Pt(-2.45,-.9,(vt-.45)/.55),vt>.62?re:.82]}let _e=_n(-3,2.2,On),ve=Bt(ee);return[Pt(hn+(oe(9)-.5)*5,ve[0],_e),Pt(-3.1-oe(10)*1.5,ve[1],_e),.82]},$i=yo(B);if(!$i||Math.abs($i[0]-Yt)>420){for(let On of[Ar,ar,Tt])On.setMatrixAt(Wt,we);for(let On of[A,$])On.setMatrixAt(Wt*2,we),On.setMatrixAt(Wt*2+1,we);return}let Mo=yo(B+.12),Ki=Fn($i[0],$i[1],$i[2]+Te[0].g.position.y*0),Ci=Mo&&Fn(Mo[0],Mo[1],0),Vc=Ci?Math.hypot(Ci.x-Ki.x,Ci.z-Ki.z)/.12:1,bo=Vc>.15,So=.9+oe(11)*.16,lr=Ci&&bo?Math.atan2(Ci.x-Ki.x,Ci.z-Ki.z):Math.PI/2+(B<-2?(oe(12)-.5)*2.4:0),Pa=bo?Math.sin(Ti*7.5+Wt)*.5:0;fi.makeRotationY(lr).scale({x:So,y:So,z:So}).setPosition(Ki.x,Ki.y,Ki.z),Ar.setMatrixAt(Wt,fi),ar.setMatrixAt(Wt,fi);for(let On of[0,1]){let H=On?-1:1;di.makeRotationX(Pa*H).setPosition(H*.1,.8,0),ce.multiplyMatrices(fi,di),A.setMatrixAt(Wt*2+On,ce),di.makeRotationX(-Pa*H*.8).setPosition(H*.255,1.37,0),ce.multiplyMatrices(fi,di),$.setMatrixAt(Wt*2+On,ce)}oe(13)<.5?(di.makeTranslation(.36,0,bo?-.25:0),ce.multiplyMatrices(fi,di),Tt.setMatrixAt(Wt,ce)):Tt.setMatrixAt(Wt,we)}),de=O;for(let ft of _t)ft.instanceMatrix.needsUpdate=!0,Ht&&(ft.instanceColor.needsUpdate=!0)}let Ce=[];if(i.metro){let F=new rs({vertexColors:!0}),M=O=>{let et=0;return()=>dn(O*13+7,++et)};We.push(F);for(let O=0;O<(e.saver?8:18);O++){let et=new Oe;zd(et,{...yt},M(O));let B=new xn(kt(et.geo()),F),Ht=O%2===0;B.castShadow=!0,g.add(B),Ce.push({m:B,x:(Ht?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(O>>1)%3],v:(Ht?1:-1)*(8+dn(O,4)*6),q:dn(O,9)*640})}}function Ye(F){for(let M of Ce){M.q+=M.v*F;let O=((M.q-Yt)%640+640)%640-260,et=Fn(Yt+O,M.x,-.8-c),B=Fn(Yt+O+4,M.x,0);M.m.position.copy(et),M.m.rotation.y=Math.atan2(-(B.z-et.z),B.x-et.x)+(M.v<0?Math.PI:0)}}let Je=new xn(kt(new Di(9,9)),kt(new ei({map:it,color:"#fff1cf",transparent:!0,opacity:0,blending:js,depthWrite:!1})));g.add(Je);let Yt=0,Ke=0,vn=0,He=0,nn=1,Rn=null,xe="auto",$e=null,je=0,Ai=0,Un=0,gs=!1,zi=0,Ti=0,en=0,En=0,pi=0,pn=!0,Pn=-1,Ei=0,xs=0,Mu=0,Ea=0,Ca=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30}],_s=Ca.map(F=>({...F})),Fn=(F,M,O)=>{let et=_a(F),B=Math.hypot(1,et);return new Mt(yr(F)-yr(Yt)+M/B,O,-(F-Yt)+M*et/B)},Tr=()=>{let F=1e9;for(let M of St)F=Math.min(F,Math.abs(M.s-Yt));return 1-_n(120,340,F)},Ra=F=>{let M=D(F,12);return M?_n(-12,6,Math.min(F-M[0],M[1]-F)):0},zc=0,bu=q?6.45:4.35;function Hd(F){let M=Wd(F);if(F===0||F===4){let O=M.p,et=Yt-O.z,B=O.x-Fn(et,0,0).x,Ht=(1-_n(1.5,2.6,Math.abs(B)))*(1-_n(qt/2+.5,qt/2+4,Math.abs(et-Yt)));Ht>0&&O.y<bu+.9&&(Ra(et)>.5?O.x+=(B<0?-1:1)*Math.max(0,2.4-Math.abs(B))*Ht:O.y=Pt(O.y,bu+.9,Ht))}return M}function Wd(F){let M=Xd(F===3&&zc?0:F),O=Yt-M.p.z,et=F===1?0:Ra(O);if(c&&(F===0||F===4&&_s[4].d<60)){let Zt=St.reduce((Wt,oe)=>Math.min(Wt,Math.abs(oe.s-O)),1e9),ft=1-_n(l+16,l+50,Zt),he=Fn(O,0,0);ft&&(M.p.x=Pt(M.p.x,he.x+ln(M.p.x-he.x,-7.6,12.2),ft),M.p.y=Pt(M.p.y,ln(M.p.y,2,4.3),ft))}if(!et)return M;let B=M.p,Ht=Fn(O,0,0),Ot=B.x-Ht.x;if(F===2){let Zt=Fn(O-6,-2.55,2.7),ft=Fn(O+30,-1.7,2.2);return B.lerp(Zt,et),M.t.lerp(ft,et),M.f=Pt(M.f,62,et),M}return B.x=Pt(B.x,Ht.x+ln(Ot,-2.5,6.8),et),B.y=Pt(B.y,ln(B.y,.9,5.6),et),M}function Xd(F){let M=Rc(Yt,qt/2),O=en<En,et=Tr(),B=_s[F];if(F===0&&et>0&&B.yaw===Ca[0].yaw&&B.pit===Ca[0].pit&&(B={yaw:Pt(B.yaw,2.86,et),pit:Pt(B.pit,.05,et),d:Pt(B.d,27,et)}),F===1){let pe=Fn(M-.2,0,3.05),ge=Fn(M+70,0,2.2-B.pit*40),be=Math.atan2(ge.x-pe.x,pe.z-ge.z)+B.yaw;return{p:pe,t:new Mt(pe.x+Math.sin(be)*70,ge.y,pe.z-Math.cos(be)*70),f:O?72:58}}if(F===2){let pe=1-et,ge=ln(B.d),be=Yt+Pt(h?qt/2-Dt-Oi-3.4:At?qt/2-le-Lt-ue-Lt-(At.goods?2.9:1.12*Fi)-1.5:qt/2-53,Pt(h?qt/2-Dt*1.5-Oi-(h.me?2:0):At?qt/2-le-Lt*1.5-ue-1:qt/2-2*Ds-1.5*mo-1,qt*(O?.36:.28),pe),_n(.25,.9,B.d));return{p:Fn(be+Pt(2,Pt(-2.5,4,pe),ge),-Math.max(3.4,Pt(6.3,17,pe)*B.d),Pt(1.5,Pt(2.75,3.3,pe),ge)),t:Fn(be+Pt(2,Pt(1.2,O?1:8,pe),ge)+B.yaw*40,0,Pt(1.2,1.9,ge)-B.pit*14),f:O?Pt(74,66,pe):Pt(66,52,pe)}}let Ht=F===4&&Ra(M-10);Ht>.01&&(B={...B,d:Pt(B.d,Math.min(B.d,26),Ht)});let Ot=F===3?Fn(Yt+qt*.18,0,0):F===4?Fn(Pt(M-10,Yt,_n(60,230,B.d)),0,1.9):Fn(M-13,0,2.4),Zt=Math.atan2(_a(M-13),1)+B.yaw+Math.PI,ft=B.d*(O?F===3?1.25:1.12:1),he=Math.cos(B.pit),Wt=new Mt(Ot.x+Math.sin(Zt)*he*ft,Ot.y+Math.sin(B.pit)*ft,Ot.z-Math.cos(Zt)*he*ft),oe=Yt-Wt.z;return Wt.y=Math.max(Wt.y,(F!==3&&D(oe,0)?-9:Qt(oe,Wt.x+yr(Yt)-yr(oe)))+1.6,et>.5&&F===4?2.6:.75),F===0&&(Ot.y+=1.2,Ot.x-=Math.sin(Zt)*7*he,Ot.z+=Math.cos(Zt)*7*he),Ot.y-=ft*(O?.12:.05),{p:Wt,t:Ot,f:O?60:48}}let Er=new Mt,Zn=new ke,Su=new ke;function qd(F){let M=t.T||{dl:1,gw:0,fr:.5},O=xe==="day"?1:xe==="night"?0:M.dl,et=xe==="auto"?M.gw*Math.min(1,M.dl*3+.25):0;if($e===null)$e=O,je=et;else{let Zt=e.reduced?1:1-Math.exp(-F*2.2);$e+=(O-$e)*Zt,je+=(et-je)*Zt}let B=1-$e,Ht=(xe==="auto"?ln(M.fr,.04,.96):.36)*Math.PI;E.top.value.set("#050a1f").lerp(Zn.set("#2f7fd0"),$e).lerp(Zn.set("#4a5f9c"),je*.6),E.hor.value.set("#1b2a4a").lerp(Zn.set("#c6dff0"),$e).lerp(Zn.set("#f3b184"),je*.75),E.sunC.value.set("#fff0d0").lerp(Zn.set("#ff9a4a"),je).multiplyScalar($e),E.nt.value=B,E.tm.value=Ti,E.sd.value.set(-Math.cos(Ht)*.9,Math.max(.06,Math.sin(Ht)*.95),.42).normalize(),g.fog.color.copy(E.hor.value),P.material.color.copy(E.hor.value).lerp(Zn.set("#050a1f").lerp(Su.set("#5f86a0"),$e),.42);let Ot=$e>.5;m.color.set(Ot?"#fff1da":"#9fb6ff").lerp(Zn.set("#ffb070"),je*.7*$e),m.intensity=Ot?2.7*_n(.5,.9,$e)+.05:.75*_n(.5,.1,$e)+.05,m.target.position.copy(Er),m.position.copy(Er).addScaledVector(Ot?E.sd.value:E.md.value,320),p.intensity=Pt(.55,1.55,$e),p.color.set("#7f97d8").lerp(Zn.set("#dcecff"),$e),p.groundColor.set("#1d2238").lerp(Zn.set("#8f8a68"),$e);{let Zt=Tr();p.intensity+=Zt*(.35+.75*B),p.color.lerp(Zn.set("#ffe2b4"),Zt*B*.6),p.groundColor.lerp(Zn.set("#a89a80"),Zt*.5)}Z.color.setRGB(Pt(1,.13,$e),Pt(1,.2,$e),Pt(1,.36,$e)),I.color.setRGB(Pt(1,.03,$e),Pt(1,.035,$e),Pt(1,.045,$e)),y.envMapIntensity=Pt(.04,.42,$e)*(1-je*.35),k.envMapIntensity=Pt(.05,.95,$e)*(1-je*.3),C.color.setScalar(Pt(1,.8,$e)),z.opacity=.13*B;for(let Zt of j)Zt.emissiveIntensity=.55*B;tt.color.set("#59627a").lerp(Zn.set("#3a4048"),$e),T.opacity=.5*B,N.material.opacity=_n(.55,1,B),N.visible=B>.5,v.intensity=B*300,Je.material.opacity=(.15+.75*B)*(Vn?.5:1)}let ri=0;function Yd(F){let M=Ra(Yt-x.position.z);ri=pn?M:ri+(M-ri)*Math.min(1,F*5),_.material.color.copy(E.hor.value).lerp(Zn.set("#1d2740").lerp(Su.set("#ffffff"),$e),.7),!(ri<.01)&&(m.intensity*=1-ri,p.intensity=Pt(p.intensity,.85,ri),p.color.lerp(Zn.set("#ffe6bf"),ri),p.groundColor.lerp(Zn.set("#6a5c48"),ri),g.fog.color.lerp(Zn.set("#1c1915"),ri),I.color.lerp(Zn.setRGB(1,1,1),ri),y.envMapIntensity*=1-ri*.8,k.envMapIntensity*=1-ri*.85,z.opacity=Math.max(z.opacity,.13*ri),v.intensity=Math.max(v.intensity,240*ri),Je.material.opacity=Math.max(Je.material.opacity,.7*ri))}function wu(){Mu=Ia?0:s(".r3-b").offsetHeight;let F=t,M=(ft,he)=>{let Wt=s(ft);Wt.textContent!==he&&(Wt.textContent=he)},O=ft=>String(ft).padStart(2,"0"),et,B;if(F.done)et="Arrived",B=F.st[F.st.length-1][0];else if(F.halt>=0){let ft=Math.max(0,Math.round(F.left*3600));et="Stopped, leaves in "+(ft>=3600?Math.floor(ft/3600)+" h "+Math.floor(ft%3600/60)+" min":Math.floor(ft/60)+":"+O(ft%60)),B=F.st[F.halt][0]}else{let ft=Math.max(0,F.nx[2]-F.km);et=`Next stop in ${ft<10?ft.toFixed(1):Math.round(ft)} km`,B=F.nx[0]}{let ft=D(Yt+qt/2-20),he=Yt+qt/2-20,Wt=xt.find(pe=>pe[4]&&he>pe[0]&&he<pe[1]),oe=pe=>pe>=1?pe.toFixed(1)+" km":Math.round(pe*100)*10+" m";M("[data-rt]",ft?(ft[2]||"Tunnel")+", "+oe(ft[3]):Wt?Wt[4]:Rt),M("[data-ld]",F.land||"")}M("[data-v]",String(Math.round(F.kmh))),M("[data-nl]",et),M("[data-nx]",B),M("[data-q]",(F.pct*100).toFixed(1)+"%");let Ht=F.info||{},Ot=Ht.max||160,Zt=ln(F.kmh/Ot);M("[data-a]",(Ht.done||Math.round(F.km))+" km done"),M("[data-b]",(Ht.left||Math.round(Math.max(0,F.tot-F.km)))+" km left"),kc(),M("[data-mx]","up to "+Ot),s("[data-g]").setAttribute("stroke-dasharray",(Zt*100).toFixed(1)+" 100"),s("[data-h]").style.transform=`rotate(${(180*Zt-90).toFixed(1)}deg)`,M("[data-st]",Ht.status||""),M("[data-tr]",Ht.trip||""),M("[data-al]",Ht.all||""),s("[data-f]").style.width=(F.km/F.tot*100).toFixed(3)+"%"}let _o=i.details!=null?i.details:n.clientWidth>900,Ia=!1,Au=0,Tu=F=>{Ia=F,n.classList.toggle("z",F);let M=s(".r3-h");clearTimeout(Au),M.classList.toggle("y",F),F&&(r.focus({preventScroll:!0}),Au=setTimeout(()=>M.classList.remove("y"),2200))},Eu=()=>{s("[data-dt]").hidden=!_o,s("[data-i]").setAttribute("aria-pressed",_o)},s_=()=>xe==="auto"?(t.T?t.T.dl:1)<.5:xe==="night";function kc(){let F=s("[data-dn]"),M=new Date,O=String(M.getHours()).padStart(2,"0")+":"+String(M.getMinutes()).padStart(2,"0"),et=xe+O;F.dataset.k!==et&&(F.dataset.k=et,F.innerHTML=(xe==="auto"?t_:xe==="day"?e_:n_)+`<span>${xe==="auto"?"Live "+O:xe==="day"?"Day":"Night"}</span>`,F.title=xe==="auto"?"Light follows the real time of day":xe==="day"?"Always day":"Always night",F.setAttribute("aria-label",xe==="auto"?`Light: live time, ${O}. Switch to day`:xe==="day"?"Light: day. Switch to night":"Light: night. Switch to live time"))}function Cu(F){if(xs=3,F===He){Object.assign(_s[F],Ca[F]);return}Rn={p:x.position.clone(),t:Er.clone(),f:x.fov},nn=e.reduced?1:0,He=F,F===4&&Tr()>.5&&(_s[4].yaw=2.86,_s[4].pit=.06),n.querySelectorAll("[data-c]").forEach(M=>M.setAttribute("aria-pressed",+M.dataset.c===F))}function Zd(){let F=n.clientWidth,M=n.clientHeight,O=e.dpr();!F||!M||F===en&&M===En&&O===pi||(en=F,En=M,pi=O,o.setPixelRatio(O),o.setSize(F,M,!1),x.aspect=F/M)}function Ru(F){if(gs)return;Un=requestAnimationFrame(Ru);let M=e.fps();if(!M||F-Ai<1e3/M-3)return;let O=Ai?Math.min(.5,(F-Ai)/1e3):0,et=Math.min(.1,O);Ai=F,Ti+=et;let B=i.get();if(!B){i.close();return}t=B,t.key!==wt&&(bt(),pn=!0);let Ht=t.km*mt;if(Ke+=(t.kmh/3.6*(mt/1e3)-Ke)*Math.min(1,et*4),pn||Math.abs(Ht-Yt)>400){if(pn)for(let ge of[...Jt.values()])b(ge);Yt=Ht,ot(Yt,99),s(".r3-l").classList.add("x"),pn=!1}else t.halt>=0||t.done?Yt+=(Ht-Yt)*Math.min(1,et*3):(Yt+=Ke*et,Yt+=(Ht-Yt)*Math.min(1,et*1.5));ot(Yt,1),Zd();for(let ge of Jt.values())ge.g.position.set(ge.cx-yr(Yt),0,Yt-ge.s0);vn+=((t.halt>=0?t.doors:t.done&&ut.in&&ut.ti>2&&ut.ti<60?1:0)-vn)*Math.min(1,et*6);for(let ge of Te){let be=Rc(Yt,ge.off),Re=Fn(be+8,0,0),Be=Fn(be-8,0,0);if(ge.g.position.set((Re.x+Be.x)/2,Ke>1?Math.sin(Ti*6+ge.off)*.012:0,(Re.z+Be.z)/2),ge.g.rotation.y=Math.atan2(Be.x-Re.x,Be.z-Re.z),ge.sl)ge.sl[0].position.z=-vn*h.DH*.94,ge.sl[1].position.z=vn*h.DH*.94;else if(ge.d)ge.d.position.z=vn*1.24;else if(ge.leaf)for(let hn of ge.leaf)hn.rotation.y=vn*1.45}if(Aa(Yt-Ei),Ei=Yt,Me(O),i.metro&&Ye(O),He===4&&(xs+=O,!e.reduced&&!Os.size&&xs>(Tr()>.5?15:3))){let ge=_s[4],be=Tr(),Re=Math.min(1,O*1.2)*be;ge.yaw+=O*.16*_n(3,5,xs)*(1-be)+(Math.round((ge.yaw-2.86)/6.2832)*6.2832+2.86-ge.yaw)*Re,ge.pit+=(.06-ge.pit)*Re}{let ge=D(Yt+qt/2,0),be=He===3&&ge&&Yt-qt/2>ge[0]+10&&Yt+qt/2<ge[1]-70?1:0;be!==zc&&(zc=be,nn=1)}let Ot=Hd(He);if(nn<1&&Rn){nn=Math.min(1,nn+O/1.3);let ge=nn*nn*(3-2*nn);x.position.lerpVectors(Rn.p,Ot.p,ge),Er.lerpVectors(Rn.t,Ot.t,ge),x.fov=Pt(Rn.f,Ot.f,ge)}else x.position.copy(Ot.p),Er.copy(Ot.t),x.fov=Ot.f;Ea+=((He===2?Tr()*_n(.25,.9,_s[2].d)*Mu:0)-Ea)*(pn||e.reduced?1:Math.min(1,O*3)),x.lookAt(Er),Ea>1?x.setViewOffset(en,En,0,Ea,en,En):(x.clearViewOffset(),x.updateProjectionMatrix()),w.position.set(x.position.x,0,x.position.z),N.position.copy(w.position),P.position.copy(w.position);let Zt=lt(Yt),ft=(Zt[0].sn?1-Zt[2]:0)+(Zt[1].sn?Zt[2]:0);_.visible=ft>.4,_.position.copy(x.position).setY(0);let he=30+rt(Zt,"far")*1.5;if(P.scale.y=P.scale.y<5?he:P.scale.y+(he-P.scale.y)*Math.min(1,et*.4),_.scale.y=P.scale.y,qd(O),Yd(O),m.castShadow&&Pn!==He){Pn=He;let ge=m.shadow.camera,be=He===3?210:75;ge.left=ge.bottom=-be,ge.right=ge.top=be,ge.updateProjectionMatrix()}let Wt=Rc(Yt,qt/2),oe=Fn(Wt+.1,0,fe),pe=Fn(Wt+60,0,-1);v.position.copy(oe),v.target.position.copy(pe),Je.position.copy(oe),Je.lookAt(x.position),Je.visible=He!==1&&x.position.clone().sub(oe).dot(pe.sub(oe))>0,Te[0].g.visible=He!==1||nn<.85,o.render(g,x),F-zi>120&&(zi=F,wu())}let Os=new Map,vo=0,Cr=null,Jd=()=>He===0||He>=3,Iu=(F,M)=>{let O=_s[He];xs=0,Jd()?(O.yaw+=F,O.pit=ln(O.pit+M,He===3?.2:He===4?-.04:.03,1.5)):(O.yaw=ln(O.yaw-F*.5,-.9,.9),O.pit=ln(O.pit-M*.4,-.16,.14))},Gc=F=>{let M=_s[He];xs=0,He===0?M.d=ln(M.d*F,9,90):He===4?M.d=ln(M.d*F,6.5,260):He===2?M.d=ln(M.d*F,.24,1.8):He===3&&(M.d=ln(M.d*F,70,330))};r.addEventListener("pointerdown",F=>{try{r.setPointerCapture(F.pointerId)}catch{}Os.set(F.pointerId,[F.clientX,F.clientY]),vo=0,Cr=Os.size===1&&F.button===0?[F.clientX,F.clientY,F.timeStamp]:null}),r.addEventListener("pointermove",F=>{let M=Os.get(F.pointerId);if(!M)return;let O=F.clientX-M[0],et=F.clientY-M[1];if(Os.set(F.pointerId,[F.clientX,F.clientY]),Os.size===2){let[B,Ht]=[...Os.values()],Ot=Math.hypot(B[0]-Ht[0],B[1]-Ht[1]);vo&&Gc(vo/Ot),vo=Ot}else Iu(O*.006,et*.005)});let Pu=F=>{Os.delete(F.pointerId),vo=0};r.addEventListener("pointerup",F=>{Pu(F),Cr&&F.timeStamp-Cr[2]<350&&Math.hypot(F.clientX-Cr[0],F.clientY-Cr[1])<8&&Tu(!Ia),Cr=null}),r.addEventListener("pointercancel",Pu),r.addEventListener("wheel",F=>{F.preventDefault(),Gc(Math.exp(F.deltaY*.001))},{passive:!1}),n.addEventListener("click",F=>{let M=F.target.closest("button");M&&(M.dataset.c!=null?Cu(+M.dataset.c):M.hasAttribute("data-tt")?i.timetable():M.hasAttribute("data-i")?(_o=!_o,Eu(),i.onDetails&&i.onDetails(_o)):M.hasAttribute("data-x")?i.close():M.hasAttribute("data-dn")&&(xe={auto:"day",day:"night",night:"auto"}[xe],kc()))});function Lu(F){if(document.querySelector("dialog[open]"))return;let M=document.activeElement,O={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[F.key];if(Ia&&(F.key==="Escape"||F.key==="Tab"))F.preventDefault(),Tu(!1);else if(F.key==="Escape")F.preventDefault(),i.close();else if(/^[1-5]$/.test(F.key))Cu(+F.key-1);else if(O&&M===r)F.preventDefault(),Iu(...O);else if(M===r&&/^[+=-]$/.test(F.key))Gc(F.key==="-"?1.1:.9);else if(F.key==="Tab"){let et=[...n.querySelectorAll("button,canvas")],B=et.indexOf(M);F.preventDefault(),et[(B+(F.shiftKey?et.length-1:1)+et.length)%et.length].focus()}F.stopImmediatePropagation()}addEventListener("keydown",Lu,!0),r.addEventListener("webglcontextlost",F=>{F.preventDefault(),gs||i.close("lost")}),Eu(),kc(),bt(),wu(),s("[data-x]").focus({preventScroll:!0});let $d=setTimeout(()=>{Un=requestAnimationFrame(Ru)},60);return{el:n,close(){if(!gs){gs=!0,clearTimeout($d),cancelAnimationFrame(Un),removeEventListener("keydown",Lu,!0);for(let F of[...Jt.values()])b(F);for(let F of We)F.dispose();for(let F of[w,N,P,_])F.geometry.dispose(),F.material.dispose();for(let F of[ht,W,Z,nt,tt,y,I,T,z,V,Ct,S,it])F.dispose();m.shadow.dispose(),o.dispose(),o.forceContextLoss(),n.remove()}},info:()=>({calls:o.info.render.calls,tris:o.info.render.triangles,chunks:Jt.size,geo:o.info.memory.geometries,tex:o.info.memory.textures})}}export{NM as open};
