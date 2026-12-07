import { education, profile } from '../data.js'
import { useLang } from '../i18n.jsx'

export default function About() {
  const { t, tr } = useLang()

  return (
    <section className="sec" id="about" aria-labelledby="t-about">
      <div className="wrap">
        <h2 id="t-about" className="titulo rv">{t.about.title}</h2>
        <div className="cartao cantos sobre rv" style={{ '--d': 1 }}>
          <div className="sobre__txt">
            <p className="sobre__lead">
              {t.about.leadA}
              <strong>{t.about.leadB}</strong>
              {t.about.leadC}
            </p>
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <figure className="sobre__foto">
            <img src={profile.avatar} alt={t.about.photoAlt} width="428" height="428" loading="lazy" decoding="async" />
          </figure>
        </div>

        <div className="formacao rv" style={{ '--d': 2 }}>
          <h3>{t.about.education}</h3>
          <ul>
            {education.map((e) => (
              <li key={tr(e.title)}>
                <strong>{tr(e.title)}</strong>
                <span>
                  {tr(e.place)} · {tr(e.status)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
