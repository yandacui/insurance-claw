import { NextResponse } from "next/server";
import { mockAIResponses } from "@/lib/mock-data/ai-responses";

export async function POST(request: Request) {
  try {
    const { userMessage, conversationHistory } = await request.json();

    // For demo mode, return mock response
    // You could add logic to determine which response based on conversation
    const response = mockAIResponses["needs-analysis-greeting"].content;

    return NextResponse.json({ response });
  } catch (error) {
    console.error("Needs analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze insurance needs" },
      { status: 500 }
    );
  }
}
