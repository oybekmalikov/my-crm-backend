import { Navigate, Route } from 'react-router-dom'
import LoginPage from '../../modules/erp/auth/pages/login/LoginPage'
import AdminLayout from '../../modules/erp/admin/layout/AdminLayout'
import AdminDashboardPage from '../../modules/erp/admin/pages/dashboard/DashboardPage'
import TeacherLayout from '../../modules/erp/teacher/layout/TeacherLayout'
import TeacherDashboardPage from '../../modules/erp/teacher/pages/dashboard/DashboardPage'
import StudentLayout from '../../modules/erp/student/layout/StudentLayout'
import StudentDashboardPage from '../../modules/erp/student/pages/dashboard/DashboardPage'
import AuthGuard from '../../shared/guards/AuthGuard'
import RoleGuard from '../../shared/guards/RoleGuard'
import { ROUTES } from '../../shared/constants/routes.constants'

export const erpRoutes = (
	<>
		<Route path={ROUTES.erp.login} element={<LoginPage />} />

		<Route path='/erp' element={<AuthGuard />}>
			{/* Admin portal — SUPERADMIN, ADMIN, STAFF */}
			<Route path='admin' element={<RoleGuard portal='admin' />}>
				<Route element={<AdminLayout />}>
					<Route
						index
						element={
							<Navigate to={`${ROUTES.erp.admin}/dashboard`} replace />
						}
					/>
					<Route path='dashboard' element={<AdminDashboardPage />} />
					{/* Future admin pages: students, staff, groups, ... */}
				</Route>
			</Route>

			{/* Teacher portal */}
			<Route path='teacher' element={<RoleGuard portal='teacher' />}>
				<Route element={<TeacherLayout />}>
					<Route
						index
						element={
							<Navigate to={`${ROUTES.erp.teacher}/dashboard`} replace />
						}
					/>
					<Route path='dashboard' element={<TeacherDashboardPage />} />
				</Route>
			</Route>

			{/* Student portal */}
			<Route path='student' element={<RoleGuard portal='student' />}>
				<Route element={<StudentLayout />}>
					<Route
						index
						element={
							<Navigate to={`${ROUTES.erp.student}/dashboard`} replace />
						}
					/>
					<Route path='dashboard' element={<StudentDashboardPage />} />
				</Route>
			</Route>

			{/* Legacy /erp/* paths → redirect to role portal */}
			<Route
				index
				element={<Navigate to={ROUTES.erp.login} replace />}
			/>
		</Route>
	</>
)
