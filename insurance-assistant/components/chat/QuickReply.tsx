"use client";

import { Button } from "@/components/ui/button";

interface QuickReplyProps {
  options: string[];
  onSelect: (option: string) => void;
  disabled?: boolean;
}

export function QuickReply({ options, onSelect, disabled }: QuickReplyProps) {
  if (options.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {options.map((option, index) => (
        <Button
          key={index}
          variant="outline"
          size="sm"
          onClick={() => onSelect(option)}
          disabled={disabled}
          className="text-xs h-8 rounded-full border-wechat-primary text-wechat-primary hover:bg-green-50"
        >
          {option}
        </Button>
      ))}
    </div>
  );
}
