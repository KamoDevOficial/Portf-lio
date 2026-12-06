import { useLang } from '../i18n.jsx'

export default function Process() {
  const { t } = useLang()
  return (
    <section className="sec" id="process" aria-labelledby="t-proc">
      <div className="wrap">
        <div className="sec-cab">
          <h2 id="t-proc" className="rv">{t.process.title}</h2>
          <p className="rv" style={{ '--d': 1 }}>{t.process.text}</p>
        </div>
        <ol className="passos">
          {t.process.steps.map((s, i) => (
            <li key={i} className="passo rv" style={{ '--d': i }}>
              <span className="mono passo__n">
                {t.process.step} {i + 1}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
