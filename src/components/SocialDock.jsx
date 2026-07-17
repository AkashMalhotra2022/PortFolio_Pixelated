import { useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { HiOutlineMail } from 'react-icons/hi'
import { FiFileText } from 'react-icons/fi'
import { socials, profile } from '../data/content'

const ICONS = { github: FaGithub, linkedin: FaLinkedin, email: HiOutlineMail, resume: FiFileText }

export default function SocialDock() {
  const [copied, setCopied] = useState(false)

  const handleEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      /* clipboard may be blocked — still reveal the address */
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <div className="relative flex items-center gap-2">
      {socials.map((s) => {
        const Icon = ICONS[s.icon] ?? HiOutlineMail

        if (s.icon === 'email') {
          return (
            <button
              key={s.label}
              type="button"
              onClick={handleEmail}
              aria-label={s.label}
              className="pixel-btn !p-2"
            >
              <Icon className="h-4 w-4" />
            </button>
          )
        }

        const isResume = s.icon === 'resume'
        return (
          <a
            key={s.label}
            href={s.href}
            target={isResume ? undefined : '_blank'}
            rel="noreferrer"
            download={isResume ? 'Akash_Kumar_Malhotra_Resume.pdf' : undefined}
            aria-label={s.label}
            className="pixel-btn !p-2"
          >
            <Icon className="h-4 w-4" />
          </a>
        )
      })}

      {copied && (
        <div
          className="pixel-box term-text absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap px-3 py-1.5"
          style={{ color: 'var(--text)' }}
        >
          <span style={{ color: 'var(--green)' }}>{profile.email}</span>
          <span style={{ color: 'var(--text-dim)' }}> · copied</span>
        </div>
      )}
    </div>
  )
}
