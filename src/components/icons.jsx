// Small line icons shared across sections.
export const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="ic ic--arrow">
    <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Down = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="ic">
    <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="ic">
    <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Mark = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`marca__ic ${className}`}>
    <rect x="7.5" y="7.5" width="9" height="9" rx="1.5" fill="currentColor" />
    <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="4" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.2" />
  </svg>
)
