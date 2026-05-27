/* Template: Minimal （简约） */
window.RB = window.RB || {};
RB.templates = RB.templates || {};

RB.templates.minimal = {
  id: 'minimal',
  name: '简约',
  description: '极简留白，适合设计/互联网岗位',
  icon: '●',

  render(data) {
    const { personalInfo, education, workExperience, projects, skills } = data;
    const p = personalInfo || {};

    const escape = (s) => {
      if (!s) return '';
      return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    };

    const contactParts = [];
    if (p.email) contactParts.push(escape(p.email));
    if (p.phone) contactParts.push(escape(p.phone));
    if (p.location) contactParts.push(escape(p.location));
    if (p.website) contactParts.push(`<a href="${escape(p.website)}" target="_blank">${escape(p.website)}</a>`);

    let html = `<div class="resume-page">`;

    // Header
    html += `<h1>${escape(p.fullName) || '你的姓名'}</h1>`;
    if (p.jobTitle) html += `<p style="text-align:center;font-size:11pt;color:#666;margin-bottom:10px;">${escape(p.jobTitle)}</p>`;
    if (contactParts.length) {
      html += `<div class="contact-row">${contactParts.map(c => `<span>${c}</span>`).join('')}</div>`;
    }

    // Summary
    if (p.summary) {
      html += `<div class="resume-section">`;
      html += `<div class="resume-section-title">个人简介</div>`;
      html += `<p style="font-size:10pt;color:#444;line-height:1.7;">${escape(p.summary)}</p>`;
      html += `</div>`;
    }

    // Work Experience
    if (workExperience && workExperience.length) {
      html += `<div class="resume-section">`;
      html += `<div class="resume-section-title">工作经历</div>`;
      workExperience.forEach(w => {
        html += `<div style="margin-bottom:12px;">`;
        html += `<h3>${escape(w.title)} — ${escape(w.company)}</h3>`;
        if (w.startDate || w.endDate) {
          html += `<p style="font-size:9pt;color:#999;">${escape(w.startDate)} — ${escape(w.endDate)}</p>`;
        }
        if (w.description) {
          const bullets = w.description.split('\n').filter(b => b.trim());
          if (bullets.length) {
            html += `<ul>${bullets.map(b => `<li>${escape(b.trim())}</li>`).join('')}</ul>`;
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
        html += `<h3>${escape(e.school)}</h3>`;
        if (e.degree || e.major) {
          html += `<p style="font-size:10pt;color:#555;">${escape(e.degree)} · ${escape(e.major)}</p>`;
        }
        if (e.startDate || e.endDate) {
          html += `<p style="font-size:9pt;color:#999;">${escape(e.startDate)} — ${escape(e.endDate)}</p>`;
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
        html += `<h3>${escape(proj.name)}</h3>`;
        if (proj.techStack) {
          html += `<p style="font-size:9pt;color:#999;">${escape(proj.techStack)}</p>`;
        }
        if (proj.description) html += `<p style="font-size:10pt;color:#444;">${escape(proj.description)}</p>`;
        if (proj.link) html += `<a href="${escape(proj.link)}" target="_blank" style="font-size:9pt;">${escape(proj.link)}</a>`;
        html += `</div>`;
      });
      html += `</div>`;
    }

    // Skills
    if (skills && skills.length) {
      html += `<div class="resume-section">`;
      html += `<div class="resume-section-title">技能</div>`;
      html += `<p>${skills.filter(Boolean).map(s => `<span class="resume-tag">${escape(s)}</span>`).join('')}</p>`;
      html += `</div>`;
    }

    html += `</div>`;
    return html;
  }
};

RB.templates.registry.register(RB.templates.minimal);
