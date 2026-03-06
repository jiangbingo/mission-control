'use client';

import { SystemOverview } from '@/components/system-overview';
import { AgentOrganizationChart } from '@/components/agent-organization-chart';
import { HealthScore } from '@/components/health-score';
import { TaskHistory } from '@/components/task-history';
import { QuickActions } from '@/components/quick-actions';
import { ChannelStatus } from '@/components/channel-status';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, Plus } from 'lucide-react';

export default function MissionControl() {
  const modelConfigs = [
    { id: 'glm-5', name: 'GLM-5', contextWindow: 200000, maxTokens: 4096, status: 'active' as const },
    { id: 'glm-4v', name: 'GLM-4V', contextWindow: 131072, maxTokens: 4096, status: 'active' as const },
    { id: 'glm-5v', name: 'GLM-5V', contextWindow: 131072, maxTokens: 8192, status: 'idle' as const },
    { id: 'minmax-coding', name: 'MinMax Coding', contextWindow: 65536, maxTokens: 8192, status: 'active' as const },
    { id: 'minmax-math', name: 'MinMax Math', contextWindow: 65536, maxTokens: 4096, status: 'error' as const },
  ];

  return (
    <div className="grid grid-cols-12 gap-6">
      {/* Top Row - System Overview (4 cols) */}
      <div className="col-span-12 lg:col-span-4">
        <SystemOverview />
      </div>

      <div className="col-span-12 lg:col-span-5">
        <AgentOrganizationChart />
      </div>

      <div className="col-span-12 lg:col-span-3">
        <HealthScore />
      </div>

      {/* Middle Row - Tasks (4 cols) */}
      <div className="col-span-12 lg:col-span-4">
        <Card className="bg-[#1A1A2E] border-[#2A2A3E] backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-400" />
              <CardTitle className="text-lg font-semibold text-white">当前任务</CardTitle>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white text-sm font-medium rounded-lg transition-all active:scale-95">
              <Plus className="w-4 h-4" />
              新任务
            </button>
          </CardHeader>

          <CardContent>
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-[#2A2A3E] rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-blue-400">3</p>
                <p className="text-xs text-gray-400 mt-1">待办</p>
              </div>
              <div className="bg-[#2A2A3E] rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-yellow-400">2</p>
                <p className="text-xs text-gray-400 mt-1">进行中</p>
              </div>
              <div className="bg-[#2A2A3E] rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-orange-400">1</p>
                <p className="text-xs text-gray-400 mt-1">审查</p>
              </div>
              <div className="bg-[#2A2A3E] rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-green-400">5</p>
                <p className="text-xs text-gray-400 mt-1">完成</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-12 lg:col-span-4">
        <ChannelStatus />
      </div>

      <div className="col-span-12 lg:col-span-4">
        <Card className="bg-[#1A1A2E] border-[#2A2A3E] backdrop-blur-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-400" />
              <CardTitle className="text-lg font-semibold text-white">模型配置</CardTitle>
            </div>
          </CardHeader>

          <CardContent className="space-y-2">
            {modelConfigs.map((model) => (
              <div
                key={model.id}
                className="flex items-center justify-between p-3 hover:bg-[#2A2A3E] rounded-lg transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    model.status === 'active' ? 'bg-green-400' :
                    model.status === 'idle' ? 'bg-yellow-400' : 'bg-red-400'
                  }`} />
                  <div>
                    <p className="text-sm font-medium text-white">{model.name}</p>
                    <p className="text-xs text-gray-400">{(model.contextWindow / 1000).toFixed(0)}K ctx • {(model.maxTokens / 1000).toFixed(0)}K max</p>
                  </div>
                </div>
                <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                  model.status === 'active'
                    ? 'bg-green-500/20 text-green-400'
                    : model.status === 'idle'
                    ? 'bg-yellow-500/20 text-yellow-400'
                    : 'bg-red-500/20 text-red-400'
                }`}>
                  {model.status === 'active' && '✓ Active'}
                  {model.status === 'idle' && '⚠ Idle'}
                  {model.status === 'error' && '✖ Error'}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row - Task History (8 cols) + Quick Actions (4 cols) */}
      <div className="col-span-12 lg:col-span-8">
        <TaskHistory />
      </div>

      <div className="col-span-12 lg:col-span-4">
        <QuickActions />
      </div>
    </div>
  );
}
