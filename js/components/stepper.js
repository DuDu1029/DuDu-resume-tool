/* Step Indicator (Stepper) */
window.RB = window.RB || {};
RB.components = RB.components || {};

RB.components.stepper = (() => {
  const { el, empty, delegate } = RB.utils.dom;

  const STEPS = [
    { id: 0, label: '个人信息', icon: '1' },
    { id: 1, label: '教育经历', icon: '2' },
    { id: 2, label: '工作经历', icon: '3' },
    { id: 3, label: '项目经历', icon: '4' },
    { id: 4, label: '技能标签', icon: '5' },
  ];

  let container;

  function init() {
    container = document.getElementById('stepper');
    if (!container) return;
    render();
    // Listen for step changes
    RB.store.on('stepChange', render);
    // Click delegation
    delegate(container, 'click', '.stepper-step', function () {
      const step = parseInt(this.dataset.step);
      RB.store.setStep(step);
    });
  }

  function render() {
    if (!container) return;
    const currentStep = RB.store.get('currentStep');
    empty(container);

    STEPS.forEach((s, i) => {
      let state = '';
      if (s.id === currentStep) state = 'active';
      else if (s.id < currentStep) state = 'done';

      const dot = el('span', { className: 'stepper-dot' },
        state === 'done' ? '✓' : s.icon
      );
      const label = el('span', { className: 'stepper-label' }, s.label);
      const stepEl = el('div', {
        className: `stepper-step ${state}`,
        dataset: { step: s.id }
      }, [dot, label]);

      container.appendChild(stepEl);

      if (i < STEPS.length - 1) {
        container.appendChild(el('div', { className: `stepper-line ${state === 'done' ? '' : ''}` }));
      }
    });
  }

  return { init, STEPS };
})();
