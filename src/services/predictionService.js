import api from './api'

const predictionService = {
  uploadImage: (formData, headers, onUploadProgress) =>
    api.post('/predictions/upload', formData, {
      headers: {
        ...headers,
        'Content-Type': 'multipart/form-data'
      },
      onUploadProgress
    }),
  predict: (payload, headers) => api.post('/predictions/predict', payload, { headers }),
  history: (headers) => api.get('/predictions/history', { headers }),
  getById: (id, headers) => api.get(`/predictions/${id}`, { headers }),
  deletePrediction: (id, headers) => api.delete(`/predictions/${id}`, { headers })
}

export default predictionService
