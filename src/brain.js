import * as T from 'three'
import {group,mesh,glow,cyan,ice,blue,ring,PI,sin,cos,V,TAU} from './parts.js'

// Two folded hemispheres, paired cerebellar lobes and a tapered brain stem.
export function brain(quality=1){
  const root=new T.Group(),cloud=group(root)
  const positions=[],colors=[],edges=[],lines=[]
  for(const side of [-1,1]){
    const u=Math.round(100*quality),v=Math.round(60*quality),start=positions.length/3
    for(let j=0;j<=v;j++)for(let i=0;i<=u;i++){
      const a=TAU*i/u,b=PI*(j/v-.5)
      let x=cos(a)*cos(b),y=sin(b),z=sin(a)*cos(b)
      const wave=sin(12*y+8*x+2*sin(5*z))+sin(13*z+4*y+2*cos(8*x))+cos(14*x+3*sin(7*y))
      const groove=Math.exp(-wave*wave*4)
      const r=1-.102*groove+.024*wave
      const w=(x+1)*.5
      const X=side*(.022+(.56*w+.09*sqrt(w))*r)
      const Y=.515*y*r+.13-.084*z*z-.075*z-.105*Math.max(0,-y)*cos(5*z)
      const Z=.8*z*r
      const k=positions.length/3
      positions.push(X,Y,Z)
      colors.push(.09+.68*groove,.58+.38*groove,1)
      if(j && i && (i%4===0 || j%5===0)){
        edges.push(k,k-1,k,k-u-1)
        if(i%3===0)edges.push(k,k-u-2)
      }
      if(j && i && groove>.52)lines.push(k,k-u-1)
    }
  }
  function sqrt(v){return Math.sqrt(Math.max(0,v))}
  for(let i=0;i<1100;i++){
    const b=i*2.399,y=1-(i%550)/275,w=sqrt(1-y*y)
    positions.push((i>=550?1:-1)*.174+.185*w*cos(b),-.268+.174*y,-.366+.246*w*sin(b))
    colors.push(.25,.83,1)
  }
  for(let i=0;i<340;i++){
    positions.push(.086*cos(i),-.23-.34*i/340,-.204+.074*sin(i))
    colors.push(.13,.75,1)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const glowing={transparent:true,depthWrite:false,blending:T.AdditiveBlending}
  cloud.add(new T.Points(geo,new T.PointsMaterial({...glowing,size:.012,opacity:.84,vertexColors:true})))
  for(const [indices,opacity] of [[edges,.19],[lines,.49]]){
    const g=new T.BufferGeometry();g.setAttribute('position',geo.attributes.position);g.setIndex(indices)
    cloud.add(new T.LineSegments(g,new T.LineBasicMaterial({...glowing,color:0x38ddff,opacity})))
  }
  glow(root,0,0,0,2.28,.54)
  cloud.rotation.set(.16,-.69,-.05)
  return root
}
export function hologram(resolution=1){
  const root=new T.Group(),neural=brain(resolution),base=group(root,0,-.666,0)
  root.add(neural);neural.scale.setScalar(.752)
  for(let i=0;i<3;i++) ring(base,[ice,blue,cyan][i],0,i*.043,0,.17+i*.12,.005,'y')
  const beam=new T.MeshBasicMaterial({color:0x00dbff,opacity:.065,blending:T.AdditiveBlending,transparent:true,depthWrite:false,side:T.DoubleSide})
  mesh(base,new T.CylinderGeometry(.49,.132,.65,44,1,true),beam,0,.32,0)
  glow(base,0,0,0,.83,.8)
  const rays=[]
  for(let i=0;i<32;i++){
    const a=i*2.399
    rays.push(V(0,0,0),V(.58*sin(a),.52+.37*sin(3*a),.58*cos(a)))
  }
  base.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(rays),new T.LineBasicMaterial({color:0x4edfff,opacity:.24,transparent:true,depthWrite:false})))
  const dots=[]
  for(let i=0;i<250;i++)dots.push(sin(i)*.825,cos(i*3.61)*.634,cos(i)*.817)
  const particles=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(dots,3)),new T.PointsMaterial({color:0xbaffff,size:.012}))
  root.add(particles)
  const light=new T.PointLight(0x00cfff,1.7,2.94)
  root.add(light)
  return {root,neural,update(t){neural.rotation.y=.38*sin(.65*t);particles.rotation.y=t*.22;light.intensity=1.72+.2*sin(2*t)}}
}
