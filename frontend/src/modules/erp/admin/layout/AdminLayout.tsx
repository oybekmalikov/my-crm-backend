import {
	BarChart3,
	BookOpen,
	CalendarDays,
	CheckSquare,
	ClipboardList,
	DollarSign,
	FileText,
	GraduationCap,
	LayoutDashboard,
	PartyPopper,
	Settings,
	Target,
	Users,
} from 'lucide-react'
import { ROUTES } from '../../../../shared/constants/routes.constants'
import ErpPanelLayout from '../../shared/layout/ErpPanelLayout'

const BASE = ROUTES.erp.admin

export const ADMIN_NAV_ITEMS = [
	{ label: 'Dashboard', path: `${BASE}/dashboard`, Icon: LayoutDashboard },
	{ label: 'Students', path: `${BASE}/students`, Icon: GraduationCap },
	{ label: 'Staff', path: `${BASE}/staff`, Icon: Users },
	{ label: 'Groups', path: `${BASE}/groups`, Icon: BookOpen },
	{ label: 'Lessons', path: `${BASE}/lessons`, Icon: CalendarDays },
	{ label: 'Attendance', path: `${BASE}/attendance`, Icon: CheckSquare },
	{ label: 'Homeworks', path: `${BASE}/homeworks`, Icon: FileText },
	{ label: 'Exams', path: `${BASE}/exams`, Icon: ClipboardList },
	{ label: 'Finance', path: `${BASE}/finance`, Icon: DollarSign },
	{ label: 'Leads', path: `${BASE}/leads`, Icon: Target },
	{ label: 'Events', path: `${BASE}/events`, Icon: PartyPopper },
	{ label: 'Reports', path: `${BASE}/reports`, Icon: BarChart3 },
	{ label: 'Settings', path: `${BASE}/settings`, Icon: Settings },
]

const AdminLayout = () => (
	<ErpPanelLayout
		title='Admin Panel'
		basePath={BASE}
		navItems={ADMIN_NAV_ITEMS}
	/>
)

export default AdminLayout
