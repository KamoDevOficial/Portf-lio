// Line icons and the pixel "PK" mark.
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="ic ic--arrow">
    <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" {...S} />
  </svg>
)

export const Down = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="ic">
    <path d="m6 9 6 6 6-6" {...S} />
  </svg>
)

export const Plus = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="ic">
    <path d="M8 3v10M3 8h10" {...S} />
  </svg>
)

export const Close = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="ic">
    <path d="m4 4 8 8M12 4l-8 8" {...S} />
  </svg>
)

export const Globe = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="ic">
    <circle cx="12" cy="12" r="9" {...S} />
    <path d="M3 12h18M12 3c2.5 2.7 3.6 5.7 3.6 9s-1.1 6.3-3.6 9c-2.5-2.7-3.6-5.7-3.6-9S9.5 5.7 12 3Z" {...S} />
  </svg>
)

export const Copy = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="ic">
    <rect x="8" y="8" width="12" height="12" rx="2" {...S} />
    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" {...S} />
  </svg>
)

export const Mail = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="ic">
    <rect x="3" y="5" width="18" height="14" rx="2" {...S} />
    <path d="m4 7 8 6 8-6" {...S} />
  </svg>
)

export const GitHub = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="ic">
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" {...S} />
  </svg>
)

export const LinkedIn = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="ic">
    <rect x="3" y="3" width="18" height="18" rx="2" {...S} />
    <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" {...S} />
  </svg>
)

// "PK" drawn on an 8×6 pixel grid.
const PK = ['11100101', '10010101', '10010110', '11100110', '10000101', '10000101']
export const Mark = ({ className = '' }) => (
  <svg viewBox="0 0 8 6" aria-hidden="true" className={`marca__ic ${className}`} shapeRendering="crispEdges">
    {PK.flatMap((row, y) => [...row].map((on, x) => (on === '1' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" /> : null)))}
  </svg>
)
