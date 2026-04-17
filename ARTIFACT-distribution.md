# 家政小程序 · 二级分销功能

## 后端接口（5个）
| 接口 | 路径 | 说明 |
|------|------|------|
| 分销主页 | GET /api/distribution/info | 余额/等级/团队/佣金比例 |
| 佣金记录 | GET /api/distribution/records | 分页筛选一级/二级佣金 |
| 团队成员 | GET /api/distribution/team | 我的下线列表 |
| 佣金提现 | POST /api/distribution/withdraw | 最低10元，1-3日到账 |
| 申请升级 | POST /api/distribution/apply-upgrade | 申请成为推广员 |

## 前端页面（4个）
| 页面 | 文件 | 功能 |
|------|------|------|
| 推广中心 | `pages/mine/distribution/index.vue` | 主页：余额/团队/等级/佣金比例/邀请入口 |
| 佣金明细 | `pages/mine/distribution/records.vue` | 全部/一级/二级佣金记录，含汇总 |
| 佣金提现 | `pages/mine/distribution/withdraw.vue` | 支付宝/银行卡，实时到账提示 |
| 邀请海报 | `pages/mine/distribution/poster.vue` | 海报预览/保存/分享/话术复制 |

## 核心逻辑

**二级佣金设计**：
- 用户A分享 → 用户B注册 → B下单 → A获得一级佣金（一级佣金率）
- 用户B分享 → 用户C注册 → C下单 → A获得二级佣金（二级佣金率）

**推广员等级**：
| 等级 | 条件 | 一级佣金 | 二级佣金 |
|------|------|---------|---------|
| 普通用户 | 0人 | 5% | 2% |
| 白银推广员 | 满3人 | 8% | 3% |
| 黄金推广员 | 满10人 | 10% | 5% |
| 钻石推广员 | 满30人 | 15% | 8% |

**提现规则**：最低10元，支持支付宝/银行卡，1-3个工作日到账，0.2%手续费

**pages.json**：已注册全部 4 个分销子页面
**个人中心**：已添加「推广中心」入口（置顶，带"推荐"标签）
