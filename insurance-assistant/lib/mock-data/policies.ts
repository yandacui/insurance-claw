import { Policy } from "@/lib/types";

export const mockPolicies: Policy[] = [
  {
    id: "policy-001",
    policyNumber: "PL2023001234",
    policyName: "平安福重疾险",
    insuranceCompany: "中国平安",
    type: "重疾险",
    coverage: 300000,
    premium: 8500,
    paymentPeriod: 20,
    coveragePeriod: "终身",
    startDate: "2023-06-15",
    benefits: [
      {
        name: "重大疾病保障",
        amount: 300000,
        description: "120种重疾一次性赔付",
      },
      {
        name: "中症保障",
        amount: 150000,
        description: "20种中症赔付50%基本保额",
      },
      {
        name: "轻症保障",
        amount: 90000,
        description: "50种轻症赔付30%基本保额，可赔3次",
      },
      {
        name: "身故保障",
        amount: 300000,
        description: "身故赔付基本保额",
      },
    ],
    exclusions: [
      "投保前已患的疾病",
      "酒后驾驶导致的意外",
      "故意自伤、自杀",
      "战争、暴乱",
    ],
    status: "active",
  },
  {
    id: "policy-002",
    policyNumber: "PL2024002456",
    policyName: "众安百万医疗险",
    insuranceCompany: "众安保险",
    type: "医疗险",
    coverage: 3000000,
    premium: 1200,
    paymentPeriod: 1,
    coveragePeriod: "1年",
    startDate: "2024-01-10",
    benefits: [
      {
        name: "一般医疗",
        amount: 3000000,
        description: "社保内外费用，1万免赔额",
      },
      {
        name: "重疾医疗",
        amount: 3000000,
        description: "120种重疾0免赔",
      },
      {
        name: "特殊门诊",
        amount: 3000000,
        description: "包含门诊肾透析、恶性肿瘤治疗等",
      },
      {
        name: "住院前后门急诊",
        amount: 3000000,
        description: "住院前7天后30天",
      },
    ],
    exclusions: [
      "既往症",
      "美容、整形",
      "不孕不育",
      "牙科疾病",
    ],
    status: "active",
  },
  {
    id: "policy-003",
    policyNumber: "PL2023003789",
    policyName: "泰康意外险",
    insuranceCompany: "泰康人寿",
    type: "意外险",
    coverage: 500000,
    premium: 299,
    paymentPeriod: 1,
    coveragePeriod: "1年",
    startDate: "2023-12-01",
    benefits: [
      {
        name: "意外身故",
        amount: 500000,
        description: "因意外导致身故",
      },
      {
        name: "意外伤残",
        amount: 500000,
        description: "按伤残等级比例赔付",
      },
      {
        name: "意外医疗",
        amount: 50000,
        description: "0免赔，100%赔付",
      },
      {
        name: "意外住院津贴",
        amount: 150,
        description: "每天150元，最多90天",
      },
    ],
    exclusions: [
      "高风险运动",
      "酒驾",
      "违法犯罪",
      "疾病导致的死亡",
    ],
    status: "active",
  },
];
