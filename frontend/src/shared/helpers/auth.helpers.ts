import {
	ROLE_DEFAULT_ROUTE,
	ROLE_PORTAL,
} from '../constants/routes.constants'
import type { AuthUser } from '../types/auth.types'
import type { BackendRole, ErpPortal } from '../types/roles.types'

const USER_STORAGE_KEY = 'user'

export const persistAuthUser = (user: AuthUser): void => {
	localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
}

export const clearPersistedAuth = (): void => {
	localStorage.removeItem('token')
	localStorage.removeItem(USER_STORAGE_KEY)
}

export const loadPersistedUser = (): AuthUser | null => {
	const raw = localStorage.getItem(USER_STORAGE_KEY)
	if (!raw) return null

	try {
		return JSON.parse(raw) as AuthUser
	} catch {
		return null
	}
}

export const getPortalForRole = (role: BackendRole): ErpPortal =>
	ROLE_PORTAL[role]

export const getDefaultRouteForRole = (role: BackendRole): string =>
	ROLE_DEFAULT_ROUTE[role]

export const canAccessPortal = (
	userRole: BackendRole,
	portal: ErpPortal,
): boolean => getPortalForRole(userRole) === portal
