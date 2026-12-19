import {createIcons,Search,VolumeX,Volume2,SlidersHorizontal,Menu,Mail,BookOpen,ArrowUpRight,Box,ArrowDown,Plus,Minus,X,Rotate3d,RotateCw,ZoomIn,ChevronLeft,ChevronRight,Send,ArrowUp,ArrowLeft,ArrowRight,Crosshair,Download,Maximize,Minimize} from 'lucide'
export const $=(s,base=document)=>base.querySelector(s)
export const all=(s,base=document)=>[...base.querySelectorAll(s)]
const Github=[['path',{d:'M9 21v-4c-4 1-4-2-6-2m12 6v-4a3 3 0 0 0-1-2c4-.4 7-2 7-6a5 5 0 0 0-1.5-3.6c.2-1 .1-2.3-.4-3.4-2 .2-3.1 1-4.1 1.6a14 14 0 0 0-6 0C8 3 7 2.2 5 2c-.6 1.2-.7 2.2-.5 3.4A5 5 0 0 0 3 9c0 4 3 5.6 7 6a3 3 0 0 0-1 2'}]]
const Linkedin=[['path',{d:'M4 9h3v12H4zM11 21V9h3v1.6c1.4-2.6 7-2.2 7 2.9V21h-3v-6c0-4-4-4-4 0v6z'}],['circle',{cx:'5.5',cy:'4.5',r:'1.7'}]]
export const icons=(root=document)=>createIcons({root,icons:{Search,VolumeX,Volume2,SlidersHorizontal,Menu,Github,Linkedin,Mail,BookOpen,ArrowUpRight,Box,ArrowDown,Plus,Minus,X,Rotate3d,RotateCw,ZoomIn,ChevronLeft,ChevronRight,Send,ArrowUp,ArrowLeft,ArrowRight,Crosshair,Download,Maximize,Minimize}})
export const motion=()=>!document.documentElement.classList.contains('motion-off')
export const onScreen=(node,cb,margin='230px')=>{
 const obs=new IntersectionObserver(([e])=>cb(e.isIntersecting,obs),{rootMargin:margin})
 obs.observe(node)
 return ()=>obs.disconnect()
}
