import api from './axios'

export const contractsApi = {
  getAll: async () => {
    const { data } = await api.get('/contracts')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/contracts/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/contracts', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/contracts/${id}`, payload)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/contracts/${id}`)
    return data
  },
}

export const studentContractsApi = {
  getAll: async () => {
    const { data } = await api.get('/students-contracts')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/students-contracts/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/students-contracts', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/students-contracts/${id}`, payload)
    return data
  },
}

export const workerContractsApi = {
  getAll: async () => {
    const { data } = await api.get('/worker-contracts')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/worker-contracts/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/worker-contracts', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/worker-contracts/${id}`, payload)
    return data
  },
}
