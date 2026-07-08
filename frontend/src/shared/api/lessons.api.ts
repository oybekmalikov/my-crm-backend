import api from './axios'

export const lessonsApi = {
  getAll: async () => {
    const { data } = await api.get('/lessons')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/lessons/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/lessons', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/lessons/${id}`, payload)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/lessons/${id}`)
    return data
  },
}
