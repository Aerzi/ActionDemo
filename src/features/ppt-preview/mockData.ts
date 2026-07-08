import type { ChatMessage, SlideData } from './types'

export const PPT_TITLE = '哈尔滨市适老化设施线上问卷调研结果汇报'

export const UPLOADED_FILE = {
  name: '1-哈尔滨市适老化设施线上问卷结果.docx',
  size: 16753,
}

export const SUGGESTION_CHIPS = [
  '细化第二章五大核心问题的具体典型案例补充',
  '将第三章六大改进建议按优先级排序调整内容结构',
  '直接开始生成 PPT',
]

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'file',
    role: 'user',
    type: 'file',
    file: UPLOADED_FILE,
  },
  {
    id: 'ai-1',
    role: 'ai',
    type: 'text',
    content: '好的，我来帮你制作 PPT 大纲。',
  },
  {
    id: 'intent',
    role: 'ai',
    type: 'intent',
    intent: {
      goal: '工作汇报',
      audience: '政府领导',
      pageScale: '智能适配（按内容自动调整）',
      notes: '无',
    },
  },
  {
    id: 'confirm',
    role: 'user',
    type: 'confirm',
    content: '已确认',
  },
  {
    id: 'thinking-1',
    role: 'ai',
    type: 'thinking',
    thinkingItems: ['解析文档章节结构与核心数据维度'],
  },
  {
    id: 'thinking-2',
    role: 'ai',
    type: 'thinking',
    thinkingItems: ['规划「调研概况 → 问题诊断 → 改进路径」叙事框架'],
  },
  {
    id: 'thinking-3',
    role: 'ai',
    type: 'thinking',
    thinkingItems: ['拆解章节页与内容页的大纲骨架，匹配页数规模'],
  },
  {
    id: 'toolcall',
    role: 'ai',
    type: 'toolcall',
    toolcalls: [
      { tool: 'PPT 叙事策略分析', status: '确认全局叙事框架规划' },
      { tool: 'PPT 大纲', status: '大纲输出完成' },
    ],
  },
  {
    id: 'outline-done',
    role: 'ai',
    type: 'text',
    content:
      '已为你生成一份「哈尔滨市适老化设施线上问卷调研报告」的 PPT 大纲，你可以告诉我需要修改的内容，或直接开始生成 PPT。',
    showFeedback: true,
  },
]

export const SLIDES: SlideData[] = [
  {
    id: 1,
    template: 'title',
    title: '哈尔滨市适老化设施',
    subtitle: '线上问卷调研结果汇报',
  },
  {
    id: 2,
    template: 'section',
    sectionNum: '目录',
    title: 'CONTENTS',
    subtitle: '调研背景 · 样本概况 · 现状分析 · 改进建议',
  },
  {
    id: 3,
    template: 'section',
    sectionNum: '01',
    title: '调研背景与目标',
    subtitle: '了解适老化设施现状与老年人需求',
  },
  {
    id: 4,
    template: 'kpi',
    title: '样本概况',
    kpis: [
      { value: '1,286', label: '有效问卷' },
      { value: '64.2%', label: '60岁以上' },
      { value: '89.3%', label: '完成率' },
    ],
    needsRepair: true,
  },
  {
    id: 5,
    template: 'chart',
    title: '年龄结构分布',
    needsRepair: true,
  },
  {
    id: 6,
    template: 'comparison',
    title: '区域设施覆盖对比',
  },
  {
    id: 7,
    template: 'section',
    sectionNum: '02',
    title: '设施现状分析',
    subtitle: '无障碍设施 · 助老服务 · 公共空间',
  },
  {
    id: 8,
    template: 'kpi',
    title: '设施满意度',
    kpis: [
      { value: '72.5%', label: '总体满意' },
      { value: '58.1%', label: '无障碍设施' },
      { value: '81.4%', label: '社区服务' },
    ],
  },
  {
    id: 9,
    template: 'chart',
    title: '各类设施满意度',
    needsRepair: true,
  },
  {
    id: 10,
    template: 'comparison',
    title: '问题类型分布',
    needsRepair: true,
  },
  {
    id: 11,
    template: 'kpi',
    title: '核心发现',
    kpis: [
      { value: '43%', label: '设施不足' },
      { value: '37%', label: '维护滞后' },
      { value: '20%', label: '信息不透明' },
    ],
  },
  {
    id: 12,
    template: 'section',
    sectionNum: '03',
    title: '问题诊断',
    subtitle: '基于问卷数据的深度分析',
  },
  {
    id: 13,
    template: 'image-text',
    title: '无障碍通道现状',
    subtitle: '坡道坡度、扶手设置需改进',
    needsRepair: true,
  },
  {
    id: 14,
    template: 'image-text',
    title: '社区助老服务',
    subtitle: '日间照料中心使用率偏低',
  },
  {
    id: 15,
    template: 'chart',
    title: '改进优先级矩阵',
  },
  {
    id: 16,
    template: 'kpi',
    title: '预期改善效果',
    kpis: [
      { value: '+15%', label: '满意度提升' },
      { value: '92%', label: '目标覆盖率' },
      { value: '6个月', label: '实施周期' },
    ],
    needsRepair: true,
  },
  {
    id: 17,
    template: 'section',
    sectionNum: '04',
    title: '改进建议',
    subtitle: '分阶段实施方案',
  },
  {
    id: 18,
    template: 'image-text',
    title: '短期：设施改造',
    subtitle: '优先改造高频使用区域',
  },
  {
    id: 19,
    template: 'comparison',
    title: '中长期规划',
  },
  {
    id: 20,
    template: 'title',
    title: '谢谢聆听',
    subtitle: '哈尔滨市适老化设施调研组',
  },
]

export const REPAIR_PAGE_ORDER = [4, 5, 9, 10, 13, 16]
export const DETECT_PAGE_ORDER = REPAIR_PAGE_ORDER
