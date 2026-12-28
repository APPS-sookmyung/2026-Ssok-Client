"use client";

import { redirect } from "next/navigation";
import { useSpaces } from "@/store/useSpaceStore";
import EmptySpace from "@/components/library/EmptySpace";

// 루트 진입 시 첫 번째 스페이스로 이동, 스페이스가 없으면 빈 상태 화면
// TODO: API 연동 후 목록 조회가 끝난 뒤에 판단 (로딩 중 빈 상태가 보이지 않도록)
export default function DashboardPage() {
  const [firstSpace] = useSpaces();

  if (!firstSpace) return <EmptySpace />;

  redirect(`/space/${firstSpace.spaceId}`);
}
