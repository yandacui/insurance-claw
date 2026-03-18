"use client";

import { useRouter } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Card } from "@/components/ui/card";
import { claimScenarios } from "@/lib/mock-data/claim-guide";
import { FileText, ArrowRight } from "lucide-react";

export default function ClaimGuidePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar title="理赔讲解" />

      <div className="pt-[56px] px-4">
        {/* Header */}
        <div className="mt-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-6 h-6 text-wechat-primary" />
            <h2 className="text-lg font-bold">理赔流程指引</h2>
          </div>
          <p className="text-sm text-wechat-text-secondary">
            选择险种，查看详细理赔流程和注意事项
          </p>
        </div>

        {/* Info Card */}
        <Card className="mb-6 p-4 bg-blue-50 border-blue-200">
          <div className="text-sm font-medium text-blue-900 mb-1">
            💡 理赔不难，关键是准备充分
          </div>
          <div className="text-xs text-blue-700 space-y-1">
            <p>• 及时报案，保留所有凭证</p>
            <p>• 准备完整材料，加快理赔速度</p>
            <p>• 了解常见拒赔原因，避免纠纷</p>
          </div>
        </Card>

        {/* Scenario Selection */}
        <div className="space-y-3 mb-6">
          {claimScenarios.map((scenario) => (
            <Card
              key={scenario.id}
              className="p-4 cursor-pointer hover:border-wechat-primary transition-all active:scale-98"
              onClick={() => router.push(`/claim-guide/${scenario.id}`)}
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center text-3xl">
                  {scenario.icon}
                </div>
                <div className="flex-1">
                  <div className="font-semibold mb-1">{scenario.title}</div>
                  <div className="text-sm text-wechat-text-secondary">
                    {scenario.description}
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-wechat-text-tertiary" />
              </div>
            </Card>
          ))}
        </div>

        {/* Tips */}
        <Card className="mb-6 p-4 bg-yellow-50 border-yellow-200">
          <div className="text-sm font-medium text-yellow-900 mb-2">
            ⚠️ 理赔重要提示
          </div>
          <div className="text-xs text-yellow-700 space-y-1">
            <p>1. 及时报案：出险后尽快联系保险公司报案</p>
            <p>2. 保留凭证：保留所有医疗发票、病历、检查报告</p>
            <p>3. 配合调查：积极配合保险公司的调查工作</p>
            <p>4. 如实陈述：如实说明事故经过，不夸大不隐瞒</p>
            <p>5. 寻求帮助：有疑问及时咨询业务员或保险公司</p>
          </div>
        </Card>

        {/* Contact */}
        <Card className="mb-6 p-4">
          <div className="text-sm font-semibold mb-3">需要帮助？</div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-wechat-text-secondary">理赔咨询电话</span>
              <span className="font-medium text-wechat-primary">
                400-XXX-XXXX
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-wechat-text-secondary">工作时间</span>
              <span className="font-medium">7x24 小时</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
