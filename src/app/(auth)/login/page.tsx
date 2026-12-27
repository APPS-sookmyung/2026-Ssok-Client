"use client";

import { useRouter } from "next/navigation";
import AuthLayout from "@/components/auth/AuthLayout";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = () => {
    // TODO: 로그인 API 연동 (토큰 저장 · 실패 메시지 표시)
    router.push("/");
  };

  return (
    <AuthLayout
      title="로그인"
      footerText="아직 회원이 아니신가요?"
      linkLabel="회원가입"
      linkHref="/register"
    >
      <LoginForm onSubmit={handleLogin} />
    </AuthLayout>
  );
}
