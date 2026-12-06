import { useEffect, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { Mark } from './icons.jsx'

export default function Nav() {
  const { lang, toggle, t } = useLang()
  const [full, setFull] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setFull(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    [t.nav.projects, '#projects'],
    [t.nav.process, '#process'],
    [t.nav.stack, '#stack'],
    [t.nav.about, '#about'],
  ]
  const close = () => setOpen(false)

  return (
    <header className={`nav ${full || open ? 'nav--full' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="wrap nav__in">
        <a href="#top" className="marca" onClick={close}>
          <Mark /> Pedro Kamoda
        </a>
        <nav className="nav__links" aria-label="Sections">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={close}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav__end">
          <button className="lang mono" onClick={toggle} aria-label={t.nav.langLabel} title={t.nav.langLabel}>
            <span className={lang === 'en' ? 'is-on' : ''}>EN</span>
            <span className={lang === 'pt' ? 'is-on' : ''}>PT</span>
          </button>
          <a href="#contact" className="bt bt-claro bt--sm nav__cta" onClick={close}>
            {t.nav.contact}
          </a>
          <button className="nav__toggle" aria-label={t.nav.menu} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
