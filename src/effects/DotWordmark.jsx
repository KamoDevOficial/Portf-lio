import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from './useLiquidReveal.js'

// The footer wordmark drawn as a grid of dots, like an enlarged sprite.
// Dots near the cursor are pushed away and spring back.
export default function DotWordmark({ text = 'kamoda' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const calm = prefersReducedMotion()
    let dots = []
    let raf = 0
    let W = 0
    let H = 0
    let step = 8
    const mouse = { x: -999, y: -999, in: false }
    let alive = true

    const build = async () => {
      await document.fonts.ready
      if (!alive) return
      W = canvas.clientWidth
      step = W < 600 ? 5 : 8
      // Size the text so it fills the width, then sample it on the dot grid.
      const off = document.createElement('canvas')
      const octx = off.getContext('2d')
      let size = 200
      octx.font = `800 ${size}px Archivo, sans-serif`
      size = Math.floor((size * W * 0.98) / octx.measureText(text).width)
      H = Math.ceil(size * 0.82)
      off.width = W
      off.height = H
      octx.font = `800 ${size}px Archivo, sans-serif`
      octx.textBaseline = 'alphabetic'
      octx.fillStyle = '#fff'
      const tw = octx.measureText(text).width
      octx.fillText(text, (W - tw) / 2, H * 0.97)
      const data = octx.getImageData(0, 0, W, H).data
      dots = []
      for (let y = step / 2; y < H; y += step) {
        for (let x = step / 2; x < W; x += step) {
          if (data[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] > 128) dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 })
        }
      }
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = W * dpr
      canvas.height = H * dpr
      canvas.style.height = `${H}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      ctx.fillStyle = '#ebe8df'
      const r = step * 0.34
      ctx.beginPath()
      for (const d of dots) {
        ctx.moveTo(d.x + r, d.y)
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2)
      }
      ctx.fill()
    }

    const tick = () => {
      raf = 0
      let moving = false
      for (const d of dots) {
        if (mouse.in) {
          const dx = d.x - mouse.x
          const dy = d.y - mouse.y
          const dist = Math.sqrt(dx * dx + dy * dy) || 1
          if (dist < 70) {
            const f = (1 - dist / 70) * 2.2
            d.vx += (dx / dist) * f
            d.vy += (dy / dist) * f
          }
        }
        d.vx += (d.ox - d.x) * 0.08
        d.vy += (d.oy - d.y) * 0.08
        d.vx *= 0.82
        d.vy *= 0.82
        d.x += d.vx
        d.y += d.vy
        if (Math.abs(d.vx) + Math.abs(d.vy) > 0.02 || Math.abs(d.x - d.ox) > 0.1) moving = true
      }
      draw()
      if (moving || mouse.in) raf = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      mouse.in = true
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onLeave = () => {
      mouse.in = false
    }

    build()
    const ro = new ResizeObserver(() => build())
    ro.observe(canvas)
    if (!calm) {
      canvas.addEventListener('pointermove', onMove)
      canvas.addEventListener('pointerleave', onLeave)
    }
    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [text])

  return <canvas className="dots" ref={ref} role="img" aria-label={text} />
}
