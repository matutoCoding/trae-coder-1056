import React from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { useStore } from '@/store';
import { formatMoney, formatDateTime } from '@/utils';

const DeliveryDetailPage: React.FC = () => {
  const router = useRouter();
  const id = router.params.id || '';
  const { getDeliveryById, getOrderById, setDeliveryStatus } = useStore();

  const delivery = getDeliveryById(id);
  const order = delivery ? getOrderById(delivery.orderId) : undefined;

  const statusColorMap: Record<string, string> = {
    waiting: '#F39C12', delivering: '#8E44AD', received: '#27AE60', returned: '#C0392B'
  };

  if (!delivery) {
    return (
      <ScrollView scrollY className={styles.container}>
        <View className={styles.empty}>
          <Text className={styles.emptyIcon}>🚚</Text>
          <Text className={styles.emptyText}>配送记录不存在</Text>
          <Button className={styles.backBtn} onClick={() => Taro.navigateBack()}>返回</Button>
        </View>
      </ScrollView>
    );
  }

  const handleDispatch = () => {
    Taro.showModal({
      title: '安排配送',
      content: `确认安排订单 ${delivery.orderNo} 配送？`,
      confirmText: '确认安排',
      confirmColor: '#8E44AD',
      success: (res) => {
        if (res.confirm) {
          setDeliveryStatus(delivery.id, 'delivering');
          Taro.showToast({ title: '已安排配送', icon: 'success' });
        }
      }
    });
  };

  const handleSign = () => {
    Taro.showModal({
      title: '签收确认',
      content: `确认客户 ${delivery.customerName} 已签收？`,
      confirmText: '确认签收',
      confirmColor: '#27AE60',
      success: (res) => {
        if (res.confirm) {
          setDeliveryStatus(delivery.id, 'received');
          Taro.showToast({ title: '已签收', icon: 'success' });
        }
      }
    });
  };

  return (
    <ScrollView scrollY className={styles.pageContainer}>
      <View
        className={styles.headerCard}
        style={{ background: `linear-gradient(135deg, ${statusColorMap[delivery.status]} 0%, ${statusColorMap[delivery.status]}CC 100%)` }}
      >
        <View className={styles.statusRow}>
          <Text className={styles.orderNo}>配送 #{delivery.id}</Text>
          <Text className={styles.statusTag} style={{ background: 'rgba(255,255,255,0.25)', color: '#fff' }}>
            {delivery.statusText}
          </Text>
        </View>
        <Text className={styles.timeRow} style={{ opacity: 0.9 }}>
          订单号：{delivery.orderNo}
        </Text>
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>配送地址</Text>
        <View className={styles.mapCard}>
          <Text className={styles.mapPin}>�</Text>
          <Text className={styles.mapText}>{delivery.address}</Text>
        </View>
        <View className={styles.infoList}>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>联系人</Text>
            <Text className={styles.listValue}>{delivery.customerName}</Text>
          </View>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>联系电话</Text>
            <Text
              className={styles.listValue}
              style={{ color: '#2980B9' }}
              onClick={() => Taro.makePhoneCall({ phoneNumber: delivery.phone.replace(/\*/g,'0') }).catch(()=>{})}
            >
              {delivery.phone} 📞
            </Text>
          </View>
        </View>
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>配送信息</Text>
        <View className={styles.infoList}>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>配送方式</Text>
            <Text className={styles.listValue}>{delivery.deliveryTypeText}</Text>
          </View>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>配送费用</Text>
            <Text className={styles.listValue} style={{ color: '#8B4513', fontWeight: 600 }}>
              {formatMoney(delivery.deliveryFee)}
            </Text>
          </View>
          {delivery.deliverer && (
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>配送员</Text>
              <Text className={styles.listValue}>{delivery.deliverer}</Text>
            </View>
          )}
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>预计送达</Text>
            <Text className={styles.listValue}>{formatDateTime(delivery.expectTime)}</Text>
          </View>
          {delivery.actualTime && (
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>实际送达</Text>
              <Text className={styles.listValue} style={{ color: '#27AE60', fontWeight: 600 }}>
                {formatDateTime(delivery.actualTime)} ✓
              </Text>
            </View>
          )}
        </View>
      </View>

      {order && (
        <View className={styles.card}>
          <Text className={styles.cardTitle}>关联订单</Text>
          <View className={styles.infoList}>
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>款式</Text>
              <Text className={styles.listValue}>{order.styleName} ×{order.quantity}</Text>
            </View>
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>订单金额</Text>
              <Text className={styles.listValue}>{formatMoney(order.totalAmount)}</Text>
            </View>
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>定金</Text>
              <Text className={styles.listValue}>{formatMoney(order.deposit)}</Text>
            </View>
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>订单要求</Text>
              <Text className={styles.listValue}>
                {order.isUrgent && '⚡急单 '}{order.isWholesale && '批发'}
                {!order.isUrgent && !order.isWholesale && '零售'}
              </Text>
            </View>
          </View>
          <View className={styles.actionRow}>
            <Button
              className={classnames(styles.actionBtn, styles.outline)}
              onClick={() => Taro.makePhoneCall({ phoneNumber: delivery.phone.replace(/\*/g,'0') }).catch(()=>{})}
            >
              联系客户
            </Button>
            <Button
              className={classnames(styles.actionBtn, styles.primary)}
              onClick={() => Taro.navigateTo({ url: `/pages/order-detail/index?id=${order.id}` })}
            >
              订单详情
            </Button>
          </View>
        </View>
      )}

      <View className={styles.card}>
        <Text className={styles.cardTitle}>配送时间线</Text>
        <View className={styles.timeline}>
          <View className={styles.tlItem}>
            <View className={classnames(styles.tlDot, styles.done)} />
            <View className={styles.tlContent}>
              <Text className={styles.tlTitle}>订单已创建</Text>
              <Text className={styles.tlTime}>{order?.createTime || '-'}</Text>
              <Text className={styles.tlDesc}>款式 {order?.styleName || ''} 下单</Text>
            </View>
          </View>
          {delivery.status !== 'waiting' && (
            <View className={styles.tlItem}>
              <View className={classnames(styles.tlDot, styles.done)} />
              <View className={styles.tlContent}>
                <Text className={styles.tlTitle}>已安排配送</Text>
                <Text className={styles.tlTime}>配送员：{delivery.deliverer || '待指定'}</Text>
                <Text className={styles.tlDesc}>配送方式：{delivery.deliveryTypeText}</Text>
              </View>
            </View>
          )}
          {(delivery.status === 'received' || delivery.status === 'returned') && (
            <View className={styles.tlItem}>
              <View className={classnames(styles.tlDot, styles.done)} />
              <View className={styles.tlContent}>
                <Text className={styles.tlTitle}>
                  {delivery.status === 'received' ? '已签收 ✓' : '已退回'}
                </Text>
                <Text className={styles.tlTime}>{delivery.actualTime || '-'}</Text>
                <Text className={styles.tlDesc}>
                  {delivery.status === 'received'
                    ? `客户 ${delivery.customerName} 已签收`
                    : '商品已退回店铺'}
                </Text>
              </View>
            </View>
          )}
          {delivery.status === 'delivering' && (
            <View className={styles.tlItem}>
              <View className={classnames(styles.tlDot, styles.active)} />
              <View className={styles.tlContent}>
                <Text className={styles.tlTitle}>配送中...</Text>
                <Text className={styles.tlTime}>预计 {delivery.expectTime}</Text>
                <Text className={styles.tlDesc}>配送员正在前往目的地</Text>
              </View>
            </View>
          )}
          {delivery.status === 'waiting' && (
            <View className={styles.tlItem}>
              <View className={styles.tlDot} />
              <View className={styles.tlContent}>
                <Text className={styles.tlTitle}>等待配送安排</Text>
                <Text className={styles.tlTime}>预计 {delivery.expectTime}</Text>
                <Text className={styles.tlDesc}>制作完成后将安排配送</Text>
              </View>
            </View>
          )}
        </View>
      </View>

      {(delivery.status === 'waiting' || delivery.status === 'delivering') && (
        <View className={styles.card}>
          <Text className={styles.cardTitle}>操作</Text>
          <View className={styles.actionRow}>
            {delivery.status === 'waiting' && (
              <Button className={classnames(styles.actionBtn, styles.primary)} onClick={handleDispatch}>
                安排配送
              </Button>
            )}
            {delivery.status === 'delivering' && (
              <Button className={classnames(styles.actionBtn, styles.success)} onClick={handleSign}>
                确认签收
              </Button>
            )}
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default DeliveryDetailPage;
