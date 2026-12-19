import {$,all,onScreen,motion} from './ui.js'
import {skills,research,publications} from './data.js'
import {pLink,cLink,projectsLink} from './library.js'
const {sin,cos,PI}=Math
function diagram(host,names,select,skill){
 host.innerHTML=`<div class="diagram"><canvas aria-hidden="true"></canvas><button class="node center">${skill?'Neural matrix':'MD. NASIF RAFIDI'}</button>${names.map(s=>`<button class="node">${s}</button>`).join('')}</div>`
 const canvas=$('canvas',host),ctx=canvas.getContext('2d'),buttons=all('.node',host)
 let turn=0,zoom=1,active=0,flat=false,drag,frame,visible,last=0,t=0
 const members=names.map((_,i)=>Array.from({length:skill?18:9},(_,j)=>{
 const a=j*2.4+i,r=.04+.27*Math.sqrt(j/(skill?18:9))
 return [cos(a)*r,sin(a)*r,sin(i+j*3.8)*.24]}))
 function paint(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h)return
 const ratio=Math.min(1.5,devicePixelRatio)
 canvas.width=w*ratio;canvas.height=h*ratio
 ctx.scale(ratio,ratio)
 function put(b,x,y,depth){b.style.left=x+'px';b.style.top=y+'px';b.style.zIndex=Math.round(depth*10+15)}
 put(buttons[0],w/2,h/2,0)
 function link(a,b,lit){
 ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1])
 ctx.strokeStyle=lit?'#5ce2ff8c':'#478fc24f';ctx.stroke()
 }
 function dot(x,y,r,bright){ctx.fillStyle=bright?'#70f2ff':'#468bbb';ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fill()}
 const nodes=names.map((_,i)=>{
 const angle=i*2*PI/names.length-PI/2+turn
 const z=flat?0:sin(angle*2+.3)*.42
 const project=([dx,dy,dz])=>{
 const k=zoom/(1-(flat?0:z+dz)*.15)
 return [w/2+(cos(angle)+dx)*w*.342*k,h/2+(sin(angle)+dy)*h*.355*k,z+dz]}
 const pos=project([0,0,0])
 put(buttons[i+1],...pos)
 const focus=i===active
 link([w/2,h/2],pos,focus)
 const progress=(t*.45+i*.21)%1
 dot(w/2+(pos[0]-w/2)*progress,h/2+(pos[1]-h/2)*progress,focus?3:1.6,focus)
 const group=members[i].map(([x,y,d],j)=>project([x*cos(t*.09)-d*sin(t*.09),y+sin(t+j)*.03,x*sin(t*.09)+d*cos(t*.09)]))
 group.forEach((v,j)=>{link(v,group[(j+5)%group.length],focus);link(v,pos,focus&&j%3===0);dot(v[0],v[1],1.8+v[2],focus)})
 return pos})
 nodes.forEach((pos,i)=>link(pos,nodes[(i+1)%nodes.length],false))
 }
 function animate(now){
 frame=0
 if(!visible||!motion()||host.closest('[hidden]'))return
 if(now-last>45){t+=.048;last=now;paint()}
 frame=requestAnimationFrame(animate)
 }
 function start(){paint();if(!frame&&visible&&motion())frame=requestAnimationFrame(animate)}
 onScreen(host,v=>{visible=v;start()},'0px')
 new ResizeObserver(start).observe(canvas)
 document.addEventListener('portfolio-motion',start)
 canvas.onpointerdown=e=>{drag=[e.clientX,turn];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(drag){turn=drag[1]+(e.clientX-drag[0])*.008;paint()}}
 canvas.onlostpointercapture=()=>drag=null
 buttons.forEach((b,i)=>b.onclick=()=>{if(!i){turn=0;zoom=1}select(i-1);start()})
 return {active(i){active=i;buttons.forEach((b,j)=>{b.classList.toggle('active',i===j-1);b.setAttribute('aria-pressed',String(i===j-1))});start()},
 action(cmd){if(cmd==='2D'||cmd==='3D')flat=cmd==='2D'
 else if(cmd==='+'||cmd==='−')zoom=Math.min(1.075,Math.max(.68,zoom+(cmd==='+'?.09:-.09)))
 else turn+=cmd==='↻'?.36:-.36
 paint()}}
}
let net,graph,found,branch=0
export function skill(i=1){
 if(!net)net=diagram($('#network'),skills.map(s=>s[0]),skill,true)
 if(!skills[i])i=1
 net.active(i)
 all('[data-skill]').forEach((b,j)=>b.classList.toggle('active',i===j))
 const [name,items,text,papers,projects,certs]=skills[i]
 $('#skill-info').innerHTML=`<small>${name}</small><h3>${items.join(' · ')}</h3><p>${text}</p><details class="evidence"><summary>Projects and supporting records</summary>${papers.map(pLink).join('')}${projects.map(projectsLink).join('')}${certs.map(cLink).join('')}</details>`
}
const branches=[
 ['Artificial intelligence',1,[1,7],['cache','camts','civic','risk']],
 ['Machine learning',1,[0,3],research.filter(r=>r.topics.some(t=>/learning/i.test(t))).map(r=>r.id)],
 ['Publications',4,[1],publications.map(p=>p.research)],
 ['Software engineering',0,[2,4,6,8],['care','cache','sharp']],
 ['Data science',2,[3,5],['drain','solar','supply','activity','ev']],
 ['Achievements',4,[0],['thesis'],'achievements'],
 ['Experience',5,[4],[],'experience'],
 ['Research interests',4,[0,1,2,3,7],research.map(r=>r.id),'about']]
function choose(i){
 branch=i;graph.active(i)
 const [label,s,ps,rs,target]=branches[i]||['MD. NASIF RAFIDI',4,[],research.map(r=>r.id),'about']
 const ids=found.filter(r=>rs.includes(r.id)).map(r=>r.id)
 $('#related').innerHTML=`<h3>${label}</h3><a href="#skill-${s}">${skills[s][0]} skills ↗</a>${target?`<a href="#${target}">Explore ${target} ↗</a>`:''}${ps.map(projectsLink).join('')}<small>${ids.length} related records matching filters</small>${ids.map(pLink).join('')}`
}
export function knowledge(rows){
 found=rows
 if(!graph){
 $('#graph').innerHTML='<div id="nodes"></div><div class="bar"><div class="switch">'+['2D','3D','↺','↻','−','+'].map((x,i)=>`<button aria-label="${['2D view','3D view','Rotate left','Rotate right','Zoom out','Zoom in'][i]}">${x}</button>`).join('')+'</div></div><div class="evidence" id="related"></div>'
 graph=diagram($('#nodes'),branches.map(b=>b[0]),choose,false)
 all('#graph .switch button').forEach(b=>b.onclick=()=>graph.action(b.textContent))
 }
 if(rows.length!==research.length)branch=branches.findIndex(b=>rows.some(r=>b[3].includes(r.id)))
 choose(branch)
}
