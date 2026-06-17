import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

const DeliveryDetailPage: React.FC = () => {
  return (
    <View className={styles.container}>
      <Text className={styles.icon}>🚚</Text>
      <Text className={styles.title}>配送详情</Text>
      <Text className={styles.desc}>殡仪配送、签收确认页正在开发中...</Text>
    </View>
  );
};

export default DeliveryDetailPage;
