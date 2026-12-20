"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

interface TagProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  children: ReactNode;
  /** 선택 상태 */
  selected?: boolean;
}

// 공통 태그 (라이브러리 선택 칩 등)
// onClick이 있으면 선택 가능한 버튼, 없으면 단순 라벨로 표시
export default function Tag({
  children,
  selected = false,
  onClick,
  className = "",
  type = "button",
  ...props
}: TagProps) {
  const style = `inline-flex h-6.5 items-center rounded-full border bg-white px-2 text-body-sm font-bold ${
    selected
      ? "border-primary-400 text-primary-400"
      : "border-gray-300 text-gray-900"
  } ${className}`;

  if (!onClick) {
    return <span className={style}>{children}</span>;
  }

  return (
    <button
      type={type}
      aria-pressed={selected}
      onClick={onClick}
      className={`${style} transition-colors hover:border-gray-400`}
      {...props}
    >
      {children}
    </button>
  );
}
