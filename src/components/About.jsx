import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import Sprite from '../pixel/Sprite.jsx'

export default function About() {
  const { t } = useLang()
  return (
    <section className="section" id="about">
      <div className="container about">
        <figure className="about__photo">
          <div className="frame">
            <img src={profile.avatar} alt={t.about.photoAlt} width="428" height="428" loading="lazy" />
          </div>
          <Sprite name="heart" size={3} className="about__heart" />
        </figure>
        <div className="about__copy">
          <p className="kicker">{t.about.kicker}</p>
          <h2 className="h2">{t.about.title}</h2>
          <div className="about__text">
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="facts">
            {t.about.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
