<template>
  <view class="tab-bar">
    <view
      v-for="tab in tabs"
      :key="tab.path"
      class="tab-item"
      :class="{ active: current === tab.index }"
      @click="switchTab(tab)"
    >
      <view class="tab-icon-wrap" :style="{ position: 'relative' }">
        <text class="tab-icon">{{ tab.icon }}</text>
        <view v-if="tab.index === 1 && orderBadge > 0" class="tab-badge">{{ orderBadge > 9 ? '9+' : orderBadge }}</view>
      </view>
      <text class="tab-label">{{ tab.label }}</text>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  current: {
    type: Number,
    default: 0
  }
})

const tabs = [
  { index: 0, label: '首页', icon: '🏠', path: '/pages/home/index' },
  { index: 1, label: '订单', icon: '📋', path: '/pages/orders/index' },
  { index: 2, label: '发现', icon: '💡', path: '/pages/discover/index' },
  { index: 3, label: '我的', icon: '👤', path: '/pages/mine/index' }
]

// 模拟订单未读数
const orderBadge = ref(3)

function switchTab(tab) {
  if (props.current === tab.index) return
  uni.switchTab({ url: tab.path })
}
</script>

<style lang="scss" scoped>
.tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: #fff;
  display: flex;
  align-items: flex-start;
  justify-content: space-around;
  padding-top: 8px;
  border-top: 1px solid var(--divider);
  box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.04);
  z-index: 200;
  padding-bottom: env(safe-area-inset-bottom);
}

.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 4px 16px;
  cursor: pointer;
  transition: transform 0.15s;
  &:active { transform: scale(0.92); }
}

.tab-icon-wrap { position: relative; }

.tab-icon { font-size: 22px; line-height: 1; }

.tab-label {
  font-size: 10px;
  color: var(--muted);
  font-weight: 500;
  transition: color 0.2s;
}

.tab-item.active .tab-label {
  color: var(--primary);
}

.tab-badge {
  position: absolute;
  top: -4px;
  right: -8px;
  background: #FF3B3B;
  color: #fff;
  font-size: 9px;
  min-width: 16px;
  height: 16px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  padding: 0 4px;
}
</style>
