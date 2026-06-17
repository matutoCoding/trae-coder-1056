import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { StatCardData } from '@/types';

interface StatCardProps {
  data: StatCardData;
  onClick?: () => void;
}

const StatCard: React.FC<StatCardProps> = ({ data, onClick }) => {
  const { title, value, subTitle, trend, trendValue, color = '#8B4513' } = data;

  return (
    <View className={styles.statCard} onClick={onClick}>
      <View className={styles.cardBg} style={{ backgroundColor: color }} />
      <View className={styles.header}>
        <Text className={styles.title}>{title}</Text>
      </View>
      <Text className={styles.value} style={{ color }}>{value}</Text>
      <View className={styles.footer}>
        {subTitle && <Text className={styles.subTitle}>{subTitle}</Text>}
        {trend && (
          <Text className={classnames(styles.trend, trend === 'up' ? styles.up : styles.down)}>
            {trend === 'up' ? '↑' : '↓'} {trendValue || ''}
          </Text>
        )}
      </View>
    </View>
  );
};

export default StatCard;
