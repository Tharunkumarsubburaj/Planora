import { todayString } from '../utils/date.js';
import { api } from './api.js';

const withToday = (params = {}) => ({ params: { ...params, today: todayString() } });

export const taskService = {
  getAll: (params, signal) =>
    api.get('/tasks/getAll', { ...withToday(params), signal }).then((res) => res.data.data),
  getById: (id) =>
    api.get(`/tasks/getById/${id}`, withToday()).then((res) => res.data.data.task),
  getStatistics: (signal) =>
    api
      .get('/tasks/statistics', { ...withToday(), signal })
      .then((res) => res.data.data.statistics),
  create: (payload) => api.post('/tasks/create', payload, withToday()).then((res) => res.data),
  update: (id, payload) =>
    api.patch(`/tasks/update/${id}`, payload, withToday()).then((res) => res.data),
  updateStatus: (id, status) =>
    api.patch(`/tasks/updateStatus/${id}`, { status }, withToday()).then((res) => res.data),
  remove: (id) => api.delete(`/tasks/delete/${id}`).then((res) => res.data),
};
