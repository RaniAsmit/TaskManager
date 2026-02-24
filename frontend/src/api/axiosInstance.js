import axios from 'axios'
import { useAuth } from '../context/AuthContext'

const API_BASE_URL = 'http://localhost:8080/api'

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Interceptor to add token to requests
axiosInstance.interceptors.request.use(
  (config) => {
    const auth = localStorage.getItem('auth')
    if (auth) {
      try {
        const authData = JSON.parse(auth)
        if (authData.token) {
          config.headers.Authorization = `Bearer ${authData.token}`
        }
      } catch (err) {
        console.error('Failed to parse auth:', err)
      }
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Interceptor to handle 401 responses
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth and redirect to login
      localStorage.removeItem('auth')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default axiosInstance
