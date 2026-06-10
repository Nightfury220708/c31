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

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  )
}

export default function ConciergeForm() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section style={{ padding: 'clamp(80px,10vw,140px) clamp(24px,6vw,96px)' }}>
      <div style={{ textAlign: 'center', marginBottom: 60 }}>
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
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Field label="FULL NAME">
            <input style={inputStyle} type="text" name="name" />
          </Field>
          <Field label="EMAIL ADDRESS">
            <input style={inputStyle} type="email" name="email" />
          </Field>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Field label="PHONE NUMBER">
            <input style={inputStyle} type="tel" name="phone" />
          </Field>
          <Field label="PREFERRED VESSEL">
            <select style={inputStyle} name="vessel" defaultValue="NO PREFERENCE">
              <option>OCEAN ECLIPSE</option>
              <option>BLACK SOVEREIGN</option>
              <option>AZURE HORIZON</option>
              <option>NO PREFERENCE</option>
            </select>
          </Field>
        </div>

        <Field label="DESTINATION OR REGION">
          <input style={inputStyle} type="text" name="destination" />
        </Field>

        <Field label="PREFERRED DATES">
          <input
            style={inputStyle}
            type="text"
            name="dates"
            placeholder="Please specify or note flexibility"
          />
        </Field>

        <Field label="ADDITIONAL REQUESTS">
          <textarea
            style={{ ...inputStyle, resize: 'vertical' }}
            name="requests"
            rows={4}
            placeholder="Share any particular wishes or requirements..."
          />
        </Field>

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
