import { motion } from 'motion/react'

const modules = [
  { num: '01', title: 'OCEAN NAVIGATION', description: 'CELESTIAL AND ELECTRONIC NAVIGATION FOR BLUE-WATER PASSAGES.', pct: 75 },
  { num: '02', title: 'METEOROLOGY', description: 'READING THE SKY, THE SEA, AND THE SYSTEMS THAT MOVE THEM.', pct: 60 },
  { num: '03', title: 'SEAMANSHIP', description: 'THE FUNDAMENTALS OF HANDLING, ANCHORING, AND CREW CRAFT.', pct: 85 },
  { num: '04', title: 'RACE TACTICS', description: 'STRATEGY AND BOAT-SPEED FOR THE COMPETITIVE SAILOR.', pct: 50 },
  { num: '05', title: 'ENGINEERING SYSTEMS', description: 'PROPULSION, POWER, AND THE SYSTEMS THAT KEEP YOU MOVING.', pct: 40 },
  { num: '06', title: 'LEADERSHIP AT SEA', description: 'COMMAND, COMPOSURE, AND DECISION-MAKING UNDER PRESSURE.', pct: 70 },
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
              key={m.num}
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
                {m.num}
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
              <div
                style={{
                  fontSize: 9,
                  lineHeight: 1.8,
                  color: 'rgba(255,255,255,0.5)',
                }}
              >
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
                    transition={{ duration: 1.2, delay: i * 0.1, ease: [0.19, 1, 0.22, 1] }}
                    style={{ height: '100%', background: 'var(--accent)' }}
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
