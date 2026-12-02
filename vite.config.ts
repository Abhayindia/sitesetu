import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

// Deployed to https://abhayindia.github.io/sitesetu/ (GitHub Pages) and https://sitesetu.pages.dev (Cloudflare Pages, BASE_PATH=/).
// Two pages: the SiteSetu homepage and the flagship animated sample site.
export default defineConfig({
  // GitHub Pages serves the site under /sitesetu/; Cloudflare Pages (or any root host) sets BASE_PATH=/
  base: process.env.BASE_PATH || '/sitesetu/',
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
