import RecentSites from "@/components/library/RecentSites";
import Folder from "@/components/library/Folder";
import NewFolder from "@/components/library/NewFolder";
import EmptyState from "@/components/common/EmptyState";
import { getMockLibraries } from "@/constants/mockLibraries";

// 스페이스 메인 (최근 저장 사이트 · 라이브러리 폴더 목록)
// 개인(PERSONAL) · 팀(TEAM) 스페이스 공용
export default async function SpacePage({
  params,
}: {
  params: Promise<{ spaceId: string }>;
}) {
  const { spaceId } = await params;
  // TODO: API 연동 후 GET /api/spaces/{spaceId}/libraries 로 교체
  const libraries = getMockLibraries(Number(spaceId));
  const isEmpty = libraries.length === 0;

  return (
    <main className="flex-1 overflow-y-auto bg-gray-100 p-6">
      <div>
        <div className="pb-12">
          <div className="text-body-lg font-semibold text-gray-900 pb-4">
            최근 저장 사이트 &gt;{" "}
          </div>
          {/* TODO: API 연동 후 최근 저장 사이트 목록 기준으로 판단 */}
          {isEmpty ? (
            <p className="text-body-md text-gray-500">
              최근 저장한 사이트가 없어요.
            </p>
          ) : (
            <div className="grid grid-cols-5 items-center justify-center gap-4">
              <RecentSites />
            </div>
          )}
        </div>
        <div>
          <div className="text-gray-900 gap-1 pb-4 text-body-lg font-semibold">
            라이브러리
          </div>
          {isEmpty ? (
            <EmptyState
              className="py-12"
              title="아직 라이브러리가 없어요"
              description="라이브러리를 만들어 링크를 주제별로 정리해보세요."
            >
              <NewFolder />
            </EmptyState>
          ) : (
            <div className="grid grid-cols-7 items-center justify-center gap-6">
              {libraries.map((library) => (
                <Folder key={library.libraryId} library={library} />
              ))}
              <NewFolder />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
