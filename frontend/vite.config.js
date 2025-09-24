import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: [
      "vscode-845da266-4f34-48e6-a4f8-6e6d4e5d160c.preview.emergentagent.com"
    ],
    host: '0.0.0.0',
    port: 3000,
    hmr: {
      port: 3000
    }
  }
})