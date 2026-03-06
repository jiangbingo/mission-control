'use client';

import { SidebarProvider, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Separator } from '@/components/ui/separator';
import { useQuery } from '@tanstack/react-query';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: healthData } = useQuery({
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

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-[#0A0A0F]">
        {/* Header */}
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-[#2A2A3E] px-4">
          <SidebarTrigger className="-ml-1 text-gray-400 hover:text-white" />
          <Separator orientation="vertical" className="mr-2 h-4 bg-[#2A2A3E]" />
          <span className="text-white font-semibold">Mission Control</span>
          <div className="flex-1" />
          <div className="flex items-center gap-2">
            <div className={`w-2.5 h-2.5 rounded-full ${
              healthData?.status === 'ok' ? 'bg-green-500 animate-pulse' : 'bg-red-500'
            }`} />
            <span className="text-sm text-gray-400 font-medium">
              {healthData?.status === 'ok' ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
