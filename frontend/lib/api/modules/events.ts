import { apiClient } from '../client';
import type { Event, CreateEventDto, UpdateEventDto, PaginatedResponse, PaginationParams } from '../types';

export const eventsAPI = {
  // Get all events
  getAll: (params?: PaginationParams & { status?: string }) =>
    apiClient.get<any>('/events', {
      page: params?.page || 1,
      limit: params?.limit || 20,
      ...(params?.status ? { status: params.status } : {}),
    }),

  // Get single event
  getById: (id: string | number) =>
    apiClient.get<Event>(`/events/${id}`),

  // Create event
  create: (data: CreateEventDto) =>
    apiClient.post<Event>('/events', data),

  // Update event
  update: (id: string | number, data: UpdateEventDto) =>
    apiClient.patch<Event>(`/events/${id}`, data),

  // Delete event
  delete: (id: string | number) =>
    apiClient.delete(`/events/${id}`),
};
