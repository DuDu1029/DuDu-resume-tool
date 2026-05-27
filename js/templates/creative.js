/* Template: Creative （文艺） */
window.RB = window.RB || {};
RB.templates = RB.templates || {};

RB.templates.creative = {
  id: 'creative',
  name: '文艺',
  description: '个性双栏，适合创意/媒体/设计岗位',
  icon: '▲',

  render(data) {
    const { personalInfo, education, workExperience, projects, skills } = data;
    const p = personalInfo || {};

    const esc = (s) => {
      if (!s) return '';
      return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    };

    let html = `<div class="resume-page">`;

    // === LEFT SIDEBAR ===
    html += `<div class="creative-sidebar">`;
    html += `<h1>${esc(p.fullName) || '你的姓名'}</h1>`;
    if (p.jobTitle) html += `<div class="subtitle">${esc(p.jobTitle)}</div>`;

    // Contact Info in sidebar
    html += `<div class="sidebar-section"><h3>联系方式</h3>`;
    html += `<div class="contact-row">`;
    if (p.email) html += `<span>${esc(p.email)}</span>`;
    if (p.phone) html += `<span>${esc(p.phone)}</span>`;
    if (p.location) html += `<span>${esc(p.location)}</span>`;
    if (p.website) html += `<span><a href="${esc(p.website)}" target="_blank" style="color:#74b9ff;">${esc(p.website)}</a></span>`;
    html += `</div></div>`;

    // Skills in sidebar
    if (skills && skills.length) {
      html += `<div class="sidebar-section"><h3>技能</h3>`;
      skills.filter(Boolean).forEach(s => {
        html += `<p style="margin-bottom:3px;">${esc(s)}</p>`;
      });
      html += `</div>`;
    }

    // Education in sidebar
    if (education && education.length) {
      html += `<div class="sidebar-section"><h3>教育</h3>`;
      education.forEach(e => {
        html += `<div style="margin-bottom:8px;">`;
        html += `<strong style="font-size:9pt;">${esc(e.school)}</strong>`;
        if (e.degree) html += `<p style="font-size:8.5pt;margin:1px 0;">${esc(e.degree)} · ${esc(e.major)}</p>`;
        if (e.startDate) html += `<p style="font-size:8.5pt;margin:1px 0;color:#999;">${esc(e.startDate)} — ${esc(e.endDate)}</p>`;
        html += `</div>`;
      });
      html += `</div>`;
    }

    html += `</div>`;

    // === RIGHT MAIN ===
    html += `<div class="creative-main">`;

    // Summary
    if (p.summary) {
      html += `<div class="resume-section">`;
      html += `<div class="resume-section-title">关于我</div>`;
      html += `<p style="font-size:10pt;color:#444;line-height:1.7;">${esc(p.summary)}</p>`;
      html += `</div>`;
    }

    // Work Experience
    if (workExperience && workExperience.length) {
      html += `<div class="resume-section">`;
      html += `<div class="resume-section-title">工作经历</div>`;
      workExperience.forEach(w => {
        html += `<div style="margin-bottom:14px;">`;
        html += `<div style="display:flex;justify-content:space-between;align-items:baseline;">`;
        html += `<h3 style="margin:0;">${esc(w.company)}</h3>`;
        if (w.startDate || w.endDate) {
          html += `<span style="font-size:9pt;color:#999;">${esc(w.startDate)} — ${esc(w.endDate)}</span>`;
        }
        html += `</div>`;
        if (w.title) html += `<p style="font-size:10pt;color:#555;font-style:italic;">${esc(w.title)}</p>`;
        if (w.description) {
          const bullets = w.description.split('\n').filter(b => b.trim());
          if (bullets.length) {
            html += `<ul>${bullets.map(b => `<li style="font-size:9.5pt;">${esc(b.trim())}</li>`).join('')}</ul>`;
          }
        }
        html += `</div>`;
      });
      html += `</div>`;
    }

    // Projects
    if (projects && projects.length) {
      html += `<div class="resume-section">`;
      html += `<div class="resume-section-title">项目</div>`;
      projects.forEach(proj => {
        html += `<div style="margin-bottom:12px;">`;
        html += `<h3 style="margin:0;">${esc(proj.name)}</h3>`;
        if (proj.techStack) html += `<p style="font-size:9pt;color:#999;">${esc(proj.techStack)}</p>`;
        if (proj.description) html += `<p style="font-size:10pt;color:#444;">${esc(proj.description)}</p>`;
        if (proj.link) html += `<a href="${esc(proj.link)}" target="_blank" style="font-size:9pt;color:#2d3436;">🔗 查看项目</a>`;
        html += `</div>`;
      });
      html += `</div>`;
    }

    html += `</div>`;
    html += `</div>`;
    return html;
  }
};

RB.templates.registry.register(RB.templates.creative);
