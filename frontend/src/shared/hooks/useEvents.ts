import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { eventsApi, studentEventsApi } from '../api/events.api'
import { notify } from '../helpers/notification'

export const EVENTS_KEY         = 'events'
export const STUDENT_EVENTS_KEY = 'student-events'

export const useEvents = () =>
  useQuery({ queryKey: [EVENTS_KEY], queryFn: eventsApi.getAll })

export const useEvent = (id: string) =>
  useQuery({ queryKey: [EVENTS_KEY, id], queryFn: () => eventsApi.getOne(id), enabled: !!id })

export const useCreateEvent = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: eventsApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [EVENTS_KEY] }); notify.success('Event created!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to create event.'),
  })
}

export const useUpdateEvent = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => eventsApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [EVENTS_KEY] }); notify.success('Event updated!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to update event.'),
  })
}

export const useRegisterForEvent = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: studentEventsApi.register,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [STUDENT_EVENTS_KEY] }); notify.success('Registered for event!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to register.'),
  })
}

export const useStudentEvents = () =>
  useQuery({ queryKey: [STUDENT_EVENTS_KEY], queryFn: studentEventsApi.getAll })
