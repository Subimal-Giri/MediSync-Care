import api from './api';

export const reportService = {
  dashboard: () => api.get('/admin/dashboard').then((r) => r.data.data.summary),
  beds: () => api.get('/admin/reports/beds').then((r) => r.data.data.data),
  blood: () => api.get('/admin/reports/blood').then((r) => r.data.data.data),
  requests: (days) => api.get('/admin/reports/requests', { params: { days } }).then((r) => r.data.data.data),
};
