import { NextResponse } from "next/server";
import { mockAIResponses } from "@/lib/mock-data/ai-responses";
import type { HealthData } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const { healthData } = await request.json() as { healthData: HealthData };

    // For demo mode, return mock response
    // In production with real Ollama, you would call the Ollama API here
    const analysis = mockAIResponses["health-analysis"].content;

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("Health analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze health data" },
      { status: 500 }
    );
  }
}
