import { education, experience } from '../data.js'
import { useLang } from '../i18n.jsx'

function Rows({ items }) {
  const { tr } = useLang()
  return (
    <ul className="linhas">
      {items.map((e, i) => (
        <li key={i} className="rv" style={{ '--d': i }}>
          <span className="mono linhas__lugar">{tr(e.place) || e.period}</span>
          <span className="linhas__t">
            {tr(e.title || e.role)}
            {e.company ? `, ${e.company}` : ''}
            {e.text && <small>{tr(e.text)}</small>}
          </span>
          {e.status && <span className="linhas__s">{tr(e.status)}</span>}
        </li>
      ))}
    </ul>
  )
}

export default function Education() {
  const { t } = useLang()
  return (
    <section className="sec" id="education" aria-labelledby="t-edu">
      <div className="wrap formacao">
        <h2 id="t-edu" className="rv">{t.education.title}</h2>
        <div>
          {experience.length > 0 && (
            <>
              <h3 className="formacao__sub mono">{t.education.experience}</h3>
              <Rows items={experience} />
            </>
          )}
          <Rows items={education} />
        </div>
      </div>
    </section>
  )
}
