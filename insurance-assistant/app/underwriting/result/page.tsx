"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { UnderwritingResult } from "@/lib/mock-data/underwriting";
import {
  CheckCircle,
  AlertTriangle,
  XCircle,
  Clock,
  TrendingUp,
  Shield,
  Share2,
} from "lucide-react";

export default function UnderwritingResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<UnderwritingResult | null>(null);

  useEffect(() => {
    const storedResult = sessionStorage.getItem("underwritingResult");
    if (storedResult) {
      setResult(JSON.parse(storedResult));
    } else {
      router.push("/underwriting");
    }
  }, [router]);

  if (!result) {
    return null;
  }

  // Decision styling
  const decisionConfig = {
    standard: {
      icon: CheckCircle,
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      textColor: "text-green-900",
      iconColor: "text-green-500",
    },
    surcharged: {
      icon: TrendingUp,
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      textColor: "text-yellow-900",
      iconColor: "text-yellow-500",
    },
    excluded: {
      icon: AlertTriangle,
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      textColor: "text-orange-900",
      iconColor: "text-orange-500",
    },
    postponed: {
      icon: Clock,
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      textColor: "text-blue-900",
      iconColor: "text-blue-500",
    },
    declined: {
      icon: XCircle,
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      textColor: "text-red-900",
      iconColor: "text-red-500",
    },
  };

  const config = decisionConfig[result.decision];
  const Icon = config.icon;

  // Product status styling
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "可投保":
        return "bg-green-100 text-green-700";
      case "加费":
        return "bg-yellow-100 text-yellow-700";
      case "除外":
        return "bg-orange-100 text-orange-700";
      case "拒保":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar
        title="核保结果"
        rightAction={
          <button className="text-wechat-primary text-sm">
            <Share2 className="w-5 h-5" />
          </button>
        }
      />

      <div className="pt-[56px] px-4">
        {/* Result Card */}
        <Card className={`mt-4 mb-4 p-4 ${config.bgColor} ${config.borderColor}`}>
          <div className="flex items-start gap-3">
            <Icon className={`w-8 h-8 ${config.iconColor} flex-shrink-0 mt-0.5`} />
            <div className="flex-1">
              <div className={`text-lg font-bold ${config.textColor} mb-1`}>
                {result.decisionLabel}
              </div>
              <div className={`text-sm ${config.textColor} opacity-90`}>
                预审置信度：{result.confidence}%
              </div>
            </div>
          </div>
        </Card>

        {/* Reasoning */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3">核保依据</h3>
          <div className="space-y-2">
            {result.reasoning.map((reason, index) => (
              <div
                key={index}
                className="flex items-start gap-2 text-sm text-wechat-text-secondary"
              >
                <AlertTriangle className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                <span>{reason}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Available Products */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-500" />
            可投保产品
          </h3>
          <div className="space-y-3">
            {result.availableProducts.map((product, index) => (
              <div
                key={index}
                className="p-3 border border-wechat-border rounded-lg"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="font-medium">{product.type}</div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded ${getStatusBadge(product.status)}`}
                  >
                    {product.status}
                  </span>
                </div>

                {product.surchargeRate && (
                  <div className="text-xs text-yellow-700 bg-yellow-50 px-2 py-1 rounded mb-2">
                    加费比例：{product.surchargeRate}
                  </div>
                )}

                {product.exclusions && product.exclusions.length > 0 && (
                  <div className="text-xs text-orange-700 bg-orange-50 px-2 py-1 rounded mb-2">
                    除外责任：{product.exclusions.join("、")}
                  </div>
                )}

                {product.notes && (
                  <div className="text-xs text-wechat-text-tertiary">
                    {product.notes}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Recommendations */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3">专业建议</h3>
          <div className="space-y-2">
            {result.recommendations.map((rec, index) => (
              <div
                key={index}
                className="flex items-start gap-2 text-sm text-wechat-text-secondary"
              >
                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{rec}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Improvement Suggestions */}
        {result.improvementSuggestions && result.improvementSuggestions.length > 0 && (
          <Card className="mb-4 p-4 border-blue-200 bg-blue-50">
            <h3 className="text-base font-semibold mb-3 text-blue-900">
              健康改善建议
            </h3>
            <div className="space-y-2">
              {result.improvementSuggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2 text-sm text-blue-800"
                >
                  <TrendingUp className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span>{suggestion}</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Actions */}
        <div className="space-y-3 mb-6">
          <Button className="w-full" onClick={() => router.push("/underwriting")}>
            重新核保
          </Button>
          <Button variant="outline" className="w-full">
            <Share2 className="w-4 h-4 mr-2" />
            分享核保结果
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
        <Card className="mb-6 p-4 bg-yellow-50 border-yellow-200">
          <div className="text-sm font-medium text-yellow-900 mb-2">
            ⚠️ 重要提示
          </div>
          <div className="text-xs text-yellow-700 space-y-1">
            <p>
              1. 本结果为 AI
              预审，最终以保险公司正式核保结果为准
            </p>
            <p>2. 不同保险公司核保标准可能有差异，建议多家尝试</p>
            <p>3. 如有健康异常，建议如实告知，避免后续理赔纠纷</p>
            <p>4. 改善健康指标后可重新申请，争取更优承保条件</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
