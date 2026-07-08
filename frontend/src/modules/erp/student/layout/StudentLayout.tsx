import {
	BookOpen,
	CalendarDays,
	ClipboardList,
	FileText,
	LayoutDashboard,
	PartyPopper,
} from 'lucide-react'
import { ROUTES } from '../../../../shared/constants/routes.constants'
import ErpPanelLayout from '../../shared/layout/ErpPanelLayout'

const BASE = ROUTES.erp.student

export const STUDENT_NAV_ITEMS = [
	{ label: 'Dashboard', path: `${BASE}/dashboard`, Icon: LayoutDashboard },
	{ label: 'My Groups', path: `${BASE}/groups`, Icon: BookOpen },
	{ label: 'Schedule', path: `${BASE}/schedule`, Icon: CalendarDays },
	{ label: 'Homeworks', path: `${BASE}/homeworks`, Icon: FileText },
	{ label: 'Exams', path: `${BASE}/exams`, Icon: ClipboardList },
	{ label: 'Events', path: `${BASE}/events`, Icon: PartyPopper },
]

const StudentLayout = () => (
	<ErpPanelLayout
		title='Student Panel'
		basePath={BASE}
		navItems={STUDENT_NAV_ITEMS}
	/>
)

export default StudentLayout
