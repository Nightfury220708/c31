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
  delay: number
}

const tiers: Tier[] = [
  {
    tier: 'SIGNATURE',
    level: 'ENTRY LEVEL',
    price: '$24,000',
    period: '/ YEAR',
    description: 'AN INTRODUCTION TO THE YORCH WORLD FOR THOSE BEGINNING THEIR VOYAGE WITH US.',
    features: [
      'DEDICATED BERTH ACCESS',
      'RACE ENTRY DISCOUNTS',
      'CONCIERGE HOTLINE',
      '2 GUEST PASSES / YEAR',
    ],
    accent: false,
    delay: 0,
  },
  {
    tier: 'COMMODORE',
    level: 'MOST POPULAR',
    price: '$58,000',
    period: '/ YEAR',
    description: 'OUR DEFINING TIER — FULL FLEET ACCESS, PRIORITY BOOKING, AND THE RACING PROGRAMME.',
    features: [
      'FULL FLEET ACCESS',
      'PRIORITY CHARTER BOOKING',
      'RACING PROGRAMME ENTRY',
      '8 GUEST PASSES / YEAR',
    ],
    accent: true,
    badge: 'MOST POPULAR',
    delay: 0.08,
  },
  {
    tier: "FOUNDERS' CIRCLE",
    level: 'INVITATION ONLY',
    price: 'BY INVITATION',
    period: '',
    description: 'A PRIVATE CIRCLE OF FOUNDING MEMBERS WITH UNRESTRICTED ACCESS AND BESPOKE PRIVILEGE.',
    features: [
      'UNLIMITED FLEET ACCESS',
      'PRIVATE CREW ON CALL',
      'GLOBAL BERTH PRIORITY',
      'UNLIMITED GUEST PASSES',
    ],
    accent: false,
    delay: 0.16,
  },
]

function FeatureList({ features, accent }: { features: string[]; accent: boolean }) {
  return (
    <ul style={{ listStyle: 'none', margin: '24px 0 28px', padding: 0 }}>
      {features.map((f) => (
        <li
          key={f}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 10,
            letterSpacing: '0.15em',
            color: 'rgba(12,12,14,0.6)',
            padding: '8px 0',
            borderBottom: '1px solid rgba(12,12,14,0.06)',
          }}
        >
          <span style={{ color: accent ? 'var(--accent)' : 'rgba(12,12,14,0.4)' }}>—</span>
          {f}
        </li>
      ))}
    </ul>
  )
}

export default function Membership() {
  return (
    <section
      style={{
        background: 'var(--bg-base)',
        padding: 'clamp(80px,10vw,140px) clamp(24px,6vw,96px)',
      }}
    >
      <div style={{ marginBottom: 60 }}>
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

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
        {/* LEFT — tier cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {tiers.map((t) => (
            <motion.div
              key={t.tier}
              className={t.accent ? 'card-accent' : 'card'}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: t.delay }}
              style={{ padding: 32 }}
            >
              {t.badge && (
                <span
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
                  {t.badge}
                </span>
              )}
              <div style={{ fontSize: 8, letterSpacing: '0.3em', color: 'rgba(12,12,14,0.4)' }}>
                {t.tier}
              </div>
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: '0.25em',
                  color: 'var(--accent)',
                  marginTop: 4,
                }}
              >
                {t.level}
              </div>
              <div style={{ marginTop: 20, display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span
                  style={{
                    fontSize: 40,
                    fontWeight: 400,
                    color: t.accent ? 'var(--accent)' : '#0c0c0e',
                    lineHeight: 1,
                  }}
                >
                  {t.price}
                </span>
                {t.period && (
                  <span style={{ fontSize: 9, color: 'rgba(12,12,14,0.4)' }}>{t.period}</span>
                )}
              </div>
              <p
                style={{
                  fontSize: 10,
                  lineHeight: 1.8,
                  letterSpacing: '0.12em',
                  color: 'rgba(12,12,14,0.55)',
                  marginTop: 16,
                  marginBottom: 0,
                }}
              >
                {t.description}
              </p>
              <FeatureList features={t.features} accent={t.accent} />
              <button
                style={{
                  width: '100%',
                  background: 'var(--accent)',
                  color: 'white',
                  padding: 12,
                  fontSize: 9,
                  letterSpacing: '0.25em',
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

        {/* RIGHT — sticky video panel */}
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
                bottom: 0,
                left: 0,
                right: 0,
                height: '70%',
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
              <p
                style={{
                  fontSize: 11,
                  lineHeight: 1.8,
                  color: 'rgba(255,255,255,0.7)',
                  maxWidth: 280,
                  margin: 0,
                }}
              >
                EVERY SURFACE CONSIDERED, EVERY MOMENT COMPOSED. THIS IS WHAT MEMBERSHIP FEELS LIKE.
              </p>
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
