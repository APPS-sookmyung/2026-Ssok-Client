import { ReactNode } from "react";
import SsokCharacter from "@/assets/icons/common/ssok-character.svg";

interface EmptyStateProps {
  title: string;
  description?: ReactNode;
  /** 버튼 등 다음 행동을 안내하는 영역 */
  children?: ReactNode;
  className?: string;
}

// 데이터가 없을 때 표시하는 공통 빈 상태 화면
export default function EmptyState({
  title,
  description,
  children,
  className = "",
}: EmptyStateProps) {
  return (
    <section
      className={`flex flex-col items-center justify-center text-center ${className}`}
    >
      <SsokCharacter className="h-24 w-24" aria-hidden="true" />
      <h2 className="mt-5 text-heading-lg font-bold text-gray-900">{title}</h2>
      {description && (
        <p className="mt-2 text-body-md text-gray-500">{description}</p>
      )}
      {children && <div className="mt-6">{children}</div>}
    </section>
  );
}
