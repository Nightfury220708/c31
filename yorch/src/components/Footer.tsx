import AnchorLogo from './AnchorLogo'

const navLinks = ['JOURNEYS', 'FLEET', 'MEMBERSHIP', 'ACADEMY', 'BLOG']
const serviceLinks = [
  'PRIVATE CHARTER',
  'CORPORATE EVENTS',
  'RACE PROGRAMME',
  'CONCIERGE',
  'PRESS & MEDIA',
]

const linkStyle = {
  fontSize: 9,
  letterSpacing: '0.2em',
  color: 'rgba(255,255,255,0.4)',
  textDecoration: 'none',
  transition: 'color 0.3s ease',
  cursor: 'pointer',
} as const

function FooterLink({ children }: { children: string }) {
  return (
    <a
      href="#"
      onClick={(e) => e.preventDefault()}
      onMouseEnter={(e) => {
        ;(e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.85)'
      }}
      onMouseLeave={(e) => {
        ;(e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.4)'
      }}
      style={linkStyle}
    >
      {children}
    </a>
  )
}

export default function Footer() {
  return (
    <footer style={{ position: 'relative', overflow: 'hidden', minHeight: 480 }}>
      <video
        src="/videos/hull-cutting.mp4"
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
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to bottom, rgba(5,10,20,0.75) 0%, rgba(5,10,20,0.82) 100%)',
        }}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: 'clamp(64px,8vw,100px) clamp(24px,6vw,96px)',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr 1fr', gap: 80 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <AnchorLogo size={20} stroke="white" />
              <span style={{ fontSize: 20, letterSpacing: '0.28em', color: 'white' }}>YORCH</span>
            </div>
            <div
              style={{
                fontSize: 9,
                letterSpacing: '0.28em',
                color: 'rgba(255,255,255,0.4)',
                marginTop: 16,
              }}
            >
              SINCE 1975. THE SEA IS YOURS.
            </div>
          </div>

          <div>
            <div
              style={{
                fontSize: 8,
                letterSpacing: '0.35em',
                color: 'rgba(147,197,253,0.7)',
                marginBottom: 20,
              }}
            >
              NAVIGATION
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {navLinks.map((l) => (
                <FooterLink key={l}>{l}</FooterLink>
              ))}
            </div>
          </div>

          <div>
            <div
              style={{
                fontSize: 8,
                letterSpacing: '0.35em',
                color: 'rgba(147,197,253,0.7)',
                marginBottom: 20,
              }}
            >
              SERVICES
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {serviceLinks.map((l) => (
                <FooterLink key={l}>{l}</FooterLink>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 64,
            paddingTop: 24,
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <span style={{ fontSize: 8, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.25)' }}>
            © 2025 YORCH PRIVATE YACHT CLUB. ALL RIGHTS RESERVED.
          </span>
          <div style={{ display: 'flex', gap: 24 }}>
            <FooterLink>PRIVACY POLICY</FooterLink>
            <FooterLink>TERMS</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  )
}
