export type FileKind = 'ppt' | 'sql' | 'doc' | 'other'

export type AttachmentSource = 'upload' | 'template'

export interface AttachedFile {
  id: string
  name: string
  size: number
  kind: FileKind
  source: AttachmentSource
  /** Present when source === 'template' */
  templateId?: string
}

export type StyleMode = 'professional' | 'creative' | 'classic'

export const STYLE_OPTIONS = [
  { value: 'professional' as const, label: '专业' },
  { value: 'creative' as const, label: '创意' },
  { value: 'classic' as const, label: '经典' },
]

export function detectFileKind(name: string): FileKind {
  const lower = name.toLowerCase()
  if (lower.endsWith('.ppt') || lower.endsWith('.pptx')) return 'ppt'
  if (lower.endsWith('.sql')) return 'sql'
  if (lower.endsWith('.doc') || lower.endsWith('.docx') || lower.endsWith('.pdf'))
    return 'doc'
  return 'other'
}

/** Resolve editor placeholder from current attachments & template selection. */
export function resolveInputPlaceholder(
  files: AttachedFile[],
  selectedTemplateId: string | null,
): string {
  if (files.length === 0) {
    return '描述你想创作的 PPT 主题，或粘贴文档内容...'
  }

  const hasTemplate = selectedTemplateId !== null
  const hasDocument = files.some(
    (f) => f.source === 'upload' || (f.source === 'template' && f.kind !== 'ppt'),
  )
  const hasUpload = files.some((f) => f.source === 'upload')

  if (hasTemplate && hasUpload) return '基于模板和文档生成 PPT'
  if (hasTemplate && !hasUpload) return '基于模板生成 PPT'
  if (hasDocument || hasUpload) return '基于文档生成 PPT'

  return '描述你想创作的 PPT 主题，或粘贴文档内容...'
}
