"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Users,
  Share2,
  Gift,
  TrendingUp,
  CheckCircle,
  Star,
  Image as ImageIcon,
  Download,
} from "lucide-react";

export default function ReferralPage() {
  const router = useRouter();
  const [selectedCustomer, setSelectedCustomer] = useState<string>("");

  // Mock referral triggers
  const referralTriggers = [
    {
      id: "trigger-001",
      customerId: "customer-003",
      customerName: "王先生",
      reason: "体检结果良好",
      description: "客户最近体检各项指标正常,健康状况良好,是转介绍的最佳时机",
      score: 90,
      suggestedAction: "发送转介绍海报,邀请推荐朋友和家人",
    },
    {
      id: "trigger-002",
      customerId: "customer-008",
      customerName: "杨女士",
      reason: "保障配置完善",
      description: "客户已配齐重疾、医疗、意外、寿险,对保险认可度高",
      score: 85,
      suggestedAction: "分享健康管理心得,引导转介绍",
    },
    {
      id: "trigger-003",
      customerId: "customer-005",
      customerName: "陈先生",
      reason: "理赔体验良好",
      description: "客户最近成功理赔,对服务满意度很高",
      score: 95,
      suggestedAction: "趁热打铁,请客户推荐亲友",
    },
  ];

  // Mock referral stats
  const referralStats = {
    totalReferrals: 23,
    successfulReferrals: 15,
    pendingReferrals: 8,
    conversionRate: 65,
  };

  const handleGeneratePoster = (customerName: string) => {
    setSelectedCustomer(customerName);
    router.push(`/referral/poster?customer=${customerName}`);
  };

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar title="转介绍触发" />

      <div className="pt-[56px] px-4">
        {/* Header */}
        <div className="mt-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-6 h-6 text-wechat-primary" />
            <h2 className="text-lg font-bold">转介绍管理</h2>
          </div>
          <p className="text-sm text-wechat-text-secondary">
            识别转介绍时机,扩大客户网络
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Card className="p-3">
            <div className="text-xs text-wechat-text-tertiary mb-1">
              转介绍总数
            </div>
            <div className="text-2xl font-bold text-wechat-primary">
              {referralStats.totalReferrals}
            </div>
          </Card>
          <Card className="p-3">
            <div className="text-xs text-wechat-text-tertiary mb-1">
              成功转化率
            </div>
            <div className="text-2xl font-bold text-green-600">
              {referralStats.conversionRate}%
            </div>
          </Card>
          <Card className="p-3">
            <div className="text-xs text-wechat-text-tertiary mb-1">
              成功转介绍
            </div>
            <div className="text-2xl font-bold text-blue-600">
              {referralStats.successfulReferrals}
            </div>
          </Card>
          <Card className="p-3">
            <div className="text-xs text-wechat-text-tertiary mb-1">
              进行中
            </div>
            <div className="text-2xl font-bold text-orange-600">
              {referralStats.pendingReferrals}
            </div>
          </Card>
        </div>

        {/* Trigger Opportunities */}
        <div className="mb-6">
          <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-wechat-primary" />
            转介绍时机 ({referralTriggers.length})
          </h3>

          <div className="space-y-3">
            {referralTriggers.map((trigger) => (
              <Card key={trigger.id} className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center flex-shrink-0">
                    <Gift className="w-6 h-6 text-wechat-primary" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <div className="font-medium">{trigger.customerName}</div>
                        <div className="text-xs text-wechat-text-tertiary">
                          {trigger.reason}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-semibold text-yellow-700">
                          {trigger.score}
                        </span>
                      </div>
                    </div>

                    <div className="text-sm text-wechat-text-secondary mb-3">
                      {trigger.description}
                    </div>

                    <div className="p-2 bg-blue-50 rounded-lg mb-3">
                      <div className="text-xs text-blue-900">
                        <strong>建议:</strong> {trigger.suggestedAction}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => handleGeneratePoster(trigger.customerName)}
                      >
                        <ImageIcon className="w-3 h-3 mr-1" />
                        生成海报
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => alert(`联系 ${trigger.customerName}`)}
                      >
                        <Share2 className="w-3 h-3 mr-1" />
                        立即联系
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Referral Benefits */}
        <Card className="mb-6 p-4 bg-purple-50 border-purple-200">
          <h3 className="text-base font-semibold mb-3 text-purple-900">
            🎁 转介绍奖励
          </h3>
          <div className="space-y-2 text-sm text-purple-800">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
              <span>
                <strong>推荐人:</strong> 每成功转介绍 1 人,赠送 100 元购物卡
              </span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
              <span>
                <strong>被推荐人:</strong> 首年保费享受 95 折优惠
              </span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
              <span>
                <strong>业务员:</strong> 转介绍佣金提升 20%
              </span>
            </div>
          </div>
        </Card>

        {/* Referral Triggers Explanation */}
        <Card className="mb-6 p-4">
          <h3 className="text-base font-semibold mb-3">转介绍触发条件</h3>
          <div className="space-y-2 text-sm text-wechat-text-secondary">
            <div className="flex items-start gap-2">
              <TrendingUp className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
              <span>
                <strong>健康改善:</strong> 体检结果正常或健康指标改善
              </span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
              <span>
                <strong>保障完善:</strong> 配齐四大险种,保障充足
              </span>
            </div>
            <div className="flex items-start gap-2">
              <Gift className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
              <span>
                <strong>理赔满意:</strong> 成功理赔且服务满意度高
              </span>
            </div>
            <div className="flex items-start gap-2">
              <Star className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
              <span>
                <strong>服务认可:</strong> 多次互动,关系良好
              </span>
            </div>
          </div>
        </Card>

        {/* Tips */}
        <Card className="mb-6 p-4 bg-blue-50 border-blue-200">
          <div className="text-sm font-medium text-blue-900 mb-2">
            💡 转介绍技巧
          </div>
          <div className="text-xs text-blue-700 space-y-1">
            <p>1. 选择合适的时机,不要过度打扰客户</p>
            <p>2. 强调转介绍对朋友的好处,不只是优惠</p>
            <p>3. 提供专业的海报和话术,方便客户分享</p>
            <p>4. 及时跟进被推荐人,提供优质服务</p>
            <p>5. 对推荐人表示感谢,建立长期关系</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
