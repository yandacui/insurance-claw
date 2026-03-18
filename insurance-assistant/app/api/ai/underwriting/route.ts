import { NextResponse } from "next/server";
import { mockAIResponses } from "@/lib/mock-data/ai-responses";

export async function POST(request: Request) {
  try {
    const { healthInfo } = await request.json();

    // For demo mode, return mock response
    const result = mockAIResponses["underwriting-result-standard"].content;

    return NextResponse.json({ result });
  } catch (error) {
    console.error("Underwriting error:", error);
    return NextResponse.json(
      { error: "Failed to precheck underwriting" },
      { status: 500 }
    );
  }
}
