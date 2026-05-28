import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

const writings = [
  {
    title: 'The Layer 2 Wars: Who Wins When Gas Fees Die?',
    type: 'Research',
    context: 'Deep analysis of Arbitrum, Optimism, and zkSync ecosystems and their long-term moats.',
    link: '#',
  },
  {
    title: 'Why Every DeFi Protocol Needs a Content Strategy',
    type: 'Article',
    context: 'Long-form piece on how narrative drives protocol adoption in the attention economy.',
    link: '#',
  },
  {
    title: 'Breaking Down the Eigenlayer Restaking Thesis',
    type: 'Thread',
    context: 'Twitter thread explaining restaking mechanics for a non-technical audience.',
    link: '#',
  },
  {
    title: 'On-Chain Identity: The Case for Soulbound Tokens',
    type: 'Research',
    context: 'Research piece exploring SBT use cases, limitations, and the road to Web3 reputation.',
    link: '#',
  },
  {
    title: 'The Meme Coin Playbook: What Actually Works',
    type: 'Article',
    context: 'Breakdown of successful meme coin launches and the community mechanics behind them.',
    link: '#',
  },
]

const bounties = [
  {
    project: 'Protocol X Bounty',
    contribution: 'Wrote technical documentation and community content for testnet launch campaign.',
    outcome: 'Accepted — paid in project tokens. Content reached 40k+ impressions.',
  },
  {
    project: 'DAO Governance Sprint',
    contribution: 'Produced 3 governance proposal write-ups and educational content for token holders.',
    outcome: 'All proposals passed. Selected as preferred content contributor for Q2.',
  },
  {
    project: 'DeFi Protocol Launch',
    contribution: 'Created launch thread series, explainer content, and FAQ documentation.',
    outcome: 'Contributed to 15k+ day-1 users. Bounty paid in full.',
  },
  {
    project: 'NFT Project Builder',
    contribution: 'Joined as core builder — wrote whitepaper, roadmap copy, and community updates.',
    outcome: 'Project launched to 2k+ holders. Still active contributor.',
  },
]

const mediaItems = [
  { type: 'Meme', label: 'Bear Market Survival Kit', tag: 'Crypto Meme' },
  { type: 'Meme', label: 'When Devs Say "Few"', tag: 'Community Meme' },
  { type: 'Video', label: 'AI Explainer: What Is DeFi?', tag: 'AI Video' },
  { type: 'Video', label: 'Weekly Alpha Digest', tag: 'AI Video Series' },
  { type: 'Meme', label: 'The NGMI Formula', tag: 'Viral Meme' },
  { type: 'Video', label: 'Layer 2 in 60 Seconds', tag: 'AI Short' },
]

function SectionLabel({ children }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      marginBottom: '2rem',
    }}>
      <div style={{ width: '28px', height: '1px', background: '#6B7C3A' }} />
      <span style={{
        fontFamily: 'Space Grotesk, sans-serif',
        fontSize: '0.7rem',
        fontWeight: 600,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: '#8A9E4A',
      }}>{children}</span>
    </div>
  )
}

function TypeBadge({ type }) {
  return (
    <span style={{
      padding: '0.2rem 0.6rem',
      border: '1px solid rgba(107, 124, 58, 0.35)',
      color: '#8A9E4A',
      fontFamily: 'Space Grotesk, sans-serif',
      fontSize: '0.65rem',
      fontWeight: 600,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      borderRadius: '100px',
      background: 'rgba(107, 124, 58, 0.06)',
    }}>
      {type}
    </span>
  )
}

export default function Work() {
  return (
    <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
      <section style={{ padding: '5rem 2rem 3rem', maxWidth: '1100px', margin: '0 auto' }}>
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
          Proof of Work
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
            marginBottom: '1rem',
            maxWidth: '600px',
          }}
        >
          The work<br />
          <span style={{ color: '#6B7C3A' }}>speaks for itself.</span>
        </motion.h1>
        <motion.p
          {...fadeUp(0.3)}
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '1rem',
            color: 'rgba(232, 237, 216, 0.5)',
            maxWidth: '480px',
            lineHeight: 1.7,
          }}
        >
          Writing. Builds. Bounties. Memes. AI video. All real, all shipped.
        </motion.p>
      </section>

      {/* Writing */}
      <section style={{ padding: '3rem 2rem 5rem', maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div {...fadeUp(0)}>
          <SectionLabel>Writing</SectionLabel>
          <h2 style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
            color: '#E8EDD8',
            marginBottom: '2rem',
            letterSpacing: '-0.01em',
          }}>
            Crypto Research & Content
          </h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {writings.map((item, i) => (
            <motion.a
              key={item.title}
              href={item.link}
              className="card-surface"
              {...fadeUp(i * 0.07)}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: '1rem',
                alignItems: 'center',
                padding: '1.5rem 2rem',
                borderRadius: '4px',
                textDecoration: 'none',
                cursor: 'pointer',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                  <TypeBadge type={item.type} />
                </div>
                <h3 style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: '#E8EDD8',
                  marginBottom: '0.4rem',
                  letterSpacing: '-0.01em',
                }}>{item.title}</h3>
                <p style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '0.85rem',
                  color: 'rgba(232, 237, 216, 0.45)',
                  lineHeight: 1.6,
                }}>{item.context}</p>
              </div>
              <div style={{
                color: 'rgba(107, 124, 58, 0.5)',
                fontSize: '1.1rem',
                flexShrink: 0,
              }}>→</div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Bounties */}
      <section style={{
        padding: '3rem 2rem 5rem',
        maxWidth: '1100px',
        margin: '0 auto',
        borderTop: '1px solid rgba(107, 124, 58, 0.1)',
      }}>
        <motion.div {...fadeUp(0)}>
          <SectionLabel>Bounties & Projects</SectionLabel>
          <h2 style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
            color: '#E8EDD8',
            marginBottom: '2rem',
            letterSpacing: '-0.01em',
          }}>
            Live Projects & Bounties Won
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.25rem',
        }}>
          {bounties.map((b, i) => (
            <motion.div
              key={b.project}
              className="card-surface"
              {...fadeUp(i * 0.08)}
              style={{ padding: '1.75rem', borderRadius: '4px' }}
            >
              <div style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 700,
                fontSize: '1rem',
                color: '#E8EDD8',
                marginBottom: '0.75rem',
              }}>{b.project}</div>
              <p style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '0.85rem',
                color: 'rgba(232, 237, 216, 0.55)',
                lineHeight: 1.65,
                marginBottom: '1rem',
              }}>{b.contribution}</p>
              <div style={{
                borderTop: '1px solid rgba(107, 124, 58, 0.15)',
                paddingTop: '0.75rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
              }}>
                <span style={{ color: '#8A9E4A', fontSize: '0.75rem', flexShrink: 0 }}>✓</span>
                <p style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '0.8rem',
                  color: '#8A9E4A',
                  lineHeight: 1.5,
                }}>{b.outcome}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Memes & AI Video */}
      <section style={{
        padding: '3rem 2rem 6rem',
        maxWidth: '1100px',
        margin: '0 auto',
        borderTop: '1px solid rgba(107, 124, 58, 0.1)',
      }}>
        <motion.div {...fadeUp(0)}>
          <SectionLabel>Meme & AI Video</SectionLabel>
          <h2 style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
            color: '#E8EDD8',
            marginBottom: '0.5rem',
            letterSpacing: '-0.01em',
          }}>
            Visual Content
          </h2>
          <p style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.88rem',
            color: 'rgba(232, 237, 216, 0.4)',
            marginBottom: '2rem',
          }}>
            Memes and AI video that spread. Built for Web3 communities.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '1rem',
        }}>
          {mediaItems.map((item, i) => (
            <motion.div
              key={item.label}
              className="card-surface"
              {...fadeUp(i * 0.07)}
              style={{
                aspectRatio: '1/1',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                padding: '1.5rem',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at 50% 50%, rgba(107,124,58,0.04), transparent)',
              }} />
              <div style={{
                fontSize: '2rem',
                opacity: 0.7,
              }}>
                {item.type === 'Meme' ? '🎭' : '🎬'}
              </div>
              <div style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 600,
                fontSize: '0.85rem',
                color: '#E8EDD8',
                textAlign: 'center',
                lineHeight: 1.3,
              }}>{item.label}</div>
              <TypeBadge type={item.tag} />
            </motion.div>
          ))}
        </div>

        <motion.p
          {...fadeUp(0.3)}
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.8rem',
            color: 'rgba(232, 237, 216, 0.25)',
            textAlign: 'center',
            marginTop: '2rem',
            fontStyle: 'italic',
          }}
        >
          Full media library available on request.
        </motion.p>
      </section>
    </main>
  )
}
