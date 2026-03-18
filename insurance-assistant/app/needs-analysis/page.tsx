"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { ChatInterface, Message } from "@/components/chat/ChatInterface";
import { conversationFlow, matchInsurancePlan } from "@/lib/mock-data/needs-analysis";

export default function NeedsAnalysisPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: conversationFlow[0].question,
      timestamp: new Date().toLocaleTimeString("zh-CN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      quickReplies: conversationFlow[0].quickReplies,
    },
  ]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [conversations, setConversations] = useState<
    { question: string; answer: string }[]
  >([]);

  const handleSendMessage = async (content: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date().toLocaleTimeString("zh-CN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => [...prev, userMessage]);

    // Save conversation
    const currentQuestion = conversationFlow[currentStep].question;
    setConversations((prev) => [
      ...prev,
      { question: currentQuestion, answer: content },
    ]);

    // Simulate AI thinking
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);

    // Check if we have more questions
    if (currentStep < conversationFlow.length - 1) {
      // Move to next question
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: conversationFlow[nextStep].question,
        timestamp: new Date().toLocaleTimeString("zh-CN", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        quickReplies: conversationFlow[nextStep].quickReplies,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } else {
      // All questions answered, generate plan
      const finalMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "太好了！我已经收集到足够的信息。\n\n正在为您生成定制化保险方案... 🎯",
        timestamp: new Date().toLocaleTimeString("zh-CN", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, finalMessage]);

      // Wait a bit then navigate to result
      setTimeout(() => {
        const plan = matchInsurancePlan([
          ...conversations,
          { question: currentQuestion, answer: content },
        ]);
        // Store plan in sessionStorage
        sessionStorage.setItem("insurancePlan", JSON.stringify(plan));
        router.push("/needs-analysis/result");
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col pb-0">
      <NavigationBar title="AI 需求分析" />

      {/* Progress indicator */}
      <div className="pt-[56px] px-4 py-3 bg-white border-b border-wechat-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-wechat-text-secondary">
            对话进度
          </span>
          <span className="text-sm font-medium text-wechat-primary">
            {currentStep + 1} / {conversationFlow.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-1.5">
          <div
            className="bg-wechat-primary h-1.5 rounded-full transition-all duration-300"
            style={{
              width: `${((currentStep + 1) / conversationFlow.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 bg-wechat-background">
        <ChatInterface
          messages={messages}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          placeholder="输入您的回答..."
        />
      </div>
    </div>
  );
}
