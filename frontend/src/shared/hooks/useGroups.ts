import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { groupsApi } from '../api/groups.api'
import { notify } from '../helpers/notification'

export const GROUPS_KEY = 'groups'

export const useGroups = () =>
  useQuery({ queryKey: [GROUPS_KEY], queryFn: groupsApi.getAll })

export const useGroup = (id: number) =>
  useQuery({ queryKey: [GROUPS_KEY, id], queryFn: () => groupsApi.getOne(id), enabled: !!id })

export const useCreateGroup = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: groupsApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [GROUPS_KEY] }); notify.success('Group created!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to create group.'),
  })
}

export const useUpdateGroup = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => groupsApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [GROUPS_KEY] }); notify.success('Group updated!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to update group.'),
  })
}

export const useDeleteGroup = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: groupsApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [GROUPS_KEY] }); notify.warn('Group deleted.') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to delete group.'),
  })
}
