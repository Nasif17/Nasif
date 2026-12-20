import research from '../data/research.json' with { type:'json' }
import publications from '../data/publications.json' with { type:'json' }
import projects from '../data/projects.json' with { type:'json' }
import awards from '../data/awards.json' with { type:'json' }
import skills from '../data/skills.json' with { type:'json' }
import edu from '../data/education.json' with { type:'json' }
import experience from '../data/experience.json' with { type:'json' }
import certs from '../data/certificates.json' with { type:'json' }
import places from '../data/locations.json' with { type:'json' }
import profile from '../data/profile.json' with { type:'json' }
import social from '../data/social.json' with { type:'json' }
export {research,publications,projects,awards,skills,edu,experience,certs,places,profile,social}
export const pages=[
 ['home','Home','হোম'],['about','About','পরিচিতি'],['research','Research','গবেষণা'],['projects','Projects','প্রকল্প'],
 ['skills','Skills','দক্ষতা'],['experience','Experience','অভিজ্ঞতা'],['achievements','Achievements','অর্জন'],['certificates','Certificates','সনদ'],['contact','Contact','যোগাযোগ']]
export const paper = id=>research.find(item=>item.id===id)
export const cert = id=>certs.find(item=>item.id===id)
export const doi = id=>publications.find(item=>item.research===id)?.doi
export const path = file=>'./assets/certificates/'+encodeURIComponent(file)
export const icon = name=>'<i data-lucide="'+name+'" aria-hidden="true"></i>'
export const bn=()=>typeof document!=='undefined'&&document.documentElement.lang==='bn'
export const escape = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll('>','&gt;')
export const tr=(en,b)=>'<span lang="en">'+en+'</span><span lang="bn">'+b+'</span>'
export const more=href=>' href="'+href+'" target="_blank" rel="noopener noreferrer"'
export const cvLink=(label='Download CV')=>'<a class="cv" href="./'+social.CV+'" download>'+icon('download')+label+'</a>'
export const footprint=id=>'<canvas data-model="'+id+'" class="model" style="background-image:url(./assets/models/'+id+'.webp)" aria-hidden="true"></canvas>'
export const sections = pages.slice(1)
export const thumb=c=>'<img vite-ignore loading="lazy" decoding="async" src="'+path(c.thumbnail)+'" alt="'+escape(c.title)+'">'
