import React from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { useStore } from '@/store';
import { formatDateTime } from '@/utils';

const ScheduleDetailPage: React.FC = () => {
  const router = useRouter();
  const id = router.params.id || '';
  const { getScheduleById, getOrderById } = useStore();

  const schedule = getScheduleById(id);
  const order = schedule ? getOrderById(schedule.orderId) : undefined;

  const processColorMap: Record<string, string> = {
    framing: '#2980B9', pasting: '#8E44AD', painting: '#E67E22',
    decorating: '#16A085', checking: '#27AE60'
  };

  if (!schedule) {
    return (
      <ScrollView scrollY className={styles.container}>
        <View className={styles.empty}>
          <Text className={styles.emptyIcon}>📅</Text>
          <Text className={styles.emptyText}>排期不存在</Text>
          <Button className={styles.backBtn} onClick={() => Taro.navigateBack()}>返回</Button>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView scrollY className={styles.pageContainer}>
      <View
        className={styles.headerCard}
        style={{
          background: `linear-gradient(135deg, ${processColorMap[schedule.process]} 0%, ${processColorMap[schedule.process]}CC 100%)`
        }}
      >
        <View className={styles.statusRow}>
          <Text className={styles.orderNo}>{schedule.processName}</Text>
          <Text
            className={styles.statusTag}
            style={{ background: 'rgba(255,255,255,0.25)', color: '#fff' }}
          >
            {schedule.statusText}
          </Text>
        </View>
        <Text className={styles.timeRow} style={{ opacity: 0.9 }}>
          {schedule.styleName}
        </Text>
        <Text className={styles.timeRow} style={{ opacity: 0.9 }}>
          订单号：{schedule.orderNo}
        </Text>
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>进度概况</Text>
        <View className={styles.infoList}>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>进度百分比</Text>
            <Text
              className={styles.listValue}
              style={{ color: processColorMap[schedule.process], fontWeight: 700, fontSize: 36 }}
            >
              {schedule.progress}%
            </Text>
          </View>
        </View>
        <View className={styles.progressBar} style={{ height: 16, borderRadius: 8 }}>
          <View
            className={styles.progressInner}
            style={{
              width: `${schedule.progress}%`,
              background: processColorMap[schedule.process],
              height: '100%'
            }}
          />
        </View>
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>工序信息</Text>
        <View className={styles.infoList}>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>工序类型</Text>
            <Text className={styles.listValue}>{schedule.processName}</Text>
          </View>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>负责师傅</Text>
            <Text className={styles.listValue}>{schedule.assignee}</Text>
          </View>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>开始时间</Text>
            <Text className={styles.listValue}>{formatDateTime(schedule.startTime)}</Text>
          </View>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>预计完成</Text>
            <Text className={styles.listValue}>{formatDateTime(schedule.expectEndTime)}</Text>
          </View>
          {schedule.endTime && (
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>实际完成</Text>
              <Text className={styles.listValue} style={{ color: '#27AE60' }}>
                {formatDateTime(schedule.endTime)} ✓
              </Text>
            </View>
          )}
        </View>
      </View>

      {order && (
        <View className={styles.card}>
          <Text className={styles.cardTitle}>关联订单信息</Text>
          <View className={styles.infoList}>
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>客户</Text>
              <Text className={styles.listValue}>{order.customerName}</Text>
            </View>
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>电话</Text>
              <Text
                className={classnames(styles.listValue)}
                style={{ color: '#2980B9' }}
              >
                {order.phone}
              </Text>
            </View>
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>款式</Text>
              <Text className={styles.listValue}>{order.styleName} ×{order.quantity}</Text>
            </View>
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>订单要求</Text>
              <Text className={styles.listValue}>
                {order.isUrgent ? '⚡急单 ' : ''}{order.isWholesale ? '批发' : '零售'}
                {order.isUrgent && ` · 交期${order.expectTime}`}
              </Text>
            </View>
          </View>
          <View className={styles.actionRow}>
            <Button
              className={classnames(styles.actionBtn, styles.primary)}
              onClick={() => Taro.navigateTo({ url: `/pages/order-detail/index?id=${order.id}` })}
            >
              查看完整订单
            </Button>
          </View>
        </View>
      )}

      <View className={styles.card}>
        <Text className={styles.cardTitle}>工序时间线</Text>
        <View className={styles.timeline}>
          <View className={styles.tlItem}>
            <View className={classnames(styles.tlDot, styles.done)} />
            <View className={styles.tlContent}>
              <Text className={styles.tlTitle}>工序开始</Text>
              <Text className={styles.tlTime}>{formatDateTime(schedule.startTime)}</Text>
              <Text className={styles.tlDesc}>师傅「{schedule.assignee}」开始 {schedule.processName}</Text>
            </View>
          </View>
          {schedule.status !== 'waiting' && (
            <View className={styles.tlItem}>
              <View className={classnames(styles.tlDot, schedule.status === 'completed' ? styles.done : styles.active)} />
              <View className={styles.tlContent}>
                <Text className={styles.tlTitle}>
                  {schedule.status === 'completed' ? '工序完成' : '工序进行中'}
                </Text>
                <Text className={styles.tlTime}>
                  当前进度 {schedule.progress}%
                </Text>
                <Text className={styles.tlDesc}>
                  {schedule.status === 'completed'
                    ? `已完成，实际用时 ${schedule.endTime?.slice(5) || ''}`
                    : '正在按计划推进中，请留意交期'}
                </Text>
              </View>
            </View>
          )}
          {schedule.status === 'completed' && (
            <View className={styles.tlItem}>
              <View className={classnames(styles.tlDot, styles.done)} />
              <View className={styles.tlContent}>
                <Text className={styles.tlTitle}>等待下一道工序</Text>
                <Text className={styles.tlDesc}>质检合格后流转到下一环节</Text>
              </View>
            </View>
          )}
          {schedule.status === 'waiting' && (
            <View className={styles.tlItem}>
              <View className={styles.tlDot} />
              <View className={styles.tlContent}>
                <Text className={styles.tlTitle}>待开始</Text>
                <Text className={styles.tlTime}>预计 {schedule.startTime.slice(5)}</Text>
                <Text className={styles.tlDesc}>等待前序工序完成后启动</Text>
              </View>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

export default ScheduleDetailPage;
