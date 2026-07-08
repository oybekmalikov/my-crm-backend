import api from './axios'

export const productsApi = {
  getAll: async () => {
    const { data } = await api.get('/products')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/products/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/products', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/products/${id}`, payload)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/products/${id}`)
    return data
  },
}

export const studentProductsApi = {
  getAll: async () => {
    const { data } = await api.get('/students-products')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/students-products/${id}`)
    return data
  },
  purchase: async (payload: any) => {
    const { data } = await api.post('/students-products', payload)
    return data
  },
}
