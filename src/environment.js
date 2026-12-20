import * as T from 'three'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import {PI,TAU,cos,sin,group,box,glow,steel,blue,cyan,ink,V,sign} from './parts.js'
import {nova} from './nova.js'
import {hologram} from './brain.js'
import {laboratory,screen,stations,exhibits} from './room.js'

export {stations}
export function setup(canvas,quality){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.05,55)
  const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
  const env=pmrem.fromScene(room,.035)
  scene.environment=env.texture;scene.environmentIntensity=.71
  room.dispose();pmrem.dispose()
  scene.fog=new T.FogExp2(0x031322,.048)
  scene.background=new T.Color(0x030911)
  function lamp(color,i,x,y,z){
    const l=new T.DirectionalLight(color,i)
    l.position.set(x,y,z);scene.add(l);return l
  }
  const mainLight=lamp(0xebfaff,1.77,-4,5,4)
  lamp(0x1e91f2,1.82,4,2,-2)
  lamp(0x60efff,1.66,-2,2,-4)
  const hero=nova(),projection=hologram(quality==='lite'?.78:1)
  scene.add(hero.root)
  mainLight.shadow.mapSize.set(1024,1024)
  mainLight.shadow.bias=-.00012;mainLight.shadow.normalBias=.026
  hero.root.traverse(o=>{if(o.isMesh&&!o.material.transparent&&o.material.isMeshStandardMaterial){o.castShadow=true;o.receiveShadow=true}})
  renderer.shadowMap.type=T.PCFSoftShadowMap
  function shadows(){renderer.shadowMap.enabled=mainLight.castShadow=quality==='ultra'}
  shadows()
  hero.display.add(projection.root)
  const terminal=screen(hero.display,0,0,0,1.39,.82)
  terminal.rotation.y=.29
  const comm=group(hero.display)
  box(comm,ink,0,0,0,1.02,.68,.05,.05)
  sign(comm,'@',0,0,.034,1.34,.55,'#21ecff')
  terminal.visible=comm.visible=false
  const lab=laboratory(scene)
  // Separate the dark equipment bay from the task lights aimed at NOVA.
  lab.traverse(o=>{
    if(!o.isMesh)return
    const lit=o.material.isMeshStandardMaterial
    o.material=o.material.clone()
    if(lit){o.material.envMapIntensity=.14;o.material.metalness=.41;o.material.roughness=.71}
    o.material.color.multiplyScalar(lit?.032:o.material.map?.30:.58)
  })
  for(const x of [-2.39,2.39]){
    const glint=glow(lab,x,3.58,-4.26,1,.44)
    glint.scale.set(.9,5,1)
  }
  glow(lab,0,3.18,-2,7,.32,0x007dff)
  const stars=[]
  for(let i=0;i<650;i++)stars.push(sin(i*1.45)*8,cos(i*i)*4+3,sin(i*4.97)*6)
  const dust=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(stars,3)),new T.PointsMaterial({size:.012,color:0x5adeff,transparent:true,opacity:.54}))
  scene.add(dust)
  const bkg=new T.Color(0x030911)
  let time=.65, frame=0, last=0, section='home', paused=false, mode='hero',needs=true, dialogOpen=false
  let width=0,height=0, factor=1, entrance=0
  const target=V(), gaze=V()
  function size(){
    width=canvas.clientWidth;height=canvas.clientHeight
    if(!height||!width)return
    factor=Math.min(devicePixelRatio,quality==='ultra'?1.8:quality==='balanced'?1.35:width<680?1.33:1)
    dust.visible=mode!=='dock'&&quality!=='lite'
    renderer.setPixelRatio(factor)
    renderer.setSize(width,height,false)
    camera.aspect=width/height
    needs=true
    drawOnce()
  }
  function view(){
    camera.clearViewOffset();camera.rotation.order='YXZ'
    camera.rotation.set(0,0,0)
    if(mode==='lab'){labCamera();return}
    if(mode==='dock'){
      const full=['research','projects','contact'].includes(section)
      camera.fov=full?38:32;camera.position.set(full?-.42:0,full?2.89:3.55,full?7.12:3.93)
    }else{
      const aspect=width/height
      camera.fov=34
      const distance=aspect<1.18?Math.max(8.32,7.3/aspect):Math.max(8.92,12.47/aspect)
      const x=aspect<1.18?.124:.262
      const scroll=paused?0:Math.min(1,scrollY/height)
      camera.position.set(-.29*entrance,2.52+entrance*1.17-.3*scroll,distance*(1-entrance)*(1-.036*scroll)+1.22*entrance)
      camera.setViewOffset(width,height,-width*x*(1-entrance),0,width,height)
    }
    camera.updateProjectionMatrix()
  }
  function drawOnce(){if(!frame && !document.hidden && quality!=='accessible')frame=requestAnimationFrame(loop)}
  function loop(now){
    frame=0
    if(document.hidden || !width || !height || (dialogOpen&&mode!=='lab'))return
    if(!paused || (mode==='lab'&&walking.size)||needs || entrance)drawOnce()
    const diff=now-last
    if(!needs && diff<(mode==='dock'||quality==='lite'?30:15))return
    const dt=Math.min(.06,diff/1000);last=now
    if(!paused)time+=dt
    if(entrance){entrance=paused?0:Math.max(0,entrance-dt*1.03)}
    gaze.lerp(target,paused?1:1-Math.exp(-dt*6))
    mainLight.position.x=-4+gaze.x*.52;mainLight.position.y=5+gaze.y*.36
    hero.update(time,dt,gaze,section,section==='research')
    projection.update(time)
    dust.rotation.y=time*.018
    if(mode==='dock')projection.root.visible=section==='research'
    view()
    if(mode==='lab')move(dt)
    renderer.render(scene,camera)
    needs=false
  }
  function sectionMode(id,immersive=false){
    section=id
    mode=immersive?'lab':id==='home'?'hero':'dock'
    lab.visible=dust.visible=mode!=='dock'
    scene.background=mode==='dock'?null:bkg
    terminal.visible=id==='projects'
    comm.visible=id==='contact'
    projection.root.visible=!terminal.visible&&!comm.visible
    hero.root.position.set(0,0,0);hero.root.visible=!immersive
    if(booths)booths.visible=immersive
    if(immersive)reset()
    size()
  }
  document.addEventListener('pointermove',e=>{
    if(paused||mode==='lab')return
    const r=canvas.getBoundingClientRect()
    target.set(T.MathUtils.clamp((e.clientX-r.left-r.width*(mode==='dock'?.5:.706))/Math.max(170,r.width*.38),-1,1),
      T.MathUtils.clamp((r.top+r.height*.33-e.clientY)/Math.max(150,r.height*.54),-1,1),0)
  },{passive:true})
  document.addEventListener('visibilitychange',drawOnce)
  new ResizeObserver(size).observe(canvas)
  let booths, guided=true, index=0, turn=0, tilt=0, drag=null, walking=new Set(),scrollLock=0
  const location=V(0,1.94,1.25),picker=new T.Raycaster()
  function focus(i){
    index=(i+stations.length)%stations.length
    guided=true;needs=true
    window.dispatchEvent(new CustomEvent('station',{detail:index}))
    drawOnce()
  }
  function reset(){
    if(!booths)booths=exhibits(scene)
    booths.visible=true
    hero.root.visible=false
    turn=tilt=0;location.set(0,1.94,1.25)
    walking.clear();focus(0)
  }
  function tour(value){
    guided=value
    if(value)focus(index)
    else window.dispatchEvent(new CustomEvent('station',{detail:-1}))
  }
  function labCamera(){
    camera.fov=width/height<.88?68:48
    if(guided){
      const angle=-index*TAU/stations.length
      const delta=Math.atan2(sin(angle-turn),cos(angle-turn))
      turn+=delta*(paused?1:.11)
      tilt+=(.062-tilt)*(paused?1:.12)
      location.lerp(V(-.88*sin(angle),1.89,1.25-.88*cos(angle)),paused?1:.115)
    }
    camera.position.copy(location)
    camera.rotation.set(-tilt,turn,0,'YXZ')
    camera.updateProjectionMatrix()
  }
  function key(name,enabled){
    if(enabled){if(guided)tour(false);walking.add(name)}
    else walking.delete(name)
    needs=true;drawOnce()
  }
  function move(dt){
    if(guided)return
    const sign=(a,b)=>Number(walking.has(a))-Number(walking.has(b))
    const dir=V(sign('d','a'),0,sign('s','w')).normalize().applyAxisAngle(V(0,1,0),turn)
    location.addScaledVector(dir,dt*2.11)
    const r=Math.hypot(location.x,location.z-1.25)
    if(r>3.05){location.x*=3.05/r;location.z=1.25+(location.z-1.25)*3.05/r}
    turn+=sign('arrowleft','arrowright')*dt*1.6
  }
  function interact(e){
    const box=canvas.getBoundingClientRect()
    picker.setFromCamera({x:(e.clientX-box.left)*2/box.width-1,y:1-(e.clientY-box.top)*2/box.height},camera)
    let o=picker.intersectObjects(booths.children,true)[0]?.object
    while(o && o.parent!==booths)o=o.parent
    if(o)window.dispatchEvent(new CustomEvent('portal',{detail:o.userData.station}))
  }
  canvas.addEventListener('pointerdown',e=>{
    if(mode!=='lab')return
    canvas.setPointerCapture(e.pointerId)
    drag={x:e.clientX,y:e.clientY,start:turn,t:tilt,free:!guided}
  })
  canvas.addEventListener('pointermove',e=>{
    if(mode!=='lab'||!drag||!drag.free)return
    needs=true;drawOnce()
    turn=drag.start+(e.clientX-drag.x)*.006
    tilt=T.MathUtils.clamp(drag.t+(e.clientY-drag.y)*.005,-.67,.88)
  })
  canvas.addEventListener('pointerup',e=>{
    if(!drag||mode!=='lab')return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(Math.hypot(dx,dy)<9)interact(e)
    else if(guided)focus(index+(dx+dy<0?1:-1))
    drag=null
  })
  canvas.addEventListener('pointercancel',()=>{drag=null})
  canvas.addEventListener('wheel',e=>{
    if(mode!=='lab'||!guided)return
    e.preventDefault()
    if(e.timeStamp-scrollLock>420){focus(index+Math.sign(e.deltaY));scrollLock=e.timeStamp}
  },{passive:false})
  window.addEventListener('blur',()=>walking.clear())

  size()
  return {
    section:sectionMode,
    enter(){entrance=.95;drawOnce()},
    pause(value){paused=value;needs=true;drawOnce()},
    overlay(value){dialogOpen=value;needs=true;drawOnce()},
    quality(value){quality=value;shadows();size()},
    acknowledge(){hero.acknowledge();drawOnce()},
    tour, reset, focus, key,
    render(){view();renderer.render(scene,camera)}
  }
}
