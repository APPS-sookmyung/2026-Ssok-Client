"use client";

import { ReactNode, useEffect, useId, useRef } from "react";
import { useClickOutside } from "@/hooks/useClickOutside";
import CancelIcon from "@/assets/icons/common/cancel.svg";

export type ModalPosition = "top" | "center";

interface ModalProps {
  /** 모달 제목 (헤더 + 닫기 버튼이 함께 표시됨) */
  title?: ReactNode;
  /** 닫기 버튼 클릭 시 실행 */
  onClose: () => void;
  /**
   * ESC · 바깥 클릭 시 실행 (기본값: onClose)
   * 모달 안의 드롭다운을 먼저 닫아야 할 때처럼 동작을 바꾸고 싶을 때 사용
   */
  onDismiss?: () => void;
  /** 화면 상단(헤더 아래) 또는 정중앙 배치 */
  position?: ModalPosition;
  /** 패널 크기 · 여백 등 추가 스타일 (기본 너비 w-130) */
  className?: string;
  children: ReactNode;
}

const positionStyles: Record<ModalPosition, string> = {
  top: "items-start pt-26",
  center: "items-center",
};

// 공통 모달 (배경 오버레이 · ESC/바깥 클릭 닫기 · 배경 스크롤 방지)
export default function Modal({
  title,
  onClose,
  onDismiss,
  position = "center",
  className = "w-130",
  children,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useClickOutside(panelRef, onDismiss ?? onClose);

  // 모달이 열려있는 동안 배경 스크롤 방지
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-100 flex justify-center bg-black/30 ${positionStyles[position]}`}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        className={`flex max-h-[calc(100vh-8rem)] flex-col rounded-3xl bg-gray-50 p-6 shadow-xl ${className}`}
      >
        {title && (
          <div className="flex items-center justify-between">
            <h2
              id={titleId}
              className="text-heading-sm font-semibold text-gray-900"
            >
              {title}
            </h2>
            <button
              type="button"
              aria-label="닫기"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-200"
            >
              <CancelIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        )}

        {children}
      </div>
    </div>
  );
}
