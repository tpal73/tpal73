import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'b64-raw-loader',
      load(id) {
        if (id.endsWith('.b64')) {
          const content = fs.readFileSync(id, 'utf-8').trim()
          return `export default ${JSON.stringify(content)}`
        }
      }
    }
  ],
  server: {
    proxy: {
      '/api': { target: 'http://localhost:5000', changeOrigin: true }
    }
  }
})
