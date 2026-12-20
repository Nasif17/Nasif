/* A closed tube swept along three parametric curves. All coordinates are local. */
(() => {
  const canvas = document.querySelector("#sculpture");
  const stage = canvas.parentElement;
  const controls = document.querySelector(".sculpture-controls");
  const choices = [...controls.querySelectorAll("[data-form]")];
  const toggle = controls.querySelector(".motion-toggle");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!gl) return;

  const { sin, cos, PI, hypot } = Math;
  const tau = 2 * PI;
  const forms = [
    {
      radius: .71, segments: 336, angle: -.36,
      point: t => [sin(t) + 2 * sin(2*t), cos(t) - 2 * cos(2*t), -1.08 * sin(3*t)]
    },
    {
      radius: .55, segments: 360, angle: .16,
      point(t) {
        const r = 2.23 + .66 * cos(5*t);
        return [r * cos(t), r * sin(t), .69 * sin(5*t)];
      }
    },
    {
      radius: .33, segments: 520, angle: .32,
      point(t) {
        const r = 2.25 + .76 * cos(10*t);
        return [r * cos(t), r * sin(t), .85 * sin(10*t)];
      }
    }
  ];
  const normalize = ([x,y,z]) => {
    const length = hypot(x,y,z);
    return [x/length, y/length, z/length];
  };

  function mesh({ point, radius, segments }) {
    const sides = 64;
    const vertices = new Float32Array((segments+1) * (sides+1) * 9);
    const indices = new Uint16Array(segments * sides * 6);
    const centers = Array.from({length: segments}, (_,i) => point(tau*i/segments));
    const step = Math.ceil(segments/60);
    let vertex = 0, index = 0;
    for (let i = 0; i <= segments; ++i) {
      const [x,y,z] = centers[i % segments];
      const prev = centers[(i + segments - 1) % segments];
      const next = centers[(i+1) % segments];
      const [tx,ty,tz] = normalize(next.map((v,k) => v - prev[k]));
      // The tangent and two perpendicular axes form a frame for this cross section.
      const [ax,ay] = normalize([ty,-tx,0]);
      const bx = -tz*ay, by = tz*ax, bz = tx*ay - ty*ax;
      for (let j = 0; j <= sides; ++j) {
        const a = tau*j/sides;
        const nx = ax*cos(a) + bx*sin(a), ny = ay*cos(a) + by*sin(a), nz = bz*sin(a);
        const px = x + nx*radius, py = y + ny*radius, pz = z + nz*radius;
        // Bake soft contact shadows from the rest of the tube at mesh creation.
        let shadow = 0;
        for (let s = 0; s < segments; s += step) {
          const dx = centers[s][0]-px, dy = centers[s][1]-py, dz = centers[s][2]-pz;
          const facing = nx*dx + ny*dy + nz*dz;
          if (facing <= 0) continue;
          const d2 = dx*dx + dy*dy + dz*dz;
          shadow += facing / (d2 * Math.sqrt(d2) + .01);
        }
        vertices.set([px,py,pz,nx,ny,nz,tau*i/segments,a,Math.exp(-.48*radius*shadow)],vertex);
        vertex += 9;
        if (i === segments || j === sides) continue;
        const p = i*(sides+1)+j, q = p+sides+1;
        indices.set([p,p+1,q, q,p+1,q+1],index);
        index += 6;
      }
    }
    return { vertices, indices };
  }

  const vertexSource = `#version 300 es
    layout(location=0) in vec3 position;
    layout(location=1) in vec3 normal;
    layout(location=2) in vec3 surface;
    uniform vec3 angles;
    uniform vec2 scale;
    out vec3 p, n, uv;
    mat2 rotate(float a) {
      return mat2(cos(a), sin(a), -sin(a), cos(a));
    }
    vec3 turn(vec3 v) {
      v.xy = rotate(angles.z) * v.xy;
      v.yz = rotate(angles.x) * v.yz;
      v.xz = rotate(angles.y) * v.xz;
      return v;
    }
    void main() {
      p = turn(position);
      n = turn(normal);
      uv = surface;
      gl_Position = vec4(p.xy * scale, -p.z * .14, 1. - p.z / 14.);
    }`;

  const fragmentSource = `#version 300 es
    precision highp float;
    in vec3 p, n, uv;
    out vec4 color;
    float strip(float x, float center, float width) {
      float f = (x - center) / width;
      return exp(-f*f);
    }
    void main() {
      // Directional studio lights reflected in a finely fluted metal surface.
      vec3 eye = normalize(vec3(0.,0.,14.) - p);
      vec3 N = normalize(n);
      float groove = 84. * uv.y + 12. * uv.x;
      float detail = 1. - smoothstep(1., 3.7, fwidth(groove));
      vec3 tangent = normalize(dFdx(p) * dFdy(uv.y) - dFdy(p) * dFdx(uv.y));
      N = normalize(N + .045 * sin(groove) * detail * cross(N,tangent));
      vec3 R = reflect(-eye, N);
      float edge = pow(1. - clamp(dot(N,eye),0.,1.), 3.);
      float h = dot(R,vec3(-.44,.87,.20)) + .052 * p.y;
      float side = dot(R,vec3(.90,.22,-.37)) + .064 * p.x;
      float blend = smoothstep(-2.7, 2.9, p.y - .72*p.x + .7*N.y);
      vec3 tint = mix(vec3(.16,.81,.91),vec3(.79,1.,.29),blend);
      vec3 base = tint * (.16 + .26 * N.y + .15 * N.z + .13 * p.z);
      base += vec3(.02,.06,.16) * (1. - blend);
      base += tint * (.61 * strip(h,.68,.29) + .62 * strip(h,-.68,.26));
      base += tint * (.38 * strip(side,.55,.22) + .6 * strip(side,-.85,.16));
      base *= .34 + .66 * smoothstep(-.4,.25, R.z);
      base += tint * (.65 * strip(R.z,-.34,.17) + .28 * edge);
      base *= 1. - .24 * detail * pow(.5 + .5*cos(groove), 3.);
      vec3 spec = vec3(1.,1.,.94) * (.54 * strip(h,.66,.073) + .27 * strip(h,.8,.02));
      spec += vec3(.54,.86,1.) * (.65 * strip(side,.73,.052) + .28 * strip(h,-.71,.045));
      spec += mix(tint,vec3(1.),.5) * (.9 * strip(R.z,-.69,.055) + .65 * edge);
      vec3 light = max(base,vec3(.01,.034,.052)) + spec;
      light *= .19 + .81 * uv.z;
      color = vec4(light, 1.);
    }`;

  function shader(type, source) {
    const part = gl.createShader(type);
    gl.shaderSource(part, source);
    gl.compileShader(part);
    if (!gl.getShaderParameter(part, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(part));
    return part;
  }

  const program = gl.createProgram();
  const vertices = gl.createBuffer(), indices = gl.createBuffer();
  let scale, angles, count;
  try {
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vertexSource));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragmentSource));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    scale = gl.getUniformLocation(program, "scale");
    angles = gl.getUniformLocation(program, "angles");
    gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
    for (let i = 0; i < 3; i++) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i*12);
    }
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
  } catch (error) {
    console.warn("Showing the static sculpture.", error);
    return;
  }

  let form = 0, pitch = 0, yaw = 0, time = 0;
  let playing = !motion.matches, visible = false, frame = 0, last = 0;
  let drag = null;

  function draw(now) {
    frame = 0;
    if (!visible || document.hidden || gl.isContextLost()) return;
    if (playing && !drag) {
      time += Math.min(.05, (now-last)/1000);
      frame = requestAnimationFrame(draw);
    }
    last = now;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform3f(angles,
      pitch + .16 + .34*sin(.53*time),
      yaw - .16 + .48*sin(.41*time),
      forms[form].angle + .21*sin(.32*time));
    gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
  }

  function requestDraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (!width || !height || (canvas.width === width && canvas.height === height)) return;
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, canvas.width, canvas.height);
    const size = Math.min(canvas.width,canvas.height) / 3.94;
    gl.uniform2f(scale, size / canvas.width, size / canvas.height);
    requestDraw();
  }

  function selectForm(i) {
    form = i;
    const geometry = mesh(forms[i]);
    gl.bufferData(gl.ARRAY_BUFFER, geometry.vertices, gl.STATIC_DRAW);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geometry.indices, gl.STATIC_DRAW);
    count = geometry.indices.length;
    choices.forEach((button,index) => button.setAttribute("aria-pressed", index === i));
    reset();
  }

  function play(value) {
    playing = value;
    const label = playing ? "Pause motion" : "Play motion";
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
    toggle.classList.toggle("paused", !playing);
    requestDraw();
  }

  function reset() {
    pitch = yaw = time = 0;
    requestDraw();
  }
  choices.forEach((button,i) => button.addEventListener("click", () => {
    if (form === i) return reset();
    selectForm(i);
    if (!motion.matches && playing) canvas.animate(
      [{opacity:.3, transform:"scale(.86)"}, {opacity:1, transform:"scale(1)"}],
      {duration:350, easing:"ease-out"}
    );
  }));
  toggle.addEventListener("click", () => setMotion(!playing));
  document.addEventListener("portfolio-motion", e => play(e.detail));

  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, pitch, yaw,
      pendingTouch: event.pointerType === "touch" };
  });
  canvas.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    // Wait for a sideways gesture before taking over a touch scroll.
    if (drag.pendingTouch) {
      if (Math.abs(dx) < 5 || Math.abs(dx) < Math.abs(dy)) return;
      drag.pendingTouch = false;
    }
    const speed = tau / canvas.clientWidth;
    yaw = drag.yaw - dx * speed;
    pitch = drag.pitch + dy * speed;
    requestDraw();
  });
  canvas.addEventListener("lostpointercapture", event => {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    requestDraw();
  });
  canvas.addEventListener("dblclick", reset);
  canvas.addEventListener("keydown", event => {
    switch (event.key) {
      case "ArrowUp": pitch -= .22; break;
      case "ArrowDown": pitch += .22; break;
      case "ArrowLeft": yaw += .22; break;
      case "ArrowRight": yaw -= .22; break;
      case "Home": reset(); break;
      case " ": setMotion(!playing); break;
      default: return;
    }
    event.preventDefault();
    requestDraw();
  });

  // Let the poster take over if the browser loses its graphics context.
  canvas.addEventListener("webglcontextlost", () => {
    stage.classList.remove("interactive");
    controls.hidden = true;
    canvas.tabIndex = -1;
  });
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) requestDraw();
  }).observe(stage);
  document.addEventListener("visibilitychange", requestDraw);
  selectForm(0);
  play(playing);
  resize();
  stage.classList.add("interactive");
  canvas.tabIndex = 0;
  controls.hidden = false;
})();
