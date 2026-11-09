import { useEffect, useState } from 'react'
import { profile, stats } from '../data.js'
import { useLang } from '../i18n.jsx'
import { useGithubActivity, timeAgo, verbs } from '../useGithub.js'
import Sprite from '../pixel/Sprite.jsx'
import PixelEdge from '../pixel/PixelEdge.jsx'

// Used if the GitHub API does not answer.
const fallback = [
  { id: 'f1', type: 'PushEvent', repo: 'ProductsMicrosservice' },
  { id: 'f2', type: 'PushEvent', repo: 'Calculadora-IMC' },
  { id: 'f3', type: 'PushEvent', repo: 'JARVIS' },
  { id: 'f4', type: 'PushEvent', repo: 'Crud-Hexagonal-JavaSpring' },
]

// Fixed star positions so the sky looks the same on every render.
const stars = Array.from({ length: 34 }, (_, i) => ({
  left: (i * 47) % 100,
  top: (i * 29) % 70,
  delay: (i % 6) * 0.5,
  big: i % 5 === 0,
}))

function QuestLog() {
  const { lang, t } = useLang()
  const live = useGithubActivity(profile.github)
  const items = live && live.length ? live : fallback
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    if (items.length <= 3) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setOffset((o) => (o + 1) % items.length), 3200)
    return () => clearInterval(id)
  }, [items.length])

  const visible = [0, 1, 2].map((i) => items[(offset + i) % items.length]).filter(Boolean)

  return (
    <div className="questlog" aria-live="polite">
      <div className="questlog__head pixel">
        <span className="blink">▶</span> {t.hero.log}
      </div>
      <ul>
        {visible.map((item, i) => (
          <li key={item.id + '-' + offset} style={{ animationDelay: `${i * 60}ms` }}>
            <span className="questlog__plus">+</span>
            <span>
              {verbs[item.type][lang]}{' '}
              {item.url ? (
                <a href={item.url} target="_blank" rel="noreferrer">
                  {item.repo}
                </a>
              ) : (
                <strong>{item.repo}</strong>
              )}
            </span>
            {item.date && <span className="questlog__time">{timeAgo(item.date, lang)}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}

function PlayerCard() {
  const { t } = useLang()
  return (
    <div className="player">
      <div className="player__top">
        <span className="pixel player__tag">{t.hero.player}</span>
        <span className="player__hearts" aria-hidden="true">
          <Sprite name="heart" size={2} />
          <Sprite name="heart" size={2} />
          <Sprite name="heart" size={2} />
        </span>
      </div>
      <div className="player__body">
        <div className="player__avatar">
          <Sprite name="player" size={6} title="Pixel art of Pedro" />
        </div>
        <dl className="player__info">
          <div>
            <dt className="pixel">{t.hero.class}</dt>
            <dd>{t.hero.classValue}</dd>
          </div>
          <div>
            <dt className="pixel">{t.hero.base}</dt>
            <dd>{profile.location}</dd>
          </div>
        </dl>
      </div>
      <ul className="stats">
        {stats.map((s) => (
          <li key={s.label}>
            <span className="pixel">{s.label}</span>
            <span className={`bar bar--${s.color}`} role="img" aria-label={`${s.label}: ${s.value}/10`}>
              {Array.from({ length: 10 }, (_, i) => (
                <i key={i} className={i < s.value ? 'on' : ''} />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Hero() {
  const { t } = useLang()
  return (
    <section className="hero" id="top">
      <div className="sky" aria-hidden="true">
        {stars.map((s, i) => (
          <i
            key={i}
            className={s.big ? 'big' : ''}
            style={{ left: `${s.left}%`, top: `${s.top}%`, animationDelay: `${s.delay}s` }}
          />
        ))}
        <Sprite name="cloud" size={6} className="cloud cloud--a" />
        <Sprite name="cloud" size={4} className="cloud cloud--b" />
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          {profile.available && (
            <span className="badge reveal">
              <span className="dot" /> {t.hero.badge}
            </span>
          )}
          <h1 className="display reveal">
            {t.hero.titleA} <em>{t.hero.titleEm}</em> {t.hero.titleB}
          </h1>
          <p className="lead reveal">{t.hero.lead}</p>
          <div className="ctas reveal">
            <a href="#projects" className="btn btn--yellow">
              <Sprite name="gamepad" size={2} /> {t.hero.ctaPrimary}
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="btn btn--outline-light">
              LinkedIn ↗
            </a>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="btn btn--outline-light">
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="hero__side reveal">
          <Sprite name="coffee" size={4} className="float float--coffee" />
          <Sprite name="coin" size={4} className="float float--coin spin" />
          <Sprite name="sparkle" size={4} className="float float--spark" />
          <PlayerCard />
          <QuestLog />
        </div>
      </div>
      <PixelEdge color="#fff6e6" accent="#19c37d" />
    </section>
  )
}
