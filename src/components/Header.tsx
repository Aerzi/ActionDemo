import { LogoIcon } from './icons'

export function Header() {
  return (
    <header className="flex items-center px-10 py-5">
      <div className="flex items-center gap-2">
        <LogoIcon />
        <span
          className="text-[17px] font-bold tracking-[-0.01em]"
          style={{ color: 'var(--kd-color-text-primary)' }}
        >
          WPS AIPPT
        </span>
      </div>
    </header>
  )
}
