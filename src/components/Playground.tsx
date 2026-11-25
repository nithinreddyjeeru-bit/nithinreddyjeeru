import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { SectionLabel } from './ui'
const Sculpture = lazy(()=>import('./Sculpture'))
const studies = [
  { name:'Orbital Cross', material:'Cobalt glass / polished chrome' },
  { name:'Silver Knot', material:'Polished silver' },
  { name:'Folded Loop', material:'Cobalt coated metal' }
]
export default function Playground(){
 const [active,setActive]=useState(0),[playing,setPlaying]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches),[reset,setReset]=useState(0),[ready,setReady]=useState(false)
 const section=useRef<HTMLElement>(null)
 useEffect(()=>{const ob=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setReady(true);ob.disconnect()}},{rootMargin:'400px'});if(section.current)ob.observe(section.current);return ()=>ob.disconnect()},[])
 return <section id="playground" ref={section} className="section-border section-space"><div className="shell"><SectionLabel n="04">Creative playground</SectionLabel>
 <h2 className="section-title">Form <span className="ink-underline">studies.</span></h2><div className="studio"><div className="studio-list"><p className="intro">Choose a sculpture</p>{studies.map((s,i)=><button type="button" key={s.name} aria-pressed={active===i} onClick={()=>setActive(i)}><span>{s.name}</span><small>{s.material}</small></button>)}</div>
 <div className="stage"><div className="stage-object">{ready&&<Suspense fallback={<span>Loading sculpture…</span>}><Sculpture study={active} playing={playing} reset={reset}/></Suspense>}</div><div className="stage-tools"><span>Drag or use arrow keys to rotate</span><div><button aria-label={playing?'Pause rotation':'Play rotation'} onClick={()=>setPlaying(!playing)}>{playing?<Pause size={16}/>:<Play size={16}/>}</button><button aria-label="Reset view" onClick={()=>setReset(n=>n+1)}><RotateCcw size={16}/></button></div></div></div></div></div></section>
}
