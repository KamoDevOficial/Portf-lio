import { useLang } from '../i18n.jsx'
import Sprite from '../pixel/Sprite.jsx'

const looks = [
  { sprite: 'scroll', color: 'blue' },
  { sprite: 'hammer', color: 'pink' },
  { sprite: 'chest', color: 'yellow' },
]

export default function Process() {
  const { t } = useLang()
  return (
    <section className="section section--grid">
      <div className="container">
        <p className="kicker reveal">{t.process.kicker}</p>
        <h2 className="h2 reveal">{t.process.title}</h2>
        <ol className="steps">
          {t.process.steps.map((step, i) => (
            <li key={i} className={`step step--${looks[i].color} reveal`}>
              <div className="step__top">
                <span className="pixel step__num">
                  {t.process.stage} {i + 1}
                </span>
                <Sprite name={looks[i].sprite} size={4} />
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              {i < 2 && <span className="step__arrow pixel" aria-hidden="true">▶</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
