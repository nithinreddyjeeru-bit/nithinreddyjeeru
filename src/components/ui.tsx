import { type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
export function Reveal({ children, delay=0,y=16,className='' }:{children:ReactNode;delay?:number;y?:number;className?:string}){
 const reduce=useReducedMotion()
 return <motion.div className={className} initial={reduce?false:{y}} whileInView={{y:0}} viewport={{once:true}} transition={{duration:.45,delay}}>{children}</motion.div>
}
export function SectionLabel({n,children}:{n:string;children:ReactNode}){
 return <div className="section-label"><span>{n}</span><i/>{children}</div>
}
export function Squiggle({className=''}:{className?:string}){
 return <svg className={className} width="60" height="56" viewBox="0 0 60 56" fill="none" aria-hidden><path d="M22 4C3 26 15 39 40 48m-14-1 16 2-5-13" stroke="#154bff" strokeWidth="2"/></svg>
}
