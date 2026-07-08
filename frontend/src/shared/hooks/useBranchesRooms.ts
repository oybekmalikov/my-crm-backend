import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { branchesApi } from '../api/branches.api'
import { roomsApi } from '../api/rooms.api'
import { notify } from '../helpers/notification'

export const BRANCHES_KEY = 'branches'
export const ROOMS_KEY    = 'rooms'

export const useBranches = () =>
  useQuery({ queryKey: [BRANCHES_KEY], queryFn: branchesApi.getAll })

export const useBranch = (id: string) =>
  useQuery({ queryKey: [BRANCHES_KEY, id], queryFn: () => branchesApi.getOne(id), enabled: !!id })

export const useCreateBranch = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: branchesApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [BRANCHES_KEY] }); notify.success('Branch created!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to create branch.'),
  })
}

export const useUpdateBranch = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => branchesApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [BRANCHES_KEY] }); notify.success('Branch updated!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to update branch.'),
  })
}

export const useRooms = () =>
  useQuery({ queryKey: [ROOMS_KEY], queryFn: roomsApi.getAll })

export const useRoom = (id: string) =>
  useQuery({ queryKey: [ROOMS_KEY, id], queryFn: () => roomsApi.getOne(id), enabled: !!id })

export const useCreateRoom = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: roomsApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [ROOMS_KEY] }); notify.success('Room created!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to create room.'),
  })
}

export const useUpdateRoom = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => roomsApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [ROOMS_KEY] }); notify.success('Room updated!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to update room.'),
  })
}
