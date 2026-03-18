// Mock data for insurance needs analysis conversations

export interface ConversationFlow {
  step: number;
  question: string;
  quickReplies: string[];
  context: string;
}

// 引导式问答流程（6步）
export const conversationFlow: ConversationFlow[] = [
  {
    step: 1,
    question:
      "您好！我是您的AI保险顾问 🦅 Insurance Claw。\n\n为了给您提供最合适的保险方案，我需要了解一些基本信息。\n\n请问您的年龄和职业是？",
    quickReplies: ["25-35岁，白领", "35-45岁，企业主", "45-55岁，公务员"],
    context: "basic_info",
  },
  {
    step: 2,
    question: "了解了！接下来想了解您的家庭情况。\n\n请问您的婚姻状况和家庭成员？",
    quickReplies: [
      "已婚，有一个孩子",
      "已婚，有两个孩子",
      "单身，需赡养父母",
    ],
    context: "family",
  },
  {
    step: 3,
    question:
      "好的。现在想了解您的经济状况。\n\n您目前的年收入范围和家庭负债情况是？",
    quickReplies: ["20-50万，有房贷", "50-100万，无负债", "100万以上，有投资"],
    context: "financial",
  },
  {
    step: 4,
    question:
      "明白了。健康是保险的重要考量因素。\n\n请问您目前的健康状况如何？是否有慢性疾病或体检异常？",
    quickReplies: ["健康，无异常", "有三高（血压/血糖/血脂）", "有结节或其他异常"],
    context: "health",
  },
  {
    step: 5,
    question:
      "您目前已经购买了哪些保险？保额大概是多少？\n\n这样我可以帮您分析保障缺口。",
    quickReplies: [
      "只有社保，无商业保险",
      "有重疾险50万",
      "有重疾+医疗+意外，比较完善",
    ],
    context: "existing_coverage",
  },
  {
    step: 6,
    question:
      "最后一个问题！您最担心的风险是什么？\n\n以及您每年愿意投入多少预算购买保险？",
    quickReplies: [
      "担心重疾，预算1-2万/年",
      "担心意外和医疗，预算5000-1万/年",
      "全面保障，预算3-5万/年",
    ],
    context: "concerns_and_budget",
  },
];

// Mock 保险方案推荐结果
export interface InsurancePlan {
  title: string;
  description: string;
  products: {
    type: string;
    name: string;
    coverage: string;
    premium: string;
    priority: "高" | "中" | "低";
  }[];
  totalPremium: string;
  coverageGaps: string[];
  recommendations: string[];
}

export const mockInsurancePlans: Record<string, InsurancePlan> = {
  "young-healthy": {
    title: "青年健康保障方案",
    description:
      "适合25-35岁健康人群，重点保障重疾和意外风险，预算友好。",
    products: [
      {
        type: "重疾险",
        name: "康宁定期A款",
        coverage: "保额50万，保至70岁",
        premium: "5,800元/年",
        priority: "高",
      },
      {
        type: "医疗险",
        name: "百万医疗尊享版",
        coverage: "300万保额，0免赔额",
        premium: "1,200元/年",
        priority: "高",
      },
      {
        type: "意外险",
        name: "综合意外保障",
        coverage: "100万保额，含意外医疗",
        premium: "600元/年",
        priority: "中",
      },
      {
        type: "定期寿险",
        name: "定期寿险A款",
        coverage: "100万保额，保至60岁",
        premium: "1,400元/年",
        priority: "中",
      },
    ],
    totalPremium: "9,000元/年",
    coverageGaps: ["寿险保额偏低，建议根据负债情况提升至200万"],
    recommendations: [
      "优先购买重疾险和医疗险，建立基础保障",
      "年轻时保费便宜，建议尽早配置",
      "每年体检后复查健康告知，确保可正常承保",
    ],
  },
  "middle-family": {
    title: "中年家庭全面保障方案",
    description:
      "适合35-45岁家庭支柱，高保额覆盖重疾、医疗、意外、寿险，全面保障家庭。",
    products: [
      {
        type: "重疾险",
        name: "康宁终身B款",
        coverage: "保额100万，保终身",
        premium: "18,000元/年",
        priority: "高",
      },
      {
        type: "医疗险",
        name: "百万医疗尊享版",
        coverage: "600万保额，含特需医疗",
        premium: "2,400元/年",
        priority: "高",
      },
      {
        type: "意外险",
        name: "综合意外保障",
        coverage: "200万保额，含意外医疗",
        premium: "1,200元/年",
        priority: "中",
      },
      {
        type: "定期寿险",
        name: "定期寿险A款",
        coverage: "300万保额，保至65岁",
        premium: "4,200元/年",
        priority: "高",
      },
    ],
    totalPremium: "25,800元/年",
    coverageGaps: [],
    recommendations: [
      "家庭支柱配置完善，保额充足",
      "建议配偶和子女也配置相应保障",
      "定期审视家庭负债变化，调整寿险保额",
    ],
  },
  "senior-health-issue": {
    title: "中老年带病投保方案",
    description: "适合45-55岁有健康异常人群，针对性配置可承保产品。",
    products: [
      {
        type: "防癌险",
        name: "康爱无忧防癌险",
        coverage: "保额30万，三高可投",
        premium: "4,500元/年",
        priority: "高",
      },
      {
        type: "防癌医疗险",
        name: "乐享百万防癌医疗",
        coverage: "300万保额，三高可投",
        premium: "1,800元/年",
        priority: "高",
      },
      {
        type: "意外险",
        name: "综合意外保障",
        coverage: "50万保额，含意外医疗",
        premium: "800元/年",
        priority: "中",
      },
    ],
    totalPremium: "7,100元/年",
    coverageGaps: [
      "受健康状况限制，无法投保标准重疾险",
      "建议改善健康指标后，尝试核保重疾险",
    ],
    recommendations: [
      "优先配置防癌险和防癌医疗险，覆盖最高发风险",
      "积极治疗和控制慢性病，争取未来投保更多产品",
      "考虑意外险补充，不受健康告知限制",
    ],
  },
};

// 根据对话内容智能匹配方案
export function matchInsurancePlan(
  conversations: { question: string; answer: string }[]
): InsurancePlan {
  // 简化逻辑：根据关键词匹配
  const allAnswers = conversations.map((c) => c.answer).join(" ");

  if (allAnswers.includes("三高") || allAnswers.includes("异常")) {
    return mockInsurancePlans["senior-health-issue"];
  } else if (
    allAnswers.includes("35-45") ||
    allAnswers.includes("企业主") ||
    allAnswers.includes("两个孩子")
  ) {
    return mockInsurancePlans["middle-family"];
  } else {
    return mockInsurancePlans["young-healthy"];
  }
}
