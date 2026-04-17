<template>
  <view class="page-mall">
    <!-- 顶部搜索栏 -->
    <view class="mall-header">
      <view class="search-bar" @click="goSearch">
        <text class="icon">🔍</text>
        <text class="placeholder">搜索商品/清洁用品</text>
      </view>
      <view class="cart-btn" @click="goCart">
        <text>🛒</text>
        <view v-if="cartCount > 0" class="cart-badge">{{ cartCount > 99 ? '99+' : cartCount }}</view>
      </view>
    </view>

    <scroll-view class="content" scroll-y>
      <!-- Banner -->
      <view class="mall-banner" @click="goPromo">
        <view class="banner-content">
          <text class="banner-tag">🏠 家政严选</text>
          <text class="banner-title">品质好物<br>让家更温馨</text>
          <text class="banner-sub">精选家政必备好物，官方严选品质保障</text>
          <view class="banner-cta">立即选购 ›</view>
        </view>
        <text class="banner-illust">🛒</text>
      </view>

      <!-- 分类 Tab -->
      <view class="cat-tabs">
        <view
          v-for="cat in categories"
          :key="cat"
          class="cat-tab"
          :class="{ active: currentCat === cat }"
          @click="switchCat(cat)"
        >
          {{ cat }}
        </view>
      </view>

      <!-- 商品网格 -->
      <view class="product-grid">
        <view
          v-for="item in filteredProducts"
          :key="item.id"
          class="product-card"
          @click="goProduct(item)"
        >
          <view class="product-img" :style="{ background: getProductBg(item) }">
            <text class="product-emoji">{{ getProductEmoji(item) }}</text>
            <view class="stock-tag" v-if="item.stock < 50">仅剩{{ item.stock }}件</view>
          </view>
          <view class="product-info">
            <text class="product-name">{{ item.name }}</text>
            <text class="product-desc">{{ item.desc }}</text>
            <view class="product-bottom">
              <view class="product-price">
                <text class="price num">¥{{ item.price }}</text>
                <text class="origin num" v-if="item.origin_price">¥{{ item.origin_price }}</text>
              </view>
              <view class="add-btn" @click.stop="addToCart(item)">+</view>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>

    <!-- 购物车悬浮按钮 -->
    <view class="cart-float" @click="goCart" v-if="cartCount > 0">
      <text class="cart-icon">🛒</text>
      <view class="cart-float-badge">{{ cartCount }}</view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const categories = ['全部', '清洁用品', '床品', '智能家电', '收纳用品', '厨房用品']
const currentCat = ref('全部')
const cartCount = ref(2)

const products = ref([
  { id: 'p1', name: '家政专用清洁剂套装', desc: '厨房油污净+玻璃清洁剂+地面护理剂', price: 68, origin_price: 98, category: '清洁用品', stock: 520, sold: 3200, tags: ['爆款'] },
  { id: 'p2', name: '抗菌防螨床品套装', desc: '抗菌面料，防螨防过敏，提升睡眠质量', price: 268, origin_price: 398, category: '床品', stock: 180, sold: 890, tags: ['抗菌'] },
  { id: 'p3', name: '智能扫地机器人', desc: '激光导航APP控制，自动回充，扫拖一体', price: 1299, origin_price: 1899, category: '智能家电', stock: 45, sold: 234, tags: ['智能', '爆款'] },
  { id: 'p4', name: '分类收纳盒套装', desc: '6件套，衣柜/抽屉专用，透明可视', price: 45, origin_price: 68, category: '收纳用品', stock: 890, sold: 4100, tags: ['收纳'] },
  { id: 'p5', name: '进口除螨仪', desc: '紫外线杀菌除螨，热风除湿，床上专用', price: 399, origin_price: 599, category: '清洁家电', stock: 120, sold: 560, tags: ['除螨'] },
  { id: 'p6', name: '厨房定时器智能套装', desc: '做饭计时器套装，精准控时烹饪好帮手', price: 35, origin_price: 55, category: '厨房用品', stock: 670, sold: 2200, tags: ['厨房'] }
])

const filteredProducts = computed(() => {
  if (currentCat.value === '全部') return products.value
  return products.value.filter(p => p.category === currentCat.value || p.category === '清洁家电')
})

function switchCat(cat) { currentCat.value = cat }

function getProductBg(item) {
  const bgs = {
    '清洁用品': 'linear-gradient(135deg,#E3F2FD,#BBDEFB)',
    '床品': 'linear-gradient(135deg,#F3E5F5,#E1BEE7)',
    '智能家电': 'linear-gradient(135deg,#E8F5E9,#A5D6A7)',
    '收纳用品': 'linear-gradient(135deg,#FFF8E1,#FFE082)',
    '厨房用品': 'linear-gradient(135deg,#FFE0B2,#FFCC80)',
    '清洁家电': 'linear-gradient(135deg,#B2EBF2,#80DEEA)'
  }
  return bgs[item.category] || 'linear-gradient(135deg,#F5F5F5,#EEEEEE)'
}

function getProductEmoji(item) {
  const emojis = { '清洁用品': '🧴', '床品': '🛏️', '智能家电': '🤖', '收纳用品': '📦', '厨房用品': '🍳', '清洁家电': '✨' }
  return emojis[item.category] || '🛍️'
}

function goSearch() { uni.navigateTo({ url: '/pages/search/index' }) }
function goCart() { uni.navigateTo({ url: '/pages/mall/cart' }) }
function goProduct(item) { uni.navigateTo({ url: `/pages/mall/product?id=${item.id}` }) }
function goPromo() { uni.showToast({ title: '活动页开发中', icon: 'none' }) }
function addToCart(item) { cartCount.value++; uni.showToast({ title: '已加入购物车', icon: 'success' }) }
</script>

<style lang="scss" scoped>
.page-mall { min-height: 100vh; background: var(--background); }
.mall-header {
  position: sticky; top: 0; z-index: 100; background: #fff;
  padding: 10px 16px; display: flex; gap: 12px; align-items: center;
  border-bottom: 1px solid var(--divider);
}
.search-bar {
  flex: 1; background: #F5F5F5; border-radius: 20px;
  padding: 8px 14px; display: flex; align-items: center; gap: 6px;
  .placeholder { font-size: 13px; color: var(--muted); }
}
.cart-btn { position: relative; font-size: 24px; }
.cart-badge {
  position: absolute; top: -4px; right: -8px; background: var(--primary);
  color: #fff; font-size: 9px; min-width: 16px; height: 16px;
  border-radius: 8px; display: flex; align-items: center;
  justify-content: center; font-weight: 700; padding: 0 3px;
}
.content { height: calc(100vh - 57px); }
.mall-banner {
  margin: 12px 16px 0; background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  border-radius: var(--radius-lg); padding: 20px 24px;
  display: flex; align-items: center; justify-content: space-between;
  position: relative; overflow: hidden;
  &::before { content: ''; position: absolute; top: -40px; right: -40px; width: 160px; height: 160px; border-radius: 50%; background: rgba(255,255,255,0.1); }
}
.banner-content { display: flex; flex-direction: column; gap: 4px; z-index: 1; }
.banner-tag { background: rgba(255,255,255,0.25); color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 10px; width: fit-content; font-weight: 600; }
.banner-title { font-size: 20px; font-weight: 700; color: #fff; line-height: 1.3; }
.banner-sub { font-size: 12px; color: rgba(255,255,255,0.85); }
.banner-cta { background: #fff; color: var(--primary); font-size: 12px; font-weight: 700; padding: 5px 14px; border-radius: 14px; width: fit-content; margin-top: 6px; }
.banner-illust { font-size: 56px; z-index: 1; }
.cat-tabs { display: flex; padding: 14px 16px 0; gap: 6px; overflow-x: auto; &::-webkit-scrollbar { display: none; } }
.cat-tab {
  padding: 6px 16px; border-radius: 20px; font-size: 13px; font-weight: 600;
  color: var(--secondary); background: var(--surface); white-space: nowrap;
  box-shadow: var(--shadow-sm); cursor: pointer; transition: all 0.2s;
  &.active { background: var(--primary); color: #fff; }
}
.product-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;
  padding: 14px 16px;
}
.product-card {
  background: var(--surface); border-radius: var(--radius-md);
  overflow: hidden; box-shadow: var(--shadow-sm);
}
.product-img {
  height: 120px; display: flex; align-items: center; justify-content: center;
  position: relative; font-size: 40px;
}
.stock-tag {
  position: absolute; bottom: 6px; left: 6px;
  background: rgba(255,107,43,0.9); color: #fff;
  font-size: 10px; padding: 2px 6px; border-radius: 6px; font-weight: 600;
}
.product-info { padding: 10px; }
.product-name { font-size: 13px; font-weight: 600; color: var(--secondary); display: block; margin-bottom: 3px; line-height: 1.3; }
.product-desc { font-size: 11px; color: var(--muted); display: block; margin-bottom: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.product-bottom { display: flex; justify-content: space-between; align-items: center; }
.product-price { display: flex; align-items: baseline; gap: 4px; }
.price { font-size: 15px; font-weight: 700; color: var(--primary); }
.origin { font-size: 11px; color: var(--muted); text-decoration: line-through; }
.add-btn {
  width: 26px; height: 26px; border-radius: 50%; background: var(--primary);
  color: #fff; font-size: 18px; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
}
.cart-float {
  position: fixed; bottom: 90px; right: 16px;
  width: 52px; height: 52px; border-radius: 50%;
  background: var(--primary); box-shadow: var(--shadow-md);
  display: flex; align-items: center; justify-content: center;
  font-size: 24px; z-index: 100;
}
.cart-float-badge {
  position: absolute; top: -4px; right: -4px;
  background: #FF3B3B; color: #fff; font-size: 10px;
  min-width: 20px; height: 20px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; padding: 0 4px; border: 2px solid #fff;
}
</style>
