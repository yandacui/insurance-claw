"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mockCareTemplates } from "@/lib/mock-data/customer-care";
import {
  FileText,
  Send,
  Copy,
  Edit,
  TrendingUp,
  MessageCircle,
} from "lucide-react";

export default function CareTemplatesPage() {
  const router = useRouter();
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const handleUseTemplate = (templateId: string) => {
    setSelectedTemplate(templateId);
    // In real app, this would open a form to fill in variables
    alert(`使用模板: ${templateId}\n\n请填写客户信息后发送`);
  };

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    alert("模板已复制到剪贴板");
  };

  // Group templates by category
  const groupedTemplates = mockCareTemplates.reduce(
    (acc, template) => {
      if (!acc[template.category]) {
        acc[template.category] = [];
      }
      acc[template.category].push(template);
      return acc;
    },
    {} as Record<string, typeof mockCareTemplates>
  );

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar title="消息模板" />

      <div className="pt-[56px] px-4">
        {/* Header */}
        <Card className="mt-4 mb-4 p-4 bg-blue-50 border-blue-200">
          <div className="text-sm font-medium text-blue-900 mb-1">
            💬 快速发送关怀消息
          </div>
          <div className="text-xs text-blue-700">
            选择模板,填写客户信息,一键发送
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Card className="p-3 text-center">
            <div className="text-2xl font-bold text-wechat-primary">
              {mockCareTemplates.length}
            </div>
            <div className="text-xs text-wechat-text-tertiary">模板总数</div>
          </Card>
          <Card className="p-3 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {mockCareTemplates.reduce((sum, t) => sum + t.usageCount, 0)}
            </div>
            <div className="text-xs text-wechat-text-tertiary">总使用次数</div>
          </Card>
        </div>

        {/* Templates by Category */}
        <div className="space-y-6 mb-6">
          {Object.entries(groupedTemplates).map(([category, templates]) => (
            <div key={category}>
              <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-wechat-primary" />
                {category}
              </h3>

              <div className="space-y-3">
                {templates.map((template) => (
                  <Card key={template.id} className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-medium mb-1">{template.title}</div>
                        <div className="flex items-center gap-3 text-xs text-wechat-text-tertiary">
                          <span className="flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            使用 {template.usageCount} 次
                          </span>
                          {template.variables && (
                            <span className="flex items-center gap-1">
                              <FileText className="w-3 h-3" />
                              {template.variables.length} 个变量
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Template Preview */}
                    <div className="p-3 bg-gray-50 rounded-lg mb-3 text-sm text-wechat-text-secondary whitespace-pre-wrap max-h-40 overflow-y-auto">
                      {template.content}
                    </div>

                    {/* Variables */}
                    {template.variables && template.variables.length > 0 && (
                      <div className="mb-3">
                        <div className="text-xs text-wechat-text-tertiary mb-1">
                          需要填写:
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {template.variables.map((variable, index) => (
                            <span
                              key={index}
                              className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded"
                            >
                              {variable}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => handleUseTemplate(template.id)}
                      >
                        <Send className="w-3 h-3 mr-1" />
                        使用模板
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleCopy(template.content)}
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        复制
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => alert("编辑模板功能")}
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tips */}
        <Card className="mb-6 p-4 bg-yellow-50 border-yellow-200">
          <div className="text-sm font-medium text-yellow-900 mb-2">
            💡 模板使用技巧
          </div>
          <div className="text-xs text-yellow-700 space-y-1">
            <p>1. 根据场景选择合适的模板</p>
            <p>2. 填写客户信息时要准确无误</p>
            <p>3. 可根据实际情况适当调整内容</p>
            <p>4. 发送前仔细检查,避免错误</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
