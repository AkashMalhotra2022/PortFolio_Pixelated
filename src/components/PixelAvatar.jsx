import { useState } from 'react'
import { profile } from '../data/content'

// Tries these in order; first one that loads wins. Drop your photo into
// /public as avatar.png (or .jpg / .jpeg). Falls back to pixel initials.
const CANDIDATES = ['/avatar.png', '/avatar.jpg', '/avatar.jpeg']

export default function PixelAvatar() {
  const [idx, setIdx] = useState(0)
  const failed = idx >= CANDIDATES.length

  const initials = profile.displayName
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')

  return (
    <div className="relative aspect-square w-full max-w-[220px] pixel-box green-glow crt overflow-hidden">
      {!failed ? (
        <img
          src={CANDIDATES[idx]}
          alt={profile.name}
          onError={() => setIdx((i) => i + 1)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          className="grid h-full w-full place-items-center"
          style={{
            background:
              'repeating-linear-gradient(45deg, rgba(126,231,135,0.06) 0 8px, transparent 8px 16px), var(--bg-2)',
          }}
        >
          <span className="label-pixel text-4xl" style={{ color: 'var(--green)' }}>
            {initials}
          </span>
        </div>
      )}
    </div>
  )
}
