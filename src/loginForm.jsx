import { useMutation } from "@tanstack/react-query"
import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate= useNavigate();

  const onFormSubmit = useMutation({
    mutationFn: async (userData) => {
      const res = await axios.post("http://localhost:3000/api/login", userData)
      return res.data;
    },

    onSuccess: (data) => {
      console.log("Logged in successfully", data)
      // save token, redirect, etc.
       navigate("/posts") ;
    },

    onError: (err) => {
      console.log("Login failed", err)
    }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onFormSubmit.mutate({ email, password })
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        style={styles.input}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        style={styles.input}
      />

      <button type="submit" style={styles.button}>
        {onFormSubmit.isLoading ? "Logging in..." : "Login"}
      </button>
    </form>
  )
}

const styles = {
  form: {
    width: "300px",
    margin: "100px auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "8px",
    fontSize: "16px",
  },
  button: {
    padding: "8px",
    fontSize: "16px",
    cursor: "pointer",
  },
}

export default Login