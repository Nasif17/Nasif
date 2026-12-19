import {$,all,onScreen,motion,icons} from './ui.js'
import {icon,tr} from './data.js'
import './graph.css'

const {sin,cos,PI}=Math
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(x,hi))
const tau=PI*2
const initial={yaw:.11,pitch:-.10,roll:0,zoom:100}

// The flat view is a radial map. The spatial view puts alternate branches
// on the near and far halves of the sphere, independent of camera rotation.
function projectBranches(count,view,w,h){
  const scale=view.zoom/100
  const points=[]
  for(let i=0;i<count;i++){
    const a=i*tau/count-PI/2
    if(view.mode==='2d'){
      points.push({x:w*(.5+.3*scale*cos(a+view.roll)),y:h*(.5+.30*scale*sin(a+view.roll)),z:0})
    }else{
      const z=i%2===0 ? .46 : -.46
      const r=Math.sqrt(1-z*z)
      points.push(view.project(r*cos(a+PI/8),r*sin(a+PI/8),z))
    }
  }
  return points
}

function camera(view,w,h){
  const c=cos(view.yaw),s=sin(view.yaw),u=cos(view.pitch),v=sin(view.pitch)
  const radius=Math.min(w,h)*.30*view.zoom/100
  return (x,y,z)=>{
    const depth=c*z-s*x
    const rotatedZ=v*y+u*depth
    const k=radius/(1-rotatedZ*.38)
    return {x:w/2+(c*x+s*z)*k,y:h/2+(u*y-v*depth)*k,z:rotatedZ}
  }
}

// Keep the hit targets at full text size. If a label would cover another,
// try the nearest free position beside the occupied boxes.
function labelsFor(points,buttons,w,h){
  const placed=[]
  const gap=7
  const size=buttons.map(b=>({w:b.offsetWidth,h:b.offsetHeight}))
  for(const [i,p] of points.entries()){
    const bw=size[i].w,bh=size[i].h
    const dx=p.x-w/2,dy=p.y-h/2
    const r=Math.hypot(dx,dy)||1
    const x=clamp(p.x+dx/r*(bw/2+13)-bw/2,gap,w-gap-bw)
    const y=clamp(p.y+dy/r*(bh/2+13)-bh/2,gap,h-gap-bh)
    const xs=[x,gap,w-gap-bw],ys=[y,gap,h-gap-bh]
    for(const b of placed){
      xs.push(b.left-gap-bw,b.right+gap)
      ys.push(b.top-gap-bh,b.bottom+gap)
    }
    let best=null,cost=Infinity
    for(const left of xs)for(const top of ys){
      let distance=(left-x)**2+(top-y)**2
      if(distance>=cost||left<gap||top<gap||left+bw>w-gap||top+bh>h-gap)continue
      if(placed.some(b=>left<b.right+gap&&left+bw>b.left-gap&&top<b.bottom+gap&&top+bh>b.top-gap))continue
      // Prefer a short leader beside the marker over a chip that obscures it.
      if(i&&points.some(q=>q.x>=left-6&&q.x<=left+bw+6&&q.y>=top-6&&q.y<=top+bh+6))distance+=2304
      if(distance>=cost)continue
      best={left,top,right:left+bw,bottom:top+bh}
      cost=distance
    }
    // Very large browser text can leave no free rectangle. Use two evenly spaced columns.
    if(!best)return size.map((s,j)=>j===0?{x:w/2,y:h/2}:{
      x:j%2?gap+s.w/2:w-gap-s.w/2,
      y:h*[.10,.31,.69,.90][Math.floor((j-1)/2)]
    })
    placed.push(best)
  }
  return placed.map(b=>({x:(b.left+b.right)/2,y:(b.top+b.bottom)/2}))
}

export function createGraph(host,names,select){
  host.innerHTML=`<div class="graph-stage">
    <div class="graph-tools">
      <div class="switch" role="group" aria-label="Graph projection">
        <button data-mode="2d" aria-label="2D view">2D</button>
        <button data-mode="3d" aria-label="3D view">3D</button>
      </div>
      <div class="switch" role="group" aria-label="Graph controls">
        <button data-control="left" aria-label="Rotate left" title="Rotate left">↺</button>
        <button data-control="right" aria-label="Rotate right" title="Rotate right">↻</button>
        <button data-control="out" aria-label="Zoom out" title="Zoom out">${icon('minus')}</button>
        <output id="graph-zoom" aria-label="Zoom"></output>
        <button data-control="in" aria-label="Zoom in" title="Zoom in">${icon('plus')}</button>
        <button data-control="reset" aria-label="Reset view" title="Reset view">${icon('crosshair')}</button>
      </div>
    </div>
    <div id="nodes">
      <div class="diagram" role="group" aria-label="Research topics" aria-describedby="graph-help">
        <canvas aria-hidden="true"></canvas>
        <button class="node center">MD. NASIF RAFIDI</button>
        ${names.map(name=>`<button class="node">${name}</button>`).join('')}
      </div>
    </div>
    <div id="graph-help"></div>
  </div><div class="evidence" id="related" aria-live="polite"></div>`
  const scene=$('#nodes .diagram',host),canvas=$('canvas',scene)
  const ctx=canvas.getContext('2d'),buttons=all('.node',scene)
  const zoom=$('#graph-zoom',host),tools=$('.graph-tools',host)
  icons(tools)
  const view={...initial,mode:'3d'}
  let width=0,height=0,points=[],labels=[],selected=0
  let visible=false,frame=0,last=0,time=0

  function update(){
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(!w||!h)return
    const ratio=Math.min(2,devicePixelRatio||1)
    if(width!==w||height!==h||canvas.width!==Math.round(w*ratio)){
      width=w;height=h
      canvas.width=Math.round(w*ratio)
      canvas.height=Math.round(h*ratio)
      ctx.setTransform(ratio,0,0,ratio,0,0)
    }
    view.project=camera(view,w,h)
    points=[{x:w/2,y:h/2,z:0},...projectBranches(names.length,view,w,h)]
    labels=labelsFor(points,buttons,w,h)
    buttons.forEach((button,i)=>{
      button.style.left=labels[i].x+'px'
      button.style.top=labels[i].y+'px'
      button.style.setProperty('--depth',points[i].z.toFixed(3))
    })
    draw()
  }

  function line(a,b,color,weight=1){
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y)
    ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.stroke()
  }
  function dot(p,r,color){
    ctx.beginPath();ctx.arc(p.x,p.y,r,0,tau)
    ctx.fillStyle=color;ctx.fill()
  }
  function sphere(){
    const {x,y}=points[0]
    const r=Math.min(width,height)*.30*view.zoom/100/Math.sqrt(1-.38**2)
    const shell=ctx.createRadialGradient(x,y,0,x,y,r)
    shell.addColorStop(0,'#0b91dd0a')
    shell.addColorStop(.82,'#127bca24')
    shell.addColorStop(.97,'#2cd9ff35')
    shell.addColorStop(1,'#77eaff5c')
    dot(points[0],r,shell)
    // Longitude and latitude curves use exactly the same perspective as the nodes.
    function curve(at){
      let front=false
      ctx.beginPath()
      for(let j=0;j<=64;j++){
        const p=at(j*tau/64)
        if(!j||front!==(p.z>.38)){
          ctx.stroke()
          front=p.z>.38
          ctx.strokeStyle=front?'#5bdfff66':'#39bafa2e'
          ctx.lineWidth=front?1:.8
          ctx.beginPath();ctx.moveTo(p.x,p.y)
        }else ctx.lineTo(p.x,p.y)
      }
      ctx.stroke()
    }
    for(let i=0;i<6;i++){
      const longitude=i*PI/6
      curve(a=>view.project(cos(a)*cos(longitude),sin(a),cos(a)*sin(longitude)))
    }
    for(let i=-3;i<=3;i++){
      const lat=i*PI/8
      curve(a=>view.project(cos(a)*cos(lat),sin(lat),sin(a)*cos(lat)))
    }
  }

  function draw(){
    if(!points.length)return
    ctx.clearRect(0,0,width,height)
    const center=points[0],spatial=view.mode==='3d'
    if(spatial)sphere()
    for(let i=1;i<points.length;i++){
      const p=points[i],active=selected===i-1
      const muted=buttons[i].classList.contains('unmatched')
      const color=active?'#79efff':muted?'#35516a':'#4a9fc4'
      const r=spatial?6+p.z*3:4
      line(center,p,color,active?2:1)
      line(p,labels[i],color)
      if(active&&motion()){
        const k=time%1
        dot({x:center.x+(p.x-center.x)*k,y:center.y+(p.y-center.y)*k},3,'#ecffff')
      }
      if(spatial){
        const halo=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r*4)
        halo.addColorStop(0,color+'88');halo.addColorStop(1,color+'00')
        dot(p,r*4,halo)
        const orb=ctx.createRadialGradient(p.x-r*.32,p.y-r*.36,0,p.x,p.y,r)
        orb.addColorStop(0,'#f4ffff');orb.addColorStop(.4,color);orb.addColorStop(1,'#144168')
        dot(p,r,orb)
      }else dot(p,r,color)
      if(active){
        ctx.beginPath();ctx.arc(p.x,p.y,r+5,0,tau)
        ctx.lineWidth=1.5;ctx.strokeStyle=color;ctx.stroke()
      }
    }
  }

  function animate(now){
    frame=0
    if(!visible||host.hidden||!motion()||selected<0||document.hidden)return
    if(now-last>=40){
      time+=Math.min(now-last,80)/1600
      last=now;draw()
    }
    frame=requestAnimationFrame(animate)
  }
  function refresh(){
    update()
    if(visible&&!frame&&motion())frame=requestAnimationFrame(animate)
  }
  onScreen(host,shown=>{
    visible=shown
    document.body.classList.toggle('graph-visible',shown)
    refresh()
  },'0px')
  const resize=new ResizeObserver(refresh)
  resize.observe(canvas)
  buttons.forEach(b=>resize.observe(b))
  document.addEventListener('portfolio-motion',refresh)
  document.addEventListener('visibilitychange',refresh)

  function command(action){
    const spatial=view.mode==='3d'
    if(action==='2d'||action==='3d'){
      view.mode=action
      scene.dataset.mode=action
      for(const b of all('[data-mode]',tools)){
        b.classList.toggle('active',b.dataset.mode===action)
        b.setAttribute('aria-pressed',String(b.dataset.mode===action))
      }
      $('#graph-help',host).innerHTML=action==='3d'
        ?tr('Drag to orbit · Select a topic for related work','ঘুরিয়ে দেখতে টানুন · সম্পর্কিত কাজ দেখতে বিষয় বেছে নিন')
        :tr('Drag to rotate · Select a topic for related work','ঘোরাতে টানুন · সম্পর্কিত কাজ দেখতে বিষয় বেছে নিন')
    }else if(action==='reset')Object.assign(view,initial)
    else if(action==='in'||action==='out')view.zoom=clamp(view.zoom+(action==='in'?10:-10),60,150)
    else if(action==='left'||action==='right')view[spatial?'yaw':'roll']+=(action==='left'?-1:1)*PI/8
    else if(spatial)view.pitch=clamp(view.pitch+(action==='up'?.2:-.2),-1.4,1.4)
    zoom.value=view.zoom+'%'
    $('[data-control=in]',tools).disabled=view.zoom===150
    $('[data-control=out]',tools).disabled=view.zoom===60
    update()
  }

  all('button',tools).forEach(b=>b.onclick=()=>command(b.dataset.mode||b.dataset.control))
  buttons.forEach((button,i)=>button.onclick=()=>select(i-1))
  $('.graph-stage',host).addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey)return
    const action={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down','+':'in','=':'in','-':'out',Home:'reset'}[e.key]
    if(!action||view.mode==='2d'&&['up','down'].includes(action))return
    e.preventDefault()
    command(action)
  })

  let drag=null,moved=false
  scene.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    moved=false
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,...view}
    e.target.setPointerCapture(e.pointerId)
  }
  scene.onpointermove=e=>{
    if(drag?.id!==e.pointerId)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(!moved&&Math.hypot(dx,dy)<4)return
    moved=true
    if(view.mode==='3d'){
      view.yaw=drag.yaw+dx*.009
      view.pitch=clamp(drag.pitch-dy*.009,-1.4,1.4)
    }else view.roll=drag.roll+dx*.009
    update()
  }
  scene.onlostpointercapture=scene.onpointercancel=e=>{if(drag?.id===e.pointerId)drag=null}
  scene.addEventListener('click',e=>{
    if(moved&&e.detail){e.preventDefault();e.stopPropagation()}
    moved=false
  },true)
  canvas.onclick=e=>{
    const distances=points.map(p=>Math.hypot(p.x-e.offsetX,p.y-e.offsetY))
    const nearest=Math.min(...distances)
    if(nearest<16)select(distances.indexOf(nearest)-1)
  }
  command(view.mode)
  return (index,matching)=>{
    selected=index
    buttons.forEach((b,i)=>{
      b.classList.toggle('active',i===index+1)
      b.setAttribute('aria-pressed',String(i===index+1))
      b.classList.toggle('unmatched',i>0&&!matching[i-1])
    })
    refresh()
  }
}
