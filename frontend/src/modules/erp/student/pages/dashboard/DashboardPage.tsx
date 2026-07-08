import DashboardPage from '../../../shared/pages/DashboardPage'

const StudentDashboardPage = () => (
	<DashboardPage
		title='Student Dashboard'
		stats={[
			{
				label: 'My Groups',
				value: '—',
				icon: '📚',
				color: 'var(--brand-primary)',
			},
			{
				label: 'Upcoming Lessons',
				value: '—',
				icon: '📅',
				color: '#6366f1',
			},
			{
				label: 'Homework Due',
				value: '—',
				icon: '📝',
				color: 'var(--cta-accent)',
			},
			{
				label: 'Exam Results',
				value: '—',
				icon: '📊',
				color: '#22c55e',
			},
		]}
		note='Your learning progress will appear here.'
	/>
)

export default StudentDashboardPage
