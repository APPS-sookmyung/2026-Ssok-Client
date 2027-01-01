import { ApiResponse } from "@/types/api";
import { SpaceItem } from "@/types/workspace";

export const MOCK_SPACE_RESPONSE: ApiResponse<SpaceItem[]> = {
  status: 200,
  success: true,
  message: "space list retrieved successfully",
  data: [
    {
      spaceId: 1,
      spaceName: "개인",
      type: "PERSONAL",
      bookmarkCount: 35,
    },
    {
      spaceId: 2,
      spaceName: "캡스톤 프로젝트",
      type: "TEAM",
      bookmarkCount: 82,
    },
  ],
};
