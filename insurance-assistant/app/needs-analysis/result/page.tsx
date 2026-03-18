"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { InsurancePlan } from "@/lib/mock-data/needs-analysis";
import {
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  FileText,
  Share2,
  Shield,
  Heart,
  Zap,
  Home,
} from "lucide-react";

export default function NeedsAnalysisResultPage() {
  const router = useRouter();
  const [plan, setPlan] = useState<InsurancePlan | null>(null);

  useEffect(() => {
    // Load plan from sessionStorage
    const storedPlan = sessionStorage.getItem("insurancePlan");
    if (storedPlan) {
      setPlan(JSON.parse(storedPlan));
    } else {
      // No plan, redirect back
      router.push("/needs-analysis");
    }
  }, [router]);

  if (!plan) {
    return null;
  }

  // Icon mapping for product types
  const productIcons: Record<string, any> = {
    重疾险: Shield,
    医疗险: Heart,
    意外险: Zap,
    定期寿险: Home,
    防癌险: Shield,
    防癌医疗险: Heart,
  };

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar
        title="保险方案"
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
                方案生成成功！
              </div>
              <div className="text-sm text-green-700">
                AI 已根据您的情况定制专属保险方案
              </div>
            </div>
          </div>
        </Card>

        {/* Plan Overview */}
        <Card className="mb-4 p-4">
          <h3 className="text-lg font-bold mb-2">{plan.title}</h3>
          <p className="text-sm text-wechat-text-secondary mb-4">
            {plan.description}
          </p>

          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div>
              <div className="text-xs text-blue-700 mb-1">年度保费预算</div>
              <div className="text-2xl font-bold text-blue-600">
                {plan.totalPremium}
              </div>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-500" />
          </div>
        </Card>

        {/* Product List */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3">推荐产品组合</h3>
          <div className="space-y-3">
            {plan.products.map((product, index) => {
              const Icon = productIcons[product.type] || Shield;
              return (
                <div
                  key={index}
                  className="p-3 border border-wechat-border rounded-lg hover:border-wechat-primary transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium">{product.type}</div>
                        <div className="text-xs text-wechat-text-tertiary">
                          {product.name}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${
                        product.priority === "高"
                          ? "bg-red-100 text-red-700"
                          : product.priority === "中"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {product.priority}优先级
                    </span>
                  </div>
                  <div className="text-sm text-wechat-text-secondary mb-2">
                    {product.coverage}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-wechat-text-tertiary">
                      年保费
                    </span>
                    <span className="text-base font-bold text-wechat-primary">
                      {product.premium}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Coverage Gaps */}
        {plan.coverageGaps.length > 0 && (
          <Card className="mb-4 p-4 border-yellow-200 bg-yellow-50">
            <h3 className="text-base font-semibold mb-3 flex items-center gap-2 text-yellow-900">
              <AlertTriangle className="w-5 h-5" />
              保障缺口提示
            </h3>
            <div className="space-y-2">
              {plan.coverageGaps.map((gap, index) => (
                <div
                  key={index}
                  className="text-sm text-yellow-800 flex items-start gap-2"
                >
                  <span className="text-yellow-600">•</span>
                  <span>{gap}</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Recommendations */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3">专业建议</h3>
          <div className="space-y-2">
            {plan.recommendations.map((rec, index) => (
              <div
                key={index}
                className="text-sm text-wechat-text-secondary flex items-start gap-2"
              >
                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{rec}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="space-y-3 mb-6">
          <Button className="w-full">
            <FileText className="w-4 h-4 mr-2" />
            下载方案 PDF
          </Button>
          <Button variant="outline" className="w-full">
            <Share2 className="w-4 h-4 mr-2" />
            分享给客户
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => router.push("/")}
          >
            返回首页
          </Button>
        </div>

        {/* Tips */}
        <Card className="mb-6 p-4 bg-blue-50 border-blue-200">
          <div className="text-sm font-medium text-blue-900 mb-2">
            💡 下一步操作
          </div>
          <div className="text-xs text-blue-700 space-y-1">
            <p>1. 将此方案发送给客户查看</p>
            <p>2. 根据客户反馈调整保额和产品</p>
            <p>3. 使用"核保预审"功能检查可投保性</p>
            <p>4. 准备投保材料，协助客户完成投保</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
