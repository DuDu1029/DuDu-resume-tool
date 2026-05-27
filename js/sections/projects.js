/* Section: Projects */
window.RB = window.RB || {};
RB.sections = RB.sections || {};

RB.sections.projects = (() => {
  const { el, empty } = RB.utils.dom;
  const sectionId = 3;
  let containerEl;
  let composing = false;
  let prevLength = 0;

  function render(container) {
    containerEl = container;
    const items = RB.store.get('resume.projects') || [];
    prevLength = items.length;
    draw();
    // Only redraw when items are added or removed, NOT on field value changes
    RB.store.on('change', (d) => {
      if (d.path === 'resume.projects') {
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
    const items = RB.store.get('resume.projects') || [];

    items.forEach((item, idx) => {
      const card = el('div', { className: 'section-card' });
      card.innerHTML = `
        <div class="section-card-header">
          <span class="section-card-title">项目经历 ${idx + 1}</span>
          <button class="remove-item-btn" data-action="remove" data-id="${item.id}">✕</button>
        </div>
        <div class="form-group">
          <label class="form-label">项目名称 <span class="required">*</span></label>
          <input class="form-input" data-id="${item.id}" data-field="name" type="text" placeholder="如：电商平台重构" value="${esc(item.name)}">
        </div>
        <div class="form-group">
          <label class="form-label">技术栈</label>
          <input class="form-input" data-id="${item.id}" data-field="techStack" type="text" placeholder="如：React, Node.js, PostgreSQL" value="${esc(item.techStack)}">
        </div>
        <div class="form-group">
          <label class="form-label">项目描述</label>
          <textarea class="form-textarea" data-id="${item.id}" data-field="description" rows="3" placeholder="简要描述项目背景、你的角色和成果">${esc(item.description)}</textarea>
          <button class="ai-polish-btn" data-id="${item.id}" data-section="projects" data-field="description">✨ AI润色</button>
        </div>
        <div class="form-group">
          <label class="form-label">项目链接</label>
          <input class="form-input" data-id="${item.id}" data-field="link" type="url" placeholder="https://github.com/..." value="${esc(item.link)}">
        </div>
      `;
      containerEl.appendChild(card);
    });

    const addBtn = el('button', { className: 'add-item-btn', onclick: add }, '+ 添加项目经历');
    containerEl.appendChild(addBtn);

    if (items.length === 0) {
      const emptyState = el('div', { className: 'empty-state' });
      emptyState.innerHTML = `<div class="empty-state-icon">🚀</div><div class="empty-state-text">还没有添加项目经历</div>`;
      containerEl.appendChild(emptyState);
    }

    containerEl.querySelectorAll('input[data-field], textarea[data-field]').forEach(inp => {
      inp.addEventListener('input', function () {
        if (composing) return;
        RB.store.updateItem('projects', this.dataset.id, this.dataset.field, this.value);
      });
      inp.addEventListener('compositionstart', () => { composing = true; });
      inp.addEventListener('compositionend', function () {
        composing = false;
        RB.store.updateItem('projects', this.dataset.id, this.dataset.field, this.value);
      });
    });
    containerEl.querySelectorAll('[data-action="remove"]').forEach(btn => {
      btn.addEventListener('click', function () {
        RB.store.removeItem('projects', this.dataset.id);
      });
    });
    // AI polish buttons
    containerEl.querySelectorAll('.ai-polish-btn').forEach(btn => {
      btn.addEventListener('click', async function () {
        const id = this.dataset.id;
        const textarea = this.parentElement.querySelector('textarea');
        const original = textarea.value.trim();
        if (!original) {
          RB.utils.dom.trigger(document, 'toast', {
            message: '请先输入项目描述内容', type: 'warning', duration: 2000
          });
          return;
        }
        this.disabled = true;
        this.textContent = '⏳ 润色中…';
        try {
          const polished = await RB.ai.polish.polish(original);
          if (polished) {
            textarea.value = polished;
            RB.store.updateItem('projects', id, 'description', polished);
            RB.utils.dom.trigger(document, 'toast', {
              message: 'AI润色完成', type: 'success', duration: 2000
            });
          }
        } catch (err) {
          RB.utils.dom.trigger(document, 'toast', {
            message: '润色失败: ' + err.message, type: 'error', duration: 3000
          });
        } finally {
          this.disabled = false;
          this.textContent = '✨ AI润色';
        }
      });
    });
  }

  function add() {
    RB.store.addItem('projects', { name: '', description: '', techStack: '', link: '' });
  }

  function getData() {
    return RB.store.get('resume.projects') || [];
  }

  function validate() {
    const items = getData();
    const errors = {};
    items.forEach((item, i) => {
      if (!item.name || !item.name.trim()) {
        errors[`proj-${i}`] = `项目经历 ${i + 1} 的名称为必填`;
      }
    });
    return { valid: Object.keys(errors).length === 0, errors };
  }

  function esc(s) { return s ? String(s).replace(/"/g, '&quot;') : ''; }

  return { sectionId, render, getData, validate };
})();
