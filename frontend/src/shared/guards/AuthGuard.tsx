import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { ROUTES } from '../constants/routes.constants'
import { useAppSelector } from '../hooks'

/** Redirects unauthenticated users to ERP login */
const AuthGuard = () => {
	const { isAuthenticated } = useAppSelector(s => s.auth)
	const location = useLocation()

	if (!isAuthenticated) {
		return (
			<Navigate
				to={ROUTES.erp.login}
				replace
				state={{ from: location.pathname }}
			/>
		)
	}

	return <Outlet />
}

export default AuthGuard
