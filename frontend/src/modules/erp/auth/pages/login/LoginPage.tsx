import { useMutation } from '@tanstack/react-query'
import { Eye, EyeOff } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { authApi } from '../../../../../shared/api/auth.api'
import logo from '../../../../../shared/assets/studify-logo.svg'
import ThemeToggle from '../../../../../shared/components/ThemeToggle'
import {
	getDefaultRouteForRole,
	persistAuthUser,
} from '../../../../../shared/helpers/auth.helpers'
import { notify } from '../../../../../shared/helpers/notification'
import { useAppDispatch, useAppSelector } from '../../../../../shared/hooks'
import type {
	ApiResponse,
	AuthUser,
	LoginResponseData,
} from '../../../../../shared/types/auth.types'
import { loginSuccess } from '../../../../../store/slices/authSlice'

const LoginPage = () => {
	const dispatch = useAppDispatch()
	const navigate = useNavigate()
	const location = useLocation()
	const { isAuthenticated, user } = useAppSelector(s => s.auth)

	const [login, setLogin] = useState('')
	const [password, setPassword] = useState('')
	const [showPwd, setShowPwd] = useState(false)

	useEffect(() => {
		if (isAuthenticated && user?.role) {
			const from =
				(location.state as { from?: string } | null)?.from ??
				getDefaultRouteForRole(user.role)
			navigate(from, { replace: true })
		}
	}, [isAuthenticated, user, navigate, location.state])

	const loginMutation = useMutation({
		mutationFn: () => authApi.login({ login, password }),
		onSuccess: (response: ApiResponse<LoginResponseData>) => {
			const { accessToken, userId, role } = response.data
			const authUser: AuthUser = { userId, login, role }
			localStorage.setItem('token', accessToken)
			persistAuthUser(authUser)
			dispatch(loginSuccess({ user: authUser, token: accessToken }))
			notify.success('Successfully logged in!')

			const from = getDefaultRouteForRole(role)
			navigate(from, { replace: true })
		},
		onError: (err: any) => {
			const msg =
				err?.response?.data?.error?.message ??
				'Login failed. Please check your credentials.'
			notify.error(msg)
		},
	})

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		loginMutation.mutate()
	}

	const loading = loginMutation.isPending

	return (
		<div
			style={{
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				minHeight: '100vh',
				backgroundColor: 'var(--erp-surface)',
				padding: '1rem',
				transition: 'background-color 0.25s',
				position: 'relative',
			}}
		>
			<ThemeToggle
				style={{ position: 'absolute', top: '1.25rem', right: '1.25rem' }}
			/>

			<div
				style={{
					background: 'var(--erp-surface-card)',
					padding: '2.75rem 2.5rem',
					borderRadius: '16px',
					boxShadow: 'var(--shadow-lg)',
					width: '100%',
					maxWidth: '420px',
					transition: 'background 0.25s',
				}}
			>
				<div style={{ textAlign: 'center', marginBottom: '2rem' }}>
					<img
						src={logo}
						alt='Studify'
						style={{ width: '76px', marginBottom: '1rem' }}
					/>
					<h1
						style={{
							fontSize: '1.5rem',
							fontWeight: 700,
							color: 'var(--brand-primary-dark)',
							marginBottom: '0.35rem',
						}}
					>
						ERP Login
					</h1>
					<p style={{ color: 'var(--erp-muted-text)', fontSize: '0.88rem' }}>
						Enter your credentials to access the system
					</p>
				</div>

				<form
					onSubmit={handleSubmit}
					style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
				>
					<div
						style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}
					>
						<label
							htmlFor='erp-login'
							style={{
								fontSize: '0.9rem',
								fontWeight: 500,
								color: 'var(--erp-neutral-text)',
							}}
						>
							Username (login)
						</label>
						<input
							id='erp-login'
							type='text'
							value={login}
							onChange={e => setLogin(e.target.value)}
							placeholder='e.g. ali-aliyev'
							required
							style={{
								padding: '0.8rem 1rem',
								borderRadius: '8px',
								border: '1.5px solid var(--input-border)',
								background: 'var(--input-bg)',
								color: 'var(--input-text)',
								fontSize: '0.95rem',
								outline: 'none',
								transition: 'border-color 0.2s',
							}}
							onFocus={e => (e.target.style.borderColor = 'var(--input-focus)')}
							onBlur={e => (e.target.style.borderColor = 'var(--input-border)')}
						/>
					</div>

					<div
						style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}
					>
						<label
							htmlFor='erp-password'
							style={{
								fontSize: '0.9rem',
								fontWeight: 500,
								color: 'var(--erp-neutral-text)',
							}}
						>
							Password
						</label>
						<div style={{ position: 'relative' }}>
							<input
								id='erp-password'
								type={showPwd ? 'text' : 'password'}
								value={password}
								onChange={e => setPassword(e.target.value)}
								placeholder='••••••••'
								required
								style={{
									width: '100%',
									padding: '0.8rem 2.8rem 0.8rem 1rem',
									borderRadius: '8px',
									border: '1.5px solid var(--input-border)',
									background: 'var(--input-bg)',
									color: 'var(--input-text)',
									fontSize: '0.95rem',
									outline: 'none',
									transition: 'border-color 0.2s',
								}}
								onFocus={e =>
									(e.target.style.borderColor = 'var(--input-focus)')
								}
								onBlur={e =>
									(e.target.style.borderColor = 'var(--input-border)')
								}
							/>
							<button
								type='button'
								onClick={() => setShowPwd(p => !p)}
								style={{
									position: 'absolute',
									right: '0.75rem',
									top: '50%',
									transform: 'translateY(-50%)',
									background: 'none',
									border: 'none',
									cursor: 'pointer',
									color: 'var(--erp-muted-text)',
									fontSize: '1rem',
									lineHeight: 1,
								}}
							>
								{showPwd ? <Eye size={15} /> : <EyeOff size={15} />}
							</button>
						</div>
					</div>

					<button
						type='submit'
						disabled={loading}
						style={{
							padding: '0.9rem',
							borderRadius: '8px',
							border: 'none',
							background: loading
								? 'var(--brand-primary-light)'
								: 'var(--brand-primary)',
							color: loading ? 'var(--brand-primary-dark)' : '#fff',
							fontSize: '1rem',
							fontWeight: 600,
							cursor: loading ? 'not-allowed' : 'pointer',
							transition: 'background 0.2s, opacity 0.2s',
							marginTop: '0.25rem',
						}}
					>
						{loading ? 'Logging in…' : 'Log In'}
					</button>
				</form>

				<p
					style={{
						marginTop: '1.25rem',
						textAlign: 'center',
						fontSize: '0.82rem',
						color: 'var(--erp-muted-text)',
					}}
				>
					<a
						style={{
							color: 'var(--brand-primary)',
							textDecoration: 'none',
							cursor: 'pointer',
						}}
						onClick={() =>
							notify.info('Contact your administrator to reset your password.')
						}
					>
						Forgot password?
					</a>
				</p>
			</div>
		</div>
	)
}

export default LoginPage
