<script setup>
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'

onLaunch(() => {
  console.log('App Launch')
  // 检查登录状态
  const token = uni.getStorageSync('token')
  if (token) {
    // token 存在，可自动续期或验证
  }
})

onShow(() => {
  console.log('App Show')
})

onHide(() => {
  console.log('App Hide')
})
</script>

<style lang="scss">
/* 全局样式变量 */
page {
  --primary: #FF8C42;
  --primary-light: #FFB380;
  --primary-dark: #E6732A;
  --secondary: #2D3436;
  --accent: #00B894;
  --background: #FFF9F5;
  --surface: #FFFFFF;
  --muted: #B2BEC3;
  --divider: #F0EBE7;
  --danger: #E17055;
  --blue: #0984E3;
  --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.06);
  --shadow-md: 0 4px 20px rgba(0, 0, 0, 0.10);
  --shadow-lg: 0 8px 40px rgba(0, 0, 0, 0.14);
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;

  background-color: var(--background);
  font-family: 'PingFang SC', 'Noto Sans SC', -apple-system, sans-serif;
  font-size: 14px;
  color: var(--secondary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* 清除默认样式 */
view, text, scroll-view, swiper {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* 通用工具类 */
.flex { display: flex; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }
.justify-center { justify-content: center; }
.gap-8 { gap: 8px; }
.gap-12 { gap: 12px; }
.gap-16 { gap: 16px; }
.mt-8 { margin-top: 8px; }
.mt-12 { margin-top: 12px; }
.mt-16 { margin-top: 16px; }
.mb-8 { margin-bottom: 8px; }
.mb-12 { margin-bottom: 12px; }
.mb-16 { margin-bottom: 16px; }

/* 文字 */
.text-primary { color: var(--primary); }
.text-accent { color: var(--accent); }
.text-muted { color: var(--muted); }
.text-danger { color: var(--danger); }
.text-secondary { color: var(--secondary); }
.text-center { text-align: center; }
.font-bold { font-weight: 700; }
.font-medium { font-weight: 500; }

/* 按钮 */
.btn-primary {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: #fff;
  border: none;
  border-radius: var(--radius-xl);
  font-weight: 700;
  font-size: 15px;
  padding: 14px 0;
  text-align: center;
  line-height: 1;
  transition: transform 0.15s, opacity 0.15s;
  &::after { border: none; }
  &:active { transform: scale(0.97); opacity: 0.9; }
}

.btn-outline {
  background: transparent;
  color: var(--muted);
  border: 1px solid var(--divider);
  border-radius: 20px;
  font-weight: 600;
  font-size: 13px;
  padding: 6px 16px;
  &::after { border: none; }
}

/* 卡片 */
.card {
  background: var(--surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

/* 安全区 */
.safe-area-bottom {
  padding-bottom: calc(env(safe-area-inset-bottom) + 70px);
}
</style>
