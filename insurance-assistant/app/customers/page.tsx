"use client";

import { useState } from "react";
import Link from "next/link";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { TabBar } from "@/components/layout/TabBar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockCustomers } from "@/lib/mock-data/customers";
import {
  Users,
  Star,
  TrendingUp,
  AlertCircle,
  Calendar,
  Phone,
  Search,
  Filter,
  Sparkles,
} from "lucide-react";

export default function CustomersPage() {
  const [filter, setFilter] = useState<"all" | "today">("all");
  const [sortBy, setSortBy] = useState<"priority" | "recent">("priority");

  // Today's contact recommendations (priority >= 4)
  const todayRecommendations = mockCustomers.filter((c) => c.priority >= 4);

  // Sort customers
  const sortedCustomers = [...mockCustomers].sort((a, b) => {
    if (sortBy === "priority") {
      return b.priority - a.priority;
    }
    return new Date(b.lastContact).getTime() - new Date(a.lastContact).getTime();
  });

  const displayCustomers =
    filter === "today" ? todayRecommendations : sortedCustomers;

  const getTagColor = (tag: string) => {
    if (tag.includes("高价值")) return "bg-purple-100 text-purple-700";
    if (tag.includes("风险")) return "bg-red-100 text-red-700";
    if (tag.includes("续保")) return "bg-orange-100 text-orange-700";
    if (tag.includes("加保")) return "bg-green-100 text-green-700";
    if (tag.includes("观望")) return "bg-blue-100 text-blue-700";
    return "bg-gray-100 text-gray-700";
  };

  const getPriorityStars = (priority: number) => {
    return Array(priority)
      .fill(0)
      .map((_, i) => (
        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
      ));
  };

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar
        title="客户管理"
        showBack={false}
        rightAction={
          <button className="text-wechat-primary">
            <Search className="w-5 h-5" />
          </button>
        }
      />

      <div className="pt-[56px] px-4">
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3 mt-4 mb-4">
          <Card className="p-3 text-center">
            <div className="text-2xl font-bold text-wechat-primary">
              {mockCustomers.length}
            </div>
            <div className="text-xs text-wechat-text-tertiary mt-1">
              客户总数
            </div>
          </Card>
          <Card className="p-3 text-center">
            <div className="text-2xl font-bold text-orange-500">
              {todayRecommendations.length}
            </div>
            <div className="text-xs text-wechat-text-tertiary mt-1">
              今日待联系
            </div>
          </Card>
          <Card className="p-3 text-center">
            <div className="text-2xl font-bold text-green-500">
              {mockCustomers.filter((c) => c.coverageGap.hasGap).length}
            </div>
            <div className="text-xs text-wechat-text-tertiary mt-1">
              潜在加保
            </div>
          </Card>
        </div>

        {/* AI Feature Banner */}
        <Card className="mb-4 p-4 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
          <div className="flex items-start gap-2">
            <Sparkles className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-purple-900 mb-1">
                AI 智能客户分析
              </div>
              <div className="text-xs text-purple-700 mb-2">
                自动分析客户画像，智能推荐今日应联系客户，提高跟进效率
              </div>
              <Link href="/customers/segmentation">
                <Button size="sm" variant="outline" className="h-7 text-xs">
                  查看分组视图
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-2 flex-1">
            <button
              onClick={() => setFilter("all")}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                filter === "all"
                  ? "bg-wechat-primary text-white"
                  : "bg-white text-wechat-text-secondary border border-wechat-border"
              }`}
            >
              全部客户
            </button>
            <button
              onClick={() => setFilter("today")}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors relative ${
                filter === "today"
                  ? "bg-wechat-primary text-white"
                  : "bg-white text-wechat-text-secondary border border-wechat-border"
              }`}
            >
              今日推荐
              {todayRecommendations.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {todayRecommendations.length}
                </span>
              )}
            </button>
          </div>
          <button className="p-2 border border-wechat-border rounded-lg">
            <Filter className="w-5 h-5 text-wechat-text-secondary" />
          </button>
        </div>

        {/* Customer List */}
        <div className="space-y-3 mb-6">
          {displayCustomers.map((customer) => (
            <Link key={customer.id} href={`/customers/${customer.id}`}>
              <Card className="p-4 hover:border-wechat-primary transition-colors cursor-pointer">
                <div className="flex items-start gap-3">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white font-bold flex-shrink-0">
                    {customer.name[0]}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{customer.name}</span>
                        <span className="text-xs text-wechat-text-tertiary">
                          {customer.age}岁 · {customer.occupation}
                        </span>
                      </div>
                      <div className="flex">{getPriorityStars(customer.priority)}</div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-2">
                      {customer.tags.map((tag, i) => (
                        <span
                          key={i}
                          className={`text-xs px-2 py-0.5 rounded-full ${getTagColor(tag)}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-xs text-wechat-text-tertiary">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>最后联系：{customer.lastContact}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        <span>{customer.interactionCount}次互动</span>
                      </div>
                    </div>

                    {/* Coverage Gap Warning */}
                    {customer.coverageGap.hasGap && (
                      <div className="mt-2 flex items-center gap-1 text-xs text-orange-600">
                        <AlertCircle className="w-3 h-3" />
                        <span>
                          缺少{customer.coverageGap.missingTypes.join("、")}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Quick Actions */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      alert(`拨打 ${customer.phone}`);
                    }}
                    className="p-2 rounded-full bg-wechat-primary text-white"
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <TabBar />
    </div>
  );
}
