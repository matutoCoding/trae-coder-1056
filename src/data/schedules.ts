import { ScheduleItem, ProductItem, DeliveryItem, LedgerItem } from '@/types';

export const scheduleList: ScheduleItem[] = [
  {
    id: '1',
    orderId: '1',
    orderNo: 'ZZ20260618001',
    styleName: '三层豪华灵屋',
    process: 'framing',
    processName: '扎骨架',
    assignee: '陈师傅',
    startTime: '2026-06-18 08:00:00',
    expectEndTime: '2026-06-18 18:00:00',
    status: 'processing',
    statusText: '进行中',
    progress: 65
  },
  {
    id: '2',
    orderId: '1',
    orderNo: 'ZZ20260618001',
    styleName: '三层豪华灵屋',
    process: 'pasting',
    processName: '糊裱',
    assignee: '王师傅',
    startTime: '2026-06-19 08:00:00',
    expectEndTime: '2026-06-19 18:00:00',
    status: 'waiting',
    statusText: '待开始',
    progress: 0
  },
  {
    id: '3',
    orderId: '1',
    orderNo: 'ZZ20260618001',
    styleName: '三层豪华灵屋',
    process: 'painting',
    processName: '彩绘',
    assignee: '李师傅',
    startTime: '2026-06-20 08:00:00',
    expectEndTime: '2026-06-20 12:00:00',
    status: 'waiting',
    statusText: '待开始',
    progress: 0
  },
  {
    id: '4',
    orderId: '2',
    orderNo: 'ZZ20260617003',
    styleName: '高级纸扎轿车×2',
    process: 'framing',
    processName: '扎骨架',
    assignee: '张师傅',
    startTime: '2026-06-18 08:00:00',
    expectEndTime: '2026-06-18 17:00:00',
    status: 'completed',
    statusText: '已完成',
    progress: 100,
    endTime: '2026-06-18 16:30:00'
  },
  {
    id: '5',
    orderId: '2',
    orderNo: 'ZZ20260617003',
    styleName: '高级纸扎轿车×2',
    process: 'pasting',
    processName: '糊裱',
    assignee: '王师傅',
    startTime: '2026-06-19 08:00:00',
    expectEndTime: '2026-06-19 18:00:00',
    status: 'processing',
    statusText: '进行中',
    progress: 30
  },
  {
    id: '6',
    orderId: '3',
    orderNo: 'ZZ20260616005',
    styleName: '大元宝百个套装×20',
    process: 'framing',
    processName: '折叠',
    assignee: '学徒组',
    startTime: '2026-06-16 13:00:00',
    expectEndTime: '2026-06-17 18:00:00',
    status: 'completed',
    statusText: '已完成',
    progress: 100,
    endTime: '2026-06-17 15:00:00'
  },
  {
    id: '7',
    orderId: '3',
    orderNo: 'ZZ20260616005',
    styleName: '大元宝百个套装×20',
    process: 'checking',
    processName: '质检',
    assignee: '陈师傅',
    startTime: '2026-06-18 09:00:00',
    expectEndTime: '2026-06-18 11:00:00',
    status: 'completed',
    statusText: '已完成',
    progress: 100,
    endTime: '2026-06-18 10:30:00'
  },
  {
    id: '8',
    orderId: '4',
    orderNo: 'ZZ20260615002',
    styleName: '豪华别墅套装',
    process: 'decorating',
    processName: '装饰',
    assignee: '李师傅',
    startTime: '2026-06-18 08:00:00',
    expectEndTime: '2026-06-18 18:00:00',
    status: 'processing',
    statusText: '进行中',
    progress: 80
  }
];

export const processList = [
  { key: 'framing', name: '扎骨架/扎制', color: '#2980B9' },
  { key: 'pasting', name: '糊裱', color: '#8E44AD' },
  { key: 'painting', name: '彩绘', color: '#E67E22' },
  { key: 'decorating', name: '装饰', color: '#16A085' },
  { key: 'checking', name: '质检', color: '#27AE60' }
];

export const productList: ProductItem[] = [
  {
    id: '1',
    orderId: '5',
    orderNo: 'ZZ20260614004',
    styleName: '金山银山套装×3',
    images: [
      'https://picsum.photos/id/1044/600/600',
      'https://picsum.photos/id/1036/600/600'
    ],
    size: '60cm × 40cm × 80cm（单座）',
    materials: ['竹篾骨架', '金箔纸', '银箔纸'],
    craftsman: '陈师傅',
    finishTime: '2026-06-16 10:00:00',
    qualityLevel: 'excellent',
    qualityText: '优秀'
  },
  {
    id: '2',
    orderId: '6',
    orderNo: 'ZZ20260613006',
    styleName: '家电套装组合×10',
    images: [
      'https://picsum.photos/id/96/600/600',
      'https://picsum.photos/id/119/600/600',
      'https://picsum.photos/id/201/600/600'
    ],
    size: '多规格',
    materials: ['竹篾骨架', '高光纸', '印刷面板'],
    craftsman: '王师傅组',
    finishTime: '2026-06-18 14:00:00',
    qualityLevel: 'good',
    qualityText: '良好'
  },
  {
    id: '3',
    orderId: '3',
    orderNo: 'ZZ20260616005',
    styleName: '大元宝百个套装×20',
    images: [
      'https://picsum.photos/id/225/600/600'
    ],
    size: '单个 15cm × 10cm',
    materials: ['金箔纸', '银箔纸'],
    craftsman: '学徒组',
    finishTime: '2026-06-18 10:30:00',
    qualityLevel: 'qualified',
    qualityText: '合格'
  }
];

export const deliveryList: DeliveryItem[] = [
  {
    id: '1',
    orderId: '4',
    orderNo: 'ZZ20260615002',
    customerName: '陈先生',
    phone: '137****4321',
    address: '归园公墓D区8号墓位',
    deliveryType: 'deliver',
    deliveryTypeText: '店内配送',
    deliveryFee: 150,
    deliverer: '张师傅',
    expectTime: '2026-06-19 08:00:00',
    status: 'delivering',
    statusText: '配送中'
  },
  {
    id: '2',
    orderId: '5',
    orderNo: 'ZZ20260614004',
    customerName: '刘女士',
    phone: '135****6543',
    address: '天堂公墓A区15号',
    deliveryType: 'self',
    deliveryTypeText: '客户自提',
    deliveryFee: 0,
    expectTime: '2026-06-16 10:00:00',
    actualTime: '2026-06-16 09:45:00',
    status: 'received',
    statusText: '已签收'
  },
  {
    id: '3',
    orderId: '6',
    orderNo: 'ZZ20260613006',
    customerName: '赵经理',
    phone: '133****8888',
    address: '富贵寿衣店（福寿路128号）',
    deliveryType: 'express',
    deliveryTypeText: '物流发货',
    deliveryFee: 200,
    expectTime: '2026-06-18 15:00:00',
    actualTime: '2026-06-18 14:30:00',
    status: 'received',
    statusText: '已签收'
  },
  {
    id: '4',
    orderId: '3',
    orderNo: 'ZZ20260616005',
    customerName: '王老板',
    phone: '136****9876',
    address: '福寿用品批发商行（老街56号）',
    deliveryType: 'deliver',
    deliveryTypeText: '店内配送',
    deliveryFee: 80,
    deliverer: '李师傅',
    expectTime: '2026-06-18 17:00:00',
    status: 'waiting',
    statusText: '待配送'
  }
];

export const ledgerList: LedgerItem[] = [
  {
    id: '1',
    type: 'income',
    typeText: '收入',
    category: '订单收款',
    amount: 2040,
    relatedOrderNo: 'ZZ20260614004',
    description: '刘女士金山银山套装尾款',
    createTime: '2026-06-16 09:45:00',
    operator: '店主'
  },
  {
    id: '2',
    type: 'income',
    typeText: '收入',
    category: '订单收款',
    amount: 7000,
    relatedOrderNo: 'ZZ20260613006',
    description: '赵经理家电套装批发款',
    createTime: '2026-06-18 14:30:00',
    operator: '店主'
  },
  {
    id: '3',
    type: 'income',
    typeText: '收入',
    category: '定金',
    amount: 1000,
    relatedOrderNo: 'ZZ20260618001',
    description: '张女士三层豪华灵屋定金',
    createTime: '2026-06-18 09:30:00',
    operator: '店主'
  },
  {
    id: '4',
    type: 'expense',
    typeText: '支出',
    category: '材料采购',
    amount: 1350,
    description: '采购竹篾15捆+LED灯串20串',
    createTime: '2026-06-12 11:00:00',
    operator: '店主'
  },
  {
    id: '5',
    type: 'expense',
    typeText: '支出',
    category: '工资发放',
    amount: 15000,
    description: '5月份员工工资',
    createTime: '2026-06-05 15:00:00',
    operator: '店主'
  },
  {
    id: '6',
    type: 'expense',
    typeText: '支出',
    category: '退款',
    amount: 388,
    relatedOrderNo: 'ZZ20260618008',
    description: '孙先生订单全额退款',
    createTime: '2026-06-18 11:30:00',
    operator: '店主'
  },
  {
    id: '7',
    type: 'income',
    typeText: '收入',
    category: '配送费',
    amount: 230,
    description: '本月配送费收入（3单）',
    createTime: '2026-06-18 18:00:00',
    operator: '店主'
  },
  {
    id: '8',
    type: 'expense',
    typeText: '支出',
    category: '房租水电',
    amount: 3500,
    description: '6月份房租+水电费',
    createTime: '2026-06-01 10:00:00',
    operator: '店主'
  }
];
