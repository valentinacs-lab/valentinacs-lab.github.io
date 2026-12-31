import { Section, SectionHeader } from './Section'
import Reveal from './Reveal'
import { skillGroups } from '../data/skills'
import { useLang } from '../i18n/LanguageContext'

export default function Skills() {
  const { t, lang } = useLang()

  return (
    <Section id="skills" className="border-t border-ink-500/50">
      <SectionHeader label={t.skills.label} title={t.skills.title} lead={t.skills.lead} />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.id} delay={(i % 3) * 80}>
            <div className="group flex h-full flex-col rounded-xl border border-ink-500/80 bg-ink-700/40 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-volt/40 hover:bg-ink-700/70">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] text-volt">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-base font-medium text-chalk">{g[lang].title}</h3>
              </div>

              <ul className="mt-5 flex flex-1 flex-wrap content-start gap-1.5">
                {g.items.map((item) => (
                  <li
                    key={item.name}
                    className={`rounded-md border px-2.5 py-1.5 text-[12px] transition-colors duration-300 ${
                      item.level === 'core'
                        ? 'border-volt/30 bg-volt/[0.07] text-chalk-dim'
                        : 'border-ink-400 text-chalk-faint'
                    }`}
                  >
                    {item.name}
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-ink-500/70 pt-4 text-[11px] leading-relaxed text-chalk-faint">
                {g[lang].note}
              </p>
            </div>
          </Reveal>
        ))}

        <Reveal delay={160}>
          <div className="flex h-full flex-col justify-center rounded-xl border border-dashed border-ink-400 p-6">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-label text-chalk-faint">
              <span className="h-1.5 w-1.5 rounded-full bg-volt" aria-hidden="true" />
              {t.skills.core} · {t.skills.support}
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-chalk-mute">
              {lang === 'es'
                ? 'Los recuadros con borde azul son herramientas de uso principal; los de borde gris, de apoyo. Cada grupo indica en qué proyecto o cargo está la evidencia.'
                : 'Blue-bordered chips are core tools; grey-bordered ones are supporting. Each group states where the evidence sits — a project or a role.'}
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
