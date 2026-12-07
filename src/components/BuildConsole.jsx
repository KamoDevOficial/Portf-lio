import { useCallback, useEffect, useRef, useState } from 'react'
import { projects } from '../data.js'
import { useLang } from '../i18n.jsx'
import { prefersReducedMotion } from '../effects/useLiquidReveal.js'

const CHAR_MS = 14
const LINE_PAUSE = 260
const RESULT_MS = 6500

// Agentic build: an agent "builds" the chosen project line by line, then the screen
// turns into the running result: the screenshot, or the API's response.
function useBuild(rootRef) {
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

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        start(0)
        io.disconnect()
      }
    }, { threshold: 0.3 })
    io.observe(rootRef.current)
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
    // Until someone picks a project, the console walks through them on its own.
    if (phase === 'result' && auto.current && !prefersReducedMotion()) {
      const id = setTimeout(() => start((index + 1) % projects.length), RESULT_MS)
      return () => clearTimeout(id)
    }
  }, [phase, line, chars, script, index, start])

  const pick = (i) => {
    auto.current = false
    start(i)
  }
  return { index, line, chars, phase, pick }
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

export default function BuildConsole() {
  const { t } = useLang()
  const root = useRef(null)
  const { index, line, chars, phase, pick } = useBuild(root)
  const p = projects[index]
  const shown = p.build.slice(0, Math.min(p.build.length, line + 1))
  const progress = phase === 'result' ? 100 : Math.round((line / p.build.length) * 100)

  return (
    <div className="console" ref={root}>
      <div className={`tela ${phase === 'result' ? 'is-result' : ''}`}>
        <div className="tela__bar">
          <span className="tela__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="tela__title">~/{p.repo}</span>
          <span className={`tela__status ${phase === 'result' ? 'is-on' : ''}`} aria-live="polite">
            <i />
            {phase === 'result' ? t.process.running : `${t.process.building} ${progress}%`}
          </span>
        </div>
        <div className="tela__progress" aria-hidden="true">
          <i style={{ width: `${progress}%` }} />
        </div>
        <div className="tela__in">
          <ol className="log" aria-hidden={phase === 'result'}>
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
      <div className="seletor" role="group" aria-label={t.process.console}>
        {projects.map((proj, i) => (
          <button key={proj.repo} type="button" className="sel" aria-pressed={i === index} onClick={() => pick(i)}>
            {proj.name}
          </button>
        ))}
      </div>
    </div>
  )
}
