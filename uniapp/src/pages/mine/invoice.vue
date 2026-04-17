<template>
  <view class="page-invoice">
    <view class="inv-header">
      <text class="back-btn" @click="goBack">←</text>
      <text class="header-title">发票管理</text>
    </view>
    <scroll-view class="content" scroll-y>
      <!-- 已有发票 -->
      <view class="section">
        <text class="section-title">📋 已申请发票</text>
        <view v-for="inv in invoices" :key="inv.id" class="inv-card">
          <view class="inv-top">
            <text class="inv-type">{{ inv.type }}</text>
            <text class="inv-status" :class="inv.status">{{ inv.statusText }}</text>
          </view>
          <text class="inv-title">{{ inv.title }}</text>
          <view class="inv-bottom">
            <text class="inv-amount num">¥{{ inv.amount }}</text>
            <text class="inv-date">{{ inv.date }}</text>
          </view>
        </view>
        <view class="empty" v-if="invoices.length === 0">
          <text>暂无发票记录</text>
        </view>
      </view>

      <!-- 申请新发票 -->
      <view class="apply-section">
        <text class="section-title">➕ 申请发票</text>
        <view class="apply-card">
          <view class="apply-item">
            <text class="apply-label">发票类型</text>
            <view class="apply-value" @click="showTypePicker = true">
              <text>{{ invoiceForm.type }}</text>
              <text class="arrow">›</text>
            </view>
          </view>
          <view class="apply-item">
            <text class="apply-label">发票抬头</text>
            <input v-model="invoiceForm.title" class="apply-input" placeholder="请输入公司名称或姓名" />
          </view>
          <view class="apply-item">
            <text class="apply-label">税号</text>
            <input v-model="invoiceForm.taxNo" class="apply-input" placeholder="企业必填，个人选填" />
          </view>
          <view class="apply-item">
            <text class="apply-label">发票金额</text>
            <view class="apply-value">
              <text class="amount num">¥{{ invoiceForm.amount }}</text>
            </view>
          </view>
          <view class="apply-btn" @click="doApply">提交申请</view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'
const showTypePicker = ref(false)
const invoices = ref([
  { id: 1, type: '电子发票', title: '杭州家政宝科技有限公司', amount: 298, date: '04-10', status: 'done', statusText: '已开具' },
  { id: 2, type: '纸质发票', title: '个人', amount: 189, date: '03-28', status: 'pending', statusText: '处理中' }
])
const invoiceForm = reactive({ type: '电子发票', title: '', taxNo: '', amount: 487 })
function goBack() { uni.navigateBack() }
function doApply() {
  if (!invoiceForm.title) return uni.showToast({ title: '请填写发票抬头', icon: 'none' })
  uni.showToast({ title: '申请已提交', icon: 'success' })
}
</script>

<style lang="scss" scoped>
.page-invoice { min-height: 100vh; background: var(--background); }
.inv-header { height: 44px; background: #fff; display: flex; align-items: center; padding: 0 16px; border-bottom: 1px solid var(--divider); position: sticky; top: 0; z-index: 100; }
.back-btn { font-size: 18px; }
.header-title { flex: 1; text-align: center; font-size: 17px; font-weight: 700; color: var(--secondary); }
.content { height: calc(100vh - 44px); }
.section { padding: 16px 16px 0; }
.section-title { font-size: 14px; font-weight: 700; color: var(--secondary); margin-bottom: 10px; display: block; }
.inv-card { background: var(--surface); border-radius: var(--radius-md); padding: 14px; margin-bottom: 10px; box-shadow: var(--shadow-sm); }
.inv-top { display: flex; justify-content: space-between; margin-bottom: 8px; }
.inv-type { font-size: 11px; background: rgba(255,140,66,0.1); color: var(--primary); padding: 2px 8px; border-radius: 6px; font-weight: 600; }
.inv-status { font-size: 11px; font-weight: 600; &.done { color: var(--accent); } &.pending { color: var(--muted); } }
.inv-title { font-size: 13px; color: var(--secondary); display: block; margin-bottom: 8px; }
.inv-bottom { display: flex; justify-content: space-between; align-items: center; }
.inv-amount { font-size: 16px; font-weight: 700; color: var(--primary); }
.inv-date { font-size: 11px; color: var(--muted); }
.empty { text-align: center; padding: 30px; font-size: 13px; color: var(--muted); }
.apply-section { padding: 16px 16px 20px; }
.apply-card { background: var(--surface); border-radius: var(--radius-lg); padding: 16px; box-shadow: var(--shadow-sm); }
.apply-item { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--divider); &:last-of-type { border-bottom: none; } }
.apply-label { font-size: 13px; color: var(--muted); }
.apply-value { display: flex; align-items: center; gap: 4px; font-size: 13px; color: var(--secondary); font-weight: 500; }
.arrow { color: var(--muted); }
.amount { font-size: 15px; font-weight: 700; color: var(--primary); }
.apply-input { font-size: 13px; color: var(--secondary); text-align: right; outline: none; border: none; background: transparent; flex: 1; &::placeholder { color: var(--muted); } }
.apply-btn { background: var(--primary); color: #fff; border-radius: 20px; padding: 12px; text-align: center; font-size: 14px; font-weight: 700; margin-top: 16px; cursor: pointer; }
</style>
