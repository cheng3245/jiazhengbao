<template>
  <view class="page-cart">
    <!-- 顶部 -->
    <view class="cart-header">
      <text class="header-title">购物车</text>
      <text class="edit-btn" @click="toggleEdit">{{ isEdit ? '完成' : '编辑' }}</text>
    </view>

    <scroll-view class="content" scroll-y v-if="cartItems.length > 0">
      <view class="cart-list">
        <view
          v-for="item in cartItems"
          :key="item.id"
          class="cart-item"
          :class="{ selected: selectedIds.has(item.id) }"
        >
          <!-- 选择框 -->
          <view class="check-btn" @click="toggleSelect(item.id)">
            <text>{{ selectedIds.has(item.id) ? '✅' : '⬜' }}</text>
          </view>

          <!-- 商品图 -->
          <view class="item-img" :style="{ background: getItemBg(item) }">
            <text class="item-emoji">{{ getItemEmoji(item) }}</text>
          </view>

          <!-- 商品信息 -->
          <view class="item-info">
            <text class="item-name">{{ item.product.name }}</text>
            <text class="item-desc">{{ item.product.desc }}</text>
            <view class="item-bottom">
              <text class="item-price num">¥{{ item.product.price }}</text>
              <!-- 数量控制 -->
              <view class="qty-control">
                <view class="qty-btn" @click="changeQty(item, -1)">−</view>
                <text class="qty-num num">{{ item.quantity }}</text>
                <view class="qty-btn" @click="changeQty(item, 1)">+</view>
              </view>
            </view>
          </view>

          <!-- 删除按钮（编辑模式） -->
          <view v-if="isEdit" class="delete-btn" @click="removeItem(item)">🗑</view>
        </view>
      </view>

      <!-- 推荐 -->
      <view class="recommend-section">
        <text class="section-title">— 为你推荐 —</text>
        <view class="recommend-scroll">
          <view v-for="p in recommends" :key="p.id" class="rec-item" @click="goProduct(p)">
            <view class="rec-img" :style="{ background: 'linear-gradient(135deg,#E8F5E9,#C8E6C9)' }">
              <text>🛍️</text>
            </view>
            <text class="rec-name">{{ p.name }}</text>
            <text class="rec-price num">¥{{ p.price }}</text>
          </view>
        </view>
      </view>
    </scroll-view>

    <!-- 空购物车 -->
    <view class="empty-cart" v-else>
      <text class="empty-icon">🛒</text>
      <text class="empty-title">购物车是空的</text>
      <text class="empty-sub">去看看有什么好东西吧～</text>
      <view class="empty-btn" @click="goMall">去逛逛</view>
    </view>

    <!-- 底部结算栏 -->
    <view class="bottom-bar" v-if="cartItems.length > 0">
      <view class="select-all" @click="toggleSelectAll">
        <text>{{ selectedIds.size === cartItems.length ? '✅' : '⬜' }}</text>
        <text class="select-label">全选</text>
      </view>

      <view class="total-info" v-if="!isEdit">
        <text class="total-label">合计：</text>
        <text class="total-price num">¥{{ totalPrice }}</text>
      </view>

      <view class="submit-btn" :class="{ disabled: selectedIds.size === 0 }" @click="checkout" v-if="!isEdit">
        结算 ({{ selectedIds.size }})
      </view>
      <view class="submit-btn delete-action" @click="deleteSelected" v-else>
        删除 ({{ selectedIds.size }})
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const isEdit = ref(false)
const selectedIds = ref(new Set(['cart1', 'cart2']))

const cartItems = ref([
  {
    id: 'cart1',
    quantity: 1,
    product: { id: 'p1', name: '家政专用清洁剂套装', desc: '厨房油污净+玻璃清洁剂', price: 68, category: '清洁用品' }
  },
  {
    id: 'cart2',
    quantity: 2,
    product: { id: 'p4', name: '分类收纳盒套装', desc: '6件套，衣柜/抽屉专用', price: 45, category: '收纳用品' }
  }
])

const recommends = ref([
  { id: 'p2', name: '抗菌防螨床品套装', price: 268 },
  { id: 'p5', name: '进口除螨仪', price: 399 },
  { id: 'p3', name: '智能扫地机器人', price: 1299 },
  { id: 'p6', name: '厨房定时器套装', price: 35 }
])

const totalPrice = computed(() => {
  return cartItems.value
    .filter(item => selectedIds.value.has(item.id))
    .reduce((sum, item) => sum + item.product.price * item.quantity, 0)
})

function toggleEdit() { isEdit.value = !isEdit.value }

function toggleSelect(id) {
  if (selectedIds.value.has(id)) {
    selectedIds.value.delete(id)
  } else {
    selectedIds.value.add(id)
  }
  selectedIds.value = new Set(selectedIds.value)
}

function toggleSelectAll() {
  if (selectedIds.value.size === cartItems.value.length) {
    selectedIds.value = new Set()
  } else {
    selectedIds.value = new Set(cartItems.value.map(i => i.id))
  }
}

function changeQty(item, delta) {
  item.quantity = Math.max(1, item.quantity + delta)
}

function removeItem(item) {
  cartItems.value = cartItems.value.filter(i => i.id !== item.id)
}

function deleteSelected() {
  cartItems.value = cartItems.value.filter(i => !selectedIds.value.has(i.id))
  selectedIds.value = new Set()
  uni.showToast({ title: '已删除', icon: 'success' })
}

function checkout() {
  if (selectedIds.value.size === 0) return
  uni.showToast({ title: '结算功能开发中', icon: 'none' })
}

function getItemBg(item) {
  const bgs = {
    '清洁用品': 'linear-gradient(135deg,#E3F2FD,#BBDEFB)',
    '收纳用品': 'linear-gradient(135deg,#FFF8E1,#FFE082)'
  }
  return bgs[item.product.category] || 'linear-gradient(135deg,#F5F5F5,#EEEEEE)'
}

function getItemEmoji(item) {
  const e = { '清洁用品': '🧴', '收纳用品': '📦' }
  return e[item.product.category] || '🛍️'
}

function goMall() { uni.switchTab({ url: '/pages/mall/index' }) }
function goProduct(p) { uni.navigateTo({ url: `/pages/mall/product?id=${p.id}` }) }
</script>

<style lang="scss" scoped>
.page-cart { min-height: 100vh; background: var(--background); display: flex; flex-direction: column; }
.cart-header {
  height: 44px; background: #fff; display: flex; align-items: center;
  justify-content: center; border-bottom: 1px solid var(--divider); position: sticky; top: 0; z-index: 100;
}
.header-title { font-size: 17px; font-weight: 700; color: var(--secondary); }
.edit-btn { position: absolute; right: 16px; font-size: 13px; color: var(--primary); font-weight: 600; }

.content { flex: 1; height: calc(100vh - 44px - 60px); }

.cart-list { padding: 12px 16px; }

.cart-item {
  display: flex; align-items: center; gap: 10px;
  background: var(--surface); border-radius: var(--radius-md);
  padding: 12px; margin-bottom: 10px; box-shadow: var(--shadow-sm);
  transition: opacity 0.2s;
  &.selected { background: rgba(255,140,66,0.04); }
}

.check-btn { font-size: 20px; cursor: pointer; flex-shrink: 0; }

.item-img {
  width: 64px; height: 64px; border-radius: var(--radius-sm);
  display: flex; align-items: center; justify-content: center;
  font-size: 28px; flex-shrink: 0;
}

.item-info { flex: 1; }
.item-name { font-size: 13px; font-weight: 600; color: var(--secondary); display: block; margin-bottom: 2px; }
.item-desc { font-size: 11px; color: var(--muted); display: block; margin-bottom: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.item-bottom { display: flex; justify-content: space-between; align-items: center; }
.item-price { font-size: 15px; font-weight: 700; color: var(--primary); }

.qty-control {
  display: flex; align-items: center; gap: 0;
  border: 1px solid var(--divider); border-radius: 6px; overflow: hidden;
}
.qty-btn {
  width: 28px; height: 28px; display: flex; align-items: center; justify-content: center;
  font-size: 16px; font-weight: 700; color: var(--secondary); cursor: pointer;
  background: #F9F9F9;
}
.qty-num { width: 28px; text-align: center; font-size: 14px; color: var(--secondary); }

.delete-btn { font-size: 18px; color: var(--danger); padding: 4px 6px; cursor: pointer; }

.recommend-section { padding: 16px; }
.section-title { font-size: 13px; color: var(--muted); text-align: center; display: block; margin-bottom: 12px; }
.recommend-scroll { display: flex; gap: 12px; overflow-x: auto; &::-webkit-scrollbar { display: none; } }
.rec-item {
  min-width: 100px; background: var(--surface); border-radius: var(--radius-md);
  overflow: hidden; box-shadow: var(--shadow-sm); cursor: pointer;
}
.rec-img { height: 80px; display: flex; align-items: center; justify-content: center; font-size: 28px; }
.rec-name { font-size: 12px; font-weight: 600; color: var(--secondary); display: block; padding: 6px 8px 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rec-price { font-size: 13px; font-weight: 700; color: var(--primary); display: block; padding: 0 8px 8px; }

.empty-cart {
  flex: 1; display: flex; flex-direction: column; align-items: center;
  justify-content: center; gap: 8px; padding: 80px 0;
}
.empty-icon { font-size: 64px; margin-bottom: 8px; }
.empty-title { font-size: 16px; font-weight: 600; color: var(--secondary); }
.empty-sub { font-size: 13px; color: var(--muted); margin-bottom: 16px; }
.empty-btn {
  background: var(--primary); color: #fff; padding: 10px 32px;
  border-radius: 20px; font-size: 14px; font-weight: 700;
}

.bottom-bar {
  height: 60px; background: #fff; border-top: 1px solid var(--divider);
  padding: 0 16px; display: flex; align-items: center; gap: 12px;
  position: sticky; bottom: 0; z-index: 100;
}

.select-all { display: flex; align-items: center; gap: 4px; font-size: 14px; color: var(--secondary); cursor: pointer; }
.select-label { font-size: 13px; }

.total-info { flex: 1; display: flex; align-items: baseline; justify-content: flex-end; gap: 4px; }
.total-label { font-size: 12px; color: var(--muted); }
.total-price { font-size: 18px; font-weight: 700; color: var(--primary); }

.submit-btn {
  background: var(--primary); color: #fff; padding: 12px 24px; border-radius: 20px;
  font-size: 14px; font-weight: 700; cursor: pointer;
  &.disabled { opacity: 0.5; pointer-events: none; }
  &.delete-action { background: var(--danger); }
}
</style>
