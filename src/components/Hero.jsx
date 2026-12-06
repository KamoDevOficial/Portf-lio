import { useCallback, useEffect, useRef, useState } from 'react'
import { profile, projects } from '../data.js'
import { useLang } from '../i18n.jsx'
import { prefersReducedMotion } from '../effects/useLiquidReveal.js'
import { Down } from './icons.jsx'

const CHAR_MS = 14
const LINE_PAUSE = 260
const RESULT_MS = 7000

// Agentic build: an agent "builds" the chosen project line by line in the monitor,
// then the screen turns into the running result: the screenshot, or the API's response.
function useMonitor(rootRef) {
  const [index, setIndex] = useState(0)
  const [line, setLine] = useState(0)
  const [chars, setChars] = useState(0)
  const [phase, setPhase] = useState('idle') // idle | build | result
  const auto = useRef(true)
  const script = projects[index].build

  const start = useCallback((i) => {
    setIndex(i)
    setLine(0)
    setChars(0)
    setPhase(prefersReducedMotion() ? 'result' : 'build')
  }, [])

  // First run when the monitor is on screen.
  useEffect(() => {
    const el = rootRef.current
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        start(0)
        io.disconnect()
      }
    }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [rootRef, start])

  useEffect(() => {
    if (phase === 'build') {
      if (line >= script.length) {
        const id = setTimeout(() => setPhase('result'), 350)
        return () => clearTimeout(id)
      }
      const text = script[line][1]
      const id =
        chars < text.length
          ? setTimeout(() => setChars((c) => Math.min(text.length, c + 2)), CHAR_MS)
          : setTimeout(() => {
              setLine((l) => l + 1)
              setChars(0)
            }, LINE_PAUSE)
      return () => clearTimeout(id)
    }
    // Until someone picks a project, the monitor walks through them on its own.
    if (phase === 'result' && auto.current && !prefersReducedMotion()) {
      const id = setTimeout(() => start((index + 1) % projects.length), RESULT_MS)
      return () => clearTimeout(id)
    }
  }, [phase, line, chars, script, index, start])

  const pick = (i) => {
    auto.current = false
    start(i)
  }
  return { index, line, chars, phase, pick, replay: () => pick(index) }
}

function Result({ project }) {
  if (project.image) {
    return (
      <div className={`result result--img fit-${project.imageFit || 'cover'}`}>
        <img src={project.image} alt={project.name} />
      </div>
    )
  }
  return (
    <div className="result result--term">
      <p className="result__cmd">
        <span>$</span> {project.demo.cmd}
      </p>
      <pre>{project.demo.out}</pre>
    </div>
  )
}

export default function Hero() {
  const { t } = useLang()
  const root = useRef(null)
  const { index, line, chars, phase, pick, replay } = useMonitor(root)
  const p = projects[index]
  const shown = p.build.slice(0, Math.min(p.build.length, line + 1))
  const progress = phase === 'result' ? 100 : Math.round((line / p.build.length) * 100)

  return (
    <section className="topo" id="top">
      <div className="wrap">
        {profile.available && (
          <p className="badge rv">
            <span className="badge__dot" /> {t.hero.badge}
          </p>
        )}
        <h1>
          <span className="rv" style={{ '--d': 1 }}>{t.hero.titleA}</span>
          <span className="rv" style={{ '--d': 2 }}>{t.hero.titleB}</span>
        </h1>
        <p className="topo__sub rv" style={{ '--d': 3 }}>{t.hero.lead}</p>
        <div className="bts rv" style={{ '--d': 4 }}>
          <a className="bt bt-claro" href="#projects">
            {t.hero.ctaPrimary} <Down />
          </a>
          <a className="bt bt-linha" href="#contact">
            {t.hero.ctaSecondary}
          </a>
        </div>

        <div className="monitor rv" style={{ '--d': 5 }} ref={root}>
          <div className={`tela ${phase === 'result' ? 'is-result' : ''}`}>
            <div className="tela__bar">
              <span className="tela__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="tela__title mono">~/{p.repo}</span>
              <span className={`tela__status mono ${phase === 'result' ? 'is-on' : ''}`} aria-live="polite">
                <i />
                {phase === 'result' ? t.hero.running : `${t.hero.building} ${progress}%`}
              </span>
            </div>
            <div className="tela__progress" aria-hidden="true">
              <i style={{ width: `${progress}%` }} />
            </div>
            <div className="tela__in">
              <ol className="log mono" aria-hidden={phase === 'result'}>
                {shown.map(([tool, text], i) => {
                  const current = i === line && phase === 'build'
                  return (
                    <li key={p.repo + i} className={`log__line ${tool === 'test' && !current ? 'is-ok' : ''}`}>
                      <span className="log__tool">{tool}</span>
                      <span className="log__text">
                        {current ? text.slice(0, chars) : text}
                        {current && <span className="log__caret" />}
                      </span>
                      {!current && <span className="log__check" aria-hidden="true">✓</span>}
                    </li>
                  )
                })}
              </ol>
              <div className="tela__result">{phase === 'result' && <Result project={p} key={p.repo} />}</div>
            </div>
          </div>
          <div className="monitor__pe" aria-hidden="true" />
          <div className="monitor__base" aria-hidden="true" />
        </div>

        <div className="selecao">
          <p id="sel-rot">{t.hero.pick}</p>
          <div className="seletor" role="group" aria-labelledby="sel-rot">
            {projects.map((proj, i) => (
              <button key={proj.repo} type="button" className="sel" aria-pressed={i === index} onClick={() => pick(i)}>
                {proj.name}
              </button>
            ))}
          </div>
          <div className="selecao__links">
            <a className="ir" href={`#p-${p.repo}`}>
              {t.hero.details(p.name)} <Down />
            </a>
            {phase === 'result' && (
              <button className="ir ir--btn" onClick={replay}>
                ↻ {t.hero.replay}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
