"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/layout/Header";
import OnboardingSurvey from "@/components/onboarding/OnboardingSurvey";
import OnboardingComplete from "@/components/onboarding/OnboardingComplete";
import { EXTENSION_URL } from "@/constants/extension";

export default function OnboardingPage() {
  const router = useRouter();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (purposes: string[]) => {
    // TODO: 온보딩 답변 제출 API 연동
    console.log("onboarding purposes:", purposes);
    setIsSubmitted(true);
  };

  const handleInstall = () => {
    // 설치 페이지는 새 탭으로 열고, 현재 탭은 메인으로 이동
    window.open(EXTENSION_URL, "_blank", "noopener,noreferrer");
    router.push("/");
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Header variant="onboarding" onInstall={handleInstall} />

      <main
        className={`flex flex-1 justify-center px-6 ${
          isSubmitted ? "items-center pb-26" : "items-start pt-2"
        }`}
      >
        {isSubmitted ? (
          <OnboardingComplete onInstall={handleInstall} />
        ) : (
          <OnboardingSurvey onSubmit={handleSubmit} />
        )}
      </main>
    </div>
  );
}
