"use client";

import { useRouter } from "next/navigation";
import AuthLayout from "@/components/auth/AuthLayout";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  const router = useRouter();

  const handleRegister = () => {
    // TODO: 회원가입 API 연동 (이메일 중복 등 실패 메시지 표시)
    router.push("/login");
  };

  return (
    <AuthLayout
      title="회원가입"
      footerText="이미 계정이 있으신가요?"
      linkLabel="로그인"
      linkHref="/login"
    >
      <RegisterForm onSubmit={handleRegister} />
    </AuthLayout>
  );
}
