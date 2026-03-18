import { Ollama } from "ollama";
import { mockAIResponses } from "@/lib/mock-data/ai-responses";
import type { HealthData, Customer } from "@/lib/types";

// Configuration
const OLLAMA_API_URL =
  process.env.OLLAMA_API_URL || "http://localhost:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "qwen2";
const USE_REAL_AI =
  process.env.NEXT_PUBLIC_USE_REAL_AI === "true";

// Initialize Ollama client
let ollamaClient: Ollama | null = null;

if (USE_REAL_AI) {
  try {
    ollamaClient = new Ollama({ host: OLLAMA_API_URL });
  } catch (error) {
    console.error("Failed to initialize Ollama client:", error);
  }
}

/**
 * Call Ollama API with automatic fallback to mock
 */
async function callOllama(
  prompt: string,
  options: {
    stream?: boolean;
    timeout?: number;
  } = {}
): Promise<string> {
  const { stream = false, timeout = 30000 } = options;

  // If not using real AI, return mock response
  if (!USE_REAL_AI || !ollamaClient) {
    console.log("Using mock mode");
    return getMockResponse(prompt);
  }

  try {
    console.log("Calling Ollama API...");

    const response = await Promise.race([
      ollamaClient.generate({
        model: OLLAMA_MODEL,
        prompt,
        stream: false,
      }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Timeout")), timeout)
      ),
    ]);

    if (typeof response === "object" && "response" in response) {
      return response.response;
    }

    throw new Error("Invalid response from Ollama");
  } catch (error) {
    console.error("Ollama API call failed, falling back to mock:", error);
    return getMockResponse(prompt);
  }
}

/**
 * Get mock response based on prompt keywords
 */
function getMockResponse(prompt: string): string {
  if (prompt.includes("健康") || prompt.includes("体检")) {
    return mockAIResponses["health-analysis"].content;
  }
  if (prompt.includes("需求分析") || prompt.includes("保险方案")) {
    return mockAIResponses["needs-analysis-greeting"].content;
  }
  if (prompt.includes("核保")) {
    return mockAIResponses["underwriting-result-standard"].content;
  }
  if (prompt.includes("理赔")) {
    return mockAIResponses["claim-guide-critical-illness"].content;
  }
  if (prompt.includes("客户分类") || prompt.includes("客户分析")) {
    return mockAIResponses["customer-segmentation"].content;
  }

  return "感谢您的提问，我会为您提供专业的保险咨询服务。";
}

/**
 * Analyze health risk from health data
 */
export async function analyzeHealthRisk(healthData: HealthData) {
  const prompt = `你是一位资深的健康管理专家和保险顾问。

任务：根据用户的体检数据，分析健康风险，并给出保险建议。

体检数据：
姓名：${healthData.patientName}
年龄：${healthData.age}岁
性别：${healthData.gender === "male" ? "男" : "女"}
体检日期：${healthData.testDate}

指标数据：
${healthData.indicators
  .map(
    (ind) =>
      `- ${ind.name}: ${ind.value}${ind.unit} (正常范围: ${ind.normalRange}) [${ind.status}]`
  )
  .join("\n")}

要求：
1. 识别所有异常指标，说明异常原因和严重程度
2. 评估未来疾病风险（0-100分），列出主要风险疾病
3. 针对健康风险，推荐相应的保险类型和保额
4. 给出专业但通俗易懂的健康管理建议

请用中文输出详细的分析报告。`;

  const response = await callOllama(prompt);
  return response;
}

/**
 * Analyze insurance needs (conversational)
 */
export async function analyzeInsuranceNeeds(
  userMessage: string,
  conversationHistory: { role: string; content: string }[] = []
) {
  const systemPrompt = `你是一位专业的保险顾问，擅长通过对话了解客户需求。

你的任务是：
1. 通过6-8轮对话，了解客户的年龄、职业、家庭、收入、健康状况、风险担忧等信息
2. 每次只问1-2个问题，保持对话自然流畅
3. 最后给出定制化的保险方案建议

对话风格：
- 专业但亲切
- 简洁明了
- 善于引导

请开始与客户对话。`;

  const fullPrompt = `${systemPrompt}

对话历史：
${conversationHistory.map((msg) => `${msg.role}: ${msg.content}`).join("\n")}

用户: ${userMessage}

AI顾问:`;

  const response = await callOllama(fullPrompt);
  return response;
}

/**
 * Underwriting pre-check
 */
export async function precheckUnderwriting(healthInfo: {
  age: number;
  gender: string;
  height: number;
  weight: number;
  bloodPressure: string;
  bloodSugar: string;
  conditions: string[];
  surgeries: string[];
}) {
  const prompt = `你是一位资深的保险核保专家。

任务：根据客户的健康告知信息，给出核保预审结果。

客户信息：
年龄：${healthInfo.age}岁
性别：${healthInfo.gender}
身高：${healthInfo.height}cm
体重：${healthInfo.weight}kg
BMI：${(healthInfo.weight / Math.pow(healthInfo.height / 100, 2)).toFixed(1)}
血压：${healthInfo.bloodPressure}
血糖：${healthInfo.bloodSugar}
既往疾病：${healthInfo.conditions.join("、") || "无"}
手术史：${healthInfo.surgeries.join("、") || "无"}

要求：
1. 给出核保结论：标准承保/加费承保/除外承保/延期承保/拒保
2. 如果加费，预估加费比例
3. 推荐可投保的产品类型
4. 给出投保建议和改善建议

请用中文输出详细的核保预审报告。`;

  const response = await callOllama(prompt);
  return response;
}

/**
 * Generate claim guide
 */
export async function generateClaimGuide(scenario: string) {
  const prompt = `你是一位专业的保险理赔顾问。

任务：为客户提供详细的理赔指引。

理赔场景：${scenario}

要求：
1. 详细说明理赔流程（分步骤）
2. 列出所需材料清单
3. 说明时效要求
4. 提供常见拒赔原因和注意事项
5. 给出理赔技巧

请用中文输出完整的理赔指引。`;

  const response = await callOllama(prompt);
  return response;
}

/**
 * Customer segmentation and analysis
 */
export async function analyzeCustomer(customer: Customer) {
  const prompt = `你是一位资深的保险业务管理专家。

任务：分析客户档案，给出客户标签、分组和跟进建议。

客户档案：
姓名：${customer.name}
年龄：${customer.age}岁
性别：${customer.gender === "male" ? "男" : "女"}
职业：${customer.occupation}
收入：${customer.income}元/年
家庭情况：${customer.family.maritalStatus}，${customer.family.children}个孩子，${customer.family.dependents}个被抚养人
健康状况：健康评分${customer.health.healthScore}分，${customer.health.conditions.join("、") || "无异常"}，风险等级${customer.health.riskLevel}
现有保单：${customer.policies.map((p) => p.policyName).join("、") || "无"}
保障缺口：${customer.coverageGap.hasGap ? `缺少${customer.coverageGap.missingTypes.join("、")}` : "无"}
最后联系：${customer.lastContact}
互动次数：${customer.interactionCount}次

要求：
1. 根据客户情况打标签（选择1-3个最重要的）
   可选标签：高价值客户、健康风险高、即将续保、潜在加保、观望中、新客户
2. 归类到分组
   年龄组：青年组/中年组/老年组
   健康组：健康/亚健康/高风险
   保障组：无保障/基础保障/完善保障
   意向组：高意向/中意向/低意向
3. 评估优先级（1-5星，5星最高）
4. 给出跟进建议（是否今日应联系、原因）

输出 JSON 格式：
{
  "tags": ["标签1", "标签2"],
  "segments": {
    "age": "分组",
    "health": "分组",
    "coverage": "分组",
    "intent": "分组"
  },
  "priority": 评分,
  "recommendation": {
    "shouldContactToday": true/false,
    "reason": "原因说明"
  }
}`;

  const response = await callOllama(prompt);

  // Try to parse JSON response
  try {
    // Extract JSON from response
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (error) {
    console.error("Failed to parse JSON response:", error);
  }

  // Fallback to mock response
  return JSON.parse(mockAIResponses["customer-segmentation"].content);
}

/**
 * Check if Ollama is available
 */
export async function checkOllamaAvailability(): Promise<boolean> {
  if (!USE_REAL_AI || !ollamaClient) {
    return false;
  }

  try {
    await ollamaClient.list();
    return true;
  } catch (error) {
    return false;
  }
}

export const isUsingRealAI = USE_REAL_AI && ollamaClient !== null;
