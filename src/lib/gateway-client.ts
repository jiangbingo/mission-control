/**
 * 客户端 Gateway 服务
 * 通过 /api/gateway/invoke 路由代理所有请求，避免 CORS 问题
 */

export interface GatewayResponse<T = any> {
  ok: boolean;
  result?: T;
  error?: string;
}

async function invokeTool<T = any>(tool: string, args: Record<string, any> = {}): Promise<GatewayResponse<T>> {
  try {
    const response = await fetch('/api/gateway/invoke', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ tool, args }),
    });

    if (!response.ok) {
      return {
        ok: false,
        error: `HTTP ${response.status}: ${response.statusText}`,
      };
    }

    const data = await response.json();
    return data;
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

// 获取系统状态
export async function getSystemStatus(): Promise<GatewayResponse> {
  return invokeTool('session_status', {});
}

// 获取会话列表
export async function getSessions(): Promise<GatewayResponse> {
  return invokeTool('sessions_list', {});
}

// 获取子代理列表
export async function getSubagents(): Promise<GatewayResponse> {
  return invokeTool('subagents', { action: 'list' });
}

// 健康检查（通过 session_status 来验证连接）
export async function checkHealth(): Promise<GatewayResponse> {
  return invokeTool('session_status', {});
}
