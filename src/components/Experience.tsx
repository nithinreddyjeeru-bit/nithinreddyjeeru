import { timeline } from '../data'
import { SectionLabel } from './ui'
export default function Experience(){return <section id="experience" className="section-border section-space"><div className="shell experience-layout"><div><SectionLabel n="07">Experience &amp; achievements</SectionLabel><h2 className="section-title">Beyond<br/><span className="ink-underline">design.</span></h2></div><ol className="timeline">{timeline.map(t=><li key={t.t}><h3>{t.t}</h3><p>{t.d}</p></li>)}</ol></div></section>}
