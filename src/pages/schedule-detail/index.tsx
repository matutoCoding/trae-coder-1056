import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

const ScheduleDetailPage: React.FC = () => {
  return (
    <View className={styles.container}>
      <Text className={styles.icon}>📅</Text>
      <Text className={styles.title}>制作排期详情</Text>
      <Text className={styles.desc}>扎制糊裱排期、工序分配页正在开发中...</Text>
    </View>
  );
};

export default ScheduleDetailPage;
