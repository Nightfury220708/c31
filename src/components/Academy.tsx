import { motion } from 'motion/react'

interface Module {
  number: string
  title: string
  description: string
  pct: number
}

const modules: Module[] = [
  {
    number: '01',
    title: 'OCEAN NAVIGATION',
    description: 'CELESTIAL AND ELECTRONIC NAVIGATION ACROSS OPEN WATER AND COASTAL APPROACHES.',
    pct: 75,
  },
  {
    number: '02',
    title: 'METEOROLOGY',
    description: 'READING WEATHER SYSTEMS, FORECASTING, AND ROUTING FOR SAFE PASSAGE.',
    pct: 60,
  },
  {
    number: '03',
    title: 'SEAMANSHIP',
    description: 'CORE HANDLING, BERTHING, AND THE CRAFT OF MOVING A VESSEL WITH PRECISION.',
    pct: 85,
  },
  {
    number: '04',
    title: 'RACE TACTICS',
    description: 'STRATEGY, START-LINE CRAFT, AND COMPETITIVE DECISION-MAKING UNDER PRESSURE.',
    pct: 50,
  },
  {
    number: '05',
    title: 'ENGINEERING SYSTEMS',
    description: 'PROPULSION, ELECTRICAL, AND ONBOARD SYSTEMS FROM FIRST PRINCIPLES.',
    pct: 40,
  },
  {
    number: '06',
    title: 'LEADERSHIP AT SEA',
    description: 'COMMAND, CREW MANAGEMENT, AND DECISION-MAKING IN DEMANDING CONDITIONS.',
    pct: 70,
  },
]

export default function Academy() {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh' }}>
      <video
        src="/videos/academy-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 1,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: 'clamp(80px,10vw,140px) clamp(24px,6vw,96px)',
        }}
      >
        <div style={{ marginBottom: 60 }}>
          <div
            style={{
              fontSize: 10,
              letterSpacing: '0.3em',
              color: 'rgba(147,197,253,0.85)',
              marginBottom: 16,
            }}
          >
            YORCH ACADEMY
          </div>
          <h2
            style={{
              fontSize: 'clamp(40px,6vw,80px)',
              fontWeight: 400,
              lineHeight: 0.9,
              color: 'white',
              maxWidth: 600,
              margin: 0,
            }}
          >
            MASTER THE
            <br />
            SEA.
            <br />
            <em>
              MASTER
              <br />
              YOURSELF.
            </em>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3,1fr)',
            gap: 16,
            marginTop: 48,
          }}
        >
          {modules.map((m, i) => (
            <div
              key={m.number}
              className="glass-mid"
              style={{ padding: '28px 28px 24px', borderRadius: 4 }}
            >
              <div
                style={{
                  fontSize: 64,
                  color: 'rgba(255,255,255,0.08)',
                  lineHeight: 1,
                  marginBottom: -8,
                }}
              >
                {m.number}
              </div>
              <div
                style={{
                  fontSize: 8,
                  letterSpacing: '0.35em',
                  color: 'rgba(147,197,253,0.6)',
                  marginBottom: 10,
                }}
              >
                MODULE
              </div>
              <div
                style={{
                  fontSize: 13,
                  letterSpacing: '0.12em',
                  color: 'white',
                  marginBottom: 8,
                }}
              >
                {m.title}
              </div>
              <div style={{ fontSize: 9, lineHeight: 1.8, color: 'rgba(255,255,255,0.5)' }}>
                {m.description}
              </div>
              <div style={{ marginTop: 16 }}>
                <div
                  style={{
                    height: 2,
                    background: 'rgba(255,255,255,0.08)',
                    borderRadius: 1,
                    overflow: 'hidden',
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${m.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1], delay: i * 0.1 }}
                    style={{ height: '100%', background: 'var(--accent)', borderRadius: 1 }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
