import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { theme } from './data/theme'

// theme.js → CSS variables (bg-brand, bg-ink, ... follow it)
const root = document.documentElement
root.style.setProperty('--color-brand', theme.brand)
root.style.setProperty('--color-brand-soft', theme.brandSoft)
root.style.setProperty('--color-ink', theme.ink)
root.style.setProperty('--color-line', theme.line)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
