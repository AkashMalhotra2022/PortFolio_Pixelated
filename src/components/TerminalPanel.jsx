import { profile } from '../data/content'
import PixelAvatar from './PixelAvatar'

function Prompt({ cmd }) {
  return (
    <p className="term-text">
      <span style={{ color: 'var(--green)' }}>{profile.handle}@dev</span>
      <span style={{ color: 'var(--text-dim)' }}>:~$ </span>
      <span style={{ color: 'var(--white)' }}>{cmd}</span>
    </p>
  )
}

export default function TerminalPanel({ onOpen }) {
  return (
    <aside
      className="crt relative flex flex-col gap-5 border-b-2 p-5 lg:h-full lg:border-b-0 lg:border-r-2"
      style={{ borderColor: 'var(--panel-border)', background: 'var(--panel)' }}
    >
      {/* Identity card */}
      <div className="flex flex-col items-center gap-3 text-center">
        <PixelAvatar />
        <h1 className="label-pixel text-xs leading-relaxed sm:text-base" style={{ color: 'var(--green)' }}>
          {profile.displayName}
        </h1>
        <p className="term-text" style={{ color: 'var(--text)' }}>
          CLASS: {profile.role}
        </p>
        <p className="term-text" style={{ color: 'var(--text-dim)' }}>
          LVL: {profile.level} · {profile.location}
        </p>
      </div>

      <div className="h-px w-full" style={{ background: 'var(--panel-border)' }} />

      {/* Terminal output */}
      <div className="space-y-3">
        <Prompt cmd="init" />
        <p className="term-text" style={{ color: 'var(--text-dim)' }}>
          booting portfolio v1.0...
        </p>

        <Prompt cmd="cat about.txt" />
        <div className="term-text" style={{ color: 'var(--text)' }}>
          {profile.about.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>

        <Prompt cmd="cat identity.txt" />
        <div className="term-text" style={{ color: 'var(--green)' }}>
          {profile.identity.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>

        <Prompt cmd="cat vibe.txt" />
        <p className="term-text" style={{ color: 'var(--text)' }}>
          {profile.vibe.join('  ')}
        </p>
      </div>

      <div className="mt-auto space-y-4 pt-2">
        <div className="h-px w-full" style={{ background: 'var(--panel-border)' }} />
        <p className="term-text" style={{ color: 'var(--text-dim)' }}>
          ready. select a command or click a file →
        </p>
        <div className="flex flex-wrap gap-2">
          <button className="pixel-btn" onClick={() => onOpen('chat')}>
            ./ask.sh
          </button>
          <button className="pixel-btn" onClick={() => onOpen('skills')}>
            ./skills.sh
          </button>
          <button className="pixel-btn" onClick={() => onOpen('timeline')}>
            ./workexp.sh
          </button>
          <button className="pixel-btn" onClick={() => onOpen('projects')}>
            ./projects.sh
          </button>
          <button className="pixel-btn" onClick={() => onOpen('hire')}>
            ./hire.sh
          </button>
        </div>
        <p className="term-text">
          <span style={{ color: 'var(--green)' }}>{profile.handle}@dev</span>
          <span style={{ color: 'var(--text-dim)' }}>:~$ </span>
          <span
            className="inline-block h-4 w-2 align-middle animate-blink"
            style={{ background: 'var(--green)' }}
          />
        </p>
      </div>
    </aside>
  )
}
