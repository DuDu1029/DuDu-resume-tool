/* Form Validators */
window.RB = window.RB || {};
RB.utils = RB.utils || {};

RB.utils.validators = (() => {
  function required(value) {
    return (value && value.toString().trim().length > 0) ? null : '此项为必填';
  }

  function email(value) {
    if (!value || !value.trim()) return null;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? null : '邮箱格式不正确';
  }

  function phone(value) {
    if (!value || !value.trim()) return null;
    return /^[\d\s\-+()]{7,18}$/.test(value) ? null : '手机号格式不正确';
  }

  function url(value) {
    if (!value || !value.trim()) return null;
    try { new URL(value); return null; } catch { return '链接格式不正确'; }
  }

  function dateRange(start, end) {
    if (!start || !end) return null;
    if (new Date(start) > new Date(end)) return '开始日期不能晚于结束日期';
    return null;
  }

  function minLength(len) {
    return (value) => (value && value.trim().length >= len) ? null : `至少需要${len}个字符`;
  }

  function validateField(value, rules) {
    for (const rule of rules) {
      const error = rule(value);
      if (error) return error;
    }
    return null;
  }

  function validateForm(fields) {
    const errors = {};
    let valid = true;
    for (const [key, { value, rules }] of Object.entries(fields)) {
      if (rules) {
        const error = validateField(value, rules);
        if (error) { errors[key] = error; valid = false; }
      }
    }
    return { valid, errors };
  }

  return { required, email, phone, url, dateRange, minLength, validateField, validateForm };
})();
