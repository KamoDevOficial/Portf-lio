import { skills } from '../data.js'
import { useLang } from '../i18n.jsx'

// Full-width grid of tools, with "+" marks where the cell lines cross.
export default function Skills() {
  const { t } = useLang()
  return (
    <section className="sec" id="skills" aria-labelledby="t-skills">
      <div className="wrap">
        <h2 id="t-skills" className="titulo titulo--centro rv">{t.skills.title}</h2>
      </div>
      <div className="grade-wrap rv" style={{ '--d': 1 }}>
        <ul className="grade wrap">
          {skills.map(([name, icon]) => (
            <li key={name}>
              <img src={`/icons/${icon}.svg`} alt="" width="26" height="26" loading="lazy" />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
