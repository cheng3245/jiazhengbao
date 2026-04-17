<template>
  <view class="page-detail">
    <!-- 顶部 -->
    <view class="detail-nav">
      <view class="back-btn" @click="goBack">←</view>
      <text class="nav-title">买家秀</text>
      <view class="share-btn" @click="share">↗️</view>
    </view>

    <scroll-view class="content" scroll-y>
      <!-- 用户信息 -->
      <view class="user-section">
        <view class="user-row">
          <view class="user-avatar">{{ post.user_avatar || '👤' }}</view>
          <view class="user-info">
            <text class="user-name">{{ post.user_name }}</text>
            <text class="user-meta">{{ post.service_name }} · {{ formatTime(post.created_at) }}</text>
          </view>
          <view class="follow-btn" v-if="!isFollowing" @click="follow">关注</view>
          <text v-else class="following-tag">已关注</text>
        </view>
      </view>

      <!-- 文字内容 -->
      <text class="post-content">{{ post.content }}</text>

      <!-- 图片轮播 -->
      <view class="post-images" v-if="post.images && post.images.length > 0">
        <swiper
          v-if="post.images.length > 1"
          class="img-swiper"
          :autoplay="false"
          :current="imgIndex"
          @change="onImgChange"
        >
          <swiper-item v-for="(img, i) in post.images" :key="i">
            <view class="img-slide" :style="{ background: getImgBg(i) }">
              <text class="slide-emoji">{{ getImgEmoji(i) }}</text>
            </view>
          </swiper-item>
        </swiper>
        <view v-else class="img-single" :style="{ background: getImgBg(0) }">
          <text class="slide-emoji">{{ getImgEmoji(0) }}</text>
        </view>
        <view class="img-counter" v-if="post.images.length > 1">
          {{ imgIndex + 1 }} / {{ post.images.length }}
        </view>
      </view>

      <!-- 话题标签 -->
      <view class="tags-row" v-if="post.tags && post.tags.length">
        <text v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</text>
      </view>

      <!-- 互动栏 -->
      <view class="action-bar">
        <view class="action-item" @click="toggleLike">
          <text class="action-icon">{{ post.liked ? '❤️' : '🤍' }}</text>
          <text class="action-count num">{{ post.likes }}</text>
        </view>
        <view class="action-item">
          <text class="action-icon">💬</text>
          <text class="action-count num">{{ comments.length }}</text>
        </view>
        <view class="action-spacer" />
        <view class="action-item" @click="goService">
          <text class="action-icon">📋</text>
          <text class="action-text">查看服务</text>
        </view>
      </view>

      <view class="divider" />

      <!-- 相关推荐 -->
      <view class="related-section">
        <text class="section-title">— 相关推荐 —</text>
        <view class="related-scroll">
          <view v-for="r in relatedPosts" :key="r.id" class="related-item" @click="goRelated(r)">
            <view class="related-img" :style="{ background: getRelatedBg(r) }">
              <text>{{ r.emoji }}</text>
            </view>
            <text class="related-name">{{ r.user_name }}</text>
            <text class="related-likes">❤️ {{ r.likes }}</text>
          </view>
        </view>
      </view>

      <view class="divider" />

      <!-- 评论列表 -->
      <view class="comments-section">
        <text class="section-title">评论 ({{ comments.length }})</text>

        <view v-for="c in comments" :key="c.id" class="comment-item">
          <view class="c-avatar">{{ c.user_avatar || '👤' }}</view>
          <view class="c-body">
            <view class="c-header">
              <text class="c-name">{{ c.user_name }}</text>
              <text class="c-time">{{ formatTime(c.created_at) }}</text>
            </view>
            <text class="c-content">{{ c.content }}</text>
          </view>
        </view>

        <view class="no-comments" v-if="comments.length === 0">
          <text>暂无评论，快来抢沙发吧～</text>
        </view>
      </view>

      <view class="bottom-pad" />
    </scroll-view>

    <!-- 底部评论输入 -->
    <view class="comment-bar">
      <view class="comment-input-wrap">
        <input
          v-model="commentText"
          class="comment-input"
          placeholder="说点什么..."
          @confirm="submitComment"
        />
        <view class="emoji-btn">😀</view>
      </view>
      <view class="submit-comment-btn" @click="submitComment">发送</view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'

const imgIndex = ref(0)
const isFollowing = ref(false)
const commentText = ref('')

const post = reactive({
  id: 'sh1',
  user_name: '张女士',
  user_avatar: '👩',
  service_name: '全屋深度保洁',
  content: '真的太满意了！李师傅干活特别仔细，厨房的陈年老垢都清理干净了，卫生间瓷砖亮得能反光！强烈推荐给杭州的朋友们～ 下次预约全屋保洁一定还找李师傅！',
  images: ['img1', 'img2', 'img3'],
  likes: 328,
  comments_count: 42,
  liked: false,
  created_at: '2026-04-16 14:30:00',
  tags: ['#深度保洁', '#李师傅推荐', '#家政体验']
})

const comments = ref([
  { id: 1, user_name: '王女士', user_avatar: '👩', content: '看着好心动！我也预约了一个，等着效果～', created_at: '2026-04-16 15:20' },
  { id: 2, user_name: '李先生', user_avatar: '👨', content: '李师傅确实很专业，我家也找过他好几次了', created_at: '2026-04-16 16:45' },
  { id: 3, user_name: '小红书用户', user_avatar: '👩', content: '请问预约的话要提前多久呀？', created_at: '2026-04-16 18:30' },
  { id: 4, user_name: '张女士', user_avatar: '👩', content: '回复@小红书用户：一般提前1-2天就可以了，热门时段建议提前3天', created_at: '2026-04-16 19:10', isReply: true }
])

const relatedPosts = ref([
  { id: 'sh2', user_name: '王先生', likes: 256, emoji: '👨' },
  { id: 'sh3', user_name: '李女士', likes: 512, emoji: '👩' },
  { id: 'sh4', user_name: '陈先生', likes: 189, emoji: '👨' },
  { id: 'sh5', user_name: '赵女士', likes: 423, emoji: '👩' }
])

const bgs = [
  'linear-gradient(135deg,#FFE0CC,#FFD5B5)',
  'linear-gradient(135deg,#E8F5E9,#C8E6C9)',
  'linear-gradient(135deg,#E3F2FD,#BBDEFB)'
]
const emojis = ['🧹', '✨', '🧽']

function getImgBg(i) { return bgs[i % bgs.length] }
function getImgEmoji(i) { return emojis[i % emojis.length] }
function getRelatedBg(r) {
  return r.emoji === '👨' ? 'linear-gradient(135deg,#E3F2FD,#BBDEFB)' : 'linear-gradient(135deg,#FFE0CC,#FFD5B5)'
}

function onImgChange(e) { imgIndex.value = e.detail.current }

function formatTime(time) {
  if (!time) return ''
  const t = new Date(time)
  const now = new Date()
  const diff = now - t
  if (diff < 3600000) return Math.floor(diff / 60000) + '分钟前'
  if (diff < 86400000) return Math.floor(diff / 3600000) + '小时前'
  return time.split(' ')[0]
}

function toggleLike() {
  post.liked = !post.liked
  post.likes += post.liked ? 1 : -1
}

function follow() {
  isFollowing.value = true
  uni.showToast({ title: '已关注', icon: 'success' })
}

function goBack() { uni.navigateBack() }
function share() { uni.showToast({ title: '分享功能开发中', icon: 'none' }) }
function goService() { uni.navigateTo({ url: '/pages/service/index?id=s1' }) }
function goRelated(r) { uni.showToast({ title: `查看${r.user_name}的晒单`, icon: 'none' }) }

function submitComment() {
  if (!commentText.value.trim()) return
  comments.value.push({
    id: Date.now(),
    user_name: '我',
    user_avatar: '👤',
    content: commentText.value.trim(),
    created_at: new Date().toLocaleString()
  })
  post.comments_count++
  commentText.value = ''
  uni.showToast({ title: '评论成功', icon: 'success' })
}
</script>

<style lang="scss" scoped>
.page-detail { min-height: 100vh; background: var(--background); }

.detail-nav {
  height: 44px; background: rgba(255,255,255,0.95); backdrop-filter: blur(10px);
  display: flex; align-items: center; padding: 0 16px;
  border-bottom: 1px solid var(--divider); position: sticky; top: 0; z-index: 100;
}
.back-btn { font-size: 18px; cursor: pointer; }
.nav-title { flex: 1; text-align: center; font-size: 17px; font-weight: 700; color: var(--secondary); }
.share-btn { font-size: 18px; cursor: pointer; }

.content { height: calc(100vh - 44px - 56px); }

.user-section { background: var(--surface); padding: 14px 16px; }
.user-row { display: flex; align-items: center; gap: 10px; }
.user-avatar { width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg,#FFE0CC,#FFD5B5); display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }
.user-info { flex: 1; }
.user-name { font-size: 14px; font-weight: 600; color: var(--secondary); display: block; margin-bottom: 2px; }
.user-meta { font-size: 11px; color: var(--muted); }

.follow-btn {
  background: var(--primary); color: #fff; font-size: 12px; font-weight: 600;
  padding: 5px 14px; border-radius: 16px; cursor: pointer;
}
.following-tag { font-size: 12px; color: var(--muted); }

.post-content {
  font-size: 15px; color: var(--secondary); line-height: 1.8;
  display: block; padding: 12px 16px; background: var(--surface);
  border-bottom: 1px solid var(--divider);
}

.post-images { position: relative; background: var(--surface); padding: 8px 16px 12px; }
.img-swiper { height: 320px; border-radius: var(--radius-md); overflow: hidden; }
.img-single { height: 320px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; }
.img-slide { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
.slide-emoji { font-size: 100px; }
.img-counter {
  position: absolute; bottom: 20px; right: 24px;
  background: rgba(0,0,0,0.4); color: #fff;
  font-size: 11px; padding: 3px 8px; border-radius: 10px;
}

.tags-row { display: flex; flex-wrap: wrap; gap: 8px; padding: 10px 16px; background: var(--surface); border-bottom: 1px solid var(--divider); }
.tag { font-size: 12px; color: var(--primary); font-weight: 500; }

.action-bar {
  display: flex; align-items: center; gap: 24px;
  padding: 12px 16px; background: var(--surface); border-bottom: 1px solid var(--divider);
}
.action-item { display: flex; align-items: center; gap: 5px; cursor: pointer; }
.action-icon { font-size: 20px; }
.action-count { font-size: 13px; color: var(--muted); }
.action-text { font-size: 13px; color: var(--muted); }
.action-spacer { flex: 1; }

.divider { height: 8px; background: var(--background); }

.related-section { padding: 14px 16px; background: var(--surface); }
.section-title { font-size: 13px; color: var(--muted); text-align: center; display: block; margin-bottom: 12px; }
.related-scroll { display: flex; gap: 12px; overflow-x: auto; &::-webkit-scrollbar { display: none; } }
.related-item { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 60px; cursor: pointer; }
.related-img { width: 52px; height: 52px; border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; font-size: 24px; }
.related-name { font-size: 10px; color: var(--secondary); font-weight: 500; max-width: 60px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.related-likes { font-size: 10px; color: var(--muted); }

.comments-section { padding: 14px 16px; background: var(--surface); }
.comment-item { display: flex; gap: 10px; padding: 10px 0; border-bottom: 1px solid var(--divider); &:last-child { border-bottom: none; } }
.c-avatar { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg,#FFE0CC,#FFD5B5); display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; }
.c-body { flex: 1; }
.c-header { display: flex; justify-content: space-between; margin-bottom: 4px; }
.c-name { font-size: 13px; font-weight: 600; color: var(--secondary); }
.c-time { font-size: 11px; color: var(--muted); }
.c-content { font-size: 13px; color: #636E72; line-height: 1.6; }
.no-comments { text-align: center; padding: 24px; font-size: 13px; color: var(--muted); }

.bottom-pad { height: 70px; }

.comment-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: #fff; border-top: 1px solid var(--divider);
  padding: 8px 14px; padding-bottom: env(safe-area-inset-bottom);
  display: flex; align-items: center; gap: 8px; z-index: 100;
}
.comment-input-wrap {
  flex: 1; display: flex; align-items: center; gap: 6px;
  background: #F5F5F5; border-radius: 20px; padding: 8px 14px;
}
.comment-input { flex: 1; font-size: 14px; color: var(--secondary); background: transparent; border: none; outline: none; &::placeholder { color: var(--muted); } }
.emoji-btn { font-size: 18px; cursor: pointer; }
.submit-comment-btn {
  background: var(--primary); color: #fff; font-size: 13px; font-weight: 700;
  padding: 8px 16px; border-radius: 16px; cursor: pointer;
}
</style>
