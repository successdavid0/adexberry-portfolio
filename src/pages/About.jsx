import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

const dimensions = [
  {
    label: 'Content Writer',
    desc: 'Deep-dive crypto research, explainer threads, and long-form articles. Writing that positions protocols, educates communities, and converts readers into believers.',
  },
  {
    label: 'Web3 Builder',
    desc: 'Live in the ecosystem — hunting bounties, contributing to protocols, and shipping projects that matter. Not a spectator. A participant.',
  },
  {
    label: 'AI Video Creator',
    desc: 'Producing memes and AI-powered video content that cuts through the noise. Built for Web3 audiences who have seen everything.',
  },
  {
    label: 'Trader',
    desc: 'Active in crypto markets with real skin in the game. The kind of exposure that sharpens the writing and the building.',
  },
]

export default function About() {
  return (
    <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
      {/* Header */}
      <section style={{
        padding: '5rem 2rem 3rem',
        maxWidth: '1100px',
        margin: '0 auto',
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
          About
        </motion.p>
        <motion.h1
          {...fadeUp(0.2)}
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            color: '#E8EDD8',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            marginBottom: '1.5rem',
            maxWidth: '700px',
          }}
        >
          The Web3 builder who<br />
          <span style={{ color: '#6B7C3A' }}>actually ships.</span>
        </motion.h1>
      </section>

      {/* Main content */}
      <section style={{
        padding: '0 2rem 5rem',
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '4rem',
        alignItems: 'start',
      }}>
        {/* Profile image */}
        <motion.div {...fadeUp(0.25)}>
          <div style={{
            width: '100%',
            aspectRatio: '4/5',
            borderRadius: '4px',
            overflow: 'hidden',
            border: '1px solid rgba(107, 124, 58, 0.3)',
            boxShadow: '0 0 60px rgba(107, 124, 58, 0.1)',
            background: 'linear-gradient(160deg, #0f1510, #080C06)',
            position: 'relative',
          }}>
            <img
              src="/adex-profile.jpg"
              alt="Adex Berry"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={e => {
                e.target.style.display = 'none'
              }}
            />
            {/* Olive corner accent */}
            <div style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '60px',
              height: '60px',
              borderTop: '2px solid #6B7C3A',
              borderRight: '2px solid #6B7C3A',
            }} />
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '60px',
              height: '60px',
              borderBottom: '2px solid #6B7C3A',
              borderLeft: '2px solid #6B7C3A',
            }} />
          </div>
        </motion.div>

        {/* Bio text */}
        <div>
          <motion.div {...fadeUp(0.3)}>
            <p style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(1rem, 2vw, 1.15rem)',
              color: 'rgba(232, 237, 216, 0.8)',
              lineHeight: 1.8,
              marginBottom: '1.5rem',
            }}>
              Adex Berry is a multi-skilled Web3 operator. The kind who doesn't wait for permission — who spots what needs doing and ships it before most people finish writing the proposal.
            </p>
            <p style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(1rem, 2vw, 1.15rem)',
              color: 'rgba(232, 237, 216, 0.8)',
              lineHeight: 1.8,
              marginBottom: '1.5rem',
            }}>
              The journey started in crypto and never left. Writing research that cuts through noise. Creating content that sticks. Building projects that go live. Hunting bounties that pay because the work is real.
            </p>
            <p style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(1rem, 2vw, 1.15rem)',
              color: 'rgba(232, 237, 216, 0.8)',
              lineHeight: 1.8,
              marginBottom: '2.5rem',
            }}>
              Four roles, one operating principle: <span style={{ color: '#8A9E4A', fontWeight: 600 }}>fast execution over endless planning.</span> Web3 moves at a pace that doesn't reward hesitation.
            </p>
          </motion.div>

          {/* Stat bars */}
          <motion.div
            {...fadeUp(0.4)}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1.25rem',
              marginBottom: '2.5rem',
            }}
          >
            {[
              { label: 'Bounties Won', value: '20+' },
              { label: 'Content Pieces', value: '100+' },
              { label: 'Projects Built', value: '10+' },
              { label: 'Active Since', value: '2021' },
            ].map(stat => (
              <div key={stat.label} style={{
                padding: '1.25rem',
                background: '#0f1510',
                border: '1px solid rgba(107, 124, 58, 0.18)',
                borderRadius: '4px',
              }}>
                <div style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 800,
                  fontSize: '1.8rem',
                  color: '#8A9E4A',
                  lineHeight: 1,
                  marginBottom: '0.35rem',
                }}>{stat.value}</div>
                <div style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '0.75rem',
                  color: 'rgba(232, 237, 216, 0.45)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}>{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Four dimensions */}
      <section style={{
        padding: '4rem 2rem 6rem',
        maxWidth: '1100px',
        margin: '0 auto',
        borderTop: '1px solid rgba(107, 124, 58, 0.12)',
      }}>
        <motion.h2
          {...fadeUp(0)}
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(1.3rem, 3vw, 1.8rem)',
            color: '#E8EDD8',
            marginBottom: '2.5rem',
            letterSpacing: '-0.01em',
          }}
        >
          Four dimensions,{' '}
          <span style={{ color: '#6B7C3A' }}>one builder.</span>
        </motion.h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {dimensions.map((d, i) => (
            <motion.div
              key={d.label}
              className="card-surface"
              {...fadeUp(i * 0.08)}
              style={{
                padding: '1.75rem 2rem',
                borderRadius: '4px',
                display: 'grid',
                gridTemplateColumns: '200px 1fr',
                gap: '1.5rem',
                alignItems: 'center',
              }}
            >
              <div>
                <span style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#8A9E4A',
                }}>0{i + 1}</span>
                <div style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: '#E8EDD8',
                  marginTop: '0.25rem',
                }}>{d.label}</div>
              </div>
              <p style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '0.9rem',
                color: 'rgba(232, 237, 216, 0.6)',
                lineHeight: 1.65,
              }}>{d.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '4rem 2rem 6rem',
        textAlign: 'center',
      }}>
        <motion.div {...fadeUp(0)}>
          <p style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
            color: '#E8EDD8',
            marginBottom: '2rem',
          }}>
            Ready to work with someone who ships?{' '}
            <span style={{ color: '#8A9E4A' }}>Let's go.</span>
          </p>
          <Link to="/contact" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '0.9rem 2.5rem',
                background: '#6B7C3A',
                border: '1px solid #6B7C3A',
                color: '#E8EDD8',
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '0.88rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                borderRadius: '2px',
              }}
            >
              Get In Touch
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </main>
  )
}
