import { useState } from 'react'
import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import { useGithubRepos, timeAgo } from '../useGithub.js'

const langColor = {
  Java: '#ff7a1a',
  'C#': '#7b3fff',
  Python: '#2f6bff',
  JavaScript: '#ffd23f',
  TSQL: '#ff4f9a',
  HTML: '#19c37d',
}

export default function Repos() {
  const { lang, t } = useLang()
  const repos = useGithubRepos(profile.github)
  const [showAll, setShowAll] = useState(false)
  if (repos && repos.length === 0) return null // GitHub API unavailable: hide the table

  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="kicker reveal">{t.repos.kicker}</p>
            <h2 className="h2 reveal">{t.repos.title}</h2>
          </div>
          <p className="muted reveal">{t.repos.note}</p>
        </div>
        <div className="table reveal" role="table" aria-label={t.repos.title}>
          <div className="table__row table__row--head pixel" role="row">
            <span role="columnheader">{t.repos.name}</span>
            <span role="columnheader">{t.repos.lang}</span>
            <span role="columnheader">{t.repos.updated}</span>
          </div>
          {!repos &&
            [0, 1, 2, 3].map((i) => (
              <div key={i} className="table__row table__row--skeleton" role="row">
                <span />
                <span />
                <span />
              </div>
            ))}
          {repos?.slice(0, showAll ? undefined : 8).map((r) => (
            <a key={r.name} href={r.url} target="_blank" rel="noreferrer" className="table__row" role="row">
              <span role="cell" className="table__name">
                <strong>{r.name}</strong>
                {r.description && <small>{r.description}</small>}
              </span>
              <span role="cell" className="table__lang">
                {r.language && <i style={{ background: langColor[r.language] || '#19c37d' }} />}
                {r.language || '—'}
              </span>
              <span role="cell" className="muted mono">
                {timeAgo(r.updated, lang)}
              </span>
            </a>
          ))}
        </div>
        {repos && repos.length > 8 && (
          <div className="table__more">
            <button className="btn btn--outline btn--sm" onClick={() => setShowAll(!showAll)}>
              {showAll ? t.repos.less : t.repos.more(repos.length)}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
