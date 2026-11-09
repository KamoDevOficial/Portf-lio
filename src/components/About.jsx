import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import Sprite from '../pixel/Sprite.jsx'

export default function About() {
  const { t } = useLang()
  return (
    <section className="section" id="about">
      <div className="container about">
        <div className="about__photo reveal">
          <div className="frame">
            <img src={profile.avatar} alt={t.about.photoAlt} width="428" height="428" loading="lazy" />
          </div>
          <Sprite name="heart" size={4} className="about__heart bob" />
          <Sprite name="cursor" size={4} className="about__cursor" />
        </div>
        <div>
          <p className="kicker reveal">{t.about.kicker}</p>
          <h2 className="h2 reveal">{t.about.title}</h2>
          <div className="about__text">
            {t.about.paragraphs.map((p) => (
              <p key={p} className="reveal">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
