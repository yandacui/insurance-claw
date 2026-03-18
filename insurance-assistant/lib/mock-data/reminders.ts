// Dynamic reminder dates for demo
const getToday = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

const getTomorrow = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
};

const getDateOffset = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
};

export interface Reminder {
  id: string;
  customerId: string;
  customerName: string;
  type: "follow-up" | "renewal" | "birthday" | "checkup" | "referral";
  title: string;
  description: string;
  date: string;
  completed: boolean;
}

export const mockReminders: Reminder[] = [
  {
    id: "rem-001",
    customerId: "customer-001",
    customerName: "张先生",
    type: "follow-up",
    title: "跟进加保事宜",
    description: "客户对医疗险和寿险有兴趣，约定本周面谈",
    date: getToday(),
    completed: false,
  },
  {
    id: "rem-002",
    customerId: "customer-004",
    customerName: "赵先生",
    type: "renewal",
    title: "医疗险到期提醒",
    description: "众安百万医疗险将于下月到期，需提前30天续保",
    date: getToday(),
    completed: false,
  },
  {
    id: "rem-003",
    customerId: "customer-006",
    customerName: "刘先生",
    type: "birthday",
    title: "客户生日祝福",
    description: "客户55岁生日，发送生日祝福和健康关怀",
    date: getTomorrow(),
    completed: false,
  },
  {
    id: "rem-004",
    customerId: "customer-002",
    customerName: "李女士",
    type: "checkup",
    title: "年度体检提醒",
    description: "建议客户进行年度体检，关注甲状腺结节变化",
    date: getDateOffset(2),
    completed: false,
  },
  {
    id: "rem-005",
    customerId: "customer-005",
    customerName: "陈先生",
    type: "referral",
    title: "转介绍跟进",
    description: "客户推荐的朋友已咨询，需要及时跟进",
    date: getDateOffset(3),
    completed: false,
  },
  {
    id: "rem-006",
    customerId: "customer-008",
    customerName: "杨女士",
    type: "follow-up",
    title: "保单年检提醒",
    description: "保单已生效3年，建议进行保单检视",
    date: getDateOffset(5),
    completed: false,
  },
  {
    id: "rem-007",
    customerId: "customer-003",
    customerName: "王先生",
    type: "checkup",
    title: "健康复查提醒",
    description: "上次体检指标正常，建议6个月后复查",
    date: getDateOffset(7),
    completed: false,
  },
  {
    id: "rem-008",
    customerId: "customer-007",
    customerName: "周先生",
    type: "birthday",
    title: "客户生日祝福",
    description: "客户40岁生日，已发送祝福",
    date: getDateOffset(-2),
    completed: true,
  },
  {
    id: "rem-009",
    customerId: "customer-009",
    customerName: "吴女士",
    type: "follow-up",
    title: "投保跟进",
    description: "客户已提交投保材料，核保通过",
    date: getDateOffset(-5),
    completed: true,
  },
  {
    id: "rem-010",
    customerId: "customer-010",
    customerName: "马先生",
    type: "renewal",
    title: "重疾险续保完成",
    description: "平安福重疾险已成功续保",
    date: getDateOffset(-3),
    completed: true,
  },
];
