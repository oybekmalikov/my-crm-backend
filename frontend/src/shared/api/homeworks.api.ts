import api from './axios'

export const homeworksApi = {
  getAll: async () => {
    const { data } = await api.get('/homeworks')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/homeworks/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/homeworks', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/homeworks/${id}`, payload)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/homeworks/${id}`)
    return data
  },
}

export const studentHomeworksApi = {
  getAll: async () => {
    const { data } = await api.get('/student-homeworks')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/student-homeworks/${id}`)
    return data
  },
  submit: async (payload: any) => {
    const { data } = await api.post('/student-homeworks', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/student-homeworks/${id}`, payload)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/student-homeworks/${id}`)
    return data
  },
}

export const homeworkResultsApi = {
  getAll: async () => {
    const { data } = await api.get('/homework-results')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/homework-results/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/homework-results', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/homework-results/${id}`, payload)
    return data
  },
}
