import { useEffect, useRef, useState } from 'react'
import { projects, profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import { Arrow } from './icons.jsx'

function Visual({ project }) {
  if (project.image) {
    return (
      <span className={`vista vista--img fit-${project.imageFit || 'cover'}`}>
        <img src={project.image} alt={project.name} loading="lazy" />
      </span>
    )
  }
  return (
    <span className="vista vista--code" aria-hidden="true">
      <code>{project.snippet}</code>
      <span className="vista__lines">
        {project.build.map(([tool, text]) => (
          <span key={text}>
            <b>{tool}</b> {text}
          </span>
        ))}
      </span>
    </span>
  )
}

// Index on the left, one project panel on the right (chips on small screens).
// Links like #p-Lab19 (from the hero) open the matching panel.
export default function Projects() {
  const { t, tr } = useLang()
  const [active, setActive] = useState(0)
  const section = useRef(null)

  useEffect(() => {
    const fromHash = () => {
      const repo = decodeURIComponent(location.hash.replace('#p-', ''))
      const i = projects.findIndex((p) => p.repo === repo)
      if (i < 0) return
      setActive(i)
      section.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    fromHash()
    addEventListener('hashchange', fromHash)
    return () => removeEventListener('hashchange', fromHash)
  }, [])

  const select = (e, i) => {
    e.preventDefault()
    setActive(i)
    history.replaceState(null, '', `#p-${projects[i].repo}`)
  }

  const p = projects[active]
  const url = `${profile.githubUrl}/${p.repo}`

  return (
    <section className="sec" id="projects" ref={section} aria-labelledby="t-proj">
      <div className="wrap">
        <div className="sec-cab">
          <h2 id="t-proj" className="rv">{t.projects.title}</h2>
          <p className="rv" style={{ '--d': 1 }}>{t.projects.text}</p>
        </div>

        <div className="indice">
          <div className="abas" role="tablist" aria-label={t.nav.projects}>
            {projects.map((proj, i) => (
              <a
                key={proj.repo}
                id={`aba-${proj.repo}`}
                href={`#p-${proj.repo}`}
                className="aba"
                role="tab"
                aria-selected={i === active}
                aria-controls="painel-proj"
                onClick={(e) => select(e, i)}
              >
                <span className="aba__n">{proj.name}</span>
                <span className="aba__p">{proj.tags.slice(0, 3).join(', ')}</span>
              </a>
            ))}
          </div>

          <div className="painel" id="painel-proj" role="tabpanel" aria-labelledby={`aba-${p.repo}`} key={p.repo}>
            <header className="painel__cab">
              <h3>{p.name}</h3>
              <p>{tr(p.description)}</p>
            </header>
            <a className="janela" href={url} target="_blank" rel="noreferrer" aria-label={`${t.projects.open}: ${p.name}`}>
              <span className="barra" aria-hidden="true">
                <i />
                <i />
                <i />
                <em>github.com/{profile.github}/{p.repo}</em>
              </span>
              <Visual project={p} />
            </a>
            <div className="painel__pe">
              <ul className="tags">
                {p.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="painel__bts">
                <a className="bt bt-claro" href={url} target="_blank" rel="noreferrer">
                  {t.projects.open} <Arrow />
                </a>
                <button className="bt bt-linha" onClick={(e) => select(e, (active + 1) % projects.length)}>
                  {t.projects.next}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
