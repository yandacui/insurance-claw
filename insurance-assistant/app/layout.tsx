import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import "@/styles/wechat-theme.css";

export const metadata: Metadata = {
  title: "保险智能助手 - AI健康顾问",
  description: "专业的AI保险顾问，帮助业务员快速建立信任、解读健康风险、促成保险销售",
  keywords: ["保险", "AI助手", "健康管理", "保险顾问"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <meta name="format-detection" content="telephone=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className="antialiased">
        <div className="min-h-screen bg-wechat-background">
          {children}
        </div>
      </body>
    </html>
  );
}
