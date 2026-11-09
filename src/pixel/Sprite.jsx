import { memo } from 'react'
import { palette, sprites } from './sprites.js'

// Turns a character grid into crisp SVG rectangles, merging runs of the same color in each row.
function toRects(grid) {
  const rects = []
  grid.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const ch = row[x]
      if (ch === '.' || !palette[ch]) {
        x++
        continue
      }
      let w = 1
      while (row[x + w] === ch) w++
      rects.push({ x, y, w, fill: palette[ch] })
      x += w
    }
  })
  return rects
}

const cache = {}

function Sprite({ name, size = 4, className = '', title, style }) {
  const grid = sprites[name]
  if (!grid) return null
  const rects = (cache[name] ||= toRects(grid))
  const width = Math.max(...grid.map((r) => r.length))
  const height = grid.length
  return (
    <svg
      className={`sprite ${className}`}
      width={width * size}
      height={height * size}
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      style={style}
    >
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
      ))}
    </svg>
  )
}

export default memo(Sprite)
