import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { TEMPLATES } from '../../data/templates'
import {
  removeTemplateAttachment,
  templateToAttachment,
  upsertTemplateAttachment,
} from './templateAttachment'
import {
  detectFileKind,
  resolveInputPlaceholder,
  type AttachedFile,
  type StyleMode,
} from './types'

const DEFAULT_TEMPLATE_ID = 't1'

const DEMO_UPLOAD_FILES: AttachedFile[] = [
  {
    id: 'demo-sql',
    name: 'Result_分时段跑数.sql',
    size: 12954,
    kind: 'sql',
    source: 'upload',
  },
]

function buildInitialFiles(): AttachedFile[] {
  const defaultTemplate = TEMPLATES.find((t) => t.id === DEFAULT_TEMPLATE_ID)
  if (!defaultTemplate) return DEMO_UPLOAD_FILES
  return [templateToAttachment(defaultTemplate), ...DEMO_UPLOAD_FILES]
}

interface HomeCreationContextValue {
  selectedTemplateId: string | null
  attachedFiles: AttachedFile[]
  styleMode: StyleMode
  editorText: string
  isGenerating: boolean
  inputPlaceholder: string
  canGenerate: boolean
  selectTemplate: (templateId: string) => void
  clearTemplate: () => void
  removeFile: (id: string) => void
  addUploadedFiles: (files: FileList) => void
  setStyleMode: (mode: StyleMode) => void
  setEditorText: (text: string) => void
  generate: () => void
}

const HomeCreationContext = createContext<HomeCreationContextValue | null>(null)

export function HomeCreationProvider({ children }: { children: ReactNode }) {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(
    DEFAULT_TEMPLATE_ID,
  )
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>(buildInitialFiles)
  const [styleMode, setStyleMode] = useState<StyleMode>('professional')
  const [editorText, setEditorText] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const selectTemplate = useCallback((templateId: string) => {
    const template = TEMPLATES.find((t) => t.id === templateId)
    if (!template) return

    setSelectedTemplateId(templateId)
    setAttachedFiles((prev) => upsertTemplateAttachment(prev, template))
  }, [])

  const clearTemplate = useCallback(() => {
    setSelectedTemplateId(null)
    setAttachedFiles((prev) => removeTemplateAttachment(prev))
  }, [])

  const removeFile = useCallback((id: string) => {
    setAttachedFiles((prev) => {
      const removing = prev.find((f) => f.id === id)
      if (removing?.source === 'template') {
        setSelectedTemplateId(null)
      }
      return prev.filter((f) => f.id !== id)
    })
  }, [])

  const addUploadedFiles = useCallback((files: FileList) => {
    const uploaded: AttachedFile[] = Array.from(files).map((f) => ({
      id: `upload-${f.name}-${Date.now()}-${Math.random()}`,
      name: f.name,
      size: f.size,
      kind: detectFileKind(f.name),
      source: 'upload' as const,
    }))
    setAttachedFiles((prev) => [...prev, ...uploaded])
  }, [])

  const generate = useCallback(() => {
    if (!editorText.trim() && attachedFiles.length === 0) return
    setIsGenerating(true)
    setTimeout(() => setIsGenerating(false), 1800)
  }, [editorText, attachedFiles.length])

  const inputPlaceholder = useMemo(
    () => resolveInputPlaceholder(attachedFiles, selectedTemplateId),
    [attachedFiles, selectedTemplateId],
  )

  const canGenerate = editorText.trim().length > 0 || attachedFiles.length > 0

  const value = useMemo<HomeCreationContextValue>(
    () => ({
      selectedTemplateId,
      attachedFiles,
      styleMode,
      editorText,
      isGenerating,
      inputPlaceholder,
      canGenerate,
      selectTemplate,
      clearTemplate,
      removeFile,
      addUploadedFiles,
      setStyleMode,
      setEditorText,
      generate,
    }),
    [
      selectedTemplateId,
      attachedFiles,
      styleMode,
      editorText,
      isGenerating,
      inputPlaceholder,
      canGenerate,
      selectTemplate,
      clearTemplate,
      removeFile,
      addUploadedFiles,
      generate,
    ],
  )

  return (
    <HomeCreationContext.Provider value={value}>
      {children}
    </HomeCreationContext.Provider>
  )
}

export function useHomeCreation(): HomeCreationContextValue {
  const ctx = useContext(HomeCreationContext)
  if (!ctx) {
    throw new Error('useHomeCreation must be used within HomeCreationProvider')
  }
  return ctx
}
