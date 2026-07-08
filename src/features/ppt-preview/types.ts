export type SlideProcessStatus = 'generating' | 'detecting' | 'repairing' | 'done'

export type WorkflowPhase = 'idle' | 'processing' | 'completed'
export type SlideTemplate =
  | 'title'
  | 'section'
  | 'kpi'
  | 'chart'
  | 'comparison'
  | 'image-text'

export interface SlideData {
  id: number
  template: SlideTemplate
  title: string
  subtitle?: string
  sectionNum?: string
  kpis?: { value: string; label: string }[]
  needsRepair?: boolean
}

export interface ChatMessage {
  id: string
  role: 'user' | 'ai'
  content?: string
  type?:
    | 'text'
    | 'file'
    | 'intent'
    | 'confirm'
    | 'thinking'
    | 'toolcall'
    | 'progress'
    | 'success'
  showFeedback?: boolean
  file?: { name: string; size: number }
  intent?: {
    goal: string
    audience: string
    pageScale: string
    notes: string
  }
  thinkingItems?: string[]
  toolcalls?: { tool: string; status: string }[]
}

export interface WorkflowStep {
  id: string
  label: string
  status: 'pending' | 'active' | 'done'
  detail?: string
}
