import { Button, type ButtonVariant } from '../Button'

export interface SegmentedOption<T extends string> {
  value: T
  label: string
}

export interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  className?: string
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className,
}: SegmentedControlProps<T>) {
  return (
    <div className={className} role="radiogroup">
      {options.map((opt) => {
        const active = value === opt.value
        const variant: ButtonVariant = active ? 'segment-active' : 'segment'
        return (
          <Button
            key={opt.value}
            variant={variant}
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </Button>
        )
      })}
    </div>
  )
}
