// Core Types for Insurance Assistant

export interface HealthData {
  id: string;
  patientName: string;
  age: number;
  gender: "male" | "female";
  testDate: string;
  indicators: HealthIndicator[];
}

export interface HealthIndicator {
  name: string;
  value: number | string;
  unit: string;
  normalRange: string;
  status: "normal" | "high" | "low" | "abnormal";
  category: string;
}

export interface RiskReport {
  id: string;
  healthDataId: string;
  patientName: string;
  overallRiskScore: number; // 0-100
  abnormalIndicators: AbnormalIndicator[];
  diseaseRisks: DiseaseRisk[];
  insuranceRecommendations: InsuranceRecommendation[];
  generatedAt: string;
}

export interface AbnormalIndicator {
  name: string;
  value: string;
  normalRange: string;
  severity: "low" | "medium" | "high";
  explanation: string;
}

export interface DiseaseRisk {
  disease: string;
  riskLevel: "low" | "medium" | "high";
  probability: number; // 0-100
  relatedIndicators: string[];
  description: string;
}

export interface InsuranceRecommendation {
  type: string;
  coverage: string;
  suggestedAmount: number;
  reason: string;
  priority: "high" | "medium" | "low";
}

export interface Policy {
  id: string;
  policyNumber: string;
  policyName: string;
  insuranceCompany: string;
  type: string;
  coverage: number;
  premium: number;
  paymentPeriod: number;
  coveragePeriod: string;
  startDate: string;
  benefits: PolicyBenefit[];
  exclusions: string[];
  status: "active" | "pending" | "expired";
}

export interface PolicyBenefit {
  name: string;
  amount: number;
  description: string;
}

export interface Customer {
  id: string;
  name: string;
  age: number;
  gender: "male" | "female";
  phone: string;
  occupation: string;
  income: number;
  family: {
    maritalStatus: "single" | "married" | "divorced";
    children: number;
    dependents: number;
  };
  health: {
    healthScore: number;
    conditions: string[];
    lastCheckup: string;
    riskLevel: "low" | "medium" | "high";
  };
  policies: {
    policyId: string;
    policyName: string;
    coverage: number;
    premium: number;
  }[];
  coverageGap: {
    hasGap: boolean;
    missingTypes: string[];
    suggestedCoverage: number;
  };
  tags: string[];
  segments: {
    age: "青年组" | "中年组" | "老年组";
    health: "健康" | "亚健康" | "高风险";
    coverage: "无保障" | "基础保障" | "完善保障";
    intent: "高意向" | "中意向" | "低意向";
  };
  priority: 1 | 2 | 3 | 4 | 5;
  lastContact: string;
  interactionCount: number;
}

export interface CustomerInteraction {
  id: string;
  customerId: string;
  type: "phone" | "wechat" | "meeting" | "checkup" | "purchase";
  content: string;
  date: string;
  note?: string;
}

export interface Reminder {
  id: string;
  customerId: string;
  customerName: string;
  type: "birthday" | "renewal" | "follow-up" | "upsell";
  title: string;
  description: string;
  date: string;
  completed: boolean;
}

export interface AIResponse {
  type: string;
  content: string;
  metadata?: Record<string, any>;
}
