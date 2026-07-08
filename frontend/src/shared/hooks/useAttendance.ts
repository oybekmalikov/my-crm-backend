import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { attendanceApi } from '../api/attendance.api'
import { notify } from '../helpers/notification'

export const ATTENDANCE_KEY = 'attendance'

export const useAttendance = () =>
  useQuery({ queryKey: [ATTENDANCE_KEY], queryFn: attendanceApi.getAll })

export const useAttendanceByLesson = (lessonId: string) =>
  useQuery({
    queryKey: [ATTENDANCE_KEY, 'lesson', lessonId],
    queryFn:  () => attendanceApi.getByLesson(lessonId),
    enabled:  !!lessonId,
  })

export const useAttendanceRecord = (id: string) =>
  useQuery({ queryKey: [ATTENDANCE_KEY, id], queryFn: () => attendanceApi.getOne(id), enabled: !!id })

export const useCreateAttendance = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: attendanceApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [ATTENDANCE_KEY] }); notify.success('Attendance saved!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to save attendance.'),
  })
}

/** Bulk mark attendance for an entire lesson at once */
export const useBulkAttendance = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: attendanceApi.bulkCreate,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [ATTENDANCE_KEY] }); notify.success('Bulk attendance saved!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to save bulk attendance.'),
  })
}

export const useUpdateAttendance = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => attendanceApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [ATTENDANCE_KEY] }); notify.success('Attendance updated!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to update attendance.'),
  })
}
