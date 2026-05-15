import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

const backendUrl = "http://localhost:4000" 

function Login({ setToken }) {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submitHandler = async (e) => {
    e.preventDefault()

    try {
      const res = await axios.post(`${backendUrl}/api/user/admin`, {
        email,
        password
      })

      if (res.data.success) {
        localStorage.setItem("token", res.data.token)
        setToken(res.data.token)
        toast.success("Login Successful")
      } else {
        toast.error(res.data.message)
      }

    } catch (error) {
      console.log(error)
      toast.error("Login Failed")
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <form onSubmit={submitHandler} className="bg-white p-6 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="w-full bg-blue-600 text-white p-2 rounded">
          Login
        </button>
      </form>
    </div>
  )
}

export default Login
