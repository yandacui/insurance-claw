// Voice/text intent recognition mapping

export interface IntentMapping {
  keywords: string[];
  route: string;
  title: string;
  examples: string[];
}

export const intentMappings: IntentMapping[] = [
  {
    keywords: ["健康", "体检", "报告", "风险", "分析", "指标"],
    route: "/health-report",
    title: "健康风险报告",
    examples: [
      "帮我分析一下健康报告",
      "查看体检结果",
      "生成健康风险分析",
    ],
  },
  {
    keywords: ["OCR", "识别", "扫描", "拍照", "上传报告"],
    route: "/ocr-report",
    title: "体检报告识别",
    examples: ["识别体检报告", "OCR扫描", "上传报告图片"],
  },
  {
    keywords: ["需求", "分析", "买保险", "推荐", "方案", "配置"],
    route: "/needs-analysis",
    title: "保险需求分析",
    examples: ["我想买保险", "帮我分析需求", "推荐保险方案"],
  },
  {
    keywords: ["保单", "解读", "查看", "对比", "条款"],
    route: "/policy-reader",
    title: "保单解读",
    examples: ["查看保单", "解读保险条款", "对比保单"],
  },
  {
    keywords: ["核保", "预审", "健康告知", "能不能买", "可以投保"],
    route: "/underwriting",
    title: "核保预审",
    examples: ["我能买保险吗", "核保预审", "健康告知"],
  },
  {
    keywords: ["理赔", "报销", "出险", "索赔", "怎么赔"],
    route: "/claim-guide",
    title: "理赔指引",
    examples: ["怎么理赔", "理赔流程", "如何报销"],
  },
  {
    keywords: ["客户", "管理", "档案", "查看客户", "客户列表"],
    route: "/customers",
    title: "客户管理",
    examples: ["查看客户", "客户管理", "客户档案"],
  },
  {
    keywords: ["提醒", "跟单", "待办", "任务", "日程"],
    route: "/reminders",
    title: "跟单提醒",
    examples: ["今天有什么提醒", "查看待办", "跟单任务"],
  },
  {
    keywords: ["关怀", "问候", "祝福", "模板", "发消息"],
    route: "/customer-care",
    title: "客户关怀",
    examples: ["发送关怀消息", "查看模板", "客户问候"],
  },
  {
    keywords: ["转介绍", "推荐", "海报", "拉新", "介绍客户"],
    route: "/referral",
    title: "转介绍管理",
    examples: ["生成转介绍海报", "转介绍", "推荐客户"],
  },
];

// Simple intent matching algorithm
export function matchIntent(input: string): IntentMapping | null {
  const normalizedInput = input.toLowerCase().trim();

  // Find best matching intent
  let bestMatch: IntentMapping | null = null;
  let maxScore = 0;

  for (const intent of intentMappings) {
    let score = 0;

    // Check keyword matches
    for (const keyword of intent.keywords) {
      if (normalizedInput.includes(keyword)) {
        score += 1;
      }
    }

    // Check example matches (higher weight)
    for (const example of intent.examples) {
      const similarity = calculateSimilarity(normalizedInput, example.toLowerCase());
      if (similarity > 0.5) {
        score += similarity * 3;
      }
    }

    if (score > maxScore) {
      maxScore = score;
      bestMatch = intent;
    }
  }

  // Return match only if score is above threshold
  return maxScore >= 1 ? bestMatch : null;
}

// Simple similarity calculation
function calculateSimilarity(str1: string, str2: string): number {
  const words1 = str1.split(/\s+/);
  const words2 = str2.split(/\s+/);

  let matches = 0;
  for (const word of words1) {
    if (words2.some((w) => w.includes(word) || word.includes(w))) {
      matches++;
    }
  }

  return matches / Math.max(words1.length, words2.length);
}

// Mock AI response for unmatched queries
export function getAISuggestion(input: string): string {
  const suggestions = [
    "您可以尝试说：",
    "- 帮我分析健康报告",
    "- 我想买保险",
    "- 查看客户管理",
    "- 今天有什么提醒",
    "- 怎么理赔",
  ];

  return suggestions.join("\n");
}
