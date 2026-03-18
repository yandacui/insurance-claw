// Mock data for underwriting pre-check

export interface UnderwritingData {
  // Basic Info
  age: number;
  gender: "male" | "female";
  height: number; // cm
  weight: number; // kg
  bmi: number;

  // Three Highs (三高)
  bloodPressure: {
    systolic: number;
    diastolic: number;
  };
  bloodSugar: number; // mmol/L
  bloodLipids: {
    totalCholesterol: number;
    triglycerides: number;
    ldl: number;
    hdl: number;
  };

  // Nodules (结节)
  nodules: {
    thyroid: boolean;
    thyroidSize?: string;
    breast: boolean;
    breastSize?: string;
    lung: boolean;
    lungSize?: string;
  };

  // Medical History
  diseases: string[]; // 疾病史
  surgeries: string[]; // 手术史
  hospitalizations: string[]; // 住院史
  familyHistory: string[]; // 家族史

  // Lifestyle
  smoking: boolean;
  drinking: boolean;
  occupation: string;
  dangerousActivities: boolean;
}

export interface UnderwritingResult {
  decision:
    | "standard"
    | "surcharged"
    | "excluded"
    | "postponed"
    | "declined";
  decisionLabel: string;
  confidence: number;
  reasoning: string[];
  recommendations: string[];
  availableProducts: {
    type: string;
    status: "可投保" | "加费" | "除外" | "拒保";
    surchargeRate?: string;
    exclusions?: string[];
    notes?: string;
  }[];
  improvementSuggestions?: string[];
}

// 模拟核保决策引擎
export function performUnderwritingCheck(
  data: UnderwritingData
): UnderwritingResult {
  const issues: string[] = [];
  let decision: UnderwritingResult["decision"] = "standard";

  // Check BMI
  if (data.bmi > 28) {
    issues.push(`BMI 偏高（${data.bmi.toFixed(1)}），需加费或除外`);
    decision = "surcharged";
  } else if (data.bmi < 18.5) {
    issues.push(`BMI 偏低（${data.bmi.toFixed(1)}），建议增重后投保`);
  }

  // Check Blood Pressure
  if (data.bloodPressure.systolic > 140 || data.bloodPressure.diastolic > 90) {
    issues.push(
      `血压偏高（${data.bloodPressure.systolic}/${data.bloodPressure.diastolic} mmHg），心脑血管疾病除外`
    );
    decision = decision === "standard" ? "excluded" : decision;
  }

  // Check Blood Sugar
  if (data.bloodSugar > 6.1) {
    issues.push(`空腹血糖偏高（${data.bloodSugar} mmol/L），糖尿病相关责任除外`);
    decision = decision === "standard" ? "excluded" : decision;
  }

  // Check Blood Lipids
  if (data.bloodLipids.totalCholesterol > 5.2) {
    issues.push(
      `总胆固醇偏高（${data.bloodLipids.totalCholesterol} mmol/L），心脑血管风险增加`
    );
    if (decision === "standard") decision = "surcharged";
  }

  // Check Nodules
  if (data.nodules.thyroid) {
    const size = data.nodules.thyroidSize || "未知大小";
    if (size.includes("1cm") || size.includes("大于")) {
      issues.push(`甲状腺结节 ${size}，建议延期观察或加费`);
      if (decision === "standard") decision = "postponed";
    } else {
      issues.push(`甲状腺结节 ${size}，甲状腺癌除外`);
      if (decision === "standard") decision = "excluded";
    }
  }

  // Check Diseases
  if (data.diseases.length > 0) {
    const serious = ["糖尿病", "冠心病", "脑梗", "肝炎", "肾病"];
    const hasSeriousDisease = data.diseases.some((d) =>
      serious.some((s) => d.includes(s))
    );
    if (hasSeriousDisease) {
      issues.push(`既往疾病史：${data.diseases.join("、")}，无法投保标准重疾险`);
      decision = "declined";
    }
  }

  // Generate result based on decision
  if (decision === "declined") {
    return {
      decision: "declined",
      decisionLabel: "拒保",
      confidence: 90,
      reasoning: issues,
      recommendations: [
        "积极治疗现有疾病，控制病情发展",
        "考虑投保防癌险等不受健康告知限制的产品",
        "改善生活方式，定期体检",
        "待病情稳定后重新尝试投保",
      ],
      availableProducts: [
        {
          type: "重疾险",
          status: "拒保",
          notes: "因既往疾病史无法承保",
        },
        {
          type: "医疗险",
          status: "拒保",
          notes: "高风险客户无法承保",
        },
        {
          type: "防癌险",
          status: "可投保",
          notes: "不受一般疾病史影响",
        },
        {
          type: "意外险",
          status: "可投保",
          notes: "不受健康告知限制",
        },
      ],
      improvementSuggestions: [
        "积极治疗，定期复查",
        "控制血压、血糖、血脂",
        "改善饮食和运动习惯",
      ],
    };
  }

  if (decision === "postponed") {
    return {
      decision: "postponed",
      decisionLabel: "延期观察",
      confidence: 85,
      reasoning: issues,
      recommendations: [
        "建议3-6个月后复查",
        "结节稳定或缩小后再次申请",
        "可先投保其他不受影响的险种",
      ],
      availableProducts: [
        {
          type: "重疾险",
          status: "除外",
          exclusions: ["甲状腺癌"],
          notes: "除外相关疾病后可承保",
        },
        {
          type: "医疗险",
          status: "除外",
          exclusions: ["甲状腺相关疾病"],
          notes: "甲状腺治疗费用不予报销",
        },
        {
          type: "防癌险",
          status: "加费",
          surchargeRate: "20%",
          notes: "加费后可承保",
        },
        {
          type: "意外险",
          status: "可投保",
          notes: "不受影响",
        },
      ],
      improvementSuggestions: [
        "定期复查结节变化",
        "必要时进行穿刺或切除",
        "保持良好生活习惯",
      ],
    };
  }

  if (decision === "excluded") {
    return {
      decision: "excluded",
      decisionLabel: "除外承保",
      confidence: 80,
      reasoning: issues,
      recommendations: [
        "除外相关疾病责任后可正常投保",
        "积极改善健康指标",
        "考虑多家保险公司核保，选择最优方案",
      ],
      availableProducts: [
        {
          type: "重疾险",
          status: "除外",
          exclusions: ["心脑血管疾病", "糖尿病相关并发症"],
          notes: "除外后按标准费率承保",
        },
        {
          type: "医疗险",
          status: "除外",
          exclusions: ["心脑血管治疗", "内分泌系统疾病"],
          notes: "除外后可正常续保",
        },
        {
          type: "防癌险",
          status: "可投保",
          notes: "不受三高影响",
        },
        {
          type: "意外险",
          status: "可投保",
          notes: "不受影响",
        },
      ],
      improvementSuggestions: [
        "控制血压在140/90 mmHg以下",
        "控制空腹血糖在6.1 mmol/L以下",
        "降低总胆固醇至5.2 mmol/L以下",
      ],
    };
  }

  if (decision === "surcharged") {
    return {
      decision: "surcharged",
      decisionLabel: "加费承保",
      confidence: 85,
      reasoning: issues,
      recommendations: [
        "可按加费后的费率正常投保",
        "改善健康指标后可申请降费",
        "定期体检，监控健康状况",
      ],
      availableProducts: [
        {
          type: "重疾险",
          status: "加费",
          surchargeRate: "20-30%",
          notes: "BMI偏高导致风险增加",
        },
        {
          type: "医疗险",
          status: "加费",
          surchargeRate: "15-25%",
          notes: "血脂异常增加理赔风险",
        },
        {
          type: "防癌险",
          status: "可投保",
          notes: "不受影响",
        },
        {
          type: "意外险",
          status: "可投保",
          notes: "不受影响",
        },
      ],
      improvementSuggestions: [
        "减重至健康BMI范围（18.5-24）",
        "控制血脂水平",
        "增加运动，改善饮食",
      ],
    };
  }

  // Standard acceptance
  return {
    decision: "standard",
    decisionLabel: "标准承保",
    confidence: 95,
    reasoning: ["各项健康指标均在正常范围", "无重大疾病史", "健康状况良好"],
    recommendations: [
      "可按标准费率投保所有险种",
      "建议尽早投保，锁定优惠费率",
      "保持良好的健康习惯",
    ],
    availableProducts: [
      {
        type: "重疾险",
        status: "可投保",
        notes: "标准费率承保",
      },
      {
        type: "医疗险",
        status: "可投保",
        notes: "标准费率承保",
      },
      {
        type: "防癌险",
        status: "可投保",
        notes: "标准费率承保",
      },
      {
        type: "意外险",
        status: "可投保",
        notes: "标准费率承保",
      },
    ],
  };
}

// Quick test scenarios
export const quickTestScenarios = [
  {
    name: "健康人群",
    data: {
      age: 30,
      gender: "male" as const,
      height: 175,
      weight: 70,
      bmi: 22.9,
      bloodPressure: { systolic: 120, diastolic: 80 },
      bloodSugar: 5.2,
      bloodLipids: {
        totalCholesterol: 4.5,
        triglycerides: 1.2,
        ldl: 2.8,
        hdl: 1.3,
      },
      nodules: {
        thyroid: false,
        breast: false,
        lung: false,
      },
      diseases: [],
      surgeries: [],
      hospitalizations: [],
      familyHistory: [],
      smoking: false,
      drinking: false,
      occupation: "白领",
      dangerousActivities: false,
    },
  },
  {
    name: "三高人群",
    data: {
      age: 45,
      gender: "male" as const,
      height: 170,
      weight: 80,
      bmi: 27.7,
      bloodPressure: { systolic: 145, diastolic: 95 },
      bloodSugar: 6.5,
      bloodLipids: {
        totalCholesterol: 6.2,
        triglycerides: 2.5,
        ldl: 4.1,
        hdl: 0.9,
      },
      nodules: {
        thyroid: false,
        breast: false,
        lung: false,
      },
      diseases: [],
      surgeries: [],
      hospitalizations: [],
      familyHistory: ["高血压", "糖尿病"],
      smoking: true,
      drinking: true,
      occupation: "企业主",
      dangerousActivities: false,
    },
  },
  {
    name: "甲状腺结节",
    data: {
      age: 35,
      gender: "female" as const,
      height: 160,
      weight: 55,
      bmi: 21.5,
      bloodPressure: { systolic: 115, diastolic: 75 },
      bloodSugar: 5.0,
      bloodLipids: {
        totalCholesterol: 4.8,
        triglycerides: 1.1,
        ldl: 2.9,
        hdl: 1.4,
      },
      nodules: {
        thyroid: true,
        thyroidSize: "0.6cm",
        breast: false,
        lung: false,
      },
      diseases: [],
      surgeries: [],
      hospitalizations: [],
      familyHistory: [],
      smoking: false,
      drinking: false,
      occupation: "教师",
      dangerousActivities: false,
    },
  },
];
