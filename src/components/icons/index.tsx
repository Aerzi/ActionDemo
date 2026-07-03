export function LogoIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect width="28" height="28" rx="7" fill="url(#logo-grad)" />
      <path
        d="M9 8h10v2.5H12v9H9V8zm4.5 5.5h4.5v2H13.5v-2z"
        fill="white"
      />
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="28" y2="28">
          <stop stopColor="#C084FC" />
          <stop offset="1" stopColor="#818CF8" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function CloudFileIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path
        d="M14.5 12.5H6.5a3 3 0 010-6 4 4 0 017.2-2.2A3 3 0 0114.5 12.5z"
        stroke="#6B7280"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function LocalFileIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect
        x="3"
        y="4"
        width="14"
        height="11"
        rx="1.5"
        stroke="#6B7280"
        strokeWidth="1.3"
      />
      <path d="M7 16h6" stroke="#6B7280" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M10 15v1.5" stroke="#6B7280" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

export function PptFileIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <rect width="36" height="36" rx="8" fill="#EEF2FF" />
      <rect x="9" y="8" width="18" height="20" rx="2" fill="#4F6EF7" />
      <text
        x="18"
        y="22"
        textAnchor="middle"
        fill="white"
        fontSize="9"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        P
      </text>
    </svg>
  )
}

export function SqlFileIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <rect width="36" height="36" rx="8" fill="#ECFDF5" />
      <rect x="9" y="8" width="18" height="20" rx="2" fill="#10B981" />
      <text
        x="18"
        y="22"
        textAnchor="middle"
        fill="white"
        fontSize="11"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        S
      </text>
    </svg>
  )
}

export function DocFeatureIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <rect x="4" y="2" width="14" height="18" rx="2" fill="#F97316" />
      <path d="M8 7h6M8 10.5h6M8 14h4" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

export function BeautifyIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path
        d="M11 2l1.8 5.5H18l-4.6 3.3 1.8 5.5L11 13l-4.2 3.3 1.8-5.5L4 7.5h5.2L11 2z"
        fill="url(#wand-grad)"
      />
      <defs>
        <linearGradient id="wand-grad" x1="4" y1="2" x2="18" y2="18">
          <stop stopColor="#C084FC" />
          <stop offset="1" stopColor="#F472B6" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function BananaIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path
        d="M6 16c2-4 5-7 10-8 0 4-1.5 7.5-4.5 10-2.5 2-5.5 2.5-5.5-2z"
        fill="#FACC15"
      />
      <path
        d="M6 16c2-4 5-7 10-8"
        stroke="#CA8A04"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <ellipse cx="15.5" cy="7.5" rx="1.2" ry="0.8" fill="#854D0E" />
    </svg>
  )
}

export function EnterpriseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="1" y="5" width="12" height="8" rx="1" stroke="#9CA3AF" strokeWidth="1" />
      <path d="M4 5V3.5a3 3 0 016 0V5" stroke="#9CA3AF" strokeWidth="1" />
    </svg>
  )
}

export function CheckBadge() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="11" fill="var(--kd-color-line-ai)" />
      <path
        d="M6.5 11l3 3 6-6"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
