'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, Clock, Server, Network, Cpu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { useQuery } from '@tanstack/react-query';
import { getSystemStatus } from '@/lib/gateway-client';

interface SystemMetric {
  timestamp: string;
  value: number;
}

export function SystemOverview() {
  const [systemMetrics, setSystemMetrics] = useState<SystemMetric[]>([]);

  // 生成模拟的24小时数据
  useEffect(() => {
    const now = new Date();
    const metrics: SystemMetric[] = [];

    for (let i = 23; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60 * 60 * 1000);
      metrics.push({
        timestamp: time.toISOString(),
        value: Math.random() * 30 + 20 + Math.random() * 10,
      });
    }

    setSystemMetrics(metrics);
  }, []);

  const { data: systemData, isLoading } = useQuery({
    queryKey: ['systemStatus'],
    queryFn: getSystemStatus,
    refetchInterval: 30000,
  });

  if (isLoading) return <div className="text-white p-4">Loading system data...</div>;

  // 从返回的数据中解析信息
  const details = systemData?.result?.details;
  const runtime = details || {};

  const systemInfo = [
    { label: '运行时间', value: runtime?.uptime ? `${Math.floor(runtime.uptime / 86400)}d` : '--', icon: Clock },
    { label: '主机名', value: runtime?.host || 'macbook-pro', icon: Server },
    { label: '端口', value: '18789', icon: Network },
    { label: '架构', value: runtime?.os || 'Darwin arm64', icon: Cpu },
  ];

  return (
    <Card className="bg-[#1A1A2E] border-[#2A2A3E] backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-400" />
          <CardTitle className="text-lg font-semibold text-white">系统概览</CardTitle>
        </div>
        <span className="text-xs text-gray-400">
          实时更新
        </span>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 系统信息网格 */}
        <div className="grid grid-cols-2 gap-4">
          {systemInfo.map((info) => (
            <div key={info.label} className="bg-[#252536] rounded-lg p-3 border border-[#3A3A4E]/10">
              <div className="flex items-center gap-2">
                <info.icon className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium text-gray-300">{info.label}</span>
              </div>
              <p className="text-lg font-bold text-white mt-1">{info.value}</p>
            </div>
          ))}
        </div>

        {/* CPU 使用率图表 */}
        <div className="h-[200px] mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={systemMetrics}>
              <CartesianGrid strokeDasharray="3 3" stroke="#3A3A4E" />
              <XAxis
                dataKey="timestamp"
                tick={{ fontSize: 12, fill: '#9CA3AF' }}
                tickFormatter={(value) => {
                  const date = new Date(value);
                  return `${date.getHours()}:00`;
                }}
                stroke="#3A3A4E"
              />
              <YAxis
                tick={{ fontSize: 12, fill: '#9CA3AF' }}
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
                stroke="#3A3A4E"
              />
              <Tooltip
                contentStyle={{ backgroundColor: '#1A1A2E', border: '1px solid #3A3A4E', borderRadius: '8px' }}
                labelStyle={{ color: '#9CA3AF' }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#60A5FA"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0, fill: '#60A5FA' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
