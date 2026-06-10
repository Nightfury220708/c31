import { motion } from 'motion/react'
import PageOverlay from './PageOverlay'

interface BlogProps {
  isOpen: boolean
  onClose: () => void
}

interface Article {
  title: string
  category: string
  date: string
  excerpt: string
  gradient: string
}

const articles: Article[] = [
  {
    title: 'THE AMALFI CORRIDOR',
    category: 'DESTINATIONS',
    date: 'JANUARY 2025',
    excerpt: 'A slow passage along the Tyrrhenian coast, where cliffs fold into the sea.',
    gradient: 'linear-gradient(135deg, #1c2d45 0%, #2a4a73 100%)',
  },
  {
    title: 'ON STILL WATER',
    category: 'PHILOSOPHY',
    date: 'DECEMBER 2024',
    excerpt: 'On the discipline of silence, and why the finest vessels are the quietest.',
    gradient: 'linear-gradient(135deg, #16243a 0%, #244469 100%)',
  },
  {
    title: 'THE AEGEAN REWRITTEN',
    category: 'JOURNEYS',
    date: 'NOVEMBER 2024',
    excerpt: 'Reimagining the classic Greek island circuit for the discerning member.',
    gradient: 'linear-gradient(135deg, #1c2d45 0%, #315589 100%)',
  },
  {
    title: 'HULL DESIGN IN THE AGE OF SILENCE',
    category: 'ENGINEERING',
    date: 'OCTOBER 2024',
    excerpt: 'How naval architecture is being reshaped by the pursuit of stillness.',
    gradient: 'linear-gradient(135deg, #131f31 0%, #28486f 100%)',
  },
]

export default function Blog({ isOpen, onClose }: BlogProps) {
  return (
    <PageOverlay isOpen={isOpen} onClose={onClose} breadcrumb="JOURNAL">
      {/* FEATURED ARTICLE */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', height: 480 }}>
        <div
          style={{
            background: 'linear-gradient(135deg, #1c2d45, #2a4a73)',
            padding: 'clamp(48px,6vw,80px)',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontSize: 8,
              letterSpacing: '0.35em',
              color: 'rgba(147,197,253,0.85)',
              marginBottom: 24,
            }}
          >
            FEATURED · FEBRUARY 2025
          </span>
          <div style={{ width: 40, height: 1, background: 'rgba(255,255,255,0.3)', marginBottom: 24 }} />
          <h2
            style={{
              fontSize: 'clamp(32px,4vw,56px)',
              fontWeight: 400,
              lineHeight: 1,
              margin: '0 0 24px',
            }}
          >
            THE LONG WAY SOUTH
          </h2>
          <p
            style={{
              fontSize: 11,
              lineHeight: 1.9,
              letterSpacing: '0.12em',
              color: 'rgba(255,255,255,0.6)',
              margin: 0,
            }}
          >
            A MEDITATION ON THE TRANSATLANTIC PASSAGE — THE RITUAL OF DEPARTURE, THE DISCIPLINE OF
            THE OPEN OCEAN, AND THE QUIET ARRIVAL.
          </p>
        </div>
        <div
          style={{
            background: 'white',
            padding: 'clamp(48px,6vw,80px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <p
            style={{
              fontStyle: 'italic',
              fontSize: 'clamp(16px,1.6vw,22px)',
              lineHeight: 1.6,
              color: 'rgba(12,12,14,0.7)',
              margin: '0 0 32px',
            }}
          >
            “THERE IS A MOMENT, THREE DAYS OUT, WHEN THE HORIZON STOPS BEING A DESTINATION AND
            BECOMES A COMPANION.”
          </p>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{
              fontSize: 10,
              letterSpacing: '0.25em',
              color: 'var(--accent)',
              textDecoration: 'none',
            }}
          >
            CONTINUE READING →
          </a>
        </div>
      </div>

      {/* ARTICLE GRID */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 24,
          padding: 'clamp(40px,5vw,64px)',
        }}
      >
        {articles.map((a, i) => (
          <motion.article
            key={a.title}
            className="card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: i * 0.08 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ height: 180, background: a.gradient, position: 'relative' }}>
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
                {a.category}
              </span>
              <span
                style={{
                  position: 'absolute',
                  bottom: 20,
                  right: 24,
                  fontSize: 32,
                  color: 'rgba(255,255,255,0.15)',
                }}
              >
                0{i + 1}
              </span>
            </div>
            <div style={{ background: 'white', padding: 24 }}>
              <div
                style={{
                  fontSize: 8,
                  letterSpacing: '0.25em',
                  color: 'rgba(12,12,14,0.4)',
                  marginBottom: 10,
                }}
              >
                {a.date}
              </div>
              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 400,
                  letterSpacing: '0.04em',
                  color: '#0c0c0e',
                  margin: '0 0 12px',
                }}
              >
                {a.title}
              </h3>
              <p
                style={{
                  fontSize: 10,
                  lineHeight: 1.8,
                  letterSpacing: '0.1em',
                  color: 'rgba(12,12,14,0.52)',
                  margin: '0 0 16px',
                }}
              >
                {a.excerpt}
              </p>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                style={{
                  fontSize: 9,
                  letterSpacing: '0.2em',
                  color: 'var(--accent)',
                  textDecoration: 'none',
                }}
              >
                READ MORE →
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </PageOverlay>
  )
}
