import type { ReactNode } from 'react'
import type { SlideProcessStatus } from './types'

const STATUS_LABEL: Record<Exclude<SlideProcessStatus, 'done'>, string> = {
  generating: '生成中...',
  detecting: '检测中...',
  repairing: '修复中...',
}

const STATUS_BADGE: Record<Exclude<SlideProcessStatus, 'done'>, string> = {
  generating: '生成中',
  detecting: '检测中',
  repairing: '修复中',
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
          {isActive && (
            <span className={`ppt-slide-badge ppt-slide-badge--${status}`}>
              {STATUS_BADGE[status]}
            </span>
          )}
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
  phase,
  current,
  total,
  onStop,
}: {
  phase: 'generating' | 'detecting' | 'repairing'
  current: number
  total: number
  onStop?: () => void
}) {
  const textMap = {
    generating: 'AI 正在生成 PPT',
    detecting: 'AI 正在检测 PPT',
    repairing: 'AI 正在修复 PPT',
  }

  return (
    <div className="ppt-gen-progress">
      <span className="ppt-gen-progress__text">
        {textMap[phase]}... ({current}/{total})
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
