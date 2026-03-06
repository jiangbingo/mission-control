'use client';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center">
      <h1 className="text-2xl font-bold text-white">Dashboard 测试页面</h1>
      <p className="text-gray-400">如果你看到这个页面，说明 Sidebar 正常工作</p>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#1A1A2E] p-4 rounded-lg">
          <p className="text-gray-300">测试卡片 1</p>
        </div>
        <div className="bg-[#1A1A2E] p-4 rounded-lg">
          <p className="text-gray-300">测试卡片 2</p>
        </div>
        <div className="bg-[#1A1A2E] p-4 rounded-lg">
          <p className="text-gray-300">测试卡片 3</p>
        </div>
      </div>
    </div>
  );
}
