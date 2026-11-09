import { education, experience } from '../data.js'
import { useLang } from '../i18n.jsx'

function Timeline({ items }) {
  const { tr } = useLang()
  return (
    <ul className="timeline">
      {items.map((e, i) => (
        <li key={i} className="reveal">
          <span className="pixel muted">{tr(e.place) || e.period}</span>
          <h3>{tr(e.title || e.role)}{e.company ? ` · ${e.company}` : ''}</h3>
          {e.text && <p>{tr(e.text)}</p>}
          {e.status && <span className="pill">{tr(e.status)}</span>}
        </li>
      ))}
    </ul>
  )
}

export default function Education() {
  const { t } = useLang()
  return (
    <section className="section section--grid" id="education">
      <div className="container education">
        {experience.length > 0 && (
          <div>
            <p className="kicker reveal">{t.education.experience}</p>
            <Timeline items={experience} />
          </div>
        )}
        <div>
          <p className="kicker reveal">{t.education.kicker}</p>
          <h2 className="h2 reveal">{t.education.title}</h2>
          <Timeline items={education} />
        </div>
      </div>
    </section>
  )
}
