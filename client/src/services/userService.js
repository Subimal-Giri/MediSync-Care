import api from './api';

export const userService = {
  updateMe: (payload) => api.patch('/users/me', payload).then((r) => r.data.data.user),
};
