# 原型迭代记录

小程序动工前，先用单文件 HTML 做可点击原型验证信息架构与交互，共两版。两版都保留，因为第二版并不是第一版的超集 —— 它换掉了一整条主流程。

| | v1-manual-itinerary.html | v2-ai-generated.html |
|---|---|---|
| 日期 | 2026-04-13 | 2026-04-20 |
| 规模 | 564 行 / 57 KB | 873 行 / 78 KB |
| 行程从哪来 | 用户手填 | AI 按目的地生成 |

## v1：手动编排

发布流程是一张完整表单加一个逐日行程编辑器：标题、目的地、起止日期、人数上限、预算、描述，再用「加一天」逐天堆行程。

对应实现：`itin-editor`、`addDay()`、`publishTrip()`、`c-title / c-dest / c-start / c-end / c-max / c-budget / c-desc`

「我的」页是一条平铺的行程列表加一个回忆墙（`my-trips`、`memories`、`renderMemoryCard()`）。

## v2：AI 生成 + 分组重构

试下来手填太重 —— 一次发布要填七八个字段还要逐天编排，是劝退的。v2 把这条路换掉了：

- **AI 生成行程**：选好目的地点一下，标题、描述、预算、逐日行程一起生成
  `aiGenerateTrip()`、`getAITitle()`、`getAIDesc()`、`getAIBudget()`、`getAIItin()`、`getRouteName()`、`ai-loading`
- **多目的地**：标签式增删，带联想建议
  `addDest()`、`removeDest()`、`onDestInput()`、`dest-suggestions`、`dest-tags`
- **发布页独立日历**：与首页日历解耦，各自维护状态
  `renderCreateCal()`、`createCalNext/Prev/Tog()`
- **封面选择器**：主选区 + 展开更多
  `toggleMoreCovers()`、`cover-picker-main / cover-picker-extra`
- **分组重构**：首页按国内 / 国外分区，「我的」页拆成「将要去 / 已抵达」两组
  `home-domestic`、`home-international`、`my-upcoming`、`my-past`

v1 里那套手动编辑器在 v2 中被整体移除。

## 到小程序

正式版沿用的是 v2 的结构 —— 首页按地域分组、「我的」页分「若途（将要去）/ 可栖（已抵达）」、发布页独立日历、封面与目的地选择，都能在 v2 里找到对应。v1 的手动编排没有带进小程序，但发布表单的字段设计（预算、人数上限、描述）保留了下来。
