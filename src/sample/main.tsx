import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '../index.css'
import MasalaLane from './MasalaLane'

// Prerendered at build time (scripts/prerender.mjs): hydrate when markup is present; dev starts empty.
const root = document.getElementById('root')!
const app = <StrictMode><MasalaLane /></StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, app); else createRoot(root).render(app)
