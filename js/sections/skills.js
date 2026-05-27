/* Section: Skills (Tag Input) */
window.RB = window.RB || {};
RB.sections = RB.sections || {};

RB.sections.skills = (() => {
  const { el, empty } = RB.utils.dom;
  const sectionId = 4;
  let containerEl;
  let prevLength = 0;

  function render(container) {
    containerEl = container;
    const skills = RB.store.get('resume.skills') || [];
    prevLength = skills.length;
    draw();
    // Only redraw when skills count changes (add/remove), not on every store update
    RB.store.on('change', (d) => {
      if (d.path === 'resume.skills') {
        const newLen = (d.value && d.value.length) || 0;
        if (newLen !== prevLength) {
          prevLength = newLen;
          draw();
        }
      }
    });
  }

  function draw() {
    if (!containerEl) return;
    empty(containerEl);
    const skills = RB.store.get('resume.skills') || [];

    const wrapper = el('div', { className: 'section-card' });

    wrapper.innerHTML = `
      <div class="section-card-header">
        <span class="section-card-title">技能标签</span>
      </div>
      <p style="font-size:13px;color:#64748B;margin-bottom:12px;">输入技能名称后按回车添加，点击标签可删除</p>
      <div class="tag-input-wrapper" id="tag-input-wrapper">
        ${skills.filter(Boolean).map((s, i) =>
          `<span class="tag-item" data-index="${i}">${esc(String(s))}<button class="tag-remove" data-index="${i}">×</button></span>`
        ).join('')}
        <input class="tag-input" id="tag-input" type="text" placeholder="输入技能后按回车..." />
      </div>
    `;

    containerEl.appendChild(wrapper);

    // Tag input logic
    const tagWrapper = document.getElementById('tag-input-wrapper');
    const tagInput = document.getElementById('tag-input');

    if (tagInput && tagWrapper) {
      tagInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ',') {
          e.preventDefault();
          const val = tagInput.value.trim();
          if (val) {
            const skills = [...(RB.store.get('resume.skills') || []), val];
            RB.store.set('resume.skills', skills);
            tagInput.value = '';
          }
        }
        if (e.key === 'Backspace' && !tagInput.value) {
          const skills = RB.store.get('resume.skills') || [];
          if (skills.length) {
            RB.store.set('resume.skills', skills.slice(0, -1));
          }
        }
      });

      tagWrapper.addEventListener('click', (e) => {
        if (e.target.classList.contains('tag-remove')) {
          const idx = parseInt(e.target.dataset.index);
          const skills = [...(RB.store.get('resume.skills') || [])];
          skills.splice(idx, 1);
          RB.store.set('resume.skills', skills);
        } else if (e.target === tagWrapper) {
          tagInput.focus();
        }
      });

      tagInput.focus();
    }
  }

  function getData() {
    return RB.store.get('resume.skills') || [];
  }

  function validate() {
    return { valid: true, errors: {} };
  }

  function esc(s) { return s ? String(s).replace(/"/g, '&quot;') : ''; }

  return { sectionId, render, getData, validate };
})();
