# 家政小程序 · uni-app 脚手架搭建

## 任务目标
搭建完整的 uni-app + Vue 3 家政小程序项目脚手架，包含页面、API 封装、状态管理、组件库。

## 完成内容

### 项目结构（18 个文件）
```
uniapp/
├── README.md                  # 项目说明 + 快速开始指南
├── package.json               # 依赖配置（uni-app 3.x + Vue 3 + Pinia + Vite）
├── pages.json                 # 路由配置
├── vite.config.js             # Vite 构建配置
└── src/
    ├── App.vue                # 全局样式（CSS 变量）+ 生命周期
    ├── main.js                # 入口，Pinia 初始化
    ├── manifest.json          # App 配置（微信权限、Android 权限）
    ├── api/
    │   ├── request.js         # 核心请求封装（Token 自动注入、401 拦截、微信支付）
    │   ├── service.js         # 服务 API（分类/列表/详情/搜索/收藏）
    │   ├── order.js           # 订单 API（创建/列表/跟踪/取消/评价）
    │   └── user.js            # 用户 API（登录/地址/信息）
    ├── store/
    │   ├── user.js            # 用户状态（微信登录、Token、用户信息）
    │   └── booking.js         # 预约状态（规格/日期/优惠券/总价计算）
    ├── components/
    │   └── tab-bar.vue        # 底部 TabBar（4 Tab + 订单红点）
    └── pages/
        ├── home/index.vue      # 首页（Banner/分类网格/热门服务/金牌师傅）
        ├── service/index.vue   # 服务详情（封面/师傅/流程/评价/底部预约）
        ├── booking/index.vue   # 预约下单（规格/日历/时段/地址/优惠券/价格明细）
        ├── orders/index.vue    # 订单列表（Tab 筛选/订单卡片/空状态）
        └── order-tracking/     # 订单跟踪（状态头/地图模拟/时间轴/师傅卡片）
```

### 核心亮点
- **Pinia 状态管理**：预约流程状态（规格/日期/优惠券）跨页面共享，实时联动价格计算
- **API 分层**：request 封装 Token/拦截器 + 各模块独立 API 文件
- **微信支付**：完整的 JSAPI 支付流程封装
- **组件化**：TabBar 抽离为公共组件，页面组件化开发
- **设计规范**：全局 CSS 变量（主色/圆角/阴影），风格统一
- **Mock 数据**：所有页面含演示数据，无需后端可直接预览

### 运行方式
```bash
cd ~/qclaw/workspace/projects/家政小程序/uniapp
npm install
npm run dev:h5      # 浏览器预览
npm run dev:mp-weixin  # 微信小程序
```

## 下一步
- 安装依赖后可直接运行 H5 预览
- 需配置 `src/manifest.json` 中的微信 AppID
- 需开发后端 API 配合使用
