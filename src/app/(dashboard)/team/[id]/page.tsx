// 팀 스페이스 페이지
// TODO: 팀 스페이스 UI 구현 및 params.id 로 데이터 조회 (API 연동)
export default async function TeamSpacePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="flex-1 overflow-y-auto bg-gray-100 p-6">
      <p className="text-body-lg font-semibold text-gray-900">
        팀 스페이스 {id}
      </p>
    </main>
  );
}
