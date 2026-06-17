import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import OrderCard from '@/components/OrderCard';
import { orderList, orderStatusList } from '@/data/orders';
import { OrderItem } from '@/types';

const OrdersPage: React.FC = () => {
  const [activeStatus, setActiveStatus] = useState('all');

  const orderCounts = useMemo(() => {
    const counts: Record<string, number> = { all: orderList.length };
    orderStatusList.forEach(s => {
      if (s.key === 'all') return;
      if (s.key === 'cancelled') {
        counts[s.key] = orderList.filter(o => o.status === 'cancelled' || o.status === 'refunded').length;
      } else {
        counts[s.key] = orderList.filter(o => o.status === s.key).length;
      }
    });
    return counts;
  }, []);

  const filteredOrders = useMemo(() => {
    if (activeStatus === 'all') return orderList;
    if (activeStatus === 'cancelled') {
      return orderList.filter(o => o.status === 'cancelled' || o.status === 'refunded');
    }
    return orderList.filter(o => o.status === activeStatus);
  }, [activeStatus]);

  const pendingCount = orderList.filter(o => o.status === 'pending').length;
  const producingCount = orderList.filter(o => o.status === 'producing').length;
  const urgentCount = orderList.filter(o => o.isUrgent && (o.status === 'pending' || o.status === 'producing')).length;
  const deliveringCount = orderList.filter(o => o.status === 'delivering').length;

  const handleNewOrder = () => {
    Taro.showToast({ title: '新建订单功能', icon: 'none' });
  };

  const handleUrgentOrder = () => {
    Taro.showToast({ title: '急单加急申请', icon: 'none' });
  };

  const handleCustomOrder = () => {
    Taro.showToast({ title: '灵屋金山定制', icon: 'none' });
  };

  const handleOrderClick = (order: OrderItem) => {
    Taro.navigateTo({ url: `/pages/order-detail/index?id=${order.id}` });
  };

  const handleUrgent = (order: OrderItem) => {
    Taro.showModal({
      title: '加急确认',
      content: `确定将订单 ${order.orderNo} 设为急单？加急费将增加30%。`,
      confirmText: '确认加急',
      confirmColor: '#E74C3C',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({ title: '已设为急单加急', icon: 'success' });
        }
      }
    });
  };

  const handleRefund = (order: OrderItem) => {
    Taro.showActionSheet({
      itemList: ['申请退款', '申请换货', '取消订单'],
      success: (res) => {
        const actions = ['申请退款', '申请换货', '取消订单'];
        Taro.showToast({ title: `${actions[res.tapIndex]}：${order.orderNo}`, icon: 'none' });
      }
    });
  };

  const getActiveStatusColor = () => {
    const status = orderStatusList.find(s => s.key === activeStatus);
    return status?.color || '#8B4513';
  };

  return (
    <ScrollView scrollY className={styles.pageContainer} refresherEnabled>
      <View className={styles.header}>
        <View className={styles.headerTop}>
          <View>
            <Text className={styles.title}>订单定制</Text>
            <Text className={styles.subtitle}>灵屋金山定制 · 急单加急 · 批发零售</Text>
          </View>
        </View>
        <View className={styles.statRow}>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{pendingCount}</Text>
            <Text className={styles.statLabel}>待制作</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{producingCount}</Text>
            <Text className={styles.statLabel}>制作中</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{urgentCount}</Text>
            <Text className={styles.statLabel}>急单</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{deliveringCount}</Text>
            <Text className={styles.statLabel}>配送中</Text>
          </View>
        </View>
      </View>

      <View className={styles.actionBar}>
        <View className={styles.actionBtn} onClick={handleNewOrder}>
          <View className={classnames(styles.actionIcon, styles.new)}>+</View>
          <Text className={styles.actionText}>新建订单</Text>
        </View>
        <View className={styles.actionBtn} onClick={handleUrgentOrder}>
          <View className={classnames(styles.actionIcon, styles.urgent)}>⚡</View>
          <Text className={styles.actionText}>急单加急</Text>
        </View>
        <View className={styles.actionBtn} onClick={handleCustomOrder}>
          <View className={classnames(styles.actionIcon, styles.custom)}>屋</View>
          <Text className={styles.actionText}>灵屋定制</Text>
        </View>
      </View>

      <ScrollView scrollX className={styles.statusTabs}>
        {orderStatusList.map((status) => (
          <View
            key={status.key}
            className={classnames(styles.tabItem, activeStatus === status.key && styles.active)}
            style={activeStatus === status.key ? { backgroundColor: status.color } : {}}
            onClick={() => setActiveStatus(status.key)}
          >
            {status.name}
            <Text className={styles.tabCount}>{orderCounts[status.key] || 0}</Text>
          </View>
        ))}
      </ScrollView>

      <View className={styles.orderSection}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>订单列表</Text>
          <Text className={styles.sectionCount}>共 {filteredOrders.length} 单</Text>
        </View>
        {filteredOrders.length > 0 ? (
          filteredOrders.map(order => (
            <OrderCard
              key={order.id}
              data={order}
              onClick={() => handleOrderClick(order)}
              onUrgent={() => handleUrgent(order)}
              onRefund={() => handleRefund(order)}
            />
          ))
        ) : (
          <View className={styles.emptyState}>
            <Text className={styles.emptyIcon}>📋</Text>
            <Text className={styles.emptyText}>暂无相关订单</Text>
            <Text className={styles.emptyDesc}>点击上方"新建订单"开始创建</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default OrdersPage;
