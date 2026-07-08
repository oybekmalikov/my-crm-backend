import api from './axios'

export const notificationsApi = {
  getAll: async () => {
    const { data } = await api.get('/notifications')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/notifications/${id}`)
    return data
  },
  markRead: async (id: string) => {
    const { data } = await api.patch(`/notifications/${id}/read`)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/notifications/${id}`)
    return data
  },
}

export const accountSettingsApi = {
  getMySettings: async () => {
    const { data } = await api.get('/account-settings/me')
    return data
  },
  update: async (payload: any) => {
    const { data } = await api.patch('/account-settings/me', payload)
    return data
  },
}

export const supportApi = {
  getAll: async () => {
    const { data } = await api.get('/support')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/support/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/support', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/support/${id}`, payload)
    return data
  },
}
