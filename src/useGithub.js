import { useEffect, useState } from 'react'

// Busca dados públicos do GitHub direto do navegador.
// Usa cache na sessão para não estourar o limite da API (60 req/hora sem token).
async function cachedFetch(url) {
  const key = 'gh:' + url
  try {
    const hit = sessionStorage.getItem(key)
    if (hit) return JSON.parse(hit)
  } catch {}
  const res = await fetch(url)
  if (!res.ok) throw new Error(res.status)
  const data = await res.json()
  try {
    sessionStorage.setItem(key, JSON.stringify(data))
  } catch {}
  return data
}

export function useGithubRepos(user) {
  const [repos, setRepos] = useState(null)
  useEffect(() => {
    cachedFetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`)
      .then((list) =>
        setRepos(
          list
            .filter((r) => !r.fork && r.name !== user && r.name !== 'teste' && !r.name.endsWith('.github.io'))
            .map((r) => ({
              name: r.name,
              description: r.description,
              language: r.language,
              stars: r.stargazers_count,
              url: r.html_url,
              updated: r.pushed_at || r.updated_at,
            })),
        ),
      )
      .catch(() => setRepos([]))
  }, [user])
  return repos
}

export const verbs = {
  PushEvent: { en: 'pushed commits to', pt: 'enviou commits para' },
  CreateEvent: { en: 'created', pt: 'criou' },
  WatchEvent: { en: 'starred', pt: 'deu estrela em' },
  PullRequestEvent: { en: 'opened a PR on', pt: 'abriu um PR em' },
  IssuesEvent: { en: 'worked on an issue in', pt: 'mexeu numa issue em' },
  ForkEvent: { en: 'forked', pt: 'fez fork de' },
  PublicEvent: { en: 'published', pt: 'publicou' },
}

export function useGithubActivity(user) {
  const [items, setItems] = useState(null)
  useEffect(() => {
    cachedFetch(`https://api.github.com/users/${user}/events/public?per_page=30`)
      .then((events) =>
        setItems(
          events
            .filter((e) => verbs[e.type])
            .slice(0, 8)
            .map((e) => ({
              id: e.id,
              type: e.type,
              repo: e.repo.name.replace(`${user}/`, ''),
              url: `https://github.com/${e.repo.name}`,
              date: e.created_at,
            })),
        ),
      )
      .catch(() => setItems([]))
  }, [user])
  return items
}

const units = {
  en: [['year', 'years', 31536000], ['month', 'months', 2592000], ['day', 'days', 86400], ['hour', 'hours', 3600], ['minute', 'minutes', 60]],
  pt: [['ano', 'anos', 31536000], ['mês', 'meses', 2592000], ['dia', 'dias', 86400], ['hora', 'horas', 3600], ['minuto', 'minutos', 60]],
}

export function timeAgo(iso, lang = 'en') {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000
  for (const [one, many, secs] of units[lang]) {
    const n = Math.floor(diff / secs)
    if (n >= 1) {
      const word = n > 1 ? many : one
      return lang === 'pt' ? `há ${n} ${word}` : `${n} ${word} ago`
    }
  }
  return lang === 'pt' ? 'agora' : 'just now'
}
