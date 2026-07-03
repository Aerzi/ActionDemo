import type { Editor } from '@tiptap/react'
import { useEffect, useState } from 'react'
import { Bold, Italic, List, ListOrdered } from 'lucide-react'
import { cn } from '../design-system'

interface FormatToolbarProps {
  editor: Editor
}

export function FormatToolbar({ editor }: FormatToolbarProps) {
  const [, setTick] = useState(0)

  useEffect(() => {
    const update = () => setTick((t) => t + 1)
    editor.on('selectionUpdate', update)
    editor.on('transaction', update)
    return () => {
      editor.off('selectionUpdate', update)
      editor.off('transaction', update)
    }
  }, [editor])

  const btnClass = (active: boolean) =>
    cn('kd-format-toolbar__btn', active && 'kd-format-toolbar__btn--active')

  return (
    <div
      data-format-toolbar
      className="kd-format-toolbar"
      onMouseDown={(e) => e.preventDefault()}
    >
      <button
        type="button"
        className={btnClass(editor.isActive('bold'))}
        onMouseDown={(e) => {
          e.preventDefault()
          editor.chain().focus().toggleBold().run()
        }}
        title="加粗"
      >
        <Bold size={15} />
      </button>
      <button
        type="button"
        className={btnClass(editor.isActive('italic'))}
        onMouseDown={(e) => {
          e.preventDefault()
          editor.chain().focus().toggleItalic().run()
        }}
        title="斜体"
      >
        <Italic size={15} />
      </button>
      <div className="kd-format-toolbar__divider" />
      <button
        type="button"
        className={btnClass(editor.isActive('bulletList'))}
        onMouseDown={(e) => {
          e.preventDefault()
          editor.chain().focus().toggleBulletList().run()
        }}
        title="无序列表"
      >
        <List size={15} />
      </button>
      <button
        type="button"
        className={btnClass(editor.isActive('orderedList'))}
        onMouseDown={(e) => {
          e.preventDefault()
          editor.chain().focus().toggleOrderedList().run()
        }}
        title="有序列表"
      >
        <ListOrdered size={15} />
      </button>
    </div>
  )
}
