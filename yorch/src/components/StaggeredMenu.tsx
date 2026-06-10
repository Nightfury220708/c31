import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface StaggeredMenuProps {
  isOpen: boolean
  onToggle: () => void
  onFleetOpen: () => void
}

const navItems: { label: string; onClick?: 'fleet' }[] = [
  { label: 'HOME' },
  { label: 'OUR FLEET', onClick: 'fleet' },
  { label: 'MEMBERSHIP' },
  { label: 'REGATTAS & EVENTS' },
  { label: 'ACADEMY' },
  { label: 'CONTACT' },
]

const socials = ['INSTAGRAM', 'FACEBOOK', 'TWITTER']

export default function StaggeredMenu({ isOpen, onToggle, onFleetOpen }: StaggeredMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const prelayer1Ref = useRef<HTMLDivElement>(null)
  const prelayer2Ref = useRef<HTMLDivElement>(null)
  const navItemsRef = useRef<(HTMLAnchorElement | null)[]>([])
  const socialsRef = useRef<HTMLDivElement>(null)
  const menuLabelRef = useRef<HTMLSpanElement>(null)
  const closeLabelRef = useRef<HTMLSpanElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const firstRender = useRef(true)

  useEffect(() => {
    const panel = panelRef.current
    const pre1 = prelayer1Ref.current
    const pre2 = prelayer2Ref.current
    const items = navItemsRef.current.filter(Boolean) as HTMLAnchorElement[]
    if (!panel || !pre1 || !pre2) return

    // Skip animating on the very first render (menu starts closed).
    if (firstRender.current) {
      firstRender.current = false
      gsap.set([panel, pre1, pre2], { xPercent: 100 })
      gsap.set(items, { x: -40, autoAlpha: 0 })
      return
    }

    timelineRef.current?.kill()
    const tl = gsap.timeline()
    timelineRef.current = tl

    if (isOpen) {
      // Label cycle
      if (menuLabelRef.current && closeLabelRef.current) {
        tl.to(menuLabelRef.current, { yPercent: -100, duration: 0.4, ease: 'power3.inOut' }, 0)
        tl.to(closeLabelRef.current, { yPercent: -100, duration: 0.4, ease: 'power3.inOut' }, 0)
      }
      tl.to(pre1, { xPercent: 0, duration: 0.6, ease: 'power4.out' }, 0)
      tl.to(pre2, { xPercent: 0, duration: 0.6, ease: 'power4.out' }, 0.08)
      tl.to(panel, { xPercent: 0, duration: 0.8, ease: 'power4.out' }, 0.15)
      tl.to([pre1, pre2], { xPercent: -100, duration: 0.5, ease: 'power3.in' }, 0.5)
      tl.to(
        items,
        { x: 0, autoAlpha: 1, duration: 0.5, ease: 'power3.out', stagger: 0.06 },
        0.6,
      )
    } else {
      tl.to(items, { x: 40, autoAlpha: 0, duration: 0.4, ease: 'power3.in', stagger: 0.04 }, 0)
      tl.to(panel, { xPercent: 100, duration: 0.6, ease: 'power4.in' }, 0.1)
      tl.set([pre1, pre2], { xPercent: 100 })
      tl.set(items, { x: -40, autoAlpha: 0 })
      if (menuLabelRef.current && closeLabelRef.current) {
        tl.to(menuLabelRef.current, { yPercent: 0, duration: 0.4, ease: 'power3.inOut' }, 0.2)
        tl.to(closeLabelRef.current, { yPercent: 0, duration: 0.4, ease: 'power3.inOut' }, 0.2)
      }
    }

    return () => {
      tl.kill()
    }
  }, [isOpen])

  return (
    <div className="staggered-menu">
      {/* TOGGLE BUTTON */}
      <button
        className={`menu-toggle${isOpen ? ' is-open' : ''}`}
        onClick={onToggle}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
      >
        <span className="menu-toggle-label">
          <span ref={menuLabelRef} style={{ top: 0 }}>
            MENU
          </span>
          <span ref={closeLabelRef} style={{ top: '100%' }}>
            CLOSE
          </span>
        </span>
        <span className="menu-toggle-icon">+</span>
      </button>

      {/* PRELAYERS */}
      <div ref={prelayer1Ref} className="menu-prelayer menu-prelayer-1" />
      <div ref={prelayer2Ref} className="menu-prelayer menu-prelayer-2" />

      {/* MENU PANEL */}
      <div ref={panelRef} className="menu-panel">
        <ul className="menu-nav">
          {navItems.map((item, i) => (
            <li key={item.label}>
              <a
                ref={(el) => {
                  navItemsRef.current[i] = el
                }}
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  if (item.onClick === 'fleet') {
                    onFleetOpen()
                  }
                  onToggle()
                }}
              >
                <span style={{ fontSize: '0.8rem', color: 'var(--accent)' }}>
                  0{i + 1}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div ref={socialsRef} className="menu-socials">
          <span className="menu-socials-title">FOLLOW</span>
          <div className="menu-socials-links">
            {socials.map((s) => (
              <a key={s} href="#" onClick={(e) => e.preventDefault()}>
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
