import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import { Down, GitHub, LinkedIn } from './icons.jsx'

export default function Hero() {
  const { t } = useLang()
  return (
    <section className="hero" id="top">
      <div className="wrap hero__in">
        {profile.available && (
          <p className="status rv">
            <span className="status__dot" /> {t.hero.available}
          </p>
        )}
        <h1 className="hero__nome rv" style={{ '--d': 1 }}>
          Pedro Kamoda
        </h1>
        <p className="hero__papel rv" style={{ '--d': 2 }}>{t.hero.role}</p>
        <p className="hero__linha rv" style={{ '--d': 3 }}>{t.hero.line}</p>
        <div className="hero__bts rv" style={{ '--d': 4 }}>
          <a className="bq bq--main" href="#projects">
            <span className="bq__dot" /> {t.hero.ctaPrimary}
          </a>
          <span className="hero__div" aria-hidden="true" />
          <a className="bq" href={profile.githubUrl} target="_blank" rel="noreferrer">
            <GitHub /> GitHub
          </a>
          <a className="bq" href={profile.linkedinUrl} target="_blank" rel="noreferrer">
            <LinkedIn /> LinkedIn
          </a>
        </div>
      </div>
      <a className="hero__desce" href="#about" aria-label={t.hero.scroll}>
        <Down />
      </a>
    </section>
  )
}
