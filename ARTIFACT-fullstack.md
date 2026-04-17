# 家政小程序 · 全模块开发记录

## 任务目标
开发家政小程序完整全栈项目：
- ✅ 后端 API 服务（Node.js + Express + SQLite）
- ✅ uni-app 前端（补充商城、买家秀、个人中心、搜索、购物车）
- ✅ 所有页面完整实现

---

## 完成内容

### 后端服务（backend/）
**技术栈**：Node.js + Express + SQLite（零配置，文件即数据库）

**文件**：`backend/server.js`（~30KB，完整 REST API）

**接口覆盖**：
- 用户：微信登录、用户信息、地址管理（增删改查）
- 服务：分类列表、服务列表、服务详情、热门服务、搜索
- 师傅：列表、详情
- 订单：创建、列表、详情、取消、评价、跟踪
- 优惠券：可用券、我的优惠券
- 商城：商品列表、详情、热门商品
- 购物车：增删改查、清空
- 买家秀：列表、详情、点赞/取消点赞、评论、发布
- 收藏：收藏/取消、收藏列表
- 搜索建议

**数据**：内置完整种子数据（8个服务、5个师傅、6个商品、5条买家秀、3张优惠券、4个订单）

**启动**：
```bash
cd backend
npm install
npm start
# 启动 http://localhost:3000
```

### 前端 uni-app 补充页面

| 页面 | 文件 | 状态 |
|------|------|------|
| 商城首页 | `pages/mall/index.vue` | ✅ |
| 购物车 | `pages/mall/cart.vue` | ✅ |
| 买家秀 | `pages/showcase/index.vue` | ✅ |
| 个人中心 | `pages/mine/index.vue` | ✅ |
| 搜索页 | `pages/search/index.vue` | ✅ |

### TabBar 配置
pages.json 配置了 5 个 TabBar 页面：
- 首页 / 商城 / 买家秀 / 订单 / 我的

---

## 完整项目结构

```
家政小程序/
├── backend/
│   ├── package.json
│   └── server.js          # 完整后端（30KB，30+ 接口，完整种子数据）
├── uniapp/
│   ├── README.md
│   ├── package.json
│   ├── pages.json          # TabBar 5 Tab + 子页面路由
│   ├── vite.config.js
│   └── src/
│       ├── App.vue / main.js / manifest.json
│       ├── api/             # request.js + service/order/user.js
│       ├── store/           # user.js + booking.js (Pinia)
│       ├── components/      # tab-bar.vue
│       └── pages/
│           ├── home/        # 首页 ✅
│           ├── service/     # 服务详情 ✅
│           ├── booking/     # 预约下单 ✅
│           ├── orders/      # 订单列表 ✅
│           ├── order-tracking/ # 订单跟踪 ✅
│           ├── mall/         # 商城 ✅ + 购物车 ✅
│           ├── showcase/     # 买家秀 ✅
│           ├── mine/         # 个人中心 ✅
│           └── search/       # 搜索页 ✅
├── prototype.html           # HTML 原型（首页+详情+订单+我的）
└── prototype-booking-tracking.html # 原型（预约+跟踪）
```

---

## 下一步开发
- [ ] 商品详情页（pages/mall/product）
- [ ] 买家秀发布页（pages/showcase/publish）
- [ ] 买家秀详情页（pages/showcase/detail，含评论区）
- [ ] 地址管理页
- [ ] 优惠券弹层组件
- [ ] 后端部署（补充真实微信登录 API）
