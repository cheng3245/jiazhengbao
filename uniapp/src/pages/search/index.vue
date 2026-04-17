<template>
  <view class="page-search">
    <!-- 搜索栏 -->
    <view class="search-bar-wrap">
      <view class="search-input-wrap">
        <text class="icon">🔍</text>
        <input
          v-model="keyword"
          class="search-input"
          placeholder="搜索服务/商品/师傅"
          confirm-type="search"
          @confirm="doSearch"
          @input="onInput"
          focus
        />
        <text v-if="keyword" class="clear-btn" @click="keyword = ''">✕</text>
      </view>
      <text class="cancel-btn" @click="goBack">取消</text>
    </view>

    <scroll-view class="content" scroll-y>
      <!-- 搜索建议（输入中） -->
      <view v-if="keyword && suggestions.services.length > 0" class="suggestions">
        <view class="suggestion-title">服务</view>
        <view
          v-for="s in suggestions.services"
          :key="s.id"
          class="suggestion-item"
          @click="goService(s)"
        >
          <text class="s-emoji">{{ s.emoji }}</text>
          <view class="s-info">
            <text class="s-name">{{ s.name }}</text>
            <text class="s-price num">¥{{ s.price }}</text>
          </view>
        </view>

        <view class="suggestion-title">商品</view>
        <view
          v-for="p in suggestions.products"
          :key="p.id"
          class="suggestion-item"
          @click="goProduct(p)"
        >
          <text class="s-emoji">🛍️</text>
          <view class="s-info">
            <text class="s-name">{{ p.name }}</text>
            <text class="s-price num">¥{{ p.price }}</text>
          </view>
        </view>
      </view>

      <!-- 搜索历史 -->
      <view v-else-if="!keyword && history.length > 0" class="history-section">
        <view class="section-header">
          <text class="section-title">搜索历史</text>
          <text class="clear-history" @click="clearHistory">清除</text>
        </view>
        <view class="history-tags">
          <view
            v-for="h in history"
            :key="h"
            class="history-tag"
            @click="keyword = h; doSearch()"
          >
            {{ h }}
          </view>
        </view>
      </view>

      <!-- 热门搜索 -->
      <view class="hot-section" v-if="!keyword">
        <view class="section-header">
          <text class="section-title">🔥 热门搜索</text>
        </view>
        <view class="hot-grid">
          <view
            v-for="(h, i) in hotList"
            :key="h"
            class="hot-item"
            :class="{ top: i < 3 }"
            @click="keyword = h; doSearch()"
          >
            <text class="hot-rank">{{ i + 1 }}</text>
            <text class="hot-name">{{ h }}</text>
          </view>
        </view>
      </view>

      <!-- 搜索结果 -->
      <view v-if="hasSearched && results.length > 0" class="results-section">
        <view class="result-tabs">
          <view
            v-for="tab in resultTabs"
            :key="tab.value"
            class="result-tab"
            :class="{ active: resultTab === tab.value }"
            @click="resultTab = tab.value"
          >
            {{ tab.label }}
          </view>
        </view>

        <view v-if="resultTab === 'service'">
          <view
            v-for="item in serviceResults"
            :key="item.id"
            class="result-card"
            @click="goService(item)"
          >
            <view class="result-img" :style="{ background: item.bg || 'linear-gradient(135deg,#FFE0CC,#FFD5B5)' }">
              <text class="result-emoji">{{ item.emoji }}</text>
            </view>
            <view class="result-info">
              <text class="result-name">{{ item.name }}</text>
              <text class="result-desc">{{ item.desc }}</text>
              <view class="result-bottom">
                <text class="result-price num">¥{{ item.price }}</text>
                <text class="result-sold">已售 {{ item.sold }}</text>
              </view>
            </view>
          </view>
        </view>

        <view v-else-if="resultTab === 'product'">
          <view class="result-grid">
            <view
              v-for="item in productResults"
              :key="item.id"
              class="result-product"
              @click="goProduct(item)"
            >
              <view class="rp-img" :style="{ background: 'linear-gradient(135deg,#E8F5E9,#C8E6C9)' }">
                <text class="rp-emoji">🛍️</text>
              </view>
              <text class="rp-name">{{ item.name }}</text>
              <text class="rp-price num">¥{{ item.price }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 无结果 -->
      <view v-if="hasSearched && results.length === 0" class="empty-result">
        <text class="empty-icon">🔍</text>
        <text class="empty-title">未找到"{{ keyword }}"相关结果</text>
        <text class="empty-sub">试试其他关键词，或浏览服务分类</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'

const keyword = ref('')
const history = ref(['日常保洁', '油烟机清洗', '育婴师'])
const hasSearched = ref(false)
const resultTab = ref('service')

const resultTabs = [
  { label: '服务', value: 'service' },
  { label: '商品', value: 'product' }
]

const suggestions = reactive({ services: [], products: [] })

const hotList = ['日常保洁', '深度保洁', '油烟机清洗', '育婴师', '空调清洗', '老人陪护', '收纳整理', '新居开荒']

const results = ref([])
const serviceResults = ref([
  { id: 's1', name: '全屋深度保洁 · 4小时精洗', desc: '全屋深度精洗，覆盖客厅、卧室...', price: 189, sold: '2.3万', emoji: '🧹', bg: 'linear-gradient(135deg,#FFE0CC,#FFD5B5)' },
  { id: 's4', name: '油烟机拆洗 · 附赠消杀', desc: '深度拆洗油烟机，去除陈年油垢', price: 99, sold: '5.1万', emoji: '🔥', bg: 'linear-gradient(135deg,#E0F7FA,#B2EBF2)' }
])
const productResults = ref([
  { id: 'p1', name: '家政专用清洁剂套装', price: 68 },
  { id: 'p5', name: '进口除螨仪', price: 399 }
])

function onInput() {
  if (!keyword.value) {
    suggestions.services = []
    suggestions.products = []
    return
  }
  // 模拟搜索建议
  suggestions.services = serviceResults.value.filter(s =>
    s.name.includes(keyword.value)
  )
  suggestions.products = productResults.value.filter(p =>
    p.name.includes(keyword.value)
  )
}

function doSearch() {
  if (!keyword.value) return
  hasSearched.value = true
  // 记录历史
  if (!history.value.includes(keyword.value)) {
    history.value.unshift(keyword.value)
  }
  // 真实场景：调用 API
  uni.showLoading({ title: '搜索中...', mask: true })
  setTimeout(() => {
    uni.hideLoading()
    hasSearched.value = true
  }, 300)
}

function clearHistory() {
  history.value = []
  uni.showToast({ title: '历史已清除', icon: 'success' })
}

function goService(item) {
  uni.navigateTo({ url: `/pages/service/index?id=${item.id}` })
}

function goProduct(item) {
  uni.navigateTo({ url: `/pages/mall/product?id=${item.id}` })
}

function goBack() {
  uni.navigateBack()
}
</script>

<style lang="scss" scoped>
.page-search { min-height: 100vh; background: var(--background); }

.search-bar-wrap {
  height: 44px; background: #fff; padding: 6px 12px;
  display: flex; align-items: center; gap: 8px;
  border-bottom: 1px solid var(--divider); position: sticky; top: 0; z-index: 100;
}

.search-input-wrap {
  flex: 1; background: #F5F5F5; border-radius: 18px;
  padding: 6px 12px; display: flex; align-items: center; gap: 6px;
}

.icon { font-size: 14px; color: var(--muted); }

.search-input {
  flex: 1; font-size: 14px; color: var(--secondary);
  background: transparent; border: none; outline: none;
  &::placeholder { color: var(--muted); }
}

.clear-btn { font-size: 12px; color: var(--muted); }

.cancel-btn { font-size: 14px; color: var(--secondary); font-weight: 600; white-space: nowrap; }

.content { height: calc(100vh - 44px); }

.suggestions { padding: 8px 0; }
.suggestion-title { font-size: 12px; color: var(--muted); padding: 8px 16px 4px; font-weight: 600; }
.suggestion-item {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 16px; cursor: pointer;
  &:active { background: #fafaf8; }
}
.s-emoji { font-size: 20px; }
.s-info { flex: 1; display: flex; justify-content: space-between; align-items: center; }
.s-name { font-size: 13px; color: var(--secondary); font-weight: 500; }
.s-price { font-size: 13px; color: var(--primary); font-weight: 700; }

.history-section, .hot-section { padding: 16px 16px 0; }
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.section-title { font-size: 14px; font-weight: 700; color: var(--secondary); }
.clear-history { font-size: 12px; color: var(--muted); }
.history-tags { display: flex; flex-wrap: wrap; gap: 8px; }
.history-tag {
  background: var(--surface); border-radius: 16px; padding: 6px 14px;
  font-size: 13px; color: var(--secondary); box-shadow: var(--shadow-sm);
  cursor: pointer;
}

.hot-grid { display: flex; flex-direction: column; gap: 4px; }
.hot-item {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 12px; background: var(--surface); border-radius: var(--radius-sm);
  cursor: pointer;
  &.top .hot-rank { color: var(--primary); font-weight: 700; }
  &:active { background: var(--divider); }
}
.hot-rank { font-size: 14px; color: var(--muted); width: 20px; text-align: center; }
.hot-name { font-size: 14px; color: var(--secondary); font-weight: 500; }

.results-section { padding: 12px 16px 0; }
.result-tabs {
  display: flex; gap: 4px; margin-bottom: 12px;
}
.result-tab {
  padding: 6px 20px; border-radius: 16px; font-size: 13px; font-weight: 600;
  color: var(--muted); background: var(--surface); cursor: pointer;
  &.active { background: var(--primary); color: #fff; }
}

.result-card {
  display: flex; gap: 12px; background: var(--surface);
  border-radius: var(--radius-md); padding: 12px; margin-bottom: 10px;
  box-shadow: var(--shadow-sm);
}
.result-img {
  width: 64px; height: 64px; border-radius: var(--radius-sm);
  display: flex; align-items: center; justify-content: center;
  font-size: 28px; flex-shrink: 0;
}
.result-info { flex: 1; }
.result-name { font-size: 14px; font-weight: 600; color: var(--secondary); display: block; margin-bottom: 3px; }
.result-desc { font-size: 12px; color: var(--muted); display: block; margin-bottom: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.result-bottom { display: flex; justify-content: space-between; align-items: center; }
.result-price { font-size: 15px; font-weight: 700; color: var(--primary); }
.result-sold { font-size: 11px; color: var(--muted); }

.result-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.result-product {
  background: var(--surface); border-radius: var(--radius-md); overflow: hidden;
  box-shadow: var(--shadow-sm);
}
.rp-img { height: 100px; display: flex; align-items: center; justify-content: center; font-size: 36px; }
.rp-name { font-size: 13px; font-weight: 600; color: var(--secondary); display: block; padding: 8px 8px 2px; }
.rp-price { font-size: 14px; font-weight: 700; color: var(--primary); display: block; padding: 0 8px 8px; }

.empty-result {
  display: flex; flex-direction: column; align-items: center;
  padding: 80px 0; gap: 8px;
}
.empty-icon { font-size: 60px; margin-bottom: 8px; }
.empty-title { font-size: 16px; font-weight: 600; color: var(--secondary); }
.empty-sub { font-size: 13px; color: var(--muted); }
</style>
