import { useEffect, useState } from 'react'
import { FiSun, FiMoon } from 'react-icons/fi'
import { profile } from '../data/content'

export default function TopBar({ theme, onToggleTheme }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => {
      setTime(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }),
      )
    }
    tick()
    const id = setInterval(tick, 1000 * 30)
    return () => clearInterval(id)
  }, [])

  return (
    <header
      className="relative z-30 flex items-center justify-between border-b-2 px-3 py-2 sm:px-5"
      style={{ borderColor: 'var(--panel-border)', background: 'var(--panel)' }}
    >
      <div className="flex items-baseline gap-2">
        <span className="label-pixel text-[11px]" style={{ color: 'var(--green)' }}>
          {profile.handle}.dev
        </span>
        <span className="term-text" style={{ color: 'var(--text-dim)' }}>
          / portfolio
        </span>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <span className="term-text hidden sm:inline" style={{ color: 'var(--text-dim)' }}>
          {profile.location}
        </span>
        <span className="term-text tabular-nums" style={{ color: 'var(--text)' }}>
          {time}
        </span>
        <button
          onClick={onToggleTheme}
          aria-label={theme === 'night' ? 'Switch to day theme' : 'Switch to night theme'}
          className="pixel-btn !p-1.5"
        >
          {theme === 'night' ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  )
}
