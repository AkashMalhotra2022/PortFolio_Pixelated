import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Dev-only middleware that mirrors the Vercel function at /api/chat so the
// chatbot works under `npm run dev`. In production, Vercel serves api/chat.js.
function chatApiDevPlugin(env) {
  // make keys available to api/_core.js (which reads process.env)
  if (env.OPENAI_API_KEY) process.env.OPENAI_API_KEY = env.OPENAI_API_KEY
  if (env.OPENAI_MODEL) process.env.OPENAI_MODEL = env.OPENAI_MODEL

  return {
    name: 'chat-api-dev',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        try {
          const chunks = []
          for await (const c of req) chunks.push(c)
          const body = Buffer.concat(chunks).toString('utf-8')

          // import lazily so edits hot-reload during dev
          const { handleChat } = await server.ssrLoadModule('/api/_core.js')
          const request = new Request('http://localhost/api/chat', {
            method: req.method,
            headers: {
              'Content-Type': 'application/json',
              'x-forwarded-for':
                req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '127.0.0.1',
            },
            body: req.method === 'POST' ? body : undefined,
          })
          const response = await handleChat(request)

          res.statusCode = response.status
          response.headers.forEach((v, k) => res.setHeader(k, v))

          if (response.body) {
            const reader = response.body.getReader()
            while (true) {
              const { done, value } = await reader.read()
              if (done) break
              res.write(Buffer.from(value))
            }
          }
          res.end()
        } catch (err) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: err.message }))
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), chatApiDevPlugin(env)],
  }
})
