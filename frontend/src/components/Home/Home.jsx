import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {

 const [userLoggedIn, setUserLoggedIn] = useState(false)

  useEffect(() => {
    if(localStorage.getItem("token")){
      setUserLoggedIn(true)
    }
  }, [])

  //<UserRegister />
  return (
    <>
       { userLoggedIn ? <h2>Welcome!!</h2> : <Link to={"/login"}>Login!</Link>} 
         { userLoggedIn ? null : <Link to={"/register"}>Regiter</Link>}
        <Link to={"/chat"}>Chat!</Link>
    </>
  )
}


export default Home