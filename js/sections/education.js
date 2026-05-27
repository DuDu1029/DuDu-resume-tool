/* Section: Education */
window.RB = window.RB || {};
RB.sections = RB.sections || {};

RB.sections.education = (() => {
  const { el, empty } = RB.utils.dom;
  const sectionId = 1;
  let containerEl;
  let composing = false;
  let prevLength = 0;

  function render(container) {
    containerEl = container;
    const items = RB.store.get('resume.education') || [];
    prevLength = items.length;
    draw();
    // Only redraw when items are added or removed, NOT on field value changes
    RB.store.on('change', (d) => {
      if (d.path === 'resume.education') {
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
    const items = RB.store.get('resume.education') || [];

    items.forEach((item, idx) => {
      const card = el('div', { className: 'section-card' });
      card.innerHTML = `
        <div class="section-card-header">
          <span class="section-card-title">教育经历 ${idx + 1}</span>
          <button class="remove-item-btn" data-action="remove" data-id="${item.id}">✕</button>
        </div>
        <div class="form-group">
          <label class="form-label">学校名称 <span class="required">*</span></label>
          <input class="form-input" data-id="${item.id}" data-field="school" type="text" placeholder="如：北京大学" value="${esc(item.school)}">
        </div>
        <div class="form-group">
          <label class="form-label">学历</label>
          <input class="form-input" data-id="${item.id}" data-field="degree" type="text" placeholder="如：本科 / 硕士" value="${esc(item.degree)}">
        </div>
        <div class="form-group">
          <label class="form-label">专业</label>
          <input class="form-input" data-id="${item.id}" data-field="major" type="text" placeholder="如：计算机科学与技术" value="${esc(item.major)}">
        </div>
        <div style="display:flex;gap:12px;">
          <div class="form-group" style="flex:1;">
            <label class="form-label">开始时间</label>
            <input class="form-input" data-id="${item.id}" data-field="startDate" type="text" placeholder="如：2020.09" value="${esc(item.startDate)}">
          </div>
          <div class="form-group" style="flex:1;">
            <label class="form-label">结束时间</label>
            <input class="form-input" data-id="${item.id}" data-field="endDate" type="text" placeholder="如：2024.06" value="${esc(item.endDate)}">
          </div>
        </div>
      `;
      containerEl.appendChild(card);
    });

    // Add button
    const addBtn = el('button', { className: 'add-item-btn', onclick: add }, '+ 添加教育经历');
    containerEl.appendChild(addBtn);

    // Empty state
    if (items.length === 0) {
      const emptyState = el('div', { className: 'empty-state' });
      emptyState.innerHTML = `<div class="empty-state-icon">🎓</div><div class="empty-state-text">还没有添加教育经历</div>`;
      containerEl.appendChild(emptyState);
    }

    // Bind events with IME composition handling
    containerEl.querySelectorAll('input[data-field]').forEach(inp => {
      inp.addEventListener('input', function () {
        if (composing) return;
        RB.store.updateItem('education', this.dataset.id, this.dataset.field, this.value);
      });
      inp.addEventListener('compositionstart', () => { composing = true; });
      inp.addEventListener('compositionend', function () {
        composing = false;
        RB.store.updateItem('education', this.dataset.id, this.dataset.field, this.value);
      });
    });
    containerEl.querySelectorAll('[data-action="remove"]').forEach(btn => {
      btn.addEventListener('click', function () {
        RB.store.removeItem('education', this.dataset.id);
      });
    });
  }

  function add() {
    RB.store.addItem('education', { school: '', degree: '', major: '', startDate: '', endDate: '' });
  }

  function getData() {
    return RB.store.get('resume.education') || [];
  }

  function validate() {
    const items = getData();
    if (items.length === 0) return { valid: true, errors: {} };
    const errors = {};
    items.forEach((item, i) => {
      if (!item.school || !item.school.trim()) {
        errors[`edu-${i}`] = `教育经历 ${i + 1} 的学校名称为必填`;
      }
    });
    return { valid: Object.keys(errors).length === 0, errors };
  }

  function esc(s) { return s ? String(s).replace(/"/g, '&quot;') : ''; }

  return { sectionId, render, getData, validate };
})();
