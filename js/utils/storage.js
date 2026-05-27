/* LocalStorage persistence */
window.RB = window.RB || {};
RB.utils = RB.utils || {};

RB.utils.storage = (() => {
  const PREFIX = 'rb_';
  const KEYS = { RESUME: 'resume_data', TEMPLATE: 'template', STEP: 'step' };

  function key(k) { return PREFIX + k; }

  function save(k, data) {
    try {
      localStorage.setItem(key(k), JSON.stringify(data));
      return true;
    } catch (e) {
      console.warn('localStorage save failed:', e);
      return false;
    }
  }

  function load(k) {
    try {
      const raw = localStorage.getItem(key(k));
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.warn('localStorage load failed:', e);
      return null;
    }
  }

  function remove(k) {
    try { localStorage.removeItem(key(k)); } catch (e) { /* ignore */ }
  }

  function clear() {
    Object.values(KEYS).forEach(k => remove(k));
  }

  return { KEYS, save, load, remove, clear };
})();
