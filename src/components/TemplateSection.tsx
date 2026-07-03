import { useState } from 'react'
import { Button } from '../design-system'
import { CATEGORIES, TEMPLATES, type TemplateItem } from '../data/templates'
import { useHomeCreation } from '../features/aippt/HomeCreationContext'
import { CheckBadge, EnterpriseIcon } from './icons'

function TemplatePreview({ template }: { template: TemplateItem }) {
  const [c1, c2, c3] = template.colors
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-lg"
      style={{ background: 'var(--kd-color-fill-light)' }}
    >
      <div
        className="absolute inset-x-3 top-2 bottom-4 rounded-md"
        style={{ background: `linear-gradient(135deg, ${c3}, ${c2}40)` }}
      />
      <div
        className="absolute inset-x-2 top-1 bottom-5 rounded-md"
        style={{ background: `linear-gradient(160deg, ${c2}30, ${c1}20)` }}
      />
      <div
        className="absolute inset-0 flex flex-col justify-end rounded-lg p-3"
        style={{ background: `linear-gradient(160deg, ${c1}, ${c2})` }}
      >
        <div className="mb-1.5 h-1 w-8 rounded-full bg-white/40" />
        <div className="h-1 w-14 rounded-full bg-white/25" />
        <div className="mt-2 h-1 w-10 rounded-full bg-white/20" />
      </div>
    </div>
  )
}

interface TemplateCardProps {
  template: TemplateItem
  selected: boolean
  onSelect: (id: string) => void
}

function TemplateCard({ template, selected, onSelect }: TemplateCardProps) {
  return (
    <button
      type="button"
      className={`kd-template-card${selected ? ' kd-template-card--selected' : ''}`}
      onClick={() => onSelect(template.id)}
      aria-pressed={selected}
    >
      <div className="kd-template-card__preview">
        <TemplatePreview template={template} />
        {selected && (
          <div className="kd-template-card__badge">
            <CheckBadge />
          </div>
        )}
      </div>
      <p className="kd-template-card__title">{template.title}</p>
    </button>
  )
}

export function TemplateSection() {
  const { selectedTemplateId, selectTemplate } = useHomeCreation()
  const [activeCategory, setActiveCategory] = useState('精品推荐')

  const filtered =
    activeCategory === '精品推荐'
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.category === activeCategory)

  const displayTemplates = filtered.length > 0 ? filtered : TEMPLATES

  return (
    <>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="kd-section-title">选择模板创作</h2>
        <Button variant="ghost" className="!gap-1.5 !text-[length:var(--kd-font-size-sub-base)]">
          <EnterpriseIcon />
          企业模板
        </Button>
      </div>

      <div className="kd-scrollbar-hide mb-6 flex items-center gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? 'filter-active' : 'filter'}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {displayTemplates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            selected={selectedTemplateId === template.id}
            onSelect={selectTemplate}
          />
        ))}
      </div>
    </>
  )
}
