import { useEffect, useState } from 'react'
import { useLang } from '../i18n.jsx'
import Sprite from '../pixel/Sprite.jsx'

export default function Nav() {
  const { lang, toggle, t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    [t.nav.about, '#about'],
    [t.nav.projects, '#projects'],
    [t.nav.skills, '#skills'],
    [t.nav.sideQuest, '#side-quest'],
    [t.nav.education, '#education'],
  ]
  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner">
        <a href="#top" className="nav__brand" onClick={close}>
          <Sprite name="player" size={2} />
          <span>Pedro Kamoda</span>
        </a>
        <nav className="nav__links" aria-label="Sections">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={close}>
              {label}
            </a>
          ))}
        </nav>
        <button className="lang" onClick={toggle} aria-label={t.nav.langLabel} title={t.nav.langLabel}>
          <Sprite name="globe" size={2} />
          <span className={lang === 'en' ? 'is-on' : ''}>EN</span>
          <span className={lang === 'pt' ? 'is-on' : ''}>PT</span>
        </button>
        <a href="#contact" className="btn btn--dark btn--sm nav__cta" onClick={close}>
          {t.nav.contact}
        </a>
        <button className="nav__toggle" aria-label={t.nav.menu} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
