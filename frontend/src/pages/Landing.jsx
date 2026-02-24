import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../api/auth'
import { CaptchaBox } from '../components/CaptchaBox'
import { ThemeToggle } from '../components/ThemeToggle'
import { generateCaptcha } from '../utils/captcha'
import { validateEmail, validatePassword, validateCaptcha } from '../utils/validators'

export function Landing() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [captcha, setCaptcha] = useState(() => generateCaptcha())
  const [captchaAnswer, setCaptchaAnswer] = useState('')
  const [error, setError] = useState('')
  const [captchaError, setCaptchaError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLoginSubmit = async (e) => {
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

  const handleSignupSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setCaptchaError('')

    if (!name.trim()) {
      setError('Name is required')
      return
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email')
      return
    }

    if (!validatePassword(password)) {
      setError('Password must be at least 6 characters')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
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
      await authAPI.signup({ name, email, password })
      setError('')
      setIsLogin(true)
      setEmail('')
      setPassword('')
      setName('')
      setConfirmPassword('')
      setCaptchaAnswer('')
      setCaptcha(generateCaptcha())
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Signup failed'
      setError(`❌ ${errorMessage}`)
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setEmail('')
    setPassword('')
    setName('')
    setConfirmPassword('')
    setCaptchaAnswer('')
    setError('')
    setCaptchaError('')
    setCaptcha(generateCaptcha())
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-200 dark:bg-indigo-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-200 dark:bg-pink-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left side - Features */}
            <div className="text-center lg:text-left space-y-6 lg:space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 leading-tight">
                  TaskFlow
                </h1>
                <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 font-light">
                  Master Your Tasks, Master Your Time
                </p>
              </div>

              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
                Organize, prioritize, and track your tasks with an intuitive interface. Stay focused on what matters most.
              </p>

              {/* Features list */}
              <div className="space-y-4 pt-4">
                {[
                  { icon: '✨', title: 'Beautiful Design', desc: 'Modern UI with smooth interactions' },
                  { icon: '⚡', title: 'Lightning Fast', desc: 'Instant task updates and syncing' },
                  { icon: '🎯', title: 'Smart Organization', desc: 'Filter by status, priority, and more' },
                  { icon: '🌙', title: 'Dark Mode', desc: 'Easy on the eyes, anytime' }
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <span className="text-3xl">{feature.icon}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{feature.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-200 dark:border-gray-700">
                {[
                  { number: '10K+', label: 'Active Users' },
                  { number: '100K+', label: 'Tasks Created' },
                  { number: '99.9%', label: 'Uptime' }
                ].map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{stat.number}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side - Auth Form */}
            <div className="w-full">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl bg-opacity-95 dark:bg-opacity-95 border border-gray-100 dark:border-gray-700">
                {/* Form header tabs */}
                <div className="grid grid-cols-2 border-b border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => {
                      setIsLogin(true)
                      resetForm()
                    }}
                    className={`py-4 font-semibold transition-all ${
                      isLogin
                        ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50 dark:bg-indigo-900 dark:bg-opacity-30'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
                    }`}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      setIsLogin(false)
                      resetForm()
                    }}
                    className={`py-4 font-semibold transition-all ${
                      !isLogin
                        ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50 dark:bg-indigo-900 dark:bg-opacity-30'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
                    }`}
                  >
                    Sign Up
                  </button>
                </div>

                {/* Form content */}
                <div className="p-8 sm:p-10">
                  {isLogin ? (
                    <form onSubmit={handleLoginSubmit} className="space-y-5">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="input-field"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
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
                        <div className="p-4 bg-red-50 dark:bg-red-900 dark:bg-opacity-30 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-200 text-sm font-medium">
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
                        className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                      >
                        {loading ? (
                          <span className="flex items-center justify-center gap-2">
                            <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Logging in...
                          </span>
                        ) : (
                          'Login to TaskFlow'
                        )}
                      </button>

                      <div className="relative py-2">
                        <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                          <span className="px-2 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400">or</span>
                        </div>
                      </div>

                      <p className="text-center text-gray-600 dark:text-gray-400">
                        Don't have an account?{' '}
                        <button
                          type="button"
                          onClick={() => {
                            setIsLogin(false)
                            resetForm()
                          }}
                          className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-semibold transition"
                        >
                          Sign up now
                        </button>
                      </p>

                      <Link
                        to="/forgot-password"
                        className="block text-center text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition"
                      >
                        Forgot your password?
                      </Link>
                    </form>
                  ) : (
                    <form onSubmit={handleSignupSubmit} className="space-y-5">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="John Doe"
                          className="input-field"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="input-field"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Password
                        </label>
                        <input
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Create a strong password"
                          className="input-field"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Confirm Password
                        </label>
                        <input
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Confirm your password"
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
                        <div className="p-4 bg-red-50 dark:bg-red-900 dark:bg-opacity-30 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-200 text-sm font-medium">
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
                        className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                      >
                        {loading ? (
                          <span className="flex items-center justify-center gap-2">
                            <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Creating account...
                          </span>
                        ) : (
                          'Create Account'
                        )}
                      </button>

                      <div className="relative py-2">
                        <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                          <span className="px-2 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400">or</span>
                        </div>
                      </div>

                      <p className="text-center text-gray-600 dark:text-gray-400">
                        Already have an account?{' '}
                        <button
                          type="button"
                          onClick={() => {
                            setIsLogin(true)
                            resetForm()
                          }}
                          className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-semibold transition"
                        >
                          Login here
                        </button>
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
