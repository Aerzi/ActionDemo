import { useCallback, useEffect, useRef, useState } from 'react'
import { INITIAL_MESSAGES } from './mockData'
import { createGenerateLogEntry, getDetectRepairLogMessage } from './detectRepairLog'
import type { DetectRepairLogEntry } from './detectRepairLog'
import {
  buildSlidePlans,
  scheduleSlidePlan,
  type SlidePlan,
} from './slideTimeline'
import type {
  ChatMessage,
  SlideData,
  SlideProcessStatus,
  WorkflowPhase,
  WorkflowStep,
} from './types'

function buildSteps(
  slideStatuses: Record<number, SlideProcessStatus>,
): WorkflowStep[] {
  const values = Object.values(slideStatuses)
  const hasStatuses = values.length > 0
  const anyGenerating = values.some((s) => s === 'generating')
  const anyDetectRepair = values.some(
    (s) => s === 'detecting' || s === 'repairing',
  )
  const allDone = hasStatuses && values.every((s) => s === 'done')

  const generateStatus = !hasStatuses
    ? 'pending'
    : anyGenerating
      ? 'active'
      : 'done'

  const detectRepairStatus = !hasStatuses || anyGenerating
    ? 'pending'
    : anyDetectRepair
      ? 'active'
      : allDone
        ? 'done'
        : 'pending'

  return [
    { id: 'generate', label: '生成 PPT', status: generateStatus },
    {
      id: 'detect-repair',
      label: '检测修复',
      status: detectRepairStatus,
    },
  ]
}

function createInitialStatuses(plans: SlidePlan[]) {
  return Object.fromEntries(
    plans.map((plan) => [plan.id, 'generating' as SlideProcessStatus]),
  )
}

export function usePptWorkflow(initialSlides: SlideData[]) {
  const totalPages = initialSlides.length
  const [phase, setPhase] = useState<WorkflowPhase>('idle')
  const [slides, setSlides] = useState<SlideData[]>([])
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const [slideStatuses, setSlideStatuses] = useState<
    Record<number, SlideProcessStatus>
  >({})
  const [revealedSlides, setRevealedSlides] = useState<Record<number, boolean>>(
    {},
  )
  const [generatedCount, setGeneratedCount] = useState(0)
  const [detectRepairLogs, setDetectRepairLogs] = useState<DetectRepairLogEntry[]>(
    [],
  )
  const timersRef = useRef<number[]>([])
  const plansRef = useRef<SlidePlan[]>([])
  const completedRef = useRef<Set<number>>(new Set())
  const prevSlideStatusRef = useRef<Record<number, SlideProcessStatus>>({})

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }, [])

  useEffect(() => () => clearTimers(), [clearTimers])

  const addTimer = useCallback((fn: () => void, delay: number) => {
    const id = window.setTimeout(fn, delay)
    timersRef.current.push(id)
    return id
  }, [])

  const appendMessage = useCallback((message: ChatMessage) => {
    setMessages((prev) => [...prev, message])
  }, [])

  const setSlideStatus = useCallback((id: number, status: SlideProcessStatus) => {
    const previous = prevSlideStatusRef.current[id]
    prevSlideStatusRef.current[id] = status

    setSlideStatuses((prev) => ({ ...prev, [id]: status }))

    const message = getDetectRepairLogMessage(id, status, previous)
    if (message) {
      setDetectRepairLogs((prev) => [...prev, message])
    }
  }, [])

  const getSlideStatus = useCallback(
    (slideId: number): SlideProcessStatus => {
      return slideStatuses[slideId] ?? 'done'
    },
    [slideStatuses],
  )

  const isSlideRevealed = useCallback(
    (slideId: number) => revealedSlides[slideId] === true,
    [revealedSlides],
  )

  const finishWorkflow = useCallback(() => {
    setSlides((prev) => prev.map((slide) => ({ ...slide, needsRepair: false })))
    setPhase('completed')
    appendMessage({
      id: `done-${Date.now()}`,
      role: 'ai',
      content:
        '检测修复已完成！PPT 已更新至最终版本，共修复 6 处排版问题（爆版 3 处、对齐/留白 3 处）。',
      type: 'success',
    })
  }, [appendMessage, initialSlides])

  const markSlideComplete = useCallback(
    (slideId: number) => {
      if (completedRef.current.has(slideId)) return
      completedRef.current.add(slideId)

      if (completedRef.current.size === plansRef.current.length) {
        finishWorkflow()
      }
    },
    [finishWorkflow],
  )

  const startGenerate = useCallback(() => {
    if (phase !== 'idle' && phase !== 'completed') return

    clearTimers()
    completedRef.current = new Set()
    prevSlideStatusRef.current = {}

    const plans = buildSlidePlans(initialSlides.map((slide) => slide.id))
    plansRef.current = plans

    setSlides(initialSlides)
    setRevealedSlides({})
    setGeneratedCount(0)
    setDetectRepairLogs([createGenerateLogEntry()])
    setSlideStatuses(createInitialStatuses(plans))
    setPhase('processing')

    appendMessage({
      id: `gen-${Date.now()}`,
      role: 'user',
      content: '直接开始生成 PPT',
      type: 'text',
    })

    plans.forEach((plan) => {
      scheduleSlidePlan(
        plan,
        addTimer,
        (status) => {
          setSlideStatus(plan.id, status)
        },
        () => {
          setGeneratedCount((count) => count + 1)
          setRevealedSlides((prev) => ({ ...prev, [plan.id]: true }))
        },
        () => markSlideComplete(plan.id),
      )
    })
  }, [
    phase,
    clearTimers,
    appendMessage,
    addTimer,
    setSlideStatus,
    markSlideComplete,
    initialSlides,
  ])

  const stopGenerate = useCallback(() => {
    clearTimers()
    completedRef.current = new Set()
    prevSlideStatusRef.current = {}
    plansRef.current = []
    setPhase('idle')
    setGeneratedCount(0)
    setSlides([])
    setRevealedSlides({})
    setSlideStatuses({})
    setDetectRepairLogs([])
  }, [clearTimers])

  const statusValues = Object.values(slideStatuses)
  const isGenerating = statusValues.some((s) => s === 'generating')
  const isDetecting = statusValues.some((s) => s === 'detecting')
  const isRepairing = statusValues.some((s) => s === 'repairing')
  const detectingCount = statusValues.filter((s) => s === 'detecting').length
  const repairingCount = statusValues.filter((s) => s === 'repairing').length
  const isDetectRepairActive = isDetecting || isRepairing
  const steps = buildSteps(slideStatuses)

  return {
    phase,
    slides,
    messages,
    steps,
    detectRepairLogs,
    isDetectRepairActive,
    generatedCount,
    totalPages,
    detectTotal: detectingCount,
    repairTotal: repairingCount,
    isGenerating,
    isDetecting,
    isRepairing,
    isProcessing: phase === 'processing',
    getSlideStatus,
    isSlideRevealed,
    startGenerate,
    stopGenerate,
    canGenerate: phase === 'idle' || phase === 'completed',
  }
}
