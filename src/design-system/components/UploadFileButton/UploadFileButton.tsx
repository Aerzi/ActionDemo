import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { IconArrowDownS, IconCrossPlus } from '../../icons/kdesign'
import { cn } from '../../utils/cn'

export interface UploadFileButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  isOpen?: boolean
}

export const UploadFileButton = forwardRef<
  HTMLButtonElement,
  UploadFileButtonProps
>(function UploadFileButton(
  { isOpen = false, className, children = '上传文档', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className={cn('kd-btn kd-btn--secondary kd-btn--large kd-upload-btn', className)}
      aria-expanded={isOpen}
      {...props}
    >
      <span className="kd-btn__icon kd-btn__icon--primary" aria-hidden>
        <IconCrossPlus />
      </span>
      <span className="kd-btn__label">{children}</span>
      <span
        className={cn(
          'kd-btn__icon kd-btn__icon--secondary kd-btn__icon--arrow',
          isOpen && 'is-open',
        )}
        aria-hidden
      >
        <IconArrowDownS />
      </span>
    </button>
  )
})
