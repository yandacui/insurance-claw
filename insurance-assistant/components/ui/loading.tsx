import { cn } from "@/lib/utils";

interface LoadingProps {
  className?: string;
  text?: string;
}

export function Loading({ className, text = "加载中..." }: LoadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        className
      )}
    >
      <div className="flex gap-2">
        <div className="w-2 h-2 rounded-full bg-wechat-primary wechat-loading-dot"></div>
        <div className="w-2 h-2 rounded-full bg-wechat-primary wechat-loading-dot"></div>
        <div className="w-2 h-2 rounded-full bg-wechat-primary wechat-loading-dot"></div>
      </div>
      {text && (
        <p className="text-sm text-wechat-text-secondary">{text}</p>
      )}
    </div>
  );
}

export function LoadingSpinner({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-current border-r-transparent motion-reduce:animate-[spin_1.5s_linear_infinite]",
        className
      )}
      role="status"
    >
      <span className="sr-only">加载中...</span>
    </div>
  );
}
