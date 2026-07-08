interface DashboardStat {
	label: string
	value: string
	icon: string
	color: string
}

interface DashboardPageProps {
	title: string
	stats: DashboardStat[]
	note?: string
}

const DashboardPage = ({ title, stats, note }: DashboardPageProps) => (
	<div>
		<h1
			style={{
				fontSize: '1.5rem',
				fontWeight: 700,
				color: 'var(--brand-primary-dark)',
				marginBottom: '1.75rem',
			}}
		>
			{title}
		</h1>

		<div
			style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
				gap: '1.25rem',
				marginBottom: '2rem',
			}}
		>
			{stats.map(c => (
				<div
					key={c.label}
					style={{
						background: 'var(--erp-surface-card)',
						borderRadius: '14px',
						padding: '1.5rem 1.25rem',
						boxShadow: 'var(--shadow-sm)',
						border: '1px solid var(--erp-border)',
						borderLeft: `5px solid ${c.color}`,
						transition: 'box-shadow 0.2s',
					}}
				>
					<div style={{ fontSize: '1.75rem', marginBottom: '0.6rem' }}>
						{c.icon}
					</div>
					<div
						style={{
							fontSize: '1.6rem',
							fontWeight: 700,
							color: c.color,
						}}
					>
						{c.value}
					</div>
					<div
						style={{
							fontSize: '0.85rem',
							color: 'var(--erp-muted-text)',
							marginTop: '0.25rem',
						}}
					>
						{c.label}
					</div>
				</div>
			))}
		</div>

		{note && (
			<p style={{ color: 'var(--erp-muted-text)', fontSize: '0.9rem' }}>
				{note}
			</p>
		)}
	</div>
)

export default DashboardPage
