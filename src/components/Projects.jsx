import { useMemo, useState } from 'react'
import { Section, SectionHeader } from './Section'
import Reveal from './Reveal'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import { projects } from '../data/projects'
import { useLang } from '../i18n/LanguageContext'

export default function Projects() {
  const { t, lang } = useLang()
  const [filter, setFilter] = useState('all')
  const [openId, setOpenId] = useState(null)

  const stacks = useMemo(() => {
    const set = new Set()
    projects.forEach((p) => p.stack.forEach((s) => set.add(s)))
    return ['all', ...Array.from(set)]
  }, [])

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.stack.includes(filter))),
    [filter]
  )

  const active = projects.find((p) => p.id === openId) || null

  return (
    <Section id="projects" className="border-t border-ink-500/50">
      <SectionHeader
        label={t.projects.label}
        title={t.projects.title}
        lead={t.projects.lead}
        index={`10 ${lang === 'es' ? 'casos' : 'cases'}`}
      />

      <Reveal className="mb-10 flex flex-wrap gap-2">
        {stacks.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            aria-pressed={filter === s}
            className={`rounded-full border px-4 py-1.5 font-mono text-[11px] tracking-wide transition-all duration-300 ${
              filter === s
                ? 'border-volt bg-volt/10 text-volt'
                : 'border-ink-400 text-chalk-faint hover:border-ink-400 hover:text-chalk-dim'
            }`}
          >
            {s === 'all' ? t.projects.filterAll : s}
          </button>
        ))}
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 90}>
            <ProjectCard project={p} onOpen={setOpenId} />
          </Reveal>
        ))}
      </div>

      {active && <ProjectModal project={active} onClose={() => setOpenId(null)} />}
    </Section>
  )
}
