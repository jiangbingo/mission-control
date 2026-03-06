'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Network, Activity } from 'lucide-react';
import { useState } from 'react';

interface AgentNode {
  id: string;
  name: string;
  role: string;
  model: string;
  status: 'active' | 'idle';
  sessionCount: number;
  lastActive?: string;
  children?: AgentNode[];
}

const mockAgents: AgentNode[] = [
  {
    id: 'chief-butler',
    name: '大管家',
    role: 'Chief Butler',
    model: 'glm-5',
    status: 'active',
    sessionCount: 12,
    lastActive: '2分钟前',
    children: [
      {
        id: 'old-wang',
        name: '老王',
        role: 'Task Manager',
        model: 'glm-4v',
        status: 'active',
        sessionCount: 8,
        lastActive: '5分钟前',
        children: [],
      },
      {
        id: 'dr-zhang',
        name: '张医生',
        role: 'Health Advisor',
        model: 'glm-5',
        status: 'active',
        sessionCount: 3,
        lastActive: '1分钟前',
        children: [],
      },
      {
        id: 'xiao-li',
        name: '小李',
        role: 'Assistant',
        model: 'glm-4v',
        status: 'idle',
        sessionCount: 2,
        lastActive: '30分钟前',
        children: [],
      },
    ],
  },
  {
    id: 'system',
    name: '系统监控',
    role: 'System Monitor',
    model: 'glm-5',
    status: 'active',
    sessionCount: 5,
    lastActive: '10秒前',
    children: [
      {
        id: 'scheduler',
        name: '调度器',
        role: 'Task Scheduler',
        model: 'glm-4v',
        status: 'active',
        sessionCount: 4,
        lastActive: '8分钟前',
        children: [],
      },
    ],
  },
];

export function AgentOrganizationChart() {
  const [selectedAgent, setSelectedAgent] = useState<AgentNode | null>(null);
  const [expandedAgents, setExpandedAgents] = useState<string[]>(['chief-butler', 'system']);

  const toggleExpanded = (id: string) => {
    setExpandedAgents(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const renderAgent = (agent: AgentNode, level: number = 0) => {
    const hasChildren = agent.children && agent.children.length > 0;
    const isExpanded = expandedAgents.includes(agent.id);

    return (
      <div key={agent.id} className="select-none">
        <div
          className={`flex items-center justify-between p-3 cursor-pointer hover:bg-[#252536] transition-all ${
            selectedAgent?.id === agent.id ? 'bg-[#252536]' : ''
          } ${level > 0 ? 'ml-6' : ''}`}
          onClick={() => {
            setSelectedAgent(agent);
            if (hasChildren) toggleExpanded(agent.id);
          }}
        >
          <div className="flex items-center gap-3">
            {agent.status === 'active' ? (
              <Activity className="w-4 h-4 text-green-400" />
            ) : (
              <Activity className="w-4 h-4 text-gray-400" />
            )}
            <div>
              <span className="font-medium text-white">{agent.name}</span>
              <span className="text-xs text-gray-400 ml-2">{agent.role}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-gray-300">{agent.model}</p>
              <p className="text-xs text-gray-400">Sessions: {agent.sessionCount}</p>
            </div>
            {hasChildren && (
              <span className="text-gray-400">{isExpanded ? '▼' : '▶'}</span>
            )}
          </div>
        </div>
        
        {hasChildren && isExpanded && (
          <div className="border-l border-[#3A3A4E] ml-5">
            {agent.children!.map((child) => renderAgent(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const totalAgents = 5;
  const activeAgents = 4;
  const idleAgents = 1;
  const totalSessions = mockAgents.reduce((acc, a) => acc + a.sessionCount + (a.children?.reduce((cAcc, c) => cAcc + c.sessionCount, 0) || 0), 0);

  return (
    <Card className="bg-[#1A1A2E] border-[#2A2A3E] backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <Network className="w-5 h-5 text-purple-400" />
          <CardTitle className="text-lg font-semibold text-white">代理组织架构</CardTitle>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* 统计信息 */}
        <div className="flex justify-between items-center py-4 border-b border-[#3A3A4E]">
          <div className="text-center">
            <p className="text-3xl font-bold text-white">{totalAgents}</p>
            <p className="text-sm text-gray-400">总计</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-400">{activeAgents}</p>
            <p className="text-sm text-gray-400">活跃</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-400">{idleAgents}</p>
            <p className="text-sm text-gray-400">空闲</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-400">{totalSessions}</p>
            <p className="text-sm text-gray-400">会话</p>
          </div>
        </div>

        {/* 代理列表 */}
        <div className="rounded-lg border border-[#3A3A4E] overflow-hidden">
          {mockAgents.map((agent) => renderAgent(agent))}
        </div>
      </CardContent>
    </Card>
  );
}
