import { Moon, Sun } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../hooks'
import { toggleTheme } from '../../store/slices/themeSlice'

interface ThemeToggleProps {
	style?: React.CSSProperties
	className?: string
}

const ThemeToggle = ({ style, className }: ThemeToggleProps) => {
	const dispatch = useAppDispatch()
	const theme = useAppSelector((s: { theme: { theme: any } }) => s.theme.theme)

	return (
		<button
			id='theme-toggle-btn'
			aria-label={
				theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
			}
			title={theme === 'light' ? 'Dark mode' : 'Light mode'}
			onClick={() => dispatch(toggleTheme())}
			className={className}
			style={{
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				width: '36px',
				height: '36px',
				borderRadius: '50%',
				border: '1.5px solid var(--erp-border)',
				background: 'var(--erp-surface-card)',
				color: 'var(--erp-neutral-text)',
				cursor: 'pointer',
				transition: 'background 0.2s, border-color 0.2s, color 0.2s',
				flexShrink: 0,
				...style,
			}}
		>
			{theme === 'light' ? (
				<Moon size={16} strokeWidth={1.75} />
			) : (
				<Sun size={16} strokeWidth={1.75} />
			)}
		</button>
	)
}

export default ThemeToggle
