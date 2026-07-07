import { ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'
import { OUTLINE_NARRATIVE, OUTLINE_PAGES, type OutlinePage } from './outlineData'

function OutlinePageCard({ page }: { page: OutlinePage }) {
  return (
    <article className="ppt-outline-card">
      <div className="ppt-outline-card__header">
        <span className="ppt-outline-card__page">第 {page.id} 页</span>
        <span className={`ppt-outline-card__badge ppt-outline-card__badge--${page.type}`}>
          {page.typeLabel}
        </span>
      </div>

      <h3 className="ppt-outline-card__title">{page.title}</h3>

      {page.quote && page.type !== 'end' && (
        <blockquote className="ppt-outline-card__quote">{page.quote}</blockquote>
      )}

      {page.meta && <p className="ppt-outline-card__meta">{page.meta}</p>}
      {page.subtitle && <p className="ppt-outline-card__subtitle">{page.subtitle}</p>}

      {page.tocItems && (
        <ul className="ppt-outline-card__toc">
          {page.tocItems.map((item) => (
            <li key={item.highlight}>
              <span className="ppt-outline-card__toc-title">
                {item.rest}
                <strong>{item.highlight}</strong>
              </span>
              <span className="ppt-outline-card__toc-sub">{item.subtitle}</span>
            </li>
          ))}
        </ul>
      )}

      {page.imagePrompt && (
        <div className="ppt-outline-card__image-prompt">
          <span className="ppt-outline-card__image-label">配图描述</span>
          {page.imagePrompt}
        </div>
      )}

      {page.kpi && <p className="ppt-outline-card__kpi">{page.kpi}</p>}

      {page.bullets && (
        <ul className="ppt-outline-card__bullets">
          {page.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {page.sections?.map((section) => (
        <div key={section.title} className="ppt-outline-card__section">
          <h4>{section.title}</h4>
          <ul>
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}

      {page.tables?.map((table, i) => (
        <table key={i} className="ppt-outline-card__table">
          <thead>
            <tr>
              {table.headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ))}

      {page.type === 'end' && page.quote && (
        <blockquote className="ppt-outline-card__quote ppt-outline-card__quote--end">
          {page.quote}
        </blockquote>
      )}

      <footer className="ppt-outline-card__footer">
        <span className="ppt-outline-card__footer-label">叙事逻辑</span>
        {page.narrativeLogic}
      </footer>
    </article>
  )
}

export function OutlineStoryline() {
  const [expanded, setExpanded] = useState(true)

  return (
    <div className="ppt-outline">
      <div className="ppt-outline__toolbar">
        <h2 className="ppt-outline__heading">大纲故事线</h2>
        <button
          type="button"
          className="ppt-outline__toggle"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? '收起' : '展开'}
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {expanded && (
        <>
          <div className="ppt-outline__narrative">
            <div className="ppt-outline__flow">{OUTLINE_NARRATIVE.flow}</div>
            <p className="ppt-outline__logic">{OUTLINE_NARRATIVE.logic}</p>
            <span className="ppt-outline__tag">{OUTLINE_NARRATIVE.tag}</span>

            <div className="ppt-outline__chapters">
              {OUTLINE_NARRATIVE.chapters.map((ch) => (
                <div key={ch.title} className="ppt-outline__chapter">
                  <strong>{ch.title}</strong>
                  <span>{ch.subtitle}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ppt-outline__list">
            {OUTLINE_PAGES.map((page) => (
              <OutlinePageCard key={page.id} page={page} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
