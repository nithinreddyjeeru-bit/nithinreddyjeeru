import { useState } from 'react'
import { Mail, MessageCircle, Copy, Check } from 'lucide-react'
import { SITE, asset } from '../data'
export default function Contact() {
 const [status,setStatus]=useState('')
 async function copy(){try{await navigator.clipboard.writeText(SITE.email);setStatus('Email copied')}catch{setStatus(SITE.email)}}
 return <section id="contact" className="section-space"><div className="shell"><div className="contact-panel"><div><p className="intro">Have an idea?</p><h2>LET’S CREATE<br/><span className="ink-underline">SOMETHING</span><br/>TOGETHER.</h2><p className="body-copy">Tell me about your project or drop me a line.</p><div className="actions"><a className="btn btn-blue" href={`mailto:${SITE.email}`}><Mail size={16}/> Email me</a><a className="btn btn-line" href={`https://wa.me/91${SITE.phone}?text=${encodeURIComponent('Hi Nithin, I’d like to discuss a project with you.')}`} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Message on WhatsApp</a><button type="button" className="btn btn-line contact-copy" onClick={copy}>{status==='Email copied'?<Check size={15}/>:<Copy size={15}/>}<span aria-live="polite">{status || 'Copy email'}</span></button></div><p className="contact-email">{SITE.email}</p></div><div className="contact-art"><img src={asset('studio-computer.webp')} alt="A vintage desktop computer with a blue pixel smile" loading="lazy"/><span className="hand-note">Let’s build!</span></div></div></div></section>
}
