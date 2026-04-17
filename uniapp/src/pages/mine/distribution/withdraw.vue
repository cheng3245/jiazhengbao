<template>
  <view class="page-withdraw">
    <view class="withdraw-header">
      <text class="back-btn" @click="goBack">←</text>
      <text class="header-title">佣金提现</text>
    </view>

    <view class="content">
      <!-- 可提现余额 -->
      <view class="balance-card">
        <text class="bal-label">可提现余额（元）</text>
        <text class="bal-amount num">¥{{ balance }}</text>
        <view class="bal-info">
          <text>累计佣金 ¥{{ totalCommission }}</text>
          <text>已提现 ¥{{ withdrawn }}</text>
        </view>
      </view>

      <!-- 提现方式 -->
      <view class="section">
        <text class="section-label">💳 提现方式</text>
        <view class="method-list">
          <view
            v-for="m in methods"
            :key="m.type"
            class="method-item"
            :class="{ selected: selectedMethod === m.type }"
            @click="selectedMethod = m.type"
          >
            <text class="m-icon">{{ m.icon }}</text>
            <view class="m-info">
              <text class="m-name">{{ m.name }}</text>
              <text class="m-desc">{{ m.desc }}</text>
            </view>
            <text class="m-check">{{ selectedMethod === m.type ? '✅' : '⬜' }}</text>
          </view>
        </view>
      </view>

      <!-- 账户信息 -->
      <view class="section" v-if="selectedMethod === 'alipay'">
        <text class="section-label">📱 账户信息</text>
        <view class="account-form">
          <view class="form-row">
            <text class="form-label">真实姓名</text>
            <input v-model="form.realName" class="form-input" placeholder="请输入真实姓名" />
          </view>
          <view class="form-row">
            <text class="form-label">支付宝账号</text>
            <input v-model="form.alipayAccount" class="form-input" placeholder="手机号或邮箱" type="text" />
          </view>
        </view>
      </view>

      <view class="section" v-if="selectedMethod === 'bank'">
        <text class="section-label">🏦 账户信息</text>
        <view class="account-form">
          <view class="form-row">
            <text class="form-label">开户姓名</text>
            <input v-model="form.realName" class="form-input" placeholder="请输入姓名" />
          </view>
          <view class="form-row">
            <text class="form-label">银行卡号</text>
            <input v-model="form.bankCard" class="form-input" placeholder="请输入银行卡号" type="number" />
          </view>
          <view class="form-row">
            <text class="form-label">开户银行</text>
            <input v-model="form.bankName" class="form-input" placeholder="如：中国工商银行" />
          </view>
        </view>
      </view>

      <!-- 提现金额 -->
      <view class="section">
        <text class="section-label">💰 提现金额</text>
        <view class="amount-input-wrap">
          <text class="yuan-sign">¥</text>
          <input v-model="withdrawAmount" class="amount-input num" type="digit" placeholder="0.00" @input="onAmountInput" />
        </view>
        <view class="quick-amounts">
          <view
            v-for="a in quickAmounts"
            :key="a"
            class="quick-btn"
            :class="{ active: withdrawAmount == a }"
            @click="withdrawAmount = a"
          >
            ¥{{ a }}
          </view>
          <view class="quick-btn" :class="{ active: withdrawAmount == balance }" @click="withdrawAmount = balance">全部</view>
        </view>
        <view class="amount-tip" v-if="withdrawAmount > 0">
          <text>实际到账：</text>
          <text class="actual num">¥{{ (withdrawAmount * 0.998).toFixed(2) }}</text>
          <text class="fee-note">（含0.2%手续费）</text>
        </view>
      </view>

      <!-- 提示 -->
      <view class="tips">
        <text class="tips-title">📋 提现须知</text>
        <view class="tips-list">
          <text>1. 提现金额最低10元起</text>
          <text>2. 提现申请后1-3个工作日到账</text>
          <text>3. 每笔提现收取0.2%手续费</text>
          <text>4. 请确保账户信息准确，错误自负</text>
        </view>
      </view>

      <!-- 提交 -->
      <view class="submit-wrap">
        <view class="submit-btn" :class="{ active: canSubmit }" @click="doWithdraw">
          确认提现
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const balance = ref(23.85)
const totalCommission = ref(68.85)
const withdrawn = ref(45.00)
const withdrawAmount = ref('')
const selectedMethod = ref('alipay')

const methods = [
  { type: 'alipay', icon: '💙', name: '支付宝', desc: '实时到账，推荐使用' },
  { type: 'bank', icon: '💳', name: '银行卡', desc: '1-3个工作日到账' }
]

const quickAmounts = [10, 20, 50, 100]

const form = ref({ realName: '', alipayAccount: '', bankCard: '', bankName: '' })

const canSubmit = computed(() => {
  const amt = parseFloat(withdrawAmount.value) || 0
  if (amt < 10) return false
  if (amt > balance.value) return false
  if (selectedMethod.value === 'alipay' && (!form.value.realName || !form.value.alipayAccount)) return false
  if (selectedMethod.value === 'bank' && (!form.value.realName || !form.value.bankCard)) return false
  return true
})

function onAmountInput() {
  const val = parseFloat(withdrawAmount.value) || 0
  if (val > balance.value) withdrawAmount.value = String(balance.value)
}

function goBack() { uni.navigateBack() }

function doWithdraw() {
  if (!canSubmit.value) {
    const amt = parseFloat(withdrawAmount.value) || 0
    if (amt < 10) return uni.showToast({ title: '最低提现10元', icon: 'none' })
    if (amt > balance.value) return uni.showToast({ title: '余额不足', icon: 'none' })
    return uni.showToast({ title: '请完善账户信息', icon: 'none' })
  }
  uni.showModal({
    title: '确认提现',
    content: `提现 ¥${withdrawAmount.value} 到${selectedMethod.value === 'alipay' ? '支付宝' : '银行卡'}？`,
    success: async (res) => {
      if (res.confirm) {
        uni.showLoading({ title: '提交中...', mask: true })
        setTimeout(() => {
          uni.hideLoading()
          uni.showToast({ title: '提现申请已提交！', icon: 'success' })
          setTimeout(() => uni.navigateBack(), 1500)
        }, 1000)
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.page-withdraw { min-height: 100vh; background: var(--background); }
.withdraw-header {
  height: 44px; background: #fff; display: flex; align-items: center;
  padding: 0 16px; border-bottom: 1px solid var(--divider); position: sticky; top: 0; z-index: 100;
}
.back-btn { font-size: 18px; cursor: pointer; }
.header-title { flex: 1; text-align: center; font-size: 17px; font-weight: 700; color: var(--secondary); }

.content { padding: 16px; }
.balance-card {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  border-radius: 16px; padding: 20px 20px 16px; text-align: center;
  margin-bottom: 16px; position: relative; overflow: hidden;
  &::before { content: ''; position: absolute; top: -40px; right: -40px; width: 150px; height: 150px; border-radius: 50%; background: rgba(255,255,255,0.08); }
}
.bal-label { font-size: 12px; color: rgba(255,255,255,0.75); display: block; margin-bottom: 6px; }
.bal-amount { font-size: 40px; font-weight: 700; color: #fff; display: block; margin-bottom: 10px; }
.bal-info { display: flex; justify-content: center; gap: 20px; }
.bal-info text { font-size: 11px; color: rgba(255,255,255,0.65); }

.section { margin-bottom: 16px; }
.section-label { font-size: 13px; font-weight: 700; color: var(--secondary); display: block; margin-bottom: 10px; }

.method-list { display: flex; flex-direction: column; gap: 8px; }
.method-item {
  background: var(--surface); border-radius: var(--radius-md); padding: 12px 14px;
  display: flex; align-items: center; gap: 12px; cursor: pointer;
  border: 1.5px solid var(--divider); transition: border-color 0.2s;
  &.selected { border-color: var(--primary); background: rgba(255,140,66,0.03); }
}
.m-icon { font-size: 24px; }
.m-info { flex: 1; }
.m-name { font-size: 14px; font-weight: 600; color: var(--secondary); display: block; }
.m-desc { font-size: 11px; color: var(--muted); display: block; margin-top: 2px; }
.m-check { font-size: 18px; }

.account-form { background: var(--surface); border-radius: var(--radius-md); padding: 4px 0; }
.form-row { display: flex; align-items: center; padding: 12px 14px; border-bottom: 1px solid var(--divider); &:last-child { border-bottom: none; } }
.form-label { font-size: 13px; color: var(--muted); width: 80px; flex-shrink: 0; }
.form-input { flex: 1; font-size: 14px; color: var(--secondary); outline: none; border: none; background: transparent; &::placeholder { color: var(--muted); } }

.amount-input-wrap {
  background: var(--surface); border-radius: var(--radius-md); padding: 14px;
  display: flex; align-items: center; border: 1.5px solid var(--divider);
}
.yuan-sign { font-size: 28px; font-weight: 700; color: var(--secondary); margin-right: 6px; }
.amount-input { flex: 1; font-size: 28px; font-weight: 700; color: var(--secondary); outline: none; border: none; background: transparent; }

.quick-amounts { display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap; }
.quick-btn {
  padding: 6px 14px; border-radius: 16px; font-size: 13px; font-weight: 600;
  background: var(--surface); color: var(--secondary); cursor: pointer;
  border: 1px solid var(--divider); transition: all 0.2s;
  &.active { background: rgba(255,140,66,0.1); border-color: var(--primary); color: var(--primary); }
}

.amount-tip { display: flex; align-items: center; gap: 4px; margin-top: 8px; font-size: 12px; color: var(--muted); }
.actual { font-size: 14px; font-weight: 700; color: var(--primary); }
.fee-note { font-size: 11px; }

.tips { background: #FFF9E6; border-radius: var(--radius-md); padding: 12px 14px; margin-bottom: 20px; }
.tips-title { font-size: 12px; font-weight: 700; color: #C9A000; display: block; margin-bottom: 6px; }
.tips-list { display: flex; flex-direction: column; gap: 4px; }
.tips-list text { font-size: 11px; color: #8B7355; line-height: 1.5; }

.submit-wrap { padding-bottom: 20px; }
.submit-btn {
  background: var(--divider); color: var(--muted); border-radius: 24px;
  padding: 14px; text-align: center; font-size: 15px; font-weight: 700;
  &.active { background: linear-gradient(135deg, var(--primary), var(--primary-dark)); color: #fff; }
}
</style>
