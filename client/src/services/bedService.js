import api from './api';

export const bedService = {
  listAvailable: (params) => api.get('/beds/available', { params }).then((r) => r.data.data.beds),
  listByHospital: (hospitalId) => api.get(`/beds/hospital/${hospitalId}`).then((r) => r.data.data.beds),
  create: (payload) => api.post('/beds', payload).then((r) => r.data.data.bed),
  updateStatus: (id, status) => api.patch(`/beds/${id}/status`, { status }).then((r) => r.data.data.bed),
  requests: {
    create: (payload) => api.post('/bed-requests', payload).then((r) => r.data.data.request),
    mine: (params) => api.get('/bed-requests', { params }).then((r) => r.data.data),
    pending: (params) => api.get('/bed-requests/pending', { params }).then((r) => r.data.data),
    getById: (id) => api.get(`/bed-requests/${id}`).then((r) => r.data.data.request),
    cancel: (id) => api.patch(`/bed-requests/${id}/cancel`).then((r) => r.data.data.request),
    approve: (id) => api.patch(`/bed-requests/${id}/approve`).then((r) => r.data.data.request),
    reject: (id, reason) => api.patch(`/bed-requests/${id}/reject`, { reason }).then((r) => r.data.data.request),
    allocate: (id) => api.patch(`/bed-requests/${id}/allocate`).then((r) => r.data.data.request),
  },
};
