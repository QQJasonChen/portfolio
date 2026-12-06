// These fictional public sculptures belong to the two guided editions, not the original island.
(() => {
  'use strict';
  const original=window.IslandWorld;
  if(!original||!document.body||!['engineering','creator'].includes(document.body.dataset.edition))return;
  const creator=document.body.dataset.edition==='creator', faces=[...original.faces], anchors={...original.anchors};
  const tau=Math.PI*2;
  const face=(v,c,id)=>{if(v.length>2)faces.push(id?{v,c,id}:{v,c})};
  const plus=(a,b)=>a.map((v,i)=>v+b[i]),minus=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,n)=>a.map(v=>v*n);
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit=a=>mul(a,1/Math.hypot(...a)),lt=(a,b,t)=>plus(a,mul(minus(b,a),t));
  const color=(a,b,t)=>{t=Math.min(1,Math.max(0,t));return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')};
  function pipe(a,b,r,c,id,n=7){
    const axis=unit(minus(b,a)),u=unit(cross(axis,Math.abs(axis[1])<.9?[0,1,0]:[1,0,0])),v=cross(axis,u);
    const ring=p=>Array.from({length:n},(_,i)=>plus(p,plus(mul(u,r*Math.cos(i*tau/n)),mul(v,r*Math.sin(i*tau/n)))));
    const x=ring(a),y=ring(b);for(let i=0;i<n;i++){const j=(i+1)%n;face([x[i],x[j],y[j],y[i]],color(c,'#f9edcc',(1+Math.sin((i+.5)*tau/n))*.07),id)}face(y,c,id);face(x,c,id);
  }
  function box(x,y,z,w,h,d,c,id){
    const A=[x-w/2,y,z-d/2],B=[x+w/2,y,z-d/2],C=[x+w/2,y,z+d/2],D=[x-w/2,y,z+d/2],up=p=>plus(p,[0,h,0]);
    face([A,B,up(B),up(A)],color(c,'#132b38',.23),id);face([B,C,up(C),up(B)],color(c,'#132b38',.13),id);
    face([C,D,up(D),up(C)],c,id);face([D,A,up(A),up(D)],color(c,'#e7d5ab',.08),id);
    face([up(A),up(B),up(C),up(D)],color(c,'#f5f0d7',.23),id);
  }
  // A wafer on a brass cradle: a glossy face with a real orientation flat;
  // dies at the edge end exactly at the bevel, instead of spilling into air.
  const cx=-6.03,cy=4.14,cz=-2.51,R=1.69;
  const U=unit([.995,.045,-.145]),V=unit([.006,.913,-.39]),N=unit(cross(U,V));
  const W=(u,v,t=0)=>plus([cx,cy,cz],plus(mul(U,u),plus(mul(V,v),mul(N,t))));
  const clip=(poly,x,y,b)=>{
    const q=[];if(!poly.length)return q;
    for(let i=0;i<poly.length;i++){const a=poly[i],z=poly[(i+1)%poly.length],j=x*a[0]+y*a[1]-b,k=x*z[0]+y*z[1]-b;
      if(j<=0)q.push(a);if((j<0&&k>0)||(j>0&&k<0)){const t=j/(j-k);q.push([a[0]+(z[0]-a[0])*t,a[1]+(z[1]-a[1])*t]);}}
    return q;
  };
  const outline=r=>clip(Array.from({length:48},(_,i)=>[r*Math.cos(tau*i/48),r*Math.sin(tau*i/48)]),.89,.456,r*.947);
  function diskTile(poly,c,t){if(poly.length>2)face(poly.map(p=>W(...p,t)),c,'fab')}
  const rim=outline(R),field=outline(R*.964);
  const shine=['#f1cb85','#a9c5b7','#7abac6','#5b717f','#738a9c','#cdbca5'];
  for(let i=0;i<rim.length;i++){const a=rim[i],b=rim[(i+1)%rim.length],f=shine[(Math.floor(i/6)+1)%shine.length];
    face([W(...a,0),W(...b,0),W(...b,-.115),W(...a,-.115)],f,'fab');
    const A=mul(a,.963),B=mul(b,.963);face([W(...a,.002),W(...b,.002),W(...B,.008),W(...A,.008)],color(f,'#fff9d2',.2),'fab');}
  diskTile(rim,'#344757',-.119);diskTile(field,'#172a46',.01);
  const tint=['#263c68','#335477','#3c7f93','#86c3b4','#d4c397','#b094ad','#736f9c','#4d587d'];
  function band(t){t=Math.max(0,Math.min(tint.length-1.0001,t));const i=Math.floor(t);return color(tint[i],tint[i+1],t-i)}
  const d=.40;
  for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
    const a=i*d+.045,b=j*d-.045;
    let q=clip(field,-1,0,-a);q=clip(q,1,0,a+d-.034);q=clip(q,0,-1,-b);q=clip(q,0,1,b+d-.034);if(q.length<3)continue;
    const tBand=3.30+2.27*(a*.63+b*.86);
    diskTile(q,color(band(tBand),((i+j)%3===0?'#dcd3cf':'#18394d'),(Math.sin(i*12+j*4)+1)*.056),.018);
    // Fine mask-registration marks on whole dies only. Broad color blocks remain readable on mobile.
    if(q.length===4&&Math.abs(q.reduce((v,p,k)=>v+p[0]*q[(k+1)%4][1]-p[1]*q[(k+1)%4][0],0))>.24&&((i-j)%3===0)){
      diskTile([[a+.055,b+.245],[a+.16,b+.245],[a+.16,b+.273],[a+.055,b+.273]],'#9ac4c3',.023);
    }
  }
  // Two articulated legs and a lower detent; visible from the back as well.
  for(const s of [-1,1]){
    const x=cx+s*.91;
    box(x,1.31,cz-.39,.37,.22,.59,'#5e7a7b','fab');
    pipe([x,1.50,cz-.44],W(s*1.12,-.57,-.15),.085,'#526776','fab');
    pipe([x,1.53,cz-.30],W(s*.48,-.89,-.14),.055,'#b59560','fab');
    pipe(W(s*1.11,-.59,-.20),W(s*1.11,-.59,-.025),.13,'#caa46a','fab',8);
  }
  // Pin ends at the chamfer above the real selectable sculpture.
  anchors.fab=W(.08,R+.12,.025);

  // Two copper rails and tiny contacts etched into the main elevated bridge decks.
  // Follow the existing rail top precisely: the original bridge crosses uneven slopes.
  function trace(a,b,c){
    const dx=b[0]-a[0],dz=b[1]-a[1],sq=dx*dx+dz*dz;
    const found=original.faces.filter(f=>!f.id&&f.c==='#b79c72'&&f.v.length===4).filter(f=>{
      const m=lt(f.v[0],f.v[1],.5),t=((m[0]-a[0])*dx+(m[2]-a[1])*dz)/sq;
      return t>-.005&&t<1.005&&Math.abs((m[0]-a[0])*dz-(m[2]-a[1])*dx)/Math.sqrt(sq)<.32;
    });
    for(const f of found){
      const A=plus(f.v[3],[0,.016,0]),B=plus(f.v[2],[0,.016,0]);
      pipe(A,B,.024,c,undefined,5);const middle=lt(A,B,.5);
      pipe(plus(middle,[0,-.013,0]),plus(middle,[0,.019,0]),.054,'#ffe2a3',undefined,7);
    }
  }
  trace([-3.51,-1.7],[-3.13,-3.35],'#68bbc0');trace([1.43,-3.04],[3.55,-1.50],'#68bbc0');
  trace([-5.80,-.25],[-5.22,1.65],'#b79762');trace([-1.91,2.87],[-.61,4.23],'#b79762');
  if(creator){
    // A small public-broadcast platform on the lighthouse grounds, rather than a seventh unrelated island.
    const x=6.98,z=3.35,y=1.0,id='broadcast';
    anchors[id]=[x,y+1.35,z];
    box(x,y,z,.77,.09,.58,'#b19268',id);
    for(const [a,b] of [[-.31,.19],[.32,.19],[.02,-.24]])pipe([x+a,y+.1,z+b],[x,y+.91,z],.043,'#3b5055',id,6);
    box(x,y+.9,z,.47,.30,.40,'#3a5261',id);
    pipe([x-.20,y+1.06,z+.05],[x-.46,y+1.06,z+.05],.136,'#a89876',id);
    for(const d of [-.11,.12])pipe([x+d,y+1.25,z+.02],[x+d,y+1.25,z+.16],.116,'#566b6c',id,8);
    box(x+.07,y+1.21,z-.12,.10,.08,.08,'#dc765b',id);
  }
  window.IslandWorld={...original,faces,anchors};
})();
