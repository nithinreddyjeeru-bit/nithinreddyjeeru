import { projects, asset } from '../data'
import { SectionLabel } from './ui'
export default function CaseStudy() {
  const p=projects[1]
  return <section id="case-study" className="section-border section-space"><div className="shell spotlight"><div><SectionLabel n="03">Project spotlight</SectionLabel>
    <h2 className="section-title">From paper<br/>to <span className="ink-underline">pixel.</span></h2><p className="body-copy">A closer look at Bhima Print Solutions, a digital catalogue for custom prints and personalised gifts.</p><a className="btn btn-blue" href={`#/project/${p.slug}`}>Explore the project</a></div>
    <div className="laptop-stage"><div className="laptop-screen"><div className="laptop-top"><i/><i/><i/><span>bhimaprintsolutions.in</span></div><img src={asset(p.cover)} alt="Bhima Print Solutions branded print samples" loading="lazy"/></div><div className="laptop-deck"/></div>
  </div></section>
}
