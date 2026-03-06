# OpenClaw Mission Control Dashboard

A real-time monitoring dashboard for OpenClaw AI agents built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui.

![Dashboard Screenshot](./public/dashboard.png)

## 🚀 Live Demo

**[https://mission-control-plum-two-45.vercel.app](https://mission-control-plum-two-45.vercel.app)**

> ⚠️ Note: The cloud deployment connects to a local Gateway (127.0.0.1:18789). For full functionality, use locally or expose your Gateway via ngrok.

## Features

### Core Components

1. **System Overview** (Top Left)
   - Real-time system health: CPU, memory, disk usage
   - Line chart showing CPU usage over the last 24 hours
   - Quick stats: uptime, node info, port, architecture

2. **Agent Organization Chart** (Top Center)
   - Visual tree showing all agents: total, active, idle
   - Hierarchical view: "大管家" (Chief Butler) as root, with sub-agents
   - Each agent card shows: name, model, session count, activity status

3. **Health Score** (Top Right)
   - Large number (e.g., 70) with status badge
   - Critical and warning issue counts
   - Line chart showing health score trend over last 24 hours

4. **Current Tasks** (Middle Left)
   - Kanban-style board: Backlog, In Progress, Review, Done
   - Quick add task button

5. **Channel Status** (Middle Center-Left)
   - Status cards for WhatsApp, Telegram, Slack, iMessage
   - Show "Today" and "All time" message counts
   - Green/red indicators for online/offline status

6. **Model Configuration** (Middle Right)
   - List of active models: GLM-5, GLM-4V, MinMax, etc.
   - Show model details: context window, max tokens, status

7. **Task History** (Bottom Left)
   - List of recent tasks with status (Completed, In Progress)
   - Timestamps and brief descriptions

8. **Quick Actions** (Right Sidebar)
   - Buttons for: Restart Gateway, Clear Logs, Backup Config, Import Tasks

### Design & UI

- **Theme**: Dark mode with glassmorphism effects
  - Background: `#0A0A0F`
  - Cards: `#1A1A2E` with subtle blur
  - Borders: `#2A2A3E`
  - Accents: blue (`#60A5FA`), green (`#34D399`), purple (`#A78BFA`)

- **Navigation**:
  - Sticky top bar with 🦞 OpenClaw logo and gateway status indicator
  - Real-time status polling every 30 seconds

- **Interactions**:
  - Real-time data refresh via React Query
  - Hover effects on all interactive elements
  - Loading states for async operations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Data Fetching**: TanStack Query (React Query)
- **Charts**: Recharts
- **Icons**: Lucide React

## Prerequisites

- Node.js 18.17 or later
- OpenClaw gateway running (default: `http://127.0.0.1:18789`)
- Gateway token from OpenClaw config

## Setup

1. **Install dependencies**:
   ```bash
   cd ~/projects/mission-control
   npm install
   ```

2. **Configure environment**:
   
   The `.env.local` file is already configured with:
   ```env
   NEXT_PUBLIC_GATEWAY_URL=http://127.0.0.1:18789
   GATEWAY_TOKEN=8f0756a923f71d233019cdc1987fe714804bfa2e4ec54d22
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:3000`

## API Routes

All gateway calls go server-side through API routes:

- `GET /api/health` - Gateway health status
- `GET /api/sessions` - Active sessions list
- `GET /api/agents` - Sub-agents list
- `GET /api/system` - System status

## Project Structure

```
mission-control/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── agents/route.ts
│   │   │   ├── health/route.ts
│   │   │   ├── sessions/route.ts
│   │   │   └── system/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   └── card.tsx
│   │   ├── agent-organization-chart.tsx
│   │   ├── channel-status.tsx
│   │   ├── health-score.tsx
│   │   ├── providers.tsx
│   │   ├── quick-actions.tsx
│   │   ├── system-overview.tsx
│   │   └── task-history.tsx
│   ├── lib/
│   │   ├── openclaw.ts
│   │   └── utils.ts
│   └── types/
│       └── openclaw.ts
├── .env.local
├── tailwind.config.ts
└── README.md
```

## Security

- Gateway token is stored server-side only (`.env.local`)
- All gateway API calls are proxied through Next.js API routes
- Token is never exposed to the browser

## Customization

### Adding New Components

1. Create component in `src/components/`
2. Add to the grid layout in `src/app/page.tsx`
3. Update types if needed in `src/types/openclaw.ts`

### Modifying Theme

Edit `tailwind.config.ts` to change colors:
```typescript
colors: {
  background: "#0A0A0F",
  card: {
    DEFAULT: "#1A1A2E",
    foreground: "#ffffff",
  },
  border: "#2A2A3E",
}
```

## Troubleshooting

### Gateway Connection Failed

1. Check if OpenClaw gateway is running:
   ```bash
   openclaw gateway status
   ```

2. Verify gateway token in `openclaw.json`:
   ```bash
   grep -A 5 '"gateway"' ~/.openclaw/openclaw.json
   ```

3. Update `.env.local` with correct token if needed

### Charts Not Rendering

Ensure Recharts is installed:
```bash
npm install recharts
```

## Future Enhancements

- [ ] WebSocket connection for real-time updates
- [ ] Click on agent cards to open detailed management panel
- [ ] Drag-and-drop task management
- [ ] Export metrics to CSV/PDF
- [ ] Customizable dashboard layout
- [ ] Multi-language support

## License

MIT

---

Built with 🦞 for OpenClaw
