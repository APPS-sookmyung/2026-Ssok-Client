export type WorkspaceType = "PERSONAL" | "TEAM";

// S01 스페이스 생성 요청 (POST /api/spaces)
export interface SpaceCreateRequest {
  spaceName: string;
  description?: string | null;
  type: WorkspaceType;
}

// S01 스페이스 생성 응답 (POST /api/spaces)
export interface SpaceCreateResponse {
  spaceId: number;
  spaceName: string;
  description: string | null;
  type: WorkspaceType;
}

// S02 스페이스 목록의 항목 (GET /api/spaces)
export interface SpaceItem {
  spaceId: number;
  spaceName: string;
  type: WorkspaceType;
  bookmarkCount: number;
}

// S03 스페이스 상세 응답 (GET /api/spaces/{spaceId})
export interface SpaceDetailResponse extends SpaceItem {
  description: string | null;
  ownerId: number;
  memberCount: number;
  createdAt: string;
}
