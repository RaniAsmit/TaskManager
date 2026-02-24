import React, { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check localStorage for saved auth data
    const savedAuth = localStorage.getItem('auth')
    if (savedAuth) {
      try {
        setAuth(JSON.parse(savedAuth))
      } catch (err) {
        console.error('Failed to parse auth from localStorage:', err)
        localStorage.removeItem('auth')
      }
    }
    setLoading(false)
  }, [])

  const login = (authData) => {
    setAuth(authData)
    localStorage.setItem('auth', JSON.stringify(authData))
  }

  const logout = () => {
    setAuth(null)
    localStorage.removeItem('auth')
  }

  const updateUserInfo = (updatedData) => {
    const updated = { ...auth, ...updatedData }
    setAuth(updated)
    localStorage.setItem('auth', JSON.stringify(updated))
  }

  return (
    <AuthContext.Provider value={{ auth, login, logout, updateUserInfo, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
