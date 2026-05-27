/* Auto-save with debounce */
window.RB = window.RB || {};
RB.components = RB.components || {};

RB.components.autoSave = (() => {
  let timer = null;
  let indicatorEl = null;

  function init() {
    indicatorEl = document.getElementById('save-indicator');
    RB.store.on('change', () => {
      schedule();
    });
  }

  function schedule() {
    if (timer) clearTimeout(timer);
    if (indicatorEl) {
      indicatorEl.textContent = '● 保存中...';
      indicatorEl.className = '';
    }
    timer = setTimeout(() => {
      RB.store.saveToStorage();
      if (indicatorEl) {
        indicatorEl.textContent = '✓ 已自动保存';
        indicatorEl.className = 'saved';
      }
      setTimeout(() => {
        if (indicatorEl) {
          indicatorEl.textContent = '';
          indicatorEl.className = '';
        }
      }, 1500);
    }, 800);
  }

  return { init };
})();
