"use client";

import { FormEvent, useState } from "react";
import { RegisterRequest } from "@/types/user";
import AuthField from "@/components/auth/AuthField";
import Button from "@/components/common/Button";

interface RegisterFormProps {
  onSubmit: (request: RegisterRequest) => void;
}

export default function RegisterForm({ onSubmit }: RegisterFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const isFilled = Boolean(email.trim() && password.trim() && name.trim());

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isFilled) return;
    onSubmit({ email: email.trim(), password, name: name.trim() });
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
        autoComplete="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="비밀번호를 입력해주세요"
      />
      <AuthField
        label="이름"
        type="text"
        name="name"
        autoComplete="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="이름을 입력해주세요"
      />
      <Button
        type="submit"
        size="lg"
        disabled={!isFilled}
        className="mt-3 w-full"
      >
        가입하기
      </Button>
    </form>
  );
}
