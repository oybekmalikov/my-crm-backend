import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { staffsApi } from '../api/staffs.api'
import { notify } from '../helpers/notification'

export const STAFFS_KEY = 'staffs'

export const useStaffs = () =>
  useQuery({ queryKey: [STAFFS_KEY], queryFn: staffsApi.getAll })

export const useStaff = (id: string) =>
  useQuery({ queryKey: [STAFFS_KEY, id], queryFn: () => staffsApi.getOne(id), enabled: !!id })

export const useCreateStaff = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: staffsApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [STAFFS_KEY] }); notify.success('Staff member created!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to create staff.'),
  })
}

export const useUpdateStaff = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => staffsApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [STAFFS_KEY] }); notify.success('Staff updated!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to update staff.'),
  })
}

export const useDeleteStaff = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: staffsApi.remove,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [STAFFS_KEY] }); notify.warn('Staff removed.') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to delete staff.'),
  })
}
