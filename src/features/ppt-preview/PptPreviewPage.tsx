import {
  ArrowLeft,
  Grid3x3,
  HelpCircle,
  LayoutGrid,
  MoreHorizontal,
} from 'lucide-react'
import { AiSidePanel } from './AiSidePanel'
import { GeneratingSlideContent } from './GeneratingSlideCard'
import { OutlineStoryline } from './OutlineStoryline'
import { ProcessProgressBar, SlideProcessCard } from './SlideProcessCard'
import { PPT_TITLE, SLIDES } from './mockData'
import { OUTLINE_PAGES } from './outlineData'
import './ppt-preview.css'
import type { SlideData } from './types'
import { usePptWorkflow } from './usePptWorkflow'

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

function SlidePendingContent({ slide }: { slide: SlideData }) {
  const page = OUTLINE_PAGES.find((item) => item.id === slide.id)
  if (page) return <GeneratingSlideContent page={page} />

  return (
    <div className="ppt-gen-inner ppt-gen-inner--title">
      <div className="ppt-gen-inner__title">{slide.title}</div>
      {slide.subtitle && (
        <div className="ppt-gen-inner__subtitle">{slide.subtitle}</div>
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
    messages,
    steps,
    detectRepairLogs,
    isDetectRepairActive,
    generatedCount,
    totalPages,
    isGenerating,
    isProcessing,
    getSlideStatus,
    isSlideRevealed,
    startGenerate,
    stopGenerate,
    canGenerate,
  } = usePptWorkflow(SLIDES)

  const showWorkflow = phase !== 'idle'
  const showGrid = isProcessing || phase === 'completed'
  const showFab = phase === 'completed'

  return (
    <div className="ppt-preview">
      <TopNav />

      <div className="ppt-body">
        <main className="ppt-workspace">
          {showGrid && (
            <div className="ppt-grid">
              {slides.map((slide) => (
                <SlideProcessCard
                  key={slide.id}
                  slideId={slide.id}
                  status={getSlideStatus(slide.id)}
                >
                  {isSlideRevealed(slide.id) ? (
                    <SlideInner slide={slide} />
                  ) : (
                    <SlidePendingContent slide={slide} />
                  )}
                </SlideProcessCard>
              ))}
            </div>
          )}

          {phase === 'idle' && <OutlineStoryline />}

          {showFab && <button type="button" className="ppt-fab">去编辑</button>}

          {isGenerating && (
            <ProcessProgressBar
              current={generatedCount}
              total={totalPages}
              onStop={stopGenerate}
            />
          )}
        </main>

        <AiSidePanel
          messages={messages}
          steps={steps}
          detectRepairLogs={detectRepairLogs}
          isGenerating={isGenerating}
          isDetectRepairActive={isDetectRepairActive}
          showWorkflow={showWorkflow}
          canGenerate={canGenerate}
          onGenerate={startGenerate}
        />
      </div>
    </div>
  )
}
