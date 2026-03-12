import React, { useState} from "react";
import { Link } from "react-router-dom";

function UserRegister() {

      const [formData, setFormData] = useState({
    username: "",
    email: "",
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

      const response = await fetch("http://localhost:5000/user/register", {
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

      setMessage("User registered successfully!")

      setFormData({
        username: "",
        email: "",
        password: ""
      })

    } catch (error) {
      setMessage("Server error")
    }
  }


    return (
        <>
            <div>
              <Link to={"/"}>Home</Link>
                <h2>Register</h2>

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
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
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
                    Register
                </button>

                </form>

                {message && <p>{message}</p>}

            </div>
        </>
    )
}


export default UserRegister