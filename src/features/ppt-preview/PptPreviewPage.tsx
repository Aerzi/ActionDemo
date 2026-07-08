import {
  ArrowLeft,
  Grid3x3,
  HelpCircle,
  LayoutGrid,
  MoreHorizontal,
} from 'lucide-react'
import { AiSidePanel } from './AiSidePanel'
import { GeneratingSlideCard } from './GeneratingSlideCard'
import { OutlineStoryline } from './OutlineStoryline'
import { ProcessProgressBar, SlideProcessCard } from './SlideProcessCard'
import { PPT_TITLE, SLIDES } from './mockData'
import { OUTLINE_PAGES } from './outlineData'
import './ppt-preview.css'
import type { PreviewStatus, SlideData } from './types'
import { usePptWorkflow } from './usePptWorkflow'

function StatusBanner({
  status,
  repairDetail,
}: {
  status: PreviewStatus
  repairDetail?: string
}) {
  if (status === 'idle' || status === 'generating') return null

  const config = {
    draft: {
      label: '初稿已生成，可预览全部页面',
      className: 'ppt-status-banner--ready',
    },
    detecting: {
      label: repairDetail ?? '爆版检测、对齐/留白检测',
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

function SlideInner({ slide }: { slide: SlideData }) {
  return (
    <div className={`ppt-slide-inner ppt-slide-inner--${slide.template}`}>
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
    repairDetail,
    generatedCount,
    totalPages,
    detectTotal,
    repairTotal,
    isGenerating,
    isDetecting,
    isRepairing,
    getOutlineSlideStatus,
    getSlideStatus,
    startGenerate,
    stopGenerate,
    canGenerate,
  } = usePptWorkflow(SLIDES)

  const showStatus = previewStatus !== 'idle'
  const showWorkflow = phase !== 'idle'
  const showFab = showSlides && phase === 'completed'

  return (
    <div className="ppt-preview">
      <TopNav />

      <div className="ppt-body">
        <main className="ppt-workspace">
          {showStatus && (
            <StatusBanner status={previewStatus} repairDetail={repairDetail} />
          )}

          {isGenerating && (
            <div className="ppt-grid">
              {OUTLINE_PAGES.map((page) => (
                <GeneratingSlideCard
                  key={page.id}
                  page={page}
                  status={getOutlineSlideStatus(page.id)}
                />
              ))}
            </div>
          )}

          {!isGenerating && !showSlides && <OutlineStoryline />}

          {showSlides && !isGenerating && (
            <div className="ppt-grid">
              {slides.map((slide) => (
                <SlideProcessCard
                  key={slide.id}
                  slideId={slide.id}
                  status={getSlideStatus(slide.id)}
                >
                  <SlideInner slide={slide} />
                </SlideProcessCard>
              ))}
            </div>
          )}

          {showFab && <button type="button" className="ppt-fab">去编辑</button>}

          {isGenerating && (
            <ProcessProgressBar
              phase="generating"
              current={generatedCount}
              total={totalPages}
              onStop={stopGenerate}
            />
          )}
          {isDetecting && (
            <ProcessProgressBar
              phase="detecting"
              current={detectTotal}
              total={detectTotal}
            />
          )}
          {isRepairing && (
            <ProcessProgressBar
              phase="repairing"
              current={repairTotal}
              total={repairTotal}
            />
          )}
        </main>

        <AiSidePanel
          messages={messages}
          steps={steps}
          showWorkflow={showWorkflow}
          canGenerate={canGenerate}
          onGenerate={startGenerate}
        />
      </div>
    </div>
  )
}
