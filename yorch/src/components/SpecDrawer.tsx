import { AnimatePresence, motion } from 'motion/react'
import { yachts } from '../data/yachts'

interface SpecDrawerProps {
  yachtId: string | null
  onClose: () => void
}

export default function SpecDrawer({ yachtId, onClose }: SpecDrawerProps) {
  const yacht = yachts.find((y) => y.id === yachtId) ?? null

  return (
    <AnimatePresence>
      {yacht && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 199,
              background: 'rgba(0,0,0,0.4)',
            }}
          />
          <motion.div
            className="spec-drawer scrollbar-hide"
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: 440,
              maxWidth: '100vw',
              height: '100vh',
              zIndex: 200,
              overflowY: 'auto',
            }}
          >
            <div style={{ padding: 40 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 32,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 8,
                      letterSpacing: '0.3em',
                      color: 'var(--accent)',
                      marginBottom: 10,
                    }}
                  >
                    FULL SPECIFICATION
                  </div>
                  <h3
                    style={{
                      fontSize: 28,
                      fontWeight: 400,
                      color: '#0c0c0e',
                      letterSpacing: '0.04em',
                      margin: 0,
                    }}
                  >
                    {yacht.name}
                  </h3>
                  <div
                    style={{
                      fontSize: 9,
                      letterSpacing: '0.2em',
                      color: 'rgba(12,12,14,0.4)',
                      marginTop: 8,
                    }}
                  >
                    {yacht.tagline}
                  </div>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close"
                  style={{
                    background: 'none',
                    border: '1px solid rgba(12,12,14,0.15)',
                    borderRadius: 100,
                    width: 36,
                    height: 36,
                    fontSize: 16,
                    color: '#0c0c0e',
                    cursor: 'pointer',
                    flexShrink: 0,
                    fontFamily: 'var(--font-serif)',
                  }}
                >
                  ×
                </button>
              </div>

              {yacht.fullSpecs.map((cat) => (
                <div key={cat.category} style={{ marginBottom: 28 }}>
                  <div
                    style={{
                      fontSize: 9,
                      letterSpacing: '0.3em',
                      color: 'var(--accent)',
                      marginBottom: 12,
                      paddingBottom: 8,
                      borderBottom: '1px solid rgba(12,12,14,0.08)',
                    }}
                  >
                    {cat.category}
                  </div>
                  {cat.specs.map((spec) => (
                    <div
                      key={spec.label}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '8px 0',
                      }}
                    >
                      <span
                        style={{
                          fontSize: 9,
                          letterSpacing: '0.2em',
                          color: 'rgba(12,12,14,0.45)',
                        }}
                      >
                        {spec.label}
                      </span>
                      <span
                        style={{
                          fontSize: 11,
                          letterSpacing: '0.1em',
                          color: '#0c0c0e',
                        }}
                      >
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
