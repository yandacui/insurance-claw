"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mockPolicies } from "@/lib/mock-data/policies";
import type { Policy } from "@/lib/types";
import {
  CheckCircle,
  AlertTriangle,
  Shield,
  FileText,
  Share2,
  TrendingUp,
  X,
} from "lucide-react";

export default function PolicyDetailPage() {
  const router = useRouter();
  const params = useParams();
  const policyId = params.id as string;

  const [policy, setPolicy] = useState<Policy | null>(null);

  useEffect(() => {
    const found = mockPolicies.find((p) => p.id === policyId);
    if (!found) {
      router.push("/policy-reader");
    } else {
      setPolicy(found);
    }
  }, [policyId, router]);

  if (!policy) {
    return null;
  }

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar
        title="保单详情"
        rightAction={
          <button className="text-wechat-primary text-sm">
            <Share2 className="w-5 h-5" />
          </button>
        }
      />

      <div className="pt-[56px] px-4">
        {/* Success Card */}
        <Card className="mt-4 mb-4 p-4 bg-green-50 border-green-200">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-semibold text-green-900 mb-1">
                解读成功！
              </div>
              <div className="text-sm text-green-700">
                AI 已完成保单分析，请查看详细信息
              </div>
            </div>
          </div>
        </Card>

        {/* Basic Info */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3">保单基本信息</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">保险产品</span>
              <span className="font-medium">{policy.policyName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">保单号</span>
              <span className="font-medium">{policy.policyNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">险种类型</span>
              <span className="font-medium">{policy.type}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">保险公司</span>
              <span className="font-medium">{policy.insuranceCompany}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">保额</span>
              <span className="font-medium text-wechat-primary">
                {policy.coverage.toLocaleString()}元
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">年缴保费</span>
              <span className="font-medium">{policy.premium.toLocaleString()}元</span>
            </div>
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">缴费期限</span>
              <span className="font-medium">{policy.paymentPeriod}年</span>
            </div>
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">保障期限</span>
              <span className="font-medium">{policy.coveragePeriod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">生效日期</span>
              <span className="font-medium">{policy.startDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">保单状态</span>
              <span className={`font-medium ${policy.status === 'active' ? 'text-green-600' : 'text-gray-600'}`}>
                {policy.status === 'active' ? '生效中' : policy.status === 'pending' ? '待生效' : '已过期'}
              </span>
            </div>
          </div>
        </Card>

        {/* Coverage Details */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-500" />
            保障责任
          </h3>
          <div className="space-y-3">
            {policy.benefits.map((benefit, index) => (
              <div key={index} className="p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-start gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">{benefit.name}</div>
                    <div className="text-xs text-wechat-text-secondary mt-1">
                      {benefit.description}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-green-700 bg-white px-2 py-1 rounded">
                  赔付：{benefit.amount.toLocaleString()}元
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Exclusions */}
        <Card className="mb-4 p-4 border-red-200 bg-red-50">
          <h3 className="text-base font-semibold mb-3 flex items-center gap-2 text-red-600">
            <X className="w-5 h-5" />
            除外责任（重要）
          </h3>
          <div className="space-y-2">
            {policy.exclusions.map((exclusion, index) => (
              <div
                key={index}
                className="flex items-start gap-2 text-sm text-red-800"
              >
                <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <span>{exclusion}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* AI Analysis */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            AI 智能分析
          </h3>
          <div className="space-y-2">
            <div className="text-sm text-wechat-text-secondary flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
              <span>该保单保障责任完整，覆盖{policy.benefits.length}项保障内容</span>
            </div>
            <div className="text-sm text-wechat-text-secondary flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
              <span>建议关注除外责任，避免理赔纠纷</span>
            </div>
            <div className="text-sm text-wechat-text-secondary flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
              <span>保单状态正常，按时缴费可持续享受保障</span>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="space-y-3 mb-6">
          <Button className="w-full" onClick={() => router.push("/policy-reader/compare")}>
            <FileText className="w-4 h-4 mr-2" />
            对比多份保单
          </Button>
          <Button variant="outline" className="w-full">
            <Share2 className="w-4 h-4 mr-2" />
            分享解读结果
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => router.push("/policy-reader")}
          >
            返回保单列表
          </Button>
        </div>

        {/* Tips */}
        <Card className="mb-6 p-4 bg-blue-50 border-blue-200">
          <div className="text-sm font-medium text-blue-900 mb-2">
            💡 使用建议
          </div>
          <div className="text-xs text-blue-700 space-y-1">
            <p>1. 重点关注除外责任，避免理赔纠纷</p>
            <p>2. 根据缺口分析，考虑补充相应保险</p>
            <p>3. 保单对比功能可帮助客户优化配置</p>
            <p>4. 定期审视保障是否与家庭变化匹配</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
