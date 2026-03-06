'use client';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0A0A0F] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1A1A2E] border-r border-[#2A2A3E] flex-shrink-0 flex-col flex-col gap-2">
        <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-purple-500/20 text-purple-400">
          <span className="text-lg">🦞</span>
        </div>
        <span className="text-sm text-gray-400">Mission Control</span>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-6">
        {children}
      </main>
    </div>
  );
}
