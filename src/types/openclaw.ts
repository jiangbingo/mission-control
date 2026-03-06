/**
 * OpenClaw API 类型定义
 */

// 系统状态
export interface SystemStatus {
  runtime: {
    agent: string;
    host: string;
    repo: string;
    os: string;
    node: string;
    model: string;
    default_model: string;
    shell: string;
    channel: string;
    capabilities: string;
    thinking: string;
  };
  usage?: {
    totalTokens?: number;
    promptTokens?: number;
    completionTokens?: number;
  };
}

// 会话信息
export interface Session {
  id: string;
  label?: string;
  lastMessage?: string;
  lastMessageAt?: number;
  messageCount?: number;
  kind?: string;
  active?: boolean;
}

// 健康检查
export interface HealthCheck {
  status: 'ok' | 'error' | 'warning';
  uptime?: number;
  version?: string;
  checks?: {
    [key: string]: {
      status: 'ok' | 'error' | 'warning';
      message?: string;
    };
  };
}

// 代理信息（用于组织架构图）
export interface Agent {
  id: string;
  name: string;
  role?: string;
  model?: string;
  sessionCount?: number;
  status: 'active' | 'idle' | 'offline';
  lastActive?: string;
  children?: Agent[];
}

// 任务
export interface Task {
  id: string;
  title: string;
  status: 'backlog' | 'in_progress' | 'review' | 'done';
  createdAt: string;
  updatedAt?: string;
  description?: string;
}

// 频道状态
export interface ChannelStatus {
  name: string;
  enabled: boolean;
  online: boolean;
  todayCount: number;
  totalCount: number;
}

// 模型配置
export interface ModelConfig {
  id: string;
  name: string;
  contextWindow: number;
  maxTokens: number;
  status: 'active' | 'idle' | 'error';
  tokensUsed?: number;
  tokensLimit?: number;
}

// 系统资源
export interface SystemResources {
  cpu: number;
  memory: number;
  disk: number;
  uptime: number;
}
