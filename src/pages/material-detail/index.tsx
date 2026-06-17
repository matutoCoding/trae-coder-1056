import React, { useMemo } from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { useStore } from '@/store';
import { formatMoney, formatDate } from '@/utils';

const MaterialDetailPage: React.FC = () => {
  const router = useRouter();
  const id = router.params.id || '';
  const { getMaterialById, schedules } = useStore();
  const material = getMaterialById(id);

  const stockStatus = useMemo(() => {
    if (!material) return { level: 'normal', text: '库存正常', rate: 100 };
    const rate = Math.min(100, Math.round((material.stock / (material.minStock * 3)) * 100));
    if (material.stock <= material.minStock) return { level: 'low', text: '库存不足', rate };
    if (material.stock <= material.minStock * 1.5) return { level: 'warn', text: '库存偏低', rate };
    return { level: 'normal', text: '库存正常', rate };
  }, [material]);

  const stockColorMap = { low: '#E74C3C', warn: '#F39C12', normal: '#27AE60' };

  if (!material) {
    return (
      <ScrollView scrollY className={styles.container}>
        <View className={styles.empty}>
          <Text className={styles.emptyIcon}>📦</Text>
          <Text className={styles.emptyText}>材料不存在</Text>
          <Button className={styles.backBtn} onClick={() => Taro.navigateBack()}>返回</Button>
        </View>
      </ScrollView>
    );
  }

  const mockRecords = [
    { date: material.lastPurchaseTime, type: '入库', qty: Math.round(material.stock * 0.6), unit: material.unit, remark: '常规采购' },
    { date: formatDate(new Date(Date.now() - 2 * 86400000).toISOString()), type: '领用', qty: Math.round(material.stock * 0.1), unit: material.unit, remark: '灵屋制作' },
    { date: formatDate(new Date(Date.now() - 5 * 86400000).toISOString()), type: '领用', qty: Math.round(material.stock * 0.15), unit: material.unit, remark: '批发订单' },
    { date: formatDate(new Date(Date.now() - 10 * 86400000).toISOString()), type: '领用', qty: Math.round(material.stock * 0.08), unit: material.unit, remark: '轿车×2' }
  ];

  return (
    <ScrollView scrollY className={styles.pageContainer}>
      <View className={styles.headerCard}>
        <Text className={styles.orderNo}>{material.name}</Text>
        <Text className={styles.timeRow} style={{ opacity: 0.85, marginTop: 8 }}>
          {material.categoryName} · {material.unit}
        </Text>
        <View style={{ marginTop: 24 }}>
          <View className={styles.stockVisual}>
            <View
              className={styles.stockFill}
              style={{
                width: `${stockStatus.rate}%`,
                background: stockColorMap[stockStatus.level]
              }}
            />
          </View>
          <View className={styles.stockLegend}>
            <Text>现有库存：{material.stock} {material.unit}</Text>
            <Text style={{ color: stockColorMap[stockStatus.level] }}>
              {stockStatus.text} · 最低{material.minStock}{material.unit}
            </Text>
          </View>
        </View>
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>基础信息</Text>
        <View className={styles.infoList}>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>单价</Text>
            <Text className={styles.listValue} style={{ color: '#8B4513', fontWeight: 700 }}>
              ¥{formatMoney(material.unitPrice)} / {material.unit}
            </Text>
          </View>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>库存总价值</Text>
            <Text className={styles.listValue}>¥{formatMoney(material.unitPrice * material.stock)}</Text>
          </View>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>安全库存</Text>
            <Text className={styles.listValue}>≥ {material.minStock} {material.unit}</Text>
          </View>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>供应商</Text>
            <Text className={styles.listValue}>{material.supplier}</Text>
          </View>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>最近进货</Text>
            <Text className={styles.listValue}>{material.lastPurchaseTime}</Text>
          </View>
        </View>
      </View>

      {material.description && (
        <View className={styles.card}>
          <Text className={styles.cardTitle}>材料说明</Text>
          <Text
            style={{ fontSize: 28, color: '#5D5D5D', lineHeight: 1.8 }}
          >{material.description}</Text>
        </View>
      )}

      <View className={styles.card}>
        <Text className={styles.cardTitle}>出入库记录</Text>
        <View className={styles.infoList}>
          {mockRecords.map((r, i) => (
            <View key={i} className={styles.listItem}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 28, color: '#2C2C2C', fontWeight: 500 }}>
                  {r.type} {r.qty}{r.unit}
                </Text>
                <Text style={{ fontSize: 22, color: '#9B9B9B', display: 'block', marginTop: 4 }}>
                  {r.date} · {r.remark}
                </Text>
              </View>
              <Text
                className={classnames(
                  styles.badgeTag,
                  r.type === '入库' ? styles.normal : styles.urgent
                )}
              >
                {r.type === '入库' ? '+' : '-'}{r.qty}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default MaterialDetailPage;
