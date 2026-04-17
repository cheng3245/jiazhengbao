<template>
  <view class="page-vip">
    <!-- 会员卡头部 -->
    <view class="vip-header">
      <view class="vip-card" :class="levelInfo.cardClass">
        <view class="vip-card-bg" />
        <view class="vip-card-content">
          <view class="vip-top">
            <text class="vip-logo">👑</text>
            <text class="vip-name">{{ levelInfo.name }}</text>
          </view>
          <text class="vip-desc">{{ levelInfo.desc }}</text>
          <view class="vip-progress">
            <text class="vp-label">距升级还需消费 ¥{{ levelInfo.nextCost }}</text>
            <view class="vp-bar">
              <view class="vp-fill" :style="{ width: levelInfo.progress + '%' }" />
            </view>
          </view>
          <view class="vip-bottom">
            <text class="vip-valid">有效期至：{{ vipInfo.validDate }}</text>
            <text class="vip-renew">续费 ›</text>
          </view>
        </view>
      </view>
    </view>

    <scroll-view class="content" scroll-y>
      <!-- 会员数据 -->
      <view class="stats-row">
        <view class="stat-card">
          <text class="stat-num num">{{ userInfo.points }}</text>
          <text class="stat-label">可用积分</text>
          <text class="stat-action" @click="goPointsMall">积分商城 ›</text>
        </view>
        <view class="stat-card">
          <text class="stat-num num">¥{{ userInfo.totalSpend }}</text>
          <text class="stat-label">累计消费</text>
          <text class="stat-action">查看明细 ›</text>
        </view>
        <view class="stat-card">
          <text class="stat-num num">{{ userInfo.orderCount }}</text>
          <text class="stat-label">累计订单</text>
          <text class="stat-action" @click="goOrders">订单记录 ›</text>
        </view>
      </view>

      <!-- 等级规则 -->
      <view class="level-section">
        <text class="section-title">👑 会员等级</text>
        <view class="level-timeline">
          <view
            v-for="(lv, i) in levels"
            :key="lv.value"
            class="level-item"
            :class="{ current: lv.value === vipInfo.level, passed: lv.value < vipInfo.level }"
          >
            <view class="level-icon">
              <text>{{ lv.icon }}</text>
              <view class="level-badge" v-if="lv.value === vipInfo.level">当前</view>
            </view>
            <text class="level-name">{{ lv.name }}</text>
            <text class="level-need">消费满¥{{ lv.need }}</text>
          </view>
        </view>
      </view>

      <!-- 专属权益 -->
      <view class="rights-section">
        <text class="section-title">🎁 专属权益</text>
        <view class="rights-grid">
          <view
            v-for="right in myRights"
            :key="right.label"
            class="right-card"
            :class="{ disabled: !right.active }"
          >
            <text class="right-icon">{{ right.icon }}</text>
            <text class="right-label">{{ right.label }}</text>
            <text class="right-desc">{{ right.desc }}</text>
            <view class="right-tag" v-if="right.active">已开通</view>
            <view class="right-lock" v-else>🔒</view>
          </view>
        </view>
      </view>

      <!-- 积分记录 -->
      <view class="points-section">
        <view class="section-header-row">
          <text class="section-title">💰 积分记录</text>
          <text class="section-more" @click="goPointsRecord">全部记录 ›</text>
        </view>
        <view v-for="record in pointsRecords" :key="record.id" class="record-item">
          <view class="record-left">
            <text class="record-title">{{ record.title }}</text>
            <text class="record-date">{{ record.date }}</text>
          </view>
          <text class="record-amount" :class="record.amount > 0 ? 'plus' : 'minus'">
            {{ record.amount > 0 ? '+' : '' }}{{ record.amount }}
          </text>
        </view>
      </view>

      <!-- 任务中心 -->
      <view class="tasks-section">
        <text class="section-title">📋 每日任务</text>
        <view v-for="task in dailyTasks" :key="task.label" class="task-item">
          <view class="task-icon">{{ task.icon }}</view>
          <view class="task-info">
            <text class="task-label">{{ task.label }}</text>
            <text class="task-reward">+{{ task.reward }}积分</text>
          </view>
          <view class="task-btn" :class="{ done: task.done }" @click="doTask(task)">
            {{ task.done ? '已完成' : '去完成' }}
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

const vipInfo = reactive({
  level: 1,
  points: 1280,
  totalSpend: 680,
  orderCount: 8,
  validDate: '2027-04-16'
})

const levels = [
  { value: 0, name: '普通用户', need: 0, icon: '🌱' },
  { value: 1, name: '黄金会员', need: 500, icon: '🥇' },
  { value: 2, name: '铂金会员', need: 2000, icon: '💎' },
  { value: 3, name: '钻石会员', need: 5000, icon: '💠' }
]

const levelInfo = computed(() => {
  const current = levels[vipInfo.level]
  const next = levels[vipInfo.level + 1] || { need: 99999, name: '最高等级', cardClass: 'diamond' }
  const progress = Math.min(100, Math.round((vipInfo.totalSpend / next.need) * 100))
  const cardClass = ['', 'gold', 'platinum', 'diamond'][vipInfo.level] || 'gold'
  return {
    name: current.name,
    icon: current.icon,
    desc: '专属折扣 · 优先预约 · 积分加速',
    progress,
    nextCost: Math.max(0, next.need - vipInfo.totalSpend),
    cardClass
  }
})

const myRights = ref([
  { icon: '🏷️', label: '专属折扣', desc: '全场服务8.8折', active: true },
  { icon: '⚡', label: '优先预约', desc: '热门时段优先权', active: true },
  { icon: '🎁', label: '双倍积分', desc: '消费积分翻倍', active: true },
  { icon: '📞', label: '专属客服', desc: '7×24h专属通道', active: false },
  { icon: '🎀', label: '生日礼包', desc: '生日当月双倍积分', active: false },
  { icon: '🚗', label: '免费加急', desc: '每月2次免费加急', active: false }
])

const pointsRecords = ref([
  { id: 1, title: '订单消费抵扣', date: '04-17 14:30', amount: -50 },
  { id: 2, title: '评价奖励', date: '04-15 10:20', amount: +50 },
  { id: 3, title: '新人注册奖励', date: '04-01 09:00', amount: +100 },
  { id: 4, title: '每日签到', date: '04-17 08:30', amount: +10 }
])

const dailyTasks = ref([
  { icon: '✍️', label: '签到', reward: 10, done: true, action: '' },
  { icon: '⭐', label: '评价服务', reward: 50, done: false, action: 'rate' },
  { icon: '📸', label: '发布买家秀', reward: 20, done: false, action: 'showcase' },
  { icon: '🔄', label: '分享给好友', reward: 15, done: false, action: 'share' }
])

const userInfo = reactive({
  points: 1280,
  totalSpend: 680,
  orderCount: 8
})

function goPointsMall() { uni.showToast({ title: '积分商城开发中', icon: 'none' }) }
function goOrders() { uni.switchTab({ url: '/pages/orders/index' }) }
function goPointsRecord() { uni.showToast({ title: '积分记录开发中', icon: 'none' }) }
function doTask(task) {
  if (task.done) return
  if (task.action === 'rate') uni.navigateTo({ url: '/pages/mine/rate' })
  else if (task.action === 'showcase') uni.navigateTo({ url: '/pages/showcase/publish' })
  else uni.showToast({ title: '任务功能开发中', icon: 'none' })
}
</script>

<style lang="scss" scoped>
.page-vip { min-height: 100vh; background: var(--background); }

.vip-header { padding: 16px 16px 0; }

.vip-card {
  border-radius: 16px; overflow: hidden; position: relative;
  &.gold { background: linear-gradient(135deg, #FFD700, #FFA500); }
  &.platinum { background: linear-gradient(135deg, #C0C0C0, #A8A8A8); }
  &.diamond { background: linear-gradient(135deg, #B9F2FF, #7EC8E3); }
}

.vip-card-content { padding: 20px 20px 24px; position: relative; z-index: 2; }

.vip-top { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
.vip-logo { font-size: 28px; }
.vip-name { font-size: 20px; font-weight: 700; color: #fff; text-shadow: 0 1px 4px rgba(0,0,0,0.2); }

.vip-desc { font-size: 12px; color: rgba(255,255,255,0.85); margin-bottom: 12px; display: block; }

.vip-progress { margin-bottom: 12px; }
.vp-label { font-size: 11px; color: rgba(255,255,255,0.85); display: block; margin-bottom: 5px; }
.vp-bar { height: 6px; background: rgba(255,255,255,0.3); border-radius: 3px; overflow: hidden; }
.vp-fill { height: 100%; background: #fff; border-radius: 3px; transition: width 0.5s; }

.vip-bottom { display: flex; justify-content: space-between; align-items: center; }
.vip-valid { font-size: 11px; color: rgba(255,255,255,0.7); }
.vip-renew { font-size: 11px; color: rgba(255,255,255,0.9); font-weight: 600; }

.content { height: calc(100vh - 200px); }

.stats-row {
  display: flex; gap: 8px; padding: 12px 16px 0;
}
.stat-card {
  flex: 1; background: var(--surface); border-radius: var(--radius-md);
  padding: 12px 8px; text-align: center; box-shadow: var(--shadow-sm);
}
.stat-num { font-size: 18px; font-weight: 700; color: var(--primary); display: block; }
.stat-label { font-size: 11px; color: var(--muted); display: block; margin: 2px 0 4px; }
.stat-action { font-size: 10px; color: var(--primary); font-weight: 600; cursor: pointer; }

.level-section { margin: 16px 16px 0; background: var(--surface); border-radius: var(--radius-lg); padding: 16px; }
.section-title { font-size: 14px; font-weight: 700; color: var(--secondary); display: block; margin-bottom: 14px; }

.level-timeline { display: flex; justify-content: space-between; position: relative; }
.level-timeline::before { content: ''; position: absolute; top: 18px; left: 20px; right: 20px; height: 2px; background: var(--divider); z-index: 0; }

.level-item {
  display: flex; flex-direction: column; align-items: center; gap: 4px; position: relative; z-index: 1;
  &.passed .level-icon { background: var(--accent); }
  &.current .level-icon { background: var(--primary); box-shadow: 0 0 0 4px rgba(255,140,66,0.2); }
}

.level-icon {
  width: 36px; height: 36px; border-radius: 50%; background: var(--divider);
  display: flex; align-items: center; justify-content: center;
  font-size: 18px; position: relative; border: 2px solid #fff;
}

.level-badge {
  position: absolute; top: -8px; right: -8px;
  background: var(--primary); color: #fff; font-size: 8px;
  padding: 1px 5px; border-radius: 6px; font-weight: 700;
  white-space: nowrap;
}

.level-name { font-size: 10px; font-weight: 600; color: var(--secondary); }
.level-need { font-size: 9px; color: var(--muted); text-align: center; }

.rights-section { margin: 12px 16px 0; background: var(--surface); border-radius: var(--radius-lg); padding: 16px; }
.rights-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.right-card {
  background: #FAFAFA; border-radius: var(--radius-md); padding: 12px 8px;
  text-align: center; position: relative;
  &.disabled { opacity: 0.5; }
}
.right-icon { font-size: 22px; display: block; margin-bottom: 4px; }
.right-label { font-size: 12px; font-weight: 700; color: var(--secondary); display: block; margin-bottom: 2px; }
.right-desc { font-size: 10px; color: var(--muted); display: block; }
.right-tag { font-size: 9px; background: rgba(0,184,148,0.1); color: var(--accent); padding: 2px 6px; border-radius: 6px; margin-top: 4px; }
.right-lock { font-size: 12px; margin-top: 4px; }

.points-section { margin: 12px 16px 0; background: var(--surface); border-radius: var(--radius-lg); padding: 16px; }
.section-header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.section-more { font-size: 12px; color: var(--primary); font-weight: 600; cursor: pointer; }

.record-item { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--divider); &:last-child { border-bottom: none; } }
.record-left { display: flex; flex-direction: column; gap: 2px; }
.record-title { font-size: 13px; font-weight: 600; color: var(--secondary); }
.record-date { font-size: 11px; color: var(--muted); }
.record-amount { font-size: 15px; font-weight: 700; &.plus { color: var(--accent); } &.minus { color: var(--secondary); } }

.tasks-section { margin: 12px 16px 20px; background: var(--surface); border-radius: var(--radius-lg); padding: 16px; }
.task-item { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--divider); &:last-child { border-bottom: none; } }
.task-icon { font-size: 22px; }
.task-info { flex: 1; }
.task-label { font-size: 14px; font-weight: 600; color: var(--secondary); display: block; }
.task-reward { font-size: 11px; color: var(--primary); display: block; }
.task-btn {
  background: var(--primary); color: #fff; font-size: 11px; font-weight: 700;
  padding: 5px 14px; border-radius: 14px; cursor: pointer;
  &.done { background: var(--divider); color: var(--muted); }
}
</style>
