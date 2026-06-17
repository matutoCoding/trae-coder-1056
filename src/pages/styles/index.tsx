import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, Input } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import StyleCard from '@/components/StyleCard';
import { styleList, styleCategories } from '@/data/styles';
import { StyleItem } from '@/types';

const StylesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchText, setSearchText] = useState('');

  const filteredStyles = useMemo(() => {
    let result = styleList;
    if (activeCategory !== 'all') {
      result = result.filter(item => item.category === activeCategory);
    }
    if (searchText.trim()) {
      const keyword = searchText.trim().toLowerCase();
      result = result.filter(item =>
        item.name.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword) ||
        item.tags.some(tag => tag.toLowerCase().includes(keyword))
      );
    }
    return result;
  }, [activeCategory, searchText]);

  const hotStyles = useMemo(() => styleList.filter(item => item.isHot).slice(0, 4), []);
  const newStyles = useMemo(() => styleList.filter(item => item.isNew).slice(0, 4), []);

  const handleStyleClick = (item: StyleItem) => {
    Taro.showToast({ title: `查看「${item.name}」详情`, icon: 'none' });
  };

  const handleQuickEntry = (type: string) => {
    switch (type) {
      case 'lingwu':
        Taro.showToast({ title: '灵屋金山定制专区', icon: 'none' });
        break;
      case 'xiandai':
        setActiveCategory('modern');
        break;
      case 'chuantong':
        setActiveCategory('traditional');
        break;
      case 'dingzhi':
        setActiveCategory('custom');
        break;
    }
  };

  return (
    <ScrollView scrollY className={styles.pageContainer} refresherEnabled>
      <View className={styles.header}>
        <Text className={styles.title}>纸扎款式库</Text>
        <Text className={styles.subtitle}>传统工艺 · 现代定制 · 匠心传承</Text>
        <View className={styles.searchBar}>
          <Text className={styles.searchIcon}>🔍</Text>
          <Input
            className={styles.searchInput}
            placeholder="搜索款式、材料..."
            placeholderClass="input-placeholder"
            value={searchText}
            onInput={(e) => setSearchText(e.detail.value)}
          />
        </View>
      </View>

      <ScrollView scrollX className={styles.categoryTabs}>
        {styleCategories.map((cat) => (
          <View
            key={cat.key}
            className={classnames(styles.tabItem, activeCategory === cat.key && styles.active)}
            onClick={() => setActiveCategory(cat.key)}
          >
            {cat.name}
          </View>
        ))}
      </ScrollView>

      <View className={styles.quickEntry}>
        <View className={styles.entryGrid}>
          <View className={styles.entryItem} onClick={() => handleQuickEntry('lingwu')}>
            <View className={classnames(styles.entryIcon, styles.icon1)}>屋</View>
            <Text className={styles.entryText}>灵屋金山</Text>
          </View>
          <View className={styles.entryItem} onClick={() => handleQuickEntry('chuantong')}>
            <View className={classnames(styles.entryIcon, styles.icon2)}>典</View>
            <Text className={styles.entryText}>传统款式</Text>
          </View>
          <View className={styles.entryItem} onClick={() => handleQuickEntry('xiandai')}>
            <View className={classnames(styles.entryIcon, styles.icon3)}>车</View>
            <Text className={styles.entryText}>现代款式</Text>
          </View>
          <View className={styles.entryItem} onClick={() => handleQuickEntry('dingzhi')}>
            <View className={classnames(styles.entryIcon, styles.icon4)}>✎</View>
            <Text className={styles.entryText}>来图定制</Text>
          </View>
        </View>
      </View>

      {!searchText && activeCategory === 'all' && hotStyles.length > 0 && (
        <View className={styles.styleSection}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>热销推荐</Text>
          </View>
          <View className={styles.styleGrid}>
            {hotStyles.map(item => (
              <StyleCard
                key={`hot-${item.id}`}
                data={item}
                onClick={() => handleStyleClick(item)}
              />
            ))}
          </View>
        </View>
      )}

      {!searchText && activeCategory === 'all' && newStyles.length > 0 && (
        <View className={styles.styleSection} style={{ marginTop: 48 }}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>新品上架</Text>
          </View>
          <View className={styles.styleGrid}>
            {newStyles.map(item => (
              <StyleCard
                key={`new-${item.id}`}
                data={item}
                onClick={() => handleStyleClick(item)}
              />
            ))}
          </View>
        </View>
      )}

      <View className={styles.styleSection} style={{ marginTop: 48 }}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>
            {searchText ? '搜索结果' : styleCategories.find(c => c.key === activeCategory)?.name}
          </Text>
          <Text className={styles.sectionMore}>共 {filteredStyles.length} 款</Text>
        </View>
        {filteredStyles.length > 0 ? (
          <View className={styles.styleGrid}>
            {filteredStyles.map(item => (
              <StyleCard
                key={item.id}
                data={item}
                onClick={() => handleStyleClick(item)}
              />
            ))}
          </View>
        ) : (
          <View className={styles.emptyState}>
            <Text className={styles.emptyIcon}>📦</Text>
            <Text className={styles.emptyText}>暂无相关款式</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default StylesPage;
