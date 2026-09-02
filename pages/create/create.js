const app = getApp();

// ============ 顶层风格 ============
const TOP_STYLES = [
  { key:'leisure',   title:'休闲度假', sub:'海岛 · 温泉 · 慢生活',     tone:{ bg:'#cce0e0', ink:'#1e4a4a' } },
  { key:'culture',   title:'文化深度', sub:'古城 · 寺庙 · 在地体验',   tone:{ bg:'#e8d8c8', ink:'#5a3e2e' } },
  { key:'adventure', title:'探索冒险', sub:'徒步 · 雪山 · 公路自驾',   tone:{ bg:'#d4dce4', ink:'#2e3a4e' } },
  { key:'wellness',  title:'身心疗愈', sub:'瑜伽 · 冥想 · 自然净化',   tone:{ bg:'#cdd8c8', ink:'#2e4a3a' } }
];

const STYLE_GLYPH_INNER = {
  leisure:  '<path d="M 12 38 Q 28 28 44 38 T 76 38 T 92 38"/><path d="M 12 54 Q 28 44 44 54 T 76 54 T 92 54"/><path d="M 12 70 Q 28 60 44 70 T 76 70 T 92 70"/>',
  culture:  '<path d="M 50 16 L 50 24"/><path d="M 30 32 L 70 32 L 64 24 L 36 24 Z"/><path d="M 36 32 L 36 48 L 64 48 L 64 32"/><path d="M 26 56 L 74 56 L 68 48 L 32 48 Z"/><path d="M 32 56 L 32 78 L 68 78 L 68 56"/><path d="M 22 86 L 78 86"/><path d="M 46 78 L 46 86 M 54 78 L 54 86"/>',
  adventure:'<path d="M 10 78 L 32 44 L 46 60 L 62 30 L 82 60 L 90 50"/><path d="M 56 38 L 62 30 L 68 38"/><path d="M 26 52 L 32 44 L 38 52"/><circle cx="76" cy="22" r="5"/>',
  wellness: '<circle cx="50" cy="54" r="22"/><circle cx="50" cy="54" r="12"/><circle cx="50" cy="54" r="3" fill="__C__"/><path d="M 50 32 Q 38 22 42 12 Q 54 18 50 32 Z"/>'
};

const styleGlyphURI = (key, color) => {
  const inner = (STYLE_GLYPH_INNER[key] || '').replace(/__C__/g, color);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
};

// ============ 项目图标（25 种） ============
const PROJECT_ICON_INNER = {
  shrine:'<path d="M6 11h20M8 11l-1-2h18l-1 2M9 11v14M23 11v14M9 18h14M9 25h14M16 11v14"/>',
  maple:'<path d="M16 27v-4M16 23l-6-3 2-3-4-2 3-3-2-3 4 1 1-4 2 3 2-3 1 4 4-1-2 3 3 3-4 2 2 3-6 3z"/>',
  tea:'<path d="M7 12h16v8a6 6 0 01-6 6h-4a6 6 0 01-6-6v-8zM23 14h2a3 3 0 010 6h-2M10 8c0-1 1-2 1-3M14 8c0-1 1-2 1-3M18 8c0-1 1-2 1-3"/>',
  pagoda:'<path d="M16 4v3M11 10h10l-2-3h-6l-2 3M12 10v4h8v-4M9 17h14l-2-3H11l-2 3M11 17v5h10v-5M7 25h18l-2-3H9l-2 3M14 25v3M18 25v3"/>',
  bamboo:'<path d="M10 4v24M22 4v24M8 10h4M8 18h4M8 26h4M20 8h4M20 16h4M20 24h4"/>',
  deer:'<path d="M10 6l-2-2M14 5l-1-3M18 5l1-3M22 6l2-2M12 8c0 4 2 6 4 6s4-2 4-6M16 14v8M16 22h-3M16 22h3M14 18l-3 1M18 18l3 1"/>',
  yoga:'<circle cx="16" cy="9" r="3"/><path d="M16 12v5M11 22l5-5 5 5M8 24h16M11 22c-2 0-3 1-3 2M21 22c2 0 3 1 3 2"/>',
  spa:'<path d="M16 22c-4-4-8-4-8-10 4 0 8 2 8 6M16 22c4-4 8-4 8-10-4 0-8 2-8 6M16 14v14"/>',
  spring:'<path d="M8 22c0-4 4-6 8-6s8 2 8 6M8 26h16M12 14c-1-2 0-4 2-5M16 12c0-2 2-3 4-3M20 14c1-2 0-4-2-5"/>',
  meditation:'<circle cx="16" cy="9" r="3"/><path d="M10 24c0-3 2-5 6-5s6 2 6 5M16 12v6M8 24h16"/>',
  food:'<path d="M8 14h16M8 14c0 6 4 10 8 10s8-4 8-10M11 14V8M16 14V8M21 14V8"/>',
  sunset:'<circle cx="16" cy="20" r="5"/><path d="M4 25h24M16 12v3M8 14l2 2M24 14l-2 2M6 19h2M24 19h2"/>',
  beach:'<path d="M4 22q4-2 8 0t8 0 8 0M4 27q4-2 8 0t8 0 8 0M22 18l-8-12M22 18c-2-3-2-7 0-10M22 18c-3-2-7-2-10 0M22 18c0 3-1 6-3 8"/>',
  helicopter:'<path d="M4 8h24M16 8v4M10 12h12v6h-12zM12 18l-2 4M22 18l2 4M16 18v6"/>',
  dinner:'<circle cx="16" cy="16" r="9"/><path d="M16 11v5l3 3M9 23h14"/>',
  snorkel:'<path d="M8 14h16v4h-16zM12 14v-4M12 10h2M22 18v6M4 26q4-2 8 0t8 0 8 0"/>',
  mountain:'<path d="M3 26l8-14 5 8 4-6 9 12zM18 14l2 2"/>',
  hike:'<circle cx="20" cy="7" r="2"/><path d="M20 9l-2 5-4 1 2 4-3 6M14 14l-4 2M18 18l4 2 2 6M8 26h16"/>',
  road:'<path d="M10 4l-4 24M22 4l4 24M16 6v3M16 14v3M16 22v3"/>',
  star:'<path d="M16 4l3 8 9 1-7 6 2 9-7-5-7 5 2-9-7-6 9-1z"/>',
  camera:'<rect x="5" y="10" width="22" height="16" rx="2"/><circle cx="16" cy="18" r="5"/><path d="M11 10l2-3h6l2 3"/>',
  craft:'<path d="M8 10l16 16M22 6l4 4-3 3-4-4zM18 9l5 5"/>',
  market:'<path d="M5 12h22l-2 4H7zM7 16v10h18V16M11 16v10M16 16v10M21 16v10M5 12l2-4h18l2 4"/>',
  pin:'<path d="M16 28s-8-8-8-15a8 8 0 0116 0c0 7-8 15-8 15z"/><circle cx="16" cy="13" r="3"/>',
  bus:'<rect x="6" y="6" width="20" height="18" rx="2"/><path d="M6 16h20M10 10h12M9 24v3M23 24v3"/><circle cx="11" cy="20" r="1.5"/><circle cx="21" cy="20" r="1.5"/>'
};

const projectIconURI = (key, color) => {
  const inner = PROJECT_ICON_INNER[key] || PROJECT_ICON_INNER.pin;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
};

// ============ AI 推荐目的地池（按风格 × 季节） ============
const DESTS_BY_TOP_STYLE = {
  leisure: {
    spring: [
      { name:'冲绳',     country:'日本',   why:'海岛 + 日式细致' },
      { name:'清迈',     country:'泰国',   why:'慢节奏 · 物价友好' },
      { name:'巴厘岛',   country:'印尼',   why:'热带 · 别墅 · 日落' },
      { name:'济州岛',   country:'韩国',   why:'免签 · 海岸公路' },
      { name:'甲米',     country:'泰国',   why:'攀牙湾 · 皮划艇' },
      { name:'苏梅岛',   country:'泰国',   why:'椰林 · 安达曼' },
      { name:'长滩岛',   country:'菲律宾', why:'细白沙 · 落日' },
      { name:'富国岛',   country:'越南',   why:'免签 · 度假村' },
      { name:'兰卡威',   country:'马来西亚', why:'免签 · 雨林海岸' },
      { name:'宿务',     country:'菲律宾', why:'鲸鲨 · 跳岛' },
      { name:'美奈',     country:'越南',   why:'红沙丘 · 渔村' },
      { name:'帕劳',     country:'帕劳',   why:'水母湖 · 浮潜' }
    ],
    summer: [
      { name:'北海道',   country:'日本',   why:'夏花 · 富良野' },
      { name:'青岛',     country:'中国',   why:'海风 · 啤酒节' },
      { name:'济州岛',   country:'韩国',   why:'海岸公路' },
      { name:'巴厘岛',   country:'印尼',   why:'旱季 · 别墅' },
      { name:'长滩岛',   country:'菲律宾', why:'细白沙' },
      { name:'苏梅岛',   country:'泰国',   why:'椰林 · 满月' },
      { name:'帕劳',     country:'帕劳',   why:'水母湖' },
      { name:'马尔代夫', country:'马尔代夫', why:'一岛一酒店' },
      { name:'富国岛',   country:'越南',   why:'度假村' },
      { name:'兰卡威',   country:'马来西亚', why:'雨林海岸' },
      { name:'塞班岛',   country:'美国',   why:'免签 · 浮潜' },
      { name:'冲绳',     country:'日本',   why:'夏日海岛' }
    ],
    autumn: [
      { name:'清迈',     country:'泰国',   why:'雨季尾 · 物价友好' },
      { name:'巴厘岛',   country:'印尼',   why:'别墅 · 日落' },
      { name:'冲绳',     country:'日本',   why:'海岛 + 日式' },
      { name:'甲米',     country:'泰国',   why:'攀牙湾' },
      { name:'苏梅岛',   country:'泰国',   why:'椰林' },
      { name:'富国岛',   country:'越南',   why:'免签 · 度假' },
      { name:'兰卡威',   country:'马来西亚', why:'雨林海岸' },
      { name:'美奈',     country:'越南',   why:'红沙丘' },
      { name:'宿务',     country:'菲律宾', why:'跳岛 · 浮潜' },
      { name:'大理',     country:'中国',   why:'苍山洱海' },
      { name:'帕劳',     country:'帕劳',   why:'水母湖' },
      { name:'长滩岛',   country:'菲律宾', why:'细白沙' }
    ],
    winter: [
      { name:'三亚',     country:'中国',   why:'冬季避寒 · 海湾' },
      { name:'清迈',     country:'泰国',   why:'凉季 · 慢生活' },
      { name:'巴厘岛',   country:'印尼',   why:'热带 · 别墅' },
      { name:'马尔代夫', country:'马尔代夫', why:'一岛一酒店' },
      { name:'甲米',     country:'泰国',   why:'安达曼 · 跳岛' },
      { name:'苏梅岛',   country:'泰国',   why:'椰林' },
      { name:'长滩岛',   country:'菲律宾', why:'细白沙' },
      { name:'宿务',     country:'菲律宾', why:'鲸鲨 · 跳岛' },
      { name:'富国岛',   country:'越南',   why:'免签 · 度假' },
      { name:'兰卡威',   country:'马来西亚', why:'雨林海岸' },
      { name:'美奈',     country:'越南',   why:'红沙丘' },
      { name:'冲绳',     country:'日本',   why:'冬季暖海' }
    ]
  },
  culture: {
    spring: [
      { name:'京都',     country:'日本',   why:'樱花 · 古都' },
      { name:'奈良',     country:'日本',   why:'春日大社 · 鹿' },
      { name:'苏州',     country:'中国',   why:'园林 · 评弹' },
      { name:'泉州',     country:'中国',   why:'海上丝路起点' },
      { name:'西安',     country:'中国',   why:'盛唐 · 兵马俑' },
      { name:'会安',     country:'越南',   why:'灯笼古城' },
      { name:'吴哥',     country:'柬埔寨', why:'失落古城' },
      { name:'琅勃拉邦', country:'老挝',   why:'佛寺晨钟' },
      { name:'首尔',     country:'韩国',   why:'宫阙 · 韩屋' },
      { name:'台南',     country:'中国',   why:'老城 · 庙宇' },
      { name:'伊斯坦布尔', country:'土耳其', why:'东西方交汇' },
      { name:'澳门',     country:'中国',   why:'中葡交融' }
    ],
    summer: [
      { name:'敦煌',     country:'中国',   why:'莫高窟 · 鸣沙山' },
      { name:'西安',     country:'中国',   why:'盛唐 · 兵马俑' },
      { name:'平遥',     country:'中国',   why:'明清古城' },
      { name:'会安',     country:'越南',   why:'灯笼古城' },
      { name:'琅勃拉邦', country:'老挝',   why:'佛寺晨钟' },
      { name:'首尔',     country:'韩国',   why:'宫阙 · 韩屋' },
      { name:'泉州',     country:'中国',   why:'海上丝路' },
      { name:'吴哥',     country:'柬埔寨', why:'失落古城' },
      { name:'伊斯坦布尔', country:'土耳其', why:'东西方交汇' },
      { name:'撒马尔罕', country:'乌兹别克斯坦', why:'丝绸之路' },
      { name:'蒙古',     country:'蒙古',   why:'草原 · 那达慕' },
      { name:'苏州',     country:'中国',   why:'园林 · 评弹' }
    ],
    autumn: [
      { name:'京都',     country:'日本',   why:'红叶 · 古都' },
      { name:'奈良',     country:'日本',   why:'东大寺 · 鹿' },
      { name:'西安',     country:'中国',   why:'盛唐 · 兵马俑' },
      { name:'苏州',     country:'中国',   why:'园林 · 评弹' },
      { name:'平遥',     country:'中国',   why:'明清古城' },
      { name:'泉州',     country:'中国',   why:'海上丝路' },
      { name:'会安',     country:'越南',   why:'灯笼古城' },
      { name:'吴哥',     country:'柬埔寨', why:'失落古城' },
      { name:'首尔',     country:'韩国',   why:'宫阙 · 韩屋' },
      { name:'琅勃拉邦', country:'老挝',   why:'佛寺晨钟' },
      { name:'伊斯坦布尔', country:'土耳其', why:'东西方交汇' },
      { name:'台南',     country:'中国',   why:'老城 · 庙宇' }
    ],
    winter: [
      { name:'京都',     country:'日本',   why:'雪寺 · 静谧' },
      { name:'西安',     country:'中国',   why:'盛唐 · 兵马俑' },
      { name:'吴哥',     country:'柬埔寨', why:'凉季 · 古城' },
      { name:'会安',     country:'越南',   why:'灯笼古城' },
      { name:'琅勃拉邦', country:'老挝',   why:'佛寺晨钟' },
      { name:'首尔',     country:'韩国',   why:'宫阙 · 韩屋' },
      { name:'泉州',     country:'中国',   why:'海上丝路' },
      { name:'台南',     country:'中国',   why:'老城 · 庙宇' },
      { name:'澳门',     country:'中国',   why:'中葡交融' },
      { name:'伊斯坦布尔', country:'土耳其', why:'东西方交汇' },
      { name:'苏州',     country:'中国',   why:'园林 · 评弹' },
      { name:'蒲甘',     country:'缅甸',   why:'万塔之城' }
    ]
  },
  adventure: {
    spring: [
      { name:'尼泊尔',   country:'尼泊尔', why:'EBC · 安纳普尔纳' },
      { name:'不丹',     country:'不丹',   why:'虎穴寺徒步' },
      { name:'云南',     country:'中国',   why:'雨崩 · 梅里雪山' },
      { name:'贵州',     country:'中国',   why:'梯田 · 苗寨' },
      { name:'四川',     country:'中国',   why:'稻城亚丁' },
      { name:'台湾',     country:'中国',   why:'玉山 · 太鲁阁' },
      { name:'济州岛',   country:'韩国',   why:'偶来小路徒步' },
      { name:'巴厘岛',   country:'印尼',   why:'阿贡火山徒步' },
      { name:'京那巴鲁', country:'马来西亚', why:'婆罗洲第一峰' },
      { name:'清莱',     country:'泰国',   why:'金三角 · 山地' },
      { name:'会安',     country:'越南',   why:'海云岭骑行' },
      { name:'北海道',   country:'日本',   why:'春雪 · 大雪山' }
    ],
    summer: [
      { name:'新疆',     country:'中国',   why:'独库公路 · 喀纳斯' },
      { name:'青海',     country:'中国',   why:'茶卡盐湖 · 环湖' },
      { name:'西藏',     country:'中国',   why:'珠峰大本营' },
      { name:'甘肃',     country:'中国',   why:'河西走廊' },
      { name:'内蒙古',   country:'中国',   why:'草原 · 沙漠' },
      { name:'北海道',   country:'日本',   why:'夏花徒步' },
      { name:'云南',     country:'中国',   why:'雨崩 · 梅里' },
      { name:'四川',     country:'中国',   why:'川西高原' },
      { name:'吉林',     country:'中国',   why:'长白山' },
      { name:'蒙古',     country:'蒙古',   why:'草原越野' },
      { name:'尼泊尔',   country:'尼泊尔', why:'夏季徒步' },
      { name:'济州岛',   country:'韩国',   why:'偶来小路' }
    ],
    autumn: [
      { name:'新疆',     country:'中国',   why:'喀纳斯秋色' },
      { name:'尼泊尔',   country:'尼泊尔', why:'EBC · 安纳普尔纳' },
      { name:'不丹',     country:'不丹',   why:'虎穴寺徒步' },
      { name:'四川',     country:'中国',   why:'稻城亚丁' },
      { name:'云南',     country:'中国',   why:'雨崩 · 梅里' },
      { name:'青海',     country:'中国',   why:'环湖骑行' },
      { name:'甘肃',     country:'中国',   why:'河西走廊' },
      { name:'台湾',     country:'中国',   why:'玉山 · 太鲁阁' },
      { name:'内蒙古',   country:'中国',   why:'草原秋色' },
      { name:'京那巴鲁', country:'马来西亚', why:'婆罗洲第一峰' },
      { name:'巴厘岛',   country:'印尼',   why:'阿贡火山' },
      { name:'北海道',   country:'日本',   why:'红叶徒步' }
    ],
    winter: [
      { name:'北海道',   country:'日本',   why:'雪国 · 滑雪' },
      { name:'吉林',     country:'中国',   why:'长白山滑雪' },
      { name:'黑龙江',   country:'中国',   why:'雪乡 · 漠河' },
      { name:'新疆',     country:'中国',   why:'阿勒泰滑雪' },
      { name:'哈尔滨',   country:'中国',   why:'冰雪大世界' },
      { name:'尼泊尔',   country:'尼泊尔', why:'低海拔徒步' },
      { name:'不丹',     country:'不丹',   why:'冬季虎穴寺' },
      { name:'清莱',     country:'泰国',   why:'凉季山地' },
      { name:'台湾',     country:'中国',   why:'合欢山' },
      { name:'云南',     country:'中国',   why:'梅里雪山' },
      { name:'济州岛',   country:'韩国',   why:'汉拿山雪景' },
      { name:'蒲甘',     country:'缅甸',   why:'热气球古城' }
    ]
  },
  wellness: {
    spring: [
      { name:'巴厘岛',   country:'印尼',   why:'乌布瑜伽 · 圣泉' },
      { name:'京都',     country:'日本',   why:'禅寺 · 苔庭' },
      { name:'清迈',     country:'泰国',   why:'森林禅修营' },
      { name:'不丹',     country:'不丹',   why:'幸福之国' },
      { name:'武夷山',   country:'中国',   why:'岩茶 · 禅修' },
      { name:'大理',     country:'中国',   why:'禅修 · 茶山' },
      { name:'九华山',   country:'中国',   why:'佛门清修' },
      { name:'苏州',     country:'中国',   why:'园林 · 茶事' },
      { name:'琅勃拉邦', country:'老挝',   why:'布施晨修' },
      { name:'蒲甘',     country:'缅甸',   why:'万塔静观' },
      { name:'马尔代夫', country:'马尔代夫', why:'海上 SPA' },
      { name:'济州岛',   country:'韩国',   why:'海岸冥想' }
    ],
    summer: [
      { name:'北海道',   country:'日本',   why:'森林浴 · 温泉' },
      { name:'武夷山',   country:'中国',   why:'岩茶 · 禅修' },
      { name:'杭州',     country:'中国',   why:'龙井 · 灵隐' },
      { name:'九华山',   country:'中国',   why:'佛门清修' },
      { name:'不丹',     country:'不丹',   why:'高山静修' },
      { name:'巴厘岛',   country:'印尼',   why:'乌布瑜伽' },
      { name:'青海',     country:'中国',   why:'高原静默' },
      { name:'尼泊尔',   country:'尼泊尔', why:'禅修营' },
      { name:'京都',     country:'日本',   why:'禅寺 · 苔庭' },
      { name:'苏州',     country:'中国',   why:'园林 · 茶事' },
      { name:'清迈',     country:'泰国',   why:'丛林禅修' },
      { name:'马尔代夫', country:'马尔代夫', why:'海上 SPA' }
    ],
    autumn: [
      { name:'京都',     country:'日本',   why:'红叶禅寺' },
      { name:'武夷山',   country:'中国',   why:'岩茶 · 禅修' },
      { name:'杭州',     country:'中国',   why:'龙井 · 灵隐' },
      { name:'大理',     country:'中国',   why:'禅修 · 茶山' },
      { name:'苏州',     country:'中国',   why:'园林 · 茶事' },
      { name:'九华山',   country:'中国',   why:'佛门清修' },
      { name:'不丹',     country:'不丹',   why:'幸福之国' },
      { name:'尼泊尔',   country:'尼泊尔', why:'禅修营' },
      { name:'巴厘岛',   country:'印尼',   why:'乌布瑜伽' },
      { name:'清迈',     country:'泰国',   why:'森林禅修' },
      { name:'箱根',     country:'日本',   why:'温泉 · 富士山' },
      { name:'琅勃拉邦', country:'老挝',   why:'布施晨修' }
    ],
    winter: [
      { name:'箱根',     country:'日本',   why:'温泉 · 富士山' },
      { name:'北海道',   country:'日本',   why:'雪见温泉' },
      { name:'巴厘岛',   country:'印尼',   why:'乌布瑜伽 · 圣泉' },
      { name:'清迈',     country:'泰国',   why:'森林禅修' },
      { name:'不丹',     country:'不丹',   why:'冬季静修' },
      { name:'马尔代夫', country:'马尔代夫', why:'海上 SPA' },
      { name:'武夷山',   country:'中国',   why:'岩茶 · 禅修' },
      { name:'九华山',   country:'中国',   why:'冬日清修' },
      { name:'京都',     country:'日本',   why:'雪寺禅意' },
      { name:'杭州',     country:'中国',   why:'龙井 · 灵隐' },
      { name:'蒲甘',     country:'缅甸',   why:'万塔静观' },
      { name:'琅勃拉邦', country:'老挝',   why:'布施晨修' }
    ]
  }
};

// ============ 项目池 ============
const PROJECTS_BY_STYLE = {
  '京都|culture':[
    { id:'k1',  icon:'shrine',  title:'伏见稻荷·千本鸟居', sub:'晨光初透,赶在游人之前',     cost:'免费' },
    { id:'k2',  icon:'maple',   title:'永观堂夜枫',         sub:'十一月限定·灯映红叶',     cost:'¥40' },
    { id:'k3',  icon:'tea',     title:'里千家茶道',         sub:'正式茶室·和果子相伴',     cost:'¥280' },
    { id:'k4',  icon:'pagoda',  title:'清水寺特别拜观',     sub:'夜间点灯·秋日限定',       cost:'¥40' },
    { id:'k5',  icon:'bamboo',  title:'岚山竹林·渡月桥',    sub:'日落时分最相宜',           cost:'免费' },
    { id:'k6',  icon:'deer',    title:'奈良东大寺与鹿',     sub:'半日出行·含交通',         cost:'¥150' },
    { id:'k7',  icon:'pagoda',  title:'金阁寺·苔庭',         sub:'池水映金,静谧片刻',       cost:'¥80' },
    { id:'k8',  icon:'bamboo',  title:'二条城·世界遗产',     sub:'德川幕府旧址',             cost:'¥130' },
    { id:'k9',  icon:'shrine',  title:'祇园花见小路',       sub:'黄昏漫步·偶遇艺伎',       cost:'免费' },
    { id:'k10', icon:'craft',   title:'西阵织手作工坊',     sub:'半日体验·成品带走',       cost:'¥320' },
    { id:'k11', icon:'pagoda',  title:'银阁寺·东山慈照',     sub:'苔庭与白砂',               cost:'¥50' },
    { id:'k12', icon:'shrine',  title:'北野天满宫',         sub:'梅苑学神·考运祈福',       cost:'免费' },
    { id:'k13', icon:'tea',     title:'一保堂本店',         sub:'老铺品茶·京都三百年',     cost:'¥160' },
    { id:'k14', icon:'maple',   title:'东福寺通天桥',       sub:'红叶最盛·秋日必访',       cost:'¥60' },
    { id:'k15', icon:'craft',   title:'京友禅染体验',       sub:'丝巾染色·当日带走',       cost:'¥240' }
  ],
  '京都|wellness':[
    { id:'kw1',  icon:'tea',        title:'苔寺·西芳寺',         sub:'需预约·抄经入定',         cost:'¥3000' },
    { id:'kw2',  icon:'meditation', title:'建仁寺禅坐',           sub:'晨课七时·含粥饭',         cost:'¥1500' },
    { id:'kw3',  icon:'bamboo',     title:'哲学之道散步',         sub:'银阁寺至永观堂',           cost:'免费' },
    { id:'kw4',  icon:'spring',     title:'岚山温泉私汤',         sub:'九十分钟·含简餐',         cost:'¥6000' },
    { id:'kw5',  icon:'tea',        title:'宇治抹茶半日',         sub:'茶园采摘·石臼研磨',       cost:'¥420' },
    { id:'kw6',  icon:'meditation', title:'妙心寺早课',           sub:'坐禅与诵经',               cost:'¥1200' },
    { id:'kw7',  icon:'bamboo',     title:'醍醐寺苔庭静观',       sub:'秋雨后最幽',               cost:'¥80' },
    { id:'kw8',  icon:'tea',        title:'里千家茶事',           sub:'一席一会·正式茶事',       cost:'¥3500' },
    { id:'kw9',  icon:'spring',     title:'贵船温泉川床',         sub:'溪水之上·夏日限定',       cost:'¥8000' },
    { id:'kw10', icon:'bamboo',     title:'南禅寺水路阁',         sub:'红砖拱廊·明治遗韵',       cost:'免费' },
    { id:'kw11', icon:'meditation', title:'相国寺写经',           sub:'一卷心经·两小时',         cost:'¥1800' },
    { id:'kw12', icon:'tea',        title:'宇治平等院抹茶',       sub:'凤凰堂前·点茶一席',       cost:'¥600' },
    { id:'kw13', icon:'spring',     title:'鞍马山温泉',           sub:'山中独院·半日泡浴',       cost:'¥4500' },
    { id:'kw14', icon:'meditation', title:'大德寺塔头特别拝観',   sub:'枯山水庭·禅意一日',       cost:'¥800' },
    { id:'kw15', icon:'bamboo',     title:'诗仙堂林泉',           sub:'石川丈山旧居',             cost:'¥500' }
  ],
  '巴厘岛|wellness':[
    { id:'b1',  icon:'yoga',       title:'梯田日出瑜伽',         sub:'六点半至八点',             cost:'¥150' },
    { id:'b2',  icon:'spa',        title:'Balinese 古法按摩',     sub:'九十分钟·含精油',         cost:'¥220' },
    { id:'b3',  icon:'spring',     title:'Tirta Empul 圣泉浸浴', sub:'传统净化仪式',             cost:'¥80' },
    { id:'b4',  icon:'food',       title:'生机料理工坊',         sub:'半日·四道菜式',           cost:'¥280' },
    { id:'b5',  icon:'meditation', title:'丛林冥想日营',         sub:'一日·含三餐',             cost:'¥520' },
    { id:'b6',  icon:'yoga',       title:'乌布瑜伽静修营',       sub:'三日·住宿全包',           cost:'¥1800' },
    { id:'b7',  icon:'spa',        title:'海风 Reiki 灵气疗愈',   sub:'一对一·六十分钟',         cost:'¥380' },
    { id:'b8',  icon:'spring',     title:'Tegallalang 梯田晨步', sub:'日出前出发',               cost:'¥120' },
    { id:'b9',  icon:'tea',        title:'草本茶饮工作坊',       sub:'当地药草调配',             cost:'¥240' },
    { id:'b10', icon:'meditation', title:'Pura Lempuyang 朝拜',   sub:'天空之门·凌晨出发',       cost:'¥260' },
    { id:'b11', icon:'yoga',       title:'Yoga Barn 流瑜伽',     sub:'乌布殿堂·随到随上',       cost:'¥130' },
    { id:'b12', icon:'spa',        title:'Fivelements 仪式',     sub:'水疗 + 灵性净化',           cost:'¥980' },
    { id:'b13', icon:'meditation', title:'声音疗愈钵浴',         sub:'一小时·全身共振',         cost:'¥320' },
    { id:'b14', icon:'spring',     title:'Sebatu 神圣瀑布',       sub:'半日朝圣·清水洗心',       cost:'¥180' },
    { id:'b15', icon:'food',       title:'阿育吠陀餐桌',         sub:'六道菜·按体质配方',       cost:'¥460' }
  ],
  '巴厘岛|leisure':[
    { id:'bl1',  icon:'sunset',     title:'Ayana 悬崖晚餐',         sub:'Rock Bar·日落预约',       cost:'¥600/人' },
    { id:'bl2',  icon:'spa',        title:'Como Shambhala SPA',    sub:'半日疗愈套餐',             cost:'¥1200' },
    { id:'bl3',  icon:'helicopter', title:'直升机日落游',           sub:'四十分钟·全岛俯瞰',       cost:'¥2800' },
    { id:'bl4',  icon:'dinner',     title:'私人海滩晚宴',           sub:'单点·八道菜',             cost:'¥800/人' },
    { id:'bl5',  icon:'beach',      title:'蓝梦岛跳岛',             sub:'快艇往返·浮潜',           cost:'¥320' },
    { id:'bl6',  icon:'snorkel',    title:'努沙佩尼达浮潜',         sub:'Manta Point·一日',         cost:'¥480' },
    { id:'bl7',  icon:'sunset',     title:'海神庙日落',             sub:'半日游·含摄影',           cost:'¥260' },
    { id:'bl8',  icon:'beach',      title:'金巴兰海鲜烧烤',         sub:'沙滩晚餐·音乐',           cost:'¥350/人' },
    { id:'bl9',  icon:'sunset',     title:'乌鲁瓦图日落火舞',       sub:'神庙崖边·Kecak',           cost:'¥120' },
    { id:'bl10', icon:'spa',        title:'Karma Beach Club',      sub:'私属海滩·全日',           cost:'¥680' },
    { id:'bl11', icon:'beach',      title:'Sundays Beach Club',    sub:'南湾私海滩·小白船',       cost:'¥420' },
    { id:'bl12', icon:'snorkel',    title:'Amed 潜水·沉船',         sub:'日本货轮残骸·浅潜',       cost:'¥520' },
    { id:'bl13', icon:'dinner',     title:'Locavore 当代餐席',     sub:'乌布·七道品味',           cost:'¥780/人' },
    { id:'bl14', icon:'sunset',     title:'Single Fin 周日黄昏',   sub:'Uluwatu·崖顶酒吧',         cost:'¥180' },
    { id:'bl15', icon:'helicopter', title:'直升机抵达酒店',         sub:'机场至 Nusa Dua',           cost:'¥3200' }
  ],
  default:[
    { id:'d1',  icon:'pin',      title:'地标巡礼',         sub:'城中名所·五处精选',         cost:'¥200' },
    { id:'d2',  icon:'food',     title:'在地风味餐席',     sub:'主厨推荐三家',               cost:'¥150/人' },
    { id:'d3',  icon:'bus',      title:'半日观光',         sub:'随车解说·城市轮廓',         cost:'¥120' },
    { id:'d4',  icon:'camera',   title:'出片机位',         sub:'拍摄点位五处',               cost:'免费' },
    { id:'d5',  icon:'craft',    title:'当地手作工坊',     sub:'半日·成品带走',             cost:'¥250' },
    { id:'d6',  icon:'market',   title:'夜市寻味',         sub:'黄昏出发·边走边吃',         cost:'¥180' },
    { id:'d7',  icon:'sunset',   title:'黄昏观景台',       sub:'城市落日·一杯小酌',         cost:'¥80' },
    { id:'d8',  icon:'mountain', title:'城郊山径',         sub:'半日轻徒步',                 cost:'¥60' },
    { id:'d9',  icon:'tea',      title:'老字号茶馆',       sub:'午后小憩·点心一份',         cost:'¥90' },
    { id:'d10', icon:'star',     title:'夜间漫步',         sub:'老城巷弄·不期而遇',         cost:'免费' },
    { id:'d11', icon:'pin',      title:'老城步行图',       sub:'一张地图·自由探索',         cost:'免费' },
    { id:'d12', icon:'food',     title:'小酒馆夜话',       sub:'微醺一晚·主厨小菜',         cost:'¥220/人' },
    { id:'d13', icon:'craft',    title:'本地市集淘宝',     sub:'老物件与新匠人',             cost:'¥120' },
    { id:'d14', icon:'camera',   title:'清晨街拍',         sub:'日出至九点·光最柔',         cost:'免费' },
    { id:'d15', icon:'mountain', title:'近郊一日游',       sub:'含交通与午餐',               cost:'¥320' }
  ]
};

const projectsFor = (dest, topStyle) => PROJECTS_BY_STYLE[`${dest}|${topStyle}`] || PROJECTS_BY_STYLE.default;

// ============ Helpers ============
const currentSeason = () => {
  const m = new Date().getMonth() + 1;
  if (m >= 3 && m <= 5) return 'spring';
  if (m >= 6 && m <= 8) return 'summer';
  if (m >= 9 && m <= 11) return 'autumn';
  return 'winter';
};
const SEASON_LABEL = { spring:'春', summer:'夏', autumn:'秋', winter:'冬' };
const MN = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
const PER_PAGE = 5;

const samplePool = (pool, n, seed) => {
  const arr = [...pool];
  for (let i = arr.length - 1; i > 0; i--) {
    const r = Math.abs(Math.sin(seed * 9301 + i * 49297)) * 233280;
    const j = Math.floor((r % 1) * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, n);
};

// 解析价格字符串："¥520"、"¥150/人"、"免费" → 数字
const parseCost = (cost) => {
  if (!cost || cost === '免费') return 0;
  const m = String(cost).match(/(\d+(?:\.\d+)?)/);
  return m ? Math.round(parseFloat(m[1])) : 0;
};

// 项目卡颜色 — 复用首页封面的 10 区域 tone（保证项目色彩跟发现页同样丰富）
const PROJECT_PALETTE = [
  { bg:'#e8d8c8', ink:'#5a3e2e' },  // 日本暖褐
  { bg:'#d8d4c4', ink:'#3a2e1e' },  // 中国砂米
  { bg:'#e6d4b8', ink:'#5e3e1e' },  // 泰国蜜橘
  { bg:'#cdd8c8', ink:'#2e4a3a' },  // 印尼森绿
  { bg:'#d4dce4', ink:'#2e3a4e' },  // 瑞士冷蓝
  { bg:'#e0d8e0', ink:'#3a2e3e' },  // 韩国紫粉
  { bg:'#d8e0d4', ink:'#2e4a2e' },  // 越南青苔
  { bg:'#cfd8db', ink:'#2e3a3e' },  // 冰岛雾灰
  { bg:'#cce0e0', ink:'#1e4a4a' },  // 海岛碧蓝
  { bg:'#cde0d8', ink:'#1e4a3e' }   // 菲律宾椰绿
];
const stylePalette = () => PROJECT_PALETTE;

// ============ 周末短途专属数据 ============
// 一页 6 处徒步路线：上 4 处广东（近）+ 下 2 处广西/福建（远）
// 每周更新一次（getWeekIdx 决定本周展示哪 6 个），点赞高的下周保留
const WEEKEND_DESTS_POOL = [
  // 广东 4 处 — 离近的优先
  { name:'罗浮山', region:'广东', sub:'惠州博罗 · 道教名山徒步',     likes: 38 },
  { name:'凤凰山', region:'广东', sub:'潮州凤凰单丛 · 茶山岩道',     likes: 24 },
  { name:'西樵山', region:'广东', sub:'佛山西樵 · 七十二峰云海',     likes: 31 },
  { name:'鼎湖山', region:'广东', sub:'肇庆鼎湖 · 北回归线绿洲',     likes: 19 },
  // 广西/福建 远 — 2 处
  { name:'八角寨', region:'广西', sub:'桂林资源 · 丹霞第一秀峰',     likes: 42 },
  { name:'三官山', region:'福建', sub:'宁德福鼎 · 海上仙山云海',     likes: 56 }
];

const WEEKEND_SLOTS = [
  { key:'fri-eve',  label:'周五晚',  sub:'下班后出发，夜车上山' },
  { key:'sat-day',  label:'周六白',  sub:'清晨出发，当天到山下' },
  { key:'next-fri', label:'下周五',  sub:'下下周末，提前准备' },
  { key:'next-sat', label:'下周六',  sub:'下下周末，慢慢启程' }
];

const WEEKEND_PROJECTS = [
  { id:'wp1',  icon:'hike',     title:'登顶徒步主线',   sub:'4-6 小时完成核心线路',     cost:'¥120' },
  { id:'wp2',  icon:'food',     title:'山下小馆吃饭',   sub:'当地老板家常菜',           cost:'¥80/人' },
  { id:'wp3',  icon:'bed',      title:'山间民宿一晚',   sub:'独立小院 · 山泉浴',         cost:'¥360' },
  { id:'wp4',  icon:'sunset',   title:'山顶等日落',     sub:'观景台 30 分钟前到位',     cost:'免费' },
  { id:'wp5',  icon:'star',     title:'夜观星空',       sub:'远离光污染 · 流星雨季',    cost:'免费' },
  { id:'wp6',  icon:'camera',   title:'摄影师机位带路', sub:'本地老师 · 出片机位 5 处', cost:'¥180' },
  { id:'wp7',  icon:'tea',      title:'山泉煮茶',       sub:'晨起煮一壶岩茶',           cost:'¥60' },
  { id:'wp8',  icon:'walk',     title:'山林夜走',       sub:'萤火虫小径 · 凉风',        cost:'¥90' },
  { id:'wp9',  icon:'mountain', title:'非主流徒步线',   sub:'当地向导带 · 4 小时',      cost:'¥260' },
  { id:'wp10', icon:'plane',    title:'山顶日出徒步',   sub:'凌晨出发 · 抢日出云海',    cost:'¥160' }
];

const WEEKEND_PROJECTS_PER_PAGE = 5;

// ============ Page ============
Page({
  data: {
    // 模式：null（选模式页）、'weekend'、'long'
    mode: null,
    modeCards: [],
    step: 1,
    // Step 1
    topStyle: null,
    styleCards: [],
    // 周末模式专属
    weekendDestList: [],
    weekendDest: '',
    weekendSlots: WEEKEND_SLOTS,
    weekendSlotKey: '',
    weekendProjects: [],
    weekendSelProjects: [],
    weekendProjectPage: 0,
    weekendIsLastPage: false,
    weekendPageRangeLabel: '',
    weekendNextPageLabel: '',
    weekendPublishLabel: '现在就出发',
    weekendCanPublish: false,
    // Step 2
    dest: '',
    customOpen: false,
    customActive: false,
    customDestText: '',
    destSeed: 1,
    season: '',
    seasonLabel: '',
    recommended: [],
    selectedFromPool: null,
    calY: new Date().getFullYear(),
    calM: new Date().getMonth(),
    calMonthName: '',
    calCells: [],
    rangeStart: null,
    rangeEnd: null,
    rangeStartLabel: '',
    rangeEndLabel: '',
    windowDays: 0,
    days: 7,
    canProceed: false,
    proceedHint: '— 选一处目的地 —',
    styleTone: { bg:'#eee', ink:'#2a201c' },
    // Step 3
    selProjects: [],
    projectPage: 0,
    projectItems: [],
    projectsTotal: 0,
    isLastPage: false,
    pageRangeLabel: '',
    nextPageLabel: '',
    publishLabel: '生成行程 · 0',
    canPublish: false,
    // toast
    toast: '',
    toastShow: false,

    _autoStepTimer: null,
    _autoFp: '',
    _toastTimer: null
  },

  onShow() {
    const tab = this.getTabBar && this.getTabBar();
    if (tab) tab.setData({ selected: 1 });
    this.refreshModeCards();
    if (this.data.mode === 'long') {
      this.refreshStyleCards();
      if (this.data.step === 2) this.refreshStep2();
      if (this.data.step === 3) this.refreshStep3();
    } else if (this.data.mode === 'weekend') {
      if (this.data.step === 1) this.refreshWeekendDests();
      if (this.data.step === 2) this.refreshWeekendProjects();
    }
  },

  // tab 间左右滑动切换
  onPageTouchStart(e) {
    const t = e.touches && e.touches[0];
    if (!t) return;
    this._tx = t.clientX;
    this._ty = t.clientY;
  },
  onPageTouchEnd(e) {
    const ct = e.changedTouches && e.changedTouches[0];
    if (!ct || this._tx == null) return;
    const dx = ct.clientX - this._tx;
    const dy = ct.clientY - this._ty;
    this._tx = null;
    if (Math.abs(dx) <= 80 || Math.abs(dx) <= Math.abs(dy) * 1.6) return;
    // 进入子层级时，左右滑都走"返回"，不切 tab
    if (this.data.mode) {
      if (dx > 0) this.goBackTop();
      return;
    }
    // 顶层（模式选择）才允许切 tab
    const TABS = ['/pages/home/home', '/pages/create/create', '/pages/me/me'];
    const cur = 1;
    if (dx < 0 && cur < TABS.length - 1) wx.switchTab({ url: TABS[cur + 1] });
    else if (dx > 0 && cur > 0) wx.switchTab({ url: TABS[cur - 1] });
  },

  // ---- 模式选择 ----
  refreshModeCards() {
    // 用 palette 取两个不同的 tone 做两块色块
    const palette = app.globalData.palette || [];
    const wkTone = palette[3] || { bg:'#cdd8c8', ink:'#2e4a3a' };  // 印尼森绿
    const lgTone = palette[4] || { bg:'#d4dce4', ink:'#2e3a4e' };  // 瑞士冷蓝
    const hikeSVG = (color) => 'data:image/svg+xml,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="7" r="2"/><path d="M20 9l-2 5-4 1 2 4-3 6M14 14l-4 2M18 18l4 2 2 6M8 26h16"/></svg>`);
    // 横向纸飞机：机头朝右 + 折线
    const planeSVG = (color) => 'data:image/svg+xml,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 32" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16 L37 7 L23 26 L16 18 Z"/><path d="M16 18 L37 7"/></svg>`);
    this.setData({
      modeCards: [
        { key:'weekend', title:'周末就出发', sub:'两三天，山下走走山上歇歇', bg: wkTone.bg, ink: wkTone.ink, glyph: hikeSVG(wkTone.ink) },
        { key:'long',    title:'好好计划一下', sub:'走远一点，准备久一点',   bg: lgTone.bg, ink: lgTone.ink, glyph: planeSVG(lgTone.ink) }
      ]
    });
  },

  pickMode(e) {
    const mode = e.currentTarget.dataset.mode;
    this.setData({ mode, step: 1 });
    if (mode === 'weekend') this.refreshWeekendDests();
    else this.refreshStyleCards();
  },

  goBackTop() {
    if (this.data.step > 1) {
      this.back();
    } else if (this.data.mode) {
      this.resetToModePicker();
    }
  },

  // 一键回到模式选择页（"周末就出发" / "好好计划一下" 二选一）
  resetToModePicker() {
    if (this.data._autoStepTimer) clearTimeout(this.data._autoStepTimer);
    this.setData({
      mode: null,
      step: 1,
      topStyle: null,
      dest: '',
      customOpen: false,
      customActive: false,
      customDestText: '',
      rangeStart: null,
      rangeEnd: null,
      selProjects: [],
      projectPage: 0,
      weekendDest: '',
      weekendSlotKey: '',
      weekendSelProjects: [],
      weekendProjectPage: 0,
      _autoFp: ''
    });
    this.refreshModeCards();
  },

  // 点击 step 圆点直接跳转
  jumpToStep(e) {
    const n = parseInt(e.currentTarget.dataset.n);
    if (!n || n === this.data.step) return;
    if (this.data.mode === 'weekend') {
      if (n === 2 && !(this.data.weekendDest && this.data.weekendSlotKey)) {
        wx.showToast({ title: '请先选地点和周末', icon: 'none' });
        return;
      }
      this.setData({ step: n });
      if (n === 1) this.refreshWeekendDests();
      else if (n === 2) this.refreshWeekendProjects();
    } else if (this.data.mode === 'long') {
      if (n === 2 && !this.data.topStyle) {
        wx.showToast({ title: '请先选风格', icon: 'none' });
        return;
      }
      if (n === 3 && !(this.data.dest && this.data.rangeStart && this.data.rangeEnd)) {
        wx.showToast({ title: '请先选地点和日期', icon: 'none' });
        return;
      }
      this.setData({ step: n });
      if (n === 1) this.refreshStyleCards();
      else if (n === 2) this.refreshStep2();
      else if (n === 3) this.refreshStep3();
    }
  },

  // ---- 周末模式 Step 1: 目的地 ----
  refreshWeekendDests() {
    const palette = app.globalData.palette || [];
    const liked = this.data._likedDests || {};
    const heartSVG = (color, filled) => {
      const fill = filled ? color : 'none';
      const inner = '<path d="M16 27s-12-7-12-15a7 7 0 0112-5 7 7 0 0112 5c0 8-12 15-12 15z"/>';
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="${fill}" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
      return 'data:image/svg+xml,' + encodeURIComponent(svg);
    };
    const list = WEEKEND_DESTS_POOL.map((d, i) => {
      const tone = palette[i % palette.length];
      const isLiked = !!liked[d.name];
      const likes = (d.likes || 0) + (isLiked ? 1 : 0);
      return {
        ...d,
        likes,
        liked: isLiked,
        bg: tone.bg,
        ink: tone.ink,
        heartIcon: heartSVG(tone.ink, isLiked),
        selected: this.data.weekendDest === d.name
      };
    });
    this.setData({ weekendDestList: list });
  },

  pickWeekendDest(e) {
    const name = e.currentTarget.dataset.name;
    this.setData({ weekendDest: name });
    this.refreshWeekendDests();
    // 选完 dest 时若 slot 已选 → 直接进 step 2 (项目)
    if (this.data.weekendSlotKey) {
      setTimeout(() => {
        this.setData({ step: 2 });
        this.refreshWeekendProjects();
      }, 250);
    }
  },

  toggleLikeDest(e) {
    const name = e.currentTarget.dataset.name;
    const liked = { ...(this.data._likedDests || {}) };
    liked[name] = !liked[name];
    this.setData({ _likedDests: liked });
    this.refreshWeekendDests();
  },

  // ---- 周末模式：选时间槽 ----
  pickWeekendSlot(e) {
    const key = e.currentTarget.dataset.key;
    this.setData({ weekendSlotKey: key });
    // 若 dest 已选 → 进 step 2 (项目)
    if (this.data.weekendDest) {
      setTimeout(() => {
        this.setData({ step: 2 });
        this.refreshWeekendProjects();
      }, 250);
    }
  },

  // ---- 周末模式 Step 3: 项目（10 个，每页 5 个） ----
  refreshWeekendProjects() {
    const palette = app.globalData.palette || [];
    const total = WEEKEND_PROJECTS.length;
    const totalPages = Math.max(1, Math.ceil(total / WEEKEND_PROJECTS_PER_PAGE));
    const page = Math.min(this.data.weekendProjectPage, totalPages - 1);
    const start = page * WEEKEND_PROJECTS_PER_PAGE;
    const end = Math.min(start + WEEKEND_PROJECTS_PER_PAGE, total);
    const items = WEEKEND_PROJECTS.slice(start, end).map((p, i) => {
      const tone = palette[(start + i) % palette.length];
      return {
        ...p,
        iconURI: projectIconURI(p.icon, tone.ink),
        iconBg: tone.bg,
        iconInk: tone.ink,
        selected: this.data.weekendSelProjects.includes(p.id)
      };
    });
    const isLastPage = page >= totalPages - 1;
    const priceTotal = this.data.weekendSelProjects.reduce((s, id) => {
      const it = WEEKEND_PROJECTS.find(p => p.id === id);
      return s + parseCost(it && it.cost);
    }, 0);
    const priceText = priceTotal > 0 ? ` · ¥${priceTotal}` : '';
    this.setData({
      weekendProjects: items,
      weekendProjectPage: page,
      weekendIsLastPage: isLastPage,
      weekendPageRangeLabel: `本地玩法 · ${start + 1}–${end} / ${total}`,
      weekendNextPageLabel: isLastPage ? '已看完 · 回到开头' : '还是没玩够',
      weekendPublishLabel: `现在就出发${priceText}`,
      weekendCanPublish: !!(this.data.weekendDest && this.data.weekendSlotKey)
    });
  },

  toggleWeekendProject(e) {
    const id = e.currentTarget.dataset.id;
    let sel = this.data.weekendSelProjects;
    sel = sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id];
    this.setData({ weekendSelProjects: sel });
    this.refreshWeekendProjects();
  },

  weekendNextOrLoop() {
    if (this.data.weekendIsLastPage) {
      this.setData({ weekendProjectPage: 0 });
    } else {
      this.setData({ weekendProjectPage: this.data.weekendProjectPage + 1 });
    }
    this.refreshWeekendProjects();
  },

  publishWeekend() {
    if (!this.data.weekendCanPublish) return;
    const { weekendDest, weekendSlotKey, weekendSelProjects } = this.data;
    const dest = WEEKEND_DESTS_POOL.find(d => d.name === weekendDest);
    if (!dest) return;
    const slot = WEEKEND_SLOTS.find(s => s.key === weekendSlotKey);

    // 推算具体日期
    const today = new Date(); today.setHours(0,0,0,0);
    const dow = today.getDay();
    let offset = 0;
    let dayCount = 2;
    if (slot.key === 'fri-eve') {
      // 本周五晚 → 周日返程：3 天 2 晚
      offset = ((5 - dow + 7) % 7) || 7;
      dayCount = 3;
    } else if (slot.key === 'sat-day') {
      // 本周六白天 → 2 天 1 晚
      offset = ((6 - dow + 7) % 7) || 7;
      dayCount = 2;
    } else if (slot.key === 'next-fri') {
      offset = ((5 - dow + 7) % 7) + 7;
      dayCount = 3;
    } else if (slot.key === 'next-sat') {
      offset = ((6 - dow + 7) % 7) + 7;
      dayCount = 2;
    }
    const startD = new Date(today.getTime() + offset * 86400000);
    const endD = new Date(startD.getTime() + (dayCount - 1) * 86400000);
    const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;

    // 总价
    const total = weekendSelProjects.reduce((s, id) => {
      const it = WEEKEND_PROJECTS.find(p => p.id === id);
      return s + parseCost(it && it.cost);
    }, 0);
    const budget = total > 0 ? `${total}` : '350-650';

    // itinerary
    const items = weekendSelProjects.map(id => WEEKEND_PROJECTS.find(p => p.id === id)).filter(Boolean);
    const itinerary = [];
    if (dayCount === 2) {
      itinerary.push({ day:1, title:'抵达 · 入住', sub:items[0] ? items[0].title : `${weekendDest} 山下集合` });
      itinerary.push({ day:2, title:'登顶徒步 · 返程', sub:items[1] ? items[1].title : '主线徒步 · 下午返程' });
    } else {
      itinerary.push({ day:1, title:'夜出发 · 抵达', sub:`${weekendDest} 山下夜宿` });
      itinerary.push({ day:2, title:'登顶徒步', sub:items[0] ? items[0].title : '主线 4-6 小时' });
      itinerary.push({ day:3, title:'返程', sub:items[1] ? items[1].title : '上午自由 · 午后启程' });
    }

    const trip = {
      id: Date.now(),
      title: `${weekendDest}徒步`,
      dest: `中国·${weekendDest}`,
      duration: `${dayCount}天${dayCount-1}晚`,
      start: fmt(startD),
      end: fmt(endD),
      max: 6,
      budget,
      cover: 'default',
      past: false,
      desc: `${weekendDest}周末徒步，${dest.sub}。`,
      tags: ['周末','徒步', dest.region],
      itinerary,
      publisher: app.globalData.user.name,
      publisherAv: app.globalData.user.avatar,
      availability: [{ name: app.globalData.user.name, avatar: app.globalData.user.avatar }]
    };

    app.globalData.trips.unshift(trip);
    this.showToast('行程已发布');
    this.resetAll();
    setTimeout(() => wx.switchTab({ url: '/pages/home/home' }), 800);
  },

  // ---- Step 1: 卡片渲染（注入 SVG glyph） ----
  refreshStyleCards() {
    const cards = TOP_STYLES.map(s => ({
      key: s.key,
      title: s.title,
      sub: s.sub,
      bg: s.tone.bg,
      ink: s.tone.ink,
      glyph: styleGlyphURI(s.key, s.tone.ink),
      selected: this.data.topStyle === s.key
    }));
    this.setData({ styleCards: cards });
  },

  pickStyle(e) {
    const key = e.currentTarget.dataset.key;
    this.setData({ topStyle: key });
    this.refreshStyleCards();
    setTimeout(() => {
      this.setData({ step: 2 });
      this.refreshStep2(true);
    }, 250);
  },

  // ---- Step 2: 目的地 + 日期 + 天数 ----
  refreshStep2(initial) {
    const season = currentSeason();
    const styleObj = TOP_STYLES.find(s => s.key === this.data.topStyle) || TOP_STYLES[0];
    const styleTone = styleObj.tone;
    const pool = (DESTS_BY_TOP_STYLE[this.data.topStyle] || {})[season] || [];
    const enrich = (d) => {
      const tone = app.toneOf(`${d.country}·${d.name}`);
      return { ...d, bg: tone.bg, ink: tone.ink };
    };
    const recommended = samplePool(pool, 6, this.data.destSeed).map(enrich);

    // 当前目的地是否在池子里
    let selectedFromPool = null;
    if (this.data.dest) {
      const inRecommended = recommended.find(d => d.name === this.data.dest);
      const inPool = pool.find(d => d.name === this.data.dest);
      if (inRecommended) selectedFromPool = inRecommended;
      else if (inPool) selectedFromPool = enrich(inPool);
    }

    // customActive：dest 已填但不在池子里（自定义或前一种风格保留过来的）
    const customActive = this.data.dest && !selectedFromPool;

    this.setData({
      season,
      seasonLabel: SEASON_LABEL[season],
      recommended,
      selectedFromPool,
      customActive,
      customOpen: this.data.customOpen || customActive,
      customDestText: customActive ? this.data.dest : (this.data.customDestText || ''),
      styleTone
    });
    this.renderCalendar();
    this.computeProceed();
  },

  refreshDestPool() {
    this.setData({ destSeed: this.data.destSeed + 1 });
    this.refreshStep2();
  },

  pickDest(e) {
    const name = e.currentTarget.dataset.name;
    this.setData({ dest: name, customOpen: false, customActive: false, customDestText: '' });
    this.refreshStep2();
    this.tryAutoNext();
  },

  resetDest() {
    this.setData({ dest: '', selectedFromPool: null, customOpen: false, customActive: false, customDestText: '' });
    this.computeProceed();
  },

  openCustom() {
    this.setData({ customOpen: true });
  },

  onCustomInput(e) {
    const v = e.detail.value;
    this.setData({ customDestText: v, dest: v });
    this.computeProceed();
    this.tryAutoNext();
  },

  closeCustomIfEmpty() {
    if (!this.data.dest) {
      this.setData({ customOpen: false, customActive: false });
    }
  },

  // Calendar
  renderCalendar() {
    const { calY: y, calM: m, rangeStart, rangeEnd, styleTone } = this.data;
    const tone = styleTone || { bg:'#eee', ink:'#2a201c' };
    const fd = new Date(y, m, 1).getDay();
    const dim = new Date(y, m + 1, 0).getDate();
    const t = new Date(); t.setHours(0, 0, 0, 0);
    const cells = [];
    for (let i = 0; i < fd; i++) cells.push({ empty: true });
    for (let d = 1; d <= dim; d++) {
      const dt = new Date(y, m, d);
      const dstr = `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
      const isPast = dt < t;
      const isStart = rangeStart === dstr;
      const isEnd = rangeEnd === dstr;
      const isEdge = isStart || isEnd;
      let inRange = false;
      if (rangeStart && rangeEnd) {
        const a = new Date(rangeStart), b = new Date(rangeEnd);
        const lo = a < b ? a : b, hi = a < b ? b : a;
        if (dt >= lo && dt <= hi) inRange = true;
      }
      let cellStyle = '';
      if (isEdge) cellStyle = `background:${tone.ink};color:#fff;`;
      else if (inRange) cellStyle = `background:${tone.bg};color:${tone.ink};`;
      cells.push({
        empty: false,
        day: d,
        dstr,
        isPast,
        isStart,
        isEnd,
        isEdge,
        inRange,
        ok: !isPast,
        cellStyle
      });
    }
    this.setData({ calCells: cells, calMonthName: MN[m] });
  },

  calPrev() {
    let { calY, calM } = this.data;
    calM--; if (calM < 0) { calM = 11; calY--; }
    this.setData({ calY, calM });
    this.renderCalendar();
  },

  calNext() {
    let { calY, calM } = this.data;
    calM++; if (calM > 11) { calM = 0; calY++; }
    this.setData({ calY, calM });
    this.renderCalendar();
  },

  calTap(e) {
    const ok = e.currentTarget.dataset.ok;
    const d = e.currentTarget.dataset.d;
    if (!ok || !d) return;
    let { rangeStart, rangeEnd } = this.data;
    if (!rangeStart || (rangeStart && rangeEnd)) {
      rangeStart = d; rangeEnd = null;
    } else {
      const a = new Date(rangeStart), b = new Date(d);
      if (b < a) { rangeStart = d; rangeEnd = this.data.rangeStart; }
      else { rangeEnd = d; }
    }
    this.setData({ rangeStart, rangeEnd });
    this.renderCalendar();
    this.computeProceed();
    this.tryAutoNext();
  },

  changeDays(e) {
    const dir = e.currentTarget.dataset.dir;
    let days = this.data.days;
    if (dir === 'minus') days = Math.max(1, days - 1);
    else days = Math.min(this.data.windowDays || 99, days + 1);
    this.setData({ days });
    this.computeProceed();
  },

  computeProceed() {
    const { rangeStart, rangeEnd, days, dest } = this.data;
    const windowDays = (rangeStart && rangeEnd) ? app.calcD(rangeStart, rangeEnd) : 0;
    const canProceed = !!(dest && rangeStart && rangeEnd && days >= 1 && days <= windowDays);
    let hint = '— 调整出行天数 —';
    if (!dest) hint = '— 选一处目的地 —';
    else if (!rangeStart || !rangeEnd) hint = '— 圈出一段日期 —';

    const fmtLong = (d) => {
      if (!d) return '';
      const m = new Date(d);
      return `${m.getMonth()+1}月${m.getDate()}日`;
    };
    this.setData({
      windowDays,
      canProceed,
      proceedHint: hint,
      rangeStartLabel: fmtLong(rangeStart),
      rangeEndLabel: fmtLong(rangeEnd)
    });
  },

  tryAutoNext() {
    const { canProceed, dest, rangeStart, rangeEnd } = this.data;
    if (!canProceed) return;
    const fp = `${dest}|${rangeStart}|${rangeEnd}`;
    if (this.data._autoFp === fp) return;
    if (this.data._autoStepTimer) clearTimeout(this.data._autoStepTimer);
    const timer = setTimeout(() => {
      this.data._autoFp = fp;
      this.setData({ step: 3 });
      this.refreshStep3();
    }, 600);
    this.data._autoStepTimer = timer;
  },

  // ---- Step 3: 项目 ----
  refreshStep3() {
    const all = projectsFor(this.data.dest, this.data.topStyle);
    const total = all.length;
    const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
    const page = Math.min(this.data.projectPage, totalPages - 1);
    const start = page * PER_PAGE;
    const end = Math.min(start + PER_PAGE, total);
    const palette = stylePalette(this.data.topStyle);

    // 项目卡：每个项目按全局位置取色，避免单调
    const items = all.slice(start, end).map((p, i) => {
      const tone = palette[(start + i) % palette.length];
      return {
        ...p,
        iconURI: projectIconURI(p.icon, tone.ink),
        iconBg: tone.bg,
        iconInk: tone.ink,
        selected: this.data.selProjects.includes(p.id)
      };
    });
    const isLastPage = page >= totalPages - 1;

    // 计算所选项目的总价（解析 "¥520" / "¥150/人" / "免费"）
    const totalPrice = (this.data.selProjects || []).reduce((sum, id) => {
      const item = all.find(it => it.id === id);
      return sum + parseCost(item && item.cost);
    }, 0);
    const priceText = totalPrice > 0 ? ` · ¥${totalPrice}` : '';

    this.setData({
      projectItems: items,
      projectsTotal: total,
      projectPage: page,
      isLastPage,
      pageRangeLabel: `本地热门 · ${start + 1}–${end} / ${total}`,
      nextPageLabel: isLastPage ? '已看完 · 回到开头' : '还是没玩够',
      publishLabel: `现在就出发${priceText}`,
      // 只要 dest + 日期 + 天数齐全就能发布；项目可选可不选
      canPublish: !!(this.data.dest && this.data.rangeStart && this.data.rangeEnd && this.data.days >= 1)
    });
  },

  toggleProject(e) {
    const id = e.currentTarget.dataset.id;
    let sel = this.data.selProjects;
    sel = sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id];
    this.setData({ selProjects: sel });
    this.refreshStep3();
  },

  nextOrLoop() {
    if (this.data.isLastPage) {
      this.setData({ projectPage: 0 });
    } else {
      this.setData({ projectPage: this.data.projectPage + 1 });
    }
    this.refreshStep3();
  },

  // ---- Step navigation ----
  back() {
    const step = this.data.step;
    if (step <= 1) return;
    this.setData({ step: step - 1 });
    if (step - 1 === 1) this.refreshStyleCards();
    if (step - 1 === 2) this.refreshStep2();
  },

  // ---- Publish ----
  publish() {
    if (!this.data.canPublish) return;
    const { dest, topStyle, days, rangeStart, rangeEnd, selProjects } = this.data;
    const items = projectsFor(dest, topStyle);
    const styleObj = TOP_STYLES.find(s => s.key === topStyle) || TOP_STYLES[0];
    const pool = Object.values(DESTS_BY_TOP_STYLE[topStyle] || {}).flat();
    const fromPool = pool.find(d => d.name === dest);
    // 自定义目的地兜底：含中文字符且不在池子里 → 当作中国境内
    const looksChinese = /[\u4e00-\u9fa5]/.test(dest) && !fromPool;
    const country = fromPool ? fromPool.country : (looksChinese ? '中国' : dest);
    const fullDest = fromPool || looksChinese ? `${country}·${dest}` : dest;
    const budget = `${(days * 0.6).toFixed(1)}k-${(days * 1.2).toFixed(1)}k`;

    const itinerary = [];
    const perDay = Math.max(1, Math.floor(selProjects.length / Math.max(1, days)));
    let idx = 0;
    for (let d = 1; d <= days; d++) {
      const ids = selProjects.slice(idx, idx + perDay);
      idx += perDay;
      const its = ids.map(id => items.find(it => it.id === id)).filter(Boolean);
      if (its.length > 0) {
        itinerary.push({
          day: d,
          title: its[0].title,
          sub: its.length > 1 ? `+ ${its.slice(1).map(i => i.title).join(' · ')}` : its[0].sub
        });
      } else {
        itinerary.push({ day: d, title: '自由活动', sub: '随心安排' });
      }
    }

    const coverKey = dest === '京都' ? 'kyoto'
      : dest === '巴厘岛' ? 'bali'
      : dest === '清迈' ? 'chiangmai'
      : (country === '瑞士') ? 'swiss'
      : (country === '中国' && /新疆|喀纳斯|独库/.test(dest)) ? 'xinjiang'
      : 'default';

    app.globalData.trips.unshift({
      id: Date.now(),
      title: `${styleObj.title} · ${dest}`,
      dest: fullDest,
      duration: `${days}天${days - 1}晚`,
      start: rangeStart,
      end: rangeEnd,
      max: 6,
      budget,
      cover: coverKey,
      past: false,
      desc: `${days} 天 ${dest} 之旅,${styleObj.sub}。AI 已根据你的偏好规划行程。`,
      tags: [styleObj.title, '同行招募'],
      itinerary,
      publisher: app.globalData.user.name,
      publisherAv: app.globalData.user.avatar,
      // 发布人自动成为第一个加入者
      availability: [{ name: app.globalData.user.name, avatar: app.globalData.user.avatar }]
    });

    this.showToast('🎉 行程已发布');
    this.resetAll();
    setTimeout(() => {
      wx.switchTab({ url: '/pages/home/home' });
    }, 800);
  },

  // 保存草稿（长途和周末两种 mode 共用）
  saveDraft() {
    const { mode, dest, weekendDest, weekendSlotKey, rangeStart, rangeEnd, days, topStyle } = this.data;
    let title, sub, fullDest;
    if (mode === 'weekend') {
      if (!weekendDest) {
        wx.showToast({ title: '至少选个目的地', icon: 'none' });
        return;
      }
      title = `${weekendDest}徒步`;
      fullDest = `中国·${weekendDest}`;
      sub = `草稿 · 周末 · 刚刚`;
    } else if (mode === 'long') {
      if (!dest) {
        wx.showToast({ title: '至少选个目的地', icon: 'none' });
        return;
      }
      title = dest;
      fullDest = dest;
      sub = `草稿 · 长途 · 刚刚`;
    } else {
      return;
    }
    const draft = {
      id: 'd' + Date.now(),
      title,
      dest: fullDest,
      sub,
      raw: { mode, dest, weekendDest, weekendSlotKey, rangeStart, rangeEnd, days, topStyle }
    };
    app.globalData.user.draftsData = app.globalData.user.draftsData || [];
    app.globalData.user.draftsData.unshift(draft);
    this.showToast('已存为草稿');
    this.resetAll();
    setTimeout(() => wx.switchTab({ url: '/pages/me/me' }), 700);
  },

  resetAll() {
    if (this.data._autoStepTimer) clearTimeout(this.data._autoStepTimer);
    this.setData({
      mode: null,
      step: 1,
      topStyle: null,
      dest: '',
      customOpen: false,
      customDestText: '',
      rangeStart: null,
      rangeEnd: null,
      days: 7,
      selProjects: [],
      projectPage: 0,
      weekendDest: '',
      weekendSlotKey: '',
      weekendSelProjects: [],
      _autoFp: ''
    });
    this.refreshModeCards();
  },

  showToast(msg) {
    if (this.data._toastTimer) clearTimeout(this.data._toastTimer);
    this.setData({ toast: msg, toastShow: true });
    this.data._toastTimer = setTimeout(() => {
      this.setData({ toastShow: false });
    }, 1800);
  }
});
