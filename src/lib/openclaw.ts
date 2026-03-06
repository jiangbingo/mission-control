/**
 * OpenClaw Gateway 客户端
 * 所有对gateway的调用都通过这个服务端客户端进行
 */

const GATEWAY_URL = process.env.NEXT_PUBLIC_GATEWAY_URL || 'http://127.0.0.1:18789';
const GATEWAY_TOKEN = process.env.NEXT_PUBLIC_GATEWAY_TOKEN || process.env.GATEWAY_TOKEN || '';

export interface ToolInvokeRequest {
  tool: string;
  args?: Record<string, any>;
}

export interface ToolInvokeResponse<T = any> {
  ok: boolean;
  result?: T;
  error?: string;
}

/**
 * 调用 OpenClaw gateway 工具
 */
export async function invokeTool<T = any>(
  request: ToolInvokeRequest
): Promise<ToolInvokeResponse<T>> {
  try {
    const response = await fetch(`${GATEWAY_URL}/tools/invoke`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GATEWAY_TOKEN}`,
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const error = await response.text();
      return {
        ok: false,
        error: `HTTP ${response.status}: ${error}`,
      };
    }

    const result = await response.json();
    return {
      ok: true,
      result,
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * 获取系统状态
 */
export async function getSystemStatus() {
  return invokeTool({
    tool: 'session_status',
    args: {},
  });
}

/**
 * 获取会话列表
 */
export async function getSessions() {
  return invokeTool({
    tool: 'sessions_list',
    args: {},
  });
}

/**
 * 获取子代理列表
 */
export async function getSubagents() {
  return invokeTool({
    tool: 'subagents',
    args: { action: 'list' },
  });
}

/**
 * 获取健康状态
 */
export async function getHealth() {
  try {
    const response = await fetch(`${GATEWAY_URL}/health`, {
      headers: {
        'Authorization': `Bearer ${GATEWAY_TOKEN}`,
      },
    });
    
    if (!response.ok) {
      return { ok: false, error: `HTTP ${response.status}` };
    }
    
    const result = await response.json();
    return { ok: true, result };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
