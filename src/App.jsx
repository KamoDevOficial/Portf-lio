import { useEffect, useState } from 'react'
import { useLang } from './i18n.jsx'
import Sprite from './pixel/Sprite.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Process from './components/Process.jsx'
import Projects from './components/Projects.jsx'
import Inventory from './components/Inventory.jsx'
import Repos from './components/Repos.jsx'
import SideQuest from './components/SideQuest.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

// Easter egg: ↑ ↑ ↓ ↓ ← → ← → B A makes it rain coins.
const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

function useCheatCode(onUnlock) {
  useEffect(() => {
    let pos = 0
    const onKey = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      pos = key === code[pos] ? pos + 1 : key === code[0] ? 1 : 0
      if (pos === code.length) {
        pos = 0
        onUnlock()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onUnlock])
}

export default function App() {
  const { t } = useLang()
  const [coins, setCoins] = useState(null)
  useCheatCode(() => {
    setCoins(Date.now())
    setTimeout(() => setCoins(null), 3200)
  })

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Process />
        <Projects />
        <Inventory />
        <Repos />
        <SideQuest />
        <Education />
        <Contact />
      </main>
      <Footer />
      {coins && (
        <div className="coin-rain" key={coins} aria-live="polite">
          <p className="toast">{t.konami}</p>
          {Array.from({ length: 28 }, (_, i) => (
            <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 7) * 0.18}s` }}>
              <Sprite name="coin" size={4} />
            </span>
          ))}
        </div>
      )}
    </>
  )
}
