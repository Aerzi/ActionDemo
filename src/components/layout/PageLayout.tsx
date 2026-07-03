import { type ReactNode } from 'react'
import { cn } from '../../design-system'

export interface PageLayoutProps {
  header: ReactNode
  sticky?: ReactNode
  children: ReactNode
}

export function PageLayout({ header, sticky, children }: PageLayoutProps) {
  return (
    <div className="kd-page">
      {header}
      {sticky && <div className="kd-home-sticky">{sticky}</div>}
      {children}
    </div>
  )
}

export interface MainPanelProps {
  children: ReactNode
  className?: string
}

export function MainPanel({ children, className }: MainPanelProps) {
  return <div className={cn('kd-main-panel', className)}>{children}</div>
}

export interface TemplatePanelProps {
  children: ReactNode
  className?: string
}

export function TemplatePanel({ children, className }: TemplatePanelProps) {
  return (
    <section className={cn('kd-template-section', className)}>{children}</section>
  )
}
