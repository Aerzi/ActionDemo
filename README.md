# ActionDemo

WPS AIPPT 交互 Demo 合集 — React + Vite + KDesign 设计 token。

## 项目入口

| 路径 | 说明 |
|------|------|
| `/` | AIPPT 首页（输入框、模板选择、风格切换） |
| `/ppt-preview` | PPT 预览与生成/检测/修复工作流 |
| `/tool-agent-insight.html` | 工具类 Agent 思辨论坛（静态页） |

本地开发示例：

- 首页：http://localhost:5173/
- PPT 预览：http://localhost:5173/ppt-preview

## 功能

### AIPPT 首页 (`/`)

- Markdown 大纲编辑器（结构高亮）
- 文件附件药丸、上传文档下拉
- 风格切换（专业 / 创意 / 经典）
- 模板选择与输入区联动
- 可复用 `design-system`（KDesign tokens + 基础组件）

### PPT 预览 (`/ppt-preview`)

- 大纲故事线、逐页生成卡片
- AI 侧栏对话与工作流进度
- 爆版检测与排版修复演示

## 开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```
