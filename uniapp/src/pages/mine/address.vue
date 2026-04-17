<template>
  <view class="page-address">
    <!-- 顶部 -->
    <view class="address-header">
      <text class="back-btn" @click="goBack">←</text>
      <text class="header-title">地址管理</text>
      <text class="add-btn" @click="goAdd">添加</text>
    </view>

    <!-- 地址列表 -->
    <scroll-view class="content" scroll-y>
      <view class="address-list">
        <view
          v-for="addr in addresses"
          :key="addr.id"
          class="address-card"
          :class="{ default: addr.is_default }"
        >
          <!-- 默认标签 -->
          <view class="default-tag" v-if="addr.is_default">默认</view>

          <!-- 地址内容 -->
          <view class="addr-main" @click="selectAddress(addr)">
            <view class="addr-user-row">
              <text class="addr-name">{{ addr.name }}</text>
              <text class="addr-phone">{{ addr.phone }}</text>
            </view>
            <text class="addr-detail">{{ addr.province }}{{ addr.city }}{{ addr.district }}{{ addr.detail }}</text>
          </view>

          <!-- 操作按钮 -->
          <view class="addr-actions">
            <view class="addr-action" @click="setDefault(addr)" v-if="!addr.is_default">
              <text>⭐</text>
              <text>设为默认</text>
            </view>
            <view class="addr-action" @click="editAddress(addr)">
              <text>✏️</text>
              <text>编辑</text>
            </view>
            <view class="addr-action danger" @click="deleteAddress(addr)">
              <text>🗑</text>
              <text>删除</text>
            </view>
          </view>
        </view>

        <!-- 空状态 -->
        <view class="empty-state" v-if="addresses.length === 0">
          <text class="empty-icon">📍</text>
          <text class="empty-title">暂无收货地址</text>
          <text class="empty-sub">添加地址方便预约服务</text>
          <view class="empty-btn" @click="goAdd">添加地址</view>
        </view>
      </view>

      <!-- 底部提示 -->
      <view class="tip-bar" v-if="addresses.length > 0">
        <text>💡 点击地址可选择使用，蓝色为默认地址</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const addresses = ref([
  {
    id: 'a1',
    name: '吴成成',
    phone: '138****8888',
    province: '浙江省',
    city: '杭州市',
    district: '滨江区',
    detail: '龙湖天街3号楼1502室',
    is_default: true
  },
  {
    id: 'a2',
    name: '吴成成',
    phone: '138****8888',
    province: '浙江省',
    city: '杭州市',
    district: '西湖区',
    detail: '文三路123号电商大厦12层',
    is_default: false
  },
  {
    id: 'a3',
    name: '公司',
    phone: '0571-88888888',
    province: '浙江省',
    city: '杭州市',
    district: '余杭区',
    detail: '未来科技城梦想小镇A栋3楼',
    is_default: false
  }
])

function goBack() { uni.navigateBack() }

function goAdd() {
  uni.navigateTo({ url: '/pages/mine/address-edit?mode=add' })
}

function editAddress(addr) {
  uni.navigateTo({ url: `/pages/mine/address-edit?mode=edit&id=${addr.id}` })
}

function setDefault(addr) {
  addresses.value.forEach(a => a.is_default = false)
  addr.is_default = true
  uni.showToast({ title: '已设为默认地址', icon: 'success' })
}

function deleteAddress(addr) {
  uni.showModal({
    title: '确认删除',
    content: '确定要删除该地址吗？',
    success: (res) => {
      if (res.confirm) {
        addresses.value = addresses.value.filter(a => a.id !== addr.id)
        uni.showToast({ title: '已删除', icon: 'success' })
      }
    }
  })
}

function selectAddress(addr) {
  // 返回选中的地址
  uni.showToast({ title: `已选择：${addr.detail}`, icon: 'none' })
}
</script>

<style lang="scss" scoped>
.page-address { min-height: 100vh; background: var(--background); }

.address-header {
  height: 44px; background: #fff; display: flex; align-items: center;
  padding: 0 16px; border-bottom: 1px solid var(--divider);
  position: sticky; top: 0; z-index: 100;
}
.back-btn { font-size: 18px; cursor: pointer; }
.header-title { flex: 1; text-align: center; font-size: 17px; font-weight: 700; color: var(--secondary); }
.add-btn { font-size: 14px; color: var(--primary); font-weight: 600; cursor: pointer; }

.content { height: calc(100vh - 44px); }

.address-list { padding: 12px 16px; }

.address-card {
  background: var(--surface); border-radius: var(--radius-lg);
  padding: 14px; margin-bottom: 10px; box-shadow: var(--shadow-sm);
  position: relative; overflow: hidden;
  border: 2px solid transparent;
  transition: border-color 0.2s;
  cursor: pointer;
  &.default {
    border-color: var(--primary);
    background: rgba(255,140,66,0.03);
  }
}

.default-tag {
  position: absolute; top: 0; right: 0;
  background: var(--primary); color: #fff;
  font-size: 10px; font-weight: 700;
  padding: 3px 10px; border-radius: 0 8px 0 8px;
}

.addr-main { margin-bottom: 10px; }
.addr-user-row { display: flex; align-items: center; gap: 8px; margin-bottom: 5px; }
.addr-name { font-size: 15px; font-weight: 700; color: var(--secondary); }
.addr-phone { font-size: 13px; color: var(--muted); }
.addr-detail { font-size: 13px; color: #636E72; line-height: 1.6; display: block; }

.addr-actions {
  display: flex; gap: 16px; padding-top: 10px;
  border-top: 1px solid var(--divider);
}
.addr-action {
  display: flex; align-items: center; gap: 4px;
  font-size: 12px; color: var(--muted); cursor: pointer;
  &.danger { color: var(--danger); }
}

.empty-state {
  display: flex; flex-direction: column; align-items: center;
  padding: 80px 0; gap: 8px;
}
.empty-icon { font-size: 60px; margin-bottom: 8px; }
.empty-title { font-size: 16px; font-weight: 600; color: var(--secondary); }
.empty-sub { font-size: 13px; color: var(--muted); margin-bottom: 12px; }
.empty-btn {
  background: var(--primary); color: #fff; padding: 10px 32px;
  border-radius: 20px; font-size: 14px; font-weight: 700; cursor: pointer;
}

.tip-bar {
  padding: 16px; text-align: center;
  font-size: 11px; color: var(--muted);
}
</style>
