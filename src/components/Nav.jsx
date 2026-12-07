import { useEffect, useRef, useState } from 'react'
import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import { Close, Globe, Mark, Plus } from './icons.jsx'

// Header with a "Menu" button that opens a full-height side panel with large, numbered links.
export default function Nav() {
  const { lang, toggle, t } = useLang()
  const [open, setOpen] = useState(false)
  const [full, setFull] = useState(false)
  const first = useRef(null)
  const button = useRef(null)

  useEffect(() => {
    const onScroll = () => setFull(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    first.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      button.current?.focus()
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header className={`nav ${full ? 'nav--full' : ''}`}>
        <div className="nav__in">
          <a href="#top" className="marca" aria-label="Pedro Kamoda">
            <Mark /> kamoda
          </a>
          <div className="nav__end">
            <button className="lang" onClick={toggle} aria-label={t.nav.langLabel} title={t.nav.langLabel}>
              <Globe /> {lang.toUpperCase()}
            </button>
            <button className="menu-bt" ref={button} onClick={() => setOpen(true)} aria-expanded={open} aria-controls="painel">
              {t.nav.menu} <Plus />
            </button>
          </div>
        </div>
      </header>

      <div className={`veu ${open ? 'is-open' : ''}`} onClick={close} aria-hidden="true" />
      <aside className={`painel ${open ? 'is-open' : ''}`} id="painel" aria-hidden={!open} inert={!open}>
        <div className="painel__top">
          <button className="lang lang--dark" onClick={toggle} aria-label={t.nav.langLabel}>
            <Globe /> {lang.toUpperCase()}
          </button>
          <button className="painel__fechar cantos" onClick={close}>
            {t.nav.close} <Close />
          </button>
        </div>
        <nav className="painel__nav" aria-label={t.nav.menu}>
          {t.nav.items.map(([label, href], i) => (
            <a key={href} href={href} onClick={close} ref={i === 0 ? first : undefined} style={{ '--i': i }}>
              {label}
              <sup>{String(i + 1).padStart(2, '0')}</sup>
            </a>
          ))}
        </nav>
        <div className="painel__social">
          <p>{t.nav.social}</p>
          <div>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${profile.email}`}>E-mail</a>
          </div>
        </div>
      </aside>
    </>
  )
}
