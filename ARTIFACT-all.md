# 家政小程序 · 全模块完成记录

## 本次完成：消息通知 + 评价 + 会员中心 + 配套页面

### 新增前端页面（8个）

| 页面 | 文件 | 功能 |
|------|------|------|
| 消息通知 | `pages/mine/message.vue` | 4类消息Tab/未读标记/跳转关联页 |
| 服务评价 | `pages/mine/rate.vue` | 星级+维度评分/标签/图/匿名 |
| 会员中心 | `pages/mine/vip.vue` | VIP卡/等级进度/权益/积分/任务 |
| 关于我们 | `pages/mine/about.vue` | 品牌介绍/联系方式/协议 |
| 发票管理 | `pages/mine/invoice.vue` | 发票列表/申请表单 |
| 我的收藏 | `pages/mine/favorites.vue` | 收藏列表/多选删除 |

### 新增后端 API（4个）

| 接口 | 路径 |
|------|------|
| 用户数据总览 | GET /api/stats/overview |
| 订单消费趋势 | GET /api/stats/order-trend |
| 会员等级列表 | GET /api/stats/member-levels |
| 首页数据看板 | GET /api/stats/dashboard |
| 健康检查 | GET /api/health |

---

## 完整项目清单

### 后端 (backend/)
- `package.json` — express + better-sqlite3 + cors + uuid + dayjs
- `server.js` — 全部后端逻辑（SQLite 内置 + 种子数据）

### 前端 uni-app (uniapp/src/)
**App.vue** — 全局 CSS 变量 + TabBar 配置
**api/** — request.js（含本地后端连接）/ service / order / user
**store/** — Pinia 状态（user + booking）
**components/** — tab-bar.vue

**pages/（共 19 个完整页面）**

家政服务：
- home/index ✅ 首页
- service/index ✅ 服务详情
- booking/index ✅ 预约下单
- orders/index ✅ 订单列表
- order-tracking/index ✅ 订单跟踪

商城：
- mall/index ✅ 商城首页
- mall/product ✅ 商品详情
- mall/cart ✅ 购物车

买家秀：
- showcase/index ✅ 列表
- showcase/detail ✅ 详情+评论
- showcase/publish ✅ 发布

个人中心：
- mine/index ✅ 主页面（完整入口）
- mine/address ✅ 地址管理
- mine/address-edit ✅ 地址编辑
- mine/message ✅ 消息通知
- mine/rate ✅ 服务评价
- mine/vip ✅ 会员中心
- mine/about ✅ 关于我们
- mine/invoice ✅ 发票管理
- mine/favorites ✅ 我的收藏

其他：
- search/index ✅ 搜索页

---

## 启动方式

```bash
# 终端1 — 后端 API
cd ~/qclaw/workspace/projects/家政小程序/backend
npm install && npm start

# 终端2 — 前端
cd ~/qclaw/workspace/projects/家政小程序/uniapp
npm install && npm run dev:h5
```
