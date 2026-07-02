import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

// NOTE: React.StrictMode is intentionally omitted. Its dev-only double-invocation
// of effects conflicts with GSAP ScrollTrigger pinning (pin-spacer DOM wrapping),
// causing "removeChild" reconciliation errors. Production behaviour is unaffected.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
