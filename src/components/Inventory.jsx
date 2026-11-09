import { stack } from '../data.js'
import { useLang } from '../i18n.jsx'
import Sprite from '../pixel/Sprite.jsx'
import PixelEdge from '../pixel/PixelEdge.jsx'

export default function Inventory() {
  const { t, tr } = useLang()
  return (
    <section className="section section--night" id="skills">
      <PixelEdge color="#1b1035" position="top" />
      <div className="container">
        <p className="kicker kicker--light reveal">{t.skills.kicker}</p>
        <h2 className="h2 reveal">{t.skills.title}</h2>
        <div className="inventory">
          {stack.map((g) => (
            <div key={tr(g.group)} className="slotgroup reveal">
              <h3 className="pixel">
                <Sprite name={g.sprite} size={3} /> {tr(g.group)}
              </h3>
              <ul>
                {g.items.map((item) => (
                  <li key={item} className="slot">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <PixelEdge color="#fff6e6" accent="#ffd23f" />
    </section>
  )
}
