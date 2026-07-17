import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { files, profile, skills, experience, projects, education } from '../data/content'
import ChatPanel from './ChatPanel'

const TITLES = {
  about: 'about.txt',
  skills: 'skills.md',
  timeline: 'workexp.sh — experience',
  projects: 'projects.list',
  edu: 'edu.log — education',
  hire: 'hire.me — contact',
  chat: 'ask.ai — résumé + LinkedIn Q&A',
}

function getTitle(id) {
  return files.find((f) => f.id === id)?.title || TITLES[id] || id
}

/* ----------------------------- content views ----------------------------- */

function SkillsView() {
  return (
    <div className="space-y-5">
      {skills.map((g) => (
        <div key={g.group}>
          <p className="term-text" style={{ color: 'var(--green)' }}>
            ## {g.group}
          </p>
          <div className="mt-1 flex flex-wrap gap-2">
            {g.items.map((it) => (
              <span
                key={it}
                className="term-text px-2 py-0.5"
                style={{ border: '2px solid var(--panel-border)', color: 'var(--text)' }}
              >
                {it}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function TimelineView() {
  return (
    <div className="space-y-6">
      {experience.map((job) => (
        <div
          key={job.title}
          className="pl-4"
          style={{ borderLeft: '2px solid var(--green-dim)' }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <p className="term-text" style={{ color: 'var(--white)' }}>
              <span style={{ color: 'var(--green)' }}>{job.title}</span> @ {job.company}
            </p>
            <p className="term-text" style={{ color: 'var(--text-dim)' }}>
              {job.period}
            </p>
          </div>
          <p className="term-text" style={{ color: 'var(--text-dim)' }}>
            {job.location}
          </p>
          <ul className="mt-2 space-y-1">
            {job.points.map((p, i) => (
              <li key={i} className="term-text flex gap-2" style={{ color: 'var(--text)' }}>
                <span style={{ color: 'var(--green)' }}>›</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex flex-wrap gap-2">
            {job.tags.map((t) => (
              <span key={t} className="term-text" style={{ color: 'var(--green-dim)' }}>
                #{t}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function ProjectsView() {
  return (
    <div className="space-y-5">
      {projects.map((p) => (
        <div key={p.name} className="pixel-box p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <p className="term-text" style={{ color: 'var(--green)' }}>
              {p.title}
            </p>
            <p className="term-text" style={{ color: 'var(--text-dim)' }}>
              {p.date}
            </p>
          </div>
          <ul className="mt-2 space-y-1">
            {p.points.map((pt, i) => (
              <li key={i} className="term-text flex gap-2" style={{ color: 'var(--text)' }}>
                <span style={{ color: 'var(--green)' }}>›</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="term-text" style={{ color: 'var(--green-dim)' }}>
                #{t}
              </span>
            ))}
            {p.links?.repo && (
              <a
                href={p.links.repo}
                target="_blank"
                rel="noreferrer"
                className="term-text underline"
                style={{ color: 'var(--green)' }}
              >
                [repo]
              </a>
            )}
            {p.links?.live && (
              <a
                href={p.links.live}
                target="_blank"
                rel="noreferrer"
                className="term-text underline"
                style={{ color: 'var(--green)' }}
              >
                [live]
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function EduView() {
  return (
    <div className="space-y-4">
      {education.map((e) => (
        <div key={e.school}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <p className="term-text" style={{ color: 'var(--white)' }}>
              {e.school}
            </p>
            <p className="term-text" style={{ color: 'var(--text-dim)' }}>
              {e.period}
            </p>
          </div>
          <p className="term-text" style={{ color: 'var(--green)' }}>
            {e.degree}
          </p>
          <p className="term-text" style={{ color: 'var(--text-dim)' }}>
            {e.location}
          </p>
        </div>
      ))}
    </div>
  )
}

function AboutView() {
  return (
    <p className="term-text" style={{ color: 'var(--text)' }}>
      {profile.summary}
    </p>
  )
}

function HireView() {
  return (
    <div className="space-y-3">
      <p className="term-text" style={{ color: 'var(--text)' }}>
        Open to Data Engineering & AI roles. Let&apos;s build something that survives prod.
      </p>
      <div className="space-y-1 term-text">
        <p>
          <span style={{ color: 'var(--text-dim)' }}>email </span>
          <a href={`mailto:${profile.email}`} className="underline" style={{ color: 'var(--green)' }}>
            {profile.email}
          </a>
        </p>
        <p>
          <span style={{ color: 'var(--text-dim)' }}>phone </span>
          <span style={{ color: 'var(--white)' }}>{profile.phone}</span>
        </p>
        <p>
          <span style={{ color: 'var(--text-dim)' }}>github </span>
          <a href={profile.github} target="_blank" rel="noreferrer" className="underline" style={{ color: 'var(--green)' }}>
            {profile.github}
          </a>
        </p>
        <p>
          <span style={{ color: 'var(--text-dim)' }}>linkedin </span>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="underline" style={{ color: 'var(--green)' }}>
            {profile.linkedin}
          </a>
        </p>
      </div>
      <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="pixel-btn inline-block">
        download resume.pdf
      </a>
    </div>
  )
}

const VIEWS = {
  about: AboutView,
  skills: SkillsView,
  timeline: TimelineView,
  projects: ProjectsView,
  edu: EduView,
  hire: HireView,
  chat: ChatPanel,
}

export default function WindowModal({ openId, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const View = openId ? VIEWS[openId] : null

  return (
    <AnimatePresence>
      {openId && View && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center p-4"
          style={{ background: 'rgba(0,0,0,0.6)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={getTitle(openId)}
            className="pixel-box crt flex max-h-[85vh] w-full max-w-2xl flex-col"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* window title bar */}
            <div
              className="flex items-center justify-between border-b-2 px-3 py-2"
              style={{ borderColor: 'var(--panel-border)' }}
            >
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3" style={{ background: '#ff7b9c' }} />
                <span className="h-3 w-3" style={{ background: '#e3b341' }} />
                <span className="h-3 w-3" style={{ background: '#7ee787' }} />
                <span className="term-text ml-2" style={{ color: 'var(--text-dim)' }}>
                  {getTitle(openId)}
                </span>
              </div>
              <button onClick={onClose} aria-label="Close" className="pixel-btn !p-1">
                <FiX className="h-4 w-4" />
              </button>
            </div>
            {/* window body */}
            {openId === 'chat' ? (
              <View />
            ) : (
              <div className="overflow-y-auto p-5">
                <View />
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
