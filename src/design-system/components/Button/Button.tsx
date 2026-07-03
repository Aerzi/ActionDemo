import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../utils/cn'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'pill'
  | 'ghost'
  | 'filter'
  | 'filter-active'
  | 'segment'
  | 'segment-active'

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'kd-btn--primary',
  secondary: 'kd-btn--secondary',
  pill: 'kd-btn--pill',
  ghost: 'kd-btn--ghost',
  filter: 'kd-btn--filter',
  'filter-active': 'kd-btn--filter kd-btn--filter-active',
  segment: 'kd-btn--segment',
  'segment-active': 'kd-btn--segment kd-btn--segment-active',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ variant = 'primary', className, children, ...props }, ref) {
    return (
      <button
        ref={ref}
        type="button"
        className={cn('kd-btn', VARIANT_CLASS[variant], className)}
        {...props}
      >
        {children}
      </button>
    )
  },
)
