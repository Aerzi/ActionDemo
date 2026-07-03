import { Card } from '../design-system'
import { DocFeatureIcon, BeautifyIcon, BananaIcon } from './icons'

const FEATURES = [
  {
    icon: DocFeatureIcon,
    title: '文档生成 PPT',
    subtitle: 'DOC/PDF/思维导图/云文档转 PPT',
  },
  {
    icon: BeautifyIcon,
    title: '美化 PPT',
    subtitle: '上传 PPT，一键美化排版样式',
  },
  {
    icon: BananaIcon,
    title: 'Nano Banana 图片转 PPT',
    subtitle: '图片类型 PPT 转换为可编辑 PPT',
  },
] as const

export function FeatureCards() {
  return (
    <div className="mt-5 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
      {FEATURES.map((feature) => (
        <Card
          key={feature.title}
          interactive
          className="flex items-start gap-3.5 px-5 py-4"
          role="button"
          tabIndex={0}
        >
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center">
            <feature.icon />
          </div>
          <div className="min-w-0">
            <h3
              className="text-[length:var(--kd-font-size-base)] font-semibold leading-snug"
              style={{ color: 'var(--kd-color-text-primary)' }}
            >
              {feature.title}
            </h3>
            <p
              className="mt-1 text-[length:var(--kd-font-size-small)] leading-relaxed"
              style={{ color: 'var(--kd-color-text-tertiary)' }}
            >
              {feature.subtitle}
            </p>
          </div>
        </Card>
      ))}
    </div>
  )
}
