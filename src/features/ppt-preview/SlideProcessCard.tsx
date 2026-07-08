import type { ReactNode } from 'react'
import type { SlideProcessStatus } from './types'

const STATUS_LABEL: Record<Exclude<SlideProcessStatus, 'done'>, string> = {
  generating: '生成中...',
  detecting: '检测中...',
  repairing: '修复中...',
}

const WRAP_CLASS: Record<Exclude<SlideProcessStatus, 'done'>, string> = {
  generating: 'ppt-slide-thumb-wrap--generating',
  detecting: 'ppt-slide-thumb-wrap--detecting',
  repairing: 'ppt-slide-thumb-wrap--repairing',
}

export function SlideProcessCard({
  slideId,
  status,
  children,
}: {
  slideId: number
  status: SlideProcessStatus
  children: ReactNode
}) {
  const isActive = status !== 'done'

  return (
    <div className="ppt-slide-card">
      <div
        className={`ppt-slide-thumb-wrap${isActive ? ` ${WRAP_CLASS[status]}` : ''}`}
      >
        <div className="ppt-slide-thumb">
          {children}
        </div>
      </div>
      <div className="ppt-slide-label">
        第 {slideId} 页
        {isActive && (
          <>
            {' '}
            |{' '}
            <span className={`ppt-slide-label__status ppt-slide-label__status--${status}`}>
              {STATUS_LABEL[status]}
            </span>
          </>
        )}
      </div>
    </div>
  )
}

export function ProcessProgressBar({
  current,
  total,
  onStop,
}: {
  current: number
  total: number
  onStop?: () => void
}) {
  return (
    <div className="ppt-gen-progress">
      <span className="ppt-gen-progress__text">
        生成 PPT ({current}/{total})
      </span>
      {onStop && (
        <button
          type="button"
          className="ppt-gen-progress__stop"
          onClick={onStop}
          aria-label="停止"
        />
      )}
    </div>
  )
}
