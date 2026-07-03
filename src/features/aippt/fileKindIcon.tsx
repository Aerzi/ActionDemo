import { FileTypeIcon } from '../../design-system'
import type { FileKind } from './types'

export function fileKindIcon(kind: FileKind) {
  return <FileTypeIcon variant={kind === 'other' ? 'doc' : kind} />
}
