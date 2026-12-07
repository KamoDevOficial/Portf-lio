import { useEffect, useRef } from 'react'
import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import CyberPortrait from '../effects/CyberPortrait.jsx'
import { prefersReducedMotion } from '../effects/useLiquidReveal.js'
import { Down, GitHub, LinkedIn } from './icons.jsx'

const FITA = ['Java', 'Spring Boot', 'React', 'Docker', 'PostgreSQL', 'C#', '.NET']

// Pinned hero: while it scrolls past, --p goes from 0 to 1 and the portrait sinks back into
// the page, the name splits apart and two bands of stack names slide in behind it.
export default function Hero() {
  const { t } = useLang()
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    if (prefersReducedMotion()) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const span = r.height - window.innerHeight
      const p = Math.min(1, Math.max(0, -r.top / (span || 1)))
      el.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const band = FITA.join(' · ') + ' · '
  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__palco">
        <div className="hero__fita" aria-hidden="true">
          <p>{band.repeat(3)}</p>
          <p>{band.repeat(3)}</p>
        </div>

        <h1 className="hero__nome">
          <span className="hero__n1">Pedro</span>
          <span className="hero__n2">Kamoda</span>
        </h1>

        <div className="hero__foto">
          <CyberPortrait src={profile.portrait} alt={t.about.photoAlt} />
        </div>

        {/* Outline copy in front of the portrait, so the name still reads where the face covers it. */}
        <p className="hero__nome hero__nome--linha" aria-hidden="true">
          <span className="hero__n1">Pedro</span>
          <span className="hero__n2">Kamoda</span>
        </p>

        <div className="hero__info">
          {profile.available && (
            <p className="status">
              <span className="status__dot" /> {t.hero.available}
            </p>
          )}
          <p className="hero__papel">{t.hero.role}</p>
          <p className="hero__linha">{t.hero.line}</p>
        </div>

        <div className="hero__lado">
          <p className="hero__dica">{t.hero.hint}</p>
          <div className="hero__bts">
            <a className="bq bq--main" href="#projects">
              <span className="bq__dot" /> {t.hero.ctaPrimary}
            </a>
            <a className="bq bq--icone" href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHub />
            </a>
            <a className="bq bq--icone" href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedIn />
            </a>
          </div>
        </div>

        <a className="hero__desce" href="#about" aria-label={t.hero.scroll}>
          <Down />
        </a>
      </div>
    </section>
  )
}
