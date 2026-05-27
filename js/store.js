/* Global State Store (Observable) */
window.RB = window.RB || {};

RB.store = (() => {
  const listeners = {};

  const DEFAULT_RESUME = {
    personalInfo: {
      fullName: '', jobTitle: '', email: '', phone: '',
      location: '', website: '', summary: ''
    },
    education: [],
    workExperience: [],
    projects: [],
    skills: []
  };

  let state = {
    currentStep: 0,
    currentTemplate: 'minimal',
    resume: JSON.parse(JSON.stringify(DEFAULT_RESUME))
  };

  /* --- Deep get/set --- */
  function get(path) {
    return path.split('.').reduce((obj, k) => (obj != null ? obj[k] : undefined), state);
  }

  function set(path, value) {
    const keys = path.split('.');
    const last = keys.pop();
    const target = keys.reduce((obj, k) => {
      if (obj[k] == null || typeof obj[k] !== 'object') obj[k] = {};
      return obj[k];
    }, state);
    const old = target[last];
    target[last] = value;
    notify('change', { path, value, old });
    return value;
  }

  /* --- Event system --- */
  function on(event, fn) {
    if (!listeners[event]) listeners[event] = [];
    listeners[event].push(fn);
    return () => { listeners[event] = listeners[event].filter(f => f !== fn); };
  }

  function notify(event, data) {
    (listeners[event] || []).forEach(fn => fn(data));
  }

  /* --- Item helpers (for arrays) --- */
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

  function addItem(section, item) {
    const arr = get('resume.' + section);
    if (!Array.isArray(arr)) return;
    const newItem = { ...item, id: uid() };
    set('resume.' + section, [...arr, newItem]);
    return newItem.id;
  }

  function removeItem(section, id) {
    const arr = get('resume.' + section);
    if (!Array.isArray(arr)) return;
    set('resume.' + section, arr.filter(it => it.id !== id));
  }

  function updateItem(section, id, field, value) {
    const arr = get('resume.' + section);
    if (!Array.isArray(arr)) return;
    set('resume.' + section, arr.map(it => it.id === id ? { ...it, [field]: value } : it));
  }

  /* --- Step & Template --- */
  function setStep(n) {
    state.currentStep = n;
    notify('stepChange', { step: n });
    notify('change', { path: 'currentStep', value: n });
  }

  function setTemplate(id) {
    state.currentTemplate = id;
    notify('templateChange', { template: id });
    notify('change', { path: 'currentTemplate', value: id });
  }

  function resetResume() {
    state.resume = JSON.parse(JSON.stringify(DEFAULT_RESUME));
    state.currentStep = 0;
    notify('reset');
    notify('change', { path: 'resume', value: state.resume });
  }

  function getState() { return state; }

  function loadFromStorage() {
    const saved = RB.utils.storage.load('resume_data');
    if (saved && saved.resume) {
      state.resume = saved.resume;
      state.currentStep = saved.currentStep || 0;
      state.currentTemplate = saved.currentTemplate || 'minimal';
      notify('change', { path: 'resume', value: state.resume });
      notify('stepChange', { step: state.currentStep });
      notify('templateChange', { template: state.currentTemplate });
      return true;
    }
    return false;
  }

  function saveToStorage() {
    RB.utils.storage.save('resume_data', {
      resume: state.resume,
      currentStep: state.currentStep,
      currentTemplate: state.currentTemplate
    });
  }

  return {
    get, set, on, notify,
    addItem, removeItem, updateItem, uid,
    setStep, setTemplate, resetResume,
    getState, loadFromStorage, saveToStorage,
    DEFAULT_RESUME
  };
})();
