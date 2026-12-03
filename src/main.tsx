import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// The build prerenders this page (scripts/prerender.mjs), so hydrate when markup is present; dev starts empty.
const root = document.getElementById('root')!
const app = <StrictMode><App /></StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, app); else createRoot(root).render(app)
