<template>
  <view class="page-orders">
    <!-- 顶部导航 -->
    <view class="top-nav">
      <text class="nav-title">我的订单</text>
    </view>

    <!-- Tab 切换 -->
    <view class="tabs">
      <view
        v-for="tab in tabs"
        :key="tab.value"
        class="tab"
        :class="{ active: currentTab === tab.value }"
        @click="switchTab(tab.value)"
      >
        {{ tab.label }}
      </view>
    </view>

    <scroll-view class="content" scroll-y @scrolltolower="loadMore">
      <!-- 订单列表 -->
      <view v-if="filteredOrders.length > 0">
        <view
          v-for="order in filteredOrders"
          :key="order.id"
          class="order-card"
          @click="goDetail(order)"
        >
          <!-- 卡片头部 -->
          <view class="card-top">
            <text class="order-no num">#{{ order.no }}</text>
            <view class="status-badge" :class="order.status">{{ statusText[order.status] }}</view>
          </view>

          <!-- 服务信息 -->
          <view class="service-row">
            <view class="service-thumb" :style="{ background: order.bg }">{{ order.emoji }}</view>
            <view class="service-info">
              <text class="service-name">{{ order.serviceName }}</text>
              <text class="service-meta">📅 {{ order.date }} {{ order.time }}</text>
              <text class="service-meta">📍 {{ order.address }}</text>
            </view>
            <view class="order-price">
              <text class="price num">¥{{ order.price }}</text>
              <text class="price-label">已付</text>
            </view>
          </view>

          <!-- 卡片底部 -->
          <view class="card-bottom" v-if="order.status !== 'cancelled'">
            <view v-if="order.status === 'pending'" class="btns">
              <view class="btn btn-outline" @click.stop="cancelOrder(order)">取消订单</view>
              <view class="btn btn-primary" @click.stop="contactWorker(order)">联系师傅</view>
            </view>
            <view v-else-if="order.status === 'active'" class="btns">
              <view class="btn btn-primary" @click.stop="goTracking(order)">查看进度</view>
            </view>
            <view v-else-if="order.status === 'done'" class="btns">
              <view class="btn btn-outline" @click.stop="reOrder(order)">再次预约</view>
              <view class="btn btn-primary" @click.stop="rate(order)">去评价</view>
            </view>
          </view>
        </view>

        <!-- 加载更多 -->
        <view v-if="hasMore" class="load-more" @click="loadMore">
          <text>加载更多</text>
        </view>
      </view>

      <!-- 空状态 -->
      <view v-else class="empty-state">
        <text class="empty-icon">📋</text>
        <text class="empty-title">暂无{{ currentTab === 'all' ? '' : statusText[currentTab] }}订单</text>
        <text class="empty-sub">快去预约服务吧～</text>
        <view class="empty-btn" @click="goHome">去预约</view>
      </view>
    </scroll-view>

    <!-- TabBar -->
    <tab-bar :current="1" />
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import TabBar from '@/components/tab-bar.vue'

const tabs = [
  { label: '全部', value: 'all' },
  { label: '待服务', value: 'pending' },
  { label: '服务中', value: 'active' },
  { label: '已完成', value: 'done' }
]

const statusText = {
  all: '',
  pending: '待服务',
  active: '服务中',
  done: '已完成',
  cancelled: '已取消'
}

const currentTab = ref('all')
const hasMore = ref(false)

// 订单数据（演示）
const orders = ref([
  {
    id: 1,
    no: '20260417001',
    serviceName: '全屋深度保洁 · 4小时',
    date: '04-20',
    time: '09:00',
    address: '杭州市西湖区龙湖天街',
    price: 169,
    status: 'pending',
    emoji: '🧹',
    bg: 'linear-gradient(135deg, #FFE0CC, #FFD5B5)'
  },
  {
    id: 2,
    no: '20260415023',
    serviceName: '油烟机拆洗 · 附赠消杀',
    date: '04-17',
    time: '14:00',
    address: '杭州市滨江区星光大道',
    price: 99,
    status: 'active',
    emoji: '🔥',
    bg: 'linear-gradient(135deg, #E0F7FA, #B2EBF2)'
  },
  {
    id: 3,
    no: '20260410007',
    serviceName: '专业育婴师 · 陪护服务',
    date: '04-10',
    time: '全天',
    address: '杭州市上城区市民中心',
    price: 300,
    status: 'done',
    emoji: '👶',
    bg: 'linear-gradient(135deg, #FFF3E0, #FFE0CC)'
  },
  {
    id: 4,
    no: '20260405015',
    serviceName: '老人陪护 · 全天陪诊',
    date: '04-05',
    time: '全天',
    address: '杭州市拱墅区和睦医院',
    price: 220,
    status: 'done',
    emoji: '👵',
    bg: 'linear-gradient(135deg, #E3F2FD, #BBDEFB)'
  }
])

const filteredOrders = computed(() => {
  if (currentTab.value === 'all') return orders.value
  return orders.value.filter(o => o.status === currentTab.value)
})

function switchTab(tab) {
  currentTab.value = tab
}

function goDetail(order) {
  if (order.status === 'active') {
    goTracking(order)
  } else {
    uni.showToast({ title: '订单详情开发中', icon: 'none' })
  }
}

function goTracking(order) {
  uni.navigateTo({ url: `/pages/order-tracking/index?id=${order.id}` })
}

function cancelOrder(order) {
  uni.showModal({
    title: '确认取消',
    content: '确定要取消该订单吗？取消后将退款原路返回',
    success: (res) => {
      if (res.confirm) {
        order.status = 'cancelled'
        uni.showToast({ title: '订单已取消', icon: 'success' })
      }
    }
  })
}

function contactWorker(order) {
  uni.showToast({ title: '联系师傅：138****8888', icon: 'none' })
}

function reOrder(order) {
  uni.showToast({ title: '正在跳预约页...', icon: 'none' })
  setTimeout(() => uni.switchTab({ url: '/pages/home/index' }), 500)
}

function rate(order) {
  uni.showToast({ title: '评价功能开发中', icon: 'none' })
}

function goHome() {
  uni.switchTab({ url: '/pages/home/index' })
}

function loadMore() {
  // uni.showToast({ title: '没有更多了', icon: 'none' })
}

onMounted(() => {
  // getOrderList({ status: currentTab.value }).then(res => orders.value = res)
})
</script>

<style lang="scss" scoped>
.page-orders {
  min-height: 100vh;
  background: var(--background);
}

.top-nav {
  height: 44px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid var(--divider);
}

.nav-title { font-size: 17px; font-weight: 700; color: var(--secondary); }

.tabs {
  display: flex;
  background: #fff;
  border-bottom: 1px solid var(--divider);
}

.tab {
  flex: 1;
  text-align: center;
  padding: 12px 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--muted);
  cursor: pointer;
  position: relative;
  transition: color 0.2s;
  &.active { color: var(--primary); }
  &.active::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 50%;
    transform: translateX(-50%);
    width: 24px;
    height: 3px;
    background: var(--primary);
    border-radius: 2px;
  }
}

.content {
  height: calc(100vh - 44px - 48px - 70px);
  padding-top: 8px;
}

.order-card {
  background: var(--surface);
  border-radius: var(--radius-lg);
  margin: 10px 16px;
  padding: 14px;
  box-shadow: var(--shadow-sm);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.order-no { font-size: 12px; color: var(--muted); }

.status-badge {
  font-size: 12px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 20px;
  &.pending { background: #FFF3E0; color: var(--primary); }
  &.active { background: #E3F2FD; color: var(--blue); }
  &.done { background: #E8F5E9; color: var(--accent); }
  &.cancelled { background: #F5F5F5; color: var(--muted); }
}

.service-row {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 10px;
}

.service-thumb {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  flex-shrink: 0;
}

.service-info { flex: 1; }
.service-name { font-size: 13px; font-weight: 600; color: var(--secondary); display: block; margin-bottom: 4px; }
.service-meta { font-size: 11px; color: var(--muted); display: block; margin-bottom: 2px; }

.order-price { text-align: right; }
.price { font-size: 16px; font-weight: 700; color: var(--primary); display: block; }
.price-label { font-size: 10px; color: var(--muted); display: block; }

.card-bottom {
  border-top: 1px solid var(--divider);
  padding-top: 10px;
  display: flex;
  justify-content: flex-end;
}

.btns {
  display: flex;
  gap: 8px;
}

.btn {
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  font-family: inherit;
}

.btn-outline {
  background: transparent;
  border: 1px solid var(--divider);
  color: var(--muted);
}

.btn-primary {
  background: var(--primary);
  color: #fff;
}

.load-more {
  text-align: center;
  padding: 16px;
  font-size: 13px;
  color: var(--muted);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 0;
  gap: 8px;
}

.empty-icon { font-size: 60px; margin-bottom: 8px; }
.empty-title { font-size: 16px; font-weight: 600; color: var(--secondary); }
.empty-sub { font-size: 13px; color: var(--muted); margin-bottom: 12px; }

.empty-btn {
  background: var(--primary);
  color: #fff;
  padding: 10px 32px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
}
</style>
