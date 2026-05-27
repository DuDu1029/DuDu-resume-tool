/* App Entry Point — Initializes all modules and wires up interactions */
window.RB = window.RB || {};

RB.app = (() => {
  const { $, on, trigger } = RB.utils.dom;

  function init() {
    // 1. Try to restore saved data
    RB.store.loadFromStorage();

    // 2. Initialize components
    RB.components.toast.init();
    RB.components.stepper.init();
    RB.components.autoSave.init();
    RB.components.templatePicker.init();
    RB.components.previewRenderer.init();
    RB.components.formRenderer.init();

    // 3. Register form sections
    const sectionMap = {
      0: RB.sections.personalInfo,
      1: RB.sections.education,
      2: RB.sections.workExperience,
      3: RB.sections.projects,
      4: RB.sections.skills,
    };

    Object.entries(sectionMap).forEach(([stepId, renderer]) => {
      RB.components.formRenderer.register(parseInt(stepId), renderer);
    });

    // 4. Render initial step
    const initialStep = RB.store.get('currentStep');
    RB.components.formRenderer.renderSection(initialStep);

    // 5. Setup navigation buttons
    setupNavigation();

    // 6. Setup export buttons
    setupExport();

    // 7. Setup mobile tabs
    setupMobile();

    // 8. Setup keyboard shortcuts
    setupKeyboard();

    // 9. Welcome toast
    const saved = RB.utils.storage.load('resume_data');
    if (saved && saved.resume) {
      setTimeout(() => {
        trigger(document, 'toast', {
          message: '已恢复上次保存的简历数据',
          type: 'info',
          duration: 2500
        });
      }, 500);
    }

    console.log('✓ AI简历生成器初始化完成');
    console.log('  模板:', RB.templates.registry.getAll().map(t => t.name).join(', '));
    console.log('  步骤:', RB.components.stepper.STEPS.map(s => s.label).join(' → '));
  }

  function setupNavigation() {
    const nextBtn = $('#btn-next');
    const prevBtn = $('#btn-prev');

    on(nextBtn, 'click', () => {
      const currentStep = RB.store.get('currentStep');
      const totalSteps = RB.components.stepper.STEPS.length;

      // Validate current step
      const renderer = RB.components.formRenderer.getCurrentRenderer();
      if (renderer && renderer.validate) {
        const { valid, errors } = renderer.validate();
        if (!valid) {
          const firstError = Object.values(errors)[0] || '请完善必填信息';
          trigger(document, 'toast', { message: firstError, type: 'warning', duration: 2500 });
          return;
        }
      }

      if (currentStep < totalSteps - 1) {
        RB.store.setStep(currentStep + 1);
      } else {
        // Last step: show completion
        trigger(document, 'toast', {
          message: '简历填写完成！可以导出PDF了',
          type: 'success',
          duration: 3000
        });
      }
    });

    on(prevBtn, 'click', () => {
      const currentStep = RB.store.get('currentStep');
      if (currentStep > 0) {
        RB.store.setStep(currentStep - 1);
      }
    });
  }

  function setupExport() {
    const exportPDFBtn = $('#btn-export-pdf');
    const exportPNGBtn = $('#btn-export-png');

    on(exportPDFBtn, 'click', () => {
      const preview = $('#resume-preview');
      if (!preview) return;
      const name = (RB.store.get('resume.personalInfo.fullName') || 'resume').trim() || 'resume';
      RB.utils.pdf.exportPDF(preview, `${name}.pdf`);
    });

    if (exportPNGBtn) {
      on(exportPNGBtn, 'click', () => {
        const preview = $('#resume-preview');
        if (!preview) return;
        const name = (RB.store.get('resume.personalInfo.fullName') || 'resume').trim() || 'resume';
        RB.utils.pdf.exportPNG(preview, `${name}.png`);
      });
    }
  }

  function setupMobile() {
    const tabEdit = $('#mobile-tab-edit');
    const tabPreview = $('#mobile-tab-preview');
    const formPanel = $('#form-panel');
    const previewPanel = $('#preview-panel');
    const mobileTabs = $('#mobile-tabs');

    if (!tabEdit || !tabPreview) return;

    const BREAKPOINT = 768;
    let isMobile = false;

    const setActiveTab = (active, inactive) => {
      active.style.fontWeight = '600';
      active.style.color = 'var(--color-text)';
      inactive.style.fontWeight = '500';
      inactive.style.color = 'var(--color-text-muted)';
    };

    function applyLayout() {
      const shouldBeMobile = window.innerWidth < BREAKPOINT;

      if (shouldBeMobile) {
        isMobile = true;
        mobileTabs.style.display = 'flex';
        // Default: show edit, hide preview
        formPanel.style.display = 'flex';
        previewPanel.style.display = 'none';
        setActiveTab(tabEdit, tabPreview);
      } else {
        isMobile = false;
        mobileTabs.style.display = 'none';
        // Remove ALL inline display overrides — let CSS handle desktop layout
        formPanel.style.display = '';
        previewPanel.style.display = '';
      }
    }

    // Tab clicks — only effective on mobile
    on(tabEdit, 'click', () => {
      if (!isMobile) return;
      setActiveTab(tabEdit, tabPreview);
      formPanel.style.display = 'flex';
      previewPanel.style.display = 'none';
    });

    on(tabPreview, 'click', () => {
      if (!isMobile) return;
      setActiveTab(tabPreview, tabEdit);
      formPanel.style.display = 'none';
      previewPanel.style.display = 'flex';
    });

    // Resize: crossing the breakpoint resets inline display styles
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(applyLayout, 120);
    });

    // Initial layout
    applyLayout();
  }

  function setupKeyboard() {
    on(document, 'keydown', (e) => {
      // Ctrl+S to export PDF
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        const preview = $('#resume-preview');
        if (preview) {
          const name = (RB.store.get('resume.personalInfo.fullName') || 'resume').trim() || 'resume';
          RB.utils.pdf.exportPDF(preview, `${name}.pdf`);
        }
      }
      // Arrow keys for step navigation
      if (e.key === 'ArrowRight' && e.ctrlKey) {
        e.preventDefault();
        $('#btn-next').click();
      }
      if (e.key === 'ArrowLeft' && e.ctrlKey) {
        e.preventDefault();
        $('#btn-prev').click();
      }
    });
  }

  return { init };
})();

// Auto-initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  RB.app.init();
});
