import { profile } from '../data.js'
import { useLang } from '../i18n.jsx'
import Sprite from '../pixel/Sprite.jsx'

export default function SideQuest() {
  const { t } = useLang()
  const s = t.side
  return (
    <section className="section" id="side-quest">
      <div className="container">
        <div className="arcade reveal">
          <div className="arcade__screen">
            <div className="arcade__scene" aria-hidden="true">
              <Sprite name="cloud" size={4} className="arcade__cloud" />
              <Sprite name="coin" size={4} className="arcade__coin spin" />
              <Sprite name="coin" size={4} className="arcade__coin arcade__coin--2 spin" />
              <Sprite name="slime" size={5} className="arcade__slime hop" />
              <div className="arcade__ground" />
            </div>
            <div className="arcade__copy">
              <p className="kicker kicker--light">{s.kicker}</p>
              <h2 className="h2">{s.title}</h2>
              <p>{s.text}</p>
            </div>
          </div>

          <div className="arcade__panel">
            <div className="quests">
              <div className="quest quest--main">
                <span className="pixel">★ {s.main}</span>
                <strong>{s.mainValue}</strong>
              </div>
              <div className="quest">
                <span className="pixel">◆ {s.sideLabel}</span>
                <strong>{s.sideValue}</strong>
              </div>
            </div>
            <ul className="tags tags--big">
              {s.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="btn btn--purple" href={`${profile.githubUrl}/Guitar-Hero-Clone`} target="_blank" rel="noreferrer">
              <Sprite name="gamepad" size={2} /> {s.repoLink} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
