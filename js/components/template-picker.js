/* Template Picker */
window.RB = window.RB || {};
RB.components = RB.components || {};

RB.components.templatePicker = (() => {
  const { el, empty, delegate } = RB.utils.dom;
  let container;

  function init() {
    container = document.getElementById('preview-toolbar');
    if (!container) return;
    render();
    RB.store.on('templateChange', render);
    delegate(container, 'click', '.template-btn', function () {
      const tplId = this.dataset.template;
      RB.store.setTemplate(tplId);
      RB.utils.dom.trigger(document, 'toast', {
        message: `已切换至「${this.textContent.trim()}」模板`,
        type: 'info',
        duration: 1500
      });
    });
  }

  function render() {
    if (!container) return;
    const current = RB.store.get('currentTemplate');
    const templates = RB.templates.registry.getAll();
    empty(container);

    templates.forEach(tpl => {
      const btn = el('button', {
        className: `template-btn ${tpl.id === current ? 'active' : ''}`,
        dataset: { template: tpl.id },
        title: tpl.description
      }, tpl.name);
      container.appendChild(btn);
    });
  }

  return { init };
})();
