import { useRef, useState } from 'react'
import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import useLiquidReveal, { prefersReducedMotion } from '../effects/useLiquidReveal.js'
import Sprite from '../pixel/Sprite.jsx'

// The photo hides a pixel-art version of me; the cursor reveals it with a liquid edge.
export default function About() {
  const { t } = useLang()
  const host = useRef(null)
  const layer = useRef(null)
  const [enabled] = useState(() => !prefersReducedMotion())
  useLiquidReveal(host, layer, { enabled, cell: 8 })

  return (
    <section className="sec" id="about" aria-labelledby="t-about">
      <div className="wrap sobre">
        <figure className="sobre__foto rv">
          <div className="foto" ref={host}>
            <img src={profile.avatar} alt={t.about.photoAlt} width="428" height="428" loading="lazy" />
            <div className="foto__pixel" ref={layer} aria-hidden="true">
              <Sprite name="player" size={1} />
            </div>
          </div>
          {enabled && <figcaption className="mono">{t.about.hint}</figcaption>}
        </figure>
        <div>
          <h2 id="t-about" className="rv">{t.about.title}</h2>
          <div className="sobre__txt">
            {t.about.paragraphs.map((p, i) => (
              <p key={p} className="rv" style={{ '--d': i + 1 }}>
                {p}
              </p>
            ))}
          </div>
          <dl className="fatos rv" style={{ '--d': 4 }}>
            {t.about.facts.map(([k, v]) => (
              <div key={k}>
                <dt className="mono">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
