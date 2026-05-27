/* Dynamic Form Renderer */
window.RB = window.RB || {};
RB.components = RB.components || {};

RB.components.formRenderer = (() => {
  const { el, empty, on } = RB.utils.dom;
  let container;
  let currentSectionId = null;
  let currentRenderer = null;

  /* Registered section renderers: { sectionId: { render, getData, validate, schema } } */
  const sections = {};

  function init() {
    container = document.getElementById('form-scroll');
    if (!container) return;

    RB.store.on('stepChange', (data) => {
      const sectionId = RB.components.stepper.STEPS[data.step];
      if (sectionId) {
        renderSection(sectionId.id);
      }
    });
  }

  function register(sectionId, renderer) {
    sections[sectionId] = renderer;
  }

  function renderSection(sectionId) {
    if (!container) return;
    currentSectionId = sectionId;
    currentRenderer = sections[sectionId];
    empty(container);

    if (currentRenderer) {
      const wrapper = el('div', { className: 'step-content' });
      currentRenderer.render(wrapper);
      container.appendChild(wrapper);
    }

    updateStepActions();
  }

  function getCurrentRenderer() {
    return currentRenderer;
  }

  function getCurrentSectionId() {
    return currentSectionId;
  }

  function collectData() {
    if (currentRenderer && currentRenderer.getData) {
      return currentRenderer.getData();
    }
    return {};
  }

  function validate() {
    if (currentRenderer && currentRenderer.validate) {
      return currentRenderer.validate();
    }
    return { valid: true, errors: {} };
  }

  function updateStepActions() {
    const nextBtn = document.getElementById('btn-next');
    const prevBtn = document.getElementById('btn-prev');
    if (!nextBtn || !prevBtn) return;

    const currentStep = RB.store.get('currentStep');
    const totalSteps = RB.components.stepper.STEPS.length;

    if (currentStep === 0) {
      prevBtn.style.visibility = 'hidden';
    } else {
      prevBtn.style.visibility = 'visible';
    }

    if (currentStep >= totalSteps - 1) {
      nextBtn.textContent = '完成 ✓';
    } else {
      nextBtn.textContent = '下一步 →';
    }
  }

  return { init, register, renderSection, getCurrentRenderer, getCurrentSectionId, collectData, validate, updateStepActions };
})();
