import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'

const SECTIONS = ['home', 'about', 'projects', 'skills', 'experience', 'contact']

export default function Nav() {
  const { t, lang, toggle } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (vis) setActive(vis.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.2, 0.6] }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <a
        href="#about"
        onClick={go('about')}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-volt focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        {lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-ink-500/70 bg-ink-900/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="shell flex h-16 items-center justify-between sm:h-20" aria-label={t.nav.menu}>
          <a
            href="#home"
            onClick={go('home')}
            className="group flex items-center gap-3"
            aria-label="Valentina Castelar Saavedra"
          >
            <span className="grid h-9 w-9 place-items-center rounded-md border border-ink-400 bg-ink-700 font-mono text-[13px] font-medium text-volt transition-colors duration-300 group-hover:border-volt/60">
              VC
            </span>
            <span className="hidden text-sm font-medium tracking-tight text-chalk-dim transition-colors group-hover:text-chalk sm:block">
              Valentina Castelar
            </span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {SECTIONS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={go(id)}
                aria-current={active === id ? 'true' : undefined}
                className={`relative rounded-md px-3 py-2 text-[13px] transition-colors duration-200 ${
                  active === id ? 'text-chalk' : 'text-chalk-mute hover:text-chalk-dim'
                }`}
              >
                {t.nav[id]}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-px bg-volt transition-transform duration-300 ${
                    active === id ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-label={t.lang.switch}
              title={t.lang.switch}
              className="flex h-9 items-center gap-1.5 rounded-md border border-ink-400 px-3 font-mono text-[11px] tracking-wider text-chalk-mute transition-all duration-300 hover:border-volt/60 hover:text-chalk"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 2.8 2.5 15.2 0 18-2.5-2.8-2.5-15.2 0-18Z" />
              </svg>
              {t.lang.short}
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.close : t.nav.menu}
              className="grid h-9 w-9 place-items-center rounded-md border border-ink-400 text-chalk-dim transition-colors hover:border-volt/60 hover:text-chalk lg:hidden"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 lg:hidden ${open ? '' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink-900/90 backdrop-blur-xl transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <nav className="relative flex h-full flex-col justify-center gap-1 px-[var(--shell-x)]">
          {SECTIONS.map((id, i) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={go(id)}
              tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
              className={`border-b border-ink-500/60 py-4 font-display text-3xl text-chalk transition-all duration-500 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
              }`}
            >
              <span className="mr-4 font-mono text-xs text-volt">0{i + 1}</span>
              {t.nav[id]}
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}
