import { useNavigate } from 'react-router-dom'
import logo from '../../../../shared/assets/studify-logo.svg'
import { ROUTES } from '../../../../shared/constants/routes.constants'

const FEATURES = [
  { icon: '🎓', title: 'Expert Teachers',    desc: 'Learn from the best in the industry with years of real-world experience.' },
  { icon: '🏫', title: 'Modern Facilities',  desc: 'Study in comfortable rooms equipped with the latest technology.' },
  { icon: '💡', title: 'Interactive Learning',desc: 'Hands-on projects, live feedback, and real-world application.' },
]

const STATS = [
  { label: 'Students', value: '2,000+' },
  { label: 'Courses',  value: '40+'    },
  { label: 'Teachers', value: '60+'    },
  { label: 'Branches', value: '5'      },
]

const LandingPage = () => {
  const navigate = useNavigate()

  return (
    <div style={{ fontFamily: 'inherit', color: 'var(--erp-neutral-text)' }}>

      {/* ── Hero ───────────────────────────────────────────── */}
      <section
        style={{
          background:    'linear-gradient(135deg, var(--brand-primary-light) 0%, var(--erp-surface) 100%)',
          padding:       '4.5rem 2rem',
          textAlign:     'center',
          borderRadius:  '20px',
          marginBottom:  '2.5rem',
          border:        '1px solid var(--erp-border)',
          boxShadow:     'var(--shadow-md)',
        }}
      >
        <img src={logo} alt="Studify" style={{ width: '100px', marginBottom: '1.5rem' }} />
        <h1
          style={{
            fontSize:     'clamp(2rem, 5vw, 3rem)',
            fontWeight:   800,
            color:        'var(--brand-primary-dark)',
            margin:       '0 0 1rem 0',
            lineHeight:   1.15,
          }}
        >
          Welcome to Studify<br />Learning Center
        </h1>
        <p
          style={{
            fontSize:  '1.15rem',
            maxWidth:  '560px',
            margin:    '0 auto 2.5rem auto',
            color:     'var(--erp-muted-text)',
            lineHeight: 1.65,
          }}
        >
          The ultimate platform for learning and growth. Join us to master new skills with industry experts.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            style={{
              backgroundColor: 'var(--cta-accent)',
              color:           'var(--cta-accent-text)',
              padding:         '0.85rem 2rem',
              border:          'none',
              borderRadius:    '10px',
              fontWeight:      700,
              fontSize:        '1rem',
              cursor:          'pointer',
              boxShadow:       '0 4px 14px rgba(239,159,39,0.4)',
              transition:      'transform 0.15s, box-shadow 0.15s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform  = 'translateY(-2px)'
              e.currentTarget.style.boxShadow  = '0 6px 18px rgba(239,159,39,0.5)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform  = 'none'
              e.currentTarget.style.boxShadow  = '0 4px 14px rgba(239,159,39,0.4)'
            }}
          >
            Explore Courses →
          </button>
          <button
            onClick={() => navigate(ROUTES.erp.login)}
            style={{
              backgroundColor: 'transparent',
              color:           'var(--brand-primary)',
              padding:         '0.85rem 2rem',
              border:          '2px solid var(--brand-primary)',
              borderRadius:    '10px',
              fontWeight:      700,
              fontSize:        '1rem',
              cursor:          'pointer',
              transition:      'background 0.15s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--brand-primary-light)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            Staff & Student Login
          </button>
        </div>
      </section>

      {/* ── Stats bar ──────────────────────────────────────── */}
      <section
        style={{
          display:       'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap:           '1rem',
          marginBottom:  '2.5rem',
        }}
      >
        {STATS.map((s) => (
          <div
            key={s.label}
            style={{
              background:    'var(--erp-surface-card)',
              borderRadius:  '12px',
              padding:       '1.5rem 1rem',
              textAlign:     'center',
              boxShadow:     'var(--shadow-sm)',
              border:        '1px solid var(--erp-border)',
            }}
          >
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--brand-primary)' }}>{s.value}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--erp-muted-text)', marginTop: '0.3rem' }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* ── Features ──────────────────────────────────────── */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
        {FEATURES.map((f) => (
          <div
            key={f.title}
            style={{
              background:    'var(--erp-surface-card)',
              borderRadius:  '14px',
              padding:       '2rem 1.75rem',
              boxShadow:     'var(--shadow-sm)',
              border:        '1px solid var(--erp-border)',
              borderTop:     '4px solid var(--brand-primary)',
              transition:    'box-shadow 0.2s, transform 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = 'var(--shadow-md)'
              e.currentTarget.style.transform = 'translateY(-3px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
              e.currentTarget.style.transform = 'none'
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{f.icon}</div>
            <h3 style={{ color: 'var(--brand-primary-dark)', marginBottom: '0.5rem', fontSize: '1.05rem' }}>{f.title}</h3>
            <p style={{ color: 'var(--erp-muted-text)', lineHeight: 1.6, fontSize: '0.9rem' }}>{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  )
}

export default LandingPage
