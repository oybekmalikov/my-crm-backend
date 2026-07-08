import { Navigate, Outlet } from 'react-router-dom'
import { ROUTES } from '../constants/routes.constants'
import { getDefaultRouteForRole } from '../helpers/auth.helpers'
import { useAppSelector } from '../hooks'
import type { ErpPortal } from '../types/roles.types'

interface RoleGuardProps {
	portal: ErpPortal
}

/** Ensures the authenticated user belongs to the requested ERP portal */
const RoleGuard = ({ portal }: RoleGuardProps) => {
	const { user } = useAppSelector(s => s.auth)

	if (!user?.role) {
		return <Navigate to={ROUTES.erp.login} replace />
	}

	const allowed =
		(portal === 'admin' &&
			(user.role === 'superadmin' ||
				user.role === 'admin' ||
				user.role === 'staff')) ||
		(portal === 'teacher' && user.role === 'teacher') ||
		(portal === 'student' && user.role === 'student')

	if (!allowed) {
		return <Navigate to={getDefaultRouteForRole(user.role)} replace />
	}

	return <Outlet />
}

export default RoleGuard
