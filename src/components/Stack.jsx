import { projects, stack } from '../data.js'
import { useLang } from '../i18n.jsx'

// A plain table: area, tools, and which projects in the portfolio actually use them.
export default function Stack() {
  const { t, tr } = useLang()
  return (
    <section className="sec" id="stack" aria-labelledby="t-stack">
      <div className="wrap">
        <div className="sec-cab">
          <h2 id="t-stack" className="rv">{t.stack.title}</h2>
          <p className="rv" style={{ '--d': 1 }}>{t.stack.text}</p>
        </div>
        <div className="tabela rv" role="table" aria-label={t.stack.title}>
          <div className="tabela__l tabela__h" role="row">
            <span role="columnheader">{t.stack.group}</span>
            <span role="columnheader">{t.stack.tools}</span>
            <span role="columnheader">{t.stack.used}</span>
          </div>
          {stack.map((g) => {
            const used = projects.filter((p) => p.tags.some((tag) => g.match.includes(tag)))
            return (
              <div className="tabela__l" role="row" key={tr(g.group)}>
                <span role="cell" className="tabela__g">{tr(g.group)}</span>
                <span role="cell" className="tabela__itens">
                  {g.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </span>
                <span role="cell" className="tabela__uso">
                  {used.length
                    ? used.map((p) => (
                        <a key={p.repo} href={`#p-${p.repo}`}>
                          {p.name}
                        </a>
                      ))
                    : <span className="muted">{t.stack.none}</span>}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
