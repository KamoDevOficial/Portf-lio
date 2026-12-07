import { useEffect, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { Mark } from './icons.jsx'

// Short boot screen: waits for the fonts (at most ~1.4s) so the first frame is the real one.
export default function Loader() {
  const { t } = useLang()
  const [state, setState] = useState('on') // on | out | gone

  useEffect(() => {
    let done = false
    const finish = () => {
      if (done) return
      done = true
      setState('out')
      setTimeout(() => setState('gone'), 600)
    }
    const min = new Promise((r) => setTimeout(r, 650))
    Promise.all([document.fonts.ready, min]).then(finish)
    const max = setTimeout(finish, 1400)
    return () => clearTimeout(max)
  }, [])

  if (state === 'gone') return null
  return (
    <div className={`loader ${state === 'out' ? 'is-out' : ''}`} aria-hidden="true">
      <Mark className="loader__mark" />
      <span className="loader__txt">{t.loading}</span>
    </div>
  )
}
