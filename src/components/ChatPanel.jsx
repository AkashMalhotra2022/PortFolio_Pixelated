import { useEffect, useRef, useState } from 'react'
import { FiSend } from 'react-icons/fi'

const STARTERS = [
  'What did Akash do at L&T Technology Services?',
  'Tell me about the FlyWise project.',
  'What are his strongest data engineering skills?',
  'Is he open to new roles?',
]

const GREETING = {
  role: 'assistant',
  content:
    "Hi! I'm akash-bot. Ask me anything about Akash's experience, projects, or skills — I answer only from his résumé and LinkedIn.",
}

export default function ChatPanel() {
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const scrollRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  async function send(text) {
    const question = text.trim()
    if (!question || busy) return
    setInput('')

    const history = [...messages, { role: 'user', content: question }]
    // add an empty assistant message we stream into
    setMessages([...history, { role: 'assistant', content: '' }])
    setBusy(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // send only real turns (skip the local greeting)
        body: JSON.stringify({ messages: history.filter((m, i) => !(i === 0 && m === GREETING)) }),
      })

      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || `Request failed (${res.status})`)
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let acc = ''
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        acc += decoder.decode(value, { stream: true })
        setMessages((prev) => {
          const next = [...prev]
          next[next.length - 1] = { role: 'assistant', content: acc }
          return next
        })
      }
    } catch (err) {
      setMessages((prev) => {
        const next = [...prev]
        next[next.length - 1] = { role: 'error', content: err.message || 'Something went wrong.' }
        return next
      })
    } finally {
      setBusy(false)
      inputRef.current?.focus()
    }
  }

  const lastIsEmptyAssistant =
    busy && messages[messages.length - 1]?.role === 'assistant' && messages[messages.length - 1].content === ''

  return (
    <div className="flex h-[70vh] max-h-[640px] flex-col">
      {/* history */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-5">
        {messages.map((m, i) => {
          if (m.role === 'user') {
            return (
              <p key={i} className="term-text">
                <span style={{ color: 'var(--text-dim)' }}>you:~$ </span>
                <span style={{ color: 'var(--white)' }}>{m.content}</span>
              </p>
            )
          }
          if (m.role === 'error') {
            return (
              <p key={i} className="term-text" style={{ color: '#ff7b9c' }}>
                [error] {m.content}
              </p>
            )
          }
          return (
            <p key={i} className="term-text">
              <span style={{ color: 'var(--green)' }}>akash-bot&gt; </span>
              <span style={{ color: 'var(--text)' }}>{m.content}</span>
              {busy && i === messages.length - 1 && m.content !== '' && (
                <span className="ml-0.5 inline-block h-4 w-2 animate-blink align-middle" style={{ background: 'var(--green)' }} />
              )}
            </p>
          )
        })}

        {lastIsEmptyAssistant && (
          <p className="term-text" style={{ color: 'var(--text-dim)' }}>
            akash-bot&gt; thinking
            <span className="animate-blink">_</span>
          </p>
        )}

        {/* starter chips (only before the first question) */}
        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {STARTERS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="term-text px-2 py-1 text-left"
                style={{ border: '2px solid var(--panel-border)', color: 'var(--green)' }}
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* input */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
        className="flex items-center gap-2 border-t-2 p-3"
        style={{ borderColor: 'var(--panel-border)' }}
      >
        <span className="term-text shrink-0" style={{ color: 'var(--green)' }}>
          ask@akash:~$
        </span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="ask about Akash…"
          disabled={busy}
          className="term-text flex-1 bg-transparent outline-none"
          style={{ color: 'var(--white)' }}
          aria-label="Ask a question about Akash"
        />
        <button type="submit" disabled={busy || !input.trim()} className="pixel-btn !p-2" aria-label="Send">
          <FiSend className="h-4 w-4" />
        </button>
      </form>
    </div>
  )
}
