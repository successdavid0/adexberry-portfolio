import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/work', label: 'Work' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0 1.5rem',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(8, 12, 6, 0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(107, 124, 58, 0.12)' : '1px solid transparent',
        transition: 'all 0.4s ease',
      }}
    >
      <Link to="/" style={{ textDecoration: 'none' }}>
        <span style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 800,
          fontSize: '1.1rem',
          color: '#8A9E4A',
          letterSpacing: '0.05em',
        }}>
          ADEX<span style={{ color: '#E8EDD8' }}>BERRY</span>
        </span>
      </Link>

      {/* Desktop nav */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
        {links.map(({ to, label }) => {
          const active = location.pathname === to
          return (
            <Link key={to} to={to} style={{
              textDecoration: 'none',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '0.85rem',
              fontWeight: 500,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: active ? '#8A9E4A' : 'rgba(232, 237, 216, 0.55)',
              transition: 'color 0.2s ease',
              position: 'relative',
            }}
              onMouseEnter={e => { if (!active) e.target.style.color = '#E8EDD8' }}
              onMouseLeave={e => { if (!active) e.target.style.color = 'rgba(232, 237, 216, 0.55)' }}
            >
              {label}
              {active && (
                <motion.span
                  layoutId="nav-underline"
                  style={{
                    position: 'absolute',
                    bottom: '-4px',
                    left: 0,
                    right: 0,
                    height: '1px',
                    background: '#8A9E4A',
                  }}
                />
              )}
            </Link>
          )
        })}
        <a
          href="/contact"
          onClick={e => { e.preventDefault(); window.location.href = '/contact' }}
          style={{
            padding: '0.45rem 1.1rem',
            border: '1px solid #6B7C3A',
            color: '#8A9E4A',
            textDecoration: 'none',
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.8rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            transition: 'all 0.2s ease',
            borderRadius: '2px',
          }}
          onMouseEnter={e => {
            e.target.style.background = '#6B7C3A'
            e.target.style.color = '#E8EDD8'
          }}
          onMouseLeave={e => {
            e.target.style.background = 'transparent'
            e.target.style.color = '#8A9E4A'
          }}
        >
          Hire Me
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="mobile-menu-btn"
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          display: 'none',
          flexDirection: 'column',
          gap: '5px',
          padding: '4px',
        }}
        aria-label="Toggle menu"
      >
        {[0, 1, 2].map(i => (
          <motion.span
            key={i}
            animate={{
              rotate: menuOpen && i === 0 ? 45 : menuOpen && i === 2 ? -45 : 0,
              y: menuOpen && i === 0 ? 8 : menuOpen && i === 2 ? -8 : 0,
              opacity: menuOpen && i === 1 ? 0 : 1,
            }}
            style={{
              display: 'block',
              width: '22px',
              height: '1.5px',
              background: '#8A9E4A',
              transformOrigin: 'center',
            }}
          />
        ))}
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'fixed',
              top: '64px',
              left: 0,
              right: 0,
              background: 'rgba(8, 12, 6, 0.97)',
              backdropFilter: 'blur(16px)',
              borderBottom: '1px solid rgba(107, 124, 58, 0.2)',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
          >
            {links.map(({ to, label }) => (
              <Link key={to} to={to} style={{
                textDecoration: 'none',
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '1.1rem',
                fontWeight: 500,
                color: location.pathname === to ? '#8A9E4A' : '#E8EDD8',
                letterSpacing: '0.05em',
              }}>
                {label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  )
}
