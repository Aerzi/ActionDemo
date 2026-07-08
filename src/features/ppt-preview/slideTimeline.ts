import type { SlideProcessStatus } from './types'

const MIN_GENERATE_MS = 3000

export interface SlidePlan {
  id: number
  generateMs: number
  detectMs: number
  repairMs: number
  /** 检测后需要的修复轮次，0 表示检测通过直接结束 */
  repairPasses: number
}

const REPAIR_PAGE_IDS = new Set([4, 5, 9, 10, 13, 16])

function hashSeed(id: number, salt: number) {
  const t = Math.sin(id * 12.9898 + salt * 78.233) * 43758.5453
  return t - Math.floor(t)
}

export function buildSlidePlans(pageIds: number[]): SlidePlan[] {
  return pageIds.map((id) => {
    const needsRepair = REPAIR_PAGE_IDS.has(id)
    const repairPasses = needsRepair
      ? 1 + Math.floor(hashSeed(id, 1) * 3)
      : 0

    const generateMs = Math.max(
      MIN_GENERATE_MS,
      Math.round(3000 + id * 320 + hashSeed(id, 2) * 3800),
    )

    return {
      id,
      generateMs,
      detectMs: Math.round(900 + hashSeed(id, 4) * 2100),
      repairMs: Math.round(2000 + hashSeed(id, 5) * 2200),
      repairPasses,
    }
  })
}

export function scheduleSlidePlan(
  plan: SlidePlan,
  addTimer: (fn: () => void, delay: number) => void,
  setStatus: (status: SlideProcessStatus) => void,
  onGenComplete: () => void,
  onAllComplete: () => void,
) {
  const runRepairCycle = (remaining: number) => {
    setStatus('repairing')
    addTimer(() => {
      if (remaining === 1) {
        setStatus('done')
        onAllComplete()
        return
      }

      setStatus('detecting')
      addTimer(() => runRepairCycle(remaining - 1), plan.detectMs)
    }, plan.repairMs)
  }

  addTimer(() => {
    onGenComplete()
    setStatus('detecting')
    addTimer(() => {
      if (plan.repairPasses === 0) {
        setStatus('done')
        onAllComplete()
        return
      }
      runRepairCycle(plan.repairPasses)
    }, plan.detectMs)
  }, plan.generateMs)
}
