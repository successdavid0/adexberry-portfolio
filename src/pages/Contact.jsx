import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

const channels = [
  {
    label: 'Email',
    value: 'adexberry@gmail.com',
    href: 'mailto:adexberry@gmail.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    desc: 'Best for project proposals, long-form briefs, and formal inquiries.',
  },
  {
    label: 'Telegram',
    value: '@adexberry',
    href: 'https://t.me/adexberry',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21.73 2.27a1 1 0 0 0-1.02-.23L2.5 8.87a1 1 0 0 0 .07 1.9l4.43 1.48 1.69 5.06a1 1 0 0 0 1.7.37l2.42-2.42 4.4 3.3a1 1 0 0 0 1.58-.6l3-13a1 1 0 0 0-.06-.69z" />
      </svg>
    ),
    desc: 'Fast and direct. The preferred channel for Web3 hires and quick conversations.',
  },
  {
    label: 'X (Twitter)',
    value: '@adexberry',
    href: 'https://x.com/adexberry',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    desc: 'Primary social proof. DMs open. Follow for daily Web3 takes.',
  },
]

export default function Contact() {
  return (
    <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
      {/* Header */}
      <section style={{
        padding: '5rem 2rem 4rem',
        maxWidth: '900px',
        margin: '0 auto',
        textAlign: 'center',
      }}>
        <motion.p
          {...fadeUp(0.1)}
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#8A9E4A',
            marginBottom: '1rem',
          }}
        >
          Contact
        </motion.p>
        <motion.h1
          {...fadeUp(0.2)}
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(2.2rem, 6vw, 4rem)',
            color: '#E8EDD8',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            marginBottom: '1.5rem',
          }}
        >
          Have a project that<br />needs execution?
        </motion.h1>
        <motion.p
          {...fadeUp(0.3)}
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '1.1rem',
            color: '#8A9E4A',
            fontWeight: 500,
          }}
        >
          You know where to find me.
        </motion.p>
      </section>

      {/* Channels */}
      <section style={{
        padding: '2rem 2rem 6rem',
        maxWidth: '780px',
        margin: '0 auto',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {channels.map((ch, i) => (
            <motion.a
              key={ch.label}
              href={ch.href}
              target={ch.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="card-surface"
              {...fadeUp(i * 0.1)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                padding: '1.75rem 2rem',
                borderRadius: '4px',
                textDecoration: 'none',
                cursor: 'pointer',
              }}
            >
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'rgba(107, 124, 58, 0.1)',
                border: '1px solid rgba(107, 124, 58, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#8A9E4A',
                flexShrink: 0,
              }}>
                {ch.icon}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'rgba(232, 237, 216, 0.35)',
                  marginBottom: '0.25rem',
                }}>{ch.label}</div>
                <div style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  color: '#E8EDD8',
                  marginBottom: '0.3rem',
                }}>{ch.value}</div>
                <div style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '0.82rem',
                  color: 'rgba(232, 237, 216, 0.4)',
                  lineHeight: 1.5,
                }}>{ch.desc}</div>
              </div>

              <div style={{
                color: 'rgba(107, 124, 58, 0.4)',
                fontSize: '1.2rem',
                flexShrink: 0,
              }}>↗</div>
            </motion.a>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          {...fadeUp(0.4)}
          style={{
            marginTop: '3rem',
            padding: '1.5rem 2rem',
            borderLeft: '2px solid #6B7C3A',
            background: 'rgba(107, 124, 58, 0.04)',
            borderRadius: '0 4px 4px 0',
          }}
        >
          <p style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.9rem',
            color: 'rgba(232, 237, 216, 0.6)',
            lineHeight: 1.7,
          }}>
            <span style={{ color: '#8A9E4A', fontWeight: 600 }}>No contact form.</span>{' '}
            Direct channels only — because the best working relationships start with a real conversation, not a form submission. If you have a project that needs execution, reach out directly.
          </p>
        </motion.div>

        {/* Availability badge */}
        <motion.div
          {...fadeUp(0.5)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.6rem',
            marginTop: '2.5rem',
          }}
        >
          <motion.div
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#8A9E4A',
            }}
          />
          <span style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.8rem',
            color: 'rgba(232, 237, 216, 0.4)',
            letterSpacing: '0.05em',
          }}>
            Available for new projects
          </span>
        </motion.div>
      </section>
    </main>
  )
}
