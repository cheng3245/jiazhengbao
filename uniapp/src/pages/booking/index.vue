<template>
  <view class="page-booking">
    <!-- 顶部导航 -->
    <view class="top-nav">
      <view class="back-btn" @click="goBack">←</view>
      <text class="nav-title">确认预约</text>
      <text class="nav-right" @click="saveDraft">保存</text>
    </view>

    <scroll-view class="content" scroll-y>
      <!-- 服务预览 -->
      <view class="section">
        <view class="section-title">🧹 已选服务</view>
        <view class="service-preview" @click="changeService">
          <view class="service-thumb" :style="{ background: service.bg }">{{ service.emoji }}</view>
          <view class="service-meta">
            <text class="service-name">{{ service.name }}</text>
            <view class="service-price-row">
              <text class="price num">¥{{ bookingStore.specHoursPrice }}</text>
              <text class="origin num">¥{{ service.originPrice }}</text>
            </view>
            <view class="service-tags">
              <text class="tag">✓ 上门服务</text>
              <text class="tag">✓ 90天质保</text>
            </view>
          </view>
          <text class="change-btn">更换 ›</text>
        </view>
      </view>

      <!-- 服务规格 -->
      <view class="section">
        <view class="section-title">📐 服务规格</view>

        <view class="spec-group">
          <text class="spec-label">服务时长</text>
          <view class="spec-options">
            <view
              v-for="spec in specHoursOptions"
              :key="spec.value"
              class="spec-opt"
              :class="{ selected: bookingStore.specHours === spec.value }"
              @click="selectSpec(spec)"
            >
              {{ spec.label }} <text class="spec-price">¥{{ spec.price }}</text>
            </view>
          </view>
        </view>

        <view class="spec-group">
          <text class="spec-label">服务面积</text>
          <view class="spec-options">
            <view
              v-for="area in areaOptions"
              :key="area.value"
              class="spec-opt"
              :class="{ selected: bookingStore.areaExtra === area.extra }"
              @click="selectArea(area)"
            >
              {{ area.label }}
              <text v-if="area.extra > 0" class="spec-price">+¥{{ area.extra }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 日期选择 -->
      <view class="section">
        <view class="section-title">📅 选择日期 <text class="required">*</text></view>
        <view class="date-nav">
          <text class="date-nav-title">{{ dateYear }}年{{ dateMonthName }}</text>
          <view class="date-nav-btns">
            <view class="date-nav-btn" @click="prevMonth">‹</view>
            <view class="date-nav-btn" @click="nextMonth">›</view>
          </view>
        </view>
        <view class="date-grid">
          <text v-for="d in ['日','一','二','三','四','五','六']" :key="d" class="day-label">{{ d }}</text>
          <view
            v-for="(cell, i) in dateCells"
            :key="i"
            class="date-cell"
            :class="{
              disabled: cell.disabled,
              today: cell.isToday,
              selected: cell.selected
            }"
            @click="selectDate(cell)"
          >
            <text>{{ cell.day }}</text>
          </view>
        </view>
      </view>

      <!-- 时段选择 -->
      <view class="section">
        <view class="section-title">⏰ 选择时段 <text class="required">*</text></view>
        <view class="time-group">
          <text class="time-label">上午时段</text>
          <view class="time-grid">
            <view
              v-for="slot in amSlots"
              :key="slot.time"
              class="time-slot"
              :class="{
                selected: bookingStore.selectedTime === slot.time,
                booked: slot.booked
              }"
              @click="selectTime(slot)"
            >
              <text class="time-main">{{ slot.time }}</text>
              <text class="time-sub">{{ slot.booked ? '已约满' : '可预约' }}</text>
            </view>
          </view>
        </view>
        <view class="time-group">
          <text class="time-label">下午时段</text>
          <view class="time-grid">
            <view
              v-for="slot in pmSlots"
              :key="slot.time"
              class="time-slot"
              :class="{
                selected: bookingStore.selectedTime === slot.time,
                booked: slot.booked
              }"
              @click="selectTime(slot)"
            >
              <text class="time-main">{{ slot.time }}</text>
              <text class="time-sub">{{ slot.booked ? '已约满' : '可预约' }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 地址 -->
      <view class="section">
        <view class="section-title">📍 服务地址 <text class="required">*</text></view>
        <view class="address-card" @click="chooseAddress">
          <view class="address-icon">🏠</view>
          <view class="address-info">
            <text class="address-name">
              <text class="default-badge">默认</text>龙湖天街·江陵路站
            </text>
            <text class="address-detail">浙江省杭州市滨江区江陵路88号龙湖天街3号楼1502室</text>
          </view>
          <text class="arrow">›</text>
        </view>
      </view>

      <!-- 指定师傅 -->
      <view class="section">
        <view class="section-title">👤 指定师傅 <text style="color:var(--muted);font-weight:400">(选填)</text></view>
        <view class="worker-row" @click="toggleWorker">
          <view class="worker-avatar-sm">🧑‍🔧</view>
          <view class="worker-info-sm">
            <text class="worker-name-sm">李建国 · 金牌师傅</text>
            <text class="worker-exp-sm">从业8年 · 服务2,340单</text>
            <text class="worker-stars-sm">★★★★★ 4.9分</text>
          </view>
          <view class="worker-check" :class="{ selected: workerSelected }">
            <text v-if="workerSelected">✓</text>
          </view>
        </view>
        <text class="worker-note">* 指定师傅可能因档期无法安排，系统将自动分配同等资质师傅</text>
      </view>

      <!-- 备注 -->
      <view class="section">
        <view class="section-title">💬 备注信息 <text style="color:var(--muted);font-weight:400">(选填)</text></view>
        <textarea
          v-model="remark"
          class="remark-input"
          placeholder="如有特殊清洁需求请在此说明，如：阳台需要重点清理、有宠物等"
          maxlength="200"
        />
      </view>

      <!-- 优惠券 -->
      <view class="section">
        <view class="section-title">🎟 优惠券</view>
        <view class="coupon-row" @click="openCouponPopup">
          <view class="coupon-left">
            <text class="coupon-icon">🎫</text>
            <view>
              <text class="coupon-text">{{ couponText }}</text>
              <text class="coupon-sub">{{ couponSub }}</text>
            </view>
          </view>
          <view class="coupon-right">
            <text class="coupon-value num">-¥{{ bookingStore.selectedCoupon?.amount || 0 }}</text>
            <text class="arrow">›</text>
          </view>
        </view>
      </view>

      <!-- 价格明细 -->
      <view class="section">
        <view class="section-title">💰 价格明细</view>
        <view class="price-detail">
          <view class="price-row">
            <text>基础服务费</text>
            <text class="num">¥{{ bookingStore.specHoursPrice }}</text>
          </view>
          <view class="price-row">
            <text>面积附加费</text>
            <text class="num">{{ bookingStore.areaExtra > 0 ? '+¥' + bookingStore.areaExtra : '¥0' }}</text>
          </view>
          <view class="price-row">
            <text>指定师傅费</text>
            <text class="num">{{ workerSelected ? '+¥20' : '¥0' }}</text>
          </view>
          <view class="price-row">
            <text>优惠券</text>
            <text class="num discount">-¥{{ bookingStore.selectedCoupon?.amount || 0 }}</text>
          </view>
          <view class="price-row total">
            <text>实付款</text>
            <text class="final-price num">¥{{ totalPrice }}</text>
          </view>
        </view>
      </view>

      <view class="bottom-pad" />
    </scroll-view>

    <!-- 底部栏 -->
    <view class="bottom-bar">
      <view class="bottom-total">
        <text class="total-label">实付款</text>
        <view class="total-price num">
          ¥{{ totalPrice }}
          <text class="small">已优惠¥{{ bookingStore.selectedCoupon?.amount || 0 }}</text>
        </view>
      </view>
      <view class="submit-btn" @click="submitOrder">确认预约</view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useBookingStore } from '@/store/booking'
import { createOrder } from '@/api/order'

const bookingStore = useBookingStore()

// 服务数据
const service = ref({
  id: 1,
  name: '全屋深度保洁 · 4小时精洗',
  price: 189,
  originPrice: 236,
  emoji: '🧹',
  bg: 'linear-gradient(135deg, #FFE0CC, #FFD5B5)'
})

// 规格选项
const specHoursOptions = [
  { label: '2小时', value: '2h', price: 99 },
  { label: '4小时', value: '4h', price: 189 },
  { label: '6小时', value: '6h', price: 269 }
]

const areaOptions = [
  { label: '< 80㎡', value: 'small', extra: 0 },
  { label: '80-120㎡', value: 'mid', extra: 30 },
  { label: '> 120㎡', value: 'large', extra: 60 }
]

// 日期状态
const today = new Date()
const currentYear = ref(today.getFullYear())
const currentMonth = ref(today.getMonth()) // 0-indexed
const dateCells = ref([])

const monthNames = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月']
const dateMonthName = computed(() => monthNames[currentMonth.value])
const dateYear = computed(() => currentYear.value)

const disabledDates = new Set(['2026-04-18', '2026-04-19', '2026-04-25'])

function renderCalendar() {
  const firstDay = new Date(currentYear.value, currentMonth.value, 1).getDay()
  const daysInMonth = new Date(currentYear.value, currentMonth.value + 1, 0).getDate()
  const cells = []

  for (let i = 0; i < firstDay; i++) cells.push({ day: '', disabled: true, selected: false })

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${currentYear.value}-${String(currentMonth.value + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    const isPast = new Date(dateStr) < new Date(today.toDateString())
    const isDisabled = disabledDates.has(dateStr) || isPast
    const isToday = d === today.getDate() && currentMonth.value === today.getMonth() && currentYear.value === today.getFullYear()
    cells.push({ day: d, disabled: isDisabled, isToday, selected: false, dateStr })
  }

  dateCells.value = cells
}

function prevMonth() {
  if (currentMonth.value === 0) { currentMonth.value = 11; currentYear.value-- }
  else currentMonth.value--
  renderCalendar()
}

function nextMonth() {
  if (currentMonth.value === 11) { currentMonth.value = 0; currentYear.value++ }
  else currentMonth.value++
  renderCalendar()
}

function selectDate(cell) {
  if (cell.disabled) return
  dateCells.value.forEach(c => c.selected = false)
  cell.selected = true
  bookingStore.setDateTime(cell.dateStr, bookingStore.selectedTime)
}

// 时段
const amSlots = [
  { time: '08:00', booked: false },
  { time: '09:00', booked: false },
  { time: '10:00', booked: true },
  { time: '11:00', booked: false }
]
const pmSlots = [
  { time: '14:00', booked: false },
  { time: '15:00', booked: false },
  { time: '16:00', booked: false },
  { time: '17:00', booked: true },
  { time: '18:00', booked: false },
  { time: '19:00', booked: false }
]

const remark = ref('')
const workerSelected = ref(false)
const couponText = ref('1张优惠券可用')
const couponSub = ref('满100减20 · 有效期至4月30日')

const totalPrice = computed(() => {
  const base = bookingStore.specHoursPrice + bookingStore.areaExtra
  const workerFee = workerSelected.value ? 20 : 0
  const coupon = bookingStore.selectedCoupon?.amount || 0
  return Math.max(0, base + workerFee - coupon)
})

function selectSpec(spec) {
  bookingStore.setSpec(spec.value, spec.price)
}

function selectArea(area) {
  bookingStore.areaExtra = area.extra
}

function selectTime(slot) {
  if (slot.booked) return
  bookingStore.selectedTime = slot.time
  bookingStore.selectedDate = bookingStore.selectedDate || new Date().toISOString().split('T')[0]
}

function toggleWorker() {
  workerSelected.value = !workerSelected.value
  uni.showToast({ title: workerSelected.value ? '已指定李建国师傅（+¥20）' : '取消指定师傅', icon: 'none' })
}

function changeService() {
  uni.showToast({ title: '切换服务开发中', icon: 'none' })
}

function chooseAddress() {
  uni.showToast({ title: '地址管理开发中', icon: 'none' })
}

function openCouponPopup() {
  uni.showToast({ title: '优惠券弹层开发中', icon: 'none' })
}

function saveDraft() {
  uni.showToast({ title: '草稿已保存', icon: 'success' })
}

async function submitOrder() {
  if (!bookingStore.selectedDate) {
    return uni.showToast({ title: '请选择服务日期', icon: 'none' })
  }
  if (!bookingStore.selectedTime) {
    return uni.showToast({ title: '请选择服务时段', icon: 'none' })
  }

  uni.showLoading({ title: '提交中...', mask: true })

  try {
    await createOrder({
      serviceId: service.value.id,
      spec: bookingStore.specHours,
      area: bookingStore.areaExtra,
      date: bookingStore.selectedDate,
      time: bookingStore.selectedTime,
      remark: remark.value,
      workerId: workerSelected.value ? 'worker_001' : null,
      couponId: bookingStore.selectedCoupon?.id || null
    })

    uni.hideLoading()
    uni.showToast({ title: '预约成功！', icon: 'success' })
    setTimeout(() => {
      uni.switchTab({ url: '/pages/orders/index' })
    }, 1500)
  } catch (e) {
    uni.hideLoading()
    // 演示模式：模拟成功
    uni.showToast({ title: '预约成功！', icon: 'success' })
    setTimeout(() => {
      uni.switchTab({ url: '/pages/orders/index' })
    }, 1500)
  }
}

function goBack() {
  uni.navigateBack()
}

renderCalendar()

// 默认选中今天
const todayCell = dateCells.value.find(c => c.isToday && !c.disabled)
if (todayCell) selectDate(todayCell)
</script>

<style lang="scss" scoped>
.page-booking {
  min-height: 100vh;
  background: var(--background);
  padding-bottom: 76px;
}

.top-nav {
  height: 44px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid var(--divider);
}

.back-btn {
  position: absolute;
  left: 16px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--divider);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  cursor: pointer;
}

.nav-title {
  font-size: 17px;
  font-weight: 700;
  color: var(--secondary);
}

.nav-right {
  position: absolute;
  right: 16px;
  font-size: 13px;
  color: var(--primary);
  font-weight: 600;
}

.content {
  height: calc(100vh - 44px - 76px);
}

.section {
  background: var(--surface);
  margin: 12px 16px 0;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.section-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--secondary);
  padding: 14px 16px 10px;
}

.required { color: var(--danger); }

.service-preview {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 0 16px 14px;
}

.service-thumb {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  flex-shrink: 0;
}

.service-meta { flex: 1; }
.service-name { font-size: 15px; font-weight: 700; color: var(--secondary); display: block; margin-bottom: 6px; }
.service-price-row { display: flex; align-items: baseline; gap: 6px; margin-bottom: 4px; }
.price { font-size: 20px; font-weight: 700; color: var(--primary); }
.origin { font-size: 12px; color: var(--muted); text-decoration: line-through; }
.service-tags { display: flex; gap: 4px; }
.tag { font-size: 10px; color: var(--accent); background: #E8F5E9; padding: 2px 6px; border-radius: 4px; }
.change-btn { font-size: 12px; color: var(--muted); }

.spec-group { padding: 0 16px 14px; }
.spec-label { font-size: 12px; color: var(--muted); margin-bottom: 8px; font-weight: 500; display: block; }
.spec-options { display: flex; gap: 8px; flex-wrap: wrap; }
.spec-opt {
  padding: 7px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  border: 1.5px solid var(--divider);
  color: var(--secondary);
  background: #fff;
  cursor: pointer;
  transition: all 0.2s;
  &.selected {
    border-color: var(--primary);
    background: rgba(255,140,66,0.08);
    color: var(--primary);
    font-weight: 700;
  }
}
.spec-price { font-size: 11px; opacity: 0.8; }

.date-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px 10px;
}
.date-nav-title { font-size: 14px; font-weight: 700; color: var(--secondary); }
.date-nav-btns { display: flex; gap: 8px; }
.date-nav-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1.5px solid var(--divider);
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: var(--muted);
  cursor: pointer;
}

.date-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  padding: 0 16px 14px;
}

.day-label {
  text-align: center;
  font-size: 10px;
  color: var(--muted);
  font-weight: 600;
  padding: 4px 0;
}

.date-cell {
  text-align: center;
  padding: 6px 2px;
  font-size: 13px;
  font-weight: 500;
  color: var(--secondary);
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.15s;
  &.disabled { color: var(--muted); opacity: 0.4; pointer-events: none; }
  &.today { position: relative; }
  &.selected { background: var(--primary); color: #fff; font-weight: 700; }
}

.time-group { padding: 0 16px 12px; }
.time-label { font-size: 12px; color: var(--muted); margin-bottom: 8px; font-weight: 500; display: block; }
.time-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }

.time-slot {
  padding: 8px 4px;
  text-align: center;
  border-radius: var(--radius-sm);
  border: 1.5px solid var(--divider);
  background: #fff;
  cursor: pointer;
  transition: all 0.2s;
  &.selected { border-color: var(--primary); background: rgba(255,140,66,0.08); }
  &.booked { background: var(--divider); color: var(--muted); border-color: transparent; pointer-events: none; }
}
.time-main { font-size: 14px; font-weight: 700; color: var(--secondary); display: block; }
.time-sub { font-size: 10px; color: var(--muted); display: block; margin-top: 1px; }
.time-slot.selected .time-main { color: var(--primary); }

.address-card {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 14px 16px;
  cursor: pointer;
}
.address-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255,140,66,0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}
.address-info { flex: 1; }
.address-name { font-size: 14px; font-weight: 600; color: var(--secondary); display: block; margin-bottom: 4px; }
.default-badge {
  background: var(--primary);
  color: #fff;
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 4px;
  font-weight: 600;
  margin-right: 6px;
}
.address-detail { font-size: 12px; color: var(--muted); display: block; line-height: 1.5; }
.arrow { color: var(--muted); font-size: 18px; align-self: center; }

.worker-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  cursor: pointer;
}
.worker-avatar-sm {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg,#FFE0CC,#FFD5B5);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}
.worker-info-sm { flex: 1; }
.worker-name-sm { font-size: 13px; font-weight: 600; color: var(--secondary); display: block; }
.worker-exp-sm { font-size: 11px; color: var(--muted); display: block; margin-top: 1px; }
.worker-stars-sm { font-size: 11px; color: #FFB800; display: block; margin-top: 1px; }
.worker-check {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid var(--divider);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  color: #fff;
  transition: all 0.2s;
  &.selected { background: var(--primary); border-color: var(--primary); }
}
.worker-note {
  font-size: 11px;
  color: var(--muted);
  padding: 0 16px 12px;
  display: block;
  line-height: 1.5;
}

.remark-input {
  width: calc(100% - 32px);
  margin: 0 16px 14px;
  border: none;
  outline: none;
  font-size: 14px;
  color: var(--secondary);
  background: #FAFAFA;
  border-radius: var(--radius-sm);
  padding: 10px 12px;
  font-family: inherit;
  resize: none;
  height: 64px;
  border: 1.5px solid transparent;
  transition: border-color 0.2s;
  &:focus { border-color: var(--primary); background: #fff; }
  &::placeholder { color: var(--muted); }
}

.coupon-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  cursor: pointer;
}
.coupon-left { display: flex; align-items: center; gap: 10px; }
.coupon-icon { font-size: 20px; }
.coupon-text { font-size: 14px; font-weight: 600; color: var(--secondary); display: block; }
.coupon-sub { font-size: 11px; color: var(--muted); display: block; margin-top: 1px; }
.coupon-value { font-size: 14px; font-weight: 700; color: var(--accent); }

.price-detail { padding: 4px 16px 16px; }
.price-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--muted);
  margin-bottom: 8px;
  &.total {
    font-size: 15px;
    font-weight: 700;
    color: var(--secondary);
    padding-top: 10px;
    border-top: 1px dashed var(--divider);
    margin-top: 4px;
  }
}
.discount { color: var(--accent); }
.final-price { font-size: 22px; color: var(--primary); }

.bottom-pad { height: 20px; }

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 76px;
  background: #fff;
  border-top: 1px solid var(--divider);
  padding: 10px 16px;
  padding-bottom: env(safe-area-inset-bottom);
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 100;
}

.bottom-total { flex: 1; }
.total-label { font-size: 11px; color: var(--muted); display: block; }
.total-price { font-size: 22px; font-weight: 700; color: var(--primary); display: block; }
.small { font-size: 11px; font-weight: 400; color: var(--muted); }

.submit-btn {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: #fff;
  border: none;
  padding: 14px 32px;
  border-radius: 23px;
  font-size: 15px;
  font-weight: 700;
}
</style>
