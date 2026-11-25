import { Box, Diamond, Layers3, PenTool, ArrowDown, ArrowUpRight } from 'lucide-react'
import { asset } from '../data'
const tags = [
  { title: 'Web Design', Icon: Diamond }, { title: 'Product Design', Icon: Box },
  { title: 'UI / UX', Icon: Layers3 }, { title: 'Branding', Icon: PenTool }
]
export default function Hero() {
  return <section id="top" className="hero"><div className="shell hero-layout">
    <div className="hero-copy"><p className="intro">Hello, I’m Nithin Reddy <i/></p>
      <h1>I DESIGN<br/>&amp; BUILD<br/><span className="ink-underline">DIGITAL</span><br/>EXPERIENCES.</h1>
      <p className="hero-desc">A web designer and creative developer turning ideas into thoughtful digital experiences.</p>
      <div className="actions"><a className="btn btn-blue" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="btn btn-line" href="#contact">Let’s talk</a></div>
    </div>
    <div className="hero-art"><div className="art-grid"/><span className="registration cross-one" aria-hidden="true"/><span className="registration cross-two" aria-hidden="true"/>
      <img className="orbit-img" src={asset('orbit-glass.webp')} alt="A cobalt glass cross suspended inside a polished chrome orbit" fetchPriority="high"/>
      {tags.map(({title, Icon},i)=><span key={title} className={`art-tag tag-${i}`}><Icon size={15} strokeWidth={1.9}/>{title}</span>)}
    </div>
    <a className="scroll-cue" href="#about">Scroll to explore <ArrowDown size={15}/></a>
  </div></section>
}
