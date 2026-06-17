import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

const OrderDetailPage: React.FC = () => {
  return (
    <View className={styles.container}>
      <Text className={styles.icon}>📋</Text>
      <Text className={styles.title}>订单详情</Text>
      <Text className={styles.desc}>订单详情、制作进度、退款申请页正在开发中...</Text>
    </View>
  );
};

export default OrderDetailPage;
