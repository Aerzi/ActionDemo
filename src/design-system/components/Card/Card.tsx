import { type HTMLAttributes, forwardRef } from 'react'
import { cn } from '../../utils/cn'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevated?: boolean
  interactive?: boolean
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { elevated, interactive, className, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        'kd-card',
        elevated && 'kd-card--elevated',
        interactive && 'kd-card--interactive',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
})
