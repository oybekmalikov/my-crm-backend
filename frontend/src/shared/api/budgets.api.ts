import api from './axios'

export const budgetsApi = {
  getAll: async () => {
    const { data } = await api.get('/budgets')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/budgets/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/budgets', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/budgets/${id}`, payload)
    return data
  },
}

export const budgetTransactionsApi = {
  getAll: async () => {
    const { data } = await api.get('/budget-transactions')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/budget-transactions/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/budget-transactions', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/budget-transactions/${id}`, payload)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/budget-transactions/${id}`)
    return data
  },
}
