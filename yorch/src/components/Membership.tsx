import { motion } from 'motion/react'

interface Tier {
  tier: string
  level: string
  price: string
  period: string
  description: string
  features: string[]
  accent: boolean
  badge?: string
}

const tiers: Tier[] = [
  {
    tier: 'SIGNATURE',
    level: 'ENTRY LEVEL',
    price: '$24,000',
    period: '/ YEAR',
    description: 'THE ESSENTIAL GATEWAY TO THE YORCH WORLD.',
    features: [
      'DEDICATED BERTH ACCESS',
      'RACE ENTRY DISCOUNTS',
      'CONCIERGE HOTLINE',
      '2 GUEST PASSES / YEAR',
    ],
    accent: false,
  },
  {
    tier: 'COMMODORE',
    level: 'MOST POPULAR',
    price: '$58,000',
    period: '/ YEAR',
    description: 'OUR MOST CHOSEN TIER FOR THE ACTIVE MEMBER.',
    features: [
      'PRIORITY VESSEL BOOKING',
      'FULL RACING PROGRAMME',
      'PRIVATE CONCIERGE',
      '8 GUEST PASSES / YEAR',
    ],
    accent: true,
    badge: 'MOST POPULAR',
  },
  {
    tier: "FOUNDERS' CIRCLE",
    level: 'INVITATION ONLY',
    price: 'BY INVITATION',
    period: '',
    description: 'AN INNER CIRCLE RESERVED FOR THE FEW.',
    features: [
      'UNLIMITED FLEET ACCESS',
      'BESPOKE GLOBAL VOYAGES',
      'BOARD-LEVEL EVENTS',
      'UNLIMITED GUEST PASSES',
    ],
    accent: false,
  },
]

export default function Membership() {
  return (
    <section
      style={{
        background: 'var(--bg-base)',
        padding: 'clamp(80px,10vw,140px) clamp(24px,6vw,96px)',
      }}
    >
      <div style={{ marginBottom: 64 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <div style={{ width: 40, height: 1, background: 'var(--accent)' }} />
          <span style={{ fontSize: 10, letterSpacing: '0.3em', color: 'var(--accent)' }}>
            MEMBERSHIP
          </span>
        </div>
        <h2
          style={{
            fontSize: 'clamp(40px,6vw,80px)',
            fontWeight: 400,
            lineHeight: 0.95,
            color: '#0c0c0e',
            margin: 0,
          }}
        >
          SELECT YOUR TIER.
        </h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 80,
          alignItems: 'start',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.tier}
              className={tier.accent ? 'card-accent' : 'card'}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: i * 0.08 }}
              style={{ padding: 32 }}
            >
              {tier.badge && (
                <div
                  style={{
                    display: 'inline-block',
                    background: 'var(--accent)',
                    color: 'white',
                    fontSize: 8,
                    letterSpacing: '0.3em',
                    padding: '4px 12px',
                    borderRadius: 2,
                    marginBottom: 16,
                  }}
                >
                  {tier.badge}
                </div>
              )}
              <div
                style={{
                  fontSize: 8,
                  letterSpacing: '0.3em',
                  color: 'rgba(12,12,14,0.4)',
                  marginBottom: 6,
                }}
              >
                {tier.tier}
              </div>
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: '0.25em',
                  color: 'var(--accent)',
                  marginBottom: 16,
                }}
              >
                {tier.level}
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 16 }}>
                <span
                  style={{
                    fontSize: 40,
                    color: tier.accent ? 'var(--accent)' : '#0c0c0e',
                    fontWeight: 400,
                    lineHeight: 1,
                  }}
                >
                  {tier.price}
                </span>
                {tier.period && (
                  <span style={{ fontSize: 9, color: 'rgba(12,12,14,0.4)' }}>{tier.period}</span>
                )}
              </div>
              <div
                style={{
                  fontSize: 10,
                  lineHeight: 1.8,
                  letterSpacing: '0.12em',
                  color: 'rgba(12,12,14,0.55)',
                  marginBottom: 20,
                }}
              >
                {tier.description}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
                {tier.features.map((f) => (
                  <div
                    key={f}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      fontSize: 9,
                      letterSpacing: '0.18em',
                      color: 'rgba(12,12,14,0.6)',
                    }}
                  >
                    <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--accent)' }} />
                    {f}
                  </div>
                ))}
              </div>
              <button
                style={{
                  background: 'var(--accent)',
                  color: 'white',
                  width: '100%',
                  padding: 12,
                  fontSize: 9,
                  letterSpacing: '0.22em',
                  borderRadius: 2,
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-serif)',
                  textTransform: 'uppercase',
                }}
              >
                APPLY NOW
              </button>
            </motion.div>
          ))}
        </div>

        <div style={{ position: 'sticky', top: 120 }}>
          <div style={{ position: 'relative', borderRadius: 4, overflow: 'hidden' }}>
            <video
              src="/videos/interior-tour.mp4"
              autoPlay
              loop
              muted
              playsInline
              style={{ width: '100%', height: 560, objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to top, rgba(5,10,20,0.9) 0%, rgba(5,10,20,0.6) 40%, transparent 80%)',
              }}
            />
            <div style={{ position: 'absolute', bottom: 0, left: 0, padding: 32 }}>
              <div
                style={{
                  fontSize: 8,
                  letterSpacing: '0.3em',
                  color: 'rgba(147,197,253,0.85)',
                  marginBottom: 12,
                }}
              >
                OCEAN ECLIPSE — MAIN SALON
              </div>
              <div
                style={{
                  fontSize: 11,
                  lineHeight: 1.8,
                  color: 'rgba(255,255,255,0.7)',
                  maxWidth: 280,
                }}
              >
                EVERY MEMBERSHIP OPENS THE DOOR TO INTERIORS DEFINED BY QUIET CRAFT AND
                UNCOMPROMISING DETAIL.
              </div>
              <button
                className="glass-mid"
                style={{
                  marginTop: 20,
                  padding: '12px 28px',
                  color: 'white',
                  fontSize: 9,
                  letterSpacing: '0.2em',
                  borderRadius: 2,
                  cursor: 'pointer',
                  fontFamily: 'var(--font-serif)',
                  textTransform: 'uppercase',
                }}
              >
                APPLY FOR MEMBERSHIP
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
