import api from './axios';

export const groupsApi = {
  getAll: async () => {
    const response = await api.get('/groups');
    return response.data;
  },
  getOne: async (id: number) => {
    const response = await api.get(`/groups/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await api.post('/groups', data);
    return response.data;
  },
  update: async (id: number, data: any) => {
    const response = await api.patch(`/groups/${id}`, data);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await api.delete(`/groups/${id}`);
    return response.data;
  }
};
