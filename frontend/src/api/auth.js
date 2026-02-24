import axiosInstance from './axiosInstance'

export const authAPI = {
  signup: (data) => axiosInstance.post('/auth/signup', data),
  
  login: (data) => axiosInstance.post('/auth/login', data),
  
  logout: () => axiosInstance.post('/auth/logout'),
  
  forgotPassword: (email) => axiosInstance.post('/auth/forgot-password', { email }),
  
  resetPassword: (data) => axiosInstance.post('/auth/reset-password', data),
  
  updateRole: (userid, role) => axiosInstance.put(`/auth/user/role/${userid}`, { role }),
  
  updateUser: (userid, name) => axiosInstance.put(`/auth/user/update/${userid}`, { name })
}
