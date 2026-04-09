import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { authAPI } from '../services/api'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('sl_user')
    const token  = localStorage.getItem('sl_token')
    if (stored && token) {
      setUser(JSON.parse(stored))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const res = await authAPI.login({ email, password })
    localStorage.setItem('sl_token', res.data.token)
    localStorage.setItem('sl_user', JSON.stringify(res.data.user))
    setUser(res.data.user)
    return res.data
  }

  const register = async (data) => {
    const res = await authAPI.register(data)
    localStorage.setItem('sl_token', res.data.token)
    localStorage.setItem('sl_user', JSON.stringify(res.data.user))
    setUser(res.data.user)
    return res.data
  }

  const selectClass = async (hunterClass) => {
    const res = await authAPI.selectClass(hunterClass)
    const updated = { ...user, hunterClass, xpMultiplier: res.data.xpMultiplier }
    localStorage.setItem('sl_user', JSON.stringify(updated))
    setUser(updated)
    return res.data
  }

  const updateUser = useCallback((updates) => {
    setUser(prev => {
      const updated = { ...prev, ...updates }
      localStorage.setItem('sl_user', JSON.stringify(updated))
      return updated
    })
  }, [])

  const logout = () => {
    localStorage.removeItem('sl_token')
    localStorage.removeItem('sl_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, selectClass, updateUser, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
