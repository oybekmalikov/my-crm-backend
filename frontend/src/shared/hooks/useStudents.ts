import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { studentsApi } from '../api/students.api'
import { notify } from '../helpers/notification'

export const STUDENTS_KEY = 'students'

/** Fetch all students */
export const useStudents = () =>
  useQuery({
    queryKey: [STUDENTS_KEY],
    queryFn:  studentsApi.getAll,
  })

/** Fetch a single student by id */
export const useStudent = (id: string) =>
  useQuery({
    queryKey: [STUDENTS_KEY, id],
    queryFn:  () => studentsApi.getOne(id),
    enabled:  !!id,
  })

/** Create a new student */
export const useCreateStudent = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: studentsApi.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [STUDENTS_KEY] })
      notify.success('Student created successfully!')
    },
    onError: (err: any) => {
      notify.error(err?.response?.data?.message ?? 'Failed to create student.')
    },
  })
}

/** Update an existing student */
export const useUpdateStudent = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => studentsApi.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [STUDENTS_KEY] })
      notify.success('Student updated successfully!')
    },
    onError: (err: any) => {
      notify.error(err?.response?.data?.message ?? 'Failed to update student.')
    },
  })
}

/** Delete a student */
export const useDeleteStudent = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: studentsApi.delete,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [STUDENTS_KEY] })
      notify.warn('Student removed.')
    },
    onError: (err: any) => {
      notify.error(err?.response?.data?.message ?? 'Failed to delete student.')
    },
  })
}
