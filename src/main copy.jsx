import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./assets/css/style.css"
import UserProfile from './assets/components/basic/UserProfile'
import Logo from './assets/components/logo/logo'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="bg-red-500">
      <div>
        Welcome
    </div>
    <UserProfile/>
    <UserProfile
    avatar='https://images.bisnis.com/posts/2023/05/16/1656364/241019-tri-bisnis-20-luhut-2.jpg'
    username='Leo'
    email='test@mail.com'/>
      </div>
      <div>
        <Logo/>
      </div>
  </StrictMode>,
)
