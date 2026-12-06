/* Tiny orthographic diorama renderer. No remote fonts, models, or graphics libraries. */
(() => {
  "use strict";
  const TAU = Math.PI * 2, elevation = 0.565;
  const up = Math.sin(elevation), across = Math.cos(elevation);
  const limit = (v, min, max) => Math.min(max, Math.max(min, v));
  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function rgb(css) {
    let s = css.replace("#", "");
    if (s.length === 3) s = [...s].map(x => x + x).join("");
    const n = parseInt(s, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mesh(world) {
    const vertices = [], tris = [], separate = new Map(), packed = [];
    const ids = [null, ...Object.keys(world.anchors)];
    for (const f of world.faces) {
      if (!Array.isArray(f.v) || f.v.length < 3) continue;
      const color = rgb(f.c), id = ids.indexOf(f.id) > 0 ? ids.indexOf(f.id) : 0;
      const vv = f.v.map(v => {
        const key = v.join("|");
        if (!separate.has(key)) { separate.set(key, vertices.length); vertices.push(v); }
        return separate.get(key);
      });
      for (let k = 1; k < vv.length - 1; k++) {
        const ix = [vv[0], vv[k], vv[k + 1]];
        tris.push({ ix, id, color });
        for (const i of ix) packed.push(...vertices[i], ...color.map(v => v/255), id);
      }
    }
    return {vertices,tris,ids,packed:new Float32Array(packed)};
  }

  // WebGL gives roofs, trees and terrain real per-pixel occlusion, from every angle.
  // The equivalent CPU depth buffer below is for offline previews or disabled GPUs.
  function gpu(data) {
    const el = document.createElement("canvas");
    const gl = el.getContext("webgl",{alpha:true,antialias:true,premultipliedAlpha:true,depth:true,stencil:false});
    if (!gl) return null;
    const program = gl.createProgram(), shaders = [];
    function shader(type, source) {
      const s = gl.createShader(type);
      gl.shaderSource(s, source); gl.compileShader(s);
      if (!gl.getShaderParameter(s,gl.COMPILE_STATUS)) return false;
      gl.attachShader(program,s); shaders.push(s); return true;
    }
    if (!shader(gl.VERTEX_SHADER,[
      "attribute vec3 p; attribute vec3 c; attribute float id;",
      "uniform vec3 right, top, toward; uniform vec2 scale, offset; uniform float selected;",
      "varying lowp vec3 color;",
      "void main(){ gl_Position=vec4(vec2(dot(p,right),dot(p,top))*scale+offset, -dot(p,toward)/96.0, 1.0);",
      "float picked=1.0-step(0.25,abs(id-selected));",
      "color=mix(c,min(vec3(1.),c*1.04+vec3(.025,.013,.0)),picked); }"
    ].join("\n")) || !shader(gl.FRAGMENT_SHADER,"precision mediump float; varying lowp vec3 color; void main(){gl_FragColor=vec4(color,1.);}")) return null;
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b);
    gl.bufferData(gl.ARRAY_BUFFER,data.packed,gl.STATIC_DRAW);
    for (const [name,n,start] of [["p",3,0],["c",3,3],["id",1,6]]) {
      const loc = gl.getAttribLocation(program,name);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,n,gl.FLOAT,false,28,start*4);
    }
    const u = Object.fromEntries(["right","top","toward","scale","offset","selected"].map(k=>[k,gl.getUniformLocation(program,k)]));
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    return {
      paint(ctx, w, h, pixelRatio, view, chosen) {
        if (gl.isContextLost()) return false;
        const width = Math.max(1,Math.round(w*pixelRatio)), height = Math.max(1,Math.round(h*pixelRatio));
        if (el.width !== width || el.height !== height) { el.width = width; el.height = height; }
        gl.viewport(0,0,width,height);
        gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.uniform3fv(u.right,view.right); gl.uniform3fv(u.top,view.top); gl.uniform3fv(u.toward,view.toward);
        gl.uniform2f(u.scale,2*view.s/w,2*view.s/h);
        gl.uniform2f(u.offset,2*view.cx/w-1,1-2*view.cy/h);
        gl.uniform1f(u.selected,chosen || -2);
        gl.drawArrays(gl.TRIANGLES,0,data.packed.length/7);
        ctx.drawImage(el,0,0,w,h); return true;
      },
      dispose() {
        gl.deleteBuffer(b); shaders.forEach(s=>gl.deleteShader(s)); gl.deleteProgram(program);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      }
    };
  }
  const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  function frame(vertices,w,h,yaw,zoom) {
    const a = Math.sin(yaw), b = Math.cos(yaw);
    const right = [b,0,-a], top = [-a*up,across,-b*up], toward = [a*across,up,b*across];
    let left=Infinity, rightmost=-Infinity, bottom=Infinity, upper=-Infinity;
    for (const v of vertices) {
      const x=dot(v,right), y=dot(v,top);
      left=Math.min(left,x); rightmost=Math.max(rightmost,x); bottom=Math.min(bottom,y); upper=Math.max(upper,y);
    }
    const s = Math.min(w*.93/Math.max(1,rightmost-left),h*.84/Math.max(1,upper-bottom))*zoom;
    return {right,top,toward,s,cx:w*.5-(rightmost+left)*s*.5,cy:h*.51+(upper+bottom)*s*.5};
  }
  function project(v,f) { return [f.cx+dot(v,f.right)*f.s,f.cy-dot(v,f.top)*f.s,dot(v,f.toward)]; }
  function cpuRaster(canvas,ctx,w,h,pixelRatio,data,projected,chosen) {
    const d = Math.min(pixelRatio,1.5);
    canvas.width = Math.max(1,Math.round(w*d)); canvas.height = Math.max(1,Math.round(h*d));
    const c = canvas.getContext("2d"), W=canvas.width, H=canvas.height, dest=c.createImageData(W,H);
    const zbuf = new Float32Array(W*H); zbuf.fill(-Infinity);
    const pts = projected.map(p=>[p[0]*d,p[1]*d,p[2]]);
    for (const t of data.tris) {
      const [a,b,e] = t.ix.map(i=>pts[i]), dx=b[0]-a[0],dy=b[1]-a[1], ex=e[0]-a[0],ey=e[1]-a[1],det=dx*ey-dy*ex;
      if (Math.abs(det)<.01) continue;
      const x0=Math.max(0,Math.floor(Math.min(a[0],b[0],e[0]))), x1=Math.min(W-1,Math.ceil(Math.max(a[0],b[0],e[0])));
      const y0=Math.max(0,Math.floor(Math.min(a[1],b[1],e[1]))), y1=Math.min(H-1,Math.ceil(Math.max(a[1],b[1],e[1])));
      const dz=b[2]-a[2], ez=e[2]-a[2], selected=chosen>0 && t.id===chosen;
      const [r,g,bl] = selected ? t.color.map((v,i)=>Math.min(255,v*1.04+[6,3,0][i])) : t.color;
      const uu=ey/det, vv=-dy/det;
      for (let y=y0; y<=y1; y++) {
        let u=((x0+.5-a[0])*ey-(y+.5-a[1])*ex)/det, v=(dx*(y+.5-a[1])-dy*(x0+.5-a[0]))/det;
        for (let x=x0; x<=x1; x++,u+=uu,v+=vv) {
          if (u<-.00001 || v<-.00001 || u+v>1.00001) continue;
          const i=y*W+x, z=a[2]+u*dz+v*ez;
          if (z+1e-6<zbuf[i]) continue;
          zbuf[i]=z; const j=i*4;
          dest.data[j]=r; dest.data[j+1]=g; dest.data[j+2]=bl; dest.data[j+3]=255;
        }
      }
    }
    c.putImageData(dest,0,0); ctx.drawImage(canvas,0,0,w,h);
  }
  function sea(ctx,f,w,h,waterY) {
    const origin=project([0,waterY,0],f);
    ctx.save(); ctx.translate(origin[0]+f.s*.2,origin[1]+f.s*.27);
    ctx.scale(f.s*10.4,f.s*5.35);
    const wash=ctx.createRadialGradient(0,0,.18,0,0,1.12);
    wash.addColorStop(0,"rgba(27,111,118,.24)"); wash.addColorStop(.72,"rgba(46,156,151,.15)"); wash.addColorStop(1,"rgba(255,255,255,0)");
    ctx.fillStyle=wash; ctx.fillRect(-1.16,-1.16,2.32,2.32); ctx.restore();
    ctx.lineWidth=1.35; ctx.lineCap="round";
    for (let i=0;i<116;i++) {
      const x=(((i*97+19)%263)/263-.5)*36, z=(((i*67+23)%187)/187-.5)*33;
      if (x*x/90+z*z/43<.91) continue;
      const p=project([x,waterY+.02,z],f);
      if (p[0]<8 || p[1]<5 || p[0]>w-8 || p[1]>h-5) continue;
      const sz=f.s*(.12+(i%7)*.043);
      ctx.strokeStyle=i%4?"rgba(255,255,249,.63)":"rgba(32,123,136,.24)";
      ctx.beginPath(); ctx.moveTo(p[0]-sz,p[1]); ctx.quadraticCurveTo(p[0],p[1]+sz*.10,p[0]+sz,p[1]-.5); ctx.stroke();
      if (i%5===0) {ctx.beginPath(); ctx.moveTo(p[0]+sz*.1,p[1]+3);ctx.lineTo(p[0]+sz*.73,p[1]+3);ctx.stroke();}
    }
  }
  function mount({canvas,onSelect=()=>{},onFrame=()=>{}}) {
    const world=window.IslandWorld;
    if (!world?.faces?.length || !canvas) return null;
    const ctx=canvas.getContext("2d"), data=mesh(world);
    let gpuLayer=null;
    try { gpuLayer=gpu(data); } catch { /* Offline CPU rendering is always available. */ }
    const cpuLayer=document.createElement("canvas"), landscape=document.createElement("canvas"), layer=landscape.getContext("2d");
    let w=0,h=0,dpr=1,yaw=0,mag=1,selected=0,projected=[],pins={},updated=true,scheduled=0,animation=null,flash=0,dead=false,visible=true;
    const abort=new AbortController(), signal=abort.signal;
    let capture=null, cursorFrame=0;
    function redraw() { if (!scheduled&&!dead&&visible&&!document.hidden) scheduled=requestAnimationFrame(draw); }
    function dirty() { updated=true; redraw(); }
    function resize() {
      const rect=canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const ratio=Math.min(2,window.devicePixelRatio || 1), ww=rect.width,hh=rect.height;
      if (w===ww && h===hh && dpr===ratio) return;
      w=ww;h=hh;dpr=ratio;
      canvas.width=landscape.width=Math.max(1,Math.round(w*dpr)); canvas.height=landscape.height=Math.max(1,Math.round(h*dpr));
      dirty();
    }
    function draw(now) {
      scheduled=0; if (dead||!visible||document.hidden||!w||!h) return;
      if (animation) {
        const t=Math.min(1,(now-animation.t)/235), smooth=1-(1-t)**3;
        yaw=animation.a+(animation.b-animation.a)*smooth; mag=animation.c+(animation.d-animation.c)*smooth;
        if(t===1) animation=null; updated=true;
      }
      if (updated) {
        const f=frame(data.vertices,w,h,yaw,mag);
        projected=data.vertices.map(v=>project(v,f));
        pins=Object.fromEntries(Object.entries(world.anchors).map(([id,v])=>{const [x,y]=project(v,f);return [id,{x,y}];}));
        layer.setTransform(dpr,0,0,dpr,0,0); layer.clearRect(0,0,w,h);
        sea(layer,f,w,h,world.waterY||0);
        if (!gpuLayer?.paint(layer,w,h,dpr,f,selected)) cpuRaster(cpuLayer,layer,w,h,dpr,data,projected,selected);
        updated=false;onFrame(pins);
      }
      ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,canvas.width,canvas.height); ctx.drawImage(landscape,0,0);
      const pin=pins[data.ids[selected]], life=(now-flash)/620;
      if (flash&&pin&&life>=0&&life<1&&!reduce()) {
        ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);
        ctx.beginPath();ctx.ellipse(pin.x,pin.y,6+life*20,3+life*7,0,0,TAU);
        ctx.lineWidth=2;ctx.strokeStyle="rgba(255,252,205,"+(.9*(1-life))+")";ctx.stroke();ctx.restore();
        redraw();
      }
      if(animation) redraw();
    }
    function transition(a,b) {
      b=limit(b,.75,1.72);
      if (reduce()) {animation=null;yaw=a;mag=b;dirty();return;}
      animation={t:performance.now(),a:yaw,b:a,c:mag,d:b};redraw();
    }
    function pick(x,y) {
      let depth=-Infinity, best=0;
      for (const t of data.tris) {
        const a=projected[t.ix[0]],b=projected[t.ix[1]],c=projected[t.ix[2]];
        if(!a) return null;
        if (x<Math.min(a[0],b[0],c[0]) || x>Math.max(a[0],b[0],c[0]) || y<Math.min(a[1],b[1],c[1]) || y>Math.max(a[1],b[1],c[1])) continue;
        const dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-a[0],ey=c[1]-a[1], det=dx*ey-dy*ex;
        if (Math.abs(det)<.01) continue;
        const u=((x-a[0])*ey-(y-a[1])*ex)/det,v=(dx*(y-a[1])-dy*(x-a[0]))/det;
        if(u<0 || v<0 || u+v>1) continue;
        const z=a[2]+u*(b[2]-a[2])+v*(c[2]-a[2]);
        if (z+1e-6>=depth) {depth=z;best=t.id;}
      }
      return data.ids[best];
    }
    function relative(e){const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];}
    canvas.style.touchAction="pan-y pinch-zoom";canvas.style.cursor="grab";
    canvas.addEventListener("pointerdown",e=>{
      if (!e.isPrimary || e.button!==0) return;
      const [x,y]=relative(e); capture={id:e.pointerId,x,y,lastX:x,drag:false};animation=null;
      canvas.setPointerCapture?.(e.pointerId);
    },{signal});
    canvas.addEventListener("pointermove",e=>{
      const [x,y]=relative(e);
      if (!capture) {
        if(e.pointerType==="mouse"&&!cursorFrame) cursorFrame=requestAnimationFrame(()=>{cursorFrame=0;canvas.style.cursor=pick(x,y)?"pointer":"grab";});
        return;
      }
      if (capture.id!==e.pointerId) return;
      if (!capture.drag && Math.hypot(x-capture.x,y-capture.y)>6) capture.drag=true;
      if (capture.drag) {canvas.style.cursor="grabbing";yaw-=(x-capture.lastX)*(w<600?.009:.0055);dirty();}
      capture.lastX=x;
    },{signal});
    canvas.addEventListener("pointerup",e=>{
      if(capture?.id!==e.pointerId) return;
      const [x,y]=relative(e), clicked=!capture.drag&&Math.hypot(x-capture.x,y-capture.y)<7;capture=null;
      canvas.style.cursor="grab";if(canvas.hasPointerCapture?.(e.pointerId))canvas.releasePointerCapture(e.pointerId);
      if(clicked){const id=pick(x,y);if(id)onSelect(id);}
    },{signal});
    const cancel=()=>{capture=null;canvas.style.cursor="grab";};
    canvas.addEventListener("lostpointercapture",cancel,{signal});canvas.addEventListener("pointercancel",cancel,{signal});
    const ro=window.ResizeObserver?new ResizeObserver(resize):null;ro?.observe(canvas);
    window.addEventListener("resize",resize,{signal});
    const io=window.IntersectionObserver?new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)redraw();}):null;io?.observe(canvas);
    document.addEventListener("visibilitychange",()=>{if(!document.hidden)redraw();},{signal});
    resize();redraw();
    return {
      rotate(r){transition((animation?.b??yaw)+Number(r||0),animation?.d??mag);},
      zoom(factor){transition(animation?.b??yaw,(animation?.d??mag)*Number(factor||1));},
      reset(){let angle=yaw%TAU;if(angle>Math.PI)angle-=TAU;if(angle<-Math.PI)angle+=TAU;yaw=angle;transition(0,1);},
      select(id){const next=Math.max(0,data.ids.indexOf(id));if(next===selected)return;selected=next;flash=selected?performance.now():0;dirty();},
      destroy(){dead=true;abort.abort();ro?.disconnect();io?.disconnect();cancelAnimationFrame(scheduled);cancelAnimationFrame(cursorFrame);gpuLayer?.dispose();}
    };
  }
  window.IslandScene={mount};
})();
