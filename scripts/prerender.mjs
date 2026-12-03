// Prerenders the React pages into dist/ after `vite build`, so the hero and LCP image are in the first HTML response and
// paint before any JavaScript runs (DESIGN-RULES.md section 2: poster first). main.tsx then hydrates this markup.
// Run after vite build with the same BASE_PATH as the build.
import { createServer } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'
import { createElement, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'

const PAGES = [
  ['dist/index.html', '/src/App.tsx'],
  ['dist/work/masala-lane/index.html', '/src/sample/MasalaLane.tsx'],
]

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
try {
  for (const [file, entry] of PAGES) {
    const { default: Page } = await vite.ssrLoadModule(entry)
    const markup = renderToString(createElement(StrictMode, null, createElement(Page)))
    const html = await readFile(file, 'utf8')
    if (!html.includes('<div id="root"></div>')) throw new Error(`${file}: empty #root not found`)
    await writeFile(file, html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`))
    console.log(`prerendered ${file} (${Math.round(markup.length / 1024)} KB)`)
  }
} finally {
  await vite.close()
}
