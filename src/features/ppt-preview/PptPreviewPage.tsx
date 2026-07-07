import {
  ArrowLeft,
  Grid3x3,
  HelpCircle,
  LayoutGrid,
  MoreHorizontal,
} from 'lucide-react'
import { OutlineStoryline } from './OutlineStoryline'
import { PPT_TITLE, SLIDES } from './mockData'
import './ppt-preview.css'
import type { ChatMessage, PreviewStatus, SlideData, WorkflowStep } from './types'
import { usePptWorkflow } from './usePptWorkflow'

function StatusBanner({
  status,
  repairDetail,
}: {
  status: PreviewStatus
  repairDetail?: string
}) {
  if (status === 'idle') return null

  const config = {
    generating: { label: '生成中', className: 'ppt-status-banner--generating' },
    draft: {
      label: '初稿已生成，可预览全部页面',
      className: 'ppt-status-banner--ready',
    },
    detecting: {
      label: '爆版检测、对齐/留白检测',
      className: 'ppt-status-banner--detecting',
    },
    repairing: {
      label: repairDetail ?? '修复中',
      className: 'ppt-status-banner--repairing',
    },
    completed: {
      label: '修复完成，PPT 已更新至最终版本',
      className: 'ppt-status-banner--ready',
    },
  } as const

  const current = config[status as keyof typeof config]
  if (!current) return null

  return (
    <div className={`ppt-status-banner ${current.className}`}>
      <span className="ppt-status-banner__dot" />
      <span>{current.label}</span>
    </div>
  )
}

function SlideInner({
  slide,
  isDraft,
}: {
  slide: SlideData
  isDraft: boolean
}) {
  const broken = isDraft && slide.needsRepair

  return (
    <div
      className={`ppt-slide-inner ppt-slide-inner--${slide.template}${broken ? ' ppt-slide-inner--draft-broken' : ''}`}
    >
      {slide.sectionNum && (
        <div className="ppt-slide-inner__section-num">{slide.sectionNum}</div>
      )}
      <div className="ppt-slide-inner__title">{slide.title}</div>
      {slide.subtitle && (
        <div className="ppt-slide-inner__subtitle">{slide.subtitle}</div>
      )}

      {slide.kpis && (
        <div className="ppt-slide-inner__kpis">
          {slide.kpis.map((kpi) => (
            <div key={kpi.label} className="ppt-slide-inner__kpi">
              <div className="ppt-slide-inner__kpi-value">{kpi.value}</div>
              <div className="ppt-slide-inner__kpi-label">{kpi.label}</div>
            </div>
          ))}
        </div>
      )}

      {slide.template === 'chart' && (
        <div className="ppt-slide-inner__chart-bars">
          {[65, 45, 80, 55, 70, 40].map((h, i) => (
            <div
              key={i}
              className="ppt-slide-inner__bar"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      )}

      {slide.template === 'comparison' && (
        <div className="ppt-slide-inner__grid-2x2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="ppt-slide-inner__grid-cell" />
          ))}
        </div>
      )}
    </div>
  )
}

function SlideThumbnail({
  slide,
  isDraft,
  isRepairing,
  isRepaired,
}: {
  slide: SlideData
  isDraft: boolean
  isRepairing: boolean
  isRepaired: boolean
}) {
  const thumbClass = [
    'ppt-slide-thumb',
    isDraft && slide.needsRepair ? 'ppt-slide-thumb--needs-repair' : '',
    isRepairing ? 'ppt-slide-thumb--repairing' : '',
    isRepaired ? 'ppt-slide-thumb--repaired' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="ppt-slide-card">
      <div className={thumbClass}>
        {isRepairing && (
          <span className="ppt-slide-badge ppt-slide-badge--repair">修复中</span>
        )}
        {isRepaired && (
          <span className="ppt-slide-badge ppt-slide-badge--fixed">已修复</span>
        )}
        <SlideInner slide={slide} isDraft={isDraft} />
      </div>
      <div className="ppt-slide-label">第{slide.id}页</div>
    </div>
  )
}

function WorkflowProgress({ steps }: { steps: WorkflowStep[] }) {
  const activeDetail = steps.find((s) => s.status === 'active')?.detail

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
      {activeDetail && (
        <div className="ppt-workflow__detail">{activeDetail}</div>
      )}
    </div>
  )
}

function ChatBubble({ message }: { message: ChatMessage }) {
  if (message.type === 'config' && message.config) {
    return (
      <div className="ppt-chat__bubble ppt-chat__bubble--ai">
        {message.content}
        <div className="ppt-config-card">
          <div className="ppt-config-card__row">
            <div className="ppt-config-card__label">制作目标</div>
            <div className="ppt-config-card__value">{message.config.goal}</div>
          </div>
          <div className="ppt-config-card__row">
            <div className="ppt-config-card__label">目标受众</div>
            <div className="ppt-config-card__value">
              {message.config.audience}
            </div>
          </div>
          <div className="ppt-config-card__row">
            <div className="ppt-config-card__label">主要框架</div>
            <ul className="ppt-config-card__list">
              {message.config.framework.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }

  const typeClass =
    message.type === 'progress'
      ? 'ppt-chat__bubble--progress'
      : message.type === 'success'
        ? 'ppt-chat__bubble--success'
        : 'ppt-chat__bubble--ai'

  const bubbleClass =
    message.role === 'user' ? 'ppt-chat__bubble--user' : typeClass

  return <div className={`ppt-chat__bubble ${bubbleClass}`}>{message.content}</div>
}

function TopNav() {
  return (
    <header className="ppt-topnav">
      <div className="ppt-topnav__left">
        <button type="button" className="ppt-topnav__back" aria-label="返回">
          <ArrowLeft size={18} />
        </button>
      </div>
      <div className="ppt-topnav__title">{PPT_TITLE}</div>
      <div className="ppt-topnav__right">
        <button type="button" className="ppt-topnav__icon-btn" aria-label="网格视图">
          <Grid3x3 size={16} />
        </button>
        <button type="button" className="ppt-topnav__icon-btn" aria-label="布局">
          <LayoutGrid size={16} />
        </button>
        <button type="button" className="ppt-topnav__icon-btn" aria-label="帮助">
          <HelpCircle size={16} />
        </button>
        <button type="button" className="ppt-topnav__icon-btn" aria-label="更多">
          <MoreHorizontal size={16} />
        </button>
        <div className="ppt-topnav__avatar" />
      </div>
    </header>
  )
}

export function PptPreviewPage() {
  const {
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
    startGenerate,
    canGenerate,
  } = usePptWorkflow(SLIDES)

  const isDraft = phase === 'draft_ready' || phase === 'detecting' || phase === 'repairing'
  const showStatus = previewStatus !== 'idle'

  return (
    <div className="ppt-preview">
      <TopNav />

      <div className="ppt-body">
        <main className="ppt-workspace">
          {showStatus && (
            <StatusBanner status={previewStatus} repairDetail={repairDetail} />
          )}

          {isGenerating && (
            <div className="ppt-skeleton-grid">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="ppt-skeleton-card" />
              ))}
            </div>
          )}

          {!isGenerating && !showSlides && <OutlineStoryline />}

          {showSlides && !isGenerating && (
            <div className="ppt-grid">
              {slides.map((slide) => (
                <SlideThumbnail
                  key={slide.id}
                  slide={slide}
                  isDraft={isDraft && !!slide.needsRepair}
                  isRepairing={repairingPages.includes(slide.id)}
                  isRepaired={repairedPages.includes(slide.id)}
                />
              ))}
            </div>
          )}

          {showSlides && <button type="button" className="ppt-fab">去编辑</button>}
        </main>

        <aside className="ppt-ai-panel">
          <div className="ppt-ai-panel__header">
            <div className="ppt-ai-panel__title">与 AI 一起创作</div>
            <div className="ppt-ai-panel__subtitle">Powered by 文心一言</div>
          </div>

          <WorkflowProgress steps={steps} />

          <div className="ppt-chat">
            {messages.map((msg) => (
              <ChatBubble key={msg.id} message={msg} />
            ))}
          </div>

          <div className="ppt-ai-panel__footer">
            <button
              type="button"
              className="ppt-generate-btn"
              onClick={startGenerate}
              disabled={!canGenerate}
            >
              {phase === 'completed' ? '重新生成 PPT' : '生成 PPT'}
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
