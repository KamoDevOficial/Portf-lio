import { useState } from 'react'
import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import Sprite from '../pixel/Sprite.jsx'

export default function Contact() {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="container contact__inner">
        <Sprite name="gamepad" size={6} className="contact__pad bob reveal" />
        <p className="kicker kicker--center reveal">{t.contact.kicker}</p>
        <h2 className="display display--sm reveal">
          {t.contact.titleA} <em>{t.contact.titleEm}</em>
        </h2>
        <div className="ctas reveal">
          <a href={`mailto:${profile.email}`} className="btn btn--pink">
            {t.contact.email}
          </a>
          <button className="btn btn--outline mono" onClick={copy}>
            {copied ? t.contact.copied : profile.email}
          </button>
        </div>
      </div>
    </section>
  )
}
