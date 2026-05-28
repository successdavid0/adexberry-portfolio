import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

const roles = ['Builder', 'Content Writer', 'AI Video Creator', 'Trader']

export default function Home() {
  return (
    <main style={{ minHeight: '100vh' }}>
      {/* Hero */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6rem 2rem 4rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background radial glow */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px',
          height: '700px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(107,124,58,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        {/* Profile image */}
        <motion.div
          {...fadeUp(0.1)}
          style={{ marginBottom: '2rem', position: 'relative' }}
        >
          <div style={{
            width: '130px',
            height: '130px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2px solid rgba(107, 124, 58, 0.5)',
            boxShadow: '0 0 40px rgba(107, 124, 58, 0.2)',
            position: 'relative',
          }}>
            <img
              src="/adex-profile.jpg"
              alt="Adex Berry"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={e => {
                e.target.style.display = 'none'
                e.target.parentElement.style.background = 'linear-gradient(135deg, #6B7C3A, #0f1510)'
                e.target.parentElement.innerHTML = `<span style="font-family:Syne,sans-serif;font-size:2rem;font-weight:800;color:#8A9E4A;display:flex;align-items:center;justify-content:center;height:100%">AB</span>`
              }}
            />
          </div>
          <div style={{
            position: 'absolute',
            bottom: '4px',
            right: '4px',
            width: '14px',
            height: '14px',
            borderRadius: '50%',
            background: '#8A9E4A',
            border: '2px solid #080C06',
          }} />
        </motion.div>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.2)}
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
            color: '#E8EDD8',
            letterSpacing: '-0.02em',
            lineHeight: 1,
            textAlign: 'center',
            marginBottom: '0.5rem',
          }}
        >
          Adex Berry
        </motion.h1>

        {/* Tagline */}
        <motion.p
          {...fadeUp(0.35)}
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(1rem, 2.5vw, 1.35rem)',
            color: '#8A9E4A',
            textAlign: 'center',
            maxWidth: '520px',
            lineHeight: 1.5,
            marginBottom: '2.5rem',
            fontWeight: 400,
          }}
        >
          I write, build, create, and ship in Web3.{' '}
          <span style={{ color: '#E8EDD8', fontWeight: 600 }}>Fast.</span>
        </motion.p>

        {/* Role pills */}
        <motion.div
          {...fadeUp(0.45)}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            justifyContent: 'center',
            marginBottom: '3rem',
          }}
        >
          {roles.map((role, i) => (
            <motion.span
              key={role}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
              style={{
                padding: '0.4rem 1rem',
                border: '1px solid rgba(107, 124, 58, 0.4)',
                color: 'rgba(232, 237, 216, 0.75)',
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '0.78rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                borderRadius: '100px',
                background: 'rgba(107, 124, 58, 0.06)',
              }}
            >
              {role}
            </motion.span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.6)}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <Link to="/work" style={{ textDecoration: 'none' }}>
            <CTAButton variant="primary">See My Work</CTAButton>
          </Link>
          <Link to="/contact" style={{ textDecoration: 'none' }}>
            <CTAButton variant="outline">Hire Me</CTAButton>
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <span style={{ color: 'rgba(232,237,216,0.25)', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            style={{ width: '1px', height: '24px', background: 'linear-gradient(to bottom, rgba(107,124,58,0.6), transparent)' }}
          />
        </motion.div>
      </section>

      {/* What I do section */}
      <section style={{ padding: '6rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#8A9E4A',
            marginBottom: '1rem',
          }}>What I Do</p>
          <h2 style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            color: '#E8EDD8',
            letterSpacing: '-0.02em',
            marginBottom: '3.5rem',
            maxWidth: '600px',
            lineHeight: 1.2,
          }}>
            Multi-skill execution<br />
            <span style={{ color: '#6B7C3A' }}>across Web3.</span>
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem',
        }}>
          {[
            {
              icon: '✍',
              title: 'Content Writing',
              desc: 'Crypto research, threads, and long-form articles that educate and convert. Every word earns its place.',
            },
            {
              icon: '⚡',
              title: 'Web3 Building',
              desc: 'Projects, bounties, and protocol contributions. Fast execution from idea to shipped.',
            },
            {
              icon: '🎬',
              title: 'AI Video & Memes',
              desc: 'AI-powered video content and high-signal memes that spread across Web3 communities.',
            },
            {
              icon: '📈',
              title: 'Trading',
              desc: 'Active crypto trader with real market exposure. The charts don\'t lie.',
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              className="card-surface"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              style={{ padding: '2rem', borderRadius: '4px' }}
            >
              <div style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>{item.icon}</div>
              <h3 style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 700,
                fontSize: '1.05rem',
                color: '#E8EDD8',
                marginBottom: '0.75rem',
                letterSpacing: '-0.01em',
              }}>{item.title}</h3>
              <p style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '0.88rem',
                color: 'rgba(232, 237, 216, 0.55)',
                lineHeight: 1.65,
              }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  )
}

function CTAButton({ children, variant }) {
  const isPrimary = variant === 'primary'
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{
        padding: '0.8rem 2rem',
        fontFamily: 'Space Grotesk, sans-serif',
        fontSize: '0.88rem',
        fontWeight: 600,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        border: '1px solid',
        borderColor: '#6B7C3A',
        borderRadius: '2px',
        cursor: 'pointer',
        background: isPrimary ? '#6B7C3A' : 'transparent',
        color: isPrimary ? '#E8EDD8' : '#8A9E4A',
        transition: 'all 0.2s ease',
      }}
    >
      {children}
    </motion.button>
  )
}
