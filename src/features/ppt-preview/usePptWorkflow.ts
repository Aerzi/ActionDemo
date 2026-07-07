import { useCallback, useEffect, useRef, useState } from 'react'
import { INITIAL_MESSAGES, REPAIR_PAGE_ORDER } from './mockData'
import type {
  ChatMessage,
  PreviewStatus,
  SlideData,
  WorkflowPhase,
  WorkflowStep,
} from './types'

const GENERATE_DURATION = 2800
const DETECT_DURATION = 2200
const REPAIR_PAGE_INTERVAL = 900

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
  const [repairingPages, setRepairingPages] = useState<number[]>([])
  const [repairedPages, setRepairedPages] = useState<number[]>([])
  const [repairDetail, setRepairDetail] = useState<string>()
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
      setRepairingPages([REPAIR_PAGE_ORDER[0]])
      setRepairDetail(`正在修复第 ${REPAIR_PAGE_ORDER[0]} 页…`)

      REPAIR_PAGE_ORDER.forEach((_, index) => {
        if (index === 0) return
        addTimer(() => {
          const batch = REPAIR_PAGE_ORDER.slice(0, index + 1)
          setRepairingPages(batch)
          const pageList = batch.map((p) => `第 ${p} 页`).join('、')
          setRepairDetail(`正在修复 ${pageList}…`)
        }, REPAIR_PAGE_INTERVAL * index)
      })

      const totalRepairTime = REPAIR_PAGE_INTERVAL * REPAIR_PAGE_ORDER.length

      addTimer(() => {
        setSlides(
          initialSlides.map((slide) => ({ ...slide, needsRepair: false })),
        )
        setRepairedPages(REPAIR_PAGE_ORDER)
        setRepairingPages([])
        setPhase('completed')
        setRepairDetail(undefined)
        appendMessage({
          id: `done-${Date.now()}`,
          role: 'ai',
          content:
            '检测修复已完成！PPT 已更新至最终版本，共修复 7 处排版问题（爆版 3 处、对齐/留白 4 处）。',
          type: 'success',
        })
      }, totalRepairTime + 400)
    }, DETECT_DURATION)
  }, [addTimer, appendMessage, initialSlides])

  const startGenerate = useCallback(() => {
    if (phase !== 'idle' && phase !== 'completed') return

    clearTimers()
    setRepairedPages([])
    setRepairingPages([])
    setRepairDetail(undefined)
    setShowSlides(false)
    setSlides([])
    setPhase('generating')

    appendMessage({
      id: `gen-${Date.now()}`,
      role: 'user',
      content: '确认方案，生成 PPT',
      type: 'text',
    })

    appendMessage({
      id: `gen-progress-${Date.now()}`,
      role: 'ai',
      content: '正在根据方案生成 PPT 内容…',
      type: 'progress',
    })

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
      addTimer(startRepairSequence, 600)
    }, GENERATE_DURATION)
  }, [
    phase,
    clearTimers,
    appendMessage,
    addTimer,
    initialSlides,
    startRepairSequence,
  ])

  const steps = buildSteps(phase, repairDetail)
  const previewStatus = previewStatusFromPhase(phase)
  const isGenerating = phase === 'generating'
  const isProcessing = phase === 'detecting' || phase === 'repairing'

  return {
    phase,
    slides,
    showSlides,
    messages,
    steps,
    previewStatus,
    repairingPages,
    repairedPages,
    repairDetail,
    isGenerating,
    isProcessing,
    startGenerate,
    canGenerate: phase === 'idle' || phase === 'completed',
  }
}
