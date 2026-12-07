import { useRef, useState } from 'react'
import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import { disintegrate } from '../effects/disintegrate.js'
import { prefersReducedMotion } from '../effects/useLiquidReveal.js'
import DotWordmark from '../effects/DotWordmark.jsx'
import { Arrow, Copy, GitHub, LinkedIn, Mail } from './icons.jsx'

export default function Footer() {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)
  const label = useRef(null)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      window.location.href = `mailto:${profile.email}`
      return
    }
    // The address dissolves into particles and the confirmation takes its place.
    if (label.current && !prefersReducedMotion()) await disintegrate(label.current, { duration: 800 })
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <footer className="rodape" id="contact">
      <div className="wrap rodape__in">
        <div className="rodape__contato">
          <h2>{t.contact.title}</h2>
          <p>{t.contact.text}</p>
          <div className="rodape__email">
            <a className="bq" href={`mailto:${profile.email}`}>
              <span key={copied ? 'ok' : 'mail'} ref={label} className={copied ? 'is-ok' : ''}>
                {copied ? `✓ ${t.contact.copied}` : profile.email}
              </span>
              <Arrow />
            </a>
            <button className="bq bq--icone" onClick={copy} aria-label={t.contact.copy} title={t.contact.copy}>
              <Copy />
            </button>
          </div>
        </div>
        <div className="rodape__col">
          <h3>{t.contact.nav}</h3>
          <nav aria-label={t.contact.nav}>
            {t.nav.items.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
        </div>
        <div className="rodape__col">
          <h3>{t.contact.social}</h3>
          <nav aria-label={t.contact.social}>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer">
              <GitHub /> {profile.github}
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
              <LinkedIn /> opedrokamoda
            </a>
            <a href={`mailto:${profile.email}`}>
              <Mail /> E-mail
            </a>
          </nav>
        </div>
        <p className="rodape__copy">
          © {new Date().getFullYear()} {profile.name} <span className="rodape__code">↑↑↓↓←→←→BA</span>
        </p>
      </div>
      <div className="wrap">
        <DotWordmark text="kamoda" />
      </div>
    </footer>
  )
}
