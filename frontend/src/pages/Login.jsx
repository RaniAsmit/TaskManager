import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../api/auth'
import { CaptchaBox } from '../components/CaptchaBox'
import { generateCaptcha } from '../utils/captcha'
import { validateEmail, validatePassword, validateCaptcha } from '../utils/validators'

export function Login() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [captcha, setCaptcha] = useState(() => generateCaptcha())
  const [captchaAnswer, setCaptchaAnswer] = useState('')
  const [error, setError] = useState('')
  const [captchaError, setCaptchaError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setCaptchaError('')

    if (!validateEmail(email)) {
      setError('Please enter a valid email')
      return
    }

    if (!validatePassword(password)) {
      setError('Password must be at least 6 characters')
      return
    }

    if (!validateCaptcha(captchaAnswer, captcha.answer)) {
      setCaptchaError('Incorrect answer')
      setCaptcha(generateCaptcha())
      setCaptchaAnswer('')
      return
    }

    try {
      setLoading(true)
      const response = await authAPI.login({ email, password })
      const { token, userid, name, role } = response.data.data

      login({ token, userid, name, email, role })
      navigate('/todos')
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed'
      const statusCode = err.response?.status
      
      // Provide detailed user-friendly error messages based on the error
      if (statusCode === 401) {
        if (errorMessage.toLowerCase().includes('user not found') || errorMessage.toLowerCase().includes('not registered')) {
          setError('❌ No account found with this email. Please sign up first.')
        } else if (errorMessage.toLowerCase().includes('incorrect password') || errorMessage.toLowerCase().includes('invalid password')) {
          setError('❌ Incorrect password. Please check and try again.')
        } else if (errorMessage.toLowerCase().includes('invalid credentials')) {
          setError('❌ Invalid email or password. Please try again.')
        } else {
          setError(`❌ Authentication failed: ${errorMessage}`)
        }
      } else if (statusCode === 400) {
        setError(`❌ Invalid input: ${errorMessage}`)
      } else if (statusCode === 403) {
        setError('❌ Access denied. Your account may be disabled.')
      } else if (statusCode === 500) {
        setError('❌ Server error. Please try again later.')
      } else if (err.message === 'Network Error') {
        setError('❌ Network error. Please check your connection and try again.')
      } else {
        setError(`❌ ${errorMessage}`)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4 overflow-hidden">
      <div 
        className={`w-full max-w-md transform transition-all duration-700 ease-out ${
          isVisible 
            ? 'opacity-100 translate-y-0 translate-x-0' 
            : 'opacity-0 translate-y-10 translate-x-10'
        }`}
      >
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 border border-gray-100 dark:border-gray-700">
          <div className="mb-2 h-1 w-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Sign in to your account</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="input-field"
              />
            </div>

            <CaptchaBox
              question={captcha.question}
              answer={captchaAnswer}
              onChange={setCaptchaAnswer}
              error={captchaError}
            />

            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-900 border-l-4 border-red-500 rounded-lg text-red-700 dark:text-red-200 text-sm font-medium">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <span>{error}</span>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="text-center text-gray-600 dark:text-gray-400 mt-6">
            Don't have an account?{' '}
            <Link to="/signup" className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 font-medium">
              Sign up
            </Link>
          </p>

          <p className="text-center text-gray-600 dark:text-gray-400 mt-4">
            <Link to="/forgot-password" className="text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400">
              Forgot password?
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
