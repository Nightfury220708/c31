import { useState } from 'react'
import { motion } from 'motion/react'
import PageOverlay from './PageOverlay'

interface JourneysPageProps {
  isOpen: boolean
  onClose: () => void
}

interface Destination {
  region: string
  title: string
  subtitle: string
  description: string
  duration: string
  season: string
}

const destinations: Destination[] = [
  {
    region: 'MEDITERRANEAN',
    title: 'ITALIAN RIVIERA',
    subtitle: 'MONACO TO PORTOFINO',
    description: 'monaco to portofino via the ligurian coastline, with harbours of timeless glamour.',
    duration: '10 DAYS',
    season: 'SUMMER',
  },
  {
    region: 'CARIBBEAN',
    title: 'LESSER ANTILLES',
    subtitle: 'ANTIGUA TO THE GRENADINES',
    description: 'from antigua through the grenadines, anchoring in turquoise solitude.',
    duration: '14 DAYS',
    season: 'WINTER',
  },
  {
    region: 'PACIFIC',
    title: 'FRENCH POLYNESIA',
    subtitle: 'TAHITI · MOOREA · BORA BORA',
    description: 'tahiti, moorea, bora bora and beyond, across the most beautiful lagoons on earth.',
    duration: '21 DAYS',
    season: 'YEAR-ROUND',
  },
  {
    region: 'ATLANTIC',
    title: 'ARC TRANSATLANTIC',
    subtitle: 'LAS PALMAS TO BARBADOS',
    description: 'the grand ocean passage from las palmas to barbados, a rite of true bluewater sailing.',
    duration: '18 DAYS',
    season: 'NOVEMBER',
  },
  {
    region: 'ADRIATIC',
    title: 'DALMATIAN ISLANDS',
    subtitle: 'CROATIA & MONTENEGRO',
    description: "croatia's hidden islands and montenegro's bay of kotor, ancient and serene.",
    duration: '7 DAYS',
    season: 'SPRING',
  },
  {
    region: 'SCANDINAVIA',
    title: 'NORWEGIAN FJORDS',
    subtitle: 'GEIRANGER TO THE ARCTIC',
    description: 'geirangerfjord, nærøyfjord, and the arctic circle, beneath the midnight sun.',
    duration: '12 DAYS',
    season: 'SUMMER',
  },
]

function ItineraryCta() {
  const [hover, setHover] = useState(false)
  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontSize: 9,
        letterSpacing: '0.2em',
        color: 'var(--accent)',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontFamily: 'var(--font-serif)',
        textTransform: 'uppercase',
        padding: 0,
        position: 'relative',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
      }}
    >
      REQUEST ITINERARY
      <motion.span
        animate={{ width: hover ? '100%' : '0%' }}
        transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
        style={{ height: 1, background: 'var(--accent)', marginTop: 4 }}
      />
    </button>
  )
}

export default function JourneysPage({ isOpen, onClose }: JourneysPageProps) {
  return (
    <PageOverlay isOpen={isOpen} onClose={onClose} breadcrumb="JOURNEYS">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 80,
          padding: 'clamp(48px,6vw,80px)',
        }}
      >
        <h2
          style={{
            fontSize: 'clamp(36px,5vw,72px)',
            fontWeight: 400,
            lineHeight: 0.95,
            color: '#0c0c0e',
            margin: 0,
          }}
        >
          THE WORLD'S FINEST WATERS.
          <br />
          YOUR ITINERARY.
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <p
            style={{
              fontSize: 11,
              lineHeight: 1.9,
              letterSpacing: '0.14em',
              color: 'rgba(12,12,14,0.6)',
              margin: '0 0 28px',
            }}
          >
            EVERY VOYAGE IS COMPOSED AROUND YOU — YOUR PACE, YOUR PORTS, YOUR PEOPLE. SELECT A
            SIGNATURE ROUTE OR COMMISSION SOMETHING ENTIRELY YOUR OWN.
          </p>
          <button
            style={{
              alignSelf: 'flex-start',
              background: 'var(--accent)',
              color: 'white',
              padding: '14px 36px',
              fontSize: 10,
              letterSpacing: '0.22em',
              borderRadius: 2,
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'var(--font-serif)',
              textTransform: 'uppercase',
            }}
          >
            REQUEST A CUSTOM VOYAGE
          </button>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill,minmax(360px,1fr))',
          gap: 2,
          padding: '0 clamp(48px,6vw,80px) clamp(48px,6vw,80px)',
        }}
      >
        {destinations.map((d, i) => (
          <motion.div
            key={d.title}
            className="card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: (i % 3) * 0.08 }}
            style={{ overflow: 'hidden' }}
          >
            <div
              style={{
                height: 200,
                background: 'linear-gradient(135deg, #1c2d45 0%, #2a4a73 100%)',
                position: 'relative',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: 20,
                  left: 24,
                  fontSize: 8,
                  letterSpacing: '0.35em',
                  color: 'rgba(147,197,253,0.85)',
                }}
              >
                {d.region}
              </span>
              <div style={{ position: 'absolute', bottom: 20, left: 24, right: 24 }}>
                <div
                  style={{
                    fontSize: 'clamp(20px,3vw,32px)',
                    color: 'white',
                    lineHeight: 1,
                    marginBottom: 6,
                  }}
                >
                  {d.title}
                </div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.1em' }}>
                  {d.subtitle}
                </div>
              </div>
            </div>
            <div style={{ padding: '28px 32px' }}>
              <div style={{ display: 'flex', gap: 32, marginBottom: 16 }}>
                <div>
                  <div
                    style={{
                      fontSize: 8,
                      letterSpacing: '0.25em',
                      color: 'rgba(12,12,14,0.4)',
                      marginBottom: 4,
                    }}
                  >
                    DURATION
                  </div>
                  <div style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--accent)' }}>
                    {d.duration}
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 8,
                      letterSpacing: '0.25em',
                      color: 'rgba(12,12,14,0.4)',
                      marginBottom: 4,
                    }}
                  >
                    SEASON
                  </div>
                  <div style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--accent)' }}>
                    {d.season}
                  </div>
                </div>
              </div>
              <p
                style={{
                  fontSize: 11,
                  lineHeight: 1.9,
                  color: 'rgba(12,12,14,0.7)',
                  marginBottom: 24,
                  marginTop: 0,
                  textTransform: 'lowercase',
                }}
              >
                {d.description}
              </p>
              <ItineraryCta />
            </div>
          </motion.div>
        ))}
      </div>
    </PageOverlay>
  )
}
