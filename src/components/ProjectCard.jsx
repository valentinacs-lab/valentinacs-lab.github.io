import { useLang } from '../i18n/LanguageContext'

export default function ProjectCard({ project, onOpen }) {
  const { t, lang } = useLang()
  const c = project[lang]

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-ink-500/80 bg-ink-700/40 transition-all duration-500 hover:-translate-y-1.5 hover:border-volt/50 hover:bg-ink-700/70 hover:shadow-[0_24px_60px_-28px_rgba(74,144,255,.7)]">
      <button
        type="button"
        onClick={() => onOpen(project.id)}
        className="relative block aspect-[16/9] w-full overflow-hidden border-b border-ink-500/70 bg-ink-800 text-left"
        aria-label={`${t.projects.viewCase}: ${c.title}`}
      >
        <img
          src={project.image}
          alt={`${c.title} — ${t.projects.dashboard}`}
          loading="lazy"
          decoding="async"
          width="1920"
          height="1080"
          className="h-full w-full object-cover object-top opacity-75 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-ink-800 via-ink-800/15 to-transparent" aria-hidden="true" />
        <span className="absolute bottom-3 left-4 rounded-md border border-ink-400/80 bg-ink-900/85 px-2 py-1 font-mono text-[10px] tracking-wider text-chalk-mute backdrop-blur-sm">
          {t.projects.syntheticBadge}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-volt">{project.number}</span>
          <span className="h-px flex-1 bg-ink-500" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-chalk-faint">{c.sector}</span>
        </div>

        <h3 className="mt-4 text-lg font-medium leading-snug text-chalk">{c.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-chalk-mute">{c.tagline}</p>

        <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-ink-500/70 bg-ink-500/60">
          {project.metrics.map((m) => (
            <div key={m.value + m[lang]} className="bg-ink-800/90 px-3 py-3">
              <dt className="sr-only">{m[lang]}</dt>
              <dd>
                <span className="block font-mono text-base font-medium leading-tight text-chalk">{m.value}</span>
                <span className="mt-1 block text-[10px] leading-tight text-chalk-faint">{m[lang]}</span>
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <li key={s} className="rounded border border-ink-400/70 px-2 py-1 font-mono text-[10px] text-chalk-faint">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-4 border-t border-ink-500/70 pt-5">
          <button
            type="button"
            onClick={() => onOpen(project.id)}
            className="group/btn inline-flex items-center gap-2 text-[13px] font-medium text-volt transition-colors hover:text-volt-soft"
          >
            {t.projects.viewCase}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"
              className="transition-transform duration-300 group-hover/btn:translate-x-1">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 text-[13px] text-chalk-faint transition-colors hover:text-chalk"
            aria-label={`${t.projects.viewRepo}: ${c.title}`}
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </article>
  )
}
