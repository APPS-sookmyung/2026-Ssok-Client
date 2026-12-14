import RecentSites from "@/components/library/RecentSites";
import Folder from "@/components/library/Folder";
import NewFolder from "@/components/library/NewFolder";

// 메인 (최근 저장 사이트 · 라이브러리 폴더 목록)
export default function MainPage() {
  // '/onboarding'으로 이동
  // redirect("/onboarding");

  return (
    <main className="flex-1 overflow-y-auto bg-gray-100 p-6">
      <div>
        <div className="pb-12">
          <div className="text-body-lg font-semibold text-gray-900 pb-4">
            최근 저장 사이트 &gt;{" "}
          </div>
          <div className="grid grid-cols-5 items-center justify-center gap-4">
            <RecentSites />
          </div>
        </div>
        <div>
          <div className="text-gray-900 gap-1 pb-4 text-body-lg font-semibold">
            라이브러리
          </div>
          <div className="grid grid-cols-7 items-center justify-center gap-6">
            <Folder />
            <NewFolder />
          </div>
        </div>
      </div>
    </main>
  );
}
