import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, Button, Input } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { DeliveryItem, LedgerItem } from '@/types';
import { formatMoney, formatDateTime } from '@/utils';
import { useStore } from '@/store';

const DeliveryPage: React.FC = () => {
  const { deliveries, ledgers, setDeliveryStatus, addLedger } = useStore();
  const [activeTab, setActiveTab] = useState<'delivery' | 'ledger'>('delivery');
  const [ledgerFilter, setLedgerFilter] = useState<'all' | 'income' | 'expense'>('all');
  const [showLedgerModal, setShowLedgerModal] = useState<null | 'income' | 'expense'>(null);
  const [ledgerForm, setLedgerForm] = useState({ category: '', amount: '', description: '', relatedOrderNo: '' });

  const totalIncome = useMemo(() =>
    ledgers.filter(l => l.type === 'income').reduce((sum, l) => sum + l.amount, 0), [ledgers]);
  const totalExpense = useMemo(() =>
    ledgers.filter(l => l.type === 'expense').reduce((sum, l) => sum + l.amount, 0), [ledgers]);
  const profit = totalIncome - totalExpense;

  const pendingDelivery = deliveries.filter(d => d.status === 'waiting').length;
  const deliveringCount = deliveries.filter(d => d.status === 'delivering').length;
  const incomeCount = ledgers.filter(l => l.type === 'income').length;
  const expenseCount = ledgers.filter(l => l.type === 'expense').length;

  const filteredLedger = useMemo(() => {
    if (ledgerFilter === 'all') return ledgers;
    return ledgers.filter(l => l.type === ledgerFilter);
  }, [ledgerFilter, ledgers]);

  const handleDeliveryClick = (d: DeliveryItem) => {
    Taro.navigateTo({ url: `/pages/delivery-detail/index?id=${d.id}` });
  };

  const handleDispatch = (d: DeliveryItem) => {
    Taro.showModal({
      title: '安排配送',
      content: `确认安排订单 ${d.orderNo} 配送？\n配送员：${d.deliverer || '待指定'}\n预计送达：${d.expectTime}`,
      confirmText: '确认安排',
      confirmColor: '#2980B9',
      success: (res) => {
        if (res.confirm) {
          setDeliveryStatus(d.id, 'delivering');
          Taro.showToast({ title: '已安排配送', icon: 'success' });
        }
      }
    });
  };

  const handleSign = (d: DeliveryItem) => {
    Taro.showModal({
      title: '签收确认',
      content: `确认客户${d.customerName}已签收？\n确认后将自动记录送达时间。`,
      confirmText: '确认签收',
      confirmColor: '#27AE60',
      success: (res) => {
        if (res.confirm) {
          setDeliveryStatus(d.id, 'received');
          Taro.showToast({ title: '已签收', icon: 'success' });
        }
      }
    });
  };

  const openLedgerModal = (type: 'income' | 'expense') => {
    setLedgerForm({
      category: type === 'income' ? '订单收款' : '材料采购',
      amount: '',
      description: '',
      relatedOrderNo: ''
    });
    setShowLedgerModal(type);
  };

  const handleAddLedgerSubmit = () => {
    const amount = parseFloat(ledgerForm.amount);
    if (!amount || amount <= 0) {
      Taro.showToast({ title: '请输入有效金额', icon: 'none' });
      return;
    }
    if (!ledgerForm.category) {
      Taro.showToast({ title: '请选择分类', icon: 'none' });
      return;
    }
    addLedger({
      type: showLedgerModal as 'income' | 'expense',
      typeText: showLedgerModal === 'income' ? '收入' : '支出',
      category: ledgerForm.category,
      amount,
      description: ledgerForm.description || (showLedgerModal === 'income' ? '收入登记' : '支出登记'),
      relatedOrderNo: ledgerForm.relatedOrderNo || undefined
    });
    Taro.showToast({ title: '登记成功', icon: 'success' });
    setShowLedgerModal(null);
  };

  const incomeCategories = ['订单收款', '定金', '配送费', '批发收入', '其他收入'];
  const expenseCategories = ['材料采购', '工资发放', '房租水电', '退款', '物流费', '其他支出'];

  return (
    <ScrollView scrollY className={styles.pageContainer} refresherEnabled>
      <View className={styles.header}>
        <Text className={styles.title}>配送销售</Text>
        <Text className={styles.subtitle}>殡仪配送登记 · 销售台账 · 收支结算</Text>
        <View className={styles.summaryRow}>
          <View className={styles.summaryCard}>
            <Text className={styles.summaryLabel}>本月收入</Text>
            <Text className={styles.summaryValue}>{formatMoney(totalIncome)}</Text>
            <Text className={styles.summarySub}>共 {incomeCount} 笔</Text>
          </View>
          <View className={styles.summaryCard}>
            <Text className={styles.summaryLabel}>本月支出</Text>
            <Text className={styles.summaryValue}>{formatMoney(totalExpense)}</Text>
            <Text className={styles.summarySub}>共 {expenseCount} 笔</Text>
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
            <Text className={styles.sectionAction}>共 {deliveries.length} 单</Text>
          </View>

          {deliveries.map(d => (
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
                onClick={() => openLedgerModal('income')}
              >
                + 收入
              </Text>
              <Text
                className={styles.sectionAction}
                style={{ color: '#C0392B' }}
                onClick={() => openLedgerModal('expense')}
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

      {showLedgerModal && (
        <View className={styles.modalMask} onClick={() => setShowLedgerModal(null)}>
          <View className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <Text className={styles.modalTitle}>
              登记{showLedgerModal === 'income' ? '收入' : '支出'}
            </Text>

            <View className={styles.formGroup}>
              <Text className={styles.formLabel}>分类</Text>
              <View className={styles.categoryChips}>
                {(showLedgerModal === 'income' ? incomeCategories : expenseCategories).map(c => (
                  <Text
                    key={c}
                    className={classnames(styles.chip, ledgerForm.category === c && styles.active)}
                    onClick={() => setLedgerForm({ ...ledgerForm, category: c })}
                  >
                    {c}
                  </Text>
                ))}
              </View>
            </View>

            <View className={styles.formGroup}>
              <Text className={styles.formLabel}>金额（元）</Text>
              <Input
                className={styles.formInput}
                type='digit'
                placeholder='请输入金额'
                value={ledgerForm.amount}
                onInput={(e) => setLedgerForm({ ...ledgerForm, amount: e.detail.value })}
              />
            </View>

            <View className={styles.formGroup}>
              <Text className={styles.formLabel}>关联订单号（可选）</Text>
              <Input
                className={styles.formInput}
                placeholder='如 ZZ20260618001'
                value={ledgerForm.relatedOrderNo}
                onInput={(e) => setLedgerForm({ ...ledgerForm, relatedOrderNo: e.detail.value })}
              />
            </View>

            <View className={styles.formGroup}>
              <Text className={styles.formLabel}>备注说明</Text>
              <Input
                className={styles.formInput}
                placeholder='请输入说明'
                value={ledgerForm.description}
                onInput={(e) => setLedgerForm({ ...ledgerForm, description: e.detail.value })}
              />
            </View>

            <View className={styles.modalActions}>
              <Button
                className={classnames(styles.modalBtn, styles.cancel)}
                onClick={() => setShowLedgerModal(null)}
              >
                取消
              </Button>
              <Button
                className={classnames(styles.modalBtn, showLedgerModal === 'income' ? styles.confirm : styles.confirmExpense)}
                onClick={handleAddLedgerSubmit}
              >
                确认登记
              </Button>
            </View>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default DeliveryPage;
