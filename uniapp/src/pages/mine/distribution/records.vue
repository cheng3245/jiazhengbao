<template>
  <view class="page-records">
    <view class="records-header">
      <text class="back-btn" @click="goBack">←</text>
      <text class="header-title">佣金明细</text>
      <text class="header-filter" @click="showFilter = true">筛选 ›</text>
    </view>

    <!-- Tab -->
    <view class="records-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.value"
        class="rec-tab"
        :class="{ active: currentTab === tab.value }"
        @click="switchTab(tab.value)"
      >
        {{ tab.label }}
        <view class="tab-badge" v-if="tab.badge > 0">{{ tab.badge }}</view>
      </view>
    </view>

    <!-- 汇总 -->
    <view class="summary-bar">
      <view class="sum-item">
        <text class="sum-num num">¥{{ summary.total }}</text>
        <text class="sum-label">累计佣金</text>
      </view>
      <view class="sum-divider" />
      <view class="sum-item">
        <text class="sum-num num">¥{{ summary.available }}</text>
        <text class="sum-label">可提现</text>
      </view>
      <view class="sum-divider" />
      <view class="sum-item">
        <text class="sum-num num">¥{{ summary.withdrawn }}</text>
        <text class="sum-label">已提现</text>
      </view>
    </view>

    <scroll-view class="content" scroll-y @scrolltolower="loadMore">
      <view class="records-list">
        <view
          v-for="record in records"
          :key="record.id"
          class="record-card"
          :class="record.status"
        >
          <!-- 左侧信息 -->
          <view class="rc-left">
            <view class="rc-level-tag" :class="'level' + record.level">
              {{ record.level_name }}
            </view>
            <text class="rc-user">{{ record.user_name }}</text>
            <text class="rc-service">{{ record.service_name }}</text>
            <text class="rc-time">{{ formatTime(record.created_at) }}</text>
          </view>

          <!-- 右侧金额 -->
          <view class="rc-right">
            <text class="rc-amount num">+¥{{ record.amount }}</text>
            <text class="rc-status" :class="record.status">
              {{ statusText[record.status] }}
            </text>
            <text class="rc-order">订单¥{{ record.order_amount }}</text>
          </view>
        </view>
      </view>

      <view class="load-more" v-if="hasMore" @click="loadMore">
        <text>加载更多</text>
      </view>
      <view class="no-more" v-else-if="records.length > 0">
        <text>— 已展示全部记录 —</text>
      </view>
      <view class="empty-records" v-else>
        <text class="empty-icon">💰</text>
        <text class="empty-title">暂无佣金记录</text>
        <text class="empty-sub">邀请好友下单即可获得佣金</text>
        <view class="empty-btn" @click="goDist">去推广 ›</view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'

const currentTab = ref('all')
const hasMore = ref(false)

const tabs = [
  { label: '全部', value: 'all', badge: 0 },
  { label: '一级佣金', value: 'level1', badge: 0 },
  { label: '二级佣金', value: 'level2', badge: 0 }
]

const statusText = {
  available: '可提现',
  withdrawn: '已到账',
  pending: '处理中'
}

const summary = reactive({ total: 68.85, available: 23.85, withdrawn: 45.00 })

const records = ref([
  {
    id: 'cm1', order_id: 'ORD2026041501', level: 1, level_name: '一级佣金',
    user_name: '张女士', service_name: '全屋深度保洁', order_amount: 189,
    rate: 10, amount: 18.90, status: 'available',
    created_at: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'cm2', order_id: 'ORD2026041002', level: 2, level_name: '二级佣金',
    user_name: '王先生', service_name: '油烟机拆洗', order_amount: 99,
    rate: 5, amount: 4.95, status: 'available',
    created_at: new Date(Date.now() - 7 * 86400000).toISOString()
  },
  {
    id: 'cm3', order_id: 'ORD2026040503', level: 1, level_name: '一级佣金',
    user_name: '李女士', service_name: '专业育婴师', order_amount: 450,
    rate: 10, amount: 45.00, status: 'withdrawn',
    created_at: new Date(Date.now() - 14 * 86400000).toISOString()
  }
])

function formatTime(time) {
  const d = new Date(time)
  return `${d.getMonth()+1}-${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`
}

function switchTab(tab) {
  currentTab.value = tab
  // 真实场景：调用 API 筛选
  uni.showLoading({ title: '加载中...', mask: true })
  setTimeout(() => uni.hideLoading(), 300)
}

function loadMore() {
  if (!hasMore.value) hasMore.value = true
}

function goBack() { uni.navigateBack() }
function goDist() { uni.navigateBack() }
</script>

<style lang="scss" scoped>
.page-records { min-height: 100vh; background: var(--background); }

.records-header {
  height: 44px; background: #fff; display: flex; align-items: center;
  padding: 0 16px; border-bottom: 1px solid var(--divider); position: sticky; top: 0; z-index: 100;
}
.back-btn { font-size: 18px; cursor: pointer; }
.header-title { flex: 1; text-align: center; font-size: 17px; font-weight: 700; color: var(--secondary); }
.header-filter { font-size: 13px; color: var(--primary); font-weight: 600; cursor: pointer; }

.records-tabs {
  background: #fff; display: flex; padding: 0 16px;
  border-bottom: 1px solid var(--divider);
}
.rec-tab {
  padding: 12px 16px; font-size: 14px; font-weight: 600; color: var(--muted);
  position: relative; cursor: pointer; white-space: nowrap; transition: color 0.2s;
  &.active { color: var(--primary); }
  &.active::after { content: ''; position: absolute; bottom: 0; left: 16px; right: 16px; height: 2px; background: var(--primary); border-radius: 1px; }
}
.tab-badge { display: inline-block; background: var(--primary); color: #fff; font-size: 9px; min-width: 14px; height: 14px; border-radius: 7px; text-align: center; line-height: 14px; padding: 0 3px; vertical-align: middle; margin-left: 4px; }

.summary-bar {
  background: var(--surface); display: flex; justify-content: space-around;
  padding: 14px 16px; border-bottom: 1px solid var(--divider);
}
.sum-item { text-align: center; }
.sum-num { font-size: 18px; font-weight: 700; color: var(--secondary); display: block; }
.sum-label { font-size: 11px; color: var(--muted); display: block; margin-top: 2px; }
.sum-divider { width: 1px; background: var(--divider); }

.content { height: calc(100vh - 88px - 76px); }

.records-list { padding: 12px 16px; }

.record-card {
  background: var(--surface); border-radius: var(--radius-lg);
  padding: 14px; margin-bottom: 10px; box-shadow: var(--shadow-sm);
  display: flex; justify-content: space-between; align-items: center;
  border-left: 3px solid transparent;
  &.available { border-left-color: var(--primary); }
  &.withdrawn { border-left-color: var(--accent); opacity: 0.75; }
}

.rc-left { flex: 1; }
.rc-level-tag {
  display: inline-block; font-size: 10px; font-weight: 700; padding: 2px 8px;
  border-radius: 8px; margin-bottom: 4px;
  &.level1 { background: rgba(255,140,66,0.1); color: var(--primary); }
  &.level2 { background: rgba(180,100,255,0.1); color: #B464FF; }
}
.rc-user { font-size: 14px; font-weight: 700; color: var(--secondary); display: block; margin-bottom: 2px; }
.rc-service { font-size: 12px; color: var(--muted); display: block; margin-bottom: 2px; }
.rc-time { font-size: 11px; color: var(--muted); }

.rc-right { text-align: right; }
.rc-amount { font-size: 20px; font-weight: 700; color: var(--accent); display: block; }
.rc-status {
  font-size: 11px; font-weight: 600; display: block; margin-bottom: 2px;
  &.available { color: var(--primary); }
  &.withdrawn { color: var(--accent); }
}
.rc-order { font-size: 11px; color: var(--muted); display: block; }

.load-more { text-align: center; padding: 16px; font-size: 13px; color: var(--muted); cursor: pointer; }
.no-more { text-align: center; padding: 24px; font-size: 12px; color: var(--muted); }

.empty-records { display: flex; flex-direction: column; align-items: center; padding: 60px 0; gap: 8px; }
.empty-icon { font-size: 56px; }
.empty-title { font-size: 16px; font-weight: 600; color: var(--secondary); }
.empty-sub { font-size: 13px; color: var(--muted); }
.empty-btn { background: var(--primary); color: #fff; padding: 10px 28px; border-radius: 20px; font-size: 14px; font-weight: 700; margin-top: 8px; cursor: pointer; }
</style>
