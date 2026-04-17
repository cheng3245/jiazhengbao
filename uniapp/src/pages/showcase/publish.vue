<template>
  <view class="page-publish">
    <!-- 顶部 -->
    <view class="publish-header">
      <text class="back-btn" @click="goBack">✕</text>
      <text class="header-title">发布买家秀</text>
      <text class="publish-btn" :class="{ active: canPublish }" @click="doPublish">发布</text>
    </view>

    <view class="publish-body">
      <!-- 选择服务 -->
      <view class="form-section">
        <text class="form-label">📋 本次服务</text>
        <view class="service-picker" @click="showServicePicker = true">
          <text v-if="!selectedService" class="picker-placeholder">请选择本次体验的服务</text>
          <view v-else class="picker-value">
            <text>{{ selectedService.emoji }}</text>
            <text class="picker-name">{{ selectedService.name }}</text>
          </view>
          <text class="picker-arrow">›</text>
        </view>
      </view>

      <!-- 文字内容 -->
      <view class="form-section">
        <text class="form-label">✍️ 分享体验 <text class="form-hint">（必填）</text></text>
        <textarea
          v-model="content"
          class="content-input"
          placeholder="分享你的真实体验吧！服务怎么样？师傅专业吗？解决了你的什么问题？"
          maxlength="500"
          @input="updateCount"
        />
        <text class="char-count num">{{ content.length }} / 500</text>
      </view>

      <!-- 图片上传 -->
      <view class="form-section">
        <text class="form-label">📷 上传图片 <text class="form-hint">（选填，最多9张）</text></text>
        <view class="img-grid">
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
        <text class="upload-tip">📌 真实晒图可获得额外20积分奖励</text>
      </view>

      <!-- 话题标签 -->
      <view class="form-section">
        <text class="form-label">🏷️ 添加话题</text>
        <view class="tags-row">
          <view
            v-for="tag in tagOptions"
            :key="tag"
            class="tag-item"
            :class="{ selected: selectedTags.includes(tag) }"
            @click="toggleTag(tag)"
          >
            {{ tag }}
          </view>
        </view>
      </view>

      <!-- 隐私提示 -->
      <view class="privacy-tip">
        <text>🔒 发布即表示同意《买家秀社区规范》，请勿发布广告、联系方式等信息</text>
      </view>
    </view>

    <!-- 服务选择弹层 -->
    <view class="picker-overlay" v-if="showServicePicker" @click="showServicePicker = false">
      <view class="picker-panel" @click.stop>
        <view class="picker-panel-header">
          <text class="pp-title">选择服务</text>
          <text class="pp-close" @click="showServicePicker = false">✕</text>
        </view>
        <view class="picker-list">
          <view
            v-for="svc in myServices"
            :key="svc.id"
            class="picker-item"
            :class="{ selected: selectedService?.id === svc.id }"
            @click="selectService(svc)"
          >
            <text class="pi-emoji">{{ svc.emoji }}</text>
            <view class="pi-info">
              <text class="pi-name">{{ svc.name }}</text>
              <text class="pi-date">{{ svc.date }}</text>
            </view>
            <text v-if="selectedService?.id === svc.id" class="pi-check">✅</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const content = ref('')
const images = ref([])
const selectedTags = ref([])
const selectedService = ref(null)
const showServicePicker = ref(false)

const tagOptions = ['#深度保洁', '#油烟机清洗', '#育婴师', '#陪护服务', '#空调清洗', '#收纳整理', '#家政体验', '#开荒保洁', '#开荒保洁', '#师傅推荐']

const myServices = ref([
  { id: 's1', name: '全屋深度保洁', emoji: '🧹', date: '2026-04-16 已完成' },
  { id: 's4', name: '油烟机拆洗', emoji: '🔥', date: '2026-04-10 已完成' },
  { id: 's3', name: '专业育婴师', emoji: '👶', date: '2026-04-05 已完成' }
])

const canPublish = computed(() => content.value.trim().length >= 10)

const imgBgs = ['linear-gradient(135deg,#FFE0CC,#FFD5B5)', 'linear-gradient(135deg,#E8F5E9,#C8E6C9)', 'linear-gradient(135deg,#E3F2FD,#BBDEFB)']
const imgEmojis = ['🧹', '✨', '🧽']

function getImgBg(i) { return imgBgs[i % imgBgs.length] }
function getImgEmoji(i) { return imgEmojis[i % imgEmojis.length] }

function updateCount() {}

function removeImg(i) {
  images.value.splice(i, 1)
}

function chooseImage() {
  // 真实场景：uni.chooseImage
  if (images.value.length >= 9) return
  images.value.push(`img_${images.value.length}`)
  uni.showToast({ title: '图片上传功能开发中（演示用模拟图）', icon: 'none', duration: 1500 })
}

function toggleTag(tag) {
  const idx = selectedTags.value.indexOf(tag)
  if (idx === -1) {
    if (selectedTags.value.length < 5) selectedTags.value.push(tag)
    else uni.showToast({ title: '最多选5个话题', icon: 'none' })
  } else {
    selectedTags.value.splice(idx, 1)
  }
}

function selectService(svc) {
  selectedService.value = svc
  showServicePicker.value = false
}

function goBack() {
  if (content.value || images.value.length) {
    uni.showModal({
      title: '确认放弃',
      content: '编辑内容尚未保存，确定要退出吗？',
      success: (res) => { if (res.confirm) uni.navigateBack() }
    })
  } else {
    uni.navigateBack()
  }
}

async function doPublish() {
  if (!canPublish.value) {
    return uni.showToast({ title: '请至少输入10个字', icon: 'none' })
  }
  uni.showLoading({ title: '发布中...', mask: true })

  // 真实场景：调用 API
  // await post('/api/showcase/publish', { ... })

  setTimeout(() => {
    uni.hideLoading()
    uni.showToast({ title: '发布成功！获得20积分', icon: 'success' })
    setTimeout(() => {
      uni.switchTab({ url: '/pages/showcase/index' })
    }, 1500)
  }, 1000)
}
</script>

<style lang="scss" scoped>
.page-publish { min-height: 100vh; background: var(--background); }

.publish-header {
  height: 44px; background: #fff; display: flex; align-items: center;
  justify-content: space-between; padding: 0 16px;
  border-bottom: 1px solid var(--divider); position: sticky; top: 0; z-index: 100;
}
.back-btn { font-size: 16px; color: var(--muted); cursor: pointer; }
.header-title { font-size: 17px; font-weight: 700; color: var(--secondary); }
.publish-btn {
  font-size: 14px; font-weight: 700; color: var(--muted);
  cursor: pointer; transition: color 0.2s;
  &.active { color: var(--primary); }
}

.publish-body { padding: 16px; }

.form-section { margin-bottom: 20px; }
.form-label { font-size: 13px; font-weight: 700; color: var(--secondary); display: block; margin-bottom: 8px; }
.form-hint { font-size: 12px; color: var(--muted); font-weight: 400; }

.service-picker {
  background: var(--surface); border-radius: var(--radius-md);
  padding: 12px 14px; display: flex; align-items: center;
  justify-content: space-between; cursor: pointer;
  box-shadow: var(--shadow-sm);
}
.picker-placeholder { font-size: 14px; color: var(--muted); }
.picker-value { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--secondary); font-weight: 600; }
.picker-name { }
.picker-arrow { font-size: 16px; color: var(--muted); }

.content-input {
  width: calc(100%); border: 1.5px solid var(--divider); border-radius: var(--radius-md);
  padding: 12px 14px; font-size: 14px; color: var(--secondary); line-height: 1.7;
  background: var(--surface); font-family: inherit; min-height: 120px;
  box-sizing: border-box; outline: none; resize: none;
  transition: border-color 0.2s;
  &:focus { border-color: var(--primary); }
  &::placeholder { color: var(--muted); }
}
.char-count { font-size: 11px; color: var(--muted); text-align: right; display: block; margin-top: 4px; }

.img-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 8px;
}
.img-item { position: relative; aspect-ratio: 1; }
.img-preview {
  width: 100%; height: 100%; border-radius: var(--radius-sm);
  display: flex; align-items: center; justify-content: center;
}
.preview-emoji { font-size: 32px; }
.img-remove {
  position: absolute; top: -6px; right: -6px;
  width: 20px; height: 20px; border-radius: 50%;
  background: rgba(0,0,0,0.5); color: #fff;
  font-size: 10px; display: flex; align-items: center; justify-content: center;
  cursor: pointer;
}

.img-add {
  aspect-ratio: 1; border: 1.5px dashed var(--divider); border-radius: var(--radius-sm);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 4px; cursor: pointer; background: var(--surface);
}
.add-icon { font-size: 24px; color: var(--muted); font-weight: 300; }
.add-text { font-size: 11px; color: var(--muted); }

.upload-tip { font-size: 11px; color: var(--primary); display: block; margin-bottom: 8px; }

.tags-row { display: flex; flex-wrap: wrap; gap: 8px; }
.tag-item {
  padding: 6px 14px; border-radius: 16px; font-size: 12px; font-weight: 500;
  background: var(--surface); color: var(--secondary); border: 1px solid var(--divider);
  cursor: pointer; transition: all 0.2s;
  &.selected { background: rgba(255,140,66,0.1); border-color: var(--primary); color: var(--primary); }
}

.privacy-tip {
  background: #FFF9E6; border-radius: var(--radius-sm); padding: 10px 12px;
  font-size: 11px; color: #C9A000; line-height: 1.5;
}

// 服务选择弹层
.picker-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 200;
  display: flex; align-items: flex-end;
}
.picker-panel {
  background: #fff; border-radius: 16px 16px 0 0;
  width: 100%; max-height: 70vh;
  padding-bottom: env(safe-area-inset-bottom);
}
.picker-panel-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 16px; border-bottom: 1px solid var(--divider);
}
.pp-title { font-size: 16px; font-weight: 700; color: var(--secondary); }
.pp-close { font-size: 18px; color: var(--muted); cursor: pointer; }
.picker-list { max-height: 50vh; overflow-y: auto; padding: 8px 16px; }
.picker-item {
  display: flex; align-items: center; gap: 10px;
  padding: 12px 0; border-bottom: 1px solid var(--divider);
  cursor: pointer;
  &:last-child { border-bottom: none; }
  &.selected .pi-name { color: var(--primary); }
}
.pi-emoji { font-size: 24px; }
.pi-info { flex: 1; }
.pi-name { font-size: 14px; font-weight: 600; color: var(--secondary); display: block; }
.pi-date { font-size: 11px; color: var(--muted); display: block; margin-top: 2px; }
.pi-check { font-size: 18px; }
</style>
