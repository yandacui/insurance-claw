"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mockReportImages } from "@/lib/mock-data/ocr-results";
import { Camera, Image as ImageIcon, Sparkles, FileText } from "lucide-react";

export default function OCRReportPage() {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleProcess = async () => {
    if (!selectedImage) {
      alert("请选择一张体检报告图片");
      return;
    }

    setIsProcessing(true);

    // 模拟OCR处理时间
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // 跳转到结果页面
    router.push(`/ocr-report/result?id=${selectedImage}`);
  };

  const handleFileUpload = () => {
    // 在真实项目中，这里会打开文件选择器
    alert("演示模式：请从下方选择预设报告图片");
  };

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar title="体检报告识别" />

      <div className="pt-[56px] px-4">
        {/* Header */}
        <div className="mt-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-6 h-6 text-wechat-primary" />
            <h2 className="text-lg font-bold">智能OCR识别</h2>
          </div>
          <p className="text-sm text-wechat-text-secondary">
            拍照或上传体检报告，AI自动提取数据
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
                演示模式下，请从下方选择预设体检报告图片体验OCR识别功能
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

        {/* Demo Images */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold mb-3">演示报告（快速选择）</h3>
          <div className="space-y-3">
            {mockReportImages.map((image) => (
              <Card
                key={image.id}
                className={`p-4 cursor-pointer transition-all ${
                  selectedImage === image.id
                    ? "border-wechat-primary border-2 bg-green-50"
                    : "hover:border-wechat-primary"
                }`}
                onClick={() => setSelectedImage(image.id)}
              >
                <div className="flex items-center gap-3">
                  {/* Thumbnail placeholder */}
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-10 h-10 text-wechat-primary" />
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <div className="font-medium mb-1">{image.title}</div>
                    <div className="text-xs text-wechat-text-secondary">
                      {image.description}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded">
                        演示数据
                      </span>
                      <span className="text-xs text-wechat-text-tertiary">
                        识别率 95%
                      </span>
                    </div>
                  </div>

                  {/* Selected indicator */}
                  {selectedImage === image.id && (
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
          <h3 className="text-sm font-semibold mb-3">OCR 功能特点</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <span className="text-wechat-primary">•</span>
              <span className="text-wechat-text-secondary">
                <strong>高精度识别：</strong>识别准确率达95%以上
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-wechat-primary">•</span>
              <span className="text-wechat-text-secondary">
                <strong>智能纠错：</strong>自动识别并纠正常见错误
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-wechat-primary">•</span>
              <span className="text-wechat-text-secondary">
                <strong>结构化输出：</strong>提取数据自动分类整理
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-wechat-primary">•</span>
              <span className="text-wechat-text-secondary">
                <strong>一键分析：</strong>识别完成可直接生成健康报告
              </span>
            </div>
          </div>
        </Card>

        {/* Process Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-wechat-border">
          <Button
            onClick={handleProcess}
            disabled={!selectedImage || isProcessing}
            className="w-full h-12 text-base font-medium"
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                AI 识别中...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                开始识别
              </span>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
