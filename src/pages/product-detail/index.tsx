import React, { useMemo } from 'react';
import { View, Text, ScrollView, Image, Button } from '@tarojs/components';
import Taro, { useRouter, previewImage } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { useStore } from '@/store';
import { formatDateTime } from '@/utils';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const id = router.params.id || '';
  const { getProductById, getOrderById } = useStore();

  const product = getProductById(id);
  const order = product ? getOrderById(product.orderId) : undefined;

  const qualityColorMap = { excellent: '#27AE60', good: '#2980B9', qualified: '#F39C12' };

  if (!product) {
    return (
      <ScrollView scrollY className={styles.container}>
        <View className={styles.empty}>
          <Text className={styles.emptyIcon}>📁</Text>
          <Text className={styles.emptyText}>成品档案不存在</Text>
          <Button className={styles.backBtn} onClick={() => Taro.navigateBack()}>返回</Button>
        </View>
      </ScrollView>
    );
  }

  const handlePreview = (urls: string[], current: string) => {
    previewImage({ urls, current });
  };

  return (
    <ScrollView scrollY className={styles.pageContainer}>
      <View className={styles.headerCard}>
        <Text className={styles.orderNo}>{product.styleName}</Text>
        <Text className={styles.timeRow} style={{ opacity: 0.85, marginTop: 8 }}>
          订单号：{product.orderNo}
        </Text>
        <View style={{ marginTop: 16 }}>
          <Text
            className={classnames(styles.badgeTag, styles[product.qualityLevel])}
            style={{
              background: `${qualityColorMap[product.qualityLevel]}25`,
              color: qualityColorMap[product.qualityLevel]
            }}
          >
            质量等级：{product.qualityText}
          </Text>
        </View>
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>成品照片（点击放大）</Text>
        <View className={styles.gallery}>
          {product.images.map((img, i) => (
            <Image
              key={i}
              className={styles.galleryImg}
              src={img}
              mode='aspectFill'
              onClick={() => handlePreview(product.images, img)}
            />
          ))}
        </View>
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>成品信息</Text>
        <View className={styles.infoList}>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>规格尺寸</Text>
            <Text className={styles.listValue}>{product.size}</Text>
          </View>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>使用材料</Text>
            <Text className={styles.listValue}>{product.materials.join('、')}</Text>
          </View>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>制作师傅</Text>
            <Text className={styles.listValue}>{product.craftsman}</Text>
          </View>
          <View className={styles.listItem}>
            <Text className={styles.listLabel}>完工时间</Text>
            <Text className={styles.listValue}>{formatDateTime(product.finishTime)}</Text>
          </View>
          {product.remark && (
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>备注</Text>
              <Text className={styles.listValue}>{product.remark}</Text>
            </View>
          )}
        </View>
      </View>

      {order && (
        <View className={styles.card}>
          <Text className={styles.cardTitle}>关联订单</Text>
          <View className={styles.infoList}>
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>客户</Text>
              <Text className={styles.listValue}>{order.customerName}</Text>
            </View>
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>电话</Text>
              <Text className={styles.listValue}>{order.phone}</Text>
            </View>
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>地址</Text>
              <Text className={styles.listValue}>{order.address}</Text>
            </View>
            <View className={styles.listItem}>
              <Text className={styles.listLabel}>订单状态</Text>
              <Text className={styles.listValue}>{order.statusText}</Text>
            </View>
          </View>
          <View className={styles.actionRow}>
            <Button
              className={classnames(styles.actionBtn, styles.primary)}
              onClick={() => Taro.navigateTo({ url: `/pages/order-detail/index?id=${order.id}` })}
            >
              查看订单详情
            </Button>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default ProductDetailPage;
