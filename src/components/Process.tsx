import { process } from '../data'
import { Reveal, SectionLabel, Squiggle } from './ui'

const rot = [-2.5, 1.5, -1, 2, -2, 1.2]

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden border-t border-line bg-soft py-24 md:py-32">
      <div className="grid-flat opacity-60" />
      <div className="wrap relative">
        <Reveal><SectionLabel n="05">MY PROCESS</SectionLabel></Reveal>
        <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal delay={0.08}><h2 className="display text-[clamp(38px,6vw,68px)]">From Idea to <br /><span className="hl">Impact.</span></h2></Reveal>
          <Reveal delay={0.12}><p className="max-w-[300px] text-sm leading-relaxed text-ink/70">A simple, iterative process I follow to turn ideas into meaningful digital products.</p></Reveal>
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 md:grid-cols-3 md:px-6">
          <Squiggle className="absolute -left-2 top-4 hidden -rotate-12 md:block" />
          {process.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.07} y={40}>
              <article className="note mx-auto min-h-[170px] max-w-[300px]" style={{ transform: `rotate(${rot[i]}deg)` }}>
                <div className="tape left-1/2 -top-3 -translate-x-1/2" style={{ transform: `translateX(-50%) rotate(${-rot[i] * 3}deg)` }} />
                <span className="font-display text-2xl font-bold">{s.n}</span>
                <h3 className="font-display mt-2 text-xl font-bold">{s.t}</h3>
                <p className="font-hand mt-1 text-[22px] leading-[1.1] text-ink/80">{s.d}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
