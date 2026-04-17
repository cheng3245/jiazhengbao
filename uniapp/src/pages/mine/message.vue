<template>
  <view class="page-message">
    <!-- 顶部 -->
    <view class="msg-header">
      <text class="back-btn" @click="goBack">←</text>
      <text class="header-title">消息通知</text>
      <text class="read-all" @click="markAllRead">全部已读</text>
    </view>

    <!-- 消息 Tab -->
    <view class="msg-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.value"
        class="msg-tab"
        :class="{ active: currentTab === tab.value }"
        @click="currentTab = tab.value"
      >
        {{ tab.label }}
        <view class="tab-badge" v-if="tab.badge > 0">{{ tab.badge }}</view>
      </view>
    </view>

    <scroll-view class="content" scroll-y>
      <!-- 通知列表 -->
      <view class="msg-list">
        <view
          v-for="msg in filteredMsgs"
          :key="msg.id"
          class="msg-card"
          :class="{ unread: !msg.read }"
          @click="goMsg(msg)"
        >
          <!-- 图标 -->
          <view class="msg-icon" :style="{ background: msg.iconBg }">
            <text>{{ msg.icon }}</text>
          </view>

          <!-- 内容 -->
          <view class="msg-body">
            <view class="msg-header-row">
              <text class="msg-title">{{ msg.title }}</text>
              <text class="msg-time">{{ formatTime(msg.created_at) }}</text>
            </view>
            <text class="msg-content">{{ msg.content }}</text>
            <view class="msg-tag" v-if="msg.tag">{{ msg.tag }}</view>
          </view>

          <!-- 未读点 -->
          <view class="unread-dot" v-if="!msg.read" />
        </view>

        <!-- 空状态 -->
        <view class="empty-msg" v-if="filteredMsgs.length === 0">
          <text class="empty-icon">🔔</text>
          <text class="empty-title">暂无消息</text>
          <text class="empty-sub">有新消息会第一时间通知你</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const currentTab = ref('all')

const tabs = [
  { label: '全部', value: 'all', badge: 3 },
  { label: '订单', value: 'order', badge: 1 },
  { label: '活动', value: 'activity', badge: 1 },
  { label: '系统', value: 'system', badge: 1 }
]

const messages = ref([
  {
    id: 1,
    type: 'order',
    icon: '🚗',
    iconBg: 'linear-gradient(135deg,#FFE0CC,#FFD5B5)',
    title: '师傅已出发！',
    content: '李建国师傅已出发前往您的地址，预计14:30到达，请保持手机畅通。',
    tag: '服务中',
    read: false,
    created_at: new Date(Date.now() - 10 * 60000).toISOString()
  },
  {
    id: 2,
    type: 'order',
    icon: '📋',
    iconBg: 'linear-gradient(135deg,#E8F5E9,#C8E6C9)',
    title: '订单已确认',
    content: '您的全屋深度保洁服务已预约成功，4月17日 14:00，李建国师傅将准时上门服务。',
    tag: '待服务',
    read: false,
    created_at: new Date(Date.now() - 2 * 3600000).toISOString()
  },
  {
    id: 3,
    type: 'activity',
    icon: '🎁',
    iconBg: 'linear-gradient(135deg,#FFF3E0,#FFE0CC)',
    title: '新人专享优惠券到账',
    content: '恭喜获得20元新人专享券，满100元可用，有效期14天。立即使用 ›',
    tag: '优惠券',
    read: false,
    created_at: new Date(Date.now() - 5 * 3600000).toISOString()
  },
  {
    id: 4,
    type: 'order',
    icon: '✅',
    iconBg: 'linear-gradient(135deg,#E3F2FD,#BBDEFB)',
    title: '订单已完成',
    content: '您对油烟机拆洗服务评价后，将获得50积分奖励，可抵扣下次服务费用。',
    tag: '待评价',
    read: true,
    created_at: new Date(Date.now() - 24 * 3600000).toISOString()
  },
  {
    id: 5,
    type: 'activity',
    icon: '⭐',
    iconBg: 'linear-gradient(135deg,#F3E5F5,#CE93D8)',
    title: '恭喜成为黄金会员',
    content: '您的累计消费已满500元，已自动升级为黄金会员，专享8.8折优惠特权，还有更多专属权益等着您！',
    tag: '会员',
    read: true,
    created_at: new Date(Date.now() - 3 * 24 * 3600000).toISOString()
  },
  {
    id: 6,
    type: 'system',
    icon: 'ℹ️',
    iconBg: 'linear-gradient(135deg,#F5F5F5,#EEEEEE)',
    title: '版本更新提醒',
    content: '家政宝已更新至 v2.1.0，新增商城功能、买家秀社区，体验更流畅！',
    tag: '',
    read: true,
    created_at: new Date(Date.now() - 7 * 24 * 3600000).toISOString()
  }
])

const filteredMsgs = computed(() => {
  if (currentTab.value === 'all') return messages.value
  return messages.value.filter(m => m.type === currentTab.value)
})

function formatTime(time) {
  const t = new Date(time)
  const now = new Date()
  const diff = now - t
  if (diff < 60000) return '刚刚'
  if (diff < 3600000) return Math.floor(diff / 60000) + '分钟前'
  if (diff < 86400000) return Math.floor(diff / 3600000) + '小时前'
  if (diff < 7 * 86400000) return Math.floor(diff / 86400000) + '天前'
  return t.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' })
}

function markAllRead() {
  messages.value.forEach(m => m.read = true)
  tabs.forEach(t => t.badge = 0)
  uni.showToast({ title: '已全部标记为已读', icon: 'success' })
}

function goBack() { uni.navigateBack() }

function goMsg(msg) {
  msg.read = true
  const currentTabObj = tabs.find(t => t.value === currentTab.value)
  if (currentTabObj && currentTabObj.badge > 0) currentTabObj.badge--

  if (msg.type === 'order') {
    uni.navigateTo({ url: '/pages/order-tracking/index' })
  } else if (msg.tag === '优惠券') {
    uni.navigateTo({ url: '/pages/mine/coupons' })
  } else if (msg.tag === '待评价') {
    uni.navigateTo({ url: '/pages/mine/rate' })
  }
}
</script>

<style lang="scss" scoped>
.page-message { min-height: 100vh; background: var(--background); }

.msg-header {
  height: 44px; background: #fff; display: flex; align-items: center;
  padding: 0 16px; border-bottom: 1px solid var(--divider);
  position: sticky; top: 0; z-index: 100;
}
.back-btn { font-size: 18px; cursor: pointer; }
.header-title { flex: 1; text-align: center; font-size: 17px; font-weight: 700; color: var(--secondary); }
.read-all { font-size: 13px; color: var(--primary); font-weight: 600; cursor: pointer; }

.msg-tabs {
  background: #fff; display: flex; padding: 0 16px;
  border-bottom: 1px solid var(--divider); position: sticky; top: 44px; z-index: 99;
}
.msg-tab {
  padding: 12px 16px; font-size: 14px; font-weight: 600; color: var(--muted);
  position: relative; cursor: pointer; white-space: nowrap; transition: color 0.2s;
  &.active { color: var(--primary); }
  &.active::after { content: ''; position: absolute; bottom: 0; left: 16px; right: 16px; height: 2px; background: var(--primary); border-radius: 1px; }
}
.tab-badge {
  position: absolute; top: 6px; right: 4px;
  background: var(--primary); color: #fff; font-size: 9px;
  min-width: 14px; height: 14px; border-radius: 7px;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; padding: 0 3px;
}

.content { height: calc(100vh - 88px); }
.msg-list { padding: 12px 16px; }

.msg-card {
  display: flex; align-items: flex-start; gap: 12px;
  background: var(--surface); border-radius: var(--radius-lg);
  padding: 14px; margin-bottom: 10px; box-shadow: var(--shadow-sm);
  position: relative; cursor: pointer;
  &.unread { background: rgba(255,140,66,0.03); border: 1px solid rgba(255,140,66,0.15); }
}

.msg-icon {
  width: 44px; height: 44px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 22px; flex-shrink: 0;
}

.msg-body { flex: 1; }
.msg-header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
.msg-title { font-size: 14px; font-weight: 700; color: var(--secondary); }
.msg-time { font-size: 11px; color: var(--muted); }
.msg-content { font-size: 13px; color: #636E72; line-height: 1.6; display: block; margin-bottom: 6px; }
.msg-tag {
  display: inline-block; background: rgba(255,140,66,0.1); color: var(--primary);
  font-size: 11px; padding: 2px 8px; border-radius: 10px; font-weight: 600;
}

.unread-dot {
  position: absolute; top: 16px; right: 16px;
  width: 8px; height: 8px; border-radius: 50%; background: var(--primary);
}

.empty-msg { display: flex; flex-direction: column; align-items: center; padding: 80px 0; gap: 8px; }
.empty-icon { font-size: 60px; }
.empty-title { font-size: 16px; font-weight: 600; color: var(--secondary); }
.empty-sub { font-size: 13px; color: var(--muted); }
</style>
