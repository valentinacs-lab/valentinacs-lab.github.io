import Reveal from './Reveal'
import { useLang } from '../i18n/LanguageContext'
import { profile } from '../i18n/strings'
import { projects, featuredIds } from '../data/projects'

function ArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 3v12M7 11l5 5 5-5M4 20h16" />
    </svg>
  )
}

export default function Hero() {
  const { t, lang } = useLang()
  const featured = featuredIds
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean)

  const scrollTo = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="home" className="relative overflow-hidden pt-32 sm:pt-40">
      {/* Resplandor de fondo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-18rem] h-[36rem] w-[52rem] -translate-x-1/2 rounded-full bg-volt/[0.11] blur-[130px]" />
        <div className="absolute right-[-12rem] top-32 h-[26rem] w-[26rem] rounded-full bg-mint/[0.05] blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(7,11,18,.85))]" />
      </div>

      <div className="shell">
        <Reveal className="flex items-center gap-3">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
          </span>
          <span className="label-kicker !text-chalk-mute">{t.hero.location}</span>
        </Reveal>

        <Reveal delay={60}>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-label text-volt sm:text-xs">
            {t.hero.eyebrow}
          </p>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="mt-5 font-display text-[clamp(2.6rem,8.5vw,6.2rem)] leading-[0.98] tracking-[-0.01em] text-chalk">
            Valentina
            <br />
            <span className="text-chalk-dim">Castelar Saavedra</span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-10 max-w-2xl border-l-2 border-volt pl-5 font-display text-[clamp(1.25rem,3vw,1.9rem)] italic leading-snug text-chalk">
            “{t.hero.quote}”
          </p>
        </Reveal>

        <Reveal delay={260}>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-chalk-mute sm:text-lg">
            {t.hero.intro}
          </p>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" onClick={scrollTo('projects')} className="btn-primary">
              {t.hero.ctaProjects}
              <ArrowIcon />
            </a>
            <a href={profile.cv[lang]} download className="btn-ghost">
              <DownloadIcon />
              {t.hero.ctaCV}
            </a>
            <a href="#contact" onClick={scrollTo('contact')} className="btn-ghost">
              {t.hero.ctaContact}
            </a>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <dl className="mt-16 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-ink-500/80 bg-ink-500/60 sm:max-w-2xl">
            {t.hero.stats.map((s) => (
              <div key={s.label} className="bg-ink-800 px-4 py-5 sm:px-6 sm:py-6">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-mono text-2xl font-medium text-volt sm:text-3xl">{s.value}</span>
                  <span className="mt-2 block text-[11px] leading-snug text-chalk-faint sm:text-xs">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Vista previa de proyectos destacados */}
      <div className="shell mt-24 sm:mt-32">
        <Reveal className="mb-6 flex items-end justify-between gap-4">
          <span className="label-kicker">{t.hero.featured}</span>
          <a
            href="#projects"
            onClick={scrollTo('projects')}
            className="group inline-flex items-center gap-2 text-xs text-chalk-mute transition-colors hover:text-chalk"
          >
            {lang === 'es' ? 'Ver los 10' : 'See all 10'}
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              <ArrowIcon />
            </span>
          </a>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <a
                href="#projects"
                onClick={scrollTo('projects')}
                className="group block overflow-hidden rounded-xl border border-ink-500/80 bg-ink-700/50 transition-all duration-500 hover:-translate-y-1 hover:border-volt/50 hover:shadow-[0_18px_50px_-24px_rgba(74,144,255,.6)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-ink-500/70 bg-ink-800">
                  <img
                    src={p.image}
                    alt={`${p[lang].title} — ${t.projects.dashboard}`}
                    loading="lazy"
                    decoding="async"
                    width="1920"
                    height="1080"
                    className="h-full w-full object-cover object-top opacity-80 transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                </div>
                <div className="p-5">
                  <span className="font-mono text-[11px] text-volt">{p.number}</span>
                  <h3 className="mt-2 text-sm font-medium leading-snug text-chalk">{p[lang].title}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-chalk-faint">
                    {p[lang].tagline}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
