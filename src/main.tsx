//import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import GlobalStyles from './shared/components/styles/GlobalStyles'
import App from './app/App.tsx'
import "./shared/components/styles/tailwind.css"

createRoot(document.getElementById('root')!).render(
  <>
    <GlobalStyles>
      <App />
    </GlobalStyles>
  </>
)
