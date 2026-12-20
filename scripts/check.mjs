import assert from 'node:assert/strict'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import {certs,research,projects,awards,skills,places,publications,social,profile,cert,paper,edu} from '../src/data.js'
for(const all of [certs,research]){
 assert.equal(new Set(all.map(r=>r.id)).size,all.length)
 for(const r of all)assert.match(r.id,/^[a-z0-9-]+$/)
}
for(const c of certs){
 for(const f of [c.original,c.thumbnail])assert.ok(existsSync('assets/certificates/'+f),f)
 if(c.verification)assert.match(c.verification,/^https:\/\//)
}
for(const r of research){
 assert.ok(r.title&&r.summary&&r.bn&&r.role&&r.status&&r.venue,r.id)
 for(const c of r.certs)assert.ok(cert(c),c)
 if(r.status==='Published')assert.ok(publications.find(p=>p.research===r.id&&p.doi))
}
for(const p of publications){assert.equal(paper(p.research)?.status,'Published');assert.ok(paper(p.research).authors?.length)}
for(const p of projects){assert.ok(existsSync('assets/models/'+p.model+'.webp'));if(p.paper)assert.ok(paper(p.paper))}
for(const [,names,,rs,ps,cs] of skills){
 assert.ok(names.length)
 rs.forEach(r=>assert.ok(paper(r),r));ps.forEach(i=>assert.ok(projects[i]));cs.forEach(c=>assert.ok(cert(c),c))
}
for(const [,,,,c,r] of awards){if(c)assert.ok(cert(c));if(r)assert.ok(paper(r))}
for(const [,,,c] of edu)if(c)assert.ok(cert(c))
for(const [,,,,...ids] of places)ids.forEach(id=>assert.ok(paper(id),id))
for(const p of ['assets/nova.webp','assets/nova-mobile.webp','assets/social.jpg','assets/earth.ktx2','assets/map.webp',profile.photo,social.CV])assert.ok(existsSync(p),p)
const html=readFileSync('lab.html','utf8')
const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
assert.equal(ids.length,new Set(ids).size,'HTML id collision')
for(const [,hash] of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(hash)||paper(hash.slice(6))||cert(hash.slice(5)),hash)
JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
if(existsSync('dist/index.html')) for(const name of ['index.html','lab.html']){
 const prod=readFileSync('dist/'+name,'utf8')
 assert.ok(prod.includes(name==='lab.html'?'class="portfolio-switch"':'class="lab-switch"'), 'Missing switch in '+name)
 let count=0
 for(const [,url] of prod.matchAll(/(?:href="|src="|srcset="|url\(['"]?)([^"' ]+?)(?:["']|\)(?="|;))/g)){
 if(/^(https?:|#|mailto:|data:)/.test(url))continue
 const { pathname, hash } = new URL(url, 'https://nasif17.github.io/Nasif/'+name)
 const local=decodeURIComponent(pathname.replace(/^\/Nasif\//,'')) || 'index.html'
 assert.ok(existsSync('dist/'+local),'Missing production asset '+url)
 if(hash && local.endsWith('.html')) {
   assert.ok(readFileSync('dist/'+local,'utf8').includes('id="'+hash.slice(1)+'"'),'Missing anchor '+url)
 }
 count++
 }
 console.log('Checked',count,'local asset references in',name)
}
console.log('OK',research.length,'research records,',publications.length,'published,',certs.length,'credentials,',awards.length,'awards,',projects.length,'projects.')
