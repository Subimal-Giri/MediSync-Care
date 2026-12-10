import api from './api';

export const hospitalService = {
  list: (params) => api.get('/hospitals', { params }).then((r) => r.data.data),
  getById: (id) => api.get(`/hospitals/${id}`).then((r) => r.data.data.hospital),
  nearby: (params) => api.get('/hospitals/nearby', { params }).then((r) => r.data.data.results),
  emergencySearch: (payload) => api.post('/emergency', payload).then((r) => r.data.data.results),
  create: (payload) => api.post('/hospitals', payload).then((r) => r.data.data.hospital),
};
