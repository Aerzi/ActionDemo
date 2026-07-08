import type { OutlinePage } from './outlineData'
import { SlideProcessCard } from './SlideProcessCard'
import type { SlideProcessStatus } from './types'

export function GeneratingSlideContent({ page }: { page: OutlinePage }) {
  if (page.type === 'title' || page.type === 'end') {
    return (
      <div className="ppt-gen-inner ppt-gen-inner--title">
        <div className="ppt-gen-inner__title">{page.title}</div>
        {page.meta && <div className="ppt-gen-inner__meta">{page.meta}</div>}
        {page.subtitle && (
          <div className="ppt-gen-inner__subtitle">{page.subtitle}</div>
        )}
        {page.quote && page.type === 'end' && (
          <div className="ppt-gen-inner__quote">{page.quote}</div>
        )}
      </div>
    )
  }

  if (page.type === 'toc') {
    return (
      <div className="ppt-gen-inner ppt-gen-inner--content">
        <div className="ppt-gen-inner__heading">{page.title}</div>
        <ul className="ppt-gen-inner__toc">
          {page.tocItems?.map((item) => (
            <li key={item.highlight}>
              {item.rest}
              <strong>{item.highlight}</strong> — {item.subtitle}
            </li>
          ))}
        </ul>
      </div>
    )
  }

  if (page.type === 'chapter') {
    return (
      <div className="ppt-gen-inner ppt-gen-inner--chapter">
        {page.quote && <div className="ppt-gen-inner__quote">{page.quote}</div>}
        <div className="ppt-gen-inner__title">{page.title}</div>
        {page.subtitle && (
          <div className="ppt-gen-inner__subtitle">{page.subtitle}</div>
        )}
      </div>
    )
  }

  return (
    <div className="ppt-gen-inner ppt-gen-inner--content">
      <div className="ppt-gen-inner__heading">{page.title}</div>
      {page.kpi && <div className="ppt-gen-inner__kpi">{page.kpi}</div>}
      {page.subtitle && (
        <div className="ppt-gen-inner__body">{page.subtitle}</div>
      )}
      {page.bullets && (
        <ul className="ppt-gen-inner__bullets">
          {page.bullets.slice(0, 3).map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
      {page.tables && (
        <div className="ppt-gen-inner__table">
          {page.tables[0].rows.slice(0, 3).map((row, i) => (
            <div key={i} className="ppt-gen-inner__table-row">
              {row.join(' · ')}
            </div>
          ))}
        </div>
      )}
      {page.sections && (
        <div className="ppt-gen-inner__sections">
          {page.sections.slice(0, 2).map((s) => (
            <div key={s.title} className="ppt-gen-inner__section">
              <strong>{s.title}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function GeneratingSlideCard({
  page,
  status,
}: {
  page: OutlinePage
  status: SlideProcessStatus
}) {
  return (
    <SlideProcessCard slideId={page.id} status={status}>
      <GeneratingSlideContent page={page} />
    </SlideProcessCard>
  )
}
