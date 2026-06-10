import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface StaggeredMenuProps {
  isOpen: boolean
  onToggle: () => void
  onFleetOpen: () => void
}

interface NavItem {
  label: string
  onClick?: () => void
}

export default function StaggeredMenu({ isOpen, onToggle, onFleetOpen }: StaggeredMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const prelayer1Ref = useRef<HTMLDivElement>(null)
  const prelayer2Ref = useRef<HTMLDivElement>(null)
  const navItemsRef = useRef<HTMLAnchorElement[]>([])
  const socialsRef = useRef<HTMLDivElement>(null)
  const menuLabelRef = useRef<HTMLSpanElement>(null)
  const closeLabelRef = useRef<HTMLSpanElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const firstRun = useRef(true)

  const navItems: NavItem[] = [
    { label: 'HOME' },
    { label: 'OUR FLEET', onClick: () => { onFleetOpen(); onToggle() } },
    { label: 'MEMBERSHIP' },
    { label: 'REGATTAS & EVENTS' },
    { label: 'ACADEMY' },
    { label: 'CONTACT' },
  ]

  // Initial positioning
  useEffect(() => {
    gsap.set([prelayer1Ref.current, prelayer2Ref.current, panelRef.current], { xPercent: 100 })
    gsap.set(menuLabelRef.current, { yPercent: 0 })
    gsap.set(closeLabelRef.current, { yPercent: 100 })
  }, [])

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false
      if (!isOpen) return
    }

    timelineRef.current?.kill()

    if (isOpen) {
      const tl = gsap.timeline()
      timelineRef.current = tl

      // 1. Cycle label text
      tl.to(menuLabelRef.current, { yPercent: -100, duration: 0.4, ease: 'power3.inOut' }, 0)
      tl.to(closeLabelRef.current, { yPercent: 0, duration: 0.4, ease: 'power3.inOut' }, 0)

      // 2/3. Prelayers slide in
      tl.to(prelayer1Ref.current, { xPercent: 0, duration: 0.6, ease: 'power4.out' }, 0)
      tl.to(prelayer2Ref.current, { xPercent: 0, duration: 0.6, ease: 'power4.out' }, 0.08)

      // 4. Panel slides in
      tl.to(panelRef.current, { xPercent: 0, duration: 0.8, ease: 'power4.out' }, 0.15)

      // 5. Prelayers slide off
      tl.to(
        [prelayer1Ref.current, prelayer2Ref.current],
        { xPercent: -100, duration: 0.5, ease: 'power3.in' },
        0.5,
      )

      // 6. Nav items stagger in
      tl.fromTo(
        navItemsRef.current,
        { x: 40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.06 },
        0.6,
      )
      tl.fromTo(
        socialsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
        0.9,
      )
    } else {
      const tl = gsap.timeline()
      timelineRef.current = tl

      // 1. Nav items fade out
      tl.to(navItemsRef.current, { x: 40, opacity: 0, duration: 0.3, ease: 'power3.in', stagger: 0.04 }, 0)
      tl.to(socialsRef.current, { opacity: 0, duration: 0.3 }, 0)

      // 2. Panel slides out
      tl.to(panelRef.current, { xPercent: 100, duration: 0.6, ease: 'power4.in' }, 0.1)

      // 3. Cycle label back
      tl.to(menuLabelRef.current, { yPercent: 0, duration: 0.4, ease: 'power3.inOut' }, 0)
      tl.to(closeLabelRef.current, { yPercent: 100, duration: 0.4, ease: 'power3.inOut' }, 0)

      tl.set([prelayer1Ref.current, prelayer2Ref.current], { xPercent: 100 })
    }

    return () => {
      timelineRef.current?.kill()
    }
  }, [isOpen])

  return (
    <div className="staggered-menu">
      {/* TOGGLE BUTTON */}
      <button
        className={`menu-toggle${isOpen ? ' is-open' : ''}`}
        onClick={onToggle}
        aria-label="Toggle menu"
      >
        <span className="menu-toggle-label">
          <span ref={menuLabelRef}>MENU</span>
          <span ref={closeLabelRef}>CLOSE</span>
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
                  if (el) navItemsRef.current[i] = el
                }}
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  if (item.onClick) item.onClick()
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div ref={socialsRef} className="menu-socials">
          <span className="menu-socials-title">FOLLOW</span>
          <div className="menu-socials-links">
            <a href="#" onClick={(e) => e.preventDefault()}>
              INSTAGRAM
            </a>
            <a href="#" onClick={(e) => e.preventDefault()}>
              FACEBOOK
            </a>
            <a href="#" onClick={(e) => e.preventDefault()}>
              TWITTER
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
