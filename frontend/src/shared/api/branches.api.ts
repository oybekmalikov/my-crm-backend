import api from './axios'

export const branchesApi = {
  getAll: async () => {
    const { data } = await api.get('/branches')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/branches/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/branches', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/branches/${id}`, payload)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/branches/${id}`)
    return data
  },
}
