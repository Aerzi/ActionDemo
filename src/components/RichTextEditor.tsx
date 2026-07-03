import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { useEffect, useRef, useState } from 'react'
import { FormatToolbar } from './FormatToolbar'

interface RichTextEditorProps {
  placeholder?: string
  onChange?: (html: string, text: string) => void
}

export function RichTextEditor({
  placeholder = '描述你想创作的 PPT 主题，或粘贴文档内容...',
  onChange,
}: RichTextEditorProps) {
  const [isFocused, setIsFocused] = useState(false)
  const placeholderRef = useRef(placeholder)
  placeholderRef.current = placeholder

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: false,
        codeBlock: false,
        blockquote: false,
        horizontalRule: false,
      }),
      Placeholder.configure({
        placeholder: () => placeholderRef.current,
      }),
    ],
    content: '',
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML(), editor.getText())
    },
    onFocus: () => setIsFocused(true),
    onBlur: ({ event }) => {
      const related = event.relatedTarget as HTMLElement | null
      if (related?.closest('[data-format-toolbar]')) return
      setIsFocused(false)
    },
  })

  // Re-render placeholder decoration when prop changes (no extensionManager access)
  useEffect(() => {
    if (!editor || editor.isDestroyed || !editor.view) return
    editor.view.dispatch(editor.state.tr)
  }, [editor, placeholder])

  return (
    <div className="kd-editor relative">
      {editor && isFocused && <FormatToolbar editor={editor} />}
      <EditorContent editor={editor} />
    </div>
  )
}
