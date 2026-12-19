import {knowledge} from './graph.js'
import {research,certs,projects,paper,doi,cvLink,more,icon as I,tr} from './data.js'
import {pLink,cLink,normalize} from './library.js'
import {$,all} from './ui.js'
const matches=(obj,q)=>normalize(Object.values(obj).join(' ')).includes(normalize(q))
export let filteredCerts=certs,filteredPapers=research
function options(id,items){
 for(const name of [...new Set(items.flat().filter(Boolean))].sort())$(id).add(new Option(name,name))
}
let view='list',limit=5,cLimit=6,pLimit=3
export function records(){
 const q=$('#rq').value,topic=$('#topic').value,status=$('#status').value
 filteredPapers=research.filter(r=>matches({...r,doi:doi(r.id)},q)&&(!topic||r.topics.includes(topic))&&(!status||r.status===status))
 const chronological=view==='time'
 if(chronological)filteredPapers.sort((a,b)=>(b.eventDate||b.year).localeCompare(a.eventDate||a.year))
 $('.archive').classList.toggle('time',chronological)
 all('.archive article').forEach((el,i)=>{
 const row=research[i],rank=filteredPapers.indexOf(row)
 el.hidden=rank<0||rank>=limit
 el.style.order=rank
 $('.serial',el).textContent=chronological?row.eventDate?row.eventDate.slice(0,7):row.year||'—':String(i+1).padStart(2,'0')
 })
 $('#r-count').textContent=filteredPapers.length+' / '+research.length+' records'
 moreButton('records',limit,filteredPapers.length,'research records')
 all('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===view))
 $('#graph').hidden=view!=='graph'
 if(view==='graph')knowledge(filteredPapers)
}
function moreButton(id,n,count,label){
 const b=$('#more-'+id);b.hidden=n>=count;b.innerHTML=tr('Show '+Math.max(0,count-n)+' more '+label+' ↓','আরও দেখুন ('+Math.max(0,count-n)+') ↓')
}
export function published(){
 $('#rq').value=$('#topic').value='';$('#status').value='Published';view='list';records()
}
function credentials(){
 filteredCerts=certs.filter(c=>matches(c,$('#cq').value)&&['category','year','issuer'].every(id=>!$('#'+id).value||c[id]===$('#'+id).value))
 all('.cert-grid article').forEach((el,i)=>{const rank=filteredCerts.indexOf(certs[i]);el.hidden=rank<0||rank>=cLimit})
 $('#c-count').textContent=filteredCerts.length+' / '+certs.length+' credentials'
 moreButton('certs',cLimit,filteredCerts.length,'credentials')
}
export function clear(){
 for(const id of ['cq','category','issuer','year'])$('#'+id).value=''
 cLimit=6;credentials()
}
export function showProjects(n=projects.length){
 pLimit=n
 all('.project-list article').forEach((el,i)=>{el.id='project-'+i;el.hidden=i>=n})
 moreButton('projects',n,projects.length,'projects')
}
export function archives(){
 options('#status',research.map(r=>r.status))
 options('#topic',research.map(r=>r.topics))
 for(const k of ['category','issuer','year'])options('#'+k,certs.map(c=>c[k]))
 all('#research .filters :is(input,select)').forEach(x=>x.oninput=()=>{limit=5;records()})
 all('#certificates .filters :is(input,select)').forEach(x=>x.oninput=()=>{cLimit=6;credentials()})
 all('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;limit=view==='time'?research.length:5;records()})
 $('#more-records').onclick=()=>{limit=research.length;records()}
 $('#more-projects').onclick=()=>showProjects()
 $('#more-certs').onclick=()=>{cLimit=certs.length;credentials()}
 all('.jobs article').forEach((x,i)=>x.id='job-'+i)
 records();credentials();showProjects(pLimit)
}
export function paperDialog(id,show,cleanup){
 const r=paper(id)
 if(!r)return
 const pub=doi(id)
 const self=r.authors?.join(' · ')
 const a=`<div class="evidence">${r.certs.map(cLink).join('')}</div>`
 show('RESEARCH ARCHIVE  /  '+r.status,`<small>${r.venue}${r.year&&!r.venue.includes(r.year)?' · '+r.year:''}</small><h3>${r.title}</h3><strong>${r.role}</strong>${self?'<p>'+self+'</p>':''}<p>${tr(r.summary,r.bn)}</p>
 <small>${r.topics.join(' / ')}</small>${a}${pub?`<a class="resource" ${more('https://doi.org/'+pub)}>DOI · ${pub} ↗</a>`:''}
 <button class="resource" id="bib">${pub?'Citation':'Portfolio reference'} · BibTeX ${I('download')}</button>
 <button class="resource" id="share">Copy link</button>${cvLink()}
 <div class="demo"><small>Illustration / synthetic example · no experimental data</small><div class="diagram"><canvas aria-hidden="true"></canvas></div><label id="demo-label"></label><input id="control" type="range" min="0" max="100" value="55" aria-labelledby="demo-label"><p id="explain"></p></div>`)
 $('#bib').onclick=()=>{
 const content=pub?
 `@inproceedings{${id}${r.year},
  title = {{${r.title}}},
  author = {${r.authors.join(' and ')}},
  booktitle = {${r.venue.split(' · ')[0]}},
  year = {${r.year}},
  doi = {${pub}}
}`:
 `@misc{nasif-portfolio-${id},
  title = {{${r.title}}},
  note = {Portfolio record only. ${r.status}. ${r.venue}},
  url = {https://nasif17.github.io/Nasif/\\#paper-${id}}
}`
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:'application/x-bibtex'}))
 a.download=id+'.bib';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 $('#share').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(location.href);b.textContent='Link copied'}catch{b.textContent=location.href}}
 const node=$('.demo')
 import('./demo.js').then(m=>{if(node.isConnected)cleanup(m.mount(r,node))})
}
