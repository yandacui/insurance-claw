// Mock data for claim guidance

export interface ClaimScenario {
  id: string;
  type: "重疾险" | "医疗险" | "意外险" | "寿险";
  title: string;
  description: string;
  icon: string;
}

export interface ClaimGuide {
  scenario: string;
  title: string;
  description: string;
  process: {
    step: number;
    title: string;
    description: string;
    timeframe: string;
    tips: string[];
  }[];
  documents: {
    category: string;
    required: boolean;
    items: string[];
  }[];
  timeline: {
    stage: string;
    duration: string;
    description: string;
  }[];
  commonIssues: {
    question: string;
    answer: string;
  }[];
  rejectionCases: {
    title: string;
    reason: string;
    prevention: string;
  }[];
}

export const claimScenarios: ClaimScenario[] = [
  {
    id: "critical-illness",
    type: "重疾险",
    title: "重疾险理赔",
    description: "确诊重大疾病后的理赔流程",
    icon: "🏥",
  },
  {
    id: "medical",
    type: "医疗险",
    title: "医疗险理赔",
    description: "住院或门诊医疗费用报销",
    icon: "💊",
  },
  {
    id: "accident",
    type: "意外险",
    title: "意外险理赔",
    description: "意外伤害导致的医疗或伤残理赔",
    icon: "🚑",
  },
  {
    id: "life",
    type: "寿险",
    title: "寿险理赔",
    description: "身故或全残理赔",
    icon: "🕊️",
  },
];

export const claimGuides: Record<string, ClaimGuide> = {
  "critical-illness": {
    scenario: "重疾险理赔",
    title: "重大疾病保险理赔指南",
    description: "确诊重大疾病后，按以下流程申请理赔，通常 7-15 个工作日完成赔付",
    process: [
      {
        step: 1,
        title: "报案",
        description: "确诊后立即向保险公司报案，拨打客服电话或通过 APP 报案",
        timeframe: "确诊后 3 天内",
        tips: [
          "记录报案号，后续查询使用",
          "说明疾病名称和确诊医院",
          "询问需要准备的材料清单",
        ],
      },
      {
        step: 2,
        title: "准备材料",
        description: "根据保险公司要求，准备完整的理赔材料",
        timeframe: "报案后 1-2 周",
        tips: [
          "所有材料需加盖医院公章",
          "复印件需清晰可辨认",
          "保留所有原件备查",
        ],
      },
      {
        step: 3,
        title: "提交材料",
        description: "通过线上或线下渠道提交理赔材料",
        timeframe: "材料准备齐全后",
        tips: [
          "优先使用线上提交，更快捷",
          "拍照上传时注意光线和角度",
          "保留提交凭证",
        ],
      },
      {
        step: 4,
        title: "审核等待",
        description: "保险公司审核材料，必要时会进行调查",
        timeframe: "7-15 个工作日",
        tips: [
          "保持电话畅通，配合调查",
          "可通过 APP 查询审核进度",
          "如有补充材料要求，及时提供",
        ],
      },
      {
        step: 5,
        title: "赔付到账",
        description: "审核通过后，赔款打入指定银行账户",
        timeframe: "审核通过后 1-3 天",
        tips: [
          "核对赔付金额是否正确",
          "保存理赔结案通知书",
          "如有异议，及时申诉",
        ],
      },
    ],
    documents: [
      {
        category: "身份证明",
        required: true,
        items: ["被保人身份证复印件", "受益人身份证复印件", "保单复印件"],
      },
      {
        category: "医疗证明",
        required: true,
        items: [
          "疾病诊断证明书（加盖医院诊断章）",
          "病理报告、检查报告",
          "住院病历、出院小结",
          "手术记录（如有）",
        ],
      },
      {
        category: "银行信息",
        required: true,
        items: ["受益人银行卡复印件", "银行账户信息"],
      },
      {
        category: "其他材料",
        required: false,
        items: ["理赔申请书（保险公司提供）", "授权委托书（如非本人办理）"],
      },
    ],
    timeline: [
      {
        stage: "报案",
        duration: "即时",
        description: "确诊后立即报案，越早越好",
      },
      {
        stage: "材料准备",
        duration: "1-2 周",
        description: "收集完整的医疗证明材料",
      },
      {
        stage: "审核",
        duration: "7-15 天",
        description: "保险公司审核材料，可能进行调查",
      },
      {
        stage: "赔付",
        duration: "1-3 天",
        description: "审核通过后，赔款快速到账",
      },
    ],
    commonIssues: [
      {
        question: "确诊后多久必须报案？",
        answer: "建议确诊后 3 天内报案。虽然保险法规定最长可在知道事故后 2 年内报案，但越早报案越有利于理赔。",
      },
      {
        question: "在哪些医院就诊可以理赔？",
        answer: "一般要求在二级及以上公立医院就诊。部分保险公司也认可部分私立医院，具体以保单约定为准。",
      },
      {
        question: "重疾险确诊即赔吗？",
        answer: "大部分重疾确诊即赔，但部分疾病需要满足特定条件（如心梗需达到一定程度、脑中风需有后遗症等）。详见保单条款。",
      },
      {
        question: "理赔会查既往病史吗？",
        answer: "会。保险公司有权调查既往病史、就诊记录等。如发现投保时未如实告知，可能拒赔。",
      },
    ],
    rejectionCases: [
      {
        title: "未如实告知既往病史",
        reason: "投保前已有相关症状或疾病，但未告知保险公司",
        prevention: "投保时如实填写健康告知，不隐瞒病史",
      },
      {
        title: "等待期内出险",
        reason: "在保单生效后的等待期（通常 90-180 天）内确诊",
        prevention: "尽早投保，注意等待期规定",
      },
      {
        title: "不符合疾病定义",
        reason: "所患疾病未达到保单约定的疾病定义标准",
        prevention: "投保前详细了解疾病定义，选择定义宽松的产品",
      },
      {
        title: "材料不全或虚假",
        reason: "提供的医疗材料不完整或存在造假",
        prevention: "准备完整真实的材料，不伪造证明",
      },
    ],
  },
  medical: {
    scenario: "医疗险理赔",
    title: "医疗保险理赔指南",
    description:
      "住院或门诊医疗费用报销，通常 10-20 个工作日内完成理赔",
    process: [
      {
        step: 1,
        title: "就医",
        description: "在保险约定的医院就诊，保留所有医疗凭证",
        timeframe: "就医期间",
        tips: [
          "选择二级及以上公立医院",
          "保留所有发票、清单、病历",
          "自费项目可能不在报销范围",
        ],
      },
      {
        step: 2,
        title: "报案",
        description: "出院后或治疗结束后向保险公司报案",
        timeframe: "出院后 3 天内",
        tips: [
          "可通过 APP 或电话报案",
          "说明治疗原因和费用金额",
          "询问理赔材料要求",
        ],
      },
      {
        step: 3,
        title: "提交材料",
        description: "准备并提交理赔所需的医疗材料",
        timeframe: "报案后 1 周内",
        tips: [
          "发票原件必须提供",
          "费用清单需详细列明",
          "材料需加盖医院公章",
        ],
      },
      {
        step: 4,
        title: "审核赔付",
        description: "保险公司审核材料并计算赔付金额",
        timeframe: "10-20 个工作日",
        tips: [
          "社保报销后才能向商保报销",
          "免赔额以上部分按比例赔付",
          "注意报销比例和上限",
        ],
      },
    ],
    documents: [
      {
        category: "身份证明",
        required: true,
        items: ["被保人身份证复印件", "保单复印件"],
      },
      {
        category: "医疗材料",
        required: true,
        items: [
          "医疗费用发票原件",
          "费用明细清单（加盖医院章）",
          "出院小结或诊断证明",
          "住院病历复印件",
        ],
      },
      {
        category: "社保材料",
        required: false,
        items: ["社保结算单（如已使用社保）"],
      },
      {
        category: "银行信息",
        required: true,
        items: ["银行卡复印件"],
      },
    ],
    timeline: [
      {
        stage: "就医",
        duration: "根据病情",
        description: "在约定医院接受治疗",
      },
      {
        stage: "报案",
        duration: "即时",
        description: "出院后尽快报案",
      },
      {
        stage: "提交材料",
        duration: "1 周",
        description: "准备并提交理赔材料",
      },
      {
        stage: "审核赔付",
        duration: "10-20 天",
        description: "审核后赔款到账",
      },
    ],
    commonIssues: [
      {
        question: "必须先用社保报销吗？",
        answer: "是的。百万医疗险通常要求先使用社保报销，剩余部分再由商保按比例报销。未使用社保的报销比例会降低（如从 100% 降至 60%）。",
      },
      {
        question: "免赔额是什么？",
        answer: "免赔额是需要自己承担的部分，超出免赔额的费用才能报销。如免赔额 1 万元，花费 3 万元，只能报销 2 万元的部分。",
      },
      {
        question: "哪些费用不能报销？",
        answer: "自费药、特需病房、美容整形、牙科治疗等通常不在报销范围。具体以保单条款为准。",
      },
    ],
    rejectionCases: [
      {
        title: "在非约定医院就诊",
        reason: "在不符合保单要求的医院（如一级医院、私立医院）就诊",
        prevention: "就医前确认医院是否在保障范围内",
      },
      {
        title: "费用超出保障范围",
        reason: "使用自费药、特需病房等不在保障范围的项目",
        prevention: "就医时询问医生哪些项目可报销",
      },
      {
        title: "未及时报案",
        reason: "超过报案时限（通常要求出险后 30 天内报案）",
        prevention: "出院后尽快报案",
      },
    ],
  },
  accident: {
    scenario: "意外险理赔",
    title: "意外伤害保险理赔指南",
    description:
      "因意外导致的医疗费用、伤残或身故，根据情况不同，理赔时间 7-30 天",
    process: [
      {
        step: 1,
        title: "报案",
        description: "意外发生后立即向保险公司报案",
        timeframe: "事故后 24 小时内",
        tips: [
          "越早报案越好，最迟不超过 48 小时",
          "说明意外原因、时间、地点",
          "询问理赔流程和材料要求",
        ],
      },
      {
        step: 2,
        title: "就医/鉴定",
        description: "医疗费用报销需就医；伤残需进行伤残鉴定",
        timeframe: "根据情况",
        tips: [
          "保留所有医疗发票和病历",
          "伤残鉴定需在治疗结束后进行",
          "鉴定机构需保险公司认可",
        ],
      },
      {
        step: 3,
        title: "提交材料",
        description: "根据理赔类型提交相应材料",
        timeframe: "治疗结束或鉴定后",
        tips: [
          "意外医疗：医疗发票、病历等",
          "意外伤残：伤残鉴定报告",
          "意外身故：死亡证明、户籍注销证明",
        ],
      },
      {
        step: 4,
        title: "审核赔付",
        description: "保险公司审核材料并赔付",
        timeframe: "7-30 个工作日",
        tips: [
          "医疗费用理赔较快（7-10 天）",
          "伤残理赔需时较长（15-30 天）",
          "重大案件可能需要调查",
        ],
      },
    ],
    documents: [
      {
        category: "基础材料",
        required: true,
        items: ["被保人身份证", "保单复印件", "理赔申请书"],
      },
      {
        category: "意外医疗",
        required: false,
        items: ["医疗费用发票", "费用清单", "诊断证明", "病历"],
      },
      {
        category: "意外伤残",
        required: false,
        items: ["伤残鉴定报告", "事故证明", "治疗记录"],
      },
      {
        category: "意外身故",
        required: false,
        items: [
          "死亡证明",
          "户籍注销证明",
          "事故证明（如交警事故认定书）",
          "受益人身份证、关系证明",
        ],
      },
    ],
    timeline: [
      {
        stage: "报案",
        duration: "即时",
        description: "意外发生后立即报案",
      },
      {
        stage: "就医/鉴定",
        duration: "根据情况",
        description: "接受治疗或进行伤残鉴定",
      },
      {
        stage: "提交材料",
        duration: "1 周",
        description: "准备并提交理赔材料",
      },
      {
        stage: "审核赔付",
        duration: "7-30 天",
        description: "审核后赔款到账",
      },
    ],
    commonIssues: [
      {
        question: "什么算意外？",
        answer: "意外必须满足：外来的、突发的、非本意的、非疾病的。疾病、自杀、酒驾等不属于意外。",
      },
      {
        question: "猝死算意外吗？",
        answer: "一般不算。猝死属于疾病导致的身故。部分意外险有猝死保障，投保时需特别注意。",
      },
      {
        question: "伤残如何赔付？",
        answer: "根据伤残等级赔付。1 级伤残赔付 100% 保额，2 级 90%，以此类推，10 级伤残赔付 10% 保额。",
      },
    ],
    rejectionCases: [
      {
        title: "不符合意外定义",
        reason: "如疾病猝死、自杀、酒驾等不属于意外",
        prevention: "了解意外的定义，不要误以为所有突发情况都是意外",
      },
      {
        title: "从事除外职业或活动",
        reason: "从事高危职业或进行高风险运动（如跳伞、潜水）",
        prevention: "投保时如实告知职业，选择合适的意外险",
      },
      {
        title: "报案不及时",
        reason: "未在规定时间内报案，影响调查取证",
        prevention: "意外发生后立即报案",
      },
    ],
  },
  life: {
    scenario: "寿险理赔",
    title: "人寿保险理赔指南",
    description:
      "被保人身故或全残，受益人可申请理赔，通常 15-30 个工作日内完成",
    process: [
      {
        step: 1,
        title: "报案",
        description: "身故或全残后，受益人向保险公司报案",
        timeframe: "知道事故后立即",
        tips: [
          "说明事故原因、时间、地点",
          "提供被保人和受益人信息",
          "询问理赔所需材料",
        ],
      },
      {
        step: 2,
        title: "准备材料",
        description: "根据保险公司要求准备完整的理赔材料",
        timeframe: "报案后 1-2 周",
        tips: [
          "死亡证明需由医院或公安机关出具",
          "户籍注销证明到派出所办理",
          "受益人需证明与被保人关系",
        ],
      },
      {
        step: 3,
        title: "提交材料",
        description: "将理赔材料提交给保险公司",
        timeframe: "材料准备齐全后",
        tips: [
          "材料需加盖相关部门公章",
          "复印件需清晰可辨认",
          "保留材料提交凭证",
        ],
      },
      {
        step: 4,
        title: "调查审核",
        description: "保险公司审核材料，必要时进行调查",
        timeframe: "15-30 个工作日",
        tips: [
          "配合保险公司调查",
          "提供补充材料",
          "保持联系方式畅通",
        ],
      },
      {
        step: 5,
        title: "赔付",
        description: "审核通过后，赔款打入受益人账户",
        timeframe: "审核通过后 3-5 天",
        tips: [
          "核对赔付金额",
          "多个受益人按比例分配",
          "保存理赔结案通知",
        ],
      },
    ],
    documents: [
      {
        category: "身份证明",
        required: true,
        items: [
          "被保人身份证复印件",
          "受益人身份证原件及复印件",
          "受益人与被保人关系证明（如户口本、结婚证）",
          "保单原件或复印件",
        ],
      },
      {
        category: "身故证明",
        required: true,
        items: [
          "死亡证明（医院或公安机关出具）",
          "户籍注销证明（派出所出具）",
          "火化证明（如已火化）",
        ],
      },
      {
        category: "事故证明",
        required: false,
        items: [
          "交通事故认定书（如交通事故）",
          "工伤认定书（如工作中身故）",
          "其他相关证明",
        ],
      },
      {
        category: "全残证明（如适用）",
        required: false,
        items: ["医院出具的全残鉴定报告"],
      },
      {
        category: "银行信息",
        required: true,
        items: ["受益人银行卡复印件"],
      },
    ],
    timeline: [
      {
        stage: "报案",
        duration: "即时",
        description: "知道事故后立即报案",
      },
      {
        stage: "准备材料",
        duration: "1-2 周",
        description: "办理各类证明材料",
      },
      {
        stage: "调查审核",
        duration: "15-30 天",
        description: "保险公司审核调查",
      },
      {
        stage: "赔付",
        duration: "3-5 天",
        description: "赔款打入受益人账户",
      },
    ],
    commonIssues: [
      {
        question: "谁可以领取理赔款？",
        answer: "按保单约定的受益人领取。如未指定受益人，则按法定继承顺序分配（配偶、子女、父母）。",
      },
      {
        question: "自杀可以理赔吗？",
        answer: "保单生效 2 年内自杀不予赔付。2 年后自杀，保险公司需要赔付。",
      },
      {
        question: "多份寿险可以同时理赔吗？",
        answer: "可以。寿险属于给付型保险，购买多份可叠加赔付。",
      },
      {
        question: "如何指定受益人？",
        answer: "投保时或保单生效后可指定或变更受益人。建议明确指定受益人及分配比例，避免纠纷。",
      },
    ],
    rejectionCases: [
      {
        title: "2 年内自杀",
        reason: "保单生效 2 年内自杀，保险公司不予赔付",
        prevention: "投保时了解免责条款",
      },
      {
        title: "未如实告知健康状况",
        reason: "投保时隐瞒重大疾病，保险公司可解除合同并拒赔",
        prevention: "投保时如实告知健康状况",
      },
      {
        title: "故意犯罪导致身故",
        reason: "因故意犯罪被执行死刑、酒驾等导致身故",
        prevention: "遵纪守法，不从事危险活动",
      },
      {
        title: "战争、核辐射等除外责任",
        reason: "因战争、核辐射等特殊原因导致身故",
        prevention: "了解除外责任条款",
      },
    ],
  },
};
