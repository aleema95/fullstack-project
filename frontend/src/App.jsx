import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import UserRegister from './components/UserRegister/UserRegister'
import './App.css'
import UserLogin from './components/UserLogin/UserLogin'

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
      {userLoggedIn ? <h1>You are Logged in!!</h1> :<UserLogin />}
    </>
  )
}

export default App
