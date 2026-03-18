"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mockPolicies } from "@/lib/mock-data/policies";
import { Camera, Image as ImageIcon, FileText, Sparkles } from "lucide-react";

export default function PolicyReaderPage() {
  const router = useRouter();
  const [selectedPolicy, setSelectedPolicy] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleProcess = async () => {
    if (!selectedPolicy) {
      alert("请选择一份保单");
      return;
    }

    setIsProcessing(true);

    // 模拟OCR处理时间
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // 跳转到详情页面
    router.push(`/policy-reader/${selectedPolicy}`);
  };

  const handleFileUpload = () => {
    alert("演示模式：请从下方选择预设保单");
  };

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar title="保单解读" />

      <div className="pt-[56px] px-4">
        {/* Header */}
        <div className="mt-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-6 h-6 text-wechat-primary" />
            <h2 className="text-lg font-bold">智能保单解读</h2>
          </div>
          <p className="text-sm text-wechat-text-secondary">
            AI 自动识别保单内容，解读保障责任和除外条款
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
                演示模式下，请从下方选择预设保单体验解读功能
              </div>
            </div>
          </div>
        </Card>

        {/* Upload Options */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold mb-3">上传方式</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleFileUpload}
              className="flex flex-col items-center justify-center p-6 bg-white border-2 border-dashed border-wechat-border rounded-lg hover:border-wechat-primary transition-colors"
            >
              <Camera className="w-8 h-8 text-wechat-primary mb-2" />
              <span className="text-sm font-medium">拍照上传</span>
              <span className="text-xs text-wechat-text-tertiary mt-1">
                实时拍摄
              </span>
            </button>

            <button
              onClick={handleFileUpload}
              className="flex flex-col items-center justify-center p-6 bg-white border-2 border-dashed border-wechat-border rounded-lg hover:border-wechat-primary transition-colors"
            >
              <ImageIcon className="w-8 h-8 text-wechat-primary mb-2" />
              <span className="text-sm font-medium">相册选择</span>
              <span className="text-xs text-wechat-text-tertiary mt-1">
                从相册选择
              </span>
            </button>
          </div>
        </div>

        {/* Demo Policies */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold mb-3">演示保单（快速选择）</h3>
          <div className="space-y-3">
            {mockPolicies.map((policy) => (
              <Card
                key={policy.id}
                className={`p-4 cursor-pointer transition-all ${
                  selectedPolicy === policy.id
                    ? "border-wechat-primary border-2 bg-green-50"
                    : "hover:border-wechat-primary"
                }`}
                onClick={() => setSelectedPolicy(policy.id)}
              >
                <div className="flex items-center gap-3">
                  {/* Thumbnail placeholder */}
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-10 h-10 text-wechat-primary" />
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <div className="font-medium mb-1">{policy.policyName}</div>
                    <div className="text-xs text-wechat-text-secondary mb-1">
                      {policy.type} · 保额 {policy.coverage.toLocaleString()}元
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded">
                        演示数据
                      </span>
                      <span className="text-xs text-wechat-text-tertiary">
                        年缴 {policy.premium.toLocaleString()}元
                      </span>
                    </div>
                  </div>

                  {/* Selected indicator */}
                  {selectedPolicy === policy.id && (
                    <div className="w-6 h-6 rounded-full bg-wechat-primary flex items-center justify-center text-white text-xs">
                      ✓
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Features */}
        <Card className="mb-6 p-4">
          <h3 className="text-sm font-semibold mb-3">保单解读功能</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <span className="text-wechat-primary">•</span>
              <span className="text-wechat-text-secondary">
                <strong>智能识别：</strong>自动提取保单关键信息
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-wechat-primary">•</span>
              <span className="text-wechat-text-secondary">
                <strong>责任解读：</strong>详细解释保障责任和赔付条件
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-wechat-primary">•</span>
              <span className="text-wechat-text-secondary">
                <strong>缺口分析：</strong>评估保障缺口，给出补充建议
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-wechat-primary">•</span>
              <span className="text-wechat-text-secondary">
                <strong>多保单对比：</strong>支持多份保单横向对比
              </span>
            </div>
          </div>
        </Card>

        {/* Process Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-wechat-border">
          <Button
            onClick={handleProcess}
            disabled={!selectedPolicy || isProcessing}
            className="w-full h-12 text-base font-medium"
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                AI 解读中...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                开始解读
              </span>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
