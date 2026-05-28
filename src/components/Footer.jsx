import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(107, 124, 58, 0.15)',
      padding: '2.5rem 2rem',
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1rem',
    }}>
      <span style={{
        fontFamily: 'Syne, sans-serif',
        fontWeight: 800,
        fontSize: '1rem',
        color: '#8A9E4A',
        letterSpacing: '0.05em',
      }}>
        ADEX<span style={{ color: 'rgba(232,237,216,0.4)' }}>BERRY</span>
      </span>

      <div style={{ display: 'flex', gap: '1.5rem' }}>
        {[
          { to: '/', label: 'Home' },
          { to: '/about', label: 'About' },
          { to: '/work', label: 'Work' },
          { to: '/contact', label: 'Contact' },
        ].map(({ to, label }) => (
          <Link key={to} to={to} style={{
            textDecoration: 'none',
            color: 'rgba(232, 237, 216, 0.4)',
            fontSize: '0.8rem',
            fontFamily: 'Space Grotesk, sans-serif',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.target.style.color = '#8A9E4A'}
            onMouseLeave={e => e.target.style.color = 'rgba(232, 237, 216, 0.4)'}
          >{label}</Link>
        ))}
      </div>

      <span style={{
        color: 'rgba(232, 237, 216, 0.25)',
        fontSize: '0.75rem',
        fontFamily: 'Space Grotesk, sans-serif',
      }}>
        © 2024 Adex Berry · Web3 Builder
      </span>
    </footer>
  )
}
