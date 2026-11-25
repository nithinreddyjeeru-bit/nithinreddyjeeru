import { Wordmark,links } from './Navbar'
export default function Footer() {
 return <footer className="section-border"><div className="shell footer-inner"><div><a href="#top" aria-label="Back to top"><Wordmark/></a><p>Web designer / Creative developer</p></div><nav aria-label="Footer">{links.map(l=><a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}</nav></div><div className="shell footer-bottom">© 2026 Nithin Reddy <span>Designed &amp; built by Nithin.</span></div></footer>
}
