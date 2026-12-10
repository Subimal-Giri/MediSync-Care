import api from './api';

export const donorService = {
  getProfile: () => api.get('/donors/profile').then((r) => r.data.data.profile),
  upsertProfile: (payload) => api.patch('/donors/profile', payload).then((r) => r.data.data.profile),
  donations: {
    create: (payload) => api.post('/donations', payload).then((r) => r.data.data.donation),
    mine: (params) => api.get('/donations', { params }).then((r) => r.data.data),
    getById: (id) => api.get(`/donations/${id}`).then((r) => r.data.data.donation),
    cancel: (id) => api.patch(`/donations/${id}/cancel`).then((r) => r.data.data.donation),
    pending: (params) => api.get('/donations/pending', { params }).then((r) => r.data.data),
    approve: (id, payload) => api.patch(`/donations/${id}/approve`, payload).then((r) => r.data.data.donation),
    reject: (id, payload) => api.patch(`/donations/${id}/reject`, payload).then((r) => r.data.data.donation),
  },
};
