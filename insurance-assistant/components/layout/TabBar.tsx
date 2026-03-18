"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Users, Bell, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  {
    id: "home",
    label: "首页",
    icon: Heart,
    href: "/",
  },
  {
    id: "customers",
    label: "客户",
    icon: Users,
    href: "/customers",
  },
  {
    id: "reminders",
    label: "提醒",
    icon: Bell,
    href: "/reminders",
  },
  {
    id: "care",
    label: "关怀",
    icon: MessageSquare,
    href: "/customer-care",
  },
];

export function TabBar() {
  const pathname = usePathname();

  return (
    <div className="wechat-tabbar safe-area-bottom">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = pathname === tab.href;

        return (
          <Link
            key={tab.id}
            href={tab.href}
            className={cn(
              "wechat-tabbar-item",
              isActive && "active"
            )}
          >
            <Icon className="w-6 h-6" />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
