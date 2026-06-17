import React from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { orderList, materialList } from '@/data/orders';
import { scheduleList } from '@/data/schedules';

const MinePage: React.FC = () => {
  const totalOrders = orderList.length;
  const pendingOrders = orderList.filter(o =>
    o.status === 'pending' || o.status === 'producing' || o.status === 'delivering'
  ).length;
  const urgentOrders = orderList.filter(o => o.isUrgent).length;
  const lowStock = materialList.filter(m => m.stock <= m.minStock * 1.5).length;

  const menuGroups = [
    {
      title: '店铺管理',
      items: [
        { icon: 'iconShop', name: '店铺信息', desc: '地址、联系方式、营业时间', onClick: () => Taro.showToast({ title: '店铺信息', icon: 'none' }) },
        { icon: 'iconStaff', name: '师傅管理', desc: '员工排班、考勤、工资', badge: '4', onClick: () => Taro.showToast({ title: '师傅管理', icon: 'none' }) },
        { icon: 'iconData', name: '经营数据', desc: '月度报表、销量分析', onClick: () => Taro.showToast({ title: '经营数据', icon: 'none' }) }
      ]
    },
    {
      title: '行业参考',
      items: [
        { icon: 'iconTaboo', name: '习俗禁忌提示', desc: '各地殡葬习俗、礼仪规范', onClick: () => Taro.showToast({ title: '习俗禁忌', icon: 'none' }) }
      ]
    },
    {
      title: '系统设置',
      items: [
        { icon: 'iconBackup', name: '数据备份', desc: '云端同步、数据导出', onClick: () => Taro.showToast({ title: '数据备份中...', icon: 'loading' }) },
        { icon: 'iconFeedback', name: '意见反馈', desc: '功能建议、问题反馈', onClick: () => Taro.showToast({ title: '意见反馈', icon: 'none' }) },
        { icon: 'iconAbout', name: '关于我们', desc: '版本 v1.0.0', onClick: () => Taro.showToast({ title: '纸扎工坊 v1.0.0', icon: 'none' }) },
        { icon: 'iconSetting', name: '系统设置', desc: '通知、权限、清理缓存', onClick: () => Taro.showToast({ title: '系统设置', icon: 'none' }) }
      ]
    }
  ];

  const taboos = [
    '纸扎制作应在安静、洁净的环境中进行，<strong>忌</strong>在污秽之地操作',
    '灵屋、金山等大件纸扎，<strong>忌</strong>让孩童随意触摸嬉戏',
    '订单制作期间，<strong>忌</strong>谈论不敬之事，保持敬畏之心',
    '祭祀相关纸扎，<strong>忌</strong>提前制作完成后久放家中，应按约定时间交付',
    '色彩使用：丧礼<strong>忌</strong>用大红色（喜丧除外），以白、金、银为主色调',
    '定制灵屋牌匾文字，<strong>忌</strong>用错姓氏称谓，需与客户再三核对确认'
  ];

  return (
    <ScrollView scrollY className={styles.pageContainer} refresherEnabled>
      <View className={styles.header}>
        <View className={styles.shopInfo}>
          <View className={styles.shopLogo}>福</View>
          <View className={styles.shopDetail}>
            <Text className={styles.shopName}>福寿纸扎工坊</Text>
            <Text className={styles.shopSlogan}>匠心传承 · 至诚服务</Text>
            <Text className={styles.shopTag}>营业中</Text>
          </View>
        </View>
      </View>

      <View className={styles.statsSection}>
        <View className={styles.statsGrid}>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{totalOrders}</Text>
            <Text className={styles.statLabel}>总订单</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue} style={{ color: '#F39C12' }}>{pendingOrders}</Text>
            <Text className={styles.statLabel}>进行中</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue} style={{ color: '#E74C3C' }}>{urgentOrders}</Text>
            <Text className={styles.statLabel}>急单</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue} style={{ color: lowStock > 0 ? '#E74C3C' : '#27AE60' }}>{lowStock}</Text>
            <Text className={styles.statLabel}>材料预警</Text>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.tabooCard}>
          <View className={styles.tabooHeader}>
            <View className={styles.tabooIcon}>⚠</View>
            <Text className={styles.tabooTitle}>习俗禁忌提示</Text>
          </View>
          <View className={styles.tabooList}>
            {taboos.slice(0, 4).map((t, idx) => (
              <View key={idx} className={styles.tabooItem}>
                <View className={styles.tabooDot} />
                <Text
                  className={styles.tabooText}
                  dangerouslySetInnerHTML={{ __html: t }}
                />
              </View>
            ))}
          </View>
        </View>
      </View>

      {menuGroups.map((group, gIdx) => (
        <View key={gIdx} className={styles.section}>
          <View className={styles.sectionCard}>
            <Text className={styles.sectionTitle}>{group.title}</Text>
            {group.items.map((item, iIdx) => (
              <View
                key={iIdx}
                className={styles.menuItem}
                onClick={item.onClick}
              >
                <View className={classnames(styles.menuIcon, styles[item.icon])}>
                  {item.icon === 'iconShop' && '店'}
                  {item.icon === 'iconStaff' && '师'}
                  {item.icon === 'iconData' && '数'}
                  {item.icon === 'iconTaboo' && '忌'}
                  {item.icon === 'iconBackup' && '备'}
                  {item.icon === 'iconAbout' && '关'}
                  {item.icon === 'iconFeedback' && '馈'}
                  {item.icon === 'iconSetting' && '设'}
                </View>
                <View className={styles.menuContent}>
                  <View style={{ display: 'flex', alignItems: 'center' }}>
                    <Text className={styles.menuTitle}>{item.name}</Text>
                    {item.badge && <Text className={styles.badge}>{item.badge}</Text>}
                  </View>
                  <Text className={styles.menuDesc}>{item.desc}</Text>
                </View>
                <Text className={styles.menuArrow}>›</Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default MinePage;
