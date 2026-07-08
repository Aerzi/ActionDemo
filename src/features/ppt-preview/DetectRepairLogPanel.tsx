import { ChevronDown, ScanSearch, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { DetectRepairLogEntry } from './detectRepairLog'

export type { DetectRepairLogEntry } from './detectRepairLog'

export function DetectRepairLogPanel({
  logs,
  isGenerating,
  isDetectRepairActive,
}: {
  logs: DetectRepairLogEntry[]
  isGenerating: boolean
  isDetectRepairActive: boolean
}) {
  const [open, setOpen] = useState(true)
  const bodyRef = useRef<HTMLDivElement>(null)
  const isActive = isGenerating || isDetectRepairActive

  useEffect(() => {
    const body = bodyRef.current
    if (!body) return
    body.scrollTop = body.scrollHeight
  }, [logs])

  if (logs.length === 0) return null

  const headerTool = isDetectRepairActive
    ? '检测修复'
    : isGenerating
      ? '生成 PPT'
      : 'PPT 生成'

  return (
    <div className="ppt-detect-repair-panel">
      <button
        type="button"
        className="ppt-detect-repair-panel__toggle"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="ppt-detect-repair-panel__icon" aria-hidden>
          {isDetectRepairActive ? (
            <ScanSearch size={14} />
          ) : (
            <Sparkles size={14} />
          )}
        </span>
        <span className="ppt-detect-repair-panel__tool">{headerTool}</span>
        <span className="ppt-detect-repair-panel__sep">|</span>
        <span className="ppt-detect-repair-panel__summary">
          {isActive ? '进行中…' : '已全部完成'}
        </span>
        <ChevronDown
          size={14}
          className={`ppt-detect-repair-panel__chevron${open ? ' ppt-detect-repair-panel__chevron--open' : ''}`}
        />
      </button>
      {open && (
        <div ref={bodyRef} className="ppt-detect-repair-panel__body">
          {logs.map((log) => (
            <div
              key={log.id}
              className={`ppt-detect-repair-panel__line ppt-detect-repair-panel__line--${log.kind}`}
            >
              {log.text}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
