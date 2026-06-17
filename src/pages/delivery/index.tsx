import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { deliveryList, ledgerList } from '@/data/schedules';
import { DeliveryItem, LedgerItem } from '@/types';
import { formatMoney, formatDateTime } from '@/utils';

const DeliveryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'delivery' | 'ledger'>('delivery');
  const [ledgerFilter, setLedgerFilter] = useState<'all' | 'income' | 'expense'>('all');

  const totalIncome = useMemo(() =>
    ledgerList.filter(l => l.type === 'income').reduce((sum, l) => sum + l.amount, 0), []);
  const totalExpense = useMemo(() =>
    ledgerList.filter(l => l.type === 'expense').reduce((sum, l) => sum + l.amount, 0), []);
  const profit = totalIncome - totalExpense;

  const pendingDelivery = deliveryList.filter(d => d.status === 'waiting').length;
  const deliveringCount = deliveryList.filter(d => d.status === 'delivering').length;

  const filteredLedger = useMemo(() => {
    if (ledgerFilter === 'all') return ledgerList;
    return ledgerList.filter(l => l.type === ledgerFilter);
  }, [ledgerFilter]);

  const handleDeliveryClick = (d: DeliveryItem) => {
    Taro.navigateTo({ url: `/pages/delivery-detail/index?id=${d.id}` });
  };

  const handleDispatch = (d: DeliveryItem) => {
    Taro.showToast({ title: `订单${d.orderNo}已安排配送`, icon: 'success' });
  };

  const handleSign = (d: DeliveryItem) => {
    Taro.showModal({
      title: '签收确认',
      content: `确认客户${d.customerName}已签收？`,
      confirmText: '确认签收',
      confirmColor: '#27AE60',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({ title: '已签收', icon: 'success' });
        }
      }
    });
  };

  const handleAddLedger = (type: 'income' | 'expense') => {
    Taro.showToast({ title: type === 'income' ? '登记收入' : '登记支出', icon: 'none' });
  };

  return (
    <ScrollView scrollY className={styles.pageContainer} refresherEnabled>
      <View className={styles.header}>
        <Text className={styles.title}>配送销售</Text>
        <Text className={styles.subtitle}>殡仪配送登记 · 销售台账 · 收支结算</Text>
        <View className={styles.summaryRow}>
          <View className={styles.summaryCard}>
            <Text className={styles.summaryLabel}>本月收入</Text>
            <Text className={styles.summaryValue}>{formatMoney(totalIncome)}</Text>
            <Text className={styles.summarySub}>共 {ledgerList.filter(l => l.type === 'income').length} 笔</Text>
          </View>
          <View className={styles.summaryCard}>
            <Text className={styles.summaryLabel}>本月支出</Text>
            <Text className={styles.summaryValue}>{formatMoney(totalExpense)}</Text>
            <Text className={styles.summarySub}>共 {ledgerList.filter(l => l.type === 'expense').length} 笔</Text>
          </View>
          <View className={styles.summaryCard}>
            <Text className={styles.summaryLabel}>本月利润</Text>
            <Text className={styles.summaryValue} style={{ color: profit >= 0 ? '#2ECC71' : '#FF6B6B' }}>
              {profit >= 0 ? '+' : ''}{formatMoney(profit)}
            </Text>
            <Text className={styles.summarySub}>收支结算</Text>
          </View>
          <View className={styles.summaryCard}>
            <Text className={styles.summaryLabel}>配送待办</Text>
            <Text className={styles.summaryValue}>{pendingDelivery + deliveringCount}</Text>
            <Text className={styles.summarySub}>待配送{pendingDelivery} · 配送中{deliveringCount}</Text>
          </View>
        </View>
      </View>

      <View className={styles.tabsBar}>
        <View
          className={classnames(styles.tabItem, activeTab === 'delivery' && styles.active)}
          onClick={() => setActiveTab('delivery')}
        >
          配送登记
        </View>
        <View
          className={classnames(styles.tabItem, activeTab === 'ledger' && styles.active)}
          onClick={() => setActiveTab('ledger')}
        >
          销售台账
        </View>
      </View>

      {activeTab === 'delivery' && (
        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>配送记录</Text>
            <Text className={styles.sectionAction}>共 {deliveryList.length} 单</Text>
          </View>

          {deliveryList.map(d => (
            <View
              key={d.id}
              className={styles.deliveryCard}
              onClick={() => handleDeliveryClick(d)}
            >
              <View className={styles.deliveryHeader}>
                <View>
                  <Text className={styles.deliveryNo}>订单：{d.orderNo}</Text>
                  <Text className={styles.deliveryType}>{d.deliveryTypeText} · 配送费{formatMoney(d.deliveryFee)}</Text>
                </View>
                <Text className={classnames(styles.deliveryStatus, styles[d.status])}>{d.statusText}</Text>
              </View>

              <View className={styles.customerInfo}>
                <View className={styles.customerAvatar}>{d.customerName.slice(0, 1)}</View>
                <View className={styles.customerDetail}>
                  <Text className={styles.customerName}>{d.customerName}</Text>
                  <Text className={styles.customerPhone}>{d.phone}</Text>
                </View>
              </View>

              <View className={styles.customerAddress}>
                <Text className={styles.addressIcon}>📍</Text>
                <Text className={styles.addressText}>{d.address}</Text>
              </View>

              <View className={styles.deliveryMeta}>
                <View className={styles.metaItem}>
                  <Text className={styles.metaLabel}>预计送达</Text>
                  <Text className={styles.metaValue}>{formatDateTime(d.expectTime)}</Text>
                </View>
                {d.deliverer && (
                  <View className={styles.metaItem}>
                    <Text className={styles.metaLabel}>配送员</Text>
                    <Text className={styles.metaValue}>{d.deliverer}</Text>
                  </View>
                )}
                {d.actualTime && (
                  <View className={styles.metaItem}>
                    <Text className={styles.metaLabel}>实际送达</Text>
                    <Text className={styles.metaValue}>{formatDateTime(d.actualTime)}</Text>
                  </View>
                )}
              </View>

              {(d.status === 'waiting' || d.status === 'delivering') && (
                <View className={styles.deliveryActions} onClick={(e) => e.stopPropagation()}>
                  <Button
                    className={classnames(styles.btn, styles.outline)}
                    onClick={() => Taro.makePhoneCall({ phoneNumber: d.phone.replace(/\*/g, '0') }).catch(() => {})}
                  >
                    联系客户
                  </Button>
                  {d.status === 'waiting' && (
                    <Button
                      className={classnames(styles.btn, styles.primary)}
                      onClick={() => handleDispatch(d)}
                    >
                      安排配送
                    </Button>
                  )}
                  {d.status === 'delivering' && (
                    <Button
                      className={classnames(styles.btn, styles.success)}
                      onClick={() => handleSign(d)}
                    >
                      确认签收
                    </Button>
                  )}
                </View>
              )}
            </View>
          ))}
        </View>
      )}

      {activeTab === 'ledger' && (
        <View className={styles.section}>
          <View className={styles.ledgerTabs}>
            <View
              className={classnames(styles.ledgerTab, ledgerFilter === 'all' && styles.active, styles.all)}
              onClick={() => setLedgerFilter('all')}
            >
              全部
            </View>
            <View
              className={classnames(styles.ledgerTab, ledgerFilter === 'income' && styles.active, styles.income)}
              onClick={() => setLedgerFilter('income')}
            >
              收入
            </View>
            <View
              className={classnames(styles.ledgerTab, ledgerFilter === 'expense' && styles.active, styles.expense)}
              onClick={() => setLedgerFilter('expense')}
            >
              支出
            </View>
          </View>

          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>台账明细</Text>
            <View style={{ display: 'flex', gap: 12 }}>
              <Text
                className={styles.sectionAction}
                onClick={() => handleAddLedger('income')}
              >
                + 收入
              </Text>
              <Text
                className={styles.sectionAction}
                style={{ color: '#C0392B' }}
                onClick={() => handleAddLedger('expense')}
              >
                + 支出
              </Text>
            </View>
          </View>

          {filteredLedger.length > 0 ? (
            filteredLedger.map(l => (
              <View key={l.id} className={styles.ledgerCard}>
                <View className={styles.ledgerRow}>
                  <View className={styles.ledgerLeft}>
                    <Text className={classnames(styles.ledgerType, styles[l.type])}>
                      {l.typeText}
                    </Text>
                    <Text className={styles.ledgerCat}>{l.category}</Text>
                    <Text className={styles.ledgerDesc}>{l.description}</Text>
                    {l.relatedOrderNo && (
                      <Text className={styles.ledgerOrder}>关联订单：{l.relatedOrderNo}</Text>
                    )}
                  </View>
                  <Text className={classnames(styles.ledgerAmount, styles[l.type])}>
                    {l.type === 'income' ? '+' : '-'}{formatMoney(l.amount)}
                  </Text>
                </View>
                <View className={styles.ledgerFooter}>
                  <Text className={styles.ledgerTime}>{formatDateTime(l.createTime)}</Text>
                  <Text className={styles.ledgerOperator}>操作：{l.operator}</Text>
                </View>
              </View>
            ))
          ) : (
            <View className={styles.emptyState}>
              <Text className={styles.emptyIcon}>📊</Text>
              <Text className={styles.emptyText}>暂无台账记录</Text>
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
};

export default DeliveryPage;
