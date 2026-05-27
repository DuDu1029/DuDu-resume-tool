/* Section: Work Experience */
window.RB = window.RB || {};
RB.sections = RB.sections || {};

RB.sections.workExperience = (() => {
  const { el, empty } = RB.utils.dom;
  const sectionId = 2;
  let containerEl;
  let composing = false;
  let prevLength = 0;

  function render(container) {
    containerEl = container;
    const items = RB.store.get('resume.workExperience') || [];
    prevLength = items.length;
    draw();
    // Only redraw when items are added or removed, NOT on field value changes
    RB.store.on('change', (d) => {
      if (d.path === 'resume.workExperience') {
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
    const items = RB.store.get('resume.workExperience') || [];

    items.forEach((item, idx) => {
      const card = el('div', { className: 'section-card' });
      card.innerHTML = `
        <div class="section-card-header">
          <span class="section-card-title">工作经历 ${idx + 1}</span>
          <button class="remove-item-btn" data-action="remove" data-id="${item.id}">✕</button>
        </div>
        <div class="form-group">
          <label class="form-label">公司名称 <span class="required">*</span></label>
          <input class="form-input" data-id="${item.id}" data-field="company" type="text" placeholder="如：字节跳动" value="${esc(item.company)}">
        </div>
        <div class="form-group">
          <label class="form-label">职位</label>
          <input class="form-input" data-id="${item.id}" data-field="title" type="text" placeholder="如：高级前端工程师" value="${esc(item.title)}">
        </div>
        <div style="display:flex;gap:12px;">
          <div class="form-group" style="flex:1;">
            <label class="form-label">开始时间</label>
            <input class="form-input" data-id="${item.id}" data-field="startDate" type="text" placeholder="如：2024.06" value="${esc(item.startDate)}">
          </div>
          <div class="form-group" style="flex:1;">
            <label class="form-label">结束时间</label>
            <input class="form-input" data-id="${item.id}" data-field="endDate" type="text" placeholder="如：至今" value="${esc(item.endDate)}">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">工作描述（每行一条）</label>
          <textarea class="form-textarea" data-id="${item.id}" data-field="description" rows="4" placeholder="每行写一条工作成果，建议采用STAR法则：&#10;• 主导XX项目，使用XX技术，提升XX指标30%&#10;• 带领X人团队完成XX功能开发">${esc(item.description)}</textarea>
          <button class="ai-polish-btn" data-id="${item.id}" data-section="workExperience" data-field="description">✨ AI润色</button>
        </div>
      `;
      containerEl.appendChild(card);
    });

    // Add button
    const addBtn = el('button', { className: 'add-item-btn', onclick: add }, '+ 添加工作经历');
    containerEl.appendChild(addBtn);

    if (items.length === 0) {
      const emptyState = el('div', { className: 'empty-state' });
      emptyState.innerHTML = `<div class="empty-state-icon">💼</div><div class="empty-state-text">还没有添加工作经历</div>`;
      containerEl.appendChild(emptyState);
    }

    containerEl.querySelectorAll('input[data-field], textarea[data-field]').forEach(inp => {
      inp.addEventListener('input', function () {
        if (composing) return;
        RB.store.updateItem('workExperience', this.dataset.id, this.dataset.field, this.value);
      });
      inp.addEventListener('compositionstart', () => { composing = true; });
      inp.addEventListener('compositionend', function () {
        composing = false;
        RB.store.updateItem('workExperience', this.dataset.id, this.dataset.field, this.value);
      });
    });
    containerEl.querySelectorAll('[data-action="remove"]').forEach(btn => {
      btn.addEventListener('click', function () {
        RB.store.removeItem('workExperience', this.dataset.id);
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
            message: '请先输入工作描述内容', type: 'warning', duration: 2000
          });
          return;
        }
        this.disabled = true;
        this.textContent = '⏳ 润色中…';
        try {
          const polished = await RB.ai.polish.polish(original);
          if (polished) {
            textarea.value = polished;
            RB.store.updateItem('workExperience', id, 'description', polished);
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
    RB.store.addItem('workExperience', { company: '', title: '', startDate: '', endDate: '', description: '' });
  }

  function getData() {
    return RB.store.get('resume.workExperience') || [];
  }

  function validate() {
    const items = getData();
    const errors = {};
    items.forEach((item, i) => {
      if (!item.company || !item.company.trim()) {
        errors[`work-${i}`] = `工作经历 ${i + 1} 的公司名称为必填`;
      }
    });
    return { valid: Object.keys(errors).length === 0, errors };
  }

  function esc(s) { return s ? String(s).replace(/"/g, '&quot;') : ''; }

  return { sectionId, render, getData, validate };
})();
