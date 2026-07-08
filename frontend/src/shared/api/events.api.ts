import api from './axios'

export const eventsApi = {
  getAll: async () => {
    const { data } = await api.get('/events')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/events/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/events', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/events/${id}`, payload)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/events/${id}`)
    return data
  },
}

export const studentEventsApi = {
  getAll: async () => {
    const { data } = await api.get('/students-events')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/students-events/${id}`)
    return data
  },
  register: async (payload: any) => {
    const { data } = await api.post('/students-events', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/students-events/${id}`, payload)
    return data
  },
}
