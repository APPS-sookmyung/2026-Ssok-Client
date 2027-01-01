"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { SpaceItem, WorkspaceType } from "@/types/workspace";
import { useClickOutside } from "@/hooks/useClickOutside";

import UserIcon from "@/assets/icons/common/user.svg";
import TeamIcon from "@/assets/icons/common/team.svg";
import ArrowDownIcon from "@/assets/icons/arrow/arrow-down.svg";

interface SpaceSelectProps {
  spaces: SpaceItem[];
  value: SpaceItem["spaceId"] | null;
  onChange: (spaceId: SpaceItem["spaceId"]) => void;
  /** 버튼 이름으로 읽힐 라벨 요소의 id */
  labelId: string;
}

const SPACE_GROUPS: {
  type: WorkspaceType;
  title: string;
  Icon: typeof UserIcon;
}[] = [
  { type: "PERSONAL", title: "개인 워크 스페이스", Icon: UserIcon },
  { type: "TEAM", title: "팀 워크 스페이스", Icon: TeamIcon },
];

// 스페이스 선택 드롭다운 (개인 · 팀 구분)
export default function SpaceSelect({
  spaces,
  value,
  onChange,
  labelId,
}: SpaceSelectProps) {
  const id = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const selectedSpace = spaces.find((s) => s.spaceId === value);

  const close = useCallback(() => setIsOpen(false), []);
  useClickOutside(containerRef, close, isOpen);

  // ESC: 링크 업로드 창은 유지하고 목록만 닫음
  // 바깥 창의 ESC 핸들러보다 먼저 실행되도록 캡처 단계에서 처리
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      setIsOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("keydown", handleKeyDown, true);
    return () => document.removeEventListener("keydown", handleKeyDown, true);
  }, [isOpen]);

  const handleSelect = (spaceId: SpaceItem["spaceId"]) => {
    onChange(spaceId);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative mt-2">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby={`${labelId} ${id}-value`}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-9.5 w-full items-center justify-between gap-2 rounded-lg bg-gray-200 px-3 text-left text-body-sm font-semibold text-gray-900 focus:outline-none focus:ring-1 focus:ring-primary-400"
      >
        <span id={`${id}-value`} className="truncate">
          {selectedSpace?.spaceName ?? "스페이스를 선택해주세요"}
        </span>
        <ArrowDownIcon
          className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-labelledby={labelId}
          className="scrollbar-hide absolute inset-x-0 top-full z-10 mt-2 flex max-h-50 flex-col gap-2 overflow-y-auto rounded-2xl border border-gray-200 bg-white p-2 shadow-lg"
        >
          {SPACE_GROUPS.map(({ type, title, Icon }) => {
            const items = spaces.filter((s) => s.type === type);
            if (items.length === 0) return null;

            return (
              <div
                key={type}
                role="group"
                aria-labelledby={`${id}-${type}`}
                className="flex flex-col"
              >
                <span
                  id={`${id}-${type}`}
                  className="px-2 py-1 text-caption-lg font-semibold text-gray-500"
                >
                  {title}
                </span>
                {items.map((space) => {
                  const isSelected = space.spaceId === value;
                  return (
                    <button
                      key={space.spaceId}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelect(space.spaceId)}
                      className={`flex w-full items-center gap-2 rounded-lg p-2 text-left text-body-sm font-semibold hover:bg-gray-100 active:bg-gray-200 ${isSelected ? "text-primary-400" : "text-gray-900"}`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{space.spaceName}</span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
