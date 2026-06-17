import React, { useMemo } from 'react';
import { View, Text, ScrollView, Image, Button } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { useStore } from '@/store';
import { formatMoney, formatDateTime, getDaysBetween } from '@/utils';

const OrderDetailPage: React.FC = () => {
  const router = useRouter();
  const id = router.params.id || '';
  const { getOrderById, schedules } = useStore();

  const order = getOrderById(id);
  const relatedSchedules = useMemo(() =>
    schedules.filter(s => s.orderId === id), [schedules, id]);

  if (!order) {
    return (
      <ScrollView scrollY className={styles.container}>
        <View className={styles.empty}>
          <Text className={styles.emptyIcon}>📋</Text>
          <Text className={styles.emptyText}>订单不存在</Text>
          <Button className={styles.backBtn} onClick={() => Taro.navigateBack()}>返回列表</Button>
        </View>
      </ScrollView>
    );
  }

  const statusColorMap: Record<string, string> = {
    pending: '#F39C12', producing: '#2980B9', completed: '#27AE60',
    delivering: '#8E44AD', finished: '#7F8C8D', cancelled: '#C0392B', refunded: '#C0392B'
  };

  const leftDays = getDaysBetween(new Date().toISOString().slice(0,10), order.expectTime.slice(0,10));

  return (
    <ScrollView scrollY className={styles.pageContainer}>
      <View className={styles.headerCard}>
        <View className={styles.statusRow}>
          <Text className={styles.orderNo}>{order.orderNo}</Text>
          <Text
            className={styles.statusTag}
            style={{ background: `${statusColorMap[order.status]}15`, color: statusColorMap[order.status] }}
          >
            {order.statusText}
          </Text>
        </View>
        <View className={styles.timeRow}>
          <Text className={styles.timeItem}>下单：{formatDateTime(order.createTime)}</Text>
          <Text className={styles.timeItem}>交期：{formatDateTime(order.expectTime)}</Text>
        </View>
        {order.isUrgent && <Text className={styles.urgentBanner}>⚡ 急单加急 · 剩余 {Math.max(0,leftDays)} 天</Text>}
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>款式信息</Text>
        <View className={styles.styleRow}>
          <Image className={styles.styleImg} src={order.styleImage} mode='aspectFill' />
          <View className={styles.styleInfo}>
            <Text className={styles.styleName}>{order.styleName}</Text>
            <Text className={styles.styleQty}>数量：×{order.quantity}</Text>
            <View className={styles.priceRow}>
              <Text className={styles.priceLabel}>单价</Text>
              <Text className={styles.priceValue}>{formatMoney(order.unitPrice)}</Text>
            </View>
          </View>
        </View>
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>客户信息</Text>
        <View className={styles.infoGrid}>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>客户</Text>
            <Text className={styles.infoValue}>{order.customerName}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>电话</Text>
            <Text
              className={classnames(styles.infoValue, styles.link)}
              onClick={() => Taro.makePhoneCall({ phoneNumber: order.phone.replace(/\*/g,'0') }).catch(()=>{})}
            >{order.phone}</Text>
          </View>
          <View className={classnames(styles.infoItem, styles.full)}>
            <Text className={styles.infoLabel}>地址</Text>
            <Text className={styles.infoValue}>{order.address}</Text>
          </View>
        </View>
      </View>

      {relatedSchedules.length > 0 && (
        <View className={styles.card}>
          <Text className={styles.cardTitle}>制作进度（{relatedSchedules.length} 道工序）</Text>
          {relatedSchedules.map(s => (
            <View key={s.id} className={styles.scheduleRow}>
              <View
                className={styles.schedDot}
                style={{ background: s.status === 'completed' ? '#27AE60' : s.status === 'processing' ? '#2980B9' : '#BDC3C7' }}
              />
              <View className={styles.schedInfo}>
                <View className={styles.schedTop}>
                  <Text className={styles.schedName}>{s.processName}</Text>
                  <Text className={styles.schedStatus}>{s.statusText}</Text>
                </View>
                <Text className={styles.schedMeta}>
                  负责人：{s.assignee} · 进度 {s.progress}%
                </Text>
                <View className={styles.progressBar}>
                  <View
                    className={styles.progressInner}
                    style={{
                      width: `${s.progress}%`,
                      background: s.status === 'completed' ? '#27AE60' : '#2980B9'
                    }}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>
      )}

      {(order.customizeContent || order.remark) && (
        <View className={styles.card}>
          <Text className={styles.cardTitle}>定制要求 & 备注</Text>
          {order.customizeContent && (
            <View className={styles.remarkBlock}>
              <Text className={styles.remarkLabel}>定制内容</Text>
              <Text className={styles.remarkText}>{order.customizeContent}</Text>
            </View>
          )}
          {order.remark && (
            <View className={styles.remarkBlock}>
              <Text className={styles.remarkLabel}>备注</Text>
              <Text className={styles.remarkText}>{order.remark}</Text>
            </View>
          )}
        </View>
      )}

      <View className={styles.card}>
        <Text className={styles.cardTitle}>费用明细</Text>
        <View className={styles.feeRow}>
          <Text className={styles.feeLabel}>订单金额</Text>
          <Text className={styles.feeValue}>{formatMoney(order.totalAmount)}</Text>
        </View>
        <View className={styles.feeRow}>
          <Text className={styles.feeLabel}>类型</Text>
          <Text className={styles.feeValue}>{order.isWholesale ? '批发' : '零售'}</Text>
        </View>
        <View className={styles.feeRow}>
          <Text className={styles.feeLabel}>已收定金</Text>
          <Text className={classnames(styles.feeValue, styles.deposit)}>{formatMoney(order.deposit)}</Text>
        </View>
        <View className={classnames(styles.feeRow, styles.total)}>
          <Text className={styles.feeLabel}>尾款应收</Text>
          <Text className={styles.feeTotal}>
            {formatMoney(Math.max(0, order.totalAmount - order.deposit))}
          </Text>
        </View>
        {order.deliveryTime && (
          <View className={styles.feeRow}>
            <Text className={styles.feeLabel}>交付时间</Text>
            <Text className={styles.feeValue}>{formatDateTime(order.deliveryTime)}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default OrderDetailPage;
