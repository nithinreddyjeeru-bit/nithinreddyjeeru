import Flow, { FlowRibbon } from './components/Flow'
import './components/Remaining.css'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import FeaturedProjects from './components/FeaturedProjects'
import CaseStudy from './components/CaseStudy'
import Playground from './components/Playground'
import Process from './components/Process'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectPage from './components/ProjectPage'

const projectSlug = (h: string) => (h.startsWith('#/project/') ? h.slice('#/project/'.length) : null)

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  const slug = projectSlug(hash)

  // after returning from a project page, jump to the requested anchor
  useEffect(() => {
    if (slug || !hash || hash.startsWith('#/')) return
    requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView())
  }, [slug, hash])

  return (
    <>
      <Navbar motionControl={<Flow route={hash} />} />
      {slug ? (
        <ProjectPage slug={slug} />
      ) : (
        <main>
          <Hero />
          <About />
          <FeaturedProjects />
          <CaseStudy />
          <FlowRibbon />
          <Playground />
          <Process />
          <Skills />
          <Contact />
        </main>
      )}
      <Footer />
    </>
  )
}
