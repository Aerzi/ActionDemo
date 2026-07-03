import { useRef } from 'react'
import {
  Button,
  Card,
  DropdownMenu,
  FileChip,
  SegmentedControl,
  UploadFileButton,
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
    <Card className="kd-card--input w-full">
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        multiple
        onChange={handleFileSelect}
      />

      <div className="kd-input-card__body kd-scrollbar">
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
          onChange={setEditorText}
        />
      </div>

      <div className="kd-input-card__toolbar">
        <div className="kd-input-card__toolbar-left">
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
              <UploadFileButton isOpen={isOpen} onClick={toggle} />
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
