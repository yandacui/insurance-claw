"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, Share2, QrCode, Gift } from "lucide-react";

function ReferralPosterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const customerName = searchParams.get("customer") || "客户";

  const [posterGenerated, setPosterGenerated] = useState(false);

  useEffect(() => {
    // Simulate poster generation
    const timer = setTimeout(() => {
      setPosterGenerated(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleDownload = () => {
    alert("海报已保存到相册");
  };

  const handleShare = () => {
    alert("分享海报到微信");
  };

  return (
    <div className="min-h-screen pb-20">
      <NavigationBar title="转介绍海报" />

      <div className="pt-[56px] px-4">
        {!posterGenerated ? (
          <div className="mt-20 text-center">
            <div className="w-16 h-16 border-4 border-wechat-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <div className="text-sm text-wechat-text-secondary">
              正在生成专属海报...
            </div>
          </div>
        ) : (
          <>
            {/* Poster Preview */}
            <Card className="mt-4 mb-4 p-0 overflow-hidden">
              {/* Poster Content - Simulated */}
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 text-white text-center">
                <div className="mb-6">
                  <div className="text-3xl font-bold mb-2">🦅 Insurance Claw</div>
                  <div className="text-sm opacity-90">
                    您的专属健康保险顾问
                  </div>
                </div>

                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6 mb-6">
                  <div className="text-xl font-semibold mb-3">
                    {customerName} 诚意推荐
                  </div>
                  <div className="text-sm opacity-90 mb-4">
                    "专业的服务,贴心的保障,值得信赖!"
                  </div>
                  <div className="flex items-center justify-center gap-2 text-xs">
                    <Gift className="w-4 h-4" />
                    <span>新客户首年保费享 95 折优惠</span>
                  </div>
                </div>

                {/* QR Code Placeholder */}
                <div className="bg-white p-4 rounded-lg inline-block">
                  <div className="w-32 h-32 bg-gray-200 rounded flex items-center justify-center">
                    <QrCode className="w-16 h-16 text-gray-400" />
                  </div>
                  <div className="text-xs text-gray-600 mt-2">
                    扫码了解详情
                  </div>
                </div>

                <div className="mt-6 text-xs opacity-75">
                  Insurance Claw · 让保险更简单
                </div>
              </div>
            </Card>

            {/* Poster Info */}
            <Card className="mb-4 p-4 bg-blue-50 border-blue-200">
              <div className="text-sm font-medium text-blue-900 mb-2">
                📱 专属海报已生成
              </div>
              <div className="text-xs text-blue-700 space-y-1">
                <p>• 包含客户推荐语,增加信任度</p>
                <p>• 专属二维码,可追踪转介绍来源</p>
                <p>• 精美设计,适合微信朋友圈分享</p>
              </div>
            </Card>

            {/* Actions */}
            <div className="space-y-3 mb-6">
              <Button className="w-full" onClick={handleShare}>
                <Share2 className="w-4 h-4 mr-2" />
                分享到微信
              </Button>
              <Button variant="outline" className="w-full" onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                保存到相册
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => router.push("/referral")}
              >
                返回转介绍管理
              </Button>
            </div>

            {/* Sharing Tips */}
            <Card className="mb-6 p-4 bg-green-50 border-green-200">
              <div className="text-sm font-medium text-green-900 mb-2">
                💡 分享建议
              </div>
              <div className="text-xs text-green-700 space-y-1">
                <p>1. 将海报发送给客户,请其转发朋友圈</p>
                <p>2. 配上简短文案:"守护家人健康,分享给需要的朋友"</p>
                <p>3. 提醒客户强调优惠和专业服务</p>
                <p>4. 及时跟进被推荐人,提供咨询服务</p>
              </div>
            </Card>

            {/* Referral Tracking */}
            <Card className="mb-6 p-4">
              <h3 className="text-sm font-semibold mb-3">转介绍追踪</h3>
              <div className="space-y-2 text-sm text-wechat-text-secondary">
                <div className="flex justify-between">
                  <span>海报浏览次数</span>
                  <span className="font-medium text-wechat-primary">0</span>
                </div>
                <div className="flex justify-between">
                  <span>二维码扫描次数</span>
                  <span className="font-medium text-wechat-primary">0</span>
                </div>
                <div className="flex justify-between">
                  <span>成功转介绍人数</span>
                  <span className="font-medium text-green-600">0</span>
                </div>
              </div>
              <div className="mt-3 text-xs text-wechat-text-tertiary">
                * 数据每小时更新一次
              </div>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}

export default function ReferralPosterPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ReferralPosterContent />
    </Suspense>
  );
}
