import { useMemo, useRef, useState } from 'react'
import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import { useGithubRepos, timeAgo } from '../useGithub.js'
import { disintegrate } from '../effects/disintegrate.js'
import { prefersReducedMotion } from '../effects/useLiquidReveal.js'

// Muted language swatches that sit quietly on the dark background.
const langColor = {
  Java: '#d9a066',
  'C#': '#a08ae6',
  Python: '#7ea6e0',
  JavaScript: '#e3cf73',
  TypeScript: '#7ea6e0',
  TSQL: '#d98aa6',
  HTML: '#e08d6b',
  CSS: '#7fb8d9',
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
    <section className="sec" id="repos" aria-labelledby="t-repos">
      <div className="wrap">
        <div className="sec-cab">
          <h2 id="t-repos" className="rv">{t.repos.title}</h2>
          <p className="rv" style={{ '--d': 1 }}>{t.repos.text}</p>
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
                <i style={{ background: langColor[name] || '#8a9099' }} />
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
                {r.language && <i style={{ background: langColor[r.language] || '#8a9099' }} />}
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
            <button className="bt bt-linha" onClick={() => setShowAll(!showAll)}>
              {showAll ? t.repos.less : t.repos.more(list.length)}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
