# 家政宝 · uni-app 项目

> 家政宝 - 品质生活管家，基于 uni-app + Vue 3 的微信小程序

---

## 📁 项目结构

```
uniapp/
├── src/
│   ├── App.vue              # 全局样式、变量、生命周期
│   ├── main.js              # 入口文件，Pinia 初始化
│   ├── manifest.json         # uni-app 应用配置（AppID、权限等）
│   │
│   ├── pages/               # 页面
│   │   ├── home/            # 首页
│   │   ├── service/          # 服务详情
│   │   ├── booking/          # 预约下单 ⭐
│   │   ├── orders/           # 订单列表 ⭐
│   │   ├── order-tracking/   # 订单跟踪 ⭐
│   │   └── mine/             # 个人中心
│   │
│   ├── components/           # 公共组件
│   │   └── tab-bar.vue       # 底部 TabBar
│   │
│   ├── api/                 # API 封装
│   │   ├── request.js        # 请求核心（拦截器/Token/微信支付）
│   │   ├── service.js        # 服务相关接口
│   │   ├── order.js          # 订单相关接口
│   │   └── user.js           # 用户相关接口
│   │
│   ├── store/               # Pinia 状态管理
│   │   ├── user.js           # 用户状态（登录/信息）
│   │   └── booking.js        # 预约状态（规格/日期/优惠券）
│   │
│   └── static/              # 静态资源
│
├── pages.json               # 路由配置
├── package.json             # 依赖
└── vite.config.js           # Vite 构建配置
```

---

## 🚀 快速开始

### 1. 安装依赖

```bash
cd uniapp
npm install
```

### 2. 运行开发模式

```bash
# H5（浏览器预览）
npm run dev:h5

# 微信小程序（需要微信开发者工具）
npm run dev:mp-weixin
```

### 3. 微信小程序开发

```bash
npm run dev:mp-weixin
# 1. 打开微信开发者工具
# 2. 导入项目，选择 uniapp/dist/dev/mp-weixin 目录
# 3. 在 manifest.json 中填入你的 AppID
```

### 4. 发布

```bash
# 微信小程序
npm run build:mp-weixin

# H5
npm run build:h5
```

---

## ⚙️ 配置说明

### 微信小程序 AppID

编辑 `src/manifest.json`，将 `mp-weixin.appid` 替换为你的小程序 AppID：

```json
"mp-weixin": {
  "appid": "YOUR_WECHAT_APPID"
}
```

### 后端 API 地址

编辑 `src/api/request.js`，将 `BASE_URL` 替换为你的后端地址：

```js
const BASE_URL = 'https://api.yourdomain.com'
```

---

## 📱 已实现页面

| 页面 | 路径 | 状态 |
|------|------|------|
| 首页 | `/pages/home/index` | ✅ 完成 |
| 服务详情 | `/pages/service/index` | ✅ 完成 |
| 预约下单 | `/pages/booking/index` | ✅ 完成 |
| 订单列表 | `/pages/orders/index` | ✅ 完成 |
| 订单跟踪 | `/pages/order-tracking/index` | ✅ 完成 |
| 个人中心 | `/pages/mine/index` | 🔜 待开发 |

---

## 🔌 API 接口清单

### 用户模块
- `POST /api/user/wx-login` — 微信登录
- `GET /api/user/info` — 获取用户信息
- `GET /api/address/list` — 地址列表
- `POST /api/address/add` — 添加地址

### 服务模块
- `GET /api/category/list` — 服务分类
- `GET /api/service/list` — 服务列表
- `GET /api/service/detail/:id` — 服务详情
- `GET /api/service/hot` — 热门服务

### 订单模块
- `POST /api/order/create` — 创建订单
- `GET /api/order/list` — 订单列表
- `GET /api/order/tracking/:id` — 订单跟踪
- `POST /api/order/cancel` — 取消订单
- `POST /api/order/rate` — 评价订单

### 优惠券模块
- `GET /api/coupon/available` — 可用优惠券
- `GET /api/coupon/my` — 我的优惠券

---

## 🎨 设计规范

| 属性 | 值 |
|------|-----|
| 主色调 | `#FF8C42`（暖橙） |
| 辅助色 | `#00B894`（青绿，成功） |
| 背景色 | `#FFF9F5`（米白） |
| 文字主色 | `#2D3436` |
| 圆角 | 8px / 12px / 16px |
| 阴影 | `0 2px 8px rgba(0,0,0,0.06)` |
| 字体 | PingFang SC / Noto Sans SC |

---

## 📦 依赖说明

| 依赖 | 版本 | 用途 |
|------|------|------|
| uni-app | 3.x | 跨端框架 |
| vue | ^3.4 | 视图框架 |
| pinia | ^2.1 | 状态管理 |
| vite | ^5.1 | 构建工具 |
| sass | ^1.70 | 样式预处理 |

---

## 🔧 待开发功能

- [ ] 个人中心页面
- [ ] 搜索结果页
- [ ] 地址管理页（增删改查）
- [ ] 优惠券弹层组件
- [ ] 评价页（带图评价）
- [ ] 消息通知页
- [ ] 师傅端接单 App
- [ ] 地图定位与路线规划
- [ ] 微信支付完整接入
- [ ] 登录注册页面
- [ ] 后端 API 服务
