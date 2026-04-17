<template>
  <view class="page-fav">
    <view class="fav-header">
      <text class="back-btn" @click="goBack">←</text>
      <text class="header-title">我的收藏</text>
      <text class="edit-btn" @click="toggleEdit">{{ isEdit ? '完成' : '管理' }}</text>
    </view>

    <scroll-view class="content" scroll-y v-if="favorites.length > 0">
      <view class="fav-list">
        <view
          v-for="item in favorites"
          :key="item.id"
          class="fav-card"
          :class="{ selected: selectedIds.has(item.id) }"
        >
          <!-- 选择框（编辑模式） -->
          <view class="check-btn" v-if="isEdit" @click="toggleSelect(item.id)">
            <text>{{ selectedIds.has(item.id) ? '✅' : '⬜' }}</text>
          </view>

          <!-- 商品 -->
          <view class="fav-img" :style="{ background: 'linear-gradient(135deg,#FFE0CC,#FFD5B5)' }">
            <text class="fav-emoji">{{ item.emoji }}</text>
          </view>
          <view class="fav-info" @click="goService(item)">
            <text class="fav-name">{{ item.name }}</text>
            <text class="fav-desc">{{ item.desc }}</text>
            <view class="fav-bottom">
              <text class="fav-price num">¥{{ item.price }}</text>
              <text class="fav-sold">已售{{ item.sold }}</text>
            </view>
          </view>
          <text class="fav-arrow">›</text>
        </view>
      </view>
    </scroll-view>

    <!-- 空状态 -->
    <view class="empty-fav" v-else>
      <text class="empty-icon">❤️</text>
      <text class="empty-title">暂无收藏</text>
      <text class="empty-sub">去首页发现心仪的服务吧～</text>
      <view class="empty-btn" @click="goHome">去逛逛</view>
    </view>

    <!-- 底部删除栏 -->
    <view class="bottom-bar" v-if="isEdit && selectedIds.size > 0">
      <text class="sel-count">已选择 {{ selectedIds.size }} 项</text>
      <view class="delete-btn" @click="deleteSelected">删除</view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const isEdit = ref(false)
const selectedIds = ref(new Set())

const favorites = ref([
  { id: 's1', name: '全屋深度保洁 · 4小时精洗', desc: '全屋深度精洗，覆盖客厅、卧室...', price: 189, sold: '2.3万', emoji: '🧹' },
  { id: 's4', name: '油烟机拆洗 · 附赠消杀', desc: '深度拆洗油烟机，去除陈年油垢...', price: 99, sold: '5.1万', emoji: '🔥' },
  { id: 's3', name: '专业育婴师 · 持证上岗', desc: '专业育婴师，持有国家认证证书...', price: 150, sold: '8200', emoji: '👶' }
])

function toggleEdit() { isEdit.value = !isEdit.value }

function toggleSelect(id) {
  if (selectedIds.value.has(id)) selectedIds.value.delete(id)
  else selectedIds.value.add(id)
  selectedIds.value = new Set(selectedIds.value)
}

function deleteSelected() {
  favorites.value = favorites.value.filter(f => !selectedIds.value.has(f.id))
  selectedIds.value = new Set()
  isEdit.value = false
  uni.showToast({ title: '已删除', icon: 'success' })
}

function goBack() { uni.navigateBack() }
function goHome() { uni.switchTab({ url: '/pages/home/index' }) }
function goService(item) { if (!isEdit.value) uni.navigateTo({ url: `/pages/service/index?id=${item.id}` }) }
</script>

<style lang="scss" scoped>
.page-fav { min-height: 100vh; background: var(--background); }
.fav-header { height: 44px; background: #fff; display: flex; align-items: center; padding: 0 16px; border-bottom: 1px solid var(--divider); position: sticky; top: 0; z-index: 100; }
.back-btn { font-size: 18px; }
.header-title { flex: 1; text-align: center; font-size: 17px; font-weight: 700; color: var(--secondary); }
.edit-btn { font-size: 13px; color: var(--primary); font-weight: 600; cursor: pointer; }
.content { height: calc(100vh - 44px - 60px); }
.fav-list { padding: 12px 16px; }
.fav-card { display: flex; align-items: center; gap: 10px; background: var(--surface); border-radius: var(--radius-md); padding: 12px; margin-bottom: 10px; box-shadow: var(--shadow-sm); &.selected { background: rgba(255,140,66,0.04); border: 1px solid rgba(255,140,66,0.2); } }
.check-btn { font-size: 20px; cursor: pointer; flex-shrink: 0; }
.fav-img { width: 64px; height: 64px; border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; font-size: 28px; flex-shrink: 0; }
.fav-info { flex: 1; }
.fav-name { font-size: 13px; font-weight: 600; color: var(--secondary); display: block; margin-bottom: 2px; }
.fav-desc { font-size: 11px; color: var(--muted); display: block; margin-bottom: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fav-bottom { display: flex; justify-content: space-between; align-items: center; }
.fav-price { font-size: 15px; font-weight: 700; color: var(--primary); }
.fav-sold { font-size: 11px; color: var(--muted); }
.fav-arrow { font-size: 18px; color: var(--muted); }
.empty-fav { display: flex; flex-direction: column; align-items: center; padding: 80px 0; gap: 8px; }
.empty-icon { font-size: 64px; }
.empty-title { font-size: 16px; font-weight: 600; color: var(--secondary); }
.empty-sub { font-size: 13px; color: var(--muted); }
.empty-btn { background: var(--primary); color: #fff; padding: 10px 32px; border-radius: 20px; font-size: 14px; font-weight: 700; margin-top: 12px; cursor: pointer; }
.bottom-bar { position: fixed; bottom: 0; left: 0; right: 0; height: 60px; background: #fff; border-top: 1px solid var(--divider); display: flex; align-items: center; justify-content: space-between; padding: 0 16px; z-index: 100; }
.sel-count { font-size: 13px; color: var(--muted); }
.delete-btn { background: var(--danger); color: #fff; padding: 10px 24px; border-radius: 20px; font-size: 14px; font-weight: 700; cursor: pointer; }
</style>
