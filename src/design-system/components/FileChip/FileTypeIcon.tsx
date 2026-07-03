export type FileIconVariant = 'ppt' | 'sql' | 'doc' | 'other'

const ICON_COLORS: Record<
  FileIconVariant,
  { bg: string; fg: string; letter: string }
> = {
  ppt: {
    bg: 'var(--kd-color-icon-blue-quaternary)',
    fg: 'var(--kd-color-icon-blue-primary)',
    letter: 'P',
  },
  sql: {
    bg: 'var(--kd-color-icon-green-quaternary)',
    fg: 'var(--kd-color-icon-green-primary)',
    letter: 'S',
  },
  doc: {
    bg: 'var(--kd-color-icon-orange-quaternary)',
    fg: 'var(--kd-color-icon-orange-primary)',
    letter: 'D',
  },
  other: {
    bg: 'var(--kd-color-fill-light)',
    fg: 'var(--kd-color-icon-secondary)',
    letter: 'F',
  },
}

export interface FileTypeIconProps {
  variant: FileIconVariant
  size?: number
}

/** AIPPT file-type icon — uses KDesign semantic icon colors. */
export function FileTypeIcon({
  variant,
  size = 32,
}: FileTypeIconProps) {
  const { bg, fg, letter } = ICON_COLORS[variant]
  const inner = Math.round(size * 0.5)
  const innerX = (size - inner) / 2
  const innerY = Math.round(size * 0.22)

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      aria-hidden
      className="kd-file-type-icon"
    >
      <rect width={size} height={size} rx={size * 0.22} fill={bg} />
      <rect
        x={innerX}
        y={innerY}
        width={inner}
        height={inner + 2}
        rx={size * 0.06}
        fill={fg}
      />
      <text
        x={size / 2}
        y={innerY + inner * 0.72}
        textAnchor="middle"
        fill="white"
        fontSize={size * 0.28}
        fontWeight="700"
        fontFamily="var(--kd-font-family)"
      >
        {letter}
      </text>
    </svg>
  )
}
