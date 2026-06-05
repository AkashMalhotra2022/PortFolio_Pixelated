import { files } from '../data/content'

function FileCard({ file, onOpen }) {
  return (
    <button
      onClick={() => onOpen(file.id)}
      className="pixel-box crt group relative w-[96px] cursor-pointer p-2.5 text-left transition-transform duration-100 hover:-translate-x-1 hover:-translate-y-1 sm:w-[120px] sm:p-3"
    >
      {/* folder tab */}
      <span
        className="absolute -top-2 left-2 h-2 w-10"
        style={{ background: file.tab }}
      />
      <div className="term-text leading-tight" style={{ color: 'var(--text-dim)' }}>
        <span style={{ color: file.tab }}>{'>'}</span> {file.label}
      </div>
      <div className="label-pixel text-[10px]" style={{ color: 'var(--white)' }}>
        {file.ext}
      </div>
    </button>
  )
}

export default function FileDock({ onOpen }) {
  return (
    <div className="flex flex-col items-end gap-2 sm:gap-3">
      {files.map((f) => (
        <FileCard key={f.id} file={f} onOpen={onOpen} />
      ))}
    </div>
  )
}
