"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavigationBarProps {
  title: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
  className?: string;
}

export function NavigationBar({
  title,
  showBack = true,
  rightAction,
  className,
}: NavigationBarProps) {
  const router = useRouter();

  return (
    <div
      className={cn(
        "wechat-navbar safe-area-top",
        className
      )}
    >
      {showBack && (
        <button
          onClick={() => router.back()}
          className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full active:bg-gray-100 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-wechat-text-primary" />
        </button>
      )}
      <h1 className="wechat-navbar-title">{title}</h1>
      {rightAction && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          {rightAction}
        </div>
      )}
    </div>
  );
}
