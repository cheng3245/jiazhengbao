<template>
  <view class="page-showcase">
    <!-- 顶部 -->
    <view class="showcase-header">
      <text class="header-title">买家秀</text>
      <view class="publish-btn" @click="goPublish">
        <text>📷</text>
        <text class="pub-text">发布</text>
      </view>
    </view>

    <!-- 内容 -->
    <scroll-view class="content" scroll-y @scrolltolower="loadMore">
      <view class="showcase-list">
        <view
          v-for="item in showcases"
          :key="item.id"
          class="showcase-card"
          @click="goDetail(item)"
        >
          <!-- 用户信息 -->
          <view class="card-user">
            <view class="user-avatar">{{ item.user_avatar || '👤' }}</view>
            <view class="user-info">
              <text class="user-name">{{ item.user_name }}</text>
              <text class="service-tag">{{ item.service_name }}</text>
            </view>
            <text class="post-time">{{ formatTime(item.created_at) }}</text>
          </view>

          <!-- 内容 -->
          <text class="card-content">{{ item.content }}</text>

          <!-- 图片 -->
          <view class="card-images" :class="{ 'img-1': item.images.length === 1, 'img-2': item.images.length === 2, 'img-3': item.images.length >= 3 }">
            <view
              v-for="(img, i) in item.images.slice(0, 3)"
              :key="i"
              class="card-img"
              :style="{ background: getImageBg(i) }"
            >
              <text class="img-placeholder">{{ getImgEmoji(i) }}</text>
            </view>
          </view>

          <!-- 互动栏 -->
          <view class="card-actions">
            <view class="action-item" @click.stop="toggleLike(item)">
              <text>{{ item.liked ? '❤️' : '🤍' }}</text>
              <text class="action-count num">{{ item.likes }}</text>
            </view>
            <view class="action-item" @click.stop="goDetail(item)">
              <text>💬</text>
              <text class="action-count num">{{ item.comments_count }}</text>
            </view>
            <view class="action-item" @click.stop="share(item)">
              <text>↗️</text>
              <text class="action-count">分享</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 加载状态 -->
      <view v-if="hasMore" class="load-more" @click="loadMore">
        <text>加载更多</text>
      </view>
      <view v-else class="no-more">
        <text>— 已展示全部内容 —</text>
      </view>
    </scroll-view>

    <!-- 发布悬浮按钮 -->
    <view class="publish-float" @click="goPublish">
      <text>📷</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const hasMore = ref(false)

const showcases = ref([
  {
    id: 'sh1', user_name: '张女士', user_avatar: '👩', service_name: '全屋深度保洁',
    content: '真的太满意了！李师傅干活特别仔细，厨房的陈年老垢都清理干净了，卫生间瓷砖亮得能反光！强烈推荐给杭州的朋友们～',
    images: ['img1', 'img2', 'img3'], likes: 328, comments_count: 42, liked: false, created_at: '2026-04-16 14:30'
  },
  {
    id: 'sh2', user_name: '王先生', user_avatar: '👨', service_name: '油烟机拆洗',
    content: '清洗前vs清洗后差距也太大了！师傅很专业，还帮忙检查了油烟机的电路。收费透明没有额外加价，值得推荐！',
    images: ['img1', 'img2'], likes: 256, comments_count: 28, liked: false, created_at: '2026-04-15 10:20'
  },
  {
    id: 'sh3', user_name: '李女士', user_avatar: '👩', service_name: '专业育婴师',
    content: '王阿姨太棒了！宝宝从不肯睡觉到现在自主入睡，科学育儿真的很重要。阿姨非常有耐心，每天还会记录宝宝成长日志～',
    images: ['img1', 'img2'], likes: 512, comments_count: 67, liked: true, created_at: '2026-04-14 16:45'
  },
  {
    id: 'sh4', user_name: '陈先生', user_avatar: '👨', service_name: '空调深度清洗',
    content: '洗出来的水都是黑色的，太吓人了！原来空调内部这么脏，清洗完制冷效果都好了，强烈建议大家每年清洗一次！',
    images: ['img1', 'img2'], likes: 189, comments_count: 35, liked: false, created_at: '2026-04-13 09:15'
  },
  {
    id: 'sh5', user_name: '赵女士', user_avatar: '👩', service_name: '皮质沙发养护',
    content: '我家皮沙发用了5年了，本来打算换新的，师傅养护完之后跟新买的一样！省了一大笔钱，而且光泽特别自然。',
    images: ['img1'], likes: 423, comments_count: 51, liked: false, created_at: '2026-04-12 11:30'
  }
])

const imageBgs = [
  'linear-gradient(135deg,#FFE0CC,#FFD5B5)',
  'linear-gradient(135deg,#E8F5E9,#C8E6C9)',
  'linear-gradient(135deg,#E3F2FD,#BBDEFB)'
]
const imageEmojis = ['🧹', '🧽', '✨']

function getImageBg(i) { return imageBgs[i % imageBgs.length] }
function getImgEmoji(i) { return imageEmojis[i % imageEmojis.length] }

function formatTime(time) {
  if (!time) return ''
  const t = new Date(time)
  const now = new Date()
  const diff = now - t
  if (diff < 3600000) return Math.floor(diff / 60000) + '分钟前'
  if (diff < 86400000) return Math.floor(diff / 3600000) + '小时前'
  return time.split(' ')[0]
}

function toggleLike(item) {
  item.liked = !item.liked
  item.likes += item.liked ? 1 : -1
}

function goDetail(item) {
  uni.navigateTo({ url: `/pages/showcase/detail?id=${item.id}` })
}

function share(item) {
  uni.showToast({ title: '分享功能开发中', icon: 'none' })
}

function goPublish() {
  uni.navigateTo({ url: '/pages/showcase/publish' })
}

function loadMore() {}
</script>

<style lang="scss" scoped>
.page-showcase { min-height: 100vh; background: var(--background); }

.showcase-header {
  height: 44px; background: #fff; display: flex; align-items: center;
  justify-content: center; border-bottom: 1px solid var(--divider); position: sticky; top: 0; z-index: 100;
}
.header-title { font-size: 17px; font-weight: 700; color: var(--secondary); }
.publish-btn {
  position: absolute; right: 16px; display: flex; align-items: center; gap: 4px;
  background: var(--primary); color: #fff; padding: 5px 12px; border-radius: 16px;
  font-size: 12px; font-weight: 600;
}

.content { height: calc(100vh - 44px); }

.showcase-list { padding: 12px 0; }

.showcase-card {
  background: var(--surface); margin: 0 16px 12px;
  border-radius: var(--radius-lg); padding: 14px;
  box-shadow: var(--shadow-sm);
}

.card-user {
  display: flex; align-items: center; gap: 10px; margin-bottom: 10px;
}

.user-avatar {
  width: 40px; height: 40px; border-radius: 50%;
  background: linear-gradient(135deg,#FFE0CC,#FFD5B5);
  display: flex; align-items: center; justify-content: center;
  font-size: 18px; flex-shrink: 0;
}

.user-info { flex: 1; }
.user-name { font-size: 13px; font-weight: 600; color: var(--secondary); display: block; }
.service-tag { font-size: 11px; color: var(--primary); display: block; margin-top: 1px; }

.post-time { font-size: 11px; color: var(--muted); }

.card-content {
  font-size: 14px; color: var(--secondary); line-height: 1.7;
  display: block; margin-bottom: 10px;
}

.card-images {
  display: grid; gap: 4px; margin-bottom: 10px;
  border-radius: var(--radius-sm); overflow: hidden;
  &.img-1 { grid-template-columns: 1fr; }
  &.img-2 { grid-template-columns: 1fr 1fr; }
  &.img-3 { grid-template-columns: 1fr 1fr 1fr; }
}

.card-img {
  aspect-ratio: 1; display: flex; align-items: center; justify-content: center;
  font-size: 28px;
}

.card-actions {
  display: flex; gap: 20px; padding-top: 8px;
  border-top: 1px solid var(--divider);
}

.action-item {
  display: flex; align-items: center; gap: 4px;
  font-size: 13px; color: var(--muted); cursor: pointer;
}

.action-count { font-size: 12px; }

.load-more {
  text-align: center; padding: 16px; font-size: 13px; color: var(--muted);
}

.no-more {
  text-align: center; padding: 24px; font-size: 12px; color: var(--muted);
}

.publish-float {
  position: fixed; bottom: 90px; right: 16px;
  width: 52px; height: 52px; border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  box-shadow: var(--shadow-md); display: flex; align-items: center; justify-content: center;
  font-size: 24px; z-index: 100;
}
</style>
