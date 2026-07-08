import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { coursesApi } from '../api/courses.api'
import { notify } from '../helpers/notification'

export const COURSES_KEY = 'courses'

export const useCourses = () =>
  useQuery({ queryKey: [COURSES_KEY], queryFn: coursesApi.getAll })

export const useCourse = (id: number) =>
  useQuery({ queryKey: [COURSES_KEY, id], queryFn: () => coursesApi.getOne(id), enabled: !!id })

export const useCreateCourse = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: coursesApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [COURSES_KEY] }); notify.success('Course created!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to create course.'),
  })
}

export const useUpdateCourse = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => coursesApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [COURSES_KEY] }); notify.success('Course updated!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to update course.'),
  })
}

export const useDeleteCourse = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: coursesApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [COURSES_KEY] }); notify.warn('Course deleted.') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to delete course.'),
  })
}
