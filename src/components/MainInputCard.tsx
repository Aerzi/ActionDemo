import { useRef } from 'react'
import { ChevronUp } from 'lucide-react'
import {
  Button,
  Card,
  DropdownMenu,
  FileChip,
  SegmentedControl,
} from '../design-system'
import { RichTextEditor } from './RichTextEditor'
import { CloudFileIcon, LocalFileIcon } from './icons'
import { STYLE_OPTIONS } from '../features/aippt/types'
import { useHomeCreation } from '../features/aippt/HomeCreationContext'
import { fileKindIcon } from '../features/aippt/fileKindIcon'

export function MainInputCard() {
  const {
    attachedFiles,
    styleMode,
    isGenerating,
    inputPlaceholder,
    canGenerate,
    removeFile,
    addUploadedFiles,
    setStyleMode,
    setEditorText,
    generate,
  } = useHomeCreation()

  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files) return
    addUploadedFiles(files)
    e.target.value = ''
  }

  return (
    <Card elevated className="w-full px-6 pb-5 pt-5">
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        multiple
        onChange={handleFileSelect}
      />

      <div className="min-h-[108px]">
        {attachedFiles.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {attachedFiles.map((file) => (
              <FileChip
                key={file.id}
                name={file.name}
                size={file.size}
                icon={fileKindIcon(file.kind)}
                onRemove={() => removeFile(file.id)}
              />
            ))}
          </div>
        )}

        <RichTextEditor
          placeholder={inputPlaceholder}
          onChange={(_html, text) => setEditorText(text)}
        />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <DropdownMenu
            items={[
              {
                key: 'cloud',
                label: '云端文件',
                icon: <CloudFileIcon />,
                onSelect: () => alert('打开云端文件选择器'),
              },
              {
                key: 'local',
                label: '本地文件',
                icon: <LocalFileIcon />,
                onSelect: () => fileInputRef.current?.click(),
              },
            ]}
            trigger={({ isOpen, toggle }) => (
              <Button variant="pill" onClick={toggle} aria-expanded={isOpen}>
                <span style={{ fontSize: 15, lineHeight: 1 }}>+</span>
                <span>上传文档</span>
                <ChevronUp
                  size={14}
                  style={{
                    color: 'var(--kd-color-icon-tertiary)',
                    transform: isOpen ? undefined : 'rotate(180deg)',
                    transition: 'var(--kd-all-transition)',
                  }}
                />
              </Button>
            )}
          />

          <SegmentedControl
            options={STYLE_OPTIONS}
            value={styleMode}
            onChange={setStyleMode}
          />
        </div>

        <Button
          variant="primary"
          disabled={!canGenerate || isGenerating}
          onClick={generate}
        >
          {isGenerating ? (
            <>
              <span className="kd-spinner" />
              生成中
            </>
          ) : (
            '立即生成'
          )}
        </Button>
      </div>
    </Card>
  )
}
