import api from './axios'

export const attendanceApi = {
  getAll: async () => {
    const { data } = await api.get('/attendance')
    return data
  },
  getByLesson: async (lessonId: string) => {
    const { data } = await api.get(`/attendance/lesson/${lessonId}`)
    return data
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/attendance/${id}`)
    return data
  },
  create: async (payload: any) => {
    const { data } = await api.post('/attendance', payload)
    return data
  },
  bulkCreate: async (payload: any[]) => {
    const { data } = await api.post('/attendance/bulk', payload)
    return data
  },
  update: async (id: string, payload: any) => {
    const { data } = await api.patch(`/attendance/${id}`, payload)
    return data
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/attendance/${id}`)
    return data
  },
}
