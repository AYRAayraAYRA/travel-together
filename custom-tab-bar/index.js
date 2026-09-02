Component({
  data: {
    selected: 0,
    pressed: -1,
    items: [
      { url: '/pages/home/home',     text: '发现', iconNormal: '/images/tab-home.png',   iconActive: '/images/tab-home-active.png' },
      { url: '/pages/create/create', text: '发布', iconNormal: '/images/tab-create.png', iconActive: '/images/tab-create-active.png' },
      { url: '/pages/me/me',         text: '我的', iconNormal: '/images/tab-me.png',     iconActive: '/images/tab-me-active.png' }
    ]
  },
  methods: {
    switchTab(e) {
      const index = e.currentTarget.dataset.index;
      const url = this.data.items[index].url;
      this.setData({ selected: index, pressed: -1 });
      wx.switchTab({ url });
    },
    onPress(e) {
      this.setData({ pressed: e.currentTarget.dataset.index });
    },
    onRelease() {
      this.setData({ pressed: -1 });
    }
  }
});
