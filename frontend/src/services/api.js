import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

// Attach token on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sl_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('sl_token')
      localStorage.removeItem('sl_user')
      window.location.href = '/'
    }
    return Promise.reject(err)
  }
)

// Auth
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login:    (data) => api.post('/auth/login', data),
  selectClass: (hunterClass) => api.patch('/auth/select-class', { hunterClass }),
  getMe:    () => api.get('/auth/me'),
}

// Tasks
export const taskAPI = {
  create:   (data) => api.post('/tasks', data),
  getAll:   (params) => api.get('/tasks', { params }),
  complete: (id) => api.patch(`/tasks/${id}/complete`),
  delete:   (id) => api.delete(`/tasks/${id}`),
  getStats: () => api.get('/tasks/stats'),
}

// AI
export const aiAPI = {
  getAssessment:     () => api.get('/ai/assessment'),
  suggestDifficulty: (title, description) => api.post('/ai/suggest-difficulty', { title, description }),
}

export default api
