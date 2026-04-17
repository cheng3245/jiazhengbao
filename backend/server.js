/**
 * 家政宝后端 API 服务
 * Node.js + Express + SQLite
 * 运行: npm install && npm start
 */

const express = require('express')
const cors = require('cors')
const Database = require('better-sqlite3')
const { v4: uuidv4 } = require('uuid')
const dayjs = require('dayjs')
const path = require('path')
const fs = require('fs')

const app = express()
const PORT = 3000

// 中间件
app.use(cors())
app.use(express.json())

// ====== 数据库初始化 ======
const dbPath = path.join(__dirname, 'data/jiazhengbao.db')
const dataDir = path.join(__dirname, 'data')
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true })

const db = new Database(dbPath)

// 建表
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    openid TEXT UNIQUE,
    nickname TEXT DEFAULT '家政宝用户',
    avatar TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    vip_level INTEGER DEFAULT 0,
    points INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS addresses (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    province TEXT DEFAULT '',
    city TEXT DEFAULT '',
    district TEXT DEFAULT '',
    detail TEXT NOT NULL,
    is_default INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    emoji TEXT DEFAULT '',
    bg TEXT DEFAULT '',
    sort INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS services (
    id TEXT PRIMARY KEY,
    category_id TEXT,
    name TEXT NOT NULL,
    desc TEXT DEFAULT '',
    price REAL NOT NULL,
    origin_price REAL,
    emoji TEXT DEFAULT '',
    bg TEXT DEFAULT '',
    tags TEXT DEFAULT '[]',
    sold INTEGER DEFAULT 0,
    rating REAL DEFAULT 5.0,
    review_count INTEGER DEFAULT 0,
    process TEXT DEFAULT '[]'
  );

  CREATE TABLE IF NOT EXISTS workers (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    emoji TEXT DEFAULT '🧑‍🔧',
    avatar TEXT DEFAULT '',
    title TEXT DEFAULT '金牌师傅',
    years INTEGER DEFAULT 1,
    order_count INTEGER DEFAULT 0,
    rating REAL DEFAULT 5.0,
    tags TEXT DEFAULT '[]',
    phone TEXT DEFAULT '',
    car_plate TEXT DEFAULT ''
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    service_id TEXT,
    service_name TEXT NOT NULL,
    spec TEXT DEFAULT '',
    area_extra REAL DEFAULT 0,
    worker_id TEXT,
    worker_name TEXT DEFAULT '',
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    address_id TEXT,
    address_name TEXT DEFAULT '',
    address_detail TEXT DEFAULT '',
    address_phone TEXT DEFAULT '',
    remark TEXT DEFAULT '',
    coupon_id TEXT,
    coupon_amount REAL DEFAULT 0,
    price REAL NOT NULL,
    pay_price REAL NOT NULL,
    status TEXT DEFAULT 'pending',
    pay_time TEXT,
    confirm_time TEXT,
    rate_time TEXT,
    rating REAL,
    rate_content TEXT DEFAULT '',
    rate_images TEXT DEFAULT '[]',
    tracking TEXT DEFAULT '{}',
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS coupons (
    id TEXT PRIMARY KEY,
    user_id TEXT,
    type TEXT DEFAULT 'platform',
    name TEXT NOT NULL,
    amount REAL NOT NULL,
    min_amount REAL DEFAULT 0,
    status TEXT DEFAULT 'unused',
    expire_time TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    desc TEXT DEFAULT '',
    price REAL NOT NULL,
    origin_price REAL,
    images TEXT DEFAULT '[]',
    category TEXT DEFAULT '',
    stock INTEGER DEFAULT 999,
    sold INTEGER DEFAULT 0,
    tags TEXT DEFAULT '[]',
    detail TEXT DEFAULT '',
    rating REAL DEFAULT 5.0,
    review_count INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS cart (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    product_id TEXT NOT NULL,
    quantity INTEGER DEFAULT 1,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS showcases (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    user_name TEXT DEFAULT '',
    user_avatar TEXT DEFAULT '',
    service_id TEXT,
    service_name TEXT DEFAULT '',
    content TEXT NOT NULL,
    images TEXT DEFAULT '[]',
    likes INTEGER DEFAULT 0,
    liked_users TEXT DEFAULT '[]',
    comments_count INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS comments (
    id TEXT PRIMARY KEY,
    showcase_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    user_name TEXT DEFAULT '',
    user_avatar TEXT DEFAULT '',
    content TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS favorites (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    service_id TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );
`)

// ====== 种子数据 ======
function seedData() {
  const userCount = db.prepare('SELECT COUNT(*) as c FROM users').get()
  if (userCount.c > 0) return

  // 用户
  const userId = uuidv4()
  db.prepare('INSERT INTO users (id, openid, nickname, avatar, vip_level, points) VALUES (?,?,?,?,?,?)')
    .run(userId, 'mock_openid_001', '吴成成', '', 1, 1280)

  // 地址
  const addrId = uuidv4()
  db.prepare('INSERT INTO addresses (id, user_id, name, phone, province, city, district, detail, is_default) VALUES (?,?,?,?,?,?,?,?,?)')
    .run(addrId, userId, '吴成成', '138****8888', '浙江省', '杭州市', '滨江区', '龙湖天街3号楼1502室', 1)

  // 分类
  const categories = [
    { id: 'cat1', name: '日常保洁', emoji: '🧹', bg: '#FFF3E0', sort: 1 },
    { id: 'cat2', name: '月嫂育儿', emoji: '👶', bg: '#E8F5E9', sort: 2 },
    { id: 'cat3', name: '老人陪护', emoji: '👵', bg: '#E3F2FD', sort: 3 },
    { id: 'cat4', name: '洗衣收纳', emoji: '🧺', bg: '#F3E5F5', sort: 4 },
    { id: 'cat5', name: '家电清洗', emoji: '🔧', bg: '#E0F7FA', sort: 5 },
    { id: 'cat6', name: '软装养护', emoji: '🏠', bg: '#FFF8E1', sort: 6 },
    { id: 'cat7', name: '深度保洁', emoji: '✨', bg: '#FFF9C4', sort: 7 },
    { id: 'cat8', name: '开荒保洁', emoji: '🏗️', bg: '#FCE4EC', sort: 8 }
  ]
  const insertCat = db.prepare('INSERT INTO categories (id, name, emoji, bg, sort) VALUES (?,?,?,?,?)')
  categories.forEach(c => insertCat.run(c.id, c.name, c.emoji, c.bg, c.sort))

  // 服务
  const services = [
    { id: 's1', cat: 'cat1', name: '全屋深度保洁 · 4小时精洗', desc: '全屋深度精洗，覆盖客厅、卧室、厨房、卫生间四大区域。专业工具组合使用，去除陈年污渍，还原家的洁净本色。', price: 189, origin: 236, emoji: '🧹', bg: 'linear-gradient(135deg,#FFE0CC,#FFD5B5)', sold: 23400, tags: JSON.stringify(['上门服务','工具齐全','90天质保']), process: JSON.stringify([{title:'预约确认',desc:'客服确认地址与时间'},{title:'上门服务',desc:'师傅准时上门'},{title:'深度清洁',desc:'分区作业，重点清洁'},{title:'验收交付',desc:'用户验收满意后签字'}]) },
    { id: 's2', cat: 'cat1', name: '日常保洁 · 2小时标准', desc: '快速日常清洁，维护家居整洁，适合定期保洁。', price: 99, origin: 129, emoji: '🧹', bg: 'linear-gradient(135deg,#FFF8E1,#FFE0CC)', sold: 51200, tags: JSON.stringify(['快速上门','日常维护']), process: JSON.stringify([{title:'预约确认',desc:'快速响应'},{title:'上门服务',desc:'2小时高效清洁'},{title:'验收交付',desc:'满意后签字'}]) },
    { id: 's3', cat: 'cat2', name: '专业育婴师 · 持证上岗', desc: '专业育婴师，持有国家认证证书，科学喂养、睡眠培养、早教互动。', price: 150, origin: 0, emoji: '👶', bg: 'linear-gradient(135deg,#E8F5E9,#C8E6C9)', sold: 8200, tags: JSON.stringify(['持证上岗','科学育儿','五星好评']), process: JSON.stringify([{title:'需求沟通',desc:'了解宝宝情况'},{title:'服务开始',desc:'专业照护'},{title:'服务完成',desc:'交接反馈'}]) },
    { id: 's4', cat: 'cat5', name: '油烟机拆洗 · 附赠消杀', desc: '深度拆洗油烟机，去除陈年油垢，附赠全屋消杀服务。', price: 99, origin: 149, emoji: '🔥', bg: 'linear-gradient(135deg,#E0F7FA,#B2EBF2)', sold: 51000, tags: JSON.stringify(['深度拆洗','附赠消杀']), process: JSON.stringify([{title:'预约确认',desc:'客服确认'},{title:'上门拆洗',desc:'深度清洁油垢'},{title:'消杀处理',desc:'全屋消毒'},{title:'验收完成',desc:'满意签字'}]) },
    { id: 's5', cat: 'cat3', name: '全天老人陪护 · 医院陪诊', desc: '专业陪护人员，全天照料老人，陪诊就医，贴心守护。', price: 220, origin: 0, emoji: '👵', bg: 'linear-gradient(135deg,#E3F2FD,#BBDEFB)', sold: 3100, tags: JSON.stringify(['全天陪护','医院陪诊','专业照料']), process: JSON.stringify([{title:'需求了解',desc:'健康状况评估'},{title:'陪护服务',desc:'全天专业照料'},{title:'服务结束',desc:'家属反馈'}] ) },
    { id: 's6', cat: 'cat5', name: '空调深度清洗 · 全拆洗', desc: '全拆洗空调，去除内部细菌和灰尘，清新健康。', price: 128, origin: 168, emoji: '❄️', bg: 'linear-gradient(135deg,#E3F2FD,#90CAF9)', sold: 18700, tags: JSON.stringify(['全拆洗','除细菌','送检测']), process: JSON.stringify([{title:'预约确认',desc:'客服确认'},{title:'上门拆洗',desc:'全拆深度清洁'},{title:'安装复位',desc:'检测运行'},{title:'验收完成',desc:'签字确认'}]) },
    { id: 's7', cat: 'cat6', name: '皮质沙发养护 · 上门护理', desc: '专业皮质沙发深度养护，还原皮质光泽，延长使用寿命。', price: 188, origin: 238, emoji: '🛋️', bg: 'linear-gradient(135deg,#F3E5F5,#CE93D8)', sold: 4200, tags: JSON.stringify(['专业护理','延长寿命']), process: JSON.stringify([{title:'预约确认',desc:'客服确认'},{title:'上门养护',desc:'深度清洁护理'},{title:'验收完成',desc:'签字确认'}]) },
    { id: 's8', cat: 'cat7', name: '新居开荒保洁 · 全屋精洗', desc: '新房装修后深度清洁，去除建筑垃圾、粉尘、胶渍。', price: 298, origin: 368, emoji: '🏗️', bg: 'linear-gradient(135deg,#FCE4EC,#F48FB1)', sold: 9800, tags: JSON.stringify(['新居专用','深度除醛']), process: JSON.stringify([{title:'预约确认',desc:'客服确认'},{title:'粗开荒',desc:'清理建筑垃圾'},{title:'精开荒',desc:'全屋深度清洁'},{title:'验收完成',desc:'签字确认'}]) }
  ]
  const insertSvc = db.prepare('INSERT INTO services (id, category_id, name, desc, price, origin_price, emoji, bg, sold, tags, process) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
  services.forEach(s => insertSvc.run(s.id, s.cat, s.name, s.desc, s.price, s.origin || null, s.emoji, s.bg, s.sold, s.tags, s.process))

  // 师傅
  const workers = [
    { id: 'w1', name: '李建国', emoji: '🧑‍🔧', title: '金牌师傅', years: 8, count: 2340, rating: 4.9, tags: JSON.stringify(['持证上岗','五星好评']) },
    { id: 'w2', name: '王秀英', emoji: '👩‍🔧', title: '资深育儿嫂', years: 6, count: 1890, rating: 4.9, tags: JSON.stringify(['持证上岗','好评如潮']) },
    { id: 'w3', name: '张伟', emoji: '🧑‍🔧', title: '保洁专家', years: 5, count: 3200, rating: 4.8, tags: JSON.stringify(['效率高','认真负责']) },
    { id: 'w4', name: '刘芳', emoji: '👩‍🔧', title: '陪护专员', years: 4, count: 1100, rating: 4.7, tags: JSON.stringify(['有耐心','细心周到']) },
    { id: 'w5', name: '陈强', emoji: '🧑‍🔧', title: '清洗技师', years: 7, count: 2800, rating: 4.9, tags: JSON.stringify(['技术精湛','好评率99%']) }
  ]
  const insertW = db.prepare('INSERT INTO workers (id, name, emoji, title, years, order_count, rating, tags) VALUES (?,?,?,?,?,?,?,?)')
  workers.forEach(w => insertW.run(w.id, w.name, w.emoji, w.title, w.years, w.count, w.rating, w.tags))

  // 优惠券
  const coupons = [
    { id: 'c1', name: '新人专享券', amount: 20, min: 100, expire: dayjs().add(14, 'day').format('YYYY-MM-DD') },
    { id: 'c2', name: '限时大额券', amount: 50, min: 300, expire: dayjs().add(7, 'day').format('YYYY-MM-DD') },
    { id: 'c3', name: '老客回馈券', amount: 10, min: 50, expire: dayjs().add(30, 'day').format('YYYY-MM-DD') }
  ]
  const insertCp = db.prepare('INSERT INTO coupons (id, user_id, name, amount, min_amount, expire_time) VALUES (?,?,?,?,?,?)')
  coupons.forEach(c => insertCp.run(c.id, userId, c.name, c.amount, c.min, c.expire))

  // 商品
  const products = [
    { id: 'p1', name: '家政专用清洁剂套装', desc: '厨房油污净 + 玻璃清洁剂 + 地面护理剂，三件套装', price: 68, origin: 98, imgs: '["https://picsum.photos/seed/clean1/400/400","https://picsum.photos/seed/clean2/400/400"]', cat: '清洁用品', stock: 520, sold: 3200, tags: JSON.stringify(['爆款','家居必备']) },
    { id: 'p2', name: '抗菌防螨床品套装', desc: '抗菌面料，防螨防过敏，提升睡眠质量', price: 268, origin: 398, imgs: '["https://picsum.photos/seed/bed1/400/400"]', cat: '床品', stock: 180, sold: 890, tags: JSON.stringify(['抗菌','防螨']) },
    { id: 'p3', name: '智能扫地机器人', desc: '激光导航APP控制，自动回充，扫拖一体', price: 1299, origin: 1899, imgs: '["https://picsum.photos/seed/robot1/400/400","https://picsum.photos/seed/robot2/400/400"]', cat: '智能家电', stock: 45, sold: 234, tags: JSON.stringify(['智能','爆款']) },
    { id: 'p4', name: '分类收纳盒套装', desc: '6件套，衣柜/抽屉专用，透明可视', price: 45, origin: 68, imgs: '["https://picsum.photos/seed/box1/400/400"]', cat: '收纳用品', stock: 890, sold: 4100, tags: JSON.stringify(['收纳','实用']) },
    { id: 'p5', name: '进口除螨仪', desc: '紫外线杀菌除螨，热风除湿，床上用品专用', price: 399, origin: 599, imgs: '["https://picsum.photos/seed/dust1/400/400"]', cat: '清洁家电', stock: 120, sold: 560, tags: JSON.stringify(['除螨','健康']) },
    { id: 'p6', name: '厨房定时器智能套装', desc: '做饭计时器套装，精准控时烹饪好帮手', price: 35, origin: 55, imgs: '["https://picsum.photos/seed/timer1/400/400"]', cat: '厨房用品', stock: 670, sold: 2200, tags: JSON.stringify(['厨房','实用']) }
  ]
  const insertP = db.prepare('INSERT INTO products (id, name, desc, price, origin_price, images, category, stock, sold, tags) VALUES (?,?,?,?,?,?,?,?,?,?)')
  products.forEach(p => insertP.run(p.id, p.name, p.desc, p.price, p.origin, p.imgs, p.cat, p.stock, p.sold, p.tags))

  // 买家秀
  const showcases = [
    { id: 'sh1', user_name: '张女士', user_avatar: '', service_name: '全屋深度保洁', content: '真的太满意了！李师傅干活特别仔细，厨房的陈年老垢都清理干净了，卫生间瓷砖亮得能反光！强烈推荐给杭州的朋友们～', imgs: '["https://picsum.photos/seed/show1a/400/400","https://picsum.photos/seed/show1b/400/400","https://picsum.photos/seed/show1c/400/400"]', likes: 328, comments: 42 },
    { id: 'sh2', user_name: '王先生', user_avatar: '', service_name: '油烟机拆洗', content: '清洗前vs清洗后差距也太大了！师傅很专业，还帮忙检查了油烟机的电路。收费透明没有额外加价，值得推荐！', imgs: '["https://picsum.photos/seed/show2a/400/400","https://picsum.photos/seed/show2b/400/400"]', likes: 256, comments: 28 },
    { id: 'sh3', user_name: '李女士', user_avatar: '', service_name: '专业育婴师', content: '王阿姨太棒了！宝宝从不肯睡觉到现在自主入睡，科学育儿真的很重要。阿姨非常有耐心，每天还会记录宝宝成长日志～', imgs: '["https://picsum.photos/seed/show3a/400/400","https://picsum.photos/seed/show3b/400/400"]', likes: 512, comments: 67 },
    { id: 'sh4', user_name: '陈先生', user_avatar: '', service_name: '空调深度清洗', content: '洗出来的水都是黑色的，太吓人了！原来空调内部这么脏，清洗完制冷效果都好了，强烈建议大家每年清洗一次！', imgs: '["https://picsum.photos/seed/show4a/400/400","https://picsum.photos/seed/show4b/400/400"]', likes: 189, comments: 35 },
    { id: 'sh5', user_name: '赵女士', user_avatar: '', service_name: '皮质沙发养护', content: '我家皮沙发用了5年了，本来打算换新的，师傅养护完之后跟新买的一样！省了一大笔钱，而且光泽特别自然。', imgs: '["https://picsum.photos/seed/show5a/400/400"]', likes: 423, comments: 51 }
  ]
  const insertSh = db.prepare('INSERT INTO showcases (id, user_id, user_name, user_avatar, service_name, content, images, likes, comments_count) VALUES (?,?,?,?,?,?,?,?,?)')
  showcases.forEach(s => insertSh.run(s.id, userId, s.user_name, s.user_avatar, s.service_name, s.content, s.imgs, s.likes, s.comments))

  // 订单
  const orders = [
    { id: 'o1', service_name: '全屋深度保洁 · 4小时', status: 'pending', price: 169, pay_price: 169, date: '04-20', time: '09:00', addr: '龙湖天街3号楼1502室' },
    { id: 'o2', service_name: '油烟机拆洗', status: 'active', price: 99, pay_price: 99, date: '04-17', time: '14:00', addr: '星光大道88号' },
    { id: 'o3', service_name: '专业育婴师', status: 'done', price: 300, pay_price: 300, date: '04-10', time: '全天', addr: '市民中心' },
    { id: 'o4', service_name: '老人陪护', status: 'done', price: 220, pay_price: 220, date: '04-05', time: '全天', addr: '和睦医院' }
  ]
  const insertO = db.prepare('INSERT INTO orders (id, user_id, service_name, status, price, pay_price, date, time, address_detail) VALUES (?,?,?,?,?,?,?,?,?)')
  orders.forEach(o => insertO.run(o.id, userId, o.service_name, o.status, o.price, o.pay_price, o.date, o.time, o.addr))

  console.log('✅ 种子数据初始化完成')
}

seedData()

// ====== 辅助函数 ======
function success(data) {
  return { code: 0, data, message: 'success' }
}
function fail(message, code = -1) {
  return { code, message }
}
function getUserId(req) {
  return req.headers['x-user-id'] || 'default_user'
}

// ====== 用户接口 ======
app.post('/api/user/wx-login', (req, res) => {
  const { code } = req.body
  // 模拟微信登录，真实环境需调用微信 API
  let user = db.prepare('SELECT * FROM users WHERE openid = ?').get('mock_openid_001')
  if (!user) {
    const id = uuidv4()
    db.prepare('INSERT INTO users (id, openid, nickname, vip_level, points) VALUES (?,?,?,?,?)')
      .run(id, 'mock_openid_001', '新用户', 0, 100)
    user = db.prepare('SELECT * FROM users WHERE id = ?').get(id)
  }
  res.json(success({ token: user.id, user }))
})

app.get('/api/user/info', (req, res) => {
  const userId = getUserId(req)
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(userId)
  if (!user) return res.json(fail('用户不存在'))
  res.json(success(user))
})

app.get('/api/address/list', (req, res) => {
  const userId = getUserId(req)
  const list = db.prepare('SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC').all(userId)
  res.json(success(list))
})

app.post('/api/address/add', (req, res) => {
  const userId = getUserId(req)
  const { name, phone, province, city, district, detail, is_default } = req.body
  const id = uuidv4()
  if (is_default) db.prepare('UPDATE addresses SET is_default = 0 WHERE user_id = ?').run(userId)
  db.prepare('INSERT INTO addresses (id, user_id, name, phone, province, city, district, detail, is_default) VALUES (?,?,?,?,?,?,?,?,?)')
    .run(id, userId, name, phone, province, city, district, detail, is_default ? 1 : 0)
  const addr = db.prepare('SELECT * FROM addresses WHERE id = ?').get(id)
  res.json(success(addr))
})

// ====== 服务接口 ======
app.get('/api/category/list', (req, res) => {
  const list = db.prepare('SELECT * FROM categories ORDER BY sort').all()
  res.json(success(list))
})

app.get('/api/service/list', (req, res) => {
  const { catId, page = 1, limit = 20 } = req.query
  let sql = 'SELECT * FROM services'
  const params = []
  if (catId) { sql += ' WHERE category_id = ?'; params.push(catId) }
  sql += ' ORDER BY sold DESC LIMIT ? OFFSET ?'
  params.push(Number(limit), (Number(page) - 1) * Number(limit))
  const list = db.prepare(sql).all(...params)
  const total = db.prepare('SELECT COUNT(*) as c FROM services' + (catId ? ' WHERE category_id = ?' : '')).get(...(catId ? [catId] : [])).c
  res.json(success({ list, total, page: Number(page), limit: Number(limit) }))
})

app.get('/api/service/hot', (req, res) => {
  const list = db.prepare('SELECT * FROM services ORDER BY sold DESC LIMIT 6').all()
  res.json(success(list))
})

app.get('/api/service/detail/:id', (req, res) => {
  const svc = db.prepare('SELECT * FROM services WHERE id = ?').get(req.params.id)
  if (!svc) return res.json(fail('服务不存在'))
  svc.tags = JSON.parse(svc.tags || '[]')
  svc.process = JSON.parse(svc.process || '[]')
  res.json(success(svc))
})

app.get('/api/service/search', (req, res) => {
  const { keyword, page = 1, limit = 20 } = req.query
  const list = db.prepare('SELECT * FROM services WHERE name LIKE ? ORDER BY sold DESC LIMIT ? OFFSET ?')
    .all(`%${keyword}%`, Number(limit), (Number(page) - 1) * Number(limit))
  res.json(success({ list, page: Number(page), limit: Number(limit) }))
})

// ====== 师傅接口 ======
app.get('/api/worker/list', (req, res) => {
  const list = db.prepare('SELECT * FROM workers ORDER BY rating DESC').all()
  list.forEach(w => w.tags = JSON.parse(w.tags || '[]'))
  res.json(success(list))
})

app.get('/api/worker/detail/:id', (req, res) => {
  const w = db.prepare('SELECT * FROM workers WHERE id = ?').get(req.params.id)
  if (!w) return res.json(fail('师傅不存在'))
  w.tags = JSON.parse(w.tags || '[]')
  res.json(success(w))
})

// ====== 订单接口 ======
app.get('/api/order/list', (req, res) => {
  const userId = getUserId(req)
  const { status } = req.query
  let sql = 'SELECT * FROM orders WHERE user_id = ?'
  const params = [userId]
  if (status && status !== 'all') { sql += ' AND status = ?'; params.push(status) }
  sql += ' ORDER BY created_at DESC'
  const list = db.prepare(sql).all(...params)
  list.forEach(o => { o.rate_images = JSON.parse(o.rate_images || '[]') })
  res.json(success(list))
})

app.post('/api/order/create', (req, res) => {
  const userId = getUserId(req)
  const { serviceId, spec, areaExtra, date, time, remark, workerId, couponId, addressId } = req.body
  const svc = db.prepare('SELECT * FROM services WHERE id = ?').get(serviceId)
  const addr = addressId ? db.prepare('SELECT * FROM addresses WHERE id = ?').get(addressId) : null
  const worker = workerId ? db.prepare('SELECT * FROM workers WHERE id = ?').get(workerId) : null

  const price = areaExtra || 0
  const payPrice = price - (req.body.couponAmount || 0)

  const id = 'o' + Date.now()
  db.prepare(`INSERT INTO orders (id, user_id, service_id, service_name, spec, area_extra, worker_id, worker_name, date, time, address_id, address_name, address_detail, address_phone, remark, coupon_id, coupon_amount, price, pay_price, status)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'pending')`)
    .run(id, userId, serviceId, svc?.name || '', spec, areaExtra || 0, workerId || '', worker?.name || '', date, time,
      addr?.id || '', addr?.name || '', addr?.detail || '', addr?.phone || '', remark || '',
      couponId || '', req.body.couponAmount || 0, price, payPrice)

  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(id)
  res.json(success(order))
})

app.get('/api/order/detail/:id', (req, res) => {
  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id)
  if (!order) return res.json(fail('订单不存在'))
  order.rate_images = JSON.parse(order.rate_images || '[]')
  res.json(success(order))
})

app.post('/api/order/cancel', (req, res) => {
  const { orderId } = req.body
  db.prepare("UPDATE orders SET status = 'cancelled' WHERE id = ?").run(orderId)
  res.json(success({ message: '取消成功' }))
})

app.post('/api/order/rate', (req, res) => {
  const { orderId, rating, content, images } = req.body
  db.prepare('UPDATE orders SET rating = ?, rate_content = ?, rate_images = ?, rate_time = ?, status = ? WHERE id = ?')
    .run(rating, content, JSON.stringify(images || []), dayjs().format('YYYY-MM-DD HH:mm'), 'done', orderId)
  res.json(success({ message: '评价成功' }))
})

app.get('/api/order/tracking/:id', (req, res) => {
  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id)
  if (!order) return res.json(fail('订单不存在'))
  const worker = order.worker_id ? db.prepare('SELECT * FROM workers WHERE id = ?').get(order.worker_id) : null
  res.json(success({ order, worker }))
})

// ====== 优惠券接口 ======
app.get('/api/coupon/available', (req, res) => {
  const userId = getUserId(req)
  const amount = Number(req.query.amount) || 0
  const list = db.prepare("SELECT * FROM coupons WHERE user_id = ? AND status = 'unused' AND expire_time >= date('now') AND min_amount <= ?").all(userId, amount)
  res.json(success(list))
})

app.get('/api/coupon/my', (req, res) => {
  const userId = getUserId(req)
  const { status = 'unused' } = req.query
  const sql = status === 'all' ? 'SELECT * FROM coupons WHERE user_id = ?' : "SELECT * FROM coupons WHERE user_id = ? AND status = ?"
  const params = status === 'all' ? [userId] : [userId, status]
  const list = db.prepare(sql + ' ORDER BY created_at DESC').all(...params)
  res.json(success(list))
})

// ====== 商城接口 ======
app.get('/api/product/list', (req, res) => {
  const { category, page = 1, limit = 20 } = req.query
  let sql = 'SELECT * FROM products'
  const params = []
  if (category) { sql += ' WHERE category = ?'; params.push(category) }
  sql += ' ORDER BY sold DESC LIMIT ? OFFSET ?'
  params.push(Number(limit), (Number(page) - 1) * Number(limit))
  const list = db.prepare(sql).all(...params)
  list.forEach(p => p.images = JSON.parse(p.images || '[]'))
  res.json(success({ list, page: Number(page), limit: Number(limit) }))
})

app.get('/api/product/detail/:id', (req, res) => {
  const p = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id)
  if (!p) return res.json(fail('商品不存在'))
  p.images = JSON.parse(p.images || '[]')
  p.tags = JSON.parse(p.tags || '[]')
  res.json(success(p))
})

app.get('/api/product/hot', (req, res) => {
  const list = db.prepare('SELECT * FROM products ORDER BY sold DESC LIMIT 6').all()
  list.forEach(p => p.images = JSON.parse(p.images || '[]'))
  res.json(success(list))
})

// 购物车
app.get('/api/cart/list', (req, res) => {
  const userId = getUserId(req)
  const items = db.prepare('SELECT * FROM cart WHERE user_id = ?').all(userId)
  items.forEach(item => {
    item.product = db.prepare('SELECT * FROM products WHERE id = ?').get(item.product_id)
    if (item.product) item.product.images = JSON.parse(item.product.images || '[]')
  })
  res.json(success(items))
})

app.post('/api/cart/add', (req, res) => {
  const userId = getUserId(req)
  const { productId, quantity = 1 } = req.body
  const exist = db.prepare('SELECT * FROM cart WHERE user_id = ? AND product_id = ?').get(userId, productId)
  if (exist) {
    db.prepare('UPDATE cart SET quantity = quantity + ? WHERE id = ?').run(quantity, exist.id)
  } else {
    const id = uuidv4()
    db.prepare('INSERT INTO cart (id, user_id, product_id, quantity) VALUES (?,?,?,?)').run(id, userId, productId, quantity)
  }
  res.json(success({ message: '加入成功' }))
})

app.post('/api/cart/update', (req, res) => {
  const { cartId, quantity } = req.body
  if (quantity <= 0) {
    db.prepare('DELETE FROM cart WHERE id = ?').run(cartId)
  } else {
    db.prepare('UPDATE cart SET quantity = ? WHERE id = ?').run(quantity, cartId)
  }
  res.json(success({ message: '更新成功' }))
})

app.post('/api/cart/remove', (req, res) => {
  const { cartId } = req.body
  db.prepare('DELETE FROM cart WHERE id = ?').run(cartId)
  res.json(success({ message: '删除成功' }))
})

app.post('/api/cart/clear', (req, res) => {
  const userId = getUserId(req)
  db.prepare('DELETE FROM cart WHERE user_id = ?').run(userId)
  res.json(success({ message: '清空成功' }))
})

// ====== 买家秀接口 ======
app.get('/api/showcase/list', (req, res) => {
  const { page = 1, limit = 10 } = req.query
  const offset = (Number(page) - 1) * Number(limit)
  const list = db.prepare('SELECT * FROM showcases ORDER BY likes DESC LIMIT ? OFFSET ?').all(Number(limit), offset)
  list.forEach(s => {
    s.images = JSON.parse(s.images || '[]')
    s.liked_users = JSON.parse(s.liked_users || '[]')
  })
  const total = db.prepare('SELECT COUNT(*) as c FROM showcases').get().c
  res.json(success({ list, total, page: Number(page), limit: Number(limit) }))
})

app.get('/api/showcase/detail/:id', (req, res) => {
  const s = db.prepare('SELECT * FROM showcases WHERE id = ?').get(req.params.id)
  if (!s) return res.json(fail('帖子不存在'))
  s.images = JSON.parse(s.images || '[]')
  s.liked_users = JSON.parse(s.liked_users || '[]')
  const comments = db.prepare('SELECT * FROM comments WHERE showcase_id = ? ORDER BY created_at ASC').all(s.id)
  res.json(success({ ...s, comments }))
})

app.post('/api/showcase/like', (req, res) => {
  const userId = getUserId(req)
  const { showcaseId } = req.body
  const s = db.prepare('SELECT * FROM showcases WHERE id = ?').get(showcaseId)
  if (!s) return res.json(fail('帖子不存在'))
  let likedUsers = JSON.parse(s.liked_users || '[]')
  const idx = likedUsers.indexOf(userId)
  if (idx === -1) {
    likedUsers.push(userId)
    db.prepare('UPDATE showcases SET likes = likes + 1, liked_users = ? WHERE id = ?').run(JSON.stringify(likedUsers), showcaseId)
    res.json(success({ liked: true, likes: s.likes + 1 }))
  } else {
    likedUsers.splice(idx, 1)
    db.prepare('UPDATE showcases SET likes = likes - 1, liked_users = ? WHERE id = ?').run(JSON.stringify(likedUsers), showcaseId)
    res.json(success({ liked: false, likes: s.likes - 1 }))
  }
})

app.post('/api/showcase/comment', (req, res) => {
  const userId = getUserId(req)
  const { showcaseId, content } = req.body
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(userId)
  const id = uuidv4()
  db.prepare('INSERT INTO comments (id, showcase_id, user_id, user_name, user_avatar, content) VALUES (?,?,?,?,?,?)')
    .run(id, showcaseId, userId, user?.nickname || '用户', user?.avatar || '', content)
  db.prepare('UPDATE showcases SET comments_count = comments_count + 1 WHERE id = ?').run(showcaseId)
  res.json(success({ message: '评论成功', commentId: id }))
})

app.post('/api/showcase/publish', (req, res) => {
  const userId = getUserId(req)
  const { serviceId, serviceName, content, images } = req.body
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(userId)
  const id = uuidv4()
  db.prepare('INSERT INTO showcases (id, user_id, user_name, user_avatar, service_id, service_name, content, images) VALUES (?,?,?,?,?,?,?,?)')
    .run(id, userId, user?.nickname || '用户', user?.avatar || '', serviceId || '', serviceName || '', content, JSON.stringify(images || []))
  res.json(success({ message: '发布成功', showcaseId: id }))
})

// ====== 收藏接口 ======
app.post('/api/service/favorite', (req, res) => {
  const userId = getUserId(req)
  const { serviceId, status } = req.body
  if (status) {
    const exist = db.prepare('SELECT * FROM favorites WHERE user_id = ? AND service_id = ?').get(userId, serviceId)
    if (!exist) db.prepare('INSERT INTO favorites (id, user_id, service_id) VALUES (?,?,?)').run(uuidv4(), userId, serviceId)
  } else {
    db.prepare('DELETE FROM favorites WHERE user_id = ? AND service_id = ?').run(userId, serviceId)
  }
  res.json(success({ message: status ? '收藏成功' : '取消成功' }))
})

app.get('/api/service/favorites', (req, res) => {
  const userId = getUserId(req)
  const list = db.prepare(`SELECT s.* FROM services s
    INNER JOIN favorites f ON s.id = f.service_id
    WHERE f.user_id = ? ORDER BY f.created_at DESC`).all(userId)
  list.forEach(s => { s.tags = JSON.parse(s.tags || '[]') })
  res.json(success(list))
})

// ====== 搜索接口 ======
app.get('/api/search/suggest', (req, res) => {
  const { keyword } = req.query
  const services = db.prepare('SELECT id, name, emoji, price FROM services WHERE name LIKE ? LIMIT 5').all(`%${keyword}%`)
  const products = db.prepare('SELECT id, name, price FROM products WHERE name LIKE ? LIMIT 5').all(`%${keyword}%`)
  res.json(success({ services, products }))
})

// ====== 启动服务 ======
app.listen(PORT, () => {
  console.log(`✅ 家政宝 API 服务已启动: http://localhost:${PORT}`)
  console.log(`📋 API 文档: http://localhost:${PORT}/api`)
})
