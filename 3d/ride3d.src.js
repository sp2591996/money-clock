/* Money Quest: "Ride in 3D" (v57, v58, Vande Bharat only).
   Source of ../ride3d.js. Build: node tools/build-3d.js (see HANDOFF.md, "3D ride view").
   Everything here is drawn from code: no model files, no textures from elsewhere.

   Units are metres. Track space: s = metres along the route, x = metres right of our track, y = metres above the rail top.
   The train always sits at the world origin; the land moves past it in 120 m chunks. Forward is -z. */
import {Scene,PerspectiveCamera,WebGLRenderer,Group,Mesh,LineSegments,Points,BufferGeometry,Float32BufferAttribute,PlaneGeometry,SphereGeometry,
  MeshLambertMaterial,MeshStandardMaterial,MeshBasicMaterial,LineBasicMaterial,PointsMaterial,ShaderMaterial,DirectionalLight,HemisphereLight,SpotLight,
  CanvasTexture,Color,Vector3,Fog,SRGBColorSpace,RepeatWrapping,BackSide,DoubleSide,AdditiveBlending,PCFShadowMap,InstancedMesh,Matrix4,EquirectangularReflectionMapping} from 'three';

/* ---------- small maths ---------- */
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t);};
const hash=(a,b=0)=>{let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296;};
const rng=seed=>{let a=seed|0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);
  return lerp(lerp(hash(i,j),hash(i+1,j),a),lerp(hash(i,j+1),hash(i+1,j+1),a),b);};
const fbm=(x,y)=>noise(x,y)*.6+noise(x*2.3+7,y*2.3+3)*.28+noise(x*5.1,y*5.1+9)*.12;

/* ---------- the line of the track: gentle curves ---------- */
const Cx=s=>120*Math.sin(s/1150)+42*Math.sin(s/340+1),Cd=s=>120/1150*Math.cos(s/1150)+42/340*Math.cos(s/340+1);

/* ---------- geometry builder: triangles with a colour per face ---------- */
const CC=new Map(),col=h=>{let c=CC.get(h);if(!c){const k=new Color(h);c=[k.r,k.g,k.b];CC.set(h,c);}return c;};
const shade=(c,f)=>[c[0]*f,c[1]*f,c[2]*f],mix3=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
/* frame {x,y,z, rx,rz: right vector}; local z is backwards */
const at=(o,x,y,z)=>[o.x+o.rx*x-o.rz*z,o.y+y,o.z+o.rz*x+o.rx*z];
const ID={x:0,y:0,z:0,rx:1,rz:0};
class B{
  constructor(){this.p=[];this.n=[];this.c=[];}
  tri(a,b,c,k,n){
    if(!n){const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=Math.hypot(x,y,z)||1;n=[x/l,y/l,z/l];}
    this.p.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);
    for(let i=0;i<3;i++){this.n.push(n[0],n[1],n[2]);this.c.push(k[0],k[1],k[2]);}}
  quad(a,b,c,d,k,n){this.tri(a,b,c,k,n);this.tri(a,c,d,k,n);}
  /* smooth quad: its own normal at each corner */
  squad(a,b,c,d,na,nb,nc,nd,k){const P=[a,b,c,a,c,d],N=[na,nb,nc,na,nc,nd];for(let i=0;i<6;i++){this.p.push(...P[i]);this.n.push(...N[i]);this.c.push(...k);}}
  /* flat-ish quad that must face up, whatever the corner order */
  up(a,b,c,d,k){const y=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);if(y<0)this.quad(d,c,b,a,k);else this.quad(a,b,c,d,k);}
  box(o,x0,x1,y0,y1,z0,z1,k,kt){const V=(x,y,z)=>at(o,x,y,z),a=V(x0,y0,z1),b=V(x1,y0,z1),c=V(x1,y1,z1),d=V(x0,y1,z1),e=V(x0,y0,z0),f=V(x1,y0,z0),g=V(x1,y1,z0),h=V(x0,y1,z0);
    this.quad(a,b,c,d,k);this.quad(f,e,h,g,k);this.quad(b,f,g,c,k);this.quad(e,a,d,h,k);this.quad(d,c,g,h,kt||k);}
  gable(o,x0,x1,y,h,z0,z1,k,ke){const V=(x,yy,z)=>at(o,x,yy,z),m=(x0+x1)/2,a=V(x0,y,z1),b=V(x1,y,z1),t=V(m,y+h,z1),e=V(x0,y,z0),f=V(x1,y,z0),u=V(m,y+h,z0);
    this.quad(b,f,u,t,k);this.quad(e,a,t,u,k);this.tri(a,b,t,ke);this.tri(f,e,u,ke);}
  geo(){const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(this.p,3));g.setAttribute('normal',new Float32BufferAttribute(this.n,3));g.setAttribute('color',new Float32BufferAttribute(this.c,3));return g;}
  get empty(){return !this.p.length;}
}

/* ---------- land: one entry per region the app knows ----------
   r: rise on the right, l: rise on the left (minus = valley), far: far ridges, sea: water on the right,
   tr: trees per chunk, palm: share of palms, hs: houses, tw: tower blocks, fld: share of field patches, g: ground, lf: leaves */
const RG={
  city:  {r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:['#7f8a64','#8a8871','#767f5e','#94907c'],lf:['#4f7d3a','#3f6d35','#5f8a44']},
  plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:['#86a24c','#a7ad55','#6f9443','#c2b066','#7c9a48'],lf:['#4d8039','#3d6f33','#6a9447']},
  deccan:{r:16,l:9,far:50,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:['#a39a5c','#b39c62','#8d9350','#a98a58','#94985a'],lf:['#5f8240','#73904a','#4f7338']},
  hills: {r:115,l:-34,far:150,sea:0,tr:185,palm:.02,hs:.5,tw:0,fld:0,g:['#4f7d3c','#5d8a43','#467236','#6b8f4a','#58803f'],lf:['#2f6630','#3d7636','#4f8a3e','#2a5a2d']},
  coast: {r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:['#6f9a4a','#84a655','#5f8c42','#9aa862'],lf:['#3f7d3a','#569145','#357034']},
  desert:{r:7,l:6,far:14,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:['#d3b27a','#c9a66c','#dcbd88','#c59f65'],lf:['#8a8a48','#77803f']},
  south: {r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:['#6da045','#86b04e','#5d9040','#9bb45a'],lf:['#3f8038','#2f6e31','#579444']},
  east:  {r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:['#4e7a38','#5a843f','#436d33','#658c46'],lf:['#2d6630','#387234','#4b8540','#25562a']}};
const RN={rcity:'city',rplains:'plains',rdeccan:'deccan',rcoast:'coast',rghat:'hills',rdesert:'desert',rsouth:'south',rtemple:'deccan',rnarmada:'plains',rforest:'east'};
const XS=[-900,-620,-420,-290,-200,-140,-100,-70,-48,-30,-14,-6.4,11.2,18,28,42,62,86,120,170,240,330,460,640,900];
const CH=120,ST=8;  // chunk length, ground steps in a chunk
const PLH=130;      // half length of a platform

/* ---------- the train: livery taken from the app's 2D colours ----------
   A livery is {g:[[f,colour]...], bands:[[f,height,colour]...], win, wy, wh, wy2}; f runs 0 (roof) to 1 (floor), as in the 2D drawing. */
const CL=23,CG=.7,W2=1.6,Y0=.5,HB=3.5,NL=6.4; // coach length, gap, half width, body bottom, body height, nose length
const prof=h=>h<.1?lerp(1.4,W2,h/.1):h<.76?W2:W2*Math.pow(Math.max(0,1-Math.pow((h-.76)/.24,2.5)),1/2.1);
/* a point on the skin. k: 0 floor right, 1 roof centre, 2 floor left. t: 0 coach body to 1 tip of the nose */
const skin=(k,t)=>{const h=k<=1?k:2-k,sg=k<=1?1:-1,t2=t*t,top=HB*Math.pow(1-Math.pow(t*.93,2.35),.53),lift=.16*t2*t2;
  return[sg*prof(h)*Math.pow(1-Math.pow(t*.94,2.9),.42),Y0+lift+h*(top-lift)];};
function livery(S){const st=S.g.map(([f,c])=>[f,col(c)]),bd=(S.bands||[]).map(([y,h,c])=>[y,y+h,col(c)]);
  return f=>{for(const b of bd)if(f>=b[0]&&f<b[1])return b[2];
    let i=0;while(i<st.length-1&&st[i+1][0]<=f)i++;const a=st[i],b=st[Math.min(i+1,st.length-1)];
    return mix3(a[1],b[1],b[0]>a[0]?clamp((f-a[0])/(b[0]-a[0])):0);};}
function rows(S,fine){const s=[0,.05,.1,CUT,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(const[f]of S.g)s.push(1-f);for(const[y,h]of S.bands||[])s.push(1-y,1-y-h);
  if(fine){s.push(...[.2,.5]);for(let i=1;i<24;i++)s.push(i/24);for(let i=0;i<34;i++)s.push(.7+i*.0088);}return s.filter(v=>v>=0&&v<=1).sort((a,b)=>a-b).filter((v,i,L)=>!i||v-L[i-1]>.004);}
/* cylinders along x and along y, smooth round the side */
function cylX(b,x0,x1,y,z,r,n,k,kc=k){for(let i=0;i<n;i++){const a=i/n*6.2832,c=(i+1)/n*6.2832,sa=Math.sin(a),ca=Math.cos(a),sc=Math.sin(c),cc=Math.cos(c),ya=y+sa*r,za=z+ca*r,yc=y+sc*r,zc=z+cc*r;
  b.squad([x0,ya,za],[x1,ya,za],[x1,yc,zc],[x0,yc,zc],[0,sa,ca],[0,sa,ca],[0,sc,cc],[0,sc,cc],k);if(kc){b.tri([x1,y,z],[x1,yc,zc],[x1,ya,za],kc);b.tri([x0,y,z],[x0,ya,za],[x0,yc,zc],kc);}}}
function cylY(b,x,z,y0,y1,r,n,k,kt=k){for(let i=0;i<n;i++){const a=i/n*6.2832,c=(i+1)/n*6.2832,sa=Math.sin(a),ca=Math.cos(a),sc=Math.sin(c),cc=Math.cos(c),xa=x+ca*r,za=z+sa*r,xc=x+cc*r,zc=z+sc*r;
  b.squad([xa,y0,za],[xa,y1,za],[xc,y1,zc],[xc,y0,zc],[ca,0,sa],[ca,0,sa],[cc,0,sc],[cc,0,sc],k);b.tri([x,y1,z],[xc,y1,zc],[xa,y1,za],kt);}}
/* a flat four-sided plate [[z,y]...] with thickness along x */
function slab(b,x0,x1,q,k){const V=(x,p)=>[x,p[1],p[0]];let A=0;for(let i=0;i<4;i++){const p=q[i],n=q[(i+1)%4];A+=p[0]*n[1]-n[0]*p[1];}if(A>0)q=[...q].reverse(); // clockwise in z-y faces +x
  b.quad(...q.map(p=>V(x1,p)),k);b.quad(...[...q].reverse().map(p=>V(x0,p)),k);for(let i=0;i<4;i++){const p=q[i],n=q[(i+1)%4];b.quad(V(x0,p),V(x0,n),V(x1,n),V(x1,p),k);}}

/* ---------- wheels and bogies: one shape each, drawn many times ---------- */
const WR=.46,WB=1.3,CUT=.16; // wheel radius, half wheelbase, top of the opening over the bogie (share of body height)
/* a wheelset round its own axle, so it can turn */
function wheelset(n){const b=new B(),steel=col('#a9b1bb'),web=col('#5d6672'),dk=col('#14181d'),hub=col('#8b949f');
  cylX(b,-.8,.8,0,0,.085,8,web,null);if(n>20)for(const x of[-.42,.3])cylX(b,x,x+.12,0,0,.3,n,hub,col('#777f8a'));
  for(const g of[1,-1]){const X=(a,c)=>g>0?[a,c]:[-c,-a];cylX(b,...X(.765,.8),0,0,WR+.032,n,steel);cylX(b,...X(.8,.93),0,0,WR,n,steel,steel);
    cylX(b,...X(.93,.938),0,0,WR*.83,n,web);for(let i=0;i<6;i++){const a=i/6*6.2832;cylX(b,...X(.938,.946),Math.sin(a)*.255,Math.cos(a)*.255,.062,n>20?8:5,dk);}
    cylX(b,...X(.938,.975),0,0,.15,n>20?12:6,hub);}
  return b;}
/* frame, axle boxes, springs, air springs, dampers, motors */
function bogie(fine){const b=new B(),fr=col('#4b5461'),lt=col('#7a8491'),dk=col('#1b2026'),sp=col('#c9962e'),n=fine?14:6;
  for(const g of[1,-1]){const x=(a,c)=>g>0?[a,c]:[-c,-a],S=(a,c,q,k)=>slab(b,...x(a,c),q,k);
    S(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],fr);
    for(const e of[1,-1]){const Z=q=>q.map(p=>[p[0]*e,p[1]]);S(1.04,1.17,Z([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),fr);S(1.04,1.17,Z([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),fr);
      S(1.06,1.15,Z([[.5,.46],[.5,.56],[WB,.53],[WB,.4]]),lt);                                   // arm that holds the axle
      cylX(b,...x(.99,1.17),WR,e*WB,.145,n,fr,lt);cylX(b,...x(1.17,1.2),WR,e*WB,.085,n,lt,dk);    // axle box and its cover
      for(let i=0;i<(fine?4:2);i++)cylY(b,g*1.1,e*WB,.6+i*.05,.63+i*.05,.095,n,i%2?lt:sp);        // coil spring
      b.box(ID,...x(.7,1.0),.86,.98,e*1.74-.05,e*1.74+.05,fr);                                     // end of the frame
      if(fine)b.box(ID,...x(.8,.9),.08,.5,e*1.86-.025,e*1.86+.025,dk);}                            // rail guard
    for(let i=0;i<4;i++)cylY(b,g*1.02,0,.64+i*.09,.715+i*.09,i%2?.24:.27,n,dk);                   // air spring
    cylX(b,...x(1.17,1.2),.54,-.42,.05,8,lt);b.box(ID,...x(1.18,1.25),.6,.66,-.95,.25,sp);b.box(ID,...x(1.17,1.23),.58,.68,.25,.75,lt); // damper
  }
  b.box(ID,-1.04,1.04,.46,.7,-.28,.28,fr);for(const e of[1,-1]){b.box(ID,-.62,.28,.28,.66,e*.72-.24,e*.72+.24,dk);b.box(ID,.3,.66,.4,.66,e*.86-.12,e*.86+.12,lt);}
  return b;}

/* one coach; nose: a driving car with its nose towards -z */
function coach(S,nose,fine){
  const body=new B(),det=new B(),gls=new B(),glow=new B(),doorR=new B(),doorL=new B(),lamp=new B(),tail=new B(),led=[],name=[],L=livery(S),z0=-CL/2,z1=CL/2,zn=nose?z0+NL:z0,hs=rows(S,false),ER=.2;
  const roof=col('#b9bfc8'),dark=col('#12181f'),glass=col('#0b1016'),seam=col('#59616b'),colAt=h=>h>.93?mix3(L(1-h),roof,.55):L(1-h);
  const cut=hs.reduce((a,h)=>Math.abs(h-CUT)<Math.abs(a-CUT)?h:a,9),cy=Y0+cut*HB,bg=[nose?zn+2.45:z0+4,z1-4],cz=bg.map(z=>[z-2.02,z+2.02]);
  const tz=t=>zn-NL*Math.sin(t*Math.PI/2),ks=h=>[...h,...h.slice(0,-1).reverse().map(v=>2-v)];
  const N=(k,t)=>{const a=skin(clamp(k-.004,0,2),t),b=skin(clamp(k+.004,0,2),t);let nx=b[1]-a[1],ny=a[0]-b[0],nz=0;const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;
    if(t>0){const t1=Math.min(1,t+.02),t0=Math.max(0,t-.02),c=skin(k,t1),d=skin(k,t0),dz=tz(t1)-tz(t0)||-.01;nz=-(nx*(c[0]-d[0])+ny*(c[1]-d[1]))/dz;}
    const m=Math.hypot(nx,ny,nz)||1;return[nx/m,ny/m,nz/m];};
  /* sides and roof, open over the bogies */
  {const K=ks(hs),za=nose?zn:z0+ER,zb=z1-ER;for(let i=0;i<K.length-1;i++){const a=skin(K[i],0),b=skin(K[i+1],0),km=(K[i]+K[i+1])/2,h=km<=1?km:2-km,na=N(K[i],0),nb=N(K[i+1],0);
    for(const[p,q]of h<cut?[[za,cz[0][0]],[cz[0][1],cz[1][0]],[cz[1][1],zb]]:[[za,zb]])if(q>p)body.squad([a[0],a[1],p],[b[0],b[1],p],[b[0],b[1],q],[a[0],a[1],q],na,nb,nb,na,colAt(h));}
    /* rounded ends: the skin turns in towards the gangway */
    const round=(z,d,t,r,mk)=>{const st=fine?5:3,P=j=>{const a=j/st*Math.PI/2,c=1-Math.cos(a),s=Math.sin(a);return K2.map(k=>{const p=skin(k,t),n=N(k,t),l=Math.hypot(n[0],n[1])||1,ux=n[0]/l,uy=n[1]/l;
        return{p:[p[0]-ux*r*c,Math.max(Y0,p[1]-uy*r*c),z+d*r*s],n:[ux*Math.cos(a),uy*Math.cos(a),d*s]};});},K2=t?ks(rows(S,true)):K;
      let A=P(0);for(let j=1;j<=st;j++){const E=P(j);for(let i=0;i<K2.length-1;i++){const km=(K2[i]+K2[i+1])/2,c=mk(km<=1?km:2-km),a=A[i],b=A[i+1],e=E[i+1],f=E[i];if(d>0)body.squad(a.p,b.p,e.p,f.p,a.n,b.n,e.n,f.n,c);else body.squad(f.p,e.p,b.p,a.p,f.n,e.n,b.n,a.n,c);}A=E;}
      const M=K2.length-1;for(let i=0;i<M/2;i++){const a=A[i].p,b=A[i+1].p,g=A[M-i-1].p,e=A[M-i].p,km=(K2[i]+K2[i+1])/2,c=mk(km);d>0?body.quad(e,a,b,g,c,[0,0,1]):body.quad(a,e,g,b,c,[0,0,-1]);}};
    const end=h=>shade(colAt(h),.8);round(z1-ER,1,0,ER,end);if(!nose)round(z0+ER,-1,0,ER,end);else{const K2=ks(rows(S,fine)),M=K2.length-1,q=K2.map(k=>{const p=skin(k,1);return{p:[p[0],p[1],tz(1)],n:N(k,1)};});for(let i=0;i<M/2;i++){const a=q[i],b=q[i+1],g=q[M-i-1],e=q[M-i];body.squad(a.p,e.p,g.p,b.p,a.n,e.n,g.n,b.n,L(1-(K2[i]+K2[i+1])/2));}} // the blunt tip
    }
  const dn=(x,y,a,b,k)=>body.quad([-x,y,a],[x,y,a],[x,y,b],[-x,y,b],k,[0,-1,0]);
  for(const[a,b]of cz){dn(1.58,cy,a,b,dark);body.quad([-1.56,Y0,a],[1.56,Y0,a],[1.56,cy,a],[-1.56,cy,a],dark,[0,0,1]);body.quad([1.56,Y0,b],[-1.56,Y0,b],[-1.56,cy,b],[1.56,cy,b],dark,[0,0,-1]);}
  dn(1.4,Y0,cz[0][1],cz[1][0],dark);
  /* flat things on the side: x follows the skin at every corner */
  const X=(y,o)=>prof(clamp((y-Y0)/HB,0,1))+o;
  const poly=(b,sg,P,o,c)=>{let mz=0,my=0;for(const p of P){mz+=p[0]/P.length;my+=p[1]/P.length;}for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],V=r=>[sg*X(r[1],o),r[1],r[0]];sg>0?b.tri(V([mz,my]),V(q),V(p),c,[1,0,0]):b.tri(V([mz,my]),V(p),V(q),c,[-1,0,0]);}};
  const rr=(za,zb,ya,yb,r,n=fine?4:2)=>{const P=[];for(const[z,y,a0]of[[zb-r,yb-r,0],[za+r,yb-r,1],[za+r,ya+r,2],[zb-r,ya+r,3]])for(let i=0;i<=n;i++){const a=(a0+i/n)*Math.PI/2;P.push([z+Math.cos(a)*r,y+Math.sin(a)*r]);}return P;};
  const side=(b,sg,za,zb,ha,hb,off,c)=>{const T=[ha,...hs.filter(h=>h>ha+.002&&h<hb-.002),hb];for(let i=0;i<T.length-1;i++){const a=skin(T[i],0),d=skin(T[i+1],0),x0=sg*(a[0]+off),x1=sg*(d[0]+off);
    if(sg>0)b.quad([x0,a[1],zb],[x0,a[1],za],[x1,d[1],za],[x1,d[1],zb],c);else b.quad([x0,a[1],za],[x0,a[1],zb],[x1,d[1],zb],[x1,d[1],za],c);}};
  const yh=h=>Y0+h*HB;
  if(nose){const H=rows(S,fine),K=ks(H),Tn=[];{const n=fine?44:20;for(let i=0;i<=n;i++)Tn.push(1-Math.pow(1-i/n,1.25));}
    for(let j=0;j<Tn.length-1;j++){const t0=Tn[j],t1=Tn[j+1],tm=(t0+t1)/2;for(let i=0;i<K.length-1;i++){const a=skin(K[i],t0),b=skin(K[i+1],t0),c=skin(K[i+1],t1),d=skin(K[i],t1),km=(K[i]+K[i+1])/2,h=km<=1?km:2-km;
body.squad([d[0],d[1],tz(t1)],[c[0],c[1],tz(t1)],[b[0],b[1],tz(t0)],[a[0],a[1],tz(t0)],N(K[i],t1),N(K[i+1],t1),N(K[i+1],t0),N(K[i],t0),mix3(colAt(h),L(1-h),smooth(.02,.2,t0)));}}
    /* patches that follow the nose: four corners [k,t] */
    const patch=(b,q,o,c,nu,nv)=>sheet(b,(u,v)=>[lerp(lerp(q[0][0],q[1][0],u),lerp(q[3][0],q[2][0],u),v),lerp(lerp(q[0][1],q[1][1],u),lerp(q[3][1],q[2][1],u),v)],o,c,nu,nv);
    const sheet=(b,at,o,c,nu=6,nv=3)=>{const V=(u,v)=>{const[k,t]=at(u,v),p=skin(k,t),n=N(k,t);return[[p[0]+n[0]*o,p[1]+n[1]*o,tz(t)+n[2]*o],n];};
      for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const A=V(i/nu,j/nv),E=V((i+1)/nu,j/nv),F=V((i+1)/nu,(j+1)/nv),G=V(i/nu,(j+1)/nv),u=[0,1,2].map(m=>E[0][m]-A[0][m]),w=[0,1,2].map(m=>F[0][m]-A[0][m]),f=(u[1]*w[2]-u[2]*w[1])*A[1][0]+(u[2]*w[0]-u[0]*w[2])*A[1][1]+(u[0]*w[1]-u[1]*w[0])*A[1][2];
        f>0?b.squad(A[0],E[0],F[0],G[0],A[1],E[1],F[1],G[1],c):b.squad(G[0],F[0],E[0],A[0],G[1],F[1],E[1],A[1],c);}};
    /* windscreen: one smooth sheet from side to side, with rounded ends and a thin rubber edge */
    const ws=(g)=>(u,v)=>{const e=(v-.5)*2,a=lerp(.27,.78,v)+e*g*.5,w=Math.pow(Math.max(0,1-Math.pow(Math.abs(e),3.2)),.5)*(.245-.07*Math.abs(e))+g;return[1+(u*2-1)*w,a];};
    sheet(det,ws(.012),.012,seam,fine?28:12,fine?48:20);sheet(gls,ws(0),.022,glass,fine?28:12,fine?48:20);
    for(const m of[0,1]){const k=v=>m?2-v:v,q=L=>L.map(p=>[k(p[0]),p[1]]);
      patch(gls,q([[.50,.80],[.46,.985],[.60,.985],[.66,.80]]),.012,glass,8,3);                 // black surround of the lights
      patch(lamp,q([[.535,.865],[.505,.97],[.57,.97],[.60,.865]]),.03,[1,1,1],5,2);               // headlamp
      patch(lamp,q([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1);            // light line above it
      patch(tail,q([[.515,.815],[.49,.965],[.50,.965],[.528,.815]]),.03,[1,1,1],6,1);             // marker line below it
      patch(gls,q([[.50,.07],[.50,.2],[.70,.17],[.70,.07]]),.012,glass,4,3);                     // driver's side window
      patch(det,q([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,seam,14,1);patch(det,q([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,seam,1,8);
      for(const[a,c]of[[[.955,.735],[.86,.56]]])patch(det,q([[a[0],a[1]],[c[0],c[1]],[c[0]+.012,c[1]+.008],[a[0]+.012,a[1]+.008]]),.035,col('#2b3138'),6,1);} // wiper
    patch(det,[[.9,.80],[1.1,.80],[1.1,.806],[.9,.806]],.008,seam,6,1);
    {const z=tz(1)-.005,y0=.78,y1=1.18;for(const[a,b,c,d]of[[-.36,.36,y0,y0+.02],[-.36,.36,y1,y1+.02],[-.38,-.36,y0,y1+.02],[.36,.38,y0,y1+.02]])det.box(ID,a,b,c,d,z-.02,z+.1,seam);} // coupler hatch
    /* rounded guard under the nose */
    {const G=[];for(let i=0;i<=10;i++){const t=.42+i*.058,p=skin(0,t);G.push([p[0]*.97,tz(t)]);}const P=[...G,...G.map(p=>[-p[0],p[1]]).reverse()],k=col('#2a3038');P.splice(11,0,[.4,tz(1)-.17],[-.4,tz(1)-.17]);
      for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];det.quad([b[0],.14,b[1]+.12],[a[0],.14,a[1]+.12],[a[0],.6,a[1]],[b[0],.6,b[1]],k);det.quad([b[0],.2,b[1]+.09],[a[0],.2,a[1]+.09],[a[0],.25,a[1]+.06],[b[0],.25,b[1]+.06],col('#c9962e'));}}
    name.push([zn+4.75,zn+10.4]);
  }
  /* windows: glossy dark band; panes light up at night and show the seat backs */
  const strip=S.win!=='box',hw1=1-S.wy,hw0=1-S.wy-S.wh,dz=[nose?zn+1.5:z0+1.8,z1-1.8],wa=dz[0]+1.1,wb=dz[1]-1.1,warm=[1,.83,.55],cool=[.98,.9,.72];
  for(const sg of[1,-1]){const door=sg>0?doorR:doorL;
    (S.wy2!=null?[[hw0,hw1],[1-S.wy2-S.wh,1-S.wy2]]:[[hw0,hw1]]).forEach(([a,b],lv)=>{const ya=yh(a),yb=yh(b);
      if(strip){poly(det,sg,rr(wa-.2,wb+.2,ya-.1,yb+.1,.16),.008,seam);poly(gls,sg,rr(wa-.17,wb+.17,ya-.07,yb+.07,.14),.014,glass);}
      const n=Math.max(4,Math.round((wb-wa)/1.75)),w=(wb-wa)/n;for(let i=0;i<n;i++){const u=wa+i*w+.09,v=wa+(i+1)*w-.09;
        if(strip){if(i)side(det,sg,u-.12,u-.06,a-.01,b+.01,.02,col('#262d35'));}else{poly(det,sg,rr(u-.07,v+.07,ya-.07,yb+.07,.14),.01,seam);poly(gls,sg,rr(u,v,ya,yb,.1),.016,glass);}
        if(!lv&&i===(sg>0?0:n-1)&&strip){led.push([sg,u+.04,v-.04,ya+.3*(yb-ya),ya+.78*(yb-ya)]);continue;}
        const k=i%5===3?cool:warm,ym=lerp(ya,yb,.4),q=.022;poly(glow,sg,rr(u+.05,v-.05,ym,yb-.05,.07,2),q,k);
        if(fine&&!lv)for(const j of[1,3]){const h=hash(i*7+j,sg*3+(nose?9:2));if(h>.68)continue;const p=lerp(u+.05,v-.05,(j+.5)/5),y=ym+.02,c=col(SHIRT[(h*97|0)%SHIRT.length]);poly(det,sg,rr(p-.15,p+.15,y-.05,y+.13,.05,2),.026,shade(c,.5));poly(det,sg,rr(p-.085,p+.085,y+.12,y+.32,.08,3),.026,shade(col(SKIN[(h*61|0)%SKIN.length]),.6));}
        const m=fine?5:1;for(let j=0;j<m;j++){const p=lerp(u+.05,v-.05,j/m),e=lerp(u+.05,v-.05,(j+1)/m);poly(glow,sg,[[p,ya+.05],[p,ym+.07*(j%2?1:0)],[e,ym+.07*(j%2?1:0)],[e,ya+.05]].reverse(),q,shade(k,j%2?.26:.9));}}});
    /* doors: dark frame, lit doorway, sliding leaf with its own window, lamp and handle */
    const d0=cut+.012,d1=.74;for(const z of dz){side(det,sg,z-.72,z+.72,d0-.012,d1+.018,.006,seam);side(det,sg,z-.64,z+.64,d0,d1,.012,dark);side(glow,sg,z-.6,z+.6,d0,d1,.016,[.9,.74,.5]);
      for(const e of[-.36,.36])side(det,sg,z+e-.02,z+e+.02,d0,d1,.02,col('#e0b13a'));const R=[d0,...hs.filter(h=>h>d0+.003&&h<d1-.003),d1];for(let i=0;i<R.length-1;i++)side(door,sg,z-.62,z+.62,R[i],R[i+1],.034,shade(L(1-(R[i]+R[i+1])/2),.95));
      poly(door,sg,rr(z-.31,z+.31,yh(.45),yh(.69),.13),.04,dark);poly(door,sg,rr(z-.27,z+.27,yh(.46),yh(.68),.1),.046,col('#1d2a38'));poly(door,sg,rr(z+.4,z+.47,yh(.36),yh(.5),.03,1),.05,col('#aeb6bf'));
      poly(det,sg,rr(z-.12,z+.12,yh(.765),yh(.782),.02,1),.03,col('#d98a2b'));side(det,sg,z-.6,z+.6,d0-.03,d0-.012,.07,col('#c7ccd2'));}
    /* panel joints, gutter, vents and hatches on the lower side */
    side(det,sg,nose?zn:z0+ER,z1-ER,.806,.811,.008,seam);const ja=cz[0][1]+.35,jb=cz[1][0]-.35,J=5;for(let i=0;i<=J;i++){const z=lerp(ja,jb,i/J);side(det,sg,z-.012,z+.012,.02,cut+.03,.006,seam);}
    side(det,sg,ja,jb,cut+.028,cut+.033,.006,seam);
    if(fine)for(const i of[0,2,3]){const a=lerp(ja,jb,i/J)+.3,b=lerp(ja,jb,(i+1)/J)-.3;side(det,sg,a,b,.045,cut-.012,.008,col('#2a3139'));for(let j=0;j<5;j++)side(det,sg,a+.06,b-.06,.052+j*.018,.058+j*.018,.016,col('#79828d'));}
    /* rounded top corners of the bogie openings */
    for(const[a,b]of cz)for(const[z,e]of[[a,1],[b,-1]]){const c=shade(colAt(cut-.02),.97),r=.2,y=cy;poly(body,sg,e>0?[[z,y],[z,y-r],[z+r*.3,y-r*.3],[z+r,y]]:[[z,y],[z-r,y],[z-r*.3,y-r*.3],[z,y-r]],0,c);}
  }
  /* roof: cooling units with fans and louvres, cable ducts, aerials */
  const ru=col('#a7aeb8'),ht=Y0+HB,un=col('#2c333c');
  for(const z of nose?[1,7.5]:[-7.5,0,7.5]){const a=z-1.6,b=z+1.6,y0=ht-.3,y1=ht+.14,V=(x,y,q)=>[x,y,q],lo=1.12,up=.94,c=.18,k2=shade(ru,1.1);
    body.quad(V(-up,y1,b-c),V(up,y1,b-c),V(up,y1,a+c),V(-up,y1,a+c),k2);body.quad(V(lo,y0,b),V(lo,y0,a),V(up,y1,a+c),V(up,y1,b-c),ru);body.quad(V(-lo,y0,a),V(-lo,y0,b),V(-up,y1,b-c),V(-up,y1,a+c),ru);
    body.quad(V(-lo,y0,b),V(lo,y0,b),V(up,y1,b-c),V(-up,y1,b-c),ru);body.quad(V(lo,y0,a),V(-lo,y0,a),V(-up,y1,a+c),V(up,y1,a+c),ru);
    if(fine)for(const q of[-.72,.72]){cylY(det,0,z+q,y1-.02,y1+.035,.5,18,shade(ru,.8),shade(ru,.8));cylY(det,0,z+q,y1,y1+.04,.43,18,un);for(let i=0;i<3;i++){const t=i*1.047,s=Math.sin(t)*.43,d=Math.cos(t)*.43,w=.022;det.up([-d-s*w,y1+.05,z+q-s+d*w],[-d+s*w,y1+.05,z+q-s-d*w],[d+s*w,y1+.05,z+q+s-d*w],[d-s*w,y1+.05,z+q+s+d*w],col('#8d96a1'));}cylY(det,0,z+q,y1,y1+.06,.1,10,ru);}}
  for(const x of[-1.22,1.22])det.box(ID,x-.05,x+.05,yh(prof(.94)>1.2?.955:.93)-.02,yh(.965),(nose?zn+.6:z0+.6),z1-.6,shade(ru,.82));
  if(nose){det.box(ID,-.05,.05,ht-.05,ht+.3,zn+.5,zn+.75,un);for(const x of[-.16,.16])cylX(det,x-.05,x+.05,ht+.03,zn-.1,.06,8,col('#c7ccd2'));}
  /* equipment under the floor */
  {const a=cz[0][1]+.4,b=cz[1][0]-.4,m=(a+b)/2;for(const[p,q,x,y]of[[a,m-1.4,1.22,.2],[m-1.1,m+.9,1.1,.28],[m+1.2,b,1.22,.18]])det.box(ID,-x,x,y,Y0+.04,p,q,un);if(fine)for(const g of[1,-1])cylX(det,g>0?.5:-1.16,g>0?1.16:-.5,.3,m+1.05,.12,10,col('#6c7682'));}
  for(const z of nose?[z1-1.1]:[z0+1.1,z1-1.1])det.box(ID,-.35,.35,.62,.95,z-.6,z+.6,un); // coupler pocket
  return{body,det,gls,glow,doorR,doorL,lamp,tail,led,name,bg,dz};
}
/* between two coaches: folded gangway, coupler and cables */
function gangway(fine){const b=new B(),k=col('#2b3138'),k2=col('#454e59'),n=fine?8:4,hs=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],z0=-CG/2-.04,z1=CG/2+.04,pt=(h,f)=>[prof(h)*f,1+(h*HB+Y0-1)*f];
  const ring=f=>{const R=hs.map(h=>pt(h,f));return[...R,...R.slice(0,-1).reverse().map(p=>[-p[0],p[1]])];};
  for(let i=0;i<n;i++){const a=lerp(z0,z1,i/n),c=lerp(z0,z1,(i+1)/n),A=ring(i%2?.93:.87),E=ring(i%2?.87:.93);for(let j=0;j<A.length-1;j++)b.quad([A[j][0],A[j][1],a],[A[j+1][0],A[j+1][1],a],[E[j+1][0],E[j+1][1],c],[E[j][0],E[j][1],c],i%2?k:k2);}
  b.box(ID,-.2,.2,.62,.86,z0-.5,z1+.5,k);b.box(ID,-.3,.3,.56,.92,-.1,.1,col('#6c7682'));
  for(const x of[-.85,-.6,.6,.85])for(let i=0;i<4;i++){const y=q=>.95-.28*Math.sin(q*Math.PI),a=i/4,c=(i+1)/4,za=lerp(z0,z1,a),zc=lerp(z0,z1,c);slab(b,x-.03,x+.03,[[za,y(a)],[zc,y(c)],[zc,y(c)-.06],[za,y(a)-.06]],col('#1b2026'));}
  return b;}
/* flat rectangles on the sides with picture coordinates: [side, z from, z to, y from, y to] */
function decals(L,o){const p=[],u=[],n=[];for(const[g,za,zb,ya,yb]of L){const x=y=>g*(prof((y-Y0)/HB)+o),[l,r]=g>0?[zb,za]:[za,zb],V=[[x(ya),ya,l,0,0],[x(ya),ya,r,1,0],[x(yb),yb,r,1,1],[x(yb),yb,l,0,1]];for(const i of[0,1,2,0,2,3]){p.push(V[i][0],V[i][1],V[i][2]);u.push(V[i][3],V[i][4]);n.push(g,0,0);}}
  const q=new BufferGeometry();q.setAttribute('position',new Float32BufferAttribute(p,3));q.setAttribute('normal',new Float32BufferAttribute(n,3));q.setAttribute('uv',new Float32BufferAttribute(u,2));return q;}
function panto(){const b=new B(),k=col('#39424e'),t=Y0+HB;
  const bar=(x,y0,z0,y1,z1,w)=>{const a=[x-w,y0,z0],c=[x+w,y0,z0],d=[x+w,y1,z1],e=[x-w,y1,z1];b.quad(a,c,d,e,k,[0,1,0]);b.quad(c,a,e,d,k,[0,1,0]);};
  b.box(ID,-.75,.75,t-.05,t+.2,-.9,.9,k);for(const x of[-.45,.45]){bar(x,t+.2,.7,t+.85,-.8,.05);bar(x*.8,t+.85,-.8,5.5,.15,.035);}b.box(ID,-.9,.9,5.46,5.53,.02,.12,k);b.box(ID,-.9,.9,5.46,5.53,.3,.4,k);return b;}

/* ---------- plants, buildings, people ---------- */
const ICO=(()=>{const t=(1+Math.sqrt(5))/2,v=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(p=>{const l=Math.hypot(...p);return p.map(q=>q/l);});
  return{v,f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]};})();
function blob(b,x,y,z,rx,ry,k,r){const j=ICO.v.map(p=>{const m=.82+r()*.34;return[x+p[0]*rx*m,y+p[1]*ry*m,z+p[2]*rx*m];});
  for(const[a,c,d]of ICO.f)b.tri(j[a],j[c],j[d],shade(k,.82+(ICO.v[a][1]+ICO.v[c][1]+ICO.v[d][1])/3*.26));}
function trunk(b,x,y,z,h,r0,r1,k,lx=0,lz=0){const n=5;for(let i=0;i<n;i++){const a=i/n*6.2832,c=(i+1)/n*6.2832;
  b.quad([x+Math.cos(c)*r0,y,z+Math.sin(c)*r0],[x+Math.cos(a)*r0,y,z+Math.sin(a)*r0],[x+lx+Math.cos(a)*r1,y+h,z+lz+Math.sin(a)*r1],[x+lx+Math.cos(c)*r1,y+h,z+lz+Math.sin(c)*r1],k);}}
const pick=(L,r)=>L[r()*L.length|0];
function tree(b,x,y,z,R,palm,r,far){const k=shade(col(pick(R.lf,r)),.85+r()*.35);
  if(palm){const h=6.5+r()*5,lx=(r()-.5)*2.6,lz=(r()-.5)*2.6,n=far?6:8,a0=r()*6,o=[x+lx,y+h,z+lz];trunk(b,x,y,z,h,.2,.13,col('#8a7355'),lx,lz);
    for(let i=0;i<n;i++){const a=a0+i/n*6.2832,c=Math.cos(a),s=Math.sin(a),L=2.6+r()*.9,m=[o[0]+c*L*.55,o[1]+.55,o[2]+s*L*.55],e=[o[0]+c*L,o[1]-.9-r()*.6,o[2]+s*L],w=.42,l=[m[0]-s*w,m[1]-.16,m[2]+c*w],q=[m[0]+s*w,m[1]-.16,m[2]-c*w],d=shade(k,.6);
      b.tri(o,l,m,k);b.tri(o,m,q,k);b.tri(l,e,m,k);b.tri(m,e,q,k);b.tri(o,m,l,d);b.tri(o,q,m,d);b.tri(l,m,e,d);b.tri(m,q,e,d);}
    return;}
  const sc=.75+r()*.75,h=2.2*sc;trunk(b,x,y,z,h+.6,.22*sc,.15*sc,col('#6b5138'));blob(b,x,y+h+1.5*sc,z,2.3*sc,1.9*sc,k,r);if(!far)blob(b,x+(r()-.5)*2.2*sc,y+h+2.5*sc,z+(r()-.5)*2.2*sc,1.5*sc,1.3*sc,shade(k,1.12),r);}
const bush=(b,x,y,z,R,r)=>blob(b,x,y+.35,z,.9+r()*.8,.7+r()*.4,shade(col(pick(R.lf,r)),.9),r);
const WALL=['#efe6d2','#e8d3b4','#d9e2e0','#e9c9b4','#f2efe6','#cfd9c4','#e6dcc0'],ROOF=['#a6492f','#8f3f2c','#b55a38','#7d7468','#9a4a35'],TWR=['#d8d2c6','#c9cfd6','#e2d5c0','#b9c2cc','#dcc9b6','#cfc7bd','#a9b4c0'];
function pane(g,o,x,sg,y0,y1,z0,z1,a){const k=[a,.8*a,.5*a],V=(y,z)=>at(o,x,y,z);sg>0?g.quad(V(y0,z1),V(y0,z0),V(y1,z0),V(y1,z1),k):g.quad(V(y0,z0),V(y0,z1),V(y1,z1),V(y1,z0),k);}
function house(b,g,o,r){const w=5+r()*3.5,d=6+r()*4,h=3+r()*.8,two=r()<.3,H=two?h*1.9:h,k=col(pick(WALL,r));b.box(o,-w/2,w/2,-1.5,H,-d/2,d/2,k);
  if(r()<.7)b.gable(o,-w/2-.5,w/2+.5,H,1.5+r()*.9,-d/2-.5,d/2+.5,col(pick(ROOF,r)),k);else{b.box(o,-w/2-.2,w/2+.2,H,H+.35,-d/2-.2,d/2+.2,shade(k,.86));b.box(o,-w/2+.4,-w/2+1.7,H+.35,H+1.5,-.7,.7,col('#23272d'));}
  for(let f=0;f<(two?2:1);f++)for(const sg of[1,-1])for(const z of[-d*.27,d*.2])if(r()<.72)pane(g,o,sg*(w/2+.03),sg,f*h*.95+1,f*h*.95+2.1,z,z+1.1,1);}
function tower(b,g,o,r){const w=11+r()*9,d=13+r()*13,fl=3+(r()*r()*18|0),h=fl*3.1,k=col(pick(TWR,r));b.box(o,-w/2,w/2,-2,h,-d/2,d/2,k,shade(k,.8));b.box(o,-w/2-.25,w/2+.25,h,h+.7,-d/2-.25,d/2+.25,shade(k,.88));
  b.box(o,-1.8,1.8,h+.7,h+3,-2,2,shade(k,.92));if(r()<.4)b.box(o,-w/2-.4,w/2+.4,0,3,-d/2-.4,d/2+.4,col(pick(['#b5553a','#2f6f8f','#8a6a2f','#5d7a45'],r)));
  const nz=Math.max(3,d/3.4|0),nx=Math.max(2,w/3.6|0),lit=()=>r()<.62?1:.22;
  for(let f=0;f<fl;f++){const y=f*3.1+1;for(const sg of[1,-1])for(let i=0;i<nz;i++)if(r()<.78){const z=-d/2+(i+.22)*d/nz;pane(g,o,sg*(w/2+.04),sg,y,y+1.35,z,z+d/nz*.56,lit());}
    for(let i=0;i<nx;i++)if(r()<.75){const x=-w/2+(i+.22)*w/nx,x2=x+w/nx*.56,a=lit(),kk=[a,.8*a,.5*a],z=d/2+.04;g.quad(at(o,x,y,z),at(o,x2,y,z),at(o,x2,y+1.35,z),at(o,x,y+1.35,z),kk);g.quad(at(o,x2,y,-z),at(o,x,y,-z),at(o,x,y+1.35,-z),at(o,x2,y+1.35,-z),kk);}}}
const SHIRT=['#d8574a','#3f7fb8','#e0a63a','#5a9a5a','#f0ece2','#8a5aa0','#2f3e52','#d47aa0','#4aa7a0'],SKIN=['#8a5a3a','#a06c48','#6f4730'];
function person(b,o,r){const h=.92+r()*.14;b.box(o,-.17,.17,0,.82*h,-.11,.11,col(pick(['#2b3240','#3d3a36','#4a5568','#6a3a4a'],r)));b.box(o,-.23,.23,.8*h,1.42*h,-.14,.14,col(pick(SHIRT,r)));b.box(o,-.11,.11,1.44*h,1.7*h,-.11,.11,col(pick(SKIN,r)),col('#1c1a1a'));
  if(r()<.4)b.box(o,.3,.62,0,.6,-.16,.16,col(pick(['#2f4a6a','#7a3434','#333333'],r)));}

/* ---------- textures drawn in code ---------- */
function canvasTex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t;}
const ballastTex=()=>{const t=canvasTex(256,256,x=>{const r=rng(7);x.fillStyle='#8c857c';x.fillRect(0,0,256,256);
  for(let i=0;i<5200;i++){const v=90+r()*95|0;x.fillStyle=`rgb(${v+8},${v+3},${v-4})`;x.fillRect(r()*256,r()*256,2+r()*3,2+r()*3);}
  for(let i=0;i<4;i++){const y=i*64+18;x.fillStyle='rgba(30,26,22,.35)';x.fillRect(38,y-2,180,32);x.fillStyle='#bdb8ae';x.fillRect(40,y,176,26);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(40,y,176,4);x.fillStyle='#4c463f';for(const u of[74,170])x.fillRect(u-2,y+6,14,13);}});
  t.wrapS=t.wrapT=RepeatWrapping;return t;};
const signTex=(en,mr)=>canvasTex(512,160,x=>{x.fillStyle='#f7c81e';x.fillRect(0,0,512,160);x.strokeStyle='#15130c';x.lineWidth=7;x.strokeRect(9,9,494,142);x.fillStyle='#15130c';x.textAlign='center';x.textBaseline='middle';
  const fit=(s,y,z)=>{do{x.font=`700 ${z}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`;z-=2;}while(x.measureText(s).width>464&&z>16);x.fillText(s,256,y);};
  if(mr&&mr!==en){fit(mr,52,52);fit(en.toUpperCase(),112,44);}else fit(en.toUpperCase(),82,56);});
/* what shiny paint and glass reflect: sky above, bright horizon, earth below */
const envTex=()=>{const t=canvasTex(64,64,x=>{const g=x.createLinearGradient(0,0,0,64);for(const[f,c]of[[0,'#4d86c9'],[.38,'#a9cbe8'],[.49,'#f4f8fb'],[.52,'#b9b49a'],[.62,'#77745c'],[1,'#3d3c34']])g.addColorStop(f,c);x.fillStyle=g;x.fillRect(0,0,64,64);});t.mapping=EquirectangularReflectionMapping;return t;};
const FONT='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif';
const fitText=(x,s,cx,y,w,z)=>{do{x.font=`700 ${z}px ${FONT}`;z-=2;}while(x.measureText(s).width>w&&z>12);x.fillText(s,cx,y);};
const ledTex=(en,mr)=>canvasTex(448,128,x=>{x.fillStyle='#0a0c0f';x.fillRect(0,0,448,128);x.fillStyle='#ffab2e';x.textAlign='center';x.textBaseline='middle';if(mr&&mr!==en){fitText(x,mr,224,40,420,52);fitText(x,en.toUpperCase(),224,94,420,46);}else fitText(x,en.toUpperCase(),224,66,420,60);});
const nameTex=c=>canvasTex(1024,64,x=>{x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';x.font=`700 46px ${FONT}`;x.fillText('वंदे भारत   VANDE BHARAT',512,34);});
const glowTex=()=>canvasTex(64,64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);});

/* ================= the view ================= */
const CSS=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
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
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`;
const CLK='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',SUN='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',MOON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* open({get,livery,close,q}): get() → live ride state (null = the ride is gone), livery → 2D colour scheme,
   close(why) → the view asks to be closed, q → {fps(),dpr(),saver,phone,reduced}. Returns {el,close(),info()}. */
export function open(o){
  let G=o.get();const Q=o.q,root=document.createElement('div');root.className='r3';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','3D ride: '+G.name);
  root.innerHTML=`<style>${CSS}</style><canvas tabindex="0" role="img" aria-label="3D view of the train. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${esc(G.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${['Chase','Front','Side','Aerial','Orbit'].map((n,i)=>`<button type="button" data-c="${i}" aria-pressed="${!i}">${n}</button>`).join('')}</div></div>
   <div class="r3-h" aria-hidden="true">${Q.phone?'Tap':'Click'} again to show the controls</div>
   <div class="r3-l" role="status">Building the line…</div>`;
  document.body.appendChild(root);const $=s=>root.querySelector(s),cv=$('canvas');
  let R;try{R=new WebGLRenderer({canvas:cv,antialias:!Q.saver,powerPreference:Q.saver?'low-power':'default'});}catch(e){root.remove();throw e;}
  const dens=Q.saver?.35:Q.phone?.65:1,AH=Q.saver?720:1200,BH=Q.saver?360:600;
  R.outputColorSpace=SRGBColorSpace;R.shadowMap.enabled=!Q.saver;R.shadowMap.type=PCFShadowMap;
  const sc=new Scene(),cam=new PerspectiveCamera(50,1,.3,4200);sc.fog=new Fog('#bcd3e6',220,Q.saver?680:1080);

  /* lights and sky */
  const hemi=new HemisphereLight('#dcebff','#8b8468',1.5),sun=new DirectionalLight('#fff2dc',2.6),spot=new SpotLight('#fff3d6',0,220,.27,1,1);sc.add(hemi,sun,sun.target,spot,spot.target);
  if(!Q.saver){const z=Q.phone?1024:2048;sun.castShadow=true;sun.shadow.mapSize.set(z,z);sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;sun.shadow.camera.near=10;sun.shadow.camera.far=700;}
  const U={top:{value:new Color()},hor:{value:new Color()},sunC:{value:new Color()},sd:{value:new Vector3(0,1,0)},md:{value:new Vector3(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}};
  const sky=new Mesh(new SphereGeometry(3800,32,20),new ShaderMaterial({uniforms:U,side:BackSide,depthWrite:false,fog:false,defines:Q.saver?{}:{CL:1},
    vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));sky.renderOrder=-10;sky.frustumCulled=false;sc.add(sky);
  const stars=(()=>{const r=rng(11),p=[];for(let i=0;i<900;i++){const a=r()*6.2832,y=.06+r()*.94,q=Math.sqrt(1-y*y);p.push(Math.cos(a)*q*3600,y*3600,Math.sin(a)*q*3600);}
    const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(p,3));const m=new Points(g,new PointsMaterial({color:'#dfe8ff',size:1.7,sizeAttenuation:false,transparent:true,fog:false,depthWrite:false}));m.renderOrder=-9;m.frustumCulled=false;return m;})();sc.add(stars);
  /* far ridges on the horizon */
  const ridge=(()=>{const g=new BufferGeometry(),n=180,p=[],ix=[];for(let i=0;i<=n;i++){const a=i/n*6.2832;p.push(Math.sin(a)*1500,-1,Math.cos(a)*1500,Math.sin(a)*1500,.2+fbm(Math.cos(a)*5+20,Math.sin(a)*5+20),Math.cos(a)*1500);if(i<n){const q=i*2;ix.push(q,q+1,q+2,q+1,q+3,q+2);}}
    g.setAttribute('position',new Float32BufferAttribute(p,3));g.setIndex(ix);const m=new Mesh(g,new MeshBasicMaterial({color:'#88aaaa',fog:false,side:DoubleSide,depthWrite:false}));m.frustumCulled=false;m.renderOrder=-8;return m;})();sc.add(ridge);

  /* materials */
  const btx=ballastTex(),gtx=glowTex(),mLand=new MeshLambertMaterial({vertexColors:true}),mGlow=new MeshBasicMaterial({vertexColors:true}),mBal=new MeshLambertMaterial({map:btx}),mWire=new LineBasicMaterial({color:'#3a4048'}),
    mTrain=new MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.08}),mTw=new MeshBasicMaterial({vertexColors:true,transparent:true,blending:AdditiveBlending,depthWrite:false,fog:false}),mGlass=new MeshStandardMaterial({vertexColors:true,roughness:.07,metalness:.35}),mLed=new MeshBasicMaterial({color:'#ffffff'}),tailOff=new MeshBasicMaterial({color:'#4a1a1c'}),mHalo=new PointsMaterial({map:gtx,color:'#ffe3a8',size:5,transparent:true,blending:AdditiveBlending,depthWrite:false}),
    mSpill=new MeshBasicMaterial({color:'#ffca7a',transparent:true,opacity:0,blending:AdditiveBlending,depthWrite:false}),lampF=new MeshBasicMaterial({color:'#ffffff'}),lampR=new MeshBasicMaterial({color:'#ff3333'}),mSign=[];
  btx.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());

  if(!Q.saver){const e=envTex();mTrain.envMap=mGlass.envMap=e;mTrain.roughness=.34;}

  /* ---- route ---- */
  let key='',M=1000,stS=[],rg=[],br=[],seed=0;
  /* M: 3D metres for one app km. 1000, unless the quest is so short that the ride runs faster than a real train could. */
  function route(){key=G.key;tint=-1;cw={i:-1,ti:-1e3,T:0};M=1000*Math.min(1,150/(G.tot/Math.max(.01,G.Lh||1)));stS=G.st.map(x=>({s:x[2]*M,en:x[0],mr:x[1]}));rg=G.rg.map(x=>[x[0]*M,RG[RN[x[1]]||x[1]]||RG.plains]);
    br=(G.br||[]).map(x=>{const L=clamp(x[1]*1000,160,900);return[x[0]*M-L/2,x[0]*M+L/2];}).filter(b=>!stS.some(t=>t.s>b[0]-260&&t.s<b[1]+260));seed=hash(G.st.length,Math.round(G.tot*10))*1e6|0;
    {const e=G.st[G.st.length-1];if(mLed.map)mLed.map.dispose();mLed.map=ledTex(e[0],e[1]);mLed.needsUpdate=true;}
    $('[data-tk]').innerHTML=G.st.slice(1,-1).map(x=>`<u style="left:${(x[2]/G.tot*100).toFixed(2)}%"></u>`).join('');$('[data-rt]').textContent=G.st[0][0]+' → '+G.st[G.st.length-1][0];}
  /* [region, neighbour, how much of the neighbour 0–0.5] */
  const regAt=s=>{let i=0;while(i<rg.length-1&&rg[i+1][0]<=s)i++;const a=rg[i][1],n=rg[i+1],p=rg[i-1],T=280;
    if(n&&n[0]-s<T)return[a,n[1],.5*(1-(n[0]-s)/T)];if(p&&s-rg[i][0]<T)return[a,p[1],.5*(1-(s-rg[i][0])/T)];return[a,a,0];};
  const of=(g,k)=>lerp(g[0][k],g[1][k],g[2]);
  const river=s=>{let d=0;for(const b of br)d=Math.max(d,smooth(b[0]-70,b[0]+8,s)*(1-smooth(b[1]-8,b[1]+70,s)));return d;};
  /* height of the ground, metres from the rail top */
  function H(s,x,g){g=g||regAt(s);const a=Math.abs(x),rr=of(g,'r'),ll=of(g,'l'),sea=of(g,'sea');let y=-.9;
    if(x>13)y+=smooth(13,rr>40?190:130,x)*rr*(.25+1.1*fbm(s/210,x/170+3));else if(x<-31)y+=smooth(31,ll<0?170:150,a)*ll*(.25+1.1*fbm(s/230+40,x/180));
    if(a>330)y+=smooth(330,820,a)*of(g,'far')*fbm(s/420+9,x/400)*(x>0?1-sea:1);
    if(sea&&x>32)y=lerp(y,-6,smooth(34,60+14*noise(s/70,5),x)*sea);
    const v=river(s);if(v)y=lerp(y,-15+(a>300?6:0),v);return y;}

  /* ---- chunks of land ---- */
  const chunks=new Map();
  function P(c,s,x,y){const d=Cd(s),n=Math.hypot(1,d);return[Cx(s)-c.cx+x/n,y,-(s-c.s0)+x*d/n];}
  function frame(c,s,x,y,rot=0){const p=P(c,s,x,y),a=Math.atan2(Cd(s),1)+rot;return{x:p[0],y:p[1],z:p[2],rx:Math.cos(a),rz:Math.sin(a)};}
  /* a strip along the track between two points of its cross-section; right-to-left faces up */
  function sweep(b,c,s0,s1,A,E,k,step=15){const n=Math.max(1,Math.ceil((s1-s0)/step));for(let i=0;i<n;i++){const a=lerp(s0,s1,i/n),e=lerp(s0,s1,(i+1)/n);b.quad(P(c,e,...A),P(c,e,...E),P(c,a,...E),P(c,a,...A),k);}}
  function build(i){const c={i,s0:i*CH,cx:Cx(i*CH),g:new Group(),own:[]},s0=c.s0,s1=s0+CH,b=new B(),g=new B(),w=[],halo=[],r=rng(seed+i*7919),mid=regAt(s0+CH/2),wR=r()<mid[2]?mid[1]:mid[0];
    const near=stS.filter(t=>t.s+PLH+60>s0&&t.s-PLH-60<s1),own=q=>(c.own.push(q),q);
    /* ground */
    const hs=[],sand=col('#e2cf9c'),rock=col('#7d7866'),bank=col('#8d8560');for(let k=0;k<=ST;k++){const s=s0+CH*k/ST,q=regAt(s);hs.push(XS.map(x=>P(c,s,x,H(s,x,q))));}
    for(let k=0;k<ST;k++){const s=s0+CH*(k+.5)/ST,q=regAt(s),rv=river(s),se=of(q,'sea');for(let j=0;j<XS.length-1;j++){const x=(XS[j]+XS[j+1])/2,a=hs[k][j],d=hs[k][j+1],e=hs[k+1][j+1],f=hs[k+1][j],R0=hash(i*ST+k,j+50)<q[2]?q[1]:q[0];
      const fi=R0.fld&&Math.abs(x)>28&&hash(Math.floor(s/45),j*3+1)<R0.fld?hash(Math.floor(s/60),j+9):hash(i*ST+k,j),ym=(a[1]+d[1]+e[1]+f[1])/4,sl=Math.max(Math.abs(a[1]-d[1])/(XS[j+1]-XS[j]),Math.abs(a[1]-f[1])/15);
      let kk=shade(col(R0.g[fi*R0.g.length|0]),.93+hash(i*ST+k,j+7)*.14);
      if(se>.5&&x>28&&ym<-1.3)kk=shade(sand,.95+hash(k,j)*.08);else if(rv>.15)kk=bank;else if(sl>1.15)kk=mix3(rock,kk,.35+hash(k+i*ST,j)*.4);else if(x>-14&&x<18)kk=shade(kk,.9);
      b.up(a,d,e,f,kk);}}
    /* sea, rivers and bridges */
    if(of(mid,'sea')>.05){for(let k=0;k<ST;k++)for(const[x0,x1]of[[38,80],[80,200],[200,420],[420,900]]){const a=s0+CH*k/ST,e=a+CH/ST;b.up(P(c,a,x0,-2.5),P(c,a,x1,-2.5),P(c,e,x1,-2.5),P(c,e,x0,-2.5),shade(col(x0<50?'#58b3b4':x0<120?'#2f93a8':'#1f7596'),.94+hash(i*ST+k,x0)*.13));}
      if(r()<.45){const f=frame(c,s0+r()*CH,170+r()*260,-2.5,r()*6),t=[at(f,0,1.2,-2.5),at(f,0,1.2,3),at(f,0,8,0)],k=col('#f5f0e4');b.box(f,-1.1,1.1,0,1,-4,4,col(pick(['#b8433a','#2f5f8f','#e0a63a'],r)));b.tri(t[0],t[1],t[2],k);b.tri(t[1],t[0],t[2],k);}}
    for(const q of br){const a=Math.max(q[0]-60,s0),e=Math.min(q[1]+60,s1);if(e<=a)continue;for(const[x0,x1]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])b.up(P(c,a,x0,-12),P(c,a,x1,-12),P(c,e,x1,-12),P(c,e,x0,-12),shade(col('#3f86a0'),.95+hash(i,x0)*.1));
      const a2=Math.max(q[0]-30,s0),e2=Math.min(q[1]+30,s1),st=col('#6f7c8a');if(e2<=a2)continue;
      for(const x of[0,4.7]){sweep(b,c,a2,e2,[x+2,-2.6],[x+2,-.3],st);sweep(b,c,a2,e2,[x-2,-.3],[x-2,-2.6],st);sweep(b,c,a2,e2,[x-2,-2.6],[x+2,-2.6],st);}
      for(const x of[-2.6,7.3]){sweep(b,c,a2,e2,[x+.06,.75],[x-.06,.75],col('#c7ced6'));sweep(b,c,a2,e2,[x+.05,.65],[x+.05,.75],st);sweep(b,c,a2,e2,[x-.05,.75],[x-.05,.65],st);}
      for(let s=Math.ceil(a2/30)*30;s<e2;s+=30)b.box(frame(c,s,2.35,0),-4.4,4.4,-15,-2.6,-1.1,1.1,col('#b9b2a4'));
      for(let s=Math.ceil(a2/5)*5;s<e2;s+=5)for(const x of[-2.6,7.3])b.box(frame(c,s,x,0),-.05,.05,-.4,.75,-.05,.05,st);}
    /* trackbed, rails, masts and wires */
    {const p=[],n=[],u=[],K=8,X=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(const ox of[0,4.7])for(let k=0;k<K;k++){const a=s0+CH*k/K,e=a+CH/K;for(let j=0;j<3;j++){const q=X[j],t=X[j+1];
        for(const[s,z]of[[a,q],[a,t],[e,t],[a,q],[e,t],[e,q]]){p.push(...P(c,s,ox+z[0],z[1]));n.push(j===0?-.5:j===2?.5:0,j===1?1:.86,0);u.push(z[2],(s-s0)/2.4);}}}
      const q=own(new BufferGeometry());q.setAttribute('position',new Float32BufferAttribute(p,3));q.setAttribute('normal',new Float32BufferAttribute(n,3));q.setAttribute('uv',new Float32BufferAttribute(u,2));const m=new Mesh(q,mBal);m.receiveShadow=true;c.g.add(m);}
    const rail=col('#9aa0a6'),rs=col('#6e5a4a'),mk=col('#8d959e'),ins=col('#7a3b2c');for(const x of[-.84,.84,3.86,5.54]){sweep(b,c,s0,s1,[x+.04,0],[x-.04,0],rail);sweep(b,c,s0,s1,[x+.04,-.17],[x+.04,0],rs);sweep(b,c,s0,s1,[x-.04,0],[x-.04,-.17],rs);}
    for(const s of[s0+30,s0+90]){const q=stS.some(t=>Math.abs(t.s-s)<PLH+8);for(const[x,d]of[[q?-9.3:-3.3,0],[q?13.6:8,4.7]]){const f=frame(c,s,x,0),sg=Math.sign(d-x),L=Math.abs(d-x),arm=(y,h)=>b.box(f,sg>0?.1:-L-.2,sg>0?L+.2:-.1,y,y+h,-.04,.04,mk);
      b.box(f,-.13,.13,-1.4,7.9,-.13,.13,mk);arm(7.05,.08);arm(5.85,.06);b.box(f,sg>0?.2:-.65,sg>0?.65:-.2,6.94,7.24,-.09,.09,ins);}}
    for(const x of[0,4.7])for(const a of[s0+30,s0+90])for(let j=0;j<6;j++){const u0=j/6,u1=(j+1)/6,sa=a+60*u0,sb=a+60*u1,sag=u=>7.1-4*u*(1-u)*1.05,um=(u0+u1)/2;w.push(...P(c,sa,x,sag(u0)),...P(c,sb,x,sag(u1)),...P(c,sa,x,5.53),...P(c,sb,x,5.53),...P(c,(sa+sb)/2,x,sag(um)),...P(c,(sa+sb)/2,x,5.53));}
    /* stations */
    for(const t of near){const a=Math.max(t.s-PLH,s0),e=Math.min(t.s+PLH,s1);
      if(e>a){const pv=col('#c9c2b4'),wl=col('#9d968a'),cn=col('#5b7f9d'),un=col('#dfe6ea');
        for(const[x0,x1,left]of[[-9.8,-1.78,1],[6.48,14.2,0]]){sweep(b,c,a,e,[x1,.82],[x0,.82],pv);sweep(b,c,a,e,[x1,-1],[x1,.82],wl);sweep(b,c,a,e,[x0,.82],[x0,-1],wl);{const y=left?x1-.75:x0+.6;sweep(b,c,a,e,[y+.16,.835],[y,.835],col('#f2c230'));}
          const c0=left?x0-.4:x0+.75,c1=left?x1-.75:x1+.4,cm=(c0+c1)/2,lo=Math.max(a,t.s-95),hi=Math.min(e,t.s+95);
          if(hi>lo){sweep(b,c,lo,hi,[c1,4.75],[cm,5.25],cn);sweep(b,c,lo,hi,[cm,5.25],[c0,4.75],cn);sweep(b,c,lo,hi,[cm,5.13],[c1,4.63],un);sweep(b,c,lo,hi,[c0,4.63],[cm,5.13],un);sweep(b,c,lo,hi,[c1+.01,4.5],[c1+.01,4.78],un);sweep(b,c,lo,hi,[c0-.01,4.78],[c0-.01,4.5],un);}
          for(let s=Math.ceil(a/15)*15;s<e;s+=15){if(Math.abs(s-t.s)<96){const f=frame(c,s,cm,.82);b.box(f,-.14,.14,0,4.3,-.14,.14,un);b.box(f,-2.6,2.6,3.75,3.87,-.06,.06,un);g.box(f,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]);halo.push(...P(c,s,cm-1.3,4.3));if(Math.round(s/15)%2)b.box(frame(c,s+6,cm,.82),-.35,.35,.05,.5,-1.2,1.2,col('#3f6f8f'));}
            else if(!left||s<t.s||s>t.s+120){const f=frame(c,s,(x0+x1)/2,.82);b.box(f,-.07,.07,0,4.6,-.07,.07,mk);g.box(f,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]);halo.push(...P(c,s,(x0+x1)/2,5.2));}}}
        const n=Math.round((e-a)/5*(Q.saver?.5:1));for(let k=0;k<n;k++){const q=a+r()*(e-a),x=r()<.72?-3.1-r()*5:7.9+r()*5;if(x>0||q<t.s+84)person(b,frame(c,q,x<0?Math.min(x,-7.2):x,.82,r()*6.28),r);}} // the arrival camera stands past +84
      if(t.s>=s0&&t.s<s1){const big=wR===RG.city,f=frame(c,t.s-18,-17.5,-.9),k=col(big?'#e9d9b8':'#f0e4c8'),h=big?11:6,L=big?34:20;b.box(f,-5.5,5.5,0,h,-L,L,k);b.gable(f,-6.4,6.4,h,3,-L-1,L+1,col('#a6492f'),k);b.box(f,5.5,6.6,h*.45,h*.45+.3,-L,L,col('#5b7f9d'));
        for(let z=-L+2;z<L-2;z+=4)for(let y=1.2;y<h-1.5;y+=3.6)pane(g,f,5.54,1,y,y+1.9,z,z+1.7,r()<.8?1:.3);}
      /* name boards: along the platforms, and facing an arriving train */
      const B4=[[t.s-88,-8.9,1],[t.s-88,13.4,-1],[t.s-20,13.4,-1],[t.s+46,-8.9,1],[t.s+46,13.4,-1],[t.s-122,-5.8,0],[t.s+126,-5.8,0]].filter(q=>q[0]>=s0&&q[0]<s1);
      if(B4.length){const tx=own(signTex(t.en,t.mr)),mt=own(new MeshLambertMaterial({map:tx,emissive:'#ffffff',emissiveMap:tx,emissiveIntensity:0})),pg=own(new PlaneGeometry(4.6,1.44));mSign.push(mt);
        for(const[q,x,ry]of B4){const f=frame(c,q,x,.82);for(const bk of[0,Math.PI]){const m=new Mesh(pg,mt);m.rotation.y=ry*Math.PI/2-Math.atan2(f.rz,f.rx)+bk;m.position.set(f.x+Math.sin(m.rotation.y)*.02,2.95,f.z+Math.cos(m.rotation.y)*.02);c.g.add(m);}for(const d of[-2.1,2.1])ry?b.box(f,-.06,.06,0,2.8,d-.06,d+.06,mk):b.box(f,d-.06,d+.06,0,2.8,-.16,-.05,mk);}}}
    /* plants and buildings, clear of the track, stations and bridges */
    const sd=of(mid,'sea')>.1,free=(s,x,m)=>{if(river(s)>.02)return false;if(x>-34-m&&x<20+m&&near.some(q=>Math.abs(q.s-s)<PLH+25))return false;return x<-33-m||x>14.5+m;};
    const spotAt=(m,rng2)=>{for(let k=0;k<6;k++){const s=s0+r()*CH,q=r(),x=r()<.5?-(33.1+m+q*q*rng2):14.6+m+q*q*(sd?16:rng2);if(free(s,x,m))return[s,x];}return null;};
    const tn=Math.round(of(mid,'tr')*dens*(near.length?.7:1));
    for(let k=0;k<tn;k++){const q=spotAt(1.5,wR.tr>100?330:260);if(q)tree(b,...P(c,q[0],q[1],H(...q)-.15),wR,r()<wR.palm,r,Math.abs(q[1])>90);}
    for(let k=0;k<26*dens;k++){const q=spotAt(0,50);if(q)bush(b,...P(c,q[0],q[1],H(...q)-.1),wR,r);}
    for(let k=0;k<70*dens;k++){const s=s0+r()*CH,x=r()<.75?-6.6-r()*24:11.4+r()*5;if(river(s)>.02||near.some(q=>Math.abs(q.s-s)<PLH+25))continue;const[X,Y,Z]=P(c,s,x,H(s,x)-.05),kk=shade(col(pick(wR.lf,r)),1+r()*.5),h=.3+r()*.5; // grass
      for(let j=0;j<3;j++){const a=r()*6.28,dx=Math.cos(a)*.35,dz=Math.sin(a)*.35,t=[X+dx*1.4,Y+h,Z+dz*1.4];b.tri([X-dz*.4,Y,Z+dx*.4],[X+dz*.4,Y,Z-dx*.4],t,kk,[0,1,0]);b.tri([X+dz*.4,Y,Z-dx*.4],[X-dz*.4,Y,Z+dx*.4],t,kk,[0,1,0]);}}
    for(let k=0,n=wR.hs*(.5+r());k<n;k++){const q=spotAt(6,120);if(q)house(b,g,frame(c,q[0],q[1],H(...q),(r()-.5)*.9+(r()<.5?0:1.57)),r);}
    for(let k=0;k<wR.tw*(Q.saver?.5:1);k++){const q=spotAt(12,260);if(q)tower(b,g,frame(c,q[0],q[1],H(...q),(r()-.5)*.3),r);}
    if(wR===RG.city&&!near.length&&!br.some(q=>q[1]+80>s0&&q[0]-80<s1))for(const x of[-31,13.2]){const k=col('#b3a994');sweep(b,c,s0,s1,[x+.12,-1],[x+.12,1.1],k,30);sweep(b,c,s0,s1,[x-.12,1.1],[x-.12,-1],k,30);sweep(b,c,s0,s1,[x+.12,1.1],[x-.12,1.1],shade(k,1.1),30);}
    {const m=new Mesh(own(b.geo()),mLand);m.castShadow=m.receiveShadow=true;c.g.add(m);}if(!g.empty)c.g.add(new Mesh(own(g.geo()),mGlow));
    const line=(a,T,m)=>{const l=own(new BufferGeometry());l.setAttribute('position',new Float32BufferAttribute(a,3));c.g.add(new T(l,m));};line(w,LineSegments,mWire);if(halo.length&&!Q.saver)line(halo,Points,mHalo);
    sc.add(c.g);chunks.set(i,c);}
  function drop(c){sc.remove(c.g);for(const q of c.own){q.dispose();const i=mSign.indexOf(q);if(i>=0)mSign.splice(i,1);}chunks.delete(c.i);}
  /* keep the chunks around s, nearest first; max: how many to build in this frame */
  function keep(s,max){const a=Math.floor((s-BH)/CH),e=Math.floor((s+AH)/CH),m=Math.floor(s/CH);for(const c of[...chunks.values()])if(c.i<a-1||c.i>e+1)drop(c);
    for(let d=0,n=0;d<=e-m&&n<max;d++)for(const i of d?[m+d,m-d]:[m])if(i>=a&&i<=e&&!chunks.has(i)&&n<max){build(i);n++;}}

  /* ---- train: eight cars ---- */
  const NC=8,TL=NC*CL+(NC-1)*CG,cars=[],trash=[],bin=q=>(trash.push(q),q);
  const fine=!Q.saver,bgs=[],gates=[],mBog=new MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:.2}),L0=livery(o.livery)(1-.285),lum=L0[0]*.3+L0[1]*.59+L0[2]*.11,hasName=o.livery.wy2==null&&1-o.livery.wy-o.livery.wh>.36,
    mName=new MeshStandardMaterial({map:hasName?bin(nameTex(lum>.35?'#10204a':'#f6f8fb')):null,transparent:true,depthWrite:false,roughness:.5});
  {const set=k=>{const m=(b,mt,sh)=>b.empty?null:[bin(b.geo()),mt,sh];return{m:[m(k.body,mTrain,1),m(k.det,mTrain,0),m(k.gls,mGlass,0),m(k.glow,mTw,-1),k.led.length?[bin(decals(k.led,.024)),mLed,-1]:null,hasName&&k.name.length?[bin(decals([1,-1].map(g=>[g,k.name[0][0],k.name[0][1],Y0+.24*HB,Y0+.33*HB]),.012)),mName,-1]:null].filter(Boolean),
      r:bin(k.doorR.geo()),l:bin(k.doorL.geo()),h:k.lamp.empty?null:bin(k.lamp.geo()),t:k.tail.empty?null:bin(k.tail.geo()),bg:k.bg,dz:k.dz};},A=set(coach(o.livery,true,fine)),C=set(coach(o.livery,false,fine)),pg=bin(panto().geo());
    const gg=bin(gangway(fine).geo()),sp=bin(new PlaneGeometry(3.2,CL-2));sp.rotateX(-Math.PI/2);
    for(let i=0;i<NC;i++){const last=i===NC-1,q=i===0||last?A:C,g=new Group(),f=new Group(),mk=(geo,mt,sh)=>{const x=new Mesh(geo,mt);x.castShadow=sh>0;x.receiveShadow=sh>=0;f.add(x);return x;};
      for(const m of q.m)mk(...m);const dr=mk(q.r,mTrain,1),dl2=mk(q.l,mTrain,1);if(q.h)mk(q.h,i?lampR:lampF,-1);if(q.t)mk(q.t,i?lampR:tailOff,-1);if(i===2||i===5)mk(pg,mTrain,1);
      if(last)f.rotation.y=Math.PI;g.add(f);if(!last){const x=new Mesh(gg,mTrain);x.castShadow=x.receiveShadow=true;x.position.z=CL/2+CG/2;g.add(x);}
      for(const x of[-3.5,3.5]){const l=new Mesh(sp,mSpill);l.position.set(x,-.12,0);g.add(l);}
      sc.add(g);const c={g,d:last?dr:dl2,off:TL/2-CL/2-i*(CL+CG)};cars.push(c);for(const z of q.bg)bgs.push([c,last?-z:z]);for(const z of q.dz)gates.push(c.off-(last?-z:z));}}
  /* bogies and wheels: two shapes drawn 16 and 32 times; the wheels turn with the distance covered */
  const iB=new InstancedMesh(bin(bogie(fine).geo()),mBog,bgs.length),iW=new InstancedMesh(bin(wheelset(fine?28:14).geo()),mBog,bgs.length*2),m1=new Matrix4(),m2=new Matrix4();let spin=0;
  for(const x of[iB,iW]){x.frustumCulled=false;x.receiveShadow=true;sc.add(x);trash.push(x);}trash.push(mBog,mName,mGlass,mLed,tailOff);
  function roll(ds){if(ds>0&&ds<20)spin=(spin+Math.min(ds/WR,.42))%6.2832; // never more than .42 of a turn's radian per frame: faster would look like standing still or turning back
    m2.makeRotationX(-spin);bgs.forEach(([c,z],i)=>{const a=c.g.rotation.y,sn=Math.sin(a),cs=Math.cos(a),p=c.g.position;m1.makeRotationY(a).setPosition(p.x+sn*z,0,p.z+cs*z);iB.setMatrixAt(i,m1);
      for(const e of[0,1]){const q=z+(e?WB:-WB);m1.makeRotationY(a).setPosition(p.x+sn*q,WR,p.z+cs*q).multiply(m2);iW.setMatrixAt(i*2+e,m1);}});iB.instanceMatrix.needsUpdate=iW.instanceMatrix.needsUpdate=true;}
  /* ---- passengers: the same order as the 2D view. They wait, the doors open, people get off first, then the queue boards one by one.
     Everything follows from ti, the seconds since the train stopped, so opening 3D in the middle of a halt shows the right moment. ---- */
  const DO=3.4,PPL=[]; // doors are open DO seconds after the stop
  {const step=Q.saver?2:1;for(let d=0;d<gates.length;d+=step)for(let k=0;k<7;k++)PPL.push([d,k]);}
  const part=f=>{const b=new B();f(b);return bin(b.geo());},W1=[1,1,1],mP=new MeshLambertMaterial({vertexColors:true}),mkI=(geo,n)=>{const m=new InstancedMesh(geo,mP,n);m.frustumCulled=false;m.castShadow=!Q.saver;m.visible=false;m.setColorAt(0,new Color());sc.add(m);trash.push(m);return m;},
    pB=mkI(part(b=>{b.box(ID,-.2,.2,.8,1.4,-.12,.12,W1);b.box(ID,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5]);}),PPL.length),
    pH=mkI(part(b=>{cylY(b,0,0,1.46,1.66,.105,8,W1);cylY(b,0,.02,1.6,1.73,.115,8,[.09,.07,.07]);}),PPL.length),
    pL=mkI(part(b=>b.box(ID,-.075,.075,-.8,.02,-.085,.085,W1)),PPL.length*2),pA=mkI(part(b=>{b.box(ID,-.05,.05,-.56,0,-.06,.06,W1);}),PPL.length*2),
    pG=mkI(part(b=>{b.box(ID,-.17,.17,.1,.62,-.11,.11,W1);b.box(ID,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4]);}),PPL.length),pAll=[pB,pH,pL,pA,pG];trash.push(mP);
  let cw={i:-1,ti:-1e3,T:0},mh=new Matrix4(),mz=new Matrix4().makeScale(0,0,0),tint=-1;
  function folk(rt){
    /* which station, and how long since we stopped there */
    if(G.halt>=0||G.done){const i=G.done?G.st.length-1:G.halt,T=G.done?1e3:G.wait?G.wait*3600:60;if(cw.i!==i||!cw.in)cw={i,ti:G.done?(v>1?0:1e3):T-G.left*3600,T,in:1};else cw.ti=G.done?cw.ti+rt:T-G.left*3600;}
    else{cw.in=0;let i=-1,q=520;stS.forEach((t,k)=>{const d=Math.abs(t.s-s);if(d<q&&(!G.stops||G.stops[k])){q=d;i=k;}});if(i!==cw.i)cw={i,ti:i>=0&&stS[i].s<s-2?1e3:-1e3,T:60};else if(cw.ti>-999)cw.ti+=rt;}
    const on=cw.i>=0&&Math.abs(stS[cw.i].s-s)<520&&mode!==3;for(const m of pAll)m.visible=on;if(!on)return;
    const i=cw.i,S0=stS[i].s,ti=cw.ti,nw=tint!==i,ce=new Color(),C=h=>{const c=col(h);return ce.setRGB(c[0],c[1],c[2]);};
    PPL.forEach(([d,k],n)=>{const R=j=>hash(i*131+d*17+k*5,j),nA=i===0?0:1+Math.floor(hash(i*7+d,3)*3),nB=i===stS.length-1?0:1+Math.floor(hash(i*5+d,8)*4),out=k<3,j=out?k:k-3,
        g=clamp((cw.T-DO-4)/(1+nA+nB*1.1+1),.25,1),qd=S0+gates[d],sg=hash(i,d)<.5?1:-1;
      if(nw){pB.setColorAt(n,C(SHIRT[R(1)*SHIRT.length|0]));pH.setColorAt(n,C(SKIN[R(2)*SKIN.length|0]));const l=C(['#2b3240','#3d3a36','#4a5568','#6a3a4a'][R(3)*4|0]);pL.setColorAt(n*2,l);pL.setColorAt(n*2+1,l);const a=C(SHIRT[R(1)*SHIRT.length|0]).multiplyScalar(.88);pA.setColorAt(n*2,a);pA.setColorAt(n*2+1,a);pG.setColorAt(n,C(['#1f2a38','#7a2e2e','#2f5d50','#5b4a7a'][R(4)*4|0]));}
      /* where this person is at time t: [metres along the route, metres across, height] or null when not to be seen */
      const at=t=>{if(out){if(j>=nA)return null;const a=t-DO-.3-j*g;if(a<0)return null;const ex=S0-18+(R(5)-.5)*9,ln=-3.7-R(6)*.6,sp=1.15+R(7)*.4;
          if(a<1){const f=a;return[qd+(R(8)-.5)*.3,lerp(-1,-2.7,f),f<.42?1.1:.82];}
          const L1=2.2/sp,b=a-1;if(b<L1){const f=b/L1;return[lerp(qd,qd+Math.sign(ex-qd)*1.4,f),lerp(-2.7,ln,f),.82];}
          const q0=qd+Math.sign(ex-qd)*1.4,d2=Math.abs(ex-q0),e=(b-L1)*sp;if(e<d2)return[q0+Math.sign(ex-q0)*e,ln,.82];const z=e-d2;return z<5?[ex,ln-z,.82]:null;}
        if(j>=nB)return null;const pr=(t-DO-.3-(nA+.4)*g)/(1.1*g),pg=pr<=0?0:Math.floor(pr)+smooth(0,.5,pr%1),file=r=>[qd+sg*(.75+r*.68),-2.75-(r%2)*.1,.82],rank=j-Math.min(pg,j);
        if(pr>j){const f=pr-j;if(f>=1)return null;const a=file(0);return f<.45?[lerp(a[0],qd,f/.45),lerp(a[1],-2.45,f/.45),.82]:[qd,lerp(-2.45,-.9,(f-.45)/.55),f>.62?1.1:.82];}
        const w=smooth(-3,2.2,t),a=file(rank);return[lerp(qd+(R(9)-.5)*5,a[0],w),lerp(-3.1-R(10)*1.5,a[1],w),.82];};
      const A=at(ti);if(!A||Math.abs(A[0]-s)>420){for(const m of[pB,pH,pG])m.setMatrixAt(n,mz);for(const m of[pL,pA]){m.setMatrixAt(n*2,mz);m.setMatrixAt(n*2+1,mz);}return;}
      const E=at(ti+.12),p=wp(A[0],A[1],A[2]+cars[0].g.position.y*0),e=E&&wp(E[0],E[1],0),mv=e?Math.hypot(e.x-p.x,e.z-p.z)/.12:1,go=mv>.15,h=.9+R(11)*.16,yaw=e&&go?Math.atan2(e.x-p.x,e.z-p.z):Math.PI/2+(ti<-2?(R(12)-.5)*2.4:0),sw=go?Math.sin(tm*7.5+n)*.5:0;
      m1.makeRotationY(yaw).scale({x:h,y:h,z:h}).setPosition(p.x,p.y,p.z);pB.setMatrixAt(n,m1);pH.setMatrixAt(n,m1);
      for(const q of[0,1]){const z=q?-1:1;m2.makeRotationX(sw*z).setPosition(z*.1,.8,0);mh.multiplyMatrices(m1,m2);pL.setMatrixAt(n*2+q,mh);m2.makeRotationX(-sw*z*.8).setPosition(z*.255,1.37,0);mh.multiplyMatrices(m1,m2);pA.setMatrixAt(n*2+q,mh);}
      if(R(13)<.5){m2.makeTranslation(.36,0,go?-.25:0);mh.multiplyMatrices(m1,m2);pG.setMatrixAt(n,mh);}else pG.setMatrixAt(n,mz);});
    tint=i;for(const m of pAll){m.instanceMatrix.needsUpdate=true;if(nw)m.instanceColor.needsUpdate=true;}}
  const beam=new Mesh(bin(new PlaneGeometry(9,9)),bin(new MeshBasicMaterial({map:gtx,color:'#fff1cf',transparent:true,opacity:0,blending:AdditiveBlending,depthWrite:false})));sc.add(beam);

  /* ---- cameras: 0 chase, 1 front, 2 side, 3 aerial, 4 orbit ---- */
  let s=0,v=0,doors=0,mode=0,bl=1,from=null,dn='auto',dl=null,gw=0,last=0,raf=0,dead=false,hudT=0,tm=0,W=0,Hh=0,dp=0,first=true,shM=-1,sPrev=0,idle=0,pH0=0,lift=0;
  const DEF=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30}],orb=DEF.map(q=>({...q}));
  const wp=(q,x,y)=>{const d=Cd(q),n=Math.hypot(1,d);return new Vector3(Cx(q)-Cx(s)+x/n,y,-(q-s)+x*d/n);};
  const nearSt=()=>{let q=1e9;for(const t of stS)q=Math.min(q,Math.abs(t.s-s));return 1-smooth(120,340,q);}; // 1 at a station, 0 away from one
  function pose(m){const nose=s+TL/2,port=W<Hh,k0=nearSt();let O=orb[m];
    /* at stations the chase camera swings round to the front, clear of the canopies, unless the user has turned it */
    if(m===0&&k0>0&&O.yaw===DEF[0].yaw&&O.pit===DEF[0].pit)O={yaw:lerp(O.yaw,2.86,k0),pit:lerp(O.pit,.05,k0),d:lerp(O.d,27,k0)};
    if(m===1){const a=wp(nose-.2,0,3.05),b=wp(nose+70,0,2.2-O.pit*40),h=Math.atan2(b.x-a.x,a.z-b.z)+O.yaw;return{p:a,t:new Vector3(a.x+Math.sin(h)*70,b.y,a.z-Math.cos(h)*70),f:port?72:58};}
    if(m===2){const k=1-k0,n=clamp(O.d),c=s+lerp(TL/2-53,lerp(TL/2-2*CL-1.5*CG-1,TL*(port?.36:.28),k),smooth(.25,.9,O.d)); // at a station: two doors side by side; close up: a bogie
      return{p:wp(c+lerp(2,lerp(-2.5,4,k),n),-Math.max(3.4,lerp(6.3,17,k)*O.d),lerp(1.5,lerp(2.75,3.3,k),n)),t:wp(c+lerp(2,lerp(1.2,port?1:8,k),n)+O.yaw*40,0,lerp(1.2,1.9,n)-O.pit*14),f:port?lerp(74,66,k):lerp(66,52,k)};}
    const tg=m===3?wp(s+TL*.18,0,0):m===4?wp(lerp(nose-10,s,smooth(60,230,O.d)),0,1.9):wp(nose-13,0,2.4),h=Math.atan2(Cd(nose-13),1)+O.yaw+Math.PI,d=O.d*(port?m===3?1.25:1.12:1),cp=Math.cos(O.pit);
    const p=new Vector3(tg.x+Math.sin(h)*cp*d,tg.y+Math.sin(O.pit)*d,tg.z-Math.cos(h)*cp*d),cs=s-p.z;p.y=Math.max(p.y,H(cs,p.x+Cx(s)-Cx(cs))+1.6,k0>.5&&m===4?2.6:.75); // stay above the ground
    if(m===0){tg.y+=1.2;tg.x-=Math.sin(h)*7*cp;tg.z+=Math.cos(h)*7*cp;}tg.y-=d*(port?.12:.05);return{p,t:tg,f:port?60:48};}
  const cT=new Vector3(),C1=new Color(),C2=new Color();
  function light(dt){const T=G.T||{dl:1,gw:0,fr:.5},td=dn==='day'?1:dn==='night'?0:T.dl,tg=dn==='auto'?T.gw*Math.min(1,T.dl*3+.25):0;
    if(dl===null){dl=td;gw=tg;}else{const k=Q.reduced?1:1-Math.exp(-dt*2.2);dl+=(td-dl)*k;gw+=(tg-gw)*k;}
    const n=1-dl,a=(dn==='auto'?clamp(T.fr,.04,.96):.36)*Math.PI;
    U.top.value.set('#050a1f').lerp(C1.set('#2f7fd0'),dl).lerp(C1.set('#4a5f9c'),gw*.6);U.hor.value.set('#1b2a4a').lerp(C1.set('#c6dff0'),dl).lerp(C1.set('#f3b184'),gw*.75);U.sunC.value.set('#fff0d0').lerp(C1.set('#ff9a4a'),gw).multiplyScalar(dl);U.nt.value=n;U.tm.value=tm;
    U.sd.value.set(-Math.cos(a)*.9,Math.max(.06,Math.sin(a)*.95),.42).normalize();sc.fog.color.copy(U.hor.value);ridge.material.color.copy(U.hor.value).lerp(C1.set('#050a1f').lerp(C2.set('#5f86a0'),dl),.42);
    const day=dl>.5;sun.color.set(day?'#fff1da':'#9fb6ff').lerp(C1.set('#ffb070'),gw*.7*dl);sun.intensity=day?2.7*smooth(.5,.9,dl)+.05:.75*smooth(.5,.1,dl)+.05;sun.target.position.copy(cT);sun.position.copy(cT).addScaledVector(day?U.sd.value:U.md.value,320);
    hemi.intensity=lerp(.55,1.55,dl);hemi.color.set('#7f97d8').lerp(C1.set('#dcecff'),dl);hemi.groundColor.set('#1d2238').lerp(C1.set('#8f8a68'),dl);
    {const k=nearSt();hemi.intensity+=k*(.35+.75*n);hemi.color.lerp(C1.set('#ffe2b4'),k*n*.6);hemi.groundColor.lerp(C1.set('#a89a80'),k*.5);} // platform lamps
    mGlow.color.setRGB(lerp(1,.13,dl),lerp(1,.2,dl),lerp(1,.36,dl));mTw.color.setRGB(lerp(1,.03,dl),lerp(1,.035,dl),lerp(1,.045,dl));mTrain.envMapIntensity=lerp(.04,.42,dl)*(1-gw*.35);mGlass.envMapIntensity=lerp(.05,.95,dl)*(1-gw*.3);mLed.color.setScalar(lerp(1,.8,dl));mSpill.opacity=.13*n;for(const m of mSign)m.emissiveIntensity=.55*n;
    mWire.color.set('#59627a').lerp(C1.set('#3a4048'),dl);mHalo.opacity=.5*n;stars.material.opacity=smooth(.55,1,n);stars.visible=n>.5;spot.intensity=n*300;beam.material.opacity=.15+.75*n;}

  /* ---- panel ---- */
  function hud(){pH0=bare?0:$('.r3-b').offsetHeight;const g=G,set=(q,t)=>{const e=$(q);if(e.textContent!==t)e.textContent=t;},two=x=>String(x).padStart(2,'0');let l,nx;
    if(g.done){l='Arrived';nx=g.st[g.st.length-1][0];}
    else if(g.halt>=0){const t=Math.max(0,Math.round(g.left*3600));l='Stopped, leaves in '+(t>=3600?Math.floor(t/3600)+' h '+Math.floor(t%3600/60)+' min':Math.floor(t/60)+':'+two(t%60));nx=g.st[g.halt][0];}
    else{const d=Math.max(0,g.nx[2]-g.km);l=`Next stop in ${d<10?d.toFixed(1):Math.round(d)} km`;nx=g.nx[0];}
    set('[data-v]',String(Math.round(g.kmh)));set('[data-nl]',l);set('[data-nx]',nx);set('[data-q]',(g.pct*100).toFixed(1)+'%');const I=g.info||{},mx=I.max||160,p=clamp(g.kmh/mx);set('[data-a]',(I.done||Math.round(g.km))+' km done');set('[data-b]',(I.left||Math.round(Math.max(0,g.tot-g.km)))+' km left');
    dnUi();set('[data-mx]','up to '+mx);$('[data-g]').setAttribute('stroke-dasharray',(p*100).toFixed(1)+' 100');$('[data-h]').style.transform=`rotate(${(180*p-90).toFixed(1)}deg)`;set('[data-st]',I.status||'');set('[data-tr]',I.trip||'');set('[data-al]',I.all||'');$('[data-f]').style.width=(g.km/g.tot*100).toFixed(3)+'%';}
  let det=o.details!=null?o.details:root.clientWidth>900,bare=false,ht=0;
  /* a tap on the scene clears the screen; another tap, Esc or Tab brings the controls back */
  const clean=x=>{bare=x;root.classList.toggle('z',x);const h=$('.r3-h');clearTimeout(ht);h.classList.toggle('y',x);if(x){cv.focus({preventScroll:true});ht=setTimeout(()=>h.classList.remove('y'),2200);}};const detUi=()=>{$('[data-dt]').hidden=!det;$('[data-i]').setAttribute('aria-pressed',det);};
  const isN=()=>dn==='auto'?(G.T?G.T.dl:1)<.5:dn==='night';
  /* auto = the real clock (the default every time 3D opens), then day, then night */
  function dnUi(){const b=$('[data-dn]'),d=new Date(),c=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),k=dn+c;if(b.dataset.k===k)return;b.dataset.k=k;
    b.innerHTML=(dn==='auto'?CLK:dn==='day'?SUN:MOON)+`<span>${dn==='auto'?'Live '+c:dn==='day'?'Day':'Night'}</span>`;b.title=dn==='auto'?'Light follows the real time of day':dn==='day'?'Always day':'Always night';
    b.setAttribute('aria-label',(dn==='auto'?`Light: live time, ${c}. Switch to day`:dn==='day'?'Light: day. Switch to night':'Light: night. Switch to live time'));}
  function setCam(m){idle=3;if(m===mode){Object.assign(orb[m],DEF[m]);return;}from={p:cam.position.clone(),t:cT.clone(),f:cam.fov};bl=Q.reduced?1:0;mode=m;if(m===4&&nearSt()>.5){orb[4].yaw=2.86;orb[4].pit=.06;}root.querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.c===m));}
  function size(){const w=root.clientWidth,h=root.clientHeight,d=Q.dpr();if(!w||!h||w===W&&h===Hh&&d===dp)return;W=w;Hh=h;dp=d;R.setPixelRatio(d);R.setSize(w,h,false);cam.aspect=w/h;}

  /* ---- each frame ---- */
  function tick(t){if(dead)return;raf=requestAnimationFrame(tick);const fps=Q.fps();if(!fps||t-last<1000/fps-3)return;const rt=last?Math.min(.5,(t-last)/1000):0,dt=Math.min(.1,rt);last=t;tm+=dt;
    const n=o.get();if(!n){o.close();return;}G=n;if(G.key!==key){route();first=true;}
    /* follow the app's position: its speed moves us, small errors are eased away, big jumps are taken at once */
    const goal=G.km*M;v+=(G.kmh/3.6*(M/1000)-v)*Math.min(1,dt*4);
    if(first||Math.abs(goal-s)>400){if(first)for(const c of[...chunks.values()])drop(c);s=goal;keep(s,99);$('.r3-l').classList.add('x');first=false;}
    else if(G.halt>=0||G.done)s+=(goal-s)*Math.min(1,dt*3);else{s+=v*dt;s+=(goal-s)*Math.min(1,dt*1.5);}
    keep(s,1);size();
    for(const c of chunks.values())c.g.position.set(c.cx-Cx(s),0,s-c.s0);
    doors+=((G.halt>=0?G.doors:G.done&&cw.in&&cw.ti>2&&cw.ti<60?1:0)-doors)*Math.min(1,dt*6);
    for(const c of cars){const a=wp(s+c.off+8,0,0),b=wp(s+c.off-8,0,0);c.g.position.set((a.x+b.x)/2,v>1?Math.sin(tm*6+c.off)*.012:0,(a.z+b.z)/2);c.g.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);c.d.position.z=doors*1.24;}
    roll(s-sPrev);sPrev=s;folk(rt);
    if(mode===4){idle+=rt;if(!Q.reduced&&!pts.size&&idle>(nearSt()>.5?15:3)){const O=orb[4],k=nearSt(),e=Math.min(1,rt*1.2)*k;O.yaw+=rt*.16*smooth(3,5,idle)*(1-k)+(Math.round((O.yaw-2.86)/6.2832)*6.2832+2.86-O.yaw)*e;O.pit+=(.06-O.pit)*e;}} // drifts round the train until you take over, and again 3 s after you let go; at a station 15 s, and it waits in front, clear of the platform roofs
    const want=pose(mode);if(bl<1&&from){bl=Math.min(1,bl+rt/1.3);const k=bl*bl*(3-2*bl);cam.position.lerpVectors(from.p,want.p,k);cT.lerpVectors(from.t,want.t,k);cam.fov=lerp(from.f,want.f,k);}else{cam.position.copy(want.p);cT.copy(want.t);cam.fov=want.f;}
    lift+=((mode===2?nearSt()*smooth(.25,.9,orb[2].d)*pH0:0)-lift)*(first||Q.reduced?1:Math.min(1,rt*3)); // at a station the side view sits above the panel, so the people show down to their shoes
    cam.lookAt(cT);if(lift>1)cam.setViewOffset(W,Hh,0,lift,W,Hh);else{cam.clearViewOffset();cam.updateProjectionMatrix();}sky.position.set(cam.position.x,0,cam.position.z);stars.position.copy(sky.position);ridge.position.copy(sky.position);
    const fa=30+of(regAt(s),'far')*1.5;ridge.scale.y=ridge.scale.y<5?fa:ridge.scale.y+(fa-ridge.scale.y)*Math.min(1,dt*.4);
    light(rt);if(sun.castShadow&&shM!==mode){shM=mode;const c=sun.shadow.camera,k=mode===3?210:75;c.left=c.bottom=-k;c.right=c.top=k;c.updateProjectionMatrix();}
    const ns=wp(s+TL/2+.1,0,1.7),nt=wp(s+TL/2+60,0,-1);spot.position.copy(ns);spot.target.position.copy(nt);beam.position.copy(ns);beam.lookAt(cam.position);beam.visible=mode!==1&&cam.position.clone().sub(ns).dot(nt.sub(ns))>0;cars[0].g.visible=mode!==1||bl<.85;
    R.render(sc,cam);if(t-hudT>120){hudT=t;hud();}}

  /* ---- input ---- */
  const pts=new Map();let pd=0,tap=null;const orbit=()=>mode===0||mode>=3;
  const turn=(yaw,pit)=>{const O=orb[mode];idle=0;if(orbit()){O.yaw+=yaw;O.pit=clamp(O.pit+pit,mode===3?.2:mode===4?-.04:.03,1.5);}else{O.yaw=clamp(O.yaw-yaw*.5,-.9,.9);O.pit=clamp(O.pit-pit*.4,-.16,.14);}};
  const zoom=f=>{const O=orb[mode];idle=0;if(mode===0)O.d=clamp(O.d*f,9,90);else if(mode===4)O.d=clamp(O.d*f,6.5,260);else if(mode===2)O.d=clamp(O.d*f,.24,1.8);else if(mode===3)O.d=clamp(O.d*f,70,330);};
  cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId);}catch(_){}pts.set(e.pointerId,[e.clientX,e.clientY]);pd=0;tap=pts.size===1&&e.button===0?[e.clientX,e.clientY,e.timeStamp]:null;});
  cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];pts.set(e.pointerId,[e.clientX,e.clientY]);
    if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoom(pd/d);pd=d;}else turn(dx*.006,dy*.005);});
  const up=e=>{pts.delete(e.pointerId);pd=0;};cv.addEventListener('pointerup',e=>{up(e);if(tap&&e.timeStamp-tap[2]<350&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])<8)clean(!bare);tap=null;});cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.001));},{passive:false});
  root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c!=null)setCam(+b.dataset.c);else if(b.hasAttribute('data-tt'))o.timetable();else if(b.hasAttribute('data-i')){det=!det;detUi();if(o.onDetails)o.onDetails(det);}else if(b.hasAttribute('data-x'))o.close();else if(b.hasAttribute('data-dn')){dn={auto:'day',day:'night',night:'auto'}[dn];dnUi();}});
  function onKey(e){if(document.querySelector('dialog[open]'))return; // the timetable is open on top
    const f=document.activeElement,A={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[e.key];
    if(bare&&(e.key==='Escape'||e.key==='Tab')){e.preventDefault();clean(false);}else if(e.key==='Escape'){e.preventDefault();o.close();}else if(/^[1-5]$/.test(e.key))setCam(+e.key-1);else if(A&&f===cv){e.preventDefault();turn(...A);}else if(f===cv&&/^[+=-]$/.test(e.key))zoom(e.key==='-'?1.1:.9);
    else if(e.key==='Tab'){const L=[...root.querySelectorAll('button,canvas')],i=L.indexOf(f);e.preventDefault();L[(i+(e.shiftKey?L.length-1:1)+L.length)%L.length].focus();}
    e.stopImmediatePropagation();}
  addEventListener('keydown',onKey,true);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!dead)o.close('lost');});
  detUi();dnUi();route();hud();$('[data-x]').focus({preventScroll:true});const wait=setTimeout(()=>{raf=requestAnimationFrame(tick);},60); // let "Building the line" show first
  return{el:root,
    close(){if(dead)return;dead=true;clearTimeout(wait);cancelAnimationFrame(raf);removeEventListener('keydown',onKey,true);for(const c of[...chunks.values()])drop(c);for(const q of trash)q.dispose();for(const m of[sky,stars,ridge]){m.geometry.dispose();m.material.dispose();}
      for(const m of[mLand,mGlow,mBal,mWire,mTrain,mTw,mHalo,mSpill,lampF,lampR,btx,gtx])m.dispose();sun.shadow.dispose();R.dispose();R.forceContextLoss();root.remove();},
    info:()=>({calls:R.info.render.calls,tris:R.info.render.triangles,chunks:chunks.size,geo:R.info.memory.geometries,tex:R.info.memory.textures})};
}
