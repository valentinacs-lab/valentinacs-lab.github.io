import { useState } from 'react'
import { Section, SectionHeader } from './Section'
import Reveal from './Reveal'
import { profile } from '../i18n/strings'
import { useLang } from '../i18n/LanguageContext'

const IconMail = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)
const IconIn = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM2.5 21.5h5V9.5h-5v12ZM10 9.5h4.8v1.64h.07c.67-1.2 2.3-2.47 4.73-2.47 5.06 0 6 3.1 6 7.14v8.19h-5v-7.26c0-1.73-.03-3.96-2.5-3.96-2.5 0-2.9 1.89-2.9 3.84v7.38H10v-12Z" />
  </svg>
)
const IconGh = () => (
  <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
)

export default function Contact() {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const links = [
    { label: t.contact.emailLabel, value: profile.email, href: `mailto:${profile.email}`, Icon: IconMail },
    { label: t.contact.linkedinLabel, value: '/in/valecastelarsaavedra', href: profile.linkedin, Icon: IconIn, ext: true },
    { label: t.contact.githubLabel, value: '@valentinacs-lab', href: profile.github, Icon: IconGh, ext: true },
  ]

  return (
    <Section id="contact" className="border-t border-ink-500/50">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-80 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-72 w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/[0.08] blur-[120px]" />
      </div>

      <SectionHeader label={t.contact.label} title={t.contact.title} lead={t.contact.lead} />

      <div className="grid gap-px overflow-hidden rounded-xl border border-ink-500/80 bg-ink-500/60 sm:grid-cols-3">
        {links.map(({ label, value, href, Icon, ext }, i) => (
          <Reveal key={label} delay={i * 80}>
            <a
              href={href}
              {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex h-full flex-col gap-3 bg-ink-800 p-6 transition-colors duration-300 hover:bg-ink-700"
            >
              <span className="text-chalk-faint transition-colors duration-300 group-hover:text-volt">
                <Icon />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-label text-chalk-faint">{label}</span>
              <span className="break-all text-sm text-chalk-dim transition-colors duration-300 group-hover:text-chalk">
                {value}
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal delay={220}>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary">
            <IconMail />
            {t.contact.cta}
          </a>
          <button type="button" onClick={copy} className="btn-ghost">
            {copied ? (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m4 12 5 5L20 6" />
                </svg>
                {t.contact.copied}
              </>
            ) : (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <rect x="9" y="9" width="12" height="12" rx="2" />
                  <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                </svg>
                {t.contact.copy}
              </>
            )}
          </button>
          <span aria-live="polite" className="sr-only">{copied ? t.contact.copied : ''}</span>
        </div>
      </Reveal>
    </Section>
  )
}
