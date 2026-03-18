"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mockReminders } from "@/lib/mock-data/reminders";
import {
  Calendar,
  Phone,
  MessageCircle,
  CheckCircle,
  Clock,
  Bell,
  TrendingUp,
  Gift,
  FileText,
  Plus,
} from "lucide-react";

export default function RemindersPage() {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [filter, setFilter] = useState<"all" | "today" | "upcoming" | "completed">(
    "today"
  );

  // Filter reminders
  const today = new Date().toISOString().split("T")[0];
  const filteredReminders = mockReminders.filter((reminder) => {
    if (filter === "today") {
      return reminder.date === today && !reminder.completed;
    } else if (filter === "upcoming") {
      return reminder.date > today && !reminder.completed;
    } else if (filter === "completed") {
      return reminder.completed;
    }
    return true;
  });

  // Count by type
  const todayCount = mockReminders.filter(
    (r) => r.date === today && !r.completed
  ).length;
  const upcomingCount = mockReminders.filter(
    (r) => r.date > today && !r.completed
  ).length;
  const completedCount = mockReminders.filter((r) => r.completed).length;

  // Reminder type config
  const reminderConfig: Record<
    string,
    { label: string; icon: any; color: string }
  > = {
    "follow-up": {
      label: "跟进提醒",
      icon: Phone,
      color: "text-blue-500",
    },
    renewal: {
      label: "续保提醒",
      icon: FileText,
      color: "text-orange-500",
    },
    birthday: {
      label: "生日祝福",
      icon: Gift,
      color: "text-pink-500",
    },
    checkup: {
      label: "体检提醒",
      icon: TrendingUp,
      color: "text-green-500",
    },
    referral: {
      label: "转介绍跟进",
      icon: MessageCircle,
      color: "text-purple-500",
    },
  };

  const handleComplete = (reminderId: string) => {
    // In real app, this would update the reminder status
    alert(`提醒 ${reminderId} 已标记为完成`);
  };

  const handleContact = (phone: string) => {
    alert(`拨打电话：${phone}`);
  };

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar title="跟单提醒" />

      <div className="pt-[56px] px-4">
        {/* Stats Cards */}
        <div className="mt-4 mb-4 grid grid-cols-3 gap-3">
          <Card className="p-3 text-center">
            <div className="text-2xl font-bold text-red-600">{todayCount}</div>
            <div className="text-xs text-wechat-text-tertiary">今日待办</div>
          </Card>
          <Card className="p-3 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {upcomingCount}
            </div>
            <div className="text-xs text-wechat-text-tertiary">未来提醒</div>
          </Card>
          <Card className="p-3 text-center">
            <div className="text-2xl font-bold text-green-600">
              {completedCount}
            </div>
            <div className="text-xs text-wechat-text-tertiary">已完成</div>
          </Card>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          <button
            onClick={() => setFilter("today")}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              filter === "today"
                ? "bg-wechat-primary text-white"
                : "bg-gray-100 text-wechat-text-secondary"
            }`}
          >
            <Clock className="w-4 h-4 inline mr-1" />
            今日提醒 ({todayCount})
          </button>
          <button
            onClick={() => setFilter("upcoming")}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              filter === "upcoming"
                ? "bg-wechat-primary text-white"
                : "bg-gray-100 text-wechat-text-secondary"
            }`}
          >
            <Bell className="w-4 h-4 inline mr-1" />
            未来提醒 ({upcomingCount})
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              filter === "completed"
                ? "bg-wechat-primary text-white"
                : "bg-gray-100 text-wechat-text-secondary"
            }`}
          >
            <CheckCircle className="w-4 h-4 inline mr-1" />
            已完成 ({completedCount})
          </button>
        </div>

        {/* Reminder List */}
        {filteredReminders.length === 0 ? (
          <Card className="p-8 text-center">
            <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <div className="text-sm text-wechat-text-tertiary">
              暂无{filter === "today" ? "今日" : filter === "upcoming" ? "未来" : "已完成"}提醒
            </div>
          </Card>
        ) : (
          <div className="space-y-3 mb-6">
            {filteredReminders.map((reminder) => {
              const config = reminderConfig[reminder.type];
              const Icon = config.icon;

              return (
                <Card
                  key={reminder.id}
                  className={`p-4 ${reminder.completed ? "opacity-60" : ""}`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 ${config.color}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <div className="font-medium">{reminder.title}</div>
                          <div className="text-xs text-wechat-text-tertiary">
                            {config.label}
                          </div>
                        </div>
                        {reminder.completed && (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        )}
                      </div>

                      <div className="text-sm text-wechat-text-secondary mb-2">
                        {reminder.description}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-xs text-wechat-text-tertiary">
                          <Calendar className="w-3 h-3 inline mr-1" />
                          {reminder.date} · {reminder.customerName}
                        </div>

                        {!reminder.completed && (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-7 text-xs"
                              onClick={() => handleContact("138****8888")}
                            >
                              <Phone className="w-3 h-3 mr-1" />
                              联系
                            </Button>
                            <Button
                              size="sm"
                              className="h-7 text-xs"
                              onClick={() => handleComplete(reminder.id)}
                            >
                              <CheckCircle className="w-3 h-3 mr-1" />
                              完成
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* Add Reminder Button */}
        <Button
          className="fixed bottom-20 right-4 w-14 h-14 rounded-full shadow-lg"
          size="icon"
          onClick={() => router.push("/reminders/create")}
        >
          <Plus className="w-6 h-6" />
        </Button>

        {/* Tips */}
        <Card className="mb-6 p-4 bg-blue-50 border-blue-200">
          <div className="text-sm font-medium text-blue-900 mb-2">
            💡 提醒功能提示
          </div>
          <div className="text-xs text-blue-700 space-y-1">
            <p>• 今日提醒会在首页显示红点提示</p>
            <p>• 完成提醒后会自动归档到"已完成"</p>
            <p>• 可一键拨打电话或发送微信消息</p>
            <p>• 支持自定义添加各类提醒</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
