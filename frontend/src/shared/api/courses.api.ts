import api from './axios';

export const coursesApi = {
  getAll: async () => {
    const response = await api.get('/courses');
    return response.data;
  },
  getOne: async (id: number) => {
    const response = await api.get(`/courses/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await api.post('/courses', data);
    return response.data;
  },
  update: async (id: number, data: any) => {
    const response = await api.patch(`/courses/${id}`, data);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await api.delete(`/courses/${id}`);
    return response.data;
  }
};
