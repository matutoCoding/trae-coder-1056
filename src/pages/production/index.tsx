import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import StatCard from '@/components/StatCard';
import ScheduleCard from '@/components/ScheduleCard';
import MaterialCard from '@/components/MaterialCard';
import { processList } from '@/data/schedules';
import { materialCategories } from '@/data/materials';
import { StatCardData, ScheduleItem, MaterialItem, ProductItem } from '@/types';
import { useStore } from '@/store';

const ProductionPage: React.FC = () => {
  const { schedules, materials, products } = useStore();
  const [activeTab, setActiveTab] = useState<'schedule' | 'material' | 'product'>('schedule');
  const [activeMaterialCat, setActiveMaterialCat] = useState('all');

  const stats: StatCardData[] = useMemo(() => [
    {
      title: '今日排期',
      value: schedules.filter(s => s.status !== 'completed').length,
      subTitle: '个工序任务',
      color: '#2980B9'
    },
    {
      title: '进行中',
      value: schedules.filter(s => s.status === 'processing').length,
      subTitle: '个工序',
      color: '#27AE60'
    },
    {
      title: '材料品类',
      value: materials.length,
      subTitle: '种材料',
      color: '#D4A574'
    },
    {
      title: '成品档案',
      value: products.length,
      subTitle: '份记录',
      color: '#8E44AD'
    }
  ], [schedules, materials, products]);

  const processCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    processList.forEach(p => {
      counts[p.key] = schedules.filter(s => s.process === p.key && s.status !== 'completed').length;
    });
    return counts;
  }, [schedules]);

  const filteredMaterials = useMemo(() => {
    if (activeMaterialCat === 'all') return materials;
    return materials.filter(m => m.category === activeMaterialCat);
  }, [activeMaterialCat, materials]);

  const processingSchedules = useMemo(() =>
    schedules.filter(s => s.status === 'processing'), [schedules]);
  const waitingSchedules = useMemo(() =>
    schedules.filter(s => s.status === 'waiting'), [schedules]);
  const completedSchedules = useMemo(() =>
    schedules.filter(s => s.status === 'completed'), [schedules]);

  const lowStockCount = useMemo(() =>
    materials.filter(m => m.stock <= m.minStock * 1.5).length, [materials]);

  const getProcessColor = (process: string) => {
    const p = processList.find(x => x.key === process);
    return p?.color || '#8B4513';
  };

  const handleNavClick = (tab: 'schedule' | 'material' | 'product') => {
    setActiveTab(tab);
  };

  const handleScheduleClick = (s: ScheduleItem) => {
    Taro.navigateTo({ url: `/pages/schedule-detail/index?id=${s.id}` });
  };

  const handleMaterialClick = (m: MaterialItem) => {
    Taro.navigateTo({ url: `/pages/material-detail/index?id=${m.id}` });
  };

  const handleProductClick = (p: ProductItem) => {
    Taro.navigateTo({ url: `/pages/product-detail/index?id=${p.id}` });
  };

  return (
    <ScrollView scrollY className={styles.pageContainer} refresherEnabled>
      <View className={styles.header}>
        <Text className={styles.title}>制作管理</Text>
        <Text className={styles.subtitle}>扎制糊裱排期 · 竹篾彩纸材料 · 成品档案</Text>
        <View style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
          <StatCard data={stats[0]} />
          <StatCard data={stats[1]} />
          <StatCard data={stats[2]} />
          <StatCard data={stats[3]} />
        </View>
      </View>

      <View className={styles.quickNav}>
        <View className={styles.navItem} onClick={() => handleNavClick('schedule')}>
          {scheduleList.filter(s => s.status === 'processing').length > 0 && (
            <View className={styles.navBadge}>{scheduleList.filter(s => s.status === 'processing').length}</View>
          )}
          <View className={classnames(styles.navIcon, styles.icon1)}>工</View>
          <Text className={styles.navText}>制作排期</Text>
        </View>
        <View className={styles.navItem} onClick={() => handleNavClick('material')}>
          {lowStockCount > 0 && (
            <View className={styles.navBadge}>{lowStockCount}</View>
          )}
          <View className={classnames(styles.navIcon, styles.icon2)}>材</View>
          <Text className={styles.navText}>材料管理</Text>
        </View>
        <View className={styles.navItem} onClick={() => handleNavClick('product')}>
          <View className={classnames(styles.navIcon, styles.icon3)}>档</View>
          <Text className={styles.navText}>成品档案</Text>
        </View>
      </View>

      <View className={styles.tabsBar}>
        <View
          className={classnames(styles.tabItem, activeTab === 'schedule' && styles.active)}
          onClick={() => setActiveTab('schedule')}
        >
          制作排期
        </View>
        <View
          className={classnames(styles.tabItem, activeTab === 'material' && styles.active)}
          onClick={() => setActiveTab('material')}
        >
          材料库存
        </View>
        <View
          className={classnames(styles.tabItem, activeTab === 'product' && styles.active)}
          onClick={() => setActiveTab('product')}
        >
          成品档案
        </View>
      </View>

      {activeTab === 'schedule' && (
        <>
          <View className={styles.section}>
            <View className={styles.processSummary}>
              {processList.map(p => (
                <View key={p.key} className={styles.processStep}>
                  <Text className={styles.stepCount} style={{ color: p.color }}>{processCounts[p.key] || 0}</Text>
                  <Text className={styles.stepName}>{p.name.split('/')[0]}</Text>
                </View>
              ))}
            </View>
          </View>

          {processingSchedules.length > 0 && (
            <View className={styles.section}>
              <View className={styles.sectionHeader}>
                <Text className={styles.sectionTitle}>进行中</Text>
              </View>
              {processingSchedules.map(s => (
                <ScheduleCard
                  key={s.id}
                  data={s}
                  processColor={getProcessColor(s.process)}
                  onClick={() => handleScheduleClick(s)}
                />
              ))}
            </View>
          )}

          {waitingSchedules.length > 0 && (
            <View className={styles.section} style={{ marginTop: 32 }}>
              <View className={styles.sectionHeader}>
                <Text className={styles.sectionTitle}>待开始</Text>
                <Text className={styles.sectionAction}>共 {waitingSchedules.length} 项</Text>
              </View>
              {waitingSchedules.map(s => (
                <ScheduleCard
                  key={s.id}
                  data={s}
                  processColor={getProcessColor(s.process)}
                  onClick={() => handleScheduleClick(s)}
                />
              ))}
            </View>
          )}

          {completedSchedules.length > 0 && (
            <View className={styles.section} style={{ marginTop: 32 }}>
              <View className={styles.sectionHeader}>
                <Text className={styles.sectionTitle}>已完成</Text>
                <Text className={styles.sectionAction}>共 {completedSchedules.length} 项</Text>
              </View>
              {completedSchedules.map(s => (
                <ScheduleCard
                  key={s.id}
                  data={s}
                  processColor={getProcessColor(s.process)}
                  onClick={() => handleScheduleClick(s)}
                />
              ))}
            </View>
          )}
        </>
      )}

      {activeTab === 'material' && (
        <View className={styles.section}>
          <ScrollView scrollX className={styles.materialCatTabs}>
            {materialCategories.map(cat => (
              <View
                key={cat.key}
                className={classnames(styles.catTab, activeMaterialCat === cat.key && styles.active)}
                onClick={() => setActiveMaterialCat(cat.key)}
              >
                {cat.name}
              </View>
            ))}
          </ScrollView>

          {filteredMaterials.length > 0 ? (
            filteredMaterials.map(m => (
              <MaterialCard
                key={m.id}
                data={m}
                onClick={() => handleMaterialClick(m)}
              />
            ))
          ) : (
            <View className={styles.emptyState}>
              <Text className={styles.emptyIcon}>📦</Text>
              <Text className={styles.emptyText}>暂无该类材料</Text>
            </View>
          )}
        </View>
      )}

      {activeTab === 'product' && (
        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>成品档案</Text>
            <Text className={styles.sectionAction}>共 {products.length} 份</Text>
          </View>
          {products.map(p => (
            <View key={p.id} className={styles.productCard} onClick={() => handleProductClick(p)}>
              <View className={styles.productHeader}>
                <View>
                  <Text className={styles.productTitle}>{p.styleName}</Text>
                  <Text className={styles.productOrder}>订单号：{p.orderNo}</Text>
                </View>
                <Text className={classnames(styles.qualityBadge, styles[p.qualityLevel])}>{p.qualityText}</Text>
              </View>
              <ScrollView scrollX className={styles.productImages}>
                {p.images.map((img, idx) => (
                  <Image
                    key={idx}
                    className={styles.prodImg}
                    src={img}
                    mode="aspectFill"
                  />
                ))}
              </ScrollView>
              <View className={styles.productInfo}>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>尺寸规格</Text>
                  <Text className={styles.infoValue}>{p.size}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>师傅</Text>
                  <Text className={styles.infoValue}>{p.craftsman}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>完工时间</Text>
                  <Text className={styles.infoValue}>{p.finishTime.slice(0, 10)}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>用料</Text>
                  <Text className={styles.infoValue} style={{ fontSize: 20 }}>{p.materials.slice(0, 2).join('、')}...</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
};

export default ProductionPage;
