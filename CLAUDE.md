# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

OpenClaw Mission Control Dashboard - 一个用于监控 OpenClaw AI agents 的实时仪表板。

## 常用命令

```bash
npm run dev      # 启动开发服务器 (http://localhost:3000)
npm run build    # 构建生产版本
npm run start    # 运行生产服务器
npm run lint     # 运行 ESLint 检查
```

## 环境配置

项目依赖 `.env.local` 文件配置：
- `NEXT_PUBLIC_GATEWAY_URL` - OpenClaw gateway 地址 (默认: http://127.0.0.1:18789)
- `GATEWAY_TOKEN` - Gateway 认证令牌 (服务端专用，不暴露给浏览器)

## 架构说明

### 数据流

```
浏览器 → API Route (/api/*) → Gateway Client (src/lib/openclaw.ts) → OpenClaw Gateway
```

所有对 gateway 的调用都必须通过 API Routes 进行，确保 `GATEWAY_TOKEN` 不暴露给客户端。

### 关键文件

| 文件 | 职责 |
|------|------|
| `src/lib/openclaw.ts` | Gateway 客户端，封装所有 gateway API 调用 |
| `src/types/openclaw.ts` | 类型定义 (Session, Agent, HealthCheck 等) |
| `src/components/providers.tsx` | React Query Provider 配置 |
| `src/app/page.tsx` | 主仪表板页面，12 列网格布局 |

### API Routes

| 路由 | 调用的 Gateway Tool |
|------|---------------------|
| `GET /api/health` | 直接调用 `/health` 端点 |
| `GET /api/sessions` | `sessions_list` |
| `GET /api/agents` | `subagents` (action: list) |
| `GET /api/system` | `session_status` |

### 添加新的 Gateway 调用

1. 在 `src/lib/openclaw.ts` 添加调用函数
2. 在 `src/app/api/` 创建对应的 route handler
3. 在组件中使用 React Query 调用 API route

## UI 设计规范

- **主题**: 深色玻璃拟态风格
- **背景**: `#0A0A0F`
- **卡片**: `#1A1A2E` 带模糊效果
- **边框**: `#2A2A3E`
- **强调色**: blue (`#60A5FA`), green (`#34D399`), purple (`#A78BFA`)

## 依赖说明

- **Next.js 16** - App Router 模式
- **React 19** - 最新版本
- **TanStack Query** - 数据获取和缓存 (staleTime: 60s, refetchOnWindowFocus: false)
- **Recharts** - 图表库
- **Tailwind CSS** - 样式
- **shadcn/ui** - UI 组件 (当前仅使用 Card)
- **Lucide React** - 图标
