<template>
  <view class="page-product">
    <!-- 顶部导航 -->
    <view class="top-nav">
      <view class="back-btn" @click="goBack">←</view>
      <view class="nav-tabs">
        <text class="nav-tab" :class="{ active: tab === 'detail' }" @click="tab = 'detail'">商品</text>
        <text class="nav-tab" :class="{ active: tab === 'reviews' }" @click="tab = 'reviews'">评价</text>
      </view>
      <view class="share-btn" @click="share">↗️</view>
    </view>

    <scroll-view class="content" scroll-y>
      <!-- 商品轮播图 -->
      <view class="product-gallery">
        <swiper class="gallery-swiper" :autoplay="true" :interval="3000" circular @change="onImgChange">
          <swiper-item v-for="(img, i) in product.images" :key="i">
            <view class="gallery-img" :style="{ background: getImgBg(i) }">
              <text class="gallery-emoji">{{ getImgEmoji(i) }}</text>
            </view>
          </swiper-item>
        </swiper>
        <view class="img-dots">
          <view
            v-for="(_, i) in product.images"
            :key="i"
            class="img-dot"
            :class="{ active: imgIndex === i }"
          />
        </view>
      </view>

      <!-- 价格区域 -->
      <view class="price-section">
        <view class="price-row">
          <text class="price num">¥{{ product.price }}</text>
          <text class="origin num" v-if="product.origin_price">¥{{ product.origin_price }}</text>
          <view class="discount-tag" v-if="product.origin_price">
            {{ Math.round(product.price / product.origin_price * 10) }}折
          </view>
        </view>
        <view class="activity-row">
          <view class="activity-tag" v-for="a in activities" :key="a">{{ a }}</view>
        </view>
      </view>

      <!-- 商品名称 -->
      <view class="name-section">
        <text class="product-name">{{ product.name }}</text>
        <text class="product-desc">{{ product.desc }}</text>
        <view class="meta-row">
          <text class="meta-item">🔥 销量 {{ product.sold }}</text>
          <text class="meta-item">⭐ 好评率 {{ product.rating }}%</text>
          <text class="meta-item">📦 剩余 {{ product.stock }}件</text>
        </view>
      </view>

      <!-- 服务保障 -->
      <view class="guarantee-section">
        <view class="section-title">服务保障</view>
        <view class="guarantee-list">
          <view v-for="g in guarantees" :key="g.text" class="guarantee-item">
            <text>{{ g.icon }}</text>
            <text class="g-text">{{ g.text }}</text>
          </view>
        </view>
      </view>

      <!-- 商品详情 -->
      <view class="detail-section">
        <view class="section-title">商品详情</view>
        <view class="detail-content">
          <view class="detail-img" :style="{ background: getDetailBg() }">
            <text class="detail-emoji">{{ product.emoji || '🛍️' }}</text>
          </view>
          <view class="detail-img" :style="{ background: 'linear-gradient(135deg,#F5F5F5,#EEEEEE)' }">
            <text style="font-size:14px;color:var(--muted)">商品细节图</text>
          </view>
          <view class="detail-img" :style="{ background: 'linear-gradient(135deg,#F5F5F5,#EEEEEE)' }">
            <text style="font-size:14px;color:var(--muted)">产品参数</text>
          </view>
        </view>
      </view>

      <!-- 评价 -->
      <view class="reviews-section" id="reviews">
        <view class="section-title">商品评价 ({{ product.review_count }})</view>
        <view v-for="r in reviews" :key="r.id" class="review-item">
          <view class="review-header">
            <view class="r-avatar">{{ r.emoji }}</view>
            <view class="r-info">
              <text class="r-name">{{ r.name }}</text>
              <text class="r-date">{{ r.date }}</text>
            </view>
            <text class="r-stars">★★★★★</text>
          </view>
          <text class="r-content">{{ r.content }}</text>
        </view>
      </view>

      <view class="bottom-pad" />
    </scroll-view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="action-icons">
        <view class="action-icon" @click="toggleFav">
          <text>{{ isFav ? '❤️' : '🤍' }}</text>
          <text class="a-label">收藏</text>
        </view>
        <view class="action-icon" @click="goCart">
          <text>🛒</text>
          <view v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</view>
          <text class="a-label">购物车</text>
        </view>
      </view>

      <view class="action-btns">
        <view class="add-cart-btn" @click="addToCart">加入购物车</view>
        <view class="buy-btn" @click="buyNow">立即购买</view>
      </view>
    </view>

    <!-- 规格弹层 -->
    <view class="sku-overlay" v-if="showSku" @click="showSku = false">
      <view class="sku-panel" @click.stop>
        <view class="sku-header">
          <view class="sku-product" :style="{ background: 'linear-gradient(135deg,#FFE0CC,#FFD5B5)' }">
            <text>{{ product.emoji || '🛍️' }}</text>
          </view>
          <view class="sku-info">
            <text class="sku-name">{{ product.name }}</text>
            <text class="sku-price num">¥{{ product.price }}</text>
          </view>
          <text class="sku-close" @click="showSku = false">✕</text>
        </view>

        <view class="sku-section">
          <text class="sku-label">数量</text>
          <view class="sku-qty">
            <view class="qty-btn" @click="qty = Math.max(1, qty - 1)">−</view>
            <text class="qty-num num">{{ qty }}</text>
            <view class="qty-btn" @click="qty++">+</view>
          </view>
        </view>

        <view class="sku-submit" @click="confirmAdd">确定</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const tab = ref('detail')
const imgIndex = ref(0)
const isFav = ref(false)
const cartCount = ref(2)
const showSku = ref(false)
const qty = ref(1)

const product = ref({
  id: 'p1',
  name: '家政专用清洁剂套装',
  desc: '厨房油污净 + 玻璃清洁剂 + 地面护理剂，三件套装。强效去污，杀菌消毒，适用于厨房、卫生间、客厅等多种场景。',
  price: 68,
  origin_price: 98,
  emoji: '🧴',
  category: '清洁用品',
  stock: 520,
  sold: 3200,
  rating: 98,
  review_count: 234,
  images: ['img1', 'img2', 'img3']
})

const reviews = ref([
  { id: 1, name: '张女士', emoji: '👩', date: '04-15', content: '非常好用！油污一喷就掉，瓷砖擦完亮晶晶的，会回购！' },
  { id: 2, name: '王先生', emoji: '👨', date: '04-12', content: '三瓶装很划算，清洁效果好，满意！' },
  { id: 3, name: '李女士', emoji: '👩', date: '04-10', content: '包装严实，没有洒漏。使用方便，喷头设计合理，推荐购买！' }
])

const activities = ['🏷️ 全场满99包邮', '🎁 买3送1纸巾', '⭐ 评价返5元积分']
const guarantees = [
  { icon: '✅', text: '7天无理由退换' },
  { icon: '✅', text: '品质保障 · 假一赔十' },
  { icon: '✅', text: '48小时发货' },
  { icon: '✅', text: '正品保证' }
]

const bgs = [
  'linear-gradient(135deg,#E3F2FD,#BBDEFB)',
  'linear-gradient(135deg,#E8F5E9,#C8E6C9)',
  'linear-gradient(135deg,#FFF3E0,#FFE0CC)'
]
const emojis = ['🧴', '✨', '🧹']

function getImgBg(i) { return bgs[i % bgs.length] }
function getImgEmoji(i) { return emojis[i % emojis.length] }
function getDetailBg() { return 'linear-gradient(135deg,#E8F5E9,#E0F2F0)' }

function onImgChange(e) { imgIndex.value = e.detail.current }

function toggleFav() {
  isFav.value = !isFav.value
  uni.showToast({ title: isFav.value ? '已收藏' : '取消收藏', icon: 'none' })
}

function goBack() { uni.navigateBack() }
function share() { uni.showToast({ title: '分享功能开发中', icon: 'none' }) }
function goCart() { uni.switchTab({ url: '/pages/mall/index' }) }

function addToCart() { showSku.value = true }
function confirmAdd() {
  cartCount.value += qty.value
  showSku.value = false
  uni.showToast({ title: `已加入购物车 ×${qty.value}`, icon: 'success' })
}

function buyNow() {
  uni.showToast({ title: '结算功能开发中', icon: 'none' })
}

onMounted(() => {
  // 从后端获取商品详情
  // const res = await get(`/api/product/detail/${id}`)
})
</script>

<style lang="scss" scoped>
.page-product { min-height: 100vh; background: var(--background); padding-bottom: 70px; }

.top-nav {
  height: 44px; background: rgba(255,255,255,0.95); backdrop-filter: blur(10px);
  display: flex; align-items: center; position: sticky; top: 0; z-index: 100;
  border-bottom: 1px solid var(--divider);
}
.back-btn {
  width: 32px; height: 32px; border-radius: 50%; background: var(--divider);
  display: flex; align-items: center; justify-content: center; font-size: 14px;
  margin-left: 12px; cursor: pointer;
}
.nav-tabs { flex: 1; display: flex; justify-content: center; gap: 20px; }
.nav-tab { font-size: 15px; font-weight: 600; color: var(--muted); cursor: pointer; padding: 8px 0; border-bottom: 2px solid transparent; transition: all 0.2s; &.active { color: var(--secondary); border-color: var(--primary); } }
.share-btn { font-size: 18px; margin-right: 12px; cursor: pointer; }

.content { height: calc(100vh - 44px - 70px); }

.product-gallery { position: relative; height: 300px; }
.gallery-swiper { height: 300px; }
.gallery-img { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 100px; }
.img-dots { position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%); display: flex; gap: 6px; }
.img-dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.5); transition: all 0.3s; &.active { width: 20px; border-radius: 4px; background: #fff; } }

.price-section { background: var(--surface); padding: 14px 16px; }
.price-row { display: flex; align-items: baseline; gap: 8px; margin-bottom: 8px; }
.price { font-size: 28px; font-weight: 700; color: var(--primary); }
.origin { font-size: 14px; color: var(--muted); text-decoration: line-through; }
.discount-tag { background: rgba(255,140,66,0.1); color: var(--primary); font-size: 11px; padding: 2px 6px; border-radius: 4px; font-weight: 700; }
.activity-row { display: flex; flex-wrap: wrap; gap: 6px; }
.activity-tag { background: rgba(0,184,148,0.08); color: var(--accent); font-size: 11px; padding: 3px 8px; border-radius: 4px; font-weight: 500; }

.name-section { background: var(--surface); margin-top: 10px; padding: 14px 16px; }
.product-name { font-size: 17px; font-weight: 700; color: var(--secondary); display: block; margin-bottom: 6px; line-height: 1.4; }
.product-desc { font-size: 13px; color: var(--muted); line-height: 1.6; display: block; margin-bottom: 10px; }
.meta-row { display: flex; gap: 16px; }
.meta-item { font-size: 11px; color: var(--muted); }

.guarantee-section { background: var(--surface); margin-top: 10px; padding: 14px 16px; }
.section-title { font-size: 14px; font-weight: 700; color: var(--secondary); margin-bottom: 12px; }
.guararantee-list { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
.guarantee-item { display: flex; align-items: center; gap: 6px; }
.g-text { font-size: 12px; color: var(--secondary); }

.detail-section { background: var(--surface); margin-top: 10px; padding: 14px 16px; }
.detail-content { display: flex; flex-direction: column; gap: 6px; }
.detail-img { height: 200px; border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; }
.detail-emoji { font-size: 60px; }

.reviews-section { background: var(--surface); margin-top: 10px; padding: 14px 16px 0; }
.review-item { padding: 12px 0; border-bottom: 1px solid var(--divider); &:last-child { border-bottom: none; } }
.review-header { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.r-avatar { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg,#FFE0CC,#FFD5B5); display: flex; align-items: center; justify-content: center; font-size: 16px; }
.r-info { flex: 1; }
.r-name { font-size: 13px; font-weight: 600; color: var(--secondary); display: block; }
.r-date { font-size: 11px; color: var(--muted); display: block; }
.r-stars { color: #FFB800; font-size: 12px; }
.r-content { font-size: 13px; color: #636E72; line-height: 1.6; display: block; }

.bottom-pad { height: 20px; }

.bottom-bar {
  position: fixed; bottom: 0; left: 0; right: 0; height: 70px;
  background: #fff; border-top: 1px solid var(--divider);
  padding: 10px 14px; padding-bottom: env(safe-area-inset-bottom);
  display: flex; align-items: center; gap: 10px; z-index: 100;
}

.action-icons { display: flex; gap: 8px; }
.action-icon {
  display: flex; flex-direction: column; align-items: center; gap: 1px;
  font-size: 20px; cursor: pointer; padding: 4px 8px; position: relative;
}
.a-label { font-size: 9px; color: var(--muted); }
.cart-badge {
  position: absolute; top: 0; right: 2px;
  background: var(--primary); color: #fff; font-size: 9px;
  min-width: 14px; height: 14px; border-radius: 7px;
  display: flex; align-items: center; justify-content: center; font-weight: 700;
  padding: 0 3px;
}

.action-btns { flex: 1; display: flex; gap: 8px; }

.add-cart-btn {
  flex: 1; background: rgba(255,140,66,0.1); color: var(--primary);
  border-radius: 20px; padding: 12px; text-align: center;
  font-size: 14px; font-weight: 700; cursor: pointer;
}
.buy-btn {
  flex: 1; background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: #fff; border-radius: 20px; padding: 12px; text-align: center;
  font-size: 14px; font-weight: 700; cursor: pointer;
}

.sku-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 200;
  display: flex; align-items: flex-end;
}

.sku-panel {
  background: #fff; border-radius: 16px 16px 0 0;
  padding: 20px 16px; padding-bottom: calc(20px + env(safe-area-inset-bottom));
  width: 100%;
}

.sku-header { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 20px; }
.sku-product { width: 72px; height: 72px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; font-size: 32px; flex-shrink: 0; }
.sku-info { flex: 1; }
.sku-name { font-size: 15px; font-weight: 600; color: var(--secondary); display: block; margin-bottom: 6px; }
.sku-price { font-size: 20px; font-weight: 700; color: var(--primary); }
.sku-close { font-size: 18px; color: var(--muted); padding: 4px; cursor: pointer; }

.sku-section { margin-bottom: 20px; }
.sku-label { font-size: 13px; font-weight: 600; color: var(--secondary); display: block; margin-bottom: 10px; }
.sku-qty { display: flex; align-items: center; gap: 12px; }
.qty-btn { width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--divider); display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 700; cursor: pointer; }
.qty-num { font-size: 16px; font-weight: 700; color: var(--secondary); width: 32px; text-align: center; }

.sku-submit {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: #fff; border-radius: 24px; padding: 14px; text-align: center;
  font-size: 15px; font-weight: 700; cursor: pointer;
}
</style>
