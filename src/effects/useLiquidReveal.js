import { useEffect } from 'react'

// Liquid cursor reveal.
// The pointer leaves a trail of "blobs". Every frame we sample a metaball field on a coarse
// grid and turn the cells above the threshold into a clip-path for the hidden layer.
// The coarse grid gives the liquid a pixel-art edge, on purpose.
const DEFAULT_CELL = 10 // px per field cell
const MAX_POINTS = 28

export default function useLiquidReveal(hostRef, layerRef, { enabled = true, cell = DEFAULT_CELL, introDelay = 900 } = {}) {
  useEffect(() => {
    const host = hostRef.current
    const layer = layerRef.current
    if (!host || !layer) return
    const empty = 'inset(0 0 100% 0)'
    layer.style.clipPath = empty
    if (!enabled) return

    let points = []
    let raf = 0
    let last = null
    let visible = true

    const add = (x, y, r, life = 1) => {
      points.push({ x, y, r, life })
      if (points.length > MAX_POINTS) points.shift()
      if (!raf && visible) raf = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      // The host may be scaled by a scroll transform: map screen pixels back to its own box.
      const rect = host.getBoundingClientRect()
      const x = ((e.clientX - rect.left) * host.clientWidth) / rect.width
      const y = ((e.clientY - rect.top) * host.clientHeight) / rect.height
      // Faster movement makes bigger drops, and we fill the gap so fast swipes stay continuous.
      if (last) {
        const dx = x - last.x
        const dy = y - last.y
        const dist = Math.hypot(dx, dy)
        const steps = Math.min(5, Math.floor(dist / 30))
        for (let i = 1; i <= steps; i++) add(last.x + (dx * i) / (steps + 1), last.y + (dy * i) / (steps + 1), 30, 0.8)
        add(x, y, Math.min(70, 40 + dist * 0.4))
      } else {
        add(x, y, 48)
      }
      last = { x, y }
    }
    const onLeave = () => (last = null)

    const tick = () => {
      raf = 0
      const w = host.clientWidth
      const h = host.clientHeight
      for (const p of points) {
        p.life -= 0.022
        p.r *= 0.992
      }
      points = points.filter((p) => p.life > 0)
      if (!points.length) {
        layer.style.clipPath = empty
        return
      }

      // Only scan the bounding box of the live points.
      let minX = w, minY = h, maxX = 0, maxY = 0
      for (const p of points) {
        const reach = p.r * 1.6
        minX = Math.min(minX, p.x - reach)
        minY = Math.min(minY, p.y - reach)
        maxX = Math.max(maxX, p.x + reach)
        maxY = Math.max(maxY, p.y + reach)
      }
      const c0 = Math.max(0, Math.floor(minX / cell))
      const c1 = Math.min(Math.ceil(w / cell), Math.ceil(maxX / cell))
      const r0 = Math.max(0, Math.floor(minY / cell))
      const r1 = Math.min(Math.ceil(h / cell), Math.ceil(maxY / cell))

      let d = ''
      for (let row = r0; row < r1; row++) {
        const cy = row * cell + cell / 2
        let runStart = -1
        for (let col = c0; col <= c1; col++) {
          let on = false
          if (col < c1) {
            const cx = col * cell + cell / 2
            let f = 0
            for (const p of points) {
              const dx = cx - p.x
              const dy = cy - p.y
              const rr = p.r * p.r * p.life * p.life
              f += rr / (dx * dx + dy * dy + 1)
              if (f >= 1) break
            }
            on = f >= 1
          }
          if (on && runStart < 0) runStart = col
          if (!on && runStart >= 0) {
            d += `M${runStart * cell} ${row * cell}h${(col - runStart) * cell}v${cell}h${-(col - runStart) * cell}z`
            runStart = -1
          }
        }
      }
      layer.style.clipPath = d ? `path('${d}')` : empty
      raf = requestAnimationFrame(tick)
    }

    // One scripted sweep on load so people discover the effect without being told.
    const intro = []
    const startIntro = setTimeout(() => {
      const w = host.clientWidth
      const h = host.clientHeight
      const n = 22
      for (let i = 0; i < n; i++) {
        intro.push(
          setTimeout(() => {
            const t = i / (n - 1)
            add(w * (0.15 + t * 0.7), h * (0.5 + Math.sin(t * Math.PI * 2) * 0.12), Math.max(34, w * 0.09), 1)
          }, i * 28),
        )
      }
    }, introDelay)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!visible && raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    })
    io.observe(host)

    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    return () => {
      clearTimeout(startIntro)
      intro.forEach(clearTimeout)
      io.disconnect()
      cancelAnimationFrame(raf)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
    }
  }, [hostRef, layerRef, enabled, cell, introDelay])
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
