import { Section, SectionHeader } from './Section'
import Reveal from './Reveal'
import { useLang } from '../i18n/LanguageContext'

export default function About() {
  const { t } = useLang()
  const a = t.about

  return (
    <Section id="about" className="border-t border-ink-500/50">
      <SectionHeader label={a.label} title={a.title} />

      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="font-display text-[clamp(1.15rem,2.4vw,1.6rem)] leading-[1.5] text-chalk">
              {a.lead}
            </p>
          </Reveal>
          {a.body.map((para, i) => (
            <Reveal key={i} delay={100 + i * 90}>
              <p className="mt-6 text-base leading-relaxed text-chalk-mute">{para}</p>
            </Reveal>
          ))}

          <Reveal delay={320}>
            <div className="mt-10 rounded-xl border border-amber/25 bg-amber/[0.06] p-5">
              <p className="font-mono text-[11px] uppercase tracking-label text-amber">
                {a.noteTitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-chalk-dim">{a.note}</p>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <ul className="space-y-px overflow-hidden rounded-xl border border-ink-500/80 bg-ink-500/50">
            {a.pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 70} className="group bg-ink-800 p-5 transition-colors duration-300 hover:bg-ink-700">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-volt">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-sm font-medium text-chalk">{p.title}</h3>
                </div>
                <p className="mt-2 pl-8 text-[13px] leading-relaxed text-chalk-faint transition-colors duration-300 group-hover:text-chalk-mute">
                  {p.text}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
