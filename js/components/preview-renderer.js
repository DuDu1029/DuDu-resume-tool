/* Preview Renderer */
window.RB = window.RB || {};
RB.components = RB.components || {};

RB.components.previewRenderer = (() => {
  let container;

  function init() {
    container = document.getElementById('resume-preview');
    if (!container) return;

    RB.store.on('change', (data) => {
      // throttle preview updates for performance
      if (data.path && data.path.startsWith('resume')) {
        scheduleUpdate();
      }
    });

    RB.store.on('templateChange', () => {
      render(true);
    });

    // Initial render
    render(false);
  }

  let updateTimer = null;
  function scheduleUpdate() {
    if (updateTimer) cancelAnimationFrame(updateTimer);
    updateTimer = requestAnimationFrame(() => render(false));
  }

  function render(isTemplateSwitch) {
    if (!container) return;
    const tpl = RB.templates.registry.getCurrent();
    if (!tpl) return;

    const resume = RB.store.get('resume');

    if (isTemplateSwitch) {
      container.classList.add('switching');
    }

    container.innerHTML = tpl.render(resume);

    // Set template class (preserve switching state for transition effect)
    const cls = `tpl-${tpl.id}${isTemplateSwitch ? ' switching' : ''}`;
    container.className = cls;
    if (isTemplateSwitch) {
      // Remove switching class after browser paints the fade
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          container.classList.remove('switching');
        });
      });
    }
  }

  return { init, render };
})();
