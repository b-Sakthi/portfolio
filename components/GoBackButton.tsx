"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export function GoBackButton() {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
      return;
    }
    router.push("/");
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] border border-[#2A2A2A] bg-[#141414] px-5 py-3 font-display text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      <span>Go Back</span>
    </button>
  );
}
