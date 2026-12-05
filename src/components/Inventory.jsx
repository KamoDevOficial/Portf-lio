import { useEffect, useRef, useState } from 'react'
import { stack } from '../data.js'
import { useLang } from '../i18n.jsx'
import { prefersReducedMotion } from '../effects/useLiquidReveal.js'
import Sprite from '../pixel/Sprite.jsx'

const tones = ['orange', 'blue', 'green', 'pink']
const items = stack.flatMap((g, gi) => g.items.map((label) => ({ label, group: gi, sprite: g.sprite })))

const GRAVITY = 0.55
const AIR = 0.995
const FLOOR_FRICTION = 0.86
const BOUNCE = 0.38

// Object click momentum: every skill is a physical item in a loot box.
// Click an item to kick it (the kick comes from where you clicked), drag to throw,
// click empty space to send a shockwave. Boxes collide with each other and the walls.
function usePhysics(boxRef, elRefs, enabled) {
  const world = useRef({ bodies: [], raf: 0, drag: null, sleeping: false })

  useEffect(() => {
    if (!enabled) return
    const box = boxRef.current
    const w = world.current
    let W = box.clientWidth
    let H = box.clientHeight

    // Drop items in rows from above so they fall into a pile on load.
    w.bodies = elRefs.current.map((el, i) => {
      const bw = el.offsetWidth
      const bh = el.offsetHeight
      return {
        el,
        w: bw,
        h: bh,
        x: 16 + ((i * 137) % Math.max(1, W - bw - 32)),
        y: -bh - (i % 6) * 70 - Math.floor(i / 6) * 40,
        vx: ((i % 5) - 2) * 0.6,
        vy: 0,
        a: ((i % 7) - 3) * 4,
        va: 0,
      }
    })

    w.bodies.forEach((b) => (b.el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`))

    const wake = () => {
      if (!w.raf) w.raf = requestAnimationFrame(step)
    }

    const step = () => {
      w.raf = 0
      const B = w.bodies
      let energy = 0
      for (const b of B) {
        if (w.drag?.body === b) continue
        b.vy += GRAVITY
        b.vx *= AIR
        b.vy *= AIR
        b.x += b.vx
        b.y += b.vy
        b.va *= 0.94
        b.a += b.va
        b.a *= 0.96 // items settle back upright
        if (b.x < 0) (b.x = 0), (b.vx = -b.vx * BOUNCE)
        if (b.x + b.w > W) (b.x = W - b.w), (b.vx = -b.vx * BOUNCE)
        if (b.y + b.h > H) {
          b.y = H - b.h
          b.vy = -b.vy * BOUNCE
          if (Math.abs(b.vy) < 1) b.vy = 0
          b.vx *= FLOOR_FRICTION
        }
      }
      // Axis-aligned box collisions, resolved along the shallowest overlap.
      for (let iter = 0; iter < 6; iter++) {
        for (let i = 0; i < B.length; i++) {
          for (let j = i + 1; j < B.length; j++) {
            const a = B[i]
            const b = B[j]
            const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)
            const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y)
            if (ox <= 0 || oy <= 0) continue
            const aFixed = w.drag?.body === a
            const bFixed = w.drag?.body === b
            const ka = aFixed ? 0 : bFixed ? 1 : 0.5
            const kb = bFixed ? 0 : aFixed ? 1 : 0.5
            if (ox < oy) {
              const s = a.x < b.x ? -1 : 1
              a.x += s * ox * ka
              b.x -= s * ox * kb
              const v = (a.vx + b.vx) / 2
              if (!aFixed) a.vx = v + (a.vx - v) * -BOUNCE
              if (!bFixed) b.vx = v + (b.vx - v) * -BOUNCE
            } else {
              const s = a.y < b.y ? -1 : 1
              a.y += s * oy * ka
              b.y -= s * oy * kb
              const v = (a.vy + b.vy) / 2
              if (!aFixed) a.vy = v + (a.vy - v) * -BOUNCE
              if (!bFixed) b.vy = v + (b.vy - v) * -BOUNCE
              // Resting on something: share its friction.
              const top = s < 0 ? a : b
              top.vx *= 0.9
            }
          }
        }
      }
      for (const b of B) {
        b.x = Math.max(0, Math.min(W - b.w, b.x))
        b.y = Math.min(H - b.h, b.y)
        energy += Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.va) + Math.abs(b.a) * 0.2
        b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.a.toFixed(1)}deg)`
      }
      // Sleep when everything is still; any interaction wakes the world again.
      if (energy > 0.4 || w.drag) wake()
    }

    const local = (e) => {
      const r = box.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const hit = (p) => w.bodies.find((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h)

    const down = (e) => {
      if (e.button !== 0) return
      const p = local(e)
      const body = hit(p)
      if (body) {
        w.drag = { body, ox: p.x - body.x, oy: p.y - body.y, start: p, last: p, t: performance.now(), moved: 0 }
        box.setPointerCapture(e.pointerId)
        body.el.classList.add('is-held')
      } else {
        // Shockwave from an empty spot.
        for (const b of w.bodies) {
          const dx = b.x + b.w / 2 - p.x
          const dy = b.y + b.h / 2 - p.y
          const d = Math.hypot(dx, dy) || 1
          const f = Math.max(0, 1 - d / 320) * 16
          b.vx += (dx / d) * f
          b.vy += (dy / d) * f - f * 0.4
          b.va += (Math.random() - 0.5) * f
        }
        const ring = document.createElement('span')
        ring.className = 'loot__wave'
        ring.style.left = `${p.x}px`
        ring.style.top = `${p.y}px`
        box.appendChild(ring)
        setTimeout(() => ring.remove(), 600)
      }
      wake()
    }
    const move = (e) => {
      const d = w.drag
      if (!d) return
      const p = local(e)
      const now = performance.now()
      const dt = Math.max(1, now - d.t)
      d.body.vx = ((p.x - d.last.x) / dt) * 16
      d.body.vy = ((p.y - d.last.y) / dt) * 16
      d.body.x = p.x - d.ox
      d.body.y = p.y - d.oy
      d.moved += Math.hypot(p.x - d.last.x, p.y - d.last.y)
      d.last = p
      d.t = now
      wake()
    }
    const up = () => {
      const d = w.drag
      if (!d) return
      const b = d.body
      b.el.classList.remove('is-held')
      if (d.moved < 6) {
        // A click: kick away from the clicked point, mostly upward, with spin.
        const rel = d.ox / b.w - 0.5
        b.vx = -rel * 18 + (Math.random() - 0.5) * 3
        b.vy = -14 - Math.random() * 5
        b.va = rel * -26
      } else {
        b.vx = Math.max(-40, Math.min(40, b.vx))
        b.vy = Math.max(-40, Math.min(40, b.vy))
        b.va = b.vx * 0.8
      }
      w.drag = null
      wake()
    }

    const ro = new ResizeObserver(() => {
      W = box.clientWidth
      H = box.clientHeight
      wake()
    })
    ro.observe(box)

    // Only start falling once the box is on screen, so the drop is actually seen.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          box.classList.add('is-live')
          wake()
          io.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    io.observe(box)

    box.addEventListener('pointerdown', down)
    box.addEventListener('pointermove', move)
    box.addEventListener('pointerup', up)
    box.addEventListener('pointercancel', up)
    w.wake = wake
    return () => {
      cancelAnimationFrame(w.raf)
      w.raf = 0
      ro.disconnect()
      io.disconnect()
      box.removeEventListener('pointerdown', down)
      box.removeEventListener('pointermove', move)
      box.removeEventListener('pointerup', up)
      box.removeEventListener('pointercancel', up)
    }
  }, [boxRef, elRefs, enabled])

  // Launch every item of one category.
  const shake = (group) => {
    const w = world.current
    w.bodies.forEach((b, i) => {
      if (items[i].group !== group) return
      b.vy = -12 - Math.random() * 8
      b.vx = (Math.random() - 0.5) * 16
      b.va = (Math.random() - 0.5) * 30
    })
    w.wake?.()
  }

  // Put everything back in tidy rows.
  const tidy = () => {
    const w = world.current
    const W = boxRef.current.clientWidth
    let x = 12
    let y = 12
    let rowH = 0
    w.bodies.forEach((b) => {
      if (x + b.w > W - 12) {
        x = 12
        y += rowH + 10
        rowH = 0
      }
      b.x = x
      b.y = y - 260
      b.vx = 0
      b.vy = 0
      b.a = 0
      x += b.w + 10
      rowH = Math.max(rowH, b.h)
    })
    w.wake?.()
  }

  return { shake, tidy }
}

export default function Inventory() {
  const { t, tr } = useLang()
  const box = useRef(null)
  const els = useRef([])
  const [enabled] = useState(() => !prefersReducedMotion())
  const { shake, tidy } = usePhysics(box, els, enabled)

  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section__head section__head--split">
          <div>
            <p className="kicker">{t.skills.kicker}</p>
            <h2 className="h2">{t.skills.title}</h2>
          </div>
          <p className="muted section__note">{enabled ? t.skills.hint : null}</p>
        </div>

        <div className="loot-wrap">
          <div className="loot__legend">
            {stack.map((g, gi) => (
              <button key={gi} className={`legend tone--${tones[gi]}`} onClick={() => shake(gi)} disabled={!enabled}>
                <Sprite name={g.sprite} size={2} /> {tr(g.group)}
                <span className="legend__count">{g.items.length}</span>
              </button>
            ))}
            {enabled && (
              <button className="legend legend--plain" onClick={tidy}>
                ⇵ {t.skills.reset}
              </button>
            )}
          </div>

          <ul className={`loot ${enabled ? 'loot--physics' : 'loot--static'}`} ref={box} aria-label={t.skills.title}>
            {items.map((item, i) => (
              <li key={item.label} ref={(el) => (els.current[i] = el)} className={`item tone--${tones[item.group]}`}>
                <Sprite name={item.sprite} size={2} />
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
