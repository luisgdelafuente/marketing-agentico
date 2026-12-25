import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const url = env.VITE_SITE_URL || env.URL
  return {
    plugins: [react()],
    define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(url ? new URL(url).origin : '') },
    ssr: { noExternal: ['react-helmet-async', 'react-router-dom'] },
    build: { target: 'es2022' }
  }
})
