"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mockPolicies } from "@/lib/mock-data/policies";
import { CheckCircle, X, AlertTriangle, FileText } from "lucide-react";

export default function PolicyComparePage() {
  const router = useRouter();
  const [selectedPolicies, setSelectedPolicies] = useState<string[]>([]);

  const togglePolicy = (policyId: string) => {
    if (selectedPolicies.includes(policyId)) {
      setSelectedPolicies(selectedPolicies.filter((id) => id !== policyId));
    } else if (selectedPolicies.length < 3) {
      setSelectedPolicies([...selectedPolicies, policyId]);
    } else {
      alert("最多选择3份保单对比");
    }
  };

  const handleCompare = () => {
    if (selectedPolicies.length < 2) {
      alert("请至少选择2份保单进行对比");
      return;
    }
    // Show comparison (simplified - just display them side by side)
    setShowComparison(true);
  };

  const [showComparison, setShowComparison] = useState(false);
  const comparedPolicies = mockPolicies.filter((p) =>
    selectedPolicies.includes(p.id)
  );

  if (showComparison) {
    return (
      <div className="min-h-screen pb-20">
        <NavigationBar title="保单对比结果" />

        <div className="pt-[56px] px-4">
          <Card className="mt-4 mb-4 p-4 bg-blue-50 border-blue-200">
            <div className="text-sm font-medium text-blue-900 mb-1">
              对比 {comparedPolicies.length} 份保单
            </div>
            <div className="text-xs text-blue-700">
              横向对比保障内容，帮助客户选择最优方案
            </div>
          </Card>

          {/* Comparison Table */}
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-wechat-border p-2 text-left font-semibold sticky left-0 bg-gray-100">
                    对比项
                  </th>
                  {comparedPolicies.map((policy) => (
                    <th
                      key={policy.id}
                      className="border border-wechat-border p-2 text-left font-semibold min-w-[150px]"
                    >
                      {policy.policyName}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-wechat-border p-2 font-medium bg-gray-50 sticky left-0">
                    险种类型
                  </td>
                  {comparedPolicies.map((policy) => (
                    <td key={policy.id} className="border border-wechat-border p-2">
                      {policy.type}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="border border-wechat-border p-2 font-medium bg-gray-50 sticky left-0">
                    保额
                  </td>
                  {comparedPolicies.map((policy) => (
                    <td
                      key={policy.id}
                      className="border border-wechat-border p-2 text-wechat-primary font-medium"
                    >
                      {policy.coverage.toLocaleString()}元
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="border border-wechat-border p-2 font-medium bg-gray-50 sticky left-0">
                    年缴保费
                  </td>
                  {comparedPolicies.map((policy) => (
                    <td key={policy.id} className="border border-wechat-border p-2">
                      {policy.premium.toLocaleString()}元
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="border border-wechat-border p-2 font-medium bg-gray-50 sticky left-0">
                    缴费期限
                  </td>
                  {comparedPolicies.map((policy) => (
                    <td key={policy.id} className="border border-wechat-border p-2">
                      {policy.paymentPeriod}年
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="border border-wechat-border p-2 font-medium bg-gray-50 sticky left-0">
                    保障期限
                  </td>
                  {comparedPolicies.map((policy) => (
                    <td key={policy.id} className="border border-wechat-border p-2">
                      {policy.coveragePeriod}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="border border-wechat-border p-2 font-medium bg-gray-50 sticky left-0">
                    保障责任数
                  </td>
                  {comparedPolicies.map((policy) => (
                    <td key={policy.id} className="border border-wechat-border p-2">
                      {policy.benefits.length} 项
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="border border-wechat-border p-2 font-medium bg-gray-50 sticky left-0">
                    除外责任数
                  </td>
                  {comparedPolicies.map((policy) => (
                    <td key={policy.id} className="border border-wechat-border p-2">
                      {policy.exclusions.length} 项
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Detailed Comparison */}
          <Card className="mb-4 p-4">
            <h3 className="text-base font-semibold mb-3">详细对比分析</h3>
            <div className="space-y-4">
              {comparedPolicies.map((policy, index) => (
                <div key={policy.id}>
                  <div className="font-medium mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-wechat-primary text-white flex items-center justify-center text-xs">
                      {index + 1}
                    </span>
                    {policy.policyName}
                  </div>
                  <div className="ml-8 space-y-1 text-sm text-wechat-text-secondary">
                    <div>
                      <strong>优势：</strong>
                      {policy.benefits.slice(0, 2).map((b) => b.name).join("、")}
                    </div>
                  </div>
                  {index < comparedPolicies.length - 1 && (
                    <div className="border-b border-wechat-border mt-3" />
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* AI Recommendation */}
          <Card className="mb-6 p-4 bg-green-50 border-green-200">
            <div className="text-sm font-medium text-green-900 mb-2 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              AI 推荐建议
            </div>
            <div className="text-sm text-green-800 space-y-1">
              <p>
                • 综合考虑保障范围和价格，建议优先选择{" "}
                <strong>{comparedPolicies[0]?.policyName}</strong>
              </p>
              <p>
                • 如预算充足，可搭配{" "}
                <strong>{comparedPolicies[1]?.policyName}</strong> 形成互补
              </p>
              <p>• 建议根据具体健康状况进行核保预审</p>
            </div>
          </Card>

          <div className="space-y-3 mb-6">
            <Button className="w-full" onClick={() => setShowComparison(false)}>
              重新选择保单
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => router.push("/")}
            >
              返回首页
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar title="保单对比" />

      <div className="pt-[56px] px-4">
        {/* Instructions */}
        <Card className="mt-4 mb-4 p-4 bg-blue-50 border-blue-200">
          <div className="text-sm font-medium text-blue-900 mb-1">
            选择保单进行对比
          </div>
          <div className="text-xs text-blue-700">
            请选择 2-3 份保单，点击"开始对比"查看详细对比分析
          </div>
        </Card>

        {/* Selection Count */}
        <div className="mb-4 text-sm text-wechat-text-secondary">
          已选择 <strong className="text-wechat-primary">{selectedPolicies.length}</strong> / 3
          份保单
        </div>

        {/* Policy List */}
        <div className="space-y-3 mb-6">
          {mockPolicies.map((policy) => {
            const isSelected = selectedPolicies.includes(policy.id);
            return (
              <Card
                key={policy.id}
                className={`p-4 cursor-pointer transition-all ${
                  isSelected
                    ? "border-wechat-primary border-2 bg-green-50"
                    : "hover:border-wechat-primary"
                }`}
                onClick={() => togglePolicy(policy.id)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-8 h-8 text-wechat-primary" />
                  </div>

                  <div className="flex-1">
                    <div className="font-medium mb-1">{policy.policyName}</div>
                    <div className="text-xs text-wechat-text-secondary mb-1">
                      {policy.type} · 保额 {policy.coverage.toLocaleString()}元
                    </div>
                    <div className="text-xs text-wechat-text-tertiary">
                      年缴 {policy.premium.toLocaleString()}元
                    </div>
                  </div>

                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                      isSelected
                        ? "bg-wechat-primary text-white"
                        : "border-2 border-gray-300"
                    }`}
                  >
                    {isSelected && "✓"}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Compare Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-wechat-border">
          <Button
            onClick={handleCompare}
            disabled={selectedPolicies.length < 2}
            className="w-full h-12 text-base font-medium"
          >
            开始对比 ({selectedPolicies.length} 份保单)
          </Button>
        </div>
      </div>
    </div>
  );
}
