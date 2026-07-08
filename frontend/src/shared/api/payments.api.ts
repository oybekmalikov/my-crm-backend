import api from './axios'

export const studentPaymentsApi = {
  getAll: async () => {
    const { data } = await api.get('/student-payments')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/student-payments/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/student-payments', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/student-payments/${id}`, payload)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/student-payments/${id}`)
    return data
  },
}

export const workerPaymentsApi = {
  getAll: async () => {
    const { data } = await api.get('/worker-payments')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/worker-payments/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/worker-payments', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/worker-payments/${id}`, payload)
    return data
  },
}

export const paymentTypesApi = {
  getAll: async () => {
    const { data } = await api.get('/payment-types')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/payment-types/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/payment-types', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/payment-types/${id}`, payload)
    return data
  },
}
