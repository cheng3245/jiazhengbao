<template>
  <view class="page-tracking">
    <!-- 状态头部 -->
    <view class="status-header">
      <text class="status-icon">🚗</text>
      <text class="status-title">师傅正在前往</text>
      <text class="status-sub">预计 {{ order.eta }} 到达 · 距离您约 {{ order.distance }}km</text>
      <view class="countdown">
        <text>⏱</text>
        <text>预计 <strong>23分钟</strong> 后到达</text>
      </view>
    </view>

    <scroll-view class="content" scroll-y>
      <!-- 地图模拟区 -->
      <view class="map-section">
        <view class="map-placeholder">
          <view class="map-grid" />
          <view class="map-route" />
          <view class="map-dot-worker">🧑‍🔧</view>
          <view class="map-dot-dest">🏠</view>
        </view>
        <view class="map-info-bar">
          <view class="map-info-worker">
            <text class="map-info-name">李建国师傅 · 正在赶来</text>
            <text class="map-info-sub">浙A·D8923 · 白色面包车 · 距您{{ order.distance }}km</text>
          </view>
          <view class="map-distance">
            <text class="dist num">{{ order.distance }}km</text>
            <text class="dist-label">距离</text>
          </view>
          <view class="contact-btns">
            <view class="contact-btn msg" @click="sendMsg">💬</view>
            <view class="contact-btn call" @click="callWorker">📞</view>
          </view>
        </view>
      </view>

      <!-- 时间轴 -->
      <view class="timeline-section">
        <text class="section-title">📋 服务进度</text>
        <view class="timeline">
          <view
            v-for="(step, i) in timeline"
            :key="i"
            class="timeline-item"
            :class="step.status"
          >
            <view class="timeline-dot">
              <text v-if="step.status === 'done'">✓</text>
              <text v-else-if="step.status === 'active'">●</text>
            </view>
            <view class="timeline-info">
              <text class="time">{{ step.time }}</text>
              <text class="event">{{ step.event }}</text>
              <text class="desc">{{ step.desc }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 师傅信息卡 -->
      <view class="worker-card">
        <view class="worker-avatar">🧑‍🔧</view>
        <view class="worker-info">
          <text class="worker-name">李建国 · 金牌师傅</text>
          <text class="worker-exp">从业8年 · 服务2,340单 · 好评率99%</text>
          <text class="worker-stars">★★★★★ <text style="color:var(--secondary)">4.9分</text></text>
        </view>
        <view class="worker-actions">
          <view class="wc-btn msg" @click="sendMsg">💬</view>
          <view class="wc-btn call" @click="callWorker">📞</view>
        </view>
      </view>

      <!-- 订单信息 -->
      <view class="order-card">
        <text class="section-title" style="padding: 0 0 8px;">📝 订单信息</text>
        <view v-for="row in orderInfo" :key="row.label" class="order-row">
          <text class="row-label">{{ row.label }}</text>
          <text class="row-value">{{ row.value }}</text>
        </view>
      </view>

      <!-- 底部操作 -->
      <view class="action-row">
        <view class="action-btn-outline" @click="cancelOrder">取消订单</view>
        <view class="action-btn-primary" @click="contactService">联系客服</view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'

const order = reactive({
  id: 2,
  eta: '14:30',
  distance: '2.3'
})

const timeline = [
  { time: '04-17 14:00', event: '订单已确认', desc: '系统已分配李建国师傅，师傅已接单', status: 'done' },
  { time: '04-17 14:07', event: '师傅出发前往', desc: '李建国师傅已从上一服务点出发，预计14:30到达', status: 'active' },
  { time: '预计 14:30', event: '到达并开始服务', desc: '师傅到达后联系您，开始全屋深度保洁服务', status: 'pending' },
  { time: '预计 18:00', event: '服务完成 · 验收', desc: '服务结束后扫码验收，满意后签字确认', status: 'pending' },
  { time: '预计 18:05', event: '评价返积分', desc: '评价服务可获得50积分，可抵扣下次服务', status: 'pending' }
]

const orderInfo = [
  { label: '订单编号', value: '#20260417001' },
  { label: '服务项目', value: '全屋深度保洁' },
  { label: '预约时间', value: '04-17 14:00' },
  { label: '服务地址', value: '滨江区江陵路88号龙湖天街...' },
  { label: '实付金额', value: '¥169' },
  { label: '支付方式', value: '微信支付' }
]

function sendMsg() {
  uni.showToast({ title: '消息功能开发中', icon: 'none' })
}

function callWorker() {
  uni.makePhoneCall({ phoneNumber: '13800008888' })
}

function cancelOrder() {
  uni.showModal({
    title: '确认取消',
    content: '确定要取消该订单吗？',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '取消成功', icon: 'success' })
        setTimeout(() => uni.navigateBack(), 1000)
      }
    }
  })
}

function contactService() {
  uni.makePhoneCall({ phoneNumber: '4008888888' })
}
</script>

<style lang="scss" scoped>
.page-tracking {
  min-height: 100vh;
  background: var(--background);
  padding-bottom: 20px;
}

.status-header {
  background: linear-gradient(165deg, #FF9A5C, #FF7C3A);
  padding: 24px 20px 28px;
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    top: -60px;
    right: -60px;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: rgba(255,255,255,0.08);
  }
}

.status-icon { font-size: 48px; display: block; margin-bottom: 8px; }
.status-title { font-size: 20px; font-weight: 700; color: #fff; display: block; margin-bottom: 4px; }
.status-sub { font-size: 13px; color: rgba(255,255,255,0.85); display: block; }
.countdown {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255,255,255,0.2);
  color: #fff;
  font-size: 12px;
  padding: 6px 14px;
  border-radius: 20px;
  margin-top: 10px;
  font-weight: 500;
}

.content {
  height: calc(100vh - 160px);
}

.map-section {
  background: var(--surface);
  margin: -16px 16px 0;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  overflow: hidden;
  position: relative;
  z-index: 2;
}

.map-placeholder {
  height: 180px;
  position: relative;
  background: linear-gradient(135deg, #E8F5E9, #C8E6C9);
}

.map-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0,150,80,0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,150,80,0.1) 1px, transparent 1px);
  background-size: 30px 30px;
}

.map-route {
  position: absolute;
  top: 50%;
  left: 20%;
  width: 60%;
  height: 4px;
  background: linear-gradient(90deg, var(--primary), var(--accent));
  border-radius: 2px;
  transform: translateY(-50%);
}

.map-dot-worker {
  position: absolute;
  top: 45%;
  left: 35%;
  width: 32px;
  height: 32px;
  background: var(--primary);
  border-radius: 50%;
  border: 3px solid #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  animation: workerPulse 2s ease-in-out infinite;
}

@keyframes workerPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255,140,66,0.4); }
  50% { box-shadow: 0 0 0 12px rgba(255,140,66,0); }
}

.map-dot-dest {
  position: absolute;
  top: 45%;
  right: 25%;
  width: 28px;
  height: 28px;
  background: var(--accent);
  border-radius: 50%;
  border: 3px solid #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

.map-info-bar {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-top: 1px solid var(--divider);
  gap: 12px;
}

.map-info-worker { flex: 1; }
.map-info-name { font-size: 13px; font-weight: 600; color: var(--secondary); display: block; }
.map-info-sub { font-size: 11px; color: var(--muted); display: block; margin-top: 2px; }

.map-distance { text-align: right; }
.dist { font-size: 14px; font-weight: 700; color: var(--primary); display: block; }
.dist-label { font-size: 10px; color: var(--muted); }

.contact-btns { display: flex; gap: 8px; }
.contact-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  &.call { background: var(--primary); }
  &.msg { background: #E8F5E9; }
}

.timeline-section {
  padding: 16px 16px 0;
}

.section-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--secondary);
  display: block;
  margin-bottom: 12px;
}

.timeline {
  position: relative;
  padding-left: 20px;
  &::before {
    content: '';
    position: absolute;
    left: 7px;
    top: 8px;
    bottom: 8px;
    width: 2px;
    background: var(--divider);
  }
}

.timeline-item {
  position: relative;
  padding-bottom: 20px;
  &:last-child { padding-bottom: 0; }
}

.timeline-dot {
  position: absolute;
  left: -20px;
  top: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--divider);
  border: 2px solid #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8px;
  color: #fff;
  z-index: 1;
}

.timeline-item.done .timeline-dot { background: var(--accent); }

.timeline-item.active .timeline-dot {
  background: var(--primary);
  animation: pulseDot 2s ease-in-out infinite;
}

@keyframes pulseDot {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255,140,66,0.4); }
  50% { box-shadow: 0 0 0 8px rgba(255,140,66,0); }
}

.timeline-item.pending .timeline-dot { background: var(--divider); }

.timeline-info { display: flex; flex-direction: column; }
.time { font-size: 10px; color: var(--muted); margin-bottom: 2px; }
.event { font-size: 13px; font-weight: 600; }
.timeline-item.pending .event { color: var(--muted); font-weight: 500; }
.timeline-item.active .event { color: var(--primary); }
.desc { font-size: 11px; color: var(--muted); margin-top: 2px; }

.worker-card {
  background: var(--surface);
  margin: 12px 16px;
  border-radius: var(--radius-lg);
  padding: 14px;
  box-shadow: var(--shadow-sm);
  display: flex;
  align-items: center;
  gap: 12px;
}

.worker-avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg,#FFE0CC,#FFD5B5);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  flex-shrink: 0;
  border: 2px solid var(--primary-light);
}

.worker-info { flex: 1; }
.worker-name { font-size: 15px; font-weight: 700; color: var(--secondary); display: block; }
.worker-exp { font-size: 11px; color: var(--muted); display: block; margin-top: 3px; }
.worker-stars { color: #FFB800; font-size: 12px; display: block; margin-top: 2px; }

.worker-actions { display: flex; gap: 8px; }
.wc-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  &.call { background: rgba(255,140,66,0.1); }
  &.msg { background: #E8F5E9; }
}

.order-card {
  background: var(--surface);
  margin: 0 16px;
  border-radius: var(--radius-lg);
  padding: 14px;
  box-shadow: var(--shadow-sm);
}

.order-row {
  display: flex;
  justify-content: space-between;
  padding: 7px 0;
  font-size: 13px;
  border-bottom: 1px solid var(--divider);
  &:last-child { border-bottom: none; }
}

.row-label { color: var(--muted); }
.row-value { color: var(--secondary); font-weight: 500; }

.action-row {
  display: flex;
  gap: 10px;
  padding: 16px 16px 0;
}

.action-btn-outline, .action-btn-primary {
  flex: 1;
  padding: 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 700;
  text-align: center;
  border: none;
  font-family: inherit;
}

.action-btn-outline {
  background: var(--divider);
  color: var(--secondary);
}

.action-btn-primary {
  background: var(--primary);
  color: #fff;
}
</style>
