import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { examsApi, examResultsApi } from '../api/exams.api'
import { notify } from '../helpers/notification'

export const EXAMS_KEY        = 'exams'
export const EXAM_RESULTS_KEY = 'exam-results'

export const useExams = () =>
  useQuery({ queryKey: [EXAMS_KEY], queryFn: examsApi.getAll })

export const useExam = (id: string) =>
  useQuery({ queryKey: [EXAMS_KEY, id], queryFn: () => examsApi.getOne(id), enabled: !!id })

export const useCreateExam = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: examsApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [EXAMS_KEY] }); notify.success('Exam scheduled!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to create exam.'),
  })
}

export const useUpdateExam = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => examsApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [EXAMS_KEY] }); notify.success('Exam updated!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to update exam.'),
  })
}

export const useExamResults = () =>
  useQuery({ queryKey: [EXAM_RESULTS_KEY], queryFn: examResultsApi.getAll })

export const useCreateExamResult = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: examResultsApi.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [EXAM_RESULTS_KEY] })
      notify.success('Exam result saved!')
    },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to save result.'),
  })
}

export const useUpdateExamResult = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => examResultsApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [EXAM_RESULTS_KEY] }); notify.success('Result updated!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to update result.'),
  })
}
