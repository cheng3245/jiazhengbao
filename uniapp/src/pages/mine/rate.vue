<template>
  <view class="page-rate">
    <!-- 顶部 -->
    <view class="rate-header">
      <text class="back-btn" @click="goBack">←</text>
      <text class="header-title">服务评价</text>
    </view>

    <scroll-view class="content" scroll-y>
      <!-- 订单信息 -->
      <view class="order-info">
        <view class="order-service">
          <view class="svc-icon" :style="{ background: 'linear-gradient(135deg,#FFE0CC,#FFD5B5)' }">
            <text>🧹</text>
          </view>
          <view class="svc-info">
            <text class="svc-name">{{ order.service_name }}</text>
            <text class="svc-meta">{{ order.date }} {{ order.time }} · {{ order.address }}</text>
          </view>
        </view>
      </view>

      <!-- 评分 -->
      <view class="rate-section">
        <text class="section-label">⭐ 请对本次服务评分</text>
        <view class="stars-row">
          <view
            v-for="i in 5"
            :key="i"
            class="star-item"
            :class="{ active: i <= rating, animate: i <= rating }"
            @click="setRating(i)"
          >
            {{ i <= rating ? '★' : '☆' }}
          </view>
        </view>
        <view class="rating-desc">
          {{ ratingLabels[rating - 1] || '请选择评分' }}
        </view>
      </view>

      <!-- 维度评分 -->
      <view class="dimension-section">
        <text class="section-label">📋 多维度评价</text>
        <view v-for="dim in dimensions" :key="dim.key" class="dim-item">
          <text class="dim-label">{{ dim.label }}</text>
          <view class="dim-stars">
            <view
              v-for="i in 5"
              :key="i"
              class="dim-star"
              :class="{ active: i <= dim.score }"
              @click="dim.score = i"
            >
              {{ i <= dim.score ? '★' : '☆' }}
            </view>
          </view>
        </view>
      </view>

      <!-- 评价内容 -->
      <view class="content-section">
        <text class="section-label">✍️ 说说你的体验 <text class="optional">(选填)</text></text>
        <textarea
          v-model="content"
          class="content-input"
          placeholder="分享你的真实体验，帮助其他用户了解服务质量..."
          maxlength="300"
          @input="updateCount"
        />
        <text class="char-count num">{{ content.length }} / 300</text>
      </view>

      <!-- 标签选择 -->
      <view class="tags-section">
        <text class="section-label">🏷️ 快速标签 <text class="optional">(可选多个)</text></text>
        <view class="tags-grid">
          <view
            v-for="tag in tagOptions"
            :key="tag"
            class="tag-chip"
            :class="{ selected: selectedTags.includes(tag) }"
            @click="toggleTag(tag)"
          >
            {{ tag }}
          </view>
        </view>
      </view>

      <!-- 图片上传 -->
      <view class="images-section">
        <text class="section-label">📷 上传实拍图 <text class="optional">(可选，最多9张)</text></text>
        <view class="images-grid">
          <view v-for="(img, i) in images" :key="i" class="img-item">
            <view class="img-preview" :style="{ background: getImgBg(i) }">
              <text class="preview-emoji">{{ getImgEmoji(i) }}</text>
            </view>
            <view class="img-remove" @click="removeImg(i)">✕</view>
          </view>
          <view v-if="images.length < 9" class="img-add" @click="chooseImage">
            <text class="add-icon">+</text>
            <text class="add-text">添加图片</text>
          </view>
        </view>
        <text class="upload-tip">📌 真实晒图可获得额外50积分奖励</text>
      </view>

      <!-- 匿名评价 -->
      <view class="anonymous-section">
        <view class="anon-left">
          <text class="anon-label">🔒 匿名评价</text>
          <text class="anon-hint">匿名后用户名显示为"匿名用户"</text>
        </view>
        <view class="anon-switch" :class="{ on: isAnonymous }" @click="isAnonymous = !isAnonymous">
          <view class="anon-dot" />
        </view>
      </view>

      <view class="submit-section">
        <view class="submit-btn" :class="{ active: canSubmit }" @click="doSubmit">
          提交评价
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const rating = ref(5)
const isAnonymous = ref(false)
const content = ref('')
const images = ref([])
const selectedTags = ref([])

const ratingLabels = ['极差', '较差', '一般', '满意', '非常满意']

const order = ref({
  service_name: '全屋深度保洁 · 4小时精洗',
  date: '04-17',
  time: '14:00',
  address: '龙湖天街3号楼1502室'
})

const dimensions = ref([
  { key: 'skill', label: '专业技能', score: 5 },
  { key: 'attitude', label: '服务态度', score: 5 },
  { key: 'punctual', label: '准时到达', score: 5 },
  { key: 'quality', label: '清洁质量', score: 5 }
])

const tagOptions = [
  '准时到达', '态度友好', '专业细致', '认真负责', '工具齐全',
  '清洁彻底', '沟通顺畅', '值得推荐', '超出预期', '会再来'
]

const canSubmit = computed(() => rating.value >= 1)

function setRating(i) { rating.value = i }

function updateCount() {}

function toggleTag(tag) {
  const idx = selectedTags.value.indexOf(tag)
  if (idx === -1) {
    if (selectedTags.value.length < 5) selectedTags.value.push(tag)
    else uni.showToast({ title: '最多选5个标签', icon: 'none' })
  } else {
    selectedTags.value.splice(idx, 1)
  }
}

function removeImg(i) { images.value.splice(i, 1) }

function chooseImage() {
  if (images.value.length >= 9) return
  images.value.push(`img_${images.value.length}`)
  uni.showToast({ title: '图片上传功能开发中', icon: 'none', duration: 1500 })
}

const imgBgs = ['linear-gradient(135deg,#FFE0CC,#FFD5B5)', 'linear-gradient(135deg,#E8F5E9,#C8E6C9)', 'linear-gradient(135deg,#E3F2FD,#BBDEFB)']
const imgEmojis = ['🧹', '✨', '🧽']
function getImgBg(i) { return imgBgs[i % imgBgs.length] }
function getImgEmoji(i) { return imgEmojis[i % imgEmojis.length] }

function goBack() {
  uni.showModal({
    title: '确认返回',
    content: '评价尚未提交，确定要退出吗？',
    success: (res) => { if (res.confirm) uni.navigateBack() }
  })
}

function doSubmit() {
  if (!canSubmit.value) return
  uni.showLoading({ title: '提交中...', mask: true })
  setTimeout(() => {
    uni.hideLoading()
    uni.showToast({ title: '评价成功！获得50积分', icon: 'success' })
    setTimeout(() => {
      uni.navigateBack()
    }, 1500)
  }, 1000)
}
</script>

<style lang="scss" scoped>
.page-rate { min-height: 100vh; background: var(--background); }

.rate-header {
  height: 44px; background: #fff; display: flex; align-items: center;
  padding: 0 16px; border-bottom: 1px solid var(--divider); position: sticky; top: 0; z-index: 100;
}
.back-btn { font-size: 18px; cursor: pointer; }
.header-title { flex: 1; text-align: center; font-size: 17px; font-weight: 700; color: var(--secondary); }

.content { height: calc(100vh - 44px); padding-bottom: 20px; }

.order-info { background: var(--surface); margin: 12px 16px; border-radius: var(--radius-lg); padding: 14px; }
.order-service { display: flex; gap: 12px; }
.svc-icon { width: 48px; height: 48px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; font-size: 24px; flex-shrink: 0; }
.svc-info { flex: 1; }
.svc-name { font-size: 15px; font-weight: 700; color: var(--secondary); display: block; margin-bottom: 4px; }
.svc-meta { font-size: 12px; color: var(--muted); display: block; }

.section-label { font-size: 13px; font-weight: 700; color: var(--secondary); display: block; margin-bottom: 12px; }
.optional { font-size: 11px; color: var(--muted); font-weight: 400; }

.rate-section {
  background: var(--surface); margin: 0 16px 12px; border-radius: var(--radius-lg); padding: 16px;
}
.stars-row { display: flex; justify-content: center; gap: 8px; margin-bottom: 8px; }
.star-item { font-size: 40px; color: var(--divider); cursor: pointer; transition: all 0.2s; &.active { color: #FFB800; transform: scale(1.1); } }
.rating-desc { text-align: center; font-size: 14px; color: var(--primary); font-weight: 600; }

.dimension-section { background: var(--surface); margin: 0 16px 12px; border-radius: var(--radius-lg); padding: 16px; }
.dim-item { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--divider); &:last-child { border-bottom: none; } }
.dim-label { font-size: 13px; color: var(--secondary); font-weight: 500; }
.dim-stars { display: flex; gap: 4px; }
.dim-star { font-size: 22px; color: var(--divider); cursor: pointer; transition: color 0.2s; &.active { color: #FFB800; } }

.content-section { background: var(--surface); margin: 0 16px 12px; border-radius: var(--radius-lg); padding: 16px; }
.content-input {
  width: 100%; border: 1.5px solid var(--divider); border-radius: var(--radius-md);
  padding: 12px; font-size: 14px; color: var(--secondary); font-family: inherit;
  line-height: 1.7; min-height: 100px; box-sizing: border-box; background: #FAFAFA;
  outline: none; resize: none; transition: border-color 0.2s;
  &:focus { border-color: var(--primary); background: #fff; }
  &::placeholder { color: var(--muted); }
}
.char-count { font-size: 11px; color: var(--muted); text-align: right; display: block; margin-top: 4px; }

.tags-section { background: var(--surface); margin: 0 16px 12px; border-radius: var(--radius-lg); padding: 16px; }
.tags-grid { display: flex; flex-wrap: wrap; gap: 8px; }
.tag-chip {
  padding: 6px 14px; border-radius: 16px; font-size: 12px; font-weight: 500;
  background: #F5F5F5; color: var(--secondary); border: 1px solid var(--divider);
  cursor: pointer; transition: all 0.2s;
  &.selected { background: rgba(255,184,0,0.12); border-color: #FFB800; color: #E07B00; }
}

.images-section { background: var(--surface); margin: 0 16px 12px; border-radius: var(--radius-lg); padding: 16px; }
.images-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 8px; }
.img-item { position: relative; aspect-ratio: 1; }
.img-preview { width: 100%; height: 100%; border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; }
.preview-emoji { font-size: 32px; }
.img-remove { position: absolute; top: -6px; right: -6px; width: 20px; height: 20px; border-radius: 50%; background: rgba(0,0,0,0.5); color: #fff; font-size: 10px; display: flex; align-items: center; justify-content: center; cursor: pointer; }
.img-add { aspect-ratio: 1; border: 1.5px dashed var(--divider); border-radius: var(--radius-sm); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; cursor: pointer; background: #FAFAFA; }
.add-icon { font-size: 24px; color: var(--muted); }
.add-text { font-size: 11px; color: var(--muted); }
.upload-tip { font-size: 11px; color: var(--primary); }

.anonymous-section { background: var(--surface); margin: 0 16px 12px; border-radius: var(--radius-lg); padding: 14px; display: flex; justify-content: space-between; align-items: center; }
.anon-left { display: flex; flex-direction: column; gap: 2px; }
.anon-label { font-size: 13px; font-weight: 600; color: var(--secondary); }
.anon-hint { font-size: 11px; color: var(--muted); }
.anon-switch { width: 48px; height: 28px; border-radius: 14px; background: var(--divider); position: relative; cursor: pointer; transition: background 0.3s; &.on { background: var(--primary); } }
.anon-dot { position: absolute; top: 2px; left: 2px; width: 24px; height: 24px; border-radius: 50%; background: #fff; box-shadow: 0 2px 4px rgba(0,0,0,0.15); transition: left 0.3s; .anon-switch.on & { left: 22px; } }

.submit-section { padding: 12px 16px; }
.submit-btn {
  background: var(--divider); color: var(--muted); border-radius: 24px;
  padding: 14px; text-align: center; font-size: 15px; font-weight: 700;
  &.active { background: linear-gradient(135deg, var(--primary), var(--primary-dark)); color: #fff; }
}
</style>
