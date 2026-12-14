import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import SsokChat from "@/components/chat/SsokChat";

// 대시보드 공통 레이아웃 (헤더 · 사이드바 · 쏙 AI 채팅)
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-white">
      {/* 상단 헤더 */}
      <Header variant="default" />

      {/* 하단 본문 */}
      <div className="relative flex flex-1 overflow-hidden">
        {/* 좌측 사이드바 영역 */}
        <aside className="shrink-0 overflow-y-auto border-r border-gray-100 bg-white">
          <Sidebar />
        </aside>

        {/* 우측 메인 콘텐츠 영역 (각 페이지) */}
        {children}

        {/* 플로팅 버튼 + 쏙 AI 채팅 패널 */}
        <SsokChat />
      </div>
    </div>
  );
}
