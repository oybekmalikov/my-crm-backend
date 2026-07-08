import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { studentPaymentsApi, workerPaymentsApi, paymentTypesApi } from '../api/payments.api'
import { notify } from '../helpers/notification'

export const STUDENT_PAYMENTS_KEY = 'student-payments'
export const WORKER_PAYMENTS_KEY  = 'worker-payments'
export const PAYMENT_TYPES_KEY    = 'payment-types'

// ── Student payments ──────────────────────────────────────────
export const useStudentPayments = () =>
  useQuery({ queryKey: [STUDENT_PAYMENTS_KEY], queryFn: studentPaymentsApi.getAll })

export const useStudentPayment = (id: string) =>
  useQuery({ queryKey: [STUDENT_PAYMENTS_KEY, id], queryFn: () => studentPaymentsApi.getOne(id), enabled: !!id })

export const useCreateStudentPayment = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: studentPaymentsApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [STUDENT_PAYMENTS_KEY] }); notify.success('Payment recorded!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to record payment.'),
  })
}

export const useUpdateStudentPayment = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => studentPaymentsApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [STUDENT_PAYMENTS_KEY] }); notify.success('Payment updated!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to update payment.'),
  })
}

// ── Worker payments ───────────────────────────────────────────
export const useWorkerPayments = () =>
  useQuery({ queryKey: [WORKER_PAYMENTS_KEY], queryFn: workerPaymentsApi.getAll })

export const useCreateWorkerPayment = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: workerPaymentsApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [WORKER_PAYMENTS_KEY] }); notify.success('Worker payment saved!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to save payment.'),
  })
}

// ── Payment types ─────────────────────────────────────────────
export const usePaymentTypes = () =>
  useQuery({ queryKey: [PAYMENT_TYPES_KEY], queryFn: paymentTypesApi.getAll })

export const useCreatePaymentType = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: paymentTypesApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [PAYMENT_TYPES_KEY] }); notify.success('Payment type added!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to add payment type.'),
  })
}
