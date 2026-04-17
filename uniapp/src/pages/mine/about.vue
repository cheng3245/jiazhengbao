<template>
  <view class="page-about">
    <view class="about-header">
      <text class="back-btn" @click="goBack">←</text>
      <text class="header-title">关于我们</text>
    </view>
    <scroll-view class="content" scroll-y>
      <!-- Logo区 -->
      <view class="brand-section">
        <text class="brand-logo">🏠</text>
        <text class="brand-name">家政宝</text>
        <text class="brand-version">v2.1.0</text>
        <text class="brand-slogan">品质生活，从家政宝开始</text>
      </view>

      <!-- 功能列表 -->
      <view class="about-card">
        <view class="about-item">
          <text class="ai-label">官方网站</text>
          <text class="ai-value">www.jiazhengbao.com</text>
        </view>
        <view class="about-item">
          <text class="ai-label">客服热线</text>
          <text class="ai-value">400-888-8888</text>
        </view>
        <view class="about-item">
          <text class="ai-label">商务合作</text>
          <text class="ai-value">bd@jiazhengbao.com</text>
        </view>
        <view class="about-item">
          <text class="ai-label">公司地址</text>
          <text class="ai-value">浙江省杭州市滨江区龙湖天街</text>
        </view>
      </view>

      <!-- 产品介绍 -->
      <view class="intro-section">
        <text class="intro-title">产品介绍</text>
        <text class="intro-text">
          家政宝是一款专业的家庭服务平台，致力于为千万家庭提供高品质的家政服务。我们汇聚了经过严格筛选的专业师傅，提供日常保洁、月嫂育儿、老人陪护、家电清洗等多元化服务品类，让您的家庭生活更加轻松便捷。
        </text>
        <text class="intro-text">
          平台所有师傅均经过身份认证、技能培训和健康体检，确保服务质量和安全性。同时，我们提供完善的售后保障体系，包括服务不满意退款、差评必响应、7×24小时客服等多项承诺，让每一位用户都能安心享受服务。
        </text>
      </view>

      <!-- 协议 -->
      <view class="agreements">
        <text class="agree-item" @click="openAgree('user')">《用户服务协议》</text>
        <text class="agree-sep">|</text>
        <text class="agree-item" @click="openAgree('privacy')">《隐私政策》</text>
        <text class="agree-sep">|</text>
        <text class="agree-item" @click="openAgree('rules')">《平台规则》</text>
      </view>

      <view class="copyright">
        <text>© 2026 家政宝 版权所有</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
function goBack() { uni.navigateBack() }
function openAgree(type) { uni.showToast({ title: `${type}开发中`, icon: 'none' }) }
</script>

<style lang="scss" scoped>
.page-about { min-height: 100vh; background: var(--background); }
.about-header {
  height: 44px; background: #fff; display: flex; align-items: center;
  padding: 0 16px; border-bottom: 1px solid var(--divider); position: sticky; top: 0; z-index: 100;
}
.back-btn { font-size: 18px; }
.header-title { flex: 1; text-align: center; font-size: 17px; font-weight: 700; color: var(--secondary); }

.content { height: calc(100vh - 44px); }
.brand-section {
  display: flex; flex-direction: column; align-items: center;
  padding: 40px 0 30px; background: linear-gradient(135deg, var(--primary), var(--primary-dark));
}
.brand-logo { font-size: 64px; margin-bottom: 8px; }
.brand-name { font-size: 24px; font-weight: 700; color: #fff; margin-bottom: 4px; }
.brand-version { font-size: 12px; color: rgba(255,255,255,0.7); margin-bottom: 8px; }
.brand-slogan { font-size: 13px; color: rgba(255,255,255,0.85); }

.about-card {
  background: var(--surface); margin: -16px 16px 0; border-radius: var(--radius-lg);
  padding: 4px 0; box-shadow: var(--shadow-md); position: relative; z-index: 2;
}
.about-item {
  display: flex; justify-content: space-between; align-items: center;
  padding: 14px 16px; border-bottom: 1px solid var(--divider);
  &:last-child { border-bottom: none; }
}
.ai-label { font-size: 13px; color: var(--muted); }
.ai-value { font-size: 13px; color: var(--secondary); font-weight: 500; }

.intro-section { margin: 20px 16px; background: var(--surface); border-radius: var(--radius-lg); padding: 16px; }
.intro-title { font-size: 14px; font-weight: 700; color: var(--secondary); margin-bottom: 10px; display: block; }
.intro-text { font-size: 13px; color: #636E72; line-height: 1.8; display: block; margin-bottom: 10px; &:last-child { margin-bottom: 0; } }

.agreements { display: flex; justify-content: center; align-items: center; gap: 8px; padding: 20px 16px; }
.agree-item { font-size: 11px; color: var(--primary); cursor: pointer; }
.agree-sep { font-size: 11px; color: var(--muted); }
.copyright { text-align: center; padding: 8px; font-size: 11px; color: var(--muted); }
</style>
