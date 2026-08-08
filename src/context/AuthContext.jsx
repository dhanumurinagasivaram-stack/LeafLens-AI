import { createContext, useEffect, useMemo, useState } from 'react'

export const AuthContext = createContext({
  token: '',
  user: null,
  authHeaders: {},
  login: () => {},
  logout: () => {}
})

const getStoredToken = () => localStorage.getItem('leaflens_token') || ''
const getStoredUser = () => {
  const stored = localStorage.getItem('leaflens_user')
  return stored ? JSON.parse(stored) : null
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(getStoredToken())
  const [user, setUser] = useState(getStoredUser())

  useEffect(() => {
    if (token) {
      localStorage.setItem('leaflens_token', token)
    } else {
      localStorage.removeItem('leaflens_token')
    }
  }, [token])

  useEffect(() => {
    if (user) {
      localStorage.setItem('leaflens_user', JSON.stringify(user))
    } else {
      localStorage.removeItem('leaflens_user')
    }
  }, [user])

  const login = (data) => {
    setToken(data.token)
    setUser(data.user)
  }

  const logout = () => {
    setToken('')
    setUser(null)
  }

  const authHeaders = useMemo(
    () => ({ Authorization: token ? `Bearer ${token}` : '' }),
    [token]
  )

  return (
    <AuthContext.Provider value={{ token, user, login, logout, authHeaders }}>
      {children}
    </AuthContext.Provider>
  )
}
