/**
 * 本地适配器 —— 单机存储，不需要 AppID、不需要开通云开发。
 *
 * 策略：整包读写。单用户场景下数据量很小（几十条行程），
 * 一次 setStorageSync 在 1ms 量级，没有必要做增量。
 * 云适配器换成按记录操作，两边对 store 暴露的是同一组方法。
 */

const KEY = 'ruotu:state:v1';

function readAll() {
  try {
    return wx.getStorageSync(KEY) || null;
  } catch (e) {
    console.warn('[store/local] 读取失败', e);
    return null;
  }
}

function writeAll(state) {
  try {
    wx.setStorageSync(KEY, {
      user: state.user,
      trips: state.trips,
      notifications: state.notifications
    });
  } catch (e) {
    console.warn('[store/local] 写入失败', e);
  }
}

module.exports = {
  name: 'local',

  // 启动读取。首次运行返回 null，由 store 灌入示例数据
  load() {
    return Promise.resolve(readAll());
  },

  // 首次运行 / 强制覆盖
  persist(state) {
    writeAll(state);
    return Promise.resolve();
  },

  // 单机场景下所有变更都退化成整包写
  tripAdded(state)   { writeAll(state); return Promise.resolve(); },
  tripRemoved(state) { writeAll(state); return Promise.resolve(); },
  tripUpdated(state) { writeAll(state); return Promise.resolve(); },
  userUpdated(state) { writeAll(state); return Promise.resolve(); },

  clear() {
    try { wx.removeStorageSync(KEY); } catch (e) {}
    return Promise.resolve();
  }
};
