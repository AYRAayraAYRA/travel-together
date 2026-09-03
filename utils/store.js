/**
 * 数据层门面。
 *
 * 页面的读写职责分开：
 *   读 —— 页面照旧直接读 app.globalData，同步、渲染路径不变
 *   写 —— 一律走 store.xxx()，先改内存（乐观更新），再交给适配器落盘 / 落库
 *
 * 换存储只需要改下面这一行 MODE，页面代码一个字都不用动。
 * 这一层存在的意义就是：把「数据从哪来」从 45 处调用点收敛成 1 处。
 */

const localAdapter = require('./adapters/local');
const cloudAdapter = require('./adapters/cloud');

const MODE = 'local';               // 'local' | 'cloud'
const impl = MODE === 'cloud' ? cloudAdapter : localAdapter;

let G = null;                       // 绑定的 globalData（内存中的唯一真相）

function guard(p) {
  // 落盘失败不能影响交互：内存已经改过了，UI 照常走
  return Promise.resolve(p).catch(err => {
    console.warn('[store] 持久化失败，本次改动仅存在于内存', err);
  });
}

const store = {
  mode: MODE,
  adapter: impl.name,

  bind(globalData) { G = globalData; },

  /**
   * 启动加载。
   * @param {Function} buildSeed 首次运行时用来生成示例数据的函数，返回 {user, trips, notifications}
   * @returns Promise<void>  —— resolve 时 G 已经填好，页面可以渲染
   */
  init(buildSeed) {
    return Promise.resolve(impl.load())
      .catch(err => { console.warn('[store] 读取失败，回退到示例数据', err); return null; })
      .then(saved => {
        if (saved && saved.trips && saved.trips.length) {
          Object.assign(G.user, saved.user || {});
          G.trips = saved.trips;
          G.notifications = saved.notifications || [];
          return;
        }
        const seed = buildSeed();
        Object.assign(G.user, seed.user || {});
        G.trips = seed.trips || [];
        G.notifications = seed.notifications || [];
        return guard(impl.persist(G));
      });
  },

  trips: {
    add(trip, opts) {
      const prepend = !!(opts && opts.prepend);
      if (prepend) G.trips.unshift(trip); else G.trips.push(trip);
      return guard(impl.tripAdded(G, trip));
    },

    remove(id) {
      G.trips = (G.trips || []).filter(t => t.id !== id && t.id != id);
      return guard(impl.tripRemoved(G, id));
    },

    /** 加入行程。person = { name, avatar } */
    join(id, person) {
      const trip = (G.trips || []).find(t => t.id === id || t.id == id);
      if (!trip) return Promise.resolve();
      trip.availability = trip.availability || [];
      if (!trip.availability.find(p => p.name === person.name)) {
        trip.availability.push(person);
      }
      return guard(impl.tripUpdated(G, trip));
    },

    /** 退出行程，多用户下会用到 */
    leave(id, name) {
      const trip = (G.trips || []).find(t => t.id === id || t.id == id);
      if (!trip) return Promise.resolve();
      trip.availability = (trip.availability || []).filter(p => p.name !== name);
      return guard(impl.tripUpdated(G, trip));
    }
  },

  user: {
    update(patch) {
      Object.assign(G.user, patch);
      return guard(impl.userUpdated(G));
    },

    toggleSaved(tripId) {
      const u = G.user;
      u.savedTripIds = u.savedTripIds || [];
      const i = u.savedTripIds.indexOf(tripId);
      if (i >= 0) u.savedTripIds.splice(i, 1); else u.savedTripIds.push(tripId);
      guard(impl.userUpdated(G));
      return i < 0;                       // true = 刚收藏
    },

    addDraft(draft) {
      G.user.draftsData = G.user.draftsData || [];
      G.user.draftsData.unshift(draft);
      return guard(impl.userUpdated(G));
    },

    removeDraft(id) {
      G.user.draftsData = (G.user.draftsData || []).filter(d => d.id !== id);
      return guard(impl.userUpdated(G));
    }
  },

  /** 调试用：清空本地数据，下次启动重新灌示例 */
  reset() { return guard(impl.clear()); }
};

module.exports = store;
