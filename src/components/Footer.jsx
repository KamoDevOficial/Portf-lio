import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import { Mark } from './icons.jsx'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="rodape">
      <div className="wrap rodape__in">
        <div className="rodape__sobre">
          <a className="marca" href="#top">
            <Mark /> Pedro Kamoda
          </a>
          <p>{t.footer.about}</p>
        </div>
        <div>
          <h5 className="mono">{t.footer.site}</h5>
          <nav aria-label={t.footer.site}>
            <a href="#projects">{t.nav.projects}</a>
            <a href="#process">{t.nav.process}</a>
            <a href="#stack">{t.nav.stack}</a>
            <a href="#about">{t.nav.about}</a>
          </nav>
        </div>
        <div>
          <h5 className="mono">{t.footer.contact}</h5>
          <nav aria-label={t.footer.contact}>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${profile.email}`}>E-mail</a>
          </nav>
        </div>
      </div>
      <div className="palavra" aria-hidden="true">kamoda</div>
      <div className="legal">
        <div className="wrap legal__in">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{t.footer.rights} · <span className="legal__code">↑↑↓↓←→←→BA</span></span>
        </div>
      </div>
    </footer>
  )
}
