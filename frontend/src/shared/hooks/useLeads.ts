import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { leadsApi } from '../api/leads.api'
import { notify } from '../helpers/notification'

export const LEADS_KEY = 'leads'

export const useLeads = () =>
  useQuery({ queryKey: [LEADS_KEY], queryFn: leadsApi.getAll })

export const useLead = (id: number) =>
  useQuery({ queryKey: [LEADS_KEY, id], queryFn: () => leadsApi.getOne(id), enabled: !!id })

export const useCreateLead = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: leadsApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [LEADS_KEY] }); notify.success('Lead created!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to create lead.'),
  })
}

export const useUpdateLead = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => leadsApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [LEADS_KEY] }); notify.success('Lead updated!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to update lead.'),
  })
}

export const useDeleteLead = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: leadsApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [LEADS_KEY] }); notify.warn('Lead deleted.') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to delete lead.'),
  })
}
