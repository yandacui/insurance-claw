"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { claimGuides } from "@/lib/mock-data/claim-guide";
import type { ClaimGuide } from "@/lib/mock-data/claim-guide";
import {
  CheckCircle,
  FileText,
  Clock,
  AlertTriangle,
  Share2,
  X,
  ChevronRight,
} from "lucide-react";

export default function ClaimGuideDetailPage() {
  const router = useRouter();
  const params = useParams();
  const scenarioId = params.id as string;

  const [guide, setGuide] = useState<ClaimGuide | null>(null);
  const [activeTab, setActiveTab] = useState<
    "process" | "documents" | "timeline" | "qa" | "cases"
  >("process");

  useEffect(() => {
    const found = claimGuides[scenarioId];
    if (!found) {
      router.push("/claim-guide");
    } else {
      setGuide(found);
    }
  }, [scenarioId, router]);

  if (!guide) {
    return null;
  }

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar
        title={guide.scenario}
        rightAction={
          <button className="text-wechat-primary text-sm">
            <Share2 className="w-5 h-5" />
          </button>
        }
      />

      <div className="pt-[56px] px-4">
        {/* Header */}
        <Card className="mt-4 mb-4 p-4 bg-green-50 border-green-200">
          <div className="font-semibold text-green-900 mb-1">{guide.title}</div>
          <div className="text-sm text-green-700">{guide.description}</div>
        </Card>

        {/* Tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab("process")}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === "process"
                ? "bg-wechat-primary text-white"
                : "bg-gray-100 text-wechat-text-secondary"
            }`}
          >
            理赔流程
          </button>
          <button
            onClick={() => setActiveTab("documents")}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === "documents"
                ? "bg-wechat-primary text-white"
                : "bg-gray-100 text-wechat-text-secondary"
            }`}
          >
            材料清单
          </button>
          <button
            onClick={() => setActiveTab("timeline")}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === "timeline"
                ? "bg-wechat-primary text-white"
                : "bg-gray-100 text-wechat-text-secondary"
            }`}
          >
            时效说明
          </button>
          <button
            onClick={() => setActiveTab("qa")}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === "qa"
                ? "bg-wechat-primary text-white"
                : "bg-gray-100 text-wechat-text-secondary"
            }`}
          >
            常见问题
          </button>
          <button
            onClick={() => setActiveTab("cases")}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === "cases"
                ? "bg-wechat-primary text-white"
                : "bg-gray-100 text-wechat-text-secondary"
            }`}
          >
            拒赔案例
          </button>
        </div>

        {/* Process Tab */}
        {activeTab === "process" && (
          <div className="space-y-4 mb-6">
            {guide.process.map((step, index) => (
              <Card key={step.step} className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-wechat-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold mb-1">{step.title}</div>
                    <div className="text-sm text-wechat-text-secondary mb-2">
                      {step.description}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-blue-500" />
                      <span className="text-xs text-blue-700">
                        {step.timeframe}
                      </span>
                    </div>
                    <div className="mt-3 space-y-1">
                      {step.tips.map((tip, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-xs text-wechat-text-tertiary"
                        >
                          <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {index < guide.process.length - 1 && (
                  <div className="ml-4 mt-3 mb-0">
                    <ChevronRight className="w-5 h-5 text-wechat-text-tertiary transform rotate-90" />
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === "documents" && (
          <div className="space-y-4 mb-6">
            {guide.documents.map((category, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="w-5 h-5 text-wechat-primary" />
                  <span className="font-semibold">{category.category}</span>
                  {category.required && (
                    <span className="text-xs px-2 py-0.5 bg-red-100 text-red-700 rounded">
                      必需
                    </span>
                  )}
                </div>
                <div className="space-y-2">
                  {category.items.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-sm text-wechat-text-secondary"
                    >
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Timeline Tab */}
        {activeTab === "timeline" && (
          <Card className="p-4 mb-6">
            <div className="space-y-4">
              {guide.timeline.map((stage, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-blue-600" />
                    </div>
                    {index < guide.timeline.length - 1 && (
                      <div className="w-0.5 h-12 bg-blue-200 mt-2" />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="font-medium mb-1">{stage.stage}</div>
                    <div className="text-xs text-blue-700 bg-blue-50 px-2 py-1 rounded inline-block mb-2">
                      {stage.duration}
                    </div>
                    <div className="text-sm text-wechat-text-secondary">
                      {stage.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Q&A Tab */}
        {activeTab === "qa" && (
          <div className="space-y-3 mb-6">
            {guide.commonIssues.map((issue, index) => (
              <Card key={index} className="p-4">
                <div className="font-medium mb-2 text-wechat-primary">
                  Q: {issue.question}
                </div>
                <div className="text-sm text-wechat-text-secondary pl-4 border-l-2 border-green-200">
                  A: {issue.answer}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Rejection Cases Tab */}
        {activeTab === "cases" && (
          <div className="space-y-4 mb-6">
            {guide.rejectionCases.map((case_, index) => (
              <Card key={index} className="p-4 border-red-200 bg-red-50">
                <div className="flex items-start gap-2 mb-2">
                  <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div className="font-medium text-red-900">{case_.title}</div>
                </div>
                <div className="ml-7 space-y-2 text-sm">
                  <div>
                    <span className="text-red-700 font-medium">拒赔原因：</span>
                    <span className="text-red-800">{case_.reason}</span>
                  </div>
                  <div>
                    <span className="text-green-700 font-medium">避免方法：</span>
                    <span className="text-green-800">{case_.prevention}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="space-y-3 mb-6">
          <Button className="w-full">
            <FileText className="w-4 h-4 mr-2" />
            下载理赔指南 PDF
          </Button>
          <Button variant="outline" className="w-full">
            <Share2 className="w-4 h-4 mr-2" />
            分享给客户
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => router.push("/claim-guide")}
          >
            返回场景选择
          </Button>
        </div>

        {/* Tips */}
        <Card className="mb-6 p-4 bg-blue-50 border-blue-200">
          <div className="text-sm font-medium text-blue-900 mb-2">
            💡 业务员提示
          </div>
          <div className="text-xs text-blue-700 space-y-1">
            <p>1. 客户出险后第一时间协助报案</p>
            <p>2. 帮助客户准备完整材料，加快理赔</p>
            <p>3. 理赔过程中及时跟进，解答疑问</p>
            <p>4. 理赔完成后及时回访，提升服务</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
