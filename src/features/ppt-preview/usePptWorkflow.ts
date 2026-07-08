import { useCallback, useEffect, useRef, useState } from 'react'
import {
  DETECT_PAGE_ORDER,
  INITIAL_MESSAGES,
  REPAIR_PAGE_ORDER,
} from './mockData'
import { OUTLINE_PAGES } from './outlineData'
import type {
  ChatMessage,
  PreviewStatus,
  SlideData,
  SlideProcessStatus,
  WorkflowPhase,
  WorkflowStep,
} from './types'

const PAGE_GENERATE_INTERVAL = 220
const PHASE_DURATION = 3000
const TOTAL_PAGES = OUTLINE_PAGES.length

function buildSteps(phase: WorkflowPhase, repairDetail?: string): WorkflowStep[] {
  const generateStatus =
    phase === 'idle'
      ? 'pending'
      : phase === 'generating'
        ? 'active'
        : 'done'

  const detectRepairStatus =
    phase === 'idle' || phase === 'generating' || phase === 'draft_ready'
      ? 'pending'
      : phase === 'detecting' || phase === 'repairing'
        ? 'active'
        : 'done'

  return [
    { id: 'generate', label: '生成 PPT', status: generateStatus },
    {
      id: 'detect-repair',
      label: '检测修复',
      status: detectRepairStatus,
      detail: repairDetail,
    },
  ]
}

function previewStatusFromPhase(phase: WorkflowPhase): PreviewStatus {
  switch (phase) {
    case 'generating':
      return 'generating'
    case 'draft_ready':
      return 'draft'
    case 'detecting':
      return 'detecting'
    case 'repairing':
      return 'repairing'
    case 'completed':
      return 'completed'
    default:
      return 'idle'
  }
}

export function usePptWorkflow(initialSlides: SlideData[]) {
  const [phase, setPhase] = useState<WorkflowPhase>('idle')
  const [slides, setSlides] = useState<SlideData[]>([])
  const [showSlides, setShowSlides] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const [repairDetail, setRepairDetail] = useState<string>()
  const [generatedCount, setGeneratedCount] = useState(0)
  const timersRef = useRef<number[]>([])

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

  const getOutlineSlideStatus = useCallback(
    (_pageId: number): SlideProcessStatus => {
      if (phase === 'generating') return 'generating'
      return 'done'
    },
    [phase],
  )

  const getSlideStatus = useCallback(
    (slideId: number): SlideProcessStatus => {
      if (phase === 'detecting' && DETECT_PAGE_ORDER.includes(slideId)) {
        return 'detecting'
      }
      if (phase === 'repairing' && REPAIR_PAGE_ORDER.includes(slideId)) {
        return 'repairing'
      }
      return 'done'
    },
    [phase],
  )

  const startRepairSequence = useCallback(() => {
    setPhase('detecting')
    setRepairDetail('正在进行爆版检测、对齐/留白检测…')
    appendMessage({
      id: `detect-${Date.now()}`,
      role: 'ai',
      content: '初稿已生成，正在执行检测修复…',
      type: 'progress',
    })

    addTimer(() => {
      setPhase('repairing')
      setRepairDetail('正在修复排版问题…')

      addTimer(() => {
        setSlides(
          initialSlides.map((slide) => ({ ...slide, needsRepair: false })),
        )
        setPhase('completed')
        setRepairDetail(undefined)
        appendMessage({
          id: `done-${Date.now()}`,
          role: 'ai',
          content:
            '检测修复已完成！PPT 已更新至最终版本，共修复 6 处排版问题（爆版 3 处、对齐/留白 3 处）。',
          type: 'success',
        })
      }, PHASE_DURATION)
    }, PHASE_DURATION)
  }, [addTimer, appendMessage, initialSlides])

  const startGenerate = useCallback(() => {
    if (phase !== 'idle' && phase !== 'completed') return

    clearTimers()
    setRepairDetail(undefined)
    setSlides([])
    setShowSlides(false)
    setGeneratedCount(0)
    setPhase('generating')

    appendMessage({
      id: `gen-${Date.now()}`,
      role: 'user',
      content: '直接开始生成 PPT',
      type: 'text',
    })

    appendMessage({
      id: `gen-progress-${Date.now()}`,
      role: 'ai',
      content: '正在根据方案生成 PPT 内容…',
      type: 'progress',
    })

    for (let i = 1; i <= TOTAL_PAGES; i++) {
      addTimer(() => setGeneratedCount(i), PAGE_GENERATE_INTERVAL * i)
    }

    addTimer(() => {
      setSlides(initialSlides)
      setShowSlides(true)
      setPhase('draft_ready')
      appendMessage({
        id: `draft-${Date.now()}`,
        role: 'ai',
        content:
          'PPT 初稿已生成！您现在可以预览全部 20 页内容，检测修复将在后台继续进行。',
        type: 'text',
      })
      addTimer(startRepairSequence, 800)
    }, PAGE_GENERATE_INTERVAL * TOTAL_PAGES + 500)
  }, [
    phase,
    clearTimers,
    appendMessage,
    addTimer,
    initialSlides,
    startRepairSequence,
  ])

  const stopGenerate = useCallback(() => {
    clearTimers()
    setPhase('idle')
    setGeneratedCount(0)
    setShowSlides(false)
    setSlides([])
  }, [clearTimers])

  const steps = buildSteps(phase, repairDetail)
  const previewStatus = previewStatusFromPhase(phase)
  const isGenerating = phase === 'generating'
  const isDetecting = phase === 'detecting'
  const isRepairing = phase === 'repairing'
  const isProcessing = isDetecting || isRepairing

  return {
    phase,
    slides,
    showSlides,
    messages,
    steps,
    previewStatus,
    repairDetail,
    generatedCount,
    totalPages: TOTAL_PAGES,
    detectTotal: DETECT_PAGE_ORDER.length,
    repairTotal: REPAIR_PAGE_ORDER.length,
    isGenerating,
    isDetecting,
    isRepairing,
    isProcessing,
    getOutlineSlideStatus,
    getSlideStatus,
    startGenerate,
    stopGenerate,
    canGenerate: phase === 'idle' || phase === 'completed',
  }
}
