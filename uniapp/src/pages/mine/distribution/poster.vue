<template>
  <view class="page-poster">
    <view class="poster-header">
      <text class="back-btn" @click="goBack">←</text>
      <text class="header-title">邀请海报</text>
    </view>

    <!-- 海报预览 -->
    <view class="poster-preview">
      <view class="poster-card" id="posterCard">
        <!-- 背景 -->
        <view class="pc-bg" />
        <!-- Logo区 -->
        <view class="pc-brand">
          <text class="pc-logo">🏠</text>
          <text class="pc-name">家政宝</text>
        </view>

        <!-- 主文案 -->
        <view class="pc-main">
          <text class="pc-title">邀请你成为家政宝用户</text>
          <text class="pc-sub">品质家政服务，预约即享专属优惠</text>
        </view>

        <!-- 二维码区 -->
        <view class="pc-qr-section">
          <view class="pc-qr">
            <text class="qr-placeholder">📱</text>
            <view class="qr-scan-hint">扫码注册</view>
          </view>
          <view class="pc-code">
            <text class="code-label">我的邀请码</text>
            <text class="code-val">{{ inviteCode }}</text>
            <text class="code-tip">注册时填写邀请码，双方均可获得优惠券</text>
          </view>
        </view>

        <!-- 底栏 -->
        <view class="pc-footer">
          <text class="pc-footer-text">家政宝 · 品质生活从家开始</text>
        </view>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="poster-actions">
      <view class="action-btn secondary" @click="savePoster">
        <text class="btn-icon">💾</text>
        <text class="btn-text">保存海报</text>
      </view>
      <view class="action-btn primary" @click="sharePoster">
        <text class="btn-icon">↗️</text>
        <text class="btn-text">分享给好友</text>
      </view>
    </view>

    <!-- 推广话术 -->
    <view class="tips-section">
      <text class="tips-title">📝 推广话术推荐</text>
      <view v-for="(tip, i) in tips" :key="i" class="tip-item" @click="copyTip(tip)">
        <text class="tip-text">{{ tip }}</text>
        <text class="tip-copy">复制</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const inviteCode = ref('JZ888888')

const tips = [
  '邻居推荐我用家政宝预约保洁，服务超棒！新用户还有专属优惠，用我的邀请码 [JZ888888] 注册可以立减20元哦～',
  '家政宝上的师傅都很专业，价格透明，比在外面找靠谱多了。扫码注册，输入邀请码还能省钱！',
  '刚用家政宝预约了油烟机清洗，效果太好了！推荐给你，新人首单有优惠，用我的邀请码注册吧~'
]

function goBack() { uni.navigateBack() }

function savePoster() {
  // 真实场景：使用 canvas 或原生 API 生成图片并保存
  uni.showToast({ title: '海报保存成功，已保存到相册', icon: 'success' })
}

function sharePoster() {
  // 真实场景：调用分享 API
  uni.showShareMenu({
    withShareTicket: true,
    menus: ['shareAppMessage', 'shareTimeline'],
    success: () => {
      uni.showToast({ title: '分享内容已准备', icon: 'success' })
    }
  })
}

function copyTip(tip) {
  const text = tip.replace('[JZ888888]', inviteCode.value)
  uni.setClipboardData({
    data: text,
    success: () => uni.showToast({ title: '已复制到剪贴板', icon: 'success' })
  })
}
</script>

<style lang="scss" scoped>
.page-poster { min-height: 100vh; background: var(--background); }

.poster-header {
  height: 44px; background: #fff; display: flex; align-items: center;
  padding: 0 16px; border-bottom: 1px solid var(--divider); position: sticky; top: 0; z-index: 100;
}
.back-btn { font-size: 18px; cursor: pointer; }
.header-title { flex: 1; text-align: center; font-size: 17px; font-weight: 700; color: var(--secondary); }

.poster-preview { padding: 16px; display: flex; justify-content: center; }
.poster-card {
  width: 280px; border-radius: 16px; overflow: hidden;
  box-shadow: 0 8px 32px rgba(0,0,0,0.15); position: relative;
}

.pc-bg {
  height: 420px;
  background: linear-gradient(165deg, #1A1A2E 0%, #16213E 40%, #FF8C42 40%, #FF7C3A 100%);
}

.pc-brand {
  position: absolute; top: 20px; left: 20px;
  display: flex; align-items: center; gap: 6px;
}
.pc-logo { font-size: 24px; }
.pc-name { font-size: 16px; font-weight: 700; color: #fff; }

.pc-main {
  position: absolute; top: 70px; left: 20px; right: 20px;
}
.pc-title { font-size: 20px; font-weight: 700; color: #fff; display: block; margin-bottom: 6px; line-height: 1.3; }
.pc-sub { font-size: 12px; color: rgba(255,255,255,0.8); display: block; }

.pc-qr-section {
  position: absolute; top: 150px; left: 20px; right: 20px;
  display: flex; gap: 14px; align-items: center;
  background: #fff; border-radius: 12px; padding: 16px;
}

.pc-qr {
  background: #FAFAFA; border-radius: 8px; padding: 12px;
  display: flex; flex-direction: column; align-items: center; gap: 4px;
  flex-shrink: 0;
}
.qr-placeholder { font-size: 48px; }
.qr-scan-hint { font-size: 10px; color: var(--muted); }

.pc-code { flex: 1; }
.code-label { font-size: 11px; color: var(--muted); display: block; margin-bottom: 4px; }
.code-val { font-size: 22px; font-weight: 700; color: var(--primary); display: block; letter-spacing: 2px; margin-bottom: 6px; }
.code-tip { font-size: 10px; color: var(--muted); display: block; line-height: 1.5; }

.pc-footer {
  position: absolute; bottom: 12px; left: 0; right: 0; text-align: center;
}
.pc-footer-text { font-size: 10px; color: rgba(255,255,255,0.6); }

.poster-actions {
  display: flex; gap: 12px; padding: 0 16px 16px;
}
.action-btn {
  flex: 1; padding: 14px; border-radius: 24px;
  display: flex; align-items: center; justify-content: center; gap: 6px;
  font-size: 14px; font-weight: 700; cursor: pointer;
  &.primary { background: linear-gradient(135deg, var(--primary), var(--primary-dark)); color: #fff; }
  &.secondary { background: var(--surface); color: var(--secondary); border: 1.5px solid var(--divider); }
}
.btn-icon { font-size: 16px; }
.btn-text { }

.tips-section { margin: 0 16px 20px; background: var(--surface); border-radius: var(--radius-lg); padding: 16px; }
.tips-title { font-size: 13px; font-weight: 700; color: var(--secondary); display: block; margin-bottom: 10px; }
.tip-item {
  background: #FAFAFA; border-radius: var(--radius-sm); padding: 10px 12px;
  display: flex; justify-content: space-between; align-items: center;
  gap: 10px; margin-bottom: 8px; cursor: pointer;
  &:last-child { margin-bottom: 0; }
  &:active { background: var(--divider); }
}
.tip-text { font-size: 12px; color: #636E72; line-height: 1.6; flex: 1; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.tip-copy { font-size: 11px; color: var(--primary); font-weight: 700; white-space: nowrap; flex-shrink: 0; }
</style>
