import { NextResponse } from "next/server";
import { mockAIResponses } from "@/lib/mock-data/ai-responses";

export async function POST(request: Request) {
  try {
    const { customer } = await request.json();

    // For demo mode, return mock response
    const analysisContent = mockAIResponses["customer-segmentation"].content;
    const analysis = JSON.parse(analysisContent);

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("Customer analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze customer" },
      { status: 500 }
    );
  }
}
