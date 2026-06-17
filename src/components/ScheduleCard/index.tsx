import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { ScheduleItem } from '@/types';
import { formatDateTime } from '@/utils';

interface ScheduleCardProps {
  data: ScheduleItem;
  processColor: string;
  onClick?: () => void;
}

const ScheduleCard: React.FC<ScheduleCardProps> = ({ data, processColor, onClick }) => {
  return (
    <View className={styles.scheduleCard} onClick={onClick}>
      <View className={styles.processBar} style={{ backgroundColor: processColor }} />
      <View className={styles.header}>
        <View className={styles.left}>
          <Text className={styles.processTag} style={{ backgroundColor: processColor }}>
            {data.processName}
          </Text>
          <Text className={styles.orderNo}>{data.orderNo}</Text>
        </View>
        <Text className={classnames(styles.status, styles[data.status])}>{data.statusText}</Text>
      </View>
      <Text className={styles.styleName}>{data.styleName}</Text>
      <View className={styles.progressWrap}>
        <View className={styles.progressBar}>
          <View
            className={styles.progressFill}
            style={{
              width: `${data.progress}%`,
              backgroundColor: processColor
            }}
          />
        </View>
        <View className={styles.progressText}>
          <Text>进度</Text>
          <Text>{data.progress}%</Text>
        </View>
      </View>
      <View className={styles.infoGrid}>
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>负责人</Text>
          <Text className={styles.infoValue}>{data.assignee}</Text>
        </View>
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>开始时间</Text>
          <Text className={styles.infoValue}>{formatDateTime(data.startTime)}</Text>
        </View>
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>预计完成</Text>
          <Text className={styles.infoValue}>{formatDateTime(data.expectEndTime)}</Text>
        </View>
        {data.endTime && (
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>实际完成</Text>
            <Text className={styles.infoValue}>{formatDateTime(data.endTime)}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default ScheduleCard;
