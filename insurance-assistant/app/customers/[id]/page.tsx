"use client";

import { use } from "react";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockCustomers, mockInteractions } from "@/lib/mock-data/customers";
import {
  Phone,
  MessageSquare,
  Heart,
  TrendingUp,
  Shield,
  AlertCircle,
  Calendar,
  Sparkles,
  Star,
} from "lucide-react";

export default function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const customer = mockCustomers.find((c) => c.id === id);
  const interactions = mockInteractions.filter((i) => i.customerId === id);

  if (!customer) {
    return <div>Customer not found</div>;
  }

  const getTagColor = (tag: string) => {
    if (tag.includes("高价值")) return "bg-purple-100 text-purple-700";
    if (tag.includes("风险")) return "bg-red-100 text-red-700";
    if (tag.includes("续保")) return "bg-orange-100 text-orange-700";
    if (tag.includes("加保")) return "bg-green-100 text-green-700";
    if (tag.includes("观望")) return "bg-blue-100 text-blue-700";
    return "bg-gray-100 text-gray-700";
  };

  const getPriorityStars = (priority: number) => {
    return Array(priority)
      .fill(0)
      .map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      ));
  };

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar title="客户详情" />

      <div className="pt-[56px] px-4">
        {/* Customer Header */}
        <Card className="mt-4 mb-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white font-bold text-xl">
              {customer.name[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-lg font-bold">{customer.name}</h2>
                <div className="flex">{getPriorityStars(customer.priority)}</div>
              </div>
              <div className="text-sm text-wechat-text-secondary mb-2">
                {customer.age}岁 · {customer.gender === "male" ? "男" : "女"} ·{" "}
                {customer.occupation}
              </div>
              <div className="flex flex-wrap gap-1">
                {customer.tags.map((tag, i) => (
                  <span
                    key={i}
                    className={`text-xs px-2 py-0.5 rounded-full ${getTagColor(tag)}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-2">
            <Button className="flex-1">
              <Phone className="w-4 h-4 mr-2" />
              打电话
            </Button>
            <Button variant="outline" className="flex-1">
              <MessageSquare className="w-4 h-4 mr-2" />
              发微信
            </Button>
          </div>
        </Card>

        {/* AI Recommendation */}
        {customer.priority >= 4 && (
          <Card className="mb-4 p-4 bg-green-50 border-green-200">
            <div className="flex items-start gap-2">
              <Sparkles className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-medium text-green-900 mb-1">
                  AI 跟进建议
                </div>
                <div className="text-xs text-green-700">
                  {customer.health.riskLevel === "high" && (
                    <>
                      客户健康风险较高且保障有缺口，建议今日联系推荐医疗险和重疾险。
                      可以从最近的体检报告切入话题。
                    </>
                  )}
                  {customer.coverageGap.hasGap &&
                    customer.health.riskLevel !== "high" && (
                      <>
                        客户保障缺少{customer.coverageGap.missingTypes.join("、")}
                        ，可推荐补充保障。近期互动频繁，成交意向较高。
                      </>
                    )}
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Basic Info */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3">基本信息</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">联系电话</span>
              <span>{customer.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">年收入</span>
              <span>{customer.income.toLocaleString()}元</span>
            </div>
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">家庭情况</span>
              <span>
                {customer.family.maritalStatus === "married"
                  ? "已婚"
                  : customer.family.maritalStatus === "single"
                    ? "未婚"
                    : "离异"}
                · {customer.family.children}个孩子 ·{" "}
                {customer.family.dependents}位被抚养人
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">最后联系</span>
              <span>{customer.lastContact}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-wechat-text-secondary">互动次数</span>
              <span>{customer.interactionCount}次</span>
            </div>
          </div>
        </Card>

        {/* Health Status */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" />
            健康状况
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">健康评分</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      customer.health.healthScore >= 80
                        ? "bg-green-500"
                        : customer.health.healthScore >= 60
                          ? "bg-yellow-500"
                          : "bg-red-500"
                    }`}
                    style={{ width: `${customer.health.healthScore}%` }}
                  />
                </div>
                <span className="font-medium">{customer.health.healthScore}</span>
              </div>
            </div>
            <div>
              <div className="text-sm text-wechat-text-secondary mb-1">
                健康状况
              </div>
              <div className="text-sm">
                {customer.health.conditions.length > 0
                  ? customer.health.conditions.join("、")
                  : "无异常"}
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-wechat-text-secondary">风险等级</span>
              <span
                className={`px-2 py-0.5 rounded ${
                  customer.health.riskLevel === "high"
                    ? "bg-red-100 text-red-700"
                    : customer.health.riskLevel === "medium"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                }`}
              >
                {customer.health.riskLevel === "high"
                  ? "高风险"
                  : customer.health.riskLevel === "medium"
                    ? "中风险"
                    : "低风险"}
              </span>
            </div>
            <div className="text-sm">
              <span className="text-wechat-text-secondary">最近体检：</span>
              {customer.health.lastCheckup}
            </div>
          </div>
        </Card>

        {/* Insurance Coverage */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-500" />
            保险保障
          </h3>
          {customer.policies.length > 0 ? (
            <div className="space-y-2 mb-3">
              {customer.policies.map((policy, i) => (
                <div
                  key={i}
                  className="p-3 bg-blue-50 rounded-lg border border-blue-200"
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-medium text-sm">
                      {policy.policyName}
                    </span>
                    <span className="text-xs text-wechat-text-tertiary">
                      {policy.premium.toLocaleString()}元/年
                    </span>
                  </div>
                  <div className="text-xs text-wechat-text-secondary">
                    保额：{policy.coverage.toLocaleString()}元
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-wechat-text-secondary mb-3">
              暂无保险
            </div>
          )}

          {customer.coverageGap.hasGap && (
            <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle className="w-4 h-4 text-orange-500" />
                <span className="text-sm font-medium text-orange-900">
                  保障缺口
                </span>
              </div>
              <div className="text-xs text-orange-700">
                缺少：{customer.coverageGap.missingTypes.join("、")}
                <br />
                建议补充保额：
                {customer.coverageGap.suggestedCoverage.toLocaleString()}元
              </div>
            </div>
          )}
        </Card>

        {/* Customer Segments */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-500" />
            客户分组
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
              <div className="text-xs text-purple-700 mb-1">年龄组</div>
              <div className="text-sm font-medium">{customer.segments.age}</div>
            </div>
            <div className="p-3 bg-red-50 rounded-lg border border-red-200">
              <div className="text-xs text-red-700 mb-1">健康组</div>
              <div className="text-sm font-medium">
                {customer.segments.health}
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-xs text-blue-700 mb-1">保障组</div>
              <div className="text-sm font-medium">
                {customer.segments.coverage}
              </div>
            </div>
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="text-xs text-green-700 mb-1">意向组</div>
              <div className="text-sm font-medium">
                {customer.segments.intent}
              </div>
            </div>
          </div>
        </Card>

        {/* Interaction Timeline */}
        {interactions.length > 0 && (
          <Card className="mb-4 p-4">
            <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-wechat-primary" />
              互动记录
            </h3>
            <div className="space-y-3">
              {interactions.map((interaction) => (
                <div
                  key={interaction.id}
                  className="flex gap-3 pb-3 border-b last:border-b-0 border-wechat-divider"
                >
                  <div className="w-8 h-8 rounded-full bg-wechat-background flex items-center justify-center flex-shrink-0">
                    {interaction.type === "phone" && (
                      <Phone className="w-4 h-4 text-wechat-primary" />
                    )}
                    {interaction.type === "wechat" && (
                      <MessageSquare className="w-4 h-4 text-wechat-primary" />
                    )}
                    {interaction.type === "meeting" && (
                      <Calendar className="w-4 h-4 text-wechat-primary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm mb-1">{interaction.content}</div>
                    {interaction.note && (
                      <div className="text-xs text-wechat-text-tertiary mb-1">
                        备注：{interaction.note}
                      </div>
                    )}
                    <div className="text-xs text-wechat-text-tertiary">
                      {interaction.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
