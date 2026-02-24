import React from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { Landing } from './pages/Landing'
import { Login } from './pages/Login'
import { Signup } from './pages/Signup'
import { ForgotPassword } from './pages/ForgotPassword'
import { ResetPassword } from './pages/ResetPassword'
import { Todos } from './pages/Todos'
import './index.css'

function ProtectedRoute({ children }) {
  const { auth, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  return auth ? children : <Navigate to="/login" replace />
}

function AppRoutes() {
  const { auth } = useAuth()

  return (
    <Routes>
      <Route path="/" element={auth ? <Navigate to="/todos" replace /> : <Landing />} />
      <Route path="/login" element={auth ? <Navigate to="/todos" replace /> : <Login />} />
      <Route path="/signup" element={auth ? <Navigate to="/todos" replace /> : <Signup />} />
      <Route path="/forgot-password" element={auth ? <Navigate to="/todos" replace /> : <ForgotPassword />} />
      <Route path="/reset-password" element={auth ? <Navigate to="/todos" replace /> : <ResetPassword />} />
      <Route
        path="/todos"
        element={
          <ProtectedRoute>
            <Todos />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to={auth ? "/todos" : "/"} replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ThemeProvider>
          <AppRoutes />
        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
