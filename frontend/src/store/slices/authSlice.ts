import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { loadPersistedUser } from '../../shared/helpers/auth.helpers'
import type { AuthUser } from '../../shared/types/auth.types'

interface AuthState {
	isAuthenticated: boolean
	user: AuthUser | null
	token: string | null
}

const token = localStorage.getItem('token')
const persistedUser = loadPersistedUser()

const initialState: AuthState = {
	isAuthenticated: !!(token && persistedUser),
	user: persistedUser,
	token: token ?? null,
}

const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		loginSuccess: (
			state,
			action: PayloadAction<{ user: AuthUser; token: string }>,
		) => {
			state.isAuthenticated = true
			state.user = action.payload.user
			state.token = action.payload.token
		},
		logout: state => {
			state.isAuthenticated = false
			state.user = null
			state.token = null
		},
	},
})

export const { loginSuccess, logout } = authSlice.actions
export default authSlice.reducer
