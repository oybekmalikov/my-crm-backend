import DashboardPage from '../../../shared/pages/DashboardPage'

const AdminDashboardPage = () => (
	<DashboardPage
		title='Admin Dashboard'
		stats={[
			{
				label: 'Total Students',
				value: '—',
				icon: '🎓',
				color: 'var(--brand-primary)',
			},
			{
				label: 'Active Groups',
				value: '—',
				icon: '📚',
				color: '#6366f1',
			},
			{
				label: "Today's Lessons",
				value: '—',
				icon: '📅',
				color: 'var(--cta-accent)',
			},
			{
				label: 'Unpaid Invoices',
				value: '—',
				icon: '💰',
				color: '#ef4444',
			},
		]}
		note='Real data will appear here once API queries are connected.'
	/>
)

export default AdminDashboardPage
