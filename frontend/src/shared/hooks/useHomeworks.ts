import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { homeworksApi, studentHomeworksApi, homeworkResultsApi } from '../api/homeworks.api'
import { notify } from '../helpers/notification'

export const HOMEWORKS_KEY         = 'homeworks'
export const STUDENT_HOMEWORKS_KEY = 'student-homeworks'
export const HOMEWORK_RESULTS_KEY  = 'homework-results'

// ── Teacher homeworks ─────────────────────────────────────────
export const useHomeworks = () =>
  useQuery({ queryKey: [HOMEWORKS_KEY], queryFn: homeworksApi.getAll })

export const useHomework = (id: string) =>
  useQuery({ queryKey: [HOMEWORKS_KEY, id], queryFn: () => homeworksApi.getOne(id), enabled: !!id })

export const useCreateHomework = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: homeworksApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [HOMEWORKS_KEY] }); notify.success('Homework created!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to create homework.'),
  })
}

export const useUpdateHomework = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => homeworksApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [HOMEWORKS_KEY] }); notify.success('Homework updated!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to update homework.'),
  })
}

// ── Student submissions ───────────────────────────────────────
export const useStudentHomeworks = () =>
  useQuery({ queryKey: [STUDENT_HOMEWORKS_KEY], queryFn: studentHomeworksApi.getAll })

export const useStudentHomework = (id: string) =>
  useQuery({ queryKey: [STUDENT_HOMEWORKS_KEY, id], queryFn: () => studentHomeworksApi.getOne(id), enabled: !!id })

export const useSubmitHomework = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: studentHomeworksApi.submit,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [STUDENT_HOMEWORKS_KEY] }); notify.success('Homework submitted!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to submit homework.'),
  })
}

// ── Teacher grading (results) ─────────────────────────────────
export const useHomeworkResults = () =>
  useQuery({ queryKey: [HOMEWORK_RESULTS_KEY], queryFn: homeworkResultsApi.getAll })

export const useGradeHomework = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: homeworkResultsApi.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [HOMEWORK_RESULTS_KEY] })
      qc.invalidateQueries({ queryKey: [STUDENT_HOMEWORKS_KEY] })
      notify.success('Homework graded!')
    },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to grade homework.'),
  })
}
