import React, { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react';
import { OrderItem, MaterialItem, ScheduleItem, ProductItem, DeliveryItem, LedgerItem } from '@/types';
import { orderList as initOrders } from '@/data/orders';
import { materialList as initMaterials } from '@/data/materials';
import { scheduleList as initSchedules, productList as initProducts, deliveryList as initDeliveries, ledgerList as initLedgers } from '@/data/schedules';
import { generateOrderNo } from '@/utils';

interface StoreContextValue {
  orders: OrderItem[];
  materials: MaterialItem[];
  schedules: ScheduleItem[];
  products: ProductItem[];
  deliveries: DeliveryItem[];
  ledgers: LedgerItem[];

  setOrderUrgent: (orderId: string, urgent: boolean) => void;
  setDeliveryStatus: (deliveryId: string, status: 'waiting' | 'delivering' | 'received') => void;
  addLedger: (item: Omit<LedgerItem, 'id' | 'createTime' | 'operator'>) => void;

  getOrderById: (id: string) => OrderItem | undefined;
  getMaterialById: (id: string) => MaterialItem | undefined;
  getScheduleById: (id: string) => ScheduleItem | undefined;
  getProductById: (id: string) => ProductItem | undefined;
  getDeliveryById: (id: string) => DeliveryItem | undefined;

  getLowStockMaterials: () => MaterialItem[];
  getUrgentOrdersCount: () => number;
  getOrdersByStatus: (statuses: OrderItem['status'][]) => OrderItem[];
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<OrderItem[]>(initOrders.map(o => ({ ...o, _urgentFeeApplied: false } as any)));
  const [materials, setMaterials] = useState<MaterialItem[]>([...initMaterials]);
  const [schedules, setSchedules] = useState<ScheduleItem[]>([...initSchedules]);
  const [products, setProducts] = useState<ProductItem[]>([...initProducts]);
  const [deliveries, setDeliveries] = useState<DeliveryItem[]>([...initDeliveries]);
  const [ledgers, setLedgers] = useState<LedgerItem[]>([...initLedgers]);

  const setOrderUrgent = useCallback((orderId: string, urgent: boolean) => {
    setOrders(prev => prev.map(o => {
      if (o.id !== orderId) return o;
      const applied = (o as any)._urgentFeeApplied;
      let newTotal = o.totalAmount;
      let newUnit = o.unitPrice;
      if (urgent && !applied) {
        newUnit = Math.round(o.unitPrice * 1.3);
        newTotal = newUnit * o.quantity;
      } else if (!urgent && applied) {
        newUnit = Math.round(o.unitPrice / 1.3);
        newTotal = newUnit * o.quantity;
      }
      return {
        ...o,
        isUrgent: urgent,
        unitPrice: newUnit,
        totalAmount: newTotal,
        _urgentFeeApplied: urgent
      } as any;
    }));
  }, []);

  const setDeliveryStatus = useCallback((deliveryId: string, status: 'waiting' | 'delivering' | 'received') => {
    setDeliveries(prev => prev.map(d => {
      if (d.id !== deliveryId) return d;
      const statusText = status === 'waiting' ? '待配送' : status === 'delivering' ? '配送中' : '已签收';
      const actualTime = status === 'received'
        ? new Date().toISOString().slice(0, 10) + ' ' + new Date().toTimeString().slice(0, 8)
        : d.actualTime;
      return { ...d, status, statusText, actualTime };
    }));

    if (status === 'delivering') {
      const deliv = deliveries.find(d => d.id === deliveryId);
      if (deliv) {
        setOrders(prev => prev.map(o => o.id === deliv.orderId
          ? { ...o, status: 'delivering', statusText: '配送中' }
          : o
        ));
      }
    }
    if (status === 'received') {
      const deliv = deliveries.find(d => d.id === deliveryId);
      if (deliv) {
        setOrders(prev => prev.map(o => o.id === deliv.orderId
          ? {
              ...o,
              status: 'finished',
              statusText: '已完结',
              deliveryTime: new Date().toISOString().slice(0, 10) + ' ' + new Date().toTimeString().slice(0, 8)
            }
          : o
        ));
      }
    }
  }, [deliveries]);

  const addLedger = useCallback((item: Omit<LedgerItem, 'id' | 'createTime' | 'operator'>) => {
    const now = new Date();
    const createTime = now.toISOString().slice(0, 10) + ' ' + now.toTimeString().slice(0, 8);
    const newItem: LedgerItem = {
      ...item,
      id: generateOrderNo().replace('ZZ', 'L'),
      createTime,
      operator: '店主'
    };
    setLedgers(prev => [newItem, ...prev]);
  }, []);

  const getOrderById = useCallback((id: string) => orders.find(o => o.id === id), [orders]);
  const getMaterialById = useCallback((id: string) => materials.find(m => m.id === id), [materials]);
  const getScheduleById = useCallback((id: string) => schedules.find(s => s.id === id), [schedules]);
  const getProductById = useCallback((id: string) => products.find(p => p.id === id), [products]);
  const getDeliveryById = useCallback((id: string) => deliveries.find(d => d.id === id), [deliveries]);

  const getLowStockMaterials = useCallback(() =>
    materials.filter(m => m.stock <= m.minStock * 1.5), [materials]);

  const getUrgentOrdersCount = useCallback(() =>
    orders.filter(o => o.isUrgent && ['pending', 'producing', 'delivering'].includes(o.status)).length, [orders]);

  const getOrdersByStatus = useCallback((statuses: OrderItem['status'][]) =>
    orders.filter(o => statuses.includes(o.status)), [orders]);

  const value = useMemo(() => ({
    orders, materials, schedules, products, deliveries, ledgers,
    setOrderUrgent, setDeliveryStatus, addLedger,
    getOrderById, getMaterialById, getScheduleById, getProductById, getDeliveryById,
    getLowStockMaterials, getUrgentOrdersCount, getOrdersByStatus
  }), [orders, materials, schedules, products, deliveries, ledgers,
      setOrderUrgent, setDeliveryStatus, addLedger,
      getOrderById, getMaterialById, getScheduleById, getProductById, getDeliveryById,
      getLowStockMaterials, getUrgentOrdersCount, getOrdersByStatus]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};
