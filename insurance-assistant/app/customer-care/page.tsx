"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mockCareContent } from "@/lib/mock-data/customer-care";
import {
  Heart,
  FileText,
  MessageCircle,
  Eye,
  ThumbsUp,
  Send,
  Calendar,
  ArrowRight,
} from "lucide-react";

export default function CustomerCarePage() {
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | string>("all");

  // Filter content
  const filteredContent =
    filter === "all"
      ? mockCareContent
      : mockCareContent.filter((c) => c.type === filter);

  // Content type config
  const contentTypeConfig: Record<string, { label: string; color: string }> = {
    "health-tip": { label: "健康贴士", color: "bg-green-100 text-green-700" },
    holiday: { label: "节日关怀", color: "bg-red-100 text-red-700" },
    "disease-prevention": {
      label: "疾病预防",
      color: "bg-orange-100 text-orange-700",
    },
    "insurance-knowledge": {
      label: "保险知识",
      color: "bg-blue-100 text-blue-700",
    },
  };

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar title="健康关怀" />

      <div className="pt-[56px] px-4">
        {/* Header */}
        <div className="mt-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-6 h-6 text-wechat-primary" />
            <h2 className="text-lg font-bold">客户关怀</h2>
          </div>
          <p className="text-sm text-wechat-text-secondary">
            定期发送健康小贴士,保持客户联系
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Card
            className="p-4 cursor-pointer hover:border-wechat-primary transition-colors"
            onClick={() => router.push("/customer-care/templates")}
          >
            <FileText className="w-8 h-8 text-wechat-primary mb-2" />
            <div className="font-medium mb-1">消息模板</div>
            <div className="text-xs text-wechat-text-tertiary">
              快速发送关怀消息
            </div>
          </Card>

          <Card
            className="p-4 cursor-pointer hover:border-wechat-primary transition-colors"
            onClick={() => alert("群发功能演示")}
          >
            <Send className="w-8 h-8 text-blue-500 mb-2" />
            <div className="font-medium mb-1">群发消息</div>
            <div className="text-xs text-wechat-text-tertiary">
              批量发送关怀内容
            </div>
          </Card>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              filter === "all"
                ? "bg-wechat-primary text-white"
                : "bg-gray-100 text-wechat-text-secondary"
            }`}
          >
            全部
          </button>
          {Object.entries(contentTypeConfig).map(([type, config]) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filter === type
                  ? "bg-wechat-primary text-white"
                  : "bg-gray-100 text-wechat-text-secondary"
              }`}
            >
              {config.label}
            </button>
          ))}
        </div>

        {/* Content List */}
        <div className="space-y-3 mb-6">
          {filteredContent.map((content) => {
            const config = contentTypeConfig[content.type];

            return (
              <Card
                key={content.id}
                className="p-4 cursor-pointer hover:border-wechat-primary transition-all"
                onClick={() => router.push(`/customer-care/${content.id}`)}
              >
                <div className="flex items-start gap-3">
                  {/* Thumbnail Placeholder */}
                  <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center flex-shrink-0">
                    <Heart className="w-10 h-10 text-wechat-primary" />
                  </div>

                  {/* Content Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <div className="font-medium line-clamp-1">
                        {content.title}
                      </div>
                      <ArrowRight className="w-4 h-4 text-wechat-text-tertiary flex-shrink-0 ml-2" />
                    </div>

                    <div className="text-sm text-wechat-text-secondary line-clamp-2 mb-2">
                      {content.summary}
                    </div>

                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${config.color}`}
                      >
                        {config.label}
                      </span>

                      <div className="flex items-center gap-3 text-xs text-wechat-text-tertiary">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {content.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <ThumbsUp className="w-3 h-3" />
                          {content.likes}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Auto Send Info */}
        <Card className="mb-6 p-4 bg-blue-50 border-blue-200">
          <div className="text-sm font-medium text-blue-900 mb-2 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            自动关怀功能
          </div>
          <div className="text-xs text-blue-700 space-y-1">
            <p>✓ 客户生日自动发送祝福</p>
            <p>✓ 节假日自动发送关怀</p>
            <p>✓ 体检季自动提醒体检</p>
            <p>• 保单周年提醒(可在设置中启用)</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="w-full mt-3"
            onClick={() => alert("自动关怀设置")}
          >
            管理自动关怀
          </Button>
        </Card>

        {/* Tips */}
        <Card className="mb-6 p-4 bg-green-50 border-green-200">
          <div className="text-sm font-medium text-green-900 mb-2">
            💡 使用建议
          </div>
          <div className="text-xs text-green-700 space-y-1">
            <p>1. 定期发送健康小贴士,保持客户联系</p>
            <p>2. 节假日发送祝福,增进客户关系</p>
            <p>3. 结合客户健康状况,个性化推送内容</p>
            <p>4. 避免过度打扰,保持适当频率</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
