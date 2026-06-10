interface AnchorLogoProps {
  size?: number
  stroke?: string
}

export default function AnchorLogo({ size = 18, stroke = '#1c3557' }: AnchorLogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="5" r="2.4" stroke={stroke} strokeWidth="1.5" fill="none" />
      <line x1="10" y1="7.4" x2="10" y2="16" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M5 11 Q10 14 15 11" stroke={stroke} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <line x1="7" y1="16" x2="13" y2="16" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
