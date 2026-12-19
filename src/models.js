/* Mesh builders for the portfolio's WebGL illustrations. Coordinates are Y-up. */
(() => {
  const {sin, cos, PI, sqrt, exp} = Math;
  const tau = PI * 2;
  const add = (a,b) => [a[0]+b[0], a[1]+b[1], a[2]+b[2]];
  const sub = (a,b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
  const mul = (v,k) => [v[0]*k, v[1]*k, v[2]*k];
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const unit = v => mul(v, 1/(Math.hypot(...v) || 1));
  const turn = ([x,y,z],a) => [x*cos(a)+z*sin(a),y,z*cos(a)-x*sin(a)];
  const up = [0,1,0], origin = [0,0,0];
  const mint = 0x42efcd, lime = 0xc1ff52, blue = 0x44c6ff, violet = 0xab83ff;
  const ink = 0x19304a, steel = 0x608da1, gold = 0xffba37, pearl = 0xd0faff;
  let points, triangles;

  function vertex(p,n,color) {
    const i = points.length / 9;
    points.push(...p,...n,(color>>16)/255,((color>>8)&255)/255,(color&255)/255);
    return i;
  }

  function facet(a,b,c,color) {
    const n = unit(cross(sub(b,a),sub(c,a)));
    triangles.push(vertex(a,n,color),vertex(b,n,color),vertex(c,n,color));
  }

  // Join neighboring cross sections, including their closing seam.
  function stitch(row,next) {
    for (let i=0; i<row.length; i++) {
      const j = (i+1) % row.length;
      triangles.push(row[i],next[i],row[j],row[j],next[i],next[j]);
    }
  }

  function revolve(center,profile,color,steps=56) {
    for (let j=1; j<profile.length; j++) {
      const [r0,h0] = profile[j-1], [r1,h1] = profile[j];
      const a = [], b = [];
      for (let i=0; i<steps; i++) {
        const t = tau*i/steps, x = cos(t), z = sin(t);
        const n = unit([x*(h1-h0),r0-r1,z*(h1-h0)]);
        a.push(vertex(add(center,[x*r0,h0,z*r0]),n,color));
        b.push(vertex(add(center,[x*r1,h1,z*r1]),n,color));
      }
      stitch(a,b);
    }
  }

  function disk(center,r,h,color) {
    const e = Math.min(r*.12,h*.22);
    revolve(center,[[0,0],[r-e,0],[r,e],[r,h-e],[r-e,h],[0,h]],color);
  }

  function slab(center,[w,h,d],color,r=.09,angle=0) {
    r = Math.min(r,w/2,d/2);
    const bevel = Math.min(h*.24,r*.65,.055);
    let last;
    for (const [y,inset,ny] of [[-h/2,bevel,-1],[-h/2+bevel,0,0],[h/2-bevel,0,0],[h/2,bevel,1]]) {
      const row = [];
      for (let j=0; j<4; j++) {
        for (let i=0; i<=4; i++) {
          const t = (j+i/4)*PI/2, x = cos(t), z = sin(t);
          const local = [(j===0 || j===3 ? 1:-1)*(w/2-r)+(r-inset)*x, y,
            (j<2 ? 1:-1)*(d/2-r)+(r-inset)*z];
          const n = ny ? [0,ny,0] : turn([x,0,z],angle);
          row.push(vertex(add(center,turn(local,angle)),n,color));
        }
      }
      if (last) stitch(last,row);
      if (ny) {
        const middle = vertex(add(center,[0,y,0]),[0,ny,0],color);
        row.forEach((v,i) => triangles.push(middle,v,row[(i+1)%row.length]));
      }
      last = row;
    }
  }

  function ball(center,r,color,steps=22) {
    let last;
    for (let j=0; j<=steps; j++) {
      const row = [], a = PI*(j/steps-.5);
      for (let i=0; i<steps*2; i++) {
        const t = tau*i/(2*steps);
        const n = [cos(t)*cos(a),sin(a),sin(t)*cos(a)];
        row.push(vertex(add(center,mul(n,r)),n,color));
      }
      if (last) stitch(last,row);
      last = row;
    }
  }

  function tube(path,r,color,sides=10) {
    let last, axis;
    path.forEach((p,i) => {
      const tangent = unit(sub(path[i+1] || p,path[i-1] || p));
      if (!axis) axis = Math.abs(tangent[1]) > .9 ? [1,0,0] : up;
      const normal = unit(cross(tangent,axis));
      axis = cross(normal,tangent);
      const row = [];
      for (let j=0; j<sides; j++) {
        const t = j*tau/sides;
        const n = add(mul(axis,cos(t)),mul(normal,sin(t)));
        row.push(vertex(add(p,mul(n,r)),n,color));
      }
      if (last) stitch(last,row);
      last = row;
    });
  }

  const curve = (fn,steps=80) => Array.from({length:steps+1},(_,i)=>fn(i/steps));
  const ring = (r,y,width,color) => tube(curve(t=>[r*cos(t*tau),y,r*sin(t*tau)]),width,color);

  function market() {
    slab([0,-1.24,0],[5.65,.24,2.2],ink,.15);
    slab([0,-1.12,0],[5.45,.045,2],steel);
    const path = [];
    [ .45,.84,.65,1.28,1.06,1.58,1.36,2.20,1.94,2.55 ].forEach((h,i) => {
      const x = (i-4.5)*.51;
      slab([x,h/2-1.09,0],[.36,h,.86],i===7 ? lime : i%2 ? mint : 0x16a9a0,.055);
      const p = [x,h-.74,.42];
      path.push(p);
      ball(p,i===7?.135:.076,i===7?pearl:lime,10);
    });
    tube(path,.035,lime);
  }

  function processor() {
    for (let level=0; level<3; level++) {
      const h = -1.05 + level*.78;
      slab([0,h,0],[3.06,.46,3.06],0x443080,.21);
      slab([0,h+.21,0],[3.08,.07,3.08],level===2?mint:violet);
      for (let i=-3; i<=3; i++) {
        for (const side of [-1,1]) {
          slab([side*1.67,h,i*.32],[.4,.095,.13],0xc5bcff,.025);
          slab([i*.32,h,side*1.67],[.13,.095,.4],0xc5bcff,.025);
        }
      }
    }
    slab([0,.88,0],[2.4,.21,2.4],0x8262fd,.14);
    slab([0,1,0],[1.99,.08,1.99],0x301f5a);
    for (let a=-1; a<=1; a++) for (let b=-1; b<=1; b++) {
      slab([a*.56,1.09,b*.56],[.45,.1,.45],a===b ? mint : violet,.04);
    }
  }

  function medicine() {
    disk([0,-1.56,0],1.75,.24,ink);
    ring(1.69,-1.32,.04,mint);
    disk([0,-1.31,0],1.44,.11,steel);
    ring(1.17,-1.15,.028,mint);
    for (const [z,c] of [[-.27,0x258ba3],[.12,mint]]) {
      slab([0,.49,z],[.89,2.62,.42],c,.12);
      slab([0,.49,z],[2.62,.9,.42],c,.12);
    }
    const signal = [[-1.09,0],[-.54,0],[-.29,.32],[0,-.36],[.32,.16],[.5,0],[1.09,0]];
    tube(signal.map(([x,y])=>[x,y+.49,.36]),.039,ink);
  }

  function valley() {
    slab([0,-1,0],[4.65,.54,3.64],ink,.16);
    slab([0,-.72,0],[4.58,.09,3.57],blue);
    const river = z => .45*sin(z*2.75);
    function ground(x,z) {
      const d = Math.abs(x-river(z));
      const peaks = .9 + .44*cos(3*x+z) + .27*sin(4*z-x) + .08*cos(x*9+z*7);
      return -.66 + (1-exp(-d*d*.98))*peaks*(1-.24*z);
    }
    const steps = 56;
    for (let j=0; j<=steps; j++) {
      for (let i=0; i<=steps; i++) {
        const x = (i/steps-.5)*4.5, z = (j/steps-.5)*3.5, y = ground(x,z);
        const n = unit([ground(x-.02,z)-ground(x+.02,z),.04,ground(x,z-.02)-ground(x,z+.02)]);
        const k = vertex([x,y,z],n,y>.95 ? pearl : y>.35 ? lime : y>-.59 ? 0x24bc90 : blue);
        if (i && j) triangles.push(k,k-1,k-steps-1,k-1,k-steps-2,k-steps-1);
      }
    }
    for (const side of [-1,1]) {
      for (let i=0; i<steps; i++) {
        for (const edge of [f=>[4.5*f,side*1.75],f=>[side*2.25,3.5*f]]) {
          const [x,z] = edge(i/steps-.5), [u,v] = edge((i+1)/steps-.5);
          const a = [x,ground(x,z),z], b = [u,ground(u,v),v];
          facet(a,b,[x,-.68,z],0x226464);
          facet(b,[u,-.68,v],[x,-.68,z],0x226464);
        }
      }
    }
    tube(curve(t=>[river(t*3.5-1.75),-.56,t*3.5-1.75]),.09,0x80faff);
    tube([[.1,-.52,.09],[.1,1.51,.09]],.028,pearl);
    ball([.1,1.55,.09],.235,lime);
  }

  function atom() {
    for (let i=0; i<3; i++) {
      const loop = t => turn([2.1*cos(t*tau),1.85*sin(t*tau),0],i*PI/3+.18);
      tube(curve(loop),.044,[mint,violet,lime][i],12);
      ball(loop([.09,.58,.94][i]),.185,[lime,pearl,mint][i]);
    }
    ball(origin,.73,0x6a74fc,36);
    for (let i=0; i<6; i++) {
      const angle = i*PI/3;
      ball([.65*cos(angle),.45*sin(2*angle),.65*sin(angle)],.32,i%2 ? mint:blue);
    }
  }

  function degree() {
    disk([0,-.68,0],1.06,1,0x24567a);
    ring(1.02,-.65,.051,mint);
    slab([0,.39,0],[3.17,.18,3.17],ink,.12);
    slab([0,.5,0],[3.13,.065,3.13],mint,.09);
    ball([0,.53,0],.135,gold);
    tube([[0,.57,0],[1.2,.57,.35],[1.6,.53,.48],[1.68,.34,.5],[1.68,-.45,.5]],.044,gold);
    ball([1.68,-.47,.5],.109,gold,12);
    revolve([1.68,-1.07,.5],[[0,0],[.18,0],[.08,.54],[0,.54]],gold,18);
  }

  function server() {
    for (let i=-1; i<=1; i++) {
      slab([0,i*.83,0],[3.2,.69,2.24],steel,.14);
      slab([0,i*.83,1.13],[2.96,.48,.08],ink,.06);
      ball([1.19,i*.83,1.18],.117,lime,10);
      for(let k=0;k<5;k++) slab([k*.27-1.26,i*.83,1.18],[.11,.25,.06],mint,.02);
    }
  }

  function mobile() {
    slab([0,0,0],[2.15,3.63,.42],violet,.19);
    slab([0,0,.22],[1.93,3.37,.12],ink,.09);
    slab([0,1.47,.3],[.65,.1,.08],steel,.04);
    for (let s of [-1,1]) {
      tube([[.4*s,.35,.4],[.78*s,0,.4],[.4*s,-.35,.4]],.073,mint);
    }
    tube([[.15,.57,.4],[-.15,-.57,.4]],.067,violet);
    slab([0,-1.45,.3],[.74,.064,.06],pearl,.03);
  }

  function globe() {
    ball(origin,1.42,0x125395,26);
    for(let j=-3; j<=3; j++) ring(sqrt(2.09-(j*.37)**2),j*.37,.026,mint);
    for(let j=0; j<6; j++) tube(curve(t=>turn([1.45*cos(t*tau),1.45*sin(t*tau),0],j*PI/6)),.025,mint);
    const path = t=>[1.96*cos(t*tau),.8*sin(t*tau),1.72*sin(t*tau)];
    tube(curve(path),.04,lime);
    ball(path(.2),.24,lime,16);
  }

  function cup() {
    disk([0,-1.93,0],1.08,.21,ink);
    disk([0,-1.72,0],.91,.4,0x2c4056);
    ring(.9,-1.4,.045,gold);
    revolve(origin,[[0,-1.33],[.74,-1.33],[.69,-1.2],[.4,-1.1],[.22,-.92],[.18,-.58],
      [.34,-.47],[.56,-.35],[.82,-.1],[.98,.22],[1.1,.63],[1.21,1.53],[1.27,1.64],
      [1.27,1.74],[1.17,1.77],[1.1,1.7],[1,.71],[.7,.22],[0,.18]],gold,88);
    for (const side of [-1,1]) {
      const handle = t=>[side*(1.06+.89*sin(t*PI)-.38*t),1.32-1.63*t+.34*sin(t*tau),0];
      tube(curve(handle,48),.11,gold,14);
      ball(handle(.12),.15,gold,14);
    }
    ring(1.218,1.56,.04,0xffefb7);
    const star = curve(t=> {
      const radius = Math.round(t*10)%2 ? .21 : .46;
      const y = radius*cos(t*tau);
      return [radius*sin(t*tau),.84+y,1.15+y*.13];
    },10);
    for(let i=0;i<10;i++) facet([0,.84,1.34],star[i],star[i+1],0xffeea6);
  }

  function plane() {
    const tip = [1.91,1.38,-.21], fold = [-.86,-.48,.22], bottom = [-.77,-1.37,.15];
    facet(tip,[-2.1,-.12,-.8],fold,0x46ccbb);
    facet(tip,fold,bottom,0x1c4565);
    facet(tip,bottom,[-.28,-.14,.49],0x478fc8);
    facet(tip,[-.28,-.14,.49],[.31,-1.46,1.2],pearl);
    tube([[-2.1,-.12,-.8],tip,[.31,-1.46,1.2]],.022,pearl);
    const trail = t=>[-.93-1.81*t,-.76-.76*sin(t*tau)-.62*t,.49*sin(t*tau)];
    for(let j=0;j<13;j++) tube(curve(t=>trail((j+t*.52)/13),4),.027,ink);
  }

  const models = {
    market: [market,.33,-.34,.01,2.62],
    processor: [processor,.52,-.67,0,2.85],
    medicine: [medicine,.29,-.51,.02,2.42],
    valley: [valley,.40,.39,.03,2.94],
    atom: [atom,.37,.32,-.54,2.39],
    degree: [degree,.37,-.54,-.14,2.56],
    server: [server,.4,-.49,.02,2.59],
    mobile: [mobile,.16,-.51,-.23,2.25],
    globe: [globe,.18,.2,.46,2.29],
    cup: [cup,.12,-.22,-.11,2.48],
    plane: [plane,.23,-.22,-.05,2.45]
  };

  // Render the visible models through one shared WebGL context. Each destination
  // canvas keeps its last frame so scrolled-away sections need no GPU work.
  const surface = document.createElement("canvas");
  const gl = surface.getContext("webgl2", { alpha:true, antialias:true });
  if (!gl) return;
  const program = gl.createProgram();
  function attach(type,source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }

  attach(gl.VERTEX_SHADER,`#version 300 es
    layout(location=0) in vec3 point;
    layout(location=1) in vec3 normal;
    layout(location=2) in vec3 tint;
    uniform vec3 angles;
    uniform vec2 scale;
    out vec3 p,n,base;
    mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    vec3 turn(vec3 v){
      v.xz = rot(-angles.y)*v.xz;
      v.yz = rot(angles.x)*v.yz;
      v.xy = rot(angles.z)*v.xy;
      return v;
    }
    void main(){
      p=turn(point);
      n=turn(normal);
      base=tint;
      gl_Position=vec4(p.xy*scale,-p.z*.15,1.-p.z/12.);
    }`);
  attach(gl.FRAGMENT_SHADER,`#version 300 es
    precision highp float;
    in vec3 p,n,base;
    out vec4 color;
    float strip(float x,float width){float s=x/width;return exp(-s*s);}
    void main(){
      vec3 eye=normalize(vec3(0,0,12)-p);
      vec3 N=normalize(n);
      if(dot(eye,N)<0.) N=-N;
      vec3 R=reflect(-eye,N);
      float facing=max(dot(N,normalize(vec3(-.5,.84,.6))),0.);
      float edge=pow(1.-abs(dot(N,eye)),3.);
      float a=dot(R,vec3(.82,.36,.24))+.12*p.x;
      float b=dot(R,vec3(-.34,.82,.34))+.10*p.y;
      float metal=.31+.5*facing+.055*p.y+.11*p.z;
      metal+=.51*strip(a+.4,.26)+.46*strip(b-.68,.25)+.56*strip(a-.79,.19);
      vec3 spec=mix(base,vec3(1.),.65)*(.65*strip(a+.55,.048)+.53*strip(b-.76,.064)
        +.71*strip(a-.7,.04)+.76*edge+.44*strip(R.z+.56,.16));
      color=vec4(base*max(metal,.18)+spec,1.);
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const angles = gl.getUniformLocation(program,"angles");
  const scale = gl.getUniformLocation(program,"scale");

  function upload(build) {
    points = [];
    triangles = [];
    build();
    const array = gl.createVertexArray();
    gl.bindVertexArray(array);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(points),gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(triangles),gl.STATIC_DRAW);
    for (let i=0;i<3;i++) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,12*i);
    }
    const count = triangles.length;
    points = triangles = null;
    return {array,count};
  }

  function render(view,time) {
    const {canvas,ctx,model} = view;
    const [build,pitch,yaw,roll,size] = model;
    if (!view.mesh) view.mesh = upload(build);
    const {width:w, height:h} = view;
    if (!w || !h) return;
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    if (surface.width < w) surface.width = w;
    if (surface.height < h) surface.height = h;
    gl.viewport(0,0,w,h);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.bindVertexArray(view.mesh.array);
    // Leave clearance for the nearest corners as each object turns.
    const wide = ["market","valley","plane"].includes(canvas.dataset.model);
    const s = Math.min(w/(wide ? 1.32 : 1),h)/size;
    gl.uniform2f(scale,s/w,s/h);
    gl.uniform3f(angles, pitch + view.pitch + .08*sin(time*.64),
      yaw + view.rotation + view.yaw + .24*sin(time*.51), roll + .047*sin(time*.68));
    gl.drawElements(gl.TRIANGLES,view.mesh.count,gl.UNSIGNED_INT,0);
    ctx.clearRect(0,0,w,h);
    ctx.drawImage(surface,0,surface.height-h,w,h,0,0,w,h);
    canvas.classList.add("rendered");
  }

  const visible = new Set();
  const views = new Map();
  let frame = 0, last = 0, time = 0;
  const paused = () => document.documentElement.classList.contains("motion-off");
  function request() {
    if (!frame && visible.size && !document.hidden && !gl.isContextLost()) frame = requestAnimationFrame(draw);
  }
  function draw(now) {
    frame = 0;
    if (document.hidden || gl.isContextLost() || !visible.size) return;
    if (!paused() && now-last < 1000/32) return request();
    if (!paused()) time += Math.min(60,now-last)/1000;
    last = now;
    for (const view of visible) render(view,time);
    if (!paused()) request();
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const view = views.get(entry.target);
      if (entry.isIntersecting) visible.add(view);
      else visible.delete(view);
    }
    request();
  }, {rootMargin:"85px 0px"});
  const resize = new ResizeObserver(entries => {
    for(const {target,contentRect} of entries) {
      const view = views.get(target);
      const ratio = Math.min(Math.max(1.25,devicePixelRatio),1.8);
      view.width = Math.round(contentRect.width*ratio);
      view.height = Math.round(contentRect.height*ratio);
    }
    request();
  });

  const names = {
    market:"Market chart", processor:"Processor", medicine:"Health monitor",
    valley:"River valley", atom:"Atom", degree:"Graduation cap", server:"Server stack",
    mobile:"Mobile device", globe:"Globe", cup:"Trophy"
  };

  function enableRotation(view) {
    const {canvas} = view;
    const name = names[canvas.dataset.model];
    if (!name) return; // Keep the paper plane a regular email link.
    canvas.parentElement.removeAttribute("aria-hidden");
    canvas.removeAttribute("aria-hidden");
    canvas.setAttribute("role","img");
    canvas.setAttribute("aria-label",name + " in 3D. Drag sideways or use arrow keys to rotate. Press Home to reset.");
    canvas.title = "Drag to rotate · Double-click to reset";
    canvas.tabIndex = 0;
    const reset = () => { view.rotation = 0; request(); };
    let drag;
    canvas.addEventListener("pointerdown",e => {
      if (!e.isPrimary || e.button !== 0) return;
      drag = { id:e.pointerId, start:e.clientX, y:e.clientY, base:view.rotation, width:canvas.clientWidth };
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove",e => {
      if (drag?.id !== e.pointerId) return;
      const dx = e.clientX-drag.start;
      if (e.pointerType==="touch" && Math.abs(dx)<Math.abs(e.clientY-drag.y)) return;
      view.rotation = drag.base + tau*dx/drag.width;
      request();
    });
    canvas.addEventListener("lostpointercapture",()=>{drag=null;});
    canvas.addEventListener("dblclick",reset);
    canvas.addEventListener("keydown", e => {
      if (e.key === "Home") reset();
      else if (e.key === "ArrowLeft") view.rotation -= PI/8;
      else if (e.key === "ArrowRight") view.rotation += PI/8;
      else return;
      e.preventDefault();
      request();
    });
  }

  document.querySelectorAll("canvas[data-model]").forEach(canvas => {
    const view = {canvas,ctx:canvas.getContext("2d"),model:models[canvas.dataset.model],pitch:0,yaw:0,rotation:0};
    views.set(canvas,view);
    enableRotation(view);
    resize.observe(canvas);
    observer.observe(canvas);
    const panel = canvas.parentElement;
    panel.addEventListener("pointermove", e => {
      if (e.pointerType==="touch" || e.buttons || paused()) return;
      const rect = panel.getBoundingClientRect();
      view.yaw = ((e.clientX-rect.left)/rect.width-.5)*1.12;
      view.pitch = ((e.clientY-rect.top)/rect.height-.5)*.46;
    });
    panel.addEventListener("pointerleave", () => {view.yaw = view.pitch = 0;});
  });
  document.addEventListener("visibilitychange",request);
  document.addEventListener("portfolio-motion", () => {
    for (const view of views.values()) view.yaw = view.pitch = 0;
    request();
  });
  surface.addEventListener("webglcontextlost",()=>{
    for (const canvas of views.keys()) {
      canvas.classList.remove("rendered");
      canvas.removeAttribute("tabindex");
      canvas.removeAttribute("title");
      canvas.setAttribute("aria-hidden","true");
    }
  });
})();
