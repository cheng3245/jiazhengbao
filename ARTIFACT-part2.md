# 家政小程序 · 补全开发记录

## 本次新增页面

| 页面 | 文件 | 亮点 |
|------|------|------|
| 商品详情 | `pages/mall/product.vue` | 轮播图/规格/评价/加入购物车弹层 |
| 买家秀发布 | `pages/showcase/publish.vue` | 服务选择/图文编辑/话题标签 |
| 买家秀详情 | `pages/showcase/detail.vue` | 图片轮播/点赞/评论互动/关注 |
| 地址管理 | `pages/mine/address.vue` | 列表/默认设置/增删改 |
| 地址编辑 | `pages/mine/address-edit.vue` | 地区选择器/表单验证/删除 |

## pages.json 更新
- 5 个 TabBar 主页面
- 10 个子页面（subPackages）

## API 接入更新
- `request.js` 改为连接本地后端 `http://localhost:3000`
- 自动传递 `X-User-Id` header（演示模式免登录）
- 网络错误友好提示

## 启动方式（完整）
```bash
# 终端1：启动后端
cd ~/qclaw/workspace/projects/家政小程序/backend
npm install && npm start
# → http://localhost:3000

# 终端2：启动前端
cd ~/qclaw/workspace/projects/家政小程序/uniapp
npm install
npm run dev:h5
# → 浏览器访问
```
