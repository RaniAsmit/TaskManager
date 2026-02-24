import axiosInstance from './axiosInstance'

export const tasksAPI = {
  createTask: (data) => axiosInstance.post('/tasks', data),
  
  getAllTasks: () => axiosInstance.get('/tasks'),
  
  updateTask: (taskid, data) => axiosInstance.put(`/tasks/${taskid}`, data),
  
  deleteTask: (taskid) => axiosInstance.delete(`/tasks/${taskid}`)
}
