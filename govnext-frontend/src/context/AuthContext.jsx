import { createContext, useContext, useState, useEffect } from 'react'
import api from '../api/axios.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored && token) {
      setUser(JSON.parse(stored))
    }
    setLoading(false)
  }, [token])

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password })
    const { token: t, email: e, name } = res.data
    localStorage.setItem('token', t)
    localStorage.setItem('user', JSON.stringify({ email: e, name }))
    setToken(t)
    setUser({ email: e, name })
    return res.data
  }

  const register = async (name, email, password) => {
    const res = await api.post('/auth/register', { name, email, password })
    const { token: t, email: e, name: n } = res.data
    localStorage.setItem('token', t)
    localStorage.setItem('user', JSON.stringify({ email: e, name: n }))
    setToken(t)
    setUser({ email: e, name: n })
    return res.data
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
