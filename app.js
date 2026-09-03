const store = require('./utils/store');

App({
  globalData: {
    user: { name: 'Hannah', avatar: '', authorized: false, colorIdx: 1, wishes: 5, fellows: 3 },
    trips: [],
    coverMap: {kyoto:'cover-kyoto',xinjiang:'cover-xinjiang',bali:'cover-bali',chiangmai:'cover-chiangmai',swiss:'cover-swiss',default:'cover-default'},
    emojiMap: {kyoto:'🍁',xinjiang:'🏔️',bali:'🌴',chiangmai:'🏮',swiss:'⛰️',default:'✈️'},
    regionTone: {
      '日本':       { bg:'#e8d8c8', ink:'#5a3e2e', accent:'#b8543a' },
      '中国':       { bg:'#d8d4c4', ink:'#3a2e1e', accent:'#7a5e3a' },
      '泰国':       { bg:'#e6d4b8', ink:'#5e3e1e', accent:'#b87a3a' },
      '印尼':       { bg:'#cdd8c8', ink:'#2e4a3a', accent:'#5e8a5e' },
      '瑞士':       { bg:'#d4dce4', ink:'#2e3a4e', accent:'#5e6e8a' },
      '韩国':       { bg:'#e0d8e0', ink:'#3a2e3e', accent:'#7a5e7a' },
      '越南':       { bg:'#d8e0d4', ink:'#2e4a2e', accent:'#5e8a4e' },
      '冰岛':       { bg:'#cfd8db', ink:'#2e3a3e', accent:'#5e7a8a' },
      '马尔代夫':   { bg:'#cce0e0', ink:'#1e4a4a', accent:'#3a8a8a' },
      '菲律宾':     { bg:'#cde0d8', ink:'#1e4a3e', accent:'#3a8a6a' },
      'default':    { bg:'#dcd2c4', ink:'#3a2e1e', accent:'#7a5e3a' }
    },
    macroRegion: {
      '中国':'中国',
      '日本':'东亚','韩国':'东亚',
      '泰国':'东南亚','印尼':'东南亚','越南':'东南亚','马来西亚':'东南亚','新加坡':'东南亚','菲律宾':'东南亚','柬埔寨':'东南亚','老挝':'东南亚','缅甸':'东南亚',
      '法国':'欧洲','意大利':'欧洲','西班牙':'欧洲','瑞士':'欧洲','德国':'欧洲','英国':'欧洲','希腊':'欧洲','荷兰':'欧洲','葡萄牙':'欧洲','冰岛':'欧洲','北欧':'欧洲','挪威':'欧洲','瑞典':'欧洲','芬兰':'欧洲',
      '澳大利亚':'大洋洲','新西兰':'大洋洲','斐济':'大洋洲',
      '美国':'美洲','加拿大':'美洲','墨西哥':'美洲','巴西':'美洲','阿根廷':'美洲','秘鲁':'美洲','古巴':'美洲',
      '土耳其':'中东·非洲','阿联酋':'中东·非洲','埃及':'中东·非洲','摩洛哥':'中东·非洲','南非':'中东·非洲','肯尼亚':'中东·非洲','坦桑尼亚':'中东·非洲','约旦':'中东·非洲','以色列':'中东·非洲',
      '马尔代夫':'海岛','毛里求斯':'海岛','塞舌尔':'海岛'
    },
    macroOrder: ['国内','国外','其他'],
    // 全局 10 色调色板（足迹/周末/项目卡复用）
    palette: [
      { bg:'#e8d8c8', ink:'#5a3e2e', accent:'#b8543a' },
      { bg:'#d8d4c4', ink:'#3a2e1e', accent:'#7a5e3a' },
      { bg:'#e6d4b8', ink:'#5e3e1e', accent:'#b87a3a' },
      { bg:'#cdd8c8', ink:'#2e4a3a', accent:'#5e8a5e' },
      { bg:'#d4dce4', ink:'#2e3a4e', accent:'#5e6e8a' },
      { bg:'#e0d8e0', ink:'#3a2e3e', accent:'#7a5e7a' },
      { bg:'#d8e0d4', ink:'#2e4a2e', accent:'#5e8a4e' },
      { bg:'#cfd8db', ink:'#2e3a3e', accent:'#5e7a8a' },
      { bg:'#cce0e0', ink:'#1e4a4a', accent:'#3a8a8a' },
      { bg:'#cde0d8', ink:'#1e4a3e', accent:'#3a8a6a' }
    ],
    weekendTone: {
      '广东': { bg:'#E5EBE2', ink:'#354238' },
      '福建': { bg:'#EFE7D7', ink:'#4E4030' },
      '广西': { bg:'#E8E4D2', ink:'#463E2C' }
    },
    weekendTrips: [
      { id:'w1', dest:'三官山',     region:'福建', days:'2 天 1 晚', when:'本周六出发', host:'阿洛', price:'¥520', sub:'宁德福鼎，海上仙山断崖云海' },
      { id:'w2', dest:'屏南白水洋', region:'福建', days:'2 天 1 晚', when:'下周五出发', host:'木青', price:'¥580', sub:'四亿年地貌 · 浅水石床' },
      { id:'w3', dest:'太姥山',     region:'福建', days:'2 天 1 晚', when:'本周日出发', host:'温言', price:'¥620', sub:'宁德海岸线之巅 · 石浪奇峰' },
      { id:'w4', dest:'八角寨',     region:'广西', days:'2 天 1 晚', when:'下周六出发', host:'沈知', price:'¥560', sub:'桂林资源 · 丹霞第一秀峰' },
      { id:'w5', dest:'猫儿山',     region:'广西', days:'3 天 2 晚', when:'本周五出发', host:'许澈', price:'¥860', sub:'2141米华南屋脊 · 高山草甸' },
      { id:'w6', dest:'凤凰山',     region:'广东', days:'2 天 1 晚', when:'下周日出发', host:'河野', price:'¥480', sub:'潮州凤凰单丛 · 茶山岩道' }
    ],
    // 通知（来自其他用户对当前用户行程的浏览/加入/关注）
    notifications: [],
    communityFootprints: [
      {city:'京都',     country:'日本',    count:142},
      {city:'清迈',     country:'泰国',    count:98},
      {city:'巴厘岛',   country:'印尼',    count:87},
      {city:'大理',     country:'中国',    count:215},
      {city:'拉萨',     country:'中国',    count:64},
      {city:'冰岛',     country:'冰岛',    count:31},
      {city:'马尔代夫', country:'马尔代夫',count:42},
      {city:'东京',     country:'日本',    count:189}
    ]
  },
  onLaunch() {
    store.bind(this.globalData);
    // 有存档就用存档，首次运行才灌示例数据
    this.ready = store.init(() => {
      this.initTrips();
      return {
        user: this.globalData.user,
        trips: this.globalData.trips,
        notifications: this.globalData.notifications
      };
    });
  },

  /**
   * 页面在 onShow 里用它包住 loadData，等数据层就绪再渲染。
   * 本地存储是同步的，实际只差一个微任务；换成云端时同一行代码依然成立。
   */
  whenReady(cb) {
    (this.ready || Promise.resolve()).then(cb).catch(err => {
      console.error('[app] 数据层初始化失败', err);
      cb();
    });
  },
  // 用 palette tone 生成头像（bg = 浅色调，文字 = 对应 ink 深色）
  buildUserAvatar() {
    const u = this.globalData.user;
    const palette = this.globalData.palette || [];
    const tone = palette[u.colorIdx || 0] || palette[0];
    const bg = (tone.bg || '#d8d4c4').replace('#', '');
    const ink = (tone.ink || '#3a2e1e').replace('#', '');
    return `https://ui-avatars.com/api/?name=${encodeURIComponent((u.name || 'U').slice(0, 1))}&background=${bg}&color=${ink}&size=80&font-size=0.45&bold=true`;
  },

  initTrips() {
    const mkAv = (n, bg) => `https://ui-avatars.com/api/?name=${encodeURIComponent(n.slice(0,1))}&background=${bg}&color=fff&size=80&font-size=0.45&bold=true`;
    const MA = {
      'Hannah': mkAv('H','c45d3e'),
      '子轩':   mkAv('轩','4a90a4'),
      '男朋友': mkAv('男','6e8a72'),
      '姨妈':   mkAv('姨','b58a5e'),
      '爸爸':   mkAv('爸','8a6e5e'),
      '妈妈':   mkAv('妈','b87a3a'),
      '王雯':   mkAv('雯','7a5e8a'),
      '郭芬':   mkAv('芬','3a8a8a'),
      '王颖':   mkAv('颖','8a5e7a'),
      '罗卓灵': mkAv('灵','5e8a4e')
    };
    // 使用调色板生成 Hannah 头像（默认 colorIdx=1 → 中国砂米）
    this.globalData.user.avatar = this.buildUserAvatar();
    MA.Hannah = this.globalData.user.avatar;  // 让 trips 的 publisherAv 也用同样的头像

    // 已收藏：用户收藏的别人发起的行程
    this.globalData.user.savedData = [
      { id:'s1', title:'京都红叶季',     publisher:'Mia',  date:'2026-11', tone: this.globalData.regionTone['日本'] },
      { id:'s2', title:'冰岛极光环岛',   publisher:'Yuki', date:'2026-12', tone: this.globalData.regionTone['冰岛'] },
      { id:'s3', title:'清迈瑜伽营',     publisher:'Leo',  date:'2026-09', tone: this.globalData.regionTone['泰国'] }
    ];
    this.globalData.user.savedTripIds = [];  // 真实收藏的 trip.id（来自 detail-sheet 收藏按钮）
    // 将发起：保存为草稿的未发布行程
    this.globalData.user.draftsData = [
      { id:'d1', title:'稻城亚丁', dest:'中国·四川', sub:'草稿 · 长途 · 2 天前' },
      { id:'d2', title:'阳朔漓江', dest:'中国·广西', sub:'草稿 · 周末 · 5 天前' }
    ];
    // 同道：用户关注的发起人
    this.globalData.user.fellowsData = [
      { id:'f1', name:'Mia',  avatar: mkAv('M','7a5e8a'), trips: 3, lastTrip: '东京下北泽' },
      { id:'f2', name:'Yuki', avatar: mkAv('Y','b58a5e'), trips: 5, lastTrip: '京都禅修营' },
      { id:'f3', name:'Leo',  avatar: mkAv('L','3a6b7d'), trips: 2, lastTrip: '清迈瑜伽营' }
    ];

    // 通知（其他人对你行程的互动 mock，me 页 stats 不再展示，留作底层数据）
    this.globalData.notifications = [
      { id:1, type:'join',   user:'王雯',   avatar:MA['王雯'],   tripId:1, tripTitle:'江苏 → 珠海 自驾', time:'2 小时前',  read:false },
      { id:2, type:'view',   user:'子轩',   avatar:MA['子轩'],   tripId:2, tripTitle:'北海道夏花徒步',    time:'昨天 21:08', read:false },
      { id:3, type:'join',   user:'罗卓灵', avatar:MA['罗卓灵'], tripId:1, tripTitle:'江苏 → 珠海 自驾', time:'昨天 14:22', read:false },
      { id:4, type:'follow', user:'郭芬',   avatar:MA['郭芬'],   tripId:0, tripTitle:'',                  time:'3 天前',    read:true  },
      { id:5, type:'view',   user:'王颖',   avatar:MA['王颖'],   tripId:1, tripTitle:'江苏 → 珠海 自驾', time:'5 天前',    read:true  }
    ];

    this.globalData.trips = [
      // ===== 出发在即 =====
      // 6 月中旬：江苏 → 珠海 自驾，1800km 沿途穿江浙→江西→武夷→闽南→潮汕→广东
      {id:1,title:'江苏 → 珠海 自驾',dest:'中国·珠海',start:'2026-06-15',end:'2026-06-22',duration:'8天7晚',max:4,budget:'4.8k-7.6k/人',cover:'default',past:false,publisher:'Hannah',publisherAv:MA.Hannah,
        desc:'从苏南一路向南，跨江浙、过闽北、走粤东，沿途武夷岩茶、潮汕牛肉、广州烟火，最后落在珠海情侣路看落日。',
        tags:['自驾','美食','跨省'],
        availability:[{name:'Hannah',avatar:MA.Hannah}],
        itinerary:[
          {day:1,title:'江苏出发 → 杭州',sub:'西湖夜·南山路'},
          {day:2,title:'杭州 → 景德镇',sub:'青花瓷·窑火夜市'},
          {day:3,title:'景德镇 → 武夷山',sub:'山下休整·夜茶馆'},
          {day:4,title:'武夷山徒步',sub:'天游峰·九曲溪·岩茶院'},
          {day:5,title:'武夷山 → 厦门',sub:'鼓浪屿·沙茶面'},
          {day:6,title:'厦门 → 潮汕',sub:'汕头牛肉火锅·潮州古城'},
          {day:7,title:'潮汕 → 广州',sub:'西关老城·早茶'},
          {day:8,title:'广州 → 珠海',sub:'抵达·情侣路落日'}
        ]},
      // 7 月：日本（夏花北海道）
      {id:2,title:'北海道夏花徒步',dest:'日本·北海道',start:'2026-07-10',end:'2026-07-16',duration:'7天6晚',max:6,budget:'12k-18k/人',cover:'default',past:false,publisher:'Hannah',publisherAv:MA.Hannah,
        desc:'富良野薰衣草、美瑛拼布之路、小樽运河，避开本州酷暑，七月正是北海道最舒展的季节。',
        tags:['夏花','徒步','摄影'],
        availability:[{name:'Hannah',avatar:MA.Hannah},{name:'子轩',avatar:MA['子轩']}],
        itinerary:[
          {day:1,title:'抵达札幌',sub:'大通公园·拉面横丁'},
          {day:2,title:'札幌 → 富良野',sub:'紫色薰衣草田'},
          {day:3,title:'美瑛拼布之路',sub:'青池·四季彩之丘'},
          {day:4,title:'富良野 → 小樽',sub:'移动日·和牛晚餐'},
          {day:5,title:'小樽运河',sub:'北一硝子·音乐盒堂'},
          {day:6,title:'小樽 → 札幌',sub:'狸小路购物'},
          {day:7,title:'札幌返程',sub:'机场新千岁·土产'}
        ]},

      // ===== 可栖（按时间倒序） =====
      // 2025 年研究生毕业：南澳岛（爸妈 + 男朋友）
      {id:100,title:'南澳岛环岛',dest:'中国·南澳岛',start:'2025-07-10',end:'2025-07-14',duration:'5天4晚',budget:'2.4k-3.6k/人',cover:'default',past:true,publisher:'Hannah',publisherAv:MA.Hannah,
        desc:'研究生毕业的夏天，和爸妈、男朋友一起，南澳岛吃海鲜、看灯塔、骑环岛公路。',
        tags:['毕业','环岛','家人'],
        itinerary:[
          {day:1,title:'汕头集合',sub:'抵达 · 牛肉火锅'},
          {day:2,title:'跨海大桥 → 南澳',sub:'入住青澳湾'},
          {day:3,title:'环岛骑行',sub:'青澳湾 → 北回归线广场 → 总兵府'},
          {day:4,title:'灯塔与海鲜',sub:'长山尾灯塔 · 渔家晚餐'},
          {day:5,title:'返程',sub:'潮州古城停留'}
        ],
        participants:[
          {name:'Hannah',avatar:MA.Hannah},
          {name:'男朋友',avatar:MA['男朋友']},
          {name:'爸爸',avatar:MA['爸爸']},
          {name:'妈妈',avatar:MA['妈妈']}
        ],
        album:[
          {id:101,url:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=400&fit=crop',uploader:'男朋友',avatar:MA['男朋友'],date:'2025-07-11',caption:'青澳湾的清晨，海风带咸',likes:18},
          {id:102,url:'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=400&h=400&fit=crop',uploader:'妈妈',avatar:MA['妈妈'],date:'2025-07-12',caption:'灯塔下的合影，第一次全家出游',likes:24},
          {id:103,url:'https://images.unsplash.com/photo-1543158266-0066955047b0?w=400&h=400&fit=crop',uploader:'Hannah',avatar:MA.Hannah,date:'2025-07-13',caption:'渔家晚餐 · 爸爸点的青蟹好甜',likes:15}
        ]},
      // 2024 年研二暑假：菲律宾·宿务（男朋友）
      {id:101,title:'菲律宾·宿务',dest:'菲律宾·宿务',start:'2024-07-15',end:'2024-07-22',duration:'8天7晚',budget:'6.5k-9.5k/人',cover:'default',past:true,publisher:'Hannah',publisherAv:MA.Hannah,
        desc:'研二的暑假，和男朋友的第一次海岛潜水之旅，见到了野生鲸鲨。',
        tags:['潜水','跳岛','鲸鲨'],
        itinerary:[
          {day:1,title:'抵达宿务',sub:'Cebu City 老城'},
          {day:2,title:'Mactan 跳岛',sub:'浮潜·Hilutungan'},
          {day:3,title:'Oslob 鲸鲨共游',sub:'凌晨出发·清晨下水'},
          {day:4,title:'转薄荷岛',sub:'巧克力山·眼镜猴'},
          {day:5,title:'薄荷岛潜水',sub:'Balicasag·珊瑚墙'},
          {day:6,title:'返回宿务',sub:'白沙滩·烧烤'},
          {day:7,title:'麦哲伦十字架',sub:'圣婴大教堂·老街'},
          {day:8,title:'返程',sub:'宿务机场'}
        ],
        participants:[
          {name:'Hannah',avatar:MA.Hannah},
          {name:'男朋友',avatar:MA['男朋友']}
        ],
        album:[
          {id:201,url:'https://images.unsplash.com/photo-1518635017498-87f514b751ba?w=400&h=400&fit=crop',uploader:'男朋友',avatar:MA['男朋友'],date:'2024-07-17',caption:'第一次和鲸鲨同游 · 怕得发抖又不想离开',likes:32},
          {id:202,url:'https://images.unsplash.com/photo-1543158266-0066955047b0?w=400&h=400&fit=crop',uploader:'Hannah',avatar:MA.Hannah,date:'2024-07-19',caption:'薄荷岛 Balicasag 的珊瑚像彩虹',likes:18},
          {id:203,url:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=400&fit=crop',uploader:'男朋友',avatar:MA['男朋友'],date:'2024-07-20',caption:'白沙滩傍晚 · 烧烤店老板送的椰子',likes:24}
        ]},
      // 2022 年大学毕业：恩施大峡谷（男朋友）
      {id:102,title:'恩施大峡谷',dest:'中国·恩施',start:'2022-07-15',end:'2022-07-20',duration:'6天5晚',budget:'3.6k-5.4k/人',cover:'default',past:true,publisher:'Hannah',publisherAv:MA.Hannah,
        desc:'大学毕业那年和男朋友自驾湖北恩施，云龙地缝、大峡谷七星寨，山雨忽至，石板路湿亮。',
        tags:['毕业','自驾','峡谷'],
        itinerary:[
          {day:1,title:'抵达恩施',sub:'女儿城 · 土家小炒'},
          {day:2,title:'大峡谷七星寨',sub:'一炷香 · 绝壁栈道'},
          {day:3,title:'云龙地缝',sub:'三叠瀑 · 地心隧道'},
          {day:4,title:'狮子关',sub:'水上栈道·冷雨忽至'},
          {day:5,title:'土司城',sub:'摔碗酒 · 西兰卡普织锦'},
          {day:6,title:'返程',sub:'恩施许家坪机场'}
        ],
        participants:[
          {name:'Hannah',avatar:MA.Hannah},
          {name:'男朋友',avatar:MA['男朋友']}
        ],
        album:[
          {id:301,url:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',uploader:'男朋友',avatar:MA['男朋友'],date:'2022-07-16',caption:'七星寨绝壁栈道 · 第一次手心冒汗',likes:21},
          {id:302,url:'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=400&h=400&fit=crop',uploader:'Hannah',avatar:MA.Hannah,date:'2022-07-17',caption:'云龙地缝晨雾 · 像走进地心',likes:14}
        ]},
      // 2018 年高考毕业：云南·大理 + 丽江（王雯/郭芬/王颖/罗卓灵）
      {id:103,title:'大理·丽江',dest:'中国·大理',start:'2018-07-15',end:'2018-07-22',duration:'8天7晚',budget:'4k-6k/人',cover:'default',past:true,publisher:'Hannah',publisherAv:MA.Hannah,
        desc:'高考结束后第一次出远门，五个女生洱海骑行，丽江古城听民谣，玉龙雪山看蓝月谷。',
        tags:['高考','古城','姐妹'],
        itinerary:[
          {day:1,title:'抵达大理',sub:'入住古城·人民路夜市'},
          {day:2,title:'洱海环湖骑行',sub:'喜洲·才村·双廊'},
          {day:3,title:'苍山感通索道',sub:'清碧溪·茶马古道'},
          {day:4,title:'大理 → 丽江',sub:'高铁两小时'},
          {day:5,title:'丽江古城',sub:'四方街·酒吧街'},
          {day:6,title:'玉龙雪山',sub:'蓝月谷·白水河'},
          {day:7,title:'束河古镇',sub:'纳西木府·拉市海'},
          {day:8,title:'返程',sub:'丽江三义机场'}
        ],
        participants:[
          {name:'Hannah',avatar:MA.Hannah},
          {name:'王雯',avatar:MA['王雯']},
          {name:'郭芬',avatar:MA['郭芬']},
          {name:'王颖',avatar:MA['王颖']},
          {name:'罗卓灵',avatar:MA['罗卓灵']}
        ],
        album:[
          {id:401,url:'https://images.unsplash.com/photo-1561680524-94e1d6f5e3f8?w=400&h=400&fit=crop',uploader:'Hannah',avatar:MA.Hannah,date:'2018-07-16',caption:'洱海日出 · 五个人在堤上喊',likes:31},
          {id:402,url:'https://images.unsplash.com/photo-1528164344705-47542687000d?w=400&h=400&fit=crop',uploader:'王雯',avatar:MA['王雯'],date:'2018-07-19',caption:'丽江酒吧街 · 王颖被点名上台唱歌',likes:24},
          {id:403,url:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',uploader:'罗卓灵',avatar:MA['罗卓灵'],date:'2018-07-20',caption:'玉龙雪山 · 海拔上去后郭芬开始头疼',likes:28}
        ]},
      // 2015 年初中毕业：四川·九寨沟 + 黄龙（姨妈）
      {id:104,title:'九寨沟·黄龙',dest:'中国·九寨沟',start:'2015-07-12',end:'2015-07-18',duration:'7天6晚',budget:'3.2k-4.8k/人',cover:'default',past:true,publisher:'Hannah',publisherAv:MA.Hannah,
        desc:'初三毕业的夏天，姨妈带我远行，第一次坐高原大巴，被九寨水色震撼。',
        tags:['第一次','水色','童年'],
        itinerary:[
          {day:1,title:'抵达成都',sub:'宽窄巷子·火锅'},
          {day:2,title:'成都 → 九寨沟',sub:'大巴 8 小时·沟口入住'},
          {day:3,title:'九寨沟一日（树正沟）',sub:'五花海·火花海'},
          {day:4,title:'九寨沟（日则沟）',sub:'长海·五彩池'},
          {day:5,title:'九寨 → 黄龙',sub:'雪宝顶垭口翻越'},
          {day:6,title:'黄龙景区',sub:'五彩池·主峰栈道'},
          {day:7,title:'返成都',sub:'机场返程'}
        ],
        participants:[
          {name:'Hannah',avatar:MA.Hannah},
          {name:'姨妈',avatar:MA['姨妈']}
        ],
        album:[
          {id:501,url:'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=400&fit=crop',uploader:'Hannah',avatar:MA.Hannah,date:'2015-07-14',caption:'五花海 · 我说水怎么会是这种蓝',likes:11},
          {id:502,url:'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=400&h=400&fit=crop',uploader:'姨妈',avatar:MA['姨妈'],date:'2015-07-15',caption:'树正瀑布 · 姨妈拍我看得发呆',likes:9}
        ]}
    ];
  },
  fmtD(d) {
    const m = new Date(d);
    return `${m.getMonth()+1}月${m.getDate()}日`;
  },
  calcD(s, e) {
    return Math.ceil((new Date(e) - new Date(s)) / 86400000) + 1;
  },
  // 更新用户头像底色（10 色调色板中选一个），同步刷新所有相关 trip 中本人头像
  setUserColorIdx(idx) {
    this.globalData.user.colorIdx = idx;
    this.globalData.user.avatar = this.buildUserAvatar();
    store.user.update({ colorIdx: idx, avatar: this.globalData.user.avatar });
    const u = this.globalData.user;
    (this.globalData.trips || []).forEach(t => {
      if (t.publisher === u.name) t.publisherAv = u.avatar;
      (t.participants || []).forEach(p => { if (p.name === u.name) p.avatar = u.avatar; });
      (t.availability || []).forEach(p => { if (p.name === u.name) p.avatar = u.avatar; });
    });
  },

  toneOf(dest) {
    const country = (dest || '').split('·')[0];
    return this.globalData.regionTone[country] || this.globalData.regionTone.default;
  },
  macroOf(dest) {
    const country = (dest || '').split('·')[0];
    if (!country) return '其他';
    return country === '中国' ? '国内' : '国外';
  },
  // 子大区（东亚 / 东南亚 / 欧洲 …）— 用作封面小字。
  // 当子区与国家同名（中国 → 中国）时返回空，避免重复
  subRegionOf(dest) {
    const country = (dest || '').split('·')[0];
    const sub = this.globalData.macroRegion[country] || '';
    return sub === country ? '' : sub;
  }
});
