import type { LucideIcon } from 'lucide-react'
import {
	ChevronRight,
	LogOut,
} from 'lucide-react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { authApi } from '../../../../shared/api/auth.api'
import logo from '../../../../shared/assets/studify-logo.svg'
import ThemeToggle from '../../../../shared/components/ThemeToggle'
import { ROUTES } from '../../../../shared/constants/routes.constants'
import { clearPersistedAuth } from '../../../../shared/helpers/auth.helpers'
import { notify } from '../../../../shared/helpers/notification'
import { useAppDispatch, useAppSelector } from '../../../../shared/hooks'
import { logout } from '../../../../store/slices/authSlice'

export interface NavItem {
	label: string
	path: string
	Icon: LucideIcon
}

interface ErpPanelLayoutProps {
	title: string
	basePath: string
	navItems: NavItem[]
}

const ErpPanelLayout = ({ title, basePath, navItems }: ErpPanelLayoutProps) => {
	const { user } = useAppSelector(s => s.auth)
	const dispatch = useAppDispatch()
	const navigate = useNavigate()

	const handleLogout = async () => {
		try {
			await authApi.logout()
		} catch {
			/* ignore */
		}
		clearPersistedAuth()
		dispatch(logout())
		notify.info('Logged out successfully.')
		navigate(ROUTES.erp.login)
	}

	return (
		<div
			style={{
				display: 'flex',
				minHeight: '100vh',
				background: 'var(--erp-surface)',
				transition: 'background 0.25s',
			}}
		>
			<aside
				style={{
					width: '220px',
					minWidth: '220px',
					background: 'var(--erp-sidebar-bg)',
					display: 'flex',
					flexDirection: 'column',
					padding: '1.25rem 0.75rem',
					position: 'sticky',
					top: 0,
					height: '100vh',
					overflowY: 'auto',
					transition: 'background 0.25s',
				}}
			>
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: '0.6rem',
						padding: '0 0.5rem',
						marginBottom: '1.75rem',
					}}
				>
					<img
						src={logo}
						alt='Studify'
						style={{ width: '30px', filter: 'brightness(0) invert(1)' }}
					/>
					<div>
						<span
							style={{
								color: '#fff',
								fontWeight: 700,
								fontSize: '1rem',
								letterSpacing: '-0.01em',
								display: 'block',
							}}
						>
							Studify
						</span>
						<span
							style={{
								color: 'rgba(255,255,255,0.45)',
								fontSize: '0.7rem',
							}}
						>
							{title}
						</span>
					</div>
				</div>

				<nav
					style={{
						display: 'flex',
						flexDirection: 'column',
						gap: '0.15rem',
						flex: 1,
					}}
				>
					{navItems.map(({ path, label, Icon }) => (
						<NavLink
							key={path}
							to={path}
							end={path === basePath}
							style={({ isActive }) => ({
								display: 'flex',
								alignItems: 'center',
								gap: '0.65rem',
								padding: '0.55rem 0.85rem',
								borderRadius: '7px',
								textDecoration: 'none',
								color: isActive ? '#fff' : 'rgba(255,255,255,0.7)',
								fontSize: '0.875rem',
								fontWeight: isActive ? 600 : 400,
								background: isActive
									? 'var(--erp-sidebar-active)'
									: 'transparent',
								transition: 'background 0.15s, color 0.15s',
							})}
						>
							{({ isActive }) => (
								<>
									<Icon size={16} strokeWidth={isActive ? 2.5 : 1.75} />
									<span style={{ flex: 1 }}>{label}</span>
									{isActive && <ChevronRight size={14} />}
								</>
							)}
						</NavLink>
					))}
				</nav>

				<div
					style={{
						borderTop: '1px solid rgba(255,255,255,0.1)',
						paddingTop: '0.85rem',
						marginTop: '0.5rem',
					}}
				>
					<p
						style={{
							color: 'rgba(255,255,255,0.45)',
							fontSize: '0.75rem',
							padding: '0 0.5rem',
							marginBottom: '0.5rem',
							overflow: 'hidden',
							textOverflow: 'ellipsis',
							whiteSpace: 'nowrap',
						}}
					>
						{user?.login ?? user?.userId ?? 'User'}
					</p>
					<button
						onClick={handleLogout}
						style={{
							width: '100%',
							padding: '0.5rem 0.85rem',
							background: 'rgba(239,68,68,0.12)',
							border: '1px solid rgba(239,68,68,0.25)',
							borderRadius: '7px',
							color: '#f87171',
							fontSize: '0.85rem',
							cursor: 'pointer',
							textAlign: 'left',
							display: 'flex',
							alignItems: 'center',
							gap: '0.5rem',
							transition: 'background 0.15s',
						}}
						onMouseEnter={e =>
							(e.currentTarget.style.background = 'rgba(239,68,68,0.22)')
						}
						onMouseLeave={e =>
							(e.currentTarget.style.background = 'rgba(239,68,68,0.12)')
						}
					>
						<LogOut size={15} />
						Logout
					</button>
				</div>
			</aside>

			<div
				style={{
					flex: 1,
					display: 'flex',
					flexDirection: 'column',
					overflow: 'hidden',
				}}
			>
				<header
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'flex-end',
						padding: '0.75rem 1.5rem',
						backgroundColor: 'var(--erp-surface-card)',
						borderBottom: '1px solid var(--erp-border)',
						gap: '0.75rem',
						transition: 'background 0.25s',
					}}
				>
					<ThemeToggle />
				</header>

				<main style={{ flex: 1, padding: '1.75rem', overflowY: 'auto' }}>
					<Outlet />
				</main>
			</div>
		</div>
	)
}

export default ErpPanelLayout
