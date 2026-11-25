import { MapPin, GraduationCap, Zap } from 'lucide-react'
import { asset } from '../data'
import { SectionLabel } from './ui'
export default function About() {
  return <section id="about" className="section-border"><div className="shell about-layout">
    <div><SectionLabel n="01">About me</SectionLabel><h2 className="section-title">Designing at the intersection of technology, creativity and <span className="ink-underline">real-world impact.</span></h2>
      <p className="body-copy">I’m Nithin, a designer and builder from ANITS. I bring design and engineering together to make websites, experiment with hardware and tell stories through visuals.</p>
      <div className="facts"><div><strong>20+</strong><span>Projects</span></div><div><strong>3+</strong><span>Years of design</span></div><div><strong>∞</strong><span>Ideas in progress</span></div></div></div>
    <div className="clipboard"><img className="board" src={asset('clipboard.webp')} alt="" loading="lazy"/><div className="board-sheet"><strong className="signature">Nithin Reddy</strong><small>Web Designer / Creative Developer</small>
      <div className="board-body"><div className="polaroid"><img src={asset('about-portrait.webp')} alt="Nithin Reddy" loading="lazy"/></div><ul><li><MapPin/>ANITS, India</li><li><GraduationCap/>B.Tech Mechanical<br/>2025 – 2029</li><li><Zap/>Design, web, products &amp; hardware</li></ul></div>
      <div className="hand-note">Design × Build × Create</div></div><div className="blue-tape"/></div>
    </div></section>
}
