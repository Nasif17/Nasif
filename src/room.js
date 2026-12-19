import * as T from 'three'
import {TAU,PI,cos,sin,group,mesh,metal,flat,white,steel,ink,visor,black,ice,blue,cyan,box,ball,cyl,ring,rod,glow,batch,texture,sign,V} from './parts.js'
import {brain} from './brain.js'
export const stations=[
 ['Research archive','research'],['Neural matrix','skills'],['Conference atlas','globe'],
 ['Education','about'],['Trophy museum','achievements'],['Credential vault','certificates'],
 ['Software terminal','projects'],['Research board','methods'],['Communications','contact']
]
const navy=metal(0x081323,.45,.44),panel=metal(0x213448,.62,.3),trim=metal(0x527187,.84,.26)
function chart(i){
  return texture((c,w,h)=>{
    c.fillStyle='#031829';c.fillRect(0,0,w,h)
    c.strokeStyle='#0f4155'
    for(let j=0;j<20;j++){c.strokeRect(j*32,0,1,h);c.strokeRect(0,j*32,w,1)}
    c.fillStyle='#99efff';c.font='17px monospace'
    c.fillText(['NEURAL COMPUTATION','SEQUENCE MODEL','SIGNAL ANALYSIS','MULTILINGUAL NLP'][i%4],25,34)
    for(let j=0;j<7;j++){
      c.strokeStyle=j===1?'#9adfff':'#009ac4';c.beginPath()
      for(let x=0;x<450;x+=3)c.lineTo(x+28,111+sin(x*.048+j*.43)*32*sin(x*.093+i)+2*j+cos(x*.12)*7)
      c.stroke()
    }
    for(let j=0;j<68;j++){c.fillStyle=j%5?'#14678e':'#23dff8';c.fillRect(25+7*j,237,5,-20-35*(.5+.5*sin(j*.41+i)))}
  })
}
export function screen(p,x,y,z,w,h,id=0){
  const g=group(p,x,y,z)
  box(g,ink,0,0,-.06,w+.09,h+.09,.1,.05)
  const face=mesh(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:chart(id)}))
  return g
}
function arm(p,x){
  const g=group(p,x,.6,-.45)
  const pts=[[0,0,0],[0,.43,0],[-.39,1.32,0],[.34,1.72,0],[.49,1.28,.16]]
  pts.forEach((a,i)=>{
    if(i)rod(g,i%2?steel:white,pts[i-1],a,.119,.145)
    cyl(g,black,...a,.176,.32,undefined,'z')
    ring(g,cyan,a[0],a[1],a[2]+.171,.113,.009)
  })
  for(let s of [-1,1])rod(g,steel,[.49+s*.08,1.27,.17],[.49+s*.17,.99,.17],.032)
}
export function laboratory(scene){
  const decor=group(scene)
  box(decor,navy,0,-.11,0,20,.2,21)
  box(decor,navy,0,8,0,21,.14,21)
  for(const s of [-1,1]){
    box(decor,navy,s*9.9,4,0,.1,8,21)
    box(decor,navy,0,4,s*10,20,8,.1)
  }
  for(let i=-9;i<=9;i++){
    box(decor,panel,0,.001,i,20,.006,.017)
    box(decor,panel,i,.001,0,.017,.006,20)
    box(decor,panel,i,7.78,0,.073,.22,20)
  }
  for(const r of [1.68,1.87,2.48,3.15,5.84,6.1]){
    ring(decor,panel,0,.014,0,r,.021,'y',100)
    ring(decor,r===1.87||r===6.1?cyan:blue,0,.035,0,r,.012,'y',100)
  }
  for(const z of [-9.5,-7,-4.55,-2.35]){
    for(const r of [4.2,4.42,5.88]){
      ring(decor,panel,0,2.12,z,r,.136,'z',100)
      ring(decor,r===4.42?blue:trim,0,2.12,z+.082,r,.046,'z',100)
    }
    for(let i=0;i<22;i++){
      const t=i*TAU/22
      const v=group(decor,4.33*cos(t),2.12+4.33*sin(t),z)
      v.rotation.z=t
      box(v,ink,0,0,.04,.61,.35,.45)
      box(v,i%3?blue:ice,0,0,.28,.38,.042,.04)
    }
  }
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const x=s*(3.15+i*.97)
      box(decor,panel,x,2.96,-6.6,.88,5.96,1.23)
      for(let j=0;j<30;j++){
        const y=.2+.18*j
        box(decor,ink,x,y,-5.94,.8,.133,.07)
        box(decor,j%3?blue:cyan,x-.315,y,-5.896,.048,.032,.032)
        if(j%5===0)box(decor,trim,x+.07,y,-5.89,.42,.02,.022)
      }
      box(decor,blue,x-.44,3.04,-5.9,.018,5.7,.03)
    }
    for(let i=0;i<6;i++){
      const z=-8+i*3
      box(decor,ink,3.54*s,6.68,z,.7,.24,2.95)
      box(decor,ice,3.54*s,6.55,z,.32,.04,2.44)
      box(decor,steel,7*s,3,z,.47,6.9,.39)
      box(decor,blue,6.7*s,3,z,.06,4.93,.1)
    }
    for(const x of [2.37,2.52,5.38]){
      box(decor,steel,x*s,3.04,-4.68,.14,6.15,.33)
      box(decor,x===2.37?ice:blue,x*s,3.62,-4.49,.047,3.54,.04)
    }
    for(const r of [1.4,2.2,3.1])ring(decor,r===2.2?ice:blue,0,5.65,0,r,.03,'y')
  }
  for(let i=0;i<3;i++){
    const s=screen(decor,(i-1)*2.04,2.11,-4.02+Math.abs(i-1)*.4,1.94,1.13,i)
    s.rotation.y=-(i-1)*.32
    rod(decor,trim,[(i-1)*2.04,.9,-4],[(i-1)*2.04,2,-4],.085)
  }
  box(decor,ink,0,1.02,-3.72,7,.24,1.69,.09)
  box(decor,cyan,0,1.04,-2.863,6.7,.023,.01)
  box(decor,navy,0,.5,-3.72,6.2,1,1)
  for(let i=0;i<8;i++)box(decor,i%3?ink:steel,0,3+i*.25,-8,4.65,.12,.4)
  sign(decor,'N R     /     L A B',0,4.62,-7.71,3.42,.44)
  for(const side of [-1,1]){
    const station=group(decor,side*3.07,1.7,-1.65)
    station.rotation.y=-side*.55
    box(station,ink,0,-.7,0,1.97,.09,1)
    screen(station,0,.25,0,1.7,1,side+1)
    arm(station,-side*1.05)
  }
  batch(decor)
  return decor
}

// The same station index drives 3D picking and the keyboard-friendly station list.
export function exhibits(scene){
  const room=group(scene,0,0,1.25)
  const library=metal(0xb9c9e2),amber=metal(0xf4b853,.7,.23)
  stations.forEach(([title,id],i)=>{
    const a=-TAU*i/stations.length, booth=group(room,-4.19*sin(a),0,-4.19*cos(a))
    booth.rotation.y=a
    booth.userData.station=i
    cyl(booth,navy,0,.25,0,.973,.5,1.05)
    cyl(booth,panel,0,.66,0,.73,.68,.85)
    ring(booth,cyan,0,.96,0,.81,.017,'y')
    ring(booth,blue,0,.436,0,1,.033,'y')
    box(booth,ink,0,1.03,0,2.03,.14,1.21,.052)
    sign(booth,title.toUpperCase(),0,.77,.845,1.43,.165)
    sign(booth,'0'+(i+1),0,.39,1.04,.42,.14)
    const g=group(booth,0,1.16,0)
    if(id==='research'||id==='projects'){
      for(let k=-1;k<=1;k++){
        const s=screen(g,k*.713,.86,Math.abs(k)*.171,.69,.71,i+k+2)
        s.rotation.y=-k*.5
        cyl(g,steel,k*.714,.29,-.052,.026,.61)
      }
      box(g,steel,0,-.01,.33,1.13,.044,.39)
      for(let k=0;k<11;k++)box(g,ink,k*.091-.458,.025,.31,.071,.022,.32)
    }else if(id==='skills'){
      const b=brain(.57);g.add(b);b.position.y=.78
      ring(g,cyan,0,.2,0,.63,.014,'y')
      const scope=group(g,.83,.03,.24)
      cyl(scope,steel,0,.063,0,.148,.13)
      rod(scope,white,[0,.11,0],[.08,.44,0],.061)
      rod(scope,black,[-.12,.321,0],[.07,.64,0],.07)
    }else if(id==='globe'){
      ball(g,metal(0x045fa6),0,.71,0,.66)
      for(let n=-3;n<=3;n++)ring(g,cyan,0,.71+n*.159,0,Math.sqrt(.446-(n*.159)**2),.006,'y')
      ring(g,white,0,.71,0,.728,.028)
      for(let j=0;j<5;j++)ring(g,cyan,0,.71,0,.67,.006).rotation.y=PI*j/5
    }else if(id==='about'||id==='certificates'){
      for(let n=0;n<2;n++){
        box(g,panel,0,n*.685,0,1.92,.067,.62)
        for(let k=0;k<10;k++)box(g,[steel,white,navy,blue][(k+n)%4],k*.17-.77,n*.685+.314,0,.145,.51+.07*sin(k),.46)
      }
      if(id==='certificates'){
        box(g,library,0,.76,.44,1.12,.82,.05)
        sign(g,'ICCIT   2026',0,.88,.48,.91,.126,'#172f48')
        for(let k=0;k<3;k++)box(g,ink,0,.75-.057*k,.476,.64,.012,.011)
      }
    }else if(id==='achievements'){
      cyl(g,ink,0,.1,0,.42,.24)
      const crest=new T.TextureLoader().load('./assets/crest/aiub-poster-crest-2026.webp')
      crest.colorSpace=T.SRGBColorSpace
      box(g,steel,0,.815,0,1.07,1.2,.069,.026)
      const art=mesh(g,new T.PlaneGeometry(.99,1.13),new T.MeshBasicMaterial({map:crest}),0,.815,.04)
      art.userData.dynamic=true
      for(const k of [-1,1])box(g,steel,k*.8,.74,-.25,.036,1.49,.035)
      box(g,panel,0,1.52,0,1.76,.09,.86)
      box(g,new T.MeshPhysicalMaterial({transparent:true,opacity:.085,depthWrite:false,color:0x68e6ff}),0,.75,.46,1.62,1.49,.013)
    }else if(id==='methods'){
      box(g,white,0,.72,0,1.96,1.33,.091,.055)
      sign(g,'f(x) = W x + b',0,1.06,.056,1.35,.21,'#14335c')
      for(let k=0;k<4;k++)for(let j=0;j<3;j++)ball(g,blue,k*.41-.61,.31+.19*j,.06,.031)
      for(let k=0;k<3;k++)for(let j=0;j<3;j++)rod(g,ink,[k*.41-.61,.31+j*.19,.062],[k*.41-.2,.69-j*.19,.062],.006)
    }else{
      box(g,steel,0,.68,0,.92,1.44,.19,.096)
      box(g,ink,0,.68,.088,.84,1.32,.07,.046)
      sign(g,'@',0,.72,.13,1.36,.58)
    }
    batch(g)
  })
  return room
}
