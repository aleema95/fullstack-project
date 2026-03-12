import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import UserRegister from './components/UserRegister/UserRegister'
import './App.css'
import UserLogin from './components/UserLogin/UserLogin'
import Chat from './components/Chat/Chat'

function App() {
  const [userLoggedIn, setUserLoggedIn] = useState(false)

  useEffect(() => {
    if(localStorage.getItem("token")){
      setUserLoggedIn(true)
    }
  }, [])

  //<UserRegister />
  return (
    <>
      <Chat />
    </>
  )
}

export default App
