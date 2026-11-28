import { Box, CodeXml, Laptop, Tag } from 'lucide-react'
import { asset } from '../data'
import './Hero.css'

// Each glyph is drawn on a 100 × 100 grid. The loose edges give the name its inked silhouette.
const glyphs = {
  N: 'M3 2 Q18 0 37 3 L68 52 66 3 Q81 1 97 2 L99 98 65 99 34 48 36 98 2 98 Z',
  I: 'M7 3 Q48 0 92 2 L96 98 Q54 96 5 99 Z',
  T: 'M1 4 Q46 1 99 2 L97 31 69 32 67 99 30 97 31 32 2 33 Z',
  H: 'M3 2 37 1 36 39 64 38 65 1 98 2 99 99 64 97 64 65 35 65 34 98 1 99 Z',
  R: 'M3 4 Q23 0 50 1 C82 0 99 11 98 33 Q98 55 76 62 L100 93 76 101 45 69 42 98 2 99 Z M42 23 42 45 Q61 46 61 34 Q61 23 42 23 Z',
  E: 'M3 6 Q45 3 96 1 L97 24 41 28 42 40 81 37 81 60 42 62 43 75 99 72 99 96 4 100 Z',
  D: 'M2 2 Q33 0 50 4 C91 10 99 32 99 52 Q100 99 48 99 L3 98 Z M41 28 42 74 Q61 73 61 51 Q60 34 41 28 Z',
  Y: 'M1 5 33 1 50 38 72 0 100 4 68 63 68 99 31 99 33 64 Z',
}

type Glyph = keyof typeof glyphs
type Letter = [glyph: Glyph, x: number, y: number, width: number, height: number, tilt: number]

const firstName: Letter[] = [
  ['N', 3, 1, 207, 270, 3], ['I', 219, 13, 80, 252, -1],
  ['T', 294, 4, 172, 253, -2], ['H', 460, 9, 185, 259, 2],
  ['I', 644, 10, 87, 256, -2], ['N', 724, 10, 180, 271, -5],
]
const lastName: Letter[] = [
  ['R', 8, 12, 197, 306, -5], ['E', 203, 7, 158, 308, -3],
  ['D', 365, 10, 183, 308, 0], ['D', 540, 7, 182, 312, -3],
  ['Y', 690, 0, 213, 322, 4],
]

function Lettering({ surname = false }: { surname?: boolean }) {
  const id = surname ? 'surname' : 'given-name'
  const letters = surname ? lastName : firstName
  return (
    <svg aria-hidden="true" className={`comic-word ${id}`} viewBox={surname ? '-14 -12 948 365' : '-12 -17 950 320'} preserveAspectRatio="none">
      <defs>
        <pattern id={`print-${id}`} width="13" height="11" patternUnits="userSpaceOnUse" patternTransform="scale(.41 .35) rotate(13)">
          <rect width="13" height="11" fill="currentColor" />
          <g fill="#fff">
            <circle cx="1.4" cy="2.1" r=".52" opacity=".72" />
            <circle cx="6" cy="6.8" r=".36" opacity=".82" />
            <circle cx="10" cy="1.8" r=".65" opacity=".42" />
            <path d="m3 9 .7-.6 .5.4-.8.8z" opacity=".58" />
          </g>
        </pattern>
        <g id={`letters-${id}`}>
          {letters.map(([glyph,x,y,w,h,angle],i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${angle} ${w/2} ${h/2}) scale(${w/100} ${h/100})`}>
              <path d={glyphs[glyph]} fillRule="evenodd" strokeLinejoin="round" />
            </g>
          ))}
        </g>
      </defs>
      <use href={`#letters-${id}`} stroke="white" strokeWidth={surname ? 7 : 4} fill={`url(#print-${id})`} paintOrder="stroke fill" />
    </svg>
  )
}

function Doodles() {
  return (
    <svg className="comic-doodles" viewBox="0 0 1600 900" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <pattern id="comic-dots" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
          <circle cx="4" cy="4" r="1.65" fill="#1752fc" />
        </pattern>
        <radialGradient id="dot-fade"><stop offset=".12" stopColor="white" /><stop offset="1" stopColor="black" /></radialGradient>
        <mask id="dot-edges"><ellipse cx="190" cy="358" rx="103" ry="101" fill="url(#dot-fade)" /><ellipse cx="1430" cy="459" rx="96" ry="94" fill="url(#dot-fade)" /></mask>
      </defs>
      <g fill="#ffe72b"><path d="m250 146 186 99-65 118-142-92z M141 481l154 37-16 107-100 25z M1290 326l174 38-97 96-116-45z M1289 605l155-48-18 146-150 9z" /></g>
      <rect width="1600" height="900" fill="url(#comic-dots)" mask="url(#dot-edges)" />
      <g stroke="#101010" strokeLinecap="round" strokeLinejoin="round">
        <path d="m549 193-43-31 40 6-8-43 37 28 24-52 19 64-57 34" stroke="#ffe630" strokeWidth="19" />
        <path d="m549 193-43-31 40 6-8-43 37 28 24-52 19 64-57 34" strokeWidth="6" />
        <circle cx="524" cy="108" r="9" fill="#ffe630" stroke="none" />
        <path d="m802 149-20-37m47 34-4-63m32 65 22-61m-2 69 43-44" stroke="#1545ff" strokeWidth="7" />
        <path d="M1002 190q66-104 134-61c28 21-14 60-27 39s24-35 69-43" strokeDasharray="14 12" strokeWidth="4" />
        <path d="m1182 77 116-25-52 75-25-23-16 20 1-31z" fill="#fff" strokeWidth="4.6" />
        <path d="m1206 93 92-41-81 49-12 23" strokeWidth="3.8" />
        <path d="M1313 153q-4 32-36 38 31 4 35 37 5-31 34-39-28-4-33-36z M108 599q-3 20-22 25 18 2 22 24 5-18 23-25-19-4-23-24z" fill="#ffe32e" strokeWidth="4" />
        <path d="m270 381-28-10m40-9-24-22m43 14-11-27" strokeWidth="8" />
        <path d="M873 805q12-15 28-3 8-32 44-18 4-51 48-27 22-51 59-21 26-35 55-8 33-56 81-27 44-24 57 13 8 19-4 33 42-9 56 22" fill="#fff" strokeWidth="5" />
        <path d="M874 805q118-6 299-6m116-32 20-29-9 27 32-39-13 37 38-21-21 25 57 1m-1320 26 32 1-12-13 29 15-7-36 26 36-6-47 21 45" strokeWidth="4.3" />
      </g>
    </svg>
  )
}

const badges = [
  { style: 'web', Icon: Laptop, words: ['Web', 'design'] },
  { style: 'product', Icon: Box, words: ['Product', 'design'] },
  { style: 'interface', Icon: CodeXml, words: ['UI / UX'] },
  { style: 'branding', Icon: Tag, words: ['Branding'] },
]

export default function Hero() {
  return (
    <section id="top" className="comic-hero" aria-labelledby="comic-name">
      <div className="comic-paper">
        <h1 id="comic-name" className="sr-only">Nithin Reddy</h1>
        <Doodles />
        <Lettering />
        <Lettering surname />
        <svg className="comic-laptop" viewBox="0 0 220 136" role="img" aria-label="Open laptop with a blue code symbol">
          <defs>
            <pattern id="laptop-grain" width="5" height="5" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="2" r=".55" fill="#a5a7ad" />
            </pattern>
          </defs>
          <ellipse cx="104" cy="128" rx="98" ry="3" fill="#151515" />
          <g stroke="#111" strokeWidth="3.5" strokeLinejoin="round">
            <path d="m6 117 46-13 149 6-30 15-147 1q-13 0-18-9Z" fill="#dcdddf" />
            <path d="m18 117 38-8 85 3-24 8Z" fill="#a4a7ab" strokeWidth="1.5" />
            <path d="m54 117 28-102q1-5 7-5l118-5q7 0 5 7l-29 103q-1 5-8 6l-117 3q-7 0-4-7Z" fill="#f9f9f7" />
            <path d="m60 118 27-101 119-6-28 104Z" fill="url(#laptop-grain)" stroke="#c6c6c4" strokeWidth="1" />
          </g>
          <path d="m125 56-11 9 9 8m18-24-11 31m18-25 9 8-12 10" fill="none" stroke="#143bfa" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <img className="comic-character" src={asset('nithin-comic-transparent.png')} alt="Illustrated Nithin wearing headphones and sitting beside his backpack" fetchPriority="high" />
        <ul className="comic-skills" aria-label="Design disciplines">
          {badges.map(({style,Icon,words}) => (
            <li className={`comic-badge badge-${style}`} key={style}>
              <Icon aria-hidden="true" strokeWidth={2.35} />
              <span>{words.map(word => <span key={word}>{word}</span>)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="hero-caption">
        <p>Web designer <span aria-hidden="true">/</span> Creative developer</p>
        <nav aria-label="Explore the portfolio">
          <a href="#work" className="hero-work-link">See my projects</a>
          <a href="#about" className="hero-about-link">Meet Nithin</a>
        </nav>
      </div>
    </section>
  )
}
