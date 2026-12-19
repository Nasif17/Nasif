import * as T from 'three'
import {PI,TAU,sin,cos,V,group,mesh,metal,flat,white,snow,steel,ink,visor,black,cyan,ice,blue,box,ball,cyl,ring,rod,line,shell,sign,glow,batch} from './parts.js'

function headShell(p){
  const g=group(p)
  shell(g,black,[[-.76,.19,.26,.05],[-.65,.38,.45],[-.28,.64,.62], [.15,.763,.695],[.48,.65,.64],[.7,.35,.34],[.77,.01,.02]])
  // Faceted chin, a continuous visor gasket, and a separate titanium crown.
  shell(g,white,[[-.78,.15,.17,.24],[-.745,.28,.29,.175],[-.63,.395,.435,.111],[-.42,.54,.554,.062],[-.255,.66,.589,.03,-.061]])
  shell(g,steel,[[-.745,.21,.24,.18],[-.72,.32,.315,.17],[-.703,.335,.341,.165]])
  shell(g,ink,[[-.3,.64,.575,.042,-.044],[-.215,.708,.664,.028,-.068],[.046,.768,.732,.012],[.324,.729,.686,.024,.008],[.423,.69,.645,.014]])
  shell(g,visor,[[-.224,.683,.65,.045,-.067],[-.18,.735,.692,.03,-.06],[-.04,.77,.742,.015,-.015],[.135,.773,.738,.01],[.285,.747,.708,.02,.018],[.332,.72,.683,.02,.012]],-1.57,1.57)
  shell(g,steel,[[.286,.751,.712,.012,.032],[.331,.77,.753,0,.023],[.391,.752,.726,.007,.025]])
  shell(g,snow,[[.33,.776,.755,0,.024],[.412,.753,.74,.004,.021],[.558,.66,.67,0,.013],[.68,.504,.534,-.02],[.77,.291,.316,-.045],[.797,.01,.01,-.05]])
  for(const s of [-1,1]){
    line(g,steel,[[s*.515,.352,.575],[s*.47,.551,.486],[s*.378,.696,.332],[s*.32,.75,.115],[s*.3,.742,-.23]],.009)
    line(g,ink,[[s*.225,-.72,.4],[s*.307,-.543,.493],[s*.428,-.395,.462],[s*.551,-.31,.382]],.012)
    line(g,steel,[[s*.68,.302,.317],[s*.647,.073,.41],[s*.601,-.148,.45],[s*.508,-.275,.455],[s*.282,-.3,.624],[0,-.323,.677]],.019)
    for(let i=0;i<3;i++){
      const x=.065+i*.056
      box(g,ink,s*x,-.595,.554-i*.014,.024,.077,.016,.008).rotation.x=.56
    }
    // Recessed audio arrays and exposed gimbal behind the faceplate.
    const e=group(g,s*.713,.004,-.046)
    for(const [i,m] of [ink,steel,black,white,ink,steel].entries()){
      cyl(e,m,s*i*.037,0,0,[.389,.373,.352,.329,.248,.201][i],.068,undefined,'x')
    }
    ring(e,cyan,s*.198,0,0,.217,.014,'x')
    cyl(e,white,s*.214,0,0,.178,.045,undefined,'x')
    cyl(e,ink,s*.244,0,0,.076,.025,undefined,'x')
    ring(e,ice,s*.26,0,0,.042,.007,'x')
    for(let i=0;i<8;i++)cyl(e,steel,s*.15,sin(i*PI/4)*.292,cos(i*PI/4)*.292,.018,.02,undefined,'x',8)
    rod(g,white,[s*.702,-.17,-.014],[s*.42,-.542,.19],.097,.13)
    ring(g,steel,s*.497,-.49,.193,.075,.02,'x')
    cyl(g,ink,s*.505,-.49,.193,.049,.044,undefined,'x')
  }
  line(g,steel,[[-.11,-.46,.61],[0,-.481,.628],[.11,-.46,.61]],.012)
  box(g,ink,0,.459,.717,.142,.039,.019,.009)
  box(g,cyan,0,.46,.73,.081,.014,.009)
  batch(g)
}
function optics(parent,s) {
  const eye=group(parent,s*.296,.048,.687)
  eye.rotation.y=s*.376
  cyl(eye,ink,0,0,.008,.174,.04,undefined,'z')
  ring(eye,steel,0,0,.033,.161,.013)
  ring(eye,blue,0,0,.039,.136,.009)
  for(let i=0;i<20;i++){
    const a=TAU*i/20
    box(eye,i%4?blue:ice,.146*sin(a),.146*cos(a),.045,.004,.013,.01).rotation.z=-a
  }
  batch(eye)
  const pupil=group(eye,0,0,.046)
  ball(pupil,blue,0,0,0,.114,.114,.033)
  ring(pupil,cyan,0,0,.03,.1,.018)
  ring(pupil,ice,0,0,.043,.076,.009)
  ball(pupil,ink,0,0,.04,.065,.065,.02)
  ball(pupil,ice,-.021,.024,.06,.017)
  batch(pupil)
  glow(pupil,0,0,.07,.73,.52)
  return {eye,pupil}
}
function body(parent){
  const g=group(parent)
  cyl(g,black,0,2.77,0,.275,.67,.37)
  for(let i=0;i<6;i++)ring(g,i===4?cyan:steel,0,2.62+i*.063,0,.34-i*.008,.022,'y')
  shell(g,ink,[[-.65,.41,.32],[.42,.49,.345],[1.42,.578,.44],[1.87,.87,.57],[2.37,.91,.469],[2.63,.44,.35]])
  for(let i=0;i<5;i++){
    const y=.21+i*.227
    shell(g,i%2?steel:white,[[y,.527+i*.023,.387+i*.025],[y+.19,.58+i*.021,.424+i*.024]],-1.17,1.17)
  }
  shell(g,white,[[1.14,.53,.472,.006],[1.31,.708,.488,.027],[1.76,.914,.597,.017],[2.04,1.012,.624,.004],[2.32,.99,.538],[2.506,.742,.424],[2.57,.48,.37]])
  cyl(g,black,0,2.557,0,.519,.13,.53)
  ring(g,steel,0,2.624,0,.49,.038,'y')
  for(const s of [-1,1]){
    line(g,black,[[s*.78,2.419,.231],[s*.587,2.235,.483],[s*.26,2.075,.626],[0,2.045,.646]],.018)
    line(g,steel,[[s*.84,1.766,.279],[s*.55,1.603,.486],[s*.203,1.417,.534],[0,1.35,.535]],.018)
    for(let j=0;j<4;j++)box(g,black,s*(.592+.027*j),1.86+.064*j,.497-.008*j,.152,.026,.026,.008).rotation.y=s*.47
    rod(g,steel,[s*.22,2.94,.16],[s*.31,2.61,.33],.055)
    rod(g,ink,[s*.49,1.49,.2],[s*.55,.78,.16],.105)
    rod(g,steel,[s*.54,1.21,.212],[s*.618,.72,.186],.053)
  }
  const core=group(g,0,1.907,.616)
  for(const [i,m] of [steel,ink,steel,black,blue].entries())cyl(core,m,0,0,i*.027,[.282,.257,.224,.195,.15][i],.04,undefined,'z')
  ring(core,cyan,0,0,.109,.216,.012)
  ring(core,ice,0,0,.134,.13,.018)
  ball(core,cyan,0,0,.134,.104,.104,.03)
  for(let i=0;i<12;i++)box(core,cyan,.176*sin(i*PI/6),.176*cos(i*PI/6),.115,.017,.024,.015).rotation.z=-i*PI/6
  const tag=sign(g,'NR',.46,2.31,.5,.37,.132,'#132637')
  tag.rotation.set(-.35,.38,0)
  batch(g)
  glow(g,0,1.91,.805,.96,.52)
}

// Local +Y runs along each limb. The elbow and wrist are constrained hinges.
function limb(p,len,width){
  const g=group(p)
  cyl(g,ink,0,len*.5,0,width*.72,len)
  for(const s of [-1,1]){
    cyl(g,steel,width*.63*s,len*.5,0,width*.16,len*.78)
    cyl(g,black,width*.63*s,len*.44,0,width*.21,len*.35)
  }
  shell(g,white,[[.16,width*.75,width*.77],[.24,width*.98,width],[len*.59,width,width],[len-.19,width*.68,width*.7],[len-.13,width*.53,width*.52]],-2.43,2.43)
  ring(g,steel,0,.22,0,width*.95,.023,'y')
  ring(g,cyan,0,.257,0,width*.987,.011,'y')
  batch(g)
  return g
}
function fingers(p){
  box(p,ink,0,0,0,.45,.141,.51,.064)
  box(p,white,0,-.066,0,.472,.119,.414,.046)
  ring(p,cyan,0,.082,0,.108,.013,'y')
  const joints=[]
  for(let i=0;i<5;i++){
    const thumb=i===4
    const base=group(p,thumb?.218:(i-1.5)*.115,.014,thumb?-.063:.204)
    base.rotation.y=thumb?.99:(i-1.5)*.125
    let joint=base
    for(let j=0;j<(thumb?2:3);j++){
      const length=(thumb?.196:[.162,.121,.10][j])*(i===0?.81:1)
      cyl(joint,black,0,0,0,.05,.108,undefined,'x',16)
      box(joint,steel,0,0,length/2,.081,.068,length,.025)
      box(joint,snow,0,.015,length*.56,.101,.085,length*.78,.03)
      joints.push({joint,j,i})
      joint=group(joint,0,0,length)
    }
  }
  return joints
}
function arm(g,s){
  const root=group(g,1.02*s,2.184,0)
  const shoulder=group(root)
  ball(shoulder,black,0,0,0,.426)
  ball(shoulder,white,s*.116,.074,.018,.418,.432,.446)
  for(const [i,m] of [steel,ink,white].entries())cyl(shoulder,m,s*(.471+i*.034),.046,0,.237-i*.032,.054,undefined,'x')
  ring(shoulder,cyan,s*.531,.046,0,.193,.015,'x')
  line(shoulder,steel,[[s*.05,.449,.204],[s*.09,.327,.379],[s*.16,.18,.446],[s*.2,-.017,.45]],.017)
  batch(shoulder)
  const upper=limb(root,1.17,.34)
  const elbow=group(root)
  ball(elbow,ink,0,0,0,.243)
  cyl(elbow,steel,0,0,0,.185,.56,undefined,'x')
  ring(elbow,cyan,s*.289,0,0,.116,.012,'x')
  const lower=limb(elbow,1.114,.285)
  const hand=group(root)
  ball(hand,steel,0,0,-.22,.144)
  const joints=fingers(hand)
  return (t,present,point)=>{
    root.position.y=2.184+.025*sin(t*1.55+s)
    const a=s<0
    const u=V(s*.24,-1,a?.47:.12).normalize()
    const v=V(a?-.21:-.2,a?.566+.12*present:-.87,a?1:.34).normalize()
    if(a && point>0)v.lerp(V(-.86,.21,.64).normalize(),point).normalize()
    upper.quaternion.setFromUnitVectors(V(0,1,0),u)
    elbow.position.copy(u).multiplyScalar(1.17)
    lower.quaternion.setFromUnitVectors(V(0,1,0),v)
    hand.position.copy(elbow.position).addScaledVector(v,1.29)
    hand.rotation.set(a?-.08+.08*sin(t*1.1):1.19,a?-.61-.62*point:.3,a?.047:-.4)
    for(const {joint,j,i} of joints)joint.rotation.x=-(a?.14+.073*j+.042*sin(t*2+i)+point*(i===2?-.13:.83):.25+.14*j)
    return root.position.clone().add(hand.position)
  }
}

export function nova(){
  const root=new T.Group(),torso=group(root),head=group(torso,0,3.69,0)
  body(torso);headShell(head)
  cyl(root,black,0,.09,0,.6,.45,.74)
  ring(root,cyan,0,.27,0,.576,.022,"y")
  const eyes=[optics(head,-1),optics(head,1)]
  const left=arm(torso,-1),right=arm(torso,1)
  const display=group(torso)
  let nod=0,point=0
  function update(t,dt,pointer,section,active){
    const ease=1-expNeg(6*dt)
    const look=section!=='home'
    point+=((look && section!=='research' && section!=='projects' && section!=='contact'?1:0)-point)*ease
    nod=Math.max(0,nod-dt*1.15)
    torso.position.y=.018*sin(t*1.64)
    head.rotation.order='YXZ'
    head.rotation.y+=((- .31 + pointer.x*.32 - (look?.16:0))-head.rotation.y)*ease
    head.rotation.x+=((.144-pointer.y*.212+.026*sin(t*.83)+.19*sin(nod*TAU))-head.rotation.x)*ease
    head.rotation.z=-.052+.024*cos(t*.71)
    const blink=1-.94*Math.pow(Math.max(0,cos(1.54*t+1.19)),145)
    for(const {eye,pupil} of eyes){
      pupil.position.x=.024*pointer.x
      pupil.position.y=.023*pointer.y
      eye.scale.y=blink
    }
    const palm=left(t,active?1:.3,point)
    right(t,0,0)
    display.position.copy(palm).add(V(-.06,.866+.042*sin(t*1.82),.24))
  }
  const expNeg=x=>Math.exp(-x)
  head.rotation.y=-.31
  return {root,head,display,update,acknowledge(){nod=1}}
}
