<template>
  <view class="page-mine">
    <!-- 顶部卡片 -->
    <view class="mine-header">
      <view class="profile-row">
        <view class="avatar">{{ userInfo.avatar || '👤' }}</view>
        <view class="profile-info">
          <text class="nickname">{{ userInfo.nickname || '未登录' }}</text>
          <view class="vip-badge" v-if="userInfo.vip_level > 0">
            <text>⭐ 黄金会员</text>
          </view>
          <text class="points-row" v-else>登录后享更多权益</text>
        </view>
        <view class="settings-btn" @click="goSettings">⚙️</view>
      </view>
    </view>

    <!-- 统计卡片 -->
    <view class="stats-card">
      <view class="stat-item" @click="goOrders('pending')">
        <text class="stat-num num">{{ stats.orderCount }}</text>
        <text class="stat-label">订单数</text>
      </view>
      <view class="stat-divider" />
      <view class="stat-item" @click="goCoupons">
        <text class="stat-num num">{{ stats.couponCount }}</text>
        <text class="stat-label">优惠券</text>
      </view>
      <view class="stat-divider" />
      <view class="stat-item">
        <text class="stat-num num">{{ stats.points }}</text>
        <text class="stat-label">积分</text>
      </view>
      <view class="stat-divider" />
      <view class="stat-item" @click="goFavorites">
        <text class="stat-num num">{{ stats.favCount }}</text>
        <text class="stat-label">收藏</text>
      </view>
    </view>

    <!-- 订单入口 -->
    <view class="orders-section" @click="goOrders('all')">
      <view class="section-header">
        <text class="section-title">我的订单</text>
        <text class="section-more">全部订单 ›</text>
      </view>
      <view class="orders-grid">
        <view class="order-item" @click.stop="goOrders('pending')">
          <view class="order-icon">📋</view>
          <text class="order-label">待服务</text>
          <view class="order-badge" v-if="stats.pendingCount > 0">{{ stats.pendingCount }}</view>
        </view>
        <view class="order-item" @click.stop="goOrders('active')">
          <view class="order-icon">🚗</view>
          <text class="order-label">服务中</text>
          <view class="order-badge" v-if="stats.activeCount > 0">{{ stats.activeCount }}</view>
        </view>
        <view class="order-item" @click.stop="goOrders('done')">
          <view class="order-icon">✅</view>
          <text class="order-label">已完成</text>
        </view>
        <view class="order-item" @click.stop="goRateList">
          <view class="order-icon">⭐</view>
          <text class="order-label">待评价</text>
          <view class="order-badge" v-if="stats.rateCount > 0">{{ stats.rateCount }}</view>
        </view>
      </view>
    </view>

    <!-- 功能菜单 -->
    <view class="menu-section">
      <view class="menu-title">常用功能</view>
      <view class="menu-grid">
        <view v-for="item in menuItems" :key="item.label" class="menu-item" @click="goMenu(item)">
          <view class="menu-icon">{{ item.icon }}</view>
          <text class="menu-label">{{ item.label }}</text>
          <view class="menu-badge" v-if="item.badge">{{ item.badge }}</view>
        </view>
      </view>
    </view>

    <!-- 其他功能 -->
    <view class="other-section">
      <view v-for="item in otherItems" :key="item.label" class="other-item" @click="goMenu(item)">
        <view class="other-left">
          <text class="other-icon">{{ item.icon }}</text>
          <text class="other-label">{{ item.label }}</text>
        </view>
        <text class="other-arrow">›</text>
      </view>
    </view>

    <!-- 退出登录 -->
    <view class="logout-btn" @click="logout" v-if="isLoggedIn">
      退出登录
    </view>

    <!-- TabBar -->
    <tab-bar :current="3" />
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'
import TabBar from '@/components/tab-bar.vue'

const isLoggedIn = ref(false)

const userInfo = reactive({
  nickname: '吴成成',
  avatar: '👤',
  vip_level: 1,
  points: 1280
})

const stats = reactive({
  orderCount: 5,
  couponCount: 3,
  points: 1280,
  favCount: 8,
  pendingCount: 1,
  activeCount: 1,
  rateCount: 1
})

const menuItems = [
  { label: '推广中心', icon: '💰', route: '/pages/mine/distribution/index', badge: '推荐' },
  { label: '我的收藏', icon: '❤️', route: '/pages/mine/favorites' },
  { label: '地址管理', icon: '📍', route: '/pages/mine/address' },
  { label: '优惠券', icon: '🎟', route: '/pages/mine/coupons', badge: '3' },
  { label: '发票管理', icon: '🧾', route: '/pages/mine/invoice' },
  { label: '我的评价', icon: '⭐', route: '/pages/mine/rate' },
  { label: '会员中心', icon: '👑', route: '/pages/mine/vip' },
  { label: '消息通知', icon: '🔔', route: '/pages/mine/message', badge: '3' }
]

const otherItems = [
  { label: '帮助中心', icon: '❓', action: 'help' },
  { label: '关于我们', icon: 'ℹ️', route: '/pages/mine/about' },
  { label: '设置', icon: '⚙️', action: 'settings' }
]

function goOrders(status) {
  uni.navigateTo({ url: '/pages/orders/index' })
}

function goCoupons() { uni.showToast({ title: '优惠券页开发中', icon: 'none' }) }
function goFavorites() { uni.showToast({ title: '收藏页开发中', icon: 'none' }) }
function goRateList() { uni.showToast({ title: '评价页开发中', icon: 'none' }) }
function goSettings() { uni.showToast({ title: '设置页开发中', icon: 'none' }) }

function goMenu(item) {
  if (item.route) {
    uni.navigateTo({ url: item.route })
  } else if (item.action === 'service') {
    uni.makePhoneCall({ phoneNumber: '4008888888' })
  } else {
    uni.showToast({ title: `${item.label}开发中`, icon: 'none' })
  }
}

function logout() {
  uni.showModal({
    title: '确认退出',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        isLoggedIn.value = false
        uni.showToast({ title: '已退出登录', icon: 'success' })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.page-mine {
  min-height: 100vh;
  background: var(--background);
  padding-bottom: 80px;
}

.mine-header {
  background: linear-gradient(165deg, #FF9A5C, #FF7C3A);
  padding: 20px 16px 30px;
  position: relative; overflow: hidden;
  &::before { content: ''; position: absolute; top: -80px; right: -80px; width: 250px; height: 250px; border-radius: 50%; background: rgba(255,255,255,0.06); }
}

.profile-row {
  display: flex; align-items: center; gap: 14px; position: relative; z-index: 2;
}

.avatar {
  width: 60px; height: 60px; border-radius: 50%;
  background: rgba(255,255,255,0.25); border: 2px solid rgba(255,255,255,0.5);
  display: flex; align-items: center; justify-content: center;
  font-size: 30px; flex-shrink: 0;
}

.profile-info { flex: 1; }
.nickname { font-size: 18px; font-weight: 700; color: #fff; display: block; margin-bottom: 4px; }

.vip-badge {
  display: inline-flex; align-items: center; gap: 4px;
  background: rgba(255,215,0,0.3); color: #FFE066;
  font-size: 11px; padding: 2px 8px; border-radius: 20px; font-weight: 600;
}

.points-row { font-size: 12px; color: rgba(255,255,255,0.7); }

.settings-btn { font-size: 20px; }

.stats-card {
  display: flex; background: #fff; border-radius: var(--radius-md);
  margin: -16px 16px 0; padding: 16px 8px;
  position: relative; z-index: 3; box-shadow: var(--shadow-md);
}

.stat-item {
  flex: 1; text-align: center; cursor: pointer;
  &:not(:last-child) { border-right: 1px solid var(--divider); }
}

.stat-num { font-size: 20px; font-weight: 700; color: var(--primary); display: block; }
.stat-label { font-size: 11px; color: var(--muted); display: block; margin-top: 2px; }

.orders-section {
  margin: 16px 16px 0; background: var(--surface); border-radius: var(--radius-lg); overflow: hidden;
}

.section-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 14px 14px 10px;
}

.section-title { font-size: 14px; font-weight: 700; color: var(--secondary); }
.section-more { font-size: 12px; color: var(--muted); }

.orders-grid {
  display: grid; grid-template-columns: repeat(4, 1fr);
  padding: 0 14px 14px; gap: 8px;
}

.order-item {
  display: flex; flex-direction: column; align-items: center; gap: 4px;
  position: relative; cursor: pointer;
}

.order-icon { font-size: 24px; }
.order-label { font-size: 11px; color: var(--secondary); }

.order-badge {
  position: absolute; top: -4px; right: 12px;
  background: var(--primary); color: #fff; font-size: 9px;
  min-width: 16px; height: 16px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; padding: 0 4px;
}

.menu-section {
  margin: 12px 16px 0; background: var(--surface); border-radius: var(--radius-lg); overflow: hidden;
}

.menu-title {
  font-size: 13px; font-weight: 700; color: var(--secondary);
  padding: 14px 14px 10px;
}

.menu-grid {
  display: grid; grid-template-columns: repeat(4, 1fr);
  padding: 0 14px 14px; gap: 12px;
}

.menu-item {
  display: flex; flex-direction: column; align-items: center; gap: 5px;
  cursor: pointer; position: relative;
}

.menu-icon { font-size: 24px; }
.menu-label { font-size: 11px; color: var(--secondary); font-weight: 500; text-align: center; }
.menu-badge {
  position: absolute; top: -2px; right: 8px;
  background: var(--danger); color: #fff; font-size: 9px;
  min-width: 14px; height: 14px; border-radius: 7px;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; padding: 0 3px;
}

.other-section {
  margin: 12px 16px; background: var(--surface); border-radius: var(--radius-lg); overflow: hidden;
}

.other-item {
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px; border-bottom: 1px solid var(--divider);
  cursor: pointer;
  &:last-child { border-bottom: none; }
}

.other-left { display: flex; align-items: center; gap: 10px; }
.other-icon { font-size: 18px; }
.other-label { font-size: 14px; color: var(--secondary); font-weight: 500; }
.other-arrow { color: var(--muted); font-size: 16px; }

.logout-btn {
  margin: 20px 16px; background: var(--surface);
  border-radius: var(--radius-lg); padding: 14px;
  text-align: center; font-size: 14px; color: var(--danger);
  font-weight: 600; cursor: pointer;
}
</style>
