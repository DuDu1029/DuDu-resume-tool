/* Toast Notification */
window.RB = window.RB || {};
RB.components = RB.components || {};

RB.components.toast = (() => {
  const { el, on } = RB.utils.dom;

  function init() {
    // Listen for toast events
    on(document, 'toast', (e) => {
      show(e.detail.message, e.detail.type || 'info', e.detail.duration || 2500);
    });
  }

  function show(message, type = 'info', duration = 2500) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = el('div', { className: `toast ${type}` });

    const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    const icon = el('span', { style: { fontSize: '16px' } }, icons[type] || icons.info);
    const msg = el('span', {}, message);

    toast.appendChild(icon);
    toast.appendChild(msg);
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => { if (toast.parentNode) toast.remove(); }, 260);
    }, duration);
  }

  return { init, show };
})();
