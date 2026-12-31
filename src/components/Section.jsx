import Reveal from './Reveal'

export function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`relative scroll-mt-24 py-24 sm:py-32 ${className}`}>
      <div className="shell">{children}</div>
    </section>
  )
}

export function SectionHeader({ label, title, lead, index }) {
  return (
    <header className="mb-14 max-w-3xl sm:mb-20">
      <Reveal className="flex items-center gap-4">
        <span className="label-kicker">{label}</span>
        <span className="h-px flex-1 bg-gradient-to-r from-volt/50 to-transparent" aria-hidden="true" />
        {index && <span className="font-mono text-[11px] text-chalk-faint">{index}</span>}
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-6 font-display text-[clamp(2rem,5vw,3.4rem)] leading-[1.08] text-chalk">
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={150}>
          <p className="mt-5 text-base leading-relaxed text-chalk-mute sm:text-lg">{lead}</p>
        </Reveal>
      )}
    </header>
  )
}
