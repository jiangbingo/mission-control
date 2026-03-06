import { NextResponse } from 'next/server';
import * as fs from 'fs';
import * as path from 'path';

const GATEWAY_URL = process.env.NEXT_PUBLIC_GATEWAY_URL || 'http://127.0.0.1:18789';
const GATEWAY_TOKEN = process.env.NEXT_PUBLIC_GATEWAY_TOKEN || '';

interface ChannelStatus {
  id: string;
  name: string;
  online: boolean;
  todayCount: number;
  totalCount: number;
}

// 从 OpenClaw 配置中读取启用的频道
function getConfiguredChannels(): string[] {
  try {
    const configPath = path.join(process.env.HOME || '', '.openclaw', 'openclaw.json');
    const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
    const channels = config?.channels || {};
    return Object.entries(channels)
      .filter(([, config]: [string, any]) => config?.enabled)
      .map(([name]) => name);
  } catch {
    return ['feishu', 'whatsapp']; // 默认频道
  }
}

// 统计 delivery queue 中的消息数
function countDeliveryMessages(): { [channel: string]: { today: number; total: number } } {
  const counts: { [channel: string]: { today: number; total: number } } = {};
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

  try {
    const queuePath = path.join(process.env.HOME || '', '.openclaw', 'delivery-queue');
    const files = fs.readdirSync(queuePath).filter(f => f.endsWith('.json'));

    for (const file of files) {
      try {
        const content = fs.readFileSync(path.join(queuePath, file), 'utf-8');
        const data = JSON.parse(content);
        const channel = data.channel;
        const enqueuedAt = data.enqueuedAt || 0;

        if (!counts[channel]) {
          counts[channel] = { today: 0, total: 0 };
        }
        counts[channel].total++;
        if (enqueuedAt >= todayStart) {
          counts[channel].today++;
        }
      } catch {
        // 忽略解析错误
      }
    }
  } catch {
    // 目录不存在或读取失败
  }

  return counts;
}

// 检查频道是否在线（通过 Gateway API）
async function checkChannelOnline(channelId: string): Promise<boolean> {
  try {
    const response = await fetch(`${GATEWAY_URL}/tools/invoke`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(GATEWAY_TOKEN && { 'Authorization': `Bearer ${GATEWAY_TOKEN}` }),
      },
      body: JSON.stringify({
        tool: 'sessions_list',
        arguments: {},
      }),
    });

    if (!response.ok) return false;

    const data = await response.json();
    const sessions = data?.result?.details?.sessions || [];

    // 检查是否有该频道的活跃会话
    return sessions.some((s: any) =>
      s.channel === channelId ||
      s.key?.includes(channelId) ||
      s.deliveryContext?.to?.includes(channelId)
    );
  } catch {
    return true; // 默认在线
  }
}

// 频道名称映射
const channelNames: { [key: string]: string } = {
  feishu: '飞书',
  whatsapp: 'WhatsApp',
  telegram: 'Telegram',
  slack: 'Slack',
  discord: 'Discord',
};

export async function GET() {
  try {
    const configuredChannels = getConfiguredChannels();
    const messageCounts = countDeliveryMessages();

    const channels: ChannelStatus[] = await Promise.all(
      configuredChannels.map(async (channelId) => {
        const online = await checkChannelOnline(channelId);
        const counts = messageCounts[channelId] || { today: 0, total: 0 };

        return {
          id: channelId,
          name: channelNames[channelId] || channelId,
          online,
          todayCount: counts.today,
          totalCount: counts.total,
        };
      })
    );

    return NextResponse.json({
      ok: true,
      channels,
      timestamp: Date.now(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        channels: [
          { id: 'feishu', name: '飞书', online: true, todayCount: 0, totalCount: 0 },
          { id: 'whatsapp', name: 'WhatsApp', online: true, todayCount: 0, totalCount: 0 },
        ],
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 200 } // 即使出错也返回默认数据
    );
  }
}
