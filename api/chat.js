// Vercel serverless function (edge runtime) — thin wrapper over the shared core.
import { handleChat } from './_core.js'

export const config = { runtime: 'edge' }

export default function handler(request) {
  return handleChat(request)
}
