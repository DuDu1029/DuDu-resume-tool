/* Template: Business （商务） */
window.RB = window.RB || {};
RB.templates = RB.templates || {};

RB.templates.business = {
  id: 'business',
  name: '商务',
  description: '专业稳重，适合金融/咨询/管理岗位',
  icon: '■',

  render(data) {
    const { personalInfo, education, workExperience, projects, skills } = data;
    const p = personalInfo || {};

    const esc = (s) => {
      if (!s) return '';
      return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    };

    const contactParts = [];
    if (p.email) contactParts.push(`✉ ${esc(p.email)}`);
    if (p.phone) contactParts.push(`☎ ${esc(p.phone)}`);
    if (p.location) contactParts.push(`📍 ${esc(p.location)}`);

    let html = `<div class="resume-page">`;

    // Header
    html += `<h1>${esc(p.fullName) || '你的姓名'}</h1>`;
    if (p.jobTitle) html += `<p style="font-size:11pt;color:#1a3a5c;font-weight:500;">${esc(p.jobTitle)}</p>`;
    if (contactParts.length) {
      html += `<div class="contact-row">${contactParts.map(c => `<span>${c}</span>`).join('')}</div>`;
    }

    // Summary
    if (p.summary) {
      html += `<div class="resume-section">`;
      html += `<div class="resume-section-title">专业概述</div>`;
      html += `<p style="font-size:10pt;color:#444;line-height:1.7;">${esc(p.summary)}</p>`;
      html += `</div>`;
    }

    // Work Experience
    if (workExperience && workExperience.length) {
      html += `<div class="resume-section">`;
      html += `<div class="resume-section-title">工作经历</div>`;
      workExperience.forEach(w => {
        html += `<div style="margin-bottom:14px;">`;
        html += `<div class="item-header"><h3>${esc(w.company)}</h3>`;
        if (w.startDate || w.endDate) {
          html += `<span class="date">${esc(w.startDate)} — ${esc(w.endDate)}</span>`;
        }
        html += `</div>`;
        if (w.title) html += `<div class="item-sub">${esc(w.title)}</div>`;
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

    // Education
    if (education && education.length) {
      html += `<div class="resume-section">`;
      html += `<div class="resume-section-title">教育背景</div>`;
      education.forEach(e => {
        html += `<div style="margin-bottom:8px;">`;
        html += `<div class="item-header"><strong>${esc(e.school)}</strong>`;
        if (e.startDate || e.endDate) {
          html += `<span class="date">${esc(e.startDate)} — ${esc(e.endDate)}</span>`;
        }
        html += `</div>`;
        if (e.degree || e.major) {
          html += `<div class="item-sub">${esc(e.degree)} · ${esc(e.major)}</div>`;
        }
        html += `</div>`;
      });
      html += `</div>`;
    }

    // Projects
    if (projects && projects.length) {
      html += `<div class="resume-section">`;
      html += `<div class="resume-section-title">项目经历</div>`;
      projects.forEach(proj => {
        html += `<div style="margin-bottom:10px;">`;
        html += `<h3>${esc(proj.name)}</h3>`;
        if (proj.techStack) html += `<div class="item-sub">技术栈：${esc(proj.techStack)}</div>`;
        if (proj.description) html += `<p style="font-size:10pt;color:#444;">${esc(proj.description)}</p>`;
        if (proj.link) html += `<a href="${esc(proj.link)}" target="_blank" style="font-size:9pt;">项目链接 →</a>`;
        html += `</div>`;
      });
      html += `</div>`;
    }

    // Skills
    if (skills && skills.length) {
      html += `<div class="resume-section">`;
      html += `<div class="resume-section-title">专业技能</div>`;
      html += `<p>${skills.filter(Boolean).map(s => `<span class="resume-tag">${esc(s)}</span>`).join('')}</p>`;
      html += `</div>`;
    }

    html += `</div>`;
    return html;
  }
};

RB.templates.registry.register(RB.templates.business);
