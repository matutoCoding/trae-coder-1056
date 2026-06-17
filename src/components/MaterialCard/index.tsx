import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { MaterialItem } from '@/types';
import { formatMoney, formatDate } from '@/utils';

interface MaterialCardProps {
  data: MaterialItem;
  onClick?: () => void;
}

const MaterialCard: React.FC<MaterialCardProps> = ({ data, onClick }) => {
  const stockRatio = data.stock / data.minStock;
  const stockLevel = stockRatio <= 1 ? 'danger' : stockRatio <= 1.5 ? 'warn' : 'normal';
  const stockText = stockRatio <= 1 ? '库存不足' : stockRatio <= 1.5 ? '库存偏低' : '库存充足';

  return (
    <View className={styles.materialCard} onClick={onClick}>
      <View className={styles.header}>
        <View className={styles.left}>
          <Text className={styles.name}>{data.name}</Text>
          <Text className={styles.category}>{data.categoryName}</Text>
        </View>
        <View className={styles.right}>
          <View className={styles.stockInfo}>
            <Text className={styles.stockNum}>{data.stock}</Text>
            <Text className={styles.unit}>{data.unit}</Text>
          </View>
          <Text className={classnames(styles.stockBadge, styles[stockLevel])}>{stockText}</Text>
        </View>
      </View>
      <View className={styles.infoRow}>
        <Text className={styles.label}>单价</Text>
        <Text className={classnames(styles.value, styles.priceValue)}>{formatMoney(data.unitPrice)}/{data.unit}</Text>
      </View>
      <View className={styles.infoRow}>
        <Text className={styles.label}>安全库存</Text>
        <Text className={styles.value}>≥ {data.minStock} {data.unit}</Text>
      </View>
      <View className={styles.infoRow}>
        <Text className={styles.label}>供应商</Text>
        <Text className={styles.value}>{data.supplier}</Text>
      </View>
      <View className={styles.infoRow}>
        <Text className={styles.label}>最近进货</Text>
        <Text className={styles.value}>{formatDate(data.lastPurchaseTime)}</Text>
      </View>
    </View>
  );
};

export default MaterialCard;
