/**
 * Gateway API - 通过服务端代理访问 OpenClaw Gateway
 */

const GATEWAY_URL = 'http://127.0.0.1:18789';
const GATEWAY_TOKEN = process.env.NEXT_PUBLIC_GATEWAY_TOKEN || '';

interface InvokeResult<T = any> {
  ok: boolean;
  result?: T;
  error?: string;
}

// 客户端调用（通过 API 路由）
async function clientInvoke<T>(tool: string, args: Record<string, any> = {}): Promise<InvokeResult<T>> {
  try {
    const response = await fetch('/api/gateway/invoke', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tool, args }),
    });

    if (!response.ok) {
      return { ok: false, error: `HTTP ${response.status}` };
    }

    return response.json();
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

// 获取系统状态（客户端使用）
export async function getSystemStatusClient() {
  return clientInvoke('session_status', {});
}

// 获取会话列表（客户端使用）
export async function getSessionsClient() {
  return clientInvoke('sessions_list', {});
}

// 获取子代理列表（客户端使用）
export async function getSubagentsClient() {
  return clientInvoke('subagents', { action: 'list' });
}

// 健康检查（客户端使用）
export async function checkHealthClient() {
  try {
    const response = await fetch('/api/health');
    if (!response.ok) return { ok: false, error: `HTTP ${response.status}` };
    return response.json();
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}
