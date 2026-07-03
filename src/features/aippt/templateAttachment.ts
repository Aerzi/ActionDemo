import type { TemplateItem } from '../../data/templates'
import type { AttachedFile } from './types'

/** Mock file size for template attachments (bytes). */
const TEMPLATE_FILE_SIZE = 24 * 1024

export function templateToAttachment(template: TemplateItem): AttachedFile {
  return {
    id: `template-${template.id}`,
    name: template.title,
    size: TEMPLATE_FILE_SIZE,
    kind: 'ppt',
    source: 'template',
    templateId: template.id,
  }
}

export function upsertTemplateAttachment(
  files: AttachedFile[],
  template: TemplateItem,
): AttachedFile[] {
  const withoutTemplate = files.filter((f) => f.source !== 'template')
  return [templateToAttachment(template), ...withoutTemplate]
}

export function removeTemplateAttachment(files: AttachedFile[]): AttachedFile[] {
  return files.filter((f) => f.source !== 'template')
}
