const app = getApp();

const pinIconURI = (color) => {
  const inner = '<path d="M16 28s-8-8-8-15a8 8 0 0116 0c0 7-8 15-8 15z"/><circle cx="16" cy="13" r="3"/>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
};

Page({
  data: {
    user: {},
    stats: { published: 0, traveled: 0, countries: 0 },
    upGroups: [],
    pastGroups: [],
    upcomingCount: 0,
    pastCount: 0,
    detailTrip: null,
    palette: [],
    userColorIdx: 0,
    showColorPicker: false,
    statSheetType: '',
    statSheetTitle: '',
    statSheetDesc: '',
    statSheetItems: []
  },

  onShow() {
    const tab = this.getTabBar && this.getTabBar();
    if (tab) tab.setData({ selected: 2 });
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
    if (this.data.detailTrip || this.data.showColorPicker || this.data.statSheetType || this.data.showAddFp) return;
    const TABS = ['/pages/home/home', '/pages/create/create', '/pages/me/me'];
    const cur = 2;
    if (dx < 0 && cur < TABS.length - 1) wx.switchTab({ url: TABS[cur + 1] });
    else if (dx > 0 && cur > 0) wx.switchTab({ url: TABS[cur - 1] });
  },

  loadData() {
    const trips = app.globalData.trips;
    const user = app.globalData.user;
    const macroOrder = app.globalData.macroOrder;

    const upcoming = trips.filter(t => !t.past).sort((a, b) => new Date(a.start) - new Date(b.start));
    const past = trips.filter(t => t.past).sort((a, b) => new Date(b.start) - new Date(a.start));

    const groupBy = (arr) => {
      const m = new Map();
      arr.forEach(t => {
        const r = app.macroOf(t.dest);
        if (!m.has(r)) m.set(r, []);
        m.get(r).push(this.makeCard(t));
      });
      return [...m.entries()]
        .sort((a, b) => macroOrder.indexOf(a[0]) - macroOrder.indexOf(b[0]))
        .map(([region, list]) => ({ region, trips: list }));
    };

    // 已抵达：past 行程中我参加过的
    // 已发起：自己作为 publisher 的全部行程
    // 将发起：草稿
    // 已收藏：收藏别人的行程
    // 同道：关注的发起人
    const myPublished = trips.filter(t => t.publisher === user.name);
    const myTraveled = trips.filter(t => t.past && (t.participants || []).some(p => p.name === user.name));
    const albumCount = myTraveled.reduce((n, t) => n + ((t.album || []).length), 0);
    const u = app.globalData.user;
    const stats = {
      traveled: myTraveled.length,
      countries: [...new Set(myTraveled.map(t => t.dest.split('·')[0]))].length,
      albumCount,
      published: myPublished.length,
      drafts: (u.draftsData || []).length,
      saved: (u.savedData || []).length + (u.savedTripIds || []).length,
      fellows: (u.fellowsData || []).length
    };

    this.setData({
      user,
      stats,
      upGroups: groupBy(upcoming),
      pastGroups: groupBy(past),
      upcomingCount: upcoming.length,
      pastCount: past.length,
      palette: app.globalData.palette || [],
      userColorIdx: user.colorIdx || 0
    });
  },

  // ---- 统计详情弹层 ----
  openStat(e) {
    const type = e.currentTarget.dataset.type;
    const trips = app.globalData.trips || [];
    const u = app.globalData.user;
    let title = '', items = [];

    if (type === 'traveled') {
      title = '已抵达';
      items = trips
        .filter(t => t.past && (t.participants || []).some(p => p.name === u.name))
        .sort((a, b) => new Date(b.start) - new Date(a.start))
        .map(t => ({
          id: t.id,
          tripId: t.id,
          label: t.title,
          sub: `${t.dest} · ${new Date(t.start).getFullYear()}`,
          tone: app.toneOf(t.dest)
        }));
    } else if (type === 'published') {
      title = '已发起';
      items = trips.filter(t => t.publisher === u.name).map(t => ({
        id: t.id,
        tripId: t.id,
        label: t.title,
        sub: `${t.dest}${t.duration ? ' · ' + t.duration : ''}`,
        tone: app.toneOf(t.dest)
      }));
    } else if (type === 'drafts') {
      title = '将发起';
      items = (u.draftsData || []).map(d => ({
        id: d.id,
        label: d.title,
        sub: d.sub || d.dest,
        tone: app.toneOf(d.dest || '')
      }));
    } else if (type === 'saved') {
      title = '已收藏';
      const realSaved = (u.savedTripIds || []).map(tid => {
        const trip = (app.globalData.trips || []).find(t => t.id === tid || t.id == tid);
        if (!trip) return null;
        return {
          id: 'sv' + tid,
          tripId: tid,
          label: trip.title,
          sub: `${trip.publisher || ''} 发起 · ${(trip.start || '').slice(0,7)}`,
          tone: app.toneOf(trip.dest)
        };
      }).filter(Boolean);
      const mockSaved = (u.savedData || []).map(w => ({
        id: w.id,
        label: w.title,
        sub: `${w.publisher} 发起 · ${w.date}`,
        tone: w.tone
      }));
      items = realSaved.concat(mockSaved);
    } else if (type === 'fellows') {
      title = '待同行';
      items = (u.fellowsData || []).map(f => ({
        id: f.id,
        label: f.name,
        sub: `已组织 ${f.trips} 次 · 最近《${f.lastTrip}》`,
        avatar: f.avatar
      }));
    }

    this.setData({
      statSheetType: type,
      statSheetTitle: title,
      statSheetItems: items
    });
  },

  closeStatSheet() {
    this.setData({ statSheetType: '' });
  },

  openStatItem(e) {
    const tripId = e.currentTarget.dataset.tripId;
    if (!tripId) {
      this.closeStatSheet();
      return;
    }
    const trip = (app.globalData.trips || []).find(t => t.id === tripId || t.id == tripId);
    if (trip) {
      this.closeStatSheet();
      setTimeout(() => this.setData({ detailTrip: trip }), 100);
    }
  },

  // ---- 头像底色选择 ----
  openColorPicker() {
    this.setData({ showColorPicker: true });
  },
  closeColorPicker() {
    this.setData({ showColorPicker: false });
  },
  pickColor(e) {
    const idx = parseInt(e.currentTarget.dataset.idx);
    if (typeof app.setUserColorIdx === 'function') {
      app.setUserColorIdx(idx);
    }
    this.setData({ showColorPicker: false });
    this.loadData();
  },
  stopTap() {},

  makeCard(t) {
    const tone = app.toneOf(t.dest);
    const country = (t.dest || '').split('·')[0];
    const place = (t.dest || '').split('·')[1] || country;
    const pp = t.past ? (t.participants || []) : (t.availability || []);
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
      avs: pp.slice(0, 3).map(p => p.avatar),
      hasJoined: pp.length > 0
    };
  },

  auth() {
    wx.getUserProfile({
      desc: '用于展示头像和昵称',
      success: (res) => {
        app.globalData.user.name = res.userInfo.nickName;
        app.globalData.user.avatar = res.userInfo.avatarUrl;
        app.globalData.user.authorized = true;
        this.loadData();
      }
    });
  },

  openTrip(e) {
    const id = e.currentTarget.dataset.id;
    const trip = app.globalData.trips.find(t => t.id === id || t.id == id);
    if (trip) this.setData({ detailTrip: trip });
  },

  closeDetail() {
    this.setData({ detailTrip: null });
  },

  onJoinTrip() {
    wx.showToast({ title: '已申请加入', icon: 'none' });
    this.closeDetail();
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

  openSettings() {
    wx.showActionSheet({
      itemList: ['更换头像底色', '重新授权头像昵称', '关于若途', '退出登录'],
      success: (res) => {
        if (res.tapIndex === 0) this.openColorPicker();
        else if (res.tapIndex === 1) this.auth();
        else if (res.tapIndex === 2) wx.showModal({ title: '若途 RUOTU', content: '一段旅程，我们不同却同。\n版本 0.1', showCancel: false });
        else if (res.tapIndex === 3) wx.showToast({ title: '已退出', icon: 'none' });
      }
    });
  }
});
