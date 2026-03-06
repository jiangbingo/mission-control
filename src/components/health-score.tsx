'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, CheckCircle, Activity } from 'lucide-react';
import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { useQuery } from '@tanstack/react-query';

interface HealthMetric {
  timestamp: string;
  score: number;
  status: 'healthy' | 'warning' | 'critical';
}

export function HealthScore() {
  const [healthMetrics, setHealthMetrics] = useState<HealthMetric[]>([]);
  
  useEffect(() => {
    const now = new Date();
    const metrics: HealthMetric[] = [];
    
    for (let i = 23; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60 * 60 * 1000);
      const randomScore = 60 + Math.random() * 40; // 60-100
      const status = randomScore > 80 ? 'healthy' : randomScore > 60 ? 'warning' : 'critical';
      
      metrics.push({
        timestamp: time.toISOString(),
        score: randomScore,
        status,
      });
    }
    
    setHealthMetrics(metrics);
  }, []);

  const { data: healthData, isLoading } = useQuery({
    queryKey: ['health'],
    queryFn: async () => {
      try {
        const res = await fetch('/api/health');
        if (!res.ok) return { status: 'error' };
        return res.json();
      } catch {
        return { status: 'error' };
      }
    },
    refetchInterval: 30000,
  });

  const currentScore = healthMetrics[healthMetrics.length - 1]?.score || 70;
  const currentStatus = currentScore > 80 ? 'healthy' : currentScore > 60 ? 'warning' : 'critical';
  const criticalCount = healthMetrics.filter(m => m.status === 'critical').length;
  const warningCount = healthMetrics.filter(m => m.status === 'warning').length;

  return (
    <Card className="bg-[#1A1A2E] border-[#2A2A3E] backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-purple-400" />
          <CardTitle className="text-lg font-semibold text-white">健康评分</CardTitle>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="text-center py-8">
          <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full mb-4 ${
            currentStatus === 'healthy' 
              ? 'bg-green-500/20' 
              : currentStatus === 'warning' 
              ? 'bg-yellow-500/20' 
              : 'bg-red-500/20'
          }`}>
            {currentStatus === 'healthy' && <CheckCircle className="w-16 h-16 text-green-400" />}
            {currentStatus === 'warning' && <AlertTriangle className="w-16 h-16 text-yellow-400" />}
            {currentStatus === 'critical' && <AlertTriangle className="w-16 h-16 text-red-400" />}
          </div>
          
          <div className="text-5xl font-bold text-white mb-2">
            {Math.round(currentScore)}
          </div>
          
          <span className={`inline-block px-3 py-1 rounded text-xs font-medium ${
            currentStatus === 'healthy' 
              ? 'bg-green-500/20 text-green-400'
              : currentStatus === 'warning' 
              ? 'bg-yellow-500/20 text-yellow-400'
              : 'bg-red-500/20 text-red-400'
          }`}>
            {currentStatus === 'healthy' && '✓ 健康'}
            {currentStatus === 'warning' && '⚠ 警告'}
            {currentStatus === 'critical' && '🚨 危险'}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="bg-[#0A0A0F] rounded-lg p-3">
            <p className="text-2xl font-bold text-red-400">{criticalCount}</p>
            <p className="text-xs text-gray-400">严重问题</p>
          </div>
          <div className="bg-[#0A0A0F] rounded-lg p-3">
            <p className="text-2xl font-bold text-yellow-400">{warningCount}</p>
            <p className="text-xs text-gray-400">警告问题</p>
          </div>
        </div>

        <div className="h-[180px] mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={healthMetrics}>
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
                dataKey="score" 
                domain={[0, 100]}
                tick={{ fontSize: 12, fill: '#9CA3AF' }}
                stroke="#3A3A4E"
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1A2E', border: '1px solid #3A3A4E', borderRadius: '8px' }}
                labelStyle={{ color: '#9CA3AF' }}
              />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#A78BFA" 
                strokeWidth={2} 
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0, fill: '#A78BFA' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
