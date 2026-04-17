<template>
  <view class="page-edit">
    <!-- 顶部 -->
    <view class="edit-header">
      <text class="back-btn" @click="goBack">←</text>
      <text class="header-title">{{ isEdit ? '编辑地址' : '新增地址' }}</text>
      <text class="save-btn" :class="{ active: canSave }" @click="doSave">保存</text>
    </view>

    <view class="edit-body">
      <!-- 联系人 -->
      <view class="form-item">
        <text class="form-label">👤 联系人</text>
        <input
          v-model="form.name"
          class="form-input"
          placeholder="请输入收货人姓名"
          maxlength="20"
        />
      </view>

      <!-- 手机号 -->
      <view class="form-item">
        <text class="form-label">📱 手机号</text>
        <input
          v-model="form.phone"
          class="form-input"
          placeholder="请输入手机号码"
          type="number"
          maxlength="11"
        />
      </view>

      <!-- 地区 -->
      <view class="form-item">
        <text class="form-label">📍 所在地区</text>
        <view class="region-picker" @click="showRegionPicker = true">
          <text v-if="!form.province" class="picker-placeholder">请选择省市区</text>
          <text v-else class="picker-value">{{ form.province }} {{ form.city }} {{ form.district }}</text>
          <text class="picker-arrow">›</text>
        </view>
      </view>

      <!-- 详细地址 -->
      <view class="form-item">
        <text class="form-label">🏠 详细地址</text>
        <textarea
          v-model="form.detail"
          class="form-textarea"
          placeholder="请输入详细地址，如街道、门牌号、楼层等"
          maxlength="100"
        />
      </view>

      <!-- 默认地址 -->
      <view class="form-item switch-item">
        <view class="switch-left">
          <text class="form-label">⭐ 设为默认地址</text>
          <text class="switch-hint">下单时自动使用此地址</text>
        </view>
        <view class="switch-btn" :class="{ on: form.is_default }" @click="form.is_default = !form.is_default">
          <view class="switch-dot" />
        </view>
      </view>
    </view>

    <!-- 删除按钮 -->
    <view class="delete-btn" v-if="isEdit" @click="doDelete">
      删除此地址
    </view>

    <!-- 地区选择弹层 -->
    <view class="region-overlay" v-if="showRegionPicker" @click="showRegionPicker = false">
      <view class="region-panel" @click.stop>
        <view class="region-header">
          <text class="rh-title">选择地区</text>
          <text class="rh-close" @click="showRegionPicker = false">✕</text>
        </view>
        <view class="region-body">
          <view class="region-province" v-if="regionStep >= 0">
            <view
              v-for="p in provinces"
              :key="p.name"
              class="region-item"
              :class="{ selected: form.province === p.name }"
              @click="selectProvince(p)"
            >
              {{ p.name }}
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

const isEdit = ref(false)
const showRegionPicker = ref(false)
const regionStep = ref(0)

const provinces = [
  { name: '浙江省', cities: [{ name: '杭州市', districts: ['滨江区', '西湖区', '拱墅区', '余杭区', '上城区', '萧山区', '江干区'] }] },
  { name: '上海市', cities: [{ name: '上海市', districts: ['浦东新区', '黄浦区', '静安区', '徐汇区', '长宁区', '普陀区'] }] },
  { name: '江苏省', cities: [{ name: '南京市', districts: ['玄武区', '秦淮区', '鼓楼区', '建邺区', '栖霞区'] }] }
]

const form = reactive({
  name: '',
  phone: '',
  province: '',
  city: '',
  district: '',
  detail: '',
  is_default: false
})

const canSave = computed(() =>
  form.name.trim().length >= 2 &&
  form.phone.length === 11 &&
  form.province &&
  form.detail.trim().length >= 5
)

function selectProvince(p) {
  form.province = p.name
  form.city = p.cities[0].name
  form.district = p.cities[0].districts[0]
  showRegionPicker.value = false
  uni.showToast({ title: `${p.name} ${form.city}`, icon: 'none' })
}

function goBack() {
  uni.navigateBack()
}

function doSave() {
  if (!canSave.value) {
    if (!form.name.trim()) return uni.showToast({ title: '请输入联系人', icon: 'none' })
    if (form.phone.length !== 11) return uni.showToast({ title: '请输入11位手机号', icon: 'none' })
    if (!form.province) return uni.showToast({ title: '请选择地区', icon: 'none' })
    if (!form.detail.trim()) return uni.showToast({ title: '请输入详细地址', icon: 'none' })
  }
  uni.showLoading({ title: '保存中...', mask: true })
  setTimeout(() => {
    uni.hideLoading()
    uni.showToast({ title: '保存成功', icon: 'success' })
    setTimeout(() => uni.navigateBack(), 1000)
  }, 600)
}

function doDelete() {
  uni.showModal({
    title: '确认删除',
    content: '确定要删除此地址吗？',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '已删除', icon: 'success' })
        setTimeout(() => uni.navigateBack(), 1000)
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.page-edit { min-height: 100vh; background: var(--background); }

.edit-header {
  height: 44px; background: #fff; display: flex; align-items: center;
  padding: 0 16px; border-bottom: 1px solid var(--divider);
  position: sticky; top: 0; z-index: 100;
}
.back-btn { font-size: 18px; cursor: pointer; }
.header-title { flex: 1; text-align: center; font-size: 17px; font-weight: 700; color: var(--secondary); }
.save-btn { font-size: 14px; font-weight: 700; color: var(--muted); cursor: pointer; transition: color 0.2s; &.active { color: var(--primary); } }

.edit-body { padding: 16px; }

.form-item { margin-bottom: 16px; }
.form-label { font-size: 13px; font-weight: 700; color: var(--secondary); display: block; margin-bottom: 8px; }

.form-input {
  width: 100%; background: var(--surface); border: 1.5px solid var(--divider);
  border-radius: var(--radius-md); padding: 12px 14px; font-size: 14px;
  color: var(--secondary); font-family: inherit; box-sizing: border-box;
  outline: none; transition: border-color 0.2s;
  &:focus { border-color: var(--primary); }
  &::placeholder { color: var(--muted); }
}

.region-picker {
  background: var(--surface); border: 1.5px solid var(--divider);
  border-radius: var(--radius-md); padding: 12px 14px;
  display: flex; justify-content: space-between; align-items: center;
  cursor: pointer; transition: border-color 0.2s;
  &:active { border-color: var(--primary); }
}
.picker-placeholder { font-size: 14px; color: var(--muted); }
.picker-value { font-size: 14px; color: var(--secondary); }
.picker-arrow { font-size: 16px; color: var(--muted); }

.form-textarea {
  width: 100%; background: var(--surface); border: 1.5px solid var(--divider);
  border-radius: var(--radius-md); padding: 12px 14px; font-size: 14px;
  color: var(--secondary); font-family: inherit; line-height: 1.6;
  min-height: 80px; box-sizing: border-box; outline: none; resize: none;
  transition: border-color 0.2s;
  &:focus { border-color: var(--primary); }
  &::placeholder { color: var(--muted); }
}

.switch-item {
  background: var(--surface); border-radius: var(--radius-md);
  padding: 14px; display: flex; justify-content: space-between; align-items: center;
  border: 1.5px solid var(--divider);
}
.switch-left { display: flex; flex-direction: column; gap: 2px; }
.switch-hint { font-size: 11px; color: var(--muted); }
.switch-btn {
  width: 48px; height: 28px; border-radius: 14px;
  background: var(--divider); position: relative; cursor: pointer;
  transition: background 0.3s;
  &.on { background: var(--primary); }
}
.switch-dot {
  position: absolute; top: 2px; left: 2px;
  width: 24px; height: 24px; border-radius: 50%;
  background: #fff; box-shadow: 0 2px 4px rgba(0,0,0,0.15);
  transition: left 0.3s;
  .switch-btn.on & { left: 22px; }
}

.delete-btn {
  margin: 20px 16px; background: var(--surface); border-radius: var(--radius-md);
  padding: 14px; text-align: center; font-size: 14px;
  color: var(--danger); font-weight: 600; cursor: pointer;
  border: 1px solid var(--divider);
}

.region-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 200;
  display: flex; align-items: flex-end;
}
.region-panel {
  background: #fff; border-radius: 16px 16px 0 0;
  width: 100%; max-height: 70vh;
  padding-bottom: env(safe-area-inset-bottom);
}
.region-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 16px; border-bottom: 1px solid var(--divider);
}
.rh-title { font-size: 16px; font-weight: 700; color: var(--secondary); }
.rh-close { font-size: 18px; color: var(--muted); cursor: pointer; }
.region-body { max-height: 55vh; overflow-y: auto; padding: 8px 16px; }
.region-item {
  padding: 12px 0; font-size: 14px; color: var(--secondary);
  border-bottom: 1px solid var(--divider); cursor: pointer;
  &:last-child { border-bottom: none; }
  &:active { color: var(--primary); font-weight: 600; }
  &.selected { color: var(--primary); font-weight: 700; }
}
</style>
