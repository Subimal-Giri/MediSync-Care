import api from './api';

export const receiverService = {
  getProfile: () => api.get('/receivers/profile').then((r) => r.data.data.profile),
  upsertProfile: (payload) => api.patch('/receivers/profile', payload).then((r) => r.data.data.profile),
};
