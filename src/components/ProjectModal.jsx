import { useEffect, useRef } from 'react'
import { useLang } from '../i18n/LanguageContext'

function Block({ title, children, accent = 'volt' }) {
  const bar = accent === 'mint' ? 'bg-mint' : accent === 'amber' ? 'bg-amber' : 'bg-volt'
  return (
    <section className="mt-8 first:mt-0">
      <h4 className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-label text-chalk-mute">
        <span className={`h-3 w-0.5 ${bar}`} aria-hidden="true" />
        {title}
      </h4>
      <div className="mt-3">{children}</div>
    </section>
  )
}

export default function ProjectModal({ project, onClose }) {
  const { t, lang } = useLang()
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  if (!project) return null
  const c = project[lang]

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto overscroll-contain p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
    >
      <div
        className="fixed inset-0 animate-fade-in bg-ink-900/92 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        className="relative my-0 w-full max-w-4xl animate-fade-up overflow-hidden border border-ink-500 bg-ink-800 shadow-2xl sm:my-4 sm:rounded-2xl"
      >
        <header className="sticky top-0 z-10 flex items-center gap-4 border-b border-ink-500 bg-ink-800/95 px-5 py-4 backdrop-blur-xl sm:px-8">
          <span className="font-mono text-[11px] text-volt">
            {project.number}
            <span className="text-chalk-faint"> / {t.projects.ofTen}</span>
          </span>
          <span className="hidden truncate text-sm text-chalk-mute sm:block">{c.sector}</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="ml-auto inline-flex items-center gap-2 rounded-md border border-ink-400 px-3 py-1.5 text-xs text-chalk-mute transition-colors hover:border-volt/60 hover:text-chalk"
          >
            {t.projects.closeCase}
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="px-5 pb-10 pt-7 sm:px-8">
          <h3 id="case-title" className="font-display text-[clamp(1.8rem,4.5vw,2.8rem)] leading-tight text-chalk">
            {c.title}
          </h3>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-chalk-dim">{c.tagline}</p>

          <figure className="mt-8 overflow-hidden rounded-xl border border-ink-500 bg-ink-900">
            <img
              src={project.image}
              alt={`${c.title} — ${t.projects.dashboard}`}
              loading="lazy"
              decoding="async"
              width="1920"
              height="1080"
              className="w-full"
            />
            <figcaption className="border-t border-ink-500 px-4 py-2.5 font-mono text-[10px] text-chalk-faint">
              {t.projects.dashboard} · {t.projects.syntheticBadge}
            </figcaption>
          </figure>

          <dl className="mt-6 grid gap-px overflow-hidden rounded-xl border border-ink-500 bg-ink-500 sm:grid-cols-2">
            {project.metrics.map((m) => (
              <div key={m.value + m[lang]} className="bg-ink-700 px-5 py-4">
                <dt className="text-[11px] text-chalk-faint">{m[lang]}</dt>
                <dd className="mt-1 font-mono text-xl font-medium text-volt">{m.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 grid gap-x-12 lg:grid-cols-2">
            <div>
              <Block title={t.projects.problem}>
                <p className="text-sm leading-relaxed text-chalk-dim">{c.problem}</p>
              </Block>
              <Block title={t.projects.objective}>
                <p className="text-sm leading-relaxed text-chalk-dim">{c.objective}</p>
              </Block>
              <Block title={t.projects.data}>
                <p className="text-sm leading-relaxed text-chalk-mute">{c.data}</p>
              </Block>
              <Block title={t.projects.tools}>
                <ul className="flex flex-wrap gap-1.5">
                  {project.tools.map((tool) => (
                    <li key={tool} className="rounded border border-ink-400 bg-ink-700 px-2.5 py-1 font-mono text-[11px] text-chalk-dim">
                      {tool}
                    </li>
                  ))}
                </ul>
              </Block>
            </div>

            <div>
              {c.architecture && (
                <Block title={t.projects.architecture}>
                  <ol className="space-y-2.5">
                    {c.architecture.map((step, i) => (
                      <li key={i} className="flex gap-3 text-sm leading-relaxed text-chalk-mute">
                        <span className="mt-0.5 font-mono text-[11px] text-chalk-faint">{i + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </Block>
              )}

              <Block title={t.projects.findings} accent="mint">
                <ul className="space-y-3">
                  {c.findings.map((f, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-chalk-dim">
                      <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-mint" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </Block>

              {c.recommendations && (
                <Block title={t.projects.recommendations}>
                  <ol className="space-y-3">
                    {c.recommendations.map((r, i) => (
                      <li key={i} className="flex gap-3 text-sm leading-relaxed text-chalk-dim">
                        <span className="font-mono text-[11px] text-volt">{String(i + 1).padStart(2, '0')}</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ol>
                </Block>
              )}

              <Block title={t.projects.limits} accent="amber">
                <p className="text-sm leading-relaxed text-chalk-mute">{c.limits}</p>
              </Block>
            </div>
          </div>

          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-10 w-full sm:w-auto"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
            {t.projects.viewRepo}
          </a>
        </div>
      </div>
    </div>
  )
}
