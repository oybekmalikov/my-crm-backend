import { Route } from 'react-router-dom'
import PublicLayout from '../../modules/public/layout/PublicLayout'
import LandingPage from '../../modules/public/pages/landing/LandingPage'

export const publicRoutes = (
	<Route path='/' element={<PublicLayout />}>
		<Route index element={<LandingPage />} />
		{/* Future: courses, about, contact */}
	</Route>
)
