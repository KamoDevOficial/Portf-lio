import { useCallback, useEffect, useRef, useState } from 'react'
import { buildScript } from '../data.js'
import { useLang } from '../i18n.jsx'
import { prefersReducedMotion } from '../effects/useLiquidReveal.js'
import Sprite from '../pixel/Sprite.jsx'

const looks = ['scroll', 'hammer', 'chest']
const CHAR_MS = 16
const LINE_PAUSE = 320

// Agentic build: an "agent" works through the three stages, streaming tool calls
// while the architecture it describes assembles itself on the right.
function useBuild(rootRef) {
  const total = buildScript.length
  const [line, setLine] = useState(0) // lines finished
  const [chars, setChars] = useState(0) // chars typed on the current line
  const [running, setRunning] = useState(false)
  const started = useRef(false)

  const start = useCallback(() => {
    if (prefersReducedMotion()) {
      setLine(total)
      return
    }
    setLine(0)
    setChars(0)
    setRunning(true)
  }, [total])

  // Kick off the first run when the console scrolls into view.
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          start()
          io.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [rootRef, start])

  useEffect(() => {
    if (!running) return
    if (line >= total) {
      setRunning(false)
      return
    }
    const text = buildScript[line].text
    const id =
      chars < text.length
        ? setTimeout(() => setChars((c) => Math.min(text.length, c + 2)), CHAR_MS)
        : setTimeout(() => {
            setLine((l) => l + 1)
            setChars(0)
          }, LINE_PAUSE)
    return () => clearTimeout(id)
  }, [running, line, chars, total])

  return { line, chars, running, start, total }
}

function Node({ id, built, children, className = '' }) {
  return (
    <div className={`arch__node arch__node--${id} ${built.has(id) ? 'is-built' : ''} ${className}`}>{children}</div>
  )
}

export default function Process() {
  const { t } = useLang()
  const root = useRef(null)
  const { line, chars, running, start, total } = useBuild(root)
  const done = line >= total
  const stage = done ? 3 : buildScript[Math.min(line, total - 1)].stage
  const built = new Set(buildScript.slice(0, line).map((l) => l.node).filter(Boolean))
  const shown = buildScript.slice(0, Math.min(total, line + (running ? 1 : 0)))
  const progress = Math.round((line / total) * 100)

  return (
    <section className="section" id="process">
      <div className="container">
        <div className="build" ref={root}>
          <div className="build__intro">
            <div className="section__head">
              <p className="kicker">{t.process.kicker}</p>
              <h2 className="h2">{t.process.title}</h2>
            </div>
            <ol className="stages">
            {t.process.steps.map((step, i) => (
              <li key={i} className={`stage ${i === stage ? 'is-active' : ''} ${i < stage ? 'is-done' : ''}`}>
                <span className="stage__mark" aria-hidden="true">
                  <Sprite name={looks[i]} size={3} />
                </span>
                <div>
                  <span className="stage__num pixel">
                    {t.process.stage} {i + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
            </ol>
          </div>

          <div className="console" role="group" aria-label={t.process.console}>
            <div className="console__bar">
              <span className="console__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="console__title">{t.process.console}</span>
              <span className={`console__status ${done ? 'is-done' : ''}`} aria-live="polite">
                {done ? `✓ ${t.process.done}` : running ? `${t.process.running} · ${progress}%` : '—'}
              </span>
            </div>
            <div className="console__progress" aria-hidden="true">
              <i style={{ width: `${progress}%` }} />
            </div>

            <div className="console__body">
              <ol className="log">
                {shown.map((l, i) => {
                  const current = i === line && running
                  return (
                    <li key={i} className={`log__line ${l.ok && !current ? 'is-ok' : ''}`}>
                      <span className={`log__tool log__tool--${l.tool}`}>{l.tool}</span>
                      <span className="log__text">
                        {current ? l.text.slice(0, chars) : l.text}
                        {current && <span className="log__caret" />}
                      </span>
                    </li>
                  )
                })}
              </ol>

              <div className="arch" aria-hidden="true">
                <Node id="container" built={built} className="arch__frame">
                  <span className="arch__label">docker compose</span>
                  <Node id="ui" built={built}>React UI</Node>
                  <span className={`arch__wire ${built.has('rest') ? 'is-built' : ''}`} />
                  <Node id="rest" built={built}>REST adapter</Node>
                  <span className={`arch__wire ${built.has('ports') ? 'is-built' : ''}`} />
                  <Node id="ports" built={built} className="arch__hex">
                    <span>ports</span>
                    <Node id="domain" built={built}>domain</Node>
                  </Node>
                  <span className={`arch__wire ${built.has('jpa') ? 'is-built' : ''}`} />
                  <Node id="jpa" built={built}>JPA adapter</Node>
                  <span className={`arch__wire ${built.has('db') ? 'is-built' : ''}`} />
                  <Node id="db" built={built}>PostgreSQL</Node>
                </Node>
              </div>
            </div>

            <div className="console__foot">
              <button className="btn btn--ghost btn--sm" onClick={start} disabled={running}>
                ↻ {t.process.run}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
