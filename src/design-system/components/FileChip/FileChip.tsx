import { type ReactNode } from 'react'
import { X } from 'lucide-react'
import { formatFileSize } from '../../utils/format'
import { cn } from '../../utils/cn'

export interface FileChipProps {
  name: string
  size: number
  /** Pre-rendered icon node, or use FileTypeIcon via fileKindIcon helper */
  icon: ReactNode
  onRemove?: () => void
  className?: string
}

export function FileChip({
  name,
  size,
  icon,
  onRemove,
  className,
}: FileChipProps) {
  return (
    <div className={cn('kd-file-chip group', className)}>
      <div className="kd-file-chip__icon">{icon}</div>
      <div className="kd-file-chip__content">
        <p className="kd-file-chip__name" title={name}>
          {name}
        </p>
        <p className="kd-file-chip__size">{formatFileSize(size)}</p>
      </div>
      {onRemove && (
        <button
          type="button"
          className="kd-file-chip__remove"
          aria-label={`移除 ${name}`}
          onClick={onRemove}
        >
          <X size={12} strokeWidth={2} />
        </button>
      )}
    </div>
  )
}
