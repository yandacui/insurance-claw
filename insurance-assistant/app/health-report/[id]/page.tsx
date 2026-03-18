"use client";

import { use, useEffect, useState } from "react";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockHealthReports, mockRiskReports } from "@/lib/mock-data/health-reports";
import { analyzeHealthRisk } from "@/lib/api/client";
import { Loading } from "@/components/ui/loading";
import {
  Activity,
  AlertTriangle,
  Heart,
  TrendingUp,
  Shield,
  Share2,
  FileText,
} from "lucide-react";

export default function HealthReportResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [isLoading, setIsLoading] = useState(true);
  const [analysis, setAnalysis] = useState<string>("");
  const [healthData, setHealthData] = useState(
    mockHealthReports.find((r) => r.id === id)
  );

  useEffect(() => {
    loadAnalysis();
  }, [id]);

  const loadAnalysis = async () => {
    setIsLoading(true);

    // Find health data
    const data = mockHealthReports.find((r) => r.id === id);
    if (!data) {
      setIsLoading(false);
      return;
    }

    setHealthData(data);

    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Get mock analysis
    const mockReport = mockRiskReports.find((r) => r.healthDataId === id);
    if (mockReport) {
      // Format the analysis from mock data
      const formattedAnalysis = `**健康风险综合评分：${mockReport.overallRiskScore}分**

**异常指标汇总：**
${mockReport.abnormalIndicators
  .map(
    (ind, i) =>
      `${i + 1}. ${ind.name}：${ind.value}（正常：${ind.normalRange}）- ${ind.explanation}`
  )
  .join("\n")}

**疾病风险评估：**
${mockReport.diseaseRisks
  .map(
    (risk) =>
      `• ${risk.disease}（${risk.riskLevel === "high" ? "高" : risk.riskLevel === "medium" ? "中" : "低"}风险 ${risk.probability}%）\n  ${risk.description}`
  )
  .join("\n\n")}

**保险配置建议：**
${mockReport.insuranceRecommendations
  .map(
    (rec, i) =>
      `${i + 1}. ${rec.type} - ${rec.coverage}\n   建议保额：${rec.suggestedAmount.toLocaleString()}元\n   理由：${rec.reason}`
  )
  .join("\n\n")}`;
      setAnalysis(formattedAnalysis);
    } else {
      // Use AI analysis if available
      try {
        const result = await analyzeHealthRisk(data);
        setAnalysis(result);
      } catch (error) {
        setAnalysis("分析失败，请稍后重试");
      }
    }

    setIsLoading(false);
  };

  if (isLoading || !healthData) {
    return (
      <div className="min-h-screen">
        <NavigationBar title="健康风险报告" />
        <div className="pt-[56px] flex items-center justify-center h-[calc(100vh-56px)]">
          <Loading text="AI 正在分析您的健康数据..." />
        </div>
      </div>
    );
  }

  const abnormalIndicators = healthData.indicators.filter(
    (ind) => ind.status !== "normal"
  );
  const normalIndicators = healthData.indicators.filter(
    (ind) => ind.status === "normal"
  );
  const riskScore =
    mockRiskReports.find((r) => r.healthDataId === id)?.overallRiskScore || 0;

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar
        title="健康风险报告"
        rightAction={
          <button className="text-wechat-primary text-sm">
            <Share2 className="w-5 h-5" />
          </button>
        }
      />

      <div className="pt-[56px] px-4">
        {/* Header Card */}
        <Card className="mt-4 mb-4 p-4 bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="text-lg font-bold mb-1">
                {healthData.patientName}
              </div>
              <div className="text-sm text-wechat-text-secondary">
                {healthData.age}岁 ·{" "}
                {healthData.gender === "male" ? "男" : "女"} · 体检日期：
                {healthData.testDate}
              </div>
            </div>
            <div className="flex flex-col items-end">
              <div className="text-3xl font-bold text-red-500">{riskScore}</div>
              <div className="text-xs text-wechat-text-tertiary">风险评分</div>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              <span>{abnormalIndicators.length} 项异常</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="w-4 h-4 text-green-500" />
              <span>{normalIndicators.length} 项正常</span>
            </div>
          </div>
        </Card>

        {/* Abnormal Indicators */}
        {abnormalIndicators.length > 0 && (
          <div className="mb-4">
            <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              异常指标
            </h3>
            <div className="space-y-2">
              {abnormalIndicators.map((ind, i) => (
                <Card key={i} className="p-3 border-red-200 bg-red-50">
                  <div className="flex items-start justify-between mb-1">
                    <span className="font-medium">{ind.name}</span>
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
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* AI Analysis */}
        <div className="mb-4">
          <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-wechat-primary" />
            AI 风险分析
          </h3>
          <Card className="p-4">
            <div className="prose prose-sm max-w-none">
              {analysis.split("\n").map((line, i) => {
                if (line.startsWith("**") && line.endsWith("**")) {
                  return (
                    <div key={i} className="font-bold text-base mt-4 mb-2">
                      {line.replace(/\*\*/g, "")}
                    </div>
                  );
                }
                if (line.startsWith("# ")) {
                  return (
                    <h4 key={i} className="font-semibold text-sm mt-3 mb-1">
                      {line.replace("# ", "")}
                    </h4>
                  );
                }
                if (line.trim() === "") {
                  return <div key={i} className="h-2" />;
                }
                return (
                  <p key={i} className="text-sm text-wechat-text-primary mb-2">
                    {line}
                  </p>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 mb-6">
          <Button variant="default" className="w-full">
            <Shield className="w-4 h-4 mr-2" />
            立即配置保险方案
          </Button>
          <Button variant="outline" className="w-full">
            <FileText className="w-4 h-4 mr-2" />
            下载完整报告
          </Button>
        </div>
      </div>
    </div>
  );
}
