import { Box, Sparkles, PenTool } from 'lucide-react'
import { skills } from '../data'
import { Reveal, SectionLabel } from './ui'

const icons = { pen: PenTool, sparkles: Sparkles, box: Box }

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="wrap">
        <Reveal><SectionLabel n="06">SKILLS &amp; TOOLKIT</SectionLabel></Reveal>
        <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal delay={0.08}><h2 className="display text-[clamp(36px,5.5vw,64px)]">My Design &amp; <br />Build Stack.</h2></Reveal>
          <Reveal delay={0.12}><p className="max-w-[300px] text-sm leading-relaxed text-ink/70">The tools and skills I use to design, build and bring ideas to life.</p></Reveal>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {skills.map((s, i) => {
            const Icon = icons[s.icon as keyof typeof icons]
            return (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue hover:shadow-[0_18px_30px_-18px_rgba(36,91,255,.5)]">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-tint text-blue"><Icon size={20} /></span>
                    <h3 className="font-display text-xl font-bold">{s.title}</h3>
                  </div>
                  <ul className="mt-6 space-y-3.5">
                    {s.items.map(([name, mono]) => (
                      <li key={name} className="flex items-center gap-3 text-sm">
                        <span className="grid h-7 w-7 place-items-center rounded-md bg-tint font-display text-[11px] font-bold text-blue" aria-hidden>{mono}</span>{name}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
