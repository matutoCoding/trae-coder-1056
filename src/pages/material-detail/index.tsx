import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

const MaterialDetailPage: React.FC = () => {
  return (
    <View className={styles.container}>
      <Text className={styles.icon}>📦</Text>
      <Text className={styles.title}>材料详情</Text>
      <Text className={styles.desc}>竹篾彩纸材料详情页正在开发中...</Text>
    </View>
  );
};

export default MaterialDetailPage;
