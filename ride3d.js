/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js ecf647a784e6. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */
var zd=0,kf=1,Gd=2;var ao=1,Vd=2,sa=3,zr=0,Ti=1,Vi=2,co=0,ra=1,Gr=2,zf=3,Gf=4,Hd=5;var lo=100,Wd=101,Xd=102,qd=103,Yd=104,Zd=200,Jd=201,$d=202,jd=203,Vf=204,Hf=205,Kd=206,Qd=207,tp=208,ep=209,np=210,ip=211,sp=212,rp=213,op=214,fl=0,ul=1,dl=2,Wo=3,pl=4,ml=5,gl=6,xl=7,Vl=0,ap=1,cp=2,Xs=0,Wf=1,Xf=2,qf=3,Yf=4,Zf=5,Jf=6,$f=7;var jf=300,ho=301,oa=302,aa=303,Hl=304,Xo=1e3,Bs=1001,_l=1002,_i=1003,lp=1004;var lc=1005;var ki=1006,Wl=1007;var pr=1008;var Hi=1009,Kf=1010,Qf=1011,ca=1012,Xl=1013,As=1014,ms=1015,Ts=1016,ql=1017,Yl=1018,fo=1020,tu=35902,eu=35899,nu=1021,iu=1022,Es=1023,fr=1026,mr=1027,Zl=1028,Jl=1029,Vr=1030,$l=1031;var jl=1033,hc=33776,fc=33777,uc=33778,dc=33779,Kl=35840,Ql=35841,th=35842,eh=35843,nh=36196,ih=37492,sh=37496,rh=37488,oh=37489,pc=37490,ah=37491,ch=37808,lh=37809,hh=37810,fh=37811,uh=37812,dh=37813,ph=37814,mh=37815,gh=37816,xh=37817,_h=37818,yh=37819,vh=37820,Mh=37821,bh=36492,Sh=36494,wh=36495,Ah=36283,Th=36284,mc=36285,Eh=36286;var ka=2300,yl=2301,ll=2302,If=2303,Pf=2400,Lf=2401,Df=2402;var hp=3200;var gc=0,fp=1,gr="",Ai="srgb",za="srgb-linear",Ga="linear",Cn="srgb";var hl=7680;var up=519,dp=512,pp=513,mp=514,su=515,gp=516,xp=517,ru=518,ou=519,_p=35044;var au="300 es",ps=2e3,qo=2001;function W0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function X0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yp(){let i=Va("canvas");return i.style.display="block",i}var ld={},Yo=null;function cu(...i){let t="THREE."+i.shift();Yo?Yo("log",t,...i):console.log(t,...i)}function vp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=vp(i);let t="THREE."+i.shift();if(Yo)Yo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function sn(...i){i=vp(i);let t="THREE."+i.shift();if(Yo)Yo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ba(...i){let t=i.join(" ");t in ld||(ld[t]=!0,Ke(...i))}function Mp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bp={[fl]:fl,[dl]:gl,[pl]:pl,[Wo]:ml,[ul]:ul,[gl]:dl,[xl]:xl,[ml]:Wo},ks=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var af=Math.PI/180,Ha=180/Math.PI;function xc(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ri[i&255]+Ri[i>>8&255]+Ri[i>>16&255]+Ri[i>>24&255]+"-"+Ri[t&255]+Ri[t>>8&255]+"-"+Ri[t>>16&15|64]+Ri[t>>24&255]+"-"+Ri[e&63|128]+Ri[e>>8&255]+"-"+Ri[e>>16&255]+Ri[e>>24&255]+Ri[n&255]+Ri[n>>8&255]+Ri[n>>16&255]+Ri[n>>24&255]).toLowerCase()}function Sn(i,t,e){return Math.max(t,Math.min(e,i))}function q0(i,t){return(i%t+t)%t}function cf(i,t,e){return(1-e)*i+e*t}function Sp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Y0(i,t){if(t.constructor===Float32Array)return i;let e=lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Z0(i,t){if(t.constructor===Float32Array)return i;let e=lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var pu=class pu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Sn(this.x,t.x,e.x),this.y=Sn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Sn(this.x,t,e),this.y=Sn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pu.prototype.isVector2=!0;var bn=pu,zs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*x;m<0&&(f=-f,u=-u,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let w=Math.acos(m),O=Math.sin(w);g=Math.sin(g*w)/O,a=Math.sin(a*w)/O,l=l*g+f*a,c=c*g+u*a,h=h*g+p*a,d=d*g+x*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+p*a,d=d*g+x*a;let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-a*u,t[e+2]=c*p+h*u+a*f-l*d,t[e+3]=h*p-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),u=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mu=class mu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Sn(this.x,t.x,e.x),this.y=Sn(this.y,t.y,e.y),this.z=Sn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Sn(this.x,t,e),this.y=Sn(this.y,t,e),this.z=Sn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lf.copy(this).projectOnVector(t),this.sub(lf)}reflect(t){return this.sub(lf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mu.prototype.isVector3=!0;var kt=mu,lf=new kt,hd=new zs,gu=class gu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],x=s[0],m=s[3],g=s[6],w=s[1],O=s[4],P=s[7],G=s[2],D=s[5],b=s[8];return r[0]=o*x+a*w+l*G,r[3]=o*m+a*O+l*D,r[6]=o*g+a*P+l*b,r[1]=c*x+h*w+d*G,r[4]=c*m+h*O+d*D,r[7]=c*g+h*P+d*b,r[2]=f*x+u*w+p*G,r[5]=f*m+u*O+p*D,r[8]=f*g+u*P+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,p=e*d+n*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ba("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hf.makeScale(t,e)),this}rotate(t){return Ba("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hf.makeRotation(-t)),this}translate(t,e){return Ba("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};gu.prototype.isMatrix3=!0;var rn=gu,hf=new rn,fd=new rn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ud=new rn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J0(){let i={enabled:!0,workingColorSpace:za,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Cn&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Cn&&(s.r=Ho(s.r),s.g=Ho(s.g),s.b=Ho(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gr?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[za]:{primaries:t,whitePoint:n,transfer:Ga,toXYZ:fd,fromXYZ:ud,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ai},outputColorSpaceConfig:{drawingBufferColorSpace:Ai}},[Ai]:{primaries:t,whitePoint:n,transfer:Cn,toXYZ:fd,fromXYZ:ud,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ai}}}),i}var Mn=J0();function hr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ho(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Co,vl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Co===void 0&&(Co=Va("canvas")),Co.width=t.width,Co.height=t.height;let s=Co.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Co}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Va("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hr(e[n]/255)*255):e[n]=hr(e[n]);return{data:e,width:t.width,height:t.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$0=0,Zo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=xc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ff(s[o].image)):r.push(ff(s[o]))}else r=ff(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ff(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var j0=0,uf=new kt,zi=class i extends ks{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bs,s=Bs,r=ki,o=pr,a=Es,l=Hi,c=i.DEFAULT_ANISOTROPY,h=gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=xc(),this.name="",this.source=new Zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bn(0,0),this.repeat=new bn(1,1),this.center=new bn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uf).x}get height(){return this.source.getSize(uf).y}get depth(){return this.source.getSize(uf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ke(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ke(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xo:t.x=t.x-Math.floor(t.x);break;case Bs:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xo:t.y=t.y-Math.floor(t.y);break;case Bs:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zi.DEFAULT_IMAGE=null;zi.DEFAULT_MAPPING=jf;zi.DEFAULT_ANISOTROPY=1;var xu=class xu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(c+1)/2,P=(u+1)/2,G=(g+1)/2,D=(h+f)/4,b=(d+x)/4,C=(p+m)/4;return O>P&&O>G?O<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(O),s=D/n,r=b/n):P>G?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=D/s,r=C/s):G<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),n=b/r,s=C/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-p)/w,this.y=(d-x)/w,this.z=(f-h)/w,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Sn(this.x,t.x,e.x),this.y=Sn(this.y,t.y,e.y),this.z=Sn(this.z,t.z,e.z),this.w=Sn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Sn(this.x,t,e),this.y=Sn(this.y,t,e),this.z=Sn(this.z,t,e),this.w=Sn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xu.prototype.isVector4=!0;var Wn=xu,Ml=class extends ks{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ki,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Wn(0,0,t,e),this.scissorTest=!1,this.viewport=new Wn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ki,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},es=class extends Ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wa=class extends zi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends zi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gl=class Gl{constructor(t,e,n,s,r,o,a,l,c,h,d,f,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,u,p,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,f,u,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Io.setFromMatrixColumn(t,0).length(),r=1/Io.setFromMatrixColumn(t,1).length(),o=1/Io.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=c*h,x=c*d;e[0]=f+x*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=c*h,x=c*d;e[0]=f-x*a,e[4]=-o*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*d,e[8]=p*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-x*d}else if(t.order==="XZY"){let f=o*l,u=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=o*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(K0,t,Q0)}lookAt(t,e,n){let s=this.elements;return Qi.subVectors(t,e),Qi.lengthSq()===0&&(Qi.z=1),Qi.normalize(),Ir.crossVectors(n,Qi),Ir.lengthSq()===0&&(Math.abs(n.z)===1?Qi.x+=1e-4:Qi.z+=1e-4,Qi.normalize(),Ir.crossVectors(n,Qi)),Ir.normalize(),Bc.crossVectors(Qi,Ir),s[0]=Ir.x,s[4]=Bc.x,s[8]=Qi.x,s[1]=Ir.y,s[5]=Bc.y,s[9]=Qi.y,s[2]=Ir.z,s[6]=Bc.z,s[10]=Qi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],x=n[6],m=n[10],g=n[14],w=n[3],O=n[7],P=n[11],G=n[15],D=s[0],b=s[4],C=s[8],et=s[12],j=s[1],W=s[5],V=s[9],X=s[13],v=s[2],L=s[6],J=s[10],N=s[14],k=s[3],T=s[7],F=s[11],z=s[15];return r[0]=o*D+a*j+l*v+c*k,r[4]=o*b+a*W+l*L+c*T,r[8]=o*C+a*V+l*J+c*F,r[12]=o*et+a*X+l*N+c*z,r[1]=h*D+d*j+f*v+u*k,r[5]=h*b+d*W+f*L+u*T,r[9]=h*C+d*V+f*J+u*F,r[13]=h*et+d*X+f*N+u*z,r[2]=p*D+x*j+m*v+g*k,r[6]=p*b+x*W+m*L+g*T,r[10]=p*C+x*V+m*J+g*F,r[14]=p*et+x*X+m*N+g*z,r[3]=w*D+O*j+P*v+G*k,r[7]=w*b+O*W+P*L+G*T,r[11]=w*C+O*V+P*J+G*F,r[15]=w*et+O*X+P*N+G*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],w=l*u-c*f,O=a*u-c*d,P=a*f-l*d,G=o*u-c*h,D=o*f-l*h,b=o*d-a*h;return e*(x*w-m*O+g*P)-n*(p*w-m*G+g*D)+s*(p*O-x*G+g*b)-r*(p*P-x*D+m*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],w=e*a-n*o,O=e*l-s*o,P=e*c-r*o,G=n*l-s*a,D=n*c-r*a,b=s*c-r*l,C=h*x-d*p,et=h*m-f*p,j=h*g-u*p,W=d*m-f*x,V=d*g-u*x,X=f*g-u*m,v=w*X-O*V+P*W+G*j-D*et+b*C;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/v;return t[0]=(a*X-l*V+c*W)*L,t[1]=(s*V-n*X-r*W)*L,t[2]=(x*b-m*D+g*G)*L,t[3]=(f*D-d*b-u*G)*L,t[4]=(l*j-o*X-c*et)*L,t[5]=(e*X-s*j+r*et)*L,t[6]=(m*P-p*b-g*O)*L,t[7]=(h*b-f*P+u*O)*L,t[8]=(o*V-a*j+c*C)*L,t[9]=(n*j-e*V-r*C)*L,t[10]=(p*D-x*P+g*w)*L,t[11]=(d*P-h*D-u*w)*L,t[12]=(a*et-o*W-l*C)*L,t[13]=(e*W-n*et+s*C)*L,t[14]=(x*O-p*G-m*w)*L,t[15]=(h*G-d*O+f*w)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,p=r*d,x=o*h,m=o*d,g=a*d,w=l*c,O=l*h,P=l*d,G=n.x,D=n.y,b=n.z;return s[0]=(1-(x+g))*G,s[1]=(u+P)*G,s[2]=(p-O)*G,s[3]=0,s[4]=(u-P)*D,s[5]=(1-(f+g))*D,s[6]=(m+w)*D,s[7]=0,s[8]=(p+O)*b,s[9]=(m-w)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Io.set(s[0],s[1],s[2]).length(),a=Io.set(s[4],s[5],s[6]).length(),l=Io.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ys.copy(this);let c=1/o,h=1/a,d=1/l;return ys.elements[0]*=c,ys.elements[1]*=c,ys.elements[2]*=c,ys.elements[4]*=h,ys.elements[5]*=h,ys.elements[6]*=h,ys.elements[8]*=d,ys.elements[9]*=d,ys.elements[10]*=d,e.setFromRotationMatrix(ys),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ps,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===ps)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===qo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ps,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===ps)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===qo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Gl.prototype.isMatrix4=!0;var wn=Gl,Io=new kt,ys=new wn,K0=new kt(0,0,0),Q0=new kt(1,1,1),Ir=new kt,Bc=new kt,Qi=new kt,dd=new wn,pd=new zs,Gs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Sn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pd.setFromEuler(this),this.setFromQuaternion(pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gs.DEFAULT_ORDER="XYZ";var Xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tm=0,md=new kt,Po=new zs,rr=new wn,kc=new kt,Pa=new kt,em=new kt,nm=new zs,gd=new kt(1,0,0),xd=new kt(0,1,0),_d=new kt(0,0,1),yd={type:"added"},im={type:"removed"},Lo={type:"childadded",child:null},df={type:"childremoved",child:null},ci=class i extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=xc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new kt,e=new Gs,n=new zs,s=new kt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wn},normalMatrix:{value:new rn}}),this.matrix=new wn,this.matrixWorld=new wn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Po.setFromAxisAngle(t,e),this.quaternion.multiply(Po),this}rotateOnWorldAxis(t,e){return Po.setFromAxisAngle(t,e),this.quaternion.premultiply(Po),this}rotateX(t){return this.rotateOnAxis(gd,t)}rotateY(t){return this.rotateOnAxis(xd,t)}rotateZ(t){return this.rotateOnAxis(_d,t)}translateOnAxis(t,e){return md.copy(t).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gd,t)}translateY(t){return this.translateOnAxis(xd,t)}translateZ(t){return this.translateOnAxis(_d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kc.copy(t):kc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(Pa,kc,this.up):rr.lookAt(kc,Pa,this.up),this.quaternion.setFromRotationMatrix(rr),s&&(rr.extractRotation(s.matrixWorld),Po.setFromRotationMatrix(rr),this.quaternion.premultiply(Po.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(sn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yd),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null):sn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(im),df.child=t,this.dispatchEvent(df),df.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rr.multiply(t.parent.matrixWorld)),t.applyMatrix4(rr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yd),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,t,em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,nm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ci.DEFAULT_UP=new kt(0,1,0);ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},sm={type:"move"},Jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new kt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new kt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new kt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new kt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},zc={h:0,s:0,l:0};function pf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ze=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Mn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Mn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Mn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Mn.workingColorSpace){if(t=q0(t,1),e=Sn(e,0,1),n=Sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=pf(o,r,t+1/3),this.g=pf(o,r,t),this.b=pf(o,r,t-1/3)}return Mn.colorSpaceToWorking(this,s),this}setStyle(t,e=Ai){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ke("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ke("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ai){let n=wp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ke("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}copyLinearToSRGB(t){return this.r=Ho(t.r),this.g=Ho(t.g),this.b=Ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ai){return Mn.workingToColorSpace(Ci.copy(this),t),Math.round(Sn(Ci.r*255,0,255))*65536+Math.round(Sn(Ci.g*255,0,255))*256+Math.round(Sn(Ci.b*255,0,255))}getHexString(t=Ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Mn.workingColorSpace){Mn.workingToColorSpace(Ci.copy(this),e);let n=Ci.r,s=Ci.g,r=Ci.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Mn.workingColorSpace){return Mn.workingToColorSpace(Ci.copy(this),e),t.r=Ci.r,t.g=Ci.g,t.b=Ci.b,t}getStyle(t=Ai){Mn.workingToColorSpace(Ci.copy(this),t);let e=Ci.r,n=Ci.g,s=Ci.b;return t!==Ai?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pr),this.setHSL(Pr.h+t,Pr.s+e,Pr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pr),t.getHSL(zc);let n=cf(Pr.h,zc.h,e),s=cf(Pr.s,zc.s,e),r=cf(Pr.l,zc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ci=new Ze;Ze.NAMES=wp;var qa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ze(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ya=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gs,this.environmentIntensity=1,this.environmentRotation=new Gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vs=new kt,or=new kt,mf=new kt,ar=new kt,Do=new kt,No=new kt,vd=new kt,gf=new kt,xf=new kt,_f=new kt,yf=new Wn,vf=new Wn,Mf=new Wn,Ur=class i{constructor(t=new kt,e=new kt,n=new kt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vs.subVectors(t,e),s.cross(vs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vs.subVectors(s,e),or.subVectors(n,e),mf.subVectors(t,e);let o=vs.dot(vs),a=vs.dot(or),l=vs.dot(mf),c=or.dot(or),h=or.dot(mf),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ar)===null?!1:ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ar)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ar.x),l.addScaledVector(o,ar.y),l.addScaledVector(a,ar.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return yf.setScalar(0),vf.setScalar(0),Mf.setScalar(0),yf.fromBufferAttribute(t,e),vf.fromBufferAttribute(t,n),Mf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yf,r.x),o.addScaledVector(vf,r.y),o.addScaledVector(Mf,r.z),o}static isFrontFacing(t,e,n,s){return vs.subVectors(n,e),or.subVectors(t,e),vs.cross(or).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vs.subVectors(this.c,this.b),or.subVectors(this.a,this.b),vs.cross(or).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Do.subVectors(s,n),No.subVectors(r,n),gf.subVectors(t,n);let l=Do.dot(gf),c=No.dot(gf);if(l<=0&&c<=0)return e.copy(n);xf.subVectors(t,s);let h=Do.dot(xf),d=No.dot(xf);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Do,o);_f.subVectors(t,r);let u=Do.dot(_f),p=No.dot(_f);if(p>=0&&u<=p)return e.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(No,a);let m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return vd.subVectors(r,s),a=(d-h)/(d-h+(u-p)),e.copy(s).addScaledVector(vd,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(Do,o).addScaledVector(No,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vs=class{constructor(t=new kt(1/0,1/0,1/0),e=new kt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ms.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ms.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ms.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ms):Ms.fromBufferAttribute(r,o),Ms.applyMatrix4(t.matrixWorld),this.expandByPoint(Ms);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gc.copy(n.boundingBox)),Gc.applyMatrix4(t.matrixWorld),this.union(Gc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ms),Ms.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(La),Vc.subVectors(this.max,La),Uo.subVectors(t.a,La),Fo.subVectors(t.b,La),Oo.subVectors(t.c,La),Lr.subVectors(Fo,Uo),Dr.subVectors(Oo,Fo),no.subVectors(Uo,Oo);let e=[0,-Lr.z,Lr.y,0,-Dr.z,Dr.y,0,-no.z,no.y,Lr.z,0,-Lr.x,Dr.z,0,-Dr.x,no.z,0,-no.x,-Lr.y,Lr.x,0,-Dr.y,Dr.x,0,-no.y,no.x,0];return!bf(e,Uo,Fo,Oo,Vc)||(e=[1,0,0,0,1,0,0,0,1],!bf(e,Uo,Fo,Oo,Vc))?!1:(Hc.crossVectors(Lr,Dr),e=[Hc.x,Hc.y,Hc.z],bf(e,Uo,Fo,Oo,Vc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ms).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ms).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cr=[new kt,new kt,new kt,new kt,new kt,new kt,new kt,new kt],Ms=new kt,Gc=new Vs,Uo=new kt,Fo=new kt,Oo=new kt,Lr=new kt,Dr=new kt,no=new kt,La=new kt,Vc=new kt,Hc=new kt,io=new kt;function bf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){io.fromArray(i,r);let a=s.x*Math.abs(io.x)+s.y*Math.abs(io.y)+s.z*Math.abs(io.z),l=t.dot(io),c=e.dot(io),h=n.dot(io);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var oi=new kt,Wc=new bn,rm=0,Ss=class extends ks{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_p,this.updateRanges=[],this.gpuType=ms,this.version=0,this._normalizationScale=t!==void 0?lu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wc.fromBufferAttribute(this,e),Wc.applyMatrix3(t),this.setXY(e,Wc.x,Wc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix3(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Y0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Z0(t,this.array)}};var Za=class extends Ss{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ja=class extends Ss{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ln=class extends Ss{constructor(t,e,n){super(new Float32Array(t),e,n)}},om=new Vs,Da=new kt,Sf=new kt,Hs=class{constructor(t=new kt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):om.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Da.subVectors(t,this.center);let e=Da.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Da,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Da.copy(t.center).add(Sf)),this.expandByPoint(Da.copy(t.center).sub(Sf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},am=0,ds=new wn,wf=new ci,Bo=new kt,ts=new Vs,Na=new Vs,xi=new kt,Xn=class i extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=xc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(W0(t)?Ja:Za)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ds.makeRotationFromQuaternion(t),this.applyMatrix4(ds),this}rotateX(t){return ds.makeRotationX(t),this.applyMatrix4(ds),this}rotateY(t){return ds.makeRotationY(t),this.applyMatrix4(ds),this}rotateZ(t){return ds.makeRotationZ(t),this.applyMatrix4(ds),this}translate(t,e,n){return ds.makeTranslation(t,e,n),this.applyMatrix4(ds),this}scale(t,e,n){return ds.makeScale(t,e,n),this.applyMatrix4(ds),this}lookAt(t){return wf.lookAt(t),wf.updateMatrix(),this.applyMatrix4(wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bo).negate(),this.translate(Bo.x,Bo.y,Bo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ln(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){sn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new kt(-1/0,-1/0,-1/0),new kt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ts.setFromBufferAttribute(r),this.morphTargetsRelative?(xi.addVectors(this.boundingBox.min,ts.min),this.boundingBox.expandByPoint(xi),xi.addVectors(this.boundingBox.max,ts.max),this.boundingBox.expandByPoint(xi)):(this.boundingBox.expandByPoint(ts.min),this.boundingBox.expandByPoint(ts.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&sn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){sn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new kt,1/0);return}if(t){let n=this.boundingSphere.center;if(ts.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Na.setFromBufferAttribute(a),this.morphTargetsRelative?(xi.addVectors(ts.min,Na.min),ts.expandByPoint(xi),xi.addVectors(ts.max,Na.max),ts.expandByPoint(xi)):(ts.expandByPoint(Na.min),ts.expandByPoint(Na.max))}ts.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xi.fromBufferAttribute(a,c),l&&(Bo.fromBufferAttribute(t,c),xi.add(Bo)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&sn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){sn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ss(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let et=0;et<n.count;et++)a[et]=new kt,l[et]=new kt;let h=new kt,d=new kt,f=new kt,u=new bn,p=new bn,x=new bn,m=new kt,g=new kt;function w(et,j,W){c[et]=c[j]=c[W]=1,h.fromBufferAttribute(n,et),d.fromBufferAttribute(n,j),f.fromBufferAttribute(n,W),u.fromBufferAttribute(r,et),p.fromBufferAttribute(r,j),x.fromBufferAttribute(r,W),d.sub(h),f.sub(h),p.sub(u),x.sub(u);let V=1/(p.x*x.y-x.x*p.y);isFinite(V)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(V),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(V),a[et].add(m),a[j].add(m),a[W].add(m),l[et].add(g),l[j].add(g),l[W].add(g))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let et=0,j=O.length;et<j;++et){let W=O[et],V=W.start,X=W.count;for(let v=V,L=V+X;v<L;v+=3)w(t.getX(v+0),t.getX(v+1),t.getX(v+2))}let P=new kt,G=new kt,D=new kt,b=new kt;function C(et){D.fromBufferAttribute(s,et),b.copy(D);let j=a[et];P.copy(j),P.sub(D.multiplyScalar(D.dot(j))).normalize(),G.crossVectors(b,j);let V=G.dot(l[et])<0?-1:1;o.setXYZW(et,P.x,P.y,P.z,V)}for(let et=0,j=n.count;et<j;++et)c[et]&&C(et);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ss(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new kt,r=new kt,o=new kt,a=new kt,l=new kt,c=new kt,h=new kt,d=new kt;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[u++]}return new Ss(f,h,d)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Af=new kt,cm=new kt,lm=new rn,bs=class{constructor(t=new kt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Af.subVectors(n,e).cross(cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Af),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lm.getNormalMatrix(t),s=this.coplanarPoint(Af).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hm=0,ws=class extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=xc(),this.name="",this.type="Material",this.blending=ra,this.side=zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vf,this.blendDst=Hf,this.blendEquation=lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ke(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ke(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bn().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bn().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var lr=new kt,Tf=new kt,Xc=new kt,qc=new kt,$o=class{constructor(t=new kt,e=new kt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,lr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=lr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(lr.copy(this.origin).addScaledVector(this.direction,e),lr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tf.copy(t).add(e).multiplyScalar(.5),Xc.copy(e).sub(t).normalize(),qc.copy(this.origin).sub(Tf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xc),a=qc.dot(this.direction),l=-qc.dot(Xc),c=qc.lengthSq(),h=Math.abs(1-o*o),d,f,u,p;if(h>0)if(d=o*l-a,f=o*a-l,p=r*h,d>=0)if(f>=-p)if(f<=p){let x=1/h;d*=x,f*=x,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Tf).addScaledVector(Xc,f),u}intersectSphere(t,e){if(t.radius<0)return null;lr.subVectors(t.center,this.origin);let n=lr.dot(this.direction),s=lr.dot(lr)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,lr)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,w=n.y-o.y,O=n.z-o.z,P=Math.abs(l),G=Math.abs(c),D=Math.abs(h),b,C,et,j,W,V,X,v,L,J,N,k;if(P>=G&&P>=D?(et=l,V=d,L=p,k=g,l>=0?(b=c,C=h,j=f,W=u,X=x,v=m,J=w,N=O):(b=h,C=c,j=u,W=f,X=m,v=x,J=O,N=w)):G>=D?(et=c,V=f,L=x,k=w,c>=0?(b=h,C=l,j=u,W=d,X=m,v=p,J=O,N=g):(b=l,C=h,j=d,W=u,X=p,v=m,J=g,N=O)):(et=h,V=u,L=m,k=O,h>=0?(b=l,C=c,j=d,W=f,X=p,v=x,J=g,N=w):(b=c,C=l,j=f,W=d,X=x,v=p,J=w,N=g)),et===0)return null;let T=b/et,F=C/et,z=1/et,it=j-T*V,Tt=W-F*V,st=X-T*L,It=v-F*L,Rt=J-T*k,Ut=N-F*k,Wt=Rt*It-Ut*st,ct=it*Ut-Tt*Rt,zt=st*Tt-It*it;if(s){if(Wt<0||ct<0||zt<0)return null}else if((Wt<0||ct<0||zt<0)&&(Wt>0||ct>0||zt>0))return null;let q=Wt+ct+zt;if(q===0)return null;let H=z*(Wt*V+ct*L+zt*k);return(q>0?H<0:H>0)?null:this.at(H/q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ni=class extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gs,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Md=new wn,so=new $o,Yc=new Hs,bd=new kt,Zc=new kt,Jc=new kt,$c=new kt,Ef=new kt,jc=new kt,Sd=new kt,Kc=new kt,yn=class extends ci{constructor(t=new Xn,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){jc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Ef.fromBufferAttribute(d,t),o?jc.addScaledVector(Ef,h):jc.addScaledVector(Ef.sub(e),h))}e.add(jc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(r),so.copy(t.ray).recast(t.near),!(Yc.containsPoint(so.origin)===!1&&(so.intersectSphere(Yc,bd)===null||so.origin.distanceToSquared(bd)>(t.far-t.near)**2))&&(Md.copy(r).invert(),so.copy(t.ray).applyMatrix4(Md),!(n.boundingBox!==null&&so.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,so)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],w=Math.max(m.start,u.start),O=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let P=w,G=O;P<G;P+=3){let D=a.getX(P),b=a.getX(P+1),C=a.getX(P+2);s=Qc(this,g,t,n,c,h,d,D,b,C),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let w=a.getX(m),O=a.getX(m+1),P=a.getX(m+2);s=Qc(this,o,t,n,c,h,d,w,O,P),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],w=Math.max(m.start,u.start),O=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let P=w,G=O;P<G;P+=3){let D=P,b=P+1,C=P+2;s=Qc(this,g,t,n,c,h,d,D,b,C),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let w=m,O=m+1,P=m+2;s=Qc(this,o,t,n,c,h,d,w,O,P),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function fm(i,t,e,n,s,r,o,a){let l;if(t.side===Ti?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===zr,a),l===null)return null;Kc.copy(a),Kc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Kc);return c<e.near||c>e.far?null:{distance:c,point:Kc.clone(),object:i}}function Qc(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Zc),i.getVertexPosition(l,Jc),i.getVertexPosition(c,$c);let h=fm(i,t,e,n,Zc,Jc,$c,Sd);if(h){let d=new kt;Ur.getBarycoord(Sd,Zc,Jc,$c,d),s&&(h.uv=Ur.getInterpolatedAttribute(s,a,l,c,d,new bn)),r&&(h.uv1=Ur.getInterpolatedAttribute(r,a,l,c,d,new bn)),o&&(h.normal=Ur.getInterpolatedAttribute(o,a,l,c,d,new kt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new kt,materialIndex:0};Ur.getNormal(Zc,Jc,$c,f.normal),h.face=f,h.barycoord=d}return h}var $a=class extends zi{constructor(t=null,e=1,n=1,s,r,o,a,l,c=_i,h=_i,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ja=class extends Ss{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ko=new wn,wd=new wn,tl=[],Ad=new Vs,um=new wn,Ua=new yn,Fa=new Hs,Ws=class extends yn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ja(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,um)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ko),Ad.copy(t.boundingBox).applyMatrix4(ko),this.boundingBox.union(Ad)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ko),Fa.copy(t.boundingSphere).applyMatrix4(ko),this.boundingSphere.union(Fa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(n),t.ray.intersectsSphere(Fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ko),wd.multiplyMatrices(n,ko),Ua.matrixWorld=wd,Ua.raycast(t,tl);for(let o=0,a=tl.length;o<a;o++){let l=tl[o];l.instanceId=r,l.object=this,e.push(l)}tl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ja(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $a(new Float32Array(s*this.count),s,this.count,Zl,ms));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ro=new Hs,dm=new bn(.5,.5),el=new kt,Fr=class{constructor(t=new bs,e=new bs,n=new bs,s=new bs,r=new bs,o=new bs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ps,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],x=r[9],m=r[10],g=r[11],w=r[12],O=r[13],P=r[14],G=r[15];if(s[0].setComponents(c-o,u-h,g-p,G-w).normalize(),s[1].setComponents(c+o,u+h,g+p,G+w).normalize(),s[2].setComponents(c+a,u+d,g+x,G+O).normalize(),s[3].setComponents(c-a,u-d,g-x,G-O).normalize(),n)s[4].setComponents(l,f,m,P).normalize(),s[5].setComponents(c-l,u-f,g-m,G-P).normalize();else if(s[4].setComponents(c-l,u-f,g-m,G-P).normalize(),e===ps)s[5].setComponents(c+l,u+f,g+m,G+P).normalize();else if(e===qo)s[5].setComponents(l,f,m,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ro.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ro.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ro)}intersectsSprite(t){ro.center.set(0,0,0);let e=dm.distanceTo(t.center);return ro.radius=.7071067811865476+e,ro.applyMatrix4(t.matrixWorld),this.intersectsSphere(ro)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(el.x=s.normal.x>0?t.max.x:t.min.x,el.y=s.normal.y>0?t.max.y:t.min.y,el.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new wn,Sl=class i{constructor(){this.coordinateSystem=ps,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fr),n[s].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var jo=class extends ws{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wl=new kt,Al=new kt,Ed=new wn,Oa=new $o,nl=new Hs,Rf=new kt,Rd=new kt,Tl=class extends ci{constructor(t=new Xn,e=new jo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)wl.fromBufferAttribute(e,s-1),Al.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wl.distanceTo(Al);t.setAttribute("lineDistance",new ln(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,t.ray.intersectsSphere(nl)===!1)return;Ed.copy(s).invert(),Oa.copy(t.ray).applyMatrix4(Ed);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=c){let g=h.getX(x),w=h.getX(x+1),O=il(this,t,Oa,l,g,w,x);O&&e.push(O)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(u),g=il(this,t,Oa,l,x,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=c){let g=il(this,t,Oa,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=il(this,t,Oa,l,p-1,u,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function il(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(wl.fromBufferAttribute(a,s),Al.fromBufferAttribute(a,r),e.distanceSqToSegment(wl,Al,Rf,Rd)>n)return;Rf.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Rf);if(!(c<t.near||c>t.far))return{distance:c,point:Rd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Cd=new kt,Id=new kt,Ko=class extends Tl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Cd.fromBufferAttribute(e,s),Id.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cd.distanceTo(Id);t.setAttribute("lineDistance",new ln(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oo=class extends ws{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pd=new wn,Nf=new $o,sl=new Hs,rl=new kt,Qo=class extends ci{constructor(t=new Xn,e=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,t.ray.intersectsSphere(sl)===!1)return;Pd.copy(s).invert(),Nf.copy(t.ray).applyMatrix4(Pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=f,x=u;p<x;p++){let m=c.getX(p);rl.fromBufferAttribute(d,m),Ld(rl,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let p=f,x=u;p<x;p++)rl.fromBufferAttribute(d,p),Ld(rl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ld(i,t,e,n,s,r,o){let a=Nf.distanceSqToPoint(i);if(a<e){let l=new kt;Nf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ka=class extends zi{constructor(t=[],e=ho,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ta=class extends zi{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ur=class extends zi{constructor(t,e,n=As,s,r,o,a=_i,l=_i,c,h=fr,d=1){if(h!==fr&&h!==mr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qa=class extends ur{constructor(t,e=As,n=ho,s,r,o=_i,a=_i,l,c=fr){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},tc=class extends zi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ea=class i extends Xn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ln(c,3)),this.setAttribute("normal",new ln(h,3)),this.setAttribute("uv",new ln(d,2));function p(x,m,g,w,O,P,G,D,b,C,et){let j=P/b,W=G/C,V=P/2,X=G/2,v=D/2,L=b+1,J=C+1,N=0,k=0,T=new kt;for(let F=0;F<J;F++){let z=F*W-X;for(let it=0;it<L;it++){let Tt=it*j-V;T[x]=Tt*w,T[m]=z*O,T[g]=v,c.push(T.x,T.y,T.z),T[x]=0,T[m]=0,T[g]=D>0?1:-1,h.push(T.x,T.y,T.z),d.push(it/b),d.push(1-F/C),N+=1}}for(let F=0;F<C;F++)for(let z=0;z<b;z++){let it=f+z+L*F,Tt=f+z+L*(F+1),st=f+(z+1)+L*(F+1),It=f+(z+1)+L*F;l.push(it,Tt,It),l.push(Tt,st,It),k+=6}a.addGroup(u,k,et),u+=k,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ns=class i extends Xn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let w=g*f-o;for(let O=0;O<c;O++){let P=O*d-r;p.push(P,-w,0),x.push(0,0,1),m.push(O/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<a;w++){let O=w+c*g,P=w+c*(g+1),G=w+1+c*(g+1),D=w+1+c*g;u.push(O,P,D),u.push(P,G,D)}this.setIndex(u),this.setAttribute("position",new ln(p,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ec=class i extends Xn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new kt,f=new kt,u=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let w=[],O=g/n,P=o+O*a,G=t*Math.cos(P),D=Math.sqrt(t*t-G*G),b=0;g===0&&o===0?b=.5/e:g===n&&l===Math.PI&&(b=-.5/e);for(let C=0;C<=e;C++){let et=C/e,j=s+et*r;d.x=-D*Math.cos(j),d.y=G,d.z=D*Math.sin(j),p.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(et+b,1-O),w.push(c++)}h.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){let O=h[g][w+1],P=h[g][w],G=h[g+1][w],D=h[g+1][w+1];(g!==0||o>0)&&u.push(O,P,D),(g!==n-1||l<Math.PI)&&u.push(P,G,D)}this.setIndex(u),this.setAttribute("position",new ln(p,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function uo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Dd(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Dd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pi(i){let t={};for(let e=0;e<i.length;e++){let n=uo(i[e]);for(let s in n)t[s]=n[s]}return t}function Dd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Mn.workingColorSpace}var Ap={clone:uo,merge:Pi},mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,is=class extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=uo(t.uniforms),this.uniformsGroups=pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new bn().fromArray(s.value);break;case"v3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new wn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},El=class extends is{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dr=class extends ws{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new bn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ss=class extends ws{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new bn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gs,this.combine=Vl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rl=class extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cl=class extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ol(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Or=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Il=class extends Or{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pf,endingEnd:Pf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lf:r=t,a=2*e-n;break;case Df:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lf:o=t,l=2*n-e;break;case Df:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,w=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,O=(-1-u)*m+(1.5+u)*x+.5*p,P=u*m-u*x;for(let G=0;G!==a;++G)r[G]=g*o[h+G]+w*o[c+G]+O*o[l+G]+P*o[d+G];return r}},Pl=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Ll=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dl=class extends Or{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let f=a*2,u=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=u*f+p*2,w=d[g],O=d[g+1],P=t*f+p*2,G=h[P],D=h[P+1],b=_m(n,e,w,G,s);r[p]=Tp(b,x,O,D,m)}return r}};function Tp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _m(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Tp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=xm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var rs=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zo(e,this.TimeBufferType),this.values=zo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zo(t.times,Array),values:zo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ol(t.settings)&&(n.settings={inTangents:zo(t.settings.inTangents,Array),outTangents:zo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ka:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break;case If:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return If}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ol(this.settings)&&(Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ol(this.settings)&&(Ud(this.settings.inTangents,t),Ud(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(sn("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(sn("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){sn("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){sn("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&X0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){sn("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[f+p]||x!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ol(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ud(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}rs.prototype.ValueTypeName="";rs.prototype.TimeBufferType=Float32Array;rs.prototype.ValueBufferType=Float32Array;rs.prototype.DefaultInterpolation=yl;var Br=class extends rs{constructor(t,e,n){super(t,e,n)}};Br.prototype.ValueTypeName="bool";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=ka;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}};Nl.prototype.ValueTypeName="color";var Ul=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}};Ul.prototype.ValueTypeName="number";var Fl=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)zs.slerpFlat(r,0,o,c-a,o,c,l);return r}},nc=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}};nc.prototype.ValueTypeName="quaternion";nc.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends rs{constructor(t,e,n){super(t,e,n)}};kr.prototype.ValueTypeName="string";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=ka;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="vector";var Bl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ep=new Bl,kl=class{constructor(t){this.manager=t!==void 0?t:Ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var na=class extends ci{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ic=class extends na{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cf=new wn,Fd=new kt,Od=new kt,sc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bn(512,512),this.mapType=Hi,this.map=null,this.mapPass=null,this.matrix=new wn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new bn(1,1),this._viewportCount=1,this._viewports=[new Wn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fd),Od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Od),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===qo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Cf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},al=new kt,cl=new zs,Os=new kt,rc=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wn,this.projectionMatrix=new wn,this.projectionMatrixInverse=new wn,this.coordinateSystem=ps,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(al,cl,Os),Os.x===1&&Os.y===1&&Os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,cl,Os.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(al,cl,Os),Os.x===1&&Os.y===1&&Os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,cl,Os.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Nr=new kt,Bd=new bn,kd=new bn,Ii=class extends rc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(af*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(af*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nr.x,Nr.y).multiplyScalar(-t/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nr.x,Nr.y).multiplyScalar(-t/Nr.z)}getViewSize(t,e){return this.getViewBounds(t,Bd,kd),e.subVectors(kd,Bd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(af*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Uf=class extends sc{constructor(){super(new Ii(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ha*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},oc=class extends na{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Uf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var ac=class extends rc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ff=class extends sc{constructor(){super(new ac(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cc=class extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new Ff}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Go=-90,Vo=1,ia=class extends ci{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ii(Go,Vo,t,e);s.layers=this.layers,this.add(s);let r=new Ii(Go,Vo,t,e);r.layers=this.layers,this.add(r);let o=new Ii(Go,Vo,t,e);o.layers=this.layers,this.add(o);let a=new Ii(Go,Vo,t,e);a.layers=this.layers,this.add(a);let l=new Ii(Go,Vo,t,e);l.layers=this.layers,this.add(l);let c=new Ii(Go,Vo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ps)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},zl=class extends Ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fu="\\[\\]\\.:\\/",ym=new RegExp("["+fu+"]","g"),uu="[^"+fu+"]",vm="[^"+fu.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",uu),bm=/(WCOD+)?/.source.replace("WCOD",vm),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),Am=new RegExp("^"+Mm+bm+Sm+wm+"$"),Tm=["material","materials","bones","map"],Of=class{constructor(t,e,n){let s=n||zn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},zn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ym,"")}static parseTrackName(t){let e=Am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){sn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){sn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){sn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){sn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){sn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){sn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){sn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;sn("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){sn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){sn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zn.Composite=Of;zn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zn.prototype.GetterByBindingType=[zn.prototype._getValue_direct,zn.prototype._getValue_array,zn.prototype._getValue_arrayElement,zn.prototype._getValue_toArray];zn.prototype.SetterByBindingTypeAndVersioning=[[zn.prototype._setValue_direct,zn.prototype._setValue_direct_setNeedsUpdate,zn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_array,zn.prototype._setValue_array_setNeedsUpdate,zn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_arrayElement,zn.prototype._setValue_arrayElement_setNeedsUpdate,zn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_fromArray,zn.prototype._setValue_fromArray_setNeedsUpdate,zn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ly=new Float32Array(1);var _u=class _u{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};_u.prototype.isMatrix2=!0;var Bf=_u;function du(i,t,e,n){let s=Em(n);switch(e){case nu:return i*t;case Zl:return i*t/s.components*s.byteLength;case Jl:return i*t/s.components*s.byteLength;case Vr:return i*t*2/s.components*s.byteLength;case $l:return i*t*2/s.components*s.byteLength;case iu:return i*t*3/s.components*s.byteLength;case Es:return i*t*4/s.components*s.byteLength;case jl:return i*t*4/s.components*s.byteLength;case hc:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ql:case eh:return Math.max(i,16)*Math.max(t,8)/4;case Kl:case th:return Math.max(i,8)*Math.max(t,8)/2;case nh:case ih:case rh:case oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sh:case pc:case ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ch:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ph:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _h:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Mh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bh:case Sh:case wh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ah:case Th:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mc:case Eh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Em(i){switch(i){case Hi:case Kf:return{byteLength:1,components:1};case ca:case Qf:case Ts:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case As:case Xl:case ms:return{byteLength:4,components:1};case tu:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],x=d[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let x=d[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pm=`#ifdef USE_ALPHAHASH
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
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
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
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bm=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qm=`#define PI 3.141592653589793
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
} // validated`,t1=`vec3 transformedNormal = objectNormal;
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
#endif`,e1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r1="gl_FragColor = linearToOutputTexel( gl_FragColor );",o1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g1=`#ifdef USE_GRADIENTMAP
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
}`,x1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,M1=`#ifdef USE_ENVMAP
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
#endif`,b1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T1=`PhysicalMaterial material;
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
#endif`,E1=`uniform sampler2D dfgLUT;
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
}`,R1=`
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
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
#endif`,I1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,L1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k1=`#if defined( USE_POINTS_UV )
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
#endif`,z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H1=`#if defined( USE_MORPHCOLORS )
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
#endif`,W1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X1=`#ifdef USE_MORPHTARGETS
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
#endif`,q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,K1=`#ifdef USE_NORMALMAP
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
#endif`,Q1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pg=`float getShadowMask() {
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
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform float backgroundBlurriness;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,Bg=`#define DISTANCE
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#define LAMBERT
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
}`,qg=`#define LAMBERT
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,$g=`#define NORMAL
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
}`,jg=`#define PHONG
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
}`,Kg=`#define PHONG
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
}`,Qg=`#define STANDARD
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
}`,t2=`#define STANDARD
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
}`,e2=`#define TOON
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
}`,n2=`#define TOON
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
}`,i2=`uniform float size;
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
}`,s2=`uniform vec3 diffuse;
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
}`,r2=`#include <common>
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
}`,o2=`uniform vec3 color;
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
}`,a2=`uniform float rotation;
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
}`,c2=`uniform vec3 diffuse;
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
}`,mn={alphahash_fragment:Im,alphahash_pars_fragment:Pm,alphamap_fragment:Lm,alphamap_pars_fragment:Dm,alphatest_fragment:Nm,alphatest_pars_fragment:Um,aomap_fragment:Fm,aomap_pars_fragment:Om,batching_pars_vertex:Bm,batching_vertex:km,begin_vertex:zm,beginnormal_vertex:Gm,bsdfs:Vm,iridescence_fragment:Hm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:Xm,clipping_planes_pars_fragment:qm,clipping_planes_pars_vertex:Ym,clipping_planes_vertex:Zm,color_fragment:Jm,color_pars_fragment:$m,color_pars_vertex:jm,color_vertex:Km,common:Qm,defaultnormal_vertex:t1,displacementmap_pars_vertex:e1,displacementmap_vertex:n1,emissivemap_fragment:i1,emissivemap_pars_fragment:s1,colorspace_fragment:r1,colorspace_pars_fragment:o1,envmap_fragment:a1,envmap_common_pars_fragment:c1,envmap_pars_fragment:l1,envmap_pars_vertex:h1,envmap_physical_pars_fragment:M1,envmap_vertex:f1,fog_vertex:u1,fog_pars_vertex:d1,fog_fragment:p1,fog_pars_fragment:m1,gradientmap_pars_fragment:g1,lightmap_pars_fragment:x1,lights_lambert_fragment:_1,lights_lambert_pars_fragment:y1,lights_pars_begin:v1,lights_toon_fragment:b1,lights_toon_pars_fragment:S1,lights_phong_fragment:w1,lights_phong_pars_fragment:A1,lights_physical_fragment:T1,lights_physical_pars_fragment:E1,lights_fragment_begin:R1,lights_fragment_maps:C1,lights_fragment_end:I1,lightprobes_pars_fragment:P1,logdepthbuf_fragment:L1,logdepthbuf_pars_fragment:D1,logdepthbuf_pars_vertex:N1,logdepthbuf_vertex:U1,map_fragment:F1,map_pars_fragment:O1,map_particle_fragment:B1,map_particle_pars_fragment:k1,metalnessmap_fragment:z1,metalnessmap_pars_fragment:G1,morphinstance_vertex:V1,morphcolor_vertex:H1,morphnormal_vertex:W1,morphtarget_pars_vertex:X1,morphtarget_vertex:q1,normal_fragment_begin:Y1,normal_fragment_maps:Z1,normal_pars_fragment:J1,normal_pars_vertex:$1,normal_vertex:j1,normalmap_pars_fragment:K1,clearcoat_normal_fragment_begin:Q1,clearcoat_normal_fragment_maps:tg,clearcoat_pars_fragment:eg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:sg,premultiplied_alpha_fragment:rg,project_vertex:og,dithering_fragment:ag,dithering_pars_fragment:cg,roughnessmap_fragment:lg,roughnessmap_pars_fragment:hg,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:ug,shadowmap_vertex:dg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:xg,skinnormal_vertex:_g,specularmap_fragment:yg,specularmap_pars_fragment:vg,tonemapping_fragment:Mg,tonemapping_pars_fragment:bg,transmission_fragment:Sg,transmission_pars_fragment:wg,uv_pars_fragment:Ag,uv_pars_vertex:Tg,uv_vertex:Eg,worldpos_vertex:Rg,background_vert:Cg,background_frag:Ig,backgroundCube_vert:Pg,backgroundCube_frag:Lg,cube_vert:Dg,cube_frag:Ng,depth_vert:Ug,depth_frag:Fg,distance_vert:Og,distance_frag:Bg,equirect_vert:kg,equirect_frag:zg,linedashed_vert:Gg,linedashed_frag:Vg,meshbasic_vert:Hg,meshbasic_frag:Wg,meshlambert_vert:Xg,meshlambert_frag:qg,meshmatcap_vert:Yg,meshmatcap_frag:Zg,meshnormal_vert:Jg,meshnormal_frag:$g,meshphong_vert:jg,meshphong_frag:Kg,meshphysical_vert:Qg,meshphysical_frag:t2,meshtoon_vert:e2,meshtoon_frag:n2,points_vert:i2,points_frag:s2,shadow_vert:r2,shadow_frag:o2,sprite_vert:a2,sprite_frag:c2},Le={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rn},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rn}},envmap:{envMap:{value:null},envMapRotation:{value:new rn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rn},normalScale:{value:new bn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0},uvTransform:{value:new rn}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new bn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rn},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0}}},Ys={basic:{uniforms:Pi([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:mn.meshbasic_vert,fragmentShader:mn.meshbasic_frag},lambert:{uniforms:Pi([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:mn.meshlambert_vert,fragmentShader:mn.meshlambert_frag},phong:{uniforms:Pi([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mn.meshphong_vert,fragmentShader:mn.meshphong_frag},standard:{uniforms:Pi([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mn.meshphysical_vert,fragmentShader:mn.meshphysical_frag},toon:{uniforms:Pi([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)}}]),vertexShader:mn.meshtoon_vert,fragmentShader:mn.meshtoon_frag},matcap:{uniforms:Pi([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:mn.meshmatcap_vert,fragmentShader:mn.meshmatcap_frag},points:{uniforms:Pi([Le.points,Le.fog]),vertexShader:mn.points_vert,fragmentShader:mn.points_frag},dashed:{uniforms:Pi([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mn.linedashed_vert,fragmentShader:mn.linedashed_frag},depth:{uniforms:Pi([Le.common,Le.displacementmap]),vertexShader:mn.depth_vert,fragmentShader:mn.depth_frag},normal:{uniforms:Pi([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:mn.meshnormal_vert,fragmentShader:mn.meshnormal_frag},sprite:{uniforms:Pi([Le.sprite,Le.fog]),vertexShader:mn.sprite_vert,fragmentShader:mn.sprite_frag},background:{uniforms:{uvTransform:{value:new rn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mn.background_vert,fragmentShader:mn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rn}},vertexShader:mn.backgroundCube_vert,fragmentShader:mn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mn.cube_vert,fragmentShader:mn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mn.equirect_vert,fragmentShader:mn.equirect_frag},distance:{uniforms:Pi([Le.common,Le.displacementmap,{referencePosition:{value:new kt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mn.distance_vert,fragmentShader:mn.distance_frag},shadow:{uniforms:Pi([Le.lights,Le.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:mn.shadow_vert,fragmentShader:mn.shadow_frag}};Ys.physical={uniforms:Pi([Ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rn},clearcoatNormalScale:{value:new bn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rn},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rn},transmissionSamplerSize:{value:new bn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rn},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rn},anisotropyVector:{value:new bn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rn}}]),vertexShader:mn.meshphysical_vert,fragmentShader:mn.meshphysical_frag};var Rh={r:0,b:0,g:0},l2=new wn,$p=new rn;$p.set(-1,0,0,0,1,0,0,0,1);function h2(i,t,e,n,s,r){let o=new Ze(0),a=s===!0?0:1,l,c,h=null,d=0,f=null;function u(w){let O=w.isScene===!0?w.background:null;if(O&&O.isTexture){let P=w.backgroundBlurriness>0;O=t.get(O,P)}return O}function p(w){let O=!1,P=u(w);P===null?m(o,a):P&&P.isColor&&(m(P,1),O=!0);let G=i.xr.getEnvironmentBlendMode();G==="additive"?e.buffers.color.setClear(0,0,0,1,r):G==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||O)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,O){let P=u(O);P&&P.isCubeTexture?(c===void 0&&(c=new yn(new ea(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:uo(Ys.backgroundCube.uniforms),vertexShader:Ys.backgroundCube.vertexShader,fragmentShader:Ys.backgroundCube.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(G,D,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=P,c.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l2.makeRotationFromEuler(O.backgroundRotation)).transpose(),P.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($p),c.material.toneMapped=Mn.getTransfer(P.colorSpace)!==Cn,(h!==P||d!==P.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=P,d=P.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new yn(new ns(2,2),new is({name:"BackgroundMaterial",uniforms:uo(Ys.background.uniforms),vertexShader:Ys.background.vertexShader,fragmentShader:Ys.background.fragmentShader,side:zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,l.material.toneMapped=Mn.getTransfer(P.colorSpace)!==Cn,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||d!==P.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=P,d=P.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,O){w.getRGB(Rh,hu(i)),e.buffers.color.setClear(Rh.r,Rh.g,Rh.b,O,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,O=1){o.set(w),a=O,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,m(o,a)},render:p,addToRenderList:x,dispose:g}}function f2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(W,V,X,v,L){let J=!1,N=d(W,v,X,V);r!==N&&(r=N,c(r.object)),J=u(W,v,X,L),J&&p(W,v,X,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,P(W,V,X,v),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function d(W,V,X,v){let L=v.wireframe===!0,J=n[V.id];J===void 0&&(J={},n[V.id]=J);let N=W.isInstancedMesh===!0?W.id:0,k=J[N];k===void 0&&(k={},J[N]=k);let T=k[X.id];T===void 0&&(T={},k[X.id]=T);let F=T[L];return F===void 0&&(F=f(l()),T[L]=F),F}function f(W){let V=[],X=[],v=[];for(let L=0;L<e;L++)V[L]=0,X[L]=0,v[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:X,attributeDivisors:v,object:W,attributes:{},index:null}}function u(W,V,X,v){let L=r.attributes,J=V.attributes,N=0,k=X.getAttributes();for(let T in k)if(k[T].location>=0){let z=L[T],it=J[T];if(it===void 0&&(T==="instanceMatrix"&&W.instanceMatrix&&(it=W.instanceMatrix),T==="instanceColor"&&W.instanceColor&&(it=W.instanceColor)),z===void 0||z.attribute!==it||it&&z.data!==it.data)return!0;N++}return r.attributesNum!==N||r.index!==v}function p(W,V,X,v){let L={},J=V.attributes,N=0,k=X.getAttributes();for(let T in k)if(k[T].location>=0){let z=J[T];z===void 0&&(T==="instanceMatrix"&&W.instanceMatrix&&(z=W.instanceMatrix),T==="instanceColor"&&W.instanceColor&&(z=W.instanceColor));let it={};it.attribute=z,z&&z.data&&(it.data=z.data),L[T]=it,N++}r.attributes=L,r.attributesNum=N,r.index=v}function x(){let W=r.newAttributes;for(let V=0,X=W.length;V<X;V++)W[V]=0}function m(W){g(W,0)}function g(W,V){let X=r.newAttributes,v=r.enabledAttributes,L=r.attributeDivisors;X[W]=1,v[W]===0&&(i.enableVertexAttribArray(W),v[W]=1),L[W]!==V&&(i.vertexAttribDivisor(W,V),L[W]=V)}function w(){let W=r.newAttributes,V=r.enabledAttributes;for(let X=0,v=V.length;X<v;X++)V[X]!==W[X]&&(i.disableVertexAttribArray(X),V[X]=0)}function O(W,V,X,v,L,J,N){N===!0?i.vertexAttribIPointer(W,V,X,L,J):i.vertexAttribPointer(W,V,X,v,L,J)}function P(W,V,X,v){x();let L=v.attributes,J=X.getAttributes(),N=V.defaultAttributeValues;for(let k in J){let T=J[k];if(T.location>=0){let F=L[k];if(F===void 0&&(k==="instanceMatrix"&&W.instanceMatrix&&(F=W.instanceMatrix),k==="instanceColor"&&W.instanceColor&&(F=W.instanceColor)),F!==void 0){let z=F.normalized,it=F.itemSize,Tt=t.get(F);if(Tt===void 0)continue;let st=Tt.buffer,It=Tt.type,Rt=Tt.bytesPerElement,Ut=It===i.INT||It===i.UNSIGNED_INT||F.gpuType===Xl;if(F.isInterleavedBufferAttribute){let Wt=F.data,ct=Wt.isInterleavedBuffer===!0?Wt.stride:Wt.itemSize,zt=F.offset;if(Wt.isInstancedInterleavedBuffer||Wt.isInstancedBufferAttribute){for(let q=0;q<T.locationSize;q++)g(T.location+q,Wt.meshPerAttribute);W.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=Wt.meshPerAttribute*Wt.count)}else for(let q=0;q<T.locationSize;q++)m(T.location+q);i.bindBuffer(i.ARRAY_BUFFER,st);for(let q=0;q<T.locationSize;q++)O(T.location+q,it/T.locationSize,It,z,ct*Rt,(zt+it/T.locationSize*q)*Rt,Ut)}else{if(F.isInstancedBufferAttribute){for(let Wt=0;Wt<T.locationSize;Wt++)g(T.location+Wt,F.meshPerAttribute);W.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Wt=0;Wt<T.locationSize;Wt++)m(T.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Wt=0;Wt<T.locationSize;Wt++)O(T.location+Wt,it/T.locationSize,It,z,it*Rt,it/T.locationSize*Wt*Rt,Ut)}}else if(N!==void 0){let z=N[k];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(T.location,z);break;case 3:i.vertexAttrib3fv(T.location,z);break;case 4:i.vertexAttrib4fv(T.location,z);break;default:i.vertexAttrib1fv(T.location,z)}}}}w()}function G(){et();for(let W in n){let V=n[W];for(let X in V){let v=V[X];for(let L in v){let J=v[L];for(let N in J)h(J[N].object),delete J[N];delete v[L]}}delete n[W]}}function D(W){if(n[W.id]===void 0)return;let V=n[W.id];for(let X in V){let v=V[X];for(let L in v){let J=v[L];for(let N in J)h(J[N].object),delete J[N];delete v[L]}}delete n[W.id]}function b(W){for(let V in n){let X=n[V];for(let v in X){let L=X[v];if(L[W.id]===void 0)continue;let J=L[W.id];for(let N in J)h(J[N].object),delete J[N];delete L[W.id]}}}function C(W){for(let V in n){let X=n[V],v=W.isInstancedMesh===!0?W.id:0,L=X[v];if(L!==void 0){for(let J in L){let N=L[J];for(let k in N)h(N[k].object),delete N[k];delete L[J]}delete X[v],Object.keys(X).length===0&&delete n[V]}}}function et(){j(),o=!0,r!==s&&(r=s,c(r.object))}function j(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:et,resetDefaultState:j,dispose:G,releaseStatesOfGeometry:D,releaseStatesOfObject:C,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function u2(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function d2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Es&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let C=b===Ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Hi&&b!==ms&&!C&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),O=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),G=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:O,maxFragmentUniforms:P,maxSamples:G,samples:D}}function p2(i){let t=this,e=null,n=0,s=!1,r=!1,o=new bs,a=new rn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,O=w*4,P=g.clippingState||null;l.value=P,P=h(p,f,O,u);for(let G=0;G!==O;++G)P[G]=e[G];g.clippingState=P,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=u+x*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let O=0,P=u;O!==x;++O,P+=4)o.copy(d[O]).applyMatrix4(w,a),o.normal.toArray(m,P),m[P+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var vc=class extends es{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ea(5,5,5),r=new is({name:"CubemapFromEquirect",uniforms:uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ti,blending:co});r.uniforms.tEquirect.value=e;let o=new yn(s,r),a=e.minFilter;return e.minFilter===pr&&(e.minFilter=ki),new ia(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Rp=256,m2=3,g2=20,jp=256,Kp=16,x2=3,_2=new kt,y2=new Ze,Ih=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ia(1,10,null),this._boxMesh=new yn(new ea(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=_2}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(y2));let m=new ia(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rp,Sp(t))}_fromTexture(t,e){t.mapping===ho||t.mapping===oa?this._setSize(t.image.length===0?Rp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Cp(t,!1,!1),n=Math.log2(t)-m2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ho||t.mapping===oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ip()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v2(),this._integrationMaterial=M2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-x2)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(jp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Cp(i,t,e){return new vc(i,{minFilter:pr,generateMipmaps:t,type:Ts,colorSpace:za,depthBuffer:e})}function Mc(i,t,e){return new is({name:i,uniforms:t,vertexShader:mn.cube_vert,fragmentShader:e,side:Ti,blending:co,depthTest:!1,depthWrite:!1})}function v2(){return Mc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jp}u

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
	`)}function M2(){return Mc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kp}},`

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
	`)}function b2(){return Mc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g2}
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
	`)}function Ip(){return Mc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pp(){return Mc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function S2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===aa||u===Hl)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new vc(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===aa||u===Hl,x=u===ho||u===oa;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ih(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let w=f.image;return p&&w&&w.height>0||x&&w&&l(w)?(n===null&&(n=new Ih(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===aa?f.mapping=ho:u===Hl&&(f.mapping=oa),f}function l(f){let u=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function w2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ba("WebGLRenderer: "+n+" extension not supported."),s}}}function A2(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let w=x!==null?x.array.length:m.array.length/3-1,O=m.count>=65535?Ja:Za,P=new O(Math.ceil(w/3)*6,1),G=P.array;if(x!==null){let b=x.array;g=x.version;for(let C=0,et=0;C<w;C+=3){let j=b[C+0],W=b[C+1],V=b[C+2];G[et++]=j,G[et++]=W,G[et++]=W,G[et++]=V,G[et++]=V,G[et++]=j}}else{g=m.version;for(let b=0,C=0;b<w;b+=3){let et=b+0,j=b+1,W=b+2;G[C++]=et,G[C++]=j,G[C++]=j,G[C++]=W,G[C++]=W,G[C++]=et}}P.version=g;let D=r.get(p);D&&t.remove(D),r.set(p,P)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function T2(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*o,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function E2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:sn("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function R2(i,t,e){let n=new WeakMap,s=new Wn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let et=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",et)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],O=0;u===!0&&(O=1),p===!0&&(O=2),x===!0&&(O=3);let P=a.attributes.position.count*O,G=1;P>t.maxTextureSize&&(G=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let D=new Float32Array(P*G*4*d),b=new Wa(D,P,G,d);b.type=ms,b.needsUpdate=!0;let C=O*4;for(let j=0;j<d;j++){let W=m[j],V=g[j],X=w[j],v=P*G*4*j;for(let L=0;L<W.count;L++){let J=L*C;u===!0&&(s.fromBufferAttribute(W,L),D[v+J+0]=s.x,D[v+J+1]=s.y,D[v+J+2]=s.z,D[v+J+3]=0),p===!0&&(s.fromBufferAttribute(V,L),D[v+J+4]=s.x,D[v+J+5]=s.y,D[v+J+6]=s.z,D[v+J+7]=0),x===!0&&(s.fromBufferAttribute(X,L),D[v+J+8]=s.x,D[v+J+9]=s.y,D[v+J+10]=s.z,D[v+J+11]=X.itemSize===4?s.w:1)}}f={count:d,texture:b,size:new bn(P,G)},n.set(a,f),a.addEventListener("dispose",et)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function C2(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var I2={[Wf]:"LINEAR_TONE_MAPPING",[Xf]:"REINHARD_TONE_MAPPING",[qf]:"CINEON_TONE_MAPPING",[Yf]:"ACES_FILMIC_TONE_MAPPING",[Jf]:"AGX_TONE_MAPPING",[$f]:"NEUTRAL_TONE_MAPPING",[Zf]:"CUSTOM_TONE_MAPPING"};function P2(i,t,e,n,s,r){let o=new es(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Xn;h.setAttribute("position",new ln([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ln([0,2,0,0,2,0],2));let d=new El({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new yn(h,d),u=new ac(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,w=null,O=[],P=!1;this.setSize=function(G,D){o.setSize(G,D),a!==null&&a.setSize(G,D),l!==null&&l.setSize(G,D);for(let b=0;b<O.length;b++){let C=O[b];C.setSize&&C.setSize(G,D)}},this.setEffects=function(G){O=G,P=O.length>0&&O[0].isRenderPass===!0;let D=o.width,b=o.height;O.length>0&&a===null&&(a=new es(D,b,{type:Ts,depthBuffer:!1,stencilBuffer:!1}),l=new es(D,b,{type:Ts,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&O.some(et=>et.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new ur(D,b),r===!0&&(c.format=mr,c.type=fo)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let et=0;et<O.length;et++){let j=O[et];j.setSize&&j.setSize(D,b),C&&j.needsDepthTexture===!0&&j.setDepthTexture&&j.setDepthTexture(c)}},this.begin=function(G,D){if(m||G.toneMapping===Xs&&O.length===0)return!1;if(w=D,D!==null){let b=D.width,C=D.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return P===!1&&G.setRenderTarget(o),g=G.toneMapping,G.toneMapping=Xs,!0},this.hasRenderPass=function(){return P},this.end=function(G,D){G.toneMapping=g,m=!0;let b=o,C=a;for(let et=0;et<O.length;et++){let j=O[et];j.enabled!==!1&&(j.render(G,C,b,D),j.needsSwap!==!1&&(b=C,C=C===a?l:a))}if(p!==G.outputColorSpace||x!==G.toneMapping){p=G.outputColorSpace,x=G.toneMapping,d.defines={},Mn.getTransfer(p)===Cn&&(d.defines.SRGB_TRANSFER="");let et=I2[x];et&&(d.defines[et]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,G.setRenderTarget(w),G.render(f,u),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Qp=new zi,t0=new ur(1,1),e0=new Qa(1),n0=new Wa,i0=new bl,s0=new Ka,Lp=[],Dp=[],Np=new Float32Array(16),Up=new Float32Array(9),Fp=new Float32Array(4);function ha(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lp[s];if(r===void 0&&(r=new Float32Array(s),Lp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function fi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ui(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lh(i,t){let e=Dp[t];e===void 0&&(e=new Int32Array(t),Dp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function D2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;i.uniform2fv(this.addr,t),ui(e,t)}}function N2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fi(e,t))return;i.uniform3fv(this.addr,t),ui(e,t)}}function U2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;i.uniform4fv(this.addr,t),ui(e,t)}}function F2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ui(e,t)}else{if(fi(e,n))return;Fp.set(n),i.uniformMatrix2fv(this.addr,!1,Fp),ui(e,n)}}function O2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ui(e,t)}else{if(fi(e,n))return;Up.set(n),i.uniformMatrix3fv(this.addr,!1,Up),ui(e,n)}}function B2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ui(e,t)}else{if(fi(e,n))return;Np.set(n),i.uniformMatrix4fv(this.addr,!1,Np),ui(e,n)}}function k2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function z2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;i.uniform2iv(this.addr,t),ui(e,t)}}function G2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;i.uniform3iv(this.addr,t),ui(e,t)}}function V2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;i.uniform4iv(this.addr,t),ui(e,t)}}function H2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function W2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;i.uniform2uiv(this.addr,t),ui(e,t)}}function X2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;i.uniform3uiv(this.addr,t),ui(e,t)}}function q2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;i.uniform4uiv(this.addr,t),ui(e,t)}}function Dh(i){return i.version===0&&(i.compareFunction=ou,i.needsUpdate=!0),i}function Y2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Dh(t0):r=Qp,e.setTexture2D(t||r,s)}function Z2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||i0,s)}function J2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Dh(e0):r=s0,e.setTextureCube(t||r,s)}function $2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||n0,s)}function j2(i){switch(i){case 5126:return L2;case 35664:return D2;case 35665:return N2;case 35666:return U2;case 35674:return F2;case 35675:return O2;case 35676:return B2;case 5124:case 35670:return k2;case 35667:case 35671:return z2;case 35668:case 35672:return G2;case 35669:case 35673:return V2;case 5125:return H2;case 36294:return W2;case 36295:return X2;case 36296:return q2;case 35678:case 36198:case 36298:case 36306:case 35682:return Y2;case 35679:case 36299:case 36307:return Z2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return $2}}function K2(i,t){i.uniform1fv(this.addr,t)}function Q2(i,t){let e=ha(t,this.size,2);i.uniform2fv(this.addr,e)}function tx(i,t){let e=ha(t,this.size,3);i.uniform3fv(this.addr,e)}function ex(i,t){let e=ha(t,this.size,4);i.uniform4fv(this.addr,e)}function nx(i,t){let e=ha(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ix(i,t){let e=ha(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sx(i,t){let e=ha(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rx(i,t){i.uniform1iv(this.addr,t)}function ox(i,t){i.uniform2iv(this.addr,t)}function ax(i,t){i.uniform3iv(this.addr,t)}function cx(i,t){i.uniform4iv(this.addr,t)}function lx(i,t){i.uniform1uiv(this.addr,t)}function hx(i,t){i.uniform2uiv(this.addr,t)}function fx(i,t){i.uniform3uiv(this.addr,t)}function ux(i,t){i.uniform4uiv(this.addr,t)}function dx(i,t,e){let n=this.cache,s=t.length,r=Lh(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Dh(t0):o=Qp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function px(i,t,e){let n=this.cache,s=t.length,r=Lh(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||i0,r[o])}function mx(i,t,e){let n=this.cache,s=t.length,r=Lh(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Dh(e0):o=s0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function gx(i,t,e){let n=this.cache,s=t.length,r=Lh(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||n0,r[o])}function xx(i){switch(i){case 5126:return K2;case 35664:return Q2;case 35665:return tx;case 35666:return ex;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return cx;case 5125:return lx;case 36294:return hx;case 36295:return fx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var Mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j2(e.type)}},bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xx(e.type)}},Su=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function Op(i,t){i.seq.push(t),i.map[t.id]=t}function _x(i,t,e){let n=i.name,s=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),o=yu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Op(e,c===void 0?new Mu(a,i,t):new bu(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Su(a),Op(e,d)),e=d}}}var la=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);_x(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Bp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var yx=37297,vx=0;function Mx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var kp=new rn;function bx(i){Mn._getMatrix(kp,Mn.workingColorSpace,i);let t=`mat3( ${kp.elements.map(e=>e.toFixed(4))} )`;switch(Mn.getTransfer(i)){case Ga:return[t,"LinearTransferOETF"];case Cn:return[t,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Mx(i.getShaderSource(t),a)}else return r}function Sx(i,t){let e=bx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wx={[Wf]:"Linear",[Xf]:"Reinhard",[qf]:"Cineon",[Yf]:"ACESFilmic",[Jf]:"AgX",[$f]:"Neutral",[Zf]:"Custom"};function Ax(i,t){let e=wx[t];return e===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ch=new kt;function Tx(){Mn.getLuminanceCoefficients(Ch);let i=Ch.x.toFixed(4),t=Ch.y.toFixed(4),e=Ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ex(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yc).join(`
`)}function Rx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function yc(i){return i!==""}function Gp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(i){return i.replace(Ix,Px)}function Px(i,t){let e=mn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wu(e)}var Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hp(i){return i.replace(Lx,Dx)}function Dx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Nx={[ao]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function Ux(i){return Nx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fx={[oa]:"ENVMAP_MODE_REFRACTION"};function Ox(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bx={[Vl]:"ENVMAP_BLENDING_MULTIPLY",[ap]:"ENVMAP_BLENDING_MIX",[cp]:"ENVMAP_BLENDING_ADD"};function kx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bx[i.combine]||"ENVMAP_BLENDING_NONE"}function zx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ux(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ox(e),d=kx(e),f=Ex(e),u=Rx(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(yc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(yc).join(`
`),m.length>0&&(m+=`
`)):(x=[Wp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yc).join(`
`),m=[Wp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xs?"#define TONE_MAPPING":"",e.toneMapping!==Xs?mn.tonemapping_pars_fragment:"",e.toneMapping!==Xs?Ax("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",mn.colorspace_pars_fragment,Sx("linearToOutputTexel",e.outputColorSpace),Tx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yc).join(`
`)),o=wu(o),o=Gp(o,e),o=Vp(o,e),a=wu(a),a=Gp(a,e),a=Vp(a,e),o=Hp(o),a=Hp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=g+x+o,O=g+m+a,P=Bp(s,s.VERTEX_SHADER,w),G=Bp(s,s.FRAGMENT_SHADER,O);s.attachShader(p,P),s.attachShader(p,G),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function D(j){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(p)||"",V=s.getShaderInfoLog(P)||"",X=s.getShaderInfoLog(G)||"",v=W.trim(),L=V.trim(),J=X.trim(),N=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,P,G);else{let T=zp(s,P,"vertex"),F=zp(s,G,"fragment");sn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+v+`
`+T+`
`+F)}else v!==""?Ke("WebGLProgram: Program Info Log:",v):(L===""||J==="")&&(k=!1);k&&(j.diagnostics={runnable:N,programLog:v,vertexShader:{log:L,prefix:x},fragmentShader:{log:J,prefix:m}})}s.deleteShader(P),s.deleteShader(G),b=new la(s,p),C=Cx(s,p)}let b;this.getUniforms=function(){return b===void 0&&D(this),b};let C;this.getAttributes=function(){return C===void 0&&D(this),C};let et=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return et===!1&&(et=s.getProgramParameter(p,yx)),et},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=P,this.fragmentShader=G,this}var Gx=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tu(t),e.set(t,n)),n}},Tu=class{constructor(t){this.id=Gx++,this.code=t,this.usedTimes=0}};function Vx(i){return i===Vr||i===pc||i===mc}function Hx(i,t,e,n,s,r){let o=new Xa,a=new Au,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,C,et,j,W,V){let X=j.fog,v=W.geometry,L=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?j.environment:null,J=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,N=t.get(b.envMap||L,J),k=f[b.type],T=n.precision;b.precision!==null&&(T=n.getMaxPrecision(b.precision),T!==b.precision&&Ke("WebGLProgram.getParameters:",b.precision,"not supported, using",T,"instead."));let F=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,z=F!==void 0?F.length:0,it=0;v.morphAttributes.position!==void 0&&(it=1),v.morphAttributes.normal!==void 0&&(it=2),v.morphAttributes.color!==void 0&&(it=3);let Tt,st,It,Rt;if(k){let Ie=Ys[k];Tt=Ie.vertexShader,st=Ie.fragmentShader}else{Tt=b.vertexShader,st=b.fragmentShader;let Ie=a.getVertexShaderStage(b),An=a.getFragmentShaderStage(b);a.update(b,Ie,An),It=Ie.id,Rt=An.id}let Ut=i.getRenderTarget(),Wt=i.state.buffers.depth.getReversed(),ct=W.isInstancedMesh===!0,zt=W.isBatchedMesh===!0,q=!!b.map,H=!!b.matcap,rt=!!N,xt=rt&&N.isPMREMTexture===!0,Gt=!!b.aoMap,Pt=!!b.lightMap,Nt=!!b.bumpMap&&b.wireframe===!1,Ot=!!b.normalMap,ht=!!b.displacementMap,vt=!!b.emissiveMap,ee=!!b.metalnessMap,_t=!!b.roughnessMap,Lt=b.anisotropy>0,Z=b.clearcoat>0,ue=b.diffuseRoughness>0,Re=b.dispersion>0,me=b.retroreflectivity>0,ie=b.iridescence>0,Ce=b.sheen>0,ve=b.transmission>0,Ue=Lt&&!!b.anisotropyMap,Y=Z&&!!b.clearcoatMap,R=Z&&!!b.clearcoatNormalMap,Et=Z&&!!b.clearcoatRoughnessMap,re=ue&&!!b.diffuseRoughnessMap,jt=ie&&!!b.iridescenceMap,Me=ie&&!!b.iridescenceThicknessMap,oe=Ce&&!!b.sheenColorMap,Qt=Ce&&!!b.sheenRoughnessMap,se=!!b.specularMap,ut=!!b.specularColorMap,K=!!b.specularIntensityMap,wt=ve&&!!b.transmissionMap,te=ve&&!!b.thicknessMap,we=!!b.gradientMap,xe=!!b.alphaMap,be=b.alphaTest>0,_e=!!b.alphaHash,hn=!!b.extensions,de=Xs;b.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(de=i.toneMapping);let Xe=xt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,cn={shaderID:k,shaderType:b.type,shaderName:b.name,vertexShader:Tt,fragmentShader:st,defines:b.defines,customVertexShaderID:It,customFragmentShaderID:Rt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:T,batching:zt,batchingColor:zt&&W._colorsTexture!==null,instancing:ct,instancingColor:ct&&W.instanceColor!==null,instancingMorph:ct&&W.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:Mn.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:q,matcap:H,envMap:rt,envMapMode:rt&&N.mapping,envMapPMREM:xt,envMapMaxLod:xt?Xe.length-1:null,envMapSize:xt?Xe[0].width:null,aoMap:Gt,lightMap:Pt,bumpMap:Nt,normalMap:Ot,displacementMap:ht,emissiveMap:vt,normalMapObjectSpace:Ot&&b.normalMapType===fp,normalMapTangentSpace:Ot&&b.normalMapType===gc,packedNormalMap:Ot&&b.normalMapType===gc&&Vx(b.normalMap.format),metalnessMap:ee,roughnessMap:_t,anisotropy:Lt,anisotropyMap:Ue,clearcoat:Z,clearcoatMap:Y,clearcoatNormalMap:R,clearcoatRoughnessMap:Et,diffuseRoughness:ue,diffuseRoughnessMap:re,dispersion:Re,retroreflection:me,iridescence:ie,iridescenceMap:jt,iridescenceThicknessMap:Me,sheen:Ce,sheenColorMap:oe,sheenRoughnessMap:Qt,specularMap:se,specularColorMap:ut,specularIntensityMap:K,transmission:ve,transmissionMap:wt,thicknessMap:te,gradientMap:we,opaque:b.transparent===!1&&b.blending===ra&&b.alphaToCoverage===!1,alphaMap:xe,alphaTest:be,alphaHash:_e,combine:b.combine,mapUv:q&&u(b.map.channel),aoMapUv:Gt&&u(b.aoMap.channel),lightMapUv:Pt&&u(b.lightMap.channel),bumpMapUv:Nt&&u(b.bumpMap.channel),normalMapUv:Ot&&u(b.normalMap.channel),displacementMapUv:ht&&u(b.displacementMap.channel),emissiveMapUv:vt&&u(b.emissiveMap.channel),metalnessMapUv:ee&&u(b.metalnessMap.channel),roughnessMapUv:_t&&u(b.roughnessMap.channel),anisotropyMapUv:Ue&&u(b.anisotropyMap.channel),clearcoatMapUv:Y&&u(b.clearcoatMap.channel),clearcoatNormalMapUv:R&&u(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&u(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&u(b.diffuseRoughnessMap.channel),iridescenceMapUv:jt&&u(b.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&u(b.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&u(b.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&u(b.sheenRoughnessMap.channel),specularMapUv:se&&u(b.specularMap.channel),specularColorMapUv:ut&&u(b.specularColorMap.channel),specularIntensityMapUv:K&&u(b.specularIntensityMap.channel),transmissionMapUv:wt&&u(b.transmissionMap.channel),thicknessMapUv:te&&u(b.thicknessMap.channel),alphaMapUv:xe&&u(b.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(Ot||Lt),vertexNormals:!!v.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!v.attributes.uv&&(q||xe),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||v.attributes.normal===void 0&&Ot===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Wt,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:it,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:V.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&et.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:q&&b.map.isVideoTexture===!0&&Mn.getTransfer(b.map.colorSpace)===Cn,decodeVideoTextureEmissive:vt&&b.emissiveMap.isVideoTexture===!0&&Mn.getTransfer(b.emissiveMap.colorSpace)===Cn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Vi,flipSided:b.side===Ti,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:hn&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(hn&&b.extensions.multiDraw===!0||zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return cn.vertexUv1s=l.has(1),cn.vertexUv2s=l.has(2),cn.vertexUv3s=l.has(3),l.clear(),cn}function x(b){let C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(let et in b.defines)C.push(et),C.push(b.defines[et]);return b.isRawShaderMaterial===!1&&(m(C,b),g(C,b),C.push(i.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function m(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapPMREM),b.push(C.envMapMaxLod),b.push(C.envMapSize),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.diffuseRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.numSunLights),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numSunLightShadows),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.numLightProbeGrids),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function g(b,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function w(b){let C=f[b.type],et;if(C){let j=Ys[C];et=Ap.clone(j.uniforms)}else et=b.uniforms;return et}function O(b,C){let et=h.get(C);return et!==void 0?++et.usedTimes:(et=new zx(i,C,b,s),c.push(et),h.set(C,et)),et}function P(b){if(--b.usedTimes===0){let C=c.indexOf(b);c[C]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function G(b){a.remove(b)}function D(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:w,acquireProgram:O,releaseProgram:P,releaseShaderCache:G,programs:c,dispose:D}}function Wx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,p,x,m,g){let w=i[t];return w===void 0?(w={id:f.id,object:f,geometry:u,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[t]=w):(w.id=f.id,w.object=f,w.geometry=u,w.material=p,w.materialVariant=o(f),w.groupOrder=x,w.renderOrder=f.renderOrder,w.z=m,w.group=g),t++,w}function l(f,u,p,x,m,g,w){w.reversedDepth===!0&&(m=-m);let O=a(f,u,p,x,m,g);p.transmission>0?n.push(O):p.transparent===!0?s.push(O):e.push(O)}function c(f,u,p,x,m,g){let w=a(f,u,p,x,m,g);p.transmission>0?n.unshift(w):p.transparent===!0?s.unshift(w):e.unshift(w)}function h(f,u){e.length>1&&e.sort(f||Xx),n.length>1&&n.sort(u||Xp),s.length>1&&s.sort(u||Xp)}function d(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function qx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new qp,i.set(n,[o])):s>=r.length?(o=new qp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new kt,color:new Ze};break;case"SpotLight":e={position:new kt,direction:new kt,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new kt,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":e={direction:new kt,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":e={color:new Ze,position:new kt,halfWidth:new kt,halfHeight:new kt};break}return i[t.id]=e,e}}}function Zx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bn};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bn};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bn,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Jx=0;function $x(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jx(i){let t=new Yx,e=Zx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new kt);let s=new kt,r=new wn,o=new wn;function a(c){let h=0,d=0,f=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,w=0,O=0,P=0,G=0,D=0,b=0,C=0,et=0,j=0;c.sort($x);for(let V=0,X=c.length;V<X;V++){let v=c[V],L=v.color,J=v.intensity,N=v.distance,k=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===Vr?k=v.shadow.map.texture:k=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)h+=L.r*J,d+=L.g*J,f+=L.b*J;else if(v.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(v.sh.coefficients[T],J);j++}else if(v.isSunLight){let T=t.get(v);if(T.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let F=v.shadow,z=e.get(v);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[p]=z,n.sunShadowMap[p]=k;let it=F.getViewportCount();for(let Tt=0;Tt<it;Tt++)n.sunShadowMatrix[x+Tt]=F.getMatrix(Tt),n.sunShadowCascade[x+Tt]=F._cascadeData[Tt];x+=it,p++}n.sun[u]=T,u++}else if(v.isDirectionalLight){let T=t.get(v);if(T.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let F=v.shadow,z=e.get(v);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=v.shadow.matrix,G++}n.directional[m]=T,m++}else if(v.isSpotLight){let T=t.get(v);T.position.setFromMatrixPosition(v.matrixWorld),T.color.copy(L).multiplyScalar(J),T.distance=N,T.coneCos=Math.cos(v.angle),T.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),T.decay=v.decay,n.spot[w]=T;let F=v.shadow;if(v.map&&(n.spotLightMap[C]=v.map,C++,F.updateMatrices(v),v.castShadow&&et++),n.spotLightMatrix[w]=F.matrix,v.castShadow){let z=e.get(v);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.spotShadow[w]=z,n.spotShadowMap[w]=k,b++}w++}else if(v.isRectAreaLight){let T=t.get(v);T.color.copy(L).multiplyScalar(J),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),n.rectArea[O]=T,O++}else if(v.isPointLight){let T=t.get(v);if(T.color.copy(v.color).multiplyScalar(v.intensity),T.distance=v.distance,T.decay=v.decay,v.castShadow){let F=v.shadow,z=e.get(v);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=v.shadow.matrix,D++}n.point[g]=T,g++}else if(v.isHemisphereLight){let T=t.get(v);T.skyColor.copy(v.color).multiplyScalar(J),T.groundColor.copy(v.groundColor).multiplyScalar(J),n.hemi[P]=T,P++}}O>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let W=n.hash;(W.sunLength!==u||W.directionalLength!==m||W.pointLength!==g||W.spotLength!==w||W.rectAreaLength!==O||W.hemiLength!==P||W.numSunShadows!==p||W.numDirectionalShadows!==G||W.numPointShadows!==D||W.numSpotShadows!==b||W.numSpotMaps!==C||W.numLightProbes!==j)&&(n.sun.length=u,n.directional.length=m,n.spot.length=w,n.rectArea.length=O,n.point.length=g,n.hemi.length=P,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=G,n.directionalShadowMap.length=G,n.directionalShadowMatrix.length=G,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+C-et,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=et,n.numLightProbes=j,W.sunLength=u,W.directionalLength=m,W.pointLength=g,W.spotLength=w,W.rectAreaLength=O,W.hemiLength=P,W.numSunShadows=p,W.numDirectionalShadows=G,W.numPointShadows=D,W.numSpotShadows=b,W.numSpotMaps=C,W.numLightProbes=j,n.version=Jx++)}function l(c,h){let d=0,f=0,u=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let w=0,O=c.length;w<O;w++){let P=c[w];if(P.isSunLight){let G=n.sun[d];G.direction.setFromMatrixPosition(P.matrixWorld),G.direction.transformDirection(g),d++}else if(P.isDirectionalLight){let G=n.directional[f];G.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),G.direction.sub(s),G.direction.transformDirection(g),f++}else if(P.isSpotLight){let G=n.spot[p];G.position.setFromMatrixPosition(P.matrixWorld),G.position.applyMatrix4(g),G.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),G.direction.sub(s),G.direction.transformDirection(g),p++}else if(P.isRectAreaLight){let G=n.rectArea[x];G.position.setFromMatrixPosition(P.matrixWorld),G.position.applyMatrix4(g),o.identity(),r.copy(P.matrixWorld),r.premultiply(g),o.extractRotation(r),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),G.halfWidth.applyMatrix4(o),G.halfHeight.applyMatrix4(o),x++}else if(P.isPointLight){let G=n.point[u];G.position.setFromMatrixPosition(P.matrixWorld),G.position.applyMatrix4(g),u++}else if(P.isHemisphereLight){let G=n.hemi[m];G.direction.setFromMatrixPosition(P.matrixWorld),G.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Yp(i){let t=new jx(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Kx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Yp(i),t.set(s,[a])):r>=o.length?(a=new Yp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`,e_=[new kt(1,0,0),new kt(-1,0,0),new kt(0,1,0),new kt(0,-1,0),new kt(0,0,1),new kt(0,0,-1)],n_=[new kt(0,-1,0),new kt(0,-1,0),new kt(0,0,1),new kt(0,0,-1),new kt(0,-1,0),new kt(0,-1,0)],Zp=new wn,_c=new kt,vu=new kt;function i_(i,t,e){let n=new Fr,s=new bn,r=new bn,o=new Wn,a=new Rl,l=new Cl,c={},h=e.maxTextureSize,d={[zr]:Ti,[Ti]:zr,[Vi]:Vi},f=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bn},radius:{value:4}},vertexShader:Qx,fragmentShader:t_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new Xn;p.setAttribute("position",new Ss(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new yn(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let g=this.type;this.render=function(D,b,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;this.type===Vd&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao);let et=i.getRenderTarget(),j=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),V=i.state;V.setBlending(co),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let X=g!==this.type;X&&b.traverse(function(v){v.material&&(Array.isArray(v.material)?v.material.forEach(L=>L.needsUpdate=!0):v.material.needsUpdate=!0)});for(let v=0,L=D.length;v<L;v++){let J=D[v],N=J.shadow;if(N===void 0){Ke("WebGLShadowMap:",J,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let k=N.getFrameExtents();s.multiply(k),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,N.mapSize.y=r.y));let T=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=T,N.map===null||X===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===sa){if(J.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new es(s.x,s.y,{format:Vr,type:Ts,minFilter:ki,magFilter:ki,generateMipmaps:!1}),N.map.texture.name=J.name+".shadowMap",N.map.depthTexture=new ur(s.x,s.y,ms),N.map.depthTexture.name=J.name+".shadowMapDepth",N.map.depthTexture.format=fr,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=_i,N.map.depthTexture.magFilter=_i}else J.isPointLight?(N.map=new vc(s.x),N.map.depthTexture=new Qa(s.x,As)):(N.map=new es(s.x,s.y),N.map.depthTexture=new ur(s.x,s.y,As)),N.map.depthTexture.name=J.name+".shadowMap",N.map.depthTexture.format=fr,this.type===ao?(N.map.depthTexture.compareFunction=T?ru:su,N.map.depthTexture.minFilter=ki,N.map.depthTexture.magFilter=ki):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=_i,N.map.depthTexture.magFilter=_i);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let F=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();J.isPointLight!==!0&&N.updateMatrices(J,C);let z=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:C.layers;for(let it=0;it<F;it++){let Tt=N.getCamera(it);if(J.isPointLight){let st=N.camera,It=N.matrix,Rt=J.distance||st.far;Rt!==st.far&&(st.far=Rt,st.updateProjectionMatrix()),_c.setFromMatrixPosition(J.matrixWorld),st.position.copy(_c),vu.copy(st.position),vu.add(e_[it]),st.up.copy(n_[it]),st.lookAt(vu),st.updateMatrixWorld(),It.makeTranslation(-_c.x,-_c.y,-_c.z),Zp.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Zp,st.coordinateSystem,st.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,it),i.clear();else{it===0&&(i.setRenderTarget(N.map),i.clear());let st=N.getViewport(it);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),V.viewport(o)}n=N.getFrustum(it),P(b,C,Tt,J,z,this.type)}N.isPointLightShadow!==!0&&this.type===sa&&w(N,C),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(et,j,W)};function w(D,b){let C=t.update(x);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,u.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),D.mapPass===null?D.mapPass=new es(s.x,s.y,{format:Vr,type:Ts}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),f.uniforms.shadow_pass.value=D.map.depthTexture,f.uniforms.resolution.value.set(D.map.width,D.map.height),f.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(b,null,C,f,x,null),u.uniforms.shadow_pass.value=D.mapPass.texture,u.uniforms.resolution.value.set(D.map.width,D.map.height),u.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(b,null,C,u,x,null)}function O(D,b,C,et){let j=null,W=C.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(W!==void 0)j=W;else if(j=C.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let V=j.uuid,X=b.uuid,v=c[V];v===void 0&&(v={},c[V]=v);let L=v[X];L===void 0&&(L=j.clone(),v[X]=L,b.addEventListener("dispose",G)),j=L}if(j.visible=b.visible,j.wireframe=b.wireframe,et===sa?j.side=b.shadowSide!==null?b.shadowSide:b.side:j.side=b.shadowSide!==null?b.shadowSide:d[b.side],j.alphaMap=b.alphaMap,j.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,j.map=b.map,j.clipShadows=b.clipShadows,j.clippingPlanes=b.clippingPlanes,j.clipIntersection=b.clipIntersection,j.displacementMap=b.displacementMap,j.displacementScale=b.displacementScale,j.displacementBias=b.displacementBias,j.wireframeLinewidth=b.wireframeLinewidth,j.linewidth=b.linewidth,C.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let V=i.properties.get(j);V.light=C}return j}function P(D,b,C,et,j,W){if(D.visible===!1)return;if(D.layers.test(j)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&W===sa)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,D.matrixWorld);let v=t.update(D),L=D.material;if(Array.isArray(L)){let J=v.groups;for(let N=0,k=J.length;N<k;N++){let T=J[N],F=L[T.materialIndex];if(F&&F.visible){let z=O(D,F,et,W);D.onBeforeShadow(i,D,b,C,v,z,T),i.renderBufferDirect(C,null,v,z,D,T),D.onAfterShadow(i,D,b,C,v,z,T)}}}else if(L.visible){let J=O(D,L,et,W);D.onBeforeShadow(i,D,b,C,v,J,null),i.renderBufferDirect(C,null,v,J,D,null),D.onAfterShadow(i,D,b,C,v,J,null)}}let X=D.children;for(let v=0,L=X.length;v<L;v++)P(X[v],b,C,et,j,W)}function G(D){D.target.removeEventListener("dispose",G);for(let C in c){let et=c[C],j=D.target.uuid;j in et&&(et[j].dispose(),delete et[j])}}}function s_(i,t){function e(){let K=!1,wt=new Wn,te=null,we=new Wn(0,0,0,0);return{setMask:function(xe){te!==xe&&!K&&(i.colorMask(xe,xe,xe,xe),te=xe)},setLocked:function(xe){K=xe},setClear:function(xe,be,_e,hn,de){de===!0&&(xe*=hn,be*=hn,_e*=hn),wt.set(xe,be,_e,hn),we.equals(wt)===!1&&(i.clearColor(xe,be,_e,hn),we.copy(wt))},reset:function(){K=!1,te=null,we.set(-1,0,0,0)}}}function n(){let K=!1,wt=!1,te=null,we=null,xe=null;return{setReversed:function(be){if(wt!==be){let _e=t.get("EXT_clip_control");be?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),wt=be;let hn=xe;xe=null,this.setClear(hn)}},getReversed:function(){return wt},setTest:function(be){be?Wt(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(be){te!==be&&!K&&(i.depthMask(be),te=be)},setFunc:function(be){if(wt&&(be=bp[be]),we!==be){switch(be){case fl:i.depthFunc(i.NEVER);break;case ul:i.depthFunc(i.ALWAYS);break;case dl:i.depthFunc(i.LESS);break;case Wo:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=be}},setLocked:function(be){K=be},setClear:function(be){xe!==be&&(xe=be,wt&&(be=1-be),i.clearDepth(be))},reset:function(){K=!1,te=null,we=null,xe=null,wt=!1}}}function s(){let K=!1,wt=null,te=null,we=null,xe=null,be=null,_e=null,hn=null,de=null;return{setTest:function(Xe){K||(Xe?Wt(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(Xe){wt!==Xe&&!K&&(i.stencilMask(Xe),wt=Xe)},setFunc:function(Xe,cn,Ie){(te!==Xe||we!==cn||xe!==Ie)&&(i.stencilFunc(Xe,cn,Ie),te=Xe,we=cn,xe=Ie)},setOp:function(Xe,cn,Ie){(be!==Xe||_e!==cn||hn!==Ie)&&(i.stencilOp(Xe,cn,Ie),be=Xe,_e=cn,hn=Ie)},setLocked:function(Xe){K=Xe},setClear:function(Xe){de!==Xe&&(i.clearStencil(Xe),de=Xe)},reset:function(){K=!1,wt=null,te=null,we=null,xe=null,be=null,_e=null,hn=null,de=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],x=null,m=!1,g=null,w=null,O=null,P=null,G=null,D=null,b=null,C=new Ze(0,0,0),et=0,j=!1,W=null,V=null,X=null,v=null,L=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,T=i.getParameter(i.VERSION);T.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(T)[1]),N=k>=1):T.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),N=k>=2);let F=null,z={},it=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),st=new Wn().fromArray(it),It=new Wn().fromArray(Tt);function Rt(K,wt,te,we){let xe=new Uint8Array(4),be=i.createTexture();i.bindTexture(K,be),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _e=0;_e<te;_e++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(wt+_e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return be}let Ut={};Ut[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Wt(i.DEPTH_TEST),o.setFunc(Wo),Nt(!1),Ot(kf),Wt(i.CULL_FACE),Gt(co);function Wt(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function ct(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function zt(K,wt){return f[K]!==wt?(i.bindFramebuffer(K,wt),f[K]=wt,K===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=wt),K===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function q(K,wt){let te=p,we=!1;if(K){te=u.get(wt),te===void 0&&(te=[],u.set(wt,te));let xe=K.textures;if(te.length!==xe.length||te[0]!==i.COLOR_ATTACHMENT0){for(let be=0,_e=xe.length;be<_e;be++)te[be]=i.COLOR_ATTACHMENT0+be;te.length=xe.length,we=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,we=!0);we&&i.drawBuffers(te)}function H(K){return x!==K?(i.useProgram(K),x=K,!0):!1}let rt={[lo]:i.FUNC_ADD,[Wd]:i.FUNC_SUBTRACT,[Xd]:i.FUNC_REVERSE_SUBTRACT};rt[qd]=i.MIN,rt[Yd]=i.MAX;let xt={[Zd]:i.ZERO,[Jd]:i.ONE,[$d]:i.SRC_COLOR,[Vf]:i.SRC_ALPHA,[np]:i.SRC_ALPHA_SATURATE,[tp]:i.DST_COLOR,[Kd]:i.DST_ALPHA,[jd]:i.ONE_MINUS_SRC_COLOR,[Hf]:i.ONE_MINUS_SRC_ALPHA,[ep]:i.ONE_MINUS_DST_COLOR,[Qd]:i.ONE_MINUS_DST_ALPHA,[ip]:i.CONSTANT_COLOR,[sp]:i.ONE_MINUS_CONSTANT_COLOR,[rp]:i.CONSTANT_ALPHA,[op]:i.ONE_MINUS_CONSTANT_ALPHA};function Gt(K,wt,te,we,xe,be,_e,hn,de,Xe){if(K===co){m===!0&&(ct(i.BLEND),m=!1);return}if(m===!1&&(Wt(i.BLEND),m=!0),K!==Hd){if(K!==g||Xe!==j){if((w!==lo||G!==lo)&&(i.blendEquation(i.FUNC_ADD),w=lo,G=lo),Xe)switch(K){case ra:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gr:i.blendFunc(i.ONE,i.ONE);break;case zf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:sn("WebGLState: Invalid blending: ",K);break}else switch(K){case ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zf:sn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gf:sn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:sn("WebGLState: Invalid blending: ",K);break}O=null,P=null,D=null,b=null,C.set(0,0,0),et=0,g=K,j=Xe}return}xe=xe||wt,be=be||te,_e=_e||we,(wt!==w||xe!==G)&&(i.blendEquationSeparate(rt[wt],rt[xe]),w=wt,G=xe),(te!==O||we!==P||be!==D||_e!==b)&&(i.blendFuncSeparate(xt[te],xt[we],xt[be],xt[_e]),O=te,P=we,D=be,b=_e),(hn.equals(C)===!1||de!==et)&&(i.blendColor(hn.r,hn.g,hn.b,de),C.copy(hn),et=de),g=K,j=!1}function Pt(K,wt){K.side===Vi?ct(i.CULL_FACE):Wt(i.CULL_FACE);let te=K.side===Ti;wt&&(te=!te),Nt(te),K.blending===ra&&K.transparent===!1?Gt(co):Gt(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let we=K.stencilWrite;a.setTest(we),we&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),vt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?Wt(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(K){W!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),W=K)}function Ot(K){K!==zd?(Wt(i.CULL_FACE),K!==V&&(K===kf?i.cullFace(i.BACK):K===Gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),V=K}function ht(K){K!==X&&(N&&i.lineWidth(K),X=K)}function vt(K,wt,te){K?(Wt(i.POLYGON_OFFSET_FILL),(v!==wt||L!==te)&&(v=wt,L=te,o.getReversed()&&(wt=-wt,te=-te),i.polygonOffset(wt,te))):ct(i.POLYGON_OFFSET_FILL)}function ee(K){K?Wt(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function _t(K){K===void 0&&(K=i.TEXTURE0+J-1),F!==K&&(i.activeTexture(K),F=K)}function Lt(K,wt,te){te===void 0&&(F===null?te=i.TEXTURE0+J-1:te=F);let we=z[te];we===void 0&&(we={type:void 0,texture:void 0},z[te]=we),(we.type!==K||we.texture!==wt)&&(F!==te&&(i.activeTexture(te),F=te),i.bindTexture(K,wt||Ut[K]),we.type=K,we.texture=wt)}function Z(){let K=z[F];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function Re(){try{i.compressedTexImage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function me(){try{i.texSubImage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function ie(){try{i.texSubImage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function Ue(){try{i.texStorage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function Y(){try{i.texStorage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function R(){try{i.texImage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function Et(){try{i.texImage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function re(K){return d[K]!==void 0?d[K]:i.getParameter(K)}function jt(K,wt){d[K]!==wt&&(i.pixelStorei(K,wt),d[K]=wt)}function Me(K){st.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),st.copy(K))}function oe(K){It.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),It.copy(K))}function Qt(K,wt){let te=c.get(wt);te===void 0&&(te=new WeakMap,c.set(wt,te));let we=te.get(K);we===void 0&&(we=i.getUniformBlockIndex(wt,K.name),i.uniformBlockBinding(wt,we,we),te.set(K,we))}function se(K,wt,te){let xe=c.get(wt).get(K);l[xe]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,te),l[xe]=te)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},F=null,z={},f={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,w=null,O=null,P=null,G=null,D=null,b=null,C=new Ze(0,0,0),et=0,j=!1,W=null,V=null,X=null,v=null,L=null,st.set(0,0,i.canvas.width,i.canvas.height),It.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Wt,disable:ct,bindFramebuffer:zt,drawBuffers:q,useProgram:H,setBlending:Gt,setMaterial:Pt,setFlipSided:Nt,setCullFace:Ot,setLineWidth:ht,setPolygonOffset:vt,setScissorTest:ee,activeTexture:_t,bindTexture:Lt,unbindTexture:Z,compressedTexImage2D:ue,compressedTexImage3D:Re,texImage2D:R,texImage3D:Et,pixelStorei:jt,getParameter:re,updateUBOMapping:Qt,uniformBlockBinding:se,texStorage2D:Ue,texStorage3D:Y,texSubImage2D:me,texSubImage3D:ie,compressedTexSubImage2D:Ce,compressedTexSubImage3D:ve,scissor:Me,viewport:oe,reset:ut}}function r_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bn,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,x=new FinalizationRegistry(Y=>p.delete(Y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(Y,R){return m?new OffscreenCanvas(Y,R):Va("canvas")}function w(Y,R,Et){let re=1,jt=Ue(Y);if((jt.width>Et||jt.height>Et)&&(re=Et/Math.max(jt.width,jt.height)),re<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let Me=Math.floor(re*jt.width),oe=Math.floor(re*jt.height);f===void 0&&(f=g(Me,oe));let Qt=R?g(Me,oe):f;return Qt.width=Me,Qt.height=oe,Qt.getContext("2d").drawImage(Y,0,0,Me,oe),Ke("WebGLRenderer: Texture has been resized from ("+jt.width+"x"+jt.height+") to ("+Me+"x"+oe+")."),Qt}else return"data"in Y&&Ke("WebGLRenderer: Image in DataTexture is too big ("+jt.width+"x"+jt.height+")."),Y;return Y}function O(Y){return Y.generateMipmaps}function P(Y){i.generateMipmap(Y)}function G(Y){return Y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?i.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(Y,R,Et,re,jt,Me=!1){if(Y!==null){if(i[Y]!==void 0)return i[Y];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let oe;re&&(oe=t.get("EXT_texture_norm16"),oe||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Qt=R;if(R===i.RED&&(Et===i.FLOAT&&(Qt=i.R32F),Et===i.HALF_FLOAT&&(Qt=i.R16F),Et===i.UNSIGNED_BYTE&&(Qt=i.R8),Et===i.UNSIGNED_SHORT&&oe&&(Qt=oe.R16_EXT),Et===i.SHORT&&oe&&(Qt=oe.R16_SNORM_EXT)),R===i.RED_INTEGER&&(Et===i.UNSIGNED_BYTE&&(Qt=i.R8UI),Et===i.UNSIGNED_SHORT&&(Qt=i.R16UI),Et===i.UNSIGNED_INT&&(Qt=i.R32UI),Et===i.BYTE&&(Qt=i.R8I),Et===i.SHORT&&(Qt=i.R16I),Et===i.INT&&(Qt=i.R32I)),R===i.RG&&(Et===i.FLOAT&&(Qt=i.RG32F),Et===i.HALF_FLOAT&&(Qt=i.RG16F),Et===i.UNSIGNED_BYTE&&(Qt=i.RG8),Et===i.UNSIGNED_SHORT&&oe&&(Qt=oe.RG16_EXT),Et===i.SHORT&&oe&&(Qt=oe.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(Et===i.UNSIGNED_BYTE&&(Qt=i.RG8UI),Et===i.UNSIGNED_SHORT&&(Qt=i.RG16UI),Et===i.UNSIGNED_INT&&(Qt=i.RG32UI),Et===i.BYTE&&(Qt=i.RG8I),Et===i.SHORT&&(Qt=i.RG16I),Et===i.INT&&(Qt=i.RG32I)),R===i.RGB_INTEGER&&(Et===i.UNSIGNED_BYTE&&(Qt=i.RGB8UI),Et===i.UNSIGNED_SHORT&&(Qt=i.RGB16UI),Et===i.UNSIGNED_INT&&(Qt=i.RGB32UI),Et===i.BYTE&&(Qt=i.RGB8I),Et===i.SHORT&&(Qt=i.RGB16I),Et===i.INT&&(Qt=i.RGB32I)),R===i.RGBA_INTEGER&&(Et===i.UNSIGNED_BYTE&&(Qt=i.RGBA8UI),Et===i.UNSIGNED_SHORT&&(Qt=i.RGBA16UI),Et===i.UNSIGNED_INT&&(Qt=i.RGBA32UI),Et===i.BYTE&&(Qt=i.RGBA8I),Et===i.SHORT&&(Qt=i.RGBA16I),Et===i.INT&&(Qt=i.RGBA32I)),R===i.RGB&&(Et===i.UNSIGNED_SHORT&&oe&&(Qt=oe.RGB16_EXT),Et===i.SHORT&&oe&&(Qt=oe.RGB16_SNORM_EXT),Et===i.UNSIGNED_INT_5_9_9_9_REV&&(Qt=i.RGB9_E5),Et===i.UNSIGNED_INT_10F_11F_11F_REV&&(Qt=i.R11F_G11F_B10F)),R===i.RGBA){let se=Me?Ga:Mn.getTransfer(jt);Et===i.FLOAT&&(Qt=i.RGBA32F),Et===i.HALF_FLOAT&&(Qt=i.RGBA16F),Et===i.UNSIGNED_BYTE&&(Qt=se===Cn?i.SRGB8_ALPHA8:i.RGBA8),Et===i.UNSIGNED_SHORT&&oe&&(Qt=oe.RGBA16_EXT),Et===i.SHORT&&oe&&(Qt=oe.RGBA16_SNORM_EXT),Et===i.UNSIGNED_SHORT_4_4_4_4&&(Qt=i.RGBA4),Et===i.UNSIGNED_SHORT_5_5_5_1&&(Qt=i.RGB5_A1)}return(Qt===i.R16F||Qt===i.R32F||Qt===i.RG16F||Qt===i.RG32F||Qt===i.RGBA16F||Qt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Qt}function b(Y,R){let Et;return Y?R===null||R===As||R===fo?Et=i.DEPTH24_STENCIL8:R===ms?Et=i.DEPTH32F_STENCIL8:R===ca&&(Et=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===As||R===fo?Et=i.DEPTH_COMPONENT24:R===ms?Et=i.DEPTH_COMPONENT32F:R===ca&&(Et=i.DEPTH_COMPONENT16),Et}function C(Y,R){return O(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==_i&&Y.minFilter!==ki?Math.log2(Math.max(R.width,R.height))+1:Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?R.mipmaps.length:1}function et(Y){let R=new WeakRef(Y);n.get(Y).__ref=R,p.add(R),x.register(Y,R,R)}function j(Y){let R=n.get(Y).__ref;R!==void 0&&(p.delete(R),x.unregister(R))}function W(Y){X(Y.target)}function V(Y){v(Y.target)}function X(Y){Y.removeEventListener("dispose",W),j(Y),J(Y),Y.isVideoTexture&&h.delete(Y),Y.isHTMLTexture&&d.delete(Y)}function v(Y){Y.removeEventListener("dispose",V),j(Y),k(Y)}function L(){for(let Y of p){let R=Y.deref();R!==void 0&&(R.isRenderTarget===!0?v(R):X(R))}p.clear(),d.clear()}function J(Y){let R=n.get(Y);if(R.__webglInit===void 0)return;let Et=Y.source,re=u.get(Et);if(re){let jt=re[R.__cacheKey];jt.usedTimes--,jt.usedTimes===0&&N(Y),Object.keys(re).length===0&&u.delete(Et)}n.remove(Y)}function N(Y){let R=n.get(Y);i.deleteTexture(R.__webglTexture);let Et=Y.source,re=u.get(Et);delete re[R.__cacheKey],o.memory.textures--}function k(Y){let R=n.get(Y);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Et=Y.depthTexture;if(Et&&Et.renderTarget===Y&&X(Et),Y.isWebGLCubeRenderTarget)for(let jt=0;jt<6;jt++){if(Array.isArray(R.__webglFramebuffer[jt]))for(let Me=0;Me<R.__webglFramebuffer[jt].length;Me++)i.deleteFramebuffer(R.__webglFramebuffer[jt][Me]);else i.deleteFramebuffer(R.__webglFramebuffer[jt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[jt])}else{if(Array.isArray(R.__webglFramebuffer))for(let jt=0;jt<R.__webglFramebuffer.length;jt++)i.deleteFramebuffer(R.__webglFramebuffer[jt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let jt=0;jt<R.__webglColorRenderbuffer.length;jt++)R.__webglColorRenderbuffer[jt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[jt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let re=Y.textures;for(let jt=0,Me=re.length;jt<Me;jt++){let oe=n.get(re[jt]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(re[jt])}n.remove(Y)}let T=0;function F(){T=0}function z(){return T}function it(Y){T=Y}function Tt(){let Y=T;return Y>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(Y+1)+" texture units while this GPU supports only "+s.maxTextures),T+=1,Y}function st(Y){let R=[];return R.push(Y.wrapS),R.push(Y.wrapT),R.push(Y.wrapR||0),R.push(Y.magFilter),R.push(Y.minFilter),R.push(Y.anisotropy),R.push(Y.internalFormat),R.push(Y.format),R.push(Y.type),R.push(Y.generateMipmaps),R.push(Y.mipmapsAutoUpdate),R.push(Y.premultiplyAlpha),R.push(Y.flipY),R.push(Y.unpackAlignment),R.push(Y.colorSpace),R.join()}function It(Y,R){let Et=n.get(Y);if(Y.isVideoTexture&&Ce(Y),Y.isRenderTargetTexture===!1&&Y.isExternalTexture!==!0&&Y.version>0&&Et.__version!==Y.version){let re=Y.image;if(re===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(Et,Y,R);return}}else Y.isExternalTexture&&(Et.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Et.__webglTexture,i.TEXTURE0+R)}function Rt(Y,R){let Et=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&Et.__version!==Y.version){Pt(Et,Y,R);return}else Y.isExternalTexture&&(Et.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Et.__webglTexture,i.TEXTURE0+R)}function Ut(Y,R){let Et=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&Et.__version!==Y.version){Pt(Et,Y,R);return}e.bindTexture(i.TEXTURE_3D,Et.__webglTexture,i.TEXTURE0+R)}function Wt(Y,R){let Et=n.get(Y);if(Y.version>0&&Et.__version!==Y.version){Nt(Et,Y,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Et.__webglTexture,i.TEXTURE0+R)}let ct={[Xo]:i.REPEAT,[Bs]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},zt={[_i]:i.NEAREST,[lp]:i.NEAREST_MIPMAP_NEAREST,[lc]:i.NEAREST_MIPMAP_LINEAR,[ki]:i.LINEAR,[Wl]:i.LINEAR_MIPMAP_NEAREST,[pr]:i.LINEAR_MIPMAP_LINEAR},q={[dp]:i.NEVER,[ou]:i.ALWAYS,[pp]:i.LESS,[su]:i.LEQUAL,[mp]:i.EQUAL,[ru]:i.GEQUAL,[gp]:i.GREATER,[xp]:i.NOTEQUAL};function H(Y,R){if(R.type===ms&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ki||R.magFilter===Wl||R.magFilter===lc||R.magFilter===pr||R.minFilter===ki||R.minFilter===Wl||R.minFilter===lc||R.minFilter===pr)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Y,i.TEXTURE_WRAP_S,ct[R.wrapS]),i.texParameteri(Y,i.TEXTURE_WRAP_T,ct[R.wrapT]),(Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Y,i.TEXTURE_WRAP_R,ct[R.wrapR]),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,zt[R.magFilter]),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,zt[R.minFilter]),R.compareFunction&&(i.texParameteri(Y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Y,i.TEXTURE_COMPARE_FUNC,q[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===_i||R.minFilter!==lc&&R.minFilter!==pr||R.type===ms&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Y,Et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function rt(Y,R){let Et=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,R.addEventListener("dispose",W),et(R));let re=R.source,jt=u.get(re);jt===void 0&&(jt={},u.set(re,jt));let Me=st(R);if(Me!==Y.__cacheKey){jt[Me]===void 0&&(jt[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Et=!0),jt[Me].usedTimes++;let oe=jt[Y.__cacheKey];oe!==void 0&&(jt[Y.__cacheKey].usedTimes--,oe.usedTimes===0&&N(R)),Y.__cacheKey=Me,Y.__webglTexture=jt[Me].texture}return Et}function xt(Y,R,Et){return Math.floor(Math.floor(Y/Et)/R)}function Gt(Y,R,Et,re){let Me=Y.updateRanges;if(Me.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,Et,re,R.data);else{Me.sort((K,wt)=>K.start-wt.start);let oe=0;for(let K=1;K<Me.length;K++){let wt=Me[oe],te=Me[K],we=wt.start+wt.count,xe=xt(te.start,R.width,4),be=xt(wt.start,R.width,4);te.start<=we+1&&xe===be&&xt(te.start+te.count-1,R.width,4)===xe?wt.count=Math.max(wt.count,te.start+te.count-wt.start):(++oe,Me[oe]=te)}Me.length=oe+1;let Qt=e.getParameter(i.UNPACK_ROW_LENGTH),se=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let K=0,wt=Me.length;K<wt;K++){let te=Me[K],we=Math.floor(te.start/4),xe=Math.ceil(te.count/4),be=we%R.width,_e=Math.floor(we/R.width),hn=xe,de=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,be),e.pixelStorei(i.UNPACK_SKIP_ROWS,_e),e.texSubImage2D(i.TEXTURE_2D,0,be,_e,hn,de,Et,re,R.data)}Y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Qt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,se),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function Pt(Y,R,Et){let re=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(re=i.TEXTURE_3D);let jt=rt(Y,R),Me=R.source;e.bindTexture(re,Y.__webglTexture,i.TEXTURE0+Et);let oe=n.get(Me);if(Me.version!==oe.__version||jt===!0){if(e.activeTexture(i.TEXTURE0+Et),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let de=Mn.getPrimaries(Mn.workingColorSpace),Xe=R.colorSpace===gr?null:Mn.getPrimaries(R.colorSpace),cn=R.colorSpace===gr||de===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,cn)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let se=w(R.image,!1,s.maxTextureSize);se=ve(R,se);let ut=r.convert(R.format,R.colorSpace),K=r.convert(R.type),wt=D(R.internalFormat,ut,K,R.normalized,R.colorSpace,R.isVideoTexture);H(re,R);let te,we=R.mipmaps,xe=R.isVideoTexture!==!0,be=oe.__version===void 0||jt===!0,_e=Me.dataReady,hn=C(R,se);if(R.isDepthTexture)wt=b(R.format===mr,R.type),be&&(xe?e.texStorage2D(i.TEXTURE_2D,1,wt,se.width,se.height):e.texImage2D(i.TEXTURE_2D,0,wt,se.width,se.height,0,ut,K,null));else if(R.isDataTexture)if(we.length>0){xe&&be&&e.texStorage2D(i.TEXTURE_2D,hn,wt,we[0].width,we[0].height);for(let de=0,Xe=we.length;de<Xe;de++)te=we[de],xe?_e&&e.texSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,ut,K,te.data):e.texImage2D(i.TEXTURE_2D,de,wt,te.width,te.height,0,ut,K,te.data);R.generateMipmaps=!1}else xe?(be&&e.texStorage2D(i.TEXTURE_2D,hn,wt,se.width,se.height),_e&&Gt(R,se,ut,K)):e.texImage2D(i.TEXTURE_2D,0,wt,se.width,se.height,0,ut,K,se.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){xe&&be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,hn,wt,we[0].width,we[0].height,se.depth);for(let de=0,Xe=we.length;de<Xe;de++)if(te=we[de],R.format!==Es)if(ut!==null)if(xe){if(_e)if(R.layerUpdates.size>0){let cn=du(te.width,te.height,R.format,R.type);for(let Ie of R.layerUpdates){let An=te.data.subarray(Ie*cn/te.data.BYTES_PER_ELEMENT,(Ie+1)*cn/te.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ie,te.width,te.height,1,ut,An)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,se.depth,ut,te.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,wt,te.width,te.height,se.depth,0,te.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?_e&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,se.depth,ut,K,te.data):e.texImage3D(i.TEXTURE_2D_ARRAY,de,wt,te.width,te.height,se.depth,0,ut,K,te.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{xe&&be&&e.texStorage2D(i.TEXTURE_2D,hn,wt,we[0].width,we[0].height);for(let de=0,Xe=we.length;de<Xe;de++)te=we[de],R.format!==Es?ut!==null?xe?_e&&e.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,ut,te.data):e.compressedTexImage2D(i.TEXTURE_2D,de,wt,te.width,te.height,0,te.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?_e&&e.texSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,ut,K,te.data):e.texImage2D(i.TEXTURE_2D,de,wt,te.width,te.height,0,ut,K,te.data)}else if(R.isDataArrayTexture)if(xe){if(be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,hn,wt,se.width,se.height,se.depth),_e)if(R.layerUpdates.size>0){let de=du(se.width,se.height,R.format,R.type);for(let Xe of R.layerUpdates){let cn=se.data.subarray(Xe*de/se.data.BYTES_PER_ELEMENT,(Xe+1)*de/se.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,se.width,se.height,1,ut,K,cn)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ut,K,se.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,se.width,se.height,se.depth,0,ut,K,se.data);else if(R.isData3DTexture)xe?(be&&e.texStorage3D(i.TEXTURE_3D,hn,wt,se.width,se.height,se.depth),_e&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ut,K,se.data)):e.texImage3D(i.TEXTURE_3D,0,wt,se.width,se.height,se.depth,0,ut,K,se.data);else if(R.isFramebufferTexture){if(be)if(xe)e.texStorage2D(i.TEXTURE_2D,hn,wt,se.width,se.height);else{let de=se.width,Xe=se.height;for(let cn=0;cn<hn;cn++)e.texImage2D(i.TEXTURE_2D,cn,wt,de,Xe,0,ut,K,null),de>>=1,Xe>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),se.parentNode!==de){de.appendChild(se),d.add(R),de.onpaint=Xe=>{let cn=Xe.changedElements;for(let Ie of d)cn.includes(Ie.image)&&(Ie.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let cn=i.RGBA,Ie=i.RGBA,An=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,cn,Ie,An,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(xe&&be){let de=Ue(we[0]);e.texStorage2D(i.TEXTURE_2D,hn,wt,de.width,de.height)}for(let de=0,Xe=we.length;de<Xe;de++)te=we[de],xe?_e&&e.texSubImage2D(i.TEXTURE_2D,de,0,0,ut,K,te):e.texImage2D(i.TEXTURE_2D,de,wt,ut,K,te);R.generateMipmaps=!1}else if(xe){if(be){let de=Ue(se);e.texStorage2D(i.TEXTURE_2D,hn,wt,de.width,de.height)}_e&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,K,se)}else e.texImage2D(i.TEXTURE_2D,0,wt,ut,K,se);O(R)&&R.mipmapsAutoUpdate===!0&&P(re),oe.__version=Me.version,R.onUpdate&&R.onUpdate(R)}Y.__version=R.version}function Nt(Y,R,Et){if(R.image.length!==6)return;let re=rt(Y,R),jt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+Et);let Me=n.get(jt);if(jt.version!==Me.__version||re===!0){e.activeTexture(i.TEXTURE0+Et);let oe=Mn.getPrimaries(Mn.workingColorSpace),Qt=R.colorSpace===gr?null:Mn.getPrimaries(R.colorSpace),se=R.colorSpace===gr||oe===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ut=R.isCompressedTexture||R.image[0].isCompressedTexture,K=R.image[0]&&R.image[0].isDataTexture,wt=[];for(let Ie=0;Ie<6;Ie++)!ut&&!K?wt[Ie]=w(R.image[Ie],!0,s.maxCubemapSize):wt[Ie]=K?R.image[Ie].image:R.image[Ie],wt[Ie]=ve(R,wt[Ie]);let te=wt[0],we=r.convert(R.format,R.colorSpace),xe=r.convert(R.type),be=D(R.internalFormat,we,xe,R.normalized,R.colorSpace),_e=R.isVideoTexture!==!0,hn=Me.__version===void 0||re===!0,de=jt.dataReady,Xe=C(R,te);H(i.TEXTURE_CUBE_MAP,R);let cn;if(R.isDepthTexture){if(be=b(R.format===mr,R.type),hn)if(_e)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,te.width,te.height);else for(let Ie=0;Ie<6;Ie++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,be,te.width,te.height,0,we,xe,null)}else if(ut){_e&&hn&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,be,te.width,te.height);for(let Ie=0;Ie<6;Ie++){cn=wt[Ie].mipmaps;for(let An=0;An<cn.length;An++){let ti=cn[An];R.format!==Es?we!==null?_e?de&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,An,0,0,ti.width,ti.height,we,ti.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,An,be,ti.width,ti.height,0,ti.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?de&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,An,0,0,ti.width,ti.height,we,xe,ti.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,An,be,ti.width,ti.height,0,we,xe,ti.data)}}}else{if(cn=R.mipmaps,_e&&hn){cn.length>0&&Xe++;let Ie=Ue(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,be,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(K){_e?de&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,wt[Ie].width,wt[Ie].height,we,xe,wt[Ie].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,be,wt[Ie].width,wt[Ie].height,0,we,xe,wt[Ie].data);for(let An=0;An<cn.length;An++){let Ge=cn[An].image[Ie].image;_e?de&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,An+1,0,0,Ge.width,Ge.height,we,xe,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,An+1,be,Ge.width,Ge.height,0,we,xe,Ge.data)}}else{_e?de&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,we,xe,wt[Ie]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,be,we,xe,wt[Ie]);for(let An=0;An<cn.length;An++){let ti=cn[An];_e?de&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,An+1,0,0,we,xe,ti.image[Ie]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,An+1,be,we,xe,ti.image[Ie])}}}O(R)&&R.mipmapsAutoUpdate===!0&&P(i.TEXTURE_CUBE_MAP),Me.__version=jt.version,R.onUpdate&&R.onUpdate(R)}Y.__version=R.version}function Ot(Y,R,Et,re,jt,Me){let oe=r.convert(Et.format,Et.colorSpace),Qt=r.convert(Et.type),se=D(Et.internalFormat,oe,Qt,Et.normalized,Et.colorSpace),ut=n.get(R),K=n.get(Et);if(K.__renderTarget=R,!ut.__hasExternalTextures){let wt=Math.max(1,R.width>>Me),te=Math.max(1,R.height>>Me);jt===i.TEXTURE_3D||jt===i.TEXTURE_2D_ARRAY?e.texImage3D(jt,Me,se,wt,te,R.depth,0,oe,Qt,null):e.texImage2D(jt,Me,se,wt,te,0,oe,Qt,null)}e.bindFramebuffer(i.FRAMEBUFFER,Y),ie(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,jt,K.__webglTexture,0,me(R)):(jt===i.TEXTURE_2D||jt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&jt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,jt,K.__webglTexture,Me),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(Y,R,Et){if(i.bindRenderbuffer(i.RENDERBUFFER,Y),R.depthBuffer){let re=R.depthTexture,jt=re&&re.isDepthTexture?re.type:null,Me=b(R.stencilBuffer,jt),oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ie(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(R),Me,R.width,R.height):Et?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(R),Me,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Me,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Y)}else{let re=R.textures;for(let jt=0;jt<re.length;jt++){let Me=re[jt],oe=r.convert(Me.format,Me.colorSpace),Qt=r.convert(Me.type),se=D(Me.internalFormat,oe,Qt,Me.normalized,Me.colorSpace);ie(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(R),se,R.width,R.height):Et?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(R),se,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,se,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(Y,R,Et){let re=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Y),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let jt=n.get(R.depthTexture);jt.__renderTarget=R;let Me=re?R.depthTexture.image[0]:R.depthTexture.image;(!jt.__webglTexture||Me.width!==R.width||Me.height!==R.height)&&(Me.width=R.width,Me.height=R.height,R.depthTexture.needsUpdate=!0),re?Wt(R.depthTexture,0):It(R.depthTexture,0);let oe=jt.__webglTexture,Qt=me(R),se=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+Et:i.TEXTURE_2D,ut=R.depthTexture.format===mr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===fr)ie(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,se,oe,0,Qt):i.framebufferTexture2D(i.FRAMEBUFFER,ut,se,oe,0);else if(R.depthTexture.format===mr)ie(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,se,oe,0,Qt):i.framebufferTexture2D(i.FRAMEBUFFER,ut,se,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(Y){let R=n.get(Y),Et=Y.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==Y.depthTexture){let re=Y.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),re){let jt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,re.removeEventListener("dispose",jt)};re.addEventListener("dispose",jt),R.__depthDisposeCallback=jt}R.__boundDepthTexture=re}if(Y.depthTexture&&!R.__autoAllocateDepthBuffer)if(Et)for(let re=0;re<6;re++)vt(R.__webglFramebuffer[re],Y,re);else Y.texture.mipmaps.length>0?vt(R.__webglFramebuffer[0],Y,0):vt(R.__webglFramebuffer,Y,0);else if(Et){R.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[re]),R.__webglDepthbuffer[re]===void 0)R.__webglDepthbuffer[re]=i.createRenderbuffer(),ht(R.__webglDepthbuffer[re],Y,!1);else{let jt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=R.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,jt,i.RENDERBUFFER,Me)}}else if(Y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),ht(R.__webglDepthbuffer,Y,!1);else{let jt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,jt,i.RENDERBUFFER,Me)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(Y,R,Et){let re=n.get(Y);R!==void 0&&Ot(re.__webglFramebuffer,Y,Y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Et!==void 0&&ee(Y)}function Lt(Y){let R=Y.texture,Et=n.get(Y),re=n.get(R);Y.addEventListener("dispose",V),et(Y);let jt=Y.textures,Me=Y.isWebGLCubeRenderTarget===!0,oe=jt.length>1;if(oe||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=R.version,o.memory.textures++),Me){Et.__webglFramebuffer=[];for(let Qt=0;Qt<6;Qt++)if(R.mipmaps.length>0){Et.__webglFramebuffer[Qt]=[];for(let se=0;se<R.mipmaps.length;se++)Et.__webglFramebuffer[Qt][se]=i.createFramebuffer()}else Et.__webglFramebuffer[Qt]=i.createFramebuffer()}else{if(R.mipmaps.length>0){Et.__webglFramebuffer=[];for(let Qt=0;Qt<R.mipmaps.length;Qt++)Et.__webglFramebuffer[Qt]=i.createFramebuffer()}else Et.__webglFramebuffer=i.createFramebuffer();if(oe)for(let Qt=0,se=jt.length;Qt<se;Qt++){let ut=n.get(jt[Qt]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(Y.samples>0&&ie(Y)===!1){Et.__webglMultisampledFramebuffer=i.createFramebuffer(),Et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer);for(let Qt=0;Qt<jt.length;Qt++){let se=jt[Qt];Et.__webglColorRenderbuffer[Qt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Et.__webglColorRenderbuffer[Qt]);let ut=r.convert(se.format,se.colorSpace),K=r.convert(se.type),wt=D(se.internalFormat,ut,K,se.normalized,se.colorSpace,Y.isXRRenderTarget===!0),te=me(Y);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,wt,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Qt])}i.bindRenderbuffer(i.RENDERBUFFER,null),Y.depthBuffer&&(Et.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(Et.__webglDepthRenderbuffer,Y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){e.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),H(i.TEXTURE_CUBE_MAP,R);for(let Qt=0;Qt<6;Qt++)if(R.mipmaps.length>0)for(let se=0;se<R.mipmaps.length;se++)Ot(Et.__webglFramebuffer[Qt][se],Y,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,se);else Ot(Et.__webglFramebuffer[Qt],Y,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,0);O(R)?P(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(oe){for(let Qt=0,se=jt.length;Qt<se;Qt++){let ut=jt[Qt],K=n.get(ut),wt=i.TEXTURE_2D;(Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(wt=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,K.__webglTexture),H(wt,ut),Ot(Et.__webglFramebuffer,Y,ut,i.COLOR_ATTACHMENT0+Qt,wt,0),O(ut)&&P(wt)}e.unbindTexture()}else{let Qt=i.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(Qt=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Qt,re.__webglTexture),H(Qt,R),R.mipmaps.length>0)for(let se=0;se<R.mipmaps.length;se++)Ot(Et.__webglFramebuffer[se],Y,R,i.COLOR_ATTACHMENT0,Qt,se);else Ot(Et.__webglFramebuffer,Y,R,i.COLOR_ATTACHMENT0,Qt,0);O(R)?P(Qt):R.mipmaps.length>0&&i.texParameteri(Qt,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}Y.depthBuffer&&ee(Y)}function Z(Y){let R=Y.textures;for(let Et=0,re=R.length;Et<re;Et++){let jt=R[Et];if(O(jt)&&jt.mipmapsAutoUpdate===!0){let Me=G(Y),oe=n.get(jt).__webglTexture;e.bindTexture(Me,oe),P(Me),e.unbindTexture()}}}let ue=[];function Re(Y){if(Y.samples>0){if(ie(Y)===!1){let R=Y.textures,Et=Y.width,re=Y.height,jt=i.COLOR_BUFFER_BIT,Me=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(Y),Qt=R.length>1;if(Qt)for(let ut=0;ut<R.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),Y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ut=0;ut<R.length;ut++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(jt|=i.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(jt|=i.STENCIL_BUFFER_BIT)),Qt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ut]);let K=n.get(R[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,Et,re,0,0,Et,re,jt,i.NEAREST),l===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+ut),Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&ue.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Qt)for(let ut=0;ut<R.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ut]);let K=n.get(R[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&l){let R=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function me(Y){return Math.min(s.maxSamples,Y.samples)}function ie(Y){let R=n.get(Y);return Y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ce(Y){let R=o.render.frame;h.get(Y)!==R&&(h.set(Y,R),Y.update())}function ve(Y,R){let Et=Y.colorSpace,re=Y.format,jt=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||Et!==za&&Et!==gr&&(Mn.getTransfer(Et)===Cn?(re!==Es||jt!==Hi)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):sn("WebGLTextures: Unsupported texture color space:",Et)),R}function Ue(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(c.width=Y.naturalWidth||Y.width,c.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(c.width=Y.displayWidth,c.height=Y.displayHeight):(c.width=Y.width,c.height=Y.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=F,this.getTextureUnits=z,this.setTextureUnits=it,this.setTexture2D=It,this.setTexture2DArray=Rt,this.setTexture3D=Ut,this.setTextureCube=Wt,this.rebindTextures=_t,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=ie,this.dispose=L}function o_(i,t){function e(n,s=gr){let r,o=Mn.getTransfer(s);if(n===Hi)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kf)return i.BYTE;if(n===Qf)return i.SHORT;if(n===ca)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===As)return i.UNSIGNED_INT;if(n===ms)return i.FLOAT;if(n===Ts)return i.HALF_FLOAT;if(n===nu)return i.ALPHA;if(n===iu)return i.RGB;if(n===Es)return i.RGBA;if(n===fr)return i.DEPTH_COMPONENT;if(n===mr)return i.DEPTH_STENCIL;if(n===Zl)return i.RED;if(n===Jl)return i.RED_INTEGER;if(n===Vr)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===hc||n===fc||n===uc||n===dc)if(o===Cn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Ql||n===th||n===eh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nh||n===ih||n===sh||n===rh||n===oh||n===pc||n===ah)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nh||n===ih)return o===Cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rh)return r.COMPRESSED_R11_EAC;if(n===oh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pc)return r.COMPRESSED_RG11_EAC;if(n===ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ch||n===lh||n===hh||n===fh||n===uh||n===dh||n===ph||n===mh||n===gh||n===xh||n===_h||n===yh||n===vh||n===Mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ch)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ph)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_h)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bh||n===Sh||n===wh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bh)return o===Cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ah||n===Th||n===mc||n===Eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ah)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var a_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new tc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new is({vertexShader:a_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new yn(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends ks{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new Eu,g={},w=e.getContextAttributes(),O=null,P=null,G=[],D=[],b=new bn,C=null,et=null,j=new Ii;j.viewport=new Wn;let W=new Ii;W.viewport=new Wn;let V=[j,W],X=new zl,v=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let It=G[st];return It===void 0&&(It=new Jo,G[st]=It),It.getTargetRaySpace()},this.getControllerGrip=function(st){let It=G[st];return It===void 0&&(It=new Jo,G[st]=It),It.getGripSpace()},this.getHand=function(st){let It=G[st];return It===void 0&&(It=new Jo,G[st]=It),It.getHandSpace()};function J(st){let It=D.indexOf(st.inputSource);if(It===-1)return;let Rt=G[It];Rt!==void 0&&(Rt.update(st.inputSource,st.frame,c||o),Rt.dispatchEvent({type:st.type,data:st.inputSource}))}function N(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",k);for(let st=0;st<G.length;st++){let It=D[st];It!==null&&(D[st]=null,G[st].disconnect(It))}v=null,L=null,m.reset();for(let st in g)delete g[st];if(t.setRenderTarget(O),u=null,f=null,d=null,s=null,P=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(b.width,b.height,!1),et!==null){let st=et.camera;st.fov=et.fov,st.zoom=et.zoom,st.updateProjectionMatrix(),et=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(O=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",N),s.addEventListener("inputsourceschange",k),w.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ut=null,Wt=null;w.depth&&(Wt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=w.stencil?mr:fr,Ut=w.stencil?fo:As);let ct={colorFormat:e.RGBA8,depthFormat:Wt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),P=new es(f.textureWidth,f.textureHeight,{format:Es,type:Hi,depthTexture:new ur(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),P=new es(u.framebufferWidth,u.framebufferHeight,{format:Es,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(st){for(let It=0;It<st.removed.length;It++){let Rt=st.removed[It],Ut=D.indexOf(Rt);Ut>=0&&(D[Ut]=null,G[Ut].disconnect(Rt))}for(let It=0;It<st.added.length;It++){let Rt=st.added[It],Ut=D.indexOf(Rt);if(Ut===-1){for(let ct=0;ct<G.length;ct++)if(ct>=D.length){D.push(Rt),Ut=ct;break}else if(D[ct]===null){D[ct]=Rt,Ut=ct;break}if(Ut===-1)break}let Wt=G[Ut];Wt&&Wt.connect(Rt)}}function T(st,It){It===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(It.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let It=st.near,Rt=st.far;m.texture!==null&&(m.depthNear>0&&(It=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),X.near=W.near=j.near=It,X.far=W.far=j.far=Rt,(v!==X.near||L!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),v=X.near,L=X.far),X.layers.mask=st.layers.mask|6,j.layers.mask=X.layers.mask&-5,W.layers.mask=X.layers.mask&-3;let Ut=st.parent,Wt=X.cameras;T(X,Ut);for(let ct=0;ct<Wt.length;ct++)T(Wt[ct],Ut);X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),et===null&&st.isPerspectiveCamera&&(et={camera:st,fov:st.fov,zoom:st.zoom}),F(st,X,Ut)};function F(st,It,Rt){Rt===null?st.matrix.copy(It.matrixWorld):(st.matrix.copy(Rt.matrixWorld),st.matrix.invert(),st.matrix.multiply(It.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(It.projectionMatrix),st.projectionMatrixInverse.copy(It.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Ha*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(st){l=st,f!==null&&(f.fixedFoveation=st),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=st)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(st){return g[st]};let z=null;function it(st,It){if(h=It.getViewerPose(c||o),p=It,h!==null){let Rt=h.views;u!==null&&(t.setRenderTargetFramebuffer(P,u.framebuffer),t.setRenderTarget(P));let Ut=!1;Rt.length!==X.cameras.length&&(X.cameras.length=0,Ut=!0);for(let q=0;q<Rt.length;q++){let H=Rt[q],rt=null;if(u!==null)rt=u.getViewport(H);else{let Gt=d.getViewSubImage(f,H);rt=Gt.viewport,q===0&&(t.setRenderTargetTextures(P,Gt.colorTexture,Gt.depthStencilTexture),t.setRenderTarget(P))}let xt=V[q];xt===void 0&&(xt=new Ii,xt.layers.enable(q),xt.viewport=new Wn,V[q]=xt),xt.matrix.fromArray(H.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(H.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(rt.x,rt.y,rt.width,rt.height),q===0&&(X.matrix.copy(xt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ut===!0&&X.cameras.push(xt)}let Wt=s.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let q=d.getDepthInformation(Rt[0]);q&&q.isValid&&q.texture&&m.init(q,s.renderState)}if(Wt&&Wt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let q=0;q<Rt.length;q++){let H=Rt[q].camera;if(H){let rt=g[H];rt||(rt=new tc,g[H]=rt);let xt=d.getCameraImage(H);rt.sourceTexture=xt}}}}for(let Rt=0;Rt<G.length;Rt++){let Ut=D[Rt],Wt=G[Rt];Ut!==null&&Wt!==void 0&&Wt.update(Ut,It,c||o)}z&&z(st,It),It.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:It}),p=null}let Tt=new Jp;Tt.setAnimationLoop(it),this.setAnimationLoop=function(st){z=st},this.dispose=function(){}}},l_=new wn,r0=new rn;r0.set(-1,0,0,0,1,0,0,0,1);function h_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,hu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,w,O,P){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,P)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,w,O):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ti&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ti&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=t.get(g),O=w.envMap,P=w.envMapRotation;O&&(m.envMap.value=O,m.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(P)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(r0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,O){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=O*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,w){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ti&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let w=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f_(i,t,e,n){let s={},r={};function o(w,O){let P=O.program;n.uniformBlockBinding(w,P,s[w.id])}function a(w,O){let P=s[w.id];P===void 0&&(p(w),P=l(w),s[w.id]=P,w.addEventListener("dispose",m));let G=O.program;n.updateUBOMapping(w,G);let D=t.render.frame;r[w.id]!==D&&(c(w),r[w.id]=D)}function l(w){let O=i.createBuffer(),P=w.__size,G=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,O),i.bufferData(i.UNIFORM_BUFFER,P,G),i.bindBuffer(i.UNIFORM_BUFFER,null),O}function c(w){let O=s[w.id],P=w.uniforms,G=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,O);for(let D=0,b=P.length;D<b;D++){let C=P[D];if(Array.isArray(C))for(let et=0,j=C.length;et<j;et++)h(C[et],D,et,G);else h(C,D,0,G)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,O,P,G){if(f(w,O,P,G)===!0){let D=w.__offset,b=w.value;if(Array.isArray(b)){let C=0;for(let et=0;et<b.length;et++){let j=b[et],W=x(j,!0);d(j,w.__data,C),C+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,w.__data)}}function d(w,O,P){typeof w=="number"||typeof w=="boolean"?O[P]=w:w.isMatrix3?(O[P]=w.elements[0],O[P+1]=w.elements[1],O[P+2]=w.elements[2],O[P+3]=0,O[P+4]=w.elements[3],O[P+5]=w.elements[4],O[P+6]=w.elements[5],O[P+7]=0,O[P+8]=w.elements[6],O[P+9]=w.elements[7],O[P+10]=w.elements[8],O[P+11]=0):ArrayBuffer.isView(w)?O.set(w.subarray(0,O.length-P),P):w.toArray(O,P)}function f(w,O,P,G){let D=w.value,b=O+"_"+P;if(Array.isArray(D)){G[b]===void 0&&(G[b]=[]);let C=G[b],et=!1;for(let j=0;j<D.length;j++)u(D[j],C,j)===!0&&(et=!0);return et}return u(D,G,b)}function u(w,O,P){if(O[P]===void 0)return typeof w=="number"||typeof w=="boolean"?O[P]=w:ArrayBuffer.isView(w)?O[P]=w.slice():O[P]=w.clone(),!0;{let G=O[P];if(typeof w=="number"||typeof w=="boolean"){if(G!==w)return O[P]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(G.equals(w)===!1)return G.copy(w),!0}}return!1}function p(w){let O=w.uniforms,P=0,G=16;for(let b=0,C=O.length;b<C;b++){let et=Array.isArray(O[b])?O[b]:[O[b]];for(let j=0,W=et.length;j<W;j++){let V=et[j],X=Array.isArray(V.value)?V.value:[V.value],v=Array.isArray(O[b])||Array.isArray(V.value),L=P;for(let N=0,k=X.length;N<k;N++){let T=X[N],F=x(T,v),z=P%G,it=z%F.boundary,Tt=z+it;P+=it,Tt!==0&&G-Tt<F.storage&&(P+=G-Tt),N===0&&(L=P),P+=F.storage}let J=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new J((P-L)/Float32Array.BYTES_PER_ELEMENT),V.__offset=L}}let D=P%G;return D>0&&(P+=G-D),w.__size=P,w.__cache={},this}function x(w,O){let P={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(P.boundary=4,P.storage=4):w.isVector2?(P.boundary=8,P.storage=8):w.isVector3||w.isColor?(P.boundary=16,P.storage=12):w.isVector4?(P.boundary=16,P.storage=16):w.isMatrix3?(P.boundary=16,P.storage=48):w.isMatrix4?(P.boundary=16,P.storage=64):w.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(P.boundary=16,P.storage=w.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",w),O===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function m(w){let O=w.target;O.removeEventListener("dispose",m),i.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:g}}var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qs=null;function d_(){return qs===null&&(qs=new $a(u_,16,16,Vr,Ts),qs.name="DFG_LUT",qs.minFilter=ki,qs.magFilter=ki,qs.wrapS=Bs,qs.wrapT=Bs,qs.generateMipmaps=!1,qs.needsUpdate=!0),qs}var Ph=class{constructor(t={}){let{canvas:e=yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Hi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=u,m=new Set([jl,$l,Jl]),g=new Set([Hi,As,ca,fo,ql,Yl]),w=new Uint32Array(4),O=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[]},G=null,D=null,b=[],C=[],et=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,W=!1,V=null,X=null,v=null,L=null;this._outputColorSpace=Ai;let J=0,N=0,k=null,T=-1,F=null,z=new Wn,it=new Wn,Tt=null,st=new Ze(0),It=0,Rt=e.width,Ut=e.height,Wt=1,ct=null,zt=null,q=new Wn(0,0,Rt,Ut),H=new Wn(0,0,Rt,Ut),rt=!1,xt=new Fr,Gt=new Sl,Pt=!1,Nt=!1,Ot=new wn,ht=new kt,vt=new Wn,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Lt(){return k===null?Wt:1}let Z=n;function ue(U,mt){return e.getContext(U,mt)}let Re,me,ie,Ce,ve,Ue,Y,R,Et,re,jt,Me,oe,Qt,se,ut,K,wt,te,we,xe,be,_e;try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xe,!1),e.addEventListener("webglcontextrestored",cn,!1),e.addEventListener("webglcontextcreationerror",Ie,!1),Z===null){let mt="webgl2";if(Z=ue(mt,U),Z===null)throw ue(mt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}hn()}catch(U){throw e.removeEventListener("webglcontextlost",Xe,!1),e.removeEventListener("webglcontextrestored",cn,!1),e.removeEventListener("webglcontextcreationerror",Ie,!1),sn("WebGLRenderer: "+U.message),U}function hn(){Re=new w2(Z),Re.init(),xe=new o_(Z,Re),me=new d2(Z,Re,t,xe),ie=new s_(Z,Re),me.reversedDepthBuffer&&f&&ie.buffers.depth.setReversed(!0),X=Z.createFramebuffer(),v=Z.createFramebuffer(),L=Z.createFramebuffer(),Ce=new E2(Z),ve=new Wx,Ue=new r_(Z,Re,ie,ve,me,xe,Ce),Y=new S2(j),R=new Cm(Z),be=new f2(Z,R),Et=new A2(Z,R,Ce,be),re=new C2(Z,Et,R,be,Ce),wt=new R2(Z,me,Ue),se=new p2(ve),jt=new Hx(j,Y,Re,me,be,se),Me=new h_(j,ve),oe=new qx,Qt=new Kx(Re),K=new h2(j,Y,ie,re,p,l),ut=new i_(j,re,me),_e=new f_(Z,Ce,me,ie),te=new u2(Z,Re,Ce),we=new T2(Z,Re,Ce),Ce.programs=jt.programs,j.capabilities=me,j.extensions=Re,j.properties=ve,j.renderLists=oe,j.shadowMap=ut,j.state=ie,j.info=Ce}x!==Hi&&(et=new P2(x,e.width,e.height,a,s,r));let de=new Ru(j,Z);this.xr=de,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let U=Re.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Re.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return Wt},this.setPixelRatio=function(U){U!==void 0&&(Wt=U,this.setSize(Rt,Ut,!1))},this.getSize=function(U){return U.set(Rt,Ut)},this.setSize=function(U,mt,Jt=!0){if(de.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=U,Ut=mt,e.width=Math.floor(U*Wt),e.height=Math.floor(mt*Wt),Jt===!0&&(e.style.width=U+"px",e.style.height=mt+"px"),et!==null&&et.setSize(e.width,e.height),this.setViewport(0,0,U,mt)},this.getDrawingBufferSize=function(U){return U.set(Rt*Wt,Ut*Wt).floor()},this.setDrawingBufferSize=function(U,mt,Jt){Rt=U,Ut=mt,Wt=Jt,e.width=Math.floor(U*Jt),e.height=Math.floor(mt*Jt),this.setViewport(0,0,U,mt)},this.setEffects=function(U){if(x===Hi){sn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let mt=0;mt<U.length;mt++)if(U[mt].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}et.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(z)},this.getViewport=function(U){return U.copy(q)},this.setViewport=function(U,mt,Jt,Bt){U.isVector4?q.set(U.x,U.y,U.z,U.w):q.set(U,mt,Jt,Bt),ie.viewport(z.copy(q).multiplyScalar(Lt()).round())},this.getScissor=function(U){return U.copy(H)},this.setScissor=function(U,mt,Jt,Bt){U.isVector4?H.set(U.x,U.y,U.z,U.w):H.set(U,mt,Jt,Bt),ie.scissor(it.copy(H).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(U){ie.setScissorTest(rt=U)},this.setOpaqueSort=function(U){ct=U},this.setTransparentSort=function(U){zt=U},this.getClearColor=function(U){return U.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(U=!0,mt=!0,Jt=!0){let Bt=0;if(U){let Xt=!1;if(k!==null){let Te=k.texture.format;Xt=m.has(Te)}if(Xt){let Te=k.texture.type,Fe=g.has(Te),Ee=K.getClearColor(),Pe=K.getClearAlpha(),ze=Ee.r,en=Ee.g,fn=Ee.b;Fe?(w[0]=ze,w[1]=en,w[2]=fn,w[3]=Pe,Z.clearBufferuiv(Z.COLOR,0,w)):(O[0]=ze,O[1]=en,O[2]=fn,O[3]=Pe,Z.clearBufferiv(Z.COLOR,0,O))}else Bt|=Z.COLOR_BUFFER_BIT}mt&&(Bt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Jt&&(Bt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Bt!==0&&Z.clear(Bt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),V=U},this.dispose=function(){e.removeEventListener("webglcontextlost",Xe,!1),e.removeEventListener("webglcontextrestored",cn,!1),e.removeEventListener("webglcontextcreationerror",Ie,!1),K.dispose(),oe.dispose(),Qt.dispose(),Ue.dispose(),ve.dispose(),Y.dispose(),re.dispose(),Et.dispose(),be.dispose(),_e.dispose(),jt.dispose(),de.dispose(),de.removeEventListener("sessionstart",tr),de.removeEventListener("sessionend",xa),cs.stop()};function Xe(U){U.preventDefault(),cu("WebGLRenderer: Context Lost."),W=!0}function cn(){cu("WebGLRenderer: Context Restored."),W=!1;let U=Ce.autoReset,mt=ut.enabled,Jt=ut.autoUpdate,Bt=ut.needsUpdate,Xt=ut.type;hn(),Ce.autoReset=U,ut.enabled=mt,ut.autoUpdate=Jt,ut.needsUpdate=Bt,ut.type=Xt}function Ie(U){sn("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function An(U){let mt=U.target;mt.removeEventListener("dispose",An),ti(mt)}function ti(U){Ge(U),ve.remove(U)}function Ge(U){let mt=ve.get(U).programs;mt!==void 0&&(mt.forEach(function(Jt){jt.releaseProgram(Jt)}),U.isShaderMaterial&&jt.releaseShaderCache(U))}this.renderBufferDirect=function(U,mt,Jt,Bt,Xt,Te){mt===null&&(mt=ee);let Fe=Xt.isMesh&&Xt.matrixWorld.determinantAffine()<0,Ee=Ds(U,mt,Jt,Bt,Xt);ie.setMaterial(Bt,Fe);let Pe=Jt.index,ze=1;if(Bt.wireframe===!0){if(Pe=Et.getWireframeAttribute(Jt),Pe===void 0)return;ze=2}let en=Jt.drawRange,fn=Jt.attributes.position,Se=en.start*ze,qe=(en.start+en.count)*ze;Te!==null&&(Se=Math.max(Se,Te.start*ze),qe=Math.min(qe,(Te.start+Te.count)*ze)),Pe!==null?(Se=Math.max(Se,0),qe=Math.min(qe,Pe.count)):fn!=null&&(Se=Math.max(Se,0),qe=Math.min(qe,fn.count));let Vn=qe-Se;if(Vn<0||Vn===1/0)return;be.setup(Xt,Bt,Ee,Jt,Pe);let Ln,In=te;if(Pe!==null&&(Ln=R.get(Pe),In=we,In.setIndex(Ln)),Xt.isMesh)Bt.wireframe===!0?(ie.setLineWidth(Bt.wireframeLinewidth*Lt()),In.setMode(Z.LINES)):In.setMode(Z.TRIANGLES);else if(Xt.isLine){let ri=Bt.linewidth;ri===void 0&&(ri=1),ie.setLineWidth(ri*Lt()),Xt.isLineSegments?In.setMode(Z.LINES):Xt.isLineLoop?In.setMode(Z.LINE_LOOP):In.setMode(Z.LINE_STRIP)}else Xt.isPoints?In.setMode(Z.POINTS):Xt.isSprite&&In.setMode(Z.TRIANGLES);if(Xt.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))In.renderMultiDraw(Xt._multiDrawStarts,Xt._multiDrawCounts,Xt._multiDrawCount);else{let ri=Xt._multiDrawStarts,Be=Xt._multiDrawCounts,ei=Xt._multiDrawCount,vn=Pe?R.get(Pe).bytesPerElement:1,Yi=ve.get(Bt).currentProgram.getUniforms();for(let li=0;li<ei;li++)Yi.setValue(Z,"_gl_DrawID",li),In.render(ri[li]/vn,Be[li])}else if(Xt.isInstancedMesh)In.renderInstances(Se,Vn,Xt.count);else if(Jt.isInstancedBufferGeometry){let ri=Jt._maxInstanceCount!==void 0?Jt._maxInstanceCount:1/0,Be=Math.min(Jt.instanceCount,ri);In.renderInstances(Se,Vn,Be)}else In.render(Se,Vn)};function Ps(U,mt,Jt,Bt){V!==null&&U.isNodeMaterial&&V.setObject(Bt,U),Pt===!0&&se.setState(U,Jt,!1),U.transparent===!0&&U.side===Vi&&U.forceSinglePass===!1?(U.side=Ti,U.needsUpdate=!0,jn(U,mt,Bt),U.side=zr,U.needsUpdate=!0,jn(U,mt,Bt),U.side=Vi):jn(U,mt,Bt)}this.compile=function(U,mt,Jt=null){Jt===null&&(Jt=U),V!==null&&V.renderStart(U,mt,Jt),D=Qt.get(Jt),D.init(mt),C.push(D),Jt.traverseVisible(function(Xt){Xt.isLight&&Xt.layers.test(mt.layers)&&(D.pushLight(Xt),Xt.castShadow&&D.pushShadow(Xt))}),U!==Jt&&U.traverseVisible(function(Xt){Xt.isLight&&Xt.layers.test(mt.layers)&&(D.pushLight(Xt),Xt.castShadow&&D.pushShadow(Xt))}),D.setupLights(),V!==null&&V.updateLights(D.state.lightsArray),Nt=this.localClippingEnabled,Pt=se.init(this.clippingPlanes,Nt),Pt===!0&&se.setGlobalState(this.clippingPlanes,mt),V!==null&&ut.render(D.state.shadowsArray,Jt,mt);let Bt=new Set;return U.traverse(function(Xt){if(!(Xt.isMesh||Xt.isPoints||Xt.isLine||Xt.isSprite))return;let Te=Xt.material;if(Te)if(Array.isArray(Te))for(let Fe=0;Fe<Te.length;Fe++){let Ee=Te[Fe];Ps(Ee,Jt,mt,Xt),Bt.add(Ee)}else Ps(Te,Jt,mt,Xt),Bt.add(Te)}),D=C.pop(),V!==null&&V.renderEnd(),Bt},this.compileAsync=function(U,mt,Jt=null){let Bt=this.compile(U,mt,Jt);return new Promise(Xt=>{function Te(){if(Bt.forEach(function(Fe){let Pe=ve.get(Fe).currentProgram;(Pe===void 0||Pe.isReady())&&Bt.delete(Fe)}),Bt.size===0){Xt(U);return}setTimeout(Te,10)}Re.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Ui=null;function Zr(U){Ui&&Ui(U)}function tr(){cs.stop()}function xa(){cs.start()}let cs=new Jp;cs.setAnimationLoop(Zr),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(U){Ui=U,de.setAnimationLoop(U),U===null?cs.stop():cs.start()},de.addEventListener("sessionstart",tr),de.addEventListener("sessionend",xa),this.render=function(U,mt){if(mt!==void 0&&mt.isCamera!==!0){sn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;V!==null&&V.renderStart(U,mt);let Jt=de.enabled===!0&&de.isPresenting===!0,Bt=et!==null&&(k===null||Jt)&&et.begin(j,k);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),mt.parent===null&&mt.matrixWorldAutoUpdate===!0&&mt.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(et===null||et.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(mt),mt=de.getCamera()),U.isScene===!0&&U.onBeforeRender(j,U,mt,k),D=Qt.get(U,C.length),D.init(mt),D.state.textureUnits=Ue.getTextureUnits(),C.push(D),Ot.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),mt.isArrayCamera?Gt.setFromArrayCamera(mt):xt.setFromProjectionMatrix(Ot,ps,mt.reversedDepth),Nt=this.localClippingEnabled,Pt=se.init(this.clippingPlanes,Nt),G=oe.get(U,b.length),G.init(),b.push(G),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Fe=j.xr.getDepthSensingMesh();Fe!==null&&Ls(Fe,mt,-1/0,j.sortObjects)}Ls(U,mt,0,j.sortObjects),G.finish(),V!==null&&V.updateLights(D.state.lightsArray),j.sortObjects===!0&&G.sort(ct,zt),_t=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,_t&&K.addToRenderList(G,U),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&se.beginShadows();let Xt=D.state.shadowsArray;if(ut.render(Xt,U,mt),Pt===!0&&se.endShadows(),(Bt&&et.hasRenderPass())===!1){let Fe=G.opaque,Ee=G.transmissive;if(D.setupLights(),mt.isArrayCamera){let Pe=mt.cameras;if(Ee.length>0)for(let ze=0,en=Pe.length;ze<en;ze++){let fn=Pe[ze];Mr(Fe,Ee,U,fn)}_t&&K.render(U);for(let ze=0,en=Pe.length;ze<en;ze++){let fn=Pe[ze];vr(G,U,fn,fn.viewport)}}else Ee.length>0&&Mr(Fe,Ee,U,mt),_t&&K.render(U),vr(G,U,mt)}k!==null&&N===0&&(Ue.updateMultisampleRenderTarget(k),Ue.updateRenderTargetMipmap(k)),Bt&&et.end(j),U.isScene===!0&&U.onAfterRender(j,U,mt),be.resetDefaultState(),T=-1,F=null,C.pop(),C.length>0?(D=C[C.length-1],Ue.setTextureUnits(D.state.textureUnits),Pt===!0&&se.setGlobalState(j.clippingPlanes,D.state.camera)):D=null,b.pop(),b.length>0?G=b[b.length-1]:G=null,V!==null&&V.renderEnd()};function Ls(U,mt,Jt,Bt){if(U.visible===!1)return;if(U.layers.test(mt.layers)){if(U.isGroup)Jt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(mt);else if(U.isLight)D.pushLight(U),U.castShadow&&D.pushShadow(U);else if(U.isSprite){let Fe=mt.isArrayCamera?Gt:xt;if(!U.frustumCulled||U.intersectsFrustum(Fe)){Bt&&vt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Ot);let Ee=re.update(U),Pe=U.material;Pe.visible&&G.push(U,Ee,Pe,Jt,vt.z,null,mt)}}else if(U.isMesh||U.isLine||U.isPoints){let Fe=mt.isArrayCamera?Gt:xt;if(!U.frustumCulled||U.intersectsFrustum(Fe)){let Ee=re.update(U),Pe=U.material;if(Bt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),vt.copy(U.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),vt.copy(Ee.boundingSphere.center)),vt.applyMatrix4(U.matrixWorld).applyMatrix4(Ot)),Array.isArray(Pe)){let ze=Ee.groups;for(let en=0,fn=ze.length;en<fn;en++){let Se=ze[en],qe=Pe[Se.materialIndex];qe&&qe.visible&&G.push(U,Ee,qe,Jt,vt.z,Se,mt)}}else Pe.visible&&G.push(U,Ee,Pe,Jt,vt.z,null,mt)}}}let Te=U.children;for(let Fe=0,Ee=Te.length;Fe<Ee;Fe++)Ls(Te[Fe],mt,Jt,Bt)}function vr(U,mt,Jt,Bt){let{opaque:Xt,transmissive:Te,transparent:Fe}=U;D.setupLightsView(Jt),Pt===!0&&se.setGlobalState(j.clippingPlanes,Jt),Bt&&ie.viewport(z.copy(Bt)),Xt.length>0&&Je(Xt,mt,Jt),Te.length>0&&Je(Te,mt,Jt),Fe.length>0&&Je(Fe,mt,Jt),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Mr(U,mt,Jt,Bt){if((Jt.isScene===!0?Jt.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[Bt.id]===void 0){let Se=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[Bt.id]=new es(1,1,{generateMipmaps:!0,type:Se?Ts:Hi,minFilter:pr,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mn.workingColorSpace})}let Te=D.state.transmissionRenderTarget[Bt.id],Fe=Bt.viewport||z;Te.setSize(Fe.z*j.transmissionResolutionScale,Fe.w*j.transmissionResolutionScale);let Ee=j.getRenderTarget(),Pe=j.getActiveCubeFace(),ze=j.getActiveMipmapLevel();j.setRenderTarget(Te),j.getClearColor(st),It=j.getClearAlpha(),It<1&&j.setClearColor(16777215,.5),j.clear(),_t&&K.render(Jt);let en=j.toneMapping;j.toneMapping=Xs;let fn=Bt.viewport;if(Bt.viewport!==void 0&&(Bt.viewport=void 0),D.setupLightsView(Bt),Pt===!0&&se.setGlobalState(j.clippingPlanes,Bt),Je(U,Jt,Bt),Ue.updateMultisampleRenderTarget(Te),Ue.updateRenderTargetMipmap(Te),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let qe=0,Vn=mt.length;qe<Vn;qe++){let Ln=mt[qe],{object:In,geometry:ri,material:Be,group:ei}=Ln;if(Be.side===Vi&&In.layers.test(Bt.layers)){let vn=Be.side;Be.side=Ti,Be.needsUpdate=!0,Mo(In,Jt,Bt,ri,Be,ei),Be.side=vn,Be.needsUpdate=!0,Se=!0}}Se===!0&&(Ue.updateMultisampleRenderTarget(Te),Ue.updateRenderTargetMipmap(Te))}j.setRenderTarget(Ee,Pe,ze),j.setClearColor(st,It),fn!==void 0&&(Bt.viewport=fn),j.toneMapping=en}function Je(U,mt,Jt){let Bt=mt.isScene===!0?mt.overrideMaterial:null;for(let Xt=0,Te=U.length;Xt<Te;Xt++){let Fe=U[Xt],{object:Ee,geometry:Pe,group:ze}=Fe,en=Fe.material;en.allowOverride===!0&&Bt!==null&&(en=Bt),Ee.layers.test(Jt.layers)&&Mo(Ee,mt,Jt,Pe,en,ze)}}function Mo(U,mt,Jt,Bt,Xt,Te){V!==null&&Xt.isNodeMaterial&&V.setObject(U,Xt),U.onBeforeRender(j,mt,Jt,Bt,Xt,Te),U.modelViewMatrix.multiplyMatrices(Jt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Xt.onBeforeRender(j,mt,Jt,Bt,U,Te),Xt.transparent===!0&&Xt.side===Vi&&Xt.forceSinglePass===!1?(Xt.side=Ti,Xt.needsUpdate=!0,j.renderBufferDirect(Jt,mt,Bt,Xt,U,Te),Xt.side=zr,Xt.needsUpdate=!0,j.renderBufferDirect(Jt,mt,Bt,Xt,U,Te),Xt.side=Vi):j.renderBufferDirect(Jt,mt,Bt,Xt,U,Te),U.onAfterRender(j,mt,Jt,Bt,Xt,Te)}function Ec(U){let mt=0;for(let Jt of U)Jt.texture!==null&&mt++;return mt}function jn(U,mt,Jt){mt.isScene!==!0&&(mt=ee);let Bt=ve.get(U),Xt=D.state.lights,Te=D.state.shadowsArray,Fe=Xt.state.version,Ee=jt.getParameters(U,Xt.state,Te,mt,Jt,D.state.lightProbeGridArray),Pe=jt.getProgramCacheKey(Ee),ze=Bt.programs;Bt.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?mt.environment:null,Bt.fog=mt.fog;let en=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;Bt.envMap=Y.get(U.envMap||Bt.environment,en),Bt.envMapRotation=Bt.environment!==null&&U.envMap===null?mt.environmentRotation:U.envMapRotation,ze===void 0&&(U.addEventListener("dispose",An),ze=new Map,Bt.programs=ze,Bt.programVariants=new Map);let fn=ze.get(Pe);if(fn!==void 0){if(Bt.currentProgram===fn&&Bt.lightsStateVersion===Fe)return _a(U,Ee),fn}else Ee.uniforms=jt.getUniforms(U),V!==null&&U.isNodeMaterial&&V.build(U,Jt,Ee),U.onBeforeCompile(Ee,j),fn=jt.acquireProgram(Ee,Pe),ze.set(Pe,fn),Bt.uniforms=Ee.uniforms;let Se=Bt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Se.clippingPlanes=se.uniform),_a(U,Ee),Bt.needsLights=Rc(U),Bt.lightsStateVersion=Fe,Bt.needsLights&&(Se.ambientLightColor.value=Xt.state.ambient,Se.lightProbe.value=Xt.state.probe,Se.sunLights.value=Xt.state.sun,Se.sunLightShadows.value=Xt.state.sunShadow,Se.directionalLights.value=Xt.state.directional,Se.directionalLightShadows.value=Xt.state.directionalShadow,Se.spotLights.value=Xt.state.spot,Se.spotLightShadows.value=Xt.state.spotShadow,Se.rectAreaLights.value=Xt.state.rectArea,Se.ltc_1.value=Xt.state.rectAreaLTC1,Se.ltc_2.value=Xt.state.rectAreaLTC2,Se.pointLights.value=Xt.state.point,Se.pointLightShadows.value=Xt.state.pointShadow,Se.hemisphereLights.value=Xt.state.hemi,Se.sunShadowMatrix.value=Xt.state.sunShadowMatrix,Se.sunShadowCascade.value=Xt.state.sunShadowCascade,Se.directionalShadowMatrix.value=Xt.state.directionalShadowMatrix,Se.spotLightMatrix.value=Xt.state.spotLightMatrix,Se.spotLightMap.value=Xt.state.spotLightMap,Se.pointShadowMatrix.value=Xt.state.pointShadowMatrix),Bt.numLightProbeGrids=Ec(D.state.lightProbeGridArray),Bt.currentProgram=fn,Bt.uniformsList=null,fn}function Ei(U,mt,Jt,Bt,Xt){let Te=ve.get(U),Fe=Te.currentProgram.id+","+Bt+","+Xt,Ee=Te.programVariants.get(Fe);return Ee===void 0?(Ee=jn(U,mt,Jt),Te.programVariants.set(Fe,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=Bt,Te.toneMapping=Xt),Ee}function nn(U){if(U.uniformsList===null){let mt=U.currentProgram.getUniforms();U.uniformsList=la.seqWithValue(mt.seq,U.uniforms)}return U.uniformsList}function _a(U,mt){let Jt=ve.get(U);Jt.outputColorSpace=mt.outputColorSpace,Jt.batching=mt.batching,Jt.batchingColor=mt.batchingColor,Jt.instancing=mt.instancing,Jt.instancingColor=mt.instancingColor,Jt.instancingMorph=mt.instancingMorph,Jt.skinning=mt.skinning,Jt.morphTargets=mt.morphTargets,Jt.morphNormals=mt.morphNormals,Jt.morphColors=mt.morphColors,Jt.morphTargetsCount=mt.morphTargetsCount,Jt.numClippingPlanes=mt.numClippingPlanes,Jt.numIntersection=mt.numClipIntersection,Jt.vertexAlphas=mt.vertexAlphas,Jt.vertexTangents=mt.vertexTangents,Jt.toneMapping=mt.toneMapping}function Ds(U,mt,Jt,Bt,Xt){mt.isScene!==!0&&(mt=ee),Ue.resetTextureUnits();let Te=mt.fog,Fe=Bt.isMeshStandardMaterial||Bt.isMeshLambertMaterial||Bt.isMeshPhongMaterial?mt.environment:null,Ee=k===null?j.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Mn.workingColorSpace,Pe=Bt.isMeshStandardMaterial||Bt.isMeshLambertMaterial&&!Bt.envMap||Bt.isMeshPhongMaterial&&!Bt.envMap,ze=Y.get(Bt.envMap||Fe,Pe),en=Bt.vertexColors===!0&&!!Jt.attributes.color&&Jt.attributes.color.itemSize===4,fn=!!Jt.attributes.tangent&&(!!Bt.normalMap||Bt.anisotropy>0),Se=!!Jt.morphAttributes.position,qe=!!Jt.morphAttributes.normal,Vn=!!Jt.morphAttributes.color,Ln=Xs;Bt.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ln=j.toneMapping);let In=Jt.morphAttributes.position||Jt.morphAttributes.normal||Jt.morphAttributes.color,ri=In!==void 0?In.length:0,Be=ve.get(Bt),ei=D.state.lights;if(Pt===!0&&(Nt===!0||U!==F)){let On=U===F&&Bt.id===T;se.setState(Bt,U,On)}let vn=!1,Yi=!1;Bt.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==ei.state.version||Xt.isBatchedMesh&&Be.batching===!1||!Xt.isBatchedMesh&&Be.batching===!0||Xt.isBatchedMesh&&Be.batchingColor===!0&&Xt._colorsTexture===null||Xt.isBatchedMesh&&Be.batchingColor===!1&&Xt._colorsTexture!==null||Xt.isInstancedMesh&&Be.instancing===!1||!Xt.isInstancedMesh&&Be.instancing===!0||Xt.isSkinnedMesh&&Be.skinning===!1||!Xt.isSkinnedMesh&&Be.skinning===!0||Xt.isInstancedMesh&&Be.instancingColor===!0&&Xt.instanceColor===null||Xt.isInstancedMesh&&Be.instancingColor===!1&&Xt.instanceColor!==null||Xt.isInstancedMesh&&Be.instancingMorph===!0&&Xt.morphTexture===null||Xt.isInstancedMesh&&Be.instancingMorph===!1&&Xt.morphTexture!==null||Be.envMap!==ze||Bt.fog===!0&&Be.fog!==Te||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==se.numPlanes||Be.numIntersection!==se.numIntersection)||Be.vertexAlphas!==en||Be.vertexTangents!==fn||Be.morphTargets!==Se||Be.morphNormals!==qe||Be.morphColors!==Vn||Be.morphTargetsCount!==ri||Be.numLightProbeGrids!==Ec(D.state.lightProbeGridArray)?vn=!0:(Be.outputColorSpace!==Ee||Be.toneMapping!==Ln)&&(Yi=!0):(vn=!0,Be.__version=Bt.version);let li=Be.currentProgram;(vn===!0||Yi===!0)&&(li=Yi===!0?Ei(Bt,mt,Xt,Ee,Ln):jn(Bt,mt,Xt),V&&Bt.isNodeMaterial&&V.onUpdateProgram(Bt,li,Be));let Fi=!1,Gi=!1,Zi=!1,dn=li.getUniforms(),Hn=Be.uniforms;if(ie.useProgram(li.program)&&(Fi=!0,Gi=!0,Zi=!0),Bt.id!==T&&(T=Bt.id,Gi=!0),Fi||F!==U){ie.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),dn.setValue(Z,"projectionMatrix",U.projectionMatrix),dn.setValue(Z,"viewMatrix",U.matrixWorldInverse);let Un=dn.map.cameraPosition;Un!==void 0&&Un.setValue(Z,ht.setFromMatrixPosition(U.matrixWorld)),me.logarithmicDepthBuffer&&dn.setValue(Z,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(Bt.isMeshPhongMaterial||Bt.isMeshToonMaterial||Bt.isMeshLambertMaterial||Bt.isMeshBasicMaterial||Bt.isMeshStandardMaterial||Bt.isShaderMaterial)&&dn.setValue(Z,"isOrthographic",U.isOrthographicCamera===!0),F!==U&&(F=U,Gi=!0,Zi=!0)}if(Be.needsLights&&(ei.state.sunShadowMap.length>0&&dn.setValue(Z,"sunShadowMap",ei.state.sunShadowMap,Ue),ei.state.directionalShadowMap.length>0&&dn.setValue(Z,"directionalShadowMap",ei.state.directionalShadowMap,Ue),ei.state.spotShadowMap.length>0&&dn.setValue(Z,"spotShadowMap",ei.state.spotShadowMap,Ue),ei.state.pointShadowMap.length>0&&dn.setValue(Z,"pointShadowMap",ei.state.pointShadowMap,Ue)),Xt.isSkinnedMesh){dn.setOptional(Z,Xt,"bindMatrix"),dn.setOptional(Z,Xt,"bindMatrixInverse");let On=Xt.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),dn.setValue(Z,"boneTexture",On.boneTexture,Ue))}Xt.isBatchedMesh&&(dn.setOptional(Z,Xt,"batchingTexture"),dn.setValue(Z,"batchingTexture",Xt._matricesTexture,Ue),dn.setOptional(Z,Xt,"batchingIdTexture"),dn.setValue(Z,"batchingIdTexture",Xt._indirectTexture,Ue),dn.setOptional(Z,Xt,"batchingColorTexture"),Xt._colorsTexture!==null&&dn.setValue(Z,"batchingColorTexture",Xt._colorsTexture,Ue));let Mi=Jt.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&wt.update(Xt,Jt,li),(Gi||Be.receiveShadow!==Xt.receiveShadow)&&(Be.receiveShadow=Xt.receiveShadow,dn.setValue(Z,"receiveShadow",Xt.receiveShadow)),(Bt.isMeshStandardMaterial||Bt.isMeshLambertMaterial||Bt.isMeshPhongMaterial)&&Bt.envMap===null&&mt.environment!==null&&(Hn.envMapIntensity.value=mt.environmentIntensity),Hn.dfgLUT!==void 0&&(Hn.dfgLUT.value=d_()),Gi){if(dn.setValue(Z,"toneMappingExposure",j.toneMappingExposure),Be.needsLights&&ya(Hn,Zi),Te&&Bt.fog===!0&&Me.refreshFogUniforms(Hn,Te),Me.refreshMaterialUniforms(Hn,Bt,Wt,Ut,D.state.transmissionRenderTarget[U.id]),Be.needsLights&&Be.numLightProbeGrids>0){let On=P,Un=0;for(let En of D.state.lightProbeGridArray)En.texture!==null&&(On.textures[Un]=En.texture,On.min[Un]=En.boundingBox.min,On.max[Un]=En.boundingBox.max,On.resolution[Un]=En.resolution,Un++);for(let En in On)On[En].length=Un;Hn.probesSH.value=On.textures,Hn.probesMin.value=On.min,Hn.probesMax.value=On.max,Hn.probesResolution.value=On.resolution}la.upload(Z,nn(Be),Hn,Ue)}if(Bt.isShaderMaterial&&Bt.uniformsNeedUpdate===!0&&(la.upload(Z,nn(Be),Hn,Ue),Bt.uniformsNeedUpdate=!1),Bt.isSpriteMaterial&&dn.setValue(Z,"center",Xt.center),dn.setValue(Z,"modelViewMatrix",Xt.modelViewMatrix),dn.setValue(Z,"normalMatrix",Xt.normalMatrix),dn.setValue(Z,"modelMatrix",Xt.matrixWorld),Bt.uniformsGroups!==void 0){let On=Bt.uniformsGroups;for(let Un=0,En=On.length;Un<En;Un++){let bi=On[Un];_e.update(bi,li),_e.bind(bi,li)}}return li}function ya(U,mt){U.ambientLightColor.needsUpdate=mt,U.lightProbe.needsUpdate=mt,U.sunLights.needsUpdate=mt,U.sunLightShadows.needsUpdate=mt,U.directionalLights.needsUpdate=mt,U.directionalLightShadows.needsUpdate=mt,U.pointLights.needsUpdate=mt,U.pointLightShadows.needsUpdate=mt,U.spotLights.needsUpdate=mt,U.spotLightShadows.needsUpdate=mt,U.rectAreaLights.needsUpdate=mt,U.hemisphereLights.needsUpdate=mt}function Rc(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(U,mt,Jt){let Bt=ve.get(U);Bt.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,Bt.__autoAllocateDepthBuffer===!1&&(Bt.__useRenderToTexture=!1),ve.get(U.texture).__webglTexture=mt,ve.get(U.depthTexture).__webglTexture=Bt.__autoAllocateDepthBuffer?void 0:Jt,Bt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,mt){let Jt=ve.get(U);Jt.__webglFramebuffer=mt,Jt.__useDefaultFramebuffer=mt===void 0},this.setRenderTarget=function(U,mt=0,Jt=0){k=U,J=mt,N=Jt;let Bt=null,Xt=!1,Te=!1;if(U){let Ee=ve.get(U);if(Ee.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(Z.FRAMEBUFFER,Ee.__webglFramebuffer),z.copy(U.viewport),it.copy(U.scissor),Tt=U.scissorTest,ie.viewport(z),ie.scissor(it),ie.setScissorTest(Tt),T=-1;return}else if(Ee.__webglFramebuffer===void 0)Ue.setupRenderTarget(U);else if(Ee.__hasExternalTextures)Ue.rebindTextures(U,ve.get(U.texture).__webglTexture,ve.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let en=U.depthTexture;if(Ee.__boundDepthTexture!==en){if(en!==null&&ve.has(en)&&(U.width!==en.image.width||U.height!==en.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(U)}}let Pe=U.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Te=!0);let ze=ve.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(ze[mt])?Bt=ze[mt][Jt]:Bt=ze[mt],Xt=!0):U.samples>0&&Ue.useMultisampledRTT(U)===!1?Bt=ve.get(U).__webglMultisampledFramebuffer:Array.isArray(ze)?Bt=ze[Jt]:Bt=ze,z.copy(U.viewport),it.copy(U.scissor),Tt=U.scissorTest}else z.copy(q).multiplyScalar(Wt).floor(),it.copy(H).multiplyScalar(Wt).floor(),Tt=rt;if(Jt!==0&&(Bt=X),ie.bindFramebuffer(Z.FRAMEBUFFER,Bt)&&ie.drawBuffers(U,Bt),ie.viewport(z),ie.scissor(it),ie.setScissorTest(Tt),Xt){let Ee=ve.get(U.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ee.__webglTexture,Jt)}else if(Te){let Ee=mt;for(let Pe=0;Pe<U.textures.length;Pe++){let ze=ve.get(U.textures[Pe]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Pe,ze.__webglTexture,Jt,Ee)}}else if(U!==null&&Jt!==0){let Ee=ve.get(U.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ee.__webglTexture,Jt)}T=-1};function gi(U){let mt=ve.get(U);return(mt.__readFormat!==U.format||mt.__readType!==U.type)&&(mt.__readFormat=U.format,mt.__readType=U.type,mt.__formatReadable=me.textureFormatReadable(U.format),mt.__typeReadable=me.textureTypeReadable(U.type)),mt}this.readRenderTargetPixels=function(U,mt,Jt,Bt,Xt,Te,Fe,Ee=0){if(!(U&&U.isWebGLRenderTarget)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ve.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){ie.bindFramebuffer(Z.FRAMEBUFFER,Pe);try{let ze=U.textures[Ee],en=ze.format,fn=ze.type;U.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ee);let Se=gi(ze);if(Se.__formatReadable===!1){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}mt>=0&&mt<=U.width-Bt&&Jt>=0&&Jt<=U.height-Xt&&Z.readPixels(mt,Jt,Bt,Xt,xe.convert(en),xe.convert(fn),Te)}finally{let ze=k!==null?ve.get(k).__webglFramebuffer:null;ie.bindFramebuffer(Z.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(U,mt,Jt,Bt,Xt,Te,Fe,Ee=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ve.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(mt>=0&&mt<=U.width-Bt&&Jt>=0&&Jt<=U.height-Xt){ie.bindFramebuffer(Z.FRAMEBUFFER,Pe);let ze=U.textures[Ee],en=ze.format,fn=ze.type;U.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ee);let Se=gi(ze);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,qe),Z.bufferData(Z.PIXEL_PACK_BUFFER,Te.byteLength,Z.STREAM_READ),Z.readPixels(mt,Jt,Bt,Xt,xe.convert(en),xe.convert(fn),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Vn=k!==null?ve.get(k).__webglFramebuffer:null;ie.bindFramebuffer(Z.FRAMEBUFFER,Vn);let Ln=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Mp(Z,Ln,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,qe),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Te),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(qe),Z.deleteSync(Ln),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,mt=null,Jt=0){let Bt=Math.pow(2,-Jt),Xt=Math.floor(U.image.width*Bt),Te=Math.floor(U.image.height*Bt),Fe=mt!==null?mt.x:0,Ee=mt!==null?mt.y:0;Ue.setTexture2D(U,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,Jt,0,0,Fe,Ee,Xt,Te),ie.unbindTexture()},this.copyTextureToTexture=function(U,mt,Jt=null,Bt=null,Xt=0,Te=0){let Fe,Ee,Pe,ze,en,fn,Se,qe,Vn,Ln=U.isCompressedTexture?U.mipmaps[Te]:U.image;if(Jt!==null)Fe=Jt.max.x-Jt.min.x,Ee=Jt.max.y-Jt.min.y,Pe=Jt.isBox3?Jt.max.z-Jt.min.z:1,ze=Jt.min.x,en=Jt.min.y,fn=Jt.isBox3?Jt.min.z:0;else{let dn=Math.pow(2,-Xt);Fe=Math.floor(Ln.width*dn),Ee=Math.floor(Ln.height*dn),U.isDataArrayTexture?Pe=Ln.depth:U.isData3DTexture?Pe=Math.floor(Ln.depth*dn):Pe=1,ze=0,en=0,fn=0}Bt!==null?(Se=Bt.x,qe=Bt.y,Vn=Bt.z):(Se=0,qe=0,Vn=0);let In=xe.convert(mt.format),ri=xe.convert(mt.type),Be;mt.isData3DTexture?(Ue.setTexture3D(mt,0),Be=Z.TEXTURE_3D):mt.isDataArrayTexture||mt.isCompressedArrayTexture?(Ue.setTexture2DArray(mt,0),Be=Z.TEXTURE_2D_ARRAY):(Ue.setTexture2D(mt,0),Be=Z.TEXTURE_2D),ie.activeTexture(Z.TEXTURE0),ie.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,mt.flipY),ie.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,mt.premultiplyAlpha),ie.pixelStorei(Z.UNPACK_ALIGNMENT,mt.unpackAlignment);let ei=ie.getParameter(Z.UNPACK_ROW_LENGTH),vn=ie.getParameter(Z.UNPACK_IMAGE_HEIGHT),Yi=ie.getParameter(Z.UNPACK_SKIP_PIXELS),li=ie.getParameter(Z.UNPACK_SKIP_ROWS),Fi=ie.getParameter(Z.UNPACK_SKIP_IMAGES);ie.pixelStorei(Z.UNPACK_ROW_LENGTH,Ln.width),ie.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ln.height),ie.pixelStorei(Z.UNPACK_SKIP_PIXELS,ze),ie.pixelStorei(Z.UNPACK_SKIP_ROWS,en),ie.pixelStorei(Z.UNPACK_SKIP_IMAGES,fn);let Gi=U.isDataArrayTexture||U.isData3DTexture,Zi=mt.isDataArrayTexture||mt.isData3DTexture;if(U.isDepthTexture){let dn=ve.get(U),Hn=ve.get(mt),Mi=ve.get(dn.__renderTarget),On=ve.get(Hn.__renderTarget);ie.bindFramebuffer(Z.READ_FRAMEBUFFER,Mi.__webglFramebuffer),ie.bindFramebuffer(Z.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Un=0;Un<Pe;Un++)Gi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ve.get(U).__webglTexture,Xt,fn+Un),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ve.get(mt).__webglTexture,Te,Vn+Un)),Z.blitFramebuffer(ze,en,ze+Fe,en+Ee,Se,qe,Se+Fe,qe+Ee,Z.DEPTH_BUFFER_BIT,Z.NEAREST);ie.bindFramebuffer(Z.READ_FRAMEBUFFER,null),ie.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(Xt!==0||U.isRenderTargetTexture||ve.has(U)){let dn=ve.get(U),Hn=ve.get(mt);ie.bindFramebuffer(Z.READ_FRAMEBUFFER,v),ie.bindFramebuffer(Z.DRAW_FRAMEBUFFER,L);for(let Mi=0;Mi<Pe;Mi++)Gi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,dn.__webglTexture,Xt,fn+Mi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,dn.__webglTexture,Xt),Zi?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Hn.__webglTexture,Te,Vn+Mi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Hn.__webglTexture,Te),Xt!==0?Z.blitFramebuffer(ze,en,ze+Fe,en+Ee,Se,qe,Se+Fe,qe+Ee,Z.COLOR_BUFFER_BIT,Z.NEAREST):Zi?Z.copyTexSubImage3D(Be,Te,Se,qe,Vn+Mi,ze,en,Fe,Ee):Z.copyTexSubImage2D(Be,Te,Se,qe,ze,en,Fe,Ee);ie.bindFramebuffer(Z.READ_FRAMEBUFFER,null),ie.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Zi?U.isDataTexture||U.isData3DTexture?Z.texSubImage3D(Be,Te,Se,qe,Vn,Fe,Ee,Pe,In,ri,Ln.data):mt.isCompressedArrayTexture?Z.compressedTexSubImage3D(Be,Te,Se,qe,Vn,Fe,Ee,Pe,In,Ln.data):Z.texSubImage3D(Be,Te,Se,qe,Vn,Fe,Ee,Pe,In,ri,Ln):U.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Te,Se,qe,Fe,Ee,In,ri,Ln.data):U.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Te,Se,qe,Ln.width,Ln.height,In,Ln.data):Z.texSubImage2D(Z.TEXTURE_2D,Te,Se,qe,Fe,Ee,In,ri,Ln);ie.pixelStorei(Z.UNPACK_ROW_LENGTH,ei),ie.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,vn),ie.pixelStorei(Z.UNPACK_SKIP_PIXELS,Yi),ie.pixelStorei(Z.UNPACK_SKIP_ROWS,li),ie.pixelStorei(Z.UNPACK_SKIP_IMAGES,Fi),Te===0&&mt.generateMipmaps===!0&&mt.mipmapsAutoUpdate===!0&&Z.generateMipmap(Be),ie.unbindTexture()},this.initRenderTarget=function(U){ve.get(U).__webglFramebuffer===void 0&&Ue.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Ue.setTextureCube(U,0):U.isData3DTexture?Ue.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Ue.setTexture2DArray(U,0):Ue.setTexture2D(U,0),ie.unbindTexture()},this.resetState=function(){J=0,N=0,k=null,ie.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ps}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Mn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Mn._getUnpackColorSpace()}};var je=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ft=(i,t,e)=>i+(t-i)*e,gn=(i,t,e)=>{let n=je((e-i)/(t-i));return n*n*(3-2*n)},$e=(i,t=0)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Gh=i=>{let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},yr=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return Ft(Ft($e(e,n),$e(e+1,n),o),Ft($e(e,n+1),$e(e+1,n+1),o),a)},po=(i,t)=>yr(i,t)*.6+yr(i*2.3+7,t*2.3+3)*.28+yr(i*5.1,t*5.1+9)*.12,mo=i=>120*Math.sin(i/1150)+42*Math.sin(i/340+1),pa=i=>120/1150*Math.cos(i/1150)+42/340*Math.cos(i/340+1),go=(i,t)=>{let e=r=>Math.hypot(1,pa(r)),n=e(i),s=i+t;for(let r=0;r<3;r++){let o=e(s);s+=(t-(s-i)/6*(n+4*e((i+s)/2)+o))/o}return s},o0=new Map,S=i=>{let t=o0.get(i);if(!t){let e=new Ze(i);t=[e.r,e.g,e.b],o0.set(i,t)}return t},ot=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],ii=(i,t,e)=>[Ft(i[0],t[0],e),Ft(i[1],t[1],e),Ft(i[2],t[2],e)],ce=(i,t,e,n)=>[i.x+i.rx*t-i.rz*n,i.y+e,i.z+i.rz*t+i.rx*n],at={x:0,y:0,z:0,rx:1,rz:0},De=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=n[0]-t[0],h=n[1]-t[1],d=n[2]-t[2],f=a*d-l*h,u=l*c-o*d,p=o*h-a*c,x=Math.hypot(f,u,p)||1;r=[f/x,u/x,p/x]}this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let o=0;o<3;o++)this.n.push(r[0],r[1],r[2]),this.c.push(s[0],s[1],s[2])}quad(t,e,n,s,r,o){this.tri(t,e,n,r,o),this.tri(t,n,s,r,o)}squad(t,e,n,s,r,o,a,l,c){let h=[t,e,n,t,n,s],d=[r,o,a,r,a,l];for(let f=0;f<6;f++)this.p.push(...h[f]),this.n.push(...d[f]),this.c.push(...c)}up(t,e,n,s,r){(e[2]-t[2])*(n[0]-t[0])-(e[0]-t[0])*(n[2]-t[2])<0?this.quad(s,n,e,t,r):this.quad(t,e,n,s,r)}box(t,e,n,s,r,o,a,l,c){let h=(O,P,G)=>ce(t,O,P,G),d=h(e,s,a),f=h(n,s,a),u=h(n,r,a),p=h(e,r,a),x=h(e,s,o),m=h(n,s,o),g=h(n,r,o),w=h(e,r,o);this.quad(d,f,u,p,l),this.quad(m,x,w,g,l),this.quad(f,m,g,u,l),this.quad(x,d,p,w,l),this.quad(p,u,g,w,c||l)}gable(t,e,n,s,r,o,a,l,c){let h=(w,O,P)=>ce(t,w,O,P),d=(e+n)/2,f=h(e,s,a),u=h(n,s,a),p=h(d,s+r,a),x=h(e,s,o),m=h(n,s,o),g=h(d,s+r,o);this.quad(u,m,g,p,l),this.quad(x,f,p,g,l),this.tri(f,u,p,c),this.tri(m,x,g,c)}geo(){let t=new Xn;return t.setAttribute("position",new ln(this.p,3)),t.setAttribute("normal",new ln(this.n,3)),t.setAttribute("color",new ln(this.c,3)),t}get empty(){return!this.p.length}},os={city:{r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:["#7f8a64","#8a8871","#767f5e","#94907c"],lf:["#4f7d3a","#3f6d35","#5f8a44"],ex:[["temple",.12]]},plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:["#86a24c","#a7ad55","#6f9443","#c2b066","#7c9a48"],lf:["#4d8039","#3d6f33","#6a9447"],ex:[["cow",1.6],["temple",.12]]},deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:["#a39a5c","#b39c62","#8d9350","#a98a58","#94985a"],lf:["#5f8240","#73904a","#4f7338"],ex:[["turbine",.22],["rock",3],["cow",.6]]},hills:{r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:["#4f7d3c","#5d8a43","#467236","#6b8f4a","#58803f"],lf:["#2f6630","#3d7636","#4f8a3e","#2a5a2d"],ex:[["rock",4]]},coast:{r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:["#6f9a4a","#84a655","#5f8c42","#9aa862"],lf:["#3f7d3a","#569145","#357034"]},desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:["#d3b27a","#c9a66c","#dcbd88","#c59f65"],lf:["#8a8a48","#77803f"],ex:[["camel",1.2],["rock",1]]},south:{r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:["#6da045","#86b04e","#5d9040","#9bb45a","#6aa7a6"],lf:["#3f8038","#2f6e31","#579444"],ex:[["gopuram",.14],["cow",.8]]},east:{r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:["#4e7a38","#5a843f","#436d33","#658c46"],lf:["#2d6630","#387234","#4b8540","#25562a"]},kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:["#6e8e5a","#7fa05e","#5f8250","#9ab070","#6c8c50"],lf:["#2f5a3e","#3a6a44","#c8642e","#5e8a3e"],ex:[["rock",4]]},punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:["#e0c244","#e8cc4c","#7faf4a","#8fb855","#b8a060"],lf:["#4f7a3a","#5e8a3e","#6a9447"],ex:[["dome",.14],["cow",1.6,"#2c2b2e"]]},kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:["#4e9a4a","#5fae54","#3e8a44","#6bb05c"],lf:["#2f6e36","#3a7d3c","#5ea04a"],ex:[["church",.1],["temple",.08]]},creek:{r:0,l:1,far:30,lag:1,sea:0,tr:20,palm:.25,hs:.6,tw:1.2,fld:0,g:["#7e9468","#90997a","#6e8a5e","#a3a283"],lf:["#3f6e42","#4d7c48","#356238"],ex:[["mangrove",26],["salt",2.2],["flamingo",2.4],["pylon",.5]]},bhorghat:{r:120,l:-40,far:230,mt:330,tc:.85,sea:0,tr:200,palm:.02,hs:.3,tw:0,fld:0,wf:.6,rk:1,g:["#3f7a3c","#4c8a40","#357038","#5a9448","#468038"],lf:["#2a6230","#357236","#478a3c","#245628"],ex:[["rock",6,"#4a4e4c"],["banana",.8]]},maval:{r:24,l:3,far:130,mt:170,tc:.9,sea:0,lag:.9,tr:46,palm:.05,hs:1.8,tw:0,fld:.95,g:["#6cb848","#86cc5c","#5aa844","#9ad468","#78c070"],lf:["#3e7e38","#4f8f42","#356f30"],ex:[["buffalo",1.6],["banana",.8],["temple",.1],["paddy",3]]},fort:{r:34,l:14,far:90,mt:240,tc:1,sea:0,tr:34,palm:.02,hs:1.2,tw:0,fld:.35,g:["#a29e5c","#8f9850","#b3a468","#7f9048","#97935a"],lf:["#6a7e40","#5f7a3a","#7a8c4a"],ex:[["fort",.42],["rock",6,"#5c584e"],["sheep",.6],["cow",.5]]},cane:{r:3,l:2.5,far:24,sea:0,tr:24,palm:.1,hs:2,tw:0,fld:1,g:["#78ae44","#8cbc52","#689c3a","#9cc65e","#a08a5a"],lf:["#4d8039","#5f9040","#3f7434"],ex:[["cane",11],["mill",.1],["cow",1.2],["banana",1],["bullock",.4]]},vine:{r:14,l:8,far:50,mt:110,tc:.95,sea:0,tr:20,palm:.04,hs:1.5,tw:0,fld:.8,g:["#a4a65c","#8ca04e","#b49a62","#7c9448"],lf:["#5a8238","#4f7a34","#6c9444"],ex:[["vine",13],["onionshed",.5],["rock",1]]},onion:{r:7,l:6,far:34,mt:40,tc:.8,sea:0,tr:14,palm:0,hs:1.5,tw:0,fld:.9,g:["#b48e5a","#c2a06c","#8f9c50","#a5845a","#7c944c"],lf:["#75843f","#68803a","#86904c"],ex:[["turbine",.45],["onionshed",.7],["sheep",1.3],["onionrow",6],["rock",2]]},jambha:{r:16,l:20,far:60,sea:0,tr:58,palm:.38,hs:1.8,tw:0,fld:.2,g:["#b5623a","#a85632","#c0744a","#8c8a48","#9c5230"],lf:["#2f6a36","#3f7c3c","#4f8c42"],ex:[["rock",7,"#7c4028"],["laterite",2.2],["temple",.12]]},cotton:{r:2.5,l:2,far:14,sea:0,tr:20,palm:.03,hs:1.4,tw:0,fld:1,g:["#5e5142","#6c5c4a","#7c8a4a","#54483a","#8a9452"],lf:["#5f8240","#6f8f48","#4f7438"],ex:[["cotton",12],["banana",1.2],["cow",1],["bullock",.6]]},works:{r:3,l:2,far:30,mt:40,tc:.8,sea:0,tr:24,palm:.06,hs:1.5,tw:2.2,fld:0,g:["#8f907a","#9c9a86","#7f8a68","#a5a08e"],lf:["#4f7d3a","#5f8a44","#43703a"],ex:[["factory",2.6],["wtank",.6],["pylon",.5]]},beach:{r:0,l:14,far:50,sea:1,tr:40,palm:.95,hs:1.2,tw:0,fld:0,g:["#e2cf9c","#d8c48c","#a8b066","#e6d6a8"],lf:["#3f8a3a","#569145","#357034"],ex:[["fboat",2.6],["seafort",.1],["trawler",.5]]},estuary:{r:0,l:0,far:40,sea:1,lag:1,est:1,tr:0,palm:.5,hs:0,tw:0,fld:0,g:["#7e9468","#8c9a72"],lf:["#3f6e42"],ex:[["trawler",1.6],["seafort",.04]]},mango:{r:14,l:18,far:70,sea:0,tr:20,palm:.25,hs:1.4,tw:0,fld:.2,g:["#a8663c","#8c9a48","#b4724a","#7e9040"],lf:["#2f6a36","#3a7438","#4a8240"],ex:[["mangorow",6],["laterite",1.4],["crates",1],["rock",2,"#7c4028"]]},tirth:{r:3,l:3,far:30,sea:0,lag:1,tr:26,palm:.1,hs:5,tw:0,fld:.2,g:["#98a060","#a8a46c","#8a9654","#b0a67a"],lf:["#3f7a36","#4f8a3e","#5f8a44"],ex:[["ghats",1.7],["temple",1.4],["deepmala",.9]]},caves:{r:26,l:16,far:70,mt:190,tc:1,sea:0,tr:26,palm:.02,hs:.7,tw:0,fld:.2,g:["#a09a5e","#8e944e","#b0a068","#7e8a48"],lf:["#6a7e40","#5f7a3a","#4f7a3a"],ex:[["cave",.6],["rock",7,"#57534a"],["sheep",.4]]},straw:{r:34,l:26,far:130,mt:170,tc:.7,sea:0,tr:60,pop:.45,palm:0,hs:1.4,tw:0,fld:.5,rk:1,g:["#7ea84a","#8a6a44","#8eb458","#6a9440"],lf:["#3f7438","#4e8444","#356a34"],ex:[["strawrow",7],["poly",1.4],["stall",.9],["rock",1,"#57534a"]]},kaas:{r:10,l:2,vl:1,far:120,mt:240,tc:1,sea:0,tr:4,palm:0,hs:.1,tw:0,fld:0,rk:1,g:["#8e9c56","#a09a5a","#7e9450"],lf:["#5f7a3a","#6a7e40"],ex:[["flowers",12],["rock",9,"#4e4a46"],["cow",.4]]},raja:{r:24,l:14,far:70,mt:150,tc:1,sea:0,tr:24,palm:.05,hs:2.4,tw:0,fld:.45,g:["#a2a45e","#8a9a50","#b0a266","#7c9248"],lf:["#4f7a36","#5f8a44","#456f34"],ex:[["wada",.8],["buruj",1],["deepmala",.5],["fort",.5],["temple",.4]]},rajwada:{r:22,l:4,far:60,mt:60,tc:.4,sea:0,lag:1,tr:9,palm:.2,hs:2,tw:0,fld:0,g:["#d6b684","#c8a872","#dcbe90","#bfa068"],lf:["#8a8e4c","#75803f"],ex:[["lakepalace",.3],["palace",.35],["chhatri",1.4],["camel",1.2],["rock",2,"#a88660"]]},tiger:{r:22,l:14,far:90,sea:0,tr:170,palm:.02,hs:.05,tw:0,fld:0,g:["#8e9246","#a49a50","#7a8a40","#b0a058"],lf:["#3e6a32","#4f7a38","#6a8a40","#35602e"],ex:[["bamboo",5],["chital",1],["tigers",.35],["safari",.5],["rock",3,"#6a6456"]]},cape:{r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:["#c9b48a","#b8a478","#a8966a","#9aa066"],lf:["#3f7a3a","#4f8a44"],ex:[["rock",7]]}},p_={rcity:"city",rplains:"plains",rdeccan:"deccan",rcoast:"coast",rghat:"hills",rdesert:"desert",rsouth:"south",rtemple:"deccan",rnarmada:"plains",rforest:"east",rkerala:"kerala",rkashmir:"kashmir",rcreek:"creek",rbhorghat:"bhorghat",rmaval:"maval",rfort:"fort",rcane:"cane",rvine:"vine",ronion:"onion",rjambha:"jambha",rcotton:"cotton",rworks:"works",rbeach:"beach",restuary:"estuary",rmango:"mango",rtirth:"tirth",rcaves:"caves",rstraw:"straw",rkaas:"kaas",rraja:"raja",rrajwada:"rajwada",rtiger:"tiger"},m_=(i,t)=>({...os[i],ex:[],...t}),si=(i,t,...e)=>{for(let n of e)os[n]=m_(i,t)};si("city",{},"wcity","mumbai");si("coast",{hs:1.2},"ocean","subsea");os.ocean.oc=1;si("kashmir",{pop:0,g:["#6e9a50","#7ea44e","#8eb45e","#6e9a48"],lf:["#2f5a3a","#3a6a3e","#4f8a3e"],ex:[["rock",3],["church",.06]]},"alpine");si("kashmir",{pine:.35,pop:.1,tr:40,hs:.4,g:["#6e7a62","#7e8a6a","#8e967a","#a49e88"],ex:[["rock",8]]},"mount","pass");si("kashmir",{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:["#b8a47a","#c2ae82","#a8986e","#b4a276"],ex:[["rock",8]]},"plateau","leh","lahaul","barren");si("desert",{r:14,l:14,far:30,g:["#f0f4f8","#e6eef6","#dce8f2","#eef4fa"],tr:0,hs:0,ex:[["rock",1.5,"#c9dbe8"]]},"polar");si("desert",{r:26,l:22,far:60,g:["#e2b474","#e8be80","#deb070","#d8a866"],tr:2,hs:0,ex:[["camel",1.4]]},"dunes");si("desert",{ex:[["camel",1.4]]},"jodhpur");si("desert",{palm:.8,tr:10,tw:1.5,g:["#e0c894","#e6d0a0","#dcc490","#d2b884"]},"gulf");si("desert",{mt:150,tc:1,tr:5,g:["#c88a5a","#d2966a","#dca676","#bc7e52"],ex:[["rock",5]]},"mesa");si("desert",{tr:12,g:["#c0663a","#c8703e","#d2804a","#a85834"],ex:[["rock",3]]},"outback");si("desert",{tr:14,g:["#c8b46a","#d2be72","#c4b066","#dcc880"],lf:["#7f8a42","#6f7f3a"]},"savanna");si("desert",{g:["#c8946a","#d2a070","#dcac7c","#bc8a5e"],tr:8},"kalahari");si("south",{palm:.85,fld:.9,g:["#8fb458","#a8c46a","#7ea04a","#c9b07a"]},"nile");si("south",{palm:.3,g:["#6da045","#7cc453","#6ab0b8","#8fd068"]},"paddy");si("plains",{palm:0,ex:[["church",.1],["cow",1.6]],g:["#8eb45e","#a8c46a","#d8cc68","#7ea44e"]},"euro");si("plains",{palm:0,tr:8,g:["#e2c860","#d8bc56","#8eb45e","#c8b05e"],ex:[["cow",1.6]]},"prairie");si("plains",{palm:0,tr:4,hs:.5,fld:0,g:["#9aa460","#a8b06a","#b8b878","#98a05e"],ex:[["cow",1]]},"steppe");si("coast",{palm:.15,g:["#a8a46a","#b8b47a","#c8bc86","#9a9a62"],lf:["#5f7a42","#4f6a3a"]},"med");si("east",{palm:.35,tr:200,g:["#2e6a36","#3e8a3e","#2e7a34","#4e9a44"]},"jungle");si("east",{pine:.85,palm:0,tr:170,g:["#4e6e50","#5e7e5a","#6e8a64","#4e6e4e"]},"taiga");for(let i in os)for(let t of["vl","rk","est","oc","mt","tc","lag","pine","pop","wf"])os[i][t]=os[i][t]||0;var g_=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900],Bn=120,qn=8,$s=23,as=3.5,wc=6.4,pi=null,vo=.7,Cu=1.6,yi=.5,Tc=i=>i<.1?Ft(1.4,Cu,i/.1):i<.76?Cu:Cu*Math.pow(Math.max(0,1-Math.pow((i-.76)/.24,2.5)),1/2.1),a0=i=>{let t=i.length,e=[],n=[],s=[];for(let r=0;r<t-1;r++)e.push(i[r+1][0]-i[r][0]),n.push((i[r+1][1]-i[r][1])/e[r]);for(let r=0;r<t;r++)s.push(r===0?n[0]:r===t-1?n[t-2]:n[r-1]*n[r]<=0?0:2*n[r-1]*n[r]/(n[r-1]+n[r]));return r=>{let o=0;for(;o<t-2&&i[o+1][0]<r;)o++;let a=je((r-i[o][0])/e[o]),l=a*a,c=l*a;return i[o][1]*(2*c-3*l+1)+e[o]*s[o]*(c-2*l+a)+i[o+1][1]*(3*l-2*c)+e[o]*s[o+1]*(c-l)}},Zs=[[0,1],[.4,.985],[.7,.9],[.88,.74],[.97,.56],[1,.42]],Hr=[[0,1],[.3,.985],[.55,.9],[.75,.76],[.9,.58],[.98,.43],[1,.36]],x_={duck:{L:8.5,top:[[0,1],[.25,.965],[.5,.83],[.7,.65],[.85,.5],[.95,.4],[1,.31]],wid:Hr},arrow:{L:9.5,top:[[0,1],[.25,.95],[.5,.8],[.75,.58],[.93,.4],[1,.3]],wid:Hr},bullet:{L:5,top:[[0,1],[.3,.975],[.6,.87],[.8,.72],[.93,.55],[1,.38]],wid:Zs},swan:{L:10.2,top:[[0,1],[.18,.96],[.36,.8],[.52,.6],[.68,.46],[.85,.37],[.96,.31],[1,.28]],wid:Hr},beak:{L:9,top:[[0,1],[.12,1.02],[.3,.97],[.48,.82],[.63,.63],[.8,.49],[.93,.4],[1,.3]],wid:Hr},wedge:{L:6.5,top:[[0,1],[.3,.9],[.65,.69],[.85,.53],[.95,.43],[1,.32]],wid:Zs},needle:{L:10.5,top:[[0,1],[.25,.95],[.5,.81],[.72,.63],[.9,.46],[1,.33]],wid:Hr},shovel:{L:8,top:[[0,1],[.15,.98],[.32,.86],[.48,.66],[.62,.54],[.85,.44],[.96,.36],[1,.29]],wid:Hr},orca:{L:7,top:[[0,1],[.25,1],[.55,.9],[.78,.7],[.92,.5],[1,.34]],wid:Zs},blunt:{L:4.2,top:[[0,1],[.4,.98],[.7,.86],[.88,.7],[.97,.55],[1,.44]],wid:Zs},slope:{L:5,top:[[0,1],[.3,.88],[.65,.68],[.9,.52],[1,.38]],wid:Zs},dome:{L:5.4,top:[[0,1],[.35,.98],[.65,.84],[.85,.64],[.95,.5],[1,.38]],wid:Zs},box:{L:2.6,top:[[0,1],[.5,.97],[.8,.86],[.94,.7],[1,.52]],wid:[[0,1],[.5,.985],[.8,.93],[.95,.8],[1,.62]]},chin:{L:4.4,top:[[0,1],[.25,.97],[.5,.8],[.72,.56],[.92,.44],[1,.34]],wid:Zs},aero:{L:6.6,top:[[0,1],[.3,.97],[.6,.82],[.82,.62],[.95,.45],[1,.34]],wid:Hr},prow:{L:5,top:[[0,1],[.3,.93],[.6,.74],[.85,.5],[1,.34]],wid:Hr},visor:{L:3.4,top:[[0,1],[.45,.985],[.72,.88],[.9,.7],[.98,.54],[1,.44]],wid:Zs},step:{L:5.8,top:[[0,1],[.15,.98],[.34,.82],[.5,.64],[.75,.55],[.92,.46],[1,.36]],wid:Zs},arc:{L:6,top:[[0,1],[.35,.95],[.65,.77],[.88,.54],[1,.35]],wid:Zs}};function __(i,t,e){let n=x_[i];if($s=t?25:23,as=e?4.2:3.5,wc=n?n.L:6.4,pi=null,!n)return;let s=a0(n.top),r=a0(n.wid),o=a=>{for(let l=0;l<1;l+=.005)if(s(l)<a)return Math.asin(l)*2/Math.PI;return .8};pi={top:s,wid:r,ls:je(wc/5.2,1,1.75),w:[Math.max(.1,o(.965)-.02),Math.min(.8,o(wc<4.5?.78:.7))]}}var Li=(i,t)=>{let e=i<=1?i:2-i,n=i<=1?1:-1,s=t*t,r=pi?Math.sin(t*Math.PI/2):0,o=as*(pi?pi.top(r):Math.pow(1-Math.pow(t*.93,2.35),.53)),a=.16*s*s;return[n*Tc(e)*(pi?pi.wid(r):Math.pow(1-Math.pow(t*.94,2.9),.42)),yi+a+e*(o-a)]};function Xh(i){let t=i.g.map(([n,s])=>[n,S(s)]),e=(i.bands||[]).map(([n,s,r])=>[n,n+s,S(r)]);return n=>{for(let a of e)if(n>=a[0]&&n<a[1])return a[2];let s=0;for(;s<t.length-1&&t[s+1][0]<=n;)s++;let r=t[s],o=t[Math.min(s+1,t.length-1)];return ii(r[1],o[1],o[0]>r[0]?je((n-r[0])/(o[0]-r[0])):0)}}function Nh(i,t){let e=[0,.05,.1,Uu,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(let[n]of i.g)e.push(1-n);for(let[n,s]of i.bands||[])e.push(1-n,1-n-s);if(t){e.push(.2,.5);for(let n=1;n<24;n++)e.push(n/24);for(let n=0;n<34;n++)e.push(.7+n*.0088)}return e.filter(n=>n>=0&&n<=1).sort((n,s)=>n-s).filter((n,s,r)=>!s||n-r[s-1]>.004)}function Nn(i,t,e,n,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,d=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),p=Math.sin(d),x=Math.cos(d),m=n+f*r,g=s+u*r,w=n+p*r,O=s+x*r;i.squad([t,m,g],[e,m,g],[e,w,O],[t,w,O],[0,f,u],[0,f,u],[0,p,x],[0,p,x],a),l&&(i.tri([e,n,s],[e,w,O],[e,m,g],l),i.tri([t,n,s],[t,m,g],[t,w,O],l))}}function Gn(i,t,e,n,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,d=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),p=Math.sin(d),x=Math.cos(d),m=t+u*r,g=e+f*r,w=t+x*r,O=e+p*r;i.squad([m,n,g],[m,s,g],[w,s,O],[w,n,O],[u,0,f],[u,0,f],[x,0,p],[x,0,p],a),i.tri([t,s,e],[w,s,O],[m,s,g],l)}}function Ks(i,t,e,n,s){let r=(a,l)=>[a,l[1],l[0]],o=0;for(let a=0;a<4;a++){let l=n[a],c=n[(a+1)%4];o+=l[0]*c[1]-c[0]*l[1]}o>0&&(n=[...n].reverse()),i.quad(...n.map(a=>r(e,a)),s),i.quad(...[...n].reverse().map(a=>r(t,a)),s);for(let a=0;a<4;a++){let l=n[a],c=n[(a+1)%4];i.quad(r(t,l),r(t,c),r(e,c),r(e,l),s)}}var Qs=.46,Cs=1.3,Uu=.16;function y_(i){let t=new De,e=S("#a9b1bb"),n=S("#5d6672"),s=S("#14181d"),r=S("#8b949f");if(Nn(t,-.8,.8,0,0,.085,8,n,null),i>20)for(let o of[-.42,.3])Nn(t,o,o+.12,0,0,.3,i,r,S("#777f8a"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Nn(t,...a(.765,.8),0,0,Qs+.032,i,e),Nn(t,...a(.8,.93),0,0,Qs,i,e,e),Nn(t,...a(.93,.938),0,0,Qs*.83,i,n);for(let l=0;l<6;l++){let c=l/6*6.2832;Nn(t,...a(.938,.946),Math.sin(c)*.255,Math.cos(c)*.255,.062,i>20?8:5,s)}Nn(t,...a(.938,.975),0,0,.15,i>20?12:6,r)}return t}function v_(i){let t=new De,e=S("#4b5461"),n=S("#7a8491"),s=S("#1b2026"),r=S("#c9962e"),o=i?14:6;for(let a of[1,-1]){let l=(h,d)=>a>0?[h,d]:[-d,-h],c=(h,d,f,u)=>Ks(t,...l(h,d),f,u);c(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],e);for(let h of[1,-1]){let d=f=>f.map(u=>[u[0]*h,u[1]]);c(1.04,1.17,d([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),e),c(1.04,1.17,d([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),e),c(1.06,1.15,d([[.5,.46],[.5,.56],[Cs,.53],[Cs,.4]]),n),Nn(t,...l(.99,1.17),Qs,h*Cs,.145,o,e,n),Nn(t,...l(1.17,1.2),Qs,h*Cs,.085,o,n,s);for(let f=0;f<(i?4:2);f++)Gn(t,a*1.1,h*Cs,.6+f*.05,.63+f*.05,.095,o,f%2?n:r);t.box(at,...l(.7,1),.86,.98,h*1.74-.05,h*1.74+.05,e),i&&t.box(at,...l(.8,.9),.08,.5,h*1.86-.025,h*1.86+.025,s)}for(let h=0;h<4;h++)Gn(t,a*1.02,0,.64+h*.09,.715+h*.09,h%2?.24:.27,o,s);Nn(t,...l(1.17,1.2),.54,-.42,.05,8,n),t.box(at,...l(1.18,1.25),.6,.66,-.95,.25,r),t.box(at,...l(1.17,1.23),.58,.68,.25,.75,n)}t.box(at,-1.04,1.04,.46,.7,-.28,.28,e);for(let a of[1,-1])t.box(at,-.62,.28,.28,.66,a*.72-.24,a*.72+.24,s),t.box(at,.3,.66,.4,.66,a*.86-.12,a*.86+.12,n);return t}function c0(i,t,e){let n=new De,s=new De,r=new De,o=new De,a=new De,l=new De,c=new De,h=new De,d=[],f=[],u=Xh(i),p=-$s/2,x=$s/2,m=t?p+wc:p,g=Nh(i,!1),w=.2,O=S("#b9bfc8"),P=S("#12181f"),G=S("#0b1016"),D=S("#59616b"),b=H=>H>.93&&!i.rf?ii(u(1-H),O,.55):u(1-H),C=g.reduce((H,rt)=>Math.abs(rt-Uu)<Math.abs(H-Uu)?rt:H,9),et=yi+C*as,j=[t?m+2.45:p+4,x-4],W=j.map(H=>[H-2.02,H+2.02]),V=H=>m-wc*Math.sin(H*Math.PI/2),X=H=>[...H,...H.slice(0,-1).reverse().map(rt=>2-rt)],v=(H,rt)=>{let xt=Li(je(H-.004,0,2),rt),Gt=Li(je(H+.004,0,2),rt),Pt=Gt[1]-xt[1],Nt=xt[0]-Gt[0],Ot=0,ht=Math.hypot(Pt,Nt)||1;if(Pt/=ht,Nt/=ht,rt>0){let ee=Math.min(1,rt+.02),_t=Math.max(0,rt-.02),Lt=Li(H,ee),Z=Li(H,_t),ue=V(ee)-V(_t)||-.01;Ot=-(Pt*(Lt[0]-Z[0])+Nt*(Lt[1]-Z[1]))/ue}let vt=Math.hypot(Pt,Nt,Ot)||1;return[Pt/vt,Nt/vt,Ot/vt]};{let H=X(g),rt=t?m:p+w,xt=x-w;for(let Nt=0;Nt<H.length-1;Nt++){let Ot=Li(H[Nt],0),ht=Li(H[Nt+1],0),vt=(H[Nt]+H[Nt+1])/2,ee=vt<=1?vt:2-vt,_t=v(H[Nt],0),Lt=v(H[Nt+1],0);for(let[Z,ue]of ee<C?[[rt,W[0][0]],[W[0][1],W[1][0]],[W[1][1],xt]]:[[rt,xt]])ue>Z&&n.squad([Ot[0],Ot[1],Z],[ht[0],ht[1],Z],[ht[0],ht[1],ue],[Ot[0],Ot[1],ue],_t,Lt,Lt,_t,b(ee))}let Gt=(Nt,Ot,ht,vt,ee)=>{let _t=e?5:3,Lt=me=>{let ie=me/_t*Math.PI/2,Ce=1-Math.cos(ie),ve=Math.sin(ie);return Z.map(Ue=>{let Y=Li(Ue,ht),R=v(Ue,ht),Et=Math.hypot(R[0],R[1])||1,re=R[0]/Et,jt=R[1]/Et;return{p:[Y[0]-re*vt*Ce,Math.max(yi,Y[1]-jt*vt*Ce),Nt+Ot*vt*ve],n:[re*Math.cos(ie),jt*Math.cos(ie),Ot*ve]}})},Z=ht?X(Nh(i,!0)):H,ue=Lt(0);for(let me=1;me<=_t;me++){let ie=Lt(me);for(let Ce=0;Ce<Z.length-1;Ce++){let ve=(Z[Ce]+Z[Ce+1])/2,Ue=ee(ve<=1?ve:2-ve),Y=ue[Ce],R=ue[Ce+1],Et=ie[Ce+1],re=ie[Ce];Ot>0?n.squad(Y.p,R.p,Et.p,re.p,Y.n,R.n,Et.n,re.n,Ue):n.squad(re.p,Et.p,R.p,Y.p,re.n,Et.n,R.n,Y.n,Ue)}ue=ie}let Re=Z.length-1;for(let me=0;me<Re/2;me++){let ie=ue[me].p,Ce=ue[me+1].p,ve=ue[Re-me-1].p,Ue=ue[Re-me].p,Y=(Z[me]+Z[me+1])/2,R=ee(Y);Ot>0?n.quad(Ue,ie,Ce,ve,R,[0,0,1]):n.quad(ie,Ue,ve,Ce,R,[0,0,-1])}},Pt=Nt=>ot(b(Nt),.8);if(Gt(x-w,1,0,w,Pt),!t)Gt(p+w,-1,0,w,Pt);else{let Nt=X(Nh(i,e)),Ot=Nt.length-1,ht=Nt.map(vt=>{let ee=Li(vt,1);return{p:[ee[0],ee[1],V(1)],n:v(vt,1)}});for(let vt=0;vt<Ot/2;vt++){let ee=ht[vt],_t=ht[vt+1],Lt=ht[Ot-vt-1],Z=ht[Ot-vt];n.squad(ee.p,Z.p,Lt.p,_t.p,ee.n,Z.n,Lt.n,_t.n,u(1-(Nt[vt]+Nt[vt+1])/2))}}}let L=(H,rt,xt,Gt,Pt)=>n.quad([-H,rt,xt],[H,rt,xt],[H,rt,Gt],[-H,rt,Gt],Pt,[0,-1,0]);for(let[H,rt]of W)L(1.58,et,H,rt,P),n.quad([-1.56,yi,H],[1.56,yi,H],[1.56,et,H],[-1.56,et,H],P,[0,0,1]),n.quad([1.56,yi,rt],[-1.56,yi,rt],[-1.56,et,rt],[1.56,et,rt],P,[0,0,-1]);L(1.4,yi,W[0][1],W[1][0],P);let J=(H,rt)=>Tc(je((H-yi)/as,0,1))+rt,N=(H,rt,xt,Gt,Pt)=>{let Nt=0,Ot=0;for(let ht of xt)Nt+=ht[0]/xt.length,Ot+=ht[1]/xt.length;for(let ht=0;ht<xt.length;ht++){let vt=xt[ht],ee=xt[(ht+1)%xt.length],_t=Lt=>[rt*J(Lt[1],Gt),Lt[1],Lt[0]];rt>0?H.tri(_t([Nt,Ot]),_t(ee),_t(vt),Pt,[1,0,0]):H.tri(_t([Nt,Ot]),_t(vt),_t(ee),Pt,[-1,0,0])}},k=(H,rt,xt,Gt,Pt,Nt=e?4:2)=>{let Ot=[];for(let[ht,vt,ee]of[[rt-Pt,Gt-Pt,0],[H+Pt,Gt-Pt,1],[H+Pt,xt+Pt,2],[rt-Pt,xt+Pt,3]])for(let _t=0;_t<=Nt;_t++){let Lt=(ee+_t/Nt)*Math.PI/2;Ot.push([ht+Math.cos(Lt)*Pt,vt+Math.sin(Lt)*Pt])}return Ot},T=(H,rt,xt,Gt,Pt,Nt,Ot,ht)=>{let vt=[Pt,...g.filter(ee=>ee>Pt+.002&&ee<Nt-.002),Nt];for(let ee=0;ee<vt.length-1;ee++){let _t=Li(vt[ee],0),Lt=Li(vt[ee+1],0),Z=rt*(_t[0]+Ot),ue=rt*(Lt[0]+Ot);rt>0?H.quad([Z,_t[1],Gt],[Z,_t[1],xt],[ue,Lt[1],xt],[ue,Lt[1],Gt],ht):H.quad([Z,_t[1],xt],[Z,_t[1],Gt],[ue,Lt[1],Gt],[ue,Lt[1],xt],ht)}},F=H=>yi+H*as;if(t){let H=Nh(i,e),rt=X(H),xt=[];{let Ot=e?44:20;for(let ht=0;ht<=Ot;ht++)xt.push(1-Math.pow(1-ht/Ot,1.25))}for(let Ot=0;Ot<xt.length-1;Ot++){let ht=xt[Ot],vt=xt[Ot+1],ee=(ht+vt)/2;for(let _t=0;_t<rt.length-1;_t++){let Lt=Li(rt[_t],ht),Z=Li(rt[_t+1],ht),ue=Li(rt[_t+1],vt),Re=Li(rt[_t],vt),me=(rt[_t]+rt[_t+1])/2,ie=me<=1?me:2-me;n.squad([Re[0],Re[1],V(vt)],[ue[0],ue[1],V(vt)],[Z[0],Z[1],V(ht)],[Lt[0],Lt[1],V(ht)],v(rt[_t],vt),v(rt[_t+1],vt),v(rt[_t+1],ht),v(rt[_t],ht),ii(b(ie),u(1-ie),gn(.02,.2,ht)))}}let Gt=(Ot,ht,vt,ee,_t,Lt)=>Pt(Ot,(Z,ue)=>[Ft(Ft(ht[0][0],ht[1][0],Z),Ft(ht[3][0],ht[2][0],Z),ue),Ft(Ft(ht[0][1],ht[1][1],Z),Ft(ht[3][1],ht[2][1],Z),ue)],vt,ee,_t,Lt),Pt=(Ot,ht,vt,ee,_t=6,Lt=3)=>{let Z=(ue,Re)=>{let[me,ie]=ht(ue,Re),Ce=Li(me,ie),ve=v(me,ie);return[[Ce[0]+ve[0]*vt,Ce[1]+ve[1]*vt,V(ie)+ve[2]*vt],ve]};for(let ue=0;ue<_t;ue++)for(let Re=0;Re<Lt;Re++){let me=Z(ue/_t,Re/Lt),ie=Z((ue+1)/_t,Re/Lt),Ce=Z((ue+1)/_t,(Re+1)/Lt),ve=Z(ue/_t,(Re+1)/Lt),Ue=[0,1,2].map(Et=>ie[0][Et]-me[0][Et]),Y=[0,1,2].map(Et=>Ce[0][Et]-me[0][Et]);(Ue[1]*Y[2]-Ue[2]*Y[1])*me[1][0]+(Ue[2]*Y[0]-Ue[0]*Y[2])*me[1][1]+(Ue[0]*Y[1]-Ue[1]*Y[0])*me[1][2]>0?Ot.squad(me[0],ie[0],Ce[0],ve[0],me[1],ie[1],Ce[1],ve[1],ee):Ot.squad(ve[0],Ce[0],ie[0],me[0],ve[1],Ce[1],ie[1],me[1],ee)}},Nt=Ot=>(ht,vt)=>{let ee=(vt-.5)*2,_t=Ft(pi?pi.w[0]:.27,pi?pi.w[1]:.78,vt)+ee*Ot*.5,Lt=Math.pow(Math.max(0,1-Math.pow(Math.abs(ee),3.2)),.5)*(.245-.07*Math.abs(ee))+Ot;return[1+(ht*2-1)*Lt,_t]};Pt(s,Nt(.012),.012,D,e?28:12,e?48:20),Pt(r,Nt(0),.022,G,e?28:12,e?48:20);for(let Ot of[0,1]){let ht=Lt=>Ot?2-Lt:Lt,vt=Lt=>Lt.map(Z=>[ht(Z[0]),Z[1]]),ee=Lt=>vt(pi?Lt.map(Z=>[Z[0],1-(1-Z[1])*pi.ls]):Lt),_t=Lt=>pi?Ft(pi.w[0],pi.w[1],(Lt-.27)/.51):Lt;Gt(r,ee([[.5,.8],[.46,.985],[.6,.985],[.66,.8]]),.012,G,8,3),Gt(c,ee([[.535,.865],[.505,.97],[.57,.97],[.6,.865]]),.03,[1,1,1],5,2),Gt(c,ee([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1),Gt(h,ee([[.515,.815],[.49,.965],[.5,.965],[.528,.815]]),.03,[1,1,1],6,1),Gt(r,vt([[.5,.07],[.5,.2],[.7,.17],[.7,.07]]),.012,G,4,3),Gt(s,vt([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,D,14,1),Gt(s,vt([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,D,1,8);for(let[Lt,Z]of[[[.955,.735],[.86,.56]]])Gt(s,vt([[Lt[0],_t(Lt[1])],[Z[0],_t(Z[1])],[Z[0]+.012,_t(Z[1])+.008],[Lt[0]+.012,_t(Lt[1])+.008]]),.035,S("#2b3138"),6,1)}pi||Gt(s,[[.9,.8],[1.1,.8],[1.1,.806],[.9,.806]],.008,D,6,1);{let Ot=V(1)-.005,ht=.78,vt=1.18;for(let[ee,_t,Lt,Z]of[[-.36,.36,ht,ht+.02],[-.36,.36,vt,vt+.02],[-.38,-.36,ht,vt+.02],[.36,.38,ht,vt+.02]])s.box(at,ee,_t,Lt,Z,Ot-.02,Ot+.1,D)}{let Ot=[];for(let ee=0;ee<=10;ee++){let _t=.42+ee*.058,Lt=Li(0,_t);Ot.push([Lt[0]*.97,V(_t)])}let ht=[...Ot,...Ot.map(ee=>[-ee[0],ee[1]]).reverse()],vt=S("#2a3038");ht.splice(11,0,[.4,V(1)-.17],[-.4,V(1)-.17]);for(let ee=0;ee<ht.length-1;ee++){let _t=ht[ee],Lt=ht[ee+1];s.quad([Lt[0],.14,Lt[1]+.12],[_t[0],.14,_t[1]+.12],[_t[0],.6,_t[1]],[Lt[0],.6,Lt[1]],vt),s.quad([Lt[0],.2,Lt[1]+.09],[_t[0],.2,_t[1]+.09],[_t[0],.25,_t[1]+.06],[Lt[0],.25,Lt[1]+.06],S("#c9962e"))}}f.push([m+4.75,m+10.4])}let z=i.win!=="box",it=1-i.wy,Tt=1-i.wy-i.wh,st=[t?m+1.5:p+1.8,x-1.8],It=st[0]+1.1,Rt=st[1]-1.1,Ut=[1,.83,.55],Wt=[.98,.9,.72];for(let H of[1,-1]){let rt=H>0?a:l;(i.wy2!=null?[[Tt,it],[1-i.wy2-i.wh,1-i.wy2]]:[[Tt,it]]).forEach(([ht,vt],ee)=>{let _t=F(ht),Lt=F(vt);z&&(N(s,H,k(It-.2,Rt+.2,_t-.1,Lt+.1,.16),.008,D),N(r,H,k(It-.17,Rt+.17,_t-.07,Lt+.07,.14),.014,G));let Z=Math.max(4,Math.round((Rt-It)/1.75)),ue=(Rt-It)/Z;for(let Re=0;Re<Z;Re++){let me=It+Re*ue+.09,ie=It+(Re+1)*ue-.09;if(z?Re&&T(s,H,me-.12,me-.06,ht-.01,vt+.01,.02,S("#262d35")):(N(s,H,k(me-.07,ie+.07,_t-.07,Lt+.07,.14),.01,D),N(r,H,k(me,ie,_t,Lt,.1),.016,G)),!ee&&Re===(H>0?0:Z-1)&&z){d.push([H,me+.04,ie-.04,_t+.3*(Lt-_t),_t+.78*(Lt-_t)]);continue}let Ce=Re%5===3?Wt:Ut,ve=Ft(_t,Lt,.4),Ue=.022;if(N(o,H,k(me+.05,ie-.05,ve,Lt-.05,.07,2),Ue,Ce),e&&!ee)for(let R of[1,3]){let Et=$e(Re*7+R,H*3+(t?9:2));if(Et>.68)continue;let re=Ft(me+.05,ie-.05,(R+.5)/5),jt=ve+.02,Me=S(Qn[(Et*97|0)%Qn.length]);N(s,H,k(re-.15,re+.15,jt-.05,jt+.13,.05,2),.026,ot(Me,.5)),N(s,H,k(re-.085,re+.085,jt+.12,jt+.32,.08,3),.026,ot(S(Ni[(Et*61|0)%Ni.length]),.6))}let Y=e?5:1;for(let R=0;R<Y;R++){let Et=Ft(me+.05,ie-.05,R/Y),re=Ft(me+.05,ie-.05,(R+1)/Y);N(o,H,[[Et,_t+.05],[Et,ve+.07*(R%2?1:0)],[re,ve+.07*(R%2?1:0)],[re,_t+.05]].reverse(),Ue,ot(Ce,R%2?.26:.9))}}});let xt=C+.012,Gt=as>4?.62:.74;for(let ht of st){T(s,H,ht-.72,ht+.72,xt-.012,Gt+.018,.006,D),T(s,H,ht-.64,ht+.64,xt,Gt,.012,P),T(o,H,ht-.6,ht+.6,xt,Gt,.016,[.9,.74,.5]);for(let Lt of[-.36,.36])T(s,H,ht+Lt-.02,ht+Lt+.02,xt,Gt,.02,S("#e0b13a"));let vt=[xt,...g.filter(Lt=>Lt>xt+.003&&Lt<Gt-.003),Gt];for(let Lt=0;Lt<vt.length-1;Lt++)T(rt,H,ht-.62,ht+.62,vt[Lt],vt[Lt+1],.034,ot(u(1-(vt[Lt]+vt[Lt+1])/2),.95));let ee=Gt-.29,_t=Gt-.05;N(rt,H,k(ht-.31,ht+.31,F(ee),F(_t),.13),.04,P),N(rt,H,k(ht-.27,ht+.27,F(ee+.01),F(_t-.01),.1),.046,S("#1d2a38")),N(rt,H,k(ht+.4,ht+.47,F(.36),F(.5),.03,1),.05,S("#aeb6bf")),N(s,H,k(ht-.12,ht+.12,F(Gt+.025),F(Gt+.042),.02,1),.03,S("#d98a2b")),T(s,H,ht-.6,ht+.6,xt-.03,xt-.012,.07,S("#c7ccd2"))}T(s,H,t?m:p+w,x-w,.806,.811,.008,D);let Pt=W[0][1]+.35,Nt=W[1][0]-.35,Ot=5;for(let ht=0;ht<=Ot;ht++){let vt=Ft(Pt,Nt,ht/Ot);T(s,H,vt-.012,vt+.012,.02,C+.03,.006,D)}if(T(s,H,Pt,Nt,C+.028,C+.033,.006,D),e)for(let ht of[0,2,3]){let vt=Ft(Pt,Nt,ht/Ot)+.3,ee=Ft(Pt,Nt,(ht+1)/Ot)-.3;T(s,H,vt,ee,.045,C-.012,.008,S("#2a3139"));for(let _t=0;_t<5;_t++)T(s,H,vt+.06,ee-.06,.052+_t*.018,.058+_t*.018,.016,S("#79828d"))}for(let[ht,vt]of W)for(let[ee,_t]of[[ht,1],[vt,-1]]){let Lt=ot(b(C-.02),.97),Z=.2,ue=et;N(n,H,_t>0?[[ee,ue],[ee,ue-Z],[ee+Z*.3,ue-Z*.3],[ee+Z,ue]]:[[ee,ue],[ee-Z,ue],[ee-Z*.3,ue-Z*.3],[ee,ue-Z]],0,Lt)}}let ct=S("#a7aeb8"),zt=yi+as,q=S("#2c333c");for(let H of t?[1,7.5]:[-7.5,0,7.5]){let rt=H-1.6,xt=H+1.6,Gt=zt-.3,Pt=zt+.14,Nt=(_t,Lt,Z)=>[_t,Lt,Z],Ot=1.12,ht=.94,vt=.18,ee=ot(ct,1.1);if(n.quad(Nt(-ht,Pt,xt-vt),Nt(ht,Pt,xt-vt),Nt(ht,Pt,rt+vt),Nt(-ht,Pt,rt+vt),ee),n.quad(Nt(Ot,Gt,xt),Nt(Ot,Gt,rt),Nt(ht,Pt,rt+vt),Nt(ht,Pt,xt-vt),ct),n.quad(Nt(-Ot,Gt,rt),Nt(-Ot,Gt,xt),Nt(-ht,Pt,xt-vt),Nt(-ht,Pt,rt+vt),ct),n.quad(Nt(-Ot,Gt,xt),Nt(Ot,Gt,xt),Nt(ht,Pt,xt-vt),Nt(-ht,Pt,xt-vt),ct),n.quad(Nt(Ot,Gt,rt),Nt(-Ot,Gt,rt),Nt(-ht,Pt,rt+vt),Nt(ht,Pt,rt+vt),ct),e)for(let _t of[-.72,.72]){Gn(s,0,H+_t,Pt-.02,Pt+.035,.5,18,ot(ct,.8),ot(ct,.8)),Gn(s,0,H+_t,Pt,Pt+.04,.43,18,q);for(let Lt=0;Lt<3;Lt++){let Z=Lt*1.047,ue=Math.sin(Z)*.43,Re=Math.cos(Z)*.43,me=.022;s.up([-Re-ue*me,Pt+.05,H+_t-ue+Re*me],[-Re+ue*me,Pt+.05,H+_t-ue-Re*me],[Re+ue*me,Pt+.05,H+_t+ue-Re*me],[Re-ue*me,Pt+.05,H+_t+ue+Re*me],S("#8d96a1"))}Gn(s,0,H+_t,Pt,Pt+.06,.1,10,ct)}}for(let H of[-1.22,1.22])s.box(at,H-.05,H+.05,F(Tc(.94)>1.2?.955:.93)-.02,F(.965),t?m+.6:p+.6,x-.6,ot(ct,.82));if(t){s.box(at,-.05,.05,zt-.05,zt+.3,m+.5,m+.75,q);for(let H of[-.16,.16])Nn(s,H-.05,H+.05,zt+.03,m-.1,.06,8,S("#c7ccd2"))}{let H=W[0][1]+.4,rt=W[1][0]-.4,xt=(H+rt)/2;for(let[Gt,Pt,Nt,Ot]of[[H,xt-1.4,1.22,.2],[xt-1.1,xt+.9,1.1,.28],[xt+1.2,rt,1.22,.18]])s.box(at,-Nt,Nt,Ot,yi+.04,Gt,Pt,q);if(e)for(let Gt of[1,-1])Nn(s,Gt>0?.5:-1.16,Gt>0?1.16:-.5,.3,xt+1.05,.12,10,S("#6c7682"))}for(let H of t?[x-1.1]:[p+1.1,x-1.1])s.box(at,-.35,.35,.62,.95,H-.6,H+.6,q);return{body:n,det:s,gls:r,glow:o,doorR:a,doorL:l,lamp:c,tail:h,led:d,name:f,bg:j,dz:st}}function M_(i){let t=new De,e=S("#2b3138"),n=S("#454e59"),s=i?8:4,r=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],o=-vo/2-.04,a=vo/2+.04,l=(h,d)=>[Tc(h)*d,1+(h*as+yi-1)*d],c=h=>{let d=r.map(f=>l(f,h));return[...d,...d.slice(0,-1).reverse().map(f=>[-f[0],f[1]])]};for(let h=0;h<s;h++){let d=Ft(o,a,h/s),f=Ft(o,a,(h+1)/s),u=c(h%2?.93:.87),p=c(h%2?.87:.93);for(let x=0;x<u.length-1;x++)t.quad([u[x][0],u[x][1],d],[u[x+1][0],u[x+1][1],d],[p[x+1][0],p[x+1][1],f],[p[x][0],p[x][1],f],h%2?e:n)}t.box(at,-.2,.2,.62,.86,o-.5,a+.5,e),t.box(at,-.3,.3,.56,.92,-.1,.1,S("#6c7682"));for(let h of[-.85,-.6,.6,.85])for(let d=0;d<4;d++){let f=g=>.95-.28*Math.sin(g*Math.PI),u=d/4,p=(d+1)/4,x=Ft(o,a,u),m=Ft(o,a,p);Ks(t,h-.03,h+.03,[[x,f(u)],[m,f(p)],[m,f(p)-.06],[x,f(u)-.06]],S("#1b2026"))}return t}function Iu(i,t,e){let n=[],s=[],r=[];for(let[a,l,c,h,d]of i){let f=m=>a*(e||Tc((m-yi)/as)+t),[u,p]=a>0?[c,l]:[l,c],x=[[f(h),h,u,0,0],[f(h),h,p,1,0],[f(d),d,p,1,1],[f(d),d,u,0,1]];for(let m of[0,1,2,0,2,3])n.push(x[m][0],x[m][1],x[m][2]),s.push(x[m][3],x[m][4]),r.push(a,0,0)}let o=new Xn;return o.setAttribute("position",new ln(n,3)),o.setAttribute("normal",new ln(r,3)),o.setAttribute("uv",new ln(s,2)),o}function Pu(i="#39424e",t=5.53){let e=new De,n=S(i),s=yi+as,r=s+Math.max(.85,(t-s-.2)*.52),o=(a,l,c,h,d,f)=>{let u=[a-f,l,c],p=[a+f,l,c],x=[a+f,h,d],m=[a-f,h,d];e.quad(u,p,x,m,n,[0,1,0]),e.quad(p,u,m,x,n,[0,1,0])};e.box(at,-.75,.75,s-.05,s+.2,-.9,.9,n);for(let a of[-.45,.45])o(a,s+.2,.7,r,-.8,.05),o(a*.8,r,-.8,t-.03,.15,.035);return e.box(at,-.9,.9,t-.07,t,.02,.12,n),e.box(at,-.9,.9,t-.07,t,.3,.4,n),e}var Di=23,Xi=.64,Lu=.45,Rs=20.6,Vh=1.62,Wi=1.05,Xr=2.95,gs=Di/5.4,Wr=.52*gs,xr=.46,qr=1.25;function We(i,t,e,n,s){let[r,o,a]=t,l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],c=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],h=(l[1]*c[2]-l[2]*c[1])*e[0]+(l[2]*c[0]-l[0]*c[2])*e[1]+(l[0]*c[1]-l[1]*c[0])*e[2],d=s||[e,e,e,e];h>=0?i.squad(...t,...d,n):i.squad(t[3],t[2],t[1],t[0],d[3],d[2],d[1],d[0],n)}var kn=(i,t,e,n,s)=>{let r=o=>[t*e,o[1],o[0]];for(let o=1;o<n.length-1;o++){let a=n[0],l=n[o],c=n[o+1];((l[1]-a[1])*(c[0]-a[0])-(l[0]-a[0])*(c[1]-a[1]))*t>0?i.tri(r(a),r(l),r(c),s,[t,0,0]):i.tri(r(a),r(c),r(l),s,[t,0,0])}},Ve=(i,t,e,n,s,r,o,a)=>kn(i,t,e,[[n,r],[s,r],[s,o],[n,o]],a),mi=(i,t,e,n,s,r=2)=>{let o=[];for(let[a,l,c]of[[t-s,n-s,0],[i+s,n-s,1],[i+s,e+s,2],[t-s,e+s,3]])for(let h=0;h<=r;h++){let d=(c+h/r)*Math.PI/2;o.push([a+Math.cos(d)*s,l+Math.sin(d)*s])}return o},x0=(i,t,e,n)=>{let s=(t-i-e*n)/(e+1);return Array.from({length:e},(r,o)=>i+s+o*(n+s))};function Du(i){let t=i.p.length;for(let e=0;e<t;e+=3)i.p.push(-i.p[e],i.p[e+1],-i.p[e+2]),i.n.push(-i.n[e],i.n[e+1],-i.n[e+2]),i.c.push(i.c[e],i.c[e+1],i.c[e+2]);return i}function ga(i,t,e,n,s=1){let r=S("#6A6561"),o=S("#1C1D21"),a=n?12:7,l=(h,d)=>e>0?[t+h*s,t+d*s]:[t-d*s,t-h*s],c=(h,d,f,u,p,x)=>{let[m,g]=l(f,u);for(let w=0;w<a;w++){let O=w/a*6.2832,P=(w+1)/a*6.2832,G=[Math.cos(O),Math.sin(O)],D=[Math.cos(P),Math.sin(P)];We(i,[[h+G[0]*p,d+G[1]*p,m],[h+G[0]*p,d+G[1]*p,g],[h+D[0]*p,d+D[1]*p,g],[h+D[0]*p,d+D[1]*p,m]],[G[0],G[1],0],x);let b=e>0?g:m;i.tri(...e>0?[[h,d,b],[h+G[0]*p,d+G[1]*p,b],[h+D[0]*p,d+D[1]*p,b]]:[[h,d,b],[h+D[0]*p,d+D[1]*p,b],[h+G[0]*p,d+G[1]*p,b]],x)}};for(let h of[-.87,.87])c(h,1.08,0,.36,.12,r),c(h,1.08,.36,.5,.085,S("#A8ACB2")),c(h,1.08,.49,.55,.23,o);i.box(at,-.16,.16,.94,1.16,...l(0,.42),o),i.box(at,-.06,.06,.72,1,...l(.3,.5),r);for(let h of[-.5,.5])i.box(at,h-.035,h+.035,.55,1,...l(.08,.16),o)}function b_(i,t,e,n){let s=new De,r=new De,o=new De,a=new De,l=new De,c=new De,h=[],d=i.k==="dd",f=i.k||"g",u=d?.95:Wi,p=d?3.35:Xr,x=q=>u+(1-q)*p,m=-Di/2,g=Di/2,w=Vh,O=(q,H=0)=>$e(q*7+n*31,H+3),P=q=>S(q),G=P("#B9BCC1"),D=P("#15181d"),b=P("#2c3037"),C=P("#6a7078"),et=P("#0d131a"),j=P("#aab1b9"),W=P(i.rail||"#D8DCE2"),V=i.g?Xh(i):null,X=P(i.door||i.g[Math.min(1,i.g.length-1)][1]),v=q=>q<.15?V?ii(V(.02),G,.7):G:V?V(q):P(f==="icf"?q<.33?i.body:q<.64?i.band:i.body2:f==="lhb"?q<.71?i.body:i.low:f==="vis"&&q>.78&&q<.85?i.teal:i.body),L=i.four?[Wr,Wr+(Di-2*Wr)/3,Di-Wr-(Di-2*Wr)/3,Di-Wr].map(q=>m+q):[m+Wr,g-Wr],J=qr-.06,N=x(d?.24:.2);{let q=new Set([.15,1,(u+p-J)/p,(u+p-N)/p]);if(i.g){for(let[Pt]of i.g)q.add(Pt);for(let[Pt,Nt]of i.bands||[])q.add(Pt),q.add(Pt+Nt)}else for(let Pt of f==="icf"?[.33,.64]:f==="lhb"?[.71]:f==="vis"?[.78,.85]:[])q.add(Pt);let H=[...q].filter(Pt=>Pt>=.15&&Pt<=1).sort((Pt,Nt)=>Pt-Nt),rt=[m,...L.flatMap(Pt=>[Pt-xr,Pt+xr]),g];for(let Pt of[1,-1])for(let Nt=0;Nt<H.length-1;Nt++){let Ot=x(H[Nt+1]),ht=x(H[Nt]),vt=(H[Nt]+H[Nt+1])/2,ee=v(vt);if(!(H[Nt+1]-H[Nt]<.001))for(let _t=0;_t<rt.length-1;_t++)_t%2&&(Ot+ht)/2>J&&(Ot+ht)/2<N||Ve(s,Pt,w,rt[_t],rt[_t+1],Ot,ht,ee)}let xt=t?9:5,Gt=[];for(let Pt=0;Pt<=xt*2;Pt++){let Nt=Pt/(xt*2)*Math.PI,Ot=Math.sin(Nt),ht=Math.cos(Nt);Gt.push([[Math.sign(ht)*Math.pow(Math.abs(ht),.72)*w,x(.15)+Math.pow(Ot,.86)*p*.15],[ht*.9,Ot+.12]])}for(let Pt=0;Pt<Gt.length-1;Pt++){let[Nt,Ot]=Gt[Pt],[ht,vt]=Gt[Pt+1],ee=v(.15-Math.sin((Pt+.5)/(xt*2)*Math.PI)*.15);We(s,[[Nt[0],Nt[1],m],[Nt[0],Nt[1],g],[ht[0],ht[1],g],[ht[0],ht[1],m]],[(Ot[0]+vt[0])/2,(Ot[1]+vt[1])/2,0],ee,[[...Ot,0],[...Ot,0],[...vt,0],[...vt,0]]);for(let[_t,Lt]of[[m,-1],[g,1]])We(s,[[Nt[0],Nt[1],_t],[ht[0],ht[1],_t],[ht[0],u,_t],[Nt[0],u,_t]],[0,0,Lt],ot(v(.9),.85))}for(let Pt of[m+.02,g-.02])for(let Nt of[-w,w])r.box(at,Nt-.03,Nt+.03,u,x(.15),Pt-.05,Pt+.05,ot(v(.3),.8));for(let Pt of[1,-1])r.box(at,...Pt>0?[w-.02,w+.035]:[-w-.035,-w+.02],x(.15)-.03,x(.15)+.02,m,g,ot(G,.75)),Ve(r,Pt,w+.006,m,g,u,u+.05,b);We(s,[[-w,u,m],[w,u,m],[w,u,g],[-w,u,g]],[0,-1,0],D)}let k=(q,H,rt=.004)=>{for(let xt of[1,-1])for(let Gt of[1,-1])kn(r,xt,w+rt,q.map(([Pt,Nt])=>[Gt*(Di/2-Pt*gs),x(Nt)]),P(H))};if(f==="lhb"&&(k([[0,.15],[.37,.71],[.37,1],[0,1]],i.low),i.flash))for(let q of[0,.1])for(let H of[1,-1])kn(r,H,w+.005,[[.82+q,.88],[.87+q,.88],[1.02+q,.7],[.97+q,.7]].map(([rt,xt])=>[g-rt*gs,x(xt)]),P(i.body));if(f==="vis"&&(k([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],i.teal),k([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],i.teal),k([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],i.body,.006)),d)for(let q of[1,-1])kn(r,q,w+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([H,rt])=>[g-H*gs,x(rt)]),P(i.mid));if(d){let q=1.66*gs;r.box(at,-w,w,.42,u,m+q,g-q,P(i.mid))}let T=0,F=[.98,.92,.76],z=[1,.82,.52],it=(q,H,rt,xt,Gt)=>{let Pt=T++,Nt=x(xt),Ot=x(rt),ht=q+H;for(let vt of[1,-1]){let ee=Pt*2+(vt>0?1:0);if(kn(r,vt,w+.008,mi(q-.06,ht+.06,Nt-.06,Ot+.06,Gt?.03:.12),Gt?j:C),Gt&&O(ee,9)<.1){for(let Lt=0;Lt<6;Lt++)Ve(r,vt,w+.014,q,ht,Ft(Nt,Ot,Lt/6)+.012,Ft(Nt,Ot,(Lt+1)/6),P(Lt%2?"#86a9b5":"#A4CFDD"));continue}kn(o,vt,w+.014,mi(q,ht,Nt,Ot,Gt?.02:.09),et);let _t=Gt?z:F;if(O(ee,5)<.9&&kn(a,vt,w+.018,mi(q+.03,ht-.03,Nt+.03,Ot-.03,.04),ot(_t,.8)),t){let Lt=H>1.2?2:1;for(let Z=0;Z<Lt;Z++)if(O(ee,Z)<.72){let ue=Ft(q,ht,(Z+.5)/Lt)+(O(ee,Z+20)-.5)*.2,Re=Nt+.02,me=ot(S(Qn[O(ee,Z+40)*Qn.length|0]),.55);kn(r,vt,w+.021,mi(ue-.19,ue+.19,Re,Re+.24,.07),me),kn(r,vt,w+.021,mi(ue-.095,ue+.095,Re+.23,Re+.45,.09,3),ot(S(Ni[O(ee,Z+60)*Ni.length|0]),.65))}}if(Gt)for(let Lt=1;Lt<(t?6:3);Lt++){let Z=Ft(Nt,Ot,Lt/(t?6:3));Ve(r,vt,w+.028,q,ht,Z-.011,Z+.011,P("#c3cad1"))}else Ve(o,vt,w+.02,q+.05,q+.05,Nt,Ot,et)}},Tt=(q,H,rt,xt,Gt,Pt,Nt)=>x0(q,H,rt,xt).forEach(Ot=>it(Ot,xt,Gt,Pt,Nt)),st=xr+.28,It=L[0]+st,Rt=L[L.length-1]-st,Ut=q=>g-q*gs,Wt=q=>{for(let rt of[1,-1]){let xt=x(.95),Gt=x(.2);Ve(r,rt,w+.006,q-1.12-.08,q+1.12+.08,xt-.04,Gt+.08,ot(X,.5)),Ve(r,rt,w+.012,q-1.12,q+1.12,xt,Gt,ii(X,[1,1,1],.12));for(let Pt=1;Pt<(t?11:5);Pt++){let Nt=Ft(xt,Gt,Pt/(t?11:5));Ve(r,rt,w+.018,q-1.12,q+1.12,Nt-.014,Nt+.014,ot(X,.6))}Ve(r,rt,w+.02,q-.02,q+.02,xt,Gt,D);for(let Pt of[-.2,.2])r.box(at,...rt>0?[w+.01,w+.06]:[-w-.06,-w-.01],1.95,2.3,q+Pt-.025,q+Pt+.025,P("#E4E6EA"));r.box(at,...rt>0?[w,w+.05]:[-w-.05,-w],Gt+.07,Gt+.12,q-1.12-1,q+1.12+1,C)}};if(i.van){let q=f==="icf"||f==="g",H=q?1:1.45;i.van===1?(Wt(Ut(1.95)),Tt(It,Ut(2.42),q?6:4,H,.34,.6,q&&f==="icf"),it(Ut(1.42),.8,.34,.6,0)):(Wt(Ut(1.5)),Wt(Ut(3.9)),Tt(Ut(3.35),Ut(2.05),2,H,.34,.6,q))}else if(f==="icf")i.tin?Tt(It,Rt,9,1.28,.36,.61,0):L.slice(1).forEach((q,H)=>Tt(L[H]+st,q-st,i.four?3:11,i.four?1.15:1.02,.36,.61,1));else if(f==="lhb")Tt(It,Rt,i.n,i.w*gs,.31,.59,0);else if(f==="vis"){Tt(It+.6,Rt-.6,6,2.25,.2,.68,0);let q=It+.6,H=Rt-.6,rt=6;for(let xt=0;xt<rt;xt++){let Gt=Ft(q,H,xt/rt)+.12,Pt=Ft(q,H,(xt+1)/rt)-.12;for(let Nt of[1,-1]){let Ot=(vt,ee,_t)=>[Nt*vt,ee,_t],ht=x(0);We(o,[Ot(1.42,ht-.16,Gt),Ot(1.42,ht-.16,Pt),Ot(.18,ht+.035,Pt),Ot(.18,ht+.035,Gt)],[Nt*.3,1,0],P("#2a5a68")),We(a,[Ot(1.4,ht-.13,Gt+.05),Ot(1.4,ht-.13,Pt-.05),Ot(.2,ht+.055,Pt-.05),Ot(.2,ht+.055,Gt+.05)],[Nt*.3,1,0],[.6,.5,.34])}}}else d?(Tt(It+.4,Rt-.4,7,1.35,.2,.42,0),Tt(m+1.75*gs,g-1.75*gs,6,1.3,.7,.93,0)):Tt(It,Rt,9,1.3,i.wy||.28,(i.wy||.28)+(i.wh||.26),0);let ct=P("#b9b3a4"),zt=(q,H,rt,xt,Gt)=>{let Pt=S(Qn[O(xt,71)*Qn.length|0]),Nt=S(Ni[O(xt,72)*Ni.length|0]),Ot=qr;q.box(at,H-.11,H+.11,Ot,Ot+.8,rt-.15,rt+.15,P("#2b3240")),q.box(at,H-.13,H+.13,Ot+.78,Ot+1.38,rt-.2,rt+.2,Pt),q.box(at,H-.1,H+.1,Ot+1.42,Ot+1.66,rt-.095,rt+.095,Nt),q.box(at,H-.11,H+.11,Ot+1.6,Ot+1.72,rt-.105,rt+.105,D),q.box(at,...Gt>0?[H,H+.42]:[H-.42,H],Ot+1.1,Ot+1.2,rt+.17,rt+.26,Nt)};if(L.forEach((q,H)=>{for(let rt of[1,-1]){let xt=q-xr,Gt=q+xr,Pt=rt*.55,Nt=rt*w,Ot=[rt,0,0];We(r,[[Pt,J,xt],[Pt,J,Gt],[Pt,N,Gt],[Pt,N,xt]],Ot,ct),We(a,[[Pt+rt*.02,J,xt],[Pt+rt*.02,J,Gt],[Pt+rt*.02,N,Gt],[Pt+rt*.02,N,xt]],Ot,[.62,.5,.32]),We(r,[[Pt,J,xt],[Nt,J,xt],[Nt,N,xt],[Pt,N,xt]],[0,0,1],ot(ct,.8)),We(r,[[Pt,J,Gt],[Nt,J,Gt],[Nt,N,Gt],[Pt,N,Gt]],[0,0,-1],ot(ct,.8)),We(r,[[Pt,J,xt],[Nt,J,xt],[Nt,J,Gt],[Pt,J,Gt]],[0,1,0],P("#6b655b")),We(r,[[Pt,N,xt],[Nt,N,xt],[Nt,N,Gt],[Pt,N,Gt]],[0,-1,0],ot(ct,.6));for(let ht of[-1,1])Gn(r,rt*(w+.055),q+ht*(xr+.09),1.35,2.75,.02,t?6:4,W);for(let[ht,vt]of[[.98,0],[.68,-.06]])r.box(at,...rt>0?[w-.28+vt,w+.02+vt]:[-w-.02-vt,-w+.28-vt],ht-.03,ht,q-.42,q+.42,P("#9aa0a8"));for(let ht of[-.42,.42])r.box(at,...rt>0?[w-.1,w-.06]:[-w+.06,-w+.1],.66,u,q+ht-.02,q+ht+.02,b);i.four&&O(H*3+(rt>0?1:0),77)<.5&&zt(r,rt*(w-.32),q+.2,H*3+(rt>0?1:0),rt)}}),!i.four){let q=(H,rt,xt,Gt)=>{H.box({x:rt,y:0,z:xt,rx:1,rz:0},-.025,.025,J,N,0,xr*2,X);for(let Pt of[1,-1])Ve(H,Pt,Gt*0+Pt*rt+.03,xt+.22,xt+.7,2.3,2.95,C),Ve(H,Pt,Pt*rt+.034,xt+.26,xt+.66,2.34,2.91,et),Ve(H,Pt,Pt*rt+.034,xt+.78,xt+.85,1.95,2.2,P("#d8dce2"))};q(l,0,0,1);for(let H of L)q(r,w-.06,H-xr,1)}{let q=x(0);if(i.ac||f==="lhb"||f==="g")for(let H of[-Di*.3,Di*.3]){let rt=H<0?1:-1;if(r.box(at,-1,1,q-.1,q+.2,H-1.7,H+1.7,P("#a5aab1")),r.box(at,-.8,.8,q+.2,q+.25,H-1.5,H+1.5,P("#8b9098")),t)for(let xt of[-.8,.8])Gn(r,0,H+xt,q+.25,q+.28,.48,14,b)}else if(f==="icf")for(let H=0;H<6;H++)for(let rt of[-.62,.62]){let xt=Ft(m+2.4,g-2.4,H/5);r.box(at,rt-.16,rt+.16,q-.14,q+.06,xt-.22,xt+.22,P("#8f949b"))}if(t&&f!=="vis")for(let H=1;H<9;H++){let rt=Ft(m,g,H/9);r.box(at,-.9,.9,q-.06,q+.012,rt-.02,rt+.02,ot(G,.8))}}if(!d){let q=P("#4b4f57");if(r.box(at,-1.2,1.2,.46,u,-4.2,-2.5,P("#5A5E66")),r.box(at,-1.25,1.25,.38,u,-1.9,.5,q),t)for(let H=0;H<5;H++)for(let rt of[1,-1])Ve(r,rt,1.255,-1.75+H*.46,-1.45+H*.46,.46,.95,P("#343840"));r.box(at,-1.2,1.2,.5,u,1.3,2.7,P("#61656D")),Nn(r,-1.1,1.1,.72,3.7,.26,10,P("#6B7078"))}for(let q of[-.95,.95])r.box(at,q-.06,q+.06,.9,u,m+.1,g-.1,b);ga(r,m,-1,t,.58),ga(r,g,1,t,.58);for(let[q,H]of[[m,-1],[g,1]]){let rt=H>0?[q,q+.06]:[q-.06,q];r.box(at,-.62,.62,qr-.1,3.3,...rt,D)}if(e){r.box(at,-.45,.45,qr,3.2,g+.05,g+.1,ot(v(.9),.8));for(let q of[-1.2,1.2])r.box(at,q-.14,q+.14,1.6,1.92,g,g+.09,D),c.box(at,q-.09,q+.09,1.67,1.85,g+.09,g+.11,[1,1,1]);r.box(at,-1.42,-.82,2.35,2.85,g+.01,g+.05,P("#F2C230"));for(let[q,H,rt,xt]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])r.box(at,q,H,rt,xt,g+.05,g+.06,D);{let q=(H,rt)=>[H,rt,g+.06];We(r,[q(-1.1,2.78),q(-1.04,2.78),q(-.96,2.42),q(-1,2.42)],[0,0,1],D),We(r,[q(-.92,2.78),q(-.86,2.78),q(-.96,2.42),q(-1,2.42)],[0,0,1],D)}}return!i.van&&!d&&f!=="vis"&&h.push([-1.7,1.7]),{body:s,det:r,gls:o,glow:a,name:h,leaf:l.empty?null:l,tail:c,DD:L,bg:[m+1.12*gs,g-1.12*gs],ny:[x(.268),x(.172)],dcol:X}}var _0=16.2,S_=1.28,Uh=5.2,Qe=1.2,Hh=1.02;function Nu(i,t,e,n,s){let r=e.map((o,a)=>{let l=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],h=c[0]-l[0],d=c[1]-l[1],f=Math.hypot(h,d)||1;return[h/f,-d/f]});for(let o=0;o<n.length-1;o++){let a=Math.sin(n[o]),l=Math.cos(n[o]),c=Math.sin(n[o+1]),h=Math.cos(n[o+1]),d=(n[o]+n[o+1])/2;for(let f=0;f<e.length-1;f++){let[u,p]=[e[f],e[f+1]],[x,m]=[r[f],r[f+1]],g=[(x[0]+m[0])/2,(x[1]+m[1])/2];We(i,[[l*u[1],t+a*u[1],u[0]],[l*p[1],t+a*p[1],p[0]],[h*p[1],t+c*p[1],p[0]],[h*u[1],t+c*u[1],u[0]]],[Math.cos(d)*g[0],Math.sin(d)*g[0],g[1]],s(Math.sin(d),(u[0]+p[0])/2),[[l*x[0],a*x[0],x[1]],[l*m[0],a*m[0],m[1]],[h*m[0],c*m[0],m[1]],[h*x[0],c*x[0],x[1]]])}}}function fa(i,t,e,n,s,r,o,a,l=a,c=.8){let h=[];for(let d=0;d<=o;d++){let f=d/o*Math.PI,u=Math.sin(f),p=Math.cos(f);h.push([Math.sign(p)*Math.pow(Math.abs(p),c)*t,e+Math.pow(u,.9)*n,p*.7,u+.15])}for(let d=0;d<o;d++){let f=h[d],u=h[d+1],p=[f[2],f[3],0],x=[u[2],u[3],0];We(i,[[f[0],f[1],s],[f[0],f[1],r],[u[0],u[1],r],[u[0],u[1],s]],[(p[0]+x[0])/2,(p[1]+x[1])/2,0],a,[p,p,x,x]);for(let[m,g]of[[s,-1],[r,1]])We(i,[[f[0],f[1],m],[u[0],u[1],m],[u[0],e-.01,m],[f[0],e-.01,m]],[0,0,g],l)}}var Fh=(i,t,e,n,s,r,o,a,l,c)=>{let h=Math.hypot(r-n,o-s)||1,d=-(o-s)/h*a,f=(r-n)/h*a;Ks(i,...t>0?[e,e+l]:[-e-l,-e],[[n+d,s+f],[r+d,o+f],[r-d,o-f],[n-d,s-f]],c)};function w_(i){let t=new De,e=S("#54463f"),n=S("#8a7a70"),s=S("#1d1b1a"),r=S("#8d6a3c"),o=i?12:6;for(let a of[1,-1]){let l=(h,d)=>a>0?[h,d]:[-d,-h],c=(h,d,f,u)=>Ks(t,...l(h,d),f,u);c(1.02,1.2,[[-.62,.66],[.62,.66],[.62,.84],[-.62,.84]],e),c(1.02,1.2,[[-.55,.2],[.55,.2],[.55,.34],[-.55,.34]],e);for(let h of[1,-1]){let d=f=>f.map(u=>[u[0]*h,u[1]]);c(1.02,1.2,d([[.6,.66],[.6,.84],[1.3,.72],[1.3,.58]]),e),c(1.02,1.2,d([[.42,.2],[.42,.68],[.6,.68],[.6,.3]]),e),c(1.02,1.18,d([[.5,.2],[.58,.34],[.86,.6],[.94,.5]]),e),Nn(t,...l(1,1.24),Qs,h*Hh,.15,o,e,n),Nn(t,...l(1.24,1.27),Qs,h*Hh,.09,o,n,s)}for(let h of[-.26,0,.26])for(let d=0;d<(i?4:2);d++)Gn(t,a*1.12,h,.35+d*.08,.39+d*.08,.11,o,d%2?n:r)}t.box(at,-1.1,1.1,.5,.8,-.24,.24,e);for(let a of[1,-1])t.box(at,-.85,.85,.36,.46,a*.5-.06,a*.5+.06,s);return t.box(at,-.2,.2,.8,.95,-.2,.2,s),t}function A_(i,t,e){let n=new De,s=new De,r=new De,o=new De,a=new De,l=[],c=v=>S(v),h=i.t,d=_0/2,f=.85,u=-d+f,p=d-f,x=1.52,m=p-u,g=h==="ds",w=c("#E9B622"),O=c("#33353B"),P=c(g?"#8E3A30":"#33353B"),G=c("#15181d"),D=t?14:8,b=[1,-1],C=v=>b.forEach(v),et=(v,L,J,N=[-1.36,-.5,.5,1.36])=>{for(let k of N)s.box(at,k-.025,k+.025,Qe,J,v-.025,v+.025,w);for(let k of[Ft(Qe,J,.5),J])s.box(at,N[0],N[N.length-1],k-.025,k+.025,v-.025,v+.025,w);C(k=>{for(let T of[Ft(Qe,J,.5),J])s.box(at,k*1.36-.025,k*1.36+.025,T-.025,T+.025,Math.min(v,L),Math.max(v,L),w)})},j=v=>{for(let L of[-1,1])et(L*(d-.12),L*(p+.06),v)};s.box(at,-.34,.34,.86,Qe,-d+.05,d-.05,O),C(v=>s.box(at,...v>0?[1.28,1.46]:[-1.46,-1.28],.95,Qe,-d+.08,d-.08,P));for(let v of[-1,1])s.box(at,-1.46,1.46,.88,Qe,...v>0?[d-.28,d-.02]:[-d+.02,-d+.28],P);s.box(at,-1.4,1.4,Qe-.05,Qe,-d+.1,d-.1,ot(P,.8));for(let v of[-Uh,Uh])s.box(at,-1.3,1.3,.92,1.16,v-.22,v+.22,O);ga(s,-d,-1,t,1.15),ga(s,d,1,t,1.15),h!=="boxn"&&h!=="bcfc"&&(Nu(s,.72,[[-1.3,.02],[-1.28,.2],[-1.15,.27],[.5,.27],[.63,.2],[.65,.02]],Array.from({length:D+1},(v,L)=>L/D*6.2832),()=>c("#54504E")),s.box(at,-.9,.9,.6,.95,1.1,1.35,O));{let v=h==="boxn"||h==="bcfc"?u+.5:m*.14,L=h==="boxn"||h==="bcfc"?1.45:.82,J=.3,N=c(g?"#E0A820":"#B5382E");C(k=>{for(let T=0;T<10;T++){let F=T/10*6.2832,z=(T+1)/10*6.2832;Fh(s,k,1.56,v+Math.cos(F)*J,L+Math.sin(F)*J,v+Math.cos(z)*J,L+Math.sin(z)*J,.022,.04,N)}Fh(s,k,1.56,v-J,L,v+J,L,.018,.03,N),Fh(s,k,1.56,v,L-J,v,L+J,.018,.03,N),Nn(s,...k>0?[1.4,1.6]:[-1.6,-1.4],L,v,.04,6,O)})}let W=(v,L,J=x)=>{C(N=>Ve(n,N,J,u,p,Qe,v,L));for(let[N,k]of[[u,-1],[p,1]])We(n,[[-J,Qe,N],[J,Qe,N],[J,v,N],[-J,v,N]],[0,0,k],ot(L,.92))},V=(v,L,J,N,k=.06,T=.055)=>C(F=>s.box(at,...F>0?[x,x+T]:[-x-T,-x],L,J,v-k,v+k,N)),X=(v,L,J=.62)=>{l.push([0,v,v+J*3.1,L,L+J,"a"+i.i])};if(h==="bcn"){let v=c("#A63A32"),L=ot(v,.66),J=3.42,N=-1.3,k=1.3;W(J,v),fa(n,x+.04,J,.56,u-.05,p+.05,t?14:8,c("#A9ACB0"),ot(v,.9),.6);for(let T=1;T<12;T++){let F=u+T*m/12;fa(s,x+.05,J+.012,.565,F-.025,F+.025,t?10:6,c("#85888d"),c("#85888d"),.6)}t&&C(T=>{for(let F=1;F<11;F++)Ve(s,T,x+.004,u,p,Qe+F*(J-Qe)/11-.008,Qe+F*(J-Qe)/11+.008,ot(v,.82))});for(let T=0;T<=5;T++)for(let F of[u+T*(N-u)/5,k+T*(p-k)/5])V(je(F,u+.06,p-.06),Qe,J,L);C(T=>{let F=(z,it)=>T>0?[x+z,x+it]:[-x-it,-x-z];s.box(at,...F(0,.06),Qe+.06,J-.08,N+.1,k-.1,ii(v,[1,1,1],.05)),s.box(at,...F(.02,.09),J-.1,J-.02,N-.5,k+.5,L),s.box(at,...F(.02,.09),Qe,Qe+.07,N-.5,k+.5,L);for(let z of[-.012,0])Ve(s,T,x+.064,z-.012,z+.014,Qe+.07,J-.1,L);Ve(s,T,x+.064,N+.1,k-.1,2.28,2.32,L);for(let z of[-.22,.18])s.box(at,...F(.06,.1),2,2.75,z-.02,z+.02,c("#D8C6B8")),s.box(at,...F(.06,.1),2.3,2.36,z-.16,z+.16,c("#D8C6B8"));for(let z of[u+.2,p-1.05])Ve(s,T,x+.065,z,z+.85,1.48,1.64,w)});for(let[T,F]of[[u,-1],[p,1]])for(let z of[-.75,0,.75])s.box(at,z-.05,z+.05,Qe,J,...F>0?[T,T+.05]:[T-.05,T],L);j(2.95),X(u+1.35,2.42)}else if(h==="tank"){let J=Math.asin(.15),N=[];{let Rt=t?14:8;for(let Ut=0;Ut<=Rt;Ut++)N.push(J+Ut/Rt*(Math.PI-2*J));N.push(Math.PI+J);for(let Ut=1;Ut<=Rt;Ut++)N.push(Math.PI+J+Ut/Rt*(Math.PI-2*J));N.push(2*Math.PI+J)}let k=c("#F3F1EC"),T=c("#E5641E"),F=[[0,.002],[.03,.35],[.12,.72],[.28,1],[.5,1.2],[.75,1.3]],z=Rt=>u-.05+Rt,it=Rt=>p+.05-Rt;Nu(n,2.72,[...F.map(Rt=>[z(Rt[0]),Rt[1]*1.3/1.3]),...[...F].reverse().map(Rt=>[it(Rt[0]),Rt[1]*1.3/1.3])],N,(Rt,Ut)=>Math.abs(Rt)<.14&&Math.abs(Ut)<p-.5?T:k);let Tt=Array.from({length:(t?24:14)+1},(Rt,Ut)=>Ut/(t?24:14)*6.2832);for(let Rt of[.16,.36,.64,.84]){let Ut=u+m*Rt;Nu(s,2.72,[[Ut-.07,1.3],[Ut-.065,1.3+.022],[Ut+.065,1.3+.022],[Ut+.07,1.3]],Tt,()=>c("#B9BCC1"))}for(let Rt of[.16,.84]){let Ut=u+m*Rt;C(Wt=>Ks(s,...Wt>0?[.55,1.2]:[-1.2,-.55],[[Ut-.38,Qe],[Ut+.38,Qe],[Ut+.2,1.95],[Ut-.2,1.95]],c("#4A4D53")))}let st=2.72+1.3,It=c("#A6AAB0");Gn(s,0,0,st-.1,st+.28,.42,D,c("#C3C6CB"),c("#8E9298")),Gn(s,0,0,st+.2,st+.25,.5,D,c("#8E9298")),s.box(at,-.5,.5,st-.02,st+.03,-3.6,3.6,c("#8f939a"));for(let Rt of[-.5,.5])for(let[Ut,Wt]of[[-3.6,-.7],[.7,3.6]]){for(let ct of[.24,.45])s.box(at,Rt-.018,Rt+.018,st+ct-.018,st+ct+.018,Ut,Wt,It);for(let ct of[Ut,(Ut+Wt)/2,Wt])s.box(at,Rt-.018,Rt+.018,st-.1,st+.45,ct-.018,ct+.018,It)}C(Rt=>{let Ut=Wt=>Rt>0?[1.4000000000000001+Wt,1.44+Wt]:[-1.44-Wt,-1.4000000000000001-Wt];for(let Wt of[-.22,.22])s.box(at,...Ut(0),Qe,2.72+.75,Wt-.02,Wt+.02,It);for(let Wt=0;Wt<9;Wt++)s.box(at,...Ut(0),Qe+.15+Wt*.26,Qe+.18+Wt*.26,-.22,.22,It);for(let Wt of[-.22,.22]){let ct=[[Rt*1.42,3.47],[Rt*.9359999999999999,3.838],[Rt*.5,st+.02]];for(let zt=0;zt<2;zt++){let[q,H]=[ct[zt],ct[zt+1]];We(s,[[q[0],q[1],Wt-.02],[q[0],q[1],Wt+.02],[H[0],H[1],Wt+.02],[H[0],H[1],Wt-.02]],[Rt*.5,.8,0],It)}}}),j(2.35),l.push([0,u+m*.2,u+m*.2+1.75,2.72+.28,2.72+.86,"b"+i.i,1.3-.02]),l.push([0,u+m*.7,u+m*.7+1.1,2.72-.5,2.72+.5,"h"+i.hz,1.3+.045])}else if(h==="ds"){let L=Qe+.02,J=m/2-.04,N=1.22,k=t?24:10;for(let T=0;T<2;T++)for(let F=0;F<2;F++){let z=c(i.cs[T][F]),it=ot(z,.62),Tt=T?u:u+J+.08,st=Tt+J,It=L+F*2.6,Rt=It+2.6-.02,Ut=.05,Wt=[];for(let ct=0;ct<k;ct++){let zt=(st-Tt-.24)/k,q=Tt+.12+ct*zt;Wt.push([q,N],[q+zt*.3,N],[q+zt*.5,N-Ut],[q+zt*.8,N-Ut])}if(Wt.push([st-.12,N]),C(ct=>{for(let zt=0;zt<Wt.length-1;zt++){let q=Wt[zt],H=Wt[zt+1],rt=(q[1]-H[1])/Math.max(.001,H[0]-q[0]);We(n,[[ct*q[1],It+.12,q[0]],[ct*H[1],It+.12,H[0]],[ct*H[1],Rt-.1,H[0]],[ct*q[1],Rt-.1,q[0]]],[ct,0,rt],q[1]<N&&H[1]<N?ot(z,.9):z)}for(let[zt,q]of[[It,It+.13],[Rt-.11,Rt]])s.box(at,...ct>0?[N-.08,N+.012]:[-N-.012,-N+.08],zt,q,Tt,st,it);for(let zt of[Tt,st-.13])s.box(at,...ct>0?[N-.1,N+.014]:[-N-.014,-N+.1],It,Rt,zt,zt+.13,it);for(let zt of[Tt-.005,st-.165])for(let q of[It-.005,Rt-.1])s.box(at,...ct>0?[N-.12,N+.022]:[-N-.022,-N+.12],q,q+.11,zt,zt+.17,G)}),n.box(at,-N+.05,N-.05,Rt-.05,Rt-.015,Tt+.02,st-.02,z),t)for(let ct=1;ct<14;ct++){let zt=Ft(Tt,st,ct/14);s.box(at,-N+.12,N-.12,Rt-.02,Rt+.006,zt-.07,zt+.07,ot(z,.86))}for(let[ct,zt]of[[Tt,-1],[st,1]]){We(n,[[-N+.05,It,ct+zt*-.03],[N-.05,It,ct+zt*-.03],[N-.05,Rt,ct+zt*-.03],[-N+.05,Rt,ct+zt*-.03]],[0,0,zt],ot(z,.92));for(let q of[[It,It+.13],[Rt-.11,Rt]])s.box(at,-N,N,...q,...zt>0?[ct-.04,ct]:[ct,ct+.04],it);if(zt>0){s.box(at,-.02,.02,It+.13,Rt-.1,ct-.03,ct-.01,G);for(let q of[-.85,-.35,.35,.85])s.box(at,q-.025,q+.025,It+.1,Rt-.08,ct-.02,ct+.035,c("#b9bec6"))}}i.nm[T][F]&&l.push([0,Tt+.5,Tt+.5+J*.62,It+1,It+1.75,"n"+i.nm[T][F]+(i.dk[T][F]?1:0),N+.02])}for(let T=0;T<7;T++){let F=Ft(u+.1,p-.1,T/6);C(z=>s.box(at,...z>0?[1.2,1.5]:[-1.5,-1.2],Qe-.14,Qe+.06,F-.1,F+.1,w))}for(let T of[-1,1])et(T*(d-.12),T*(p+.1),2.3)}else if(h==="boxn"){let v=c("#4A7296"),L=ii(v,[1,1,1],.12),J=ot(v,.66),N=3.62,k=2.12,T=1.5,F=(i.ore?["#7E4028","#5E2E1C","#9A5638"]:["#24262B","#15161A","#3C4048"]).map(c);C(Ut=>Ve(n,Ut,T,u,p,k,N,v));for(let[Ut,Wt]of[[u,-1],[p,1]])We(n,[[-T,k,Ut],[T,k,Ut],[T,N,Ut],[-T,N,Ut]],[0,0,Wt],ot(v,.94));C(Ut=>{Ve(s,Ut,T+.004,u,p,k-.02,k+.1,J);for(let Wt=0;Wt<6;Wt++){let ct=u+Wt*m/6,zt=ct+m/6;Fh(s,Ut,T,...Wt%2?[ct,N-.1,zt,k+.12]:[ct,k+.12,zt,N-.1],.085,.055,L)}for(let Wt=0;Wt<=6;Wt++){let ct=je(u+Wt*m/6,u+.09,p-.09);s.box(at,...Ut>0?[T,T+.1]:[-T-.1,-T],k-.05,N,ct-.09,ct+.09,J)}s.box(at,...Ut>0?[T-.08,T+.12]:[-T-.12,-T+.08],N-.05,N+.07,u-.08,p+.08,L);for(let Wt of[u+.15,p-.95])Ve(s,Ut,T+.06,Wt,Wt+.8,2.52,2.66,w)});for(let[Ut,Wt]of[[u,-1],[p,1]]){s.box(at,-T-.1,T+.1,N-.05,N+.07,Ut-.08,Ut+.08,L);for(let ct of[-.9,0,.9])s.box(at,ct-.06,ct+.06,k,N,...Wt>0?[Ut,Ut+.07]:[Ut-.07,Ut],J)}let z=.62,it=.5,Tt=.95,st=ot(v,.72),It=[-3.08,0,3.08],Rt=[u+.2,-1.54,1.54,p-.2];It.forEach((Ut,Wt)=>{let ct=Rt[Wt],zt=Rt[Wt+1];C(q=>We(n,[[q*T,k,ct],[q*T,k,zt],[q*Tt,z,Ut+it],[q*Tt,z,Ut-it]],[q,-.3,0],st)),We(n,[[-T,k,ct],[T,k,ct],[Tt,z,Ut-it],[-Tt,z,Ut-it]],[0,-.3,-1],ot(st,.85)),We(n,[[-T,k,zt],[T,k,zt],[Tt,z,Ut+it],[-Tt,z,Ut+it]],[0,-.3,1],ot(st,.85)),s.box(at,-Tt-.1,Tt+.1,z-.2,z+.08,Ut-it-.06,Ut+it+.06,c("#6A5B52")),C(q=>Nn(s,...q>0?[Tt+.08,Tt+.22]:[-Tt-.22,-Tt-.08],z-.06,Ut,.13,D,c("#A89A8E")))});for(let[Ut,Wt]of[[u,-1],[p,1]])for(let ct of[-1.3,1.3])Ks(s,ct-.05,ct+.05,[[Ut-.04,Qe],[Ut+.04,Qe],[Ut+.04,k],[Ut-.04,k]],J);{let Ut=t?54:24,Wt=t?10:6,ct=(q,H)=>{let rt=q/Ut,xt=H/Wt*2-1,Gt=Math.min(1,Math.min(rt,1-rt)*14);return N-.1+(.1+.34*Math.abs(Math.sin(rt*Math.PI*3))*(1-xt*xt*.75)+.16*$e(q*31+H,i.i*7+3)*(1-xt*xt*.4))*Gt},zt=(q,H)=>[(H/Wt*2-1)*(T-.06),ct(q,H),Ft(u+.06,p-.06,q/Ut)];for(let q=0;q<Ut;q++)for(let H=0;H<Wt;H++){let rt=F[Math.floor($e(q*7+H,i.i)*3)],xt=zt(q,H),Gt=zt(q,H+1),Pt=zt(q+1,H+1),Nt=zt(q+1,H);n.up(xt,Gt,Pt,Nt,rt)}}j(2.35),l.push([0,u+.3,u+2.1,3,3.56,"a"+i.i,T+.012])}else if(h==="acr"){let v=c("#2E5A8A"),L=c("#1E3E66"),J=c("#244A74"),N=3.95;W(N,v),fa(n,x+.02,N,.3,u,p,t?10:6,ot(v,1.1),v,.6);for(let k=0;k<=14;k++)V(je(u+k*m/14,u+.06,p-.06),Qe,N,J,.05);C(k=>{let T=k>0?[x,x+.075]:[-x-.075,-x];s.box(at,...T,2.5,2.66,u,p,L),s.box(at,...T,N-.12,N,u,p,L);for(let F=0;F<14;F++)for(let[z,it]of[[1.72,2.36],[2.95,3.62]]){if(F>0&&F<3&&z>2)continue;let Tt=u+F*m/14+.12,st=u+(F+1)*m/14-.12,It=t?4:2;for(let Rt=0;Rt<It;Rt++)Ve(s,k,x+.006,Tt,st,Ft(z,it,Rt/It),Ft(z,it,(Rt+.55)/It),G)}}),l.push([0,u+1.35,u+3.1,2.98,3.6,"a"+i.i]);for(let[k,T]of[[u,-1],[p,1]]){s.box(at,-.02,.02,Qe,N,...T>0?[k,k+.03]:[k-.03,k],G);for(let F of[-.7,.7])s.box(at,F-.03,F+.03,Qe+.1,N-.1,...T>0?[k,k+.07]:[k-.07,k],c("#9fb3c8"))}j(2.3)}else if(h==="bcfc"){let v=c("#8E9298"),L=c("#74787E"),J=3.3,N=2.05;C(z=>Ve(n,z,x,u,p,N,J,v));for(let[z,it]of[[u,-1],[p,1]])We(n,[[-x,N,z],[x,N,z],[x,J,z],[-x,J,z]],[0,0,it],ot(v,.92));fa(n,x,J,.6,u,p,t?14:8,ii(v,[1,1,1],.12),ot(v,.92),.75);for(let z=0;z<=8;z++)V(je(u+z*m/8,u+.06,p-.06),N,J,L);let k=[-3.3,0,3.3],T=[u+.2,-1.65,1.65,p-.2],F=.66;k.forEach((z,it)=>{let Tt=T[it],st=T[it+1],It=ot(v,.8);C(Rt=>We(n,[[Rt*x,N,Tt],[Rt*x,N,st],[Rt*.8,F,z+.35],[Rt*.8,F,z-.35]],[Rt,-.3,0],It)),We(n,[[-x,N,Tt],[x,N,Tt],[.8,F,z-.35],[-.8,F,z-.35]],[0,-.3,-1],ot(It,.85)),We(n,[[-x,N,st],[x,N,st],[.8,F,z+.35],[-.8,F,z+.35]],[0,-.3,1],ot(It,.85)),Nn(s,-1.1,1.1,F-.04,z,.14,D,c("#55585F")),Gn(s,0,z,J+.52,J+.72,.34,D,c("#6f737a"),c("#5b5f66"))}),s.box(at,-.75,-.45,J+.58,J+.62,u+.2,p-.2,c("#5b5f66")),s.box(at,.45,.75,J+.58,J+.62,u+.2,p-.2,c("#5b5f66"));for(let[z,it]of[[u,-1],[p,1]])for(let Tt of[-1.3,1.3])Ks(s,Tt-.05,Tt+.05,[[z-.04,Qe],[z+.04,Qe],[z+.04,N],[z-.04,N]],L);j(2.35),l.push([0,u+.3,u+1.9,2.5,3.05,"a"+i.i])}else if(h==="vpu"){let v=c("#8E3A26"),L=c("#6E2A1A"),J=3.5;W(J,v),fa(n,x+.02,J,.48,u-.03,p+.03,t?14:8,c("#8d9096"),ot(v,.9),.65),C(N=>{let k=(T,F)=>N>0?[x+T,x+F]:[-x-F,-x-T];Ve(s,N,x+.004,u,p,3.16,3.3,c("#F2C230"));for(let T of[.3,.7]){let F=u+m*T;s.box(at,...k(0,.05),Qe+.05,3.02,F-1.2,F+1.2,L),s.box(at,...k(.02,.08),3.02,3.1,F-1.9,F+1.9,ot(L,.8)),Ve(s,N,x+.055,F-.015,F+.015,Qe+.08,3,G);for(let z of[-.15,.15])s.box(at,...k(.05,.09),1.95,2.5,F+z-.02,F+z+.02,c("#D8C6B8"));if(t)for(let z=1;z<8;z++)for(let it of[-1.15,.05])Ve(s,N,x+.054,F+it,F+it+1.1,Qe+.05+z*.23,Qe+.066+z*.23,ot(L,.8))}for(let T of[.06,.5,.94]){let F=u+m*T;for(let z=0;z<4;z++)Ve(s,N,x+.006,F-.35,F+.35,2.75+z*.09,2.8+z*.09,G)}});for(let[N,k]of[[u,-1],[p,1]])for(let T of[-.75,0,.75])s.box(at,T-.05,T+.05,Qe,J,...k>0?[N,N+.05]:[N-.05,N],L);j(2.3),l.push([0,-1.45,1.45,2.35,2.85,"k"])}else{let v=c("#A63A32"),L=d-3.05,J=3.5,N=[[-L+.75,-L+2],[L-2,L-.75]];C(k=>Ve(n,k,x,-L,L,Qe,J,v));for(let k of[-1,1])We(n,[[-x,Qe,k*L],[x,Qe,k*L],[x,J,k*L],[-x,J,k*L]],[0,0,k],ot(v,.92));fa(n,x+.12,J,.42,-d+.05,d-.05,t?14:8,c("#A9ACB1"),c("#8f9297"),.6),We(n,[[-x-.1,J,-d+.06],[x+.1,J,-d+.06],[x+.1,J,d-.06],[-x-.1,J,d-.06]],[0,-1,0],c("#d9d5c8")),Gn(s,.5,L-1,J+.3,J+.8,.1,8,c("#3E4046"));for(let k=0;k<=9;k++)V(je(-L+k*2*L/9,-L+.05,L-.05),Qe,J,ot(v,.8),.03,.02);C(k=>{Ve(s,k,x+.03,-L,L,1.62,1.74,w);for(let[T,F]of N)kn(s,k,x+.032,mi(T-.07,F+.07,2.18,3.17,.06),c("#E8E4D8")),kn(r,k,x+.038,mi(T,F,2.25,3.1,.05),c("#0d131a")),kn(o,k,x+.044,mi(T+.03,F-.03,2.28,3.07,.05),ot([1,.83,.52],.75));s.box(at,...k>0?[x+.02,x+.05]:[-x-.05,-x-.02],Qe+.04,3.22,-.6,.6,ot(v,.76)),kn(r,k,x+.056,mi(-.34,.34,2.45,3.05,.05),c("#0d131a")),kn(o,k,x+.062,mi(-.31,.31,2.48,3.02,.05),ot([1,.83,.52],.75));for(let T of[-.72,.72])Gn(s,k*(x+.07),T,1.4,2.9,.02,5,w);for(let T of[.5,.82])s.box(at,...k>0?[1.2,1.58]:[-1.58,-1.2],T-.03,T,-.6,.6,c("#7C7F85"))});for(let k of[-1,1]){s.box(at,-.42,.42,Qe,3.2,...k>0?[L,L+.03]:[-L-.03,-L],ot(v,.76));{let F=k*(L+.035);We(r,[[-.25,2.4,F],[.25,2.4,F],[.25,3,F],[-.25,3,F]],[0,0,k],c("#0d131a")),We(o,[[-.23,2.42,F+k*.006],[.23,2.42,F+k*.006],[.23,2.98,F+k*.006],[-.23,2.98,F+k*.006]],[0,0,k],[.8,.66,.42])}let T=k*(d-.14);for(let F of[-1.42,1.42])s.box(at,F-.035,F+.035,Qe,J+.02,T-.035,T+.035,w);for(let F of[-.95,-.48,0,.48,.95])s.box(at,F-.02,F+.02,Qe,2.25,T-.02,T+.02,w);for(let F of[1.75,2.25])s.box(at,-1.42,1.42,F-.025,F+.025,T-.025,T+.025,w);C(F=>{for(let z of[1.75,2.25])s.box(at,F*1.42-.025,F*1.42+.025,z-.025,z+.025,Math.min(T,k*(L+.9)),Math.max(T,k*(L+.9)),w);for(let z=0;z<3;z++){let it=Ft(T,k*(L+.9),(z+1)/3);s.box(at,F*1.42-.02,F*1.42+.02,Qe,2.25,it-.02,it+.02,w)}})}{let k=0;xs(s,{x:.75,y:Qe,z:d-1.3,rx:1,rz:0},()=>[.3,.35,.4,.6,.5,.9][k++%6])}if(e){let k=d;s.box(at,-.14,.14,2.36,2.68,k-.12,k-.02,G),a.box(at,-.1,.1,2.42,2.62,k-.02,k,[1,1,1]);for(let T of[-1.25,1.25])s.box(at,T-.12,T+.12,1.34,1.6,k-.08,k,G),a.box(at,T-.08,T+.08,1.39,1.55,k,k+.02,[1,1,1]);s.box(at,.5,1.1,2.42,2.92,k-.1,k-.06,c("#F2C230"));for(let[T,F,z,it]of[[.57,.63,2.5,2.84],[.57,.75,2.5,2.56]])s.box(at,T,F,z,it,k-.06,k-.05,G);{let T=(F,z)=>[F,z,k-.05];We(s,[T(.8,2.84),T(.86,2.84),T(.94,2.5),T(.9,2.5)],[0,0,1],G),We(s,[T(.98,2.84),T(1.04,2.84),T(.94,2.5),T(.9,2.5)],[0,0,1],G)}}l.push([0,-L+2.15,-L+3.6,2,2.4,"g"]),l.push([0,L-3.35,L-2.15,2,2.4,"v"])}return{body:n,det:s,gls:r,glow:o,tail:a,bg:[-Uh,Uh],mk:l.map(v=>[v[1],v[2],v[3],v[4],v[5],v[6]||x+.06])}}function T_(i){let t=new Map;for(let r of i){let o="rgba(255,255,255,.9)",a="rgba(30,34,40,.88)";r.t==="tank"?(t.set("b"+r.i,["BTPN",r.no,a]),t.set("h"+r.hz,[r.hz,null,"#15161A","#F28C28"])):r.t==="ds"?r.nm.forEach((l,c)=>l.forEach((h,d)=>{h&&t.set("n"+h+(r.dk[c][d]?1:0),[h,null,r.dk[c][d]?a:o])})):r.t==="vpu"?t.set("k",["KISAN RAIL",null,o]):r.t==="brk"?(t.set("g",["GUARD",null,o]),t.set("v",["BVZI",null,o])):t.set("a"+r.i,[{bcn:"BCNA",boxn:"BOBRN",acr:"BCACBM",bcfc:"BCFC"}[r.t],r.no,r.t==="bcfc"?a:o])}let e=Math.ceil(t.size/4),n=new Map,s=Is(1024,e*96,r=>{let o=0;r.textBaseline="middle";for(let[a,[l,c,h,d]]of t){let f=o%4*256,u=Math.floor(o/4)*96;n.set(a,[f/1024,1-(u+96)/(e*96),(f+256)/1024,1-u/(e*96)]),o++,d&&(r.fillStyle="#15161A",r.fillRect(f+1,u+1,254,94),r.fillStyle=d,r.fillRect(f+8,u+6,240,84)),r.fillStyle=h,r.textAlign=c?"left":"center";let p=(x,m,g,w)=>{r.font=`${w} ${g}px "IBM Plex Sans",sans-serif`,r.fillText(x,c?f+4:f+128,m,246)};c?(p(l,u+32,54,700),p(c,u+76,32,600)):p(l,u+50,d?74:58,700)}});return s.anisotropy=8,{t:s,at:n}}function E_(i,t){let e=[],n=[],s=[];for(let[o,a,l,c,h,d]of i){let f=t.get(h);if(f)for(let u of[1,-1]){let[p,x]=u>0?[a,o]:[o,a],m=[[l,p,f[0],f[1]],[l,x,f[2],f[1]],[c,x,f[2],f[3]],[c,p,f[0],f[3]]];for(let g of[0,1,2,0,2,3])e.push(u*d,m[g][0],m[g][1]),n.push(u,0,0),s.push(m[g][2],m[g][3])}}if(!e.length)return null;let r=new Xn;return r.setAttribute("position",new ln(e,3)),r.setAttribute("normal",new ln(n,3)),r.setAttribute("uv",new ln(s,2)),r}function R_(i){let t=i.kind==="metro",e=i.S||{},n=i.c||[],s=i.s||"band",[r,o]=n,a=(u,p,x)=>[u,p,u,p,x],l=t?{band:[a(.66,.77,r),a(.79,.825,o)],twin:[a(.62,.68,r),a(.71,.77,o)],skirt:[a(.7,.93,r),a(.64,.675,o)],roof:[a(.15,.17,r),a(.74,.79,o),a(.81,.84,r)],split:[a(.6,.65,o)],wave:[[.56,.66,.76,.86,r],[.68,.715,.88,.915,o]]}[s]:e.ac?[a(.605,.68,e.line),a(.82,.85,e.line)]:[a(.65,.672,e.line)];if(i.kind==="mu"){let u=Xh(e),p=S("#aeb4bb");return{me:!1,L:20.8,n:i.n,d:[.27,.73],DH:.92,st:e.bands.map(([x,m,g])=>a(x,x+m,g)),base:x=>x<.15?ii(p,u(0),x<.1?0:.35):u(x),rows:e.g.map(x=>x[0]).filter(x=>x>.2&&x<1),see:!0,ac:!1,door:e.g[e.g.length-1][1],face:e.cab,cf:S(e.cab),dz:i.diesel,NZ:.75,lean:.32,tp:.1}}let c=(i.b||["#F6F8FA","#DDE2E8","#B9C0C9"]).map(S),h=t?null:[e.top,e.top2,e.low,e.low2].map(S),d=t?S(r):null,f=t?u=>u<.15?s==="roof"||s==="split"?d:ii(c[0],S("#c3c9d1"),.5):s==="split"&&u<.6?d:u<.6?ii(c[0],c[1],u/.6):ii(c[1],c[2],(u-.6)/.4):u=>u<.15?ii(S(e.roof),h[0],u<.1?0:.35):u<.62?ii(h[0],h[1],u/.62):ii(h[2],h[3],(u-.62)/.38);return{me:t,L:t?21.6:20.8,n:i.n,d:t?[.2,.5,.8]:[.27,.73],DH:t?.78:.92,st:l,base:f,see:!!e.see,ac:t||!!e.ac,door:t?"#D3D9E0":e.door,face:t?i.f||"#1C2633":e.low,NZ:t?1.75:.75,lean:t?1:.32,tp:t?.2:.1}}function C_(i,t,e,n,s){let r=new De,o=new De,a=new De,l=new De,c=new De,h=new De,d=new De,f=new De,u=i.L,p=Vh,x=Xr,m=Wi,g=ct=>m+(1-ct)*x,w=-u/2,O=u/2,P=t<0?w+i.NZ:w,G=t>0?O-i.NZ:O,D=i.d.map(ct=>w+u*ct),b=i.DH,C=(ct,zt=0)=>$e(ct*7+s*31,zt+3),et=S("#15181d"),j=S("#2c3037"),W=S("#5d646e"),V=S("#0d131a"),X=qr-.06,v=g(i.me?.13:.19),L=ct=>1-(ct-m)/x,J=(ct,zt)=>Ft(ct[0],ct[2],(zt-w)/u),N=(ct,zt)=>Ft(ct[1],ct[3],(zt-w)/u),k=(ct,zt,q,H,rt)=>{for(let xt of i.st)kn(ct,zt,q,[[H,g(N(xt,H))],[rt,g(N(xt,rt))],[rt,g(J(xt,rt))],[H,g(J(xt,H))]],S(xt[4]))},T=[.15,.3,.45,.6,.62,.8,1,...i.rows||[]].sort((ct,zt)=>ct-zt);{let ct=[...T,L(X),L(v)].filter(q=>q>=.15).sort((q,H)=>q-H),zt=[P,...D.flatMap(q=>[q-b,q+b]),G];for(let q of[1,-1]){for(let H=0;H<ct.length-1;H++){let rt=g(ct[H+1]),xt=g(ct[H]);if(!(xt-rt<.004))for(let Gt=0;Gt<zt.length-1;Gt++)Gt%2&&(rt+xt)/2>X&&(rt+xt)/2<v||Ve(r,q,p,zt[Gt],zt[Gt+1],rt,xt,i.base((ct[H]+ct[H+1])/2))}for(let H=0;H<zt.length-1;H+=2)k(o,q,p+.004,zt[H],zt[H+1]);Ve(o,q,p+.006,P,G,m,m+.07,j),o.box(at,...q>0?[p-.02,p+.035]:[-p-.035,-p+.02],g(.15)-.025,g(.15)+.02,P,G,ot(i.base(.1),.75))}We(r,[[-p,m,w],[p,m,w],[p,m,O],[-p,m,O]],[0,-1,0],et)}let F=e?9:5,z=[],it=t>0?O:w,Tt=[...new Set([...i.rows||[],1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...i.st.flatMap(ct=>[J(ct,it),N(ct,it)])])].filter(ct=>ct>=.15).sort((ct,zt)=>zt-ct);for(let ct of Tt)z.push([p,g(ct),1,0,ct]);for(let ct=1;ct<F*2;ct++){let zt=ct/(F*2)*Math.PI,q=Math.sin(zt),H=Math.cos(zt);z.push([Math.sign(H)*Math.pow(Math.abs(H),.72)*p,g(.15)+Math.pow(q,.86)*x*.15,H*.9,q+.12,.15-q*.15])}for(let ct of[...Tt].reverse())z.push([-p,g(ct),-1,0,ct]);for(let ct=0;ct<z.length-1;ct++){let zt=z[ct],q=z[ct+1],H=(zt[4]+q[4])/2;H<.15&&We(r,[[zt[0],zt[1],P],[zt[0],zt[1],G],[q[0],q[1],G],[q[0],q[1],P]],[zt[2]+q[2],zt[3]+q[3],0],i.base(H),[[zt[2],zt[3],0],[zt[2],zt[3],0],[q[2],q[3],0],[q[2],q[3],0]]);for(let[rt,xt]of[[w,-1],[O,1]])xt!==t&&We(r,[[zt[0],zt[1],rt],[q[0],q[1],rt],[q[0],m,rt],[zt[0],m,rt]],[0,0,xt],ot(i.base(.9),.8))}if(t){let ct=t<0?P:G,zt=t<0?w:O,q=_t=>(_t-m)/x,H=_t=>{for(let Lt of i.st)if(_t>=J(Lt,zt)&&_t<N(Lt,zt))return S(Lt[4]);return i.base(_t)},rt=e?8:4,xt=(_t,Lt)=>{let Z=1-Math.cos(Lt*Math.PI/2),ue=Math.sin(Lt*Math.PI/2);return[_t[0]*(1-i.tp*Z),m+(_t[1]-m)*(1-.035*Z*q(_t[1])),ct+t*(i.NZ*ue-i.lean*q(_t[1])*ue*ue)]},Gt=(_t,Lt)=>{let Z=Math.sin(Lt*Math.PI/2);return[_t[2]*(1-Z*.8),_t[3]*(1-Z*.8)+Z*.15,t*Z]},Pt=S(i.face);for(let _t=0;_t<rt;_t++)for(let Lt=0;Lt<z.length-1;Lt++){let Z=z[Lt],ue=z[Lt+1],Re=_t/rt,me=(_t+1)/rt,ie=(Z[4]+ue[4])/2,Ce=i.me&&ie>.06&&ie<.56&&Re>=.24||i.cf&&ie>.13&&Re>=.24?Pt:H(ie);We(r,[xt(Z,Re),xt(Z,me),xt(ue,me),xt(ue,Re)],[Z[2]+ue[2],Z[3]+ue[3],t*(Re+me)*.6],Ce,[Gt(Z,Re),Gt(Z,me),Gt(ue,me),Gt(ue,Re)])}let Nt=z.length-1,Ot=[0,.12,t];for(let _t=0;_t<Nt/2-.5;_t++){let Lt=z[_t],Z=z[_t+1],ue=z[Nt-_t-1],Re=z[Nt-_t],me=(Lt[4]+Z[4])/2;We(r,[xt(Lt,1),xt(Z,1),xt(ue,1),xt(Re,1)],Ot,i.me?me<.56?Pt:H(me):i.cf&&me>.13?Pt:H(me))}let ht=(_t,Lt,Z=.012)=>{let ue=xt([_t/(1-i.tp),g(Lt)],1);return[ue[0],ue[1],ue[2]+t*Z]},vt=(_t,Lt,Z,ue,Re,me,ie)=>{for(let Ce of Lt<0&&Z>0?[0]:[1,-1]){let ve=Ce||1;We(_t,[ht(ve*Lt,Re,me),ht(ve*Z,Re,me),ht(ve*Z,ue,me),ht(ve*Lt,ue,me)],Ot,ie)}},ee=(_t,Lt,Z,ue,Re,me)=>{for(let ie of[1,-1]){let Ce=[],ve=e?14:8;for(let Y=0;Y<ve;Y++){let R=Y/ve*6.2832;Ce.push(ht(ie*Lt+Math.cos(R)*ue,Z+Math.sin(R)*ue/x,Re))}let Ue=ht(ie*Lt,Z,Re);for(let Y=0;Y<ve;Y++){let R=Ce[Y],Et=Ce[(Y+1)%ve];We(_t,[Ue,R,Et,Et],Ot,me)}}};if(i.me)vt(a,-1.16,1.16,.2,.53,.014,V),vt(o,-.012,.012,.2,.53,.02,W),vt(o,-1.1,1.1,.905,.915,.012,W),vt(a,.62,1.2,.6,.68,.014,V),vt(d,.7,1.12,.615,.64,.03,[1,1,1]),vt(f,.7,1.12,.652,.668,.03,[1,1,1]),o.box(at,-.28,.28,.62,.98,...t<0?[w-.28,w+.4]:[O-.4,O+.28],j),vt(o,.2,.215,.3,.52,.03,j);else{vt(o,.04,1.34,.225,.545,.01,W),vt(a,.08,1.3,.24,.53,.018,V),vt(o,.5,.52,.36,.53,.03,j),vt(o,-.02,.02,.2,.93,.014,ot(i.base(.8),.6)),ee(o,1.02,.735,.2,.014,j),ee(d,1.02,.735,.15,.03,[1,1,1]),ee(f,1.02,.86,.085,.03,[1,1,1]),ee(o,.55,.8,.1,.02,S("#2a2d34")),vt(o,.25,.42,.78,.83,.016,et);let _t=t<0?w:O;ga(o,_t,t,e,.7);for(let Lt of[1,-1])o.box(at,Lt*1.1-.5,Lt*1.1+.5,.35,.95,...t<0?[_t-.02,_t+.1]:[_t-.1,_t+.02],j);for(let Lt of[1,-1]){let Z=t<0?P+.12:G-1.3,ue=Z+1.18;Ve(o,Lt,p+.006,Z-.05,ue+.05,g(.55),g(.215),W),Ve(a,Lt,p+.012,Z,ue,g(.535),g(.23),V),Ve(o,Lt,p+.02,Z+.57,Z+.62,g(.535),g(.23),W)}}i.led={e:t,P:[ht(-t*.74,.205,.03),ht(t*.74,.205,.03),ht(t*.74,.145,.03),ht(-t*.74,.145,.03)]},i.me&&(i.led.P=[ht(-t*.7,.185,.03),ht(t*.7,.185,.03),ht(t*.7,.12,.03),ht(-t*.7,.12,.03)]),vt(o,-.8,.8,i.me?.112:.137,i.me?.192:.213,.016,et)}let st=t?i.led.P:null,It=0,Rt=(ct,zt,q,H,rt)=>{let xt=It++,Gt=g(H),Pt=g(q);for(let Nt of[1,-1]){let Ot=xt*2+(Nt>0?1:0);if(kn(o,Nt,p+.008,mi(ct-.06,zt+.06,Gt-.06,Pt+.06,rt===2?.03:.13),W),kn(a,Nt,p+.014,mi(ct,zt,Gt,Pt,rt===2?.02:.1),V),C(Ot,5)<.94&&kn(l,Nt,p+.018,mi(ct+.03,zt-.03,Gt+.03,Pt-.03,.05),ot(i.ac?[.95,.95,.86]:[1,.86,.58],.8)),e){let vt=Math.max(1,Math.round((zt-ct)/.62));for(let ee=0;ee<vt;ee++)if(C(Ot,ee)<.8){let _t=Ft(ct,zt,(ee+.5)/vt)+(C(Ot,ee+20)-.5)*.16,Lt=C(Ot,ee+30)<(i.me?.55:.35)?.2:0,Z=Gt+.02;kn(o,Nt,p+.021,mi(_t-.17,_t+.17,Z,Z+.24+Lt,.07),ot(S(Qn[C(Ot,ee+40)*Qn.length|0]),.55)),kn(o,Nt,p+.021,mi(_t-.09,_t+.09,Z+.23+Lt,Z+.44+Lt,.085,3),ot(S(Ni[C(Ot,ee+60)*Ni.length|0]),.65))}}let ht=S("#cfd5db");if(rt===2)for(let vt of[.34,.67])Ve(o,Nt,p+.028,ct,zt,Ft(Gt,Pt,vt)-.018,Ft(Gt,Pt,vt)+.018,ht);if(rt){let vt=(ct+zt)/2;Ve(o,Nt,p+.028,vt-.02,vt+.02,Gt,Pt,ht)}}};{let ct=[w+(t<0?i.me?3:99:.12),...D.flatMap(zt=>[zt-b-.12,zt+b+.12]),O-(t>0?i.me?3:99:.12)];for(let zt=0;zt<ct.length;zt+=2){let q=ct[zt],H=ct[zt+1];if(i.me)H-q>.9&&Rt(q+.2,H-.2,.18,.56,0);else if(H>q){let rt=zt===0||zt===ct.length-2?2:3,xt=1.6;for(let Gt of x0(q,H,rt,xt))Rt(Gt,Gt+xt,.245,.525,i.ac?1:2)}}}let Ut=S(i.me?"#d8dbde":"#c9c4b4"),Wt=(ct,zt,q,H)=>{let rt=qr;o.box(at,ct-.11,ct+.11,rt,rt+.8,zt-.15,zt+.15,S("#2b3240")),o.box(at,ct-.13,ct+.13,rt+.78,rt+1.38,zt-.2,zt+.2,S(Qn[C(q,71)*Qn.length|0])),o.box(at,ct-.1,ct+.1,rt+1.42,rt+1.66,zt-.095,zt+.095,S(Ni[C(q,72)*Ni.length|0])),o.box(at,ct-.11,ct+.11,rt+1.6,rt+1.72,zt-.105,zt+.105,et)};if(D.forEach((ct,zt)=>{for(let q of[1,-1]){let H=ct-b,rt=ct+b,xt=q*.5,Gt=q*p,Pt=[q,0,0];if(We(o,[[xt,X,H],[xt,X,rt],[xt,v,rt],[xt,v,H]],Pt,Ut),We(l,[[xt+q*.02,X,H],[xt+q*.02,X,rt],[xt+q*.02,v,rt],[xt+q*.02,v,H]],Pt,i.ac?[.72,.7,.62]:[.62,.52,.34]),We(o,[[xt,X,H],[Gt,X,H],[Gt,v,H],[xt,v,H]],[0,0,1],ot(Ut,.8)),We(o,[[xt,X,rt],[Gt,X,rt],[Gt,v,rt],[xt,v,rt]],[0,0,-1],ot(Ut,.8)),We(o,[[xt,X,H],[Gt,X,H],[Gt,X,rt],[xt,X,rt]],[0,1,0],S("#6b655b")),We(o,[[xt,v,H],[Gt,v,H],[Gt,v,rt],[xt,v,rt]],[0,-1,0],ot(Ut,.6)),Gn(o,q*1.05,ct,qr,v,.022,5,S("#e3b93a")),i.ac)for(let Nt of[-1,1]){let Ot=q>0?o:Nt<0?c:h,ht=Math.min(ct,ct+Nt*b),vt=Math.max(ct,ct+Nt*b),ee=p+.03;if(i.me)for(let _t=0;_t<T.length-1;_t++){let Lt=Math.max(g(T[_t+1]),X-.03),Z=Math.min(g(T[_t]),v+.03);Z>Lt&&Ve(Ot,q,ee,ht,vt,Lt,Z,i.base((T[_t]+T[_t+1])/2))}else Ve(Ot,q,ee,ht,vt,X-.03,v+.03,S(i.door));i.me&&Ve(Ot,q,ee,ht,vt,v-.05,v+.03,i.base(.2)),k(Ot,q,ee+.004,ht,vt),Ve(Ot,q,ee+.008,Nt<0?vt-.025:ht,Nt<0?vt:ht+.025,X,v,et);for(let _t of[ht,vt])Ve(Ot,q,ee+.006,_t-.012,_t+.012,X-.03,v+.03,W);kn(Ot,q,ee+.008,mi(ht+.13,vt-.13,g(.55),g(.2),.1),W),kn(Ot,q,ee+.012,mi(ht+.17,vt-.17,g(.54),g(.212),.08),V)}else{for(let Nt of[H,rt])Ve(o,q,p+.01,Nt-.07,Nt+.07,X-.05,v+.07,S(i.door));Ve(o,q,p+.01,H,rt,v,v+.07,S(i.door)),Ve(o,q,p+.012,H,rt,X-.06,X,S("#aeb4bb"));for(let[Nt,Ot]of[[-.5,.8],[.5,.8],[0,.45]])C(zt*9+Nt*4,q+5)<Ot&&Wt(q*(p-.3+(Nt?0:-.4)),ct+Nt,zt*9+Nt*4+q,q)}}}),i.ac)for(let ct of D)for(let zt of[1,-1])o.box(at,...zt>0?[p,p+.06]:[-p-.06,-p],v+.04,v+.1,ct-b*2,ct+b*2,W);{let ct=g(0),zt=S("#a5aab1");if(i.ac){for(let H of[-u*.28,u*.28])if(o.box(at,-1,1,ct-.12,ct+.2,H-1.6,H+1.6,zt),o.box(at,-.8,.8,ct+.2,ct+.25,H-1.4,H+1.4,S("#8b9098")),e)for(let rt of[-.75,.75])Gn(o,0,H+rt,ct+.25,ct+.28,.46,14,j)}else for(let H=0;H<7;H++)if(!(n&&Math.abs(H-3)<2))for(let rt of[-.6,.6])o.box(at,rt-.16,rt+.16,ct-.14,ct+.07,Ft(w+2.2,O-2.2,H/6)-.2,Ft(w+2.2,O-2.2,H/6)+.2,zt);for(let H of[-1.05,1.05])o.box(at,H-.04,H+.04,ct-.17,ct-.05,P+.4,G-.4,ot(zt,.8));if(i.dz&&t){o.box(at,-.7,.7,ct-.1,ct+.22,-1.6,1.6,S("#5b6068"));for(let H of[-.8,.8])Gn(o,0,H,ct+.2,ct+.42,.2,e?12:7,S("#3a3d43"),et)}let q=i.me?[w+3.9,O-3.9]:[w+3.3,O-3.3];for(let[H,rt,xt,Gt,Pt]of[[q[0]+2.3,-2.3,1.2,.42,"#4B5058"],[-1.9,1.1,1.25,.36,"#646A73"],[1.5,q[1]-2.3,1.2,.45,"#4B5058"]])if(o.box(at,-xt,xt,Gt,m,H,rt,S(Pt)),e)for(let Nt of[1,-1])for(let Ot=H+.25;Ot<rt-.4;Ot+=.5)Ve(o,Nt,xt+.005,Ot,Ot+.3,Gt+.12,.94,ot(S(Pt),.72));for(let H of[-.95,.95])o.box(at,H-.06,H+.06,.9,m,P+.1,G-.1,j);for(let H of[-1,1])H!==t&&o.box(at,-.2,.2,.6,.92,...H<0?[w-.34,w+.6]:[O-.6,O+.34],j);return{body:r,det:o,gls:a,glow:l,lA:c,lB:h,lamp:d,tail:f,bg:q,DC:D,ledP:st}}}function l0(i){let t=new De,e=S("#2B2D33"),n=S("#43464e"),s=i?8:4;for(let r=0;r<s;r++){let o=Ft(-Xi/2,Xi/2,r/s),a=Ft(-Xi/2,Xi/2,(r+1)/s),l=r%2?1.46:1.37;t.box(at,-l,l,r%2?1.32:1.38,r%2?3.74:3.66,o,a,r%2?e:n)}return t}function h0(i,t,e,n,s,r){let o=c=>t*(c<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-c)/.1,2))):1),a=(c,h)=>[c*o(h),e(h),-(i-n(h)-s*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(c),r)),1/r)))],l=(c,h)=>{let d=a(je(c-.01,-1,1),h),f=a(je(c+.01,-1,1),h),u=a(c,Math.max(0,h-.01)),p=a(c,Math.min(1,h+.01)),x=[f[0]-d[0],f[1]-d[1],f[2]-d[2]],m=[u[0]-p[0],u[1]-p[1],u[2]-p[2]],g=[x[1]*m[2]-x[2]*m[1],x[2]*m[0]-x[0]*m[2],x[0]*m[1]-x[1]*m[0]],w=Math.hypot(...g)||1;return g=g.map(O=>O/w),g[2]>0?g.map(O=>-O):g};return{at:a,N:l,wf:o,shell(c,h,d,f,u){let p=[];for(let x=0;x<=d;x++)p.push(Math.sin((x/d-.5)*Math.PI));for(let x=0;x<h.length-1;x++){let m=h[x],g=h[x+1],w=f((m+g)/2);for(let O=0;O<d;O++)We(c,[a(p[O],m),a(p[O+1],m),a(p[O+1],g),a(p[O],g)],[0,.05,-1],w,[l(p[O],m),l(p[O+1],m),l(p[O+1],g),l(p[O],g)]);for(let O of[1,-1]){let P=a(O,m),G=a(O,g),D=m<.1?.6:0;We(c,[P,G,[G[0],G[1],u],[P[0],P[1],u]],[O,D,0],w)}}for(let x=0;x<d;x++){let m=a(p[x],0),g=a(p[x+1],0);c.up(m,g,[g[0],g[1],u],[m[0],m[1],u],f(0))}},sheet(c,h,d,f,u=5,p=3){let x=(m,g)=>{let w=Ft(Ft(h[0][0],h[1][0],m),Ft(h[3][0],h[2][0],m),g),O=Ft(Ft(h[0][1],h[1][1],m),Ft(h[3][1],h[2][1],m),g),P=a(w,O),G=l(w,O);return[[P[0]+G[0]*d,P[1]+G[1]*d,P[2]+G[2]*d],G]};for(let m=0;m<u;m++)for(let g=0;g<p;g++){let w=x(m/u,g/p),O=x((m+1)/u,g/p),P=x((m+1)/u,(g+1)/p),G=x(m/u,(g+1)/p);We(c,[w[0],O[0],P[0],G[0]],w[1],f,[w[1],O[1],P[1],G[1]])}}}}var f0=i=>t=>{for(let e=0;e<i.length-1;e++)if(t<=i[e+1][0])return Ft(i[e][1],i[e+1][1],je((t-i[e][0])/(i[e+1][0]-i[e][0])));return i[i.length-1][1]};function I_(i,t){let e=new De,n=new De,s=new De,r=new De,o=new De,a=new De,l=new De,c=Rs/2-.55,h=1.55,d=C=>Wi+(1-C)*Xr,f=C=>S(C),u=f("#15181d"),p=f("#33353b"),x=f("#0d141c"),m=f(i.rail),g=f("#50565f"),w=f("#9aa0a8"),O=i.k==="hood",P=i.k==="dual",G=[1,1,1],D=(C,et=-1)=>{let j=-c,W=f("#2b2e34");for(let[V,X]of[[-1.4,0],[0,1.4]]){let v=V<0?[V,X]:[V,X];We(C,[[v[0],.95,j+(V<0?.1:-.12)],[v[1],.95,j+(V<0?-.12:.1)],[v[1],.28,j+(V<0?-.3:.02)],[v[0],.28,j+(V<0?.02:-.3)]],[0,0,-1],W);for(let L=0;L<4;L++){let J=(L+.5)/4,N=Ft(v[0],v[1],J),k=j+(V<0?Ft(.08,-.16,J):Ft(-.16,.08,J))-.06;C.box(at,N-.05,N+.05,.34,.9,k-.03,k,m)}}C.box(at,-1.45,1.45,.94,1.06,j-.02,j+.4,p),ga(C,j,-1,t)},b=(C,et,j,W,V,X,v,L,J)=>{let N=d(v),k=d(X);Ve(C,et,j+.004,W-.05,V+.05,N-.05,k+.05,ot(g,.8)),Ve(C,et,j+.009,W,V,N,k,J?f("#33363B"):u);for(let T=0;T<L;T++)if(J){let F=Ft(W,V,(T+.5)/L),z=(V-W)/L*.28;Ve(C,et,j+.02,F-z,F+z,N,k,f("#85888C"))}else{let F=Ft(N,k,(T+.5)/L),z=(k-N)/L*.28;Ve(C,et,j+.02,W,V,F-z,F+z,f("#6d7279"))}};if(!O&&!P){let C=i.k==="aero",et=C?v=>1.77*Math.pow(je((.7-v)/.7),1.9):f0([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),j=h0(c,h,d,et,C?1.15:.42,C?2.5:4.5),W=i.lou,V=v=>v<.035?f("#A9ADB3"):f(W?v<.6?i.body:v<.69?i.s1:v<.74?i.body:i.low:v<.58?i.body:v<.66?i.s1:v<.72?i.s2:i.low),X=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];j.shell(e,X,t?22:12,V,0);for(let v of[1,-1]){let L=(J,N)=>[v*J,N];j.sheet(n,[L(.05,.1),L(C?.74:.86,.1),L(C?.8:.9,.41),L(.05,.41)],.012,u),j.sheet(s,[L(.075,.12),L(C?.71:.83,.12),L(C?.77:.87,.39),L(.075,.39)],.022,x),j.sheet(n,[L(.3,.4),L(.33,.4),L(.5,.17),L(.48,.17)],.05,f("#20242b"),1,3),j.sheet(n,[L(.52,.6),L(.82,.6),L(.82,.7),L(.52,.7)],.015,u,3,2),j.sheet(r,[L(.69,.615),L(.79,.615),L(.79,.685),L(.69,.685)],.03,G,2,2),j.sheet(o,[L(.55,.615),L(.65,.615),L(.65,.685),L(.55,.685)],.03,G,2,2),j.sheet(n,[L(.3,.8),L(.9,.8),L(.9,.82),L(.3,.82)],.04,m,4,1)}j.sheet(n,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,u,4,2);for(let v of[-.2,.03])j.sheet(r,[[v,.48],[v+.17,.48],[v+.17,.56],[v,.56]],.03,G,2,2);for(let v of[1,-1]){let L=T=>-(c-T*Xr),J=h;kn(n,v,J+.004,(C?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([T,F])=>[L(T),d(F)]),g),kn(s,v,J+.01,(C?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([T,F])=>[L(T),d(F)]),x);let N=L(.92),k=L(.68);for(let T of[[N-.02,N],[k,k+.02]])Ve(n,v,J+.005,T[0]+.02-.02,T[1]+.01,d(.95),d(.09),g);Ve(n,v,J+.005,k,N,d(.095),d(.085),g),Ve(s,v,J+.01,k-.12-.46+0,k-.12,d(.36),d(.14),x);for(let T of[k+.09,N-.09-0])Gn(n,v*(J+.06),T+(T===k+.09,0),1.15,2.85,.02,5,m);for(let T of[.5,.78])n.box(at,...v>0?[1.2,1.6]:[-1.6,-1.2],T-.03,T,N,k,f("#7C7F85"));if(W)for(let T of[1.6,2.05,2.5])b(n,v,J,L(T)+0,L(T)+1.05,.2,.51,t?7:4,0);else b(n,v,J,-5.4,-2.1,.17,.48,t?16:8,1),C||b(n,v,J,-1.55,-.75,.27,.39,4,0);Ve(n,v,J+.003,-c+3.2,0,d(.972),d(.96),g)}{let v=d(0);n.box(at,-.95,.95,v-.02,v+.1,-6.6,-3.6,f("#8D9197")),n.box(at,-.9,.9,v-.02,v+.22,-1.9,0,f("#7f848b")),n.box(at,-.03,.03,v+.42,v+.47,-5.2,0,f("#4C4F55"));for(let L of[-5,-3.2,-1.4])Gn(n,0,L,v+.08,v+.43,.07,7,f("#7A3A2C"));Nn(n,.35,.4,v+.1,-6.9,.07,6,w);for(let L of[-.45,-.2])n.box(at,L-.05,L+.05,v,v+.12,-8.2,-7.7,f("#c7ccd2"))}n.box(at,-1.3,1.3,.42,Wi,-2.9,-1.7,f("#57534F")),n.box(at,-1.35,1.35,.36,Wi,-1.4,0,f("#6A6561")),D(n),We(e,[[-h,Wi,-c+.3],[h,Wi,-c+.3],[h,Wi,0],[-h,Wi,0]],[0,-1,0],u);for(let v of[e,n,s])Du(v)}else{let C=f(i.body),et=f(i.deck),j=d(.86),W=(X,v,L,J,N=.95)=>{n.box(at,X-.02,X+.02,j+N-.04,j+N,v,L,m),n.box(at,X-.015,X+.015,j+N*.5,j+N*.5+.03,v,L,m);for(let k=0;k<=J;k++){let T=Ft(v,L,k/J);n.box(at,X-.02,X+.02,j,j+N,T-.02,T+.02,m)}},V=(X,v,L,J,N,k=1)=>{let F=[[X,j],[X,Ft(j,v,.22)],[X,d(.6)],[X,d(.51)],[X,d(.36)],[X,d(.34)],[X,v-.28],[X-.084,v-.084],[X-.28,v],[0,v]].filter((z,it,Tt)=>!it||z[1]>=Tt[it-1][1]);for(let z of[1,-1])for(let it=0;it<F.length-1;it++){let Tt=F[it],st=F[it+1],It=[(st[1]-Tt[1])*z,Tt[0]-st[0],0],Rt=Math.hypot(It[0],It[1])||1;if(!(Rt<.001)&&(We(e,[[z*Tt[0],Tt[1],L],[z*st[0],st[1],L],[z*st[0],st[1],J],[z*Tt[0],Tt[1],J]],It.map(Ut=>Ut/Rt),N(1-((Tt[1]+st[1])/2-Wi)/Xr)),k))for(let[Ut,Wt]of[[L,-1],[J,1]])We(e,[[z*Tt[0],Tt[1],Ut],[z*st[0],st[1],Ut],[0,st[1],Ut],[0,Tt[1],Ut]],[0,0,Wt],N(1-((Tt[1]+st[1])/2-Wi)/Xr))}};e.box(at,-1.52,1.52,Wi-.08,j,-c,c,et);for(let X of[1,-1])Ve(n,X,1.525,-c,c,j-.05,j-.02,f("#d9dce0"));Nn(n,-1.2,1.2,.62,-1.1,.36,t?14:8,f("#4E4A48")),n.box(at,-1.2,1.2,.28,Wi-.1,-1.1,1.1,f("#4E4A48")),Nn(n,-1.2,1.2,.62,1.1,.36,t?14:8,f("#4E4A48"));for(let X of[1,-1])for(let v of[1,-1])for(let L=0;L<3;L++)n.box(at,...X>0?[1.25,1.56]:[-1.56,-1.25],.42+L*.24,.45+L*.24,v*(c-.45)-.28,v*(c-.45)+.28,m);{let X=new De;D(X),Du(X);for(let v of["p","n","c"])for(let L of X[v])n[v].push(L)}if(P){let X=z=>f(z<.34?i.body:z<.51?i.w:z<.64?i.ye:i.body),v=z=>f(z<.54?i.cab:z<.67?i.ye:i.body),L=-c+3.35,J=new De,N=new De,k=new De,T=h0(c-.12,1.5,d,f0([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);V(1.18,d(.05),L,-L,X,0),T.shell(J,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],t?18:10,v,L),We(J,[[-1.5,j,L],[1.5,j,L],[1.5,d(.03),L],[-1.5,d(.03),L]],[0,0,1],f(i.cab));for(let z of[1,-1]){let it=(st,It)=>[z*st,It],Tt=st=>-(c-st*Xr);T.sheet(N,[it(.05,.13),it(.82,.13),it(.86,.43),it(.05,.43)],.012,u),T.sheet(k,[it(.08,.15),it(.79,.15),it(.83,.41),it(.08,.41)],.022,x),T.sheet(N,[it(.3,.42),it(.33,.42),it(.5,.2),it(.48,.2)],.05,u,1,3),T.sheet(N,[it(.5,.69),it(.82,.69),it(.82,.78),it(.5,.78)],.015,u,3,2),T.sheet(r,[it(.68,.7),it(.8,.7),it(.8,.77),it(.68,.77)],.03,G,2,2),T.sheet(o,[it(.53,.7),it(.64,.7),it(.64,.77),it(.53,.77)],.03,G,2,2);for(let[st,It]of[[.4,.6],[.68,.92]])Ve(N,z,1.505,Tt(It)-.04-0,Tt(st)+.04-0,d(.44),d(.14),g),Ve(k,z,1.512,Tt(It),Tt(st),d(.42),d(.16),x)}T.sheet(N,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,u,4,2);for(let z of[-.19,.03])T.sheet(r,[[z,.57],[z+.16,.57],[z+.16,.65],[z,.65]],.03,G,2,2);for(let[z,it]of[[J,e],[N,n],[k,s]]){Du(z);for(let Tt of["p","n","c"])for(let st of z[Tt])it[Tt].push(st)}for(let z of[-1.46,1.46])W(z,L+.1,-L-.1,t?11:7);for(let z of[1,-1]){b(n,z,1.18,-L-3.6,-L-.4,.18,.72,t?16:8,1);for(let it=0;it<=6;it++){let Tt=Ft(L+.4,-L-4.1,it/6);if(Ve(n,z,1.186,Tt-.012,Tt+.012,j,d(.14),g),it<6&&t)for(let st=0;st<5;st++)Ve(n,z,1.187,Tt+.25,Tt+.95,d(.3+st*.04),d(.315+st*.04),ot(C,.55))}}let F=d(.05);for(let z of[-3.4,-1.9,3.6])Gn(n,0,z,F-.02,F+.12,.55,t?14:8,ot(C,.75),u);n.box(at,-.25,.25,F,F+.34,.3,1.2,f("#3E4046"))}else{let X=T=>f(T>=.36&&T<.6?i.band:i.body),v=-c+1.35,L=v+1.35,J=L+2.1,N=c-1.35;V(1.05,d(.1),v,L+.1,X),V(1.15,d(.07),J-.1,N,X);{let F=d(-.03),z=d(.12);for(let it of[1,-1]){for(let[Tt,st]of[[.12,.36],[.36,.6],[.6,.86]])Ve(e,it,1.5,L,J,d(st),d(Tt),X((Tt+st)/2));We(e,[[it*1.5,z,L],[it*1.5,z,J],[it*.9,F,J],[it*.9,F,L]],[it*.6,.8,0],ot(C,.75));for(let[Tt,st]of[[L+.18,L+.95],[L+1.12,L+1.9]])kn(n,it,1.5+.006,mi(Tt-.06,st+.06,2.6,3.45,.08),f("#E8E4D8")),kn(s,it,1.5+.014,mi(Tt,st,2.66,3.39,.06),x)}e.up([-.9,F,L],[.9,F,L],[.9,F,J],[-.9,F,J],ot(C,.75));for(let[it,Tt]of[[L,-1],[J,1]]){for(let[st,It]of[[.12,.36],[.36,.6],[.6,.86]])We(e,[[-1.5,d(It),it],[1.5,d(It),it],[1.5,d(st),it],[-1.5,d(st),it]],[0,0,Tt],X((st+It)/2));We(e,[[-1.5,z,it],[1.5,z,it],[.9,F,it],[-.9,F,it]],[0,0,Tt],C);for(let st of[1,-1]){let It=(Ut,Wt)=>st>0?[Ut,Wt]:[-Wt,-Ut],Rt=Tt*.012;for(let[Ut,Wt,ct,zt]of[[.03,f("#E8E4D8"),n,0],[0,x,s,Tt*.008]]){let[q,H]=It(1.1-Ut,1.42+Ut);We(ct,[[q,2.66-Ut,it+Rt+zt],[H,2.66-Ut,it+Rt+zt],[H,3.38+Ut,it+Rt+zt],[q,3.38+Ut,it+Rt+zt]],[0,0,Tt],Wt)}}}}for(let[T,F,z]of[[r,v,-1],[a,N,1]]){let it=d(.16);n.box(at,-.34,.34,it-.16,it+.16,...z<0?[F-.08,F]:[F,F+.08],u);for(let Tt of[-.16,.16])T.box(at,Tt-.11,Tt+.11,it-.11,it+.11,...z<0?[F-.1,F-.08]:[F+.08,F+.1],G)}for(let T of[-.75,.75])o.box(at,T-.08,T+.08,2,2.16,v-.04,v-.01,G);for(let T of[-1.46,1.46])W(T,J+.1,c-.1,t?9:6),W(T,-c+.1,L-.1,2);for(let T of[-c+.08,c-.08])for(let F of[[-1.46,-.45],[.45,1.46]]){n.box(at,F[0],F[1],j+.91,j+.95,T-.02,T+.02,m);for(let z of F)n.box(at,z-.02,z+.02,j,j+.95,T-.02,T+.02,m)}for(let T of[1,-1]){b(n,T,1.15,N-3,N-.4,.2,.7,t?13:7,1);for(let F=0;F<=7;F++){let z=Ft(J+.3,N-3.4,F/7);if(Ve(n,T,1.156,z-.012,z+.012,j,d(.18),g),F<7&&t&&F%2===0)for(let it=0;it<6;it++)Ve(n,T,1.157,z+.2,z+.85,d(.26+it*.045),d(.28+it*.045),ot(C,.5))}}let k=d(.07);for(let T of[N-1,N-2.5])Gn(n,0,T,k-.02,k+.1,.6,t?14:8,ot(C,.75),u);n.box(at,-.2,.2,k,k+.32,.6,1.4,f("#3E4046")),n.box(at,-.5,.5,k-.02,k+.12,-1.6,-.4,ot(C,.7))}}return{body:e,det:n,gls:s,lamp:r,tail:o,lampB:a,bg:[-c+3.75,c-3.75],elec:!O&&!P}}var ma=1.75,Fu=.54;function P_(i){let t=new De,e=S("#4A4644"),n=S("#8a847e"),s=S("#1d1b1a"),r=i?12:6;for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Ks(t,...a(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],e),Ks(t,...a(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],e),Ks(t,...a(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],e);for(let l of[-ma,0,ma])t.box(at,...a(1.02,1.22),Fu-.18,.78,l-.24,l+.24,S("#5d5854")),Nn(t,...a(1.22,1.27),Fu,l,.13,r,n,s);for(let l of[-ma/2,ma/2])for(let c=0;c<(i?4:2);c++)Gn(t,o*1.14,l,.36+c*.09,.41+c*.09,.13,r,c%2?n:s);Nn(t,...a(1.16,1.3),.86,-2.15,.12,r,S("#33302E")),Nn(t,...a(1.16,1.3),.86,2.15,.12,r,S("#33302E"))}return t.box(at,-1.04,1.04,.5,.95,-2.3,2.3,s),t}function L_(i){let t=document.createElement("canvas");t.width=1024,t.height=96;let e=t.getContext("2d");e.fillStyle="#F4F1E4",e.fillRect(0,0,1024,96),e.strokeStyle="#B4272D",e.lineWidth=8,e.strokeRect(4,4,1016,88),e.fillStyle="#1B2A52",e.font="700 56px 'IBM Plex Sans',sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i.toUpperCase(),512,51,960);let n=new ta(t);return n.colorSpace=Ai,n.anisotropy=8,n}var bc=(()=>{let i=(1+Math.sqrt(5))/2;return{v:[[-1,i,0],[1,i,0],[-1,-i,0],[1,-i,0],[0,-1,i],[0,1,i],[0,-1,-i],[0,1,-i],[i,0,-1],[i,0,1],[-i,0,-1],[-i,0,1]].map(e=>{let n=Math.hypot(...e);return e.map(s=>s/n)}),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})();function vi(i,t,e,n,s,r,o,a){let l=bc.v.map(c=>{let h=.82+a()*.34;return[t+c[0]*s*h,e+c[1]*r*h,n+c[2]*s*h]});for(let[c,h,d]of bc.f)i.tri(l[c],l[h],l[d],ot(o,.82+(bc.v[c][1]+bc.v[h][1]+bc.v[d][1])/3*.26))}function di(i,t,e,n,s,r,o,a,l=0,c=0){for(let d=0;d<5;d++){let f=d/5*6.2832,u=(d+1)/5*6.2832;i.quad([t+Math.cos(u)*r,e,n+Math.sin(u)*r],[t+Math.cos(f)*r,e,n+Math.sin(f)*r],[t+l+Math.cos(f)*o,e+s,n+c+Math.sin(f)*o],[t+l+Math.cos(u)*o,e+s,n+c+Math.sin(u)*o],a)}}var un=(i,t)=>i[t()*i.length|0];function u0(i,t,e,n,s,r,o,a){let l=ot(S(un(s.lf,o)),.85+o()*.35);if(r){let d=6.5+o()*5,f=(o()-.5)*2.6,u=(o()-.5)*2.6,p=a?6:8,x=o()*6,m=[t+f,e+d,n+u];di(i,t,e,n,d,.2,.13,S("#8a7355"),f,u);for(let g=0;g<p;g++){let w=x+g/p*6.2832,O=Math.cos(w),P=Math.sin(w),G=2.6+o()*.9,D=[m[0]+O*G*.55,m[1]+.55,m[2]+P*G*.55],b=[m[0]+O*G,m[1]-.9-o()*.6,m[2]+P*G],C=.42,et=[D[0]-P*C,D[1]-.16,D[2]+O*C],j=[D[0]+P*C,D[1]-.16,D[2]-O*C],W=ot(l,.6);i.tri(m,et,D,l),i.tri(m,D,j,l),i.tri(et,b,D,l),i.tri(D,b,j,l),i.tri(m,D,et,W),i.tri(m,j,D,W),i.tri(et,D,b,W),i.tri(D,j,b,W)}return}if(s.pine||s.pop){let d=o();if(d<s.pine){let f=8+o()*9,u=f*.2,p=ot(S(s.lf[o()<.5?0:1]),.8+o()*.35),x=a?5:7;di(i,t,e,n,f*.25,.25,.2,S("#5a4433"));for(let m=0;m<3;m++){let g=e+f*(.16+m*.25),w=g+f*.36,O=u*(1-m*.26);for(let P=0;P<x;P++){let G=P/x*6.2832,D=(P+1)/x*6.2832;i.tri([t+Math.cos(D)*O,g,n+Math.sin(D)*O],[t+Math.cos(G)*O,g,n+Math.sin(G)*O],[t,w,n],ot(p,1+m*.1))}}return}if(d<s.pine+s.pop){let f=10+o()*7;di(i,t,e,n,f*.4,.2,.14,S("#8d8573")),vi(i,t,e+f*.55,n,f*.1,f*.46,ot(S(s.lf[s.lf.length-1]),.9+o()*.25),o);return}}let c=.75+o()*.75,h=2.2*c;di(i,t,e,n,h+.6,.22*c,.15*c,S("#6b5138")),vi(i,t,e+h+1.5*c,n,2.3*c,1.9*c,l,o),a||vi(i,t+(o()-.5)*2.2*c,e+h+2.5*c,n+(o()-.5)*2.2*c,1.5*c,1.3*c,ot(l,1.12),o)}var D_=(i,t,e,n,s,r)=>vi(i,t,e+.35,n,.9+r()*.8,.7+r()*.4,ot(S(un(s.lf,r)),.9),r),y0=["#efe6d2","#e8d3b4","#d9e2e0","#e9c9b4","#f2efe6","#cfd9c4","#e6dcc0"],N_=["#a6492f","#8f3f2c","#b55a38","#7d7468","#9a4a35"],U_=["#d8d2c6","#c9cfd6","#e2d5c0","#b9c2cc","#dcc9b6","#cfc7bd","#a9b4c0"];function Js(i,t,e,n,s,r,o,a,l){let c=[l,.8*l,.5*l],h=(d,f)=>ce(t,e,d,f);n>0?i.quad(h(s,a),h(s,o),h(r,o),h(r,a),c):i.quad(h(s,o),h(s,a),h(r,a),h(r,o),c)}function F_(i,t,e,n){let s=5+n()*3.5,r=6+n()*4,o=3+n()*.8,a=n()<.3,l=a?o*1.9:o,c=S(un(y0,n));i.box(e,-s/2,s/2,-1.5,l,-r/2,r/2,c),n()<.7?i.gable(e,-s/2-.5,s/2+.5,l,1.5+n()*.9,-r/2-.5,r/2+.5,S(un(N_,n)),c):(i.box(e,-s/2-.2,s/2+.2,l,l+.35,-r/2-.2,r/2+.2,ot(c,.86)),i.box(e,-s/2+.4,-s/2+1.7,l+.35,l+1.5,-.7,.7,S("#23272d")));for(let h=0;h<(a?2:1);h++)for(let d of[1,-1])for(let f of[-r*.27,r*.2])n()<.72&&Js(t,e,d*(s/2+.03),d,h*o*.95+1,h*o*.95+2.1,f,f+1.1,1)}function O_(i,t,e,n){let s=11+n()*9,r=13+n()*13,o=3+(n()*n()*18|0),a=o*3.1,l=S(un(U_,n));i.box(e,-s/2,s/2,-2,a,-r/2,r/2,l,ot(l,.8)),i.box(e,-s/2-.25,s/2+.25,a,a+.7,-r/2-.25,r/2+.25,ot(l,.88)),i.box(e,-1.8,1.8,a+.7,a+3,-2,2,ot(l,.92)),n()<.4&&i.box(e,-s/2-.4,s/2+.4,0,3,-r/2-.4,r/2+.4,S(un(["#b5553a","#2f6f8f","#8a6a2f","#5d7a45"],n)));let c=Math.max(3,r/3.4|0),h=Math.max(2,s/3.6|0),d=()=>n()<.62?1:.22;for(let f=0;f<o;f++){let u=f*3.1+1;for(let p of[1,-1])for(let x=0;x<c;x++)if(n()<.78){let m=-r/2+(x+.22)*r/c;Js(t,e,p*(s/2+.04),p,u,u+1.35,m,m+r/c*.56,d())}for(let p=0;p<h;p++)if(n()<.75){let x=-s/2+(p+.22)*s/h,m=x+s/h*.56,g=d(),w=[g,.8*g,.5*g],O=r/2+.04;t.quad(ce(e,x,u,O),ce(e,m,u,O),ce(e,m,u+1.35,O),ce(e,x,u+1.35,O),w),t.quad(ce(e,m,u,-O),ce(e,x,u,-O),ce(e,x,u+1.35,-O),ce(e,m,u+1.35,-O),w)}}}var xo=(i,t,e,n,s,r,o,a,l)=>{for(let c=0;c<a;c++){let h=c/a*6.2832,d=(c+1)/a*6.2832;i.tri(ce(t,e+Math.cos(d)*s,r,n+Math.sin(d)*s),ce(t,e+Math.cos(h)*s,r,n+Math.sin(h)*s),ce(t,e,o,n),l)}},B_=(i,t,e,n,s,r)=>{let o=(x,m,g)=>[t.x+t.rx*x-t.rz*g,t.y+m,t.z+t.rz*x+t.rx*g],a=o(-e,-1,s),l=o(e,-1,s),c=o(e,n,s),h=o(-e,n,s),d=o(-e,-1,-s),f=o(e,-1,-s),u=o(e,n,-s),p=o(-e,n,-s);i.quad(a,l,c,h,r),i.quad(f,d,p,u,r),i.quad(l,f,u,c,r),i.quad(d,a,h,p,r),i.up(h,c,u,p,ot(r,1.1))},k_=new Set(["mangrove","flamingo","salt"]),yo=(i,t,e,n)=>{let s=ce(i,t,e,n);return{...i,x:s[0],y:s[1],z:s[2]}},js={strawrow(i,t,e){for(let n=0;n<5;n++){let s=n*1.7-3.4;i.box(t,s-.45,s+.45,-.5,.22,-12,12,S("#7a4e34"));for(let r=-11.5;r<12;r+=1.15){i.box(t,s-.34,s+.34,.2,.58,r-.4,r+.4,ot(S("#3f8a3a"),.85+e()*.3));for(let o=0;o<2;o++){let a=e()<.5?-.4:.4,l=r+(e()-.5)*.7;i.box(t,s+a-.09,s+a+.09,.28,.5,l-.09,l+.09,S("#e02b3a"))}}}xs(i,yo(t,.85*(e()<.5?1:-1),0,(e()-.5)*18),e)},poly(i,t,e){for(let n=0;n<3;n++){let s=n*6.4-6.4;for(let r=0;r<8;r++){let o=r/8*Math.PI,a=(r+1)/8*Math.PI,l=s-Math.cos(o)*3.1,c=s-Math.cos(a)*3.1,h=.8+Math.sin(o)*2.7,d=.8+Math.sin(a)*2.7,f=ot(S("#eef4f4"),r%2?.94:1);i.quad(ce(t,l,h,11),ce(t,c,d,11),ce(t,c,d,-11),ce(t,l,h,-11),f);for(let u of[11,-11]){let p=ce(t,s,.6,u),x=ce(t,l,h,u),m=ce(t,c,d,u);u>0?i.tri(p,m,x,ot(f,.88)):i.tri(p,x,m,ot(f,.88))}}i.box(t,s-3.1,s+3.1,-.6,.8,-11,11,S("#dfe8e8"))}},stall(i,t,e){i.box(t,-2.6,2.6,-.4,1,-.8,.8,S("#a8764a"));for(let n of[-2.5,2.5])for(let s of[-1.4,1.4])i.box(t,n-.06,n+.06,-.4,2.6,s-.06,s+.06,S("#6a4a2e"));for(let n=0;n<6;n++)i.box(t,n-3,n-2,2.6,2.75,-1.7,1.7,S(n%2?"#f6f2ea":"#e02b3a"));for(let n=0;n<12;n++){let s=-2.3+n*.42;i.box(t,s-.15,s+.15,1,1.24,-.4,.4,S("#e02b3a"))}xs(i,yo(t,0,0,-1.3),e),xs(i,yo(t,1.2,0,1.6),e)},flowers(i,t,e){let n=["#b85ac8","#f4c63a","#f6f2f8","#e86aa0"],s=n[e()*4|0];for(let r=0;r<46;r++){let o=e()*6.28,a=Math.sqrt(e())*11,l=Math.cos(o)*a,c=Math.sin(o)*a,h=.2+e()*.3;i.box(t,l-h,l+h,-.5,.18+e()*.2,c-h,c+h,S(e()<.7?s:n[e()*4|0]))}},wada(i,t,e){let n=S("#6e675a"),s=S("#8a5a34");i.box(t,-5,5,-1,6,-15,15,n),i.box(t,-4.6,4.6,6,10,-13,13,s);for(let r=0;r<9;r++){let o=r*2.8-11.2;for(let a of[-4.65,4.65])i.box(t,a-.06,a+.06,6.9,9.2,o-.8,o+.8,S("#2e2018"))}i.gable(t,-6,6,10,3,-14.5,14.5,S("#a3482c"),s);for(let r of[-5.05,5.05])i.box(t,r-.06,r+.06,-1,4,-1.9,1.9,S("#241a12")),i.box(t,r-.06,r+.06,4,5,-1.1,1.1,S("#241a12"));for(let r of[-15,15])di(i,...ce(t,5,-1,r),9.5,2.6,2.1,n);i.box(t,-.08,.08,13,20,-.08,.08,S("#4a3a2a")),i.box(t,-.03,.03,17.6,19.8,.08,3.4,S("#f26a1b"))},buruj(i,t,e){let n=S("#6e675a");di(i,...ce(t,0,-2,0),10,5,4.1,n),i.box(t,-2.8,2.8,7.8,8.05,-2.8,2.8,ot(n,1.1));for(let s=0;s<10;s++){let r=s*.6283;i.box(yo(t,Math.cos(r)*3.8,0,Math.sin(r)*3.8),-.55,.55,7.7,9.2,-.55,.55,ot(n,.9+e()*.2))}i.box(t,-1.7,1.7,-2,5,-18,-4,ot(n,.95)),i.box(t,-1.7,1.7,-2,5,4,18,ot(n,.95));for(let s=-17;s<18;s+=2)Math.abs(s)>4&&i.box(t,-1.7,-1.1,5,6.1,s-.6,s+.6,n);i.box(t,-.35,.35,8.3,8.95,-.5,4.6,S("#24262a")),i.box(t,-.07,.07,8,15,-.07,.07,S("#4a3a2a")),i.box(t,-.03,.03,12.7,14.8,.07,2.9,S("#f26a1b"))},chhatri(i,t,e){let n=S("#e0bc92");i.box(t,-3,3,-1,.8,-3,3,ot(n,.9));for(let r=0;r<8;r++){let o=r*.785,a=Math.cos(o)*2.3,l=Math.sin(o)*2.3;i.box(t,a-.16,a+.16,.8,4,l-.16,l+.16,n)}i.box(t,-2.9,2.9,4,4.4,-2.9,2.9,ot(n,1.06));let s=ce(t,0,4.5,0);vi(i,...s,2.3,2.1,S("#f2e2c6"),()=>.5),i.box(t,-.07,.07,6.4,7.6,-.07,.07,S("#d8a52e"))},palace(i,t,e){let n=S(un(["#e6a883","#f2e6d0","#e6c49a"],e)),s=ot(n,.72);i.box(t,-8,8,-2,9,-30,30,n),i.box(t,-6,6,9,15,-21,21,ot(n,1.05)),i.box(t,-4,4,15,20,-9,9,n);for(let[r,o,a,l]of[[8.04,1,14,4],[6.04,10,10,13],[-8.04,1,14,4],[-6.04,10,10,13]])for(let c=0;c<a;c++){let h=(c-(a-1)/2)*4.1;i.box(t,r-.06,r+.06,o,l,h-1.05,h+1.05,s),i.box(t,r-.06,r+.06,l,l+.7,h-.6,h+.6,s)}for(let[r,o,a,l]of[[-7,9,-29,2],[7,9,-29,2],[-7,9,29,2],[7,9,29,2],[5,15,-20,1.7],[5,15,20,1.7],[-5,15,-20,1.7],[-5,15,20,1.7],[0,20,0,3.4]]){for(let h of[-.7,.7])for(let d of[-.7,.7])i.box(t,r+l*h-.2,r+l*h+.2,o,o+2.6,a+l*d-.2,a+l*d+.2,n);i.box(t,r-l,r+l,o+2.6,o+3,a-l,a+l,ot(n,1.08));let c=ce(t,r,o+3.1,a);vi(i,...c,l*.95,l*.9,S("#f6ead4"),()=>.5),i.box(t,r-.07,r+.07,o+3+l*.8,o+4.2+l*.9,a-.07,a+.07,S("#d8a52e"))}},lakepalace(i,t,e){i.box(t,-14,14,-4,1.4,-36,36,S("#d8c6a8")),js.palace(i,yo(t,0,3,0),()=>.5);for(let n=0;n<10;n++){let s=n*7-31.5,r=ce(t,n%2?11:-11,1.4,s);di(i,...r,2.4,.25,.2,S("#6b5138")),vi(i,r[0],r[1]+3.4,r[2],1.7,1.6,S("#4f8a44"),e)}},bamboo(i,t,e){for(let n=0;n<16;n++){let s=e()*6.28,r=6+e()*5,o=.5+e()*1.6,a=ot(S(e()<.5?"#8fa84a":"#6e8e3a"),.85+e()*.3),l=Math.cos(s)*.7,c=Math.sin(s)*.7,h=l+Math.cos(s)*o,d=c+Math.sin(s)*o,f=.09,u=ce(t,l-f,-.5,c),p=ce(t,l+f,-.5,c),x=ce(t,h+f,r,d),m=ce(t,h-f,r,d);i.quad(u,p,x,m,a),i.quad(p,u,m,x,a);let g=ce(t,h,r*.86,d);vi(i,...g,.95,.8,ot(a,.9),e)}},chital(i,t,e){for(let n=0;n<6;n++){let s=yo(t,(e()-.5)*13,0,(e()-.5)*13);s.y+=.02;let r=S("#b5703a");i.box(s,-.22,.22,.75,1.2,-.6,.6,r);for(let o of[-.15,.15])for(let a of[-.5,.5])i.box(s,o-.05,o+.05,-.3,.78,a-.05,a+.05,ot(r,.8));i.box(s,-.1,.1,1.05,1.75,.5,.72,r),i.box(s,-.11,.11,1.65,1.9,.6,1.05,r);for(let o of[-.4,-.1,.2])i.box(s,-.235,.235,.98,1.06,o,o+.08,S("#f6ecdc"));if(e()<.5)for(let o of[-.1,.1])i.box(s,o*2-.02,o*2+.02,1.9,2.6,.55,.6,S("#6a4a2e")),i.box(s,o*3-.02,o*3+.02,2.25,2.6,.6,.8,S("#6a4a2e"))}},tigers(i,t,e){let n=S("#e8862a"),s=S("#221a14"),r=S("#f8eedc");i.box(t,-.3,.3,.6,1.2,-1,1,n),i.box(t,-.26,.26,.52,.62,-.9,.9,r);for(let o of[-.2,.2])for(let a of[-.8,.8])i.box(t,o-.1,o+.1,-.3,.65,a-.12,a+.12,n);for(let o=0;o<7;o++)i.box(t,-.315,.315,.72,1.215,-.85+o*.28,-.77+o*.28,s);i.box(t,-.27,.27,.85,1.38,1,1.5,n),i.box(t,-.16,.16,.87,1.07,1.5,1.66,r);for(let o of[-.2,.2])i.box(t,o-.07,o+.07,1.36,1.5,1.1,1.2,s);i.box(t,-.05,.05,1,1.1,-1.8,-1,n),i.box(t,-.05,.05,1.05,1.5,-1.9,-1.78,s)},safari(i,t,e){let n=S("#5a7040"),s=S("#1e2022");i.box(t,-.85,.85,.5,1.15,-2.1,2.1,n),i.box(t,-.8,.8,1.15,1.25,.9,2.05,ot(n,1.1)),i.box(t,-.8,.8,1.15,1.7,.8,.86,S("#9ab0b8"));for(let r of[-.8,.8])for(let o of[-1.3,1.35])i.box(t,r-.14,r+.14,0,.75,o-.37,o+.37,s);for(let r=0;r<3;r++)for(let o of[-.4,.4]){let a=.2-r*.85,l=1+r*.18;i.box(t,o-.22,o+.22,l,l+.65,a-.16,a+.16,S(un(["#c8b48a","#8a9a6a","#d8d0c0","#b8684a"],e))),i.box(t,o-.12,o+.12,l+.67,l+.95,a-.12,a+.12,S("#8a5a3a"))}},fboat(i,t,e){let n=S(un(["#2f6ea8","#c0392b","#2e8c5a","#e0a63a"],e)),s=S("#f4e9cf"),r=(l,c,h)=>ce(t,l,c,h),o=[[.1,.5,-4.6],[1.05,.1,-2],[1.1,0,1.6],[.5,.2,3.4]],a=[1.5,1.15,1.1,1.25];for(let l of[1,-1])for(let c=0;c<3;c++){let h=r(l*o[c][0],a[c],o[c][2]),d=r(l*o[c+1][0],a[c+1],o[c+1][2]),f=r(l*o[c+1][0]*.45,o[c+1][1],o[c+1][2]),u=r(l*o[c][0]*.45,o[c][1],o[c][2]);i.quad(h,d,f,u,n),i.quad(u,f,d,h,n)}i.up(r(-.9,.85,-2),r(.9,.85,-2),r(.9,.85,2.4),r(-.9,.85,2.4),s),i.box(t,-.5,.5,.2,1.2,3.1,3.5,n),i.box(t,-.06,.06,.6,4.4,-.2,-.08,S("#6a4a2e")),i.box(t,.06,1.2,3.6,4.3,-.17,-.12,S("#ef6c2a"))},trawler(i,t,e){let n=S(un(["#2f6ea8","#b8433a","#2e8c5a"],e));i.box(t,-2.1,2.1,-1,1.3,-6,6,n),i.gable(t,-2.1,2.1,1.3,.7,-7.6,-6,n,n),i.box(t,-2.2,2.2,1.3,1.6,-6.2,6.1,S("#f4c63a")),i.box(t,-1.4,1.4,1.6,4.1,1.6,4.8,S("#f2efe6")),i.box(t,-1.45,1.45,2.8,3.5,1.5,4.9,S("#2b3a48")),i.box(t,-1.7,1.7,4.1,4.35,1.2,5.2,n),i.box(t,-.1,.1,1.6,8.5,-1.2,-1,S("#6a4a2e")),i.box(t,.1,1.9,7.4,8.4,-1.15,-1.07,S("#ef6c2a"))},seafort(i,t,e){let n=S("#6e6658"),s=16;for(let r=0;r<s;r++){let o=r/s*6.2832,a=(r+1)/s*6.2832,l=Math.cos(o)*62,c=Math.sin(o)*38,h=Math.cos(a)*62,d=Math.sin(a)*38,f=11,u=ot(n,.88+e()*.2);i.quad(ce(t,h,-4,d),ce(t,l,-4,c),ce(t,l,f,c),ce(t,h,f,d),u),i.quad(ce(t,l,-4,c),ce(t,h,-4,d),ce(t,h,f,d),ce(t,l,f,c),ot(u,.8)),di(i,...ce(t,l,-4,c),17,5.4,4.8,ot(n,.95)),i.up(ce(t,0,9,0),ce(t,l,9,c),ce(t,h,9,d),ce(t,0,9,0),S("#8e9a58"))}i.box(t,-9,4,9,15,-6,5,S("#8a8070"));for(let r=0;r<7;r++){let o=ce(t,(e()-.5)*70,9,(e()-.5)*38);di(i,...o,5,.3,.2,S("#6b5138")),vi(i,o[0],o[1]+6,o[2],2.6,2.2,S("#3f7d3a"),e)}i.box(t,-.2,.2,9,30,-.2,.2,S("#4a4038")),i.box(t,.2,7,24.6,29.6,-.06,.06,S("#ff7a1a"))},mangorow(i,t,e){for(let n=0;n<2;n++)for(let s=0;s<4;s++){let r=ce(t,n*8.5-4+e(),-.3,s*8-12+e()),o=ot(S("#34703a"),.85+e()*.3);di(i,...r,2.4,.34,.24,S("#5f4a36")),vi(i,r[0],r[1]+4,r[2],3.1,2.4,o,e);for(let a=0;a<9;a++){let l=e()*6.28,c=r[1]+2.4+e()*2.2,h=2.75,d=S(e()<.7?"#f6b52c":"#e8842a"),f=r[0]+Math.cos(l)*h,u=r[2]+Math.sin(l)*h;i.box({x:f,y:c,z:u,rx:1,rz:0},-.17,.17,0,.42,-.17,.17,d)}}},crates(i,t,e){for(let n=0;n<9;n++){let s=n%3*1.25-1.8,r=n<6?0:.62,o=(n<6?n/3|0:.5)*1-.5;i.box(t,s,s+1.1,r,r+.55,o,o+.85,S("#b98a52")),i.box(t,s+.08,s+1.02,r+.5,r+.63,o+.08,o+.77,S("#f6b52c"))}},deepmala(i,t,e){let n=S("#57524e");i.box(t,-2.4,2.4,-1,1.2,-2.4,2.4,ot(n,1.2)),di(i,...ce(t,0,1.2,0),12,1.5,.7,n);for(let s=0;s<6;s++)for(let r=0;r<8;r++){let o=r*.785,a=1.75-s*.14,l=Math.cos(o)*a,c=Math.sin(o)*a;i.box(t,l-.16,l+.16,2.6+s*1.75,2.85+s*1.75,c-.16,c+.16,S("#c9a45a"))}i.box(t,-.9,.9,13.2,13.7,-.9,.9,ot(n,1.2))},ghats(i,t,e){let n=S("#b5aca0");for(let s=0;s<8;s++)i.box(t,-9+s*1.15,9,-5,-2.6+s*.42,-19,19,ot(n,.8+s*.035));for(let s of[-15,15])i.box(t,-3,1,.4,4.4,s-2,s+2,S("#e9dcc0")),xo(i,t,-1,s,2.5,4.4,9.4,8,S("#e88a3c"));for(let s=0;s<14;s++){let r=e()*7|0,o=-8.4+r*1.15,a=-2.6+r*.42,l=(e()-.5)*32;i.box(t,o-.18,o+.18,a,a+1.3,l-.22,l+.22,S(un(["#c8322e","#f2a81e","#f4f0e6","#2e7aae","#7a3a8a"],e))),i.box(t,o-.12,o+.12,a+1.32,a+1.6,l-.12,l+.12,S("#8a5a3a"))}for(let s of[-8,0,8])i.box(t,-9.6,-9.5,-3,3.2,s,s+.1,S("#6a4a2e")),i.box(t,-9.57,-9.53,2.3,3.2,s+.1,s+1.7,S("#f26a1b"))},cave(i,t,e){let n=S("#6a6656"),s=S("#1d1a15"),r=S("#a39a7e"),o=46,a=24;i.box(t,-16,10,-12,a,-o,o,n,S("#8e8a56")),i.box(t,-16,11.5,7.5,9,-o-2,o+2,ot(n,.8)),i.box(t,-18,7,a,a+9,-o*.7,o*.8,ot(n,1.1),S("#8e944e"));for(let l=0;l<5;l++){let c=(l-2)*17,h=l===2,d=h?7.4:5.4,f=h?13:6.6;if(i.box(t,10,10.1,0,f,c-d,c+d,s),h)for(let u=0;u<6;u++){let p=d*(1-u*u/30);i.box(t,10,10.14,f+u*.8,f+u*.8+.8,c-p*.8,c+p*.8,s)}for(let u=0;u<5;u++){let p=c-d+.6+u*(d*2-1.2)/4;i.box(t,10.1,11.6,0,f,p-.55,p+.55,r),i.box(t,10.1,11.9,f-.9,f,p-.95,p+.95,ot(r,.9))}i.box(t,10,12.2,f,f+1,c-d-.8,c+d+.8,ot(r,.95)),i.box(t,10,13.4,-1.5,0,c-d-1,c+d+1,ot(r,.8))}},mangrove(i,t,e){let n=ot(S(un(["#3f6e42","#4d7c48","#356238"],e)),.85+e()*.3),s=-.35;for(let r=0;r<5;r++){let o=r*1.257,a=Math.cos(o),l=Math.sin(o),c=ce(t,a*1.1,s-.3,l*1.1),h=ce(t,a*.2,1,l*.2);i.tri(c,[h[0]+.1,h[1],h[2]],[h[0]-.1,h[1],h[2]],S("#5d4a36")),i.tri(c,[h[0]-.1,h[1],h[2]],[h[0]+.1,h[1],h[2]],S("#5d4a36"))}vi(i,t.x,t.y+1.7,t.z,1.9+e(),1.2+e()*.5,n,e)},salt(i,t,e){for(let n=0;n<5;n++)xo(i,t,n%2*3.4-1.7,n*2.6-5,1.5+e()*.5,-.2,1.5+e()*.5,8,ot(S("#f2f4f3"),.92+e()*.08));i.box(t,-5,5,-.6,.05,-8,-7.6,S("#8d7d64")),i.box(t,-5,5,-.6,.05,7.6,8,S("#8d7d64"))},flamingo(i,t,e){for(let n=0;n<9;n++){let s=(e()-.5)*11,r=(e()-.5)*11,o=ot(S("#f3a1b0"),.9+e()*.15),a=e()<.5,l=S("#d9657c");i.box(t,s-.03,s+.03,-.4,.7,r-.06,r,l),i.box(t,s-.03,s+.03,-.4,.7,r+.1,r+.16,l),i.box(t,s-.16,s+.16,.65,1,r-.3,r+.32,o),i.box(t,s-.04,s+.04,a?.15:.95,a?.95:1.5,r-.42,r-.34,o),i.box(t,s-.05,s+.05,a?.1:1.42,a?.2:1.54,r-.6,r-.34,o)}},pylon(i,t,e){let n=S("#8b949c");for(let s of[-2.4,2.4])for(let r of[-2.4,2.4])for(let a=0;a<7;a++){let l=1-a/7*.86;i.box(t,s*l-.11,s*l+.11,a*4.2-1,a*4.2+3.5,r*l-.11,r*l+.11,n)}for(let s=1;s<7;s++){let r=2.4*(1-s/7*.86);for(let o of[-r,r])i.box(t,-r,r,s*4.2-.1,s*4.2+.1,o-.05,o+.05,n);for(let o of[-r,r])i.box(t,o-.05,o+.05,s*4.2-.1,s*4.2+.1,-r,r,n)}for(let s of[20,24,28])i.box(t,-5+(s-20)*.2,5-(s-20)*.2,s,s+.25,-.2,.2,n)},buffalo(i,t,e){js.cow(i,t,e,"#33302f")},paddy(i,t,e){for(let n=0;n<4;n++){let s=.05+n*.35,r=n*4.6-9,o=ot(S("#7ccc54"),.9+e()*.2);i.box(t,r,r+4.4,s-2,s,-9,9,o),i.box(t,r-.25,r+.1,s-2,s+.2,-9,9,S("#5c7a3a"));for(let a=0;a<16;a++){let l=r+.5+e()*3.6,c=(e()-.5)*17;i.box(t,l-.1,l+.1,s,s+.45,c-.5,c+.5,ot(o,1.12))}}},fort(i,t,e){let n=S("#5f5a50"),s=26+e()*16,r=44,o=34,a=S("#8f8a58"),l=S("#6b6656"),c=(p,x,m)=>[[-p,m,-x*.5],[-p*.5,m,-x],[p*.5,m,-x],[p,m,-x*.5],[p,m,x*.5],[p*.5,m,x],[-p*.5,m,x],[-p,m,x*.5]].map(g=>ce(t,...g)),h=c(r*2.3,o*2.6,-14).map(p=>t.gy?[p[0],t.gy(p)-3,p[2]]:p),d=c(r*1.2,o*1.2,s*.62),f=c(r,o,s);for(let p=0;p<8;p++){let x=(p+1)%8;i.quad(h[x],h[p],d[p],d[x],ot(a,.9+e()*.14)),i.quad(d[x],d[p],f[p],f[x],ot(l,.86+e()*.2))}for(let p=1;p<7;p++)i.up(f[0],f[p],f[p+1],f[0],ot(a,1.06));for(let p=0;p<8;p++){let x=(p+1)%8,m=f[p],g=f[x],w=Math.max(2,Math.round(Math.hypot(g[0]-m[0],g[2]-m[2])/3));for(let O=0;O<w;O++){let P=(O+.5)/w,G=Ft(m[0],g[0],P),D=Ft(m[2],g[2],P),b={x:G,y:m[1],z:D,rx:(g[0]-m[0])/Math.hypot(g[0]-m[0],g[2]-m[2]),rz:(g[2]-m[2])/Math.hypot(g[0]-m[0],g[2]-m[2]),c:t.c},C=Math.hypot(g[0]-m[0],g[2]-m[2])/w/2;B_(i,b,C,3.4+O%2*.9,.7,ot(n,.9+e()*.2))}di(i,m[0],m[1]-3,m[2],9,3.4,2.9,ot(n,.95))}i.box(t,-.15,.15,s,s+13,-.15,.15,S("#4a4038"));let u=S("#ff7a1a");for(let p of[0,.05])i.quad(ce(t,.1,s+12.8,p),ce(t,.1,s+8.4,p),ce(t,5.4,s+9,p),ce(t,5.4,s+12.2,p),u,[0,1,0]);i.quad(ce(t,5.4,s+12.2,0),ce(t,5.4,s+9,0),ce(t,.1,s+8.4,0),ce(t,.1,s+12.8,0),u,[0,1,0]),i.box(t,8,14,s,s+4,-3,3,S("#8a8070")),i.gable(t,7.6,14.4,s+4,2,-3.4,3.4,S("#7a4a34"),S("#8a8070"))},sheep(i,t,e){for(let s=0;s<14;s++){let r=(e()-.5)*9,o=(e()-.5)*12,a=e()<.2?S("#4a4038"):ot(S("#ece4d4"),.88+e()*.14);i.box(t,r-.2,r+.2,.3,.8,o-.45,o+.4,a),i.box(t,r-.1,r+.1,.55,.95,o-.7,o-.45,ot(a,.8));for(let l of[-.13,.13])for(let c of[-.32,.28])i.box(t,r+l-.04,r+l+.04,-.1,.32,o+c-.04,o+c+.04,ot(a,.6))}let n=5.6;i.box(t,n-.22,n+.22,0,1.4,-.15,.15,S("#f2ede0")),i.box(t,n-.12,n+.12,1.42,1.66,-.12,.12,S("#8a5a3a")),i.box(t,n-.2,n+.2,1.62,1.84,-.2,.2,S("#c8322e")),i.box(t,n+.36,n+.41,0,1.9,-.02,.03,S("#6a5138"))},cane(i,t,e){let n=5+e()*3,s=8+e()*5,r=2.5+e()*.7;i.box(t,-n,n,-1.2,r*.55,-s,s,ot(S("#5f8f36"),.8));for(let o=-n;o<=n;o+=.95)for(let a=-s;a<=s;a+=1.25){let l=o+(e()-.5)*.5,c=a+(e()-.5)*.6,h=r+e()*.8,d=e()*3.14,f=Math.cos(d)*.55,u=Math.sin(d)*.55,p=ot(S("#7cb046"),.78+e()*.4),x=ce(t,l,h,c),m=ce(t,l+f,r*.5,c+u),g=ce(t,l-f,r*.5,c-u);i.tri(m,x,g,p,[0,1,0]),i.tri(g,x,m,p,[0,1,0]),e()<.22&&i.box(t,l-.07,l+.07,h-.1,h+.7,c-.07,c+.07,S("#e2d8c2"))}},mill(i,t,e){let n=S("#c4c9cc");i.box(t,-10,10,-1,9,-26,10,n);for(let s=0;s<3;s++)i.gable(t,-10.5,10.5,9,3.4,-26+s*12,-14.4+s*12,S("#7a8894"),n);i.box(t,-6,6,-1,14,10,20,ot(n,.9)),di(i,...ce(t,0,-1,26),44,2.1,1.3,S("#b0654a")),di(i,...ce(t,0,36,26),3,1.62,1.5,S("#f0ece2"));for(let s=0;s<5;s++)vi(i,...ce(t,2+s*4,46+s*3.2,26+s*2),2.2+s*1.1,1.6+s*.7,S("#e2e4e4"),e);for(let s=0;s<3;s++)i.box(t,13,16,.6,2.8,-20+s*8,-14.6+s*8,S("#7a9a48")),i.box(t,13.2,15.8,-.2,.6,-20+s*8,-14.6+s*8,S("#3a3f45"))},banana(i,t,e){for(let n=0;n<7;n++){let s=n%3*2.6-2.6+e(),r=(n/3|0)*2.8-2.8+e(),o=1.7+e()*.9,a=ce(t,s,o,r);di(i,...ce(t,s,-.2,r),o,.17,.13,S("#86935a"));for(let l=0;l<6;l++){let c=l*1.05+e(),h=Math.cos(c),d=Math.sin(c),f=ot(S("#62a84a"),.85+e()*.3),u=[a[0]+h*1.1,a[1]+.9,a[2]+d*1.1],p=[a[0]+h*2.1,a[1]+.1,a[2]+d*2.1],x=[u[0]-d*.35,u[1],u[2]+h*.35],m=[u[0]+d*.35,u[1],u[2]-h*.35];for(let g of[[a,x,m],[a,m,x],[x,p,m],[m,p,x]])i.tri(...g,f,[0,1,0])}}},bullock(i,t,e){for(let s of[-.75,.75]){let r=ce(t,s,0,-2.6);js.cow(i,{...t,x:r[0],y:r[1],z:r[2]},e,"#ece6da")}let n=S("#8a6238");i.box(t,-.9,.9,.95,1.1,-.6,2.2,n),i.box(t,-.95,-.88,1.1,1.7,-.6,2.2,n),i.box(t,.88,.95,1.1,1.7,-.6,2.2,n),i.box(t,-.06,.06,.95,1.06,-3,-.5,n),i.box(t,-.85,.85,1.1,2.2,-.4,2.1,S("#9ab45a"));for(let s of[-1.05,1.05])for(let r=0;r<8;r++){let o=r*.785,a=ce(t,s,.8+Math.sin(o)*.75,.8+Math.cos(o)*.75),l=ce(t,s,.8+Math.sin(o+.785)*.75,.8+Math.cos(o+.785)*.75),c=ce(t,s,.8,.8);i.tri(a,l,c,n),i.tri(l,a,c,n)}},vine(i,t,e){let s=8+e()*5;for(let r=0;r<4;r++){let o=r*2.7-4;for(let a=-s;a<=s;a+=3.2)i.box(t,o-.06,o+.06,-.4,1.9,a-.06,a+.06,S("#8a7458"));for(let a=-s;a<s;a+=1.5){let l=1.72+e()*.2,c=ot(S("#5d9440"),.82+e()*.36);i.box(t,o-.85,o+.85,l-.25-e()*.35,l+.16,a,a+1.56,c,ot(c,1.1)),e()<.6&&i.box(t,o+(e()-.5)*.9-.1,o+(e()-.5)*.2+.22,1.05,1.45,a+.5,a+.75,S("#5d3268"))}}},onionshed(i,t,e){let n=S("#7a5c3c");i.box(t,-1.1,1.1,.5,2.1,-6,6,S("#cf7f72"));for(let s=-6;s<=6;s+=.6)for(let r of[-1.16,1.16])i.box(t,r-.05,r+.05,s%1.8<.05?-.4:.45,2.4,s-.06,s+.06,n);i.gable(t,-1.9,1.9,2.4,.8,-6.5,6.5,S("#a2a9ae"),n)},onionrow(i,t,e){for(let n=-5;n<=5;n+=1)for(let s=-7;s<=7;s+=1.15){if(e()<.15)continue;let r=ot(S("#6f9c52"),.85+e()*.35),o=ce(t,n,.48+e()*.15,s),a=ce(t,n,-.1,s-.3),l=ce(t,n,-.1,s+.3);i.tri(o,a,l,r,[0,1,0]),i.tri(o,l,a,r,[0,1,0])}},laterite(i,t,e){let n=S("#a8522e"),s=9+e()*8;for(let r=-s;r<s;r+=1.2)i.box(t,-.28,.28,-.8,1+e()*.16,r,r+1.14,ot(n,.84+e()*.3))},cotton(i,t,e){for(let n=-6;n<=6;n+=1.7)for(let s=-9;s<=9;s+=1.35){let r=ot(S("#6c8a40"),.8+e()*.4),o=n+(e()-.5)*.3,a=s+(e()-.5)*.3,l=.62,c=.95+e()*.3;for(let h=0;h<4;h++){let d=h*1.571+.5,f=d+1.571;i.tri(ce(t,o+Math.cos(f)*l,.1,a+Math.sin(f)*l),ce(t,o+Math.cos(d)*l,.1,a+Math.sin(d)*l),ce(t,o,c,a),ot(r,.85+h*.08))}for(let h=0;h<3;h++){let d=e()*6.28,f=.4+e()*.45,u=.4*(1-f*.4),p=.13,x=o+Math.cos(d)*u,m=a+Math.sin(d)*u,g=[1,1,.97];i.tri(ce(t,x-p,f,m+p),ce(t,x+p,f,m+p),ce(t,x,f+.26,m),g,[0,1,0]),i.tri(ce(t,x+p,f,m-p),ce(t,x-p,f,m-p),ce(t,x,f+.26,m),g,[0,1,0]),i.tri(ce(t,x+p,f,m+p),ce(t,x+p,f,m-p),ce(t,x,f+.26,m),g,[0,1,0]),i.tri(ce(t,x-p,f,m-p),ce(t,x-p,f,m+p),ce(t,x,f+.26,m),g,[0,1,0])}}},factory(i,t,e){let n=S(un(["#8fa9bd","#c5c9c6","#b88a70","#9fb0a2"],e)),s=16+e()*16,r=10+e()*5;i.box(t,-r,r,-2,6.4,-s,s,n,ot(n,.85));let o=Math.round(s/4),a=2*s/o;for(let l=0;l<o;l++){let c=-s+l*a,h=ce(t,-r,6.4,c),d=ce(t,r,6.4,c),f=ce(t,r,9.2,c),u=ce(t,-r,9.2,c),p=ce(t,-r,6.4,c+a),x=ce(t,r,6.4,c+a),m=S("#9cc4d8"),g=ot(S("#d5dadd"),.95);i.quad(d,h,u,f,m),i.up(u,f,x,p,g),i.tri(h,p,u,n),i.tri(x,d,f,n)}for(let l of[-r-.04,r+.04])i.box(t,l-.03,l+.03,3.6,4.9,-s+1.5,s-1.5,S("#33506a")),i.box(t,l-.05,l+.05,0,3,-2.2,2.2,S("#4c535b"));e()<.5&&di(i,...ce(t,r-2,6,s-4),11,.6,.5,S("#c9ced2"))},wtank(i,t,e){let n=S("#d9dddd");for(let s of[-2.6,2.6])for(let r of[-2.6,2.6])i.box(t,s-.25,s+.25,-2,16,r-.25,r+.25,ot(n,.85));for(let s of[5,10.5])for(let r of[-2.6,2.6])i.box(t,-2.6,2.6,s,s+.3,r-.12,r+.12,ot(n,.85)),i.box(t,r-.12,r+.12,s,s+.3,-2.6,2.6,ot(n,.85));di(i,...ce(t,0,16,0),5.5,4.2,4.4,n),xo(i,t,0,0,4.6,21.5,23.2,10,ot(n,.92)),di(i,...ce(t,0,18,0),1.3,4.36,4.4,S("#2a6fb0"))},cow(i,t,e,n){n=S(n||un(["#efe9dc","#c9a27a","#6a4a34","#e6dccb"],e));let s=ot(n,.8);i.box(t,-.32,.32,.75,1.4,-.95,.85,n);for(let o of[-.22,.22])for(let a of[-.8,.7])i.box(t,o-.08,o+.08,-.1,.78,a-.08,a+.08,s);let r=e()<.5;i.box(t,-.17,.17,r?.35:1.15,r?.75:1.6,-1.5,-.95,n);for(let o of[-.2,.2])i.box(t,o-.04,o+.04,r?.7:1.58,r?.95:1.85,-1.12,-1.02,s)},camel(i,t,e){let n=S("#b58a55"),s=ot(n,.8);i.box(t,-.4,.4,1.5,2.3,-1.2,1.1,n),xo(i,t,0,0,.75,2.2,3.1,6,n);for(let r of[-.28,.28])for(let o of[-1,.9])i.box(t,r-.09,r+.09,-.1,1.6,o-.09,o+.09,s);i.box(t,-.16,.16,1.9,3.1,-1.75,-1.35,n),i.box(t,-.17,.17,2.9,3.25,-2.3,-1.4,n)},rock(i,t,e,n){let s=.7+e()*2.2;vi(i,t.x,t.y+s*.2,t.z,s*(1+e()*.5),s*.75,ot(S(n||"#857d6e"),.85+e()*.3),e)},turbine(i,t,e){let n=S("#eef1f3"),s=62;for(let r=0;r<8;r++){let o=r/8*6.2832,a=(r+1)/8*6.2832,l=(c,h,d)=>ce(t,Math.cos(c)*h,d,Math.sin(c)*h);i.quad(l(o,2,-2),l(o,1.1,s),l(a,1.1,s),l(a,2,-2),n)}i.box(t,-1.3,1.3,s-.4,s+2.2,-3.4,3,n),t.c.T.push([t,e()*2])},rotor(i){let t=S("#eef1f3");for(let e=0;e<3;e++){let n=e*2.0944,s=Math.cos(n),r=Math.sin(n),o=(a,l,c)=>[s*a-r*l,r*a+s*l,c];for(let a of[-3.9,-3.6]){let l=[o(0,-1,a),o(9,-1.6,a),o(29,-.2,a),o(29,.2,a),o(0,1,a)];for(let c=1;c<4;c++)a<-3.7?i.tri(l[0],l[c+1],l[c],t):i.tri(l[0],l[c],l[c+1],t)}}},temple(i,t,e){let n=S(un(["#f0e6d2","#e8b87a","#efe0c8"],e));i.box(t,-4,4,-1,.8,-5,5,ot(n,.85)),i.box(t,-2.6,2.6,.8,4,-3.4,3.4,n);for(let s=0;s<6;s++){let r=2.5*(1-s*s*.024);i.box(t,-r,r,4+s*1.3,5.3+s*1.3,-r+.8,r+.8,ot(n,s%2?.9:1))}i.box(t,-.35,.35,11.8,12.9,.45,1.15,S("#d8a52e")),i.box(t,-.05,.05,12.9,16,.75,.85,S("#8a6a3a")),i.box(t,.05,1.6,14.9,15.9,.78,.82,S("#e8731f"))},gopuram(i,t,e){let n=["#d9a55a","#4f9aa0","#c8604a","#e2c06a","#6a9a5a"];i.box(t,-7,7,-1,4.5,-4.6,4.6,S("#cbb594"));for(let s=0;s<7;s++){let r=6.2-s*.62,o=3.9-s*.36,a=4.5+s*2.3;i.box(t,-r,r,a,a+1.9,-o,o,S(n[s%5])),i.box(t,-r-.25,r+.25,a+1.9,a+2.3,-o-.25,o+.25,S("#efe2c6"))}i.box(t,-2.3,2.3,20.6,22.4,-1.2,1.2,S("#c8604a"));for(let s of[-1.6,-.5,.5,1.6])i.box(t,s-.14,s+.14,22.4,23.6,-.14,.14,S("#e0b23a"))},dome(i,t,e){let n=S("#f6f4ee"),s=(r,o,a)=>ce(t,r,o,a);i.box(t,-7,7,-1,6,-7,7,n),i.box(t,-7.4,7.4,6,6.6,-7.4,7.4,ot(n,.93));for(let[r,o,a]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){let l=s(r,6.6+a*.5,o),c=S(a>2?"#e5b73b":"#f6f4ee");vi(i,l[0],l[1]+a*.35,l[2],a,a*.95,c,()=>.53),xo(i,t,r,o,a*.2,6.6+a*1.5,6.6+a*2.4,5,S("#d8a52e"))}i.box(t,11.9,12.1,-1,19,-.1,.1,S("#e8731f")),i.box(t,12.1,14,17,18.6,-.04,.04,S("#e8731f"))},church(i,t,e){let n=S("#f7f3ea");i.box(t,-4,4,-1,6,-8,8,n),i.gable(t,-4.5,4.5,6,3.2,-8.4,8.4,S("#b4502e"),n),i.box(t,-2,2,-1,12,-10.5,-7.5,n),xo(i,t,0,-9,2.7,12,17,4,S("#b4502e")),i.box(t,-.1,.1,16.8,19,-9.1,-8.9,n),i.box(t,-.65,.65,17.9,18.1,-9.1,-8.9,n)},taj(i,t){let e=S("#f6f1e7"),n=ot(e,.9);i.box(t,-48,48,-2,6,-48,48,n),i.box(t,-28,28,6,30,-28,28,e);let s=28.1;for(let[o,a,l]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){let c=l>10&&o?17:6;i.box(t,o-a/2,o+a/2,c,l+6,-s,s,S("#a9a08f")),i.box(t,-s,s,c,l+6,o-a/2,o+a/2,S("#a9a08f"))}let r=(o,a,l,c,h)=>{let d=l*.92,f=c;for(let u=1;u<=8;u++){let p=u/8,x=l*(u<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((p-.25)/.75,2)))*1.04),m=c+l*2*p;for(let g=0;g<h;g++){let w=g/h*6.2832,O=(g+1)/h*6.2832,P=(D,b,C)=>ce(t,o+Math.cos(D)*b,C,a+Math.sin(D)*b),G=D=>[Math.cos(D)*.8,.5,Math.sin(D)*.8];i.squad(P(w,d,f),P(w,x,m),P(O,x,m),P(O,d,f),G(w),G(w),G(O),G(O),e)}d=x,f=m}xo(i,t,o,a,l*.06,c+l*1.95,c+l*2.6,5,S("#c79a3a"))};i.box(t,-12,12,30,33,-12,12,e),r(0,0,13,33,20);for(let o of[-18,18])for(let a of[-18,18])r(o,a,5,30,10);for(let o of[-45,45])for(let a of[-45,45]){for(let l=0;l<8;l++){let c=l/8*6.2832,h=(l+1)/8*6.2832,d=(f,u,p)=>ce(t,o+Math.cos(f)*u,p,a+Math.sin(f)*u);i.quad(d(c,2.6,6),d(c,1.9,44),d(h,1.9,44),d(h,2.6,6),e)}r(o,a,2.4,44,8)}}};function d0(i,t,e){let n=e(),s=S(un(["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520"],e)),r=S("#15181c"),o=S("#27313d");if(n<.34){let a=S("#e9c21d"),l=S("#2c7a3a");i.box(t,-1.25,1.2,.35,1,-.62,.62,l),i.box(t,-1.2,.75,1,1.72,-.6,.6,a),i.box(t,.72,1.05,1.02,1.6,-.5,.5,o),i.box(t,-1,.5,1.12,1.6,-.62,.62,o);for(let[c,h]of[[-.8,.5],[-.8,-.5],[1,0]])i.box(t,c-.24,c+.24,0,.48,h-.07,h+.07,r)}else if(n<.8){i.box(t,-2,2,.35,.95,-.82,.82,s),i.box(t,-1.35,.95,.95,1.48,-.72,.72,o,s);for(let a of[-1.3,1.3])for(let l of[-.75,.75])i.box(t,a-.32,a+.32,0,.64,l-.1,l+.1,r)}else{i.box(t,-3.4,1.6,.8,2.7,-1.1,1.1,s),i.box(t,1.7,3.2,.6,2.4,-1.05,1.05,S("#d97a1e")),i.box(t,3.2,3.23,1.5,2.2,-.95,.95,o);for(let a of[-2.5,2.4])for(let l of[-.95,.95])i.box(t,a-.48,a+.48,0,.95,l-.14,l+.14,r)}}var Qn=["#d8574a","#3f7fb8","#e0a63a","#5a9a5a","#f0ece2","#8a5aa0","#2f3e52","#d47aa0","#4aa7a0"],Ni=["#8a5a3a","#a06c48","#6f4730"];function xs(i,t,e){let n=.92+e()*.14;i.box(t,-.17,.17,0,.82*n,-.11,.11,S(un(["#2b3240","#3d3a36","#4a5568","#6a3a4a"],e))),i.box(t,-.23,.23,.8*n,1.42*n,-.14,.14,S(un(Qn,e))),i.box(t,-.11,.11,1.44*n,1.7*n,-.11,.11,S(un(Ni,e)),S("#1c1a1a")),e()<.4&&i.box(t,.3,.62,0,.6,-.16,.16,S(un(["#2f4a6a","#7a3434","#333333"],e)))}function Is(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new ta(n);return s.colorSpace=Ai,s}var z_=()=>{let i=Is(256,256,t=>{let e=Gh(7);t.fillStyle="#8c857c",t.fillRect(0,0,256,256);for(let n=0;n<5200;n++){let s=90+e()*95|0;t.fillStyle=`rgb(${s+8},${s+3},${s-4})`,t.fillRect(e()*256,e()*256,2+e()*3,2+e()*3)}for(let n=0;n<4;n++){let s=n*64+18;t.fillStyle="rgba(30,26,22,.35)",t.fillRect(38,s-2,180,32),t.fillStyle="#bdb8ae",t.fillRect(40,s,176,26),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(40,s,176,4),t.fillStyle="#4c463f";for(let r of[74,170])t.fillRect(r-2,s+6,14,13)}});return i.wrapS=i.wrapT=Xo,i},p0=(i,t)=>Is(768,128,e=>{e.fillStyle="#d8d0be",e.fillRect(0,0,768,128),e.strokeStyle="#4a4438",e.lineWidth=6,e.strokeRect(8,8,752,112),e.fillStyle="#2b2720",e.textAlign="center",e.textBaseline="middle",Yr(e,i.toUpperCase(),384,50,710,58),Yr(e,t,384,98,600,32)}),G_=(i,t)=>Is(512,160,e=>{e.fillStyle="#f7c81e",e.fillRect(0,0,512,160),e.strokeStyle="#15130c",e.lineWidth=7,e.strokeRect(9,9,494,142),e.fillStyle="#15130c",e.textAlign="center",e.textBaseline="middle";let n=(s,r,o)=>{do e.font=`700 ${o}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`,o-=2;while(e.measureText(s).width>464&&o>16);e.fillText(s,256,r)};t&&t!==i?(n(t,52,52),n(i.toUpperCase(),112,44)):n(i.toUpperCase(),82,56)}),V_=()=>{let i=Is(64,64,t=>{let e=t.createLinearGradient(0,0,0,64);for(let[n,s]of[[0,"#4d86c9"],[.38,"#a9cbe8"],[.49,"#f4f8fb"],[.52,"#b9b49a"],[.62,"#77745c"],[1,"#3d3c34"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,64,64)});return i.mapping=aa,i},Wh='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif',Yr=(i,t,e,n,s,r)=>{do i.font=`700 ${r}px ${Wh}`,r-=2;while(i.measureText(t).width>s&&r>12);i.fillText(t,e,n)},H_=(i,t)=>Is(448,128,e=>{e.fillStyle="#0a0c0f",e.fillRect(0,0,448,128),e.fillStyle="#ffab2e",e.textAlign="center",e.textBaseline="middle",t&&t!==i?(Yr(e,t,224,40,420,52),Yr(e,i.toUpperCase(),224,94,420,46)):Yr(e,i.toUpperCase(),224,66,420,60)}),W_=(i,t)=>Is(1024,64,e=>{e.fillStyle=i,e.textAlign="center",e.textBaseline="middle",e.font=`700 46px ${Wh}`,e.fillText(t||"\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924   VANDE BHARAT",512,34,1e3)}),X_=()=>Is(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),_o={kaccha:{n:1,m:0,w:3,l:.4,c:"#a9825a",sh:"#a07a50"},single:{n:1,m:0,w:3,l:.6,c:"#4b4a4a",sh:"#a88b62",ln:1},semi:{n:1,m:0,w:3,l:.8,c:"#55504a",sh:"#a88b62"},pukka:{n:1,m:0,w:3.2,l:1.2,c:"#46464b",sh:"#b39a72",pole:1,ln:1},state:{n:1,m:0,w:3.5,l:1.5,c:"#404046",sh:"#a08c68",pole:1,ln:2},nh2:{n:1,m:0,w:3.6,l:1.9,c:"#3d3d43",sh:"#4a4a50",pole:1,ln:2},ghat:{n:1,m:0,w:3.6,l:.9,c:"#3d3d43",sh:"#6a6a6c",ln:3},city:{n:2,m:1,w:3.3,l:.35,c:"#3c3c42",sh:"#3c3c42",lamp:34,ln:2},nh4:{n:2,m:4.4,w:3.6,l:2.1,c:"#3b3b41",sh:"#47474d",ln:2},nh6:{n:3,m:4.4,w:3.6,l:2.3,c:"#38383e",sh:"#45454b",lamp:60,ln:2},nh8:{n:4,m:2.4,w:3.6,l:2.4,c:"#38383e",sh:"#45454b",lamp:50,rail:1,ln:2},acx:{n:3,m:5,w:3.6,l:2.9,c:"#9c9b93",sh:"#89887f",rail:1,ln:2}},q_=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-56,-42,-31,-23,-17,-12,-8,-4.4,7,11,15,20,26,32,40,52,68,90,118,150,195,250,322,392,475,580,710,900],qi=(i,t,e,n,s,r,o)=>{let a=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=n[0]-t[0],d=n[1]-t[1],f=n[2]-t[2],u=s[0]-t[0],p=s[1]-t[1],x=s[2]-t[2],m=Math.hypot(a,l,c)<1e-6?[d*x-f*p,f*u-h*x,h*p-d*u]:[l*f-c*d,c*h-a*f,a*d-l*h];m[0]*(t[0]+n[0]-2*o[0])+m[1]*(t[1]+n[1]-2*o[1])+m[2]*(t[2]+n[2]-2*o[2])<0?i.quad(s,n,e,t,r):i.quad(t,e,n,s,r)},Ou=class{constructor(){this.p=[],this.n=[],this.u=[]}add(t,e,n,s,[r,o,a,l]){let c=e[0]-t[0],h=e[1]-t[1],d=e[2]-t[2],f=s[0]-t[0],u=s[1]-t[1],p=s[2]-t[2],x=h*p-d*u,m=d*f-c*p,g=c*u-h*f,w=Math.hypot(x,m,g)||1,O=[t,e,n,s],P=[[r,o],[a,o],[a,l],[r,l]];for(let G of[0,1,2,0,2,3])this.p.push(...O[G]),this.n.push(x/w,m/w,g/w),this.u.push(...P[G])}get empty(){return!this.p.length}geo(){let t=new Xn;return t.setAttribute("position",new ln(this.p,3)),t.setAttribute("normal",new ln(this.n,3)),t.setAttribute("uv",new ln(this.u,2)),t}};function Y_(i,t=.27){let e=new De,n=S("#17181b"),s=S("#b8bec6"),r=S("#50565e");Nn(e,-t/2,t/2,0,0,.5,i,n,S("#1d1f23"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Nn(e,...a(t/2,t/2+.012),0,0,.31,i,s,s),Nn(e,...a(t/2+.012,t/2+.02),0,0,.2,i,r,r),Nn(e,...a(t/2+.02,t/2+.06),0,0,.1,8,s,s);for(let l=0;l<8;l++){let c=l/8*6.2832;e.box(at,...a(t/2+.02,t/2+.04),Math.sin(c)*.15-.02,Math.sin(c)*.15+.02,Math.cos(c)*.15-.02,Math.cos(c)*.15+.02,s)}}return e}var ua={ord:{L:11.2,W:1.25,H:3.1,y0:.46,r:.5,ax:[2.75,8.35],dual:[0,1],nose:[.5,.22,.35],wy:[1.5,2.4],w:[2.05,10.7],n:8,bars:1,dr:[[.72,1.72]],ey:2.25,carrier:1,fl:1},ac:{L:12,W:1.3,H:3.55,y0:.4,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.75,2.85],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.45,fl:1.1},ace:{L:12,W:1.3,H:3.4,y0:.38,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.65,2.75],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1,pod:"#e3e7ea"},slp:{L:12.4,W:1.3,H:3.75,y0:.4,r:.5,ax:[2.9,8.7,10],dual:[0,1,0],nose:[.95,.42,.4],wy:[1.5,2.15],wy2:[2.55,3.2],w:[2.2,12],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1.1},gt:{L:14.4,W:1.3,H:3.95,y0:.38,r:.52,ax:[3,10.3,11.65],dual:[0,1,0],nose:[1.5,.62,.42],wy:[1.55,2.25],wy2:[2.65,3.35],w:[2.6,13.9],n:9,strip:1,dr:[[1.5,2.4]],ey:2.4,fl:1.1},city:{L:11.8,W:1.28,H:3.1,y0:.3,r:.48,ax:[3,8.9],dual:[0,1],nose:[.42,.2,.3],wy:[1.2,2.35],w:[2,11.3],n:8,strip:1,dr:[[.6,1.75],[5.1,6.35]],ey:2,fl:.55,tanks:1},ecity:{L:12,W:1.28,H:3.05,y0:.28,r:.48,ax:[3.05,9],dual:[0,1],nose:[.45,.22,.3],wy:[1.15,2.35],w:[2,11.5],n:8,strip:1,dr:[[.6,1.8],[5.2,6.5]],ey:2,fl:.5,pod:"#e9edef"},tt:{L:6.6,W:.98,H:2.7,y0:.34,r:.37,ax:[1.15,4.85],dual:[0,1],nose:[1.35,.86,.22],wy:[1.35,2.05],w:[2.7,6.3],n:4,strip:1,dr:[[1.75,2.6]],ey:1.75,fl:.6,rack:1,van:1},tmp:{L:5.3,W:.86,H:2.15,y0:.3,r:.33,ax:[.95,4.1],dual:[0,0],nose:[.75,.72,.2],wy:[1.15,1.75],w:[1.55,5],n:3,dr:[[1.75,2.6]],ey:1.55,fl:.5,van:1,st:1},tvan:{L:6,W:.94,H:2.5,y0:.34,r:.36,ax:[1.1,4.5],dual:[0,1],nose:[1.15,.84,.22],wy:[1.3,1.95],w:[2.1,5.7],n:3,dr:[[1.95,2.8]],ey:1.7,fl:.6,rack:1,bull:1,van:1,st:1},evan:{L:6,W:.95,H:2.4,y0:.26,r:.35,ax:[1.15,4.6],dual:[0,0],nose:[1.15,.84,.22],wy:[1.2,1.9],w:[2.1,5.7],n:3,strip:1,dr:[[1.95,2.85]],ey:1.65,fl:.5,batt:1,van:1,st:1},mb:{L:7.4,W:1.05,H:2.85,y0:.4,r:.4,ax:[1.35,5.5],dual:[0,1],nose:[.8,.5,.28],wy:[1.35,2.2],w:[1.7,7.1],n:5,bars:1,dr:[[1.95,2.85]],ey:1.95,fl:.8,st:1},midi:{L:8.9,W:1.15,H:3,y0:.4,r:.44,ax:[1.6,6.5],dual:[0,1],nose:[.75,.42,.32],wy:[1.4,2.35],w:[1.9,8.6],n:6,strip:1,dr:[[2.4,3.3]],ey:2.05,fl:.8,st:1},tbus:{L:11,W:1.25,H:3.4,y0:.42,r:.48,ax:[2.5,8,9.2],dual:[0,1,0],nose:[.75,.34,.38],wy:[1.6,2.55],w:[2.9,10.7],n:7,bars:1,dr:[[.8,1.7]],ey:2.3,fl:1,rack:1,bull:1,st:1},truck:{L:9.2,W:1.22,H:2.95,y0:.62,r:.52,ax:[1.35,6.5,7.85],dual:[0,1,1],cab:2.1,nose:[.35,.12,.25],wy:[1.75,2.5],ey:2.35,fl:1.2,truck:1},cont:{L:16.2,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:12.2,tx:[8.4,9.75,11.1],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1},tanker:{L:14.8,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:10.8,tx:[8.2,9.5],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1}},Z_="\u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930 \u0930\u093E\u091C\u094D\u092F \u092E\u093E\u0930\u094D\u0917 \u092A\u0930\u093F\u0935\u0939\u0928 \u092E\u0939\u093E\u092E\u0902\u0921\u0933",Oh=i=>{let t=S(i).map(e=>Math.pow(e,.45454545454545453));return t[0]*.3+t[1]*.59+t[2]*.11},J_=(i,t)=>"#"+new Ze(i).multiplyScalar(t).getHexString();function $_(i,t,e,n,s,r){let o=e.cl,a=t.L,l=t.H,c=t.y0,h=e.kind,d=l-c,f=g=>l-g*d,u=(g,w,O,P,G)=>{i.fillStyle=G;let D=n(g),b=n(w);i.fillRect(Math.min(D,b),s(P),Math.abs(b-D),s(O)-s(P))},p=(g,w,O,P,G,D,b,C)=>{let et=W=>n(a*(1-W)),j=W=>s(f(W));i.fillStyle=C,i.beginPath(),i.moveTo(et(0),j(g)),i.bezierCurveTo(et(O[0]),j(O[1]),et(P[0]),j(P[1]),et(G[0]),j(G[1])),i.bezierCurveTo(et(D[0]),j(D[1]),et(b[0]),j(b[1]),et(0),j(w)),i.closePath(),i.fill()},x=t.wy[0],m=Oh(o[0])>.5?"#1b2540":"#ffffff";if(h==="ord")u(0,a,c,l,o[1]),u(0,a,c,x-.06,o[0]),u(0,a,c+.52,c+.6,o[2]||"#f2c22e"),u(0,a,c,c+.07,"#22262c"),u(0,a,2.46,2.5,o[0]),r(Z_,a*.55,2.66,.24,a*.72,o[0]),r((e.lb?e.lb+"   ":"")+e.o+" \u2013 "+e.d,a*.6,1.24,.26,a*.5,"#fff6e0");else if(h==="ac"||h==="ace")u(0,a,c,l,o[0]),p(.5,1.04,[.13,.5],[.2,.52],[.6,1.04],[.4,1.04],[.2,1.04],o[1]),p(.6,.74,[.2,.56],[.4,.84],[.82,.95],[.5,.8],[.3,.86],o[2]),u(0,a*.88,c,c+.09,"#edbe2e"),r(e.lb,a*.42,1.2,.46,a*.34,o[1]),h==="ace"&&r("ELECTRIC",a*.82,.95,.22,2,"#ffffff");else if(h==="slp"||h==="gt")u(0,a,c,l,o[0]),p(.02,.36,[.04,.42],[.1,.6],[.5,1],[.36,.8],[.06,.72],o[1]),o[2]&&(u(a*.1,a*.68,c+.22,c+.28,o[2]),p(.8,.9,[.1,.9],[.2,.95],[.4,1.04],[.2,1.04],[.1,1.04],o[2])),r(e.lb,a*.42,1.12,.42,a*.34,m);else if(h==="ecity")u(0,a,c,l,o[0]),u(0,a,l-.16,l,o[1]),p(.62,1.04,[.1,.6],[.22,.62],[.42,1.04],[.3,1.04],[.1,1.04],o[1]),p(.56,.66,[.12,.5],[.25,.58],[.5,1.04],[.36,.8],[.14,.66],o[2]),u(0,a*.4,c,c+.22,o[2]),r(e.lb,a*.34,.86,.32,2,"#15304e"),r("ELECTRIC",a*.64,.86,.22,1.3,o[2]);else if(h==="city"){let g=Oh(o[0])>.75;u(0,a,c,l,o[0]),g?p(.64,1.04,[.3,.64],[.6,.78],[1,.74],[.9,1.04],[.2,1.04],o[1]):(u(0,a,c,c+.5,J_(o[0],.72)),u(0,a,c+.62,c+.72,o[1])),u(0,a,c+.46,c+.5,o[2]||"#f2c230"),r(e.lb,a*.36,.55,.28,2,g?o[1]:"#fff3d8"),r("CNG",a*.64,.55,.24,1,"#f2c230")}else if(h==="tt")u(0,a,c,l,o[0]),p(.52,.98,[.2,.5],[.45,.6],[.9,.86],[.6,.9],[.3,1],o[1]),r(e.lb,a*.52,1,.24,2,m);else{u(0,a,c,l,o[0]);let g=c+(x-c)*.62,w=o[2]||o[1];u(0,a,c,g,w),u(0,a,g,g+.1,o[1]),u(0,a,l-.12,l,o[1]),h==="evan"&&p(.6,1.04,[.2,.55],[.4,.7],[.7,1.04],[.5,1.04],[.2,1.04],"#3fae6a"),r(e.lb,a*.56,c+(g-c)*.55,Math.min(.32,(g-c)*.55),t.ax[1]-t.ax[0]-1.2,Oh(w)>.6?"#1b2540":"#ffffff")}u(0,a,c,c+.06,"#1c2026");for(let g of t.ax)i.fillStyle="#0c0e11",i.beginPath(),i.arc(n(g),s(t.r),Math.abs(s(0)-s(t.r+.12)),0,7),i.fill()}var j_=(i,t,e)=>{let n=e?2048:1024,s=n/4,r=Is(n,n*.625,o=>{o.textAlign="center",o.textBaseline="middle",i.truck||[1,-1].forEach((h,d)=>{o.save(),o.beginPath(),o.rect(0,d*s,n,s),o.clip();let f=n/i.L,u=s/(i.H-i.y0),p=g=>h>0?n-g*f:g*f,x=g=>d*s+(i.H-g)*u;$_(o,i,t,p,x,(g,w,O,P,G,D)=>{if(!g)return;o.save(),o.translate(p(w),x(O)),o.scale(f/u,1),o.fillStyle=D;let b=P*u*1.1;do o.font=`800 ${b}px ${Wh}`,b-=2;while(o.measureText(g).width*(f/u)>G*f&&b>8);o.fillText(g,0,0),o.restore()}),o.restore()});let a=s*2,l=n*.125,c=n/4;(t.signs||[]).forEach(([h,d,f,u=2],p)=>{f&&(o.fillStyle=f,o.fillRect(p*c,a,c,l)),o.save(),o.translate((p+.5)*c,a+l/2),o.scale(2/u,1),o.fillStyle=d;let x=l*.68;do o.font=`800 ${x}px ${Wh}`,x-=2;while(o.measureText(h).width>c*.92*u/2&&x>8);o.fillText(h,0,0),o.restore()})});return r.anisotropy=4,r},_r=i=>[i/4+.002,.002,(i+1)/4-.002,.198];function v0(i,t,e,n,s,r,o){let{W:a,H:l,y0:c,wy:h}=i,[d,f,u]=i.nose,p=l-.3,x=i.van?h[0]-.12:i.truck?h[0]:h[0]-.25,m=Math.min(p-.02,i.truck?h[1]+.05:Math.max(h[1],i.wy2?i.wy2[0]:0)+.12),g=[[a,c],[a,Math.min(c+.35,x-.1)],[a,x],[a,m],[a,p],[a-.04,p+.14],[a-.15,l-.06],[a-.42,l],[0,l+.03]],w=g.length,O=[0,(c+l)/2,0],P=-e/2,G=(W,V)=>{let X=W<0?d:.22,v=W<0?u:.14,L=V*Math.PI/2,J=v*(1-Math.cos(L)),N=X*Math.sin(L),k=W<0?f:.06;return g.map(([T,F])=>{let z=gn(x-.05,l,F);return[T*(a-J)/a,F>p?F-J*.55:F<c+.1?F+J*.15:F,W*(e/2-X+N*(1-k*z))]})},D=W=>[-W[0],W[1],W[2]],b=[0,.4,.7,.88,1],C=(W,V)=>(V<0?n:r)(W);for(let W of[-1,1]){let V=G(W,0);for(let X=1;X<b.length;X++){let v=G(W,b[X]);for(let L=0;L<w-1;L++){let J=(g[L][1]+g[L+1][1])/2,N=L===2&&X>(W<0?1:3)&&!(W>0&&i.truck),k=N?t.gk:L>=5?s:C(J,W),T=N?t.gls:t.body;qi(T,V[L],v[L],v[L+1],V[L+1],k,O),qi(T,D(V[L]),D(v[L]),D(v[L+1]),D(V[L+1]),k,O)}V=v}for(let X=0;X<w-1;X++){let v=(g[X][1]+g[X+1][1])/2,L=X===2&&!(W>0&&i.truck);qi(L?t.gls:t.body,V[X],V[X+1],D(V[X+1]),D(V[X]),L?t.gk:X>=5?s:C(v,W),[0,V[X][1],0])}}t.front=W=>P+d*f*gn(x-.05,l,W);let et=G(-1,0),j=G(1,0);for(let W=o?4:0;W<w-1;W++){let V=W>=5?s:n((g[W][1]+g[W+1][1])/2);qi(t.body,et[W],j[W],j[W+1],et[W+1],V,O),qi(t.body,D(et[W]),D(j[W]),D(j[W+1]),D(et[W+1]),V,O)}if(qi(t.body,et[0],j[0],D(j[0]),D(et[0]),S("#15181c"),O),o){let W=P+d,V=e/2-.22,X=L=>1-.4*(l-L)/(l-c),v=L=>(L-P)/e;t.tx.add([a,c,V],[a,c,W],[a,p,W],[a,p,V],[1-v(V),.6,1-v(W),X(p)]),t.tx.add([-a,c,W],[-a,c,V],[-a,p,V],[-a,p,W],[v(W),.2,v(V),X(p)-.4])}}var Bh=()=>({body:new De,det:new De,gls:new De,glow:new De,lamp:new De,tail:new De,amb:new De,tx:new Ou,gk:S("#1d2833")}),Ac=(i,t,e,n,s,r,o,a)=>{let l=[t*e,r,n],c=[t*e,r,s],h=[t*e,o,s],d=[t*e,o,n];t>0?i.quad(c,l,d,h,a):i.quad(l,c,h,d,a)};function M0(i,t,e,n){let{W:s,H:r,y0:o}=t,a=i.det,l=S("#1a1d22"),c=S("#b9c0c8"),h=-e/2,d=i.front,f=t.truck?o+.42:o+.36,u=t.van;a.box(at,-s+.1,s-.1,o-.12,o+.2,h-.09,h+.25,n||S("#2a2e34"));for(let x of[1,-1]){let m=(w,O)=>x>0?[w,O]:[-O,-w];a.box(at,...m(s-.56,s-.2),f-.02,f+.2,d(f)-.03,d(f)+.2,c),i.lamp.box(at,...m(s-.53,s-.35),f+.02,f+.17,d(f)-.045,d(f)-.02,[1,1,1]),i.amb.box(at,...m(s-.32,s-.23),f+.02,f+.17,d(f)-.045,d(f)-.02,[1,1,1]);let g=t.truck?t.wy[1]+.1:u?t.wy[0]+.1:r-.45;a.box(at,...m(s-.08,s+.28),g,g+.04,h+.12,h+.17,l),a.box(at,...m(s+.14,s+.32),g-(u?.02:.42),g+(u?.2:.03),h+.1,h+.2,l)}a.box(at,-.42,.42,f+.02,f+.17,d(f)-.02,d(f)+.1,l);for(let x=0;x<3;x++)a.box(at,-.4,.4,f+.04+x*.045,f+.055+x*.045,d(f)-.03,d(f),c);a.box(at,-.26,.26,o-.02,o+.1,h-.105,h-.08,S("#f2c230"));let p=u?t.wy[0]-.12:t.truck?t.wy[0]:t.wy[0]-.25;for(let x of[-.5,.3]){let m=d(p)-.02,g=d(p+.55)-.02;a.quad([x,p+.02,m],[x-.03,p+.02,m],[x+.3,p+.55,g],[x+.33,p+.55,g],l)}}function kh(i,t,e,n,s=t.W){for(let r of[1,-1]){let o=(a,l)=>r>0?[a,l]:[-l,-a];i.det.box(at,...o(s-.32,s-.06),n,n+.46,e-.04,e+.03,S("#2a1416")),i.tail.box(at,...o(s-.3,s-.08),n+.2,n+.43,e+.03,e+.045,[1,1,1]),i.amb.box(at,...o(s-.3,s-.08),n+.03,n+.17,e+.03,e+.045,[1,1,1])}i.det.box(at,-s+.05,s-.05,t.y0-.12,t.y0+.14,e-.2,e+.06,S("#2a2e34"))}function K_(i,t){let e=Bh(),{L:n,W:s,H:r,y0:o,wy:a}=i,l=t.kind,c=t.cl,h=-n/2,d=S("#12161b"),f=S("#263544"),u=S(c[0]),p=Gh(91+n*10|0),x=e.det,m=a[0],g=S(c[1]||c[0]),w=S(c[2]||c[1]||c[0]),O=l==="ord"?V=>V<m-.3?u:g:i.st?V=>V<m-.35?w:u:()=>u,P=l==="ord"||l==="ecity"?g:ot(u,Oh(c[0])>.6?.97:1.12);v0(i,e,n,O,P,O,!0),M0(e,i,n);let G=[a].concat(i.wy2?[i.wy2]:[]),D=(i.w[1]-i.w[0])/i.n,b=!!i.wy2,C=t.ac||b;for(let V of[1,-1])for(let[X,v]of G){let L=(F,z,it,Tt,st,It,Rt)=>Ac(F,V,z,h+it,h+Tt,st,It,Rt),J=(F,z)=>V<0&&i.dr.find(it=>z>it[0]-.02&&F<it[1]+.02),N=(F,z)=>{if(i.strip||L(x,s+.006,F-.04,z+.04,X-.05,v+.05,d),L(e.gls,s+.012,F,z,X,v,ot(f,.85+p()*.4)),L(e.glow,s+.024,F,z,X,v,ot([1,.82,.52],.45+p()*.45)),!b&&p()<.8){let it=Ft(F,z,.35+p()*.3),Tt=ot(S(un(Ni,p)),.62),st=ot(S(un(Qn,p)),.5),It=X+(v-X)*.42;L(x,s+.016,it-.2,it+.2,X,It-.02,st),L(x,s+.016,it-.1,it+.1,It,It+.25,Tt),L(x,s+.018,it-.11,it+.11,It+.17,It+.27,ot(d,1.3))}if(C){let it=ot(S(b?"#8a5a3a":l==="ac"?"#3d5f94":"#4a6a5a"),.7);L(x,s+.02,F,F+(z-F)*.16,X,v,it),L(x,s+.02,z-(z-F)*.16,z,X,v,it)}if(i.bars){L(x,s+.02,(F+z)/2-.02,(F+z)/2+.02,X,v,S("#b9c0c8"));for(let it of[.22,.4])L(x,s+.02,F,z,X+(v-X)*it,X+(v-X)*it+.025,S("#b9c0c8"))}};if(i.strip)for(let[F,z]of V>0?[[i.nose[0],i.w[1]]]:[[i.nose[0],i.dr[0][0]]].concat(i.dr.map((it,Tt)=>[it[1],i.dr[Tt+1]?i.dr[Tt+1][0]:i.w[1]])))z-F>.05&&L(x,s+.006,F,z,X-.07,v+.07,d);for(let F=0;F<i.n;F++){let z=i.w[0]+F*D+.05,it=i.w[0]+(F+1)*D-.05,Tt=J(z,it);Tt?Tt[0]-z>.35?N(z,Tt[0]-.06):it-Tt[1]>.35&&N(Tt[1]+.06,it):N(z,it)}let k=i.nose[0]*.8,T=(V<0?i.dr[0][0]:i.w[0])-.08;T-k>.4&&X===m&&(L(x,s+.01,k,T,X-.05,v+.05,d),L(e.gls,s+.016,k+.05,T-.05,X,v,f))}let et=Math.min(a[1]+.16,r-.34);e.doors=[];for(let[V,X]of i.dr){let v=h+V,L=h+X,J=(F,z,it,Tt,st,It,Rt)=>Ac(F,-1,z,it,Tt,st,It,Rt),N=X-V,k=Math.max(1,Math.round((i.fl-o)/.28));J(x,s+.026,v-.05,L+.05,o-.02,et+.05,S("#31363d")),J(x,s+.029,v,L,o,et,S("#0b0d10"));for(let F=0;F<k;F++)J(x,s+.031,v,L,o+F*(i.fl-o)/k+.2,o+F*(i.fl-o)/k+.25,S("#9aa1a9"));J(e.glow,s+.033,v,L,o,et,[.5,.42,.28]);let T=(F,z)=>{let it=new De,Tt=l==="ord"||i.van?i.st?w:u:d,st=i.van||i.bars?m:.75,It=(Rt,Ut,Wt,ct,zt,q,H)=>it.box(at,Wt,ct,Rt,Ut,z>0?zt:-q,z>0?q:-zt,H);return It(o+.02,et,-.025,.025,0,F,Tt),It(st+.05,et-.1,-.035,-.025,.09,F-.09,f),It(o+.14,Math.max(o+.3,st-.12),-.035,-.025,.09,F-.09,i.van||i.bars?ot(Tt,.85):f),It(st-.02,st+.4,-.07,-.035,F-.12,F-.09,S("#f2c230")),it};N>1.05?e.doors.push([v,T(N/2-.01,1),1],[L,T(N/2-.01,-1),-1]):e.doors.push([v,T(N,1),1])}e.gate=i.dr.map(([V,X])=>h+(V+X)/2);let j=(V,X,v,L,J)=>x.box(at,-V,V,r-.02,r+X,h+v,h+L,J),W=S("#8b929b");if(i.carrier||i.rack){let V=n*(i.carrier?.42:i.van?.4:.24),X=n-.35,v=s-.14,L=i.carrier?.32:.26,J=i.carrier?W:d;for(let T of[.1,L]){for(let F of[1,-1])x.box(at,F*v-.02,F*v+.02,r+T-.04,r+T,h+V,h+X,J);for(let F of[V,X])x.box(at,-v,v,r+T-.04,r+T,h+F-.02,h+F+.02,J)}for(let T=V;T<=X+.01;T+=(X-V)/6){for(let F of[1,-1])x.box(at,F*v-.02,F*v+.02,r-.08,r+L,h+T-.02,h+T+.02,J);x.box(at,-v,v,r+.06,r+.1,h+T-.03,h+T+.03,J)}let N=["#7a3434","#2f4a6a","#4c6b3c","#8a6a2f","#3d3a36","#a0522d"];for(let T=V+.2;T<X-.7;){let F=.5+p()*.5;if(p()<(i.carrier?.45:.8)){let z=-v+.12+p()*.5;x.box(at,z,Math.min(v-.08,z+.6+p()*.6),r+.1,r+.32+p()*.34,h+T,Math.min(h+X-.05,h+T+F),S(un(N,p)))}T+=F+.08}let k=n/2+.05;for(let T of[.35,.75])x.box(at,T-.02,T+.02,o+.6,r+.1,k-.02,k+.03,J);for(let T=o+.75;T<r;T+=.32)x.box(at,.35,.75,T,T+.035,k-.01,k+.03,J)}if(i.tanks){for(let V of[-.75,-.25,.25,.75])x.box(at,V-.2,V+.2,r,r+.32,-2.4,2,ot(S("#d3d8dd"),V>0?1:.95));x.box(at,-1,1,r-.02,r+.12,-2.6,2.2,W)}if(i.pod){let V=S(i.pod);j(s-.2,.34,n*.18,n*.46,V),j(s-.2,.34,n*.5,n*.76,V);for(let X of[1,-1])for(let v of[.2,.52])for(let L=0;L<4;L++)Ac(x,X,s-.19,h+n*v+L*.7,h+n*v+L*.7+.5,r+.08,r+.26,d)}else t.ac&&!i.van&&(j(s-.35,.24,n*.4,n*.66,ot(P,.94)),j(s-.5,.1,n*.12,n*.2,ot(P,.9)));if(i.bull){for(let V of[-.5,0,.5])x.box(at,V-.03,V+.03,o-.1,o+.75,h-.2,h-.14,d);for(let V of[.1,.45,.75])x.box(at,-s+.2,s-.2,o+V-.03,o+V+.03,h-.2,h-.14,d)}i.batt&&x.box(at,-s+.1,s-.1,o-.1,o+.03,-1.2,1.5,S("#39424d")),kh(e,i,n/2,o+.25);{let V=n/2+.012,X=s-.42;x.quad([-X,m+.05,V],[X,m+.05,V],[X,a[1],V],[-X,a[1],V],d),e.gls.quad([-X+.06,m+.1,V+.006],[X-.06,m+.1,V+.006],[X-.06,a[1]-.05,V+.006],[-X+.06,a[1]-.05,V+.006],f),e.tx.add([-.3,o+.7,V+.01],[.3,o+.7,V+.01],[.3,o+.88,V+.01],[-.3,o+.88,V+.01],_r(0))}if(!i.van){let V=r-.36,X=r-.1,v=e.front,L=Math.min(.95,s-.35),J=v(V)-.04,N=(k,T,F,z,it,Tt)=>k.quad([T,F,it],[-T,F,it],[-T,z,it],[T,z,it],Tt);x.box(at,-L-.06,L+.06,V-.03,X+.03,J+.004,J+.5,d),e.led=[[L,V,J],[-L,V,J],[-L,X,J],[L,X,J]]}return e.wh=i.ax.map((V,X)=>({z:h+V,x:s-.15,dual:i.dual[X]})),[{o:e,L:n,off:0,h:n*.28}]}function Q_(i,t,e){let{L:n,W:s,H:r,y0:o,cab:a}=i,l=t.kind,c=t.cl,h=!!i.tr,d=h?6.1:n,f=S("#1b1e23"),u=S("#3a3f47"),p=S("#b9c0c8"),x=S(c[2]||"#f28c28"),m=-d/2,g=Bh(),w=Bh(),O=m+a/2;v0(i,w,a,()=>x,ot(x,1.05),()=>ot(x,.85),!1),M0(w,i,a,l==="truck"?S("#c0392b"):null);for(let W of["body","det","gls","glow","lamp","tail","amb"]){let V=w[W],X=g[W];for(let v=0;v<V.p.length;v+=3)X.p.push(V.p[v],V.p[v+1],V.p[v+2]+O);for(let v of V.n)X.n.push(v);for(let v of V.c)X.c.push(v)}let P=g.det;for(let W of[1,-1]){let V=(X,v,L,J,N,k,T)=>Ac(X,W,v,L,J,N,k,T);V(P,s+.008,m+.42,m+a-.4,i.wy[0]-.05,i.wy[1]+.05,f),V(g.gls,s+.014,m+.48,m+a-.46,i.wy[0],i.wy[1],S("#2b3b4a"));for(let X of[m+.4,m+a-.4])V(P,s+.008,X,X+.03,o+.1,i.wy[1],ot(x,.6));P.box(at,...W>0?[s,s+.12]:[-s-.12,-s],o-.15,o-.08,m+.5,m+1.1,p),V(P,s+.008,m+.36,m+a-.1,o+.5,o+.56,l==="truck"?S("#f2c230"):ot(x,.75))}for(let W of[-.45,.45])P.box(at,W-.07,W+.07,.72,.95,m+.6,d/2-.1,u);if(P.box(at,s-.62,s-.06,.42,.92,m+a+.25,m+a+1.35,p),P.box(at,-s+.06,-s+.55,.45,.9,m+a+.25,m+a+.95,u),g.wh=i.ax.map((W,V)=>({z:m+W,x:s-.14,dual:i.dual[V]})),l==="truck"){let W=m+a+.12,V=n/2,X=1.02,v=2.75,L=7,J=(V-W)/L,N=S(c[0]),k=S("#f2c230"),T=S("#c0392b");P.box(at,-s,s,X-.14,X,W,V,S("#2a7a3a")),g.body.box(at,-s+.03,s-.03,X,v,W,V,N);for(let z of[1,-1]){let it=(Tt,st)=>z>0?[s-.03+Tt,s-.03+st]:[-s+.03-st,-s+.03-Tt];for(let Tt=0;Tt<=L;Tt++){let st=W+Tt*J;P.box(at,...it(0,.05),X,v+.04,Math.max(W,st-.05),Math.min(V,st+.05),k)}for(let Tt of[X+.02,X+.58,X+1.14,v-.06])P.box(at,...it(0,.045),Tt,Tt+.08,W,V,Tt>v-.1?T:k);for(let Tt=0;Tt<L;Tt++)for(let st=0;st<3;st++){let It=W+(Tt+.5)*J,Rt=X+.36+st*.56,Ut=.16,Wt=z*(s-.012);qi(P,[Wt,Rt-Ut,It],[Wt,Rt,It+Ut],[Wt,Rt+Ut,It],[Wt,Rt,It-Ut],(Tt+st)%2?k:T,[0,Rt,It])}}let F=S(t.load||"#66793a");for(let z=0;z<6;z++){let Tt=Ft(W+.06,V-.1,z/6),st=Ft(W+.06,V-.1,(z+1)/6),It=Rt=>.62*Math.sqrt(je(Math.min(Rt,1-Rt)*4.8+.15));for(let Rt=0;Rt<9;Rt++){let Ut=H=>{let rt=Math.PI*H/9;return[-Math.cos(rt)*(s-.02),Math.pow(Math.sin(rt),.6)]},Wt=Ut(Rt),ct=Ut(Rt+1),zt=It(z/6),q=It((z+1)/6);qi(g.body,[Wt[0],v+Wt[1]*zt,Tt],[ct[0],v+ct[1]*zt,Tt],[ct[0],v+ct[1]*q,st],[Wt[0],v+Wt[1]*q,st],ot(F,.9+.16*((z+Rt)%2)),[0,1.5,(Tt+st)/2])}}for(let z of[W+.06,V-.1])g.body.box(at,-s+.1,s-.1,v-.1,v+.22,z-.02,z+.02,ot(F,.85));return P.box(at,-s+.05,s-.05,r-.02,r+.42,m+.35,m+.5,T),g.tx.add([s-.14,r+.05,m+.34],[-s+.14,r+.05,m+.34],[-s+.14,r+.36,m+.34],[s-.14,r+.36,m+.34],_r(1)),P.box(at,-s+.02,s-.02,X+.05,v,V-.02,V+.03,k),P.box(at,-s+.12,s-.12,X+.62,v-.1,V+.03,V+.04,N),g.tx.add([-s+.15,X+.14,V+.045],[s-.15,X+.14,V+.045],[s-.15,X+.56,V+.045],[-s+.15,X+.56,V+.045],_r(0)),g.tx.add([-.7,X+1.02,V+.045],[.7,X+1.02,V+.045],[.7,X+1.42,V+.045],[-.7,X+1.42,V+.045],_r(2)),kh(g,{...i,y0:.72},V,.56,1.1),[{o:g,L:d,off:0,h:2.6}]}P.box(at,-.5,.5,.95,1.12,m+3.9,m+5.1,f),P.box(at,-s+.1,s-.1,r,r+.7,m+.9,m+1.9,ot(x,1.02)),kh(g,{...i,y0:.72},d/2,.6,1.1);let G=Bh(),D=G.det,b=i.tr,C=-b/2,et=b/2;for(let W of[-.5,.5])D.box(at,W-.09,W+.09,.98,1.24,C+.2,et-.05,u);let j=i.tx.map(W=>C+W);for(let W of[1,-1]){let V=(X,v)=>W>0?[X,v]:[-v,-X];for(let X of[.62,.85])D.box(at,...V(s-.085,s-.035),X,X+.08,C+3.4,j[0]-.75,p);D.box(at,...V(.64,.76),.2,1,C+2.6,C+2.75,u);for(let X of j)D.box(at,...V(s-.42,s),1.1,1.14,X-.6,X+.6,f)}if(l==="cont"){let W=S(c[0]),V=1.28,X=3.98,v=1.22,L=(N,k,T)=>N>0?[v+k,v+T]:[-v-T,-v-k];G.body.box(at,-v,v,V,X,C,et,W,ot(W,1.12));let J=e?46:24;for(let N of[1,-1]){for(let F=0;F<J;F++){let z=C+.25+(F+.5)*(b-.5)/J;Ac(D,N,v+.02,z-.06,z+.06,V+.14,X-.14,ot(W,.82))}for(let F of[C,et-.16])D.box(at,...L(N,0,.03),V,X,F,F+.16,ot(W,.7));for(let F of[V,X-.13])D.box(at,...L(N,0,.03),F,F+.13,C,et,ot(W,.7));let k=N>0?[1.9,-4.6]:[-4.6,1.9],T=N>0?[-1,-4.2]:[-4.2,-1];G.tx.add([N*(v+.034),2.75,k[0]],[N*(v+.034),2.75,k[1]],[N*(v+.034),3.6,k[1]],[N*(v+.034),3.6,k[0]],_r(1)),G.tx.add([N*(v+.034),2.15,T[0]],[N*(v+.034),2.15,T[1]],[N*(v+.034),2.5,T[1]],[N*(v+.034),2.5,T[0]],_r(2))}for(let N of[-.8,-.25,.25,.8])D.box(at,N-.02,N+.02,V+.1,X-.1,et+.01,et+.05,p);D.box(at,-.01,.01,V,X,et,et+.015,f)}else{let W=e?24:14,V=t.lpg?1.15:.98,X=t.lpg?1.15:1.22,v=1.32+V,L=S(c[0]),J=S(c[1]),N=[[C,.02],[C+.06,.62],[C+.22,.88],[C+.5,1],[et-.5,1],[et-.22,.88],[et-.06,.62],[et,.02]];for(let k=0;k<N.length-1;k++)for(let T=0;T<W;T++){let F=(st,It)=>{let Rt=st/W*6.2832;return[Math.sin(Rt)*X*N[It][1],v+Math.cos(Rt)*V*N[It][1],N[It][0]]},z=st=>{let It=st/W*6.2832,Rt=k<3?-.6:k>3?.6:0,Ut=1-Math.abs(Rt)*.4;return[Math.sin(It)*Ut,Math.cos(It)*Ut,Rt]},it=Math.cos((T+.5)/W*6.2832),Tt=it<.02&&it>-.4?J:L;G.body.squad(F(T,k),F(T,k+1),F(T+1,k+1),F(T+1,k),z(T),z(T),z(T+1),z(T+1),Tt)}for(let k of[1,-1]){let T=k*(X+.02),F=k>0?[2.6,-2.6]:[-2.6,2.6],z=k>0?[et-.9,et-1.9]:[et-1.9,et-.9];G.tx.add([T*.99,v+.1,F[0]],[T*.99,v+.1,F[1]],[T*.93,v+.5,F[1]],[T*.93,v+.5,F[0]],_r(1)),G.tx.add([T,v-.38,z[0]],[T,v-.38,z[1]],[T,v+.02,z[1]],[T,v+.02,z[0]],_r(2))}for(let k=0;k<5;k++){let T=C+1+k*(b-2)/4;D.box(at,-.8,.8,1.2,1.5,T-.08,T+.08,u)}if(!t.lpg){D.box(at,-.3,.3,v+V-.02,v+V+.05,C+.6,et-.6,p);for(let k=0;k<4;k++)Gn(D,0,C+1.6+k*(b-3.2)/3,v+V,v+V+.16,.24,12,p,p)}for(let k of[-.22,.22])D.box(at,k-.02,k+.02,1.2,v+V,et+.02,et+.06,p);for(let k=1.35;k<v+V;k+=.3)D.box(at,-.22,.22,k,k+.03,et+.02,et+.06,p)}return kh(G,{...i,y0:.72},et,.6,1.15),G.tx.add([-.3,.9,et+.065],[.3,.9,et+.065],[.3,1.08,et+.065],[-.3,1.08,et+.065],_r(0)),G.wh=j.map(W=>({z:W,x:s-.14,dual:1})),[{o:g,L:d,off:n/2-d/2,h:1.6},{o:G,L:b,off:-n/2+b/2,h:3.4}]}function Sc(i,t,e,n){let s=S("#15181c"),r=S("#27313d"),o=(f,u,p)=>{for(let x of f)for(let m of[p,-p])i.box(t,x-u,x+u,0,u*2,m-.1,m+.1,s)},a=["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520","#f4f4f2","#8a1f2b"],l=S(un(a,e)),c=(f,u,p)=>{for(let x of[u,-u])i.box(t,f-.02,f+.02,p,p+.14,x-.1,x+.1,S("#d8322b"))};if(n==="auto"){let f=S("#e9c21d"),u=S("#2c7a3a");return i.box(t,-1.25,1.2,.35,1,-.62,.62,u),i.box(t,-1.2,.75,1,1.72,-.6,.6,f),i.box(t,.72,1.05,1.02,1.6,-.5,.5,r),i.box(t,-1,.5,1.12,1.6,-.62,.62,r),o([-.8],.24,.5),i.box(t,.76,1.24,0,.48,-.07,.07,s),c(-1.26,.45,.6),[1.22,.3,.75]}if(n==="scoot"){i.box(t,-.75,.6,.35,.75,-.13,.13,l),i.box(t,.45,.65,.5,1.05,-.1,.1,l),i.box(t,.45,.52,1,1.06,-.35,.35,s);for(let f of[-.65,.68])i.box(t,f-.28,f+.28,0,.56,-.06,.06,s);return i.box(t,-.35,.05,.78,1.35,-.22,.22,S(un(Qn,e))),i.box(t,-.28,0,1.38,1.66,-.13,.13,S(un(["#23272d","#c0392b","#eceff1"],e))),i.box(t,-.1,.35,.6,.8,-.2,.2,S("#2b3240")),e()<.5&&(i.box(t,-.75,-.4,.8,1.35,-.2,.2,S(un(Qn,e))),i.box(t,-.7,-.44,1.38,1.62,-.12,.12,S("#1c1a1a"))),[.66,0,.85]}if(n==="car"||n==="jeep"){let f=n==="jeep",u=f?.25:0,p=f?2.15:1.95;i.box(t,-p,p,.3+u*.3,.9+u,-.82,.82,l);let x=[[-p+.15,.9+u],[p-.95,.9+u],[p-1.55,1.45+u*1.4],[-p+(f?.2:.7),1.45+u*1.4]],m=(w,O)=>ce(t,x[w][0],x[w][1],O*(w<2?.76:.66)),g=ce(t,0,1.1,0);return qi(i,m(0,1),m(1,1),m(2,1),m(3,1),r,g),qi(i,m(0,-1),m(1,-1),m(2,-1),m(3,-1),r,g),qi(i,m(1,-1),m(1,1),m(2,1),m(2,-1),r,g),qi(i,m(0,-1),m(0,1),m(3,1),m(3,-1),r,g),qi(i,m(3,-1),m(3,1),m(2,1),m(2,-1),l,g),o([-p+.7,p-.75],f?.36:.31,.76),c(-p-.01,.62,.62+u),[p+.01,.6,.62+u]}if(n==="van")return i.box(t,-2.3,1.9,.35,2,-.85,.85,l),i.box(t,1.9,2.35,.35,1.2,-.82,.82,l),i.box(t,1.9,1.96,1.2,1.85,-.75,.75,r),i.box(t,-2.1,1.7,1.2,1.75,-.865,.865,r),o([-1.5,1.5],.34,.78),c(-2.31,.7,.7),[2.36,.6,.7];if(n==="bus"){let f=un([["#b8322c","#efe6d0"],["#f4f4f2","#2e86c1"],["#f4f4f2","#ee7d1f"],["#b8322c","#efe6d0"]],e);i.box(t,-5.4,5.4,.45,1.45,-1.22,1.22,S(f[0])),i.box(t,-5.4,5.4,1.45,3.05,-1.22,1.22,S(f[1])),i.box(t,-5.1,4.6,1.55,2.4,-1.235,1.235,r);for(let u=0;u<7;u++)i.box(t,-5+u*1.4,-4.9+u*1.4,1.55,2.4,-1.245,1.245,S(f[1]));return i.box(t,5.4,5.43,1.4,2.6,-1.1,1.1,r),o([-3.2,3],.48,1.08),c(-5.41,1,.8),[5.42,.9,.75]}let h=S(un(["#1f5fa8","#b8382e","#3c8a57","#e0a63a","#8c949e","#d9dde2"],e)),d=S(un(["#d97a1e","#eceff1","#c0392b","#2e6fb0"],e));if(e()<.3){for(let f=0;f<8;f++){let u=f/8*6.2832,p=(f+1)/8*6.2832,x=(m,g)=>ce(t,g,1.95+Math.cos(m)*.9,Math.sin(m)*1.1);qi(i,x(u,-4),x(p,-4),x(p,1.4),x(u,1.4),ot(S("#d9dde2"),.9+.1*(f%2)),ce(t,-1.3,1.95,0))}i.box(t,-4.02,-3.98,1.2,2.7,-.8,.8,S("#c9ced4")),i.box(t,-4,1.5,.8,1.05,-.6,.6,s)}else i.box(t,-4,1.5,.95,2.9+e()*.6,-1.15,1.15,h),i.box(t,-4,1.5,.78,.95,-1.1,1.1,s),i.box(t,-4.02,-4,1.1,2.6,-1,1,ot(h,.8));return i.box(t,1.6,3.5,.6,2.6,-1.12,1.12,d),i.box(t,3.5,3.53,1.6,2.4,-1,1,r),i.box(t,2.2,3.2,1.65,2.35,-1.135,1.135,r),o([-3.1,-1.9,2.6],.48,1),c(-4.02,.9,.8),[3.52,.8,.9]}var zh=55,m0=i=>i<0||$e(i,44)<.15?null:{s:(i+.15+$e(i,41)*.6)*zh,l:$e(i,42)<.6},da=(i,t="#0b6b3a",e=512,n=192)=>Is(e,n,s=>{s.fillStyle=t,s.fillRect(0,0,e,n),s.strokeStyle="#ffffff",s.lineWidth=n*.03,s.strokeRect(n*.05,n*.05,e-n*.1,n*.9),s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle",i.forEach((r,o)=>Yr(s,r,e/2,n*(o+.5+.12)/(i.length+.24),e-n*.3,n*.72/i.length))}),ty=(i,t,e)=>Is(96,128,n=>{n.fillStyle="#f4f2ea",n.fillRect(0,0,96,128),n.fillStyle=e,n.fillRect(0,0,96,44),n.fillStyle="#1b1b1e",n.textAlign="center",n.textBaseline="middle",Yr(n,i,48,66,86,20),Yr(n,String(t),48,102,80,36)}),ey=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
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
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`,g0=[[0,"Chase","Follow from behind"],[1,"Front","What the driver sees"],[8,"Back","What the guard sees, looking back down the line"],[5,"Window","Window seat. Press again for the other side"],[2,"Side","From the side"],[7,"Wheels","Down by the wheels"],[6,"Passing","Stand beside the line and watch it go by"],[3,"Aerial","From the air"],[4,"Orbit","Turn all round it"]],ny={auto:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M9 2v1M3 8h1M4.8 3.8l.7.7M13.2 3.8l-.7.7M8 19h9a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 8 13a3 3 0 0 0 0 6z"/></svg>',clear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 5v3M4.5 9l1.8 1.6M19.5 9l-1.8 1.6M8 21h8"/></svg>',rain:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 7 8a3 3 0 0 0 0 6zM8 18l-1 3M12.5 18l-1 3M17 18l-1 3"/></svg>',fog:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11h10a3 3 0 0 0 .3-6A5.5 5.5 0 0 0 7 6a2.5 2.5 0 0 0 0 5zM4 15h16M6 19h12"/></svg>'},iy='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',sy='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',ry='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',oy=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Bb(i){let t=i.get(),e=i.q,n=document.createElement("div");n.className="r3",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","3D ride: "+t.name),n.innerHTML=`<style>${ey}</style><canvas tabindex="0" role="img" aria-label="3D view of the ride. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${oy(t.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-wx></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${g0.map(([M,_,E])=>`<button type="button" data-c="${M}" aria-pressed="${!M}" title="${E}">${_}</button>`).join("")}</div></div>
   <div class="r3-h" aria-hidden="true">${e.phone?"Tap":"Click"} again to show the controls</div>
   <div class="r3-l" role="status">${i.road?"Building the road\u2026":"Building the line\u2026"}</div>`,document.body.appendChild(n);let s=M=>n.querySelector(M),r=s("canvas"),o;try{o=new Ph({canvas:r,antialias:!e.saver,powerPreference:e.saver?"low-power":"default"})}catch(M){throw n.remove(),M}let a=i.unit?R_(i.unit):null,l=i.hsr||null,c=i.road||null,h=i.metro||l?10.4:0,d=c?0:a?a.n*(a.L+Xi):i.rake?(i.rake.cars.length+1)*(Di+Xi)+Rs:16*($s+vo),f=c?-.3:-.9-h,u=c?q_:g_,p=a,x=c?45:Math.max(i.metro?62:130,Math.min(i.rake&&i.rake.goods?170:300,d/2+9)),m=x;p&&(p.c=i.unit.c);let g=e.saver?.35:e.phone?.65:1,w=e.saver?720:1200,O=e.saver?360:600,P=w,G=O;c&&(c.K=ua[c.kind]||ua.ord,c.truck=!!c.K.truck,c.city=/city/.test(c.kind)),__(l&&l.nose,l&&!l.semi,l&&l.dd),o.outputColorSpace=Ai,o.shadowMap.enabled=!e.saver,o.shadowMap.type=ao;let D=new Ya,b=new Ii(50,1,.3,4200);D.fog=new qa("#bcd3e6",220,e.saver?680:1080);let C=new ic("#dcebff","#8b8468",1.5),et=new cc("#fff2dc",2.6),j=new oc("#fff3d6",0,220,.27,1,1);if(D.add(C,et,et.target,j,j.target),!e.saver){let M=e.phone?1024:2048;et.castShadow=!0,et.shadow.mapSize.set(M,M),et.shadow.bias=-6e-4,et.shadow.normalBias=.06,et.shadow.camera.near=10,et.shadow.camera.far=700}let W={top:{value:new Ze},hor:{value:new Ze},sunC:{value:new Ze},sd:{value:new kt(0,1,0)},md:{value:new kt(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}},V=new yn(new ec(3800,32,20),new is({uniforms:W,side:Ti,depthWrite:!1,fog:!1,defines:e.saver?{}:{CL:1},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));V.renderOrder=-10,V.frustumCulled=!1,D.add(V);let X=(()=>{let M=Gh(11),_=[];for(let A=0;A<900;A++){let bt=M()*6.2832,Mt=.06+M()*.94,Vt=Math.sqrt(1-Mt*Mt);_.push(Math.cos(bt)*Vt*3600,Mt*3600,Math.sin(bt)*Vt*3600)}let E=new Xn;E.setAttribute("position",new ln(_,3));let I=new Qo(E,new oo({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));return I.renderOrder=-9,I.frustumCulled=!1,I})();D.add(X);let v=(()=>{let M=new Xn,_=180,E=[],I=[];for(let bt=0;bt<=_;bt++){let Mt=bt/_*6.2832;if(E.push(Math.sin(Mt)*1500,-1,Math.cos(Mt)*1500,Math.sin(Mt)*1500,.2+po(Math.cos(Mt)*5+20,Math.sin(Mt)*5+20),Math.cos(Mt)*1500),bt<_){let Vt=bt*2;I.push(Vt,Vt+1,Vt+2,Vt+1,Vt+3,Vt+2)}}M.setAttribute("position",new ln(E,3)),M.setIndex(I);let A=new yn(M,new ni({color:"#88aaaa",fog:!1,side:Vi,depthWrite:!1}));return A.frustumCulled=!1,A.renderOrder=-8,A})(),L=(()=>{let M=v.geometry.attributes.position.array,_=[],E=[],I=180;for(let Mt=0;Mt<=I;Mt++){let Vt=M[Mt*6],B=M[Mt*6+2],pt=M[Mt*6+4],yt=.6+.07*yr(Mt*1.3,5);if(_.push(Vt*.999,Math.min(pt,yt),B*.999,Vt*.999,Math.max(pt,yt*0+Math.min(pt,yt)),B*.999),Mt<I){let ne=Mt*2;E.push(ne,ne+1,ne+2,ne+1,ne+3,ne+2)}}let A=new Xn;A.setAttribute("position",new ln(_,3)),A.setIndex(E);let bt=new yn(A,new ni({color:"#ffffff",fog:!1,side:Vi,depthWrite:!1}));return bt.frustumCulled=!1,bt.renderOrder=-7,bt.visible=!1,bt})();D.add(v,L);let J=z_(),N=X_(),k=new ss({vertexColors:!0}),T=new ni({vertexColors:!0}),F=new ss({map:J}),z=new jo({color:"#3a4048"}),it=new dr({vertexColors:!0,roughness:.42,metalness:.08}),Tt=new ni({vertexColors:!0,transparent:!0,blending:Gr,depthWrite:!1,fog:!1}),st=new dr({vertexColors:!0,roughness:.07,metalness:.35}),It=new ni({color:"#ffffff"}),Rt=new ni({color:"#4a1a1c"}),Ut=new oo({map:N,color:"#ffe3a8",size:5,transparent:!0,blending:Gr,depthWrite:!1}),Wt=new ni({color:"#ffca7a",transparent:!0,opacity:0,blending:Gr,depthWrite:!1}),ct=new ni({color:"#ffffff"}),zt=new ni({vertexColors:!0,side:Vi}),q=new ni({color:"#ff3333"}),H=new ni({color:"#ff3333"}),rt=new ni({color:"#b0641c"}),xt=[];if(J.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),!e.saver){let M=V_();it.envMap=st.envMap=M,it.roughness=.34}let Gt=[[-1e9,"nh2"]],Pt=null,Nt="",Ot="",ht=1e3,vt=[],ee=[],_t=[],Lt=[],Z=[],ue=[],Re=0;function me(){if(Ot=t.key,qh=-1,En={i:-1,ti:-1e3,T:0},ht=1e3*Math.min(1,(l?320:c?95:150)/(t.tot/Math.max(.01,t.Lh||1))),vt=t.st.map(E=>({s:E[2]*ht,en:E[0],mr:E[1],tag:E[3]})),!c){let E=1e9;for(let I=1;I<vt.length;I++)E=Math.min(E,Math.abs(vt[I].s-vt[I-1].s));x=Math.min(m,Math.max(i.metro?62:130,E*.4))}c&&(Gt=(t.rb&&t.rb.length?t.rb:[[0,"nh2"]]).map(E=>[E[0]*ht,_o[E[1]]?E[1]:"nh2"]),Gt[0][0]=-1e9,xe=NaN),ee=t.rg.map(E=>[E[0]*ht,os[p_[E[1]]||E[1]]||os.plains]);let M=E=>vt.reduce((I,A)=>Math.abs(A.s-E)<Math.abs(I-E)?A.s:I,-1e9),_=E=>{let I=M((E[0]+E[1])/2);return I<E[0]+(E[1]-E[0])/2?E[0]=Math.max(E[0],I+x+(c?75:190)):E[1]=Math.min(E[1],I-x-(c?75:190)),E};if(c){let E=(t.rx||[]).map(I=>{let A=/tunnel|uwt/.test(I[2]),bt=(I[0]+I[1])/2*ht,Mt=je((I[1]-I[0])*ht,A?170:I[2]==="bridge"?60:130,A||I[2]==="elev"?9e3:700);return[A,I,_([bt-Mt/2,bt+Mt/2])]}).filter(I=>I[2][1]-I[2][0]>50);Lt=E.filter(I=>I[0]).map(([,I,A])=>[A[0],A[1],(I[3]||"").split(" \xB7 ")[0],I[1]-I[0]]),_t=E.filter(I=>!I[0]).map(([,I,A])=>{let bt=I[2]==="bridge"||/river|creek|sea|setu|lake/i.test(I[3]||"");return[A[0],A[1],bt?11:8,bt?"c":"f",I[3]||"",bt?50:110]}).sort((I,A)=>I[0]-A[0]),_t=_t.filter((I,A)=>!Lt.some(bt=>bt[1]>I[0]-I[5]-40&&bt[0]<I[1]+I[5]+40)&&!(A&&_t[A-1][1]+_t[A-1][5]+I[5]+10>I[0])),Z=[]}else Lt=(t.tn||[]).map(E=>{let I=(E[0]+E[1])/2*ht,A=Math.max(170,(E[1]-E[0])*ht);return _([I-A/2,I+A/2,E[2],E[1]-E[0]])}).filter(E=>E[1]-E[0]>120),_t=(t.br||[]).filter(E=>!h||E[2]).map(E=>{let I=E[3]||"",A=I&&I!=="Chenab Bridge",bt=E[2]?I?A?"v":"a":"r":"m",Mt=bt==="m"?je(E[1]*2e3,24,60):A?E[1]*2e3:je(E[1]*1e3,160,900);return _([E[0]*ht-Mt/2,E[0]*ht+Mt/2,{m:5,r:15,v:I==="Panval viaduct"?60:38,a:130}[bt],bt,I,bt==="m"?14:bt==="r"?70:bt==="v"?90:220])}).filter(E=>E[1]-E[0]>20&&!Lt.some(I=>I[1]>E[0]-E[5]-30&&I[0]<E[1]+E[5]+30)).sort((E,I)=>E[0]-I[0]),Z=(t.gt||[]).map(E=>E*ht).filter(E=>Math.abs(M(E)-E)>x+120&&!Lt.some(I=>E>I[0]-90&&E<I[1]+90)&&!_t.some(I=>E>I[0]-I[5]-30&&E<I[1]+I[5]+30));t.rg.forEach((E,I)=>{let A=E[0]*ht,bt=(I+1<t.rg.length?t.rg[I+1][0]:t.tot)*ht;if(!(bt-A<500)){if(E[1]==="subsea"){let Mt=_([A+150,bt-150,"Undersea tunnel",(bt-A)/ht]);Mt[1]-Mt[0]>200&&Lt.push(Mt)}else if(E[1]==="ocean"){let Mt=_([A+120,bt-120,15,"o","Sea bridge",90]);Mt[1]-Mt[0]>200&&(_t=_t.filter(Vt=>Vt[1]<Mt[0]-160||Vt[0]>Mt[1]+160),_t.push(Mt),Z=Z.filter(Vt=>Vt<Mt[0]-150||Vt>Mt[1]+150))}}}),Lt=Lt.filter(E=>!_t.some(I=>I[3]==="o"&&E[1]>I[0]-140&&E[0]<I[1]+140)),ue=[],ve=null,t.st.forEach((E,I)=>{E[0]==="Agra"&&ue.push([E[2]*ht+700,-330,"taj"],[E[2]*ht-900,-330,"taj"])}),Re=$e(t.st.length,Math.round(t.tot*10))*1e6|0;{let E=t.st[t.st.length-1];It.map&&It.map.dispose(),It.map=H_(E[0],E[1]),It.needsUpdate=!0}s("[data-tk]").innerHTML=t.st.slice(1,-1).map(E=>`<u style="left:${(E[2]/t.tot*100).toFixed(2)}%"></u>`).join(""),Nt=t.st[0][0]+" \u2192 "+t.st[t.st.length-1][0],s("[data-rt]").textContent=Nt}let ie=M=>{let _=0;for(;_<ee.length-1&&ee[_+1][0]<=M;)_++;let E=ee[_][1],I=ee[_+1],A=ee[_-1],bt=280;return I&&I[0]-M<bt?[E,I[1],.5*(1-(I[0]-M)/bt)]:A&&M-ee[_][0]<bt?[E,A[1],.5*(1-(M-ee[_][0])/bt)]:[E,E,0]},Ce=(M,_)=>Ft(M[0][_],M[1][_],M[2]),ve=null,Ue=[],Y=[],R=[],Et=M=>{let _=Math.floor(M/100);if(_!==ve){ve=_;let E=_*100-240,I=E+580;Ue=Lt.filter(A=>A[1]>E&&A[0]<I),Y=_t.filter(A=>A[1]+A[5]>E&&A[0]-A[5]<I),R=Z.filter(A=>A>E&&A<I)}},re=M=>{Et(M);let _=0;for(let E of Y)_=Math.max(_,gn(E[0]-E[5],E[0]+E[5]*.12,M)*(1-gn(E[1]-E[5]*.12,E[1]+E[5],M)));return _},jt=(M,_=0)=>{for(let E of Lt)if(M>E[0]-_&&M<E[1]+_)return E;return null},Me=(M,_)=>{let E=1-Math.abs(2*yr(M,_)-1),I=1-Math.abs(2*yr(M*2.1+9,_*2.1+4)-1);return Math.pow(E*.68+I*.32,1.6)};function oe(M,_,E){E=E||ie(M),Et(M);let I=Math.abs(_),A=Ce(E,"r"),bt=Ce(E,"l"),Mt=Ce(E,"sea"),Vt=Ce(E,"mt"),B=Ce(E,"tc"),pt=Ce(E,"lag"),yt=f,ne=0,Yt=null;c&&(Yt=_e(M),ne=1-gn(60,130,hn(M)[0]));let $t=c?Yt.XR+2+6*ne:13,Kt=c?Ft(14,40,ne)-Math.min(0,Yt.XL+6):31;if(_>$t?yt+=gn($t,(A>40?190:130)+$t-13,_)*A*(.25+1.1*po(M/210,_/170+3)):_<-Kt&&(yt+=gn(Kt,bt<0?170:150,I)*bt*(.25+1.1*po(M/230+40,_/180))),I>330&&(yt+=gn(330,820,I)*Ce(E,"far")*po(M/420+9,_/400)*(_>0?1-Mt:1)),Vt&&I>95&&(yt+=gn(95,560,I)*Vt*Me(M/560+(_<0?31:0),_/430+(_<0?17:0))*(_>0?1-Mt:1)),B&&yt>12){let ye=yt/42,Ne=Math.floor(ye);yt=Ft(yt,(Ne+gn(.45,.95,ye-Ne))*42,B)}if(Mt&&_>32){let ye=c?_-Math.max(0,Yt.XR-22):_;yt=Ft(yt,-6-h,gn(34,60+14*yr(M/70,5),ye)*Mt)}if(pt&&_<-36&&(yt=Ft(yt,-4.5-h,gn(38,52+10*yr(M/60,8),I)*(1-gn(150,175+30*yr(M/90,3),I))*pt)),!(Mt>.3&&_>30))for(let ye of R){let Ne=(1-gn(7,34,Math.abs(M-ye)))*(1-gn(70,170,I));Ne&&(yt=Ft(yt,-.9-h,Ne))}if(Y.length){let ye=re(M);if(ye){let Ne=15,an=0;for(let xn of Y)M>xn[0]-xn[5]&&M<xn[1]+xn[5]&&(Ne=xn[2],an=xn[3]==="o");yt=Ft(yt,-Ne+(I>300&&!an?6:0)+(Ne>20?I*.12*(.4+po(M/90,_/90)):0),ye)}}for(let ye of Ue){let Ne=Math.max(ye[0]-M,M-ye[1]);if(Ne>130)continue;let an=1-.55*gn(60,330,I),xn=Ne<=0?17+Math.min(70,-Ne*.3)*(.45+po(M/90,_/90)):17,Zn=Ne<=0?1:1-gn(0,130,Ne),Dn=Ft(yt,Math.max(yt,xn*an),Zn);if(c){let Fn=Yt.XL-2.5,Kn=Yt.XR+2.5;yt=Ne<=0?Dn:_<Fn?Ft(yt,Dn,je((Fn-_)/7)):_>Kn?Ft(yt,Dn,je((_-Kn)/7)):yt}else yt=Ne<=0?Dn:_<-6.4?Ft(yt,Dn,je((-6.4-_)/7.6)):_>11.2?Ft(yt,Dn,je((_-11.2)/6.8)):yt}let le=Ce(E,"vl");le&&_<-42&&(yt=Ft(yt,-150+60*po(M/160,_/120),le*gn(42,190,-_)*(1-gn(480,820,-_))));let ge=Ce(E,"est");return ge&&_>-330&&(yt=Ft(yt,Math.min(yt,-6-h),ge*(h?1:gn(13,24,Math.abs(_-2)))*(1-gn(250,330,-_)))),yt}let Qt=new Map,se=null;function ut(M,_,E,I){let A=pa(_),bt=Math.hypot(1,A);return[mo(_)-M.cx+E/bt,I,-(_-M.s0)+E*A/bt]}function K(M,_,E,I,A=0){let bt=ut(M,_,E,I),Mt=Math.atan2(pa(_),1)+A;return{c:M,x:bt[0],y:bt[1],z:bt[2],rx:Math.cos(Mt),rz:Math.sin(Mt)}}function wt(M,_,E,I,A,bt,Mt,Vt=15){let B=Math.max(1,Math.ceil((I-E)/Vt));for(let pt=0;pt<B;pt++){let yt=Ft(E,I,pt/B),ne=Ft(E,I,(pt+1)/B);M.quad(ut(_,ne,...A),ut(_,ne,...bt),ut(_,yt,...bt),ut(_,yt,...A),Mt)}}let te=S("#8d959e"),we=M=>{let _=M.n*M.w-M.w/2,E=_+M.m;return[-M.w/2,_,E,E+M.n*M.w,M.l,M.w]},xe=NaN,be=null;function _e(M){if(M===xe)return be;let _=0;for(;_<Gt.length-1&&Gt[_+1][0]<=M;)_++;let E=_o[Gt[_][1]],I=Gt[_+1],A=Gt[_-1],bt=E,Mt=0;I&&I[0]-M<40?(bt=_o[I[1]],Mt=.5*(1-(I[0]-M)/40)):A&&M-Gt[_][0]<40&&(bt=_o[A[1]],Mt=.5*(1-(M-Gt[_][0])/40));let Vt=we(E),B=Mt?we(bt):Vt,pt=Vt.map((yt,ne)=>Ft(yt,B[ne],Mt));return xe=M,be={L:pt[0],OR:pt[1],OL:pt[2],OE:pt[3],sh:pt[4],w:pt[5],A:E,ty:Gt[_][1],XL:pt[0]-pt[4],XR:pt[3]+pt[4],t:Mt}}let hn=M=>{let _=1e9,E=null;for(let I of vt){let A=Math.abs(I.s-M);A<_&&(_=A,E=I)}return[_,E]},de=M=>/toll/i.test(M.en)||!c.city&&/check ?naka/i.test(M.en)?"toll":c.truck?"truck":M.tag||/mall|dhaba|food/i.test(M.en)?"food":"bus";function Xe(M,_,E,I,A,bt,Mt,Vt,B,pt,yt,ne,Yt){let $t=!e.saver,Kt=(y,$,nt,lt,ft,Zt=_,tt=E,St=I,gt=15)=>{let Q=Math.max(1,Math.ceil((tt-Zt)/gt)),qt=(At,Dt)=>typeof At=="function"?At(Dt):At;for(let At=0;At<Q;At++){let Dt=Ft(Zt,tt,At/Q),fe=Ft(Zt,tt,(At+1)/Q),Ht=_e(Dt),dt=_e(fe),Ct=ut(M,fe,qt($,dt),qt(lt,dt)),ae=ut(M,fe,qt(y,dt),qt(nt,dt)),he=ut(M,Dt,qt(y,Ht),qt(nt,Ht)),Ae=ut(M,Dt,qt($,Ht),qt(lt,Ht));St.quad(Ct,ae,he,Ae,typeof ft=="function"?ft(_e((Dt+fe)/2),(Dt+fe)/2):ft)}},le=(y,$,nt,lt,ft,Zt,tt)=>Kt(y,$,nt,nt,lt,ft,Zt,tt),ge=(y,$,nt,lt,ft,Zt,tt,St,gt,Q=I)=>Q.box(K(M,y,$,0),nt,lt,ft,Zt,tt,St,gt),ye=(y,$,nt,lt,ft,Zt,tt)=>{ne(y);let St=ne(new ss({map:y,emissive:"#ffffff",emissiveMap:y,emissiveIntensity:0})),gt=new yn(ne(new ns($,nt)),St),Q=K(M,lt,ft,0);return xt.push(St),gt.rotation.y=tt-Math.atan2(Q.rz,Q.rx),gt.position.set(Q.x,Zt,Q.z),M.g.add(gt),gt},Ne=(y,$,nt,lt=8)=>{let ft=K(M,y,$,0),Zt=S("#8a929b");I.box(ft,-.08,.08,0,lt,-.08,.08,Zt),I.box(ft,nt>0?0:-2.2,nt>0?2.2:0,lt-.1,lt+.02,-.05,.05,Zt),A.box(ft,nt>0?1.4:-2.3,nt>0?2.3:-1.4,lt-.2,lt-.1,-.16,.16,[1,.9,.68]),Mt.push(...ut(M,y,$+nt*1.85,lt-.3))},an=(y,$,nt=0)=>{for(let lt=Math.ceil((_-nt)/y)*y+nt;lt<E;lt+=y)$(lt,_e(lt))},xn=(y,$=0)=>jt(y,$),Zn=y=>re(y)>.02,Dn=y=>Vt.find($=>Math.abs($.s-y)<x+12),Fn=S("#e9e6dc"),Kn=S("#eeb82e"),Rn=S("#c4c0b8"),Fs=S("#22252a"),Jn=S("#9aa2ab"),Ro=S("#6f8f46");le(y=>y.XL,y=>y.L,-.025,y=>S(y.A.sh)),le(y=>y.OE,y=>y.XR,-.025,y=>S(y.A.sh));let $n=(y,$)=>ot(S(y.A.c),.95+$e(Math.round($),3)*.1);le(y=>y.L,y=>y.OR,0,$n),le(y=>y.OL,y=>y.OE,0,$n),Kt(y=>y.XL-1.5,y=>y.XL,-.4,-.025,y=>ot(S(y.A.sh),.85)),Kt(y=>y.XR,y=>y.XR+1.5,-.025,-.4,y=>ot(S(y.A.sh),.85));for(let y=0;y<qn;y++){let $=_+y*15,nt=$+15,lt=_e($+7.5),ft=lt.A,Zt=.03;if(!ft.ln)continue;let tt=(St,gt,Q)=>le(qt=>St(qt)-gt/2,qt=>St(qt)+gt/2,Zt,Q,$,nt);ft.ln>1&&(tt(St=>St.L+.14,.12,Fn),tt(St=>St.OE-.14,.12,Fn)),ft.m&&(tt(St=>St.OR-.14,.12,Kn),tt(St=>St.OL+.14,.12,Kn)),ft.ln===3&&(tt(St=>St.OR-.1,.1,Kn),tt(St=>St.OR+.1,.1,Kn))}an(9,(y,$)=>{if(!$.A.ln||$.t>.3)return;let nt=lt=>I.up(ut(M,y,lt-.07,.03),ut(M,y,lt+.07,.03),ut(M,y+3,lt+.07,.03),ut(M,y+3,lt-.07,.03),Fn);!$.A.m&&$.A.ln!==3&&nt($.OR);for(let lt=1;lt<$.A.n;lt++)nt($.L+lt*$.w),nt($.OL+lt*$.w)});for(let y=0;y<qn;y++){let $=_+y*15,nt=$+15,lt=_e($+7.5),ft=lt.A;if(lt.OL-lt.OR<.7)continue;let Zt=(gt,Q,qt,At)=>le(gt,Q,qt,At,$,nt),tt=gt=>gt.OR,St=gt=>gt.OL;if(ft.rail){if(Zt(tt,St,.02,ot(S(ft.sh),.95)),ft===_o.nh8){let gt=Q=>(Q.OR+Q.OL)/2;Kt(Q=>gt(Q)-.3,Q=>gt(Q)-.12,0,.9,Rn,$,nt),Kt(Q=>gt(Q)+.12,Q=>gt(Q)+.3,.9,0,Rn,$,nt),Zt(Q=>gt(Q)-.12,Q=>gt(Q)+.12,.9,ot(Rn,1.05))}}else Kt(tt,tt,0,.24,Rn,$,nt),Kt(St,St,.24,0,Rn,$,nt),Zt(tt,Q=>Q.OR+.25,.24,Rn),Zt(Q=>Q.OL-.25,St,.24,Rn),Zt(Q=>Q.OR+.25,Q=>Q.OL-.25,.24,ft.m>2?Ro:ot(Rn,.9))}Vt.some(y=>de(y)==="toll")||an(5,(y,$)=>{let nt=$.OL-$.OR,lt=($.OR+$.OL)/2;if(!(nt<.7||xn(y,4)||Zn(y)&&nt>2)){if(nt>2&&!$.A.rail){if(B()<.9){let ft=ut(M,y+B()*2,lt+(B()-.5)*.8,.75);vi(I,...ft,.8+B()*.4,.6+B()*.35,ot(S(un(pt.lf,B)),.95+B()*.2),B),B()<.5&&vi(I,ft[0]+.3,ft[1]+.45,ft[2],.38,.25,S(un(["#d9487d","#e8e4da","#e07a3a"],B)),B)}}else if(nt<2){for(let ft=0;ft<4;ft++){let Zt=K(M,y+ft*1.25,lt,.24);I.box(Zt,-.03,.03,0,.95,-.03,.03,S("#2f7a4a"))}Kt(ft=>(ft.OR+ft.OL)/2-.02,ft=>(ft.OR+ft.OL)/2-.02,1,1.08,S("#2f7a4a"),y,y+5),Kt(ft=>(ft.OR+ft.OL)/2+.02,ft=>(ft.OR+ft.OL)/2+.02,1.08,1,S("#2f7a4a"),y,y+5)}}});let wi=(y,$,nt,lt)=>{Kt(ft=>y(ft)+($>0?.05:-.05),ft=>y(ft)+($>0?.05:-.05),...$>0?[.78,.48]:[.48,.78],Jn,nt,lt),Kt(ft=>y(ft)-($>0?.03:-.03),ft=>y(ft)-($>0?.03:-.03),...$>0?[.48,.78]:[.78,.48],ot(Jn,.75),nt,lt)};for(let y=0;y<qn;y++){let $=_+y*15,nt=$+15,lt=$+7.5,ft=_e(lt);if(!ft.A.rail||xn(lt,12)||Zn(lt))continue;let Zt=[];Dn(lt)||Zt.push([tt=>tt.XL-.3,1],[tt=>tt.XR+.3,-1]),ft.ty==="acx"&&Zt.push([tt=>tt.OR+.6,-1],[tt=>tt.OL-.6,1]);for(let[tt,St]of Zt){wi(tt,St,$,nt);for(let gt=0;gt<($t?4:2);gt++)ge($+2+gt*3.75,tt(ft),-.05,.05,-.3,.8,-.05,.05,ot(Jn,.7))}}for(let y=0;y<qn;y++){let $=_+y*15,nt=$+15,lt=$+7.5,ft=_e(lt);if(!(xn(lt,10)||Zn(lt))){if(ft.ty==="city"){let Zt=S("#b4aca0");Dn(lt)||le(tt=>tt.XL-13.5,tt=>tt.XL-3,-.06,ot(S("#9d968a"),1),$,nt);for(let tt of[1,0]){if(tt&&Dn(lt))continue;let St=tt?Q=>Q.XL-3:Q=>Q.XR,gt=tt?Q=>Q.XL:Q=>Q.XR+3;le(St,gt,.17,Zt,$,nt),Kt(tt?gt:St,tt?gt:St,...tt?[.17,-.02]:[-.02,.17],Rn,$,nt),Kt(tt?St:gt,tt?St:gt,...tt?[-.4,.17]:[.17,-.4],Rn,$,nt);for(let Q=0;Q<($t?8:0);Q++){let qt=$+Q*1.875,At=tt?Dt=>Dt.XL+.005:Dt=>Dt.XR-.005;Kt(At,At,...tt?[.17,-.02]:[-.02,.17],Q%2?Fs:Kn,qt,qt+1.875),le(tt?Dt=>Dt.XL-.28:Dt=>Dt.XR,tt?Dt=>Dt.XL:Dt=>Dt.XR+.28,.18,Q%2?Fs:Kn,qt,qt+1.875)}}}else if(ft.ty==="ghat"&&!Dn(lt))for(let Zt=0;Zt<6;Zt++)for(let tt of Ce(yt,"l")<0?[ft.XL-.35]:[ft.XL-.35,ft.XR+.35])ge($+1.25+Zt*2.5,tt,-.2,.2,-.5,.72,-.85,.85,Zt&1?Fn:Fs)}}for(let y=Math.floor(_/zh);y*zh<E;y++){let $=m0(y);if(!$||$.s<_||$.s>=E)continue;let nt=_e($.s);if(nt.ty!=="city"||xn($.s,10)||Zn($.s)||$.l&&vt.some(tt=>Math.abs(tt.s-$.s)<x+16)||vt.some(tt=>de(tt)==="toll"&&Math.abs(tt.s-$.s)<70))continue;let lt=K(M,$.s,$.l?nt.XL-2.45:nt.XR+2.45,.17),ft=S(["#c0392b","#1f7a4d","#1f5fa8","#d98a1f"][y&3]),Zt=S("#f4efe2");I.box(lt,-.42,.42,.45,.95,-.95,.95,ft),I.box(lt,-.48,.48,.95,1,-1.02,1.02,S("#c9cdd2"));for(let tt of[-.65,.65])I.box(lt,-.5,.5,0,.5,tt-.05,tt+.05,S("#22252a"));for(let tt of[-.95,.95])I.box(lt,-.03,.03,1,2.15,tt-.03,tt+.03,Jn);for(let tt=0;tt<4;tt++)I.box(lt,-.75,.75,2.15,2.22,-1.15+tt*.575,-.575+tt*.575,tt&1?Zt:ft);for(let[tt,St,gt]of[[-.6,.28,"#b9bec4"],[0,.16,"#e0a63a"],[.55,.22,"#8a5a35"]])I.box(lt,-.2,.2,1,1+St,tt-.2,tt+.2,S(gt));$t&&(A.box(lt,-.06,.06,2.02,2.12,-.06,.06,[1,.93,.75]),Mt.push(...ut(M,$.s,$.l?nt.XL-2.45:nt.XR+2.45,2.2)))}for(let y of["city","nh6","nh8"])an(_o[y].lamp,($,nt)=>{if(nt.ty!==y||xn($,4)||nt.OL-nt.OR<.7||Vt.some(ft=>de(ft)==="toll"&&Math.abs(ft.s-$)<30))return;let lt=(nt.OR+nt.OL)/2;Ne($,lt,-1,y==="city"?8:10),Ne($,lt,1,y==="city"?8:10)});an(45,(y,$)=>{if(!$.A.pole||xn(y,20)||Zn(y)||xn(y+45,20))return;let nt=$.XR+4.2,lt=oe(y,nt),ft=S("#9c968a"),Zt=_e(y+45),tt=Zt.XR+4.2,St=oe(y+45,tt);if(ge(y,nt,-.11,.11,lt-.5,lt+8,-.11,.11,ft),ge(y,nt,-.9,.9,lt+7.4,lt+7.52,-.05,.05,ft),!Zn(y+45)&&Zt.A.pole)for(let gt of[-.8,0,.8])for(let Q=0;Q<4;Q++){let qt=At=>ut(M,y+45*At,Ft(nt,tt,At)+gt,Ft(lt,St,At)+7.6-2.4*At*(1-At));bt.push(...qt(Q/4),...qt((Q+1)/4))}}),pt.tr>6&&an(17,(y,$)=>{if(!/state|nh2|pukka|single/.test($.ty)||xn(y,12)||Zn(y)||Dn(y)||B()<.35)return;let nt=$.XR+2+B()*1.2,lt=ut(M,y+B()*5,nt,oe(y,nt)-.1);if(u0(I,...lt,pt,B()<pt.palm*.4,B,!1),!pt.pine)for(let[ft,Zt]of[[0,"#f2efe6"],[.5,"#b8322c"],[.9,"#f2efe6"]])I.box({...at,x:lt[0],y:lt[1],z:lt[2]},-.27,.27,ft+.1,ft+.5,-.27,.27,S(Zt))});let Qr=y=>vt.find($=>$.s>y+60)||vt[vt.length-1];an(ht*(ht>400?1:Math.ceil(700/ht)),(y,$)=>{if(y<ht*.5||xn(y,6)||Zn(y)||Dn(y))return;let nt=Qr(y),lt=$.XL-($.ty==="city"?3.4:1.1),ft=/nh|acx/.test($.ty)?"#f2c230":$.ty==="pukka"||$.ty==="single"?"#ff8a1a":"#2e9d4a";ge(y,lt,-.32,.32,-.5,.92,-.14,.14,Fn),ge(y,lt,-.33,.33,.62,.93,-.145,.145,S(ft)),ye(ty(nt.en,Math.max(1,Math.round((nt.s-y)/ht)),ft),.64,.86,y-.16,lt,.47,0)}),an(3600,(y,$)=>{if(xn(y,60)||xn(y+120,60)||Zn(y)||Dn(y))return;let nt=vt.indexOf(Qr(y)),lt=vt.slice(nt,nt+2).map(ft=>ft.en+"   "+Math.max(1,Math.round((ft.s-y)/ht)));if($.A.n>1){let ft=S("#5c7a68"),Zt=$.XL-.9,tt=($.OR+$.OL)/2,St=6.1;for(let At of[Zt,tt])ge(y,At,-.16,.16,-.5,St+2.3,-.16,.16,ft);for(let At of[St+.2,St+1.9])Kt(()=>Zt,()=>tt,At,At,ft,y-.1,y+.1);let gt=K(M,y,0,0);for(let At of[St,St+1.9])I.box(gt,Zt,tt,At,At+.16,-.12,.12,ft);let Q=(Zt+tt)/2,qt=Math.min(7,(tt-Zt)*.75);I.box(gt,Q-qt/2-.05,Q+qt/2+.05,St-.1,St+2.35,-.1,.14,ft),ye(da(lt,"#0b6b3a",768,256),qt,2.4,y-.16,Q,St+1.12,0)}else{let ft=$.XL-2;for(let Zt of[-1.1,1.1])ge(y,ft+Zt,-.05,.05,-.5,3.3,-.05,.05,Jn);ge(y,ft,-1.45,1.45,1.95,3.3,.02,.06,Jn),ye(da(lt,"#0b6b3a",512,224),2.8,1.26,y,ft,2.63,0)}},2100);for(let y of _t){let $=y[5],nt=Math.max(y[0]-$,_),lt=Math.min(y[1]+$,E);if(lt<=nt)continue;let ft=gt=>gt.XL-.1,Zt=gt=>gt.XR+.1,tt=y[3]==="f",St=(gt,Q)=>{Kt(gt,gt,...Q>0?[.95,-.03]:[-.03,.95],Rn,nt,lt);let qt=At=>gt(At)-Q*.28;Kt(qt,qt,...Q>0?[-1.5,.95]:[.95,-1.5],ot(Rn,.93),nt,lt),le(Q>0?qt:gt,Q>0?gt:qt,.95,ot(Rn,1.06),nt,lt)};St(ft,1),St(Zt,-1),Kt(gt=>Zt(gt)+.28,gt=>ft(gt)-.28,-1.5,-1.5,ot(Rn,.6),nt,lt);for(let gt=Math.ceil(nt/6)*6;gt<lt;gt+=6){let Q=_e(gt),qt=Math.min(oe(gt,Q.XL-1),oe(gt,Q.XR+1));if(qt>-3.4){let At=Dt=>Dt;for(let[Dt,fe]of[[Q.XL-.38,-1],[Q.XR+.38,1]]){let Ht=_e(Math.min(lt,gt+6)),dt=fe<0?Ht.XL-.38:Ht.XR+.38;Kt(()=>At(Dt),()=>At(Dt),...fe<0?[-4,-1.4]:[-1.4,-4],ot(Rn,.88),gt,Math.min(lt,gt+6),I,6)}}else if(Math.round(gt/6)%5===0){let At=(Q.XL+Q.XR)/2,Dt=(Q.XR-Q.XL)/2,fe=Dt>9?3:2;for(let Ht=0;Ht<fe;Ht++)ge(gt,At+(Ht-(fe-1)/2)*Dt*.75,-.8,.8,qt-2,-2.4,-.8,.8,ot(Rn,.92));ge(gt,At,-Dt,Dt,-2.4,-1.5,-1.1,1.1,Rn)}}for(let gt=Math.ceil(nt/30)*30;gt<lt;gt+=30)!/city|nh6|nh8/.test(_e(gt).ty)&&y[1]-y[0]>90&&Ne(gt+15,_e(gt+15).XL-.24,1,8);if(tt){let gt=(y[0]+y[1])/2,Q=(qt,At)=>Ce(yt,"lag")>.05?Math.max(oe(qt,At),-1.3):oe(qt,At);if(gt>=_&&gt<E&&!/sea|metro/i.test(y[4]||"")){let qt=Q(gt,0)+.1,At=S("#45454b");for(let Dt=-170;Dt<170;Dt+=8.5)I.up(ut(M,gt-5,Dt,Q(gt-5,Dt)+.2),ut(M,gt-5,Dt+8.5,Q(gt-5,Dt+8.5)+.2),ut(M,gt+5,Dt+8.5,Q(gt+5,Dt+8.5)+.2),ut(M,gt+5,Dt,Q(gt+5,Dt)+.2),At);for(let Dt=0;Dt<7;Dt++){let fe=-70+B()*150,Ht=B()<.5;Sc(I,K(M,gt+(Ht?2.4:-2.4),fe,Q(gt,fe)+.14,Ht?0:Math.PI),B,un(["car","auto","scoot","van","bus"],B))}}}}for(let y of Yt){let $=_e((y[0]+y[1])/2),nt=$.OL-$.OR>2,lt=nt?[[$.XL-.5,$.OR+.6],[$.OL-.6,$.XR+.5]]:[[$.XL-.5,$.XR+.5]],ft=Math.max(y[0],_),Zt=Math.min(y[1],E),tt=4,St=new De,gt=0,Q=lt.map(([At,Dt])=>{let fe=(At+Dt)/2,Ht=(Dt-At)/2,dt=Math.min(3.6,Ht*.62),Ct=[[At,-.4],[At,1.5],[At,tt]];for(let ae=1;ae<10;ae++){let he=Math.PI*(1-ae/10);Ct.push([fe+Ht*Math.cos(he),tt+dt*Math.sin(he)])}return Ct.push([Dt,tt],[Dt,1.5],[Dt,-.4]),gt=Math.max(gt,tt+dt),Ct}),qt=gt+1.6;if(Zt>ft){let At=Math.max(1,Math.ceil((Zt-ft)/6));Q.forEach((Dt,fe)=>{let Ht=Dt[0][0],dt=Dt[Dt.length-1][0];for(let Ct=0;Ct<At;Ct++){let ae=Ft(ft,Zt,Ct/At),he=Ft(ft,Zt,(Ct+1)/At),Ae=(ae+he)/2,ke=Math.abs((Ae%18+18)%18-9)/9,He=Math.max(0,1-Math.min(Ae-y[0],y[1]-Ae)/40);for(let pe=0;pe<Dt.length-1;pe++){let Ye=Dt[pe],tn=Dt[pe+1],Pn=(Ye[1]+tn[1])/2,_n=.24+.5*(1-ke)*Math.max(.35,1-Math.abs(Pn-4.2)/6)+He*.3;St.quad(ut(M,ae,...Ye),ut(M,ae,...tn),ut(M,he,...tn),ut(M,he,...Ye),ot(Pn<2.2?ii([.82,.78,.66],[.8,.84,.88],He):ii([.6,.55,.46],[.75,.8,.85],He),_n*(.94+.1*$e(Math.round(Ae),pe))))}St.up(ut(M,ae,Ht,.015),ut(M,ae,dt,.015),ut(M,he,dt,.015),ut(M,he,Ht,.015),ot([.34,.33,.32],.35+.45*(1-ke)+He*.4));for(let pe of fe?[$.OL+.14,$.OE-.14]:[$.L+.14,nt?$.OR-.14:$.OE-.14])St.up(ut(M,ae,pe-.06,.04),ut(M,ae,pe+.06,.04),ut(M,he,pe+.06,.04),ut(M,he,pe-.06,.04),[.5,.48,.42])}for(let Ct=1;Ct<$.A.n;Ct++)for(let ae of nt?[(fe?$.OL:$.L)+Ct*$.w]:[$.L+Ct*$.w,$.OL+Ct*$.w])for(let he=Math.ceil(ft/9)*9;he<Zt;he+=9)St.up(ut(M,he,ae-.07,.04),ut(M,he,ae+.07,.04),ut(M,he+3,ae+.07,.04),ut(M,he+3,ae-.07,.04),[.5,.48,.42]);for(let Ct=Math.ceil(ft/18)*18;Ct<Zt;Ct+=18)for(let ae of[Ht+.12,dt-.12])St.box(K(M,Ct,ae,0),-.1,.1,4.4,4.62,-.9,.9,[1,.93,.74])}),M.g.add(new yn(ne(St.geo()),zt))}for(let[At,Dt]of[[y[0],-1],[y[1],1]]){if(At<_||At>=E)continue;let fe=pe=>ot(S("#b0a898"),.92+$e(pe,3)*.16),Ht=At+Dt*.35,dt=(pe,Ye,tn=Ht)=>ut(M,tn,pe,Ye),Ct=(pe,Ye)=>I.quad(...Dt<0?pe:[...pe].reverse(),Ye),ae=$.XL-10,he=$.XR+10;Q.forEach(pe=>{let Ye=(pe[0][0]+pe[pe.length-1][0])/2;for(let tn=0;tn<pe.length-1;tn++){let Pn=pe[tn],_n=pe[tn+1];Math.abs(Pn[0]-_n[0])>.01&&Ct([dt(...Pn),dt(..._n),dt(_n[0],qt),dt(Pn[0],qt)],fe(tn));let fs=eo=>{let Ia=eo[0]-Ye,Oi=Math.max(0,eo[1]-tt),Bi=Math.hypot(Ia,Oi)||1;return[eo[0]+Ia/Bi*.5,eo[1]+Oi/Bi*.5]},us=At+Dt*.6;Ct([dt(...Pn,us),dt(..._n,us),dt(...fs(_n),us),dt(...fs(Pn),us)],tn&1?Fn:Fs);let to=[dt(...Pn,At),dt(..._n,At),dt(..._n,us),dt(...Pn,us)];I.quad(...Dt<0?to:to.reverse(),ot(Rn,.7))}});let Ae=[ae,...lt.flat(),he];for(let pe=0;pe<Ae.length;pe+=2)for(let Ye=-.5;Ye<qt;Ye+=(qt+.5)/5)for(let tn=0;tn<3;tn++)Ct([dt(Ft(Ae[pe],Ae[pe+1],tn/3),Ye),dt(Ft(Ae[pe],Ae[pe+1],(tn+1)/3),Ye),dt(Ft(Ae[pe],Ae[pe+1],(tn+1)/3),Ye+(qt+.5)/5),dt(Ft(Ae[pe],Ae[pe+1],tn/3),Ye+(qt+.5)/5)],fe(tn*7+Math.round(Ye*9)+pe));let ke=K(M,At,(ae+he)/2,0),He=(he-ae)/2;I.box(ke,-He-.6,He+.6,qt,qt+.8,...Dt<0?[-.6,.9]:[-.9,.6],Rn),Ct([dt(ae,qt+.7),dt(he,qt+.7),dt(he,18.4),dt(ae,18.4)],S("#6b5f52")),y[2]&&ye(p0(y[2],y[3]>=1?y[3].toFixed(1)+" km":Math.round(y[3]*100)*10+" m"),7.5,1.25,At+Dt*.66,nt?(lt[0][0]+lt[0][1])/2:(ae+he)/2,qt-.75,Dt<0?0:Math.PI)}}for(let y of Vt){let $=de(y),nt=Math.max(y.s-x,_),lt=Math.min(y.s+x,E),ft=_e(y.s),Zt=Dt=>Dt>=_&&Dt<E,tt=c.city||pt===os.city,St=S("#c9c2b4"),gt=S("#b8312f"),Q=S("#efe6d0"),qt=S("#dfe6ea");if($==="toll"){let Dt=K(M,y.s,0,0);if(Zt(y.s)){let fe=ft.XL-2.2,Ht=ft.XR+2.2;I.box(Dt,fe,Ht,5.5,6.9,-7,7,qt),I.box(Dt,fe-.1,Ht+.1,5.9,6.5,-7.1,7.1,S("#1f5fa8"));for(let Ct=fe+2;Ct<Ht-1;Ct+=4)A.box(Dt,Ct-.8,Ct+.8,5.42,5.5,-4,4,[1,.96,.85]),Mt.push(...ut(M,y.s,Ct,5.3));let dt=[];for(let Ct=0;Ct<=ft.A.n;Ct++)dt.push(Ct?ft.L+Ct*ft.w:ft.L-.35);for(let Ct=0;Ct<=ft.A.n;Ct++)dt.push(Ct<ft.A.n?ft.OL+Ct*ft.w:ft.OE+.35);for(let Ct of dt)I.box(Dt,Ct-.2,Ct+.2,0,.26,-9,9,Kn),I.box(Dt,Ct-.18,Ct+.18,0,5.5,-5.2,-4.9,Jn),I.box(Dt,Ct-.18,Ct+.18,0,5.5,4.9,5.2,Jn),I.box(Dt,Ct-.2,Ct+.2,.26,2.5,-1.1,1.1,qt),Js(A,Dt,Ct+.22,1,1.2,2.1,-.8,.8,1),Js(A,Dt,Ct-.22,-1,1.2,2.1,-.8,.8,1),I.box(Dt,Ct-.06,Ct+.06,.2,1.2,-2.6,-2.45,Kn),I.box(Dt,Ct-.05,Ct+.05,1.1,4,-2.56,-2.48,gt),A.box(Dt,Ct-.16,Ct+.16,4.6,4.9,7.05,7.2,[.2,1,.35]);ye(da([y.mr&&y.mr!==y.en?y.mr:y.en,y.en===y.mr?"TOLL PLAZA":y.en.toUpperCase()],"#1f5fa8",1024,128),Math.min(12,(Ht-fe)*.6),1.2,y.s-7.15,(ft.XL+ft.OR)/2+1,6.2,0),I.box(K(M,y.s-4,fe-9,0),-3.5,3.5,-.4,3.4,-7,7,Q)}continue}if(lt>nt&&(le($==="bus"&&tt?-9:-40,fe=>fe.XL,fe=>$==="bus"&&tt?-.02:-.05,S($==="bus"?"#8e8c86":"#a3988a"),nt,lt),$==="bus"&&(le(-8.6,-1.95,.16,St,nt,lt),Kt(-1.95,-1.95,.16,-.03,ot(St,.8),nt,lt),le(-2.15,-1.95,.17,Kn,nt,lt),Kt(-8.6,-8.6,-.05,.16,ot(St,.8),nt,lt))),$==="bus"){let Dt=Je/2-1.6;for(let Ht=0;Ht<(tt?2:3);Ht++){let dt=y.s+Dt-16+Ht*8;if(!Zt(dt))continue;let Ct=K(M,dt,0,.16),ae=tt?qt:gt;I.box(Ct,-8.3,-3.5,2.95,3.1,-4,4,ae),I.box(Ct,-3.56,-3.44,2.75,3.15,-4,4,tt?S("#1f6fb2"):Q);for(let he of[-3.6,3.6])I.box(Ct,-7.95,-7.8,0,3,he-.06,he+.06,Jn);I.box(Ct,-7.95,-7.85,tt?1.9:0,tt?2.95:2.2,-4,4,tt?qt:Q),I.box(Ct,-7.6,-7.1,.4,.48,-2.8,2.8,S("#8a5a35"));for(let he of[-2.4,2.4])I.box(Ct,-7.4,-7.3,0,.4,he-.05,he+.05,Jn);A.box(Ct,-6.4,-5.4,2.9,2.95,-1.2,1.2,[1,.95,.82]),Mt.push(...ut(M,dt,-5.9,2.9)),Ht===0&&I.box(Ct,-7.7,-4.6,.3,2.4,4.02,4.12,Jn)}if((Ht=>!!Zt(Ht))(y.s+Dt-22.5)){let Ht=y.s+Dt-22.5,dt=-6;for(let Ct of[-2,2])ge(Ht,dt+Ct,-.06,.06,0,3.9,-.06,.06,Jn);ge(Ht,dt,-2.3,2.3,2.5,3.95,.02,.08,gt),ye(da([y.mr||y.en,...y.mr&&y.mr!==y.en?[y.en.toUpperCase()]:[]],"#b8312f",512,160),4.5,1.4,Ht,dt,3.22,0);{let Ct=M.g.children[M.g.children.length-1].clone(),ae=K(M,Ht+.1,dt,0);Ct.rotation.y+=Math.PI,Ct.position.set(ae.x,3.22,ae.z),M.g.add(Ct)}}if(!tt&&Zt(y.s)){let Ht=K(M,y.s-2,-27,-.1);I.box(Ht,-5,5,0,4.6,-15,15,Q),I.box(Ht,-5.4,9,4.6,4.95,-15.6,15.6,gt);for(let dt=-13;dt<=13;dt+=5.2)I.box(Ht,8,8.3,0,4.6,dt-.15,dt+.15,Q),Js(A,Ht,5.04,1,1,3,dt-1.6,dt+1.6,B()<.8?1:.35);A.box(Ht,5.5,8.5,4.5,4.6,-12,12,[.8,.74,.6]),ye(da([(y.mr||y.en)+" \u092C\u0938\u0938\u094D\u0925\u093E\u0928\u0915"],"#b8312f",1024,96),13,1.2,y.s-2,-17.9,5.7,Math.PI/2),I.box(Ht,8.8,9,5.05,6.35,-6.6,6.6,gt);for(let dt=0;dt<3;dt++){let Ct=y.s+[-27,24,31][dt];Zt(Ct)&&Sc(I,K(M,Ct,-16-dt%2*2,-.04,dt?-.35:.35),B,"bus")}}}else{if(Zt(y.s)){let Dt=K(M,y.s,-30,-.1),fe=S($==="truck"?"#d98a3a":"#e9d9b8"),Ht=$==="food";I.box(Dt,-6,6,0,Ht?5.5:3.6,-13,13,fe),I.box(Dt,-6.6,Ht?9:10.5,Ht?5.5:3.6,Ht?5.9:3.8,-13.8,13.8,S(Ht?"#c0392b":"#7d7468"));for(let dt=-11;dt<=11;dt+=4.4)I.box(Dt,8.2,8.4,0,Ht?5.5:3.6,dt-.1,dt+.1,Jn),Js(A,Dt,6.04,1,.6,Ht?3.4:2.5,dt-1.6,dt+1.6,1),Ht||(I.box(Dt,7,9.4,.7,.76,dt-.5,dt+.5,S("#8a5a35")),xs(I,K(M,y.s-dt-1,-21.4,-.05,B()*6),B));for(let dt=-12;dt<=12;dt+=1.2)A.box(Dt,10.4,10.5,Ht?5.2:3.4,Ht?5.32:3.52,dt-.05,dt+.05,un([[1,.8,.3],[.4,1,.5],[1,.4,.4],[.5,.7,1]],B));Mt.push(...ut(M,y.s-8,-20,3.4),...ut(M,y.s+8,-20,3.4)),ye(da([y.mr&&y.mr!==y.en?y.mr:y.en,$==="truck"?"\u0922\u093E\u092C\u093E  \xB7  PARKING":"FOOD PLAZA"],$==="truck"?"#1f5fa8":"#b8312f",768,160),9,1.8,y.s,-19.2,Ht?7:4.9,Math.PI/2),I.box(Dt,10.5,10.7,Ht?5.9:3.8,Ht?8:5.9,-4.7,4.7,Jn)}for(let Dt=0;Dt<6;Dt++){let fe=y.s-36+Dt*12+B()*4;Zt(fe)&&Math.abs(fe-y.s)>5&&Sc(I,K(M,fe,-13.5-B()*2,-.03,(B()<.5?0:Math.PI)+.2),B,un($==="truck"?["truck","truck","jeep"]:["car","bus","jeep","van","car"],B))}}let At=$==="truck"?3:lt>nt?Math.round((lt-nt)/(tt?6:7)*(e.saver?.5:1)):0;for(let Dt=0;Dt<At;Dt++){let fe=nt+B()*Math.max(0,lt-nt);if(Math.abs(fe-y.s-Je*.3)<9&&$==="bus"){xs(I,K(M,fe,-6-B()*1.1,.16,B()*6.28),B);continue}xs(I,K(M,fe,$==="bus"?-4.6-B()*3:-11-B()*8,$==="bus"?.16:-.04,B()*6.28),B)}}if(pt===os.city||pt.hs>1.5&&Vt.length)for(let y of[1,0])for(let $=_+6;$<E-4;){let nt=8+B()*5,lt=$+nt/2,ft=_e(lt);if($+=nt+(B()<.25?6:.6),ft.ty==="acx"||xn(lt,60)||Zn(lt)||Dn(lt)&&y||B()<.12)continue;let Zt=1+(B()*(pt===os.city?4:2)|0),tt=3.5+Zt*3.1-3.1,St=8+B()*3,gt=y?ft.XL-(ft.ty==="city"?13.5:15):ft.XR+(ft.ty==="city"?4.6:8),Q=K(M,lt,gt,oe(lt,gt)),qt=y?-1:1,At=S(un(y0,B)),Dt=(dt,Ct)=>qt>0?[dt,Ct]:[-Ct,-dt];I.box(Q,...Dt(0,St),-.5,tt+.4,-nt/2,nt/2,At,ot(At,.8));let fe=-qt,Ht=qt>0?-.03:.03;for(let dt=-nt/2+.4,Ct=0;dt+3<nt/2+.2;dt+=3.4,Ct++)Js(A,Q,Ht,fe,.25,2.5,dt,dt+2.9,B()<.8?1:.2),I.box(Q,...Dt(-.9,0),2.75,2.85,dt-.1,dt+3,S(un(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],B))),I.box(Q,...Dt(-.14,0),2.9,3.6,dt,dt+2.9,S(un(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],B)));for(let dt=1;dt<Zt;dt++)for(let Ct=-nt/2+1;Ct<nt/2-1.4;Ct+=2.6)Js(A,Q,Ht,fe,.9+dt*3.1,2.3+dt*3.1,Ct,Ct+1.3,B()<.6?1:.25);for(let dt=1;dt<Zt;dt++)B()<.6&&I.box(Q,...Dt(-.9,0),dt*3.1+.35,dt*3.1+.45,-nt/2+.6,nt/2-.6,ot(At,.85))}}function cn(){let M=c.K,_=M.truck?Q_(M,c,gi):K_(M,c),E=nn(j_(M,c,gi&&!e.phone)),I=nn(new dr({map:E,alphaTest:.45,roughness:.4,metalness:.05,envMap:it.envMap}));Pt=I;for(let A of _){let bt=A.o,Mt=new ai,Vt=(pt,yt,ne)=>{let Yt=new yn(nn(pt),yt);return Yt.castShadow=ne>0,Yt.receiveShadow=ne>=0,Mt.add(Yt),Yt};for(let[pt,yt,ne]of[[bt.body,it,1],[bt.det,it,0],[bt.tx,I,1],[bt.gls,st,0],[bt.glow,Tt,-1],[bt.lamp,ct,-1],[bt.tail,H,-1],[bt.amb,rt,-1]])pt.empty||Vt(pt.geo(),yt,ne);if(bt.led){let pt=new Xn,yt=[];for(let ne of[0,1,2,0,2,3])yt.push(...bt.led[ne]);pt.setAttribute("position",new ln(yt,3)),pt.setAttribute("uv",new ln([0,0,1,0,1,1,0,0,1,1,0,1],2)),Vt(pt,It,-1)}let B={g:Mt,off:A.off,h:A.h,leaf:[]};for(let[pt,yt,ne]of bt.doors||[]){let Yt=Vt(yt.geo(),it,0);Yt.position.set(-M.W-.06,0,pt),Yt.userData.k=ne,B.leaf.push(Yt)}for(let pt of bt.gate||[])mt.push(B.off-pt);D.add(Mt),jn.push(B);for(let pt of bt.wh)for(let yt of[1,-1])ya.push({c:B,z:pt.z,x:yt*(pt.x-(pt.dual?.13:0)),r:M.r,w:pt.dual?1.9:1})}Ds=new Ws(nn(Y_(gi?30:16).geo()),Jt,ya.length),Ds.frustumCulled=!1,Ds.castShadow=!0,D.add(Ds),Ei.push(Ds)}function Ie(M){let _={i:M,s0:M*Bn,cx:mo(M*Bn),g:new ai,own:[],T:[]},E=_.s0,I=E+Bn,A=new De,bt=new De,Mt=[],Vt=[],B=Gh(Re+M*7919),pt=ie(E+Bn/2),yt=B()<pt[2]?pt[1]:pt[0],ne=vt.filter(y=>y.s+x+60>E&&y.s-x-60<I),Yt=y=>(_.own.push(y),y),$t=S("#e2cf9c"),Kt=S("#7d7866"),le=S("#6b5f52"),ge=S("#f3f7fb"),ye=S("#8d8560"),Ne=[];for(let y=0;y<=qn;y++)Ne.push(E+Bn*y/qn);let an=Lt.filter(y=>y[1]>E-40&&y[0]<I+40);for(let y of an)for(let $ of[y[0],y[1]])$>E+.1&&$<I-.1&&Ne.push($-.002,$+.002);Ne.sort((y,$)=>y-$);let xn=Ne.map(y=>{let $=ie(y);return u.map(nt=>ut(_,y,nt,oe(y,nt,$)))});for(let y=0;y<Ne.length-1;y++){if(Ne[y+1]-Ne[y]<.01)continue;let $=(Ne[y]+Ne[y+1])/2,nt=Ne[y+1]-Ne[y],lt=Math.min(qn-1,Math.floor(($-E)/Bn*qn)),ft=ie($),Zt=re($),tt=Zt>.15&&Y.some(Q=>(Q[2]>20||Q[3]==="f")&&$>Q[0]-Q[5]&&$<Q[1]+Q[5]),St=Ce(ft,"sea"),gt=Ce(ft,"lag");for(let Q=0;Q<u.length-1;Q++){let qt=(u[Q]+u[Q+1])/2,At=xn[y][Q],Dt=xn[y][Q+1],fe=xn[y+1][Q+1],Ht=xn[y+1][Q],dt=$e(M*qn+lt,Q+50)<ft[2]?ft[1]:ft[0],Ct=dt.fld&&Math.abs(qt)>28&&$e(Math.floor($/45),Q*3+1)<dt.fld?$e(Math.floor($/60),Q+9):$e(M*qn+lt,Q),ae=(At[1]+Dt[1]+fe[1]+Ht[1])/4,he=Math.max(Math.abs(At[1]-Dt[1])/(u[Q+1]-u[Q]),Math.abs(At[1]-Ht[1])/nt),Ae=ot(S(dt.g[Ct*dt.g.length|0]),.93+$e(M*qn+lt,Q+7)*.14);(!dt.fld||dt.mt>300)&&(Ae=ii(Ae,S(dt.g[0]),.82)),St>.5&&qt>28&&ae<-1.3-h?Ae=ot($t,.95+$e(lt,Q)*.08):gt>.5&&qt<-30&&ae<-2-h||Zt>.15&&!tt?Ae=ye:he>.95?Ae=ii(dt.mt>200||dt.tc?le:Kt,Ae,.15+$e(lt+M*qn,Q)*.35):qt>-14&&qt<18&&ae<2&&(Ae=ot(Ae,.9)),dt.sn&&ae>dt.sn*(.8+.4*$e(M*qn+lt,Q+3))&&(Ae=he>1.3?ii(Ae,ge,.45):ot(ge,.93+$e(lt,Q)*.07)),A.up(At,Dt,fe,Ht,Ae)}}if(Ce(pt,"est")>.05)for(let y=0;y<qn;y++)for(let[$,nt]of[[-340,-120],[-120,-30],[-30,38]]){let lt=E+Bn*y/qn,ft=lt+Bn/qn;A.up(ut(_,lt,$,-2.5-h),ut(_,lt,nt,-2.5-h),ut(_,ft,nt,-2.5-h),ut(_,ft,$,-2.5-h),ot(S($<-200?"#2f93a8":"#3f9cae"),.94+$e(M*qn+y,$)*.13))}if(Ce(pt,"sea")>.05){for(let y=0;y<qn;y++)for(let[$,nt]of[[38,80],[80,200],[200,420],[420,900]]){let lt=E+Bn*y/qn,ft=lt+Bn/qn;A.up(ut(_,lt,$,-2.5-h),ut(_,lt,nt,-2.5-h),ut(_,ft,nt,-2.5-h),ut(_,ft,$,-2.5-h),ot(S($<50?"#58b3b4":$<120?"#2f93a8":"#1f7596"),.94+$e(M*qn+y,$)*.13))}if(B()<.45){let y=K(_,E+B()*Bn,170+B()*260,-2.5-h,B()*6),$=[ce(y,0,1.2,-2.5),ce(y,0,1.2,3),ce(y,0,8,0)],nt=S("#f5f0e4");A.box(y,-1.1,1.1,0,1,-4,4,S(un(["#b8433a","#2f5f8f","#e0a63a"],B))),A.tri($[0],$[1],$[2],nt),A.tri($[1],$[0],$[2],nt)}}if(Ce(pt,"vr")&&(M%7+7)%7===3){let y=K(_,E+40,330,-2.5-h),$=S("#6e6157");for(let lt=0;lt<7;lt++){let ft=ce(y,(B()-.5)*70,0,(B()-.5)*60);vi(A,ft[0],ft[1],ft[2],16+B()*12,6+B()*4,$,B)}js.temple(A,{...y,y:y.y+7},B);let nt={...ce(y,30,0,10)};A.box(y,24,34,0,14,-5,5,S("#9a8f82")),A.box(y,27,31,14,38,-2,2,S("#8e8070"));{let lt=ce(y,29,40,0);vi(A,...lt,2.2,2.6,S("#8e8070"),B)}}if(Ce(pt,"lag")>.05&&Ce(pt,"est")<.5){for(let y=0;y<qn;y+=2){let $=E+Bn*y/qn,nt=$+Bn/qn*2;A.up(ut(_,$,-230,-2.1-h),ut(_,$,-34,-2.1-h),ut(_,nt,-34,-2.1-h),ut(_,nt,-230,-2.1-h),ot(S("#5d9a96"),.94+$e(M,y)*.12))}if(B()<.35){let y=K(_,E+B()*Bn,-80-B()*50,-2.1-h,B()*.6),$=S("#8a6a45");A.box(y,-2,2,0,1,-8,8,S("#4a3524")),A.box(y,-1.7,1.7,1,2.6,-5.5,6,$),A.gable(y,-2.1,2.1,2.6,1,-6,6.5,S("#b08d5c"),$)}}for(let y of _t){let $=y[5],nt=y[2],lt=y[3],ft=Math.max(y[0]-$,E),Zt=Math.min(y[1]+$,I);if(Zt<=ft)continue;if(lt!=="f")if(nt<20)for(let[At,Dt]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])A.up(ut(_,ft,At,-nt*.8),ut(_,ft,Dt,-nt*.8),ut(_,Zt,Dt,-nt*.8),ut(_,Zt,At,-nt*.8),ot(S("#3f86a0"),.95+$e(M,At)*.1));else{let At=(y[0]+y[1])/2,Dt=Math.min(16,(y[1]-y[0])*.16);for(let fe=0;fe<2;fe++){let Ht=Math.max(ft,At-Dt+fe*Dt),dt=Math.min(Zt,At+fe*Dt);if(dt>Ht)for(let[Ct,ae]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])A.up(ut(_,Ht,Ct,-nt+Math.max(Math.abs(Ct),0)*.11+1.4),ut(_,Ht,ae,-nt+Math.abs(ae)*.11+1.4),ut(_,dt,ae,-nt+Math.abs(ae)*.11+1.4),ut(_,dt,Ct,-nt+Math.abs(Ct)*.11+1.4),ot(S("#6fa9b4"),.95+fe*.06))}}if(h||c)continue;let tt=lt==="m"?4:30,St=Math.max(y[0]-tt,E),gt=Math.min(y[1]+tt,I),Q=S(lt==="a"?"#8f9aa4":"#6f7c8a"),qt=S("#bdb6a8");if(!(gt<=St))if(lt==="v"){let At=(Dt,fe,Ht,dt,Ct)=>{wt(A,_,St,gt,[fe,Ht],[fe,dt],Ct),wt(A,_,St,gt,[Dt,dt],[Dt,Ht],Ct),wt(A,_,St,gt,[fe,dt],[Dt,dt],ot(Ct,1.08))};if(At(-3.6,-3.3,-1.1,.5,qt),At(8,8.3,-1.1,.5,qt),wt(A,_,St,gt,[8,-.95],[-3.3,-.95],ot(qt,.8)),y[2]>50){wt(A,_,St,gt,[8.3,-3.4],[8.3,-1.1],qt),wt(A,_,St,gt,[-3.6,-1.1],[-3.6,-3.4],qt),wt(A,_,St,gt,[-3.6,-3.4],[8.3,-3.4],ot(qt,.7));for(let Dt=Math.ceil((St-y[0])/40)*40+y[0];Dt<gt;Dt+=40){let fe=oe(Dt,2,0);if(fe>-6)continue;let Ht=K(_,Dt,2.35,0);for(let dt=0;dt<4;dt++){let Ct=Ft(fe-2,-3.4,dt/4),ae=Ft(fe-2,-3.4,(dt+1)/4),he=3.6-dt*.45;A.box(Ht,-he,he,Ct,ae,-he*.55,he*.55,qt)}}}else for(let Ht=Math.floor((St-y[0])/16)*16+y[0];Ht<gt;Ht+=16)for(let dt=0;dt<8;dt++){let Ct=Ht+16*dt/8,ae=Ht+16*(dt+1)/8;if(Ct<St-.01||Ct>=gt)continue;let he=tn=>{let Pn=je((tn*16-8)/6.4,-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-Pn*Pn))},Ae=Math.min(oe(Ct,0),oe(ae,0))-2,ke=dt===0||dt===7,He=ke?Math.min(Ae,-4):he(dt/8),pe=ke?Math.min(Ae,-4):he((dt+1)/8),Ye=ot(S("#8d7f6d"),.92+$e(Math.round(Ct),dt)*.14);if(A.quad(ut(_,Ct,8.3,He),ut(_,ae,8.3,pe),ut(_,ae,8.3,-1.1),ut(_,Ct,8.3,-1.1),Ye),A.quad(ut(_,ae,-3.6,pe),ut(_,Ct,-3.6,He),ut(_,Ct,-3.6,-1.1),ut(_,ae,-3.6,-1.1),Ye),!ke)A.quad(ut(_,Ct,-3.6,He),ut(_,ae,-3.6,pe),ut(_,ae,8.3,pe),ut(_,Ct,8.3,He),ot(Ye,.75));else{let tn=dt?Ct:ae,Pn=dt?1:-1,_n=[ut(_,tn,-3.6,Ae),ut(_,tn,8.3,Ae),ut(_,tn,8.3,he(dt?dt/8:1/8)),ut(_,tn,-3.6,he(dt?dt/8:1/8))];A.quad(...dt?_n:_n.reverse(),ot(Ye,.8))}}}else{for(let At of[0,4.7])wt(A,_,St,gt,[At+2,-2.6],[At+2,-.3],Q),wt(A,_,St,gt,[At-2,-.3],[At-2,-2.6],Q),wt(A,_,St,gt,[At-2,-2.6],[At+2,-2.6],Q);for(let At of[-2.6,7.3])wt(A,_,St,gt,[At+.06,.75],[At-.06,.75],S("#c7ced6")),wt(A,_,St,gt,[At+.05,.65],[At+.05,.75],Q),wt(A,_,St,gt,[At-.05,.75],[At-.05,.65],Q);if(lt==="m")for(let At of[y[0]+1,(y[0]+y[1])/2,y[1]-1])At>=E&&At<I&&A.box(K(_,At,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,S("#b9b2a4"));else if(lt==="r"||lt==="o")for(let At=Math.ceil(St/30)*30;At<gt;At+=30)A.box(K(_,At,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,S("#b9b2a4"));else{let At=(y[0]+y[1])/2,Dt=(y[1]-y[0])*.36,fe=Ht=>-4-(nt-26)*Math.pow(Math.min(1,Math.abs(Ht-At)/Dt),2);for(let Ht=Math.max(E,Math.ceil((At-Dt)/10)*10);Ht<Math.min(I,At+Dt);Ht+=10)for(let dt of[-3,7.7]){let Ct=Math.min(Ht+10,At+Dt),ae=ut(_,Ht,dt,fe(Ht)),he=ut(_,Ct,dt,fe(Ct)),Ae=1.6,ke=tn=>[tn[0],tn[1]+Ae,tn[2]],He=tn=>[tn[0],tn[1]-Ae,tn[2]],pe=.9,Ye=(tn,Pn)=>[tn[0]+Pn,tn[1],tn[2]];A.quad(Ye(He(ae),pe),Ye(He(he),pe),Ye(ke(he),pe),Ye(ke(ae),pe),Q),A.quad(Ye(He(he),-pe),Ye(He(ae),-pe),Ye(ke(ae),-pe),Ye(ke(he),-pe),Q),A.up(Ye(ke(ae),-pe),Ye(ke(ae),pe),Ye(ke(he),pe),Ye(ke(he),-pe),ot(Q,1.1)),A.quad(Ye(He(ae),-pe),Ye(He(he),-pe),Ye(He(he),pe),Ye(He(ae),pe),ot(Q,.7))}for(let Ht=Math.ceil(St/30)*30;Ht<gt;Ht+=30){let dt=Math.abs(Ht-At)<Dt,Ct=dt?fe(Ht):oe(Ht,2,0)-2;if(Ct<-3.5)for(let ae of[-3,7.7])A.box(K(_,Ht,ae,0),-.7,.7,Ct,-2.6,-.7,.7,Q);dt&&Ct<-6&&A.box(K(_,Ht,2.35,0),-5.3,5.3,Ct-.5,Ct+.5,-.5,.5,Q)}}if(lt==="r"&&y[1]-y[0]>=160){let At=y[0]-5,Dt=y[1]+5,fe=Math.max(At,E),Ht=Math.min(Dt,I),dt=Ls?9.4:8.6;if(Ht>fe)for(let Ct of[-2.9,7.6])wt(A,_,fe,Ht,[Ct+.2,dt],[Ct-.2,dt],Q),wt(A,_,fe,Ht,[Ct+.2,dt-.45],[Ct+.2,dt],Q),wt(A,_,fe,Ht,[Ct-.2,dt],[Ct-.2,dt-.45],Q),wt(A,_,fe,Ht,[Ct-.2,dt-.45],[Ct+.2,dt-.45],Q);for(let Ct=At,ae=0;Ct<=Dt+.1;Ct+=10,ae++)if(!(Ct<E||Ct>=I)){for(let he of[-2.9,7.6])if(A.box(K(_,Ct,he,0),-.14,.14,-.6,dt,-.16,.16,Q),Ct+10<=Dt+.1)for(let Ae of[1,-1]){let ke=ae%2?[-.3,dt-.2]:[dt-.2,-.3],He=ut(_,Ct,he,ke[0]),pe=ut(_,Ct+10,he,ke[1]),Ye=.17,tn=[[He[0],He[1]-Ye,He[2]],[pe[0],pe[1]-Ye,pe[2]],[pe[0],pe[1]+Ye,pe[2]],[He[0],He[1]+Ye,He[2]]];A.quad(...Ae>0?tn:tn.reverse(),Q)}A.box(K(_,Ct,2.35,0),-5.2,5.2,dt-.5,dt-.1,-.12,.12,Q)}}else if(lt==="m")for(let At=Math.ceil(St/5)*5;At<gt;At+=5)for(let Dt of[-2.6,7.3])A.box(K(_,At,Dt,0),-.05,.05,-.4,.75,-.05,.05,Q)}}for(let y of c?[]:an){let $=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let Zt=1;Zt<10;Zt++){let tt=Math.PI*(1-Zt/10);$.push([2.35+5.85*Math.cos(tt),3.8+5*Math.sin(tt)])}$.push([8.2,3.8],[8.2,1.4],[8.2,-1]);let nt=Math.max(y[0],E),lt=Math.min(y[1],I),ft=new De;if(lt>nt){let Zt=Math.max(1,Math.ceil((lt-nt)/6));for(let tt=0;tt<Zt;tt++){let St=Ft(nt,lt,tt/Zt),gt=Ft(nt,lt,(tt+1)/Zt),Q=(St+gt)/2,qt=Math.abs((Q%24+24)%24-12)/12,At=Math.min(Q-y[0],y[1]-Q),Dt=Math.max(0,1-At/40);for(let fe=0;fe<$.length-1;fe++){let Ht=$[fe],dt=$[fe+1],Ct=1-Math.abs((Ht[1]+dt[1])/2-4.4)/6,ae=.16+.5*(1-qt)*Math.max(.25,Ct)+Dt*.3;ft.quad(ut(_,St,...Ht),ut(_,St,...dt),ut(_,gt,...dt),ut(_,gt,...Ht),ot(ii([.62,.55,.44],[.75,.8,.85],Dt),ae*(.94+.1*$e(Math.round(Q),fe))))}ft.up(ut(_,St,-3.5,-.9),ut(_,St,8.2,-.9),ut(_,gt,8.2,-.9),ut(_,gt,-3.5,-.9),ot([.4,.36,.3],.3+.4*(1-qt)+Dt*.4))}for(let[tt,St]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]])(tt<0?1:-1)>0?wt(ft,_,nt,lt,[tt,St+.1],[tt,St],[.05,.05,.06]):wt(ft,_,nt,lt,[tt,St],[tt,St+.1],[.05,.05,.06]);for(let tt=Math.ceil(nt/24)*24;tt<lt;tt+=24)for(let[St,gt]of[[-3.4,.14],[7.96,.14]])ft.box(K(_,tt,St,0),0,gt,4.3,4.5,-.7,.7,[1,.9,.66]);_.g.add(new yn(Yt(ft.geo()),zt))}for(let[Zt,tt]of[[y[0],-1],[y[1],1]]){if(Zt<E||Zt>=I)continue;let St=Ht=>ot(S("#a2988a"),.9+$e(Ht,3)*.2),gt=Zt+tt*.35,Q=(Ht,dt,Ct=gt)=>ut(_,Ct,Ht,dt),qt=(Ht,dt)=>A.quad(...tt<0?Ht:[...Ht].reverse(),dt),At=12.2;for(let Ht=0;Ht<$.length-1;Ht++){let dt=$[Ht],Ct=$[Ht+1];Math.abs(dt[0]-Ct[0])>.01&&qt([Q(...dt),Q(...Ct),Q(Ct[0],At),Q(dt[0],At)].map((ke,He)=>ke),St(Ht));let ae=ke=>{let He=ke[0]-2.35,pe=Math.max(0,ke[1]-3.8),Ye=Math.hypot(He,pe)||1;return[ke[0]+He/Ye*.9,ke[1]+pe/Ye*.9]},he=Zt+tt*.6;qt([Q(...dt,he),Q(...Ct,he),Q(...ae(Ct),he),Q(...ae(dt),he)],ot(S("#c9c0b0"),Ht%2?1:.9));let Ae=[Q(...dt,Zt),Q(...Ct,Zt),Q(...Ct,he),Q(...dt,he)];A.quad(...tt<0?Ae:Ae.reverse(),ot(S("#8d8474"),.8))}if(h)for(let Ht=0;Ht<7;Ht++)for(let dt=0;dt<6;dt++){let Ct=Ft(-14.5,18.5,dt/6),ae=Ft(-14.5,18.5,(dt+1)/6),he=Ft(-2-h,-1.2,Ht/7),Ae=Ft(-2-h,-1.2,(Ht+1)/7);qt([Q(Ct,he),Q(ae,he),Q(ae,Ae),Q(Ct,Ae)],St(dt*5+Ht*3))}for(let[Ht,dt]of[[-14.5,-3.5],[8.2,18.5]])for(let Ct=-1.2;Ct<At;Ct+=1.675)for(let ae=0;ae<4;ae++)qt([Q(Ft(Ht,dt,ae/4),Ct),Q(Ft(Ht,dt,(ae+1)/4),Ct),Q(Ft(Ht,dt,(ae+1)/4),Ct+1.675),Q(Ft(Ht,dt,ae/4),Ct+1.675)],St(ae*7+Math.round(Ct*9)));let Dt=K(_,Zt,2.35,0),fe=tt<0?[-.4,.9]:[-.9,.4];if(A.box(Dt,-17.2,16.6,At,At+.8,...tt<0?[-.6,.9]:[-.9,.6],S("#bdb4a4")),A.box(Dt,-14,14,At+.8,At+2.6,...tt<0?[-.1,.9]:[-.9,.1],S("#9a9082")),qt([Q(-14.5,At+.7),Q(18.5,At+.7),Q(18.5,18),Q(-14.5,18)].map((Ht,dt)=>Ht),le),y[2]){let Ht=Yt(p0(y[2],y[3]>=1?y[3].toFixed(1)+" km":Math.round(y[3]*1e3/10)*10+" m")),dt=Yt(new ss({map:Ht,emissive:"#ffffff",emissiveMap:Ht,emissiveIntensity:0})),Ct=Yt(new ns(9,1.5)),ae=new yn(Ct,dt),he=ut(_,Zt+tt*.72,2.35,10.95);xt.push(dt),ae.position.set(...he),ae.rotation.y=-Math.atan2(Dt.rz,Dt.rx)+(tt<0?0:Math.PI),_.g.add(ae)}}}for(let y of Z){if(y<E||y>=I)continue;let $=S("#4b4b50"),nt=tt=>(Ce(pt,"lag")>.05?Math.max(oe(y-3,tt),oe(y+3,tt),-1.4):oe(y,tt))+.1,lt=[];for(let tt=-260;tt<-14;tt+=12)lt.push(tt);lt.push(-14,-6.4);for(let tt=0;tt<lt.length-1;tt++)A.up(ut(_,y-3.2,lt[tt],nt(lt[tt])),ut(_,y-3.2,lt[tt+1],nt(lt[tt+1])),ut(_,y+3.2,lt[tt+1],nt(lt[tt+1])),ut(_,y+3.2,lt[tt],nt(lt[tt])),$);let ft=[11.2,18,30,60,100,170,260];for(let tt=0;tt<(Ce(ie(y),"sea")>.3?1:ft.length-1);tt++)A.up(ut(_,y-3.2,ft[tt],nt(ft[tt])),ut(_,y-3.2,ft[tt+1],nt(ft[tt+1])),ut(_,y+3.2,ft[tt+1],nt(ft[tt+1])),ut(_,y+3.2,ft[tt],nt(ft[tt])),$);for(let[tt,St,gt,Q]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])A.up(ut(_,y-3.2,tt,gt),ut(_,y-3.2,St,Q),ut(_,y+3.2,St,Q),ut(_,y+3.2,tt,gt),S("#5a5752"));for(let[tt,St]of[[-5.2,1],[10,-1]]){let gt=K(_,y,tt,-.8);A.box(gt,-.25,.25,0,1.2,St*4-.25,St*4+.25,S("#d8d4c8"));for(let Q=0;Q<8;Q++)A.box(gt,-.05,.05,1,1.12,St*4-(St>0?(Q+1)*1.02:-Q*1.02),St*4-(St>0?Q*1.02:-(Q+1)*1.02),S(Q%2?"#f4f2ec":"#c62828"));A.box(gt,-.06,.06,0,3,St*-4.6-.06,St*-4.6+.06,te);for(let Q of[-.3,.3])A.box(gt,-.16,.16,2.5,2.8,St*-4.6+Q-.14,St*-4.6+Q+.14,S("#e8382c"))}let Zt=K(_,y+9,-11,-.9);A.box(Zt,-1.8,1.8,0,2.9,-1.8,1.8,S("#e8dfc8")),A.gable(Zt,-2.2,2.2,2.9,1.1,-2.2,2.2,S("#9a4a2a"),S("#e8dfc8")),Js(bt,Zt,1.84,1,1.1,2.1,-1.2,-.1,1),xs(A,K(_,y+5.5,-7.6,-.85),B);for(let[tt,St]of Ce(ie(y),"sea")>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let gt=tt;for(let Q=0,qt=2+B()*3|0;Q<qt;Q++){let At=gt+St*2.4,Dt=K(_,y+(St<0?1.5:-1.5),At,nt(At),St<0?0:Math.PI);d0(A,Dt,B),gt+=St*7}for(let Q=0;Q<3;Q++)xs(A,K(_,y+(B()-.5)*5,tt+St*(B()*1.2-.8),nt(tt)-.05,B()*6),B)}}if(!h&&!c){let y=[],$=[],nt=[],ft=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(let St of[0,4.7])for(let gt=0;gt<8;gt++){let Q=E+Bn*gt/8,qt=Q+Bn/8;for(let At=0;At<3;At++){let Dt=ft[At],fe=ft[At+1];for(let[Ht,dt]of[[Q,Dt],[Q,fe],[qt,fe],[Q,Dt],[qt,fe],[qt,Dt]])y.push(...ut(_,Ht,St+dt[0],dt[1])),$.push(At===0?-.5:At===2?.5:0,At===1?1:.86,0),nt.push(dt[2],(Ht-E)/2.4)}}let Zt=Yt(new Xn);Zt.setAttribute("position",new ln(y,3)),Zt.setAttribute("normal",new ln($,3)),Zt.setAttribute("uv",new ln(nt,2));let tt=new yn(Zt,F);tt.receiveShadow=!0,_.g.add(tt)}if(i.unit&&i.unit.rack&&Ce(pt,"rk")>.5)for(let y of[0,4.7]){A.box(K(_,E,y,0),-.001,.001,-.3,-.29,0,.01,S("#555555")),wt(A,_,E,I,[y+.07,-.1],[y-.07,-.1],S("#6a7078")),wt(A,_,E,I,[y+.07,-.3],[y+.07,-.1],S("#4e545c")),wt(A,_,E,I,[y-.07,-.1],[y-.07,-.3],S("#4e545c"));for(let $=E;$<I;$+=.8)A.box(K(_,$,y,0),-.07,.07,-.1,.03,-.2,.2,S("#8a9098"))}let Zn=S("#9aa0a6"),Dn=S("#6e5a4a"),Fn=S("#8d959e"),Kn=S("#7a3b2c");for(let y of c?[]:[-.84,.84,3.86,5.54])wt(A,_,E,I,[y+.04,0],[y-.04,0],Zn),wt(A,_,E,I,[y+.04,-.17],[y+.04,0],Dn),wt(A,_,E,I,[y-.04,0],[y-.04,-.17],Dn);for(let y of c?[]:[E+30,E+90]){if(jt(y,3)||h&&vt.some(nt=>Math.abs(nt.s-y)<x+4))continue;let $=vt.some(nt=>Math.abs(nt.s-y)<x+8);for(let[nt,lt]of[[$?-9.3:-3.3,0],[$?13.6:8,4.7]]){let ft=K(_,y,nt,0),Zt=Math.sign(lt-nt),tt=Math.abs(lt-nt),St=(gt,Q)=>A.box(ft,Zt>0?.1:-tt-.2,Zt>0?tt+.2:-.1,gt,gt+Q,-.04,.04,Fn);A.box(ft,-.13,.13,-1.4,Mr+.8,-.13,.13,Fn),St(Mr-.05,.08),St(vr+.32,.06),A.box(ft,Zt>0?.2:-.65,Zt>0?.65:-.2,Mr-.16,Mr+.14,-.09,.09,Kn)}}for(let y of c?[]:[0,4.7])for(let $ of[E+30,E+90])for(let nt=0;nt<6;nt++){let lt=nt/6,ft=(nt+1)/6,Zt=$+60*lt,tt=$+60*ft,St=Q=>Mr-4*Q*(1-Q)*1.05,gt=(lt+ft)/2;Mt.push(...ut(_,Zt,y,St(lt)),...ut(_,tt,y,St(ft)),...ut(_,Zt,y,vr),...ut(_,tt,y,vr),...ut(_,(Zt+tt)/2,y,St(gt)),...ut(_,(Zt+tt)/2,y,vr))}if(h){let y=S("#cfcabf"),$=ot(y,.72),nt=-.9-h,lt=S("#45454b"),ft=tt=>re(tt)>.02;wt(A,_,E,I,[7.9,-.28],[-3.2,-.28],ot(y,.8));for(let[tt,St,gt,Q]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]])wt(A,_,E,I,[St,gt],[St,Q],y),wt(A,_,E,I,[tt,Q],[tt,gt],y),wt(A,_,E,I,[St,Q],[tt,Q],ot(y,1.07));wt(A,_,E,I,[8.2,-1.45],[8.2,-1.1],y),wt(A,_,E,I,[-3.5,-1.1],[-3.5,-1.45],y),wt(A,_,E,I,[5,-3.1],[8.2,-1.45],$),wt(A,_,E,I,[-3.5,-1.45],[-.3,-3.1],$),wt(A,_,E,I,[-.3,-3.1],[5,-3.1],ot($,.85));for(let tt of[-.84,.84,3.86,5.54])for(let St=E;St<I;St+=3)A.box(K(_,St+1.5,tt,0),-.3,.3,-.3,-.16,-1.05,1.05,ot(y,.7));for(let tt=Math.ceil(E/30)*30;tt<I;tt+=30){let St=K(_,tt,2.35,0),gt=ft(tt)?oe(tt,2.35)-2:nt-.4;for(let Q=0;Q<2;Q++){let qt=Q?.85:1.25,At=Q?1.45:1.1;A.box(St,-At,At,gt,-4.5,-qt,qt,y)}for(let Q=0;Q<3;Q++){let qt=1.7+Q*.85;A.box(St,-qt,qt,-4.5+Q*.48,-4.02+Q*.48,-1.25,1.25,ot(y,.97+Q*.03))}A.box(St,-1.15,1.15,nt,nt+1.1,-1.35,1.35,S("#e5c33c"))}let Zt=(tt,St,gt,Q)=>wt(A,_,E,I,[St,nt+gt],[tt,nt+gt],Q,15);if(l)!jt(E+Bn/2,40)&&re(E+Bn/2)<.02&&re(E)<.02&&re(I)<.02&&Zt(-9.2,-5.4,.1,S("#a3967c"));else{for(let[tt,St]of[[-9.6,.6],[4.1,14.3]])Zt(tt,St,.1,lt);Zt(.6,4.1,.3,S("#8f9a6a"));for(let tt of[.6,4.1])wt(A,_,E,I,tt<2?[tt,nt+.3]:[tt,nt+.1],tt<2?[tt,nt+.1]:[tt,nt+.3],S("#d9d4c6"),15);for(let[tt,St]of[[-12.6,-9.6],[14.3,17.3]]){Zt(tt,St,.26,S("#b9b1a1"));let gt=tt<0?St:tt;wt(A,_,E,I,tt<0?[gt,nt+.1]:[gt,nt+.26],tt<0?[gt,nt+.26]:[gt,nt+.1],S("#d9d4c6"),15)}for(let tt=Math.ceil(E/8)*8;tt<I;tt+=8)for(let St of[-6.2,-2.8,7.5,10.9])A.up(ut(_,tt,St-.08,nt+.13),ut(_,tt,St+.08,nt+.13),ut(_,tt+3,St+.08,nt+.13),ut(_,tt+3,St-.08,nt+.13),S("#ece8da"));for(let[tt,St]of[[-11.2,1],[15.9,-1]])for(let gt=Math.ceil(E/40)*40;gt<I;gt+=40){let Q=K(_,gt+10,tt,nt+.2);A.box(Q,-.08,.08,0,7,-.08,.08,S("#7d858e")),A.box(Q,St>0?0:-2.4,St>0?2.4:0,6.9,7.02,-.05,.05,S("#7d858e")),bt.box(Q,St>0?1.5:-2.5,St>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]),Vt.push(...ut(_,gt+10,tt+St*2,nt+7))}for(let tt=0;tt<(e.saver?2:6);tt++){let St=B()<.5?-10.2-B()*2:14.8+B()*2;xs(A,K(_,E+B()*Bn,St,nt+.26,B()*6.28),B)}}for(let tt of ne){let St=tt.s-x,gt=tt.s+x,Q=Math.max(St,E),qt=Math.min(gt,I),At=S("#d3cfc6"),Dt=S("#aab0b7"),fe=S(l?l.line:(p&&p.c||["#2A7AD0"])[0]),Ht=S("#e9ecef"),dt=S("#c9d0d6"),Ct=S("#8a929b");if(qt>Q){for(let[he,Ae,ke]of[[-9.2,-1.78,1],[6.48,13.9,0]]){wt(A,_,Q,qt,[Ae,.82],[he,.82],At),wt(A,_,Q,qt,[Ae,-1.2],[Ae,.82],Dt),wt(A,_,Q,qt,[he,.82],[he,-1.2],Dt);let He=ke?Ae-.75:he+.6;wt(A,_,Q,qt,[He+.18,.835],[He,.835],S("#f2c230"));let pe=ke?he:Ae,Ye=ke?-1:1,tn=(_n,fs,us)=>{wt(A,_,Q,qt,[pe+.07,_n],[pe+.07,fs],us),wt(A,_,Q,qt,[pe-.07,fs],[pe-.07,_n],us)};tn(.82,1.9,Ht),tn(1.9,2.1,fe),tn(4.5,4.75,fe),wt(bt,_,Q,qt,[pe+.03,2.1],[pe+.03,4.5],[.5,.62,.7]),wt(bt,_,Q,qt,[pe-.03,4.5],[pe-.03,2.1],[.5,.62,.7]);let Pn=[];for(let _n=0;_n<=7;_n++){let fs=_n/7;Pn.push([ke?Ft(pe-1.1,.2,fs):Ft(4.5,pe+1.1,fs),ke?4.55+4.3*Math.sin(fs*1.45):4.55+4.3*Math.sin((1-fs)*1.45)])}for(let _n=0;_n<7;_n++)wt(A,_,Q,qt,Pn[_n+1],Pn[_n],ot(Ht,.94+_n%2*.04)),wt(A,_,Q,qt,[Pn[_n][0],Pn[_n][1]-.14],[Pn[_n+1][0],Pn[_n+1][1]-.14],ot(dt,.9));for(let _n=Math.ceil(Q/12)*12;_n<qt;_n+=12){let fs=K(_,_n,pe,0);A.box(fs,-.14,.14,-1.2,4.8,-.14,.14,Ct);for(let to=0;to<7;to++){let eo=Pn[to],Ia=Pn[to+1],Oi=ut(_,_n,eo[0],eo[1]-.4),Bi=ut(_,_n,Ia[0],Ia[1]-.4),Cr=.07;A.quad([Oi[0],Oi[1],Oi[2]+Cr],[Bi[0],Bi[1],Bi[2]+Cr],[Bi[0],Bi[1]+.3,Bi[2]+Cr],[Oi[0],Oi[1]+.3,Oi[2]+Cr],Ct),A.quad([Bi[0],Bi[1],Bi[2]-Cr],[Oi[0],Oi[1],Oi[2]-Cr],[Oi[0],Oi[1]+.3,Oi[2]-Cr],[Bi[0],Bi[1]+.3,Bi[2]-Cr],Ct)}let us=ke?pe+3:pe-3;bt.box(K(_,_n+4,us,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]),Vt.push(...ut(_,_n+4,us,5.5)),Math.round(_n/12)%3===1&&A.box(K(_,_n+6,ke?pe+1.1:pe-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,fe)}}if(i.unit&&i.unit.ft){let he=S("#7a7264");for(let[Ae,ke]of[[-9.2,-1],[13.9,1]]){wt(A,_,Q,qt,ke>0?[Ae+.5,-5.8]:[Ae-.5,3.1],ke>0?[Ae+.5,3.1]:[Ae-.5,-5.8],he),wt(A,_,Q,qt,ke>0?[Ae-.12,3.1]:[Ae+.12,.8],ke>0?[Ae-.12,.8]:[Ae+.12,3.1],ot(he,1.1)),wt(A,_,Q,qt,ke>0?[Ae+.5,3.1]:[Ae+.12,3.1],ke>0?[Ae-.12,3.1]:[Ae-.5,3.1],ot(he,1.2));for(let He=Math.ceil(Q/2.4)*2.4;He<qt-1.4;He+=2.4)A.box(K(_,He+.7,Ae+ke*.19,0),-.31,.31,3.1,4.1,-.7,.7,ot(he,.95+$e(Math.round(He),3)*.15));for(let He of[St+3,tt.s,gt-3])if(He>=E&&He<I){let pe=K(_,He,Ae+ke*1.6,0),Ye=ce(pe,0,nt,0);di(A,...Ye,6.2-nt,3.4,2.8,he),A.box(pe,-2,2,6.1,6.3,-2,2,ot(he,1.1));for(let tn=0;tn<8;tn++){let Pn=tn*.785;A.box(yo(pe,Math.cos(Pn)*2.6,0,Math.sin(Pn)*2.6),-.5,.5,6,7.3,-.5,.5,ot(he,1.08))}A.box(pe,-.07,.07,6.2,14,-.07,.07,S("#4a3a2a")),A.box(pe,-.03,.03,11.2,13.8,.07,3.4,S("#f26a1b"))}}}wt(A,_,Q,qt,[13.9,-5.6],[13.9,-1.2],At),wt(A,_,Q,qt,[-9.2,-1.2],[-9.2,-5.6],At),wt(A,_,Q,qt,[-9.2,-5.6],[13.9,-5.6],ot(At,.6)),wt(A,_,Q,qt,[13.97,-1.6],[13.97,-1.2],fe),wt(A,_,Q,qt,[-9.27,-1.2],[-9.27,-1.6],fe);for(let[he,Ae]of[[-9.2,-1],[13.9,1]]){for(let ke=Math.ceil(Q/5)*5;ke<qt-4;ke+=5){let He=ut(_,ke+.4,he+Ae*.04,-4.7),pe=ut(_,ke+4.4,he+Ae*.04,-4.7),Ye=[He,pe,[pe[0],-2.1,pe[2]],[He[0],-2.1,He[2]]];bt.quad(...Ae>0?Ye:Ye.reverse(),[.86,.8,.62])}for(let ke=Math.ceil(Q/24)*24;ke<qt;ke+=24)A.box(K(_,ke,he-Ae*1.1,0),-.55,.55,nt,-5.6,-.55,.55,y)}let ae=Math.round((qt-Q)/5*(e.saver?.5:1));for(let he=0;he<ae;he++){let Ae=Q+B()*(qt-Q),ke=B()<.65?-7-B()*1.8:8.2+B()*5;xs(A,K(_,Ae,ke,.82,B()*6.28),B)}}for(let[ae,he]of[[St,-1],[gt,1]])if(ae>=E&&ae<I){let Ae=K(_,ae,2.35,0);for(let[ke,He]of[[-11.55,-4.2],[4.2,11.55]])A.box(Ae,ke,He,-5.6,.82,-.12,.12,At);A.box(Ae,-11.55,11.55,-5.6,-3.1,-.12,.12,At)}for(let[ae,he]of[[-9.2,-1],[13.9,1]])for(let Ae=0;Ae<12;Ae++){let ke=tt.s-10-Ae*1.5;if(ke<E||ke>=I)continue;let He=Ft(-4.6,nt,Ae/12),pe=K(_,ke,ae+he*1.5,0);A.box(pe,-1.3,1.3,He-.7,He,-.8,.8,Dt);for(let Ye of[-1.3,1.3])A.box(pe,Ye-.05,Ye+.05,He,He+1.1,-.8,.8,fe);Ae%3===0&&A.box(pe,-1.5,1.5,He+2.6,He+2.75,-2.4,2.4,Ht)}}}c&&Xe(_,E,I,A,bt,Mt,Vt,ne,B,yt,pt,Yt,an);for(let y of c?[]:ne){if(!h){let nt=Math.max(y.s-x,E),lt=Math.min(y.s+x,I);if(lt>nt){let ft=S("#c9c2b4"),Zt=S("#9d968a"),tt=S("#5b7f9d"),St=S("#dfe6ea");for(let[Q,qt,At]of[[-9.8,-1.78,1],[6.48,14.2,0]]){wt(A,_,nt,lt,[qt,.82],[Q,.82],ft),wt(A,_,nt,lt,[qt,-1],[qt,.82],Zt),wt(A,_,nt,lt,[Q,.82],[Q,-1],Zt);{let ae=At?qt-.75:Q+.6;wt(A,_,nt,lt,[ae+.16,.835],[ae,.835],S("#f2c230"))}let Dt=At?Q-.4:Q+.75,fe=At?qt-.75:qt+.4,Ht=(Dt+fe)/2,dt=Math.max(nt,y.s-95),Ct=Math.min(lt,y.s+95);Ct>dt&&(wt(A,_,dt,Ct,[fe,4.75],[Ht,5.25],tt),wt(A,_,dt,Ct,[Ht,5.25],[Dt,4.75],tt),wt(A,_,dt,Ct,[Ht,5.13],[fe,4.63],St),wt(A,_,dt,Ct,[Dt,4.63],[Ht,5.13],St),wt(A,_,dt,Ct,[fe+.01,4.5],[fe+.01,4.78],St),wt(A,_,dt,Ct,[Dt-.01,4.78],[Dt-.01,4.5],St));for(let ae=Math.ceil(nt/15)*15;ae<lt;ae+=15)if(Math.abs(ae-y.s)<96){let he=K(_,ae,Ht,.82);A.box(he,-.14,.14,0,4.3,-.14,.14,St),A.box(he,-2.6,2.6,3.75,3.87,-.06,.06,St),bt.box(he,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]),Vt.push(...ut(_,ae,Ht-1.3,4.3)),Math.round(ae/15)%2&&A.box(K(_,ae+6,Ht,.82),-.35,.35,.05,.5,-1.2,1.2,S("#3f6f8f"))}else if(!At||ae<y.s||ae>y.s+120){let he=K(_,ae,(Q+qt)/2,.82);A.box(he,-.07,.07,0,4.6,-.07,.07,Fn),bt.box(he,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]),Vt.push(...ut(_,ae,(Q+qt)/2,5.2))}}let gt=Math.round((lt-nt)/5*(e.saver?.5:1));for(let Q=0;Q<gt;Q++){let qt=nt+B()*(lt-nt),At=B()<.72?-3.1-B()*5:7.9+B()*5;(At>0||qt<y.s+84)&&xs(A,K(_,qt,At<0?Math.min(At,-7.2):At,.82,B()*6.28),B)}}if(y.s>=E&&y.s<I){let ft=yt===os.city,Zt=K(_,y.s-18,-17.5,-.9),tt=S(ft?"#e9d9b8":"#f0e4c8"),St=ft?11:6,gt=ft?34:20;A.box(Zt,-5.5,5.5,0,St,-gt,gt,tt),A.gable(Zt,-6.4,6.4,St,3,-gt-1,gt+1,S("#a6492f"),tt),A.box(Zt,5.5,6.6,St*.45,St*.45+.3,-gt,gt,S("#5b7f9d"));for(let Q=-gt+2;Q<gt-2;Q+=4)for(let qt=1.2;qt<St-1.5;qt+=3.6)Js(bt,Zt,5.54,1,qt,qt+1.9,Q,Q+1.7,B()<.8?1:.3)}}let $=(h?[[y.s-34,-8.7,1],[y.s-34,13.4,-1],[y.s+20,-8.7,1],[y.s+20,13.4,-1]]:[[y.s-88,-8.9,1],[y.s-88,13.4,-1],[y.s-20,13.4,-1],[y.s+46,-8.9,1],[y.s+46,13.4,-1],[y.s-122,-5.8,0],[y.s+126,-5.8,0]]).filter(nt=>nt[0]>=E&&nt[0]<I);if($.length){let nt=Yt(G_(y.en,y.mr)),lt=Yt(new ss({map:nt,emissive:"#ffffff",emissiveMap:nt,emissiveIntensity:0})),ft=Yt(new ns(4.6,1.44));xt.push(lt);for(let[Zt,tt,St]of $){let gt=K(_,Zt,tt,.82);for(let Q of[0,Math.PI]){let qt=new yn(ft,lt);qt.rotation.y=St*Math.PI/2-Math.atan2(gt.rz,gt.rx)+Q,qt.position.set(gt.x+Math.sin(qt.rotation.y)*.02,2.95,gt.z+Math.cos(qt.rotation.y)*.02),_.g.add(qt)}for(let Q of[-2.1,2.1])St?A.box(gt,-.06,.06,0,2.8,Q-.06,Q+.06,Fn):A.box(gt,Q-.06,Q+.06,0,2.8,-.16,-.05,Fn)}}}let Rn=Ce(pt,"sea")>.1,Fs=(y,$,nt)=>{if(re(y)>.02&&!(Math.abs($)>40&&Y.some(lt=>lt[3]==="f"||lt[2]>20&&Math.abs(y-(lt[0]+lt[1])/2)>26))||R.some(lt=>Math.abs(lt-y)<9+nt)||yt.lag&&$<-32&&$>-190)return!1;if(c){let lt=_e(y);return $>-43-nt&&$<lt.XR+16+nt&&ne.some(ft=>Math.abs(ft.s-y)<x+25)?!1:$<-16-nt-(lt.ty==="city"&&nt>3?16:0)||$>lt.XR+3+nt+(lt.ty==="city"&&nt>3?14:0)}return $>-34-nt&&$<20+nt&&ne.some(lt=>Math.abs(lt.s-y)<x+25)?!1:$<-33-nt||$>14.5+nt},Jn=(y,$)=>{for(let nt=0;nt<6;nt++){let lt=E+B()*Bn,ft=B(),Zt=c?B()<.5?-(16.1+y+ft*ft*$):_e(lt).XR+3.1+y+ft*ft*(Rn?16:$):B()<.5?-(33.1+y+ft*ft*$):14.6+y+ft*ft*(Rn?16:$);if(Fs(lt,Zt,y))return[lt,Zt]}return null},Ro=Math.round(Ce(pt,"tr")*g*(ne.length?.7:1));for(let y=0;y<Ro;y++){let $=Jn(1.5,yt.tr>100?330:260);if($){let nt=oe(...$);if(yt.sn&&nt>yt.sn*.8)continue;u0(A,...ut(_,$[0],$[1],nt-.15),yt,B()<yt.palm,B,Math.abs($[1])>90)}}for(let y=0;y<26*g;y++){let $=Jn(0,50);$&&D_(A,...ut(_,$[0],$[1],oe(...$)-.1),yt,B)}for(let y=0;y<70*g;y++){let $=E+B()*Bn,nt=c?B()<.6?_e($).XL-1.6-(_e($).ty==="city"?3:0)-B()*14:_e($).XR+1.6+(_e($).ty==="city"?3:0)+B()*6:B()<.75?-6.6-B()*24:11.4+B()*5;if(re($)>.02||jt($,1)||R.some(gt=>Math.abs(gt-$)<5)||ne.some(gt=>Math.abs(gt.s-$)<x+25))continue;let[lt,ft,Zt]=ut(_,$,nt,oe($,nt)-.05),tt=ot(S(un(yt.lf,B)),1+B()*.5),St=.3+B()*.5;for(let gt=0;gt<3;gt++){let Q=B()*6.28,qt=Math.cos(Q)*.35,At=Math.sin(Q)*.35,Dt=[lt+qt*1.4,ft+St,Zt+At*1.4];A.tri([lt-At*.4,ft,Zt+qt*.4],[lt+At*.4,ft,Zt-qt*.4],Dt,tt,[0,1,0]),A.tri([lt+At*.4,ft,Zt-qt*.4],[lt-At*.4,ft,Zt+qt*.4],Dt,tt,[0,1,0])}}for(let y=0,$=yt.hs*(.5+B());y<$;y++){let nt=Jn(6,120);nt&&F_(A,bt,K(_,nt[0],nt[1],oe(...nt),(B()-.5)*.9+(B()<.5?0:1.57)),B)}let $n={mangrove:[1.5,60,1],salt:[9,70],flamingo:[7,50],pylon:[6,120],buffalo:[1,28],paddy:[11,60],fort:[128,110,1],sheep:[8,60],cane:[9,55],mill:[30,110],banana:[5,40,1],bullock:[3,40],vine:[8,50],onionshed:[7,60],onionrow:[7,30],laterite:[4,40,1],cotton:[7,40],factory:[24,90],wtank:[8,80],fboat:[3,12],mangorow:[9,50],crates:[3,20],deepmala:[4,30],cave:[62,60,1],strawrow:[9,40],poly:[14,60],stall:[5,14],flowers:[11,60,1],wada:[17,50],buruj:[19,45],palace:[42,70],chhatri:[5,50],bamboo:[3,45,1],chital:[8,30],tigers:[2,14],safari:[3,16]},wi={lakepalace:[-105,-12],seafort:[300,90],trawler:[95,150],ghats:[-40,0]};for(let[y,$,nt]of yt.ex||[])for(let lt=0,ft=$>4&&$n[y]?$*Math.max(.5,g):$,Zt=ft*(.4+1.2*B())+B()|0;lt<Zt;lt++){let tt=$n[y],St=y==="turbine",gt=wi[y];if(gt){if(y==="ghats"&&c)continue;let At=E+B()*Bn,Dt=(y==="trawler"&&yt.est&&B()<.5?-1:1)*gt[0]+(gt[1]?B()*gt[1]*(y==="trawler"&&yt.est?.5:1):0);if(re(At)>.02||jt(At,40)||y==="ghats"&&ne.some(fe=>Math.abs(fe.s-At)<x+30))continue;js[y](A,K(_,At,Dt,y==="ghats"?.2:-2.5-h,y==="ghats"||y==="lakepalace"?0:B()*6),B,nt);continue}if(tt){let At=null;if(k_.has(y)&&yt.lag){for(let Ht=0;Ht<6&&!At;Ht++){let dt=E+B()*Bn,Ct=-(y==="mangrove"?31+B()*9:y==="salt"?178+B()*40:46+B()*26);re(dt)<.02&&!jt(dt,5)&&!ne.some(ae=>Math.abs(ae.s-dt)<x+25)&&!(c&&Ct>-45)&&(At=[dt,Ct])}if(!At&&y!=="mangrove")continue}if(At||(At=Jn(tt[0],tt[1])),!At)continue;let Dt=oe(...At);if(y==="fort"){if([-92,-46,46,92].some(dt=>re(At[0]+dt)>.02))continue;let Ht=K(_,At[0],At[1],Dt,0);Ht.gy=dt=>{let Ct=0,ae=1e9;for(let ke=-60;ke<=60;ke+=5){let He=ut(_,At[0]+ke*2,At[1],0),pe=(He[0]-dt[0])**2+(He[2]-dt[2])**2;pe<ae&&(ae=pe,Ct=At[0]+ke*2)}let he=ut(_,Ct,0,0),Ae=ut(_,Ct,1,0);return oe(Ct,(dt[0]-he[0])*(Ae[0]-he[0])+(dt[2]-he[2])*(Ae[2]-he[2]))},js.fort(A,Ht,B,nt);continue}if(!tt[2]&&Math.abs(Dt-oe(At[0],At[1]+4))>1.8)continue;let fe=y==="cane"||y==="vine"||y==="cotton"||y==="onionrow"||y==="laterite"||y==="paddy"||y==="strawrow"||y==="poly";js[y](A,K(_,At[0],At[1],y==="flamingo"&&yt.lag?-1.8-h:Dt,fe?(B()-.5)*.12:y==="cave"?At[1]>0?Math.PI:0:y==="fort"?B()*.6:(B()-.5)*.3+(B()<.5?0:1.57)),B,nt);continue}let Q=Jn(y==="rock"||y==="cow"||y==="camel"?1:y==="gopuram"||y==="dome"?14:St?120:9,St?240:y==="cow"?28:y==="rock"?70:60);if(!Q)continue;let qt=oe(...Q);Math.abs(qt-oe(Q[0],Q[1]+3))>2.4&&y!=="rock"||js[y](A,K(_,Q[0],Q[1],qt,St?(B()-.5)*.5:y==="cow"||y==="camel"||y==="rock"?B()*6.28:B()<.5?0:1.57),B,nt)}for(let y of ue)y[0]>=E&&y[0]<I&&js[y[2]](A,K(_,y[0],y[1],oe(y[0],y[1])-1),B);if(B()<Ce(pt,"wf")&&!ne.length){let y=E+20+B()*80;if(!re(y)&&!jt(y,40)){let $=[200,170,145,120,100,86,74,62,52,42,34],nt=oe(y,200),lt=1.6+B()*1.6;for(let ft=0;ft<$.length-1;ft++){let Zt=oe(y,$[ft])+.5,tt=oe(y,$[ft+1])+.5;Zt-tt>1.5&&A.up(ut(_,y-lt,$[ft],Zt),ut(_,y+lt,$[ft],Zt),ut(_,y+lt*1.2,$[ft+1],tt),ut(_,y-lt*1.2,$[ft+1],tt),ot([.86,.93,.97],.9+B()*.12))}}}for(let y=0;y<yt.tw*(e.saver?.5:1);y++){let $=Jn(12,260);$&&O_(A,bt,K(_,$[0],$[1],oe(...$),(B()-.5)*.3),B)}if(yt===os.city&&!h&&!c&&!ne.length&&!_t.some(y=>y[1]+80>E&&y[0]-80<I))for(let y of[-31,13.2]){let $=S("#b3a994");wt(A,_,E,I,[y+.12,-1],[y+.12,1.1],$,30),wt(A,_,E,I,[y-.12,1.1],[y-.12,-1],$,30),wt(A,_,E,I,[y+.12,1.1],[y-.12,1.1],ot($,1.1),30)}_.T=_.T.map(([y,$])=>{if(!se){let lt=new De;js.rotor(lt),Ei.push(se=lt.geo())}let nt=new yn(se,k);return nt.castShadow=!0,nt.position.set(y.x,y.y+63,y.z),nt.rotation.y=-Math.atan2(y.rz,y.rx),nt.userData.a=$,_.g.add(nt),nt});{let y=new yn(Yt(A.geo()),k);y.castShadow=y.receiveShadow=!0,_.g.add(y)}bt.empty||_.g.add(new yn(Yt(bt.geo()),T));let Qr=(y,$,nt)=>{let lt=Yt(new Xn);lt.setAttribute("position",new ln(y,3)),_.g.add(new $(lt,nt))};Qr(Mt,Ko,z),Vt.length&&!e.saver&&Qr(Vt,Qo,Ut),D.add(_.g),Qt.set(M,_)}function An(M){D.remove(M.g);for(let _ of M.own){_.dispose();let E=xt.indexOf(_);E>=0&&xt.splice(E,1)}Qt.delete(M.i)}function ti(M,_){let E=Math.floor((M-G)/Bn),I=Math.floor((M+P)/Bn),A=Math.floor(M/Bn);for(let bt of[...Qt.values()])(bt.i<E-1||bt.i>I+1)&&An(bt);for(let bt=0,Mt=0;bt<=I-A&&Mt<_;bt++)for(let Vt of bt?[A+bt,A-bt]:[A])Vt>=E&&Vt<=I&&!Qt.has(Vt)&&Mt<_&&(Ie(Vt),Mt++)}let Ge=i.rake||null,Ps=p?p.L:0,Ui=p?p.n:Ge?Ge.cars.length+1:16,Zr=Ge&&Ge.goods?_0:Di,tr=Ge&&Ge.goods?S_:Xi,xa=Ge&&Ge.goods?.64:Lu,cs=Ge&&Ge.dual?Rs*2+.02:Rs,Ls=Ge&&Ge.dual,vr=Ls?7.03:5.53,Mr=Ls?8.2:7.1,Je=c?(ua[c.kind]||ua.ord).L:p?Ui*Ps+(Ui-1)*Xi:Ge?cs+xa-tr+(Ui-1)*(Zr+tr)+(Ge.rear?Lu+Rs:0):Ui*$s+(Ui-1)*vo,Mo=c?(ua[c.kind]||ua.ord).fl:Ge||p?qr:1.1,Ec=c?.85:p?1.9:Ge?{hood:3.5,dual:2.25}[Ge.eng.k]||2.45:pi?yi+as*.2:1.7,jn=[],Ei=[],nn=M=>(Ei.push(M),M),_a=null,Ds=null,ya=[],Rc=0,gi=!e.saver,U=[],mt=[],Jt=new dr({vertexColors:!0,roughness:.6,metalness:.2}),Bt=Ge||p||c?[1,1,1]:Xh(i.livery)(1-.285),Xt=Bt[0]*.3+Bt[1]*.59+Bt[2]*.11,Te=!Ge&&!p&&!c&&(l?!!l.text:i.livery.wy2==null&&1-i.livery.wy-i.livery.wh>.36),Fe=new dr({map:Ge?nn(Ge.goods?(_a=T_(Ge.cars)).t:L_(Ge.name)):Te?nn(W_(Xt>.35?"#10204a":"#f6f8fb",l&&l.text)):null,transparent:!0,depthWrite:!1,roughness:.5});if(c)cn();else if(p)Ee();else if(Ge)Pe();else{let M=Mt=>{let Vt=(B,pt,yt)=>B.empty?null:[nn(B.geo()),pt,yt];return{m:[Vt(Mt.body,it,1),Vt(Mt.det,it,0),Vt(Mt.gls,st,0),Vt(Mt.glow,Tt,-1),Mt.led.length?[nn(Iu(Mt.led,.024)),It,-1]:null,Te&&Mt.name.length?[nn(Iu([1,-1].map(B=>[B,Mt.name[0][0],Mt.name[0][1],yi+.24*as,yi+.33*as]),.012)),Fe,-1]:null].filter(Boolean),r:nn(Mt.doorR.geo()),l:nn(Mt.doorL.geo()),h:Mt.lamp.empty?null:nn(Mt.lamp.geo()),t:Mt.tail.empty?null:nn(Mt.tail.geo()),bg:Mt.bg,dz:Mt.dz}},_=M(c0(i.livery,!0,gi)),E=M(c0(i.livery,!1,gi)),I=nn(Pu().geo()),A=nn(M_(gi).geo()),bt=nn(new ns(3.2,$s-2));bt.rotateX(-Math.PI/2);for(let Mt=0;Mt<Ui;Mt++){let Vt=Mt===Ui-1,B=Mt===0||Vt?_:E,pt=new ai,yt=new ai,ne=(le,ge,ye)=>{let Ne=new yn(le,ge);return Ne.castShadow=ye>0,Ne.receiveShadow=ye>=0,yt.add(Ne),Ne};for(let le of B.m)ne(...le);let Yt=ne(B.r,it,1),$t=ne(B.l,it,1);if(B.h&&ne(B.h,Mt?q:ct,-1),B.t&&ne(B.t,Mt?q:Rt,-1),(Mt===2||Mt===5)&&ne(I,it,1),Vt&&(yt.rotation.y=Math.PI),pt.add(yt),!Vt){let le=new yn(A,it);le.castShadow=le.receiveShadow=!0,le.position.z=$s/2+vo/2,pt.add(le)}for(let le of[-3.5,3.5]){let ge=new yn(bt,Wt);ge.position.set(le,-.12,0),pt.add(ge)}D.add(pt);let Kt={g:pt,d:Vt?Yt:$t,off:Je/2-$s/2-Mt*($s+vo)};jn.push(Kt);for(let le of B.bg)U.push({c:Kt,z:Vt?-le:le,ax:[-Cs,Cs],k:1});for(let le of B.dz)mt.push(Kt.off-(Vt?-le:le))}}function Ee(){let M=p,_={},E=nn(l0(gi).geo()),I=nn(Pu("#8a3a30").geo()),A=nn(new ns(3.2,Ps-2)),bt=Ui-1;A.rotateX(-Math.PI/2);for(let Mt=0;Mt<Ui;Mt++){let Vt=Mt===0?-1:Mt===bt?1:0,B=M.dz?!1:M.me?Mt===1||Ui>3&&Mt===Ui-2:Mt%3===1,pt=Vt+"|"+(B?1:0)+"|"+(Vt?0:Mt%2),yt=new ai,ne=(Kt,le,ge)=>{let ye=new yn(Kt,le);return ye.castShadow=ge>0,ye.receiveShadow=ge>=0,yt.add(ye),ye},Yt=_[pt]||(_[pt]=(()=>{let Kt=C_(M,Vt,gi,B,Mt+2),le=ge=>ge.empty?null:nn(ge.geo());return{...Kt,G:[[le(Kt.body),it,1],[le(Kt.det),it,0],[le(Kt.gls),st,0],[le(Kt.glow),Tt,-1],[le(Kt.lamp),Vt<0?ct:Rt,-1],[le(Kt.tail),Vt>0?q:Rt,-1]].filter(ge=>ge[0]),A:le(Kt.lA),B2:le(Kt.lB)}})());for(let Kt of Yt.G)ne(...Kt);if(Yt.ledP){let Kt=new Xn,le=[];for(let ge of[0,1,2,0,2,3])le.push(...Yt.ledP[ge]);Kt.setAttribute("position",new ln(le,3)),Kt.setAttribute("uv",new ln([0,0,1,0,1,1,0,0,1,1,0,1],2)),ne(nn(Kt),It,-1)}B&&ne(I,it,1),Mt<bt&&(ne(E,it,1).position.z=Ps/2+Xi/2);for(let Kt of[-3.5,3.5])ne(A,Wt,-1).position.set(Kt,-.12,0);let $t={g:yt,off:Je/2-Ps/2-Mt*(Ps+Xi),sl:Yt.A?[ne(Yt.A,it,0),ne(Yt.B2,it,0)]:null};D.add(yt),jn.push($t);for(let Kt of Yt.bg)U.push({c:$t,z:Kt,ax:[-Cs,Cs],k:1});for(let Kt of Yt.DC)mt.push($t.off-Kt)}}function Pe(){let M={},_=nn(new ns(3.2,Di-2)),E=nn(l0(gi).geo()),I=(Vt,B,pt,yt)=>{let ne=new yn(B,pt);return ne.castShadow=yt>0,ne.receiveShadow=yt>=0,Vt.add(ne),ne},A=(Vt,B,pt)=>{for(let[yt,ne,Yt]of pt)if(yt&&!yt.empty){let $t=B+pt.indexOf(pt.find(Kt=>Kt[0]===yt));I(Vt,M[$t]||(M[$t]=nn(yt.geo())),ne,Yt)}};_.rotateX(-Math.PI/2);let bt=I_(Ge.eng,gi);for(let Vt of Ge.rear?[0,1]:Ls?[0,2]:[0]){let B=new ai,pt=B;if(Vt===1&&(B.rotation.y=Math.PI),A(pt,"e",[[bt.body,it,1],[bt.det,it,1],[bt.gls,st,0],[bt.lamp,Vt?Rt:ct,-1],[bt.tail,Vt===1?q:Rt,-1],[bt.lampB,Rt,-1]]),bt.elec){let Yt=nn(Pu("#b8362a",vr).geo()),$t=I(pt,Yt,it,1);$t.position.z=Rs/2-4.2;{let Kt=new De,le=S("#b8362a"),ge=Wi+Xr;Kt.box(at,-.75,.75,ge-.05,ge+.2,-.9,.9,le);for(let ye of[-.45,.45])Kt.box(at,ye-.05,ye+.05,ge+.24,ge+.32,-.8,.75,le),Kt.box(at,ye-.03,ye+.03,ge+.34,ge+.4,-.75,.4,le);for(let ye of[-.15,.15])Kt.box(at,-.9,.9,ge+.42,ge+.48,ye-.05,ye+.05,le);I(pt,nn(Kt.geo()),it,1).position.z=-Rs/2+4.2}}let yt=new ai;yt.add(B),D.add(yt);let ne={g:yt,off:Vt===1?Rs/2-Je/2:Je/2-Rs/2-(Vt?Rs+.02:0),h:8};jn.push(ne);for(let Yt of bt.bg)U.push({c:ne,z:Yt,ax:[-ma,0,ma],k:Fu/Qs,e:1})}if(Ge.goods){Ge.cars.forEach((Vt,B)=>{let pt=A_(Vt,gi,B===Ge.cars.length-1),yt=new ai,ne=E_(pt.mk,_a.at);A(yt,"w"+B,[[pt.body,it,1],[pt.det,it,1],[pt.gls,st,0],[pt.glow,Tt,-1],[pt.tail,q,-1]]),ne&&I(yt,nn(ne),Fe,-1);let Yt={g:yt,off:Je/2-cs-xa-Zr/2-B*(Zr+tr)};D.add(yt),jn.push(Yt);for(let $t of pt.bg)U.push({c:Yt,z:$t,ax:[-Hh,Hh],k:1})});return}let Mt={};Ge.cars.forEach((Vt,B)=>{let pt=B===Ge.cars.length-1,yt=pt&&!Ge.rear,ne=B%2,Yt=Vt.id+(yt?"L":"")+(Vt.van?"":ne),$t=Mt[Yt]||(Mt[Yt]=b_(Vt,gi,yt,B+3)),Kt=new ai;if(A(Kt,"c"+Yt,[[$t.body,it,1],[$t.det,it,0],[$t.gls,st,0],[$t.glow,Tt,-1],[$t.tail,q,-1]]),$t.name.length){let ge="n"+$t.ny;I(Kt,M[ge]||(M[ge]=nn(Iu([1,-1].map(ye=>[ye,...$t.name[0],...$t.ny]),0,Vh+.02))),Fe,-1)}pt||(I(Kt,E,it,1).position.z=Di/2+Xi/2);for(let ge of[-3.5,3.5])I(Kt,_,Wt,-1).position.set(ge,-.12,0);let le={g:Kt,off:Je/2-Rs-Lu-Di/2-B*(Di+Xi),leaf:[]};if($t.leaf){let ge="l"+Yt;M[ge]=M[ge]||nn($t.leaf.geo());for(let ye of $t.DD){let Ne=I(Kt,M[ge],it,0);Ne.position.set(-Vh+.06,0,ye-xr),le.leaf.push(Ne)}}D.add(Kt),jn.push(le);for(let ge of $t.bg)U.push({c:le,z:ge,ax:[-Cs,Cs],k:1});for(let ge of $t.DD)mt.push(le.off-ge)})}let ze=new Ws(nn((Ge&&Ge.goods?w_:v_)(gi).geo()),Jt,Math.max(1,U.filter(M=>!M.e).length)),en=Ge?new Ws(nn(P_(gi).geo()),Jt,Ge.rear||Ls?4:2):null,fn=new Ws(nn(y_(gi?28:14).geo()),Jt,Math.max(1,U.reduce((M,_)=>M+_.ax.length,0))),Se=new wn,qe=new wn,Vn=0;for(let M of[ze,fn,en])M&&(M.frustumCulled=!1,M.receiveShadow=!0,D.add(M),Ei.push(M));c&&(ze.visible=fn.visible=!1),Ei.push(Jt,Fe,st,It,Rt,H,rt);let Ln=()=>{let M=t&&(t.halt>=0||t.red||t.kmh<ls*3.6/(ht/1e3)-4);H.color.set(M?"#ff2a20":"#7a1512")};function In(M){M>0&&M<20&&(Vn=(Vn+Math.min(M/Qs,.42))%6.2832);let _=0,E=0,I=0;if(Ds){Rc+=je(M,-.2,.2),ya.forEach((A,bt)=>{let Mt=A.c.g.rotation.y,Vt=Math.sin(Mt),B=Math.cos(Mt),pt=A.c.g.position;qe.makeRotationX(-(Rc/A.r)%6.2832).scale({x:A.w,y:A.r*2,z:A.r*2}),Se.makeRotationY(Mt).setPosition(pt.x+B*A.x+Vt*A.z,A.r,pt.z-Vt*A.x+B*A.z).multiply(qe),Ds.setMatrixAt(bt,Se)}),Ds.instanceMatrix.needsUpdate=!0;return}for(let A of U){let bt=A.c.g.rotation.y,Mt=Math.sin(bt),Vt=Math.cos(bt),B=A.c.g.position;Se.makeRotationY(bt).setPosition(B.x+Mt*A.z,0,B.z+Vt*A.z),A.e?en.setMatrixAt(I++,Se):ze.setMatrixAt(E++,Se),qe.makeRotationX(-Vn),A.k!==1&&qe.scale({x:1,y:A.k,z:A.k});for(let pt of A.ax){let yt=A.z+pt;Se.makeRotationY(bt).setPosition(B.x+Mt*yt,Qs*A.k,B.z+Vt*yt).multiply(qe),fn.setMatrixAt(_++,Se)}}en&&(en.instanceMatrix.needsUpdate=!0),ze.instanceMatrix.needsUpdate=fn.instanceMatrix.needsUpdate=!0}let ri=3.4,Be=[],ei=()=>Math.max(1,Be.length);{let M=Math.max(1,Math.ceil(mt.length/(e.saver?14:34)));for(let _=0;_<mt.length;_+=M)for(let E=0;E<7;E++)Be.push([_,E])}let vn=M=>{let _=new De;return M(_),nn(_.geo())},Yi=[1,1,1],li=new ss({vertexColors:!0}),Fi=(M,_)=>{let E=new Ws(M,li,_);return E.frustumCulled=!1,E.castShadow=!e.saver,E.visible=!1,E.setColorAt(0,new Ze),D.add(E),Ei.push(E),E},Gi=Fi(vn(M=>{M.box(at,-.2,.2,.8,1.4,-.12,.12,Yi),M.box(at,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5])}),ei()),Zi=Fi(vn(M=>{Gn(M,0,0,1.46,1.66,.105,8,Yi),Gn(M,0,.02,1.6,1.73,.115,8,[.09,.07,.07])}),ei()),dn=Fi(vn(M=>M.box(at,-.075,.075,-.8,.02,-.085,.085,Yi)),ei()*2),Hn=Fi(vn(M=>{M.box(at,-.05,.05,-.56,0,-.06,.06,Yi)}),ei()*2),Mi=Fi(vn(M=>{M.box(at,-.17,.17,.1,.62,-.11,.11,Yi),M.box(at,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4])}),ei()),On=[Gi,Zi,dn,Hn,Mi];Ei.push(li);let Un=c?.16:.82,En={i:-1,ti:-1e3,T:0},bi=new wn,br=new wn().makeScale(0,0,0),qh=-1;function b0(M){if(t.halt>=0||t.done){let B=t.done?t.st.length-1:t.halt,pt=t.done?1e3:t.wait?t.wait*3600:60;En.i!==B||!En.in?En={i:B,ti:t.done?ls>1?0:1e3:pt-t.left*3600,T:pt,in:1}:En.ti=t.done?En.ti+M:pt-t.left*3600}else{En.in=0;let B=-1,pt=520;vt.forEach((yt,ne)=>{let Yt=Math.abs(yt.s-Oe);Yt<pt&&(!t.stops||t.stops[ne])&&(pt=Yt,B=ne)}),B!==En.i?En={i:B,ti:B>=0&&vt[B].s<Oe-2?1e3:-1e3,T:60}:En.ti>-999&&(En.ti+=M)}let _=Be.length>0&&En.i>=0&&Math.abs(vt[En.i].s-Oe)<520&&pn!==3&&!(c&&de(vt[En.i])==="toll");for(let B of On)B.visible=_;if(!_)return;let E=En.i,I=vt[E].s,A=En.ti,bt=qh!==E,Mt=new Ze,Vt=B=>{let pt=S(B);return Mt.setRGB(pt[0],pt[1],pt[2])};Be.forEach(([B,pt],yt)=>{let ne=$n=>$e(E*131+B*17+pt*5,$n),Yt=E===0?0:1+Math.floor($e(E*7+B,3)*3),$t=E===vt.length-1?0:1+Math.floor($e(E*5+B,8)*4),Kt=pt<3,le=Kt?pt:pt-3,ge=je((En.T-ri-4)/(1+Yt+$t*1.1+1),.25,1),ye=go(I,mt[B]),Ne=$e(E,B)<.5?1:-1;if(bt){Gi.setColorAt(yt,Vt(Qn[ne(1)*Qn.length|0])),Zi.setColorAt(yt,Vt(Ni[ne(2)*Ni.length|0]));let $n=Vt(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][ne(3)*4|0]);dn.setColorAt(yt*2,$n),dn.setColorAt(yt*2+1,$n);let wi=Vt(Qn[ne(1)*Qn.length|0]).multiplyScalar(.88);Hn.setColorAt(yt*2,wi),Hn.setColorAt(yt*2+1,wi),Mi.setColorAt(yt,Vt(["#1f2a38","#7a2e2e","#2f5d50","#5b4a7a"][ne(4)*4|0]))}let an=$n=>{if(Kt){if(le>=Yt)return null;let ft=$n-ri-.3-le*ge;if(ft<0)return null;let Zt=I-(c?14:18)+(ne(5)-.5)*9,tt=-3.7-ne(6)*.6,St=1.15+ne(7)*.4;if(ft<1){let Ht=ft;return[ye+(ne(8)-.5)*.3,Ft(-1,-2.7,Ht),Ht<.42?Mo:Un]}let gt=2.2/St,Q=ft-1;if(Q<gt){let Ht=Q/gt;return[Ft(ye,ye+Math.sign(Zt-ye)*1.4,Ht),Ft(-2.7,tt,Ht),Un]}let qt=ye+Math.sign(Zt-ye)*1.4,At=Math.abs(Zt-qt),Dt=(Q-gt)*St;if(Dt<At)return[qt+Math.sign(Zt-qt)*Dt,tt,Un];let fe=Dt-At;return fe<5?[Zt,tt-fe,Un]:null}if(le>=$t)return null;let wi=($n-ri-.3-(Yt+.4)*ge)/(1.1*ge),Qr=wi<=0?0:Math.floor(wi)+gn(0,.5,wi%1),y=ft=>[ye+Ne*(.75+ft*.68),-2.75-ft%2*.1,Un],$=le-Math.min(Qr,le);if(wi>le){let ft=wi-le;if(ft>=1)return null;let Zt=y(0);return ft<.45?[Ft(Zt[0],ye,ft/.45),Ft(Zt[1],-2.45,ft/.45),Un]:[ye,Ft(-2.45,-.9,(ft-.45)/.55),ft>.62?Mo:Un]}let nt=gn(-3,2.2,$n),lt=y($);return[Ft(ye+(ne(9)-.5)*5,lt[0],nt),Ft(-3.1-ne(10)*1.5,lt[1],nt),Un]},xn=an(A);if(!xn||Math.abs(xn[0]-Oe)>420){for(let $n of[Gi,Zi,Mi])$n.setMatrixAt(yt,br);for(let $n of[dn,Hn])$n.setMatrixAt(yt*2,br),$n.setMatrixAt(yt*2+1,br);return}let Zn=an(A+.12),Dn=on(xn[0],xn[1],xn[2]+jn[0].g.position.y*0),Fn=Zn&&on(Zn[0],Zn[1],0),Kn=Fn?Math.hypot(Fn.x-Dn.x,Fn.z-Dn.z)/.12:1,Rn=Kn>.15,Fs=.9+ne(11)*.16,Jn=Fn&&Rn?Math.atan2(Fn.x-Dn.x,Fn.z-Dn.z):Math.PI/2+(A<-2?(ne(12)-.5)*2.4:0),Ro=Rn?Math.sin($i*7.5+yt)*.5:0;Se.makeRotationY(Jn).scale({x:Fs,y:Fs,z:Fs}).setPosition(Dn.x,Dn.y,Dn.z),Gi.setMatrixAt(yt,Se),Zi.setMatrixAt(yt,Se);for(let $n of[0,1]){let wi=$n?-1:1;qe.makeRotationX(Ro*wi).setPosition(wi*.1,.8,0),bi.multiplyMatrices(Se,qe),dn.setMatrixAt(yt*2+$n,bi),qe.makeRotationX(-Ro*wi*.8).setPosition(wi*.255,1.37,0),bi.multiplyMatrices(Se,qe),Hn.setMatrixAt(yt*2+$n,bi)}ne(13)<.5?(qe.makeTranslation(.36,0,Rn?-.25:0),bi.multiplyMatrices(Se,qe),Mi.setMatrixAt(yt,bi)):Mi.setMatrixAt(yt,br)}),qh=E;for(let B of On)B.instanceMatrix.needsUpdate=!0,bt&&(B.instanceColor.needsUpdate=!0)}let Yh=c?e.saver?12:30:0,Zh=c?e.saver?8:16:0,bo=Math.max(1,Yh+Zh),Cc=c?Fi(Gi.geometry,bo):null,Ic=c?Fi(Zi.geometry,bo):null,Pc=c?Fi(dn.geometry,bo*2):null,va=c?Fi(Hn.geometry,bo*2):null,Ma=c?Fi(vn(M=>{M.box(at,-.09,.09,-.02,.02,-.09,.09,[.95,.95,.92]),M.box(at,-.06,.06,.02,.09,-.06,.06,[.85,.58,.2])}),bo):null,Jh=[Cc,Ic,Pc,va,Ma],Bu=!1,ku=(M,_)=>!(_e(M).ty!=="city"||jt(M,10)||re(M)>.02);function S0(){let M=pn!==3||e.saver===!1;for(let B of Jh)B.visible=M;if(!M)return;let _=new Ze,E=B=>{let pt=S(B);return _.setRGB(pt[0],pt[1],pt[2])},I=["#2b3240","#3d3a36","#4a5568","#6a3a4a"],A=B=>{for(let pt of[Cc,Ic,Ma])pt.setMatrixAt(B,br);for(let pt of[Pc,va])pt.setMatrixAt(B*2,br),pt.setMatrixAt(B*2+1,br)},bt=(B,pt,yt,ne,Yt,$t,Kt)=>{let le=on(pt,yt,ne),ge=.9+$e(B,61)*.16,ye=$t>2,Ne=ye?11:7.2,an=$t?Math.sin($i*Ne+B*1.7)*(ye?.95:.5):0,xn=ye?Math.abs(Math.sin($i*Ne+B*1.7))*.09:0,Zn=pa(pt);Se.makeRotationY(Yt==null?0:Yt+Math.atan2(Zn,-1)-Math.PI).scale({x:ge,y:ge,z:ge}).setPosition(le.x,le.y+xn,le.z),Cc.setMatrixAt(B,Se),Ic.setMatrixAt(B,Se);let Dn=Kt?gn(-.2,.7,Math.sin($i*1.5+B*2.3)):0;for(let Fn of[0,1]){let Kn=Fn?-1:1;if(qe.makeRotationX(an*Kn).setPosition(Kn*.1,.8,0),bi.multiplyMatrices(Se,qe),Pc.setMatrixAt(B*2+Fn,bi),Kt&&!Fn){let Rn=-.95-Dn*1.15;qe.makeRotationX(Rn).scale({x:1,y:.72,z:1}).setPosition(.2,1.36,.03),bi.multiplyMatrices(Se,qe),va.setMatrixAt(B*2,bi),qe.makeTranslation(.2,1.36-Math.cos(Rn)*.4+.03,.03-Math.sin(Rn)*.4),bi.multiplyMatrices(Se,qe),Ma.setMatrixAt(B,bi)}else qe.makeRotationX(ye?-.9-an*Kn*.8:Kt?-.75:-an*Kn*.8).setPosition(Kn*.255,1.37,0),bi.multiplyMatrices(Se,qe),va.setMatrixAt(B*2+Fn,bi)}Kt||Ma.setMatrixAt(B,br)};if(!Bu){Bu=!0;for(let B=0;B<bo;B++){let pt=yt=>$e(B*97+31,yt);Cc.setColorAt(B,E(Qn[pt(1)*Qn.length|0])),Ic.setColorAt(B,E(Ni[pt(2)*Ni.length|0])),Ma.setColorAt(B,_.setRGB(1,1,1));for(let yt of[0,1])Pc.setColorAt(B*2+yt,E(I[pt(3)*4|0])),va.setColorAt(B*2+yt,E(Qn[pt(1)*Qn.length|0]).multiplyScalar(.88))}for(let B of Jh)B.instanceColor.needsUpdate=!0}let Mt=210;for(let B=0;B<Yh;B++){let pt=an=>$e(B*53+11,an),yt=B%6===5,ne=B%6===2,Yt=pt(1)<.5?1:-1,$t=yt?2.7+pt(2)*.8:1.05+pt(2)*.5,Kt=Oe-70+((pt(3)*Mt+Yt*$t*$i-Oe)%Mt+Mt)%Mt,le=pt(4)<.55;if(!ku(Kt)){A(B);continue}let ge=_e(Kt),ye=le?ge.XL-.5-pt(5)*.85:ge.XR+.5+pt(5)*.85,Ne=.17;if(le){let an=0;for(let xn of vt)de(xn)==="bus"&&(an=Math.max(an,gn(x+16,x,Math.abs(xn.s-Kt))));an>0&&(ye=Ft(ye,-8.3,an),ye<ge.XL-3&&(Ne=an>=1?.16:-.06))}bt(B,Kt,ye,Ne,Yt>0?0:Math.PI,$t,ne)}let Vt=Math.round(Oe/zh);for(let B=0;B<Zh/4;B++){let pt=Vt-1+B,yt=m0(pt),ne=(pt%4+4)%4;for(let Yt=0;Yt<4;Yt++){let $t=Yh+(ne*4+Yt)%Zh;if(!yt||!ku(yt.s)||yt.l&&vt.some(Ne=>Math.abs(Ne.s-yt.s)<x+16)||vt.some(Ne=>de(Ne)==="toll"&&Math.abs(Ne.s-yt.s)<70)){A($t);continue}let Kt=_e(yt.s),le=yt.l?-1:1,ge=yt.l?Kt.XL:Kt.XR,ye=yt.l?Math.PI/2:-Math.PI/2;Yt===0?bt($t,yt.s,ge+le*3.35,0,-ye,0,1):bt($t,yt.s+(Yt-2)*.95,ge+le*(1.55+$e(pt,Yt+50)*.25),.17,ye+(Yt-2)*.45*le,0,1)}}for(let B of Jh)B.instanceMatrix.needsUpdate=!0}let Lc=[],w0=7;if(c){let M=new ss({vertexColors:!0});Ei.push(M);let _={city:["auto","car","scoot","car","bus","van","scoot","car"],x:["car","truck","car","jeep","bus","truck","car","van"],v:["car","scoot","jeep","truck","auto","bus","scoot","van"]},E=e.saver?8:22,I=c.kind==="city"||c.kind==="ecity";for(let A=0;A<E+3;A++){let bt=0,Mt=()=>$e(A*13+7+w0,++bt),Vt=A>=E?_.x:I?_.city:A%3?_.x:_.v,B=Vt[A%8],pt=new De,yt=Sc(pt,{...at},Mt,B),ne=new ai,Yt=new yn(nn(pt.geo()),M),$t=new De,Kt=new De;Yt.castShadow=!0,ne.add(Yt);for(let ye of yt[1]?[yt[1],-yt[1]]:[0])$t.box(at,yt[0],yt[0]+.03,yt[2],yt[2]+.14,ye-.12,ye+.12,[1,1,1]);ne.add(new yn(nn($t.geo()),ct)),D.add(ne);let le=A>=E,ge=le||A%5>2;Lc.push({m:ne,ty:B,own:le?A-E+1:0,fw:ge,j:A%3+(A%7===3?1:0),v:(ge?1:-1)*((B==="auto"||B==="scoot"?9:B==="truck"||B==="bus"?13:18)+$e(A,4)*5),q:$e(A,9)*700,gap:0})}}else if(i.metro){let M=new ss({vertexColors:!0}),_=E=>{let I=0;return()=>$e(E*13+7,++I)};Ei.push(M);for(let E=0;E<(e.saver?8:18);E++){let I=new De;d0(I,{...at},_(E));let A=new yn(nn(I.geo()),M),bt=E%2===0;A.castShadow=!0,D.add(A),Lc.push({m:A,x:(bt?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(E>>1)%3],v:(bt?1:-1)*(8+$e(E,4)*6),q:$e(E,9)*640})}}function A0(M){let _=So&&t.jam,E=t.halt>=0||t.done||ls<1.5;for(let I of Lc){let A,bt;if(I.own){if(_){I.m.visible=!1,I.gap=420,I.back=220;continue}I.own===3&&(I.back=Math.max(0,(I.back||0)-5*M));let B=[0,62,128,-70][I.own]+18*Math.sin($i*.045+I.own*2);I.own<3?(I.gap=je(I.gap+(E?10:-3)*M,0,420),A=Je/2+B+I.gap):A=-Je/2+B-(I.back||0),bt=0;let pt=_e(Oe+A);if(I.gap>300||I.own===3&&Kr()>.2||pt.A===_o.kaccha){I.m.visible=!1;continue}}else{if(I.q+=I.v*M,A=((I.q-Oe)%700+700)%700-240,_&&(A>_.x*ht-8&&A<Jr+30||A<8-_.y*ht&&A>-$r-30||!I.fw&&Oe+A>_.a*ht-40&&Oe+A<_.b*ht+Jr)?I.hid=1:Math.abs(A)>200&&(I.hid=0),I.hid){I.m.visible=!1;continue}let B=_e(Oe+A),pt=B.A.n;if(/auto|scoot/.test(I.ty)&&!/city|state|pukka|single|semi|nh2|kaccha/.test(B.ty)||I.fw&&(pt<2||B.t>.2)||!I.fw&&I.j>=pt){I.m.visible=!1;continue}bt=I.fw?B.L+B.w*(1.5+I.j%(pt-1)):B.OL+B.w*(pt-1-I.j+.5)}let Mt=on(Oe+A,bt,0),Vt=on(Oe+A+4,bt,0);I.m.visible=!0,I.m.position.copy(Mt),I.m.rotation.y=Math.atan2(-(Vt.z-Mt.z),Vt.x-Mt.x)+(I.fw?0:Math.PI)}}let er=[],Jr=e.saver?95:190,$r=e.saver?45:85,$h=e.saver?14:28,So=null,jh=null,Kh=0,Qh=0;if(c){let M=new ss({vertexColors:!0});Ei.push(M),["car","auto","scoot","bus","car","van","truck","jeep","car","auto","scoot","truck","bus","car","van","scoot","car","bus","jeep","truck"].forEach((_,E)=>{let I=0,A=new De,bt=new De,Mt=Sc(A,{...at},()=>++I<4?(E*.381+I*.13+.07)%1:$e(E*29+5,I),_);for(let yt of Mt[1]?[Mt[1],-Mt[1]]:[0])bt.box(at,Mt[0],Mt[0]+.03,Mt[2],Mt[2]+.14,yt-.12,yt+.12,[1,1,1]);let Vt=nn(A.geo());Vt.computeBoundingBox();let B=(yt,ne)=>{let Yt=new Ws(yt,ne,$h);return Yt.frustumCulled=!1,Yt.visible=!1,D.add(Yt),Ei.push(Yt),Yt},pt=B(Vt,M);pt.castShadow=!e.saver,er.push({ty:_,m:pt,l:B(nn(bt.geo()),ct),a:Vt.boundingBox.min.x,e:Vt.boundingBox.max.x})})}function T0(M){jh=M,So=[],Kh=Qh=0;let _=0,E=/acx|nh8/.test(_e(Oe).ty),I=er.map(()=>0),A=Jr+$r,bt=()=>$e(M*7+13,++_);for(let Mt=0;Mt<(e.saver?4:8);Mt++){let Vt=Mt%2===0,B=Mt>>1,pt=Vt&&B===0;for(let yt of pt?[1,-1]:[0]){let ne=pt?Je/2+3.2:0,Yt=pt?yt>0?Jr:$r:A;for(let $t=0;$t<60;$t++){let Kt=-1;for(let ye=0;ye<12;ye++){let Ne=bt()*er.length|0,an=er[Ne];if(!(I[Ne]>=(/bus|truck/.test(an.ty)?$h*.3:$h)||E&&/auto|scoot/.test(an.ty)||pt&&yt<0&&$t===0&&/bus|truck/.test(an.ty))){Kt=Ne;break}}if(Kt<0)break;let le=er[Kt],ge=le.e-le.a;if(ne+ge>Yt)break;I[Kt]++,So.push({v:Kt,fw:Vt,j:B,own:pt?yt:0,p:ne+ge/2,sh:(bt()-.5)*.35,c:(le.a+le.e)/2}),ne+=ge+1.3+bt()*1.9}}}}function E0(M){let _=t.jam;if(!(!!_&&t.halt<0&&!t.done)){if(So){So=null,jh=null;for(let pt of er)pt.m.visible=pt.l.visible=!1}return}jh!==_.id&&T0(_.id);let I=_.x*ht,A=_.y*ht,bt=_.a*ht,Mt=_.b*ht,Vt=Jr+$r,B=er.map(()=>0);Kh+=Math.sin($i*.17)*1.1*M,Qh+=(ls+2.2+Math.sin($i*.4))*M;for(let pt of So){let yt;if(pt.own)yt=pt.own*(pt.p+.45*(1+Math.sin($i*.5-pt.p*.09)))+(pt.own>0?I:-A);else if(pt.fw){let an=((pt.p+Kh*(pt.j&1?1:-1))%Vt+Vt)%Vt-$r;yt=an>=0?an+I:an-A}else if(yt=((pt.p-Qh)%Vt+Vt)%Vt-$r,Oe+yt<bt-25||Oe+yt>Mt+Jr*.8)continue;if(yt>Jr+25||yt<-$r-25)continue;let ne=_e(Oe+yt);if(pt.j>=ne.A.n||ne.t>.5)continue;let Yt=(pt.own?0:pt.fw?ne.L+ne.w*(pt.j+.5):ne.OL+ne.w*(ne.A.n-1-pt.j+.5))+pt.sh,$t=pt.fw?1:-1,Kt=on(Oe+yt,Yt,0),le=on(Oe+yt+4,Yt,0),ge=er[pt.v],ye=B[pt.v]++,Ne=Math.atan2(-(le.z-Kt.z),le.x-Kt.x)+(pt.fw?0:Math.PI);Se.makeRotationY(Ne).setPosition(Kt.x-Math.cos(Ne)*pt.c,Kt.y,Kt.z+Math.sin(Ne)*pt.c),ge.m.setMatrixAt(ye,Se),ge.l.setMatrixAt(ye,Se)}er.forEach((pt,yt)=>{pt.m.count=pt.l.count=B[yt],pt.m.visible=pt.l.visible=B[yt]>0,pt.m.instanceMatrix.needsUpdate=pt.l.instanceMatrix.needsUpdate=!0})}let Sr=new ai,ba=null,zu=!1,tf=["#ff3b30","#2ee36a"].map(M=>nn(new ni({color:M})));if(c){let M=new De,_=S("#39414b");for(let E of[-2.9])M.box(at,E-.07,E+.07,-.3,5.6,-.07,.07,_),M.box(at,E,.9,5.4,5.52,-.05,.05,_);for(let[E,I]of[[-2.9,3.1],[.6,5]])M.box(at,E-.2,E+.2,I-.5,I+.55,-.14,.1,S("#15181c"));Sr.add(new yn(nn(M.geo()),k));for(let[E,I]of[[0,.28],[1,-.28]])for(let[A,bt]of[[-2.9,3.1],[.6,5]]){let Mt=new De;Gn(Mt,0,0,0,.03,.13,14,[1,1,1],[1,1,1]);let Vt=nn(Mt.geo());Vt.rotateX(Math.PI/2);let B=new yn(Vt,tf[E]);B.position.set(A,bt+I,.11),B.userData.i=E,Sr.add(B)}Sr.visible=!1,D.add(Sr)}function R0(){let M=!!t.red;if(M&&!zu&&(ba=go(Oe,Je/2+je(ls*1.9,5,34))),zu=M,Sr.visible=ba!=null&&ba>Oe-120,!Sr.visible)return;let _=on(ba,0,0),E=on(ba+2,0,0);Sr.position.copy(_),Sr.rotation.y=Math.atan2(_.x-E.x,_.z-E.z),tf[0].color.set(M?"#ff3b30":"#3a1210"),tf[1].color.set(M?"#0d3318":"#2ee36a")}function C0(M){for(let _ of Lc){_.q+=_.v*M;let E=((_.q-Oe)%640+640)%640-260,I=on(Oe+E,_.x,-.8-h),A=on(Oe+E+4,_.x,0);_.m.position.copy(I),_.m.rotation.y=Math.atan2(-(A.z-I.z),A.x-I.x)+(_.v<0?Math.PI:0)}}let Ns=new yn(nn(new ns(c?4.5:9,c?4.5:9)),nn(new ni({map:N,color:"#fff1cf",transparent:!0,opacity:0,blending:Gr,depthWrite:!1})));D.add(Ns);let Oe=0,ls=0,wo=0,pn=0,Ji=1,Sa=null,Si="auto",Tn=null,nr=0,Dc=0,ef=0,Nc=!1,Gu=0,$i=0,wa=0,Aa=0,Vu=0,jr=!0,Hu=-1,Wu=0,Ao=0,Xu=0,Uc=0,ir=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1}];ir.push({yaw:0,pit:0,d:0}),c||(ir[3].d=Math.max(170,Je*.5)),c&&(ir[0].d=Je*1.15+6,ir[3].d=95,ir[4].d=Je*1.1+5);let sr=ir.map(M=>({...M})),on=(M,_,E)=>{let I=pa(M),A=Math.hypot(1,I);return new kt(mo(M)-mo(Oe)+_/A,E,-(M-Oe)+_*I/A)},Kr=()=>{let M=1e9;for(let _ of vt)(!c||de(_)!=="toll")&&(M=Math.min(M,Math.abs(_.s-Oe)));return c?1-gn(45,130,M):1-gn(120,340,M)},I0=M=>{let _=1e9;for(let E of vt)(!c||de(E)==="bus")&&(_=Math.min(_,Math.abs(E.s-M)));return _<x-4?1:0},Ta=M=>{let _=jt(M,12);return _?gn(-12,6,Math.min(M-_[0],_[1]-M)):0},nf=0,qu=c?c.K.H+.3:Ls?6.45:4.35,wr=c||Ge&&Ge.goods?jn[0]:jn[Math.min(2,jn.length-1)],Yu=c?c.K.W:Ge&&Ge.goods?1.5:1.6,hs=c?c.K.truck?c.K.ey:(c.K.wy[0]+c.K.wy[1])/2+.1:Mo+1.28,Fc=c?c.K.truck?-wr.off*0-(c.K.tr?6.1:Je)/2+1.15:-Je*.12:Ge&&Ge.goods?-5:2.2,Us=0,Ea=new ni({vertexColors:!0}),ji=new ai;Ei.push(Ea);{let M=new De,_=S(c?"#cfc9bd":"#dcd8cc"),E=S("#3a3f47"),I=S(c?"#8a3b34":"#2f5f86"),A=Yu,bt=[-.95,.75],Mt=hs-.42,Vt=hs+.42,B=(Yt,$t,Kt,le,ge)=>M.box(at,A-.07,A,Kt,le,Yt,$t,ge);B(-2.6,2.4,hs-1.4,Mt,_),B(-2.6,2.4,Vt,hs+1.1,_),B(-1.12,bt[0],Mt,Vt,_),B(bt[1],2.4,Mt,Vt,_),B(-2.6,-2.45,Mt,Vt,_),M.box(at,A-.14,A,Mt-.05,Mt,-2.6,2.4,ot(_,.8));for(let[Yt,$t]of[[bt[0]-.04,bt[0]],[bt[1],bt[1]+.04]])M.box(at,A-.1,A,Mt,Vt,Yt,$t,E);if(M.box(at,A-.1,A,Vt,Vt+.04,bt[0],bt[1],E),c?c.K.bars:Ge&&!Ge.goods&&Ge.cars.some(Yt=>/sl|gs|mail|icf/i.test(Yt.id||"")))for(let Yt of[.2,.4])M.box(at,A-.06,A-.045,Mt+Yt,Mt+Yt+.018,bt[0],bt[1],S("#aab2ba"));else(!c||!c.truck)&&M.box(at,A-.12,A-.07,Mt,Vt+.1,bt[1]-.2,bt[1]+.1,ot(I,.8));!(c&&c.truck)&&!(Ge&&Ge.goods)&&(M.box(at,A-1.05,A-.16,hs-1.1,hs-.08,-1.2,-1.08,I),M.box(at,A-.95,A-.28,hs-.08,hs+.08,-1.2,-1.09,ot(I,1.15)),M.box(at,A-.16,A-.1,hs-.62,hs-.56,-.9,.3,E));let yt=new yn(nn(M.geo()),Ea),ne=new yn(yt.geometry,Ea);ne.scale.x=-1,ne.material=nn(new ni({vertexColors:!0,side:2})),ji.add(yt,ne),ji.visible=!1,D.add(ji)}let Ar=null;function P0(M){return(Ar===null||M-Ar>Je+30+ls*1.2||Ar-M>320)&&(Ar=M+je(ls*4.5,12,150)),Ar}function L0(M){let _=D0(M);if(M===0||M===4){let E=_.p,I=Oe-E.z,A=E.x-on(I,0,0).x,bt=(1-gn(1.5,2.6,Math.abs(A)))*(1-gn(Je/2+.5,Je/2+4,Math.abs(I-Oe)));bt>0&&E.y<qu+.9&&(Ta(I)>.5?E.x+=(A<0?-1:1)*Math.max(0,2.4-Math.abs(A))*bt:E.y=Ft(E.y,qu+.9,bt))}return _}function D0(M){let _=N0(M===3&&nf?0:M),E=Oe-_.p.z,I=M===1||M===5||M===7||M===8?0:Ta(E);if(h&&(M===0||M===4&&sr[4].d<60)){let Vt=vt.reduce((yt,ne)=>Math.min(yt,Math.abs(ne.s-E)),1e9),B=1-gn(x+16,x+50,Vt),pt=on(E,0,0);B&&(_.p.x=Ft(_.p.x,pt.x+je(_.p.x-pt.x,-7.6,12.2),B),_.p.y=Ft(_.p.y,je(_.p.y,2,4.3),B))}if(!I)return _;let A=_.p,bt=on(E,0,0),Mt=A.x-bt.x;if(c&&M!==2){let Vt=_e(E),B=Vt.OL-Vt.OR>2?Vt.OR+.2:Vt.XR-.2;return A.x=Ft(A.x,bt.x+je(Mt,Vt.XL+.2,B),I),A.y=Ft(A.y,je(A.y,.9,4.4),I),_}if(M===2){let Vt=on(E-6,-2.55,2.7),B=on(E+30,-1.7,2.2);return A.lerp(Vt,I),_.t.lerp(B,I),_.f=Ft(_.f,62,I),_}return A.x=Ft(A.x,bt.x+je(Mt,-2.5,6.8),I),A.y=Ft(A.y,je(A.y,.9,5.6),I),_}function N0(M){let _=go(Oe,Je/2),E=wa<Aa,I=Kr(),A=sr[M];if(M===0&&I>0&&A.yaw===ir[0].yaw&&A.pit===ir[0].pit&&(A={yaw:Ft(A.yaw,c?2.72:2.86,I),pit:Ft(A.pit,c?.13:.05,I),d:Ft(A.d,c?Je*1.1+6:27,I)}),M===5){let Yt=wr.g,$t=Yt.rotation.y,Kt=Math.cos($t),le=Math.sin($t),ge=(an,xn,Zn)=>new kt(Yt.position.x+Kt*an+le*Zn,xn,Yt.position.z-le*an+Kt*Zn),ye=.62+A.yaw*Us*-1,Ne=Us*(Yu-.62);return{p:ge(Ne,hs,Fc+.12),t:ge(Ne+Us*Math.cos(ye)*20,hs-1.1-A.pit*26,Fc+.12-Math.sin(ye)*20),f:E?74:60}}if(M===6){let Yt=P0(_),$t=I0(Yt),Kt=c?$t>.5?-2.75:_e(Yt).XL-2.4:h?-6:$t>.5?-3.6:-6.4,le=on(Yt,Kt,0);le.y=c?$t>.5?1.75:Math.max(1.5,oe(Yt,Kt)+1.6):h||$t>.5?2.6:Math.max(1.5,oe(Yt,Kt)+1.7);let ge=_-Yt,ye=Ft(_,_-Je,gn(-30,Je+30,ge)),Ne=on(ye+A.yaw*-Math.max(8,Math.abs(ye-Yt)),0,(c?1.3:1.9)-A.pit*14),an=Math.hypot(ye-Yt,6);return{p:le,t:Ne,f:je(2*Math.atan((c?5:7)*A.d/an)*57.3,20,E?80:66)}}if(M===7){if(c){let $t=c.K;return{p:on(Oe-Je*.1,-$t.W-1.25,.62),t:on(_-$t.ax[0]+6+A.yaw*-9,-$t.W+.5,.62-A.pit*9),f:E?74:60}}let Yt=Oe+wr.off-(Ge&&!Ge.goods||p?11:8);return{p:on(Yt,2.75,.72),t:on(Yt+9+A.yaw*9,1.15,.55-A.pit*9),f:E?72:56}}if(M===8){let Yt=go(Oe,-Je/2),$t=on(Yt+(c?.45:.2),c&&!c.K.tr?-.2:0,c?Math.max(1.3,c.K.ey):3.05),Kt=on(Yt-70,0,(c?c.K.ey-2.4:2.2)-A.pit*40),le=Math.atan2(Kt.x-$t.x,$t.z-Kt.z)+A.yaw;return{p:$t,t:new kt($t.x+Math.sin(le)*70,Kt.y,$t.z-Math.cos(le)*70),f:E?74:60}}if(c&&M===1){let Yt=on(_-.45,.36,c.K.ey),$t=on(_+70,0,c.K.ey-2.4-A.pit*40),Kt=Math.atan2($t.x-Yt.x,Yt.z-$t.z)+A.yaw;return{p:Yt,t:new kt(Yt.x+Math.sin(Kt)*70,$t.y,Yt.z-Math.cos(Kt)*70),f:E?74:60}}if(c&&M===2){let Yt=Math.max(2.5,(Je*.55+4.5)*A.d),$t=Ft(1.2,2.3,je(A.d)),Kt=on(Oe,-Yt,$t),le=on(Oe+A.yaw*40,0,1.55-A.pit*14),ge=on(_+3.4,-3.05,1.85),ye=on(_-5.5+A.yaw*12,-1.5,1.5-A.pit*8);return{p:Kt.lerp(ge,I),t:le.lerp(ye,I),f:Ft(E?72:56,E?76:64,I)}}if(M===1){let Yt=on(_-.2,0,3.05),$t=on(_+70,0,2.2-A.pit*40),Kt=Math.atan2($t.x-Yt.x,Yt.z-$t.z)+A.yaw;return{p:Yt,t:new kt(Yt.x+Math.sin(Kt)*70,$t.y,Yt.z-Math.cos(Kt)*70),f:E?72:58}}if(M===2){let Yt=1-I,$t=je(A.d),Kt=Oe+Ft(p?Je/2-Ps-Xi-3.4:Ge?Je/2-cs-tr-Zr-tr-(Ge.goods?2.9:1.12*gs)-1.5:Je/2-53,Ft(p?Je/2-Ps*1.5-Xi-(p.me?2:0):Ge?Je/2-cs-tr*1.5-Zr-1:Je/2-2*$s-1.5*vo-1,Je*(E?.36:.28),Yt),gn(.25,.9,A.d));return{p:on(Kt+Ft(2,Ft(-2.5,4,Yt),$t),-Math.max(3.4,Ft(6.3,17,Yt)*A.d),Ft(1.5,Ft(2.75,3.3,Yt),$t)),t:on(Kt+Ft(2,Ft(1.2,E?1:8,Yt),$t)+A.yaw*40,0,Ft(1.2,1.9,$t)-A.pit*14),f:E?Ft(74,66,Yt):Ft(66,52,Yt)}}let bt=M===4&&Ta(_-10);bt>.01&&(A={...A,d:Ft(A.d,Math.min(A.d,26),bt)});let Mt=M===3?on(Oe+Je*.18,0,0):c?on(M===4?Oe:_-Math.min(13,Je*.5),0,M===4?1.7:1.3):M===4?on(Ft(_-10,Oe,gn(60,230,A.d)),0,1.9):on(_-13,0,2.4),Vt=Math.atan2(pa(_-13),1)+A.yaw+Math.PI,B=A.d*(E?M===3?1.25:1.12:1),pt=Math.cos(A.pit),yt=new kt(Mt.x+Math.sin(Vt)*pt*B,Mt.y+Math.sin(A.pit)*B,Mt.z-Math.cos(Vt)*pt*B),ne=Oe-yt.z;if(yt.y=Math.max(yt.y,(M!==3&&jt(ne,0)?-9:oe(ne,yt.x+mo(Oe)-mo(ne)))+1.6,I>.5&&M===4?2.6:.75),M===0){Mt.y+=1.2;let Yt=c?4:7;Mt.x-=Math.sin(Vt)*Yt*pt,Mt.z+=Math.cos(Vt)*Yt*pt}return Mt.y-=B*(E?.12:.05),{p:yt,t:Mt,f:E?60:48}}let To=new kt,Yn=new Ze,sf=new Ze;function U0(M){let _=t.T||{dl:1,gw:0,fr:.5},E=Si==="day"?1:Si==="night"?0:_.dl,I=Si==="auto"?_.gw*Math.min(1,_.dl*3+.25):0;if(Tn===null)Tn=E,nr=I;else{let Vt=e.reduced?1:1-Math.exp(-M*2.2);Tn+=(E-Tn)*Vt,nr+=(I-nr)*Vt}let A=1-Tn,bt=(Si==="auto"?je(_.fr,.04,.96):.36)*Math.PI;W.top.value.set("#050a1f").lerp(Yn.set("#2f7fd0"),Tn).lerp(Yn.set("#4a5f9c"),nr*.6),W.hor.value.set("#1b2a4a").lerp(Yn.set("#c6dff0"),Tn).lerp(Yn.set("#f3b184"),nr*.75),W.sunC.value.set("#fff0d0").lerp(Yn.set("#ff9a4a"),nr).multiplyScalar(Tn),W.nt.value=A,W.tm.value=$i,W.sd.value.set(-Math.cos(bt)*.9,Math.max(.06,Math.sin(bt)*.95),.42).normalize(),D.fog.color.copy(W.hor.value),v.material.color.copy(W.hor.value).lerp(Yn.set("#050a1f").lerp(sf.set("#5f86a0"),Tn),.42);let Mt=Tn>.5;et.color.set(Mt?"#fff1da":"#9fb6ff").lerp(Yn.set("#ffb070"),nr*.7*Tn),et.intensity=Mt?2.7*gn(.5,.9,Tn)+.05:.75*gn(.5,.1,Tn)+.05,et.target.position.copy(To),et.position.copy(To).addScaledVector(Mt?W.sd.value:W.md.value,320),C.intensity=Ft(.55,1.55,Tn),C.color.set("#7f97d8").lerp(Yn.set("#dcecff"),Tn),C.groundColor.set("#1d2238").lerp(Yn.set("#8f8a68"),Tn);{let Vt=Kr();C.intensity+=Vt*(.35+.75*A),C.color.lerp(Yn.set("#ffe2b4"),Vt*A*.6),C.groundColor.lerp(Yn.set("#a89a80"),Vt*.5)}T.color.setRGB(Ft(1,.13,Tn),Ft(1,.2,Tn),Ft(1,.36,Tn)),Tt.color.setRGB(Ft(1,.03,Tn),Ft(1,.035,Tn),Ft(1,.045,Tn)),it.envMapIntensity=Ft(.04,.42,Tn)*(1-nr*.35),st.envMapIntensity=Ft(.05,.95,Tn)*(1-nr*.3),It.color.setScalar(Ft(1,.8,Tn)),Wt.opacity=.13*A;for(let Vt of xt)Vt.emissiveIntensity=.55*A;z.color.set("#59627a").lerp(Yn.set("#3a4048"),Tn),Ut.opacity=.5*A,X.material.opacity=gn(.55,1,A),X.visible=A>.5,j.intensity=A*300,Ns.material.opacity=(.15+.75*A)*(pi?.5:1)}let hi=0;function F0(M){let _=Ta(Oe-b.position.z);hi=jr?_:hi+(_-hi)*Math.min(1,M*5),L.material.color.copy(W.hor.value).lerp(Yn.set("#1d2740").lerp(sf.set("#ffffff"),Tn),.7),!(hi<.01)&&(et.intensity*=1-hi,C.intensity=Ft(C.intensity,.85,hi),C.color.lerp(Yn.set("#ffe6bf"),hi),C.groundColor.lerp(Yn.set("#6a5c48"),hi),D.fog.color.lerp(Yn.set("#1c1915"),hi),Tt.color.lerp(Yn.setRGB(1,1,1),hi),it.envMapIntensity*=1-hi*.8,st.envMapIntensity*=1-hi*.85,Wt.opacity=Math.max(Wt.opacity,.13*hi),j.intensity=Math.max(j.intensity,240*hi),Ns.material.opacity=Math.max(Ns.material.opacity,.7*hi))}function Zu(){Xu=Oc?0:s(".r3-b").offsetHeight;let M=t,_=(B,pt)=>{let yt=s(B);yt.textContent!==pt&&(yt.textContent=pt)},E=B=>String(B).padStart(2,"0"),I,A;if(M.done)I="Arrived",A=M.st[M.st.length-1][0];else if(M.halt>=0){let B=Math.max(0,Math.round(M.left*3600));I="Stopped, leaves in "+(B>=3600?Math.floor(B/3600)+" h "+Math.floor(B%3600/60)+" min":Math.floor(B/60)+":"+E(B%60)),A=M.st[M.halt][0]}else{let B=Math.max(0,M.nx[2]-M.km);I=`Next stop in ${B<10?B.toFixed(1):Math.round(B)} km`,A=M.nx[0]}{let B=jt(Oe+Je/2-20),pt=Oe+Je/2-20,yt=_t.find(Yt=>Yt[4]&&pt>Yt[0]&&pt<Yt[1]),ne=Yt=>Yt>=1?Yt.toFixed(1)+" km":Math.round(Yt*100)*10+" m";_("[data-rt]",B?(B[2]||"Tunnel")+", "+ne(B[3]):yt?yt[4]:Nt),_("[data-ld]",M.land||"")}_("[data-v]",String(Math.round(M.kmh))),_("[data-nl]",I),_("[data-nx]",A),_("[data-q]",(M.pct*100).toFixed(1)+"%");let bt=M.info||{},Mt=bt.max||160,Vt=je(M.kmh/Mt);_("[data-a]",(bt.done||Math.round(M.km))+" km done"),_("[data-b]",(bt.left||Math.round(Math.max(0,M.tot-M.km)))+" km left"),rf(),_("[data-mx]","up to "+Mt),s("[data-g]").setAttribute("stroke-dasharray",(Vt*100).toFixed(1)+" 100"),s("[data-h]").style.transform=`rotate(${(180*Vt-90).toFixed(1)}deg)`,_("[data-st]",bt.status||""),_("[data-tr]",bt.trip||""),_("[data-al]",bt.all||""),s("[data-f]").style.width=(M.km/M.tot*100).toFixed(3)+"%"}let Ra=i.details!=null?i.details:n.clientWidth>900,Oc=!1,Ju=0,$u=M=>{Oc=M,n.classList.toggle("z",M);let _=s(".r3-h");clearTimeout(Ju),_.classList.toggle("y",M),M&&(r.focus({preventScroll:!0}),Ju=setTimeout(()=>_.classList.remove("y"),2200))},ju=()=>{s("[data-dt]").hidden=!Ra,s("[data-i]").setAttribute("aria-pressed",Ra)},ay=()=>Si==="auto"?(t.T?t.T.dl:1)<.5:Si==="night",Tr="auto",Ki=0,_s=0,cy=!1,O0=()=>Tr==="auto"?t.wx||"clear":Tr;function Ku(){let M=s("[data-wx]"),_={auto:"Auto",clear:"Clear",rain:"Rain",fog:"Fog"}[Tr],E={auto:"clear",clear:"rain",rain:"fog",fog:"the ride's own weather"}[Tr];M.innerHTML=ny[Tr]+`<span>${_}</span>`,M.title=Tr==="auto"?"Weather of this ride today":"Weather: "+_.toLowerCase(),M.setAttribute("aria-label",`Weather: ${_.toLowerCase()}. Switch to ${E}`)}let B0=e.saver?450:e.phone?800:1500,Er={cp:{value:new kt},of:{value:new kt},vl:{value:new kt},op:{value:0},sd:{value:0},c:{value:new Ze}},Qu=new is({uniforms:Er,transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 cp,of,vl;uniform float sd;attribute float e;varying float a;void main(){vec3 bx=vec3(34.,20.,34.);vec3 p=mod(position*bx+of-cp,bx)-bx*.5;float d=length(p);a=(1.-e)*smoothstep(17.,9.,d)*smoothstep(.7,2.5,d);if(sd!=0.&&p.x*sd<1.1)a=0.;vec3 q=p+cp-vl*.045*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"uniform float op;uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*op);}"}),td=(()=>{let M=new Xn,_=[],E=[];for(let A=0;A<B0;A++){let bt=$e(A,1),Mt=$e(A,2),Vt=$e(A,3);_.push(bt,Mt,Vt,bt,Mt,Vt),E.push(0,1)}M.setAttribute("position",new ln(_,3)),M.setAttribute("e",new ln(E,1));let I=new Ko(M,Qu);return I.frustumCulled=!1,I.visible=!1,D.add(I),Ei.push(M,Qu),I})();function k0(M){let _=jr||e.reduced?1:Math.min(1,M*.9),E=O0();Ki+=((E==="rain"?1:0)-Ki)*_,_s+=((E==="fog"?1:0)-_s)*_;let I=Math.max(Ki*.8,_s*.9);if(D.fog.near=Ft(220,_s>Ki?14:70,Math.max(Ki,_s)),D.fog.far=Ft(e.saver?680:1080,_s>Ki?230:560,Math.max(Ki,_s)),k.color.setScalar(1-.2*Ki),I<.01)return;Yn.set("#1a2233").lerp(sf.set(_s>Ki?"#cfd6da":"#9aa7b0"),Tn),W.hor.value.lerp(Yn,I),W.top.value.lerp(Yn.multiplyScalar(_s>Ki?.97:.8),I),W.sunC.value.multiplyScalar(1-I),D.fog.color.copy(W.hor.value),v.material.color.lerp(W.hor.value,_s>Ki?.96*I:.75*I),et.intensity*=1-.85*I,C.intensity*=1-.08*I,C.color.lerp(Yn.set("#c4ccd4").multiplyScalar(Ft(.6,1,Tn)),I*.6),X.material.opacity*=1-I,st.envMapIntensity*=1-.5*I;let A=.35*I*Tn;Tt.color.lerp(Yn.setRGB(1,1,1),A),Ns.material.opacity=Math.max(Ns.material.opacity,.55*I)}function z0(){let M=Ki*(1-hi)*(1-Ta(Oe-b.position.z));if(td.visible=M>.02,!td.visible)return;let _=Er.vl.value.set(1.2,-11,je(ls,0,16)),E=Math.min(.1,ed);Er.of.value.addScaledVector(_,E);let I=Er.of.value;I.set(I.x%34,I.y%20,I.z%34),Er.cp.value.copy(b.position),Er.op.value=.62*M,Er.sd.value=pn===5?Us:0,Er.c.value.set("#7f8ca0").lerp(Yn.set("#e6eef4"),Tn)}let ed=0;function rf(){let M=s("[data-dn]"),_=new Date,E=String(_.getHours()).padStart(2,"0")+":"+String(_.getMinutes()).padStart(2,"0"),I=Si+E;M.dataset.k!==I&&(M.dataset.k=I,M.innerHTML=(Si==="auto"?iy:Si==="day"?sy:ry)+`<span>${Si==="auto"?"Live "+E:Si==="day"?"Day":"Night"}</span>`,M.title=Si==="auto"?"Light follows the real time of day":Si==="day"?"Always day":"Always night",M.setAttribute("aria-label",Si==="auto"?`Light: live time, ${E}. Switch to day`:Si==="day"?"Light: day. Switch to night":"Light: night. Switch to live time"))}let nd=null,id=()=>nd||(nd=jn.reduce((M,_)=>_.off<M.off?_:M,jn[0]));function sd(M){if(Ao=3,P=M===8?O+60:w+(Je>300?120:0),G=M===8?w+(Je>300?120:0):O,M===5&&(pn===5||!Us)&&(Us=Us?-Us:Ce(ie(Oe),"sea")>.4&&!(h&&!c)?1:-1),M===6&&(Ar=null),M===pn){Object.assign(sr[M],ir[M]);return}Sa={p:b.position.clone(),t:To.clone(),f:b.fov},Ji=e.reduced?1:0,pn=M,M>4&&Ji<1&&M!==6&&(Ji=1),M===4&&Kr()>.5&&(sr[4].yaw=2.86,sr[4].pit=.06),n.querySelectorAll("[data-c]").forEach(_=>_.setAttribute("aria-pressed",+_.dataset.c===M))}function G0(){let M=n.clientWidth,_=n.clientHeight,E=e.dpr();!M||!_||M===wa&&_===Aa&&E===Vu||(wa=M,Aa=_,Vu=E,o.setPixelRatio(E),o.setSize(M,_,!1),b.aspect=M/_)}function rd(M){if(Nc)return;ef=requestAnimationFrame(rd);let _=e.fps();if(!_||M-Dc<1e3/_-3)return;let E=Dc?Math.min(.5,(M-Dc)/1e3):0,I=Math.min(.1,E);Dc=M,$i+=I;let A=i.get();if(!A){i.close();return}t=A,t.key!==Ot&&(me(),jr=!0);let bt=t.km*ht;if(ls+=(t.kmh/3.6*(ht/1e3)-ls)*Math.min(1,I*4),jr||Math.abs(bt-Oe)>400){if(jr)for(let $t of[...Qt.values()])An($t);Oe=bt,ti(Oe,99),s(".r3-l").classList.add("x"),jr=!1}else t.halt>=0||t.done?Oe+=(bt-Oe)*Math.min(1,I*3):(Oe+=ls*I,Oe+=(bt-Oe)*Math.min(1,I*1.5));ti(Oe,1),G0();for(let $t of Qt.values())$t.g.position.set($t.cx-mo(Oe),0,Oe-$t.s0);wo+=((t.halt>=0?t.doors:t.done&&En.in&&En.ti>2&&En.ti<60?1:0)-wo)*Math.min(1,I*6);for(let $t of jn){let Kt=go(Oe,$t.off),le=$t.h||8,ge=on(Kt+le,0,0),ye=on(Kt-le,0,0);if($t.g.position.set((ge.x+ye.x)/2,ls>1?Math.sin($i*6+$t.off)*.012:0,(ge.z+ye.z)/2),$t.g.rotation.y=Math.atan2(ye.x-ge.x,ye.z-ge.z),$t.sl)$t.sl[0].position.z=-wo*p.DH*.94,$t.sl[1].position.z=wo*p.DH*.94;else if($t.d)$t.d.position.z=wo*1.24;else if($t.leaf)for(let Ne of $t.leaf)Ne.rotation.y=wo*1.45*(Ne.userData.k||1)}In(Oe-Wu),Wu=Oe;for(let $t of Qt.values())for(let Kt of $t.T)Kt.rotation.z=Kt.userData.a+$i*.2094;if(b0(E),i.metro&&C0(E),c&&(S0(),E0(E),A0(E),R0(),Ln()),pn===4&&(Ao+=E,!e.reduced&&!Rr.size&&Ao>(Kr()>.5?15:3))){let $t=sr[4],Kt=Kr(),le=Math.min(1,E*1.2)*Kt;$t.yaw+=E*.16*gn(3,5,Ao)*(1-Kt)+(Math.round(($t.yaw-2.86)/6.2832)*6.2832+2.86-$t.yaw)*le,$t.pit+=(.06-$t.pit)*le}{let $t=jt(Oe+Je/2,0),Kt=pn===3&&$t&&Oe-Je/2>$t[0]+10&&Oe+Je/2<$t[1]-70?1:0;Kt!==nf&&(nf=Kt,Ji=1)}let Mt=L0(pn);if(Ji<1&&Sa){Ji=Math.min(1,Ji+E/1.3);let $t=Ji*Ji*(3-2*Ji);b.position.lerpVectors(Sa.p,Mt.p,$t),To.lerpVectors(Sa.t,Mt.t,$t),b.fov=Ft(Sa.f,Mt.f,$t)}else b.position.copy(Mt.p),To.copy(Mt.t),b.fov=Mt.f;Uc+=((pn===2?Kr()*gn(.25,.9,sr[2].d)*Xu:0)-Uc)*(jr||e.reduced?1:Math.min(1,E*3)),b.lookAt(To),Uc>1?b.setViewOffset(wa,Aa,0,Uc,wa,Aa):(b.clearViewOffset(),b.updateProjectionMatrix()),V.position.set(b.position.x,0,b.position.z),X.position.copy(V.position),v.position.copy(V.position);let Vt=ie(Oe),B=(Vt[0].sn?1-Vt[2]:0)+(Vt[1].sn?Vt[2]:0);L.visible=B>.4,L.position.copy(b.position).setY(0);let pt=30+Ce(Vt,"far")*1.5;if(v.scale.y=v.scale.y<5?pt:v.scale.y+(pt-v.scale.y)*Math.min(1,I*.4),L.scale.y=v.scale.y,U0(E),ed=E,k0(E),F0(E),et.castShadow&&Hu!==pn){Hu=pn;let $t=et.shadow.camera,Kt=pn===3?210:75;$t.left=$t.bottom=-Kt,$t.right=$t.top=Kt,$t.updateProjectionMatrix()}let yt=go(Oe,Je/2),ne=on(yt+.1,0,Ec),Yt=on(yt+60,0,-1);j.position.copy(ne),j.target.position.copy(Yt),Ns.position.copy(ne),Ns.lookAt(b.position),Ns.visible=pn!==1&&b.position.clone().sub(ne).dot(Yt.sub(ne))>0,jn[0].g.visible=pn!==1||Ji<.85;{let $t=id();$t!==jn[0]?$t.g.visible=pn!==8||Ji<.85:pn===8&&($t.g.visible=Ji<.85)}if(pn===8){let $t=go(Oe,-Je/2);j.position.copy(on($t-.2,0,3)),j.target.position.copy(on($t-60,0,-.5)),j.intensity*=.45}if((wr!==jn[0]&&wr!==id()||pn===5)&&(wr.g.visible=pn!==5),ji.visible=pn===5,pn===5){ji.position.copy(wr.g.position),ji.rotation.y=wr.g.rotation.y,ji.position.x+=Math.sin(ji.rotation.y)*Fc,ji.position.z+=Math.cos(ji.rotation.y)*Fc,ji.children[0].visible=Us>0,ji.children[1].visible=Us<0;let $t=Ft(.34,.8,Tn)*(1-.35*hi);Ea.color.setRGB($t,$t*.97,$t*.92),ji.children[1].material.color.copy(Ea.color)}(pn===5||pn===1||pn===8)&&(Ns.visible=!1),z0(),o.render(D,b),M-Gu>120&&(Gu=M,Zu(),i.cam&&i.cam({mode:pn,deep:hi,rain:Ki*(1-hi),fog:_s,away:pn===6&&Ar!=null?Math.max(0,Math.abs(Oe-Ar)-Je/2):0}))}let Rr=new Map,Ca=0,Eo=null,V0=()=>pn===0||pn===3||pn===4,od=(M,_)=>{let E=sr[pn];Ao=0,V0()?(E.yaw+=M,E.pit=je(E.pit+_,pn===3?.2:pn===4?-.04:.03,1.5)):pn===5?(E.yaw=je(E.yaw-M*.5,-1.1,1.1),E.pit=je(E.pit-_*.4,-.3,.3)):(E.yaw=je(E.yaw-M*.5,-.9,.9),E.pit=je(E.pit-_*.4,-.16,.14))},of=M=>{let _=sr[pn];Ao=0,pn===0?_.d=je(_.d*M,9,90):pn===4?_.d=je(_.d*M,6.5,260):pn===6?_.d=je(_.d*M,.5,2):pn===2?_.d=je(_.d*M,.24,1.8):pn===3&&(_.d=je(_.d*M,c?35:70,Math.max(330,Je*1.1)))};r.addEventListener("pointerdown",M=>{try{r.setPointerCapture(M.pointerId)}catch{}Rr.set(M.pointerId,[M.clientX,M.clientY]),Ca=0,Eo=Rr.size===1&&M.button===0?[M.clientX,M.clientY,M.timeStamp]:null}),r.addEventListener("pointermove",M=>{let _=Rr.get(M.pointerId);if(!_)return;let E=M.clientX-_[0],I=M.clientY-_[1];if(Rr.set(M.pointerId,[M.clientX,M.clientY]),Rr.size===2){let[A,bt]=[...Rr.values()],Mt=Math.hypot(A[0]-bt[0],A[1]-bt[1]);Ca&&of(Ca/Mt),Ca=Mt}else od(E*.006,I*.005)});let ad=M=>{Rr.delete(M.pointerId),Ca=0};r.addEventListener("pointerup",M=>{ad(M),Eo&&M.timeStamp-Eo[2]<350&&Math.hypot(M.clientX-Eo[0],M.clientY-Eo[1])<8&&$u(!Oc),Eo=null}),r.addEventListener("pointercancel",ad),r.addEventListener("wheel",M=>{M.preventDefault(),of(Math.exp(M.deltaY*.001))},{passive:!1}),n.addEventListener("click",M=>{let _=M.target.closest("button");_&&(_.dataset.c!=null?sd(+_.dataset.c):_.hasAttribute("data-tt")?i.timetable():_.hasAttribute("data-i")?(Ra=!Ra,ju(),i.onDetails&&i.onDetails(Ra)):_.hasAttribute("data-x")?i.close():_.hasAttribute("data-wx")?(Tr={auto:"clear",clear:"rain",rain:"fog",fog:"auto"}[Tr],Ku()):_.hasAttribute("data-dn")&&(Si={auto:"day",day:"night",night:"auto"}[Si],rf()))});function cd(M){if(document.querySelector("dialog[open]"))return;let _=document.activeElement,E={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[M.key];if(Oc&&(M.key==="Escape"||M.key==="Tab"))M.preventDefault(),$u(!1);else if(M.key==="Escape")M.preventDefault(),i.close();else if(/^[1-9]$/.test(M.key))sd(g0[+M.key-1][0]);else if(E&&_===r)M.preventDefault(),od(...E);else if(_===r&&/^[+=-]$/.test(M.key))of(M.key==="-"?1.1:.9);else if(M.key==="Tab"){let I=[...n.querySelectorAll("button,canvas")],A=I.indexOf(_);M.preventDefault(),I[(A+(M.shiftKey?I.length-1:1)+I.length)%I.length].focus()}M.stopImmediatePropagation()}addEventListener("keydown",cd,!0),r.addEventListener("webglcontextlost",M=>{M.preventDefault(),Nc||i.close("lost")}),ju(),rf(),me(),Ku(),Zu(),s("[data-x]").focus({preventScroll:!0});let H0=setTimeout(()=>{ef=requestAnimationFrame(rd)},60);return{el:n,close(){if(!Nc){Nc=!0,clearTimeout(H0),cancelAnimationFrame(ef),removeEventListener("keydown",cd,!0);for(let M of[...Qt.values()])An(M);for(let M of Ei)M.dispose();for(let M of[V,X,v,L])M.geometry.dispose(),M.material.dispose();for(let M of[zt,k,T,F,z,it,Tt,Ut,Wt,ct,q,J,N])M.dispose();et.shadow.dispose(),o.dispose(),o.forceContextLoss(),n.remove()}},info:()=>({calls:o.info.render.calls,tris:o.info.render.triangles,chunks:Qt.size,geo:o.info.memory.geometries,tex:o.info.memory.textures})}}export{Bb as open};
