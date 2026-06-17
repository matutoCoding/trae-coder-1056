export interface StyleItem {
  id: string;
  name: string;
  category: 'traditional' | 'modern' | 'custom';
  categoryName: string;
  price: number;
  image: string;
  tags: string[];
  description: string;
  craftDays: number;
  materials: string[];
  size: string;
  isHot?: boolean;
  isNew?: boolean;
}

export interface OrderItem {
  id: string;
  orderNo: string;
  customerName: string;
  phone: string;
  address: string;
  styleId: string;
  styleName: string;
  styleImage: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  deposit: number;
  status: 'pending' | 'producing' | 'completed' | 'delivering' | 'finished' | 'cancelled' | 'refunded';
  statusText: string;
  isUrgent: boolean;
  isWholesale: boolean;
  customizeContent?: string;
  remark?: string;
  createTime: string;
  expectTime: string;
  deliveryTime?: string;
}

export interface MaterialItem {
  id: string;
  name: string;
  category: 'bamboo' | 'paper' | 'glue' | 'wire' | 'decoration' | 'other';
  categoryName: string;
  unit: string;
  stock: number;
  minStock: number;
  unitPrice: number;
  supplier: string;
  lastPurchaseTime: string;
  description?: string;
}

export interface ScheduleItem {
  id: string;
  orderId: string;
  orderNo: string;
  styleName: string;
  process: 'framing' | 'pasting' | 'painting' | 'decorating' | 'checking';
  processName: string;
  assignee: string;
  startTime: string;
  expectEndTime: string;
  endTime?: string;
  status: 'waiting' | 'processing' | 'completed';
  statusText: string;
  progress: number;
}

export interface ProductItem {
  id: string;
  orderId: string;
  orderNo: string;
  styleName: string;
  images: string[];
  size: string;
  materials: string[];
  craftsman: string;
  finishTime: string;
  qualityLevel: 'excellent' | 'good' | 'qualified';
  qualityText: string;
  remark?: string;
}

export interface DeliveryItem {
  id: string;
  orderId: string;
  orderNo: string;
  customerName: string;
  phone: string;
  address: string;
  deliveryType: 'self' | 'express' | 'deliver';
  deliveryTypeText: string;
  deliveryFee: number;
  deliverer?: string;
  expectTime: string;
  actualTime?: string;
  status: 'waiting' | 'delivering' | 'received' | 'returned';
  statusText: string;
  signImage?: string;
}

export interface LedgerItem {
  id: string;
  type: 'income' | 'expense';
  typeText: string;
  category: string;
  amount: number;
  relatedOrderNo?: string;
  description: string;
  createTime: string;
  operator: string;
}

export interface StatCardData {
  title: string;
  value: string | number;
  subTitle?: string;
  trend?: 'up' | 'down';
  trendValue?: string;
  color?: string;
}
