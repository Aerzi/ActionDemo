export interface TemplateItem {
  id: string
  title: string
  category: string
  colors: [string, string, string]
  accent: string
}

export const CATEGORIES = [
  '精品推荐',
  '总结汇报',
  '教育培训',
  '营销推广',
  '企业宣讲',
  '高校专区',
  '党政民生',
  '发布会',
  '求职招聘',
  '医学医疗',
] as const

export const TEMPLATES: TemplateItem[] = [
  {
    id: 't1',
    title: 'AI人工智能项目计划书模板',
    category: '精品推荐',
    colors: ['#1e3a5f', '#2563eb', '#dbeafe'],
    accent: '#3b82f6',
  },
  {
    id: 't2',
    title: '党政党建主题通用提报',
    category: '党政民生',
    colors: ['#991b1b', '#dc2626', '#fecaca'],
    accent: '#ef4444',
  },
  {
    id: 't3',
    title: '蓝金风总结汇报工作述职PPT模板',
    category: '总结汇报',
    colors: ['#1e3a8a', '#1d4ed8', '#bfdbfe'],
    accent: '#2563eb',
  },
  {
    id: 't4',
    title: '创意简约活动策划PPT模板',
    category: '营销推广',
    colors: ['#065f46', '#059669', '#a7f3d0'],
    accent: '#10b981',
  },
  {
    id: 't5',
    title: '简约风介绍PPT模板',
    category: '精品推荐',
    colors: ['#374151', '#6b7280', '#e5e7eb'],
    accent: '#9ca3af',
  },
  {
    id: 't6',
    title: '教育培训课件通用模板',
    category: '教育培训',
    colors: ['#7c3aed', '#a78bfa', '#ede9fe'],
    accent: '#8b5cf6',
  },
  {
    id: 't7',
    title: '企业品牌宣讲路演模板',
    category: '企业宣讲',
    colors: ['#0f172a', '#334155', '#cbd5e1'],
    accent: '#475569',
  },
  {
    id: 't8',
    title: '高校学术答辩汇报模板',
    category: '高校专区',
    colors: ['#0369a1', '#0ea5e9', '#bae6fd'],
    accent: '#0284c7',
  },
  {
    id: 't9',
    title: '产品发布会科技风模板',
    category: '发布会',
    colors: ['#18181b', '#3f3f46', '#a1a1aa'],
    accent: '#71717a',
  },
  {
    id: 't10',
    title: '求职简历个人介绍模板',
    category: '求职招聘',
    colors: ['#b45309', '#f59e0b', '#fde68a'],
    accent: '#d97706',
  },
]
