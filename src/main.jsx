import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import BugReporterGuide from './BugReporterGuide.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BugReporterGuide />
  </StrictMode>,
)
