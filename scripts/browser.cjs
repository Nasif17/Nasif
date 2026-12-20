const fs = require('fs'), path=require('path'), vm=require('vm'), assert=require('assert/strict');
const {spawn}=require('child_process'), {pathToFileURL}=require('url');
const browser=spawn(process.env.BROWSER || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',['--headless=new','--mute-audio','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-sync','--disable-extensions','--remote-debugging-pipe','about:blank'],{stdio:['ignore','ignore','pipe','pipe','pipe'],windowsHide:true});
let count=0,buffer='',errors='';
const handlers=new Map();
browser.stderr.on('data',d=>errors+=d.toString().slice(-350));
browser.stdio[4].setEncoding('utf8');
browser.stdio[4].on('data',data=>{
 const parts=(buffer+data).split('\0');buffer=parts.pop();
 for(const msg of parts){const item=JSON.parse(msg);if(!handlers.has(item.id))continue;handlers.get(item.id)(item);handlers.delete(item.id);}
});
function send(method,params={},sessionId){
 const id=++count;
 return new Promise((resolve,reject)=>{
   handlers.set(id,msg=>msg.error?reject(new Error(JSON.stringify(msg.error))):resolve(msg.result));
   browser.stdio[3].write(JSON.stringify({id,method,params,sessionId})+'\0');
 });
}
const width=Number(process.env.WIDTH||1220),height=Number(process.env.HEIGHT||785)
const timer=setTimeout(()=>{console.error('Browser timeout',errors.slice(-450));browser.kill();process.exit(1)},58000);
async function run(){
 const {targetId}=await send('Target.createTarget',{url:'about:blank'});
 const {sessionId}=await send('Target.attachToTarget',{targetId,flatten:true});
 const page=(cmd,params)=>send(cmd,params,sessionId);
 async function evaluate(expression){
   const result=await page('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
   if(result.exceptionDetails)throw new Error(result.exceptionDetails.exception?.description||result.exceptionDetails.text);
   return result.result.value;
 }
 await page('Network.enable');
await page('Page.enable');await page('Page.addScriptToEvaluateOnNewDocument',{source:`window.errors=[];addEventListener('error',e=>errors.push(e.message));addEventListener('unhandledrejection',e=>errors.push(String(e.reason)));const orig=console.error;console.error=(...a)=>{errors.push(a.join(' '));orig(...a)}`});
await page('Page.addScriptToEvaluateOnNewDocument',{source:"localStorage.setItem('nasif-seen','1');localStorage.setItem('nasif-options',JSON.stringify({reduced:true}))"});
 await page('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<500})
 const preview=new URL(process.env.PREVIEW || 'http://127.0.0.1:5197/Nasif/')
 const wait=t=>new Promise(r=>setTimeout(r,t))
 async function until(expression){
   for(let i=0;i<160;i++){
     await wait(100)
     try{if(await evaluate(expression))return}
     catch(error){if(!/context|navigat/i.test(error.message))throw error}
   }
   throw Error('Timed out waiting for '+expression)
 }
 await page('Page.navigate',{url:new URL('./',preview).href})
 await until("document.readyState==='complete' && !!document.querySelector('.lab-switch')")
 const home=await evaluate(`(()=>{
   const link=document.querySelector('.lab-switch')
   const box=link.getBoundingClientRect()
   const brand=document.querySelector('header .brand').getBoundingClientRect()
   const animate=!document.documentElement.classList.contains('motion-off')
   const result={label:document.title,visible:box.width>0 && box.right<=innerWidth && brand.width>0 && brand.right<box.left}
   link.click()
   return {...result, correctMotion:!!document.querySelector('dialog.transfer[open] .face')===animate, errors:window.errors}
 })()`)
 assert.ok(home.visible && home.correctMotion && !home.errors.length,JSON.stringify(home))
 await until("location.pathname.endsWith('/lab.html') && !!window.world?.section && !document.querySelector('dialog.transfer')")
 assert.equal(await evaluate("document.querySelector('#intro').hidden && !!document.querySelector('.portfolio-switch')"),true)
 console.log('Main portfolio, navigation switch and Lab handoff passed')
 // A real pointer gesture unlocks Web Audio. Count started sources without recording sound.
 const audioTest=await evaluate(`(async()=>{
   const $=s=>document.querySelector(s)
   const sound=$('.tools [data-action=sound]')
   const muted=()=>[...document.querySelectorAll('[data-action=sound]')].every(b=>b.getAttribute('aria-pressed')==='false')
   if(!muted())throw Error('Audio must start muted')
   window.testContexts=[]
   window.testSources=0
   window.AudioContext=class extends AudioContext{
     constructor(...args){super(...args);testContexts.push(this)}
     createOscillator(){const o=super.createOscillator();const start=o.start.bind(o);o.start=(...args)=>{testSources++;start(...args)};return o}
   }
   const r=sound.getBoundingClientRect()
   return {x:r.left+r.width/2,y:r.top+r.height/2}
 })()`)
 if(audioTest.x){
   for(const type of ['mousePressed','mouseReleased']){
     await page('Input.dispatchMouseEvent',{type,...audioTest,button:'left',clickCount:1})
   }
   await wait(260)
   assert.equal(await evaluate("testContexts[0]?.state"),'running')
   const previous=await evaluate('testSources')
   await page('Input.dispatchMouseEvent',{type:'mouseMoved',x:60,y:30})
   await wait(210)
   assert.ok(await evaluate('testSources')>previous,'hover sound')
   await evaluate("document.querySelector('.tools [data-action=settings]').click()")
   assert.equal(await evaluate("document.querySelector('#sound-mix').hidden"),false)
   await evaluate("document.querySelector('.sound-options [data-action=sound]').click()")
   await wait(140)
   assert.equal(await evaluate("testContexts[0].state"),'closed')
   await evaluate("document.querySelector('[data-action=close]').click()")
   assert.equal(await evaluate("document.querySelector('.tools [data-action=sound]').getAttribute('aria-pressed')"),'false')
   console.log('Sound activation, hover, settings and mute passed')
 }
 // Exercise projection, selection, focus and zoom without relying on canvas screenshots.
 await evaluate(`document.querySelector('[data-view=graph]').click()
   document.querySelector('#graph').scrollIntoView({behavior:'instant'})`)
 await wait(170)
 const graphStatus=await evaluate(`(()=>{
   const $=s=>document.querySelector(s)
   const nodes=Array.from(document.querySelectorAll('#nodes .node'))
   const control=action=>$('[data-control='+action+']').click()
   const shape=()=>nodes.map(b=>[b.style.left,b.style.top])
   const mode=m=>$('[data-mode="'+m+'"]').click()
   const selected=()=>$('[data-mode][aria-pressed=true]').dataset.mode
   const zoom=()=>$('#graph-zoom').value
   const check=(ok,msg)=>{if(!ok)throw new Error(msg)}
   function checkBounds(){
     const frame=$('#nodes .diagram').getBoundingClientRect()
     const rects=nodes.map(b=>b.getBoundingClientRect())
     rects.forEach((a,i)=>{
       check(a.left>=frame.left&&a.right<=frame.right&&a.top>=frame.top&&a.bottom<=frame.bottom,'label clipping')
       for(const b of rects.slice(i+1))check(a.left>=b.right||a.right<=b.left||a.top>=b.bottom||a.bottom<=b.top,'label overlap')
     })
   }
   const original=shape()
   check(original.length===9&&selected()==='3d','default graph')
   const pub=nodes.find(b=>b.textContent==='Publications')
   pub.click()
   mode('2d')
   check(selected()==='2d'&&shape().some(([x,y],i)=>Math.hypot(parseFloat(x)-parseFloat(original[i][0]),parseFloat(y)-parseFloat(original[i][1]))>25),'distinct projections')
   check(pub.getAttribute('aria-pressed')==='true'&&$('#related a[href="#paper-cache"]'),'lost publication selection')
   for(const m of ['2d','3d']){
     mode(m)
     control('reset')
     const before=JSON.stringify(shape())
     control('in');control('in')
     check(zoom()==='120%'&&JSON.stringify(shape())!==before,'zoom steps')
     for(let i=0;i<10;i++)control('out')
     check(zoom()==='60%'&&$('[data-control=out]').disabled,'minimum zoom')
     for(let i=0;i<8;i++){control('right');checkBounds()}
     for(let i=0;i<10;i++)control('in')
     check(zoom()==='150%'&&$('[data-control=in]').disabled,'maximum zoom')
     checkBounds()
     control('reset')
     check(zoom()==='100%'&&JSON.stringify(shape())===before,'reset graph')
   }
   const q=$('#rq')
   q.value='sothikpay';q.dispatchEvent(new Event('input'))
   check($('#related a[href="#paper-sothikpay"]')&&!$('#related a[href="#paper-cache"]'),'matching papers')
   q.value='';q.dispatchEvent(new Event('input'))
   const rect=$('#nodes canvas').getBoundingClientRect()
   return {x:rect.left+rect.width*.29,y:rect.top+rect.height*.36,shape:shape()}
 })()`)
 const {x,y}=graphStatus
 await page('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',buttons:1,x,y,clickCount:1})
 await page('Input.dispatchMouseEvent',{type:'mouseMoved',buttons:1,x,y:y+60})
 await page('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',x,y:y+60,clickCount:1})
 assert.notDeepEqual(await evaluate("Array.from(document.querySelectorAll('#nodes .node'),n=>[n.style.left,n.style.top])"),graphStatus.shape,'3D vertical drag')
 await evaluate(`document.querySelector('[data-control=reset]').click()
   document.querySelector('[data-view=list]').click()
   scrollTo(0,0)`)
 console.log('Graph projections, zoom, rotation, selection and filtering passed')
 const result=await evaluate("(async()=>{const $=s=>document.querySelector(s)\nconst assert=(val,name)=>{if(!val)throw new Error('Failed '+name)}\nconst wait=ms=>new Promise(r=>setTimeout(r,ms))\nconst go=async s=>{assert($(s),s);$(s).click();await wait(85)}\nconst expect=async(s)=>{for(let i=0;i<64;i++){if($(s))return;await wait(80)}throw new Error('Missing '+s)}\nconst input=(s,v,event='input')=>{$(s).value=v;$(s).dispatchEvent(new Event(event))}\nconst quit=()=>go('[data-action=close]')\nconst mark=[]\nassert(typeof window.world?.section==='function','WebGL scene')\nawait go('[data-action=lab]')\nawait expect('body.immersive')\nfor(let k=1;k<=9;k++){assert($('#portal').textContent.includes('0'+k),'station '+k);$('[data-action=next]').click()}\nawait go('#tour');assert(!$('#pad').hidden,'walking controls');await go('[data-action=reset]')\nawait go('#portal');await wait(250)\nassert(location.hash==='#research','portal')\nmark.push('9 stations')\ninput('#rq','sothikpay');assert($('#r-count').textContent.startsWith('1 /'),'research search')\ninput('#rq','')\nawait go('[data-view=time]')\nawait go('[data-view=graph]')\nawait expect('#nodes canvas')\nawait go('#nodes .node:nth-child(5)')\nawait go('#related a[href=\"#paper-cache\"]')\nawait expect('#explain:not(:empty)')\ninput('#control','85')\nassert($('#explain').textContent.includes('token'),'demo')\nawait go('#pane a[href=\"#cert-qpain-2026\"]')\nawait expect('.viewport canvas')\nawait go('#larger');assert($('#ratio').textContent==='125%','zoom')\nawait go('#forward');await expect('.viewport img, .viewport canvas')\nassert(!location.hash.includes('qpain'),'certificate next')\nawait quit()\nmark.push('research, graph, PDF')\nawait go('[data-view=list]')\nawait go('#more-projects')\nawait go('[data-skill=\"3\"]')\nassert($('#skill-info').textContent.includes('Oracle'),'skills')\nawait go('[data-action=workflow]');await go('[data-step=\"2\"]');await quit()\n$('#achievements').scrollIntoView();await expect('.gallery.framed');await go('[data-award=\"1\"]');await go('[data-action=rotate]');await go('[data-action=zoom-award]');await expect('.viewport img');await quit()\ninput('#cq','SothikPay')\nassert($('#c-count').textContent.startsWith('1 /'),'cert search')\nawait go('[data-action=clear]')\nconst card=()=>$('#certificate-grid [data-current]')\nconst firstCard=card()\nassert(firstCard&&$('.gallery-shell.deck'),'3D gallery default')\nawait go('#gallery-prev')\nassert(card()===$('#certificate-grid article:last-child'),'previous loops to last')\nawait go('#gallery-next')\nassert(card()===firstCard,'next loops to first')\nconst arrow=key=>card().querySelector('.certificate-open').dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true}))\narrow('ArrowRight')\nassert(card()===firstCard.nextElementSibling,'gallery keyboard')\nawait go('#gallery-view')\nassert(!$('.gallery-shell.deck')&&!$('#certificate-grid article[hidden]'),'full grid')\nawait go('#gallery-view')\nassert(card()===firstCard.nextElementSibling,'gallery restores position')\nawait go('#certificate-grid [data-current] .certificate-open')\nawait expect('.viewport canvas')\nawait go('#forward')\nawait quit()\nassert(card()===firstCard.nextElementSibling.nextElementSibling,'gallery follows viewer')\ninput('#cq','impossible query zz99')\nassert(!$('#empty-certificates').hidden&&$('#certificate-grid').hidden,'empty vault')\nawait go('[data-action=clear]')\nmark.push('3D credential gallery')\n$('#globe').scrollIntoView()\nawait expect('#earth.ready');assert($('#earth').dataset.format==='KTX2','compressed map')\nawait go('[data-city=\"3\"]')\nassert($('#place').textContent.includes('Nairobi'),'geography')\nmark.push('credentials, skills, jobs, globe')\nawait go('#ask');await expect('#query')\nfor(let b of document.querySelectorAll('.prompts button')){b.click();assert($('#answer a'),'NOVA '+b.textContent)}\nawait quit()\ndispatchEvent(new KeyboardEvent('keydown',{ctrlKey:true,key:'k'}))\ninput('#q','WEBNS')\nassert($('.results a').hash==='#job-0','global search')\nawait quit()\nawait go('[data-action=settings]')\nconst start=document.querySelector('#globe').getBoundingClientRect().top\ninput('#language','bn','change');input('#mode','recruit','change')\ninput('#theme','light','change')\nassert(document.documentElement.lang==='bn'&&document.body.classList.contains('recruit'),'recruit settings')\nassert(Math.abs(start-$('#globe').getBoundingClientRect().top)<130,'preserved section')\ninput('#mode','experience','change')\nawait quit()\nmark.push('NOVA, search, display modes')\nassert(!$('#message').checkValidity(),'client validation')\nreturn [navigator.userAgent,mark,errors,document.body.scrollWidth,innerWidth]})()")
 console.log(result)
 assert.equal(result[2].length,0)
 assert.ok(result[3]<=result[4])
 await page('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]})
 assert.equal(await evaluate(`(()=>{
   document.querySelector('.portfolio-switch').click()
   return !!document.querySelector('.transfer')
 })()`),false)
 await until("document.readyState==='complete' && !!document.querySelector('.lab-switch') && !document.querySelector('.transfer')")
 assert.deepEqual(await evaluate('window.errors'),[])
 console.log('Reduced-motion return to the main portfolio passed')
}
run().catch(err=>{console.error(err);process.exitCode=1}).finally(async()=>{await send('Browser.close').catch(()=>{});clearTimeout(timer)})
