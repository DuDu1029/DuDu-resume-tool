/* Template Registry */
window.RB = window.RB || {};

RB.templates = RB.templates || {};
RB.templates.registry = (() => {
  const templates = {};

  function register(tpl) {
    templates[tpl.id] = tpl;
  }

  function get(id) {
    return templates[id] || templates['minimal'];
  }

  function getAll() {
    return Object.values(templates);
  }

  function getCurrent() {
    return get(RB.store.get('currentTemplate'));
  }

  return { register, get, getAll, getCurrent };
})();
