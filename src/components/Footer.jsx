import { useLang } from '../i18n/LanguageContext'
import { profile } from '../i18n/strings'

export default function Footer() {
  const { t } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-ink-500/70 py-10">
      <div className="shell flex flex-col gap-4 text-[11px] text-chalk-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Valentina Castelar Saavedra. {t.footer.rights}</p>
        <p className="sm:text-right">{t.footer.data}</p>
      </div>
      <div className="shell mt-4">
        <p className="text-[11px] text-chalk-faint/70">
          {t.footer.built}{' '}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-underline !text-chalk-faint/70">
            github.com/valentinacs-lab
          </a>
        </p>
      </div>
    </footer>
  )
}
