import { useState, type CSSProperties } from 'react'
import { motion } from 'motion/react'

const inputStyle: CSSProperties = {
  background: 'rgba(12,12,14,0.04)',
  border: '1px solid rgba(12,12,14,0.1)',
  color: '#0c0c0e',
  fontSize: 11,
  letterSpacing: '0.12em',
  padding: '14px 16px',
  borderRadius: 2,
  fontFamily: 'var(--font-serif)',
  textTransform: 'uppercase',
  width: '100%',
  boxSizing: 'border-box',
}

const labelStyle: CSSProperties = {
  fontSize: 8,
  letterSpacing: '0.3em',
  color: 'rgba(12,12,14,0.5)',
  marginBottom: 6,
  display: 'block',
}

export default function ConciergeForm() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section style={{ padding: 'clamp(80px,10vw,140px) clamp(24px,6vw,96px)' }}>
      <div style={{ textAlign: 'center', marginBottom: 56 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div style={{ width: 24, height: 1, background: 'var(--accent)' }} />
          <span style={{ fontSize: 10, letterSpacing: '0.3em', color: 'var(--accent)' }}>
            PRIVATE CONCIERGE
          </span>
          <div style={{ width: 24, height: 1, background: 'var(--accent)' }} />
        </div>
        <h2
          style={{
            fontSize: 'clamp(40px,6vw,80px)',
            fontWeight: 400,
            lineHeight: 0.95,
            color: '#0c0c0e',
            margin: 0,
          }}
        >
          CHARTER A
          <br />
          MOMENT.
        </h2>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          setSubmitted(true)
        }}
        style={{
          maxWidth: 720,
          margin: '0 auto',
          background: 'white',
          border: '1px solid rgba(12,12,14,0.06)',
          boxShadow: '0 4px 40px rgba(0,0,0,0.06)',
          borderRadius: 4,
          padding: 'clamp(32px,5vw,56px)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
            marginBottom: 16,
          }}
        >
          <div>
            <label style={labelStyle}>FULL NAME</label>
            <input style={inputStyle} type="text" required />
          </div>
          <div>
            <label style={labelStyle}>EMAIL ADDRESS</label>
            <input style={inputStyle} type="email" required />
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
            marginBottom: 16,
          }}
        >
          <div>
            <label style={labelStyle}>PHONE NUMBER</label>
            <input style={inputStyle} type="tel" />
          </div>
          <div>
            <label style={labelStyle}>PREFERRED VESSEL</label>
            <select style={inputStyle} defaultValue="NO PREFERENCE">
              <option>OCEAN ECLIPSE</option>
              <option>BLACK SOVEREIGN</option>
              <option>AZURE HORIZON</option>
              <option>NO PREFERENCE</option>
            </select>
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>DESTINATION OR REGION</label>
          <input style={inputStyle} type="text" />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>PREFERRED DATES</label>
          <input
            style={inputStyle}
            type="text"
            placeholder="PLEASE SPECIFY OR NOTE FLEXIBILITY"
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>ADDITIONAL REQUESTS</label>
          <textarea
            rows={4}
            style={{ ...inputStyle, resize: 'vertical' }}
            placeholder="SHARE ANY PARTICULAR WISHES OR REQUIREMENTS..."
          />
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          style={{
            width: '100%',
            background: 'var(--accent)',
            color: 'white',
            padding: 16,
            fontSize: 10,
            letterSpacing: '0.25em',
            borderRadius: 2,
            marginTop: 8,
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'var(--font-serif)',
            textTransform: 'uppercase',
          }}
        >
          {submitted ? 'REQUEST RECEIVED' : 'SUBMIT REQUEST'}
        </motion.button>

        <div
          style={{
            fontSize: 8,
            letterSpacing: '0.2em',
            color: 'rgba(12,12,14,0.35)',
            textAlign: 'center',
            marginTop: 16,
          }}
        >
          ALL ENQUIRIES ARE HANDLED WITH THE STRICTEST CONFIDENCE.
        </div>
      </form>
    </section>
  )
}
