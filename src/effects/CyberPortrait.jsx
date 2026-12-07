import { useEffect, useRef, useState } from 'react'
import useLiquidReveal, { prefersReducedMotion } from './useLiquidReveal.js'

// The portrait photo, keyed off its blue backdrop in the browser, with a cybernetic version
// generated from it: duotone skin, neon edges, circuit traces, plate seams and a glowing eye.
// Layers: base cut-out · cyber again (revealed by a scanning band) · cyber (revealed by the
// liquid cursor) · an animated wireframe dome over the head.
//
// CROP is the square taken from the source photo, in its own pixels (it runs a little past the
// photo's left and right edges; that strip is filled with backdrop blue and keyed out). CIRCLE
// is a round frame that fades the shoulders. Drawing coordinates below use a 428-unit design
// space over CROP.
const CROP = { x: -34, y: 58, size: 910 }
const CIRCLE = { x: 421, y: 569, r: 549 }
const BACKDROP = 'rgb(28, 62, 214)'
const S = CROP.size // working size
const U = 428 // design units
const N = 900 // canvas size
const EYE_L = [203, 139]
const EYE_R = [265, 137]

const hash = (n) => {
  const s = Math.sin(n * 91.3458) * 47453.5453
  return s - Math.floor(s)
}
const ease = (v) => {
  const f = Math.min(1, Math.max(0, v))
  return f * f * (3 - 2 * f)
}

function cutout(img) {
  const c = document.createElement('canvas')
  c.width = c.height = S
  const ctx = c.getContext('2d', { willReadFrequently: true })
  ctx.fillStyle = BACKDROP
  ctx.fillRect(0, 0, S, S)
  ctx.drawImage(img, CROP.x, CROP.y, S, S, 0, 0, S, S)
  const im = ctx.getImageData(0, 0, S, S)
  const d = im.data
  const mask = new Float32Array(S * S).fill(1)
  const cx = CIRCLE.x - CROP.x
  const cy = CIRCLE.y - CROP.y
  const blue = (i) => {
    const r = d[i * 4]
    const g = d[i * 4 + 1]
    const b = d[i * 4 + 2]
    return b > 60 && b - Math.max(r, g) > 38
  }
  // Outside the round frame goes away.
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) if (Math.hypot(x - cx, y - cy) > CIRCLE.r - 3) mask[y * S + x] = 0
  // Flood the blue backdrop from every border pixel that is blue.
  const seen = new Uint8Array(S * S)
  const stack = []
  for (let k = 0; k < S; k++) for (const i of [k, (S - 1) * S + k, k * S, k * S + S - 1]) if (blue(i)) stack.push(i)
  // The frame's edge is not on the crop border everywhere: seed along it too.
  for (let a = 0; a < 360; a += 1) {
    const x = Math.round(cx + Math.cos((a * Math.PI) / 180) * (CIRCLE.r - 6))
    const y = Math.round(cy + Math.sin((a * Math.PI) / 180) * (CIRCLE.r - 6))
    if (x >= 0 && y >= 0 && x < S && y < S && blue(y * S + x)) stack.push(y * S + x)
  }
  while (stack.length) {
    const i = stack.pop()
    if (seen[i]) continue
    seen[i] = 1
    if (!blue(i)) continue
    mask[i] = 0
    const x = i % S
    if (x > 0) stack.push(i - 1)
    if (x < S - 1) stack.push(i + 1)
    if (i >= S) stack.push(i - S)
    if (i < S * (S - 1)) stack.push(i + S)
  }
  // Shrink the mask by a pixel (drops the blue fringe), then soften the edge twice.
  let cur = new Float32Array(S * S)
  for (let y = 1; y < S - 1; y++)
    for (let x = 1; x < S - 1; x++) {
      let m = 1
      for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) m = Math.min(m, mask[(y + j) * S + x + k])
      cur[y * S + x] = m
    }
  for (let pass = 0; pass < 2; pass++) {
    const next = new Float32Array(S * S)
    for (let y = 1; y < S - 1; y++)
      for (let x = 1; x < S - 1; x++) {
        let t = 0
        for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) t += cur[(y + j) * S + x + k]
        next[y * S + x] = t / 9
      }
    cur = next
  }
  const soft = cur
  // Fade the bottom of the crop and the arc where the round frame cut the shoulders;
  // pull leftover blue out of hair and edges.
  for (let y = 0; y < S; y++) {
    const fade = ease((S - 12 - y) / 190)
    for (let x = 0; x < S; x++) {
      const i = y * S + x
      soft[i] *= fade * ease((CIRCLE.r - 4 - Math.hypot(x - cx, y - cy)) / 80)
      const top = Math.max(d[i * 4], d[i * 4 + 1]) + 12
      if (d[i * 4 + 2] > top) d[i * 4 + 2] = top
      d[i * 4 + 3] = Math.round(255 * soft[i])
    }
  }
  ctx.putImageData(im, 0, 0)
  return { canvas: c, data: d, alpha: soft }
}

function cyber({ data, alpha }) {
  // Pixel pass at source size: duotone plus Sobel edges.
  const c = document.createElement('canvas')
  c.width = c.height = S
  const ctx = c.getContext('2d')
  const out = ctx.createImageData(S, S)
  const o = out.data
  const lum = new Float32Array(S * S)
  const raw = new Float32Array(S * S)
  for (let i = 0; i < S * S; i++) raw[i] = (data[i * 4] * 0.3 + data[i * 4 + 1] * 0.59 + data[i * 4 + 2] * 0.11) / 255
  // A light blur first, so JPEG noise does not turn into edges.
  for (let y = 1; y < S - 1; y++)
    for (let x = 1; x < S - 1; x++) {
      const i = y * S + x
      lum[i] = (raw[i] * 4 + raw[i - 1] + raw[i + 1] + raw[i - S] + raw[i + S]) / 8
    }
  for (let y = 1; y < S - 1; y++)
    for (let x = 1; x < S - 1; x++) {
      const i = y * S + x
      if (alpha[i] < 0.02) continue
      const gx = lum[i - S + 1] + 2 * lum[i + 1] + lum[i + S + 1] - lum[i - S - 1] - 2 * lum[i - 1] - lum[i + S - 1]
      const gy = lum[i + S - 1] + 2 * lum[i + S] + lum[i + S + 1] - lum[i - S - 1] - 2 * lum[i - S] - lum[i - S + 1]
      const e = Math.min(1, Math.max(0, Math.hypot(gx, gy) * 2.4 - 0.08))
      const l = Math.pow(lum[i], 1.1)
      // Deep green-black to steel teal, edges in signal green.
      o[i * 4] = 10 + l * 70 + e * 120
      o[i * 4 + 1] = 16 + l * 120 + e * 140
      o[i * 4 + 2] = 18 + l * 105 + e * 40
      o[i * 4 + 3] = Math.round(255 * alpha[i])
    }
  ctx.putImageData(out, 0, 0)

  // Vector pass at 2×, painted only where the portrait is opaque.
  const big = document.createElement('canvas')
  big.width = big.height = N
  const b = big.getContext('2d')
  b.imageSmoothingQuality = 'high'
  b.drawImage(c, 0, 0, N, N)
  b.globalCompositeOperation = 'source-atop'
  b.scale(N / U, N / U)

  // Scanlines.
  b.fillStyle = 'rgba(0,0,0,0.22)'
  for (let y = 0; y < U; y += 2.5) b.fillRect(0, y, U, 0.8)

  b.lineCap = 'round'
  b.lineJoin = 'round'
  b.shadowColor = 'rgba(143,209,106,0.9)'
  b.shadowBlur = 6

  // Plate seams across the face.
  b.strokeStyle = 'rgba(190,255,160,0.75)'
  b.lineWidth = 1.1
  const seams = [
    [[226, 42], [226, 96], [232, 112]],
    [[158, 152], [166, 206], [192, 236], [226, 250]],
    [[294, 150], [286, 204], [260, 236], [226, 250]],
    [[148, 114], [188, 102], [226, 106]],
    [[226, 250], [226, 290], [200, 318]],
  ]
  for (const pts of seams) {
    b.beginPath()
    pts.forEach(([x, y], k) => (k ? b.lineTo(x, y) : b.moveTo(x, y)))
    b.stroke()
  }

  // Circuit traces: short orthogonal and diagonal runs ending in pads.
  b.strokeStyle = 'rgba(160,240,130,0.85)'
  b.fillStyle = 'rgba(200,255,170,0.95)'
  b.lineWidth = 0.9
  const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1], [0.7, 0.7], [-0.7, 0.7]]
  for (let n = 0; n < 56; n++) {
    // The first ones run over the head, the rest over the jacket.
    let x = n < 34 ? 148 + hash(n) * 150 : 70 + hash(n) * 280
    let y = n < 34 ? 36 + hash(n + 50) * 210 : 270 + hash(n + 50) * 100
    if (Math.hypot(x - EYE_L[0], y - EYE_L[1]) < 24 || Math.hypot(x - EYE_R[0], y - EYE_R[1]) < 24) continue
    b.beginPath()
    b.moveTo(x, y)
    let dir = Math.floor(hash(n + 9) * 4)
    const segs = 2 + Math.floor(hash(n + 3) * 3)
    for (let k = 0; k < segs; k++) {
      const len = 8 + hash(n * 7 + k) * 20
      x += dirs[dir][0] * len
      y += dirs[dir][1] * len
      b.lineTo(x, y)
      dir = (dir + (hash(n + k * 13) > 0.5 ? 1 : 5)) % dirs.length
    }
    b.stroke()
    b.beginPath()
    b.arc(x, y, 1.6, 0, Math.PI * 2)
    b.fill()
  }

  // Eyes: a red optic on the left, a targeting ring on the right.
  b.shadowBlur = 0
  const red = b.createRadialGradient(EYE_L[0], EYE_L[1], 0, EYE_L[0], EYE_L[1], 18)
  red.addColorStop(0, 'rgba(255,240,230,1)')
  red.addColorStop(0.18, 'rgba(255,70,60,1)')
  red.addColorStop(0.55, 'rgba(200,20,30,0.55)')
  red.addColorStop(1, 'rgba(200,20,30,0)')
  b.fillStyle = red
  b.beginPath()
  b.arc(EYE_L[0], EYE_L[1], 18, 0, Math.PI * 2)
  b.fill()
  b.shadowColor = 'rgba(143,209,106,1)'
  b.shadowBlur = 8
  b.strokeStyle = 'rgba(200,255,170,0.95)'
  b.lineWidth = 1.2
  b.beginPath()
  b.arc(EYE_R[0], EYE_R[1], 9, 0, Math.PI * 2)
  b.stroke()
  b.beginPath()
  b.arc(EYE_R[0], EYE_R[1], 3, 0, Math.PI * 2)
  b.fillStyle = 'rgba(220,255,200,1)'
  b.fill()
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2
    b.beginPath()
    b.moveTo(EYE_R[0] + Math.cos(a) * 12, EYE_R[1] + Math.sin(a) * 12)
    b.lineTo(EYE_R[0] + Math.cos(a) * 18, EYE_R[1] + Math.sin(a) * 18)
    b.stroke()
  }
  return big
}

// Wireframe dome around the head: meridians turn slowly, a bright ring scans down.
function drawWire(ctx, t) {
  ctx.clearRect(0, 0, N, N)
  ctx.save()
  ctx.scale(N / U, N / U)
  const cx = 224
  const cy = 146
  const rx = 104
  const ry = 126
  ctx.lineWidth = 0.6
  const spin = t * 0.00018
  for (let k = 0; k < 14; k++) {
    const a = ((k / 14) * Math.PI + spin) % Math.PI
    const w = rx * Math.cos(a)
    const front = Math.sin(a)
    ctx.strokeStyle = `rgba(160,230,130,${0.05 + front * 0.16})`
    ctx.beginPath()
    ctx.ellipse(cx, cy, Math.abs(w), ry, 0, Math.PI, Math.PI * 2)
    ctx.stroke()
  }
  for (let k = 1; k < 9; k++) {
    const lat = (k / 9) * (Math.PI / 2)
    const y = cy - ry * Math.sin(lat)
    const hw = rx * Math.cos(lat)
    ctx.strokeStyle = 'rgba(160,230,130,0.13)'
    ctx.beginPath()
    ctx.ellipse(cx, y, hw, hw * 0.12, 0, 0, Math.PI * 2)
    ctx.stroke()
  }
  // Scanning ring.
  const p = (t % 4200) / 4200
  const lat = Math.PI / 2 - p * (Math.PI / 2 + 0.25)
  const y = cy - ry * Math.sin(lat)
  const hw = rx * Math.cos(lat)
  ctx.strokeStyle = `rgba(190,255,160,${0.6 * Math.sin(p * Math.PI)})`
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.ellipse(cx, y, hw, hw * 0.12, 0, 0, Math.PI * 2)
  ctx.stroke()
  // Base ring.
  ctx.strokeStyle = 'rgba(160,230,130,0.22)'
  ctx.lineWidth = 0.8
  ctx.beginPath()
  ctx.ellipse(cx, cy, rx, rx * 0.12, 0, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()
}

export default function CyberPortrait({ src, alt }) {
  const host = useRef(null)
  const base = useRef(null)
  const layer = useRef(null)
  const scan = useRef(null)
  const wire = useRef(null)
  const [ready, setReady] = useState(false)
  const [enabled] = useState(() => !prefersReducedMotion())
  useLiquidReveal(host, layer, { enabled: enabled && ready, cell: 7, introDelay: 1400 })

  useEffect(() => {
    let alive = true
    const img = new Image()
    img.onload = () => {
      if (!alive) return
      const cut = cutout(img)
      const cyb = cyber(cut)
      for (const [ref, source] of [[base, cut.canvas], [layer, cyb], [scan, cyb]]) {
        const ctx = ref.current.getContext('2d')
        ctx.imageSmoothingQuality = 'high'
        ctx.drawImage(source, 0, 0, N, N)
      }
      setReady(true)
    }
    img.src = src
    return () => {
      alive = false
    }
  }, [src])

  useEffect(() => {
    if (!ready) return
    const ctx = wire.current.getContext('2d')
    if (!enabled) {
      drawWire(ctx, 1200)
      return
    }
    let raf = 0
    let last = 0
    let visible = true
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (!visible || now - last < 33) return
      last = now
      drawWire(ctx, now)
    }
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(wire.current)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [ready, enabled])

  return (
    <div className={`retrato ${ready ? 'is-ready' : ''}`} ref={host} role="img" aria-label={alt}>
      <canvas ref={base} width={N} height={N} className="retrato__base" aria-hidden="true" />
      <canvas ref={scan} width={N} height={N} className="retrato__scan" aria-hidden="true" />
      <canvas ref={layer} width={N} height={N} className="retrato__cyber" aria-hidden="true" />
      <canvas ref={wire} width={N} height={N} className="retrato__wire" aria-hidden="true" />
    </div>
  )
}
