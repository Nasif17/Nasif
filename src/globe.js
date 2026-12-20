import {KTX2Loader} from 'three/examples/jsm/loaders/KTX2Loader.js'
import * as T from 'three'
import {mesh} from 'topojson-client'
import world from 'world-atlas/countries-110m.json'
import {places} from './data.js'
import {motion,onScreen} from './ui.js'
export function globe(host,select){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.01,12),earth=new T.Group()
 const {sin,cos,PI}=Math
 const rad=PI/180
 function pos(lon,lat,r){return new T.Vector3(r*cos(lat*rad)*cos(lon*rad),r*sin(lat*rad),-r*cos(lat*rad)*sin(lon*rad))}
 const ball=new T.Mesh(new T.SphereGeometry(1,72,54),new T.MeshPhongMaterial({shininess:5,specular:0x162e40}))
 earth.add(ball)
 const loader=new KTX2Loader().setTranscoderPath('./basis/').detectSupport(renderer)
 function apply(tex){
 loader.dispose()
 tex.colorSpace=T.SRGBColorSpace;ball.material.map=tex;ball.material.needsUpdate=true
 host.classList.add('ready');draw()
 }
 loader.load('./assets/earth.ktx2',tex=>{host.dataset.format='KTX2';apply(tex)},undefined,()=>new T.TextureLoader().load('./assets/earth.jpg',apply))
 const rim=new T.ShaderMaterial({
 vertexShader:'varying vec3 n; void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
 fragmentShader:'varying vec3 n;void main(){gl_FragColor=vec4(.15,.68,1.,.46*pow(1.-abs(normalize(n).z),3.));}',
 transparent:true,blending:T.AdditiveBlending,depthWrite:false
 })
 earth.add(new T.Mesh(new T.SphereGeometry(1.01,64,42),rim))
 const lines=mesh(world,world.objects.countries).coordinates.flatMap(ring=>ring.slice(1).flatMap(([x,y],i)=>[pos(...ring[i],1.003),pos(x,y,1.003)]))
 earth.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(lines),new T.LineBasicMaterial({color:0x66ffff,transparent:true,opacity:.49})))
 const pins=places.map(([,lat,lon])=>{
 const m=new T.Mesh(new T.SphereGeometry(.012,16,10),new T.MeshBasicMaterial({color:0x75ffff}))
 m.position.copy(pos(lon,lat,1.009));earth.add(m);return m
 })
 const light=new T.DirectionalLight(0xccefff,2.65)
 light.position.set(-2,3,3)
 scene.add(earth,light,new T.AmbientLight(0xbdcfff,.75))
 const canvas=renderer.domElement
 host.appendChild(canvas)
 let moving=true,frame=0,visible=false,last=0,drag,selected=0,until=0
 camera.position.z=3.2
 function draw(){if(host.clientWidth)renderer.render(scene,camera)}
 function animate(now){
 frame=0
 if(!moving||!visible||!motion())return
 if(now-last>33){if(now>until)earth.rotation.y+=.0023;pins[selected].scale.setScalar(1.24+.24*sin(now*.004));last=now;draw()}
 frame=requestAnimationFrame(animate)
 }
 function start(){draw();if(!frame&&visible&&motion()&&moving)frame=requestAnimationFrame(animate)}
 function focus(i){
 const [,lat,lon]=places[i];selected=i
 earth.rotation.set(lat*rad,(lon+90)*rad,0,'XYZ')
 pins.forEach((m,j)=>{m.material.color.setHex(i===j?0xffc668:0x4cffff);m.scale.setScalar(i===j?1.2:.75)})
 until=performance.now()+4400;start()
 }
 const resize=()=>{const w=host.clientWidth;if(w){renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(w,w,false);start()}}
 new ResizeObserver(resize).observe(host)
 onScreen(host,show=>{visible=show;start()},'0px')
 document.addEventListener('portfolio-motion',start)
 canvas.onpointerdown=e=>{moving=false;drag=[e.clientX,e.clientY,earth.rotation.x,earth.rotation.y];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{
 if(!drag)return
 earth.rotation.y=drag[3]+(e.clientX-drag[0])*.009
 earth.rotation.x=T.MathUtils.clamp(drag[2]+(e.clientY-drag[1])*.008,-1.48,1.48)
 draw()
 }
 canvas.onpointerup=e=>{
 if(!drag||Math.hypot(e.clientX-drag[0],e.clientY-drag[1])>8)return
 const b=canvas.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},camera)
 const hit=ray.intersectObjects([ball,...pins])[0]
 if(hit&&pins.includes(hit.object))select(pins.indexOf(hit.object))
 }
 canvas.onlostpointercapture=()=>drag=null
 resize();focus(selected)
 return {focus,control(name){
 if(name==='spin'){if(motion()){moving=!moving;until=0}else earth.rotation.y+=.38}
 else camera.position.z=T.MathUtils.clamp(camera.position.z+(name==='near'?-.4:.4),1.45,4.2)
 start()
 }}
}
