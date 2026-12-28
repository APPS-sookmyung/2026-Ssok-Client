"use client";

import { useState } from "react";
import { addSpace } from "@/store/useSpaceStore";
import Button from "@/components/common/Button";
import EmptyState from "@/components/common/EmptyState";
import SpaceInput from "@/components/common/SpaceInput";

// 스페이스가 하나도 없을 때의 메인 화면 (신규 유저의 첫 화면)
export default function EmptySpace() {
  const [isCreating, setIsCreating] = useState(false);

  return (
    <main className="flex flex-1 overflow-y-auto bg-gray-100 p-6">
      <EmptyState
        className="m-auto"
        title="아직 스페이스가 없어요"
        description={
          <>
            스페이스를 만들고 흩어진 링크를 한곳에 모아보세요.
            <br />팀 스페이스는 왼쪽 사이드바의 + 버튼으로 만들 수 있어요.
          </>
        }
      >
        {isCreating ? (
          <div className="w-64">
            {/* 생성되면 메인 페이지가 새 스페이스로 이동시킴 */}
            <SpaceInput
              variant="User"
              onSubmit={(name) => addSpace(name, "PERSONAL")}
              onCancel={() => setIsCreating(false)}
            />
          </div>
        ) : (
          <Button size="lg" onClick={() => setIsCreating(true)}>
            개인 스페이스 만들기
          </Button>
        )}
      </EmptyState>
    </main>
  );
}
