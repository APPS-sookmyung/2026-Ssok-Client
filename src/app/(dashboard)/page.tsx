import { redirect } from "next/navigation";
import { MOCK_SPACE_RESPONSE } from "@/constants/mockSpaces";

// 루트 진입 시 첫 번째 스페이스로 이동
// TODO: API 연동 후 스페이스 목록 조회 결과로 교체 (스페이스가 없으면 빈 상태 화면)
export default function DashboardPage() {
  const firstSpace = MOCK_SPACE_RESPONSE.data[0];

  redirect(`/space/${firstSpace.spaceId}`);
}
