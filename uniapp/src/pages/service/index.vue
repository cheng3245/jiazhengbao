<template>
  <view class="page-service">
    <!-- 顶部封面 -->
    <view class="cover">
      <view class="cover-bg" :style="{ background: service.bg }">
        <text class="cover-emoji">{{ service.emoji }}</text>
      </view>
      <view class="cover-overlay" />
      <view class="cover-actions">
        <view class="back-btn" @click="goBack">←</view>
        <view class="cover-right">
          <view class="action-icon" @click="toggleFav">
            <text>{{ isFav ? '❤️' : '🤍' }}</text>
          </view>
          <view class="action-icon" @click="share">
            <text>↗</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 内容区 -->
    <view class="body">
      <!-- 价格 -->
      <view class="price-row">
        <text class="price num">¥{{ currentPrice }}</text>
        <text class="price-origin num">¥{{ service.originPrice }}</text>
      </view>

      <!-- 服务名 -->
      <text class="service-name">{{ service.name }}</text>

      <!-- 标签 -->
      <view class="tags">
        <view v-for="tag in service.tags" :key="tag" class="tag">✓ {{ tag }}</view>
      </view>

      <view class="divider" />

      <!-- 师傅 -->
      <view class="section-title">👤 服务师傅</view>
      <view class="worker-card" @click="goWorkerDetail">
        <view class="worker-avatar">{{ worker.emoji }}</view>
        <view class="worker-info">
          <text class="worker-name">{{ worker.name }}</text>
          <text class="worker-exp">{{ worker.exp }} · 服务{{ worker.orderCount }}单</text>
          <view class="worker-tags">
            <text v-for="t in worker.tags" :key="t" class="worker-tag">{{ t }}</text>
          </view>
        </view>
        <view class="worker-score">
          <text class="stars">★★★★★</text>
          <text class="rating num">{{ worker.rating }}</text>
        </view>
      </view>

      <view class="divider" />

      <!-- 服务内容 -->
      <view class="section-title">📋 服务内容</view>
      <text class="desc">{{ service.desc }}</text>

      <!-- 服务流程 -->
      <view class="process">
        <view v-for="(step, i) in service.process" :key="i" class="process-step">
          <view class="step-num">{{ i + 1 }}</view>
          <view class="step-text">
            <text class="step-title">{{ step.title }}</text>
            <text class="step-desc">{{ step.desc }}</text>
          </view>
        </view>
      </view>

      <view class="divider" />

      <!-- 用户评价 -->
      <view class="section-title">⭐ 用户评价 ({{ reviews.total }})</view>
      <view class="reviews">
        <view v-for="r in reviews.list" :key="r.id" class="review-item">
          <view class="review-header">
            <view class="reviewer-avatar">{{ r.emoji }}</view>
            <view class="reviewer-info">
              <text class="reviewer-name">{{ r.name }}</text>
              <text class="reviewer-stars">★★★★★</text>
            </view>
            <text class="review-date">{{ r.date }}</text>
          </view>
          <text class="review-content">{{ r.content }}</text>
        </view>
      </view>

      <!-- 底部占位 -->
      <view class="bottom-pad" />
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="fav-btn" @click="toggleFav">
        <text>{{ isFav ? '❤️' : '🤍' }}</text>
        <text class="fav-label">{{ isFav ? '已收藏' : '收藏' }}</text>
      </view>
      <view class="book-btn" @click="goBooking">立即预约</view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const isFav = ref(false)

const service = ref({
  id: 1,
  name: '全屋深度保洁 · 4小时精洗',
  price: 189,
  originPrice: 236,
  emoji: '🧹',
  bg: 'linear-gradient(160deg, #FFE0CC 0%, #FFDAB3 50%, #FFD5B5 100%)',
  tags: ['上门服务', '工具齐全', '90天质保', '背景核查'],
  desc: '全屋深度精洗，覆盖客厅、卧室、厨房、卫生间四大区域。专业工具组合使用，去除陈年污渍，还原家的洁净本色。服务完成后进行消毒处理。',
  process: [
    { title: '预约确认', desc: '客服确认地址与时间，分配最优师傅' },
    { title: '上门服务', desc: '师傅准时上门，携带全套专业工具' },
    { title: '深度清洁', desc: '分区作业，重点清洁厨房油污、卫生间水垢' },
    { title: '验收交付', desc: '用户验收满意后签字，服务完成' }
  ]
})

const worker = ref({
  name: '李建国 · 金牌师傅',
  emoji: '🧑‍🔧',
  exp: '从业8年',
  orderCount: 2340,
  rating: 4.9,
  tags: ['持证上岗', '五星好评']
})

const reviews = ref({
  total: 128,
  list: [
    { id: 1, name: '张女士', emoji: '👩', date: '04-12', content: '非常专业！李师傅干活仔细认真，厨房的陈年油污都清理干净了，给师傅点赞！' },
    { id: 2, name: '王先生', emoji: '👨', date: '04-08', content: '服务态度很好，准时到达，整体满意，会再次预约。' }
  ]
})

const currentPrice = computed(() => service.value.price)

function toggleFav() {
  isFav.value = !isFav.value
  uni.showToast({
    title: isFav.value ? '已收藏' : '取消收藏',
    icon: 'none'
  })
}

function share() {
  uni.showToast({ title: '分享功能开发中', icon: 'none' })
}

function goBack() {
  uni.navigateBack()
}

function goWorkerDetail() {
  uni.showToast({ title: '师傅详情开发中', icon: 'none' })
}

function goBooking() {
  // 保存当前服务到 store
  const bookingStore = useBookingStore()
  bookingStore.setService(service.value)

  uni.navigateTo({ url: `/pages/booking/index?id=${service.value.id}` })
}
</script>

<script>
// 需要在组件内引入 store
import { useBookingStore } from '@/store/booking'
export default { methods: { useBookingStore } }
</script>

<style lang="scss" scoped>
.page-service {
  min-height: 100vh;
  background: var(--background);
  padding-bottom: 70px;
}

.cover {
  height: 260px;
  position: relative;
  overflow: hidden;
}

.cover-bg {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cover-emoji { font-size: 80px; }

.cover-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.3), transparent 60%);
}

.cover-actions {
  position: absolute;
  top: 44px;
  right: 16px;
  left: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.back-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255,255,255,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 16px;
  cursor: pointer;
}

.cover-right {
  display: flex;
  gap: 10px;
}

.action-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255,255,255,0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  cursor: pointer;
}

.body {
  background: var(--background);
  border-radius: 20px 20px 0 0;
  margin-top: -20px;
  position: relative;
  padding: 24px 16px 0;
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 10px;
}

.price { font-size: 28px; font-weight: 700; color: var(--primary); }
.price-origin { font-size: 13px; color: var(--muted); text-decoration: line-through; }

.service-name {
  font-size: 20px;
  font-weight: 700;
  color: var(--secondary);
  line-height: 1.4;
  margin-bottom: 12px;
  display: block;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 4px;
}

.tag {
  background: rgba(255,140,66,0.1);
  color: var(--primary);
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 20px;
  font-weight: 500;
}

.divider {
  height: 1px;
  background: var(--divider);
  margin: 16px 0;
}

.section-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--secondary);
  margin-bottom: 12px;
}

.worker-card {
  background: var(--surface);
  border-radius: var(--radius-md);
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.worker-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FFE0CC, #FFCDB2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.worker-info { flex: 1; }
.worker-name { font-size: 14px; font-weight: 600; color: var(--secondary); display: block; }
.worker-exp { font-size: 11px; color: var(--muted); display: block; margin-top: 2px; }

.worker-tags {
  display: flex;
  gap: 4px;
  margin-top: 4px;
}

.worker-tag {
  background: #E8F5E9;
  color: var(--accent);
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
}

.worker-score {
  text-align: right;
}

.stars { color: #FFB800; font-size: 13px; display: block; }
.rating { font-size: 13px; color: var(--secondary); font-weight: 600; display: block; }

.desc {
  font-size: 14px;
  color: #636E72;
  line-height: 1.8;
  display: block;
  margin-bottom: 12px;
}

.process { display: flex; flex-direction: column; gap: 12px; }

.process-step {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.step-num {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--primary);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}

.step-text { flex: 1; }
.step-title { font-size: 13px; font-weight: 600; color: var(--secondary); display: block; }
.step-desc { font-size: 12px; color: var(--muted); display: block; margin-top: 2px; }

.reviews { display: flex; flex-direction: column; gap: 14px; }

.review-item {
  background: var(--surface);
  border-radius: var(--radius-md);
  padding: 12px;
}

.review-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.reviewer-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #F0EBE7;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}

.reviewer-info { flex: 1; }
.reviewer-name { font-size: 13px; font-weight: 600; color: var(--secondary); display: block; }
.reviewer-stars { color: #FFB800; font-size: 11px; display: block; }
.review-date { font-size: 11px; color: var(--muted); }

.review-content {
  font-size: 13px;
  color: #636E72;
  line-height: 1.6;
  display: block;
}

.bottom-pad { height: 80px; }

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: #fff;
  border-top: 1px solid var(--divider);
  padding: 10px 16px;
  padding-bottom: env(safe-area-inset-bottom);
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 100;
}

.fav-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  font-size: 20px;
  padding: 8px 12px;
}

.fav-label { font-size: 10px; color: var(--muted); }

.book-btn {
  flex: 2;
  height: 46px;
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: #fff;
  border-radius: 23px;
  font-size: 15px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
