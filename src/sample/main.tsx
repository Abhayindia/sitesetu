import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import MasalaLane from './MasalaLane'

createRoot(document.getElementById('root')!).render(<StrictMode><MasalaLane /></StrictMode>)
