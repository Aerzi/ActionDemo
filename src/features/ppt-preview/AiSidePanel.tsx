import {
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Copy,
  Settings2,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react'
import { useState } from 'react'
import { SUGGESTION_CHIPS } from './mockData'
import { DetectRepairLogPanel } from './DetectRepairLogPanel'
import type { DetectRepairLogEntry } from './detectRepairLog'
import { ToolcallCard } from './ToolcallCard'
import type { ChatMessage, WorkflowStep } from './types'

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function WorkflowProgress({ steps }: { steps: WorkflowStep[] }) {
  return (
    <div className="ppt-workflow">
      <div className="ppt-workflow__steps">
        {steps.map((step, i) => (
          <div
            key={step.id}
            className={`ppt-workflow__step ppt-workflow__step--${step.status}`}
          >
            <div className="ppt-workflow__dot">
              {step.status === 'done' ? '✓' : i + 1}
            </div>
            <div className="ppt-workflow__label">{step.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ThinkingBlock({ items }: { items: string[] }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="ppt-thinking">
      <button
        type="button"
        className="ppt-thinking__toggle"
        onClick={() => setOpen((v) => !v)}
      >
        <Settings2 size={14} className="ppt-thinking__icon" />
        <span>已完成思考</span>
        {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
      </button>
      {open && (
        <ul className="ppt-thinking__list">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

function ChatItem({ message }: { message: ChatMessage }) {
  if (message.type === 'file' && message.file) {
    return (
      <div className="ppt-chat__item ppt-chat__item--user">
        <div className="ppt-file-card">
          <div className="ppt-file-card__icon">W</div>
          <div className="ppt-file-card__info">
            <div className="ppt-file-card__name">{message.file.name}</div>
            <div className="ppt-file-card__size">
              {formatFileSize(message.file.size)}
            </div>
          </div>
        </div>
        <button type="button" className="ppt-doc-gen-btn">
          基于文档生成 PPT
        </button>
      </div>
    )
  }

  if (message.type === 'intent' && message.intent) {
    return (
      <div className="ppt-chat__item ppt-chat__item--ai">
        <div className="ppt-intent-card">
          <div className="ppt-intent-card__title">请确认创作意图</div>
          <div className="ppt-intent-card__row">
            <span className="ppt-intent-card__label">1. 制作目标：</span>
            {message.intent.goal}
          </div>
          <div className="ppt-intent-card__row">
            <span className="ppt-intent-card__label">2. 目标受众：</span>
            {message.intent.audience}
          </div>
          <div className="ppt-intent-card__row">
            <span className="ppt-intent-card__label">3. 页数规模：</span>
            {message.intent.pageScale}
          </div>
          <div className="ppt-intent-card__row">
            <span className="ppt-intent-card__label">4. 补充说明：</span>
            {message.intent.notes}
          </div>
        </div>
      </div>
    )
  }

  if (message.type === 'confirm') {
    return (
      <div className="ppt-chat__item ppt-chat__item--user">
        <span className="ppt-confirm-pill">{message.content}</span>
      </div>
    )
  }

  if (message.type === 'thinking' && message.thinkingItems) {
    return (
      <div className="ppt-chat__item ppt-chat__item--ai">
        <ThinkingBlock items={message.thinkingItems} />
      </div>
    )
  }

  if (message.type === 'toolcall' && message.toolcalls) {
    return (
      <div className="ppt-chat__item ppt-chat__item--ai">
        <ToolcallCard toolcalls={message.toolcalls} />
      </div>
    )
  }

  const bubbleClass =
    message.role === 'user'
      ? 'ppt-chat__bubble ppt-chat__bubble--user'
      : message.type === 'progress'
        ? 'ppt-chat__bubble ppt-chat__bubble--progress'
        : message.type === 'success'
          ? 'ppt-chat__bubble ppt-chat__bubble--success'
          : 'ppt-chat__bubble ppt-chat__bubble--ai'

  return (
    <div
      className={`ppt-chat__item ${message.role === 'user' ? 'ppt-chat__item--user' : 'ppt-chat__item--ai'}`}
    >
      <div className={bubbleClass}>{message.content}</div>
      {message.showFeedback && (
        <div className="ppt-feedback">
          <button type="button" className="ppt-feedback__btn" aria-label="复制">
            <Copy size={14} />
          </button>
          <button type="button" className="ppt-feedback__btn" aria-label="点赞">
            <ThumbsUp size={14} />
          </button>
          <button type="button" className="ppt-feedback__btn" aria-label="点踩">
            <ThumbsDown size={14} />
          </button>
        </div>
      )}
    </div>
  )
}

export interface AiSidePanelProps {
  messages: ChatMessage[]
  steps: WorkflowStep[]
  detectRepairLogs: DetectRepairLogEntry[]
  isGenerating: boolean
  isDetectRepairActive: boolean
  showWorkflow: boolean
  canGenerate: boolean
  onGenerate: () => void
}

export function AiSidePanel({
  messages,
  steps,
  detectRepairLogs,
  isGenerating,
  isDetectRepairActive,
  showWorkflow,
  canGenerate,
  onGenerate,
}: AiSidePanelProps) {
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return
    if (input.includes('生成') && canGenerate) {
      onGenerate()
    }
    setInput('')
  }

  const handleChip = (chip: string) => {
    if (chip.includes('生成 PPT') && canGenerate) {
      onGenerate()
    }
  }

  return (
    <aside className="ppt-ai-panel">
      <div className="ppt-ai-panel__header">
        <div className="ppt-ai-panel__title">与 AI 一起创作</div>
        <div className="ppt-ai-panel__subtitle">内容由 AI 生成</div>
      </div>

      {showWorkflow && <WorkflowProgress steps={steps} />}

      <div className="ppt-chat">
        {messages.map((msg) => (
          <ChatItem key={msg.id} message={msg} />
        ))}
        {detectRepairLogs.length > 0 && (
          <div className="ppt-chat__item ppt-chat__item--ai">
            <DetectRepairLogPanel
              logs={detectRepairLogs}
              isGenerating={isGenerating}
              isDetectRepairActive={isDetectRepairActive}
            />
          </div>
        )}
      </div>

      <div className="ppt-ai-panel__composer">
        <div className="ppt-suggestions">
          {SUGGESTION_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              className="ppt-suggestion-chip"
              onClick={() => handleChip(chip)}
            >
              {chip}
              <ChevronRight size={12} />
            </button>
          ))}
        </div>
        <div className="ppt-input-box">
          <input
            type="text"
            className="ppt-input-box__field"
            placeholder="输入你的创作要求"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend()
            }}
          />
          <button
            type="button"
            className="ppt-input-box__send"
            aria-label="发送"
            onClick={handleSend}
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </aside>
  )
}
