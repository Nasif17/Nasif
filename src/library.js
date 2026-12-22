import {research,publications,certs,projects,skills,experience,awards,pages,profile,social,edu,cvLink,icon as I,paper,doi,more,tr,bn,escape} from './data.js'
import {$,all,icons} from './ui.js'
export const pLink=id=>`<a href="#paper-${id}">${paper(id).title} ↗</a>`
export const cLink=id=>`<a href="#cert-${id}">${certs.find(c=>c.id===id).title} ↗</a>`
export const projectsLink=i=>`<a href="#project-${i}">${projects[i].title} ↗</a>`
export const normalize=value=>String(value).normalize('NFKC').toLowerCase().trim()
const index=[]
function add(section,name,url,words){index.push({section,name,url,words:normalize([name,words].join(' '))})}
for(const r of research)add('Research',r.title,'#paper-'+r.id,[r.venue,r.role,r.summary,r.bn,r.topics,r.status,r.authors,doi(r.id)])
for(const c of certs)add('Credential',c.title,'#cert-'+c.id,Object.values(c))
for(const [i,p] of projects.entries())add('Project',p.title,'#project-'+i,p.text)
for(const [i,s] of skills.entries())add('Skills',s[0],'#skill-'+i,[s[1],s[2]])
for(const [i,j] of experience.entries())add('Experience',j[0],'#job-'+i,j)
for(const [i,a] of awards.entries())add('Award',a[0],'#award-'+i,a)
for(const n of pages)add('Section',n[1],'#'+n[0],n[2])
add('Map','Research globe','#globe','locations conferences atlas')
add('CV','Open CV','./'+social.CV,'resume download')
function matches(str){
 const terms=normalize(str).split(/\s+/).filter(Boolean)
 return index.filter(x=>terms.every(t=>x.words.includes(t))).sort((a,b)=>Number(normalize(b.name).includes(normalize(str)))-Number(normalize(a.name).includes(normalize(str))))
}
const resultList=rows=>rows.map(x=>`<a href="${x.url}">${x.name}<small>${x.section}</small></a>`).join('')
export function search(show){
 show('Search the lab  /  Ctrl K','<input type="search" id="q" placeholder="Search papers, skills, projects, credentials…" aria-label="Search the portfolio"><div class="results" aria-live="polite"></div>','narrow')
 const q=$('#q')
 q.oninput=()=>$('.results').innerHTML=resultList(q.value?matches(q.value):index.filter(x=>['Section','CV'].includes(x.section)))||'<p>No matching records.</p>'
 q.oninput();q.focus()
 q.onkeydown=e=>{if(e.key==='Enter')$('.results a')?.click()}
}
const prompts=['Who is Nasif?','Research interests','IEEE publications','Thesis','Explain SothikPay','ML projects','Achievements','Programming languages','Collaboration','Download CV']
function response(str){
 const q=normalize(str)
 const r=research.find(x=>x.id.length>4&&q.includes(x.id))||(/thesis|থিসিস/.test(q)&&paper('thesis'))
 if(/cv\b|résumé|resume|সিভি/.test(q))return cvLink()
 if(/publication|published|ieee paper|প্রকাশনা/.test(q))return `<p>${tr('The archive has '+publications.length+' publication record(s) with a verified DOI. Presentations and accepted papers are tracked separately.','ডিওআই যুক্ত প্রকাশনা নিচে দেওয়া হলো।')}</p>${publications.map(p=>pLink(p.research)+paper(p.research).certs.map(cLink).join('')).join('')}`
 if(/programming|coding|languages?|ভাষা/.test(q))return `<p>${skills[0][1].join(' · ')}</p><a href="#skill-0">Programming skills ↗</a>`
 if(/collaborat|contact|email|opportunit|যোগাযোগ/.test(q))return `<p>${tr('Nasif welcomes research collaborations, academic opportunities and AI engineering inquiries.','নাসিফ গবেষণায় সহযোগিতা ও এআই প্রকৌশলের কাজে আগ্রহী।')}</p><a href="#contact">${profile.email} ↗</a>`
 if(/award|achiev|prize|অর্জন/.test(q))return awards.map(([title,issuer,,,id],i)=>`<a href="#award-${i}">${title} · ${issuer} ↗</a>`+(id?cLink(id):'')).join('')
 if(r)return `<p>${bn()?r.bn:r.summary}</p>`+pLink(r.id)+r.certs.map(cLink).join('')
 if(/project|প্রকল্প/.test(q))return (/machine learning|\bml\b/.test(q)?[0,1,3,7]:projects.map((_,i)=>i)).map(projectsLink).join('')
 if(/interest|focus|research areas|গবেষণা/.test(q))return `<p>${tr('Nasif studies multilingual NLP, time-series anomalies, medical imaging and environmental forecasting.','বহুভাষিক এনএলপি, সময়ক্রমের অস্বাভাবিকতা, চিকিৎসার ছবি ও আবহাওয়ার পূর্বাভাস।')}</p>`+['cache','thesis','camts','drain'].map(pLink).join('')
 if(/who is nasif|who is md|about nasif|^nasif$|নাসিফ কে/.test(q))return `<p>${tr('Md. Nasif Rafidi is a CSE undergraduate at AIUB in Dhaka, an IEEE student member and a researcher in AI and machine learning.','মো. নাসিফ রাফিদি এআইইউবির সিএসই শিক্ষার্থী এবং কৃত্রিম বুদ্ধিমত্তা গবেষক।')}</p><a href="#about">Researcher profile ↗</a>`+cLink('ieee-membership-2026')
 const rows=matches(q.replace(/\b(show|me|the|his|about|explain|nasif|does|what|is|a|an)\b|[?]/g,' ')).slice(0,7)
 return rows.length?'<p>Related portfolio records</p>'+resultList(rows):'<p>I couldn’t find that in the portfolio. Try a paper title, topic or organization.</p><a href="#contact">Ask Nasif directly ↗</a>'
}
export function assistant(show){
 show('NOVA  /  Neural Observation and Virtual Assistant',`<p>${tr('Local portfolio search with prepared answers and links to source records.','এই পোর্টফোলিওর তথ্য থেকে তৈরি উত্তর ও প্রাসঙ্গিক নথি।')}</p><form id="query"><input type="search" aria-label="Ask NOVA" placeholder="Ask about Nasif’s research…" maxlength="150" required><button class="primary">Ask NOVA ${I('send')}</button></form><div class="prompts">${prompts.map(q=>`<button>${q}</button>`).join('')}</div><div id="answer" class="evidence" aria-live="polite"></div>`,'narrow')
 const input=$('#query input')
 $('#query').onsubmit=e=>{e.preventDefault();if(!input.value.trim())return
 $('#answer').innerHTML=response(input.value);icons($('#answer'));$('#answer').scrollIntoView({block:'nearest'})}
 all('.prompts button').forEach(b=>b.onclick=()=>{input.value=b.textContent;$('#query').requestSubmit()})
 input.focus()
}
export function workflow(show){
 show('WEBNS  /  Sample QA workflow',`<small>Illustration · Synthetic test case</small><h3>Checking a payroll export</h3><p>A sample spreadsheet loses the leading zero in an employee identifier. Follow the steps to document and test a correction.</p><div class="skill-tabs">${['Reproduce','Document','Verify'].map((s,i)=>`<button data-step="${i}">0${i+1} ${s}</button>`).join('')}</div><p id="teststep"></p>`,'narrow')
 all('[data-step]').forEach((b,i)=>b.onclick=()=>{
 all('[data-step]').forEach(x=>x.classList.toggle('active',x===b))
 $('#teststep').textContent=['Enter test ID 0042, export a report, then reopen it. The example displays 42.','Record the import settings, steps, expected ID 0042 and observed ID 42. Attach only synthetic records.','Retest a corrected export. Check that 0042 survives a round trip and confirm that numeric totals remain numeric.'][i]})
 $('[data-step]').click()
}
