import {cert,certs,path,icon as I,more} from './data.js'
import {$,icons} from './ui.js'
import {filteredCerts,gallery} from './archive.js'
let cleanupViewer
export function viewer(id,show,cleanup,photo){
 const c=cert(id)
 if(!photo&&!c)return
 const list=filteredCerts.includes(c)?filteredCerts:certs
 const file=photo||path(c.original)
 const pdf=file.toLowerCase().endsWith('.pdf')
 const idx=list.indexOf(c)
 const button=(name,ico,text)=>`<button aria-label="${text}" title="${text}" id="${name}">${I(ico)}</button>`
 show(photo?'MUSEUM  /  EXHIBIT':`CREDENTIALS  /  ${idx+1} OF ${list.length}`,`<h3>${photo?'AIUB poster competition crest':c.title}</h3>
 <div class="viewer-controls">${!photo&&list.length>1?button('back','chevron-left','Previous certificate')+button('forward','chevron-right','Next certificate'):''}${button('smaller','minus','Zoom out')}<output id="ratio"></output>${button('larger','plus','Zoom in')}${button('full','maximize','Full screen')}<a download href="${file}">Original ${I('download')}</a><a ${more(file)}>Open ${pdf?'PDF':'image'} ↗</a></div>
 <div class="viewport"><img alt="${photo?'Crest':'Credential preview'}" src="${pdf?path(c.thumbnail):file}"></div>
 <div id="doc-pages"></div>
 ${photo?'':`<p>${c.issuer} · ${c.date}<br>${c.kind} ${c.idNumber||''}</p><p>${c.description}</p>${c.verification?`<a class="resource" ${more(c.verification)}>Verify credential ↗</a>`:''}`}`,'wide')
 if(!photo)gallery.select(id)
 const box=$('.viewport'),panel=$('#panel')
 let artifact=$('img',box),scale=1,doc,pageNum=1,stopped=false,task,job=0
 const zoom=n=>{scale=Math.max(.6,Math.min(4,n));artifact.style.width=scale*100+'%';artifact.style.height=scale*100+'%';$('#ratio').textContent=Math.round(scale*100)+'%'}
 const move=delta=>{if(!photo&&list.length>1)location.hash='cert-'+list[(idx+delta+list.length)%list.length].id}
 if($('#back')){$('#back').onclick=()=>move(-1);$('#forward').onclick=()=>move(1)}
 $('#larger').onclick=()=>zoom(scale+.25);$('#smaller').onclick=()=>zoom(scale-.25)
 $('#full').onclick=async()=>{
 try{
 if(document.fullscreenElement)await document.exitFullscreen()
 else if(panel.requestFullscreen)await panel.requestFullscreen()
 else panel.classList.toggle('expanded')
 }catch{panel.classList.toggle('expanded')}
 }
 const keys=e=>{
 if(e.key==='ArrowRight')move(1)
 if(e.key==='ArrowLeft')move(-1)
 if(e.key==='+'||e.key==='=')zoom(scale+.25)
 if(e.key==='-')zoom(scale-.25)
 }
 document.addEventListener('keydown',keys)
 cleanup(()=>{stopped=true;document.removeEventListener('keydown',keys);task?.destroy()})
 zoom(1)
 async function render(){
 const current=++job
 const page=await doc.getPage(pageNum)
 if(stopped||current!==job)return
 const base=page.getViewport({scale:1}),viewport=page.getViewport({scale:Math.min(3.5,2900/Math.max(base.width,base.height))})
 const canvas=document.createElement('canvas');canvas.width=viewport.width;canvas.height=viewport.height
 await page.render({canvas,viewport}).promise
 if(stopped||current!==job)return
 artifact=canvas;box.replaceChildren(canvas);zoom(scale)
 if(doc.numPages>1){
 $('#doc-pages').innerHTML='<button>Previous page</button> · '+pageNum+' / '+doc.numPages+' · <button>Next page</button>'
 $('#doc-pages button').onclick=()=>{if(pageNum>1){pageNum--;render()}}
 $('#doc-pages button:last-child').onclick=()=>{if(pageNum<doc.numPages){pageNum++;render()}}
 }
 }
 if(pdf)(async()=>{
 const [lib,worker]=await Promise.all([import('pdfjs-dist'),import('pdfjs-dist/build/pdf.worker.min.mjs?url')])
 if(stopped)return
 lib.GlobalWorkerOptions.workerSrc=worker.default
 task=lib.getDocument({url:file,isEvalSupported:false,useSystemFonts:true})
 doc=await task.promise
 if(!stopped)await render()
 })().catch(()=>{if(!stopped)$('#doc-pages').textContent='Image preview shown. Open the original PDF for full resolution.'})
}
