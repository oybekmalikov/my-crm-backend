import {
	BookOpen,
	CalendarDays,
	CheckSquare,
	ClipboardList,
	FileText,
	LayoutDashboard,
	Users,
} from 'lucide-react'
import { ROUTES } from '../../../../shared/constants/routes.constants'
import ErpPanelLayout from '../../shared/layout/ErpPanelLayout'

const BASE = ROUTES.erp.teacher

export const TEACHER_NAV_ITEMS = [
	{ label: 'Dashboard', path: `${BASE}/dashboard`, Icon: LayoutDashboard },
	{ label: 'My Groups', path: `${BASE}/groups`, Icon: BookOpen },
	{ label: 'Lessons', path: `${BASE}/lessons`, Icon: CalendarDays },
	{ label: 'Attendance', path: `${BASE}/attendance`, Icon: CheckSquare },
	{ label: 'Homeworks', path: `${BASE}/homeworks`, Icon: FileText },
	{ label: 'Exams', path: `${BASE}/exams`, Icon: ClipboardList },
	{ label: 'Students', path: `${BASE}/students`, Icon: Users },
]

const TeacherLayout = () => (
	<ErpPanelLayout
		title='Teacher Panel'
		basePath={BASE}
		navItems={TEACHER_NAV_ITEMS}
	/>
)

export default TeacherLayout
