import type { SlideProcessStatus } from './types'

export type DetectRepairLogKind = 'generate' | 'repairing' | 'done'

export interface DetectRepairLogEntry {
  id: string
  text: string
  kind: DetectRepairLogKind
}

const ISSUE_TYPES = ['爆版', '对齐', '留白'] as const

function getIssueType(slideId: number) {
  return ISSUE_TYPES[(slideId - 1) % ISSUE_TYPES.length]
}

export function createGenerateLogEntry(): DetectRepairLogEntry {
  return {
    id: 'generate-start',
    text: '正在为您生成 PPT',
    kind: 'generate',
  }
}

export function getDetectRepairLogMessage(
  slideId: number,
  status: SlideProcessStatus,
  previous?: SlideProcessStatus,
): DetectRepairLogEntry | null {
  if (status === previous) return null

  if (status === 'repairing' && previous === 'detecting') {
    const issue = getIssueType(slideId)
    return {
      id: `repair-${slideId}-${Date.now()}`,
      text: `检测到第 ${slideId} 页有${issue}问题，正在为您进行修复…`,
      kind: 'repairing',
    }
  }

  if (status === 'done' && previous === 'repairing') {
    return {
      id: `done-${slideId}-${Date.now()}`,
      text: `第 ${slideId} 页修复完成`,
      kind: 'done',
    }
  }

  return null
}
