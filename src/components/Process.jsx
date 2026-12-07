import { useLang } from '../i18n.jsx'
import BuildConsole from './BuildConsole.jsx'

export default function Process() {
  const { t } = useLang()
  return (
    <section className="sec" id="process" aria-labelledby="t-proc">
      <div className="wrap">
        <h2 id="t-proc" className="titulo titulo--centro rv">{t.process.title}</h2>
        <div className="processo">
          <ol className="linha">
            {t.process.steps.map((s, i) => (
              <li key={i} className="rv" style={{ '--d': i }}>
                <span className="linha__n">
                  {t.process.step} {i + 1}
                </span>
                <div className="cartao cantos linha__cartao">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="processo__console rv" style={{ '--d': 1 }}>
            <p className="processo__rot">{t.process.console}</p>
            <BuildConsole />
          </div>
        </div>
      </div>
    </section>
  )
}
