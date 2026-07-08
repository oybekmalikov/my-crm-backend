import { Outlet, Link } from 'react-router-dom'
import ThemeToggle from '../../../shared/components/ThemeToggle'
import logo from '../../../shared/assets/studify-logo.svg'
import { ROUTES } from '../../../shared/constants/routes.constants'

const PublicLayout = () => {
  return (
    <div
      style={{
        minHeight:       '100vh',
        display:         'flex',
        flexDirection:   'column',
        backgroundColor: 'var(--erp-surface)',
        color:           'var(--erp-neutral-text)',
        transition:      'background-color 0.25s, color 0.25s',
      }}
    >
      {/* Header */}
      <header
        style={{
          display:         'flex',
          alignItems:      'center',
          justifyContent:  'space-between',
          padding:         '0.85rem 2rem',
          backgroundColor: 'var(--brand-primary)',
          boxShadow:       'var(--shadow-sm)',
        }}
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
          <img src={logo} alt="Studify" style={{ width: '34px', filter: 'brightness(0) invert(1)' }} />
          <span style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.01em' }}>
            Studify
          </span>
        </Link>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/"           style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', fontSize: '0.9rem' }}>Home</Link>
          <Link to="/courses"    style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', fontSize: '0.9rem' }}>Courses</Link>
          <Link to="/about"      style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', fontSize: '0.9rem' }}>About</Link>
          <Link to={ROUTES.erp.login}
            style={{
              backgroundColor: 'rgba(255,255,255,0.15)',
              color:           '#fff',
              padding:         '0.4rem 1rem',
              borderRadius:    '6px',
              textDecoration:  'none',
              fontSize:        '0.9rem',
              fontWeight:      500,
              border:          '1px solid rgba(255,255,255,0.25)',
            }}
          >
            Staff Login
          </Link>
          <ThemeToggle
            style={{ borderColor: 'rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.12)', color: '#fff' }}
          />
        </nav>
      </header>

      {/* Main content */}
      <main style={{ flex: 1, padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer
        style={{
          padding:         '1.25rem 2rem',
          backgroundColor: 'var(--erp-surface-alt)',
          color:           'var(--erp-muted-text)',
          textAlign:       'center',
          fontSize:        '0.85rem',
          borderTop:       '1px solid var(--erp-border)',
        }}
      >
        © {new Date().getFullYear()} Studify Learning Center. All rights reserved.
      </footer>
    </div>
  )
}

export default PublicLayout
