import api from './api'

const authService = {
  register: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  getProfile: (headers) => api.get('/auth/profile', { headers }),
  updateProfile: (payload, headers) => api.put('/users/profile', payload, { headers })
}

export default authService
