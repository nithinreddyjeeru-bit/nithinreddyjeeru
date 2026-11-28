import { Box, CodeXml, GraduationCap, Landmark, Laptop, MapPin, Tag, UserRound } from 'lucide-react'
import { asset } from '../data'
import './About.css'

const disciplines = [
  { Icon: Laptop, title: 'Web design' },
  { Icon: Box, title: 'Product design' },
  { Icon: CodeXml, title: 'UI / UX' },
  { Icon: Tag, title: 'Branding' },
]

export default function About() {
  return (
    <section id="about" className="comic-about" aria-labelledby="about-title">
      <div className="about-paper">
        <div className="about-art-column">
          <p className="about-sticker">01 — ABOUT ME</p>
          <h2 id="about-title">MORE<br/>ABOUT<br/><span>ME</span></h2>
          <svg className="about-sparks" viewBox="0 0 80 70" aria-hidden="true"><path d="m12 39 8-30m8 39L57 12M38 58l30-10" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round"/></svg>
          <div className="about-yellow-paper" aria-hidden="true"/>
          <img className="about-desk-character" src={asset('about-character.png')} alt="Illustration of Nithin thinking at his desk with a laptop, books and coffee" loading="lazy"/>
        </div>
        <div className="about-story">
          <p className="about-lead">I’m Nithin, a designer and builder passionate about creating meaningful <mark>digital experiences.</mark></p>
          <p className="about-description">I enjoy blending design thinking with technology to solve real problems, build products and tell compelling visual stories.</p>
          <ul className="about-disciplines" aria-label="Design disciplines">
            {disciplines.map(({Icon,title}) => <li key={title}><Icon aria-hidden="true"/><span>{title}</span></li>)}
          </ul>
        </div>
        <div className="about-notes">
          <div className="about-profile-note">
            <div className="note-holes" aria-hidden="true">{Array.from({length:6},(_,i)=><i key={i}/>)}</div>
            <span className="about-note-tape" aria-hidden="true"/>
            <p className="about-note-name"><UserRound aria-hidden="true"/><span>Nithin Reddy</span></p>
            <ul>
              <li><GraduationCap aria-hidden="true"/><span>B.Tech Mechanical Engineering<br/>(2025 – 2029)</span></li>
              <li><Landmark aria-hidden="true"/><span>ANITS, India</span></li>
              <li><MapPin aria-hidden="true"/><span>Vizag, India</span></li>
            </ul>
          </div>
          <div className="about-yellow-note"><i aria-hidden="true"/><p>Design ×<br/>Build ×<br/><span>Create</span></p></div>
        </div>
      </div>
    </section>
  )
}
