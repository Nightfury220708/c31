import { useEffect, useRef } from 'react'

const POOL_SIZE = 80
const SPAWN_DISTANCE = 25
const AGE_RATE = 0.012

interface Ripple {
  el: HTMLDivElement
  x: number
  y: number
  age: number
  active: boolean
}

export default function RippleTrail() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const ripples: Ripple[] = []
    for (let i = 0; i < POOL_SIZE; i++) {
      const el = document.createElement('div')
      el.style.position = 'absolute'
      el.style.borderRadius = '50%'
      el.style.opacity = '0'
      el.style.pointerEvents = 'none'
      el.style.backdropFilter = 'url(#liquid-trail) blur(1px)'
      ;(el.style as CSSStyleDeclaration & { webkitBackdropFilter?: string }).webkitBackdropFilter =
        'url(#liquid-trail) blur(1px)'
      el.style.boxShadow =
        'inset 0 0 30px rgba(255,255,255,0.1), 0 0 15px rgba(147,197,253,0.15)'
      container.appendChild(el)
      ripples.push({ el, x: 0, y: 0, age: 0, active: false })
    }

    let lastX = 0
    let lastY = 0
    let poolIndex = 0

    const onMove = (e: MouseEvent) => {
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      if (Math.sqrt(dx * dx + dy * dy) < SPAWN_DISTANCE) return
      lastX = e.clientX
      lastY = e.clientY
      const r = ripples[poolIndex]
      poolIndex = (poolIndex + 1) % POOL_SIZE
      r.x = e.clientX
      r.y = e.clientY
      r.age = 0
      r.active = true
    }

    window.addEventListener('mousemove', onMove)

    let raf = 0
    const tick = () => {
      for (const r of ripples) {
        if (!r.active) continue
        r.age += AGE_RATE
        if (r.age >= 1) {
          r.active = false
          r.el.style.opacity = '0'
          continue
        }
        const size = 20 + r.age * (300 - 20)
        const opacity = 1 - Math.pow(r.age, 1.2)
        r.el.style.width = `${size}px`
        r.el.style.height = `${size}px`
        r.el.style.left = `${r.x - size / 2}px`
        r.el.style.top = `${r.y - size / 2}px`
        r.el.style.opacity = `${opacity}`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      ripples.forEach((r) => r.el.remove())
    }
  }, [])

  return (
    <>
      <div
        ref={containerRef}
        className="pointer-events-none"
        style={{ position: 'fixed', inset: 0, zIndex: 30, pointerEvents: 'none' }}
      />
      <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
        <filter id="liquid-trail">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02"
            numOctaves={2}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale={30}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
    </>
  )
}
