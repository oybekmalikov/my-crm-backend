import api from './axios'

export const roomsApi = {
  getAll: async () => {
    const { data } = await api.get('/rooms')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/rooms/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/rooms', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/rooms/${id}`, payload)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/rooms/${id}`)
    return data
  },
}
