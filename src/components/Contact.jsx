import { useRef, useState } from 'react'
import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import { disintegrate } from '../effects/disintegrate.js'
import { prefersReducedMotion } from '../effects/useLiquidReveal.js'
import { Arrow } from './icons.jsx'

export default function Contact() {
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
    // The address dissolves and the confirmation takes its place.
    if (label.current && !prefersReducedMotion()) await disintegrate(label.current, { duration: 800 })
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section className="fim" id="contact" aria-labelledby="t-fim">
      <div className="wrap">
        <h2 id="t-fim" className="rv">{t.contact.title}</h2>
        <p className="rv" style={{ '--d': 1 }}>{t.contact.text}</p>
        <div className="bts rv" style={{ '--d': 2 }}>
          <a href={`mailto:${profile.email}`} className="bt bt-claro">
            {t.contact.email}
          </a>
          <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="bt bt-linha">
            LinkedIn <Arrow />
          </a>
        </div>
        <button className="copiar mono rv" style={{ '--d': 3 }} onClick={copy} aria-label={`${t.contact.copy}: ${profile.email}`}>
          <span key={copied ? 'ok' : 'mail'} ref={label} className={copied ? 'is-ok' : ''}>
            {copied ? `✓ ${t.contact.copied}` : profile.email}
          </span>
        </button>
      </div>
    </section>
  )
}
