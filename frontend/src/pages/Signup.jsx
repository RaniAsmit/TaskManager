import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../api/auth'
import { CaptchaBox } from '../components/CaptchaBox'
import { generateCaptcha } from '../utils/captcha'
import { validateEmail, validatePassword, validateName, validatePasswords, validateCaptcha } from '../utils/validators'

export function Signup() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])
  const navigate = useNavigate()
  const { login } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [captcha, setCaptcha] = useState(() => generateCaptcha())
  const [captchaAnswer, setCaptchaAnswer] = useState('')
  const [error, setError] = useState('')
  const [captchaError, setCaptchaError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setCaptchaError('')

    if (!validateName(name)) {
      setError('Name must be at least 2 characters')
      return
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email')
      return
    }

    if (!validatePasswords(password, confirmPassword)) {
      setError('Passwords must be at least 6 characters and match')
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
      const response = await authAPI.signup({ name, email, password })

      // Auto-login after signup
      const loginResponse = await authAPI.login({ email, password })
      const { token, userid, role } = loginResponse.data.data

      login({ token, userid, name, email, role })
      navigate('/todos')
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed')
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
            : 'opacity-0 translate-y-10 -translate-x-10'
        }`}
      >
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 border border-gray-100 dark:border-gray-700">
          <div className="mb-2 h-1 w-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Create Account
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Join us today and get started</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="input-field"
              />
            </div>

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
                placeholder="At least 6 characters"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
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
              <div className="p-3 bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg text-red-700 dark:text-red-200 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating account...' : 'Sign Up'}
            </button>
          </form>

          <p className="text-center text-gray-600 dark:text-gray-400 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 font-medium">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
