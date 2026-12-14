/* localStorage wrapper — every key is prefixed with cp_ (same keys as the original project). */
export const store = {
  get(k, def) {
    try {
      const v = localStorage.getItem('cp_' + k);
      return v === null ? def : JSON.parse(v);
    } catch (e) {
      return def;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('cp_' + k, JSON.stringify(v));
    } catch (e) {
      /* storage unavailable */
    }
  },
  del(k) {
    try {
      localStorage.removeItem('cp_' + k);
    } catch (e) {
      /* ignore */
    }
  },
};
