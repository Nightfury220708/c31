import { type CSSProperties } from 'react'
import PageOverlay from './PageOverlay'

interface MembershipPageProps {
  isOpen: boolean
  onClose: () => void
}

const perks = [
  { mark: '·', label: 'PRIVATE BERTHS', description: 'GUARANTEED MOORING AT PARTNER MARINAS WORLDWIDE.' },
  { mark: '·', label: 'CAPTAIN ON CALL', description: 'SEASONED CREW READY AT SHORT NOTICE.' },
  { mark: '·', label: 'RACE ENTRIES', description: 'PRIORITY PLACES ACROSS OUR REGATTA CALENDAR.' },
  { mark: '·', label: 'PROVISIONING', description: 'BESPOKE CATERING AND SUPPLY, FULLY HANDLED.' },
]

const buttonBase: CSSProperties = {
  width: '100%',
  padding: 14,
  fontSize: 10,
  letterSpacing: '0.22em',
  borderRadius: 2,
  cursor: 'pointer',
  fontFamily: 'var(--font-serif)',
  textTransform: 'uppercase',
  marginTop: 24,
}

export default function MembershipPage({ isOpen, onClose }: MembershipPageProps) {
  return (
    <PageOverlay isOpen={isOpen} onClose={onClose} breadcrumb="MEMBERSHIP">
      <div
        style={{
          padding: 'clamp(48px,6vw,80px)',
          paddingBottom: 'clamp(32px,4vw,48px)',
          maxWidth: 720,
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
          BECOME A MEMBER.
        </h2>
        <p
          style={{
            fontSize: 11,
            lineHeight: 1.9,
            letterSpacing: '0.14em',
            color: 'rgba(12,12,14,0.6)',
            marginBottom: 28,
          }}
        >
          MEMBERSHIP IS THE KEY TO THE ENTIRE YORCH WORLD — THE FLEET, THE RACING PROGRAMME, THE
          ACADEMY, AND A CIRCLE OF LIKE-MINDED MEMBERS.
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
          <div style={{ fontSize: 32, color: '#0c0c0e', margin: '20px 0' }}>$24,000 / YEAR</div>
          {['DEDICATED BERTH ACCESS', 'RACE ENTRY DISCOUNTS', 'CONCIERGE HOTLINE', '2 GUEST PASSES / YEAR'].map(
            (f) => (
              <div
                key={f}
                style={{
                  fontSize: 9,
                  letterSpacing: '0.18em',
                  color: 'rgba(12,12,14,0.6)',
                  padding: '8px 0',
                  borderBottom: '1px solid rgba(12,12,14,0.06)',
                }}
              >
                {f}
              </div>
            ),
          )}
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
          <div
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
          </div>
          <div style={{ fontSize: 8, letterSpacing: '0.3em', color: 'rgba(255,255,255,0.6)' }}>
            COMMODORE
          </div>
          <div style={{ fontSize: 32, color: 'white', margin: '20px 0' }}>$58,000 / YEAR</div>
          {['PRIORITY VESSEL BOOKING', 'FULL RACING PROGRAMME', 'PRIVATE CONCIERGE', '8 GUEST PASSES / YEAR'].map(
            (f) => (
              <div
                key={f}
                style={{
                  fontSize: 9,
                  letterSpacing: '0.18em',
                  color: 'rgba(255,255,255,0.75)',
                  padding: '8px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                {f}
              </div>
            ),
          )}
          <button
            style={{
              ...buttonBase,
              background: 'transparent',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.5)',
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
          <div style={{ fontSize: 24, color: 'var(--accent)', margin: '20px 0' }}>
            BY INVITATION ONLY
          </div>
          {['UNLIMITED FLEET ACCESS', 'BESPOKE GLOBAL VOYAGES', 'BOARD-LEVEL EVENTS', 'UNLIMITED GUEST PASSES'].map(
            (f) => (
              <div
                key={f}
                style={{
                  fontSize: 9,
                  letterSpacing: '0.18em',
                  color: 'rgba(12,12,14,0.6)',
                  padding: '8px 0',
                  borderBottom: '1px solid rgba(12,12,14,0.06)',
                }}
              >
                {f}
              </div>
            ),
          )}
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

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 24,
          padding: 'clamp(32px,4vw,48px)',
          borderTop: '1px solid rgba(12,12,14,0.07)',
        }}
      >
        {perks.map((perk) => (
          <div key={perk.label}>
            <div style={{ fontSize: 40, color: 'var(--accent)', lineHeight: 1, marginBottom: 12 }}>
              {perk.mark}
            </div>
            <div
              style={{
                fontSize: 11,
                letterSpacing: '0.15em',
                color: '#0c0c0e',
                marginBottom: 8,
              }}
            >
              {perk.label}
            </div>
            <div
              style={{
                fontSize: 10,
                lineHeight: 1.8,
                letterSpacing: '0.12em',
                color: 'rgba(12,12,14,0.55)',
              }}
            >
              {perk.description}
            </div>
          </div>
        ))}
      </div>
    </PageOverlay>
  )
}
