import { type ReactNode, useRef } from 'react'
import { useClickOutside } from '../../hooks/useClickOutside'
import { useDisclosure } from '../../hooks/useDisclosure'
import { cn } from '../../utils/cn'

export interface DropdownItem {
  key: string
  label: string
  icon?: ReactNode
  onSelect: () => void
}

export interface DropdownMenuProps {
  trigger: (props: { isOpen: boolean; toggle: () => void }) => ReactNode
  items: DropdownItem[]
  placement?: 'top-start' | 'top-end'
  className?: string
}

export function DropdownMenu({
  trigger,
  items,
  placement = 'top-start',
  className,
}: DropdownMenuProps) {
  const { isOpen, toggle, close } = useDisclosure()
  const containerRef = useRef<HTMLDivElement>(null)

  useClickOutside(containerRef, close, isOpen)

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      {trigger({ isOpen, toggle })}

      {isOpen && (
        <div
          className={cn(
            'kd-dropdown',
            placement === 'top-start' && 'bottom-[calc(100%+8px)] left-0',
            placement === 'top-end' && 'bottom-[calc(100%+8px)] right-0',
            'absolute',
          )}
          role="menu"
        >
          {items.map((item) => (
            <button
              key={item.key}
              type="button"
              role="menuitem"
              className="kd-dropdown__item"
              onClick={() => {
                item.onSelect()
                close()
              }}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
