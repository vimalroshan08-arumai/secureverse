import { createContext, useState, useEffect } from 'react'
import { loginUser, registerUser, getProfile } from '../services/authService'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      getProfile()
        .then(res => setUser(res.data))
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    try {
      const res = await loginUser(email, password)
      localStorage.setItem('token', res.data.token)
      setUser(res.data.user)
      return true
    } catch (err) {
      return false
    }
  }

  const register = async (name, email, password) => {
    try {
      const res = await registerUser(name, email, password)
      localStorage.setItem('token', res.data.token)
      setUser(res.data.user)
      return true
    } catch (err) {
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}