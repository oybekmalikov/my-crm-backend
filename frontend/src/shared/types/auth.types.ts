import type { BackendRole } from './roles.types'

export interface AuthUser {
	userId: string
	login?: string
	role: BackendRole
}

export interface LoginResponseData {
	accessToken: string
	userId: string
	role: BackendRole
}

export interface ApiResponse<T> {
	message: string
	data: T
	success: boolean
}
