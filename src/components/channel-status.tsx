'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageCircle, Wifi, Loader2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

interface ChannelData {
  id: string;
  name: string;
  online: boolean;
  todayCount: number;
  totalCount: number;
}

// 频道图标映射
const channelIcons: Record<string, typeof MessageCircle> = {
  feishu: MessageCircle,
  whatsapp: MessageCircle,
  telegram: MessageCircle,
  slack: Wifi,
  discord: Wifi,
};

// 获取频道状态
async function fetchChannelStatus(): Promise<ChannelData[]> {
  try {
    const response = await fetch('/api/channels/status');
    if (!response.ok) {
      return getDefaultChannels();
    }
    const data = await response.json();
    return data.channels || getDefaultChannels();
  } catch {
    return getDefaultChannels();
  }
}

function getDefaultChannels(): ChannelData[] {
  return [
    { id: 'feishu', name: '飞书', online: true, todayCount: 0, totalCount: 0 },
    { id: 'whatsapp', name: 'WhatsApp', online: true, todayCount: 0, totalCount: 0 },
  ];
}

export function ChannelStatus() {
  const { data: channels, isLoading } = useQuery({
    queryKey: ['channelStatus'],
    queryFn: fetchChannelStatus,
    refetchInterval: 60000,
  });

  const displayChannels = channels || getDefaultChannels();

  return (
    <Card className="bg-[#1A1A2E] border-[#2A2A3E] backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="flex items-center gap-2">
          <Wifi className="w-5 h-5 text-purple-400" />
          <CardTitle className="text-lg font-semibold text-white">频道状态</CardTitle>
        </div>
        {isLoading && <Loader2 className="w-4 h-4 animate-spin text-gray-400" />}
      </CardHeader>

      <CardContent className="grid grid-cols-2 gap-3">
        {displayChannels.map((channel) => {
          const IconComponent = channelIcons[channel.id] || MessageCircle;
          return (
            <div
              key={channel.id}
              className="bg-[#2A2A3E] rounded-lg p-4 hover:bg-[#3A3A4E] transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <IconComponent className="w-4 h-4 text-white" />
                  <span className="font-medium text-white">{channel.name}</span>
                </div>
                <div className={`w-2 h-2 rounded-full ${
                  channel.online ? 'bg-green-400 animate-pulse' : 'bg-red-400'
                }`} />
              </div>

              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="bg-[#1A1A2E] rounded p-2">
                  <p className="text-lg font-bold text-white">{channel.todayCount}</p>
                  <p className="text-xs text-gray-400">今天</p>
                </div>
                <div className="bg-[#1A1A2E] rounded p-2">
                  <p className="text-lg font-bold text-white">{channel.totalCount}</p>
                  <p className="text-xs text-gray-400">总计</p>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
