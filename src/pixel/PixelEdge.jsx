// Stepped "pixel terrain" border between two sections.
// position="bottom": sits inside a section's bottom, filled with the NEXT section's color.
// position="top": sits just above a section, filled with THAT section's color.
const heights = [3, 3, 2, 2, 3, 4, 4, 3, 2, 1, 1, 2, 3, 3, 4, 3, 2, 2, 1, 2]

export default function PixelEdge({ color, accent, position = 'bottom' }) {
  const w = heights.length
  const h = 5
  let rects = ''
  heights.forEach((hh, x) => {
    rects += `<rect x='${x}' y='${h - hh}' width='1' height='${hh}' fill='${color}'/>`
    if (accent) rects += `<rect x='${x}' y='${h - hh}' width='1' height='1' fill='${accent}'/>`
  })
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' shape-rendering='crispEdges'>${rects}</svg>`
  const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
  return (
    <div
      className={`pixel-edge pixel-edge--${position}`}
      aria-hidden="true"
      style={{
        backgroundImage: url,
        backgroundSize: `${w * 8}px ${h * 8}px`,
      }}
    />
  )
}
