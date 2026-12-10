"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function ToastNotification() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[150] pointer-events-none">
      <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#1C1C1C] text-white text-xs sm:text-sm font-medium shadow-xl border border-white/10">
        <CheckCircle2 className="w-4 h-4 text-[#FECC09] shrink-0" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}
