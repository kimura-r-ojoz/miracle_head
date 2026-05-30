import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ServiceClosedPage from './components/ServiceClosedPage.jsx'
import { LanguageProvider } from './LanguageContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <ServiceClosedPage />
    </LanguageProvider>
  </StrictMode>,
)
