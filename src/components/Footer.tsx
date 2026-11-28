import { Wordmark } from './Navbar'
import { links } from '../data'
export default function Footer() {
 return <footer className="comic-footer"><div className="shell footer-inner"><div><a href="#top" aria-label="Back to top"><Wordmark/></a><p>Web designer / Creative developer</p></div><nav aria-label="Footer">{[...links, 'Process', 'Skills'].map(l=><a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}</nav></div><div className="shell footer-bottom">© 2026 Nithin Reddy <span>Designed &amp; built by Nithin.</span></div></footer>
}
