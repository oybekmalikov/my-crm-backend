import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../client';
import type { DashboardOverview, AttendanceRate, EnrollmentStats, LeadStats } from '../types';

// Query keys
export const dashboardQueryKeys = {
  all: () => ['dashboard'] as const,
  overview: () => [...dashboardQueryKeys.all(), 'overview'] as const,
  attendance: (params?: { groupId?: string; fromDate?: string; toDate?: string }) =>
    [...dashboardQueryKeys.all(), 'attendance', params] as const,
  enrollment: () => [...dashboardQueryKeys.all(), 'enrollment'] as const,
  leads: (params?: { fromDate?: string; toDate?: string }) =>
    [...dashboardQueryKeys.all(), 'leads', params] as const,
};

// Queries
export function useDashboardOverview() {
  return useQuery({
    queryKey: dashboardQueryKeys.overview(),
    queryFn: async () => {
      const res: any = await apiClient.get<any>('/dashboard/overview');
      return (res?.data ?? res) as DashboardOverview;
    },
  });
}

export function useAttendanceRate(params?: {
  groupId?: string;
  fromDate?: string;
  toDate?: string;
}) {
  return useQuery({
    queryKey: dashboardQueryKeys.attendance(params),
    queryFn: async () => {
      const res: any = await apiClient.get<any>('/dashboard/attendance', params);
      return (res?.data ?? res) as AttendanceRate;
    },
  });
}

export function useEnrollmentStats() {
  return useQuery({
    queryKey: dashboardQueryKeys.enrollment(),
    queryFn: async () => {
      const res: any = await apiClient.get<any>('/dashboard/enrollment');
      return (res?.data ?? res) as EnrollmentStats;
    },
  });
}

export function useLeadStats(params?: { fromDate?: string; toDate?: string }) {
  return useQuery({
    queryKey: dashboardQueryKeys.leads(params),
    queryFn: async () => {
      const res: any = await apiClient.get<any>('/dashboard/leads', params);
      return (res?.data ?? res) as LeadStats;
    },
  });
}

