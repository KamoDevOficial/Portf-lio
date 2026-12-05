import { useEffect, useRef, useState } from 'react'
import { profile, stats } from '../data.js'
import { useLang } from '../i18n.jsx'
import { useGithubActivity, timeAgo, verbs } from '../useGithub.js'
import useLiquidReveal, { prefersReducedMotion } from '../effects/useLiquidReveal.js'
import Sprite from '../pixel/Sprite.jsx'

// Used if the GitHub API does not answer.
const fallback = [
  { id: 'f1', type: 'PushEvent', repo: 'ProductsMicrosservice' },
  { id: 'f2', type: 'PushEvent', repo: 'Calculadora-IMC' },
  { id: 'f3', type: 'PushEvent', repo: 'JARVIS' },
  { id: 'f4', type: 'PushEvent', repo: 'Crud-Hexagonal-JavaSpring' },
]

// Fixed star positions so the sky looks the same on every render.
const stars = Array.from({ length: 40 }, (_, i) => ({
  left: (i * 47) % 100,
  top: (i * 29) % 90,
  delay: (i % 6) * 0.6,
  big: i % 7 === 0,
}))

// Rotating window over the activity feed. Lives in Hero so both layers stay in sync.
function useQuestLog() {
  const live = useGithubActivity(profile.github)
  const items = live && live.length ? live : fallback
  const [offset, setOffset] = useState(0)
  useEffect(() => {
    if (items.length <= 3 || prefersReducedMotion()) return
    const id = setInterval(() => setOffset((o) => (o + 1) % items.length), 3600)
    return () => clearInterval(id)
  }, [items.length])
  return { offset, visible: [0, 1, 2].map((i) => items[(offset + i) % items.length]).filter(Boolean) }
}

function QuestLog({ log, interactive }) {
  const { lang, t } = useLang()
  return (
    <div className="questlog" data-debug="<QuestLog feed={github} />" aria-live={interactive ? 'polite' : undefined}>
      <p className="questlog__head">
        <span className="questlog__live" /> {t.hero.log}
      </p>
      <ul>
        {log.visible.map((item, i) => (
          <li key={item.id + '-' + log.offset} style={{ animationDelay: `${i * 70}ms` }}>
            <span>
              {verbs[item.type][lang]}{' '}
              {item.url && interactive ? (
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
    <div className="player" data-debug="<PlayerCard hp={3} />">
      <div className="player__top">
        <span className="pixel player__tag">{t.hero.player}</span>
        <span className="player__hearts" aria-hidden="true">
          <Sprite name="heart" size={2} />
          <Sprite name="heart" size={2} />
          <Sprite name="heart" size={2} />
        </span>
      </div>
      <div className="player__body">
        <div className="player__avatar" data-debug="sprite 16×16">
          <Sprite name="player" size={5} title="Pixel art of Pedro" />
        </div>
        <dl className="player__info">
          <div>
            <dt>{t.hero.class}</dt>
            <dd>{t.hero.classValue}</dd>
          </div>
          <div>
            <dt>{t.hero.base}</dt>
            <dd>{profile.location}</dd>
          </div>
        </dl>
      </div>
      <ul className="stats">
        {stats.map((s) => (
          <li key={s.label}>
            <span>{s.label}</span>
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

// Rendered twice: once normally, once as the "debug layer" the cursor reveals.
// Both copies share the exact same layout; only colors and annotations change.
function HeroContent({ log, debug = false }) {
  const { t } = useLang()
  const tab = debug ? -1 : undefined
  return (
    <div className="container hero__grid">
      <div className="hero__copy">
        {profile.available && (
          <span className="badge" data-debug="status: available">
            <span className="dot" /> {t.hero.badge}
          </span>
        )}
        <h1 className="display" data-debug="<h1> Bricolage 800">
          {t.hero.title}
        </h1>
        <p className="lead" data-debug="<p> max 54ch">
          {t.hero.lead}
        </p>
        <div className="ctas" data-debug="<Actions />">
          <a href="#projects" className="btn btn--gold" tabIndex={tab}>
            <Sprite name="gamepad" size={2} /> {t.hero.ctaPrimary}
          </a>
          <a href="#contact" className="btn btn--ghost" tabIndex={tab}>
            {t.hero.ctaSecondary}
          </a>
          <span className="hero__social">
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" tabIndex={tab}>
              GitHub
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" tabIndex={tab}>
              LinkedIn
            </a>
          </span>
        </div>
      </div>

      <div className="hero__side">
        <PlayerCard />
        <QuestLog log={log} interactive={!debug} />
      </div>
    </div>
  )
}

export default function Hero() {
  const { t } = useLang()
  const host = useRef(null)
  const layer = useRef(null)
  const log = useQuestLog()
  const [enabled] = useState(() => !prefersReducedMotion())
  useLiquidReveal(host, layer, { enabled })

  return (
    <section className="hero" id="top" ref={host}>
      <div className="sky" aria-hidden="true">
        {stars.map((s, i) => (
          <i
            key={i}
            className={s.big ? 'big' : ''}
            style={{ left: `${s.left}%`, top: `${s.top}%`, animationDelay: `${s.delay}s` }}
          />
        ))}
      </div>

      <div className="hero__layer">
        <HeroContent log={log} />
      </div>

      <div className="hero__layer hero__layer--debug" ref={layer} aria-hidden="true" inert>
        <span className="hero__debug-tag pixel">● {t.hero.debug} · 60 fps</span>
        <HeroContent log={log} debug />
      </div>

      {enabled && (
        <p className="hero__hint" aria-hidden="true">
          <Sprite name="cursor" size={2} /> {t.hero.hint}
        </p>
      )}
    </section>
  )
}
