import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { lessonsApi } from '../api/lessons.api'
import { notify } from '../helpers/notification'

export const LESSONS_KEY = 'lessons'

export const useLessons = () =>
  useQuery({ queryKey: [LESSONS_KEY], queryFn: lessonsApi.getAll })

export const useLesson = (id: string) =>
  useQuery({ queryKey: [LESSONS_KEY, id], queryFn: () => lessonsApi.getOne(id), enabled: !!id })

export const useCreateLesson = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: lessonsApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [LESSONS_KEY] }); notify.success('Lesson created!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to create lesson.'),
  })
}

export const useUpdateLesson = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => lessonsApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [LESSONS_KEY] }); notify.success('Lesson updated!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to update lesson.'),
  })
}

export const useDeleteLesson = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: lessonsApi.remove,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [LESSONS_KEY] }); notify.warn('Lesson deleted.') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to delete lesson.'),
  })
}
