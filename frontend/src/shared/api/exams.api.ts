import api from './axios'

export const examsApi = {
  getAll: async () => {
    const { data } = await api.get('/exams')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/exams/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/exams', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/exams/${id}`, payload)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/exams/${id}`)
    return data
  },
}

export const examResultsApi = {
  getAll: async () => {
    const { data } = await api.get('/exam-results')
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/exam-results/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/exam-results', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/exam-results/${id}`, payload)
    return data
  },
}
