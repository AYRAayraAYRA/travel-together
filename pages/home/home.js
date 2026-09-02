const app = getApp();

// 当年第几周 — 周末卡颜色每周一换
const getWeekIdx = () => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const days = Math.floor((now - start) / 86400000);
  return Math.floor(days / 7);
};

// 定位针 SVG（倒水滴 + 中间圆点）
const pinIconURI = (color) => {
  const inner = '<path d="M16 28s-8-8-8-15a8 8 0 0116 0c0 7-8 15-8 15z"/><circle cx="16" cy="13" r="3"/>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
};

Page({
  data: {
    isPersonal: false,
    personalFootprints: [],
    footprintCount: 0,
    communityFootprints: [],
    communityArrivals: '',
    weekendItems: [],
    groups: [],
    futureCount: 0,
    detailTrip: null,
    // 加入行程弹层
    joinTrip: null,
    joinUserStart: '',
    joinUserEnd: '',
    joinUserStartLabel: '',
    joinUserEndLabel: '',
    joinDateOutOfRange: false,
    // 添加足迹弹层
    showAddFp: false,
    addFpDest: '',
    addFpDate: '',
    addFpCompanions: '',
    addFpDesc: ''
  },

  onShow() {
    const tab = this.getTabBar && this.getTabBar();
    if (tab) tab.setData({ selected: 0 });
    this.loadData();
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
    if (this.data.detailTrip || this.data.joinTrip || this.data.showAddFp) return;
    const TABS = ['/pages/home/home', '/pages/create/create', '/pages/me/me'];
    const cur = 0;
    if (dx < 0 && cur < TABS.length - 1) wx.switchTab({ url: TABS[cur + 1] });
    else if (dx > 0 && cur > 0) wx.switchTab({ url: TABS[cur - 1] });
  },

  loadData() {
    const { trips, weekendTrips, communityFootprints, user, macroOrder, palette } = app.globalData;

    // ---- Footprints (个人足迹，横滑卡片) ----
    const userPast = trips
      .filter(t => t.past && (t.participants || []).some(p => p.name === user.name))
      .sort((a, b) => new Date(b.start) - new Date(a.start));
    const isPersonal = userPast.length > 0;

    const personalFootprints = userPast.map(t => {
      const country = t.dest.split('·')[0];
      const city = t.dest.split('·')[1] || country;
      const tone = app.toneOf(t.dest);
      const d = new Date(t.start);
      const companions = (t.participants || []).filter(p => p.name !== user.name).length;
      return {
        id: t.id,
        country,
        city,
        yearMonth: `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}`,
        companionsLabel: companions > 0 ? `和 ${companions} 人` : '独自',
        bg: tone.bg,
        ink: tone.ink,
        accent: tone.accent
      };
    });
    // 相邻颜色去重：若与上一段相同 tone，则换一个 palette 颜色
    for (let i = 1; i < personalFootprints.length; i++) {
      if (personalFootprints[i].bg === personalFootprints[i - 1].bg) {
        // 在 palette 找一个和上一段不同的
        const alt = palette.find(p => p.bg !== personalFootprints[i - 1].bg
          && p.bg !== (personalFootprints[i + 1] && personalFootprints[i + 1].bg));
        if (alt) {
          personalFootprints[i].bg = alt.bg;
          personalFootprints[i].ink = alt.ink;
          personalFootprints[i].accent = alt.accent;
        }
      }
    }

    const community = communityFootprints.map(c => {
      const tone = app.toneOf(c.country);
      return { ...c, bg: tone.bg, ink: tone.ink, accent: tone.accent };
    });
    const communityArrivals = communityFootprints
      .reduce((a, b) => a + b.count, 0)
      .toLocaleString();

    // ---- Weekend band（每周一换的同一颜色，6 张同 tone）----
    const weekTone = palette[getWeekIdx() % palette.length];
    const weekendItems = weekendTrips.map(it => {
      return {
        ...it,
        regionUp: it.region.toUpperCase(),
        bg: weekTone.bg,
        ink: weekTone.ink
      };
    });

    // ---- Grouped future trips by macro region ----
    const future = trips
      .filter(t => !t.past)
      .sort((a, b) => new Date(a.start) - new Date(b.start));

    const groupMap = new Map();
    future.forEach(t => {
      const region = app.macroOf(t.dest);
      if (!groupMap.has(region)) groupMap.set(region, []);
      groupMap.get(region).push(this.makeTripCard(t));
    });

    const groups = [...groupMap.entries()]
      .sort((a, b) => macroOrder.indexOf(a[0]) - macroOrder.indexOf(b[0]))
      .map(([region, list]) => ({ region, trips: list }));

    this.setData({
      isPersonal,
      personalFootprints,
      footprintCount: userPast.length,
      communityFootprints: community,
      communityArrivals,
      weekendItems,
      groups,
      futureCount: future.length
    });
  },

  makeTripCard(t) {
    const tone = app.toneOf(t.dest);
    const country = (t.dest || '').split('·')[0];
    const place = (t.dest || '').split('·')[1] || country;
    const pp = t.past ? (t.participants || []) : (t.availability || []);
    const avs = pp.slice(0, 3).map(p => p.avatar);
    return {
      id: t.id,
      title: t.title,
      country,
      countryUp: country.toUpperCase(),
      place,
      subRegion: app.subRegionOf(t.dest),
      duration: t.duration || '',
      budget: t.budget,
      bg: tone.bg,
      ink: tone.ink,
      accent: tone.accent,
      pinIconURI: pinIconURI(tone.ink),
      avs,
      hasJoined: pp.length > 0
    };
  },

  openDetail(e) {
    const id = e.currentTarget.dataset.id;
    const trip = app.globalData.trips.find(t => t.id === id || t.id == id);
    if (trip) this.setData({ detailTrip: trip });
  },

  closeDetail() {
    this.setData({ detailTrip: null });
  },

  onJoinTrip(e) {
    const tripId = e.detail && e.detail.id;
    const trip = (app.globalData.trips || []).find(t => t.id === tripId || t.id == tripId);
    if (!trip) {
      wx.showToast({ title: '已申请加入', icon: 'none' });
      this.closeDetail();
      return;
    }
    this.closeDetail();
    setTimeout(() => {
      this.setData({
        joinTrip: {
          id: trip.id,
          title: trip.title,
          publisher: trip.publisher,
          start: trip.start,
          end: trip.end,
          startLabel: app.fmtD(trip.start),
          endLabel: app.fmtD(trip.end),
          budget: trip.budget
        },
        joinUserStart: trip.start,
        joinUserEnd: trip.end,
        joinUserStartLabel: app.fmtD(trip.start),
        joinUserEndLabel: app.fmtD(trip.end),
        joinDateOutOfRange: false
      });
    }, 200);
  },

  closeJoinModal() {
    this.setData({ joinTrip: null });
  },

  onJoinUserStartChange(e) {
    const v = e.detail.value;
    this.setData({ joinUserStart: v, joinUserStartLabel: app.fmtD(v) });
    this.computeJoinRange();
  },

  onJoinUserEndChange(e) {
    const v = e.detail.value;
    this.setData({ joinUserEnd: v, joinUserEndLabel: app.fmtD(v) });
    this.computeJoinRange();
  },

  computeJoinRange() {
    const t = this.data.joinTrip;
    if (!t) return;
    const us = new Date(this.data.joinUserStart);
    const ue = new Date(this.data.joinUserEnd);
    const ts = new Date(t.start);
    const te = new Date(t.end);
    this.setData({ joinDateOutOfRange: us < ts || ue > te });
  },

  confirmJoin() {
    const j = this.data.joinTrip;
    if (!j) return;
    const trip = (app.globalData.trips || []).find(t => t.id === j.id);
    if (trip) {
      const u = app.globalData.user;
      trip.availability = trip.availability || [];
      if (!trip.availability.find(p => p.name === u.name)) {
        trip.availability.push({ name: u.name, avatar: u.avatar });
      }
    }
    this.setData({ joinTrip: null });
    this.loadData();
    wx.showToast({ title: '已加入行程', icon: 'none' });
  },

  onFollowPublisher() {
    wx.showToast({ title: '已关注发起人', icon: 'none' });
  },

  onDeleteTrip(e) {
    const id = e.detail.id;
    app.globalData.trips = (app.globalData.trips || []).filter(t => t.id !== id && t.id != id);
    this.closeDetail();
    this.loadData();
    wx.showToast({ title: '行程已删除', icon: 'none' });
  },

  // ===== 添加足迹弹层 =====
  openAddFootprint() {
    this.setData({ showAddFp: true });
  },
  closeAddFootprint() {
    this.setData({
      showAddFp: false,
      addFpDest: '', addFpDate: '', addFpCompanions: '', addFpDesc: ''
    });
  },
  stopTap() { /* 阻止冒泡 */ },
  onAddFpDest(e) { this.setData({ addFpDest: e.detail.value }); },
  onAddFpDate(e) { this.setData({ addFpDate: e.detail.value }); },
  onAddFpCompanions(e) { this.setData({ addFpCompanions: e.detail.value }); },
  onAddFpDesc(e) { this.setData({ addFpDesc: e.detail.value }); },

  submitAddFootprint() {
    const { addFpDest, addFpDate, addFpCompanions, addFpDesc } = this.data;
    if (!addFpDest.trim()) {
      wx.showToast({ title: '请填写目的地', icon: 'none' });
      return;
    }
    const m = (addFpDate || '').trim().match(/^(\d{4})[.\-\/](\d{1,2})$/);
    if (!m) {
      wx.showToast({ title: '日期格式：2023.05', icon: 'none' });
      return;
    }
    const year = m[1];
    const month = String(m[2]).padStart(2, '0');
    const startDate = `${year}-${month}-10`;
    const endDate = `${year}-${month}-16`;
    const compCount = Math.max(0, parseInt(addFpCompanions) || 0);

    // 解析目的地：含 "·" 直接用，否则当国内
    const dest = addFpDest.trim().includes('·')
      ? addFpDest.trim()
      : `中国·${addFpDest.trim()}`;

    // 模拟同行人头像
    const mkAv = (n, bg) => `https://ui-avatars.com/api/?name=${encodeURIComponent(n.slice(0,1))}&background=${bg}&color=fff&size=80&font-size=0.45&bold=true`;
    const mockNames = ['同行','旅伴','朋友','故人'];
    const mockBg = ['8a6e5e','6e8a72','8a7e5e','5e7e8a'];
    const user = app.globalData.user;
    const participants = [{ name: user.name, avatar: user.avatar }];
    for (let i = 0; i < compCount; i++) {
      participants.push({
        name: `${mockNames[i % mockNames.length]}${i + 1}`,
        avatar: mkAv('伴', mockBg[i % mockBg.length])
      });
    }

    const place = dest.split('·')[1] || dest.split('·')[0];
    const trip = {
      id: Date.now(),
      title: place,
      dest,
      start: startDate,
      end: endDate,
      duration: '',
      cover: 'default',
      past: true,
      publisher: user.name,
      publisherAv: user.avatar,
      desc: (addFpDesc || '').trim() || `${place}留下的一段记忆。`,
      tags: ['足迹'],
      itinerary: [],
      participants
    };

    app.globalData.trips.push(trip);
    this.closeAddFootprint();
    this.loadData();
    wx.showToast({ title: '足迹已添加', icon: 'none' });
  },

  openWeekend(e) {
    const id = e.currentTarget.dataset.id;
    const item = (app.globalData.weekendTrips || []).find(w => w.id === id);
    if (!item) return;
    this.setData({ detailTrip: this.makeWeekendTrip(item) });
  },

  makeWeekendTrip(item) {
    // Parse "X 天 Y 晚" → 天数
    const dm = (item.days || '').match(/(\d+)\s*天/);
    const dayCount = dm ? parseInt(dm[1]) : 2;

    // Parse "本周X / 下周X" → 起始日期偏移
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const dow = today.getDay();
    const targetMap = { 五: 5, 六: 6, 日: 0 };
    let dayOffset = 5;
    const m = (item.when || '').match(/(本周|下周)([五六日])出发/);
    if (m) {
      const target = targetMap[m[2]];
      let diff = (target - dow + 7) % 7;
      if (diff === 0) diff = 7; // 当天算下一个
      if (m[1] === '下周') diff += 7;
      dayOffset = diff;
    }
    const start = new Date(today.getTime() + dayOffset * 86400000);
    const end = new Date(start.getTime() + (dayCount - 1) * 86400000);
    const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    // Parse 名额
    let max = 4, filled = 0;
    let s = item.slots || '';
    let mFull = s.match(/已满\s*(\d+)\/(\d+)/);
    let mLeft = s.match(/还差\s*(\d+)\s*人/);
    if (mFull) { filled = parseInt(mFull[1]); max = parseInt(mFull[2]); }
    else if (mLeft) { filled = max - parseInt(mLeft[1]); }

    // 构造 host 头像（基于姓名生成）
    const mkAv = (n, bg) => `https://ui-avatars.com/api/?name=${encodeURIComponent(n.slice(0, 1))}&background=${bg}&color=fff&size=80&font-size=0.45&bold=true`;

    // 模拟 availability：填充人数对应虚拟头像
    const mockBg = ['8a6e5e', '6e8a72', '8a7e5e', '5e7e8a', '8a5e7a'];
    const mockNames = [item.host, '阿夏', '宇鹿', '云溪', '川见'];
    const availability = [];
    for (let i = 0; i < filled; i++) {
      availability.push({
        name: mockNames[i] || `同行${i + 1}`,
        avatar: mkAv(mockNames[i] || '·', mockBg[i % mockBg.length])
      });
    }

    // 构造 itinerary（占位）
    const itinerary = [];
    for (let i = 1; i <= dayCount; i++) {
      let title;
      if (i === 1) title = '抵达 · 入住';
      else if (i === dayCount) title = '返程';
      else title = `${item.dest}漫游`;
      itinerary.push({ day: i, title, sub: i === 1 ? `集合点：${item.region}` : (i === dayCount ? '上午自由活动后启程' : '当地推荐路线') });
    }

    return {
      id: item.id,
      title: `${item.region} · ${item.dest}`,
      dest: `中国·${item.dest}`,
      duration: item.days,
      start: fmt(start),
      end: fmt(end),
      max,
      budget: (item.price || '').replace('¥', '').replace('元', ''),
      cover: 'default',
      past: false,
      publisher: item.host,
      publisherAv: mkAv(item.host, '8a6e5e'),
      desc: `${item.dest}周末短途·${item.region}地区出发，${item.days}小住一程，与同行者一起放空。`,
      tags: [item.region, '周末'],
      itinerary,
      availability
    };
  }
});
