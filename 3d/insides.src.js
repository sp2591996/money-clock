/* What is inside the model vehicles: real berths, seats, curtains, the driver's place and the doorway.
   The same shapes are seen from outside through the glass and from the seat in Window view.
   Metres; x to the right, y up, the front is towards -z; 0 is the middle of the vehicle on the rail or the road.
   coachIn('3a'|'2a'|'1a')  AC 3-tier, AC 2-tier, AC first class      busIn()  ordinary ST bus
   leafIn(dir, side)  the outside door of a red coach                 fine: z of the place that is seen from close by (Window view) */
export function insides({B,ID,col,shade,mix3,rrc}){
  const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),rnd=i=>{const v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v);},ste=col('#b4bbc1');
  /* a face with its own colour strength at each corner */
  const face=(b,p,k,n,f=[1,1,1,1])=>{const a=b.c.length;b.quad(p[0],p[1],p[2],p[3],k,n);[0,1,2,0,2,3].forEach((v,i)=>{for(let j=0;j<3;j++)b.c[a+i*3+j]=k[j]*f[v];});};
  /* a rounded profile P ([u,v] round the edge) drawn out from a to b along x (u is z) or along z (u is x) */
  const ext=(b,ax,P,a,e,k)=>{const V=(p,t)=>ax==='x'?[t,p[1],p[0]]:[p[0],p[1],t],n=P.length;let cu=0,cv=0;for(const p of P){cu+=p[0]/n;cv+=p[1]/n;}
    const N=P.map((p,i)=>{const q=P[(i+n-1)%n],r=P[(i+1)%n],du=r[0]-q[0],dv=r[1]-q[1],l=Math.hypot(du,dv)||1;let x=dv/l,y=-du/l;if(x*(p[0]-cu)+y*(p[1]-cv)<0){x=-x;y=-y;}return ax==='x'?[0,y,x]:[x,y,0];});
    for(let i=0;i<n;i++){const j=(i+1)%n;b.squad(V(P[i],a),V(P[j],a),V(P[j],e),V(P[i],e),N[i],N[j],N[j],N[i],k);}
    for(const[t,s]of[[a,-1],[e,1]])for(let i=1;i<n-1;i++)b.tri(V(P[0],t),V(P[i],t),V(P[i+1],t),k,ax==='x'?[s,0,0]:[0,0,s]);};
  const pad=(b,x0,x1,y0,y1,z0,z1,k,r,n)=>x1-x0>z1-z0?ext(b,'x',rrc(z0,z1,y0,y1,Math.min(r,(z1-z0)/2.1,(y1-y0)/2.1),n),x0,x1,k):ext(b,'z',rrc(x0,x1,y0,y1,Math.min(r,(x1-x0)/2.1,(y1-y0)/2.1),n),z0,z1,k);
  /* a thin round bar between two points */
  const rod=(b,p,q,r,k,n=5)=>{const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=Math.hypot(...d)||1,w=d.map(v=>v/l),u=Math.abs(w[1])>.9?[1,0,0]:[0,1,0],X=(a,c)=>[a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0]],g=X(w,u),m=Math.hypot(...g),e=g.map(v=>v/m),f=X(w,e),D=i=>{const a=i/n*6.2832;return[0,1,2].map(j=>e[j]*Math.cos(a)+f[j]*Math.sin(a));},A=(c,v)=>[c[0]+v[0]*r,c[1]+v[1]*r,c[2]+v[2]*r];
    for(let i=0;i<n;i++){const a=D(i),c=D(i+1);b.squad(A(p,a),A(p,c),A(q,c),A(q,a),a,c,c,a,k);}};
  /* a curtain that hangs in folds: across z (ax 'z') or across x */
  const folds=(b,ax,at,u0,u1,y0,y1,k,m,d=.035)=>{for(let i=0;i<m;i++){const a=lerp(u0,u1,i/m),e=lerp(u0,u1,(i+1)/m),p=at+(i%2?d:0),q=at+(i%2?0:d),f=i%2?1.06:.74,V=(u,x,y)=>ax==='z'?[x,y,u]:[u,y,x];face(b,[V(a,p,y0),V(e,q,y0),V(e,q,y1),V(a,p,y1)],k,ax==='z'?[1,0,0]:[0,0,1],[f*.86,f*.86,f,f]);}};
  /* the wall round one window, with rounded corners when seen from close by. s: side 1 or -1, x: where the wall is, z0..z1 its piece of the wall, h: the opening [z0,z1,y0,y1] */
  const wall=(b,s,x,z0,z1,ya,yb,h,k,fr,near,r=.09)=>{const N=[-s,0,0],q=(a,c,d,e,f=1)=>face(b,[[s*x,d,a],[s*x,d,c],[s*x,e,c],[s*x,e,a]],k,N,[f,f,f,f]);
    if(!near){q(z0,z1,ya,h[2]);q(z0,z1,h[3],yb);q(z0,h[0],h[2],h[3]);q(h[1],z1,h[2],h[3]);return;}
    const I=rrc(h[0],h[1],h[2],h[3],r,6),G=rrc(h[0]-.035,h[1]+.035,h[2]-.035,h[3]+.035,r+.035,6),n=I.length,O=i=>{const c=Math.floor(i/7);return[c===0||c===3?z1:z0,c<2?h[3]+.12:h[2]-.12];},cy=(h[2]+h[3])/2;
    for(let i=0;i<n;i++){const j=(i+1)%n,a=G[i],e=G[j],p=O(i),t=O(j),u=I[i],w=I[j],x2=s*(x-.014);face(b,[[s*x,a[1],a[0]],[s*x,e[1],e[0]],[s*x,t[1],t[0]],[s*x,p[1],p[0]]],k,N,[.97,.97,.88,.88]);
      face(b,[[x2,u[1],u[0]],[x2,w[1],w[0]],[x2,e[1],e[0]],[x2,a[1],a[0]]],fr,N,[1.1,1.1,.9,.9]);face(b,[[x2,a[1],a[0]],[x2,e[1],e[0]],[s*x,e[1],e[0]],[s*x,a[1],a[0]]],fr,N,[.7,.7,.7,.7]);
      const l=(u[1]+w[1])/2<cy-.2?1.1:(u[1]+w[1])/2>cy+.2?.6:.84;face(b,[[x2,u[1],u[0]],[x2,w[1],w[0]],[s*(x+.075),w[1],w[0]],[s*(x+.075),u[1],u[0]]],mix3(k,fr,.4),[0,1,0],[l*.85,l*.85,l,l]);}
    q(z0,z1,ya,h[2]-.12,.92);q(z0,z1,h[3]+.12,yb,.95);};
  /* light from the ceiling lamps and the windows, painted into the colours: tops bright, undersides and corners near the floor dark */
  const lit=(b,F,H,W)=>{for(let i=0;i<b.n.length;i+=3){const n=b.n,f=(n[i+1]>.5?1.1:n[i+1]<-.5?.72:Math.abs(n[i+2])>.5?.9:.97)*lerp(.6,1,cl((b.p[i+1]-F)/H))*(.93+.12*cl(Math.abs(b.p[i])/W));for(let j=0;j<3;j++)if(b.c[i+j]<1.2)b.c[i+j]*=f;}return b;};
  /* seen only from outside: leave out the small things below the window sills (never the floor), and tops that touch the ceiling; keep(z) = places seen through an open door */
  const trim=(b,Y,keep=()=>false)=>{const o=new B();for(let i=0;i<b.p.length;i+=9){const p=b.p,ym=Math.max(p[i+1],p[i+4],p[i+7]);if(ym<Y&&b.n[i+1]<.99&&!keep(p[i+2]))continue;if(ym<Y&&!keep(p[i+2])&&Math.abs(p[i]-p[i+3])+Math.abs(p[i]-p[i+6])<1)continue;for(let j=i;j<i+9;j++){o.p.push(p[j]);o.n.push(b.n[j]);o.c.push(b.c[j]);}}return o;};
  /* a seated person of few faces, for the bus: hips at x,y,z, looking to the front */
  const sitter=(b,x,y,z,sh,sk,hr,tr,wheel)=>{const ring=(L,k,n=7)=>{for(let j=0;j<L.length-1;j++)for(let i=0;i<n;i++){const V=(q,i)=>{const a=i/n*6.2832;return[x+q[0]+Math.cos(a)*q[3],y+q[1],z+q[2]+Math.sin(a)*q[4]];},N=i=>{const a=i/n*6.2832;return[Math.cos(a),0,Math.sin(a)];};b.squad(V(L[j],i),V(L[j],i+1),V(L[j+1],i+1),V(L[j+1],i),N(i),N(i+1),N(i+1),N(i),k);}};
    ring([[0,0,0,.16,.12],[0,.24,.02,.155,.11],[0,.44,.04,.19,.1],[0,.56,.045,.07,.06],[0,.58,.045,.02,.02]],sh);ring([[0,.55,.04,.05,.05],[0,.64,.02,.055,.06],[0,.7,.012,.072,.088],[0,.78,.015,.078,.095],[0,.86,.02,.05,.06],[0,.885,.02,.01,.01]],sk,8);
    ring([[0,.755,.035,.084,.088],[0,.82,.03,.085,.096],[0,.88,.026,.056,.066],[0,.905,.026,.01,.01]],hr,8);
    for(const s of[-1,1]){rod(b,[x+s*.09,y+.05,z],[x+s*.1,y+.04,z-.42],.072,tr,6);rod(b,[x+s*.1,y+.04,z-.42],[x+s*.1,y-.38,z-.4],.05,tr,5);const e=[x+s*.23,y+.23,z-.04],h=wheel?[x+s*.2,y+.36,z-.36]:[x+s*.1,y+.13,z-.3];rod(b,[x+s*.185,y+.46,z+.04],e,.05,sh,6);rod(b,e,h,.036,sk,5);}};

  function coachIn(kind,fine=null){const b=new B(),ST=[],F=1.24,CE=3.5,W=1.55,P=1.93,one=kind==='1a',two=kind==='2a',s1=-1; // s1: the side with the bays; the aisle and the side berths are on the other side
    const wl=col(one?'#e9dfca':'#e4e6e2'),pt=col(one?'#b48a5c':'#dcdfdb'),st=col(one?'#7c3036':two?'#3a5f92':'#3f74b4'),dk=shade(st,.72),cu=col(one?'#94503c':two?'#8f7a5a':'#4a76a8'),fr=col('#8f979c'),flr=col(one?'#6d4f46':'#59656d'),gr=col('#9aa1a5'),U=one?1.52:two?1.5:1.74,D=one?.68:.62,A=-.4;
    const bx=(x0,x1,y0,y1,z0,z1,k)=>s1>0?b.box(ID,x0,x1,F+y0,F+y1,z0,z1,k):b.box(ID,-x1,-x0,F+y0,F+y1,z0,z1,k),pd=(x0,x1,y0,y1,z0,z1,k,r,n)=>s1>0?pad(b,x0,x1,F+y0,F+y1,z0,z1,k,r,n):pad(b,-x1,-x0,F+y0,F+y1,z0,z1,k,r,n),bar=(p,q,r,k,n)=>rod(b,[s1*p[0],F+p[1],p[2]],[s1*q[0],F+q[1],q[2]],r,k,n);
    const E=8.74,H3=CE-.3;
    /* floor, ceiling with its lamps and the long air grille, end walls with their doors */
    face(b,[[-W,F,-E],[W,F,-E],[W,F,E],[-W,F,E]],flr,[0,1,0]);for(const s of[1,-1])face(b,[[s*W,H3,-E],[s*W,H3,E],[s*1.12,CE,E],[s*1.12,CE,-E]],wl,[0,-1,0],[1.05,1.05,1.2,1.2]);face(b,[[-1.12,CE,-E],[1.12,CE,-E],[1.12,CE,E],[-1.12,CE,E]],wl,[0,-1,0],[1.25,1.25,1.25,1.25]);
    bx(-.74,-.6,CE-F-.03,CE-F-.01,-E,E,gr);
    for(const e of[-1,1]){const z=e*E,n=[0,0,-e];face(b,[[-W,F,z],[W,F,z],[W,CE,z],[-W,CE,z]],pt,n);const x=-s1*.68;face(b,[[x-.33,F,z-e*.01],[x+.33,F,z-e*.01],[x+.33,F+1.95,z-e*.01],[x-.33,F+1.95,z-e*.01]],gr,n);face(b,[[x-.16,F+1.0,z-e*.02],[x+.16,F+1.0,z-e*.02],[x+.16,F+1.75,z-e*.02],[x-.16,F+1.75,z-e*.02]],col('#4c5a60'),n);
      /* frosted lavatory windows at both ends: a black louvre above, milky glass below */
      for(const s of[1,-1]){const X=s*1.6,q=(a,c,k)=>face(b,[[X,a,e*9.32],[X,a,e*9.78],[X,c,e*9.78],[X,c,e*9.32]],k,[s,0,0]);q(2.17,2.42,col('#c3cdca'));q(2.42,2.63,col('#1b1f22'));for(let i=0;i<4;i++)b.box(ID,Math.min(X,X+s*.012),Math.max(X,X+s*.012),2.445+i*.05,2.462+i*.05,e*9.55-.2,e*9.55+.2,col('#5b6266'));}}
    for(let k=-4;k<=4;k++){const zc=k*P,near=fine!=null&&Math.abs(zc-fine)<2.2,N=near?4:1,h=P/2,win=[zc-.6,zc+.6,1.93,2.64];
      for(const s of[1,-1]){wall(b,s,W,zc-h,zc+h,F,H3,win,wl,fr,near);for(const e of[-1,1]){const a=zc+e*.7,c=zc+e*(near?.5:.44);folds(b,'z',s>0?W-.075:-W+.04,a,c,1.8,2.74,cu,near?10:4);}
        rod(b,[s*(W-.05),2.76,zc-.76],[s*(W-.05),2.76,zc+.76],.009,ste,4);}
      bx(.95,1.05,CE-F-.035,CE-F-.012,zc-.35,zc+.35,[1.6,1.58,1.5]);bx(.35,.45,CE-F-.025,CE-F-.01,zc-.35,zc+.35,[1.5,1.48,1.42]);bx(-.93,-.85,CE-F-.025,CE-F-.01,zc-.5,zc+.5,[1.6,1.58,1.5]);
      for(const e of[-1,1]){const zp=zc+e*h,o=(u,w)=>e>0?[zp-w,zp-u]:[zp+u,zp+w],z=u=>zp-e*u,j=k*7+e;
        bx(A,W,0,CE-F-.02,...o(0,.018),pt);bx(A-.02,A+.02,0,CE-F-.05,...o(0,.04),one?shade(pt,.8):ste);
        /* lower berth, its padded back (on 3-tier this is the middle berth, folded down) and the upper berth on its tray */
        pd(A+.04,W-.03,.34,.48,...o(.03,D+.04),st,.05,N);bx(A+.05,W-.03,.27,.34,...o(.05,D+.01),gr);bx(A+.05,A+.09,0,.27,...o(D-.06,D-.02),gr);bx(W-.12,W-.08,0,.27,...o(D-.06,D-.02),gr);
        pd(A+.04,W-.03,.55,one||two?1.04:1.12,...o(.02,.11),st,.045,N);if(near){for(const x of[.24,.88]){bx(x-.004,x+.004,.482,.486,...o(.1,D),dk);bx(x-.004,x+.004,.58,1.0,...o(.109,.114),dk);}}
        if(!one&&!two){bx(A+.02,W-.03,1.12,1.15,...o(.02,.1),ste);for(const x of[A+.2,W-.35])bx(x,x+.03,1.12,U-.05,...o(.03,.045),gr);}
        bx(A+.02,W-.02,U-.05,U-.005,...o(.02,D+.02),col('#c9cecf'));pd(A+.05,W-.03,U,U+.1,...o(.03,D),st,.04,N);for(const x of[-.05,.75])bar([x,U,z(D)],[x,U+.2,z(D)],.011,ste,4);bar([-.05,U+.2,z(D)],[.75,U+.2,z(D)],.012,ste,4);
        /* folded sheets and a pillow left on some berths */
        if(rnd(j)<.6)pd(W-.5,W-.08,U+.1,U+.2,...o(.08,.5),col('#ece9df'),.045,1);if(rnd(j+50)<.35){pd(W-.42,W-.05,.48,.57,...o(.14,.56),col('#f1efe8'),.045,near?3:1);}
        /* reading lamp, magazine net, hooks */
        bx(W-.26,W-.16,1.3,1.37,...o(.018,.06),col('#f4efdc'));bx(.35,.8,1.24,1.46,...o(.018,.026),gr);bx(.37,.78,1.26,1.44,...o(.026,.03),mix3(st,gr,.4));for(const x of[.95,1.1])bx(x,x+.02,1.42,1.47,...o(.018,.05),ste);
        if(!one){/* side berths beyond the aisle: two seats that face each other, one berth above */const x0=-W+.02,x1=-.98;bx(-W,x1,0,CE-F-.02,...o(0,.018),pt);pd(x0,x1,.34,.48,...o(.03,h-.012),st,.05,N);bx(x0,x1-.03,.27,.34,...o(.05,h-.02),gr);pd(x0+.02,x1-.02,.56,1.04,...o(.02,.1),st,.04,N);bar([x1-.02,U-.2,z(.12)],[x1-.02,.6,z(.12)],.012,ste,4);
          ST.push([s1*(x0+x1)/2,F+.48,zc+e*.52,e>0?0:Math.PI]);}
        if(two)for(const[x,m]of[[A-.03,.42],[-.94,.3]]){const a=z(.02),c=z(m);folds(b,'z',s1*x,a,c,F+.3,F+2.0,cu,near?12:5,.045);}
        for(const x of[1.25,.62,-.02])ST.push([s1*x,F+.48,z(.3),e>0?0:Math.PI]);}
      if(!one){bx(-W+.02,-.98,(two?1.5:1.6)-.05,two?1.5:1.6,zc-h+.03,zc+h-.03,col('#c9cecf'));pd(-W+.03,-1.0,two?1.5:1.6,two?1.59:1.69,zc-h+.04,zc+h-.04,st,.04,N);if(two)for(const x of[A-.02,-.92])bar([x,2.02,zc-h],[x,2.02,zc+h],.012,ste,4);}
      else{/* first class: every cabin is shut off from the corridor by a wall with a sliding door */bx(A-.06,A-.03,0,CE-F-.02,zc-h,zc+h,pt);bx(A-.085,A-.06,.03,1.98,zc-.05,zc+.62,shade(pt,1.18));bx(A-.095,A-.085,1.05,1.75,zc+.16,zc+.42,col('#5c6d72'));bx(A-.11,A-.085,.95,1.12,zc+.0,zc+.03,ste);bar([-W+.06,.98,zc-h],[-W+.06,.98,zc+h],.016,ste,5);}
      /* ladder up to the berths at the aisle end, and the small table under the window with what people leave on it */
      {const zp=zc+h,x=A-.045;if(!one){for(const u of[.16,.44])bar([x,.5,zp-u],[x,U+.22,zp-u],.014,ste,near?8:4);for(let y=.62;y<U;y+=.27)bar([x,y,zp-.16],[x,y,zp-.44],.011,ste,near?6:4);}
        pd(W-.36,W-.01,.63,.655,zc-.19,zc+.19,col('#c5d2dc'),.01,1);bar([W-.05,.63,zc],[W-.05,.36,zc],.014,ste,4);const q=rnd(k*3+9);if(q<.75){const z=zc+(q-.4)*.3,X=W-.13;bar([X,.655,z],[X,.83,z],.034,col('#a9cbdd'),near?10:5);bar([X,.83,z],[X,.875,z],.016,col('#a9cbdd'),near?8:4);bar([X,.875,z],[X,.895,z],.018,col('#2c6fb0'),near?8:4);}if(near){bar([W-.24,.655,zc+.1],[W-.24,.735,zc+.1],.027,col('#f2efe6'),10);pd(W-.33,W-.2,.656,.672,zc-.14,zc-.02,col('#c4543c'),.004,1);}}}
    return{b:fine==null?trim(lit(b,F,1.5,W),1.66):lit(b,F,1.5,W),ST,F,s1,wy:[1.93,2.64],X:W};}

  /* the space behind the coach doors, right across the coach: steel floor, white panels, lamps, and the way round the corner to the berths. e: end */
  function porch(b,e){const F=1.232,T=3.2,A=10.2,E=10.995,z=v=>e*v,k=col('#dfe2df'),st=col('#a9b0b3'),q=(p,c,n,f)=>face(b,p,c,n,f),bx=(x0,x1,y0,y1,z0,z1,c)=>b.box(ID,x0,x1,y0,y1,...[z(z0),z(z1)].sort((a,c)=>a-c),c);
    /* floor with ribs and a yellow edge at both doors, ceiling with a lamp */
    q([[-1.6,F,z(A)],[1.6,F,z(A)],[1.6,F,z(E)],[-1.6,F,z(E)]],col('#777f83'),[0,1,0]);for(let i=-5;i<=5;i++)bx(i*.28-.012,i*.28+.012,F,F+.006,A+.03,E-.03,col('#9aa2a6'));for(const s of[1,-1]){const X=[s*1.5,s*1.6].sort((a,c)=>a-c);bx(...X,F,F+.012,A+.02,E-.01,col('#d9a81e'));q([[s*1.6,2.95,z(A)],[s*1.6,2.95,z(E)],[s*1.42,T,z(E)],[s*1.42,T,z(A)]],k,[-s,0,0],[.7,.7,.85,.85]);}
    q([[-1.42,T,z(A)],[1.42,T,z(A)],[1.42,T,z(E)],[-1.42,T,z(E)]],k,[0,-1,0],[.92,.92,.92,.92]);for(const s of[1,-1])bx(s*.8-.17,s*.8+.17,T-.03,T-.004,10.5,10.7,[1.6,1.56,1.4]);
    /* the wall towards the next coach, with its steel door */
    q([[-1.6,F,z(E)],[1.6,F,z(E)],[1.6,T,z(E)],[-1.6,T,z(E)]],k,[0,0,-e],[.72,.72,.95,.95]);bx(-.42,.42,F,3.0,E-.02,E-.004,st);bx(-.16,.16,2.05,2.72,E-.026,E-.02,col('#39474d'));bx(.24,.28,2.0,2.25,E-.05,E-.02,ste);
    /* the wall towards the berths: open in the middle, a short passage, and the glass door at its end */
    const w=.4,H=3.05,B0=9.25;for(const s of[1,-1]){q([[s*w,F,z(A)],[s*1.6,F,z(A)],[s*1.6,T,z(A)],[s*w,T,z(A)]],k,[0,0,e],[.72,.75,.95,.95]);q([[s*w,F,z(B0)],[s*w,F,z(A)],[s*w,H,z(A)],[s*w,H,z(B0)]],k,[-s,0,0],[.5,.68,.88,.65]);bx(...[s*w,s*(w+.035)].sort((a,c)=>a-c),F,H,A,A+.012,st);}
    q([[-w,H,z(A)],[w,H,z(A)],[w,T,z(A)],[-w,T,z(A)]],k,[0,0,e]);q([[-w,F,z(B0)],[w,F,z(B0)],[w,F,z(A)],[-w,F,z(A)]],col('#777f83'),[0,1,0],[.6,.6,.9,.9]);q([[-w,H,z(B0)],[w,H,z(B0)],[w,H,z(A)],[-w,H,z(A)]],k,[0,-1,0],[.6,.6,.8,.8]);q([[-w,F,z(B0)],[w,F,z(B0)],[w,H,z(B0)],[-w,H,z(B0)]],st,[0,0,e],[.7,.7,.8,.8]);bx(-.27,.27,1.9,2.9,B0+.004,B0+.01,col('#4a5c62'));
    /* grab bars, a notice, the red alarm handle */
    for(const s of[1,-1]){rod(b,[s*1.45,1.6,z(E-.05)],[s*1.45,2.6,z(E-.05)],.016,ste,6);bx(...[s*.75,s*1.0].sort((a,c)=>a-c),2.25,2.43,E-.012,E-.004,col('#2458a0'));bx(...[s*.62,s*.72].sort((a,c)=>a-c),2.5,2.56,A+.004,A+.03,col('#c0281e'));}}

  /* the outside door of a red coach, hung at z=0 and running to dir*.785: one flush red leaf, a tall narrow window in black rubber, handle and lock */
  function leafIn(dir,side){const o=new B(),red=col('#bd3a2c'),blk=col('#0d0e10'),Y0=1.232,Y1=2.95,L=.783,S=side,X=(a,c)=>S>0?[a,c]:[-c,-a],Z=(a,c)=>dir>0?[a,c]:[-c,-a],bx=(x0,x1,y0,y1,z0,z1,k)=>o.box(ID,...X(x0,x1),y0,y1,...Z(z0,z1),k),flat=(P,x,k,n)=>{for(let i=1;i<P.length-1;i++){const V=p=>[S*x,p[1],dir*p[0]],a=V(P[0]),b=V(P[i]),c=V(P[i+1]),cr=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]);cr*n>0?o.tri(a,b,c,k,[n,0,0]):o.tri(a,c,b,k,[n,0,0]);}};
    bx(-.02,.012,Y0,Y1,0,L,red);
    /* rubber seal all the way round, then the red panel a little proud of it */
    flat(rrc(.004,L-.004,Y0+.004,Y1-.004,.05,3),.014,blk,S);flat(rrc(.03,L-.03,Y0+.03,Y1-.03,.045,3),.019,red,S);
    const c=L*.53,w=.165;flat(rrc(c-w-.032,c+w+.032,1.985,2.735,.1,5),.023,blk,S);flat(rrc(c-w,c+w,2.017,2.703,.075,5),.026,col('#2a393c'),S);flat([[c-w+.03,2.05],[c-w+.1,2.05],[c+w-.05,2.67],[c+w-.13,2.67]],.0275,col('#53686b'),S);
    /* handle in its steel cup on the closing side, key lock, hinges, two small plates */
    flat(rrc(L-.155,L-.065,1.72,1.94,.025,3),.022,col('#8b9296'),S);rod(o,[S*.045,1.75,dir*(L-.11)],[S*.045,1.91,dir*(L-.11)],.011,col('#d9dee1'),8);for(const y of[1.75,1.91])rod(o,[S*.02,y,dir*(L-.11)],[S*.045,y,dir*(L-.11)],.009,col('#d9dee1'),6);flat(rrc(L-.135,L-.085,1.62,1.67,.024,3),.022,col('#c9ced1'),S);
    for(const y of[1.5,2.1,2.75])bx(.01,.034,y-.06,y+.06,.004,.034,col('#7a2a22'));bx(.015,.022,1.86,1.93,.12,.25,col('#e9e7df'));bx(.015,.022,1.33,1.37,.27,.52,col('#d8b43a'));
    /* inside face: white, with its own window and bar */
    flat(rrc(.02,L-.02,Y0+.02,Y1-.02,.04,3),-.024,col('#d9dcd9'),-S);flat(rrc(c-w,c+w,2.017,2.703,.075,5),-.027,col('#6f8488'),-S);for(const y of[2.18,2.36,2.54])rod(o,[-S*.035,y,dir*(c-w)],[-S*.035,y,dir*(c+w)],.007,ste,5);rod(o,[-S*.05,1.8,dir*.15],[-S*.05,1.8,dir*(L-.15)],.012,ste,6);
    return o;}

  function busIn(fine=null){const b=new B(),ST=[],F=1.03,W=1.2,wl=col('#b4d0bd'),cr=col('#ece4cc'),red=col('#a52c30'),dk=shade(red,.62),blk=col('#1d1f22'),gr=col('#8b9296'),fr=col('#9aa39c'),TOP=2.74;
    const bx=(x0,x1,y0,y1,z0,z1,k)=>b.box(ID,x0,x1,y0,y1,z0,z1,k),WZ=[4.665,3.79,2.93,2.05,1.18,.32,-.56,-1.42,-2.29,-3.17],zb=WZ.map((z,i)=>i?(WZ[i-1]+z)/2:5.47).concat(-3.7),near=z=>fine!=null&&Math.abs(z-fine)<1.9;
    /* ribbed floor with the step well left open, mint-green sides with sliding windows, cream roof */
    const Q=(x0,x1,z0,z1)=>face(b,[[x0,F,z0],[x1,F,z0],[x1,F,z1],[x0,F,z1]],col('#54595b'),[0,1,0]);Q(-W,W,-3.86,5.46);Q(-.42,W,-5.2,-3.86);for(let i=-3;i<=3;i++)bx(i*.09-.012,i*.09+.012,F,F+.006,-3.8,4.6,col('#777d7f'));
    for(const s of[1,-1]){WZ.forEach((z,i)=>{const nr=near(z);wall(b,s,W,zb[i+1],zb[i],F,TOP,[z-.37,z+.37,1.56,2.36],wl,fr,nr,.04);
        /* two sliding panes in steel frames, and a guard bar */const x=s*(W+.02);b.box(ID,x-.008,x+.008,1.56,2.36,z-.012,z+.018,fr);b.box(ID,x-.008,x+.008,1.56,1.585,z-.37,z+.37,fr);b.box(ID,x-.008,x+.008,2.335,2.36,z-.37,z+.37,fr);for(const y of[1.74,1.88])rod(b,[s*(W+.004),y,z-.37],[s*(W+.004),y,z+.37],.007,ste,nr?6:4);});
      face(b,[[s*W,TOP,-5.1],[s*W,TOP,5.46],[s*.82,2.87,5.46],[s*.82,2.87,-5.1]],cr,[0,-1,0],[1,1,1.1,1.1]);
      /* front part of the sides: driver's door and windows on the right, the doorway on the left */
      const q=(a,c,y,t)=>face(b,[[s*W,y,a],[s*W,y,c],[s*W,t,c],[s*W,t,a]],wl,[-s,0,0]);if(s>0){q(-4.1,-3.7,F,TOP);q(-4.93,-4.1,F,1.62);q(-4.93,-4.1,2.34,TOP);q(-4.93,-4.64,1.62,2.34);}else{q(-3.86,-3.7,F,TOP);q(-5.1,-3.86,2.52,TOP);}
      /* luggage rack of steel tubes, grab rail with posts */
      for(const x of[.84,.96,1.08])rod(b,[s*x,2.5,-3.4],[s*x,2.5,5.2],.011,ste,4);for(let z=-3.3;z<5.2;z+=1.74){rod(b,[s*.84,2.5,z],[s*1.19,2.46,z],.012,ste,4);rod(b,[s*.84,2.5,z],[s*.84,2.86,z],.01,ste,4);}
      rod(b,[s*.34,2.72,-3.6],[s*.34,2.72,4.4],.015,ste,near(0)?8:5);for(let z=-3.0+(s>0?0:.87);z<4.3;z+=1.74)rod(b,[s*.34,F,z],[s*.34,2.86,z],.016,ste,5);}
    face(b,[[-.82,2.87,-5.1],[.82,2.87,-5.1],[.82,2.87,5.46],[-.82,2.87,5.46]],cr,[0,-1,0],[1.12,1.12,1.12,1.12]);for(const z of[-2.4,.4,3.2])bx(-.06,.06,2.835,2.868,z-.4,z+.4,[1.6,1.55,1.4]);for(let z=-4.6;z<5.3;z+=.87)bx(-1.0,1.0,2.845,2.865,z-.015,z+.015,shade(cr,.8));
    /* back wall round the two rear windows */
    {const z=5.46,q=(a,c,y,t)=>face(b,[[a,y,z],[c,y,z],[c,t,z],[a,t,z]],wl,[0,0,-1]);q(-W,W,F,1.6);q(-W,W,2.3,2.87);q(-W,-.85,1.6,2.3);q(.85,W,1.6,2.3);q(-.03,.03,1.6,2.3);}
    /* one seat place: thick red rexine cushion and high back, steel handle on top */
    const seat=(x0,x1,z)=>{const n=near(z)?4:1,w=x1-x0;pad(b,x0+.006,x1-.006,F+.36,F+.47,z-.27,z+.17,red,.045,n);
      const L=(a,c,t,m)=>{const P=[[z+.15+a*.13,F+.44+a*.76],[z+.15+c*.13,F+.44+c*.76],[z+.15+c*.13+t,F+.44+c*.76],[z+.15+a*.13+t,F+.44+a*.76]];ext(b,'x',P,x0+m,x1-m,red);};L(0,.68,.085,.008);L(.68,.92,.08,.03);L(.92,1,.065,.07);
      if(n>1){for(const x of[x0+w/3,x0+2*w/3])for(const d of[-.004,.088]){const p=[[z+.15+d,F+.5],[z+.24+d,F+.94]];b.box(ID,x-.003,x+.003,p[0][1],p[0][1]+.001,p[0][0],p[0][0]+.002,dk);face(b,[[x-.003,p[0][1],p[0][0]],[x+.003,p[0][1],p[0][0]],[x+.003,p[1][1],p[1][0]],[x-.003,p[1][1],p[1][0]]],dk,[0,0,1]);}}};
    const bench=(x0,x1,z,m)=>{const w=(x1-x0)/m,r=near(z)?8:4;for(let i=0;i<m;i++){seat(x0+i*w,x0+(i+1)*w,z);ST.push([x0+(i+.5)*w,F+.47,z-.03,0]);}
      const T=F+1.23,zt=z+.33;for(const x of[x0+.04,x1-.04])rod(b,[x,F+.9,z+.3],[x,T,zt],.012,ste,r);rod(b,[x0+.04,T,zt],[x1-.04,T,zt],.014,ste,r);for(const x of[x0+.05,x1-.05]){rod(b,[x,F,z-.2],[x,F+.36,z-.2],.014,ste,r);rod(b,[x,F,z+.12],[x,F+.36,z+.12],.014,ste,r);}rod(b,[x0+.05,F+.3,z-.2],[x1-.05,F+.3,z-.2],.014,ste,r);};
    WZ.slice(1).forEach(z=>{bench(.34,1.16,z,2);bench(-1.16,-.34,z,2);});bench(-1.16,1.16,4.78,5);
    /* driver's place: seat, big thin wheel, dark dash with dials, the engine cover next to it, gear lever, screen behind */
    const X=.72;pad(b,X-.24,X+.24,F+.36,F+.48,-4.42,-3.98,col('#3a332f'),.05,2);ext(b,'x',[[-4.0,F+.46],[-3.92,F+1.12],[-3.84,F+1.12],[-3.91,F+.44]],X-.23,X+.23,col('#3a332f'));bx(X-.1,X+.1,F,F+.36,-4.32,-4.08,blk);
    {const c=[X,F+.8,-4.78],R=.235,T=a=>[c[0]+Math.cos(a)*R,c[1]+Math.sin(a)*R*.5,c[2]+Math.sin(a)*R*-.87],m=16;for(let i=0;i<m;i++)rod(b,T(i/m*6.2832),T((i+1)/m*6.2832),.014,blk,5);for(const a of[.5,2.64,4.71])rod(b,c,T(a),.01,blk,4);rod(b,c,[X,F+.1,-5.05],.022,blk,6);}
    pad(b,-1.1,1.12,1.3,1.56,-5.32,-5.06,col('#2b2e31'),.05,2);for(const x of[X-.14,X,X+.14]){bx(x-.045,x+.045,1.45,1.54,-5.062,-5.055,col('#e8e6dc'));}pad(b,-.2,.36,F,F+.5,-5.08,-4.3,col('#6d5b4d'),.1,3);rod(b,[.38,F,-4.5],[.36,F+.62,-4.42],.012,ste,5);rod(b,[.36,F+.62,-4.42],[.36,F+.68,-4.415],.026,blk,6);
    bx(.42,W,F,F+.85,-3.73,-3.71,wl);for(const y of[F+.98,F+1.12,F+1.26])rod(b,[.42,y,-3.72],[W,y,-3.72],.012,ste,4);rod(b,[.42,F,-3.72],[.42,2.86,-3.72],.018,ste,6);
    bx(-W,-.45,F,F+.85,-3.76,-3.74,wl);rod(b,[-.45,F,-3.75],[-.45,2.86,-3.75],.018,ste,6);rod(b,[-W,F+1.0,-3.75],[-.45,F+1.0,-3.75],.014,ste,5);
    /* the steps behind the door */
    for(let i=0;i<2;i++){const x=-.44-(i+1)*.27,y=F-(i+1)*.24;bx(x-.02,x+.27,y-.03,y,-4.86,-3.87,col('#6a7073'));bx(x-.022,x-.012,y-.03,y+.004,-4.86,-3.87,col('#d9a81e'));bx(x+.262,x+.268,y,y+.24,-4.86,-3.87,shade(wl,.8));}for(const z of[-4.865,-3.865])face(b,[[-1.2,.5,z],[-.42,.5,z],[-.42,F,z],[-1.2,F,z]],shade(wl,.8),[0,0,1]);rod(b,[-1.12,1.0,-3.92],[-1.12,2.2,-3.92],.016,ste,6);
    /* the driver in khaki, and people on some of the seats */
    if(fine==null){const S=['#d8d3c6','#3f6fa3','#c5552f','#6a8f5a','#e0b13e','#7a4b86','#b7bcc2','#2f4a6b','#a83c52'],K=['#8d5a3c','#a06a48','#75482f','#b07c58'];sitter(b,X,F+.48,-4.16,col('#a48a5e'),col(K[0]),col('#1b1714'),col('#96804f'),1);ST.forEach((q,i)=>{if(rnd(i*1.7+4)<.36)sitter(b,q[0],q[1],q[2],col(S[rnd(i+2)*S.length|0]),col(K[rnd(i+31)*K.length|0]),col(rnd(i+9)<.15?'#8d8a86':'#1b1714'),col(['#2b3240','#4a4540','#55606b'][rnd(i+77)*3|0]));});}
    return{b:fine==null?trim(lit(b,F,1.2,W),1.4,z=>z<-3.6):lit(b,F,1.2,W),ST,F,s1:0,wy:[1.56,2.36],X:W};}
  /* the panes of the windows next to the seat: soft glints of light, and raindrops for wet weather */
  function panes(L,X,y0,y1,w,zo){const g=new B(),d=new B();for(const c of L){const z=c-zo,x=X-.03,Z=(t,h)=>[x,lerp(y0,y1,h),z+w*(t-.5)];for(const[t,e,k]of[[.62,.1,.5],[.75,.035,.36]])g.quad(Z(t,0),Z(t+e,0),Z(t+e+.16,1),Z(t+.16,1),[k,k,k],[-1,0,0]);
      for(let i=0;i<70;i++){const u=z+(rnd(i+c*9)-.5)*w,v=y0+rnd(i*3.1+5)*(y1-y0),l=.012+rnd(i*7.7)*.05,e=.0028+rnd(i*1.9)*.003,k=.5+rnd(i*5.3)*.4;for(const o of[0,y1-y0])d.quad([x-.004,v+o,u],[x-.004,v+o,u+e],[x-.004,v+o+l,u+e+l*.5],[x-.004,v+o+l,u+l*.5],[k,k,k],[-1,0,0]);}}return{g,d};}
  /* the free seats next to the aisle of the bus, [x, z]: where new passengers sit down. The same order and the same chance as in busIn */
  const freeSeats=()=>{const o=[];let i=0;for(const z of[3.79,2.93,2.05,1.18,.32,-.56,-1.42,-2.29,-3.17])for(const x of[.545,.955,-.955,-.545]){if(rnd(i*1.7+4)>=.36&&Math.abs(x)<.6)o.push([x,z]);i++;}return o;};
  return{coachIn,busIn,leafIn,porch,panes,freeSeats};}
