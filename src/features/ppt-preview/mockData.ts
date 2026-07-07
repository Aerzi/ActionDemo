import type { ChatMessage, SlideData } from './types'

export const PPT_TITLE = '哈尔滨市适老化设施线上问卷调研结果汇报'

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    role: 'user',
    content: '帮我制作一份哈尔滨市适老化设施线上问卷调研结果汇报 PPT',
    type: 'text',
  },
  {
    id: '2',
    role: 'ai',
    content: '好的，我已理解您的需求。请确认以下制作方案：',
    type: 'config',
    config: {
      goal: '哈尔滨市香坊区适老化设施调研成果汇报',
      audience: '政府领导、民政部门相关负责人',
      framework: [
        '调研背景与目标',
        '问卷设计与样本概况',
        '设施现状与满意度分析',
        '问题诊断与改进建议',
        '下一步工作计划',
      ],
    },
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

export const REPAIR_PAGE_ORDER = [3, 4, 5, 9, 10, 13, 16]
