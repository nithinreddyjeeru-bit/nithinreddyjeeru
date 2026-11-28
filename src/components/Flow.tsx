import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
export default function Flow({ route }: { route: string }) {
 const reduced=useReducedMotion(),[paused,setPaused]=useState(false)
 const {scrollYProgress}=useScroll(),progress=useSpring(scrollYProgress,{stiffness:150,damping:30})
 useEffect(()=>{
  document.documentElement.dataset.motion=paused||reduced?'off':'on'
  if(paused||reduced)return
  const running=new Set<Animation>()
  const reveal=(el:Element,frames:Keyframe[],delay=0)=>{
   const a=el.animate(frames,{duration:850,delay,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})
   running.add(a);a.onfinish=()=>running.delete(a)
  }
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(!e.isIntersecting)return
   const el=e.target
   if(el.matches('.comic-paper')){
    el.querySelectorAll('.given-name,.surname').forEach((item,i)=>reveal(item,[{clipPath:'inset(0 100% 0 0)',translate:'-60px 0'},{clipPath:'inset(0 0% 0 0)',translate:'0 0'}],i*180))
    el.querySelectorAll('.comic-character,.comic-laptop,.comic-badge').forEach((item,i)=>reveal(item,[{opacity:0,scale:'.65',rotate:'-12deg'},{opacity:1,scale:'1',rotate:'0deg'}],250+i*100))
   }else if(el.matches('.featured-grid,#process .grid,#skills .grid')){
    Array.from(el.children).forEach((item,i)=>reveal(item,[{opacity:0,clipPath:'inset(0 0 100% 0)',translate:'0 55px'},{opacity:1,clipPath:'inset(0 0 0% 0)',translate:'0 0'}],i*110))
   }else if(el.matches('h2')){
    reveal(el,[{clipPath:'inset(0 0 100% 0)',translate:'0 30px'},{clipPath:'inset(0 0 0% 0)',translate:'0 0'}])
   }else{
    reveal(el,[{opacity:0,translate:'0 45px',scale:'.96'},{opacity:1,translate:'0 0',scale:'1'}])
   }
   observer.unobserve(el)
  }),{threshold:.12})
  document.querySelectorAll('.comic-paper,main section h2,.about-story,.about-notes,.featured-grid,.case-panel,.studio,#process .grid,#skills .grid,.contact-panel').forEach(el=>observer.observe(el))
  // The graphic divider is scrubbed by scrolling, rather than playing a loop.
  const ribbon=document.querySelector<HTMLElement>('.flow-ribbon>div')
  let frame=0
  const update=()=>{
   frame=0
   if(!ribbon)return
   const bounds=ribbon.parentElement!.getBoundingClientRect()
   const amount=Math.max(0,Math.min(1,(innerHeight-bounds.top)/(innerHeight+bounds.height)))
   ribbon.style.transform=`translateX(${-amount*25}%)`
  }
  const scroll=()=>{if(!frame)frame=requestAnimationFrame(update)}
  window.addEventListener('scroll',scroll,{passive:true});update()
  return()=>{observer.disconnect();running.forEach(a=>a.cancel());window.removeEventListener('scroll',scroll);cancelAnimationFrame(frame);if(ribbon)ribbon.style.transform=''}
 },[paused,reduced,route])
 return <><motion.div className="reading-progress" style={{scaleX:reduced?scrollYProgress:progress}} aria-hidden="true"/><button className="motion-switch" onClick={()=>setPaused(p=>!p)} aria-pressed={paused||!!reduced} disabled={!!reduced}>{paused||reduced?<Play size={15}/>:<Pause size={15}/>}<span>{paused||reduced?'Motion off':'Pause motion'}</span></button></>
}
export function FlowRibbon(){return <div className="flow-ribbon" aria-label="Design. Build. Experiment. Repeat."><div aria-hidden="true">{[0,1,2,3].map(n=><span key={n}>DESIGN <b>✳</b> BUILD <b>✳</b> EXPERIMENT <b>✳</b> REPEAT <b>✳</b> </span>)}</div></div>}
