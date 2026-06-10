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
  { title: 'DISCRETION', description: 'Privacy is the first luxury. Every enquiry is held in confidence.' },
  { title: 'PRECISION', description: 'Nothing left to chance — every passage planned to the minute.' },
  { title: 'HERITAGE', description: 'Fifty years of craft, carried forward with quiet authority.' },
  { title: 'ADVENTURE', description: 'The horizon is an invitation, and we answer it well.' },
]

const timeline = [
  { year: '1975', event: 'Founded in Monaco by Édouard Marchetti with a single vessel and a singular vision.' },
  { year: '1981', event: 'Expanded to a three-vessel fleet serving the Mediterranean exclusively.' },
  { year: '1994', event: 'Transatlantic operations launched; inaugural Caribbean season.' },
  { year: '2003', event: 'Pacific programme introduced; Polynesia and New Zealand routes established.' },
  { year: '2012', event: 'Academy programme launched, formalising our sailing education offering.' },
  { year: '2025', event: 'Celebrating fifty years, YORCH continues to define private maritime excellence.' },
]

export default function AboutPage({ isOpen, onClose }: AboutPageProps) {
  return (
    <PageOverlay isOpen={isOpen} onClose={onClose} breadcrumb="ABOUT">
      {/* SECTION 1 — INTRO */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.6fr 1fr',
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
            marginBottom: 24,
          }}
        >
          FIFTY YEARS AT SEA.
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
          {stats.map((s) => (
            <div key={s.label}>
              <div style={{ fontSize: 'clamp(36px,4vw,56px)', color: 'var(--accent)', lineHeight: 1 }}>
                {s.value}
              </div>
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: '0.25em',
                  color: 'rgba(12,12,14,0.4)',
                  marginTop: 8,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2 — VALUES */}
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
                letterSpacing: '0.12em',
                color: '#0c0c0e',
                marginBottom: 12,
              }}
            >
              {v.title}
            </div>
            <p
              style={{
                fontSize: 10,
                lineHeight: 1.8,
                letterSpacing: '0.1em',
                color: 'rgba(12,12,14,0.6)',
                margin: 0,
              }}
            >
              {v.description}
            </p>
          </div>
        ))}
      </div>

      {/* SECTION 3 — TIMELINE */}
      <div style={{ maxWidth: 720, padding: 'clamp(32px,4vw,48px)' }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: '0.3em',
            color: 'var(--accent)',
            marginBottom: 32,
          }}
        >
          OUR HISTORY
        </div>
        {timeline.map((m) => (
          <div
            key={m.year}
            style={{
              display: 'grid',
              gridTemplateColumns: '100px 1fr',
              gap: 24,
              borderBottom: '1px solid rgba(12,12,14,0.08)',
              padding: '20px 0',
            }}
          >
            <div style={{ fontSize: 13, letterSpacing: '0.1em', color: 'var(--accent)' }}>
              {m.year}
            </div>
            <div style={{ fontSize: 11, lineHeight: 1.8, color: 'rgba(12,12,14,0.7)' }}>
              {m.event}
            </div>
          </div>
        ))}
      </div>
    </PageOverlay>
  )
}
