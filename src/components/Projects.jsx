import { useCallback, useEffect, useRef, useState } from 'react'
import { projects, profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import { prefersReducedMotion } from '../effects/useLiquidReveal.js'
import Sprite from '../pixel/Sprite.jsx'

const N = projects.length
const STEP = 360 / N
const mod = (n, m) => ((n % m) + m) % m

function Face({ project }) {
  if (project.image) {
    return (
      <div className={`cyl__visual cyl__visual--img fit-${project.imageFit || 'cover'}`}>
        <img src={project.image} alt="" loading="lazy" draggable="false" />
      </div>
    )
  }
  return (
    <div className="cyl__visual">
      <Sprite name={project.sprite || 'chip'} size={6} />
      <code>{project.snippet}</code>
    </div>
  )
}

// Cylinder carousel: cards sit on the wall of a 3D cylinder. Drag spins it with inertia,
// release snaps to the nearest card. The DOM is updated directly each frame for smoothness.
function useCylinder(stageRef, ringRef, cardRefs, onActive) {
  const state = useRef({ rot: 0, vel: 0, target: 0, drag: null, raf: 0, radius: 400, moved: 0 })

  const render = useCallback(() => {
    const s = state.current
    const ring = ringRef.current
    if (!ring) return
    ring.style.transform = `translateZ(${-s.radius}px) rotateY(${s.rot}deg)`
    cardRefs.current.forEach((card, i) => {
      if (!card) return
      const facing = Math.cos(((i * STEP + s.rot) * Math.PI) / 180)
      card.style.setProperty('--facing', facing.toFixed(3))
    })
    onActive(mod(Math.round(-s.rot / STEP), N))
  }, [ringRef, cardRefs, onActive])

  const animate = useCallback(() => {
    const s = state.current
    cancelAnimationFrame(s.raf)
    const reduce = prefersReducedMotion()
    const loop = () => {
      if (s.drag) return
      if (Math.abs(s.vel) > 0.15) {
        // Coasting after a throw.
        s.rot += s.vel
        s.vel *= 0.93
        s.target = Math.round(s.rot / STEP) * STEP
      } else {
        s.vel = 0
        const diff = s.target - s.rot
        if (Math.abs(diff) < 0.05 || reduce) {
          s.rot = s.target
          render()
          return
        }
        s.rot += diff * 0.14
      }
      render()
      s.raf = requestAnimationFrame(loop)
    }
    loop()
  }, [render])

  const goTo = useCallback(
    (index) => {
      const s = state.current
      const current = Math.round(-s.rot / STEP)
      let delta = mod(index, N) - mod(current, N)
      if (delta > N / 2) delta -= N
      if (delta < -N / 2) delta += N
      s.vel = 0
      s.target = -(current + delta) * STEP
      animate()
    },
    [animate],
  )

  const step = useCallback(
    (dir) => {
      const s = state.current
      s.vel = 0
      s.target = Math.round(s.target / STEP) * STEP - dir * STEP
      animate()
    },
    [animate],
  )

  // Radius follows the card width so the cylinder never has gaps or overlaps.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const measure = () => {
      const w = Math.max(210, Math.min(320, stage.clientWidth * 0.34))
      stage.style.setProperty('--card-w', `${w}px`)
      const s = state.current
      s.radius = (w / 2 / Math.tan(Math.PI / N)) * 1.12
      cardRefs.current.forEach((card, i) => {
        if (card) card.style.transform = `rotateY(${i * STEP}deg) translateZ(${s.radius}px)`
      })
      render()
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(stage)
    return () => ro.disconnect()
  }, [stageRef, cardRefs, render])

  // Pointer drag with velocity tracking.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const s = state.current
    const down = (e) => {
      if (e.button !== 0) return
      cancelAnimationFrame(s.raf)
      s.drag = { x: e.clientX, t: performance.now() }
      s.moved = 0
      s.vel = 0
      stage.classList.add('is-dragging')
    }
    const move = (e) => {
      if (!s.drag) return
      const dx = e.clientX - s.drag.x
      const now = performance.now()
      const dt = Math.max(1, now - s.drag.t)
      const deg = dx * 0.28
      s.rot += deg
      s.vel = (deg / dt) * 16
      s.moved += Math.abs(dx)
      s.drag = { x: e.clientX, t: now }
      if (s.moved > 6 && !stage.hasPointerCapture(e.pointerId)) stage.setPointerCapture(e.pointerId)
      render()
    }
    const up = () => {
      if (!s.drag) return
      s.drag = null
      stage.classList.remove('is-dragging')
      s.vel = Math.max(-14, Math.min(14, s.vel))
      s.target = Math.round(s.rot / STEP) * STEP
      animate()
    }
    const wheel = (e) => {
      // Only horizontal scroll (trackpads), so vertical page scrolling is never hijacked.
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      s.vel = 0
      s.rot -= e.deltaX * 0.2
      s.target = Math.round(s.rot / STEP) * STEP
      clearTimeout(s.wheelEnd)
      render()
      s.wheelEnd = setTimeout(animate, 120)
    }
    stage.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    stage.addEventListener('wheel', wheel, { passive: false })
    return () => {
      cancelAnimationFrame(s.raf)
      stage.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      stage.removeEventListener('wheel', wheel)
    }
  }, [stageRef, render, animate])

  return { goTo, step, wasDrag: () => state.current.moved > 6 }
}

export default function Projects() {
  const { t, tr } = useLang()
  const stage = useRef(null)
  const ring = useRef(null)
  const cards = useRef([])
  const [active, setActive] = useState(0)
  const { goTo, step, wasDrag } = useCylinder(stage, ring, cards, setActive)
  const p = projects[active]

  const onKey = (e) => {
    if (e.key === 'ArrowRight') step(1)
    else if (e.key === 'ArrowLeft') step(-1)
    else return
    e.preventDefault()
  }

  return (
    <section className="section section--alt" id="projects">
      <div className="container">
        <div className="section__head section__head--split">
          <div>
            <p className="kicker">{t.projects.kicker}</p>
            <h2 className="h2">{t.projects.title}</h2>
          </div>
          <a className="btn btn--ghost" href={profile.githubUrl} target="_blank" rel="noreferrer">
            {t.projects.all} ↗
          </a>
        </div>
      </div>

      <div
        className="cyl"
        ref={stage}
        tabIndex={0}
        onKeyDown={onKey}
        role="region"
        aria-roledescription="carousel"
        aria-label={`${t.projects.kicker}: ${t.projects.hint}`}
      >
        <div className="cyl__ring" ref={ring}>
          {projects.map((proj, i) => (
            <button
              key={proj.repo}
              ref={(el) => (cards.current[i] = el)}
              className={`cyl__card tone--${proj.color} ${i === active ? 'is-active' : ''}`}
              onClick={() => !wasDrag() && goTo(i)}
              tabIndex={-1}
              aria-hidden={i !== active}
            >
              <Face project={proj} />
              <span className="cyl__name">{proj.name}</span>
            </button>
          ))}
        </div>
        <div className="cyl__floor" aria-hidden="true" />
      </div>

      <div className="container">
        <div className="cyl__controls">
          <button className="cyl__arrow" onClick={() => step(-1)} aria-label={t.projects.prev}>
            ←
          </button>
          <div className="cyl__detail" key={active} aria-live="polite">
            <span className="cyl__count pixel">
              Lv. {String(active + 1).padStart(2, '0')} <span className="muted">{t.projects.of} {String(N).padStart(2, '0')}</span>
            </span>
            <h3>{p.name}</h3>
            <p>{tr(p.description)}</p>
            <div className="cyl__meta">
              <ul className="tags">
                {p.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <a className="btn btn--gold btn--sm" href={`${profile.githubUrl}/${p.repo}`} target="_blank" rel="noreferrer">
                {t.projects.open} ↗
              </a>
            </div>
          </div>
          <button className="cyl__arrow" onClick={() => step(1)} aria-label={t.projects.next}>
            →
          </button>
        </div>
        <p className="cyl__hint muted">{t.projects.hint}</p>
      </div>
    </section>
  )
}
