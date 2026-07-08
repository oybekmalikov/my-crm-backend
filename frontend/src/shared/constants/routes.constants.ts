import type { BackendRole, ErpPortal } from '../types/roles.types'

export const ROUTES = {
	public: {
		home: '/',
		courses: '/courses',
		about: '/about',
	},
	erp: {
		login: '/erp/login',
		admin: '/erp/admin',
		teacher: '/erp/teacher',
		student: '/erp/student',
	},
} as const

/** Maps backend role → default ERP dashboard path after login */
export const ROLE_DEFAULT_ROUTE: Record<BackendRole, string> = {
	superadmin: `${ROUTES.erp.admin}/dashboard`,
	admin: `${ROUTES.erp.admin}/dashboard`,
	staff: `${ROUTES.erp.admin}/dashboard`,
	teacher: `${ROUTES.erp.teacher}/dashboard`,
	student: `${ROUTES.erp.student}/dashboard`,
}

/** Which ERP portal each backend role may access */
export const ROLE_PORTAL: Record<BackendRole, ErpPortal> = {
	superadmin: 'admin',
	admin: 'admin',
	staff: 'admin',
	teacher: 'teacher',
	student: 'student',
}
