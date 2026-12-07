import { useMemo } from 'react'
import { profile, projects, tagIcon } from '../data.js'
import { useLang } from '../i18n.jsx'
import { useGithubRepos } from '../useGithub.js'
import { Arrow } from './icons.jsx'

function Visual({ project }) {
  if (project.image) {
    return (
      <div className={`proj__vista proj__vista--img fit-${project.imageFit || 'cover'}`}>
        <img src={project.image} alt={project.name} loading="lazy" />
      </div>
    )
  }
  return (
    <div className="proj__vista proj__vista--code" aria-hidden="true">
      <code>{project.snippet}</code>
      <span className="proj__linhas">
        {project.build.map(([tool, text]) => (
          <span key={text}>
            <b>{tool}</b> {text}
          </span>
        ))}
      </span>
    </div>
  )
}

// One row per project: visual on the left, details on the right.
// The date is the repository's last push, read from the GitHub API when it answers.
export default function Projects() {
  const { t, tr, lang } = useLang()
  const repos = useGithubRepos(profile.github)
  const updated = useMemo(() => Object.fromEntries((repos || []).map((r) => [r.name, r.updated])), [repos])
  const fmt = new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en', { month: 'short', year: 'numeric' })

  return (
    <section className="sec" id="projects" aria-labelledby="t-proj">
      <div className="wrap">
        <h2 id="t-proj" className="titulo titulo--centro rv">{t.projects.title}</h2>
        <ol className="projs">
          {projects.map((p) => {
            const url = `${profile.githubUrl}/${p.repo}`
            const date = updated[p.repo]
            return (
              <li key={p.repo} className="proj rv">
                <a href={url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                  <Visual project={p} />
                </a>
                <div className="proj__info">
                  <span className="proj__data">{date ? `${t.projects.updated} ${fmt.format(new Date(date))}` : '\u00a0'}</span>
                  <h3>
                    <a href={url} target="_blank" rel="noreferrer">
                      {p.name}
                    </a>
                  </h3>
                  <p>{tr(p.description)}</p>
                  <ul className="chips">
                    {p.tags.map((tag) => (
                      <li key={tag}>
                        {tagIcon[tag] && <img src={`/icons/${tagIcon[tag]}.svg`} alt="" width="14" height="14" />}
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <a className="proj__ir" href={url} target="_blank" rel="noreferrer" aria-label={`${t.projects.open}: ${p.name}`}>
                    <Arrow />
                  </a>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
