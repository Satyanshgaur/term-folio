import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Serves api/ask.ts on the dev server, so `ask` works on localhost without `vercel dev`.
// Put OPENROUTER_API_KEY in .env.local (git-ignored).
function devApi(): Plugin {
  return {
    name: 'dev-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '')
      if (env.OPENROUTER_API_KEY && !process.env.OPENROUTER_API_KEY) process.env.OPENROUTER_API_KEY = env.OPENROUTER_API_KEY
      server.middlewares.use('/api/ask', async (req, res) => {
        const chunks: Buffer[] = []
        for await (const c of req) chunks.push(c as Buffer)
        let body: unknown = {}
        try { body = JSON.parse(Buffer.concat(chunks).toString() || '{}') } catch { /* leave empty */ }
        const shim = Object.assign(res, {
          status(code: number) { res.statusCode = code; return shim },
          json(data: unknown) { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(data)); return shim },
        })
        const mod = await server.ssrLoadModule('/api/ask.ts')
        await mod.default(Object.assign(req, { body }), shim)
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), devApi()],
  server: {
    port: 3000,
  }
})
