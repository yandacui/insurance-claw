"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mockOCRResults } from "@/lib/mock-data/ocr-results";
import {
  CheckCircle,
  AlertTriangle,
  FileText,
  TrendingUp,
  Share2,
} from "lucide-react";
import Link from "next/link";

function OCRResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reportId = searchParams.get("id");

  const [ocrResult, setOcrResult] = useState(mockOCRResults[reportId || ""]);

  useEffect(() => {
    if (!reportId || !mockOCRResults[reportId]) {
      router.push("/ocr-report");
    } else {
      setOcrResult(mockOCRResults[reportId]);
    }
  }, [reportId, router]);

  if (!ocrResult) {
    return null;
  }

  const { extractedData, confidence } = ocrResult;
  const abnormalIndicators = extractedData.indicators.filter(
    (ind) => ind.status !== "normal"
  );
  const normalIndicators = extractedData.indicators.filter(
    (ind) => ind.status === "normal"
  );

  // 按类别分组指标
  const groupedIndicators = extractedData.indicators.reduce(
    (acc, indicator) => {
      if (!acc[indicator.category]) {
        acc[indicator.category] = [];
      }
      acc[indicator.category].push(indicator);
      return acc;
    },
    {} as Record<string, typeof extractedData.indicators>
  );

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar
        title="识别结果"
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
                识别成功！
              </div>
              <div className="text-sm text-green-700">
                识别准确率 {confidence}%，共提取 {extractedData.indicators.length}{" "}
                项指标
              </div>
            </div>
          </div>
        </Card>

        {/* Patient Info */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3">基本信息</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">姓名</span>
              <span className="font-medium">{extractedData.patientName}</span>
            </div>
            {extractedData.age && (
              <div className="flex justify-between">
                <span className="text-wechat-text-secondary">年龄</span>
                <span className="font-medium">{extractedData.age}岁</span>
              </div>
            )}
            {extractedData.gender && (
              <div className="flex justify-between">
                <span className="text-wechat-text-secondary">性别</span>
                <span className="font-medium">
                  {extractedData.gender === "male" ? "男" : "女"}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">体检日期</span>
              <span className="font-medium">{extractedData.testDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">体检医院</span>
              <span className="font-medium">{extractedData.hospital}</span>
            </div>
          </div>
        </Card>

        {/* Summary */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3">指标汇总</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-red-50 rounded-lg border border-red-200">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <span className="text-xs text-red-700">异常指标</span>
              </div>
              <div className="text-2xl font-bold text-red-600">
                {abnormalIndicators.length}
              </div>
            </div>
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-xs text-green-700">正常指标</span>
              </div>
              <div className="text-2xl font-bold text-green-600">
                {normalIndicators.length}
              </div>
            </div>
          </div>
        </Card>

        {/* Abnormal Indicators */}
        {abnormalIndicators.length > 0 && (
          <Card className="mb-4 p-4 border-red-200">
            <h3 className="text-base font-semibold mb-3 flex items-center gap-2 text-red-600">
              <AlertTriangle className="w-5 h-5" />
              异常指标详情
            </h3>
            <div className="space-y-2">
              {abnormalIndicators.map((ind, i) => (
                <div
                  key={i}
                  className="p-3 bg-red-50 rounded-lg border border-red-200"
                >
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <span className="font-medium">{ind.name}</span>
                      <span className="text-xs text-wechat-text-tertiary ml-2">
                        {ind.category}
                      </span>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${
                        ind.status === "high"
                          ? "bg-red-500 text-white"
                          : ind.status === "low"
                            ? "bg-blue-500 text-white"
                            : "bg-orange-500 text-white"
                      }`}
                    >
                      {ind.status === "high"
                        ? "偏高"
                        : ind.status === "low"
                          ? "偏低"
                          : "异常"}
                    </span>
                  </div>
                  <div className="text-sm text-wechat-text-secondary">
                    检测值：{ind.value}
                    {ind.unit} · 正常范围：{ind.normalRange}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* All Indicators by Category */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3">全部指标</h3>
          <div className="space-y-4">
            {Object.entries(groupedIndicators).map(([category, indicators]) => (
              <div key={category}>
                <div className="text-sm font-medium text-wechat-primary mb-2">
                  {category}
                </div>
                <div className="space-y-2">
                  {indicators.map((ind, i) => (
                    <div
                      key={i}
                      className={`p-2 rounded text-sm ${
                        ind.status !== "normal"
                          ? "bg-red-50 border border-red-200"
                          : "bg-gray-50"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{ind.name}</span>
                        <span
                          className={
                            ind.status !== "normal"
                              ? "text-red-600 font-medium"
                              : "text-green-600"
                          }
                        >
                          {ind.value}
                          {ind.unit}
                        </span>
                      </div>
                      <div className="text-xs text-wechat-text-tertiary mt-1">
                        正常范围：{ind.normalRange}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="space-y-3 mb-6">
          <Link href={`/health-report`}>
            <Button className="w-full">
              <TrendingUp className="w-4 h-4 mr-2" />
              生成健康风险报告
            </Button>
          </Link>
          <Button variant="outline" className="w-full">
            <FileText className="w-4 h-4 mr-2" />
            下载识别结果
          </Button>
        </div>

        {/* Tips */}
        <Card className="mb-6 p-4 bg-yellow-50 border-yellow-200">
          <div className="text-sm font-medium text-yellow-900 mb-2">
            💡 下一步建议
          </div>
          <div className="text-xs text-yellow-700 space-y-1">
            <p>1. 点击"生成健康风险报告"获取详细的健康分析</p>
            <p>2. AI会自动评估疾病风险并推荐保险方案</p>
            <p>3. 可将报告分享给客户，快速建立信任</p>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function OCRResultPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <OCRResultContent />
    </Suspense>
  );
}
