"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Heart,
  FileText,
  MessageSquare,
  FileCheck,
  UserCheck,
  BookOpen,
  Bell,
  Users,
  Gift,
  Share2,
  Activity,
  Mic,
  Sparkles,
  Search,
} from "lucide-react";
import { matchIntent } from "@/lib/mock-data/voice-intents";

const features = [
  {
    id: "health-report",
    title: "健康风险报告",
    description: "一键生成专业健康分析",
    icon: Activity,
    color: "bg-red-500",
    href: "/health-report",
    priority: "high",
  },
  {
    id: "ocr-report",
    title: "体检报告OCR",
    description: "智能识别体检数据",
    icon: FileText,
    color: "bg-blue-500",
    href: "/ocr-report",
    priority: "high",
  },
  {
    id: "needs-analysis",
    title: "保险需求分析",
    description: "AI对话式需求挖掘",
    icon: MessageSquare,
    color: "bg-green-500",
    href: "/needs-analysis",
    priority: "high",
  },
  {
    id: "customers",
    title: "客户智能管理",
    description: "AI客户分类与跟进",
    icon: Users,
    color: "bg-purple-500",
    href: "/customers",
    priority: "high",
  },
  {
    id: "policy-reader",
    title: "保单解读",
    description: "保单智能分析对比",
    icon: FileCheck,
    color: "bg-orange-500",
    href: "/policy-reader",
    priority: "medium",
  },
  {
    id: "underwriting",
    title: "核保预审",
    description: "健康告知智能评估",
    icon: UserCheck,
    color: "bg-cyan-500",
    href: "/underwriting",
    priority: "medium",
  },
  {
    id: "claim-guide",
    title: "理赔讲解",
    description: "理赔流程智能指引",
    icon: BookOpen,
    color: "bg-indigo-500",
    href: "/claim-guide",
    priority: "medium",
  },
  {
    id: "reminders",
    title: "跟单提醒",
    description: "智能客户跟进提醒",
    icon: Bell,
    color: "bg-yellow-500",
    href: "/reminders",
    priority: "low",
  },
  {
    id: "customer-care",
    title: "健康关怀",
    description: "客户关怀自动化",
    icon: Heart,
    color: "bg-pink-500",
    href: "/customer-care",
    priority: "low",
  },
  {
    id: "referral",
    title: "转介绍触发",
    description: "智能转介绍场景",
    icon: Share2,
    color: "bg-teal-500",
    href: "/referral",
    priority: "low",
  },
];

export default function HomePage() {
  const router = useRouter();
  const [searchInput, setSearchInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleVoiceInput = () => {
    setIsListening(true);

    // Simulate voice recognition
    setTimeout(() => {
      const mockVoiceInputs = [
        "帮我分析健康报告",
        "我想买保险",
        "查看客户",
        "今天有什么提醒",
        "怎么理赔",
      ];
      const randomInput =
        mockVoiceInputs[Math.floor(Math.random() * mockVoiceInputs.length)];
      setSearchInput(randomInput);
      setIsListening(false);

      // Auto process after voice input
      setTimeout(() => {
        handleSearch(randomInput);
      }, 300);
    }, 1500);
  };

  const handleSearch = async (text?: string) => {
    const query = text || searchInput;
    if (!query.trim()) return;

    setIsProcessing(true);

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 800));

    const intent = matchIntent(query);

    if (intent) {
      // Show success feedback
      setTimeout(() => {
        router.push(intent.route);
        setSearchInput("");
        setIsProcessing(false);
      }, 500);
    } else {
      // Show not found feedback
      alert("未能识别您的需求，请尝试:\n- 帮我分析健康报告\n- 我想买保险\n- 查看客户管理");
      setIsProcessing(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Navigation Bar */}
      <div className="wechat-navbar safe-area-top">
        <h1 className="wechat-navbar-title">保险智能助手</h1>
      </div>

      {/* Main Content */}
      <div className="pt-[56px] px-4">
        {/* Banner */}
        <div className="mt-4 mb-6 rounded-lg bg-gradient-to-r from-wechat-primary to-wechat-secondary p-6 text-white shadow-md">
          <h2 className="text-xl font-bold mb-2">🦅 Insurance Claw</h2>
          <p className="text-sm opacity-90">
            健康顾问 + 保险讲师 + 跟单助手 = 业绩翻倍
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>演示模式</span>
            </div>
          </div>
        </div>

        {/* AI Search Box */}
        <div className="mb-6 rounded-xl bg-white shadow-lg border border-gray-200 overflow-hidden">
          <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <span className="text-sm font-semibold text-gray-800">
                AI 智能助手
              </span>
            </div>
            <p className="text-xs text-gray-600">
              说出或输入您的需求，AI 自动跳转到对应功能
            </p>
          </div>

          <div className="p-4">
            <div className="flex gap-2">
              <button
                onClick={handleVoiceInput}
                disabled={isListening || isProcessing}
                className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                  isListening
                    ? "bg-red-500 animate-pulse"
                    : "bg-gradient-to-br from-purple-500 to-blue-600 hover:scale-105"
                } ${isProcessing ? "opacity-50" : ""}`}
                title="点击语音输入"
              >
                <Mic className="w-6 h-6 text-white" />
              </button>

              <div className="flex-1 relative">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={
                    isListening
                      ? "正在聆听..."
                      : isProcessing
                        ? "AI 识别中..."
                        : "说出或输入需求，如：帮我分析健康报告"
                  }
                  disabled={isListening || isProcessing}
                  className="w-full h-12 px-4 pr-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 transition-colors disabled:bg-gray-50 disabled:text-gray-600"
                />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>

              <button
                onClick={() => handleSearch()}
                disabled={!searchInput.trim() || isListening || isProcessing}
                className="w-12 h-12 rounded-xl bg-wechat-primary hover:bg-green-600 disabled:opacity-40 disabled:hover:bg-wechat-primary transition-all flex items-center justify-center"
                title="搜索"
              >
                {isProcessing ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Search className="w-5 h-5 text-white" />
                )}
              </button>
            </div>

            {/* Voice Animation */}
            {isListening && (
              <div className="mt-3 flex justify-center gap-1">
                <div className="w-1 h-6 bg-purple-500 rounded animate-pulse" />
                <div
                  className="w-1 h-10 bg-purple-500 rounded animate-pulse"
                  style={{ animationDelay: "0.1s" }}
                />
                <div
                  className="w-1 h-8 bg-purple-500 rounded animate-pulse"
                  style={{ animationDelay: "0.2s" }}
                />
                <div
                  className="w-1 h-12 bg-purple-500 rounded animate-pulse"
                  style={{ animationDelay: "0.3s" }}
                />
                <div
                  className="w-1 h-7 bg-purple-500 rounded animate-pulse"
                  style={{ animationDelay: "0.4s" }}
                />
              </div>
            )}

            {/* Quick Examples */}
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                "帮我分析健康报告",
                "我想买保险",
                "查看客户",
                "今天有什么提醒",
              ].map((example, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSearchInput(example);
                    handleSearch(example);
                  }}
                  disabled={isListening || isProcessing}
                  className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors disabled:opacity-50"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className="text-base font-semibold mb-3 text-wechat-text-primary">
            快速入口
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/health-report"
              className="wechat-card wechat-card-hover flex items-center gap-3 active:scale-95 transition-transform"
            >
              <div className="w-12 h-12 rounded-lg bg-red-500 flex items-center justify-center text-white">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <div className="font-medium text-sm">生成健康报告</div>
                <div className="text-xs text-wechat-text-tertiary">
                  快速建立信任
                </div>
              </div>
            </Link>
            <Link
              href="/needs-analysis"
              className="wechat-card wechat-card-hover flex items-center gap-3 active:scale-95 transition-transform"
            >
              <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center text-white">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <div className="font-medium text-sm">AI 需求分析</div>
                <div className="text-xs text-wechat-text-tertiary">
                  精准推荐方案
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="mb-6">
          <h3 className="text-base font-semibold mb-3 text-wechat-text-primary">
            全部功能
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.id}
                  href={feature.href}
                  className="wechat-card wechat-card-hover flex flex-col items-center justify-center py-4 active:scale-95 transition-transform"
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center text-white mb-2`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-medium text-center">
                    {feature.title}
                  </div>
                  <div className="text-[10px] text-wechat-text-tertiary text-center mt-1 px-1">
                    {feature.description}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Demo Notice */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start gap-2">
            <Gift className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-blue-900 mb-1">
                演示提示
              </div>
              <div className="text-xs text-blue-700">
                这是完整功能演示版本，所有数据均为模拟。点击任意功能开始体验 AI
                保险助手的强大能力。
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="wechat-tabbar safe-area-bottom">
        <Link href="/" className="wechat-tabbar-item active">
          <Heart className="w-6 h-6" />
          <span>首页</span>
        </Link>
        <Link href="/customers" className="wechat-tabbar-item">
          <Users className="w-6 h-6" />
          <span>客户</span>
        </Link>
        <Link href="/reminders" className="wechat-tabbar-item">
          <Bell className="w-6 h-6" />
          <span>提醒</span>
        </Link>
        <Link href="/customer-care" className="wechat-tabbar-item">
          <MessageSquare className="w-6 h-6" />
          <span>关怀</span>
        </Link>
      </div>
    </div>
  );
}
