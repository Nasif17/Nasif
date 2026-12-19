import {tr} from './data.js'
import {$,all} from './ui.js'

export function createGallery(){
  const shell=$('#certificates .gallery-shell')
  const grid=$('#certificate-grid')
  const controls=$('.gallery-controls',shell)
  const toggle=$('#gallery-view')
  const position=$('#gallery-position')
  const cards=all('article',grid)
  let visible=[],current=0,deck=true

  function layout(index){
    const count=visible.length
    current=count?(index+count)%count:0
    grid.hidden=!count
    $('#empty-certificates').hidden=!!count
    controls.hidden=count<2
    $('.deck-nav',controls).hidden=!deck
    shell.classList.toggle('deck',deck)
    toggle.innerHTML=deck?tr('Show grid','গ্রিড দেখুন'):tr('3D gallery','৩ডি গ্যালারি')
    position.textContent=count?`${current+1} / ${count}`:''

    // Use the shortest distance around the ring, including across the last/first pair.
    visible.forEach((card,i)=>{
      let slot=i-current
      if(Math.abs(slot)>count/2)slot-=Math.sign(slot)*count
      const distance=Math.abs(slot)
      const side=deck&&distance>0
      card.hidden=deck&&distance>2
      card.toggleAttribute('data-current',deck&&!distance)
      if(side)card.setAttribute('aria-hidden','true')
      else card.removeAttribute('aria-hidden')
      for(const link of all('.certificate-open,[download]',card))link.tabIndex=side?-1:0
      card.style.zIndex=deck?3-distance:''
      card.style.setProperty('--slot',slot)
      card.style.setProperty('--distance',distance)
      card.style.setProperty('--side',Math.sign(slot))
    })
  }

  function slide(index){
    if(visible.length<2||index===current)return
    layout(index)
    shell.dispatchEvent(new Event('gallery-slide',{bubbles:true}))
  }

  toggle.onclick=()=>{deck=!deck;layout(current)}
  $('#gallery-prev').onclick=()=>layout(current-1)
  $('#gallery-next').onclick=()=>layout(current+1)
  shell.addEventListener('keydown',e=>{
    if(!deck||!visible.length||e.altKey||e.ctrlKey||e.metaKey)return
    const keys={ArrowRight:current+1,ArrowLeft:current-1,Home:0,End:visible.length-1}
    if(!Object.hasOwn(keys,e.key))return
    e.preventDefault()
    slide(keys[e.key])
    if(grid.contains(e.target))$('.certificate-open',visible[current]).focus({preventScroll:true})
  })

  let start,swiped=false
  grid.addEventListener('dragstart',e=>{if(deck)e.preventDefault()})
  grid.addEventListener('pointerdown',e=>{
    swiped=false
    if(!deck||visible.length<2||!e.isPrimary||e.button!==0)return
    start={id:e.pointerId,x:e.clientX,y:e.clientY}
    e.target.setPointerCapture(e.pointerId)
  })
  grid.addEventListener('pointercancel',()=>{start=null})
  grid.addEventListener('pointerup',e=>{
    if(start?.id!==e.pointerId)return
    const dx=e.clientX-start.x,dy=e.clientY-start.y
    start=null
    if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){
      swiped=true
      slide(current-Math.sign(dx))
    }
  })
  // A completed swipe can also dispatch a click on the document underneath it.
  grid.addEventListener('click',e=>{
    if(swiped&&e.detail){e.preventDefault();e.stopPropagation()}
    swiped=false
  },true)

  return {
    filter(records){
      cards.forEach(card=>card.hidden=true)
      visible=records.map(c=>document.getElementById('item-'+c.id))
      layout(0)
    },
    select(id){
      const index=visible.indexOf(document.getElementById('item-'+id))
      if(index!==-1&&index!==current)layout(index)
    }
  }
}
