import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import UserLogin from './components/UserLogin/UserLogin.jsx'
import UserRegister from './components/UserRegister/UserRegister.jsx'
import Chat from './components/Chat/Chat.jsx'
import Home from './components/Home/Home.jsx'

const router = createBrowserRouter([
  {path: "/", element: <Home />},
  {path: "/login", element: <UserLogin />},
  {path: "/register", element: <UserRegister />},
  {path: "/chat", element: <Chat />},
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
