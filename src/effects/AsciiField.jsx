import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from './useLiquidReveal.js'

// A quiet field of code characters behind the whole page. Columns drift slowly downward,
// the field is denser on the right, and characters near the cursor light up.
const CHARS = '{}()[];=<>+-*/&|!?:.#@$%01'
const CW = 11
const CH = 17
const FPS = 20

// Cheap deterministic hash and smooth value noise.
const hash = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}
const smooth = (t) => t * t * (3 - 2 * t)
function noise(x, y) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const xf = smooth(x - xi)
  const yf = smooth(y - yi)
  const a = hash(xi, yi)
  const b = hash(xi + 1, yi)
  const c = hash(xi, yi + 1)
  const d = hash(xi + 1, yi + 1)
  return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf
}

export default function AsciiField() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const calm = prefersReducedMotion()
    let W = 0
    let H = 0
    let cols = 0
    let rows = 0
    let speeds = []
    let raf = 0
    let last = 0
    const mouse = { x: -999, y: -999 }

    const resize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
      cols = Math.ceil(W / CW)
      rows = Math.ceil(H / CH)
      speeds = Array.from({ length: cols }, (_, i) => 0.25 + hash(i, 7) * 0.9)
      ctx.font = `500 12px 'JetBrains Mono', monospace`
      ctx.textBaseline = 'top'
      if (calm) draw(0)
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, W, H)
      // Narrow screens put text over the whole field, so keep it fainter there.
      const dim = W < 760 ? 0.6 : 1
      const tick = Math.floor(t / 400)
      for (let c = 0; c < cols; c++) {
        const x = c * CW
        // Denser toward the right edge, never fully empty on the left.
        const bias = 0.35 + 0.65 * smooth(Math.min(1, Math.max(0, (x / W - 0.15) / 0.85)))
        const drift = (t / 1000) * speeds[c]
        for (let r = 0; r < rows; r++) {
          const y = r * CH
          const n = noise(c * 0.18, r * 0.09 - drift) * bias
          const dx = x - mouse.x
          const dy = y - mouse.y
          const near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 170)
          const v = n - 0.42 + near * 0.45
          if (v <= 0) continue
          const alpha = Math.min(0.4, v * 0.45 + near * 0.3) * dim
          if (alpha < 0.03) continue
          ctx.fillStyle = near > 0.15 ? `rgba(160,220,130,${alpha})` : `rgba(230,232,238,${alpha})`
          ctx.fillText(CHARS[Math.floor(hash(c, r + tick) * CHARS.length)], x, y)
        }
      }
    }

    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (now - last < 1000 / FPS) return
      last = now
      draw(now)
    }

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !calm) raf = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener('resize', resize)
    if (!calm) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('visibilitychange', onVis)
      raf = requestAnimationFrame(loop)
    }
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas className="ascii" ref={ref} aria-hidden="true" />
}
