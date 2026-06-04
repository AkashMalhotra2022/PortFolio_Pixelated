import { useEffect, useState } from 'react'
import TopBar from './components/TopBar'
import TerminalPanel from './components/TerminalPanel'
import SceneBackground from './components/SceneBackground'
import FileDock from './components/FileDock'
import SocialDock from './components/SocialDock'
import WindowModal from './components/WindowModal'

export default function App() {
  const [theme, setTheme] = useState('night')
  const [openId, setOpenId] = useState(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <div className="flex h-[100dvh] flex-col" style={{ background: 'var(--bg)' }}>
      <TopBar theme={theme} onToggleTheme={() => setTheme((t) => (t === 'night' ? 'day' : 'night'))} />

      <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[minmax(320px,380px)_1fr] lg:overflow-hidden">
        <TerminalPanel onOpen={setOpenId} />

        {/* Scene */}
        <main className="relative min-h-[60vh] overflow-hidden">
          <SceneBackground theme={theme} />

          {/* file dock */}
          <div className="absolute right-3 top-4 z-20 sm:right-6">
            <FileDock onOpen={setOpenId} />
          </div>

          {/* social dock */}
          <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2">
            <SocialDock />
          </div>

          {/* hint */}
          <p
            className="label-pixel absolute bottom-5 left-5 z-20 hidden text-[9px] sm:block"
            style={{ color: 'var(--text-dim)' }}
          >
            click a file →
          </p>
        </main>
      </div>

      <WindowModal openId={openId} onClose={() => setOpenId(null)} />
    </div>
  )
}
