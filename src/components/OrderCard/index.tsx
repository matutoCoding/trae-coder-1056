import React from 'react';
import { View, Text, Image, Button } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { OrderItem } from '@/types';
import { formatMoney, formatDate } from '@/utils';

interface OrderCardProps {
  data: OrderItem;
  onClick?: () => void;
  onUrgent?: () => void;
  onRefund?: () => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ data, onClick, onUrgent, onRefund }) => {
  const showUrgent = (data.status === 'pending' || data.status === 'producing') && !data.isUrgent;

  return (
    <View className={styles.orderCard} onClick={onClick}>
      <View className={styles.header}>
        <Text className={styles.orderNo}>单号：{data.orderNo}</Text>
        <Text className={classnames(styles.status, styles[data.status])}>{data.statusText}</Text>
      </View>

      <View className={styles.body}>
        <Image className={styles.image} src={data.styleImage} mode="aspectFill" />
        <View className={styles.info}>
          <Text className={styles.styleName}>{data.styleName}</Text>
          <Text className={styles.quantity}>数量：{data.quantity} 件</Text>
          <View className={styles.tags}>
            {data.isUrgent && <Text className={classnames(styles.tag, styles.urgent)}>急单加急</Text>}
            {data.isWholesale && <Text className={classnames(styles.tag, styles.wholesale)}>批发</Text>}
          </View>
        </View>
      </View>

      <View className={styles.footer}>
        <View className={styles.customerRow}>
          <View className={styles.customerInfo}>
            <Text className={styles.customerName}>{data.customerName}</Text>
            <Text className={styles.customerPhone}>{data.phone}</Text>
          </View>
          <Text className={styles.totalAmount}>{formatMoney(data.totalAmount)}</Text>
        </View>
        <View className={styles.metaRow}>
          <Text className={styles.metaItem}>下单：{formatDate(data.createTime)}</Text>
          <Text className={styles.metaItem}>预计：{formatDate(data.expectTime)}</Text>
          <Text className={styles.metaItem}>定金：{formatMoney(data.deposit)}</Text>
          <Text className={styles.metaItem}>
            尾款：{formatMoney(data.totalAmount - data.deposit)}
          </Text>
        </View>
        {(showUrgent || data.status === 'pending' || data.status === 'producing') && (
          <View className={styles.actions} onClick={(e) => e.stopPropagation()}>
            {onRefund && data.status !== 'refunded' && data.status !== 'finished' && (
              <Button className={classnames(styles.btn, styles.outline)} onClick={onRefund}>
                退换处理
              </Button>
            )}
            {showUrgent && onUrgent && (
              <Button className={classnames(styles.btn, styles.urgent)} onClick={onUrgent}>
                加急
              </Button>
            )}
            <Button className={classnames(styles.btn, styles.primary)} onClick={onClick}>
              查看详情
            </Button>
          </View>
        )}
      </View>
    </View>
  );
};

export default OrderCard;
