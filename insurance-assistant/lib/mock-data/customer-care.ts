// Mock data for customer care content and templates

export interface CareContent {
  id: string;
  type: "health-tip" | "holiday" | "disease-prevention" | "insurance-knowledge";
  title: string;
  summary: string;
  content: string;
  image?: string;
  publishDate: string;
  views: number;
  likes: number;
}

export interface CareTemplate {
  id: string;
  category: "节日祝福" | "健康提示" | "保险知识" | "理赔提醒" | "生日祝福";
  title: string;
  content: string;
  variables?: string[]; // e.g., ["客户姓名", "保单号"]
  usageCount: number;
}

// Care content library
export const mockCareContent: CareContent[] = [
  {
    id: "care-001",
    type: "health-tip",
    title: "春季养生小贴士",
    summary: "春季气温回升,万物复苏,也是疾病高发期,做好这5点保持健康",
    content: `春季养生要点:

1. **饮食调养**
   - 多吃新鲜蔬菜水果,补充维生素
   - 少吃辛辣刺激食物,清淡为主
   - 多喝水,促进新陈代谢

2. **适度运动**
   - 每天30分钟户外活动
   - 选择慢跑、太极等舒缓运动
   - 避免剧烈运动,循序渐进

3. **规律作息**
   - 保证充足睡眠(7-8小时)
   - 早睡早起,顺应自然
   - 避免熬夜,保护肝脏

4. **情绪管理**
   - 保持心情愉悦
   - 避免过度焦虑
   - 培养兴趣爱好

5. **定期体检**
   - 春季是体检好时机
   - 关注血压、血糖、血脂
   - 早发现早治疗

🦅 Insurance Claw 提醒您:健康是最大的财富!`,
    publishDate: "2024-03-15",
    views: 256,
    likes: 43,
  },
  {
    id: "care-002",
    type: "disease-prevention",
    title: "心脑血管疾病预防指南",
    summary: "心脑血管疾病是威胁生命的头号杀手,这些预防措施你一定要知道",
    content: `心脑血管疾病预防:

**高危因素:**
- 高血压、高血糖、高血脂
- 肥胖、吸烟、酗酒
- 缺乏运动、压力过大
- 家族遗传史

**预防措施:**

1. **控制三高**
   - 定期监测血压、血糖、血脂
   - 遵医嘱服药,不可自行停药
   - 每3个月复查一次

2. **健康饮食**
   - 低盐低脂低糖饮食
   - 多吃粗粮、蔬菜、鱼类
   - 控制总热量摄入

3. **戒烟限酒**
   - 完全戒烟,避免二手烟
   - 限制饮酒,最好不喝

4. **规律运动**
   - 每周至少150分钟中等强度运动
   - 推荐快走、游泳、骑车
   - 避免剧烈运动

5. **定期体检**
   - 40岁以上每年体检
   - 重点检查心脏和血管
   - 早发现早治疗

⚠️ 如已确诊,建议配置重疾险和医疗险,转移疾病风险!`,
    publishDate: "2024-03-12",
    views: 189,
    likes: 31,
  },
  {
    id: "care-003",
    type: "holiday",
    title: "清明节安全出行提示",
    summary: "清明小长假即将到来,外出祭扫和旅游要注意这些安全事项",
    content: `清明节安全提示:

**祭扫安全:**
- 文明祭扫,防止山火
- 选择鲜花等环保方式
- 注意交通安全

**出行安全:**
- 提前规划路线,避开高峰
- 长途驾驶注意休息
- 检查车辆状况

**健康防护:**
- 注意保暖,预防感冒
- 携带常用药品
- 避免过度劳累

**保险提醒:**
✓ 出行前检查意外险是否生效
✓ 自驾游建议购买短期意外险
✓ 关注免责条款,避免理赔纠纷

祝您假期平安健康! 🦅`,
    publishDate: "2024-03-20",
    views: 312,
    likes: 58,
  },
  {
    id: "care-004",
    type: "insurance-knowledge",
    title: "为什么要尽早买保险?",
    summary: "越年轻越健康,买保险越便宜越容易。这3个理由让你明白早买的重要性",
    content: `尽早买保险的理由:

**1. 保费更便宜**
- 年龄越小,保费越低
- 30岁买比40岁买能省30%以上
- 举例:同样50万重疾险
  * 30岁男性:约5000元/年
  * 40岁男性:约7500元/年
  * 50岁男性:约12000元/年

**2. 更容易通过核保**
- 年轻时身体健康,无既往病史
- 体检指标正常,无需除外或加费
- 年纪大了可能因健康问题被拒保

**3. 保障时间更长**
- 越早买,保障时间越长
- 关键时期有保障
- 避免等待期内出险

**案例对比:**

张先生,30岁,健康
- 重疾险50万,年缴5000元
- 30年共缴15万,保终身
- ✅ 标准承保

李先生,45岁,有三高
- 重疾险50万,需加费30%
- 年缴10000元,30年共缴30万
- ⚠️ 心脑血管疾病除外

**结论:保险要趁早,健康才能保!** 🦅`,
    publishDate: "2024-03-18",
    views: 421,
    likes: 87,
  },
];

// Care message templates
export const mockCareTemplates: CareTemplate[] = [
  {
    id: "temp-001",
    category: "生日祝福",
    title: "客户生日祝福模板",
    content: `亲爱的{客户姓名}:

🎂 生日快乐!

祝您生日快乐,身体健康,工作顺利,阖家幸福!

感谢您一直以来的信任和支持。在您人生的新起点,{业务员姓名}祝您心想事成,万事如意!

健康是最好的礼物,保障是最大的关爱。如有任何保险需求,随时联系我。

再次祝您生日快乐! 🎉

{业务员姓名}
{联系方式}`,
    variables: ["客户姓名", "业务员姓名", "联系方式"],
    usageCount: 156,
  },
  {
    id: "temp-002",
    category: "节日祝福",
    title: "春节祝福模板",
    content: `{客户姓名},您好!

🧧 新春快乐!

龙年到,福气到!祝您和家人:
- 身体健康,龙马精神
- 事业有成,财源广进
- 阖家幸福,万事如意

感谢您过去一年的信任和支持,新的一年,{业务员姓名}将继续为您和家人提供专业的保险服务。

如有任何需要,随时联系我!

{业务员姓名}
{联系方式}`,
    variables: ["客户姓名", "业务员姓名", "联系方式"],
    usageCount: 892,
  },
  {
    id: "temp-003",
    category: "健康提示",
    title: "体检提醒模板",
    content: `{客户姓名},您好!

🏥 年度体检提醒

又到了一年一度的体检时节,建议您安排时间进行全面体检:

📋 **建议检查项目:**
- 血常规、尿常规、肝肾功能
- 血压、血糖、血脂
- 心电图、胸部X光
- 腹部B超、肿瘤标志物

💡 **体检小贴士:**
- 提前预约,避免排队
- 体检前一天清淡饮食
- 空腹8小时以上
- 携带既往病历

如有商业医疗险,部分体检费用可报销。如需帮助,随时联系我。

祝您身体健康! 🦅

{业务员姓名}
{联系方式}`,
    variables: ["客户姓名", "业务员姓名", "联系方式"],
    usageCount: 234,
  },
  {
    id: "temp-004",
    category: "保险知识",
    title: "保单年检提醒",
    content: `{客户姓名},您好!

📄 保单年检提醒

您的{保单名称}(保单号:{保单号})已生效{年限}年,建议进行一次保单检视:

🔍 **检视内容:**
- 保障是否充足(收入增加、家庭成员变化)
- 受益人信息是否需要更新
- 保费缴纳情况
- 理赔流程熟悉

🎯 **常见调整:**
- 保额不足:建议加保
- 险种缺失:建议补充
- 受益人过时:建议更新

我已为您准备好保单检视方案,方便时可以约个时间详细沟通。

{业务员姓名}
{联系方式}`,
    variables: ["客户姓名", "保单名称", "保单号", "年限", "业务员姓名", "联系方式"],
    usageCount: 178,
  },
  {
    id: "temp-005",
    category: "理赔提醒",
    title: "理赔协助模板",
    content: `{客户姓名},您好!

🤝 理赔协助服务

获悉您{家人称谓}{情况描述},我深表关切。

作为您的保险顾问,我将全力协助您完成理赔:

📋 **理赔材料清单:**
{材料清单}

⏰ **理赔流程:**
1. 立即向保险公司报案(已帮您报案,报案号:{报案号})
2. 准备完整理赔材料
3. 提交材料等待审核
4. 理赔款到账

💼 **我能为您做的:**
- 协助准备材料
- 跟进理赔进度
- 解答理赔疑问
- 必要时陪同办理

请放心,我会全程协助,确保您的合法权益。如有任何需要,请随时联系我。

{业务员姓名}
{联系方式}`,
    variables: ["客户姓名", "家人称谓", "情况描述", "材料清单", "报案号", "业务员姓名", "联系方式"],
    usageCount: 67,
  },
];

// Auto-send scenarios (when to send care messages automatically)
export interface AutoSendScenario {
  trigger: string;
  templateId: string;
  description: string;
  enabled: boolean;
}

export const autoSendScenarios: AutoSendScenario[] = [
  {
    trigger: "客户生日",
    templateId: "temp-001",
    description: "客户生日当天自动发送生日祝福",
    enabled: true,
  },
  {
    trigger: "节假日",
    templateId: "temp-002",
    description: "春节、中秋等节假日前3天自动发送祝福",
    enabled: true,
  },
  {
    trigger: "体检季",
    templateId: "temp-003",
    description: "每年3-5月体检季提醒客户体检",
    enabled: true,
  },
  {
    trigger: "保单周年",
    templateId: "temp-004",
    description: "保单生效周年日前1个月提醒保单年检",
    enabled: false,
  },
];
