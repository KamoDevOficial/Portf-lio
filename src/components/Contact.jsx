import { useRef, useState } from 'react'
import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import { disintegrate } from '../effects/disintegrate.js'
import { prefersReducedMotion } from '../effects/useLiquidReveal.js'
import Sprite from '../pixel/Sprite.jsx'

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
    <section className="section contact" id="contact">
      <div className="container contact__inner">
        <Sprite name="gamepad" size={5} className="contact__pad" />
        <p className="kicker kicker--center">{t.contact.kicker}</p>
        <h2 className="display display--sm">
          {t.contact.titleA}
          <span className="contact__second">{t.contact.titleB}</span>
        </h2>
        <div className="ctas ctas--center">
          <a href={`mailto:${profile.email}`} className="btn btn--gold">
            {t.contact.email}
          </a>
          <button className="btn btn--ghost copy" onClick={copy} aria-label={`${t.contact.copy}: ${profile.email}`}>
            <span key={copied ? 'done' : 'mail'} ref={label} className={`copy__label ${copied ? 'is-done' : ''}`}>
              {copied ? `✓ ${t.contact.copied}` : profile.email}
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
