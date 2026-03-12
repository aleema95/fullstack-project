import React, { useState } from "react";
import { Link } from "react-router-dom";

function UserLogin () {
    
    const [formData, setFormData] = useState({
        username: "",
        password: ""
      })
    
      const [message, setMessage] = useState("")
    
      const handleChange = (e) => {
        setFormData({
          ...formData,
          [e.target.name]: e.target.value
        })
      }
    


     const handleSubmit = async (e) => {
    e.preventDefault()

    try {

      const response = await fetch("http://localhost:5000/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message)
        return
      }

      localStorage.setItem("token", data.token)

      setMessage("User logged successfully!")

      setFormData({
        username: "",
        password: ""
      })

      window.location.reload()

    } catch (error) {
      setMessage("Server error")
    }
  }

    return (
        <>
             <div>
              <Link to={"/"}>Home</Link>
                <h2>Login</h2>

                <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button type="submit">
                    Login
                </button>

                </form>

                {message && <p>{message}</p>}

            </div>
        </>
    )
}


export default UserLogin