/* PDF Export using html2canvas + jsPDF */
window.RB = window.RB || {};
RB.utils = RB.utils || {};

RB.utils.pdf = (() => {
  async function exportPDF(element, filename = 'resume.pdf') {
    if (typeof html2canvas === 'undefined') {
      // Fallback to browser print
      window.print();
      return;
    }

    RB.utils.dom.trigger(document, 'toast', {
      message: '正在生成PDF，请稍候...',
      type: 'info',
      duration: 3000
    });

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false
      });

      const { jsPDF } = window.jspdf;
      const imgData = canvas.toDataURL('image/jpeg', 0.95);

      const a4w = 210; // mm
      const a4h = 297; // mm
      const imgW = canvas.width;
      const imgH = canvas.height;
      const pageH = (imgH / imgW) * a4w;

      const pdf = new jsPDF('p', 'mm', 'a4');
      let heightLeft = pageH;
      let position = 0;

      pdf.addImage(imgData, 'JPEG', 0, position, a4w, pageH);
      heightLeft -= a4h;

      while (heightLeft > 0) {
        position -= a4h;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, a4w, pageH);
        heightLeft -= a4h;
      }

      pdf.save(filename);
      RB.utils.dom.trigger(document, 'toast', {
        message: 'PDF导出成功！',
        type: 'success',
        duration: 2000
      });
    } catch (err) {
      console.error('PDF export failed:', err);
      RB.utils.dom.trigger(document, 'toast', {
        message: 'PDF导出失败，请重试',
        type: 'error',
        duration: 3000
      });
    }
  }

  async function exportPNG(element, filename = 'resume.png') {
    if (typeof html2canvas === 'undefined') {
      RB.utils.dom.trigger(document, 'toast', {
        message: '图片导出需要加载html2canvas库',
        type: 'error',
        duration: 3000
      });
      return;
    }

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false
      });

      const link = document.createElement('a');
      link.download = filename;
      link.href = canvas.toDataURL('image/png');
      link.click();

      RB.utils.dom.trigger(document, 'toast', {
        message: 'PNG导出成功！',
        type: 'success',
        duration: 2000
      });
    } catch (err) {
      console.error('PNG export failed:', err);
    }
  }

  return { exportPDF, exportPNG };
})();
