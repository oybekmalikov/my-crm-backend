import api from './axios'

export const usersApi = {
  getAll: async () => {
    const { data } = await api.get('/users')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/users/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/users', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/users/${id}`, payload)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/users/${id}`)
    return data
  },
}
