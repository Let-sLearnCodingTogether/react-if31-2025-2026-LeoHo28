import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./assets/css/style.css"
import Login from './pages/public/authentication/login/Login'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
    <Login/>
    </div>
  </StrictMode>,
)
