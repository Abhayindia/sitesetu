import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

// Deployed to https://abhayindia.github.io/sitesetu/ (GitHub Pages project site).
// Two pages: the SiteSetu homepage and the flagship animated sample site.
export default defineConfig({
  base: '/sitesetu/',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        masala: fileURLToPath(new URL('./work/masala-lane/index.html', import.meta.url)),
      },
    },
  },
})
