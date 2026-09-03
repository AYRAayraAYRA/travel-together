/**
 * 云适配器 —— 微信云开发数据库，天生多用户。
 *
 * 当前未启用（utils/store.js 里 MODE = 'local'）。启用前提：
 *   1. 开发者工具 → 云开发 → 开通环境，把 ENV_ID 换成环境 ID
 *   2. 云控制台 → 数据库 → 建三个集合：trips / users / joins
 *   3. 集合权限：
 *        trips  → 「所有用户可读，仅创建者可读写」
 *        users  → 「仅创建者可读写」
 *        joins  → 「所有用户可读，仅创建者可读写」
 *   4. utils/store.js 里 MODE 改成 'cloud'
 *
 * 多用户是怎么成立的：云数据库在 add 时自动写入调用方的 _openid，
 * 权限规则按 _openid 判定归属。所以「谁发的行程」「谁加入了」
 * 不需要自己维护用户体系 —— 现在只有一个人用，_openid 就是本人；
 * 来第二个人时，同一套代码直接成立，不用改。
 */

const ENV_ID = ''; // ← 开通云开发后填环境 ID

let db = null;
let _ = null;

function ensure() {
  if (db) return db;
  if (typeof wx === 'undefined' || !wx.cloud) {
    throw new Error('[store/cloud] 当前基础库不支持云开发');
  }
  if (!ENV_ID) {
    throw new Error('[store/cloud] 未配置 ENV_ID，请先在云开发控制台开通环境');
  }
  wx.cloud.init({ env: ENV_ID, traceUser: true });
  db = wx.cloud.database();
  _ = db.command;
  return db;
}

module.exports = {
  name: 'cloud',

  // 启动拉取：行程是公共的（所有人可读），用户资料只读自己那条
  load() {
    ensure();
    return Promise.all([
      db.collection('trips').orderBy('createdAt', 'desc').limit(100).get(),
      db.collection('users').limit(1).get()
    ]).then(([tripRes, userRes]) => {
      if (!tripRes.data.length && !userRes.data.length) return null; // 首次，交给 store 灌种子
      return {
        trips: tripRes.data,
        user: userRes.data[0] || null,
        notifications: []
      };
    });
  },

  // 首次运行把种子数据写上去。生产环境通常不需要，仅用于演示账号初始化
  persist(state) {
    ensure();
    const tasks = (state.trips || []).map(t =>
      db.collection('trips').add({ data: Object.assign({}, t, { createdAt: Date.now() }) })
    );
    tasks.push(db.collection('users').add({ data: state.user }));
    return Promise.all(tasks);
  },

  tripAdded(state, trip) {
    ensure();
    return db.collection('trips').add({
      data: Object.assign({}, trip, { createdAt: Date.now() })
    });
  },

  tripRemoved(state, id) {
    ensure();
    // 只有创建者能删，权限规则会拦掉别人的行程
    return db.collection('trips').where({ id: id }).remove();
  },

  tripUpdated(state, trip) {
    ensure();
    return db.collection('trips').where({ id: trip.id }).update({
      data: { availability: trip.availability, updatedAt: Date.now() }
    });
  },

  userUpdated(state) {
    ensure();
    const u = state.user;
    if (u._id) {
      return db.collection('users').doc(u._id).update({ data: u });
    }
    return db.collection('users').add({ data: u });
  },

  clear() {
    return Promise.reject(new Error('[store/cloud] 云端数据请在控制台清理'));
  }
};
