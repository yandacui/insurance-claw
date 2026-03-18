"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mockHealthReports } from "@/lib/mock-data/health-reports";
import { Activity, FileText, Sparkles } from "lucide-react";

export default function HealthReportPage() {
  const router = useRouter();
  const [selectedReport, setSelectedReport] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!selectedReport) {
      alert("请选择一个体检报告");
      return;
    }

    setIsGenerating(true);

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Navigate to result page
    router.push(`/health-report/${selectedReport}`);
  };

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar title="健康风险报告" />

      <div className="pt-[56px] px-4">
        {/* Header */}
        <div className="mt-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-6 h-6 text-wechat-primary" />
            <h2 className="text-lg font-bold">AI 健康风险分析</h2>
          </div>
          <p className="text-sm text-wechat-text-secondary">
            上传体检数据，AI 自动识别健康风险，推荐保险方案
          </p>
        </div>

        {/* Demo Notice */}
        <Card className="mb-6 p-4 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-2">
            <Sparkles className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-blue-900 mb-1">
                演示提示
              </div>
              <div className="text-xs text-blue-700">
                请从下方选择预设体检报告，体验 AI 健康风险分析功能
              </div>
            </div>
          </div>
        </Card>

        {/* Select Report */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold mb-3">选择体检报告</h3>
          <div className="space-y-3">
            {mockHealthReports.map((report) => {
              const abnormalCount = report.indicators.filter(
                (ind) => ind.status !== "normal"
              ).length;
              const riskLevel =
                abnormalCount === 0
                  ? "健康"
                  : abnormalCount <= 2
                    ? "低风险"
                    : abnormalCount <= 4
                      ? "中风险"
                      : "高风险";
              const riskColor =
                abnormalCount === 0
                  ? "text-green-600"
                  : abnormalCount <= 2
                    ? "text-yellow-600"
                    : abnormalCount <= 4
                      ? "text-orange-600"
                      : "text-red-600";

              return (
                <Card
                  key={report.id}
                  className={`p-4 cursor-pointer transition-all ${
                    selectedReport === report.id
                      ? "border-wechat-primary border-2 bg-green-50"
                      : "hover:border-wechat-primary"
                  }`}
                  onClick={() => setSelectedReport(report.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <FileText className="w-4 h-4 text-wechat-text-secondary" />
                        <span className="font-medium">
                          {report.patientName} · {report.age}岁 ·{" "}
                          {report.gender === "male" ? "男" : "女"}
                        </span>
                      </div>
                      <div className="text-xs text-wechat-text-secondary mb-2">
                        体检日期：{report.testDate}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-medium ${riskColor}`}>
                          {riskLevel}
                        </span>
                        <span className="text-xs text-wechat-text-tertiary">
                          {abnormalCount} 项异常指标
                        </span>
                      </div>
                    </div>
                    {selectedReport === report.id && (
                      <div className="w-6 h-6 rounded-full bg-wechat-primary flex items-center justify-center text-white text-xs">
                        ✓
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Generate Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-wechat-border">
          <Button
            onClick={handleGenerate}
            disabled={!selectedReport || isGenerating}
            className="w-full h-12 text-base font-medium"
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                AI 分析中...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                生成健康风险报告
              </span>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
