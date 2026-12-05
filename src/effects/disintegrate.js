// Particle disintegration.
// Rasterizes an element's text and surface into a canvas, then scatters it as pixel
// particles that sweep away from left to right. The real element is hidden underneath with
// a matching mask sweep, so the hand-off is seamless.
const CELL = 3

function rasterize(el, rect, ctx) {
  const style = getComputedStyle(el)
  // Surface: background and border, so the row itself breaks apart too.
  const bg = style.backgroundColor
  if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, rect.width, rect.height)
  }
  const bw = parseFloat(style.borderBottomWidth)
  if (bw) {
    ctx.fillStyle = style.borderBottomColor
    ctx.fillRect(0, rect.height - bw, rect.width, bw)
  }
  // Text: draw each text node with its own computed font and color, clipped to its parent.
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  let node
  while ((node = walker.nextNode())) {
    const text = node.textContent.trim()
    if (!text) continue
    const parent = node.parentElement
    const ps = getComputedStyle(parent)
    range.selectNodeContents(node)
    const r = range.getBoundingClientRect()
    const pr = parent.getBoundingClientRect()
    if (!r.width) continue
    ctx.save()
    ctx.beginPath()
    ctx.rect(pr.left - rect.left, pr.top - rect.top, pr.width, pr.height)
    ctx.clip()
    ctx.font = `${ps.fontStyle} ${ps.fontWeight} ${ps.fontSize} ${ps.fontFamily}`
    ctx.fillStyle = ps.color
    ctx.textBaseline = 'middle'
    ctx.fillText(text, r.left - rect.left, r.top - rect.top + r.height / 2)
    ctx.restore()
  }
  // Small marks such as language dots.
  el.querySelectorAll('i').forEach((dot) => {
    const r = dot.getBoundingClientRect()
    ctx.fillStyle = getComputedStyle(dot).backgroundColor
    ctx.fillRect(r.left - rect.left, r.top - rect.top, r.width, r.height)
  })
}

export function disintegrate(el, { duration = 1100 } = {}) {
  return new Promise((resolve) => {
    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return resolve()
    const dpr = 1
    const src = document.createElement('canvas')
    src.width = Math.ceil(rect.width)
    src.height = Math.ceil(rect.height)
    const sctx = src.getContext('2d')
    rasterize(el, rect, sctx)
    const data = sctx.getImageData(0, 0, src.width, src.height).data

    // One particle per opaque cell.
    const particles = []
    for (let y = 0; y < src.height; y += CELL) {
      for (let x = 0; x < src.width; x += CELL) {
        const i = (y * src.width + x) * 4
        if (data[i + 3] < 40) continue
        particles.push({
          x,
          y,
          c: `rgba(${data[i]},${data[i + 1]},${data[i + 2]},${data[i + 3] / 255})`,
          vx: 0.6 + Math.random() * 2.2,
          vy: -0.8 - Math.random() * 1.4,
          // The sweep: particles further right leave later.
          delay: (x / src.width) * 0.55 + Math.random() * 0.12,
        })
      }
    }

    const pad = 160
    const canvas = document.createElement('canvas')
    canvas.className = 'dust-canvas'
    canvas.width = (src.width + pad * 2) * dpr
    canvas.height = (src.height + pad * 2) * dpr
    Object.assign(canvas.style, {
      position: 'fixed',
      left: `${rect.left - pad}px`,
      top: `${rect.top - pad}px`,
      width: `${src.width + pad * 2}px`,
      height: `${src.height + pad * 2}px`,
      pointerEvents: 'none',
      zIndex: 60,
    })
    document.body.appendChild(canvas)
    const ctx = canvas.getContext('2d')

    const t0 = performance.now()
    const scrollY0 = window.scrollY
    const frame = (now) => {
      const t = (now - t0) / duration
      // Keep the canvas glued to the page if the user scrolls mid-animation.
      canvas.style.transform = `translateY(${scrollY0 - window.scrollY}px)`
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const p of particles) {
        const local = Math.max(0, (t - p.delay) / (1 - p.delay * 0.6))
        if (local <= 0) {
          ctx.fillStyle = p.c
          ctx.fillRect(p.x + pad, p.y + pad, CELL, CELL)
          continue
        }
        if (local >= 1) continue
        const e = local * local
        const px = p.x + pad + p.vx * e * 90 + Math.sin(local * 9 + p.y) * 4
        const py = p.y + pad + p.vy * e * 70
        ctx.globalAlpha = 1 - local
        ctx.fillStyle = p.c
        ctx.fillRect(px, py, CELL, CELL)
        ctx.globalAlpha = 1
      }
      if (t < 1.25) requestAnimationFrame(frame)
      else {
        canvas.remove()
        resolve()
      }
    }
    // Hide the real element right away: the canvas copy takes its place.
    el.style.visibility = 'hidden'
    requestAnimationFrame(frame)
  })
}
