import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import Sprite from '../pixel/Sprite.jsx'
import PixelEdge from '../pixel/PixelEdge.jsx'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="footer__walk" aria-hidden="true">
        <Sprite name="slime" size={3} className="walker hop" />
      </div>
      <PixelEdge color="#1b1035" accent="#19c37d" position="top" />
      <div className="footer__body">
        <div className="container footer__inner">
          <span className="footer__name">{profile.name}</span>
          <nav className="footer__links" aria-label="Social">
            <a href={profile.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>E-mail</a>
          </nav>
          <span className="pixel footer__made">
            © {new Date().getFullYear()} · {t.footer.made} <Sprite name="heart" size={2} />
          </span>
        </div>
        <p className="footer__hint pixel">↑ ↑ ↓ ↓ ← → ← → B A</p>
      </div>
    </footer>
  )
}
