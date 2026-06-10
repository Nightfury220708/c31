import { useEffect, useRef } from 'react'
import AnchorLogo from './AnchorLogo'

interface HeaderProps {
  menuOpen: boolean
  onBlogOpen: () => void
  onFleetOpen: () => void
  onJourneysOpen: () => void
  onMembershipOpen: () => void
  onAboutOpen: () => void
}

export default function Header({
  menuOpen,
  onBlogOpen,
  onFleetOpen,
  onJourneysOpen,
  onMembershipOpen,
  onAboutOpen,
}: HeaderProps) {
  const pillRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const el = pillRef.current
      if (!el) return
      if (window.scrollY > 50) el.classList.add('scrolled')
      else el.classList.remove('scrolled')
    }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks: { label: string; handler: () => void }[] = [
    { label: 'JOURNEYS', handler: onJourneysOpen },
    { label: 'FLEET', handler: onFleetOpen },
    { label: 'MEMBERSHIP', handler: onMembershipOpen },
    { label: 'ABOUT US', handler: onAboutOpen },
    { label: 'BLOG', handler: onBlogOpen },
  ]

  return (
    <div ref={pillRef} className="navbar-pill">
      <div
        style={{
          borderRight: '1px solid rgba(12,12,14,0.08)',
          padding: '0 20px 0 14px',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <AnchorLogo size={18} />
        <span style={{ fontSize: 16, letterSpacing: '0.28em', color: '#0c0c0e' }}>YORCH</span>
      </div>

      {navLinks.map((link) => (
        <a
          key={link.label}
          href="#"
          onClick={(e) => {
            e.preventDefault()
            link.handler()
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLAnchorElement).style.color = '#0c0c0e'
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLAnchorElement).style.color = 'rgba(12,12,14,0.55)'
          }}
          style={{
            padding: '0 16px',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            fontSize: 10,
            letterSpacing: '0.18em',
            color: 'rgba(12,12,14,0.55)',
            textDecoration: 'none',
            transition: 'color 0.3s ease',
          }}
        >
          {link.label}
        </a>
      ))}

      <div style={{ padding: '0 6px', flexShrink: 0 }}>
        <button
          onClick={onMembershipOpen}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLButtonElement).style.background = '#253f63'
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLButtonElement).style.background = '#1c3557'
          }}
          style={{
            background: '#1c3557',
            borderRadius: '100px',
            padding: '9px 22px',
            fontSize: 10,
            letterSpacing: '0.18em',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'var(--font-serif)',
            textTransform: 'uppercase',
            transform: menuOpen
              ? 'translateX(calc(-1 * clamp(280px, 40vw, 440px)))'
              : 'none',
            transition: 'background 0.3s ease, transform 0.3s ease',
          }}
        >
          JOIN THE CLUB
        </button>
      </div>
    </div>
  )
}
