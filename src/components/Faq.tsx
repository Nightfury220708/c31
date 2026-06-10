import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const faqs: { q: string; a: string }[] = [
  {
    q: 'HOW DOES MEMBERSHIP WORK?',
    a: 'MEMBERSHIP IS ANNUAL AND OFFERED ACROSS THREE TIERS — SIGNATURE, COMMODORE, AND THE FOUNDERS\u2019 CIRCLE. EACH TIER UNLOCKS PROGRESSIVELY GREATER FLEET ACCESS, BOOKING PRIORITY, AND CONCIERGE PRIVILEGE.',
  },
  {
    q: 'WHAT VESSELS ARE IN THE FLEET?',
    a: 'OUR FLEET COMPRISES THREE VESSELS — OCEAN ECLIPSE, BLACK SOVEREIGN, AND AZURE HORIZON — EACH MAINTAINED TO A SINGLE UNCOMPROMISING STANDARD.',
  },
  {
    q: 'CAN I CHARTER FOR CORPORATE EVENTS?',
    a: 'YES. WE OFFER FULL-SERVICE CORPORATE CHARTERS, FROM BOARD RETREATS TO CLIENT HOSPITALITY, WITH DEDICATED CREW AND BESPOKE PROVISIONING.',
  },
  {
    q: 'IS YORCH AVAILABLE INTERNATIONALLY?',
    a: 'OUR VESSELS OPERATE ACROSS THE MEDITERRANEAN, THE CARIBBEAN, AND THE PACIFIC, WITH BESPOKE PASSAGES ARRANGED WORLDWIDE.',
  },
  {
    q: 'HOW DO I JOIN THE RACING PROGRAMME?',
    a: 'THE RACING PROGRAMME IS AVAILABLE FROM THE COMMODORE TIER UPWARD, INCLUDING ENTRY, COACHING, AND A FULL CALENDAR OF INSHORE AND OFFSHORE EVENTS.',
  },
  {
    q: 'WHAT DOES THE CONCIERGE SERVICE COVER?',
    a: 'EVERYTHING — FROM PROVISIONING AND BERTHING TO CUSTOMS, TRANSFERS, AND THE MOST PARTICULAR OF PERSONAL REQUESTS, AVAILABLE AROUND THE CLOCK.',
  },
]

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section
      style={{
        maxWidth: 800,
        margin: '0 auto',
        padding: 'clamp(80px,10vw,140px) clamp(24px,6vw,96px)',
      }}
    >
      <div style={{ marginBottom: 48 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <div style={{ width: 40, height: 1, background: 'var(--accent)' }} />
          <span style={{ fontSize: 10, letterSpacing: '0.3em', color: 'var(--accent)' }}>FAQ</span>
        </div>
        <h2
          style={{
            fontSize: 'clamp(36px,5vw,64px)',
            fontWeight: 400,
            lineHeight: 0.95,
            color: '#0c0c0e',
            margin: 0,
          }}
        >
          WHAT YOU NEED TO KNOW.
        </h2>
      </div>

      <div>
        {faqs.map((item, i) => {
          const active = openIndex === i
          return (
            <div key={item.q}>
              <div
                onClick={() => setOpenIndex(active ? null : i)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  padding: '24px 0',
                  borderBottom: '1px solid rgba(12,12,14,0.08)',
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    letterSpacing: '0.12em',
                    color: active ? '#0c0c0e' : 'rgba(12,12,14,0.6)',
                  }}
                >
                  {item.q}
                </span>
                <motion.span
                  animate={{ rotate: active ? 180 : 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ fontSize: 14, color: 'var(--accent)' }}
                >
                  ↓
                </motion.span>
              </div>
              <AnimatePresence initial={false}>
                {active && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div
                      style={{
                        fontSize: 10,
                        lineHeight: 1.9,
                        letterSpacing: '0.15em',
                        color: 'rgba(12,12,14,0.52)',
                        padding: '0 0 24px',
                      }}
                    >
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
