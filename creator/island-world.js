/* A single coastal work campus. World coordinates: x east, y up, z south. */
(() => {
  'use strict';
  const faces = [], anchors = {}, TAU = Math.PI * 2;
  let seed = 89153, place;
  const random = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  const mod = (c, k) => '#' + [1,3,5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(c.slice(i,i+2),16)*k))).toString(16).padStart(2,'0')).join('');
  const face = (v, c) => { if (v.length >= 3) faces.push(place ? {v,c,id:place} : {v,c}); };
  const p = (x,y,z) => [x,y,z];
  const mix = (a,b,t) => a.map((n,i)=>n+(b[i]-n)*t);
  const hue = {
    rock:'#628489', shale:'#456975', sand:'#e7c696', meadow:'#9bc58a', trail:'#e3c18d',
    cream:'#f1e4c9', white:'#fff0ce', coral:'#ca684f', ox:'#aa5145', yellow:'#e5b963',
    patina:'#528981', roof:'#476a75', glass:'#477386', iron:'#345764', wood:'#aa7955',
    pine:'#427966', pine2:'#5c9174', boat:'#c96b50'
  };
  let pose = [0,0,0,0];
  function local(x,y,z) {
    const [ox,oy,oz,a] = pose, s = Math.sin(a), c = Math.cos(a);
    return [ox + c*x - s*z, oy+y, oz + s*x + c*z];
  }
  const lf = (pts,c) => face(pts.map(q=>local(...q)),c);
  function at(x,y,z,a,fn) {
    const old = pose, q = local(x,y,z); pose = [...q,old[3]+a]; fn(); pose = old;
  }
  function box(x,y,z,w,h,d,c,top) {
    const l=x-w/2,r=x+w/2,b=z-d/2,f=z+d/2,u=y+h;
    lf([[l,y,f],[r,y,f],[r,u,f],[l,u,f]],mod(c,.95));
    lf([[r,y,f],[r,y,b],[r,u,b],[r,u,f]],mod(c,.81));
    lf([[r,y,b],[l,y,b],[l,u,b],[r,u,b]],mod(c,.83));
    lf([[l,y,b],[l,y,f],[l,u,f],[l,u,b]],mod(c,1.04));
    lf([[l,u,b],[r,u,b],[r,u,f],[l,u,f]],top||mod(c,1.09));
  }
  function ring(x,y,z,rx,rz,n,phi=0) {
    return Array.from({length:n},(_,i)=>[x+rx*Math.cos(i*TAU/n+phi),y,z+rz*Math.sin(i*TAU/n+phi)]);
  }
  function localBands(x,z,rows,n,colors,phi=0,cap=true) {
    let a = null;
    rows.forEach(([y,rx,rz],j)=>{
      const b=ring(x,y,z,rx,rz===undefined?rx:rz,n,phi);
      if (a) for(let i=0;i<n;i++) {
        const k=(i+1)%n, tone=.94+.13*Math.cos((i+.5)*TAU/n+phi-2.7);
        const v=rx===0 ? [a[i],a[k],b[i]] : [a[i],a[k],b[k],b[i]];
        lf(v,mod(colors[j-1]||colors[0],tone));
      }
      if(j===rows.length-1 && rx>0 && cap) lf(b,mod(colors[Math.max(0,j-1)]||colors[0],1.09));
      a=b;
    });
  }
  const cyl=(x,y,z,r,h,c,n=8,r2=r)=>localBands(x,z,[[y,r],[y+h,r2]],n,[c],.20);
  function gable(x,y,z,w,d,wallH,rise,wall,roof){
    box(x,y,z,w,wallH,d,wall);
    const top=y+wallH,z1=z-d/2,z2=z+d/2;
    for (const z0 of [z1,z2]) lf([[x-w/2,top,z0],[x+w/2,top,z0],[x,top+rise,z0]],mod(wall,z0===z2?.97:.85));
    const l=x-w/2-.09,r=x+w/2+.09,b=z1-.10,f=z2+.10,u=top+rise+.04;
    lf([[l,top,b],[x,u,b],[x,u,f],[l,top,f]],mod(roof,1.10));
    lf([[x,u,b],[r,top,b],[r,top,f],[x,u,f]],mod(roof,.83));
    box(x,u-.018,z,.065,.044,d+.22,mod(roof,1.18));
  }
  function base(x,y,z,w,d){
    box(x,y+.008,z,w+.14,.12,d+.14,'#889388','#a9ae98');
    box(x,y+.13,z,w,.09,d,'#d9c8a9');
  }
  function windows(xs,y,z,w=.27,h=.36) {
    xs.forEach(x=>{
      box(x,y,z,w,h,.035,hue.glass);
      box(x,y-.04,z+.018,w+.08,.055,.075,hue.white);
    });
  }
  function flag(x,y,z,dir=1){
    cyl(x,y,z,.035,.68,'#715e48',5);
    lf([[x,y+.64,z],[x+.48*dir,y+.51,z+.05],[x,y+.39,z]],hue.coral);
  }

  // The six buildings keep their original foundations; between them is one rolling site.
  const districts = {
    fab:   {x:-5.85,z:-1.70,y:1.28,rx:3.47,rz:2.67,t:.16,grass:'#9abd86'},
    memory:{x:-.90,z:-4.00,y:2.02,rx:3.78,rz:2.60,t:.47,grass:'#9fbd88'},
    studio:{x:5.45,z:-2.40,y:1.39,rx:3.21,rz:2.62,t:.71,grass:'#a5c78b'},
    school:{x:-3.75,z:2.60,y:1.00,rx:3.12,rz:2.45,t:.14,grass:'#a5c48e'},
    apps:  {x:1.25,z:4.62,y:.63,rx:3.02,rz:2.10,t:.39,grass:'#b0c88c'},
    audio: {x:6.15,z:2.65,y:.95,rx:2.35,rz:2.03,t:.27,grass:'#9fc38c'}
  };
  // One perimeter, drawn clockwise from the headland. Between the coves every
  // radial section shares vertices all the way to the commons: no nested island shells.
  const coastline=[[9.00,-.35],[8.46,1.10],[8.71,2.52],[8.14,3.98],[6.62,4.69],
    [5.06,4.44],[3.72,5.25],[2.99,6.12],[1.33,6.50],[-.47,6.32],[-1.88,5.45],
    [-3.34,5.11],[-4.73,5.24],[-6.06,4.45],[-6.89,3.32],[-7.04,1.83],
    [-8.31,1.00],[-9.12,-.14],[-9.31,-1.69],[-8.75,-3.04],[-7.44,-3.76],
    [-5.64,-4.14],[-4.20,-4.71],[-2.81,-6.12],[-.96,-6.56],[.74,-6.24],
    [2.28,-5.30],[3.86,-4.74],[5.41,-5.02],[6.98,-4.61],[8.27,-3.59],[8.65,-2.14]];
  const perimeter=coastline.flatMap(([x,z],i)=>{
    const b=coastline[(i+1)%coastline.length],m=.5+.09*Math.sin(i*1.77),push=.014*Math.cos(i*1.63);
    return [[x,z],[(x+(b[0]-x)*m)*(1+push),(z+(b[1]-z)*m)*(1+push)]];
  });
  const shelves=Object.values(districts), limit01=t=>Math.max(0,Math.min(1,t));
  function relief(x,z){
    let h=0,total=0;
    for(const d of shelves){
      const dx=(x-d.x)/(d.rx*.58),dz=(z-d.z)/(d.rz*.66),q=Math.hypot(dx,dz);
      if(q<=.93)return d.y;
      const weight=1/((q-.92)**2+.002); h+=d.y*weight;total+=weight;
    }
    return h/total;
  }
  const rings=[0,.10,.20,.30,.40,.50,.60,.69,.77,.84,.89,.93,.966,.985,1.0,1.022];
  const sweep=rings.map((r,j)=>perimeter.map(([a,b])=>{
    const x=a*r,z=b*r,y=relief(x,z),k=j>=10?[.99,.91,.64,.27,.11,.015][j-10]:1;
    return [x,y*k,z];
  }));
  function tone(a,b,c,base,noise) {
    const ux=b[0]-a[0],uz=b[2]-a[2],uy=b[1]-a[1],vx=c[0]-a[0],vz=c[2]-a[2],vy=c[1]-a[1];
    const det=ux*vz-uz*vx;
    const dx=Math.abs(det)>.0001?(uy*vz-vy*uz)/det:0,dz=Math.abs(det)>.0001?(ux*vy-vx*uy)/det:0;
    return mod(base,.996+Math.max(-.105,Math.min(.075,dx*.14+dz*.11))+noise);
  }
  for(let j=0;j<sweep.length-1;j++){
    const a=sweep[j],b=sweep[j+1];
    for(let i=0;i<perimeter.length;i++){
      const n=(i+1)%perimeter.length, top=j<11;
      const meadow=(a[i][1]+b[n][1])*.5;
      const greens=meadow>1.65?'#9eb884':meadow>1.23?'#a4bf89':meadow>.95?'#abc58b':'#b1c88d';
      const clr=top?greens:['#97ab81','#869888','#c0b49a','#e3cda4'][j-11];
      const paint=(v)=>face(v,tone(...v,clr,.009*Math.sin(i*19+j*7.4)));
      paint([a[i],b[i],b[n]]);
      if(j)paint([a[i],b[n],a[n]]);
      if(j===sweep.length-2&&i%5<3){
        const m=mix(b[i],b[n],.09),v=mix(b[i],b[n],.91);
        const outer=q=>[q[0]*1.009,.013,q[2]*1.011];
        face([m,v,outer(v),outer(m)],'#dce8ce');
      }
    }
  }
  // Sample the emitted mesh, not an approximation; roads can then hug either slope.
  const groundCells=new Map(),cell=(x,z)=>Math.floor(x)*64+Math.floor(z);
  for(const f of faces)for(let j=1;j<f.v.length-1;j++){
    const tri=[f.v[0],f.v[j],f.v[j+1]],xs=tri.map(p=>p[0]),zs=tri.map(p=>p[2]);
    for(let i=Math.floor(Math.min(...xs));i<=Math.floor(Math.max(...xs));i++)
      for(let k=Math.floor(Math.min(...zs));k<=Math.floor(Math.max(...zs));k++){
        const key=cell(i,k);if(!groundCells.has(key))groundCells.set(key,[]);groundCells.get(key).push(tri);
      }
  }
  function groundAt(x,z){
    let high=0;
    for(const [a,b,c] of groundCells.get(cell(x,z))||[]){
      const den=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);
      if(Math.abs(den)<.00001) continue;
      const u=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/den;
      if(u<0||u>1)continue;
      const v=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/den;
      if(v<0||v+u>1)continue;
      high=Math.max(high,a[1]*u+b[1]*v+c[1]*(1-u-v));
    }
    return high;
  }
  function detailIsland(id,dx,dz,rot,fn){
    const d=districts[id]; place=id;
    at(d.x+dx,d.y+.01,d.z+dz,rot,fn); place=undefined;
  }
  function anchor(id,x,y,z){ anchors[id]=local(x,y,z); }

  // Cleanroom: long pitched monitor roofs, a glass observation room and two stepped utility stacks.
  detailIsland('fab',-.05,-.10,-.18,()=>{
    base(0,0,0,2.95,1.65);
    box(0,.22,0,2.86,1.12,1.56,'#dacfb4');
    box(0,.41,.81,2.84,.12,.08,'#a3aea0');
    for(let i=0;i<3;i++){
      const a=-1.42+i*.95,b=a+.95,u=1.36;
      lf([[a,u,-.85],[b,u+.46,-.85],[b,u+.46,.85],[a,u,.85]],mod(hue.patina,1+i*.014));
      lf([[b,u,.85],[b,u+.46,.85],[b,u+.46,-.85],[b,u,-.85]],'#547587');
      lf([[a,u,.85],[b,u,.85],[b,u+.46,.85]],'#e5d7b6');
    }
    windows([-1.07,-.63,-.19,.25,.69,1.13],.69,.795,.32,.41);
    box(-.97,.23,.96,.46,.54,.32,hue.roof);
    box(-.97,.76,1.01,.70,.075,.44,hue.patina);
    for (const [x,r,h] of [[-.94,.18,2.39],[-.35,.13,2.00]]) {
      localBands(x,-.75,[[1.25,r*1.17],[1.37,r*1.17],[1.37,r],[h-.34,r*.87],[h-.17,r*.87],[h-.14,r],[h,r]],8,['#798787','#d4c9aa','#ac9b80','#c97555','#ecdbb5','#73807c']);
    }
    anchor('fab',.04,2.03,.12);
  });
  // Observatory: stone plinth, sea-green faceted dome, and an external brass refractor.
  detailIsland('memory',-.12,-.05,-.18,()=>{
    localBands(0,0,[[.02,1.06],[.20,1.03],[.22,.91],[1.28,.91],[1.37,1]],12,['#a89c83','#f1dbb5','#e6ceaa','#c28462']);
    localBands(0,0,[[1.37,1],[1.49,1.01],[1.77,.91],[2.04,.68],[2.25,.4],[2.34,0]],12,['#416d70','#70a49a','#6a9c92','#7fa99a','#94b5a2']);
    cyl(0,2.31,0,.055,.25,hue.yellow,6);
    for(let i=0;i<8;i++){
      const a=i*TAU/8;at(.91*Math.sin(a),.34,.91*Math.cos(a),-a,()=>box(0,0,0,.23,.60,.05,hue.glass));
    }
    box(0,.21,.94,.46,.78,.08,'#6c7066');
    for(let i=0;i<3;i++) box(0,.015,1.46-i*.15,.83+i*.04,.07+i*.056,.18,'#c7bfa8');
    // Telescope on the terrace, tilted up and toward the east (visible from the arrival camera).
    cyl(1.34,.02,.36,.33,.15,hue.rock);
    cyl(1.34,.16,.36,.105,.48,hue.yellow,6);
    function tube(a,b,r,clr){
      const pts=t=>Array.from({length:8},(_,i)=>[t[0]-.45*r*Math.cos(i*TAU/8),t[1]+.90*r*Math.cos(i*TAU/8),t[2]+r*Math.sin(i*TAU/8)]);
      const aa=pts(a), bb=pts(b);
      aa.forEach((v,i)=>{const j=(i+1)%8;lf([v,aa[j],bb[j],bb[i]],mod(clr,.91+.13*Math.cos(i*TAU/8)));});lf(bb,'#526e77');
    }
    tube([1.00,.53,.36],[1.88,.97,.36],.105,'#cfb26e');tube([1.68,.87,.36],[1.96,1.01,.36],.15,hue.patina);
    anchor('memory',0,2.58,0);
  });
  // The atelier: a deep vermilion roof, a glazed maker's room and striped work awning.
  detailIsland('studio',-.05,-.04,.19,()=>{
    base(0,0,0,1.87,1.56); gable(0,.21,0,1.84,1.47,.96,.73,'#edc9a0',hue.coral);
    windows([-.54,.55],.54,.75,.32,.38);
    box(0,.23,.76,.41,.70,.08,'#587474');
    for(let i=0;i<7;i++){
      const x=-1.06+i*.30;
      lf([[x,1.23,.67],[x+.30,1.23,.67],[x+.30,.96,1.36],[x,.96,1.36]],i%2?'#e7d8b2':'#cf825b');
      lf([[x,.96,1.36],[x+.30,.96,1.36],[x+.30,.87,1.36],[x,.87,1.36]],i%2?'#dac9a7':'#ba7156');
    }
    for(const x of [-.98,.98]) box(x,.02,1.28,.06,.96,.06,hue.wood);
    gable(1.15,.14,-.17,.54,1.02,.68,.26,'#d6c6a9',hue.patina);
    box(.49,1.43,-.35,.27,.68,.26,'#ae8067');box(.49,2.11,-.35,.35,.08,.34,hue.cream);
    anchor('studio',0,2.16,-.02);
  });
  // Schoolhouse: blue slate, a bell/clock tower and a little orange pennant.
  detailIsland('school',-.18,-.10,-.12,()=>{
    base(-.06,0,0,1.98,1.25);
    gable(-.52,.22,-.02,.98,1.14,.86,.49,'#efdcaf',hue.roof);
    gable(.54,.22,-.02,.97,1.14,.86,.49,'#efdcaf',hue.roof);
    windows([-.77,-.32,.37,.79],.46,.57,.23,.32);
    box(.02,.22,.49,.63,1.36,.62,'#eddbb6');
    box(.02,1.57,.49,.72,.10,.70,'#bd9665');
    box(.02,1.67,.49,.57,.44,.55,hue.cream);
    const dial=(r,z)=>Array.from({length:12},(_,i)=>[.02+r*Math.sin(i*TAU/12),1.89+r*Math.cos(i*TAU/12),z]);
    lf(dial(.193,.773),hue.roof);lf(dial(.143,.778),hue.white);
    lf([[.010,1.88,.785],[.030,1.88,.785],[.044,2.00,.785],[.024,2.00,.785]],hue.iron);
    lf([[.010,1.90,.785],[.030,1.90,.785],[.111,1.847,.785],[.102,1.835,.785]],hue.iron);
    localBands(.02,.49,[[2.1,.56],[2.68,.055]],4,[hue.patina],Math.PI/4);flag(.02,2.62,.49);
    box(.02,.22,.81,.30,.67,.06,'#a57354');
    for(let i=0;i<3;i++)box(.02,.02,1.17-i*.11,.67,.065+i*.055,.13,'#c3ab8b');
    anchor('school',.02,2.88,.49);
  });
  // Three adjoining canal houses: different gables and glazing; an actual timber quay out front.
  detailIsland('apps',.00,-.15,-.08,()=>{
    base(0,0,0,2.28,1.12);
    for(const [x,clr,h,r] of [[-.72,'#b76850',1.22,'#895c51'],[0,'#d6aa66',1.50,'#67797e'],[.72,'#568d85',1.14,'#81574c']]){
      gable(x,.21,0,.68,.94,h,.40,clr,r);
      for(let y=.62;y<h+.04;y+=.49) windows([x-.17,x+.17],y,.485,.18,.23);
      box(x,.215,.49,.22,.36,.05,'#495f63');
      box(x,.21+h+.035,.493,.16,.17,.04,'#506c75');
      if(x===0)for(let k=0;k<3;k++)box(x,h+.18+k*.105,.49,.62-k*.17,.14,.075,clr);
    }
    for(const x of [-.70,.69])flag(x,1.75,-.30,.65);
    anchor('apps',0,2.17,0);
  });
  // The listening light: alternating masonry rings, glazed lantern room, cap and keeper's cottage.
  detailIsland('audio',.12,-.07,.15,()=>{
    localBands(.03,.02,[[.012,.68],[.14,.66],[.20,.53],[.89,.45],[1.26,.41],[1.80,.35],[2.03,.33],[2.10,.51],[2.20,.51],[2.22,.33],[2.59,.33],[2.62,.46],[2.92,.025]],10,
        ['#a9977d','#ded0ac','#f2e7ca','#c86b54','#efe1be','#c66c52','#b2b1a0','#41606a','#e8cf93','#f3b95d','#5f807d','#407572']);
    for(let i=0;i<8;i++){const a=i*TAU/8;cyl(.03+Math.cos(a)*.35,2.20,.02+Math.sin(a)*.35,.023,.41,'#496569',4);}
    cyl(.03,2.91,.02,.025,.22,hue.yellow,5);
    box(.03,.21,.51,.22,.47,.045,'#6b796e');
    box(.03,1.34,.40,.15,.22,.045,hue.glass);
    gable(-.85,.04,-.22,.67,.90,.50,.35,'#ebcca6',hue.coral);
    windows([-.86],.22,.237,.20,.21);
    anchor('audio',.03,3.10,.02);
  });

  // A walkable circuit instead of flying bridges. All lanes share the plaza;
  // the primary copper line joins discovery at the fab with memory and rollout.
  let walks=[];
  function lane(points,width,colors=[['#b59a6c',1],['#e1c79a',.84]]){
    let pts=points;
    for(let pass=0;pass<2;pass++){
      const s=[pts[0]];
      for(let i=1;i<pts.length;i++){
        const a=pts[i-1],b=pts[i];s.push(mix(a,b,.25),mix(a,b,.75));
      }
      s.push(pts[pts.length-1]);pts=s;
    }
    const route=[pts[0]];
    for(let i=1;i<pts.length;i++){
      const a=pts[i-1],b=pts[i],steps=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.27));
      for(let k=1;k<=steps;k++)route.push(mix(a,b,k/steps));
    }
    walks.push(route);
    const normals=route.map((p,i)=>{
      const a=route[Math.max(i-1,0)],b=route[Math.min(i+1,route.length-1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
      return [(a[1]-b[1])/d,(b[0]-a[0])/d];
    });
    colors.forEach(([clr,scale],layer)=>{
      const edge=(i,sgn)=>{
        const x=route[i][0]+sgn*normals[i][0]*width*.5*scale,z=route[i][1]+sgn*normals[i][1]*width*.5*scale;
        return [x,groundAt(x,z)+.020+layer*.010,z];
      };
      for(let i=1;i<route.length;i++)face([edge(i-1,-1),edge(i-1,1),edge(i,1),edge(i,-1)],clr);
    });
  }
  // Plated copper traces from the fab gate share the same junction as the
  // learning lane and harbour promenade. The warm inlay remains visible in 3D.
  const hub=[.12,.47],trunk=[['#94734e',1],['#e7c89a',.85],['#b77850',.15]];
  lane([[-6.66,-.48],[-5.74,-.11],[-4.12,-.56],[-2.90,-.49],[-1.57,.14],hub],.55,trunk);
  lane([hub,[-.17,-.55],[-.87,-1.17],[-1.10,-2.05],[-.82,-2.72]],.51,trunk);
  lane([hub,[1.52,.40],[2.94,-.39],[4.32,-1.09],[5.22,-.96]],.53,trunk);
  lane([hub,[-.81,1.31],[-1.73,2.67],[-2.44,3.24],[-3.72,3.72]],.45);
  lane([hub,[.89,1.36],[1.38,2.23],[2.58,2.86],[3.04,3.41],[2.92,4.82],[2.12,5.47],[1.16,5.49]],.47);
  lane([[3.04,3.41],[4.09,3.73],[4.87,3.65],[5.61,3.40],[6.32,3.39]],.45);
  function plaza(x,z,r){
    const layers=[[r,'#967956'],[r*.89,'#e0c190'],[r*.61,'#b07b56'],[r*.46,'#638983']];
    for(let i=0;i<layers.length;i++){
      const [radius,color]=layers[i],h=.055+i*.009,n=12,mid=[x,groundAt(x,z)+h,z];
      const v=Array.from({length:n},(_,k)=>{
        const a=k*TAU/n,xx=x+radius*Math.cos(a),zz=z+radius*Math.sin(a);
        return [xx,groundAt(xx,zz)+h,zz];
      });
      for(let k=0;k<n;k++)face([mid,v[k],v[(k+1)%n]],color);
    }
  }
  plaza(...hub,.64);plaza(3.04,3.41,.33);
  // Only the waterfront has a timber pier.
  function pier(a,b,width=.57,rail=true) {
    const dx=b[0]-a[0],dz=b[2]-a[2],len=Math.hypot(dx,dz),ang=-Math.atan2(dz,dx),steps=Math.ceil(len/.20);
    const height=t=>{
      const x=a[0]+dx*t,z=a[2]+dz*t,lx=-dz/len*width*.49,lz=dx/len*width*.49;
      return Math.max(a[1]+(b[1]-a[1])*t,.042+Math.max(groundAt(x,z),groundAt(x+lx,z+lz),groundAt(x-lx,z-lz)));
    };
    at(a[0],0,a[2],-ang,()=>{
      for(let i=0;i<steps;i++){
        const t=(i+.5)/steps,y=height(t);
        box(len*t,y-.105,0,len/steps*.977,.11,width,i%3===0?'#ab805b':'#c1976e');
      }
      const posts=Math.max(2,Math.ceil(len/.81));
      for(const side of [-1,1])for(let i=0;i<=posts;i++){
        const t=i/posts,y=height(t), xx=len*t, zz=side*width*.51;
        box(xx,.075,zz,.072,y+(rail?.24:.08)-.07,.072,'#8e7359');
        if(rail&&i<posts){
          const endY=height((i+1)/posts);
          lf([[xx,y+.19,zz],[xx+len/posts,endY+.19,zz],[xx+len/posts,endY+.235,zz],[xx,y+.235,zz]],'#b79c72');
        }
      }
    });
  }
  pier([1.16,groundAt(1.16,5.49)+.03,5.49],[1.16,.45,7.36],.66,false);
  pier([.15,.45,7.32],[2.20,.45,7.32],.40,false);

  // Small groves and garden accents occupy the overlooks, never the building footprints.
  function tree(x,y,z,s,broad=false){
    at(x,y,z,0,()=>{
      // Low contact colour grounds the tree in the meadow without a universal circular platform.
      lf(ring(.13,.009,.08,s*.37,s*.22,7,.2),'#87a67c');
      cyl(0,.012,0,.075*s,.48*s,'#926f54',5);
      const c=random()>.5?hue.pine2:hue.pine;
      if(broad) localBands(0,0,[[.34*s,.15*s],[.61*s,.44*s],[.97*s,.34*s],[1.18*s,.08*s]],7,[mod(c,.99),mod(c,1.12),mod(c,1.18)],.25);
      else {
        localBands(0,0,[[.27*s,.45*s],[1.08*s,.015*s]],7,[c],.16,false);
        localBands(-.026*s,0,[[.61*s,.32*s],[1.30*s,0]],7,[mod(c,1.08)],.46,false);
      }
    });
  }
  for(const [id,x,z,s,kind] of [
    ['fab',-7.75,-2.23,1.22],['fab',-7.22,-2.82,.78],['fab',-4.18,-2.54,.80,1],
    ['memory',-2.39,-5.24,1.37],['memory',-1.69,-5.53,1.12],['memory',.02,-5.57,.88],['memory',1.22,-4.63,1.21],
    ['studio',4.07,-3.42,1.10],['studio',4.46,-3.78,.76],['studio',6.97,-3.31,1.24,1],
    ['school',-5.63,2.17,.98,1],['school',-5.52,3.08,.76,1],['school',-2.21,2.03,.74],
    ['apps',-.04,3.86,.70,1],['apps',2.93,4.12,.66,1],['audio',6.96,1.82,.73],['audio',7.23,2.35,.58]
  ]) tree(x,groundAt(x,z)+.006,z,s,kind);
  function boulder(x,y,z,s,col){
    at(x,y,z,random(),()=>localBands(0,0,[[0,s*.60,s*.46],[s*.27,s*.55,s*.39],[s*.42,s*.26,s*.21]],5,[col,mod(col,1.05)],.1));
  }
  [[-8.67,.01,-.55,.62],[-8.38,.01,.03,.35],[-6.06,.02,4.96,.52],[-.82,.02,6.12,.37],[7.98,.02,3.90,.64],[8.46,.02,3.56,.37],[8.88,.016,-2.38,.53],[2.72,.016,-5.05,.41]].forEach(a=>boulder(...a,'#829391'));
  // Two tiny paper-sailed boats, each built from a tapered wooden hull.
  function sail(x,z,s,angle,color){
    at(x,.065,z,angle,()=>{
      const hull=[[-.42,.00,-.25],[-.15,.00,-.44],[.15,.00,-.42],[.30,.00,.16],[0,.00,.55],[-.29,.00,.18]].map(v=>[v[0]*s,v[1],v[2]*s]);
      const lip=hull.map(([u,v,w])=>[u*1.02,v+.13*s,w*1.035]);
      for(let i=0;i<hull.length;i++){const j=(i+1)%hull.length;lf([hull[i],hull[j],lip[j],lip[i]],i%2?hue.wood:hue.ox);} lf(lip,'#d4b083');
      cyl(0,.13*s,0,.026*s,1.02*s,'#896d51',5);
      lf([[0,1.11*s,0],[-.025*s,.30*s,0],[-.08*s,.32*s,.65*s]],color);
      lf([[.014*s,.95*s,-.02*s],[.025*s,.35*s,-.45*s],[.04*s,.28*s,-.04*s]],'#efd2a6');
      lf([[0,1.14*s,0],[.035*s,1.06*s,.22*s],[0,.99*s,0]],hue.coral);
    });
  }
  sail(2.81,6.91,.85,-.83,'#fcf1d0'); sail(-8.04,2.62,.60,.86,'#da9674');

  window.IslandWorld = {faces, anchors, waterY:0, terrain:{coastline, walks, heightAt:groundAt}};
})();
