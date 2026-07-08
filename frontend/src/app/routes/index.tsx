import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import { erpRoutes } from './erp.routes'
import { publicRoutes } from './public.routes'

const AppRoutes = () => (
	<Router>
		<Routes>
			{publicRoutes}
			{erpRoutes}
			<Route path='*' element={<Navigate to='/' replace />} />
		</Routes>
	</Router>
)

export default AppRoutes
