import PageOverlay from './PageOverlay'

interface AboutPageProps {
  isOpen: boolean
  onClose: () => void
}

const stats = [
  { value: '50+', label: 'YEARS' },
  { value: '3', label: 'VESSELS' },
  { value: '12', label: 'COUNTRIES' },
  { value: '1,400+', label: 'MEMBERS' },
]

const values = [
  { title: 'DISCRETION', description: 'PRIVACY IS THE FIRST LUXURY. EVERY DETAIL STAYS BETWEEN US.' },
  { title: 'PRECISION', description: 'NOTHING IS LEFT TO CHANCE — FROM ROUTING TO SERVICE.' },
  { title: 'HERITAGE', description: 'FIFTY YEARS OF MARITIME CRAFT AND QUIET CONFIDENCE.' },
  { title: 'ADVENTURE', description: 'THE HORIZON IS AN INVITATION, NEVER A LIMIT.' },
]

const timeline = [
  { year: '1975', event: 'FOUNDED IN MONACO BY ÉDOUARD MARCHETTI WITH A SINGLE VESSEL AND A SINGULAR VISION.' },
  { year: '1981', event: 'EXPANDED TO A THREE-VESSEL FLEET SERVING THE MEDITERRANEAN EXCLUSIVELY.' },
  { year: '1994', event: 'TRANSATLANTIC OPERATIONS LAUNCHED; INAUGURAL CARIBBEAN SEASON ESTABLISHED.' },
  { year: '2003', event: 'PACIFIC PROGRAMME INTRODUCED; POLYNESIA AND NEW ZEALAND ROUTES ESTABLISHED.' },
  { year: '2012', event: 'ACADEMY PROGRAMME LAUNCHED, FORMALISING OUR SAILING EDUCATION OFFERING.' },
  { year: '2025', event: 'CELEBRATING FIFTY YEARS, YORCH CONTINUES TO DEFINE PRIVATE MARITIME EXCELLENCE.' },
]

export default function AboutPage({ isOpen, onClose }: AboutPageProps) {
  return (
    <PageOverlay isOpen={isOpen} onClose={onClose} breadcrumb="ABOUT">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.6fr 1fr',
          gap: 80,
          padding: 'clamp(48px,6vw,80px)',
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
            marginBottom: 24,
          }}
        >
          FIFTY YEARS AT SEA.
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          {stats.map((s) => (
            <div key={s.label}>
              <div style={{ fontSize: 'clamp(36px,4vw,56px)', color: 'var(--accent)', lineHeight: 1 }}>
                {s.value}
              </div>
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: '0.25em',
                  color: 'rgba(12,12,14,0.45)',
                  marginTop: 8,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 24,
          padding: 'clamp(32px,4vw,48px)',
          borderTop: '1px solid rgba(12,12,14,0.07)',
        }}
      >
        {values.map((v) => (
          <div key={v.title} style={{ borderTop: '2px solid var(--accent)', paddingTop: 20 }}>
            <div
              style={{
                fontSize: 13,
                letterSpacing: '0.15em',
                color: '#0c0c0e',
                marginBottom: 12,
              }}
            >
              {v.title}
            </div>
            <div
              style={{
                fontSize: 10,
                lineHeight: 1.8,
                letterSpacing: '0.12em',
                color: 'rgba(12,12,14,0.6)',
              }}
            >
              {v.description}
            </div>
          </div>
        ))}
      </div>

      <div style={{ maxWidth: 720, padding: 'clamp(32px,4vw,48px)' }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: '0.3em',
            color: 'var(--accent)',
            marginBottom: 24,
          }}
        >
          OUR HISTORY
        </div>
        {timeline.map((row) => (
          <div
            key={row.year}
            style={{
              display: 'grid',
              gridTemplateColumns: '100px 1fr',
              gap: 24,
              borderBottom: '1px solid rgba(12,12,14,0.08)',
              padding: '20px 0',
            }}
          >
            <div style={{ fontSize: 13, letterSpacing: '0.1em', color: 'var(--accent)' }}>
              {row.year}
            </div>
            <div
              style={{
                fontSize: 11,
                lineHeight: 1.8,
                letterSpacing: '0.12em',
                color: 'rgba(12,12,14,0.7)',
              }}
            >
              {row.event}
            </div>
          </div>
        ))}
      </div>
    </PageOverlay>
  )
}
