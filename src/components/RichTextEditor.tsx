import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from 'react'
import { highlightMarkdownOutline } from '../utils/markdownHighlight'

interface RichTextEditorProps {
  placeholder?: string
  onChange?: (text: string) => void
}

export function RichTextEditor({
  placeholder = '描述你想创作的 PPT 主题，或粘贴文档内容...',
  onChange,
}: RichTextEditorProps) {
  const [value, setValue] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const highlightRef = useRef<HTMLPreElement>(null)

  const syncScroll = useCallback(() => {
    if (!textareaRef.current || !highlightRef.current) return
    highlightRef.current.scrollTop = textareaRef.current.scrollTop
    highlightRef.current.scrollLeft = textareaRef.current.scrollLeft
  }, [])

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    const next = e.target.value
    setValue(next)
    onChange?.(next)
    syncScroll()
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Tab') {
      e.preventDefault()
      const el = textareaRef.current
      if (!el) return
      const start = el.selectionStart
      const end = el.selectionEnd
      const next = `${value.slice(0, start)}  ${value.slice(end)}`
      setValue(next)
      onChange?.(next)
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 2
      })
    }
  }

  // Auto-grow height
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.max(48, el.scrollHeight)}px`
    syncScroll()
  }, [value, syncScroll])

  const showPlaceholder = !value && !isFocused

  return (
    <div className="kd-outline-editor">
      <pre
        ref={highlightRef}
        className="kd-outline-editor__highlight"
        aria-hidden
      >
        <code
          dangerouslySetInnerHTML={{
            __html: `${highlightMarkdownOutline(value)}\n`,
          }}
        />
      </pre>

      {showPlaceholder && (
        <div className="kd-outline-editor__placeholder">{placeholder}</div>
      )}

      <textarea
        ref={textareaRef}
        className="kd-outline-editor__input"
        value={value}
        spellCheck={false}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onScroll={syncScroll}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </div>
  )
}
