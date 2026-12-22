/* Money Quest: "Ride in 3D" (v57-v60: Vande Bharat and trains pulled by an engine).
   Source of ../ride3d.js. Build: node tools/build-3d.js (see HANDOFF.md, "3D ride view").
   Everything here is drawn from code: no model files, no textures from elsewhere.

   Units are metres. Track space: s = metres along the route, x = metres right of our track, y = metres above the rail top.
   The train always sits at the world origin; the land moves past it in 120 m chunks. Forward is -z. */
import {ShaderChunk,Scene,PerspectiveCamera,WebGLRenderer,Group,Mesh,LineSegments,Points,BufferGeometry,Float32BufferAttribute,PlaneGeometry,SphereGeometry,
  MeshLambertMaterial,MeshStandardMaterial,MeshBasicMaterial,LineBasicMaterial,PointsMaterial,ShaderMaterial,DirectionalLight,HemisphereLight,SpotLight,
  CanvasTexture,Color,Vector3,Fog,SRGBColorSpace,RepeatWrapping,BackSide,DoubleSide,AdditiveBlending,PCFShadowMap,InstancedMesh,Matrix4,EquirectangularReflectionMapping,CircleGeometry,Quaternion} from 'three';

/* ---------- small maths ---------- */
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t);};
const hash=(a,b=0)=>{let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296;};
const rng=seed=>{let a=seed|0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);
  return lerp(lerp(hash(i,j),hash(i+1,j),a),lerp(hash(i,j+1),hash(i+1,j+1),a),b);};
const fbm=(x,y)=>noise(x,y)*.6+noise(x*2.3+7,y*2.3+3)*.28+noise(x*5.1,y*5.1+9)*.12;

/* ---------- the line of the track: gentle curves ---------- */
const Cx=s=>120*Math.sin(s/1150)+42*Math.sin(s/340+1),Cd=s=>120/1150*Math.cos(s/1150)+42/340*Math.cos(s/340+1);
/* the route distance that lies d metres along the rails from s: the line weaves, so coaches spaced by route distance alone would drift up to 60 cm apart */
let X78={k:'',a:0,g:0};let K78=null; // v78: the chowks of a city bus route, else null
const along=(s,d)=>{if(K78)return s+d;const n=q=>Math.hypot(1,Cd(q)),a=n(s);let q=s+d;for(let i=0;i<3;i++){const e=n(q);q+=(d-(q-s)/6*(a+4*n((s+q)/2)+e))/e;}return q;};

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
  city:  {r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:['#7f8a64','#8a8871','#767f5e','#94907c'],lf:['#4f7d3a','#3f6d35','#5f8a44'],ex:[['temple',.12]]},
  plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:['#86a24c','#a7ad55','#6f9443','#c2b066','#7c9a48'],lf:['#4d8039','#3d6f33','#6a9447'],ex:[['cow',1.6],['temple',.12]]},
  deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:['#a39a5c','#b39c62','#8d9350','#a98a58','#94985a'],lf:['#5f8240','#73904a','#4f7338'],ex:[['turbine',.22],['rock',3],['cow',.6]]},
  hills: {r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:['#4f7d3c','#5d8a43','#467236','#6b8f4a','#58803f'],lf:['#2f6630','#3d7636','#4f8a3e','#2a5a2d'],ex:[['rock',4]]},
  coast: {r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:['#6f9a4a','#84a655','#5f8c42','#9aa862'],lf:['#3f7d3a','#569145','#357034']},
  desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:['#d3b27a','#c9a66c','#dcbd88','#c59f65'],lf:['#8a8a48','#77803f'],ex:[['camel',1.2],['rock',1]]},
  south: {r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:['#6da045','#86b04e','#5d9040','#9bb45a','#6aa7a6'],lf:['#3f8038','#2f6e31','#579444'],ex:[['gopuram',.14],['cow',.8]]},
  east:  {r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:['#4e7a38','#5a843f','#436d33','#658c46'],lf:['#2d6630','#387234','#4b8540','#25562a']},
  kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:['#6e8e5a','#7fa05e','#5f8250','#9ab070','#6c8c50'],lf:['#2f5a3e','#3a6a44','#c8642e','#5e8a3e'],ex:[['rock',4]]},
  punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:['#e0c244','#e8cc4c','#7faf4a','#8fb855','#b8a060'],lf:['#4f7a3a','#5e8a3e','#6a9447'],ex:[['dome',.14],['cow',1.6,'#2c2b2e']]},
  kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:['#4e9a4a','#5fae54','#3e8a44','#6bb05c'],lf:['#2f6e36','#3a7d3c','#5ea04a'],ex:[['church',.1],['temple',.08]]},
  /* v66: the Mumbai and Pune country */
  creek: {r:0,l:1,far:30,lag:1,sea:0,tr:20,palm:.25,hs:.6,tw:1.2,fld:0,g:['#7e9468','#90997a','#6e8a5e','#a3a283'],lf:['#3f6e42','#4d7c48','#356238'],ex:[['mangrove',26],['salt',2.2],['flamingo',2.4],['pylon',.5]]},
  bhorghat:{r:120,l:-40,far:230,mt:330,tc:.85,sea:0,tr:200,palm:.02,hs:.3,tw:0,fld:0,wf:.6,rk:1,g:['#3f7a3c','#4c8a40','#357038','#5a9448','#468038'],lf:['#2a6230','#357236','#478a3c','#245628'],ex:[['rock',6,'#4a4e4c'],['banana',.8]]},
  maval: {r:24,l:3,far:130,mt:170,tc:.9,sea:0,lag:.9,tr:46,palm:.05,hs:1.8,tw:0,fld:.95,g:['#6cb848','#86cc5c','#5aa844','#9ad468','#78c070'],lf:['#3e7e38','#4f8f42','#356f30'],ex:[['buffalo',1.6],['banana',.8],['temple',.1],['paddy',3]]},
  fort:  {r:34,l:14,far:90,mt:240,tc:1,sea:0,tr:34,palm:.02,hs:1.2,tw:0,fld:.35,g:['#a29e5c','#8f9850','#b3a468','#7f9048','#97935a'],lf:['#6a7e40','#5f7a3a','#7a8c4a'],ex:[['fort',.42],['rock',6,'#5c584e'],['sheep',.6],['cow',.5]]},
  cane:  {r:3,l:2.5,far:24,sea:0,tr:24,palm:.1,hs:2,tw:0,fld:1,g:['#78ae44','#8cbc52','#689c3a','#9cc65e','#a08a5a'],lf:['#4d8039','#5f9040','#3f7434'],ex:[['cane',11],['mill',.1],['cow',1.2],['banana',1],['bullock',.4]]},
  vine:  {r:14,l:8,far:50,mt:110,tc:.95,sea:0,tr:20,palm:.04,hs:1.5,tw:0,fld:.8,g:['#a4a65c','#8ca04e','#b49a62','#7c9448'],lf:['#5a8238','#4f7a34','#6c9444'],ex:[['vine',13],['onionshed',.5],['rock',1]]},
  onion: {r:7,l:6,far:34,mt:40,tc:.8,sea:0,tr:14,palm:0,hs:1.5,tw:0,fld:.9,g:['#b48e5a','#c2a06c','#8f9c50','#a5845a','#7c944c'],lf:['#75843f','#68803a','#86904c'],ex:[['turbine',.45],['onionshed',.7],['sheep',1.3],['onionrow',6],['rock',2]]},
  jambha:{r:16,l:20,far:60,sea:.0,tr:58,palm:.38,hs:1.8,tw:0,fld:.2,g:['#b5623a','#a85632','#c0744a','#8c8a48','#9c5230'],lf:['#2f6a36','#3f7c3c','#4f8c42'],ex:[['rock',7,'#7c4028'],['laterite',2.2],['temple',.12]]},
  cotton:{r:2.5,l:2,far:14,sea:0,tr:20,palm:.03,hs:1.4,tw:0,fld:1,g:['#5e5142','#6c5c4a','#7c8a4a','#54483a','#8a9452'],lf:['#5f8240','#6f8f48','#4f7438'],ex:[['cotton',12],['banana',1.2],['cow',1],['bullock',.6]]},
  works: {r:3,l:2,far:30,mt:40,tc:.8,sea:0,tr:24,palm:.06,hs:1.5,tw:2.2,fld:0,g:['#8f907a','#9c9a86','#7f8a68','#a5a08e'],lf:['#4f7d3a','#5f8a44','#43703a'],ex:[['factory',2.6],['wtank',.6],['pylon',.5]]},
  /* v67 */
  beach: {r:0,l:14,far:50,sea:1,tr:40,palm:.95,hs:1.2,tw:0,fld:0,g:['#e2cf9c','#d8c48c','#a8b066','#e6d6a8'],lf:['#3f8a3a','#569145','#357034'],ex:[['fboat',2.6],['seafort',.1],['trawler',.5]]},
  estuary:{r:0,l:0,far:40,sea:1,lag:1,est:1,tr:0,palm:.5,hs:0,tw:0,fld:0,g:['#7e9468','#8c9a72'],lf:['#3f6e42'],ex:[['trawler',1.6],['seafort',.04]]},
  mango: {r:14,l:18,far:70,sea:0,tr:20,palm:.25,hs:1.4,tw:0,fld:.2,g:['#a8663c','#8c9a48','#b4724a','#7e9040'],lf:['#2f6a36','#3a7438','#4a8240'],ex:[['mangorow',6],['laterite',1.4],['crates',1],['rock',2,'#7c4028']]},
  tirth: {r:3,l:3,far:30,sea:0,lag:1,tr:26,palm:.1,hs:5,tw:0,fld:.2,g:['#98a060','#a8a46c','#8a9654','#b0a67a'],lf:['#3f7a36','#4f8a3e','#5f8a44'],ex:[['ghats',1.7],['temple',1.4],['deepmala',.9]]},
  caves: {r:26,l:16,far:70,mt:190,tc:1,sea:0,tr:26,palm:.02,hs:.7,tw:0,fld:.2,g:['#a09a5e','#8e944e','#b0a068','#7e8a48'],lf:['#6a7e40','#5f7a3a','#4f7a3a'],ex:[['cave',.6],['rock',7,'#57534a'],['sheep',.4]]},
  /* v68. rk: a toothed rack rail between the rails, for trains that ask for one */
  straw: {r:34,l:26,far:130,mt:170,tc:.7,sea:0,tr:60,pop:.45,palm:0,hs:1.4,tw:0,fld:.5,rk:1,g:['#7ea84a','#8a6a44','#8eb458','#6a9440'],lf:['#3f7438','#4e8444','#356a34'],ex:[['strawrow',7],['poly',1.4],['stall',.9],['rock',1,'#57534a']]},
  kaas:  {r:10,l:2,vl:1,far:120,mt:240,tc:1,sea:0,tr:4,palm:0,hs:.1,tw:0,fld:0,rk:1,g:['#8e9c56','#a09a5a','#7e9450'],lf:['#5f7a3a','#6a7e40'],ex:[['flowers',12],['rock',9,'#4e4a46'],['cow',.4]]},
  raja:  {r:24,l:14,far:70,mt:150,tc:1,sea:0,tr:24,palm:.05,hs:2.4,tw:0,fld:.45,g:['#a2a45e','#8a9a50','#b0a266','#7c9248'],lf:['#4f7a36','#5f8a44','#456f34'],ex:[['wada',.8],['buruj',1],['deepmala',.5],['fort',.5],['temple',.4]]},
  rajwada:{r:22,l:4,far:60,mt:60,tc:.4,sea:0,lag:1,tr:9,palm:.2,hs:2,tw:0,fld:0,g:['#d6b684','#c8a872','#dcbe90','#bfa068'],lf:['#8a8e4c','#75803f'],ex:[['lakepalace',.3],['palace',.35],['chhatri',1.4],['camel',1.2],['rock',2,'#a88660']]},
  tiger: {r:22,l:14,far:90,sea:0,tr:170,palm:.02,hs:.05,tw:0,fld:0,g:['#8e9246','#a49a50','#7a8a40','#b0a058'],lf:['#3e6a32','#4f7a38','#6a8a40','#35602e'],ex:[['bamboo',5],['chital',1],['tigers',.35],['safari',.5],['rock',3,'#6a6456']]},
  /* v71 */
  chai:  {r:78,l:-14,far:170,mt:230,sea:0,tr:26,pop:.35,palm:0,hs:.6,tw:0,fld:0,g:['#5fa848','#4f9a3e','#6cb850','#458e3a'],lf:['#3a7a3a','#4a8a44','#7ea47a'],ex:[['tearow',24],['teafac',.16],['rock',1]]},
  shola: {r:58,l:22,far:160,mt:190,sea:0,tr:8,palm:0,hs:.1,tw:0,fld:0,g:['#a8b45a','#98ac50','#b8c268','#8ea04a'],lf:['#2c5a34','#36683a'],ex:[['sholawood',5],['toda',.4],['buffalo',.8],['rock',2,'#8a8878']]},
  darj:  {r:95,l:-60,far:330,mt:620,sn:330,sea:0,tr:80,pine:.65,palm:0,hs:1.2,tw:0,fld:0,g:['#4f8e48','#5c9e4c','#457f42','#64a854'],lf:['#2c5a3c','#386a44','#4f8a4a'],ex:[['tearow',13],['flags',.7],['rock',2]]},
  deodar:{r:88,l:-30,far:270,mt:420,sn:300,sea:0,tr:190,pine:.93,palm:0,hs:.1,tw:0,fld:0,g:['#5e8a52','#6a9858','#4f7e4a','#86a060'],lf:['#28543a','#326444','#5a8a4a'],ex:[['hutk',1.6],['rock',5,'#8a8c88']]},
  garhwal:{r:125,l:4,far:330,mt:520,sn:430,lag:1,sea:0,tr:56,pine:.55,palm:0,hs:.4,tw:0,fld:0,g:['#8a9458','#9aa05a','#7a8a50','#a8985e'],lf:['#4a6e46','#5a7e4a','#7a9450'],ex:[['terrace',4],['hutk',.8],['temple',.25],['rock',8,'#8e887a']]},
  aravli:{r:42,l:18,far:80,mt:150,tc:.15,sea:0,tr:15,palm:0,hs:.8,tw:0,fld:.1,g:['#b89a6a','#a8906a','#c4a878','#9c8458'],lf:['#7e8646','#8a8e4c','#6e7a40'],ex:[['rock',13,'#a07c5c'],['fort',.22],['chhatri',.25],['camel',.6],['sheep',.6]]},
  satpura:{r:52,l:24,far:120,mt:260,tc:1,sea:0,tr:125,palm:.02,hs:.3,tw:0,fld:.1,wf:.12,g:['#8e8440','#a4683c','#7e8a40','#b05e40'],lf:['#5e7a34','#7e8a3a','#4f6e30'],ex:[['rock',12,'#b05e40'],['bamboo',2.6],['chital',.4]]},
  araku: {r:80,l:-18,far:165,mt:220,sea:0,tr:90,palm:.05,hs:.8,tw:0,fld:.25,wf:.1,g:['#6e9a44','#8a6a3e','#7eaa4c','#a8643e'],lf:['#3e7038','#4e8044','#5e9048'],ex:[['niger',6],['banana',2],['cow',1],['rock',2]]},
  hampi: {r:12,l:9,far:40,mt:40,sea:0,tr:16,palm:.55,hs:1,tw:0,fld:.7,g:['#a8a052','#7eb04c','#b8925e','#8aa04a'],lf:['#3f7a3a','#5a8a40','#6e8040'],ex:[['boulders',9],['mandapa',.4],['banana',4],['cow',.6],['bullock',.3]]},
  khasi: {r:26,l:3,vl:1,far:170,mt:230,tc:.95,wf:.6,sea:0,tr:75,pine:.45,palm:0,hs:.6,tw:0,fld:0,g:['#58a04c','#68b054','#4c9444','#7cc062'],lf:['#2f6640','#35703a','#4a8a48'],ex:[['monolith',.8],['rock',5,'#6e746e']]},
  cape:  {r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:['#c9b48a','#b8a478','#a8966a','#9aa066'],lf:['#3f7a3a','#4f8a44'],ex:[['rock',7]]}};
const RN={rcity:'city',rplains:'plains',rdeccan:'deccan',rcoast:'coast',rghat:'hills',rdesert:'desert',rsouth:'south',rtemple:'deccan',rnarmada:'plains',rforest:'east',rkerala:'kerala',rkashmir:'kashmir',rcreek:'creek',rbhorghat:'bhorghat',rmaval:'maval',rfort:'fort',rcane:'cane',rvine:'vine',ronion:'onion',rjambha:'jambha',rcotton:'cotton',rworks:'works',rbeach:'beach',restuary:'estuary',rmango:'mango',rtirth:'tirth',rcaves:'caves',rstraw:'straw',rkaas:'kaas',rraja:'raja',rrajwada:'rajwada',rtiger:'tiger'};
/* numbers a region may leave out: mt mountains beyond the line, tc flat tops and cliffs (0-1), sn height of the snow line, lag backwater on the left,
   pine / pop shares of conifers and poplars, wf waterfalls per chunk, ex [thing, how many per chunk, colour] */
/* lands outside India (the world journeys): the nearest land above, with its own colours */
const like=(k,o)=>({...RG[k],ex:[],...o}),al=(k,o,...n)=>{for(const x of n)RG[x]=like(k,o);};
al('city',{},'wcity','mumbai');al('coast',{hs:1.2},'ocean','subsea');RG.ocean.oc=1;
al('kashmir',{pop:0,g:['#6e9a50','#7ea44e','#8eb45e','#6e9a48'],lf:['#2f5a3a','#3a6a3e','#4f8a3e'],ex:[['rock',3],['church',.06]]},'alpine');al('kashmir',{pine:.35,pop:.1,tr:40,hs:.4,g:['#6e7a62','#7e8a6a','#8e967a','#a49e88'],ex:[['rock',8]]},'mount','pass');
al('kashmir',{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:['#b8a47a','#c2ae82','#a8986e','#b4a276'],ex:[['rock',8]]},'plateau','leh','lahaul','barren');al('desert',{r:14,l:14,far:30,g:['#f0f4f8','#e6eef6','#dce8f2','#eef4fa'],tr:0,hs:0,ex:[['rock',1.5,'#c9dbe8']]},'polar');
al('desert',{r:26,l:22,far:60,g:['#e2b474','#e8be80','#deb070','#d8a866'],tr:2,hs:0,ex:[['camel',1.4]]},'dunes');al('desert',{ex:[['camel',1.4]]},'jodhpur');al('desert',{palm:.8,tr:10,tw:1.5,g:['#e0c894','#e6d0a0','#dcc490','#d2b884']},'gulf');al('desert',{mt:150,tc:1,tr:5,g:['#c88a5a','#d2966a','#dca676','#bc7e52'],ex:[['rock',5]]},'mesa');
al('desert',{tr:12,g:['#c0663a','#c8703e','#d2804a','#a85834'],ex:[['rock',3]]},'outback');al('desert',{tr:14,g:['#c8b46a','#d2be72','#c4b066','#dcc880'],lf:['#7f8a42','#6f7f3a']},'savanna');al('desert',{g:['#c8946a','#d2a070','#dcac7c','#bc8a5e'],tr:8},'kalahari');
al('south',{palm:.85,fld:.9,g:['#8fb458','#a8c46a','#7ea04a','#c9b07a']},'nile');al('south',{palm:.3,g:['#6da045','#7cc453','#6ab0b8','#8fd068']},'paddy');al('plains',{palm:0,ex:[['church',.1],['cow',1.6]],g:['#8eb45e','#a8c46a','#d8cc68','#7ea44e']},'euro');al('plains',{palm:0,tr:8,g:['#e2c860','#d8bc56','#8eb45e','#c8b05e'],ex:[['cow',1.6]]},'prairie');
al('plains',{palm:0,tr:4,hs:.5,fld:0,g:['#9aa460','#a8b06a','#b8b878','#98a05e'],ex:[['cow',1]]},'steppe');al('coast',{palm:.15,g:['#a8a46a','#b8b47a','#c8bc86','#9a9a62'],lf:['#5f7a42','#4f6a3a']},'med');al('east',{palm:.35,tr:200,g:['#2e6a36','#3e8a3e','#2e7a34','#4e9a44']},'jungle');
al('east',{pine:.85,palm:0,tr:170,g:['#4e6e50','#5e7e5a','#6e8a64','#4e6e4e']},'taiga');
const CTN={mum:{g:['#8a8a72','#7f8668','#94907c']},sub:{tw:6},pun:{hs:2},del:{tr:26,g:['#a09470','#8f8c66','#b0a27c']},jai:{r:7,l:5,mt:120,far:40,tr:9,g:['#c8a47e','#b89670','#d0b088']},kol:{tr:26,palm:.3,lag:0},blr:{tr:40,lf:['#3f7a3a','#4e9048','#a878c8'],tw:3},che:{palm:.75,tr:28},hyd:{r:8,l:7,tr:20,ex:[['boulders',2.2],['temple',.06]]},baz:{tr:26,hs:4}};
for(const k in CTN)RG['ct'+k]={...RG.city,tw:0,hs:0,tr:18,cty:1,ct:k,...CTN[k]};RG.city.cty=1;
for(const k of['chai','shola','darj','deodar','garhwal','aravli','satpura','araku','hampi','khasi',...Object.keys(CTN).map(k=>'ct'+k)])RN['r'+k]=k;
for(const k in RG)for(const q of['cty','vl','rk','est','oc','mt','tc','lag','pine','pop','wf'])RG[k][q]=RG[k][q]||0;
const XS=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900];
/* v71: two shadow pictures. The sharp one covers the train and is drawn every frame; the wide one holds everything that stands still
   (viaducts, bridges, buildings, trees) out to the haze, so a bridge throws its whole shadow long before the train gets there. This joins the two. */
{const k='lights_fragment_begin',a='vDirectionalShadowCoord[ i ] ) : 1.0;';if(!ShaderChunk[k].includes(a))throw new Error('v71 shadow join');
ShaderChunk[k]=ShaderChunk[k].replace(a,a+`
		#if ( UNROLLED_LOOP_INDEX == 0 ) && ( NUM_DIR_LIGHT_SHADOWS > 1 )
		if ( receiveShadow ) { vec2 q71 = abs( vDirectionalShadowCoord[ 0 ].xy / vDirectionalShadowCoord[ 0 ].w - .5 ) * 2.; float w71 = smoothstep( .84, .97, max( q71.x, q71.y ) );
			if ( w71 > 0. ) directLight.color *= mix( 1., getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowIntensity, directionalLightShadows[ 1 ].shadowBias, directionalLightShadows[ 1 ].shadowRadius, vDirectionalShadowCoord[ 1 ] ), w71 ); }
		#endif`);}
const CH=120,ST=8;  // chunk length, ground steps in a chunk
// half length of a platform: PLH in open()

/* ---------- the train: livery taken from the app's 2D colours ----------
   A livery is {g:[[f,colour]...], bands:[[f,height,colour]...], win, wy, wh, wy2}; f runs 0 (roof) to 1 (floor), as in the 2D drawing. */
let CL=23,HB=3.5,NL=6.4,NS=null;const CG=.7,W2=1.6,Y0=.5; // coach length, gap, half width, body bottom, body height, nose length
const prof=h=>h<.1?lerp(1.4,W2,h/.1):h<.76?W2:W2*Math.pow(Math.max(0,1-Math.pow((h-.76)/.24,2.5)),1/2.1);
/* v62: other noses. shape() sets them for the train about to be built; without a name it is the Vande Bharat nose of v57.
   Each is {L: length in metres, top: [[how far along, height]...], wid: the same for the width}, 0 the coach body and 1 the tip, after the outlines of hsr17 and NZ24. */
const curve=P=>{const n=P.length,h=[],d=[],m=[];for(let i=0;i<n-1;i++){h.push(P[i+1][0]-P[i][0]);d.push((P[i+1][1]-P[i][1])/h[i]);}for(let i=0;i<n;i++)m.push(i===0?d[0]:i===n-1?d[n-2]:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
  return x=>{let i=0;while(i<n-2&&P[i+1][0]<x)i++;const t=clamp((x-P[i][0])/h[i]),a=t*t,b=a*t;return P[i][1]*(2*b-3*a+1)+h[i]*m[i]*(b-2*a+t)+P[i+1][1]*(3*a-2*b)+h[i]*m[i+1]*(b-a);};};
const WB1=[[0,1],[.4,.985],[.7,.9],[.88,.74],[.97,.56],[1,.42]],WL1=[[0,1],[.3,.985],[.55,.9],[.75,.76],[.9,.58],[.98,.43],[1,.36]],NOSE={
  duck:{L:8.5,top:[[0,1],[.25,.965],[.5,.83],[.7,.65],[.85,.5],[.95,.4],[1,.31]],wid:WL1},arrow:{L:9.5,top:[[0,1],[.25,.95],[.5,.8],[.75,.58],[.93,.4],[1,.3]],wid:WL1},
  bullet:{L:5,top:[[0,1],[.3,.975],[.6,.87],[.8,.72],[.93,.55],[1,.38]],wid:WB1},swan:{L:10.2,top:[[0,1],[.18,.96],[.36,.8],[.52,.6],[.68,.46],[.85,.37],[.96,.31],[1,.28]],wid:WL1},
  beak:{L:9,top:[[0,1],[.12,1.02],[.3,.97],[.48,.82],[.63,.63],[.8,.49],[.93,.4],[1,.3]],wid:WL1},wedge:{L:6.5,top:[[0,1],[.3,.9],[.65,.69],[.85,.53],[.95,.43],[1,.32]],wid:WB1},
  needle:{L:10.5,top:[[0,1],[.25,.95],[.5,.81],[.72,.63],[.9,.46],[1,.33]],wid:WL1},shovel:{L:8,top:[[0,1],[.15,.98],[.32,.86],[.48,.66],[.62,.54],[.85,.44],[.96,.36],[1,.29]],wid:WL1},
  orca:{L:7,top:[[0,1],[.25,1],[.55,.9],[.78,.7],[.92,.5],[1,.34]],wid:WB1},
  /* v72: the Vande Bharat, from the side outline in the app's drawing */
  vb:{L:5.466,top:[[0,1],[.12,.99],[.26,.935],[.386,.86],[.55,.71],[.71,.534],[.8,.485],[.91,.41],[.97,.34],[1,.27]],wid:[[0,1],[.4,.975],[.6,.9],[.75,.78],[.9,.63],[1,.5]]},
  blunt:{L:4.2,top:[[0,1],[.4,.98],[.7,.86],[.88,.7],[.97,.55],[1,.44]],wid:WB1},slope:{L:5,top:[[0,1],[.3,.88],[.65,.68],[.9,.52],[1,.38]],wid:WB1},dome:{L:5.4,top:[[0,1],[.35,.98],[.65,.84],[.85,.64],[.95,.5],[1,.38]],wid:WB1},
  box:{L:2.6,top:[[0,1],[.5,.97],[.8,.86],[.94,.7],[1,.52]],wid:[[0,1],[.5,.985],[.8,.93],[.95,.8],[1,.62]]},chin:{L:4.4,top:[[0,1],[.25,.97],[.5,.8],[.72,.56],[.92,.44],[1,.34]],wid:WB1},
  aero:{L:6.6,top:[[0,1],[.3,.97],[.6,.82],[.82,.62],[.95,.45],[1,.34]],wid:WL1},prow:{L:5,top:[[0,1],[.3,.93],[.6,.74],[.85,.5],[1,.34]],wid:WL1},visor:{L:3.4,top:[[0,1],[.45,.985],[.72,.88],[.9,.7],[.98,.54],[1,.44]],wid:WB1},
  step:{L:5.8,top:[[0,1],[.15,.98],[.34,.82],[.5,.64],[.75,.55],[.92,.46],[1,.36]],wid:WB1},arc:{L:6,top:[[0,1],[.35,.95],[.65,.77],[.88,.54],[1,.35]],wid:WB1}};
function shape(n,hs,dd){const N=NOSE[n];CL=hs?25:23;HB=dd?4.2:3.5;NL=N?N.L:6.4;NS=null;if(!N)return;const top=curve(N.top),wid=curve(N.wid),at=h=>{for(let q=0;q<1;q+=.005)if(top(q)<h)return Math.asin(q)*2/Math.PI;return .8;};
  NS={top,wid,ls:clamp(NL/5.2,1,1.75),w:[Math.max(.1,at(.965)-.02),Math.min(.8,at(NL<4.5?.78:.7))]};} // w: the windscreen, from just under the roof down to where the nose flattens
/* a point on the skin. k: 0 floor right, 1 roof centre, 2 floor left. t: 0 coach body to 1 tip of the nose */
const skin=(k,t)=>{const h=k<=1?k:2-k,sg=k<=1?1:-1,t2=t*t,q=NS?Math.sin(t*Math.PI/2):0,top=HB*(NS?NS.top(q):Math.pow(1-Math.pow(t*.93,2.35),.53)),lift=.16*t2*t2;
  return[sg*prof(h)*(NS?NS.wid(q):Math.pow(1-Math.pow(t*.94,2.9),.42)),Y0+lift+h*(top-lift)];};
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
  const body=new B(),det=new B(),gls=new B(),glow=new B(),doorR=new B(),doorL=new B(),lamp=new B(),tail=new B(),led=[],name=[],stk=[],L=S.vb?()=>[1,1,1]:livery(S),z0=-CL/2,z1=CL/2,zn=nose?z0+NL:z0,hs=rows(S,false),ER=.2;
  const roof=col('#b9bfc8'),dark=col('#12181f'),glass=col('#0b1016'),seam=col('#59616b'),colAt=h=>h>.93&&!S.rf?mix3(L(1-h),roof,.55):L(1-h);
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
    if(S.vb){/* v72: places given in the units of the app's side drawing (x 22 at the tip, y 206 at the floor); f is a share of the half width */
      const T=x=>Math.asin(clamp(1-(x-22)/146*HB/NL))*2/Math.PI,K=(x,y)=>{const t=T(x),l=.16*t**4,top=HB*NS.top(Math.sin(t*Math.PI/2));return clamp(((206-y)/146*HB-l)/(top-l));},kf=f=>.76+.24*Math.pow(1-Math.pow(f,2.1),.4),P=(x,y)=>[K(x,y),T(x)];
      const wn=(g,x0,x1,a,b)=>(u,v)=>{const e=(v-.5)*2,k=1-kf(lerp(a,b,v)+g);return[1+(u*2-1)*k*Math.pow(Math.max(0,1-Math.pow(Math.abs(e),9)),.3),T(lerp(x0+g*40,x1-g*40,v))];};
      sheet(gls,wn(0,232,94,.6,.8),.02,glass,fine?28:12,fine?40:16);
      if(S.saf&&!S.slp)sheet(det,wn(0,88,58,.7,.62),.01,col('#77706a'),fine?16:8,8);
      for(const m of[0,1]){const q=L=>L.map(([x,y])=>{const[k,t]=P(x,y);return[m?2-k:k,t];});patch(lamp,q([[91,136],[114,131],[109,141],[91,143]]),.03,[1,1,1],6,3);patch(tail,q([[87,145],[110,142.5],[109,144.5],[86,147.5]]),.03,[1,1,1],6,1);
        patch(gls,q([[198,118],[228,92],[260,92],[260,125]]),.012,glass,6,6);patch(det,q([[206,115],[230,95],[241,95],[222,116]]),.02,col('#4a6070'),4,4);}
      /* lettering, badge and front pieces cut from one small picture: [place on the side or front, part of the picture] */
      const put=(at,o,[u0,u1,v0,v1],n=6)=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++){const V=(u,v)=>{const[k,t]=at(u,v),p=skin(k,t),q=N(k,t);return[p[0]+q[0]*o,p[1]+q[1]*o,(t?tz(t):at(u,v)[2])+q[2]*o,...q,lerp(u0,u1,u),lerp(v0,v1,v)];},a=V(i/n,j/n),b=V((i+1)/n,j/n),c=V((i+1)/n,(j+1)/n),d=V(i/n,(j+1)/n);stk.push(a,b,c,a,c,d);}};
      for(const m of[0,1]){const on=(x0,x1,y0,y1)=>(u,v)=>{const x=m?lerp(x0,x1,u):lerp(x1,x0,u),y=lerp(y1,y0,v),h=x>=22+NL/HB*146,k=h?(206-y)/146:K(x,y);return[m?2-k:k,h?0:T(x),z0+(x-22)/146*HB];};
        put(on(...(S.saf?[196,254,177.5,206]:[172,240,166,200])),.016,[0,.5,0,1]);if(S.saf)put(on(355,389,105,139),.018,[.5,.75,0,1]);}
      put((u,v)=>[1+(u*2-1)*(1-kf(.11)),T(lerp(38,54,v))],.014,[.75,1,0,.5]);put((u,v)=>[1+(u*2-1)*(1-kf(.35)),T(lerp(166,184,v))],.034,[.75,1,.75,1]);
    }else{
    /* windscreen: one smooth sheet from side to side, with rounded ends and a thin rubber edge */
    const ws=(g)=>(u,v)=>{const e=(v-.5)*2,a=lerp(NS?NS.w[0]:.27,NS?NS.w[1]:.78,v)+e*g*.5,w=Math.pow(Math.max(0,1-Math.pow(Math.abs(e),3.2)),.5)*(.245-.07*Math.abs(e))+g;return[1+(u*2-1)*w,a];};
    sheet(det,ws(.012),.012,seam,fine?28:12,fine?48:20);sheet(gls,ws(0),.022,glass,fine?28:12,fine?48:20);
    for(const m of[0,1]){const k=v=>m?2-v:v,q=L=>L.map(p=>[k(p[0]),p[1]]),l=L=>q(NS?L.map(p=>[p[0],1-(1-p[1])*NS.ls]):L),wp=a=>NS?lerp(NS.w[0],NS.w[1],(a-.27)/.51):a;
      patch(gls,l([[.50,.80],[.46,.985],[.60,.985],[.66,.80]]),.012,glass,8,3);                 // black surround of the lights
      patch(lamp,l([[.535,.865],[.505,.97],[.57,.97],[.60,.865]]),.03,[1,1,1],5,2);               // headlamp
      patch(lamp,l([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1);            // light line above it
      patch(tail,l([[.515,.815],[.49,.965],[.50,.965],[.528,.815]]),.03,[1,1,1],6,1);             // marker line below it
      patch(gls,q([[.50,.07],[.50,.2],[.70,.17],[.70,.07]]),.012,glass,4,3);                     // driver's side window
      patch(det,q([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,seam,14,1);patch(det,q([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,seam,1,8);
      for(const[a,c]of[[[.955,.735],[.86,.56]]])patch(det,q([[a[0],wp(a[1])],[c[0],wp(c[1])],[c[0]+.012,wp(c[1])+.008],[a[0]+.012,wp(a[1])+.008]]),.035,col('#2b3138'),6,1);} // wiper
    if(!NS)patch(det,[[.9,.80],[1.1,.80],[1.1,.806],[.9,.806]],.008,seam,6,1);
    }
    {const z=tz(1)-.005,y0=.78,y1=1.18;for(const[a,b,c,d]of[[-.36,.36,y0,y0+.02],[-.36,.36,y1,y1+.02],[-.38,-.36,y0,y1+.02],[.36,.38,y0,y1+.02]])det.box(ID,a,b,c,d,z-.02,z+.1,seam);} // coupler hatch
    /* rounded guard under the nose */
    {const G=[];for(let i=0;i<=10;i++){const t=.42+i*.058,p=skin(0,t);G.push([p[0]*.97,tz(t)]);}const P=[...G,...G.map(p=>[-p[0],p[1]]).reverse()],k=col(S.vb?'#3b4148':'#2a3038');P.splice(11,0,[.4,tz(1)-.17],[-.4,tz(1)-.17]);
      for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];det.quad([b[0],.14,b[1]+.12],[a[0],.14,a[1]+.12],[a[0],.6,a[1]],[b[0],.6,b[1]],k);if(!S.vb)det.quad([b[0],.2,b[1]+.09],[a[0],.2,a[1]+.09],[a[0],.25,a[1]+.06],[b[0],.25,b[1]+.06],col('#c9962e'));}}
    if(!S.vb)name.push([zn+4.75,zn+10.4]);
  }
  /* windows: glossy dark band; panes light up at night and show the seat backs */
  const strip=S.win!=='box',hw1=1-S.wy,hw0=1-S.wy-S.wh,dz=[nose?zn+1.5:z0+1.8,z1-1.8],wa=S.vb&&nose?z0+(S.slp?418:378)/146*HB+.2:dz[0]+1.1,wb=dz[1]-1.1,warm=[1,.83,.55],cool=[.98,.9,.72];
  for(const sg of[1,-1]){const door=sg>0?doorR:doorL;
    (S.wy2!=null?[[hw0,hw1],[1-S.wy2-S.wh,1-S.wy2]]:[[hw0,hw1]]).forEach(([a,b],lv)=>{const ya=yh(a),yb=yh(b);
      if(strip||S.slp){poly(det,sg,rr(wa-.2,wb+.2,ya-.1,yb+.1,.16),.008,seam);poly(gls,sg,rr(wa-.17,wb+.17,ya-.07,yb+.07,.14),.014,glass);}
      const n=Math.max(4,Math.round((wb-wa)/(S.slp?1.63:1.75))),w=(wb-wa)/n,gp=S.slp?.28:.09;for(let i=0;i<n;i++){const u=wa+i*w+gp,v=wa+(i+1)*w-gp;
        if(strip){if(i)side(det,sg,u-.12,u-.06,a-.01,b+.01,.02,col('#262d35'));}else{poly(det,sg,rr(u-.07,v+.07,ya-.07,yb+.07,.14),.01,seam);poly(gls,sg,rr(u,v,ya,yb,.1),.016,glass);}
        if(!lv&&i===(sg>0?0:n-1)&&strip){led.push([sg,u+.04,v-.04,ya+.3*(yb-ya),ya+.78*(yb-ya)]);continue;}
        const k=i%5===3?cool:warm,ym=lerp(ya,yb,.4),q=.022;poly(glow,sg,rr(u+.05,v-.05,ym,yb-.05,.07,2),q,k);
        if(fine&&!lv)for(const j of[1,3]){const h=hash(i*7+j,sg*3+(nose?9:2));if(h>.68)continue;const p=lerp(u+.05,v-.05,(j+.5)/5),y=ym+.02,c=col(SHIRT[(h*97|0)%SHIRT.length]);poly(det,sg,rr(p-.15,p+.15,y-.05,y+.13,.05,2),.026,shade(c,.5));poly(det,sg,rr(p-.085,p+.085,y+.12,y+.32,.08,3),.026,shade(col(SKIN[(h*61|0)%SKIN.length]),.6));}
        const m=fine?5:1;for(let j=0;j<m;j++){const p=lerp(u+.05,v-.05,j/m),e=lerp(u+.05,v-.05,(j+1)/m);poly(glow,sg,[[p,ya+.05],[p,ym+.07*(j%2?1:0)],[e,ym+.07*(j%2?1:0)],[e,ya+.05]].reverse(),q,shade(k,j%2?.26:.9));}}});
    /* doors: dark frame, lit doorway, sliding leaf with its own window, lamp and handle */
    const d0=cut+.012,d1=HB>4?.62:.74;for(const z of dz){side(det,sg,z-.72,z+.72,d0-.012,d1+.018,.006,seam);side(det,sg,z-.64,z+.64,d0,d1,.012,dark);side(glow,sg,z-.6,z+.6,d0,d1,.016,[.9,.74,.5]);
      for(const e of[-.36,.36])side(det,sg,z+e-.02,z+e+.02,d0,d1,.02,col('#e0b13a'));const R=[d0,...hs.filter(h=>h>d0+.003&&h<d1-.003),d1];for(let i=0;i<R.length-1;i++)side(door,sg,z-.62,z+.62,R[i],R[i+1],.034,S.vb?col(S.door):shade(L(1-(R[i]+R[i+1])/2),.95));
      const u0=d1-.29,u1=d1-.05;poly(door,sg,rr(z-.31,z+.31,yh(u0),yh(u1),.13),.04,dark);poly(door,sg,rr(z-.27,z+.27,yh(u0+.01),yh(u1-.01),.1),.046,col('#1d2a38'));poly(door,sg,rr(z+.4,z+.47,yh(.36),yh(.5),.03,1),.05,col('#aeb6bf'));
      poly(det,sg,rr(z-.12,z+.12,yh(d1+.025),yh(d1+.042),.02,1),.03,col('#d98a2b'));side(det,sg,z-.6,z+.6,d0-.03,d0-.012,.07,col('#c7ccd2'));}
    /* panel joints, gutter, vents and hatches on the lower side */
    side(det,sg,nose?zn:z0+ER,z1-ER,.806,.811,.008,seam);const ja=cz[0][1]+.35,jb=cz[1][0]-.35,J=5;for(let i=0;i<=J;i++){const z=lerp(ja,jb,i/J);side(det,sg,z-.012,z+.012,.02,cut+.03,.006,seam);}
    side(det,sg,ja,jb,cut+.028,cut+.033,.006,seam);
    if(fine)for(const i of[0,2,3]){const a=lerp(ja,jb,i/J)+.3,b=lerp(ja,jb,(i+1)/J)-.3;side(det,sg,a,b,.045,cut-.012,.008,col('#2a3139'));for(let j=0;j<5;j++)side(det,sg,a+.06,b-.06,.052+j*.018,.058+j*.018,.016,col('#79828d'));}
    /* rounded top corners of the bogie openings */
    for(const[a,b]of cz)for(const[z,e]of[[a,1],[b,-1]]){const c=shade(colAt(cut-.02),.97),r=.2,y=cy;poly(body,sg,e>0?[[z,y],[z,y-r],[z+r*.3,y-r*.3],[z+r,y]]:[[z,y],[z-r,y],[z-r*.3,y-r*.3],[z,y-r]],0,c);}
  }
  /* roof: cooling units with fans and louvres, cable ducts, aerials */
  const rb=S.vb?det:body,ru=col('#a7aeb8'),ht=Y0+HB,un=col('#2c333c');
  for(const z of nose?[1,7.5]:[-7.5,0,7.5]){const a=z-1.6,b=z+1.6,y0=ht-.3,y1=ht+.14,V=(x,y,q)=>[x,y,q],lo=1.12,up=.94,c=.18,k2=shade(ru,1.1);
    rb.quad(V(-up,y1,b-c),V(up,y1,b-c),V(up,y1,a+c),V(-up,y1,a+c),k2);rb.quad(V(lo,y0,b),V(lo,y0,a),V(up,y1,a+c),V(up,y1,b-c),ru);rb.quad(V(-lo,y0,a),V(-lo,y0,b),V(-up,y1,b-c),V(-up,y1,a+c),ru);
    rb.quad(V(-lo,y0,b),V(lo,y0,b),V(up,y1,b-c),V(-up,y1,b-c),ru);rb.quad(V(lo,y0,a),V(-lo,y0,a),V(-up,y1,a+c),V(up,y1,a+c),ru);
    if(fine)for(const q of[-.72,.72]){cylY(det,0,z+q,y1-.02,y1+.035,.5,18,shade(ru,.8),shade(ru,.8));cylY(det,0,z+q,y1,y1+.04,.43,18,un);for(let i=0;i<3;i++){const t=i*1.047,s=Math.sin(t)*.43,d=Math.cos(t)*.43,w=.022;det.up([-d-s*w,y1+.05,z+q-s+d*w],[-d+s*w,y1+.05,z+q-s-d*w],[d+s*w,y1+.05,z+q+s-d*w],[d-s*w,y1+.05,z+q+s+d*w],col('#8d96a1'));}cylY(det,0,z+q,y1,y1+.06,.1,10,ru);}}
  for(const x of[-1.22,1.22])det.box(ID,x-.05,x+.05,yh(prof(.94)>1.2?.955:.93)-.02,yh(.965),(nose?zn+.6:z0+.6),z1-.6,shade(ru,.82));
  if(nose){det.box(ID,-.05,.05,ht-.05,ht+.3,zn+.5,zn+.75,un);for(const x of[-.16,.16])cylX(det,x-.05,x+.05,ht+.03,zn-.1,.06,8,col('#c7ccd2'));}
  /* equipment under the floor */
  {const a=cz[0][1]+.4,b=cz[1][0]-.4,m=(a+b)/2;for(const[p,q,x,y]of[[a,m-1.4,1.22,.2],[m-1.1,m+.9,1.1,.28],[m+1.2,b,1.22,.18]])det.box(ID,-x,x,y,Y0+.04,p,q,un);if(fine)for(const g of[1,-1])cylX(det,g>0?.5:-1.16,g>0?1.16:-.5,.3,m+1.05,.12,10,col('#6c7682'));}
  for(const z of nose?[z1-1.1]:[z0+1.1,z1-1.1])det.box(ID,-.35,.35,.62,.95,z-.6,z+.6,un); // coupler pocket
  return{body,det,gls,glow,doorR,doorL,lamp,tail,led,name,bg,dz,stk};
}
/* between two coaches: folded gangway, coupler and cables */
function gangway(fine){const b=new B(),k=col('#2b3138'),k2=col('#454e59'),n=fine?8:4,hs=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],z0=-CG/2-.04,z1=CG/2+.04,pt=(h,f)=>[prof(h)*f,1+(h*HB+Y0-1)*f];
  const ring=f=>{const R=hs.map(h=>pt(h,f));return[...R,...R.slice(0,-1).reverse().map(p=>[-p[0],p[1]])];};
  for(let i=0;i<n;i++){const a=lerp(z0,z1,i/n),c=lerp(z0,z1,(i+1)/n),A=ring(i%2?.93:.87),E=ring(i%2?.87:.93);for(let j=0;j<A.length-1;j++)b.quad([A[j][0],A[j][1],a],[A[j+1][0],A[j+1][1],a],[E[j+1][0],E[j+1][1],c],[E[j][0],E[j][1],c],i%2?k:k2);}
  b.box(ID,-.2,.2,.62,.86,z0-.5,z1+.5,k);b.box(ID,-.3,.3,.56,.92,-.1,.1,col('#6c7682'));
  for(const x of[-.85,-.6,.6,.85])for(let i=0;i<4;i++){const y=q=>.95-.28*Math.sin(q*Math.PI),a=i/4,c=(i+1)/4,za=lerp(z0,z1,a),zc=lerp(z0,z1,c);slab(b,x-.03,x+.03,[[za,y(a)],[zc,y(c)],[zc,y(c)-.06],[za,y(a)-.06]],col('#1b2026'));}
  return b;}
/* flat rectangles on the sides with picture coordinates: [side, z from, z to, y from, y to] */
function decals(L,o,X){const p=[],u=[],n=[];for(const[g,za,zb,ya,yb]of L){const x=y=>g*(X||prof((y-Y0)/HB)+o),[l,r]=g>0?[zb,za]:[za,zb],V=[[x(ya),ya,l,0,0],[x(ya),ya,r,1,0],[x(yb),yb,r,1,1],[x(yb),yb,l,0,1]];for(const i of[0,1,2,0,2,3]){p.push(V[i][0],V[i][1],V[i][2]);u.push(V[i][3],V[i][4]);n.push(g,0,0);}}
  const q=new BufferGeometry();q.setAttribute('position',new Float32BufferAttribute(p,3));q.setAttribute('normal',new Float32BufferAttribute(n,3));q.setAttribute('uv',new Float32BufferAttribute(u,2));return q;}
function panto(kc='#39424e',wy=5.53){const b=new B(),k=col(kc),t=Y0+HB,km=t+Math.max(.85,(wy-t-.2)*.52);
  const bar=(x,y0,z0,y1,z1,w)=>{const a=[x-w,y0,z0],c=[x+w,y0,z0],d=[x+w,y1,z1],e=[x-w,y1,z1];b.quad(a,c,d,e,k,[0,1,0]);b.quad(c,a,e,d,k,[0,1,0]);};
  b.box(ID,-.75,.75,t-.05,t+.2,-.9,.9,k);for(const x of[-.45,.45]){bar(x,t+.2,.7,km,-.8,.05);bar(x*.8,km,-.8,wy-.03,.15,.035);}b.box(ID,-.9,.9,wy-.07,wy,.02,.12,k);b.box(ID,-.9,.9,wy-.07,wy,.3,.4,k);return b;}

/* ---------- v60: trains pulled by an engine ----------
   The app sends o.rake={name,eng,cars}: the same engine and coach descriptions its 2D drawing uses (LC54, CH53 and the 2D liveries),
   in order from the front. f runs 0 (roof) to 1 (floor) and u is metres / UH from the end of a coach, as in the 2D code. */
const HL=23,HG=.64,EG=.45,LL=20.6,HW=1.62,HY=1.05,HH=2.95,UH=HL/5.4,DZ=.52*UH,DH=.46,FLR=1.25; // coach length, gap between coaches, gap behind the engine, engine length, half width, body bottom, body height, 2D unit in metres, door centre from the end, half door, floor
/* a quad that always faces n (or the normals given per corner) */
function fq(b,P,n,k,N){const[A,E,F]=P,u=[E[0]-A[0],E[1]-A[1],E[2]-A[2]],w=[F[0]-A[0],F[1]-A[1],F[2]-A[2]],d=(u[1]*w[2]-u[2]*w[1])*n[0]+(u[2]*w[0]-u[0]*w[2])*n[1]+(u[0]*w[1]-u[1]*w[0])*n[2],Q=N||[n,n,n,n];
  d>=0?b.squad(...P,...Q,k):b.squad(P[3],P[2],P[1],P[0],Q[3],Q[2],Q[1],Q[0],k);}
/* flat shapes on a side wall at x = sg*x; points are [z,y] */
const flat=(b,sg,x,P,k)=>{const V=p=>[sg*x,p[1],p[0]];for(let i=1;i<P.length-1;i++){const a=P[0],c=P[i],d=P[i+1],t=(c[1]-a[1])*(d[0]-a[0])-(c[0]-a[0])*(d[1]-a[1]);t*sg>0?b.tri(V(a),V(c),V(d),k,[sg,0,0]):b.tri(V(a),V(d),V(c),k,[sg,0,0]);}};
const rct=(b,sg,x,z0,z1,y0,y1,k)=>flat(b,sg,x,[[z0,y0],[z1,y0],[z1,y1],[z0,y1]],k);
const rrc=(z0,z1,y0,y1,r,n=2)=>{const P=[];for(const[z,y,a0]of[[z1-r,y1-r,0],[z0+r,y1-r,1],[z0+r,y0+r,2],[z1-r,y0+r,3]])for(let i=0;i<=n;i++){const a=(a0+i/n)*Math.PI/2;P.push([z+Math.cos(a)*r,y+Math.sin(a)*r]);}return P;};
const evn=(a,b,n,w)=>{const g=(b-a-n*w)/(n+1);return Array.from({length:n},(_,i)=>a+g+i*(w+g));};
/* turn a half model round and add it, for vehicles with two equal ends */
function twin(b){const n=b.p.length;for(let i=0;i<n;i+=3){b.p.push(-b.p[i],b.p[i+1],-b.p[i+2]);b.n.push(-b.n[i],b.n[i+1],-b.n[i+2]);b.c.push(b.c[i],b.c[i+1],b.c[i+2]);}return b;}
/* buffers, screw coupling and hoses on the end that faces d (-1 front) */
function drawgear(b,z,d,fine,g=1){const st=col('#6A6561'),dk=col('#1C1D21'),n=fine?12:7,Z=(a,c)=>d>0?[z+a*g,z+c*g]:[z-c*g,z-a*g],cz=(x,y,a,c,r,k)=>{const[p,q]=Z(a,c);for(let i=0;i<n;i++){const t=i/n*6.2832,u=(i+1)/n*6.2832,A=[Math.cos(t),Math.sin(t)],E=[Math.cos(u),Math.sin(u)];
      fq(b,[[x+A[0]*r,y+A[1]*r,p],[x+A[0]*r,y+A[1]*r,q],[x+E[0]*r,y+E[1]*r,q],[x+E[0]*r,y+E[1]*r,p]],[A[0],A[1],0],k);const f=d>0?q:p;b.tri(...(d>0?[[x,y,f],[x+A[0]*r,y+A[1]*r,f],[x+E[0]*r,y+E[1]*r,f]]:[[x,y,f],[x+E[0]*r,y+E[1]*r,f],[x+A[0]*r,y+A[1]*r,f]]),k);}};
  for(const x of[-.87,.87]){cz(x,1.08,0,.36,.12,st);cz(x,1.08,.36,.5,.085,col('#A8ACB2'));cz(x,1.08,.49,.55,.23,dk);}
  b.box(ID,-.16,.16,.94,1.16,...Z(0,.42),dk);b.box(ID,-.06,.06,.72,1.0,...Z(.3,.5),st);for(const x of[-.5,.5])b.box(ID,x-.035,x+.035,.55,1.0,...Z(.08,.16),dk);}

/* ---- coaches ---- */
function hcoach(S,fine,last,seed){
  const body=new B(),det=new B(),gls=new B(),glow=new B(),leaf=new B(),tail=new B(),name=[],dd=S.k==='dd',K=S.k||'g',yb=dd?.95:HY,hh=dd?3.35:HH,y=f=>yb+(1-f)*hh,z0=-HL/2,z1=HL/2,W=HW,hs=(a,b=0)=>hash(a*7+seed*31,b+3);
  const c=h=>col(h),roof=c('#B9BCC1'),dark=c('#15181d'),un=c('#2c3037'),seam=c('#6a7078'),glass=c('#0d131a'),alu=c('#aab1b9'),railK=c(S.rail||'#D8DCE2'),liv=S.g?livery(S):null,dcol=c(S.door||S.g[Math.min(1,S.g.length-1)][1]);
  const cAt=f=>f<.15?(liv?mix3(liv(.02),roof,.7):roof):liv?liv(f):K==='icf'?c(f<.33?S.body:f<.64?S.band:S.body2):K==='lhb'?c(f<.71?S.body:S.low):K==='vis'?c(f>.78&&f<.85?S.teal:S.body):c(S.body);
  /* doors: the general coach has four on each side, always open */
  const DD=S.four?[DZ,DZ+(HL-2*DZ)/3,HL-DZ-(HL-2*DZ)/3,HL-DZ].map(q=>z0+q):[z0+DZ,z1-DZ],dy0=FLR-.06,dy1=y(dd?.24:.2);
  /* side walls with real door openings, then the curved roof */
  {const F=new Set([.15,1,(yb+hh-dy0)/hh,(yb+hh-dy1)/hh]);if(S.g){for(const[f]of S.g)F.add(f);for(const[a,h]of S.bands||[]){F.add(a);F.add(a+h);}}else for(const f of K==='icf'?[.33,.64]:K==='lhb'?[.71]:K==='vis'?[.78,.85]:[])F.add(f);
    const R=[...F].filter(f=>f>=.15&&f<=1).sort((a,b)=>a-b),Z=[z0,...DD.flatMap(q=>[q-DH,q+DH]),z1];
    for(const sg of[1,-1])for(let i=0;i<R.length-1;i++){const a=y(R[i+1]),e=y(R[i]),m=(R[i]+R[i+1])/2,k=cAt(m);if(R[i+1]-R[i]<.001)continue;for(let j=0;j<Z.length-1;j++)if(!(j%2&&(a+e)/2>dy0&&(a+e)/2<dy1))rct(body,sg,W,Z[j],Z[j+1],a,e,k);}
    const n=fine?9:5,P=[];for(let i=0;i<=n*2;i++){const t=i/(n*2)*Math.PI,s=Math.sin(t),q=Math.cos(t);P.push([[Math.sign(q)*Math.pow(Math.abs(q),.72)*W,y(.15)+Math.pow(s,.86)*hh*.15],[q*.9,s+.12]]);}
    for(let i=0;i<P.length-1;i++){const[a,A]=P[i],[e,E]=P[i+1],k=cAt(.15-Math.sin((i+.5)/(n*2)*Math.PI)*.15);fq(body,[[a[0],a[1],z0],[a[0],a[1],z1],[e[0],e[1],z1],[e[0],e[1],z0]],[(A[0]+E[0])/2,(A[1]+E[1])/2,0],k,[[...A,0],[...A,0],[...E,0],[...E,0]]);
      for(const[z,d]of[[z0,-1],[z1,1]])fq(body,[[a[0],a[1],z],[e[0],e[1],z],[e[0],yb,z],[a[0],yb,z]],[0,0,d],shade(cAt(.9),.85));}
    for(const z of[z0+.02,z1-.02])for(const x of[-W,W])det.box(ID,x-.03,x+.03,yb,y(.15),z-.05,z+.05,shade(cAt(.3),.8));
    for(const sg of[1,-1]){det.box(ID,...(sg>0?[W-.02,W+.035]:[-W-.035,-W+.02]),y(.15)-.03,y(.15)+.02,z0,z1,shade(roof,.75));rct(det,sg,W+.006,z0,z1,yb,yb+.05,un);}
    fq(body,[[-W,yb,z0],[W,yb,z0],[W,yb,z1],[-W,yb,z1]],[0,-1,0],dark);}
  /* shapes of the colour scheme, both ends and both sides: [u from the end, f] */
  const art=(P,k,o=.004)=>{for(const sg of[1,-1])for(const e of[1,-1])flat(det,sg,W+o,P.map(([u,f])=>[e*(HL/2-u*UH),y(f)]),c(k));};
  if(K==='lhb'){art([[0,.15],[.37,.71],[.37,1],[0,1]],S.low);if(S.flash)for(const o of[0,.1])for(const sg of[1,-1])flat(det,sg,W+.005,[[.82+o,.88],[.87+o,.88],[1.02+o,.7],[.97+o,.7]].map(([u,f])=>[z1-u*UH,y(f)]),c(S.body));}
  if(K==='vis'){art([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],S.teal);art([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],S.teal);art([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],S.body,.006);}
  if(dd)for(const sg of[1,-1]){flat(det,sg,W+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([u,f])=>[z1-u*UH,y(f)]),c(S.mid));}
  if(dd){const a=1.66*UH;det.box(ID,-W,W,.42,yb,z0+a,z1-a,c(S.mid));}
  /* windows */
  let kk=0;const cool=[.98,.92,.76],warm=[1,.82,.52];
  const win=(za,w,f0,f1,bar)=>{const k=kk++,ya=y(f1),ye=y(f0),zb=za+w;for(const sg of[1,-1]){const q=k*2+(sg>0?1:0);
      flat(det,sg,W+.008,rrc(za-.06,zb+.06,ya-.06,ye+.06,bar?.03:.12),bar?alu:seam);
      if(bar&&hs(q,9)<.1){for(let i=0;i<6;i++)rct(det,sg,W+.014,za,zb,lerp(ya,ye,i/6)+.012,lerp(ya,ye,(i+1)/6),c(i%2?'#86a9b5':'#A4CFDD'));continue;} // shutter down
      flat(gls,sg,W+.014,rrc(za,zb,ya,ye,bar?.02:.09),glass);const g=bar?warm:cool;if(hs(q,5)<.9)flat(glow,sg,W+.018,rrc(za+.03,zb-.03,ya+.03,ye-.03,.04),shade(g,.8));
      if(fine){const n=w>1.2?2:1;for(let j=0;j<n;j++)if(hs(q,j)<.72){const p=lerp(za,zb,(j+.5)/n)+(hs(q,j+20)-.5)*.2,s=ya+.02,m=shade(col(SHIRT[(hs(q,j+40)*SHIRT.length)|0]),.55);flat(det,sg,W+.021,rrc(p-.19,p+.19,s,s+.24,.07),m);flat(det,sg,W+.021,rrc(p-.095,p+.095,s+.23,s+.45,.09,3),shade(col(SKIN[(hs(q,j+60)*SKIN.length)|0]),.65));}}
      if(bar)for(let i=1;i<(fine?6:3);i++){const t=lerp(ya,ye,i/(fine?6:3));rct(det,sg,W+.028,za,zb,t-.011,t+.011,c('#c3cad1'));}
      else rct(gls,sg,W+.02,za+.05,za+.05,ya,ye,glass);}};
  const row=(a,b,n,w,f0,f1,bar)=>evn(a,b,n,w).forEach(z=>win(z,w,f0,f1,bar)),ed=DH+.28,ds=DD[0]+ed,de=DD[DD.length-1]-ed,R=u=>z1-u*UH; // R: from the rear end
  const shut=q=>{const w=1.12;for(const sg of[1,-1]){const a=y(.95),e=y(.2);rct(det,sg,W+.006,q-w-.08,q+w+.08,a-.04,e+.08,shade(dcol,.5));rct(det,sg,W+.012,q-w,q+w,a,e,mix3(dcol,[1,1,1],.12));for(let i=1;i<(fine?11:5);i++){const t=lerp(a,e,i/(fine?11:5));rct(det,sg,W+.018,q-w,q+w,t-.014,t+.014,shade(dcol,.6));}
      rct(det,sg,W+.02,q-.02,q+.02,a,e,dark);for(const o of[-.2,.2])det.box(ID,...(sg>0?[W+.01,W+.06]:[-W-.06,-W-.01]),1.95,2.3,q+o-.025,q+o+.025,c('#E4E6EA'));det.box(ID,...(sg>0?[W,W+.05]:[-W-.05,-W]),e+.07,e+.12,q-w-1,q+w+1,seam);}};
  if(S.van){const ic=K==='icf'||K==='g',w=ic?1.0:1.45;if(S.van===1){shut(R(1.95));row(ds,R(2.42),ic?6:4,w,.34,.6,ic&&K==='icf');win(R(1.42),.8,.34,.6,0);}else{shut(R(1.5));shut(R(3.9));row(R(3.35),R(2.05),2,w,.34,.6,ic);}}
  else if(K==='icf'){if(S.tin)row(ds,de,9,1.28,.36,.61,0);else DD.slice(1).forEach((d,i)=>row(DD[i]+ed,d-ed,S.four?3:11,S.four?1.15:1.02,.36,.61,1));}
  else if(K==='lhb')row(ds,de,S.n,S.w*UH,.31,.59,0);
  else if(K==='vis'){row(ds+.6,de-.6,6,2.25,.2,.68,0);const a=ds+.6,b=de-.6,n=6;for(let i=0;i<n;i++){const p=lerp(a,b,i/n)+.12,q=lerp(a,b,(i+1)/n)-.12;for(const sg of[1,-1]){const V=(x,h,z)=>[sg*x,h,z],t=y(0);fq(gls,[V(1.42,t-.16,p),V(1.42,t-.16,q),V(.18,t+.035,q),V(.18,t+.035,p)],[sg*.3,1,0],c('#2a5a68'));fq(glow,[V(1.4,t-.13,p+.05),V(1.4,t-.13,q-.05),V(.2,t+.055,q-.05),V(.2,t+.055,p+.05)],[sg*.3,1,0],[.6,.5,.34]);}}}
  else if(dd){row(ds+.4,de-.4,7,1.35,.2,.42,0);row(z0+1.75*UH,z1-1.75*UH,6,1.3,.7,.93,0);}
  else row(ds,de,9,1.3,S.wy||.28,(S.wy||.28)+(S.wh||.26),0);
  /* doorways: a lit vestibule behind each opening; the leaf swings inwards */
  const wall=c('#b9b3a4'),man=(b,x,z,q,sg)=>{const T=col(SHIRT[(hs(q,71)*SHIRT.length)|0]),sk=col(SKIN[(hs(q,72)*SKIN.length)|0]),f=FLR;b.box(ID,x-.11,x+.11,f,f+.8,z-.15,z+.15,c('#2b3240'));b.box(ID,x-.13,x+.13,f+.78,f+1.38,z-.2,z+.2,T);b.box(ID,x-.1,x+.1,f+1.42,f+1.66,z-.095,z+.095,sk);b.box(ID,x-.11,x+.11,f+1.6,f+1.72,z-.105,z+.105,dark);b.box(ID,...(sg>0?[x,x+.42]:[x-.42,x]),f+1.1,f+1.2,z+.17,z+.26,sk);};
  DD.forEach((d,i)=>{for(const sg of[1,-1]){const a=d-DH,b=d+DH,xi=sg*.55,xo=sg*W,S2=[sg,0,0];fq(det,[[xi,dy0,a],[xi,dy0,b],[xi,dy1,b],[xi,dy1,a]],S2,wall);fq(glow,[[xi+sg*.02,dy0,a],[xi+sg*.02,dy0,b],[xi+sg*.02,dy1,b],[xi+sg*.02,dy1,a]],S2,[.62,.5,.32]);
      fq(det,[[xi,dy0,a],[xo,dy0,a],[xo,dy1,a],[xi,dy1,a]],[0,0,1],shade(wall,.8));fq(det,[[xi,dy0,b],[xo,dy0,b],[xo,dy1,b],[xi,dy1,b]],[0,0,-1],shade(wall,.8));fq(det,[[xi,dy0,a],[xo,dy0,a],[xo,dy0,b],[xi,dy0,b]],[0,1,0],c('#6b655b'));fq(det,[[xi,dy1,a],[xo,dy1,a],[xo,dy1,b],[xi,dy1,b]],[0,-1,0],shade(wall,.6));
      for(const e of[-1,1])cylY(det,sg*(W+.055),d+e*(DH+.09),1.35,2.75,.02,fine?6:4,railK);
      for(const[h,o]of[[.98,.0],[.68,-.06]])det.box(ID,...(sg>0?[W-.28+o,W+.02+o]:[-W-.02-o,-W+.28-o]),h-.03,h,d-.42,d+.42,c('#9aa0a8'));for(const e of[-.42,.42])det.box(ID,...(sg>0?[W-.1,W-.06]:[-W+.06,-W+.1]),.66,yb,d+e-.02,d+e+.02,un);
      if(S.four){if(hs(i*3+(sg>0?1:0),77)<.5)man(det,sg*(W-.32),d+.2,i*3+(sg>0?1:0),sg);}}});
  if(!S.four){const L=(b,x,z,s)=>{b.box({x,y:0,z,rx:1,rz:0},-.025,.025,dy0,dy1,0,DH*2,dcol);for(const g of[1,-1]){rct(b,g,s*0+g*x+.03,z+.22,z+.7,2.3,2.95,seam);rct(b,g,g*x+.034,z+.26,z+.66,2.34,2.91,glass);rct(b,g,g*x+.034,z+.78,z+.85,1.95,2.2,c('#d8dce2'));}};
    L(leaf,0,0,1);for(const d of DD)L(det,W-.06,d-DH,1);}
  /* roof gear */
  {const t=y(0);if(S.ac||K==='lhb'||K==='g')for(const z of[-HL*.3,HL*.3]){const e=z<0?1:-1;det.box(ID,-1.0,1.0,t-.1,t+.2,z-1.7,z+1.7,c('#a5aab1'));det.box(ID,-.8,.8,t+.2,t+.25,z-1.5,z+1.5,c('#8b9098'));if(fine)for(const q of[-.8,.8])cylY(det,0,z+q,t+.25,t+.28,.48,14,un);}
    else if(K==='icf')for(let i=0;i<6;i++)for(const x of[-.62,.62]){const z=lerp(z0+2.4,z1-2.4,i/5);det.box(ID,x-.16,x+.16,t-.14,t+.06,z-.22,z+.22,c('#8f949b'));}
    if(fine&&K!=='vis')for(let i=1;i<9;i++){const z=lerp(z0,z1,i/9);det.box(ID,-.9,.9,t-.06,t+.012,z-.02,z+.02,shade(roof,.8));}}
  /* under the floor */
  if(!dd){const a=c('#4b4f57');det.box(ID,-1.2,1.2,.46,yb,-4.2,-2.5,c('#5A5E66'));det.box(ID,-1.25,1.25,.38,yb,-1.9,.5,a);if(fine)for(let i=0;i<5;i++)for(const sg of[1,-1])rct(det,sg,1.255,-1.75+i*.46,-1.45+i*.46,.46,.95,c('#343840'));det.box(ID,-1.2,1.2,.5,yb,1.3,2.7,c('#61656D'));cylX(det,-1.1,1.1,.72,3.7,.26,10,c('#6B7078'));}
  for(const x of[-.95,.95])det.box(ID,x-.06,x+.06,.9,yb,z0+.1,z1-.1,un);
  drawgear(det,z0,-1,fine,.58);drawgear(det,z1,1,fine,.58);
  for(const[z,d]of[[z0,-1],[z1,1]]){const g=d>0?[z,z+.06]:[z-.06,z];det.box(ID,-.62,.62,FLR-.1,3.3,...g,dark);}
  if(last){det.box(ID,-.45,.45,FLR,3.2,z1+.05,z1+.1,shade(cAt(.9),.8));for(const x of[-1.2,1.2]){det.box(ID,x-.14,x+.14,1.6,1.92,z1,z1+.09,dark);tail.box(ID,x-.09,x+.09,1.67,1.85,z1+.09,z1+.11,[1,1,1]);}
    det.box(ID,-1.42,-.82,2.35,2.85,z1+.01,z1+.05,c('#F2C230'));for(const[x0,x1,y0,y1]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])det.box(ID,x0,x1,y0,y1,z1+.05,z1+.06,dark);{const V=(x,h)=>[x,h,z1+.06];fq(det,[V(-1.1,2.78),V(-1.04,2.78),V(-.96,2.42),V(-1.0,2.42)],[0,0,1],dark);fq(det,[V(-.92,2.78),V(-.86,2.78),V(-.96,2.42),V(-1.0,2.42)],[0,0,1],dark);}}
  if(!S.van&&!dd&&K!=='vis')name.push([-1.7,1.7]);
  return{body,det,gls,glow,name,leaf:leaf.empty?null:leaf,tail,DD,bg:[z0+1.12*UH,z1-1.12*UH],ny:[y(.268),y(.172)],dcol};
}
/* rubber bellows between two coaches: nearly as wide and as high as the coach, so no daylight shows through */
/* ---------- v63: goods trains ----------
   The app sends o.rake with goods:true and, per wagon, what the 2D drawing (wag53, wagon10, brk55) uses: kind, number, container colours, load.
   Lettering for the whole train is drawn once into one picture (marks63); each wagon lists its plates in mk: [side, x, z from, z to, y from, y to, key]. */
const GL=16.2,GG=1.28,GB=5.2,DK=1.2,G1=1.02; // wagon length, gap between wagons, bogie centre, deck height, half wheelbase
/* turned shape round a line along z at height y0: P is the profile [[z,r]...], A the angles, kf(sin of the angle) the colour */
function lathe(b,y0,P,A,kf){const N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],e=P[Math.min(P.length-1,i+1)],dz=e[0]-a[0],dr=e[1]-a[1],l=Math.hypot(dz,dr)||1;return[dz/l,-dr/l];});
  for(let j=0;j<A.length-1;j++){const s=Math.sin(A[j]),c=Math.cos(A[j]),u=Math.sin(A[j+1]),v=Math.cos(A[j+1]),m=(A[j]+A[j+1])/2;for(let i=0;i<P.length-1;i++){const[p,q]=[P[i],P[i+1]],[n,o]=[N[i],N[i+1]],h=[(n[0]+o[0])/2,(n[1]+o[1])/2];
    fq(b,[[c*p[1],y0+s*p[1],p[0]],[c*q[1],y0+s*q[1],q[0]],[v*q[1],y0+u*q[1],q[0]],[v*p[1],y0+u*p[1],p[0]]],[Math.cos(m)*h[0],Math.sin(m)*h[0],h[1]],kf(Math.sin(m),(p[0]+q[0])/2),[[c*n[0],s*n[0],n[1]],[c*o[0],s*o[0],o[1]],[v*o[0],u*o[0],o[1]],[v*n[0],u*n[0],n[1]]]);}}}
/* curved roof with closed ends */
function vault(b,w,y0,h,z0,z1,n,k,ke=k,pw=.8){const P=[];for(let i=0;i<=n;i++){const t=i/n*Math.PI,s=Math.sin(t),q=Math.cos(t);P.push([Math.sign(q)*Math.pow(Math.abs(q),pw)*w,y0+Math.pow(s,.9)*h,q*.7,s+.15]);}
  for(let i=0;i<n;i++){const a=P[i],e=P[i+1],A=[a[2],a[3],0],E=[e[2],e[3],0];fq(b,[[a[0],a[1],z0],[a[0],a[1],z1],[e[0],e[1],z1],[e[0],e[1],z0]],[(A[0]+E[0])/2,(A[1]+E[1])/2,0],k,[A,A,E,E]);for(const[z,d]of[[z0,-1],[z1,1]])fq(b,[[a[0],a[1],z],[e[0],e[1],z],[e[0],y0-.01,z],[a[0],y0-.01,z]],[0,0,d],ke);}}
/* a flat bar from (z0,y0) to (z1,y1) standing out from a side wall */
const brace=(b,sg,x,z0,y0,z1,y1,w,t,k)=>{const l=Math.hypot(z1-z0,y1-y0)||1,a=-(y1-y0)/l*w,c=(z1-z0)/l*w;slab(b,...(sg>0?[x,x+t]:[-x-t,-x]),[[z0+a,y0+c],[z1+a,y1+c],[z1-a,y1-c],[z0-a,y0-c]],k);};
function bogieG(fine){const b=new B(),fr=col('#54463f'),lt=col('#8a7a70'),dk=col('#1d1b1a'),sp=col('#8d6a3c'),n=fine?12:6;
  for(const g of[1,-1]){const x=(a,c)=>g>0?[a,c]:[-c,-a],S=(a,c,q,k)=>slab(b,...x(a,c),q,k);
    S(1.02,1.2,[[-.62,.66],[.62,.66],[.62,.84],[-.62,.84]],fr);S(1.02,1.2,[[-.55,.2],[.55,.2],[.55,.34],[-.55,.34]],fr); // cast side frame with a window for the springs
    for(const e of[1,-1]){const Z=q=>q.map(p=>[p[0]*e,p[1]]);S(1.02,1.2,Z([[.6,.66],[.6,.84],[1.3,.72],[1.3,.58]]),fr);S(1.02,1.2,Z([[.42,.2],[.42,.68],[.6,.68],[.6,.3]]),fr);S(1.02,1.18,Z([[.5,.2],[.58,.34],[.86,.6],[.94,.5]]),fr);
      cylX(b,...x(1.0,1.24),WR,e*G1,.15,n,fr,lt);cylX(b,...x(1.24,1.27),WR,e*G1,.09,n,lt,dk);}
    for(const q of[-.26,0,.26])for(let i=0;i<(fine?4:2);i++)cylY(b,g*1.12,q,.35+i*.08,.39+i*.08,.11,n,i%2?lt:sp);}
  b.box(ID,-1.1,1.1,.5,.8,-.24,.24,fr);for(const e of[1,-1])b.box(ID,-.85,.85,.36,.46,e*.5-.06,e*.5+.06,dk);b.box(ID,-.2,.2,.8,.95,-.2,.2,dk);return b;}
/* one wagon; last = the brake van that closes the train */
function wagon(S,fine,last){
  const body=new B(),det=new B(),gls=new B(),glow=new B(),tail=new B(),mk=[],c=h=>col(h),t=S.t,E=GL/2,e=.85,a=-E+e,z=E-e,W=1.52,L=z-a,red=t==='ds',ye=c('#E9B622'),un=c('#33353B'),fr=c(red?'#8E3A30':'#33353B'),dark=c('#15181d'),n=fine?14:8;
  const sgs=[1,-1],sides=f=>sgs.forEach(f),bars=(za,zb,y1,xs=[-1.36,-.5,.5,1.36])=>{/* railing across an end platform */for(const x of xs)det.box(ID,x-.025,x+.025,DK,y1,za-.025,za+.025,ye);for(const y of[lerp(DK,y1,.5),y1])det.box(ID,xs[0],xs[xs.length-1],y-.025,y+.025,za-.025,za+.025,ye);
    sides(s=>{for(const y of[lerp(DK,y1,.5),y1])det.box(ID,s*1.36-.025,s*1.36+.025,y-.025,y+.025,Math.min(za,zb),Math.max(za,zb),ye);});},ends=(y1)=>{for(const d of[-1,1])bars(d*(E-.12),d*(z+.06),y1);};
  /* underframe, buffers, brake gear */
  det.box(ID,-.34,.34,.86,DK,-E+.05,E-.05,un);sides(s=>det.box(ID,...(s>0?[1.28,1.46]:[-1.46,-1.28]),.95,DK,-E+.08,E-.08,fr));for(const d of[-1,1])det.box(ID,-1.46,1.46,.88,DK,...(d>0?[E-.28,E-.02]:[-E+.02,-E+.28]),fr);det.box(ID,-1.4,1.4,DK-.05,DK,-E+.1,E-.1,shade(fr,.8));
  for(const q of[-GB,GB])det.box(ID,-1.3,1.3,.92,1.16,q-.22,q+.22,un);drawgear(det,-E,-1,fine,1.15);drawgear(det,E,1,fine,1.15);
  if(t!=='boxn'&&t!=='bcfc'){lathe(det,.72,[[-1.3,.02],[-1.28,.2],[-1.15,.27],[.5,.27],[.63,.2],[.65,.02]],Array.from({length:n+1},(_,i)=>i/n*6.2832),()=>c('#54504E'));det.box(ID,-.9,.9,.6,.95,1.1,1.35,un);}
  {const q=t==='boxn'||t==='bcfc'?a+.5:L*.14,wy=t==='boxn'||t==='bcfc'?1.45:.82,r=.3,k=c(red?'#E0A820':'#B5382E');sides(s=>{for(let i=0;i<10;i++){const u=i/10*6.2832,v=(i+1)/10*6.2832;brace(det,s,1.56,q+Math.cos(u)*r,wy+Math.sin(u)*r,q+Math.cos(v)*r,wy+Math.sin(v)*r,.022,.04,k);}brace(det,s,1.56,q-r,wy,q+r,wy,.018,.03,k);brace(det,s,1.56,q,wy-r,q,wy+r,.018,.03,k);cylX(det,...(s>0?[1.4,1.6]:[-1.6,-1.4]),wy,q,.04,6,un);});} // hand brake wheel
  const box=(y1,k,x=W)=>{sides(s=>rct(body,s,x,a,z,DK,y1,k));for(const[q,d]of[[a,-1],[z,1]])fq(body,[[-x,DK,q],[x,DK,q],[x,y1,q],[-x,y1,q]],[0,0,d],shade(k,.92));},rib=(q,y0,y1,k,w=.06,o=.055)=>sides(s=>det.box(ID,...(s>0?[W,W+o]:[-W-o,-W]),y0,y1,q-w,q+w,k));
  const two=(za,ya,h=.62)=>{mk.push([0,za,za+h*3.1,ya,ya+h,'a'+S.i]);};
  if(t==='bcn'){const k=c('#A63A32'),kr=shade(k,.66),ry=3.42,d0=-1.3,d1=1.3;box(ry,k);vault(body,W+.04,ry,.56,a-.05,z+.05,fine?14:8,c('#A9ACB0'),shade(k,.9),.6);
    for(let i=1;i<12;i++){const q=a+i*L/12;vault(det,W+.05,ry+.012,.565,q-.025,q+.025,fine?10:6,c('#85888d'),c('#85888d'),.6);}
    if(fine)sides(s=>{for(let i=1;i<11;i++)rct(det,s,W+.004,a,z,DK+i*(ry-DK)/11-.008,DK+i*(ry-DK)/11+.008,shade(k,.82));});
    for(let i=0;i<=5;i++)for(const q of[a+i*(d0-a)/5,d1+i*(z-d1)/5])rib(clamp(q,a+.06,z-.06),DK,ry,kr);sides(s=>{const X=(p,q)=>s>0?[W+p,W+q]:[-W-q,-W-p];
      det.box(ID,...X(0,.06),DK+.06,ry-.08,d0+.1,d1-.1,mix3(k,[1,1,1],.05));det.box(ID,...X(.02,.09),ry-.1,ry-.02,d0-.5,d1+.5,kr);det.box(ID,...X(.02,.09),DK,DK+.07,d0-.5,d1+.5,kr);for(const q of[-.012,.0])rct(det,s,W+.064,q-.012,q+.014,DK+.07,ry-.1,kr);rct(det,s,W+.064,d0+.1,d1-.1,2.28,2.32,kr);
      for(const q of[-.22,.18]){det.box(ID,...X(.06,.1),2.0,2.75,q-.02,q+.02,c('#D8C6B8'));det.box(ID,...X(.06,.1),2.3,2.36,q-.16,q+.16,c('#D8C6B8'));}for(const q of[a+.2,z-1.05])rct(det,s,W+.065,q,q+.85,1.48,1.64,ye);});
    for(const[q,d]of[[a,-1],[z,1]])for(const x of[-.75,0,.75])det.box(ID,x-.05,x+.05,DK,ry,...(d>0?[q,q+.05]:[q-.05,q]),kr);ends(2.95);two(a+1.35,2.42);}
  else if(t==='tank'){const r=1.3,cy=2.72,ba=Math.asin(.15),A=[];{const m=fine?14:8;for(let i=0;i<=m;i++)A.push(ba+i/m*(Math.PI-2*ba));A.push(Math.PI+ba);for(let i=1;i<=m;i++)A.push(Math.PI+ba+i/m*(Math.PI-2*ba));A.push(2*Math.PI+ba);}
    const wh=c('#F3F1EC'),or=c('#E5641E'),D=[[.0,.002],[.03,.35],[.12,.72],[.28,1.0],[.5,1.2],[.75,1.3]],zz=(v)=>a-.05+v,Z2=v=>z+.05-v;
    lathe(body,cy,[...D.map(p=>[zz(p[0]),p[1]*r/1.3]),...[...D].reverse().map(p=>[Z2(p[0]),p[1]*r/1.3])],A,(s,q)=>Math.abs(s)<.14&&Math.abs(q)<z-.5?or:wh);
    const CA=Array.from({length:(fine?24:14)+1},(_,i)=>i/(fine?24:14)*6.2832);for(const f of[.16,.36,.64,.84]){const q=a+L*f;lathe(det,cy,[[q-.07,r],[q-.065,r+.022],[q+.065,r+.022],[q+.07,r]],CA,()=>c('#B9BCC1'));}
    for(const f of[.16,.84]){const q=a+L*f;sides(s=>slab(det,...(s>0?[.55,1.2]:[-1.2,-.55]),[[q-.38,DK],[q+.38,DK],[q+.2,1.95],[q-.2,1.95]],c('#4A4D53')));}
    const ty=cy+r,rl=c('#A6AAB0');cylY(det,0,0,ty-.1,ty+.28,.42,n,c('#C3C6CB'),c('#8E9298'));cylY(det,0,0,ty+.2,ty+.25,.5,n,c('#8E9298'));det.box(ID,-.5,.5,ty-.02,ty+.03,-3.6,3.6,c('#8f939a')); // dome and walkway
    for(const x of[-.5,.5])for(const[p,q]of[[-3.6,-.7],[.7,3.6]]){for(const y of[.24,.45])det.box(ID,x-.018,x+.018,ty+y-.018,ty+y+.018,p,q,rl);for(const v of[p,(p+q)/2,q])det.box(ID,x-.018,x+.018,ty-.1,ty+.45,v-.018,v+.018,rl);}
    sides(s=>{const X=o=>s>0?[r+.1+o,r+.14+o]:[-r-.14-o,-r-.1-o];for(const q of[-.22,.22])det.box(ID,...X(0),DK,cy+.75,q-.02,q+.02,rl);for(let i=0;i<9;i++)det.box(ID,...X(0),DK+.15+i*.26,DK+.18+i*.26,-.22,.22,rl);for(const q of[-.22,.22]){const w=[[s*(r+.12),cy+.75],[s*(r*.72),cy+r*.86],[s*.5,ty+.02]];for(let i=0;i<2;i++){const[A1,A2]=[w[i],w[i+1]];fq(det,[[A1[0],A1[1],q-.02],[A1[0],A1[1],q+.02],[A2[0],A2[1],q+.02],[A2[0],A2[1],q-.02]],[s*.5,.8,0],rl);}}});
    ends(2.35);mk.push([0,a+L*.2,a+L*.2+1.75,cy+.28,cy+.86,'b'+S.i,r-.02]);mk.push([0,a+L*.7,a+L*.7+1.1,cy-.5,cy+.5,'h'+S.hz,r+.045]);}
  else if(t==='ds'){const ch=2.6,y0=DK+.02,cw=L/2-.04,w=1.22,m=fine?24:10;for(let q=0;q<2;q++)for(let v=0;v<2;v++){const k=c(S.cs[q][v]),kd=shade(k,.62),z0=q?a:a+cw+.08,z1=z0+cw,ya=y0+v*ch,yb=ya+ch-.02,ci=.05;
      /* corrugated steel: real folds, so light catches them */
      const P=[];for(let i=0;i<m;i++){const p=(z1-z0-.24)/m,u=z0+.12+i*p;P.push([u,w],[u+p*.3,w],[u+p*.5,w-ci],[u+p*.8,w-ci]);}P.push([z1-.12,w]);sides(s=>{for(let i=0;i<P.length-1;i++){const A1=P[i],A2=P[i+1],d=(A1[1]-A2[1])/Math.max(.001,A2[0]-A1[0]);fq(body,[[s*A1[1],ya+.12,A1[0]],[s*A2[1],ya+.12,A2[0]],[s*A2[1],yb-.1,A2[0]],[s*A1[1],yb-.1,A1[0]]],[s,0,d],A1[1]<w&&A2[1]<w?shade(k,.9):k);}
        for(const[f,g]of[[ya,ya+.13],[yb-.11,yb]])det.box(ID,...(s>0?[w-.08,w+.012]:[-w-.012,-w+.08]),f,g,z0,z1,kd);for(const q2 of[z0,z1-.13])det.box(ID,...(s>0?[w-.1,w+.014]:[-w-.014,-w+.1]),ya,yb,q2,q2+.13,kd);
        for(const q2 of[z0-.005,z1-.165])for(const f of[ya-.005,yb-.1])det.box(ID,...(s>0?[w-.12,w+.022]:[-w-.022,-w+.12]),f,f+.11,q2,q2+.17,dark);});
      body.box(ID,-w+.05,w-.05,yb-.05,yb-.015,z0+.02,z1-.02,k);if(fine)for(let i=1;i<14;i++){const u=lerp(z0,z1,i/14);det.box(ID,-w+.12,w-.12,yb-.02,yb+.006,u-.07,u+.07,shade(k,.86));}
      for(const[u,d]of[[z0,-1],[z1,1]]){fq(body,[[-w+.05,ya,u+d*-.03],[w-.05,ya,u+d*-.03],[w-.05,yb,u+d*-.03],[-w+.05,yb,u+d*-.03]],[0,0,d],shade(k,.92));for(const y of[[ya,ya+.13],[yb-.11,yb]])det.box(ID,-w,w,...y,...(d>0?[u-.04,u]:[u,u+.04]),kd);if(d>0){det.box(ID,-.02,.02,ya+.13,yb-.1,u-.03,u-.01,dark);for(const x of[-.85,-.35,.35,.85])det.box(ID,x-.025,x+.025,ya+.1,yb-.08,u-.02,u+.035,c('#b9bec6'));}}
      if(S.nm[q][v])mk.push([0,z0+.5,z0+.5+cw*.62,ya+1.0,ya+1.75,'n'+S.nm[q][v]+(S.dk[q][v]?1:0),w+.02]);}
    for(let i=0;i<7;i++){const q=lerp(a+.1,z-.1,i/6);sides(s=>det.box(ID,...(s>0?[1.2,1.5]:[-1.5,-1.2]),DK-.14,DK+.06,q-.1,q+.1,ye));}for(const d of[-1,1])bars(d*(E-.12),d*(z+.1),2.3);}
  else if(t==='boxn'){const k=c('#4A7296'),ks=mix3(k,[1,1,1],.12),kd=shade(k,.66),bt=3.62,mid=2.12,w=1.5,C=(S.ore?['#7E4028','#5E2E1C','#9A5638']:['#24262B','#15161A','#3C4048']).map(c);
    sides(s=>rct(body,s,w,a,z,mid,bt,k));for(const[q,d]of[[a,-1],[z,1]])fq(body,[[-w,mid,q],[w,mid,q],[w,bt,q],[-w,bt,q]],[0,0,d],shade(k,.94));
    sides(s=>{rct(det,s,w+.004,a,z,mid-.02,mid+.1,kd);for(let i=0;i<6;i++){const p=a+i*L/6,q=p+L/6;brace(det,s,w,...(i%2?[p,bt-.1,q,mid+.12]:[p,mid+.12,q,bt-.1]),.085,.055,ks);}for(let i=0;i<=6;i++){const q=clamp(a+i*L/6,a+.09,z-.09);det.box(ID,...(s>0?[w,w+.1]:[-w-.1,-w]),mid-.05,bt,q-.09,q+.09,kd);}det.box(ID,...(s>0?[w-.08,w+.12]:[-w-.12,-w+.08]),bt-.05,bt+.07,a-.08,z+.08,ks);for(const q of[a+.15,z-.95])rct(det,s,w+.06,q,q+.8,2.52,2.66,ye);});
    for(const[q,d]of[[a,-1],[z,1]]){det.box(ID,-w-.1,w+.1,bt-.05,bt+.07,q-.08,q+.08,ks);for(const x of[-.9,0,.9])det.box(ID,x-.06,x+.06,mid,bt,...(d>0?[q,q+.07]:[q-.07,q]),kd);}
    /* sloping floor: three hoppers with a gate each */
    const gy=.62,hw=.5,hx=.95,kh=shade(k,.72),G=[-3.08,0,3.08],X=[a+.2,-1.54,1.54,z-.2];G.forEach((g,i)=>{const p=X[i],q=X[i+1];sides(s=>fq(body,[[s*w,mid,p],[s*w,mid,q],[s*hx,gy,g+hw],[s*hx,gy,g-hw]],[s,-.3,0],kh));fq(body,[[-w,mid,p],[w,mid,p],[hx,gy,g-hw],[-hx,gy,g-hw]],[0,-.3,-1],shade(kh,.85));fq(body,[[-w,mid,q],[w,mid,q],[hx,gy,g+hw],[-hx,gy,g+hw]],[0,-.3,1],shade(kh,.85));
      det.box(ID,-hx-.1,hx+.1,gy-.2,gy+.08,g-hw-.06,g+hw+.06,c('#6A5B52'));sides(s=>cylX(det,...(s>0?[hx+.08,hx+.22]:[-hx-.22,-hx-.08]),gy-.06,g,.13,n,c('#A89A8E')));});
    for(const[q,d]of[[a,-1],[z,1]])for(const x of[-1.3,1.3])slab(det,x-.05,x+.05,[[q-.04,DK],[q+.04,DK],[q+.04,mid],[q-.04,mid]],kd);
    /* the load: three low heaps of lumps */
    {const nz=fine?54:24,nx=fine?10:6,H=(i,j)=>{const u=i/nz,x=j/nx*2-1,ed=Math.min(1,Math.min(u,1-u)*14);return bt-.1+(.1+.34*Math.abs(Math.sin(u*Math.PI*3))*(1-x*x*.75)+.16*hash(i*31+j,S.i*7+3)*(1-x*x*.4))*ed;},V=(i,j)=>[(j/nx*2-1)*(w-.06),H(i,j),lerp(a+.06,z-.06,i/nz)];
      for(let i=0;i<nz;i++)for(let j=0;j<nx;j++){const kk=C[Math.floor(hash(i*7+j,S.i)*3)],A1=V(i,j),A2=V(i,j+1),A3=V(i+1,j+1),A4=V(i+1,j);body.up(A1,A2,A3,A4,kk);}}
    ends(2.35);mk.push([0,a+.3,a+2.1,3.0,3.56,'a'+S.i,w+.012]);}
  else if(t==='acr'){const k=c('#2E5A8A'),kd=c('#1E3E66'),kr=c('#244A74'),ry=3.95;box(ry,k);vault(body,W+.02,ry,.3,a,z,fine?10:6,shade(k,1.1),k,.6);for(let i=0;i<=14;i++)rib(clamp(a+i*L/14,a+.06,z-.06),DK,ry,kr,.05);sides(s=>{const X=s>0?[W,W+.075]:[-W-.075,-W];det.box(ID,...X,2.5,2.66,a,z,kd);det.box(ID,...X,ry-.12,ry,a,z,kd);
      for(let i=0;i<14;i++)for(const[y0,y1]of[[1.72,2.36],[2.95,3.62]]){if(i>0&&i<3&&y0>2)continue;const p=a+i*L/14+.12,q=a+(i+1)*L/14-.12,r=fine?4:2;for(let j=0;j<r;j++)rct(det,s,W+.006,p,q,lerp(y0,y1,j/r),lerp(y0,y1,(j+.55)/r),dark);}});mk.push([0,a+1.35,a+3.1,2.98,3.6,'a'+S.i]);
    for(const[q,d]of[[a,-1],[z,1]]){det.box(ID,-.02,.02,DK,ry,...(d>0?[q,q+.03]:[q-.03,q]),dark);for(const x of[-.7,.7])det.box(ID,x-.03,x+.03,DK+.1,ry-.1,...(d>0?[q,q+.07]:[q-.07,q]),c('#9fb3c8'));}ends(2.3);}
  else if(t==='bcfc'){const k=c('#8E9298'),kd=c('#74787E'),ry=3.3,mid=2.05;sides(s=>rct(body,s,W,a,z,mid,ry,k));for(const[q,d]of[[a,-1],[z,1]])fq(body,[[-W,mid,q],[W,mid,q],[W,ry,q],[-W,ry,q]],[0,0,d],shade(k,.92));vault(body,W,ry,.6,a,z,fine?14:8,mix3(k,[1,1,1],.12),shade(k,.92),.75);for(let i=0;i<=8;i++)rib(clamp(a+i*L/8,a+.06,z-.06),mid,ry,kd);
    const G=[-3.3,0,3.3],X=[a+.2,-1.65,1.65,z-.2],gy=.66;G.forEach((g,i)=>{const p=X[i],q=X[i+1],kh=shade(k,.8);sides(s=>fq(body,[[s*W,mid,p],[s*W,mid,q],[s*.8,gy,g+.35],[s*.8,gy,g-.35]],[s,-.3,0],kh));fq(body,[[-W,mid,p],[W,mid,p],[.8,gy,g-.35],[-.8,gy,g-.35]],[0,-.3,-1],shade(kh,.85));fq(body,[[-W,mid,q],[W,mid,q],[.8,gy,g+.35],[-.8,gy,g+.35]],[0,-.3,1],shade(kh,.85));cylX(det,-1.1,1.1,gy-.04,g,.14,n,c('#55585F'));cylY(det,0,g,ry+.52,ry+.72,.34,n,c('#6f737a'),c('#5b5f66'));});
    det.box(ID,-.75,-.45,ry+.58,ry+.62,a+.2,z-.2,c('#5b5f66'));det.box(ID,.45,.75,ry+.58,ry+.62,a+.2,z-.2,c('#5b5f66'));for(const[q,d]of[[a,-1],[z,1]])for(const x of[-1.3,1.3])slab(det,x-.05,x+.05,[[q-.04,DK],[q+.04,DK],[q+.04,mid],[q-.04,mid]],kd);ends(2.35);mk.push([0,a+.3,a+1.9,2.5,3.05,'a'+S.i]);}
  else if(t==='vpu'){const k=c('#8E3A26'),kd=c('#6E2A1A'),ry=3.5;box(ry,k);vault(body,W+.02,ry,.48,a-.03,z+.03,fine?14:8,c('#8d9096'),shade(k,.9),.65);sides(s=>{const X=(p,q)=>s>0?[W+p,W+q]:[-W-q,-W-p];rct(det,s,W+.004,a,z,3.16,3.3,c('#F2C230'));
      for(const f of[.3,.7]){const q=a+L*f;det.box(ID,...X(0,.05),DK+.05,3.02,q-1.2,q+1.2,kd);det.box(ID,...X(.02,.08),3.02,3.1,q-1.9,q+1.9,shade(kd,.8));rct(det,s,W+.055,q-.015,q+.015,DK+.08,3.0,dark);for(const u of[-.15,.15])det.box(ID,...X(.05,.09),1.95,2.5,q+u-.02,q+u+.02,c('#D8C6B8'));if(fine)for(let i=1;i<8;i++)for(const u of[-1.15,.05])rct(det,s,W+.054,q+u,q+u+1.1,DK+.05+i*.23,DK+.066+i*.23,shade(kd,.8));}
      for(const f of[.06,.5,.94]){const q=a+L*f;for(let i=0;i<4;i++)rct(det,s,W+.006,q-.35,q+.35,2.75+i*.09,2.8+i*.09,dark);}});for(const[q,d]of[[a,-1],[z,1]])for(const x of[-.75,0,.75])det.box(ID,x-.05,x+.05,DK,ry,...(d>0?[q,q+.05]:[q-.05,q]),kd);ends(2.3);mk.push([0,-1.45,1.45,2.35,2.85,'k']);}
  else{/* brake van: guard's cabin, an open veranda at each end */const k=c('#A63A32'),ce=E-3.05,ry=3.5,win=[[-ce+.75,-ce+2.0],[ce-2.0,ce-.75]];
    sides(s=>rct(body,s,W,-ce,ce,DK,ry,k));for(const d of[-1,1])fq(body,[[-W,DK,d*ce],[W,DK,d*ce],[W,ry,d*ce],[-W,ry,d*ce]],[0,0,d],shade(k,.92));vault(body,W+.12,ry,.42,-E+.05,E-.05,fine?14:8,c('#A9ACB1'),c('#8f9297'),.6);fq(body,[[-W-.1,ry,-E+.06],[W+.1,ry,-E+.06],[W+.1,ry,E-.06],[-W-.1,ry,E-.06]],[0,-1,0],c('#d9d5c8'));cylY(det,.5,ce-1,ry+.3,ry+.8,.1,8,c('#3E4046'));
    for(let i=0;i<=9;i++)rib(clamp(-ce+i*2*ce/9,-ce+.05,ce-.05),DK,ry,shade(k,.8),.03,.02);
    sides(s=>{rct(det,s,W+.03,-ce,ce,1.62,1.74,ye);for(const[p,q]of win){flat(det,s,W+.032,rrc(p-.07,q+.07,2.18,3.17,.06),c('#E8E4D8'));flat(gls,s,W+.038,rrc(p,q,2.25,3.1,.05),c('#0d131a'));flat(glow,s,W+.044,rrc(p+.03,q-.03,2.28,3.07,.05),shade([1,.83,.52],.75));}
      det.box(ID,...(s>0?[W+.02,W+.05]:[-W-.05,-W-.02]),DK+.04,3.22,-.6,.6,shade(k,.76));flat(gls,s,W+.056,rrc(-.34,.34,2.45,3.05,.05),c('#0d131a'));flat(glow,s,W+.062,rrc(-.31,.31,2.48,3.02,.05),shade([1,.83,.52],.75));for(const q of[-.72,.72])cylY(det,s*(W+.07),q,1.4,2.9,.02,5,ye);for(const h of[.5,.82])det.box(ID,...(s>0?[1.2,1.58]:[-1.58,-1.2]),h-.03,h,-.6,.6,c('#7C7F85'));});
    for(const d of[-1,1]){det.box(ID,-.42,.42,DK,3.2,...(d>0?[ce,ce+.03]:[-ce-.03,-ce]),shade(k,.76));{const x=d*(ce+.035);fq(gls,[[-.25,2.4,x],[.25,2.4,x],[.25,3.0,x],[-.25,3.0,x]],[0,0,d],c('#0d131a'));fq(glow,[[-.23,2.42,x+d*.006],[.23,2.42,x+d*.006],[.23,2.98,x+d*.006],[-.23,2.98,x+d*.006]],[0,0,d],[.8,.66,.42]);}
      const q=d*(E-.14);for(const x of[-1.42,1.42])det.box(ID,x-.035,x+.035,DK,ry+.02,q-.035,q+.035,ye);for(const x of[-.95,-.48,0,.48,.95])det.box(ID,x-.02,x+.02,DK,2.25,q-.02,q+.02,ye);for(const y of[1.75,2.25])det.box(ID,-1.42,1.42,y-.025,y+.025,q-.025,q+.025,ye);
      sides(s=>{for(const y of[1.75,2.25])det.box(ID,s*1.42-.025,s*1.42+.025,y-.025,y+.025,Math.min(q,d*(ce+.9)),Math.max(q,d*(ce+.9)),ye);for(let i=0;i<3;i++){const u=lerp(q,d*(ce+.9),(i+1)/3);det.box(ID,s*1.42-.02,s*1.42+.02,DK,2.25,u-.02,u+.02,ye);}});}
    {let j=0;person(det,{x:.75,y:DK,z:E-1.3,rx:1,rz:0},()=>[.3,.35,.4,.6,.5,.9][j++%6]);} // the guard
    if(last){const q=E;det.box(ID,-.14,.14,2.36,2.68,q-.12,q-.02,dark);tail.box(ID,-.1,.1,2.42,2.62,q-.02,q,[1,1,1]);for(const x of[-1.25,1.25]){det.box(ID,x-.12,x+.12,1.34,1.6,q-.08,q,dark);tail.box(ID,x-.08,x+.08,1.39,1.55,q,q+.02,[1,1,1]);}det.box(ID,.5,1.1,2.42,2.92,q-.1,q-.06,c('#F2C230'));for(const[x0,x1,y0,y1]of[[.57,.63,2.5,2.84],[.57,.75,2.5,2.56]])det.box(ID,x0,x1,y0,y1,q-.06,q-.05,dark);{const V=(x,h)=>[x,h,q-.05];fq(det,[V(.8,2.84),V(.86,2.84),V(.94,2.5),V(.9,2.5)],[0,0,1],dark);fq(det,[V(.98,2.84),V(1.04,2.84),V(.94,2.5),V(.9,2.5)],[0,0,1],dark);}}
    mk.push([0,-ce+2.15,-ce+3.6,2.0,2.4,'g']);mk.push([0,ce-3.35,ce-2.15,2.0,2.4,'v']);}
  return{body,det,gls,glow,tail,bg:[-GB,GB],mk:mk.map(m=>[m[1],m[2],m[3],m[4],m[5],m[6]||W+.06])};}
/* every lettering of the train in one picture; returns the picture and where each key is */
function marks63(L){const M=new Map();for(const S of L){const W1='rgba(255,255,255,.9)',D='rgba(30,34,40,.88)';if(S.t==='tank'){M.set('b'+S.i,['BTPN',S.no,D]);M.set('h'+S.hz,[S.hz,null,'#15161A','#F28C28']);}else if(S.t==='ds')S.nm.forEach((r,q)=>r.forEach((n,v)=>{if(n)M.set('n'+n+(S.dk[q][v]?1:0),[n,null,S.dk[q][v]?D:W1]);}));
    else if(S.t==='vpu')M.set('k',['KISAN RAIL',null,W1]);else if(S.t==='brk'){M.set('g',['GUARD',null,W1]);M.set('v',['BVZI',null,W1]);}else M.set('a'+S.i,[{bcn:'BCNA',boxn:'BOBRN',acr:'BCACBM',bcfc:'BCFC'}[S.t],S.no,S.t==='bcfc'?D:W1]);}
  const R=Math.ceil(M.size/4),at=new Map(),t=canvasTex(1024,R*96,x=>{let i=0;x.textBaseline='middle';for(const[k,[a,b,c,bg]]of M){const X=i%4*256,Y=Math.floor(i/4)*96;at.set(k,[X/1024,1-(Y+96)/(R*96),(X+256)/1024,1-Y/(R*96)]);i++;
      if(bg){x.fillStyle='#15161A';x.fillRect(X+1,Y+1,254,94);x.fillStyle=bg;x.fillRect(X+8,Y+6,240,84);}x.fillStyle=c;x.textAlign=b?'left':'center';const f=(s,y,z,w)=>{x.font=`${w} ${z}px "IBM Plex Sans",sans-serif`;x.fillText(s,b?X+4:X+128,y,246);};if(b){f(a,Y+32,54,700);f(b,Y+76,32,600);}else f(a,Y+50,bg?74:58,700);}});t.anisotropy=8;return{t,at};}
function plates(mk,at){const p=[],n=[],u=[];for(const[za,zb,ya,yb,k,x]of mk){const q=at.get(k);if(!q)continue;for(const g of[1,-1]){const[l,r]=g>0?[zb,za]:[za,zb],V=[[ya,l,q[0],q[1]],[ya,r,q[2],q[1]],[yb,r,q[2],q[3]],[yb,l,q[0],q[3]]];for(const i of[0,1,2,0,2,3]){p.push(g*x,V[i][0],V[i][1]);n.push(g,0,0);u.push(V[i][2],V[i][3]);}}}
  if(!p.length)return null;const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(p,3));g.setAttribute('normal',new Float32BufferAttribute(n,3));g.setAttribute('uv',new Float32BufferAttribute(u,2));return g;}
/* ---------- v61: local trains and metros: fixed sets with a cab at each end ----------
   The app sends o.unit={kind,n,...}: the livery of car52 (locals) or mcar13 (metros). ulook turns it into one description:
   L length, d door centres (share of the length), DH half door, base(f) colour, st stripes [f0,f1,f0',f1',colour] from the front end of a car to its rear. */
function ulook(u){const me=u.kind==='metro',S=u.S||{},c=u.c||[],s=u.s||'band',[a,b]=c,fl=(p,q,k)=>[p,q,p,q,k];
  const st=me?{band:[fl(.66,.77,a),fl(.79,.825,b)],twin:[fl(.62,.68,a),fl(.71,.77,b)],skirt:[fl(.7,.93,a),fl(.64,.675,b)],roof:[fl(.15,.17,a),fl(.74,.79,b),fl(.81,.84,a)],split:[fl(.6,.65,b)],wave:[[.56,.66,.76,.86,a],[.68,.715,.88,.915,b]]}[s]:S.ac?[fl(.605,.68,S.line),fl(.82,.85,S.line)]:[fl(.65,.672,S.line)];
  if(u.kind==='mu'){const lv=livery(S),rf=col('#aeb4bb');return{me:false,L:20.8,n:u.n,d:[.27,.73],DH:.92,st:S.bands.map(([y,h,k])=>fl(y,y+h,k)),base:f=>f<.15?mix3(rf,lv(0),f<.1?0:.35):lv(f),rows:S.g.map(q=>q[0]).filter(f=>f>.2&&f<1),see:true,ac:false,door:S.g[S.g.length-1][1],face:S.cab,cf:col(S.cab),dz:u.diesel,NZ:.75,lean:.32,tp:.1};}
  const B=(u.b||['#F6F8FA','#DDE2E8','#B9C0C9']).map(col),T=me?null:[S.top,S.top2,S.low,S.low2].map(col),ca=me?col(a):null;
  const base=me?f=>f<.15?(s==='roof'||s==='split'?ca:mix3(B[0],col('#c3c9d1'),.5)):s==='split'&&f<.6?ca:f<.6?mix3(B[0],B[1],f/.6):mix3(B[1],B[2],(f-.6)/.4):f=>f<.15?mix3(col(S.roof),T[0],f<.1?0:.35):f<.62?mix3(T[0],T[1],f/.62):mix3(T[2],T[3],(f-.62)/.38);
  return{me,L:me?21.6:20.8,n:u.n,d:me?[.2,.5,.8]:[.27,.73],DH:me?.78:.92,st,base,see:!!S.see,ac:me||!!S.ac,door:me?'#D3D9E0':S.door,face:me?u.f||'#1C2633':S.low,NZ:me?1.75:.75,lean:me?1.0:.32,tp:me?.2:.1};}
function ucar(S,e,fine,pan,seed){ // e: -1 the front cab, 1 the rear cab, 0 a car in between
  const body=new B(),det=new B(),gls=new B(),glow=new B(),lA=new B(),lB=new B(),lamp=new B(),tail=new B(),L=S.L,W=HW,hh=HH,yb=HY,y=f=>yb+(1-f)*hh,z0=-L/2,z1=L/2,za=e<0?z0+S.NZ:z0,zb=e>0?z1-S.NZ:z1,DC=S.d.map(q=>z0+L*q),DH=S.DH,hs=(a,b=0)=>hash(a*7+seed*31,b+3);
  const dark=col('#15181d'),un=col('#2c3037'),seam=col('#5d646e'),glass=col('#0d131a'),dy0=FLR-.06,dy1=y(S.me?.13:.19),fy=v=>1-(v-yb)/hh,fz=(q,z)=>lerp(q[0],q[2],(z-z0)/L),gz=(q,z)=>lerp(q[1],q[3],(z-z0)/L);
  const stripe=(b,sg,x,a,c)=>{for(const q of S.st)flat(b,sg,x,[[a,y(gz(q,a))],[c,y(gz(q,c))],[c,y(fz(q,c))],[a,y(fz(q,a))]],col(q[4]));},F0=[.15,.3,.45,.6,.62,.8,1,...(S.rows||[])].sort((a,b)=>a-b);
  /* side walls with door openings, curved roof */
  {const R=[...F0,fy(dy0),fy(dy1)].filter(f=>f>=.15).sort((a,b)=>a-b),Z=[za,...DC.flatMap(q=>[q-DH,q+DH]),zb];
    for(const sg of[1,-1]){for(let i=0;i<R.length-1;i++){const a=y(R[i+1]),c=y(R[i]);if(c-a<.004)continue;for(let j=0;j<Z.length-1;j++)if(!(j%2&&(a+c)/2>dy0&&(a+c)/2<dy1))rct(body,sg,W,Z[j],Z[j+1],a,c,S.base((R[i]+R[i+1])/2));}
      for(let j=0;j<Z.length-1;j+=2)stripe(det,sg,W+.004,Z[j],Z[j+1]);rct(det,sg,W+.006,za,zb,yb,yb+.07,un);det.box(ID,...(sg>0?[W-.02,W+.035]:[-W-.035,-W+.02]),y(.15)-.025,y(.15)+.02,za,zb,shade(S.base(.1),.75));}
    fq(body,[[-W,yb,z0],[W,yb,z0],[W,yb,z1],[-W,yb,z1]],[0,-1,0],dark);}
  const n=fine?9:5,RG2=[],zq=e>0?z1:z0,FF=[...new Set([...(S.rows||[]),1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...S.st.flatMap(q=>[fz(q,zq),gz(q,zq)])])].filter(f=>f>=.15).sort((a,b)=>b-a);for(const f of FF)RG2.push([W,y(f),1,0,f]);
  for(let i=1;i<n*2;i++){const t=i/(n*2)*Math.PI,s=Math.sin(t),q=Math.cos(t);RG2.push([Math.sign(q)*Math.pow(Math.abs(q),.72)*W,y(.15)+Math.pow(s,.86)*hh*.15,q*.9,s+.12,.15-s*.15]);}
  for(const f of[...FF].reverse())RG2.push([-W,y(f),-1,0,f]);
  for(let i=0;i<RG2.length-1;i++){const a=RG2[i],c=RG2[i+1],m=(a[4]+c[4])/2;if(m<.15)fq(body,[[a[0],a[1],za],[a[0],a[1],zb],[c[0],c[1],zb],[c[0],c[1],za]],[a[2]+c[2],a[3]+c[3],0],S.base(m),[[a[2],a[3],0],[a[2],a[3],0],[c[2],c[3],0],[c[2],c[3],0]]);
    for(const[z,d]of[[z0,-1],[z1,1]])if(d!==e)fq(body,[[a[0],a[1],z],[c[0],c[1],z],[c[0],yb,z],[a[0],yb,z]],[0,0,d],shade(S.base(.9),.8));}
  /* the cab: the walls turn in to a face that leans back */
  if(e){const zE=e<0?za:zb,zw=e<0?z0:z1,hf=v=>(v-yb)/hh,sq=f=>{for(const q of S.st)if(f>=fz(q,zw)&&f<gz(q,zw))return col(q[4]);return S.base(f);},NT=fine?8:4,
      pt=(q,t)=>{const c=1-Math.cos(t*Math.PI/2),s=Math.sin(t*Math.PI/2);return[q[0]*(1-S.tp*c),yb+(q[1]-yb)*(1-.035*c*hf(q[1])),zE+e*(S.NZ*s-S.lean*hf(q[1])*s*s)];},nm=(q,t)=>{const s=Math.sin(t*Math.PI/2);return[q[2]*(1-s*.8),q[3]*(1-s*.8)+s*.15,e*s];},fc=col(S.face);
    for(let j=0;j<NT;j++)for(let i=0;i<RG2.length-1;i++){const a=RG2[i],c=RG2[i+1],t0=j/NT,t1=(j+1)/NT,m=(a[4]+c[4])/2,k=S.me&&m>.06&&m<.56&&t0>=.24||S.cf&&m>.13&&t0>=.24?fc:sq(m);fq(body,[pt(a,t0),pt(a,t1),pt(c,t1),pt(c,t0)],[a[2]+c[2],a[3]+c[3],e*(t0+t1)*.6],k,[nm(a,t0),nm(a,t1),nm(c,t1),nm(c,t0)]);}
    const M=RG2.length-1,fn=[0,.12,e];for(let i=0;i<M/2-.5;i++){const a=RG2[i],c=RG2[i+1],d=RG2[M-i-1],g=RG2[M-i],m=(a[4]+c[4])/2;fq(body,[pt(a,1),pt(c,1),pt(d,1),pt(g,1)],fn,S.me?(m<.56?fc:sq(m)):S.cf&&m>.13?fc:sq(m));}
    const fp=(x,f,o=.012)=>{const p=pt([x/(1-S.tp),y(f)],1);return[p[0],p[1],p[2]+e*o];},pane=(b,x0,x1,f0,f1,o,k)=>{for(const g of x0<0&&x1>0?[0]:[1,-1]){const q=g||1;fq(b,[fp(q*x0,f1,o),fp(q*x1,f1,o),fp(q*x1,f0,o),fp(q*x0,f0,o)],fn,k);}},disc=(b,x,f,r,o,k)=>{for(const g of[1,-1]){const P=[],n2=fine?14:8;for(let i=0;i<n2;i++){const a=i/n2*6.2832;P.push(fp(g*x+Math.cos(a)*r,f+Math.sin(a)*r/hh,o));}const c=fp(g*x,f,o);for(let i=0;i<n2;i++){const a=P[i],d=P[(i+1)%n2];fq(b,[c,a,d,d],fn,k);}}};
    if(S.me){pane(gls,-1.16,1.16,.2,.53,.014,glass);pane(det,-.012,.012,.2,.53,.02,seam);pane(det,-1.1,1.1,.905,.915,.012,seam);pane(gls,.62,1.2,.6,.68,.014,glass);pane(lamp,.7,1.12,.615,.64,.03,[1,1,1]);pane(tail,.7,1.12,.652,.668,.03,[1,1,1]);det.box(ID,-.28,.28,.62,.98,...(e<0?[z0-.28,z0+.4]:[z1-.4,z1+.28]),un);pane(det,.2,.215,.3,.52,.03,un);}
    else{pane(det,.04,1.34,.225,.545,.01,seam);pane(gls,.08,1.3,.24,.53,.018,glass);pane(det,.5,.52,.36,.53,.03,un);pane(det,-.02,.02,.2,.93,.014,shade(S.base(.8),.6));disc(det,1.02,.735,.2,.014,un);disc(lamp,1.02,.735,.15,.03,[1,1,1]);disc(tail,1.02,.86,.085,.03,[1,1,1]);disc(det,.55,.8,.1,.02,col('#2a2d34'));pane(det,.25,.42,.78,.83,.016,dark);
      const z=e<0?z0:z1;drawgear(det,z,e,fine,.7);for(const sg of[1,-1])det.box(ID,sg*1.1-.5,sg*1.1+.5,.35,.95,...(e<0?[z-.02,z+.1]:[z-.1,z+.02]),un);
      for(const sg of[1,-1]){const a=e<0?za+.12:zb-1.3,c=a+1.18;rct(det,sg,W+.006,a-.05,c+.05,y(.55),y(.215),seam);rct(gls,sg,W+.012,a,c,y(.535),y(.23),glass);rct(det,sg,W+.02,a+.57,a+.62,y(.535),y(.23),seam);}}
    S.led={e,P:[fp(-e*.74,.205,.03),fp(e*.74,.205,.03),fp(e*.74,.145,.03),fp(-e*.74,.145,.03)]};if(S.me)S.led.P=[fp(-e*.7,.185,.03),fp(e*.7,.185,.03),fp(e*.7,.12,.03),fp(-e*.7,.12,.03)];pane(det,-.8,.8,S.me?.112:.137,S.me?.192:.213,.016,dark);}
  const ledP=e?S.led.P:null;
  /* windows with the people behind them */
  let kk=0;const win=(a,c,f0,f1,bars)=>{const k=kk++,ya=y(f1),ye=y(f0);for(const sg of[1,-1]){const q=k*2+(sg>0?1:0);flat(det,sg,W+.008,rrc(a-.06,c+.06,ya-.06,ye+.06,bars===2?.03:.13),seam);flat(gls,sg,W+.014,rrc(a,c,ya,ye,bars===2?.02:.1),glass);if(hs(q,5)<.94)flat(glow,sg,W+.018,rrc(a+.03,c-.03,ya+.03,ye-.03,.05),shade(S.ac?[.95,.95,.86]:[1,.86,.58],.8));
      if(fine){const n=Math.max(1,Math.round((c-a)/.62));for(let j=0;j<n;j++)if(hs(q,j)<.8){const p=lerp(a,c,(j+.5)/n)+(hs(q,j+20)-.5)*.16,up=hs(q,j+30)<(S.me?.55:.35)?.2:0,s=ya+.02;flat(det,sg,W+.021,rrc(p-.17,p+.17,s,s+.24+up,.07),shade(col(SHIRT[(hs(q,j+40)*SHIRT.length)|0]),.55));flat(det,sg,W+.021,rrc(p-.09,p+.09,s+.23+up,s+.44+up,.085,3),shade(col(SKIN[(hs(q,j+60)*SKIN.length)|0]),.65));}}
      const br=col('#cfd5db');if(bars===2)for(const t of[.34,.67])rct(det,sg,W+.028,a,c,lerp(ya,ye,t)-.018,lerp(ya,ye,t)+.018,br);if(bars){const m=(a+c)/2;rct(det,sg,W+.028,m-.02,m+.02,ya,ye,br);}}};
  {const E=[z0+(e<0?S.me?3.0:99:.12),...DC.flatMap(q=>[q-DH-.12,q+DH+.12]),z1-(e>0?S.me?3.0:99:.12)];for(let i=0;i<E.length;i+=2){const a=E[i],c=E[i+1];if(S.me){if(c-a>.9)win(a+.2,c-.2,.18,.56,0);}else if(c>a){const k=i===0||i===E.length-2?2:3,w=1.6;for(const z of evn(a,c,k,w))win(z,z+w,.245,.525,S.ac?1:2);}}}
  /* doors: open doorways with people standing in them, or two sliding leaves */
  const wall=col(S.me?'#d8dbde':'#c9c4b4'),man=(x,z,q,sg)=>{const f=FLR;det.box(ID,x-.11,x+.11,f,f+.8,z-.15,z+.15,col('#2b3240'));det.box(ID,x-.13,x+.13,f+.78,f+1.38,z-.2,z+.2,col(SHIRT[(hs(q,71)*SHIRT.length)|0]));det.box(ID,x-.1,x+.1,f+1.42,f+1.66,z-.095,z+.095,col(SKIN[(hs(q,72)*SKIN.length)|0]));det.box(ID,x-.11,x+.11,f+1.6,f+1.72,z-.105,z+.105,dark);};
  DC.forEach((d,i)=>{for(const sg of[1,-1]){const a=d-DH,c=d+DH,xi=sg*.5,xo=sg*W,S2=[sg,0,0];fq(det,[[xi,dy0,a],[xi,dy0,c],[xi,dy1,c],[xi,dy1,a]],S2,wall);fq(glow,[[xi+sg*.02,dy0,a],[xi+sg*.02,dy0,c],[xi+sg*.02,dy1,c],[xi+sg*.02,dy1,a]],S2,S.ac?[.72,.7,.62]:[.62,.52,.34]);
      fq(det,[[xi,dy0,a],[xo,dy0,a],[xo,dy1,a],[xi,dy1,a]],[0,0,1],shade(wall,.8));fq(det,[[xi,dy0,c],[xo,dy0,c],[xo,dy1,c],[xi,dy1,c]],[0,0,-1],shade(wall,.8));fq(det,[[xi,dy0,a],[xo,dy0,a],[xo,dy0,c],[xi,dy0,c]],[0,1,0],col('#6b655b'));fq(det,[[xi,dy1,a],[xo,dy1,a],[xo,dy1,c],[xi,dy1,c]],[0,-1,0],shade(wall,.6));
      cylY(det,sg*1.05,d,FLR,dy1,.022,5,col('#e3b93a'));
      if(!S.ac){for(const g of[a,c])rct(det,sg,W+.01,g-.07,g+.07,dy0-.05,dy1+.07,col(S.door));rct(det,sg,W+.01,a,c,dy1,dy1+.07,col(S.door));rct(det,sg,W+.012,a,c,dy0-.06,dy0,col('#aeb4bb'));for(const[o,p]of[[-.5,.8],[.5,.8],[0,.45]])if(hs(i*9+o*4,sg+5)<p)man(sg*(W-.3+(o?0:-.4)),d+o,i*9+o*4+sg,sg);}
      else for(const g of[-1,1]){const b=sg>0?det:g<0?lA:lB,p=Math.min(d,d+g*DH),q=Math.max(d,d+g*DH),x=W+.03;if(S.me)for(let j=0;j<F0.length-1;j++){const u=Math.max(y(F0[j+1]),dy0-.03),v=Math.min(y(F0[j]),dy1+.03);if(v>u)rct(b,sg,x,p,q,u,v,S.base((F0[j]+F0[j+1])/2));}else rct(b,sg,x,p,q,dy0-.03,dy1+.03,col(S.door));
        if(S.me)rct(b,sg,x,p,q,dy1-.05,dy1+.03,S.base(.2));stripe(b,sg,x+.004,p,q);rct(b,sg,x+.008,g<0?q-.025:p,g<0?q:p+.025,dy0,dy1,dark);for(const z of[p,q])rct(b,sg,x+.006,z-.012,z+.012,dy0-.03,dy1+.03,seam);flat(b,sg,x+.008,rrc(p+.13,q-.13,y(.55),y(.2),.1),seam);flat(b,sg,x+.012,rrc(p+.17,q-.17,y(.54),y(.212),.08),glass);}}});
  if(S.ac)for(const d of DC)for(const sg of[1,-1])det.box(ID,...(sg>0?[W,W+.06]:[-W-.06,-W]),dy1+.04,dy1+.1,d-DH*2,d+DH*2,seam);
  /* roof and underframe */
  {const t=y(0),ru=col('#a5aab1');if(S.ac)for(const z of[-L*.28,L*.28]){det.box(ID,-1,1,t-.12,t+.2,z-1.6,z+1.6,ru);det.box(ID,-.8,.8,t+.2,t+.25,z-1.4,z+1.4,col('#8b9098'));if(fine)for(const q of[-.75,.75])cylY(det,0,z+q,t+.25,t+.28,.46,14,un);}
    else{for(let i=0;i<7;i++)if(!(pan&&Math.abs(i-3)<2))for(const x of[-.6,.6])det.box(ID,x-.16,x+.16,t-.14,t+.07,lerp(z0+2.2,z1-2.2,i/6)-.2,lerp(z0+2.2,z1-2.2,i/6)+.2,ru);}
    for(const x of[-1.05,1.05])det.box(ID,x-.04,x+.04,t-.17,t-.05,za+.4,zb-.4,shade(ru,.8));
    if(S.dz&&e){det.box(ID,-.7,.7,t-.1,t+.22,-1.6,1.6,col('#5b6068'));for(const z of[-.8,.8])cylY(det,0,z,t+.2,t+.42,.2,fine?12:7,col('#3a3d43'),dark);} // engine exhausts
    const bg=S.me?[z0+3.9,z1-3.9]:[z0+3.3,z1-3.3];for(const[p,q,x,v,k]of[[bg[0]+2.3,-2.3,1.2,.42,'#4B5058'],[-1.9,1.1,1.25,.36,'#646A73'],[1.5,bg[1]-2.3,1.2,.45,'#4B5058']]){det.box(ID,-x,x,v,yb,p,q,col(k));if(fine)for(const sg of[1,-1])for(let z=p+.25;z<q-.4;z+=.5)rct(det,sg,x+.005,z,z+.3,v+.12,.94,shade(col(k),.72));}
    for(const x of[-.95,.95])det.box(ID,x-.06,x+.06,.9,yb,za+.1,zb-.1,un);for(const d of[-1,1])if(d!==e)det.box(ID,-.2,.2,.6,.92,...(d<0?[z0-.34,z0+.6]:[z1-.6,z1+.34]),un);
    return{body,det,gls,glow,lA,lB,lamp,tail,bg,DC,ledP};}}

function bellows(fine){const b=new B(),k=col('#2B2D33'),k2=col('#43464e'),n=fine?8:4;for(let i=0;i<n;i++){const z0=lerp(-HG/2,HG/2,i/n),z1=lerp(-HG/2,HG/2,(i+1)/n),w=i%2?1.46:1.37;b.box(ID,-w,w,i%2?1.32:1.38,i%2?3.74:3.66,z0,z1,i%2?k:k2);}return b;}

/* ---- engines ---- */
/* a cab front as a height field: where the surface is at height f, sideways u (-1 to 1) */
function front(half,w,y,sl,c,p){const wf=f=>w*(f<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-f)/.1,2))):1),at=(u,f)=>[u*wf(f),y(f),-(half-sl(f)-c*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(u),p)),1/p)))];
  const N=(u,f)=>{const a=at(clamp(u-.01,-1,1),f),b=at(clamp(u+.01,-1,1),f),d=at(u,Math.max(0,f-.01)),e=at(u,Math.min(1,f+.01)),A=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],E=[d[0]-e[0],d[1]-e[1],d[2]-e[2]];let n=[A[1]*E[2]-A[2]*E[1],A[2]*E[0]-A[0]*E[2],A[0]*E[1]-A[1]*E[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);return n[2]>0?n.map(v=>-v):n;};
  return{at,N,wf,
    /* shell: front, sides back to z = zb and the top */
    shell(b,F,nu,kf,zb){const U=[];for(let i=0;i<=nu;i++)U.push(Math.sin((i/nu-.5)*Math.PI));for(let j=0;j<F.length-1;j++){const f=F[j],g=F[j+1],k=kf((f+g)/2);for(let i=0;i<nu;i++)fq(b,[at(U[i],f),at(U[i+1],f),at(U[i+1],g),at(U[i],g)],[0,.05,-1],k,[N(U[i],f),N(U[i+1],f),N(U[i+1],g),N(U[i],g)]);
        for(const s of[1,-1]){const a=at(s,f),e=at(s,g),ny=f<.1?.6:0;fq(b,[a,e,[e[0],e[1],zb],[a[0],a[1],zb]],[s,ny,0],k);}}
      for(let i=0;i<nu;i++){const a=at(U[i],0),e=at(U[i+1],0);b.up(a,e,[e[0],e[1],zb],[a[0],a[1],zb],kf(0));}},
    /* a thin sheet lying on the front, corners [u,f] */
    sheet(b,q,o,k,nu=5,nv=3){const V=(a,c)=>{const u=lerp(lerp(q[0][0],q[1][0],a),lerp(q[3][0],q[2][0],a),c),f=lerp(lerp(q[0][1],q[1][1],a),lerp(q[3][1],q[2][1],a),c),P=at(u,f),n=N(u,f);return[[P[0]+n[0]*o,P[1]+n[1]*o,P[2]+n[2]*o],n];};
      for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const A=V(i/nu,j/nv),E=V((i+1)/nu,j/nv),F=V((i+1)/nu,(j+1)/nv),G=V(i/nu,(j+1)/nv);fq(b,[A[0],E[0],F[0],G[0]],A[1],k,[A[1],E[1],F[1],G[1]]);}}};}
/* straight line through points [f,value] */
const pl=P=>f=>{for(let i=0;i<P.length-1;i++)if(f<=P[i+1][0])return lerp(P[i][1],P[i+1][1],clamp((f-P[i][0])/(P[i+1][0]-P[i][0])));return P[P.length-1][1];};
/* returns the same layers as a coach; lamp = headlights, tail = red lamps */
function engine(S,fine){
  const body=new B(),det=new B(),gls=new B(),lamp=new B(),tail=new B(),lampB=new B(),tailB=new B(),HB2=LL/2-.55,W=1.55,y=f=>HY+(1-f)*HH,c=h=>col(h),dark=c('#15181d'),un=c('#33353b'),glass=c('#0d141c'),rail=c(S.rail),seam=c('#50565f'),alu=c('#9aa0a8'),hood=S.k==='hood',dual=S.k==='dual',W1=[1,1,1];
  const pilot=(b,d=-1)=>{/* rail guard, buffers and steps at the front */const z=-HB2,k=c('#2b2e34');for(const[a,e]of[[-1.4,0],[0,1.4]]){const q=a<0?[a,e]:[a,e];fq(b,[[q[0],.95,z+(a<0?.1:-.12)],[q[1],.95,z+(a<0?-.12:.1)],[q[1],.28,z+(a<0?-.3:.02)],[q[0],.28,z+(a<0?.02:-.3)]],[0,0,-1],k);
        for(let i=0;i<4;i++){const t=(i+.5)/4,x=lerp(q[0],q[1],t),zz=z+(a<0?lerp(.08,-.16,t):lerp(-.16,.08,t))-.06;b.box(ID,x-.05,x+.05,.34,.9,zz-.03,zz,rail);}}
      b.box(ID,-1.45,1.45,.94,1.06,z-.02,z+.4,un);drawgear(b,z,-1,fine);};
  const slat=(b,sg,x,za,zb,f0,f1,n,vert)=>{const a=y(f1),e=y(f0);rct(b,sg,x+.004,za-.05,zb+.05,a-.05,e+.05,shade(seam,.8));rct(b,sg,x+.009,za,zb,a,e,vert?c('#33363B'):dark);for(let i=0;i<n;i++)if(vert){const p=lerp(za,zb,(i+.5)/n),w=(zb-za)/n*.28;rct(b,sg,x+.02,p-w,p+w,a,e,c('#85888C'));}else{const p=lerp(a,e,(i+.5)/n),w=(e-a)/n*.28;rct(b,sg,x+.02,za,zb,p-w,p+w,c('#6d7279'));}};
  if(!hood&&!dual){const ae=S.k==='aero',sl=ae?f=>1.77*Math.pow(clamp((.7-f)/.7),1.9):pl([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),Fr=front(HB2,W,y,sl,ae?1.15:.42,ae?2.5:4.5),lou=S.lou;
    const kf=f=>f<.035?c('#A9ADB3'):lou?c(f<.6?S.body:f<.69?S.s1:f<.74?S.body:S.low):c(f<.58?S.body:f<.66?S.s1:f<.72?S.s2:S.low);
    const F=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];Fr.shell(body,F,fine?22:12,kf,0);
    for(const s of[1,-1]){const u=(a,b2)=>[s*a,b2];
      Fr.sheet(det,[u(.05,.1),u(ae?.74:.86,.1),u(ae?.8:.9,.41),u(.05,.41)],.012,dark);Fr.sheet(gls,[u(.075,.12),u(ae?.71:.83,.12),u(ae?.77:.87,.39),u(.075,.39)],.022,glass);  // windscreens
      Fr.sheet(det,[u(.3,.4),u(.33,.4),u(.5,.17),u(.48,.17)],.05,c('#20242b'),1,3);                                                   // wiper
      Fr.sheet(det,[u(.52,.6),u(.82,.6),u(.82,.7),u(.52,.7)],.015,dark,3,2);Fr.sheet(lamp,[u(.69,.615),u(.79,.615),u(.79,.685),u(.69,.685)],.03,W1,2,2);Fr.sheet(tail,[u(.55,.615),u(.65,.615),u(.65,.685),u(.55,.685)],.03,W1,2,2); // marker lamps
      Fr.sheet(det,[u(.3,.80),u(.9,.80),u(.9,.82),u(.3,.82)],.04,rail,4,1);}
    Fr.sheet(det,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,dark,4,2);for(const x of[-.2,.03])Fr.sheet(lamp,[[x,.48],[x+.17,.48],[x+.17,.56],[x,.56]],.03,W1,2,2); // twin headlight
    for(const sg of[1,-1]){const z=a=>-(HB2-a*HH),X=W;
      flat(det,sg,X+.004,(ae?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([a,f])=>[z(a),y(f)]),seam);flat(gls,sg,X+.01,(ae?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([a,f])=>[z(a),y(f)]),glass); // cab side window
      const d0=z(.92),d1=z(.68);for(const q of[[d0-.02,d0],[d1,d1+.02]])rct(det,sg,X+.005,q[0]+.02-.02,q[1]+.01,y(.95),y(.09),seam);rct(det,sg,X+.005,d1,d0,y(.095),y(.085),seam);rct(gls,sg,X+.01,d1-.12-.46+.0,d1-.12,y(.36),y(.14),glass);
      for(const q of[d1+.09,d0-.09-.0])cylY(det,sg*(X+.06),q+(q===d1+.09?0:0),1.15,2.85,.02,5,rail);
      for(const h of[.5,.78])det.box(ID,...(sg>0?[1.2,1.6]:[-1.6,-1.2]),h-.03,h,d0,d1,c('#7C7F85'));
      if(lou){for(const a of[1.6,2.05,2.5])slat(det,sg,X,z(a)+0,z(a)+1.05,.2,.51,fine?7:4,0);}else{slat(det,sg,X,-5.4,-2.1,.17,.48,fine?16:8,1);if(!ae)slat(det,sg,X,-1.55,-.75,.27,.39,4,0);}
      rct(det,sg,X+.003,-HB2+3.2,0,y(.972),y(.96),seam);}
    /* roof: equipment hatches, insulators and the high-voltage bar */
    {const t=y(0);det.box(ID,-.95,.95,t-.02,t+.1,-6.6,-3.6,c('#8D9197'));det.box(ID,-.9,.9,t-.02,t+.22,-1.9,0,c('#7f848b'));det.box(ID,-.03,.03,t+.42,t+.47,-5.2,0,c('#4C4F55'));for(const q of[-5,-3.2,-1.4])cylY(det,0,q,t+.08,t+.43,.07,7,c('#7A3A2C'));cylX(det,.35,.4,t+.1,-6.9,.07,6,alu);for(const x of[-.45,-.2])det.box(ID,x-.05,x+.05,t,t+.12,-8.2,-7.7,c('#c7ccd2'));}
    /* boxes between the bogies */
    det.box(ID,-1.3,1.3,.42,HY,-2.9,-1.7,c('#57534F'));det.box(ID,-1.35,1.35,.36,HY,-1.4,0,c('#6A6561'));
    pilot(det);fq(body,[[-W,HY,-HB2+.3],[W,HY,-HB2+.3],[W,HY,0],[-W,HY,0]],[0,-1,0],dark);
    for(const b of[body,det,gls])twin(b);}
  else{const k1=c(S.body),dk=c(S.deck),yd=y(.86),posts=(x,za,zb,n,h=.95)=>{det.box(ID,x-.02,x+.02,yd+h-.04,yd+h,za,zb,rail);det.box(ID,x-.015,x+.015,yd+h*.5,yd+h*.5+.03,za,zb,rail);for(let i=0;i<=n;i++){const z=lerp(za,zb,i/n);det.box(ID,x-.02,x+.02,yd,yd+h,z-.02,z+.02,rail);}};
    /* a long box with rounded top edges, coloured by height */
    const hd=(w,y1,za,zb,kf,ends=1)=>{const r=.28,P=[[w,yd],[w,lerp(yd,y1,.22)],[w,y(.6)],[w,y(.51)],[w,y(.36)],[w,y(.34)],[w,y1-r],[w-r*.3,y1-r*.3],[w-r,y1],[0,y1]].filter((p,i,L)=>!i||p[1]>=L[i-1][1]);for(const s of[1,-1])for(let i=0;i<P.length-1;i++){const a=P[i],e=P[i+1],n=[(e[1]-a[1])*s,a[0]-e[0],0],l=Math.hypot(n[0],n[1])||1;if(l<.001)continue;fq(body,[[s*a[0],a[1],za],[s*e[0],e[1],za],[s*e[0],e[1],zb],[s*a[0],a[1],zb]],n.map(v=>v/l),kf(1-((a[1]+e[1])/2-HY)/HH));
          if(ends)for(const[z,d]of[[za,-1],[zb,1]])fq(body,[[s*a[0],a[1],z],[s*e[0],e[1],z],[0,e[1],z],[0,a[1],z]],[0,0,d],kf(1-((a[1]+e[1])/2-HY)/HH));}};
    body.box(ID,-1.52,1.52,HY-.08,yd,-HB2,HB2,dk);for(const s of[1,-1])rct(det,s,1.525,-HB2,HB2,yd-.05,yd-.02,c('#d9dce0'));
    cylX(det,-1.2,1.2,.62,-1.1,.36,fine?14:8,c('#4E4A48'));det.box(ID,-1.2,1.2,.28,HY-.1,-1.1,1.1,c('#4E4A48'));cylX(det,-1.2,1.2,.62,1.1,.36,fine?14:8,c('#4E4A48'));
    for(const s of[1,-1])for(const e of[1,-1])for(let i=0;i<3;i++)det.box(ID,...(s>0?[1.25,1.56]:[-1.56,-1.25]),.42+i*.24,.45+i*.24,e*(HB2-.45)-.28,e*(HB2-.45)+.28,rail);
    {const b=new B();pilot(b);twin(b);for(const q of['p','n','c'])for(const v of b[q])det[q].push(v);}
    if(dual){const kb=f=>c(f<.34?S.body:f<.51?S.w:f<.64?S.ye:S.body),kc=f=>c(f<.54?S.cab:f<.67?S.ye:S.body),za=-HB2+3.35,H=new B(),D=new B(),G=new B(),Fr=front(HB2-.12,1.5,y,pl([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);
      hd(1.18,y(.05),za,-za,kb,0);Fr.shell(H,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],fine?18:10,kc,za);fq(H,[[-1.5,yd,za],[1.5,yd,za],[1.5,y(.03),za],[-1.5,y(.03),za]],[0,0,1],c(S.cab));
      for(const s of[1,-1]){const u=(a,b2)=>[s*a,b2],z=a=>-(HB2-a*HH);Fr.sheet(D,[u(.05,.13),u(.82,.13),u(.86,.43),u(.05,.43)],.012,dark);Fr.sheet(G,[u(.08,.15),u(.79,.15),u(.83,.41),u(.08,.41)],.022,glass);Fr.sheet(D,[u(.3,.42),u(.33,.42),u(.5,.2),u(.48,.2)],.05,dark,1,3);
        Fr.sheet(D,[u(.5,.69),u(.82,.69),u(.82,.78),u(.5,.78)],.015,dark,3,2);Fr.sheet(lamp,[u(.68,.7),u(.8,.7),u(.8,.77),u(.68,.77)],.03,W1,2,2);Fr.sheet(tail,[u(.53,.7),u(.64,.7),u(.64,.77),u(.53,.77)],.03,W1,2,2);
        for(const[a,e]of[[.4,.6],[.68,.92]]){rct(D,s,1.505,z(e)-.04-(0),z(a)+.04-0,y(.44),y(.14),seam);rct(G,s,1.512,z(e),z(a),y(.42),y(.16),glass);}}
      Fr.sheet(D,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,dark,4,2);for(const x of[-.19,.03])Fr.sheet(lamp,[[x,.57],[x+.16,.57],[x+.16,.65],[x,.65]],.03,W1,2,2);
      for(const[b,t]of[[H,body],[D,det],[G,gls]]){twin(b);for(const q of['p','n','c'])for(const v of b[q])t[q].push(v);}
      for(const x of[-1.46,1.46])posts(x,za+.1,-za-.1,fine?11:7);for(const s of[1,-1]){slat(det,s,1.18,-za-3.6,-za-.4,.18,.72,fine?16:8,1);for(let i=0;i<=6;i++){const q=lerp(za+.4,-za-4.1,i/6);rct(det,s,1.186,q-.012,q+.012,yd,y(.14),seam);if(i<6&&fine)for(let j=0;j<5;j++)rct(det,s,1.187,q+.25,q+.95,y(.3+j*.04),y(.315+j*.04),shade(k1,.55));}}
      const t=y(.05);for(const q of[-3.4,-1.9,3.6])cylY(det,0,q,t-.02,t+.12,.55,fine?14:8,shade(k1,.75),dark);det.box(ID,-.25,.25,t,t+.34,.3,1.2,c('#3E4046'));}
    else{/* one cab near the front, short hood ahead of it */const kb=f=>c(f>=.36&&f<.6?S.band:S.body),a=-HB2+1.35,cz=a+1.35,ce=cz+2.1,zr=HB2-1.35;
      hd(1.05,y(.1),a,cz+.1,kb);hd(1.15,y(.07),ce-.1,zr,kb);
      {const w=1.5,y1=y(-.03),ys=y(.12);for(const s of[1,-1]){for(const[f,g]of[[.12,.36],[.36,.6],[.6,.86]])rct(body,s,w,cz,ce,y(g),y(f),kb((f+g)/2));fq(body,[[s*w,ys,cz],[s*w,ys,ce],[s*.9,y1,ce],[s*.9,y1,cz]],[s*.6,.8,0],shade(k1,.75));
          for(const[q,e]of[[cz+.18,cz+.95],[cz+1.12,cz+1.9]]){flat(det,s,w+.006,rrc(q-.06,e+.06,2.6,3.45,.08),c('#E8E4D8'));flat(gls,s,w+.014,rrc(q,e,2.66,3.39,.06),glass);}}
        body.up([-.9,y1,cz],[.9,y1,cz],[.9,y1,ce],[-.9,y1,ce],shade(k1,.75));for(const[z,d]of[[cz,-1],[ce,1]]){for(const[f,g]of[[.12,.36],[.36,.6],[.6,.86]])fq(body,[[-w,y(g),z],[w,y(g),z],[w,y(f),z],[-w,y(f),z]],[0,0,d],kb((f+g)/2));fq(body,[[-w,ys,z],[w,ys,z],[.9,y1,z],[-.9,y1,z]],[0,0,d],k1);
          for(const s of[1,-1]){const X=(p,q)=>s>0?[p,q]:[-q,-p],o=d*.012;for(const[g,k,b,e]of[[.03,c('#E8E4D8'),det,0],[0,glass,gls,d*.008]]){const[p,q]=X(1.1-g,1.42+g);fq(b,[[p,2.66-g,z+o+e],[q,2.66-g,z+o+e],[q,3.38+g,z+o+e],[p,3.38+g,z+o+e]],[0,0,d],k);}}}}
      for(const[b,z,d]of[[lamp,a,-1],[lampB,zr,1]]){const t=y(.16);det.box(ID,-.34,.34,t-.16,t+.16,...(d<0?[z-.08,z]:[z,z+.08]),dark);for(const x of[-.16,.16])b.box(ID,x-.11,x+.11,t-.11,t+.11,...(d<0?[z-.1,z-.08]:[z+.08,z+.1]),W1);}
      for(const x of[-.75,.75]){tail.box(ID,x-.08,x+.08,2.0,2.16,a-.04,a-.01,W1);}
      for(const x of[-1.46,1.46]){posts(x,ce+.1,HB2-.1,fine?9:6);posts(x,-HB2+.1,cz-.1,2);}for(const z of[-HB2+.08,HB2-.08])for(const g of[[-1.46,-.45],[.45,1.46]]){det.box(ID,g[0],g[1],yd+.91,yd+.95,z-.02,z+.02,rail);for(const x of g)det.box(ID,x-.02,x+.02,yd,yd+.95,z-.02,z+.02,rail);}
      for(const s of[1,-1]){slat(det,s,1.15,zr-3,zr-.4,.2,.7,fine?13:7,1);for(let i=0;i<=7;i++){const q=lerp(ce+.3,zr-3.4,i/7);rct(det,s,1.156,q-.012,q+.012,yd,y(.18),seam);if(i<7&&fine&&i%2===0)for(let j=0;j<6;j++)rct(det,s,1.157,q+.2,q+.85,y(.26+j*.045),y(.28+j*.045),shade(k1,.5));}}
      const t=y(.07);for(const q of[zr-1,zr-2.5])cylY(det,0,q,t-.02,t+.1,.6,fine?14:8,shade(k1,.75),dark);det.box(ID,-.2,.2,t,t+.32,.6,1.4,c('#3E4046'));det.box(ID,-.5,.5,t-.02,t+.12,-1.6,-.4,shade(k1,.7));}}
  return{body,det,gls,lamp,tail,lampB,bg:[-HB2+3.75,HB2-3.75],elec:!hood&&!dual};
}
/* three-axle bogie; the axles are LB apart */
const LB=1.75,LR=.54;
function bogie3(fine){const b=new B(),fr=col('#4A4644'),lt=col('#8a847e'),dk=col('#1d1b1a'),n=fine?12:6;for(const g of[1,-1]){const x=(a,c)=>g>0?[a,c]:[-c,-a];
    slab(b,...x(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],fr);slab(b,...x(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],fr);slab(b,...x(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],fr);
    for(const a of[-LB,0,LB]){b.box(ID,...x(1.02,1.22),LR-.18,.78,a-.24,a+.24,col('#5d5854'));cylX(b,...x(1.22,1.27),LR,a,.13,n,lt,dk);}
    for(const a of[-LB/2,LB/2])for(let i=0;i<(fine?4:2);i++)cylY(b,g*1.14,a,.36+i*.09,.41+i*.09,.13,n,i%2?lt:dk);
    cylX(b,...x(1.16,1.3),.86,-2.15,.12,n,col('#33302E'));cylX(b,...x(1.16,1.3),.86,2.15,.12,n,col('#33302E'));}
  b.box(ID,-1.04,1.04,.5,.95,-2.3,2.3,dk);return b;}
/* the board with the train's name over the windows */
function boardTex(t){const c=document.createElement('canvas');c.width=1024;c.height=96;const x=c.getContext('2d');x.fillStyle='#F4F1E4';x.fillRect(0,0,1024,96);x.strokeStyle='#B4272D';x.lineWidth=8;x.strokeRect(4,4,1016,88);x.fillStyle='#1B2A52';x.font="700 56px 'IBM Plex Sans',sans-serif";x.textAlign='center';x.textBaseline='middle';x.fillText(t.toUpperCase(),512,51,960);const q=new CanvasTexture(c);q.colorSpace=SRGBColorSpace;q.anisotropy=8;return q;}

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
  if(R.pine||R.pop){const u=r();if(u<R.pine){const h=8+r()*9,w=h*.2,g=shade(col(R.lf[r()<.5?0:1]),.8+r()*.35),n=far?5:7;trunk(b,x,y,z,h*.25,.25,.2,col('#5a4433'));
      for(let j=0;j<3;j++){const y0=y+h*(.16+j*.25),y1=y0+h*.36,q=w*(1-j*.26);for(let i=0;i<n;i++){const a=i/n*6.2832,c=(i+1)/n*6.2832;b.tri([x+Math.cos(c)*q,y0,z+Math.sin(c)*q],[x+Math.cos(a)*q,y0,z+Math.sin(a)*q],[x,y1,z],shade(g,1+j*.1));}}return;}
    if(u<R.pine+R.pop){const h=10+r()*7;trunk(b,x,y,z,h*.4,.2,.14,col('#8d8573'));blob(b,x,y+h*.55,z,h*.1,h*.46,shade(col(R.lf[R.lf.length-1]),.9+r()*.25),r);return;}}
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
/* the things the 2D view puts beside the line in each region */
const cone=(b,o,x,z,r,y0,y1,n,k)=>{for(let i=0;i<n;i++){const a=i/n*6.2832,c=(i+1)/n*6.2832;b.tri(at(o,x+Math.cos(c)*r,y0,z+Math.sin(c)*r),at(o,x+Math.cos(a)*r,y0,z+Math.sin(a)*r),at(o,x,y1,z),k);}};
/* a wall block standing on l, long along its own x axis */
const wbox=(b,l,L,h,d,k)=>{const V=(x,y,z)=>[l.x+l.rx*x-l.rz*z,l.y+y,l.z+l.rz*x+l.rx*z],a=V(-L,-1,d),B1=V(L,-1,d),c=V(L,h,d),e=V(-L,h,d),f=V(-L,-1,-d),g=V(L,-1,-d),i=V(L,h,-d),j=V(-L,h,-d);b.quad(a,B1,c,e,k);b.quad(g,f,j,i,k);b.quad(B1,g,i,c,k);b.quad(f,a,e,j,k);b.up(e,c,i,j,shade(k,1.1));};
const wet66=new Set(['mangrove','flamingo','salt']);
const at2=(o,x,y,z)=>{const p=at(o,x,y,z);return{...o,x:p[0],y:p[1],z:p[2]};};
const THING={
  /* v68 */
  strawrow(b,o,r){for(let i=0;i<5;i++){const x=i*1.7-3.4;b.box(o,x-.45,x+.45,-.5,.22,-12,12,col('#7a4e34'));for(let z=-11.5;z<12;z+=1.15){b.box(o,x-.34,x+.34,.2,.58,z-.4,z+.4,shade(col('#3f8a3a'),.85+r()*.3));for(let j=0;j<2;j++){const q=r()<.5?-.4:.4,w=z+(r()-.5)*.7;b.box(o,x+q-.09,x+q+.09,.28,.5,w-.09,w+.09,col('#e02b3a'));}}}person(b,at2(o,.85*(r()<.5?1:-1),0,(r()-.5)*18),r);},
  poly(b,o,r){for(let i=0;i<3;i++){const X=i*6.4-6.4;for(let j=0;j<8;j++){const a=j/8*Math.PI,e=(j+1)/8*Math.PI,x=X-Math.cos(a)*3.1,x1=X-Math.cos(e)*3.1,y=.8+Math.sin(a)*2.7,y1=.8+Math.sin(e)*2.7,k=shade(col('#eef4f4'),j%2?.94:1);b.quad(at(o,x,y,11),at(o,x1,y1,11),at(o,x1,y1,-11),at(o,x,y,-11),k);for(const z of[11,-11]){const A=at(o,X,.6,z),B1=at(o,x,y,z),C=at(o,x1,y1,z);z>0?b.tri(A,C,B1,shade(k,.88)):b.tri(A,B1,C,shade(k,.88));}}b.box(o,X-3.1,X+3.1,-.6,.8,-11,11,col('#dfe8e8'));}},
  stall(b,o,r){b.box(o,-2.6,2.6,-.4,1,-.8,.8,col('#a8764a'));for(const x of[-2.5,2.5])for(const z of[-1.4,1.4])b.box(o,x-.06,x+.06,-.4,2.6,z-.06,z+.06,col('#6a4a2e'));for(let i=0;i<6;i++)b.box(o,i-3,i-2,2.6,2.75,-1.7,1.7,col(i%2?'#f6f2ea':'#e02b3a'));for(let i=0;i<12;i++){const x=-2.3+i*.42;b.box(o,x-.15,x+.15,1,1.24,-.4,.4,col('#e02b3a'));}person(b,at2(o,0,0,-1.3),r);person(b,at2(o,1.2,0,1.6),r);},
  flowers(b,o,r){const K=['#b85ac8','#f4c63a','#f6f2f8','#e86aa0'],m=K[r()*4|0];for(let i=0;i<46;i++){const a=r()*6.28,d=Math.sqrt(r())*11,x=Math.cos(a)*d,z=Math.sin(a)*d,w=.2+r()*.3;b.box(o,x-w,x+w,-.5,.18+r()*.2,z-w,z+w,col(r()<.7?m:K[r()*4|0]));}},
  wada(b,o,r){const s=col('#6e675a'),w=col('#8a5a34');b.box(o,-5,5,-1,6,-15,15,s);b.box(o,-4.6,4.6,6,10,-13,13,w);for(let i=0;i<9;i++){const z=i*2.8-11.2;for(const x of[-4.65,4.65])b.box(o,x-.06,x+.06,6.9,9.2,z-.8,z+.8,col('#2e2018'));}b.gable(o,-6,6,10,3,-14.5,14.5,col('#a3482c'),w);for(const x of[-5.05,5.05]){b.box(o,x-.06,x+.06,-1,4,-1.9,1.9,col('#241a12'));b.box(o,x-.06,x+.06,4,5,-1.1,1.1,col('#241a12'));}for(const z of[-15,15]){trunk(b,...at(o,5,-1,z),9.5,2.6,2.1,s);}b.box(o,-.08,.08,13,20,-.08,.08,col('#4a3a2a'));b.box(o,-.03,.03,17.6,19.8,.08,3.4,col('#f26a1b'));},
  buruj(b,o,r){const s=col('#6e675a');trunk(b,...at(o,0,-2,0),10,5,4.1,s);b.box(o,-2.8,2.8,7.8,8.05,-2.8,2.8,shade(s,1.1));for(let j=0;j<10;j++){const a=j*.6283;b.box(at2(o,Math.cos(a)*3.8,0,Math.sin(a)*3.8),-.55,.55,7.7,9.2,-.55,.55,shade(s,.9+r()*.2));}b.box(o,-1.7,1.7,-2,5,-18,-4,shade(s,.95));b.box(o,-1.7,1.7,-2,5,4,18,shade(s,.95));for(let z=-17;z<18;z+=2)if(Math.abs(z)>4)b.box(o,-1.7,-1.1,5,6.1,z-.6,z+.6,s);b.box(o,-.35,.35,8.3,8.95,-.5,4.6,col('#24262a'));b.box(o,-.07,.07,8,15,-.07,.07,col('#4a3a2a'));b.box(o,-.03,.03,12.7,14.8,.07,2.9,col('#f26a1b'));},
  chhatri(b,o,r){const k=col('#e0bc92');b.box(o,-3,3,-1,.8,-3,3,shade(k,.9));for(let j=0;j<8;j++){const a=j*.785,x=Math.cos(a)*2.3,z=Math.sin(a)*2.3;b.box(o,x-.16,x+.16,.8,4,z-.16,z+.16,k);}b.box(o,-2.9,2.9,4,4.4,-2.9,2.9,shade(k,1.06));const p=at(o,0,4.5,0);blob(b,...p,2.3,2.1,col('#f2e2c6'),()=>.5);b.box(o,-.07,.07,6.4,7.6,-.07,.07,col('#d8a52e'));},
  palace(b,o,r){const k=col(pick(['#e6a883','#f2e6d0','#e6c49a'],r)),q=shade(k,.72);b.box(o,-8,8,-2,9,-30,30,k);b.box(o,-6,6,9,15,-21,21,shade(k,1.05));b.box(o,-4,4,15,20,-9,9,k);for(const[x,y0,n,y]of[[8.04,1,14,4],[6.04,10,10,13],[-8.04,1,14,4],[-6.04,10,10,13]])for(let i=0;i<n;i++){const z=(i-(n-1)/2)*4.1;b.box(o,x-.06,x+.06,y0,y,z-1.05,z+1.05,q);b.box(o,x-.06,x+.06,y,y+.7,z-.6,z+.6,q);}for(const[x,y,z,w]of[[-7,9,-29,2],[7,9,-29,2],[-7,9,29,2],[7,9,29,2],[5,15,-20,1.7],[5,15,20,1.7],[-5,15,-20,1.7],[-5,15,20,1.7],[0,20,0,3.4]]){for(const i of[-.7,.7])for(const j of[-.7,.7])b.box(o,x+w*i-.2,x+w*i+.2,y,y+2.6,z+w*j-.2,z+w*j+.2,k);b.box(o,x-w,x+w,y+2.6,y+3,z-w,z+w,shade(k,1.08));const p=at(o,x,y+3.1,z);blob(b,...p,w*.95,w*.9,col('#f6ead4'),()=>.5);b.box(o,x-.07,x+.07,y+3+w*.8,y+4.2+w*.9,z-.07,z+.07,col('#d8a52e'));}},
  lakepalace(b,o,r){b.box(o,-14,14,-4,1.4,-36,36,col('#d8c6a8'));THING.palace(b,at2(o,0,3,0),()=>.5);for(let i=0;i<10;i++){const z=i*7-31.5,p=at(o,i%2?11:-11,1.4,z);trunk(b,...p,2.4,.25,.2,col('#6b5138'));blob(b,p[0],p[1]+3.4,p[2],1.7,1.6,col('#4f8a44'),r);}},
  bamboo(b,o,r){for(let i=0;i<16;i++){const a=r()*6.28,h=6+r()*5,l=.5+r()*1.6,k=shade(col(r()<.5?'#8fa84a':'#6e8e3a'),.85+r()*.3),x=Math.cos(a)*.7,z=Math.sin(a)*.7,x1=x+Math.cos(a)*l,z1=z+Math.sin(a)*l,w=.09;const A=at(o,x-w,-.5,z),B1=at(o,x+w,-.5,z),C=at(o,x1+w,h,z1),D=at(o,x1-w,h,z1);b.quad(A,B1,C,D,k);b.quad(B1,A,D,C,k);const p=at(o,x1,h*.86,z1);blob(b,...p,.95,.8,shade(k,.9),r);}},
  chital(b,o,r){for(let i=0;i<6;i++){const f=at2(o,(r()-.5)*13,0,(r()-.5)*13);f.y+=.02;const k=col('#b5703a');b.box(f,-.22,.22,.75,1.2,-.6,.6,k);for(const x of[-.15,.15])for(const z of[-.5,.5])b.box(f,x-.05,x+.05,-.3,.78,z-.05,z+.05,shade(k,.8));b.box(f,-.1,.1,1.05,1.75,.5,.72,k);b.box(f,-.11,.11,1.65,1.9,.6,1.05,k);for(const z of[-.4,-.1,.2])b.box(f,-.235,.235,.98,1.06,z,z+.08,col('#f6ecdc'));if(r()<.5)for(const x of[-.1,.1]){b.box(f,x*2-.02,x*2+.02,1.9,2.6,.55,.6,col('#6a4a2e'));b.box(f,x*3-.02,x*3+.02,2.25,2.6,.6,.8,col('#6a4a2e'));}}},
  tigers(b,o,r){const k=col('#e8862a'),d=col('#221a14'),w=col('#f8eedc');b.box(o,-.3,.3,.6,1.2,-1,1,k);b.box(o,-.26,.26,.52,.62,-.9,.9,w);for(const x of[-.2,.2])for(const z of[-.8,.8])b.box(o,x-.1,x+.1,-.3,.65,z-.12,z+.12,k);for(let i=0;i<7;i++)b.box(o,-.315,.315,.72,1.215,-.85+i*.28,-.77+i*.28,d);b.box(o,-.27,.27,.85,1.38,1,1.5,k);b.box(o,-.16,.16,.87,1.07,1.5,1.66,w);for(const x of[-.2,.2])b.box(o,x-.07,x+.07,1.36,1.5,1.1,1.2,d);b.box(o,-.05,.05,1,1.1,-1.8,-1,k);b.box(o,-.05,.05,1.05,1.5,-1.9,-1.78,d);},
  safari(b,o,r){const k=col('#5a7040'),d=col('#1e2022');b.box(o,-.85,.85,.5,1.15,-2.1,2.1,k);b.box(o,-.8,.8,1.15,1.25,.9,2.05,shade(k,1.1));b.box(o,-.8,.8,1.15,1.7,.8,.86,col('#9ab0b8'));for(const x of[-.8,.8])for(const z of[-1.3,1.35])b.box(o,x-.14,x+.14,0,.75,z-.37,z+.37,d);for(let i=0;i<3;i++)for(const x of[-.4,.4]){const z=.2-i*.85,y=1+i*.18;b.box(o,x-.22,x+.22,y,y+.65,z-.16,z+.16,col(pick(['#c8b48a','#8a9a6a','#d8d0c0','#b8684a'],r)));b.box(o,x-.12,x+.12,y+.67,y+.95,z-.12,z+.12,col('#8a5a3a'));}},
  /* v67 */
  fboat(b,o,r){const k=col(pick(['#2f6ea8','#c0392b','#2e8c5a','#e0a63a'],r)),w=col('#f4e9cf'),p=(x,y,z)=>at(o,x,y,z),L=[[.1,.5,-4.6],[1.05,.1,-2],[1.1,0,1.6],[.5,.2,3.4]],t=[1.5,1.15,1.1,1.25];for(const g of[1,-1])for(let i=0;i<3;i++){const A=p(g*L[i][0],t[i],L[i][2]),B1=p(g*L[i+1][0],t[i+1],L[i+1][2]),C=p(g*L[i+1][0]*.45,L[i+1][1],L[i+1][2]),D=p(g*L[i][0]*.45,L[i][1],L[i][2]);b.quad(A,B1,C,D,k);b.quad(D,C,B1,A,k);}b.up(p(-.9,.85,-2),p(.9,.85,-2),p(.9,.85,2.4),p(-.9,.85,2.4),w);b.box(o,-.5,.5,.2,1.2,3.1,3.5,k);b.box(o,-.06,.06,.6,4.4,-.2,-.08,col('#6a4a2e'));b.box(o,.06,1.2,3.6,4.3,-.17,-.12,col('#ef6c2a'));},
  trawler(b,o,r){const k=col(pick(['#2f6ea8','#b8433a','#2e8c5a'],r));b.box(o,-2.1,2.1,-1,1.3,-6,6,k);b.gable(o,-2.1,2.1,1.3,.7,-7.6,-6,k,k);b.box(o,-2.2,2.2,1.3,1.6,-6.2,6.1,col('#f4c63a'));b.box(o,-1.4,1.4,1.6,4.1,1.6,4.8,col('#f2efe6'));b.box(o,-1.45,1.45,2.8,3.5,1.5,4.9,col('#2b3a48'));b.box(o,-1.7,1.7,4.1,4.35,1.2,5.2,k);b.box(o,-.1,.1,1.6,8.5,-1.2,-1,col('#6a4a2e'));b.box(o,.1,1.9,7.4,8.4,-1.15,-1.07,col('#ef6c2a'));},
  seafort(b,o,r){const k=col('#6e6658'),n=16;for(let i=0;i<n;i++){const a=i/n*6.2832,e=(i+1)/n*6.2832,x=Math.cos(a)*62,z=Math.sin(a)*38,x1=Math.cos(e)*62,z1=Math.sin(e)*38,h=11,q=shade(k,.88+r()*.2);b.quad(at(o,x1,-4,z1),at(o,x,-4,z),at(o,x,h,z),at(o,x1,h,z1),q);b.quad(at(o,x,-4,z),at(o,x1,-4,z1),at(o,x1,h,z1),at(o,x,h,z),shade(q,.8));trunk(b,...at(o,x,-4,z),17,5.4,4.8,shade(k,.95));b.up(at(o,0,9,0),at(o,x,9,z),at(o,x1,9,z1),at(o,0,9,0),col('#8e9a58'));}b.box(o,-9,4,9,15,-6,5,col('#8a8070'));for(let i=0;i<7;i++){const p=at(o,(r()-.5)*70,9,(r()-.5)*38);trunk(b,...p,5,.3,.2,col('#6b5138'));blob(b,p[0],p[1]+6,p[2],2.6,2.2,col('#3f7d3a'),r);}b.box(o,-.2,.2,9,30,-.2,.2,col('#4a4038'));b.box(o,.2,7,24.6,29.6,-.06,.06,col('#ff7a1a'));},
  mangorow(b,o,r){for(let i=0;i<2;i++)for(let j=0;j<4;j++){const p=at(o,i*8.5-4+r(),-.3,j*8-12+r()),k=shade(col('#34703a'),.85+r()*.3);trunk(b,...p,2.4,.34,.24,col('#5f4a36'));blob(b,p[0],p[1]+4,p[2],3.1,2.4,k,r);for(let q=0;q<9;q++){const a=r()*6.28,y=p[1]+2.4+r()*2.2,u=2.75,f=col(r()<.7?'#f6b52c':'#e8842a');const x=p[0]+Math.cos(a)*u,z=p[2]+Math.sin(a)*u;b.box({x,y,z,rx:1,rz:0},-.17,.17,0,.42,-.17,.17,f);}}},
  crates(b,o,r){for(let i=0;i<9;i++){const x=(i%3)*1.25-1.8,y=i<6?0:.62,z=(i<6?(i/3|0):.5)*1-.5;b.box(o,x,x+1.1,y,y+.55,z,z+.85,col('#b98a52'));b.box(o,x+.08,x+1.02,y+.5,y+.63,z+.08,z+.77,col('#f6b52c'));}},
  deepmala(b,o,r){const k=col('#57524e');b.box(o,-2.4,2.4,-1,1.2,-2.4,2.4,shade(k,1.2));trunk(b,...at(o,0,1.2,0),12,1.5,.7,k);for(let i=0;i<6;i++)for(let j=0;j<8;j++){const a=j*.785,q=1.75-i*.14,x=Math.cos(a)*q,z=Math.sin(a)*q;b.box(o,x-.16,x+.16,2.6+i*1.75,2.85+i*1.75,z-.16,z+.16,col('#c9a45a'));}b.box(o,-.9,.9,13.2,13.7,-.9,.9,shade(k,1.2));},
  ghats(b,o,r){const k=col('#b5aca0');for(let i=0;i<8;i++)b.box(o,-9+i*1.15,9,-5,-2.6+i*.42,-19,19,shade(k,.8+i*.035));for(const z of[-15,15]){b.box(o,-3,1,.4,4.4,z-2,z+2,col('#e9dcc0'));cone(b,o,-1,z,2.5,4.4,9.4,8,col('#e88a3c'));}for(let i=0;i<14;i++){const q=r()*7|0,x=-8.4+q*1.15,y=-2.6+q*.42,z=(r()-.5)*32;b.box(o,x-.18,x+.18,y,y+1.3,z-.22,z+.22,col(pick(['#c8322e','#f2a81e','#f4f0e6','#2e7aae','#7a3a8a'],r)));b.box(o,x-.12,x+.12,y+1.32,y+1.6,z-.12,z+.12,col('#8a5a3a'));}for(const z of[-8,0,8]){b.box(o,-9.6,-9.5,-3,3.2,z,z+.1,col('#6a4a2e'));b.box(o,-9.57,-9.53,2.3,3.2,z+.1,z+1.7,col('#f26a1b'));}},
  cave(b,o,r){const k=col('#6a6656'),d=col('#1d1a15'),s=col('#a39a7e'),L=46,H=24;b.box(o,-16,10,-60,H,-L,L,k,col('#8e8a56'));b.box(o,-16,11.5,7.5,9,-L-2,L+2,shade(k,.8));b.box(o,-18,7,H,H+9,-L*.7,L*.8,shade(k,1.1),col('#8e944e'));for(let i=0;i<5;i++){const z=(i-2)*17,big=i===2,w=big?7.4:5.4,h=big?13:6.6;b.box(o,10,10.1,0,h,z-w,z+w,d);if(big)for(let j=0;j<6;j++){const q=w*(1-j*j/30);b.box(o,10,10.14,h+j*.8,h+j*.8+.8,z-q*.8,z+q*.8,d);}for(let j=0;j<5;j++){const c=z-w+.6+j*(w*2-1.2)/4;b.box(o,10.1,11.6,0,h,c-.55,c+.55,s);b.box(o,10.1,11.9,h-.9,h,c-.95,c+.95,shade(s,.9));}b.box(o,10,12.2,h,h+1,z-w-.8,z+w+.8,shade(s,.95));b.box(o,10,13.4,-1.5,0,z-w-1,z+w+1,shade(s,.8));}},
  /* v66 */
  mangrove(b,o,r){const k=shade(col(pick(['#3f6e42','#4d7c48','#356238'],r)),.85+r()*.3),y=-.35;for(let i=0;i<5;i++){const a=i*1.257,c=Math.cos(a),z=Math.sin(a),p=at(o,c*1.1,y-.3,z*1.1),q=at(o,c*.2,1,z*.2);b.tri(p,[q[0]+.1,q[1],q[2]],[q[0]-.1,q[1],q[2]],col('#5d4a36'));b.tri(p,[q[0]-.1,q[1],q[2]],[q[0]+.1,q[1],q[2]],col('#5d4a36'));}blob(b,o.x,o.y+1.7,o.z,1.9+r(),1.2+r()*.5,k,r);},
  salt(b,o,r){for(let i=0;i<5;i++)cone(b,o,(i%2)*3.4-1.7,i*2.6-5,1.5+r()*.5,-.2,1.5+r()*.5,8,shade(col('#f2f4f3'),.92+r()*.08));b.box(o,-5,5,-.6,.05,-8,-7.6,col('#8d7d64'));b.box(o,-5,5,-.6,.05,7.6,8,col('#8d7d64'));},
  flamingo(b,o,r){for(let i=0;i<9;i++){const x=(r()-.5)*11,z=(r()-.5)*11,k=shade(col('#f3a1b0'),.9+r()*.15),f=r()<.5,l=col('#d9657c');b.box(o,x-.03,x+.03,-.4,.7,z-.06,z,l);b.box(o,x-.03,x+.03,-.4,.7,z+.1,z+.16,l);b.box(o,x-.16,x+.16,.65,1,z-.3,z+.32,k);b.box(o,x-.04,x+.04,f?.15:.95,f?.95:1.5,z-.42,z-.34,k);b.box(o,x-.05,x+.05,f?.1:1.42,f?.2:1.54,z-.6,z-.34,k);}},
  pylon(b,o,r){const k=col('#8b949c');for(const x of[-2.4,2.4])for(const z of[-2.4,2.4]){const n=7;for(let i=0;i<n;i++){const q=1-i/n*.86;b.box(o,x*q-.11,x*q+.11,i*4.2-1,i*4.2+3.5,z*q-.11,z*q+.11,k);}}for(let i=1;i<7;i++){const q=2.4*(1-i/7*.86);for(const z of[-q,q])b.box(o,-q,q,i*4.2-.1,i*4.2+.1,z-.05,z+.05,k);for(const x of[-q,q])b.box(o,x-.05,x+.05,i*4.2-.1,i*4.2+.1,-q,q,k);}for(const y of[20,24,28])b.box(o,-5+(y-20)*.2,5-(y-20)*.2,y,y+.25,-.2,.2,k);},
  buffalo(b,o,r){THING.cow(b,o,r,'#33302f');},
  paddy(b,o,r){for(let i=0;i<4;i++){const y=.05+i*.35,x=i*4.6-9,g=shade(col('#7ccc54'),.9+r()*.2);b.box(o,x,x+4.4,y-2,y,-9,9,g);b.box(o,x-.25,x+.1,y-2,y+.2,-9,9,col('#5c7a3a'));for(let j=0;j<16;j++){const X=x+.5+r()*3.6,Z=(r()-.5)*17;b.box(o,X-.1,X+.1,y,y+.45,Z-.5,Z+.5,shade(g,1.12));}}},
  fort(b,o,r){const k=col('#8a806b'),H=26+r()*16,W=44,D=34,g=col('#6f7c46'),cl=col('#6b6250');
    /* v77: a real hill: 24 sides, foot set in the ground all round, a concave slope, a cliff band and the walls on top */
    const O8=[[-1,-.5],[-.5,-1],[.5,-1],[1,-.5],[1,.5],[.5,1],[-.5,1],[-1,.5]],C0=O8.map(q=>at(o,q[0]*W,H,q[1]*D)),pt=[];for(let i=0;i<8;i++)for(let m=0;m<3;m++){const p=O8[i],q=O8[(i+1)%8],t=m/3;pt.push([lerp(p[0],q[0],t),lerp(p[1],q[1],t)]);}
    const N=24,wv=pt.map(()=>.9+r()*.22),rg=(m,f,w)=>pt.map((q,i)=>{const u=m*(1+(wv[i]-1)*w),p=at(o,q[0]*W*u,0,q[1]*D*u),y=o.gy?o.gy(p):o.y;return[p[0],f(y,i),p[2]];}),top=o.y+H,
      A=rg(2.55,y=>y-5,1),B1=rg(1.8,y=>Math.max(y+1,lerp(y,top,.26)),1),B2=rg(1.3,y=>Math.max(y+1,lerp(y,top,.56)),.7),B0=rg(1.1,y=>Math.max(y,lerp(y,top,.72)),.4),T0=rg(1,()=>top,0);
    for(const[P0,P1,c0]of[[A,B1,g],[B1,B2,mix3(g,cl,.25)],[B2,B0,mix3(g,cl,.6)],[B0,T0,cl]])for(let i=0;i<N;i++){const j=(i+1)%N;b.quad(P0[j],P0[i],P1[i],P1[j],shade(c0,.88+r()*.18));}for(let i=1;i<7;i++)b.up(C0[0],C0[i],C0[i+1],C0[0],shade(g,1.06));
    for(let i=0;i<8;i++){const j=(i+1)%8,p=C0[i],q=C0[j],n=Math.max(2,Math.round(Math.hypot(q[0]-p[0],q[2]-p[2])/3));for(let m=0;m<n;m++){const t=(m+.5)/n,x=lerp(p[0],q[0],t),z=lerp(p[2],q[2],t),l={x,y:p[1],z,rx:(q[0]-p[0])/Math.hypot(q[0]-p[0],q[2]-p[2]),rz:(q[2]-p[2])/Math.hypot(q[0]-p[0],q[2]-p[2]),c:o.c};const L=Math.hypot(q[0]-p[0],q[2]-p[2])/n/2;wbox(b,l,L,3.4+(m%2)*.9,.7,shade(k,.9+r()*.2));}trunk(b,p[0],p[1]-3,p[2],9,3.4,2.9,shade(k,.95));}
    b.box(o,-.15,.15,H,H+13,-.15,.15,col('#4a4038'));const f=col('#ff7a1a');for(const z of[0,.05])b.quad(at(o,.1,H+12.8,z),at(o,.1,H+8.4,z),at(o,5.4,H+9,z),at(o,5.4,H+12.2,z),f,[0,1,0]);b.quad(at(o,5.4,H+12.2,0),at(o,5.4,H+9,0),at(o,.1,H+8.4,0),at(o,.1,H+12.8,0),f,[0,1,0]);b.box(o,8,14,H,H+4,-3,3,col('#8a8070'));b.gable(o,7.6,14.4,H+4,2,-3.4,3.4,col('#7a4a34'),col('#8a8070'));},
  sheep(b,o,r){for(let i=0;i<14;i++){const x=(r()-.5)*9,z=(r()-.5)*12,k=r()<.2?col('#4a4038'):shade(col('#ece4d4'),.88+r()*.14);b.box(o,x-.2,x+.2,.3,.8,z-.45,z+.4,k);b.box(o,x-.1,x+.1,.55,.95,z-.7,z-.45,shade(k,.8));for(const a of[-.13,.13])for(const c of[-.32,.28])b.box(o,x+a-.04,x+a+.04,-.1,.32,z+c-.04,z+c+.04,shade(k,.6));}const h=5.6;b.box(o,h-.22,h+.22,0,1.4,-.15,.15,col('#f2ede0'));b.box(o,h-.12,h+.12,1.42,1.66,-.12,.12,col('#8a5a3a'));b.box(o,h-.2,h+.2,1.62,1.84,-.2,.2,col('#c8322e'));b.box(o,h+.36,h+.41,0,1.9,-.02,.03,col('#6a5138'));},
  cane(b,o,r){const W=5+r()*3,D=8+r()*5,hh=2.5+r()*.7;b.box(o,-W,W,-1.2,hh*.55,-D,D,shade(col('#5f8f36'),.8));for(let x=-W;x<=W;x+=.95)for(let z=-D;z<=D;z+=1.25){const X=x+(r()-.5)*.5,Z=z+(r()-.5)*.6,h=hh+r()*.8,a=r()*3.14,c=Math.cos(a)*.55,s=Math.sin(a)*.55,k=shade(col('#7cb046'),.78+r()*.4),p=at(o,X,h,Z),q=at(o,X+c,hh*.5,Z+s),e=at(o,X-c,hh*.5,Z-s);b.tri(q,p,e,k,[0,1,0]);b.tri(e,p,q,k,[0,1,0]);if(r()<.22)b.box(o,X-.07,X+.07,h-.1,h+.7,Z-.07,Z+.07,col('#e2d8c2'));}},
  mill(b,o,r){const k=col('#c4c9cc');b.box(o,-10,10,-1,9,-26,10,k);for(let i=0;i<3;i++)b.gable(o,-10.5,10.5,9,3.4,-26+i*12,-14.4+i*12,col('#7a8894'),k);b.box(o,-6,6,-1,14,10,20,shade(k,.9));trunk(b,...at(o,0,-1,26),44,2.1,1.3,col('#b0654a'));trunk(b,...at(o,0,36,26),3,1.62,1.5,col('#f0ece2'));for(let i=0;i<5;i++)blob(b,...at(o,2+i*4,46+i*3.2,26+i*2),2.2+i*1.1,1.6+i*.7,col('#e2e4e4'),r);for(let i=0;i<3;i++){b.box(o,13,16,.6,2.8,-20+i*8,-14.6+i*8,col('#7a9a48'));b.box(o,13.2,15.8,-.2,.6,-20+i*8,-14.6+i*8,col('#3a3f45'));}},
  banana(b,o,r){for(let i=0;i<7;i++){const x=(i%3)*2.6-2.6+r(),z=(i/3|0)*2.8-2.8+r(),h=1.7+r()*.9,p=at(o,x,h,z);trunk(b,...at(o,x,-.2,z),h,.17,.13,col('#86935a'));for(let j=0;j<6;j++){const a=j*1.05+r(),c=Math.cos(a),s=Math.sin(a),k=shade(col('#62a84a'),.85+r()*.3),m=[p[0]+c*1.1,p[1]+.9,p[2]+s*1.1],e=[p[0]+c*2.1,p[1]+.1,p[2]+s*2.1],l=[m[0]-s*.35,m[1],m[2]+c*.35],q=[m[0]+s*.35,m[1],m[2]-c*.35];for(const t of[[p,l,q],[p,q,l],[l,e,q],[q,e,l]])b.tri(...t,k,[0,1,0]);}}},
  bullock(b,o,r){for(const x of[-.75,.75]){const q=at(o,x,0,-2.6);THING.cow(b,{...o,x:q[0],y:q[1],z:q[2]},r,'#ece6da');}const w=col('#8a6238');b.box(o,-.9,.9,.95,1.1,-.6,2.2,w);b.box(o,-.95,-.88,1.1,1.7,-.6,2.2,w);b.box(o,.88,.95,1.1,1.7,-.6,2.2,w);b.box(o,-.06,.06,.95,1.06,-3,-.5,w);b.box(o,-.85,.85,1.1,2.2,-.4,2.1,col('#9ab45a'));for(const x of[-1.05,1.05])for(let i=0;i<8;i++){const a=i*.785,p=at(o,x,.8+Math.sin(a)*.75,.8+Math.cos(a)*.75),q=at(o,x,.8+Math.sin(a+.785)*.75,.8+Math.cos(a+.785)*.75),c=at(o,x,.8,.8);b.tri(p,q,c,w);b.tri(q,p,c,w);}},
  vine(b,o,r){const n=4,L=8+r()*5;for(let i=0;i<n;i++){const x=i*2.7-4;for(let z=-L;z<=L;z+=3.2)b.box(o,x-.06,x+.06,-.4,1.9,z-.06,z+.06,col('#8a7458'));for(let z=-L;z<L;z+=1.5){const h=1.72+r()*.2,k=shade(col('#5d9440'),.82+r()*.36);b.box(o,x-.85,x+.85,h-.25-r()*.35,h+.16,z,z+1.56,k,shade(k,1.1));if(r()<.6)b.box(o,x+(r()-.5)*.9-.1,x+(r()-.5)*.2+.22,1.05,1.45,z+.5,z+.75,col('#5d3268'));}}},
  onionshed(b,o,r){const k=col('#7a5c3c');b.box(o,-1.1,1.1,.5,2.1,-6,6,col('#cf7f72'));for(let z=-6;z<=6;z+=.6)for(const x of[-1.16,1.16])b.box(o,x-.05,x+.05,z%1.8<.05?-.4:.45,2.4,z-.06,z+.06,k);b.gable(o,-1.9,1.9,2.4,.8,-6.5,6.5,col('#a2a9ae'),k);},
  onionrow(b,o,r){for(let x=-5;x<=5;x+=1)for(let z=-7;z<=7;z+=1.15){if(r()<.15)continue;const k=shade(col('#6f9c52'),.85+r()*.35),p=at(o,x,.48+r()*.15,z),q=at(o,x,-.1,z-.3),e=at(o,x,-.1,z+.3);b.tri(p,q,e,k,[0,1,0]);b.tri(p,e,q,k,[0,1,0]);}},
  laterite(b,o,r){const k=col('#a8522e'),L=9+r()*8;for(let z=-L;z<L;z+=1.2)b.box(o,-.28,.28,-.8,1+(r()*.16),z,z+1.14,shade(k,.84+r()*.3));},
  cotton(b,o,r){for(let x=-6;x<=6;x+=1.7)for(let z=-9;z<=9;z+=1.35){const k=shade(col('#6c8a40'),.8+r()*.4),X=x+(r()-.5)*.3,Z=z+(r()-.5)*.3,q=.62,h=.95+r()*.3;for(let i=0;i<4;i++){const a=i*1.571+.5,c=a+1.571;b.tri(at(o,X+Math.cos(c)*q,.1,Z+Math.sin(c)*q),at(o,X+Math.cos(a)*q,.1,Z+Math.sin(a)*q),at(o,X,h,Z),shade(k,.85+i*.08));}for(let i=0;i<3;i++){const a=r()*6.28,y=.4+r()*.45,u=.4*(1-y*.4),w=.13,X1=X+Math.cos(a)*u,Z1=Z+Math.sin(a)*u,W=[1,1,.97];b.tri(at(o,X1-w,y,Z1+w),at(o,X1+w,y,Z1+w),at(o,X1,y+.26,Z1),W,[0,1,0]);b.tri(at(o,X1+w,y,Z1-w),at(o,X1-w,y,Z1-w),at(o,X1,y+.26,Z1),W,[0,1,0]);b.tri(at(o,X1+w,y,Z1+w),at(o,X1+w,y,Z1-w),at(o,X1,y+.26,Z1),W,[0,1,0]);b.tri(at(o,X1-w,y,Z1-w),at(o,X1-w,y,Z1+w),at(o,X1,y+.26,Z1),W,[0,1,0]);}}},
  factory(b,o,r){const k=col(pick(['#8fa9bd','#c5c9c6','#b88a70','#9fb0a2'],r)),L=16+r()*16,W=10+r()*5;b.box(o,-W,W,-2,6.4,-L,L,k,shade(k,.85));const n=Math.round(L/4),w=2*L/n;for(let i=0;i<n;i++){const z=-L+i*w,A=at(o,-W,6.4,z),B1=at(o,W,6.4,z),C1=at(o,W,9.2,z),D1=at(o,-W,9.2,z),E1=at(o,-W,6.4,z+w),F1=at(o,W,6.4,z+w),gl=col('#9cc4d8'),rf=shade(col('#d5dadd'),.95);b.quad(B1,A,D1,C1,gl);b.up(D1,C1,F1,E1,rf);b.tri(A,E1,D1,k);b.tri(F1,B1,C1,k);}for(const x of[-W-.04,W+.04]){b.box(o,x-.03,x+.03,3.6,4.9,-L+1.5,L-1.5,col('#33506a'));b.box(o,x-.05,x+.05,0,3,-2.2,2.2,col('#4c535b'));}if(r()<.5)trunk(b,...at(o,W-2,6,L-4),11,.6,.5,col('#c9ced2'));},
  wtank(b,o,r){const k=col('#d9dddd');for(const x of[-2.6,2.6])for(const z of[-2.6,2.6])b.box(o,x-.25,x+.25,-2,16,z-.25,z+.25,shade(k,.85));for(const y of[5,10.5])for(const q of[-2.6,2.6]){b.box(o,-2.6,2.6,y,y+.3,q-.12,q+.12,shade(k,.85));b.box(o,q-.12,q+.12,y,y+.3,-2.6,2.6,shade(k,.85));}trunk(b,...at(o,0,16,0),5.5,4.2,4.4,k);cone(b,o,0,0,4.6,21.5,23.2,10,shade(k,.92));trunk(b,...at(o,0,18,0),1.3,4.36,4.4,col('#2a6fb0'));},
  cow(b,o,r,k){k=col(k||pick(['#efe9dc','#c9a27a','#6a4a34','#e6dccb'],r));const d=shade(k,.8);b.box(o,-.32,.32,.75,1.4,-.95,.85,k);for(const x of[-.22,.22])for(const z of[-.8,.7])b.box(o,x-.08,x+.08,-.1,.78,z-.08,z+.08,d);const g=r()<.5;b.box(o,-.17,.17,g?.35:1.15,g?.75:1.6,-1.5,-.95,k);for(const x of[-.2,.2])b.box(o,x-.04,x+.04,g?.7:1.58,g?.95:1.85,-1.12,-1.02,d);},
  camel(b,o,r){const k=col('#b58a55'),d=shade(k,.8);b.box(o,-.4,.4,1.5,2.3,-1.2,1.1,k);cone(b,o,0,0,.75,2.2,3.1,6,k);for(const x of[-.28,.28])for(const z of[-1,.9])b.box(o,x-.09,x+.09,-.1,1.6,z-.09,z+.09,d);b.box(o,-.16,.16,1.9,3.1,-1.75,-1.35,k);b.box(o,-.17,.17,2.9,3.25,-2.3,-1.4,k);},
  rock(b,o,r,k){const q=.7+r()*2.2;blob(b,o.x,o.y+q*.2,o.z,q*(1+r()*.5),q*.75,shade(col(k||'#857d6e'),.85+r()*.3),r);},
  turbine(b,o,r){const k=col('#eef1f3'),h=62;for(let i=0;i<8;i++){const a=i/8*6.2832,c=(i+1)/8*6.2832,p=(t,q,y)=>at(o,Math.cos(t)*q,y,Math.sin(t)*q);b.quad(p(a,2,-2),p(a,1.1,h),p(c,1.1,h),p(c,2,-2),k);}b.box(o,-1.3,1.3,h-.4,h+2.2,-3.4,3,k);o.c.T.push([o,r()*2]);},
  /* the three blades on their own, hub at the origin, so each windmill can turn (2 turns a minute) */
  rotor(b){const k=col('#eef1f3');
    for(let i=0;i<3;i++){const a=i*2.0944,c=Math.cos(a),s=Math.sin(a),V=(l,w,z)=>[c*l-s*w,s*l+c*w,z];for(const z of[-3.9,-3.6]){const q=[V(0,-1,z),V(9,-1.6,z),V(29,-.2,z),V(29,.2,z),V(0,1,z)];for(let j=1;j<4;j++)z<-3.7?b.tri(q[0],q[j+1],q[j],k):b.tri(q[0],q[j],q[j+1],k);}}},
  temple(b,o,r){const k=col(pick(['#f0e6d2','#e8b87a','#efe0c8'],r));b.box(o,-4,4,-1,.8,-5,5,shade(k,.85));b.box(o,-2.6,2.6,.8,4,-3.4,3.4,k);for(let i=0;i<6;i++){const w=2.5*(1-i*i*.024);b.box(o,-w,w,4+i*1.3,5.3+i*1.3,-w+.8,w+.8,shade(k,i%2?.9:1));}b.box(o,-.35,.35,11.8,12.9,.45,1.15,col('#d8a52e'));b.box(o,-.05,.05,12.9,16,.75,.85,col('#8a6a3a'));b.box(o,.05,1.6,14.9,15.9,.78,.82,col('#e8731f'));},
  gopuram(b,o,r){const K=['#d9a55a','#4f9aa0','#c8604a','#e2c06a','#6a9a5a'];b.box(o,-7,7,-1,4.5,-4.6,4.6,col('#cbb594'));for(let i=0;i<7;i++){const w=6.2-i*.62,d=3.9-i*.36,y=4.5+i*2.3;b.box(o,-w,w,y,y+1.9,-d,d,col(K[i%5]));b.box(o,-w-.25,w+.25,y+1.9,y+2.3,-d-.25,d+.25,col('#efe2c6'));}b.box(o,-2.3,2.3,20.6,22.4,-1.2,1.2,col('#c8604a'));for(const x of[-1.6,-.5,.5,1.6])b.box(o,x-.14,x+.14,22.4,23.6,-.14,.14,col('#e0b23a'));},
  dome(b,o,r){const k=col('#f6f4ee'),p=(x,y,z)=>at(o,x,y,z);b.box(o,-7,7,-1,6,-7,7,k);b.box(o,-7.4,7.4,6,6.6,-7.4,7.4,shade(k,.93));for(const[x,z,q]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){const c=p(x,6.6+q*.5,z),gd=col(q>2?'#e5b73b':'#f6f4ee');blob(b,c[0],c[1]+q*.35,c[2],q,q*.95,gd,()=>.53);cone(b,o,x,z,q*.2,6.6+q*1.5,6.6+q*2.4,5,col('#d8a52e'));}b.box(o,11.9,12.1,-1,19,-.1,.1,col('#e8731f'));b.box(o,12.1,14,17,18.6,-.04,.04,col('#e8731f'));},
  church(b,o,r){const k=col('#f7f3ea');b.box(o,-4,4,-1,6,-8,8,k);b.gable(o,-4.5,4.5,6,3.2,-8.4,8.4,col('#b4502e'),k);b.box(o,-2,2,-1,12,-10.5,-7.5,k);cone(b,o,0,-9,2.7,12,17,4,col('#b4502e'));b.box(o,-.1,.1,16.8,19,-9.1,-8.9,k);b.box(o,-.65,.65,17.9,18.1,-9.1,-8.9,k);},
  taj(b,o){const k=col('#f6f1e7'),d=shade(k,.9);b.box(o,-48,48,-2,6,-48,48,d);b.box(o,-28,28,6,30,-28,28,k);const z=28.1;for(const[x,w,h]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){const y0=h>10&&x?17:6;b.box(o,x-w/2,x+w/2,y0,h+6,-z,z,col('#a9a08f'));b.box(o,-z,z,y0,h+6,x-w/2,x+w/2,col('#a9a08f'));}
    const D=(x,zz,q,y,n)=>{let R0=q*.92,Y0=y;for(let j=1;j<=8;j++){const t=j/8,R1=q*(j<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((t-.25)/.75,2)))*1.04),Y1=y+q*2*t;for(let i=0;i<n;i++){const a=i/n*6.2832,c=(i+1)/n*6.2832,p=(A,r,yy)=>at(o,x+Math.cos(A)*r,yy,zz+Math.sin(A)*r),N=A=>[Math.cos(A)*.8,.5,Math.sin(A)*.8];b.squad(p(a,R0,Y0),p(a,R1,Y1),p(c,R1,Y1),p(c,R0,Y0),N(a),N(a),N(c),N(c),k);}R0=R1;Y0=Y1;}cone(b,o,x,zz,q*.06,y+q*1.95,y+q*2.6,5,col('#c79a3a'));};
    b.box(o,-12,12,30,33,-12,12,k);D(0,0,13,33,20);for(const x of[-18,18])for(const q of[-18,18])D(x,q,5,30,10);for(const x of[-45,45])for(const q of[-45,45]){for(let i=0;i<8;i++){const a=i/8*6.2832,c=(i+1)/8*6.2832,p=(A,r,y)=>at(o,x+Math.cos(A)*r,y,q+Math.sin(A)*r);b.quad(p(a,2.6,6),p(a,1.9,44),p(c,1.9,44),p(c,2.6,6),k);}D(x,q,2.4,44,8);}}};
/* ---------- v71: ten Indian hill lands, and ten kinds of city built by bl71 ---------- */
Object.assign(THING,{
  tearow(b,o,r){for(let i=0;i<6;i++){const x=i*2-5;for(let z=-11;z<11;z+=1.8){const k=shade(col('#4f9a3a'),.85+r()*.32);b.box(o,x-.72,x+.72,-.8,.72+r()*.16,z,z+1.62,shade(k,.8),k);}}if(r()<.5)for(let j=0;j<3;j++){const f=at2(o,(j-1)*2+1-.0,0,(r()-.5)*14);person(b,{...o,...f},r);}},
  teafac(b,o,r){const k=col('#e8e4d6');b.box(o,-8,8,-2,9,-20,20,k);b.gable(o,-8.8,8.8,9,3.6,-20.8,20.8,col('#4f8a6e'),k);for(const x of[-8.05,8.05])for(const y of[1,5])for(let z=-18;z<18;z+=3)b.box(o,x-.05,x+.05,y,y+2.2,z,z+2,col('#42525c'));trunk(b,...at(o,5,9,-15),9,.8,.6,col('#9a5a42'));},
  sholawood(b,o,r){for(let i=0;i<11;i++){const a=r()*6.28,d=Math.sqrt(r())*10,p=at(o,Math.cos(a)*d,-.4,Math.sin(a)*d),k=shade(col(pick(['#2c5a34','#36683a','#285030'],r)),.9+r()*.25),h=2.2+r()*2;trunk(b,...p,h+.5,.3,.2,col('#5b4a38'));blob(b,p[0],p[1]+h+1.4,p[2],3+r(),2.2+r()*.8,k,r);}},
  toda(b,o,r){const n=8,k=col('#b08e54'),R0=2.6;for(let j=0;j<n;j++){const a=j/n*Math.PI,e=(j+1)/n*Math.PI;b.quad(at(o,-Math.cos(a)*R0,Math.sin(a)*R0-.2,3),at(o,-Math.cos(e)*R0,Math.sin(e)*R0-.2,3),at(o,-Math.cos(e)*R0,Math.sin(e)*R0-.2,-3),at(o,-Math.cos(a)*R0,Math.sin(a)*R0-.2,-3),shade(k,j%2?.92:1));for(const s of[1,-1]){const A=at(o,0,-.2,s*2.8),B1=at(o,-Math.cos(a)*R0,Math.sin(a)*R0-.2,s*2.8),C1=at(o,-Math.cos(e)*R0,Math.sin(e)*R0-.2,s*2.8);s>0?b.tri(A,C1,B1,col('#7a5a3a')):b.tri(A,B1,C1,col('#7a5a3a'));}}b.box(o,-.45,.45,-.2,.9,2.7,2.86,col('#1e1610'));},
  hutk(b,o,r){const w=col('#8a5a34');b.box(o,-3.4,3.4,-2.5,2.6,-4.4,4.4,col('#9a9286'));b.box(o,-4.2,4.2,2.6,5,-5.2,5.2,w);for(const x of[-4.24,4.24])for(let z=-4.4;z<4.6;z+=1.8)b.box(o,x-.05,x+.05,3.1,4.4,z,z+1,col('#2c221a'));b.gable(o,-5,5,5,2.7,-6,6,col('#5e6870'),w);},
  flags(b,o,r){const C=['#2f6fc0','#f4f4f0','#d8423a','#3e9a4e','#f0c83a'];for(let j=0;j<3;j++){const x=j*3-3;for(const z of[-9,9])b.box(o,x-.08,x+.08,-1,6.4,z-.08,z+.08,col('#6a5a48'));for(let i=0;i<16;i++){const t=(i+.5)/16,z=t*18-9,y=6.2-2.2*Math.sin(t*Math.PI);b.box(o,x-.03,x+.03,y-.75,y,z-.42,z+.42,col(C[(i+j)%5]));}}b.box(o,5,8,-1,1.4,-1.5,1.5,col('#f2efe6'));cone(b,o,6.5,0,1.3,1.4,4.2,8,col('#f2efe6'));cone(b,o,6.5,0,.4,4,5.8,6,col('#d8a52e'));},
  terrace(b,o,r){for(let i=0;i<6;i++){const y=.1+i*1.15,x=i*4.4-11,k=shade(col(pick(['#8ec05a','#c8c25a','#6fa84a','#b0903e'],r)),.92+r()*.14);b.box(o,x,x+4.6,y-4,y,-16+i,16-i,col('#7a6a50'),k);}},
  niger(b,o,r){b.box(o,-9,9,-1,.18,-12,12,col('#6e9a3e'));for(let i=0;i<150;i++){const x=(r()-.5)*17.6,z=(r()-.5)*23.6,h=.5+r()*.45,q=.3+r()*.25;b.up(at(o,x-q,h,z-q),at(o,x+q,h,z-q),at(o,x+q,h,z+q),at(o,x-q,h,z+q),shade(col('#f6c81e'),.9+r()*.16));}},
  boulders(b,o,r){const n=9+(r()*7|0);for(let i=0;i<n;i++){const l=i<n*.55?0:i<n*.85?1:2,a=r()*6.28,d=[9,5,1.6][l]*Math.sqrt(r()),q=[4.2,3.3,2.4][l]*(.7+r()*.6),p=at(o,Math.cos(a)*d,[1.2,5.6,9.4][l],Math.sin(a)*d);blob(b,p[0],p[1],p[2],q*1.15,q,shade(col(pick(['#b8906c','#c89e78','#a8805e'],r)),.9+r()*.2),r);}},
  mandapa(b,o,r){const k=col('#b89470');b.box(o,-6,6,-1.5,1,-9,9,shade(k,.85));for(const x of[-5,-1.7,1.7,5])for(let z=-8;z<=8;z+=3.2)b.box(o,x-.36,x+.36,1,4.8,z-.36,z+.36,k);b.box(o,-6.4,6.4,4.8,5.6,-9.4,9.4,shade(k,1.06));for(let i=0;i<5;i++){const w=3-i*.5;b.box(o,-w,w,5.6+i*1.5,7.1+i*1.5,-w,w,shade(k,i%2?.9:1));}},
  monolith(b,o,r){for(let i=0;i<5;i++){const h=[2.6,4,6.2,3.6,2.2][i];b.box(o,-.35,.35,-1,h,i*1.5-3.6,i*1.5-2.6,shade(col('#747a74'),.85+r()*.25));}b.box(o,1,2.6,.3,.75,-2.4,1.4,col('#7e857c'));b.box(o,1.3,1.6,-.6,.3,-2,1,col('#6e746e'));},
  /* the buildings each city is known by */
  l71mum(b,o,r){const w=col('#c8a874'),g=col('#6a7a74');b.box(o,-9,9,-2,15,-34,34,w);b.gable(o,-9.6,9.6,15,4,-34.6,34.6,col('#8a4a34'),w);for(const z of[-31,31,0]){const h=z?22:27,q=z?4.4:6.4;b.box(o,-10,10,-2,h,z-q,z+q,shade(w,1.05));if(z)cone(b,o,0,z,q*1.2,h,h+9,6,g);else{blob(b,...at(o,0,h+1,0),7,8,g,()=>.5);cone(b,o,0,0,.6,h+8,h+15,5,g);}}for(const x of[-9.05,9.05])for(let z=-26;z<=26;z+=3.4)if(Math.abs(z)>7)for(const y of[1.5,7,11.4]){b.box(o,x-.04,x+.04,y,y+2.9,z-.95,z+.95,col('#efe0be'));b.box(o,x-.07,x+.07,y,y+2.4,z-.6,z+.6,col('#34343a'));}},
  l71del(b,o,r){const w=col('#b8583e'),m=col('#f2e8d6');b.box(o,-20,20,-2,2.6,-20,20,shade(w,.85));b.box(o,-12,12,2.6,14,-12,12,w);for(const s of[1,-1]){for(const d of[-8,0,8]){const q=d?2:3,h=d?9:12;b.box(o,d-q,d+q,2.6,h,s*12.02-.08,s*12.02+.08,m);b.box(o,s*12.02-.08,s*12.02+.08,2.6,h,d-q,d+q,m);b.box(o,d-q*.6,d+q*.6,2.6,h-1.6,s*12.1-.08,s*12.1+.08,col('#5a2a20'));b.box(o,s*12.1-.08,s*12.1+.08,2.6,h-1.6,d-q*.6,d+q*.6,col('#5a2a20'));}}b.box(o,-6.4,6.4,14,17.4,-6.4,6.4,m);blob(b,...at(o,0,20.4,0),7,8,m,()=>.5);cone(b,o,0,0,.4,27,32,5,col('#d8a52e'));for(const x of[-9.4,9.4])for(const z of[-9.4,9.4]){b.box(o,x-1.6,x+1.6,14,16.4,z-1.6,z+1.6,w);blob(b,...at(o,x,16.9,z),2,2,m,()=>.5);}},
  l71jai(b,o,r){const w=col('#d8826a'),t=col('#fbe6d8');for(let f=0;f<5;f++){const q=22-f*3.8;b.box(o,-3.6+f*.3,3.6-f*.3,f*4.4-(f?0:2),(f+1)*4.4,-q,q,w);b.box(o,-3.8+f*.3,3.8-f*.3,(f+1)*4.4-.4,(f+1)*4.4,-q,q,t);for(const s of[1,-1])for(let z=-q+1.6;z<q-1;z+=3.2){const x=s*(3.6-f*.3);b.box(o,Math.min(x,x+s*.8),Math.max(x,x+s*.8),f*4.4+.9,f*4.4+3.3,z-.95,z+.95,t);b.box(o,Math.min(x,x+s*.86),Math.max(x,x+s*.86),f*4.4+1.3,f*4.4+2.8,z-.5,z+.5,col('#6a2e28'));}}for(const z of[-5,0,5])blob(b,...at(o,0,22.6,z),1.6,1.7,t,()=>.5);},
  l71kol(b,o,r){const k=col('#f4f0e6'),d=shade(k,.88);b.box(o,-13,13,-2,2,-32,32,d);b.box(o,-10,10,2,14,-28,28,k);for(const x of[-10.3,10.3])for(let z=-26;z<=26;z+=3.2)b.box(o,x-.35,x+.35,2,12.6,z-.45,z+.45,shade(k,1.04));for(const x of[-10.06,10.06])for(let z=-24.4;z<=25;z+=3.2)b.box(o,x-.03,x+.03,3.4,10,z-.8,z+.8,col('#5a6670'));b.box(o,-7,7,14,19,-7,7,k);blob(b,...at(o,0,22,0),7.6,8.6,k,()=>.5);cone(b,o,0,0,.7,29.5,35,5,d);for(const z of[-25,25]){b.box(o,-4,4,14,18,z-3,z+3,k);blob(b,...at(o,0,19,z),3.4,3.6,k,()=>.5);}},
  l71blr(b,o,r){for(const[z,h,k]of[[-15,46,'#5e8fac'],[4,66,'#7fb0c4'],[21,38,'#4f7f98']]){const c=col(k);b.box(o,-9,9,-2,h,z-7.4,z+7.4,c);for(let y=3.6;y<h;y+=3.6)b.box(o,-9.1,9.1,y,y+.5,z-7.5,z+7.5,shade(c,1.25));b.box(o,-6,6,h,h+4,z-4,z+4,shade(c,.8));}},
  l71hyd(b,o,r){const k=col('#e6d4ac'),t=col('#c8b488');b.box(o,-9,9,11,19,-9,9,k);b.box(o,-9.6,9.6,18.6,19.4,-9.6,9.6,t);for(const x of[-9,9])for(const z of[-9,9]){const p=at(o,x,-2,z);trunk(b,...p,40,2.1,1.6,k);for(const y of[12,20,29])b.box(o,x-2.7,x+2.7,y,y+.8,z-2.7,z+2.7,t);blob(b,...at(o,x,39,z),2,2.8,k,()=>.5);cone(b,o,x,z,.3,41,45,4,t);}for(const s of[1,-1])for(const q of[-6.6,6.6]){b.box(o,q-1.2,q+1.2,-2,11,s*9-.8,s*9+.8,k);b.box(o,s*9-.8,s*9+.8,-2,11,q-1.2,q+1.2,k);}},
  l71baz(b,o,r){const k=col('#d8b888');b.box(o,-2.6,2.6,-2,19,-2.6,2.6,k);b.box(o,-3.2,3.2,19,19.8,-3.2,3.2,shade(k,.85));for(const s of[1,-1]){b.box(o,-1.7,1.7,14,17.4,s*2.62-.06,s*2.62+.06,col('#f6f2e6'));b.box(o,s*2.62-.06,s*2.62+.06,14,17.4,-1.7,1.7,col('#f6f2e6'));b.box(o,-.12,.12,15.6,17,s*2.7-.06,s*2.7+.06,col('#22242a'));b.box(o,s*2.7-.06,s*2.7+.06,15.6,17,-.12,.12,col('#22242a'));}cone(b,o,0,0,4.2,19.8,25,4,col('#a8482e'));}
});
/* w walls, t trim, f floors, k window style, r roof, bal balconies, lm the landmark */
const CT={
  mum:{w:['#c9b48c','#b8a07a','#d8c8a4','#a89c8a','#c4a06c'],t:'#f2e8d2',f:[3,5],k:'arch',r:'tile',bal:1,lm:'l71mum'},
  sub:{w:['#e4e0d6','#c8d2d8','#d8c4b4','#b8c4c8','#e8d8bc'],t:'#8fa0ac',f:[8,18],k:'sq',r:'flat',low:.45},
  pun:{w:['#e2c6a0','#d8a878','#eadfc8','#c98a64','#e8d2b8'],t:'#8a5a34',f:[4,8],k:'sq',r:'flat',bal:1,lm:'wada'},
  del:{w:['#b8664a','#d8c4a0','#c47a58','#e2d4bc','#a85a42'],t:'#f0e2c8',f:[2,4],k:'arch',r:'chh',lm:'l71del'},
  jai:{w:['#d98e72','#e09c80','#cf8266','#e6aa8c','#d88a6a'],t:'#fbede0',f:[2,4],k:'jhar',r:'chh',lm:'l71jai'},
  kol:{w:['#e2c468','#d8b050','#c8886a','#e8d8a8','#d0a058'],t:'#fbf4e0',f:[3,4],k:'shut',r:'para',bal:1,cl:1,lm:'l71kol'},
  blr:{w:['#7fa6bc','#9cb8c6','#6a93ac','#d8dcd8','#88aeb8'],t:'#dde8ec',f:[6,14],k:'glass',r:'flat',lm:'l71blr'},
  che:{w:['#8ec4bc','#f0c8a0','#e8a8a0','#b8d0e4','#f2dc98'],t:'#ffffff',f:[2,4],k:'sq',r:'flat',bal:1,lm:'gopuram'},
  hyd:{w:['#e6dac2','#d8c8aa','#f0e8d8','#c8b490','#dccdb0'],t:'#fffaee',f:[3,6],k:'arch',r:'para',lm:'l71hyd'},
  baz:{w:['#e8c890','#a8c8b8','#e4b0a0','#d8d0b8','#c8b8d8'],t:'#8a6a4a',f:[1,3],k:'sq',r:'tile',lm:'l71baz'}};
/* a building with its face on local x = 0, going back to x = d*dp; W wide. shop 1: shutters, signs and awnings below; 0: the plain back seen from a train */
function bl71(b,g,f,d,W,dp,fl,S,r,shop){const X=(a,e)=>d>0?[a,e]:[-e,-a],sg=-d,T=col(S.t),k=col(pick(S.w,r)),dk=col('#38404a'),fq=(o,y0,y1,z0,z1,c)=>{const x=-d*o,V=(y,z)=>at(f,x,y,z);sg>0?b.quad(V(y0,z1),V(y0,z0),V(y1,z0),V(y1,z1),c):b.quad(V(y0,z0),V(y0,z1),V(y1,z1),V(y1,z0),c);};
  if(S.low&&!shop&&r()<S.low){/* low homes under blue sheets */for(let z=-W/2;z<W/2-1;z+=4.2){const h=2.6+r()*2.4,a=r()*1.4;b.box(f,...X(a,a+6),-1.5,h,z,z+4,col(pick(['#b87858','#8fa49c','#c8a878','#a88878'],r)));b.box(f,...X(a-.6,a+6.4),h,h+.16,z-.2,z+4.3,col(pick(['#2f78c0','#2f78c0','#8e8478','#3a86c8'],r)));pane(g,f,-d*(-a+.03),sg,.9,2,z+1,z+2.3,r()<.7?1:.2);}return;}
  const g0=shop?3.6:0,h=g0+(fl-(shop?1:0))*3.2,gl=S.k==='glass',n=Math.max(2,Math.round(W/(gl?3.4:3))),dz=W/n;b.box(f,...X(0,dp),-2,h,-W/2,W/2,k,shade(k,.8));
  for(let j=shop?1:0;j<fl;j++){const y=shop?g0+(j-1)*3.2:j*3.2;if(gl){fq(.05,y+.7,y+3.05,-W/2+.2,W/2-.2,col(j%2?'#4f7f9a':'#5e90ac'));for(let i=0;i<n;i++)if(r()<.5)pane(g,f,-d*.09,sg,y+.9,y+2.8,-W/2+i*dz+.2,-W/2+(i+1)*dz-.2,.8);continue;}
    b.box(f,...X(-.22,0),y+3.02,y+3.2,-W/2-.15,W/2+.15,T);
    for(let i=0;i<n;i++){const z=-W/2+(i+.5)*dz,q=S.k==='jhar'?.95:.66;if(S.k==='jhar'){b.box(f,...X(-.7,0),y+.6,y+2.5,z-q,z+q,T);b.gable(at2(f,-d*.35,0,z),-.5,.5,y+2.5,.55,-q,q,T,T);}else if(S.k==='arch'){fq(.05,y+.7,y+2.45,z-.9,z+.9,T);fq(.05,y+2.45,y+2.8,z-.5,z+.5,T);}else if(S.k==='shut'){fq(.06,y+.7,y+2.4,z-1.15,z-.68,col('#2f6e4a'));fq(.06,y+.7,y+2.4,z+.68,z+1.15,col('#2f6e4a'));}
      const o=S.k==='jhar'?.74:.09;fq(o,y+.85,y+2.35,z-q*.72,z+q*.72,dk);if(r()<.62)pane(g,f,-d*(o+.03),sg,y+.85,y+2.35,z-q*.72,z+q*.72,1);if(!shop&&r()<.16)b.box(f,...X(-.55,0),y+.5,y+1.1,z+.75,z+1.45,col('#dde2e2'));}
    if(S.bal&&j&&r()<.6){b.box(f,...X(-1.1,0),y-.02,y+.12,-W/2+.4,W/2-.4,shade(k,.85));b.box(f,...X(-1.12,-1.04),y+.95,y+1.05,-W/2+.4,W/2-.4,col(S.cl?'#3a4a44':'#7a5438'));for(let z=-W/2+.4;z<W/2-.3;z+=1.1)b.box(f,...X(-1.12,-1.04),y+.1,y+1,z-.03,z+.03,col(S.cl?'#3a4a44':'#7a5438'));if(!shop)for(let z=-W/2+1;z<W/2-1.4;z+=1.5)if(r()<.6)fq(1.16,y+.1,y+1,z,z+1,col(pick(['#e05a4a','#f2c84a','#4a8ac8','#f4f0e8','#5aa06a'],r)));}}
  if(S.cl&&shop)for(let i=0;i<=n;i++)b.box(f,...X(-1.3,-.95),0,h,-W/2+i*dz-.17,-W/2+i*dz+.17,T);
  if(S.r==='tile'){const z=W/2+.4,A=at(f,-d*.7,h,z),B1=at(f,-d*.7,h,-z),C1=at(f,d*dp/2,h+2.7,-z),D1=at(f,d*dp/2,h+2.7,z),E1=at(f,d*(dp+.6),h,z),F1=at(f,d*(dp+.6),h,-z),R1=col(pick(['#a8482e','#9a4a35','#b0583a'],r));b.up(A,B1,C1,D1,R1);b.up(E1,F1,C1,D1,shade(R1,.9));for(const[p,q,u]of[[A,E1,D1],[B1,F1,C1]]){b.tri(p,q,u,k);b.tri(q,p,u,k);}}
  else{b.box(f,...X(-.25,dp+.2),h,h+.5,-W/2-.2,W/2+.2,T);
    if(S.r==='chh')for(const z of[-W*.38,0,W*.38]){const q=z?.9:1.4,p=at(f,d*1.7,h+.5+q*2,z);for(const a of[-q,q])for(const e of[-q,q])b.box(at2(f,d*1.7,0,z),a-.12,a+.12,h+.5,h+.5+q*1.8,e-.12,e+.12,k);b.box(at2(f,d*1.7,0,z),-q-.25,q+.25,h+.5+q*1.8,h+.7+q*1.8,-q-.25,q+.25,T);blob(b,p[0],p[1]+q*.35,p[2],q*1.05,q*.95,T,()=>.5);}
    else if(S.r==='para'){b.box(f,...X(-.2,.1),h+1.3,h+1.5,-W/2-.2,W/2+.2,T);for(let z=-W/2;z<=W/2;z+=1.2)b.box(f,...X(-.15,.05),h+.5,h+1.3,z-.12,z+.12,T);}
    else{b.box(f,...X(dp*.4,dp*.4+3),h+.5,h+3,-1.6,1.6,shade(k,.9));b.box(f,...X(1.4,2.8),h+.5,h+2,W*.2,W*.2+1.4,col('#1f242a'));}}
  if(shop){for(let z=-W/2+.3;z+2.8<W/2+.2;z+=3.2){pane(g,f,-d*.05,sg,.25,2.5,z,z+2.8,r()<.8?1:.2);fq(.03,.2,2.55,z,z+2.8,col('#4a4238'));b.box(f,...X(-1.1,0),2.72,2.84,z-.1,z+2.9,col(pick(['#2f6f8f','#b5553a','#3f7a4a','#c9a227','#7a4a8a'],r)));b.box(f,...X(-.14,0),2.9,3.55,z,z+2.8,col(S.k==='jhar'?'#fbede0':pick(['#c0392b','#1f5fa8','#f2c230','#1e8449','#e8731f','#f4f2ea','#7a2e6a'],r)));if(S.k==='jhar')fq(.17,3.12,3.34,z+.5,z+2.3,col('#8a3a2a'));}}
  else for(const z of[-W*.36,W*.3])b.box(f,...X(-.16,0),-1,h,z-.08,z+.08,col('#6e6458'));}
/* road vehicles waiting at a level crossing; the road runs along x */
function motor(b,o,r){const u=r(),k=col(pick(['#c0392b','#eceff1','#2e86c1','#7f8c8d','#2e2e33','#d9a520'],r)),w=(x,z,q,t)=>(b.wh=b.wh||[]).push([x,z,q,t]),dk=col('#15181c'),gl=col('#27313d');
  if(u<.34){const y=col('#e9c21d'),g=col('#2c7a3a');b.box(o,-1.25,1.2,.35,1,-.62,.62,g);b.box(o,-1.2,.75,1,1.72,-.6,.6,y);b.box(o,.72,1.05,1.02,1.6,-.5,.5,gl);b.box(o,-1,.5,1.12,1.6,-.62,.62,gl);for(const[x,z]of[[-.8,.5],[-.8,-.5],[1,0]])w(x,z,.24,.5);}
  else if(u<.8){b.box(o,-2,2,.35,.95,-.82,.82,k);b.box(o,-1.35,.95,.95,1.48,-.72,.72,gl,k);for(const x of[-1.3,1.3])for(const z of[-.75,.75])w(x,z,.32,.8);}
  else{b.box(o,-3.4,1.6,.8,2.7,-1.1,1.1,k);b.box(o,1.7,3.2,.6,2.4,-1.05,1.05,col('#d97a1e'));b.box(o,3.2,3.23,1.5,2.2,-.95,.95,gl);for(const x of[-2.5,2.4])for(const z of[-.95,.95])w(x,z,.48,1);}}
const SHIRT=['#d8574a','#3f7fb8','#e0a63a','#5a9a5a','#f0ece2','#8a5aa0','#2f3e52','#d47aa0','#4aa7a0'],SKIN=['#8a5a3a','#a06c48','#6f4730'];
/* v77: rounded body parts. loft: stacked ellipses [x,y,z,rx,rz]; limb: a tapered tube with round ends; ell: an ellipsoid, keep(x,y,z) leaves parts out */
const dir77=(o,x,y,z)=>[x*o.rx-z*o.rz,y,x*o.rz+z*o.rx];
function loft(b,o,R,k,n=10){const N=(i,j)=>{const q=R[Math.max(0,j-1)],t=R[Math.min(R.length-1,j+1)],a=i/n*6.2832,h=Math.hypot(t[1]-q[1],t[2]-q[2])||1,sl=(q[3]-t[3])/h,x=Math.cos(a)/R[j][3],z=Math.sin(a)/R[j][4],l=Math.hypot(x,z);const y=sl,m=Math.hypot(1,y);return dir77(o,x/l/m,y/m,z/l/m);},V=(i,j)=>{const a=i/n*6.2832,q=R[j];return at(o,q[0]+Math.cos(a)*q[3],q[1],q[2]+Math.sin(a)*q[4]);};
  for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++)b.squad(V(i,j),V(i,j+1),V(i+1,j+1),V(i+1,j),N(i,j),N(i,j+1),N(i+1,j+1),N(i+1,j),k);}
function ell(b,o,c,e,k,n=10,m=7,keep){const V=(i,j)=>{const a=i/n*6.2832,t=j/m*Math.PI,q=Math.sin(t);return[Math.cos(a)*q,Math.cos(t),Math.sin(a)*q];},A=v=>at(o,c[0]+v[0]*e[0],c[1]+v[1]*e[1],c[2]+v[2]*e[2]),N=v=>{const x=v[0]/e[0],y=v[1]/e[1],z=v[2]/e[2],l=Math.hypot(x,y,z)||1;return dir77(o,x/l,y/l,z/l);};
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const q=[V(i,j),V(i+1,j),V(i+1,j+1),V(i,j+1)];if(keep&&!keep((q[0][0]+q[2][0])/2*e[0]+c[0],(q[0][1]+q[2][1])/2*e[1]+c[1],(q[0][2]+q[2][2])/2*e[2]+c[2]))continue;b.squad(...q.map(A),...q.map(N),k);}}
function limb(b,o,p,q,r0,r1,k,n=8){const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=Math.hypot(...d)||1,w=d.map(v=>v/l),u=Math.abs(w[1])>.9?[1,0,0]:[0,1,0],cr=(a,c)=>[a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0]],g=cr(w,u),gl=Math.hypot(...g),e=g.map(v=>v/gl),f=cr(w,e),D=i=>{const a=i/n*6.2832,x=Math.cos(a),y=Math.sin(a);return[0,1,2].map(j=>e[j]*x+f[j]*y);},A=(c,v,r)=>at(o,c[0]+v[0]*r,c[1]+v[1]*r,c[2]+v[2]*r);
  for(let i=0;i<n;i++){const a=D(i),c=D(i+1),na=dir77(o,...a),nc=dir77(o,...c);b.squad(A(p,c,r0),A(q,c,r1),A(q,a,r1),A(p,a,r0),nc,nc,na,na,k);}ell(b,o,p,[r0,r0,r0],k,n,5);ell(b,o,q,[r1,r1,r1],k,n,5);}
/* a seated passenger facing -z, hips at the origin on the seat, in parts that take their own colours. Light is baked in, like the coach */
const SIT77={
  top(b){loft(b,ID,[[0,-.02,.0,.165,.125],[0,.1,.005,.158,.122],[0,.24,.02,.155,.115],[0,.38,.035,.178,.118],[0,.47,.042,.188,.108],[0,.53,.045,.15,.09],[0,.565,.045,.085,.07],[0,.59,.04,.058,.056]],[1,1,1],14);
    for(const x of[-1,1]){limb(b,ID,[x*.178,.475,.04],[x*.228,.235,-.035],.06,.049,[1,1,1],10);limb(b,ID,[x*.228,.235,-.035],[x*.19,.19,-.13],.049,.043,[1,1,1],10);}},
  arm(b){limb(b,ID,[0,.55,.042],[0,.665,.022],.051,.047,[.93,.93,.93],10);for(const x of[-1,1]){limb(b,ID,[x*.19,.19,-.13],[x*.1,.15,-.3],.036,.027,[1,1,1],8);ell(b,ID,[x*.082,.148,-.345],[.036,.022,.05],[.97,.95,.94],8,6);}},
  leg(b){for(const x of[-1,1]){limb(b,ID,[x*.082,.055,.0],[x*.098,.045,-.44],.088,.064,[1,1,1],10);limb(b,ID,[x*.098,.045,-.44],[x*.1,-.36,-.42],.062,.043,[.92,.92,.92],10);ell(b,ID,[x*.1,-.41,-.48],[.047,.043,.115],[.22,.2,.2],8,6);}},
  head(b){const k=[1,1,1];ell(b,ID,[0,.105,0],[.077,.108,.094],k,16,12);ell(b,ID,[0,.05,-.024],[.057,.062,.066],k,14,9);ell(b,ID,[0,.088,-.094],[.0125,.022,.017],[1.03,1.02,1.01],8,6);for(const x of[-1,1]){ell(b,ID,[x*.078,.098,.006],[.01,.026,.017],[.93,.9,.9],8,6);ell(b,ID,[x*.029,.111,-.0835],[.0125,.0065,.006],[1.7,1.9,2.2],8,5);ell(b,ID,[x*.029,.111,-.088],[.0052,.006,.0035],[.1,.08,.08],8,5);ell(b,ID,[x*.03,.13,-.086],[.019,.0036,.006],[.2,.15,.13],8,4);}ell(b,ID,[0,.044,-.085],[.021,.0065,.007],[.86,.58,.56],10,5);},
  hair(b){ell(b,ID,[0,.118,.01],[.085,.112,.1],[1,1,1],18,14,(x,y,z)=>z<-.035?y>.168:z<.02?y>.125:y>.045);},
  long(b){ell(b,ID,[0,.118,.01],[.087,.113,.102],[1,1,1],18,14,(x,y,z)=>z<-.035?y>.165:z<.01?y>.09:y>.0);loft(b,ID,[[0,-.13,.1,.05,.022],[0,-.06,.098,.066,.034],[0,.04,.075,.078,.042],[0,.1,.05,.08,.05]],[.95,.95,.95],12);}};
const bake77=f=>b=>{f(b);for(let i=0;i<b.n.length;i+=3){const q=.76+.24*b.n[i+1]-.07*b.n[i+2]+.05*Math.abs(b.n[i]);for(let j=0;j<3;j++)b.c[i+j]*=q;}};
function person(b,o,r){const h=.92+r()*.14,lg=col(pick(['#2b3240','#3d3a36','#4a5568','#6a3a4a'],r)),sh=col(pick(SHIRT,r)),sk=shade(col(pick(SKIN,r)),1.15),Y=v=>v*h;for(const x of[-.085,.085])loft(b,o,[[x,0,-.02,.05,.1],[x,Y(.06),0,.05,.06],[x,Y(.45),0,.062,.068],[x,Y(.84),0,.085,.1]],lg,6);
  loft(b,o,[[0,Y(.8),0,.165,.115],[0,Y(1.05),0,.15,.11],[0,Y(1.3),0,.2,.115],[0,Y(1.41),0,.15,.09],[0,Y(1.45),0,.05,.05]],sh,8);for(const x of[-1,1])loft(b,o,[[x*.235,Y(.78),-.03,.03,.035],[x*.235,Y(1.1),0,.042,.045],[x*.2,Y(1.38),0,.05,.055]],sh,5);
  ell(b,o,[0,Y(1.56),0],[.085,.115,.1],sk,8,6);ell(b,o,[0,Y(1.585),.015],[.093,.11,.105],col('#1c1816'),8,6,(x,y,z)=>z<-.02?y>Y(1.63):y>Y(1.54));
  if(r()<.4)b.box(o,.3,.62,0,.6,-.16,.16,col(pick(['#2f4a6a','#7a3434','#333333'],r)));}

/* ---------- textures drawn in code ---------- */
function canvasTex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t;}
const ballastTex=()=>{const t=canvasTex(256,256,x=>{const r=rng(7);x.fillStyle='#8c857c';x.fillRect(0,0,256,256);
  for(let i=0;i<5200;i++){const v=90+r()*95|0;x.fillStyle=`rgb(${v+8},${v+3},${v-4})`;x.fillRect(r()*256,r()*256,2+r()*3,2+r()*3);}
  for(let i=0;i<4;i++){const y=i*64+18;x.fillStyle='rgba(30,26,22,.35)';x.fillRect(38,y-2,180,32);x.fillStyle='#bdb8ae';x.fillRect(40,y,176,26);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(40,y,176,4);x.fillStyle='#4c463f';for(const u of[74,170])x.fillRect(u-2,y+6,14,13);}});
  t.wrapS=t.wrapT=RepeatWrapping;return t;};
const plateTex=(a,b)=>canvasTex(768,128,x=>{x.fillStyle='#d8d0be';x.fillRect(0,0,768,128);x.strokeStyle='#4a4438';x.lineWidth=6;x.strokeRect(8,8,752,112);x.fillStyle='#2b2720';x.textAlign='center';x.textBaseline='middle';fitText(x,a.toUpperCase(),384,50,710,58);fitText(x,b,384,98,600,32);});
const signTex=(en,mr)=>canvasTex(512,160,x=>{x.fillStyle='#f7c81e';x.fillRect(0,0,512,160);x.strokeStyle='#15130c';x.lineWidth=7;x.strokeRect(9,9,494,142);x.fillStyle='#15130c';x.textAlign='center';x.textBaseline='middle';
  const fit=(s,y,z)=>{do{x.font=`700 ${z}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`;z-=2;}while(x.measureText(s).width>464&&z>16);x.fillText(s,256,y);};
  if(mr&&mr!==en){fit(mr,52,52);fit(en.toUpperCase(),112,44);}else fit(en.toUpperCase(),82,56);});
/* what shiny paint and glass reflect: sky above, bright horizon, earth below */
const envTex=()=>{const t=canvasTex(64,64,x=>{const g=x.createLinearGradient(0,0,0,64);for(const[f,c]of[[0,'#4d86c9'],[.38,'#a9cbe8'],[.49,'#f4f8fb'],[.52,'#b9b49a'],[.62,'#77745c'],[1,'#3d3c34']])g.addColorStop(f,c);x.fillStyle=g;x.fillRect(0,0,64,64);});t.mapping=EquirectangularReflectionMapping;return t;};
const FONT='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif';
const fitText=(x,s,cx,y,w,z)=>{do{x.font=`700 ${z}px ${FONT}`;z-=2;}while(x.measureText(s).width>w&&z>12);x.fillText(s,cx,y);};
const ledTex=(en,mr)=>canvasTex(448,128,x=>{x.fillStyle='#0a0c0f';x.fillRect(0,0,448,128);x.fillStyle='#ffab2e';x.textAlign='center';x.textBaseline='middle';if(mr&&mr!==en){fitText(x,mr,224,40,420,52);fitText(x,en.toUpperCase(),224,94,420,46);}else fitText(x,en.toUpperCase(),224,66,420,60);});
const nameTex=(c,t)=>canvasTex(1024,64,x=>{x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';x.font=`700 46px ${FONT}`;x.fillText(t||'वंदे भारत   VANDE BHARAT',512,34,1000);});
const glowTex=()=>canvasTex(64,64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);});

/* ---------- v64: roads and road vehicles ----------
   Same space as the railway, with y = 0 on the road surface and x = 0 in the middle of our lane. India drives on the left: the other direction is on the right.
   RT64 follows RG41 of the 2D view: n lanes each way, m width of the median (0: a painted line), w lane width, l shoulder, c and sh their colours */
const RT64={kaccha:{n:1,m:0,w:3,l:.4,c:'#a9825a',sh:'#a07a50'},single:{n:1,m:0,w:3,l:.6,c:'#4b4a4a',sh:'#a88b62',ln:1},semi:{n:1,m:0,w:3,l:.8,c:'#55504a',sh:'#a88b62'},pukka:{n:1,m:0,w:3.2,l:1.2,c:'#46464b',sh:'#b39a72',pole:1,ln:1},
  state:{n:1,m:0,w:3.5,l:1.5,c:'#404046',sh:'#a08c68',pole:1,ln:2},nh2:{n:1,m:0,w:3.6,l:1.9,c:'#3d3d43',sh:'#4a4a50',pole:1,ln:2},ghat:{n:1,m:0,w:3.6,l:.9,c:'#3d3d43',sh:'#6a6a6c',ln:3},city:{n:2,m:1,w:3.3,l:.35,c:'#3c3c42',sh:'#3c3c42',lamp:34,ln:2},
  nh4:{n:2,m:4.4,w:3.6,l:2.1,c:'#3b3b41',sh:'#47474d',ln:2},nh6:{n:3,m:4.4,w:3.6,l:2.3,c:'#38383e',sh:'#45454b',lamp:60,ln:2},nh8:{n:4,m:2.4,w:3.6,l:2.4,c:'#38383e',sh:'#45454b',lamp:50,rail:1,ln:2},acx:{n:3,m:5,w:3.6,l:2.9,c:'#9c9b93',sh:'#89887f',rail:1,ln:2}};
const XSR=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-56,-42,-31,-23,-17,-12,-8,-4.4,7,11,15,20,26,32,40,52,68,90,118,150,195,250,322,392,475,580,710,900];
/* a quad that faces away from point o */
const oq=(b,a,c,d,e,k,o)=>{const ux=c[0]-a[0],uy=c[1]-a[1],uz=c[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2],wx=e[0]-a[0],wy=e[1]-a[1],wz=e[2]-a[2];
  const n=Math.hypot(ux,uy,uz)<1e-6?[vy*wz-vz*wy,vz*wx-vx*wz,vx*wy-vy*wx]:[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];if(n[0]*(a[0]+d[0]-2*o[0])+n[1]*(a[1]+d[1]-2*o[1])+n[2]*(a[2]+d[2]-2*o[2])<0)b.quad(e,d,c,a,k);else b.quad(a,c,d,e,k);};
/* textured quads: corners bottom-left, bottom-right, top-right, top-left as seen from outside; uv box [u0,v0,u1,v1] */
class TQ{constructor(){this.p=[];this.n=[];this.u=[];}
  add(a,b,c,d,[u0,v0,u1,v1]){const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=Math.hypot(x,y,z)||1,P=[a,b,c,d],U=[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];for(const i of[0,1,2,0,2,3]){this.p.push(...P[i]);this.n.push(x/l,y/l,z/l);this.u.push(...U[i]);}}
  get empty(){return !this.p.length;}
  geo(){const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(this.p,3));g.setAttribute('normal',new Float32BufferAttribute(this.n,3));g.setAttribute('uv',new Float32BufferAttribute(this.u,2));return g;}}
/* tyre, rim and hub round the axle; radius .5 */
function tyre(n,w=.27){const b=new B(),t=col('#17181b'),rm=col('#b8bec6'),dk=col('#50565e');cylX(b,-w/2,w/2,0,0,.5,n,t,col('#1d1f23'));for(const g of[1,-1]){const X=(a,c)=>g>0?[a,c]:[-c,-a];cylX(b,...X(w/2,w/2+.012),0,0,.31,n,rm,rm);cylX(b,...X(w/2+.012,w/2+.02),0,0,.2,n,dk,dk);cylX(b,...X(w/2+.02,w/2+.06),0,0,.1,8,rm,rm);
    for(let i=0;i<8;i++){const a=i/8*6.2832;b.box(ID,...X(w/2+.02,w/2+.04),Math.sin(a)*.15-.02,Math.sin(a)*.15+.02,Math.cos(a)*.15-.02,Math.cos(a)*.15+.02,rm);}}return b;}
/* every vehicle. L, W half width, H, y0 underside, r wheel radius, ax axles (m behind the front), nose: depth, rake and rounding of the front, w windows [from, to] (m behind the front), wy their height,
   dr doors on the left, ey the driver's eye, fl the floor */
const V64={
  ord:{L:11.2,W:1.25,H:3.1,y0:.46,r:.5,ax:[2.75,8.35],dual:[0,1],nose:[.5,.22,.35],wy:[1.5,2.4],w:[2.05,10.7],n:8,bars:1,dr:[[.72,1.72]],ey:2.25,carrier:1,fl:1.0},
  ac:{L:12,W:1.3,H:3.55,y0:.4,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.75,2.85],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.45,fl:1.1},
  ace:{L:12,W:1.3,H:3.4,y0:.38,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.65,2.75],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1.0,pod:'#e3e7ea'},
  slp:{L:12.4,W:1.3,H:3.75,y0:.4,r:.5,ax:[2.9,8.7,10],dual:[0,1,0],nose:[.95,.42,.4],wy:[1.5,2.15],wy2:[2.55,3.2],w:[2.2,12],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1.1},
  gt:{L:14.4,W:1.3,H:3.95,y0:.38,r:.52,ax:[3,10.3,11.65],dual:[0,1,0],nose:[1.5,.62,.42],wy:[1.55,2.25],wy2:[2.65,3.35],w:[2.6,13.9],n:9,strip:1,dr:[[1.5,2.4]],ey:2.4,fl:1.1},
  city:{L:11.8,W:1.28,H:3.1,y0:.3,r:.48,ax:[3,8.9],dual:[0,1],nose:[.42,.2,.3],wy:[1.2,2.35],w:[2,11.3],n:8,strip:1,dr:[[.6,1.75],[5.1,6.35]],ey:2.0,fl:.55,tanks:1},
  ecity:{L:12,W:1.28,H:3.05,y0:.28,r:.48,ax:[3.05,9],dual:[0,1],nose:[.45,.22,.3],wy:[1.15,2.35],w:[2,11.5],n:8,strip:1,dr:[[.6,1.8],[5.2,6.5]],ey:2.0,fl:.5,pod:'#e9edef'},
  tt:{L:6.6,W:.98,H:2.7,y0:.34,r:.37,ax:[1.15,4.85],dual:[0,1],nose:[1.35,.86,.22],wy:[1.35,2.05],w:[2.7,6.3],n:4,strip:1,dr:[[1.75,2.6]],ey:1.75,fl:.6,rack:1,van:1},
  tmp:{L:5.3,W:.86,H:2.15,y0:.3,r:.33,ax:[.95,4.1],dual:[0,0],nose:[.75,.72,.2],wy:[1.15,1.75],w:[1.55,5],n:3,dr:[[1.75,2.6]],ey:1.55,fl:.5,van:1,st:1},
  tvan:{L:6,W:.94,H:2.5,y0:.34,r:.36,ax:[1.1,4.5],dual:[0,1],nose:[1.15,.84,.22],wy:[1.3,1.95],w:[2.1,5.7],n:3,dr:[[1.95,2.8]],ey:1.7,fl:.6,rack:1,bull:1,van:1,st:1},
  evan:{L:6,W:.95,H:2.4,y0:.26,r:.35,ax:[1.15,4.6],dual:[0,0],nose:[1.15,.84,.22],wy:[1.2,1.9],w:[2.1,5.7],n:3,strip:1,dr:[[1.95,2.85]],ey:1.65,fl:.5,batt:1,van:1,st:1},
  mb:{L:7.4,W:1.05,H:2.85,y0:.4,r:.4,ax:[1.35,5.5],dual:[0,1],nose:[.8,.5,.28],wy:[1.35,2.2],w:[1.7,7.1],n:5,bars:1,dr:[[1.95,2.85]],ey:1.95,fl:.8,st:1},
  midi:{L:8.9,W:1.15,H:3,y0:.4,r:.44,ax:[1.6,6.5],dual:[0,1],nose:[.75,.42,.32],wy:[1.4,2.35],w:[1.9,8.6],n:6,strip:1,dr:[[2.4,3.3]],ey:2.05,fl:.8,st:1},
  tbus:{L:11,W:1.25,H:3.4,y0:.42,r:.48,ax:[2.5,8,9.2],dual:[0,1,0],nose:[.75,.34,.38],wy:[1.6,2.55],w:[2.9,10.7],n:7,bars:1,dr:[[.8,1.7]],ey:2.3,fl:1.0,rack:1,bull:1,st:1},
  truck:{L:9.2,W:1.22,H:2.95,y0:.62,r:.52,ax:[1.35,6.5,7.85],dual:[0,1,1],cab:2.1,nose:[.35,.12,.25],wy:[1.75,2.5],ey:2.35,fl:1.2,truck:1},
  cont:{L:16.2,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:12.2,tx:[8.4,9.75,11.1],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1},
  tanker:{L:14.8,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:10.8,tx:[8.2,9.5],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1}};
const ORG64='महाराष्ट्र राज्य मार्ग परिवहन महामंडळ';
const lm=h=>{const c=col(h).map(v=>Math.pow(v,1/2.2));return c[0]*.3+c[1]*.59+c[2]*.11;},dim=(h,f)=>'#'+new Color(h).multiplyScalar(f).getHexString();
/* the paintwork of one side. X (m from the front) and Y (m above the road) in pixels; T writes a line that reads the right way on both sides */
function paint64(x,K,S,X,Y,T){const cl=S.cl,L=K.L,H=K.H,y0=K.y0,k=S.kind,h=H-y0,F=f=>H-f*h,R=(a,b,y,e,c)=>{x.fillStyle=c;const p=X(a),q=X(b);x.fillRect(Math.min(p,q),Y(e),Math.abs(q-p),Y(y)-Y(e));};
  const sw=(a,b,c1,c2,e,d1,d2,c)=>{const G=f=>X(L*(1-f)),V=f=>Y(F(f));x.fillStyle=c;x.beginPath();x.moveTo(G(0),V(a));x.bezierCurveTo(G(c1[0]),V(c1[1]),G(c2[0]),V(c2[1]),G(e[0]),V(e[1]));x.bezierCurveTo(G(d1[0]),V(d1[1]),G(d2[0]),V(d2[1]),G(0),V(b));x.closePath();x.fill();};
  const u=K.wy[0],ink=lm(cl[0])>.5?'#1b2540':'#ffffff';
  if(k==='ord'){R(0,L,y0,H,cl[1]);R(0,L,y0,u-.06,cl[0]);R(0,L,y0+.52,y0+.6,cl[2]||'#f2c22e');R(0,L,y0,y0+.07,'#22262c');R(0,L,2.46,2.5,cl[0]);T(ORG64,L*.55,2.66,.24,L*.72,cl[0]);T((S.lb?S.lb+'   ':'')+S.o+' – '+S.d,L*.6,1.24,.26,L*.5,'#fff6e0');}
  else if(k==='ac'||k==='ace'){R(0,L,y0,H,cl[0]);sw(.5,1.04,[.13,.5],[.2,.52],[.6,1.04],[.4,1.04],[.2,1.04],cl[1]);sw(.6,.74,[.2,.56],[.4,.84],[.82,.95],[.5,.8],[.3,.86],cl[2]);R(0,L*.88,y0,y0+.09,'#edbe2e');T(S.lb,L*.42,1.2,.46,L*.34,cl[1]);if(k==='ace')T('ELECTRIC',L*.82,.95,.22,2,'#ffffff');}
  else if(k==='slp'||k==='gt'){R(0,L,y0,H,cl[0]);sw(.02,.36,[.04,.42],[.1,.6],[.5,1],[.36,.8],[.06,.72],cl[1]);if(cl[2]){R(L*.1,L*.68,y0+.22,y0+.28,cl[2]);sw(.8,.9,[.1,.9],[.2,.95],[.4,1.04],[.2,1.04],[.1,1.04],cl[2]);}T(S.lb,L*.42,1.12,.42,L*.34,ink);}
  else if(k==='ecity'){R(0,L,y0,H,cl[0]);R(0,L,H-.16,H,cl[1]);sw(.62,1.04,[.1,.6],[.22,.62],[.42,1.04],[.3,1.04],[.1,1.04],cl[1]);sw(.56,.66,[.12,.5],[.25,.58],[.5,1.04],[.36,.8],[.14,.66],cl[2]);R(0,L*.4,y0,y0+.22,cl[2]);T(S.lb,L*.34,.86,.32,2,'#15304e');T('ELECTRIC',L*.64,.86,.22,1.3,cl[2]);}
  else if(k==='city'){const wht=lm(cl[0])>.75;R(0,L,y0,H,cl[0]);if(wht)sw(.64,1.04,[.3,.64],[.6,.78],[1,.74],[.9,1.04],[.2,1.04],cl[1]);else{R(0,L,y0,y0+.5,dim(cl[0],.72));R(0,L,y0+.62,y0+.72,cl[1]);}R(0,L,y0+.46,y0+.5,cl[2]||'#f2c230');T(S.lb,L*.36,.55,.28,2,wht?cl[1]:'#fff3d8');T('CNG',L*.64,.55,.24,1,'#f2c230');}
  else if(k==='tt'){R(0,L,y0,H,cl[0]);sw(.52,.98,[.2,.5],[.45,.6],[.9,.86],[.6,.9],[.3,1],cl[1]);T(S.lb,L*.52,1.0,.24,2,ink);}
  else{R(0,L,y0,H,cl[0]);const t=y0+(u-y0)*.62,lo=cl[2]||cl[1];R(0,L,y0,t,lo);R(0,L,t,t+.1,cl[1]);R(0,L,H-.12,H,cl[1]);if(k==='evan')sw(.6,1.04,[.2,.55],[.4,.7],[.7,1.04],[.5,1.04],[.2,1.04],'#3fae6a');
    T(S.lb,L*.56,y0+(t-y0)*.55,Math.min(.32,(t-y0)*.55),K.ax[1]-K.ax[0]-1.2,lm(lo)>.6?'#1b2540':'#ffffff');}
  R(0,L,y0,y0+.06,'#1c2026');for(const a of K.ax){x.fillStyle='#0c0e11';x.beginPath();x.arc(X(a),Y(K.r),Math.abs(Y(0)-Y(K.r+.12)),0,7);x.fill();}}
/* one canvas for the whole vehicle: right side on top, left side below it, then a row of signs [text, colour, background, width : height] */
const side64=(K,S,big)=>{const W=big?2048:1024,h=W/4,t=canvasTex(W,W*.625,x=>{x.textAlign='center';x.textBaseline='middle';
    if(!K.truck)[1,-1].forEach((sg,j)=>{x.save();x.beginPath();x.rect(0,j*h,W,h);x.clip();const m=W/K.L,q=h/(K.H-K.y0),X=a=>sg>0?W-a*m:a*m,Y=y=>j*h+(K.H-y)*q,T=(s,a,y,z,w,c)=>{if(!s)return;x.save();x.translate(X(a),Y(y));x.scale(m/q,1);x.fillStyle=c;let f=z*q*1.1;do{x.font=`800 ${f}px ${FONT}`;f-=2;}while(x.measureText(s).width*(m/q)>w*m&&f>8);x.fillText(s,0,0);x.restore();};
      paint64(x,K,S,X,Y,T);x.restore();});
    const y=h*2,H=W*.125,w=W/4;(S.signs||[]).forEach(([s,c,bg,as=2],i)=>{if(bg){x.fillStyle=bg;x.fillRect(i*w,y,w,H);}x.save();x.translate((i+.5)*w,y+H/2);x.scale(2/as,1);x.fillStyle=c;let f=H*.68;do{x.font=`800 ${f}px ${FONT}`;f-=2;}while(x.measureText(s).width>w*.92*as/2&&f>8);x.fillText(s,0,0);x.restore();});});
  t.anisotropy=4;return t;};
const sgn=i=>[i/4+.002,.002,(i+1)/4-.002,.198];
/* body shell: painted sides (textured), roof and rounded ends in plain colours, windscreen and rear window in glass; centred on z = 0, front at -L/2 */
function shell64(K,o,L,kFront,kRoof,kRear,sides){const{W,H,y0,wy}=K,[D,rk,rr]=K.nose,yr=H-.3,wb=K.van?wy[0]-.12:K.truck?wy[0]:wy[0]-.25,wt=Math.min(yr-.02,K.truck?wy[1]+.05:Math.max(wy[1],K.wy2?K.wy2[0]:0)+.12),
    HP=[[W,y0],[W,Math.min(y0+.35,wb-.1)],[W,wb],[W,wt],[W,yr],[W-.04,yr+.14],[W-.15,H-.06],[W-.42,H],[0,H+.03]],n=HP.length,CT=[0,(y0+H)/2,0],zf=-L/2;
  const end=(sg,t)=>{const d=sg<0?D:.22,r=sg<0?rr:.14,a=t*Math.PI/2,ins=r*(1-Math.cos(a)),dz=d*Math.sin(a),k2=sg<0?rk:.06;return HP.map(([x,y])=>{const u=smooth(wb-.05,H,y);return[x*(W-ins)/W,y>yr?y-ins*.55:y<y0+.1?y+ins*.15:y,sg*(L/2-d+dz*(1-k2*u))];});};
  const mir=p=>[-p[0],p[1],p[2]],TS=[0,.4,.7,.88,1],cAt=(y,sg)=>(sg<0?kFront:kRear)(y);
  for(const sg of[-1,1]){let A=end(sg,0);for(let i=1;i<TS.length;i++){const E=end(sg,TS[i]);for(let j=0;j<n-1;j++){const ym=(HP[j][1]+HP[j+1][1])/2,gl=j===2&&i>(sg<0?1:3)&&!(sg>0&&K.truck),k=gl?o.gk:j>=5?kRoof:cAt(ym,sg),b=gl?o.gls:o.body;
        oq(b,A[j],E[j],E[j+1],A[j+1],k,CT);oq(b,mir(A[j]),mir(E[j]),mir(E[j+1]),mir(A[j+1]),k,CT);}A=E;}
    for(let j=0;j<n-1;j++){const ym=(HP[j][1]+HP[j+1][1])/2,gl=j===2&&!(sg>0&&K.truck);oq(gl?o.gls:o.body,A[j],A[j+1],mir(A[j+1]),mir(A[j]),gl?o.gk:j>=5?kRoof:cAt(ym,sg),[0,A[j][1],0]);}}
  o.front=y=>zf+D*rk*smooth(wb-.05,H,y);
  const R0=end(-1,0),R1=end(1,0);for(let j=sides?4:0;j<n-1;j++){const k=j>=5?kRoof:kFront((HP[j][1]+HP[j+1][1])/2);oq(o.body,R0[j],R1[j],R1[j+1],R0[j+1],k,CT);oq(o.body,mir(R0[j]),mir(R1[j]),mir(R1[j+1]),mir(R0[j+1]),k,CT);}oq(o.body,R0[0],R1[0],mir(R1[0]),mir(R0[0]),col('#15181c'),CT);
  if(sides){const za=zf+D,ze=L/2-.22,vy=y=>1-.4*(H-y)/(H-y0),u=z=>(z-zf)/L;o.tx.add([W,y0,ze],[W,y0,za],[W,yr,za],[W,yr,ze],[1-u(ze),.6,1-u(za),vy(yr)]);o.tx.add([-W,y0,za],[-W,y0,ze],[-W,yr,ze],[-W,yr,za],[u(za),.2,u(ze),vy(yr)-.4]);}}
const parts64=()=>({body:new B(),det:new B(),gls:new B(),glow:new B(),lamp:new B(),tail:new B(),amb:new B(),tx:new TQ(),gk:col('#1d2833')});
/* a flat panel on one side: from a to e (m along z), y to z, x out */
const pan64=(b,s,x,a,e,y,z,c)=>{const A=[s*x,y,a],E=[s*x,y,e],F=[s*x,z,e],G=[s*x,z,a];s>0?b.quad(E,A,G,F,c):b.quad(A,E,F,G,c);};
/* lamps, bumper, mirrors and wipers at the front; lamps and bumper at the rear */
function trim64(o,K,L,fk){const{W,H,y0}=K,d=o.det,dk=col('#1a1d22'),ch=col('#b9c0c8'),zf=-L/2,f=o.front,ly=K.truck?y0+.42:y0+.36,v=K.van;
  d.box(ID,-W+.1,W-.1,y0-.12,y0+.2,zf-.09,zf+.25,fk||col('#2a2e34'));for(const s of[1,-1]){const X=(a,b)=>s>0?[a,b]:[-b,-a];d.box(ID,...X(W-.56,W-.2),ly-.02,ly+.2,f(ly)-.03,f(ly)+.2,ch);o.lamp.box(ID,...X(W-.53,W-.35),ly+.02,ly+.17,f(ly)-.045,f(ly)-.02,[1,1,1]);o.amb.box(ID,...X(W-.32,W-.23),ly+.02,ly+.17,f(ly)-.045,f(ly)-.02,[1,1,1]);
    const my=K.truck?K.wy[1]+.1:v?K.wy[0]+.1:H-.45;d.box(ID,...X(W-.08,W+.28),my,my+.04,zf+.12,zf+.17,dk);d.box(ID,...X(W+.14,W+.32),my-(v?.02:.42),my+(v?.2:.03),zf+.1,zf+.2,dk);}
  d.box(ID,-.42,.42,ly+.02,ly+.17,f(ly)-.02,f(ly)+.1,dk);for(let i=0;i<3;i++)d.box(ID,-.4,.4,ly+.04+i*.045,ly+.055+i*.045,f(ly)-.03,f(ly),ch);d.box(ID,-.26,.26,y0-.02,y0+.1,zf-.105,zf-.08,col('#f2c230'));
  const wb=v?K.wy[0]-.12:K.truck?K.wy[0]:K.wy[0]-.25;for(const x of[-.5,.3]){const a=f(wb)-.02,e=f(wb+.55)-.02;d.quad([x,wb+.02,a],[x-.03,wb+.02,a],[x+.3,wb+.55,e],[x+.33,wb+.55,e],dk);}}
function rear64(o,K,zr,y,w=K.W){for(const s of[1,-1]){const X=(a,b)=>s>0?[a,b]:[-b,-a];o.det.box(ID,...X(w-.32,w-.06),y,y+.46,zr-.04,zr+.03,col('#2a1416'));o.tail.box(ID,...X(w-.3,w-.08),y+.2,y+.43,zr+.03,zr+.045,[1,1,1]);o.amb.box(ID,...X(w-.3,w-.08),y+.03,y+.17,zr+.03,zr+.045,[1,1,1]);}
  o.det.box(ID,-w+.05,w-.05,K.y0-.12,K.y0+.14,zr-.2,zr+.06,col('#2a2e34'));}
/* buses, coaches and vans */
function bus64(K,S){const o=parts64(),{L,W,H,y0,wy}=K,k=S.kind,cl=S.cl,zf=-L/2,dk=col('#12161b'),gl=col('#263544'),c0=col(cl[0]),r=rng(91+L*10|0),d=o.det,u=wy[0];
  const cream=col(cl[1]||cl[0]),low=col(cl[2]||cl[1]||cl[0]),kF=k==='ord'?y=>y<u-.3?c0:cream:K.st?y=>y<u-.35?low:c0:()=>c0,kR=k==='ord'?cream:k==='ecity'?cream:shade(c0,lm(cl[0])>.6?.97:1.12);
  shell64(K,o,L,kF,kR,kF,true);trim64(o,K,L);
  /* windows: a dark band or single frames, glass, people, light at night */
  const bands=[wy].concat(K.wy2?[K.wy2]:[]),pw=(K.w[1]-K.w[0])/K.n,slp=!!K.wy2,ac=S.ac||slp;
  for(const s of[1,-1])for(const[ya,yb]of bands){const q=(b,x,a,e,y,z,c)=>pan64(b,s,x,zf+a,zf+e,y,z,c),hit=(a,e)=>s<0&&K.dr.find(p=>e>p[0]-.02&&a<p[1]+.02);
    const one=(a,e)=>{if(!K.strip)q(d,W+.006,a-.04,e+.04,ya-.05,yb+.05,dk);q(o.gls,W+.012,a,e,ya,yb,shade(gl,.85+r()*.4));q(o.glow,W+.024,a,e,ya,yb,shade([1,.82,.52],.45+r()*.45));
      if(!slp&&r()<.8){const m=lerp(a,e,.35+r()*.3),sk=shade(col(pick(SKIN,r)),.62),sh=shade(col(pick(SHIRT,r)),.5),hy=ya+(yb-ya)*.42;q(d,W+.016,m-.2,m+.2,ya,hy-.02,sh);q(d,W+.016,m-.1,m+.1,hy,hy+.25,sk);q(d,W+.018,m-.11,m+.11,hy+.17,hy+.27,shade(dk,1.3));}
      if(ac){const ck=shade(col(slp?'#8a5a3a':k==='ac'?'#3d5f94':'#4a6a5a'),.7);q(d,W+.02,a,a+(e-a)*.16,ya,yb,ck);q(d,W+.02,e-(e-a)*.16,e,ya,yb,ck);}
      if(K.bars){q(d,W+.02,(a+e)/2-.02,(a+e)/2+.02,ya,yb,col('#b9c0c8'));for(const y of[.22,.4])q(d,W+.02,a,e,ya+(yb-ya)*y,ya+(yb-ya)*y+.025,col('#b9c0c8'));}};
    if(K.strip)for(const[a,e]of s>0?[[K.nose[0],K.w[1]]]:[[K.nose[0],K.dr[0][0]]].concat(K.dr.map((p,i)=>[p[1],K.dr[i+1]?K.dr[i+1][0]:K.w[1]])))if(e-a>.05)q(d,W+.006,a,e,ya-.07,yb+.07,dk);
    for(let i=0;i<K.n;i++){const a=K.w[0]+i*pw+.05,e=K.w[0]+(i+1)*pw-.05,p=hit(a,e);if(!p)one(a,e);else if(p[0]-a>.35)one(a,p[0]-.06);else if(e-p[1]>.35)one(p[1]+.06,e);}
    const a=K.nose[0]*.8,e=(s<0?K.dr[0][0]:K.w[0])-.08;if(e-a>.4&&ya===u){q(d,W+.01,a,e,ya-.05,yb+.05,dk);q(o.gls,W+.016,a+.05,e-.05,ya,yb,gl);}}
  /* doors on the left: a dark opening with steps and light, and the leaf in front of it */
  const yb=Math.min(wy[1]+.16,H-.34);o.doors=[];for(const[a,e]of K.dr){const z0=zf+a,z1=zf+e,Q=(b,x,p,q,y,z,c)=>pan64(b,-1,x,p,q,y,z,c),w=e-a,n=Math.max(1,Math.round((K.fl-y0)/.28));
    Q(d,W+.026,z0-.05,z1+.05,y0-.02,yb+.05,col('#31363d'));Q(d,W+.029,z0,z1,y0,yb,col('#0b0d10'));for(let i=0;i<n;i++)Q(d,W+.031,z0,z1,y0+i*(K.fl-y0)/n+.2,y0+i*(K.fl-y0)/n+.25,col('#9aa1a9'));Q(o.glow,W+.033,z0,z1,y0,yb,[.5,.42,.28]);
    const lf=(len,sg)=>{const b=new B(),kd=k==='ord'||K.van?(K.st?low:c0):dk,ky=K.van||K.bars?u:.75,V=(y,z,x0,x1,p,q,c)=>b.box(ID,x0,x1,y,z,sg>0?p:-q,sg>0?q:-p,c);V(y0+.02,yb,-.025,.025,0,len,kd);V(ky+.05,yb-.1,-.035,-.025,.09,len-.09,gl);V(y0+.14,Math.max(y0+.3,ky-.12),-.035,-.025,.09,len-.09,K.van||K.bars?shade(kd,.85):gl);V(ky-.02,ky+.4,-.07,-.035,len-.12,len-.09,col('#f2c230'));return b;};
    if(w>1.05)o.doors.push([z0,lf(w/2-.01,1),1],[z1,lf(w/2-.01,-1),-1]);else o.doors.push([z0,lf(w,1),1]);}
  o.gate=K.dr.map(([a,e])=>zf+(a+e)/2);
  /* roof */
  const bx=(x,y,a,e,c)=>d.box(ID,-x,x,H-.02,H+y,zf+a,zf+e,c),st=col('#8b929b');
  if(K.carrier||K.rack){const a=L*(K.carrier?.42:K.van?.4:.24),e=L-.35,w=W-.14,h=K.carrier?.32:.26,kk=K.carrier?st:dk;for(const y of[.1,h]){for(const s of[1,-1])d.box(ID,s*w-.02,s*w+.02,H+y-.04,H+y,zf+a,zf+e,kk);for(const z of[a,e])d.box(ID,-w,w,H+y-.04,H+y,zf+z-.02,zf+z+.02,kk);}
    for(let z=a;z<=e+.01;z+=(e-a)/6){for(const s of[1,-1])d.box(ID,s*w-.02,s*w+.02,H-.08,H+h,zf+z-.02,zf+z+.02,kk);d.box(ID,-w,w,H+.06,H+.1,zf+z-.03,zf+z+.03,kk);}
    const lg=['#7a3434','#2f4a6a','#4c6b3c','#8a6a2f','#3d3a36','#a0522d'];for(let z=a+.2;z<e-.7;){const l=.5+r()*.5;if(r()<(K.carrier?.45:.8)){const x=-w+.12+r()*.5;d.box(ID,x,Math.min(w-.08,x+.6+r()*.6),H+.1,H+.32+r()*.34,zf+z,Math.min(zf+e-.05,zf+z+l),col(pick(lg,r)));}z+=l+.08;}
    const zl=L/2+.05;for(const x of[.35,.75])d.box(ID,x-.02,x+.02,y0+.6,H+.1,zl-.02,zl+.03,kk);for(let y=y0+.75;y<H;y+=.32)d.box(ID,.35,.75,y,y+.035,zl-.01,zl+.03,kk);}
  if(K.tanks){for(const x of[-.75,-.25,.25,.75])d.box(ID,x-.2,x+.2,H,H+.32,-2.4,2,shade(col('#d3d8dd'),x>0?1:.95));d.box(ID,-1,1,H-.02,H+.12,-2.6,2.2,st);}
  if(K.pod){const c=col(K.pod);bx(W-.2,.34,L*.18,L*.46,c);bx(W-.2,.34,L*.5,L*.76,c);for(const s of[1,-1])for(const a of[.2,.52])for(let j=0;j<4;j++)pan64(d,s,W-.19,zf+L*a+j*.7,zf+L*a+j*.7+.5,H+.08,H+.26,dk);}
  else if(S.ac&&!K.van){bx(W-.35,.24,L*.4,L*.66,shade(kR,.94));bx(W-.5,.1,L*.12,L*.2,shade(kR,.9));}
  if(K.bull){for(const x of[-.5,0,.5])d.box(ID,x-.03,x+.03,y0-.1,y0+.75,zf-.2,zf-.14,dk);for(const y of[.1,.45,.75])d.box(ID,-W+.2,W-.2,y0+y-.03,y0+y+.03,zf-.2,zf-.14,dk);}
  if(K.batt)d.box(ID,-W+.1,W-.1,y0-.1,y0+.03,-1.2,1.5,col('#39424d'));
  rear64(o,K,L/2,y0+.25);{const zr=L/2+.012,w=W-.42;d.quad([-w,u+.05,zr],[w,u+.05,zr],[w,wy[1],zr],[-w,wy[1],zr],dk);o.gls.quad([-w+.06,u+.1,zr+.006],[w-.06,u+.1,zr+.006],[w-.06,wy[1]-.05,zr+.006],[-w+.06,wy[1]-.05,zr+.006],gl);o.tx.add([-.3,y0+.7,zr+.01],[.3,y0+.7,zr+.01],[.3,y0+.88,zr+.01],[-.3,y0+.88,zr+.01],sgn(0));}
  /* destination board over the windscreen, lit like a train's */
  if(!K.van){const ya=H-.36,yt=H-.1,f=o.front,w=Math.min(.95,W-.35),z=f(ya)-.04,q=(b,w2,p,e,zz,c)=>b.quad([w2,p,zz],[-w2,p,zz],[-w2,e,zz],[w2,e,zz],c);d.box(ID,-w-.06,w+.06,ya-.03,yt+.03,z+.004,z+.5,dk);o.led=[[w,ya,z],[-w,ya,z],[-w,yt,z],[w,yt,z]];}
  o.wh=K.ax.map((a,i)=>({z:zf+a,x:W-.15,dual:K.dual[i]}));return[{o,L,off:0,h:L*.28}];}
/* lorries: the whole lorry, or the tractor and its trailer */
function lorry64(K,S,fine){const{L,W,H,y0,cab}=K,k=S.kind,cl=S.cl,art=!!K.tr,LT=art?6.1:L,dk=col('#1b1e23'),st=col('#3a3f47'),ch=col('#b9c0c8'),kc=col(cl[2]||'#f28c28'),zf=-LT/2,o=parts64(),c=parts64(),zs=zf+cab/2;
  shell64(K,c,cab,()=>kc,shade(kc,1.05),()=>shade(kc,.85),false);trim64(c,K,cab,k==='truck'?col('#c0392b'):null);for(const q of['body','det','gls','glow','lamp','tail','amb']){const b=c[q],t=o[q];for(let i=0;i<b.p.length;i+=3)t.p.push(b.p[i],b.p[i+1],b.p[i+2]+zs);for(const v of b.n)t.n.push(v);for(const v of b.c)t.c.push(v);}
  const d=o.det;for(const s of[1,-1]){const q=(b,x,a,e,y,z,cc)=>pan64(b,s,x,a,e,y,z,cc);q(d,W+.008,zf+.42,zf+cab-.4,K.wy[0]-.05,K.wy[1]+.05,dk);q(o.gls,W+.014,zf+.48,zf+cab-.46,K.wy[0],K.wy[1],col('#2b3b4a'));for(const z of[zf+.4,zf+cab-.4])q(d,W+.008,z,z+.03,y0+.1,K.wy[1],shade(kc,.6));
    d.box(ID,...(s>0?[W,W+.12]:[-W-.12,-W]),y0-.15,y0-.08,zf+.5,zf+1.1,ch);q(d,W+.008,zf+.36,zf+cab-.1,y0+.5,y0+.56,k==='truck'?col('#f2c230'):shade(kc,.75));}
  for(const x of[-.45,.45])d.box(ID,x-.07,x+.07,.72,.95,zf+.6,LT/2-.1,st);d.box(ID,W-.62,W-.06,.42,.92,zf+cab+.25,zf+cab+1.35,ch);d.box(ID,-W+.06,-W+.55,.45,.9,zf+cab+.25,zf+cab+.95,st);
  o.wh=K.ax.map((a,i)=>({z:zf+a,x:W-.14,dual:K.dual[i]}));
  if(k==='truck'){/* open body with painted panels, a roped load, and the crown over the cab */
    const z0=zf+cab+.12,z1=L/2,yb=1.02,yt=2.75,nP=7,w=(z1-z0)/nP,bl=col(cl[0]),yl=col('#f2c230'),rd=col('#c0392b');d.box(ID,-W,W,yb-.14,yb,z0,z1,col('#2a7a3a'));o.body.box(ID,-W+.03,W-.03,yb,yt,z0,z1,bl);
    for(const s of[1,-1]){const X=(a,b)=>s>0?[W-.03+a,W-.03+b]:[-W+.03-b,-W+.03-a];for(let i=0;i<=nP;i++){const z=z0+i*w;d.box(ID,...X(0,.05),yb,yt+.04,Math.max(z0,z-.05),Math.min(z1,z+.05),yl);}for(const y of[yb+.02,yb+.58,yb+1.14,yt-.06])d.box(ID,...X(0,.045),y,y+.08,z0,z1,y>yt-.1?rd:yl);
      for(let i=0;i<nP;i++)for(let j=0;j<3;j++){const z=z0+(i+.5)*w,y=yb+.36+j*.56,a=.16,x=s*(W-.012);oq(d,[x,y-a,z],[x,y,z+a],[x,y+a,z],[x,y,z-a],(i+j)%2?yl:rd,[0,y,z]);}}
    const TP=col(S.load||'#66793a');for(let i=0;i<6;i++){const n=9,za=lerp(z0+.06,z1-.1,i/6),zb=lerp(z0+.06,z1-.1,(i+1)/6),hh=q=>.62*Math.sqrt(clamp(Math.min(q,1-q)*4.8+.15));for(let j=0;j<n;j++){const p=q=>{const a=Math.PI*q/n;return[-Math.cos(a)*(W-.02),Math.pow(Math.sin(a),.6)];},A=p(j),E=p(j+1),h0=hh(i/6),h1=hh((i+1)/6);oq(o.body,[A[0],yt+A[1]*h0,za],[E[0],yt+E[1]*h0,za],[E[0],yt+E[1]*h1,zb],[A[0],yt+A[1]*h1,zb],shade(TP,.9+.16*((i+j)%2)),[0,1.5,(za+zb)/2]);}}
    for(const z of[z0+.06,z1-.1])o.body.box(ID,-W+.1,W-.1,yt-.1,yt+.22,z-.02,z+.02,shade(TP,.85));
    d.box(ID,-W+.05,W-.05,H-.02,H+.42,zf+.35,zf+.5,rd);o.tx.add([W-.14,H+.05,zf+.34],[-W+.14,H+.05,zf+.34],[-W+.14,H+.36,zf+.34],[W-.14,H+.36,zf+.34],sgn(1));
    d.box(ID,-W+.02,W-.02,yb+.05,yt,z1-.02,z1+.03,yl);d.box(ID,-W+.12,W-.12,yb+.62,yt-.1,z1+.03,z1+.04,bl);o.tx.add([-W+.15,yb+.14,z1+.045],[W-.15,yb+.14,z1+.045],[W-.15,yb+.56,z1+.045],[-W+.15,yb+.56,z1+.045],sgn(0));o.tx.add([-.7,yb+1.02,z1+.045],[.7,yb+1.02,z1+.045],[.7,yb+1.42,z1+.045],[-.7,yb+1.42,z1+.045],sgn(2));rear64(o,{...K,y0:.72},z1,.56,1.1);return[{o,L:LT,off:0,h:2.6}];}
  d.box(ID,-.5,.5,.95,1.12,zf+3.9,zf+5.1,dk);d.box(ID,-W+.1,W-.1,H,H+.7,zf+.9,zf+1.9,shade(kc,1.02));rear64(o,{...K,y0:.72},LT/2,.6,1.1);
  const t=parts64(),e=t.det,TR=K.tr,a=-TR/2,z=TR/2; // the trailer
  for(const x of[-.5,.5])e.box(ID,x-.09,x+.09,.98,1.24,a+.2,z-.05,st);const TX=K.tx.map(q=>a+q);for(const s of[1,-1]){const X=(p,q)=>s>0?[p,q]:[-q,-p];for(const y of[.62,.85])e.box(ID,...X(W-.085,W-.035),y,y+.08,a+3.4,TX[0]-.75,ch);e.box(ID,...X(.64,.76),.2,1,a+2.6,a+2.75,st);for(const q of TX)e.box(ID,...X(W-.42,W),1.1,1.14,q-.6,q+.6,dk);}
  if(k==='cont'){const bk=col(cl[0]),y1=1.28,y2=3.98,w=1.22,X=(s,p,q)=>s>0?[w+p,w+q]:[-w-q,-w-p];t.body.box(ID,-w,w,y1,y2,a,z,bk,shade(bk,1.12));const n=fine?46:24;for(const s of[1,-1]){for(let i=0;i<n;i++){const q=a+.25+(i+.5)*(TR-.5)/n;pan64(e,s,w+.02,q-.06,q+.06,y1+.14,y2-.14,shade(bk,.82));}for(const q of[a,z-.16])e.box(ID,...X(s,0,.03),y1,y2,q,q+.16,shade(bk,.7));for(const y of[y1,y2-.13])e.box(ID,...X(s,0,.03),y,y+.13,a,z,shade(bk,.7));
      const q=s>0?[1.9,-4.6]:[-4.6,1.9],q2=s>0?[-1,-4.2]:[-4.2,-1];t.tx.add([s*(w+.034),2.75,q[0]],[s*(w+.034),2.75,q[1]],[s*(w+.034),3.6,q[1]],[s*(w+.034),3.6,q[0]],sgn(1));t.tx.add([s*(w+.034),2.15,q2[0]],[s*(w+.034),2.15,q2[1]],[s*(w+.034),2.5,q2[1]],[s*(w+.034),2.5,q2[0]],sgn(2));}
    for(const x of[-.8,-.25,.25,.8])e.box(ID,x-.02,x+.02,y1+.1,y2-.1,z+.01,z+.05,ch);e.box(ID,-.01,.01,y1,y2,z,z+.015,dk);}
  else{/* a long tank, an ellipse in section (round for gas) */const n=fine?24:14,ry=S.lpg?1.15:.98,rx=S.lpg?1.15:1.22,cy=1.32+ry,c0=col(cl[0]),c1=col(cl[1]),Z=[[a,.02],[a+.06,.62],[a+.22,.88],[a+.5,1],[z-.5,1],[z-.22,.88],[z-.06,.62],[z,.02]];
    for(let i=0;i<Z.length-1;i++)for(let j=0;j<n;j++){const p=(q,m)=>{const g=q/n*6.2832;return[Math.sin(g)*rx*Z[m][1],cy+Math.cos(g)*ry*Z[m][1],Z[m][0]];},nn=q=>{const g=q/n*6.2832,ez=i<3?-.6:i>3?.6:0,f=1-Math.abs(ez)*.4;return[Math.sin(g)*f,Math.cos(g)*f,ez];},ym=Math.cos((j+.5)/n*6.2832),k2=ym<.02&&ym>-.4?c1:c0;t.body.squad(p(j,i),p(j,i+1),p(j+1,i+1),p(j+1,i),nn(j),nn(j),nn(j+1),nn(j+1),k2);}
    for(const s of[1,-1]){const X=s*(rx+.02),q=s>0?[2.6,-2.6]:[-2.6,2.6],q2=s>0?[z-.9,z-1.9]:[z-1.9,z-.9];t.tx.add([X*.99,cy+.1,q[0]],[X*.99,cy+.1,q[1]],[X*.93,cy+.5,q[1]],[X*.93,cy+.5,q[0]],sgn(1));t.tx.add([X,cy-.38,q2[0]],[X,cy-.38,q2[1]],[X,cy+.02,q2[1]],[X,cy+.02,q2[0]],sgn(2));}
    for(let i=0;i<5;i++){const q=a+1+i*(TR-2)/4;e.box(ID,-.8,.8,1.2,1.5,q-.08,q+.08,st);}if(!S.lpg){e.box(ID,-.3,.3,cy+ry-.02,cy+ry+.05,a+.6,z-.6,ch);for(let i=0;i<4;i++)cylY(e,0,a+1.6+i*(TR-3.2)/3,cy+ry,cy+ry+.16,.24,12,ch,ch);}
    for(const x of[-.22,.22])e.box(ID,x-.02,x+.02,1.2,cy+ry,z+.02,z+.06,ch);for(let y=1.35;y<cy+ry;y+=.3)e.box(ID,-.22,.22,y,y+.03,z+.02,z+.06,ch);}
  rear64(t,{...K,y0:.72},z,.6,1.15);t.tx.add([-.3,.9,z+.065],[.3,.9,z+.065],[.3,1.08,z+.065],[-.3,1.08,z+.065],sgn(0));t.wh=TX.map(q=>({z:q,x:W-.14,dual:1}));
  return[{o,L:LT,off:L/2-LT/2,h:1.6},{o:t,L:TR,off:-L/2+TR/2,h:3.4}];}
/* other traffic, along +x. ty: what drives there; returns the x of its front */
function motor64(b,o,r,ty){const dk=col('#15181c'),gl=col('#27313d'),w=(x,z,q,t)=>(b.wh=b.wh||[]).push([x,z,q,t]),W=(L,q,z)=>{for(const x of L)for(const s of[z,-z])w(x,s,q,.85);},P=['#c0392b','#eceff1','#2e86c1','#7f8c8d','#2e2e33','#d9a520','#f4f4f2','#8a1f2b'],k=col(pick(P,r)),tl=(x,z,y)=>{for(const s of[z,-z])b.box(o,x-.02,x+.02,y,y+.14,s-.1,s+.1,col('#d8322b'));};
  if(ty==='auto'){const y=col('#e9c21d'),g=col('#2c7a3a');b.box(o,-1.25,1.2,.35,1,-.62,.62,g);b.box(o,-1.2,.75,1,1.72,-.6,.6,y);b.box(o,.72,1.05,1.02,1.6,-.5,.5,gl);b.box(o,-1,.5,1.12,1.6,-.62,.62,gl);W([-.8],.24,.5);w(1,0,.24,.5);tl(-1.26,.45,.6);return[1.22,.3,.75];}
  if(ty==='scoot'){b.box(o,-.75,.6,.35,.75,-.13,.13,k);b.box(o,.45,.65,.5,1.05,-.1,.1,k);b.box(o,.45,.52,1,1.06,-.35,.35,dk);for(const x of[-.65,.68])w(x,0,.28,.42);b.box(o,-.35,.05,.78,1.35,-.22,.22,col(pick(SHIRT,r)));b.box(o,-.28,0,1.38,1.66,-.13,.13,col(pick(['#23272d','#c0392b','#eceff1'],r)));b.box(o,-.1,.35,.6,.8,-.2,.2,col('#2b3240'));if(r()<.5){b.box(o,-.75,-.4,.8,1.35,-.2,.2,col(pick(SHIRT,r)));b.box(o,-.7,-.44,1.38,1.62,-.12,.12,col('#1c1a1a'));}return[.66,0,.85];}
  if(ty==='car'||ty==='jeep'){const j=ty==='jeep',h=j?.25:0,l=j?2.15:1.95;b.box(o,-l,l,.3+h*.3,.9+h,-.82,.82,k);const A=[[-l+.15,.9+h],[l-.95,.9+h],[l-1.55,1.45+h*1.4],[-l+(j?.2:.7),1.45+h*1.4]],V=(i,s)=>at(o,A[i][0],A[i][1],s*(i<2?.76:.66)),ct=at(o,0,1.1,0);oq(b,V(0,1),V(1,1),V(2,1),V(3,1),gl,ct);oq(b,V(0,-1),V(1,-1),V(2,-1),V(3,-1),gl,ct);oq(b,V(1,-1),V(1,1),V(2,1),V(2,-1),gl,ct);oq(b,V(0,-1),V(0,1),V(3,1),V(3,-1),gl,ct);oq(b,V(3,-1),V(3,1),V(2,1),V(2,-1),k,ct);
    W([-l+.7,l-.75],j?.36:.31,.76);tl(-l-.01,.62,.62+h);return[l+.01,.6,.62+h];}
  if(ty==='van'){b.box(o,-2.3,1.9,.35,2,-.85,.85,k);b.box(o,1.9,2.35,.35,1.2,-.82,.82,k);b.box(o,1.9,1.96,1.2,1.85,-.75,.75,gl);b.box(o,-2.1,1.7,1.2,1.75,-.865,.865,gl);W([-1.5,1.5],.34,.78);tl(-2.31,.7,.7);return[2.36,.6,.7];}
  if(ty==='bus'){const S=pick([['#b8322c','#efe6d0'],['#f4f4f2','#2e86c1'],['#f4f4f2','#ee7d1f'],['#b8322c','#efe6d0']],r);b.box(o,-5.4,5.4,.45,1.45,-1.22,1.22,col(S[0]));b.box(o,-5.4,5.4,1.45,3.05,-1.22,1.22,col(S[1]));b.box(o,-5.1,4.6,1.55,2.4,-1.235,1.235,gl);for(let i=0;i<7;i++)b.box(o,-5+i*1.4,-4.9+i*1.4,1.55,2.4,-1.245,1.245,col(S[1]));b.box(o,5.4,5.43,1.4,2.6,-1.1,1.1,gl);W([-3.2,3],.48,1.08);tl(-5.41,1,.8);return[5.42,.9,.75];}
  const q=col(pick(['#1f5fa8','#b8382e','#3c8a57','#e0a63a','#8c949e','#d9dde2'],r)),cb=col(pick(['#d97a1e','#eceff1','#c0392b','#2e6fb0'],r));if(r()<.3){for(let j=0;j<8;j++){const a=j/8*6.2832,e=(j+1)/8*6.2832,p=(g,x)=>at(o,x,1.95+Math.cos(g)*.9,Math.sin(g)*1.1);oq(b,p(a,-4),p(e,-4),p(e,1.4),p(a,1.4),shade(col('#d9dde2'),.9+.1*(j%2)),at(o,-1.3,1.95,0));}b.box(o,-4.02,-3.98,1.2,2.7,-.8,.8,col('#c9ced4'));b.box(o,-4,1.5,.8,1.05,-.6,.6,dk);}else{b.box(o,-4,1.5,.95,2.9+r()*.6,-1.15,1.15,q);b.box(o,-4,1.5,.78,.95,-1.1,1.1,dk);b.box(o,-4.02,-4,1.1,2.6,-1,1,shade(q,.8));}
  b.box(o,1.6,3.5,.6,2.6,-1.12,1.12,cb);b.box(o,3.5,3.53,1.6,2.4,-1,1,gl);b.box(o,2.2,3.2,1.65,2.35,-1.135,1.135,gl);W([-3.1,-1.9,2.6],.48,1);tl(-4.02,.9,.8);return[3.52,.8,.9];}
/* a vehicle that never moves gets its wheels built in */
let ty77=null;function still77(b,o,f){const n=(b.wh||[]).length;f();ty77=ty77||tyre(10);for(const[x,z,r,w]of(b.wh||[]).splice(n))for(let i=0;i<ty77.p.length;i+=3){const T=ty77,X=x-T.p[i+2]*r*2,Y=r+T.p[i+1]*r*2,Z=z+T.p[i]*w,q=at(o,X,Y,Z),a=-T.n[i+2],e=T.n[i];b.p.push(q[0],q[1],q[2]);b.n.push(o.rx*a-o.rz*e,T.n[i+1],o.rz*a+o.rx*e);b.c.push(T.c[i],T.c[i+1],T.c[i+2]);}}
/* snack carts: one about every 55 m of town footpath, always in the same place */
const SG64=55,stall64=k=>k<0||hash(k,44)<.15?null:{s:(k+.15+hash(k,41)*.6)*SG64,l:hash(k,42)<.6};
/* boards beside and over the road */
const boardR=(rows,bg='#0b6b3a',w=512,h=192)=>canvasTex(w,h,x=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle='#ffffff';x.lineWidth=h*.03;x.strokeRect(h*.05,h*.05,w-h*.1,h*.9);x.fillStyle='#ffffff';x.textAlign='center';x.textBaseline='middle';rows.forEach((s,i)=>fitText(x,s,w/2,h*(i+.5+.12)/(rows.length+.24),w-h*.3,h*.72/rows.length));});
const stoneT=(n,km,top)=>canvasTex(96,128,x=>{x.fillStyle='#f4f2ea';x.fillRect(0,0,96,128);x.fillStyle=top;x.fillRect(0,0,96,44);x.fillStyle='#1b1b1e';x.textAlign='center';x.textBaseline='middle';fitText(x,n,48,66,86,20);fitText(x,String(km),48,102,80,36);});

/* ================= the view ================= */
const CSS=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
.r3 canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab}.r3 canvas:active{cursor:grabbing}
.r3 button{font:inherit;color:inherit;border:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.r3 button:focus-visible,.r3 canvas:focus-visible{outline:2px solid #fff;outline-offset:2px}.r3 canvas:focus-visible{outline-offset:-4px}
.r3-p{position:absolute;background:rgba(9,14,32,.68);backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),0 8px 28px rgba(0,0,0,.24)}
.r3-t{left:calc(14px + env(safe-area-inset-left));top:calc(14px + env(safe-area-inset-top));display:flex;align-items:center;gap:4px;border-radius:16px;padding:4px 16px 4px 4px;max-width:calc(100% - 400px)}
.r3 .r3-i{display:inline-grid;place-items:center;flex:none;width:44px;height:44px;border-radius:12px;background:transparent}.r3 .r3-i:hover{background:rgba(255,255,255,.12)}
.r3 svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.r3-t div{min-width:0}.r3-t b,.r3-t small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.r3-t b{font-size:14px;font-weight:700}.r3-t small{font-size:12px;color:rgba(255,255,255,.8)}
.r3-d{display:flex;gap:2px;right:calc(14px + env(safe-area-inset-right));top:calc(14px + env(safe-area-inset-top));border-radius:16px;padding:4px}.r3 .r3-d button{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 12px;border-radius:12px;background:transparent;font-weight:600}.r3 .r3-d button:hover,.r3 .r3-d button[aria-pressed=true]{background:rgba(255,255,255,.14)}
.r3-b{left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(1010px,calc(100% - 28px));box-sizing:border-box;border-radius:18px;padding:9px 6px 6px 16px;display:flex;flex-wrap:wrap;align-items:center;gap:6px 18px;overflow:hidden}
.r3-v{flex:none;min-width:92px;display:flex;align-items:baseline;gap:5px}.r3-v b{font-size:28px;line-height:1;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-.02em}.r3-v small{font-size:13px;color:rgba(255,255,255,.8)}
.r3-n{flex:1;min-width:0}.r3-n small{display:block;font-size:12px;line-height:1.35;color:rgba(255,255,255,.8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.r3-n b{display:block;font-size:15px;font-weight:700;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.r3-g{position:absolute;left:0;right:0;top:0;height:4px;background:rgba(255,255,255,.2)}.r3-g i{position:absolute;left:0;top:0;bottom:0;background:#ffc94d}.r3-g u{position:absolute;top:0;width:2px;height:4px;margin-left:-1px;background:rgba(255,255,255,.75)}
.r3-fl{flex:1 0 100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding-right:6px;box-sizing:border-box}.r3-ch,.r3-zm{display:flex;align-items:center;gap:4px;min-width:0}.r3-ch[hidden]{display:none}.r3-zm{margin-left:auto}.r3 .r3-fl button{flex:none;display:grid;place-items:center;width:44px;min-height:44px;padding:0;border-radius:12px;background:rgba(255,255,255,.1)}.r3 .r3-fl button:hover{background:rgba(255,255,255,.2)}.r3-fl svg{width:18px;height:18px}.r3-foc{min-width:0;width:150px;min-height:44px;border-radius:12px;padding:0 10px;font:inherit;font-size:14px;font-weight:600;background:rgba(255,255,255,.12);color:inherit;border:1px solid rgba(255,255,255,.25)}.r3-foc option{color:#111}.r3-c{flex:none;display:grid;grid-template-columns:repeat(9,62px);gap:2px}.r3 .r3-c button{min-height:44px;padding:0;border-radius:12px;background:transparent;font-weight:600;font-size:13px;color:rgba(255,255,255,.88)}.r3 .r3-c button:hover{background:rgba(255,255,255,.1)}.r3 .r3-c button[aria-pressed=true]{background:#fff;color:#10172e}
.r3-x{right:calc(14px + env(safe-area-inset-right));top:calc(74px + env(safe-area-inset-top));width:290px;max-width:calc(100% - 28px);box-sizing:border-box;border-radius:16px;padding:12px 14px;font-size:13px;font-variant-numeric:tabular-nums}.r3-x[hidden]{display:none}.r3-x p{margin:0 0 8px;line-height:1.4;color:#ffd88a;font-weight:600}.r3-x p:empty{display:none}
.r3-k{display:flex;align-items:center;gap:10px;margin-bottom:8px;color:rgba(255,255,255,.88)}.r3-k span{flex:1}.r3-k div{text-align:right}.r3-k small{display:block;font-size:12px;color:rgba(255,255,255,.8)}.r3-k b{font-size:16px}
.r3 .r3-m{flex:none;width:58px;height:32px;stroke-width:9;stroke:rgba(255,255,255,.22)}.r3 .r3-m [data-g]{stroke:#ffd88a}.r3 .r3-m line{stroke:#fff;stroke-width:4;transform-origin:60px 60px}.r3 .r3-m circle{fill:#fff;stroke:none}
.r3-e{display:flex;justify-content:space-between;gap:12px;margin-top:2px;color:rgba(255,255,255,.88)}.r3-e span:empty{display:none}.r3-cr{display:block;margin-top:4px;padding:6px 0;font-size:12px;color:rgba(255,255,255,.72)}
.r3 .r3-x button{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:44px;margin-top:10px;padding:0 12px;border-radius:12px;background:rgba(255,255,255,.1);font-weight:600;font-size:13px}.r3 .r3-x button:hover{background:rgba(255,255,255,.18)}.r3-x button svg{width:16px;height:16px}
.r3-p{transition:opacity .2s,visibility .2s}.r3.z .r3-p{opacity:0;visibility:hidden}
.r3-h{position:absolute;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 14px;border-radius:12px;background:rgba(9,14,32,.68);font-size:13px;font-weight:600;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .3s}.r3-h.y{opacity:1}
.r3-l{position:absolute;inset:0;display:grid;place-items:center;background:#0b1026;transition:opacity .45s;font-weight:600}.r3-l.x{opacity:0;pointer-events:none}
@media (max-width:1020px){.r3-c{grid-template-columns:repeat(5,62px)}}
@media (max-width:700px){.r3-fl{grid-column:1/-1}.r3-b{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 14px;padding:11px 6px 6px}.r3-v{min-width:84px;padding-left:8px}.r3-v b{font-size:26px}.r3-c{grid-column:1/-1;grid-template-columns:repeat(5,1fr)}.r3-n{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:baseline;gap:10px;padding-right:8px}.r3-n small{flex:none}.r3-t{max-width:calc(100% - 184px);box-sizing:border-box}.r3-d span{display:none}.r3 .r3-d button{padding:0;width:44px;justify-content:center}}
@media (max-height:480px){.r3-x{top:calc(70px + env(safe-area-inset-top));padding:8px 12px}.r3-x .r3-k{display:none}.r3 .r3-x button{margin-top:6px}}
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`;
/* v70: the inside of the coach for the window seat. One module per kind of vehicle: wall with a row of windows on both sides,
   ceiling, floor, seats or berths. Built for the right-hand side (wall at x=X, looking out to +x, ahead is -z); mirrored for the left.
   Colours carry their own light (the material is unlit), so shade() here is the lighting. */
const CB70={
  vb:{p:1.98,w:1.74,h:.43,r:.13,wl:'#ece9e2',fr:'#23272e',st:'#2d568c',s2:'#d98a35',fl:'#6b7078',seat:'chair',blind:'#b9b4a8'},
  ac:{p:1.72,w:1.36,h:.36,r:.1,wl:'#e8e0cf',fr:'#3b3f46',st:'#3c5f8c',s2:'#f1ede3',fl:'#75695a',seat:'chair',cur:'#9a5140'},
  slp:{p:2.5,w:1.34,h:.42,r:.06,wl:'#ddd6bf',fr:'#8d949b',st:'#2c5f8e',fl:'#7a746a',seat:'berth',bars:[.17,.34,.51,.68],sill:1},
  emu:{p:1.72,w:1.34,h:.37,r:.06,wl:'#e2e6e1',fr:'#868e95',st:'#3d7d88',s2:'#3d7d88',fl:'#82867f',seat:'bench',bars:[.16,.32,.48],rail:1},
  metro:{p:2.1,w:1.84,h:.46,r:.17,wl:'#eef1f3',fr:'#23272e',st:'#b5bdc4',fl:'#8f959b',seat:'long',rail:1},
  coach:{p:1.85,w:1.72,r:.1,wl:'#dcdad5',fr:'#1f2329',st:'#4a3550',s2:'#f1ede3',fl:'#55504c',seat:'chair',cur:'#7a5a6a'},
  cbus:{p:1.6,w:1.46,r:.08,wl:'#dfe2e3',fr:'#2a2f36',st:'#2f6f8f',s2:'#2f6f8f',fl:'#6b7076',seat:'bench',rail:1},
  bus:{p:1.5,w:1.34,r:.06,wl:'#d9d4c6',fr:'#5b626a',st:'#8d3d36',s2:'#8d3d36',fl:'#6e675d',seat:'bench',bars:[.2,.38],mul:1},
  cab:{p:2.5,w:1.42,r:.1,h:.36,wl:'#9aa0a5',fr:'#23272e',st:'#3a3f47',fl:'#4c5056',seat:'',one:1}};
function cab70(ck,X,WY,wy){const ST=[];const C=CB70[ck],b=new B(),g=new B(),d=new B(),wl=col(C.wl),fr=col(C.fr),st=col(C.st),y0=wy?wy[0]:WY-C.h,y1=wy?wy[1]:WY+C.h,YC=wy?y1+.34:WY+1,YF=wy?Math.min(y0-.75,WY-1.1):WY-1.28,ZC=-.3,T=.1,
    zA=C.one?ZC-C.p/2:-5.2,zB=C.one?ZC+C.p/2:3.1,box=(x0,x1,ya,yb,z0,z1,k)=>b.box(ID,x0,x1,ya,yb,z0,z1,k),q=(p,k,n,f=[1,1,1,1])=>{const K=i=>shade(k,f[i]),a=b.c.length;b.quad(p[0],p[1],p[2],p[3],k,n);[0,1,2,0,2,3].forEach((v,i)=>{const c=K(v);b.c[a+i*3]=c[0];b.c[a+i*3+1]=c[1];b.c[a+i*3+2]=c[2];});};
  const hash70=i=>{const v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v);};
  /* the shape of one window, as points round its edge: e makes it bigger */
  const ring=(zc,e)=>{const r=C.r+e,P=[],hw=C.w/2+e,a0=y0-e,a1=y1+e;for(const[z,y,a]of[[zc+hw-r,a1-r,0],[zc-hw+r,a1-r,1],[zc-hw+r,a0+r,2],[zc+hw-r,a0+r,3]])for(let i=0;i<=6;i++){const t=(a+i/6)*Math.PI/2;P.push([z+Math.cos(t)*r,y+Math.sin(t)*r]);}return P;};
  const wall=(zc,sx,full)=>{const xi=sx*(X-T),xo=sx*X,I=ring(zc,0),G=ring(zc,.028),z0=zc-C.p/2,z1=zc+C.p/2,ya=y0-.16,yb=y1+.13,n=I.length,N=[-sx,0,0];
    const O=i=>{const c=Math.floor(i/7);return[c===0||c===3?z1:z0,c<2?yb:ya];};
    for(let i=0;i<n;i++){const j=(i+1)%n,a=G[i],e=G[j],p=O(i),r=O(j);q([[xi,a[1],a[0]],[xi,e[1],e[0]],[xi,r[1],r[0]],[xi,p[1],p[0]]],wl,N,[.97,.97,.84,.84]);
      const u=I[i],w=I[j],x2=xi-sx*.012;q([[x2,u[1],u[0]],[x2,w[1],w[0]],[x2,e[1],e[0]],[x2,a[1],a[0]]],fr,N,[1.15,1.15,.95,.95]);q([[x2,a[1],a[0]],[x2,e[1],e[0]],[xi,e[1],e[0]],[xi,a[1],a[0]]],fr,N,[.8,.8,.8,.8]);
      const my=(u[1]+w[1])/2,l=my<WY-.2?1.12:my>WY+.2?.62:.86;q([[x2,u[1],u[0]],[x2,w[1],w[0]],[xo,w[1],w[0]],[xo,u[1],u[0]]],mix3(wl,fr,.35),N,[l*.85,l*.85,l,l]);}
    /* wall under and over the window: a kick panel, a ledge, and the cove up to the ceiling */
    q([[xi,YF,z0],[xi,YF,z1],[xi,ya,z1],[xi,ya,z0]],shade(wl,.9),N,[.5,.5,.9,.9]);q([[xi,yb,z0],[xi,yb,z1],[xi-sx*.04,YC-.18,z1],[xi-sx*.04,YC-.18,z0]],wl,N,[.84,.84,.78,.78]);
    const L=xi-sx*(C.sill?.07:.045);b.box(ID,Math.min(L,xi),Math.max(L,xi),ya+.06,ya+.085,z0,z1,shade(wl,.98));
    if(!full)return;
    if(C.bars)for(const h of C.bars){const y=y0+h;b.box(ID,X-.047,X-.037,y,y+.01,zc-C.w/2,zc+C.w/2,col('#9aa2a9'));}
    if(C.mul)b.box(ID,X-.07,X-.03,y0,y1,zc+C.w*.24,zc+C.w*.24+.03,fr);
    if(C.blind){box(X-T-.02,X-T+.03,y1-.085,y1+.05,zc-C.w/2-.02,zc+C.w/2+.02,col(C.blind));box(X-T-.026,X-T+.036,y1-.1,y1-.085,zc-C.w/2-.02,zc+C.w/2+.02,shade(col(C.blind),.8));}
    if(C.cur){const k=col(C.cur);box(X-T-.075,X-T-.06,y1+.07,y1+.085,z0,z1,col('#b9b2a2'));for(const e of[-1,1]){const w=.17,m=9,c0=zc+e*(C.w/2+.03);for(let i=0;i<m;i++){const za=c0-e*i*w/m,ze=c0-e*(i+1)*w/m,xa=X-T-.04-(i%2?.045:0),xe=X-T-.04-(i%2?0:.045),f=i%2?1.02:.74;q([[xa,y0-.08,za],[xe,y0-.08,ze],[xe,y1+.08,ze],[xa,y1+.08,za]],k,[-1,0,0],[f*.82,f*.82,f,f]);}}}
    if(!C.bars){/* glass: two soft diagonal glints */const x=X-.03,z=(t,h)=>[x,lerp(y0,y1,h),zc+C.w*(t-.5)];for(const[t,w,k]of[[.62,.1,.5],[.75,.035,.36]])g.quad(z(t,0),z(t+w,0),z(t+w+.16,1),z(t+.16,1),[k,k,k],[-1,0,0]);
      for(let i=0;i<70;i++){const u=zc+(hash70(i+zc*9)-.5)*C.w,v=y0+hash70(i*3.1+5)*(y1-y0),l=.012+hash70(i*7.7)*.05,w=.0028+hash70(i*1.9)*.003,k=.5+hash70(i*5.3)*.4;for(const o of[0,y1-y0])d.quad([x-.004,v+o,u],[x-.004,v+o,u+w],[x-.004,v+o+l,u+w+l*.5],[x-.004,v+o+l,u+l*.5],[k,k,k],[-1,0,0]);}}};
  if(C.one){wall(ZC,1,1);q([[X-T,YC,zA],[X-T,YC,zB],[X-1.5,YC+.06,zB],[X-1.5,YC+.06,zA]],shade(wl,.8),[0,-1,0]);}
  else{for(let i=-2;i<=1;i++){const zc=ZC+i*C.p;if(zc-C.p/2<zB&&zc+C.p/2>zA-C.p)for(const sx of[1,-1])wall(zc,sx,sx>0);}
    const a=ZC-2.5*C.p,e=ZC+1.5*C.p,W=X-T;
    q([[-W,YF,a],[W,YF,a],[W,YF,e],[-W,YF,e]],col(C.fl),[0,1,0],[.6,.6,.8,.8]);
    /* ceiling: flat in the middle, sloped to the walls, with a lamp strip along each side */
    for(const sx of[1,-1])q([[sx*(W-.04),YC-.18,a],[sx*(W-.04),YC-.18,e],[sx*(W-.36),YC,e],[sx*(W-.36),YC,a]],wl,[0,-1,0],[.8,.8,.9,.9]);
    q([[-W+.36,YC,a],[W-.36,YC,a],[W-.36,YC,e],[-W+.36,YC,e]],wl,[0,-1,0],[.9,.9,.96,.96]);for(const x of[-W*.42,W*.42])q([[x-.05,YC-.006,a],[x+.05,YC-.006,a],[x+.05,YC-.006,e],[x-.05,YC-.006,e]],[1.25,1.22,1.12],[0,-1,0]);
    /* the two ends, with a door */
    for(const[z,n]of[[a,1],[e,-1]]){q([[-W,YF,z],[W,YF,z],[W,YC,z],[-W,YC,z]],wl,[0,0,n],[.6,.6,.86,.86]);const zz=z+n*.01;q([[-.36,YF,zz],[.36,YF,zz],[.36,YF+1.95,zz],[-.36,YF+1.95,zz]],fr,[0,0,n],[1.5,1.5,1.9,1.9]);q([[-.2,YF+1,zz+n*.01],[.2,YF+1,zz+n*.01],[.2,YF+1.75,zz+n*.01],[-.2,YF+1.75,zz+n*.01]],col('#9fb4c4'),[0,0,n]);}
    if(C.seat==='chair'||C.seat==='bench'){const ben=C.seat==='bench',H=ben?.98:1.17,pit=ben?1.05:1.0,xs=[[X-T-.5,X-T-.06],[X-T-.98,X-T-.54]],cl=col(C.s2);const S=xs.concat(xs.map(([p,r])=>[-r,-p])).filter(([p,r])=>X>1.45||Math.abs(p+r)/2>.3);
      for(let i=1;i<5;i++){const z=.12-pit*i-.06;if(z<a+.3)break;for(const[p,r]of S){const n=16;/* back of the seat ahead: rounded shoulders, a head cloth, a fold-down table */
        box(p,r,YF+.38,YF+H-.1,z-.09,z,st);for(let j=0;j<n;j++){const u=j/n,w=(j+1)/n,s=(1-Math.sqrt(1-u*u))*.62;box(p+s*.16,r-s*.16,YF+H-.1+u*.1,YF+H-.1+w*.1,z-.085,z-.005,st);}
        if(!ben){box(p+.05,r-.05,YF+H-.24,YF+H-.02,z-.095,z+.006,cl);box(p+.06,r-.06,YF+.66,YF+.9,z,z+.022,col('#70757c'));box(p+.18,r-.18,YF+.9,YF+.925,z,z+.03,fr);box(p+.04,r-.04,YF+.42,YF+.6,z,z+.016,shade(st,.7));}else box(p+.02,r-.02,YF+H+.0,YF+H+.03,z-.07,z-.04,col('#b7bec4'));
        box(p,r,YF+.36,YF+.46,z-.56,z-.08,shade(st,.9));ST.push([(p+r)/2,YF+.46,z-.235,0]);}}
      for(const[p,r]of xs)box(p,r,YF+.36,YF+.46,-.1,.5,shade(st,.95));for(const[p,r]of S){box(p,r,YF+.4,YF+H-.1,.62,.72,st);if(r<0){box(p,r,YF+.36,YF+.46,.13,.62,shade(st,.9));ST.push([(p+r)/2,YF+.46,.48,0]);}}}
    if(C.seat==='berth'){for(const sx of[1,-1])for(const z of[-1.5,1.0]){const x0=sx>0?X-T-1.75:-X+T,x1=sx>0?X-T:-X+T+.62;if(sx<0&&z<0)continue;const f=z<0?1:-1,o=(u,w)=>f>0?[z+u,z+w]:[z-w,z-u];if(sx<0)ST.push([(x0+x1)/2,YF+.46,z-.25,0]);else if(z<0)for(const u of[.32,.88,1.44])ST.push([x0+u,YF+.46,z+.25,Math.PI]);
        box(x0,x1,YF,YC-.02,z-.03,z+.03,shade(wl,.95));box(x0+.05,x1-.02,YF+.62,YF+1.12,...o(.03,.1),st);box(x0+.05,x1-.02,YF+.36,YF+.46,...o(.03,.62),st);box(x0+.05,x1-.02,YF+1.66,YF+1.73,...o(.03,.66),st);box(x0+.05,x1-.02,YF+1.64,YF+1.66,...o(.03,.68),col('#9aa2a9'));box(x0+.06,x0+.085,YF+1.66,YC,...o(.6,.62),col('#9aa2a9'));}}
    if(C.seat==='long')for(const sx of[1,-1]){for(let z=-1.32;z<1.3;z+=.46)if(sx<0||z<-.6)ST.push([sx*(X-T-.225),YF+.45,z,sx*Math.PI/2]);const p=sx>0?X-T-.46:-X+T,r=sx>0?X-T:-X+T+.46,i0=sx>0?r-.07:p,i1=sx>0?r:p+.07;box(p,r,YF+.4,YF+.45,-1.55,1.4,st);box(i0,i1,YF+.45,y0-.2,-1.55,1.4,st);for(let z=-1.1;z<1.4;z+=.46)box(i0-(sx>0?.004:0),i1+(sx>0?0:.004),YF+.45,y0-.2,z-.006,z+.006,shade(st,.6));const x=sx*(X-T-.5);box(x-.017,x+.017,YF,YC,-1.6,-1.566,col('#d3d9de'));box(x-.017,x+.017,YF,YC,1.45,1.484,col('#d3d9de'));}
    if(C.rail)for(const sx of[1,-1]){const x=sx*(X-T-.3),y=YC-.3,k=col('#d3d9de'),s=ck==='metro'?col('#e8a23a'):col('#e9ecee');box(x-.015,x+.015,y,y+.03,a,e,k);for(let z=-4.3;z<2.4;z+=.42){box(x-.01,x+.01,y-.13,y,z-.014,z+.014,col('#4b5057'));for(const w of[-.052,.04])box(x-.008,x+.008,y-.25,y-.13,z+w,z+w+.012,s);box(x-.008,x+.008,y-.26,y-.246,z-.052,z+.052,s);box(x-.008,x+.008,y-.142,y-.13,z-.052,z+.052,s);}}
    if(C.sill){/* a steel glass of tea and a water bottle on the little table under the window */const t=YF+.8,z=-.95,k=col('#b9c0c6');box(X-T-.34,X-T,t,t+.022,-1.12,-.5,col('#b8a98a'));trunk(b,X-T-.1,t+.02,z,.19,.034,.034,col('#8fbcd8'));trunk(b,X-T-.1,t+.21,z,.05,.03,.013,col('#8fbcd8'));trunk(b,X-T-.1,t+.26,z,.022,.016,.016,col('#2c6fb0'));trunk(b,X-T-.14,t+.02,-.68,.085,.026,.034,k);}
  }
  /* bake the light: up-facing bright, down-facing dark, faces toward the cabin in shade */
  for(let i=0;i<b.n.length;i+=3){const n=b.n,f=n[i+1]>.5?1.1:n[i+1]<-.5?.94:Math.abs(n[i+2])>.5?.88:.95;for(let j=0;j<3;j++)b.c[i+j]*=f;}
  return{b,g,d,ST,H:y1-y0,y0,y1};}
const CAMS=[[0,'Chase','Follow from behind'],[1,'Front','What the driver sees'],[8,'Back','What the guard sees, looking back down the line'],[5,'Window','Window seat. Press again for the other side'],[2,'Side','From the side'],[7,'Wheels','Down by the wheels'],[6,'Passing','Stand beside the line and watch it go by'],[3,'Aerial','From the air'],[4,'Orbit','Turn all round it']];
const WXI={auto:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M9 2v1M3 8h1M4.8 3.8l.7.7M13.2 3.8l-.7.7M8 19h9a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 8 13a3 3 0 0 0 0 6z"/></svg>',clear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 5v3M4.5 9l1.8 1.6M19.5 9l-1.8 1.6M8 21h8"/></svg>',rain:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 7 8a3 3 0 0 0 0 6zM8 18l-1 3M12.5 18l-1 3M17 18l-1 3"/></svg>',fog:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11h10a3 3 0 0 0 .3-6A5.5 5.5 0 0 0 7 6a2.5 2.5 0 0 0 0 5zM4 15h16M6 19h12"/></svg>',heavy:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12h10a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 7 6a3 3 0 0 0 0 6zM7 15l-1.5 4M10.5 15l-1.5 4M14 15l-1.5 4M17.5 15l-1.5 4M9 19l-1 2.5M15.5 19l-1 2.5"/></svg>'};
const CLK='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',SUN='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',MOON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* open({get,livery,close,q}): get() → live ride state (null = the ride is gone), livery → 2D colour scheme,
   close(why) → the view asks to be closed, q → {fps(),dpr(),saver,phone,reduced}. Returns {el,close(),info()}. */
export function open(o){
  let G=o.get();const Q=o.q,root=document.createElement('div');root.className='r3';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','3D ride: '+G.name);
  root.innerHTML=`<style>${CSS}</style><canvas tabindex="0" role="img" aria-label="3D view of the ride. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${esc(G.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-wx></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>${o.road||o.metro||o.hsr?'':'<a class="r3-cr" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">Station data © OpenStreetMap contributors</a>'}</div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${CAMS.map(([i,n,t])=>`<button type="button" data-c="${i}" aria-pressed="${!i}" title="${t}">${n}</button>`).join('')}</div><div class="r3-fl"><span class="r3-ch"${o.road?' hidden':''}><button type="button" data-st="-1" aria-label="Coach nearer the front" title="Coach nearer the front"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><select class="r3-foc" aria-label="Which coach the camera looks at"></select><button type="button" data-st="1" aria-label="Coach nearer the back" title="Coach nearer the back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></span><span class="r3-zm"><button type="button" data-zm="1.18" aria-label="Zoom out" title="Zoom out"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg></button><button type="button" data-zm=".85" aria-label="Zoom in" title="Zoom in"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg></button></span></div></div>
   <div class="r3-h" aria-hidden="true">${Q.phone?'Tap':'Click'} again to show the controls</div>
   <div class="r3-l" role="status">${o.road?'Building the road…':'Building the line…'}</div>`;
  document.body.appendChild(root);const $=s=>root.querySelector(s),cv=$('canvas');
  let R;try{R=new WebGLRenderer({canvas:cv,antialias:!Q.saver,powerPreference:Q.saver?'low-power':'default'});}catch(e){root.remove();throw e;}
  const US0=o.unit?ulook(o.unit):null,hsr=o.hsr||null,RD=o.road||null,EV=o.metro||hsr?10.4:0,TL0=RD?0:US0?US0.n*(US0.L+HG):o.rake?(o.rake.cars.length+1)*(HL+HG)+LL:16*(CL+CG),GB=RD?-.3:-.9-EV,GX=RD?XSR:XS,US=US0;let PLH=RD?45:Math.max(o.metro?62:130,Math.min(o.rake&&o.rake.goods?170:300,TL0/2+9));const PLW=PLH;if(US)US.c=o.unit.c;const dens=Q.saver?.35:Q.phone?.65:1,AH0=Q.saver?720:1200,BH0=Q.saver?360:600;let AH=AH0,BH=BH0;
  if(RD){RD.K=V64[RD.kind]||V64.ord;RD.truck=!!RD.K.truck;RD.city=/city/.test(RD.kind);}
  shape(o.livery&&o.livery.vb&&!o.rake&&!o.unit?'vb':hsr&&hsr.nose,hsr&&!hsr.semi,hsr&&hsr.dd);R.outputColorSpace=SRGBColorSpace;R.shadowMap.enabled=!Q.saver;R.shadowMap.type=PCFShadowMap;
  const sc=new Scene(),cam=new PerspectiveCamera(50,1,.3,4200);sc.fog=new Fog('#bcd3e6',220,Q.saver?680:1080);

  /* lights and sky */
  const hemi=new HemisphereLight('#dcebff','#8b8468',1.5),sun=new DirectionalLight('#fff2dc',2.6),spot=new SpotLight('#fff3d6',0,220,.27,1,1);sc.add(hemi,sun,sun.target,spot,spot.target);
  if(!Q.saver){const z=Q.phone?1024:2048;sun.castShadow=true;sun.shadow.mapSize.set(z,(z)*2);sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;sun.shadow.camera.near=10;sun.shadow.camera.far=700;}
  const far71=Q.saver?null:new DirectionalLight('#000000',0),cam71=new PerspectiveCamera(1,1,.01,.02);let at71=null;if(far71){const z=Q.phone?1024:2048,h=far71.shadow,k=600;far71.castShadow=true;h.mapSize.set(z,z);h.bias=-.0012;h.normalBias=.5;h.autoUpdate=false;Object.assign(h.camera,{near:10,far:1700,left:-k,right:k,bottom:-k,top:k});h.camera.updateProjectionMatrix();sc.add(far71,far71.target);cam71.position.set(0,9e4,0);cam71.lookAt(0,1e5,1);}
  /* the wide picture is redrawn only when the view has moved 45 m, a new stretch of land is built or the sun has turned; the train and people are left out of it */
  function wide71(){if(!far71)return;const d=(sun.position.clone().sub(sun.target.position)).normalize(),n=sc.children.reduce((a,x)=>a+(x.userData.ch71?x.id:0),0);if(at71&&at71.n===n&&at71.p.distanceTo(cT)<45&&at71.d.dot(d)>.99995)return;at71={n,p:cT.clone(),d};far71.target.position.copy(cT);far71.position.copy(cT).addScaledVector(d,800);far71.shadow.needsUpdate=true;const hid=sc.children.filter(x=>x.visible&&!x.isLight&&!x.userData.ch71);hid.forEach(x=>x.visible=false);sun.shadow.autoUpdate=false;R.render(sc,cam71);sun.shadow.autoUpdate=true;hid.forEach(x=>x.visible=true);}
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
  const ridge=(()=>{const g=new BufferGeometry(),n=180,p=[],ix=[];for(let i=0;i<=n;i++){const a=i/n*6.2832;p.push(Math.sin(a)*1500,-14,Math.cos(a)*1500,Math.sin(a)*1500,.2+fbm(Math.cos(a)*5+20,Math.sin(a)*5+20),Math.cos(a)*1500);if(i<n){const q=i*2;ix.push(q,q+1,q+2,q+1,q+3,q+2);}}
    g.setAttribute('position',new Float32BufferAttribute(p,3));g.setIndex(ix);const m=new Mesh(g,new MeshBasicMaterial({color:'#88aaaa',fog:false,side:DoubleSide,depthWrite:false}));m.frustumCulled=false;m.renderOrder=-8;return m;})(),
  snowy=(()=>{const q=ridge.geometry.attributes.position.array,p=[],ix=[],n=180;for(let i=0;i<=n;i++){const x=q[i*6],z=q[i*6+2],h=q[i*6+4],y=.6+.07*noise(i*1.3,5);p.push(x*.999,Math.min(h,y),z*.999,x*.999,Math.max(h,y*0+Math.min(h,y)),z*.999);if(i<n){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2);}}
    const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(p,3));g.setIndex(ix);const m=new Mesh(g,new MeshBasicMaterial({color:'#ffffff',fog:false,side:DoubleSide,depthWrite:false}));m.frustumCulled=false;m.renderOrder=-7;m.visible=false;return m;})();sc.add(ridge,snowy);

  /* materials */
  const btx=ballastTex(),gtx=glowTex(),mLand=new MeshLambertMaterial({vertexColors:true}),mGlow=new MeshBasicMaterial({vertexColors:true}),mBal=new MeshLambertMaterial({map:btx}),mWire=new LineBasicMaterial({color:'#3a4048'}),
    mTrain=new MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.08}),mTw=new MeshBasicMaterial({vertexColors:true,transparent:true,blending:AdditiveBlending,depthWrite:false,fog:false}),mGlass=new MeshStandardMaterial({vertexColors:true,roughness:.07,metalness:.35}),mLed=new MeshBasicMaterial({color:'#ffffff'}),tailOff=new MeshBasicMaterial({color:'#4a1a1c'}),mHalo=new PointsMaterial({map:gtx,color:'#ffe3a8',size:5,transparent:true,blending:AdditiveBlending,depthWrite:false}),
    mSpill=new MeshBasicMaterial({color:'#ffca7a',transparent:true,opacity:0,blending:AdditiveBlending,depthWrite:false}),lampF=new MeshBasicMaterial({color:'#ffffff'}),mTun=new MeshBasicMaterial({vertexColors:true,side:DoubleSide}),lampR=new MeshBasicMaterial({color:'#ff3333'}),mTail=new MeshBasicMaterial({color:'#ff3333'}),mAmb=new MeshBasicMaterial({color:'#b0641c'}),mSign=[];
  btx.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());

  if(!Q.saver){const e=envTex();mTrain.envMap=mGlass.envMap=e;mTrain.roughness=.34;}

  /* ---- route ---- */
  let rbs=[[-1e9,'nh2']],mSide=null,rtT='',key='',M=1000,stS=[],OVX=0,OVT=0,OVV=0,OVS=0,psS=[],LNS=null,MR=0,SW73=[],rg=[],br=[],tn=[],gt=[],marks=[],seed=0;
  /* M: 3D metres for one app km. 1000, unless the quest is so short that the ride runs faster than a real train could. */
  /* v73 station kinds: a small halt, a mid station with a loop line, a big junction and a terminus with more lines and an island platform */
  const GN73=/Mumbai|CSMT|Pune|Delhi|Howrah|Kolkata|Chennai|Bengaluru|Bangalore|Hyderabad|Secunderabad|Ahmedabad|Nagpur|Lucknow|Kanpur|Jaipur|Bhopal|Surat|Vadodara|Patna|Varanasi|Prayagraj|Agra|Thane|Dadar|Kalyan|Nashik|Solapur|Madgaon|Guwahati|Indore|Vijayawada|Itarsi|Jhansi|Gwalior|Ludhiana|Amritsar|Chandigarh|Coimbatore|Madurai|Ernakulam|Mangaluru|Bhubaneswar|Junction|Central|Terminus/;
  const tp73=(t,k,n)=>!t.ps&&(k===0||k===n-1)?'term':GN73.test(t.en)?'giant':t.ps?(hash(t.s|0,5)<.35?'mid':'small'):'mid';
  const LX73={small:[],mid:[-4.7],giant:[-4.7,14.8,19.5],term:[-4.7,14.8,19.5]},PL73={small:[[-6.6,-1.78,1],[6.48,9.6,0]],mid:[[-12.6,-6.48,1],[6.48,14.2,0]],giant:[[-14.6,-6.48,1],[6.48,13.02,2],[21.28,30,0]],term:[[-16.6,-6.48,1],[6.48,13.02,2],[21.28,30,0]]};
  /* v81: where the line ends. TE: the rails stop at these two places (dead-end stations), else far away. SH81: the ride goes up and down the same line, so at the end the train turns back.
     HE81: metres of engine that must go round to the other end, 0 when there is a cab at both ends */
  const TE=[-1e9,1e9],DEAD81=/CSMT|Chhatrapati|Churchgate|Mumbai Central|LTT|Lokmanya|Bandra Terminus|Howrah|Chennai Central|Kolhapur|Khopoli|Sainagar|Dehradun|Kanniyakumari|Kanyakumari|Matheran|JNPT|Rameswaram|Udagamandalam|Ooty|Shimla|Darjeeling|Puri$/i,XA81=8,XB81=58,UT81=RD&&!RD.truck?76:96;
  let SH81=false,HE81=0,T81=null,UZ81=null;const eo81=t=>t.eo||(t.ph||PLH)+35;
  const ex81=(q,x,m=0)=>UZ81?q>UZ81[0]-m&&q<UZ81[1]+m&&x>UZ81[2]-m&&x<0:!RD&&!EV&&(q>TE[1]-3-m&&q<TE[1]+92+m||q<TE[0]+3+m&&q>TE[0]-92-m)&&Math.abs(x-3)<44+m;
  function ends81(){SH81=!!G.lp;HE81=RK&&!RK.rear&&SH81?LE:0;TE[0]=-1e9;TE[1]=1e9;T81=null;UZ81=null;const n=stS.length-1;if(n<1)return;
    if(RD){const e=stS[n],x=SH81&&bus81(e.s);if(x&&x.xs<x.x0-1)UZ81=[e.s+42,e.s+UT81+x.R+6,x.xs-4.5];return;}
    [[0,-1],[n,1]].forEach(([k,d],j)=>{const t=stS[k],rr=HE81>0&&!EV;t.end=0;if(rr){t.rr=1;t.eo=Math.max(t.ph+35,TL/2+XB81+HE81+9);}if(EV||DEAD81.test(t.en)){t.end=d;t.D=Math.max(t.ph+12,rr?TL/2+XB81+HE81+16:TL/2+(EV?28:20));TE[j]=t.s+d*t.D;}});
    gt=gt.filter(q=>q>TE[0]+60&&q<TE[1]-60);}
  /* v83: where buses end their trip. Big bus stations have their own yard: the bus comes in, sets people down at the island platform, turns inside and loads at the other face of it.
     City buses, and buses that only stop beside a town street, have a stop on both sides of the road: people get off on this side, the bus takes the U-turn, and those going back wait across the road */
  const BIG83=/swargate|pune|shivaji ?nagar|nagpur|solapur|kolhapur|nashik|cbs|sambhajinagar|aurangabad|mumbai central|parel|borivali|panvel|thane|kalyan|ahilyanagar|ahmednagar|satara|sangli|latur|nanded|amravati|akola|ratnagiri|chiplun|mahabaleshwar|pandharpur|shirdi|baramati|alibag|hyderabad|bengaluru|indore|ahmedabad|surat|panaji|chennai|delhi|kochi|varanasi|amritsar|kolkata|jammu|siliguri|srinagar|guwahati|bus stand|depot/i;
  const end83=t=>t===stS[0]||t===stS[stS.length-1],rs83=t=>{if(t.rs==null)t.rs=!!RD&&!RD.city&&!RD.truck&&stK(t)==='bus'&&end83(t)&&!BIG83.test(t.en)&&rd(t.s).ty==='city'?1:0;return t.rs;},
    op83=t=>!!RD&&!RD.truck&&stK(t)==='bus'&&(!!RD.city||!!rs83(t))&&rd(t.s).ty==='city'&&!tunAt(t.s,40)&&river(t.s+16)<.02,uc83=()=>10+TL/2,bay83=t=>rs83(t)?3.3:0;
  const yard73=t=>RD&&stK(t)==='bus'&&!RD.city&&!rs83(t),yt83=t=>yard73(t)&&end83(t);
  /* the long halt at the end of the line: down to a (people off), driving round to b, then loading till the end */
  const tl83=W=>{const a=clamp(W*.2,5,20);return[a,Math.max(a+6,W-clamp(W*.27,5,26))];};
  function lazy73(){if(LNS)return;LNS=[];SW73=[];let T=200;try{T=TL;}catch(e){}
    if(!EV)stS.forEach((t,k)=>{const stop=!G.stops||G.stops[k];if(RD){if(stop&&yard73(t))LNS.push([t.s-58,t.s-26,t.s+8,t.s+40,-16]);else if(stop&&rs83(t))LNS.push([t.s-60,t.s-24,t.s+9,t.s+44,-3.3]);else if(stop&&stK(t)!=='toll'&&!RD.city)LNS.push([t.s-60,t.s-24,t.s+9,t.s+45,-10.5]);/* v77 food malls, dhabas and lorry halts: off the road, into the forecourt */return;}const IN=Math.max(t.ph,T+20,t.rr?t.eo-35:0);t.in=IN;t.lx=0;if(LX73[t.tp].length>1){t.lx=180;for(let q=35;q<=220;q+=12)for(const w of[t.s-IN-q,t.s+eo81(t)-35+q])if(w>TE[0]&&w<TE[1])if(tunAt(w,14)||river(w)>.02)t.lx=0;}
      /* v77: at a big station we do not always come in on platform 1: about half of them send us over the other main line to platform 3, on the island */
      t.p3=0;if(stop&&t.lx&&hash(Math.round(t.s),29)<.55&&!stS.concat(psS).some(o=>o!==t&&Math.abs(o.s-t.s)<IN+t.ph+720)){t.p3=1;for(let q=215;q<=330;q+=12)for(const w of[t.s-IN-q,t.s+eo81(t)-35+q])if(w>TE[0]&&w<TE[1])if(tunAt(w,14)||river(w)>.02)t.p3=0;}
      if(t.p3){const a=t.end<0?-1e8:t.s-IN-35,e=t.end>0?1e8:t.s+eo81(t);LNS.push([a-270,a-190,e+190,e+270,4.7,t]);}else if(stop&&LX73[t.tp].length){const a=t.end<0?-1e8:t.s-IN-35,e=t.end>0?1e8:t.s+eo81(t);LNS.push([a-60,a,e,e+60,-4.7]);}});
    if(!RD&&!EV)for(const t of stS.concat(psS))if(t.tp!=='small')SW73.push([t.s-(t.in||t.ph)-110-(t.lx||0),t.s+eo81(t)+75+(t.lx||0),t.tp==='mid'?17:33,t.tp==='mid'?15:19]);}
  /* which line the train is on: 0 is the main line; at a station it stops at it crosses over to the loop, and back out after */
  /* v77: the side tracks of a station. Each leaves another track (x=O) at a turnout and runs to its own place (x=X). ins: [from,to] of the turnout before the platforms, out: after them */
  function yard77(t){lazy73();if(t.yd)return t.yd;const IN=t.in||t.ph||PLH,a=t.s-IN-35,e=t.s+eo81(t),L=t.lx;const V=[-1e9,-1e9],Z=[1e9,1e9+60],i3=[a-270,a-190],o3=[e+190,e+270],XO=t.p3?[{X:4.7,O:0,i:i3,o:Z,xo:1},{X:0,O:4.7,i:V,o:i3,xo:1},{X:0,O:4.7,i:o3,o:Z,xo:1},{X:4.7,O:0,i:V,o:o3,xo:1}]:[];/* the crossovers between the two main lines */return t.yd=(LX73[t.tp]||[]).map(X=>{if(X<9)return{X,O:0,i:[a-60,a],o:[e,e+60]};if(!L)return{X,O:4.7,i:[a-60,a],o:[e,e+60]};return X>17?{X,O:14.8,i:[a-60,a],o:[e,e+60]}:{X,O:4.7,i:[a-180,a-60],o:[e+60,e+180]};}).concat(XO).filter(y=>!(y.xo&&(t.end>0&&(y.i===o3||y.o===o3)||t.end<0&&(y.i===i3||y.o===i3)))).map(y=>y.xo?y:t.end>0?{...y,o:Z}:t.end<0?{...y,i:V}:y).concat(t.rr?rr81(t,V,Z):[]);}
  /* v81: two crossovers past the ends of the standing train, to the next line and back, so the engine can go round it */
  const lane81=t=>t.p3?14.8:-4.7;function rr81(t,V,Z){const A=lane81(t),N=A+4.7,H=TL/2,f=[t.s+H+XA81,t.s+H+XB81],r=[t.s-H-XB81,t.s-H-XA81];return[{X:A,O:N,i:f,o:Z,xo:1},{X:N,O:A,i:V,o:f,xo:1},{X:N,O:A,i:r,o:Z,xo:1},{X:A,O:N,i:V,o:r,xo:1}];}
  const clr77=t=>!t.ps||!tunAt(t.s,t.ph)&&river(t.s)<.02&&river(t.s-t.ph)<.02&&river(t.s+t.ph)<.02,yds77=(a,e)=>{lazy73();return RD||EV?[]:stS.concat(psS).filter(t=>t.tp!=='small'&&t.s-(t.in||t.ph||PLH)-100-(t.lx||0)-(t.p3?110:0)<e&&t.s+eo81(t)+65+(t.lx||0)+(t.p3?110:0)>a&&clr77(t));};
  const at77=(y,q)=>q<y.i[0]||q>y.o[1]?null:y.O+(y.X-y.O)*(q<y.i[1]?smooth(y.i[0],y.i[1],q):q>y.o[0]?1-smooth(y.o[0],y.o[1],q):1);
  /* where an overhead-wire mast can stand at s without being in the way of a side track */
  const mx77=(q,x,d)=>{const X=[];for(const t of yds77(q-1,q+1))for(const y of yard77(t)){const v=at77(y,q);if(v!==null)X.push(v);}const ok=m=>X.every(v=>Math.abs(v-m)>2);if(ok(x))return x;for(const m of d?[8,13.6,17.15,22.4]:[-3.3,-7.2,-9.3])if(ok(m))return m;return x;};
  function LN(q){lazy73();let v=0;for(const w of LNS)if(q>w[0]&&q<w[3])if(w[5])return 4.7*smooth(w[0],w[1],q)*(1-smooth(w[2],w[3],q))+10.1*smooth(w[1]+10,w[1]+130,q)*(1-smooth(w[2]-130,w[2]-10,q));else v=Math.min(v,w[4]*smooth(w[0],w[1],q)*(1-smooth(w[2],w[3],q)));return v;}
  function th73(g,t){if(/CSMT|Chhatrapati|Victoria/i.test(t.en))return{k:'city',st:'gothic',wall:'#cdb38a',roof:'#5f7f63',pv:'#c9c2b4',cn:'#6b4f3a'};
    if(t.tp==='term'||t.tp==='giant'&&/Central|Howrah|Junction|Jn\b/i.test(t.en))return{k:'city',st:'colonial',wall:'#b4553a',roof:'#6e3b2a',pv:'#c9c2b4',cn:'#7a2e2e'};
    if(g&&g.cty)return{k:'city',st:'flat',wall:'#d9dde0',roof:'#46607a',pv:'#bdbdb8',cn:'#2f6f8f'};
    if(of(g,'sea')>.2||of(g,'lag')>.2)return{k:'coast',st:'tile',wall:'#b5553a',roof:'#9a3b26',pv:'#c4b59c',cn:'#8a3a2a',rise:3.8};
    if(of(g,'mt')>.25||g&&g.hs>1.6)return{k:'hill',st:'hill',wall:'#8b7a66',roof:'#3f6b4a',pv:'#b9b2a6',cn:'#3f6b4a',rise:4.5};
    if(g&&g.ex&&g.ex.some(e=>e[0]==='camel'))return{k:'desert',st:'desert',wall:'#d8a866',roof:'#c08a4a',pv:'#d6c3a0',cn:'#b5743a'};
    return{k:'plain',st:'tile',wall:'#f0e4c8',roof:'#a6492f',pv:'#c9c2b4',cn:'#5b7f9d',rise:3};}
  const K73=['chai','vada','fruit','snack','juice','books'];
  function stalls73(t){if(RD){if(yard73(t))return(yt83(t)?[18,25,32,39]:[12,20,28,36]).map((d,i)=>({q:t.s+d,x:yt83(t)?-33:-29,y:0,k:['vada','chai','snack','fruit'][i]}));const k=stK(t);return k==='food'||k==='truck'?[{q:t.s-7,x:-21.5,y:0,k:'chai'},{q:t.s+5,x:-21.5,y:0,k:'vada'}]:[];}
    const n={small:0,mid:3,giant:5,term:6}[t.tp]||0,P=PL73[t.tp][0],PH=t.ph||PLH,o=[];for(let i=0;i<n;i++)o.push({q:t.s<1?t.s+15+(PH-25)*(i+.5)/n:t.s-PH*.85+(PH*.85+70)*(i+.5)/n,x:P[0]+1.5,y:.82,k:K73[((hash(t.s|0,i+70)*6|0)+i)%6]});return o;}
  /* a food stall facing +x: a tea or vada pav cart under an umbrella, a fruit cart, a juice cart, a snack kiosk or a bookstall */
  function stall73(b,g,f,k,r){const wd=col('#8a5a35'),st=col('#c9c9c9'),C=h=>col(h);
    if(k==='snack'||k==='books'){const K=k==='books'?C('#2e6b3f'):C('#c0392b');b.box(f,-1,1,0,2.3,-1.4,1.4,C('#efe6d0'));b.box(f,-1.1,1.25,2.3,2.55,-1.55,1.55,K);b.box(f,1,1.3,.9,1,-1.4,1.4,wd);b.box(f,1.02,1.04,2.32,2.52,-1.2,1.2,C('#f4f2ea'));
      if(k==='books')for(let z=-1.2;z<1.1;z+=.22)b.box(f,.85,1,1.1,1.35+hash(z*9|0,3)*.15,z,z+.18,C(pick(['#c0392b','#1f5fa8','#f2c230','#1e8449','#7a2e6a','#e8731f'],r)));
      else{g.box(f,1.01,1.02,1.2,2.1,-1.2,1.2,[1,.93,.75]);for(let z=-1.1;z<1.1;z+=.3)b.box(f,1.05,1.2,1,1.18,z,z+.2,C(pick(['#f2c230','#e8731f','#c0392b','#2f6f8f'],r)));}return;}
    const top={chai:'#1f5fa8',vada:'#c0392b',fruit:'#2f7d3a',juice:'#f2c230'}[k]||'#c0392b';b.box(f,-.6,.6,.75,.95,-1,1,wd);for(const z of[-.9,.9])for(const x of[-.5,.5])b.box(f,x-.04,x+.04,0,.75,z-.04,z+.04,st);
    b.box(f,-.05,.05,.95,2.3,-.05,.05,st);b.box(f,-1.1,1.1,2.3,2.4,-1.3,1.3,C(top));b.box(f,-.8,.8,2.4,2.5,-.9,.9,C(top));
    if(k==='chai'){b.box(f,-.2,.2,.95,1.4,.4,.8,C('#b8bcc2'));for(let z=-.6;z<.2;z+=.2)b.box(f,.3,.38,.95,1.05,z,z+.08,[.95,.85,.6]);}
    else if(k==='vada'){b.box(f,-.35,.35,.95,1.1,.2,.85,C('#2a2a2a'));b.box(f,-.25,.25,1.08,1.12,.3,.75,C('#d9a23a'));for(let z=-.8;z<0;z+=.18)b.box(f,.2,.36,.95,1.03,z,z+.14,C('#c98a2e'));}
    else if(k==='fruit'){for(let z=-.85;z<.8;z+=.34)for(const x of[-.3,.2])b.box(f,x-.2,x+.2,.95,1.12,z,z+.3,C(pick(['#e8731f','#f2c230','#c0392b','#5aa02c','#7a2e6a'],r)));}
    else{b.box(f,-.4,.1,.95,1.6,-.3,.4,C('#3f8a4a'));b.box(f,-.3,0,1.6,1.7,-.2,.3,C('#d0d0d0'));for(let z=.5;z<.9;z+=.15)b.box(f,.2,.3,.95,1.12,z,z+.1,[.85,.9,.4]);}}
  /* the station building, in the local style */

  /* v76 famous sights, placed by the names of the stations we stop at or pass. Far from the line, so they never get in the way.
     tw tower (city skyline), gate Gateway of India, link Bandra-Worli Sea Link, rock Duke's Nose, fort hill fort, tmp temple, lh lighthouse, via Konkan viaduct */
  let LM76=null,SP76=null;
  /* season palettes: summer fields turn straw and dusty, winter a little dry, monsoon deep green */
  function seaPal76(S){if(SP76===S)return;SP76=S;const T={summer:['#c2a865',.5,.28],winter:['#a7a46e',.2,.1],monsoon:['#2f8f35',.22,.15],post:['#4f9a40',.08,.05]}[S],mx=(h,t,a)=>{const x=parseInt(h.slice(1),16),y=parseInt(t.slice(1),16),c=k=>Math.round(((x>>k)&255)*(1-a)+((y>>k)&255)*a);return'#'+((1<<24)|(c(16)<<16)|(c(8)<<8)|c(0)).toString(16).slice(1);};
    for(const k in RG){const r=RG[k];if(!r.g0){r.g0=r.g&&r.g.slice();r.lf0=r.lf&&r.lf.slice();}if(r.g0)r.g=T&&k!=='desert'&&k!=='kashmir'?r.g0.map(h=>mx(h,T[0],T[1])):r.g0.slice();if(r.lf0)r.lf=T&&k!=='desert'?r.lf0.map(h=>mx(h,T[0],T[2])):r.lf0.slice();}}const LMR=[[/csmt|chhatrapati shivaji|mumbai cst|mumbai central|dadar|kurla|bandra|andheri|borivali|lokmanya|ltt|thane|vashi|panvel|navi mumbai/i,'mum'],[/^pune|shivajinagar|nagpur|nashik road|aurangabad|chh?atrapati sambhajinagar|kolhapur|solapur|hubballi|bengaluru|hyderabad|secunderabad|ahmedabad|surat|vadodara|delhi|indore|bhopal/i,'city'],
    [/csmt|chhatrapati shivaji maharaj t|mumbai cst/i,'gate'],[/dadar|bandra|mahim|matunga/i,'link'],[/khandala|lonavala|monkey hill/i,'rock'],[/sinhagad|raigad|satara|panhala|daund|ahmednagar|ahilyanagar|solapur|malavli|kamshet|mangaon|kolad|roha|shivneri|junnar|pratapgad|vasai|ratnagiri/i,'fort'],
    [/shirdi|sainagar|pandharpur|kolhapur|tuljapur|nashik|trimbak|jejuri|alandi|dehu|ganagapur|akkalkot|parli|ujjain|tirupati|dwarka|somnath|varanasi|haridwar/i,'tmp'],[/ratnagiri|alibag|vengurla|malvan|dahanu|murud|harihareshwar|madgaon|margao|karwar|udupi|mangaluru|mangalore|thivim|kumta|bhatkal/i,'lh'],
    [/sangameshwar|ratnagiri|chiplun|kankavli|rajapur|vaibhavwadi|khed|adavali|vilavade|kudal|sindhudurg|zarap/i,'via']];
  function lmk76(){if(LM76)return LM76;LM76=[];const ms=MR?-1:1,all=[...stS,...psS],used={};for(const t of all){const nm=t.en||'';for(const[re,k]of LMR){if(!re.test(nm))continue;const key=k+(k==='mum'||k==='city'?'':'');if(k!=='mum'&&k!=='city'&&used[k]!=null&&Math.abs(used[k]-t.s)<3000)continue;used[k]=t.s;const R=j=>hash((t.s|0)+k.length*977,j);
      if(k==='mum'||k==='city'){const N=k==='mum'?(Q.saver?12:24):(Q.saver?6:12);for(let i=0;i<N;i++){const sd=R(i*3)<.5?-1:1;LM76.push({k:'tw',s:t.s+(R(i*3+1)-.5)*900,x:ms*sd*(140+R(i*3+2)*300),h:k==='mum'?40+R(i*5+7)*110:25+R(i*5+7)*45,w:10+R(i*7+3)*12,c:R(i*11+5)});}}
      else if(k==='gate')LM76.push({k,s:t.s+(t.s<200?260:-120),x:ms*-170});else if(k==='link')LM76.push({k,s:t.s+150,x:ms*-420});else if(k==='rock')LM76.push({k,s:t.s+380,x:ms*260});
      else if(k==='fort')LM76.push({k,s:t.s+(R(1)-.5)*800,x:ms*(R(2)<.5?-1:1)*(300+R(3)*150)});else if(k==='tmp')LM76.push({k,s:t.s+(R(1)<.5?-1:1)*(t.ph||PLH)+(R(2)-.5)*80,x:ms*(R(3)<.5?-1:1)*(70+R(4)*40)});
      else if(k==='lh')LM76.push({k,s:t.s+(R(1)-.5)*600,x:ms*(of(regAt(t.s),'sea')>.2?1:-1)*(260+R(2)*120)});else if(k==='via')LM76.push({k,s:t.s+(R(1)<.5?-1:1)*(500+R(2)*500),x:ms*(R(3)<.5?-1:1)*(190+R(4)*80)});}}
    return LM76;}
  function lm76(c,b,g,s0,s1){if(RD&&false)return;for(const L of lmk76()){if(L.s<s0||L.s>=s1||!ok78(L.s,L.x,(L.w||14)/2+6))continue;const y0=Hd(L.s,L.x),f=frame(c,L.s,L.x,y0-1.5),C=col;{const w={tw:[L.w/2+.6,L.w/2+.6],gate:[4.4,13.4],tmp:[9,16],lh:[14,14]}[L.k];if(w){let lo=0;for(const a of[-1,1])for(const e of[-1,1])lo=Math.min(lo,Hd(L.s+e*w[1],L.x+a*w[0])-y0);if(lo<-.3)b.box(f,-w[0],w[0],lo-1,.4,L.k==='tmp'?-12:-w[1],w[1],C(L.k==='lh'?'#7a7262':'#a59a86'));}}/* a stone base down to the lowest corner of the ground */
      if(L.k==='tw'){const k=C(['#d9dde2','#b9c4cf','#e8e1d4','#9fb3c4','#cfd8d2'][L.c*5|0]),gl=C('#6f8aa3'),w=L.w/2;b.box(f,-w,w,0,L.h,-w,w,k);for(let y=4;y<L.h-3;y+=6)b.box(f,-w-.05,w+.05,y,y+2.2,-w-.05,w+.05,gl);b.box(f,-w*.6,w*.6,L.h,L.h+3,-w*.6,w*.6,k);if(L.c>.6)b.box(f,-.3,.3,L.h+3,L.h+12,-.3,.3,C('#d0d0d0'));}
      else if(L.k==='gate'){const k=C('#c9a77a'),d=C('#8a6a45');b.box(f,-4,4,0,8,-13,-6,k);b.box(f,-4,4,0,8,6,13,k);b.box(f,-4,4,8,17,-13,13,k);b.box(f,-3,3,17,20,-11,11,k);for(const z of[-11,-4,4,11])b.box(f,-1.4,1.4,20,25,z-1.4,z+1.4,k);for(const z of[-11,-4,4,11])b.box(f,-.8,.8,25,27,z-.8,z+.8,d);b.box(f,-4.2,4.2,0,1.2,-6,6,C('#4a5a68'));}
      else if(L.k==='link'){const k=C('#d6d6d0'),cb=C('#eeeeee');b.box(f,-2,2,0,9,-260,260,C('#a8a8a4'));b.box(f,-1.2,1.2,9,128,-2,2,k);b.box(f,-2.4,2.4,60,62,-3,3,k);for(let i=-8;i<=8;i++){if(!i)continue;const z=i*28;b.box(f,-.08,.08,9,9+Math.max(4,120-Math.abs(i)*12),z-.08,z+.08,cb);}}
      else if(L.k==='rock'){const o=frame(c,L.s,L.x,y0,.5),gy=gy77(c,L.s),r=rng((L.s|0)+77),gr=C('#5c7d42'),k=C('#6e6558'),N=20,R=[[2.1,0,0],[1.55,.24,0],[1.12,.52,4],[.72,.74,10],[.42,.9,20],[.13,1,34]].map(([m,t,dx])=>Array.from({length:N},(_,i)=>{const a=i/N*6.2832,u=m*(.88+r()*.24),p=at(o,Math.cos(a)*62*u+dx,0,Math.sin(a)*74*u),g=gy(p);return[p[0],t?Math.max(g+1,lerp(g,y0+150,t)):g-5,p[2]];}));
        for(let m=0;m<5;m++)for(let i=0;i<N;i++){const j=(i+1)%N;b.quad(R[m][j],R[m][i],R[m+1][i],R[m+1][j],shade(m<2?gr:m<3?mix3(gr,k,.6):k,.86+r()*.22));}for(let i=1;i<N-1;i++)b.up(R[5][0],R[5][i],R[5][i+1],R[5][0],k);}
      else if(L.k==='fort'){if([-92,-46,0,46,92].some(d=>river(L.s+d)>.02))continue;const o=frame(c,L.s,L.x,y0,0);o.gy=gy77(c,L.s,new Map());THING.fort(b,o,rng((L.s|0)+31));}
      else if(L.k==='tmp'){const k=C('#efe3c8'),r=C('#d88a3b');b.box(f,-9,9,0,2,-12,12,C('#cdbfa2'));b.box(f,-7,7,2,9,-10,4,k);b.gable(f,-7.5,7.5,9,3,-10.5,4.5,r,k);let w=6;for(let y=2,i=0;i<7;i++,y+=4){b.box(f,-w,w,y,y+4,4,4+w*2,i%2?k:C('#f6ecd6'));w*=.8;}b.box(f,-.8,.8,30,33,9,10.6,C('#c9a227'));b.box(f,-.08,.08,33,39,9.7,9.9,C('#5a4636'));b.box(f,-.04,.04,36.5,39,9.9,12.4,C('#ff8c1a'));}
      else if(L.k==='lh'){const w=C('#f4f4f0'),rd=C('#c8312b');b.box(f,-14,14,0,8,-14,14,C('#7a7262'));for(let i=0;i<8;i++){const r=4.2-i*.32;b.box(f,-r,r,8+i*4,12+i*4,-r,r,i%2?rd:w);}b.box(f,-2.2,2.2,40,43,-2.2,2.2,C('#fff6c0'));b.box(f,-2.6,2.6,43,44,-2.6,2.6,C('#333'));b.gable(f,-2.6,2.6,44,2,-2.6,2.6,rd,rd);}
      else if(L.k==='via'){const k=C('#bdb7aa'),d=C('#8f897c');for(let z=-190;z<=190;z+=38){b.box(f,-2.4,2.4,-70,48,z-2.4,z+2.4,k);{const g=Hd(L.s+z,L.x)-y0+1.5;b.box(f,-3.4,3.4,g-6,g+1.6,z-3.4,z+3.4,d);}}b.box(f,-3.2,3.2,48,51,-200,200,k);b.box(f,-3.2,-2.9,51,52.2,-200,200,d);b.box(f,2.9,3.2,51,52.2,-200,200,d);}}}
  /* v81: a dead-end station. Buffer stops with a red lamp on every track, a concourse across the platform ends, and the station building facing the trains, with the street and the town behind it */
  function head81(b,g,c,t,r,halo,own){const d=t.end,q0=t.s+d*t.D,X=EV?[0,4.7]:[...new Set([0,4.7,...(LX73[t.tp]||[])])],bx=(f,x0,x1,y0,y1,a,e,k)=>b.box(f,x0,x1,y0,y1,Math.min(-d*a,-d*e),Math.max(-d*a,-d*e),k),gl=(f,x0,x1,y0,y1,a,e,k)=>g.box(f,x0,x1,y0,y1,Math.min(-d*a,-d*e),Math.max(-d*a,-d*e),k),rd=col('#c8322b'),wh=col('#f1efe8'),st=col('#5a626c');
    for(const x of X){const f=frame(c,q0,x,0);for(const w of[-.84,.84]){bx(f,w-.09,w+.09,-.17,1.05,-1.5,-1.32,st);bx(f,w-.07,w+.07,-.1,.12,-1.4,.2,st);bx(f,w-.17,w+.17,.92,1.26,-1.86,-1.5,col('#23272c'));}for(let j=0;j<6;j++)bx(f,-1.35+j*.45,-.9+j*.45,.85,1.32,-1.5,-1.24,j&1?wh:rd);bx(f,-1.4,1.4,-.25,.5,-.6,.3,col('#a8a296'));bx(f,-.05,.05,1.32,2.1,-1.42,-1.32,st);bx(f,-.17,.17,1.9,2.3,-1.42,-1.24,col('#23272c'));gl(f,-.12,.12,1.96,2.22,-1.46,-1.42,[1,.16,.1]);}
    const tx=own(signTex(t.en,t.mr)),mt=own(new MeshLambertMaterial({map:tx,emissive:'#ffffff',emissiveMap:tx,emissiveIntensity:0})),sign=(dq,x,y,w)=>{mSign.push(mt);const f=frame(c,q0+d*dq,x,0),m=new Mesh(own(new PlaneGeometry(w,w*.3125)),mt);m.rotation.y=(d>0?0:Math.PI)-Math.atan2(f.rz,f.rx);m.position.set(f.x,y,f.z);c.g.add(m);};
    if(EV){const f=frame(c,q0,2.35,0),k=col('#cfcabf');bx(f,-5.85,5.85,-3.1,1.5,0,.35,k);bx(f,-5.85,5.85,1.5,1.62,-.05,.4,shade(k,1.07));sign(-.05,2.35,3,5);for(const x of[-2.3,2.3])bx(f,x-.07,x+.07,1.6,3.9,.05,.2,st);return;}
    const TH=th73(regAt(t.s),t),go=TH.st==='gothic',big=t.tp==='term',xa=big?-19:-15,xb=big?32:17,xm=(xa+xb)/2,W=(xb-xa)/2,k=col(TH.wall),Rf=col(TH.roof),f=frame(c,q0,xm,0),pv=col(TH.pv),D1=34,h=go?15:12;
    bx(f,-W,W,-1,.82,2.4,D1+1,pv);for(let j=0;j<Math.round(W/2.2);j++)for(let m=0;m<5;m++)if((j+m)&1)bx(f,-W+j*4.4,-W+j*4.4+4.4,.82,.828,3+m*6,9+m*6,shade(pv,.93));
    /* the concourse roof: high and light, on slim columns, lamps under it */
    for(let j=0;j<4;j++){const p=-8+j*12;b.gable(frame(c,q0+d*(p+6-3),xm,0),-W,W,9.4,1.3,-6,6,j&1?col('#dfe6ea'):col('#d5dde2'),col('#c4ccd2'));}
    for(const x of[-W+.6,-W*.36,W*.36,W-.6])for(const p of[10,26])bx(f,x-.2,x+.2,.8,9.4,p-.2,p+.2,col('#6d7780'));for(const p of[4,14,24])for(const x of[-W*.7,-W*.25,W*.25,W*.7]){gl(f,x-1.1,x+1.1,9.2,9.3,p-.14,p+.14,[1,.95,.82]);halo.push(...P(c,q0+d*p,xm+x,8.9));}
    /* the building */
    bx(f,-W-1,W+1,-1,h,D1,D1+17,k);const n=Math.floor(W*2/5);for(let i=0;i<n;i++){const x=-W+2.5+i*5;for(let y=.82;y<h-3;y+=4.3){const a=y<1;gl(f,x-1.3,x+1.3,y+(a?0:.9),y+3.1,D1-.05,D1,a?[.75,.6,.38]:r()<.75?[1,.88,.6]:[.3,.34,.4]);bx(f,x-1.55,x+1.55,y+3.1,y+3.45,D1-.3,D1,shade(k,1.15));}bx(f,x+2.3,x+2.7,.8,h,D1-.35,D1,shade(k,.88));}
    bx(f,-W-1.5,W+1.5,h,h+.6,D1-.6,D1+17.6,shade(k,1.12));
    if(go||TH.st==='colonial'){const T=(x,w,y,e)=>{bx(f,x-w,x+w,h,h+y,D1+1,D1+1+2*w,k);b.box(frame(c,q0+d*(D1+1+w),xm+x,0),-w-.3,w+.3,h+y,h+y+.4,-w-.3,w+.3,shade(k,1.15));for(let j=0;j<4;j++){const u=w*(1-j*.24);b.box(frame(c,q0+d*(D1+1+w),xm+x,0),-u,u,h+y+.4+j*e,h+y+.4+(j+1)*e,-u,u,Rf);}bx(f,x-.1,x+.1,h+y+4*e,h+y+4*e+2.4,D1+w+.9,D1+w+1.1,col('#c9a227'));};T(0,4.6,10,1.5);T(-W+2.4,2.6,5,1.1);T(W-2.4,2.6,5,1.1);if(go){T(-W*.5,1.7,3.5,.9);T(W*.5,1.7,3.5,.9);}gl(f,-1.7,1.7,h+4.6,h+8,D1+.9,D1+1,[1,.97,.85]);bx(f,-.09,.09,h+6.2,h+7.7,D1+.8,D1+.9,col('#22252a'));bx(f,0,1.1,h+6.12,h+6.3,D1+.8,D1+.9,col('#22252a'));}
    else for(let j=0;j<3;j++)bx(f,-W*.4+j*1.2,W*.4-j*1.2,h+.6+j*1.6,h+2.2+j*1.6,D1+2+j,D1+15-j,j&1?Rf:shade(k,1.05));
    sign(D1-.7,xm,8.1,9.5);
    /* people crossing the concourse, the street and the town behind */
    for(let j=0;j<(Q.saver?8:26);j++){const p=16+r()*17,x=(r()<.5?-1:1)*(6+r()*(W-7));person(b,frame(c,q0+d*p,xm+x,.82,r()*6.28),r);}
    bx(f,-W-14,W+14,-1.2,-.55,D1+17,D1+34,col('#46464b'));for(let j=-5;j<6;j++)bx(f,j*7-1.5,j*7+1.5,-.55,-.53,D1+25.4,D1+25.6,wh);
    for(let x=-W-12;x<W+8;){const w=9+r()*6,H=9+r()*17,kk=shade(col(pick(WALL,r)),.95+r()*.1);bx(f,x,x+w,-1.2,H,D1+38,D1+52,kk);for(let y=1;y<H-3;y+=3.4)gl(f,x+1,x+w-1,y+.9,y+2.2,D1+37.95,D1+38,r()<.6?[.95,.82,.55]:[.3,.34,.4]);x+=w+1.2;}}
  function bld73(b,g,c,t,xP,TH,r){const T=t.tp,D={small:[2.6,4,7],mid:[5.5,6,20],giant:[7,12,46],term:[9,15,64]}[T],big=T==='mid'&&TH.k==='city',W=D[0],h=big?11:D[1],L=big?34:D[2],f=frame(c,t.s-(T==='small'?6:18),xP-W-2.2,-.9),k=col(TH.wall),Rf=col(TH.roof),st=TH.st;
    b.box(f,-W,W,0,h,-L,L,k);const win=(y0,y1,dz)=>{for(let z=-L+2;z<L-2;z+=dz)for(let y=y0;y<h-y1;y+=3.6)pane(g,f,W+.04,1,y,y+1.9,z,z+Math.min(1.7,dz-1),r()<.8?1:.3);};
    if(st==='flat'){b.box(f,-W-.6,W+1.4,h,h+.5,-L-.6,L+.6,Rf);for(let y=1.2;y<h-1;y+=3.6)pane(g,f,W+.04,1,y,y+2.6,-L+1,L-1,r()<.8?1:.4);b.box(f,W,W+3.2,3.4,3.7,-8,8,Rf);}
    else if(st==='gothic'){b.gable(f,-W-.6,W+.6,h,4,-L-1,L+1,Rf,k);win(1.2,1.5,4);b.box(f,-5,5,h,h+9,-5,5,k);b.box(f,-3.6,3.6,h+9,h+12,-3.6,3.6,Rf);b.box(f,-2.2,2.2,h+12,h+14.5,-2.2,2.2,Rf);b.box(f,-.3,.3,h+14.5,h+17.5,-.3,.3,col('#c9a227'));
      for(const z of[-L+2,L-2,-L*.5,L*.5]){b.box(f,-1.3,1.3,h,h+6,z-1.3,z+1.3,k);b.box(f,-.7,.7,h+6,h+9.5,z-.7,z+.7,Rf);}b.box(f,W,W+3,3.6,4,-7,7,k);for(const z of[-6.5,-2,2,6.5])b.box(f,W+2.6,W+3,0,3.6,z-.3,z+.3,k);}
    else if(st==='colonial'){b.gable(f,-W-.6,W+.6,h,3.4,-L-1,L+1,Rf,k);win(1.2,1.5,4);b.box(f,-3.2,3.2,h,h+10,-3.2,3.2,k);b.gable(f,-3.6,3.6,h+10,2.6,-3.6,3.6,Rf,k);g.box(f,3.22,3.26,h+5,h+7.6,-1.3,1.3,[1,.97,.85]);b.box(f,W,W+3,3.6,4,-9,9,Rf);for(const z of[-8.5,-3,3,8.5])b.box(f,W+2.6,W+3,0,3.6,z-.3,z+.3,col('#efe6d0'));}
    else if(st==='desert'){b.box(f,-W-.3,W+.3,h,h+.5,-L-.3,L+.3,Rf);win(1.2,1.5,4);for(const z of[-L*.6,0,L*.6]){for(const[x,y]of[[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]])b.box(f,x-.15,x+.15,h+.5,h+2.4,z+y-.15,z+y+.15,k);b.box(f,-1.6,1.6,h+2.4,h+2.7,z-1.6,z+1.6,k);b.box(f,-1.1,1.1,h+2.7,h+3.5,z-1.1,z+1.1,Rf);b.box(f,-.5,.5,h+3.5,h+4,z-.5,z+.5,Rf);}}
    else if(st==='hill'){b.box(f,-W-.05,W+.05,0,1.4,-L-.05,L+.05,col('#7d7468'));b.gable(f,-W-.9,W+.9,h,TH.rise,-L-1.2,L+1.2,Rf,k);win(1.6,1.2,3.2);for(let z=-L;z<=L;z+=2)b.box(f,W+.02,W+.12,1.4,h,z-.06,z+.06,col('#5a4636'));}
    else{b.gable(f,-W-.9,W+.9,h,TH.rise||3,-L-1,L+1,Rf,k);win(1.2,1.5,4);if(T!=='small')b.box(f,W,W+1.1,h*.45,h*.45+.3,-L,L,col(TH.cn));}}
  function route(){swap81(0);LM76=null;seaPal76(G.sea||'');key=G.key;tint=-1;cw={i:-1,ti:-1e3,T:0};M=1000*Math.min(1,(hsr?320:RD?95:150)/(G.tot/Math.max(.01,G.Lh||1)));stS=G.st.map(x=>({s:x[2]*M,en:x[0],mr:x[1],tag:x[3]}));if(!RD){let gp=1e9;for(let i=1;i<stS.length;i++)gp=Math.min(gp,Math.abs(stS[i].s-stS[i-1].s));PLH=Math.min(PLW,Math.max(o.metro?62:130,gp*.4));}MR=!!G.rv&&!RD;LNS=null;stS.forEach((t,k)=>{t.tp=tp73(t,k,stS.length);t.ph=PLH;});psS=[];if(!RD&&!EV){let ls=-1e9;for(const x of G.pass||[]){const p={s:x[2]*M,en:x[0],mr:x[1],ps:1};if(p.s-ls<420||stS.some(t=>Math.abs(t.s-p.s)<PLH*2+300))continue;p.tp=tp73(p,-1,0);p.ph=Math.min(PLH,p.tp==='small'?60:p.tp==='mid'?100:PLH);psS.push(p);ls=p.s;}}if(RD){rbs=(G.rb&&G.rb.length?G.rb:[[0,'nh2']]).map(x=>[x[0]*M,RT64[x[1]]?x[1]:'nh2']);rbs[0][0]=-1e9;rcs=NaN;}rg=G.rg.map(x=>[x[0]*M,RG[RN[x[1]]||x[1]]||RG.plains]);
    /* tunnels and bridges keep clear of the platforms. Bridge: [start, end, depth, kind, name, run-in]; kind r river, m small river, v viaduct, a the great arch */
    const st=q=>stS.reduce((a,t)=>Math.abs(t.s-q)<Math.abs(a-q)?t.s:a,-1e9),cl=q=>{const t=st((q[0]+q[1])/2);if(t<q[0]+(q[1]-q[0])/2)q[0]=Math.max(q[0],t+PLH+(RD?75:190));else q[1]=Math.min(q[1],t-PLH-(RD?75:190));return q;};
    if(RD){const X=(G.rx||[]).map(x=>{const t=/tunnel|uwt/.test(x[2]),c=(x[0]+x[1])/2*M,L=clamp((x[1]-x[0])*M,t?170:x[2]==='bridge'?60:130,t?9e3:x[2]==='elev'?9e3:700);return[t,x,cl([c-L/2,c+L/2])];}).filter(q=>q[2][1]-q[2][0]>50);tn=X.filter(q=>q[0]).map(([,x,q])=>[q[0],q[1],(x[3]||'').split(' · ')[0],x[1]-x[0]]);
      br=X.filter(q=>!q[0]).map(([,x,q])=>{const w=x[2]==='bridge'||/river|creek|sea|setu|lake/i.test(x[3]||'');return[q[0],q[1],w?11:8,w?'c':'f',x[3]||'',w?50:110];}).sort((a,b)=>a[0]-b[0]);br=br.filter((b,i)=>!tn.some(t=>t[1]>b[0]-b[5]-40&&t[0]<b[1]+b[5]+40)&&!(i&&br[i-1][1]+br[i-1][5]+b[5]+10>b[0]));gt=[];}else{
    tn=(G.tn||[]).map(x=>{const c=(x[0]+x[1])/2*M,L=Math.max(170,(x[1]-x[0])*M);return cl([c-L/2,c+L/2,x[2],x[1]-x[0]]);}).filter(q=>q[1]-q[0]>120);
    br=(G.br||[]).filter(x=>!EV||x[2]).map(x=>{const n=x[3]||'',v=n&&n!=='Chenab Bridge',k=!x[2]?'m':!n?'r':v?'v':'a',L=k==='m'?clamp(x[1]*2000,24,60):v?x[1]*2000:clamp(x[1]*1000,160,900);return cl([x[0]*M-L/2,x[0]*M+L/2,{m:5,r:15,v:n==='Panval viaduct'?64:n==='Ehegaon viaduct'?55:n==='Bhor Ghat viaduct'?52:38,a:130}[k],k,n,k==='m'?14:k==='r'?70:k==='v'?90:220]);})
      .filter(b=>b[1]-b[0]>20&&!tn.some(t=>t[1]>b[0]-b[5]-30&&t[0]<b[1]+b[5]+30)).sort((a,b)=>a[0]-b[0]);
    gt=(G.gt||[]).map(x=>x*M).filter(q=>Math.abs(st(q)-q)>PLH+120&&!tn.some(t=>q>t[0]-90&&q<t[1]+90)&&!br.some(b=>q>b[0]-b[5]-30&&q<b[1]+b[5]+30));
    }G.rg.forEach((x,i)=>{const a=x[0]*M,e=(i+1<G.rg.length?G.rg[i+1][0]:G.tot)*M;if(e-a<500)return;if(x[1]==='subsea'){const q=cl([a+150,e-150,'Undersea tunnel',(e-a)/M]);if(q[1]-q[0]>200)tn.push(q);}else if(x[1]==='ocean'){const q=cl([a+120,e-120,15,'o','Sea bridge',90]);if(q[1]-q[0]>200){br=br.filter(b=>b[1]<q[0]-160||b[0]>q[1]+160);br.push(q);gt=gt.filter(y=>y<q[0]-150||y>q[1]+150);}}});
    tn=tn.filter(t=>!br.some(b=>b[3]==='o'&&t[1]>b[0]-140&&t[0]<b[1]+140));high77();rcs=NaN;lc=null;
    ends81();marks=[];lc=null;G.st.forEach((x,i)=>{if(x[0]==='Agra')marks.push([x[2]*M+700,-330,'taj'],[x[2]*M-900,-330,'taj']);});
    seed=hash(G.st.length,Math.round(G.tot*10))*1e6|0;chowks();
    {const e=G.st[G.st.length-1];if(mLed.map)mLed.map.dispose();mLed.map=ledTex(e[0],e[1]);mLed.needsUpdate=true;}
    $('[data-tk]').innerHTML=G.st.slice(1,-1).map(x=>`<u style="left:${(x[2]/G.tot*100).toFixed(2)}%"></u>`).join('');rtT=G.st[0][0]+' → '+G.st[G.st.length-1][0];$('[data-rt]').textContent=rtT;}
  /* [region, neighbour, how much of the neighbour 0–0.5] */
  const regAt=s=>{let i=0;while(i<rg.length-1&&rg[i+1][0]<=s)i++;const a=rg[i][1],n=rg[i+1],p=rg[i-1],T=280;
    if(n&&n[0]-s<T)return[a,n[1],.5*(1-(n[0]-s)/T)];if(p&&s-rg[i][0]<T)return[a,p[1],.5*(1-(s-rg[i][0])/T)];return[a,a,0];};
  const of=(g,k)=>lerp(g[0][k],g[1][k],g[2]);
  /* v77 the great valley viaducts: on the hill lines the train leaves the hillside and crosses a whole valley, 1 to 1.5 km long and about 100 m up. Clear of stations, tunnels and other bridges */
  function high77(){if(RD||EV)return;const HR=['hills','bhorghat','maval','caves','fort','raja','jambha','strawberry','straw','mount','kaas'].map(k=>RG[k]).filter(g=>g&&!g.lag&&!g.sea&&!g.vl);let last=-1e9,n=0;for(let i=0;i<rg.length&&n<4;i++){if(!HR.includes(rg[i][1]))continue;const e=i+1<rg.length?rg[i+1][0]:G.tot*M;for(let c=Math.max(rg[i][0],0)+900;c<e-900&&n<4;c+=150){if(c-last<9e3)continue;const L=1000+hash(Math.round(c/150),17)*500,run=230,h=L/2+run;
        if([-h-120,-h/2,0,h/2,h+120].some(d=>{const g=regAt(c+d);return of(g,'lag')+of(g,'sea')+of(g,'est')+of(g,'vl')>.01;})||c-h<400||c+h>G.tot*M-400||stS.concat(psS).some(t=>Math.abs(t.s-c)<h+TL+700)||tn.some(t=>t[1]>c-h-170&&t[0]<c+h+170)||br.some(b=>b[1]+b[5]>c-h-60&&b[0]-b[5]<c+h+60))continue;br.push([c-L/2,c+L/2,92+hash(Math.round(c/150),18)*30|0,'v','Sahyadri valley viaduct',run]);gt=gt.filter(q=>q<c-h-60||q>c+h+60);last=c;n++;}}br.sort((a,b)=>a[0]-b[0]);}
  /* what lies near s: tunnels, bridges, level crossings */
  let lc=null,lT=[],lB=[],lG=[];const loc=s=>{const k=Math.floor(s/100);if(k!==lc){lc=k;const a=k*100-240,e=a+580;lT=tn.filter(t=>t[1]>a&&t[0]<e);lB=br.filter(b=>b[1]+b[5]>a&&b[0]-b[5]<e);lG=gt.filter(q=>q>a&&q<e);}};
  const river=s=>{loc(s);let d=0;for(const b of lB)d=Math.max(d,smooth(b[0]-b[5],b[0]+b[5]*.12,s)*(1-smooth(b[1]-b[5]*.12,b[1]+b[5],s)));return d;};
  const tunAt=(s,m=0)=>{for(const t of tn)if(s>t[0]-m&&s<t[1]+m)return t;return null;};
  const crag=(a,c)=>{const p=1-Math.abs(2*noise(a,c)-1),q=1-Math.abs(2*noise(a*2.1+9,c*2.1+4)-1);return Math.pow(p*.68+q*.32,1.6);};
  /* height of the ground, metres from the rail top */
  function H(s,x,g){return H0(sh78&&K78?s-x*sh(s):s,x,g);}
  function H0(s,x,g){const xo=x;if(MR)x=4.7-x;g=g||regAt(s);loc(s);const a=Math.abs(x),rr=of(g,'r'),ll=of(g,'l'),sea=of(g,'sea'),mt=of(g,'mt'),tc=of(g,'tc'),lag=of(g,'lag');let y=GB,RX=0,q0=null;if(RD){q0=rd(s);RX=1-smooth(60,130,stD(s)[0]);}const xr=RD?q0.XR+2+6*RX:13,xl=RD?lerp(14,40,RX)-Math.min(0,q0.XL+6):31;
    if(x>xr)y+=smooth(xr,(rr>40?190:130)+xr-13,x)*rr*(.25+1.1*fbm(s/210,x/170+3));else if(x<-xl)y+=smooth(xl,ll<0?170:150,a)*ll*(.25+1.1*fbm(s/230+40,x/180));
    if(a>330)y+=smooth(330,820,a)*of(g,'far')*fbm(s/420+9,x/400)*(x>0?1-sea:1);
    if(mt&&a>95)y+=smooth(95,560,a)*mt*crag(s/560+(x<0?31:0),x/430+(x<0?17:0))*(x>0?1-sea:1);
    if(tc&&y>12){const q=y/42,f=Math.floor(q);y=lerp(y,(f+smooth(.45,.95,q-f))*42,tc);} // flat tops and cliff bands, as in the Sahyadri
    if(sea&&x>32){const z=RD?x-Math.max(0,q0.XR-22):x;y=lerp(y,-6-EV,smooth(34,60+14*noise(s/70,5),z)*sea);}
    if(lag&&x<-36)y=lerp(y,-4.5-EV,smooth(38,52+10*noise(s/60,8),a)*(1-smooth(150,175+30*noise(s/90,3),a))*lag);
    if(!(sea>.3&&x>30))for(const q of lG){const k=(1-smooth(7,34,Math.abs(s-q)))*(1-smooth(70,170,a));if(k)y=lerp(y,-.9-EV,k);}
    if(lB.length){const v=river(s);if(v){let D=15,O=0;for(const b of lB)if(s>b[0]-b[5]&&s<b[1]+b[5]){D=b[2];O=b[3]==='o';}y=lerp(y,-D+(a>300&&!O?6:0)+(D>20?a*.12*(.4+fbm(s/90,x/90)):0),v);}}
    for(const t of lT){const d=Math.max(t[0]-s,s-t[1]);if(d>130)continue;const f=1-.55*smooth(60,330,a),top=d<=0?17+Math.min(70,-d*.3)*(.45+fbm(s/90,x/90)):17,p=d<=0?1:1-smooth(0,130,d),u=lerp(y,Math.max(y,top*f),p);
      if(RD){const a0=q0.XL-2.5,a1=q0.XR+2.5;y=d<=0?u:x<a0?lerp(y,u,clamp((a0-x)/7)):x>a1?lerp(y,u,clamp((x-a1)/7)):y;}else y=d<=0?u:x<-6.4?lerp(y,u,clamp((-6.4-x)/7.6)):x>11.2?lerp(y,u,clamp((x-11.2)/6.8)):y;}
    const vl=of(g,'vl');if(vl&&x<-42)y=lerp(y,-150+60*fbm(s/160,x/120),vl*smooth(42,190,-x)*(1-smooth(480,820,-x)));
    const es=of(g,'est');if(es&&(x>-330))y=lerp(y,Math.min(y,-6-EV),es*(EV?1:smooth(13,24,Math.abs(x-2)))*(1-smooth(250,330,-x)));if(!RD&&!EV){lazy73();for(const w of SW73)if(s>w[0]&&s<w[1]){const k=smooth(w[0],w[0]+40,s)*(1-smooth(w[1]-40,w[1],s))*(1-smooth(w[2],w[2]+16,xo))*(1-smooth(w[3],w[3]+16,-xo));if(k)y=lerp(y,Math.min(y,GB),k);}}if(UZ81&&s>UZ81[0]-25&&s<UZ81[1]+25&&x<0){const k=smooth(UZ81[0]-25,UZ81[0],s)*(1-smooth(UZ81[1],UZ81[1]+25,s))*(1-smooth(-UZ81[2]+5,-UZ81[2]+22,-x));if(k)y=lerp(y,Math.min(y,-.35),k);}if(K78)for(const k of K78){const d=Math.abs(s-k.s);if(d<330){const f=(1-smooth(230,330,d))*(1-smooth(260,420,a));if(f)y=lerp(y,GB,f);}}return y;}

  /* ---- chunks of land ---- */
  const chunks=new Map();let gRot=null;
  function P(c,s,x,y){if(K78){pth(s);return[pX+x*pC-c.cx,y,pZ+x*pS-c.cz];}const d=Cd(s),n=Math.hypot(1,d);return[Cx(s)-c.cx+x/n,y,-(s-c.s0)+x*d/n];}
  /* v77: the height of the land as it is drawn (flat facets between grid points), so things far from the line stand on it and never hang above it */
  function Hd(s,x,T){if(K78)return H(s,x);const X=GX;let j=0;while(j<X.length-2&&X[j+1]<x)j++;const q=CH/ST,k=Math.floor(s/q),u=clamp((x-X[j])/(X[j+1]-X[j])),w=s/q-k,h=(m,n)=>{const e=m*64+n;if(T&&T.has(e))return T.get(e);const y=H(m*q,X[n]);if(T)T.set(e,y);return y;},a=h(k,j),e=h(k+1,j+1);if(w<=u){const d=h(k,j+1);return a+u*(d-a)+w*(e-d);}const f=h(k+1,j);return a+w*(f-a)+u*(e-f);}
  function gy77(c,s0,T){return p=>{let e=0,m=1e9;for(let i=-32;i<=32;i++){const n=P(c,s0+i*5,0,0),d=K78?Math.hypot(n[0]-p[0],n[2]-p[2]):Math.abs(n[2]-p[2]);if(d<m){m=d;e=s0+i*5;}}const a=P(c,e,0,0),z=P(c,e,1,0),x=(p[0]-a[0])*(z[0]-a[0])+(p[2]-a[2])*(z[2]-a[2]);return Hd(e+((p[0]-a[0])*(z[2]-a[2])-(p[2]-a[2])*(z[0]-a[0])),x,T);};}
  function frame(c,s,x,y,rot=0){const p=P(c,s,x,y),a=(K78?hd78(s):Math.atan2(Cd(s),1))+rot;return{c,x:p[0],y:p[1],z:p[2],rx:Math.cos(a),rz:Math.sin(a)};}
  /* a strip along the track between two points of its cross-section; right-to-left faces up */
  function sweep(b,c,s0,s1,A,E,k,step=15){const n=Math.max(1,Math.ceil((s1-s0)/step));for(let i=0;i<n;i++){const a=lerp(s0,s1,i/n),e=lerp(s0,s1,(i+1)/n);b.quad(P(c,e,...A),P(c,e,...E),P(c,a,...E),P(c,a,...A),k);}}
  const mk0=col('#8d959e');
  /* ---- roads (v64): the cross-section at s, and everything built beside it ---- */
  const prof=A=>{const R=A.n*A.w-A.w/2,O=R+A.m;return[-A.w/2,R,O,O+A.n*A.w,A.l,A.w];};
  let rcs=NaN,rcv=null;function rd(s){if(s===rcs)return rcv;let i=0;while(i<rbs.length-1&&rbs[i+1][0]<=s)i++;const A=RT64[rbs[i][1]],n=rbs[i+1],p=rbs[i-1];let E=A,t=0;
    if(n&&n[0]-s<40){E=RT64[n[1]];t=.5*(1-(n[0]-s)/40);}else if(p&&s-rbs[i][0]<40){E=RT64[p[1]];t=.5*(1-(s-rbs[i][0])/40);}
    const a=prof(A),e=t?prof(E):a,v=a.map((x,k)=>lerp(x,e[k],t));rcs=s;return rcv={L:v[0],OR:v[1],OL:v[2],OE:v[3],sh:v[4],w:v[5],A,ty:rbs[i][1],XL:v[0]-v[4],XR:v[3]+v[4],t};}
  const stD=s=>{let q=1e9,w=null;for(const t of stS){const d=Math.abs(t.s-s);if(d<q){q=d;w=t;}}return[q,w];};
  const stK=t=>/toll/i.test(t.en)||!RD.city&&/check ?naka/i.test(t.en)?'toll':RD.truck?'truck':t.tag||/mall|dhaba|food/i.test(t.en)?'food':'bus';
  /* ===== v78: chowks. On a city bus the route is straight streets joined by real 90° corners, with some crossroads we drive straight over.
     sg78: the pieces of the way (straight or arc); CK: the chowks. Every other ride keeps its old gentle curve (K78 stays null).
     Turns alternate left and right, so the streets climb like a staircase and never meet again; all corner lines of the ground are then parallel and the land tiles without folds. */
  const XM78=5.45,HW78=7.45,ZN78=26,CR78=12;
  let CK=[],sg78=[],si78=0,sh78=0,V78=1,pX=0,pZ=0,pC=1,pS=0;
  function pth(q){if(!K78){const d=Cd(q),n=Math.hypot(1,d);pX=Cx(q);pZ=-q;pC=1/n;pS=d/n;return;}
    let i=si78;while(i>0&&q<sg78[i].s)i--;while(i<sg78.length-1&&q>=sg78[i+1].s)i++;si78=i;const g=sg78[i],u=q-g.s;
    if(!g.t){pC=g.c;pS=g.n;pX=g.X+u*g.n;pZ=g.Z-u*g.c;return;}const h=g.h+u/g.R*g.t;pC=Math.cos(h);pS=Math.sin(h);pX=g.X+(g.c-pC)*g.R*g.t;pZ=g.Z+(g.n-pS)*g.R*g.t;}
  const hd78=q=>{pth(q);return Math.atan2(pS,pC);},hav=(q,a,e)=>{if(!K78)return hd78(q);let h=0;for(let i=0;i<9;i++)h+=hd78(q+lerp(a,e,i/8));return h/9;};
  const inZ=(q,m=0)=>{for(const k of CK)if(Math.abs(q-k.s)<k.z+m)return k;return null;},st78=k=>{const S=stall64(k);return S&&inZ(S.s,4)?null:S;};
  /* the ride slows down for each turn and makes the time up on the straight either side: D route metres from the corner in the app are F(D) metres here */
  const cb78=(d,w)=>{const x=clamp(d,-w,w);return x/2+w/6.28319*Math.sin(Math.PI*x/w);},SL78=.8,F78=d=>d-SL78*(cb78(d,45)-.3*cb78(d,150));
  function go78(g){V78=1;for(const k of CK)if(k.t&&Math.abs(g-k.s)<150){const d=g-k.s;V78=Math.max(.2,(F78(d+.5)-F78(d-.5)));return k.s+F78(d);}return g;}
  const lim78=q=>{let v=99;for(const k of CK)if(k.t)v=Math.min(v,Math.sqrt(36+3.4*Math.max(0,Math.abs(q-k.s)-k.z)));return v;},tz78=(q,m)=>{for(const k of CK)if(k.t&&Math.abs(q-k.s)<k.z+m)return true;return false;};
  function chowks(){CK=[];sg78=[];si78=0;sh78=0;V78=1;K78=null;if(!RD||!RD.city||tn.length||M<250)return;const E=G.tot*M,sd=seed|0,
      flat=q=>[-230,-120,0,120,230].every(d=>{const g=regAt(q+d);return rd(q+d).ty==='city'&&of(g,'sea')+of(g,'lag')+of(g,'est')+of(g,'vl')<.03&&of(g,'r')<20&&Math.abs(of(g,'l'))<20;}),
      ok=q=>q>210&&q<E-210&&!stS.some(t=>Math.abs(t.s-q)<(stK(t)==='toll'?260:200))&&!br.some(b=>q>b[0]-b[5]-170&&q<b[1]+b[5]+170)&&!CK.some(k=>Math.abs(k.s-q)<380)&&flat(q);
    /* the red lights of the ride first, so that when the bus waits it waits at a chowk; then the long gaps */
    for(const x of G.sg||[])if(ok(x*M+34))CK.push({s:x*M+34,w:x*M});for(let q=215+hash(sd,3)*60;q<E;q+=35)if(ok(q))CK.push({s:q});
    CK.sort((a,e)=>a.s-e.s);if(!CK.length)return;const sg=hash(sd,5)<.5?-1:1;let h=0,p0=1;const zs=[17.545,ZN78,26.73];
    CK.forEach((k,i)=>{k.t=p0&&hash(sd+i*7,9)<.24?0:h?-sg:sg;p0=k.t;k.z=zs[k.t+1];k.R=k.t<0?14:22;k.h0=h*sg*Math.PI/2;if(k.t)h=h?0:1;k.h1=h*sg*Math.PI/2;
      if(k.w!=null){const D=k.z+TL/2+1.6;let a=-140,e=0;if(k.t)for(let j=0;j<30;j++){const m=(a+e)/2;if(F78(m)<-D)a=m;else e=m;}else e=-D;k.s=k.w-e;}});
    sh78=CK.some(k=>k.t)?-sg:0;K78=CK;let X=0,Z=0,q=0;const leg=(s,h)=>sg78.push({s,X,Z,h,c:Math.round(Math.cos(h)),n:Math.round(Math.sin(h)),t:0});leg(0,0);
    for(const k of CK){const g=sg78[sg78.length-1],A=k.t?k.R*Math.PI/4:0,T=k.t?k.R:0,u=k.s-A-g.s;X+=u*g.n;Z-=u*g.c;k.X=X+T*g.n;k.Z=Z-T*g.c;/* where the two lane lines meet */
      k.c=g.c;k.n=g.n;k.JX=k.X+XM78*g.c+(k.t?-k.t*XM78*g.n:0);k.JZ=k.Z+XM78*g.n+(k.t?k.t*XM78*g.c:0);/* the middle of the junction */
      if(k.t){sg78.push({s:k.s-A,X,Z,h:k.h0,c:g.c,n:g.n,t:k.t,R:k.R});const e=[Math.round(Math.cos(k.h1)),Math.round(Math.sin(k.h1))];X=k.X+T*e[1];Z=k.Z-T*e[0];leg(k.s+A,k.h1);}else leg(k.s,k.h1);}}
  /* the ground: a sheared grid. Every row of it lies along the corner lines, so the land of one street ends exactly where the next one's begins */
  const sh=q=>{if(!sh78)return 0;let h=0;for(const k of CK){if(k.s>q)break;h=k.h1;}return h?-sh78:sh78;};
  function GP(c,q,x,y){if(!K78)return P(c,q,x,y);let g=null,X,Z;for(const k of CK)if(k.t&&Math.abs(q-k.s)<k.R*Math.PI/4){const f=(q-k.s)/(Math.PI/4),h=q<k.s?k.h0:k.h1,co=Math.round(Math.cos(h)),si=Math.round(Math.sin(h));g={c:co,n:si};X=k.X+f*si;Z=k.Z-f*co;}
    if(!g){pth(q);X=pX;Z=pZ;g={c:pC,n:pS};}const e=x*sh(q);return[X+x*g.c+e*g.n-c.cx,y,Z+x*g.n-e*g.c-c.cz];}
  /* may something m metres wide stand at (q,x)? Not in a chowk, its side streets or the land of the next street */
  function ok78(q,x,m=0){if(ex81(q,x,m))return false;if(!K78)return true;if(inZ(q,2))return false;pth(q);const X=pX+x*pC,Z=pZ+x*pS;let j=-1;for(let i=0;i<CK.length;i++)if(CK[i].s<q)j=i;
    for(let i=Math.max(0,j-3);i<=Math.min(CK.length-1,j+4);i++){const k=CK[i],dx=X-k.JX,dz=Z-k.JZ,a=dx*k.n-dz*k.c,r=dx*k.c+dz*k.n;/* a: ahead of the junction, r: right of it, seen from the way in */
      if(i===j+1){if(a>-(39+m))return false;if(k.t&&-a<r*k.t+1.5*m+2)return false;}
      else if(i===j){const u=k.t?r*k.t:a,w=k.t?-a:0;if(u<39+m)return false;if(k.t&&u<w+1.5*m+2)return false;}
      const L=168+m,B=30+m;if(k.t){if(a>0&&a<L&&Math.abs(r)<B||r*-k.t>0&&r*-k.t<L&&Math.abs(a)<B)return false;}else if(Math.abs(a)<B&&Math.abs(r)<L)return false;}
    return true;}
  /* the way back from a place in the picture to the route: nearest point on it */
  function sq(p){if(!K78)return s-p.z;pth(s);const X=p.x+pX,Z=p.z+pZ;let b=s,d=1e9;for(let i=0;i<sg78.length;i++){const g=sg78[i],e=i+1<sg78.length?sg78[i+1].s:1e9,a=i?g.s:-1e9;if(a>s+1500||e<s-1500)continue;let u;
      if(!g.t)u=clamp(g.s+(X-g.X)*g.n-(Z-g.Z)*g.c,a,e);else{const cx=g.X+g.c*g.R*g.t,cz=g.Z+g.n*g.R*g.t,A=Math.atan2(-(Z-cz)*g.t,-(X-cx)*g.t);let w=(A-g.h)*g.t;w=Math.atan2(Math.sin(w),Math.cos(w));u=clamp(g.s+w*g.R,a,e);}
      pth(u);const D=Math.hypot(pX-X,pZ-Z);if(D<d){d=D;b=u;}}return b;}
  const lat78=(p,o,q)=>{if(!K78)return p.x-o.x;pth(q);return(p.x-o.x)*pC+(p.z-o.z)*pS;};
  /* red and green of the lamps: A for our way through the chowk, B for the side streets */
  const mS78=[0,1,2,3].map(()=>new MeshBasicMaterial({color:"#111111"}));
  function lamp78(){if(!K78)return;const r=!!G.red,on=['#ff3b30','#2ee36a'],of2=['#3a1210','#0d3318'];mS78[0].color.set(r?on[0]:of2[0]);mS78[1].color.set(r?of2[1]:on[1]);mS78[2].color.set(r?of2[0]:on[0]);mS78[3].color.set(r?on[1]:of2[1]);}
  /* everything of one chowk: the open square, four rounded corners, crossings, signals, two side streets with their houses, and the traffic waiting in them */
  function chowk(c,k,b,g,halo,own,wR,r){const lit=!Q.saver,CTY=CT[wR.ct]||CT.sub,cc=col('#c4c0b8'),fp=col('#b4aca0'),pv=shade(col('#9d968a'),1),as=col(RT64.city.c),wh=col('#e9e6dc'),ye=col('#eeb82e'),bl=col('#22252a'),st=col('#9aa2ab'),W=HW78,LR=150,
      fr=j=>{const h=k.h0+Math.PI+j*Math.PI/2;return{c,x:k.JX-c.cx,y:0,z:k.JZ-c.cz,rx:Math.round(Math.cos(h)),rz:Math.round(Math.sin(h))};},F=[0,1,2,3].map(fr),/* 0 the way we come, 1 left, 2 ahead, 3 right; each looks outwards along its -z */
      out=k.t<0?1:k.t>0?3:2,flat=(f,x0,x1,d0,d1,y,kk)=>b.up(at(f,x0,y,-d0),at(f,x1,y,-d0),at(f,x1,y,-d1),at(f,x0,y,-d1),kk),wall=(f,x,d0,d1,y0,y1,s,kk)=>{const A=[at(f,x,y0,-d0),at(f,x,y0,-d1),at(f,x,y1,-d1),at(f,x,y1,-d0)];b.quad(...(s<0?A.reverse():A),kk);};
    for(let i=0;i<4;i++)for(let j=0;j<4;j++)flat(F[2],-ZN78+i*13,-13+i*13,-ZN78+j*13,-13+j*13,0,shade(as,.95+hash(i*4+j,3)*.08));
    const H78=[];
    for(let j=0;j<4;j++){const f=F[j],leg=j===0||j===out,n2=(j+1)%4,f2=F[n2];
      /* the corner on the right of this arm: a paved corner with a rounded, painted kerb */
      const O=W+CR78,N=lit?14:7,A=[[ZN78,W]];for(let i=0;i<=N;i++){const a=Math.PI/2*i/N;A.push([O-CR78*Math.sin(a),O-CR78*Math.cos(a)]);}A.push([W,ZN78]);const V=(p,y)=>at(f,p[0],y,-p[1]);
      for(let i=0;i<A.length-1;i++){const p=A[i],q=A[i+1],a=V([ZN78,ZN78],.17),d=V(p,.17),e=V(q,.17);b.tri(a,d,e,fp,[0,1,0]);b.tri(a,e,d,fp,[0,1,0]);const kk=i&1?bl:ye;b.quad(V(p,-.02),V(q,-.02),V(q,.17),V(p,.17),kk);b.quad(V(q,-.02),V(p,-.02),V(p,.17),V(q,.17),kk);
        const s=p=>{const dx=ZN78-p[0],dy=ZN78-p[1],l=Math.hypot(dx,dy);return[p[0]+dx/l*.28,p[1]+dy/l*.28];};if(i&&i<A.length-2)b.up(V(p,.18),V(q,.18),V(s(q),.18),V(s(p),.18),kk);}
      /* zebra crossing, stop line, the nose of the divider */
      for(let x=-W+.5;x<W-.4;x+=1.02)flat(f,x,x+.52,20.2,23.2,.032,wh);flat(f,.55,W-.35,24.4,24.85,.032,wh);if(!leg||1)b.box(f,-.5,.5,0,.24,-ZN78-.02,-24.1,cc);b.box(f,-.05,.05,.24,1.15,-24.5,-24.4,st);b.box(f,-.32,.32,.95,1.55,-24.39,-24.35,col('#1f5fa8'));
      /* signal posts: one at the kerb, one reaching over the lanes */
      {const px=W+.7,z=-24.9,m=leg?0:2;b.box(f,px-.09,px+.09,0,6,z-.09,z+.09,col('#39414b'));b.box(f,3.2,px,5.72,5.84,z-.06,z+.06,col('#39414b'));
        for(const[x,y]of[[px,3.1],[3.4,5.2]]){b.box(f,x-.22,x+.22,y-.55,y+.6,z-.16,z+.1,col('#15181c'));for(const[i,dy]of[[0,.3],[1,-.27]]){const L=H78[m+i]=H78[m+i]||new B(),T=12;for(let a=0;a<T;a++){const p=u=>at(f,x+Math.cos(u)*.14,y+dy+Math.sin(u)*.14,z-.18),o=at(f,x,y+dy,z-.18),u=a/T*6.2832,v=(a+1)/T*6.2832;L.tri(o,p(v),p(u),[1,1,1]);L.tri(o,p(u),p(v),[1,1,1]);}}}}
      /* houses at the corner: two fronts of one building, one to each street */
      const LF=(i,sd)=>i===0?(sd>0?21:14):i===out?(sd<0?21:14):14,fa=LF(j,1),fb=LF(n2,-1),S0=CTY,S={...S0,w:[pick(S0.w,r)],low:0},fl=Math.max(2,Math.min(9,S0.f[0]+(r()*(S0.f[1]-S0.f[0]+1)|0))),dp=11;
      {const a=fb+.15,e=38;bl71(b,g,at2(f,fa,0,-(a+e)/2),1,e-a,dp,fl,S,r,1);}{const a=fa+.15,e=38;bl71(b,g,at2(f2,-fb,0,-(a+e)/2),-1,e-a,dp,fl,S,r,1);}
      flat(f,ZN78,40,ZN78,40,-.05,pv);
      if(lit)for(let i=0;i<2;i++)person(b,{...at2(f,W+1.6+r()*1.8,.17,-(21+r()*3)),rx:f.rz*(r()<.5?1:-1),rz:-f.rx},r);
      if(leg)continue;
      /* a side street */
      for(let d=ZN78;d<LR;d+=15.5){const e=Math.min(LR,d+15.5);flat(f,-W,W,d,e,0,shade(as,.95+hash(d|0,j)*.1));for(const s of[1,-1]){const a=s*W,z=s*(W+3),y=s*(W+9);flat(f,Math.min(a,z),Math.max(a,z),d,e,.17,fp);flat(f,Math.min(z,y),Math.max(z,y),d,e,-.05,pv);wall(f,a,d,e,-.02,.17,-s,cc);wall(f,z,d,e,-.1,.17,s,cc);flat(f,s*.38+(s<0?-.12:0),s*.38+(s<0?0:.12)+.0,d,e,.245,cc);flat(f,s*(W-.55)-.06,s*(W-.55)+.06,d,e,.03,wh);flat(f,s*.72-.06,s*.72+.06,d,e,.03,ye);}
        b.box(f,-.5,.5,0,.24,-e,-d,cc);}
      for(let d=ZN78+3;d<LR-3;d+=9)for(const s of[1,-1])flat(f,s*4-.07,s*4+.07,d,d+3,.03,wh);
      for(let d=ZN78+2;d<LR-4;d+=2.6)b.box(f,-.03,.03,.24,1.2,-d-.03,-d+.03,col('#2f7a4a'));for(const y of[.75,1.1])b.box(f,-.02,.02,y,y+.05,-LR+3,-ZN78-2,col('#2f7a4a'));
      for(let d=44;d<LR;d+=34){b.box(f,-.08,.08,0,8,-d-.08,-d+.08,col('#8a929b'));b.box(f,-2.2,2.2,7.9,8.02,-d-.05,-d+.05,col('#8a929b'));for(const s of[1,-1]){g.box(f,s>0?1.4:-2.3,s>0?2.3:-1.4,7.8,7.9,-d-.16,-d+.16,[1,.9,.68]);halo.push(...at(f,s*1.85,7.7,-d));}}
      for(const s of[1,-1])for(let d=38.8;d<LR-3;){const w=8+r()*5,e=Math.min(d+w,LR+8);if(r()>.08)bl71(b,g,at2(f,s*14,0,-(d+e)/2),s,e-d,8+r()*3,Math.max(2,Math.min(9,S0.f[0]+(r()*(S0.f[1]-S0.f[0]+1)|0))),S0,r,1);d=e+(r()<.2?4:.6);}
      /* the street bends away behind a house at its far end */
      {const E={...at2(f,0,0,-LR-1),rx:f.rz,rz:-f.rx};bl71(b,g,E,1,27,12,Math.max(3,fl),{...S0,low:0},r,1);}
      /* traffic held by its red light, nose to tail, and rickshaws at a stand */
      const V2=(x,d)=>({...at2(f,x,0,-d),rx:-f.rz,rz:f.rx}),LN2={car:4.6,auto:3.1,scoot:2.2,van:5.2,jeep:4.7};for(const[x,n]of[[2.2,2+r()*3|0],[5.35,2+r()*4|0]]){let d=25.6;for(let i=0;i<n;i++){const bus=RD&&!Q.saver&&i===(x<3?0:1)&&r()<.5?vi77('bus',r()*9|0):-1;if(bus>=0&&veh77(bus)){const L=veh77(bus).L;park77(c,V2(x,d+L/2),bus);d+=L+1.6+r();continue;}
          const ty=pick(['car','auto','scoot','car','auto','van','jeep'],r),L=LN2[ty],o=V2(x+(ty==='scoot'?(r()-.5)*1.2:(r()-.5)*.25),d+L/2);still77(b,o,()=>motor64(b,o,r,ty));d+=L+1.2+r()*1.4;}}
      if(r()<.8)for(let i=0;i<2+r()*2;i++){const o={...at2(f,-W+1.35,0,-(52+i*4.3)),rx:f.rz,rz:-f.rx};still77(b,o,()=>motor64(b,o,r,'auto'));}}
    /* towers behind the houses between the side streets */
    for(let i=0;i<(Q.saver?2:6);i++){const w=k.t?(k.t<0?2:1):(r()<.5?2:0),q=at2(F[w],52+r()*150,0,-(52+r()*150));if(k.t)tower(b,g,q,r);}
    H78.forEach((L,i)=>{if(L&&!L.empty)c.g.add(new Mesh(own(L.geo()),mS78[i]));});
    /* a board before the turn: which way to the next stop */
    if(k.t){const n=stS.find(t=>t.s>k.s)||stS[stS.length-1],tx=own(boardR([(k.t<0?'←  ':'')+(n.mr||n.en)+(k.t>0?'  →':''),n.en+'  '+Math.max(.1,(n.s-k.s)/M).toFixed(1)+' km'],'#0b6b3a',512,224)),mt=own(new MeshLambertMaterial({map:tx,emissive:'#ffffff',emissiveMap:tx,emissiveIntensity:0})),f=at2(F[0],W+1.5,0,-62),m=new Mesh(own(new PlaneGeometry(3,1.32)),mt);mSign.push(mt);for(const d of[-1.2,1.2])b.box(f,d-.05,d+.05,0,3.9,.03,.13,st);b.box(f,-1.55,1.55,2.5,3.9,.02,.06,st);m.rotation.y=-Math.atan2(f.rz,f.rx)+Math.PI;m.position.set(...at(f,0,3.2,-.02));c.g.add(m);}}
  /* v81: the way a bus turns round after its last stop: out of the stop, along the road to a gap in the median, round, and back on the other side. A road too narrow for that has a paved turning place beside it */
  function bus81(e){const at0=q=>q>e+2&&q<e+UT81+24&&(inZ(q,3)||river(q)>.02||tunAt(q,12)),n=stS[stS.length-1];if(!SH81||stK(n)==='toll'||yt83(n))return null;for(let q=e+4;q<e+UT81+22;q+=6)if(at0(q))return null;
    const q=rd(e+UT81),x1=q.OE-q.w/2,city=q.ty==='city';let R=Math.max(9.5,x1/2);if(city)R=Math.min(R,(x1-q.XL-1.7)/2);return{R,x1,xs:x1-2*R,x0:0};}
  function path81(){const n=stS[stS.length-1],e=n.s,yd=SH81&&yt83(n),B=yd?null:bus81(e);if(!B&&!yd)return null;const L=[];
    if(yd){const x0=LN(e),R=8.2,xa=-8.8,ua=26;for(let u=0;u<ua;u+=.5)L.push([u,lerp(x0,xa,smooth(3,ua,u))]);for(let k=0;k<=50;k++){const a=Math.PI*k/50;L.push([ua+R*Math.sin(a),xa-R+R*Math.cos(a)]);}for(let u=ua-.5;u>=-10-TL/2;u-=.5)L.push([u,xa-2*R]);}
    else{const xc=(B.xs+B.x1)/2,bay=op83(n)?bay83(n):0,uE=10;for(let u=0;u<UT81;u+=.5)L.push([u,LN(e+u)+B.xs*smooth(48,UT81-3,u)]);for(let k=0;k<=60;k++){const a=Math.PI*k/60;L.push([UT81+B.R*Math.sin(a),xc-B.R*Math.cos(a)]);}for(let u=UT81-.5;u>=uE;u-=.5)L.push([u,B.x1+bay*(1-smooth(30,56,u))]);}
    let d=0;L.forEach((p,i)=>{if(i)d+=Math.hypot(p[0]-L[i-1][0],p[1]-L[i-1][1]);p[2]=d;});let i=0;const at=D=>{if(D<=0)return[D,LN(e+D)];while(i>0&&L[i][2]>D)i--;while(i<L.length-2&&L[i+1][2]<D)i++;const a=L[i],b=L[i+1],k=clamp((D-a[2])/(b[2]-a[2]||1));return[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];};return{L:d-TL/2,at,yd,z:yd?null:[3,UT81+B.R+9]};}
  /* where the bus loads after turning: its middle (metres past the stop), its line across, and how much further off the kerb is than on the left */
  let bd83=null,bk83='';function load83(){const n=stS[stS.length-1];if(bk83!==key){bk83=key;bd83=null;if(RD&&!RD.truck&&SH81&&stK(n)==='bus'){if(yt83(n))bd83={u:-10,x:-25.2,k:.8};else if(op83(n)){const B=bus81(n.s);if(B)bd83={u:uc83(),x:B.x1+bay83(n),k:rd(n.s).XR-B.x1-1.95};}}}return bd83;}
  const med81=(a,e)=>{if(!RD||!SH81)return false;const E=stS[stS.length-1].s+UT81;return e>E-6&&a<E+16&&!!bus81(E-UT81);};
  function roadway(c,s0,s1,b,g,w,halo,near,r,wR,mid,own,tc){const lit=!Q.saver,
    strip=(xa,xb,ya,yb,k,a=s0,e=s1,B=b,st=15)=>{if(K78)for(const z of K78){const u=z.s-z.z,v=z.s+z.z;if(a<v-1e-6&&e>u+1e-6){if(a<u)strip(xa,xb,ya,yb,k,a,u,B,st);if(e>v)strip(xa,xb,ya,yb,k,v,e,B,st);return;}}const n=Math.max(1,Math.ceil((e-a)/st)),F=(q,v)=>typeof q==='function'?q(v):q;for(let i=0;i<n;i++){const u=lerp(a,e,i/n),v=lerp(a,e,(i+1)/n),q=rd(u),h=rd(v),A=P(c,v,F(xb,h),F(yb,h)),D=P(c,v,F(xa,h),F(ya,h)),C0=P(c,u,F(xa,q),F(ya,q)),D0=P(c,u,F(xb,q),F(yb,q));B.quad(A,D,C0,D0,typeof k==='function'?k(rd((u+v)/2),(u+v)/2):k);}},
    up2=(xa,xb,y,k,a,e,B)=>strip(xa,xb,y,y,k,a,e,B),
    bx=(s,x,x0,x1,y0,y1,z0,z1,k,B=b)=>B.box(frame(c,s,x,0),x0,x1,y0,y1,z0,z1,k),
    board=(tx,W2,h,s,x,y,ry)=>{own(tx);const mt=own(new MeshLambertMaterial({map:tx,emissive:'#ffffff',emissiveMap:tx,emissiveIntensity:0})),m=new Mesh(own(new PlaneGeometry(W2,h)),mt),f=frame(c,s,x,0);mSign.push(mt);m.rotation.y=ry-Math.atan2(f.rz,f.rx);m.position.set(f.x,y,f.z);c.g.add(m);return m;},
    lamp=(s,x,d,h=8)=>{const f=frame(c,s,x,0),k=col('#8a929b');b.box(f,-.08,.08,0,h,-.08,.08,k);b.box(f,d>0?0:-2.2,d>0?2.2:0,h-.1,h+.02,-.05,.05,k);g.box(f,d>0?1.4:-2.3,d>0?2.3:-1.4,h-.2,h-.1,-.16,.16,[1,.9,.68]);halo.push(...P(c,s,x+d*1.85,h-.3));},
    every=(d,f,o=0)=>{for(let s=Math.ceil((s0-o)/d)*d+o;s<s1;s+=d)if(!inZ(s,3.2))f(s,rd(s));},inT=(s,m=0)=>tunAt(s,m),onB=s=>river(s)>.02,bayR=(s,m=0)=>near.some(t=>stK(t)==='bus'&&rs83(t)&&op83(t)&&s>t.s-6-m&&s<t.s+uc83()+26+m),nS=s=>near.find(t=>Math.abs(t.s-s)<PLH+12);
    const wh=col('#e9e6dc'),ye=col('#eeb82e'),cc=col('#c4c0b8'),bl=col('#22252a'),st=col('#9aa2ab'),gr=col('#6f8f46');
    /* the surface: shoulders, two carriageways, the median */
    up2(q=>q.XL,q=>q.L,-.025,q=>col(q.A.sh));up2(q=>q.OE,q=>q.XR,-.025,q=>col(q.A.sh));const sf=(q,s)=>shade(col(q.A.c),.95+hash(Math.round(s),3)*.1);
    up2(q=>q.L,q=>q.OR,0,sf);up2(q=>q.OL,q=>q.OE,0,sf);strip(q=>q.XL-1.5,q=>q.XL,-.4,-.025,q=>shade(col(q.A.sh),.85));strip(q=>q.XR,q=>q.XR+1.5,-.025,-.4,q=>shade(col(q.A.sh),.85));
    if(UZ81){const E=stS[stS.length-1].s,a=Math.max(s0,E+44),e=Math.min(s1,UZ81[1]);if(e>a){const X=u=>u.XL-(u.XL-UZ81[2]-1.8);const kk=(q,s)=>shade(col('#6b675f'),.95+hash(Math.round(s),3)*.1);strip(X,q=>q.L,-.015,-.015,kk,a,e);strip(q=>X(q)-.3,X,.12,.12,cc,a,e);strip(X,X,.12,-.02,cc,a,e);strip(q=>X(q)-.3,q=>X(q)-.3,-1,.12,cc,a,e);}}
    /* lines */
    for(let k=0;k<ST;k++){const a=s0+k*15,e=a+15,q=rd(a+7.5),A=q.A,y=.03;if(!A.ln)continue;const ln=(x,w2,kk)=>up2(h=>x(h)-w2/2,h=>x(h)+w2/2,y,kk,a,e);
      if(A.ln>1){ln(h=>h.L+.14,.12,wh);ln(h=>h.OE-.14,.12,wh);}if(A.m){ln(h=>h.OR-.14,.12,ye);ln(h=>h.OL+.14,.12,ye);}
      if(A.ln===3){ln(h=>h.OR-.1,.1,ye);ln(h=>h.OR+.1,.1,ye);}}
    every(9,(s,q)=>{if(!q.A.ln||q.t>.3)return;const D=x=>b.up(P(c,s,x-.07,.03),P(c,s,x+.07,.03),P(c,s+3,x+.07,.03),P(c,s+3,x-.07,.03),wh);if(!q.A.m&&q.A.ln!==3)D(q.OR);for(let j=1;j<q.A.n;j++){D(q.L+j*q.w);D(q.OL+j*q.w);}});
    /* the median: planted, a steel or concrete barrier, or a low city divider */
    for(let k=0;k<ST;k++){const a=s0+k*15,e=a+15,q=rd(a+7.5),A=q.A;if(q.OL-q.OR<.7)continue;const u=(x0,x1,y,kk)=>up2(x0,x1,y,kk,a,e),L=h=>h.OR,O=h=>h.OL;if(med81(a,e)){u(L,O,0,sf);continue;}
      if(A.rail){u(L,O,.02,shade(col(A.sh),.95));if(A===RT64.nh8){const m=h=>(h.OR+h.OL)/2;strip(h=>m(h)-.3,h=>m(h)-.12,0,.9,cc,a,e);strip(h=>m(h)+.12,h=>m(h)+.3,.9,0,cc,a,e);u(h=>m(h)-.12,h=>m(h)+.12,.9,shade(cc,1.05));}}
      else{const y=.24;strip(L,L,0,y,cc,a,e);strip(O,O,y,0,cc,a,e);u(L,h=>h.OR+.25,y,cc);u(h=>h.OL-.25,O,y,cc);u(h=>h.OR+.25,h=>h.OL-.25,y,A.m>2?gr:shade(cc,.9));}}
    if(!near.some(t=>stK(t)==='toll'))every(5,(s,q)=>{const m=q.OL-q.OR,x=(q.OR+q.OL)/2;if(m<.7||inT(s,4)||onB(s)&&m>2||med81(s-10,s+15))return;if(m>2&&!q.A.rail){if(r()<.9){const p=P(c,s+r()*2,x+(r()-.5)*.8,.75);blob(b,...p,.8+r()*.4,.6+r()*.35,shade(col(pick(wR.lf,r)),.95+r()*.2),r);if(r()<.5)blob(b,p[0]+.3,p[1]+.45,p[2],.38,.25,col(pick(['#d9487d','#e8e4da','#e07a3a'],r)),r);}}
      else if(m<2){for(let j=0;j<4;j++){const f=frame(c,s+j*1.25,x,.24);b.box(f,-.03,.03,0,.95,-.03,.03,col('#2f7a4a'));}strip(h=>(h.OR+h.OL)/2-.02,h=>(h.OR+h.OL)/2-.02,1.0,1.08,col('#2f7a4a'),s,s+5);strip(h=>(h.OR+h.OL)/2+.02,h=>(h.OR+h.OL)/2+.02,1.08,1.0,col('#2f7a4a'),s,s+5);}});
    /* steel crash barriers */
    const beam2=(x,d,a,e)=>{strip(h=>x(h)+(d>0?.05:-.05),h=>x(h)+(d>0?.05:-.05),...(d>0?[.78,.48]:[.48,.78]),st,a,e);strip(h=>x(h)-(d>0?.03:-.03),h=>x(h)-(d>0?.03:-.03),...(d>0?[.48,.78]:[.78,.48]),shade(st,.75),a,e);};
    for(let k=0;k<ST;k++){const a=s0+k*15,e=a+15,m=a+7.5,q=rd(m);if(!q.A.rail||inT(m,12)||onB(m))continue;const L=[];if(!nS(m))L.push(...(ex81(m,-1)?[]:[[h=>h.XL-.3,1]]),[h=>h.XR+.3,-1]);if(q.ty==='acx'&&!med81(a,e))L.push([h=>h.OR+.6,-1],[h=>h.OL-.6,1]);for(const[x,d]of L){beam2(x,d,a,e);for(let j=0;j<(lit?4:2);j++)bx(a+2+j*3.75,x(q),-.05,.05,-.3,.8,-.05,.05,shade(st,.7));}}
    /* kerbs and footpaths in town; parapet blocks on a ghat */
    for(let k=0;k<ST;k++){const a=s0+k*15,e=a+15,m=a+7.5,q=rd(m);if(inT(m,10)||onB(m))continue;
      if(q.ty==='city'){const fp=col('#b4aca0');if(!nS(m))up2(h=>h.XL-13.5,h=>h.XL-3,-.06,shade(col('#9d968a'),1),a,e);for(const l of[1,0]){if(l&&nS(m)||!l&&bayR(m))continue;const x0=l?h=>h.XL-3:h=>h.XR,x1=l?h=>h.XL:h=>h.XR+3;up2(x0,x1,.17,fp,a,e);strip(l?x1:x0,l?x1:x0,...(l?[.17,-.02]:[-.02,.17]),cc,a,e);strip(l?x0:x1,l?x0:x1,...(l?[-.4,.17]:[.17,-.4]),cc,a,e);
          for(let j=0;j<(lit?8:0);j++){const s=a+j*1.875,x=l?h=>h.XL+.005:h=>h.XR-.005;strip(x,x,...(l?[.17,-.02]:[-.02,.17]),j%2?bl:ye,s,s+1.875);up2(l?h=>h.XL-.28:h=>h.XR,l?h=>h.XL:h=>h.XR+.28,.18,j%2?bl:ye,s,s+1.875);}}
        }
      else if(q.ty==='ghat'&&!nS(m))for(let j=0;j<6;j++)for(const x of of(mid,'l')<0?[q.XL-.35]:[q.XL-.35,q.XR+.35])bx(a+1.25+j*2.5,x,-.2,.2,-.5,.72,-.85,.85,(j&1)?wh:bl);}
    /* snack carts on the town footpath; walk64 puts the people round them */
    for(let k=Math.floor(s0/SG64);k*SG64<s1;k++){const S=st78(k);if(!S||S.s<s0||S.s>=s1)continue;const q=rd(S.s);if(q.ty!=='city'||inT(S.s,10)||onB(S.s)||stS.some(t=>Math.abs(t.s-S.s)<PLH+16&&(S.l||op83(t)))||stS.some(t=>stK(t)==='toll'&&Math.abs(t.s-S.s)<70))continue;
      const f=frame(c,S.s,S.l?q.XL-2.45:q.XR+2.45,.17),k1=col(['#c0392b','#1f7a4d','#1f5fa8','#d98a1f'][k&3]),k2=col('#f4efe2');b.box(f,-.42,.42,.45,.95,-.95,.95,k1);b.box(f,-.48,.48,.95,1,-1.02,1.02,col('#c9cdd2'));for(const z of[-.65,.65])b.box(f,-.5,.5,0,.5,z-.05,z+.05,col('#22252a'));for(const z of[-.95,.95])b.box(f,-.03,.03,1,2.15,z-.03,z+.03,st);
      for(let j=0;j<4;j++)b.box(f,-.75,.75,2.15,2.22,-1.15+j*.575,-.575+j*.575,j&1?k2:k1);for(const[z,h,kk]of[[-.6,.28,'#b9bec4'],[0,.16,'#e0a63a'],[.55,.22,'#8a5a35']])b.box(f,-.2,.2,1,1+h,z-.2,z+.2,col(kk));if(lit){g.box(f,-.06,.06,2.02,2.12,-.06,.06,[1,.93,.75]);halo.push(...P(c,S.s,S.l?q.XL-2.45:q.XR+2.45,2.2));}}
    /* lamps, poles and wires, avenue trees */
    for(const T of['city','nh6','nh8'])every(RT64[T].lamp,(s,q)=>{if(q.ty!==T||inT(s,4)||q.OL-q.OR<.7||med81(s-3,s+3)||near.some(t=>stK(t)==='toll'&&Math.abs(t.s-s)<30))return;const x=(q.OR+q.OL)/2;lamp(s,x,-1,T==='city'?8:10);lamp(s,x,1,T==='city'?8:10);});
    every(45,(s,q)=>{if(!q.A.pole||inT(s,20)||onB(s)||inT(s+45,20))return;const x=q.XR+4.2,y=H(s,x),k=col('#9c968a'),q2=rd(s+45),x2=q2.XR+4.2,y2=H(s+45,x2);bx(s,x,-.11,.11,y-.5,y+8,-.11,.11,k);bx(s,x,-.9,.9,y+7.4,y+7.52,-.05,.05,k);if(!onB(s+45)&&q2.A.pole)for(const d of[-.8,0,.8])for(let j=0;j<4;j++){const L=u=>P(c,s+45*u,lerp(x,x2,u)+d,lerp(y,y2,u)+7.6-2.4*u*(1-u));w.push(...L(j/4),...L((j+1)/4));}});
    if(wR.tr>6)every(17,(s,q)=>{if(!/state|nh2|pukka|single/.test(q.ty)||inT(s,12)||onB(s)||nS(s)||r()<.35)return;const x=q.XR+2+r()*1.2,p=P(c,s+r()*5,x,H(s,x)-.1);tree(b,...p,wR,r()<wR.palm*.4,r,false);if(wR.pine)return;for(const[y0,k]of[[0,'#f2efe6'],[.5,'#b8322c'],[.9,'#f2efe6']])b.box({...ID,x:p[0],y:p[1],z:p[2]},-.27,.27,y0+.1,y0+.5,-.27,.27,col(k));});
    /* kilometre stones; a green gantry or a roadside board every few km */
    const nextS=s=>stS.find(t=>t.s>s+60)||stS[stS.length-1];
    every(M*(M>400?1:Math.ceil(700/M)),(s,q)=>{if(s<M*.5||inT(s,6)||onB(s)||nS(s))return;const t=nextS(s),x=q.XL-(q.ty==='city'?3.4:1.1),k=/nh|acx/.test(q.ty)?'#f2c230':q.ty==='pukka'||q.ty==='single'?'#ff8a1a':'#2e9d4a';bx(s,x,-.32,.32,-.5,.92,-.14,.14,wh);bx(s,x,-.33,.33,.62,.93,-.145,.145,col(k));board(stoneT(t.en,Math.max(1,Math.round((t.s-s)/M)),k),.64,.86,s-.16,x,.47,0);});
    every(3600,(s,q)=>{if(inT(s,60)||inT(s+120,60)||onB(s)||nS(s))return;const i=stS.indexOf(nextS(s)),T=stS.slice(i,i+2).map(t=>t.en+'   '+Math.max(1,Math.round((t.s-s)/M)));
      if(q.A.n>1){const k=col('#5c7a68'),xa=q.XL-.9,xb=(q.OR+q.OL)/2,yb=6.1;for(const x of[xa,xb])bx(s,x,-.16,.16,-.5,yb+2.3,-.16,.16,k);for(const y of[yb+.2,yb+1.9])strip(()=>xa,()=>xb,y,y,k,s-.1,s+.1);const f=frame(c,s,0,0);for(const y of[yb,yb+1.9])b.box(f,xa,xb,y,y+.16,-.12,.12,k);const m=(xa+xb)/2,W2=Math.min(7,(xb-xa)*.75);b.box(f,m-W2/2-.05,m+W2/2+.05,yb-.1,yb+2.35,-.1,.14,k);board(boardR(T,'#0b6b3a',768,256),W2,2.4,s-.16,m,yb+1.12,0);}
      else{const x=q.XL-2;for(const d of[-1.1,1.1])bx(s,x+d,-.05,.05,-.5,3.3,-.05,.05,st);bx(s,x,-1.45,1.45,1.95,3.3,.02,.06,st);board(boardR(T,'#0b6b3a',512,224),2.8,1.26,s,x,2.63,0);}},2100);
    /* bridges and flyovers: the deck, its parapets and the piers */
    for(const q of br){const run=q[5],a=Math.max(q[0]-run,s0),e=Math.min(q[1]+run,s1);if(e<=a)continue;const L=h=>h.XL-.1,X=h=>h.XR+.1,f=q[3]==='f',par=(x,d)=>{strip(x,x,...(d>0?[.95,-.03]:[-.03,.95]),cc,a,e);const o=h=>x(h)-d*.28;strip(o,o,...(d>0?[-1.5,.95]:[.95,-1.5]),shade(cc,.93),a,e);up2(d>0?o:x,d>0?x:o,.95,shade(cc,1.06),a,e);};par(L,1);par(X,-1);
      strip(h=>X(h)+.28,h=>L(h)-.28,-1.5,-1.5,shade(cc,.6),a,e);
      for(let s=Math.ceil(a/6)*6;s<e;s+=6){const h=rd(s),d=Math.min(H(s,h.XL-1),H(s,h.XR+1));if(d>-3.4){const l=x=>x;for(const[x,g2]of[[h.XL-.38,-1],[h.XR+.38,1]]){const n=rd(Math.min(e,s+6)),x2=g2<0?n.XL-.38:n.XR+.38;strip(()=>l(x),()=>l(x),...(g2<0?[-4,-1.4]:[-1.4,-4]),shade(cc,.88),s,Math.min(e,s+6),b,6);}}
        else if(Math.round(s/6)%5===0){const cx=(h.XL+h.XR)/2,hw=(h.XR-h.XL)/2,n=hw>9?3:2;for(let j=0;j<n;j++)bx(s,cx+(j-(n-1)/2)*hw*.75,-.8,.8,d-2,-2.4,-.8,.8,shade(cc,.92));bx(s,cx,-hw,hw,-2.4,-1.5,-1.1,1.1,cc);}}
      for(let s=Math.ceil(a/30)*30;s<e;s+=30)if(!/city|nh6|nh8/.test(rd(s).ty)&&q[1]-q[0]>90)lamp(s+15,rd(s+15).XL-.24,1,8);
      if(f){const m=(q[0]+q[1])/2,hw=(a,x)=>of(mid,'lag')>.05?Math.max(H(a,x),-1.3):H(a,x);if(m>=s0&&m<s1&&!/sea|metro/i.test(q[4]||'')){const y=hw(m,0)+.1,rk=col('#45454b');for(let x=-170;x<170;x+=8.5)b.up(P(c,m-5,x,hw(m-5,x)+.2),P(c,m-5,x+8.5,hw(m-5,x+8.5)+.2),P(c,m+5,x+8.5,hw(m+5,x+8.5)+.2),P(c,m+5,x,hw(m+5,x)+.2),rk);for(let j=0;j<7;j++){const x=-70+r()*150,l=r()<.5;{const f0=frame(c,m+(l?2.4:-2.4),x,hw(m,x)+.14,l?0:Math.PI);still77(b,f0,()=>motor64(b,f0,r,pick(['car','auto','scoot','van','bus'],r)));}}}}}
    /* tunnels: a portal with its name and a lit bore; two bores where the road is divided */
    for(const t of tc){const q=rd((t[0]+t[1])/2),dv=q.OL-q.OR>2,BO=dv?[[q.XL-.5,q.OR+.6],[q.OL-.6,q.XR+.5]]:[[q.XL-.5,q.XR+.5]],a=Math.max(t[0],s0),e=Math.min(t[1],s1),AY=4,tb=new B();let top=0;
      const AR=BO.map(([x0,x1])=>{const m=(x0+x1)/2,h=(x1-x0)/2,rz=Math.min(3.6,h*.62),A=[[x0,-.4],[x0,1.5],[x0,AY]];for(let j=1;j<10;j++){const g2=Math.PI*(1-j/10);A.push([m+h*Math.cos(g2),AY+rz*Math.sin(g2)]);}A.push([x1,AY],[x1,1.5],[x1,-.4]);top=Math.max(top,AY+rz);return A;}),TP=top+1.6;
      if(e>a){const n=Math.max(1,Math.ceil((e-a)/6));AR.forEach((A,bi)=>{const x0=A[0][0],x1=A[A.length-1][0];for(let k=0;k<n;k++){const u=lerp(a,e,k/n),v=lerp(a,e,(k+1)/n),m=(u+v)/2,ph=Math.abs(((m%18)+18)%18-9)/9,gl=Math.max(0,1-Math.min(m-t[0],t[1]-m)/40);
            for(let j=0;j<A.length-1;j++){const p=A[j],o=A[j+1],ym=(p[1]+o[1])/2,lt=.24+.5*(1-ph)*Math.max(.35,1-Math.abs(ym-4.2)/6)+gl*.3;tb.quad(P(c,u,...p),P(c,u,...o),P(c,v,...o),P(c,v,...p),shade(ym<2.2?mix3([.82,.78,.66],[.8,.84,.88],gl):mix3([.6,.55,.46],[.75,.8,.85],gl),lt*(.94+.1*hash(Math.round(m),j))));}
            tb.up(P(c,u,x0,.015),P(c,u,x1,.015),P(c,v,x1,.015),P(c,v,x0,.015),shade([.34,.33,.32],.35+.45*(1-ph)+gl*.4));
            for(const x of bi?[q.OL+.14,q.OE-.14]:[q.L+.14,dv?q.OR-.14:q.OE-.14])tb.up(P(c,u,x-.06,.04),P(c,u,x+.06,.04),P(c,v,x+.06,.04),P(c,v,x-.06,.04),[.5,.48,.42]);}
          for(let j=1;j<q.A.n;j++)for(const xm of dv?[(bi?q.OL:q.L)+j*q.w]:[q.L+j*q.w,q.OL+j*q.w])for(let s=Math.ceil(a/9)*9;s<e;s+=9)tb.up(P(c,s,xm-.07,.04),P(c,s,xm+.07,.04),P(c,s+3,xm+.07,.04),P(c,s+3,xm-.07,.04),[.5,.48,.42]);for(let s=Math.ceil(a/18)*18;s<e;s+=18)for(const x of[x0+.12,x1-.12])tb.box(frame(c,s,x,0),-.1,.1,4.4,4.62,-.9,.9,[1,.93,.74]);});
        c.g.add(new Mesh(own(tb.geo()),mTun));}
      for(const[zq,d]of[[t[0],-1],[t[1],1]]){if(zq<s0||zq>=s1)continue;const sk=k=>shade(col('#b0a898'),.92+hash(k,3)*.16),Z=zq+d*.35,V=(x,y,z=Z)=>P(c,z,x,y),face=(A,k)=>b.quad(...(d<0?A:[...A].reverse()),k),E0=q.XL-10,E1=q.XR+10;
        AR.forEach(A=>{const m=(A[0][0]+A[A.length-1][0])/2;for(let j=0;j<A.length-1;j++){const p=A[j],n=A[j+1];if(Math.abs(p[0]-n[0])>.01)face([V(...p),V(...n),V(n[0],TP),V(p[0],TP)],sk(j));const o=p=>{const dx=p[0]-m,dy=Math.max(0,p[1]-AY),l=Math.hypot(dx,dy)||1;return[p[0]+dx/l*.5,p[1]+dy/l*.5];},zo=zq+d*.6;face([V(...p,zo),V(...n,zo),V(...o(n),zo),V(...o(p),zo)],(j&1)?wh:bl);const Q2=[V(...p,zq),V(...n,zq),V(...n,zo),V(...p,zo)];b.quad(...(d<0?Q2:Q2.reverse()),shade(cc,.7));}});
        const ed=[E0,...BO.flat(),E1];for(let i=0;i<ed.length;i+=2)for(let y=-.5;y<TP;y+=(TP+.5)/5)for(let u=0;u<3;u++)face([V(lerp(ed[i],ed[i+1],u/3),y),V(lerp(ed[i],ed[i+1],(u+1)/3),y),V(lerp(ed[i],ed[i+1],(u+1)/3),y+(TP+.5)/5),V(lerp(ed[i],ed[i+1],u/3),y+(TP+.5)/5)],sk(u*7+Math.round(y*9)+i));
        const f=frame(c,zq,(E0+E1)/2,0),hw=(E1-E0)/2;b.box(f,-hw-.6,hw+.6,TP,TP+.8,...(d<0?[-.6,.9]:[-.9,.6]),cc);face([V(E0,TP+.7),V(E1,TP+.7),V(E1,18.4),V(E0,18.4)],col('#6b5f52'));
        if(t[2])board(plateTex(t[2],t[3]>=1?t[3].toFixed(1)+' km':Math.round(t[3]*100)*10+' m'),7.5,1.25,zq+d*.66,dv?(BO[0][0]+BO[0][1])/2:(E0+E1)/2,TP-.75,d<0?0:Math.PI);}}
    /* stops */
    for(const t of near){const k=stK(t),a=Math.max(t.s-PLH,s0),e=Math.min(t.s+PLH,s1),q=rd(t.s),here=s=>s>=s0&&s<s1,town=!!RD.city||!!rs83(t),ox=-bay83(t),Y=yt83(t),pv=col('#c9c2b4'),red=col('#b8312f'),cr=col('#efe6d0'),un=col('#dfe6ea');
      if(k==='toll'){const z=frame(c,t.s,0,0);if(here(t.s)){const X0=q.XL-2.2,X1=q.XR+2.2;b.box(z,X0,X1,5.5,6.9,-7,7,un);b.box(z,X0-.1,X1+.1,5.9,6.5,-7.1,7.1,col('#1f5fa8'));for(let x=X0+2;x<X1-1;x+=4){g.box(z,x-.8,x+.8,5.42,5.5,-4,4,[1,.96,.85]);halo.push(...P(c,t.s,x,5.3));}
          const is=[];for(let j=0;j<=q.A.n;j++)is.push(j?q.L+j*q.w:q.L-.35);for(let j=0;j<=q.A.n;j++)is.push(j<q.A.n?q.OL+j*q.w:q.OE+.35);for(const x of is){b.box(z,x-.2,x+.2,0,.26,-9,9,ye);b.box(z,x-.18,x+.18,0,5.5,-5.2,-4.9,st);b.box(z,x-.18,x+.18,0,5.5,4.9,5.2,st);b.box(z,x-.2,x+.2,.26,2.5,-1.1,1.1,un);pane(g,z,x+.22,1,1.2,2.1,-.8,.8,1);pane(g,z,x-.22,-1,1.2,2.1,-.8,.8,1);b.box(z,x-.06,x+.06,.2,1.2,-2.6,-2.45,ye);b.box(z,x-.05,x+.05,1.1,4,-2.56,-2.48,red);g.box(z,x-.16,x+.16,4.6,4.9,7.05,7.2,[.2,1,.35]);}
          board(boardR([t.mr&&t.mr!==t.en?t.mr:t.en,t.en===t.mr?'TOLL PLAZA':t.en.toUpperCase()],'#1f5fa8',1024,128),Math.min(12,(X1-X0)*.6),1.2,t.s-7.15,(q.XL+q.OR)/2+1,6.2,0);
          b.box(frame(c,t.s-4,X0-9,0),-3.5,3.5,-.4,3.4,-7,7,cr);}continue;}
      if(e>a){/* a paved lay-by, and the forecourt behind it */const far=k==='bus'&&town?-9+ox:-40;up2(far,h=>h.XL,h=>k==='bus'&&town?-.02:-.05,k==='bus'?col('#8e8c86'):col('#a3988a'),a,e);
        if(k==='bus'&&town){up2(-8.6+ox,-1.95+ox,.16,pv,a,e);strip(-1.95+ox,-1.95+ox,.16,-.03,shade(pv,.8),a,e);up2(-2.15+ox,-1.95+ox,.17,ye,a,e);strip(-8.6+ox,-8.6+ox,-.05,.16,shade(pv,.8),a,e);}else if(k==='bus'){const a2=Math.max(a,t.s-26),e2=Math.min(e,t.s+6);if(e2>a2){up2(-22.5,-18.4,.16,pv,a2,e2);strip(-18.4,-18.4,.16,-.03,shade(pv,.8),a2,e2);up2(-18.6,-18.4,.17,ye,a2,e2);strip(-22.5,-22.5,-.05,.16,shade(pv,.8),a2,e2);if(Y)up2(-22.5,-22.3,.17,ye,a2,e2);}}}
      if(k==='bus'){const gz=TL/2-1.6;/* shelter: roof, back wall, benches, a lit advert */for(let j=0;j<(town?2:0);j++){const s=t.s+gz-16+j*8;if(!here(s))continue;const f=frame(c,s,ox,.16),K1=town?un:red;b.box(f,-8.3,-3.5,2.95,3.1,-4,4,K1);b.box(f,-3.56,-3.44,2.75,3.15,-4,4,town?col('#1f6fb2'):cr);for(const z of[-3.6,3.6])b.box(f,-7.95,-7.8,0,3,z-.06,z+.06,st);b.box(f,-7.95,-7.85,town?1.9:0,town?2.95:2.2,-4,4,town?un:cr);b.box(f,-7.6,-7.1,.4,.48,-2.8,2.8,col('#8a5a35'));for(const z of[-2.4,2.4])b.box(f,-7.4,-7.3,0,.4,z-.05,z+.05,st);g.box(f,-6.4,-5.4,2.9,2.95,-1.2,1.2,[1,.95,.82]);halo.push(...P(c,s,-5.9+ox,2.9));if(j===0){b.box(f,-7.7,-4.6,.3,2.4,4.02,4.12,st);}}
        if(!town&&here(t.s-10)){/* an ST stand: a long bay platform under a red roof, set back from the road */const f=frame(c,t.s-10,-20.5,.16);b.box(f,-2.6,2.6,3.2,3.42,-16.5,16.5,red);b.box(f,2.45,2.65,2.75,3.2,-16.5,16.5,cr);for(let z=-16;z<=16;z+=4)if(Y)b.box(f,-.08,.08,0,3.2,z-.08,z+.08,st);else b.box(f,-1.95,-1.8,0,3.2,z-.08,z+.08,st);if(!Y)b.box(f,-2.05,-1.95,0,2.2,-16,16,cr);for(let z=-14;z<14;z+=4)if(Y){b.box(f,-.3,.3,.42,.5,z,z+2.6,col('#8a5a35'));for(const y of[.3,2.3])b.box(f,-.06,.06,0,.42,z+y-.05,z+y+.05,st);}else b.box(f,-1.7,-1.2,.42,.5,z,z+2.6,col('#8a5a35'));for(let z=-15;z<=15;z+=6){g.box(f,-.5,.5,3.14,3.2,z-.8,z+.8,[1,.95,.82]);halo.push(...P(c,t.s-10+z,-20.5,3.1));}for(let j=0;j<6;j++){const z=-15+j*5.5;b.box(f,2.66,2.7,2.8,3.15,z,z+1,ye);}}
        if(!town)for(const S of stalls73(t))if(here(S.q))stall73(b,g,frame(c,S.q,S.x,S.y),S.k,r);
        const sv=s=>{if(!here(s))return false;return true;};if(sv(t.s+gz-22.5)){const s=t.s+gz-22.5,x=-6+ox;for(const d of[-2,2])bx(s,x+d,-.06,.06,0,3.9,-.06,.06,st);bx(s,x,-2.3,2.3,2.5,3.95,.02,.08,red);board(boardR([t.mr||t.en,...(t.mr&&t.mr!==t.en?[t.en.toUpperCase()]:[])],'#b8312f',512,160),4.5,1.4,s,x,3.22,0);{const m=c.g.children[c.g.children.length-1].clone(),f=frame(c,s+.1,x,0);m.rotation.y+=Math.PI;m.position.set(f.x,3.22,f.z);c.g.add(m);}}
        if(!town&&here(t.s)){/* a bus station: the building, its sign, and buses drawn up in the yard */const f=frame(c,t.s-2,-40,-.1);b.box(f,-5,5,0,4.6,-15,15,cr);const cw=Y?6.4:9;b.box(f,-5.4,cw,4.6,4.95,-15.6,15.6,red);for(let z=-13;z<=13;z+=5.2){b.box(f,cw-1,cw-.7,0,4.6,z-.15,z+.15,cr);pane(g,f,5.04,1,1,3,z-1.6,z+1.6,r()<.8?1:.35);}g.box(f,5.5,cw-.5,4.5,4.6,-12,12,[.8,.74,.6]);board(boardR([(t.mr||t.en)+' बसस्थानक'],'#b8312f',1024,96),13,1.2,t.s-2,-39.9+cw,5.7,Math.PI/2);b.box(f,cw-.2,cw,5.05,6.35,-6.6,6.6,red);
          for(let j=0;j<7;j++){const z=t.s-57+j*4.7;if(hash(Math.round(t.s),60+j)<.86)park77(c,frame(c,z,-27,-.04,.35),vi77('bus',j+(hash(Math.round(t.s),7)*5|0)));}for(let j=0;j<(Y?0:2);j++){const z=t.s+24+j*14;park77(c,frame(c,z,-35.5,-.04,-Math.PI/2),vi77('bus',j+3));}}}
      else{/* food plaza, dhaba or a lorry halt */if(here(t.s)){const f=frame(c,t.s,-30,-.1),k1=col(k==='truck'?'#d98a3a':'#e9d9b8'),big=k==='food';b.box(f,-6,6,0,big?5.5:3.6,-13,13,k1);b.box(f,-6.6,big?9:10.5,big?5.5:3.6,big?5.9:3.8,-13.8,13.8,col(big?'#c0392b':'#7d7468'));for(let z=-11;z<=11;z+=4.4){b.box(f,8.2,8.4,0,big?5.5:3.6,z-.1,z+.1,st);pane(g,f,6.04,1,.6,big?3.4:2.5,z-1.6,z+1.6,1);if(!big){b.box(f,7,9.4,.7,.76,z-.5,z+.5,col('#8a5a35'));person(b,frame(c,t.s-z-1,-21.4,-.05,r()*6),r);}}
          for(let z=-12;z<=12;z+=1.2)g.box(f,10.4,10.5,big?5.2:3.4,big?5.32:3.52,z-.05,z+.05,pick([[1,.8,.3],[.4,1,.5],[1,.4,.4],[.5,.7,1]],r));halo.push(...P(c,t.s-8,-20,3.4),...P(c,t.s+8,-20,3.4));board(boardR([t.mr&&t.mr!==t.en?t.mr:t.en,k==='truck'?'ढाबा  ·  PARKING':'FOOD PLAZA'],k==='truck'?'#1f5fa8':'#b8312f',768,160),9,1.8,t.s,-19.2,big?7:4.9,Math.PI/2);b.box(f,10.5,10.7,big?5.9:3.8,big?8:5.9,-4.7,4.7,st);}
        for(const S of stalls73(t))if(here(S.q))stall73(b,g,frame(c,S.q,S.x,S.y),S.k,r);{/* parked vehicles: buses and lorries lengthwise, cars nose in, each with room round it and well clear of our own way through */let le=-1e9;for(let j=0;j<6;j++){const R=n=>hash(Math.round(t.s)+j*7,n),s=t.s-36+j*12+R(1)*4,ty=(k==='truck'?['truck','truck','jeep']:['car','bus','jeep','bus','car'])[R(2)*(k==='truck'?3:5)|0],big=ty==='bus'||ty==='truck',L=big?13:3;if(Math.abs(s-t.s)<=5||big&&s>t.s+3||s-L/2<le+1.2)continue;le=s+L/2;if(!here(s))continue;const f=frame(c,s,-15.8-R(3)*.5,-.03);if(big)park77(c,f,vi77(ty,j),Math.PI/2+(R(4)-.5)*.08);else still77(b,frame(c,s,-15.8,-.03,(R(5)<.5?0:Math.PI)+.15),()=>motor64(b,frame(c,s,-15.8,-.03,(R(5)<.5?0:Math.PI)+.15),r,ty));}}}
      if(k==='bus'&&op83(t)){/* v83: the stop across the road, for the way back: kerb, shelters, name board, and people waiting there */const uc=uc83(),bay=bay83(t),K=q=>q.XR+bay,a3=Math.max(s0,t.s-6),e3=Math.min(s1,t.s+uc+26),D=4.3;
        if(e3>a3){if(bay)up2(h=>h.XR-.05,h=>h.XR+bay*(1-smooth(t.s+uc+14,t.s+uc+26,0)),-.03,col('#8e8c86'),a3,e3);up2(K,h=>K(h)+D,.18,pv,a3,e3);strip(K,K,-.03,.18,shade(pv,.8),a3,e3);up2(K,h=>K(h)+.2,.19,ye,a3,e3);}
        for(let j=0;j<2;j++){const s=t.s+uc-((TL/2-1.6)-16+j*8);if(!here(s))continue;const x=K(rd(s)),f=frame(c,s,x,.18);b.box(f,.7,D-.2,2.95,3.1,-4,4,un);b.box(f,.64,.76,2.75,3.15,-4,4,col('#1f6fb2'));for(const z of[-3.6,3.6])b.box(f,D-.55,D-.4,0,3,z-.06,z+.06,st);b.box(f,D-.5,D-.4,1.9,2.95,-4,4,un);b.box(f,D-1.15,D-.65,.4,.48,-2.8,2.8,col('#8a5a35'));for(const z of[-2.4,2.4])b.box(f,D-.95,D-.85,0,.4,z-.05,z+.05,st);g.box(f,1.6,2.6,2.9,2.95,-1.2,1.2,[1,.95,.82]);halo.push(...P(c,s,x+2.1,2.9));
          for(let m=0;m<3;m++)person(b,frame(c,s-3+m*2.6+r()*.8,x+1.7+r()*.9,.18,r()*6.28),r);}
        {const s=t.s+uc-((TL/2-1.6)-22.5);if(here(s)){const x=K(rd(s))+2.2,f=frame(c,s,x,0);for(const d of[-1.5,1.5])b.box(f,d-.06,d+.06,0,3.9,-.06,.06,st);b.box(f,-1.8,1.8,2.6,3.9,.02,.08,red);const tx=[t.mr||t.en,...(t.mr&&t.mr!==t.en?[t.en.toUpperCase()]:[])];board(boardR(tx,'#b8312f',512,160),3.5,1.1,s,x,3.25,0);const m=c.g.children[c.g.children.length-1].clone(),f2=frame(c,s+.1,x,0);m.rotation.y+=Math.PI;m.position.set(f2.x,3.25,f2.z);c.g.add(m);}}}
      const n=k==='truck'?3:e>a?Math.round((e-a)/(town?4.5:4)*(Q.saver?.5:1)):0;for(let j=0;j<n;j++){const s=a+r()*Math.max(0,e-a);if(k==='bus'&&!town){const s2=t.s-26+r()*32;if(here(s2))person(b,frame(c,s2,-19.4-r()*2.8,.16,r()*6.28),r);continue;}if(Math.abs(s-t.s-TL*.3)<9&&k==='bus'){person(b,frame(c,s,-6+ox-r()*1.1,.16,r()*6.28),r);continue;}person(b,frame(c,s,k==='bus'?-4.6+ox-r()*3:-18.9-r()*1.6,k==='bus'?.16:-.04,r()*6.28),r);}
    }
    /* shops and flats along a street */
    if(wR.cty||wR.hs>1.5&&near.length){for(const l of[1,0])for(let s=s0+6;s<s1-4;){const W2=8+r()*5,m=s+W2/2,q=rd(m);s+=W2+(r()<.25?6:.6);if(q.ty==='acx'||inT(m,60)||onB(m)||nS(m)&&l||!l&&bayR(m,6)||r()<.12||!ok78(m,l?q.XL-19:q.XR+9,W2/2-8))continue;const fl=1+(r()*(wR.cty?4:2)|0),h=3.5+fl*3.1-3.1,dp=8+r()*3,x=l?q.XL-(q.ty==='city'?13.5:15):q.XR+(q.ty==='city'?4.6:8),f=frame(c,m,x,H(m,x)),d=l?-1:1,k=col(pick(WALL,r)),X=(a,e)=>d>0?[a,e]:[-e,-a];if(wR.ct){const S=CT[wR.ct];bl71(b,g,f,d,W2,dp,Math.max(2,Math.min(9,S.f[0]+(r()*(S.f[1]-S.f[0]+1)|0))),S,r,1);continue;}b.box(f,...X(0,dp),-.5,h+.4,-W2/2,W2/2,k,shade(k,.8));
        const sg=-d,fx=d>0?-.03:.03;for(let z=-W2/2+.4,i=0;z+3<W2/2+.2;z+=3.4,i++){pane(g,f,fx,sg,.25,2.5,z,z+2.9,r()<.8?1:.2);b.box(f,...X(-.9,0),2.75,2.85,z-.1,z+3,col(pick(['#2f6f8f','#b5553a','#3f7a4a','#c9a227','#7a4a8a'],r)));b.box(f,...X(-.14,0),2.9,3.6,z,z+2.9,col(pick(['#c0392b','#1f5fa8','#f2c230','#1e8449','#e8731f','#f4f2ea','#7a2e6a'],r)));}
        for(let j=1;j<fl;j++)for(let z=-W2/2+1;z<W2/2-1.4;z+=2.6)pane(g,f,fx,sg,.9+j*3.1,2.3+j*3.1,z,z+1.3,r()<.6?1:.25);for(let j=1;j<fl;j++)if(r()<.6)b.box(f,...X(-.9,0),j*3.1+.35,j*3.1+.45,-W2/2+.6,W2/2-.6,shade(k,.85));}}
  }
  /* our own bus, coach, van or lorry */
  function drive(){const K=RD.K,L=K.truck?lorry64(K,RD,fine):bus64(K,RD),tx=bin(side64(K,RD,fine&&!Q.phone)),mS=bin(new MeshStandardMaterial({map:tx,alphaTest:.45,roughness:.4,metalness:.05,envMap:mTrain.envMap}));mSide=mS;
    for(const q of L){const O=q.o,g=new Group(),mk=(geo,mt,sh)=>{const x=new Mesh(bin(geo),mt);x.castShadow=sh>0;x.receiveShadow=sh>=0;g.add(x);return x;};for(const[b,mt,sh]of[[O.body,mTrain,1],[O.det,mTrain,0],[O.tx,mS,1],[O.gls,mGlass,0],[O.glow,mTw,-1],[O.lamp,lampF,-1],[O.tail,mTail,-1],[O.amb,mAmb,-1]])if(!b.empty)mk(b.geo(),mt,sh);
      if(O.led){const a=new BufferGeometry(),p=[];for(const j of[0,1,2,0,2,3])p.push(...O.led[j]);a.setAttribute('position',new Float32BufferAttribute(p,3));a.setAttribute('uv',new Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2));mk(a,mLed,-1);}
      const c={g,off:q.off,h:q.h,leaf:[]};for(const[z,b,k]of O.doors||[]){const x=mk(b.geo(),mTrain,0);x.position.set(-K.W-.06,0,z);x.userData.k=k;c.leaf.push(x);}
      for(const z of O.gate||[])gates.push(c.off-z);sc.add(g);cars.push(c);for(const w of O.wh)for(const s of[1,-1])wls.push({c,z:w.z,x:s*(w.x-(w.dual?.13:0)),r:K.r,w:w.dual?1.9:1});}
    iT=new InstancedMesh(bin(tyre(fine?30:16).geo()),mBog,wls.length);iT.frustumCulled=false;iT.castShadow=true;sc.add(iT);trash.push(iT);}
  function build(i){const c={i,s0:i*CH,...(K78?(pth(i*CH),{cx:pX,cz:pZ}):{cx:Cx(i*CH),cz:-i*CH}),g:new Group(),own:[],T:[]},s0=c.s0,s1=s0+CH,b=new B(),g=new B(),w=[],halo=[],r=(c.g.userData.ch71=1,rng(seed+i*7919)),mid=regAt(s0+CH/2),wR=r()<mid[2]?mid[1]:mid[0];
    const near=stS.filter(t=>t.s+Math.max(PLH,t.end>0?t.D:0)+60>s0&&t.s-Math.max(PLH,t.end<0?t.D:0)-60<s1),own=q=>(c.own.push(q),q);lm76(c,b,g,s0,s1);
    /* ground */
    const sand=col('#e2cf9c'),rock=col('#7d7866'),cliff=col('#6b5f52'),snow=col('#f3f7fb'),bank=col('#8d8560'),SS=[];for(let k=0;k<=ST;k++)SS.push(s0+CH*k/ST);
    const tc=tn.filter(t=>t[1]>s0-40&&t[0]<s1+40);for(const t of tc)for(const q of[t[0],t[1]])if(q>s0+.1&&q<s1-.1)SS.push(q-.002,q+.002);if(K78)for(const k of K78)if(k.t&&k.s>s0+.1&&k.s<s1-.1)SS.push(k.s);SS.sort((a,e)=>a-e);
    const hs=SS.map(s=>{const q=regAt(s);return GX.map(x=>GP(c,s,x,H0(s,x,q)));});
    for(let m=0;m<SS.length-1;m++){if(SS[m+1]-SS[m]<.01)continue;const s=(SS[m]+SS[m+1])/2,ds=SS[m+1]-SS[m],k=Math.min(ST-1,Math.floor((s-s0)/CH*ST)),q=regAt(s),rv=river(s),vd=rv>.15&&lB.some(b=>(b[2]>20||b[3]==='f')&&s>b[0]-b[5]&&s<b[1]+b[5]),se=of(q,'sea'),lg=of(q,'lag');for(let j=0;j<GX.length-1;j++){const x=(GX[j]+GX[j+1])/2,a=hs[m][j],d=hs[m][j+1],e=hs[m+1][j+1],f=hs[m+1][j],R0=hash(i*ST+k,j+50)<q[2]?q[1]:q[0];
      const fi=R0.fld&&Math.abs(x)>28&&hash(Math.floor(s/45),j*3+1)<R0.fld?hash(Math.floor(s/60),j+9):hash(i*ST+k,j),ym=(a[1]+d[1]+e[1]+f[1])/4,sl=Math.max(Math.abs(a[1]-d[1])/(GX[j+1]-GX[j]),Math.abs(a[1]-f[1])/ds);
      let kk=shade(col(R0.g[fi*R0.g.length|0]),.93+hash(i*ST+k,j+7)*.14);if(!R0.fld||R0.mt>300)kk=mix3(kk,col(R0.g[0]),.82); // wild ground: soft patches, not fields
      if(se>.5&&(MR?4.7-x:x)>28&&ym<-1.3-EV)kk=shade(sand,.95+hash(k,j)*.08);else if(lg>.5&&(MR?4.7-x:x)<-30&&ym<-2-EV)kk=bank;else if(rv>.15&&!vd)kk=bank;else if(sl>.95)kk=mix3(R0.mt>200||R0.tc?cliff:rock,kk,.15+hash(k+i*ST,j)*.35);else if(x>-14&&x<18&&ym<2)kk=shade(kk,.9);
      if(R0.sn&&ym>R0.sn*(.8+.4*hash(i*ST+k,j+3)))kk=sl>1.3?mix3(kk,snow,.45):shade(snow,.93+hash(k,j)*.07);
      b.up(a,d,e,f,kk);}}
    /* sea, rivers and bridges */
    if(of(mid,'est')>.05)for(let k=0;k<ST;k++)for(const[x0,x1]of[[-340,-120],[-120,-30],[-30,38]]){const a=s0+CH*k/ST,e=a+CH/ST;b.up(GP(c,a,x0,-2.5-EV),GP(c,a,x1,-2.5-EV),GP(c,e,x1,-2.5-EV),GP(c,e,x0,-2.5-EV),shade(col(x0<-200?'#2f93a8':'#3f9cae'),.94+hash(i*ST+k,x0)*.13));}
    if(of(mid,'sea')>.05){for(let k=0;k<ST;k++)for(const[x0,x1]of[[38,80],[80,200],[200,420],[420,900]]){const a=s0+CH*k/ST,e=a+CH/ST;b.up(GP(c,a,x0,-2.5-EV),GP(c,a,x1,-2.5-EV),GP(c,e,x1,-2.5-EV),GP(c,e,x0,-2.5-EV),shade(col(x0<50?'#58b3b4':x0<120?'#2f93a8':'#1f7596'),.94+hash(i*ST+k,x0)*.13));}
      if(r()<.45){const f=frame(c,s0+r()*CH,170+r()*260,-2.5-EV,r()*6),t=[at(f,0,1.2,-2.5),at(f,0,1.2,3),at(f,0,8,0)],k=col('#f5f0e4');b.box(f,-1.1,1.1,0,1,-4,4,col(pick(['#b8433a','#2f5f8f','#e0a63a'],r)));b.tri(t[0],t[1],t[2],k);b.tri(t[1],t[0],t[2],k);}}
    if(of(mid,'vr')&&((i%7)+7)%7===3){const f=frame(c,s0+40,MR?-325:330,-2.5-EV),k=col('#6e6157');for(let j=0;j<7;j++){const p=at(f,(r()-.5)*70,0,(r()-.5)*60);blob(b,p[0],p[1],p[2],16+r()*12,6+r()*4,k,r);}THING.temple(b,{...f,y:f.y+7},r);const g2={...at(f,30,0,10)};b.box(f,24,34,0,14,-5,5,col('#9a8f82'));b.box(f,27,31,14,38,-2,2,col('#8e8070'));{const p=at(f,29,40,0);blob(b,...p,2.2,2.6,col('#8e8070'),r);}}
    if(of(mid,'lag')>.05&&of(mid,'est')<.5){for(let k=0;k<ST;k+=2){const a=s0+CH*k/ST,e=a+CH/ST*2;b.up(GP(c,a,-230,-2.1-EV),GP(c,a,-34,-2.1-EV),GP(c,e,-34,-2.1-EV),GP(c,e,-230,-2.1-EV),shade(col('#5d9a96'),.94+hash(i,k)*.12));}
      if(r()<.35){const f=frame(c,s0+r()*CH,-80-r()*50,-2.1-EV,r()*.6),k=col('#8a6a45');b.box(f,-2,2,0,1,-8,8,col('#4a3524'));b.box(f,-1.7,1.7,1,2.6,-5.5,6,k);b.gable(f,-2.1,2.1,2.6,1,-6,6.5,col('#b08d5c'),k);}} // houseboat
    for(const q of br){const run=q[5],D=q[2],kd=q[3],a=Math.max(q[0]-run,s0),e=Math.min(q[1]+run,s1);if(e<=a)continue;
      if(kd==='f');else if(D<20)for(const[x0,x1]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])b.up(GP(c,a,x0,-D*.8),GP(c,a,x1,-D*.8),GP(c,e,x1,-D*.8),GP(c,e,x0,-D*.8),shade(col('#3f86a0'),.95+hash(i,x0)*.1));
      else{const m=(q[0]+q[1])/2,w=Math.min(16,(q[1]-q[0])*.16);for(let j=0;j<2;j++){const u=Math.max(a,m-w+j*w),v=Math.min(e,m+j*w);if(v>u)for(const[x0,x1]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])b.up(GP(c,u,x0,-D+Math.max(Math.abs(x0),0)*.11+1.4),GP(c,u,x1,-D+Math.abs(x1)*.11+1.4),GP(c,v,x1,-D+Math.abs(x1)*.11+1.4),GP(c,v,x0,-D+Math.abs(x0)*.11+1.4),shade(col('#6fa9b4'),.95+j*.06));}}
      if(EV||RD)continue;const ext=kd==='m'?4:30,a2=Math.max(q[0]-ext,s0),e2=Math.min(q[1]+ext,s1),st=col(kd==='a'?'#8f9aa4':'#6f7c8a'),cc=col('#bdb6a8');if(e2<=a2)continue;
      if(kd==='v'){const sw=(x0,x1,y0,y1,k)=>{sweep(b,c,a2,e2,[x1,y0],[x1,y1],k);sweep(b,c,a2,e2,[x0,y1],[x0,y0],k);sweep(b,c,a2,e2,[x1,y1],[x0,y1],shade(k,1.08));};
        sw(-3.6,-3.3,-1.1,.5,cc);sw(8,8.3,-1.1,.5,cc);sweep(b,c,a2,e2,[8,-.95],[-3.3,-.95],shade(cc,.8));
        if(q[2]>80){/* steel truss girders on tall twin-legged concrete piers */const y0=-9.5,y1=-1.6,sc=col('#7a8794'),dk=col('#5d6873');for(const x of[-2.6,7.3]){for(const y of[y0,y1]){sweep(b,c,a2,e2,[x+.35,y-.4],[x+.35,y+.4],sc);sweep(b,c,a2,e2,[x-.35,y+.4],[x-.35,y-.4],sc);sweep(b,c,a2,e2,[x+.35,y+.4],[x-.35,y+.4],shade(sc,1.1));sweep(b,c,a2,e2,[x-.35,y-.4],[x+.35,y-.4],dk);}}
          for(let s=Math.ceil((a2-q[0])/10)*10+q[0],lim=q[1]+ext-9;s<e2&&s<=lim;s+=10){const j=Math.round((s-q[0])/10),f=frame(c,s,2.35,0);for(const x of[-2.6,7.3]){b.box(frame(c,s,x,0),-.2,.2,y0,y1,-.2,.2,sc);const u=j%2?[y0,y1]:[y1,y0],A=P(c,s,x,u[0]),E=P(c,s+10,x,u[1]),w=.24;for(const g of[1,-1]){const Q=[[A[0]+g*.2,A[1]-w,A[2]],[E[0]+g*.2,E[1]-w,E[2]],[E[0]+g*.2,E[1]+w,E[2]],[A[0]+g*.2,A[1]+w,A[2]]];b.quad(...(g>0?Q:Q.reverse()),sc);}}b.box(f,-4.9,4.9,y0-.2,y0+.2,-.18,.18,dk);}
          for(let s=Math.ceil((a2-q[0])/62)*62+q[0];s<e2;s+=62){const h=H(s,2,0);if(h>y0-3)continue;const f=frame(c,s,2.35,0),T=y0-1.9,n=Math.max(2,Math.round((T-h)/22));for(const g of[-1,1])for(let j=0;j<n;j++){const v0=lerp(h-3,T,j/n),v1=lerp(h-3,T,(j+1)/n),t=u=>(T-u)/110,cx=u=>g*(4.1+4.6*t(u)),w=u=>1.1+1.5*t(u),d=u=>1.7+2.4*t(u),V=(u,a,e)=>at(f,cx(u)+a*w(u),u,e*d(u)),k=shade(cc,.96+.06*(j%2));
              for(const[a0,e0,a1,e1]of[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]])b.quad(V(v0,a0,e0),V(v0,a1,e1),V(v1,a1,e1),V(v1,a0,e0),k);if(j)b.box(f,-4.1-4.6*t(v0),4.1+4.6*t(v0),v0-1.1,v0+1.1,-1.1,1.1,shade(cc,.9));}
            b.box(f,-7.4,7.4,T,y0-.4,-2.3,2.3,shade(cc,1.05));}
          for(let s=Math.ceil(a2/2.5)*2.5;s<e2;s+=2.5)for(const x of[-3.45,8.15])b.box(frame(c,s,x,0),-.04,.04,.5,1.35,-.04,.04,col('#c8ced4'));for(const x of[-3.45,8.15])sweep(b,c,a2,e2,x<0?[x+.05,1.3]:[x+.05,1.3],[x-.05,1.3],col('#c8ced4'));}
        else if(q[2]>50){sweep(b,c,a2,e2,[8.3,-3.4],[8.3,-1.1],cc);sweep(b,c,a2,e2,[-3.6,-1.1],[-3.6,-3.4],cc);sweep(b,c,a2,e2,[-3.6,-3.4],[8.3,-3.4],shade(cc,.7));
          for(let s=Math.ceil((a2-q[0])/40)*40+q[0];s<e2;s+=40){const h=H(s,2,0);if(h>-6)continue;const f=frame(c,s,2.35,0);for(let j=0;j<4;j++){const y0=lerp(h-2,-3.4,j/4),y1=lerp(h-2,-3.4,(j+1)/4),w=3.6-j*.45;b.box(f,-w,w,y0,y1,-w*.55,w*.55,cc);}}} // tall concrete piers
        else{const BY=16,n=8;for(let s=Math.floor((a2-q[0])/BY)*BY+q[0];s<e2;s+=BY)for(let j=0;j<n;j++){const u0=s+BY*j/n,u1=s+BY*(j+1)/n;if(u0<a2-.01||u0>=e2)continue;const yy=u=>{const t=clamp((u*BY-BY/2)/(BY/2-1.6),-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-t*t));},h=Math.min(H(u0,0),H(u1,0))-2,pi=j===0||j===n-1,y0=pi?Math.min(h,-4):yy(j/n),y1=pi?Math.min(h,-4):yy((j+1)/n),k=shade(col('#8d7f6d'),.92+hash(Math.round(u0),j)*.14); // stone arches
            b.quad(P(c,u0,8.3,y0),P(c,u1,8.3,y1),P(c,u1,8.3,-1.1),P(c,u0,8.3,-1.1),k);b.quad(P(c,u1,-3.6,y1),P(c,u0,-3.6,y0),P(c,u0,-3.6,-1.1),P(c,u1,-3.6,-1.1),k);
            if(!pi)b.quad(P(c,u0,-3.6,y0),P(c,u1,-3.6,y1),P(c,u1,8.3,y1),P(c,u0,8.3,y0),shade(k,.75));else{const u=j?u0:u1,g=j?1:-1,Q=[P(c,u,-3.6,h),P(c,u,8.3,h),P(c,u,8.3,yy(j?j/n:1/n)),P(c,u,-3.6,yy(j?j/n:1/n))];b.quad(...(j?Q:Q.reverse()),shade(k,.8));}}}}
      else{for(const x of[0,4.7]){sweep(b,c,a2,e2,[x+2,-2.6],[x+2,-.3],st);sweep(b,c,a2,e2,[x-2,-.3],[x-2,-2.6],st);sweep(b,c,a2,e2,[x-2,-2.6],[x+2,-2.6],st);}
        for(const x of[-2.6,7.3]){sweep(b,c,a2,e2,[x+.06,.75],[x-.06,.75],col('#c7ced6'));sweep(b,c,a2,e2,[x+.05,.65],[x+.05,.75],st);sweep(b,c,a2,e2,[x-.05,.75],[x-.05,.65],st);}
        if(kd==='m'){for(const s of[q[0]+1,(q[0]+q[1])/2,q[1]-1])if(s>=s0&&s<s1)b.box(frame(c,s,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,col('#b9b2a4'));}
        else if(kd==='r'||kd==='o')for(let s=Math.ceil(a2/30)*30;s<e2;s+=30)b.box(frame(c,s,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,col('#b9b2a4'));
        else{/* the great steel arch */const m=(q[0]+q[1])/2,half=(q[1]-q[0])*.36,ya=s=>-4-(D-26)*Math.pow(Math.min(1,Math.abs(s-m)/half),2);for(let s=Math.max(s0,Math.ceil((m-half)/10)*10);s<Math.min(s1,m+half);s+=10)for(const x of[-3,7.7]){const t=Math.min(s+10,m+half),A=P(c,s,x,ya(s)),E=P(c,t,x,ya(t)),o=1.6,U=p=>[p[0],p[1]+o,p[2]],L=p=>[p[0],p[1]-o,p[2]],w=.9,X=(p,d)=>[p[0]+d,p[1],p[2]];
              b.quad(X(L(A),w),X(L(E),w),X(U(E),w),X(U(A),w),st);b.quad(X(L(E),-w),X(L(A),-w),X(U(A),-w),X(U(E),-w),st);b.up(X(U(A),-w),X(U(A),w),X(U(E),w),X(U(E),-w),shade(st,1.1));b.quad(X(L(A),-w),X(L(E),-w),X(L(E),w),X(L(A),w),shade(st,.7));}
          for(let s=Math.ceil(a2/30)*30;s<e2;s+=30){const inA=Math.abs(s-m)<half,h=inA?ya(s):H(s,2,0)-2;if(h<-3.5)for(const x of[-3,7.7])b.box(frame(c,s,x,0),-.7,.7,h,-2.6,-.7,.7,st);if(inA&&h<-6)b.box(frame(c,s,2.35,0),-5.3,5.3,h-.5,h+.5,-.5,.5,st);}}
        /* long river bridges carry a truss over the train, as in the 2D view */
        if(kd==='r'&&q[1]-q[0]>=160){const t0=q[0]-5,t1=q[1]+5,a3=Math.max(t0,s0),e3=Math.min(t1,s1),TY=HI?9.4:8.6;if(e3>a3)for(const x of[-2.9,7.6]){sweep(b,c,a3,e3,[x+.2,TY],[x-.2,TY],st);sweep(b,c,a3,e3,[x+.2,TY-.45],[x+.2,TY],st);sweep(b,c,a3,e3,[x-.2,TY],[x-.2,TY-.45],st);sweep(b,c,a3,e3,[x-.2,TY-.45],[x+.2,TY-.45],st);}
          for(let s=t0,j=0;s<=t1+.1;s+=10,j++){if(s<s0||s>=s1)continue;for(const x of[-2.9,7.6]){b.box(frame(c,s,x,0),-.14,.14,-.6,TY,-.16,.16,st);if(s+10<=t1+.1)for(const g of[1,-1]){const u=j%2?[-.3,TY-.2]:[TY-.2,-.3],A=P(c,s,x,u[0]),E=P(c,s+10,x,u[1]),w=.17,Q=[[A[0],A[1]-w,A[2]],[E[0],E[1]-w,E[2]],[E[0],E[1]+w,E[2]],[A[0],A[1]+w,A[2]]];b.quad(...(g>0?Q:Q.reverse()),st);}}b.box(frame(c,s,2.35,0),-5.2,5.2,TY-.5,TY-.1,-.12,.12,st);}}
        else if(kd==='m')for(let s=Math.ceil(a2/5)*5;s<e2;s+=5)for(const x of[-2.6,7.3])b.box(frame(c,s,x,0),-.05,.05,-.4,.75,-.05,.05,st);}}
    /* tunnels: a stone portal with its name, and a lit bore */
    for(const t of RD?[]:tc){const AR=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let j=1;j<10;j++){const a=Math.PI*(1-j/10);AR.push([2.35+5.85*Math.cos(a),3.8+5*Math.sin(a)]);}AR.push([8.2,3.8],[8.2,1.4],[8.2,-1]);
      const a=Math.max(t[0],s0),e=Math.min(t[1],s1),tb=new B();if(e>a){const n=Math.max(1,Math.ceil((e-a)/6));for(let k=0;k<n;k++){const u=lerp(a,e,k/n),v=lerp(a,e,(k+1)/n),m=(u+v)/2,ph=Math.abs(((m%24)+24)%24-12)/12,dp=Math.min(m-t[0],t[1]-m),gl=Math.max(0,1-dp/40);
            for(let j=0;j<AR.length-1;j++){const p=AR[j],q=AR[j+1],up=1-Math.abs((p[1]+q[1])/2-4.4)/6,lt=.16+.5*(1-ph)*Math.max(.25,up)+gl*.3;tb.quad(P(c,u,...p),P(c,u,...q),P(c,v,...q),P(c,v,...p),shade(mix3([.62,.55,.44],[.75,.8,.85],gl),lt*(.94+.1*hash(Math.round(m),j))));}
            tb.up(P(c,u,-3.5,-.9),P(c,u,8.2,-.9),P(c,v,8.2,-.9),P(c,v,-3.5,-.9),shade([.4,.36,.3],.3+.4*(1-ph)+gl*.4));}
          for(const[x,y]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]]){const g=x<0?1:-1;g>0?sweep(tb,c,a,e,[x,y+.1],[x,y],[.05,.05,.06]):sweep(tb,c,a,e,[x,y],[x,y+.1],[.05,.05,.06]);}
          for(let s=Math.ceil(a/24)*24;s<e;s+=24)for(const[x,d]of[[-3.4,.14],[7.96,.14]])tb.box(frame(c,s,x,0),0,d,4.3,4.5,-.7,.7,[1,.9,.66]);
        c.g.add(new Mesh(own(tb.geo()),mTun));}
      for(const[q,d]of[[t[0],-1],[t[1],1]]){if(q<s0||q>=s1)continue;const sk=k=>shade(col('#a2988a'),.9+hash(k,3)*.2),Z=q+d*.35,V=(x,y,z=Z)=>P(c,z,x,y),face=(A,k)=>b.quad(...(d<0?A:[...A].reverse()),k),TP=12.2;
        for(let j=0;j<AR.length-1;j++){const p=AR[j],n=AR[j+1];if(Math.abs(p[0]-n[0])>.01)face([V(...p),V(...n),V(n[0],TP),V(p[0],TP)].map((v,m)=>v),sk(j));
          const o=p=>{const dx=p[0]-2.35,dy=Math.max(0,p[1]-3.8),l=Math.hypot(dx,dy)||1;return[p[0]+dx/l*.9,p[1]+dy/l*.9];},zo=q+d*.6;face([V(...p,zo),V(...n,zo),V(...o(n),zo),V(...o(p),zo)],shade(col('#c9c0b0'),j%2?1:.9)); // ring of cut stone
          const Q=[V(...p,q),V(...n,q),V(...n,zo),V(...p,zo)];b.quad(...(d<0?Q:Q.reverse()),shade(col('#8d8474'),.8));}
        if(EV)for(let j=0;j<7;j++)for(let u=0;u<6;u++){const x0=lerp(-14.5,18.5,u/6),x1=lerp(-14.5,18.5,(u+1)/6),y0=lerp(-2-EV,-1.2,j/7),y1=lerp(-2-EV,-1.2,(j+1)/7);face([V(x0,y0),V(x1,y0),V(x1,y1),V(x0,y1)],sk(u*5+j*3));} // the hillside under a viaduct that runs into the bore
        for(const[x0,x1]of[[-14.5,-3.5],[8.2,18.5]])for(let y=-1.2;y<TP;y+=1.675)for(let u=0;u<4;u++)face([V(lerp(x0,x1,u/4),y),V(lerp(x0,x1,(u+1)/4),y),V(lerp(x0,x1,(u+1)/4),y+1.675),V(lerp(x0,x1,u/4),y+1.675)],sk(u*7+Math.round(y*9)));
        const f=frame(c,q,2.35,0),zz=d<0?[-.4,.9]:[-.9,.4];b.box(f,-17.2,16.6,TP,TP+.8,...(d<0?[-.6,.9]:[-.9,.6]),col('#bdb4a4'));b.box(f,-14,14,TP+.8,TP+2.6,...(d<0?[-.1,.9]:[-.9,.1]),col('#9a9082'));face([V(-14.5,TP+.7),V(18.5,TP+.7),V(18.5,18),V(-14.5,18)].map((v,m)=>v),cliff);
        if(t[2]){const tx=own(plateTex(t[2],t[3]>=1?t[3].toFixed(1)+' km':Math.round(t[3]*1000/10)*10+' m')),mt=own(new MeshLambertMaterial({map:tx,emissive:'#ffffff',emissiveMap:tx,emissiveIntensity:0})),pg=own(new PlaneGeometry(9,1.5)),m=new Mesh(pg,mt),p=P(c,q+d*.72,2.35,10.95);mSign.push(mt);m.position.set(...p);m.rotation.y=-Math.atan2(f.rz,f.rx)+(d<0?0:Math.PI);c.g.add(m);}}}
    /* level crossings: road, lowered booms, the gatekeeper's hut and a queue */
    for(const q of gt){if(q<s0||q>=s1)continue;const rd=col('#4b4b50'),y0=x=>(of(mid,'lag')>.05?Math.max(H(q-3,x),H(q+3,x),-1.4):H(q,x))+.1,XR=[];for(let x=-260;x<-14;x+=12)XR.push(x);XR.push(-14,-6.4);for(let j=0;j<XR.length-1;j++)b.up(P(c,q-3.2,XR[j],y0(XR[j])),P(c,q-3.2,XR[j+1],y0(XR[j+1])),P(c,q+3.2,XR[j+1],y0(XR[j+1])),P(c,q+3.2,XR[j],y0(XR[j])),rd);
      const XL=[11.2,18,30,60,100,170,260];for(let j=0;j<(of(regAt(q),'sea')>.3?1:XL.length-1);j++)b.up(P(c,q-3.2,XL[j],y0(XL[j])),P(c,q-3.2,XL[j+1],y0(XL[j+1])),P(c,q+3.2,XL[j+1],y0(XL[j+1])),P(c,q+3.2,XL[j],y0(XL[j])),rd);
      for(const[u,v,h0,h1]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])b.up(P(c,q-3.2,u,h0),P(c,q-3.2,v,h1),P(c,q+3.2,v,h1),P(c,q+3.2,u,h0),col('#5a5752'));
      for(const[x,g]of[[-5.2,1],[10,-1]]){const f=frame(c,q,x,-.8);b.box(f,-.25,.25,0,1.2,g*4-.25,g*4+.25,col('#d8d4c8'));for(let j=0;j<8;j++)b.box(f,-.05,.05,1,1.12,g*4-(g>0?(j+1)*1.02:-j*1.02),g*4-(g>0?j*1.02:-(j+1)*1.02),col(j%2?'#f4f2ec':'#c62828'));b.box(f,-.06,.06,0,3,g*-4.6-.06,g*-4.6+.06,mk0);for(const z of[-.3,.3])b.box(f,-.16,.16,2.5,2.8,g*-4.6+z-.14,g*-4.6+z+.14,col('#e8382c'));}
      const hf=frame(c,q+9,-11,-.9);b.box(hf,-1.8,1.8,0,2.9,-1.8,1.8,col('#e8dfc8'));b.gable(hf,-2.2,2.2,2.9,1.1,-2.2,2.2,col('#9a4a2a'),col('#e8dfc8'));pane(g,hf,1.84,1,1.1,2.1,-1.2,-.1,1);person(b,frame(c,q+5.5,-7.6,-.85),r);
      for(const[x0,g]of of(regAt(q),'sea')>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let x=x0;for(let j=0,n=2+r()*3|0;j<n;j++){const X=x+g*2.4,f=frame(c,q+(g<0?1.5:-1.5),X,y0(X),g<0?0:Math.PI);still77(b,f,()=>motor(b,f,r));x+=g*7;}for(let j=0;j<3;j++)person(b,frame(c,q+(r()-.5)*5,x0+g*(r()*1.2-.8),y0(x0)-.05,r()*6),r);}}
    /* trackbed, rails, masts and wires */
    if(!EV&&!RD){const p=[],n=[],u=[],K=8,X=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(const ox of[0,4.7])for(let k=0;k<K;k++){const a=Math.max(TE[0],s0+CH*k/K),e=Math.min(TE[1],s0+CH*(k+1)/K);if(e<=a)continue;for(let j=0;j<3;j++){const q=X[j],t=X[j+1];
        for(const[s,z]of[[a,q],[a,t],[e,t],[a,q],[e,t],[e,q]]){p.push(...P(c,s,ox+z[0],z[1]));n.push(j===0?-.5:j===2?.5:0,j===1?1:.86,0);u.push(z[2],(s-s0)/2.4);}}}
      /* v77 side tracks: the same bed and sleepers as the main line; at each turnout long sleepers under both tracks, switch rails that taper to a point, a cast crossing where the rails meet, and check rails */
      const RL=col('#9aa0a6'),RS=col('#6e5a4a'),TB=col('#bdb8ae'),TS=col('#8f897e'),DK=col('#2b2724'),CS=col('#6f6a66');
      for(const t of yds77(s0,s1))for(const y of yard77(t)){const F=q=>at77(y,q)??y.O,D=y.X-y.O,sg=Math.sign(D),sp=(a,e,f)=>{a=Math.max(a,s0,TE[0]);e=Math.min(e,s1,TE[1]);if(e<=a+1e-6)return;const m=Math.ceil((e-a)/(a<y.i[1]||e>y.o[0]?1.2:15));for(let k=0;k<m;k++)f(lerp(a,e,k/m),lerp(a,e,(k+1)/m));};
        const ln=(a,e,x,w,yy=0,k=RL,ks=RS,yb=-.17)=>sp(a,e,(q,z)=>{const x0=x(q),x1=x(z),w0=w(q),w1=w(z);b.quad(P(c,z,x1+w1,yy),P(c,z,x1-w1,yy),P(c,q,x0-w0,yy),P(c,q,x0+w0,yy),k);if(ks){b.quad(P(c,z,x1+w1,yb),P(c,z,x1+w1,yy),P(c,q,x0+w0,yy),P(c,q,x0+w0,yb),ks);b.quad(P(c,z,x1-w1,yy),P(c,z,x1-w1,yb),P(c,q,x0-w0,yb),P(c,q,x0-w0,yy),ks);}});
        const h4=()=>.04;
        if(y.xo){if(y.i[0]>-1e8)sp(y.i[0],y.i[1],bd);}else{sp(y.i[0],y.i[1],bd);sp(y.i[1],y.o[0],bd);sp(y.o[0],y.o[1],bd);}
        function bd(q,z){const x0=F(q),x1=F(z);for(let j=0;j<3;j++){const A=X[j],E=X[j+1];for(const[s,w,x]of[[q,A,x0],[q,E,x0],[z,E,x1],[q,A,x0],[z,E,x1],[z,A,x1]]){p.push(...P(c,s,x+w[0],w[1]-.012));n.push(j===0?-.5:j===2?.5:0,j===1?1:.86,0);u.push(w[2],(s-s0)/2.4);}}}
        if(!y.xo)for(const r0 of[-.84,.84])ln(y.i[1],y.o[0],()=>y.X+r0,h4);
        for(const[T0,T1,up]of[[y.i[0],y.i[1],1],[y.o[0],y.o[1],0]]){if(T1<s0-3||T0>s1+3)continue;const d=q=>Math.abs(F(q)-y.O),hit=v=>{let a=T0,e=T1;for(let k=0;k<30;k++){const m=(a+e)/2;if((d(m)<v)===!!up)a=m;else e=m;}return(a+e)/2;},dr=up?1:-1,seg=(q,m,f)=>dr>0?f(q,q+m):f(q-m,q),w=q=>clamp(.012+(d(q)-.02)*.2,.012,.04);
          const q1=hit(.02),qx=hit(1.68),md=(T0+T1)/2,[a,e]=up?[q1,y.xo?md:T1]:[y.xo?md:T0,q1];ln(a,e,q=>F(q)+sg*.84,h4,.001);ln(a,e,q=>F(q)-sg*.84,w,.001);
          for(let q=Math.ceil((Math.max(T0,s0)-s0-.31)/.6)*.6+s0+.31;q<Math.min(T1,s1);q+=.6){const v=d(q);if(v<.05||v>(y.xo?2.35:3.3))continue;const f=frame(c,q,0,0),x=F(q),lo=v<2.3?Math.min(y.O,x)-1.27:x-1.24,hi=v<2.3?Math.max(y.O,x)+1.27:x+1.24;b.box(f,lo,hi,-.24,-.155,-.12,.12,TS,TB);for(const o of v<2.3?[y.O,x]:[x])for(const r0 of[-.84,.84])b.box(f,o+r0-.11,o+r0+.11,-.155,-.145,-.08,.08,DK);}
          const X1=y.O+sg*.84;/* the crossing: a cast block, dark grooves for the wheel flanges, wing rails, and check rails on the far side of each track */
          seg(qx-dr*.9,2.5,(g,z)=>ln(g,z,q=>(X1+F(q)-sg*.84)/2,q=>.07+Math.abs(X1-F(q)+sg*.84)/2,-.03,CS,RS));
          seg(qx-dr*.7,2,(g,z)=>{ln(g,z,()=>X1-sg*.068,()=>.024,.004,DK,null);ln(g,z,q=>F(q)-sg*.84+sg*.068,()=>.024,.004,DK,null);});
          seg(qx-dr*.1,2.1,(g,z)=>{const fl=q=>.125+.05*smooth(1.3,2,Math.abs(q-qx));ln(g,z,q=>X1-sg*fl(q),()=>.03);ln(g,z,q=>F(q)-sg*.84+sg*fl(q),()=>.03);});
          const ck=q=>.115+.06*smooth(1.3,2.1,Math.abs(q-qx));ln(qx-2.1,qx+2.1,q=>y.O-sg*(.84-ck(q)),()=>.028);ln(qx-2.1,qx+2.1,q=>F(q)+sg*(.84-ck(q)),()=>.028);
          /* the point motor and its rod */const qm=q1+dr*.6;if(qm>=s0&&qm<s1){const f=frame(c,qm,y.O,0);b.box(f,sg>0?1.55:-2.15,sg>0?2.15:-1.55,-.17,.1,-.42,.42,col('#8b9096'),col('#a9aeb3'));b.box(f,sg>0?-.8:-1.6,sg>0?1.6:.8,-.13,-.1,-.03,.03,DK);}}}
      const q=own(new BufferGeometry());q.setAttribute('position',new Float32BufferAttribute(p,3));q.setAttribute('normal',new Float32BufferAttribute(n,3));q.setAttribute('uv',new Float32BufferAttribute(u,2));const m=new Mesh(q,mBal);m.receiveShadow=true;c.g.add(m);}
    if(o.unit&&o.unit.rack&&of(mid,'rk')>.5)for(const x of[0,4.7]){b.box(frame(c,s0,x,0),-.001,.001,-.3,-.29,0,.01,col('#555555'));sweep(b,c,s0,s1,[x+.07,-.1],[x-.07,-.1],col('#6a7078'));sweep(b,c,s0,s1,[x+.07,-.3],[x+.07,-.1],col('#4e545c'));sweep(b,c,s0,s1,[x-.07,-.1],[x-.07,-.3],col('#4e545c'));for(let s=s0;s<s1;s+=.8)b.box(frame(c,s,x,0),-.07,.07,-.1,.03,-.2,.2,col('#8a9098'));}
    const rail=col('#9aa0a6'),rs=col('#6e5a4a'),mk=col('#8d959e'),ins=col('#7a3b2c');const d0=Math.max(s0,TE[0]),d1=Math.min(s1,TE[1]);for(const x of RD||d1<=d0?[]:[-.84,.84,3.86,5.54]){sweep(b,c,d0,d1,[x+.04,0],[x-.04,0],rail);sweep(b,c,d0,d1,[x+.04,-.17],[x+.04,0],rs);sweep(b,c,d0,d1,[x-.04,0],[x-.04,-.17],rs);}for(const t of stS)if(t.end&&t.s+t.end*t.D>=s0&&t.s+t.end*t.D<s1)head81(b,g,c,t,r,halo,own);
    for(const s of RD?[]:[s0+30,s0+90]){if(s<TE[0]+3||s>TE[1]-3||tunAt(s,3)||EV&&stS.some(t=>Math.abs(t.s-s)<PLH+4))continue;const q=stS.some(t=>Math.abs(t.s-s)<PLH+8);for(const[x7,d]of[[q?-9.3:-3.3,0],[q?13.6:8,4.7]]){const x=mx77(s,x7,d);const f=frame(c,s,x,0),sg=Math.sign(d-x),L=Math.abs(d-x),arm=(y,h)=>b.box(f,sg>0?.1:-L-.2,sg>0?L+.2:-.1,y,y+h,-.04,.04,mk);
      b.box(f,-.13,.13,-1.4,MW+.8,-.13,.13,mk);arm(MW-.05,.08);arm(CW+.32,.06);b.box(f,sg>0?.2:-.65,sg>0?.65:-.2,MW-.16,MW+.14,-.09,.09,ins);}}
    for(const x of RD?[]:[0,4.7])for(const a of[s0+30,s0+90])for(let j=0;j<6;j++){const u0=j/6,u1=(j+1)/6,um=(u0+u1)/2,sa=a+60*u0,sb=a+60*u1;if(sb<TE[0]+2||sa>TE[1]-2)continue;const sag=u=>MW-4*u*(1-u)*1.05;w.push(...P(c,sa,x,sag(u0)),...P(c,sb,x,sag(u1)),...P(c,sa,x,CW),...P(c,sb,x,CW),...P(c,(sa+sb)/2,x,sag(um)),...P(c,(sa+sb)/2,x,CW));}
    if(!EV&&!RD)for(const t of yds77(s0,s1))for(const y of yard77(t)){if(y.xo)continue;for(let q=Math.max(s0,y.i[0]+20,TE[0]+2);q<Math.min(s1,y.o[1]-20,TE[1]-2);q+=20){const z=Math.min(q+20,s1,TE[1]-2),A=at77(y,q),E=at77(y,z);if(A==null||E==null)continue;w.push(...P(c,q,A,CW),...P(c,z,E,CW),...P(c,q,A,CW+1.1),...P(c,z,E,CW+1.1),...P(c,q,A,CW),...P(c,q,A,CW+1.1));}}
    /* a metro: viaduct on single piers with a road beneath, and stations up in the air */
    if(EV){const dk=col('#cfcabf'),ud=shade(dk,.72),gy=-.9-EV,rd=col('#45454b'),rk=s=>river(s)>.02;
      if(d1>d0){sweep(b,c,d0,d1,[7.9,-.28],[-3.2,-.28],shade(dk,.8));for(const[x0,x1,y0,y1]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]]){sweep(b,c,d0,d1,[x1,y0],[x1,y1],dk);sweep(b,c,d0,d1,[x0,y1],[x0,y0],dk);sweep(b,c,d0,d1,[x1,y1],[x0,y1],shade(dk,1.07));}
      sweep(b,c,d0,d1,[8.2,-1.45],[8.2,-1.1],dk);sweep(b,c,d0,d1,[-3.5,-1.1],[-3.5,-1.45],dk);sweep(b,c,d0,d1,[5,-3.1],[8.2,-1.45],ud);sweep(b,c,d0,d1,[-3.5,-1.45],[-.3,-3.1],ud);sweep(b,c,d0,d1,[-.3,-3.1],[5,-3.1],shade(ud,.85));
      for(const x of[-.84,.84,3.86,5.54])for(let s=d0;s<d1-1.5;s+=3)b.box(frame(c,s+1.5,x,0),-.3,.3,-.3,-.16,-1.05,1.05,shade(dk,.7));
      for(let s=Math.ceil(d0/30)*30;s<d1;s+=30){const f=frame(c,s,2.35,0),h=rk(s)?H(s,2.35)-2:gy-.4;for(let j=0;j<2;j++){const z=j?.85:1.25,w=j?1.45:1.1;b.box(f,-w,w,h,-4.5,-z,z,dk);}for(let j=0;j<3;j++){const w=1.7+j*.85;b.box(f,-w,w,-4.5+j*.48,-4.02+j*.48,-1.25,1.25,shade(dk,.97+j*.03));}b.box(f,-1.15,1.15,gy,gy+1.1,-1.35,1.35,col('#e5c33c'));}}
      const R2=(x0,x1,y,k)=>sweep(b,c,s0,s1,[x1,gy+y],[x0,gy+y],k,15);
      if(hsr){if(!tunAt(s0+CH/2,40)&&river(s0+CH/2)<.02&&river(s0)<.02&&river(s1)<.02)R2(-9.2,-5.4,.1,col('#a3967c'));} // a track for the maintenance vans
      else{/* the road: two carriageways, kerbs, lane lines, lamps */
      for(const[x0,x1]of[[-9.6,.6],[4.1,14.3]])R2(x0,x1,.1,rd);R2(.6,4.1,.3,col('#8f9a6a'));for(const x of[.6,4.1])sweep(b,c,s0,s1,x<2?[x,gy+.3]:[x,gy+.1],x<2?[x,gy+.1]:[x,gy+.3],col('#d9d4c6'),15);
      for(const[x0,x1]of[[-12.6,-9.6],[14.3,17.3]]){R2(x0,x1,.26,col('#b9b1a1'));const e=x0<0?x1:x0;sweep(b,c,s0,s1,x0<0?[e,gy+.1]:[e,gy+.26],x0<0?[e,gy+.26]:[e,gy+.1],col('#d9d4c6'),15);}
      for(let s=Math.ceil(s0/8)*8;s<s1;s+=8)for(const x of[-6.2,-2.8,7.5,10.9])b.up(P(c,s,x-.08,gy+.13),P(c,s,x+.08,gy+.13),P(c,s+3,x+.08,gy+.13),P(c,s+3,x-.08,gy+.13),col('#ece8da'));
      for(const[x,d]of[[-11.2,1],[15.9,-1]])for(let s=Math.ceil(s0/40)*40;s<s1;s+=40){const f=frame(c,s+10,x,gy+.2);b.box(f,-.08,.08,0,7,-.08,.08,col('#7d858e'));b.box(f,d>0?0:-2.4,d>0?2.4:0,6.9,7.02,-.05,.05,col('#7d858e'));g.box(f,d>0?1.5:-2.5,d>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]);halo.push(...P(c,s+10,x+d*2,gy+7));}
      for(let k=0;k<(Q.saver?2:6);k++){const x=r()<.5?-10.2-r()*2:14.8+r()*2;person(b,frame(c,s0+r()*CH,x,gy+.26,r()*6.28),r);}}
      for(const t of near){const A=t.s-PLH,E=t.s+PLH,a=Math.max(A,s0),e=Math.min(E,s1),pv=col('#d3cfc6'),wl=col('#aab0b7'),li=col(hsr?hsr.line:(US&&US.c||['#2A7AD0'])[0]),rf=col('#e9ecef'),un=col('#c9d0d6'),fx=col('#8a929b');
        if(e>a){for(const[x0,x1,l]of[[-9.2,-1.78,1],[6.48,13.9,0]]){sweep(b,c,a,e,[x1,.82],[x0,.82],pv);sweep(b,c,a,e,[x1,-1.2],[x1,.82],wl);sweep(b,c,a,e,[x0,.82],[x0,-1.2],wl);const y=l?x1-.75:x0+.6;sweep(b,c,a,e,[y+.18,.835],[y,.835],col('#f2c230'));
              /* half-height wall, glass above it, then the line colour */
              const xo=l?x0:x1,d=l?-1:1,wb=(p,q,k)=>{sweep(b,c,a,e,[xo+.07,p],[xo+.07,q],k);sweep(b,c,a,e,[xo-.07,q],[xo-.07,p],k);};wb(.82,1.9,rf);wb(1.9,2.1,li);wb(4.5,4.75,li);sweep(g,c,a,e,[xo+.03,2.1],[xo+.03,4.5],[.5,.62,.7]);sweep(g,c,a,e,[xo-.03,4.5],[xo-.03,2.1],[.5,.62,.7]);
              /* curved roof over each platform, open above the tracks */
              const RP=[];for(let j=0;j<=7;j++){const u=j/7;RP.push([l?lerp(xo-1.1,.2,u):lerp(4.5,xo+1.1,u),l?4.55+4.3*Math.sin(u*1.45):4.55+4.3*Math.sin((1-u)*1.45)]);}for(let j=0;j<7;j++){sweep(b,c,a,e,RP[j+1],RP[j],shade(rf,.94+j%2*.04));sweep(b,c,a,e,[RP[j][0],RP[j][1]-.14],[RP[j+1][0],RP[j+1][1]-.14],shade(un,.9));}
              for(let s=Math.ceil(a/12)*12;s<e;s+=12){const f=frame(c,s,xo,0);b.box(f,-.14,.14,-1.2,4.8,-.14,.14,fx);for(let j=0;j<7;j++){const p=RP[j],q=RP[j+1],o=P(c,s,p[0],p[1]-.4),w=P(c,s,q[0],q[1]-.4),u=.07;b.quad([o[0],o[1],o[2]+u],[w[0],w[1],w[2]+u],[w[0],w[1]+.3,w[2]+u],[o[0],o[1]+.3,o[2]+u],fx);b.quad([w[0],w[1],w[2]-u],[o[0],o[1],o[2]-u],[o[0],o[1]+.3,o[2]-u],[w[0],w[1]+.3,w[2]-u],fx);}
                const m=l?xo+3:xo-3;g.box(frame(c,s+4,m,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]);halo.push(...P(c,s+4,m,5.5));if(Math.round(s/12)%3===1)b.box(frame(c,s+6,l?xo+1.1:xo-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,li);}}
            /* the Three Capitals line: battlements along both walls, bastions at the corners, saffron flags */
            if(o.unit&&o.unit.ft){const sk=col('#7a7264');for(const[x,d]of[[-9.2,-1],[13.9,1]]){sweep(b,c,a,e,d>0?[x+.5,-5.8]:[x-.5,3.1],d>0?[x+.5,3.1]:[x-.5,-5.8],sk);sweep(b,c,a,e,d>0?[x-.12,3.1]:[x+.12,.8],d>0?[x-.12,.8]:[x+.12,3.1],shade(sk,1.1));sweep(b,c,a,e,d>0?[x+.5,3.1]:[x+.12,3.1],d>0?[x-.12,3.1]:[x-.5,3.1],shade(sk,1.2));
              for(let s=Math.ceil(a/2.4)*2.4;s<e-1.4;s+=2.4)b.box(frame(c,s+.7,x+d*.19,0),-.31,.31,3.1,4.1,-.7,.7,shade(sk,.95+hash(Math.round(s),3)*.15));
              for(const s of[A+3,t.s,E-3])if(s>=s0&&s<s1){const f=frame(c,s,x+d*1.6,0),p=at(f,0,gy,0);trunk(b,...p,6.2-gy,3.4,2.8,sk);b.box(f,-2,2,6.1,6.3,-2,2,shade(sk,1.1));for(let j=0;j<8;j++){const q=j*.785;b.box(at2(f,Math.cos(q)*2.6,0,Math.sin(q)*2.6),-.5,.5,6,7.3,-.5,.5,shade(sk,1.08));}b.box(f,-.07,.07,6.2,14,-.07,.07,col('#4a3a2a'));b.box(f,-.03,.03,11.2,13.8,.07,3.4,col('#f26a1b'));}}}
            /* the hall below the tracks, on its own piers */
            sweep(b,c,a,e,[13.9,-5.6],[13.9,-1.2],pv);sweep(b,c,a,e,[-9.2,-1.2],[-9.2,-5.6],pv);sweep(b,c,a,e,[-9.2,-5.6],[13.9,-5.6],shade(pv,.6));sweep(b,c,a,e,[13.97,-1.6],[13.97,-1.2],li);sweep(b,c,a,e,[-9.27,-1.2],[-9.27,-1.6],li);
            for(const[x,d]of[[-9.2,-1],[13.9,1]]){for(let s=Math.ceil(a/5)*5;s<e-4;s+=5){const A=P(c,s+.4,x+d*.04,-4.7),D=P(c,s+4.4,x+d*.04,-4.7),V=[A,D,[D[0],-2.1,D[2]],[A[0],-2.1,A[2]]];g.quad(...(d>0?V:V.reverse()),[.86,.8,.62]);}
              for(let s=Math.ceil(a/24)*24;s<e;s+=24)b.box(frame(c,s,x-d*1.1,0),-.55,.55,gy,-5.6,-.55,.55,dk);}
            const n=Math.round((e-a)/5*(Q.saver?.5:1));for(let k=0;k<n;k++){const q=a+r()*(e-a),x=r()<.65?-7-r()*1.8:8.2+r()*5;person(b,frame(c,q,x,.82,r()*6.28),r);}}
        for(const[s,d]of[[A,-1],[E,1]])if(s>=s0&&s<s1){const f=frame(c,s,2.35,0);for(const[x0,x1]of[[-11.55,-4.2],[4.2,11.55]])b.box(f,x0,x1,-5.6,.82,-.12,.12,pv);b.box(f,-11.55,11.55,-5.6,-3.1,-.12,.12,pv);}
        /* stairs to the pavement on both sides */
        for(const[x,d]of[[-9.2,-1],[13.9,1]])for(let j=0;j<12;j++){const s=t.s-10-j*1.5;if(s<s0||s>=s1)continue;const y=lerp(-4.6,gy,j/12),f=frame(c,s,x+d*1.5,0);b.box(f,-1.3,1.3,y-.7,y,-.8,.8,wl);for(const z of[-1.3,1.3])b.box(f,z-.05,z+.05,y,y+1.1,-.8,.8,li);if(j%3===0)b.box(f,-1.5,1.5,y+2.6,y+2.75,-2.4,2.4,rf);}}}
    /* stations */
    if(RD)roadway(c,s0,s1,b,g,w,halo,near,r,wR,mid,own,tc);if(K78)for(const k of K78)if(k.s>=s0&&k.s<s1)chowk(c,k,b,g,halo,own,wR,r);
    lazy73();const nP=RD||EV?[]:psS.filter(t=>t.s+t.ph+200>s0&&t.s-t.ph-200<s1&&!tunAt(t.s,t.ph)&&river(t.s)<.02&&river(t.s-t.ph)<.02&&river(t.s+t.ph)<.02);
    for(const t of RD?[]:near.concat(nP)){const PH=t.ph||PLH,PLs=PL73[t.tp]||PL73.mid;if(!EV){const a=Math.max(t.end<0?TE[0]-3:t.s-PH,s0),e=Math.min(t.end>0?TE[1]+3:t.s+PH,s1),sm=t.tp==='small',TH=th73(regAt(t.s),t),here=q=>q>=s0&&q<s1;
      if(e>a){const pv=col(TH.pv),wl=col('#9d968a'),cn=col(TH.cn),un=col('#dfe6ea'),yl=col('#f2c230');
        for(const[x0,x1,sd]of PLs){sweep(b,c,a,e,[x1,.82],[x0,.82],pv);sweep(b,c,a,e,[x1,-1],[x1,.82],wl);sweep(b,c,a,e,[x0,.82],[x0,-1],wl);if(sd!==0){const y=x1-.75;sweep(b,c,a,e,[y+.16,.835],[y,.835],yl);}if(sd!==1){const y=x0+.6;sweep(b,c,a,e,[y+.16,.835],[y,.835],yl);}
          const c0=sd===1?x0-.4:x0+.75,c1=sd===0?x1+.4:x1-.75,cm=(c0+c1)/2,CW=sm?10:t.tp==='mid'?95:Math.min(PH,170),lo=Math.max(a,t.s-CW),hi=Math.min(e,t.s+CW);
          if(hi>lo){sweep(b,c,lo,hi,[c1,4.75],[cm,5.25],cn);sweep(b,c,lo,hi,[cm,5.25],[c0,4.75],cn);sweep(b,c,lo,hi,[cm,5.13],[c1,4.63],un);sweep(b,c,lo,hi,[c0,4.63],[cm,5.13],un);sweep(b,c,lo,hi,[c1+.01,4.5],[c1+.01,4.78],un);sweep(b,c,lo,hi,[c0-.01,4.78],[c0-.01,4.5],un);}
          for(let q=Math.ceil(a/15)*15;q<e;q+=15){if(Math.abs(q-t.s)<CW+1){const f=frame(c,q,cm,.82);b.box(f,-.14,.14,0,4.3,-.14,.14,un);b.box(f,-2.6,2.6,3.75,3.87,-.06,.06,un);g.box(f,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]);halo.push(...P(c,q,cm-1.3,4.3));if(Math.round(q/15)%2&&!sm)b.box(frame(c,q+6,cm,.82),-.35,.35,.05,.5,-1.2,1.2,col('#3f6f8f'));}
            else if(sd!==1||q<t.s||q>t.s+120){const f=frame(c,q,(x0+x1)/2,.82);b.box(f,-.07,.07,0,4.6,-.07,.07,mk);g.box(f,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]);halo.push(...P(c,q,(x0+x1)/2,5.2));}}}
        const dn={small:.45,mid:1,giant:1.5,term:2.3}[t.tp]*(Q.saver?.5:1),n=Math.round((e-a)/5*dn);for(let k=0;k<n;k++){const P0=PLs[r()*PLs.length|0],q=a+r()*(e-a),x=lerp(P0[0]+.6,P0[1]-(P0[2]===0?.6:1.3),r());if((t.p3?P0[2]===2:P0[0]<0)&&q>=t.s+84)continue;person(b,frame(c,q,x,.82,r()*6.28),r);} // the arrival camera stands past +84
        for(const S of stalls73(t))if(here(S.q))stall73(b,g,frame(c,S.q,S.x,.82),S.k,r);}
      if(t.s>=s0&&t.s<s1)bld73(b,g,c,t,PLs[0][0],TH,r);
      }/* name boards: along the platforms, and facing an arriving train */
      const B4=(EV?[[t.s-34,-8.7,1],[t.s-34,13.4,-1],[t.s+20,-8.7,1],[t.s+20,13.4,-1]]:(()=>{const PLs=PL73[t.tp]||PL73.mid,L0=PLs[0],LZ=PLs[PLs.length-1],PH=t.ph||PLH,xl=L0[0]+.9,xr=LZ[1]-.8,xm=(L0[0]+L0[1])/2,z=Math.min(46,PH*.35);return[[t.s-PH*.68,xl,1],[t.s-PH*.68,xr,-1],[t.s-20,xr,-1],[t.s+z,xl,1],[t.s+z,xr,-1],[t.s-PH+8,xm,0],[t.s+PH-4,xm,0]];})()).filter(q=>q[0]>=s0&&q[0]<s1);
      if(B4.length){const tx=own(signTex(t.en,t.mr)),mt=own(new MeshLambertMaterial({map:tx,emissive:'#ffffff',emissiveMap:tx,emissiveIntensity:0})),pg=own(new PlaneGeometry(4.6,1.44));mSign.push(mt);
        for(const[q,x,ry]of B4){const f=frame(c,q,x,.82);for(const bk of[0,Math.PI]){const m=new Mesh(pg,mt);m.rotation.y=ry*Math.PI/2-Math.atan2(f.rz,f.rx)+bk;m.position.set(f.x+Math.sin(m.rotation.y)*.02,2.95,f.z+Math.cos(m.rotation.y)*.02);c.g.add(m);}for(const d of[-2.1,2.1])ry?b.box(f,-.06,.06,0,2.8,d-.06,d+.06,mk):b.box(f,d-.06,d+.06,0,2.8,-.16,-.05,mk);}}}
    const HT=new Map(),Hq=(s,x)=>x>-40&&x<30?H(s,x):Hd(s,x,HT);
    /* plants and buildings, clear of the track, stations and bridges */
    const sd=of(mid,'sea')>.1,free=(s,x,m)=>{if(!ok78(s,x,m))return false;if(river(s)>.02&&!(Math.abs(x)>40&&lB.some(b=>b[3]==='f'||b[2]>20&&Math.abs(s-(b[0]+b[1])/2)>26)))return false;if(lG.some(q=>Math.abs(q-s)<9+m))return false;if(wR.lag&&(MR?4.7-x:x)<-32&&(MR?4.7-x:x)>-190)return false;if(RD){const q=rd(s);if(x>-43-m&&x<q.XR+16+m&&near.some(t=>Math.abs(t.s-s)<PLH+25))return false;return x<-16-m-(q.ty==='city'&&m>1?16:0)||x>q.XR+3+m+(q.ty==='city'&&m>1?14:0);}if(x>-34-m&&x<36+m&&near.concat(psS).some(q=>s>q.s-(q.in||q.ph||PLH)-110-(q.lx||0)&&s<q.s+(q.ph||PLH)+110+(q.lx||0)))return false;return x<-33-m||x>14.5+m;};
    const spotAt=(m,rng2)=>{for(let k=0;k<6;k++){const s=s0+r()*CH,q=r(),x=RD?r()<.5?-(16.1+m+q*q*rng2):rd(s).XR+3.1+m+q*q*(sd?16:rng2):r()<.5?-(33.1+m+q*q*rng2):14.6+m+q*q*(sd?16:rng2);if(free(s,x,m))return[s,x];}return null;};
    const nt=Math.round(of(mid,'tr')*dens*(near.length?.7:1));
    for(let k=0;k<nt;k++){const q=spotAt(1.5,wR.tr>100?330:260);if(q){const y=Hq(...q);if(wR.sn&&y>wR.sn*.8)continue;tree(b,...P(c,q[0],q[1],y-.15),wR,r()<wR.palm,r,Math.abs(q[1])>90);}}
    for(let k=0;k<26*dens;k++){const q=spotAt(0,50);if(q)bush(b,...P(c,q[0],q[1],Hq(...q)-.1),wR,r);}
    for(let k=0;k<70*dens;k++){const s=s0+r()*CH,x=RD?r()<.6?rd(s).XL-1.6-(rd(s).ty==='city'?3:0)-r()*14:rd(s).XR+1.6+(rd(s).ty==='city'?3:0)+r()*6:r()<.75?-6.6-r()*24:11.4+r()*5;if(!ok78(s,x,0)||river(s)>.02||tunAt(s,1)||lG.some(q=>Math.abs(q-s)<5)||near.some(q=>Math.abs(q.s-s)<PLH+25))continue;const[X,Y,Z]=P(c,s,x,Hq(s,x)-.05),kk=shade(col(pick(wR.lf,r)),1+r()*.5),h=.3+r()*.5; // grass
      for(let j=0;j<3;j++){const a=r()*6.28,dx=Math.cos(a)*.35,dz=Math.sin(a)*.35,t=[X+dx*1.4,Y+h,Z+dz*1.4];b.tri([X-dz*.4,Y,Z+dx*.4],[X+dz*.4,Y,Z-dx*.4],t,kk,[0,1,0]);b.tri([X+dz*.4,Y,Z-dx*.4],[X-dz*.4,Y,Z+dx*.4],t,kk,[0,1,0]);}}
    for(let k=0,n=wR.hs*(.5+r());k<n;k++){const q=spotAt(6,120);if(q)house(b,g,frame(c,q[0],q[1],Hq(...q),(r()-.5)*.9+(r()<.5?0:1.57)),r);}
    const EXQ={tearow:[8,70,1],teafac:[22,120,1],sholawood:[11,120,1],toda:[4,40,1],hutk:[6,90,1],flags:[9,50,1],terrace:[14,120,1],niger:[11,70,1],boulders:[12,130,1],mandapa:[10,90],monolith:[4,40,1],mangrove:[1.5,60,1],salt:[9,70],flamingo:[7,50],pylon:[6,120],buffalo:[1,28],paddy:[11,60],fort:[128,110,1],sheep:[8,60],cane:[9,55],mill:[30,110],banana:[5,40,1],bullock:[3,40],vine:[8,50],onionshed:[7,60],onionrow:[7,30],laterite:[4,40,1],cotton:[7,40],factory:[24,90],wtank:[8,80],fboat:[3,12],mangorow:[9,50],crates:[3,20],deepmala:[4,30],cave:[62,60,1],strawrow:[9,40],poly:[14,60],stall:[5,14],flowers:[11,60,1],wada:[17,50],buruj:[19,45],palace:[42,70],chhatri:[5,50],bamboo:[3,45,1],chital:[8,30],tigers:[2,14],safari:[3,16]};const FL67={lakepalace:[-105,-12],seafort:[300,90],trawler:[95,150],ghats:[-40,0]};
    for(const[t,n0,k]of wR.ex||[])for(let j=0,n=n0>4&&EXQ[t]?n0*Math.max(.5,dens):n0,m=n*(.4+1.2*r())+r()|0;j<m;j++){const X=EXQ[t],big=t==='turbine',F=FL67[t];if(F){if(t==='ghats'&&RD)continue;const s=s0+r()*CH,x=(t==='trawler'&&wR.est&&r()<.5?-1:1)*F[0]+(F[1]?r()*F[1]*(t==='trawler'&&wR.est?.5:1):0);if(river(s)>.02||tunAt(s,40)||(t==='ghats'&&near.some(p=>Math.abs(p.s-s)<PLH+30)))continue;THING[t](b,frame(c,s,MR?4.7-x:x,t==='ghats'?.2:-2.5-EV,t==='ghats'||t==='lakepalace'?0:r()*6),r,k);continue;}if(X){let q=null;if(wet66.has(t)&&wR.lag){for(let a=0;a<6&&!q;a++){const s=s0+r()*CH,x=(MR?-1:1)*-(t==='mangrove'?31+r()*9:t==='salt'?178+r()*40:46+r()*26);if(river(s)<.02&&!tunAt(s,5)&&!near.some(p=>Math.abs(p.s-s)<PLH+25)&&!(RD&&x>-45))q=[s,x];}if(!q&&t!=='mangrove')continue;}if(!q)q=spotAt(X[0],X[1]);if(!q)continue;const y=Hq(...q);if(t==='fort'){if([-92,-46,46,92].some(d=>river(q[0]+d)>.02))continue;const o=frame(c,q[0],q[1],y,0);o.gy=gy77(c,q[0],HT);THING.fort(b,o,r,k);continue;}if(!X[2]&&Math.abs(y-Hq(q[0],q[1]+4))>1.8)continue;const along=t==='cane'||t==='tearow'||t==='niger'||t==='vine'||t==='cotton'||t==='onionrow'||t==='laterite'||t==='paddy'||t==='strawrow'||t==='poly';THING[t](b,frame(c,q[0],q[1],t==='flamingo'&&wR.lag?-1.8-EV:y,along?(r()-.5)*.12:t==='cave'?(q[1]>0?Math.PI:0):t==='fort'?r()*.6:(r()-.5)*.3+(r()<.5?0:1.57)),r,k);continue;}const q=spotAt(t==='rock'||t==='cow'||t==='camel'?1:t==='gopuram'||t==='dome'?14:big?120:9,big?240:t==='cow'?28:t==='rock'?70:60);if(!q)continue;const h=Hq(...q);if(Math.abs(h-Hq(q[0],q[1]+3))>2.4&&t!=='rock')continue;THING[t](b,frame(c,q[0],q[1],h,big?(r()-.5)*.5:t==='cow'||t==='camel'||t==='rock'?r()*6.28:(r()<.5?0:1.57)),r,k);}
    for(const q of marks)if(q[0]>=s0&&q[0]<s1&&ok78(q[0],q[1],60))THING[q[2]](b,frame(c,q[0],q[1],Hq(q[0],q[1])-1),r);
    if(r()<of(mid,'wf')&&!near.length){const s=s0+20+r()*80;if(!river(s)&&!tunAt(s,40)){const L=[200,170,145,120,100,86,74,62,52,42,34];let lo=Hq(s,200),w=1.6+r()*1.6;for(let j=0;j<L.length-1;j++){const y0=Hq(s,L[j])+.5,y1=Hq(s,L[j+1])+.5;if(y0-y1>Math.max(1.5,(L[j]-L[j+1])*.36))b.up(P(c,s-w,L[j],y0),P(c,s+w,L[j],y0),P(c,s+w*1.2,L[j+1],y1),P(c,s-w*1.2,L[j+1],y1),shade([.86,.93,.97],.9+r()*.12));}}} // waterfall
    for(let k=0;k<wR.tw*(Q.saver?.5:1);k++){const q=spotAt(12,260);if(q)tower(b,g,frame(c,q[0],q[1],Hq(...q),(r()-.5)*.3),r);}
    if(wR.ct){const S=CT[wR.ct],fl=()=>S.f[0]+(r()*(S.f[1]-S.f[0]+1)|0);for(const l of[1,0])for(let w=RD?1:0;w<(Q.saver||Q.phone?2:3);w++)for(let s=s0+r()*8;s<s1-6;){const W=9+r()*7,m=s+W/2;s+=W+(r()<.35?8+r()*8:1.5);if(m>s1-3)break;const dp=9+r()*4,xx=(EV?[21,42,74]:[19,40,72])[w]+r()*5,q=RD?rd(m):null,x=l?-(xx+17)-(RD?14:0):RD?q.XR+24+xx*.6+r()*6:xx;if(r()<.1||!ok78(m,x+(l?-dp/2:dp/2),W/2)||river(m)>.02||tunAt(m,30)||lG.some(z=>Math.abs(z-m)<W/2+8)||(!w||RD)&&near.some(t=>Math.abs(t.s-m)<PLH+28)||!l&&!w&&!RD&&!EV&&yds77(m-W/2-3,m+W/2+3).some(t=>t.tp!=='mid'))continue;const X2=x+(l?-dp:dp),y=Math.min(Hq(m,x),Hq(m,X2));if(Math.abs(Hq(m,x)-Hq(m,X2))>5)continue;bl71(b,g,frame(c,m,x,y),l?-1:1,W,dp,Math.max(1,w?fl():Math.min(6,fl())),S,r,0);}
      if(S.lm&&r()<.26){const q=spotAt(S.lm==='gopuram'?10:36,60);if(q&&Math.abs(q[1])>50||q&&S.lm==='gopuram')THING[S.lm](b,frame(c,q[0],q[1],Hq(...q),(r()-.5)*.3),r);}}
    if(wR.cty&&!EV&&!RD&&!near.length&&!br.some(q=>q[1]+80>s0&&q[0]-80<s1))for(const x of[-31,13.2]){const k=col('#b3a994');/* v81: the wall has a gap wherever a side track, a platform, a level crossing or the end of the line is in its way */for(let a=s0;a<s1-1;a+=15){const e=a+15;if(ex81(a,0)||ex81(e,0)||gt.some(q=>q>a-9&&q<e+9)||yds77(a-4,e+4).some(t=>Math.abs((a+e)/2-t.s)<(t.ph||PLH)+12||yard77(t).some(y=>{for(let q=a-4;q<=e+4;q+=4){const v=at77(y,q);if(v!==null&&Math.abs(v-x)<4)return true;}return false;})))continue;sweep(b,c,a,e,[x+.12,-1],[x+.12,1.1],k,30);sweep(b,c,a,e,[x-.12,1.1],[x-.12,-1],k,30);sweep(b,c,a,e,[x+.12,1.1],[x-.12,1.1],shade(k,1.1),30);}}
    c.T=c.T.map(([o,a])=>{if(!gRot){const q=new B();THING.rotor(q);trash.push(gRot=q.geo());}const m=new Mesh(gRot,mLand);m.castShadow=true;m.position.set(o.x,o.y+63,o.z);m.rotation.y=-Math.atan2(o.rz,o.rx);m.userData.a=a;c.g.add(m);return m;});
    {const m=new Mesh(own(b.geo()),mLand);m.castShadow=m.receiveShadow=true;c.g.add(m);}if(!g.empty)c.g.add(new Mesh(own(g.geo()),mGlow));
    const line=(a,T,m)=>{const l=own(new BufferGeometry());l.setAttribute('position',new Float32BufferAttribute(a,3));c.g.add(new T(l,m));};line(w,LineSegments,mWire);if(halo.length&&!Q.saver)line(halo,Points,mHalo);
    sc.add(c.g);chunks.set(i,c);}
  function drop(c){sc.remove(c.g);for(const q of c.own){q.dispose();const i=mSign.indexOf(q);if(i>=0)mSign.splice(i,1);}chunks.delete(c.i);}
  /* keep the chunks around s, nearest first; max: how many to build in this frame */
  function keep(s,max){const a=Math.floor((s-BH)/CH),e=Math.floor((s+AH)/CH),m=Math.floor(s/CH);for(const c of[...chunks.values()])if(c.i<a-1||c.i>e+1)drop(c);
    for(let d=0,n=0;d<=e-m&&n<max;d++)for(const i of d?[m+d,m-d]:[m])if(i>=a&&i<=e&&!chunks.has(i)&&n<max){build(i);n++;}}

  /* ---- train: eight cars, or an engine and the coaches of o.rake ---- */
  const RK=o.rake||null,UL=US?US.L:0,NC=US?US.n:RK?RK.cars.length+1:16,KL=RK&&RK.goods?GL:HL,KG=RK&&RK.goods?GG:HG,KE=RK&&RK.goods?.64:EG,LE=RK&&RK.dual?LL*2+.02:LL,HI=RK&&RK.dual,CW=HI?7.03:5.53,MW=HI?8.2:7.1,TL=RD?(V64[RD.kind]||V64.ord).L:US?NC*UL+(NC-1)*HG:RK?LE+KE-KG+(NC-1)*(KL+KG)+(RK.rear?EG+LL:0):NC*CL+(NC-1)*CG,FY=RD?(V64[RD.kind]||V64.ord).fl:RK||US?FLR:1.1,LY=o.livery&&o.livery.vb&&!RK&&!US&&!RD?2.2:RD?.85:US?1.9:RK?{hood:3.5,dual:2.25}[RK.eng.k]||2.45:NS?Y0+HB*.2:1.7,cars=[],trash=[],bin=q=>(trash.push(q),q);trash.push(...mS78);let MKS=null,iT=null,wls=[],rolled=0;
  const fine=!Q.saver,bgs=[],gates=[],mBog=new MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:.2}),L0=RK||US||RD?[1,1,1]:livery(o.livery)(1-.285),lum=L0[0]*.3+L0[1]*.59+L0[2]*.11,hasName=!(o.livery&&o.livery.vb)&&!RK&&!US&&!RD&&(hsr?!!hsr.text:o.livery.wy2==null&&1-o.livery.wy-o.livery.wh>.36),
    mName=new MeshStandardMaterial({map:RK?bin(RK.goods?(MKS=marks63(RK.cars)).t:boardTex(RK.name)):hasName?bin(nameTex(lum>.35?'#10204a':'#f6f8fb',hsr&&hsr.text)):null,transparent:true,depthWrite:false,roughness:.5});
  if(RD)drive();else if(US)units();else if(RK)hauled();else{const S=o.livery,vt=S.vb&&(()=>{const W=Q.saver||Q.phone?2048:4096,U=CL/HB*146,x0=22,H=W/8,pic=lead=>{const q=bin(canvasTex(W,H,c=>{c.setTransform(W/U,0,0,H/146,-(lead?x0:0)*W/U,-60*H/146);const D=lead?[x0+(NL+1.5)/HB*146,x0+U-1.8/HB*146]:[1.8/HB*146,U-1.8/HB*146];S.pt(c,S,lead,(lead?x0:0)+U,D,1.44/HB*146,k=>k);}));q.anisotropy=8;return new MeshStandardMaterial({vertexColors:true,map:q,roughness:.42,metalness:.08});};
      /* lettering | Make in India badge | front emblem and train number */
      const st=bin(canvasTex(1024,256,c=>{c.fillStyle=S.txt;c.textAlign='center';c.textBaseline='alphabetic';c.font=`700 128px "Nirmala UI","Noto Sans Devanagari",sans-serif`;c.fillText('वंदे भारत',256,140,500);c.font=`600 54px ${FONT}`;c.fillText('E X P R E S S',256,212,470);
        c.fillStyle='#f4f1ec';c.beginPath();c.arc(640,128,124,0,7);c.fill();c.fillStyle='#26272b';c.setTransform(7.3,0,0,7.3,640-372*7.3,128-122*7.3);c.fill(new Path2D('M362 125q4-9 12-7l7-2 1 8-3 5h-14z'));c.setTransform(1,0,0,1,0,0);
        for(const[k,r]of[['#c8372b',60],['#f5d58a',34]]){c.fillStyle=k;c.beginPath();c.arc(896,192,r,0,7);c.fill();}c.fillStyle='#0a0d10';c.fillRect(768,0,256,64);c.fillStyle='#ffb03a';c.font=`700 50px ${FONT}`;c.fillText('22225',896,50);}));st.anisotropy=8;
      return{a:pic(true),c:pic(false),s:new MeshStandardMaterial({map:st,transparent:true,depthWrite:false,roughness:.5,side:DoubleSide,emissive:'#ffffff',emissiveMap:st,emissiveIntensity:.12})};})();
    const skinned=b=>{const g=b.geo(),u=[];for(let i=0;i<b.p.length;i+=3)u.push(clamp((b.p[i+2]+CL/2)/CL),clamp((b.p[i+1]-Y0)/HB,.002,.998));g.setAttribute('uv',new Float32BufferAttribute(u,2));return bin(g);};
    const stuck=L=>{const g=new BufferGeometry(),p=[],n=[],u=[];for(const v of L){p.push(v[0],v[1],v[2]);n.push(v[3],v[4],v[5]);u.push(v[6],v[7]);}for(const[k,a,z]of[['position',p,3],['normal',n,3],['uv',u,2]])g.setAttribute(k,new Float32BufferAttribute(a,z));return bin(g);};
    const set=(k,mv)=>{const m=(b,mt,sh)=>b.empty?null:[bin(b.geo()),mt,sh];return{m:[mv?[skinned(k.body),mv,1]:m(k.body,mTrain,1),m(k.det,mTrain,0),m(k.gls,mGlass,0),m(k.glow,mTw,-1),k.stk.length?[stuck(k.stk),vt.s,-1]:null,k.led.length?[bin(decals(k.led,.024)),mLed,-1]:null,hasName&&k.name.length?[bin(decals([1,-1].map(g=>[g,k.name[0][0],k.name[0][1],Y0+.24*HB,Y0+.33*HB]),.012)),mName,-1]:null].filter(Boolean),
      r:bin(k.doorR.geo()),l:bin(k.doorL.geo()),h:k.lamp.empty?null:bin(k.lamp.geo()),t:k.tail.empty?null:bin(k.tail.geo()),bg:k.bg,dz:k.dz};},A=set(coach(o.livery,true,fine),vt&&vt.a),C=set(coach(o.livery,false,fine),vt&&vt.c),pg=bin(panto().geo());
    const gg=bin(gangway(fine).geo()),sp=bin(new PlaneGeometry(3.2,CL-2));sp.rotateX(-Math.PI/2);
    for(let i=0;i<NC;i++){const last=i===NC-1,q=i===0||last?A:C,g=new Group(),f=new Group(),mk=(geo,mt,sh)=>{const x=new Mesh(geo,mt);x.castShadow=sh>0;x.receiveShadow=sh>=0;f.add(x);return x;};
      for(const m of q.m)mk(...m);const dr=mk(q.r,mTrain,1),dl2=mk(q.l,mTrain,1);if(q.h)mk(q.h,i?lampR:lampF,-1);if(q.t)mk(q.t,i?lampR:tailOff,-1);if(i===2||i===5)mk(pg,mTrain,1);
      if(last)f.rotation.y=Math.PI;g.add(f);if(!last){const x=new Mesh(gg,mTrain);x.castShadow=x.receiveShadow=true;x.position.z=CL/2+CG/2;g.add(x);}
      for(const x of[-3.5,3.5]){const l=new Mesh(sp,mSpill);l.position.set(x,-.12,0);g.add(l);}
      sc.add(g);const c={g,d:last?dr:dl2,off:TL/2-CL/2-i*(CL+CG)};cars.push(c);for(const z of q.bg)bgs.push({c,z:last?-z:z,ax:[-WB,WB],k:1});for(const z of q.dz)gates.push(c.off-(last?-z:z));}}
  /* a local train or a metro */
  function units(){const S=US,M={},bel=bin(bellows(fine).geo()),pg=bin(panto('#8a3a30').geo()),sp=bin(new PlaneGeometry(3.2,UL-2)),last=NC-1;sp.rotateX(-Math.PI/2);
    for(let i=0;i<NC;i++){const e=i===0?-1:i===last?1:0,pan=S.dz?false:S.me?i===1||NC>3&&i===NC-2:i%3===1,key=e+'|'+(pan?1:0)+'|'+(e?0:i%2),g=new Group(),mk=(geo,mt,sh)=>{const x=new Mesh(geo,mt);x.castShadow=sh>0;x.receiveShadow=sh>=0;g.add(x);return x;};
      const q=M[key]||(M[key]=(()=>{const k=ucar(S,e,fine,pan,i+2),G2=b=>b.empty?null:bin(b.geo());return{...k,G:[[G2(k.body),mTrain,1],[G2(k.det),mTrain,0],[G2(k.gls),mGlass,0],[G2(k.glow),mTw,-1],[G2(k.lamp),e<0?lampF:tailOff,-1],[G2(k.tail),e>0?lampR:tailOff,-1]].filter(x=>x[0]),A:G2(k.lA),B2:G2(k.lB)};})());
      for(const m of q.G)mk(...m);if(q.ledP){const a=new BufferGeometry(),P=[];for(const j of[0,1,2,0,2,3])P.push(...q.ledP[j]);a.setAttribute('position',new Float32BufferAttribute(P,3));a.setAttribute('uv',new Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2));mk(bin(a),mLed,-1);}
      if(pan)mk(pg,mTrain,1);if(i<last)mk(bel,mTrain,1).position.z=UL/2+HG/2;for(const x of[-3.5,3.5])mk(sp,mSpill,-1).position.set(x,-.12,0);
      const c={g,off:TL/2-UL/2-i*(UL+HG),sl:q.A?[mk(q.A,mTrain,0),mk(q.B2,mTrain,0)]:null};sc.add(g);cars.push(c);for(const z of q.bg)bgs.push({c,z,ax:[-WB,WB],k:1});for(const z of q.DC)gates.push(c.off-z);}}
  function hauled(){const M={},spG=bin(new PlaneGeometry(3.2,HL-2)),bel=bin(bellows(fine).geo()),mk=(f,geo,mt,sh)=>{const x=new Mesh(geo,mt);x.castShadow=sh>0;x.receiveShadow=sh>=0;f.add(x);return x;},put=(f,k,L)=>{for(const[b,mt,sh]of L)if(b&&!b.empty){const key=k+L.indexOf(L.find(q=>q[0]===b));mk(f,M[key]||(M[key]=bin(b.geo())),mt,sh);}};
    spG.rotateX(-Math.PI/2);
    const E=engine(RK.eng,fine);for(const bk of RK.rear?[0,1]:HI?[0,2]:[0]){const f=new Group(),g=f;if(bk===1)f.rotation.y=Math.PI;put(g,'e',[[E.body,mTrain,1],[E.det,mTrain,1],[E.gls,mGlass,0],[E.lamp,bk?tailOff:lampF,-1],[E.tail,bk===1?lampR:tailOff,-1],[E.lampB,tailOff,-1]]);if(E.elec){const pb=bin(panto('#b8362a',CW).geo()),x=mk(g,pb,mTrain,1);x.position.z=LL/2-4.2;
        {const b=new B(),k=col('#b8362a'),t=HY+HH;b.box(ID,-.75,.75,t-.05,t+.2,-.9,.9,k);for(const x of[-.45,.45]){b.box(ID,x-.05,x+.05,t+.24,t+.32,-.8,.75,k);b.box(ID,x-.03,x+.03,t+.34,t+.4,-.75,.4,k);}for(const z of[-.15,.15])b.box(ID,-.9,.9,t+.42,t+.48,z-.05,z+.05,k);mk(g,bin(b.geo()),mTrain,1).position.z=-LL/2+4.2;}}
      const G2=new Group();G2.add(f);sc.add(G2);const c={g:G2,off:bk===1?LL/2-TL/2:TL/2-LL/2-(bk?LL+.02:0),h:8};cars.push(c);for(const z of E.bg)bgs.push({c,z,ax:[-LB,0,LB],k:LR/WR,e:1});}
    if(RK.goods){RK.cars.forEach((S,i)=>{const Q=wagon(S,fine,i===RK.cars.length-1),g=new Group(),p=plates(Q.mk,MKS.at);put(g,'w'+i,[[Q.body,mTrain,1],[Q.det,mTrain,1],[Q.gls,mGlass,0],[Q.glow,mTw,-1],[Q.tail,lampR,-1]]);if(p)mk(g,bin(p),mName,-1);
        const c={g,off:TL/2-LE-KE-KL/2-i*(KL+KG)};sc.add(g);cars.push(c);for(const z of Q.bg)bgs.push({c,z,ax:[-G1,G1],k:1});});return;}
    const C={};RK.cars.forEach((S,i)=>{const end=i===RK.cars.length-1,last=end&&!RK.rear,v=i%2,key=S.id+(last?'L':'')+(S.van?'':v),Q=C[key]||(C[key]=hcoach(S,fine,last,i+3)),g=new Group();
      put(g,'c'+key,[[Q.body,mTrain,1],[Q.det,mTrain,0],[Q.gls,mGlass,0],[Q.glow,mTw,-1],[Q.tail,lampR,-1]]);if(Q.name.length){const k='n'+Q.ny;mk(g,M[k]||(M[k]=bin(decals([1,-1].map(s=>[s,...Q.name[0],...Q.ny]),0,HW+.02))),mName,-1);}
      if(!end)mk(g,bel,mTrain,1).position.z=HL/2+HG/2;for(const x of[-3.5,3.5])mk(g,spG,mSpill,-1).position.set(x,-.12,0);
      const c={g,off:TL/2-LL-EG-HL/2-i*(HL+HG),leaf:[]};if(Q.leaf){const k='l'+key;M[k]=M[k]||bin(Q.leaf.geo());for(const z of Q.DD){const x=mk(g,M[k],mTrain,0);x.position.set(-HW+.06,0,z-DH);c.leaf.push(x);}}
      sc.add(g);cars.push(c);for(const z of Q.bg)bgs.push({c,z,ax:[-WB,WB],k:1});for(const z of Q.DD)gates.push(c.off-z);});}
  /* bogies and wheels: two shapes (three with an engine) drawn many times; the wheels turn with the distance covered */
  const iB=new InstancedMesh(bin((RK&&RK.goods?bogieG:bogie)(fine).geo()),mBog,Math.max(1,bgs.filter(q=>!q.e).length)),iE=RK?new InstancedMesh(bin(bogie3(fine).geo()),mBog,RK.rear||HI?4:2):null,iW=new InstancedMesh(bin(wheelset(fine?28:14).geo()),mBog,Math.max(1,bgs.reduce((a,q)=>a+q.ax.length,0))),m1=new Matrix4(),m2=new Matrix4();let spin=0;
  for(const x of[iB,iW,iE])if(x){x.frustumCulled=false;x.receiveShadow=true;sc.add(x);trash.push(x);}if(RD)iB.visible=iW.visible=false;trash.push(mBog,mName,mGlass,mLed,tailOff,mTail,mAmb);const brake=()=>{const b=G&&(G.halt>=0||G.red||G.kmh*V78<v*3.6/(M/1000)-(K78?2.5:4));mTail.color.set(b?'#ff2a20':'#7a1512');};
  /* v81: head and tail lamps change ends: 1 = driven from the other end. For an engine only its own two ends */
  let sw81=0;const LM81=()=>{if(LM81.l)return LM81.l;const L=[],own=new Set([lampF,tailOff,lampR]);const all=c=>{const o=[];c.g.traverse(m=>{if(m.isMesh&&own.has(m.material))o.push(m);});return o;};if(RD)return LM81.l=L;if(RK){if(!RK.rear){const E=cars.filter(c=>c.h),a=all(E[0]),z=all(E[E.length-1]);if(a[0])L.push([a[0],a[0].material,tailOff]);const y=z[z.length-1];if(y&&y!==a[0])L.push([y,y.material,lampF]);}}
    else{for(const m of all(cars[0]))L.push([m,m.material,m.material===lampF?tailOff:lampR]);let n=0;const z=all(cars[cars.length-1]),bo=z.filter(m=>m.material===lampR).length>1;for(const m of z)L.push([m,m.material,bo?(n++?tailOff:lampF):m.material===lampR?tailOff:lampF]);}return LM81.l=L;};
  let tl81=null;function swap81(k,hide=0){if(sw81!==k){sw81=k;for(const[m,a,z]of LM81())m.material=k?z:a;}if(RK&&!RK.rear){if(!tl81){tl81=[];cars[cars.length-1].g.traverse(m=>{if(m.isMesh&&m.material===lampR)tl81.push(m);});}for(const m of tl81)m.visible=!hide;}}
  /* v81: turning back at the end of the line, inside the last halt. T81: q the middle of the engine (or of the camera's place along a train with two cabs), metres ahead of the middle of the train; x how far it is over on the next line; L 1 when driven from the other end; f 0..1 how far the camera has come round; tx what is happening */
  let q81=0,P81=null;const tr81=(u,a=.12)=>{u=clamp(u);return u<a?u*u/(2*a*(1-a)):u>1-a?1-(1-u)*(1-u)/(2*a*(1-a)):(u-a/2)/(1-a);};
  const x81=d=>{if(!T81||!T81.eng||T81.fw)return 0;const h=TL/2;return 4.7*(T81.L&&T81.k>3?0:d>0?1-smooth(h+XA81,h+XB81,d):smooth(-h-XB81,-h-XA81,d));};
  function turn81(){const n=stS.length-1,last=G.done||G.halt===n,W=(G.wl||0)*3600;if(!SH81||!last||n<1||!(W>=10)){if(T81){T81=null;swap81(0);}q81=0;return;}const t=G.done?1e6:W-G.left*3600,was=T81;
    if(RD){if(G.fin||G.done||W<16){T81=null;return;}P81=was&&P81||path81();if(!P81){T81=null;return;}const[T0,T1]=RD.truck?[clamp(W*.28,5,40),Math.min(W-1,clamp(W*.28,5,40)+75)]:tl83(W),u=clamp((t-T0)/(T1-T0)),D=P81.L*tr81(u,.16);T81={bus:1,D,dd:was?D-was.D:0,u,hold:t>T0-13,sh:t>T0-1.5,op:u>=1&&!RD.truck&&t>T1+.8&&t<W-1.4,tx:u<=0?'':u<1?P81.yd?'Turning back inside the bus station':'Taking the U-turn':RD.truck?'':P81.yd?'Boarding for the way back':'Boarding on the other side of the road'};
      const f=s,A=(d)=>{const p=P81.at(D+d);return wp(f+p[0],p[1],0);},a=A(3),b=A(-3);T81.p=A(0);T81.r=Math.atan2(b.x-a.x,b.z-a.z);{const a=wl(s+3,0,0),b=wl(s-3,0,0);T81.r0=Math.atan2(b.x-a.x,b.z-a.z);T81.p0=wl(s,0,0);}return;}
    const T0=clamp(W*.13,1.5,14);if(!HE81){const T1=Math.min(W-Math.min(3,W*.1),T0+55),u=clamp((t-T0)/(T1-T0)),hl=(US?UL:RK?LL:CL)/2,A=TL/2-hl;T81={q:lerp(A,-A,tr81(clamp(u/.72),.2)),x:0,hl,L:u>.8?1:0,f:smooth(.7,1,u),tx:u>0&&u<1?RK?'Engine at the other end takes over':'Driver changing ends':''};swap81(T81.L);return;}
    /* the steps: uncouple, pull ahead, points change, run round, points change, ease back, couple */
    const h=HE81/2,A=TL/2-h,B=TL/2+XB81+h+2,E=-TL/2-KE-h,N=[6,19,4,(2*B)/9+9,4,21,5],S=N.reduce((a,b)=>a+b,0),T1=Math.min(W-Math.min(4,W*.08),T0+S*1.15),y=clamp((t-T0)/(T1-T0))*S;let k=0,z=y;while(k<6&&z>N[k])z-=N[k++];const u=clamp(z/N[k]);
    const q=k<1?A:k===1?lerp(A,B,tr81(u,.25)):k===2?B:k===3?lerp(B,-B,tr81(u)):k===4?-B:k===5?lerp(-B,E,tr81(u,.3)):E;T81={eng:1,k,q,hl:h,fw:k<2||k===2&&u<.5,L:k>2||k===2&&u>.5?1:0,f:smooth(0,1,k<4?0:k===4?u*N[4]/(N[4]+N[5]):k===5?(N[4]+u*N[5])/(N[4]+N[5]):1),dq:was&&was.eng?q-was.q:0,in:k>5&&u>.5||y>=S,tx:t<T0||y>=S?'':['Uncoupling the engine','Engine moving clear','Changing the points','Engine running round the train','Changing the points','Engine backing on','Coupling the engine'][k]};swap81(T81.L,T81.in?1:0);}
  function roll(ds){if(ds>0&&ds<20)spin=(spin+Math.min(ds/WR,.42))%6.2832; // never more than .42 of a turn's radian per frame: faster would look like standing still or turning back
    if(T81){if(T81.eng)q81+=clamp((T81.dq||0)/WR,-.42,.42);else if(T81.bus)ds+=T81.dd;}let w=0,n=0,e=0;if(iT){rolled+=clamp(ds,-.2,.2);wls.forEach((q,i)=>{const a=q.c.g.rotation.y,sn=Math.sin(a),cs=Math.cos(a),p=q.c.g.position;m2.makeRotationX(-(rolled/q.r)%6.2832).scale({x:q.w,y:q.r*2,z:q.r*2});m1.makeRotationY(a).setPosition(p.x+cs*q.x+sn*q.z,q.r,p.z-sn*q.x+cs*q.z).multiply(m2);iT.setMatrixAt(i,m1);});iT.instanceMatrix.needsUpdate=true;return;}for(const q of bgs){const a=q.c.g.rotation.y,sn=Math.sin(a),cs=Math.cos(a),p=q.c.g.position;m1.makeRotationY(a).setPosition(p.x+sn*q.z,0,p.z+cs*q.z);if(q.e)iE.setMatrixAt(e++,m1);else iB.setMatrixAt(n++,m1);
      m2.makeRotationX(-(q.e?spin+q81:spin));if(q.k!==1)m2.scale({x:1,y:q.k,z:q.k});for(const d of q.ax){const z=q.z+d;m1.makeRotationY(a).setPosition(p.x+sn*z,WR*q.k,p.z+cs*z).multiply(m2);iW.setMatrixAt(w++,m1);}}if(iE)iE.instanceMatrix.needsUpdate=true;iB.instanceMatrix.needsUpdate=iW.instanceMatrix.needsUpdate=true;}
  /* ---- passengers: the same order as the 2D view. They wait, the doors open, people get off first, then the queue boards one by one.
     Everything follows from ti, the seconds since the train stopped, so opening 3D in the middle of a halt shows the right moment. ---- */
  const DO=3.4,PPL=[]; // doors are open DO seconds after the stop
  const PN=()=>Math.max(1,PPL.length);{const step=Math.max(1,Math.ceil(gates.length/(Q.saver?14:34)));for(let d=0;d<gates.length;d+=step)for(let k=0;k<7;k++)PPL.push([d,k]);}
  const part=f=>{const b=new B();f(b);return bin(b.geo());},W1=[1,1,1],mP=new MeshLambertMaterial({vertexColors:true}),mkI=(geo,n)=>{const m=new InstancedMesh(geo,mP,n);m.frustumCulled=false;m.castShadow=!Q.saver;m.visible=false;m.setColorAt(0,new Color());sc.add(m);trash.push(m);return m;},
    pB=mkI(part(b=>{loft(b,ID,[[0,.76,0,.16,.115],[0,1,0,.148,.11],[0,1.25,0,.19,.118],[0,1.37,0,.17,.1],[0,1.42,0,.09,.07]],W1,10);loft(b,ID,[[0,1.4,0,.052,.052],[0,1.5,0,.046,.048]],[.62,.44,.32],8);}),PN()),
    pH=mkI(part(b=>{const W=[1.15,1.15,1.15];ell(b,ID,[0,1.585,0],[.08,.112,.095],W,10,8);ell(b,ID,[0,1.57,-.095],[.012,.02,.016],W,6,4);ell(b,ID,[0,1.6,.012],[.088,.113,.101],[.09,.07,.07],12,8,(x,y,z)=>z<-.03?y>1.645:y>1.545);}),PN()),
    pL=mkI(part(b=>{loft(b,ID,[[0,-.76,0,.044,.05],[0,-.42,0,.058,.064],[0,0,0,.082,.09],[0,.05,0,.06,.07]],W1,8);ell(b,ID,[0,-.765,-.04],[.046,.04,.115],[.3,.28,.28],8,5);}),PN()*2),pA=mkI(part(b=>{loft(b,ID,[[0,-.55,0,.028,.034],[0,-.3,0,.038,.042],[0,-.03,0,.05,.054],[0,.03,0,.03,.03]],W1,7);}),PN()*2),
    pG=mkI(part(b=>{b.box(ID,-.17,.17,.1,.62,-.11,.11,W1);b.box(ID,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4]);}),PN()),pAll=[pB,pH,pL,pA,pG];trash.push(mP);
  const PY=RD?.16:.82;let cw={i:-1,ti:-1e3,T:0},mh=new Matrix4(),mz=new Matrix4().makeScale(0,0,0),tint=-1;
  function folk(rt){
    /* which station, and how long since we stopped there */
    if(G.halt>=0||G.done){const i=G.done?G.st.length-1:G.halt,T=G.done?1e3:G.wait?G.wait*3600:60;if(cw.i!==i||!cw.in)cw={i,ti:G.done?(v>1?0:1e3):T-G.left*3600,W:T,T:RD&&SH81&&i===G.st.length-1&&!G.fin?Math.min(T,RD.truck?clamp(T*.28,5,40):tl83(T)[0]):T,in:1};else cw.ti=G.done?cw.ti+rt:T-G.left*3600;}
    else{cw.in=0;let i=-1,q=520;stS.forEach((t,k)=>{const d=Math.abs(t.s-s);if(d<q&&(!G.stops||G.stops[k])){q=d;i=k;}});if(i!==cw.i)cw={i,ti:i>=0&&stS[i].s<s-2?1e3:-1e3,T:60};else if(cw.ti>-999)cw.ti+=rt;}
    const on=PPL.length>0&&cw.i>=0&&Math.abs(stS[cw.i].s-s)<520&&mode!==3&&!(RD&&stK(stS[cw.i])==='toll');for(const m of pAll)m.visible=on;if(!on)return;
    const i=cw.i,S0=stS[i].s,ti=cw.ti,nw=tint!==i,LD=RD&&i===stS.length-1&&!G.fin?load83():null,lt=LD?tl83(cw.in&&cw.W<1e3?cw.W:100):null,ce=new Color(),C=h=>{const c=col(h);return ce.setRGB(c[0],c[1],c[2]);};
    PPL.forEach(([d,k],n)=>{const R=j=>hash(i*131+d*17+k*5,j),LZ=stS.length-1,ld=LD&&k>3,nA=ld?0:LD?3+Math.floor(hash(i*7+d,3)*2):i===0?0:i===LZ?4+Math.floor(hash(i*7+d,3)*4):1+Math.floor(hash(i*7+d,3)*3),nB=ld?3:i===LZ?0:i===0?4+Math.floor(hash(i*5+d,8)*4):1+Math.floor(hash(i*5+d,8)*4),out=ld?false:i===LZ?true:i===0?false:k<3,j=ld?k-4:i===0||i===LZ?k:out?k:k-3,
        g=clamp(((ld?cw.W-lt[1]:cw.T)-DO-4)/(1+nA+nB*1.1+1),.25,1),qd=along(S0,gates[d]),sg=hash(i,d)<.5?1:-1;
      if(nw){pB.setColorAt(n,C(SHIRT[R(1)*SHIRT.length|0]));pH.setColorAt(n,C(SKIN[R(2)*SKIN.length|0]));const l=C(['#2b3240','#3d3a36','#4a5568','#6a3a4a'][R(3)*4|0]);pL.setColorAt(n*2,l);pL.setColorAt(n*2+1,l);const a=C(SHIRT[R(1)*SHIRT.length|0]).multiplyScalar(.88);pA.setColorAt(n*2,a);pA.setColorAt(n*2+1,a);pG.setColorAt(n,C(['#1f2a38','#7a2e2e','#2f5d50','#5b4a7a'][R(4)*4|0]));}
      /* where this person is at time t: [metres along the route, metres across, height] or null when not to be seen */
      const at=t=>{if(out){if(j>=nA)return null;const a=t-DO-.3-j*g;if(a<0)return null;const ex=S0-(RD?14:18)+(R(5)-.5)*9,ln=-3.7-R(6)*.6,sp=1.15+R(7)*.4;
          if(a<1){const f=a;return[qd+(R(8)-.5)*.3,lerp(-1,-2.7,f),f<.42?FY:PY];}
          const L1=2.2/sp,b=a-1;if(b<L1){const f=b/L1;return[lerp(qd,qd+Math.sign(ex-qd)*1.4,f),lerp(-2.7,ln,f),PY];}
          const q0=qd+Math.sign(ex-qd)*1.4,d2=Math.abs(ex-q0),e=(b-L1)*sp;if(e<d2)return[q0+Math.sign(ex-q0)*e,ln,PY];const z=e-d2;return z<(LD?2.4:5)?[ex,ln-z,PY]:null;}
        if(j>=nB)return null;const pr=(t-DO-.3-(nA+.4)*g)/(1.1*g),pg=pr<=0?0:Math.floor(pr)+smooth(0,.5,pr%1),file=r=>[qd+sg*(.75+r*.68),-2.75-(r%2)*.1,PY],rank=j-Math.min(pg,j);
        if(pr>j){const f=pr-j;if(f>=1)return null;const a=file(0);return f<.45?[lerp(a[0],qd,f/.45),lerp(a[1],-2.45,f/.45),PY]:[qd,lerp(-2.45,-.9,(f-.45)/.55),f>.62?FY:PY];}
        const w=smooth(-3,2.2,t),a=file(rank);return[lerp(qd+(R(9)-.5)*5,a[0],w),lerp(-3.1-R(10)*1.5,a[1],w),PY];};
      const mir=q=>q&&ld?[S0+LD.u-(q[0]-S0),LD.x-q[1]+(q[1]<-1.9?LD.k:0),q[2]]:q,t0=ld?(ti<-900?-1e3:ti>900?-1e3:ti-lt[1]):ti,wl3=ld?wp:wl,A=mir(at(t0));if(!A||Math.abs(A[0]-s)>420){for(const m of[pB,pH,pG])m.setMatrixAt(n,mz);for(const m of[pL,pA]){m.setMatrixAt(n*2,mz);m.setMatrixAt(n*2+1,mz);}return;}
      const E=mir(at(t0+.12)),p=wl3(A[0],A[1],A[2]),e=E&&wl3(E[0],E[1],0),mv=e?Math.hypot(e.x-p.x,e.z-p.z)/.12:1,go=mv>.15,h=.9+R(11)*.16,yaw=e&&go?Math.atan2(e.x-p.x,e.z-p.z):(ld?-1:1)*Math.PI/2+(t0<-2?(R(12)-.5)*2.4:0),sw=go?Math.sin(tm*7.5+n)*.5:0;
      m1.makeRotationY(yaw).scale({x:h,y:h,z:h}).setPosition(p.x,p.y,p.z);pB.setMatrixAt(n,m1);pH.setMatrixAt(n,m1);
      for(const q of[0,1]){const z=q?-1:1;m2.makeRotationX(sw*z).setPosition(z*.1,.8,0);mh.multiplyMatrices(m1,m2);pL.setMatrixAt(n*2+q,mh);m2.makeRotationX(-sw*z*.8).setPosition(z*.255,1.37,0);mh.multiplyMatrices(m1,m2);pA.setMatrixAt(n*2+q,mh);}
      if(R(13)<.5){m2.makeTranslation(.36,0,go?-.25:0);mh.multiplyMatrices(m1,m2);pG.setMatrixAt(n,mh);}else pG.setMatrixAt(n,mz);});
    tint=i;for(const m of pAll){m.instanceMatrix.needsUpdate=true;if(nw)m.instanceColor.needsUpdate=true;}}
  /* town footpaths: nobody just stands there. People walk, some run, some eat as they go, and small groups eat at the snack carts (see stall64) */
  const WK=RD?(Q.saver?12:30):0,EA=RD?(Q.saver?8:16):0,SA73=EV?0:(Q.saver?16:34),WQ=RD||SA73>0,WN=Math.max(1,WK+EA+SA73),wB=WQ?mkI(pB.geometry,WN):null,wH=WQ?mkI(pH.geometry,WN):null,wL=WQ?mkI(pL.geometry,WN*2):null,wA=WQ?mkI(pA.geometry,WN*2):null,
    wF=WQ?mkI(part(b=>{b.box(ID,-.09,.09,-.02,.02,-.09,.09,[.95,.95,.92]);b.box(ID,-.06,.06,.02,.09,-.06,.06,[.85,.58,.2]);}),WN):null,wU=WQ?mkI(part(b=>{cylY(b,0,0,0,.07,.62,8,[1,1,1]);cylY(b,0,0,.07,.15,.36,8,[1,1,1]);cylY(b,0,0,-.8,0,.016,4,[.15,.15,.15]);}),WN):null,wAll=[wB,wH,wL,wA,wF,wU];let wT=false;
  const foot64=(q,l)=>{if(inZ(q,2)||rd(q).ty!=='city'||tunAt(q,10)||river(q)>.02)return false;return true;};
  function walk64(){const on=mode!==3||Q.saver===false;for(const m of wAll)m.visible=on;if(!on)return;
    const ce=new Color(),C=h=>{const c=col(h);return ce.setRGB(c[0],c[1],c[2]);},LG=['#2b3240','#3d3a36','#4a5568','#6a3a4a'];
    const hide=n=>{for(const m of[wB,wH,wF,wU])m.setMatrixAt(n,mz);for(const m of[wL,wA]){m.setMatrixAt(n*2,mz);m.setMatrixAt(n*2+1,mz);}};
    const put=(n,q,x,y,dir,go,eat)=>{const p=wp(q,x,y),h=.9+hash(n,61)*.16,run=go>2,fr=run?11:7.2,sw=go?Math.sin(tm*fr+n*1.7)*(run?.95:.5):0,hop=run?Math.abs(Math.sin(tm*fr+n*1.7))*.09:0,e=K78?hd78(q):Math.atan2(Cd(q),1);
      m1.makeRotationY(dir==null?0:dir-e).scale({x:h,y:h,z:h}).setPosition(p.x,p.y+hop,p.z);wB.setMatrixAt(n,m1);wH.setMatrixAt(n,m1);if(wr>.3&&!eat&&hash(n,63)<.85){m2.makeTranslation(.16,2.02,.05);mh.multiplyMatrices(m1,m2);wU.setMatrixAt(n,mh);}else wU.setMatrixAt(n,mz);
      const bite=eat?smooth(-.2,.7,Math.sin(tm*1.5+n*2.3)):0;
      for(const k of[0,1]){const z=k?-1:1;m2.makeRotationX(sw*z).setPosition(z*.1,.8,0);mh.multiplyMatrices(m1,m2);wL.setMatrixAt(n*2+k,mh);
        if(eat&&!k){const a=-.95-bite*1.15;m2.makeRotationX(a).scale({x:1,y:.72,z:1}).setPosition(.2,1.36,.03);mh.multiplyMatrices(m1,m2);wA.setMatrixAt(n*2,mh);m2.makeTranslation(.2,1.36-Math.cos(a)*.4+.03,.03-Math.sin(a)*.4);mh.multiplyMatrices(m1,m2);wF.setMatrixAt(n,mh);}
        else{m2.makeRotationX(run?-.9-sw*z*.8:eat?-.75:-sw*z*.8).setPosition(z*.255,1.37,0);mh.multiplyMatrices(m1,m2);wA.setMatrixAt(n*2+k,mh);}}
      if(!eat)wF.setMatrixAt(n,mz);};
    if(!wT){wT=true;for(let n=0;n<WN;n++){const R=j=>hash(n*97+31,j);wB.setColorAt(n,C(SHIRT[R(1)*SHIRT.length|0]));wH.setColorAt(n,C(SKIN[R(2)*SKIN.length|0]));wF.setColorAt(n,ce.setRGB(1,1,1));wU.setColorAt(n,C(['#1b1b1f','#1b1b1f','#22305a','#7a1f2b','#2f5d3a','#3a3a44','#c9a227'][R(9)*7|0]));for(const k of[0,1]){wL.setColorAt(n*2+k,C(LG[R(3)*4|0]));wA.setColorAt(n*2+k,C(SHIRT[R(1)*SHIRT.length|0]).multiplyScalar(.88));}}for(const m of wAll)m.instanceColor.needsUpdate=true;}
    const SPN=210;for(let n=0;n<WK;n++){const R=j=>hash(n*53+11,j),run=n%6===5,eat=n%6===2,d=R(1)<.5?1:-1,sp=run?2.7+R(2)*.8:1.05+R(2)*.5,q=s-70+(((R(3)*SPN+d*sp*tm-s)%SPN)+SPN)%SPN,l=R(4)<.55;
      if(!foot64(q)){hide(n);continue;}const Z=rd(q);let x=l?Z.XL-.5-R(5)*.85:Z.XR+.5+R(5)*.85,y=.17;
      if(l&&!RD.city&&stS.some(t=>stK(t)!=='toll'&&Math.abs(t.s-q)<PLH+14)){hide(n);continue;}/* nobody strolls across the way into the yard */if(l){let k=0;for(const t of stS)if(stK(t)==='bus')k=Math.max(k,smooth(PLH+16,PLH,Math.abs(t.s-q)));if(k>0){x=lerp(x,-8.3,k);if(x<Z.XL-3)y=k>=1?.16:-.06;}} // behind the shelters at a stop
      else if(stS.some(t=>op83(t)&&Math.abs(t.s+uc83()+3-q)<20)){hide(n);continue;}
      put(n,q,x,y,d>0?0:Math.PI,sp,eat);}
    const K=Math.round(s/SG64);for(let g=0;g<EA/4;g++){const k=K-1+g,S=st78(k),m=((k%4)+4)%4;for(let j=0;j<4;j++){const n=WK+(m*4+j)%EA;if(!S||!foot64(S.s)||stS.some(t=>Math.abs(t.s-S.s)<PLH+16&&(S.l||op83(t)))||stS.some(t=>stK(t)==='toll'&&Math.abs(t.s-S.s)<70)){hide(n);continue;}
        const Z=rd(S.s),o=S.l?-1:1,X=S.l?Z.XL:Z.XR,face=S.l?Math.PI/2:-Math.PI/2;if(j===0)put(n,S.s,X+o*3.35,.0,-face,0,1);else put(n,S.s+(j-2)*.95,X+o*(1.55+hash(k,j+50)*.25),.17,face+(j-2)*.45*o,0,1);}}
    {/* v73: vendors at their stalls, people eating, and people strolling up and down the platform */const B0=WK+EA;let T0=null,dq=600;for(const t of stS.concat(psS))if(RD?stK(t)!=='toll':t.tp!=='small'){const d=Math.abs(t.s-s);if(d<dq){dq=d;T0=t;}}
      let n=B0;if(T0&&!EV)for(const S of stalls73(T0)){if(n+4>B0+SA73)break;put(n++,S.q,S.x-.8,S.y,-Math.PI/2,0,1);for(let j=0;j<3;j++){put(n,S.q+(j-1)*.95,S.x+1.55+hash(n,9)*.35,S.y,Math.PI/2+(j-1)*.45,0,1);n++;}}
      if(T0&&!RD&&!EV){const P=PL73[T0.tp],PH=T0.ph||PLH;for(;n<B0+SA73;n++){const R=j=>hash(n*29+(T0.s|0),j),pl=P[R(1)*P.length|0],Lw=PH*1.6,sp=1+R(2)*.5,ph=(R(3)*2*Lw+sp*tm)%(2*Lw),u=ph<Lw?ph:2*Lw-ph,q=T0.s<1?T0.s+5+u*.55:T0.s-PH*.8+u,x=lerp(pl[0]+.8,pl[1]-1.3,R(4));if((T0.p3?pl[2]===2:pl[0]<0)&&q>T0.s+84&&T0.s>=1){hide(n);continue;}put(n,q,x,.82,ph<Lw?0:Math.PI,sp,0);}}
      for(;n<B0+SA73;n++)hide(n);}
    for(const m of wAll)m.instanceMatrix.needsUpdate=true;}
  const add77=(D,S,x=0,y=0,z=0,f=0,k=1)=>{if(!S||S.empty)return D;const g=f?-1:1;for(let i=0;i<S.p.length;i+=3){D.p.push(S.p[i]*g+x,S.p[i+1]*k+y,S.p[i+2]*k*g+z);D.n.push(S.n[i]*g,S.n[i+1],S.n[i+2]*g);D.c.push(S.c[i],S.c[i+1],S.c[i+2]);}return D;};
  const V77=[],vi77=(ty,k)=>{const L=o.oth&&o.oth.b||[],m=L.map((x,i)=>i).filter(i=>V64[L[i].kind]&&!!V64[L[i].kind].truck===(ty==='truck'));return m.length?m[k%m.length]:-1;};
  /* traffic on the road under a metro: forward on the left side, towards us on the right */
  const road=[],seed0=7;if(RD){const mv=new MeshLambertMaterial({vertexColors:true});trash.push(mv);const TT={city:['auto','car','scoot','car','bus','van','scoot','car'],x:['car','truck','car','jeep','bus','truck','car','van'],v:['car','scoot','jeep','truck','auto','bus','scoot','van']},N=Q.saver?8:22,slow=RD.kind==='city'||RD.kind==='ecity';
    for(let k=0;k<N+3;k++){let j=0;const R2=()=>hash(k*13+7+seed0,++j),l=k>=N?TT.x:slow?TT.city:k%3?TT.x:TT.v,ty=l[k%8],b=new B(),ri=ty==='bus'||ty==='truck'?vi77(ty,k):-1,rv=ri>=0?veh77(ri):null,f=rv?[rv.L/2-.05,.9,.75]:motor64(b,{...ID},R2,ty),g=new Group(),h=new B();if(rv)for(const[q,mt,sh]of rv.p){const m=new Mesh(q,mt);m.castShadow=!!sh;m.receiveShadow=!!sh;g.add(m);}else{const m=new Mesh(bin(b.geo()),mv);m.castShadow=true;g.add(m);}for(const z of f[1]?[f[1],-f[1]]:[0]){h.box(ID,f[0],f[0]+.03,f[2],f[2]+.14,z-.12,z+.12,[1,1,1]);}g.add(new Mesh(bin(h.geo()),lampF));sc.add(g);
      const own2=k>=N,fw=own2||k%5>2;road.push({m:g,ty,wd:{truck:2.6,bus:2.6,van:1.75,jeep:1.7,car:1.7,auto:1.3,scoot:.7}[ty]||2,len:rv?rv.p.reduce((l,[q])=>{q.computeBoundingBox();const e=q.boundingBox;return Math.max(l,-e.min.x*2,e.max.x*2);},5):{van:5,jeep:4.6,car:4.6,auto:3,scoot:2.2,truck:10,bus:12}[ty]||5,wh:rv?rv.wh:b.wh,own:own2?k-N+1:0,fw,j:k%3+(k%7===3?1:0),v:(fw?1:-1)*((ty==='auto'||ty==='scoot'?9:ty==='truck'||ty==='bus'?13:18)+hash(k,4)*5),q:0,gap:0});}for(const w of[true,false]){const L=road.filter(c=>!c.own&&c.fw===w);L.forEach((c,i)=>{c.q=(i+.5+(hash(i,9)-.5)*.5)*700/L.length;if(w&&Math.abs(c.q-240)<27)c.q=240+(c.q<240?-27:27);});}}
  else if(o.metro){const mv=new MeshLambertMaterial({vertexColors:true}),R2=k=>{let j=0;return()=>hash(k*13+7,++j);};trash.push(mv);for(let k=0;k<(Q.saver?8:18);k++){const b=new B();motor(b,{...ID},R2(k));const m=new Mesh(bin(b.geo()),mv),fw=k%2===0;m.castShadow=true;sc.add(m);road.push({m,wh:b.wh,x:(fw?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(k>>1)%3],v:(fw?1:-1)*(8+hash(k,4)*6),q:hash(k,9)*640});}}
  /* v77 other trains: standing at the platforms and in the loops of busy stations, coming the other way on the second line (some stop at the platform beside us),
     and now and then a fast one that overtakes while we wait. The same detailed engines, coaches, wagons and local trains as our own, drawn many at a time. */
  /* v78: after a train has crossed us, the next one comes 5 to 10 km further on, never sooner. X78 outlives the view, so closing and opening 3D does not bring one early */
  const met78=()=>{X78={c:X78.c,k:key,a:G.km,g:5+4.4*Math.random()};},far78=()=>G.xo!==false&&(X78.k!==key||Math.abs(G.km-X78.a)>=X78.g);
  const T77={ty:[],kd:[],q:[],st:null,mv:[],nA:4,nB:9,key:null},CAP77=Q.saver?20:64;
  if(!RD){const ids={},type=(id,f)=>{if(ids[id]!=null)return ids[id];const n=T77.ty.push({f,m:null,n:0})-1;return ids[id]=n;},whl=wheelset(8),bg0=bogie(false),bg3=bogie3(false),bgG=bogieG(false),run=(D,bg,ax,b,k=1)=>{for(const z of bg){add77(D,b,0,0,z);for(const a of ax)add77(D,whl,0,WR*k,z+a,0,k);}},glo=(...L)=>L.reduce((a,b)=>add77(a,b),new B());
    const rk=(R0,i)=>{const K={goods:R0.goods,cars:[]},e=type('e'+R0.eng.no+R0.eng.k+i,()=>{const E=engine(R0.eng,false),D=glo(E.body,E.det,E.tail,E.lampB);if(E.elec)add77(D,panto('#b8362a',CW),0,0,LL/2-4.2);run(D,E.bg,[-LB,0,LB],bg3,LR/WR);return[[D,mTrain,1],[E.gls,mGlass],[E.lamp,lampF]];});K.cars.push([e,LL]);
      const cr=(S,j,end)=>type(i+':'+(end?'Z':'')+(R0.goods?S.t+j%3:S.id),()=>{if(R0.goods){const W=wagon(S,false,end),D=glo(W.body,W.det,W.tail);run(D,W.bg,[-G1,G1],bgG);return[[D,mTrain,1],[W.gls,mGlass],[W.glow,mTw]];}
          const C=hcoach(S,false,end,j+3),D=glo(C.body,C.det,C.tail);if(C.leaf)for(const z of C.DD)add77(D,C.leaf,-HW+.06,0,z-DH);if(!end)add77(D,bellows(false),0,0,HL/2+HG/2);run(D,C.bg,[-WB,WB],bg0);return[[D,mTrain,1],[C.gls,mGlass],[C.glow,mTw]];});R0.cars.forEach((S,j)=>K.cars.push([cr(S,j,false),R0.goods?GL:HL]));{const n=R0.cars.length-1;K.end=cr(R0.cars[n],n,true);}
      K.gap=R0.goods?GG:HG;return K;};
    if(!EV)(o.oth&&o.oth.r||[]).forEach((R0,i)=>T77.kd.push(rk(R0,i)));
    if(US&&!(o.unit&&o.unit.rack)){const K={cars:[],gap:HG,own:1},n=Math.min(NC,Q.saver?6:12),car=(e,j)=>type('u'+e+(e?0:j%3),()=>{const pan=S0.dz?false:S0.me?j===1:j%3===1,k=ucar(S0,e,false,pan,j+2),D=glo(k.body,k.det,k.lA,k.lB);if(pan)add77(D,panto('#8a3a30'));if(e<1)add77(D,bellows(false),0,0,UL/2+HG/2);run(D,k.bg,[-WB,WB],bg0);return[[D,mTrain,1],[k.gls,mGlass],[k.glow,mTw],[k.lamp,e<0?lampF:tailOff]];}),S0=US;for(let j=0;j<n;j++)K.cars.push([car(j===0?-1:j===n-1?1:0,j),UL]);T77.kd.unshift(K,K);}
    /* v81: on the lines out of Mumbai most of the trains we meet are locals */
    if(!EV&&!(US&&o.unit&&o.unit.kind==='emu'))for(const u of(o.oth&&o.oth.lu||[])){const S1=ulook(u),K={cars:[],gap:HG,own:1,loc:1},n=Q.saver?6:12;for(let j=0;j<n;j++){const e=j===0?-1:j===n-1?1:0;K.cars.push([type('l'+u.k+e+(e?0:j%3),()=>{const pan=j%3===1,k=ucar(S1,e,false,pan,j+2),D=glo(k.body,k.det,k.lA,k.lB);if(pan)add77(D,panto('#8a3a30'));if(e<1)add77(D,bellows(false),0,0,S1.L/2+HG/2);run(D,k.bg,[-WB,WB],bg0);return[[D,mTrain,1],[k.gls,mGlass],[k.glow,mTw],[k.lamp,e<0?lampF:tailOff]];}),S1.L]);}T77.kd.push(K);}}
  /* which kind comes next: on the Mumbai suburban stretch five of every six are locals, elsewhere never one unless we are one */
  function pick81(q,h){const E=T77.kd.map((_,i)=>i),lc=i=>T77.kd[i].loc||T77.kd[i].own&&o.unit&&o.unit.kind==='emu',L=E.filter(lc),X=E.filter(i=>!lc(i)),sub=(G.sub||[]).some(w=>q>w[0]*M-1500&&q<w[1]*M+1500);if(sub&&L.length){X78.c=((X78.c||0)+1)%6;if(X78.c||!X.length)return L[h*L.length|0];return X[h*X.length|0];}const Y=US&&!EV&&L.length?E:X.length?X:E;return Y[h*Y.length|0];}
  /* the first frame already draws one invisible speck of each material the other trains use, so the graphics card is ready before the first of them comes by */
  T77.wm=T77.kd.length?[mTrain,mGlass,mTw,lampF,tailOff].map((mt,i)=>{const m=new InstancedMesh(T77.wg=T77.wg||bin(new PlaneGeometry(.001,.001)),mt,1);m.setMatrixAt(0,new Matrix4().makeScale(0,0,0));m.frustumCulled=false;m.castShadow=!i&&!Q.saver;m.receiveShadow=!i;sc.add(m);return m;}):[];
  /* where each car of a train of at most max metres stands, measured from its middle */
  const lay77=(K,max)=>{let L=0,n=0;const z=[];for(const[t,l]of K.cars){if(n>1&&L+l+K.gap>max)break;z.push([t,L+l/2]);L+=l+K.gap;n++;}z[z.length-1][0]=K.own?K.cars[K.cars.length-1][0]:K.end;return{L,z:z.map(([t,q])=>[t,L/2-q])};};
  function mk77(){/* one kind of car a frame, so nothing stutters */const t=T77.ty.find(t=>!t.m);if(!t)return true;t.m=t.f().filter(q=>!q[0].empty).map(([b,mt,sh])=>{const m=new InstancedMesh(bin(b.geo()),mt,CAP77);m.frustumCulled=false;m.castShadow=!!sh&&!Q.saver;m.receiveShadow=!!sh;m.visible=false;sc.add(m);trash.push(m);return m;});t.f=null;return false;}
  function stand77(){lazy73();T77.st=[];T77.mv=[];T77.nA=tm+3;T77.nB=tm+8;const N=T77.kd.length;if(EV||!N)return;for(const t of stS.concat(psS)){if(t.tp==='small'||!clr77(t))continue;const ours=!t.ps&&(!G.stops||G.stops[stS.indexOf(t)]),h=j=>hash(Math.round(t.s),40+j),big=t.tp!=='mid',ph=t.ph||PLH;
        const X=big?(ours&&t.p3?(t.rr?[-4.7,4.7]:[-4.7,4.7,19.5]):ours?[14.8,19.5]:[-4.7,14.8,19.5]):ours?[]:[-4.7];X.forEach((x,j)=>{if(h(j)>(big?.92:.6)||Q.saver&&j)return;let k=pick81(t.s,h(j+5));if(big&&T77.kd[k].goods&&x!==19.5)k=T77.kd.findIndex(q=>!q.goods);const Y=lay77(T77.kd[k],2*ph-16),d=x>0?-1:1;T77.st.push({q:t.s+(h(j+9)-.5)*Math.max(0,2*ph-16-Y.L),x,d,Y});});}}
    function rail77(rt){if(!T77.kd.length)return;if(T77.key!==key){T77.key=key;T77.st=null;}if(tm<1.2||!mk77())return;for(const m of T77.wm.splice(0)){sc.remove(m);m.dispose();}if(!T77.st)stand77();const N=T77.kd.length,F=hsr?62:EV?17:26,zone=(a,e)=>LNS.some(w=>w[5]&&w[3]>a&&w[0]<e);
    /* the other way */
    if(tm>T77.nA&&far78()&&!T77.mv.length){const n=T77.n1=(T77.n1||0)+1,h=j=>hash(n*17+(seed|0),j);if(zone(s-1700,s+1900)||s<TE[0]+2300||s>TE[1]-(EV?1500:2300))T77.nA=tm+6;else{const Y=lay77(T77.kd[pick81(s,h(1))],Q.saver?160:EV?300:430),q=s+(n===1?700:1250)+Y.L/2;let to=null;const S=(EV?stS:stS.concat(psS).filter(t=>t.tp!=='small'&&clr77(t))).filter(t=>t.s<q-Y.L/2-250).sort((a,b)=>b.s-a.s)[0];if(S&&(EV||h(2)<.55)&&S.s>s-900)to=S.s;T77.mv.push({q,x:4.7,d:-1,Y,V:F*(.85+h(3)*.3),v:F*.9,to,dw:0});T77.nA=tm+(EV?45:38)+h(4)*35;}}
    /* a fast one through the middle while we stand in the loop */
    if(tm>T77.nB&&far78()&&!T77.mv.length&&!EV&&G.halt>0&&G.halt<stS.length-1&&s>TE[0]+1900&&s<TE[1]-2600){const n=T77.n2=(T77.n2||0)+1,left=cw.T-cw.ti;T77.nB=tm+8;if(left>75&&LN(s)<-4&&Math.abs(v)<.5&&hash(n,71+(s|0)%97)<.6&&!zone(s-1500,s+1500)){const Y=lay77(T77.kd[pick81(s,hash(n,8))],430);T77.mv.push({q:s-1150-Y.L/2,x:0,d:1,Y,V:31,v:31,to:null,dw:0});T77.nB=tm+95;}}
    
    for(const m of T77.mv){let V=m.V;if(m.to!=null){const d=(m.q-m.to)*-m.d;if(d<.4&&m.v<.6){m.v=0;m.dw+=rt;if(m.dw>22)m.to=null;continue;}V=Math.min(V,d<0?0:Math.sqrt(1.3*Math.max(0,d-.2))+.15);}
      if(m.d>0){const nose=m.q+m.Y.L/2,mine=s-TL/2;if(m.q>s)V=Math.max(V,v+4);if(LN(s)>-4.6&&v>1&&nose<s+TL/2)V=Math.min(V,Math.max(0,(mine-nose-60)*.2));}
      m.v+=clamp(V-m.v,-1.6*rt,.7*rt);if(V<m.v&&m.to!=null)m.v=Math.max(V,m.v-2.5*rt);m.q+=m.d*m.v*rt;}
    for(const m of T77.mv)if(Math.abs(m.q-s)<(m.Y.L+TL)/2){if(!m.met&&o.met)o.met();m.met=1;met78();}/* counted from the moment its last coach has gone by */
    T77.mv=T77.mv.filter(m=>Math.abs(m.q-s)<1500+m.Y.L/2&&!(m.met&&Math.abs(m.q-s)>1100+m.Y.L/2));
    /* put every car on its rails; skip what is far away or behind the camera */
    for(const t of T77.ty)t.n=0;const cd=cT.clone().sub(cam.position).normalize(),far=Q.saver?500:1050;
    for(const L of[T77.st,T77.mv])for(const m of L){if(Math.abs(m.q-s)>far+m.Y.L/2)continue;for(const[k,z]of m.Y.z){const u=m.q+m.d*z,e=u-s;if(Math.abs(e)>far)continue;const t=T77.ty[k];if(t.n>=CAP77)continue;const a=wp(u+m.d*8,m.x,0),b=wp(u-m.d*8,m.x,0),x=(a.x+b.x)/2,w=(a.z+b.z)/2;if((x-cam.position.x)*cd.x+(w-cam.position.z)*cd.z<-40)continue;
        m1.makeRotationY(Math.atan2(b.x-a.x,b.z-a.z)).setPosition(x,0,w);for(const g of t.m)g.setMatrixAt(t.n,m1);t.n++;}}
    for(const t of T77.ty)for(const g of t.m){g.count=t.n;g.visible=t.n>0;if(t.n)g.instanceMatrix.needsUpdate=true;}}
  /* v77 buses and lorries for the rest of the road: the real models, with their own paint, instead of plain boxes. Front towards +x, like the small vehicles */
  function veh77(i){const L=o.oth&&o.oth.b||[];if(!L.length)return null;const S=L[i%L.length];V77[i%L.length]=V77[i%L.length]||(()=>{const K=V64[S.kind],q=(K.truck?lorry64(K,S,false):bus64(K,S))[0],O=q.o,D=add77(add77(new B(),O.body),O.det);add77(D,O.tail);for(const[z,b]of O.doors||[])add77(D,b,-K.W-.06,0,z);const ty=tyre(12),wb=new B(),wh=[];for(const w of O.wh)for(const g of[1,-1]){const n=ty.p.length,x=g*(w.x-(w.dual?.13:0)),wd=w.dual?1.9:1;wh.push([-w.z,x,K.r,wd]);for(let j=0;j<n;j+=3){wb.p.push(ty.p[j]*wd+x,ty.p[j+1]*K.r*2+K.r,ty.p[j+2]*K.r*2+w.z);wb.n.push(ty.n[j],ty.n[j+1],ty.n[j+2]);wb.c.push(ty.c[j],ty.c[j+1],ty.c[j+2]);}}
      const tx=bin(side64(K,S,false)),mS=bin(new MeshStandardMaterial({map:tx,alphaTest:.45,roughness:.4,metalness:.05,envMap:mTrain.envMap})),ge=(b,mt,sh)=>{if(!b||b.empty)return null;const g=bin(b.geo());g.rotateY(-Math.PI/2);return[g,mt,sh];};return{L:K.L,t:!!K.truck,wh,w:ge(wb,mTrain),p:[ge(D,mTrain,1),ge(O.tx,mS,1),ge(O.gls,mGlass),ge(O.glow,mTw),ge(O.lamp,lampF)].filter(Boolean)};})();return V77[i%L.length];}
  function park77(c,f,i,rot=0){const V=veh77(i);if(!V)return;const g=new Group();for(const[q,mt,sh]of[...V.p,V.w]){const m=new Mesh(q,mt);m.castShadow=!!sh;m.receiveShadow=!!sh;g.add(m);}g.position.set(f.x,f.y,f.z);g.rotation.y=-Math.atan2(f.rz,f.rx)+rot;c.g.add(g);}
  /* v77 the wheels of all other traffic: one shape drawn many times, each turned by the distance its vehicle has covered */
  const WH77=RD||o.metro?new InstancedMesh(bin(tyre(12).geo()),mBog,RD?(Q.saver?500:1500):90):null;let wn77=0;if(WH77){WH77.frustumCulled=false;WH77.count=0;sc.add(WH77);trash.push(WH77);}
  function roll77(wh,p,ya,q){if(!wh)return;const c=Math.cos(ya),n=Math.sin(ya);for(const[x,z,r,w]of wh){if(wn77>=WH77.instanceMatrix.count)return;const a=q/r,C=Math.cos(a)*r*2,S=Math.sin(a)*r*2;m1.set(n*w,c*S,-c*C,p.x+c*x+n*z, 0,C,S,p.y+r, c*w,-n*S,n*C,p.z-n*x+c*z, 0,0,0,1);WH77.setMatrixAt(wn77++,m1);}}
  const done77=()=>{WH77.count=wn77;WH77.instanceMatrix.needsUpdate=true;wn77=0;};
  /* everybody else on the road: oncoming on the right, faster ones passing on dual carriageways, and a few ahead of us that never get too close */
  function cars64(rt){const J=jS&&G.jam,stop=G.halt>=0||G.done||v<1.5;over74(rt);for(const c of road){let d,x;if(c.own){if(T81&&T81.hold){c.m.visible=false;c.gap=Math.max(c.gap||0,200);continue;}if(J){c.m.visible=false;c.gap=420;c.back=220;continue;}if(c.own===3)c.back=Math.max(0,(c.back||0)-5*rt);const b=[0,62,128,-70][c.own]+18*Math.sin(tm*.045+c.own*2);if(c.own<3){c.gap=clamp(c.gap+(stop?10:-3)*rt,0,420);d=TL/2+b+c.gap;}else d=-TL/2+b-(c.back||0);x=0;const q=rd(s+d);if(c.gap>300||c.own===3&&nearSt()>.2||q.A.n>1||road.some(o=>!o.own&&o.fw&&o.m.visible&&Math.abs(o.dd-d)<26)||q.A===RT64.kaccha){c.m.visible=false;continue;}}
      else{if(c.cv==null)c.cv=c.v;c.q+=c.cv*rt;d=(((c.q-s)%700)+700)%700-240;if(J&&(d>J.x*M-8&&d<jRa+30||d<8-J.y*M&&d>-jRb-30||!c.fw&&s+d>J.a*M-40&&s+d<J.b*M+jRa))c.hid=1;else if(Math.abs(d)>200)c.hid=0;if(c.hid){c.m.visible=false;continue;}const q=rd(s+d),n=q.A.n,tl=/auto|scoot/.test(c.ty)&&!/city|state|pukka|single|semi|nh2|kaccha/.test(q.ty);if(tl||c.fw&&(n<2||q.t>.2)||!c.fw&&c.j>=n){c.m.visible=false;continue;}if(!c.m.visible&&tm>1&&Math.abs(d)<70)continue;if(c.k==null||c.k>=n)c.k=c.fw?c.ty==='truck'&&Math.abs(d)>45?0:1+c.j%(n-1):c.j;x=c.fw?q.L+q.w*(c.k+.5):q.OL+q.w*(n-1-c.k+.5);if(c.xo==null||Math.abs(c.xo-x)>9){c.xo=x;c.lv=0;}else{/* v77: steer over: the sideways speed builds up and dies away, and never without rolling forward */const sp=Math.abs(c.cv||0),e=x-c.xo,w=clamp(Math.sign(e)*Math.sqrt(1.1*Math.abs(e)),-Math.min(1.9,sp*.13),Math.min(1.9,sp*.13));c.lv=(c.lv||0)+clamp(w-(c.lv||0),-1.1*rt,1.1*rt);if(Math.abs(e)<.03&&Math.abs(c.lv)<.1){c.xo=x;c.lv=0;}else c.xo+=c.lv*rt;}x=c.xo;c.dd=d;c.n=n;c.lw=q.w;c.lL=c.fw?q.L:q.OL;}
      const p=wp(s+d,x,0),a=wp(s+d+4,x,0);if(K78&&tz78(s+d,c.len||6)){const h=(c.len||4)*.3,e=wp(s+d-h,x,0);a.copy(wp(s+d+h,x,0));p.addVectors(a,e).multiplyScalar(.5);}c.m.visible=true;c.m.position.copy(p);const edge=!c.own&&(d>435||d<-225);c.m.scale.setScalar(edge?1e-4:1);/* v78: traffic joins and leaves out there, 435 m off: not drawn until it has found its place */{const sp=Math.max(3,Math.abs(c.cv||0)),k=c.own?0:Math.atan2(c.lv||0,sp);c.m.rotation.y=Math.atan2(-(a.z-p.z),a.x-p.x)+(c.fw?0:Math.PI)+(c.fw?-k:k);if(!edge)roll77(c.wh,p,c.m.rotation.y,(c.fw?1:-1)*((s+d)%1e4));}}}
  /* v74: no driving through each other. A car that catches up with a slower one changes lane when the next lane is clear, otherwise it slows down behind it.
     Our own bus does the same: it pulls out to pass a slow lorry and moves back when the lane is clear. */
  let ls77=0;
  function over74(rt){if(Math.abs(s-ls77)>12)for(const c of road)c.q+=s-ls77;ls77=s;/* the ride opened or jumped: the traffic round us comes along, so nobody is ever standing where we land */const lx=LN(s),BX=OVX+lx,out=!T81&&lx<-.3&&(G.halt<0||G.left<3)&&LNS.some(w=>s>w[2]-12&&s<w[3]),UW=RD.K.W*2,lat=(a,b)=>Math.min((a+b)/2+.45,rd(s).w-.1),tq=c=>K78&&tz78(s+c.dd,6),usT=K78&&tz78(s,TL/2+4),near2=(a,b)=>Math.abs(a.xo-b.xo)<lat(a.wd,b.wd)||tq(a)&&tq(b),at0=(c,x)=>Math.abs(c.xo-x)<lat(c.wd,UW),usAt=c=>at0(c,BX)||usT&&tq(c)||out&&c.dd<-26&&at0(c,0);/* lat: real widths plus elbow room *//* in a yard we are not in anybody's way; pulling out again, those behind let us in */const rk=K78&&G.red?K78.find(k=>k.s>s-10&&k.s-s<k.z+TL/2+45):null,W=road.filter(c=>!c.own&&c.m.visible&&c.dd!=null&&c.xo!=null);
    for(const c of W){if(c.hu)c.hu=Math.max(0,c.hu-rt);const dir=Math.sign(c.v)||1,sp=Math.min(K78?lim78(s+c.dd):99,c.hu?Math.max(Math.abs(c.v),v+.8):Math.abs(c.v)),len=c.len,safe=len/2+7+sp*.9;let ob=null,og=1e9;
      for(const o of W)if(o!==c&&o.fw===c.fw&&(near2(o,c)||K78&&tz78(s+c.dd,45)&&tz78(s+o.dd,45))){const g=(o.dd-c.dd)*dir-o.len/2;if(g>-len/2&&g<og){og=g;ob=o;}}if(ob&&c.hu&&og<30)ob.hu=1.2;
      if(c.fw&&dir>0&&usAt(c)){const g=-c.dd-TL/2;if(g>-len/2&&g<og){og=g;ob={cv:v,us:1};}}if(T81&&T81.hold&&P81&&P81.z){const g=dir>0?P81.z[0]-c.dd-len/2:c.dd-P81.z[1]-len/2;if(g>-3&&g<og){og=Math.max(0,g);ob={cv:0};c.hu=0;}}if(rk&&!c.hu){const g=(rk.s-dir*(rk.z-1)-s-c.dd)*dir;if(g>0&&g<og){og=g;ob={cv:0};}}/* they stop at the red light too */
      const ov=ob?Math.abs(ob.cv):sp;
      if(ob&&og<safe*1.8&&ov<sp-.4&&c.n>1&&!c.chg&&!(K78&&tz78(s+c.dd,50))){const xk=k=>c.fw?c.lL+c.lw*(k+.5):c.lL+c.lw*(c.n-1-k+.5);for(const k of[c.k+1,c.k-1]){if(k<0||k>=c.n)continue;const X=xk(k);let ok=!W.some(o=>o!==c&&o.fw===c.fw&&(Math.abs(o.xo-X)<lat(o.wd,c.wd)||o.k===k)&&(o.dd-c.dd)*dir>-(len+o.len)/2-8-Math.max(0,Math.abs(o.cv)-Math.abs(c.cv))*3&&(o.dd-c.dd)*dir<safe+10);if(ok&&c.fw&&(Math.abs(X-BX)<3.1||Math.abs(X-OVT)<3.1)&&Math.abs(c.dd)<TL/2+len+14)ok=false;if(ok){c.k=k;c.chg=3;break;}}}
      if(c.chg)c.chg=Math.max(0,c.chg-rt);
      {const w=Math.min(ob?Math.sqrt(ov*ov+7*Math.max(0,og-len/2-2)):1e3,ob&&og<safe?Math.max(0,Math.min(sp,ov*(og<safe*.45?.7:.97))):sp),a=Math.abs(c.cv||0);/* v83: never faster than it can still brake from */c.cv=dir*(a+clamp(w-a,-(og<8?9:4.5)*rt,2.5*rt));}}
    /* our bus */
    const q=rd(s),n=q.A.n;if(n<2||nearSt()>.05||K78&&K78.some(k=>k.s-s<150+k.z&&k.s-s>-k.z-TL))OVT=0;else{const slow=W.find(c=>c.fw&&usAt(c)&&c.dd>TL/2&&c.dd<TL/2+75&&c.v<v-1);const free=x=>!W.some(c=>c.fw&&at0(c,x)&&Math.abs(c.dd)<TL/2+c.len/2+8+(c.dd<0?Math.max(0,Math.abs(c.cv)-v)*3:0));
      const ahead=(x,r)=>W.find(c=>c.fw&&at0(c,x)&&c.dd>0&&c.dd-c.len/2-TL/2<r&&Math.abs(c.cv)<v+.5),slot=x=>W.every(c=>{if(!c.fw||!at0(c,x)||c.dd<=0)return true;const g=c.dd-c.len/2-TL/2;return g-Math.max(0,v-Math.abs(c.cv))*7>6;});
      if(slow&&OVT===0&&free(q.w)&&slot(q.w))OVT=q.w;else if(OVT&&(!W.some(c=>c.fw&&Math.abs(c.xo)<2.4&&c.dd>-TL/2-14&&c.dd<TL/2+30)||ahead(OVX,30))&&free(0))OVT=0;}
    /* still something just ahead of us in our lane (can't go back yet): it gets out of the way, moving over or speeding up */
    for(const c of W)if(c.fw&&usAt(c)&&c.dd>0&&c.dd-c.len/2-TL/2<(Math.abs(c.xo-OVT)<2.4?Math.max(22,Math.max(0,v-c.cv)**2/5+12):Math.max(0,v-c.cv)*2.6+3)){if(c.n>1&&!c.chg&&c.k>0&&OVX>1.5){const k=c.k-1,X=c.lL+c.lw*(k+.5);if(Math.abs(X-OVT)>2.4&&!W.some(o=>o!==c&&o.fw&&Math.abs(o.xo-X)<2.4&&Math.abs(o.dd-c.dd)<14)){c.k=k;c.chg=3;continue;}}c.hu=1.2;}
    /* pulling out of a yard: whoever is already level with us goes on ahead before we reach the lane */
    if(out)for(const c of W)if(c.fw&&c.dd>=-26&&c.dd<TL&&at0(c,0))c.hu=1;
    /* nobody ever stands inside anybody else: whoever is too close in the same lane is eased away, working outwards from our bus (or from the first of the oncoming ones) */
    for(const w of[1,-1,0]){const L=W.filter(c=>w?c.fw&&(c.dd>=0?1:-1)===w:!c.fw).sort((a,b)=>w<0?b.dd-a.dd:a.dd-b.dd),D=w||1;L.forEach((c,i)=>{const h=c.len/2;let m=0;if(w&&usAt(c))m=TL/2+h+3.5-D*c.dd;for(let j=0;j<i;j++){const e=L[j];if(near2(e,c))m=Math.max(m,e.len/2+h+3-D*(c.dd-e.dd));}if(m>0){const k=D*(Math.abs(c.dd)>160?m:Math.min(m,16*rt));c.q+=k;c.dd+=k;}});}
    {const e=OVT-OVX,m=Math.min(1.5,v*.11),w=clamp(Math.sign(e)*Math.sqrt(.8*Math.abs(e)),-m,m);OVV+=clamp(w-OVV,-.8*rt,.8*rt);if(Math.abs(e)<.02&&Math.abs(OVV)<.08){OVX=OVT;OVV=0;}else OVX+=OVV*rt;OVS=OVV/Math.max(4,v);}}
  /* slow traffic: while the ride is held up (G.jam, the same queue the 2D view draws) every lane on both sides is packed. a..b is the stretch in km, x the gap still open ahead of us, y the gap behind */
  const JV=[],jRa=Q.saver?95:190,jRb=Q.saver?45:85,JC=Q.saver?14:28;let jS=null,jId=null,jO=0,jQ=0;
  if(RD){const mv=new MeshLambertMaterial({vertexColors:true});trash.push(mv);['car','auto','scoot','bus','car','van','truck','jeep','car','auto','scoot','truck','bus','car','van','scoot','car','bus','jeep','truck'].forEach((ty,k)=>{let j=0;const ri=ty==='bus'||ty==='truck'?vi77(ty,k):-1,rv=ri>=0?veh77(ri):null,b=new B(),h=new B(),f=rv?[rv.L/2-.05,.9,.75]:motor64(b,{...ID},()=>++j<4?(k*.381+j*.13+.07)%1:hash(k*29+5,j),ty);for(const z of f[1]?[f[1],-f[1]]:[0])h.box(ID,f[0],f[0]+.03,f[2],f[2]+.14,z-.12,z+.12,[1,1,1]);
      const g=rv?rv.p[0][0]:bin(b.geo());g.computeBoundingBox();const mk=(q,mt)=>{const m=new InstancedMesh(q,mt,JC);m.frustumCulled=false;m.visible=false;sc.add(m);trash.push(m);return m;},m=mk(g,rv?mTrain:mv),xt=rv?rv.p.slice(1).map(([q,mt])=>mk(q,mt)):[];m.castShadow=!Q.saver;JV.push({ty,m,xt,wh:rv?rv.wh:b.wh,l:mk(bin(h.geo()),lampF),a:g.boundingBox.min.x,e:g.boundingBox.max.x});});}
  function fill64(id){jId=id;jS=[];jO=jQ=0;let hs=0;const fast=/acx|nh8/.test(rd(s).ty),n=JV.map(()=>0),P=jRa+jRb,R=()=>hash(id*7+13,++hs);
    for(let k=0;k<(Q.saver?4:8);k++){const fw=k%2===0,j=k>>1,own=fw&&j===0;for(const part of own?[1,-1]:[0]){let p=own?TL/2+3.2:0;const end=own?(part>0?jRa:jRb):P;for(let i=0;i<60;i++){let v=-1;for(let t=0;t<12;t++){const c=R()*JV.length|0,V=JV[c];if(n[c]>=(/bus|truck/.test(V.ty)?JC*.3:JC)||fast&&/auto|scoot/.test(V.ty)||own&&part<0&&i===0&&/bus|truck/.test(V.ty))continue;v=c;break;}if(v<0)break;const V=JV[v],L=V.e-V.a;if(p+L>end)break;
          n[v]++;jS.push({v,fw,j,own:own?part:0,p:p+L/2,sh:(R()-.5)*.35,c:(V.a+V.e)/2});p+=L+1.3+R()*1.9;}}}}
  function jam64(rt){const J=G.jam,on=!!J&&G.halt<0&&!G.done;if(!on){if(jS){jS=null;jId=null;for(const V of JV)for(const x of[V.m,V.l,...V.xt])x.visible=false;}return;}
    if(jId!==J.id)fill64(J.id);const x0=J.x*M,y0=J.y*M,A=J.a*M,E=J.b*M,P=jRa+jRb,n=JV.map(()=>0);jO+=Math.sin(tm*.17)*1.1*rt;jQ+=(v+2.2+Math.sin(tm*.4))*rt;
    for(const c of jS){let d;if(c.own)d=c.own*(c.p+.45*(1+Math.sin(tm*.5-c.p*.09)))+(c.own>0?x0:-y0);
      else if(c.fw){const p=(((c.p+jO*(c.j&1?1:-1))%P)+P)%P-jRb;d=p>=0?p+x0:p-y0;}
      else{d=(((c.p-jQ)%P)+P)%P-jRb;if(s+d<A-25||s+d>E+jRa*.8)continue;}
      if(d>jRa+25||d<-jRb-25)continue;const q=rd(s+d);if(c.j>=q.A.n||q.t>.5||inZ(s+d,4))continue;
      const x=(c.own?0:c.fw?q.L+q.w*(c.j+.5):q.OL+q.w*(q.A.n-1-c.j+.5))+c.sh,f=c.fw?1:-1,p=wp(s+d,x,0),a=wp(s+d+4,x,0),V=JV[c.v],i=n[c.v]++,ya=Math.atan2(-(a.z-p.z),a.x-p.x)+(c.fw?0:Math.PI);
      m1.makeRotationY(ya).setPosition(p.x-Math.cos(ya)*c.c,p.y,p.z+Math.sin(ya)*c.c);V.m.setMatrixAt(i,m1);V.l.setMatrixAt(i,m1);for(const x of V.xt)x.setMatrixAt(i,m1);{const e=m1.elements;roll77(V.wh,{x:e[12],y:e[13],z:e[14]},ya,f*((s+d)%1e4));}}
    JV.forEach((V,i)=>{V.m.count=V.l.count=n[i];V.m.visible=V.l.visible=n[i]>0;V.m.instanceMatrix.needsUpdate=V.l.instanceMatrix.needsUpdate=true;for(const x of V.xt){x.count=n[i];x.visible=n[i]>0;x.instanceMatrix.needsUpdate=true;}});}
  /* a traffic light stands ahead of us while the app holds the ride at a red signal */
  const sig=new Group();let sgS=null,sgR=false;const sgM=['#ff3b30','#2ee36a'].map(c=>bin(new MeshBasicMaterial({color:c})));if(RD){const b=new B(),k=col('#39414b');for(const x of[-2.9]){b.box(ID,x-.07,x+.07,-.3,5.6,-.07,.07,k);b.box(ID,x,.9,5.4,5.52,-.05,.05,k);}for(const[x,y]of[[-2.9,3.1],[.6,5]]){b.box(ID,x-.2,x+.2,y-.5,y+.55,-.14,.1,col('#15181c'));}sig.add(new Mesh(bin(b.geo()),mLand));for(const[i,y]of[[0,.28],[1,-.28]])for(const[x,y0]of[[-2.9,3.1],[.6,5]]){const l=new B();cylY(l,0,0,0,.03,.13,14,[1,1,1],[1,1,1]);const ge=bin(l.geo());ge.rotateX(Math.PI/2);const m=new Mesh(ge,sgM[i]);m.position.set(x,y0+y,.11);m.userData.i=i;sig.add(m);}sig.visible=false;sc.add(sig);}
  function signal(){lamp78();const r=!!G.red;if(r&&!sgR){sgS=along(s,TL/2+clamp(v*1.9,5,34));if(K78&&K78.some(k=>k.s-s<k.z+TL/2+48&&k.s>s-k.z-20))sgS=null;}sgR=r;sig.visible=sgS!=null&&sgS>s-120;if(!sig.visible)return;const p=wp(sgS,0,0),a=wp(sgS+2,0,0);sig.position.copy(p);sig.rotation.y=Math.atan2(p.x-a.x,p.z-a.z);sgM[0].color.set(r?'#ff3b30':'#3a1210');sgM[1].color.set(r?'#0d3318':'#2ee36a');}
  function traffic(rt){for(const c of road){c.q+=c.v*rt;const d=(((c.q-s)%640)+640)%640-260,p=wp(s+d,c.x,-.8-EV),a=wp(s+d+4,c.x,0);c.m.position.copy(p);c.m.rotation.y=Math.atan2(-(a.z-p.z),a.x-p.x)+(c.v<0?Math.PI:0);roll77(c.wh,p,c.m.rotation.y,(c.v<0?-1:1)*((s+d)%1e4));}done77();}
  const beam=new Mesh(bin(new PlaneGeometry(RD?4.5:9,RD?4.5:9)),bin(new MeshBasicMaterial({map:gtx,color:'#fff1cf',transparent:true,opacity:0,blending:AdditiveBlending,depthWrite:false})));sc.add(beam);

  /* ---- cameras: 0 chase, 1 front, 2 side, 3 aerial, 4 orbit ---- */
  let s=0,v=0,doors=0,mode=0,bl=1,from=null,dn='auto',dl=null,gw=0,last=0,raf=0,dead=false,hudT=0,tm=0,W=0,Hh=0,dp=0,first=true,shM=-1,sPrev=0,idle=0,pH0=0,lift=0;
  const DEF=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1}];DEF.push({yaw:0,pit:0,d:0});if(!RD)DEF[3].d=Math.max(170,TL*.5);if(RD){DEF[0].d=TL*1.15+6;DEF[3].d=95;DEF[4].d=TL*1.1+5;}for(const i of[1,8])DEF[i].d=1;const orb=DEF.map(q=>({...q})),eye=DEF.map(q=>({...q})),held=DEF.map(()=>0);let sh83=null,f83=0;
  /* v83: orb is where the user wants the camera, eye glides there. held: the user has set this view, so nothing turns it until its button is pressed again */
  const wp=(q,x,y)=>{if(K78){pth(s);const X=pX,Z=pZ;pth(q);return new Vector3(pX-X+x*pC,y,pZ-Z+x*pS);}const d=Cd(q),n=Math.hypot(1,d);return new Vector3(Cx(q)-Cx(s)+x/n,y,-(q-s)+x*d/n);},wl=(q,x,y)=>wp(q,x+LN(q)+(RD?OVX+OVS*clamp(q-s,-TL*.6,TL*.6):0),y);
  const nearSt=()=>{let q=1e9;for(const t of stS)if(!RD||stK(t)!=='toll')q=Math.min(q,Math.abs(t.s-s));return RD?1-smooth(45,130,q):1-smooth(120,340,q);}; // 1 at a station, 0 away from one
  /* how deep route point q is inside a tunnel: 0 outside, 1 well inside */
  const nearStQ=q=>{let d=1e9;for(const t of stS)if(!RD||stK(t)==='bus')d=Math.min(d,Math.abs(t.s-q));return d<PLH-4?1:0;};
  const deep=q=>{const t=tunAt(q,12);return t?smooth(-12,6,Math.min(q-t[0],t[1]-q)):0;};
  /* the camera is drawn in over some three seconds of travel before a portal, not at the portal itself */
  const deep83=q=>{const a=v*2.6;let k=0;for(const t of tn){const d=Math.min(q-t[0],t[1]-q);if(d>-12-a)k=Math.max(k,smooth(-12-a,2,d));}return k;};
  let cut=0; // the aerial and orbit views follow the train into the bore once all of it is inside, and go back out just before it leaves
  /* the turning cameras pass over the train, not through it: beside it when the bore leaves no room above */
  const RT=RD?RD.K.H+.3:HI?6.45:4.35;
  /* window seat: our coach is hidden and this piece of its inside shown in its place. sd: which side of the coach we sit on */
  const wc0=RD||RK&&RK.goods?cars[0]:cars[Math.min(2,cars.length-1)];let wc=wc0,FOC=-1,sit77=null;const rx77=new Matrix4();const WX=RD?RD.K.W:RK&&RK.goods?1.5:1.6,WY=RD?(RD.K.truck?RD.K.ey:(RD.K.wy[0]+RD.K.wy[1])/2+.1):FY+1.28,WZ=RD?RD.K.truck?-wc.off*0-(RD.K.tr?6.1:TL)/2+1.15:-TL*.12:RK&&RK.goods?-5:2.2;let sd=0,wdt70=0;
  const mCab=new MeshBasicMaterial({vertexColors:true,side:2,fog:false}),mPane=new MeshBasicMaterial({vertexColors:true,side:2,transparent:true,opacity:.1,blending:AdditiveBlending,depthWrite:false,fog:false}),mDrop=mPane.clone(),seat=new Group(),drops=[];trash.push(mCab,mPane,mDrop);let dropH=1;
  {const bars=RD?RD.K.bars:RK&&!RK.goods&&RK.cars.some(c=>/sl|gs|mail|icf/i.test(c.id||'')),ck=RD?RD.truck?'cab':bars?'bus':/city/.test(RD.kind)?'cbus':'coach':RK?RK.goods?'cab':bars?'slp':'ac':o.unit?o.unit.kind==='metro'?'metro':'emu':'vb',K=cab70(ck,WX,WY,RD&&!RD.K.truck?RD.K.wy:null),gb=bin(K.b.geo()),gg=K.g.empty?null:bin(K.g.geo()),gd=K.d.empty?null:bin(K.d.geo());dropH=K.H;
    for(const k of[1,-1]){const u=new Group();u.add(new Mesh(gb,mCab));if(gg){u.add(new Mesh(gg,mPane));const w=new Mesh(gd,mDrop);drops.push(w);u.add(w);}u.scale.x=k;seat.add(u);}seat.visible=false;sc.add(seat);
    /* v77: passengers on the real seats of this coach. Shirt, skin, legs, face and hair are separate instanced parts, so each person gets their own colours */
    const ST=K.ST,N=ST.length;if(N){const mk7=f=>{const q=new B();bake77(f)(q);const m=new InstancedMesh(bin(q.geo()),mCab,N);m.frustumCulled=false;seat.add(m);trash.push(m);return m;},top=mk7(SIT77.top),arm=mk7(SIT77.arm),leg=mk7(SIT77.leg),head=mk7(SIT77.head),hM=mk7(SIT77.hair),hF=mk7(SIT77.long),M=new Matrix4(),X=new Matrix4(),Z=new Matrix4().makeScale(0,0,0),kc=new Color();let was='';
      sit77=()=>{const ci=cars.indexOf(wc),key=ci+'/'+sd,nw=key!==was,sg=sd<0?-1:1;was=key;for(let i=0;i<N;i++){const h=j=>hash(i*17+ci*131+3,j),q=ST[i],gone=h(1)<.2,fem=h(2)<.42,sz=.94+h(3)*.1-(fem?.04:0);
          if(gone){if(nw)for(const m of[top,arm,leg,head,hM,hF])m.setMatrixAt(i,Z);continue;}
          M.makeRotationY(sg*q[3]+(h(4)-.5)*.12).setPosition(sg*q[0],q[1],q[2]);M.scale(new Vector3(sz*(fem?.93:1),sz,sz));
          if(nw){for(const m of[top,arm,leg])m.setMatrixAt(i,M);const C=(m,c,f=1)=>m.setColorAt(i,kc.setRGB(c[0]*f,c[1]*f,c[2]*f)),sk=col(SKIN[h(5)*SKIN.length|0]),kf=1.12+h(6)*.42,sh=col(SHIRT[h(7)*SHIRT.length|0]),old=h(8)<.16;C(top,sh);C(arm,sk,kf);C(head,sk,kf);C(leg,fem?sh:col(['#2b3240','#4a4540','#4a5568','#6b6250'][h(9)*4|0]),fem?.72:1);C(hM,col(old?'#8d8a86':'#1d1816'));C(hF,col(old?'#77736f':'#1a1412'));}
          const t=Q.reduced?0:tm,look=(h(10)-.5)*.7+Math.sin(t*(.13+h(11)*.12)+i*2)*.22,nod=.05+h(12)*.14+Math.sin(t*(.5+h(13)*.4)+i)*.018;X.makeRotationY(look).multiply(rx77.makeRotationX(-nod)).setPosition(0,.655,.024);M.multiply(X);head.setMatrixAt(i,M);(fem?hF:hM).setMatrixAt(i,M);if(nw)(fem?hM:hF).setMatrixAt(i,Z);}
        for(const m of[head,hM,hF])m.instanceMatrix.needsUpdate=true;if(nw)for(const m of[top,arm,leg,head,hM,hF]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;}};}}
  /* lineside: where the camera stands waiting for us; a new place once we have gone by */
  let pq=null;function standAt(nose,T=TL){if(pq===null||nose-pq>T+30+v*1.2||pq-nose>320)pq=nose+clamp(v*4.5,12,150);return pq;}
  /* a point on the engine that is going round (d metres along, x across) */
  const wq81=(d,x,y)=>wl(along(s,d),x+x81(d),y);
  function pose(m){if(T81&&T81.bus&&m!==5&&m!==6&&T81.D>0){const r=poseA(m),w=smooth(0,34,T81.D),c=T81.p,p0=T81.p0;if(m===1||m===7||m===8||m===2){const a=T81.r-T81.r0,C=Math.cos(a),S=Math.sin(a);for(const p of[r.p,r.t]){const x=p.x-p0.x,z=p.z-p0.z;p.x=c.x+x*C+z*S;p.z=c.z-x*S+z*C;}return r;}const d=TL+17,h=T81.r0*-1+2.5+Math.PI;if(m===3||held[m]){/* a view the user set goes along with the bus */r.p.add(c).sub(p0);r.t.add(c).sub(p0);return r;}/* seen from a little above and ahead while it turns */r.t.lerp(new Vector3(c.x,1.4,c.z),w);r.p.lerp(new Vector3(c.x+Math.sin(h)*d*.86,d*(P81&&P81.yd?.68:.5),c.z-Math.cos(h)*d*.86),w);return r;}return poseA(m);}
  function poseA(m){const r=pose2(m);if(!EV&&(m===0||m===4)){const p=r.p,q=sq(p),x=lat78(p,wl(q,0,0),q),k=RD?smooth(6.5,9.5,Math.abs(x)):tunAt(q,0)?x>-3.3&&x+LN(q)<8&&p.y<8.6?0:1:x<0?smooth(3.6,9.5,-x):smooth(8.2,11,x);const k83=k*(1-deep83(q));if(k83&&lT.length+tn.length)p.y=Math.max(p.y,lerp(p.y,H83(q,K78?x+OVX:p.x+Cx(s)-Cx(q))+1.6,k83));}if(m===0||m===4){const p=r.p,q=sq(p),x=lat78(p,wl(q,0,0),q),k=(1-smooth(1.5,2.6,Math.abs(x)))*(1-smooth(TL/2+.5,TL/2+4,Math.abs(q-s)));if(k>0&&p.y<RT+.9){if(deep(q)>.5)p.x+=(x<0?-1:1)*Math.max(0,2.4-Math.abs(x))*k;else p.y=lerp(p.y,RT+.9,k);}}return r;}
  function pose2(m){const r0=pose1(m===3&&cut?0:m),q=sq(r0.p),k=m===1||m===5||m===7||m===8||m===3&&!cut?0:deep83(q);if(EV&&(m===0||m===4&&eye[4].d<60)){const t=stS.reduce((u,x)=>Math.min(u,Math.abs(x.s-q)),1e9),w=1-smooth(PLH+16,PLH+50+v*3,t),o=wl(q,0,0);if(w){r0.p.x=lerp(r0.p.x,o.x+clamp(r0.p.x-o.x,-7.6,12.2),w);r0.p.y=lerp(r0.p.y,clamp(r0.p.y,2,4.3),w);}}/* inside a metro station, not behind its walls */if(!EV&&!RD&&(m===0||m===4)){let t=null,dd=1e9;for(const x of stS.concat(psS)){const d=Math.abs(x.s-q);if(d<dd){dd=d;t=x;}}const w=t&&t.tp!=='small'?(1-smooth((t.ph||PLH)+12,(t.ph||PLH)+45+v*3,dd))*(T81&&T81.eng?1-x81(T81.q)/4.7:1):0;/* above the platforms while the engine runs round */if(w>0){const o=wl(q,0,0),dx=r0.p.x-o.x;if(Math.abs(dx)>1.7)r0.p.y=lerp(r0.p.y,Math.min(r0.p.y,4.1),w);const mx=t.p3?2.35:5.6;if(dx>mx)r0.p.x=lerp(r0.p.x,o.x+mx,w);}}if(!k)return r0;const p=r0.p,o=wl(q,0,0),x=p.x-o.x;
    if(RD&&m!==2){const r=rd(q),R2=r.OL-r.OR>2?r.OR+.2:r.XR-.2;p.x=lerp(p.x,o.x+clamp(x,r.XL+.2,R2),k);p.y=lerp(p.y,clamp(p.y,.9,4.4),k);return r0;}
    if(m===2){const a=wl(q-6,-2.55,2.7),t=wl(q+30,-1.7,2.2);p.lerp(a,k);r0.t.lerp(t,k);r0.f=lerp(r0.f,62,k);return r0;}
    p.x=lerp(p.x,o.x+clamp(x,-2.5,6.8),k);p.y=lerp(p.y,clamp(p.y,.9,5.6),k);return r0;}
  /* the ground under the camera, easy to climb: it starts to rise well before a bank, so the view does not hop */
  function H83(q,x,up){const T=q=>!up&&tunAt(q,0)?-9:H(q,x);let h=T(q);if(K78||v<4)return h;const g=2.2/v;for(let i=1;i<7;i++){const d=i*v*.45;h=Math.max(h,T(q+d)-g*d,T(q-d)-g*d);}return h;}
  const lean83=m=>FOC>=0&&!!cars[FOC]&&(m===1&&cars[FOC]!==cars[0]||m===8&&cars[FOC]!==tailC());
  function pose1(m){const nose=along(s,TL/2),port=W<Hh,k0=nearSt(),F=FOC>=0&&cars[FOC]||null,fq=F?along(s,F.off):0;let O=eye[m];
    if(lean83(m)){const g=(m===1?1:-1)*(T81&&T81.L?-1:1),x=EV?-1.95:-2.2,hl=F.h?LL/2:(US?UL:RK?KL:CL)/2,a=wl(fq+g*(hl-1.6),x,3),b=wl(fq+g*70,x*.7,2.5-O.pit*40),h=Math.atan2(b.x-a.x,a.z-b.z)+O.yaw;return{p:a,t:new Vector3(a.x+Math.sin(h)*70,b.y,a.z-Math.cos(h)*70),f:port?74:60};} // leaning out at the door of the chosen coach
    /* at stations the chase camera swings round to the front, clear of the canopies, unless the user has turned it */
    if(m===0&&k0>0&&!held[0]&&!F)O={yaw:lerp(O.yaw,RD?2.72:2.86,k0),pit:lerp(O.pit,RD?.13:.05,k0),d:lerp(O.d,RD?TL*1.1+6:27,k0)};if(m===0)sh83=O;
    if(m===5){const g=wc.g,a=g.rotation.y,c=Math.cos(a),n=Math.sin(a),L=(x,y,z)=>new Vector3(g.position.x+c*x+n*z,y,g.position.z-n*x+c*z),h=(port?.2:.38)+O.yaw*sd*-1,ex=sd*(WX-Math.min(port?.68:.95,WX-.3));return{p:L(ex,WY,WZ+.12),t:L(ex+sd*Math.cos(h)*20,WY-1.1-O.pit*26,WZ+.12-Math.sin(h)*20),f:port?74:60};}
    if(m===6){const q=F?standAt(fq+12,24):standAt(nose),st=nearStQ(q),x=RD?st>.5?-2.75:rd(q).XL-2.4:EV?-6:st>.5?-3.6:-6.4,a=wl(q,x,0);a.y=RD?st>.5?1.75:Math.max(1.5,H(q,x)+1.6):EV?2.6:st>.5?2.6:Math.max(1.5,H(q,x)+1.7);const g=nose-q,u=F?fq:lerp(nose,nose-TL,smooth(-30,TL+30,g)),t=wl(u+O.yaw*-Math.max(8,Math.abs(u-q)),0,(RD?1.3:1.9)-O.pit*14),d=Math.hypot(u-q,6);return{p:a,t,f:clamp(2*Math.atan((RD?5:7)*O.d/d)*57.3,F?20:30*Math.min(1,O.d),port?80:66)};}
    if(m===7){if(RD){const K=RD.K;return{p:wl(s-TL*.1,-K.W-1.25,.62),t:wl(nose-K.ax[0]+6+O.yaw*-9,-K.W+.5,.62-O.pit*9),f:port?74:60};}const u=s+wc.off-(RK&&!RK.goods||US?11:8);return{p:wl(u,2.75,.72),t:wl(u+9+O.yaw*9,1.15,.55-O.pit*9),f:port?72:56};}
    if(m===8){const q=along(s,T81&&T81.eng?Math.min(-TL/2,T81.q-T81.hl):-TL/2),a=wl(q+(RD?.45:.2),RD&&!RD.K.tr?-.2:0,RD?Math.max(1.3,RD.K.ey):3.05),b=wl(q-70,0,(RD?RD.K.ey-2.4:2.2)-O.pit*40),h=(K78?hav(q,-16,4)+Math.PI:Math.atan2(b.x-a.x,a.z-b.z))+O.yaw;return{p:a,t:new Vector3(a.x+Math.sin(h)*70,b.y,a.z-Math.cos(h)*70),f:port?74:60};}
    if(RD&&m===1){const a=wl(nose-.45,.36,RD.K.ey),b=wl(nose+70,0,RD.K.ey-2.4-O.pit*40),h=(K78?hav(nose,-6,14):Math.atan2(b.x-a.x,a.z-b.z))+O.yaw;return{p:a,t:new Vector3(a.x+Math.sin(h)*70,b.y,a.z-Math.cos(h)*70),f:port?74:60};}
    if(RD&&m===2){const D=Math.max(2.5,(TL*.55+4.5)*O.d),y=lerp(1.2,2.3,clamp(O.d)),A=wl(s,-D,y),T=wl(s+O.yaw*40,0,1.55-O.pit*14),A1=wl(nose+3.4,-3.05,1.85),T1=wl(nose-5.5+O.yaw*12,-1.5,1.5-O.pit*8);return{p:A.lerp(A1,k0),t:T.lerp(T1,k0),f:lerp(port?72:56,port?76:64,k0)};}
    if(m===1&&T81&&!T81.bus){const g=T81.L?-1:1,e=T81.eng?T81.q:g*(TL/2-T81.hl),a=wq81(e+g*(T81.hl-.2),0,3.05),b0=wq81(e-g*T81.hl,0,3.05),h=Math.atan2(a.x-b0.x,b0.z-a.z)+O.yaw;return{p:a,t:new Vector3(a.x+Math.sin(h)*70,-.85+2.2-O.pit*40,a.z-Math.cos(h)*70),f:port?72:58};}
    if(m===1){const a=wl(nose-.2,0,3.05),b=wl(nose+70,0,2.2-O.pit*40),h=Math.atan2(b.x-a.x,a.z-b.z)+O.yaw;return{p:a,t:new Vector3(a.x+Math.sin(h)*70,b.y,a.z-Math.cos(h)*70),f:port?72:58};}
    if(m===2&&F){const k=1-k0,n=clamp(O.d);return{p:wl(fq,-Math.max(3.4,lerp(6.3,port?22:16,k)*O.d),lerp(1.5,lerp(2.75,3.3,k),n)),t:wl(fq+O.yaw*40,0,lerp(1.2,1.9,n)-O.pit*14),f:port?lerp(74,66,k):lerp(66,52,k)};}
    if(m===2){const k=1-k0,n=clamp(O.d),c=s+lerp(US?TL/2-UL-HG-3.4:RK?TL/2-LE-KG-KL-KG-(RK.goods?2.9:1.12*UH)-1.5:TL/2-53,lerp(US?TL/2-UL*1.5-HG-(US.me?2:0):RK?TL/2-LE-KG*1.5-KL-1:TL/2-2*CL-1.5*CG-1,TL*(port?.36:.28),k),smooth(.25,.9,O.d)); // at a station: two doors side by side; close up: a bogie
      return{p:wl(c+lerp(2,lerp(-2.5,4,k),n),-Math.max(3.4,lerp(6.3,17,k)*O.d),lerp(1.5,lerp(2.75,3.3,k),n)),t:wl(c+lerp(2,lerp(1.2,port?1:8,k),n)+O.yaw*40,0,lerp(1.2,1.9,n)-O.pit*14),f:port?lerp(74,66,k):lerp(66,52,k)};}
    const t81=T81&&!T81.bus&&FOC<0&&(m===0||m===4);if(t81&&T81.eng){const k=x81(T81.q)/4.7;if(k>0)O={...O,yaw:lerp(O.yaw,m===0&&nearSt()>.5?3.1:O.yaw,k),pit:O.pit+(Math.max(O.pit,.36)-O.pit)*k,d:O.d*(1+.25*k)};}const inn=m===4&&deep83(F?fq:nose-10);if(inn>.01)O={...O,d:lerp(O.d,Math.min(O.d,26),inn)};if(K78&&m===3&&!held[3]){let k=rd(s).ty==='city'&&Math.abs(O.pit-DEF[3].pit)<.02?.8*(1-rd(s).t):0;for(const c of K78)if(c.t)k=Math.max(k,1-smooth(35,110,Math.abs(s-c.s)));if(k>0)O={...O,pit:lerp(O.pit,Math.max(O.pit,1.22),k)};}/* from above the corner houses, so they never hide the bus */const tg=F&&(m===0||m===3||m===4)?(T81&&T81.eng&&F.h?wq81(T81.q,0,1.9):wl(fq,0,m===3?0:1.9)):m===3?wl(s+TL*.18,0,0):RD?wl(m===4?s:nose-Math.min(13,TL*.5),0,m===4?1.7:1.3):m===4&&!t81?wl(lerp(nose-10,s,smooth(60,230,O.d)),0,1.9):t81?wq81(T81.q+(1-2*T81.f)*(T81.hl-13),0,2.4):wl(nose-13,0,2.4),h=(K78?m===3?hav(s,-40,40):hav(s,-24,10):Math.atan2(Cd(nose-13),1))+O.yaw+Math.PI-(t81?Math.PI*T81.f:0),d=O.d*(port?m===3?1.25:1.12:1)*(t81?1-.4*Math.sin(Math.PI*T81.f):1),cp=Math.cos(O.pit);
    const p=new Vector3(tg.x+Math.sin(h)*cp*d,tg.y+Math.sin(O.pit)*d,tg.z-Math.cos(h)*cp*d),cs=sq(p);p.y=Math.max(p.y,(m!==3&&tunAt(cs,0)?-9:H83(cs,K78?lat78(p,wp(cs,0,0),cs):p.x+Cx(s)-Cx(cs),m===3))+1.6,k0>.5&&m===4?2.6:.75); // stay above the ground
    if(m===0){tg.y+=1.2;const f=F?0:RD?4:7;tg.x-=Math.sin(h)*f*cp;tg.z+=Math.cos(h)*f*cp;}tg.y-=d*(port?.12:.05);return{p,t:tg,f:port?60:48};}
  function aim(rt){const O=orb[mode],e=eye[mode],k=first||Q.reduced?1:1-Math.exp(-rt*9);e.yaw+=(O.yaw-e.yaw)*k;e.pit+=(O.pit-e.pit)*k;e.d*=Math.pow(O.d/e.d,k);
    const w=pose(mode);if(mode===1||mode===5||mode===7||mode===8)w.f*=e.d;if(mode===6){f83=f83?f83+(w.f-f83)*(1-Math.exp(-rt*2.5)):w.f;w.f=f83;}else f83=0;return w;}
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
    mWire.color.set('#59627a').lerp(C1.set('#3a4048'),dl);mHalo.opacity=.5*n;stars.material.opacity=smooth(.55,1,n);stars.visible=n>.5;spot.intensity=n*300;beam.material.opacity=(.15+.75*n)*(NS?.5:1);}

  /* eyes used to the bore: no sun, softer sky light, lit windows and headlamp */
  let dk=0;function dark(dt){const k=deep(s-cam.position.z);dk=first?k:dk+(k-dk)*Math.min(1,dt*5);snowy.material.color.copy(U.hor.value).lerp(C1.set('#1d2740').lerp(C2.set('#ffffff'),dl),.7);if(dk<.01)return;
    sun.intensity*=1-dk;hemi.intensity=lerp(hemi.intensity,.85,dk);hemi.color.lerp(C1.set('#ffe6bf'),dk);hemi.groundColor.lerp(C1.set('#6a5c48'),dk);sc.fog.color.lerp(C1.set('#1c1915'),dk);mTw.color.lerp(C1.setRGB(1,1,1),dk);mTrain.envMapIntensity*=1-dk*.8;mGlass.envMapIntensity*=1-dk*.85;mSpill.opacity=Math.max(mSpill.opacity,.13*dk);spot.intensity=Math.max(spot.intensity,240*dk);beam.material.opacity=Math.max(beam.material.opacity,.7*dk);}

  /* ---- panel ---- */
  function hud(){pH0=bare?0:$('.r3-b').offsetHeight;const g=G,set=(q,t)=>{const e=$(q);if(e.textContent!==t)e.textContent=t;},two=x=>String(x).padStart(2,'0');let l,nx;
    if(g.done){l='Arrived';nx=g.st[g.st.length-1][0];}
    else if(g.halt>=0){const t=Math.max(0,Math.round(g.left*3600));l='Stopped, leaves in '+(t>=3600?Math.floor(t/3600)+' h '+Math.floor(t%3600/60)+' min':Math.floor(t/60)+':'+two(t%60));nx=g.st[g.halt][0];if(T81&&T81.tx)l=T81.tx+(t<3600?' · '+Math.floor(t/60)+':'+two(t%60):'');}
    else{const d=Math.max(0,g.nx[2]-g.km);l=`Next stop in ${d<10?d.toFixed(1):Math.round(d)} km`;nx=g.nx[0];}
    {const t=tunAt(s+TL/2-20),q=s+TL/2-20,w=br.find(b=>b[4]&&q>b[0]&&q<b[1]),L=x=>x>=1?x.toFixed(1)+' km':Math.round(x*100)*10+' m';set('[data-rt]',t?(t[2]||'Tunnel')+', '+L(t[3]):w?w[4]:rtT);set('[data-ld]',g.land||'');}
    set('[data-v]',String(Math.round(g.kmh*V78)));set('[data-nl]',l);set('[data-nx]',nx);set('[data-q]',(g.pct*100).toFixed(1)+'%');const I=g.info||{},mx=I.max||160,p=clamp(g.kmh*V78/mx);set('[data-a]',(I.done||Math.round(g.km))+' km done');set('[data-b]',(I.left||Math.round(Math.max(0,g.tot-g.km)))+' km left');
    dnUi();set('[data-mx]','up to '+mx);$('[data-g]').setAttribute('stroke-dasharray',(p*100).toFixed(1)+' 100');$('[data-h]').style.transform=`rotate(${(180*p-90).toFixed(1)}deg)`;set('[data-st]',I.status||'');set('[data-tr]',I.trip||'');set('[data-al]',I.all||'');$('[data-f]').style.width=(g.km/g.tot*100).toFixed(3)+'%';}
  let det=o.details!=null?o.details:root.clientWidth>900,bare=false,ht=0;
  /* a tap on the scene clears the screen; another tap, Esc or Tab brings the controls back */
  const clean=x=>{bare=x;root.classList.toggle('z',x);const h=$('.r3-h');clearTimeout(ht);h.classList.toggle('y',x);if(x){cv.focus({preventScroll:true});ht=setTimeout(()=>h.classList.remove('y'),2200);}};const detUi=()=>{$('[data-dt]').hidden=!det;$('[data-i]').setAttribute('aria-pressed',det);};
  const isN=()=>dn==='auto'?(G.T?G.T.dl:1)<.5:dn==='night';
  /* auto = the real clock (the default every time 3D opens), then day, then night */
  /* ---- weather: rain and fog, from the app (auto) or picked here. wr, wf: how much of each right now ---- */
  let wx='auto',wr=0,wf=0,wh=0,wt76=0,fl76=0,wIn=false;const wxNow=()=>wx==='auto'?G.wx||'clear':wx;
  function wxUi(){const b=$('[data-wx]'),n={auto:'Auto',clear:'Clear',rain:'Rain',heavy:'Heavy rain',fog:'Fog'}[wx],nx={auto:'clear',clear:'rain',rain:'heavy rain',heavy:'fog',fog:'the ride\'s own weather'}[wx];b.innerHTML=WXI[wx]+`<span>${n}</span>`;b.title=wx==='auto'?'Weather of this ride today':'Weather: '+n.toLowerCase();b.setAttribute('aria-label',`Weather: ${n.toLowerCase()}. Switch to ${nx}`);}
  const RN2=Q.saver?450:Q.phone?800:1500,rU={cp:{value:new Vector3()},of:{value:new Vector3()},vl:{value:new Vector3()},op:{value:0},sd:{value:0},c:{value:new Color()}},rnM=new ShaderMaterial({uniforms:rU,transparent:true,depthWrite:false,vertexShader:`uniform vec3 cp,of,vl;uniform float sd;attribute float e;varying float a;void main(){vec3 bx=vec3(34.,20.,34.);vec3 p=mod(position*bx+of-cp,bx)-bx*.5;float d=length(p);a=(1.-e)*smoothstep(17.,9.,d)*smoothstep(.7,2.5,d);if(sd!=0.&&p.x*sd<1.1)a=0.;vec3 q=p+cp-vl*.045*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,fragmentShader:`uniform float op;uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*op);}`});
  const rain=(()=>{const g=new BufferGeometry(),p=[],e=[];for(let i=0;i<RN2;i++){const x=hash(i,1),y=hash(i,2),z=hash(i,3);p.push(x,y,z,x,y,z);e.push(0,1);}g.setAttribute('position',new Float32BufferAttribute(p,3));g.setAttribute('e',new Float32BufferAttribute(e,1));const m=new LineSegments(g,rnM);m.frustumCulled=false;m.visible=false;sc.add(m);trash.push(g,rnM);return m;})();

  /* ===== v76: season, rain and sights ===== */
  const ghat76=q=>{const g=regAt(q),f=r=>r===RG.bhorghat||r===RG.jambha?1:0;return lerp(f(g[0]),f(g[1]),g[2]);};
  /* puddles and flooded patches: fields beside the line, and water lying in our lane on the road, so the bus drives through it */
  const PD76=Q.saver?36:70,pdM76=new MeshStandardMaterial({color:'#5d6f7c',roughness:.08,metalness:.35,transparent:true,opacity:.8,depthWrite:false}),pdG76=new CircleGeometry(.5,14).rotateX(-Math.PI/2),pd76=new InstancedMesh(pdG76,pdM76,PD76);pd76.frustumCulled=false;pd76.visible=false;pd76.renderOrder=1;sc.add(pd76);trash.push(pdG76,pdM76);const pm76=new Matrix4(),pq76=new Quaternion(),ps76=new Vector3(),pv76=new Vector3(),pY76=new Vector3(0,1,0);
  function pud76(){const on=wt76>.15&&mode!==3||wt76>.15&&!Q.saver;pd76.visible=on;if(!on)return;pdM76.opacity=.82*Math.min(1,wt76*1.4);const st=RD?16:20,g0=Math.floor((s-150)/st);let n=0;
    for(let k=0;k<PD76*2&&n<PD76;k++){const gi=g0+k,q=gi*st+hash(gi,71)*st*.6,h=hash(gi,72);if(h>wt76*.9+.1||tunAt(q,6)||river(q)>.02||inZ(q,4))continue;let x,a=2.5+hash(gi,73)*7,b=1.6+hash(gi,74)*4;
      if(RD){const r=rd(q);if(hash(gi,75)<.35&&r.A.n>1){x=0;a=2+hash(gi,76)*3;b=1.4+hash(gi,77)*1.2;}else x=(hash(gi,78)<.5?-1:1)*(Math.abs(r.OL)+4+hash(gi,79)*30);}
      else{x=(hash(gi,78)<.5?-1:1)*(8+hash(gi,79)*48);a*=1.7;b*=1.7;if([...stS,...psS].some(t=>Math.abs(t.s-q)<(t.ph||PLH)+50)&&Math.abs(x)<30)continue;if(LNS&&Math.abs(x)<12)continue;}
      const P=wp(q,x+(RD?OVX*0:0),0);P.y=(RD&&x===0?P.y:H(q,x))+.05;pq76.setFromAxisAngle(pY76,hash(gi,80)*3);ps76.set(a,1,b);pm76.compose(P,pq76,ps76);pd76.setMatrixAt(n++,pm76);}
    pm76.makeScale(0,0,0);for(;n<PD76;n++)pd76.setMatrixAt(n,pm76);pd76.instanceMatrix.needsUpdate=true;}
  /* raindrops running down the glass, seen from the window seat and the cab */
  const dropT76=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');for(let i=0;i<70;i++){const px=hash(i,91)*256,py=hash(i,92)*256,r=1.6+hash(i,93)*4.2,g=x.createRadialGradient(px-r*.3,py-r*.3,0,px,py,r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.6,'rgba(200,215,230,.45)');g.addColorStop(1,'rgba(120,140,160,0)');x.fillStyle=g;x.beginPath();x.ellipse(px,py,r,r*1.25,0,0,7);x.fill();if(hash(i,94)<.35){x.strokeStyle='rgba(220,230,240,.35)';x.lineWidth=r*.6;x.beginPath();x.moveTo(px,py);x.lineTo(px-6*hash(i,95),py-20-40*hash(i,96));x.stroke();}}const t=new CanvasTexture(c);t.wrapS=t.wrapT=RepeatWrapping;t.repeat.set(2.2,1.6);return t;})(),dropM76=new MeshBasicMaterial({map:dropT76,transparent:true,opacity:0,depthTest:false,depthWrite:false}),drop76=new Mesh(new PlaneGeometry(1,1),dropM76);drop76.renderOrder=999;drop76.frustumCulled=false;drop76.position.z=-.4;cam.add(drop76);if(!cam.parent)sc.add(cam);trash.push(drop76.geometry,dropM76,dropT76);
  function glass76(dt){const O=eye[mode]||{},look=mode===5?1-smooth(.7,1.3,Math.abs(O.yaw||0)):mode===1?.6:0,u=wr*look*(1-deep(s-cam.position.z));dropM76.opacity=Math.min(.6,u*(.55+.3*wh));drop76.visible=dropM76.opacity>.02;if(!drop76.visible)return;const hh=2*.4*Math.tan(cam.fov*Math.PI/360);drop76.scale.set(hh*cam.aspect,hh,1);dropT76.offset.y+=dt*(.05+.06*wh);dropT76.offset.x+=dt*clamp(v,0,30)*.0035*(mode===5?sd||1:0);}
  function weather(rt){const k=first||Q.reduced?1:Math.min(1,rt*.9),w=wxNow(),hr=new Date().getHours(),GH=ghat76(s),SE=G.sea||'';
    /* v76: the ghats gather their own cloud: always some haze, thick in the monsoon, on winter mornings and whenever it rains */
    const gF=wx==='auto'?GH*(SE==='monsoon'||w==='rain'||w==='heavy'?.85:SE==='winter'&&hr<10?.75:.3):0;
    wr+=((w==='rain'||w==='heavy'?1:0)-wr)*k;wh+=((w==='heavy'?1:0)-wh)*k;wf+=(Math.max(w==='fog'?1:0,gF)-wf)*k;{const T=Math.max(wr,SE==='monsoon'?.6:SE==='post'?.25:0);wt76+=(T-wt76)*Math.min(1,first||!wt76?1:rt*(T>wt76?.7:.05));}
    if(wh>.5&&!Q.reduced&&Math.random()<rt*.07)fl76=1;fl76=Math.max(0,fl76-rt*3.5);const g=Math.max(wr*.8,wf*.9);sc.fog.near=lerp(220,wf>wr?14:70-40*wh,Math.max(wr,wf));sc.fog.far=lerp(Q.saver?680:1080,wf>wr?230:560-220*wh,Math.max(wr,wf));const SC={summer:[1.04,.97,.86],winter:[1.02,.99,.93],monsoon:[.84,1.05,.84],post:[.94,1.03,.9]}[SE]||[1,1,1],dm=1-.2*wr-.12*wh;mLand.color.setRGB(SC[0]*dm,SC[1]*dm,SC[2]*dm);if(g<.01)return;
    C1.set('#1a2233').lerp(C2.set(wf>wr?'#cfd6da':'#9aa7b0'),dl).multiplyScalar(1-.3*wh);U.hor.value.lerp(C1,g);U.top.value.lerp(C1.multiplyScalar(wf>wr?.97:.8),g);U.sunC.value.multiplyScalar(1-g);sc.fog.color.copy(U.hor.value);ridge.material.color.lerp(U.hor.value,wf>wr?.96*g:.75*g);sun.intensity*=1-.85*g;hemi.intensity*=1-.08*g-.2*wh;hemi.intensity+=fl76*1.6;hemi.color.lerp(C1.set('#c4ccd4').multiplyScalar(lerp(.6,1,dl)),g*.6);stars.material.opacity*=1-g;
    mGlass.envMapIntensity*=1-.5*g;const lit=.35*g*dl;mTw.color.lerp(C1.setRGB(1,1,1),lit);beam.material.opacity=Math.max(beam.material.opacity,.55*g);}
  function wet(){const u=wr*(1-dk)*(1-deep(s-cam.position.z));rain.visible=u>.02;if(!rain.visible)return;const V=rU.vl.value.set(1.2+2*wh,-11-7*wh,clamp(v,0,16)),t=Math.min(.1,wdt);rU.of.value.addScaledVector(V,t);const o=rU.of.value;o.set(o.x%34,o.y%20,o.z%34);rU.cp.value.copy(cam.position);rU.op.value=.62*u*(1+.45*wh);rU.sd.value=mode===5?sd:0;rU.c.value.set('#7f8ca0').lerp(C1.set('#e6eef4'),dl);}
  let wdt=0;
  function dnUi(){const b=$('[data-dn]'),d=new Date(),c=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),k=dn+c;if(b.dataset.k===k)return;b.dataset.k=k;
    b.innerHTML=(dn==='auto'?CLK:dn==='day'?SUN:MOON)+`<span>${dn==='auto'?'Live '+c:dn==='day'?'Day':'Night'}</span>`;b.title=dn==='auto'?'Light follows the real time of day':dn==='day'?'Always day':'Always night';
    b.setAttribute('aria-label',(dn==='auto'?`Light: live time, ${c}. Switch to day`:dn==='day'?'Light: day. Switch to night':'Light: night. Switch to live time'));}
  let tlC=null;const tailC=()=>tlC||(tlC=cars.reduce((a,c)=>c.off<a.off?c:a,cars[0]));
  function setCam(m){idle=3;AH=m===8?BH0+60:AH0+(TL>300?120:0);BH=m===8?AH0+(TL>300?120:0):BH0;if(m===5&&(mode===5||!sd))sd=sd?-sd:of(regAt(s),'sea')>.4&&!(EV&&!RD)?1:-1;if(m===6)pq=null;if(m===mode){Object.assign(orb[m],DEF[m]);if(FOC>=0)near83(m);held[m]=0;eye[m].yaw-=Math.round((eye[m].yaw-orb[m].yaw)/6.2832)*6.2832;return;}from={p:cam.position.clone(),t:cT.clone(),f:cam.fov};bl=Q.reduced?1:0;mode=m;if(m>4&&bl<1&&m!==6)bl=1;if(m===4&&!held[4]&&nearSt()>.5){orb[4].yaw=2.86;orb[4].pit=.06;}if(FOC>=0)near83(m);Object.assign(eye[m],orb[m]);root.querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.c===m));foc74();}
  /* v83: a coach for every view. The list is in the order of the train, whatever order the coaches were built in */
  const near83=m=>{const c=m===3?95:m===4?24:0;if(c)orb[m].d=Math.min(orb[m].d,c);};
  const ord83=()=>cars.map((c,i)=>[c.off,i]).sort((a,b)=>b[0]-a[0]).map(q=>q[1]);
  function coach83(i){if(i===FOC)return;const S=root.querySelector('.r3-foc');from={p:cam.position.clone(),t:cT.clone(),f:cam.fov};bl=Q.reduced||mode===5||mode===6?1:0;FOC=i;wc=i>=0&&cars[i]?cars[i]:wc0;idle=0;pq=null;f83=0;if(i>=0)near83(mode);else for(const m of[3,4])if(!held[m])orb[m].d=DEF[m].d;S.value=i;foc74();}
  function step83(d){const L=[-1,...ord83()];coach83(L[(L.indexOf(FOC)+d+L.length)%L.length]);}
  function foc74(){const L=root.querySelector('.r3-ch'),S=root.querySelector('.r3-foc');if(!L||!S)return;L.hidden=!!RD;if(RD)return;if(S.options.length<2){const A=ord83(),w=RK&&RK.goods?'Wagon ':'Coach ';let n=0;S.innerHTML='<option value="-1"></option>'+A.map((i,k)=>`<option value="${i}">${cars[i].h?(k?'Engine '+(k+1===A.length&&k>1?'at the back':'2'):'Engine'):w+(++n)+(k===0?' (front)':k===A.length-1?' (last)':'')}</option>`).join('');S.onchange=()=>coach83(+S.value);}S.options[0].text=mode===5||mode===7?'Usual coach':'Whole train';S.value=FOC;}
  foc74();
  function size(){const w=root.clientWidth,h=root.clientHeight,d=Q.dpr();if(!w||!h||w===W&&h===Hh&&d===dp)return;W=w;Hh=h;dp=d;R.setPixelRatio(d);R.setSize(w,h,false);cam.aspect=w/h;}

  /* ---- each frame ---- */
  let up78=0;const pl78=new Mesh(bin(new CircleGeometry(1300,40).rotateX(-Math.PI/2)),bin(new MeshLambertMaterial({color:'#7d8264'})));pl78.visible=false;sc.add(pl78); // the plain beyond the last built street
  function tick(t){if(dead)return;raf=requestAnimationFrame(tick);const fps=Q.fps();if(!fps||t-last<1000/fps-3)return;const rt=last?Math.min(.5,(t-last)/1000):0,dt=Math.min(.1,rt);last=t;tm+=dt;
    const n=o.get();if(!n){o.close();return;}G=n;if(G.key!==key){route();first=true;}
    /* follow the app's position: its speed moves us, small errors are eased away, big jumps are taken at once */
    const goal=K78?go78(G.km*M):G.km*M;v+=(G.kmh/3.6*(M/1000)*V78-v)*Math.min(1,dt*4);
    if(first||Math.abs(goal-s)>400){if(first)for(const c of[...chunks.values()])drop(c);s=goal;keep(s,99);$('.r3-l').classList.add('x');first=false;}
    else if(G.halt>=0||G.done)s+=(goal-s)*Math.min(1,dt*3);else{s+=v*dt;s+=(goal-s)*Math.min(1,dt*1.5);}
    keep(s,1);size();
    for(const c of chunks.values())if(K78){pth(s);c.g.position.set(c.cx-pX,0,c.cz-pZ);}else c.g.position.set(c.cx-Cx(s),0,s-c.s0);
    turn81();doors+=((G.halt>=0?T81&&T81.bus&&T81.sh?+T81.op:G.doors:G.done&&cw.in&&cw.ti>2&&cw.ti<60?1:0)-doors)*Math.min(1,dt*6);
    for(const c of cars){const u81=T81&&T81.eng&&c.h?T81.q-TL/2+HE81/2:0,u=along(s,c.off+u81),hh=T81&&T81.bus?3:c.h||8;let a,b;if(T81&&T81.bus){const p=P81.at(T81.D+c.off+hh),q=P81.at(T81.D+c.off-hh);a=wp(s+p[0],p[1],0);b=wp(s+q[0],q[1],0);}else{const e=T81&&T81.eng&&c.h;a=wl(u+hh,e?x81(c.off+u81+hh):0,0);b=wl(u-hh,e?x81(c.off+u81-hh):0,0);}c.g.position.set((a.x+b.x)/2,v>1?Math.sin(tm*6+c.off)*.012:0,(a.z+b.z)/2);c.g.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);if(c.sl){c.sl[0].position.z=-doors*US.DH*.94;c.sl[1].position.z=doors*US.DH*.94;}else if(c.d)c.d.position.z=doors*1.24;else if(c.leaf)for(const x of c.leaf)x.rotation.y=doors*1.45*(x.userData.k||1);}
    roll(s-sPrev);sPrev=s;for(const c of chunks.values())for(const m of c.T)m.rotation.z=m.userData.a+tm*.2094;folk(rt);if(o.metro)traffic(rt);if(!RD){rail77(rt);if(SA73)walk64();}if(RD){walk64();jam64(rt);cars64(rt);done77();signal();brake();}
    if(mode===4){idle+=rt;if(!Q.reduced&&!held[4]&&!pts.size&&idle>(nearSt()>.5?15:3)){const O=orb[4],k=nearSt(),e=Math.min(1,rt*1.2)*k;O.yaw+=rt*.16*smooth(3,5,idle)*(1-k)+(Math.round((O.yaw-2.86)/6.2832)*6.2832+2.86-O.yaw)*e;O.pit+=(.06-O.pit)*e;}} // drifts round the train until you take over, then stays where you put it; at a station it starts after 15 s, and it waits in front, clear of the platform roofs
    {const t=tunAt(s+TL/2,0),c=mode===3&&t&&t[1]-t[0]>TL+v*25&&s-TL/2>t[0]+10&&s+TL/2<t[1]-70?1:0;if(c!==cut){cut=c;bl=1;}}
    const want=aim(rt);if(bl<1&&from){bl=Math.min(1,bl+rt/1.3);const k=bl*bl*(3-2*bl);cam.position.lerpVectors(from.p,want.p,k);cT.lerpVectors(from.t,want.t,k);cam.fov=lerp(from.f,want.f,k);}else{cam.position.copy(want.p);cT.copy(want.t);cam.fov=want.f;}
    lift+=((mode===2?nearSt()*smooth(.25,.9,eye[2].d)*pH0:0)-lift)*(first||Q.reduced?1:Math.min(1,rt*3)); // at a station the side view sits above the panel, so the people show down to their shoes
    cam.lookAt(cT);if(lift>1)cam.setViewOffset(W,Hh,0,lift,W,Hh);else{cam.clearViewOffset();cam.updateProjectionMatrix();}sky.position.set(cam.position.x,0,cam.position.z);stars.position.copy(sky.position);ridge.position.copy(sky.position);
    const rq=regAt(s),sw=(rq[0].sn?1-rq[2]:0)+(rq[1].sn?rq[2]:0);snowy.visible=sw>.4;snowy.position.copy(cam.position).setY(0);const fa=30+of(rq,'far')*1.5;ridge.scale.y=ridge.scale.y<5?fa:ridge.scale.y+(fa-ridge.scale.y)*Math.min(1,dt*.4);
    snowy.scale.y=ridge.scale.y;light(rt);wdt=rt;weather(rt);sc.fog.color.lerp(ridge.material.color,.8);/* v77: distant land melts into the far mountains, not into the bright sky, so hill tops do not hang in the air */pud76();glass76(dt);dark(rt);if(sun.castShadow&&shM!==mode){shM=mode;const c=sun.shadow.camera,k=mode===3?210:75;/* v71: long along the track, so the whole train throws its shadow */c.up.set(0,0,1);up78=0;c.left=-k;c.right=k;c.bottom=-Math.max(k,210);c.top=Math.max(k,210);c.updateProjectionMatrix();}if(K78&&sun.castShadow){const h=hav(s,-30,30);if(Math.abs(h-up78)>.015){up78=h;sun.shadow.camera.up.set(-Math.sin(h),0,Math.cos(h));}}if(K78){const q=[-600,-200,200,700,1200].some(d=>{const g=regAt(s+d);return of(g,'sea')+of(g,'lag')+of(g,'est')+of(g,'vl')>.02;})||br.some(b=>b[1]>s-700&&b[0]<s+1300);pl78.visible=!q;pl78.position.set(cam.position.x,-1.3,cam.position.z);}else pl78.visible=false;
    const nz=along(s,TL/2),e81=T81&&!T81.bus?(T81.L?-1:1):0,n81=e81?(T81.eng?T81.q:e81*(TL/2-T81.hl))+e81*(T81.hl+.1):0,ns=e81?wq81(n81,0,LY):wl(nz+.1,0,LY),nt=e81?wq81(n81+e81*60,0,-1):K78?ns.clone().add(ns.clone().sub(wl(nz-7,0,LY)).multiplyScalar(60/7)).setY(-1):wl(nz+60,0,-1);if(T81&&T81.bus){const a=T81.r-T81.r0,C=Math.cos(a),S=Math.sin(a);for(const p of[ns,nt]){const x=p.x-T81.p0.x,z=p.z-T81.p0.z;p.x=T81.p.x+x*C+z*S;p.z=T81.p.z-x*S+z*C;}}spot.position.copy(ns);spot.target.position.copy(nt);beam.position.copy(ns);beam.lookAt(cam.position);beam.visible=mode!==1&&cam.position.clone().sub(ns).dot(nt.sub(ns))>0;for(const c of cars)c.g.visible=true;/* v79: a coach we sat in and left by picking another one shows again */const ln=lean83(mode);cars[0].g.visible=mode!==1||ln||bl<.85||!!(T81&&T81.L&&!T81.eng);if(T81&&!T81.bus&&!ln)for(const c of cars)if(T81.eng?c.h&&(mode===1||mode===8&&T81.q-T81.hl<-TL/2):mode===1&&T81.L&&c===cars[cars.length-1])c.g.visible=false;{const z=tailC();if(z!==cars[0])z.g.visible=mode!==8||ln||bl<.85;else if(mode===8)z.g.visible=bl<.85;}if(mode===8){const q=along(s,-TL/2);spot.position.copy(wl(q-.2,0,3));spot.target.position.copy(wl(q-60,0,-.5));spot.intensity*=.45;}if(wc!==cars[0]&&wc!==tailC()||mode===5)wc.g.visible=mode!==5;seat.visible=mode===5;if(mode===5){seat.position.copy(wc.g.position);seat.rotation.y=wc.g.rotation.y;seat.position.x+=Math.sin(seat.rotation.y)*WZ;seat.position.z+=Math.cos(seat.rotation.y)*WZ;seat.children[0].visible=sd>0;seat.children[1].visible=sd<0;if(sit77)sit77();const k=lerp(.42,.86,dl)*(1-.3*dk);mCab.color.setRGB(k,k*lerp(.92,.98,dl),k*lerp(.78,.94,dl));mPane.opacity=.025+.04*dl*(1-dk);const u=wr*(1-dk);for(const w of drops){w.visible=u>.02;w.position.y=-((wdt70=(wdt70+.0016*(1+v*.04))%1)*dropH);}mDrop.opacity=.5*u;}if(mode===5||mode===1||mode===8)beam.visible=false;wet();
    wide71();R.render(sc,cam);if(t-hudT>120){hudT=t;hud();if(o.cam)o.cam({mode,deep:dk,rain:wr*(1-dk),fog:wf,away:mode===6&&pq!=null?Math.max(0,Math.abs(s-pq)-TL/2):0});}}

  /* ---- input ---- */
  const pts=new Map();let pd=0,tap=null;const orbit=()=>mode===0||mode===3||mode===4;
  const hold=()=>{idle=0;if(held[mode])return;held[mode]=1;if(mode===0&&sh83){Object.assign(orb[0],sh83);Object.assign(eye[0],sh83);}};
  const turn=(yaw,pit)=>{if(!yaw&&!pit)return;hold();const O=orb[mode];if(orbit()){O.yaw+=yaw;O.pit=clamp(O.pit+pit,mode===3?.2:mode===4?-.04:.03,1.5);}else if(mode===5){O.yaw=clamp(O.yaw-yaw*.5,-2.7,2.7);O.pit=clamp(O.pit-pit*.4,-.3,.3);}else{O.yaw=clamp(O.yaw-yaw*.5,-.9,.9);O.pit=clamp(O.pit-pit*.4,-.16,.14);}};
  const zoom=f=>{hold();const O=orb[mode];if(mode===0)O.d=clamp(O.d*f,9,90);else if(mode===4)O.d=clamp(O.d*f,FOC>=0?3:6.5,Math.max(90,TL*1.6));else if(mode===6)O.d=clamp(O.d*f,.5,2);else if(mode===2)O.d=clamp(O.d*f,.24,1.8);else if(mode===3)O.d=clamp(O.d*f,RD||FOC>=0?35:70,Math.max(330,TL*1.1));else O.d=clamp(O.d*f,.4,1.25);};
  cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId);}catch(_){}pts.set(e.pointerId,[e.clientX,e.clientY]);pd=0;tap=pts.size===1&&e.button===0?[e.clientX,e.clientY,e.timeStamp]:null;});
  cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];pts.set(e.pointerId,[e.clientX,e.clientY]);
    if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd&&d>20)zoom(clamp(pd/d,.85,1.18));pd=d;}else turn(dx*.006,dy*.005);});
  const up=e=>{pts.delete(e.pointerId);pd=0;};cv.addEventListener('pointerup',e=>{up(e);if(tap&&e.timeStamp-tap[2]<350&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])<8)clean(!bare);tap=null;});cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();const y=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?300:1);zoom(Math.exp(e.ctrlKey?clamp(y,-25,25)*.006:clamp(y,-100,100)*.0009));},{passive:false});
  root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c!=null)setCam(+b.dataset.c);else if(b.dataset.zm)zoom(+b.dataset.zm);else if(b.dataset.st)step83(+b.dataset.st);else if(b.hasAttribute('data-tt'))o.timetable();else if(b.hasAttribute('data-i')){det=!det;detUi();if(o.onDetails)o.onDetails(det);}else if(b.hasAttribute('data-x'))o.close();else if(b.hasAttribute('data-wx')){wx={auto:'clear',clear:'rain',rain:'heavy',heavy:'fog',fog:'auto'}[wx];wxUi();}else if(b.hasAttribute('data-dn')){dn={auto:'day',day:'night',night:'auto'}[dn];dnUi();}});
  function onKey(e){if(document.querySelector('dialog[open]'))return; // the timetable is open on top
    const f=document.activeElement,A={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[e.key];
    if(bare&&(e.key==='Escape'||e.key==='Tab')){e.preventDefault();clean(false);}else if(e.key==='Escape'){e.preventDefault();o.close();}else if(/^[1-9]$/.test(e.key))setCam(CAMS[+e.key-1][0]);else if(A&&f===cv){e.preventDefault();turn(...A);}else if(f===cv&&/^[+=-]$/.test(e.key))zoom(e.key==='-'?1.1:.9);
    else if(e.key==='Tab'){const L=[...root.querySelectorAll('button,canvas,select')].filter(x=>x===cv||x.offsetParent),i=L.indexOf(f);e.preventDefault();L[(i+(e.shiftKey?L.length-1:1)+L.length)%L.length].focus();}
    e.stopImmediatePropagation();}
  addEventListener('keydown',onKey,true);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!dead)o.close('lost');});
  detUi();dnUi();route();wxUi();hud();$('[data-x]').focus({preventScroll:true});const wait=setTimeout(()=>{raf=requestAnimationFrame(tick);},60); // let "Building the line" show first
  return{el:root,
    close(){if(dead)return;dead=true;K78=null;clearTimeout(wait);cancelAnimationFrame(raf);removeEventListener('keydown',onKey,true);for(const c of[...chunks.values()])drop(c);for(const q of trash)q.dispose();for(const m of[sky,stars,ridge,snowy]){m.geometry.dispose();m.material.dispose();}
      for(const m of[mTun,mLand,mGlow,mBal,mWire,mTrain,mTw,mHalo,mSpill,lampF,lampR,btx,gtx])m.dispose();sun.shadow.dispose();if(far71)far71.shadow.dispose();R.dispose();R.forceContextLoss();root.remove();},
    info:()=>({calls:R.info.render.calls,tris:R.info.render.triangles,chunks:chunks.size,geo:R.info.memory.geometries,tex:R.info.memory.textures})};
}
