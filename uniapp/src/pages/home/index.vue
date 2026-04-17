<template>
  <view class="page-home">
    <!-- 状态栏占位 -->
    <view class="status-bar" />

    <!-- 顶部区域 -->
    <view class="home-header" :class="{ scrolled: isScrolled }">
      <view class="header-top">
        <view class="location" @click="chooseLocation">
          <text class="icon">📍</text>
          <text class="city">{{ location }}</text>
          <text class="arrow">▼</text>
        </view>
        <view class="header-actions">
          <view class="action-btn" @click="goSearch">
            <text>🔍</text>
          </view>
          <view class="action-btn msg-btn" @click="goMessage">
            <text>💬</text>
            <view class="notif-dot" v-if="unreadCount > 0" />
          </view>
        </view>
      </view>
      <view class="header-search" @click="goSearch">
        <view class="search-box">
          <text class="icon">🔍</text>
          <text class="placeholder">搜索保洁/保姆/清洗...</text>
        </view>
      </view>
    </view>

    <!-- 内容区域 -->
    <scroll-view
      class="content"
      scroll-y
      :scroll-top="scrollTop"
      @scroll="onScroll"
    >
      <!-- Banner 轮播 -->
      <view class="banner-section">
        <swiper class="banner-swiper" :autoplay="true" :interval="3000" :circular="true" @change="onBannerChange">
          <swiper-item v-for="(banner, i) in banners" :key="i" @click="onBannerClick(banner)">
            <view class="banner-card" :style="{ background: banner.bg }">
              <view class="banner-tag">{{ banner.tag }}</view>
              <view class="banner-title">{{ banner.title }}</view>
              <view class="banner-sub">{{ banner.sub }}</view>
            </view>
          </swiper-item>
        </swiper>
        <view class="banner-dots">
          <view
            v-for="(_, i) in banners"
            :key="i"
            class="dot"
            :class="{ active: bannerIndex === i }"
          />
        </view>
      </view>

      <!-- 服务分类 -->
      <view class="category-section">
        <view class="section-header">
          <text class="title">热门服务</text>
          <text class="more" @click="goCategory">全部服务 ›</text>
        </view>
        <view class="category-grid">
          <view
            v-for="cat in categories"
            :key="cat.id"
            class="category-card"
            @click="goCategoryService(cat)"
          >
            <view class="cat-icon" :style="{ background: cat.bg }">{{ cat.emoji }}</view>
            <text class="cat-name">{{ cat.name }}</text>
            <text class="cat-count">{{ cat.count }}单/月</text>
          </view>
        </view>
      </view>

      <!-- 热门推荐 -->
      <view class="popular-section">
        <view class="section-header">
          <text class="title">热门推荐</text>
          <text class="more" @click="goMoreServices">查看更多 ›</text>
        </view>
        <scroll-view class="popular-scroll" scroll-x :show-scrollbar="false">
          <view
            v-for="item in hotServices"
            :key="item.id"
            class="popular-card"
            @click="goServiceDetail(item)"
          >
            <view class="popular-img" :style="{ background: item.bg }">{{ item.emoji }}</view>
            <view class="popular-info">
              <text class="popular-name">{{ item.name }}</text>
              <view class="popular-bottom">
                <text class="price num">¥{{ item.price }}</text>
                <text class="sold">已售 {{ item.sold }}</text>
              </view>
            </view>
          </view>
        </scroll-view>
      </view>

      <!-- 金牌师傅 -->
      <view class="masters-section">
        <view class="section-header">
          <text class="title">金牌师傅</text>
          <text class="more" @click="goMoreWorkers">查看全部 ›</text>
        </view>
        <scroll-view class="masters-scroll" scroll-x :show-scrollbar="false">
          <view v-for="worker in workers" :key="worker.id" class="master-item">
            <view class="master-avatar">{{ worker.emoji }}</view>
            <text class="master-name">{{ worker.name }}</text>
            <text class="master-stars">★★★★★</text>
          </view>
        </scroll-view>
      </view>

      <!-- 邀请横幅 -->
      <view class="promo-banner" @click="goInvite">
        <view class="promo-text">
          <text class="h">🎁 邀请好友各得30元</text>
          <text class="p">新用户首单立减，再返10%佣金</text>
        </view>
        <view class="promo-btn">立即邀请</view>
      </view>

      <!-- 底部占位 -->
      <view class="bottom-pad" />
    </scroll-view>

    <!-- TabBar -->
    <tab-bar :current="0" />
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getCategories, getHotServices } from '@/api/service'
import TabBar from '@/components/tab-bar.vue'

// 定位
const location = ref('杭州·西湖区')
const isScrolled = ref(false)
const scrollTop = ref(0)
const bannerIndex = ref(0)
const unreadCount = ref(2)

// Banner 数据
const banners = ref([
  { id: 1, tag: '限时特惠', title: '春季大促', sub: '全场服务8折起 · 专业团队上门', bg: 'linear-gradient(135deg, #FF9A5C 0%, #FF6B35 100%)' },
  { id: 2, tag: '金牌月嫂', title: '育儿嫂严选', sub: '持证上岗 · 100%背调审核', bg: 'linear-gradient(135deg, #A8E6CF 0%, #56C596 100%)' },
  { id: 3, tag: '深度保洁', title: '新客首单立减50', sub: '全屋深度精洗 · 90天质保', bg: 'linear-gradient(135deg, #74B9FF 0%, #0984E3 100%)' }
])

// 分类数据
const categories = ref([
  { id: 1, name: '日常保洁', emoji: '🧹', bg: '#FFF3E0', count: 326 },
  { id: 2, name: '月嫂育儿', emoji: '👶', bg: '#E8F5E9', count: 198 },
  { id: 3, name: '老人陪护', emoji: '👵', bg: '#E3F2FD', count: 156 },
  { id: 4, name: '洗衣收纳', emoji: '🧺', bg: '#F3E5F5', count: 243 },
  { id: 5, name: '家电清洗', emoji: '🔧', bg: '#E0F7FA', count: 412 },
  { id: 6, name: '软装养护', emoji: '🏠', bg: '#FFF8E1', count: 89 }
])

// 热门服务
const hotServices = ref([
  { id: 1, name: '全屋深度保洁 · 4小时精洗', price: 189, sold: '2.3万', emoji: '🧹', bg: 'linear-gradient(135deg, #FFE0CC, #FFD5B5)' },
  { id: 2, name: '专业育婴师 · 持证上岗', price: 150, sold: '8千', emoji: '👶', bg: 'linear-gradient(135deg, #E8F5E9, #C8E6C9)', unit: '/小时' },
  { id: 3, name: '油烟机拆洗 · 附赠消杀', price: 99, sold: '5.1万', emoji: '🔥', bg: 'linear-gradient(135deg, #E0F7FA, #B2EBF2)' },
  { id: 4, name: '全天老人陪护 · 医院陪诊', price: 220, sold: '3千', emoji: '👵', bg: 'linear-gradient(135deg, #E3F2FD, #BBDEFB)', unit: '/天' }
])

// 金牌师傅
const workers = ref([
  { id: 1, name: '李师傅', emoji: '🧑‍🔧' },
  { id: 2, name: '王阿姨', emoji: '👩‍🔧' },
  { id: 3, name: '张师傅', emoji: '🧑‍🔧' },
  { id: 4, name: '刘阿姨', emoji: '👩‍🔧' },
  { id: 5, name: '陈师傅', emoji: '🧑‍🔧' }
])

function onScroll(e) {
  isScrolled.value = e.detail.scrollTop > 50
}

function onBannerChange(e) {
  bannerIndex.value = e.detail.current
}

function goSearch() {
  uni.navigateTo({ url: '/pages/search/index' })
}

function goMessage() {
  uni.navigateTo({ url: '/pages/messages/index' })
}

function goCategory() {
  uni.switchTab({ url: '/pages/category/index' })
}

function goCategoryService(cat) {
  uni.navigateTo({ url: `/pages/category/service-list?catId=${cat.id}&name=${cat.name}` })
}

function goServiceDetail(item) {
  uni.navigateTo({ url: `/pages/service/index?id=${item.id}` })
}

function goMoreServices() {
  uni.navigateTo({ url: '/pages/search/index' })
}

function goMoreWorkers() {
  uni.showToast({ title: '师傅列表开发中', icon: 'none' })
}

function goInvite() {
  uni.showToast({ title: '邀请功能开发中', icon: 'none' })
}

function chooseLocation() {
  uni.showToast({ title: '切换地址开发中', icon: 'none' })
}

onMounted(() => {
  // 可在这里加载真实数据
  // getCategories().then(res => categories.value = res)
  // getHotServices().then(res => hotServices.value = res)
})
</script>

<style lang="scss" scoped>
.page-home {
  min-height: 100vh;
  background: var(--background);
}

.status-bar {
  height: 44px;
}

.home-header {
  position: sticky;
  top: 0;
  z-index: 50;
  padding: 0 16px 16px;
  background: linear-gradient(165deg, #FF9A5C 0%, #FF7C3A 60%);
  transition: background 0.3s;
  &.scrolled {
    background: var(--primary);
  }
}

.header-top {
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.location {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #fff;
  font-size: 13px;
  .city { font-weight: 600; }
  .arrow { font-size: 9px; opacity: 0.7; }
}

.header-actions {
  display: flex;
  gap: 10px;
}

.action-btn {
  width: 32px;
  height: 32px;
  background: rgba(255,255,255,0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

.msg-btn {
  position: relative;
}

.notif-dot {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 8px;
  height: 8px;
  background: #FF3B3B;
  border-radius: 50%;
  border: 2px solid #FF9A5C;
}

.search-box {
  background: #fff;
  border-radius: 20px;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  .icon { color: var(--muted); font-size: 14px; }
  .placeholder { font-size: 14px; color: var(--muted); }
}

.content {
  height: calc(100vh - 44px - 70px);
}

// Banner
.banner-section {
  padding: 16px 16px 0;
  position: relative;
}

.banner-swiper {
  border-radius: 12px;
  overflow: hidden;
  height: 160px;
}

.banner-card {
  width: 100%;
  height: 160px;
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.banner-tag {
  background: rgba(255,255,255,0.25);
  color: #fff;
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 20px;
  width: fit-content;
  margin-bottom: 8px;
  font-weight: 500;
}

.banner-title {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  line-height: 1.3;
}

.banner-sub {
  font-size: 12px;
  color: rgba(255,255,255,0.85);
  margin-top: 4px;
}

.banner-dots {
  position: absolute;
  bottom: 26px;
  right: 28px;
  display: flex;
  gap: 5px;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255,255,255,0.5);
  transition: all 0.3s;
  &.active {
    width: 18px;
    border-radius: 3px;
    background: #fff;
  }
}

// Category
.category-section {
  padding: 20px 16px 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
  .title { font-size: 16px; font-weight: 700; color: var(--secondary); }
  .more { font-size: 12px; color: var(--muted); }
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.category-card {
  background: var(--surface);
  border-radius: var(--radius-md);
  padding: 14px 8px;
  text-align: center;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.cat-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-bottom: 4px;
}

.cat-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--secondary);
}

.cat-count {
  font-size: 10px;
  color: var(--muted);
}

// Popular
.popular-section { padding: 20px 0 0; }

.popular-scroll {
  display: flex;
  gap: 12px;
  padding: 0 16px;
  white-space: nowrap;
}

.popular-card {
  min-width: 160px;
  max-width: 160px;
  background: var(--surface);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  display: inline-block;
}

.popular-img {
  width: 100%;
  height: 110px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
}

.popular-info {
  padding: 10px 10px 12px;
}

.popular-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--secondary);
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 6px;
}

.popular-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price { color: var(--primary); font-size: 14px; font-weight: 700; }
.sold { font-size: 10px; color: var(--muted); }

// Masters
.masters-section { padding: 20px 0 0; }

.masters-scroll {
  display: flex;
  gap: 14px;
  padding: 0 16px;
  white-space: nowrap;
}

.master-item {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 64px;
}

.master-avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FFE0CC, #FFCDB2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  border: 2px solid var(--primary-light);
}

.master-name { font-size: 11px; color: var(--secondary); font-weight: 500; }
.master-stars { font-size: 10px; color: #FFB800; }

// Promo
.promo-banner {
  margin: 20px 16px 0;
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  border-radius: var(--radius-md);
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    top: -30px;
    right: -30px;
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: rgba(255,255,255,0.1);
  }
}

.promo-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
  .h { color: #fff; font-size: 15px; font-weight: 700; }
  .p { color: rgba(255,255,255,0.85); font-size: 12px; }
}

.promo-btn {
  background: #fff;
  color: var(--primary);
  font-size: 12px;
  font-weight: 700;
  padding: 7px 16px;
  border-radius: 20px;
  white-space: nowrap;
}

.bottom-pad { height: 80px; }
</style>
