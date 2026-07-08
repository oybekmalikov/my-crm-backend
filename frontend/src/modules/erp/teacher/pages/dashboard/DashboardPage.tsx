import DashboardPage from '../../../shared/pages/DashboardPage'

const TeacherDashboardPage = () => (
	<DashboardPage
		title='Teacher Dashboard'
		stats={[
			{
				label: 'My Groups',
				value: '—',
				icon: '📚',
				color: 'var(--brand-primary)',
			},
			{
				label: "Today's Lessons",
				value: '—',
				icon: '📅',
				color: '#6366f1',
			},
			{
				label: 'Pending Homeworks',
				value: '—',
				icon: '📝',
				color: 'var(--cta-accent)',
			},
			{
				label: 'Students',
				value: '—',
				icon: '🎓',
				color: '#22c55e',
			},
		]}
		note='Your teaching overview will appear here.'
	/>
)

export default TeacherDashboardPage
