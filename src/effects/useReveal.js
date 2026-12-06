import { useEffect } from 'react'

// Elements with .rv start slightly blurred and lower, and settle as they enter the viewport.
// html.js gates the hidden state, so content stays visible if scripts fail.
export default function useReveal(dep) {
  useEffect(() => {
    document.documentElement.classList.add('js')
    const els = document.querySelectorAll('.rv:not(.vis)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('vis'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('vis')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}
