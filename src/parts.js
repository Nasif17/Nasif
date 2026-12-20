import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export const {PI,sin,cos}=Math, TAU=2*PI
export const V=(...v)=>new T.Vector3(...v)
export function group(parent,x=0,y=0,z=0){
  let g=new T.Group()
  parent?.add(g)
  g.position.set(x,y,z)
  return g
}
export const metal=(color,m=.44,r=.3)=>new T.MeshStandardMaterial({color,metalness:m,roughness:r})
export const flat=color=>new T.MeshBasicMaterial({color,toneMapped:false})
export const white=metal(0xe4f1ff,.36,.26),snow=metal(0xffffff,.23,.25),steel=metal(0x8095ab,.82,.23),ink=metal(0x081524,.6,.27),visor=metal(0x030912,.59,.14),black=metal(0x101820,.48,.38),ice=flat(0xbfffff),cyan=flat(0x00daff),blue=flat(0x1570ae)
export function mesh(p,geo,m,x=0,y=0,z=0){
  const o=new T.Mesh(geo,m)
  o.position.set(x,y,z);p.add(o);return o
}
const unit=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,32,20)
export function box(p,m,x,y,z,w,h,d,b=0){
  const o=mesh(p,b?new RoundedBoxGeometry(w,h,d,2,b):unit,m,x,y,z)
  if(!b)o.scale.set(w,h,d);return o
}
export function ball(p,m,x,y,z,w,h=w,d=w){const o=mesh(p,sphere,m,x,y,z);o.scale.set(w,h,d);return o}
export function cyl(p,m,x,y,z,r,h,r2=r,axis='y',n=36){
  const o=mesh(p,new T.CylinderGeometry(r,r2,h,n),m,x,y,z)
  if(axis==='x')o.rotation.z=-PI/2
  if(axis==='z')o.rotation.x=PI/2
  return o
}
export function ring(p,m,x,y,z,r,a,axis='z',n=64){
  const o=mesh(p,new T.TorusGeometry(r,a,8,n),m,x,y,z)
  if(axis==='x')o.rotation.y=PI/2
  if(axis==='y')o.rotation.x=PI/2
  return o
}
export function line(p,m,points,r,closed=false,steps=30){
  return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(pt=>V(...pt)),closed),steps,r,7,closed),m)
}
export function rod(p,m,a,b,r,r2=r){
  const from=V(...a),to=V(...b),dir=to.clone().sub(from)
  const o=cyl(p,m,...from.lerp(to,.5).toArray(),r,dir.length(),r2)
  o.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize());return o
}
// Loft armor panels from elliptical cross sections, with a curved front visor.
export function shell(p,m,rows,start=-PI,end=PI,segments=64){
  const positions=[],indices=[]
  rows.forEach(([y,w,d,z=0,curve=0],j)=>{
    for(let i=0;i<=segments;i++){
      const a=start+(end-start)*i/segments
      positions.push(w*sin(a),y+curve*cos(a),z+d*cos(a))
      const k=positions.length/3-1
      if(j&&i)indices.push(k-segments-2,k-segments-1,k,k-segments-2,k,k-1)
    }
  })
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  return mesh(p,geo,m)
}
export function texture(draw,w=512,h=256){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
export function sign(p,text,x,y,z,w,h,color='#afeefe',bg='transparent'){
  const map=texture((c,W,H)=>{
    c.fillStyle=bg;c.fillRect(0,0,W,H);c.fillStyle=color;c.font='bold 78px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(text,W/2,H/2,W-10)
  },640,100)
  return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z)
}
const glowMap=texture(c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64)
  for(const [s,a] of [[0,1],[.15,.58],[.4,.14],[1,0]]) g.addColorStop(s,'rgba(255,255,255,'+a+')')
  c.fillStyle=g;c.fillRect(0,0,128,128)
},128,128)
export function glow(p,x,y,z,size,opacity=.5,color=0x00dfff){
  const s=new T.Sprite(new T.SpriteMaterial({map:glowMap,blending:T.AdditiveBlending,color,opacity,transparent:true,depthWrite:false}))
  p.add(s);s.position.set(x,y,z);s.scale.setScalar(size);return s
}
// Batch rigid parts by material. Moving joints keep their own local frames.
export function batch(root){
  const groups=new Map()
  root.updateWorldMatrix(true,true)
  const inverse=root.matrixWorld.clone().invert()
  root.traverse(o=>{
    if(!o.isMesh || o.isInstancedMesh || o.material.transparent || o.userData.dynamic)return
    if(!groups.has(o.material))groups.set(o.material,[])
    groups.get(o.material).push(o)
  })
  for(const [material,list] of groups){
    if(list.length<2)continue
    const blocks=list.filter(o=>o.geometry===unit)
    if(blocks.length>=24){
      const instances=new T.InstancedMesh(unit,material,blocks.length)
      blocks.forEach((o,i)=>{instances.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld));o.removeFromParent()})
      root.add(instances)
    }
    if(!list.some(o=>o.parent))continue
    const parts=list.filter(o=>o.parent).map(o=>{
      const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
      g.deleteAttribute('uv')
      g.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld))
      o.removeFromParent();return g
    })
    mesh(root,mergeGeometries(parts),material)
  }
  return root
}
