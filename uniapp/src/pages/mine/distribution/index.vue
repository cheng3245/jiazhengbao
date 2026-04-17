<template>
  <view class="page-dist">
    <!-- 顶部卡片 -->
    <view class="dist-header">
      <view class="dist-card">
        <view class="dc-top">
          <view class="dc-avatar">{{ info.avatar }}</view>
          <view class="dc-user">
            <text class="dc-name">{{ info.nickname }}</text>
            <view class="dc-level">
              <text>👑</text>
              <text class="level-name">{{ info.level_name }}</text>
            </view>
          </view>
          <view class="dc-rules" @click="goRules">规则 ›</view>
        </view>

        <!-- Banner -->
        <view class="dc-banners">
          <view
            v-for="b in info.banners"
            :key="b.id"
            class="dc-banner"
            :style="{ background: b.color }"
          >
            <text>{{ b.text }}</text>
          </view>
        </view>
      </view>
    </view>

    <scroll-view class="content" scroll-y>
      <!-- 收益概览 -->
      <view class="stats-grid">
        <view class="stat-card">
          <text class="stat-num num">¥{{ info.total_commission }}</text>
          <text class="stat-label">累计佣金</text>
        </view>
        <view class="stat-card highlight">
          <text class="stat-num num">¥{{ info.withdrawable }}</text>
          <text class="stat-label">可提现</text>
          <view class="withdraw-btn" @click="goWithdraw">提现</view>
        </view>
        <view class="stat-card">
          <text class="stat-num num">{{ info.referrals }}</text>
          <text class="stat-label">一级用户</text>
        </view>
        <view class="stat-card">
          <text class="stat-num num">{{ info.referrals2 }}</text>
          <text class="stat-label">二级用户</text>
        </view>
      </view>

      <!-- 佣金比例 -->
      <view class="rate-section">
        <text class="section-title">💰 佣金比例</text>
        <view class="rate-grid">
          <view class="rate-card">
            <text class="rate-num">{{ info.rate1 }}%</text>
            <text class="rate-label">一级佣金</text>
            <text class="rate-desc">直接推广用户下单</text>
          </view>
          <view class="rate-card">
            <text class="rate-num">{{ info.rate2 }}%</text>
            <text class="rate-label">二级佣金</text>
            <text class="rate-desc">二级下线消费分成</text>
          </view>
        </view>
        <view class="rate-tip">
          <text>📊 佣金从订单金额中计算，用户支付完成后佣金自动到账</text>
        </view>
      </view>

      <!-- 团队成员 -->
      <view class="team-section">
        <view class="section-header-row">
          <text class="section-title">👥 我的团队</text>
          <text class="section-more" @click="goTeam">团队详情 ›</text>
        </view>
        <view class="team-preview">
          <view class="team-stat">
            <text class="ts-num num">{{ info.referrals }}</text>
            <text class="ts-label">一级</text>
          </view>
          <view class="team-divider" />
          <view class="team-stat">
            <text class="ts-num num">{{ info.referrals2 }}</text>
            <text class="ts-label">二级</text>
          </view>
          <view class="team-divider" />
          <view class="team-stat">
            <text class="ts-num num">{{ info.referrals + info.referrals2 }}</text>
            <text class="ts-label">总计</text>
          </view>
        </view>
      </view>

      <!-- 佣金记录入口 -->
      <view class="menu-section">
        <view class="menu-item" @click="goRecords">
          <view class="mi-left">
            <text class="mi-icon">💴</text>
            <text class="mi-label">佣金明细</text>
          </view>
          <text class="mi-arrow">›</text>
        </view>
        <view class="menu-item" @click="goWithdraw">
          <view class="mi-left">
            <text class="mi-icon">🏦</text>
            <text class="mi-label">提现记录</text>
          </view>
          <text class="mi-arrow">›</text>
        </view>
        <view class="menu-item" @click="goTeam">
          <view class="mi-left">
            <text class="mi-icon">👥</text>
            <text class="mi-label">团队管理</text>
          </view>
          <text class="mi-arrow">›</text>
        </view>
      </view>

      <!-- 邀请按钮 -->
      <view class="invite-section">
        <view class="invite-card">
          <text class="invite-title">🎁 邀请有礼</text>
          <text class="invite-desc">每邀请1位好友完成首单，立即获得高额佣金奖励</text>
          <view class="invite-btns">
            <view class="invite-btn secondary" @click="goPoster">生成邀请海报</view>
            <view class="invite-btn primary" @click="shareCode">复制邀请码</view>
          </view>
          <view class="invite-code">
            <text class="code-label">我的邀请码：</text>
            <text class="code-val">{{ info.referrer_code }}</text>
          </view>
        </view>
      </view>

      <!-- 推广等级 -->
      <view class="level-section">
        <text class="section-title">🏆 推广员等级</text>
        <view class="level-cards">
          <view
            v-for="lv in levelConfig"
            :key="lv.level"
            class="level-card"
            :class="{ current: lv.level === info.dist_level, locked: lv.level > info.dist_level }"
          >
            <text class="lc-icon">{{ lv.icon }}</text>
            <text class="lc-name">{{ lv.name }}</text>
            <text class="lc-rate">{{ lv.rate1 }}%+{{ lv.rate2 }}%</text>
            <view class="lc-need">满{{ lv.need }}人</view>
            <view class="lc-badge" v-if="lv.level === info.dist_level">当前</view>
          </view>
        </view>
      </view>

      <view class="bottom-pad" />
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'

const info = reactive({
  nickname: '加载中...',
  avatar: '👤',
  referrer_code: 'JZ000001',
  dist_level: 0,
  level_name: '普通用户',
  rate1: 5,
  rate2: 2,
  referrals: 0,
  referrals2: 0,
  total_commission: 0,
  withdrawable: 0,
  banners: [
    { id: 1, text: '每成功邀请1位用户下单，最高可获15%佣金', color: '#FF8C42' },
    { id: 2, text: '二级下线消费，您也可获得佣金分成', color: '#FF6B6B' }
  ]
})

const levelConfig = [
  { level: 0, name: '普通用户', rate1: 5, rate2: 2, need: 0, icon: '🌱' },
  { level: 1, name: '白银推广员', rate1: 8, rate2: 3, need: 3, icon: '🥈' },
  { level: 2, name: '黄金推广员', rate1: 10, rate2: 5, need: 10, icon: '🥇' },
  { level: 3, name: '钻石推广员', rate1: 15, rate2: 8, need: 30, icon: '💠' }
]

onMounted(async () => {
  try {
    const res = await uni.request({
      url: 'http://localhost:3000/api/distribution/info',
      header: { 'X-User-Id': 'default_user' }
    })
    if (res.data.code === 0) {
      Object.assign(info, res.data.data)
    }
  } catch (e) {
    // 后端未启动时使用默认数据
  }
})

function goRules() { uni.showModal({ title: '分销规则', content: '一级佣金：直接推广用户下单支付后获得\n二级佣金：二级下线消费时获得\n佣金到账：订单完成后自动到账\n提现规则：满10元可提现，1-3个工作日到账', showCancel: false }) }
function goRecords() { uni.navigateTo({ url: '/pages/mine/distribution/records' }) }
function goWithdraw() { uni.navigateTo({ url: '/pages/mine/distribution/withdraw' }) }
function goTeam() { uni.navigateTo({ url: '/pages/mine/distribution/records?tab=team' }) }
function goPoster() { uni.navigateTo({ url: '/pages/mine/distribution/poster' }) }
function shareCode() {
  uni.setClipboardData({ data: info.referrer_code, success: () => uni.showToast({ title: '邀请码已复制', icon: 'success' }) })
}
</script>

<style lang="scss" scoped>
.page-dist { min-height: 100vh; background: var(--background); }

.dist-header { padding: 12px 16px 0; }

.dist-card {
  background: linear-gradient(135deg, #1A1A2E, #16213E);
  border-radius: 16px; padding: 18px; overflow: hidden;
  position: relative; &::before { content: ''; position: absolute; top: -40px; right: -40px; width: 180px; height: 180px; border-radius: 50%; background: rgba(255,255,255,0.04); }
  &::after { content: ''; position: absolute; bottom: -60px; left: -20px; width: 200px; height: 200px; border-radius: 50%; background: rgba(255,255,255,0.03); }
}

.dc-top { display: flex; align-items: center; gap: 10px; position: relative; z-index: 2; margin-bottom: 14px; }
.dc-avatar { width: 48px; height: 48px; border-radius: 50%; background: rgba(255,255,255,0.15); display: flex; align-items: center; justify-content: center; font-size: 24px; flex-shrink: 0; border: 2px solid rgba(255,255,255,0.3); }
.dc-user { flex: 1; }
.dc-name { font-size: 16px; font-weight: 700; color: #fff; display: block; margin-bottom: 3px; }
.dc-level { display: flex; align-items: center; gap: 4px; font-size: 12px; color: rgba(255,255,255,0.7); }
.level-name { font-weight: 600; color: #FFD700; }
.dc-rules { font-size: 12px; color: rgba(255,255,255,0.6); cursor: pointer; }

.dc-banners { display: flex; flex-direction: column; gap: 6px; position: relative; z-index: 2; }
.dc-banner { border-radius: 8px; padding: 8px 12px; font-size: 12px; color: #fff; font-weight: 600; }

.content { height: calc(100vh - 180px); }

.stats-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;
  padding: 12px 16px 0;
}
.stat-card {
  background: var(--surface); border-radius: var(--radius-md); padding: 14px;
  text-align: center; box-shadow: var(--shadow-sm); position: relative;
  &.highlight { background: linear-gradient(135deg, var(--primary), var(--primary-dark)); }
}
.stat-num { font-size: 22px; font-weight: 700; color: var(--secondary); display: block; .highlight & { color: #fff; } }
.stat-label { font-size: 11px; color: var(--muted); display: block; margin-top: 2px; .highlight & { color: rgba(255,255,255,0.8); } }
.withdraw-btn {
  margin-top: 6px; background: rgba(255,255,255,0.25); color: #fff;
  font-size: 12px; font-weight: 700; padding: 5px 16px; border-radius: 14px;
  display: inline-block; cursor: pointer;
}

.section-title { font-size: 14px; font-weight: 700; color: var(--secondary); display: block; margin-bottom: 12px; }
.section-header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.section-more { font-size: 12px; color: var(--primary); font-weight: 600; cursor: pointer; }

.rate-section { margin: 14px 16px 0; background: var(--surface); border-radius: var(--radius-lg); padding: 16px; }
.rate-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px; }
.rate-card { background: #FAFAFA; border-radius: var(--radius-md); padding: 14px; text-align: center; }
.rate-num { font-size: 28px; font-weight: 700; color: var(--primary); display: block; }
.rate-label { font-size: 13px; font-weight: 600; color: var(--secondary); display: block; margin: 4px 0 2px; }
.rate-desc { font-size: 11px; color: var(--muted); }
.rate-tip { background: rgba(255,140,66,0.06); border-radius: var(--radius-sm); padding: 8px 10px; font-size: 11px; color: var(--primary); }

.team-section { margin: 12px 16px 0; background: var(--surface); border-radius: var(--radius-lg); padding: 16px; }
.team-preview { display: flex; justify-content: space-around; align-items: center; }
.team-divider { width: 1px; height: 40px; background: var(--divider); }
.team-stat { text-align: center; }
.ts-num { font-size: 22px; font-weight: 700; color: var(--secondary); display: block; }
.ts-label { font-size: 11px; color: var(--muted); display: block; margin-top: 2px; }

.menu-section { margin: 12px 16px 0; background: var(--surface); border-radius: var(--radius-lg); overflow: hidden; }
.menu-item { display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; border-bottom: 1px solid var(--divider); cursor: pointer; &:last-child { border-bottom: none; } }
.mi-left { display: flex; align-items: center; gap: 10px; }
.mi-icon { font-size: 18px; }
.mi-label { font-size: 14px; font-weight: 600; color: var(--secondary); }
.mi-arrow { font-size: 16px; color: var(--muted); }

.invite-section { margin: 12px 16px 0; }
.invite-card { background: linear-gradient(135deg, #FF9A5C, #FF7C3A); border-radius: var(--radius-lg); padding: 20px; text-align: center; }
.invite-title { font-size: 17px; font-weight: 700; color: #fff; display: block; margin-bottom: 6px; }
.invite-desc { font-size: 12px; color: rgba(255,255,255,0.85); display: block; margin-bottom: 14px; }
.invite-btns { display: flex; gap: 10px; margin-bottom: 12px; }
.invite-btn { flex: 1; padding: 10px; border-radius: 20px; font-size: 13px; font-weight: 700; cursor: pointer; text-align: center; &.primary { background: #fff; color: var(--primary); } &.secondary { background: rgba(255,255,255,0.2); color: #fff; } }
.invite-code { background: rgba(255,255,255,0.2); border-radius: 8px; padding: 8px 14px; display: inline-flex; align-items: center; gap: 6px; }
.code-label { font-size: 12px; color: rgba(255,255,255,0.8); }
.code-val { font-size: 16px; font-weight: 700; color: #fff; letter-spacing: 2px; }

.level-section { margin: 12px 16px 0; background: var(--surface); border-radius: var(--radius-lg); padding: 16px; }
.level-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.level-card { background: #FAFAFA; border-radius: var(--radius-md); padding: 12px 6px; text-align: center; position: relative; border: 2px solid transparent; &.current { background: rgba(255,140,66,0.08); border-color: var(--primary); } &.locked { opacity: 0.45; } }
.lc-icon { font-size: 20px; display: block; margin-bottom: 3px; }
.lc-name { font-size: 9px; font-weight: 700; color: var(--secondary); display: block; margin-bottom: 2px; }
.lc-rate { font-size: 10px; color: var(--primary); font-weight: 700; display: block; }
.lc-need { font-size: 9px; color: var(--muted); margin-top: 2px; }
.lc-badge { position: absolute; top: -8px; left: 50%; transform: translateX(-50%); background: var(--primary); color: #fff; font-size: 9px; padding: 1px 6px; border-radius: 6px; font-weight: 700; white-space: nowrap; }

.bottom-pad { height: 30px; }
</style>
