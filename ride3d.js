/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js 776bfc38f4db. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */
var $d=0,Xf=1,jd=2;var po=1,Kd=2,ca=3,qr=0,Ei=1,Gi=2,mo=0,la=1,_r=2,qf=3,Yf=4,Qd=5;var go=100,tp=101,ep=102,np=103,ip=104,sp=200,rp=201,op=202,ap=203,Zf=204,Jf=205,cp=206,lp=207,hp=208,fp=209,up=210,dp=211,pp=212,mp=213,gp=214,pl=0,ml=1,gl=2,Yo=3,xl=4,_l=5,yl=6,vl=7,Xl=0,xp=1,_p=2,$s=0,$f=1,jf=2,Kf=3,Qf=4,tu=5,eu=6,nu=7;var iu=300,xo=301,ha=302,fa=303,ql=304,Zo=1e3,Hs=1001,Ml=1002,vi=1003,yp=1004;var fc=1005;var ki=1006,Yl=1007;var yr=1008;var Xi=1009,su=1010,ru=1011,ua=1012,Zl=1013,Rs=1014,ms=1015,Cs=1016,Jl=1017,$l=1018,_o=1020,ou=35902,au=35899,cu=1021,lu=1022,Is=1023,gr=1026,vr=1027,jl=1028,Kl=1029,Yr=1030,Ql=1031;var th=1033,uc=33776,dc=33777,pc=33778,mc=33779,eh=35840,nh=35841,ih=35842,sh=35843,rh=36196,oh=37492,ah=37496,ch=37488,lh=37489,gc=37490,hh=37491,fh=37808,uh=37809,dh=37810,ph=37811,mh=37812,gh=37813,xh=37814,_h=37815,yh=37816,vh=37817,Mh=37818,bh=37819,Sh=37820,wh=37821,Ah=36492,Th=36494,Eh=36495,Rh=36283,Ch=36284,xc=36285,Ih=36286;var Va=2300,bl=2301,ul=2302,Ff=2303,Of=2400,Bf=2401,kf=2402;var vp=3200;var _c=0,Mp=1,Mr="",Ai="srgb",Ha="srgb-linear",Wa="linear",Ln="srgb";var dl=7680;var bp=519,Sp=512,wp=513,Ap=514,hu=515,Tp=516,Ep=517,fu=518,uu=519,Rp=35044;var du="300 es",ps=2e3,Jo=2001;function im(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function sm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cp(){let n=Xa("canvas");return n.style.display="block",n}var yd={},$o=null;function pu(...n){let t="THREE."+n.shift();$o?$o("log",t,...n):console.log(t,...n)}function Ip(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tn(...n){n=Ip(n);let t="THREE."+n.shift();if($o)$o("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function an(...n){n=Ip(n);let t="THREE."+n.shift();if($o)$o("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ga(...n){let t=n.join(" ");t in yd||(yd[t]=!0,tn(...n))}function Pp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Lp={[pl]:pl,[gl]:yl,[xl]:xl,[Yo]:_l,[ml]:ml,[yl]:gl,[vl]:vl,[_l]:Yo},Ws=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var df=Math.PI/180,qa=180/Math.PI;function yc(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pi[n&255]+Pi[n>>8&255]+Pi[n>>16&255]+Pi[n>>24&255]+"-"+Pi[t&255]+Pi[t>>8&255]+"-"+Pi[t>>16&15|64]+Pi[t>>24&255]+"-"+Pi[e&63|128]+Pi[e>>8&255]+"-"+Pi[e>>16&255]+Pi[e>>24&255]+Pi[i&255]+Pi[i>>8&255]+Pi[i>>16&255]+Pi[i>>24&255]).toLowerCase()}function Tn(n,t,e){return Math.max(t,Math.min(e,n))}function rm(n,t){return(n%t+t)%t}function pf(n,t,e){return(1-e)*n+e*t}function Dp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function om(n,t){if(t.constructor===Float32Array)return n;let e=mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function am(n,t){if(t.constructor===Float32Array)return n;let e=mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var vu=class vu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Tn(this.x,t.x,e.x),this.y=Tn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Tn(this.x,t,e),this.y=Tn(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vu.prototype.isVector2=!0;var wn=vu,Xs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],f=r[o+0],u=r[o+1],d=r[o+2],x=r[o+3];if(p!==x||l!==f||c!==u||h!==d){let m=l*f+c*u+h*d+p*x;m<0&&(f=-f,u=-u,d=-d,x=-x,m=-m);let g=1-a;if(m<.9995){let A=Math.acos(m),F=Math.sin(A);g=Math.sin(g*A)/F,a=Math.sin(a*A)/F,l=l*g+f*a,c=c*g+u*a,h=h*g+d*a,p=p*g+x*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+d*a,p=p*g+x*a;let A=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=A,c*=A,h*=A,p*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[o],f=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+h*p+l*u-c*f,t[e+1]=l*d+h*f+c*p-a*u,t[e+2]=c*d+h*u+a*f-l*p,t[e+3]=h*d-a*p-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),p=a(r/2),f=l(i/2),u=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*p+c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p-f*u*d;break;case"YXZ":this._x=f*h*p+c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p+f*u*d;break;case"ZXY":this._x=f*h*p-c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p-f*u*d;break;case"ZYX":this._x=f*h*p-c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p+f*u*d;break;case"YZX":this._x=f*h*p+c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p-f*u*d;break;case"XZY":this._x=f*h*p-c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p+f*u*d;break;default:tn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],f=i+a+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>p){let u=2*Math.sqrt(1+i-a-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>p){let u=2*Math.sqrt(1+a-i-p);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Tn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mu=class Mu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),p=2*(r*i-o*e);return this.x=e+l*c+o*p-a*h,this.y=i+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Tn(this.x,t.x,e.x),this.y=Tn(this.y,t.y,e.y),this.z=Tn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Tn(this.x,t,e),this.y=Tn(this.y,t,e),this.z=Tn(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mf.copy(this).projectOnVector(t),this.sub(mf)}reflect(t){return this.sub(mf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mu.prototype.isVector3=!0;var Gt=Mu,mf=new Gt,vd=new Xs,bu=class bu{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],p=i[7],f=i[2],u=i[5],d=i[8],x=s[0],m=s[3],g=s[6],A=s[1],F=s[4],L=s[7],U=s[2],E=s[5],b=s[8];return r[0]=o*x+a*A+l*U,r[3]=o*m+a*F+l*E,r[6]=o*g+a*L+l*b,r[1]=c*x+h*A+p*U,r[4]=c*m+h*F+p*E,r[7]=c*g+h*L+p*b,r[2]=f*x+u*A+d*U,r[5]=f*m+u*F+d*E,r[8]=f*g+u*L+d*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,f=a*l-h*r,u=c*r-o*l,d=e*p+i*f+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=p*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ga("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gf.makeScale(t,e)),this}rotate(t){return Ga("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gf.makeRotation(-t)),this}translate(t,e){return Ga("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bu.prototype.isMatrix3=!0;var ln=bu,gf=new ln,Md=new ln().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new ln().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cm(){let n={enabled:!0,workingColorSpace:Ha,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ln&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ln&&(s.r=qo(s.r),s.g=qo(s.g),s.b=qo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mr?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ha]:{primaries:t,whitePoint:i,transfer:Wa,toXYZ:Md,fromXYZ:bd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ai},outputColorSpaceConfig:{drawingBufferColorSpace:Ai}},[Ai]:{primaries:t,whitePoint:i,transfer:Ln,toXYZ:Md,fromXYZ:bd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ai}}}),n}var Sn=cm();function mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Lo,Sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Lo===void 0&&(Lo=Xa("canvas")),Lo.width=t.width,Lo.height=t.height;let s=Lo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Lo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mr(e[i]/255)*255):e[i]=mr(e[i]);return{data:e,width:t.width,height:t.height}}else return tn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lm=0,jo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=yc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xf(s[o].image)):r.push(xf(s[o]))}else r=xf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function xf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tn("Texture: Unable to serialize Texture."),{})}var hm=0,_f=new Gt,zi=class n extends Ws{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Hs,s=Hs,r=ki,o=yr,a=Is,l=Xi,c=n.DEFAULT_ANISOTROPY,h=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=yc(),this.name="",this.source=new jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wn(0,0),this.repeat=new wn(1,1),this.center=new wn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ln,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_f).x}get height(){return this.source.getSize(_f).y}get depth(){return this.source.getSize(_f).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){tn(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){tn(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zo:t.x=t.x-Math.floor(t.x);break;case Hs:t.x=t.x<0?0:1;break;case Ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zo:t.y=t.y-Math.floor(t.y);break;case Hs:t.y=t.y<0?0:1;break;case Ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zi.DEFAULT_IMAGE=null;zi.DEFAULT_MAPPING=iu;zi.DEFAULT_ANISOTROPY=1;var Su=class Su{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],f=l[1],u=l[5],d=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+x)<.1&&Math.abs(d+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let F=(c+1)/2,L=(u+1)/2,U=(g+1)/2,E=(h+f)/4,b=(p+x)/4,w=(d+m)/4;return F>L&&F>U?F<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(F),s=E/i,r=b/i):L>U?L<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(L),i=E/s,r=w/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=b/r,s=w/r),this.set(i,s,r,e),this}let A=Math.sqrt((m-d)*(m-d)+(p-x)*(p-x)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(m-d)/A,this.y=(p-x)/A,this.z=(f-h)/A,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Tn(this.x,t.x,e.x),this.y=Tn(this.y,t.y,e.y),this.z=Tn(this.z,t.z,e.z),this.w=Tn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Tn(this.x,t,e),this.y=Tn(this.y,t,e),this.z=Tn(this.z,t,e),this.w=Tn(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Su.prototype.isVector4=!0;var $n=Su,wl=class extends Ws{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ki,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new $n(0,0,t,e),this.scissorTest=!1,this.viewport=new $n(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new zi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ki,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new jo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ns=class extends wl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ya=class extends zi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vi,this.minFilter=vi,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends zi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vi,this.minFilter=vi,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wl=class Wl{constructor(t,e,i,s,r,o,a,l,c,h,p,f,u,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,p,f,u,d,x,m)}set(t,e,i,s,r,o,a,l,c,h,p,f,u,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=f,g[3]=u,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Do.setFromMatrixColumn(t,0).length(),r=1/Do.setFromMatrixColumn(t,1).length(),o=1/Do.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*p,d=a*h,x=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=u+d*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=d+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*p,d=c*h,x=c*p;e[0]=f+x*a,e[4]=d*a-u,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=u*a-d,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*p,d=c*h,x=c*p;e[0]=f-x*a,e[4]=-o*p,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*p,d=a*h,x=a*p;e[0]=l*h,e[4]=d*c-u,e[8]=f*c+x,e[1]=l*p,e[5]=x*c+f,e[9]=u*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=x-f*p,e[8]=d*p+u,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*p+d,e[10]=f-x*p}else if(t.order==="XZY"){let f=o*l,u=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=f*p+x,e[5]=o*h,e[9]=u*p-d,e[2]=d*p-u,e[6]=a*h,e[10]=x*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fm,t,um)}lookAt(t,e,i){let s=this.elements;return ts.subVectors(t,e),ts.lengthSq()===0&&(ts.z=1),ts.normalize(),Fr.crossVectors(i,ts),Fr.lengthSq()===0&&(Math.abs(i.z)===1?ts.x+=1e-4:ts.z+=1e-4,ts.normalize(),Fr.crossVectors(i,ts)),Fr.normalize(),Gc.crossVectors(ts,Fr),s[0]=Fr.x,s[4]=Gc.x,s[8]=ts.x,s[1]=Fr.y,s[5]=Gc.y,s[9]=ts.y,s[2]=Fr.z,s[6]=Gc.z,s[10]=ts.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],p=i[5],f=i[9],u=i[13],d=i[2],x=i[6],m=i[10],g=i[14],A=i[3],F=i[7],L=i[11],U=i[15],E=s[0],b=s[4],w=s[8],$=s[12],q=s[1],B=s[5],N=s[9],k=s[13],M=s[2],R=s[6],W=s[10],O=s[14],z=s[3],C=s[7],G=s[11],X=s[15];return r[0]=o*E+a*q+l*M+c*z,r[4]=o*b+a*B+l*R+c*C,r[8]=o*w+a*N+l*W+c*G,r[12]=o*$+a*k+l*O+c*X,r[1]=h*E+p*q+f*M+u*z,r[5]=h*b+p*B+f*R+u*C,r[9]=h*w+p*N+f*W+u*G,r[13]=h*$+p*k+f*O+u*X,r[2]=d*E+x*q+m*M+g*z,r[6]=d*b+x*B+m*R+g*C,r[10]=d*w+x*N+m*W+g*G,r[14]=d*$+x*k+m*O+g*X,r[3]=A*E+F*q+L*M+U*z,r[7]=A*b+F*B+L*R+U*C,r[11]=A*w+F*N+L*W+U*G,r[15]=A*$+F*k+L*O+U*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],u=t[14],d=t[3],x=t[7],m=t[11],g=t[15],A=l*u-c*f,F=a*u-c*p,L=a*f-l*p,U=o*u-c*h,E=o*f-l*h,b=o*p-a*h;return e*(x*A-m*F+g*L)-i*(d*A-m*U+g*E)+s*(d*F-x*U+g*b)-r*(d*L-x*E+m*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],u=t[11],d=t[12],x=t[13],m=t[14],g=t[15],A=e*a-i*o,F=e*l-s*o,L=e*c-r*o,U=i*l-s*a,E=i*c-r*a,b=s*c-r*l,w=h*x-p*d,$=h*m-f*d,q=h*g-u*d,B=p*m-f*x,N=p*g-u*x,k=f*g-u*m,M=A*k-F*N+L*B+U*q-E*$+b*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return t[0]=(a*k-l*N+c*B)*R,t[1]=(s*N-i*k-r*B)*R,t[2]=(x*b-m*E+g*U)*R,t[3]=(f*E-p*b-u*U)*R,t[4]=(l*q-o*k-c*$)*R,t[5]=(e*k-s*q+r*$)*R,t[6]=(m*L-d*b-g*F)*R,t[7]=(h*b-f*L+u*F)*R,t[8]=(o*N-a*q+c*w)*R,t[9]=(i*q-e*N-r*w)*R,t[10]=(d*E-x*L+g*A)*R,t[11]=(p*L-h*E-u*A)*R,t[12]=(a*$-o*B-l*w)*R,t[13]=(e*B-i*$+s*w)*R,t[14]=(x*F-d*U-m*A)*R,t[15]=(h*U-p*F+f*A)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,f=r*c,u=r*h,d=r*p,x=o*h,m=o*p,g=a*p,A=l*c,F=l*h,L=l*p,U=i.x,E=i.y,b=i.z;return s[0]=(1-(x+g))*U,s[1]=(u+L)*U,s[2]=(d-F)*U,s[3]=0,s[4]=(u-L)*E,s[5]=(1-(f+g))*E,s[6]=(m+A)*E,s[7]=0,s[8]=(d+F)*b,s[9]=(m-A)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Do.set(s[0],s[1],s[2]).length(),a=Do.set(s[4],s[5],s[6]).length(),l=Do.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ms.copy(this);let c=1/o,h=1/a,p=1/l;return Ms.elements[0]*=c,Ms.elements[1]*=c,Ms.elements[2]*=c,Ms.elements[4]*=h,Ms.elements[5]*=h,Ms.elements[6]*=h,Ms.elements[8]*=p,Ms.elements[9]*=p,Ms.elements[10]*=p,e.setFromRotationMatrix(Ms),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ps,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),d,x;if(l)d=r/(o-r),x=o*r/(o-r);else if(a===ps)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Jo)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ps,l=!1){let c=this.elements,h=2/(e-t),p=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),d,x;if(l)d=1/(o-r),x=o/(o-r);else if(a===ps)d=-2/(o-r),x=-(o+r)/(o-r);else if(a===Jo)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Wl.prototype.isMatrix4=!0;var En=Wl,Do=new Gt,Ms=new En,fm=new Gt(0,0,0),um=new Gt(1,1,1),Fr=new Gt,Gc=new Gt,ts=new Gt,Sd=new En,wd=new Xs,qs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:tn("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wd.setFromEuler(this),this.setFromQuaternion(wd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qs.DEFAULT_ORDER="XYZ";var Za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dm=0,Ad=new Gt,No=new Xs,hr=new En,Vc=new Gt,Na=new Gt,pm=new Gt,mm=new Xs,Td=new Gt(1,0,0),Ed=new Gt(0,1,0),Rd=new Gt(0,0,1),Cd={type:"added"},gm={type:"removed"},Uo={type:"childadded",child:null},yf={type:"childremoved",child:null},fi=class n extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=yc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Gt,e=new qs,i=new Xs,s=new Gt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new En},normalMatrix:{value:new ln}}),this.matrix=new En,this.matrixWorld=new En,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return No.setFromAxisAngle(t,e),this.quaternion.multiply(No),this}rotateOnWorldAxis(t,e){return No.setFromAxisAngle(t,e),this.quaternion.premultiply(No),this}rotateX(t){return this.rotateOnAxis(Td,t)}rotateY(t){return this.rotateOnAxis(Ed,t)}rotateZ(t){return this.rotateOnAxis(Rd,t)}translateOnAxis(t,e){return Ad.copy(t).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Td,t)}translateY(t){return this.translateOnAxis(Ed,t)}translateZ(t){return this.translateOnAxis(Rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Vc.copy(t):Vc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(Na,Vc,this.up):hr.lookAt(Vc,Na,this.up),this.quaternion.setFromRotationMatrix(hr),s&&(hr.extractRotation(s.matrixWorld),No.setFromRotationMatrix(hr),this.quaternion.premultiply(No.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(an("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cd),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null):an("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gm),yf.child=t,this.dispatchEvent(yf),yf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hr.multiply(t.parent.matrixWorld)),t.applyMatrix4(hr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cd),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,t,pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),f=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fi.DEFAULT_UP=new Gt(0,1,0);fi.DEFAULT_MATRIX_AUTO_UPDATE=!0;fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},xm={type:"move"},Ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Gt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Gt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Gt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Gt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,d=.005;c.inputState.pinching&&f>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ri;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Or={h:0,s:0,l:0},Hc={h:0,s:0,l:0};function vf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $e=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Sn.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Sn.workingColorSpace){return this.r=t,this.g=e,this.b=i,Sn.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Sn.workingColorSpace){if(t=rm(t,1),e=Tn(e,0,1),i=Tn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=vf(o,r,t+1/3),this.g=vf(o,r,t),this.b=vf(o,r,t-1/3)}return Sn.colorSpaceToWorking(this,s),this}setStyle(t,e=Ai){function i(r){r!==void 0&&parseFloat(r)<1&&tn("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:tn("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);tn("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ai){let i=Np[t.toLowerCase()];return i!==void 0?this.setHex(i,e):tn("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}copyLinearToSRGB(t){return this.r=qo(t.r),this.g=qo(t.g),this.b=qo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ai){return Sn.workingToColorSpace(Li.copy(this),t),Math.round(Tn(Li.r*255,0,255))*65536+Math.round(Tn(Li.g*255,0,255))*256+Math.round(Tn(Li.b*255,0,255))}getHexString(t=Ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Sn.workingColorSpace){Sn.workingToColorSpace(Li.copy(this),e);let i=Li.r,s=Li.g,r=Li.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Sn.workingColorSpace){return Sn.workingToColorSpace(Li.copy(this),e),t.r=Li.r,t.g=Li.g,t.b=Li.b,t}getStyle(t=Ai){Sn.workingToColorSpace(Li.copy(this),t);let e=Li.r,i=Li.g,s=Li.b;return t!==Ai?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Or),this.setHSL(Or.h+t,Or.s+e,Or.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Or),t.getHSL(Hc);let i=pf(Or.h,Hc.h,e),s=pf(Or.s,Hc.s,e),r=pf(Or.l,Hc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Li=new $e;$e.NAMES=Np;var Ja=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$a=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qs,this.environmentIntensity=1,this.environmentRotation=new qs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bs=new Gt,fr=new Gt,Mf=new Gt,ur=new Gt,Fo=new Gt,Oo=new Gt,Id=new Gt,bf=new Gt,Sf=new Gt,wf=new Gt,Af=new $n,Tf=new $n,Ef=new $n,Gr=class n{constructor(t=new Gt,e=new Gt,i=new Gt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bs.subVectors(t,e),s.cross(bs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bs.subVectors(s,e),fr.subVectors(i,e),Mf.subVectors(t,e);let o=bs.dot(bs),a=bs.dot(fr),l=bs.dot(Mf),c=fr.dot(fr),h=fr.dot(Mf),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,u=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-u-d,d,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ur)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ur.x),l.addScaledVector(o,ur.y),l.addScaledVector(a,ur.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Af.setScalar(0),Tf.setScalar(0),Ef.setScalar(0),Af.fromBufferAttribute(t,e),Tf.fromBufferAttribute(t,i),Ef.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Af,r.x),o.addScaledVector(Tf,r.y),o.addScaledVector(Ef,r.z),o}static isFrontFacing(t,e,i,s){return bs.subVectors(i,e),fr.subVectors(t,e),bs.cross(fr).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bs.subVectors(this.c,this.b),fr.subVectors(this.a,this.b),bs.cross(fr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Fo.subVectors(s,i),Oo.subVectors(r,i),bf.subVectors(t,i);let l=Fo.dot(bf),c=Oo.dot(bf);if(l<=0&&c<=0)return e.copy(i);Sf.subVectors(t,s);let h=Fo.dot(Sf),p=Oo.dot(Sf);if(h>=0&&p<=h)return e.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Fo,o);wf.subVectors(t,r);let u=Fo.dot(wf),d=Oo.dot(wf);if(d>=0&&u<=d)return e.copy(r);let x=u*c-l*d;if(x<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(Oo,a);let m=h*d-u*p;if(m<=0&&p-h>=0&&u-d>=0)return Id.subVectors(r,s),a=(p-h)/(p-h+(u-d)),e.copy(s).addScaledVector(Id,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(i).addScaledVector(Fo,o).addScaledVector(Oo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ys=class{constructor(t=new Gt(1/0,1/0,1/0),e=new Gt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ss.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ss.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ss.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ss):Ss.fromBufferAttribute(r,o),Ss.applyMatrix4(t.matrixWorld),this.expandByPoint(Ss);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wc.copy(i.boundingBox)),Wc.applyMatrix4(t.matrixWorld),this.union(Wc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ss),Ss.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ua),Xc.subVectors(this.max,Ua),Bo.subVectors(t.a,Ua),ko.subVectors(t.b,Ua),zo.subVectors(t.c,Ua),Br.subVectors(ko,Bo),kr.subVectors(zo,ko),co.subVectors(Bo,zo);let e=[0,-Br.z,Br.y,0,-kr.z,kr.y,0,-co.z,co.y,Br.z,0,-Br.x,kr.z,0,-kr.x,co.z,0,-co.x,-Br.y,Br.x,0,-kr.y,kr.x,0,-co.y,co.x,0];return!Rf(e,Bo,ko,zo,Xc)||(e=[1,0,0,0,1,0,0,0,1],!Rf(e,Bo,ko,zo,Xc))?!1:(qc.crossVectors(Br,kr),e=[qc.x,qc.y,qc.z],Rf(e,Bo,ko,zo,Xc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ss).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ss).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},dr=[new Gt,new Gt,new Gt,new Gt,new Gt,new Gt,new Gt,new Gt],Ss=new Gt,Wc=new Ys,Bo=new Gt,ko=new Gt,zo=new Gt,Br=new Gt,kr=new Gt,co=new Gt,Ua=new Gt,Xc=new Gt,qc=new Gt,lo=new Gt;function Rf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){lo.fromArray(n,r);let a=s.x*Math.abs(lo.x)+s.y*Math.abs(lo.y)+s.z*Math.abs(lo.z),l=t.dot(lo),c=e.dot(lo),h=i.dot(lo);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hi=new Gt,Yc=new wn,_m=0,As=class extends Ws{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_m++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rp,this.updateRanges=[],this.gpuType=ms,this.version=0,this._normalizationScale=t!==void 0?mu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yc.fromBufferAttribute(this,e),Yc.applyMatrix3(t),this.setXY(e,Yc.x,Yc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix3(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):om(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.array)}};var ja=class extends As{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ka=class extends As{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var hn=class extends As{constructor(t,e,i){super(new Float32Array(t),e,i)}},ym=new Ys,Fa=new Gt,Cf=new Gt,Zs=class{constructor(t=new Gt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ym.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fa.subVectors(t,this.center);let e=Fa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Fa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fa.copy(t.center).add(Cf)),this.expandByPoint(Fa.copy(t.center).sub(Cf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vm=0,ds=new En,If=new fi,Go=new Gt,es=new Ys,Oa=new Ys,yi=new Gt,Yn=class n extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=yc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(im(t)?Ka:ja)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ln().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ds.makeRotationFromQuaternion(t),this.applyMatrix4(ds),this}rotateX(t){return ds.makeRotationX(t),this.applyMatrix4(ds),this}rotateY(t){return ds.makeRotationY(t),this.applyMatrix4(ds),this}rotateZ(t){return ds.makeRotationZ(t),this.applyMatrix4(ds),this}translate(t,e,i){return ds.makeTranslation(t,e,i),this.applyMatrix4(ds),this}scale(t,e,i){return ds.makeScale(t,e,i),this.applyMatrix4(ds),this}lookAt(t){return If.lookAt(t),If.updateMatrix(),this.applyMatrix4(If.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Go).negate(),this.translate(Go.x,Go.y,Go.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new hn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&tn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){an("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Gt(-1/0,-1/0,-1/0),new Gt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];es.setFromBufferAttribute(r),this.morphTargetsRelative?(yi.addVectors(this.boundingBox.min,es.min),this.boundingBox.expandByPoint(yi),yi.addVectors(this.boundingBox.max,es.max),this.boundingBox.expandByPoint(yi)):(this.boundingBox.expandByPoint(es.min),this.boundingBox.expandByPoint(es.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&an('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){an("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Gt,1/0);return}if(t){let i=this.boundingSphere.center;if(es.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Oa.setFromBufferAttribute(a),this.morphTargetsRelative?(yi.addVectors(es.min,Oa.min),es.expandByPoint(yi),yi.addVectors(es.max,Oa.max),es.expandByPoint(yi)):(es.expandByPoint(Oa.min),es.expandByPoint(Oa.max))}es.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)yi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(yi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)yi.fromBufferAttribute(a,c),l&&(Go.fromBufferAttribute(t,c),yi.add(Go)),s=Math.max(s,i.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&an('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){an("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new As(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let $=0;$<i.count;$++)a[$]=new Gt,l[$]=new Gt;let h=new Gt,p=new Gt,f=new Gt,u=new wn,d=new wn,x=new wn,m=new Gt,g=new Gt;function A($,q,B){c[$]=c[q]=c[B]=1,h.fromBufferAttribute(i,$),p.fromBufferAttribute(i,q),f.fromBufferAttribute(i,B),u.fromBufferAttribute(r,$),d.fromBufferAttribute(r,q),x.fromBufferAttribute(r,B),p.sub(h),f.sub(h),d.sub(u),x.sub(u);let N=1/(d.x*x.y-x.x*d.y);isFinite(N)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(N),g.copy(f).multiplyScalar(d.x).addScaledVector(p,-x.x).multiplyScalar(N),a[$].add(m),a[q].add(m),a[B].add(m),l[$].add(g),l[q].add(g),l[B].add(g))}let F=this.groups;F.length===0&&(F=[{start:0,count:t.count}]);for(let $=0,q=F.length;$<q;++$){let B=F[$],N=B.start,k=B.count;for(let M=N,R=N+k;M<R;M+=3)A(t.getX(M+0),t.getX(M+1),t.getX(M+2))}let L=new Gt,U=new Gt,E=new Gt,b=new Gt;function w($){E.fromBufferAttribute(s,$),b.copy(E);let q=a[$];L.copy(q),L.sub(E.multiplyScalar(E.dot(q))).normalize(),U.crossVectors(b,q);let N=U.dot(l[$])<0?-1:1;o.setXYZW($,L.x,L.y,L.z,N)}for(let $=0,q=i.count;$<q;++$)c[$]&&w($);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new As(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new Gt,r=new Gt,o=new Gt,a=new Gt,l=new Gt,c=new Gt,h=new Gt,p=new Gt;if(t)for(let f=0,u=t.count;f<u;f+=3){let d=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yi.fromBufferAttribute(t,e),yi.normalize(),t.setXYZ(e,yi.x,yi.y,yi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,f=new c.constructor(l.length*h),u=0,d=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)f[d++]=c[u++]}return new As(f,h,p)}if(this.index===null)return tn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let u=c[p];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pf=new Gt,Mm=new Gt,bm=new ln,ws=class{constructor(t=new Gt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Pf.subVectors(i,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Pf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||bm.getNormalMatrix(t),s=this.coplanarPoint(Pf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sm=0,Ts=class extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=yc(),this.name="",this.type="Material",this.blending=la,this.side=qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zf,this.blendDst=Jf,this.blendEquation=go,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dl,this.stencilZFail=dl,this.stencilZPass=dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){tn(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){tn(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ws().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new wn().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wn().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pr=new Gt,Lf=new Gt,Zc=new Gt,Jc=new Gt,Qo=class{constructor(t=new Gt,e=new Gt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pr.copy(this.origin).addScaledVector(this.direction,e),pr.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Lf.copy(t).add(e).multiplyScalar(.5),Zc.copy(e).sub(t).normalize(),Jc.copy(this.origin).sub(Lf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zc),a=Jc.dot(this.direction),l=-Jc.dot(Zc),c=Jc.lengthSq(),h=Math.abs(1-o*o),p,f,u,d;if(h>0)if(p=o*l-a,f=o*a-l,d=r*h,p>=0)if(f>=-d)if(f<=d){let x=1/h;p*=x,f*=x,u=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f<=-d?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c):f<=d?(p=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Lf).addScaledVector(Zc,f),u}intersectSphere(t,e){if(t.radius<0)return null;pr.subVectors(t.center,this.origin);let i=pr.dot(this.direction),s=pr.dot(pr)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,pr)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,f=t.y-o.y,u=t.z-o.z,d=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,A=i.y-o.y,F=i.z-o.z,L=Math.abs(l),U=Math.abs(c),E=Math.abs(h),b,w,$,q,B,N,k,M,R,W,O,z;if(L>=U&&L>=E?($=l,N=p,R=d,z=g,l>=0?(b=c,w=h,q=f,B=u,k=x,M=m,W=A,O=F):(b=h,w=c,q=u,B=f,k=m,M=x,W=F,O=A)):U>=E?($=c,N=f,R=x,z=A,c>=0?(b=h,w=l,q=u,B=p,k=m,M=d,W=F,O=g):(b=l,w=h,q=p,B=u,k=d,M=m,W=g,O=F)):($=h,N=u,R=m,z=F,h>=0?(b=l,w=c,q=p,B=f,k=d,M=x,W=g,O=A):(b=c,w=l,q=f,B=p,k=x,M=d,W=A,O=g)),$===0)return null;let C=b/$,G=w/$,X=1/$,lt=q-C*N,_t=B-G*N,st=k-C*R,yt=M-G*R,ht=W-C*z,bt=O-G*z,Rt=ht*yt-bt*st,ot=lt*bt-_t*ht,Tt=st*_t-yt*lt;if(s){if(Rt<0||ot<0||Tt<0)return null}else if((Rt<0||ot<0||Tt<0)&&(Rt>0||ot>0||Tt>0))return null;let Z=Rt+ot+Tt;if(Z===0)return null;let rt=X*(Rt*N+ot*R+Tt*z);return(Z>0?rt<0:rt>0)?null:this.at(rt/Z,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qs,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pd=new En,ho=new Qo,$c=new Zs,Ld=new Gt,jc=new Gt,Kc=new Gt,Qc=new Gt,Df=new Gt,tl=new Gt,Dd=new Gt,el=new Gt,gn=class extends fi{constructor(t=new Yn,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){tl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],p=r[l];h!==0&&(Df.fromBufferAttribute(p,t),o?tl.addScaledVector(Df,h):tl.addScaledVector(Df.sub(e),h))}e.add(tl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(r),ho.copy(t.ray).recast(t.near),!($c.containsPoint(ho.origin)===!1&&(ho.intersectSphere($c,Ld)===null||ho.origin.distanceToSquared(Ld)>(t.far-t.near)**2))&&(Pd.copy(r).invert(),ho.copy(t.ray).applyMatrix4(Pd),!(i.boundingBox!==null&&ho.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ho)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o[m.materialIndex],A=Math.max(m.start,u.start),F=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let L=A,U=F;L<U;L+=3){let E=a.getX(L),b=a.getX(L+1),w=a.getX(L+2);s=nl(this,g,t,i,c,h,p,E,b,w),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=d,g=x;m<g;m+=3){let A=a.getX(m),F=a.getX(m+1),L=a.getX(m+2);s=nl(this,o,t,i,c,h,p,A,F,L),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o[m.materialIndex],A=Math.max(m.start,u.start),F=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let L=A,U=F;L<U;L+=3){let E=L,b=L+1,w=L+2;s=nl(this,g,t,i,c,h,p,E,b,w),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=d,g=x;m<g;m+=3){let A=m,F=m+1,L=m+2;s=nl(this,o,t,i,c,h,p,A,F,L),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function wm(n,t,e,i,s,r,o,a){let l;if(t.side===Ei?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===qr,a),l===null)return null;el.copy(a),el.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(el);return c<e.near||c>e.far?null:{distance:c,point:el.clone(),object:n}}function nl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,jc),n.getVertexPosition(l,Kc),n.getVertexPosition(c,Qc);let h=wm(n,t,e,i,jc,Kc,Qc,Dd);if(h){let p=new Gt;Gr.getBarycoord(Dd,jc,Kc,Qc,p),s&&(h.uv=Gr.getInterpolatedAttribute(s,a,l,c,p,new wn)),r&&(h.uv1=Gr.getInterpolatedAttribute(r,a,l,c,p,new wn)),o&&(h.normal=Gr.getInterpolatedAttribute(o,a,l,c,p,new Gt),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Gt,materialIndex:0};Gr.getNormal(jc,Kc,Qc,f.normal),h.face=f,h.barycoord=p}return h}var Qa=class extends zi{constructor(t=null,e=1,i=1,s,r,o,a,l,c=vi,h=vi,p,f){super(null,o,a,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tc=class extends As{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vo=new En,Nd=new En,il=[],Ud=new Ys,Am=new En,Ba=new gn,ka=new Zs,Js=class extends gn{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Am)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ys),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vo),Ud.copy(t.boundingBox).applyMatrix4(Vo),this.boundingBox.union(Ud)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vo),ka.copy(t.boundingSphere).applyMatrix4(Vo),this.boundingSphere.union(ka)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(i),t.ray.intersectsSphere(ka)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vo),Nd.multiplyMatrices(i,Vo),Ba.matrixWorld=Nd,Ba.raycast(t,il);for(let o=0,a=il.length;o<a;o++){let l=il[o];l.instanceId=r,l.object=this,e.push(l)}il.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new tc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qa(new Float32Array(s*this.count),s,this.count,jl,ms));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fo=new Zs,Tm=new wn(.5,.5),sl=new Gt,Vr=class{constructor(t=new ws,e=new ws,i=new ws,s=new ws,r=new ws,o=new ws){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ps,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],u=r[7],d=r[8],x=r[9],m=r[10],g=r[11],A=r[12],F=r[13],L=r[14],U=r[15];if(s[0].setComponents(c-o,u-h,g-d,U-A).normalize(),s[1].setComponents(c+o,u+h,g+d,U+A).normalize(),s[2].setComponents(c+a,u+p,g+x,U+F).normalize(),s[3].setComponents(c-a,u-p,g-x,U-F).normalize(),i)s[4].setComponents(l,f,m,L).normalize(),s[5].setComponents(c-l,u-f,g-m,U-L).normalize();else if(s[4].setComponents(c-l,u-f,g-m,U-L).normalize(),e===ps)s[5].setComponents(c+l,u+f,g+m,U+L).normalize();else if(e===Jo)s[5].setComponents(l,f,m,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fo)}intersectsSprite(t){fo.center.set(0,0,0);let e=Tm.distanceTo(t.center);return fo.radius=.7071067811865476+e,fo.applyMatrix4(t.matrixWorld),this.intersectsSphere(fo)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(sl.x=s.normal.x>0?t.max.x:t.min.x,sl.y=s.normal.y>0?t.max.y:t.min.y,sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fd=new En,Tl=class n{constructor(){this.coordinateSystem=ps,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Vr),i[s].setFromProjectionMatrix(Fd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ta=class extends Ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},El=new Gt,Rl=new Gt,Od=new En,za=new Qo,rl=new Zs,Nf=new Gt,Bd=new Gt,Cl=class extends fi{constructor(t=new Yn,e=new ta){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)El.fromBufferAttribute(e,s-1),Rl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=El.distanceTo(Rl);t.setAttribute("lineDistance",new hn(i,1))}else tn("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,t.ray.intersectsSphere(rl)===!1)return;Od.copy(s).invert(),za.copy(t.ray).applyMatrix4(Od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=u,m=d-1;x<m;x+=c){let g=h.getX(x),A=h.getX(x+1),F=ol(this,t,za,l,g,A,x);F&&e.push(F)}if(this.isLineLoop){let x=h.getX(d-1),m=h.getX(u),g=ol(this,t,za,l,x,m,d-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=u,m=d-1;x<m;x+=c){let g=ol(this,t,za,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=ol(this,t,za,l,d-1,u,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ol(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(El.fromBufferAttribute(a,s),Rl.fromBufferAttribute(a,r),e.distanceSqToSegment(El,Rl,Nf,Bd)>i)return;Nf.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Nf);if(!(c<t.near||c>t.far))return{distance:c,point:Bd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var kd=new Gt,zd=new Gt,ea=class extends Cl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)kd.fromBufferAttribute(e,s),zd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+kd.distanceTo(zd);t.setAttribute("lineDistance",new hn(i,1))}else tn("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var uo=class extends Ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gd=new En,zf=new Qo,al=new Zs,cl=new Gt,na=class extends fi{constructor(t=new Yn,e=new uo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(s),al.radius+=r,t.ray.intersectsSphere(al)===!1)return;Gd.copy(s).invert(),zf.copy(t.ray).applyMatrix4(Gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,p=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let d=f,x=u;d<x;d++){let m=c.getX(d);cl.fromBufferAttribute(p,m),Vd(cl,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let d=f,x=u;d<x;d++)cl.fromBufferAttribute(p,d),Vd(cl,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vd(n,t,e,i,s,r,o){let a=zf.distanceSqToPoint(n);if(a<e){let l=new Gt;zf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ec=class extends zi{constructor(t=[],e=xo,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ia=class extends zi{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xr=class extends zi{constructor(t,e,i=Rs,s,r,o,a=vi,l=vi,c,h=gr,p=1){if(h!==gr&&h!==vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},nc=class extends xr{constructor(t,e=Rs,i=xo,s,r,o=vi,a=vi,l,c=gr){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ic=class extends zi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},sa=class n extends Yn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],f=0,u=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new hn(c,3)),this.setAttribute("normal",new hn(h,3)),this.setAttribute("uv",new hn(p,2));function d(x,m,g,A,F,L,U,E,b,w,$){let q=L/b,B=U/w,N=L/2,k=U/2,M=E/2,R=b+1,W=w+1,O=0,z=0,C=new Gt;for(let G=0;G<W;G++){let X=G*B-k;for(let lt=0;lt<R;lt++){let _t=lt*q-N;C[x]=_t*A,C[m]=X*F,C[g]=M,c.push(C.x,C.y,C.z),C[x]=0,C[m]=0,C[g]=E>0?1:-1,h.push(C.x,C.y,C.z),p.push(lt/b),p.push(1-G/w),O+=1}}for(let G=0;G<w;G++)for(let X=0;X<b;X++){let lt=f+X+R*G,_t=f+X+R*(G+1),st=f+(X+1)+R*(G+1),yt=f+(X+1)+R*G;l.push(lt,_t,yt),l.push(_t,st,yt),z+=6}a.addGroup(u,z,$),u+=z,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var is=class n extends Yn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,p=t/a,f=e/l,u=[],d=[],x=[],m=[];for(let g=0;g<h;g++){let A=g*f-o;for(let F=0;F<c;F++){let L=F*p-r;d.push(L,-A,0),x.push(0,0,1),m.push(F/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let A=0;A<a;A++){let F=A+c*g,L=A+c*(g+1),U=A+1+c*(g+1),E=A+1+c*g;u.push(F,L,E),u.push(L,U,E)}this.setIndex(u),this.setAttribute("position",new hn(d,3)),this.setAttribute("normal",new hn(x,3)),this.setAttribute("uv",new hn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var sc=class n extends Yn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new Gt,f=new Gt,u=[],d=[],x=[],m=[];for(let g=0;g<=i;g++){let A=[],F=g/i,L=o+F*a,U=t*Math.cos(L),E=Math.sqrt(t*t-U*U),b=0;g===0&&o===0?b=.5/e:g===i&&l===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){let $=w/e,q=s+$*r;p.x=-E*Math.cos(q),p.y=U,p.z=E*Math.sin(q),d.push(p.x,p.y,p.z),f.copy(p).normalize(),x.push(f.x,f.y,f.z),m.push($+b,1-F),A.push(c++)}h.push(A)}for(let g=0;g<i;g++)for(let A=0;A<e;A++){let F=h[g][A+1],L=h[g][A],U=h[g+1][A],E=h[g+1][A+1];(g!==0||o>0)&&u.push(F,L,E),(g!==i-1||l<Math.PI)&&u.push(L,U,E)}this.setIndex(u),this.setAttribute("position",new hn(d,3)),this.setAttribute("normal",new hn(x,3)),this.setAttribute("uv",new hn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function yo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Hd(s))s.isRenderTargetTexture?(tn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Hd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Di(n){let t={};for(let e=0;e<n.length;e++){let i=yo(n[e]);for(let s in i)t[s]=i[s]}return t}function Hd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Em(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function gu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sn.workingColorSpace}var Up={clone:yo,merge:Di},Rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ss=class extends Ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rm,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yo(t.uniforms),this.uniformsGroups=Em(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(s.value);break;case"v2":this.uniforms[i].value=new wn().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Gt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new $n().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ln().fromArray(s.value);break;case"m4":this.uniforms[i].value=new En().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Il=class extends ss{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Es=class extends Ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new wn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rs=class extends Ts{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new wn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qs,this.combine=Xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pl=class extends Ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ll=class extends Ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ho(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ll(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Hr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dl=class extends Hr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Of,endingEnd:Of}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bf:r=t,a=2*e-i;break;case kf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bf:o=t,l=2*i-e;break;case kf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,u=this._weightNext,d=(i-e)/(s-e),x=d*d,m=x*d,g=-f*m+2*f*x-f*d,A=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*d+1,F=(-1-u)*m+(1.5+u)*x+.5*d,L=u*m-u*x;for(let U=0;U!==a;++U)r[U]=g*o[h+U]+A*o[c+U]+F*o[l+U]+L*o[p+U];return r}},Nl=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),p=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*h;return r}},Ul=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fl=class extends Hr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let d=(i-e)/(s-e),x=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*d;return r}let f=a*2,u=t-1;for(let d=0;d!==a;++d){let x=o[c+d],m=o[l+d],g=u*f+d*2,A=p[g],F=p[g+1],L=t*f+d*2,U=h[L],E=h[L+1],b=Pm(i,e,A,U,s);r[d]=Fp(b,x,F,E,m)}return r}};function Fp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Im(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Pm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Fp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Im(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var os=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ho(e,this.TimeBufferType),this.values=Ho(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ho(t.times,Array),values:Ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ll(t.settings)&&(i.settings={inTangents:Ho(t.settings.inTangents,Array),outTangents:Ho(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Va:e=this.InterpolantFactoryMethodDiscrete;break;case bl:e=this.InterpolantFactoryMethodLinear;break;case ul:e=this.InterpolantFactoryMethodSmooth;break;case Ff:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tn("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return ul;case this.InterpolantFactoryMethodBezier:return Ff}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ll(this.settings)&&(Wd(this.settings.inTangents,t),Wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ll(this.settings)&&(Xd(this.settings.inTangents,t),Xd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(an("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(an("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){an("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){an("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){an("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ul,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*i,f=p-i,u=p+i;for(let d=0;d!==i;++d){let x=e[p+d];if(x!==e[f+d]||x!==e[u+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,f=o*i;for(let u=0;u!==i;++u)e[f+u]=e[p+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ll(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Xd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}os.prototype.ValueTypeName="";os.prototype.TimeBufferType=Float32Array;os.prototype.ValueBufferType=Float32Array;os.prototype.DefaultInterpolation=bl;var Wr=class extends os{constructor(t,e,i){super(t,e,i)}};Wr.prototype.ValueTypeName="bool";Wr.prototype.ValueBufferType=Array;Wr.prototype.DefaultInterpolation=Va;Wr.prototype.InterpolantFactoryMethodLinear=void 0;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends os{constructor(t,e,i,s){super(t,e,i,s)}};Ol.prototype.ValueTypeName="color";var Bl=class extends os{constructor(t,e,i,s){super(t,e,i,s)}};Bl.prototype.ValueTypeName="number";var kl=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Xs.slerpFlat(r,0,o,c-a,o,c,l);return r}},rc=class extends os{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};rc.prototype.ValueTypeName="quaternion";rc.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends os{constructor(t,e,i){super(t,e,i)}};Xr.prototype.ValueTypeName="string";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=Va;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends os{constructor(t,e,i,s){super(t,e,i,s)}};zl.prototype.ValueTypeName="vector";var Gl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let u=c[p],d=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Op=new Gl,Vl=class{constructor(t){this.manager=t!==void 0?t:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ra=class extends fi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},oc=class extends ra{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Uf=new En,qd=new Gt,Yd=new Gt,ac=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wn(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new En,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new wn(1,1),this._viewportCount=1,this._viewports=[new $n(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qd.setFromMatrixPosition(t.matrixWorld),e.position.copy(qd),Yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Uf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Uf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Jo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Uf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},hl=new Gt,fl=new Xs,Vs=new Gt,cc=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new En,this.projectionMatrix=new En,this.projectionMatrixInverse=new En,this.coordinateSystem=ps,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(hl,fl,Vs),Vs.x===1&&Vs.y===1&&Vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,fl,Vs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(hl,fl,Vs),Vs.x===1&&Vs.y===1&&Vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,fl,Vs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zr=new Gt,Zd=new wn,Jd=new wn,Ti=class extends cc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(df*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(df*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zr.x,zr.y).multiplyScalar(-t/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-t/zr.z)}getViewSize(t,e){return this.getViewBounds(t,Zd,Jd),e.subVectors(Jd,Zd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(df*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gf=class extends ac{constructor(){super(new Ti(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=qa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},lc=class extends ra{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var hc=class extends cc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vf=class extends ac{constructor(){super(new hc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new Vf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wo=-90,Xo=1,aa=class extends fi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ti(Wo,Xo,t,e);s.layers=this.layers,this.add(s);let r=new Ti(Wo,Xo,t,e);r.layers=this.layers,this.add(r);let o=new Ti(Wo,Xo,t,e);o.layers=this.layers,this.add(o);let a=new Ti(Wo,Xo,t,e);a.layers=this.layers,this.add(a);let l=new Ti(Wo,Xo,t,e);l.layers=this.layers,this.add(l);let c=new Ti(Wo,Xo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ps)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,f,u),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Hl=class extends Ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xu="\\[\\]\\.:\\/",Lm=new RegExp("["+xu+"]","g"),_u="[^"+xu+"]",Dm="[^"+xu.replace("\\.","")+"]",Nm=/((?:WC+[\/:])*)/.source.replace("WC",_u),Um=/(WCOD+)?/.source.replace("WCOD",Dm),Fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),Om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),Bm=new RegExp("^"+Nm+Um+Fm+Om+"$"),km=["material","materials","bones","map"],Hf=class{constructor(t,e,i){let s=i||qn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},qn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(t){let e=Bm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);km.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){tn("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){an("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){an("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){an("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){an("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){an("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){an("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){an("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;an("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){an("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){an("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qn.Composite=Hf;qn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qn.prototype.GetterByBindingType=[qn.prototype._getValue_direct,qn.prototype._getValue_array,qn.prototype._getValue_arrayElement,qn.prototype._getValue_toArray];qn.prototype.SetterByBindingTypeAndVersioning=[[qn.prototype._setValue_direct,qn.prototype._setValue_direct_setNeedsUpdate,qn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qn.prototype._setValue_array,qn.prototype._setValue_array_setNeedsUpdate,qn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qn.prototype._setValue_arrayElement,qn.prototype._setValue_arrayElement_setNeedsUpdate,qn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qn.prototype._setValue_fromArray,qn.prototype._setValue_fromArray_setNeedsUpdate,qn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sy=new Float32Array(1);var wu=class wu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};wu.prototype.isMatrix2=!0;var Wf=wu;function yu(n,t,e,i){let s=zm(i);switch(e){case cu:return n*t;case jl:return n*t/s.components*s.byteLength;case Kl:return n*t/s.components*s.byteLength;case Yr:return n*t*2/s.components*s.byteLength;case Ql:return n*t*2/s.components*s.byteLength;case lu:return n*t*3/s.components*s.byteLength;case Is:return n*t*4/s.components*s.byteLength;case th:return n*t*4/s.components*s.byteLength;case uc:case dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case pc:case mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nh:case sh:return Math.max(n,16)*Math.max(t,8)/4;case eh:case ih:return Math.max(n,8)*Math.max(t,8)/2;case rh:case oh:case ch:case lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ah:case gc:case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ah:case Th:case Eh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Rh:case Ch:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xc:case Ih:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zm(n){switch(n){case Xi:case su:return{byteLength:1,components:1};case ua:case ru:case Cs:return{byteLength:2,components:1};case Jl:case $l:return{byteLength:2,components:4};case Rs:case Zl:case ms:return{byteLength:4,components:1};case ou:case au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?tn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function r0(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Vm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,h);else{p.sort((u,d)=>u.start-d.start);let f=0;for(let u=1;u<p.length;u++){let d=p[f],x=p[u];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++f,p[f]=x)}p.length=f+1;for(let u=0,d=p.length;u<d;u++){let x=p[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Hm=`#ifdef USE_ALPHAHASH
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
}`,un={alphahash_fragment:Hm,alphahash_pars_fragment:Wm,alphamap_fragment:Xm,alphamap_pars_fragment:qm,alphatest_fragment:Ym,alphatest_pars_fragment:Zm,aomap_fragment:Jm,aomap_pars_fragment:$m,batching_pars_vertex:jm,batching_vertex:Km,begin_vertex:Qm,beginnormal_vertex:t1,bsdfs:e1,iridescence_fragment:n1,bumpmap_pars_fragment:i1,clipping_planes_fragment:s1,clipping_planes_pars_fragment:r1,clipping_planes_pars_vertex:o1,clipping_planes_vertex:a1,color_fragment:c1,color_pars_fragment:l1,color_pars_vertex:h1,color_vertex:f1,common:u1,defaultnormal_vertex:d1,displacementmap_pars_vertex:p1,displacementmap_vertex:m1,emissivemap_fragment:g1,emissivemap_pars_fragment:x1,colorspace_fragment:_1,colorspace_pars_fragment:y1,envmap_fragment:v1,envmap_common_pars_fragment:M1,envmap_pars_fragment:b1,envmap_pars_vertex:S1,envmap_physical_pars_fragment:N1,envmap_vertex:w1,fog_vertex:A1,fog_pars_vertex:T1,fog_fragment:E1,fog_pars_fragment:R1,gradientmap_pars_fragment:C1,lightmap_pars_fragment:I1,lights_lambert_fragment:P1,lights_lambert_pars_fragment:L1,lights_pars_begin:D1,lights_toon_fragment:U1,lights_toon_pars_fragment:F1,lights_phong_fragment:O1,lights_phong_pars_fragment:B1,lights_physical_fragment:k1,lights_physical_pars_fragment:z1,lights_fragment_begin:G1,lights_fragment_maps:V1,lights_fragment_end:H1,lightprobes_pars_fragment:W1,logdepthbuf_fragment:X1,logdepthbuf_pars_fragment:q1,logdepthbuf_pars_vertex:Y1,logdepthbuf_vertex:Z1,map_fragment:J1,map_pars_fragment:$1,map_particle_fragment:j1,map_particle_pars_fragment:K1,metalnessmap_fragment:Q1,metalnessmap_pars_fragment:tg,morphinstance_vertex:eg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:og,normal_fragment_maps:ag,normal_pars_fragment:cg,normal_pars_vertex:lg,normal_vertex:hg,normalmap_pars_fragment:fg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:xg,premultiplied_alpha_fragment:_g,project_vertex:yg,dithering_fragment:vg,dithering_pars_fragment:Mg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Ag,shadowmap_vertex:Tg,shadowmask_pars_fragment:Eg,skinbase_vertex:Rg,skinning_pars_vertex:Cg,skinning_vertex:Ig,skinnormal_vertex:Pg,specularmap_fragment:Lg,specularmap_pars_fragment:Dg,tonemapping_fragment:Ng,tonemapping_pars_fragment:Ug,transmission_fragment:Fg,transmission_pars_fragment:Og,uv_pars_fragment:Bg,uv_pars_vertex:kg,uv_vertex:zg,worldpos_vertex:Gg,background_vert:Vg,background_frag:Hg,backgroundCube_vert:Wg,backgroundCube_frag:Xg,cube_vert:qg,cube_frag:Yg,depth_vert:Zg,depth_frag:Jg,distance_vert:$g,distance_frag:jg,equirect_vert:Kg,equirect_frag:Qg,linedashed_vert:t2,linedashed_frag:e2,meshbasic_vert:n2,meshbasic_frag:i2,meshlambert_vert:s2,meshlambert_frag:r2,meshmatcap_vert:o2,meshmatcap_frag:a2,meshnormal_vert:c2,meshnormal_frag:l2,meshphong_vert:h2,meshphong_frag:f2,meshphysical_vert:u2,meshphysical_frag:d2,meshtoon_vert:p2,meshtoon_frag:m2,points_vert:g2,points_frag:x2,shadow_vert:_2,shadow_frag:y2,sprite_vert:v2,sprite_frag:M2},Le={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ln},alphaMap:{value:null},alphaMapTransform:{value:new ln},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ln}},envmap:{envMap:{value:null},envMapRotation:{value:new ln},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ln}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ln}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ln},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ln},normalScale:{value:new wn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ln},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ln}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ln}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ln}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ln},alphaTest:{value:0},uvTransform:{value:new ln}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new wn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ln},alphaMap:{value:null},alphaMapTransform:{value:new ln},alphaTest:{value:0}}},Ks={basic:{uniforms:Di([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:un.meshbasic_vert,fragmentShader:un.meshbasic_frag},lambert:{uniforms:Di([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:un.meshlambert_vert,fragmentShader:un.meshlambert_frag},phong:{uniforms:Di([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:un.meshphong_vert,fragmentShader:un.meshphong_frag},standard:{uniforms:Di([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:un.meshphysical_vert,fragmentShader:un.meshphysical_frag},toon:{uniforms:Di([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new $e(0)}}]),vertexShader:un.meshtoon_vert,fragmentShader:un.meshtoon_frag},matcap:{uniforms:Di([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:un.meshmatcap_vert,fragmentShader:un.meshmatcap_frag},points:{uniforms:Di([Le.points,Le.fog]),vertexShader:un.points_vert,fragmentShader:un.points_frag},dashed:{uniforms:Di([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:un.linedashed_vert,fragmentShader:un.linedashed_frag},depth:{uniforms:Di([Le.common,Le.displacementmap]),vertexShader:un.depth_vert,fragmentShader:un.depth_frag},normal:{uniforms:Di([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:un.meshnormal_vert,fragmentShader:un.meshnormal_frag},sprite:{uniforms:Di([Le.sprite,Le.fog]),vertexShader:un.sprite_vert,fragmentShader:un.sprite_frag},background:{uniforms:{uvTransform:{value:new ln},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:un.background_vert,fragmentShader:un.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ln}},vertexShader:un.backgroundCube_vert,fragmentShader:un.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:un.cube_vert,fragmentShader:un.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:un.equirect_vert,fragmentShader:un.equirect_frag},distance:{uniforms:Di([Le.common,Le.displacementmap,{referencePosition:{value:new Gt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:un.distance_vert,fragmentShader:un.distance_frag},shadow:{uniforms:Di([Le.lights,Le.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:un.shadow_vert,fragmentShader:un.shadow_frag}};Ks.physical={uniforms:Di([Ks.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ln},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ln},clearcoatNormalScale:{value:new wn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ln},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ln},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ln},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ln},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ln},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ln},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ln},transmissionSamplerSize:{value:new wn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ln},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ln},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ln},anisotropyVector:{value:new wn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ln}}]),vertexShader:un.meshphysical_vert,fragmentShader:un.meshphysical_frag};var Ph={r:0,b:0,g:0},b2=new En,o0=new ln;o0.set(-1,0,0,0,1,0,0,0,1);function S2(n,t,e,i,s,r){let o=new $e(0),a=s===!0?0:1,l,c,h=null,p=0,f=null;function u(A){let F=A.isScene===!0?A.background:null;if(F&&F.isTexture){let L=A.backgroundBlurriness>0;F=t.get(F,L)}return F}function d(A){let F=!1,L=u(A);L===null?m(o,a):L&&L.isColor&&(m(L,1),F=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?e.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||F)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(A,F){let L=u(F);L&&L.isCubeTexture?(c===void 0&&(c=new gn(new sa(1,1,1),new ss({name:"BackgroundCubeMaterial",uniforms:yo(Ks.backgroundCube.uniforms),vertexShader:Ks.backgroundCube.vertexShader,fragmentShader:Ks.backgroundCube.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(U,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=L,c.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b2.makeRotationFromEuler(F.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(o0),c.material.toneMapped=Sn.getTransfer(L.colorSpace)!==Ln,(h!==L||p!==L.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=L,p=L.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new gn(new is(2,2),new ss({name:"BackgroundMaterial",uniforms:yo(Ks.background.uniforms),vertexShader:Ks.background.vertexShader,fragmentShader:Ks.background.fragmentShader,side:qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,l.material.toneMapped=Sn.getTransfer(L.colorSpace)!==Ln,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||p!==L.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=L,p=L.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function m(A,F){A.getRGB(Ph,gu(n)),e.buffers.color.setClear(Ph.r,Ph.g,Ph.b,F,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,F=1){o.set(A),a=F,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,m(o,a)},render:d,addToRenderList:x,dispose:g}}function w2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(B,N,k,M,R){let W=!1,O=p(B,M,k,N);r!==O&&(r=O,c(r.object)),W=u(B,M,k,R),W&&d(B,M,k,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,L(B,N,k,M),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function p(B,N,k,M){let R=M.wireframe===!0,W=i[N.id];W===void 0&&(W={},i[N.id]=W);let O=B.isInstancedMesh===!0?B.id:0,z=W[O];z===void 0&&(z={},W[O]=z);let C=z[k.id];C===void 0&&(C={},z[k.id]=C);let G=C[R];return G===void 0&&(G=f(l()),C[R]=G),G}function f(B){let N=[],k=[],M=[];for(let R=0;R<e;R++)N[R]=0,k[R]=0,M[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:M,object:B,attributes:{},index:null}}function u(B,N,k,M){let R=r.attributes,W=N.attributes,O=0,z=k.getAttributes();for(let C in z)if(z[C].location>=0){let X=R[C],lt=W[C];if(lt===void 0&&(C==="instanceMatrix"&&B.instanceMatrix&&(lt=B.instanceMatrix),C==="instanceColor"&&B.instanceColor&&(lt=B.instanceColor)),X===void 0||X.attribute!==lt||lt&&X.data!==lt.data)return!0;O++}return r.attributesNum!==O||r.index!==M}function d(B,N,k,M){let R={},W=N.attributes,O=0,z=k.getAttributes();for(let C in z)if(z[C].location>=0){let X=W[C];X===void 0&&(C==="instanceMatrix"&&B.instanceMatrix&&(X=B.instanceMatrix),C==="instanceColor"&&B.instanceColor&&(X=B.instanceColor));let lt={};lt.attribute=X,X&&X.data&&(lt.data=X.data),R[C]=lt,O++}r.attributes=R,r.attributesNum=O,r.index=M}function x(){let B=r.newAttributes;for(let N=0,k=B.length;N<k;N++)B[N]=0}function m(B){g(B,0)}function g(B,N){let k=r.newAttributes,M=r.enabledAttributes,R=r.attributeDivisors;k[B]=1,M[B]===0&&(n.enableVertexAttribArray(B),M[B]=1),R[B]!==N&&(n.vertexAttribDivisor(B,N),R[B]=N)}function A(){let B=r.newAttributes,N=r.enabledAttributes;for(let k=0,M=N.length;k<M;k++)N[k]!==B[k]&&(n.disableVertexAttribArray(k),N[k]=0)}function F(B,N,k,M,R,W,O){O===!0?n.vertexAttribIPointer(B,N,k,R,W):n.vertexAttribPointer(B,N,k,M,R,W)}function L(B,N,k,M){x();let R=M.attributes,W=k.getAttributes(),O=N.defaultAttributeValues;for(let z in W){let C=W[z];if(C.location>=0){let G=R[z];if(G===void 0&&(z==="instanceMatrix"&&B.instanceMatrix&&(G=B.instanceMatrix),z==="instanceColor"&&B.instanceColor&&(G=B.instanceColor)),G!==void 0){let X=G.normalized,lt=G.itemSize,_t=t.get(G);if(_t===void 0)continue;let st=_t.buffer,yt=_t.type,ht=_t.bytesPerElement,bt=yt===n.INT||yt===n.UNSIGNED_INT||G.gpuType===Zl;if(G.isInterleavedBufferAttribute){let Rt=G.data,ot=Rt.isInterleavedBuffer===!0?Rt.stride:Rt.itemSize,Tt=G.offset;if(Rt.isInstancedInterleavedBuffer||Rt.isInstancedBufferAttribute){for(let Z=0;Z<C.locationSize;Z++)g(C.location+Z,Rt.meshPerAttribute);B.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let Z=0;Z<C.locationSize;Z++)m(C.location+Z);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Z=0;Z<C.locationSize;Z++)F(C.location+Z,lt/C.locationSize,yt,X,ot*ht,(Tt+lt/C.locationSize*Z)*ht,bt)}else{if(G.isInstancedBufferAttribute){for(let Rt=0;Rt<C.locationSize;Rt++)g(C.location+Rt,G.meshPerAttribute);B.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Rt=0;Rt<C.locationSize;Rt++)m(C.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Rt=0;Rt<C.locationSize;Rt++)F(C.location+Rt,lt/C.locationSize,yt,X,lt*ht,lt/C.locationSize*Rt*ht,bt)}}else if(O!==void 0){let X=O[z];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(C.location,X);break;case 3:n.vertexAttrib3fv(C.location,X);break;case 4:n.vertexAttrib4fv(C.location,X);break;default:n.vertexAttrib1fv(C.location,X)}}}}A()}function U(){$();for(let B in i){let N=i[B];for(let k in N){let M=N[k];for(let R in M){let W=M[R];for(let O in W)h(W[O].object),delete W[O];delete M[R]}}delete i[B]}}function E(B){if(i[B.id]===void 0)return;let N=i[B.id];for(let k in N){let M=N[k];for(let R in M){let W=M[R];for(let O in W)h(W[O].object),delete W[O];delete M[R]}}delete i[B.id]}function b(B){for(let N in i){let k=i[N];for(let M in k){let R=k[M];if(R[B.id]===void 0)continue;let W=R[B.id];for(let O in W)h(W[O].object),delete W[O];delete R[B.id]}}}function w(B){for(let N in i){let k=i[N],M=B.isInstancedMesh===!0?B.id:0,R=k[M];if(R!==void 0){for(let W in R){let O=R[W];for(let z in O)h(O[z].object),delete O[z];delete R[W]}delete k[M],Object.keys(k).length===0&&delete i[N]}}}function $(){q(),o=!0,r!==s&&(r=s,c(r.object))}function q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:$,resetDefaultState:q,dispose:U,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function A2(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function T2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Is&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let w=b===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Xi&&b!==ms&&!w&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(tn("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&tn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&tn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),F=n.getParameter(n.MAX_VARYING_VECTORS),L=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:A,maxVaryings:F,maxFragmentUniforms:L,maxSamples:U,samples:E}}function E2(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ws,a=new ln,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||i!==0||s;return s=f,i=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,u){let d=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,g=n.get(p);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let A=r?0:i,F=A*4,L=g.clippingState||null;l.value=L,L=h(d,f,F,u);for(let U=0;U!==F;++U)L[U]=e[U];g.clippingState=L,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,f,u,d){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,d!==!0||m===null){let g=u+x*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<g)&&(m=new Float32Array(g));for(let F=0,L=u;F!==x;++F,L+=4)o.copy(p[F]).applyMatrix4(A,a),o.normal.toArray(m,L),m[L+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var bc=class extends ns{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ec(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sa(5,5,5),r=new ss({name:"CubemapFromEquirect",uniforms:yo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ei,blending:mo});r.uniforms.tEquirect.value=e;let o=new gn(s,r),a=e.minFilter;return e.minFilter===yr&&(e.minFilter=ki),new aa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Bp=256,R2=3,C2=20,a0=256,c0=16,I2=3,P2=new Gt,L2=new $e,Dh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new aa(1,10,null),this._boxMesh=new gn(new sa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=P2}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(L2));let m=new aa(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bp,Dp(t))}_fromTexture(t,e){t.mapping===xo||t.mapping===ha?this._setSize(t.image.length===0?Bp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=kp(t,!1,!1),i=Math.log2(t)-R2;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===xo||t.mapping===ha?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=D2(),this._integrationMaterial=N2());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/c0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-I2)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(a0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=U2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function kp(n,t,e){return new bc(n,{minFilter:yr,generateMipmaps:t,type:Cs,colorSpace:Ha,depthBuffer:e})}function Sc(n,t,e){return new ss({name:n,uniforms:t,vertexShader:un.cube_vert,fragmentShader:e,side:Ei,blending:mo,depthTest:!1,depthWrite:!1})}function D2(){return Sc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function N2(){return Sc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c0}},`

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
	`)}function U2(){return Sc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function zp(){return Sc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gp(){return Sc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function F2(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===fa||u===ql)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new bc(d.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,d=u===fa||u===ql,x=u===xo||u===ha;if(d||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Dh(n)),m=d?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let A=f.image;return d&&A&&A.height>0||x&&A&&l(A)?(i===null&&(i=new Dh(n)),m=d?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===fa?f.mapping=xo:u===ql&&(f.mapping=ha),f}function l(f){let u=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&u++;return u===d}function c(f){let u=f.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function O2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ga("WebGLRenderer: "+i+" extension not supported."),s}}}function B2(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function p(d){let x=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let A=x!==null?x.array.length:m.array.length/3-1,F=m.count>=65535?Ka:ja,L=new F(Math.ceil(A/3)*6,1),U=L.array;if(x!==null){let b=x.array;g=x.version;for(let w=0,$=0;w<A;w+=3){let q=b[w+0],B=b[w+1],N=b[w+2];U[$++]=q,U[$++]=B,U[$++]=B,U[$++]=N,U[$++]=N,U[$++]=q}}else{g=m.version;for(let b=0,w=0;b<A;b+=3){let $=b+0,q=b+1,B=b+2;U[w++]=$,U[w++]=q,U[w++]=q,U[w++]=B,U[w++]=B,U[w++]=$}}L.version=g;let E=r.get(d);E&&t.remove(E),r.set(d,L)}function f(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&p(d)}else p(d);return r.get(d)}function u(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function k2(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*o),e.update(f,i,1)}function c(p,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,p*o,u),e.update(f,i,u))}function h(p,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function z2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:an("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function G2(n,t,e){let i=new WeakMap,s=new $n;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==p){let $=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",$)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],F=0;u===!0&&(F=1),d===!0&&(F=2),x===!0&&(F=3);let L=a.attributes.position.count*F,U=1;L>t.maxTextureSize&&(U=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);let E=new Float32Array(L*U*4*p),b=new Ya(E,L,U,p);b.type=ms,b.needsUpdate=!0;let w=F*4;for(let q=0;q<p;q++){let B=m[q],N=g[q],k=A[q],M=L*U*4*q;for(let R=0;R<B.count;R++){let W=R*w;u===!0&&(s.fromBufferAttribute(B,R),E[M+W+0]=s.x,E[M+W+1]=s.y,E[M+W+2]=s.z,E[M+W+3]=0),d===!0&&(s.fromBufferAttribute(N,R),E[M+W+4]=s.x,E[M+W+5]=s.y,E[M+W+6]=s.z,E[M+W+7]=0),x===!0&&(s.fromBufferAttribute(k,R),E[M+W+8]=s.x,E[M+W+9]=s.y,E[M+W+10]=s.z,E[M+W+11]=k.itemSize===4?s.w:1)}}f={count:p,texture:b,size:new wn(L,U)},i.set(a,f),a.addEventListener("dispose",$)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let d=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function V2(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var H2={[$f]:"LINEAR_TONE_MAPPING",[jf]:"REINHARD_TONE_MAPPING",[Kf]:"CINEON_TONE_MAPPING",[Qf]:"ACES_FILMIC_TONE_MAPPING",[eu]:"AGX_TONE_MAPPING",[nu]:"NEUTRAL_TONE_MAPPING",[tu]:"CUSTOM_TONE_MAPPING"};function W2(n,t,e,i,s,r){let o=new ns(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Yn;h.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new hn([0,2,0,0,2,0],2));let p=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gn(h,p),u=new hc(-1,1,1,-1,0,1),d=null,x=null,m=!1,g,A=null,F=[],L=!1;this.setSize=function(U,E){o.setSize(U,E),a!==null&&a.setSize(U,E),l!==null&&l.setSize(U,E);for(let b=0;b<F.length;b++){let w=F[b];w.setSize&&w.setSize(U,E)}},this.setEffects=function(U){F=U,L=F.length>0&&F[0].isRenderPass===!0;let E=o.width,b=o.height;F.length>0&&a===null&&(a=new ns(E,b,{type:Cs,depthBuffer:!1,stencilBuffer:!1}),l=new ns(E,b,{type:Cs,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&F.some($=>$.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new xr(E,b),r===!0&&(c.format=vr,c.type=_o)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let $=0;$<F.length;$++){let q=F[$];q.setSize&&q.setSize(E,b),w&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(c)}},this.begin=function(U,E){if(m||U.toneMapping===$s&&F.length===0)return!1;if(A=E,E!==null){let b=E.width,w=E.height;(o.width!==b||o.height!==w)&&this.setSize(b,w)}return L===!1&&U.setRenderTarget(o),g=U.toneMapping,U.toneMapping=$s,!0},this.hasRenderPass=function(){return L},this.end=function(U,E){U.toneMapping=g,m=!0;let b=o,w=a;for(let $=0;$<F.length;$++){let q=F[$];q.enabled!==!1&&(q.render(U,w,b,E),q.needsSwap!==!1&&(b=w,w=w===a?l:a))}if(d!==U.outputColorSpace||x!==U.toneMapping){d=U.outputColorSpace,x=U.toneMapping,p.defines={},Sn.getTransfer(d)===Ln&&(p.defines.SRGB_TRANSFER="");let $=H2[x];$&&(p.defines[$]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=b.texture,U.setRenderTarget(A),U.render(f,u),A=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var l0=new zi,h0=new xr(1,1),f0=new nc(1),u0=new Ya,d0=new Al,p0=new ec,Vp=[],Hp=[],Wp=new Float32Array(16),Xp=new Float32Array(9),qp=new Float32Array(4);function pa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function pi(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mi(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Uh(n,t){let e=Hp[t];e===void 0&&(e=new Int32Array(t),Hp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function X2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function q2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2fv(this.addr,t),mi(e,t)}}function Y2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pi(e,t))return;n.uniform3fv(this.addr,t),mi(e,t)}}function Z2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4fv(this.addr,t),mi(e,t)}}function J2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;qp.set(i),n.uniformMatrix2fv(this.addr,!1,qp),mi(e,i)}}function $2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;Xp.set(i),n.uniformMatrix3fv(this.addr,!1,Xp),mi(e,i)}}function j2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;Wp.set(i),n.uniformMatrix4fv(this.addr,!1,Wp),mi(e,i)}}function K2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Q2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2iv(this.addr,t),mi(e,t)}}function tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pi(e,t))return;n.uniform3iv(this.addr,t),mi(e,t)}}function ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4iv(this.addr,t),mi(e,t)}}function nx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2uiv(this.addr,t),mi(e,t)}}function sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pi(e,t))return;n.uniform3uiv(this.addr,t),mi(e,t)}}function rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4uiv(this.addr,t),mi(e,t)}}function Fh(n){return n.version===0&&(n.compareFunction=uu,n.needsUpdate=!0),n}function ox(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Fh(h0):r=l0,e.setTexture2D(t||r,s)}function ax(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||d0,s)}function cx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Fh(f0):r=p0,e.setTextureCube(t||r,s)}function lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||u0,s)}function hx(n){switch(n){case 5126:return X2;case 35664:return q2;case 35665:return Y2;case 35666:return Z2;case 35674:return J2;case 35675:return $2;case 35676:return j2;case 5124:case 35670:return K2;case 35667:case 35671:return Q2;case 35668:case 35672:return tx;case 35669:case 35673:return ex;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return lx}}function fx(n,t){n.uniform1fv(this.addr,t)}function ux(n,t){let e=pa(t,this.size,2);n.uniform2fv(this.addr,e)}function dx(n,t){let e=pa(t,this.size,3);n.uniform3fv(this.addr,e)}function px(n,t){let e=pa(t,this.size,4);n.uniform4fv(this.addr,e)}function mx(n,t){let e=pa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function gx(n,t){let e=pa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function xx(n,t){let e=pa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function _x(n,t){n.uniform1iv(this.addr,t)}function yx(n,t){n.uniform2iv(this.addr,t)}function vx(n,t){n.uniform3iv(this.addr,t)}function Mx(n,t){n.uniform4iv(this.addr,t)}function bx(n,t){n.uniform1uiv(this.addr,t)}function Sx(n,t){n.uniform2uiv(this.addr,t)}function wx(n,t){n.uniform3uiv(this.addr,t)}function Ax(n,t){n.uniform4uiv(this.addr,t)}function Tx(n,t,e){let i=this.cache,s=t.length,r=Uh(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Fh(h0):o=l0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ex(n,t,e){let i=this.cache,s=t.length,r=Uh(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||d0,r[o])}function Rx(n,t,e){let i=this.cache,s=t.length,r=Uh(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Fh(f0):o=p0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Cx(n,t,e){let i=this.cache,s=t.length,r=Uh(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||u0,r[o])}function Ix(n){switch(n){case 5126:return fx;case 35664:return ux;case 35665:return dx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return vx;case 35669:case 35673:return Mx;case 5125:return bx;case 36294:return Sx;case 36295:return wx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}var Eu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hx(e.type)}},Ru=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ix(e.type)}},Cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Au=/(\w+)(\])?(\[|\.)?/g;function Yp(n,t){n.seq.push(t),n.map[t.id]=t}function Px(n,t,e){let i=n.name,s=i.length;for(Au.lastIndex=0;;){let r=Au.exec(i),o=Au.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yp(e,c===void 0?new Eu(a,n,t):new Ru(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new Cu(a),Yp(e,p)),e=p}}}var da=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Px(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Zp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Lx=37297,Dx=0;function Nx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Jp=new ln;function Ux(n){Sn._getMatrix(Jp,Sn.workingColorSpace,n);let t=`mat3( ${Jp.elements.map(e=>e.toFixed(4))} )`;switch(Sn.getTransfer(n)){case Wa:return[t,"LinearTransferOETF"];case Ln:return[t,"sRGBTransferOETF"];default:return tn("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $p(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Nx(n.getShaderSource(t),a)}else return r}function Fx(n,t){let e=Ux(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ox={[$f]:"Linear",[jf]:"Reinhard",[Kf]:"Cineon",[Qf]:"ACESFilmic",[eu]:"AgX",[nu]:"Neutral",[tu]:"Custom"};function Bx(n,t){let e=Ox[t];return e===void 0?(tn("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lh=new Gt;function kx(){Sn.getLuminanceCoefficients(Lh);let n=Lh.x.toFixed(4),t=Lh.y.toFixed(4),e=Lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mc).join(`
`)}function Gx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Mc(n){return n!==""}function jp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(n){return n.replace(Hx,Wx)}function Wx(n,t){let e=un[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Iu(e)}var Xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qp(n){return n.replace(Xx,qx)}function qx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function t0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Yx={[po]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};function Zx(n){return Yx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jx={[ha]:"ENVMAP_MODE_REFRACTION"};function $x(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Jx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jx={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[xp]:"ENVMAP_BLENDING_MIX",[_p]:"ENVMAP_BLENDING_ADD"};function Kx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":jx[n.combine]||"ENVMAP_BLENDING_NONE"}function Qx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Zx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$x(e),p=Kx(e),f=zx(e),u=Gx(r),d=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Mc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Mc).join(`
`),m.length>0&&(m+=`
`)):(x=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mc).join(`
`),m=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$s?"#define TONE_MAPPING":"",e.toneMapping!==$s?un.tonemapping_pars_fragment:"",e.toneMapping!==$s?Bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",un.colorspace_pars_fragment,Fx("linearToOutputTexel",e.outputColorSpace),kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mc).join(`
`)),o=Iu(o),o=jp(o,e),o=Kp(o,e),a=Iu(a),a=jp(a,e),a=Kp(a,e),o=Qp(o),a=Qp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=g+x+o,F=g+m+a,L=Zp(s,s.VERTEX_SHADER,A),U=Zp(s,s.FRAGMENT_SHADER,F);s.attachShader(d,L),s.attachShader(d,U),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function E(q){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(L)||"",k=s.getShaderInfoLog(U)||"",M=B.trim(),R=N.trim(),W=k.trim(),O=!0,z=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,L,U);else{let C=$p(s,L,"vertex"),G=$p(s,U,"fragment");an("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+M+`
`+C+`
`+G)}else M!==""?tn("WebGLProgram: Program Info Log:",M):(R===""||W==="")&&(z=!1);z&&(q.diagnostics={runnable:O,programLog:M,vertexShader:{log:R,prefix:x},fragmentShader:{log:W,prefix:m}})}s.deleteShader(L),s.deleteShader(U),b=new da(s,d),w=Vx(s,d)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let $=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=s.getProgramParameter(d,Lx)),$},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=L,this.fragmentShader=U,this}var t_=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Lu(t),e.set(t,i)),i}},Lu=class{constructor(t){this.id=t_++,this.code=t,this.usedTimes=0}};function e_(n){return n===Yr||n===gc||n===xc}function n_(n,t,e,i,s,r){let o=new Za,a=new Pu,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(b){return l.add(b),b===0?"uv":`uv${b}`}function d(b,w,$,q,B,N){let k=q.fog,M=B.geometry,R=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?q.environment:null,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,O=t.get(b.envMap||R,W),z=f[b.type],C=i.precision;b.precision!==null&&(C=i.getMaxPrecision(b.precision),C!==b.precision&&tn("WebGLProgram.getParameters:",b.precision,"not supported, using",C,"instead."));let G=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,X=G!==void 0?G.length:0,lt=0;M.morphAttributes.position!==void 0&&(lt=1),M.morphAttributes.normal!==void 0&&(lt=2),M.morphAttributes.color!==void 0&&(lt=3);let _t,st,yt,ht;if(z){let Ce=Ks[z];_t=Ce.vertexShader,st=Ce.fragmentShader}else{_t=b.vertexShader,st=b.fragmentShader;let Ce=a.getVertexShaderStage(b),_n=a.getFragmentShaderStage(b);a.update(b,Ce,_n),yt=Ce.id,ht=_n.id}let bt=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),ot=B.isInstancedMesh===!0,Tt=B.isBatchedMesh===!0,Z=!!b.map,rt=!!b.matcap,wt=!!O,it=wt&&O.isPMREMTexture===!0,Ut=!!b.aoMap,Ft=!!b.lightMap,Vt=!!b.bumpMap&&b.wireframe===!1,kt=!!b.normalMap,Ct=!!b.displacementMap,Xt=!!b.emissiveMap,$t=!!b.metalnessMap,Nt=!!b.roughnessMap,Mt=b.anisotropy>0,H=b.clearcoat>0,zt=b.diffuseRoughness>0,te=b.dispersion>0,ue=b.retroreflectivity>0,ce=b.iridescence>0,Te=b.sheen>0,_e=b.transmission>0,ye=Mt&&!!b.anisotropyMap,J=H&&!!b.clearcoatMap,I=H&&!!b.clearcoatNormalMap,At=H&&!!b.clearcoatRoughnessMap,he=zt&&!!b.diffuseRoughnessMap,ne=ce&&!!b.iridescenceMap,me=ce&&!!b.iridescenceThicknessMap,Me=Te&&!!b.sheenColorMap,Kt=Te&&!!b.sheenRoughnessMap,se=!!b.specularMap,Ae=!!b.specularColorMap,Q=!!b.specularIntensityMap,le=_e&&!!b.transmissionMap,ae=_e&&!!b.thicknessMap,pt=!!b.gradientMap,Zt=!!b.alphaMap,jt=b.alphaTest>0,Xe=!!b.alphaHash,dn=!!b.extensions,Se=$s;b.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(Se=n.toneMapping);let qe=it?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ie={shaderID:z,shaderType:b.type,shaderName:b.name,vertexShader:_t,fragmentShader:st,defines:b.defines,customVertexShaderID:yt,customFragmentShaderID:ht,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:C,batching:Tt,batchingColor:Tt&&B._colorsTexture!==null,instancing:ot,instancingColor:ot&&B.instanceColor!==null,instancingMorph:ot&&B.morphTexture!==null,outputColorSpace:bt===null?n.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Sn.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Z,matcap:rt,envMap:wt,envMapMode:wt&&O.mapping,envMapPMREM:it,envMapMaxLod:it?qe.length-1:null,envMapSize:it?qe[0].width:null,aoMap:Ut,lightMap:Ft,bumpMap:Vt,normalMap:kt,displacementMap:Ct,emissiveMap:Xt,normalMapObjectSpace:kt&&b.normalMapType===Mp,normalMapTangentSpace:kt&&b.normalMapType===_c,packedNormalMap:kt&&b.normalMapType===_c&&e_(b.normalMap.format),metalnessMap:$t,roughnessMap:Nt,anisotropy:Mt,anisotropyMap:ye,clearcoat:H,clearcoatMap:J,clearcoatNormalMap:I,clearcoatRoughnessMap:At,diffuseRoughness:zt,diffuseRoughnessMap:he,dispersion:te,retroreflection:ue,iridescence:ce,iridescenceMap:ne,iridescenceThicknessMap:me,sheen:Te,sheenColorMap:Me,sheenRoughnessMap:Kt,specularMap:se,specularColorMap:Ae,specularIntensityMap:Q,transmission:_e,transmissionMap:le,thicknessMap:ae,gradientMap:pt,opaque:b.transparent===!1&&b.blending===la&&b.alphaToCoverage===!1,alphaMap:Zt,alphaTest:jt,alphaHash:Xe,combine:b.combine,mapUv:Z&&u(b.map.channel),aoMapUv:Ut&&u(b.aoMap.channel),lightMapUv:Ft&&u(b.lightMap.channel),bumpMapUv:Vt&&u(b.bumpMap.channel),normalMapUv:kt&&u(b.normalMap.channel),displacementMapUv:Ct&&u(b.displacementMap.channel),emissiveMapUv:Xt&&u(b.emissiveMap.channel),metalnessMapUv:$t&&u(b.metalnessMap.channel),roughnessMapUv:Nt&&u(b.roughnessMap.channel),anisotropyMapUv:ye&&u(b.anisotropyMap.channel),clearcoatMapUv:J&&u(b.clearcoatMap.channel),clearcoatNormalMapUv:I&&u(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&u(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&u(b.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&u(b.iridescenceMap.channel),iridescenceThicknessMapUv:me&&u(b.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&u(b.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&u(b.sheenRoughnessMap.channel),specularMapUv:se&&u(b.specularMap.channel),specularColorMapUv:Ae&&u(b.specularColorMap.channel),specularIntensityMapUv:Q&&u(b.specularIntensityMap.channel),transmissionMapUv:le&&u(b.transmissionMap.channel),thicknessMapUv:ae&&u(b.thicknessMap.channel),alphaMapUv:Zt&&u(b.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(kt||Mt),vertexNormals:!!M.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!M.attributes.uv&&(Z||Zt),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||M.attributes.normal===void 0&&kt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Rt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:lt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&$.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:Z&&b.map.isVideoTexture===!0&&Sn.getTransfer(b.map.colorSpace)===Ln,decodeVideoTextureEmissive:Xt&&b.emissiveMap.isVideoTexture===!0&&Sn.getTransfer(b.emissiveMap.colorSpace)===Ln,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gi,flipSided:b.side===Ei,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:dn&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dn&&b.extensions.multiDraw===!0||Tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function x(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let $ in b.defines)w.push($),w.push(b.defines[$]);return b.isRawShaderMaterial===!1&&(m(w,b),g(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function m(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function g(b,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function A(b){let w=f[b.type],$;if(w){let q=Ks[w];$=Up.clone(q.uniforms)}else $=b.uniforms;return $}function F(b,w){let $=h.get(w);return $!==void 0?++$.usedTimes:($=new Qx(n,w,b,s),c.push($),h.set(w,$)),$}function L(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function U(b){a.remove(b)}function E(){a.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:A,acquireProgram:F,releaseProgram:L,releaseShaderCache:U,programs:c,dispose:E}}function i_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function s_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function e0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function n0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,d,x,m,g){let A=n[t];return A===void 0?(A={id:f.id,object:f,geometry:u,material:d,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},n[t]=A):(A.id=f.id,A.object=f,A.geometry=u,A.material=d,A.materialVariant=o(f),A.groupOrder=x,A.renderOrder=f.renderOrder,A.z=m,A.group=g),t++,A}function l(f,u,d,x,m,g,A){A.reversedDepth===!0&&(m=-m);let F=a(f,u,d,x,m,g);d.transmission>0?i.push(F):d.transparent===!0?s.push(F):e.push(F)}function c(f,u,d,x,m,g){let A=a(f,u,d,x,m,g);d.transmission>0?i.unshift(A):d.transparent===!0?s.unshift(A):e.unshift(A)}function h(f,u){e.length>1&&e.sort(f||s_),i.length>1&&i.sort(u||e0),s.length>1&&s.sort(u||e0)}function p(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function r_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new n0,n.set(i,[o])):s>=r.length?(o=new n0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function o_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Gt,color:new $e};break;case"SpotLight":e={position:new Gt,direction:new Gt,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Gt,color:new $e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Gt,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":e={color:new $e,position:new Gt,halfWidth:new Gt,halfHeight:new Gt};break}return n[t.id]=e,e}}}function a_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wn};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wn};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wn,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var c_=0;function l_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function h_(n){let t=new o_,e=a_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Gt);let s=new Gt,r=new En,o=new En;function a(c){let h=0,p=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let u=0,d=0,x=0,m=0,g=0,A=0,F=0,L=0,U=0,E=0,b=0,w=0,$=0,q=0;c.sort(l_);for(let N=0,k=c.length;N<k;N++){let M=c[N],R=M.color,W=M.intensity,O=M.distance,z=null;if(M.shadow&&M.shadow.map&&(M.shadow.map.texture.format===Yr?z=M.shadow.map.texture:z=M.shadow.map.depthTexture||M.shadow.map.texture),M.isAmbientLight)h+=R.r*W,p+=R.g*W,f+=R.b*W;else if(M.isLightProbe){for(let C=0;C<9;C++)i.probe[C].addScaledVector(M.sh.coefficients[C],W);q++}else if(M.isSunLight){let C=t.get(M);if(C.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let G=M.shadow,X=e.get(M);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[d]=X,i.sunShadowMap[d]=z;let lt=G.getViewportCount();for(let _t=0;_t<lt;_t++)i.sunShadowMatrix[x+_t]=G.getMatrix(_t),i.sunShadowCascade[x+_t]=G._cascadeData[_t];x+=lt,d++}i.sun[u]=C,u++}else if(M.isDirectionalLight){let C=t.get(M);if(C.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let G=M.shadow,X=e.get(M);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=M.shadow.matrix,U++}i.directional[m]=C,m++}else if(M.isSpotLight){let C=t.get(M);C.position.setFromMatrixPosition(M.matrixWorld),C.color.copy(R).multiplyScalar(W),C.distance=O,C.coneCos=Math.cos(M.angle),C.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),C.decay=M.decay,i.spot[A]=C;let G=M.shadow;if(M.map&&(i.spotLightMap[w]=M.map,w++,G.updateMatrices(M),M.castShadow&&$++),i.spotLightMatrix[A]=G.matrix,M.castShadow){let X=e.get(M);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[A]=X,i.spotShadowMap[A]=z,b++}A++}else if(M.isRectAreaLight){let C=t.get(M);C.color.copy(R).multiplyScalar(W),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),i.rectArea[F]=C,F++}else if(M.isPointLight){let C=t.get(M);if(C.color.copy(M.color).multiplyScalar(M.intensity),C.distance=M.distance,C.decay=M.decay,M.castShadow){let G=M.shadow,X=e.get(M);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=M.shadow.matrix,E++}i.point[g]=C,g++}else if(M.isHemisphereLight){let C=t.get(M);C.skyColor.copy(M.color).multiplyScalar(W),C.groundColor.copy(M.groundColor).multiplyScalar(W),i.hemi[L]=C,L++}}F>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;let B=i.hash;(B.sunLength!==u||B.directionalLength!==m||B.pointLength!==g||B.spotLength!==A||B.rectAreaLength!==F||B.hemiLength!==L||B.numSunShadows!==d||B.numDirectionalShadows!==U||B.numPointShadows!==E||B.numSpotShadows!==b||B.numSpotMaps!==w||B.numLightProbes!==q)&&(i.sun.length=u,i.directional.length=m,i.spot.length=A,i.rectArea.length=F,i.point.length=g,i.hemi.length=L,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=U,i.directionalShadowMap.length=U,i.directionalShadowMatrix.length=U,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+w-$,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=$,i.numLightProbes=q,B.sunLength=u,B.directionalLength=m,B.pointLength=g,B.spotLength=A,B.rectAreaLength=F,B.hemiLength=L,B.numSunShadows=d,B.numDirectionalShadows=U,B.numPointShadows=E,B.numSpotShadows=b,B.numSpotMaps=w,B.numLightProbes=q,i.version=c_++)}function l(c,h){let p=0,f=0,u=0,d=0,x=0,m=0,g=h.matrixWorldInverse;for(let A=0,F=c.length;A<F;A++){let L=c[A];if(L.isSunLight){let U=i.sun[p];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(g),p++}else if(L.isDirectionalLight){let U=i.directional[f];U.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(g),f++}else if(L.isSpotLight){let U=i.spot[d];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(g),U.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(g),d++}else if(L.isRectAreaLight){let U=i.rectArea[x];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(g),o.identity(),r.copy(L.matrixWorld),r.premultiply(g),o.extractRotation(r),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),U.halfWidth.applyMatrix4(o),U.halfHeight.applyMatrix4(o),x++}else if(L.isPointLight){let U=i.point[u];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(g),u++}else if(L.isHemisphereLight){let U=i.hemi[m];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function i0(n){let t=new h_(n),e=[],i=[],s=[];function r(p){h.camera=p,e.length=0,i.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){i.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function f_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new i0(n),t.set(s,[a])):r>=o.length?(a=new i0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var u_=`void main() {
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
}`,p_=[new Gt(1,0,0),new Gt(-1,0,0),new Gt(0,1,0),new Gt(0,-1,0),new Gt(0,0,1),new Gt(0,0,-1)],m_=[new Gt(0,-1,0),new Gt(0,-1,0),new Gt(0,0,1),new Gt(0,0,-1),new Gt(0,-1,0),new Gt(0,-1,0)],s0=new En,vc=new Gt,Tu=new Gt;function g_(n,t,e){let i=new Vr,s=new wn,r=new wn,o=new $n,a=new Pl,l=new Ll,c={},h=e.maxTextureSize,p={[qr]:Ei,[Ei]:qr,[Gi]:Gi},f=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wn},radius:{value:4}},vertexShader:u_,fragmentShader:d_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let d=new Yn;d.setAttribute("position",new As(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gn(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=po;let g=this.type;this.render=function(E,b,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Kd&&(tn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=po);let $=n.getRenderTarget(),q=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),N=n.state;N.setBlending(mo),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=g!==this.type;k&&b.traverse(function(M){M.material&&(Array.isArray(M.material)?M.material.forEach(R=>R.needsUpdate=!0):M.material.needsUpdate=!0)});for(let M=0,R=E.length;M<R;M++){let W=E[M],O=W.shadow;if(O===void 0){tn("WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let z=O.getFrameExtents();s.multiply(z),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,O.mapSize.y=r.y));let C=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=C,O.map===null||k===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ca){if(W.isPointLight){tn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ns(s.x,s.y,{format:Yr,type:Cs,minFilter:ki,magFilter:ki,generateMipmaps:!1}),O.map.texture.name=W.name+".shadowMap",O.map.depthTexture=new xr(s.x,s.y,ms),O.map.depthTexture.name=W.name+".shadowMapDepth",O.map.depthTexture.format=gr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=vi,O.map.depthTexture.magFilter=vi}else W.isPointLight?(O.map=new bc(s.x),O.map.depthTexture=new nc(s.x,Rs)):(O.map=new ns(s.x,s.y),O.map.depthTexture=new xr(s.x,s.y,Rs)),O.map.depthTexture.name=W.name+".shadowMap",O.map.depthTexture.format=gr,this.type===po?(O.map.depthTexture.compareFunction=C?fu:hu,O.map.depthTexture.minFilter=ki,O.map.depthTexture.magFilter=ki):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=vi,O.map.depthTexture.magFilter=vi);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let G=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();W.isPointLight!==!0&&O.updateMatrices(W,w);let X=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let lt=0;lt<G;lt++){let _t=O.getCamera(lt);if(W.isPointLight){let st=O.camera,yt=O.matrix,ht=W.distance||st.far;ht!==st.far&&(st.far=ht,st.updateProjectionMatrix()),vc.setFromMatrixPosition(W.matrixWorld),st.position.copy(vc),Tu.copy(st.position),Tu.add(p_[lt]),st.up.copy(m_[lt]),st.lookAt(Tu),st.updateMatrixWorld(),yt.makeTranslation(-vc.x,-vc.y,-vc.z),s0.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),O._frustum.setFromProjectionMatrix(s0,st.coordinateSystem,st.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,lt),n.clear();else{lt===0&&(n.setRenderTarget(O.map),n.clear());let st=O.getViewport(lt);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),N.viewport(o)}i=O.getFrustum(lt),L(b,w,_t,W,X,this.type)}O.isPointLightShadow!==!0&&this.type===ca&&A(O,w),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget($,q,B)};function A(E,b){let w=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new ns(s.x,s.y,{format:Yr,type:Cs}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(b,null,w,f,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(b,null,w,u,x,null)}function F(E,b,w,$){let q=null,B=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(B!==void 0)q=B;else if(q=w.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=q.uuid,k=b.uuid,M=c[N];M===void 0&&(M={},c[N]=M);let R=M[k];R===void 0&&(R=q.clone(),M[k]=R,b.addEventListener("dispose",U)),q=R}if(q.visible=b.visible,q.wireframe=b.wireframe,$===ca?q.side=b.shadowSide!==null?b.shadowSide:b.side:q.side=b.shadowSide!==null?b.shadowSide:p[b.side],q.alphaMap=b.alphaMap,q.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,q.map=b.map,q.clipShadows=b.clipShadows,q.clippingPlanes=b.clippingPlanes,q.clipIntersection=b.clipIntersection,q.displacementMap=b.displacementMap,q.displacementScale=b.displacementScale,q.displacementBias=b.displacementBias,q.wireframeLinewidth=b.wireframeLinewidth,q.linewidth=b.linewidth,w.isPointLight===!0&&q.isMeshDistanceMaterial===!0){let N=n.properties.get(q);N.light=w}return q}function L(E,b,w,$,q,B){if(E.visible===!1)return;if(E.layers.test(q)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&B===ca)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let M=t.update(E),R=E.material;if(Array.isArray(R)){let W=M.groups;for(let O=0,z=W.length;O<z;O++){let C=W[O],G=R[C.materialIndex];if(G&&G.visible){let X=F(E,G,$,B);E.onBeforeShadow(n,E,b,w,M,X,C),n.renderBufferDirect(w,null,M,X,E,C),E.onAfterShadow(n,E,b,w,M,X,C)}}}else if(R.visible){let W=F(E,R,$,B);E.onBeforeShadow(n,E,b,w,M,W,null),n.renderBufferDirect(w,null,M,W,E,null),E.onAfterShadow(n,E,b,w,M,W,null)}}let k=E.children;for(let M=0,R=k.length;M<R;M++)L(k[M],b,w,$,q,B)}function U(E){E.target.removeEventListener("dispose",U);for(let w in c){let $=c[w],q=E.target.uuid;q in $&&($[q].dispose(),delete $[q])}}}function x_(n,t){function e(){let Q=!1,le=new $n,ae=null,pt=new $n(0,0,0,0);return{setMask:function(Zt){ae!==Zt&&!Q&&(n.colorMask(Zt,Zt,Zt,Zt),ae=Zt)},setLocked:function(Zt){Q=Zt},setClear:function(Zt,jt,Xe,dn,Se){Se===!0&&(Zt*=dn,jt*=dn,Xe*=dn),le.set(Zt,jt,Xe,dn),pt.equals(le)===!1&&(n.clearColor(Zt,jt,Xe,dn),pt.copy(le))},reset:function(){Q=!1,ae=null,pt.set(-1,0,0,0)}}}function i(){let Q=!1,le=!1,ae=null,pt=null,Zt=null;return{setReversed:function(jt){if(le!==jt){let Xe=t.get("EXT_clip_control");jt?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),le=jt;let dn=Zt;Zt=null,this.setClear(dn)}},getReversed:function(){return le},setTest:function(jt){jt?Rt(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(jt){ae!==jt&&!Q&&(n.depthMask(jt),ae=jt)},setFunc:function(jt){if(le&&(jt=Lp[jt]),pt!==jt){switch(jt){case pl:n.depthFunc(n.NEVER);break;case ml:n.depthFunc(n.ALWAYS);break;case gl:n.depthFunc(n.LESS);break;case Yo:n.depthFunc(n.LEQUAL);break;case xl:n.depthFunc(n.EQUAL);break;case _l:n.depthFunc(n.GEQUAL);break;case yl:n.depthFunc(n.GREATER);break;case vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=jt}},setLocked:function(jt){Q=jt},setClear:function(jt){Zt!==jt&&(Zt=jt,le&&(jt=1-jt),n.clearDepth(jt))},reset:function(){Q=!1,ae=null,pt=null,Zt=null,le=!1}}}function s(){let Q=!1,le=null,ae=null,pt=null,Zt=null,jt=null,Xe=null,dn=null,Se=null;return{setTest:function(qe){Q||(qe?Rt(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(qe){le!==qe&&!Q&&(n.stencilMask(qe),le=qe)},setFunc:function(qe,Ie,Ce){(ae!==qe||pt!==Ie||Zt!==Ce)&&(n.stencilFunc(qe,Ie,Ce),ae=qe,pt=Ie,Zt=Ce)},setOp:function(qe,Ie,Ce){(jt!==qe||Xe!==Ie||dn!==Ce)&&(n.stencilOp(qe,Ie,Ce),jt=qe,Xe=Ie,dn=Ce)},setLocked:function(qe){Q=qe},setClear:function(qe){Se!==qe&&(n.clearStencil(qe),Se=qe)},reset:function(){Q=!1,le=null,ae=null,pt=null,Zt=null,jt=null,Xe=null,dn=null,Se=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},p={},f={},u=new WeakMap,d=[],x=null,m=!1,g=null,A=null,F=null,L=null,U=null,E=null,b=null,w=new $e(0,0,0),$=0,q=!1,B=null,N=null,k=null,M=null,R=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,z=0,C=n.getParameter(n.VERSION);C.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(C)[1]),O=z>=1):C.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),O=z>=2);let G=null,X={},lt=n.getParameter(n.SCISSOR_BOX),_t=n.getParameter(n.VIEWPORT),st=new $n().fromArray(lt),yt=new $n().fromArray(_t);function ht(Q,le,ae,pt){let Zt=new Uint8Array(4),jt=n.createTexture();n.bindTexture(Q,jt),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<ae;Xe++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,Zt):n.texImage2D(le+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Zt);return jt}let bt={};bt[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Rt(n.DEPTH_TEST),o.setFunc(Yo),Vt(!1),kt(Xf),Rt(n.CULL_FACE),Ut(mo);function Rt(Q){h[Q]!==!0&&(n.enable(Q),h[Q]=!0)}function ot(Q){h[Q]!==!1&&(n.disable(Q),h[Q]=!1)}function Tt(Q,le){return f[Q]!==le?(n.bindFramebuffer(Q,le),f[Q]=le,Q===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=le),Q===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Z(Q,le){let ae=d,pt=!1;if(Q){ae=u.get(le),ae===void 0&&(ae=[],u.set(le,ae));let Zt=Q.textures;if(ae.length!==Zt.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let jt=0,Xe=Zt.length;jt<Xe;jt++)ae[jt]=n.COLOR_ATTACHMENT0+jt;ae.length=Zt.length,pt=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,pt=!0);pt&&n.drawBuffers(ae)}function rt(Q){return x!==Q?(n.useProgram(Q),x=Q,!0):!1}let wt={[go]:n.FUNC_ADD,[tp]:n.FUNC_SUBTRACT,[ep]:n.FUNC_REVERSE_SUBTRACT};wt[np]=n.MIN,wt[ip]=n.MAX;let it={[sp]:n.ZERO,[rp]:n.ONE,[op]:n.SRC_COLOR,[Zf]:n.SRC_ALPHA,[up]:n.SRC_ALPHA_SATURATE,[hp]:n.DST_COLOR,[cp]:n.DST_ALPHA,[ap]:n.ONE_MINUS_SRC_COLOR,[Jf]:n.ONE_MINUS_SRC_ALPHA,[fp]:n.ONE_MINUS_DST_COLOR,[lp]:n.ONE_MINUS_DST_ALPHA,[dp]:n.CONSTANT_COLOR,[pp]:n.ONE_MINUS_CONSTANT_COLOR,[mp]:n.CONSTANT_ALPHA,[gp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ut(Q,le,ae,pt,Zt,jt,Xe,dn,Se,qe){if(Q===mo){m===!0&&(ot(n.BLEND),m=!1);return}if(m===!1&&(Rt(n.BLEND),m=!0),Q!==Qd){if(Q!==g||qe!==q){if((A!==go||U!==go)&&(n.blendEquation(n.FUNC_ADD),A=go,U=go),qe)switch(Q){case la:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _r:n.blendFunc(n.ONE,n.ONE);break;case qf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:an("WebGLState: Invalid blending: ",Q);break}else switch(Q){case la:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qf:an("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yf:an("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:an("WebGLState: Invalid blending: ",Q);break}F=null,L=null,E=null,b=null,w.set(0,0,0),$=0,g=Q,q=qe}return}Zt=Zt||le,jt=jt||ae,Xe=Xe||pt,(le!==A||Zt!==U)&&(n.blendEquationSeparate(wt[le],wt[Zt]),A=le,U=Zt),(ae!==F||pt!==L||jt!==E||Xe!==b)&&(n.blendFuncSeparate(it[ae],it[pt],it[jt],it[Xe]),F=ae,L=pt,E=jt,b=Xe),(dn.equals(w)===!1||Se!==$)&&(n.blendColor(dn.r,dn.g,dn.b,Se),w.copy(dn),$=Se),g=Q,q=!1}function Ft(Q,le){Q.side===Gi?ot(n.CULL_FACE):Rt(n.CULL_FACE);let ae=Q.side===Ei;le&&(ae=!ae),Vt(ae),Q.blending===la&&Q.transparent===!1?Ut(mo):Ut(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let pt=Q.stencilWrite;a.setTest(pt),pt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Xt(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?Rt(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(Q){B!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),B=Q)}function kt(Q){Q!==$d?(Rt(n.CULL_FACE),Q!==N&&(Q===Xf?n.cullFace(n.BACK):Q===jd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),N=Q}function Ct(Q){Q!==k&&(O&&n.lineWidth(Q),k=Q)}function Xt(Q,le,ae){Q?(Rt(n.POLYGON_OFFSET_FILL),(M!==le||R!==ae)&&(M=le,R=ae,o.getReversed()&&(le=-le,ae=-ae),n.polygonOffset(le,ae))):ot(n.POLYGON_OFFSET_FILL)}function $t(Q){Q?Rt(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function Nt(Q){Q===void 0&&(Q=n.TEXTURE0+W-1),G!==Q&&(n.activeTexture(Q),G=Q)}function Mt(Q,le,ae){ae===void 0&&(G===null?ae=n.TEXTURE0+W-1:ae=G);let pt=X[ae];pt===void 0&&(pt={type:void 0,texture:void 0},X[ae]=pt),(pt.type!==Q||pt.texture!==le)&&(G!==ae&&(n.activeTexture(ae),G=ae),n.bindTexture(Q,le||bt[Q]),pt.type=Q,pt.texture=le)}function H(){let Q=X[G];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function zt(){try{n.compressedTexImage2D(...arguments)}catch(Q){an("WebGLState:",Q)}}function te(){try{n.compressedTexImage3D(...arguments)}catch(Q){an("WebGLState:",Q)}}function ue(){try{n.texSubImage2D(...arguments)}catch(Q){an("WebGLState:",Q)}}function ce(){try{n.texSubImage3D(...arguments)}catch(Q){an("WebGLState:",Q)}}function Te(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){an("WebGLState:",Q)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){an("WebGLState:",Q)}}function ye(){try{n.texStorage2D(...arguments)}catch(Q){an("WebGLState:",Q)}}function J(){try{n.texStorage3D(...arguments)}catch(Q){an("WebGLState:",Q)}}function I(){try{n.texImage2D(...arguments)}catch(Q){an("WebGLState:",Q)}}function At(){try{n.texImage3D(...arguments)}catch(Q){an("WebGLState:",Q)}}function he(Q){return p[Q]!==void 0?p[Q]:n.getParameter(Q)}function ne(Q,le){p[Q]!==le&&(n.pixelStorei(Q,le),p[Q]=le)}function me(Q){st.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),st.copy(Q))}function Me(Q){yt.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),yt.copy(Q))}function Kt(Q,le){let ae=c.get(le);ae===void 0&&(ae=new WeakMap,c.set(le,ae));let pt=ae.get(Q);pt===void 0&&(pt=n.getUniformBlockIndex(le,Q.name),n.uniformBlockBinding(le,pt,pt),ae.set(Q,pt))}function se(Q,le,ae){let Zt=c.get(le).get(Q);l[Zt]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Zt,ae),l[Zt]=ae)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},G=null,X={},f={},l={},u=new WeakMap,d=[],x=null,m=!1,g=null,A=null,F=null,L=null,U=null,E=null,b=null,w=new $e(0,0,0),$=0,q=!1,B=null,N=null,k=null,M=null,R=null,st.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Rt,disable:ot,bindFramebuffer:Tt,drawBuffers:Z,useProgram:rt,setBlending:Ut,setMaterial:Ft,setFlipSided:Vt,setCullFace:kt,setLineWidth:Ct,setPolygonOffset:Xt,setScissorTest:$t,activeTexture:Nt,bindTexture:Mt,unbindTexture:H,compressedTexImage2D:zt,compressedTexImage3D:te,texImage2D:I,texImage3D:At,pixelStorei:ne,getParameter:he,updateUBOMapping:Kt,uniformBlockBinding:se,texStorage2D:ye,texStorage3D:J,texSubImage2D:ue,texSubImage3D:ce,compressedTexSubImage2D:Te,compressedTexSubImage3D:_e,scissor:me,viewport:Me,reset:Ae}}function __(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wn,h=new WeakMap,p=new Set,f,u=new WeakMap,d=new Set,x=new FinalizationRegistry(J=>d.delete(J)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(J,I){return m?new OffscreenCanvas(J,I):Xa("canvas")}function A(J,I,At){let he=1,ne=ye(J);if((ne.width>At||ne.height>At)&&(he=At/Math.max(ne.width,ne.height)),he<1)if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap||typeof VideoFrame<"u"&&J instanceof VideoFrame){let me=Math.floor(he*ne.width),Me=Math.floor(he*ne.height);f===void 0&&(f=g(me,Me));let Kt=I?g(me,Me):f;return Kt.width=me,Kt.height=Me,Kt.getContext("2d").drawImage(J,0,0,me,Me),tn("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+me+"x"+Me+")."),Kt}else return"data"in J&&tn("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),J;return J}function F(J){return J.generateMipmaps}function L(J){n.generateMipmap(J)}function U(J){return J.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:J.isWebGL3DRenderTarget?n.TEXTURE_3D:J.isWebGLArrayRenderTarget||J.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(J,I,At,he,ne,me=!1){if(J!==null){if(n[J]!==void 0)return n[J];tn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+J+"'")}let Me;he&&(Me=t.get("EXT_texture_norm16"),Me||tn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Kt=I;if(I===n.RED&&(At===n.FLOAT&&(Kt=n.R32F),At===n.HALF_FLOAT&&(Kt=n.R16F),At===n.UNSIGNED_BYTE&&(Kt=n.R8),At===n.UNSIGNED_SHORT&&Me&&(Kt=Me.R16_EXT),At===n.SHORT&&Me&&(Kt=Me.R16_SNORM_EXT)),I===n.RED_INTEGER&&(At===n.UNSIGNED_BYTE&&(Kt=n.R8UI),At===n.UNSIGNED_SHORT&&(Kt=n.R16UI),At===n.UNSIGNED_INT&&(Kt=n.R32UI),At===n.BYTE&&(Kt=n.R8I),At===n.SHORT&&(Kt=n.R16I),At===n.INT&&(Kt=n.R32I)),I===n.RG&&(At===n.FLOAT&&(Kt=n.RG32F),At===n.HALF_FLOAT&&(Kt=n.RG16F),At===n.UNSIGNED_BYTE&&(Kt=n.RG8),At===n.UNSIGNED_SHORT&&Me&&(Kt=Me.RG16_EXT),At===n.SHORT&&Me&&(Kt=Me.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(At===n.UNSIGNED_BYTE&&(Kt=n.RG8UI),At===n.UNSIGNED_SHORT&&(Kt=n.RG16UI),At===n.UNSIGNED_INT&&(Kt=n.RG32UI),At===n.BYTE&&(Kt=n.RG8I),At===n.SHORT&&(Kt=n.RG16I),At===n.INT&&(Kt=n.RG32I)),I===n.RGB_INTEGER&&(At===n.UNSIGNED_BYTE&&(Kt=n.RGB8UI),At===n.UNSIGNED_SHORT&&(Kt=n.RGB16UI),At===n.UNSIGNED_INT&&(Kt=n.RGB32UI),At===n.BYTE&&(Kt=n.RGB8I),At===n.SHORT&&(Kt=n.RGB16I),At===n.INT&&(Kt=n.RGB32I)),I===n.RGBA_INTEGER&&(At===n.UNSIGNED_BYTE&&(Kt=n.RGBA8UI),At===n.UNSIGNED_SHORT&&(Kt=n.RGBA16UI),At===n.UNSIGNED_INT&&(Kt=n.RGBA32UI),At===n.BYTE&&(Kt=n.RGBA8I),At===n.SHORT&&(Kt=n.RGBA16I),At===n.INT&&(Kt=n.RGBA32I)),I===n.RGB&&(At===n.UNSIGNED_SHORT&&Me&&(Kt=Me.RGB16_EXT),At===n.SHORT&&Me&&(Kt=Me.RGB16_SNORM_EXT),At===n.UNSIGNED_INT_5_9_9_9_REV&&(Kt=n.RGB9_E5),At===n.UNSIGNED_INT_10F_11F_11F_REV&&(Kt=n.R11F_G11F_B10F)),I===n.RGBA){let se=me?Wa:Sn.getTransfer(ne);At===n.FLOAT&&(Kt=n.RGBA32F),At===n.HALF_FLOAT&&(Kt=n.RGBA16F),At===n.UNSIGNED_BYTE&&(Kt=se===Ln?n.SRGB8_ALPHA8:n.RGBA8),At===n.UNSIGNED_SHORT&&Me&&(Kt=Me.RGBA16_EXT),At===n.SHORT&&Me&&(Kt=Me.RGBA16_SNORM_EXT),At===n.UNSIGNED_SHORT_4_4_4_4&&(Kt=n.RGBA4),At===n.UNSIGNED_SHORT_5_5_5_1&&(Kt=n.RGB5_A1)}return(Kt===n.R16F||Kt===n.R32F||Kt===n.RG16F||Kt===n.RG32F||Kt===n.RGBA16F||Kt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Kt}function b(J,I){let At;return J?I===null||I===Rs||I===_o?At=n.DEPTH24_STENCIL8:I===ms?At=n.DEPTH32F_STENCIL8:I===ua&&(At=n.DEPTH24_STENCIL8,tn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Rs||I===_o?At=n.DEPTH_COMPONENT24:I===ms?At=n.DEPTH_COMPONENT32F:I===ua&&(At=n.DEPTH_COMPONENT16),At}function w(J,I){return F(J)===!0||J.isFramebufferTexture&&J.minFilter!==vi&&J.minFilter!==ki?Math.log2(Math.max(I.width,I.height))+1:J.mipmaps.length>0?J.mipmaps.length:J.isCompressedTexture&&Array.isArray(J.image)?I.mipmaps.length:1}function $(J){let I=new WeakRef(J);i.get(J).__ref=I,d.add(I),x.register(J,I,I)}function q(J){let I=i.get(J).__ref;I!==void 0&&(d.delete(I),x.unregister(I))}function B(J){k(J.target)}function N(J){M(J.target)}function k(J){J.removeEventListener("dispose",B),q(J),W(J),J.isVideoTexture&&h.delete(J),J.isHTMLTexture&&p.delete(J)}function M(J){J.removeEventListener("dispose",N),q(J),z(J)}function R(){for(let J of d){let I=J.deref();I!==void 0&&(I.isRenderTarget===!0?M(I):k(I))}d.clear(),p.clear()}function W(J){let I=i.get(J);if(I.__webglInit===void 0)return;let At=J.source,he=u.get(At);if(he){let ne=he[I.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&O(J),Object.keys(he).length===0&&u.delete(At)}i.remove(J)}function O(J){let I=i.get(J);n.deleteTexture(I.__webglTexture);let At=J.source,he=u.get(At);delete he[I.__cacheKey],o.memory.textures--}function z(J){let I=i.get(J);I.__depthDisposeCallback&&I.__depthDisposeCallback();let At=J.depthTexture;if(At&&At.renderTarget===J&&k(At),J.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(I.__webglFramebuffer[ne]))for(let me=0;me<I.__webglFramebuffer[ne].length;me++)n.deleteFramebuffer(I.__webglFramebuffer[ne][me]);else n.deleteFramebuffer(I.__webglFramebuffer[ne]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[ne])}else{if(Array.isArray(I.__webglFramebuffer))for(let ne=0;ne<I.__webglFramebuffer.length;ne++)n.deleteFramebuffer(I.__webglFramebuffer[ne]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ne=0;ne<I.__webglColorRenderbuffer.length;ne++)I.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[ne]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let he=J.textures;for(let ne=0,me=he.length;ne<me;ne++){let Me=i.get(he[ne]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),o.memory.textures--),i.remove(he[ne])}i.remove(J)}let C=0;function G(){C=0}function X(){return C}function lt(J){C=J}function _t(){let J=C;return J>=s.maxTextures&&tn("WebGLTextures: Trying to use "+(J+1)+" texture units while this GPU supports only "+s.maxTextures),C+=1,J}function st(J){let I=[];return I.push(J.wrapS),I.push(J.wrapT),I.push(J.wrapR||0),I.push(J.magFilter),I.push(J.minFilter),I.push(J.anisotropy),I.push(J.internalFormat),I.push(J.format),I.push(J.type),I.push(J.generateMipmaps),I.push(J.mipmapsAutoUpdate),I.push(J.premultiplyAlpha),I.push(J.flipY),I.push(J.unpackAlignment),I.push(J.colorSpace),I.join()}function yt(J,I){let At=i.get(J);if(J.isVideoTexture&&Te(J),J.isRenderTargetTexture===!1&&J.isExternalTexture!==!0&&J.version>0&&At.__version!==J.version){let he=J.image;if(he===null)tn("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)tn("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(At,J,I);return}}else J.isExternalTexture&&(At.__webglTexture=J.sourceTexture?J.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,At.__webglTexture,n.TEXTURE0+I)}function ht(J,I){let At=i.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&At.__version!==J.version){Ft(At,J,I);return}else J.isExternalTexture&&(At.__webglTexture=J.sourceTexture?J.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,At.__webglTexture,n.TEXTURE0+I)}function bt(J,I){let At=i.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&At.__version!==J.version){Ft(At,J,I);return}e.bindTexture(n.TEXTURE_3D,At.__webglTexture,n.TEXTURE0+I)}function Rt(J,I){let At=i.get(J);if(J.version>0&&At.__version!==J.version){Vt(At,J,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,At.__webglTexture,n.TEXTURE0+I)}let ot={[Zo]:n.REPEAT,[Hs]:n.CLAMP_TO_EDGE,[Ml]:n.MIRRORED_REPEAT},Tt={[vi]:n.NEAREST,[yp]:n.NEAREST_MIPMAP_NEAREST,[fc]:n.NEAREST_MIPMAP_LINEAR,[ki]:n.LINEAR,[Yl]:n.LINEAR_MIPMAP_NEAREST,[yr]:n.LINEAR_MIPMAP_LINEAR},Z={[Sp]:n.NEVER,[uu]:n.ALWAYS,[wp]:n.LESS,[hu]:n.LEQUAL,[Ap]:n.EQUAL,[fu]:n.GEQUAL,[Tp]:n.GREATER,[Ep]:n.NOTEQUAL};function rt(J,I){if(I.type===ms&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===ki||I.magFilter===Yl||I.magFilter===fc||I.magFilter===yr||I.minFilter===ki||I.minFilter===Yl||I.minFilter===fc||I.minFilter===yr)&&tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(J,n.TEXTURE_WRAP_S,ot[I.wrapS]),n.texParameteri(J,n.TEXTURE_WRAP_T,ot[I.wrapT]),(J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY)&&n.texParameteri(J,n.TEXTURE_WRAP_R,ot[I.wrapR]),n.texParameteri(J,n.TEXTURE_MAG_FILTER,Tt[I.magFilter]),n.texParameteri(J,n.TEXTURE_MIN_FILTER,Tt[I.minFilter]),I.compareFunction&&(n.texParameteri(J,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(J,n.TEXTURE_COMPARE_FUNC,Z[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===vi||I.minFilter!==fc&&I.minFilter!==yr||I.type===ms&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let At=t.get("EXT_texture_filter_anisotropic");n.texParameterf(J,At.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function wt(J,I){let At=!1;J.__webglInit===void 0&&(J.__webglInit=!0,I.addEventListener("dispose",B),$(I));let he=I.source,ne=u.get(he);ne===void 0&&(ne={},u.set(he,ne));let me=st(I);if(me!==J.__cacheKey){ne[me]===void 0&&(ne[me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,At=!0),ne[me].usedTimes++;let Me=ne[J.__cacheKey];Me!==void 0&&(ne[J.__cacheKey].usedTimes--,Me.usedTimes===0&&O(I)),J.__cacheKey=me,J.__webglTexture=ne[me].texture}return At}function it(J,I,At){return Math.floor(Math.floor(J/At)/I)}function Ut(J,I,At,he){let me=J.updateRanges;if(me.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,At,he,I.data);else{me.sort((Q,le)=>Q.start-le.start);let Me=0;for(let Q=1;Q<me.length;Q++){let le=me[Me],ae=me[Q],pt=le.start+le.count,Zt=it(ae.start,I.width,4),jt=it(le.start,I.width,4);ae.start<=pt+1&&Zt===jt&&it(ae.start+ae.count-1,I.width,4)===Zt?le.count=Math.max(le.count,ae.start+ae.count-le.start):(++Me,me[Me]=ae)}me.length=Me+1;let Kt=e.getParameter(n.UNPACK_ROW_LENGTH),se=e.getParameter(n.UNPACK_SKIP_PIXELS),Ae=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let Q=0,le=me.length;Q<le;Q++){let ae=me[Q],pt=Math.floor(ae.start/4),Zt=Math.ceil(ae.count/4),jt=pt%I.width,Xe=Math.floor(pt/I.width),dn=Zt,Se=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,jt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Xe),e.texSubImage2D(n.TEXTURE_2D,0,jt,Xe,dn,Se,At,he,I.data)}J.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Kt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,se),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function Ft(J,I,At){let he=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(he=n.TEXTURE_3D);let ne=wt(J,I),me=I.source;e.bindTexture(he,J.__webglTexture,n.TEXTURE0+At);let Me=i.get(me);if(me.version!==Me.__version||ne===!0){if(e.activeTexture(n.TEXTURE0+At),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let Se=Sn.getPrimaries(Sn.workingColorSpace),qe=I.colorSpace===Mr?null:Sn.getPrimaries(I.colorSpace),Ie=I.colorSpace===Mr||Se===qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let se=A(I.image,!1,s.maxTextureSize);se=_e(I,se);let Ae=r.convert(I.format,I.colorSpace),Q=r.convert(I.type),le=E(I.internalFormat,Ae,Q,I.normalized,I.colorSpace,I.isVideoTexture);rt(he,I);let ae,pt=I.mipmaps,Zt=I.isVideoTexture!==!0,jt=Me.__version===void 0||ne===!0,Xe=me.dataReady,dn=w(I,se);if(I.isDepthTexture)le=b(I.format===vr,I.type),jt&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,le,se.width,se.height):e.texImage2D(n.TEXTURE_2D,0,le,se.width,se.height,0,Ae,Q,null));else if(I.isDataTexture)if(pt.length>0){Zt&&jt&&e.texStorage2D(n.TEXTURE_2D,dn,le,pt[0].width,pt[0].height);for(let Se=0,qe=pt.length;Se<qe;Se++)ae=pt[Se],Zt?Xe&&e.texSubImage2D(n.TEXTURE_2D,Se,0,0,ae.width,ae.height,Ae,Q,ae.data):e.texImage2D(n.TEXTURE_2D,Se,le,ae.width,ae.height,0,Ae,Q,ae.data);I.generateMipmaps=!1}else Zt?(jt&&e.texStorage2D(n.TEXTURE_2D,dn,le,se.width,se.height),Xe&&Ut(I,se,Ae,Q)):e.texImage2D(n.TEXTURE_2D,0,le,se.width,se.height,0,Ae,Q,se.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Zt&&jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,dn,le,pt[0].width,pt[0].height,se.depth);for(let Se=0,qe=pt.length;Se<qe;Se++)if(ae=pt[Se],I.format!==Is)if(Ae!==null)if(Zt){if(Xe)if(I.layerUpdates.size>0){let Ie=yu(ae.width,ae.height,I.format,I.type);for(let Ce of I.layerUpdates){let _n=ae.data.subarray(Ce*Ie/ae.data.BYTES_PER_ELEMENT,(Ce+1)*Ie/ae.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,Ce,ae.width,ae.height,1,Ae,_n)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,ae.width,ae.height,se.depth,Ae,ae.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,le,ae.width,ae.height,se.depth,0,ae.data,0,0);else tn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?Xe&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,ae.width,ae.height,se.depth,Ae,Q,ae.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Se,le,ae.width,ae.height,se.depth,0,Ae,Q,ae.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{Zt&&jt&&e.texStorage2D(n.TEXTURE_2D,dn,le,pt[0].width,pt[0].height);for(let Se=0,qe=pt.length;Se<qe;Se++)ae=pt[Se],I.format!==Is?Ae!==null?Zt?Xe&&e.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,ae.width,ae.height,Ae,ae.data):e.compressedTexImage2D(n.TEXTURE_2D,Se,le,ae.width,ae.height,0,ae.data):tn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?Xe&&e.texSubImage2D(n.TEXTURE_2D,Se,0,0,ae.width,ae.height,Ae,Q,ae.data):e.texImage2D(n.TEXTURE_2D,Se,le,ae.width,ae.height,0,Ae,Q,ae.data)}else if(I.isDataArrayTexture)if(Zt){if(jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,dn,le,se.width,se.height,se.depth),Xe)if(I.layerUpdates.size>0){let Se=yu(se.width,se.height,I.format,I.type);for(let qe of I.layerUpdates){let Ie=se.data.subarray(qe*Se/se.data.BYTES_PER_ELEMENT,(qe+1)*Se/se.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qe,se.width,se.height,1,Ae,Q,Ie)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ae,Q,se.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,le,se.width,se.height,se.depth,0,Ae,Q,se.data);else if(I.isData3DTexture)Zt?(jt&&e.texStorage3D(n.TEXTURE_3D,dn,le,se.width,se.height,se.depth),Xe&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ae,Q,se.data)):e.texImage3D(n.TEXTURE_3D,0,le,se.width,se.height,se.depth,0,Ae,Q,se.data);else if(I.isFramebufferTexture){if(jt)if(Zt)e.texStorage2D(n.TEXTURE_2D,dn,le,se.width,se.height);else{let Se=se.width,qe=se.height;for(let Ie=0;Ie<dn;Ie++)e.texImage2D(n.TEXTURE_2D,Ie,le,Se,qe,0,Ae,Q,null),Se>>=1,qe>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in n){let Se=n.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),se.parentNode!==Se){Se.appendChild(se),p.add(I),Se.onpaint=qe=>{let Ie=qe.changedElements;for(let Ce of p)Ie.includes(Ce.image)&&(Ce.needsUpdate=!0)},Se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{let Ie=n.RGBA,Ce=n.RGBA,_n=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ie,Ce,_n,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pt.length>0){if(Zt&&jt){let Se=ye(pt[0]);e.texStorage2D(n.TEXTURE_2D,dn,le,Se.width,Se.height)}for(let Se=0,qe=pt.length;Se<qe;Se++)ae=pt[Se],Zt?Xe&&e.texSubImage2D(n.TEXTURE_2D,Se,0,0,Ae,Q,ae):e.texImage2D(n.TEXTURE_2D,Se,le,Ae,Q,ae);I.generateMipmaps=!1}else if(Zt){if(jt){let Se=ye(se);e.texStorage2D(n.TEXTURE_2D,dn,le,Se.width,Se.height)}Xe&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,Q,se)}else e.texImage2D(n.TEXTURE_2D,0,le,Ae,Q,se);F(I)&&I.mipmapsAutoUpdate===!0&&L(he),Me.__version=me.version,I.onUpdate&&I.onUpdate(I)}J.__version=I.version}function Vt(J,I,At){if(I.image.length!==6)return;let he=wt(J,I),ne=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+At);let me=i.get(ne);if(ne.version!==me.__version||he===!0){e.activeTexture(n.TEXTURE0+At);let Me=Sn.getPrimaries(Sn.workingColorSpace),Kt=I.colorSpace===Mr?null:Sn.getPrimaries(I.colorSpace),se=I.colorSpace===Mr||Me===Kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ae=I.isCompressedTexture||I.image[0].isCompressedTexture,Q=I.image[0]&&I.image[0].isDataTexture,le=[];for(let Ce=0;Ce<6;Ce++)!Ae&&!Q?le[Ce]=A(I.image[Ce],!0,s.maxCubemapSize):le[Ce]=Q?I.image[Ce].image:I.image[Ce],le[Ce]=_e(I,le[Ce]);let ae=le[0],pt=r.convert(I.format,I.colorSpace),Zt=r.convert(I.type),jt=E(I.internalFormat,pt,Zt,I.normalized,I.colorSpace),Xe=I.isVideoTexture!==!0,dn=me.__version===void 0||he===!0,Se=ne.dataReady,qe=w(I,ae);rt(n.TEXTURE_CUBE_MAP,I);let Ie;if(I.isDepthTexture){if(jt=b(I.format===vr,I.type),dn)if(Xe)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,jt,ae.width,ae.height);else for(let Ce=0;Ce<6;Ce++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,jt,ae.width,ae.height,0,pt,Zt,null)}else if(Ae){Xe&&dn&&e.texStorage2D(n.TEXTURE_CUBE_MAP,qe,jt,ae.width,ae.height);for(let Ce=0;Ce<6;Ce++){Ie=le[Ce].mipmaps;for(let _n=0;_n<Ie.length;_n++){let ci=Ie[_n];I.format!==Is?pt!==null?Xe?Se&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_n,0,0,ci.width,ci.height,pt,ci.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_n,jt,ci.width,ci.height,0,ci.data):tn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_n,0,0,ci.width,ci.height,pt,Zt,ci.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_n,jt,ci.width,ci.height,0,pt,Zt,ci.data)}}}else{if(Ie=I.mipmaps,Xe&&dn){Ie.length>0&&qe++;let Ce=ye(le[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,qe,jt,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Q){Xe?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,le[Ce].width,le[Ce].height,pt,Zt,le[Ce].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,jt,le[Ce].width,le[Ce].height,0,pt,Zt,le[Ce].data);for(let _n=0;_n<Ie.length;_n++){let Us=Ie[_n].image[Ce].image;Xe?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_n+1,0,0,Us.width,Us.height,pt,Zt,Us.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_n+1,jt,Us.width,Us.height,0,pt,Zt,Us.data)}}else{Xe?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,pt,Zt,le[Ce]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,jt,pt,Zt,le[Ce]);for(let _n=0;_n<Ie.length;_n++){let ci=Ie[_n];Xe?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_n+1,0,0,pt,Zt,ci.image[Ce]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_n+1,jt,pt,Zt,ci.image[Ce])}}}F(I)&&I.mipmapsAutoUpdate===!0&&L(n.TEXTURE_CUBE_MAP),me.__version=ne.version,I.onUpdate&&I.onUpdate(I)}J.__version=I.version}function kt(J,I,At,he,ne,me){let Me=r.convert(At.format,At.colorSpace),Kt=r.convert(At.type),se=E(At.internalFormat,Me,Kt,At.normalized,At.colorSpace),Ae=i.get(I),Q=i.get(At);if(Q.__renderTarget=I,!Ae.__hasExternalTextures){let le=Math.max(1,I.width>>me),ae=Math.max(1,I.height>>me);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?e.texImage3D(ne,me,se,le,ae,I.depth,0,Me,Kt,null):e.texImage2D(ne,me,se,le,ae,0,Me,Kt,null)}e.bindFramebuffer(n.FRAMEBUFFER,J),ce(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ne,Q.__webglTexture,0,ue(I)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,ne,Q.__webglTexture,me),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(J,I,At){if(n.bindRenderbuffer(n.RENDERBUFFER,J),I.depthBuffer){let he=I.depthTexture,ne=he&&he.isDepthTexture?he.type:null,me=b(I.stencilBuffer,ne),Me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ce(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue(I),me,I.width,I.height):At?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue(I),me,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,me,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,J)}else{let he=I.textures;for(let ne=0;ne<he.length;ne++){let me=he[ne],Me=r.convert(me.format,me.colorSpace),Kt=r.convert(me.type),se=E(me.internalFormat,Me,Kt,me.normalized,me.colorSpace);ce(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue(I),se,I.width,I.height):At?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue(I),se,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,se,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xt(J,I,At){let he=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,J),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(I.depthTexture);ne.__renderTarget=I;let me=he?I.depthTexture.image[0]:I.depthTexture.image;(!ne.__webglTexture||me.width!==I.width||me.height!==I.height)&&(me.width=I.width,me.height=I.height,I.depthTexture.needsUpdate=!0),he?Rt(I.depthTexture,0):yt(I.depthTexture,0);let Me=ne.__webglTexture,Kt=ue(I),se=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+At:n.TEXTURE_2D,Ae=I.depthTexture.format===vr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===gr)ce(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,se,Me,0,Kt):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,se,Me,0);else if(I.depthTexture.format===vr)ce(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,se,Me,0,Kt):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,se,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(J){let I=i.get(J),At=J.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==J.depthTexture){let he=J.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),he){let ne=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,he.removeEventListener("dispose",ne)};he.addEventListener("dispose",ne),I.__depthDisposeCallback=ne}I.__boundDepthTexture=he}if(J.depthTexture&&!I.__autoAllocateDepthBuffer)if(At)for(let he=0;he<6;he++)Xt(I.__webglFramebuffer[he],J,he);else J.texture.mipmaps.length>0?Xt(I.__webglFramebuffer[0],J,0):Xt(I.__webglFramebuffer,J,0);else if(At){I.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[he]),I.__webglDepthbuffer[he]===void 0)I.__webglDepthbuffer[he]=n.createRenderbuffer(),Ct(I.__webglDepthbuffer[he],J,!1);else{let ne=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=I.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,me)}}else if(J.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),Ct(I.__webglDepthbuffer,J,!1);else{let ne=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,me)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(J,I,At){let he=i.get(J);I!==void 0&&kt(he.__webglFramebuffer,J,J.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),At!==void 0&&$t(J)}function Mt(J){let I=J.texture,At=i.get(J),he=i.get(I);J.addEventListener("dispose",N),$(J);let ne=J.textures,me=J.isWebGLCubeRenderTarget===!0,Me=ne.length>1;if(Me||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=I.version,o.memory.textures++),me){At.__webglFramebuffer=[];for(let Kt=0;Kt<6;Kt++)if(I.mipmaps.length>0){At.__webglFramebuffer[Kt]=[];for(let se=0;se<I.mipmaps.length;se++)At.__webglFramebuffer[Kt][se]=n.createFramebuffer()}else At.__webglFramebuffer[Kt]=n.createFramebuffer()}else{if(I.mipmaps.length>0){At.__webglFramebuffer=[];for(let Kt=0;Kt<I.mipmaps.length;Kt++)At.__webglFramebuffer[Kt]=n.createFramebuffer()}else At.__webglFramebuffer=n.createFramebuffer();if(Me)for(let Kt=0,se=ne.length;Kt<se;Kt++){let Ae=i.get(ne[Kt]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(J.samples>0&&ce(J)===!1){At.__webglMultisampledFramebuffer=n.createFramebuffer(),At.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer);for(let Kt=0;Kt<ne.length;Kt++){let se=ne[Kt];At.__webglColorRenderbuffer[Kt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,At.__webglColorRenderbuffer[Kt]);let Ae=r.convert(se.format,se.colorSpace),Q=r.convert(se.type),le=E(se.internalFormat,Ae,Q,se.normalized,se.colorSpace,J.isXRRenderTarget===!0),ae=ue(J);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,le,J.width,J.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.RENDERBUFFER,At.__webglColorRenderbuffer[Kt])}n.bindRenderbuffer(n.RENDERBUFFER,null),J.depthBuffer&&(At.__webglDepthRenderbuffer=n.createRenderbuffer(),Ct(At.__webglDepthRenderbuffer,J,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){e.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),rt(n.TEXTURE_CUBE_MAP,I);for(let Kt=0;Kt<6;Kt++)if(I.mipmaps.length>0)for(let se=0;se<I.mipmaps.length;se++)kt(At.__webglFramebuffer[Kt][se],J,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,se);else kt(At.__webglFramebuffer[Kt],J,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0);F(I)?L(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Me){for(let Kt=0,se=ne.length;Kt<se;Kt++){let Ae=ne[Kt],Q=i.get(Ae),le=n.TEXTURE_2D;(J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(le=J.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(le,Q.__webglTexture),rt(le,Ae),kt(At.__webglFramebuffer,J,Ae,n.COLOR_ATTACHMENT0+Kt,le,0),F(Ae)&&L(le)}e.unbindTexture()}else{let Kt=n.TEXTURE_2D;if((J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(Kt=J.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Kt,he.__webglTexture),rt(Kt,I),I.mipmaps.length>0)for(let se=0;se<I.mipmaps.length;se++)kt(At.__webglFramebuffer[se],J,I,n.COLOR_ATTACHMENT0,Kt,se);else kt(At.__webglFramebuffer,J,I,n.COLOR_ATTACHMENT0,Kt,0);F(I)?L(Kt):I.mipmaps.length>0&&n.texParameteri(Kt,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}J.depthBuffer&&$t(J)}function H(J){let I=J.textures;for(let At=0,he=I.length;At<he;At++){let ne=I[At];if(F(ne)&&ne.mipmapsAutoUpdate===!0){let me=U(J),Me=i.get(ne).__webglTexture;e.bindTexture(me,Me),L(me),e.unbindTexture()}}}let zt=[];function te(J){if(J.samples>0){if(ce(J)===!1){let I=J.textures,At=J.width,he=J.height,ne=n.COLOR_BUFFER_BIT,me=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(J),Kt=I.length>1;if(Kt)for(let Ae=0;Ae<I.length;Ae++)e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),J.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ae=0;Ae<I.length;Ae++){if(J.resolveDepthBuffer&&(J.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),J.stencilBuffer&&J.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),Kt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ae]);let Q=i.get(I[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,At,he,0,0,At,he,ne,n.NEAREST),l===!0&&(zt.length=0,zt.push(n.COLOR_ATTACHMENT0+Ae),J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&zt.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Kt)for(let Ae=0;Ae<I.length;Ae++){e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ae]);let Q=i.get(I[Ae]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,Q,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&l){let I=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function ue(J){return Math.min(s.maxSamples,J.samples)}function ce(J){let I=i.get(J);return J.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Te(J){let I=o.render.frame;h.get(J)!==I&&(h.set(J,I),J.update())}function _e(J,I){let At=J.colorSpace,he=J.format,ne=J.type;return J.isCompressedTexture===!0||J.isVideoTexture===!0||At!==Ha&&At!==Mr&&(Sn.getTransfer(At)===Ln?(he!==Is||ne!==Xi)&&tn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):an("WebGLTextures: Unsupported texture color space:",At)),I}function ye(J){return typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement?(c.width=J.naturalWidth||J.width,c.height=J.naturalHeight||J.height):typeof VideoFrame<"u"&&J instanceof VideoFrame?(c.width=J.displayWidth,c.height=J.displayHeight):(c.width=J.width,c.height=J.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=G,this.getTextureUnits=X,this.setTextureUnits=lt,this.setTexture2D=yt,this.setTexture2DArray=ht,this.setTexture3D=bt,this.setTextureCube=Rt,this.rebindTextures=Nt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=ce,this.dispose=R}function y_(n,t){function e(i,s=Mr){let r,o=Sn.getTransfer(s);if(i===Xi)return n.UNSIGNED_BYTE;if(i===Jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===au)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===su)return n.BYTE;if(i===ru)return n.SHORT;if(i===ua)return n.UNSIGNED_SHORT;if(i===Zl)return n.INT;if(i===Rs)return n.UNSIGNED_INT;if(i===ms)return n.FLOAT;if(i===Cs)return n.HALF_FLOAT;if(i===cu)return n.ALPHA;if(i===lu)return n.RGB;if(i===Is)return n.RGBA;if(i===gr)return n.DEPTH_COMPONENT;if(i===vr)return n.DEPTH_STENCIL;if(i===jl)return n.RED;if(i===Kl)return n.RED_INTEGER;if(i===Yr)return n.RG;if(i===Ql)return n.RG_INTEGER;if(i===th)return n.RGBA_INTEGER;if(i===uc||i===dc||i===pc||i===mc)if(o===Ln)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===uc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===uc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eh||i===nh||i===ih||i===sh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rh||i===oh||i===ah||i===ch||i===lh||i===gc||i===hh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rh||i===oh)return o===Ln?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ah)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ch)return r.COMPRESSED_R11_EAC;if(i===lh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===gc)return r.COMPRESSED_RG11_EAC;if(i===hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fh||i===uh||i===dh||i===ph||i===mh||i===gh||i===xh||i===_h||i===yh||i===vh||i===Mh||i===bh||i===Sh||i===wh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fh)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uh)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dh)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yh)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vh)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mh)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wh)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ah||i===Th||i===Eh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ah)return o===Ln?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Ch||i===xc||i===Ih)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_o?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var v_=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ic(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ss({vertexShader:v_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gn(new is(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends Ws{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,f=null,u=null,d=null,x=typeof XRWebGLBinding<"u",m=new Du,g={},A=e.getContextAttributes(),F=null,L=null,U=[],E=[],b=new wn,w=null,$=null,q=new Ti;q.viewport=new $n;let B=new Ti;B.viewport=new $n;let N=[q,B],k=new Hl,M=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let yt=U[st];return yt===void 0&&(yt=new Ko,U[st]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(st){let yt=U[st];return yt===void 0&&(yt=new Ko,U[st]=yt),yt.getGripSpace()},this.getHand=function(st){let yt=U[st];return yt===void 0&&(yt=new Ko,U[st]=yt),yt.getHandSpace()};function W(st){let yt=E.indexOf(st.inputSource);if(yt===-1)return;let ht=U[yt];ht!==void 0&&(ht.update(st.inputSource,st.frame,c||o),ht.dispatchEvent({type:st.type,data:st.inputSource}))}function O(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",z);for(let st=0;st<U.length;st++){let yt=E[st];yt!==null&&(E[st]=null,U[st].disconnect(yt))}M=null,R=null,m.reset();for(let st in g)delete g[st];if(t.setRenderTarget(F),u=null,f=null,p=null,s=null,L=null,_t.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),$!==null){let st=$.camera;st.fov=$.fov,st.zoom=$.zoom,st.updateProjectionMatrix(),$=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,i.isPresenting===!0&&tn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,i.isPresenting===!0&&tn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(F=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",O),s.addEventListener("inputsourceschange",z),A.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,bt=null,Rt=null;A.depth&&(Rt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=A.stencil?vr:gr,bt=A.stencil?_o:Rs);let ot={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),L=new ns(f.textureWidth,f.textureHeight,{format:Is,type:Xi,depthTexture:new xr(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ht={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),L=new ns(u.framebufferWidth,u.framebufferHeight,{format:Is,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(st){for(let yt=0;yt<st.removed.length;yt++){let ht=st.removed[yt],bt=E.indexOf(ht);bt>=0&&(E[bt]=null,U[bt].disconnect(ht))}for(let yt=0;yt<st.added.length;yt++){let ht=st.added[yt],bt=E.indexOf(ht);if(bt===-1){for(let ot=0;ot<U.length;ot++)if(ot>=E.length){E.push(ht),bt=ot;break}else if(E[ot]===null){E[ot]=ht,bt=ot;break}if(bt===-1)break}let Rt=U[bt];Rt&&Rt.connect(ht)}}function C(st,yt){yt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(yt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let yt=st.near,ht=st.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),k.near=B.near=q.near=yt,k.far=B.far=q.far=ht,(M!==k.near||R!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),M=k.near,R=k.far),k.layers.mask=st.layers.mask|6,q.layers.mask=k.layers.mask&-5,B.layers.mask=k.layers.mask&-3;let bt=st.parent,Rt=k.cameras;C(k,bt);for(let ot=0;ot<Rt.length;ot++)C(Rt[ot],bt);k.projectionMatrix.copy(q.projectionMatrix),k.projectionMatrixInverse.copy(q.projectionMatrixInverse),$===null&&st.isPerspectiveCamera&&($={camera:st,fov:st.fov,zoom:st.zoom}),G(st,k,bt)};function G(st,yt,ht){ht===null?st.matrix.copy(yt.matrixWorld):(st.matrix.copy(ht.matrixWorld),st.matrix.invert(),st.matrix.multiply(yt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(yt.projectionMatrix),st.projectionMatrixInverse.copy(yt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=qa*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(st){l=st,f!==null&&(f.fixedFoveation=st),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=st)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(st){return g[st]};let X=null;function lt(st,yt){if(h=yt.getViewerPose(c||o),d=yt,h!==null){let ht=h.views;u!==null&&(t.setRenderTargetFramebuffer(L,u.framebuffer),t.setRenderTarget(L));let bt=!1;ht.length!==k.cameras.length&&(k.cameras.length=0,bt=!0);for(let Z=0;Z<ht.length;Z++){let rt=ht[Z],wt=null;if(u!==null)wt=u.getViewport(rt);else{let Ut=p.getViewSubImage(f,rt);wt=Ut.viewport,Z===0&&(t.setRenderTargetTextures(L,Ut.colorTexture,Ut.depthStencilTexture),t.setRenderTarget(L))}let it=N[Z];it===void 0&&(it=new Ti,it.layers.enable(Z),it.viewport=new $n,N[Z]=it),it.matrix.fromArray(rt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(rt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(wt.x,wt.y,wt.width,wt.height),Z===0&&(k.matrix.copy(it.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),bt===!0&&k.cameras.push(it)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=i.getBinding();let Z=p.getDepthInformation(ht[0]);Z&&Z.isValid&&Z.texture&&m.init(Z,s.renderState)}if(Rt&&Rt.includes("camera-access")&&x){t.state.unbindTexture(),p=i.getBinding();for(let Z=0;Z<ht.length;Z++){let rt=ht[Z].camera;if(rt){let wt=g[rt];wt||(wt=new ic,g[rt]=wt);let it=p.getCameraImage(rt);wt.sourceTexture=it}}}}for(let ht=0;ht<U.length;ht++){let bt=E[ht],Rt=U[ht];bt!==null&&Rt!==void 0&&Rt.update(bt,yt,c||o)}X&&X(st,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),d=null}let _t=new r0;_t.setAnimationLoop(lt),this.setAnimationLoop=function(st){X=st},this.dispose=function(){}}},b_=new En,m0=new ln;m0.set(-1,0,0,0,1,0,0,0,1);function S_(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,gu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,A,F,L){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,L)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,A,F):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ei&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ei&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let A=t.get(g),F=A.envMap,L=A.envMapRotation;F&&(m.envMap.value=F,m.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(L)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(m0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,A,F){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*A,m.scale.value=F*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,A){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ei&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let A=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function w_(n,t,e,i){let s={},r={};function o(A,F){let L=F.program;i.uniformBlockBinding(A,L,s[A.id])}function a(A,F){let L=s[A.id];L===void 0&&(d(A),L=l(A),s[A.id]=L,A.addEventListener("dispose",m));let U=F.program;i.updateUBOMapping(A,U);let E=t.render.frame;r[A.id]!==E&&(c(A),r[A.id]=E)}function l(A){let F=n.createBuffer(),L=A.__size,U=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,F),n.bufferData(n.UNIFORM_BUFFER,L,U),n.bindBuffer(n.UNIFORM_BUFFER,null),F}function c(A){let F=s[A.id],L=A.uniforms,U=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,F);for(let E=0,b=L.length;E<b;E++){let w=L[E];if(Array.isArray(w))for(let $=0,q=w.length;$<q;$++)h(w[$],E,$,U);else h(w,E,0,U)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(A,F,L,U){if(f(A,F,L,U)===!0){let E=A.__offset,b=A.value;if(Array.isArray(b)){let w=0;for(let $=0;$<b.length;$++){let q=b[$],B=x(q,!0);p(q,A.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(b,A.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,A.__data)}}function p(A,F,L){typeof A=="number"||typeof A=="boolean"?F[L]=A:A.isMatrix3?(F[L]=A.elements[0],F[L+1]=A.elements[1],F[L+2]=A.elements[2],F[L+3]=0,F[L+4]=A.elements[3],F[L+5]=A.elements[4],F[L+6]=A.elements[5],F[L+7]=0,F[L+8]=A.elements[6],F[L+9]=A.elements[7],F[L+10]=A.elements[8],F[L+11]=0):ArrayBuffer.isView(A)?F.set(A.subarray(0,F.length-L),L):A.toArray(F,L)}function f(A,F,L,U){let E=A.value,b=F+"_"+L;if(Array.isArray(E)){U[b]===void 0&&(U[b]=[]);let w=U[b],$=!1;for(let q=0;q<E.length;q++)u(E[q],w,q)===!0&&($=!0);return $}return u(E,U,b)}function u(A,F,L){if(F[L]===void 0)return typeof A=="number"||typeof A=="boolean"?F[L]=A:ArrayBuffer.isView(A)?F[L]=A.slice():F[L]=A.clone(),!0;{let U=F[L];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return F[L]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(U.equals(A)===!1)return U.copy(A),!0}}return!1}function d(A){let F=A.uniforms,L=0,U=16;for(let b=0,w=F.length;b<w;b++){let $=Array.isArray(F[b])?F[b]:[F[b]];for(let q=0,B=$.length;q<B;q++){let N=$[q],k=Array.isArray(N.value)?N.value:[N.value],M=Array.isArray(F[b])||Array.isArray(N.value),R=L;for(let O=0,z=k.length;O<z;O++){let C=k[O],G=x(C,M),X=L%U,lt=X%G.boundary,_t=X+lt;L+=lt,_t!==0&&U-_t<G.storage&&(L+=U-_t),O===0&&(R=L),L+=G.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((L-R)/Float32Array.BYTES_PER_ELEMENT),N.__offset=R}}let E=L%U;return E>0&&(L+=U-E),A.__size=L,A.__cache={},this}function x(A,F){let L={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(L.boundary=4,L.storage=4):A.isVector2?(L.boundary=8,L.storage=8):A.isVector3||A.isColor?(L.boundary=16,L.storage=12):A.isVector4?(L.boundary=16,L.storage=16):A.isMatrix3?(L.boundary=16,L.storage=48):A.isMatrix4?(L.boundary=16,L.storage=64):A.isTexture?tn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(L.boundary=16,L.storage=A.byteLength):tn("WebGLRenderer: Unsupported uniform value type.",A),F===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function m(A){let F=A.target;F.removeEventListener("dispose",m),n.deleteBuffer(s[F.id]),delete s[F.id],delete r[F.id]}function g(){for(let A in s)n.deleteBuffer(s[A]);s={},r={}}return{bind:o,update:a,dispose:g}}var A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),js=null;function T_(){return js===null&&(js=new Qa(A_,16,16,Yr,Cs),js.name="DFG_LUT",js.minFilter=ki,js.magFilter=ki,js.wrapS=Hs,js.wrapT=Hs,js.generateMipmaps=!1,js.needsUpdate=!0),js}var Nh=class{constructor(t={}){let{canvas:e=Cp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Xi}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=u,m=new Set([th,Ql,Kl]),g=new Set([Xi,Rs,ua,_o,Jl,$l]),A=new Uint32Array(4),F=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]},U=null,E=null,b=[],w=[],$=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let q=this,B=!1,N=null,k=null,M=null,R=null;this._outputColorSpace=Ai;let W=0,O=0,z=null,C=-1,G=null,X=new $n,lt=new $n,_t=null,st=new $e(0),yt=0,ht=e.width,bt=e.height,Rt=1,ot=null,Tt=null,Z=new $n(0,0,ht,bt),rt=new $n(0,0,ht,bt),wt=!1,it=new Vr,Ut=new Tl,Ft=!1,Vt=!1,kt=new En,Ct=new Gt,Xt=new $n,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function Mt(){return z===null?Rt:1}let H=i;function zt(V,xt){return e.getContext(V,xt)}let te,ue,ce,Te,_e,ye,J,I,At,he,ne,me,Me,Kt,se,Ae,Q,le,ae,pt,Zt,jt,Xe;try{let V={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",qe,!1),e.addEventListener("webglcontextrestored",Ie,!1),e.addEventListener("webglcontextcreationerror",Ce,!1),H===null){let xt="webgl2";if(H=zt(xt,V),H===null)throw zt(xt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dn()}catch(V){throw e.removeEventListener("webglcontextlost",qe,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",Ce,!1),an("WebGLRenderer: "+V.message),V}function dn(){te=new O2(H),te.init(),Zt=new y_(H,te),ue=new T2(H,te,t,Zt),ce=new x_(H,te),ue.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),k=H.createFramebuffer(),M=H.createFramebuffer(),R=H.createFramebuffer(),Te=new z2(H),_e=new i_,ye=new __(H,te,ce,_e,ue,Zt,Te),J=new F2(q),I=new Vm(H),jt=new w2(H,I),At=new B2(H,I,Te,jt),he=new V2(H,At,I,jt,Te),le=new G2(H,ue,ye),se=new E2(_e),ne=new n_(q,J,te,ue,jt,se),me=new S_(q,_e),Me=new r_,Kt=new f_(te),Q=new S2(q,J,ce,he,d,l),Ae=new g_(q,he,ue),Xe=new w_(H,Te,ue,ce),ae=new A2(H,te,Te),pt=new k2(H,te,Te),Te.programs=ne.programs,q.capabilities=ue,q.extensions=te,q.properties=_e,q.renderLists=Me,q.shadowMap=Ae,q.state=ce,q.info=Te}x!==Xi&&($=new W2(x,e.width,e.height,a,s,r));let Se=new Nu(q,H);this.xr=Se,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let V=te.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=te.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return Rt},this.setPixelRatio=function(V){V!==void 0&&(Rt=V,this.setSize(ht,bt,!1))},this.getSize=function(V){return V.set(ht,bt)},this.setSize=function(V,xt,ie=!0){if(Se.isPresenting){tn("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=V,bt=xt,e.width=Math.floor(V*Rt),e.height=Math.floor(xt*Rt),ie===!0&&(e.style.width=V+"px",e.style.height=xt+"px"),$!==null&&$.setSize(e.width,e.height),this.setViewport(0,0,V,xt)},this.getDrawingBufferSize=function(V){return V.set(ht*Rt,bt*Rt).floor()},this.setDrawingBufferSize=function(V,xt,ie){ht=V,bt=xt,Rt=ie,e.width=Math.floor(V*ie),e.height=Math.floor(xt*ie),this.setViewport(0,0,V,xt)},this.setEffects=function(V){if(x===Xi){an("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(V){for(let xt=0;xt<V.length;xt++)if(V[xt].isOutputPass===!0){tn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(V||[])},this.getCurrentViewport=function(V){return V.copy(X)},this.getViewport=function(V){return V.copy(Z)},this.setViewport=function(V,xt,ie,Lt){V.isVector4?Z.set(V.x,V.y,V.z,V.w):Z.set(V,xt,ie,Lt),ce.viewport(X.copy(Z).multiplyScalar(Mt()).round())},this.getScissor=function(V){return V.copy(rt)},this.setScissor=function(V,xt,ie,Lt){V.isVector4?rt.set(V.x,V.y,V.z,V.w):rt.set(V,xt,ie,Lt),ce.scissor(lt.copy(rt).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(V){ce.setScissorTest(wt=V)},this.setOpaqueSort=function(V){ot=V},this.setTransparentSort=function(V){Tt=V},this.getClearColor=function(V){return V.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor(...arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha(...arguments)},this.clear=function(V=!0,xt=!0,ie=!0){let Lt=0;if(V){let Bt=!1;if(z!==null){let we=z.texture.format;Bt=m.has(we)}if(Bt){let we=z.texture.type,Ue=g.has(we),Ee=Q.getClearColor(),Pe=Q.getClearAlpha(),ze=Ee.r,on=Ee.g,vn=Ee.b;Ue?(A[0]=ze,A[1]=on,A[2]=vn,A[3]=Pe,H.clearBufferuiv(H.COLOR,0,A)):(F[0]=ze,F[1]=on,F[2]=vn,F[3]=Pe,H.clearBufferiv(H.COLOR,0,F))}else Lt|=H.COLOR_BUFFER_BIT}xt&&(Lt|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Lt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Lt!==0&&H.clear(Lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(V){V.setRenderer(this),N=V},this.dispose=function(){e.removeEventListener("webglcontextlost",qe,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",Ce,!1),Q.dispose(),Me.dispose(),Kt.dispose(),ye.dispose(),_e.dispose(),J.dispose(),he.dispose(),At.dispose(),jt.dispose(),Xe.dispose(),ne.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Ye),Se.removeEventListener("sessionend",Fs),di.stop()};function qe(V){V.preventDefault(),pu("WebGLRenderer: Context Lost."),B=!0}function Ie(){pu("WebGLRenderer: Context Restored."),B=!1;let V=Te.autoReset,xt=Ae.enabled,ie=Ae.autoUpdate,Lt=Ae.needsUpdate,Bt=Ae.type;dn(),Te.autoReset=V,Ae.enabled=xt,Ae.autoUpdate=ie,Ae.needsUpdate=Lt,Ae.type=Bt}function Ce(V){an("WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function _n(V){let xt=V.target;xt.removeEventListener("dispose",_n),ci(xt)}function ci(V){Us(V),_e.remove(V)}function Us(V){let xt=_e.get(V).programs;xt!==void 0&&(xt.forEach(function(ie){ne.releaseProgram(ie)}),V.isShaderMaterial&&ne.releaseShaderCache(V))}this.renderBufferDirect=function(V,xt,ie,Lt,Bt,we){xt===null&&(xt=$t);let Ue=Bt.isMesh&&Bt.matrixWorld.determinantAffine()<0,Ee=_i(V,xt,ie,Lt,Bt);ce.setMaterial(Lt,Ue);let Pe=ie.index,ze=1;if(Lt.wireframe===!0){if(Pe=At.getWireframeAttribute(ie),Pe===void 0)return;ze=2}let on=ie.drawRange,vn=ie.attributes.position,ke=on.start*ze,pn=(on.start+on.count)*ze;we!==null&&(ke=Math.max(ke,we.start*ze),pn=Math.min(pn,(we.start+we.count)*ze)),Pe!==null?(ke=Math.max(ke,0),pn=Math.min(pn,Pe.count)):vn!=null&&(ke=Math.max(ke,0),pn=Math.min(pn,vn.count));let Wn=pn-ke;if(Wn<0||Wn===1/0)return;jt.setup(Bt,Lt,Ee,ie,Pe);let In,Qe=ae;if(Pe!==null&&(In=I.get(Pe),Qe=pt,Qe.setIndex(In)),Bt.isMesh)Lt.wireframe===!0?(ce.setLineWidth(Lt.wireframeLinewidth*Mt()),Qe.setMode(H.LINES)):Qe.setMode(H.TRIANGLES);else if(Bt.isLine){let Mn=Lt.linewidth;Mn===void 0&&(Mn=1),ce.setLineWidth(Mn*Mt()),Bt.isLineSegments?Qe.setMode(H.LINES):Bt.isLineLoop?Qe.setMode(H.LINE_LOOP):Qe.setMode(H.LINE_STRIP)}else Bt.isPoints?Qe.setMode(H.POINTS):Bt.isSprite&&Qe.setMode(H.TRIANGLES);if(Bt.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Qe.renderMultiDraw(Bt._multiDrawStarts,Bt._multiDrawCounts,Bt._multiDrawCount);else{let Mn=Bt._multiDrawStarts,Oe=Bt._multiDrawCounts,Mi=Bt._multiDrawCount,Rn=Pe?I.get(Pe).bytesPerElement:1,ys=_e.get(Lt).currentProgram.getUniforms();for(let ii=0;ii<Mi;ii++)ys.setValue(H,"_gl_DrawID",ii),Qe.render(Mn[ii]/Rn,Oe[ii])}else if(Bt.isInstancedMesh)Qe.renderInstances(ke,Wn,Bt.count);else if(ie.isInstancedBufferGeometry){let Mn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Oe=Math.min(ie.instanceCount,Mn);Qe.renderInstances(ke,Wn,Oe)}else Qe.render(ke,Wn)};function Rc(V,xt,ie,Lt){N!==null&&V.isNodeMaterial&&N.setObject(Lt,V),Ft===!0&&se.setState(V,ie,!1),V.transparent===!0&&V.side===Gi&&V.forceSinglePass===!1?(V.side=Ei,V.needsUpdate=!0,_s(V,xt,Lt),V.side=qr,V.needsUpdate=!0,_s(V,xt,Lt),V.side=Gi):_s(V,xt,Lt)}this.compile=function(V,xt,ie=null){ie===null&&(ie=V),N!==null&&N.renderStart(V,xt,ie),E=Kt.get(ie),E.init(xt),w.push(E),ie.traverseVisible(function(Bt){Bt.isLight&&Bt.layers.test(xt.layers)&&(E.pushLight(Bt),Bt.castShadow&&E.pushShadow(Bt))}),V!==ie&&V.traverseVisible(function(Bt){Bt.isLight&&Bt.layers.test(xt.layers)&&(E.pushLight(Bt),Bt.castShadow&&E.pushShadow(Bt))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),Vt=this.localClippingEnabled,Ft=se.init(this.clippingPlanes,Vt),Ft===!0&&se.setGlobalState(this.clippingPlanes,xt),N!==null&&Ae.render(E.state.shadowsArray,ie,xt);let Lt=new Set;return V.traverse(function(Bt){if(!(Bt.isMesh||Bt.isPoints||Bt.isLine||Bt.isSprite))return;let we=Bt.material;if(we)if(Array.isArray(we))for(let Ue=0;Ue<we.length;Ue++){let Ee=we[Ue];Rc(Ee,ie,xt,Bt),Lt.add(Ee)}else Rc(we,ie,xt,Bt),Lt.add(we)}),E=w.pop(),N!==null&&N.renderEnd(),Lt},this.compileAsync=function(V,xt,ie=null){let Lt=this.compile(V,xt,ie);return new Promise(Bt=>{function we(){if(Lt.forEach(function(Ue){let Pe=_e.get(Ue).currentProgram;(Pe===void 0||Pe.isReady())&&Lt.delete(Ue)}),Lt.size===0){Bt(V);return}setTimeout(we,10)}te.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let to=null;function Cc(V){to&&to(V)}function Ye(){di.stop()}function Fs(){di.start()}let di=new r0;di.setAnimationLoop(Cc),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(V){to=V,Se.setAnimationLoop(V),V===null?di.stop():di.start()},Se.addEventListener("sessionstart",Ye),Se.addEventListener("sessionend",Fs),this.render=function(V,xt){if(xt!==void 0&&xt.isCamera!==!0){an("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;N!==null&&N.renderStart(V,xt);let ie=Se.enabled===!0&&Se.isPresenting===!0,Lt=$!==null&&(z===null||ie)&&$.begin(q,z);if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),xt.parent===null&&xt.matrixWorldAutoUpdate===!0&&xt.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(xt),xt=Se.getCamera()),V.isScene===!0&&V.onBeforeRender(q,V,xt,z),E=Kt.get(V,w.length),E.init(xt),E.state.textureUnits=ye.getTextureUnits(),w.push(E),kt.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),xt.isArrayCamera?Ut.setFromArrayCamera(xt):it.setFromProjectionMatrix(kt,ps,xt.reversedDepth),Vt=this.localClippingEnabled,Ft=se.init(this.clippingPlanes,Vt),U=Me.get(V,b.length),U.init(),b.push(U),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let Ue=q.xr.getDepthSensingMesh();Ue!==null&&nr(Ue,xt,-1/0,q.sortObjects)}nr(V,xt,0,q.sortObjects),U.finish(),N!==null&&N.updateLights(E.state.lightsArray),q.sortObjects===!0&&U.sort(ot,Tt),Nt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Nt&&Q.addToRenderList(U,V),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&se.beginShadows();let Bt=E.state.shadowsArray;if(Ae.render(Bt,V,xt),Ft===!0&&se.endShadows(),(Lt&&$.hasRenderPass())===!1){let Ue=U.opaque,Ee=U.transmissive;if(E.setupLights(),xt.isArrayCamera){let Pe=xt.cameras;if(Ee.length>0)for(let ze=0,on=Pe.length;ze<on;ze++){let vn=Pe[ze];ba(Ue,Ee,V,vn)}Nt&&Q.render(V);for(let ze=0,on=Pe.length;ze<on;ze++){let vn=Pe[ze];ir(U,V,vn,vn.viewport)}}else Ee.length>0&&ba(Ue,Ee,V,xt),Nt&&Q.render(V),ir(U,V,xt)}z!==null&&O===0&&(ye.updateMultisampleRenderTarget(z),ye.updateRenderTargetMipmap(z)),Lt&&$.end(q),V.isScene===!0&&V.onAfterRender(q,V,xt),jt.resetDefaultState(),C=-1,G=null,w.pop(),w.length>0?(E=w[w.length-1],ye.setTextureUnits(E.state.textureUnits),Ft===!0&&se.setGlobalState(q.clippingPlanes,E.state.camera)):E=null,b.pop(),b.length>0?U=b[b.length-1]:U=null,N!==null&&N.renderEnd()};function nr(V,xt,ie,Lt){if(V.visible===!1)return;if(V.layers.test(xt.layers)){if(V.isGroup)ie=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(xt);else if(V.isLight)E.pushLight(V),V.castShadow&&E.pushShadow(V);else if(V.isSprite){let Ue=xt.isArrayCamera?Ut:it;if(!V.frustumCulled||V.intersectsFrustum(Ue)){Lt&&Xt.setFromMatrixPosition(V.matrixWorld).applyMatrix4(kt);let Ee=he.update(V),Pe=V.material;Pe.visible&&U.push(V,Ee,Pe,ie,Xt.z,null,xt)}}else if(V.isMesh||V.isLine||V.isPoints){let Ue=xt.isArrayCamera?Ut:it;if(!V.frustumCulled||V.intersectsFrustum(Ue)){let Ee=he.update(V),Pe=V.material;if(Lt&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),Xt.copy(V.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Xt.copy(Ee.boundingSphere.center)),Xt.applyMatrix4(V.matrixWorld).applyMatrix4(kt)),Array.isArray(Pe)){let ze=Ee.groups;for(let on=0,vn=ze.length;on<vn;on++){let ke=ze[on],pn=Pe[ke.materialIndex];pn&&pn.visible&&U.push(V,Ee,pn,ie,Xt.z,ke,xt)}}else Pe.visible&&U.push(V,Ee,Pe,ie,Xt.z,null,xt)}}}let we=V.children;for(let Ue=0,Ee=we.length;Ue<Ee;Ue++)nr(we[Ue],xt,ie,Lt)}function ir(V,xt,ie,Lt){let{opaque:Bt,transmissive:we,transparent:Ue}=V;E.setupLightsView(ie),Ft===!0&&se.setGlobalState(q.clippingPlanes,ie),Lt&&ce.viewport(X.copy(Lt)),Bt.length>0&&sr(Bt,xt,ie),we.length>0&&sr(we,xt,ie),Ue.length>0&&sr(Ue,xt,ie),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function ba(V,xt,ie,Lt){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Lt.id]===void 0){let ke=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Lt.id]=new ns(1,1,{generateMipmaps:!0,type:ke?Cs:Xi,minFilter:yr,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sn.workingColorSpace})}let we=E.state.transmissionRenderTarget[Lt.id],Ue=Lt.viewport||X;we.setSize(Ue.z*q.transmissionResolutionScale,Ue.w*q.transmissionResolutionScale);let Ee=q.getRenderTarget(),Pe=q.getActiveCubeFace(),ze=q.getActiveMipmapLevel();q.setRenderTarget(we),q.getClearColor(st),yt=q.getClearAlpha(),yt<1&&q.setClearColor(16777215,.5),q.clear(),Nt&&Q.render(ie);let on=q.toneMapping;q.toneMapping=$s;let vn=Lt.viewport;if(Lt.viewport!==void 0&&(Lt.viewport=void 0),E.setupLightsView(Lt),Ft===!0&&se.setGlobalState(q.clippingPlanes,Lt),sr(V,ie,Lt),ye.updateMultisampleRenderTarget(we),ye.updateRenderTargetMipmap(we),te.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let pn=0,Wn=xt.length;pn<Wn;pn++){let In=xt[pn],{object:Qe,geometry:Mn,material:Oe,group:Mi}=In;if(Oe.side===Gi&&Qe.layers.test(Lt.layers)){let Rn=Oe.side;Oe.side=Ei,Oe.needsUpdate=!0,rr(Qe,ie,Lt,Mn,Oe,Mi),Oe.side=Rn,Oe.needsUpdate=!0,ke=!0}}ke===!0&&(ye.updateMultisampleRenderTarget(we),ye.updateRenderTargetMipmap(we))}q.setRenderTarget(Ee,Pe,ze),q.setClearColor(st,yt),vn!==void 0&&(Lt.viewport=vn),q.toneMapping=on}function sr(V,xt,ie){let Lt=xt.isScene===!0?xt.overrideMaterial:null;for(let Bt=0,we=V.length;Bt<we;Bt++){let Ue=V[Bt],{object:Ee,geometry:Pe,group:ze}=Ue,on=Ue.material;on.allowOverride===!0&&Lt!==null&&(on=Lt),Ee.layers.test(ie.layers)&&rr(Ee,xt,ie,Pe,on,ze)}}function rr(V,xt,ie,Lt,Bt,we){N!==null&&Bt.isNodeMaterial&&N.setObject(V,Bt),V.onBeforeRender(q,xt,ie,Lt,Bt,we),V.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),Bt.onBeforeRender(q,xt,ie,Lt,V,we),Bt.transparent===!0&&Bt.side===Gi&&Bt.forceSinglePass===!1?(Bt.side=Ei,Bt.needsUpdate=!0,q.renderBufferDirect(ie,xt,Lt,Bt,V,we),Bt.side=qr,Bt.needsUpdate=!0,q.renderBufferDirect(ie,xt,Lt,Bt,V,we),Bt.side=Gi):q.renderBufferDirect(ie,xt,Lt,Bt,V,we),V.onAfterRender(q,xt,ie,Lt,Bt,we)}function Ar(V){let xt=0;for(let ie of V)ie.texture!==null&&xt++;return xt}function _s(V,xt,ie){xt.isScene!==!0&&(xt=$t);let Lt=_e.get(V),Bt=E.state.lights,we=E.state.shadowsArray,Ue=Bt.state.version,Ee=ne.getParameters(V,Bt.state,we,xt,ie,E.state.lightProbeGridArray),Pe=ne.getProgramCacheKey(Ee),ze=Lt.programs;Lt.environment=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?xt.environment:null,Lt.fog=xt.fog;let on=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap;Lt.envMap=J.get(V.envMap||Lt.environment,on),Lt.envMapRotation=Lt.environment!==null&&V.envMap===null?xt.environmentRotation:V.envMapRotation,ze===void 0&&(V.addEventListener("dispose",_n),ze=new Map,Lt.programs=ze,Lt.programVariants=new Map);let vn=ze.get(Pe);if(vn!==void 0){if(Lt.currentProgram===vn&&Lt.lightsStateVersion===Ue)return Ic(V,Ee),vn}else Ee.uniforms=ne.getUniforms(V),N!==null&&V.isNodeMaterial&&N.build(V,ie,Ee),V.onBeforeCompile(Ee,q),vn=ne.acquireProgram(Ee,Pe),ze.set(Pe,vn),Lt.uniforms=Ee.uniforms;let ke=Lt.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(ke.clippingPlanes=se.uniform),Ic(V,Ee),Lt.needsLights=je(V),Lt.lightsStateVersion=Ue,Lt.needsLights&&(ke.ambientLightColor.value=Bt.state.ambient,ke.lightProbe.value=Bt.state.probe,ke.sunLights.value=Bt.state.sun,ke.sunLightShadows.value=Bt.state.sunShadow,ke.directionalLights.value=Bt.state.directional,ke.directionalLightShadows.value=Bt.state.directionalShadow,ke.spotLights.value=Bt.state.spot,ke.spotLightShadows.value=Bt.state.spotShadow,ke.rectAreaLights.value=Bt.state.rectArea,ke.ltc_1.value=Bt.state.rectAreaLTC1,ke.ltc_2.value=Bt.state.rectAreaLTC2,ke.pointLights.value=Bt.state.point,ke.pointLightShadows.value=Bt.state.pointShadow,ke.hemisphereLights.value=Bt.state.hemi,ke.sunShadowMatrix.value=Bt.state.sunShadowMatrix,ke.sunShadowCascade.value=Bt.state.sunShadowCascade,ke.directionalShadowMatrix.value=Bt.state.directionalShadowMatrix,ke.spotLightMatrix.value=Bt.state.spotLightMatrix,ke.spotLightMap.value=Bt.state.spotLightMap,ke.pointShadowMatrix.value=Bt.state.pointShadowMatrix),Lt.numLightProbeGrids=Ar(E.state.lightProbeGridArray),Lt.currentProgram=vn,Lt.uniformsList=null,vn}function rn(V,xt,ie,Lt,Bt){let we=_e.get(V),Ue=we.currentProgram.id+","+Lt+","+Bt,Ee=we.programVariants.get(Ue);return Ee===void 0?(Ee=_s(V,xt,ie),we.programVariants.set(Ue,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=Lt,we.toneMapping=Bt),Ee}function Ao(V){if(V.uniformsList===null){let xt=V.currentProgram.getUniforms();V.uniformsList=da.seqWithValue(xt.seq,V.uniforms)}return V.uniformsList}function Ic(V,xt){let ie=_e.get(V);ie.outputColorSpace=xt.outputColorSpace,ie.batching=xt.batching,ie.batchingColor=xt.batchingColor,ie.instancing=xt.instancing,ie.instancingColor=xt.instancingColor,ie.instancingMorph=xt.instancingMorph,ie.skinning=xt.skinning,ie.morphTargets=xt.morphTargets,ie.morphNormals=xt.morphNormals,ie.morphColors=xt.morphColors,ie.morphTargetsCount=xt.morphTargetsCount,ie.numClippingPlanes=xt.numClippingPlanes,ie.numIntersection=xt.numClipIntersection,ie.vertexAlphas=xt.vertexAlphas,ie.vertexTangents=xt.vertexTangents,ie.toneMapping=xt.toneMapping}function _i(V,xt,ie,Lt,Bt){xt.isScene!==!0&&(xt=$t),ye.resetTextureUnits();let we=xt.fog,Ue=Lt.isMeshStandardMaterial||Lt.isMeshLambertMaterial||Lt.isMeshPhongMaterial?xt.environment:null,Ee=z===null?q.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Sn.workingColorSpace,Pe=Lt.isMeshStandardMaterial||Lt.isMeshLambertMaterial&&!Lt.envMap||Lt.isMeshPhongMaterial&&!Lt.envMap,ze=J.get(Lt.envMap||Ue,Pe),on=Lt.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,vn=!!ie.attributes.tangent&&(!!Lt.normalMap||Lt.anisotropy>0),ke=!!ie.morphAttributes.position,pn=!!ie.morphAttributes.normal,Wn=!!ie.morphAttributes.color,In=$s;Lt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(In=q.toneMapping);let Qe=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Mn=Qe!==void 0?Qe.length:0,Oe=_e.get(Lt),Mi=E.state.lights;if(Ft===!0&&(Vt===!0||V!==G)){let Dn=V===G&&Lt.id===C;se.setState(Lt,V,Dn)}let Rn=!1,ys=!1;Lt.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Mi.state.version||Bt.isBatchedMesh&&Oe.batching===!1||!Bt.isBatchedMesh&&Oe.batching===!0||Bt.isBatchedMesh&&Oe.batchingColor===!0&&Bt._colorsTexture===null||Bt.isBatchedMesh&&Oe.batchingColor===!1&&Bt._colorsTexture!==null||Bt.isInstancedMesh&&Oe.instancing===!1||!Bt.isInstancedMesh&&Oe.instancing===!0||Bt.isSkinnedMesh&&Oe.skinning===!1||!Bt.isSkinnedMesh&&Oe.skinning===!0||Bt.isInstancedMesh&&Oe.instancingColor===!0&&Bt.instanceColor===null||Bt.isInstancedMesh&&Oe.instancingColor===!1&&Bt.instanceColor!==null||Bt.isInstancedMesh&&Oe.instancingMorph===!0&&Bt.morphTexture===null||Bt.isInstancedMesh&&Oe.instancingMorph===!1&&Bt.morphTexture!==null||Oe.envMap!==ze||Lt.fog===!0&&Oe.fog!==we||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==se.numPlanes||Oe.numIntersection!==se.numIntersection)||Oe.vertexAlphas!==on||Oe.vertexTangents!==vn||Oe.morphTargets!==ke||Oe.morphNormals!==pn||Oe.morphColors!==Wn||Oe.morphTargetsCount!==Mn||Oe.numLightProbeGrids!==Ar(E.state.lightProbeGridArray)?Rn=!0:(Oe.outputColorSpace!==Ee||Oe.toneMapping!==In)&&(ys=!0):(Rn=!0,Oe.__version=Lt.version);let ii=Oe.currentProgram;(Rn===!0||ys===!0)&&(ii=ys===!0?rn(Lt,xt,Bt,Ee,In):_s(Lt,xt,Bt),N&&Lt.isNodeMaterial&&N.onUpdateProgram(Lt,ii,Oe));let Os=!1,Fi=!1,$i=!1,bn=ii.getUniforms(),Un=Oe.uniforms;if(ce.useProgram(ii.program)&&(Os=!0,Fi=!0,$i=!0),Lt.id!==C&&(C=Lt.id,Fi=!0),Os||G!==V){ce.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),bn.setValue(H,"projectionMatrix",V.projectionMatrix),bn.setValue(H,"viewMatrix",V.matrixWorldInverse);let Xn=bn.map.cameraPosition;Xn!==void 0&&Xn.setValue(H,Ct.setFromMatrixPosition(V.matrixWorld)),ue.logarithmicDepthBuffer&&bn.setValue(H,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(Lt.isMeshPhongMaterial||Lt.isMeshToonMaterial||Lt.isMeshLambertMaterial||Lt.isMeshBasicMaterial||Lt.isMeshStandardMaterial||Lt.isShaderMaterial)&&bn.setValue(H,"isOrthographic",V.isOrthographicCamera===!0),G!==V&&(G=V,Fi=!0,$i=!0)}if(Oe.needsLights&&(Mi.state.sunShadowMap.length>0&&bn.setValue(H,"sunShadowMap",Mi.state.sunShadowMap,ye),Mi.state.directionalShadowMap.length>0&&bn.setValue(H,"directionalShadowMap",Mi.state.directionalShadowMap,ye),Mi.state.spotShadowMap.length>0&&bn.setValue(H,"spotShadowMap",Mi.state.spotShadowMap,ye),Mi.state.pointShadowMap.length>0&&bn.setValue(H,"pointShadowMap",Mi.state.pointShadowMap,ye)),Bt.isSkinnedMesh){bn.setOptional(H,Bt,"bindMatrix"),bn.setOptional(H,Bt,"bindMatrixInverse");let Dn=Bt.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),bn.setValue(H,"boneTexture",Dn.boneTexture,ye))}Bt.isBatchedMesh&&(bn.setOptional(H,Bt,"batchingTexture"),bn.setValue(H,"batchingTexture",Bt._matricesTexture,ye),bn.setOptional(H,Bt,"batchingIdTexture"),bn.setValue(H,"batchingIdTexture",Bt._indirectTexture,ye),bn.setOptional(H,Bt,"batchingColorTexture"),Bt._colorsTexture!==null&&bn.setValue(H,"batchingColorTexture",Bt._colorsTexture,ye));let bi=ie.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&le.update(Bt,ie,ii),(Fi||Oe.receiveShadow!==Bt.receiveShadow)&&(Oe.receiveShadow=Bt.receiveShadow,bn.setValue(H,"receiveShadow",Bt.receiveShadow)),(Lt.isMeshStandardMaterial||Lt.isMeshLambertMaterial||Lt.isMeshPhongMaterial)&&Lt.envMap===null&&xt.environment!==null&&(Un.envMapIntensity.value=xt.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=T_()),Fi){if(bn.setValue(H,"toneMappingExposure",q.toneMappingExposure),Oe.needsLights&&Ci(Un,$i),we&&Lt.fog===!0&&me.refreshFogUniforms(Un,we),me.refreshMaterialUniforms(Un,Lt,Rt,bt,E.state.transmissionRenderTarget[V.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Dn=L,Xn=0;for(let Ii of E.state.lightProbeGridArray)Ii.texture!==null&&(Dn.textures[Xn]=Ii.texture,Dn.min[Xn]=Ii.boundingBox.min,Dn.max[Xn]=Ii.boundingBox.max,Dn.resolution[Xn]=Ii.resolution,Xn++);for(let Ii in Dn)Dn[Ii].length=Xn;Un.probesSH.value=Dn.textures,Un.probesMin.value=Dn.min,Un.probesMax.value=Dn.max,Un.probesResolution.value=Dn.resolution}da.upload(H,Ao(Oe),Un,ye)}if(Lt.isShaderMaterial&&Lt.uniformsNeedUpdate===!0&&(da.upload(H,Ao(Oe),Un,ye),Lt.uniformsNeedUpdate=!1),Lt.isSpriteMaterial&&bn.setValue(H,"center",Bt.center),bn.setValue(H,"modelViewMatrix",Bt.modelViewMatrix),bn.setValue(H,"normalMatrix",Bt.normalMatrix),bn.setValue(H,"modelMatrix",Bt.matrixWorld),Lt.uniformsGroups!==void 0){let Dn=Lt.uniformsGroups;for(let Xn=0,Ii=Dn.length;Xn<Ii;Xn++){let Tr=Dn[Xn];Xe.update(Tr,ii),Xe.bind(Tr,ii)}}return ii}function Ci(V,xt){V.ambientLightColor.needsUpdate=xt,V.lightProbe.needsUpdate=xt,V.sunLights.needsUpdate=xt,V.sunLightShadows.needsUpdate=xt,V.directionalLights.needsUpdate=xt,V.directionalLightShadows.needsUpdate=xt,V.pointLights.needsUpdate=xt,V.pointLightShadows.needsUpdate=xt,V.spotLights.needsUpdate=xt,V.spotLightShadows.needsUpdate=xt,V.rectAreaLights.needsUpdate=xt,V.hemisphereLights.needsUpdate=xt}function je(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(V,xt,ie){let Lt=_e.get(V);Lt.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,Lt.__autoAllocateDepthBuffer===!1&&(Lt.__useRenderToTexture=!1),_e.get(V.texture).__webglTexture=xt,_e.get(V.depthTexture).__webglTexture=Lt.__autoAllocateDepthBuffer?void 0:ie,Lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,xt){let ie=_e.get(V);ie.__webglFramebuffer=xt,ie.__useDefaultFramebuffer=xt===void 0},this.setRenderTarget=function(V,xt=0,ie=0){z=V,W=xt,O=ie;let Lt=null,Bt=!1,we=!1;if(V){let Ee=_e.get(V);if(Ee.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(H.FRAMEBUFFER,Ee.__webglFramebuffer),X.copy(V.viewport),lt.copy(V.scissor),_t=V.scissorTest,ce.viewport(X),ce.scissor(lt),ce.setScissorTest(_t),C=-1;return}else if(Ee.__webglFramebuffer===void 0)ye.setupRenderTarget(V);else if(Ee.__hasExternalTextures)ye.rebindTextures(V,_e.get(V.texture).__webglTexture,_e.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let on=V.depthTexture;if(Ee.__boundDepthTexture!==on){if(on!==null&&_e.has(on)&&(V.width!==on.image.width||V.height!==on.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(V)}}let Pe=V.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(we=!0);let ze=_e.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(ze[xt])?Lt=ze[xt][ie]:Lt=ze[xt],Bt=!0):V.samples>0&&ye.useMultisampledRTT(V)===!1?Lt=_e.get(V).__webglMultisampledFramebuffer:Array.isArray(ze)?Lt=ze[ie]:Lt=ze,X.copy(V.viewport),lt.copy(V.scissor),_t=V.scissorTest}else X.copy(Z).multiplyScalar(Rt).floor(),lt.copy(rt).multiplyScalar(Rt).floor(),_t=wt;if(ie!==0&&(Lt=k),ce.bindFramebuffer(H.FRAMEBUFFER,Lt)&&ce.drawBuffers(V,Lt),ce.viewport(X),ce.scissor(lt),ce.setScissorTest(_t),Bt){let Ee=_e.get(V.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ee.__webglTexture,ie)}else if(we){let Ee=xt;for(let Pe=0;Pe<V.textures.length;Pe++){let ze=_e.get(V.textures[Pe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Pe,ze.__webglTexture,ie,Ee)}}else if(V!==null&&ie!==0){let Ee=_e.get(V.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ee.__webglTexture,ie)}C=-1};function Sa(V){let xt=_e.get(V);return(xt.__readFormat!==V.format||xt.__readType!==V.type)&&(xt.__readFormat=V.format,xt.__readType=V.type,xt.__formatReadable=ue.textureFormatReadable(V.format),xt.__typeReadable=ue.textureTypeReadable(V.type)),xt}this.readRenderTargetPixels=function(V,xt,ie,Lt,Bt,we,Ue,Ee=0){if(!(V&&V.isWebGLRenderTarget)){an("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=_e.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){ce.bindFramebuffer(H.FRAMEBUFFER,Pe);try{let ze=V.textures[Ee],on=ze.format,vn=ze.type;V.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ee);let ke=Sa(ze);if(ke.__formatReadable===!1){an("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){an("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}xt>=0&&xt<=V.width-Lt&&ie>=0&&ie<=V.height-Bt&&H.readPixels(xt,ie,Lt,Bt,Zt.convert(on),Zt.convert(vn),we)}finally{let ze=z!==null?_e.get(z).__webglFramebuffer:null;ce.bindFramebuffer(H.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(V,xt,ie,Lt,Bt,we,Ue,Ee=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=_e.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(xt>=0&&xt<=V.width-Lt&&ie>=0&&ie<=V.height-Bt){ce.bindFramebuffer(H.FRAMEBUFFER,Pe);let ze=V.textures[Ee],on=ze.format,vn=ze.type;V.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ee);let ke=Sa(ze);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,pn),H.bufferData(H.PIXEL_PACK_BUFFER,we.byteLength,H.STREAM_READ),H.readPixels(xt,ie,Lt,Bt,Zt.convert(on),Zt.convert(vn),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Wn=z!==null?_e.get(z).__webglFramebuffer:null;ce.bindFramebuffer(H.FRAMEBUFFER,Wn);let In=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Pp(H,In,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,pn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,we),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(pn),H.deleteSync(In),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,xt=null,ie=0){let Lt=Math.pow(2,-ie),Bt=Math.floor(V.image.width*Lt),we=Math.floor(V.image.height*Lt),Ue=xt!==null?xt.x:0,Ee=xt!==null?xt.y:0;ye.setTexture2D(V,0),H.copyTexSubImage2D(H.TEXTURE_2D,ie,0,0,Ue,Ee,Bt,we),ce.unbindTexture()},this.copyTextureToTexture=function(V,xt,ie=null,Lt=null,Bt=0,we=0){let Ue,Ee,Pe,ze,on,vn,ke,pn,Wn,In=V.isCompressedTexture?V.mipmaps[we]:V.image;if(ie!==null)Ue=ie.max.x-ie.min.x,Ee=ie.max.y-ie.min.y,Pe=ie.isBox3?ie.max.z-ie.min.z:1,ze=ie.min.x,on=ie.min.y,vn=ie.isBox3?ie.min.z:0;else{let bn=Math.pow(2,-Bt);Ue=Math.floor(In.width*bn),Ee=Math.floor(In.height*bn),V.isDataArrayTexture?Pe=In.depth:V.isData3DTexture?Pe=Math.floor(In.depth*bn):Pe=1,ze=0,on=0,vn=0}Lt!==null?(ke=Lt.x,pn=Lt.y,Wn=Lt.z):(ke=0,pn=0,Wn=0);let Qe=Zt.convert(xt.format),Mn=Zt.convert(xt.type),Oe;xt.isData3DTexture?(ye.setTexture3D(xt,0),Oe=H.TEXTURE_3D):xt.isDataArrayTexture||xt.isCompressedArrayTexture?(ye.setTexture2DArray(xt,0),Oe=H.TEXTURE_2D_ARRAY):(ye.setTexture2D(xt,0),Oe=H.TEXTURE_2D),ce.activeTexture(H.TEXTURE0),ce.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,xt.flipY),ce.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,xt.premultiplyAlpha),ce.pixelStorei(H.UNPACK_ALIGNMENT,xt.unpackAlignment);let Mi=ce.getParameter(H.UNPACK_ROW_LENGTH),Rn=ce.getParameter(H.UNPACK_IMAGE_HEIGHT),ys=ce.getParameter(H.UNPACK_SKIP_PIXELS),ii=ce.getParameter(H.UNPACK_SKIP_ROWS),Os=ce.getParameter(H.UNPACK_SKIP_IMAGES);ce.pixelStorei(H.UNPACK_ROW_LENGTH,In.width),ce.pixelStorei(H.UNPACK_IMAGE_HEIGHT,In.height),ce.pixelStorei(H.UNPACK_SKIP_PIXELS,ze),ce.pixelStorei(H.UNPACK_SKIP_ROWS,on),ce.pixelStorei(H.UNPACK_SKIP_IMAGES,vn);let Fi=V.isDataArrayTexture||V.isData3DTexture,$i=xt.isDataArrayTexture||xt.isData3DTexture;if(V.isDepthTexture){let bn=_e.get(V),Un=_e.get(xt),bi=_e.get(bn.__renderTarget),Dn=_e.get(Un.__renderTarget);ce.bindFramebuffer(H.READ_FRAMEBUFFER,bi.__webglFramebuffer),ce.bindFramebuffer(H.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let Xn=0;Xn<Pe;Xn++)Fi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_e.get(V).__webglTexture,Bt,vn+Xn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_e.get(xt).__webglTexture,we,Wn+Xn)),H.blitFramebuffer(ze,on,ze+Ue,on+Ee,ke,pn,ke+Ue,pn+Ee,H.DEPTH_BUFFER_BIT,H.NEAREST);ce.bindFramebuffer(H.READ_FRAMEBUFFER,null),ce.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Bt!==0||V.isRenderTargetTexture||_e.has(V)){let bn=_e.get(V),Un=_e.get(xt);ce.bindFramebuffer(H.READ_FRAMEBUFFER,M),ce.bindFramebuffer(H.DRAW_FRAMEBUFFER,R);for(let bi=0;bi<Pe;bi++)Fi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,bn.__webglTexture,Bt,vn+bi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bn.__webglTexture,Bt),$i?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Un.__webglTexture,we,Wn+bi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Un.__webglTexture,we),Bt!==0?H.blitFramebuffer(ze,on,ze+Ue,on+Ee,ke,pn,ke+Ue,pn+Ee,H.COLOR_BUFFER_BIT,H.NEAREST):$i?H.copyTexSubImage3D(Oe,we,ke,pn,Wn+bi,ze,on,Ue,Ee):H.copyTexSubImage2D(Oe,we,ke,pn,ze,on,Ue,Ee);ce.bindFramebuffer(H.READ_FRAMEBUFFER,null),ce.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else $i?V.isDataTexture||V.isData3DTexture?H.texSubImage3D(Oe,we,ke,pn,Wn,Ue,Ee,Pe,Qe,Mn,In.data):xt.isCompressedArrayTexture?H.compressedTexSubImage3D(Oe,we,ke,pn,Wn,Ue,Ee,Pe,Qe,In.data):H.texSubImage3D(Oe,we,ke,pn,Wn,Ue,Ee,Pe,Qe,Mn,In):V.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,we,ke,pn,Ue,Ee,Qe,Mn,In.data):V.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,we,ke,pn,In.width,In.height,Qe,In.data):H.texSubImage2D(H.TEXTURE_2D,we,ke,pn,Ue,Ee,Qe,Mn,In);ce.pixelStorei(H.UNPACK_ROW_LENGTH,Mi),ce.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Rn),ce.pixelStorei(H.UNPACK_SKIP_PIXELS,ys),ce.pixelStorei(H.UNPACK_SKIP_ROWS,ii),ce.pixelStorei(H.UNPACK_SKIP_IMAGES,Os),we===0&&xt.generateMipmaps===!0&&xt.mipmapsAutoUpdate===!0&&H.generateMipmap(Oe),ce.unbindTexture()},this.initRenderTarget=function(V){_e.get(V).__webglFramebuffer===void 0&&ye.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?ye.setTextureCube(V,0):V.isData3DTexture?ye.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?ye.setTexture2DArray(V,0):ye.setTexture2D(V,0),ce.unbindTexture()},this.resetState=function(){W=0,O=0,z=null,ce.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ps}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Sn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Sn._getUnpackColorSpace()}};var Je=(n,t=0,e=1)=>n<t?t:n>e?e:n,Pt=(n,t,e)=>n+(t-n)*e,xn=(n,t,e)=>{let i=Je((e-n)/(t-n));return i*i*(3-2*i)},Ke=(n,t=0)=>{let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Wh=n=>{let t=n|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},wr=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return Pt(Pt(Ke(e,i),Ke(e+1,i),o),Pt(Ke(e,i+1),Ke(e+1,i+1),o),a)},vo=(n,t)=>wr(n,t)*.6+wr(n*2.3+7,t*2.3+3)*.28+wr(n*5.1,t*5.1+9)*.12,Mo=n=>120*Math.sin(n/1150)+42*Math.sin(n/340+1),_a=n=>120/1150*Math.cos(n/1150)+42/340*Math.cos(n/340+1),bo=(n,t)=>{let e=r=>Math.hypot(1,_a(r)),i=e(n),s=n+t;for(let r=0;r<3;r++){let o=e(s);s+=(t-(s-n)/6*(i+4*e((n+s)/2)+o))/o}return s},g0=new Map,y=n=>{let t=g0.get(n);if(!t){let e=new $e(n);t=[e.r,e.g,e.b],g0.set(n,t)}return t},nt=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],ni=(n,t,e)=>[Pt(n[0],t[0],e),Pt(n[1],t[1],e),Pt(n[2],t[2],e)],re=(n,t,e,i)=>[n.x+n.rx*t-n.rz*i,n.y+e,n.z+n.rz*t+n.rx*i],ft={x:0,y:0,z:0,rx:1,rz:0},Ne=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,i,s,r){if(!r){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=i[0]-t[0],h=i[1]-t[1],p=i[2]-t[2],f=a*p-l*h,u=l*c-o*p,d=o*h-a*c,x=Math.hypot(f,u,d)||1;r=[f/x,u/x,d/x]}this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],i[0],i[1],i[2]);for(let o=0;o<3;o++)this.n.push(r[0],r[1],r[2]),this.c.push(s[0],s[1],s[2])}quad(t,e,i,s,r,o){this.tri(t,e,i,r,o),this.tri(t,i,s,r,o)}squad(t,e,i,s,r,o,a,l,c){let h=[t,e,i,t,i,s],p=[r,o,a,r,a,l];for(let f=0;f<6;f++)this.p.push(...h[f]),this.n.push(...p[f]),this.c.push(...c)}up(t,e,i,s,r){(e[2]-t[2])*(i[0]-t[0])-(e[0]-t[0])*(i[2]-t[2])<0?this.quad(s,i,e,t,r):this.quad(t,e,i,s,r)}box(t,e,i,s,r,o,a,l,c){let h=(F,L,U)=>re(t,F,L,U),p=h(e,s,a),f=h(i,s,a),u=h(i,r,a),d=h(e,r,a),x=h(e,s,o),m=h(i,s,o),g=h(i,r,o),A=h(e,r,o);this.quad(p,f,u,d,l),this.quad(m,x,A,g,l),this.quad(f,m,g,u,l),this.quad(x,p,d,A,l),this.quad(d,u,g,A,c||l)}gable(t,e,i,s,r,o,a,l,c){let h=(A,F,L)=>re(t,A,F,L),p=(e+i)/2,f=h(e,s,a),u=h(i,s,a),d=h(p,s+r,a),x=h(e,s,o),m=h(i,s,o),g=h(p,s+r,o);this.quad(u,m,g,d,l),this.quad(x,f,d,g,l),this.tri(f,u,d,c),this.tri(m,x,g,c)}geo(){let t=new Yn;return t.setAttribute("position",new hn(this.p,3)),t.setAttribute("normal",new hn(this.n,3)),t.setAttribute("color",new hn(this.c,3)),t}get empty(){return!this.p.length}},Ns={city:{r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:["#7f8a64","#8a8871","#767f5e","#94907c"],lf:["#4f7d3a","#3f6d35","#5f8a44"],ex:[["temple",.12]]},plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:["#86a24c","#a7ad55","#6f9443","#c2b066","#7c9a48"],lf:["#4d8039","#3d6f33","#6a9447"],ex:[["cow",1.6],["temple",.12]]},deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:["#a39a5c","#b39c62","#8d9350","#a98a58","#94985a"],lf:["#5f8240","#73904a","#4f7338"],ex:[["turbine",.22],["rock",3],["cow",.6]]},hills:{r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:["#4f7d3c","#5d8a43","#467236","#6b8f4a","#58803f"],lf:["#2f6630","#3d7636","#4f8a3e","#2a5a2d"],ex:[["rock",4]]},coast:{r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:["#6f9a4a","#84a655","#5f8c42","#9aa862"],lf:["#3f7d3a","#569145","#357034"]},desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:["#d3b27a","#c9a66c","#dcbd88","#c59f65"],lf:["#8a8a48","#77803f"],ex:[["camel",1.2],["rock",1]]},south:{r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:["#6da045","#86b04e","#5d9040","#9bb45a","#6aa7a6"],lf:["#3f8038","#2f6e31","#579444"],ex:[["gopuram",.14],["cow",.8]]},east:{r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:["#4e7a38","#5a843f","#436d33","#658c46"],lf:["#2d6630","#387234","#4b8540","#25562a"]},kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:["#6e8e5a","#7fa05e","#5f8250","#9ab070","#6c8c50"],lf:["#2f5a3e","#3a6a44","#c8642e","#5e8a3e"],ex:[["rock",4]]},punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:["#e0c244","#e8cc4c","#7faf4a","#8fb855","#b8a060"],lf:["#4f7a3a","#5e8a3e","#6a9447"],ex:[["dome",.14],["cow",1.6,"#2c2b2e"]]},kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:["#4e9a4a","#5fae54","#3e8a44","#6bb05c"],lf:["#2f6e36","#3a7d3c","#5ea04a"],ex:[["church",.1],["temple",.08]]},creek:{r:0,l:1,far:30,lag:1,sea:0,tr:20,palm:.25,hs:.6,tw:1.2,fld:0,g:["#7e9468","#90997a","#6e8a5e","#a3a283"],lf:["#3f6e42","#4d7c48","#356238"],ex:[["mangrove",26],["salt",2.2],["flamingo",2.4],["pylon",.5]]},bhorghat:{r:120,l:-40,far:230,mt:330,tc:.85,sea:0,tr:200,palm:.02,hs:.3,tw:0,fld:0,wf:.6,rk:1,g:["#3f7a3c","#4c8a40","#357038","#5a9448","#468038"],lf:["#2a6230","#357236","#478a3c","#245628"],ex:[["rock",6,"#4a4e4c"],["banana",.8]]},maval:{r:24,l:3,far:130,mt:170,tc:.9,sea:0,lag:.9,tr:46,palm:.05,hs:1.8,tw:0,fld:.95,g:["#6cb848","#86cc5c","#5aa844","#9ad468","#78c070"],lf:["#3e7e38","#4f8f42","#356f30"],ex:[["buffalo",1.6],["banana",.8],["temple",.1],["paddy",3]]},fort:{r:34,l:14,far:90,mt:240,tc:1,sea:0,tr:34,palm:.02,hs:1.2,tw:0,fld:.35,g:["#a29e5c","#8f9850","#b3a468","#7f9048","#97935a"],lf:["#6a7e40","#5f7a3a","#7a8c4a"],ex:[["fort",.42],["rock",6,"#5c584e"],["sheep",.6],["cow",.5]]},cane:{r:3,l:2.5,far:24,sea:0,tr:24,palm:.1,hs:2,tw:0,fld:1,g:["#78ae44","#8cbc52","#689c3a","#9cc65e","#a08a5a"],lf:["#4d8039","#5f9040","#3f7434"],ex:[["cane",11],["mill",.1],["cow",1.2],["banana",1],["bullock",.4]]},vine:{r:14,l:8,far:50,mt:110,tc:.95,sea:0,tr:20,palm:.04,hs:1.5,tw:0,fld:.8,g:["#a4a65c","#8ca04e","#b49a62","#7c9448"],lf:["#5a8238","#4f7a34","#6c9444"],ex:[["vine",13],["onionshed",.5],["rock",1]]},onion:{r:7,l:6,far:34,mt:40,tc:.8,sea:0,tr:14,palm:0,hs:1.5,tw:0,fld:.9,g:["#b48e5a","#c2a06c","#8f9c50","#a5845a","#7c944c"],lf:["#75843f","#68803a","#86904c"],ex:[["turbine",.45],["onionshed",.7],["sheep",1.3],["onionrow",6],["rock",2]]},jambha:{r:16,l:20,far:60,sea:0,tr:58,palm:.38,hs:1.8,tw:0,fld:.2,g:["#b5623a","#a85632","#c0744a","#8c8a48","#9c5230"],lf:["#2f6a36","#3f7c3c","#4f8c42"],ex:[["rock",7,"#7c4028"],["laterite",2.2],["temple",.12]]},cotton:{r:2.5,l:2,far:14,sea:0,tr:20,palm:.03,hs:1.4,tw:0,fld:1,g:["#5e5142","#6c5c4a","#7c8a4a","#54483a","#8a9452"],lf:["#5f8240","#6f8f48","#4f7438"],ex:[["cotton",12],["banana",1.2],["cow",1],["bullock",.6]]},works:{r:3,l:2,far:30,mt:40,tc:.8,sea:0,tr:24,palm:.06,hs:1.5,tw:2.2,fld:0,g:["#8f907a","#9c9a86","#7f8a68","#a5a08e"],lf:["#4f7d3a","#5f8a44","#43703a"],ex:[["factory",2.6],["wtank",.6],["pylon",.5]]},beach:{r:0,l:14,far:50,sea:1,tr:40,palm:.95,hs:1.2,tw:0,fld:0,g:["#e2cf9c","#d8c48c","#a8b066","#e6d6a8"],lf:["#3f8a3a","#569145","#357034"],ex:[["fboat",2.6],["seafort",.1],["trawler",.5]]},estuary:{r:0,l:0,far:40,sea:1,lag:1,est:1,tr:0,palm:.5,hs:0,tw:0,fld:0,g:["#7e9468","#8c9a72"],lf:["#3f6e42"],ex:[["trawler",1.6],["seafort",.04]]},mango:{r:14,l:18,far:70,sea:0,tr:20,palm:.25,hs:1.4,tw:0,fld:.2,g:["#a8663c","#8c9a48","#b4724a","#7e9040"],lf:["#2f6a36","#3a7438","#4a8240"],ex:[["mangorow",6],["laterite",1.4],["crates",1],["rock",2,"#7c4028"]]},tirth:{r:3,l:3,far:30,sea:0,lag:1,tr:26,palm:.1,hs:5,tw:0,fld:.2,g:["#98a060","#a8a46c","#8a9654","#b0a67a"],lf:["#3f7a36","#4f8a3e","#5f8a44"],ex:[["ghats",1.7],["temple",1.4],["deepmala",.9]]},caves:{r:26,l:16,far:70,mt:190,tc:1,sea:0,tr:26,palm:.02,hs:.7,tw:0,fld:.2,g:["#a09a5e","#8e944e","#b0a068","#7e8a48"],lf:["#6a7e40","#5f7a3a","#4f7a3a"],ex:[["cave",.6],["rock",7,"#57534a"],["sheep",.4]]},straw:{r:34,l:26,far:130,mt:170,tc:.7,sea:0,tr:60,pop:.45,palm:0,hs:1.4,tw:0,fld:.5,rk:1,g:["#7ea84a","#8a6a44","#8eb458","#6a9440"],lf:["#3f7438","#4e8444","#356a34"],ex:[["strawrow",7],["poly",1.4],["stall",.9],["rock",1,"#57534a"]]},kaas:{r:10,l:2,vl:1,far:120,mt:240,tc:1,sea:0,tr:4,palm:0,hs:.1,tw:0,fld:0,rk:1,g:["#8e9c56","#a09a5a","#7e9450"],lf:["#5f7a3a","#6a7e40"],ex:[["flowers",12],["rock",9,"#4e4a46"],["cow",.4]]},raja:{r:24,l:14,far:70,mt:150,tc:1,sea:0,tr:24,palm:.05,hs:2.4,tw:0,fld:.45,g:["#a2a45e","#8a9a50","#b0a266","#7c9248"],lf:["#4f7a36","#5f8a44","#456f34"],ex:[["wada",.8],["buruj",1],["deepmala",.5],["fort",.5],["temple",.4]]},rajwada:{r:22,l:4,far:60,mt:60,tc:.4,sea:0,lag:1,tr:9,palm:.2,hs:2,tw:0,fld:0,g:["#d6b684","#c8a872","#dcbe90","#bfa068"],lf:["#8a8e4c","#75803f"],ex:[["lakepalace",.3],["palace",.35],["chhatri",1.4],["camel",1.2],["rock",2,"#a88660"]]},tiger:{r:22,l:14,far:90,sea:0,tr:170,palm:.02,hs:.05,tw:0,fld:0,g:["#8e9246","#a49a50","#7a8a40","#b0a058"],lf:["#3e6a32","#4f7a38","#6a8a40","#35602e"],ex:[["bamboo",5],["chital",1],["tigers",.35],["safari",.5],["rock",3,"#6a6456"]]},chai:{r:78,l:-14,far:170,mt:230,sea:0,tr:26,pop:.35,palm:0,hs:.6,tw:0,fld:0,g:["#5fa848","#4f9a3e","#6cb850","#458e3a"],lf:["#3a7a3a","#4a8a44","#7ea47a"],ex:[["tearow",24],["teafac",.16],["rock",1]]},shola:{r:58,l:22,far:160,mt:190,sea:0,tr:8,palm:0,hs:.1,tw:0,fld:0,g:["#a8b45a","#98ac50","#b8c268","#8ea04a"],lf:["#2c5a34","#36683a"],ex:[["sholawood",5],["toda",.4],["buffalo",.8],["rock",2,"#8a8878"]]},darj:{r:95,l:-60,far:330,mt:620,sn:330,sea:0,tr:80,pine:.65,palm:0,hs:1.2,tw:0,fld:0,g:["#4f8e48","#5c9e4c","#457f42","#64a854"],lf:["#2c5a3c","#386a44","#4f8a4a"],ex:[["tearow",13],["flags",.7],["rock",2]]},deodar:{r:88,l:-30,far:270,mt:420,sn:300,sea:0,tr:190,pine:.93,palm:0,hs:.1,tw:0,fld:0,g:["#5e8a52","#6a9858","#4f7e4a","#86a060"],lf:["#28543a","#326444","#5a8a4a"],ex:[["hutk",1.6],["rock",5,"#8a8c88"]]},garhwal:{r:125,l:4,far:330,mt:520,sn:430,lag:1,sea:0,tr:56,pine:.55,palm:0,hs:.4,tw:0,fld:0,g:["#8a9458","#9aa05a","#7a8a50","#a8985e"],lf:["#4a6e46","#5a7e4a","#7a9450"],ex:[["terrace",4],["hutk",.8],["temple",.25],["rock",8,"#8e887a"]]},aravli:{r:42,l:18,far:80,mt:150,tc:.15,sea:0,tr:15,palm:0,hs:.8,tw:0,fld:.1,g:["#b89a6a","#a8906a","#c4a878","#9c8458"],lf:["#7e8646","#8a8e4c","#6e7a40"],ex:[["rock",13,"#a07c5c"],["fort",.22],["chhatri",.25],["camel",.6],["sheep",.6]]},satpura:{r:52,l:24,far:120,mt:260,tc:1,sea:0,tr:125,palm:.02,hs:.3,tw:0,fld:.1,wf:.12,g:["#8e8440","#a4683c","#7e8a40","#b05e40"],lf:["#5e7a34","#7e8a3a","#4f6e30"],ex:[["rock",12,"#b05e40"],["bamboo",2.6],["chital",.4]]},araku:{r:80,l:-18,far:165,mt:220,sea:0,tr:90,palm:.05,hs:.8,tw:0,fld:.25,wf:.1,g:["#6e9a44","#8a6a3e","#7eaa4c","#a8643e"],lf:["#3e7038","#4e8044","#5e9048"],ex:[["niger",6],["banana",2],["cow",1],["rock",2]]},hampi:{r:12,l:9,far:40,mt:40,sea:0,tr:16,palm:.55,hs:1,tw:0,fld:.7,g:["#a8a052","#7eb04c","#b8925e","#8aa04a"],lf:["#3f7a3a","#5a8a40","#6e8040"],ex:[["boulders",9],["mandapa",.4],["banana",4],["cow",.6],["bullock",.3]]},khasi:{r:26,l:3,vl:1,far:170,mt:230,tc:.95,wf:.6,sea:0,tr:75,pine:.45,palm:0,hs:.6,tw:0,fld:0,g:["#58a04c","#68b054","#4c9444","#7cc062"],lf:["#2f6640","#35703a","#4a8a48"],ex:[["monolith",.8],["rock",5,"#6e746e"]]},cape:{r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:["#c9b48a","#b8a478","#a8966a","#9aa066"],lf:["#3f7a3a","#4f8a44"],ex:[["rock",7]]}},C0={rcity:"city",rplains:"plains",rdeccan:"deccan",rcoast:"coast",rghat:"hills",rdesert:"desert",rsouth:"south",rtemple:"deccan",rnarmada:"plains",rforest:"east",rkerala:"kerala",rkashmir:"kashmir",rcreek:"creek",rbhorghat:"bhorghat",rmaval:"maval",rfort:"fort",rcane:"cane",rvine:"vine",ronion:"onion",rjambha:"jambha",rcotton:"cotton",rworks:"works",rbeach:"beach",restuary:"estuary",rmango:"mango",rtirth:"tirth",rcaves:"caves",rstraw:"straw",rkaas:"kaas",rraja:"raja",rrajwada:"rajwada",rtiger:"tiger"},E_=(n,t)=>({...Ns[n],ex:[],...t}),ai=(n,t,...e)=>{for(let i of e)Ns[i]=E_(n,t)};ai("city",{},"wcity","mumbai");ai("coast",{hs:1.2},"ocean","subsea");Ns.ocean.oc=1;ai("kashmir",{pop:0,g:["#6e9a50","#7ea44e","#8eb45e","#6e9a48"],lf:["#2f5a3a","#3a6a3e","#4f8a3e"],ex:[["rock",3],["church",.06]]},"alpine");ai("kashmir",{pine:.35,pop:.1,tr:40,hs:.4,g:["#6e7a62","#7e8a6a","#8e967a","#a49e88"],ex:[["rock",8]]},"mount","pass");ai("kashmir",{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:["#b8a47a","#c2ae82","#a8986e","#b4a276"],ex:[["rock",8]]},"plateau","leh","lahaul","barren");ai("desert",{r:14,l:14,far:30,g:["#f0f4f8","#e6eef6","#dce8f2","#eef4fa"],tr:0,hs:0,ex:[["rock",1.5,"#c9dbe8"]]},"polar");ai("desert",{r:26,l:22,far:60,g:["#e2b474","#e8be80","#deb070","#d8a866"],tr:2,hs:0,ex:[["camel",1.4]]},"dunes");ai("desert",{ex:[["camel",1.4]]},"jodhpur");ai("desert",{palm:.8,tr:10,tw:1.5,g:["#e0c894","#e6d0a0","#dcc490","#d2b884"]},"gulf");ai("desert",{mt:150,tc:1,tr:5,g:["#c88a5a","#d2966a","#dca676","#bc7e52"],ex:[["rock",5]]},"mesa");ai("desert",{tr:12,g:["#c0663a","#c8703e","#d2804a","#a85834"],ex:[["rock",3]]},"outback");ai("desert",{tr:14,g:["#c8b46a","#d2be72","#c4b066","#dcc880"],lf:["#7f8a42","#6f7f3a"]},"savanna");ai("desert",{g:["#c8946a","#d2a070","#dcac7c","#bc8a5e"],tr:8},"kalahari");ai("south",{palm:.85,fld:.9,g:["#8fb458","#a8c46a","#7ea04a","#c9b07a"]},"nile");ai("south",{palm:.3,g:["#6da045","#7cc453","#6ab0b8","#8fd068"]},"paddy");ai("plains",{palm:0,ex:[["church",.1],["cow",1.6]],g:["#8eb45e","#a8c46a","#d8cc68","#7ea44e"]},"euro");ai("plains",{palm:0,tr:8,g:["#e2c860","#d8bc56","#8eb45e","#c8b05e"],ex:[["cow",1.6]]},"prairie");ai("plains",{palm:0,tr:4,hs:.5,fld:0,g:["#9aa460","#a8b06a","#b8b878","#98a05e"],ex:[["cow",1]]},"steppe");ai("coast",{palm:.15,g:["#a8a46a","#b8b47a","#c8bc86","#9a9a62"],lf:["#5f7a42","#4f6a3a"]},"med");ai("east",{palm:.35,tr:200,g:["#2e6a36","#3e8a3e","#2e7a34","#4e9a44"]},"jungle");ai("east",{pine:.85,palm:0,tr:170,g:["#4e6e50","#5e7e5a","#6e8a64","#4e6e4e"]},"taiga");var Gu={mum:{g:["#8a8a72","#7f8668","#94907c"]},sub:{tw:6},pun:{hs:2},del:{tr:26,g:["#a09470","#8f8c66","#b0a27c"]},jai:{r:7,l:5,mt:120,far:40,tr:9,g:["#c8a47e","#b89670","#d0b088"]},kol:{tr:26,palm:.3,lag:0},blr:{tr:40,lf:["#3f7a3a","#4e9048","#a878c8"],tw:3},che:{palm:.75,tr:28},hyd:{r:8,l:7,tr:20,ex:[["boulders",2.2],["temple",.06]]},baz:{tr:26,hs:4}};for(let n in Gu)Ns["ct"+n]={...Ns.city,tw:0,hs:0,tr:18,cty:1,ct:n,...Gu[n]};Ns.city.cty=1;for(let n of["chai","shola","darj","deodar","garhwal","aravli","satpura","araku","hampi","khasi",...Object.keys(Gu).map(t=>"ct"+t)])C0["r"+n]=n;for(let n in Ns)for(let t of["cty","vl","rk","est","oc","mt","tc","lag","pine","pop","wf"])Ns[n][t]=Ns[n][t]||0;var R_=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900];{let n="lights_fragment_begin",t="vDirectionalShadowCoord[ i ] ) : 1.0;";if(!un[n].includes(t))throw new Error("v71 shadow join");un[n]=un[n].replace(t,t+`
		#if ( UNROLLED_LOOP_INDEX == 0 ) && ( NUM_DIR_LIGHT_SHADOWS > 1 )
		if ( receiveShadow ) { vec2 q71 = abs( vDirectionalShadowCoord[ 0 ].xy / vDirectionalShadowCoord[ 0 ].w - .5 ) * 2.; float w71 = smoothstep( .84, .97, max( q71.x, q71.y ) );
			if ( w71 > 0. ) directLight.color *= mix( 1., getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowIntensity, directionalLightShadows[ 1 ].shadowBias, directionalLightShadows[ 1 ].shadowRadius, vDirectionalShadowCoord[ 1 ] ), w71 ); }
		#endif`)}var zn=120,jn=8,as=23,Vn=3.5,jr=6.4,ui=null,wo=.7,Uu=1.6,gi=.5,Ec=n=>n<.1?Pt(1.4,Uu,n/.1):n<.76?Uu:Uu*Math.pow(Math.max(0,1-Math.pow((n-.76)/.24,2.5)),1/2.1),x0=n=>{let t=n.length,e=[],i=[],s=[];for(let r=0;r<t-1;r++)e.push(n[r+1][0]-n[r][0]),i.push((n[r+1][1]-n[r][1])/e[r]);for(let r=0;r<t;r++)s.push(r===0?i[0]:r===t-1?i[t-2]:i[r-1]*i[r]<=0?0:2*i[r-1]*i[r]/(i[r-1]+i[r]));return r=>{let o=0;for(;o<t-2&&n[o+1][0]<r;)o++;let a=Je((r-n[o][0])/e[o]),l=a*a,c=l*a;return n[o][1]*(2*c-3*l+1)+e[o]*s[o]*(c-2*l+a)+n[o+1][1]*(3*l-2*c)+e[o]*s[o+1]*(c-l)}},Qs=[[0,1],[.4,.985],[.7,.9],[.88,.74],[.97,.56],[1,.42]],Zr=[[0,1],[.3,.985],[.55,.9],[.75,.76],[.9,.58],[.98,.43],[1,.36]],C_={duck:{L:8.5,top:[[0,1],[.25,.965],[.5,.83],[.7,.65],[.85,.5],[.95,.4],[1,.31]],wid:Zr},arrow:{L:9.5,top:[[0,1],[.25,.95],[.5,.8],[.75,.58],[.93,.4],[1,.3]],wid:Zr},bullet:{L:5,top:[[0,1],[.3,.975],[.6,.87],[.8,.72],[.93,.55],[1,.38]],wid:Qs},swan:{L:10.2,top:[[0,1],[.18,.96],[.36,.8],[.52,.6],[.68,.46],[.85,.37],[.96,.31],[1,.28]],wid:Zr},beak:{L:9,top:[[0,1],[.12,1.02],[.3,.97],[.48,.82],[.63,.63],[.8,.49],[.93,.4],[1,.3]],wid:Zr},wedge:{L:6.5,top:[[0,1],[.3,.9],[.65,.69],[.85,.53],[.95,.43],[1,.32]],wid:Qs},needle:{L:10.5,top:[[0,1],[.25,.95],[.5,.81],[.72,.63],[.9,.46],[1,.33]],wid:Zr},shovel:{L:8,top:[[0,1],[.15,.98],[.32,.86],[.48,.66],[.62,.54],[.85,.44],[.96,.36],[1,.29]],wid:Zr},orca:{L:7,top:[[0,1],[.25,1],[.55,.9],[.78,.7],[.92,.5],[1,.34]],wid:Qs},vb:{L:5.466,top:[[0,1],[.12,.99],[.26,.935],[.386,.86],[.55,.71],[.71,.534],[.8,.485],[.91,.41],[.97,.34],[1,.27]],wid:[[0,1],[.4,.975],[.6,.9],[.75,.78],[.9,.63],[1,.5]]},blunt:{L:4.2,top:[[0,1],[.4,.98],[.7,.86],[.88,.7],[.97,.55],[1,.44]],wid:Qs},slope:{L:5,top:[[0,1],[.3,.88],[.65,.68],[.9,.52],[1,.38]],wid:Qs},dome:{L:5.4,top:[[0,1],[.35,.98],[.65,.84],[.85,.64],[.95,.5],[1,.38]],wid:Qs},box:{L:2.6,top:[[0,1],[.5,.97],[.8,.86],[.94,.7],[1,.52]],wid:[[0,1],[.5,.985],[.8,.93],[.95,.8],[1,.62]]},chin:{L:4.4,top:[[0,1],[.25,.97],[.5,.8],[.72,.56],[.92,.44],[1,.34]],wid:Qs},aero:{L:6.6,top:[[0,1],[.3,.97],[.6,.82],[.82,.62],[.95,.45],[1,.34]],wid:Zr},prow:{L:5,top:[[0,1],[.3,.93],[.6,.74],[.85,.5],[1,.34]],wid:Zr},visor:{L:3.4,top:[[0,1],[.45,.985],[.72,.88],[.9,.7],[.98,.54],[1,.44]],wid:Qs},step:{L:5.8,top:[[0,1],[.15,.98],[.34,.82],[.5,.64],[.75,.55],[.92,.46],[1,.36]],wid:Qs},arc:{L:6,top:[[0,1],[.35,.95],[.65,.77],[.88,.54],[1,.35]],wid:Qs}};function I_(n,t,e){let i=C_[n];if(as=t?25:23,Vn=e?4.2:3.5,jr=i?i.L:6.4,ui=null,!i)return;let s=x0(i.top),r=x0(i.wid),o=a=>{for(let l=0;l<1;l+=.005)if(s(l)<a)return Math.asin(l)*2/Math.PI;return .8};ui={top:s,wid:r,ls:Je(jr/5.2,1,1.75),w:[Math.max(.1,o(.965)-.02),Math.min(.8,o(jr<4.5?.78:.7))]}}var Ri=(n,t)=>{let e=n<=1?n:2-n,i=n<=1?1:-1,s=t*t,r=ui?Math.sin(t*Math.PI/2):0,o=Vn*(ui?ui.top(r):Math.pow(1-Math.pow(t*.93,2.35),.53)),a=.16*s*s;return[i*Ec(e)*(ui?ui.wid(r):Math.pow(1-Math.pow(t*.94,2.9),.42)),gi+a+e*(o-a)]};function Yh(n){let t=n.g.map(([i,s])=>[i,y(s)]),e=(n.bands||[]).map(([i,s,r])=>[i,i+s,y(r)]);return i=>{for(let a of e)if(i>=a[0]&&i<a[1])return a[2];let s=0;for(;s<t.length-1&&t[s+1][0]<=i;)s++;let r=t[s],o=t[Math.min(s+1,t.length-1)];return ni(r[1],o[1],o[0]>r[0]?Je((i-r[0])/(o[0]-r[0])):0)}}function Oh(n,t){let e=[0,.05,.1,Vu,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(let[i]of n.g)e.push(1-i);for(let[i,s]of n.bands||[])e.push(1-i,1-i-s);if(t){e.push(.2,.5);for(let i=1;i<24;i++)e.push(i/24);for(let i=0;i<34;i++)e.push(.7+i*.0088)}return e.filter(i=>i>=0&&i<=1).sort((i,s)=>i-s).filter((i,s,r)=>!s||i-r[s-1]>.004)}function On(n,t,e,i,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,p=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),d=Math.sin(p),x=Math.cos(p),m=i+f*r,g=s+u*r,A=i+d*r,F=s+x*r;n.squad([t,m,g],[e,m,g],[e,A,F],[t,A,F],[0,f,u],[0,f,u],[0,d,x],[0,d,x],a),l&&(n.tri([e,i,s],[e,A,F],[e,m,g],l),n.tri([t,i,s],[t,m,g],[t,A,F],l))}}function Zn(n,t,e,i,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,p=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),d=Math.sin(p),x=Math.cos(p),m=t+u*r,g=e+f*r,A=t+x*r,F=e+d*r;n.squad([m,i,g],[m,s,g],[A,s,F],[A,i,F],[u,0,f],[u,0,f],[x,0,d],[x,0,d],a),n.tri([t,s,e],[A,s,F],[m,s,g],l)}}function tr(n,t,e,i,s){let r=(a,l)=>[a,l[1],l[0]],o=0;for(let a=0;a<4;a++){let l=i[a],c=i[(a+1)%4];o+=l[0]*c[1]-c[0]*l[1]}o>0&&(i=[...i].reverse()),n.quad(...i.map(a=>r(e,a)),s),n.quad(...[...i].reverse().map(a=>r(t,a)),s);for(let a=0;a<4;a++){let l=i[a],c=i[(a+1)%4];n.quad(r(t,l),r(t,c),r(e,c),r(e,l),s)}}var er=.46,Ls=1.3,Vu=.16;function P_(n){let t=new Ne,e=y("#a9b1bb"),i=y("#5d6672"),s=y("#14181d"),r=y("#8b949f");if(On(t,-.8,.8,0,0,.085,8,i,null),n>20)for(let o of[-.42,.3])On(t,o,o+.12,0,0,.3,n,r,y("#777f8a"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];On(t,...a(.765,.8),0,0,er+.032,n,e),On(t,...a(.8,.93),0,0,er,n,e,e),On(t,...a(.93,.938),0,0,er*.83,n,i);for(let l=0;l<6;l++){let c=l/6*6.2832;On(t,...a(.938,.946),Math.sin(c)*.255,Math.cos(c)*.255,.062,n>20?8:5,s)}On(t,...a(.938,.975),0,0,.15,n>20?12:6,r)}return t}function L_(n){let t=new Ne,e=y("#4b5461"),i=y("#7a8491"),s=y("#1b2026"),r=y("#c9962e"),o=n?14:6;for(let a of[1,-1]){let l=(h,p)=>a>0?[h,p]:[-p,-h],c=(h,p,f,u)=>tr(t,...l(h,p),f,u);c(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],e);for(let h of[1,-1]){let p=f=>f.map(u=>[u[0]*h,u[1]]);c(1.04,1.17,p([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),e),c(1.04,1.17,p([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),e),c(1.06,1.15,p([[.5,.46],[.5,.56],[Ls,.53],[Ls,.4]]),i),On(t,...l(.99,1.17),er,h*Ls,.145,o,e,i),On(t,...l(1.17,1.2),er,h*Ls,.085,o,i,s);for(let f=0;f<(n?4:2);f++)Zn(t,a*1.1,h*Ls,.6+f*.05,.63+f*.05,.095,o,f%2?i:r);t.box(ft,...l(.7,1),.86,.98,h*1.74-.05,h*1.74+.05,e),n&&t.box(ft,...l(.8,.9),.08,.5,h*1.86-.025,h*1.86+.025,s)}for(let h=0;h<4;h++)Zn(t,a*1.02,0,.64+h*.09,.715+h*.09,h%2?.24:.27,o,s);On(t,...l(1.17,1.2),.54,-.42,.05,8,i),t.box(ft,...l(1.18,1.25),.6,.66,-.95,.25,r),t.box(ft,...l(1.17,1.23),.58,.68,.25,.75,i)}t.box(ft,-1.04,1.04,.46,.7,-.28,.28,e);for(let a of[1,-1])t.box(ft,-.62,.28,.28,.66,a*.72-.24,a*.72+.24,s),t.box(ft,.3,.66,.4,.66,a*.86-.12,a*.86+.12,i);return t}function _0(n,t,e){let i=new Ne,s=new Ne,r=new Ne,o=new Ne,a=new Ne,l=new Ne,c=new Ne,h=new Ne,p=[],f=[],u=[],d=n.vb?()=>[1,1,1]:Yh(n),x=-as/2,m=as/2,g=t?x+jr:x,A=Oh(n,!1),F=.2,L=y("#b9bfc8"),U=y("#12181f"),E=y("#0b1016"),b=y("#59616b"),w=it=>it>.93&&!n.rf?ni(d(1-it),L,.55):d(1-it),$=A.reduce((it,Ut)=>Math.abs(Ut-Vu)<Math.abs(it-Vu)?Ut:it,9),q=gi+$*Vn,B=[t?g+2.45:x+4,m-4],N=B.map(it=>[it-2.02,it+2.02]),k=it=>g-jr*Math.sin(it*Math.PI/2),M=it=>[...it,...it.slice(0,-1).reverse().map(Ut=>2-Ut)],R=(it,Ut)=>{let Ft=Ri(Je(it-.004,0,2),Ut),Vt=Ri(Je(it+.004,0,2),Ut),kt=Vt[1]-Ft[1],Ct=Ft[0]-Vt[0],Xt=0,$t=Math.hypot(kt,Ct)||1;if(kt/=$t,Ct/=$t,Ut>0){let Mt=Math.min(1,Ut+.02),H=Math.max(0,Ut-.02),zt=Ri(it,Mt),te=Ri(it,H),ue=k(Mt)-k(H)||-.01;Xt=-(kt*(zt[0]-te[0])+Ct*(zt[1]-te[1]))/ue}let Nt=Math.hypot(kt,Ct,Xt)||1;return[kt/Nt,Ct/Nt,Xt/Nt]};{let it=M(A),Ut=t?g:x+F,Ft=m-F;for(let Ct=0;Ct<it.length-1;Ct++){let Xt=Ri(it[Ct],0),$t=Ri(it[Ct+1],0),Nt=(it[Ct]+it[Ct+1])/2,Mt=Nt<=1?Nt:2-Nt,H=R(it[Ct],0),zt=R(it[Ct+1],0);for(let[te,ue]of Mt<$?[[Ut,N[0][0]],[N[0][1],N[1][0]],[N[1][1],Ft]]:[[Ut,Ft]])ue>te&&i.squad([Xt[0],Xt[1],te],[$t[0],$t[1],te],[$t[0],$t[1],ue],[Xt[0],Xt[1],ue],H,zt,zt,H,w(Mt))}let Vt=(Ct,Xt,$t,Nt,Mt)=>{let H=e?5:3,zt=Te=>{let _e=Te/H*Math.PI/2,ye=1-Math.cos(_e),J=Math.sin(_e);return te.map(I=>{let At=Ri(I,$t),he=R(I,$t),ne=Math.hypot(he[0],he[1])||1,me=he[0]/ne,Me=he[1]/ne;return{p:[At[0]-me*Nt*ye,Math.max(gi,At[1]-Me*Nt*ye),Ct+Xt*Nt*J],n:[me*Math.cos(_e),Me*Math.cos(_e),Xt*J]}})},te=$t?M(Oh(n,!0)):it,ue=zt(0);for(let Te=1;Te<=H;Te++){let _e=zt(Te);for(let ye=0;ye<te.length-1;ye++){let J=(te[ye]+te[ye+1])/2,I=Mt(J<=1?J:2-J),At=ue[ye],he=ue[ye+1],ne=_e[ye+1],me=_e[ye];Xt>0?i.squad(At.p,he.p,ne.p,me.p,At.n,he.n,ne.n,me.n,I):i.squad(me.p,ne.p,he.p,At.p,me.n,ne.n,he.n,At.n,I)}ue=_e}let ce=te.length-1;for(let Te=0;Te<ce/2;Te++){let _e=ue[Te].p,ye=ue[Te+1].p,J=ue[ce-Te-1].p,I=ue[ce-Te].p,At=(te[Te]+te[Te+1])/2,he=Mt(At);Xt>0?i.quad(I,_e,ye,J,he,[0,0,1]):i.quad(_e,I,J,ye,he,[0,0,-1])}},kt=Ct=>nt(w(Ct),.8);if(Vt(m-F,1,0,F,kt),!t)Vt(x+F,-1,0,F,kt);else{let Ct=M(Oh(n,e)),Xt=Ct.length-1,$t=Ct.map(Nt=>{let Mt=Ri(Nt,1);return{p:[Mt[0],Mt[1],k(1)],n:R(Nt,1)}});for(let Nt=0;Nt<Xt/2;Nt++){let Mt=$t[Nt],H=$t[Nt+1],zt=$t[Xt-Nt-1],te=$t[Xt-Nt];i.squad(Mt.p,te.p,zt.p,H.p,Mt.n,te.n,zt.n,H.n,d(1-(Ct[Nt]+Ct[Nt+1])/2))}}}let W=(it,Ut,Ft,Vt,kt)=>i.quad([-it,Ut,Ft],[it,Ut,Ft],[it,Ut,Vt],[-it,Ut,Vt],kt,[0,-1,0]);for(let[it,Ut]of N)W(1.58,q,it,Ut,U),i.quad([-1.56,gi,it],[1.56,gi,it],[1.56,q,it],[-1.56,q,it],U,[0,0,1]),i.quad([1.56,gi,Ut],[-1.56,gi,Ut],[-1.56,q,Ut],[1.56,q,Ut],U,[0,0,-1]);W(1.4,gi,N[0][1],N[1][0],U);let O=(it,Ut)=>Ec(Je((it-gi)/Vn,0,1))+Ut,z=(it,Ut,Ft,Vt,kt)=>{let Ct=0,Xt=0;for(let $t of Ft)Ct+=$t[0]/Ft.length,Xt+=$t[1]/Ft.length;for(let $t=0;$t<Ft.length;$t++){let Nt=Ft[$t],Mt=Ft[($t+1)%Ft.length],H=zt=>[Ut*O(zt[1],Vt),zt[1],zt[0]];Ut>0?it.tri(H([Ct,Xt]),H(Mt),H(Nt),kt,[1,0,0]):it.tri(H([Ct,Xt]),H(Nt),H(Mt),kt,[-1,0,0])}},C=(it,Ut,Ft,Vt,kt,Ct=e?4:2)=>{let Xt=[];for(let[$t,Nt,Mt]of[[Ut-kt,Vt-kt,0],[it+kt,Vt-kt,1],[it+kt,Ft+kt,2],[Ut-kt,Ft+kt,3]])for(let H=0;H<=Ct;H++){let zt=(Mt+H/Ct)*Math.PI/2;Xt.push([$t+Math.cos(zt)*kt,Nt+Math.sin(zt)*kt])}return Xt},G=(it,Ut,Ft,Vt,kt,Ct,Xt,$t)=>{let Nt=[kt,...A.filter(Mt=>Mt>kt+.002&&Mt<Ct-.002),Ct];for(let Mt=0;Mt<Nt.length-1;Mt++){let H=Ri(Nt[Mt],0),zt=Ri(Nt[Mt+1],0),te=Ut*(H[0]+Xt),ue=Ut*(zt[0]+Xt);Ut>0?it.quad([te,H[1],Vt],[te,H[1],Ft],[ue,zt[1],Ft],[ue,zt[1],Vt],$t):it.quad([te,H[1],Ft],[te,H[1],Vt],[ue,zt[1],Vt],[ue,zt[1],Ft],$t)}},X=it=>gi+it*Vn;if(t){let it=Oh(n,e),Ut=M(it),Ft=[];{let Ct=e?44:20;for(let Xt=0;Xt<=Ct;Xt++)Ft.push(1-Math.pow(1-Xt/Ct,1.25))}for(let Ct=0;Ct<Ft.length-1;Ct++){let Xt=Ft[Ct],$t=Ft[Ct+1],Nt=(Xt+$t)/2;for(let Mt=0;Mt<Ut.length-1;Mt++){let H=Ri(Ut[Mt],Xt),zt=Ri(Ut[Mt+1],Xt),te=Ri(Ut[Mt+1],$t),ue=Ri(Ut[Mt],$t),ce=(Ut[Mt]+Ut[Mt+1])/2,Te=ce<=1?ce:2-ce;i.squad([ue[0],ue[1],k($t)],[te[0],te[1],k($t)],[zt[0],zt[1],k(Xt)],[H[0],H[1],k(Xt)],R(Ut[Mt],$t),R(Ut[Mt+1],$t),R(Ut[Mt+1],Xt),R(Ut[Mt],Xt),ni(w(Te),d(1-Te),xn(.02,.2,Xt)))}}let Vt=(Ct,Xt,$t,Nt,Mt,H)=>kt(Ct,(zt,te)=>[Pt(Pt(Xt[0][0],Xt[1][0],zt),Pt(Xt[3][0],Xt[2][0],zt),te),Pt(Pt(Xt[0][1],Xt[1][1],zt),Pt(Xt[3][1],Xt[2][1],zt),te)],$t,Nt,Mt,H),kt=(Ct,Xt,$t,Nt,Mt=6,H=3)=>{let zt=(te,ue)=>{let[ce,Te]=Xt(te,ue),_e=Ri(ce,Te),ye=R(ce,Te);return[[_e[0]+ye[0]*$t,_e[1]+ye[1]*$t,k(Te)+ye[2]*$t],ye]};for(let te=0;te<Mt;te++)for(let ue=0;ue<H;ue++){let ce=zt(te/Mt,ue/H),Te=zt((te+1)/Mt,ue/H),_e=zt((te+1)/Mt,(ue+1)/H),ye=zt(te/Mt,(ue+1)/H),J=[0,1,2].map(he=>Te[0][he]-ce[0][he]),I=[0,1,2].map(he=>_e[0][he]-ce[0][he]);(J[1]*I[2]-J[2]*I[1])*ce[1][0]+(J[2]*I[0]-J[0]*I[2])*ce[1][1]+(J[0]*I[1]-J[1]*I[0])*ce[1][2]>0?Ct.squad(ce[0],Te[0],_e[0],ye[0],ce[1],Te[1],_e[1],ye[1],Nt):Ct.squad(ye[0],_e[0],Te[0],ce[0],ye[1],_e[1],Te[1],ce[1],Nt)}};if(n.vb){let Ct=zt=>Math.asin(Je(1-(zt-22)/146*Vn/jr))*2/Math.PI,Xt=(zt,te)=>{let ue=Ct(zt),ce=.16*ue**4,Te=Vn*ui.top(Math.sin(ue*Math.PI/2));return Je(((206-te)/146*Vn-ce)/(Te-ce))},$t=zt=>.76+.24*Math.pow(1-Math.pow(zt,2.1),.4),Nt=(zt,te)=>[Xt(zt,te),Ct(zt)],Mt=(zt,te,ue,ce,Te)=>(_e,ye)=>{let J=(ye-.5)*2,I=1-$t(Pt(ce,Te,ye)+zt);return[1+(_e*2-1)*I*Math.pow(Math.max(0,1-Math.pow(Math.abs(J),9)),.3),Ct(Pt(te+zt*40,ue-zt*40,ye))]};kt(r,Mt(0,232,94,.6,.8),.02,E,e?28:12,e?40:16),n.saf&&!n.slp&&kt(s,Mt(0,88,58,.7,.62),.01,y("#77706a"),e?16:8,8);for(let zt of[0,1]){let te=ue=>ue.map(([ce,Te])=>{let[_e,ye]=Nt(ce,Te);return[zt?2-_e:_e,ye]});Vt(c,te([[91,136],[114,131],[109,141],[91,143]]),.03,[1,1,1],6,3),Vt(h,te([[87,145],[110,142.5],[109,144.5],[86,147.5]]),.03,[1,1,1],6,1),Vt(r,te([[198,118],[228,92],[260,92],[260,125]]),.012,E,6,6),Vt(s,te([[206,115],[230,95],[241,95],[222,116]]),.02,y("#4a6070"),4,4)}let H=(zt,te,[ue,ce,Te,_e],ye=6)=>{for(let J=0;J<ye;J++)for(let I=0;I<ye;I++){let At=(Kt,se)=>{let[Ae,Q]=zt(Kt,se),le=Ri(Ae,Q),ae=R(Ae,Q);return[le[0]+ae[0]*te,le[1]+ae[1]*te,(Q?k(Q):zt(Kt,se)[2])+ae[2]*te,...ae,Pt(ue,ce,Kt),Pt(Te,_e,se)]},he=At(J/ye,I/ye),ne=At((J+1)/ye,I/ye),me=At((J+1)/ye,(I+1)/ye),Me=At(J/ye,(I+1)/ye);u.push(he,ne,me,he,me,Me)}};for(let zt of[0,1]){let te=(ue,ce,Te,_e)=>(ye,J)=>{let I=zt?Pt(ue,ce,ye):Pt(ce,ue,ye),At=Pt(_e,Te,J),he=I>=22+jr/Vn*146,ne=he?(206-At)/146:Xt(I,At);return[zt?2-ne:ne,he?0:Ct(I),x+(I-22)/146*Vn]};H(te(...n.saf?[196,254,177.5,206]:[172,240,166,200]),.016,[0,.5,0,1]),n.saf&&H(te(355,389,105,139),.018,[.5,.75,0,1])}H((zt,te)=>[1+(zt*2-1)*(1-$t(.11)),Ct(Pt(38,54,te))],.014,[.75,1,0,.5]),H((zt,te)=>[1+(zt*2-1)*(1-$t(.35)),Ct(Pt(166,184,te))],.034,[.75,1,.75,1])}else{let Ct=Xt=>($t,Nt)=>{let Mt=(Nt-.5)*2,H=Pt(ui?ui.w[0]:.27,ui?ui.w[1]:.78,Nt)+Mt*Xt*.5,zt=Math.pow(Math.max(0,1-Math.pow(Math.abs(Mt),3.2)),.5)*(.245-.07*Math.abs(Mt))+Xt;return[1+($t*2-1)*zt,H]};kt(s,Ct(.012),.012,b,e?28:12,e?48:20),kt(r,Ct(0),.022,E,e?28:12,e?48:20);for(let Xt of[0,1]){let $t=zt=>Xt?2-zt:zt,Nt=zt=>zt.map(te=>[$t(te[0]),te[1]]),Mt=zt=>Nt(ui?zt.map(te=>[te[0],1-(1-te[1])*ui.ls]):zt),H=zt=>ui?Pt(ui.w[0],ui.w[1],(zt-.27)/.51):zt;Vt(r,Mt([[.5,.8],[.46,.985],[.6,.985],[.66,.8]]),.012,E,8,3),Vt(c,Mt([[.535,.865],[.505,.97],[.57,.97],[.6,.865]]),.03,[1,1,1],5,2),Vt(c,Mt([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1),Vt(h,Mt([[.515,.815],[.49,.965],[.5,.965],[.528,.815]]),.03,[1,1,1],6,1),Vt(r,Nt([[.5,.07],[.5,.2],[.7,.17],[.7,.07]]),.012,E,4,3),Vt(s,Nt([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,b,14,1),Vt(s,Nt([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,b,1,8);for(let[zt,te]of[[[.955,.735],[.86,.56]]])Vt(s,Nt([[zt[0],H(zt[1])],[te[0],H(te[1])],[te[0]+.012,H(te[1])+.008],[zt[0]+.012,H(zt[1])+.008]]),.035,y("#2b3138"),6,1)}ui||Vt(s,[[.9,.8],[1.1,.8],[1.1,.806],[.9,.806]],.008,b,6,1)}{let Ct=k(1)-.005,Xt=.78,$t=1.18;for(let[Nt,Mt,H,zt]of[[-.36,.36,Xt,Xt+.02],[-.36,.36,$t,$t+.02],[-.38,-.36,Xt,$t+.02],[.36,.38,Xt,$t+.02]])s.box(ft,Nt,Mt,H,zt,Ct-.02,Ct+.1,b)}{let Ct=[];for(let Nt=0;Nt<=10;Nt++){let Mt=.42+Nt*.058,H=Ri(0,Mt);Ct.push([H[0]*.97,k(Mt)])}let Xt=[...Ct,...Ct.map(Nt=>[-Nt[0],Nt[1]]).reverse()],$t=y(n.vb?"#3b4148":"#2a3038");Xt.splice(11,0,[.4,k(1)-.17],[-.4,k(1)-.17]);for(let Nt=0;Nt<Xt.length-1;Nt++){let Mt=Xt[Nt],H=Xt[Nt+1];s.quad([H[0],.14,H[1]+.12],[Mt[0],.14,Mt[1]+.12],[Mt[0],.6,Mt[1]],[H[0],.6,H[1]],$t),n.vb||s.quad([H[0],.2,H[1]+.09],[Mt[0],.2,Mt[1]+.09],[Mt[0],.25,Mt[1]+.06],[H[0],.25,H[1]+.06],y("#c9962e"))}}n.vb||f.push([g+4.75,g+10.4])}let lt=n.win!=="box",_t=1-n.wy,st=1-n.wy-n.wh,yt=[t?g+1.5:x+1.8,m-1.8],ht=n.vb&&t?x+(n.slp?418:378)/146*Vn+.2:yt[0]+1.1,bt=yt[1]-1.1,Rt=[1,.83,.55],ot=[.98,.9,.72];for(let it of[1,-1]){let Ut=it>0?a:l;(n.wy2!=null?[[st,_t],[1-n.wy2-n.wh,1-n.wy2]]:[[st,_t]]).forEach(([$t,Nt],Mt)=>{let H=X($t),zt=X(Nt);(lt||n.slp)&&(z(s,it,C(ht-.2,bt+.2,H-.1,zt+.1,.16),.008,b),z(r,it,C(ht-.17,bt+.17,H-.07,zt+.07,.14),.014,E));let te=Math.max(4,Math.round((bt-ht)/(n.slp?1.63:1.75))),ue=(bt-ht)/te,ce=n.slp?.28:.09;for(let Te=0;Te<te;Te++){let _e=ht+Te*ue+ce,ye=ht+(Te+1)*ue-ce;if(lt?Te&&G(s,it,_e-.12,_e-.06,$t-.01,Nt+.01,.02,y("#262d35")):(z(s,it,C(_e-.07,ye+.07,H-.07,zt+.07,.14),.01,b),z(r,it,C(_e,ye,H,zt,.1),.016,E)),!Mt&&Te===(it>0?0:te-1)&&lt){p.push([it,_e+.04,ye-.04,H+.3*(zt-H),H+.78*(zt-H)]);continue}let J=Te%5===3?ot:Rt,I=Pt(H,zt,.4),At=.022;if(z(o,it,C(_e+.05,ye-.05,I,zt-.05,.07,2),At,J),e&&!Mt)for(let ne of[1,3]){let me=Ke(Te*7+ne,it*3+(t?9:2));if(me>.68)continue;let Me=Pt(_e+.05,ye-.05,(ne+.5)/5),Kt=I+.02,se=y(ei[(me*97|0)%ei.length]);z(s,it,C(Me-.15,Me+.15,Kt-.05,Kt+.13,.05,2),.026,nt(se,.5)),z(s,it,C(Me-.085,Me+.085,Kt+.12,Kt+.32,.08,3),.026,nt(y(Ui[(me*61|0)%Ui.length]),.6))}let he=e?5:1;for(let ne=0;ne<he;ne++){let me=Pt(_e+.05,ye-.05,ne/he),Me=Pt(_e+.05,ye-.05,(ne+1)/he);z(o,it,[[me,H+.05],[me,I+.07*(ne%2?1:0)],[Me,I+.07*(ne%2?1:0)],[Me,H+.05]].reverse(),At,nt(J,ne%2?.26:.9))}}});let Ft=$+.012,Vt=Vn>4?.62:.74;for(let $t of yt){G(s,it,$t-.72,$t+.72,Ft-.012,Vt+.018,.006,b),G(s,it,$t-.64,$t+.64,Ft,Vt,.012,U),G(o,it,$t-.6,$t+.6,Ft,Vt,.016,[.9,.74,.5]);for(let zt of[-.36,.36])G(s,it,$t+zt-.02,$t+zt+.02,Ft,Vt,.02,y("#e0b13a"));let Nt=[Ft,...A.filter(zt=>zt>Ft+.003&&zt<Vt-.003),Vt];for(let zt=0;zt<Nt.length-1;zt++)G(Ut,it,$t-.62,$t+.62,Nt[zt],Nt[zt+1],.034,n.vb?y(n.door):nt(d(1-(Nt[zt]+Nt[zt+1])/2),.95));let Mt=Vt-.29,H=Vt-.05;z(Ut,it,C($t-.31,$t+.31,X(Mt),X(H),.13),.04,U),z(Ut,it,C($t-.27,$t+.27,X(Mt+.01),X(H-.01),.1),.046,y("#1d2a38")),z(Ut,it,C($t+.4,$t+.47,X(.36),X(.5),.03,1),.05,y("#aeb6bf")),z(s,it,C($t-.12,$t+.12,X(Vt+.025),X(Vt+.042),.02,1),.03,y("#d98a2b")),G(s,it,$t-.6,$t+.6,Ft-.03,Ft-.012,.07,y("#c7ccd2"))}G(s,it,t?g:x+F,m-F,.806,.811,.008,b);let kt=N[0][1]+.35,Ct=N[1][0]-.35,Xt=5;for(let $t=0;$t<=Xt;$t++){let Nt=Pt(kt,Ct,$t/Xt);G(s,it,Nt-.012,Nt+.012,.02,$+.03,.006,b)}if(G(s,it,kt,Ct,$+.028,$+.033,.006,b),e)for(let $t of[0,2,3]){let Nt=Pt(kt,Ct,$t/Xt)+.3,Mt=Pt(kt,Ct,($t+1)/Xt)-.3;G(s,it,Nt,Mt,.045,$-.012,.008,y("#2a3139"));for(let H=0;H<5;H++)G(s,it,Nt+.06,Mt-.06,.052+H*.018,.058+H*.018,.016,y("#79828d"))}for(let[$t,Nt]of N)for(let[Mt,H]of[[$t,1],[Nt,-1]]){let zt=nt(w($-.02),.97),te=.2,ue=q;z(i,it,H>0?[[Mt,ue],[Mt,ue-te],[Mt+te*.3,ue-te*.3],[Mt+te,ue]]:[[Mt,ue],[Mt-te,ue],[Mt-te*.3,ue-te*.3],[Mt,ue-te]],0,zt)}}let Tt=n.vb?s:i,Z=y("#a7aeb8"),rt=gi+Vn,wt=y("#2c333c");for(let it of t?[1,7.5]:[-7.5,0,7.5]){let Ut=it-1.6,Ft=it+1.6,Vt=rt-.3,kt=rt+.14,Ct=(H,zt,te)=>[H,zt,te],Xt=1.12,$t=.94,Nt=.18,Mt=nt(Z,1.1);if(Tt.quad(Ct(-$t,kt,Ft-Nt),Ct($t,kt,Ft-Nt),Ct($t,kt,Ut+Nt),Ct(-$t,kt,Ut+Nt),Mt),Tt.quad(Ct(Xt,Vt,Ft),Ct(Xt,Vt,Ut),Ct($t,kt,Ut+Nt),Ct($t,kt,Ft-Nt),Z),Tt.quad(Ct(-Xt,Vt,Ut),Ct(-Xt,Vt,Ft),Ct(-$t,kt,Ft-Nt),Ct(-$t,kt,Ut+Nt),Z),Tt.quad(Ct(-Xt,Vt,Ft),Ct(Xt,Vt,Ft),Ct($t,kt,Ft-Nt),Ct(-$t,kt,Ft-Nt),Z),Tt.quad(Ct(Xt,Vt,Ut),Ct(-Xt,Vt,Ut),Ct(-$t,kt,Ut+Nt),Ct($t,kt,Ut+Nt),Z),e)for(let H of[-.72,.72]){Zn(s,0,it+H,kt-.02,kt+.035,.5,18,nt(Z,.8),nt(Z,.8)),Zn(s,0,it+H,kt,kt+.04,.43,18,wt);for(let zt=0;zt<3;zt++){let te=zt*1.047,ue=Math.sin(te)*.43,ce=Math.cos(te)*.43,Te=.022;s.up([-ce-ue*Te,kt+.05,it+H-ue+ce*Te],[-ce+ue*Te,kt+.05,it+H-ue-ce*Te],[ce+ue*Te,kt+.05,it+H+ue-ce*Te],[ce-ue*Te,kt+.05,it+H+ue+ce*Te],y("#8d96a1"))}Zn(s,0,it+H,kt,kt+.06,.1,10,Z)}}for(let it of[-1.22,1.22])s.box(ft,it-.05,it+.05,X(Ec(.94)>1.2?.955:.93)-.02,X(.965),t?g+.6:x+.6,m-.6,nt(Z,.82));if(t){s.box(ft,-.05,.05,rt-.05,rt+.3,g+.5,g+.75,wt);for(let it of[-.16,.16])On(s,it-.05,it+.05,rt+.03,g-.1,.06,8,y("#c7ccd2"))}{let it=N[0][1]+.4,Ut=N[1][0]-.4,Ft=(it+Ut)/2;for(let[Vt,kt,Ct,Xt]of[[it,Ft-1.4,1.22,.2],[Ft-1.1,Ft+.9,1.1,.28],[Ft+1.2,Ut,1.22,.18]])s.box(ft,-Ct,Ct,Xt,gi+.04,Vt,kt,wt);if(e)for(let Vt of[1,-1])On(s,Vt>0?.5:-1.16,Vt>0?1.16:-.5,.3,Ft+1.05,.12,10,y("#6c7682"))}for(let it of t?[m-1.1]:[x+1.1,m-1.1])s.box(ft,-.35,.35,.62,.95,it-.6,it+.6,wt);return{body:i,det:s,gls:r,glow:o,doorR:a,doorL:l,lamp:c,tail:h,led:p,name:f,bg:B,dz:yt,stk:u}}function D_(n){let t=new Ne,e=y("#2b3138"),i=y("#454e59"),s=n?8:4,r=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],o=-wo/2-.04,a=wo/2+.04,l=(h,p)=>[Ec(h)*p,1+(h*Vn+gi-1)*p],c=h=>{let p=r.map(f=>l(f,h));return[...p,...p.slice(0,-1).reverse().map(f=>[-f[0],f[1]])]};for(let h=0;h<s;h++){let p=Pt(o,a,h/s),f=Pt(o,a,(h+1)/s),u=c(h%2?.93:.87),d=c(h%2?.87:.93);for(let x=0;x<u.length-1;x++)t.quad([u[x][0],u[x][1],p],[u[x+1][0],u[x+1][1],p],[d[x+1][0],d[x+1][1],f],[d[x][0],d[x][1],f],h%2?e:i)}t.box(ft,-.2,.2,.62,.86,o-.5,a+.5,e),t.box(ft,-.3,.3,.56,.92,-.1,.1,y("#6c7682"));for(let h of[-.85,-.6,.6,.85])for(let p=0;p<4;p++){let f=g=>.95-.28*Math.sin(g*Math.PI),u=p/4,d=(p+1)/4,x=Pt(o,a,u),m=Pt(o,a,d);tr(t,h-.03,h+.03,[[x,f(u)],[m,f(d)],[m,f(d)-.06],[x,f(u)-.06]],y("#1b2026"))}return t}function Fu(n,t,e){let i=[],s=[],r=[];for(let[a,l,c,h,p]of n){let f=m=>a*(e||Ec((m-gi)/Vn)+t),[u,d]=a>0?[c,l]:[l,c],x=[[f(h),h,u,0,0],[f(h),h,d,1,0],[f(p),p,d,1,1],[f(p),p,u,0,1]];for(let m of[0,1,2,0,2,3])i.push(x[m][0],x[m][1],x[m][2]),s.push(x[m][3],x[m][4]),r.push(a,0,0)}let o=new Yn;return o.setAttribute("position",new hn(i,3)),o.setAttribute("normal",new hn(r,3)),o.setAttribute("uv",new hn(s,2)),o}function Ou(n="#39424e",t=5.53){let e=new Ne,i=y(n),s=gi+Vn,r=s+Math.max(.85,(t-s-.2)*.52),o=(a,l,c,h,p,f)=>{let u=[a-f,l,c],d=[a+f,l,c],x=[a+f,h,p],m=[a-f,h,p];e.quad(u,d,x,m,i,[0,1,0]),e.quad(d,u,m,x,i,[0,1,0])};e.box(ft,-.75,.75,s-.05,s+.2,-.9,.9,i);for(let a of[-.45,.45])o(a,s+.2,.7,r,-.8,.05),o(a*.8,r,-.8,t-.03,.15,.035);return e.box(ft,-.9,.9,t-.07,t,.02,.12,i),e.box(ft,-.9,.9,t-.07,t,.3,.4,i),e}var Ni=23,Yi=.64,Bu=.45,Ps=20.6,Xh=1.62,qi=1.05,$r=2.95,gs=Ni/5.4,Jr=.52*gs,br=.46,Kr=1.25;function We(n,t,e,i,s){let[r,o,a]=t,l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],c=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],h=(l[1]*c[2]-l[2]*c[1])*e[0]+(l[2]*c[0]-l[0]*c[2])*e[1]+(l[0]*c[1]-l[1]*c[0])*e[2],p=s||[e,e,e,e];h>=0?n.squad(...t,...p,i):n.squad(t[3],t[2],t[1],t[0],p[3],p[2],p[1],p[0],i)}var Hn=(n,t,e,i,s)=>{let r=o=>[t*e,o[1],o[0]];for(let o=1;o<i.length-1;o++){let a=i[0],l=i[o],c=i[o+1];((l[1]-a[1])*(c[0]-a[0])-(l[0]-a[0])*(c[1]-a[1]))*t>0?n.tri(r(a),r(l),r(c),s,[t,0,0]):n.tri(r(a),r(c),r(l),s,[t,0,0])}},Ve=(n,t,e,i,s,r,o,a)=>Hn(n,t,e,[[i,r],[s,r],[s,o],[i,o]],a),xi=(n,t,e,i,s,r=2)=>{let o=[];for(let[a,l,c]of[[t-s,i-s,0],[n+s,i-s,1],[n+s,e+s,2],[t-s,e+s,3]])for(let h=0;h<=r;h++){let p=(c+h/r)*Math.PI/2;o.push([a+Math.cos(p)*s,l+Math.sin(p)*s])}return o},I0=(n,t,e,i)=>{let s=(t-n-e*i)/(e+1);return Array.from({length:e},(r,o)=>n+s+o*(i+s))};function ku(n){let t=n.p.length;for(let e=0;e<t;e+=3)n.p.push(-n.p[e],n.p[e+1],-n.p[e+2]),n.n.push(-n.n[e],n.n[e+1],-n.n[e+2]),n.c.push(n.c[e],n.c[e+1],n.c[e+2]);return n}function va(n,t,e,i,s=1){let r=y("#6A6561"),o=y("#1C1D21"),a=i?12:7,l=(h,p)=>e>0?[t+h*s,t+p*s]:[t-p*s,t-h*s],c=(h,p,f,u,d,x)=>{let[m,g]=l(f,u);for(let A=0;A<a;A++){let F=A/a*6.2832,L=(A+1)/a*6.2832,U=[Math.cos(F),Math.sin(F)],E=[Math.cos(L),Math.sin(L)];We(n,[[h+U[0]*d,p+U[1]*d,m],[h+U[0]*d,p+U[1]*d,g],[h+E[0]*d,p+E[1]*d,g],[h+E[0]*d,p+E[1]*d,m]],[U[0],U[1],0],x);let b=e>0?g:m;n.tri(...e>0?[[h,p,b],[h+U[0]*d,p+U[1]*d,b],[h+E[0]*d,p+E[1]*d,b]]:[[h,p,b],[h+E[0]*d,p+E[1]*d,b],[h+U[0]*d,p+U[1]*d,b]],x)}};for(let h of[-.87,.87])c(h,1.08,0,.36,.12,r),c(h,1.08,.36,.5,.085,y("#A8ACB2")),c(h,1.08,.49,.55,.23,o);n.box(ft,-.16,.16,.94,1.16,...l(0,.42),o),n.box(ft,-.06,.06,.72,1,...l(.3,.5),r);for(let h of[-.5,.5])n.box(ft,h-.035,h+.035,.55,1,...l(.08,.16),o)}function N_(n,t,e,i){let s=new Ne,r=new Ne,o=new Ne,a=new Ne,l=new Ne,c=new Ne,h=[],p=n.k==="dd",f=n.k||"g",u=p?.95:qi,d=p?3.35:$r,x=Z=>u+(1-Z)*d,m=-Ni/2,g=Ni/2,A=Xh,F=(Z,rt=0)=>Ke(Z*7+i*31,rt+3),L=Z=>y(Z),U=L("#B9BCC1"),E=L("#15181d"),b=L("#2c3037"),w=L("#6a7078"),$=L("#0d131a"),q=L("#aab1b9"),B=L(n.rail||"#D8DCE2"),N=n.g?Yh(n):null,k=L(n.door||n.g[Math.min(1,n.g.length-1)][1]),M=Z=>Z<.15?N?ni(N(.02),U,.7):U:N?N(Z):L(f==="icf"?Z<.33?n.body:Z<.64?n.band:n.body2:f==="lhb"?Z<.71?n.body:n.low:f==="vis"&&Z>.78&&Z<.85?n.teal:n.body),R=n.four?[Jr,Jr+(Ni-2*Jr)/3,Ni-Jr-(Ni-2*Jr)/3,Ni-Jr].map(Z=>m+Z):[m+Jr,g-Jr],W=Kr-.06,O=x(p?.24:.2);{let Z=new Set([.15,1,(u+d-W)/d,(u+d-O)/d]);if(n.g){for(let[Ft]of n.g)Z.add(Ft);for(let[Ft,Vt]of n.bands||[])Z.add(Ft),Z.add(Ft+Vt)}else for(let Ft of f==="icf"?[.33,.64]:f==="lhb"?[.71]:f==="vis"?[.78,.85]:[])Z.add(Ft);let rt=[...Z].filter(Ft=>Ft>=.15&&Ft<=1).sort((Ft,Vt)=>Ft-Vt),wt=[m,...R.flatMap(Ft=>[Ft-br,Ft+br]),g];for(let Ft of[1,-1])for(let Vt=0;Vt<rt.length-1;Vt++){let kt=x(rt[Vt+1]),Ct=x(rt[Vt]),Xt=(rt[Vt]+rt[Vt+1])/2,$t=M(Xt);if(!(rt[Vt+1]-rt[Vt]<.001))for(let Nt=0;Nt<wt.length-1;Nt++)Nt%2&&(kt+Ct)/2>W&&(kt+Ct)/2<O||Ve(s,Ft,A,wt[Nt],wt[Nt+1],kt,Ct,$t)}let it=t?9:5,Ut=[];for(let Ft=0;Ft<=it*2;Ft++){let Vt=Ft/(it*2)*Math.PI,kt=Math.sin(Vt),Ct=Math.cos(Vt);Ut.push([[Math.sign(Ct)*Math.pow(Math.abs(Ct),.72)*A,x(.15)+Math.pow(kt,.86)*d*.15],[Ct*.9,kt+.12]])}for(let Ft=0;Ft<Ut.length-1;Ft++){let[Vt,kt]=Ut[Ft],[Ct,Xt]=Ut[Ft+1],$t=M(.15-Math.sin((Ft+.5)/(it*2)*Math.PI)*.15);We(s,[[Vt[0],Vt[1],m],[Vt[0],Vt[1],g],[Ct[0],Ct[1],g],[Ct[0],Ct[1],m]],[(kt[0]+Xt[0])/2,(kt[1]+Xt[1])/2,0],$t,[[...kt,0],[...kt,0],[...Xt,0],[...Xt,0]]);for(let[Nt,Mt]of[[m,-1],[g,1]])We(s,[[Vt[0],Vt[1],Nt],[Ct[0],Ct[1],Nt],[Ct[0],u,Nt],[Vt[0],u,Nt]],[0,0,Mt],nt(M(.9),.85))}for(let Ft of[m+.02,g-.02])for(let Vt of[-A,A])r.box(ft,Vt-.03,Vt+.03,u,x(.15),Ft-.05,Ft+.05,nt(M(.3),.8));for(let Ft of[1,-1])r.box(ft,...Ft>0?[A-.02,A+.035]:[-A-.035,-A+.02],x(.15)-.03,x(.15)+.02,m,g,nt(U,.75)),Ve(r,Ft,A+.006,m,g,u,u+.05,b);We(s,[[-A,u,m],[A,u,m],[A,u,g],[-A,u,g]],[0,-1,0],E)}let z=(Z,rt,wt=.004)=>{for(let it of[1,-1])for(let Ut of[1,-1])Hn(r,it,A+wt,Z.map(([Ft,Vt])=>[Ut*(Ni/2-Ft*gs),x(Vt)]),L(rt))};if(f==="lhb"&&(z([[0,.15],[.37,.71],[.37,1],[0,1]],n.low),n.flash))for(let Z of[0,.1])for(let rt of[1,-1])Hn(r,rt,A+.005,[[.82+Z,.88],[.87+Z,.88],[1.02+Z,.7],[.97+Z,.7]].map(([wt,it])=>[g-wt*gs,x(it)]),L(n.body));if(f==="vis"&&(z([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],n.teal),z([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],n.teal),z([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],n.body,.006)),p)for(let Z of[1,-1])Hn(r,Z,A+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([rt,wt])=>[g-rt*gs,x(wt)]),L(n.mid));if(p){let Z=1.66*gs;r.box(ft,-A,A,.42,u,m+Z,g-Z,L(n.mid))}let C=0,G=[.98,.92,.76],X=[1,.82,.52],lt=(Z,rt,wt,it,Ut)=>{let Ft=C++,Vt=x(it),kt=x(wt),Ct=Z+rt;for(let Xt of[1,-1]){let $t=Ft*2+(Xt>0?1:0);if(Hn(r,Xt,A+.008,xi(Z-.06,Ct+.06,Vt-.06,kt+.06,Ut?.03:.12),Ut?q:w),Ut&&F($t,9)<.1){for(let Mt=0;Mt<6;Mt++)Ve(r,Xt,A+.014,Z,Ct,Pt(Vt,kt,Mt/6)+.012,Pt(Vt,kt,(Mt+1)/6),L(Mt%2?"#86a9b5":"#A4CFDD"));continue}Hn(o,Xt,A+.014,xi(Z,Ct,Vt,kt,Ut?.02:.09),$);let Nt=Ut?X:G;if(F($t,5)<.9&&Hn(a,Xt,A+.018,xi(Z+.03,Ct-.03,Vt+.03,kt-.03,.04),nt(Nt,.8)),t){let Mt=rt>1.2?2:1;for(let H=0;H<Mt;H++)if(F($t,H)<.72){let zt=Pt(Z,Ct,(H+.5)/Mt)+(F($t,H+20)-.5)*.2,te=Vt+.02,ue=nt(y(ei[F($t,H+40)*ei.length|0]),.55);Hn(r,Xt,A+.021,xi(zt-.19,zt+.19,te,te+.24,.07),ue),Hn(r,Xt,A+.021,xi(zt-.095,zt+.095,te+.23,te+.45,.09,3),nt(y(Ui[F($t,H+60)*Ui.length|0]),.65))}}if(Ut)for(let Mt=1;Mt<(t?6:3);Mt++){let H=Pt(Vt,kt,Mt/(t?6:3));Ve(r,Xt,A+.028,Z,Ct,H-.011,H+.011,L("#c3cad1"))}else Ve(o,Xt,A+.02,Z+.05,Z+.05,Vt,kt,$)}},_t=(Z,rt,wt,it,Ut,Ft,Vt)=>I0(Z,rt,wt,it).forEach(kt=>lt(kt,it,Ut,Ft,Vt)),st=br+.28,yt=R[0]+st,ht=R[R.length-1]-st,bt=Z=>g-Z*gs,Rt=Z=>{for(let wt of[1,-1]){let it=x(.95),Ut=x(.2);Ve(r,wt,A+.006,Z-1.12-.08,Z+1.12+.08,it-.04,Ut+.08,nt(k,.5)),Ve(r,wt,A+.012,Z-1.12,Z+1.12,it,Ut,ni(k,[1,1,1],.12));for(let Ft=1;Ft<(t?11:5);Ft++){let Vt=Pt(it,Ut,Ft/(t?11:5));Ve(r,wt,A+.018,Z-1.12,Z+1.12,Vt-.014,Vt+.014,nt(k,.6))}Ve(r,wt,A+.02,Z-.02,Z+.02,it,Ut,E);for(let Ft of[-.2,.2])r.box(ft,...wt>0?[A+.01,A+.06]:[-A-.06,-A-.01],1.95,2.3,Z+Ft-.025,Z+Ft+.025,L("#E4E6EA"));r.box(ft,...wt>0?[A,A+.05]:[-A-.05,-A],Ut+.07,Ut+.12,Z-1.12-1,Z+1.12+1,w)}};if(n.van){let Z=f==="icf"||f==="g",rt=Z?1:1.45;n.van===1?(Rt(bt(1.95)),_t(yt,bt(2.42),Z?6:4,rt,.34,.6,Z&&f==="icf"),lt(bt(1.42),.8,.34,.6,0)):(Rt(bt(1.5)),Rt(bt(3.9)),_t(bt(3.35),bt(2.05),2,rt,.34,.6,Z))}else if(f==="icf")n.tin?_t(yt,ht,9,1.28,.36,.61,0):R.slice(1).forEach((Z,rt)=>_t(R[rt]+st,Z-st,n.four?3:11,n.four?1.15:1.02,.36,.61,1));else if(f==="lhb")_t(yt,ht,n.n,n.w*gs,.31,.59,0);else if(f==="vis"){_t(yt+.6,ht-.6,6,2.25,.2,.68,0);let Z=yt+.6,rt=ht-.6,wt=6;for(let it=0;it<wt;it++){let Ut=Pt(Z,rt,it/wt)+.12,Ft=Pt(Z,rt,(it+1)/wt)-.12;for(let Vt of[1,-1]){let kt=(Xt,$t,Nt)=>[Vt*Xt,$t,Nt],Ct=x(0);We(o,[kt(1.42,Ct-.16,Ut),kt(1.42,Ct-.16,Ft),kt(.18,Ct+.035,Ft),kt(.18,Ct+.035,Ut)],[Vt*.3,1,0],L("#2a5a68")),We(a,[kt(1.4,Ct-.13,Ut+.05),kt(1.4,Ct-.13,Ft-.05),kt(.2,Ct+.055,Ft-.05),kt(.2,Ct+.055,Ut+.05)],[Vt*.3,1,0],[.6,.5,.34])}}}else p?(_t(yt+.4,ht-.4,7,1.35,.2,.42,0),_t(m+1.75*gs,g-1.75*gs,6,1.3,.7,.93,0)):_t(yt,ht,9,1.3,n.wy||.28,(n.wy||.28)+(n.wh||.26),0);let ot=L("#b9b3a4"),Tt=(Z,rt,wt,it,Ut)=>{let Ft=y(ei[F(it,71)*ei.length|0]),Vt=y(Ui[F(it,72)*Ui.length|0]),kt=Kr;Z.box(ft,rt-.11,rt+.11,kt,kt+.8,wt-.15,wt+.15,L("#2b3240")),Z.box(ft,rt-.13,rt+.13,kt+.78,kt+1.38,wt-.2,wt+.2,Ft),Z.box(ft,rt-.1,rt+.1,kt+1.42,kt+1.66,wt-.095,wt+.095,Vt),Z.box(ft,rt-.11,rt+.11,kt+1.6,kt+1.72,wt-.105,wt+.105,E),Z.box(ft,...Ut>0?[rt,rt+.42]:[rt-.42,rt],kt+1.1,kt+1.2,wt+.17,wt+.26,Vt)};if(R.forEach((Z,rt)=>{for(let wt of[1,-1]){let it=Z-br,Ut=Z+br,Ft=wt*.55,Vt=wt*A,kt=[wt,0,0];We(r,[[Ft,W,it],[Ft,W,Ut],[Ft,O,Ut],[Ft,O,it]],kt,ot),We(a,[[Ft+wt*.02,W,it],[Ft+wt*.02,W,Ut],[Ft+wt*.02,O,Ut],[Ft+wt*.02,O,it]],kt,[.62,.5,.32]),We(r,[[Ft,W,it],[Vt,W,it],[Vt,O,it],[Ft,O,it]],[0,0,1],nt(ot,.8)),We(r,[[Ft,W,Ut],[Vt,W,Ut],[Vt,O,Ut],[Ft,O,Ut]],[0,0,-1],nt(ot,.8)),We(r,[[Ft,W,it],[Vt,W,it],[Vt,W,Ut],[Ft,W,Ut]],[0,1,0],L("#6b655b")),We(r,[[Ft,O,it],[Vt,O,it],[Vt,O,Ut],[Ft,O,Ut]],[0,-1,0],nt(ot,.6));for(let Ct of[-1,1])Zn(r,wt*(A+.055),Z+Ct*(br+.09),1.35,2.75,.02,t?6:4,B);for(let[Ct,Xt]of[[.98,0],[.68,-.06]])r.box(ft,...wt>0?[A-.28+Xt,A+.02+Xt]:[-A-.02-Xt,-A+.28-Xt],Ct-.03,Ct,Z-.42,Z+.42,L("#9aa0a8"));for(let Ct of[-.42,.42])r.box(ft,...wt>0?[A-.1,A-.06]:[-A+.06,-A+.1],.66,u,Z+Ct-.02,Z+Ct+.02,b);n.four&&F(rt*3+(wt>0?1:0),77)<.5&&Tt(r,wt*(A-.32),Z+.2,rt*3+(wt>0?1:0),wt)}}),!n.four){let Z=(rt,wt,it,Ut)=>{rt.box({x:wt,y:0,z:it,rx:1,rz:0},-.025,.025,W,O,0,br*2,k);for(let Ft of[1,-1])Ve(rt,Ft,Ut*0+Ft*wt+.03,it+.22,it+.7,2.3,2.95,w),Ve(rt,Ft,Ft*wt+.034,it+.26,it+.66,2.34,2.91,$),Ve(rt,Ft,Ft*wt+.034,it+.78,it+.85,1.95,2.2,L("#d8dce2"))};Z(l,0,0,1);for(let rt of R)Z(r,A-.06,rt-br,1)}{let Z=x(0);if(n.ac||f==="lhb"||f==="g")for(let rt of[-Ni*.3,Ni*.3]){let wt=rt<0?1:-1;if(r.box(ft,-1,1,Z-.1,Z+.2,rt-1.7,rt+1.7,L("#a5aab1")),r.box(ft,-.8,.8,Z+.2,Z+.25,rt-1.5,rt+1.5,L("#8b9098")),t)for(let it of[-.8,.8])Zn(r,0,rt+it,Z+.25,Z+.28,.48,14,b)}else if(f==="icf")for(let rt=0;rt<6;rt++)for(let wt of[-.62,.62]){let it=Pt(m+2.4,g-2.4,rt/5);r.box(ft,wt-.16,wt+.16,Z-.14,Z+.06,it-.22,it+.22,L("#8f949b"))}if(t&&f!=="vis")for(let rt=1;rt<9;rt++){let wt=Pt(m,g,rt/9);r.box(ft,-.9,.9,Z-.06,Z+.012,wt-.02,wt+.02,nt(U,.8))}}if(!p){let Z=L("#4b4f57");if(r.box(ft,-1.2,1.2,.46,u,-4.2,-2.5,L("#5A5E66")),r.box(ft,-1.25,1.25,.38,u,-1.9,.5,Z),t)for(let rt=0;rt<5;rt++)for(let wt of[1,-1])Ve(r,wt,1.255,-1.75+rt*.46,-1.45+rt*.46,.46,.95,L("#343840"));r.box(ft,-1.2,1.2,.5,u,1.3,2.7,L("#61656D")),On(r,-1.1,1.1,.72,3.7,.26,10,L("#6B7078"))}for(let Z of[-.95,.95])r.box(ft,Z-.06,Z+.06,.9,u,m+.1,g-.1,b);va(r,m,-1,t,.58),va(r,g,1,t,.58);for(let[Z,rt]of[[m,-1],[g,1]]){let wt=rt>0?[Z,Z+.06]:[Z-.06,Z];r.box(ft,-.62,.62,Kr-.1,3.3,...wt,E)}if(e){r.box(ft,-.45,.45,Kr,3.2,g+.05,g+.1,nt(M(.9),.8));for(let Z of[-1.2,1.2])r.box(ft,Z-.14,Z+.14,1.6,1.92,g,g+.09,E),c.box(ft,Z-.09,Z+.09,1.67,1.85,g+.09,g+.11,[1,1,1]);r.box(ft,-1.42,-.82,2.35,2.85,g+.01,g+.05,L("#F2C230"));for(let[Z,rt,wt,it]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])r.box(ft,Z,rt,wt,it,g+.05,g+.06,E);{let Z=(rt,wt)=>[rt,wt,g+.06];We(r,[Z(-1.1,2.78),Z(-1.04,2.78),Z(-.96,2.42),Z(-1,2.42)],[0,0,1],E),We(r,[Z(-.92,2.78),Z(-.86,2.78),Z(-.96,2.42),Z(-1,2.42)],[0,0,1],E)}}return!n.van&&!p&&f!=="vis"&&h.push([-1.7,1.7]),{body:s,det:r,gls:o,glow:a,name:h,leaf:l.empty?null:l,tail:c,DD:R,bg:[m+1.12*gs,g-1.12*gs],ny:[x(.268),x(.172)],dcol:k}}var P0=16.2,U_=1.28,Bh=5.2,en=1.2,qh=1.02;function zu(n,t,e,i,s){let r=e.map((o,a)=>{let l=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],h=c[0]-l[0],p=c[1]-l[1],f=Math.hypot(h,p)||1;return[h/f,-p/f]});for(let o=0;o<i.length-1;o++){let a=Math.sin(i[o]),l=Math.cos(i[o]),c=Math.sin(i[o+1]),h=Math.cos(i[o+1]),p=(i[o]+i[o+1])/2;for(let f=0;f<e.length-1;f++){let[u,d]=[e[f],e[f+1]],[x,m]=[r[f],r[f+1]],g=[(x[0]+m[0])/2,(x[1]+m[1])/2];We(n,[[l*u[1],t+a*u[1],u[0]],[l*d[1],t+a*d[1],d[0]],[h*d[1],t+c*d[1],d[0]],[h*u[1],t+c*u[1],u[0]]],[Math.cos(p)*g[0],Math.sin(p)*g[0],g[1]],s(Math.sin(p),(u[0]+d[0])/2),[[l*x[0],a*x[0],x[1]],[l*m[0],a*m[0],m[1]],[h*m[0],c*m[0],m[1]],[h*x[0],c*x[0],x[1]]])}}}function ma(n,t,e,i,s,r,o,a,l=a,c=.8){let h=[];for(let p=0;p<=o;p++){let f=p/o*Math.PI,u=Math.sin(f),d=Math.cos(f);h.push([Math.sign(d)*Math.pow(Math.abs(d),c)*t,e+Math.pow(u,.9)*i,d*.7,u+.15])}for(let p=0;p<o;p++){let f=h[p],u=h[p+1],d=[f[2],f[3],0],x=[u[2],u[3],0];We(n,[[f[0],f[1],s],[f[0],f[1],r],[u[0],u[1],r],[u[0],u[1],s]],[(d[0]+x[0])/2,(d[1]+x[1])/2,0],a,[d,d,x,x]);for(let[m,g]of[[s,-1],[r,1]])We(n,[[f[0],f[1],m],[u[0],u[1],m],[u[0],e-.01,m],[f[0],e-.01,m]],[0,0,g],l)}}var kh=(n,t,e,i,s,r,o,a,l,c)=>{let h=Math.hypot(r-i,o-s)||1,p=-(o-s)/h*a,f=(r-i)/h*a;tr(n,...t>0?[e,e+l]:[-e-l,-e],[[i+p,s+f],[r+p,o+f],[r-p,o-f],[i-p,s-f]],c)};function F_(n){let t=new Ne,e=y("#54463f"),i=y("#8a7a70"),s=y("#1d1b1a"),r=y("#8d6a3c"),o=n?12:6;for(let a of[1,-1]){let l=(h,p)=>a>0?[h,p]:[-p,-h],c=(h,p,f,u)=>tr(t,...l(h,p),f,u);c(1.02,1.2,[[-.62,.66],[.62,.66],[.62,.84],[-.62,.84]],e),c(1.02,1.2,[[-.55,.2],[.55,.2],[.55,.34],[-.55,.34]],e);for(let h of[1,-1]){let p=f=>f.map(u=>[u[0]*h,u[1]]);c(1.02,1.2,p([[.6,.66],[.6,.84],[1.3,.72],[1.3,.58]]),e),c(1.02,1.2,p([[.42,.2],[.42,.68],[.6,.68],[.6,.3]]),e),c(1.02,1.18,p([[.5,.2],[.58,.34],[.86,.6],[.94,.5]]),e),On(t,...l(1,1.24),er,h*qh,.15,o,e,i),On(t,...l(1.24,1.27),er,h*qh,.09,o,i,s)}for(let h of[-.26,0,.26])for(let p=0;p<(n?4:2);p++)Zn(t,a*1.12,h,.35+p*.08,.39+p*.08,.11,o,p%2?i:r)}t.box(ft,-1.1,1.1,.5,.8,-.24,.24,e);for(let a of[1,-1])t.box(ft,-.85,.85,.36,.46,a*.5-.06,a*.5+.06,s);return t.box(ft,-.2,.2,.8,.95,-.2,.2,s),t}function O_(n,t,e){let i=new Ne,s=new Ne,r=new Ne,o=new Ne,a=new Ne,l=[],c=M=>y(M),h=n.t,p=P0/2,f=.85,u=-p+f,d=p-f,x=1.52,m=d-u,g=h==="ds",A=c("#E9B622"),F=c("#33353B"),L=c(g?"#8E3A30":"#33353B"),U=c("#15181d"),E=t?14:8,b=[1,-1],w=M=>b.forEach(M),$=(M,R,W,O=[-1.36,-.5,.5,1.36])=>{for(let z of O)s.box(ft,z-.025,z+.025,en,W,M-.025,M+.025,A);for(let z of[Pt(en,W,.5),W])s.box(ft,O[0],O[O.length-1],z-.025,z+.025,M-.025,M+.025,A);w(z=>{for(let C of[Pt(en,W,.5),W])s.box(ft,z*1.36-.025,z*1.36+.025,C-.025,C+.025,Math.min(M,R),Math.max(M,R),A)})},q=M=>{for(let R of[-1,1])$(R*(p-.12),R*(d+.06),M)};s.box(ft,-.34,.34,.86,en,-p+.05,p-.05,F),w(M=>s.box(ft,...M>0?[1.28,1.46]:[-1.46,-1.28],.95,en,-p+.08,p-.08,L));for(let M of[-1,1])s.box(ft,-1.46,1.46,.88,en,...M>0?[p-.28,p-.02]:[-p+.02,-p+.28],L);s.box(ft,-1.4,1.4,en-.05,en,-p+.1,p-.1,nt(L,.8));for(let M of[-Bh,Bh])s.box(ft,-1.3,1.3,.92,1.16,M-.22,M+.22,F);va(s,-p,-1,t,1.15),va(s,p,1,t,1.15),h!=="boxn"&&h!=="bcfc"&&(zu(s,.72,[[-1.3,.02],[-1.28,.2],[-1.15,.27],[.5,.27],[.63,.2],[.65,.02]],Array.from({length:E+1},(M,R)=>R/E*6.2832),()=>c("#54504E")),s.box(ft,-.9,.9,.6,.95,1.1,1.35,F));{let M=h==="boxn"||h==="bcfc"?u+.5:m*.14,R=h==="boxn"||h==="bcfc"?1.45:.82,W=.3,O=c(g?"#E0A820":"#B5382E");w(z=>{for(let C=0;C<10;C++){let G=C/10*6.2832,X=(C+1)/10*6.2832;kh(s,z,1.56,M+Math.cos(G)*W,R+Math.sin(G)*W,M+Math.cos(X)*W,R+Math.sin(X)*W,.022,.04,O)}kh(s,z,1.56,M-W,R,M+W,R,.018,.03,O),kh(s,z,1.56,M,R-W,M,R+W,.018,.03,O),On(s,...z>0?[1.4,1.6]:[-1.6,-1.4],R,M,.04,6,F)})}let B=(M,R,W=x)=>{w(O=>Ve(i,O,W,u,d,en,M,R));for(let[O,z]of[[u,-1],[d,1]])We(i,[[-W,en,O],[W,en,O],[W,M,O],[-W,M,O]],[0,0,z],nt(R,.92))},N=(M,R,W,O,z=.06,C=.055)=>w(G=>s.box(ft,...G>0?[x,x+C]:[-x-C,-x],R,W,M-z,M+z,O)),k=(M,R,W=.62)=>{l.push([0,M,M+W*3.1,R,R+W,"a"+n.i])};if(h==="bcn"){let M=c("#A63A32"),R=nt(M,.66),W=3.42,O=-1.3,z=1.3;B(W,M),ma(i,x+.04,W,.56,u-.05,d+.05,t?14:8,c("#A9ACB0"),nt(M,.9),.6);for(let C=1;C<12;C++){let G=u+C*m/12;ma(s,x+.05,W+.012,.565,G-.025,G+.025,t?10:6,c("#85888d"),c("#85888d"),.6)}t&&w(C=>{for(let G=1;G<11;G++)Ve(s,C,x+.004,u,d,en+G*(W-en)/11-.008,en+G*(W-en)/11+.008,nt(M,.82))});for(let C=0;C<=5;C++)for(let G of[u+C*(O-u)/5,z+C*(d-z)/5])N(Je(G,u+.06,d-.06),en,W,R);w(C=>{let G=(X,lt)=>C>0?[x+X,x+lt]:[-x-lt,-x-X];s.box(ft,...G(0,.06),en+.06,W-.08,O+.1,z-.1,ni(M,[1,1,1],.05)),s.box(ft,...G(.02,.09),W-.1,W-.02,O-.5,z+.5,R),s.box(ft,...G(.02,.09),en,en+.07,O-.5,z+.5,R);for(let X of[-.012,0])Ve(s,C,x+.064,X-.012,X+.014,en+.07,W-.1,R);Ve(s,C,x+.064,O+.1,z-.1,2.28,2.32,R);for(let X of[-.22,.18])s.box(ft,...G(.06,.1),2,2.75,X-.02,X+.02,c("#D8C6B8")),s.box(ft,...G(.06,.1),2.3,2.36,X-.16,X+.16,c("#D8C6B8"));for(let X of[u+.2,d-1.05])Ve(s,C,x+.065,X,X+.85,1.48,1.64,A)});for(let[C,G]of[[u,-1],[d,1]])for(let X of[-.75,0,.75])s.box(ft,X-.05,X+.05,en,W,...G>0?[C,C+.05]:[C-.05,C],R);q(2.95),k(u+1.35,2.42)}else if(h==="tank"){let W=Math.asin(.15),O=[];{let ht=t?14:8;for(let bt=0;bt<=ht;bt++)O.push(W+bt/ht*(Math.PI-2*W));O.push(Math.PI+W);for(let bt=1;bt<=ht;bt++)O.push(Math.PI+W+bt/ht*(Math.PI-2*W));O.push(2*Math.PI+W)}let z=c("#F3F1EC"),C=c("#E5641E"),G=[[0,.002],[.03,.35],[.12,.72],[.28,1],[.5,1.2],[.75,1.3]],X=ht=>u-.05+ht,lt=ht=>d+.05-ht;zu(i,2.72,[...G.map(ht=>[X(ht[0]),ht[1]*1.3/1.3]),...[...G].reverse().map(ht=>[lt(ht[0]),ht[1]*1.3/1.3])],O,(ht,bt)=>Math.abs(ht)<.14&&Math.abs(bt)<d-.5?C:z);let _t=Array.from({length:(t?24:14)+1},(ht,bt)=>bt/(t?24:14)*6.2832);for(let ht of[.16,.36,.64,.84]){let bt=u+m*ht;zu(s,2.72,[[bt-.07,1.3],[bt-.065,1.3+.022],[bt+.065,1.3+.022],[bt+.07,1.3]],_t,()=>c("#B9BCC1"))}for(let ht of[.16,.84]){let bt=u+m*ht;w(Rt=>tr(s,...Rt>0?[.55,1.2]:[-1.2,-.55],[[bt-.38,en],[bt+.38,en],[bt+.2,1.95],[bt-.2,1.95]],c("#4A4D53")))}let st=2.72+1.3,yt=c("#A6AAB0");Zn(s,0,0,st-.1,st+.28,.42,E,c("#C3C6CB"),c("#8E9298")),Zn(s,0,0,st+.2,st+.25,.5,E,c("#8E9298")),s.box(ft,-.5,.5,st-.02,st+.03,-3.6,3.6,c("#8f939a"));for(let ht of[-.5,.5])for(let[bt,Rt]of[[-3.6,-.7],[.7,3.6]]){for(let ot of[.24,.45])s.box(ft,ht-.018,ht+.018,st+ot-.018,st+ot+.018,bt,Rt,yt);for(let ot of[bt,(bt+Rt)/2,Rt])s.box(ft,ht-.018,ht+.018,st-.1,st+.45,ot-.018,ot+.018,yt)}w(ht=>{let bt=Rt=>ht>0?[1.4000000000000001+Rt,1.44+Rt]:[-1.44-Rt,-1.4000000000000001-Rt];for(let Rt of[-.22,.22])s.box(ft,...bt(0),en,2.72+.75,Rt-.02,Rt+.02,yt);for(let Rt=0;Rt<9;Rt++)s.box(ft,...bt(0),en+.15+Rt*.26,en+.18+Rt*.26,-.22,.22,yt);for(let Rt of[-.22,.22]){let ot=[[ht*1.42,3.47],[ht*.9359999999999999,3.838],[ht*.5,st+.02]];for(let Tt=0;Tt<2;Tt++){let[Z,rt]=[ot[Tt],ot[Tt+1]];We(s,[[Z[0],Z[1],Rt-.02],[Z[0],Z[1],Rt+.02],[rt[0],rt[1],Rt+.02],[rt[0],rt[1],Rt-.02]],[ht*.5,.8,0],yt)}}}),q(2.35),l.push([0,u+m*.2,u+m*.2+1.75,2.72+.28,2.72+.86,"b"+n.i,1.3-.02]),l.push([0,u+m*.7,u+m*.7+1.1,2.72-.5,2.72+.5,"h"+n.hz,1.3+.045])}else if(h==="ds"){let R=en+.02,W=m/2-.04,O=1.22,z=t?24:10;for(let C=0;C<2;C++)for(let G=0;G<2;G++){let X=c(n.cs[C][G]),lt=nt(X,.62),_t=C?u:u+W+.08,st=_t+W,yt=R+G*2.6,ht=yt+2.6-.02,bt=.05,Rt=[];for(let ot=0;ot<z;ot++){let Tt=(st-_t-.24)/z,Z=_t+.12+ot*Tt;Rt.push([Z,O],[Z+Tt*.3,O],[Z+Tt*.5,O-bt],[Z+Tt*.8,O-bt])}if(Rt.push([st-.12,O]),w(ot=>{for(let Tt=0;Tt<Rt.length-1;Tt++){let Z=Rt[Tt],rt=Rt[Tt+1],wt=(Z[1]-rt[1])/Math.max(.001,rt[0]-Z[0]);We(i,[[ot*Z[1],yt+.12,Z[0]],[ot*rt[1],yt+.12,rt[0]],[ot*rt[1],ht-.1,rt[0]],[ot*Z[1],ht-.1,Z[0]]],[ot,0,wt],Z[1]<O&&rt[1]<O?nt(X,.9):X)}for(let[Tt,Z]of[[yt,yt+.13],[ht-.11,ht]])s.box(ft,...ot>0?[O-.08,O+.012]:[-O-.012,-O+.08],Tt,Z,_t,st,lt);for(let Tt of[_t,st-.13])s.box(ft,...ot>0?[O-.1,O+.014]:[-O-.014,-O+.1],yt,ht,Tt,Tt+.13,lt);for(let Tt of[_t-.005,st-.165])for(let Z of[yt-.005,ht-.1])s.box(ft,...ot>0?[O-.12,O+.022]:[-O-.022,-O+.12],Z,Z+.11,Tt,Tt+.17,U)}),i.box(ft,-O+.05,O-.05,ht-.05,ht-.015,_t+.02,st-.02,X),t)for(let ot=1;ot<14;ot++){let Tt=Pt(_t,st,ot/14);s.box(ft,-O+.12,O-.12,ht-.02,ht+.006,Tt-.07,Tt+.07,nt(X,.86))}for(let[ot,Tt]of[[_t,-1],[st,1]]){We(i,[[-O+.05,yt,ot+Tt*-.03],[O-.05,yt,ot+Tt*-.03],[O-.05,ht,ot+Tt*-.03],[-O+.05,ht,ot+Tt*-.03]],[0,0,Tt],nt(X,.92));for(let Z of[[yt,yt+.13],[ht-.11,ht]])s.box(ft,-O,O,...Z,...Tt>0?[ot-.04,ot]:[ot,ot+.04],lt);if(Tt>0){s.box(ft,-.02,.02,yt+.13,ht-.1,ot-.03,ot-.01,U);for(let Z of[-.85,-.35,.35,.85])s.box(ft,Z-.025,Z+.025,yt+.1,ht-.08,ot-.02,ot+.035,c("#b9bec6"))}}n.nm[C][G]&&l.push([0,_t+.5,_t+.5+W*.62,yt+1,yt+1.75,"n"+n.nm[C][G]+(n.dk[C][G]?1:0),O+.02])}for(let C=0;C<7;C++){let G=Pt(u+.1,d-.1,C/6);w(X=>s.box(ft,...X>0?[1.2,1.5]:[-1.5,-1.2],en-.14,en+.06,G-.1,G+.1,A))}for(let C of[-1,1])$(C*(p-.12),C*(d+.1),2.3)}else if(h==="boxn"){let M=c("#4A7296"),R=ni(M,[1,1,1],.12),W=nt(M,.66),O=3.62,z=2.12,C=1.5,G=(n.ore?["#7E4028","#5E2E1C","#9A5638"]:["#24262B","#15161A","#3C4048"]).map(c);w(bt=>Ve(i,bt,C,u,d,z,O,M));for(let[bt,Rt]of[[u,-1],[d,1]])We(i,[[-C,z,bt],[C,z,bt],[C,O,bt],[-C,O,bt]],[0,0,Rt],nt(M,.94));w(bt=>{Ve(s,bt,C+.004,u,d,z-.02,z+.1,W);for(let Rt=0;Rt<6;Rt++){let ot=u+Rt*m/6,Tt=ot+m/6;kh(s,bt,C,...Rt%2?[ot,O-.1,Tt,z+.12]:[ot,z+.12,Tt,O-.1],.085,.055,R)}for(let Rt=0;Rt<=6;Rt++){let ot=Je(u+Rt*m/6,u+.09,d-.09);s.box(ft,...bt>0?[C,C+.1]:[-C-.1,-C],z-.05,O,ot-.09,ot+.09,W)}s.box(ft,...bt>0?[C-.08,C+.12]:[-C-.12,-C+.08],O-.05,O+.07,u-.08,d+.08,R);for(let Rt of[u+.15,d-.95])Ve(s,bt,C+.06,Rt,Rt+.8,2.52,2.66,A)});for(let[bt,Rt]of[[u,-1],[d,1]]){s.box(ft,-C-.1,C+.1,O-.05,O+.07,bt-.08,bt+.08,R);for(let ot of[-.9,0,.9])s.box(ft,ot-.06,ot+.06,z,O,...Rt>0?[bt,bt+.07]:[bt-.07,bt],W)}let X=.62,lt=.5,_t=.95,st=nt(M,.72),yt=[-3.08,0,3.08],ht=[u+.2,-1.54,1.54,d-.2];yt.forEach((bt,Rt)=>{let ot=ht[Rt],Tt=ht[Rt+1];w(Z=>We(i,[[Z*C,z,ot],[Z*C,z,Tt],[Z*_t,X,bt+lt],[Z*_t,X,bt-lt]],[Z,-.3,0],st)),We(i,[[-C,z,ot],[C,z,ot],[_t,X,bt-lt],[-_t,X,bt-lt]],[0,-.3,-1],nt(st,.85)),We(i,[[-C,z,Tt],[C,z,Tt],[_t,X,bt+lt],[-_t,X,bt+lt]],[0,-.3,1],nt(st,.85)),s.box(ft,-_t-.1,_t+.1,X-.2,X+.08,bt-lt-.06,bt+lt+.06,c("#6A5B52")),w(Z=>On(s,...Z>0?[_t+.08,_t+.22]:[-_t-.22,-_t-.08],X-.06,bt,.13,E,c("#A89A8E")))});for(let[bt,Rt]of[[u,-1],[d,1]])for(let ot of[-1.3,1.3])tr(s,ot-.05,ot+.05,[[bt-.04,en],[bt+.04,en],[bt+.04,z],[bt-.04,z]],W);{let bt=t?54:24,Rt=t?10:6,ot=(Z,rt)=>{let wt=Z/bt,it=rt/Rt*2-1,Ut=Math.min(1,Math.min(wt,1-wt)*14);return O-.1+(.1+.34*Math.abs(Math.sin(wt*Math.PI*3))*(1-it*it*.75)+.16*Ke(Z*31+rt,n.i*7+3)*(1-it*it*.4))*Ut},Tt=(Z,rt)=>[(rt/Rt*2-1)*(C-.06),ot(Z,rt),Pt(u+.06,d-.06,Z/bt)];for(let Z=0;Z<bt;Z++)for(let rt=0;rt<Rt;rt++){let wt=G[Math.floor(Ke(Z*7+rt,n.i)*3)],it=Tt(Z,rt),Ut=Tt(Z,rt+1),Ft=Tt(Z+1,rt+1),Vt=Tt(Z+1,rt);i.up(it,Ut,Ft,Vt,wt)}}q(2.35),l.push([0,u+.3,u+2.1,3,3.56,"a"+n.i,C+.012])}else if(h==="acr"){let M=c("#2E5A8A"),R=c("#1E3E66"),W=c("#244A74"),O=3.95;B(O,M),ma(i,x+.02,O,.3,u,d,t?10:6,nt(M,1.1),M,.6);for(let z=0;z<=14;z++)N(Je(u+z*m/14,u+.06,d-.06),en,O,W,.05);w(z=>{let C=z>0?[x,x+.075]:[-x-.075,-x];s.box(ft,...C,2.5,2.66,u,d,R),s.box(ft,...C,O-.12,O,u,d,R);for(let G=0;G<14;G++)for(let[X,lt]of[[1.72,2.36],[2.95,3.62]]){if(G>0&&G<3&&X>2)continue;let _t=u+G*m/14+.12,st=u+(G+1)*m/14-.12,yt=t?4:2;for(let ht=0;ht<yt;ht++)Ve(s,z,x+.006,_t,st,Pt(X,lt,ht/yt),Pt(X,lt,(ht+.55)/yt),U)}}),l.push([0,u+1.35,u+3.1,2.98,3.6,"a"+n.i]);for(let[z,C]of[[u,-1],[d,1]]){s.box(ft,-.02,.02,en,O,...C>0?[z,z+.03]:[z-.03,z],U);for(let G of[-.7,.7])s.box(ft,G-.03,G+.03,en+.1,O-.1,...C>0?[z,z+.07]:[z-.07,z],c("#9fb3c8"))}q(2.3)}else if(h==="bcfc"){let M=c("#8E9298"),R=c("#74787E"),W=3.3,O=2.05;w(X=>Ve(i,X,x,u,d,O,W,M));for(let[X,lt]of[[u,-1],[d,1]])We(i,[[-x,O,X],[x,O,X],[x,W,X],[-x,W,X]],[0,0,lt],nt(M,.92));ma(i,x,W,.6,u,d,t?14:8,ni(M,[1,1,1],.12),nt(M,.92),.75);for(let X=0;X<=8;X++)N(Je(u+X*m/8,u+.06,d-.06),O,W,R);let z=[-3.3,0,3.3],C=[u+.2,-1.65,1.65,d-.2],G=.66;z.forEach((X,lt)=>{let _t=C[lt],st=C[lt+1],yt=nt(M,.8);w(ht=>We(i,[[ht*x,O,_t],[ht*x,O,st],[ht*.8,G,X+.35],[ht*.8,G,X-.35]],[ht,-.3,0],yt)),We(i,[[-x,O,_t],[x,O,_t],[.8,G,X-.35],[-.8,G,X-.35]],[0,-.3,-1],nt(yt,.85)),We(i,[[-x,O,st],[x,O,st],[.8,G,X+.35],[-.8,G,X+.35]],[0,-.3,1],nt(yt,.85)),On(s,-1.1,1.1,G-.04,X,.14,E,c("#55585F")),Zn(s,0,X,W+.52,W+.72,.34,E,c("#6f737a"),c("#5b5f66"))}),s.box(ft,-.75,-.45,W+.58,W+.62,u+.2,d-.2,c("#5b5f66")),s.box(ft,.45,.75,W+.58,W+.62,u+.2,d-.2,c("#5b5f66"));for(let[X,lt]of[[u,-1],[d,1]])for(let _t of[-1.3,1.3])tr(s,_t-.05,_t+.05,[[X-.04,en],[X+.04,en],[X+.04,O],[X-.04,O]],R);q(2.35),l.push([0,u+.3,u+1.9,2.5,3.05,"a"+n.i])}else if(h==="vpu"){let M=c("#8E3A26"),R=c("#6E2A1A"),W=3.5;B(W,M),ma(i,x+.02,W,.48,u-.03,d+.03,t?14:8,c("#8d9096"),nt(M,.9),.65),w(O=>{let z=(C,G)=>O>0?[x+C,x+G]:[-x-G,-x-C];Ve(s,O,x+.004,u,d,3.16,3.3,c("#F2C230"));for(let C of[.3,.7]){let G=u+m*C;s.box(ft,...z(0,.05),en+.05,3.02,G-1.2,G+1.2,R),s.box(ft,...z(.02,.08),3.02,3.1,G-1.9,G+1.9,nt(R,.8)),Ve(s,O,x+.055,G-.015,G+.015,en+.08,3,U);for(let X of[-.15,.15])s.box(ft,...z(.05,.09),1.95,2.5,G+X-.02,G+X+.02,c("#D8C6B8"));if(t)for(let X=1;X<8;X++)for(let lt of[-1.15,.05])Ve(s,O,x+.054,G+lt,G+lt+1.1,en+.05+X*.23,en+.066+X*.23,nt(R,.8))}for(let C of[.06,.5,.94]){let G=u+m*C;for(let X=0;X<4;X++)Ve(s,O,x+.006,G-.35,G+.35,2.75+X*.09,2.8+X*.09,U)}});for(let[O,z]of[[u,-1],[d,1]])for(let C of[-.75,0,.75])s.box(ft,C-.05,C+.05,en,W,...z>0?[O,O+.05]:[O-.05,O],R);q(2.3),l.push([0,-1.45,1.45,2.35,2.85,"k"])}else{let M=c("#A63A32"),R=p-3.05,W=3.5,O=[[-R+.75,-R+2],[R-2,R-.75]];w(z=>Ve(i,z,x,-R,R,en,W,M));for(let z of[-1,1])We(i,[[-x,en,z*R],[x,en,z*R],[x,W,z*R],[-x,W,z*R]],[0,0,z],nt(M,.92));ma(i,x+.12,W,.42,-p+.05,p-.05,t?14:8,c("#A9ACB1"),c("#8f9297"),.6),We(i,[[-x-.1,W,-p+.06],[x+.1,W,-p+.06],[x+.1,W,p-.06],[-x-.1,W,p-.06]],[0,-1,0],c("#d9d5c8")),Zn(s,.5,R-1,W+.3,W+.8,.1,8,c("#3E4046"));for(let z=0;z<=9;z++)N(Je(-R+z*2*R/9,-R+.05,R-.05),en,W,nt(M,.8),.03,.02);w(z=>{Ve(s,z,x+.03,-R,R,1.62,1.74,A);for(let[C,G]of O)Hn(s,z,x+.032,xi(C-.07,G+.07,2.18,3.17,.06),c("#E8E4D8")),Hn(r,z,x+.038,xi(C,G,2.25,3.1,.05),c("#0d131a")),Hn(o,z,x+.044,xi(C+.03,G-.03,2.28,3.07,.05),nt([1,.83,.52],.75));s.box(ft,...z>0?[x+.02,x+.05]:[-x-.05,-x-.02],en+.04,3.22,-.6,.6,nt(M,.76)),Hn(r,z,x+.056,xi(-.34,.34,2.45,3.05,.05),c("#0d131a")),Hn(o,z,x+.062,xi(-.31,.31,2.48,3.02,.05),nt([1,.83,.52],.75));for(let C of[-.72,.72])Zn(s,z*(x+.07),C,1.4,2.9,.02,5,A);for(let C of[.5,.82])s.box(ft,...z>0?[1.2,1.58]:[-1.58,-1.2],C-.03,C,-.6,.6,c("#7C7F85"))});for(let z of[-1,1]){s.box(ft,-.42,.42,en,3.2,...z>0?[R,R+.03]:[-R-.03,-R],nt(M,.76));{let G=z*(R+.035);We(r,[[-.25,2.4,G],[.25,2.4,G],[.25,3,G],[-.25,3,G]],[0,0,z],c("#0d131a")),We(o,[[-.23,2.42,G+z*.006],[.23,2.42,G+z*.006],[.23,2.98,G+z*.006],[-.23,2.98,G+z*.006]],[0,0,z],[.8,.66,.42])}let C=z*(p-.14);for(let G of[-1.42,1.42])s.box(ft,G-.035,G+.035,en,W+.02,C-.035,C+.035,A);for(let G of[-.95,-.48,0,.48,.95])s.box(ft,G-.02,G+.02,en,2.25,C-.02,C+.02,A);for(let G of[1.75,2.25])s.box(ft,-1.42,1.42,G-.025,G+.025,C-.025,C+.025,A);w(G=>{for(let X of[1.75,2.25])s.box(ft,G*1.42-.025,G*1.42+.025,X-.025,X+.025,Math.min(C,z*(R+.9)),Math.max(C,z*(R+.9)),A);for(let X=0;X<3;X++){let lt=Pt(C,z*(R+.9),(X+1)/3);s.box(ft,G*1.42-.02,G*1.42+.02,en,2.25,lt-.02,lt+.02,A)}})}{let z=0;cs(s,{x:.75,y:en,z:p-1.3,rx:1,rz:0},()=>[.3,.35,.4,.6,.5,.9][z++%6])}if(e){let z=p;s.box(ft,-.14,.14,2.36,2.68,z-.12,z-.02,U),a.box(ft,-.1,.1,2.42,2.62,z-.02,z,[1,1,1]);for(let C of[-1.25,1.25])s.box(ft,C-.12,C+.12,1.34,1.6,z-.08,z,U),a.box(ft,C-.08,C+.08,1.39,1.55,z,z+.02,[1,1,1]);s.box(ft,.5,1.1,2.42,2.92,z-.1,z-.06,c("#F2C230"));for(let[C,G,X,lt]of[[.57,.63,2.5,2.84],[.57,.75,2.5,2.56]])s.box(ft,C,G,X,lt,z-.06,z-.05,U);{let C=(G,X)=>[G,X,z-.05];We(s,[C(.8,2.84),C(.86,2.84),C(.94,2.5),C(.9,2.5)],[0,0,1],U),We(s,[C(.98,2.84),C(1.04,2.84),C(.94,2.5),C(.9,2.5)],[0,0,1],U)}}l.push([0,-R+2.15,-R+3.6,2,2.4,"g"]),l.push([0,R-3.35,R-2.15,2,2.4,"v"])}return{body:i,det:s,gls:r,glow:o,tail:a,bg:[-Bh,Bh],mk:l.map(M=>[M[1],M[2],M[3],M[4],M[5],M[6]||x+.06])}}function B_(n){let t=new Map;for(let r of n){let o="rgba(255,255,255,.9)",a="rgba(30,34,40,.88)";r.t==="tank"?(t.set("b"+r.i,["BTPN",r.no,a]),t.set("h"+r.hz,[r.hz,null,"#15161A","#F28C28"])):r.t==="ds"?r.nm.forEach((l,c)=>l.forEach((h,p)=>{h&&t.set("n"+h+(r.dk[c][p]?1:0),[h,null,r.dk[c][p]?a:o])})):r.t==="vpu"?t.set("k",["KISAN RAIL",null,o]):r.t==="brk"?(t.set("g",["GUARD",null,o]),t.set("v",["BVZI",null,o])):t.set("a"+r.i,[{bcn:"BCNA",boxn:"BOBRN",acr:"BCACBM",bcfc:"BCFC"}[r.t],r.no,r.t==="bcfc"?a:o])}let e=Math.ceil(t.size/4),i=new Map,s=ls(1024,e*96,r=>{let o=0;r.textBaseline="middle";for(let[a,[l,c,h,p]]of t){let f=o%4*256,u=Math.floor(o/4)*96;i.set(a,[f/1024,1-(u+96)/(e*96),(f+256)/1024,1-u/(e*96)]),o++,p&&(r.fillStyle="#15161A",r.fillRect(f+1,u+1,254,94),r.fillStyle=p,r.fillRect(f+8,u+6,240,84)),r.fillStyle=h,r.textAlign=c?"left":"center";let d=(x,m,g,A)=>{r.font=`${A} ${g}px "IBM Plex Sans",sans-serif`,r.fillText(x,c?f+4:f+128,m,246)};c?(d(l,u+32,54,700),d(c,u+76,32,600)):d(l,u+50,p?74:58,700)}});return s.anisotropy=8,{t:s,at:i}}function k_(n,t){let e=[],i=[],s=[];for(let[o,a,l,c,h,p]of n){let f=t.get(h);if(f)for(let u of[1,-1]){let[d,x]=u>0?[a,o]:[o,a],m=[[l,d,f[0],f[1]],[l,x,f[2],f[1]],[c,x,f[2],f[3]],[c,d,f[0],f[3]]];for(let g of[0,1,2,0,2,3])e.push(u*p,m[g][0],m[g][1]),i.push(u,0,0),s.push(m[g][2],m[g][3])}}if(!e.length)return null;let r=new Yn;return r.setAttribute("position",new hn(e,3)),r.setAttribute("normal",new hn(i,3)),r.setAttribute("uv",new hn(s,2)),r}function z_(n){let t=n.kind==="metro",e=n.S||{},i=n.c||[],s=n.s||"band",[r,o]=i,a=(u,d,x)=>[u,d,u,d,x],l=t?{band:[a(.66,.77,r),a(.79,.825,o)],twin:[a(.62,.68,r),a(.71,.77,o)],skirt:[a(.7,.93,r),a(.64,.675,o)],roof:[a(.15,.17,r),a(.74,.79,o),a(.81,.84,r)],split:[a(.6,.65,o)],wave:[[.56,.66,.76,.86,r],[.68,.715,.88,.915,o]]}[s]:e.ac?[a(.605,.68,e.line),a(.82,.85,e.line)]:[a(.65,.672,e.line)];if(n.kind==="mu"){let u=Yh(e),d=y("#aeb4bb");return{me:!1,L:20.8,n:n.n,d:[.27,.73],DH:.92,st:e.bands.map(([x,m,g])=>a(x,x+m,g)),base:x=>x<.15?ni(d,u(0),x<.1?0:.35):u(x),rows:e.g.map(x=>x[0]).filter(x=>x>.2&&x<1),see:!0,ac:!1,door:e.g[e.g.length-1][1],face:e.cab,cf:y(e.cab),dz:n.diesel,NZ:.75,lean:.32,tp:.1}}let c=(n.b||["#F6F8FA","#DDE2E8","#B9C0C9"]).map(y),h=t?null:[e.top,e.top2,e.low,e.low2].map(y),p=t?y(r):null,f=t?u=>u<.15?s==="roof"||s==="split"?p:ni(c[0],y("#c3c9d1"),.5):s==="split"&&u<.6?p:u<.6?ni(c[0],c[1],u/.6):ni(c[1],c[2],(u-.6)/.4):u=>u<.15?ni(y(e.roof),h[0],u<.1?0:.35):u<.62?ni(h[0],h[1],u/.62):ni(h[2],h[3],(u-.62)/.38);return{me:t,L:t?21.6:20.8,n:n.n,d:t?[.2,.5,.8]:[.27,.73],DH:t?.78:.92,st:l,base:f,see:!!e.see,ac:t||!!e.ac,door:t?"#D3D9E0":e.door,face:t?n.f||"#1C2633":e.low,NZ:t?1.75:.75,lean:t?1:.32,tp:t?.2:.1}}function G_(n,t,e,i,s){let r=new Ne,o=new Ne,a=new Ne,l=new Ne,c=new Ne,h=new Ne,p=new Ne,f=new Ne,u=n.L,d=Xh,x=$r,m=qi,g=ot=>m+(1-ot)*x,A=-u/2,F=u/2,L=t<0?A+n.NZ:A,U=t>0?F-n.NZ:F,E=n.d.map(ot=>A+u*ot),b=n.DH,w=(ot,Tt=0)=>Ke(ot*7+s*31,Tt+3),$=y("#15181d"),q=y("#2c3037"),B=y("#5d646e"),N=y("#0d131a"),k=Kr-.06,M=g(n.me?.13:.19),R=ot=>1-(ot-m)/x,W=(ot,Tt)=>Pt(ot[0],ot[2],(Tt-A)/u),O=(ot,Tt)=>Pt(ot[1],ot[3],(Tt-A)/u),z=(ot,Tt,Z,rt,wt)=>{for(let it of n.st)Hn(ot,Tt,Z,[[rt,g(O(it,rt))],[wt,g(O(it,wt))],[wt,g(W(it,wt))],[rt,g(W(it,rt))]],y(it[4]))},C=[.15,.3,.45,.6,.62,.8,1,...n.rows||[]].sort((ot,Tt)=>ot-Tt);{let ot=[...C,R(k),R(M)].filter(Z=>Z>=.15).sort((Z,rt)=>Z-rt),Tt=[L,...E.flatMap(Z=>[Z-b,Z+b]),U];for(let Z of[1,-1]){for(let rt=0;rt<ot.length-1;rt++){let wt=g(ot[rt+1]),it=g(ot[rt]);if(!(it-wt<.004))for(let Ut=0;Ut<Tt.length-1;Ut++)Ut%2&&(wt+it)/2>k&&(wt+it)/2<M||Ve(r,Z,d,Tt[Ut],Tt[Ut+1],wt,it,n.base((ot[rt]+ot[rt+1])/2))}for(let rt=0;rt<Tt.length-1;rt+=2)z(o,Z,d+.004,Tt[rt],Tt[rt+1]);Ve(o,Z,d+.006,L,U,m,m+.07,q),o.box(ft,...Z>0?[d-.02,d+.035]:[-d-.035,-d+.02],g(.15)-.025,g(.15)+.02,L,U,nt(n.base(.1),.75))}We(r,[[-d,m,A],[d,m,A],[d,m,F],[-d,m,F]],[0,-1,0],$)}let G=e?9:5,X=[],lt=t>0?F:A,_t=[...new Set([...n.rows||[],1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...n.st.flatMap(ot=>[W(ot,lt),O(ot,lt)])])].filter(ot=>ot>=.15).sort((ot,Tt)=>Tt-ot);for(let ot of _t)X.push([d,g(ot),1,0,ot]);for(let ot=1;ot<G*2;ot++){let Tt=ot/(G*2)*Math.PI,Z=Math.sin(Tt),rt=Math.cos(Tt);X.push([Math.sign(rt)*Math.pow(Math.abs(rt),.72)*d,g(.15)+Math.pow(Z,.86)*x*.15,rt*.9,Z+.12,.15-Z*.15])}for(let ot of[..._t].reverse())X.push([-d,g(ot),-1,0,ot]);for(let ot=0;ot<X.length-1;ot++){let Tt=X[ot],Z=X[ot+1],rt=(Tt[4]+Z[4])/2;rt<.15&&We(r,[[Tt[0],Tt[1],L],[Tt[0],Tt[1],U],[Z[0],Z[1],U],[Z[0],Z[1],L]],[Tt[2]+Z[2],Tt[3]+Z[3],0],n.base(rt),[[Tt[2],Tt[3],0],[Tt[2],Tt[3],0],[Z[2],Z[3],0],[Z[2],Z[3],0]]);for(let[wt,it]of[[A,-1],[F,1]])it!==t&&We(r,[[Tt[0],Tt[1],wt],[Z[0],Z[1],wt],[Z[0],m,wt],[Tt[0],m,wt]],[0,0,it],nt(n.base(.9),.8))}if(t){let ot=t<0?L:U,Tt=t<0?A:F,Z=Nt=>(Nt-m)/x,rt=Nt=>{for(let Mt of n.st)if(Nt>=W(Mt,Tt)&&Nt<O(Mt,Tt))return y(Mt[4]);return n.base(Nt)},wt=e?8:4,it=(Nt,Mt)=>{let H=1-Math.cos(Mt*Math.PI/2),zt=Math.sin(Mt*Math.PI/2);return[Nt[0]*(1-n.tp*H),m+(Nt[1]-m)*(1-.035*H*Z(Nt[1])),ot+t*(n.NZ*zt-n.lean*Z(Nt[1])*zt*zt)]},Ut=(Nt,Mt)=>{let H=Math.sin(Mt*Math.PI/2);return[Nt[2]*(1-H*.8),Nt[3]*(1-H*.8)+H*.15,t*H]},Ft=y(n.face);for(let Nt=0;Nt<wt;Nt++)for(let Mt=0;Mt<X.length-1;Mt++){let H=X[Mt],zt=X[Mt+1],te=Nt/wt,ue=(Nt+1)/wt,ce=(H[4]+zt[4])/2,Te=n.me&&ce>.06&&ce<.56&&te>=.24||n.cf&&ce>.13&&te>=.24?Ft:rt(ce);We(r,[it(H,te),it(H,ue),it(zt,ue),it(zt,te)],[H[2]+zt[2],H[3]+zt[3],t*(te+ue)*.6],Te,[Ut(H,te),Ut(H,ue),Ut(zt,ue),Ut(zt,te)])}let Vt=X.length-1,kt=[0,.12,t];for(let Nt=0;Nt<Vt/2-.5;Nt++){let Mt=X[Nt],H=X[Nt+1],zt=X[Vt-Nt-1],te=X[Vt-Nt],ue=(Mt[4]+H[4])/2;We(r,[it(Mt,1),it(H,1),it(zt,1),it(te,1)],kt,n.me?ue<.56?Ft:rt(ue):n.cf&&ue>.13?Ft:rt(ue))}let Ct=(Nt,Mt,H=.012)=>{let zt=it([Nt/(1-n.tp),g(Mt)],1);return[zt[0],zt[1],zt[2]+t*H]},Xt=(Nt,Mt,H,zt,te,ue,ce)=>{for(let Te of Mt<0&&H>0?[0]:[1,-1]){let _e=Te||1;We(Nt,[Ct(_e*Mt,te,ue),Ct(_e*H,te,ue),Ct(_e*H,zt,ue),Ct(_e*Mt,zt,ue)],kt,ce)}},$t=(Nt,Mt,H,zt,te,ue)=>{for(let ce of[1,-1]){let Te=[],_e=e?14:8;for(let J=0;J<_e;J++){let I=J/_e*6.2832;Te.push(Ct(ce*Mt+Math.cos(I)*zt,H+Math.sin(I)*zt/x,te))}let ye=Ct(ce*Mt,H,te);for(let J=0;J<_e;J++){let I=Te[J],At=Te[(J+1)%_e];We(Nt,[ye,I,At,At],kt,ue)}}};if(n.me)Xt(a,-1.16,1.16,.2,.53,.014,N),Xt(o,-.012,.012,.2,.53,.02,B),Xt(o,-1.1,1.1,.905,.915,.012,B),Xt(a,.62,1.2,.6,.68,.014,N),Xt(p,.7,1.12,.615,.64,.03,[1,1,1]),Xt(f,.7,1.12,.652,.668,.03,[1,1,1]),o.box(ft,-.28,.28,.62,.98,...t<0?[A-.28,A+.4]:[F-.4,F+.28],q),Xt(o,.2,.215,.3,.52,.03,q);else{Xt(o,.04,1.34,.225,.545,.01,B),Xt(a,.08,1.3,.24,.53,.018,N),Xt(o,.5,.52,.36,.53,.03,q),Xt(o,-.02,.02,.2,.93,.014,nt(n.base(.8),.6)),$t(o,1.02,.735,.2,.014,q),$t(p,1.02,.735,.15,.03,[1,1,1]),$t(f,1.02,.86,.085,.03,[1,1,1]),$t(o,.55,.8,.1,.02,y("#2a2d34")),Xt(o,.25,.42,.78,.83,.016,$);let Nt=t<0?A:F;va(o,Nt,t,e,.7);for(let Mt of[1,-1])o.box(ft,Mt*1.1-.5,Mt*1.1+.5,.35,.95,...t<0?[Nt-.02,Nt+.1]:[Nt-.1,Nt+.02],q);for(let Mt of[1,-1]){let H=t<0?L+.12:U-1.3,zt=H+1.18;Ve(o,Mt,d+.006,H-.05,zt+.05,g(.55),g(.215),B),Ve(a,Mt,d+.012,H,zt,g(.535),g(.23),N),Ve(o,Mt,d+.02,H+.57,H+.62,g(.535),g(.23),B)}}n.led={e:t,P:[Ct(-t*.74,.205,.03),Ct(t*.74,.205,.03),Ct(t*.74,.145,.03),Ct(-t*.74,.145,.03)]},n.me&&(n.led.P=[Ct(-t*.7,.185,.03),Ct(t*.7,.185,.03),Ct(t*.7,.12,.03),Ct(-t*.7,.12,.03)]),Xt(o,-.8,.8,n.me?.112:.137,n.me?.192:.213,.016,$)}let st=t?n.led.P:null,yt=0,ht=(ot,Tt,Z,rt,wt)=>{let it=yt++,Ut=g(rt),Ft=g(Z);for(let Vt of[1,-1]){let kt=it*2+(Vt>0?1:0);if(Hn(o,Vt,d+.008,xi(ot-.06,Tt+.06,Ut-.06,Ft+.06,wt===2?.03:.13),B),Hn(a,Vt,d+.014,xi(ot,Tt,Ut,Ft,wt===2?.02:.1),N),w(kt,5)<.94&&Hn(l,Vt,d+.018,xi(ot+.03,Tt-.03,Ut+.03,Ft-.03,.05),nt(n.ac?[.95,.95,.86]:[1,.86,.58],.8)),e){let Xt=Math.max(1,Math.round((Tt-ot)/.62));for(let $t=0;$t<Xt;$t++)if(w(kt,$t)<.8){let Nt=Pt(ot,Tt,($t+.5)/Xt)+(w(kt,$t+20)-.5)*.16,Mt=w(kt,$t+30)<(n.me?.55:.35)?.2:0,H=Ut+.02;Hn(o,Vt,d+.021,xi(Nt-.17,Nt+.17,H,H+.24+Mt,.07),nt(y(ei[w(kt,$t+40)*ei.length|0]),.55)),Hn(o,Vt,d+.021,xi(Nt-.09,Nt+.09,H+.23+Mt,H+.44+Mt,.085,3),nt(y(Ui[w(kt,$t+60)*Ui.length|0]),.65))}}let Ct=y("#cfd5db");if(wt===2)for(let Xt of[.34,.67])Ve(o,Vt,d+.028,ot,Tt,Pt(Ut,Ft,Xt)-.018,Pt(Ut,Ft,Xt)+.018,Ct);if(wt){let Xt=(ot+Tt)/2;Ve(o,Vt,d+.028,Xt-.02,Xt+.02,Ut,Ft,Ct)}}};{let ot=[A+(t<0?n.me?3:99:.12),...E.flatMap(Tt=>[Tt-b-.12,Tt+b+.12]),F-(t>0?n.me?3:99:.12)];for(let Tt=0;Tt<ot.length;Tt+=2){let Z=ot[Tt],rt=ot[Tt+1];if(n.me)rt-Z>.9&&ht(Z+.2,rt-.2,.18,.56,0);else if(rt>Z){let wt=Tt===0||Tt===ot.length-2?2:3,it=1.6;for(let Ut of I0(Z,rt,wt,it))ht(Ut,Ut+it,.245,.525,n.ac?1:2)}}}let bt=y(n.me?"#d8dbde":"#c9c4b4"),Rt=(ot,Tt,Z,rt)=>{let wt=Kr;o.box(ft,ot-.11,ot+.11,wt,wt+.8,Tt-.15,Tt+.15,y("#2b3240")),o.box(ft,ot-.13,ot+.13,wt+.78,wt+1.38,Tt-.2,Tt+.2,y(ei[w(Z,71)*ei.length|0])),o.box(ft,ot-.1,ot+.1,wt+1.42,wt+1.66,Tt-.095,Tt+.095,y(Ui[w(Z,72)*Ui.length|0])),o.box(ft,ot-.11,ot+.11,wt+1.6,wt+1.72,Tt-.105,Tt+.105,$)};if(E.forEach((ot,Tt)=>{for(let Z of[1,-1]){let rt=ot-b,wt=ot+b,it=Z*.5,Ut=Z*d,Ft=[Z,0,0];if(We(o,[[it,k,rt],[it,k,wt],[it,M,wt],[it,M,rt]],Ft,bt),We(l,[[it+Z*.02,k,rt],[it+Z*.02,k,wt],[it+Z*.02,M,wt],[it+Z*.02,M,rt]],Ft,n.ac?[.72,.7,.62]:[.62,.52,.34]),We(o,[[it,k,rt],[Ut,k,rt],[Ut,M,rt],[it,M,rt]],[0,0,1],nt(bt,.8)),We(o,[[it,k,wt],[Ut,k,wt],[Ut,M,wt],[it,M,wt]],[0,0,-1],nt(bt,.8)),We(o,[[it,k,rt],[Ut,k,rt],[Ut,k,wt],[it,k,wt]],[0,1,0],y("#6b655b")),We(o,[[it,M,rt],[Ut,M,rt],[Ut,M,wt],[it,M,wt]],[0,-1,0],nt(bt,.6)),Zn(o,Z*1.05,ot,Kr,M,.022,5,y("#e3b93a")),n.ac)for(let Vt of[-1,1]){let kt=Z>0?o:Vt<0?c:h,Ct=Math.min(ot,ot+Vt*b),Xt=Math.max(ot,ot+Vt*b),$t=d+.03;if(n.me)for(let Nt=0;Nt<C.length-1;Nt++){let Mt=Math.max(g(C[Nt+1]),k-.03),H=Math.min(g(C[Nt]),M+.03);H>Mt&&Ve(kt,Z,$t,Ct,Xt,Mt,H,n.base((C[Nt]+C[Nt+1])/2))}else Ve(kt,Z,$t,Ct,Xt,k-.03,M+.03,y(n.door));n.me&&Ve(kt,Z,$t,Ct,Xt,M-.05,M+.03,n.base(.2)),z(kt,Z,$t+.004,Ct,Xt),Ve(kt,Z,$t+.008,Vt<0?Xt-.025:Ct,Vt<0?Xt:Ct+.025,k,M,$);for(let Nt of[Ct,Xt])Ve(kt,Z,$t+.006,Nt-.012,Nt+.012,k-.03,M+.03,B);Hn(kt,Z,$t+.008,xi(Ct+.13,Xt-.13,g(.55),g(.2),.1),B),Hn(kt,Z,$t+.012,xi(Ct+.17,Xt-.17,g(.54),g(.212),.08),N)}else{for(let Vt of[rt,wt])Ve(o,Z,d+.01,Vt-.07,Vt+.07,k-.05,M+.07,y(n.door));Ve(o,Z,d+.01,rt,wt,M,M+.07,y(n.door)),Ve(o,Z,d+.012,rt,wt,k-.06,k,y("#aeb4bb"));for(let[Vt,kt]of[[-.5,.8],[.5,.8],[0,.45]])w(Tt*9+Vt*4,Z+5)<kt&&Rt(Z*(d-.3+(Vt?0:-.4)),ot+Vt,Tt*9+Vt*4+Z,Z)}}}),n.ac)for(let ot of E)for(let Tt of[1,-1])o.box(ft,...Tt>0?[d,d+.06]:[-d-.06,-d],M+.04,M+.1,ot-b*2,ot+b*2,B);{let ot=g(0),Tt=y("#a5aab1");if(n.ac){for(let rt of[-u*.28,u*.28])if(o.box(ft,-1,1,ot-.12,ot+.2,rt-1.6,rt+1.6,Tt),o.box(ft,-.8,.8,ot+.2,ot+.25,rt-1.4,rt+1.4,y("#8b9098")),e)for(let wt of[-.75,.75])Zn(o,0,rt+wt,ot+.25,ot+.28,.46,14,q)}else for(let rt=0;rt<7;rt++)if(!(i&&Math.abs(rt-3)<2))for(let wt of[-.6,.6])o.box(ft,wt-.16,wt+.16,ot-.14,ot+.07,Pt(A+2.2,F-2.2,rt/6)-.2,Pt(A+2.2,F-2.2,rt/6)+.2,Tt);for(let rt of[-1.05,1.05])o.box(ft,rt-.04,rt+.04,ot-.17,ot-.05,L+.4,U-.4,nt(Tt,.8));if(n.dz&&t){o.box(ft,-.7,.7,ot-.1,ot+.22,-1.6,1.6,y("#5b6068"));for(let rt of[-.8,.8])Zn(o,0,rt,ot+.2,ot+.42,.2,e?12:7,y("#3a3d43"),$)}let Z=n.me?[A+3.9,F-3.9]:[A+3.3,F-3.3];for(let[rt,wt,it,Ut,Ft]of[[Z[0]+2.3,-2.3,1.2,.42,"#4B5058"],[-1.9,1.1,1.25,.36,"#646A73"],[1.5,Z[1]-2.3,1.2,.45,"#4B5058"]])if(o.box(ft,-it,it,Ut,m,rt,wt,y(Ft)),e)for(let Vt of[1,-1])for(let kt=rt+.25;kt<wt-.4;kt+=.5)Ve(o,Vt,it+.005,kt,kt+.3,Ut+.12,.94,nt(y(Ft),.72));for(let rt of[-.95,.95])o.box(ft,rt-.06,rt+.06,.9,m,L+.1,U-.1,q);for(let rt of[-1,1])rt!==t&&o.box(ft,-.2,.2,.6,.92,...rt<0?[A-.34,A+.6]:[F-.6,F+.34],q);return{body:r,det:o,gls:a,glow:l,lA:c,lB:h,lamp:p,tail:f,bg:Z,DC:E,ledP:st}}}function y0(n){let t=new Ne,e=y("#2B2D33"),i=y("#43464e"),s=n?8:4;for(let r=0;r<s;r++){let o=Pt(-Yi/2,Yi/2,r/s),a=Pt(-Yi/2,Yi/2,(r+1)/s),l=r%2?1.46:1.37;t.box(ft,-l,l,r%2?1.32:1.38,r%2?3.74:3.66,o,a,r%2?e:i)}return t}function v0(n,t,e,i,s,r){let o=c=>t*(c<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-c)/.1,2))):1),a=(c,h)=>[c*o(h),e(h),-(n-i(h)-s*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(c),r)),1/r)))],l=(c,h)=>{let p=a(Je(c-.01,-1,1),h),f=a(Je(c+.01,-1,1),h),u=a(c,Math.max(0,h-.01)),d=a(c,Math.min(1,h+.01)),x=[f[0]-p[0],f[1]-p[1],f[2]-p[2]],m=[u[0]-d[0],u[1]-d[1],u[2]-d[2]],g=[x[1]*m[2]-x[2]*m[1],x[2]*m[0]-x[0]*m[2],x[0]*m[1]-x[1]*m[0]],A=Math.hypot(...g)||1;return g=g.map(F=>F/A),g[2]>0?g.map(F=>-F):g};return{at:a,N:l,wf:o,shell(c,h,p,f,u){let d=[];for(let x=0;x<=p;x++)d.push(Math.sin((x/p-.5)*Math.PI));for(let x=0;x<h.length-1;x++){let m=h[x],g=h[x+1],A=f((m+g)/2);for(let F=0;F<p;F++)We(c,[a(d[F],m),a(d[F+1],m),a(d[F+1],g),a(d[F],g)],[0,.05,-1],A,[l(d[F],m),l(d[F+1],m),l(d[F+1],g),l(d[F],g)]);for(let F of[1,-1]){let L=a(F,m),U=a(F,g),E=m<.1?.6:0;We(c,[L,U,[U[0],U[1],u],[L[0],L[1],u]],[F,E,0],A)}}for(let x=0;x<p;x++){let m=a(d[x],0),g=a(d[x+1],0);c.up(m,g,[g[0],g[1],u],[m[0],m[1],u],f(0))}},sheet(c,h,p,f,u=5,d=3){let x=(m,g)=>{let A=Pt(Pt(h[0][0],h[1][0],m),Pt(h[3][0],h[2][0],m),g),F=Pt(Pt(h[0][1],h[1][1],m),Pt(h[3][1],h[2][1],m),g),L=a(A,F),U=l(A,F);return[[L[0]+U[0]*p,L[1]+U[1]*p,L[2]+U[2]*p],U]};for(let m=0;m<u;m++)for(let g=0;g<d;g++){let A=x(m/u,g/d),F=x((m+1)/u,g/d),L=x((m+1)/u,(g+1)/d),U=x(m/u,(g+1)/d);We(c,[A[0],F[0],L[0],U[0]],A[1],f,[A[1],F[1],L[1],U[1]])}}}}var M0=n=>t=>{for(let e=0;e<n.length-1;e++)if(t<=n[e+1][0])return Pt(n[e][1],n[e+1][1],Je((t-n[e][0])/(n[e+1][0]-n[e][0])));return n[n.length-1][1]};function V_(n,t){let e=new Ne,i=new Ne,s=new Ne,r=new Ne,o=new Ne,a=new Ne,l=new Ne,c=Ps/2-.55,h=1.55,p=w=>qi+(1-w)*$r,f=w=>y(w),u=f("#15181d"),d=f("#33353b"),x=f("#0d141c"),m=f(n.rail),g=f("#50565f"),A=f("#9aa0a8"),F=n.k==="hood",L=n.k==="dual",U=[1,1,1],E=(w,$=-1)=>{let q=-c,B=f("#2b2e34");for(let[N,k]of[[-1.4,0],[0,1.4]]){let M=N<0?[N,k]:[N,k];We(w,[[M[0],.95,q+(N<0?.1:-.12)],[M[1],.95,q+(N<0?-.12:.1)],[M[1],.28,q+(N<0?-.3:.02)],[M[0],.28,q+(N<0?.02:-.3)]],[0,0,-1],B);for(let R=0;R<4;R++){let W=(R+.5)/4,O=Pt(M[0],M[1],W),z=q+(N<0?Pt(.08,-.16,W):Pt(-.16,.08,W))-.06;w.box(ft,O-.05,O+.05,.34,.9,z-.03,z,m)}}w.box(ft,-1.45,1.45,.94,1.06,q-.02,q+.4,d),va(w,q,-1,t)},b=(w,$,q,B,N,k,M,R,W)=>{let O=p(M),z=p(k);Ve(w,$,q+.004,B-.05,N+.05,O-.05,z+.05,nt(g,.8)),Ve(w,$,q+.009,B,N,O,z,W?f("#33363B"):u);for(let C=0;C<R;C++)if(W){let G=Pt(B,N,(C+.5)/R),X=(N-B)/R*.28;Ve(w,$,q+.02,G-X,G+X,O,z,f("#85888C"))}else{let G=Pt(O,z,(C+.5)/R),X=(z-O)/R*.28;Ve(w,$,q+.02,B,N,G-X,G+X,f("#6d7279"))}};if(!F&&!L){let w=n.k==="aero",$=w?M=>1.77*Math.pow(Je((.7-M)/.7),1.9):M0([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),q=v0(c,h,p,$,w?1.15:.42,w?2.5:4.5),B=n.lou,N=M=>M<.035?f("#A9ADB3"):f(B?M<.6?n.body:M<.69?n.s1:M<.74?n.body:n.low:M<.58?n.body:M<.66?n.s1:M<.72?n.s2:n.low),k=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];q.shell(e,k,t?22:12,N,0);for(let M of[1,-1]){let R=(W,O)=>[M*W,O];q.sheet(i,[R(.05,.1),R(w?.74:.86,.1),R(w?.8:.9,.41),R(.05,.41)],.012,u),q.sheet(s,[R(.075,.12),R(w?.71:.83,.12),R(w?.77:.87,.39),R(.075,.39)],.022,x),q.sheet(i,[R(.3,.4),R(.33,.4),R(.5,.17),R(.48,.17)],.05,f("#20242b"),1,3),q.sheet(i,[R(.52,.6),R(.82,.6),R(.82,.7),R(.52,.7)],.015,u,3,2),q.sheet(r,[R(.69,.615),R(.79,.615),R(.79,.685),R(.69,.685)],.03,U,2,2),q.sheet(o,[R(.55,.615),R(.65,.615),R(.65,.685),R(.55,.685)],.03,U,2,2),q.sheet(i,[R(.3,.8),R(.9,.8),R(.9,.82),R(.3,.82)],.04,m,4,1)}q.sheet(i,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,u,4,2);for(let M of[-.2,.03])q.sheet(r,[[M,.48],[M+.17,.48],[M+.17,.56],[M,.56]],.03,U,2,2);for(let M of[1,-1]){let R=C=>-(c-C*$r),W=h;Hn(i,M,W+.004,(w?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([C,G])=>[R(C),p(G)]),g),Hn(s,M,W+.01,(w?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([C,G])=>[R(C),p(G)]),x);let O=R(.92),z=R(.68);for(let C of[[O-.02,O],[z,z+.02]])Ve(i,M,W+.005,C[0]+.02-.02,C[1]+.01,p(.95),p(.09),g);Ve(i,M,W+.005,z,O,p(.095),p(.085),g),Ve(s,M,W+.01,z-.12-.46+0,z-.12,p(.36),p(.14),x);for(let C of[z+.09,O-.09-0])Zn(i,M*(W+.06),C+(C===z+.09,0),1.15,2.85,.02,5,m);for(let C of[.5,.78])i.box(ft,...M>0?[1.2,1.6]:[-1.6,-1.2],C-.03,C,O,z,f("#7C7F85"));if(B)for(let C of[1.6,2.05,2.5])b(i,M,W,R(C)+0,R(C)+1.05,.2,.51,t?7:4,0);else b(i,M,W,-5.4,-2.1,.17,.48,t?16:8,1),w||b(i,M,W,-1.55,-.75,.27,.39,4,0);Ve(i,M,W+.003,-c+3.2,0,p(.972),p(.96),g)}{let M=p(0);i.box(ft,-.95,.95,M-.02,M+.1,-6.6,-3.6,f("#8D9197")),i.box(ft,-.9,.9,M-.02,M+.22,-1.9,0,f("#7f848b")),i.box(ft,-.03,.03,M+.42,M+.47,-5.2,0,f("#4C4F55"));for(let R of[-5,-3.2,-1.4])Zn(i,0,R,M+.08,M+.43,.07,7,f("#7A3A2C"));On(i,.35,.4,M+.1,-6.9,.07,6,A);for(let R of[-.45,-.2])i.box(ft,R-.05,R+.05,M,M+.12,-8.2,-7.7,f("#c7ccd2"))}i.box(ft,-1.3,1.3,.42,qi,-2.9,-1.7,f("#57534F")),i.box(ft,-1.35,1.35,.36,qi,-1.4,0,f("#6A6561")),E(i),We(e,[[-h,qi,-c+.3],[h,qi,-c+.3],[h,qi,0],[-h,qi,0]],[0,-1,0],u);for(let M of[e,i,s])ku(M)}else{let w=f(n.body),$=f(n.deck),q=p(.86),B=(k,M,R,W,O=.95)=>{i.box(ft,k-.02,k+.02,q+O-.04,q+O,M,R,m),i.box(ft,k-.015,k+.015,q+O*.5,q+O*.5+.03,M,R,m);for(let z=0;z<=W;z++){let C=Pt(M,R,z/W);i.box(ft,k-.02,k+.02,q,q+O,C-.02,C+.02,m)}},N=(k,M,R,W,O,z=1)=>{let G=[[k,q],[k,Pt(q,M,.22)],[k,p(.6)],[k,p(.51)],[k,p(.36)],[k,p(.34)],[k,M-.28],[k-.084,M-.084],[k-.28,M],[0,M]].filter((X,lt,_t)=>!lt||X[1]>=_t[lt-1][1]);for(let X of[1,-1])for(let lt=0;lt<G.length-1;lt++){let _t=G[lt],st=G[lt+1],yt=[(st[1]-_t[1])*X,_t[0]-st[0],0],ht=Math.hypot(yt[0],yt[1])||1;if(!(ht<.001)&&(We(e,[[X*_t[0],_t[1],R],[X*st[0],st[1],R],[X*st[0],st[1],W],[X*_t[0],_t[1],W]],yt.map(bt=>bt/ht),O(1-((_t[1]+st[1])/2-qi)/$r)),z))for(let[bt,Rt]of[[R,-1],[W,1]])We(e,[[X*_t[0],_t[1],bt],[X*st[0],st[1],bt],[0,st[1],bt],[0,_t[1],bt]],[0,0,Rt],O(1-((_t[1]+st[1])/2-qi)/$r))}};e.box(ft,-1.52,1.52,qi-.08,q,-c,c,$);for(let k of[1,-1])Ve(i,k,1.525,-c,c,q-.05,q-.02,f("#d9dce0"));On(i,-1.2,1.2,.62,-1.1,.36,t?14:8,f("#4E4A48")),i.box(ft,-1.2,1.2,.28,qi-.1,-1.1,1.1,f("#4E4A48")),On(i,-1.2,1.2,.62,1.1,.36,t?14:8,f("#4E4A48"));for(let k of[1,-1])for(let M of[1,-1])for(let R=0;R<3;R++)i.box(ft,...k>0?[1.25,1.56]:[-1.56,-1.25],.42+R*.24,.45+R*.24,M*(c-.45)-.28,M*(c-.45)+.28,m);{let k=new Ne;E(k),ku(k);for(let M of["p","n","c"])for(let R of k[M])i[M].push(R)}if(L){let k=X=>f(X<.34?n.body:X<.51?n.w:X<.64?n.ye:n.body),M=X=>f(X<.54?n.cab:X<.67?n.ye:n.body),R=-c+3.35,W=new Ne,O=new Ne,z=new Ne,C=v0(c-.12,1.5,p,M0([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);N(1.18,p(.05),R,-R,k,0),C.shell(W,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],t?18:10,M,R),We(W,[[-1.5,q,R],[1.5,q,R],[1.5,p(.03),R],[-1.5,p(.03),R]],[0,0,1],f(n.cab));for(let X of[1,-1]){let lt=(st,yt)=>[X*st,yt],_t=st=>-(c-st*$r);C.sheet(O,[lt(.05,.13),lt(.82,.13),lt(.86,.43),lt(.05,.43)],.012,u),C.sheet(z,[lt(.08,.15),lt(.79,.15),lt(.83,.41),lt(.08,.41)],.022,x),C.sheet(O,[lt(.3,.42),lt(.33,.42),lt(.5,.2),lt(.48,.2)],.05,u,1,3),C.sheet(O,[lt(.5,.69),lt(.82,.69),lt(.82,.78),lt(.5,.78)],.015,u,3,2),C.sheet(r,[lt(.68,.7),lt(.8,.7),lt(.8,.77),lt(.68,.77)],.03,U,2,2),C.sheet(o,[lt(.53,.7),lt(.64,.7),lt(.64,.77),lt(.53,.77)],.03,U,2,2);for(let[st,yt]of[[.4,.6],[.68,.92]])Ve(O,X,1.505,_t(yt)-.04-0,_t(st)+.04-0,p(.44),p(.14),g),Ve(z,X,1.512,_t(yt),_t(st),p(.42),p(.16),x)}C.sheet(O,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,u,4,2);for(let X of[-.19,.03])C.sheet(r,[[X,.57],[X+.16,.57],[X+.16,.65],[X,.65]],.03,U,2,2);for(let[X,lt]of[[W,e],[O,i],[z,s]]){ku(X);for(let _t of["p","n","c"])for(let st of X[_t])lt[_t].push(st)}for(let X of[-1.46,1.46])B(X,R+.1,-R-.1,t?11:7);for(let X of[1,-1]){b(i,X,1.18,-R-3.6,-R-.4,.18,.72,t?16:8,1);for(let lt=0;lt<=6;lt++){let _t=Pt(R+.4,-R-4.1,lt/6);if(Ve(i,X,1.186,_t-.012,_t+.012,q,p(.14),g),lt<6&&t)for(let st=0;st<5;st++)Ve(i,X,1.187,_t+.25,_t+.95,p(.3+st*.04),p(.315+st*.04),nt(w,.55))}}let G=p(.05);for(let X of[-3.4,-1.9,3.6])Zn(i,0,X,G-.02,G+.12,.55,t?14:8,nt(w,.75),u);i.box(ft,-.25,.25,G,G+.34,.3,1.2,f("#3E4046"))}else{let k=C=>f(C>=.36&&C<.6?n.band:n.body),M=-c+1.35,R=M+1.35,W=R+2.1,O=c-1.35;N(1.05,p(.1),M,R+.1,k),N(1.15,p(.07),W-.1,O,k);{let G=p(-.03),X=p(.12);for(let lt of[1,-1]){for(let[_t,st]of[[.12,.36],[.36,.6],[.6,.86]])Ve(e,lt,1.5,R,W,p(st),p(_t),k((_t+st)/2));We(e,[[lt*1.5,X,R],[lt*1.5,X,W],[lt*.9,G,W],[lt*.9,G,R]],[lt*.6,.8,0],nt(w,.75));for(let[_t,st]of[[R+.18,R+.95],[R+1.12,R+1.9]])Hn(i,lt,1.5+.006,xi(_t-.06,st+.06,2.6,3.45,.08),f("#E8E4D8")),Hn(s,lt,1.5+.014,xi(_t,st,2.66,3.39,.06),x)}e.up([-.9,G,R],[.9,G,R],[.9,G,W],[-.9,G,W],nt(w,.75));for(let[lt,_t]of[[R,-1],[W,1]]){for(let[st,yt]of[[.12,.36],[.36,.6],[.6,.86]])We(e,[[-1.5,p(yt),lt],[1.5,p(yt),lt],[1.5,p(st),lt],[-1.5,p(st),lt]],[0,0,_t],k((st+yt)/2));We(e,[[-1.5,X,lt],[1.5,X,lt],[.9,G,lt],[-.9,G,lt]],[0,0,_t],w);for(let st of[1,-1]){let yt=(bt,Rt)=>st>0?[bt,Rt]:[-Rt,-bt],ht=_t*.012;for(let[bt,Rt,ot,Tt]of[[.03,f("#E8E4D8"),i,0],[0,x,s,_t*.008]]){let[Z,rt]=yt(1.1-bt,1.42+bt);We(ot,[[Z,2.66-bt,lt+ht+Tt],[rt,2.66-bt,lt+ht+Tt],[rt,3.38+bt,lt+ht+Tt],[Z,3.38+bt,lt+ht+Tt]],[0,0,_t],Rt)}}}}for(let[C,G,X]of[[r,M,-1],[a,O,1]]){let lt=p(.16);i.box(ft,-.34,.34,lt-.16,lt+.16,...X<0?[G-.08,G]:[G,G+.08],u);for(let _t of[-.16,.16])C.box(ft,_t-.11,_t+.11,lt-.11,lt+.11,...X<0?[G-.1,G-.08]:[G+.08,G+.1],U)}for(let C of[-.75,.75])o.box(ft,C-.08,C+.08,2,2.16,M-.04,M-.01,U);for(let C of[-1.46,1.46])B(C,W+.1,c-.1,t?9:6),B(C,-c+.1,R-.1,2);for(let C of[-c+.08,c-.08])for(let G of[[-1.46,-.45],[.45,1.46]]){i.box(ft,G[0],G[1],q+.91,q+.95,C-.02,C+.02,m);for(let X of G)i.box(ft,X-.02,X+.02,q,q+.95,C-.02,C+.02,m)}for(let C of[1,-1]){b(i,C,1.15,O-3,O-.4,.2,.7,t?13:7,1);for(let G=0;G<=7;G++){let X=Pt(W+.3,O-3.4,G/7);if(Ve(i,C,1.156,X-.012,X+.012,q,p(.18),g),G<7&&t&&G%2===0)for(let lt=0;lt<6;lt++)Ve(i,C,1.157,X+.2,X+.85,p(.26+lt*.045),p(.28+lt*.045),nt(w,.5))}}let z=p(.07);for(let C of[O-1,O-2.5])Zn(i,0,C,z-.02,z+.1,.6,t?14:8,nt(w,.75),u);i.box(ft,-.2,.2,z,z+.32,.6,1.4,f("#3E4046")),i.box(ft,-.5,.5,z-.02,z+.12,-1.6,-.4,nt(w,.7))}}return{body:e,det:i,gls:s,lamp:r,tail:o,lampB:a,bg:[-c+3.75,c-3.75],elec:!F&&!L}}var ya=1.75,Hu=.54;function H_(n){let t=new Ne,e=y("#4A4644"),i=y("#8a847e"),s=y("#1d1b1a"),r=n?12:6;for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];tr(t,...a(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],e),tr(t,...a(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],e),tr(t,...a(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],e);for(let l of[-ya,0,ya])t.box(ft,...a(1.02,1.22),Hu-.18,.78,l-.24,l+.24,y("#5d5854")),On(t,...a(1.22,1.27),Hu,l,.13,r,i,s);for(let l of[-ya/2,ya/2])for(let c=0;c<(n?4:2);c++)Zn(t,o*1.14,l,.36+c*.09,.41+c*.09,.13,r,c%2?i:s);On(t,...a(1.16,1.3),.86,-2.15,.12,r,y("#33302E")),On(t,...a(1.16,1.3),.86,2.15,.12,r,y("#33302E"))}return t.box(ft,-1.04,1.04,.5,.95,-2.3,2.3,s),t}function W_(n){let t=document.createElement("canvas");t.width=1024,t.height=96;let e=t.getContext("2d");e.fillStyle="#F4F1E4",e.fillRect(0,0,1024,96),e.strokeStyle="#B4272D",e.lineWidth=8,e.strokeRect(4,4,1016,88),e.fillStyle="#1B2A52",e.font="700 56px 'IBM Plex Sans',sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(n.toUpperCase(),512,51,960);let i=new ia(t);return i.colorSpace=Ai,i.anisotropy=8,i}var wc=(()=>{let n=(1+Math.sqrt(5))/2;return{v:[[-1,n,0],[1,n,0],[-1,-n,0],[1,-n,0],[0,-1,n],[0,1,n],[0,-1,-n],[0,1,-n],[n,0,-1],[n,0,1],[-n,0,-1],[-n,0,1]].map(e=>{let i=Math.hypot(...e);return e.map(s=>s/i)}),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})();function Fn(n,t,e,i,s,r,o,a){let l=wc.v.map(c=>{let h=.82+a()*.34;return[t+c[0]*s*h,e+c[1]*r*h,i+c[2]*s*h]});for(let[c,h,p]of wc.f)n.tri(l[c],l[h],l[p],nt(o,.82+(wc.v[c][1]+wc.v[h][1]+wc.v[p][1])/3*.26))}function Gn(n,t,e,i,s,r,o,a,l=0,c=0){for(let p=0;p<5;p++){let f=p/5*6.2832,u=(p+1)/5*6.2832;n.quad([t+Math.cos(u)*r,e,i+Math.sin(u)*r],[t+Math.cos(f)*r,e,i+Math.sin(f)*r],[t+l+Math.cos(f)*o,e+s,i+c+Math.sin(f)*o],[t+l+Math.cos(u)*o,e+s,i+c+Math.sin(u)*o],a)}}var nn=(n,t)=>n[t()*n.length|0];function b0(n,t,e,i,s,r,o,a){let l=nt(y(nn(s.lf,o)),.85+o()*.35);if(r){let p=6.5+o()*5,f=(o()-.5)*2.6,u=(o()-.5)*2.6,d=a?6:8,x=o()*6,m=[t+f,e+p,i+u];Gn(n,t,e,i,p,.2,.13,y("#8a7355"),f,u);for(let g=0;g<d;g++){let A=x+g/d*6.2832,F=Math.cos(A),L=Math.sin(A),U=2.6+o()*.9,E=[m[0]+F*U*.55,m[1]+.55,m[2]+L*U*.55],b=[m[0]+F*U,m[1]-.9-o()*.6,m[2]+L*U],w=.42,$=[E[0]-L*w,E[1]-.16,E[2]+F*w],q=[E[0]+L*w,E[1]-.16,E[2]-F*w],B=nt(l,.6);n.tri(m,$,E,l),n.tri(m,E,q,l),n.tri($,b,E,l),n.tri(E,b,q,l),n.tri(m,E,$,B),n.tri(m,q,E,B),n.tri($,E,b,B),n.tri(E,q,b,B)}return}if(s.pine||s.pop){let p=o();if(p<s.pine){let f=8+o()*9,u=f*.2,d=nt(y(s.lf[o()<.5?0:1]),.8+o()*.35),x=a?5:7;Gn(n,t,e,i,f*.25,.25,.2,y("#5a4433"));for(let m=0;m<3;m++){let g=e+f*(.16+m*.25),A=g+f*.36,F=u*(1-m*.26);for(let L=0;L<x;L++){let U=L/x*6.2832,E=(L+1)/x*6.2832;n.tri([t+Math.cos(E)*F,g,i+Math.sin(E)*F],[t+Math.cos(U)*F,g,i+Math.sin(U)*F],[t,A,i],nt(d,1+m*.1))}}return}if(p<s.pine+s.pop){let f=10+o()*7;Gn(n,t,e,i,f*.4,.2,.14,y("#8d8573")),Fn(n,t,e+f*.55,i,f*.1,f*.46,nt(y(s.lf[s.lf.length-1]),.9+o()*.25),o);return}}let c=.75+o()*.75,h=2.2*c;Gn(n,t,e,i,h+.6,.22*c,.15*c,y("#6b5138")),Fn(n,t,e+h+1.5*c,i,2.3*c,1.9*c,l,o),a||Fn(n,t+(o()-.5)*2.2*c,e+h+2.5*c,i+(o()-.5)*2.2*c,1.5*c,1.3*c,nt(l,1.12),o)}var X_=(n,t,e,i,s,r)=>Fn(n,t,e+.35,i,.9+r()*.8,.7+r()*.4,nt(y(nn(s.lf,r)),.9),r),L0=["#efe6d2","#e8d3b4","#d9e2e0","#e9c9b4","#f2efe6","#cfd9c4","#e6dcc0"],q_=["#a6492f","#8f3f2c","#b55a38","#7d7468","#9a4a35"],Y_=["#d8d2c6","#c9cfd6","#e2d5c0","#b9c2cc","#dcc9b6","#cfc7bd","#a9b4c0"];function Zi(n,t,e,i,s,r,o,a,l){let c=[l,.8*l,.5*l],h=(p,f)=>re(t,e,p,f);i>0?n.quad(h(s,a),h(s,o),h(r,o),h(r,a),c):n.quad(h(s,o),h(s,a),h(r,a),h(r,o),c)}function Z_(n,t,e,i){let s=5+i()*3.5,r=6+i()*4,o=3+i()*.8,a=i()<.3,l=a?o*1.9:o,c=y(nn(L0,i));n.box(e,-s/2,s/2,-1.5,l,-r/2,r/2,c),i()<.7?n.gable(e,-s/2-.5,s/2+.5,l,1.5+i()*.9,-r/2-.5,r/2+.5,y(nn(q_,i)),c):(n.box(e,-s/2-.2,s/2+.2,l,l+.35,-r/2-.2,r/2+.2,nt(c,.86)),n.box(e,-s/2+.4,-s/2+1.7,l+.35,l+1.5,-.7,.7,y("#23272d")));for(let h=0;h<(a?2:1);h++)for(let p of[1,-1])for(let f of[-r*.27,r*.2])i()<.72&&Zi(t,e,p*(s/2+.03),p,h*o*.95+1,h*o*.95+2.1,f,f+1.1,1)}function J_(n,t,e,i){let s=11+i()*9,r=13+i()*13,o=3+(i()*i()*18|0),a=o*3.1,l=y(nn(Y_,i));n.box(e,-s/2,s/2,-2,a,-r/2,r/2,l,nt(l,.8)),n.box(e,-s/2-.25,s/2+.25,a,a+.7,-r/2-.25,r/2+.25,nt(l,.88)),n.box(e,-1.8,1.8,a+.7,a+3,-2,2,nt(l,.92)),i()<.4&&n.box(e,-s/2-.4,s/2+.4,0,3,-r/2-.4,r/2+.4,y(nn(["#b5553a","#2f6f8f","#8a6a2f","#5d7a45"],i)));let c=Math.max(3,r/3.4|0),h=Math.max(2,s/3.6|0),p=()=>i()<.62?1:.22;for(let f=0;f<o;f++){let u=f*3.1+1;for(let d of[1,-1])for(let x=0;x<c;x++)if(i()<.78){let m=-r/2+(x+.22)*r/c;Zi(t,e,d*(s/2+.04),d,u,u+1.35,m,m+r/c*.56,p())}for(let d=0;d<h;d++)if(i()<.75){let x=-s/2+(d+.22)*s/h,m=x+s/h*.56,g=p(),A=[g,.8*g,.5*g],F=r/2+.04;t.quad(re(e,x,u,F),re(e,m,u,F),re(e,m,u+1.35,F),re(e,x,u+1.35,F),A),t.quad(re(e,m,u,-F),re(e,x,u,-F),re(e,x,u+1.35,-F),re(e,m,u+1.35,-F),A)}}}var Vi=(n,t,e,i,s,r,o,a,l)=>{for(let c=0;c<a;c++){let h=c/a*6.2832,p=(c+1)/a*6.2832;n.tri(re(t,e+Math.cos(p)*s,r,i+Math.sin(p)*s),re(t,e+Math.cos(h)*s,r,i+Math.sin(h)*s),re(t,e,o,i),l)}},$_=(n,t,e,i,s,r)=>{let o=(x,m,g)=>[t.x+t.rx*x-t.rz*g,t.y+m,t.z+t.rz*x+t.rx*g],a=o(-e,-1,s),l=o(e,-1,s),c=o(e,i,s),h=o(-e,i,s),p=o(-e,-1,-s),f=o(e,-1,-s),u=o(e,i,-s),d=o(-e,i,-s);n.quad(a,l,c,h,r),n.quad(f,p,d,u,r),n.quad(l,f,u,c,r),n.quad(p,a,h,d,r),n.up(h,c,u,d,nt(r,1.1))},j_=new Set(["mangrove","flamingo","salt"]),Ds=(n,t,e,i)=>{let s=re(n,t,e,i);return{...n,x:s[0],y:s[1],z:s[2]}},xs={strawrow(n,t,e){for(let i=0;i<5;i++){let s=i*1.7-3.4;n.box(t,s-.45,s+.45,-.5,.22,-12,12,y("#7a4e34"));for(let r=-11.5;r<12;r+=1.15){n.box(t,s-.34,s+.34,.2,.58,r-.4,r+.4,nt(y("#3f8a3a"),.85+e()*.3));for(let o=0;o<2;o++){let a=e()<.5?-.4:.4,l=r+(e()-.5)*.7;n.box(t,s+a-.09,s+a+.09,.28,.5,l-.09,l+.09,y("#e02b3a"))}}}cs(n,Ds(t,.85*(e()<.5?1:-1),0,(e()-.5)*18),e)},poly(n,t,e){for(let i=0;i<3;i++){let s=i*6.4-6.4;for(let r=0;r<8;r++){let o=r/8*Math.PI,a=(r+1)/8*Math.PI,l=s-Math.cos(o)*3.1,c=s-Math.cos(a)*3.1,h=.8+Math.sin(o)*2.7,p=.8+Math.sin(a)*2.7,f=nt(y("#eef4f4"),r%2?.94:1);n.quad(re(t,l,h,11),re(t,c,p,11),re(t,c,p,-11),re(t,l,h,-11),f);for(let u of[11,-11]){let d=re(t,s,.6,u),x=re(t,l,h,u),m=re(t,c,p,u);u>0?n.tri(d,m,x,nt(f,.88)):n.tri(d,x,m,nt(f,.88))}}n.box(t,s-3.1,s+3.1,-.6,.8,-11,11,y("#dfe8e8"))}},stall(n,t,e){n.box(t,-2.6,2.6,-.4,1,-.8,.8,y("#a8764a"));for(let i of[-2.5,2.5])for(let s of[-1.4,1.4])n.box(t,i-.06,i+.06,-.4,2.6,s-.06,s+.06,y("#6a4a2e"));for(let i=0;i<6;i++)n.box(t,i-3,i-2,2.6,2.75,-1.7,1.7,y(i%2?"#f6f2ea":"#e02b3a"));for(let i=0;i<12;i++){let s=-2.3+i*.42;n.box(t,s-.15,s+.15,1,1.24,-.4,.4,y("#e02b3a"))}cs(n,Ds(t,0,0,-1.3),e),cs(n,Ds(t,1.2,0,1.6),e)},flowers(n,t,e){let i=["#b85ac8","#f4c63a","#f6f2f8","#e86aa0"],s=i[e()*4|0];for(let r=0;r<46;r++){let o=e()*6.28,a=Math.sqrt(e())*11,l=Math.cos(o)*a,c=Math.sin(o)*a,h=.2+e()*.3;n.box(t,l-h,l+h,-.5,.18+e()*.2,c-h,c+h,y(e()<.7?s:i[e()*4|0]))}},wada(n,t,e){let i=y("#6e675a"),s=y("#8a5a34");n.box(t,-5,5,-1,6,-15,15,i),n.box(t,-4.6,4.6,6,10,-13,13,s);for(let r=0;r<9;r++){let o=r*2.8-11.2;for(let a of[-4.65,4.65])n.box(t,a-.06,a+.06,6.9,9.2,o-.8,o+.8,y("#2e2018"))}n.gable(t,-6,6,10,3,-14.5,14.5,y("#a3482c"),s);for(let r of[-5.05,5.05])n.box(t,r-.06,r+.06,-1,4,-1.9,1.9,y("#241a12")),n.box(t,r-.06,r+.06,4,5,-1.1,1.1,y("#241a12"));for(let r of[-15,15])Gn(n,...re(t,5,-1,r),9.5,2.6,2.1,i);n.box(t,-.08,.08,13,20,-.08,.08,y("#4a3a2a")),n.box(t,-.03,.03,17.6,19.8,.08,3.4,y("#f26a1b"))},buruj(n,t,e){let i=y("#6e675a");Gn(n,...re(t,0,-2,0),10,5,4.1,i),n.box(t,-2.8,2.8,7.8,8.05,-2.8,2.8,nt(i,1.1));for(let s=0;s<10;s++){let r=s*.6283;n.box(Ds(t,Math.cos(r)*3.8,0,Math.sin(r)*3.8),-.55,.55,7.7,9.2,-.55,.55,nt(i,.9+e()*.2))}n.box(t,-1.7,1.7,-2,5,-18,-4,nt(i,.95)),n.box(t,-1.7,1.7,-2,5,4,18,nt(i,.95));for(let s=-17;s<18;s+=2)Math.abs(s)>4&&n.box(t,-1.7,-1.1,5,6.1,s-.6,s+.6,i);n.box(t,-.35,.35,8.3,8.95,-.5,4.6,y("#24262a")),n.box(t,-.07,.07,8,15,-.07,.07,y("#4a3a2a")),n.box(t,-.03,.03,12.7,14.8,.07,2.9,y("#f26a1b"))},chhatri(n,t,e){let i=y("#e0bc92");n.box(t,-3,3,-1,.8,-3,3,nt(i,.9));for(let r=0;r<8;r++){let o=r*.785,a=Math.cos(o)*2.3,l=Math.sin(o)*2.3;n.box(t,a-.16,a+.16,.8,4,l-.16,l+.16,i)}n.box(t,-2.9,2.9,4,4.4,-2.9,2.9,nt(i,1.06));let s=re(t,0,4.5,0);Fn(n,...s,2.3,2.1,y("#f2e2c6"),()=>.5),n.box(t,-.07,.07,6.4,7.6,-.07,.07,y("#d8a52e"))},palace(n,t,e){let i=y(nn(["#e6a883","#f2e6d0","#e6c49a"],e)),s=nt(i,.72);n.box(t,-8,8,-2,9,-30,30,i),n.box(t,-6,6,9,15,-21,21,nt(i,1.05)),n.box(t,-4,4,15,20,-9,9,i);for(let[r,o,a,l]of[[8.04,1,14,4],[6.04,10,10,13],[-8.04,1,14,4],[-6.04,10,10,13]])for(let c=0;c<a;c++){let h=(c-(a-1)/2)*4.1;n.box(t,r-.06,r+.06,o,l,h-1.05,h+1.05,s),n.box(t,r-.06,r+.06,l,l+.7,h-.6,h+.6,s)}for(let[r,o,a,l]of[[-7,9,-29,2],[7,9,-29,2],[-7,9,29,2],[7,9,29,2],[5,15,-20,1.7],[5,15,20,1.7],[-5,15,-20,1.7],[-5,15,20,1.7],[0,20,0,3.4]]){for(let h of[-.7,.7])for(let p of[-.7,.7])n.box(t,r+l*h-.2,r+l*h+.2,o,o+2.6,a+l*p-.2,a+l*p+.2,i);n.box(t,r-l,r+l,o+2.6,o+3,a-l,a+l,nt(i,1.08));let c=re(t,r,o+3.1,a);Fn(n,...c,l*.95,l*.9,y("#f6ead4"),()=>.5),n.box(t,r-.07,r+.07,o+3+l*.8,o+4.2+l*.9,a-.07,a+.07,y("#d8a52e"))}},lakepalace(n,t,e){n.box(t,-14,14,-4,1.4,-36,36,y("#d8c6a8")),xs.palace(n,Ds(t,0,3,0),()=>.5);for(let i=0;i<10;i++){let s=i*7-31.5,r=re(t,i%2?11:-11,1.4,s);Gn(n,...r,2.4,.25,.2,y("#6b5138")),Fn(n,r[0],r[1]+3.4,r[2],1.7,1.6,y("#4f8a44"),e)}},bamboo(n,t,e){for(let i=0;i<16;i++){let s=e()*6.28,r=6+e()*5,o=.5+e()*1.6,a=nt(y(e()<.5?"#8fa84a":"#6e8e3a"),.85+e()*.3),l=Math.cos(s)*.7,c=Math.sin(s)*.7,h=l+Math.cos(s)*o,p=c+Math.sin(s)*o,f=.09,u=re(t,l-f,-.5,c),d=re(t,l+f,-.5,c),x=re(t,h+f,r,p),m=re(t,h-f,r,p);n.quad(u,d,x,m,a),n.quad(d,u,m,x,a);let g=re(t,h,r*.86,p);Fn(n,...g,.95,.8,nt(a,.9),e)}},chital(n,t,e){for(let i=0;i<6;i++){let s=Ds(t,(e()-.5)*13,0,(e()-.5)*13);s.y+=.02;let r=y("#b5703a");n.box(s,-.22,.22,.75,1.2,-.6,.6,r);for(let o of[-.15,.15])for(let a of[-.5,.5])n.box(s,o-.05,o+.05,-.3,.78,a-.05,a+.05,nt(r,.8));n.box(s,-.1,.1,1.05,1.75,.5,.72,r),n.box(s,-.11,.11,1.65,1.9,.6,1.05,r);for(let o of[-.4,-.1,.2])n.box(s,-.235,.235,.98,1.06,o,o+.08,y("#f6ecdc"));if(e()<.5)for(let o of[-.1,.1])n.box(s,o*2-.02,o*2+.02,1.9,2.6,.55,.6,y("#6a4a2e")),n.box(s,o*3-.02,o*3+.02,2.25,2.6,.6,.8,y("#6a4a2e"))}},tigers(n,t,e){let i=y("#e8862a"),s=y("#221a14"),r=y("#f8eedc");n.box(t,-.3,.3,.6,1.2,-1,1,i),n.box(t,-.26,.26,.52,.62,-.9,.9,r);for(let o of[-.2,.2])for(let a of[-.8,.8])n.box(t,o-.1,o+.1,-.3,.65,a-.12,a+.12,i);for(let o=0;o<7;o++)n.box(t,-.315,.315,.72,1.215,-.85+o*.28,-.77+o*.28,s);n.box(t,-.27,.27,.85,1.38,1,1.5,i),n.box(t,-.16,.16,.87,1.07,1.5,1.66,r);for(let o of[-.2,.2])n.box(t,o-.07,o+.07,1.36,1.5,1.1,1.2,s);n.box(t,-.05,.05,1,1.1,-1.8,-1,i),n.box(t,-.05,.05,1.05,1.5,-1.9,-1.78,s)},safari(n,t,e){let i=y("#5a7040"),s=y("#1e2022");n.box(t,-.85,.85,.5,1.15,-2.1,2.1,i),n.box(t,-.8,.8,1.15,1.25,.9,2.05,nt(i,1.1)),n.box(t,-.8,.8,1.15,1.7,.8,.86,y("#9ab0b8"));for(let r of[-.8,.8])for(let o of[-1.3,1.35])n.box(t,r-.14,r+.14,0,.75,o-.37,o+.37,s);for(let r=0;r<3;r++)for(let o of[-.4,.4]){let a=.2-r*.85,l=1+r*.18;n.box(t,o-.22,o+.22,l,l+.65,a-.16,a+.16,y(nn(["#c8b48a","#8a9a6a","#d8d0c0","#b8684a"],e))),n.box(t,o-.12,o+.12,l+.67,l+.95,a-.12,a+.12,y("#8a5a3a"))}},fboat(n,t,e){let i=y(nn(["#2f6ea8","#c0392b","#2e8c5a","#e0a63a"],e)),s=y("#f4e9cf"),r=(l,c,h)=>re(t,l,c,h),o=[[.1,.5,-4.6],[1.05,.1,-2],[1.1,0,1.6],[.5,.2,3.4]],a=[1.5,1.15,1.1,1.25];for(let l of[1,-1])for(let c=0;c<3;c++){let h=r(l*o[c][0],a[c],o[c][2]),p=r(l*o[c+1][0],a[c+1],o[c+1][2]),f=r(l*o[c+1][0]*.45,o[c+1][1],o[c+1][2]),u=r(l*o[c][0]*.45,o[c][1],o[c][2]);n.quad(h,p,f,u,i),n.quad(u,f,p,h,i)}n.up(r(-.9,.85,-2),r(.9,.85,-2),r(.9,.85,2.4),r(-.9,.85,2.4),s),n.box(t,-.5,.5,.2,1.2,3.1,3.5,i),n.box(t,-.06,.06,.6,4.4,-.2,-.08,y("#6a4a2e")),n.box(t,.06,1.2,3.6,4.3,-.17,-.12,y("#ef6c2a"))},trawler(n,t,e){let i=y(nn(["#2f6ea8","#b8433a","#2e8c5a"],e));n.box(t,-2.1,2.1,-1,1.3,-6,6,i),n.gable(t,-2.1,2.1,1.3,.7,-7.6,-6,i,i),n.box(t,-2.2,2.2,1.3,1.6,-6.2,6.1,y("#f4c63a")),n.box(t,-1.4,1.4,1.6,4.1,1.6,4.8,y("#f2efe6")),n.box(t,-1.45,1.45,2.8,3.5,1.5,4.9,y("#2b3a48")),n.box(t,-1.7,1.7,4.1,4.35,1.2,5.2,i),n.box(t,-.1,.1,1.6,8.5,-1.2,-1,y("#6a4a2e")),n.box(t,.1,1.9,7.4,8.4,-1.15,-1.07,y("#ef6c2a"))},seafort(n,t,e){let i=y("#6e6658"),s=16;for(let r=0;r<s;r++){let o=r/s*6.2832,a=(r+1)/s*6.2832,l=Math.cos(o)*62,c=Math.sin(o)*38,h=Math.cos(a)*62,p=Math.sin(a)*38,f=11,u=nt(i,.88+e()*.2);n.quad(re(t,h,-4,p),re(t,l,-4,c),re(t,l,f,c),re(t,h,f,p),u),n.quad(re(t,l,-4,c),re(t,h,-4,p),re(t,h,f,p),re(t,l,f,c),nt(u,.8)),Gn(n,...re(t,l,-4,c),17,5.4,4.8,nt(i,.95)),n.up(re(t,0,9,0),re(t,l,9,c),re(t,h,9,p),re(t,0,9,0),y("#8e9a58"))}n.box(t,-9,4,9,15,-6,5,y("#8a8070"));for(let r=0;r<7;r++){let o=re(t,(e()-.5)*70,9,(e()-.5)*38);Gn(n,...o,5,.3,.2,y("#6b5138")),Fn(n,o[0],o[1]+6,o[2],2.6,2.2,y("#3f7d3a"),e)}n.box(t,-.2,.2,9,30,-.2,.2,y("#4a4038")),n.box(t,.2,7,24.6,29.6,-.06,.06,y("#ff7a1a"))},mangorow(n,t,e){for(let i=0;i<2;i++)for(let s=0;s<4;s++){let r=re(t,i*8.5-4+e(),-.3,s*8-12+e()),o=nt(y("#34703a"),.85+e()*.3);Gn(n,...r,2.4,.34,.24,y("#5f4a36")),Fn(n,r[0],r[1]+4,r[2],3.1,2.4,o,e);for(let a=0;a<9;a++){let l=e()*6.28,c=r[1]+2.4+e()*2.2,h=2.75,p=y(e()<.7?"#f6b52c":"#e8842a"),f=r[0]+Math.cos(l)*h,u=r[2]+Math.sin(l)*h;n.box({x:f,y:c,z:u,rx:1,rz:0},-.17,.17,0,.42,-.17,.17,p)}}},crates(n,t,e){for(let i=0;i<9;i++){let s=i%3*1.25-1.8,r=i<6?0:.62,o=(i<6?i/3|0:.5)*1-.5;n.box(t,s,s+1.1,r,r+.55,o,o+.85,y("#b98a52")),n.box(t,s+.08,s+1.02,r+.5,r+.63,o+.08,o+.77,y("#f6b52c"))}},deepmala(n,t,e){let i=y("#57524e");n.box(t,-2.4,2.4,-1,1.2,-2.4,2.4,nt(i,1.2)),Gn(n,...re(t,0,1.2,0),12,1.5,.7,i);for(let s=0;s<6;s++)for(let r=0;r<8;r++){let o=r*.785,a=1.75-s*.14,l=Math.cos(o)*a,c=Math.sin(o)*a;n.box(t,l-.16,l+.16,2.6+s*1.75,2.85+s*1.75,c-.16,c+.16,y("#c9a45a"))}n.box(t,-.9,.9,13.2,13.7,-.9,.9,nt(i,1.2))},ghats(n,t,e){let i=y("#b5aca0");for(let s=0;s<8;s++)n.box(t,-9+s*1.15,9,-5,-2.6+s*.42,-19,19,nt(i,.8+s*.035));for(let s of[-15,15])n.box(t,-3,1,.4,4.4,s-2,s+2,y("#e9dcc0")),Vi(n,t,-1,s,2.5,4.4,9.4,8,y("#e88a3c"));for(let s=0;s<14;s++){let r=e()*7|0,o=-8.4+r*1.15,a=-2.6+r*.42,l=(e()-.5)*32;n.box(t,o-.18,o+.18,a,a+1.3,l-.22,l+.22,y(nn(["#c8322e","#f2a81e","#f4f0e6","#2e7aae","#7a3a8a"],e))),n.box(t,o-.12,o+.12,a+1.32,a+1.6,l-.12,l+.12,y("#8a5a3a"))}for(let s of[-8,0,8])n.box(t,-9.6,-9.5,-3,3.2,s,s+.1,y("#6a4a2e")),n.box(t,-9.57,-9.53,2.3,3.2,s+.1,s+1.7,y("#f26a1b"))},cave(n,t,e){let i=y("#6a6656"),s=y("#1d1a15"),r=y("#a39a7e"),o=46,a=24;n.box(t,-16,10,-12,a,-o,o,i,y("#8e8a56")),n.box(t,-16,11.5,7.5,9,-o-2,o+2,nt(i,.8)),n.box(t,-18,7,a,a+9,-o*.7,o*.8,nt(i,1.1),y("#8e944e"));for(let l=0;l<5;l++){let c=(l-2)*17,h=l===2,p=h?7.4:5.4,f=h?13:6.6;if(n.box(t,10,10.1,0,f,c-p,c+p,s),h)for(let u=0;u<6;u++){let d=p*(1-u*u/30);n.box(t,10,10.14,f+u*.8,f+u*.8+.8,c-d*.8,c+d*.8,s)}for(let u=0;u<5;u++){let d=c-p+.6+u*(p*2-1.2)/4;n.box(t,10.1,11.6,0,f,d-.55,d+.55,r),n.box(t,10.1,11.9,f-.9,f,d-.95,d+.95,nt(r,.9))}n.box(t,10,12.2,f,f+1,c-p-.8,c+p+.8,nt(r,.95)),n.box(t,10,13.4,-1.5,0,c-p-1,c+p+1,nt(r,.8))}},mangrove(n,t,e){let i=nt(y(nn(["#3f6e42","#4d7c48","#356238"],e)),.85+e()*.3),s=-.35;for(let r=0;r<5;r++){let o=r*1.257,a=Math.cos(o),l=Math.sin(o),c=re(t,a*1.1,s-.3,l*1.1),h=re(t,a*.2,1,l*.2);n.tri(c,[h[0]+.1,h[1],h[2]],[h[0]-.1,h[1],h[2]],y("#5d4a36")),n.tri(c,[h[0]-.1,h[1],h[2]],[h[0]+.1,h[1],h[2]],y("#5d4a36"))}Fn(n,t.x,t.y+1.7,t.z,1.9+e(),1.2+e()*.5,i,e)},salt(n,t,e){for(let i=0;i<5;i++)Vi(n,t,i%2*3.4-1.7,i*2.6-5,1.5+e()*.5,-.2,1.5+e()*.5,8,nt(y("#f2f4f3"),.92+e()*.08));n.box(t,-5,5,-.6,.05,-8,-7.6,y("#8d7d64")),n.box(t,-5,5,-.6,.05,7.6,8,y("#8d7d64"))},flamingo(n,t,e){for(let i=0;i<9;i++){let s=(e()-.5)*11,r=(e()-.5)*11,o=nt(y("#f3a1b0"),.9+e()*.15),a=e()<.5,l=y("#d9657c");n.box(t,s-.03,s+.03,-.4,.7,r-.06,r,l),n.box(t,s-.03,s+.03,-.4,.7,r+.1,r+.16,l),n.box(t,s-.16,s+.16,.65,1,r-.3,r+.32,o),n.box(t,s-.04,s+.04,a?.15:.95,a?.95:1.5,r-.42,r-.34,o),n.box(t,s-.05,s+.05,a?.1:1.42,a?.2:1.54,r-.6,r-.34,o)}},pylon(n,t,e){let i=y("#8b949c");for(let s of[-2.4,2.4])for(let r of[-2.4,2.4])for(let a=0;a<7;a++){let l=1-a/7*.86;n.box(t,s*l-.11,s*l+.11,a*4.2-1,a*4.2+3.5,r*l-.11,r*l+.11,i)}for(let s=1;s<7;s++){let r=2.4*(1-s/7*.86);for(let o of[-r,r])n.box(t,-r,r,s*4.2-.1,s*4.2+.1,o-.05,o+.05,i);for(let o of[-r,r])n.box(t,o-.05,o+.05,s*4.2-.1,s*4.2+.1,-r,r,i)}for(let s of[20,24,28])n.box(t,-5+(s-20)*.2,5-(s-20)*.2,s,s+.25,-.2,.2,i)},buffalo(n,t,e){xs.cow(n,t,e,"#33302f")},paddy(n,t,e){for(let i=0;i<4;i++){let s=.05+i*.35,r=i*4.6-9,o=nt(y("#7ccc54"),.9+e()*.2);n.box(t,r,r+4.4,s-2,s,-9,9,o),n.box(t,r-.25,r+.1,s-2,s+.2,-9,9,y("#5c7a3a"));for(let a=0;a<16;a++){let l=r+.5+e()*3.6,c=(e()-.5)*17;n.box(t,l-.1,l+.1,s,s+.45,c-.5,c+.5,nt(o,1.12))}}},fort(n,t,e){let i=y("#5f5a50"),s=26+e()*16,r=44,o=34,a=y("#8f8a58"),l=y("#6b6656"),c=(d,x,m)=>[[-d,m,-x*.5],[-d*.5,m,-x],[d*.5,m,-x],[d,m,-x*.5],[d,m,x*.5],[d*.5,m,x],[-d*.5,m,x],[-d,m,x*.5]].map(g=>re(t,...g)),h=c(r*2.3,o*2.6,-14).map(d=>t.gy?[d[0],t.gy(d)-3,d[2]]:d),p=c(r*1.2,o*1.2,s*.62),f=c(r,o,s);for(let d=0;d<8;d++){let x=(d+1)%8;n.quad(h[x],h[d],p[d],p[x],nt(a,.9+e()*.14)),n.quad(p[x],p[d],f[d],f[x],nt(l,.86+e()*.2))}for(let d=1;d<7;d++)n.up(f[0],f[d],f[d+1],f[0],nt(a,1.06));for(let d=0;d<8;d++){let x=(d+1)%8,m=f[d],g=f[x],A=Math.max(2,Math.round(Math.hypot(g[0]-m[0],g[2]-m[2])/3));for(let F=0;F<A;F++){let L=(F+.5)/A,U=Pt(m[0],g[0],L),E=Pt(m[2],g[2],L),b={x:U,y:m[1],z:E,rx:(g[0]-m[0])/Math.hypot(g[0]-m[0],g[2]-m[2]),rz:(g[2]-m[2])/Math.hypot(g[0]-m[0],g[2]-m[2]),c:t.c},w=Math.hypot(g[0]-m[0],g[2]-m[2])/A/2;$_(n,b,w,3.4+F%2*.9,.7,nt(i,.9+e()*.2))}Gn(n,m[0],m[1]-3,m[2],9,3.4,2.9,nt(i,.95))}n.box(t,-.15,.15,s,s+13,-.15,.15,y("#4a4038"));let u=y("#ff7a1a");for(let d of[0,.05])n.quad(re(t,.1,s+12.8,d),re(t,.1,s+8.4,d),re(t,5.4,s+9,d),re(t,5.4,s+12.2,d),u,[0,1,0]);n.quad(re(t,5.4,s+12.2,0),re(t,5.4,s+9,0),re(t,.1,s+8.4,0),re(t,.1,s+12.8,0),u,[0,1,0]),n.box(t,8,14,s,s+4,-3,3,y("#8a8070")),n.gable(t,7.6,14.4,s+4,2,-3.4,3.4,y("#7a4a34"),y("#8a8070"))},sheep(n,t,e){for(let s=0;s<14;s++){let r=(e()-.5)*9,o=(e()-.5)*12,a=e()<.2?y("#4a4038"):nt(y("#ece4d4"),.88+e()*.14);n.box(t,r-.2,r+.2,.3,.8,o-.45,o+.4,a),n.box(t,r-.1,r+.1,.55,.95,o-.7,o-.45,nt(a,.8));for(let l of[-.13,.13])for(let c of[-.32,.28])n.box(t,r+l-.04,r+l+.04,-.1,.32,o+c-.04,o+c+.04,nt(a,.6))}let i=5.6;n.box(t,i-.22,i+.22,0,1.4,-.15,.15,y("#f2ede0")),n.box(t,i-.12,i+.12,1.42,1.66,-.12,.12,y("#8a5a3a")),n.box(t,i-.2,i+.2,1.62,1.84,-.2,.2,y("#c8322e")),n.box(t,i+.36,i+.41,0,1.9,-.02,.03,y("#6a5138"))},cane(n,t,e){let i=5+e()*3,s=8+e()*5,r=2.5+e()*.7;n.box(t,-i,i,-1.2,r*.55,-s,s,nt(y("#5f8f36"),.8));for(let o=-i;o<=i;o+=.95)for(let a=-s;a<=s;a+=1.25){let l=o+(e()-.5)*.5,c=a+(e()-.5)*.6,h=r+e()*.8,p=e()*3.14,f=Math.cos(p)*.55,u=Math.sin(p)*.55,d=nt(y("#7cb046"),.78+e()*.4),x=re(t,l,h,c),m=re(t,l+f,r*.5,c+u),g=re(t,l-f,r*.5,c-u);n.tri(m,x,g,d,[0,1,0]),n.tri(g,x,m,d,[0,1,0]),e()<.22&&n.box(t,l-.07,l+.07,h-.1,h+.7,c-.07,c+.07,y("#e2d8c2"))}},mill(n,t,e){let i=y("#c4c9cc");n.box(t,-10,10,-1,9,-26,10,i);for(let s=0;s<3;s++)n.gable(t,-10.5,10.5,9,3.4,-26+s*12,-14.4+s*12,y("#7a8894"),i);n.box(t,-6,6,-1,14,10,20,nt(i,.9)),Gn(n,...re(t,0,-1,26),44,2.1,1.3,y("#b0654a")),Gn(n,...re(t,0,36,26),3,1.62,1.5,y("#f0ece2"));for(let s=0;s<5;s++)Fn(n,...re(t,2+s*4,46+s*3.2,26+s*2),2.2+s*1.1,1.6+s*.7,y("#e2e4e4"),e);for(let s=0;s<3;s++)n.box(t,13,16,.6,2.8,-20+s*8,-14.6+s*8,y("#7a9a48")),n.box(t,13.2,15.8,-.2,.6,-20+s*8,-14.6+s*8,y("#3a3f45"))},banana(n,t,e){for(let i=0;i<7;i++){let s=i%3*2.6-2.6+e(),r=(i/3|0)*2.8-2.8+e(),o=1.7+e()*.9,a=re(t,s,o,r);Gn(n,...re(t,s,-.2,r),o,.17,.13,y("#86935a"));for(let l=0;l<6;l++){let c=l*1.05+e(),h=Math.cos(c),p=Math.sin(c),f=nt(y("#62a84a"),.85+e()*.3),u=[a[0]+h*1.1,a[1]+.9,a[2]+p*1.1],d=[a[0]+h*2.1,a[1]+.1,a[2]+p*2.1],x=[u[0]-p*.35,u[1],u[2]+h*.35],m=[u[0]+p*.35,u[1],u[2]-h*.35];for(let g of[[a,x,m],[a,m,x],[x,d,m],[m,d,x]])n.tri(...g,f,[0,1,0])}}},bullock(n,t,e){for(let s of[-.75,.75]){let r=re(t,s,0,-2.6);xs.cow(n,{...t,x:r[0],y:r[1],z:r[2]},e,"#ece6da")}let i=y("#8a6238");n.box(t,-.9,.9,.95,1.1,-.6,2.2,i),n.box(t,-.95,-.88,1.1,1.7,-.6,2.2,i),n.box(t,.88,.95,1.1,1.7,-.6,2.2,i),n.box(t,-.06,.06,.95,1.06,-3,-.5,i),n.box(t,-.85,.85,1.1,2.2,-.4,2.1,y("#9ab45a"));for(let s of[-1.05,1.05])for(let r=0;r<8;r++){let o=r*.785,a=re(t,s,.8+Math.sin(o)*.75,.8+Math.cos(o)*.75),l=re(t,s,.8+Math.sin(o+.785)*.75,.8+Math.cos(o+.785)*.75),c=re(t,s,.8,.8);n.tri(a,l,c,i),n.tri(l,a,c,i)}},vine(n,t,e){let s=8+e()*5;for(let r=0;r<4;r++){let o=r*2.7-4;for(let a=-s;a<=s;a+=3.2)n.box(t,o-.06,o+.06,-.4,1.9,a-.06,a+.06,y("#8a7458"));for(let a=-s;a<s;a+=1.5){let l=1.72+e()*.2,c=nt(y("#5d9440"),.82+e()*.36);n.box(t,o-.85,o+.85,l-.25-e()*.35,l+.16,a,a+1.56,c,nt(c,1.1)),e()<.6&&n.box(t,o+(e()-.5)*.9-.1,o+(e()-.5)*.2+.22,1.05,1.45,a+.5,a+.75,y("#5d3268"))}}},onionshed(n,t,e){let i=y("#7a5c3c");n.box(t,-1.1,1.1,.5,2.1,-6,6,y("#cf7f72"));for(let s=-6;s<=6;s+=.6)for(let r of[-1.16,1.16])n.box(t,r-.05,r+.05,s%1.8<.05?-.4:.45,2.4,s-.06,s+.06,i);n.gable(t,-1.9,1.9,2.4,.8,-6.5,6.5,y("#a2a9ae"),i)},onionrow(n,t,e){for(let i=-5;i<=5;i+=1)for(let s=-7;s<=7;s+=1.15){if(e()<.15)continue;let r=nt(y("#6f9c52"),.85+e()*.35),o=re(t,i,.48+e()*.15,s),a=re(t,i,-.1,s-.3),l=re(t,i,-.1,s+.3);n.tri(o,a,l,r,[0,1,0]),n.tri(o,l,a,r,[0,1,0])}},laterite(n,t,e){let i=y("#a8522e"),s=9+e()*8;for(let r=-s;r<s;r+=1.2)n.box(t,-.28,.28,-.8,1+e()*.16,r,r+1.14,nt(i,.84+e()*.3))},cotton(n,t,e){for(let i=-6;i<=6;i+=1.7)for(let s=-9;s<=9;s+=1.35){let r=nt(y("#6c8a40"),.8+e()*.4),o=i+(e()-.5)*.3,a=s+(e()-.5)*.3,l=.62,c=.95+e()*.3;for(let h=0;h<4;h++){let p=h*1.571+.5,f=p+1.571;n.tri(re(t,o+Math.cos(f)*l,.1,a+Math.sin(f)*l),re(t,o+Math.cos(p)*l,.1,a+Math.sin(p)*l),re(t,o,c,a),nt(r,.85+h*.08))}for(let h=0;h<3;h++){let p=e()*6.28,f=.4+e()*.45,u=.4*(1-f*.4),d=.13,x=o+Math.cos(p)*u,m=a+Math.sin(p)*u,g=[1,1,.97];n.tri(re(t,x-d,f,m+d),re(t,x+d,f,m+d),re(t,x,f+.26,m),g,[0,1,0]),n.tri(re(t,x+d,f,m-d),re(t,x-d,f,m-d),re(t,x,f+.26,m),g,[0,1,0]),n.tri(re(t,x+d,f,m+d),re(t,x+d,f,m-d),re(t,x,f+.26,m),g,[0,1,0]),n.tri(re(t,x-d,f,m-d),re(t,x-d,f,m+d),re(t,x,f+.26,m),g,[0,1,0])}}},factory(n,t,e){let i=y(nn(["#8fa9bd","#c5c9c6","#b88a70","#9fb0a2"],e)),s=16+e()*16,r=10+e()*5;n.box(t,-r,r,-2,6.4,-s,s,i,nt(i,.85));let o=Math.round(s/4),a=2*s/o;for(let l=0;l<o;l++){let c=-s+l*a,h=re(t,-r,6.4,c),p=re(t,r,6.4,c),f=re(t,r,9.2,c),u=re(t,-r,9.2,c),d=re(t,-r,6.4,c+a),x=re(t,r,6.4,c+a),m=y("#9cc4d8"),g=nt(y("#d5dadd"),.95);n.quad(p,h,u,f,m),n.up(u,f,x,d,g),n.tri(h,d,u,i),n.tri(x,p,f,i)}for(let l of[-r-.04,r+.04])n.box(t,l-.03,l+.03,3.6,4.9,-s+1.5,s-1.5,y("#33506a")),n.box(t,l-.05,l+.05,0,3,-2.2,2.2,y("#4c535b"));e()<.5&&Gn(n,...re(t,r-2,6,s-4),11,.6,.5,y("#c9ced2"))},wtank(n,t,e){let i=y("#d9dddd");for(let s of[-2.6,2.6])for(let r of[-2.6,2.6])n.box(t,s-.25,s+.25,-2,16,r-.25,r+.25,nt(i,.85));for(let s of[5,10.5])for(let r of[-2.6,2.6])n.box(t,-2.6,2.6,s,s+.3,r-.12,r+.12,nt(i,.85)),n.box(t,r-.12,r+.12,s,s+.3,-2.6,2.6,nt(i,.85));Gn(n,...re(t,0,16,0),5.5,4.2,4.4,i),Vi(n,t,0,0,4.6,21.5,23.2,10,nt(i,.92)),Gn(n,...re(t,0,18,0),1.3,4.36,4.4,y("#2a6fb0"))},cow(n,t,e,i){i=y(i||nn(["#efe9dc","#c9a27a","#6a4a34","#e6dccb"],e));let s=nt(i,.8);n.box(t,-.32,.32,.75,1.4,-.95,.85,i);for(let o of[-.22,.22])for(let a of[-.8,.7])n.box(t,o-.08,o+.08,-.1,.78,a-.08,a+.08,s);let r=e()<.5;n.box(t,-.17,.17,r?.35:1.15,r?.75:1.6,-1.5,-.95,i);for(let o of[-.2,.2])n.box(t,o-.04,o+.04,r?.7:1.58,r?.95:1.85,-1.12,-1.02,s)},camel(n,t,e){let i=y("#b58a55"),s=nt(i,.8);n.box(t,-.4,.4,1.5,2.3,-1.2,1.1,i),Vi(n,t,0,0,.75,2.2,3.1,6,i);for(let r of[-.28,.28])for(let o of[-1,.9])n.box(t,r-.09,r+.09,-.1,1.6,o-.09,o+.09,s);n.box(t,-.16,.16,1.9,3.1,-1.75,-1.35,i),n.box(t,-.17,.17,2.9,3.25,-2.3,-1.4,i)},rock(n,t,e,i){let s=.7+e()*2.2;Fn(n,t.x,t.y+s*.2,t.z,s*(1+e()*.5),s*.75,nt(y(i||"#857d6e"),.85+e()*.3),e)},turbine(n,t,e){let i=y("#eef1f3"),s=62;for(let r=0;r<8;r++){let o=r/8*6.2832,a=(r+1)/8*6.2832,l=(c,h,p)=>re(t,Math.cos(c)*h,p,Math.sin(c)*h);n.quad(l(o,2,-2),l(o,1.1,s),l(a,1.1,s),l(a,2,-2),i)}n.box(t,-1.3,1.3,s-.4,s+2.2,-3.4,3,i),t.c.T.push([t,e()*2])},rotor(n){let t=y("#eef1f3");for(let e=0;e<3;e++){let i=e*2.0944,s=Math.cos(i),r=Math.sin(i),o=(a,l,c)=>[s*a-r*l,r*a+s*l,c];for(let a of[-3.9,-3.6]){let l=[o(0,-1,a),o(9,-1.6,a),o(29,-.2,a),o(29,.2,a),o(0,1,a)];for(let c=1;c<4;c++)a<-3.7?n.tri(l[0],l[c+1],l[c],t):n.tri(l[0],l[c],l[c+1],t)}}},temple(n,t,e){let i=y(nn(["#f0e6d2","#e8b87a","#efe0c8"],e));n.box(t,-4,4,-1,.8,-5,5,nt(i,.85)),n.box(t,-2.6,2.6,.8,4,-3.4,3.4,i);for(let s=0;s<6;s++){let r=2.5*(1-s*s*.024);n.box(t,-r,r,4+s*1.3,5.3+s*1.3,-r+.8,r+.8,nt(i,s%2?.9:1))}n.box(t,-.35,.35,11.8,12.9,.45,1.15,y("#d8a52e")),n.box(t,-.05,.05,12.9,16,.75,.85,y("#8a6a3a")),n.box(t,.05,1.6,14.9,15.9,.78,.82,y("#e8731f"))},gopuram(n,t,e){let i=["#d9a55a","#4f9aa0","#c8604a","#e2c06a","#6a9a5a"];n.box(t,-7,7,-1,4.5,-4.6,4.6,y("#cbb594"));for(let s=0;s<7;s++){let r=6.2-s*.62,o=3.9-s*.36,a=4.5+s*2.3;n.box(t,-r,r,a,a+1.9,-o,o,y(i[s%5])),n.box(t,-r-.25,r+.25,a+1.9,a+2.3,-o-.25,o+.25,y("#efe2c6"))}n.box(t,-2.3,2.3,20.6,22.4,-1.2,1.2,y("#c8604a"));for(let s of[-1.6,-.5,.5,1.6])n.box(t,s-.14,s+.14,22.4,23.6,-.14,.14,y("#e0b23a"))},dome(n,t,e){let i=y("#f6f4ee"),s=(r,o,a)=>re(t,r,o,a);n.box(t,-7,7,-1,6,-7,7,i),n.box(t,-7.4,7.4,6,6.6,-7.4,7.4,nt(i,.93));for(let[r,o,a]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){let l=s(r,6.6+a*.5,o),c=y(a>2?"#e5b73b":"#f6f4ee");Fn(n,l[0],l[1]+a*.35,l[2],a,a*.95,c,()=>.53),Vi(n,t,r,o,a*.2,6.6+a*1.5,6.6+a*2.4,5,y("#d8a52e"))}n.box(t,11.9,12.1,-1,19,-.1,.1,y("#e8731f")),n.box(t,12.1,14,17,18.6,-.04,.04,y("#e8731f"))},church(n,t,e){let i=y("#f7f3ea");n.box(t,-4,4,-1,6,-8,8,i),n.gable(t,-4.5,4.5,6,3.2,-8.4,8.4,y("#b4502e"),i),n.box(t,-2,2,-1,12,-10.5,-7.5,i),Vi(n,t,0,-9,2.7,12,17,4,y("#b4502e")),n.box(t,-.1,.1,16.8,19,-9.1,-8.9,i),n.box(t,-.65,.65,17.9,18.1,-9.1,-8.9,i)},taj(n,t){let e=y("#f6f1e7"),i=nt(e,.9);n.box(t,-48,48,-2,6,-48,48,i),n.box(t,-28,28,6,30,-28,28,e);let s=28.1;for(let[o,a,l]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){let c=l>10&&o?17:6;n.box(t,o-a/2,o+a/2,c,l+6,-s,s,y("#a9a08f")),n.box(t,-s,s,c,l+6,o-a/2,o+a/2,y("#a9a08f"))}let r=(o,a,l,c,h)=>{let p=l*.92,f=c;for(let u=1;u<=8;u++){let d=u/8,x=l*(u<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((d-.25)/.75,2)))*1.04),m=c+l*2*d;for(let g=0;g<h;g++){let A=g/h*6.2832,F=(g+1)/h*6.2832,L=(E,b,w)=>re(t,o+Math.cos(E)*b,w,a+Math.sin(E)*b),U=E=>[Math.cos(E)*.8,.5,Math.sin(E)*.8];n.squad(L(A,p,f),L(A,x,m),L(F,x,m),L(F,p,f),U(A),U(A),U(F),U(F),e)}p=x,f=m}Vi(n,t,o,a,l*.06,c+l*1.95,c+l*2.6,5,y("#c79a3a"))};n.box(t,-12,12,30,33,-12,12,e),r(0,0,13,33,20);for(let o of[-18,18])for(let a of[-18,18])r(o,a,5,30,10);for(let o of[-45,45])for(let a of[-45,45]){for(let l=0;l<8;l++){let c=l/8*6.2832,h=(l+1)/8*6.2832,p=(f,u,d)=>re(t,o+Math.cos(f)*u,d,a+Math.sin(f)*u);n.quad(p(c,2.6,6),p(c,1.9,44),p(h,1.9,44),p(h,2.6,6),e)}r(o,a,2.4,44,8)}}};Object.assign(xs,{tearow(n,t,e){for(let i=0;i<6;i++){let s=i*2-5;for(let r=-11;r<11;r+=1.8){let o=nt(y("#4f9a3a"),.85+e()*.32);n.box(t,s-.72,s+.72,-.8,.72+e()*.16,r,r+1.62,nt(o,.8),o)}}if(e()<.5)for(let i=0;i<3;i++){let s=Ds(t,(i-1)*2+1-0,0,(e()-.5)*14);cs(n,{...t,...s},e)}},teafac(n,t,e){let i=y("#e8e4d6");n.box(t,-8,8,-2,9,-20,20,i),n.gable(t,-8.8,8.8,9,3.6,-20.8,20.8,y("#4f8a6e"),i);for(let s of[-8.05,8.05])for(let r of[1,5])for(let o=-18;o<18;o+=3)n.box(t,s-.05,s+.05,r,r+2.2,o,o+2,y("#42525c"));Gn(n,...re(t,5,9,-15),9,.8,.6,y("#9a5a42"))},sholawood(n,t,e){for(let i=0;i<11;i++){let s=e()*6.28,r=Math.sqrt(e())*10,o=re(t,Math.cos(s)*r,-.4,Math.sin(s)*r),a=nt(y(nn(["#2c5a34","#36683a","#285030"],e)),.9+e()*.25),l=2.2+e()*2;Gn(n,...o,l+.5,.3,.2,y("#5b4a38")),Fn(n,o[0],o[1]+l+1.4,o[2],3+e(),2.2+e()*.8,a,e)}},toda(n,t,e){let s=y("#b08e54"),r=2.6;for(let o=0;o<8;o++){let a=o/8*Math.PI,l=(o+1)/8*Math.PI;n.quad(re(t,-Math.cos(a)*r,Math.sin(a)*r-.2,3),re(t,-Math.cos(l)*r,Math.sin(l)*r-.2,3),re(t,-Math.cos(l)*r,Math.sin(l)*r-.2,-3),re(t,-Math.cos(a)*r,Math.sin(a)*r-.2,-3),nt(s,o%2?.92:1));for(let c of[1,-1]){let h=re(t,0,-.2,c*2.8),p=re(t,-Math.cos(a)*r,Math.sin(a)*r-.2,c*2.8),f=re(t,-Math.cos(l)*r,Math.sin(l)*r-.2,c*2.8);c>0?n.tri(h,f,p,y("#7a5a3a")):n.tri(h,p,f,y("#7a5a3a"))}}n.box(t,-.45,.45,-.2,.9,2.7,2.86,y("#1e1610"))},hutk(n,t,e){let i=y("#8a5a34");n.box(t,-3.4,3.4,-2.5,2.6,-4.4,4.4,y("#9a9286")),n.box(t,-4.2,4.2,2.6,5,-5.2,5.2,i);for(let s of[-4.24,4.24])for(let r=-4.4;r<4.6;r+=1.8)n.box(t,s-.05,s+.05,3.1,4.4,r,r+1,y("#2c221a"));n.gable(t,-5,5,5,2.7,-6,6,y("#5e6870"),i)},flags(n,t,e){let i=["#2f6fc0","#f4f4f0","#d8423a","#3e9a4e","#f0c83a"];for(let s=0;s<3;s++){let r=s*3-3;for(let o of[-9,9])n.box(t,r-.08,r+.08,-1,6.4,o-.08,o+.08,y("#6a5a48"));for(let o=0;o<16;o++){let a=(o+.5)/16,l=a*18-9,c=6.2-2.2*Math.sin(a*Math.PI);n.box(t,r-.03,r+.03,c-.75,c,l-.42,l+.42,y(i[(o+s)%5]))}}n.box(t,5,8,-1,1.4,-1.5,1.5,y("#f2efe6")),Vi(n,t,6.5,0,1.3,1.4,4.2,8,y("#f2efe6")),Vi(n,t,6.5,0,.4,4,5.8,6,y("#d8a52e"))},terrace(n,t,e){for(let i=0;i<6;i++){let s=.1+i*1.15,r=i*4.4-11,o=nt(y(nn(["#8ec05a","#c8c25a","#6fa84a","#b0903e"],e)),.92+e()*.14);n.box(t,r,r+4.6,s-4,s,-16+i,16-i,y("#7a6a50"),o)}},niger(n,t,e){n.box(t,-9,9,-1,.18,-12,12,y("#6e9a3e"));for(let i=0;i<150;i++){let s=(e()-.5)*17.6,r=(e()-.5)*23.6,o=.5+e()*.45,a=.3+e()*.25;n.up(re(t,s-a,o,r-a),re(t,s+a,o,r-a),re(t,s+a,o,r+a),re(t,s-a,o,r+a),nt(y("#f6c81e"),.9+e()*.16))}},boulders(n,t,e){let i=9+(e()*7|0);for(let s=0;s<i;s++){let r=s<i*.55?0:s<i*.85?1:2,o=e()*6.28,a=[9,5,1.6][r]*Math.sqrt(e()),l=[4.2,3.3,2.4][r]*(.7+e()*.6),c=re(t,Math.cos(o)*a,[1.2,5.6,9.4][r],Math.sin(o)*a);Fn(n,c[0],c[1],c[2],l*1.15,l,nt(y(nn(["#b8906c","#c89e78","#a8805e"],e)),.9+e()*.2),e)}},mandapa(n,t,e){let i=y("#b89470");n.box(t,-6,6,-1.5,1,-9,9,nt(i,.85));for(let s of[-5,-1.7,1.7,5])for(let r=-8;r<=8;r+=3.2)n.box(t,s-.36,s+.36,1,4.8,r-.36,r+.36,i);n.box(t,-6.4,6.4,4.8,5.6,-9.4,9.4,nt(i,1.06));for(let s=0;s<5;s++){let r=3-s*.5;n.box(t,-r,r,5.6+s*1.5,7.1+s*1.5,-r,r,nt(i,s%2?.9:1))}},monolith(n,t,e){for(let i=0;i<5;i++){let s=[2.6,4,6.2,3.6,2.2][i];n.box(t,-.35,.35,-1,s,i*1.5-3.6,i*1.5-2.6,nt(y("#747a74"),.85+e()*.25))}n.box(t,1,2.6,.3,.75,-2.4,1.4,y("#7e857c")),n.box(t,1.3,1.6,-.6,.3,-2,1,y("#6e746e"))},l71mum(n,t,e){let i=y("#c8a874"),s=y("#6a7a74");n.box(t,-9,9,-2,15,-34,34,i),n.gable(t,-9.6,9.6,15,4,-34.6,34.6,y("#8a4a34"),i);for(let r of[-31,31,0]){let o=r?22:27,a=r?4.4:6.4;n.box(t,-10,10,-2,o,r-a,r+a,nt(i,1.05)),r?Vi(n,t,0,r,a*1.2,o,o+9,6,s):(Fn(n,...re(t,0,o+1,0),7,8,s,()=>.5),Vi(n,t,0,0,.6,o+8,o+15,5,s))}for(let r of[-9.05,9.05])for(let o=-26;o<=26;o+=3.4)if(Math.abs(o)>7)for(let a of[1.5,7,11.4])n.box(t,r-.04,r+.04,a,a+2.9,o-.95,o+.95,y("#efe0be")),n.box(t,r-.07,r+.07,a,a+2.4,o-.6,o+.6,y("#34343a"))},l71del(n,t,e){let i=y("#b8583e"),s=y("#f2e8d6");n.box(t,-20,20,-2,2.6,-20,20,nt(i,.85)),n.box(t,-12,12,2.6,14,-12,12,i);for(let r of[1,-1])for(let o of[-8,0,8]){let a=o?2:3,l=o?9:12;n.box(t,o-a,o+a,2.6,l,r*12.02-.08,r*12.02+.08,s),n.box(t,r*12.02-.08,r*12.02+.08,2.6,l,o-a,o+a,s),n.box(t,o-a*.6,o+a*.6,2.6,l-1.6,r*12.1-.08,r*12.1+.08,y("#5a2a20")),n.box(t,r*12.1-.08,r*12.1+.08,2.6,l-1.6,o-a*.6,o+a*.6,y("#5a2a20"))}n.box(t,-6.4,6.4,14,17.4,-6.4,6.4,s),Fn(n,...re(t,0,20.4,0),7,8,s,()=>.5),Vi(n,t,0,0,.4,27,32,5,y("#d8a52e"));for(let r of[-9.4,9.4])for(let o of[-9.4,9.4])n.box(t,r-1.6,r+1.6,14,16.4,o-1.6,o+1.6,i),Fn(n,...re(t,r,16.9,o),2,2,s,()=>.5)},l71jai(n,t,e){let i=y("#d8826a"),s=y("#fbe6d8");for(let r=0;r<5;r++){let o=22-r*3.8;n.box(t,-3.6+r*.3,3.6-r*.3,r*4.4-(r?0:2),(r+1)*4.4,-o,o,i),n.box(t,-3.8+r*.3,3.8-r*.3,(r+1)*4.4-.4,(r+1)*4.4,-o,o,s);for(let a of[1,-1])for(let l=-o+1.6;l<o-1;l+=3.2){let c=a*(3.6-r*.3);n.box(t,Math.min(c,c+a*.8),Math.max(c,c+a*.8),r*4.4+.9,r*4.4+3.3,l-.95,l+.95,s),n.box(t,Math.min(c,c+a*.86),Math.max(c,c+a*.86),r*4.4+1.3,r*4.4+2.8,l-.5,l+.5,y("#6a2e28"))}}for(let r of[-5,0,5])Fn(n,...re(t,0,22.6,r),1.6,1.7,s,()=>.5)},l71kol(n,t,e){let i=y("#f4f0e6"),s=nt(i,.88);n.box(t,-13,13,-2,2,-32,32,s),n.box(t,-10,10,2,14,-28,28,i);for(let r of[-10.3,10.3])for(let o=-26;o<=26;o+=3.2)n.box(t,r-.35,r+.35,2,12.6,o-.45,o+.45,nt(i,1.04));for(let r of[-10.06,10.06])for(let o=-24.4;o<=25;o+=3.2)n.box(t,r-.03,r+.03,3.4,10,o-.8,o+.8,y("#5a6670"));n.box(t,-7,7,14,19,-7,7,i),Fn(n,...re(t,0,22,0),7.6,8.6,i,()=>.5),Vi(n,t,0,0,.7,29.5,35,5,s);for(let r of[-25,25])n.box(t,-4,4,14,18,r-3,r+3,i),Fn(n,...re(t,0,19,r),3.4,3.6,i,()=>.5)},l71blr(n,t,e){for(let[i,s,r]of[[-15,46,"#5e8fac"],[4,66,"#7fb0c4"],[21,38,"#4f7f98"]]){let o=y(r);n.box(t,-9,9,-2,s,i-7.4,i+7.4,o);for(let a=3.6;a<s;a+=3.6)n.box(t,-9.1,9.1,a,a+.5,i-7.5,i+7.5,nt(o,1.25));n.box(t,-6,6,s,s+4,i-4,i+4,nt(o,.8))}},l71hyd(n,t,e){let i=y("#e6d4ac"),s=y("#c8b488");n.box(t,-9,9,11,19,-9,9,i),n.box(t,-9.6,9.6,18.6,19.4,-9.6,9.6,s);for(let r of[-9,9])for(let o of[-9,9]){let a=re(t,r,-2,o);Gn(n,...a,40,2.1,1.6,i);for(let l of[12,20,29])n.box(t,r-2.7,r+2.7,l,l+.8,o-2.7,o+2.7,s);Fn(n,...re(t,r,39,o),2,2.8,i,()=>.5),Vi(n,t,r,o,.3,41,45,4,s)}for(let r of[1,-1])for(let o of[-6.6,6.6])n.box(t,o-1.2,o+1.2,-2,11,r*9-.8,r*9+.8,i),n.box(t,r*9-.8,r*9+.8,-2,11,o-1.2,o+1.2,i)},l71baz(n,t,e){let i=y("#d8b888");n.box(t,-2.6,2.6,-2,19,-2.6,2.6,i),n.box(t,-3.2,3.2,19,19.8,-3.2,3.2,nt(i,.85));for(let s of[1,-1])n.box(t,-1.7,1.7,14,17.4,s*2.62-.06,s*2.62+.06,y("#f6f2e6")),n.box(t,s*2.62-.06,s*2.62+.06,14,17.4,-1.7,1.7,y("#f6f2e6")),n.box(t,-.12,.12,15.6,17,s*2.7-.06,s*2.7+.06,y("#22242a")),n.box(t,s*2.7-.06,s*2.7+.06,15.6,17,-.12,.12,y("#22242a"));Vi(n,t,0,0,4.2,19.8,25,4,y("#a8482e"))}});var S0={mum:{w:["#c9b48c","#b8a07a","#d8c8a4","#a89c8a","#c4a06c"],t:"#f2e8d2",f:[3,5],k:"arch",r:"tile",bal:1,lm:"l71mum"},sub:{w:["#e4e0d6","#c8d2d8","#d8c4b4","#b8c4c8","#e8d8bc"],t:"#8fa0ac",f:[8,18],k:"sq",r:"flat",low:.45},pun:{w:["#e2c6a0","#d8a878","#eadfc8","#c98a64","#e8d2b8"],t:"#8a5a34",f:[4,8],k:"sq",r:"flat",bal:1,lm:"wada"},del:{w:["#b8664a","#d8c4a0","#c47a58","#e2d4bc","#a85a42"],t:"#f0e2c8",f:[2,4],k:"arch",r:"chh",lm:"l71del"},jai:{w:["#d98e72","#e09c80","#cf8266","#e6aa8c","#d88a6a"],t:"#fbede0",f:[2,4],k:"jhar",r:"chh",lm:"l71jai"},kol:{w:["#e2c468","#d8b050","#c8886a","#e8d8a8","#d0a058"],t:"#fbf4e0",f:[3,4],k:"shut",r:"para",bal:1,cl:1,lm:"l71kol"},blr:{w:["#7fa6bc","#9cb8c6","#6a93ac","#d8dcd8","#88aeb8"],t:"#dde8ec",f:[6,14],k:"glass",r:"flat",lm:"l71blr"},che:{w:["#8ec4bc","#f0c8a0","#e8a8a0","#b8d0e4","#f2dc98"],t:"#ffffff",f:[2,4],k:"sq",r:"flat",bal:1,lm:"gopuram"},hyd:{w:["#e6dac2","#d8c8aa","#f0e8d8","#c8b490","#dccdb0"],t:"#fffaee",f:[3,6],k:"arch",r:"para",lm:"l71hyd"},baz:{w:["#e8c890","#a8c8b8","#e4b0a0","#d8d0b8","#c8b8d8"],t:"#8a6a4a",f:[1,3],k:"sq",r:"tile",lm:"l71baz"}};function w0(n,t,e,i,s,r,o,a,l,c){let h=(U,E)=>i>0?[U,E]:[-E,-U],p=-i,f=y(a.t),u=y(nn(a.w,l)),d=y("#38404a"),x=(U,E,b,w,$,q)=>{let B=-i*U,N=(k,M)=>re(e,B,k,M);p>0?n.quad(N(E,$),N(E,w),N(b,w),N(b,$),q):n.quad(N(E,w),N(E,$),N(b,$),N(b,w),q)};if(a.low&&!c&&l()<a.low){for(let U=-s/2;U<s/2-1;U+=4.2){let E=2.6+l()*2.4,b=l()*1.4;n.box(e,...h(b,b+6),-1.5,E,U,U+4,y(nn(["#b87858","#8fa49c","#c8a878","#a88878"],l))),n.box(e,...h(b-.6,b+6.4),E,E+.16,U-.2,U+4.3,y(nn(["#2f78c0","#2f78c0","#8e8478","#3a86c8"],l))),Zi(t,e,-i*(-b+.03),p,.9,2,U+1,U+2.3,l()<.7?1:.2)}return}let m=c?3.6:0,g=m+(o-(c?1:0))*3.2,A=a.k==="glass",F=Math.max(2,Math.round(s/(A?3.4:3))),L=s/F;n.box(e,...h(0,r),-2,g,-s/2,s/2,u,nt(u,.8));for(let U=c?1:0;U<o;U++){let E=c?m+(U-1)*3.2:U*3.2;if(A){x(.05,E+.7,E+3.05,-s/2+.2,s/2-.2,y(U%2?"#4f7f9a":"#5e90ac"));for(let b=0;b<F;b++)l()<.5&&Zi(t,e,-i*.09,p,E+.9,E+2.8,-s/2+b*L+.2,-s/2+(b+1)*L-.2,.8);continue}n.box(e,...h(-.22,0),E+3.02,E+3.2,-s/2-.15,s/2+.15,f);for(let b=0;b<F;b++){let w=-s/2+(b+.5)*L,$=a.k==="jhar"?.95:.66;a.k==="jhar"?(n.box(e,...h(-.7,0),E+.6,E+2.5,w-$,w+$,f),n.gable(Ds(e,-i*.35,0,w),-.5,.5,E+2.5,.55,-$,$,f,f)):a.k==="arch"?(x(.05,E+.7,E+2.45,w-.9,w+.9,f),x(.05,E+2.45,E+2.8,w-.5,w+.5,f)):a.k==="shut"&&(x(.06,E+.7,E+2.4,w-1.15,w-.68,y("#2f6e4a")),x(.06,E+.7,E+2.4,w+.68,w+1.15,y("#2f6e4a")));let q=a.k==="jhar"?.74:.09;x(q,E+.85,E+2.35,w-$*.72,w+$*.72,d),l()<.62&&Zi(t,e,-i*(q+.03),p,E+.85,E+2.35,w-$*.72,w+$*.72,1),!c&&l()<.16&&n.box(e,...h(-.55,0),E+.5,E+1.1,w+.75,w+1.45,y("#dde2e2"))}if(a.bal&&U&&l()<.6){n.box(e,...h(-1.1,0),E-.02,E+.12,-s/2+.4,s/2-.4,nt(u,.85)),n.box(e,...h(-1.12,-1.04),E+.95,E+1.05,-s/2+.4,s/2-.4,y(a.cl?"#3a4a44":"#7a5438"));for(let b=-s/2+.4;b<s/2-.3;b+=1.1)n.box(e,...h(-1.12,-1.04),E+.1,E+1,b-.03,b+.03,y(a.cl?"#3a4a44":"#7a5438"));if(!c)for(let b=-s/2+1;b<s/2-1.4;b+=1.5)l()<.6&&x(1.16,E+.1,E+1,b,b+1,y(nn(["#e05a4a","#f2c84a","#4a8ac8","#f4f0e8","#5aa06a"],l)))}}if(a.cl&&c)for(let U=0;U<=F;U++)n.box(e,...h(-1.3,-.95),0,g,-s/2+U*L-.17,-s/2+U*L+.17,f);if(a.r==="tile"){let U=s/2+.4,E=re(e,-i*.7,g,U),b=re(e,-i*.7,g,-U),w=re(e,i*r/2,g+2.7,-U),$=re(e,i*r/2,g+2.7,U),q=re(e,i*(r+.6),g,U),B=re(e,i*(r+.6),g,-U),N=y(nn(["#a8482e","#9a4a35","#b0583a"],l));n.up(E,b,w,$,N),n.up(q,B,w,$,nt(N,.9));for(let[k,M,R]of[[E,q,$],[b,B,w]])n.tri(k,M,R,u),n.tri(M,k,R,u)}else if(n.box(e,...h(-.25,r+.2),g,g+.5,-s/2-.2,s/2+.2,f),a.r==="chh")for(let U of[-s*.38,0,s*.38]){let E=U?.9:1.4,b=re(e,i*1.7,g+.5+E*2,U);for(let w of[-E,E])for(let $ of[-E,E])n.box(Ds(e,i*1.7,0,U),w-.12,w+.12,g+.5,g+.5+E*1.8,$-.12,$+.12,u);n.box(Ds(e,i*1.7,0,U),-E-.25,E+.25,g+.5+E*1.8,g+.7+E*1.8,-E-.25,E+.25,f),Fn(n,b[0],b[1]+E*.35,b[2],E*1.05,E*.95,f,()=>.5)}else if(a.r==="para"){n.box(e,...h(-.2,.1),g+1.3,g+1.5,-s/2-.2,s/2+.2,f);for(let U=-s/2;U<=s/2;U+=1.2)n.box(e,...h(-.15,.05),g+.5,g+1.3,U-.12,U+.12,f)}else n.box(e,...h(r*.4,r*.4+3),g+.5,g+3,-1.6,1.6,nt(u,.9)),n.box(e,...h(1.4,2.8),g+.5,g+2,s*.2,s*.2+1.4,y("#1f242a"));if(c)for(let U=-s/2+.3;U+2.8<s/2+.2;U+=3.2)Zi(t,e,-i*.05,p,.25,2.5,U,U+2.8,l()<.8?1:.2),x(.03,.2,2.55,U,U+2.8,y("#4a4238")),n.box(e,...h(-1.1,0),2.72,2.84,U-.1,U+2.9,y(nn(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],l))),n.box(e,...h(-.14,0),2.9,3.55,U,U+2.8,y(a.k==="jhar"?"#fbede0":nn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],l))),a.k==="jhar"&&x(.17,3.12,3.34,U+.5,U+2.3,y("#8a3a2a"));else for(let U of[-s*.36,s*.3])n.box(e,...h(-.16,0),-1,g,U-.08,U+.08,y("#6e6458"))}function A0(n,t,e){let i=e(),s=y(nn(["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520"],e)),r=y("#15181c"),o=y("#27313d");if(i<.34){let a=y("#e9c21d"),l=y("#2c7a3a");n.box(t,-1.25,1.2,.35,1,-.62,.62,l),n.box(t,-1.2,.75,1,1.72,-.6,.6,a),n.box(t,.72,1.05,1.02,1.6,-.5,.5,o),n.box(t,-1,.5,1.12,1.6,-.62,.62,o);for(let[c,h]of[[-.8,.5],[-.8,-.5],[1,0]])n.box(t,c-.24,c+.24,0,.48,h-.07,h+.07,r)}else if(i<.8){n.box(t,-2,2,.35,.95,-.82,.82,s),n.box(t,-1.35,.95,.95,1.48,-.72,.72,o,s);for(let a of[-1.3,1.3])for(let l of[-.75,.75])n.box(t,a-.32,a+.32,0,.64,l-.1,l+.1,r)}else{n.box(t,-3.4,1.6,.8,2.7,-1.1,1.1,s),n.box(t,1.7,3.2,.6,2.4,-1.05,1.05,y("#d97a1e")),n.box(t,3.2,3.23,1.5,2.2,-.95,.95,o);for(let a of[-2.5,2.4])for(let l of[-.95,.95])n.box(t,a-.48,a+.48,0,.95,l-.14,l+.14,r)}}var ei=["#d8574a","#3f7fb8","#e0a63a","#5a9a5a","#f0ece2","#8a5aa0","#2f3e52","#d47aa0","#4aa7a0"],Ui=["#8a5a3a","#a06c48","#6f4730"];function cs(n,t,e){let i=.92+e()*.14;n.box(t,-.17,.17,0,.82*i,-.11,.11,y(nn(["#2b3240","#3d3a36","#4a5568","#6a3a4a"],e))),n.box(t,-.23,.23,.8*i,1.42*i,-.14,.14,y(nn(ei,e))),n.box(t,-.11,.11,1.44*i,1.7*i,-.11,.11,y(nn(Ui,e)),y("#1c1a1a")),e()<.4&&n.box(t,.3,.62,0,.6,-.16,.16,y(nn(["#2f4a6a","#7a3434","#333333"],e)))}function ls(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new ia(i);return s.colorSpace=Ai,s}var K_=()=>{let n=ls(256,256,t=>{let e=Wh(7);t.fillStyle="#8c857c",t.fillRect(0,0,256,256);for(let i=0;i<5200;i++){let s=90+e()*95|0;t.fillStyle=`rgb(${s+8},${s+3},${s-4})`,t.fillRect(e()*256,e()*256,2+e()*3,2+e()*3)}for(let i=0;i<4;i++){let s=i*64+18;t.fillStyle="rgba(30,26,22,.35)",t.fillRect(38,s-2,180,32),t.fillStyle="#bdb8ae",t.fillRect(40,s,176,26),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(40,s,176,4),t.fillStyle="#4c463f";for(let r of[74,170])t.fillRect(r-2,s+6,14,13)}});return n.wrapS=n.wrapT=Zo,n},T0=(n,t)=>ls(768,128,e=>{e.fillStyle="#d8d0be",e.fillRect(0,0,768,128),e.strokeStyle="#4a4438",e.lineWidth=6,e.strokeRect(8,8,752,112),e.fillStyle="#2b2720",e.textAlign="center",e.textBaseline="middle",Qr(e,n.toUpperCase(),384,50,710,58),Qr(e,t,384,98,600,32)}),Q_=(n,t)=>ls(512,160,e=>{e.fillStyle="#f7c81e",e.fillRect(0,0,512,160),e.strokeStyle="#15130c",e.lineWidth=7,e.strokeRect(9,9,494,142),e.fillStyle="#15130c",e.textAlign="center",e.textBaseline="middle";let i=(s,r,o)=>{do e.font=`700 ${o}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`,o-=2;while(e.measureText(s).width>464&&o>16);e.fillText(s,256,r)};t&&t!==n?(i(t,52,52),i(n.toUpperCase(),112,44)):i(n.toUpperCase(),82,56)}),ty=()=>{let n=ls(64,64,t=>{let e=t.createLinearGradient(0,0,0,64);for(let[i,s]of[[0,"#4d86c9"],[.38,"#a9cbe8"],[.49,"#f4f8fb"],[.52,"#b9b49a"],[.62,"#77745c"],[1,"#3d3c34"]])e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,64,64)});return n.mapping=fa,n},Ma='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif',Qr=(n,t,e,i,s,r)=>{do n.font=`700 ${r}px ${Ma}`,r-=2;while(n.measureText(t).width>s&&r>12);n.fillText(t,e,i)},ey=(n,t)=>ls(448,128,e=>{e.fillStyle="#0a0c0f",e.fillRect(0,0,448,128),e.fillStyle="#ffab2e",e.textAlign="center",e.textBaseline="middle",t&&t!==n?(Qr(e,t,224,40,420,52),Qr(e,n.toUpperCase(),224,94,420,46)):Qr(e,n.toUpperCase(),224,66,420,60)}),ny=(n,t)=>ls(1024,64,e=>{e.fillStyle=n,e.textAlign="center",e.textBaseline="middle",e.font=`700 46px ${Ma}`,e.fillText(t||"\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924   VANDE BHARAT",512,34,1e3)}),iy=()=>ls(64,64,n=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,64,64)}),So={kaccha:{n:1,m:0,w:3,l:.4,c:"#a9825a",sh:"#a07a50"},single:{n:1,m:0,w:3,l:.6,c:"#4b4a4a",sh:"#a88b62",ln:1},semi:{n:1,m:0,w:3,l:.8,c:"#55504a",sh:"#a88b62"},pukka:{n:1,m:0,w:3.2,l:1.2,c:"#46464b",sh:"#b39a72",pole:1,ln:1},state:{n:1,m:0,w:3.5,l:1.5,c:"#404046",sh:"#a08c68",pole:1,ln:2},nh2:{n:1,m:0,w:3.6,l:1.9,c:"#3d3d43",sh:"#4a4a50",pole:1,ln:2},ghat:{n:1,m:0,w:3.6,l:.9,c:"#3d3d43",sh:"#6a6a6c",ln:3},city:{n:2,m:1,w:3.3,l:.35,c:"#3c3c42",sh:"#3c3c42",lamp:34,ln:2},nh4:{n:2,m:4.4,w:3.6,l:2.1,c:"#3b3b41",sh:"#47474d",ln:2},nh6:{n:3,m:4.4,w:3.6,l:2.3,c:"#38383e",sh:"#45454b",lamp:60,ln:2},nh8:{n:4,m:2.4,w:3.6,l:2.4,c:"#38383e",sh:"#45454b",lamp:50,rail:1,ln:2},acx:{n:3,m:5,w:3.6,l:2.9,c:"#9c9b93",sh:"#89887f",rail:1,ln:2}},sy=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-56,-42,-31,-23,-17,-12,-8,-4.4,7,11,15,20,26,32,40,52,68,90,118,150,195,250,322,392,475,580,710,900],Ji=(n,t,e,i,s,r,o)=>{let a=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=i[0]-t[0],p=i[1]-t[1],f=i[2]-t[2],u=s[0]-t[0],d=s[1]-t[1],x=s[2]-t[2],m=Math.hypot(a,l,c)<1e-6?[p*x-f*d,f*u-h*x,h*d-p*u]:[l*f-c*p,c*h-a*f,a*p-l*h];m[0]*(t[0]+i[0]-2*o[0])+m[1]*(t[1]+i[1]-2*o[1])+m[2]*(t[2]+i[2]-2*o[2])<0?n.quad(s,i,e,t,r):n.quad(t,e,i,s,r)},Wu=class{constructor(){this.p=[],this.n=[],this.u=[]}add(t,e,i,s,[r,o,a,l]){let c=e[0]-t[0],h=e[1]-t[1],p=e[2]-t[2],f=s[0]-t[0],u=s[1]-t[1],d=s[2]-t[2],x=h*d-p*u,m=p*f-c*d,g=c*u-h*f,A=Math.hypot(x,m,g)||1,F=[t,e,i,s],L=[[r,o],[a,o],[a,l],[r,l]];for(let U of[0,1,2,0,2,3])this.p.push(...F[U]),this.n.push(x/A,m/A,g/A),this.u.push(...L[U])}get empty(){return!this.p.length}geo(){let t=new Yn;return t.setAttribute("position",new hn(this.p,3)),t.setAttribute("normal",new hn(this.n,3)),t.setAttribute("uv",new hn(this.u,2)),t}};function ry(n,t=.27){let e=new Ne,i=y("#17181b"),s=y("#b8bec6"),r=y("#50565e");On(e,-t/2,t/2,0,0,.5,n,i,y("#1d1f23"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];On(e,...a(t/2,t/2+.012),0,0,.31,n,s,s),On(e,...a(t/2+.012,t/2+.02),0,0,.2,n,r,r),On(e,...a(t/2+.02,t/2+.06),0,0,.1,8,s,s);for(let l=0;l<8;l++){let c=l/8*6.2832;e.box(ft,...a(t/2+.02,t/2+.04),Math.sin(c)*.15-.02,Math.sin(c)*.15+.02,Math.cos(c)*.15-.02,Math.cos(c)*.15+.02,s)}}return e}var ga={ord:{L:11.2,W:1.25,H:3.1,y0:.46,r:.5,ax:[2.75,8.35],dual:[0,1],nose:[.5,.22,.35],wy:[1.5,2.4],w:[2.05,10.7],n:8,bars:1,dr:[[.72,1.72]],ey:2.25,carrier:1,fl:1},ac:{L:12,W:1.3,H:3.55,y0:.4,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.75,2.85],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.45,fl:1.1},ace:{L:12,W:1.3,H:3.4,y0:.38,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.65,2.75],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1,pod:"#e3e7ea"},slp:{L:12.4,W:1.3,H:3.75,y0:.4,r:.5,ax:[2.9,8.7,10],dual:[0,1,0],nose:[.95,.42,.4],wy:[1.5,2.15],wy2:[2.55,3.2],w:[2.2,12],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1.1},gt:{L:14.4,W:1.3,H:3.95,y0:.38,r:.52,ax:[3,10.3,11.65],dual:[0,1,0],nose:[1.5,.62,.42],wy:[1.55,2.25],wy2:[2.65,3.35],w:[2.6,13.9],n:9,strip:1,dr:[[1.5,2.4]],ey:2.4,fl:1.1},city:{L:11.8,W:1.28,H:3.1,y0:.3,r:.48,ax:[3,8.9],dual:[0,1],nose:[.42,.2,.3],wy:[1.2,2.35],w:[2,11.3],n:8,strip:1,dr:[[.6,1.75],[5.1,6.35]],ey:2,fl:.55,tanks:1},ecity:{L:12,W:1.28,H:3.05,y0:.28,r:.48,ax:[3.05,9],dual:[0,1],nose:[.45,.22,.3],wy:[1.15,2.35],w:[2,11.5],n:8,strip:1,dr:[[.6,1.8],[5.2,6.5]],ey:2,fl:.5,pod:"#e9edef"},tt:{L:6.6,W:.98,H:2.7,y0:.34,r:.37,ax:[1.15,4.85],dual:[0,1],nose:[1.35,.86,.22],wy:[1.35,2.05],w:[2.7,6.3],n:4,strip:1,dr:[[1.75,2.6]],ey:1.75,fl:.6,rack:1,van:1},tmp:{L:5.3,W:.86,H:2.15,y0:.3,r:.33,ax:[.95,4.1],dual:[0,0],nose:[.75,.72,.2],wy:[1.15,1.75],w:[1.55,5],n:3,dr:[[1.75,2.6]],ey:1.55,fl:.5,van:1,st:1},tvan:{L:6,W:.94,H:2.5,y0:.34,r:.36,ax:[1.1,4.5],dual:[0,1],nose:[1.15,.84,.22],wy:[1.3,1.95],w:[2.1,5.7],n:3,dr:[[1.95,2.8]],ey:1.7,fl:.6,rack:1,bull:1,van:1,st:1},evan:{L:6,W:.95,H:2.4,y0:.26,r:.35,ax:[1.15,4.6],dual:[0,0],nose:[1.15,.84,.22],wy:[1.2,1.9],w:[2.1,5.7],n:3,strip:1,dr:[[1.95,2.85]],ey:1.65,fl:.5,batt:1,van:1,st:1},mb:{L:7.4,W:1.05,H:2.85,y0:.4,r:.4,ax:[1.35,5.5],dual:[0,1],nose:[.8,.5,.28],wy:[1.35,2.2],w:[1.7,7.1],n:5,bars:1,dr:[[1.95,2.85]],ey:1.95,fl:.8,st:1},midi:{L:8.9,W:1.15,H:3,y0:.4,r:.44,ax:[1.6,6.5],dual:[0,1],nose:[.75,.42,.32],wy:[1.4,2.35],w:[1.9,8.6],n:6,strip:1,dr:[[2.4,3.3]],ey:2.05,fl:.8,st:1},tbus:{L:11,W:1.25,H:3.4,y0:.42,r:.48,ax:[2.5,8,9.2],dual:[0,1,0],nose:[.75,.34,.38],wy:[1.6,2.55],w:[2.9,10.7],n:7,bars:1,dr:[[.8,1.7]],ey:2.3,fl:1,rack:1,bull:1,st:1},truck:{L:9.2,W:1.22,H:2.95,y0:.62,r:.52,ax:[1.35,6.5,7.85],dual:[0,1,1],cab:2.1,nose:[.35,.12,.25],wy:[1.75,2.5],ey:2.35,fl:1.2,truck:1},cont:{L:16.2,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:12.2,tx:[8.4,9.75,11.1],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1},tanker:{L:14.8,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:10.8,tx:[8.2,9.5],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1}},oy="\u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930 \u0930\u093E\u091C\u094D\u092F \u092E\u093E\u0930\u094D\u0917 \u092A\u0930\u093F\u0935\u0939\u0928 \u092E\u0939\u093E\u092E\u0902\u0921\u0933",zh=n=>{let t=y(n).map(e=>Math.pow(e,.45454545454545453));return t[0]*.3+t[1]*.59+t[2]*.11},ay=(n,t)=>"#"+new $e(n).multiplyScalar(t).getHexString();function cy(n,t,e,i,s,r){let o=e.cl,a=t.L,l=t.H,c=t.y0,h=e.kind,p=l-c,f=g=>l-g*p,u=(g,A,F,L,U)=>{n.fillStyle=U;let E=i(g),b=i(A);n.fillRect(Math.min(E,b),s(L),Math.abs(b-E),s(F)-s(L))},d=(g,A,F,L,U,E,b,w)=>{let $=B=>i(a*(1-B)),q=B=>s(f(B));n.fillStyle=w,n.beginPath(),n.moveTo($(0),q(g)),n.bezierCurveTo($(F[0]),q(F[1]),$(L[0]),q(L[1]),$(U[0]),q(U[1])),n.bezierCurveTo($(E[0]),q(E[1]),$(b[0]),q(b[1]),$(0),q(A)),n.closePath(),n.fill()},x=t.wy[0],m=zh(o[0])>.5?"#1b2540":"#ffffff";if(h==="ord")u(0,a,c,l,o[1]),u(0,a,c,x-.06,o[0]),u(0,a,c+.52,c+.6,o[2]||"#f2c22e"),u(0,a,c,c+.07,"#22262c"),u(0,a,2.46,2.5,o[0]),r(oy,a*.55,2.66,.24,a*.72,o[0]),r((e.lb?e.lb+"   ":"")+e.o+" \u2013 "+e.d,a*.6,1.24,.26,a*.5,"#fff6e0");else if(h==="ac"||h==="ace")u(0,a,c,l,o[0]),d(.5,1.04,[.13,.5],[.2,.52],[.6,1.04],[.4,1.04],[.2,1.04],o[1]),d(.6,.74,[.2,.56],[.4,.84],[.82,.95],[.5,.8],[.3,.86],o[2]),u(0,a*.88,c,c+.09,"#edbe2e"),r(e.lb,a*.42,1.2,.46,a*.34,o[1]),h==="ace"&&r("ELECTRIC",a*.82,.95,.22,2,"#ffffff");else if(h==="slp"||h==="gt")u(0,a,c,l,o[0]),d(.02,.36,[.04,.42],[.1,.6],[.5,1],[.36,.8],[.06,.72],o[1]),o[2]&&(u(a*.1,a*.68,c+.22,c+.28,o[2]),d(.8,.9,[.1,.9],[.2,.95],[.4,1.04],[.2,1.04],[.1,1.04],o[2])),r(e.lb,a*.42,1.12,.42,a*.34,m);else if(h==="ecity")u(0,a,c,l,o[0]),u(0,a,l-.16,l,o[1]),d(.62,1.04,[.1,.6],[.22,.62],[.42,1.04],[.3,1.04],[.1,1.04],o[1]),d(.56,.66,[.12,.5],[.25,.58],[.5,1.04],[.36,.8],[.14,.66],o[2]),u(0,a*.4,c,c+.22,o[2]),r(e.lb,a*.34,.86,.32,2,"#15304e"),r("ELECTRIC",a*.64,.86,.22,1.3,o[2]);else if(h==="city"){let g=zh(o[0])>.75;u(0,a,c,l,o[0]),g?d(.64,1.04,[.3,.64],[.6,.78],[1,.74],[.9,1.04],[.2,1.04],o[1]):(u(0,a,c,c+.5,ay(o[0],.72)),u(0,a,c+.62,c+.72,o[1])),u(0,a,c+.46,c+.5,o[2]||"#f2c230"),r(e.lb,a*.36,.55,.28,2,g?o[1]:"#fff3d8"),r("CNG",a*.64,.55,.24,1,"#f2c230")}else if(h==="tt")u(0,a,c,l,o[0]),d(.52,.98,[.2,.5],[.45,.6],[.9,.86],[.6,.9],[.3,1],o[1]),r(e.lb,a*.52,1,.24,2,m);else{u(0,a,c,l,o[0]);let g=c+(x-c)*.62,A=o[2]||o[1];u(0,a,c,g,A),u(0,a,g,g+.1,o[1]),u(0,a,l-.12,l,o[1]),h==="evan"&&d(.6,1.04,[.2,.55],[.4,.7],[.7,1.04],[.5,1.04],[.2,1.04],"#3fae6a"),r(e.lb,a*.56,c+(g-c)*.55,Math.min(.32,(g-c)*.55),t.ax[1]-t.ax[0]-1.2,zh(A)>.6?"#1b2540":"#ffffff")}u(0,a,c,c+.06,"#1c2026");for(let g of t.ax)n.fillStyle="#0c0e11",n.beginPath(),n.arc(i(g),s(t.r),Math.abs(s(0)-s(t.r+.12)),0,7),n.fill()}var ly=(n,t,e)=>{let i=e?2048:1024,s=i/4,r=ls(i,i*.625,o=>{o.textAlign="center",o.textBaseline="middle",n.truck||[1,-1].forEach((h,p)=>{o.save(),o.beginPath(),o.rect(0,p*s,i,s),o.clip();let f=i/n.L,u=s/(n.H-n.y0),d=g=>h>0?i-g*f:g*f,x=g=>p*s+(n.H-g)*u;cy(o,n,t,d,x,(g,A,F,L,U,E)=>{if(!g)return;o.save(),o.translate(d(A),x(F)),o.scale(f/u,1),o.fillStyle=E;let b=L*u*1.1;do o.font=`800 ${b}px ${Ma}`,b-=2;while(o.measureText(g).width*(f/u)>U*f&&b>8);o.fillText(g,0,0),o.restore()}),o.restore()});let a=s*2,l=i*.125,c=i/4;(t.signs||[]).forEach(([h,p,f,u=2],d)=>{f&&(o.fillStyle=f,o.fillRect(d*c,a,c,l)),o.save(),o.translate((d+.5)*c,a+l/2),o.scale(2/u,1),o.fillStyle=p;let x=l*.68;do o.font=`800 ${x}px ${Ma}`,x-=2;while(o.measureText(h).width>c*.92*u/2&&x>8);o.fillText(h,0,0),o.restore()})});return r.anisotropy=4,r},Sr=n=>[n/4+.002,.002,(n+1)/4-.002,.198];function D0(n,t,e,i,s,r,o){let{W:a,H:l,y0:c,wy:h}=n,[p,f,u]=n.nose,d=l-.3,x=n.van?h[0]-.12:n.truck?h[0]:h[0]-.25,m=Math.min(d-.02,n.truck?h[1]+.05:Math.max(h[1],n.wy2?n.wy2[0]:0)+.12),g=[[a,c],[a,Math.min(c+.35,x-.1)],[a,x],[a,m],[a,d],[a-.04,d+.14],[a-.15,l-.06],[a-.42,l],[0,l+.03]],A=g.length,F=[0,(c+l)/2,0],L=-e/2,U=(B,N)=>{let k=B<0?p:.22,M=B<0?u:.14,R=N*Math.PI/2,W=M*(1-Math.cos(R)),O=k*Math.sin(R),z=B<0?f:.06;return g.map(([C,G])=>{let X=xn(x-.05,l,G);return[C*(a-W)/a,G>d?G-W*.55:G<c+.1?G+W*.15:G,B*(e/2-k+O*(1-z*X))]})},E=B=>[-B[0],B[1],B[2]],b=[0,.4,.7,.88,1],w=(B,N)=>(N<0?i:r)(B);for(let B of[-1,1]){let N=U(B,0);for(let k=1;k<b.length;k++){let M=U(B,b[k]);for(let R=0;R<A-1;R++){let W=(g[R][1]+g[R+1][1])/2,O=R===2&&k>(B<0?1:3)&&!(B>0&&n.truck),z=O?t.gk:R>=5?s:w(W,B),C=O?t.gls:t.body;Ji(C,N[R],M[R],M[R+1],N[R+1],z,F),Ji(C,E(N[R]),E(M[R]),E(M[R+1]),E(N[R+1]),z,F)}N=M}for(let k=0;k<A-1;k++){let M=(g[k][1]+g[k+1][1])/2,R=k===2&&!(B>0&&n.truck);Ji(R?t.gls:t.body,N[k],N[k+1],E(N[k+1]),E(N[k]),R?t.gk:k>=5?s:w(M,B),[0,N[k][1],0])}}t.front=B=>L+p*f*xn(x-.05,l,B);let $=U(-1,0),q=U(1,0);for(let B=o?4:0;B<A-1;B++){let N=B>=5?s:i((g[B][1]+g[B+1][1])/2);Ji(t.body,$[B],q[B],q[B+1],$[B+1],N,F),Ji(t.body,E($[B]),E(q[B]),E(q[B+1]),E($[B+1]),N,F)}if(Ji(t.body,$[0],q[0],E(q[0]),E($[0]),y("#15181c"),F),o){let B=L+p,N=e/2-.22,k=R=>1-.4*(l-R)/(l-c),M=R=>(R-L)/e;t.tx.add([a,c,N],[a,c,B],[a,d,B],[a,d,N],[1-M(N),.6,1-M(B),k(d)]),t.tx.add([-a,c,B],[-a,c,N],[-a,d,N],[-a,d,B],[M(B),.2,M(N),k(d)-.4])}}var Gh=()=>({body:new Ne,det:new Ne,gls:new Ne,glow:new Ne,lamp:new Ne,tail:new Ne,amb:new Ne,tx:new Wu,gk:y("#1d2833")}),Tc=(n,t,e,i,s,r,o,a)=>{let l=[t*e,r,i],c=[t*e,r,s],h=[t*e,o,s],p=[t*e,o,i];t>0?n.quad(c,l,p,h,a):n.quad(l,c,h,p,a)};function N0(n,t,e,i){let{W:s,H:r,y0:o}=t,a=n.det,l=y("#1a1d22"),c=y("#b9c0c8"),h=-e/2,p=n.front,f=t.truck?o+.42:o+.36,u=t.van;a.box(ft,-s+.1,s-.1,o-.12,o+.2,h-.09,h+.25,i||y("#2a2e34"));for(let x of[1,-1]){let m=(A,F)=>x>0?[A,F]:[-F,-A];a.box(ft,...m(s-.56,s-.2),f-.02,f+.2,p(f)-.03,p(f)+.2,c),n.lamp.box(ft,...m(s-.53,s-.35),f+.02,f+.17,p(f)-.045,p(f)-.02,[1,1,1]),n.amb.box(ft,...m(s-.32,s-.23),f+.02,f+.17,p(f)-.045,p(f)-.02,[1,1,1]);let g=t.truck?t.wy[1]+.1:u?t.wy[0]+.1:r-.45;a.box(ft,...m(s-.08,s+.28),g,g+.04,h+.12,h+.17,l),a.box(ft,...m(s+.14,s+.32),g-(u?.02:.42),g+(u?.2:.03),h+.1,h+.2,l)}a.box(ft,-.42,.42,f+.02,f+.17,p(f)-.02,p(f)+.1,l);for(let x=0;x<3;x++)a.box(ft,-.4,.4,f+.04+x*.045,f+.055+x*.045,p(f)-.03,p(f),c);a.box(ft,-.26,.26,o-.02,o+.1,h-.105,h-.08,y("#f2c230"));let d=u?t.wy[0]-.12:t.truck?t.wy[0]:t.wy[0]-.25;for(let x of[-.5,.3]){let m=p(d)-.02,g=p(d+.55)-.02;a.quad([x,d+.02,m],[x-.03,d+.02,m],[x+.3,d+.55,g],[x+.33,d+.55,g],l)}}function Vh(n,t,e,i,s=t.W){for(let r of[1,-1]){let o=(a,l)=>r>0?[a,l]:[-l,-a];n.det.box(ft,...o(s-.32,s-.06),i,i+.46,e-.04,e+.03,y("#2a1416")),n.tail.box(ft,...o(s-.3,s-.08),i+.2,i+.43,e+.03,e+.045,[1,1,1]),n.amb.box(ft,...o(s-.3,s-.08),i+.03,i+.17,e+.03,e+.045,[1,1,1])}n.det.box(ft,-s+.05,s-.05,t.y0-.12,t.y0+.14,e-.2,e+.06,y("#2a2e34"))}function hy(n,t){let e=Gh(),{L:i,W:s,H:r,y0:o,wy:a}=n,l=t.kind,c=t.cl,h=-i/2,p=y("#12161b"),f=y("#263544"),u=y(c[0]),d=Wh(91+i*10|0),x=e.det,m=a[0],g=y(c[1]||c[0]),A=y(c[2]||c[1]||c[0]),F=l==="ord"?N=>N<m-.3?u:g:n.st?N=>N<m-.35?A:u:()=>u,L=l==="ord"||l==="ecity"?g:nt(u,zh(c[0])>.6?.97:1.12);D0(n,e,i,F,L,F,!0),N0(e,n,i);let U=[a].concat(n.wy2?[n.wy2]:[]),E=(n.w[1]-n.w[0])/n.n,b=!!n.wy2,w=t.ac||b;for(let N of[1,-1])for(let[k,M]of U){let R=(G,X,lt,_t,st,yt,ht)=>Tc(G,N,X,h+lt,h+_t,st,yt,ht),W=(G,X)=>N<0&&n.dr.find(lt=>X>lt[0]-.02&&G<lt[1]+.02),O=(G,X)=>{if(n.strip||R(x,s+.006,G-.04,X+.04,k-.05,M+.05,p),R(e.gls,s+.012,G,X,k,M,nt(f,.85+d()*.4)),R(e.glow,s+.024,G,X,k,M,nt([1,.82,.52],.45+d()*.45)),!b&&d()<.8){let lt=Pt(G,X,.35+d()*.3),_t=nt(y(nn(Ui,d)),.62),st=nt(y(nn(ei,d)),.5),yt=k+(M-k)*.42;R(x,s+.016,lt-.2,lt+.2,k,yt-.02,st),R(x,s+.016,lt-.1,lt+.1,yt,yt+.25,_t),R(x,s+.018,lt-.11,lt+.11,yt+.17,yt+.27,nt(p,1.3))}if(w){let lt=nt(y(b?"#8a5a3a":l==="ac"?"#3d5f94":"#4a6a5a"),.7);R(x,s+.02,G,G+(X-G)*.16,k,M,lt),R(x,s+.02,X-(X-G)*.16,X,k,M,lt)}if(n.bars){R(x,s+.02,(G+X)/2-.02,(G+X)/2+.02,k,M,y("#b9c0c8"));for(let lt of[.22,.4])R(x,s+.02,G,X,k+(M-k)*lt,k+(M-k)*lt+.025,y("#b9c0c8"))}};if(n.strip)for(let[G,X]of N>0?[[n.nose[0],n.w[1]]]:[[n.nose[0],n.dr[0][0]]].concat(n.dr.map((lt,_t)=>[lt[1],n.dr[_t+1]?n.dr[_t+1][0]:n.w[1]])))X-G>.05&&R(x,s+.006,G,X,k-.07,M+.07,p);for(let G=0;G<n.n;G++){let X=n.w[0]+G*E+.05,lt=n.w[0]+(G+1)*E-.05,_t=W(X,lt);_t?_t[0]-X>.35?O(X,_t[0]-.06):lt-_t[1]>.35&&O(_t[1]+.06,lt):O(X,lt)}let z=n.nose[0]*.8,C=(N<0?n.dr[0][0]:n.w[0])-.08;C-z>.4&&k===m&&(R(x,s+.01,z,C,k-.05,M+.05,p),R(e.gls,s+.016,z+.05,C-.05,k,M,f))}let $=Math.min(a[1]+.16,r-.34);e.doors=[];for(let[N,k]of n.dr){let M=h+N,R=h+k,W=(G,X,lt,_t,st,yt,ht)=>Tc(G,-1,X,lt,_t,st,yt,ht),O=k-N,z=Math.max(1,Math.round((n.fl-o)/.28));W(x,s+.026,M-.05,R+.05,o-.02,$+.05,y("#31363d")),W(x,s+.029,M,R,o,$,y("#0b0d10"));for(let G=0;G<z;G++)W(x,s+.031,M,R,o+G*(n.fl-o)/z+.2,o+G*(n.fl-o)/z+.25,y("#9aa1a9"));W(e.glow,s+.033,M,R,o,$,[.5,.42,.28]);let C=(G,X)=>{let lt=new Ne,_t=l==="ord"||n.van?n.st?A:u:p,st=n.van||n.bars?m:.75,yt=(ht,bt,Rt,ot,Tt,Z,rt)=>lt.box(ft,Rt,ot,ht,bt,X>0?Tt:-Z,X>0?Z:-Tt,rt);return yt(o+.02,$,-.025,.025,0,G,_t),yt(st+.05,$-.1,-.035,-.025,.09,G-.09,f),yt(o+.14,Math.max(o+.3,st-.12),-.035,-.025,.09,G-.09,n.van||n.bars?nt(_t,.85):f),yt(st-.02,st+.4,-.07,-.035,G-.12,G-.09,y("#f2c230")),lt};O>1.05?e.doors.push([M,C(O/2-.01,1),1],[R,C(O/2-.01,-1),-1]):e.doors.push([M,C(O,1),1])}e.gate=n.dr.map(([N,k])=>h+(N+k)/2);let q=(N,k,M,R,W)=>x.box(ft,-N,N,r-.02,r+k,h+M,h+R,W),B=y("#8b929b");if(n.carrier||n.rack){let N=i*(n.carrier?.42:n.van?.4:.24),k=i-.35,M=s-.14,R=n.carrier?.32:.26,W=n.carrier?B:p;for(let C of[.1,R]){for(let G of[1,-1])x.box(ft,G*M-.02,G*M+.02,r+C-.04,r+C,h+N,h+k,W);for(let G of[N,k])x.box(ft,-M,M,r+C-.04,r+C,h+G-.02,h+G+.02,W)}for(let C=N;C<=k+.01;C+=(k-N)/6){for(let G of[1,-1])x.box(ft,G*M-.02,G*M+.02,r-.08,r+R,h+C-.02,h+C+.02,W);x.box(ft,-M,M,r+.06,r+.1,h+C-.03,h+C+.03,W)}let O=["#7a3434","#2f4a6a","#4c6b3c","#8a6a2f","#3d3a36","#a0522d"];for(let C=N+.2;C<k-.7;){let G=.5+d()*.5;if(d()<(n.carrier?.45:.8)){let X=-M+.12+d()*.5;x.box(ft,X,Math.min(M-.08,X+.6+d()*.6),r+.1,r+.32+d()*.34,h+C,Math.min(h+k-.05,h+C+G),y(nn(O,d)))}C+=G+.08}let z=i/2+.05;for(let C of[.35,.75])x.box(ft,C-.02,C+.02,o+.6,r+.1,z-.02,z+.03,W);for(let C=o+.75;C<r;C+=.32)x.box(ft,.35,.75,C,C+.035,z-.01,z+.03,W)}if(n.tanks){for(let N of[-.75,-.25,.25,.75])x.box(ft,N-.2,N+.2,r,r+.32,-2.4,2,nt(y("#d3d8dd"),N>0?1:.95));x.box(ft,-1,1,r-.02,r+.12,-2.6,2.2,B)}if(n.pod){let N=y(n.pod);q(s-.2,.34,i*.18,i*.46,N),q(s-.2,.34,i*.5,i*.76,N);for(let k of[1,-1])for(let M of[.2,.52])for(let R=0;R<4;R++)Tc(x,k,s-.19,h+i*M+R*.7,h+i*M+R*.7+.5,r+.08,r+.26,p)}else t.ac&&!n.van&&(q(s-.35,.24,i*.4,i*.66,nt(L,.94)),q(s-.5,.1,i*.12,i*.2,nt(L,.9)));if(n.bull){for(let N of[-.5,0,.5])x.box(ft,N-.03,N+.03,o-.1,o+.75,h-.2,h-.14,p);for(let N of[.1,.45,.75])x.box(ft,-s+.2,s-.2,o+N-.03,o+N+.03,h-.2,h-.14,p)}n.batt&&x.box(ft,-s+.1,s-.1,o-.1,o+.03,-1.2,1.5,y("#39424d")),Vh(e,n,i/2,o+.25);{let N=i/2+.012,k=s-.42;x.quad([-k,m+.05,N],[k,m+.05,N],[k,a[1],N],[-k,a[1],N],p),e.gls.quad([-k+.06,m+.1,N+.006],[k-.06,m+.1,N+.006],[k-.06,a[1]-.05,N+.006],[-k+.06,a[1]-.05,N+.006],f),e.tx.add([-.3,o+.7,N+.01],[.3,o+.7,N+.01],[.3,o+.88,N+.01],[-.3,o+.88,N+.01],Sr(0))}if(!n.van){let N=r-.36,k=r-.1,M=e.front,R=Math.min(.95,s-.35),W=M(N)-.04,O=(z,C,G,X,lt,_t)=>z.quad([C,G,lt],[-C,G,lt],[-C,X,lt],[C,X,lt],_t);x.box(ft,-R-.06,R+.06,N-.03,k+.03,W+.004,W+.5,p),e.led=[[R,N,W],[-R,N,W],[-R,k,W],[R,k,W]]}return e.wh=n.ax.map((N,k)=>({z:h+N,x:s-.15,dual:n.dual[k]})),[{o:e,L:i,off:0,h:i*.28}]}function fy(n,t,e){let{L:i,W:s,H:r,y0:o,cab:a}=n,l=t.kind,c=t.cl,h=!!n.tr,p=h?6.1:i,f=y("#1b1e23"),u=y("#3a3f47"),d=y("#b9c0c8"),x=y(c[2]||"#f28c28"),m=-p/2,g=Gh(),A=Gh(),F=m+a/2;D0(n,A,a,()=>x,nt(x,1.05),()=>nt(x,.85),!1),N0(A,n,a,l==="truck"?y("#c0392b"):null);for(let B of["body","det","gls","glow","lamp","tail","amb"]){let N=A[B],k=g[B];for(let M=0;M<N.p.length;M+=3)k.p.push(N.p[M],N.p[M+1],N.p[M+2]+F);for(let M of N.n)k.n.push(M);for(let M of N.c)k.c.push(M)}let L=g.det;for(let B of[1,-1]){let N=(k,M,R,W,O,z,C)=>Tc(k,B,M,R,W,O,z,C);N(L,s+.008,m+.42,m+a-.4,n.wy[0]-.05,n.wy[1]+.05,f),N(g.gls,s+.014,m+.48,m+a-.46,n.wy[0],n.wy[1],y("#2b3b4a"));for(let k of[m+.4,m+a-.4])N(L,s+.008,k,k+.03,o+.1,n.wy[1],nt(x,.6));L.box(ft,...B>0?[s,s+.12]:[-s-.12,-s],o-.15,o-.08,m+.5,m+1.1,d),N(L,s+.008,m+.36,m+a-.1,o+.5,o+.56,l==="truck"?y("#f2c230"):nt(x,.75))}for(let B of[-.45,.45])L.box(ft,B-.07,B+.07,.72,.95,m+.6,p/2-.1,u);if(L.box(ft,s-.62,s-.06,.42,.92,m+a+.25,m+a+1.35,d),L.box(ft,-s+.06,-s+.55,.45,.9,m+a+.25,m+a+.95,u),g.wh=n.ax.map((B,N)=>({z:m+B,x:s-.14,dual:n.dual[N]})),l==="truck"){let B=m+a+.12,N=i/2,k=1.02,M=2.75,R=7,W=(N-B)/R,O=y(c[0]),z=y("#f2c230"),C=y("#c0392b");L.box(ft,-s,s,k-.14,k,B,N,y("#2a7a3a")),g.body.box(ft,-s+.03,s-.03,k,M,B,N,O);for(let X of[1,-1]){let lt=(_t,st)=>X>0?[s-.03+_t,s-.03+st]:[-s+.03-st,-s+.03-_t];for(let _t=0;_t<=R;_t++){let st=B+_t*W;L.box(ft,...lt(0,.05),k,M+.04,Math.max(B,st-.05),Math.min(N,st+.05),z)}for(let _t of[k+.02,k+.58,k+1.14,M-.06])L.box(ft,...lt(0,.045),_t,_t+.08,B,N,_t>M-.1?C:z);for(let _t=0;_t<R;_t++)for(let st=0;st<3;st++){let yt=B+(_t+.5)*W,ht=k+.36+st*.56,bt=.16,Rt=X*(s-.012);Ji(L,[Rt,ht-bt,yt],[Rt,ht,yt+bt],[Rt,ht+bt,yt],[Rt,ht,yt-bt],(_t+st)%2?z:C,[0,ht,yt])}}let G=y(t.load||"#66793a");for(let X=0;X<6;X++){let _t=Pt(B+.06,N-.1,X/6),st=Pt(B+.06,N-.1,(X+1)/6),yt=ht=>.62*Math.sqrt(Je(Math.min(ht,1-ht)*4.8+.15));for(let ht=0;ht<9;ht++){let bt=rt=>{let wt=Math.PI*rt/9;return[-Math.cos(wt)*(s-.02),Math.pow(Math.sin(wt),.6)]},Rt=bt(ht),ot=bt(ht+1),Tt=yt(X/6),Z=yt((X+1)/6);Ji(g.body,[Rt[0],M+Rt[1]*Tt,_t],[ot[0],M+ot[1]*Tt,_t],[ot[0],M+ot[1]*Z,st],[Rt[0],M+Rt[1]*Z,st],nt(G,.9+.16*((X+ht)%2)),[0,1.5,(_t+st)/2])}}for(let X of[B+.06,N-.1])g.body.box(ft,-s+.1,s-.1,M-.1,M+.22,X-.02,X+.02,nt(G,.85));return L.box(ft,-s+.05,s-.05,r-.02,r+.42,m+.35,m+.5,C),g.tx.add([s-.14,r+.05,m+.34],[-s+.14,r+.05,m+.34],[-s+.14,r+.36,m+.34],[s-.14,r+.36,m+.34],Sr(1)),L.box(ft,-s+.02,s-.02,k+.05,M,N-.02,N+.03,z),L.box(ft,-s+.12,s-.12,k+.62,M-.1,N+.03,N+.04,O),g.tx.add([-s+.15,k+.14,N+.045],[s-.15,k+.14,N+.045],[s-.15,k+.56,N+.045],[-s+.15,k+.56,N+.045],Sr(0)),g.tx.add([-.7,k+1.02,N+.045],[.7,k+1.02,N+.045],[.7,k+1.42,N+.045],[-.7,k+1.42,N+.045],Sr(2)),Vh(g,{...n,y0:.72},N,.56,1.1),[{o:g,L:p,off:0,h:2.6}]}L.box(ft,-.5,.5,.95,1.12,m+3.9,m+5.1,f),L.box(ft,-s+.1,s-.1,r,r+.7,m+.9,m+1.9,nt(x,1.02)),Vh(g,{...n,y0:.72},p/2,.6,1.1);let U=Gh(),E=U.det,b=n.tr,w=-b/2,$=b/2;for(let B of[-.5,.5])E.box(ft,B-.09,B+.09,.98,1.24,w+.2,$-.05,u);let q=n.tx.map(B=>w+B);for(let B of[1,-1]){let N=(k,M)=>B>0?[k,M]:[-M,-k];for(let k of[.62,.85])E.box(ft,...N(s-.085,s-.035),k,k+.08,w+3.4,q[0]-.75,d);E.box(ft,...N(.64,.76),.2,1,w+2.6,w+2.75,u);for(let k of q)E.box(ft,...N(s-.42,s),1.1,1.14,k-.6,k+.6,f)}if(l==="cont"){let B=y(c[0]),N=1.28,k=3.98,M=1.22,R=(O,z,C)=>O>0?[M+z,M+C]:[-M-C,-M-z];U.body.box(ft,-M,M,N,k,w,$,B,nt(B,1.12));let W=e?46:24;for(let O of[1,-1]){for(let G=0;G<W;G++){let X=w+.25+(G+.5)*(b-.5)/W;Tc(E,O,M+.02,X-.06,X+.06,N+.14,k-.14,nt(B,.82))}for(let G of[w,$-.16])E.box(ft,...R(O,0,.03),N,k,G,G+.16,nt(B,.7));for(let G of[N,k-.13])E.box(ft,...R(O,0,.03),G,G+.13,w,$,nt(B,.7));let z=O>0?[1.9,-4.6]:[-4.6,1.9],C=O>0?[-1,-4.2]:[-4.2,-1];U.tx.add([O*(M+.034),2.75,z[0]],[O*(M+.034),2.75,z[1]],[O*(M+.034),3.6,z[1]],[O*(M+.034),3.6,z[0]],Sr(1)),U.tx.add([O*(M+.034),2.15,C[0]],[O*(M+.034),2.15,C[1]],[O*(M+.034),2.5,C[1]],[O*(M+.034),2.5,C[0]],Sr(2))}for(let O of[-.8,-.25,.25,.8])E.box(ft,O-.02,O+.02,N+.1,k-.1,$+.01,$+.05,d);E.box(ft,-.01,.01,N,k,$,$+.015,f)}else{let B=e?24:14,N=t.lpg?1.15:.98,k=t.lpg?1.15:1.22,M=1.32+N,R=y(c[0]),W=y(c[1]),O=[[w,.02],[w+.06,.62],[w+.22,.88],[w+.5,1],[$-.5,1],[$-.22,.88],[$-.06,.62],[$,.02]];for(let z=0;z<O.length-1;z++)for(let C=0;C<B;C++){let G=(st,yt)=>{let ht=st/B*6.2832;return[Math.sin(ht)*k*O[yt][1],M+Math.cos(ht)*N*O[yt][1],O[yt][0]]},X=st=>{let yt=st/B*6.2832,ht=z<3?-.6:z>3?.6:0,bt=1-Math.abs(ht)*.4;return[Math.sin(yt)*bt,Math.cos(yt)*bt,ht]},lt=Math.cos((C+.5)/B*6.2832),_t=lt<.02&&lt>-.4?W:R;U.body.squad(G(C,z),G(C,z+1),G(C+1,z+1),G(C+1,z),X(C),X(C),X(C+1),X(C+1),_t)}for(let z of[1,-1]){let C=z*(k+.02),G=z>0?[2.6,-2.6]:[-2.6,2.6],X=z>0?[$-.9,$-1.9]:[$-1.9,$-.9];U.tx.add([C*.99,M+.1,G[0]],[C*.99,M+.1,G[1]],[C*.93,M+.5,G[1]],[C*.93,M+.5,G[0]],Sr(1)),U.tx.add([C,M-.38,X[0]],[C,M-.38,X[1]],[C,M+.02,X[1]],[C,M+.02,X[0]],Sr(2))}for(let z=0;z<5;z++){let C=w+1+z*(b-2)/4;E.box(ft,-.8,.8,1.2,1.5,C-.08,C+.08,u)}if(!t.lpg){E.box(ft,-.3,.3,M+N-.02,M+N+.05,w+.6,$-.6,d);for(let z=0;z<4;z++)Zn(E,0,w+1.6+z*(b-3.2)/3,M+N,M+N+.16,.24,12,d,d)}for(let z of[-.22,.22])E.box(ft,z-.02,z+.02,1.2,M+N,$+.02,$+.06,d);for(let z=1.35;z<M+N;z+=.3)E.box(ft,-.22,.22,z,z+.03,$+.02,$+.06,d)}return Vh(U,{...n,y0:.72},$,.6,1.15),U.tx.add([-.3,.9,$+.065],[.3,.9,$+.065],[.3,1.08,$+.065],[-.3,1.08,$+.065],Sr(0)),U.wh=q.map(B=>({z:B,x:s-.14,dual:1})),[{o:g,L:p,off:i/2-p/2,h:1.6},{o:U,L:b,off:-i/2+b/2,h:3.4}]}function Ac(n,t,e,i){let s=y("#15181c"),r=y("#27313d"),o=(f,u,d)=>{for(let x of f)for(let m of[d,-d])n.box(t,x-u,x+u,0,u*2,m-.1,m+.1,s)},a=["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520","#f4f4f2","#8a1f2b"],l=y(nn(a,e)),c=(f,u,d)=>{for(let x of[u,-u])n.box(t,f-.02,f+.02,d,d+.14,x-.1,x+.1,y("#d8322b"))};if(i==="auto"){let f=y("#e9c21d"),u=y("#2c7a3a");return n.box(t,-1.25,1.2,.35,1,-.62,.62,u),n.box(t,-1.2,.75,1,1.72,-.6,.6,f),n.box(t,.72,1.05,1.02,1.6,-.5,.5,r),n.box(t,-1,.5,1.12,1.6,-.62,.62,r),o([-.8],.24,.5),n.box(t,.76,1.24,0,.48,-.07,.07,s),c(-1.26,.45,.6),[1.22,.3,.75]}if(i==="scoot"){n.box(t,-.75,.6,.35,.75,-.13,.13,l),n.box(t,.45,.65,.5,1.05,-.1,.1,l),n.box(t,.45,.52,1,1.06,-.35,.35,s);for(let f of[-.65,.68])n.box(t,f-.28,f+.28,0,.56,-.06,.06,s);return n.box(t,-.35,.05,.78,1.35,-.22,.22,y(nn(ei,e))),n.box(t,-.28,0,1.38,1.66,-.13,.13,y(nn(["#23272d","#c0392b","#eceff1"],e))),n.box(t,-.1,.35,.6,.8,-.2,.2,y("#2b3240")),e()<.5&&(n.box(t,-.75,-.4,.8,1.35,-.2,.2,y(nn(ei,e))),n.box(t,-.7,-.44,1.38,1.62,-.12,.12,y("#1c1a1a"))),[.66,0,.85]}if(i==="car"||i==="jeep"){let f=i==="jeep",u=f?.25:0,d=f?2.15:1.95;n.box(t,-d,d,.3+u*.3,.9+u,-.82,.82,l);let x=[[-d+.15,.9+u],[d-.95,.9+u],[d-1.55,1.45+u*1.4],[-d+(f?.2:.7),1.45+u*1.4]],m=(A,F)=>re(t,x[A][0],x[A][1],F*(A<2?.76:.66)),g=re(t,0,1.1,0);return Ji(n,m(0,1),m(1,1),m(2,1),m(3,1),r,g),Ji(n,m(0,-1),m(1,-1),m(2,-1),m(3,-1),r,g),Ji(n,m(1,-1),m(1,1),m(2,1),m(2,-1),r,g),Ji(n,m(0,-1),m(0,1),m(3,1),m(3,-1),r,g),Ji(n,m(3,-1),m(3,1),m(2,1),m(2,-1),l,g),o([-d+.7,d-.75],f?.36:.31,.76),c(-d-.01,.62,.62+u),[d+.01,.6,.62+u]}if(i==="van")return n.box(t,-2.3,1.9,.35,2,-.85,.85,l),n.box(t,1.9,2.35,.35,1.2,-.82,.82,l),n.box(t,1.9,1.96,1.2,1.85,-.75,.75,r),n.box(t,-2.1,1.7,1.2,1.75,-.865,.865,r),o([-1.5,1.5],.34,.78),c(-2.31,.7,.7),[2.36,.6,.7];if(i==="bus"){let f=nn([["#b8322c","#efe6d0"],["#f4f4f2","#2e86c1"],["#f4f4f2","#ee7d1f"],["#b8322c","#efe6d0"]],e);n.box(t,-5.4,5.4,.45,1.45,-1.22,1.22,y(f[0])),n.box(t,-5.4,5.4,1.45,3.05,-1.22,1.22,y(f[1])),n.box(t,-5.1,4.6,1.55,2.4,-1.235,1.235,r);for(let u=0;u<7;u++)n.box(t,-5+u*1.4,-4.9+u*1.4,1.55,2.4,-1.245,1.245,y(f[1]));return n.box(t,5.4,5.43,1.4,2.6,-1.1,1.1,r),o([-3.2,3],.48,1.08),c(-5.41,1,.8),[5.42,.9,.75]}let h=y(nn(["#1f5fa8","#b8382e","#3c8a57","#e0a63a","#8c949e","#d9dde2"],e)),p=y(nn(["#d97a1e","#eceff1","#c0392b","#2e6fb0"],e));if(e()<.3){for(let f=0;f<8;f++){let u=f/8*6.2832,d=(f+1)/8*6.2832,x=(m,g)=>re(t,g,1.95+Math.cos(m)*.9,Math.sin(m)*1.1);Ji(n,x(u,-4),x(d,-4),x(d,1.4),x(u,1.4),nt(y("#d9dde2"),.9+.1*(f%2)),re(t,-1.3,1.95,0))}n.box(t,-4.02,-3.98,1.2,2.7,-.8,.8,y("#c9ced4")),n.box(t,-4,1.5,.8,1.05,-.6,.6,s)}else n.box(t,-4,1.5,.95,2.9+e()*.6,-1.15,1.15,h),n.box(t,-4,1.5,.78,.95,-1.1,1.1,s),n.box(t,-4.02,-4,1.1,2.6,-1,1,nt(h,.8));return n.box(t,1.6,3.5,.6,2.6,-1.12,1.12,p),n.box(t,3.5,3.53,1.6,2.4,-1,1,r),n.box(t,2.2,3.2,1.65,2.35,-1.135,1.135,r),o([-3.1,-1.9,2.6],.48,1),c(-4.02,.9,.8),[3.52,.8,.9]}var Hh=55,E0=n=>n<0||Ke(n,44)<.15?null:{s:(n+.15+Ke(n,41)*.6)*Hh,l:Ke(n,42)<.6},xa=(n,t="#0b6b3a",e=512,i=192)=>ls(e,i,s=>{s.fillStyle=t,s.fillRect(0,0,e,i),s.strokeStyle="#ffffff",s.lineWidth=i*.03,s.strokeRect(i*.05,i*.05,e-i*.1,i*.9),s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle",n.forEach((r,o)=>Qr(s,r,e/2,i*(o+.5+.12)/(n.length+.24),e-i*.3,i*.72/n.length))}),uy=(n,t,e)=>ls(96,128,i=>{i.fillStyle="#f4f2ea",i.fillRect(0,0,96,128),i.fillStyle=e,i.fillRect(0,0,96,44),i.fillStyle="#1b1b1e",i.textAlign="center",i.textBaseline="middle",Qr(i,n,48,66,86,20),Qr(i,String(t),48,102,80,36)}),dy=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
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
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`,py={vb:{p:1.98,w:1.74,h:.43,r:.13,wl:"#ece9e2",fr:"#23272e",st:"#2d568c",s2:"#d98a35",fl:"#6b7078",seat:"chair",blind:"#b9b4a8"},ac:{p:1.72,w:1.36,h:.36,r:.1,wl:"#e8e0cf",fr:"#3b3f46",st:"#3c5f8c",s2:"#f1ede3",fl:"#75695a",seat:"chair",cur:"#9a5140"},slp:{p:2.5,w:1.34,h:.42,r:.06,wl:"#ddd6bf",fr:"#8d949b",st:"#2c5f8e",fl:"#7a746a",seat:"berth",bars:[.17,.34,.51,.68],sill:1},emu:{p:1.72,w:1.34,h:.37,r:.06,wl:"#e2e6e1",fr:"#868e95",st:"#3d7d88",s2:"#3d7d88",fl:"#82867f",seat:"bench",bars:[.16,.32,.48],rail:1},metro:{p:2.1,w:1.84,h:.46,r:.17,wl:"#eef1f3",fr:"#23272e",st:"#b5bdc4",fl:"#8f959b",seat:"long",rail:1},coach:{p:1.85,w:1.72,r:.1,wl:"#dcdad5",fr:"#1f2329",st:"#4a3550",s2:"#f1ede3",fl:"#55504c",seat:"chair",cur:"#7a5a6a"},cbus:{p:1.6,w:1.46,r:.08,wl:"#dfe2e3",fr:"#2a2f36",st:"#2f6f8f",s2:"#2f6f8f",fl:"#6b7076",seat:"bench",rail:1},bus:{p:1.5,w:1.34,r:.06,wl:"#d9d4c6",fr:"#5b626a",st:"#8d3d36",s2:"#8d3d36",fl:"#6e675d",seat:"bench",bars:[.2,.38],mul:1},cab:{p:2.5,w:1.42,r:.1,h:.36,wl:"#9aa0a5",fr:"#23272e",st:"#3a3f47",fl:"#4c5056",seat:"",one:1}};function my(n,t,e,i){let s=py[n],r=new Ne,o=new Ne,a=new Ne,l=y(s.wl),c=y(s.fr),h=y(s.st),p=i?i[0]:e-s.h,f=i?i[1]:e+s.h,u=i?f+.34:e+1,d=i?Math.min(p-.75,e-1.1):e-1.28,x=-.3,m=.1,g=s.one?x-s.p/2:-5.2,A=s.one?x+s.p/2:3.1,F=(w,$,q,B,N,k,M)=>r.box(ft,w,$,q,B,N,k,M),L=(w,$,q,B=[1,1,1,1])=>{let N=M=>nt($,B[M]),k=r.c.length;r.quad(w[0],w[1],w[2],w[3],$,q),[0,1,2,0,2,3].forEach((M,R)=>{let W=N(M);r.c[k+R*3]=W[0],r.c[k+R*3+1]=W[1],r.c[k+R*3+2]=W[2]})},U=w=>{let $=Math.sin(w*127.1+3.7)*43758.5453;return $-Math.floor($)},E=(w,$)=>{let q=s.r+$,B=[],N=s.w/2+$,k=p-$,M=f+$;for(let[R,W,O]of[[w+N-q,M-q,0],[w-N+q,M-q,1],[w-N+q,k+q,2],[w+N-q,k+q,3]])for(let z=0;z<=6;z++){let C=(O+z/6)*Math.PI/2;B.push([R+Math.cos(C)*q,W+Math.sin(C)*q])}return B},b=(w,$,q)=>{let B=$*(t-m),N=$*t,k=E(w,0),M=E(w,.028),R=w-s.p/2,W=w+s.p/2,O=p-.16,z=f+.13,C=k.length,G=[-$,0,0],X=_t=>{let st=Math.floor(_t/7);return[st===0||st===3?W:R,st<2?z:O]};for(let _t=0;_t<C;_t++){let st=(_t+1)%C,yt=M[_t],ht=M[st],bt=X(_t),Rt=X(st);L([[B,yt[1],yt[0]],[B,ht[1],ht[0]],[B,Rt[1],Rt[0]],[B,bt[1],bt[0]]],l,G,[.97,.97,.84,.84]);let ot=k[_t],Tt=k[st],Z=B-$*.012;L([[Z,ot[1],ot[0]],[Z,Tt[1],Tt[0]],[Z,ht[1],ht[0]],[Z,yt[1],yt[0]]],c,G,[1.15,1.15,.95,.95]),L([[Z,yt[1],yt[0]],[Z,ht[1],ht[0]],[B,ht[1],ht[0]],[B,yt[1],yt[0]]],c,G,[.8,.8,.8,.8]);let rt=(ot[1]+Tt[1])/2,wt=rt<e-.2?1.12:rt>e+.2?.62:.86;L([[Z,ot[1],ot[0]],[Z,Tt[1],Tt[0]],[N,Tt[1],Tt[0]],[N,ot[1],ot[0]]],ni(l,c,.35),G,[wt*.85,wt*.85,wt,wt])}L([[B,d,R],[B,d,W],[B,O,W],[B,O,R]],nt(l,.9),G,[.5,.5,.9,.9]),L([[B,z,R],[B,z,W],[B-$*.04,u-.18,W],[B-$*.04,u-.18,R]],l,G,[.84,.84,.78,.78]);let lt=B-$*(s.sill?.07:.045);if(r.box(ft,Math.min(lt,B),Math.max(lt,B),O+.06,O+.085,R,W,nt(l,.98)),!!q){if(s.bars)for(let _t of s.bars){let st=p+_t;r.box(ft,t-.047,t-.037,st,st+.01,w-s.w/2,w+s.w/2,y("#9aa2a9"))}if(s.mul&&r.box(ft,t-.07,t-.03,p,f,w+s.w*.24,w+s.w*.24+.03,c),s.blind&&(F(t-m-.02,t-m+.03,f-.085,f+.05,w-s.w/2-.02,w+s.w/2+.02,y(s.blind)),F(t-m-.026,t-m+.036,f-.1,f-.085,w-s.w/2-.02,w+s.w/2+.02,nt(y(s.blind),.8))),s.cur){let _t=y(s.cur);F(t-m-.075,t-m-.06,f+.07,f+.085,R,W,y("#b9b2a2"));for(let st of[-1,1]){let bt=w+st*(s.w/2+.03);for(let Rt=0;Rt<9;Rt++){let ot=bt-st*Rt*.17/9,Tt=bt-st*(Rt+1)*.17/9,Z=t-m-.04-(Rt%2?.045:0),rt=t-m-.04-(Rt%2?0:.045),wt=Rt%2?1.02:.74;L([[Z,p-.08,ot],[rt,p-.08,Tt],[rt,f+.08,Tt],[Z,f+.08,ot]],_t,[-1,0,0],[wt*.82,wt*.82,wt,wt])}}}if(!s.bars){let _t=t-.03,st=(yt,ht)=>[_t,Pt(p,f,ht),w+s.w*(yt-.5)];for(let[yt,ht,bt]of[[.62,.1,.5],[.75,.035,.36]])o.quad(st(yt,0),st(yt+ht,0),st(yt+ht+.16,1),st(yt+.16,1),[bt,bt,bt],[-1,0,0]);for(let yt=0;yt<70;yt++){let ht=w+(U(yt+w*9)-.5)*s.w,bt=p+U(yt*3.1+5)*(f-p),Rt=.012+U(yt*7.7)*.05,ot=.0028+U(yt*1.9)*.003,Tt=.5+U(yt*5.3)*.4;for(let Z of[0,f-p])a.quad([_t-.004,bt+Z,ht],[_t-.004,bt+Z,ht+ot],[_t-.004,bt+Z+Rt,ht+ot+Rt*.5],[_t-.004,bt+Z+Rt,ht+Rt*.5],[Tt,Tt,Tt],[-1,0,0])}}}};if(s.one)b(x,1,1),L([[t-m,u,g],[t-m,u,A],[t-1.5,u+.06,A],[t-1.5,u+.06,g]],nt(l,.8),[0,-1,0]);else{for(let B=-2;B<=1;B++){let N=x+B*s.p;if(N-s.p/2<A&&N+s.p/2>g-s.p)for(let k of[1,-1])b(N,k,k>0)}let w=x-2.5*s.p,$=x+1.5*s.p,q=t-m;L([[-q,d,w],[q,d,w],[q,d,$],[-q,d,$]],y(s.fl),[0,1,0],[.6,.6,.8,.8]);for(let B of[1,-1])L([[B*(q-.04),u-.18,w],[B*(q-.04),u-.18,$],[B*(q-.36),u,$],[B*(q-.36),u,w]],l,[0,-1,0],[.8,.8,.9,.9]);L([[-q+.36,u,w],[q-.36,u,w],[q-.36,u,$],[-q+.36,u,$]],l,[0,-1,0],[.9,.9,.96,.96]);for(let B of[-q*.42,q*.42])L([[B-.05,u-.006,w],[B+.05,u-.006,w],[B+.05,u-.006,$],[B-.05,u-.006,$]],[1.25,1.22,1.12],[0,-1,0]);for(let[B,N]of[[w,1],[$,-1]]){L([[-q,d,B],[q,d,B],[q,u,B],[-q,u,B]],l,[0,0,N],[.6,.6,.86,.86]);let k=B+N*.01;L([[-.36,d,k],[.36,d,k],[.36,d+1.95,k],[-.36,d+1.95,k]],c,[0,0,N],[1.5,1.5,1.9,1.9]),L([[-.2,d+1,k+N*.01],[.2,d+1,k+N*.01],[.2,d+1.75,k+N*.01],[-.2,d+1.75,k+N*.01]],y("#9fb4c4"),[0,0,N])}if(s.seat==="chair"||s.seat==="bench"){let B=s.seat==="bench",N=B?.98:1.17,k=B?1.05:1,M=[[t-m-.5,t-m-.06],[t-m-.98,t-m-.54]],R=y(s.s2),W=M.concat(M.map(([O,z])=>[-z,-O])).filter(([O,z])=>t>1.45||Math.abs(O+z)/2>.3);for(let O=1;O<5;O++){let z=.12-k*O-.06;if(z<w+.3)break;for(let[C,G]of W){F(C,G,d+.38,d+N-.1,z-.09,z,h);for(let lt=0;lt<16;lt++){let _t=lt/16,st=(lt+1)/16,yt=(1-Math.sqrt(1-_t*_t))*.62;F(C+yt*.16,G-yt*.16,d+N-.1+_t*.1,d+N-.1+st*.1,z-.085,z-.005,h)}B?F(C+.02,G-.02,d+N+0,d+N+.03,z-.07,z-.04,y("#b7bec4")):(F(C+.05,G-.05,d+N-.24,d+N-.02,z-.095,z+.006,R),F(C+.06,G-.06,d+.66,d+.9,z,z+.022,y("#70757c")),F(C+.18,G-.18,d+.9,d+.925,z,z+.03,c),F(C+.04,G-.04,d+.42,d+.6,z,z+.016,nt(h,.7))),F(C,G,d+.36,d+.46,z-.56,z-.08,nt(h,.9))}}for(let[O,z]of M)F(O,z,d+.36,d+.46,-.1,.5,nt(h,.95));for(let[O,z]of W)F(O,z,d+.4,d+N-.1,.62,.72,h)}if(s.seat==="berth")for(let B of[1,-1])for(let N of[-1.5,1]){let k=B>0?t-m-1.75:-t+m,M=B>0?t-m:-t+m+.62;if(B<0&&N<0)continue;let R=N<0?1:-1,W=(O,z)=>R>0?[N+O,N+z]:[N-z,N-O];F(k,M,d,u-.02,N-.03,N+.03,nt(l,.95)),F(k+.05,M-.02,d+.62,d+1.12,...W(.03,.1),h),F(k+.05,M-.02,d+.36,d+.46,...W(.03,.62),h),F(k+.05,M-.02,d+1.66,d+1.73,...W(.03,.66),h),F(k+.05,M-.02,d+1.64,d+1.66,...W(.03,.68),y("#9aa2a9")),F(k+.06,k+.085,d+1.66,u,...W(.6,.62),y("#9aa2a9"))}if(s.seat==="long")for(let B of[1,-1]){let N=B>0?t-m-.46:-t+m,k=B>0?t-m:-t+m+.46,M=B>0?k-.07:N,R=B>0?k:N+.07;F(N,k,d+.4,d+.45,-1.55,1.4,h),F(M,R,d+.45,p-.2,-1.55,1.4,h);for(let O=-1.1;O<1.4;O+=.46)F(M-(B>0?.004:0),R+(B>0?0:.004),d+.45,p-.2,O-.006,O+.006,nt(h,.6));let W=B*(t-m-.5);F(W-.017,W+.017,d,u,-1.6,-1.566,y("#d3d9de")),F(W-.017,W+.017,d,u,1.45,1.484,y("#d3d9de"))}if(s.rail)for(let B of[1,-1]){let N=B*(t-m-.3),k=u-.3,M=y("#d3d9de"),R=y(n==="metro"?"#e8a23a":"#e9ecee");F(N-.015,N+.015,k,k+.03,w,$,M);for(let W=-4.3;W<2.4;W+=.42){F(N-.01,N+.01,k-.13,k,W-.014,W+.014,y("#4b5057"));for(let O of[-.052,.04])F(N-.008,N+.008,k-.25,k-.13,W+O,W+O+.012,R);F(N-.008,N+.008,k-.26,k-.246,W-.052,W+.052,R),F(N-.008,N+.008,k-.142,k-.13,W-.052,W+.052,R)}}if(s.sill){let B=d+.8,N=-.95,k=y("#b9c0c6");F(t-m-.34,t-m,B,B+.022,-1.12,-.5,y("#b8a98a")),Gn(r,t-m-.1,B+.02,N,.19,.034,.034,y("#8fbcd8")),Gn(r,t-m-.1,B+.21,N,.05,.03,.013,y("#8fbcd8")),Gn(r,t-m-.1,B+.26,N,.022,.016,.016,y("#2c6fb0")),Gn(r,t-m-.14,B+.02,-.68,.085,.026,.034,k)}}for(let w=0;w<r.n.length;w+=3){let $=r.n,q=$[w+1]>.5?1.1:$[w+1]<-.5?.94:Math.abs($[w+2])>.5?.88:.95;for(let B=0;B<3;B++)r.c[w+B]*=q}return{b:r,g:o,d:a,H:f-p,y0:p,y1:f}}var R0=[[0,"Chase","Follow from behind"],[1,"Front","What the driver sees"],[8,"Back","What the guard sees, looking back down the line"],[5,"Window","Window seat. Press again for the other side"],[2,"Side","From the side"],[7,"Wheels","Down by the wheels"],[6,"Passing","Stand beside the line and watch it go by"],[3,"Aerial","From the air"],[4,"Orbit","Turn all round it"]],gy={auto:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M9 2v1M3 8h1M4.8 3.8l.7.7M13.2 3.8l-.7.7M8 19h9a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 8 13a3 3 0 0 0 0 6z"/></svg>',clear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 5v3M4.5 9l1.8 1.6M19.5 9l-1.8 1.6M8 21h8"/></svg>',rain:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 7 8a3 3 0 0 0 0 6zM8 18l-1 3M12.5 18l-1 3M17 18l-1 3"/></svg>',fog:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11h10a3 3 0 0 0 .3-6A5.5 5.5 0 0 0 7 6a2.5 2.5 0 0 0 0 5zM4 15h16M6 19h12"/></svg>'},xy='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',_y='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',yy='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',vy=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function K3(n){let t=n.get(),e=n.q,i=document.createElement("div");i.className="r3",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","3D ride: "+t.name),i.innerHTML=`<style>${dy}</style><canvas tabindex="0" role="img" aria-label="3D view of the ride. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${vy(t.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-wx></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${R0.map(([S,_,P])=>`<button type="button" data-c="${S}" aria-pressed="${!S}" title="${P}">${_}</button>`).join("")}</div></div>
   <div class="r3-h" aria-hidden="true">${e.phone?"Tap":"Click"} again to show the controls</div>
   <div class="r3-l" role="status">${n.road?"Building the road\u2026":"Building the line\u2026"}</div>`,document.body.appendChild(i);let s=S=>i.querySelector(S),r=s("canvas"),o;try{o=new Nh({canvas:r,antialias:!e.saver,powerPreference:e.saver?"low-power":"default"})}catch(S){throw i.remove(),S}let a=n.unit?z_(n.unit):null,l=n.hsr||null,c=n.road||null,h=n.metro||l?10.4:0,p=c?0:a?a.n*(a.L+Yi):n.rake?(n.rake.cars.length+1)*(Ni+Yi)+Ps:16*(as+wo),f=c?-.3:-.9-h,u=c?sy:R_,d=a,x=c?45:Math.max(n.metro?62:130,Math.min(n.rake&&n.rake.goods?170:300,p/2+9)),m=x;d&&(d.c=n.unit.c);let g=e.saver?.35:e.phone?.65:1,A=e.saver?720:1200,F=e.saver?360:600,L=A,U=F;c&&(c.K=ga[c.kind]||ga.ord,c.truck=!!c.K.truck,c.city=/city/.test(c.kind)),I_(n.livery&&n.livery.vb&&!n.rake&&!n.unit?"vb":l&&l.nose,l&&!l.semi,l&&l.dd),o.outputColorSpace=Ai,o.shadowMap.enabled=!e.saver,o.shadowMap.type=po;let E=new $a,b=new Ti(50,1,.3,4200);E.fog=new Ja("#bcd3e6",220,e.saver?680:1080);let w=new oc("#dcebff","#8b8468",1.5),$=new oa("#fff2dc",2.6),q=new lc("#fff3d6",0,220,.27,1,1);if(E.add(w,$,$.target,q,q.target),!e.saver){let S=e.phone?1024:2048;$.castShadow=!0,$.shadow.mapSize.set(S,S*2),$.shadow.bias=-6e-4,$.shadow.normalBias=.06,$.shadow.camera.near=10,$.shadow.camera.far=700}let B=e.saver?null:new oa("#000000",0),N=new Ti(1,1,.01,.02),k=null;if(B){let S=e.phone?1024:2048,_=B.shadow,P=600;B.castShadow=!0,_.mapSize.set(S,S),_.bias=-.0012,_.normalBias=.5,_.autoUpdate=!1,Object.assign(_.camera,{near:10,far:1700,left:-P,right:P,bottom:-P,top:P}),_.camera.updateProjectionMatrix(),E.add(B,B.target),N.position.set(0,9e4,0),N.lookAt(0,1e5,1)}function M(){if(!B)return;let S=$.position.clone().sub($.target.position).normalize(),_=E.children.reduce((D,T)=>D+(T.userData.ch71?T.id:0),0);if(k&&k.n===_&&k.p.distanceTo(zs)<45&&k.d.dot(S)>.99995)return;k={n:_,p:zs.clone(),d:S},B.target.position.copy(zs),B.position.copy(zs).addScaledVector(S,800),B.shadow.needsUpdate=!0;let P=E.children.filter(D=>D.visible&&!D.isLight&&!D.userData.ch71);P.forEach(D=>D.visible=!1),$.shadow.autoUpdate=!1,o.render(E,N),$.shadow.autoUpdate=!0,P.forEach(D=>D.visible=!0)}let R={top:{value:new $e},hor:{value:new $e},sunC:{value:new $e},sd:{value:new Gt(0,1,0)},md:{value:new Gt(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}},W=new gn(new sc(3800,32,20),new ss({uniforms:R,side:Ei,depthWrite:!1,fog:!1,defines:e.saver?{}:{CL:1},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));W.renderOrder=-10,W.frustumCulled=!1,E.add(W);let O=(()=>{let S=Wh(11),_=[];for(let T=0;T<900;T++){let It=S()*6.2832,qt=.06+S()*.94,Qt=Math.sqrt(1-qt*qt);_.push(Math.cos(It)*Qt*3600,qt*3600,Math.sin(It)*Qt*3600)}let P=new Yn;P.setAttribute("position",new hn(_,3));let D=new na(P,new uo({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));return D.renderOrder=-9,D.frustumCulled=!1,D})();E.add(O);let z=(()=>{let S=new Yn,_=180,P=[],D=[];for(let It=0;It<=_;It++){let qt=It/_*6.2832;if(P.push(Math.sin(qt)*1500,-1,Math.cos(qt)*1500,Math.sin(qt)*1500,.2+vo(Math.cos(qt)*5+20,Math.sin(qt)*5+20),Math.cos(qt)*1500),It<_){let Qt=It*2;D.push(Qt,Qt+1,Qt+2,Qt+1,Qt+3,Qt+2)}}S.setAttribute("position",new hn(P,3)),S.setIndex(D);let T=new gn(S,new oi({color:"#88aaaa",fog:!1,side:Gi,depthWrite:!1}));return T.frustumCulled=!1,T.renderOrder=-8,T})(),C=(()=>{let S=z.geometry.attributes.position.array,_=[],P=[],D=180;for(let qt=0;qt<=D;qt++){let Qt=S[qt*6],Y=S[qt*6+2],gt=S[qt*6+4],at=.6+.07*wr(qt*1.3,5);if(_.push(Qt*.999,Math.min(gt,at),Y*.999,Qt*.999,Math.max(gt,at*0+Math.min(gt,at)),Y*.999),qt<D){let oe=qt*2;P.push(oe,oe+1,oe+2,oe+1,oe+3,oe+2)}}let T=new Yn;T.setAttribute("position",new hn(_,3)),T.setIndex(P);let It=new gn(T,new oi({color:"#ffffff",fog:!1,side:Gi,depthWrite:!1}));return It.frustumCulled=!1,It.renderOrder=-7,It.visible=!1,It})();E.add(z,C);let G=K_(),X=iy(),lt=new rs({vertexColors:!0}),_t=new oi({vertexColors:!0}),st=new rs({map:G}),yt=new ta({color:"#3a4048"}),ht=new Es({vertexColors:!0,roughness:.42,metalness:.08}),bt=new oi({vertexColors:!0,transparent:!0,blending:_r,depthWrite:!1,fog:!1}),Rt=new Es({vertexColors:!0,roughness:.07,metalness:.35}),ot=new oi({color:"#ffffff"}),Tt=new oi({color:"#4a1a1c"}),Z=new uo({map:X,color:"#ffe3a8",size:5,transparent:!0,blending:_r,depthWrite:!1}),rt=new oi({color:"#ffca7a",transparent:!0,opacity:0,blending:_r,depthWrite:!1}),wt=new oi({color:"#ffffff"}),it=new oi({vertexColors:!0,side:Gi}),Ut=new oi({color:"#ff3333"}),Ft=new oi({color:"#ff3333"}),Vt=new oi({color:"#b0641c"}),kt=[];if(G.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),!e.saver){let S=ty();ht.envMap=Rt.envMap=S,ht.roughness=.34}let Ct=[[-1e9,"nh2"]],Xt=null,$t="",Nt="",Mt=1e3,H=[],zt=[],te=[],ue=[],ce=[],Te=[],_e=0;function ye(){if(Nt=t.key,Zh=-1,li={i:-1,ti:-1e3,T:0},Mt=1e3*Math.min(1,(l?320:c?95:150)/(t.tot/Math.max(.01,t.Lh||1))),H=t.st.map(P=>({s:P[2]*Mt,en:P[0],mr:P[1],tag:P[3]})),!c){let P=1e9;for(let D=1;D<H.length;D++)P=Math.min(P,Math.abs(H[D].s-H[D-1].s));x=Math.min(m,Math.max(n.metro?62:130,P*.4))}c&&(Ct=(t.rb&&t.rb.length?t.rb:[[0,"nh2"]]).map(P=>[P[0]*Mt,So[P[1]]?P[1]:"nh2"]),Ct[0][0]=-1e9,Se=NaN),zt=t.rg.map(P=>[P[0]*Mt,Ns[C0[P[1]]||P[1]]||Ns.plains]);let S=P=>H.reduce((D,T)=>Math.abs(T.s-P)<Math.abs(D-P)?T.s:D,-1e9),_=P=>{let D=S((P[0]+P[1])/2);return D<P[0]+(P[1]-P[0])/2?P[0]=Math.max(P[0],D+x+(c?75:190)):P[1]=Math.min(P[1],D-x-(c?75:190)),P};if(c){let P=(t.rx||[]).map(D=>{let T=/tunnel|uwt/.test(D[2]),It=(D[0]+D[1])/2*Mt,qt=Je((D[1]-D[0])*Mt,T?170:D[2]==="bridge"?60:130,T||D[2]==="elev"?9e3:700);return[T,D,_([It-qt/2,It+qt/2])]}).filter(D=>D[2][1]-D[2][0]>50);ue=P.filter(D=>D[0]).map(([,D,T])=>[T[0],T[1],(D[3]||"").split(" \xB7 ")[0],D[1]-D[0]]),te=P.filter(D=>!D[0]).map(([,D,T])=>{let It=D[2]==="bridge"||/river|creek|sea|setu|lake/i.test(D[3]||"");return[T[0],T[1],It?11:8,It?"c":"f",D[3]||"",It?50:110]}).sort((D,T)=>D[0]-T[0]),te=te.filter((D,T)=>!ue.some(It=>It[1]>D[0]-D[5]-40&&It[0]<D[1]+D[5]+40)&&!(T&&te[T-1][1]+te[T-1][5]+D[5]+10>D[0])),ce=[]}else ue=(t.tn||[]).map(P=>{let D=(P[0]+P[1])/2*Mt,T=Math.max(170,(P[1]-P[0])*Mt);return _([D-T/2,D+T/2,P[2],P[1]-P[0]])}).filter(P=>P[1]-P[0]>120),te=(t.br||[]).filter(P=>!h||P[2]).map(P=>{let D=P[3]||"",T=D&&D!=="Chenab Bridge",It=P[2]?D?T?"v":"a":"r":"m",qt=It==="m"?Je(P[1]*2e3,24,60):T?P[1]*2e3:Je(P[1]*1e3,160,900);return _([P[0]*Mt-qt/2,P[0]*Mt+qt/2,{m:5,r:15,v:D==="Panval viaduct"?60:38,a:130}[It],It,D,It==="m"?14:It==="r"?70:It==="v"?90:220])}).filter(P=>P[1]-P[0]>20&&!ue.some(D=>D[1]>P[0]-P[5]-30&&D[0]<P[1]+P[5]+30)).sort((P,D)=>P[0]-D[0]),ce=(t.gt||[]).map(P=>P*Mt).filter(P=>Math.abs(S(P)-P)>x+120&&!ue.some(D=>P>D[0]-90&&P<D[1]+90)&&!te.some(D=>P>D[0]-D[5]-30&&P<D[1]+D[5]+30));t.rg.forEach((P,D)=>{let T=P[0]*Mt,It=(D+1<t.rg.length?t.rg[D+1][0]:t.tot)*Mt;if(!(It-T<500)){if(P[1]==="subsea"){let qt=_([T+150,It-150,"Undersea tunnel",(It-T)/Mt]);qt[1]-qt[0]>200&&ue.push(qt)}else if(P[1]==="ocean"){let qt=_([T+120,It-120,15,"o","Sea bridge",90]);qt[1]-qt[0]>200&&(te=te.filter(Qt=>Qt[1]<qt[0]-160||Qt[0]>qt[1]+160),te.push(qt),ce=ce.filter(Qt=>Qt<qt[0]-150||Qt>qt[1]+150))}}}),ue=ue.filter(P=>!te.some(D=>D[3]==="o"&&P[1]>D[0]-140&&P[0]<D[1]+140)),Te=[],At=null,t.st.forEach((P,D)=>{P[0]==="Agra"&&Te.push([P[2]*Mt+700,-330,"taj"],[P[2]*Mt-900,-330,"taj"])}),_e=Ke(t.st.length,Math.round(t.tot*10))*1e6|0;{let P=t.st[t.st.length-1];ot.map&&ot.map.dispose(),ot.map=ey(P[0],P[1]),ot.needsUpdate=!0}s("[data-tk]").innerHTML=t.st.slice(1,-1).map(P=>`<u style="left:${(P[2]/t.tot*100).toFixed(2)}%"></u>`).join(""),$t=t.st[0][0]+" \u2192 "+t.st[t.st.length-1][0],s("[data-rt]").textContent=$t}let J=S=>{let _=0;for(;_<zt.length-1&&zt[_+1][0]<=S;)_++;let P=zt[_][1],D=zt[_+1],T=zt[_-1],It=280;return D&&D[0]-S<It?[P,D[1],.5*(1-(D[0]-S)/It)]:T&&S-zt[_][0]<It?[P,T[1],.5*(1-(S-zt[_][0])/It)]:[P,P,0]},I=(S,_)=>Pt(S[0][_],S[1][_],S[2]),At=null,he=[],ne=[],me=[],Me=S=>{let _=Math.floor(S/100);if(_!==At){At=_;let P=_*100-240,D=P+580;he=ue.filter(T=>T[1]>P&&T[0]<D),ne=te.filter(T=>T[1]+T[5]>P&&T[0]-T[5]<D),me=ce.filter(T=>T>P&&T<D)}},Kt=S=>{Me(S);let _=0;for(let P of ne)_=Math.max(_,xn(P[0]-P[5],P[0]+P[5]*.12,S)*(1-xn(P[1]-P[5]*.12,P[1]+P[5],S)));return _},se=(S,_=0)=>{for(let P of ue)if(S>P[0]-_&&S<P[1]+_)return P;return null},Ae=(S,_)=>{let P=1-Math.abs(2*wr(S,_)-1),D=1-Math.abs(2*wr(S*2.1+9,_*2.1+4)-1);return Math.pow(P*.68+D*.32,1.6)};function Q(S,_,P){P=P||J(S),Me(S);let D=Math.abs(_),T=I(P,"r"),It=I(P,"l"),qt=I(P,"sea"),Qt=I(P,"mt"),Y=I(P,"tc"),gt=I(P,"lag"),at=f,oe=0,Ot=null;c&&(Ot=Ie(S),oe=1-xn(60,130,Ce(S)[0]));let Ht=c?Ot.XR+2+6*oe:13,ee=c?Pt(14,40,oe)-Math.min(0,Ot.XL+6):31;if(_>Ht?at+=xn(Ht,(T>40?190:130)+Ht-13,_)*T*(.25+1.1*vo(S/210,_/170+3)):_<-ee&&(at+=xn(ee,It<0?170:150,D)*It*(.25+1.1*vo(S/230+40,_/180))),D>330&&(at+=xn(330,820,D)*I(P,"far")*vo(S/420+9,_/400)*(_>0?1-qt:1)),Qt&&D>95&&(at+=xn(95,560,D)*Qt*Ae(S/560+(_<0?31:0),_/430+(_<0?17:0))*(_>0?1-qt:1)),Y&&at>12){let be=at/42,De=Math.floor(be);at=Pt(at,(De+xn(.45,.95,be-De))*42,Y)}if(qt&&_>32){let be=c?_-Math.max(0,Ot.XR-22):_;at=Pt(at,-6-h,xn(34,60+14*wr(S/70,5),be)*qt)}if(gt&&_<-36&&(at=Pt(at,-4.5-h,xn(38,52+10*wr(S/60,8),D)*(1-xn(150,175+30*wr(S/90,3),D))*gt)),!(qt>.3&&_>30))for(let be of me){let De=(1-xn(7,34,Math.abs(S-be)))*(1-xn(70,170,D));De&&(at=Pt(at,-.9-h,De))}if(ne.length){let be=Kt(S);if(be){let De=15,Ge=0;for(let cn of ne)S>cn[0]-cn[5]&&S<cn[1]+cn[5]&&(De=cn[2],Ge=cn[3]==="o");at=Pt(at,-De+(D>300&&!Ge?6:0)+(De>20?D*.12*(.4+vo(S/90,_/90)):0),be)}}for(let be of he){let De=Math.max(be[0]-S,S-be[1]);if(De>130)continue;let Ge=1-.55*xn(60,330,D),cn=De<=0?17+Math.min(70,-De*.3)*(.45+vo(S/90,_/90)):17,kn=De<=0?1:1-xn(0,130,De),Cn=Pt(at,Math.max(at,cn*Ge),kn);if(c){let Bn=Ot.XL-2.5,ti=Ot.XR+2.5;at=De<=0?Cn:_<Bn?Pt(at,Cn,Je((Bn-_)/7)):_>ti?Pt(at,Cn,Je((_-ti)/7)):at}else at=De<=0?Cn:_<-6.4?Pt(at,Cn,Je((-6.4-_)/7.6)):_>11.2?Pt(at,Cn,Je((_-11.2)/6.8)):at}let de=I(P,"vl");de&&_<-42&&(at=Pt(at,-150+60*vo(S/160,_/120),de*xn(42,190,-_)*(1-xn(480,820,-_))));let fe=I(P,"est");return fe&&_>-330&&(at=Pt(at,Math.min(at,-6-h),fe*(h?1:xn(13,24,Math.abs(_-2)))*(1-xn(250,330,-_)))),at}let le=new Map,ae=null;function pt(S,_,P,D){let T=_a(_),It=Math.hypot(1,T);return[Mo(_)-S.cx+P/It,D,-(_-S.s0)+P*T/It]}function Zt(S,_,P,D,T=0){let It=pt(S,_,P,D),qt=Math.atan2(_a(_),1)+T;return{c:S,x:It[0],y:It[1],z:It[2],rx:Math.cos(qt),rz:Math.sin(qt)}}function jt(S,_,P,D,T,It,qt,Qt=15){let Y=Math.max(1,Math.ceil((D-P)/Qt));for(let gt=0;gt<Y;gt++){let at=Pt(P,D,gt/Y),oe=Pt(P,D,(gt+1)/Y);S.quad(pt(_,oe,...T),pt(_,oe,...It),pt(_,at,...It),pt(_,at,...T),qt)}}let Xe=y("#8d959e"),dn=S=>{let _=S.n*S.w-S.w/2,P=_+S.m;return[-S.w/2,_,P,P+S.n*S.w,S.l,S.w]},Se=NaN,qe=null;function Ie(S){if(S===Se)return qe;let _=0;for(;_<Ct.length-1&&Ct[_+1][0]<=S;)_++;let P=So[Ct[_][1]],D=Ct[_+1],T=Ct[_-1],It=P,qt=0;D&&D[0]-S<40?(It=So[D[1]],qt=.5*(1-(D[0]-S)/40)):T&&S-Ct[_][0]<40&&(It=So[T[1]],qt=.5*(1-(S-Ct[_][0])/40));let Qt=dn(P),Y=qt?dn(It):Qt,gt=Qt.map((at,oe)=>Pt(at,Y[oe],qt));return Se=S,qe={L:gt[0],OR:gt[1],OL:gt[2],OE:gt[3],sh:gt[4],w:gt[5],A:P,ty:Ct[_][1],XL:gt[0]-gt[4],XR:gt[3]+gt[4],t:qt}}let Ce=S=>{let _=1e9,P=null;for(let D of H){let T=Math.abs(D.s-S);T<_&&(_=T,P=D)}return[_,P]},_n=S=>/toll/i.test(S.en)||!c.city&&/check ?naka/i.test(S.en)?"toll":c.truck?"truck":S.tag||/mall|dhaba|food/i.test(S.en)?"food":"bus";function ci(S,_,P,D,T,It,qt,Qt,Y,gt,at,oe,Ot){let Ht=!e.saver,ee=(v,j,et,ct,ut,Jt=_,tt=P,vt=D,mt=15)=>{let K=Math.max(1,Math.ceil((tt-Jt)/mt)),Yt=(St,Dt)=>typeof St=="function"?St(Dt):St;for(let St=0;St<K;St++){let Dt=Pt(Jt,tt,St/K),ge=Pt(Jt,tt,(St+1)/K),Wt=Ie(Dt),dt=Ie(ge),Et=pt(S,ge,Yt(j,dt),Yt(ct,dt)),pe=pt(S,ge,Yt(v,dt),Yt(et,dt)),xe=pt(S,Dt,Yt(v,Wt),Yt(et,Wt)),Re=pt(S,Dt,Yt(j,Wt),Yt(ct,Wt));vt.quad(Et,pe,xe,Re,typeof ut=="function"?ut(Ie((Dt+ge)/2),(Dt+ge)/2):ut)}},de=(v,j,et,ct,ut,Jt,tt)=>ee(v,j,et,et,ct,ut,Jt,tt),fe=(v,j,et,ct,ut,Jt,tt,vt,mt,K=D)=>K.box(Zt(S,v,j,0),et,ct,ut,Jt,tt,vt,mt),be=(v,j,et,ct,ut,Jt,tt)=>{oe(v);let vt=oe(new rs({map:v,emissive:"#ffffff",emissiveMap:v,emissiveIntensity:0})),mt=new gn(oe(new is(j,et)),vt),K=Zt(S,ct,ut,0);return kt.push(vt),mt.rotation.y=tt-Math.atan2(K.rz,K.rx),mt.position.set(K.x,Jt,K.z),S.g.add(mt),mt},De=(v,j,et,ct=8)=>{let ut=Zt(S,v,j,0),Jt=y("#8a929b");D.box(ut,-.08,.08,0,ct,-.08,.08,Jt),D.box(ut,et>0?0:-2.2,et>0?2.2:0,ct-.1,ct+.02,-.05,.05,Jt),T.box(ut,et>0?1.4:-2.3,et>0?2.3:-1.4,ct-.2,ct-.1,-.16,.16,[1,.9,.68]),qt.push(...pt(S,v,j+et*1.85,ct-.3))},Ge=(v,j,et=0)=>{for(let ct=Math.ceil((_-et)/v)*v+et;ct<P;ct+=v)j(ct,Ie(ct))},cn=(v,j=0)=>se(v,j),kn=v=>Kt(v)>.02,Cn=v=>Qt.find(j=>Math.abs(j.s-v)<x+12),Bn=y("#e9e6dc"),ti=y("#eeb82e"),Pn=y("#c4c0b8"),Gs=y("#22252a"),Jn=y("#9aa2ab"),Po=y("#6f8f46");de(v=>v.XL,v=>v.L,-.025,v=>y(v.A.sh)),de(v=>v.OE,v=>v.XR,-.025,v=>y(v.A.sh));let Qn=(v,j)=>nt(y(v.A.c),.95+Ke(Math.round(j),3)*.1);de(v=>v.L,v=>v.OR,0,Qn),de(v=>v.OL,v=>v.OE,0,Qn),ee(v=>v.XL-1.5,v=>v.XL,-.4,-.025,v=>nt(y(v.A.sh),.85)),ee(v=>v.XR,v=>v.XR+1.5,-.025,-.4,v=>nt(y(v.A.sh),.85));for(let v=0;v<jn;v++){let j=_+v*15,et=j+15,ct=Ie(j+7.5),ut=ct.A,Jt=.03;if(!ut.ln)continue;let tt=(vt,mt,K)=>de(Yt=>vt(Yt)-mt/2,Yt=>vt(Yt)+mt/2,Jt,K,j,et);ut.ln>1&&(tt(vt=>vt.L+.14,.12,Bn),tt(vt=>vt.OE-.14,.12,Bn)),ut.m&&(tt(vt=>vt.OR-.14,.12,ti),tt(vt=>vt.OL+.14,.12,ti)),ut.ln===3&&(tt(vt=>vt.OR-.1,.1,ti),tt(vt=>vt.OR+.1,.1,ti))}Ge(9,(v,j)=>{if(!j.A.ln||j.t>.3)return;let et=ct=>D.up(pt(S,v,ct-.07,.03),pt(S,v,ct+.07,.03),pt(S,v+3,ct+.07,.03),pt(S,v+3,ct-.07,.03),Bn);!j.A.m&&j.A.ln!==3&&et(j.OR);for(let ct=1;ct<j.A.n;ct++)et(j.L+ct*j.w),et(j.OL+ct*j.w)});for(let v=0;v<jn;v++){let j=_+v*15,et=j+15,ct=Ie(j+7.5),ut=ct.A;if(ct.OL-ct.OR<.7)continue;let Jt=(mt,K,Yt,St)=>de(mt,K,Yt,St,j,et),tt=mt=>mt.OR,vt=mt=>mt.OL;if(ut.rail){if(Jt(tt,vt,.02,nt(y(ut.sh),.95)),ut===So.nh8){let mt=K=>(K.OR+K.OL)/2;ee(K=>mt(K)-.3,K=>mt(K)-.12,0,.9,Pn,j,et),ee(K=>mt(K)+.12,K=>mt(K)+.3,.9,0,Pn,j,et),Jt(K=>mt(K)-.12,K=>mt(K)+.12,.9,nt(Pn,1.05))}}else ee(tt,tt,0,.24,Pn,j,et),ee(vt,vt,.24,0,Pn,j,et),Jt(tt,K=>K.OR+.25,.24,Pn),Jt(K=>K.OL-.25,vt,.24,Pn),Jt(K=>K.OR+.25,K=>K.OL-.25,.24,ut.m>2?Po:nt(Pn,.9))}Qt.some(v=>_n(v)==="toll")||Ge(5,(v,j)=>{let et=j.OL-j.OR,ct=(j.OR+j.OL)/2;if(!(et<.7||cn(v,4)||kn(v)&&et>2)){if(et>2&&!j.A.rail){if(Y()<.9){let ut=pt(S,v+Y()*2,ct+(Y()-.5)*.8,.75);Fn(D,...ut,.8+Y()*.4,.6+Y()*.35,nt(y(nn(gt.lf,Y)),.95+Y()*.2),Y),Y()<.5&&Fn(D,ut[0]+.3,ut[1]+.45,ut[2],.38,.25,y(nn(["#d9487d","#e8e4da","#e07a3a"],Y)),Y)}}else if(et<2){for(let ut=0;ut<4;ut++){let Jt=Zt(S,v+ut*1.25,ct,.24);D.box(Jt,-.03,.03,0,.95,-.03,.03,y("#2f7a4a"))}ee(ut=>(ut.OR+ut.OL)/2-.02,ut=>(ut.OR+ut.OL)/2-.02,1,1.08,y("#2f7a4a"),v,v+5),ee(ut=>(ut.OR+ut.OL)/2+.02,ut=>(ut.OR+ut.OL)/2+.02,1.08,1,y("#2f7a4a"),v,v+5)}}});let wi=(v,j,et,ct)=>{ee(ut=>v(ut)+(j>0?.05:-.05),ut=>v(ut)+(j>0?.05:-.05),...j>0?[.78,.48]:[.48,.78],Jn,et,ct),ee(ut=>v(ut)-(j>0?.03:-.03),ut=>v(ut)-(j>0?.03:-.03),...j>0?[.48,.78]:[.78,.48],nt(Jn,.75),et,ct)};for(let v=0;v<jn;v++){let j=_+v*15,et=j+15,ct=j+7.5,ut=Ie(ct);if(!ut.A.rail||cn(ct,12)||kn(ct))continue;let Jt=[];Cn(ct)||Jt.push([tt=>tt.XL-.3,1],[tt=>tt.XR+.3,-1]),ut.ty==="acx"&&Jt.push([tt=>tt.OR+.6,-1],[tt=>tt.OL-.6,1]);for(let[tt,vt]of Jt){wi(tt,vt,j,et);for(let mt=0;mt<(Ht?4:2);mt++)fe(j+2+mt*3.75,tt(ut),-.05,.05,-.3,.8,-.05,.05,nt(Jn,.7))}}for(let v=0;v<jn;v++){let j=_+v*15,et=j+15,ct=j+7.5,ut=Ie(ct);if(!(cn(ct,10)||kn(ct))){if(ut.ty==="city"){let Jt=y("#b4aca0");Cn(ct)||de(tt=>tt.XL-13.5,tt=>tt.XL-3,-.06,nt(y("#9d968a"),1),j,et);for(let tt of[1,0]){if(tt&&Cn(ct))continue;let vt=tt?K=>K.XL-3:K=>K.XR,mt=tt?K=>K.XL:K=>K.XR+3;de(vt,mt,.17,Jt,j,et),ee(tt?mt:vt,tt?mt:vt,...tt?[.17,-.02]:[-.02,.17],Pn,j,et),ee(tt?vt:mt,tt?vt:mt,...tt?[-.4,.17]:[.17,-.4],Pn,j,et);for(let K=0;K<(Ht?8:0);K++){let Yt=j+K*1.875,St=tt?Dt=>Dt.XL+.005:Dt=>Dt.XR-.005;ee(St,St,...tt?[.17,-.02]:[-.02,.17],K%2?Gs:ti,Yt,Yt+1.875),de(tt?Dt=>Dt.XL-.28:Dt=>Dt.XR,tt?Dt=>Dt.XL:Dt=>Dt.XR+.28,.18,K%2?Gs:ti,Yt,Yt+1.875)}}}else if(ut.ty==="ghat"&&!Cn(ct))for(let Jt=0;Jt<6;Jt++)for(let tt of I(at,"l")<0?[ut.XL-.35]:[ut.XL-.35,ut.XR+.35])fe(j+1.25+Jt*2.5,tt,-.2,.2,-.5,.72,-.85,.85,Jt&1?Bn:Gs)}}for(let v=Math.floor(_/Hh);v*Hh<P;v++){let j=E0(v);if(!j||j.s<_||j.s>=P)continue;let et=Ie(j.s);if(et.ty!=="city"||cn(j.s,10)||kn(j.s)||j.l&&H.some(tt=>Math.abs(tt.s-j.s)<x+16)||H.some(tt=>_n(tt)==="toll"&&Math.abs(tt.s-j.s)<70))continue;let ct=Zt(S,j.s,j.l?et.XL-2.45:et.XR+2.45,.17),ut=y(["#c0392b","#1f7a4d","#1f5fa8","#d98a1f"][v&3]),Jt=y("#f4efe2");D.box(ct,-.42,.42,.45,.95,-.95,.95,ut),D.box(ct,-.48,.48,.95,1,-1.02,1.02,y("#c9cdd2"));for(let tt of[-.65,.65])D.box(ct,-.5,.5,0,.5,tt-.05,tt+.05,y("#22252a"));for(let tt of[-.95,.95])D.box(ct,-.03,.03,1,2.15,tt-.03,tt+.03,Jn);for(let tt=0;tt<4;tt++)D.box(ct,-.75,.75,2.15,2.22,-1.15+tt*.575,-.575+tt*.575,tt&1?Jt:ut);for(let[tt,vt,mt]of[[-.6,.28,"#b9bec4"],[0,.16,"#e0a63a"],[.55,.22,"#8a5a35"]])D.box(ct,-.2,.2,1,1+vt,tt-.2,tt+.2,y(mt));Ht&&(T.box(ct,-.06,.06,2.02,2.12,-.06,.06,[1,.93,.75]),qt.push(...pt(S,j.s,j.l?et.XL-2.45:et.XR+2.45,2.2)))}for(let v of["city","nh6","nh8"])Ge(So[v].lamp,(j,et)=>{if(et.ty!==v||cn(j,4)||et.OL-et.OR<.7||Qt.some(ut=>_n(ut)==="toll"&&Math.abs(ut.s-j)<30))return;let ct=(et.OR+et.OL)/2;De(j,ct,-1,v==="city"?8:10),De(j,ct,1,v==="city"?8:10)});Ge(45,(v,j)=>{if(!j.A.pole||cn(v,20)||kn(v)||cn(v+45,20))return;let et=j.XR+4.2,ct=Q(v,et),ut=y("#9c968a"),Jt=Ie(v+45),tt=Jt.XR+4.2,vt=Q(v+45,tt);if(fe(v,et,-.11,.11,ct-.5,ct+8,-.11,.11,ut),fe(v,et,-.9,.9,ct+7.4,ct+7.52,-.05,.05,ut),!kn(v+45)&&Jt.A.pole)for(let mt of[-.8,0,.8])for(let K=0;K<4;K++){let Yt=St=>pt(S,v+45*St,Pt(et,tt,St)+mt,Pt(ct,vt,St)+7.6-2.4*St*(1-St));It.push(...Yt(K/4),...Yt((K+1)/4))}}),gt.tr>6&&Ge(17,(v,j)=>{if(!/state|nh2|pukka|single/.test(j.ty)||cn(v,12)||kn(v)||Cn(v)||Y()<.35)return;let et=j.XR+2+Y()*1.2,ct=pt(S,v+Y()*5,et,Q(v,et)-.1);if(b0(D,...ct,gt,Y()<gt.palm*.4,Y,!1),!gt.pine)for(let[ut,Jt]of[[0,"#f2efe6"],[.5,"#b8322c"],[.9,"#f2efe6"]])D.box({...ft,x:ct[0],y:ct[1],z:ct[2]},-.27,.27,ut+.1,ut+.5,-.27,.27,y(Jt))});let ro=v=>H.find(j=>j.s>v+60)||H[H.length-1];Ge(Mt*(Mt>400?1:Math.ceil(700/Mt)),(v,j)=>{if(v<Mt*.5||cn(v,6)||kn(v)||Cn(v))return;let et=ro(v),ct=j.XL-(j.ty==="city"?3.4:1.1),ut=/nh|acx/.test(j.ty)?"#f2c230":j.ty==="pukka"||j.ty==="single"?"#ff8a1a":"#2e9d4a";fe(v,ct,-.32,.32,-.5,.92,-.14,.14,Bn),fe(v,ct,-.33,.33,.62,.93,-.145,.145,y(ut)),be(uy(et.en,Math.max(1,Math.round((et.s-v)/Mt)),ut),.64,.86,v-.16,ct,.47,0)}),Ge(3600,(v,j)=>{if(cn(v,60)||cn(v+120,60)||kn(v)||Cn(v))return;let et=H.indexOf(ro(v)),ct=H.slice(et,et+2).map(ut=>ut.en+"   "+Math.max(1,Math.round((ut.s-v)/Mt)));if(j.A.n>1){let ut=y("#5c7a68"),Jt=j.XL-.9,tt=(j.OR+j.OL)/2,vt=6.1;for(let St of[Jt,tt])fe(v,St,-.16,.16,-.5,vt+2.3,-.16,.16,ut);for(let St of[vt+.2,vt+1.9])ee(()=>Jt,()=>tt,St,St,ut,v-.1,v+.1);let mt=Zt(S,v,0,0);for(let St of[vt,vt+1.9])D.box(mt,Jt,tt,St,St+.16,-.12,.12,ut);let K=(Jt+tt)/2,Yt=Math.min(7,(tt-Jt)*.75);D.box(mt,K-Yt/2-.05,K+Yt/2+.05,vt-.1,vt+2.35,-.1,.14,ut),be(xa(ct,"#0b6b3a",768,256),Yt,2.4,v-.16,K,vt+1.12,0)}else{let ut=j.XL-2;for(let Jt of[-1.1,1.1])fe(v,ut+Jt,-.05,.05,-.5,3.3,-.05,.05,Jn);fe(v,ut,-1.45,1.45,1.95,3.3,.02,.06,Jn),be(xa(ct,"#0b6b3a",512,224),2.8,1.26,v,ut,2.63,0)}},2100);for(let v of te){let j=v[5],et=Math.max(v[0]-j,_),ct=Math.min(v[1]+j,P);if(ct<=et)continue;let ut=mt=>mt.XL-.1,Jt=mt=>mt.XR+.1,tt=v[3]==="f",vt=(mt,K)=>{ee(mt,mt,...K>0?[.95,-.03]:[-.03,.95],Pn,et,ct);let Yt=St=>mt(St)-K*.28;ee(Yt,Yt,...K>0?[-1.5,.95]:[.95,-1.5],nt(Pn,.93),et,ct),de(K>0?Yt:mt,K>0?mt:Yt,.95,nt(Pn,1.06),et,ct)};vt(ut,1),vt(Jt,-1),ee(mt=>Jt(mt)+.28,mt=>ut(mt)-.28,-1.5,-1.5,nt(Pn,.6),et,ct);for(let mt=Math.ceil(et/6)*6;mt<ct;mt+=6){let K=Ie(mt),Yt=Math.min(Q(mt,K.XL-1),Q(mt,K.XR+1));if(Yt>-3.4){let St=Dt=>Dt;for(let[Dt,ge]of[[K.XL-.38,-1],[K.XR+.38,1]]){let Wt=Ie(Math.min(ct,mt+6)),dt=ge<0?Wt.XL-.38:Wt.XR+.38;ee(()=>St(Dt),()=>St(Dt),...ge<0?[-4,-1.4]:[-1.4,-4],nt(Pn,.88),mt,Math.min(ct,mt+6),D,6)}}else if(Math.round(mt/6)%5===0){let St=(K.XL+K.XR)/2,Dt=(K.XR-K.XL)/2,ge=Dt>9?3:2;for(let Wt=0;Wt<ge;Wt++)fe(mt,St+(Wt-(ge-1)/2)*Dt*.75,-.8,.8,Yt-2,-2.4,-.8,.8,nt(Pn,.92));fe(mt,St,-Dt,Dt,-2.4,-1.5,-1.1,1.1,Pn)}}for(let mt=Math.ceil(et/30)*30;mt<ct;mt+=30)!/city|nh6|nh8/.test(Ie(mt).ty)&&v[1]-v[0]>90&&De(mt+15,Ie(mt+15).XL-.24,1,8);if(tt){let mt=(v[0]+v[1])/2,K=(Yt,St)=>I(at,"lag")>.05?Math.max(Q(Yt,St),-1.3):Q(Yt,St);if(mt>=_&&mt<P&&!/sea|metro/i.test(v[4]||"")){let Yt=K(mt,0)+.1,St=y("#45454b");for(let Dt=-170;Dt<170;Dt+=8.5)D.up(pt(S,mt-5,Dt,K(mt-5,Dt)+.2),pt(S,mt-5,Dt+8.5,K(mt-5,Dt+8.5)+.2),pt(S,mt+5,Dt+8.5,K(mt+5,Dt+8.5)+.2),pt(S,mt+5,Dt,K(mt+5,Dt)+.2),St);for(let Dt=0;Dt<7;Dt++){let ge=-70+Y()*150,Wt=Y()<.5;Ac(D,Zt(S,mt+(Wt?2.4:-2.4),ge,K(mt,ge)+.14,Wt?0:Math.PI),Y,nn(["car","auto","scoot","van","bus"],Y))}}}}for(let v of Ot){let j=Ie((v[0]+v[1])/2),et=j.OL-j.OR>2,ct=et?[[j.XL-.5,j.OR+.6],[j.OL-.6,j.XR+.5]]:[[j.XL-.5,j.XR+.5]],ut=Math.max(v[0],_),Jt=Math.min(v[1],P),tt=4,vt=new Ne,mt=0,K=ct.map(([St,Dt])=>{let ge=(St+Dt)/2,Wt=(Dt-St)/2,dt=Math.min(3.6,Wt*.62),Et=[[St,-.4],[St,1.5],[St,tt]];for(let pe=1;pe<10;pe++){let xe=Math.PI*(1-pe/10);Et.push([ge+Wt*Math.cos(xe),tt+dt*Math.sin(xe)])}return Et.push([Dt,tt],[Dt,1.5],[Dt,-.4]),mt=Math.max(mt,tt+dt),Et}),Yt=mt+1.6;if(Jt>ut){let St=Math.max(1,Math.ceil((Jt-ut)/6));K.forEach((Dt,ge)=>{let Wt=Dt[0][0],dt=Dt[Dt.length-1][0];for(let Et=0;Et<St;Et++){let pe=Pt(ut,Jt,Et/St),xe=Pt(ut,Jt,(Et+1)/St),Re=(pe+xe)/2,Be=Math.abs((Re%18+18)%18-9)/9,He=Math.max(0,1-Math.min(Re-v[0],v[1]-Re)/40);for(let ve=0;ve<Dt.length-1;ve++){let Ze=Dt[ve],sn=Dt[ve+1],Nn=(Ze[1]+sn[1])/2,yn=.24+.5*(1-Be)*Math.max(.35,1-Math.abs(Nn-4.2)/6)+He*.3;vt.quad(pt(S,pe,...Ze),pt(S,pe,...sn),pt(S,xe,...sn),pt(S,xe,...Ze),nt(Nn<2.2?ni([.82,.78,.66],[.8,.84,.88],He):ni([.6,.55,.46],[.75,.8,.85],He),yn*(.94+.1*Ke(Math.round(Re),ve))))}vt.up(pt(S,pe,Wt,.015),pt(S,pe,dt,.015),pt(S,xe,dt,.015),pt(S,xe,Wt,.015),nt([.34,.33,.32],.35+.45*(1-Be)+He*.4));for(let ve of ge?[j.OL+.14,j.OE-.14]:[j.L+.14,et?j.OR-.14:j.OE-.14])vt.up(pt(S,pe,ve-.06,.04),pt(S,pe,ve+.06,.04),pt(S,xe,ve+.06,.04),pt(S,xe,ve-.06,.04),[.5,.48,.42])}for(let Et=1;Et<j.A.n;Et++)for(let pe of et?[(ge?j.OL:j.L)+Et*j.w]:[j.L+Et*j.w,j.OL+Et*j.w])for(let xe=Math.ceil(ut/9)*9;xe<Jt;xe+=9)vt.up(pt(S,xe,pe-.07,.04),pt(S,xe,pe+.07,.04),pt(S,xe+3,pe+.07,.04),pt(S,xe+3,pe-.07,.04),[.5,.48,.42]);for(let Et=Math.ceil(ut/18)*18;Et<Jt;Et+=18)for(let pe of[Wt+.12,dt-.12])vt.box(Zt(S,Et,pe,0),-.1,.1,4.4,4.62,-.9,.9,[1,.93,.74])}),S.g.add(new gn(oe(vt.geo()),it))}for(let[St,Dt]of[[v[0],-1],[v[1],1]]){if(St<_||St>=P)continue;let ge=ve=>nt(y("#b0a898"),.92+Ke(ve,3)*.16),Wt=St+Dt*.35,dt=(ve,Ze,sn=Wt)=>pt(S,sn,ve,Ze),Et=(ve,Ze)=>D.quad(...Dt<0?ve:[...ve].reverse(),Ze),pe=j.XL-10,xe=j.XR+10;K.forEach(ve=>{let Ze=(ve[0][0]+ve[ve.length-1][0])/2;for(let sn=0;sn<ve.length-1;sn++){let Nn=ve[sn],yn=ve[sn+1];Math.abs(Nn[0]-yn[0])>.01&&Et([dt(...Nn),dt(...yn),dt(yn[0],Yt),dt(Nn[0],Yt)],ge(sn));let fs=ao=>{let Da=ao[0]-Ze,Oi=Math.max(0,ao[1]-tt),Bi=Math.hypot(Da,Oi)||1;return[ao[0]+Da/Bi*.5,ao[1]+Oi/Bi*.5]},us=St+Dt*.6;Et([dt(...Nn,us),dt(...yn,us),dt(...fs(yn),us),dt(...fs(Nn),us)],sn&1?Bn:Gs);let oo=[dt(...Nn,St),dt(...yn,St),dt(...yn,us),dt(...Nn,us)];D.quad(...Dt<0?oo:oo.reverse(),nt(Pn,.7))}});let Re=[pe,...ct.flat(),xe];for(let ve=0;ve<Re.length;ve+=2)for(let Ze=-.5;Ze<Yt;Ze+=(Yt+.5)/5)for(let sn=0;sn<3;sn++)Et([dt(Pt(Re[ve],Re[ve+1],sn/3),Ze),dt(Pt(Re[ve],Re[ve+1],(sn+1)/3),Ze),dt(Pt(Re[ve],Re[ve+1],(sn+1)/3),Ze+(Yt+.5)/5),dt(Pt(Re[ve],Re[ve+1],sn/3),Ze+(Yt+.5)/5)],ge(sn*7+Math.round(Ze*9)+ve));let Be=Zt(S,St,(pe+xe)/2,0),He=(xe-pe)/2;D.box(Be,-He-.6,He+.6,Yt,Yt+.8,...Dt<0?[-.6,.9]:[-.9,.6],Pn),Et([dt(pe,Yt+.7),dt(xe,Yt+.7),dt(xe,18.4),dt(pe,18.4)],y("#6b5f52")),v[2]&&be(T0(v[2],v[3]>=1?v[3].toFixed(1)+" km":Math.round(v[3]*100)*10+" m"),7.5,1.25,St+Dt*.66,et?(ct[0][0]+ct[0][1])/2:(pe+xe)/2,Yt-.75,Dt<0?0:Math.PI)}}for(let v of Qt){let j=_n(v),et=Math.max(v.s-x,_),ct=Math.min(v.s+x,P),ut=Ie(v.s),Jt=Dt=>Dt>=_&&Dt<P,tt=c.city||gt.cty,vt=y("#c9c2b4"),mt=y("#b8312f"),K=y("#efe6d0"),Yt=y("#dfe6ea");if(j==="toll"){let Dt=Zt(S,v.s,0,0);if(Jt(v.s)){let ge=ut.XL-2.2,Wt=ut.XR+2.2;D.box(Dt,ge,Wt,5.5,6.9,-7,7,Yt),D.box(Dt,ge-.1,Wt+.1,5.9,6.5,-7.1,7.1,y("#1f5fa8"));for(let Et=ge+2;Et<Wt-1;Et+=4)T.box(Dt,Et-.8,Et+.8,5.42,5.5,-4,4,[1,.96,.85]),qt.push(...pt(S,v.s,Et,5.3));let dt=[];for(let Et=0;Et<=ut.A.n;Et++)dt.push(Et?ut.L+Et*ut.w:ut.L-.35);for(let Et=0;Et<=ut.A.n;Et++)dt.push(Et<ut.A.n?ut.OL+Et*ut.w:ut.OE+.35);for(let Et of dt)D.box(Dt,Et-.2,Et+.2,0,.26,-9,9,ti),D.box(Dt,Et-.18,Et+.18,0,5.5,-5.2,-4.9,Jn),D.box(Dt,Et-.18,Et+.18,0,5.5,4.9,5.2,Jn),D.box(Dt,Et-.2,Et+.2,.26,2.5,-1.1,1.1,Yt),Zi(T,Dt,Et+.22,1,1.2,2.1,-.8,.8,1),Zi(T,Dt,Et-.22,-1,1.2,2.1,-.8,.8,1),D.box(Dt,Et-.06,Et+.06,.2,1.2,-2.6,-2.45,ti),D.box(Dt,Et-.05,Et+.05,1.1,4,-2.56,-2.48,mt),T.box(Dt,Et-.16,Et+.16,4.6,4.9,7.05,7.2,[.2,1,.35]);be(xa([v.mr&&v.mr!==v.en?v.mr:v.en,v.en===v.mr?"TOLL PLAZA":v.en.toUpperCase()],"#1f5fa8",1024,128),Math.min(12,(Wt-ge)*.6),1.2,v.s-7.15,(ut.XL+ut.OR)/2+1,6.2,0),D.box(Zt(S,v.s-4,ge-9,0),-3.5,3.5,-.4,3.4,-7,7,K)}continue}if(ct>et&&(de(j==="bus"&&tt?-9:-40,ge=>ge.XL,ge=>j==="bus"&&tt?-.02:-.05,y(j==="bus"?"#8e8c86":"#a3988a"),et,ct),j==="bus"&&(de(-8.6,-1.95,.16,vt,et,ct),ee(-1.95,-1.95,.16,-.03,nt(vt,.8),et,ct),de(-2.15,-1.95,.17,ti,et,ct),ee(-8.6,-8.6,-.05,.16,nt(vt,.8),et,ct))),j==="bus"){let Dt=rn/2-1.6;for(let Wt=0;Wt<(tt?2:3);Wt++){let dt=v.s+Dt-16+Wt*8;if(!Jt(dt))continue;let Et=Zt(S,dt,0,.16),pe=tt?Yt:mt;D.box(Et,-8.3,-3.5,2.95,3.1,-4,4,pe),D.box(Et,-3.56,-3.44,2.75,3.15,-4,4,tt?y("#1f6fb2"):K);for(let xe of[-3.6,3.6])D.box(Et,-7.95,-7.8,0,3,xe-.06,xe+.06,Jn);D.box(Et,-7.95,-7.85,tt?1.9:0,tt?2.95:2.2,-4,4,tt?Yt:K),D.box(Et,-7.6,-7.1,.4,.48,-2.8,2.8,y("#8a5a35"));for(let xe of[-2.4,2.4])D.box(Et,-7.4,-7.3,0,.4,xe-.05,xe+.05,Jn);T.box(Et,-6.4,-5.4,2.9,2.95,-1.2,1.2,[1,.95,.82]),qt.push(...pt(S,dt,-5.9,2.9)),Wt===0&&D.box(Et,-7.7,-4.6,.3,2.4,4.02,4.12,Jn)}if((Wt=>!!Jt(Wt))(v.s+Dt-22.5)){let Wt=v.s+Dt-22.5,dt=-6;for(let Et of[-2,2])fe(Wt,dt+Et,-.06,.06,0,3.9,-.06,.06,Jn);fe(Wt,dt,-2.3,2.3,2.5,3.95,.02,.08,mt),be(xa([v.mr||v.en,...v.mr&&v.mr!==v.en?[v.en.toUpperCase()]:[]],"#b8312f",512,160),4.5,1.4,Wt,dt,3.22,0);{let Et=S.g.children[S.g.children.length-1].clone(),pe=Zt(S,Wt+.1,dt,0);Et.rotation.y+=Math.PI,Et.position.set(pe.x,3.22,pe.z),S.g.add(Et)}}if(!tt&&Jt(v.s)){let Wt=Zt(S,v.s-2,-27,-.1);D.box(Wt,-5,5,0,4.6,-15,15,K),D.box(Wt,-5.4,9,4.6,4.95,-15.6,15.6,mt);for(let dt=-13;dt<=13;dt+=5.2)D.box(Wt,8,8.3,0,4.6,dt-.15,dt+.15,K),Zi(T,Wt,5.04,1,1,3,dt-1.6,dt+1.6,Y()<.8?1:.35);T.box(Wt,5.5,8.5,4.5,4.6,-12,12,[.8,.74,.6]),be(xa([(v.mr||v.en)+" \u092C\u0938\u0938\u094D\u0925\u093E\u0928\u0915"],"#b8312f",1024,96),13,1.2,v.s-2,-17.9,5.7,Math.PI/2),D.box(Wt,8.8,9,5.05,6.35,-6.6,6.6,mt);for(let dt=0;dt<3;dt++){let Et=v.s+[-27,24,31][dt];Jt(Et)&&Ac(D,Zt(S,Et,-16-dt%2*2,-.04,dt?-.35:.35),Y,"bus")}}}else{if(Jt(v.s)){let Dt=Zt(S,v.s,-30,-.1),ge=y(j==="truck"?"#d98a3a":"#e9d9b8"),Wt=j==="food";D.box(Dt,-6,6,0,Wt?5.5:3.6,-13,13,ge),D.box(Dt,-6.6,Wt?9:10.5,Wt?5.5:3.6,Wt?5.9:3.8,-13.8,13.8,y(Wt?"#c0392b":"#7d7468"));for(let dt=-11;dt<=11;dt+=4.4)D.box(Dt,8.2,8.4,0,Wt?5.5:3.6,dt-.1,dt+.1,Jn),Zi(T,Dt,6.04,1,.6,Wt?3.4:2.5,dt-1.6,dt+1.6,1),Wt||(D.box(Dt,7,9.4,.7,.76,dt-.5,dt+.5,y("#8a5a35")),cs(D,Zt(S,v.s-dt-1,-21.4,-.05,Y()*6),Y));for(let dt=-12;dt<=12;dt+=1.2)T.box(Dt,10.4,10.5,Wt?5.2:3.4,Wt?5.32:3.52,dt-.05,dt+.05,nn([[1,.8,.3],[.4,1,.5],[1,.4,.4],[.5,.7,1]],Y));qt.push(...pt(S,v.s-8,-20,3.4),...pt(S,v.s+8,-20,3.4)),be(xa([v.mr&&v.mr!==v.en?v.mr:v.en,j==="truck"?"\u0922\u093E\u092C\u093E  \xB7  PARKING":"FOOD PLAZA"],j==="truck"?"#1f5fa8":"#b8312f",768,160),9,1.8,v.s,-19.2,Wt?7:4.9,Math.PI/2),D.box(Dt,10.5,10.7,Wt?5.9:3.8,Wt?8:5.9,-4.7,4.7,Jn)}for(let Dt=0;Dt<6;Dt++){let ge=v.s-36+Dt*12+Y()*4;Jt(ge)&&Math.abs(ge-v.s)>5&&Ac(D,Zt(S,ge,-13.5-Y()*2,-.03,(Y()<.5?0:Math.PI)+.2),Y,nn(j==="truck"?["truck","truck","jeep"]:["car","bus","jeep","van","car"],Y))}}let St=j==="truck"?3:ct>et?Math.round((ct-et)/(tt?6:7)*(e.saver?.5:1)):0;for(let Dt=0;Dt<St;Dt++){let ge=et+Y()*Math.max(0,ct-et);if(Math.abs(ge-v.s-rn*.3)<9&&j==="bus"){cs(D,Zt(S,ge,-6-Y()*1.1,.16,Y()*6.28),Y);continue}cs(D,Zt(S,ge,j==="bus"?-4.6-Y()*3:-11-Y()*8,j==="bus"?.16:-.04,Y()*6.28),Y)}}if(gt.cty||gt.hs>1.5&&Qt.length)for(let v of[1,0])for(let j=_+6;j<P-4;){let et=8+Y()*5,ct=j+et/2,ut=Ie(ct);if(j+=et+(Y()<.25?6:.6),ut.ty==="acx"||cn(ct,60)||kn(ct)||Cn(ct)&&v||Y()<.12)continue;let Jt=1+(Y()*(gt.cty?4:2)|0),tt=3.5+Jt*3.1-3.1,vt=8+Y()*3,mt=v?ut.XL-(ut.ty==="city"?13.5:15):ut.XR+(ut.ty==="city"?4.6:8),K=Zt(S,ct,mt,Q(ct,mt)),Yt=v?-1:1,St=y(nn(L0,Y)),Dt=(dt,Et)=>Yt>0?[dt,Et]:[-Et,-dt];if(gt.ct){let dt=S0[gt.ct];w0(D,T,K,Yt,et,vt,Math.max(2,Math.min(9,dt.f[0]+(Y()*(dt.f[1]-dt.f[0]+1)|0))),dt,Y,1);continue}D.box(K,...Dt(0,vt),-.5,tt+.4,-et/2,et/2,St,nt(St,.8));let ge=-Yt,Wt=Yt>0?-.03:.03;for(let dt=-et/2+.4,Et=0;dt+3<et/2+.2;dt+=3.4,Et++)Zi(T,K,Wt,ge,.25,2.5,dt,dt+2.9,Y()<.8?1:.2),D.box(K,...Dt(-.9,0),2.75,2.85,dt-.1,dt+3,y(nn(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],Y))),D.box(K,...Dt(-.14,0),2.9,3.6,dt,dt+2.9,y(nn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],Y)));for(let dt=1;dt<Jt;dt++)for(let Et=-et/2+1;Et<et/2-1.4;Et+=2.6)Zi(T,K,Wt,ge,.9+dt*3.1,2.3+dt*3.1,Et,Et+1.3,Y()<.6?1:.25);for(let dt=1;dt<Jt;dt++)Y()<.6&&D.box(K,...Dt(-.9,0),dt*3.1+.35,dt*3.1+.45,-et/2+.6,et/2-.6,nt(St,.85))}}function Us(){let S=c.K,_=S.truck?fy(S,c,Lt):hy(S,c),P=je(ly(S,c,Lt&&!e.phone)),D=je(new Es({map:P,alphaTest:.45,roughness:.4,metalness:.05,envMap:ht.envMap}));Xt=D;for(let T of _){let It=T.o,qt=new ri,Qt=(gt,at,oe)=>{let Ot=new gn(je(gt),at);return Ot.castShadow=oe>0,Ot.receiveShadow=oe>=0,qt.add(Ot),Ot};for(let[gt,at,oe]of[[It.body,ht,1],[It.det,ht,0],[It.tx,D,1],[It.gls,Rt,0],[It.glow,bt,-1],[It.lamp,wt,-1],[It.tail,Ft,-1],[It.amb,Vt,-1]])gt.empty||Qt(gt.geo(),at,oe);if(It.led){let gt=new Yn,at=[];for(let oe of[0,1,2,0,2,3])at.push(...It.led[oe]);gt.setAttribute("position",new hn(at,3)),gt.setAttribute("uv",new hn([0,0,1,0,1,1,0,0,1,1,0,1],2)),Qt(gt,ot,-1)}let Y={g:qt,off:T.off,h:T.h,leaf:[]};for(let[gt,at,oe]of It.doors||[]){let Ot=Qt(at.geo(),ht,0);Ot.position.set(-S.W-.06,0,gt),Ot.userData.k=oe,Y.leaf.push(Ot)}for(let gt of It.gate||[])we.push(Y.off-gt);E.add(qt),_i.push(Y);for(let gt of It.wh)for(let at of[1,-1])xt.push({c:Y,z:gt.z,x:at*(gt.x-(gt.dual?.13:0)),r:S.r,w:gt.dual?1.9:1})}V=new Js(je(ry(Lt?30:16).geo()),Ue,xt.length),V.frustumCulled=!1,V.castShadow=!0,E.add(V),Ci.push(V)}function Rc(S){let _={i:S,s0:S*zn,cx:Mo(S*zn),g:new ri,own:[],T:[]},P=_.s0,D=P+zn,T=new Ne,It=new Ne,qt=[],Qt=[],Y=(_.g.userData.ch71=1,Wh(_e+S*7919)),gt=J(P+zn/2),at=Y()<gt[2]?gt[1]:gt[0],oe=H.filter(v=>v.s+x+60>P&&v.s-x-60<D),Ot=v=>(_.own.push(v),v),Ht=y("#e2cf9c"),ee=y("#7d7866"),de=y("#6b5f52"),fe=y("#f3f7fb"),be=y("#8d8560"),De=[];for(let v=0;v<=jn;v++)De.push(P+zn*v/jn);let Ge=ue.filter(v=>v[1]>P-40&&v[0]<D+40);for(let v of Ge)for(let j of[v[0],v[1]])j>P+.1&&j<D-.1&&De.push(j-.002,j+.002);De.sort((v,j)=>v-j);let cn=De.map(v=>{let j=J(v);return u.map(et=>pt(_,v,et,Q(v,et,j)))});for(let v=0;v<De.length-1;v++){if(De[v+1]-De[v]<.01)continue;let j=(De[v]+De[v+1])/2,et=De[v+1]-De[v],ct=Math.min(jn-1,Math.floor((j-P)/zn*jn)),ut=J(j),Jt=Kt(j),tt=Jt>.15&&ne.some(K=>(K[2]>20||K[3]==="f")&&j>K[0]-K[5]&&j<K[1]+K[5]),vt=I(ut,"sea"),mt=I(ut,"lag");for(let K=0;K<u.length-1;K++){let Yt=(u[K]+u[K+1])/2,St=cn[v][K],Dt=cn[v][K+1],ge=cn[v+1][K+1],Wt=cn[v+1][K],dt=Ke(S*jn+ct,K+50)<ut[2]?ut[1]:ut[0],Et=dt.fld&&Math.abs(Yt)>28&&Ke(Math.floor(j/45),K*3+1)<dt.fld?Ke(Math.floor(j/60),K+9):Ke(S*jn+ct,K),pe=(St[1]+Dt[1]+ge[1]+Wt[1])/4,xe=Math.max(Math.abs(St[1]-Dt[1])/(u[K+1]-u[K]),Math.abs(St[1]-Wt[1])/et),Re=nt(y(dt.g[Et*dt.g.length|0]),.93+Ke(S*jn+ct,K+7)*.14);(!dt.fld||dt.mt>300)&&(Re=ni(Re,y(dt.g[0]),.82)),vt>.5&&Yt>28&&pe<-1.3-h?Re=nt(Ht,.95+Ke(ct,K)*.08):mt>.5&&Yt<-30&&pe<-2-h||Jt>.15&&!tt?Re=be:xe>.95?Re=ni(dt.mt>200||dt.tc?de:ee,Re,.15+Ke(ct+S*jn,K)*.35):Yt>-14&&Yt<18&&pe<2&&(Re=nt(Re,.9)),dt.sn&&pe>dt.sn*(.8+.4*Ke(S*jn+ct,K+3))&&(Re=xe>1.3?ni(Re,fe,.45):nt(fe,.93+Ke(ct,K)*.07)),T.up(St,Dt,ge,Wt,Re)}}if(I(gt,"est")>.05)for(let v=0;v<jn;v++)for(let[j,et]of[[-340,-120],[-120,-30],[-30,38]]){let ct=P+zn*v/jn,ut=ct+zn/jn;T.up(pt(_,ct,j,-2.5-h),pt(_,ct,et,-2.5-h),pt(_,ut,et,-2.5-h),pt(_,ut,j,-2.5-h),nt(y(j<-200?"#2f93a8":"#3f9cae"),.94+Ke(S*jn+v,j)*.13))}if(I(gt,"sea")>.05){for(let v=0;v<jn;v++)for(let[j,et]of[[38,80],[80,200],[200,420],[420,900]]){let ct=P+zn*v/jn,ut=ct+zn/jn;T.up(pt(_,ct,j,-2.5-h),pt(_,ct,et,-2.5-h),pt(_,ut,et,-2.5-h),pt(_,ut,j,-2.5-h),nt(y(j<50?"#58b3b4":j<120?"#2f93a8":"#1f7596"),.94+Ke(S*jn+v,j)*.13))}if(Y()<.45){let v=Zt(_,P+Y()*zn,170+Y()*260,-2.5-h,Y()*6),j=[re(v,0,1.2,-2.5),re(v,0,1.2,3),re(v,0,8,0)],et=y("#f5f0e4");T.box(v,-1.1,1.1,0,1,-4,4,y(nn(["#b8433a","#2f5f8f","#e0a63a"],Y))),T.tri(j[0],j[1],j[2],et),T.tri(j[1],j[0],j[2],et)}}if(I(gt,"vr")&&(S%7+7)%7===3){let v=Zt(_,P+40,330,-2.5-h),j=y("#6e6157");for(let ct=0;ct<7;ct++){let ut=re(v,(Y()-.5)*70,0,(Y()-.5)*60);Fn(T,ut[0],ut[1],ut[2],16+Y()*12,6+Y()*4,j,Y)}xs.temple(T,{...v,y:v.y+7},Y);let et={...re(v,30,0,10)};T.box(v,24,34,0,14,-5,5,y("#9a8f82")),T.box(v,27,31,14,38,-2,2,y("#8e8070"));{let ct=re(v,29,40,0);Fn(T,...ct,2.2,2.6,y("#8e8070"),Y)}}if(I(gt,"lag")>.05&&I(gt,"est")<.5){for(let v=0;v<jn;v+=2){let j=P+zn*v/jn,et=j+zn/jn*2;T.up(pt(_,j,-230,-2.1-h),pt(_,j,-34,-2.1-h),pt(_,et,-34,-2.1-h),pt(_,et,-230,-2.1-h),nt(y("#5d9a96"),.94+Ke(S,v)*.12))}if(Y()<.35){let v=Zt(_,P+Y()*zn,-80-Y()*50,-2.1-h,Y()*.6),j=y("#8a6a45");T.box(v,-2,2,0,1,-8,8,y("#4a3524")),T.box(v,-1.7,1.7,1,2.6,-5.5,6,j),T.gable(v,-2.1,2.1,2.6,1,-6,6.5,y("#b08d5c"),j)}}for(let v of te){let j=v[5],et=v[2],ct=v[3],ut=Math.max(v[0]-j,P),Jt=Math.min(v[1]+j,D);if(Jt<=ut)continue;if(ct!=="f")if(et<20)for(let[St,Dt]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])T.up(pt(_,ut,St,-et*.8),pt(_,ut,Dt,-et*.8),pt(_,Jt,Dt,-et*.8),pt(_,Jt,St,-et*.8),nt(y("#3f86a0"),.95+Ke(S,St)*.1));else{let St=(v[0]+v[1])/2,Dt=Math.min(16,(v[1]-v[0])*.16);for(let ge=0;ge<2;ge++){let Wt=Math.max(ut,St-Dt+ge*Dt),dt=Math.min(Jt,St+ge*Dt);if(dt>Wt)for(let[Et,pe]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])T.up(pt(_,Wt,Et,-et+Math.max(Math.abs(Et),0)*.11+1.4),pt(_,Wt,pe,-et+Math.abs(pe)*.11+1.4),pt(_,dt,pe,-et+Math.abs(pe)*.11+1.4),pt(_,dt,Et,-et+Math.abs(Et)*.11+1.4),nt(y("#6fa9b4"),.95+ge*.06))}}if(h||c)continue;let tt=ct==="m"?4:30,vt=Math.max(v[0]-tt,P),mt=Math.min(v[1]+tt,D),K=y(ct==="a"?"#8f9aa4":"#6f7c8a"),Yt=y("#bdb6a8");if(!(mt<=vt))if(ct==="v"){let St=(Dt,ge,Wt,dt,Et)=>{jt(T,_,vt,mt,[ge,Wt],[ge,dt],Et),jt(T,_,vt,mt,[Dt,dt],[Dt,Wt],Et),jt(T,_,vt,mt,[ge,dt],[Dt,dt],nt(Et,1.08))};if(St(-3.6,-3.3,-1.1,.5,Yt),St(8,8.3,-1.1,.5,Yt),jt(T,_,vt,mt,[8,-.95],[-3.3,-.95],nt(Yt,.8)),v[2]>50){jt(T,_,vt,mt,[8.3,-3.4],[8.3,-1.1],Yt),jt(T,_,vt,mt,[-3.6,-1.1],[-3.6,-3.4],Yt),jt(T,_,vt,mt,[-3.6,-3.4],[8.3,-3.4],nt(Yt,.7));for(let Dt=Math.ceil((vt-v[0])/40)*40+v[0];Dt<mt;Dt+=40){let ge=Q(Dt,2,0);if(ge>-6)continue;let Wt=Zt(_,Dt,2.35,0);for(let dt=0;dt<4;dt++){let Et=Pt(ge-2,-3.4,dt/4),pe=Pt(ge-2,-3.4,(dt+1)/4),xe=3.6-dt*.45;T.box(Wt,-xe,xe,Et,pe,-xe*.55,xe*.55,Yt)}}}else for(let Wt=Math.floor((vt-v[0])/16)*16+v[0];Wt<mt;Wt+=16)for(let dt=0;dt<8;dt++){let Et=Wt+16*dt/8,pe=Wt+16*(dt+1)/8;if(Et<vt-.01||Et>=mt)continue;let xe=sn=>{let Nn=Je((sn*16-8)/6.4,-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-Nn*Nn))},Re=Math.min(Q(Et,0),Q(pe,0))-2,Be=dt===0||dt===7,He=Be?Math.min(Re,-4):xe(dt/8),ve=Be?Math.min(Re,-4):xe((dt+1)/8),Ze=nt(y("#8d7f6d"),.92+Ke(Math.round(Et),dt)*.14);if(T.quad(pt(_,Et,8.3,He),pt(_,pe,8.3,ve),pt(_,pe,8.3,-1.1),pt(_,Et,8.3,-1.1),Ze),T.quad(pt(_,pe,-3.6,ve),pt(_,Et,-3.6,He),pt(_,Et,-3.6,-1.1),pt(_,pe,-3.6,-1.1),Ze),!Be)T.quad(pt(_,Et,-3.6,He),pt(_,pe,-3.6,ve),pt(_,pe,8.3,ve),pt(_,Et,8.3,He),nt(Ze,.75));else{let sn=dt?Et:pe,Nn=dt?1:-1,yn=[pt(_,sn,-3.6,Re),pt(_,sn,8.3,Re),pt(_,sn,8.3,xe(dt?dt/8:1/8)),pt(_,sn,-3.6,xe(dt?dt/8:1/8))];T.quad(...dt?yn:yn.reverse(),nt(Ze,.8))}}}else{for(let St of[0,4.7])jt(T,_,vt,mt,[St+2,-2.6],[St+2,-.3],K),jt(T,_,vt,mt,[St-2,-.3],[St-2,-2.6],K),jt(T,_,vt,mt,[St-2,-2.6],[St+2,-2.6],K);for(let St of[-2.6,7.3])jt(T,_,vt,mt,[St+.06,.75],[St-.06,.75],y("#c7ced6")),jt(T,_,vt,mt,[St+.05,.65],[St+.05,.75],K),jt(T,_,vt,mt,[St-.05,.75],[St-.05,.65],K);if(ct==="m")for(let St of[v[0]+1,(v[0]+v[1])/2,v[1]-1])St>=P&&St<D&&T.box(Zt(_,St,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,y("#b9b2a4"));else if(ct==="r"||ct==="o")for(let St=Math.ceil(vt/30)*30;St<mt;St+=30)T.box(Zt(_,St,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,y("#b9b2a4"));else{let St=(v[0]+v[1])/2,Dt=(v[1]-v[0])*.36,ge=Wt=>-4-(et-26)*Math.pow(Math.min(1,Math.abs(Wt-St)/Dt),2);for(let Wt=Math.max(P,Math.ceil((St-Dt)/10)*10);Wt<Math.min(D,St+Dt);Wt+=10)for(let dt of[-3,7.7]){let Et=Math.min(Wt+10,St+Dt),pe=pt(_,Wt,dt,ge(Wt)),xe=pt(_,Et,dt,ge(Et)),Re=1.6,Be=sn=>[sn[0],sn[1]+Re,sn[2]],He=sn=>[sn[0],sn[1]-Re,sn[2]],ve=.9,Ze=(sn,Nn)=>[sn[0]+Nn,sn[1],sn[2]];T.quad(Ze(He(pe),ve),Ze(He(xe),ve),Ze(Be(xe),ve),Ze(Be(pe),ve),K),T.quad(Ze(He(xe),-ve),Ze(He(pe),-ve),Ze(Be(pe),-ve),Ze(Be(xe),-ve),K),T.up(Ze(Be(pe),-ve),Ze(Be(pe),ve),Ze(Be(xe),ve),Ze(Be(xe),-ve),nt(K,1.1)),T.quad(Ze(He(pe),-ve),Ze(He(xe),-ve),Ze(He(xe),ve),Ze(He(pe),ve),nt(K,.7))}for(let Wt=Math.ceil(vt/30)*30;Wt<mt;Wt+=30){let dt=Math.abs(Wt-St)<Dt,Et=dt?ge(Wt):Q(Wt,2,0)-2;if(Et<-3.5)for(let pe of[-3,7.7])T.box(Zt(_,Wt,pe,0),-.7,.7,Et,-2.6,-.7,.7,K);dt&&Et<-6&&T.box(Zt(_,Wt,2.35,0),-5.3,5.3,Et-.5,Et+.5,-.5,.5,K)}}if(ct==="r"&&v[1]-v[0]>=160){let St=v[0]-5,Dt=v[1]+5,ge=Math.max(St,P),Wt=Math.min(Dt,D),dt=rr?9.4:8.6;if(Wt>ge)for(let Et of[-2.9,7.6])jt(T,_,ge,Wt,[Et+.2,dt],[Et-.2,dt],K),jt(T,_,ge,Wt,[Et+.2,dt-.45],[Et+.2,dt],K),jt(T,_,ge,Wt,[Et-.2,dt],[Et-.2,dt-.45],K),jt(T,_,ge,Wt,[Et-.2,dt-.45],[Et+.2,dt-.45],K);for(let Et=St,pe=0;Et<=Dt+.1;Et+=10,pe++)if(!(Et<P||Et>=D)){for(let xe of[-2.9,7.6])if(T.box(Zt(_,Et,xe,0),-.14,.14,-.6,dt,-.16,.16,K),Et+10<=Dt+.1)for(let Re of[1,-1]){let Be=pe%2?[-.3,dt-.2]:[dt-.2,-.3],He=pt(_,Et,xe,Be[0]),ve=pt(_,Et+10,xe,Be[1]),Ze=.17,sn=[[He[0],He[1]-Ze,He[2]],[ve[0],ve[1]-Ze,ve[2]],[ve[0],ve[1]+Ze,ve[2]],[He[0],He[1]+Ze,He[2]]];T.quad(...Re>0?sn:sn.reverse(),K)}T.box(Zt(_,Et,2.35,0),-5.2,5.2,dt-.5,dt-.1,-.12,.12,K)}}else if(ct==="m")for(let St=Math.ceil(vt/5)*5;St<mt;St+=5)for(let Dt of[-2.6,7.3])T.box(Zt(_,St,Dt,0),-.05,.05,-.4,.75,-.05,.05,K)}}for(let v of c?[]:Ge){let j=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let Jt=1;Jt<10;Jt++){let tt=Math.PI*(1-Jt/10);j.push([2.35+5.85*Math.cos(tt),3.8+5*Math.sin(tt)])}j.push([8.2,3.8],[8.2,1.4],[8.2,-1]);let et=Math.max(v[0],P),ct=Math.min(v[1],D),ut=new Ne;if(ct>et){let Jt=Math.max(1,Math.ceil((ct-et)/6));for(let tt=0;tt<Jt;tt++){let vt=Pt(et,ct,tt/Jt),mt=Pt(et,ct,(tt+1)/Jt),K=(vt+mt)/2,Yt=Math.abs((K%24+24)%24-12)/12,St=Math.min(K-v[0],v[1]-K),Dt=Math.max(0,1-St/40);for(let ge=0;ge<j.length-1;ge++){let Wt=j[ge],dt=j[ge+1],Et=1-Math.abs((Wt[1]+dt[1])/2-4.4)/6,pe=.16+.5*(1-Yt)*Math.max(.25,Et)+Dt*.3;ut.quad(pt(_,vt,...Wt),pt(_,vt,...dt),pt(_,mt,...dt),pt(_,mt,...Wt),nt(ni([.62,.55,.44],[.75,.8,.85],Dt),pe*(.94+.1*Ke(Math.round(K),ge))))}ut.up(pt(_,vt,-3.5,-.9),pt(_,vt,8.2,-.9),pt(_,mt,8.2,-.9),pt(_,mt,-3.5,-.9),nt([.4,.36,.3],.3+.4*(1-Yt)+Dt*.4))}for(let[tt,vt]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]])(tt<0?1:-1)>0?jt(ut,_,et,ct,[tt,vt+.1],[tt,vt],[.05,.05,.06]):jt(ut,_,et,ct,[tt,vt],[tt,vt+.1],[.05,.05,.06]);for(let tt=Math.ceil(et/24)*24;tt<ct;tt+=24)for(let[vt,mt]of[[-3.4,.14],[7.96,.14]])ut.box(Zt(_,tt,vt,0),0,mt,4.3,4.5,-.7,.7,[1,.9,.66]);_.g.add(new gn(Ot(ut.geo()),it))}for(let[Jt,tt]of[[v[0],-1],[v[1],1]]){if(Jt<P||Jt>=D)continue;let vt=Wt=>nt(y("#a2988a"),.9+Ke(Wt,3)*.2),mt=Jt+tt*.35,K=(Wt,dt,Et=mt)=>pt(_,Et,Wt,dt),Yt=(Wt,dt)=>T.quad(...tt<0?Wt:[...Wt].reverse(),dt),St=12.2;for(let Wt=0;Wt<j.length-1;Wt++){let dt=j[Wt],Et=j[Wt+1];Math.abs(dt[0]-Et[0])>.01&&Yt([K(...dt),K(...Et),K(Et[0],St),K(dt[0],St)].map((Be,He)=>Be),vt(Wt));let pe=Be=>{let He=Be[0]-2.35,ve=Math.max(0,Be[1]-3.8),Ze=Math.hypot(He,ve)||1;return[Be[0]+He/Ze*.9,Be[1]+ve/Ze*.9]},xe=Jt+tt*.6;Yt([K(...dt,xe),K(...Et,xe),K(...pe(Et),xe),K(...pe(dt),xe)],nt(y("#c9c0b0"),Wt%2?1:.9));let Re=[K(...dt,Jt),K(...Et,Jt),K(...Et,xe),K(...dt,xe)];T.quad(...tt<0?Re:Re.reverse(),nt(y("#8d8474"),.8))}if(h)for(let Wt=0;Wt<7;Wt++)for(let dt=0;dt<6;dt++){let Et=Pt(-14.5,18.5,dt/6),pe=Pt(-14.5,18.5,(dt+1)/6),xe=Pt(-2-h,-1.2,Wt/7),Re=Pt(-2-h,-1.2,(Wt+1)/7);Yt([K(Et,xe),K(pe,xe),K(pe,Re),K(Et,Re)],vt(dt*5+Wt*3))}for(let[Wt,dt]of[[-14.5,-3.5],[8.2,18.5]])for(let Et=-1.2;Et<St;Et+=1.675)for(let pe=0;pe<4;pe++)Yt([K(Pt(Wt,dt,pe/4),Et),K(Pt(Wt,dt,(pe+1)/4),Et),K(Pt(Wt,dt,(pe+1)/4),Et+1.675),K(Pt(Wt,dt,pe/4),Et+1.675)],vt(pe*7+Math.round(Et*9)));let Dt=Zt(_,Jt,2.35,0),ge=tt<0?[-.4,.9]:[-.9,.4];if(T.box(Dt,-17.2,16.6,St,St+.8,...tt<0?[-.6,.9]:[-.9,.6],y("#bdb4a4")),T.box(Dt,-14,14,St+.8,St+2.6,...tt<0?[-.1,.9]:[-.9,.1],y("#9a9082")),Yt([K(-14.5,St+.7),K(18.5,St+.7),K(18.5,18),K(-14.5,18)].map((Wt,dt)=>Wt),de),v[2]){let Wt=Ot(T0(v[2],v[3]>=1?v[3].toFixed(1)+" km":Math.round(v[3]*1e3/10)*10+" m")),dt=Ot(new rs({map:Wt,emissive:"#ffffff",emissiveMap:Wt,emissiveIntensity:0})),Et=Ot(new is(9,1.5)),pe=new gn(Et,dt),xe=pt(_,Jt+tt*.72,2.35,10.95);kt.push(dt),pe.position.set(...xe),pe.rotation.y=-Math.atan2(Dt.rz,Dt.rx)+(tt<0?0:Math.PI),_.g.add(pe)}}}for(let v of ce){if(v<P||v>=D)continue;let j=y("#4b4b50"),et=tt=>(I(gt,"lag")>.05?Math.max(Q(v-3,tt),Q(v+3,tt),-1.4):Q(v,tt))+.1,ct=[];for(let tt=-260;tt<-14;tt+=12)ct.push(tt);ct.push(-14,-6.4);for(let tt=0;tt<ct.length-1;tt++)T.up(pt(_,v-3.2,ct[tt],et(ct[tt])),pt(_,v-3.2,ct[tt+1],et(ct[tt+1])),pt(_,v+3.2,ct[tt+1],et(ct[tt+1])),pt(_,v+3.2,ct[tt],et(ct[tt])),j);let ut=[11.2,18,30,60,100,170,260];for(let tt=0;tt<(I(J(v),"sea")>.3?1:ut.length-1);tt++)T.up(pt(_,v-3.2,ut[tt],et(ut[tt])),pt(_,v-3.2,ut[tt+1],et(ut[tt+1])),pt(_,v+3.2,ut[tt+1],et(ut[tt+1])),pt(_,v+3.2,ut[tt],et(ut[tt])),j);for(let[tt,vt,mt,K]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])T.up(pt(_,v-3.2,tt,mt),pt(_,v-3.2,vt,K),pt(_,v+3.2,vt,K),pt(_,v+3.2,tt,mt),y("#5a5752"));for(let[tt,vt]of[[-5.2,1],[10,-1]]){let mt=Zt(_,v,tt,-.8);T.box(mt,-.25,.25,0,1.2,vt*4-.25,vt*4+.25,y("#d8d4c8"));for(let K=0;K<8;K++)T.box(mt,-.05,.05,1,1.12,vt*4-(vt>0?(K+1)*1.02:-K*1.02),vt*4-(vt>0?K*1.02:-(K+1)*1.02),y(K%2?"#f4f2ec":"#c62828"));T.box(mt,-.06,.06,0,3,vt*-4.6-.06,vt*-4.6+.06,Xe);for(let K of[-.3,.3])T.box(mt,-.16,.16,2.5,2.8,vt*-4.6+K-.14,vt*-4.6+K+.14,y("#e8382c"))}let Jt=Zt(_,v+9,-11,-.9);T.box(Jt,-1.8,1.8,0,2.9,-1.8,1.8,y("#e8dfc8")),T.gable(Jt,-2.2,2.2,2.9,1.1,-2.2,2.2,y("#9a4a2a"),y("#e8dfc8")),Zi(It,Jt,1.84,1,1.1,2.1,-1.2,-.1,1),cs(T,Zt(_,v+5.5,-7.6,-.85),Y);for(let[tt,vt]of I(J(v),"sea")>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let mt=tt;for(let K=0,Yt=2+Y()*3|0;K<Yt;K++){let St=mt+vt*2.4,Dt=Zt(_,v+(vt<0?1.5:-1.5),St,et(St),vt<0?0:Math.PI);A0(T,Dt,Y),mt+=vt*7}for(let K=0;K<3;K++)cs(T,Zt(_,v+(Y()-.5)*5,tt+vt*(Y()*1.2-.8),et(tt)-.05,Y()*6),Y)}}if(!h&&!c){let v=[],j=[],et=[],ut=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(let vt of[0,4.7])for(let mt=0;mt<8;mt++){let K=P+zn*mt/8,Yt=K+zn/8;for(let St=0;St<3;St++){let Dt=ut[St],ge=ut[St+1];for(let[Wt,dt]of[[K,Dt],[K,ge],[Yt,ge],[K,Dt],[Yt,ge],[Yt,Dt]])v.push(...pt(_,Wt,vt+dt[0],dt[1])),j.push(St===0?-.5:St===2?.5:0,St===1?1:.86,0),et.push(dt[2],(Wt-P)/2.4)}}let Jt=Ot(new Yn);Jt.setAttribute("position",new hn(v,3)),Jt.setAttribute("normal",new hn(j,3)),Jt.setAttribute("uv",new hn(et,2));let tt=new gn(Jt,st);tt.receiveShadow=!0,_.g.add(tt)}if(n.unit&&n.unit.rack&&I(gt,"rk")>.5)for(let v of[0,4.7]){T.box(Zt(_,P,v,0),-.001,.001,-.3,-.29,0,.01,y("#555555")),jt(T,_,P,D,[v+.07,-.1],[v-.07,-.1],y("#6a7078")),jt(T,_,P,D,[v+.07,-.3],[v+.07,-.1],y("#4e545c")),jt(T,_,P,D,[v-.07,-.1],[v-.07,-.3],y("#4e545c"));for(let j=P;j<D;j+=.8)T.box(Zt(_,j,v,0),-.07,.07,-.1,.03,-.2,.2,y("#8a9098"))}let kn=y("#9aa0a6"),Cn=y("#6e5a4a"),Bn=y("#8d959e"),ti=y("#7a3b2c");for(let v of c?[]:[-.84,.84,3.86,5.54])jt(T,_,P,D,[v+.04,0],[v-.04,0],kn),jt(T,_,P,D,[v+.04,-.17],[v+.04,0],Cn),jt(T,_,P,D,[v-.04,0],[v-.04,-.17],Cn);for(let v of c?[]:[P+30,P+90]){if(se(v,3)||h&&H.some(et=>Math.abs(et.s-v)<x+4))continue;let j=H.some(et=>Math.abs(et.s-v)<x+8);for(let[et,ct]of[[j?-9.3:-3.3,0],[j?13.6:8,4.7]]){let ut=Zt(_,v,et,0),Jt=Math.sign(ct-et),tt=Math.abs(ct-et),vt=(mt,K)=>T.box(ut,Jt>0?.1:-tt-.2,Jt>0?tt+.2:-.1,mt,mt+K,-.04,.04,Bn);T.box(ut,-.13,.13,-1.4,_s+.8,-.13,.13,Bn),vt(_s-.05,.08),vt(Ar+.32,.06),T.box(ut,Jt>0?.2:-.65,Jt>0?.65:-.2,_s-.16,_s+.14,-.09,.09,ti)}}for(let v of c?[]:[0,4.7])for(let j of[P+30,P+90])for(let et=0;et<6;et++){let ct=et/6,ut=(et+1)/6,Jt=j+60*ct,tt=j+60*ut,vt=K=>_s-4*K*(1-K)*1.05,mt=(ct+ut)/2;qt.push(...pt(_,Jt,v,vt(ct)),...pt(_,tt,v,vt(ut)),...pt(_,Jt,v,Ar),...pt(_,tt,v,Ar),...pt(_,(Jt+tt)/2,v,vt(mt)),...pt(_,(Jt+tt)/2,v,Ar))}if(h){let v=y("#cfcabf"),j=nt(v,.72),et=-.9-h,ct=y("#45454b"),ut=tt=>Kt(tt)>.02;jt(T,_,P,D,[7.9,-.28],[-3.2,-.28],nt(v,.8));for(let[tt,vt,mt,K]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]])jt(T,_,P,D,[vt,mt],[vt,K],v),jt(T,_,P,D,[tt,K],[tt,mt],v),jt(T,_,P,D,[vt,K],[tt,K],nt(v,1.07));jt(T,_,P,D,[8.2,-1.45],[8.2,-1.1],v),jt(T,_,P,D,[-3.5,-1.1],[-3.5,-1.45],v),jt(T,_,P,D,[5,-3.1],[8.2,-1.45],j),jt(T,_,P,D,[-3.5,-1.45],[-.3,-3.1],j),jt(T,_,P,D,[-.3,-3.1],[5,-3.1],nt(j,.85));for(let tt of[-.84,.84,3.86,5.54])for(let vt=P;vt<D;vt+=3)T.box(Zt(_,vt+1.5,tt,0),-.3,.3,-.3,-.16,-1.05,1.05,nt(v,.7));for(let tt=Math.ceil(P/30)*30;tt<D;tt+=30){let vt=Zt(_,tt,2.35,0),mt=ut(tt)?Q(tt,2.35)-2:et-.4;for(let K=0;K<2;K++){let Yt=K?.85:1.25,St=K?1.45:1.1;T.box(vt,-St,St,mt,-4.5,-Yt,Yt,v)}for(let K=0;K<3;K++){let Yt=1.7+K*.85;T.box(vt,-Yt,Yt,-4.5+K*.48,-4.02+K*.48,-1.25,1.25,nt(v,.97+K*.03))}T.box(vt,-1.15,1.15,et,et+1.1,-1.35,1.35,y("#e5c33c"))}let Jt=(tt,vt,mt,K)=>jt(T,_,P,D,[vt,et+mt],[tt,et+mt],K,15);if(l)!se(P+zn/2,40)&&Kt(P+zn/2)<.02&&Kt(P)<.02&&Kt(D)<.02&&Jt(-9.2,-5.4,.1,y("#a3967c"));else{for(let[tt,vt]of[[-9.6,.6],[4.1,14.3]])Jt(tt,vt,.1,ct);Jt(.6,4.1,.3,y("#8f9a6a"));for(let tt of[.6,4.1])jt(T,_,P,D,tt<2?[tt,et+.3]:[tt,et+.1],tt<2?[tt,et+.1]:[tt,et+.3],y("#d9d4c6"),15);for(let[tt,vt]of[[-12.6,-9.6],[14.3,17.3]]){Jt(tt,vt,.26,y("#b9b1a1"));let mt=tt<0?vt:tt;jt(T,_,P,D,tt<0?[mt,et+.1]:[mt,et+.26],tt<0?[mt,et+.26]:[mt,et+.1],y("#d9d4c6"),15)}for(let tt=Math.ceil(P/8)*8;tt<D;tt+=8)for(let vt of[-6.2,-2.8,7.5,10.9])T.up(pt(_,tt,vt-.08,et+.13),pt(_,tt,vt+.08,et+.13),pt(_,tt+3,vt+.08,et+.13),pt(_,tt+3,vt-.08,et+.13),y("#ece8da"));for(let[tt,vt]of[[-11.2,1],[15.9,-1]])for(let mt=Math.ceil(P/40)*40;mt<D;mt+=40){let K=Zt(_,mt+10,tt,et+.2);T.box(K,-.08,.08,0,7,-.08,.08,y("#7d858e")),T.box(K,vt>0?0:-2.4,vt>0?2.4:0,6.9,7.02,-.05,.05,y("#7d858e")),It.box(K,vt>0?1.5:-2.5,vt>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]),Qt.push(...pt(_,mt+10,tt+vt*2,et+7))}for(let tt=0;tt<(e.saver?2:6);tt++){let vt=Y()<.5?-10.2-Y()*2:14.8+Y()*2;cs(T,Zt(_,P+Y()*zn,vt,et+.26,Y()*6.28),Y)}}for(let tt of oe){let vt=tt.s-x,mt=tt.s+x,K=Math.max(vt,P),Yt=Math.min(mt,D),St=y("#d3cfc6"),Dt=y("#aab0b7"),ge=y(l?l.line:(d&&d.c||["#2A7AD0"])[0]),Wt=y("#e9ecef"),dt=y("#c9d0d6"),Et=y("#8a929b");if(Yt>K){for(let[xe,Re,Be]of[[-9.2,-1.78,1],[6.48,13.9,0]]){jt(T,_,K,Yt,[Re,.82],[xe,.82],St),jt(T,_,K,Yt,[Re,-1.2],[Re,.82],Dt),jt(T,_,K,Yt,[xe,.82],[xe,-1.2],Dt);let He=Be?Re-.75:xe+.6;jt(T,_,K,Yt,[He+.18,.835],[He,.835],y("#f2c230"));let ve=Be?xe:Re,Ze=Be?-1:1,sn=(yn,fs,us)=>{jt(T,_,K,Yt,[ve+.07,yn],[ve+.07,fs],us),jt(T,_,K,Yt,[ve-.07,fs],[ve-.07,yn],us)};sn(.82,1.9,Wt),sn(1.9,2.1,ge),sn(4.5,4.75,ge),jt(It,_,K,Yt,[ve+.03,2.1],[ve+.03,4.5],[.5,.62,.7]),jt(It,_,K,Yt,[ve-.03,4.5],[ve-.03,2.1],[.5,.62,.7]);let Nn=[];for(let yn=0;yn<=7;yn++){let fs=yn/7;Nn.push([Be?Pt(ve-1.1,.2,fs):Pt(4.5,ve+1.1,fs),Be?4.55+4.3*Math.sin(fs*1.45):4.55+4.3*Math.sin((1-fs)*1.45)])}for(let yn=0;yn<7;yn++)jt(T,_,K,Yt,Nn[yn+1],Nn[yn],nt(Wt,.94+yn%2*.04)),jt(T,_,K,Yt,[Nn[yn][0],Nn[yn][1]-.14],[Nn[yn+1][0],Nn[yn+1][1]-.14],nt(dt,.9));for(let yn=Math.ceil(K/12)*12;yn<Yt;yn+=12){let fs=Zt(_,yn,ve,0);T.box(fs,-.14,.14,-1.2,4.8,-.14,.14,Et);for(let oo=0;oo<7;oo++){let ao=Nn[oo],Da=Nn[oo+1],Oi=pt(_,yn,ao[0],ao[1]-.4),Bi=pt(_,yn,Da[0],Da[1]-.4),Ur=.07;T.quad([Oi[0],Oi[1],Oi[2]+Ur],[Bi[0],Bi[1],Bi[2]+Ur],[Bi[0],Bi[1]+.3,Bi[2]+Ur],[Oi[0],Oi[1]+.3,Oi[2]+Ur],Et),T.quad([Bi[0],Bi[1],Bi[2]-Ur],[Oi[0],Oi[1],Oi[2]-Ur],[Oi[0],Oi[1]+.3,Oi[2]-Ur],[Bi[0],Bi[1]+.3,Bi[2]-Ur],Et)}let us=Be?ve+3:ve-3;It.box(Zt(_,yn+4,us,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]),Qt.push(...pt(_,yn+4,us,5.5)),Math.round(yn/12)%3===1&&T.box(Zt(_,yn+6,Be?ve+1.1:ve-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,ge)}}if(n.unit&&n.unit.ft){let xe=y("#7a7264");for(let[Re,Be]of[[-9.2,-1],[13.9,1]]){jt(T,_,K,Yt,Be>0?[Re+.5,-5.8]:[Re-.5,3.1],Be>0?[Re+.5,3.1]:[Re-.5,-5.8],xe),jt(T,_,K,Yt,Be>0?[Re-.12,3.1]:[Re+.12,.8],Be>0?[Re-.12,.8]:[Re+.12,3.1],nt(xe,1.1)),jt(T,_,K,Yt,Be>0?[Re+.5,3.1]:[Re+.12,3.1],Be>0?[Re-.12,3.1]:[Re-.5,3.1],nt(xe,1.2));for(let He=Math.ceil(K/2.4)*2.4;He<Yt-1.4;He+=2.4)T.box(Zt(_,He+.7,Re+Be*.19,0),-.31,.31,3.1,4.1,-.7,.7,nt(xe,.95+Ke(Math.round(He),3)*.15));for(let He of[vt+3,tt.s,mt-3])if(He>=P&&He<D){let ve=Zt(_,He,Re+Be*1.6,0),Ze=re(ve,0,et,0);Gn(T,...Ze,6.2-et,3.4,2.8,xe),T.box(ve,-2,2,6.1,6.3,-2,2,nt(xe,1.1));for(let sn=0;sn<8;sn++){let Nn=sn*.785;T.box(Ds(ve,Math.cos(Nn)*2.6,0,Math.sin(Nn)*2.6),-.5,.5,6,7.3,-.5,.5,nt(xe,1.08))}T.box(ve,-.07,.07,6.2,14,-.07,.07,y("#4a3a2a")),T.box(ve,-.03,.03,11.2,13.8,.07,3.4,y("#f26a1b"))}}}jt(T,_,K,Yt,[13.9,-5.6],[13.9,-1.2],St),jt(T,_,K,Yt,[-9.2,-1.2],[-9.2,-5.6],St),jt(T,_,K,Yt,[-9.2,-5.6],[13.9,-5.6],nt(St,.6)),jt(T,_,K,Yt,[13.97,-1.6],[13.97,-1.2],ge),jt(T,_,K,Yt,[-9.27,-1.2],[-9.27,-1.6],ge);for(let[xe,Re]of[[-9.2,-1],[13.9,1]]){for(let Be=Math.ceil(K/5)*5;Be<Yt-4;Be+=5){let He=pt(_,Be+.4,xe+Re*.04,-4.7),ve=pt(_,Be+4.4,xe+Re*.04,-4.7),Ze=[He,ve,[ve[0],-2.1,ve[2]],[He[0],-2.1,He[2]]];It.quad(...Re>0?Ze:Ze.reverse(),[.86,.8,.62])}for(let Be=Math.ceil(K/24)*24;Be<Yt;Be+=24)T.box(Zt(_,Be,xe-Re*1.1,0),-.55,.55,et,-5.6,-.55,.55,v)}let pe=Math.round((Yt-K)/5*(e.saver?.5:1));for(let xe=0;xe<pe;xe++){let Re=K+Y()*(Yt-K),Be=Y()<.65?-7-Y()*1.8:8.2+Y()*5;cs(T,Zt(_,Re,Be,.82,Y()*6.28),Y)}}for(let[pe,xe]of[[vt,-1],[mt,1]])if(pe>=P&&pe<D){let Re=Zt(_,pe,2.35,0);for(let[Be,He]of[[-11.55,-4.2],[4.2,11.55]])T.box(Re,Be,He,-5.6,.82,-.12,.12,St);T.box(Re,-11.55,11.55,-5.6,-3.1,-.12,.12,St)}for(let[pe,xe]of[[-9.2,-1],[13.9,1]])for(let Re=0;Re<12;Re++){let Be=tt.s-10-Re*1.5;if(Be<P||Be>=D)continue;let He=Pt(-4.6,et,Re/12),ve=Zt(_,Be,pe+xe*1.5,0);T.box(ve,-1.3,1.3,He-.7,He,-.8,.8,Dt);for(let Ze of[-1.3,1.3])T.box(ve,Ze-.05,Ze+.05,He,He+1.1,-.8,.8,ge);Re%3===0&&T.box(ve,-1.5,1.5,He+2.6,He+2.75,-2.4,2.4,Wt)}}}c&&ci(_,P,D,T,It,qt,Qt,oe,Y,at,gt,Ot,Ge);for(let v of c?[]:oe){if(!h){let et=Math.max(v.s-x,P),ct=Math.min(v.s+x,D);if(ct>et){let ut=y("#c9c2b4"),Jt=y("#9d968a"),tt=y("#5b7f9d"),vt=y("#dfe6ea");for(let[K,Yt,St]of[[-9.8,-1.78,1],[6.48,14.2,0]]){jt(T,_,et,ct,[Yt,.82],[K,.82],ut),jt(T,_,et,ct,[Yt,-1],[Yt,.82],Jt),jt(T,_,et,ct,[K,.82],[K,-1],Jt);{let pe=St?Yt-.75:K+.6;jt(T,_,et,ct,[pe+.16,.835],[pe,.835],y("#f2c230"))}let Dt=St?K-.4:K+.75,ge=St?Yt-.75:Yt+.4,Wt=(Dt+ge)/2,dt=Math.max(et,v.s-95),Et=Math.min(ct,v.s+95);Et>dt&&(jt(T,_,dt,Et,[ge,4.75],[Wt,5.25],tt),jt(T,_,dt,Et,[Wt,5.25],[Dt,4.75],tt),jt(T,_,dt,Et,[Wt,5.13],[ge,4.63],vt),jt(T,_,dt,Et,[Dt,4.63],[Wt,5.13],vt),jt(T,_,dt,Et,[ge+.01,4.5],[ge+.01,4.78],vt),jt(T,_,dt,Et,[Dt-.01,4.78],[Dt-.01,4.5],vt));for(let pe=Math.ceil(et/15)*15;pe<ct;pe+=15)if(Math.abs(pe-v.s)<96){let xe=Zt(_,pe,Wt,.82);T.box(xe,-.14,.14,0,4.3,-.14,.14,vt),T.box(xe,-2.6,2.6,3.75,3.87,-.06,.06,vt),It.box(xe,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]),Qt.push(...pt(_,pe,Wt-1.3,4.3)),Math.round(pe/15)%2&&T.box(Zt(_,pe+6,Wt,.82),-.35,.35,.05,.5,-1.2,1.2,y("#3f6f8f"))}else if(!St||pe<v.s||pe>v.s+120){let xe=Zt(_,pe,(K+Yt)/2,.82);T.box(xe,-.07,.07,0,4.6,-.07,.07,Bn),It.box(xe,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]),Qt.push(...pt(_,pe,(K+Yt)/2,5.2))}}let mt=Math.round((ct-et)/5*(e.saver?.5:1));for(let K=0;K<mt;K++){let Yt=et+Y()*(ct-et),St=Y()<.72?-3.1-Y()*5:7.9+Y()*5;(St>0||Yt<v.s+84)&&cs(T,Zt(_,Yt,St<0?Math.min(St,-7.2):St,.82,Y()*6.28),Y)}}if(v.s>=P&&v.s<D){let ut=!!at.cty,Jt=Zt(_,v.s-18,-17.5,-.9),tt=y(ut?"#e9d9b8":"#f0e4c8"),vt=ut?11:6,mt=ut?34:20;T.box(Jt,-5.5,5.5,0,vt,-mt,mt,tt),T.gable(Jt,-6.4,6.4,vt,3,-mt-1,mt+1,y("#a6492f"),tt),T.box(Jt,5.5,6.6,vt*.45,vt*.45+.3,-mt,mt,y("#5b7f9d"));for(let K=-mt+2;K<mt-2;K+=4)for(let Yt=1.2;Yt<vt-1.5;Yt+=3.6)Zi(It,Jt,5.54,1,Yt,Yt+1.9,K,K+1.7,Y()<.8?1:.3)}}let j=(h?[[v.s-34,-8.7,1],[v.s-34,13.4,-1],[v.s+20,-8.7,1],[v.s+20,13.4,-1]]:[[v.s-88,-8.9,1],[v.s-88,13.4,-1],[v.s-20,13.4,-1],[v.s+46,-8.9,1],[v.s+46,13.4,-1],[v.s-122,-5.8,0],[v.s+126,-5.8,0]]).filter(et=>et[0]>=P&&et[0]<D);if(j.length){let et=Ot(Q_(v.en,v.mr)),ct=Ot(new rs({map:et,emissive:"#ffffff",emissiveMap:et,emissiveIntensity:0})),ut=Ot(new is(4.6,1.44));kt.push(ct);for(let[Jt,tt,vt]of j){let mt=Zt(_,Jt,tt,.82);for(let K of[0,Math.PI]){let Yt=new gn(ut,ct);Yt.rotation.y=vt*Math.PI/2-Math.atan2(mt.rz,mt.rx)+K,Yt.position.set(mt.x+Math.sin(Yt.rotation.y)*.02,2.95,mt.z+Math.cos(Yt.rotation.y)*.02),_.g.add(Yt)}for(let K of[-2.1,2.1])vt?T.box(mt,-.06,.06,0,2.8,K-.06,K+.06,Bn):T.box(mt,K-.06,K+.06,0,2.8,-.16,-.05,Bn)}}}let Pn=I(gt,"sea")>.1,Gs=(v,j,et)=>{if(Kt(v)>.02&&!(Math.abs(j)>40&&ne.some(ct=>ct[3]==="f"||ct[2]>20&&Math.abs(v-(ct[0]+ct[1])/2)>26))||me.some(ct=>Math.abs(ct-v)<9+et)||at.lag&&j<-32&&j>-190)return!1;if(c){let ct=Ie(v);return j>-43-et&&j<ct.XR+16+et&&oe.some(ut=>Math.abs(ut.s-v)<x+25)?!1:j<-16-et-(ct.ty==="city"&&et>3?16:0)||j>ct.XR+3+et+(ct.ty==="city"&&et>3?14:0)}return j>-34-et&&j<20+et&&oe.some(ct=>Math.abs(ct.s-v)<x+25)?!1:j<-33-et||j>14.5+et},Jn=(v,j)=>{for(let et=0;et<6;et++){let ct=P+Y()*zn,ut=Y(),Jt=c?Y()<.5?-(16.1+v+ut*ut*j):Ie(ct).XR+3.1+v+ut*ut*(Pn?16:j):Y()<.5?-(33.1+v+ut*ut*j):14.6+v+ut*ut*(Pn?16:j);if(Gs(ct,Jt,v))return[ct,Jt]}return null},Po=Math.round(I(gt,"tr")*g*(oe.length?.7:1));for(let v=0;v<Po;v++){let j=Jn(1.5,at.tr>100?330:260);if(j){let et=Q(...j);if(at.sn&&et>at.sn*.8)continue;b0(T,...pt(_,j[0],j[1],et-.15),at,Y()<at.palm,Y,Math.abs(j[1])>90)}}for(let v=0;v<26*g;v++){let j=Jn(0,50);j&&X_(T,...pt(_,j[0],j[1],Q(...j)-.1),at,Y)}for(let v=0;v<70*g;v++){let j=P+Y()*zn,et=c?Y()<.6?Ie(j).XL-1.6-(Ie(j).ty==="city"?3:0)-Y()*14:Ie(j).XR+1.6+(Ie(j).ty==="city"?3:0)+Y()*6:Y()<.75?-6.6-Y()*24:11.4+Y()*5;if(Kt(j)>.02||se(j,1)||me.some(mt=>Math.abs(mt-j)<5)||oe.some(mt=>Math.abs(mt.s-j)<x+25))continue;let[ct,ut,Jt]=pt(_,j,et,Q(j,et)-.05),tt=nt(y(nn(at.lf,Y)),1+Y()*.5),vt=.3+Y()*.5;for(let mt=0;mt<3;mt++){let K=Y()*6.28,Yt=Math.cos(K)*.35,St=Math.sin(K)*.35,Dt=[ct+Yt*1.4,ut+vt,Jt+St*1.4];T.tri([ct-St*.4,ut,Jt+Yt*.4],[ct+St*.4,ut,Jt-Yt*.4],Dt,tt,[0,1,0]),T.tri([ct+St*.4,ut,Jt-Yt*.4],[ct-St*.4,ut,Jt+Yt*.4],Dt,tt,[0,1,0])}}for(let v=0,j=at.hs*(.5+Y());v<j;v++){let et=Jn(6,120);et&&Z_(T,It,Zt(_,et[0],et[1],Q(...et),(Y()-.5)*.9+(Y()<.5?0:1.57)),Y)}let Qn={tearow:[8,70,1],teafac:[22,120,1],sholawood:[11,120,1],toda:[4,40,1],hutk:[6,90,1],flags:[9,50,1],terrace:[14,120,1],niger:[11,70,1],boulders:[12,130,1],mandapa:[10,90],monolith:[4,40,1],mangrove:[1.5,60,1],salt:[9,70],flamingo:[7,50],pylon:[6,120],buffalo:[1,28],paddy:[11,60],fort:[128,110,1],sheep:[8,60],cane:[9,55],mill:[30,110],banana:[5,40,1],bullock:[3,40],vine:[8,50],onionshed:[7,60],onionrow:[7,30],laterite:[4,40,1],cotton:[7,40],factory:[24,90],wtank:[8,80],fboat:[3,12],mangorow:[9,50],crates:[3,20],deepmala:[4,30],cave:[62,60,1],strawrow:[9,40],poly:[14,60],stall:[5,14],flowers:[11,60,1],wada:[17,50],buruj:[19,45],palace:[42,70],chhatri:[5,50],bamboo:[3,45,1],chital:[8,30],tigers:[2,14],safari:[3,16]},wi={lakepalace:[-105,-12],seafort:[300,90],trawler:[95,150],ghats:[-40,0]};for(let[v,j,et]of at.ex||[])for(let ct=0,ut=j>4&&Qn[v]?j*Math.max(.5,g):j,Jt=ut*(.4+1.2*Y())+Y()|0;ct<Jt;ct++){let tt=Qn[v],vt=v==="turbine",mt=wi[v];if(mt){if(v==="ghats"&&c)continue;let St=P+Y()*zn,Dt=(v==="trawler"&&at.est&&Y()<.5?-1:1)*mt[0]+(mt[1]?Y()*mt[1]*(v==="trawler"&&at.est?.5:1):0);if(Kt(St)>.02||se(St,40)||v==="ghats"&&oe.some(ge=>Math.abs(ge.s-St)<x+30))continue;xs[v](T,Zt(_,St,Dt,v==="ghats"?.2:-2.5-h,v==="ghats"||v==="lakepalace"?0:Y()*6),Y,et);continue}if(tt){let St=null;if(j_.has(v)&&at.lag){for(let Wt=0;Wt<6&&!St;Wt++){let dt=P+Y()*zn,Et=-(v==="mangrove"?31+Y()*9:v==="salt"?178+Y()*40:46+Y()*26);Kt(dt)<.02&&!se(dt,5)&&!oe.some(pe=>Math.abs(pe.s-dt)<x+25)&&!(c&&Et>-45)&&(St=[dt,Et])}if(!St&&v!=="mangrove")continue}if(St||(St=Jn(tt[0],tt[1])),!St)continue;let Dt=Q(...St);if(v==="fort"){if([-92,-46,46,92].some(dt=>Kt(St[0]+dt)>.02))continue;let Wt=Zt(_,St[0],St[1],Dt,0);Wt.gy=dt=>{let Et=0,pe=1e9;for(let Be=-60;Be<=60;Be+=5){let He=pt(_,St[0]+Be*2,St[1],0),ve=(He[0]-dt[0])**2+(He[2]-dt[2])**2;ve<pe&&(pe=ve,Et=St[0]+Be*2)}let xe=pt(_,Et,0,0),Re=pt(_,Et,1,0);return Q(Et,(dt[0]-xe[0])*(Re[0]-xe[0])+(dt[2]-xe[2])*(Re[2]-xe[2]))},xs.fort(T,Wt,Y,et);continue}if(!tt[2]&&Math.abs(Dt-Q(St[0],St[1]+4))>1.8)continue;let ge=v==="cane"||v==="tearow"||v==="niger"||v==="vine"||v==="cotton"||v==="onionrow"||v==="laterite"||v==="paddy"||v==="strawrow"||v==="poly";xs[v](T,Zt(_,St[0],St[1],v==="flamingo"&&at.lag?-1.8-h:Dt,ge?(Y()-.5)*.12:v==="cave"?St[1]>0?Math.PI:0:v==="fort"?Y()*.6:(Y()-.5)*.3+(Y()<.5?0:1.57)),Y,et);continue}let K=Jn(v==="rock"||v==="cow"||v==="camel"?1:v==="gopuram"||v==="dome"?14:vt?120:9,vt?240:v==="cow"?28:v==="rock"?70:60);if(!K)continue;let Yt=Q(...K);Math.abs(Yt-Q(K[0],K[1]+3))>2.4&&v!=="rock"||xs[v](T,Zt(_,K[0],K[1],Yt,vt?(Y()-.5)*.5:v==="cow"||v==="camel"||v==="rock"?Y()*6.28:Y()<.5?0:1.57),Y,et)}for(let v of Te)v[0]>=P&&v[0]<D&&xs[v[2]](T,Zt(_,v[0],v[1],Q(v[0],v[1])-1),Y);if(Y()<I(gt,"wf")&&!oe.length){let v=P+20+Y()*80;if(!Kt(v)&&!se(v,40)){let j=[200,170,145,120,100,86,74,62,52,42,34],et=Q(v,200),ct=1.6+Y()*1.6;for(let ut=0;ut<j.length-1;ut++){let Jt=Q(v,j[ut])+.5,tt=Q(v,j[ut+1])+.5;Jt-tt>Math.max(1.5,(j[ut]-j[ut+1])*.36)&&T.up(pt(_,v-ct,j[ut],Jt),pt(_,v+ct,j[ut],Jt),pt(_,v+ct*1.2,j[ut+1],tt),pt(_,v-ct*1.2,j[ut+1],tt),nt([.86,.93,.97],.9+Y()*.12))}}}for(let v=0;v<at.tw*(e.saver?.5:1);v++){let j=Jn(12,260);j&&J_(T,It,Zt(_,j[0],j[1],Q(...j),(Y()-.5)*.3),Y)}if(at.ct){let v=S0[at.ct],j=()=>v.f[0]+(Y()*(v.f[1]-v.f[0]+1)|0);for(let et of[1,0])for(let ct=c?1:0;ct<(e.saver||e.phone?2:3);ct++)for(let ut=P+Y()*8;ut<D-6;){let Jt=9+Y()*7,tt=ut+Jt/2;if(ut+=Jt+(Y()<.35?8+Y()*8:1.5),tt>D-3)break;let vt=9+Y()*4,mt=(h?[21,42,74]:[19,40,72])[ct]+Y()*5,K=c?Ie(tt):null,Yt=et?-(mt+17)-(c?14:0):c?K.XR+24+mt*.6+Y()*6:mt;if(Y()<.1||Kt(tt)>.02||se(tt,30)||me.some(ge=>Math.abs(ge-tt)<Jt/2+8)||(!ct||c)&&oe.some(ge=>Math.abs(ge.s-tt)<x+28))continue;let St=Yt+(et?-vt:vt),Dt=Math.min(Q(tt,Yt),Q(tt,St));Math.abs(Q(tt,Yt)-Q(tt,St))>5||w0(T,It,Zt(_,tt,Yt,Dt),et?-1:1,Jt,vt,Math.max(1,ct?j():Math.min(6,j())),v,Y,0)}if(v.lm&&Y()<.26){let et=Jn(v.lm==="gopuram"?10:36,60);(et&&Math.abs(et[1])>50||et&&v.lm==="gopuram")&&xs[v.lm](T,Zt(_,et[0],et[1],Q(...et),(Y()-.5)*.3),Y)}}if(at.cty&&!h&&!c&&!oe.length&&!te.some(v=>v[1]+80>P&&v[0]-80<D))for(let v of[-31,13.2]){let j=y("#b3a994");jt(T,_,P,D,[v+.12,-1],[v+.12,1.1],j,30),jt(T,_,P,D,[v-.12,1.1],[v-.12,-1],j,30),jt(T,_,P,D,[v+.12,1.1],[v-.12,1.1],nt(j,1.1),30)}_.T=_.T.map(([v,j])=>{if(!ae){let ct=new Ne;xs.rotor(ct),Ci.push(ae=ct.geo())}let et=new gn(ae,lt);return et.castShadow=!0,et.position.set(v.x,v.y+63,v.z),et.rotation.y=-Math.atan2(v.rz,v.rx),et.userData.a=j,_.g.add(et),et});{let v=new gn(Ot(T.geo()),lt);v.castShadow=v.receiveShadow=!0,_.g.add(v)}It.empty||_.g.add(new gn(Ot(It.geo()),_t));let ro=(v,j,et)=>{let ct=Ot(new Yn);ct.setAttribute("position",new hn(v,3)),_.g.add(new j(ct,et))};ro(qt,ea,yt),Qt.length&&!e.saver&&ro(Qt,na,Z),E.add(_.g),le.set(S,_)}function to(S){E.remove(S.g);for(let _ of S.own){_.dispose();let P=kt.indexOf(_);P>=0&&kt.splice(P,1)}le.delete(S.i)}function Cc(S,_){let P=Math.floor((S-U)/zn),D=Math.floor((S+L)/zn),T=Math.floor(S/zn);for(let It of[...le.values()])(It.i<P-1||It.i>D+1)&&to(It);for(let It=0,qt=0;It<=D-T&&qt<_;It++)for(let Qt of It?[T+It,T-It]:[T])Qt>=P&&Qt<=D&&!le.has(Qt)&&qt<_&&(Rc(Qt),qt++)}let Ye=n.rake||null,Fs=d?d.L:0,di=d?d.n:Ye?Ye.cars.length+1:16,nr=Ye&&Ye.goods?P0:Ni,ir=Ye&&Ye.goods?U_:Yi,ba=Ye&&Ye.goods?.64:Bu,sr=Ye&&Ye.dual?Ps*2+.02:Ps,rr=Ye&&Ye.dual,Ar=rr?7.03:5.53,_s=rr?8.2:7.1,rn=c?(ga[c.kind]||ga.ord).L:d?di*Fs+(di-1)*Yi:Ye?sr+ba-ir+(di-1)*(nr+ir)+(Ye.rear?Bu+Ps:0):di*as+(di-1)*wo,Ao=c?(ga[c.kind]||ga.ord).fl:Ye||d?Kr:1.1,Ic=n.livery&&n.livery.vb&&!Ye&&!d&&!c?2.2:c?.85:d?1.9:Ye?{hood:3.5,dual:2.25}[Ye.eng.k]||2.45:ui?gi+Vn*.2:1.7,_i=[],Ci=[],je=S=>(Ci.push(S),S),Sa=null,V=null,xt=[],ie=0,Lt=!e.saver,Bt=[],we=[],Ue=new Es({vertexColors:!0,roughness:.6,metalness:.2}),Ee=Ye||d||c?[1,1,1]:Yh(n.livery)(1-.285),Pe=Ee[0]*.3+Ee[1]*.59+Ee[2]*.11,ze=!(n.livery&&n.livery.vb)&&!Ye&&!d&&!c&&(l?!!l.text:n.livery.wy2==null&&1-n.livery.wy-n.livery.wh>.36),on=new Es({map:Ye?je(Ye.goods?(Sa=B_(Ye.cars)).t:W_(Ye.name)):ze?je(ny(Pe>.35?"#10204a":"#f6f8fb",l&&l.text)):null,transparent:!0,depthWrite:!1,roughness:.5});if(c)Us();else if(d)vn();else if(Ye)ke();else{let S=n.livery,_=S.vb&&(()=>{let at=e.saver||e.phone?2048:4096,oe=as/Vn*146,Ot=22,Ht=at/8,ee=fe=>{let be=je(ls(at,Ht,De=>{De.setTransform(at/oe,0,0,Ht/146,-(fe?Ot:0)*at/oe,-60*Ht/146);let Ge=fe?[Ot+(jr+1.5)/Vn*146,Ot+oe-1.8/Vn*146]:[1.8/Vn*146,oe-1.8/Vn*146];S.pt(De,S,fe,(fe?Ot:0)+oe,Ge,1.44/Vn*146,cn=>cn)}));return be.anisotropy=8,new Es({vertexColors:!0,map:be,roughness:.42,metalness:.08})},de=je(ls(1024,256,fe=>{fe.fillStyle=S.txt,fe.textAlign="center",fe.textBaseline="alphabetic",fe.font='700 128px "Nirmala UI","Noto Sans Devanagari",sans-serif',fe.fillText("\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924",256,140,500),fe.font=`600 54px ${Ma}`,fe.fillText("E X P R E S S",256,212,470),fe.fillStyle="#f4f1ec",fe.beginPath(),fe.arc(640,128,124,0,7),fe.fill(),fe.fillStyle="#26272b",fe.setTransform(7.3,0,0,7.3,640-372*7.3,128-122*7.3),fe.fill(new Path2D("M362 125q4-9 12-7l7-2 1 8-3 5h-14z")),fe.setTransform(1,0,0,1,0,0);for(let[be,De]of[["#c8372b",60],["#f5d58a",34]])fe.fillStyle=be,fe.beginPath(),fe.arc(896,192,De,0,7),fe.fill();fe.fillStyle="#0a0d10",fe.fillRect(768,0,256,64),fe.fillStyle="#ffb03a",fe.font=`700 50px ${Ma}`,fe.fillText("22225",896,50)}));return de.anisotropy=8,{a:ee(!0),c:ee(!1),s:new Es({map:de,transparent:!0,depthWrite:!1,roughness:.5,side:Gi,emissive:"#ffffff",emissiveMap:de,emissiveIntensity:.12})}})(),P=at=>{let oe=at.geo(),Ot=[];for(let Ht=0;Ht<at.p.length;Ht+=3)Ot.push(Je((at.p[Ht+2]+as/2)/as),Je((at.p[Ht+1]-gi)/Vn,.002,.998));return oe.setAttribute("uv",new hn(Ot,2)),je(oe)},D=at=>{let oe=new Yn,Ot=[],Ht=[],ee=[];for(let de of at)Ot.push(de[0],de[1],de[2]),Ht.push(de[3],de[4],de[5]),ee.push(de[6],de[7]);for(let[de,fe,be]of[["position",Ot,3],["normal",Ht,3],["uv",ee,2]])oe.setAttribute(de,new hn(fe,be));return je(oe)},T=(at,oe)=>{let Ot=(Ht,ee,de)=>Ht.empty?null:[je(Ht.geo()),ee,de];return{m:[oe?[P(at.body),oe,1]:Ot(at.body,ht,1),Ot(at.det,ht,0),Ot(at.gls,Rt,0),Ot(at.glow,bt,-1),at.stk.length?[D(at.stk),_.s,-1]:null,at.led.length?[je(Fu(at.led,.024)),ot,-1]:null,ze&&at.name.length?[je(Fu([1,-1].map(Ht=>[Ht,at.name[0][0],at.name[0][1],gi+.24*Vn,gi+.33*Vn]),.012)),on,-1]:null].filter(Boolean),r:je(at.doorR.geo()),l:je(at.doorL.geo()),h:at.lamp.empty?null:je(at.lamp.geo()),t:at.tail.empty?null:je(at.tail.geo()),bg:at.bg,dz:at.dz}},It=T(_0(n.livery,!0,Lt),_&&_.a),qt=T(_0(n.livery,!1,Lt),_&&_.c),Qt=je(Ou().geo()),Y=je(D_(Lt).geo()),gt=je(new is(3.2,as-2));gt.rotateX(-Math.PI/2);for(let at=0;at<di;at++){let oe=at===di-1,Ot=at===0||oe?It:qt,Ht=new ri,ee=new ri,de=(Ge,cn,kn)=>{let Cn=new gn(Ge,cn);return Cn.castShadow=kn>0,Cn.receiveShadow=kn>=0,ee.add(Cn),Cn};for(let Ge of Ot.m)de(...Ge);let fe=de(Ot.r,ht,1),be=de(Ot.l,ht,1);if(Ot.h&&de(Ot.h,at?Ut:wt,-1),Ot.t&&de(Ot.t,at?Ut:Tt,-1),(at===2||at===5)&&de(Qt,ht,1),oe&&(ee.rotation.y=Math.PI),Ht.add(ee),!oe){let Ge=new gn(Y,ht);Ge.castShadow=Ge.receiveShadow=!0,Ge.position.z=as/2+wo/2,Ht.add(Ge)}for(let Ge of[-3.5,3.5]){let cn=new gn(gt,rt);cn.position.set(Ge,-.12,0),Ht.add(cn)}E.add(Ht);let De={g:Ht,d:oe?fe:be,off:rn/2-as/2-at*(as+wo)};_i.push(De);for(let Ge of Ot.bg)Bt.push({c:De,z:oe?-Ge:Ge,ax:[-Ls,Ls],k:1});for(let Ge of Ot.dz)we.push(De.off-(oe?-Ge:Ge))}}function vn(){let S=d,_={},P=je(y0(Lt).geo()),D=je(Ou("#8a3a30").geo()),T=je(new is(3.2,Fs-2)),It=di-1;T.rotateX(-Math.PI/2);for(let qt=0;qt<di;qt++){let Qt=qt===0?-1:qt===It?1:0,Y=S.dz?!1:S.me?qt===1||di>3&&qt===di-2:qt%3===1,gt=Qt+"|"+(Y?1:0)+"|"+(Qt?0:qt%2),at=new ri,oe=(ee,de,fe)=>{let be=new gn(ee,de);return be.castShadow=fe>0,be.receiveShadow=fe>=0,at.add(be),be},Ot=_[gt]||(_[gt]=(()=>{let ee=G_(S,Qt,Lt,Y,qt+2),de=fe=>fe.empty?null:je(fe.geo());return{...ee,G:[[de(ee.body),ht,1],[de(ee.det),ht,0],[de(ee.gls),Rt,0],[de(ee.glow),bt,-1],[de(ee.lamp),Qt<0?wt:Tt,-1],[de(ee.tail),Qt>0?Ut:Tt,-1]].filter(fe=>fe[0]),A:de(ee.lA),B2:de(ee.lB)}})());for(let ee of Ot.G)oe(...ee);if(Ot.ledP){let ee=new Yn,de=[];for(let fe of[0,1,2,0,2,3])de.push(...Ot.ledP[fe]);ee.setAttribute("position",new hn(de,3)),ee.setAttribute("uv",new hn([0,0,1,0,1,1,0,0,1,1,0,1],2)),oe(je(ee),ot,-1)}Y&&oe(D,ht,1),qt<It&&(oe(P,ht,1).position.z=Fs/2+Yi/2);for(let ee of[-3.5,3.5])oe(T,rt,-1).position.set(ee,-.12,0);let Ht={g:at,off:rn/2-Fs/2-qt*(Fs+Yi),sl:Ot.A?[oe(Ot.A,ht,0),oe(Ot.B2,ht,0)]:null};E.add(at),_i.push(Ht);for(let ee of Ot.bg)Bt.push({c:Ht,z:ee,ax:[-Ls,Ls],k:1});for(let ee of Ot.DC)we.push(Ht.off-ee)}}function ke(){let S={},_=je(new is(3.2,Ni-2)),P=je(y0(Lt).geo()),D=(Qt,Y,gt,at)=>{let oe=new gn(Y,gt);return oe.castShadow=at>0,oe.receiveShadow=at>=0,Qt.add(oe),oe},T=(Qt,Y,gt)=>{for(let[at,oe,Ot]of gt)if(at&&!at.empty){let Ht=Y+gt.indexOf(gt.find(ee=>ee[0]===at));D(Qt,S[Ht]||(S[Ht]=je(at.geo())),oe,Ot)}};_.rotateX(-Math.PI/2);let It=V_(Ye.eng,Lt);for(let Qt of Ye.rear?[0,1]:rr?[0,2]:[0]){let Y=new ri,gt=Y;if(Qt===1&&(Y.rotation.y=Math.PI),T(gt,"e",[[It.body,ht,1],[It.det,ht,1],[It.gls,Rt,0],[It.lamp,Qt?Tt:wt,-1],[It.tail,Qt===1?Ut:Tt,-1],[It.lampB,Tt,-1]]),It.elec){let Ot=je(Ou("#b8362a",Ar).geo()),Ht=D(gt,Ot,ht,1);Ht.position.z=Ps/2-4.2;{let ee=new Ne,de=y("#b8362a"),fe=qi+$r;ee.box(ft,-.75,.75,fe-.05,fe+.2,-.9,.9,de);for(let be of[-.45,.45])ee.box(ft,be-.05,be+.05,fe+.24,fe+.32,-.8,.75,de),ee.box(ft,be-.03,be+.03,fe+.34,fe+.4,-.75,.4,de);for(let be of[-.15,.15])ee.box(ft,-.9,.9,fe+.42,fe+.48,be-.05,be+.05,de);D(gt,je(ee.geo()),ht,1).position.z=-Ps/2+4.2}}let at=new ri;at.add(Y),E.add(at);let oe={g:at,off:Qt===1?Ps/2-rn/2:rn/2-Ps/2-(Qt?Ps+.02:0),h:8};_i.push(oe);for(let Ot of It.bg)Bt.push({c:oe,z:Ot,ax:[-ya,0,ya],k:Hu/er,e:1})}if(Ye.goods){Ye.cars.forEach((Qt,Y)=>{let gt=O_(Qt,Lt,Y===Ye.cars.length-1),at=new ri,oe=k_(gt.mk,Sa.at);T(at,"w"+Y,[[gt.body,ht,1],[gt.det,ht,1],[gt.gls,Rt,0],[gt.glow,bt,-1],[gt.tail,Ut,-1]]),oe&&D(at,je(oe),on,-1);let Ot={g:at,off:rn/2-sr-ba-nr/2-Y*(nr+ir)};E.add(at),_i.push(Ot);for(let Ht of gt.bg)Bt.push({c:Ot,z:Ht,ax:[-qh,qh],k:1})});return}let qt={};Ye.cars.forEach((Qt,Y)=>{let gt=Y===Ye.cars.length-1,at=gt&&!Ye.rear,oe=Y%2,Ot=Qt.id+(at?"L":"")+(Qt.van?"":oe),Ht=qt[Ot]||(qt[Ot]=N_(Qt,Lt,at,Y+3)),ee=new ri;if(T(ee,"c"+Ot,[[Ht.body,ht,1],[Ht.det,ht,0],[Ht.gls,Rt,0],[Ht.glow,bt,-1],[Ht.tail,Ut,-1]]),Ht.name.length){let fe="n"+Ht.ny;D(ee,S[fe]||(S[fe]=je(Fu([1,-1].map(be=>[be,...Ht.name[0],...Ht.ny]),0,Xh+.02))),on,-1)}gt||(D(ee,P,ht,1).position.z=Ni/2+Yi/2);for(let fe of[-3.5,3.5])D(ee,_,rt,-1).position.set(fe,-.12,0);let de={g:ee,off:rn/2-Ps-Bu-Ni/2-Y*(Ni+Yi),leaf:[]};if(Ht.leaf){let fe="l"+Ot;S[fe]=S[fe]||je(Ht.leaf.geo());for(let be of Ht.DD){let De=D(ee,S[fe],ht,0);De.position.set(-Xh+.06,0,be-br),de.leaf.push(De)}}E.add(ee),_i.push(de);for(let fe of Ht.bg)Bt.push({c:de,z:fe,ax:[-Ls,Ls],k:1});for(let fe of Ht.DD)we.push(de.off-fe)})}let pn=new Js(je((Ye&&Ye.goods?F_:L_)(Lt).geo()),Ue,Math.max(1,Bt.filter(S=>!S.e).length)),Wn=Ye?new Js(je(H_(Lt).geo()),Ue,Ye.rear||rr?4:2):null,In=new Js(je(P_(Lt?28:14).geo()),Ue,Math.max(1,Bt.reduce((S,_)=>S+_.ax.length,0))),Qe=new En,Mn=new En,Oe=0;for(let S of[pn,In,Wn])S&&(S.frustumCulled=!1,S.receiveShadow=!0,E.add(S),Ci.push(S));c&&(pn.visible=In.visible=!1),Ci.push(Ue,on,Rt,ot,Tt,Ft,Vt);let Mi=()=>{let S=t&&(t.halt>=0||t.red||t.kmh<ji*3.6/(Mt/1e3)-4);Ft.color.set(S?"#ff2a20":"#7a1512")};function Rn(S){S>0&&S<20&&(Oe=(Oe+Math.min(S/er,.42))%6.2832);let _=0,P=0,D=0;if(V){ie+=Je(S,-.2,.2),xt.forEach((T,It)=>{let qt=T.c.g.rotation.y,Qt=Math.sin(qt),Y=Math.cos(qt),gt=T.c.g.position;Mn.makeRotationX(-(ie/T.r)%6.2832).scale({x:T.w,y:T.r*2,z:T.r*2}),Qe.makeRotationY(qt).setPosition(gt.x+Y*T.x+Qt*T.z,T.r,gt.z-Qt*T.x+Y*T.z).multiply(Mn),V.setMatrixAt(It,Qe)}),V.instanceMatrix.needsUpdate=!0;return}for(let T of Bt){let It=T.c.g.rotation.y,qt=Math.sin(It),Qt=Math.cos(It),Y=T.c.g.position;Qe.makeRotationY(It).setPosition(Y.x+qt*T.z,0,Y.z+Qt*T.z),T.e?Wn.setMatrixAt(D++,Qe):pn.setMatrixAt(P++,Qe),Mn.makeRotationX(-Oe),T.k!==1&&Mn.scale({x:1,y:T.k,z:T.k});for(let gt of T.ax){let at=T.z+gt;Qe.makeRotationY(It).setPosition(Y.x+qt*at,er*T.k,Y.z+Qt*at).multiply(Mn),In.setMatrixAt(_++,Qe)}}Wn&&(Wn.instanceMatrix.needsUpdate=!0),pn.instanceMatrix.needsUpdate=In.instanceMatrix.needsUpdate=!0}let ys=3.4,ii=[],Os=()=>Math.max(1,ii.length);{let S=Math.max(1,Math.ceil(we.length/(e.saver?14:34)));for(let _=0;_<we.length;_+=S)for(let P=0;P<7;P++)ii.push([_,P])}let Fi=S=>{let _=new Ne;return S(_),je(_.geo())},$i=[1,1,1],bn=new rs({vertexColors:!0}),Un=(S,_)=>{let P=new Js(S,bn,_);return P.frustumCulled=!1,P.castShadow=!e.saver,P.visible=!1,P.setColorAt(0,new $e),E.add(P),Ci.push(P),P},bi=Un(Fi(S=>{S.box(ft,-.2,.2,.8,1.4,-.12,.12,$i),S.box(ft,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5])}),Os()),Dn=Un(Fi(S=>{Zn(S,0,0,1.46,1.66,.105,8,$i),Zn(S,0,.02,1.6,1.73,.115,8,[.09,.07,.07])}),Os()),Xn=Un(Fi(S=>S.box(ft,-.075,.075,-.8,.02,-.085,.085,$i)),Os()*2),Ii=Un(Fi(S=>{S.box(ft,-.05,.05,-.56,0,-.06,.06,$i)}),Os()*2),Tr=Un(Fi(S=>{S.box(ft,-.17,.17,.1,.62,-.11,.11,$i),S.box(ft,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4])}),Os()),Xu=[bi,Dn,Xn,Ii,Tr];Ci.push(bn);let Er=c?.16:.82,li={i:-1,ti:-1e3,T:0},Hi=new En,Rr=new En().makeScale(0,0,0),Zh=-1;function U0(S){if(t.halt>=0||t.done){let Y=t.done?t.st.length-1:t.halt,gt=t.done?1e3:t.wait?t.wait*3600:60;li.i!==Y||!li.in?li={i:Y,ti:t.done?ji>1?0:1e3:gt-t.left*3600,T:gt,in:1}:li.ti=t.done?li.ti+S:gt-t.left*3600}else{li.in=0;let Y=-1,gt=520;H.forEach((at,oe)=>{let Ot=Math.abs(at.s-Fe);Ot<gt&&(!t.stops||t.stops[oe])&&(gt=Ot,Y=oe)}),Y!==li.i?li={i:Y,ti:Y>=0&&H[Y].s<Fe-2?1e3:-1e3,T:60}:li.ti>-999&&(li.ti+=S)}let _=ii.length>0&&li.i>=0&&Math.abs(H[li.i].s-Fe)<520&&mn!==3&&!(c&&_n(H[li.i])==="toll");for(let Y of Xu)Y.visible=_;if(!_)return;let P=li.i,D=H[P].s,T=li.ti,It=Zh!==P,qt=new $e,Qt=Y=>{let gt=y(Y);return qt.setRGB(gt[0],gt[1],gt[2])};ii.forEach(([Y,gt],at)=>{let oe=Qn=>Ke(P*131+Y*17+gt*5,Qn),Ot=P===0?0:1+Math.floor(Ke(P*7+Y,3)*3),Ht=P===H.length-1?0:1+Math.floor(Ke(P*5+Y,8)*4),ee=gt<3,de=ee?gt:gt-3,fe=Je((li.T-ys-4)/(1+Ot+Ht*1.1+1),.25,1),be=bo(D,we[Y]),De=Ke(P,Y)<.5?1:-1;if(It){bi.setColorAt(at,Qt(ei[oe(1)*ei.length|0])),Dn.setColorAt(at,Qt(Ui[oe(2)*Ui.length|0]));let Qn=Qt(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][oe(3)*4|0]);Xn.setColorAt(at*2,Qn),Xn.setColorAt(at*2+1,Qn);let wi=Qt(ei[oe(1)*ei.length|0]).multiplyScalar(.88);Ii.setColorAt(at*2,wi),Ii.setColorAt(at*2+1,wi),Tr.setColorAt(at,Qt(["#1f2a38","#7a2e2e","#2f5d50","#5b4a7a"][oe(4)*4|0]))}let Ge=Qn=>{if(ee){if(de>=Ot)return null;let ut=Qn-ys-.3-de*fe;if(ut<0)return null;let Jt=D-(c?14:18)+(oe(5)-.5)*9,tt=-3.7-oe(6)*.6,vt=1.15+oe(7)*.4;if(ut<1){let Wt=ut;return[be+(oe(8)-.5)*.3,Pt(-1,-2.7,Wt),Wt<.42?Ao:Er]}let mt=2.2/vt,K=ut-1;if(K<mt){let Wt=K/mt;return[Pt(be,be+Math.sign(Jt-be)*1.4,Wt),Pt(-2.7,tt,Wt),Er]}let Yt=be+Math.sign(Jt-be)*1.4,St=Math.abs(Jt-Yt),Dt=(K-mt)*vt;if(Dt<St)return[Yt+Math.sign(Jt-Yt)*Dt,tt,Er];let ge=Dt-St;return ge<5?[Jt,tt-ge,Er]:null}if(de>=Ht)return null;let wi=(Qn-ys-.3-(Ot+.4)*fe)/(1.1*fe),ro=wi<=0?0:Math.floor(wi)+xn(0,.5,wi%1),v=ut=>[be+De*(.75+ut*.68),-2.75-ut%2*.1,Er],j=de-Math.min(ro,de);if(wi>de){let ut=wi-de;if(ut>=1)return null;let Jt=v(0);return ut<.45?[Pt(Jt[0],be,ut/.45),Pt(Jt[1],-2.45,ut/.45),Er]:[be,Pt(-2.45,-.9,(ut-.45)/.55),ut>.62?Ao:Er]}let et=xn(-3,2.2,Qn),ct=v(j);return[Pt(be+(oe(9)-.5)*5,ct[0],et),Pt(-3.1-oe(10)*1.5,ct[1],et),Er]},cn=Ge(T);if(!cn||Math.abs(cn[0]-Fe)>420){for(let Qn of[bi,Dn,Tr])Qn.setMatrixAt(at,Rr);for(let Qn of[Xn,Ii])Qn.setMatrixAt(at*2,Rr),Qn.setMatrixAt(at*2+1,Rr);return}let kn=Ge(T+.12),Cn=fn(cn[0],cn[1],cn[2]+_i[0].g.position.y*0),Bn=kn&&fn(kn[0],kn[1],0),ti=Bn?Math.hypot(Bn.x-Cn.x,Bn.z-Cn.z)/.12:1,Pn=ti>.15,Gs=.9+oe(11)*.16,Jn=Bn&&Pn?Math.atan2(Bn.x-Cn.x,Bn.z-Cn.z):Math.PI/2+(T<-2?(oe(12)-.5)*2.4:0),Po=Pn?Math.sin(Qi*7.5+at)*.5:0;Qe.makeRotationY(Jn).scale({x:Gs,y:Gs,z:Gs}).setPosition(Cn.x,Cn.y,Cn.z),bi.setMatrixAt(at,Qe),Dn.setMatrixAt(at,Qe);for(let Qn of[0,1]){let wi=Qn?-1:1;Mn.makeRotationX(Po*wi).setPosition(wi*.1,.8,0),Hi.multiplyMatrices(Qe,Mn),Xn.setMatrixAt(at*2+Qn,Hi),Mn.makeRotationX(-Po*wi*.8).setPosition(wi*.255,1.37,0),Hi.multiplyMatrices(Qe,Mn),Ii.setMatrixAt(at*2+Qn,Hi)}oe(13)<.5?(Mn.makeTranslation(.36,0,Pn?-.25:0),Hi.multiplyMatrices(Qe,Mn),Tr.setMatrixAt(at,Hi)):Tr.setMatrixAt(at,Rr)}),Zh=P;for(let Y of Xu)Y.instanceMatrix.needsUpdate=!0,It&&(Y.instanceColor.needsUpdate=!0)}let Jh=c?e.saver?12:30:0,$h=c?e.saver?8:16:0,To=Math.max(1,Jh+$h),Pc=c?Un(bi.geometry,To):null,Lc=c?Un(Dn.geometry,To):null,Dc=c?Un(Xn.geometry,To*2):null,wa=c?Un(Ii.geometry,To*2):null,Aa=c?Un(Fi(S=>{S.box(ft,-.09,.09,-.02,.02,-.09,.09,[.95,.95,.92]),S.box(ft,-.06,.06,.02,.09,-.06,.06,[.85,.58,.2])}),To):null,jh=[Pc,Lc,Dc,wa,Aa],qu=!1,Yu=(S,_)=>!(Ie(S).ty!=="city"||se(S,10)||Kt(S)>.02);function F0(){let S=mn!==3||e.saver===!1;for(let Y of jh)Y.visible=S;if(!S)return;let _=new $e,P=Y=>{let gt=y(Y);return _.setRGB(gt[0],gt[1],gt[2])},D=["#2b3240","#3d3a36","#4a5568","#6a3a4a"],T=Y=>{for(let gt of[Pc,Lc,Aa])gt.setMatrixAt(Y,Rr);for(let gt of[Dc,wa])gt.setMatrixAt(Y*2,Rr),gt.setMatrixAt(Y*2+1,Rr)},It=(Y,gt,at,oe,Ot,Ht,ee)=>{let de=fn(gt,at,oe),fe=.9+Ke(Y,61)*.16,be=Ht>2,De=be?11:7.2,Ge=Ht?Math.sin(Qi*De+Y*1.7)*(be?.95:.5):0,cn=be?Math.abs(Math.sin(Qi*De+Y*1.7))*.09:0,kn=_a(gt);Qe.makeRotationY(Ot==null?0:Ot+Math.atan2(kn,-1)-Math.PI).scale({x:fe,y:fe,z:fe}).setPosition(de.x,de.y+cn,de.z),Pc.setMatrixAt(Y,Qe),Lc.setMatrixAt(Y,Qe);let Cn=ee?xn(-.2,.7,Math.sin(Qi*1.5+Y*2.3)):0;for(let Bn of[0,1]){let ti=Bn?-1:1;if(Mn.makeRotationX(Ge*ti).setPosition(ti*.1,.8,0),Hi.multiplyMatrices(Qe,Mn),Dc.setMatrixAt(Y*2+Bn,Hi),ee&&!Bn){let Pn=-.95-Cn*1.15;Mn.makeRotationX(Pn).scale({x:1,y:.72,z:1}).setPosition(.2,1.36,.03),Hi.multiplyMatrices(Qe,Mn),wa.setMatrixAt(Y*2,Hi),Mn.makeTranslation(.2,1.36-Math.cos(Pn)*.4+.03,.03-Math.sin(Pn)*.4),Hi.multiplyMatrices(Qe,Mn),Aa.setMatrixAt(Y,Hi)}else Mn.makeRotationX(be?-.9-Ge*ti*.8:ee?-.75:-Ge*ti*.8).setPosition(ti*.255,1.37,0),Hi.multiplyMatrices(Qe,Mn),wa.setMatrixAt(Y*2+Bn,Hi)}ee||Aa.setMatrixAt(Y,Rr)};if(!qu){qu=!0;for(let Y=0;Y<To;Y++){let gt=at=>Ke(Y*97+31,at);Pc.setColorAt(Y,P(ei[gt(1)*ei.length|0])),Lc.setColorAt(Y,P(Ui[gt(2)*Ui.length|0])),Aa.setColorAt(Y,_.setRGB(1,1,1));for(let at of[0,1])Dc.setColorAt(Y*2+at,P(D[gt(3)*4|0])),wa.setColorAt(Y*2+at,P(ei[gt(1)*ei.length|0]).multiplyScalar(.88))}for(let Y of jh)Y.instanceColor.needsUpdate=!0}let qt=210;for(let Y=0;Y<Jh;Y++){let gt=Ge=>Ke(Y*53+11,Ge),at=Y%6===5,oe=Y%6===2,Ot=gt(1)<.5?1:-1,Ht=at?2.7+gt(2)*.8:1.05+gt(2)*.5,ee=Fe-70+((gt(3)*qt+Ot*Ht*Qi-Fe)%qt+qt)%qt,de=gt(4)<.55;if(!Yu(ee)){T(Y);continue}let fe=Ie(ee),be=de?fe.XL-.5-gt(5)*.85:fe.XR+.5+gt(5)*.85,De=.17;if(de){let Ge=0;for(let cn of H)_n(cn)==="bus"&&(Ge=Math.max(Ge,xn(x+16,x,Math.abs(cn.s-ee))));Ge>0&&(be=Pt(be,-8.3,Ge),be<fe.XL-3&&(De=Ge>=1?.16:-.06))}It(Y,ee,be,De,Ot>0?0:Math.PI,Ht,oe)}let Qt=Math.round(Fe/Hh);for(let Y=0;Y<$h/4;Y++){let gt=Qt-1+Y,at=E0(gt),oe=(gt%4+4)%4;for(let Ot=0;Ot<4;Ot++){let Ht=Jh+(oe*4+Ot)%$h;if(!at||!Yu(at.s)||at.l&&H.some(De=>Math.abs(De.s-at.s)<x+16)||H.some(De=>_n(De)==="toll"&&Math.abs(De.s-at.s)<70)){T(Ht);continue}let ee=Ie(at.s),de=at.l?-1:1,fe=at.l?ee.XL:ee.XR,be=at.l?Math.PI/2:-Math.PI/2;Ot===0?It(Ht,at.s,fe+de*3.35,0,-be,0,1):It(Ht,at.s+(Ot-2)*.95,fe+de*(1.55+Ke(gt,Ot+50)*.25),.17,be+(Ot-2)*.45*de,0,1)}}for(let Y of jh)Y.instanceMatrix.needsUpdate=!0}let Nc=[],O0=7;if(c){let S=new rs({vertexColors:!0});Ci.push(S);let _={city:["auto","car","scoot","car","bus","van","scoot","car"],x:["car","truck","car","jeep","bus","truck","car","van"],v:["car","scoot","jeep","truck","auto","bus","scoot","van"]},P=e.saver?8:22,D=c.kind==="city"||c.kind==="ecity";for(let T=0;T<P+3;T++){let It=0,qt=()=>Ke(T*13+7+O0,++It),Qt=T>=P?_.x:D?_.city:T%3?_.x:_.v,Y=Qt[T%8],gt=new Ne,at=Ac(gt,{...ft},qt,Y),oe=new ri,Ot=new gn(je(gt.geo()),S),Ht=new Ne,ee=new Ne;Ot.castShadow=!0,oe.add(Ot);for(let be of at[1]?[at[1],-at[1]]:[0])Ht.box(ft,at[0],at[0]+.03,at[2],at[2]+.14,be-.12,be+.12,[1,1,1]);oe.add(new gn(je(Ht.geo()),wt)),E.add(oe);let de=T>=P,fe=de||T%5>2;Nc.push({m:oe,ty:Y,own:de?T-P+1:0,fw:fe,j:T%3+(T%7===3?1:0),v:(fe?1:-1)*((Y==="auto"||Y==="scoot"?9:Y==="truck"||Y==="bus"?13:18)+Ke(T,4)*5),q:Ke(T,9)*700,gap:0})}}else if(n.metro){let S=new rs({vertexColors:!0}),_=P=>{let D=0;return()=>Ke(P*13+7,++D)};Ci.push(S);for(let P=0;P<(e.saver?8:18);P++){let D=new Ne;A0(D,{...ft},_(P));let T=new gn(je(D.geo()),S),It=P%2===0;T.castShadow=!0,E.add(T),Nc.push({m:T,x:(It?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(P>>1)%3],v:(It?1:-1)*(8+Ke(P,4)*6),q:Ke(P,9)*640})}}function B0(S){let _=Eo&&t.jam,P=t.halt>=0||t.done||ji<1.5;for(let D of Nc){let T,It;if(D.own){if(_){D.m.visible=!1,D.gap=420,D.back=220;continue}D.own===3&&(D.back=Math.max(0,(D.back||0)-5*S));let Y=[0,62,128,-70][D.own]+18*Math.sin(Qi*.045+D.own*2);D.own<3?(D.gap=Je(D.gap+(P?10:-3)*S,0,420),T=rn/2+Y+D.gap):T=-rn/2+Y-(D.back||0),It=0;let gt=Ie(Fe+T);if(D.gap>300||D.own===3&&so()>.2||gt.A===So.kaccha){D.m.visible=!1;continue}}else{if(D.q+=D.v*S,T=((D.q-Fe)%700+700)%700-240,_&&(T>_.x*Mt-8&&T<eo+30||T<8-_.y*Mt&&T>-no-30||!D.fw&&Fe+T>_.a*Mt-40&&Fe+T<_.b*Mt+eo)?D.hid=1:Math.abs(T)>200&&(D.hid=0),D.hid){D.m.visible=!1;continue}let Y=Ie(Fe+T),gt=Y.A.n;if(/auto|scoot/.test(D.ty)&&!/city|state|pukka|single|semi|nh2|kaccha/.test(Y.ty)||D.fw&&(gt<2||Y.t>.2)||!D.fw&&D.j>=gt){D.m.visible=!1;continue}It=D.fw?Y.L+Y.w*(1.5+D.j%(gt-1)):Y.OL+Y.w*(gt-1-D.j+.5)}let qt=fn(Fe+T,It,0),Qt=fn(Fe+T+4,It,0);D.m.visible=!0,D.m.position.copy(qt),D.m.rotation.y=Math.atan2(-(Qt.z-qt.z),Qt.x-qt.x)+(D.fw?0:Math.PI)}}let or=[],eo=e.saver?95:190,no=e.saver?45:85,Kh=e.saver?14:28,Eo=null,Qh=null,tf=0,ef=0;if(c){let S=new rs({vertexColors:!0});Ci.push(S),["car","auto","scoot","bus","car","van","truck","jeep","car","auto","scoot","truck","bus","car","van","scoot","car","bus","jeep","truck"].forEach((_,P)=>{let D=0,T=new Ne,It=new Ne,qt=Ac(T,{...ft},()=>++D<4?(P*.381+D*.13+.07)%1:Ke(P*29+5,D),_);for(let at of qt[1]?[qt[1],-qt[1]]:[0])It.box(ft,qt[0],qt[0]+.03,qt[2],qt[2]+.14,at-.12,at+.12,[1,1,1]);let Qt=je(T.geo());Qt.computeBoundingBox();let Y=(at,oe)=>{let Ot=new Js(at,oe,Kh);return Ot.frustumCulled=!1,Ot.visible=!1,E.add(Ot),Ci.push(Ot),Ot},gt=Y(Qt,S);gt.castShadow=!e.saver,or.push({ty:_,m:gt,l:Y(je(It.geo()),wt),a:Qt.boundingBox.min.x,e:Qt.boundingBox.max.x})})}function k0(S){Qh=S,Eo=[],tf=ef=0;let _=0,P=/acx|nh8/.test(Ie(Fe).ty),D=or.map(()=>0),T=eo+no,It=()=>Ke(S*7+13,++_);for(let qt=0;qt<(e.saver?4:8);qt++){let Qt=qt%2===0,Y=qt>>1,gt=Qt&&Y===0;for(let at of gt?[1,-1]:[0]){let oe=gt?rn/2+3.2:0,Ot=gt?at>0?eo:no:T;for(let Ht=0;Ht<60;Ht++){let ee=-1;for(let be=0;be<12;be++){let De=It()*or.length|0,Ge=or[De];if(!(D[De]>=(/bus|truck/.test(Ge.ty)?Kh*.3:Kh)||P&&/auto|scoot/.test(Ge.ty)||gt&&at<0&&Ht===0&&/bus|truck/.test(Ge.ty))){ee=De;break}}if(ee<0)break;let de=or[ee],fe=de.e-de.a;if(oe+fe>Ot)break;D[ee]++,Eo.push({v:ee,fw:Qt,j:Y,own:gt?at:0,p:oe+fe/2,sh:(It()-.5)*.35,c:(de.a+de.e)/2}),oe+=fe+1.3+It()*1.9}}}}function z0(S){let _=t.jam;if(!(!!_&&t.halt<0&&!t.done)){if(Eo){Eo=null,Qh=null;for(let gt of or)gt.m.visible=gt.l.visible=!1}return}Qh!==_.id&&k0(_.id);let D=_.x*Mt,T=_.y*Mt,It=_.a*Mt,qt=_.b*Mt,Qt=eo+no,Y=or.map(()=>0);tf+=Math.sin(Qi*.17)*1.1*S,ef+=(ji+2.2+Math.sin(Qi*.4))*S;for(let gt of Eo){let at;if(gt.own)at=gt.own*(gt.p+.45*(1+Math.sin(Qi*.5-gt.p*.09)))+(gt.own>0?D:-T);else if(gt.fw){let Ge=((gt.p+tf*(gt.j&1?1:-1))%Qt+Qt)%Qt-no;at=Ge>=0?Ge+D:Ge-T}else if(at=((gt.p-ef)%Qt+Qt)%Qt-no,Fe+at<It-25||Fe+at>qt+eo*.8)continue;if(at>eo+25||at<-no-25)continue;let oe=Ie(Fe+at);if(gt.j>=oe.A.n||oe.t>.5)continue;let Ot=(gt.own?0:gt.fw?oe.L+oe.w*(gt.j+.5):oe.OL+oe.w*(oe.A.n-1-gt.j+.5))+gt.sh,Ht=gt.fw?1:-1,ee=fn(Fe+at,Ot,0),de=fn(Fe+at+4,Ot,0),fe=or[gt.v],be=Y[gt.v]++,De=Math.atan2(-(de.z-ee.z),de.x-ee.x)+(gt.fw?0:Math.PI);Qe.makeRotationY(De).setPosition(ee.x-Math.cos(De)*gt.c,ee.y,ee.z+Math.sin(De)*gt.c),fe.m.setMatrixAt(be,Qe),fe.l.setMatrixAt(be,Qe)}or.forEach((gt,at)=>{gt.m.count=gt.l.count=Y[at],gt.m.visible=gt.l.visible=Y[at]>0,gt.m.instanceMatrix.needsUpdate=gt.l.instanceMatrix.needsUpdate=!0})}let Cr=new ri,Ta=null,Zu=!1,nf=["#ff3b30","#2ee36a"].map(S=>je(new oi({color:S})));if(c){let S=new Ne,_=y("#39414b");for(let P of[-2.9])S.box(ft,P-.07,P+.07,-.3,5.6,-.07,.07,_),S.box(ft,P,.9,5.4,5.52,-.05,.05,_);for(let[P,D]of[[-2.9,3.1],[.6,5]])S.box(ft,P-.2,P+.2,D-.5,D+.55,-.14,.1,y("#15181c"));Cr.add(new gn(je(S.geo()),lt));for(let[P,D]of[[0,.28],[1,-.28]])for(let[T,It]of[[-2.9,3.1],[.6,5]]){let qt=new Ne;Zn(qt,0,0,0,.03,.13,14,[1,1,1],[1,1,1]);let Qt=je(qt.geo());Qt.rotateX(Math.PI/2);let Y=new gn(Qt,nf[P]);Y.position.set(T,It+D,.11),Y.userData.i=P,Cr.add(Y)}Cr.visible=!1,E.add(Cr)}function G0(){let S=!!t.red;if(S&&!Zu&&(Ta=bo(Fe,rn/2+Je(ji*1.9,5,34))),Zu=S,Cr.visible=Ta!=null&&Ta>Fe-120,!Cr.visible)return;let _=fn(Ta,0,0),P=fn(Ta+2,0,0);Cr.position.copy(_),Cr.rotation.y=Math.atan2(_.x-P.x,_.z-P.z),nf[0].color.set(S?"#ff3b30":"#3a1210"),nf[1].color.set(S?"#0d3318":"#2ee36a")}function V0(S){for(let _ of Nc){_.q+=_.v*S;let P=((_.q-Fe)%640+640)%640-260,D=fn(Fe+P,_.x,-.8-h),T=fn(Fe+P+4,_.x,0);_.m.position.copy(D),_.m.rotation.y=Math.atan2(-(T.z-D.z),T.x-D.x)+(_.v<0?Math.PI:0)}}let Bs=new gn(je(new is(c?4.5:9,c?4.5:9)),je(new oi({map:X,color:"#fff1cf",transparent:!0,opacity:0,blending:_r,depthWrite:!1})));E.add(Bs);let Fe=0,ji=0,Ro=0,mn=0,Ki=1,Ea=null,Si="auto",An=null,ar=0,Uc=0,sf=0,Fc=!1,Ju=0,Qi=0,Ra=0,Ca=0,$u=0,io=!0,ju=-1,Ku=0,Co=0,Qu=0,Oc=0,cr=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1}];cr.push({yaw:0,pit:0,d:0}),c||(cr[3].d=Math.max(170,rn*.5)),c&&(cr[0].d=rn*1.15+6,cr[3].d=95,cr[4].d=rn*1.1+5);let lr=cr.map(S=>({...S})),fn=(S,_,P)=>{let D=_a(S),T=Math.hypot(1,D);return new Gt(Mo(S)-Mo(Fe)+_/T,P,-(S-Fe)+_*D/T)},so=()=>{let S=1e9;for(let _ of H)(!c||_n(_)!=="toll")&&(S=Math.min(S,Math.abs(_.s-Fe)));return c?1-xn(45,130,S):1-xn(120,340,S)},H0=S=>{let _=1e9;for(let P of H)(!c||_n(P)==="bus")&&(_=Math.min(_,Math.abs(P.s-S)));return _<x-4?1:0},Ia=S=>{let _=se(S,12);return _?xn(-12,6,Math.min(S-_[0],_[1]-S)):0},rf=0,td=c?c.K.H+.3:rr?6.45:4.35,Ir=c||Ye&&Ye.goods?_i[0]:_i[Math.min(2,_i.length-1)],of=c?c.K.W:Ye&&Ye.goods?1.5:1.6,af=c?c.K.truck?c.K.ey:(c.K.wy[0]+c.K.wy[1])/2+.1:Ao+1.28,Bc=c?c.K.truck?-Ir.off*0-(c.K.tr?6.1:rn)/2+1.15:-rn*.12:Ye&&Ye.goods?-5:2.2,ks=0,ed=0,cf=new oi({vertexColors:!0,side:2,fog:!1}),kc=new oi({vertexColors:!0,side:2,transparent:!0,opacity:.1,blending:_r,depthWrite:!1,fog:!1}),lf=kc.clone(),hs=new ri,nd=[];Ci.push(cf,kc,lf);let id=1;{let S=c?c.K.bars:Ye&&!Ye.goods&&Ye.cars.some(qt=>/sl|gs|mail|icf/i.test(qt.id||"")),_=c?c.truck?"cab":S?"bus":/city/.test(c.kind)?"cbus":"coach":Ye?Ye.goods?"cab":S?"slp":"ac":n.unit?n.unit.kind==="metro"?"metro":"emu":"vb",P=my(_,of,af,c&&!c.K.truck?c.K.wy:null),D=je(P.b.geo()),T=P.g.empty?null:je(P.g.geo()),It=P.d.empty?null:je(P.d.geo());id=P.H;for(let qt of[1,-1]){let Qt=new ri;if(Qt.add(new gn(D,cf)),T){Qt.add(new gn(T,kc));let Y=new gn(It,lf);nd.push(Y),Qt.add(Y)}Qt.scale.x=qt,hs.add(Qt)}hs.visible=!1,E.add(hs)}let Pr=null;function W0(S){return(Pr===null||S-Pr>rn+30+ji*1.2||Pr-S>320)&&(Pr=S+Je(ji*4.5,12,150)),Pr}function X0(S){let _=q0(S);if(S===0||S===4){let P=_.p,D=Fe-P.z,T=P.x-fn(D,0,0).x,It=(1-xn(1.5,2.6,Math.abs(T)))*(1-xn(rn/2+.5,rn/2+4,Math.abs(D-Fe)));It>0&&P.y<td+.9&&(Ia(D)>.5?P.x+=(T<0?-1:1)*Math.max(0,2.4-Math.abs(T))*It:P.y=Pt(P.y,td+.9,It))}return _}function q0(S){let _=Y0(S===3&&rf?0:S),P=Fe-_.p.z,D=S===1||S===5||S===7||S===8?0:Ia(P);if(h&&(S===0||S===4&&lr[4].d<60)){let Qt=H.reduce((at,oe)=>Math.min(at,Math.abs(oe.s-P)),1e9),Y=1-xn(x+16,x+50,Qt),gt=fn(P,0,0);Y&&(_.p.x=Pt(_.p.x,gt.x+Je(_.p.x-gt.x,-7.6,12.2),Y),_.p.y=Pt(_.p.y,Je(_.p.y,2,4.3),Y))}if(!D)return _;let T=_.p,It=fn(P,0,0),qt=T.x-It.x;if(c&&S!==2){let Qt=Ie(P),Y=Qt.OL-Qt.OR>2?Qt.OR+.2:Qt.XR-.2;return T.x=Pt(T.x,It.x+Je(qt,Qt.XL+.2,Y),D),T.y=Pt(T.y,Je(T.y,.9,4.4),D),_}if(S===2){let Qt=fn(P-6,-2.55,2.7),Y=fn(P+30,-1.7,2.2);return T.lerp(Qt,D),_.t.lerp(Y,D),_.f=Pt(_.f,62,D),_}return T.x=Pt(T.x,It.x+Je(qt,-2.5,6.8),D),T.y=Pt(T.y,Je(T.y,.9,5.6),D),_}function Y0(S){let _=bo(Fe,rn/2),P=Ra<Ca,D=so(),T=lr[S];if(S===0&&D>0&&T.yaw===cr[0].yaw&&T.pit===cr[0].pit&&(T={yaw:Pt(T.yaw,c?2.72:2.86,D),pit:Pt(T.pit,c?.13:.05,D),d:Pt(T.d,c?rn*1.1+6:27,D)}),S===5){let Ot=Ir.g,Ht=Ot.rotation.y,ee=Math.cos(Ht),de=Math.sin(Ht),fe=(Ge,cn,kn)=>new Gt(Ot.position.x+ee*Ge+de*kn,cn,Ot.position.z-de*Ge+ee*kn),be=(P?.2:.38)+T.yaw*ks*-1,De=ks*(of-Math.min(P?.68:.95,of-.3));return{p:fe(De,af,Bc+.12),t:fe(De+ks*Math.cos(be)*20,af-1.1-T.pit*26,Bc+.12-Math.sin(be)*20),f:P?74:60}}if(S===6){let Ot=W0(_),Ht=H0(Ot),ee=c?Ht>.5?-2.75:Ie(Ot).XL-2.4:h?-6:Ht>.5?-3.6:-6.4,de=fn(Ot,ee,0);de.y=c?Ht>.5?1.75:Math.max(1.5,Q(Ot,ee)+1.6):h||Ht>.5?2.6:Math.max(1.5,Q(Ot,ee)+1.7);let fe=_-Ot,be=Pt(_,_-rn,xn(-30,rn+30,fe)),De=fn(be+T.yaw*-Math.max(8,Math.abs(be-Ot)),0,(c?1.3:1.9)-T.pit*14),Ge=Math.hypot(be-Ot,6);return{p:de,t:De,f:Je(2*Math.atan((c?5:7)*T.d/Ge)*57.3,20,P?80:66)}}if(S===7){if(c){let Ht=c.K;return{p:fn(Fe-rn*.1,-Ht.W-1.25,.62),t:fn(_-Ht.ax[0]+6+T.yaw*-9,-Ht.W+.5,.62-T.pit*9),f:P?74:60}}let Ot=Fe+Ir.off-(Ye&&!Ye.goods||d?11:8);return{p:fn(Ot,2.75,.72),t:fn(Ot+9+T.yaw*9,1.15,.55-T.pit*9),f:P?72:56}}if(S===8){let Ot=bo(Fe,-rn/2),Ht=fn(Ot+(c?.45:.2),c&&!c.K.tr?-.2:0,c?Math.max(1.3,c.K.ey):3.05),ee=fn(Ot-70,0,(c?c.K.ey-2.4:2.2)-T.pit*40),de=Math.atan2(ee.x-Ht.x,Ht.z-ee.z)+T.yaw;return{p:Ht,t:new Gt(Ht.x+Math.sin(de)*70,ee.y,Ht.z-Math.cos(de)*70),f:P?74:60}}if(c&&S===1){let Ot=fn(_-.45,.36,c.K.ey),Ht=fn(_+70,0,c.K.ey-2.4-T.pit*40),ee=Math.atan2(Ht.x-Ot.x,Ot.z-Ht.z)+T.yaw;return{p:Ot,t:new Gt(Ot.x+Math.sin(ee)*70,Ht.y,Ot.z-Math.cos(ee)*70),f:P?74:60}}if(c&&S===2){let Ot=Math.max(2.5,(rn*.55+4.5)*T.d),Ht=Pt(1.2,2.3,Je(T.d)),ee=fn(Fe,-Ot,Ht),de=fn(Fe+T.yaw*40,0,1.55-T.pit*14),fe=fn(_+3.4,-3.05,1.85),be=fn(_-5.5+T.yaw*12,-1.5,1.5-T.pit*8);return{p:ee.lerp(fe,D),t:de.lerp(be,D),f:Pt(P?72:56,P?76:64,D)}}if(S===1){let Ot=fn(_-.2,0,3.05),Ht=fn(_+70,0,2.2-T.pit*40),ee=Math.atan2(Ht.x-Ot.x,Ot.z-Ht.z)+T.yaw;return{p:Ot,t:new Gt(Ot.x+Math.sin(ee)*70,Ht.y,Ot.z-Math.cos(ee)*70),f:P?72:58}}if(S===2){let Ot=1-D,Ht=Je(T.d),ee=Fe+Pt(d?rn/2-Fs-Yi-3.4:Ye?rn/2-sr-ir-nr-ir-(Ye.goods?2.9:1.12*gs)-1.5:rn/2-53,Pt(d?rn/2-Fs*1.5-Yi-(d.me?2:0):Ye?rn/2-sr-ir*1.5-nr-1:rn/2-2*as-1.5*wo-1,rn*(P?.36:.28),Ot),xn(.25,.9,T.d));return{p:fn(ee+Pt(2,Pt(-2.5,4,Ot),Ht),-Math.max(3.4,Pt(6.3,17,Ot)*T.d),Pt(1.5,Pt(2.75,3.3,Ot),Ht)),t:fn(ee+Pt(2,Pt(1.2,P?1:8,Ot),Ht)+T.yaw*40,0,Pt(1.2,1.9,Ht)-T.pit*14),f:P?Pt(74,66,Ot):Pt(66,52,Ot)}}let It=S===4&&Ia(_-10);It>.01&&(T={...T,d:Pt(T.d,Math.min(T.d,26),It)});let qt=S===3?fn(Fe+rn*.18,0,0):c?fn(S===4?Fe:_-Math.min(13,rn*.5),0,S===4?1.7:1.3):S===4?fn(Pt(_-10,Fe,xn(60,230,T.d)),0,1.9):fn(_-13,0,2.4),Qt=Math.atan2(_a(_-13),1)+T.yaw+Math.PI,Y=T.d*(P?S===3?1.25:1.12:1),gt=Math.cos(T.pit),at=new Gt(qt.x+Math.sin(Qt)*gt*Y,qt.y+Math.sin(T.pit)*Y,qt.z-Math.cos(Qt)*gt*Y),oe=Fe-at.z;if(at.y=Math.max(at.y,(S!==3&&se(oe,0)?-9:Q(oe,at.x+Mo(Fe)-Mo(oe)))+1.6,D>.5&&S===4?2.6:.75),S===0){qt.y+=1.2;let Ot=c?4:7;qt.x-=Math.sin(Qt)*Ot*gt,qt.z+=Math.cos(Qt)*Ot*gt}return qt.y-=Y*(P?.12:.05),{p:at,t:qt,f:P?60:48}}let zs=new Gt,Kn=new $e,hf=new $e;function Z0(S){let _=t.T||{dl:1,gw:0,fr:.5},P=Si==="day"?1:Si==="night"?0:_.dl,D=Si==="auto"?_.gw*Math.min(1,_.dl*3+.25):0;if(An===null)An=P,ar=D;else{let Qt=e.reduced?1:1-Math.exp(-S*2.2);An+=(P-An)*Qt,ar+=(D-ar)*Qt}let T=1-An,It=(Si==="auto"?Je(_.fr,.04,.96):.36)*Math.PI;R.top.value.set("#050a1f").lerp(Kn.set("#2f7fd0"),An).lerp(Kn.set("#4a5f9c"),ar*.6),R.hor.value.set("#1b2a4a").lerp(Kn.set("#c6dff0"),An).lerp(Kn.set("#f3b184"),ar*.75),R.sunC.value.set("#fff0d0").lerp(Kn.set("#ff9a4a"),ar).multiplyScalar(An),R.nt.value=T,R.tm.value=Qi,R.sd.value.set(-Math.cos(It)*.9,Math.max(.06,Math.sin(It)*.95),.42).normalize(),E.fog.color.copy(R.hor.value),z.material.color.copy(R.hor.value).lerp(Kn.set("#050a1f").lerp(hf.set("#5f86a0"),An),.42);let qt=An>.5;$.color.set(qt?"#fff1da":"#9fb6ff").lerp(Kn.set("#ffb070"),ar*.7*An),$.intensity=qt?2.7*xn(.5,.9,An)+.05:.75*xn(.5,.1,An)+.05,$.target.position.copy(zs),$.position.copy(zs).addScaledVector(qt?R.sd.value:R.md.value,320),w.intensity=Pt(.55,1.55,An),w.color.set("#7f97d8").lerp(Kn.set("#dcecff"),An),w.groundColor.set("#1d2238").lerp(Kn.set("#8f8a68"),An);{let Qt=so();w.intensity+=Qt*(.35+.75*T),w.color.lerp(Kn.set("#ffe2b4"),Qt*T*.6),w.groundColor.lerp(Kn.set("#a89a80"),Qt*.5)}_t.color.setRGB(Pt(1,.13,An),Pt(1,.2,An),Pt(1,.36,An)),bt.color.setRGB(Pt(1,.03,An),Pt(1,.035,An),Pt(1,.045,An)),ht.envMapIntensity=Pt(.04,.42,An)*(1-ar*.35),Rt.envMapIntensity=Pt(.05,.95,An)*(1-ar*.3),ot.color.setScalar(Pt(1,.8,An)),rt.opacity=.13*T;for(let Qt of kt)Qt.emissiveIntensity=.55*T;yt.color.set("#59627a").lerp(Kn.set("#3a4048"),An),Z.opacity=.5*T,O.material.opacity=xn(.55,1,T),O.visible=T>.5,q.intensity=T*300,Bs.material.opacity=(.15+.75*T)*(ui?.5:1)}let si=0;function J0(S){let _=Ia(Fe-b.position.z);si=io?_:si+(_-si)*Math.min(1,S*5),C.material.color.copy(R.hor.value).lerp(Kn.set("#1d2740").lerp(hf.set("#ffffff"),An),.7),!(si<.01)&&($.intensity*=1-si,w.intensity=Pt(w.intensity,.85,si),w.color.lerp(Kn.set("#ffe6bf"),si),w.groundColor.lerp(Kn.set("#6a5c48"),si),E.fog.color.lerp(Kn.set("#1c1915"),si),bt.color.lerp(Kn.setRGB(1,1,1),si),ht.envMapIntensity*=1-si*.8,Rt.envMapIntensity*=1-si*.85,rt.opacity=Math.max(rt.opacity,.13*si),q.intensity=Math.max(q.intensity,240*si),Bs.material.opacity=Math.max(Bs.material.opacity,.7*si))}function sd(){Qu=zc?0:s(".r3-b").offsetHeight;let S=t,_=(Y,gt)=>{let at=s(Y);at.textContent!==gt&&(at.textContent=gt)},P=Y=>String(Y).padStart(2,"0"),D,T;if(S.done)D="Arrived",T=S.st[S.st.length-1][0];else if(S.halt>=0){let Y=Math.max(0,Math.round(S.left*3600));D="Stopped, leaves in "+(Y>=3600?Math.floor(Y/3600)+" h "+Math.floor(Y%3600/60)+" min":Math.floor(Y/60)+":"+P(Y%60)),T=S.st[S.halt][0]}else{let Y=Math.max(0,S.nx[2]-S.km);D=`Next stop in ${Y<10?Y.toFixed(1):Math.round(Y)} km`,T=S.nx[0]}{let Y=se(Fe+rn/2-20),gt=Fe+rn/2-20,at=te.find(Ot=>Ot[4]&&gt>Ot[0]&&gt<Ot[1]),oe=Ot=>Ot>=1?Ot.toFixed(1)+" km":Math.round(Ot*100)*10+" m";_("[data-rt]",Y?(Y[2]||"Tunnel")+", "+oe(Y[3]):at?at[4]:$t),_("[data-ld]",S.land||"")}_("[data-v]",String(Math.round(S.kmh))),_("[data-nl]",D),_("[data-nx]",T),_("[data-q]",(S.pct*100).toFixed(1)+"%");let It=S.info||{},qt=It.max||160,Qt=Je(S.kmh/qt);_("[data-a]",(It.done||Math.round(S.km))+" km done"),_("[data-b]",(It.left||Math.round(Math.max(0,S.tot-S.km)))+" km left"),ff(),_("[data-mx]","up to "+qt),s("[data-g]").setAttribute("stroke-dasharray",(Qt*100).toFixed(1)+" 100"),s("[data-h]").style.transform=`rotate(${(180*Qt-90).toFixed(1)}deg)`,_("[data-st]",It.status||""),_("[data-tr]",It.trip||""),_("[data-al]",It.all||""),s("[data-f]").style.width=(S.km/S.tot*100).toFixed(3)+"%"}let Pa=n.details!=null?n.details:i.clientWidth>900,zc=!1,rd=0,od=S=>{zc=S,i.classList.toggle("z",S);let _=s(".r3-h");clearTimeout(rd),_.classList.toggle("y",S),S&&(r.focus({preventScroll:!0}),rd=setTimeout(()=>_.classList.remove("y"),2200))},ad=()=>{s("[data-dt]").hidden=!Pa,s("[data-i]").setAttribute("aria-pressed",Pa)},My=()=>Si==="auto"?(t.T?t.T.dl:1)<.5:Si==="night",Lr="auto",Wi=0,vs=0,by=!1,$0=()=>Lr==="auto"?t.wx||"clear":Lr;function cd(){let S=s("[data-wx]"),_={auto:"Auto",clear:"Clear",rain:"Rain",fog:"Fog"}[Lr],P={auto:"clear",clear:"rain",rain:"fog",fog:"the ride's own weather"}[Lr];S.innerHTML=gy[Lr]+`<span>${_}</span>`,S.title=Lr==="auto"?"Weather of this ride today":"Weather: "+_.toLowerCase(),S.setAttribute("aria-label",`Weather: ${_.toLowerCase()}. Switch to ${P}`)}let j0=e.saver?450:e.phone?800:1500,Dr={cp:{value:new Gt},of:{value:new Gt},vl:{value:new Gt},op:{value:0},sd:{value:0},c:{value:new $e}},ld=new ss({uniforms:Dr,transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 cp,of,vl;uniform float sd;attribute float e;varying float a;void main(){vec3 bx=vec3(34.,20.,34.);vec3 p=mod(position*bx+of-cp,bx)-bx*.5;float d=length(p);a=(1.-e)*smoothstep(17.,9.,d)*smoothstep(.7,2.5,d);if(sd!=0.&&p.x*sd<1.1)a=0.;vec3 q=p+cp-vl*.045*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"uniform float op;uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*op);}"}),hd=(()=>{let S=new Yn,_=[],P=[];for(let T=0;T<j0;T++){let It=Ke(T,1),qt=Ke(T,2),Qt=Ke(T,3);_.push(It,qt,Qt,It,qt,Qt),P.push(0,1)}S.setAttribute("position",new hn(_,3)),S.setAttribute("e",new hn(P,1));let D=new ea(S,ld);return D.frustumCulled=!1,D.visible=!1,E.add(D),Ci.push(S,ld),D})();function K0(S){let _=io||e.reduced?1:Math.min(1,S*.9),P=$0();Wi+=((P==="rain"?1:0)-Wi)*_,vs+=((P==="fog"?1:0)-vs)*_;let D=Math.max(Wi*.8,vs*.9);if(E.fog.near=Pt(220,vs>Wi?14:70,Math.max(Wi,vs)),E.fog.far=Pt(e.saver?680:1080,vs>Wi?230:560,Math.max(Wi,vs)),lt.color.setScalar(1-.2*Wi),D<.01)return;Kn.set("#1a2233").lerp(hf.set(vs>Wi?"#cfd6da":"#9aa7b0"),An),R.hor.value.lerp(Kn,D),R.top.value.lerp(Kn.multiplyScalar(vs>Wi?.97:.8),D),R.sunC.value.multiplyScalar(1-D),E.fog.color.copy(R.hor.value),z.material.color.lerp(R.hor.value,vs>Wi?.96*D:.75*D),$.intensity*=1-.85*D,w.intensity*=1-.08*D,w.color.lerp(Kn.set("#c4ccd4").multiplyScalar(Pt(.6,1,An)),D*.6),O.material.opacity*=1-D,Rt.envMapIntensity*=1-.5*D;let T=.35*D*An;bt.color.lerp(Kn.setRGB(1,1,1),T),Bs.material.opacity=Math.max(Bs.material.opacity,.55*D)}function Q0(){let S=Wi*(1-si)*(1-Ia(Fe-b.position.z));if(hd.visible=S>.02,!hd.visible)return;let _=Dr.vl.value.set(1.2,-11,Je(ji,0,16)),P=Math.min(.1,fd);Dr.of.value.addScaledVector(_,P);let D=Dr.of.value;D.set(D.x%34,D.y%20,D.z%34),Dr.cp.value.copy(b.position),Dr.op.value=.62*S,Dr.sd.value=mn===5?ks:0,Dr.c.value.set("#7f8ca0").lerp(Kn.set("#e6eef4"),An)}let fd=0;function ff(){let S=s("[data-dn]"),_=new Date,P=String(_.getHours()).padStart(2,"0")+":"+String(_.getMinutes()).padStart(2,"0"),D=Si+P;S.dataset.k!==D&&(S.dataset.k=D,S.innerHTML=(Si==="auto"?xy:Si==="day"?_y:yy)+`<span>${Si==="auto"?"Live "+P:Si==="day"?"Day":"Night"}</span>`,S.title=Si==="auto"?"Light follows the real time of day":Si==="day"?"Always day":"Always night",S.setAttribute("aria-label",Si==="auto"?`Light: live time, ${P}. Switch to day`:Si==="day"?"Light: day. Switch to night":"Light: night. Switch to live time"))}let ud=null,dd=()=>ud||(ud=_i.reduce((S,_)=>_.off<S.off?_:S,_i[0]));function pd(S){if(Co=3,L=S===8?F+60:A+(rn>300?120:0),U=S===8?A+(rn>300?120:0):F,S===5&&(mn===5||!ks)&&(ks=ks?-ks:I(J(Fe),"sea")>.4&&!(h&&!c)?1:-1),S===6&&(Pr=null),S===mn){Object.assign(lr[S],cr[S]);return}Ea={p:b.position.clone(),t:zs.clone(),f:b.fov},Ki=e.reduced?1:0,mn=S,S>4&&Ki<1&&S!==6&&(Ki=1),S===4&&so()>.5&&(lr[4].yaw=2.86,lr[4].pit=.06),i.querySelectorAll("[data-c]").forEach(_=>_.setAttribute("aria-pressed",+_.dataset.c===S))}function tm(){let S=i.clientWidth,_=i.clientHeight,P=e.dpr();!S||!_||S===Ra&&_===Ca&&P===$u||(Ra=S,Ca=_,$u=P,o.setPixelRatio(P),o.setSize(S,_,!1),b.aspect=S/_)}function md(S){if(Fc)return;sf=requestAnimationFrame(md);let _=e.fps();if(!_||S-Uc<1e3/_-3)return;let P=Uc?Math.min(.5,(S-Uc)/1e3):0,D=Math.min(.1,P);Uc=S,Qi+=D;let T=n.get();if(!T){n.close();return}t=T,t.key!==Nt&&(ye(),io=!0);let It=t.km*Mt;if(ji+=(t.kmh/3.6*(Mt/1e3)-ji)*Math.min(1,D*4),io||Math.abs(It-Fe)>400){if(io)for(let Ht of[...le.values()])to(Ht);Fe=It,Cc(Fe,99),s(".r3-l").classList.add("x"),io=!1}else t.halt>=0||t.done?Fe+=(It-Fe)*Math.min(1,D*3):(Fe+=ji*D,Fe+=(It-Fe)*Math.min(1,D*1.5));Cc(Fe,1),tm();for(let Ht of le.values())Ht.g.position.set(Ht.cx-Mo(Fe),0,Fe-Ht.s0);Ro+=((t.halt>=0?t.doors:t.done&&li.in&&li.ti>2&&li.ti<60?1:0)-Ro)*Math.min(1,D*6);for(let Ht of _i){let ee=bo(Fe,Ht.off),de=Ht.h||8,fe=fn(ee+de,0,0),be=fn(ee-de,0,0);if(Ht.g.position.set((fe.x+be.x)/2,ji>1?Math.sin(Qi*6+Ht.off)*.012:0,(fe.z+be.z)/2),Ht.g.rotation.y=Math.atan2(be.x-fe.x,be.z-fe.z),Ht.sl)Ht.sl[0].position.z=-Ro*d.DH*.94,Ht.sl[1].position.z=Ro*d.DH*.94;else if(Ht.d)Ht.d.position.z=Ro*1.24;else if(Ht.leaf)for(let De of Ht.leaf)De.rotation.y=Ro*1.45*(De.userData.k||1)}Rn(Fe-Ku),Ku=Fe;for(let Ht of le.values())for(let ee of Ht.T)ee.rotation.z=ee.userData.a+Qi*.2094;if(U0(P),n.metro&&V0(P),c&&(F0(),z0(P),B0(P),G0(),Mi()),mn===4&&(Co+=P,!e.reduced&&!Nr.size&&Co>(so()>.5?15:3))){let Ht=lr[4],ee=so(),de=Math.min(1,P*1.2)*ee;Ht.yaw+=P*.16*xn(3,5,Co)*(1-ee)+(Math.round((Ht.yaw-2.86)/6.2832)*6.2832+2.86-Ht.yaw)*de,Ht.pit+=(.06-Ht.pit)*de}{let Ht=se(Fe+rn/2,0),ee=mn===3&&Ht&&Fe-rn/2>Ht[0]+10&&Fe+rn/2<Ht[1]-70?1:0;ee!==rf&&(rf=ee,Ki=1)}let qt=X0(mn);if(Ki<1&&Ea){Ki=Math.min(1,Ki+P/1.3);let Ht=Ki*Ki*(3-2*Ki);b.position.lerpVectors(Ea.p,qt.p,Ht),zs.lerpVectors(Ea.t,qt.t,Ht),b.fov=Pt(Ea.f,qt.f,Ht)}else b.position.copy(qt.p),zs.copy(qt.t),b.fov=qt.f;Oc+=((mn===2?so()*xn(.25,.9,lr[2].d)*Qu:0)-Oc)*(io||e.reduced?1:Math.min(1,P*3)),b.lookAt(zs),Oc>1?b.setViewOffset(Ra,Ca,0,Oc,Ra,Ca):(b.clearViewOffset(),b.updateProjectionMatrix()),W.position.set(b.position.x,0,b.position.z),O.position.copy(W.position),z.position.copy(W.position);let Qt=J(Fe),Y=(Qt[0].sn?1-Qt[2]:0)+(Qt[1].sn?Qt[2]:0);C.visible=Y>.4,C.position.copy(b.position).setY(0);let gt=30+I(Qt,"far")*1.5;if(z.scale.y=z.scale.y<5?gt:z.scale.y+(gt-z.scale.y)*Math.min(1,D*.4),C.scale.y=z.scale.y,Z0(P),fd=P,K0(P),J0(P),$.castShadow&&ju!==mn){ju=mn;let Ht=$.shadow.camera,ee=mn===3?210:75;Ht.up.set(0,0,1),Ht.left=-ee,Ht.right=ee,Ht.bottom=-Math.max(ee,210),Ht.top=Math.max(ee,210),Ht.updateProjectionMatrix()}let at=bo(Fe,rn/2),oe=fn(at+.1,0,Ic),Ot=fn(at+60,0,-1);q.position.copy(oe),q.target.position.copy(Ot),Bs.position.copy(oe),Bs.lookAt(b.position),Bs.visible=mn!==1&&b.position.clone().sub(oe).dot(Ot.sub(oe))>0,_i[0].g.visible=mn!==1||Ki<.85;{let Ht=dd();Ht!==_i[0]?Ht.g.visible=mn!==8||Ki<.85:mn===8&&(Ht.g.visible=Ki<.85)}if(mn===8){let Ht=bo(Fe,-rn/2);q.position.copy(fn(Ht-.2,0,3)),q.target.position.copy(fn(Ht-60,0,-.5)),q.intensity*=.45}if((Ir!==_i[0]&&Ir!==dd()||mn===5)&&(Ir.g.visible=mn!==5),hs.visible=mn===5,mn===5){hs.position.copy(Ir.g.position),hs.rotation.y=Ir.g.rotation.y,hs.position.x+=Math.sin(hs.rotation.y)*Bc,hs.position.z+=Math.cos(hs.rotation.y)*Bc,hs.children[0].visible=ks>0,hs.children[1].visible=ks<0;let Ht=Pt(.42,.86,An)*(1-.3*si);cf.color.setRGB(Ht,Ht*Pt(.92,.98,An),Ht*Pt(.78,.94,An)),kc.opacity=.025+.04*An*(1-si);let ee=Wi*(1-si);for(let de of nd)de.visible=ee>.02,de.position.y=-((ed=(ed+.0016*(1+ji*.04))%1)*id);lf.opacity=.5*ee}(mn===5||mn===1||mn===8)&&(Bs.visible=!1),Q0(),M(),o.render(E,b),S-Ju>120&&(Ju=S,sd(),n.cam&&n.cam({mode:mn,deep:si,rain:Wi*(1-si),fog:vs,away:mn===6&&Pr!=null?Math.max(0,Math.abs(Fe-Pr)-rn/2):0}))}let Nr=new Map,La=0,Io=null,em=()=>mn===0||mn===3||mn===4,gd=(S,_)=>{let P=lr[mn];Co=0,em()?(P.yaw+=S,P.pit=Je(P.pit+_,mn===3?.2:mn===4?-.04:.03,1.5)):mn===5?(P.yaw=Je(P.yaw-S*.5,-1.1,1.1),P.pit=Je(P.pit-_*.4,-.3,.3)):(P.yaw=Je(P.yaw-S*.5,-.9,.9),P.pit=Je(P.pit-_*.4,-.16,.14))},uf=S=>{let _=lr[mn];Co=0,mn===0?_.d=Je(_.d*S,9,90):mn===4?_.d=Je(_.d*S,6.5,260):mn===6?_.d=Je(_.d*S,.5,2):mn===2?_.d=Je(_.d*S,.24,1.8):mn===3&&(_.d=Je(_.d*S,c?35:70,Math.max(330,rn*1.1)))};r.addEventListener("pointerdown",S=>{try{r.setPointerCapture(S.pointerId)}catch{}Nr.set(S.pointerId,[S.clientX,S.clientY]),La=0,Io=Nr.size===1&&S.button===0?[S.clientX,S.clientY,S.timeStamp]:null}),r.addEventListener("pointermove",S=>{let _=Nr.get(S.pointerId);if(!_)return;let P=S.clientX-_[0],D=S.clientY-_[1];if(Nr.set(S.pointerId,[S.clientX,S.clientY]),Nr.size===2){let[T,It]=[...Nr.values()],qt=Math.hypot(T[0]-It[0],T[1]-It[1]);La&&uf(La/qt),La=qt}else gd(P*.006,D*.005)});let xd=S=>{Nr.delete(S.pointerId),La=0};r.addEventListener("pointerup",S=>{xd(S),Io&&S.timeStamp-Io[2]<350&&Math.hypot(S.clientX-Io[0],S.clientY-Io[1])<8&&od(!zc),Io=null}),r.addEventListener("pointercancel",xd),r.addEventListener("wheel",S=>{S.preventDefault(),uf(Math.exp(S.deltaY*.001))},{passive:!1}),i.addEventListener("click",S=>{let _=S.target.closest("button");_&&(_.dataset.c!=null?pd(+_.dataset.c):_.hasAttribute("data-tt")?n.timetable():_.hasAttribute("data-i")?(Pa=!Pa,ad(),n.onDetails&&n.onDetails(Pa)):_.hasAttribute("data-x")?n.close():_.hasAttribute("data-wx")?(Lr={auto:"clear",clear:"rain",rain:"fog",fog:"auto"}[Lr],cd()):_.hasAttribute("data-dn")&&(Si={auto:"day",day:"night",night:"auto"}[Si],ff()))});function _d(S){if(document.querySelector("dialog[open]"))return;let _=document.activeElement,P={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[S.key];if(zc&&(S.key==="Escape"||S.key==="Tab"))S.preventDefault(),od(!1);else if(S.key==="Escape")S.preventDefault(),n.close();else if(/^[1-9]$/.test(S.key))pd(R0[+S.key-1][0]);else if(P&&_===r)S.preventDefault(),gd(...P);else if(_===r&&/^[+=-]$/.test(S.key))uf(S.key==="-"?1.1:.9);else if(S.key==="Tab"){let D=[...i.querySelectorAll("button,canvas")],T=D.indexOf(_);S.preventDefault(),D[(T+(S.shiftKey?D.length-1:1)+D.length)%D.length].focus()}S.stopImmediatePropagation()}addEventListener("keydown",_d,!0),r.addEventListener("webglcontextlost",S=>{S.preventDefault(),Fc||n.close("lost")}),ad(),ff(),ye(),cd(),sd(),s("[data-x]").focus({preventScroll:!0});let nm=setTimeout(()=>{sf=requestAnimationFrame(md)},60);return{el:i,close(){if(!Fc){Fc=!0,clearTimeout(nm),cancelAnimationFrame(sf),removeEventListener("keydown",_d,!0);for(let S of[...le.values()])to(S);for(let S of Ci)S.dispose();for(let S of[W,O,z,C])S.geometry.dispose(),S.material.dispose();for(let S of[it,lt,_t,st,yt,ht,bt,Z,rt,wt,Ut,G,X])S.dispose();$.shadow.dispose(),B&&B.shadow.dispose(),o.dispose(),o.forceContextLoss(),i.remove()}},info:()=>({calls:o.info.render.calls,tris:o.info.render.triangles,chunks:le.size,geo:o.info.memory.geometries,tex:o.info.memory.textures})}}export{K3 as open};
