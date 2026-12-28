import { Library } from "@/types/library";

// TODO: API 연동 후 제거 (GET /api/spaces/{spaceId}/libraries)
export const MOCK_LIBRARIES: Library[] = [
  { libraryId: 1, spaceId: 1, name: "UX/UI 스터디", bookmarkCount: 12, createdAt: "2026-11-01T12:00:00" },
  { libraryId: 2, spaceId: 1, name: "포트폴리오", bookmarkCount: 8, createdAt: "2026-11-02T12:00:00" },
  { libraryId: 3, spaceId: 1, name: "중간고사", bookmarkCount: 5, createdAt: "2026-11-03T12:00:00" },
  { libraryId: 4, spaceId: 1, name: "바이브 코딩", bookmarkCount: 10, createdAt: "2026-11-04T12:00:00" },
  { libraryId: 5, spaceId: 2, name: "BX 스터디", bookmarkCount: 30, createdAt: "2026-11-05T12:00:00" },
  { libraryId: 6, spaceId: 2, name: "공모전", bookmarkCount: 52, createdAt: "2026-11-06T12:00:00" },
  // 북마크 0개 빈 상태 확인용
  { libraryId: 7, spaceId: 2, name: "새 라이브러리", bookmarkCount: 0, createdAt: "2026-11-07T12:00:00" },
];

export const getMockLibraries = (spaceId: number) =>
  MOCK_LIBRARIES.filter((library) => library.spaceId === spaceId);

export const getMockLibrary = (spaceId: number, libraryId: number) =>
  MOCK_LIBRARIES.find(
    (library) =>
      library.spaceId === spaceId && library.libraryId === libraryId,
  );
