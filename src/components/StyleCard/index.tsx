import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { StyleItem } from '@/types';
import { formatMoney } from '@/utils';

interface StyleCardProps {
  data: StyleItem;
  onClick?: () => void;
  onOrder?: () => void;
}

const StyleCard: React.FC<StyleCardProps> = ({ data, onClick, onOrder }) => {
  return (
    <View className={styles.styleCard} onClick={onClick}>
      <View className={styles.imageWrap}>
        <Image className={styles.image} src={data.image} mode="aspectFill" />
        <View className={styles.badgeWrap}>
          {data.isHot && <Text className={classnames(styles.badge, styles.hot)}>热销</Text>}
          {data.isNew && <Text className={classnames(styles.badge, styles.new)}>新品</Text>}
        </View>
      </View>
      <View className={styles.content}>
        <Text className={styles.name}>{data.name}</Text>
        <Text className={styles.desc}>{data.description}</Text>
        <View className={styles.tags}>
          {data.tags.slice(0, 3).map((tag, idx) => (
            <Text key={idx} className={styles.tag}>{tag}</Text>
          ))}
        </View>
        <View className={styles.footer}>
          <Text className={classnames(styles.price, data.price === 0 && styles.custom)}>
            {data.price === 0 ? '面议' : formatMoney(data.price)}
          </Text>
          <Text className={styles.meta}>{data.craftDays}天工期</Text>
        </View>
      </View>
      {onOrder && (
        <View onClick={(e) => { e.stopPropagation(); onOrder(); }} />
      )}
    </View>
  );
};

export default StyleCard;
