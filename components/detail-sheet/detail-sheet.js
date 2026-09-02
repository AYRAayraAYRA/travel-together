const app = getApp();

const fmtShort = (d) => {
  if (!d) return '';
  const m = new Date(d);
  return `${m.getMonth() + 1}/${m.getDate()}`;
};

const pinIconURI = (color) => {
  const inner = '<path d="M16 28s-8-8-8-15a8 8 0 0116 0c0 7-8 15-8 15z"/><circle cx="16" cy="13" r="3"/>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
};

// 收藏 — 心形图标（filled / outlined）
const heartIconURI = (filled) => {
  const inner = '<path d="M16 27s-12-7-12-15a7 7 0 0112-5 7 7 0 0112 5c0 8-12 15-12 15z"/>';
  const fill = filled ? '#b8543a' : 'transparent';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="${fill}" stroke="#b8543a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
};

// 去掉 emoji 表情和变体选择符（保持文字干净）
const stripEmoji = (s) => {
  if (!s) return '';
  return s
    .replace(/[\u{1F000}-\u{1FFFF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}]|\uFE0F|\u200D/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
};

// ===== 简笔画图标（替代空心圆点） =====
const ITIN_ICON_INNER = {
  walk:'<circle cx="18" cy="6" r="2.2"/><path d="M18 8.5l-2.5 5.5-4 1.2 1.5 4-3 7M12 14l-3 1.2M16 19l3 2 2 6.5"/>',
  plane:'<path d="M16 3l-4 14-9 5 5-9-3-2 5-2 4-7-2-2 4 3z"/>',
  car:'<path d="M4 18h24l-2-6h-20zM4 18v4h4v-2h16v2h4v-4M8 16h16M9 21h2M21 21h2"/>',
  bike:'<circle cx="8" cy="22" r="4"/><circle cx="24" cy="22" r="4"/><path d="M8 22l5-10h6l5 10M13 12l-2-4h4M19 12l3 4"/>',
  bed:'<path d="M2 16h28v8h-28zM2 16v-3h28v3M6 13v-3h7v3"/>',
  mountain:'<path d="M3 26l8-14 5 8 4-6 9 12zM18 14l2 2"/>',
  hike:'<circle cx="20" cy="7" r="2"/><path d="M20 9l-2 5-4 1 2 4-3 6M14 14l-4 2M18 18l4 2 2 6M8 26h16"/>',
  food:'<path d="M8 14h16M8 14c0 6 4 10 8 10s8-4 8-10M11 14V8M16 14V8M21 14V8"/>',
  tea:'<path d="M7 12h16v8a6 6 0 01-6 6h-4a6 6 0 01-6-6v-8zM23 14h2a3 3 0 010 6h-2M10 8c0-1 1-2 1-3M14 8c0-1 1-2 1-3M18 8c0-1 1-2 1-3"/>',
  beach:'<path d="M4 22q4-2 8 0t8 0 8 0M4 27q4-2 8 0t8 0 8 0M22 18l-8-12M22 18c-2-3-2-7 0-10M22 18c-3-2-7-2-10 0"/>',
  snorkel:'<path d="M8 14h16v4h-16zM12 14v-4M12 10h2M22 18v6M4 26q4-2 8 0t8 0 8 0"/>',
  sunset:'<circle cx="16" cy="20" r="5"/><path d="M4 25h24M16 12v3M8 14l2 2M24 14l-2 2M6 19h2M24 19h2"/>',
  pagoda:'<path d="M16 4v3M11 10h10l-2-3h-6l-2 3M12 10v4h8v-4M9 17h14l-2-3H11l-2 3M11 17v5h10v-5M7 25h18l-2-3H9l-2 3M14 25v3M18 25v3"/>',
  market:'<path d="M5 12h22l-2 4H7zM7 16v10h18V16M11 16v10M16 16v10M21 16v10M5 12l2-4h18l2 4"/>',
  flower:'<circle cx="16" cy="11" r="2.5"/><circle cx="11" cy="15" r="2.5"/><circle cx="21" cy="15" r="2.5"/><circle cx="13" cy="21" r="2.5"/><circle cx="19" cy="21" r="2.5"/><circle cx="16" cy="16" r="1.5"/><path d="M16 24v4"/>',
  star:'<path d="M16 4l3 8 9 1-7 6 2 9-7-5-7 5 2-9-7-6 9-1z"/>',
  dot:'<circle cx="16" cy="16" r="6"/>'
};
const itinIconURI = (key, color) => {
  const inner = ITIN_ICON_INNER[key] || ITIN_ICON_INNER.walk;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
};

const pickDayIcon = (title, sub) => {
  const t = `${title} ${sub}`;
  if (/抵达|到达|落地|登机|机场|返程|启程出发|乘机/.test(t)) return 'plane';
  if (/徒步|登山|爬山|栈道|穿越|漫步|环湖|徒/.test(t)) return 'walk';
  if (/骑行|单车|自行车/.test(t)) return 'bike';
  if (/自驾|→|高铁|大巴|动车|车程|搭车|换乘|两小时|缆车|索道/.test(t)) return 'car';
  if (/入住|酒店|民宿|休整|宿/.test(t)) return 'bed';
  if (/茶|抹茶|岩茶|早茶|品茶/.test(t)) return 'tea';
  if (/雪山|主峰|海拔|垭口|玉龙|苍山|九寨|长海|彩池|火花|五花|黄龙|蓝月谷|湖|溪|瀑布/.test(t)) return 'mountain';
  if (/潜水|浮潜|跳岛|鲸鲨|沉船/.test(t)) return 'snorkel';
  if (/海|岛|沙滩|海岸|渔/.test(t)) return 'beach';
  if (/落日|日出|黄昏|夕阳|日落|情侣路/.test(t)) return 'sunset';
  if (/古城|古镇|老城|宫|寺|庙|塔|教堂|神社|遗迹|十字架|木府|大理|府|阁/.test(t)) return 'pagoda';
  if (/夜市|集市|市场|采购|购物|淘|横丁|横町/.test(t)) return 'market';
  if (/料理|美食|火锅|烧烤|餐厅|餐|面|肉|鸡|羊|蛋糕|拉面|烤|沙茶|和牛|脏鸭|大盘|早茶/.test(t)) return 'food';
  if (/薰衣草|花|彩|拼布|青池|樱|枫|梅/.test(t)) return 'flower';
  if (/星|夜空|星空/.test(t)) return 'star';
  return 'walk';
};

Component({
  options: { addGlobalClass: true },
  properties: { trip: { type: null, value: null } },
  data: {
    enriched: null,
    sheetOffset: 0,
    sheetTransition: '',
    // 编辑日期弹层
    editingDate: false,
    editStart: '',
    editEnd: ''
  },
  observers: {
    'trip': function(trip) {
      this.recompute(trip);
    }
  },
  methods: {
    // ===== 重新生成 enriched =====
    recompute(trip) {
      trip = trip || this.properties.trip;
      if (!trip) {
        this.setData({ enriched: null });
        return;
      }
      const tone = app.toneOf(trip.dest);
      const country = (trip.dest || '').split('·')[0];
      const place = (trip.dest || '').split('·')[1] || country;
      const pp = trip.past ? (trip.participants || []) : (trip.availability || []);

      const facts = trip.past
        ? [
            { key: 'date',     label: '出行日期', value: `${fmtShort(trip.start)} – ${fmtShort(trip.end)}` },
            { key: 'duration', label: '时长',     value: trip.duration || '—' }
          ]
        : [
            { key: 'duration', label: '行程时长', value: trip.duration || '—' },
            { key: 'date',     label: '可选日期', value: `${fmtShort(trip.start)} – ${fmtShort(trip.end)}` },
            { key: 'budget',   label: '预算',     value: `¥${trip.budget || '—'}` }
          ];

      const itinerary = (trip.itinerary || []).map(it => {
        const title = stripEmoji(it.title || it.text || `第 ${it.day} 天`);
        const sub = stripEmoji(it.sub || '');
        return {
          day: it.day,
          title,
          sub,
          iconURI: itinIconURI(pickDayIcon(title, sub), '#b8543a')
        };
      });

      const tripStart = trip.start ? new Date(trip.start) : null;
      const album = (trip.album || [])
        .slice()
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .map(a => {
          let dayLabel = '';
          if (tripStart && a.date) {
            const d = new Date(a.date);
            const diff = Math.floor((d - tripStart) / 86400000) + 1;
            dayLabel = diff > 0 ? `DAY ${diff}` : '';
          }
          const dateLabel = a.date ? (() => {
            const d = new Date(a.date);
            return `${d.getMonth() + 1}.${d.getDate()}`;
          })() : '';
          return {
            id: a.id,
            url: a.url,
            uploader: a.uploader,
            avatar: a.avatar,
            date: a.date,
            dayLabel,
            dateLabel,
            caption: a.caption,
            likes: a.likes || 0
          };
        });

      const summaryParts = itinerary.slice(0, 4).map(it => it.title);
      const itineraryShort = summaryParts.length
        ? summaryParts.join(' · ') + (itinerary.length > 4 ? ` …` : '')
        : '';

      const canDelete = !!(trip.publisher && trip.publisher === app.globalData.user.name);
      const savedTripIds = app.globalData.user.savedTripIds || [];
      const isSaved = savedTripIds.indexOf(trip.id) >= 0;

      this.setData({
        enriched: {
          ...trip,
          tone,
          country,
          countryUp: country.toUpperCase(),
          place,
          pp,
          ppLabel: trip.past ? 'TRAVELLED · 同行' : 'JOINED · 已加入',
          facts,
          itinerary,
          itineraryShort,
          album,
          hasAlbum: album.length > 0,
          isPast: !!trip.past,
          showPlaceholder: !trip.past && !canDelete,
          showCTA: !trip.past && !canDelete,
          publisherName: trip.publisher || '',
          publisherAv: trip.publisherAv || app.globalData.user.avatar,
          tags: trip.tags || [],
          subRegion: app.subRegionOf(trip.dest),
          pinIconURI: pinIconURI(tone.ink),
          canDelete,
          isSaved,
          saveIconURI: heartIconURI(isSaved)
        }
      });
    },

    onClose() {
      this.triggerEvent('close');
    },
    stopTap() {},
    onJoin() {
      this.triggerEvent('join', { id: this.properties.trip && this.properties.trip.id });
    },
    onFollow() {
      this.triggerEvent('follow', { name: this.properties.trip && this.properties.trip.publisher });
    },
    onDelete() {
      const id = this.properties.trip && this.properties.trip.id;
      wx.showModal({
        title: '删除行程',
        content: '删除后无法恢复，确定吗？',
        confirmText: '删除',
        confirmColor: '#b8543a',
        success: (res) => {
          if (res.confirm) {
            this.triggerEvent('delete', { id });
          }
        }
      });
    },

    // ===== 收藏切换 =====
    onToggleSave() {
      const trip = this.properties.trip;
      if (!trip) return;
      const u = app.globalData.user;
      u.savedTripIds = u.savedTripIds || [];
      const idx = u.savedTripIds.indexOf(trip.id);
      const willSave = idx < 0;
      if (willSave) {
        u.savedTripIds.push(trip.id);
        wx.showToast({ title: '已收藏', icon: 'none' });
      } else {
        u.savedTripIds.splice(idx, 1);
        wx.showToast({ title: '已取消收藏', icon: 'none' });
      }
      this.setData({
        'enriched.isSaved': willSave,
        'enriched.saveIconURI': heartIconURI(willSave)
      });
    },

    // ===== 发布人编辑（行程时长 / 日期 / 预算） =====
    onEditFact(e) {
      if (!this.data.enriched || !this.data.enriched.canDelete) return;
      const which = e.currentTarget.dataset.k;
      if (which === 'date') return this.editDate();
      if (which === 'budget') return this.editBudget();
      if (which === 'duration') return this.editDuration();
    },
    editDate() {
      const trip = this.properties.trip;
      this.setData({
        editingDate: true,
        editStart: trip.start || '',
        editEnd: trip.end || ''
      });
    },
    onEditStartChange(e) {
      this.setData({ editStart: e.detail.value });
    },
    onEditEndChange(e) {
      this.setData({ editEnd: e.detail.value });
    },
    closeEditDate() {
      this.setData({ editingDate: false });
    },
    confirmEditDate() {
      const trip = this.properties.trip;
      if (!trip) return;
      trip.start = this.data.editStart;
      trip.end = this.data.editEnd;
      // 通知已加入（除自己外）的同行人
      const me = app.globalData.user.name;
      const joined = (trip.availability || []).filter(p => p.name !== me);
      if (joined.length > 0) {
        wx.showToast({ title: `已通知 ${joined.length} 位同行人`, icon: 'none', duration: 2000 });
      } else {
        wx.showToast({ title: '日期已更新', icon: 'none' });
      }
      this.setData({ editingDate: false });
      this.recompute(trip);
      this.triggerEvent('updated');
    },
    editBudget() {
      const trip = this.properties.trip;
      wx.showModal({
        title: '修改预算 / 人',
        editable: true,
        placeholderText: '示例 4.8k-7.6k',
        content: trip.budget || '',
        success: (res) => {
          if (res.confirm) {
            trip.budget = (res.content || '').trim();
            this.recompute(trip);
            wx.showToast({ title: '预算已更新', icon: 'none' });
            this.triggerEvent('updated');
          }
        }
      });
    },
    editDuration() {
      const trip = this.properties.trip;
      wx.showModal({
        title: '修改行程时长',
        editable: true,
        placeholderText: '示例 8天7晚',
        content: trip.duration || '',
        success: (res) => {
          if (res.confirm) {
            trip.duration = (res.content || '').trim();
            this.recompute(trip);
            wx.showToast({ title: '时长已更新', icon: 'none' });
            this.triggerEvent('updated');
          }
        }
      });
    },

    // ===== 手势：下拉 / 左滑关闭 =====
    onSheetTouchStart(e) {
      const t = e.touches && e.touches[0];
      if (!t) return;
      this.data._sty = t.clientY;
      this.data._stx = t.clientX;
      this.setData({ sheetTransition: '' });
    },
    onSheetTouchMove(e) {
      const t = e.touches && e.touches[0];
      if (!t || this.data._sty == null) return;
      const dy = t.clientY - this.data._sty;
      if (dy > 0) this.setData({ sheetOffset: dy });
    },
    onSheetTouchEnd(e) {
      const dy = this.data.sheetOffset;
      const ct = e.changedTouches && e.changedTouches[0];
      const dx = ct && this.data._stx != null ? (ct.clientX - this.data._stx) : 0;
      const adx = Math.abs(dx);
      const ady = Math.abs(dy);

      if (dy > 100) {
        this.setData({ sheetTransition: 'transform .25s ease-out', sheetOffset: 600 });
        setTimeout(() => {
          this.setData({ sheetOffset: 0, sheetTransition: '' });
          this.triggerEvent('close');
        }, 200);
      } else if (dx < -80 && adx > ady) {
        this.triggerEvent('close');
        this.setData({ sheetOffset: 0, sheetTransition: '' });
      } else {
        this.setData({ sheetTransition: 'transform .22s ease', sheetOffset: 0 });
      }
    }
  }
});
