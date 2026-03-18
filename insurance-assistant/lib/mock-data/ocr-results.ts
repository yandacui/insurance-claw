// Mock OCR识别结果数据

export interface OCRResult {
  id: string;
  reportType: "体检报告" | "保单" | "其他";
  confidence: number; // 识别置信度 0-100
  extractedData: {
    patientName: string;
    age?: number;
    gender?: "male" | "female";
    testDate: string;
    hospital: string;
    indicators: {
      category: string;
      name: string;
      value: string;
      unit: string;
      normalRange: string;
      status: "normal" | "high" | "low" | "abnormal";
    }[];
  };
  rawText?: string;
  processingTime: number; // 处理时间（毫秒）
}

export const mockOCRResults: Record<string, OCRResult> = {
  "report-1": {
    id: "ocr-001",
    reportType: "体检报告",
    confidence: 95,
    extractedData: {
      patientName: "张先生",
      age: 35,
      gender: "male",
      testDate: "2024-03-10",
      hospital: "北京协和医院",
      indicators: [
        {
          category: "血脂",
          name: "总胆固醇",
          value: "6.2",
          unit: "mmol/L",
          normalRange: "3.1-5.2",
          status: "high",
        },
        {
          category: "血脂",
          name: "甘油三酯",
          value: "2.8",
          unit: "mmol/L",
          normalRange: "0.4-1.7",
          status: "high",
        },
        {
          category: "血脂",
          name: "低密度脂蛋白",
          value: "4.1",
          unit: "mmol/L",
          normalRange: "2.1-3.1",
          status: "high",
        },
        {
          category: "血脂",
          name: "高密度脂蛋白",
          value: "0.9",
          unit: "mmol/L",
          normalRange: "1.0-1.5",
          status: "low",
        },
        {
          category: "血糖",
          name: "空腹血糖",
          value: "5.6",
          unit: "mmol/L",
          normalRange: "3.9-6.1",
          status: "normal",
        },
        {
          category: "血压",
          name: "收缩压",
          value: "138",
          unit: "mmHg",
          normalRange: "90-140",
          status: "normal",
        },
        {
          category: "血压",
          name: "舒张压",
          value: "88",
          unit: "mmHg",
          normalRange: "60-90",
          status: "normal",
        },
      ],
    },
    processingTime: 2300,
  },
  "report-2": {
    id: "ocr-002",
    reportType: "体检报告",
    confidence: 92,
    extractedData: {
      patientName: "李女士",
      age: 32,
      gender: "female",
      testDate: "2024-03-15",
      hospital: "上海华山医院",
      indicators: [
        {
          category: "甲状腺",
          name: "TSH",
          value: "4.2",
          unit: "mIU/L",
          normalRange: "0.27-4.2",
          status: "normal",
        },
        {
          category: "甲状腺",
          name: "甲状腺结节",
          value: "检出",
          unit: "",
          normalRange: "未检出",
          status: "abnormal",
        },
        {
          category: "甲状腺",
          name: "结节大小",
          value: "0.6cm",
          unit: "",
          normalRange: "无",
          status: "abnormal",
        },
        {
          category: "血糖",
          name: "空腹血糖",
          value: "5.2",
          unit: "mmol/L",
          normalRange: "3.9-6.1",
          status: "normal",
        },
        {
          category: "血脂",
          name: "总胆固醇",
          value: "4.8",
          unit: "mmol/L",
          normalRange: "3.1-5.2",
          status: "normal",
        },
      ],
    },
    processingTime: 2100,
  },
  "report-3": {
    id: "ocr-003",
    reportType: "体检报告",
    confidence: 88,
    extractedData: {
      patientName: "王先生",
      age: 28,
      gender: "male",
      testDate: "2024-03-18",
      hospital: "广州中山医院",
      indicators: [
        {
          category: "血糖",
          name: "空腹血糖",
          value: "5.4",
          unit: "mmol/L",
          normalRange: "3.9-6.1",
          status: "normal",
        },
        {
          category: "血脂",
          name: "总胆固醇",
          value: "4.5",
          unit: "mmol/L",
          normalRange: "3.1-5.2",
          status: "normal",
        },
        {
          category: "血脂",
          name: "甘油三酯",
          value: "1.2",
          unit: "mmol/L",
          normalRange: "0.4-1.7",
          status: "normal",
        },
        {
          category: "血压",
          name: "收缩压",
          value: "118",
          unit: "mmHg",
          normalRange: "90-140",
          status: "normal",
        },
        {
          category: "血压",
          name: "舒张压",
          value: "75",
          unit: "mmHg",
          normalRange: "60-90",
          status: "normal",
        },
      ],
    },
    processingTime: 1900,
  },
};

// 预设的体检报告图片描述（实际项目中这些应该是真实图片）
export const mockReportImages = [
  {
    id: "report-1",
    title: "张先生体检报告",
    description: "35岁男性，血脂异常",
    thumbnail: "/images/demo-reports/report-1.jpg", // 实际项目中的图片路径
  },
  {
    id: "report-2",
    title: "李女士体检报告",
    description: "32岁女性，甲状腺结节",
    thumbnail: "/images/demo-reports/report-2.jpg",
  },
  {
    id: "report-3",
    title: "王先生体检报告",
    description: "28岁男性，各项正常",
    thumbnail: "/images/demo-reports/report-3.jpg",
  },
];
