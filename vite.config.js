import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel serves api/send-email.js as a serverless function in prod/preview.
// `vite dev` has no notion of that, so this plugin handles the same route
// locally by calling the same shared handler logic.
function contactApiDevMiddleware() {
  return {
    name: 'contact-api-dev-middleware',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '')
      Object.assign(process.env, env)

      server.middlewares.use('/api/send-email', async (req, res, next) => {
        if (req.method !== 'POST') return next()

        let raw = ''
        req.on('data', (chunk) => {
          raw += chunk
        })
        req.on('end', async () => {
          const { sendContactEmail } = await import('./api/_sendEmail.js')
          let payload = {}
          try {
            payload = raw ? JSON.parse(raw) : {}
          } catch {
            res.writeHead(400, { 'Content-Type': 'application/json' })
            return res.end(JSON.stringify({ error: 'Invalid JSON' }))
          }
          const { status, body } = await sendContactEmail(payload)
          res.writeHead(status, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify(body))
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), contactApiDevMiddleware()],
  server: {
    port: 5173,
  },
})
