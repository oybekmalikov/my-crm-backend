import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { eventsAPI } from '../modules';
import type { CreateEventDto, UpdateEventDto, PaginationParams } from '../types';
import { toast } from 'sonner';

export const eventsQueryKeys = {
  all: () => ['events'] as const,
  list: (params?: PaginationParams & { status?: string }) =>
    [...eventsQueryKeys.all(), 'list', params] as const,
  detail: (id: string | number) => [...eventsQueryKeys.all(), 'detail', id] as const,
};

export function useEventsList(params?: PaginationParams & { status?: string }) {
  return useQuery({
    queryKey: eventsQueryKeys.list(params),
    queryFn: () => eventsAPI.getAll(params),
  });
}

export function useEvent(id: string | number | null) {
  return useQuery({
    queryKey: eventsQueryKeys.detail(id!),
    queryFn: () => eventsAPI.getById(id!),
    enabled: !!id,
  });
}

export function useCreateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateEventDto) => eventsAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: eventsQueryKeys.all() });
      toast.success('Event created successfully');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to create event');
    },
  });
}

export function useUpdateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string | number; data: UpdateEventDto }) =>
      eventsAPI.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: eventsQueryKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: eventsQueryKeys.all() });
      toast.success('Event updated successfully');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to update event');
    },
  });
}

export function useDeleteEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string | number) => eventsAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: eventsQueryKeys.all() });
      toast.success('Event deleted successfully');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to delete event');
    },
  });
}
