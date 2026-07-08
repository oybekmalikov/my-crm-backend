import api from './axios'

export const staffsApi = {
  getAll: async () => {
    const { data } = await api.get('/staffs')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/staffs/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/staffs', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/staffs/${id}`, payload)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/staffs/${id}`)
    return data
  },
}
