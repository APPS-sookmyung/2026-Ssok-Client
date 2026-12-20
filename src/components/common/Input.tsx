"use client";

import { InputHTMLAttributes, ReactNode, Ref } from "react";

export type InputSize = "sm" | "md";

interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  ref?: Ref<HTMLInputElement>;
  size?: InputSize;
  /** 입력창 오른쪽에 표시할 아이콘 (예: 검색 아이콘) */
  rightIcon?: ReactNode;
  /** 에러 상태 (테두리 강조) */
  error?: boolean;
  /** 입력창 아래에 표시할 에러 메시지 */
  errorMessage?: string;
  /** 바깥 래퍼 추가 스타일 (너비 · 여백 등) */
  wrapperClassName?: string;
}

// 크기별 스타일
const sizeStyles: Record<InputSize, string> = {
  sm: "h-8 pl-4 font-semibold",
  md: "h-10.5 pl-6",
};
const rightPaddingStyles: Record<InputSize, { base: string; icon: string }> = {
  sm: { base: "pr-4", icon: "pr-2" },
  md: { base: "pr-6", icon: "pr-4" },
};

// 공통 입력창
export default function Input({
  ref,
  size = "md",
  rightIcon,
  error = false,
  errorMessage,
  wrapperClassName = "",
  disabled,
  className = "",
  ...props
}: InputProps) {
  const hasError = error || !!errorMessage;
  const rightPadding = rightIcon
    ? rightPaddingStyles[size].icon
    : rightPaddingStyles[size].base;

  return (
    <div className={`flex flex-col gap-1 ${wrapperClassName}`}>
      <div
        className={`flex items-center gap-2 rounded-lg bg-gray-100 text-body-sm ${sizeStyles[size]} ${rightPadding} ${
          hasError
            ? "ring-1 ring-error-600"
            : "focus-within:ring-1 focus-within:ring-primary-400"
        } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
      >
        <input
          ref={ref}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          className={`min-w-0 flex-1 bg-transparent text-gray-900 placeholder:text-gray-500 focus:outline-none disabled:cursor-not-allowed ${className}`}
          {...props}
        />
        {rightIcon && (
          <span className="flex shrink-0 items-center" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </div>
      {errorMessage && (
        <p role="alert" className="text-caption-lg text-error-600">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
