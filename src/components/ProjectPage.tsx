import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '../data'
import { ProjectArt } from './FeaturedProjects'
import './ProjectPage.css'
export default function ProjectPage({slug}:{slug:string}) {
  const i=projects.findIndex(p=>p.slug===slug), p=projects[i]
  useEffect(()=> { window.scrollTo({top:0,behavior:'instant'}); const previous=document.title; document.title=`${p?.title ?? 'Project'} — Nithin Reddy`;return ()=>{document.title=previous} },[p])
  if(!p) return <main className="shell detail"><h1>Project unavailable</h1><a className="btn btn-line" href="#work">Back to work</a></main>
  const next=projects[(i+1)%projects.length]
  return <main className="shell detail project-detail">
    <a className="back-link" href="#work"><ArrowLeft size={16} aria-hidden="true"/> All projects</a>
    <header className="detail-intro">
      <p className="project-type">{p.type}<span aria-hidden="true"> / </span>Selected work {String(i + 1).padStart(2, '0')}</p>
      <h1>{p.title}<span className="blue">.</span></h1>
      <div className="detail-summary"><p className="body-copy">{p.summary}</p><a className="btn btn-blue" href={p.url} rel="noreferrer" target="_blank">Visit live website <ArrowUpRight size={16} aria-hidden="true"/></a></div>
    </header>
    <figure className="detail-art"><ProjectArt project={p}/><figcaption><span>{p.title}</span><span>Website design & development</span></figcaption></figure>
    <section className="project-overview"><div><p className="detail-label">THE PROJECT</p><h2>Project overview</h2></div><p>{p.overview}</p></section>
    <nav className="detail-navigation" aria-label="Project navigation"><a href="#work"><ArrowLeft size={18} aria-hidden="true"/><span>All projects</span></a><a className="detail-next" href={`#/project/${next.slug}`}><span>Next project<strong>{next.title}</strong></span><ArrowRight size={18} aria-hidden="true"/></a></nav>
  </main>
}
