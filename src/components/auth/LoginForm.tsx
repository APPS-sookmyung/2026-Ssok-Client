"use client";

import { FormEvent, useState } from "react";
import { LoginRequest } from "@/types/user";
import AuthField from "@/components/auth/AuthField";
import Button from "@/components/common/Button";

interface LoginFormProps {
  onSubmit: (request: LoginRequest) => void;
}

export default function LoginForm({ onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const isFilled = Boolean(email.trim() && password.trim());

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isFilled) return;
    onSubmit({ email: email.trim(), password });
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
      <AuthField
        label="이메일"
        type="email"
        name="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="이메일을 입력해주세요"
      />
      <AuthField
        label="비밀번호"
        type="password"
        name="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="비밀번호를 입력해주세요"
      />
      <Button
        type="submit"
        size="lg"
        disabled={!isFilled}
        className="mt-3 w-full"
      >
        로그인
      </Button>
    </form>
  );
}
