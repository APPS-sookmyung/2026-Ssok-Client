import BookmarkBoard from "@/components/bookmark/BookmarkBoard";
import { getMockLibrary } from "@/constants/mockLibraries";

// 라이브러리 상세 (북마크 목록 · 코멘트 · 상세 패널)
export default async function LibraryPage({
  params,
}: {
  params: Promise<{ spaceId: string; libraryId: string }>;
}) {
  const { spaceId, libraryId } = await params;
  // TODO: API 연동 후 GET /api/spaces/{spaceId}/libraries/{libraryId} 로 교체
  const library = getMockLibrary(Number(spaceId), Number(libraryId));

  return (
    <BookmarkBoard
      libraryName={library?.name}
      // TODO: API 연동 후 GET 북마크 목록 결과로 교체
      initialBookmarks={library?.bookmarkCount === 0 ? [] : undefined}
    />
  );
}
