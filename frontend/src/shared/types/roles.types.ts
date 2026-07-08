/** Backend role values (see backend/src/@types/general.ts) */
export type BackendRole =
	| 'superadmin'
	| 'admin'
	| 'staff'
	| 'teacher'
	| 'student'

/** Frontend portal segments under /erp */
export type ErpPortal = 'admin' | 'teacher' | 'student'

/** Public site visitor — no auth required */
export type AppRole = 'lead' | ErpPortal
