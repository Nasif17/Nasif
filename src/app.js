import {pages,research,profile,cert,awards,places,paper,cvLink,tr,bn,icon as I} from './data.js'
import {$,all,icons,motion,onScreen} from './ui.js'
import {assistant,workflow,search,pLink,cLink} from './library.js'
import {archives,published,clear,paperDialog,showProjects} from './archive.js'
import {viewer} from './viewer.js'
import {skill} from './graph.js'

const root=document.documentElement,body=document.body,panel=$('#panel'),pane=$('#pane')
const read=key=>{try{return localStorage.getItem(key)}catch{return null}}
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
const system=matchMedia('(prefers-reduced-motion:reduce)')
const options={mode:'experience',graphics:'auto',theme:'dark',language:'en',reduced:false}
try{Object.assign(options,JSON.parse(read('nasif-options')||'{}'))}catch{}
const auto=matchMedia('(max-width:800px)').matches||navigator.hardwareConcurrency<5||navigator.connection?.saveData?'lite':'balanced'
let quality,world,loading,stations,section='home',immersive=false,station=0,guided=true,unavailable=false
let cleanupFns=[],hashDialog=false,globe,city=0,exhibit,awardIndex=1,angle=-7
function clean(){for(const fn of cleanupFns)fn();cleanupFns=[]}
const cleanup=fn=>cleanupFns.push(fn)
function show(title,html,size=''){
 clean();panel.className=size;$('#panel-title').textContent=title
 pane.innerHTML=html;icons(pane)
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
 world?.overlay(true)
}
function close(){
 clean()
 if(hashDialog&&/^#(paper|cert)-/.test(location.hash))history.replaceState(null,'',location.pathname+location.search+(section==='home'?'':'#'+section))
 hashDialog=false
 if(document.fullscreenElement===panel)document.exitFullscreen().catch(()=>{})
 panel.close();world?.overlay(false)
}
panel.oncancel=e=>{e.preventDefault();close()}
panel.addEventListener('click',e=>{
 if(e.target===panel&&(e.clientX<panel.offsetLeft||e.clientX>panel.offsetLeft+panel.offsetWidth||e.clientY<panel.offsetTop||e.clientY>panel.offsetTop+panel.offsetHeight))close()
})
function settings(){
 const select=(key,title,list)=>`<label>${title}<select id="${key}">${list.map(([v,l])=>`<option value="${v}" ${v===options[key]?'selected':''}>${l}</option>`).join('')}</select></label>`
 show('LAB  /  Display settings',`<div class="settings">
 ${select('mode','Portfolio',[['experience','Experience'],['recruit','Recruiter mode']])}
 ${select('graphics','Graphics',[['auto','Auto · '+auto],['ultra','Ultra'],['balanced','Balanced'],['lite','Lite'],['accessible','Accessible · static']])}
 ${select('theme','Appearance',[['dark','Midnight'],['light','Light']])}
 ${select('language','Language',[['en','English'],['bn','বাংলা']])}
 <label>Reduce motion<input id="reduced" type="checkbox" ${options.reduced||system.matches?'checked':''} ${system.matches?'disabled':''}></label>
 </div><p>${tr('Recruiter mode keeps the essentials in a compact, static layout. System motion preferences take priority.','রিক্রুটার মোডে প্রয়োজনীয় তথ্য সংক্ষিপ্তভাবে দেখানো হয়।')}</p><button class="secondary" data-action="sound">Ambient sound · ${audio?'On':'Off'}</button>`,'narrow')
 all('.settings :is(select,input)').forEach(x=>x.onchange=()=>{
 options[x.id]=x.type==='checkbox'?x.checked:x.value;save('nasif-options',JSON.stringify(options))
 const anchor=$('#'+section)
 configure()
 anchor?.scrollIntoView({behavior:'instant'})
 sync()
 })
}
function menu(){
 show('NASIF  /  The Intelligence Lab',`<div class="menu">${pages.map(([id,en,b],i)=>`<a href="#${id}"><small>0${i+1}</small>${tr(en,b)}</a>`).join('')}<a href="#globe">${tr('Research globe','গবেষণার ভূগোল')}</a></div>
 <div class="cta"><button class="secondary" data-action="lab">Enter 3D lab</button>${cvLink()}<button class="resource" data-action="settings">${options.mode==='recruit'?'Experience mode':'Recruiter mode'} & settings</button></div>`,'narrow')
}
let audio
async function sound(){
 if(audio){await audio.close();audio=null}
 else{
 try{
 audio=new AudioContext()
 await audio.resume()
 const level=audio.createGain()
 level.gain.setValueAtTime(.0001,audio.currentTime)
 level.gain.exponentialRampToValueAtTime(.026,audio.currentTime+1.5)
 level.connect(audio.destination)
 for(const hz of [84,126,168.25,252.04]){
 const o=audio.createOscillator()
 o.frequency.value=hz;o.connect(level);o.start()
 }
 }catch{audio=null;show('Ambient sound','<p>Audio is unavailable in this browser.</p>','narrow');return}
 }
 const b=$('.tools [data-action=sound]')
 b.innerHTML=I(audio?'volume-2':'volume-x');icons(b);b.setAttribute('aria-pressed',String(!!audio))
 if($('.settings'))settings()
}
document.addEventListener('visibilitychange',()=>{if(audio)document.hidden?audio.suspend():audio.resume()})
const first=!read('nasif-seen')&&!location.hash
function progress(n,s){
 $('#init').textContent=s;$('#intro progress').value=n;$('#percent').textContent=n+'%'
}
function skip(){
 $('#intro').hidden=true
 save('nasif-seen','1')
}
function fallback(){
 unavailable=true;body.classList.add("static");body.classList.remove('live')
 if(immersive)exitLab()
 skip()
}
async function prepare(){
 if(loading)return loading
 if(unavailable||quality==='accessible')return
 return loading=(async()=>{
 const intro=first&&motion()&&!read('nasif-seen')
 if(intro){
 $('#intro').hidden=false
 progress(0,'INITIALIZING RESEARCH ENVIRONMENT')
 setTimeout(skip,3200)
 }
 try{
 if(!$('#world').getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'})){fallback();return}
 const mod=await import('./environment.js')
 progress(25,'LOADING NEURAL ARCHITECTURE')
 stations=mod.stations
 await document.fonts.ready
 progress(50,'PREPARING RESEARCH ARCHIVE')
 if(quality==='accessible'){loading=null;return}
 world=window.world=mod.setup($('#world'),quality)
 progress(75,'INITIALIZING NOVA')
 world.pause(!motion());world.section(section);world.render()
 world.overlay(panel.open)
 $('#world').addEventListener('webglcontextlost',fallback,{once:true})
 body.classList.add('live')
 progress(100,'WELCOME TO THE INTELLIGENCE LAB · MD. NASIF RAFIDI')
 if(intro&&!$('#intro').hidden){
 world.enter();setTimeout(skip,780)
 }else skip()
 }catch(error){console.warn('Using the rendered NOVA fallback',error);fallback()}
 })()
}
function configure(){
 const compact=options.mode==='recruit'
 quality=compact?'accessible':options.graphics==='auto'?auto:options.graphics
 const still=system.matches||options.reduced||quality==='accessible'
 root.lang=options.language
 $('#rq').placeholder=bn()?'গবেষণা খুঁজুন…':'Search research…'
 $('#cq').placeholder=bn()?'সনদ খুঁজুন…':'Search credentials…'
 for(const [id,en,b] of [['topic','All topics','সব বিষয়'],['status','All statuses','সব অবস্থা'],['category','Category','বিভাগ'],['year','Year','বছর'],['issuer','Issuer','প্রতিষ্ঠান']])$('#'+id).options[0].text=bn()?b:en

 root.classList.toggle('motion-off',still)
 body.classList.toggle('light',options.theme==='light')
 body.classList.toggle('recruit',compact)
 body.classList.toggle('live',!!world&&quality!=='accessible'&&!unavailable)
 body.classList.toggle('static',quality==='accessible'||unavailable)
 world?.pause(still);world?.quality(quality)
 if(quality!=='accessible')prepare()
 document.dispatchEvent(new Event('portfolio-motion'))
 if(quality!=='accessible'&&!unavailable)lazyMedia()
}
system.addEventListener('change',configure)
function updateDock(){
 body.classList.toggle('vault-active',section==='certificates'&&!immersive)
 body.classList.toggle('wide-dock',['research','projects','contact'].includes(section))
 body.classList.toggle('docked',section!=='home'&&!immersive)
 if(!immersive)world?.section(section)
 all('nav a').forEach(a=>{
 a.classList.toggle('active',a.hash==='#'+section)
 if(a.hash==='#'+section)a.setAttribute('aria-current','location')
 else a.removeAttribute('aria-current')
 })
}
const sections=all('main>section')
let queued=false
function sync(){
 queued=false
 if(immersive)return
 const active=sections.filter(el=>el.getBoundingClientRect().top<=innerHeight*.39).at(-1)?.id||'home'
 if(active!==section){section=active;updateDock()}
}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(sync)}},{passive:true})
addEventListener('resize',sync)
function portal(i){
 exitLab()
 const hash=stations[i][1]
 if(location.hash==='#'+hash)route(true)
 else location.hash=hash
}
function exitLab(){
 immersive=false;$('#lab').hidden=true;body.classList.remove('immersive')
 updateDock();sync()
 $('[data-action=lab]')?.focus({preventScroll:true})
}
async function enterLab(){
 close();await prepare()
 if(!world||quality==='accessible'||unavailable){
 show('LAB  /  Section directory',`<p>${unavailable?'3D rendering is unavailable on this device.':'Static graphics are selected. Change graphics in settings for the 3D tour.'}</p><div class="menu">${pages.map(([id,n,b])=>`<a href="#${id}">${tr(n,b)}</a>`).join('')}</div><button class="resource" data-action="settings">Display settings</button>`,'narrow')
 return
 }
 immersive=true;body.classList.add('immersive');body.classList.remove('docked')
 $('#lab').hidden=false;world.section('home',true)
 $('#lab button').focus({preventScroll:true})
}
addEventListener('station',e=>{
 guided=e.detail>=0
 if(guided)station=e.detail
 $('#tour').textContent=guided?'Free movement':'Guided tour'
 $('#pad').hidden=guided
 $('#portal').href='#'+stations[station][1]
 $('#portal').textContent=guided?`0${station+1}  /  ${stations[station][0]} ↗`:'Resume guided tour'
 $('#hint').textContent=guided?'Swipe, scroll or use arrows · Select a station to open':'Drag to look · WASD to move · Tap an exhibit'
})
addEventListener('portal',e=>portal(e.detail))
all('[data-key]').forEach(b=>{
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);world.key(b.dataset.key,true)}
 b.onlostpointercapture=()=>world.key(b.dataset.key,false)
})
addEventListener('keydown',e=>{
 const k=e.key.toLowerCase()
 if(!$('#intro').hidden){skip();if(k==='escape')return}
 if((e.ctrlKey||e.metaKey)&&k==='k'){
 e.preventDefault()
 if(immersive)exitLab()
 if(panel.open)close()
 search(show);return
 }
 if(!immersive)return
 if(k==='escape'){exitLab();return}
 if(guided&&k.startsWith('arrow')){e.preventDefault();world.focus(station+(['arrowleft','arrowup'].includes(k)?-1:1));return}
 if(['w','a','s','d','arrowleft','arrowright'].includes(k)){e.preventDefault();world.key(k,true)}
})
addEventListener('keyup',e=>{if(immersive)world?.key(e.key.toLowerCase(),false)})

const photo='./assets/crest/WhatsApp%20Image%202026-11-27%20at%2012.27.31%20AM.jpeg'
const stage=$('#exhibit')
function turn(a){
 stage.style.setProperty('--tilt',Math.max(-65,Math.min(65,a))+'deg')
 angle=Math.max(-65,Math.min(65,a));stage.style.transform=`rotateY(${angle}deg) rotateX(2deg)`
 exhibit?.rotate(angle)
}
function award(i){
 awardIndex=(i+awards.length)%awards.length
 all('[data-award]').forEach((b,n)=>{
 b.classList.toggle('active',awardIndex===n);b.nextElementSibling.hidden=awardIndex!==n
 b.setAttribute('aria-expanded',String(awardIndex===n))
 })
 const [name,org,date,,id]=awards[awardIndex]
 if(awardIndex===1)stage.innerHTML='<img src="./assets/crest/aiub-poster-crest-2026.webp" alt="Original AIUB crest">'
 else if(id)stage.innerHTML=`<img src="./assets/certificates/${cert(id).thumbnail}" alt="${name}">`
 else stage.innerHTML=`<div class="inscription">${name}<small>${org} · ${date}</small><small>CV RECORD</small></div>`
 exhibit?.display(awardIndex);turn(-7)
}
let grip
stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);grip=[angle,e.clientX];stage.style.transition='none'}
stage.onpointermove=e=>{if(grip)turn(grip[0]+(e.clientX-grip[1])*.4)}
stage.onlostpointercapture=()=>{grip=null;stage.style.transition=''}
function zoomAward(){
 const [name,org,date,desc,id]=awards[awardIndex]
 if(awardIndex===1||id)viewer(id,show,cleanup,awardIndex===1?photo:null)
 else show('MUSEUM  /  CV RECORD',`<small>${date}</small><h3>${name}</h3>${org}<p>${desc}</p>${cvLink()}`,'narrow')
}
function place(i){
 city=i
 const [name,,,label,...ids]=places[i]
 all('[data-city]').forEach((b,j)=>b.classList.toggle('active',i===j))
 const credentials=[...new Set(ids.flatMap(id=>paper(id).certs))]
 $('#place').innerHTML=`<small>${label}</small><h3>${name}</h3>${ids.map(id=>{const r=paper(id);return '<small>'+r.venue+' · '+r.status+' · '+r.role+'</small>'+pLink(id)}).join('')}${credentials.map(cLink).join('')}`
 globe?.focus(i)
}
let watching=false
function lazyMedia(){
 if(watching)return
 watching=true
 onScreen($('#projects'),(v,o)=>{if(v&&quality!=='accessible'&&!unavailable){o.disconnect();import('./models.js').catch(()=>{})}})
 onScreen($('.gallery'),async(v,o)=>{
 if(!v||quality==='accessible'||unavailable)return
 o.disconnect()
 try{
 exhibit=(await import('./museum.js')).museum($('.gallery'))
 exhibit.display(awardIndex);exhibit.rotate(angle)
 }catch{/* The original image remains available. */}
 })
 onScreen($('#earth'),async(v,o)=>{
 if(!v||quality==='accessible'||unavailable)return
 o.disconnect()
 try{globe=(await import('./globe.js')).globe($('#earth'),place);globe.focus(city)}
 catch{$('#earth').classList.add('fallback')}
 })
}
function ask(){
 world?.acknowledge()
 setTimeout(()=>assistant(show),motion()&&world?280:0)
}
const actions={
 menu,search:()=>search(show),settings,sound,close,lab:enterLab,exit:exitLab,
 nova:ask,skip,published,clear,workflow:()=>workflow(show),
 tour:()=>world.tour(!guided),prev:()=>world.focus(station-1),next:()=>world.focus(station+1),reset:()=>world.reset(),
 'prev-award':()=>award(awardIndex-1),'next-award':()=>award(awardIndex+1),'zoom-award':zoomAward,
 rotate:()=>turn(angle===32?-32:32),spin:()=>globe?.control('spin'),near:()=>globe?.control('near'),far:()=>globe?.control('far')
}
function route(scroll=false){
 const id=location.hash.slice(1)
 if(immersive)exitLab()
 if(id.startsWith('paper-')&&paper(id.slice(6))){
 hashDialog=true;paperDialog(id.slice(6),show,cleanup);return
 }
 if(id.startsWith('cert-')&&cert(id.slice(5))){
 hashDialog=true;viewer(id.slice(5),show,cleanup);return
 }
 if(panel.open)close()
 const n=Number(id.split('-')[1])
 let target=id
 if(id.startsWith('skill-')){skill(n);target='skills'}
 if(id.startsWith('project-'))showProjects()
 if(id.startsWith('award-')&&awards[n]){award(n);target='achievements'}
 if(id==='crest')award(1)
 if(id==='methods')$('#methods').open=true
 if(id==='publications'){published();target='research'}
 const el=document.getElementById(target)
 if(el&&(scroll||target!==id||id.startsWith('project-')))el.scrollIntoView({behavior:'instant'})
 sync()
}
window.addEventListener('hashchange',()=>route())
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b){
 if(e.target.closest('#home')&&!e.target.closest('.hero-copy')&&e.clientX>innerWidth*.55)ask()
 if(e.target.closest('#stage')&&body.classList.contains('docked'))ask()
 return
 }
 if(immersive&&b.hash==='#home'){e.preventDefault();exitLab();location.hash='home';scrollTo(0,0);return}
 if(b.id==='portal'){e.preventDefault();guided?portal(station):world.tour(true);return}
 const {action,cert:cid,skill:s,city:i,award:a}=b.dataset
 if(action)actions[action]?.()
 if(s!=null)skill(+s)
 if(a!=null)award(+a)
 if(i!=null)place(+i)
 if(cid)location.hash='cert-'+cid
 if(b.matches('a[href^="#"]')){
 if(panel.open&&!/^#(paper|cert)-/.test(b.hash))close()
 if(location.hash===b.hash){e.preventDefault();route(true)}
 }
})
$('#message').onsubmit=e=>{
 e.preventDefault()
 const form=e.currentTarget,data=new FormData(form),body=data.get('body').trim()
 if(data.get('company_url'))return
 if(body.length<10){$('output',form).textContent='Please enter a message of at least 10 characters.';return}
 location.href='mailto:'+profile.email+'?subject='+encodeURIComponent(data.get('subject'))+'&body='+encodeURIComponent(body+'\n\n'+data.get('sender')+'\n'+data.get('email'))
}
$('#cities').innerHTML=places.map(([name],i)=>`<button data-city="${i}">${name.split(',')[0]}</button>`).join('')
for(const el of all('.section-heading'))onScreen(el,(v,o)=>{if(!v)return;o.disconnect();el.classList.add('arrive')},'0px')
for(const b of all('#home .cta .primary,#home .cta .secondary')){
 b.onpointermove=e=>{if(motion()&&e.pointerType==='mouse'){
 const r=b.getBoundingClientRect()
 b.style.translate=(e.clientX-r.x-r.width/2)*.052+'px '+(e.clientY-r.y-r.height/2)*.11+'px'
 }}
 b.onpointerleave=()=>b.style.translate=''
}
icons();archives();skill();award(1);place(0)
configure();route(true)
