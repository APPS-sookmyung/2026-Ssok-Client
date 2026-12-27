import { ReactNode } from "react";
import Link from "next/link";

interface AuthLayoutProps {
  title: string;
  /** 하단 이동 링크 앞에 표시할 안내 문구 */
  footerText: string;
  linkLabel: string;
  linkHref: string;
  children: ReactNode;
}

// 로그인 · 회원가입 공통 레이아웃 (로고 · 제목 · 폼 · 하단 링크)
export default function AuthLayout({
  title,
  footerText,
  linkLabel,
  linkHref,
  children,
}: AuthLayoutProps) {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-white px-6 py-12">
      <section className="flex w-full max-w-100 flex-col">
        <img
          src="/ssok/logo.svg"
          alt="쏙"
          className="h-14 w-auto self-center object-contain"
        />
        <h1 className="mt-6 text-center text-display-sm font-extrabold text-gray-900">
          {title}
        </h1>

        {children}

        <p className="mt-6 text-center text-body-md font-semibold text-gray-500">
          {footerText}{" "}
          <Link
            href={linkHref}
            className="text-primary-400 hover:text-primary-600 active:text-primary-700"
          >
            {linkLabel}
          </Link>
        </p>
      </section>
    </main>
  );
}
