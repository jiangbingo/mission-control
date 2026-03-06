'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Clock, ArrowRight, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

interface Task {
  id: string;
  title: string;
  status: 'backlog' | 'in-progress' | 'review' | 'done';
  timestamp: string;
}

const mockTasks: Task[] = [
  { id: '1', title: '分析用户反馈数据', status: 'done', timestamp: '2026-03-05 14:30' },
  { id: '2', title: '更新系统配置', status: 'in-progress', timestamp: '2026-03-05 14:25' },
  { id: '3', title: '编写 API 文档', status: 'review', timestamp: '2026-03-05 14:20' },
  { id: '4', title: '优化数据库查询', status: 'backlog', timestamp: '2026-03-05 14:15' },
  { id: '5', title: '部署新版本到生产环境', status: 'backlog', timestamp: '2026-03-05 14:00' },
];

export function TaskHistory() {
  const [tasks] = useState<Task[]>(mockTasks);

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'done':
        return <CheckCircle2 className="w-4 h-4 text-green-400" />;
      case 'in-progress':
        return <ArrowRight className="w-4 h-4 text-blue-400" />;
      case 'review':
        return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      case 'backlog':
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusLabel = (status: Task['status']) => {
    switch (status) {
      case 'done':
        return <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-green-500/20 text-green-400">✓ 完成</span>;
      case 'in-progress':
        return <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-blue-500/20 text-blue-400">→ 进行中</span>;
      case 'review':
        return <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-yellow-500/20 text-yellow-400">👁 审查</span>;
      case 'backlog':
        return <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-gray-500/20 text-gray-400">📋 待办</span>;
    }
  };

  return (
    <Card className="bg-[#1A1A2E] border-[#2A2A3E] backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-purple-400" />
          <CardTitle className="text-lg font-semibold text-white">任务历史</CardTitle>
        </div>
        <span className="text-xs text-gray-400 cursor-pointer hover:text-white">查看全部</span>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="max-h-[280px] overflow-y-auto">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between p-4 hover:bg-[#2A2A3E] transition-all border-b border-[#2A2A3E]/50 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                {getStatusIcon(task.status)}
                <div>
                  <p className="text-sm font-medium text-white">
                    {task.title}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {task.timestamp}
                  </p>
                </div>
              </div>
              
              {getStatusLabel(task.status)}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
