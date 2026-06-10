import { type CSSProperties } from 'react'
import PageOverlay from './PageOverlay'

interface MembershipPageProps {
  isOpen: boolean
  onClose: () => void
}

const perks = [
  { title: 'PRIVATE BERTHS', description: 'Reserved moorings in the finest harbours across our cruising grounds.' },
  { title: 'CAPTAIN ON CALL', description: 'A dedicated captain and crew available at your discretion.' },
  { title: 'RACE ENTRIES', description: 'Priority entry across the full inshore and offshore racing calendar.' },
  { title: 'PROVISIONING', description: 'Bespoke provisioning and concierge for every voyage and event.' },
]

function FeatureList({ features, light }: { features: string[]; light?: boolean }) {
  return (
    <ul style={{ listStyle: 'none', margin: '28px 0', padding: 0 }}>
      {features.map((f) => (
        <li
          key={f}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 10,
            letterSpacing: '0.15em',
            color: light ? 'rgba(255,255,255,0.75)' : 'rgba(12,12,14,0.6)',
            padding: '8px 0',
            borderBottom: light ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(12,12,14,0.06)',
          }}
        >
          <span style={{ color: light ? 'rgba(147,197,253,0.85)' : 'var(--accent)' }}>—</span>
          {f}
        </li>
      ))}
    </ul>
  )
}

export default function MembershipPage({ isOpen, onClose }: MembershipPageProps) {
  const buttonBase: CSSProperties = {
    width: '100%',
    padding: 14,
    fontSize: 10,
    letterSpacing: '0.25em',
    borderRadius: 2,
    cursor: 'pointer',
    fontFamily: 'var(--font-serif)',
    textTransform: 'uppercase',
  }

  return (
    <PageOverlay isOpen={isOpen} onClose={onClose} breadcrumb="MEMBERSHIP">
      <div
        style={{
          padding: 'clamp(48px,6vw,80px)',
          paddingBottom: 'clamp(32px,4vw,48px)',
        }}
      >
        <h2
          style={{
            fontSize: 'clamp(36px,5vw,72px)',
            fontWeight: 400,
            lineHeight: 0.95,
            color: '#0c0c0e',
            margin: '0 0 24px',
            maxWidth: 760,
          }}
        >
          A CIRCLE, NOT A CROWD.
        </h2>
        <p
          style={{
            fontSize: 11,
            lineHeight: 1.9,
            letterSpacing: '0.14em',
            color: 'rgba(12,12,14,0.6)',
            maxWidth: 560,
            margin: '0 0 28px',
          }}
        >
          MEMBERSHIP IS DELIBERATELY LIMITED. EACH TIER OPENS THE FLEET, THE ACADEMY, AND THE
          CONCIERGE TO A DEGREE THAT MATCHES YOUR LIFE AT SEA.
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
          APPLY NOW
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))',
          gap: 24,
          padding: 'clamp(32px,4vw,48px)',
        }}
      >
        {/* SIGNATURE */}
        <div className="card" style={{ padding: 40 }}>
          <div style={{ fontSize: 8, letterSpacing: '0.3em', color: 'rgba(12,12,14,0.4)' }}>
            SIGNATURE
          </div>
          <div style={{ fontSize: 32, color: '#0c0c0e', margin: '20px 0 0' }}>$24,000</div>
          <div style={{ fontSize: 9, color: 'rgba(12,12,14,0.4)', marginTop: 4 }}>/ YEAR</div>
          <FeatureList
            features={[
              'DEDICATED BERTH ACCESS',
              'RACE ENTRY DISCOUNTS',
              'CONCIERGE HOTLINE',
              '2 GUEST PASSES / YEAR',
            ]}
          />
          <button style={{ ...buttonBase, background: 'var(--accent)', color: 'white', border: 'none' }}>
            APPLY
          </button>
        </div>

        {/* COMMODORE */}
        <div
          style={{
            background: '#1c3557',
            color: 'white',
            padding: 40,
            borderRadius: 3,
            boxShadow: '0 8px 48px rgba(28,53,87,0.3)',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              background: 'rgba(147,197,253,0.2)',
              color: 'rgba(147,197,253,0.95)',
              fontSize: 8,
              letterSpacing: '0.3em',
              padding: '4px 12px',
              borderRadius: 2,
              marginBottom: 16,
            }}
          >
            MOST POPULAR
          </span>
          <div style={{ fontSize: 8, letterSpacing: '0.3em', color: 'rgba(255,255,255,0.6)' }}>
            COMMODORE
          </div>
          <div style={{ fontSize: 32, color: 'white', margin: '20px 0 0' }}>$58,000</div>
          <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>/ YEAR</div>
          <FeatureList
            features={[
              'FULL FLEET ACCESS',
              'PRIORITY CHARTER BOOKING',
              'RACING PROGRAMME ENTRY',
              '8 GUEST PASSES / YEAR',
            ]}
            light
          />
          <button
            style={{
              ...buttonBase,
              background: 'transparent',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.4)',
            }}
          >
            APPLY
          </button>
        </div>

        {/* FOUNDERS' CIRCLE */}
        <div className="card" style={{ padding: 40 }}>
          <div style={{ fontSize: 8, letterSpacing: '0.3em', color: 'rgba(12,12,14,0.4)' }}>
            FOUNDERS' CIRCLE
          </div>
          <div style={{ fontSize: 20, color: '#0c0c0e', margin: '24px 0 0', letterSpacing: '0.1em' }}>
            BY INVITATION ONLY
          </div>
          <FeatureList
            features={[
              'UNLIMITED FLEET ACCESS',
              'PRIVATE CREW ON CALL',
              'GLOBAL BERTH PRIORITY',
              'UNLIMITED GUEST PASSES',
            ]}
          />
          <button
            style={{
              ...buttonBase,
              background: 'transparent',
              color: 'var(--accent)',
              border: '1px solid var(--accent)',
            }}
          >
            ENQUIRE
          </button>
        </div>
      </div>

      {/* PERKS STRIP */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 24,
          padding: 'clamp(32px,4vw,48px)',
          borderTop: '1px solid rgba(12,12,14,0.07)',
        }}
      >
        {perks.map((p, i) => (
          <div key={p.title}>
            <div style={{ fontSize: 32, color: 'rgba(28,53,87,0.18)', marginBottom: 12 }}>
              0{i + 1}
            </div>
            <div
              style={{
                fontSize: 12,
                letterSpacing: '0.12em',
                color: '#0c0c0e',
                marginBottom: 10,
              }}
            >
              {p.title}
            </div>
            <p
              style={{
                fontSize: 10,
                lineHeight: 1.8,
                letterSpacing: '0.1em',
                color: 'rgba(12,12,14,0.55)',
                margin: 0,
              }}
            >
              {p.description}
            </p>
          </div>
        ))}
      </div>
    </PageOverlay>
  )
}
