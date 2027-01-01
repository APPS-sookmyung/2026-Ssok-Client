"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { SpaceItem, WorkspaceType } from "@/types/workspace";
import { addSpace, useSpaces } from "@/store/useSpaceStore";
import IconCircle from "@/components/common/IconCircle";
import SpaceButton from "@/components/common/SpaceButton";
import SpaceInput from "@/components/common/SpaceInput";

import PlusIcon from "@/assets/icons/common/plus.svg";
import ArrowDownIcon from "@/assets/icons/arrow/arrow-down.svg";
import ArrowUpIcon from "@/assets/icons/arrow/arrow-up.svg";

interface WorkspaceSectionProps {
  title: string;
  type: WorkspaceType;
  items: SpaceItem[];
  selectedId: number | null;
  onSelect: (spaceId: number) => void;
  onAdd: (name: string, type: WorkspaceType) => void;
}

function WorkspaceSection({
  title,
  type,
  items,
  selectedId,
  onSelect,
  onAdd,
}: WorkspaceSectionProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const spaceVariant = type === "PERSONAL" ? "User" : "Team";

  return (
    <div className="flex flex-col gap-1">
      {/* 1. 헤더 (토글 + 추가) */}
      <div className="flex items-center justify-between px-2 py-1.5 text-body-sm font-semibold text-gray-500">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex items-center gap-2 hover:text-gray-900 transition-colors"
        >
          {isOpen ? (
            <ArrowUpIcon className="h-4 w-4 object-contain" />
          ) : (
            <ArrowDownIcon className="h-4 w-4 object-contain" />
          )}
          <span className="text-body-sm font-semibold tracking-tight">
            {title}
          </span>
        </button>

        <IconCircle
          size="sm"
          onClick={() => {
            setIsOpen(true);
            setIsCreating(true);
          }}
          altText="스페이스 추가"
          icon={PlusIcon}
        />
      </div>

      {/* 2. 스페이스 목록 및 생성 인풋 */}
      {isOpen && (
        <ul className="flex flex-col gap-1">
          {items.map((item) => (
            <li key={item.spaceId}>
              <SpaceButton
                variant={spaceVariant}
                spaceName={item.spaceName}
                isSelected={!isCreating && selectedId === item.spaceId}
                onClick={() => {
                  setIsCreating(false);
                  onSelect(item.spaceId);
                }}
              />
            </li>
          ))}

          {isCreating && (
            <li>
              <SpaceInput
                variant={spaceVariant}
                onSubmit={(name) => {
                  onAdd(name, type);
                  setIsCreating(false);
                }}
                onCancel={() => setIsCreating(false)}
              />
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

export default function Sidebar() {
  const spaces = useSpaces();
  const router = useRouter();
  const params = useParams<{ spaceId?: string }>();
  // 현재 주소의 spaceId로 선택 상태 표시
  const selectedSpaceId = params.spaceId ? Number(params.spaceId) : null;

  const handleSelectSpace = (spaceId: number) => {
    router.push(`/space/${spaceId}`);
  };

  const personalSpaces = spaces.filter((s) => s.type === "PERSONAL");
  const teamSpaces = spaces.filter((s) => s.type === "TEAM");

  const handleAddSpace = (name: string, type: WorkspaceType) => {
    const newSpace = addSpace(name, type);
    handleSelectSpace(newSpace.spaceId);
  };

  return (
    <aside className="flex h-full w-64 flex-col gap-2 border-r border-gray-300 bg-white px-6 pt-6 select-none">
      <WorkspaceSection
        title="개인 워크 스페이스"
        type="PERSONAL"
        items={personalSpaces}
        selectedId={selectedSpaceId}
        onSelect={handleSelectSpace}
        onAdd={handleAddSpace}
      />
      <WorkspaceSection
        title="팀 워크 스페이스"
        type="TEAM"
        items={teamSpaces}
        selectedId={selectedSpaceId}
        onSelect={handleSelectSpace}
        onAdd={handleAddSpace}
      />
    </aside>
  );
}
