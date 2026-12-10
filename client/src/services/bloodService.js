import api from './api';

export const bloodService = {
  availability: (params) => api.get('/blood/availability', { params }).then((r) => r.data.data.inventory),
  byGroup: (bloodGroup) => api.get(`/blood/${bloodGroup}`).then((r) => r.data.data),
  units: {
    list: (params) => api.get('/blood/units', { params }).then((r) => r.data.data),
    add: (payload) => api.post('/blood/units', payload).then((r) => r.data.data.unit),
    expiring: (days) => api.get('/blood/units/expiring', { params: { days } }).then((r) => r.data.data.units),
    lowStock: () => api.get('/blood/units/low-stock').then((r) => r.data.data.lowStock),
  },
  requests: {
    create: (payload) => api.post('/blood-requests', payload).then((r) => r.data.data.request),
    mine: (params) => api.get('/blood-requests', { params }).then((r) => r.data.data),
    pending: (params) => api.get('/blood-requests/pending', { params }).then((r) => r.data.data),
    getById: (id) => api.get(`/blood-requests/${id}`).then((r) => r.data.data.request),
    cancel: (id) => api.patch(`/blood-requests/${id}/cancel`).then((r) => r.data.data.request),
    approve: (id) => api.patch(`/blood-requests/${id}/approve`).then((r) => r.data.data.request),
    reject: (id, reason) => api.patch(`/blood-requests/${id}/reject`, { reason }).then((r) => r.data.data.request),
    fulfill: (id) => api.patch(`/blood-requests/${id}/fulfill`).then((r) => r.data.data.request),
  },
};
