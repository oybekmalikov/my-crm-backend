import api from './axios'
import type { ApiResponse, LoginResponseData } from '../types/auth.types'

export const authApi = {
	login: async (credentials: {
		login: string
		password: string
	}): Promise<ApiResponse<LoginResponseData>> => {
		const response = await api.post('/auth/log-in', credentials)
		return response.data
	},
	logout: async () => {
		const response = await api.post('/auth/log-out')
		return response.data
	},
	refreshToken: async (id: number) => {
		const response = await api.post(`/auth/refresh/${id}`)
		return response.data
	},
}
