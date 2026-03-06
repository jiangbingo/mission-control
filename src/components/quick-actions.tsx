'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Power, Loader2, Settings, FileText } from 'lucide-react';
import { useState } from 'react';

const quickActions = [
  { id: 'restart', icon: Power, label: '重启 Gateway', color: 'red' },
  { id: 'backup', icon: FileText, label: '备份配置', color: 'blue' },
  { id: 'logs', icon: FileText, label: '清理日志', color: 'purple' },
  { id: 'settings', icon: Settings, label: '系统设置', color: 'gray' },
];

export function QuickActions() {
  const [loading, setLoading] = useState<string | null>(null);

  const handleAction = async (actionId: string) => {
    setLoading(actionId);
    // 模拟操作延迟
    setTimeout(() => {
      setLoading(null);
    }, 1500);
  };

  const getColorClass = (color: string) => {
    switch (color) {
      case 'red':
        return 'text-red-400';
      case 'blue':
        return 'text-blue-400';
      case 'purple':
        return 'text-purple-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <Card className="bg-[#1A1A2E] border-[#2A2A3E] backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <Power className="w-5 h-5 text-purple-400" />
          <CardTitle className="text-lg font-semibold text-white">快速操作</CardTitle>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-2">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={() => handleAction(action.id)}
              disabled={loading === action.id}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left ${
                loading === action.id 
                  ? 'bg-[#3A3A4E] cursor-wait' 
                  : 'bg-[#2A2A3E] hover:bg-[#3A3A4E] active:scale-[0.98]'
              }`}
            >
              {loading === action.id ? (
                <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
              ) : (
                <Icon className={`w-4 h-4 ${getColorClass(action.color)}`} />
              )}
              <span className="font-medium text-white">{action.label}</span>
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
}
