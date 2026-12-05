import { useMemo, useRef, useState } from 'react'
import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import { useGithubRepos, timeAgo } from '../useGithub.js'
import { disintegrate } from '../effects/disintegrate.js'
import { prefersReducedMotion } from '../effects/useLiquidReveal.js'

const langColor = {
  Java: '#ff8a3d',
  'C#': '#9b7bff',
  Python: '#4c8bff',
  JavaScript: '#ffd23f',
  TypeScript: '#4c8bff',
  TSQL: '#ff5c9e',
  HTML: '#2bd48f',
  CSS: '#56c7ff',
}

const LIMIT = 8

export default function Repos() {
  const { lang, t } = useLang()
  const repos = useGithubRepos(profile.github)
  const [showAll, setShowAll] = useState(false)
  const [filter, setFilter] = useState(null)
  const [busy, setBusy] = useState(false)
  const rows = useRef(new Map())
  const seen = useRef(new Set())

  const languages = useMemo(() => {
    if (!repos) return []
    const count = {}
    repos.forEach((r) => r.language && (count[r.language] = (count[r.language] || 0) + 1))
    return Object.entries(count).sort((a, b) => b[1] - a[1])
  }, [repos])

  if (repos && repos.length === 0) return null // GitHub API unavailable: hide the table

  const list = (repos || []).filter((r) => !filter || r.language === filter)
  const visible = list.slice(0, showAll ? undefined : LIMIT)

  // Rows that don't survive the new filter turn to dust first, then the list updates.
  const choose = async (next) => {
    if (busy || next === filter) return
    const keep = new Set(repos.filter((r) => !next || r.language === next).map((r) => r.name))
    const leaving = visible.filter((r) => !keep.has(r.name)).map((r) => rows.current.get(r.name)).filter(Boolean)
    seen.current = new Set(visible.map((r) => r.name))
    if (leaving.length && !prefersReducedMotion()) {
      setBusy(true)
      await Promise.all(leaving.map((el, i) => new Promise((res) => setTimeout(() => disintegrate(el).then(res), i * 45))))
      setBusy(false) // the hidden rows unmount with the new filter
    }
    setFilter(next)
  }

  return (
    <section className="section section--alt" id="repos">
      <div className="container">
        <div className="section__head section__head--split">
          <div>
            <p className="kicker">{t.repos.kicker}</p>
            <h2 className="h2">{t.repos.title}</h2>
          </div>
          <p className="muted section__note">{t.repos.note}</p>
        </div>

        {languages.length > 1 && (
          <div className="filters" role="toolbar" aria-label={t.repos.lang}>
            <button className={`chip ${!filter ? 'is-on' : ''}`} onClick={() => choose(null)} aria-pressed={!filter}>
              {t.repos.all} <span>{repos.length}</span>
            </button>
            {languages.map(([name, n]) => (
              <button
                key={name}
                className={`chip ${filter === name ? 'is-on' : ''}`}
                onClick={() => choose(name)}
                aria-pressed={filter === name}
              >
                <i style={{ background: langColor[name] || '#2bd48f' }} />
                {name} <span>{n}</span>
              </button>
            ))}
          </div>
        )}

        <div className="table" role="table" aria-label={t.repos.title} aria-busy={busy}>
          <div className="table__row table__row--head" role="row">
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
          {repos && visible.length === 0 && <p className="table__empty">{t.repos.empty}</p>}
          {visible.map((r, i) => (
            <a
              key={r.name}
              ref={(el) => (el ? rows.current.set(r.name, el) : rows.current.delete(r.name))}
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className={`table__row ${seen.current.size && !seen.current.has(r.name) ? 'is-new' : ''}`}
              style={{ '--i': i }}
              role="row"
            >
              <span role="cell" className="table__name">
                <strong>{r.name}</strong>
                {r.description && <small>{r.description}</small>}
              </span>
              <span role="cell" className="table__lang">
                {r.language && <i style={{ background: langColor[r.language] || '#2bd48f' }} />}
                {r.language || '—'}
              </span>
              <span role="cell" className="table__time">
                {timeAgo(r.updated, lang)}
              </span>
            </a>
          ))}
        </div>
        {list.length > LIMIT && (
          <div className="table__more">
            <button className="btn btn--ghost btn--sm" onClick={() => setShowAll(!showAll)}>
              {showAll ? t.repos.less : t.repos.more(list.length)}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
