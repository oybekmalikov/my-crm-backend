import api from './axios';

export const leadsApi = {
  getAll: async () => {
    const response = await api.get('/leads');
    return response.data;
  },
  getOne: async (id: number) => {
    const response = await api.get(`/leads/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await api.post('/leads', data);
    return response.data;
  },
  update: async (id: number, data: any) => {
    const response = await api.patch(`/leads/${id}`, data);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await api.delete(`/leads/${id}`);
    return response.data;
  }
};
