"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  quickTestScenarios,
  type UnderwritingData,
  performUnderwritingCheck,
} from "@/lib/mock-data/underwriting";
import { Sparkles, Calculator, User, Activity, AlertCircle } from "lucide-react";

export default function UnderwritingPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<UnderwritingData>({
    age: 30,
    gender: "male",
    height: 170,
    weight: 65,
    bmi: 22.5,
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
    occupation: "",
    dangerousActivities: false,
  });
  const [isProcessing, setIsProcessing] = useState(false);

  // Calculate BMI
  const calculateBMI = (height: number, weight: number) => {
    const heightM = height / 100;
    return weight / (heightM * heightM);
  };

  const handleInputChange = (field: string, value: any) => {
    const updated = { ...formData, [field]: value };

    // Auto-calculate BMI when height or weight changes
    if (field === "height" || field === "weight") {
      updated.bmi = calculateBMI(updated.height, updated.weight);
    }

    setFormData(updated);
  };

  const handleNestedChange = (parent: string, field: string, value: any) => {
    setFormData({
      ...formData,
      [parent]: {
        ...(formData as any)[parent],
        [field]: value,
      },
    });
  };

  const loadQuickScenario = (scenarioName: string) => {
    const scenario = quickTestScenarios.find((s) => s.name === scenarioName);
    if (scenario) {
      setFormData(scenario.data);
    }
  };

  const handleSubmit = async () => {
    setIsProcessing(true);

    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Perform underwriting check
    const result = performUnderwritingCheck(formData);

    // Store result and navigate
    sessionStorage.setItem("underwritingResult", JSON.stringify(result));
    sessionStorage.setItem("underwritingData", JSON.stringify(formData));
    router.push("/underwriting/result");
  };

  return (
    <div className="min-h-screen pb-32">
      <NavigationBar title="核保预审" />

      <div className="pt-[56px] px-4">
        {/* Header */}
        <div className="mt-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Calculator className="w-6 h-6 text-wechat-primary" />
            <h2 className="text-lg font-bold">智能核保预审</h2>
          </div>
          <p className="text-sm text-wechat-text-secondary">
            填写健康告知信息，AI 预测承保结论
          </p>
        </div>

        {/* Quick Scenarios */}
        <Card className="mb-6 p-4 bg-blue-50 border-blue-200">
          <div className="text-sm font-medium text-blue-900 mb-3">
            快速测试场景
          </div>
          <div className="flex gap-2">
            {quickTestScenarios.map((scenario) => (
              <Button
                key={scenario.name}
                variant="outline"
                size="sm"
                onClick={() => loadQuickScenario(scenario.name)}
                className="text-xs"
              >
                {scenario.name}
              </Button>
            ))}
          </div>
        </Card>

        {/* Basic Info */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
            <User className="w-5 h-5" />
            基本信息
          </h3>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-wechat-text-secondary mb-1 block">
                年龄
              </label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) =>
                  handleInputChange("age", parseInt(e.target.value))
                }
                className="w-full px-3 py-2 border border-wechat-border rounded-lg focus:outline-none focus:ring-2 focus:ring-wechat-primary"
              />
            </div>
            <div>
              <label className="text-sm text-wechat-text-secondary mb-1 block">
                性别
              </label>
              <div className="flex gap-3">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={formData.gender === "male"}
                    onChange={() => handleInputChange("gender", "male")}
                  />
                  <span className="text-sm">男</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={formData.gender === "female"}
                    onChange={() => handleInputChange("gender", "female")}
                  />
                  <span className="text-sm">女</span>
                </label>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-wechat-text-secondary mb-1 block">
                  身高 (cm)
                </label>
                <input
                  type="number"
                  value={formData.height}
                  onChange={(e) =>
                    handleInputChange("height", parseInt(e.target.value))
                  }
                  className="w-full px-3 py-2 border border-wechat-border rounded-lg focus:outline-none focus:ring-2 focus:ring-wechat-primary"
                />
              </div>
              <div>
                <label className="text-sm text-wechat-text-secondary mb-1 block">
                  体重 (kg)
                </label>
                <input
                  type="number"
                  value={formData.weight}
                  onChange={(e) =>
                    handleInputChange("weight", parseInt(e.target.value))
                  }
                  className="w-full px-3 py-2 border border-wechat-border rounded-lg focus:outline-none focus:ring-2 focus:ring-wechat-primary"
                />
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-sm text-blue-900">
                BMI: <strong>{formData.bmi.toFixed(1)}</strong>
                <span className="text-xs text-blue-700 ml-2">
                  {formData.bmi < 18.5
                    ? "偏瘦"
                    : formData.bmi < 24
                      ? "正常"
                      : formData.bmi < 28
                        ? "偏胖"
                        : "肥胖"}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Health Indicators */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
            <Activity className="w-5 h-5" />
            健康指标
          </h3>
          <div className="space-y-4">
            {/* Blood Pressure */}
            <div>
              <label className="text-sm font-medium mb-2 block">血压 (mmHg)</label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-wechat-text-secondary mb-1 block">
                    收缩压
                  </label>
                  <input
                    type="number"
                    value={formData.bloodPressure.systolic}
                    onChange={(e) =>
                      handleNestedChange(
                        "bloodPressure",
                        "systolic",
                        parseInt(e.target.value)
                      )
                    }
                    className="w-full px-3 py-2 border border-wechat-border rounded-lg focus:outline-none focus:ring-2 focus:ring-wechat-primary text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-wechat-text-secondary mb-1 block">
                    舒张压
                  </label>
                  <input
                    type="number"
                    value={formData.bloodPressure.diastolic}
                    onChange={(e) =>
                      handleNestedChange(
                        "bloodPressure",
                        "diastolic",
                        parseInt(e.target.value)
                      )
                    }
                    className="w-full px-3 py-2 border border-wechat-border rounded-lg focus:outline-none focus:ring-2 focus:ring-wechat-primary text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Blood Sugar */}
            <div>
              <label className="text-sm font-medium mb-1 block">
                空腹血糖 (mmol/L)
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.bloodSugar}
                onChange={(e) =>
                  handleInputChange("bloodSugar", parseFloat(e.target.value))
                }
                className="w-full px-3 py-2 border border-wechat-border rounded-lg focus:outline-none focus:ring-2 focus:ring-wechat-primary"
              />
            </div>

            {/* Blood Lipids */}
            <div>
              <label className="text-sm font-medium mb-2 block">血脂 (mmol/L)</label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-wechat-text-secondary mb-1 block">
                    总胆固醇
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.bloodLipids.totalCholesterol}
                    onChange={(e) =>
                      handleNestedChange(
                        "bloodLipids",
                        "totalCholesterol",
                        parseFloat(e.target.value)
                      )
                    }
                    className="w-full px-3 py-2 border border-wechat-border rounded-lg focus:outline-none focus:ring-2 focus:ring-wechat-primary text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-wechat-text-secondary mb-1 block">
                    甘油三酯
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.bloodLipids.triglycerides}
                    onChange={(e) =>
                      handleNestedChange(
                        "bloodLipids",
                        "triglycerides",
                        parseFloat(e.target.value)
                      )
                    }
                    className="w-full px-3 py-2 border border-wechat-border rounded-lg focus:outline-none focus:ring-2 focus:ring-wechat-primary text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Nodules */}
        <Card className="mb-4 p-4">
          <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            结节情况
          </h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-sm">甲状腺结节</span>
              <input
                type="checkbox"
                checked={formData.nodules.thyroid}
                onChange={(e) =>
                  handleNestedChange("nodules", "thyroid", e.target.checked)
                }
                className="w-5 h-5"
              />
            </label>
            {formData.nodules.thyroid && (
              <input
                type="text"
                placeholder="结节大小（如：0.6cm）"
                value={formData.nodules.thyroidSize || ""}
                onChange={(e) =>
                  handleNestedChange("nodules", "thyroidSize", e.target.value)
                }
                className="w-full px-3 py-2 border border-wechat-border rounded-lg focus:outline-none focus:ring-2 focus:ring-wechat-primary text-sm"
              />
            )}

            <label className="flex items-center justify-between">
              <span className="text-sm">乳腺结节</span>
              <input
                type="checkbox"
                checked={formData.nodules.breast}
                onChange={(e) =>
                  handleNestedChange("nodules", "breast", e.target.checked)
                }
                className="w-5 h-5"
              />
            </label>

            <label className="flex items-center justify-between">
              <span className="text-sm">肺部结节</span>
              <input
                type="checkbox"
                checked={formData.nodules.lung}
                onChange={(e) =>
                  handleNestedChange("nodules", "lung", e.target.checked)
                }
                className="w-5 h-5"
              />
            </label>
          </div>
        </Card>

        {/* Lifestyle */}
        <Card className="mb-6 p-4">
          <h3 className="text-base font-semibold mb-3">生活习惯</h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-sm">吸烟</span>
              <input
                type="checkbox"
                checked={formData.smoking}
                onChange={(e) => handleInputChange("smoking", e.target.checked)}
                className="w-5 h-5"
              />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm">饮酒</span>
              <input
                type="checkbox"
                checked={formData.drinking}
                onChange={(e) => handleInputChange("drinking", e.target.checked)}
                className="w-5 h-5"
              />
            </label>
          </div>
        </Card>

        {/* Submit Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-wechat-border">
          <Button
            onClick={handleSubmit}
            disabled={isProcessing}
            className="w-full h-12 text-base font-medium"
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                AI 核保中...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                开始核保预审
              </span>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
