import api from './api';

export const blockchainService = {
  list: (params) => api.get('/blockchain/events', { params }).then((r) => r.data.data),
  getById: (id) => api.get(`/blockchain/events/${id}`).then((r) => r.data.data.transaction),
  verify: (id) => api.get(`/blockchain/verify/${id}`).then((r) => r.data.data),
};
