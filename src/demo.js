import {motion} from './ui.js'
const {PI,sin,cos,abs}=Math
const themes={
 thesis:['Move the time cursor','A point far outside its neighborhood is a candidate for review. The line is synthetic.'],
 cache:['Choose a token','Lines show possible attention connections. A cache can reuse prior computations for repeated input.'],
 civic:['Choose a token','Text features inform a routing decision. Priority requires separate calibration.'],
 sothikpay:['Choose a sample message','A request to disclose a one-time passcode is a warning sign. These examples illustrate features only.'],
 drain:['Change rainfall and river level','Rainfall and upstream conditions influence river levels. This schematic terrain is independent of the Nepal dataset.'],
 solar:['Move the sun across the array','Changing light and cloud cover affect output. The curve is a conceptual daily profile.'],
 camts:['Rotate the brain illustration','A segmentation network assigns labels to regions. This anatomical sketch contains no patient scans or clinical predictions.'],
 clusterflow:['Rotate the qubit state','The direction represents a state on the Bloch sphere. The circuit shows abstract gates.']
}
export function mount(record,node){
 const id=record.id
 const canvas=node.querySelector('canvas'),c=canvas.getContext('2d'),slider=node.querySelector('input')
 const type=themes[id]?id:record.visual==='solar'?'solar':record.visual==='market'?'thesis':record.visual==='medicine'?'medicine':'flow'
 const [label,note]=themes[type]||['Inspect a processing stage','This diagram illustrates a generic research workflow, from inputs to evaluation.']
 node.querySelector('label').textContent=label
 let frame=0,last=0,time=0
 function line(points,color='#48dfff',w=1){
 c.beginPath();points.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=w;c.stroke()}
 function dot(x,y,r=3,color='#76f2ff'){
 c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()}
 function text(s,x,y,color='#caedff',size=14){
 c.fillStyle=color;c.textAlign='center';c.font=size+'px "IBM Plex Mono", "Noto Sans Bengali",sans-serif';c.fillText(s,x,y)}
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
 function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 canvas.width=w*1.6;canvas.height=h*1.6
 c.scale(w*1.6/600,h*1.6/250)
 const p=+slider.value*.01,t=time
 let extra=''
 if(type==='thesis'){
 for(let j=0;j<6;j++)line([[24,30+j*36],[576,30+j*36]],'#32699066')
 const points=seq(61,i=>[30+9*i,127+sin(i*.32)*20+sin(i*3.1)*13+cos(i*2.47)*8+(i===16?-90:i===44?78:0)])
 const n=Math.round(p*60),[x,y]=points[n]
 line(points,'#65efff',2)
 for(const i of [16,44])dot(...points[i],5+sin(t*4),'#ffb15c')
 line([[x,20],[x,218]],'#eaffff');dot(x,y,5)
 text('t + '+n,Math.max(60,Math.min(540,x)),237)
 extra=[16,44].includes(n)?'Selected point is an injected outlier.':'Try the two amber points.'
 }else if(type==='cache'||type==='civic'){
 const tokens=['Data','ভাষা','text','ভাষা','model','Data'],n=Math.round(5*p)
 tokens.forEach((s,i)=>{
 const x=55+98*i,y=170+sin(t+i)*7
 c.beginPath();c.moveTo(55+n*98,160);c.quadraticCurveTo((x+55+n*98)/2,35-abs(i-n)*6,x,y-19);c.strokeStyle='#5fdcffa6';c.stroke()
 dot(x,y-19,4);text(s,x,y+10,n===i?'#ffbd69':'#defbff',19)
 })
 extra='Selected token · '+tokens[n]
 }else if(type==='sothikpay'){
 const examples=[['Balance updated','Informational'],['কাউকে ওটিপি বলবেন না','Safety reminder'],['Send your OTP','Warning · asks for a code'],['ওটিপি পাঠান','Warning · asks for a code']]
 const n=Math.min(3,Math.floor(p*4))
 c.strokeStyle='#66eaff';c.lineWidth=2;c.beginPath();c.roundRect(170,12,260,224,24);c.stroke()
 line([[270,27],[330,27]],'#74dbef',4)
 text('SMS    /    '+(n+1),300,66)
 text(examples[n][0],300,122,'#fff',18)
 text(examples[n][1],300,181,n>1?'#ffc680':'#72faff',15)
 extra=examples[n].join(' · ')
 }else if(type==='drain'){
 for(let k=0;k<24;k++){
 const points=seq(80,j=>{const u=(j-40)*.025;return [300+u*(156+6*k),95+6*k-abs(u+.09*sin(k*.5))*95+sin(u*12+k*.28)*9]})
 line(points,'#5ecfeb67')
 }
 line(seq(24,k=>[300-20*sin(k*.5),88+6*k]),'#2be5ff',5+14*p)
 for(let i=0;i<170*p;i++){const x=i*67%600,y=(i*31+t*121)%230;line([[x,y],[x-2,y+7]],'#d2faff88')}
 }else if(type==='solar'){
 dot(60+p*480,113-75*sin(p*PI),16,'#ffe19b')
 for(let i=0;i<7;i++)dot(220+sin(t*.4)*100+13*i,80+sin(i)*4,14,'#b2d5df9e')
 for(let i=0;i<8;i++){const x=140+40*i;line([[x,130],[x+38,130],[x+21,173],[x-17,173],[x,130]])}
 line(seq(101,i=>[60+i*4.8,232-42*sin(i*.0314)]))
 dot(60+p*480,232-42*sin(p*PI),4,'#ffc764')
 }else if(type==='camts'||type==='clusterflow'){
 for(let i=1;i<19;i++){
 const a=i*PI/19
 line(seq(90,j=>{
 const b=j/89*PI*2,phi=b+p*PI*2,r=type==='camts'?92+6*sin(a*13+sin(b*9))+3*sin(b*11+t):91
 return [300+sin(a)*cos(phi)*r*(type==='camts'?1.5:1),117+r*(cos(a)*.93+sin(phi)*sin(a)*.32)]}),'#4de3ff77')
 }
 if(type==='clusterflow'){
 const x=300+90*sin(p*PI*2),y=117-90*cos(p*PI*2)
 line([[300,117],[x,y]],'#ffc064',3);dot(x,y,5,'#ffc064')
 line([[185,231],[415,231]]);for(let i=0;i<3;i++)text(['H','X','Z'][i],240+i*60,226)
 dot(185+t*48%230,231)
 }
 }else{
 const n=Math.floor(p*2.99)
 for(let i=0;i<3;i++){
 const x=i*194+106
 if(i<2){line([[x,110],[x+194,110]]);dot(x+t*46%194,110)}
 for(let j=0;j<18;j++){const a=j*PI/9+t*.3;dot(x+48*cos(a),110+48*sin(a),3,i===n?'#ffa749':'#66eaff')}
 text(['Input','Process','Evaluate'][i],x,195,i===n?'#ffb67d':'#cdeeff',18)
 }
 extra=record.topics[0]+' · '+['Prepare data','Apply the method','Check outputs'][n]
 }
 const out=node.querySelector('#explain'),s=extra+' '+note
 if(out.textContent!==s)out.textContent=s
 }
 function loop(now){
 if(!motion()||!node.isConnected){frame=0;return}
 if(now-last>48){last=now;time+=.05;draw()}
 frame=requestAnimationFrame(loop)
 }
 slider.oninput=draw
 canvas.onpointerdown=e=>{slider.value=Math.round(100*((e.offsetX/canvas.clientWidth-.05)/.9));draw()}
 const obs=new ResizeObserver(draw);obs.observe(canvas)
 draw();if(motion())frame=requestAnimationFrame(loop)
 return ()=>{cancelAnimationFrame(frame);obs.disconnect()}
}
