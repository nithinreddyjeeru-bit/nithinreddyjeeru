import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { projects } from '../data'
import { ProjectArt } from './FeaturedProjects'
export default function ProjectPage({slug}:{slug:string}) {
  const i=projects.findIndex(p=>p.slug===slug), p=projects[i]
  useEffect(()=> { window.scrollTo({top:0,behavior:'instant'}); const previous=document.title; document.title=`${p?.title ?? 'Project'} — Nithin Reddy`;return ()=>{document.title=previous} },[p])
  if(!p) return <main className="shell detail"><h1>Project unavailable</h1><a className="btn btn-line" href="#work">Back to work</a></main>
  const next=projects[(i+1)%projects.length]
  return <main className="shell detail"><a className="back-link" href="#work"><ArrowLeft size={16}/> All projects</a><p className="project-type">{p.type}</p>
    <h1>{p.title}<span className="blue">.</span></h1><p className="body-copy">{p.summary}</p><a className="btn btn-blue" href={p.url} rel="noreferrer" target="_blank">Visit live website <ArrowUpRight size={16}/></a>
    <ProjectArt project={p}/><section className="project-overview"><h2>Project overview</h2><p>{p.overview}</p></section><a className="next-project" href={`#/project/${next.slug}`}><span>Next project<strong>{next.title}</strong></span><ArrowUpRight/></a></main>
}
