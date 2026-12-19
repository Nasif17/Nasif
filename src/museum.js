import * as T from 'three'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import {group,box,mesh,cyl,ring,metal,steel,ink,cyan,glow,texture} from './parts.js'
import {awards,cert,path} from './data.js'
import {motion} from './ui.js'

// The rotatable object is a physical display frame. Only supplied images appear inside it.
export function museum(host){
 const render=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.01,20)
 const pmrem=new T.PMREMGenerator(render),room=new RoomEnvironment()
 scene.environment=pmrem.fromScene(room,.04).texture
 scene.environmentIntensity=.74
 room.dispose();pmrem.dispose()
 const cabinet=group(scene),pivot=group(scene,0,.14,0)
 const dark=metal(0x0a1e34,.72,.28),trim=metal(0xb4d4e4,.86,.21)
 const glass=new T.MeshPhysicalMaterial({color:0xcbffff,roughness:.16,metalness:.2,transparent:true,opacity:.07,clearcoat:.94,depthWrite:false})
 for(const sign of [-1,1]){
 box(cabinet,trim,sign*1.19,0,-.3,.026,2.65,.048)
 box(cabinet,cyan,sign*1.17,0,-.3,.009,2.61,.022)
 box(cabinet,glass,sign*1.19,0,0,.012,2.65,.6)
 }
 box(cabinet,dark,0,1.32,0,2.45,.078,.8,.023)
 box(cabinet,cyan,0,1.29,.398,1.99,.01,.015)
 cyl(cabinet,dark,0,-.837,0,1.1,.107,1.11)
 cyl(cabinet,steel,0,-.771,0,.93,.043,.98)
 ring(cabinet,cyan,0,-.786,0,.972,.011,'y')
 ring(cabinet,trim,0,-.752,0,.774,.012,'y')
 cyl(cabinet,ink,0,-.725,0,.45,.06,.45)
 const light=new T.SpotLight(0xd5faff,28,5,.72,.75)
 light.position.set(.18,1.85,.93);scene.add(light,light.target)
 const glow1=glow(scene,0,1.21,0,2,.6,0x79ecff);glow1.scale.set(3,1.35,1)
 camera.position.set(0,.2,4.96);camera.lookAt(0,0,0)
 const frame=box(pivot,trim,0,0,0,1,1,.084)
 const back=box(pivot,ink,0,0,.04,1,1,.029)
 const picture=mesh(pivot,new T.PlaneGeometry(),new T.MeshBasicMaterial(),0,0,.056)
 const front=box(pivot,glass,0,0,.07,1,1,.016)
 const cache=new Map(),loader=new T.TextureLoader()
 host.prepend(render.domElement)
 let target=0,raf=0,selected=-1
 function draw(){
 raf=0
 if(!host.clientWidth)return
 const delta=target-pivot.rotation.y
 pivot.rotation.y+=!motion()?delta:delta*.15
 pivot.position.y+=(.14-pivot.position.y)*(motion()?.12:1)
 light.intensity=23+(.14-pivot.position.y)*130
 render.render(scene,camera)
 if(Math.abs(delta)>.001||Math.abs(pivot.position.y-.14)>.001)raf=requestAnimationFrame(draw)
 }
 const refresh=()=>{if(!raf)raf=requestAnimationFrame(draw)}
 function size(){
 const w=host.clientWidth,h=host.clientHeight
 if(!w||!h)return
 camera.aspect=w/h;camera.updateProjectionMatrix()
 render.setPixelRatio(Math.min(1.65,devicePixelRatio));render.setSize(w,h,false)
 refresh()
 }
 function display(i){
 selected=i
 const [title,org,date,,certId]=awards[i]
 const update=tex=>{
 cache.set(i,tex)
 if(i!==selected)return
 tex.colorSpace=T.SRGBColorSpace
 const ratio=tex.image.width/tex.image.height
 const w=Math.min(1.92,1.54*ratio),h=w/ratio
 frame.scale.set(w+.085,h+.085,.084);back.scale.set(w+.05,h+.05,.029)
 picture.scale.set(w,h,1);front.scale.set(w,h,.016)
 picture.material.map=tex;picture.material.needsUpdate=true
 pivot.position.y=motion()?-.017:.14
 host.classList.add('framed')
 refresh()
 }
 if(cache.has(i))update(cache.get(i))
 else if(certId)loader.load(i===1?'./assets/crest/aiub-poster-crest-2026.webp':path(cert(certId).thumbnail),update,undefined,()=>host.classList.remove('framed'))
 else update(texture((c,w,h)=>{
 c.fillStyle='#051428';c.fillRect(0,0,w,h);c.textAlign='center'
 c.font='500 38px "IBM Plex Mono"';c.fillStyle='#6deaff';c.fillText('CV RECORD  /  '+date,w/2,155,w-130)
 c.fillStyle='#fff';c.font='600 73px "Space Grotesk Variable"';c.fillText(title,w/2,316,w-100)
 c.font='36px "Inter Variable"';c.fillStyle='#b8e6ff';c.fillText(org,w/2,440,w-170)
 },1024,600))
 }
 new ResizeObserver(size).observe(host);size()
 return {display,rotate(a){target=a*Math.PI/180;refresh()}}
}
