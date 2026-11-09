import { projects, profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import Sprite from '../pixel/Sprite.jsx'

function Visual({ project }) {
  if (project.image) {
    return (
      <div className={`card__visual card__visual--img fit-${project.imageFit || 'cover'}`}>
        <img src={project.image} alt={project.name} loading="lazy" />
      </div>
    )
  }
  return (
    <div className="card__visual" aria-hidden="true">
      <Sprite name={project.sprite || 'chip'} size={project.featured ? 7 : 5} className="card__sprite" />
      <code>{project.snippet}</code>
    </div>
  )
}

export default function Projects() {
  const { t, tr } = useLang()
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="kicker reveal">{t.projects.kicker}</p>
            <h2 className="h2 reveal">{t.projects.title}</h2>
          </div>
          <a className="btn btn--outline reveal" href={profile.githubUrl} target="_blank" rel="noreferrer">
            {t.projects.all} ↗
          </a>
        </div>
        <div className="cards">
          {projects.map((p) => (
            <a
              key={p.repo}
              href={`${profile.githubUrl}/${p.repo}`}
              target="_blank"
              rel="noreferrer"
              className={`card card--${p.color} ${p.featured ? 'card--featured' : ''} reveal`}
            >
              <Visual project={p} />
              <div className="card__body">
                <h3>
                  {p.name} <span className="card__arrow">↗</span>
                </h3>
                <p>{tr(p.description)}</p>
                <ul className="tags">
                  {p.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
