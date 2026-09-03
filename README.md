# 若途 · 结伴出行小程序

原生微信小程序。把「想去哪儿」和「和谁一起去」放进同一个界面：发布行程、浏览并申请加入别人的行程、把去过的地方沉淀成足迹。

约 6100 行代码，无第三方框架。

## 功能模块

**发现（home）**
- 首页 hero 品牌位 + 个人足迹横向手风琴（年/月刻度 + 色块卡，末位为「+」添加）
- 无个人记录时降级展示社区足迹
- 周末短途带、按地域分组的未来行程流
- 点击行程弹出半屏详情卡，可发起加入申请

**发布（create）**
- 分「长途」「周末」两种模式，顶部步骤条可点击跳步
- 长途 3 步：风格 → 目的地 / 日期 / 天数 → 项目；目的地支持推荐位「换一批」与自定义输入
- 周末 2 步：目的地 + 时间槽 → 项目（10 项分页）

**我的（me）**
- 微信授权登录、头像底色自选（按调色板动态生成，无需上传图片）
- 已抵达汇总统计，点击展开统计详情弹层
- 行程分「若途（将要去的）」「可栖（已抵达的）」两组，组内再按国内 / 国外 / 其他分区；国内用紧凑网格，其余用横向手风琴

## 技术要点

- `custom-tab-bar/` — 自定义 tabBar，三个入口
- `components/detail-sheet/` — 自定义组件，半屏行程详情卡（354 行 JS / 512 行 WXSS）
- `app.wxss` — 全局设计 token：10 色调色板、地域→色调映射、共享原子类，页面样式全部复用同一套变量
- `app.js` — 全局状态与派生计算（配色映射、地域归类等纯函数）
- `utils/store.js` — 数据层门面。页面只读 `app.globalData`（同步渲染路径不变），所有写操作走 store，内部先改内存再交给适配器落盘；换存储只改一行 `MODE`
- `utils/adapters/local.js` — 本地适配器，`wx.setStorageSync` 整包读写，单机可用
- `utils/adapters/cloud.js` — 云开发适配器，按记录读写云数据库；`_openid` 由云端自动写入，多用户归属和权限不用自己维护
- `lazyCodeLoading: requiredComponents` 按需注入

## 目录

```
app.js / app.json / app.wxss     全局状态、路由与设计 token
utils/store.js                   数据层门面（本地 / 云端可切换）
utils/adapters/                  两套存储实现
custom-tab-bar/                  自定义 tabBar
components/detail-sheet/         半屏详情卡组件
pages/home/                      发现
pages/create/                    发布
pages/me/                        我的
prototype/                       两版 HTML 交互原型 + 差异说明
```

## 数据层

早期版本把状态直接摊在 `app.globalData` 上，全项目 45 处引用、6 个写入点各写各的，数据既不落盘也换不掉。现在收敛成一层：

```
utils/store.js              统一写入口
  ├─ adapters/local.js      wx.setStorageSync，单机
  └─ adapters/cloud.js      云开发数据库，多用户
```

页面读的路径没变（仍然直接读 `app.globalData`，渲染是同步的），只有写操作改走 `store.trips.add / remove / join`、`store.user.update` 等。启动时 `app.whenReady()` 等数据层就绪再渲染 —— 本地存储下只差一个微任务，换成云端时同一行代码依然成立。

这么做的原因是「多用户」应该是存储实现的差异，不该是业务代码的差异。当前 `MODE = 'local'`，只有一个人在用；切到 `'cloud'` 后云数据库会在写入时自动带上 `_openid`，归属和权限由平台规则判定，页面代码不用动。

## 关于 prototype/

小程序动工前先用单文件 HTML 做可点击原型，共两版，都保留在 `prototype/` 下：

- `v1-manual-itinerary.html`（2026-04-13，564 行）—— 发布流程是完整表单 + 逐日行程编辑器，全部手填
- `v2-ai-generated.html`（2026-04-20，873 行）—— 手填太重，换成 AI 按目的地生成行程；同时把首页改为国内 / 国外分区、「我的」页拆成将要去 / 已抵达

v2 不是 v1 的超集：v1 的手动编辑器在 v2 中被整体替换掉了，两版各代表一个决策节点。正式小程序沿用的是 v2 的结构。详见 `prototype/README.md`。

## 运行

微信开发者工具导入本目录即可。`project.config.json` 中的 `appid` 需替换为自己的测试号。
