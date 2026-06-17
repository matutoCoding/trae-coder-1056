import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

const ProductDetailPage: React.FC = () => {
  return (
    <View className={styles.container}>
      <Text className={styles.icon}>📁</Text>
      <Text className={styles.title}>成品档案详情</Text>
      <Text className={styles.desc}>成品纸扎档案详情页正在开发中...</Text>
    </View>
  );
};

export default ProductDetailPage;
