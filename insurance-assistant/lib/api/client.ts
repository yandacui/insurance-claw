// Client-side API functions (no server dependencies)

import type { HealthData, Customer } from "@/lib/types";

/**
 * Analyze health risk (client-side wrapper)
 */
export async function analyzeHealthRisk(healthData: HealthData) {
  const response = await fetch("/api/ai/health-analysis", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ healthData }),
  });

  if (!response.ok) {
    throw new Error("Failed to analyze health risk");
  }

  const data = await response.json();
  return data.analysis;
}

/**
 * Analyze insurance needs (client-side wrapper)
 */
export async function analyzeInsuranceNeeds(
  userMessage: string,
  conversationHistory: { role: string; content: string }[] = []
) {
  const response = await fetch("/api/ai/needs-analysis", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userMessage, conversationHistory }),
  });

  if (!response.ok) {
    throw new Error("Failed to analyze insurance needs");
  }

  const data = await response.json();
  return data.response;
}

/**
 * Underwriting pre-check (client-side wrapper)
 */
export async function precheckUnderwriting(healthInfo: any) {
  const response = await fetch("/api/ai/underwriting", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ healthInfo }),
  });

  if (!response.ok) {
    throw new Error("Failed to precheck underwriting");
  }

  const data = await response.json();
  return data.result;
}

/**
 * Generate claim guide (client-side wrapper)
 */
export async function generateClaimGuide(scenario: string) {
  const response = await fetch("/api/ai/claim-guide", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ scenario }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate claim guide");
  }

  const data = await response.json();
  return data.guide;
}

/**
 * Analyze customer (client-side wrapper)
 */
export async function analyzeCustomer(customer: Customer) {
  const response = await fetch("/api/ai/customer-analysis", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customer }),
  });

  if (!response.ok) {
    throw new Error("Failed to analyze customer");
  }

  const data = await response.json();
  return data.analysis;
}
