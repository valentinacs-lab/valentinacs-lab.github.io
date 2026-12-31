import { Section, SectionHeader } from './Section'
import Reveal from './Reveal'
import { experience } from '../data/experience'
import { projects } from '../data/projects'
import { useLang } from '../i18n/LanguageContext'

function RelatedLink({ id }) {
  const { t, lang } = useLang()
  const p = projects.find((x) => x.id === id)
  if (!p) return null
  return (
    <a
      href={p.repo}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 inline-flex items-center gap-2 rounded-md border border-ink-400 px-3 py-1.5 text-[11px] text-chalk-faint transition-all duration-300 hover:border-volt/50 hover:text-chalk"
    >
      <span className="font-mono text-volt">{p.number}</span>
      {t.experience.related}: {p[lang].title}
    </a>
  )
}

function Role({ role, nested = false }) {
  const { t, lang } = useLang()
  const c = role[lang]
  return (
    <div className={nested ? 'border-l border-ink-500 pl-5' : ''}>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-base font-medium text-chalk">{c.role}</h3>
        {role.mode && (
          <span className="font-mono text-[10px] uppercase tracking-wider text-chalk-faint">
            {role.mode[lang]}
          </span>
        )}
      </div>
      {c.org && <p className="mt-1 text-sm text-volt">{c.org}</p>}
      <p className="mt-1 font-mono text-[11px] text-chalk-faint">
        {role.period[lang]}
        {role.location ? ` · ${role.location[lang]}` : ''}
      </p>
      {c.summary && <p className="mt-3 text-sm leading-relaxed text-chalk-dim">{c.summary}</p>}
      <ul className="mt-3 space-y-2">
        {c.bullets.map((b, i) => (
          <li key={i} className="flex gap-3 text-[13px] leading-relaxed text-chalk-mute">
            <span className="mt-[0.45rem] h-1 w-1 flex-none rounded-full bg-ink-400" aria-hidden="true" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
      {role.relatedProject && <RelatedLink id={role.relatedProject} />}
    </div>
  )
}

export default function Experience() {
  const { t, lang } = useLang()

  return (
    <Section id="experience" className="border-t border-ink-500/50">
      <SectionHeader label={t.experience.label} title={t.experience.title} lead={t.experience.lead} />

      <ol className="relative space-y-10 border-l border-ink-500 pl-6 sm:pl-10">
        {experience.map((item, i) => (
          <Reveal as="li" key={item.id} delay={i * 80} className="relative">
            <span
              className={`absolute -left-[1.68rem] top-2 h-2.5 w-2.5 rounded-full border-2 sm:-left-[2.93rem] ${
                item.current ? 'border-mint bg-ink-900' : 'border-ink-400 bg-ink-900'
              }`}
              aria-hidden="true"
            />
            {item.current && (
              <span className="mb-2 inline-block rounded-full border border-mint/40 bg-mint/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-mint">
                {t.experience.current}
              </span>
            )}

            {item.group ? (
              <div className="rounded-xl border border-ink-500/80 bg-ink-700/40 p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink-500 pb-4">
                  <h3 className="text-lg font-medium text-chalk">{item[lang].org}</h3>
                  <span className="font-mono text-[11px] text-chalk-faint">{item.period[lang]}</span>
                </div>
                <div className="mt-6 space-y-8">
                  {item.roles.map((r) => (
                    <Role key={r.id} role={r} nested />
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-ink-500/80 bg-ink-700/40 p-6 transition-colors duration-500 hover:border-volt/30">
                <Role role={item} />
              </div>
            )}
          </Reveal>
        ))}

        <Reveal as="li" delay={360} className="relative">
          <span className="absolute -left-[1.68rem] top-2 h-2.5 w-2.5 rounded-full border-2 border-ink-400 bg-ink-900 sm:-left-[2.93rem]" aria-hidden="true" />
          <div className="rounded-xl border border-dashed border-ink-400 p-6">
            <p className="font-mono text-[11px] uppercase tracking-label text-chalk-faint">
              {t.experience.education}
            </p>
            <h3 className="mt-3 text-base font-medium text-chalk">{t.experience.educationTitle}</h3>
            <p className="mt-1 font-mono text-[11px] text-chalk-faint">{t.experience.educationDetail}</p>
          </div>
        </Reveal>
      </ol>
    </Section>
  )
}
