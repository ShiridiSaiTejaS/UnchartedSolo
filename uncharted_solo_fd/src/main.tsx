import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import GlobalNav  from'./GlobalNav.tsx'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlobalNav />
    <App />
  </StrictMode>,
)
