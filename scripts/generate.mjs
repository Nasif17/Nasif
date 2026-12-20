import { writeFileSync as save,mkdirSync,copyFileSync } from 'node:fs'
import {pages,profile,social,research,publications,certs,awards,skills,projects,experience,edu,icon as I,tr,more,doi,footprint,cvLink,thumb,path,escape} from '../src/data.js'
mkdirSync('public/basis',{recursive:true})
for(const file of ['basis_transcoder.js','basis_transcoder.wasm','README.md'])copyFileSync('node_modules/three/examples/jsm/libs/basis/'+file,'public/basis/'+file)
const root='https://nasif17.github.io/Nasif/'
const labUrl=root+'lab.html'
const titles=['','The researcher behind the system','Research archive','Selected projects','Neural skill matrix','Experience','Trophy museum','Credential vault','Let’s explore the next question.']
const bengali=['','গবেষকের পরিচিতি','গবেষণা সংগ্রহ','নির্বাচিত প্রকল্প','দক্ষতার নেটওয়ার্ক','অভিজ্ঞতা','অর্জনের সংগ্রহশালা','সনদ সংগ্রহ','পরবর্তী প্রশ্নটি নিয়ে কাজ করি।']
const heading=i=>`<div class="section-heading"><p class="eyebrow">0${i} &nbsp; / &nbsp; ${tr(pages[i][1],pages[i][2])}</p><h2>${tr(titles[i],bengali[i])}<b>.</b></h2></div>`
const nav=pages.map(([id,en,b],i)=>`<a href="#${id}"><small>0${i+1}</small>${tr(en,b)}</a>`)
const button=(action,ico,label)=>`<button data-action="${action}" aria-label="${label}" title="${label}">${I(ico)}</button>`
const links=`<a ${more(social.GitHub)}>${I('github')}GitHub</a><a ${more(social.LinkedIn)}>${I('linkedin')}LinkedIn</a><a href="mailto:${profile.email}">${I('mail')}Email</a>`
const publicLink=id=>doi(id)?`<a ${more('https://doi.org/'+doi(id))}>DOI ${doi(id)} ↗</a>`:''
const page=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>NASIF — The Intelligence Lab | Md. Nasif Rafidi</title>
<meta name="theme-color" content="#030508">
<meta name="description" content="Explore the research, software, academic record and credentials of Md. Nasif Rafidi, an AI and machine learning researcher in Dhaka, Bangladesh.">
<meta property="og:title" content="NASIF — The Intelligence Lab"><meta property="og:type" content="website"><meta property="og:url" content="${labUrl}">
<meta property="og:image" content="${root}assets/social.jpg"><meta property="og:description" content="Meet NOVA and explore the research of Md. Nasif Rafidi.">
<link rel="canonical" href="${labUrl}"><link rel="icon" href="./mark.svg">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':[
 {'@type':'Person','@id':root+'#person',name:profile.name,url:root,image:root+profile.photo,sameAs:[social.GitHub,social.LinkedIn],email:profile.email,affiliation:{'@type':'CollegeOrUniversity',name:'American International University-Bangladesh'}},
 ...publications.map(pub=>{const r=research.find(x=>x.id===pub.research);return {'@type':'ScholarlyArticle',headline:r.title,author:r.authors.map(name=>({'@type':'Person',name})),datePublished:r.year,url:'https://doi.org/'+pub.doi,identifier:pub.doi,publisher:{'@type':'Organization',name:pub.publisher}}})
]})}</script>
<link rel="stylesheet" href="./src/lab.css"><link rel="stylesheet" href="./shift.css">
<script vite-ignore src="./shift.js" defer blocking="render"></script>
<script type="module" src="./src/app.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
<a href="#home" class="brand" aria-label="Nasif — The Intelligence Lab home"><img src="./mark.svg" alt="" width="36" height="36"><strong>NASIF</strong><span>THE INTELLIGENCE LAB</span></a>
<nav aria-label="Main">${nav.slice(1,5).join('')}${nav[7]}${nav[8]}</nav>
<div class="tools"><a href="./" class="portfolio-switch" aria-label="Back to main portfolio" title="Back to main portfolio">${I('arrow-left')}${tr('Portfolio','পোর্টফোলিও')}</a>${button('search','search','Search · Ctrl K')}${button('sound','volume-x','Site sound')}${button('settings','sliders-horizontal','Display and sound settings')}${button('menu','menu','All sections')}</div>
</header>
<div id="stage"><picture><source vite-ignore media="(max-width:760px)" srcset="./assets/nova-mobile.webp"><img vite-ignore id="poster" alt="NOVA projecting a holographic brain in a robotics lab" src="./assets/nova.webp"></picture><canvas id="world" aria-hidden="true"></canvas></div>
<main id="main">
<section id="home">
<div class="hero-copy">
<p class="eyebrow"><i class="led"></i>${tr('Dhaka, Bangladesh','ঢাকা, বাংলাদেশ')}<i class="rule"></i>${tr('Research portfolio','গবেষণা পোর্টফোলিও')}</p>
<h1>${tr('MD. NASIF<br>RAFIDI','মো. নাসিফ<br>রাফিদি')}<b>.</b></h1>
<p class="role">${tr('AI Researcher <i>•</i> Machine Learning <i>•</i> Software Engineering','কৃত্রিম বুদ্ধিমত্তা • মেশিন লার্নিং • সফটওয়্যার ইঞ্জিনিয়ারিং')}</p>
<p class="lead">${tr('Exploring intelligence through research, data and engineering.','গবেষণা, তথ্য ও প্রকৌশলের মাধ্যমে বুদ্ধিমত্তার অনুসন্ধান।')}</p>
<p class="description">${tr('I research how intelligent systems understand language, recognize patterns and solve real-world problems through machine learning, data analysis and software engineering.','ভাষা বোঝা, ধরন চেনা ও বাস্তব সমস্যা সমাধানে মেশিন লার্নিং, তথ্য বিশ্লেষণ ও সফটওয়্যার প্রকৌশল নিয়ে গবেষণা করি।')}</p>
<div class="cta"><a href="#research" class="primary">${tr('Explore research','গবেষণা দেখুন')}${I('arrow-up-right')}</a><button class="secondary" data-action="lab">${I('box')}${tr('Enter 3D lab','ল্যাবে প্রবেশ')}</button>${cvLink()}</div>
<div class="social">${links}<a href="#research" data-action="published">${I('book-open')}Publications</a></div>
</div>
<button class="identify" data-action="nova"><span>NOVA <i>/</i> 01</span><small>RESEARCH ASSISTANT</small></button>
<a href="#about" class="scroll">${I('arrow-down')}${tr('Scroll to explore','নিচে দেখুন')}</a>
<div class="hero-coords">23°48′ N &nbsp; 90°25′ E</div>
</section>
<section id="about" class="zone"><div class="wrap">
${heading(1)}
<div class="split"><figure class="portrait"><img vite-ignore src="./assets/nasif.webp" alt="Md. Nasif Rafidi" loading="lazy"><figcaption>MD. NASIF RAFIDI <small>AI & MACHINE LEARNING RESEARCHER</small></figcaption></figure>
<div class="bio"><h3>${tr('How do models learn what matters?','মডেল কীভাবে প্রাসঙ্গিক তথ্য শেখে?')}</h3>
<p>${tr('I’m a Computer Science and Engineering undergraduate at American International University-Bangladesh in Dhaka. My work connects machine learning research with the software and data systems people use.','ঢাকার আমেরিকান ইন্টারন্যাশনাল ইউনিভার্সিটি-বাংলাদেশে কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং পড়ছি। আমার কাজে মেশিন লার্নিং, সফটওয়্যার ও তথ্যব্যবস্থার সংযোগ রয়েছে।')}</p>
<p>${tr('I study how models handle multilingual text, medical images and financial time series. I care about what we measure, how data enters an experiment and whether the result holds outside it. I’m currently exploring flood forecasting in Nepal.','বহুভাষিক লেখা, চিকিৎসার ছবি ও আর্থিক সময়ক্রম বিশ্লেষণ নিয়ে কাজ করি। আমার আগ্রহ পরীক্ষার পদ্ধতি ও বাস্তব জীবনে তার ফলের প্রয়োগে। নেপালে বন্যার পূর্বাভাস নিয়েও কাজ করছি।')}</p>
<p>${tr('I’m an IEEE student member in the Bangladesh Section for 2026. I’m looking for graduate research opportunities and collaborators in language technologies, computer vision and applied AI.','২০২৬ সালে আমি আইইইই বাংলাদেশ সেকশনের ছাত্র সদস্য। ভাষা প্রযুক্তি, কম্পিউটার ভিশন এবং ফলিত এআইয়ে উচ্চতর গবেষণা ও সহযোগিতার সুযোগ খুঁজছি।')}</p>
<div class="timeline">${edu.map(([year,title,text,id])=>`<details><summary><time>${year}</time>${title} ${I('plus')}</summary><p>${text}</p>${id?`<button data-cert="${id}">View certificate ↗</button>`:cvLink()}</details>`).join('')}</div>
</div></div></div></section>
<section class="zone" id="research"><div class="wrap">
${heading(2)}
<p class="subtitle">${tr('Questions explored. Methods developed. Evidence documented.','প্রশ্ন থেকে পদ্ধতি, পদ্ধতি থেকে প্রমাণ।')}</p>
<div class="filters"><label>${I('search')}<input type="search" id="rq" aria-label="Search research" placeholder="Search research…"></label><select aria-label="Topic" id="topic"><option value="">All topics</option></select><select id="status" aria-label="Publication status"><option value="">All statuses</option></select></div>
<div class="bar"><div class="switch" id="views"><button data-view="list" class="active">${tr("Records","নথি")}</button><button data-view="time">${tr("Timeline","সময়ক্রম")}</button><button data-view="graph">${tr("Knowledge graph","জ্ঞানচিত্র")}</button></div><output id="r-count"></output></div>
<div id="graph" hidden></div>
<div class="archive">${research.map((r,i)=>`<article id="record-${r.id}" data-r="${r.id}"><span class="serial">${String(i+1).padStart(2,'0')}</span><div><small>${r.venue}</small><h3><a href="#paper-${r.id}">${r.title}</a></h3><p>${r.role}</p>${publicLink(r.id)}</div><span class="state">${r.status}</span><a href="#paper-${r.id}" aria-label="Open record" tabindex="-1">${I('arrow-up-right')}</a></article>`).join('')}</div>
<button class="secondary" id="more-records" hidden></button>
<details id="methods"><summary>${tr("Research methodology","গবেষণা পদ্ধতি")} ${I('plus')}</summary><p>I start with a specific question, review prior work, examine the data, compare models and document limitations. For DRAIN-AID Nepal, I’m exploring how to align weather, river and terrain information in time. Independent validation remains open.</p><a href="#paper-drain">Read the project note ↗</a></details>
</div></section>
<section class="zone" id="projects"><div class="wrap">${heading(3)}
<div class="project-list">${projects.map((p,i)=>`<article><div class="model-holder">${footprint(p.model)}<small>0${i+1} / ILLUSTRATION</small></div><div><h3>${p.title}</h3><p>${tr(p.text,p.bn||p.text)}</p>${p.paper?`<a href="#paper-${p.paper}">Research record ↗</a>`:p.repo?`<a ${more(social.GitHub+'/'+p.repo)}>View repository ↗</a>`:cvLink('CV entry')}</div></article>`).join('')}</div>
<button class="secondary" id="more-projects" hidden></button>
</div></section>
<section class="zone" id="skills"><div class="wrap">${heading(4)}
<div class="split matrix"><div id="network"></div><div><div class="skill-tabs">${skills.map(([name],i)=>`<button data-skill="${i}">${name}</button>`).join('')}</div><div id="skill-info"></div></div></div>
<noscript>${skills.map(s=>s[1].join(', ')).join(' · ')}</noscript>
</div></section>

<section class="zone" id="experience"><div class="wrap">${heading(5)}
<div class="jobs">${experience.map(([org,role,text,date],i)=>`<article><small>${date||'FUNCTIONS'}</small><div><h3>${org}</h3><strong>${role}</strong><p>${text}</p>${i===0?'<button data-action="workflow">Explore a software test case ↗</button>':''}</div></article>`).join('')}</div>
</div></section>
<section class="zone" id="achievements"><div class="wrap">${heading(6)}
<div class="museum" id="crest"><div class="gallery">
<div id="exhibit"><img vite-ignore loading="lazy" src="./assets/crest/aiub-poster-crest-2026.webp" alt="AIUB poster competition crest"></div>
<div class="switch">${button('prev-award','chevron-left','Previous award')}${button('rotate','rotate-3d','Turn display')}${button('zoom-award','zoom-in','Enlarge exhibit')}${button('next-award','chevron-right','Next award')}</div>
</div><div class="awards">${awards.map(([title,issuer,date,desc,id,r],i)=>`<article><button data-award="${i}"><small>${date}</small><strong>${title}</strong></button><div><p>${issuer}<br>${desc}</p>${id?`<a href="#cert-${id}">View certificate ↗</a>`:cvLink('View CV')} ${r?`<a href="#paper-${r}">Thesis ↗</a>`:''}${i===1?'<a href="./assets/crest/WhatsApp%20Image%202026-11-27%20at%2012.27.31%20AM.jpeg" target="_blank" rel="noopener">Original crest ↗</a>':''}</div></article>`).join('')}</div></div></div></section>
<section class="zone" id="certificates"><div class="wrap">${heading(7)}
<div class="filters"><label>${I('search')}<input id="cq" type="search" placeholder="Search credentials…" aria-label="Search credentials"></label><select id="category" aria-label="Category"><option value="">All categories</option></select><select id="year" aria-label="Year"><option value="">All years</option></select><select id="issuer" aria-label="Organization"><option value="">All organizations</option></select></div>
<div class="gallery-shell" role="region" aria-label="Certificate gallery">
<div class="bar">
  <output id="c-count"></output>
  <div class="gallery-controls" hidden>
    <div class="deck-nav">
      <button id="gallery-prev" aria-label="Previous certificate" aria-controls="certificate-grid">${I('arrow-left')}</button>
      <output id="gallery-position" aria-live="polite"></output>
      <button id="gallery-next" aria-label="Next certificate" aria-controls="certificate-grid">${I('arrow-right')}</button>
    </div>
    <button id="gallery-view" aria-controls="certificate-grid"></button>
  </div>
  <button data-action="clear">${tr('Clear filters','ফিল্টার মুছুন')} ${I('x')}</button>
</div>
<p id="empty-certificates" hidden>${tr('No credentials match these filters. Try another search or clear the filters.','কোনো সনদ পাওয়া যায়নি। অন্য শব্দ দিয়ে খুঁজুন অথবা ফিল্টার মুছুন।')}</p>
<div class="cert-grid" id="certificate-grid">
${certs.map(c=>`<article id="item-${c.id}">
  <a class="certificate-open" href="#cert-${c.id}" draggable="false" aria-label="Inspect ${escape(c.title)}">
    <div class="certificate-preview">${thumb(c)}</div>
    <div class="certificate-info">
      <small>${c.category}<span>${c.year}</span></small>
      <h3>${c.title}</h3>
      <p>${c.issuer}</p>
    </div>
  </a>
  <div class="certificate-links">
    <a href="${path(c.original)}" download>${I('download')} ${tr('Original document','মূল নথি')}</a>
    <a href="#cert-${c.id}" tabindex="-1" aria-hidden="true">${tr('Inspect','দেখুন')} ${I('arrow-up-right')}</a>
  </div>
</article>`).join('')}
</div></div></div></section>
<section class="zone" id="globe"><div class="wrap">
<div class="section-heading"><p class="eyebrow">07.1 &nbsp; / &nbsp; ATLAS</p><h2>${tr('Research globe','গবেষণার ভূগোল')}<b>.</b></h2></div>
<div class="split atlas"><div><div id="earth" style="background-image:url('./assets/map.webp')"></div><div class="bar"><small>NASA · BLUE MARBLE</small><div class="switch">${button('spin','rotate-cw','Toggle globe rotation')}${button('near','plus','Zoom in')}${button('far','minus','Zoom out')}</div></div></div>
<div><p>${tr('Explore conference venues and study regions. A venue marker does not imply travel.','সম্মেলনের স্থান ও গবেষণার অঞ্চল দেখুন। চিহ্নগুলো ভ্রমণের প্রমাণ নয়।')}</p><div class="skill-tabs" id="cities"></div><div id="place"></div></div>
</div></div></section>
<section class="zone" id="contact"><div class="wrap">
<p class="eyebrow">08 &nbsp; / &nbsp; ${tr('Contact','যোগাযোগ')}</p><div class="split">
<div><h2>${tr("LET'S EXPLORE THE NEXT QUESTION.",bengali[8])}</h2>
<p class="lead">${tr('Open to research collaborations, academic opportunities, AI development and meaningful engineering challenges.','গবেষণায় সহযোগিতা, শিক্ষার সুযোগ, এআই ও প্রকৌশলের কাজে আগ্রহী।')}</p>
<a class="mail" href="mailto:${profile.email}">${profile.email} ${I('arrow-up-right')}</a>
<div class="social">${links.split('<a href="mailto')[0]}${cvLink()}</div></div>
<form id="message">
<label>${tr('Name','নাম')}<input name="sender" required minlength="2" maxlength="90" pattern=".*\S.*" autocomplete="name"></label>
<label>${tr('Email','ইমেইল')}<input type="email" name="email" required autocomplete="email" maxlength="150"></label>
<label>${tr('Subject','বিষয়')}<select name="subject"><option>Research collaboration</option><option>Academic opportunity</option><option>Engineering inquiry</option><option>Other</option></select></label>
<label>${tr('Message','বার্তা')}<textarea name="body" rows="4" required minlength="10" maxlength="1400"></textarea></label>
<input hidden tabindex="-1" name="company_url" autocomplete="off" aria-label="Leave empty">
<button class="primary">${tr('Open email draft','ইমেইল লিখুন')} ${I('send')}</button><output>${tr('Review and send in your email app.','আপনার ইমেইল অ্যাপ থেকে পাঠান।')}</output>
</form>
</div></div></section>
</main>
<footer>© 2026 MD. NASIF RAFIDI <a href="#home">Back to top ${I('arrow-up')}</a></footer>
<button id="ask" data-action="nova"><i class="led"></i>${tr('Ask NOVA','নোভাকে জিজ্ঞাসা করুন')}</button>
<div id="lab" hidden>
<div class="lab-top"><a href="#home" aria-label="Home" title="Home"><img src="./mark.svg" width="25" height="25" alt=""></a><button data-action="exit">${I('arrow-left')} Exit lab</button><button data-action="tour" id="tour">Free movement</button>${button('reset','crosshair','Reset camera')}${button('sound','volume-x','Site sound')}</div>
<div class="lab-controls"><div id="pad" hidden>${['a','w','s','d'].map((k,i)=>`<button data-key="${k}" aria-label="${['Left','Forward','Back','Right'][i]}">${I('arrow-'+['left','up','down','right'][i])}</button>`).join('')}</div><div class="station">${button('prev','chevron-left','Previous station')}<a id="portal" href="#research">Research archive</a>${button('next','chevron-right','Next station')}</div><p id="hint"></p></div>
</div>
<dialog id="panel" aria-labelledby="panel-title"><div class="panel-heading"><h2 id="panel-title"></h2>${button('close','x','Close')}</div><div id="pane"></div></dialog>
<div id="intro" hidden><div><svg viewBox="0 0 240 110"><path d="M10 55Q120 -42 230 55Q120 152 10 55ZM10 55L90 26L120 92L150 26L230 55L90 84L120 18L150 84Z"/><circle cx="120" cy="55" r="36"/><circle cx="120" cy="55" r="19"/></svg><small id="init"></small><progress max="100"></progress><span id="percent"></span><button class="secondary" data-action="skip">Skip intro</button></div></div>
<noscript><style>#stage{position:absolute}#world,.tools,.filters,#ask,.switch,[data-action],#lab{display:none}header nav{display:flex;overflow:auto}.archive article{display:block}</style></noscript>
</body></html>`
save('lab.html',page)
save('public/robots.txt','User-agent: *\nAllow: /\nSitemap: '+root+'sitemap.xml\n')
save('public/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+root+'</loc></url><url><loc>'+labUrl+'</loc></url></urlset>')
