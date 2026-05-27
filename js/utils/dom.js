/* DOM Utilities */
window.RB = window.RB || {};
RB.utils = RB.utils || {};

RB.utils.dom = (() => {
  const $ = (sel, parent) => (parent || document).querySelector(sel);
  const $$ = (sel, parent) => [...(parent || document).querySelectorAll(sel)];

  function el(tag, attrs = {}, children = []) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'className') e.className = v;
      else if (k === 'innerHTML') e.innerHTML = v;
      else if (k === 'textContent') e.textContent = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
      else if (k === 'dataset') Object.assign(e.dataset, v);
      else e.setAttribute(k, v);
    }
    if (typeof children === 'string') e.textContent = children;
    else if (Array.isArray(children)) children.forEach(c => { if (c) e.appendChild(c); });
    else if (children instanceof Node) e.appendChild(children);
    return e;
  }

  function empty(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  function on(el, event, handler, opts) {
    el.addEventListener(event, handler, opts);
  }

  function delegate(parent, event, selector, handler) {
    parent.addEventListener(event, (e) => {
      const target = e.target.closest(selector);
      if (target) handler.call(target, e);
    });
  }

  function trigger(el, eventName, detail = {}) {
    el.dispatchEvent(new CustomEvent(eventName, { bubbles: true, detail }));
  }

  return { $, $$, el, empty, on, delegate, trigger };
})();
