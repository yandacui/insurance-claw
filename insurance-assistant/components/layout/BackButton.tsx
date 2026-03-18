"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface BackButtonProps {
  className?: string;
  onClick?: () => void;
}

export function BackButton({ className, onClick }: BackButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      router.back();
    }
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "flex items-center justify-center w-8 h-8 rounded-full active:bg-gray-100 transition-colors",
        className
      )}
    >
      <ChevronLeft className="w-6 h-6 text-wechat-text-primary" />
    </button>
  );
}
