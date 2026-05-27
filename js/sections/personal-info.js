/* Section: Personal Info */
window.RB = window.RB || {};
RB.sections = RB.sections || {};

RB.sections.personalInfo = (() => {
  const { el } = RB.utils.dom;
  const { required, email, phone } = RB.utils.validators;
  const sectionId = 0;
  let composing = false;

  function render(container) {
    const resume = RB.store.get('resume');
    const data = resume.personalInfo || {};

    const fields = [
      { key: 'fullName', label: '姓名', type: 'text', placeholder: '你的全名', required: true },
      { key: 'jobTitle', label: '求职意向', type: 'text', placeholder: '如：高级前端工程师', required: true },
      { key: 'email', label: '邮箱', type: 'email', placeholder: 'your@email.com', required: true },
      { key: 'phone', label: '手机号', type: 'tel', placeholder: '138-0000-0000' },
      { key: 'location', label: '所在城市', type: 'text', placeholder: '如：北京' },
      { key: 'website', label: '个人网站/LinkedIn', type: 'url', placeholder: 'https://...' },
      { key: 'summary', label: '个人简介', type: 'textarea', placeholder: '简要描述你的职业背景和优势（2-3句话）', rows: 3 },
    ];

    fields.forEach(f => {
      const group = el('div', { className: 'form-group' });
      const label = el('label', { className: 'form-label' }, f.label);
      if (f.required) label.appendChild(el('span', { className: 'required' }, ' *'));

      let input;
      if (f.type === 'textarea') {
        input = el('textarea', {
          className: 'form-textarea',
          id: `field-${f.key}`,
          placeholder: f.placeholder,
          rows: f.rows || 3,
          oninput() { if (!composing) save(f.key, this.value); }
        });
      } else {
        input = el('input', {
          className: 'form-input',
          id: `field-${f.key}`,
          type: f.type,
          placeholder: f.placeholder,
          oninput() { if (!composing) save(f.key, this.value); }
        });
      }
      input.value = data[f.key] || '';

      // IME composition handling: don't fire save during pinyin input
      input.addEventListener('compositionstart', () => { composing = true; });
      input.addEventListener('compositionend', (e) => {
        composing = false;
        save(f.key, e.target.value);
      });

      const error = el('div', { className: 'form-error' });

      if (f.required) {
        input.addEventListener('blur', () => {
          const err = required(input.value);
          if (err) {
            input.classList.add('error');
            error.textContent = err;
          } else {
            input.classList.remove('error');
            error.textContent = '';
          }
        });
      }

      if (f.type === 'email') {
        input.addEventListener('blur', () => {
          const err = email(input.value);
          if (err && input.value.trim()) {
            input.classList.add('error');
            error.textContent = err;
          }
        });
      }

      group.appendChild(label);
      group.appendChild(input);
      group.appendChild(error);
      container.appendChild(group);
    });

    RB.store.on('change', (d) => {
      if (d.path === 'resume.personalInfo') {
        fields.forEach(f => {
          const inp = document.getElementById(`field-${f.key}`);
          if (inp && document.activeElement !== inp) {
            inp.value = (d.value && d.value[f.key]) || '';
          }
        });
      }
    });
  }

  function save(key, value) {
    const data = { ...RB.store.get('resume.personalInfo'), [key]: value };
    RB.store.set('resume.personalInfo', data);
  }

  function getData() {
    return RB.store.get('resume.personalInfo');
  }

  function validate() {
    const data = getData();
    const errors = {};
    if (!data.fullName || !data.fullName.trim()) errors.fullName = '请输入姓名';
    if (!data.jobTitle || !data.jobTitle.trim()) errors.jobTitle = '请输入求职意向';
    if (!data.email || !data.email.trim()) errors.email = '请输入邮箱';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = '邮箱格式不正确';
    return { valid: Object.keys(errors).length === 0, errors };
  }

  return { sectionId, render, getData, validate };
})();
