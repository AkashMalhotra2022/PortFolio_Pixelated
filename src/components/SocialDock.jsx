import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { HiOutlineMail } from 'react-icons/hi'
import { FiFileText } from 'react-icons/fi'
import { socials } from '../data/content'

const ICONS = { github: FaGithub, linkedin: FaLinkedin, email: HiOutlineMail, resume: FiFileText }

export default function SocialDock() {
  return (
    <div className="flex items-center gap-2">
      {socials.map((s) => {
        const Icon = ICONS[s.icon] ?? HiOutlineMail
        const external = s.icon !== 'email'
        return (
          <a
            key={s.label}
            href={s.href}
            target={external ? '_blank' : undefined}
            rel="noreferrer"
            aria-label={s.label}
            className="pixel-btn !p-2"
          >
            <Icon className="h-4 w-4" />
          </a>
        )
      })}
    </div>
  )
}
