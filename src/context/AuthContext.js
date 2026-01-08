// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react"
import axios from "axios"

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("adminToken"))
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`
    } else {
      delete axios.defaults.headers.common["Authorization"]
    }
  }, [token])

  const login = async (username, password) => {
    setLoading(true)
    try {
      const response = await axios.post("http://localhost:5000/api/admin/login", {
        username,
        password,
      })

      const { token: newToken } = response.data
      setToken(newToken)
      localStorage.setItem("adminToken", newToken)
      axios.defaults.headers.common["Authorization"] = `Bearer ${newToken}`

      return { success: true }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Login failed",
      }
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setToken(null)
    localStorage.removeItem("adminToken")
    delete axios.defaults.headers.common["Authorization"]
  }

  const value = {
    token,
    login,
    logout,
    loading,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}