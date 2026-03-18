import { NextResponse } from "next/server";
import { mockAIResponses } from "@/lib/mock-data/ai-responses";

export async function POST(request: Request) {
  try {
    const { scenario } = await request.json();

    // For demo mode, return mock response
    const guide = mockAIResponses["claim-guide-critical-illness"].content;

    return NextResponse.json({ guide });
  } catch (error) {
    console.error("Claim guide error:", error);
    return NextResponse.json(
      { error: "Failed to generate claim guide" },
      { status: 500 }
    );
  }
}
