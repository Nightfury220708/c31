import { motion } from 'motion/react'
import PageOverlay from './PageOverlay'

interface BlogProps {
  isOpen: boolean
  onClose: () => void
}

const articles = [
  {
    category: 'DESTINATIONS',
    num: '01',
    date: 'JANUARY 2025',
    title: 'THE AMALFI CORRIDOR',
    excerpt: 'A SLOW PASSAGE ALONG ITALY\u2019S MOST STORIED COASTLINE, FROM CAPRI TO POSITANO.',
  },
  {
    category: 'PHILOSOPHY',
    num: '02',
    date: 'DECEMBER 2024',
    title: 'ON STILL WATER',
    excerpt: 'WHY THE QUIETEST MOMENTS AT SEA ARE OFTEN THE MOST PROFOUND.',
  },
  {
    category: 'VOYAGES',
    num: '03',
    date: 'NOVEMBER 2024',
    title: 'THE AEGEAN REWRITTEN',
    excerpt: 'REDISCOVERING THE GREEK ISLANDS BEYOND THE WELL-WORN ROUTE.',
  },
  {
    category: 'DESIGN',
    num: '04',
    date: 'OCTOBER 2024',
    title: 'HULL DESIGN IN THE AGE OF SILENCE',
    excerpt: 'HOW NAVAL ARCHITECTURE IS EVOLVING TOWARD STILLNESS AND EFFICIENCY.',
  },
]

export default function Blog({ isOpen, onClose }: BlogProps) {
  return (
    <PageOverlay isOpen={isOpen} onClose={onClose} breadcrumb="JOURNAL">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          height: 480,
        }}
      >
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
          <div
            style={{
              display: 'inline-block',
              alignSelf: 'flex-start',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: 100,
              padding: '4px 14px',
              fontSize: 8,
              letterSpacing: '0.3em',
              marginBottom: 24,
            }}
          >
            FEATURED
          </div>
          <div style={{ fontSize: 9, letterSpacing: '0.3em', color: 'rgba(255,255,255,0.6)' }}>
            FEBRUARY 2025
          </div>
          <div style={{ width: 40, height: 1, background: 'rgba(147,197,253,0.6)', margin: '20px 0' }} />
          <h2
            style={{
              fontSize: 'clamp(32px,3.5vw,52px)',
              fontWeight: 400,
              lineHeight: 1,
              margin: 0,
              marginBottom: 20,
            }}
          >
            THE LANGUAGE OF THE TIDE
          </h2>
          <p
            style={{
              fontSize: 11,
              lineHeight: 1.9,
              letterSpacing: '0.14em',
              color: 'rgba(255,255,255,0.65)',
              margin: 0,
            }}
          >
            AN ESSAY ON THE RHYTHMS THAT GOVERN EVERY VOYAGE, AND WHY THE FINEST SAILORS LEARN TO
            LISTEN BEFORE THEY LEAD.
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
              fontSize: 'clamp(18px,2vw,26px)',
              lineHeight: 1.5,
              color: 'rgba(12,12,14,0.75)',
              margin: 0,
              marginBottom: 32,
            }}
          >
            “THE SEA DOES NOT REWARD HASTE. IT REWARDS THOSE WHO UNDERSTAND ITS GRAMMAR.”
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

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 24,
          padding: 'clamp(40px,5vw,64px)',
        }}
      >
        {articles.map((article, i) => (
          <motion.div
            key={article.title}
            className="card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            style={{ overflow: 'hidden' }}
          >
            <div
              style={{
                height: 180,
                background: 'linear-gradient(135deg, #1c2d45 0%, #2a4a73 100%)',
                position: 'relative',
                padding: 20,
              }}
            >
              <div
                style={{
                  fontSize: 8,
                  letterSpacing: '0.3em',
                  color: 'rgba(147,197,253,0.85)',
                }}
              >
                {article.category}
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: 16,
                  right: 20,
                  fontSize: 40,
                  color: 'rgba(255,255,255,0.1)',
                  lineHeight: 1,
                }}
              >
                {article.num}
              </div>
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
                {article.date}
              </div>
              <div
                style={{
                  fontSize: 16,
                  letterSpacing: '0.04em',
                  color: '#0c0c0e',
                  marginBottom: 12,
                  lineHeight: 1.2,
                }}
              >
                {article.title}
              </div>
              <div
                style={{
                  fontSize: 10,
                  lineHeight: 1.8,
                  letterSpacing: '0.12em',
                  color: 'rgba(12,12,14,0.5)',
                  marginBottom: 16,
                }}
              >
                {article.excerpt}
              </div>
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
          </motion.div>
        ))}
      </div>
    </PageOverlay>
  )
}
