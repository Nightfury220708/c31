import { useState } from 'react'
import { motion } from 'motion/react'
import PageOverlay from './PageOverlay'

interface JourneysPageProps {
  isOpen: boolean
  onClose: () => void
}

const destinations = [
  {
    region: 'MEDITERRANEAN',
    title: 'ITALIAN RIVIERA',
    subtitle: 'MONACO · PORTOFINO · CINQUE TERRE',
    description:
      'monaco to portofino via the ligurian coastline, anchoring in hidden coves and timeless harbour towns.',
    duration: '10 DAYS',
    season: 'SUMMER',
  },
  {
    region: 'CARIBBEAN',
    title: 'LESSER ANTILLES',
    subtitle: 'ANTIGUA · ST BARTHS · GRENADINES',
    description:
      'from antigua through the grenadines, trade-wind sailing between turquoise anchorages and white-sand cays.',
    duration: '14 DAYS',
    season: 'WINTER',
  },
  {
    region: 'PACIFIC',
    title: 'FRENCH POLYNESIA',
    subtitle: 'TAHITI · MOOREA · BORA BORA',
    description:
      'tahiti, moorea, bora bora and beyond — lagoons, reefs, and the vast open blue of the south pacific.',
    duration: '21 DAYS',
    season: 'YEAR-ROUND',
  },
  {
    region: 'ATLANTIC',
    title: 'ARC TRANSATLANTIC',
    subtitle: 'LAS PALMAS · BARBADOS',
    description:
      'the grand ocean passage from las palmas to barbados — three weeks of true blue-water sailing.',
    duration: '18 DAYS',
    season: 'NOVEMBER',
  },
  {
    region: 'ADRIATIC',
    title: 'DALMATIAN ISLANDS',
    subtitle: 'HVAR · KORČULA · KOTOR',
    description:
      "croatia's hidden islands and montenegro's bay of kotor, layered with history and crystalline water.",
    duration: '7 DAYS',
    season: 'SPRING',
  },
  {
    region: 'SCANDINAVIA',
    title: 'NORWEGIAN FJORDS',
    subtitle: 'GEIRANGER · NÆRØYFJORD',
    description:
      'geirangerfjord, nærøyfjord, and the arctic circle — towering walls of rock and silent, mirrored water.',
    duration: '12 DAYS',
    season: 'SUMMER',
  },
]

function DestinationCard({ d, index }: { d: (typeof destinations)[number]; index: number }) {
  const [hover, setHover] = useState(false)
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.06 }}
      style={{ overflow: 'hidden' }}
    >
      <div
        style={{
          height: 200,
          background: 'linear-gradient(135deg, #1c2d45 0%, #2a4a73 100%)',
          position: 'relative',
        }}
      >
        <div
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
        </div>
        <div style={{ position: 'absolute', bottom: 24, left: 24, right: 24 }}>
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
          <div style={{ fontSize: 10, letterSpacing: '0.15em', color: 'rgba(255,255,255,0.6)' }}>
            {d.subtitle}
          </div>
        </div>
      </div>
      <div style={{ padding: '28px 32px' }}>
        <div style={{ display: 'flex', gap: 32, marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 8, letterSpacing: '0.25em', color: 'rgba(12,12,14,0.4)' }}>
              DURATION
            </div>
            <div style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--accent)' }}>
              {d.duration}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 8, letterSpacing: '0.25em', color: 'rgba(12,12,14,0.4)' }}>
              SEASON
            </div>
            <div style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--accent)' }}>
              {d.season}
            </div>
          </div>
        </div>
        <div
          style={{
            fontSize: 11,
            lineHeight: 1.9,
            color: 'rgba(12,12,14,0.7)',
            marginBottom: 24,
            textTransform: 'lowercase',
          }}
        >
          {d.description}
        </div>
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
            display: 'inline-flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          REQUEST ITINERARY
          <motion.span
            animate={{ width: hover ? '100%' : '0%' }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            style={{ height: 1, background: 'var(--accent)', display: 'block' }}
          />
        </button>
      </div>
    </motion.div>
  )
}

export default function JourneysPage({ isOpen, onClose }: JourneysPageProps) {
  return (
    <PageOverlay isOpen={isOpen} onClose={onClose} breadcrumb="JOURNEYS">
      <div
        style={{
          padding: 'clamp(48px,6vw,80px)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 80,
          alignItems: 'center',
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
        <div>
          <p
            style={{
              fontSize: 11,
              lineHeight: 1.9,
              letterSpacing: '0.14em',
              color: 'rgba(12,12,14,0.6)',
              marginTop: 0,
              marginBottom: 28,
            }}
          >
            EVERY VOYAGE IS COMPOSED AROUND YOU — FROM THE PORTS YOU FAVOUR TO THE PACE YOU PREFER.
            OUR ROUTING TEAM CRAFTS EACH ITINERARY AS A SINGULAR WORK.
          </p>
          <button
            style={{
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
          <DestinationCard key={d.title} d={d} index={i} />
        ))}
      </div>
    </PageOverlay>
  )
}
