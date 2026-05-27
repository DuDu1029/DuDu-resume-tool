/* Templates Pack 2: 运营市场 / 教育公职 / 极简单页 / 文艺创意 / 科技蓝调 */
window.RB = window.RB || {};
RB.templates = RB.templates || {};

const _ESC = s => s ? String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;') : '';
const _sec = (title, body) => body ? `<div class="resume-section">${title}${body}</div>` : '';

/* ================================================================
   6. 运营市场风 — 色彩明快，重点突出项目成果数据
   ================================================================ */
RB.templates['marketing'] = {
  id: 'marketing', name: '运营市场', description: '运营/市场/品牌岗，数据突出', icon: '📊',
  render(d) {
    const p = d.personalInfo || {};
    let h = `<div class="resume-page" style="padding:18mm 18mm;background:#fff;">`;
    h += `<div style="display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #ff6f3c;padding-bottom:12px;margin-bottom:16px;">`;
    h += `<div><h1 style="color:#2d3436;margin:0;">${_ESC(p.fullName)||'姓名'}</h1>`;
    if (p.jobTitle) h += `<p style="color:#ff6f3c;font-weight:600;margin:2px 0;">${_ESC(p.jobTitle)}</p></div>`;
    h += `<div style="text-align:right;font-size:9pt;color:#999;">${[p.email,p.phone,p.location].filter(Boolean).map(_ESC).join('<br>')}</div></div>`;
    if (p.summary) h += _sec(`<div class="resume-section-title" style="color:#ff6f3c;">核心优势</div>`, `<p style="color:#555;">${_ESC(p.summary)}</p>`);
    if (d.workExperience?.length) {
      h += _sec(`<div class="resume-section-title" style="color:#ff6f3c;">工作经历</div>`,
        d.workExperience.map(w => `<div style="margin-bottom:12px;background:#fff8f5;padding:10px 14px;border-radius:6px;border-left:3px solid #ff6f3c;"><div style="display:flex;justify-content:space-between;"><strong>${_ESC(w.company)}</strong><span style="font-size:8.5pt;color:#aaa;">${_ESC(w.startDate)}—${_ESC(w.endDate)}</span></div><div style="color:#ff6f3c;font-size:10pt;font-weight:500;">${_ESC(w.title)}</div>${(w.description||'').split('\n').filter(l=>l.trim()).map(l=>`<div style="font-size:9pt;color:#666;">📈 ${_ESC(l.trim())}</div>`).join('')}</div>`).join(''));
    }
    if (d.projects?.length) {
      h += _sec(`<div class="resume-section-title" style="color:#ff6f3c;">项目成果</div>`,
        d.projects.map(pj => `<div style="margin-bottom:8px;"><strong>${_ESC(pj.name)}</strong> · ${_ESC(pj.techStack)}<br><span style="font-size:9pt;color:#666;">📊 ${_ESC(pj.description)}</span></div>`).join(''));
    }
    if (d.education?.length) {
      h += _sec(`<div class="resume-section-title" style="color:#ff6f3c;">教育背景</div>`,
        d.education.map(e => `<span style="font-size:10pt;"><strong>${_ESC(e.school)}</strong> ${_ESC(e.degree)} · ${_ESC(e.major)} <span style="color:#aaa;font-size:9pt;">${_ESC(e.startDate)}~${_ESC(e.endDate)}</span></span><br>`).join(''));
    }
    if (d.skills?.length) h += _sec(`<div class="resume-section-title" style="color:#ff6f3c;">技能工具</div>`, `<p>${d.skills.filter(Boolean).map(s=>`<span style="display:inline-block;background:#ff6f3c;color:#fff;padding:3px 10px;margin:2px;font-size:8.5pt;border-radius:10px;">${_ESC(s)}</span>`).join('')}</p>`);
    h += `</div>`; return h;
  }
};

/* ================================================================
   7. 教育/公职风 — 正式排版，重点突出证书与资质
   ================================================================ */
RB.templates['education'] = {
  id: 'education', name: '教育公职', description: '教师/公务员/事业编，正式排版', icon: '🏛',
  render(d) {
    const p = d.personalInfo || {};
    let h = `<div class="resume-page" style="padding:20mm 20mm;background:#fff;">`;
    h += `<div style="text-align:center;border-bottom:2px solid #8b0000;padding-bottom:14px;margin-bottom:16px;">`;
    h += `<h1 style="font-family:serif;color:#333;margin:0;">${_ESC(p.fullName)||'姓名'}</h1>`;
    if (p.jobTitle) h += `<p style="font-size:12pt;color:#555;">${_ESC(p.jobTitle)}</p>`;
    h += `<table style="margin:10px auto 0;font-size:9pt;color:#666;border-collapse:collapse;"><tr>${[p.email,p.phone,p.location].filter(Boolean).map(v=>`<td style="padding:0 16px;">${_ESC(v)}</td>`).join('')}</tr></table>`;
    h += `</div>`;
    if (p.summary) h += _sec(`<div class="resume-section-title" style="font-family:serif;color:#8b0000;text-align:center;border-bottom:1px solid #ddd;">自我评价</div>`, `<p style="text-align:justify;color:#555;text-indent:2em;">${_ESC(p.summary)}</p>`);
    if (d.education?.length) {
      h += _sec(`<div class="resume-section-title" style="font-family:serif;color:#8b0000;text-align:center;border-bottom:1px solid #ddd;">教育背景</div>`,
        d.education.map(e => `<div style="margin-bottom:6px;text-align:center;"><strong>${_ESC(e.school)}</strong> | ${_ESC(e.degree)} · ${_ESC(e.major)} | ${_ESC(e.startDate)}—${_ESC(e.endDate)}</div>`).join(''));
    }
    if (d.workExperience?.length) {
      h += _sec(`<div class="resume-section-title" style="font-family:serif;color:#8b0000;text-align:center;border-bottom:1px solid #ddd;">工作经历</div>`,
        d.workExperience.map(w => `<div style="margin-bottom:14px;"><div style="display:flex;justify-content:space-between;"><strong>${_ESC(w.company)}</strong><span style="color:#888;">${_ESC(w.title)}</span><span style="font-size:9pt;color:#aaa;">${_ESC(w.startDate)}—${_ESC(w.endDate)}</span></div>${(w.description||'').split('\n').filter(l=>l.trim()).map(l=>`<div style="font-size:9.5pt;color:#555;text-indent:1em;">• ${_ESC(l.trim())}</div>`).join('')}</div>`).join(''));
    }
    if (d.skills?.length) h += _sec(`<div class="resume-section-title" style="font-family:serif;color:#8b0000;text-align:center;border-bottom:1px solid #ddd;">资格证书与技能</div>`, `<p style="text-align:center;">${d.skills.filter(Boolean).map(s=>`<span style="display:inline-block;border:1px solid #8b0000;color:#8b0000;padding:3px 12px;margin:2px 4px;font-size:9pt;">${_ESC(s)}</span>`).join('')}</p>`);
    if (d.projects?.length) {
      h += _sec(`<div class="resume-section-title" style="font-family:serif;color:#8b0000;text-align:center;border-bottom:1px solid #ddd;">科研/项目经历</div>`,
        d.projects.map(pj => `<div style="margin-bottom:6px;text-indent:1em;"><strong>${_ESC(pj.name)}</strong>：${_ESC(pj.description)}</div>`).join(''));
    }
    h += `</div>`; return h;
  }
};

/* ================================================================
   8. 极简单页风 — 信息密度高，1页纸适配，阅读高效
   ================================================================ */
RB.templates['compact'] = {
  id: 'compact', name: '极简单页', description: '外企/初创岗，1页纸高密度', icon: '📄',
  render(d) {
    const p = d.personalInfo || {};
    let h = `<div class="resume-page" style="padding:14mm 16mm;background:#fff;font-size:10pt;line-height:1.4;">`;
    h += `<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5px solid #333;padding-bottom:6px;margin-bottom:10px;">`;
    h += `<h1 style="font-size:16pt;margin:0;">${_ESC(p.fullName)||'姓名'}</h1>`;
    h += `<span style="font-size:8.5pt;color:#555;">${_ESC(p.jobTitle)}</span></div>`;
    h += `<div style="display:flex;gap:20px;font-size:8pt;color:#666;margin-bottom:10px;">${[p.email,p.phone,p.location,p.website].filter(Boolean).map(v=>`<span>${_ESC(v)}</span>`).join('')}</div>`;
    if (p.summary) h += `<p style="font-size:9pt;color:#555;margin-bottom:10px;line-height:1.5;">${_ESC(p.summary)}</p>`;
    if (d.workExperience?.length) {
      h += _sec(`<div style="font-size:10pt;font-weight:700;text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid #ddd;margin-bottom:6px;">Experience</div>`,
        d.workExperience.map(w => `<div style="margin-bottom:8px;"><div style="display:flex;justify-content:space-between;"><strong>${_ESC(w.company)}</strong><span style="font-size:8pt;color:#888;">${_ESC(w.startDate)}—${_ESC(w.endDate)}</span></div><em style="font-size:9pt;">${_ESC(w.title)}</em>${(w.description||'').split('\n').filter(l=>l.trim()).map(l=>`<span style="font-size:8.5pt;color:#555;display:block;">· ${_ESC(l.trim())}</span>`).join('')}</div>`).join(''));
    }
    if (d.skills?.length) h += _sec(`<div style="font-size:10pt;font-weight:700;text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid #ddd;margin-bottom:6px;">Skills</div>`, `<p style="font-size:9pt;">${d.skills.filter(Boolean).map(_ESC).join('  ·  ')}</p>`);
    if (d.education?.length) {
      h += _sec(`<div style="font-size:10pt;font-weight:700;text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid #ddd;margin-bottom:6px;">Education</div>`,
        d.education.map(e => `<div style="font-size:9pt;margin-bottom:2px;"><strong>${_ESC(e.school)}</strong> — ${_ESC(e.degree)} ${_ESC(e.major)} <span style="color:#888;font-size:8pt;">${_ESC(e.startDate)}~${_ESC(e.endDate)}</span></div>`).join(''));
    }
    if (d.projects?.length) {
      h += _sec(`<div style="font-size:10pt;font-weight:700;text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid #ddd;margin-bottom:6px;">Projects</div>`,
        d.projects.map(pj => `<div style="font-size:9pt;margin-bottom:4px;"><strong>${_ESC(pj.name)}</strong> ${pj.techStack?`<span style="color:#888;font-size:8pt;">(${_ESC(pj.techStack)})</span>`:''}<br><span style="color:#555;">${_ESC(pj.description)}</span></div>`).join(''));
    }
    h += `</div>`; return h;
  }
};

/* ================================================================
   9. 文艺创意风 — 莫兰迪配色，排版灵动不杂乱
   ================================================================ */
RB.templates['artistic'] = {
  id: 'artistic', name: '文艺创意', description: '文案/策划/内容岗，莫兰迪色', icon: '✒️',
  render(d) {
    const p = d.personalInfo || {};
    let h = `<div class="resume-page" style="padding:22mm 22mm;background:#faf8f5;color:#5d5a58;">`;
    h += `<div style="text-align:center;margin-bottom:20px;">`;
    h += `<h1 style="font-family:serif;color:#8b7e74;font-weight:400;font-size:22pt;letter-spacing:2px;">${_ESC(p.fullName)||'姓名'}</h1>`;
    if (p.jobTitle) h += `<p style="color:#b8a99a;font-style:italic;letter-spacing:1px;">${_ESC(p.jobTitle)}</p>`;
    h += `<p style="font-size:9pt;color:#c4b9ad;">${[p.email,p.phone,p.location].filter(Boolean).map(_ESC).join(' / ')}</p>`;
    h += `</div>`;
    if (p.summary) h += _sec(`<div class="resume-section-title" style="font-family:serif;color:#a69586;font-weight:400;font-size:11pt;text-align:center;">—— 关于我 ——</div>`, `<p style="color:#7a7068;line-height:1.8;text-align:center;">${_ESC(p.summary)}</p>`);
    if (d.workExperience?.length) {
      h += _sec(`<div class="resume-section-title" style="font-family:serif;color:#a69586;font-weight:400;font-size:11pt;text-align:center;">—— 经历 ——</div>`,
        d.workExperience.map(w => `<div style="margin-bottom:12px;padding:10px 14px;border:1px solid #e5ddd5;border-radius:4px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><strong>${_ESC(w.company)}</strong><span style="font-size:8.5pt;color:#c4b9ad;">${_ESC(w.startDate)}—${_ESC(w.endDate)}</span></div><div style="color:#b8a99a;font-size:10pt;">${_ESC(w.title)}</div>${(w.description||'').split('\n').filter(l=>l.trim()).map(l=>`<div style="font-size:9pt;color:#8b7e74;">~ ${_ESC(l.trim())}</div>`).join('')}</div>`).join(''));
    }
    if (d.education?.length) {
      h += _sec(`<div class="resume-section-title" style="font-family:serif;color:#a69586;font-weight:400;font-size:11pt;text-align:center;">—— 教育 ——</div>`,
        d.education.map(e => `<div style="text-align:center;margin-bottom:4px;"><span style="color:#7a7068;">${_ESC(e.school)} / ${_ESC(e.degree)} · ${_ESC(e.major)} / ${_ESC(e.startDate)}—${_ESC(e.endDate)}</span></div>`).join(''));
    }
    if (d.projects?.length) {
      h += _sec(`<div class="resume-section-title" style="font-family:serif;color:#a69586;font-weight:400;font-size:11pt;text-align:center;">—— 项目 ——</div>`,
        d.projects.map(pj => `<div style="margin-bottom:8px;text-align:center;"><strong style="color:#7a7068;">${_ESC(pj.name)}</strong><br><span style="font-size:9pt;color:#8b7e74;">${_ESC(pj.description)}</span></div>`).join(''));
    }
    if (d.skills?.length) h += _sec(`<div class="resume-section-title" style="font-family:serif;color:#a69586;font-weight:400;font-size:11pt;text-align:center;">—— 技能 ——</div>`, `<p style="text-align:center;">${d.skills.filter(Boolean).map(s=>`<span style="display:inline-block;color:#8b7e74;border-bottom:1px solid #e5ddd5;padding:0 8px;margin:2px 6px;font-size:9pt;">${_ESC(s)}</span>`).join('')}</p>`);
    h += `</div>`; return h;
  }
};

/* ================================================================
   10. 科技蓝调风 — 浅蓝主色，清爽干练，适配大厂审美
   ================================================================ */
RB.templates['tech-blue'] = {
  id: 'tech-blue', name: '科技蓝调', description: 'IT/互联网/数据岗，清爽干练', icon: '🔷',
  render(d) {
    const p = d.personalInfo || {};
    let h = `<div class="resume-page" style="padding:16mm 18mm;background:#fff;">`;
    h += `<div style="display:flex;gap:16px;margin-bottom:18px;align-items:flex-start;">`;
    h += `<div style="width:4px;align-self:stretch;background:linear-gradient(180deg,#2196F3,#00BCD4);border-radius:2px;"></div>`;
    h += `<div style="flex:1;"><h1 style="color:#1565C0;margin:0;font-weight:600;">${_ESC(p.fullName)||'姓名'}</h1>`;
    if (p.jobTitle) h += `<p style="color:#2196F3;font-weight:500;margin:2px 0;">${_ESC(p.jobTitle)}</p>`;
    h += `<p style="font-size:9pt;color:#90A4AE;">${[p.email,p.phone,p.location].filter(Boolean).map(_ESC).join('  ·  ')}</p></div></div>`;
    if (p.summary) h += _sec(`<div class="resume-section-title" style="color:#1565C0;font-size:10pt;"># 关于</div>`, `<p style="color:#546E7A;font-size:10pt;">${_ESC(p.summary)}</p>`);
    if (d.workExperience?.length) {
      h += _sec(`<div class="resume-section-title" style="color:#1565C0;font-size:10pt;"># 经历</div>`,
        d.workExperience.map(w => `<div style="margin-bottom:12px;padding:8px 12px;background:#F5F9FF;border-radius:6px;"><div style="display:flex;justify-content:space-between;"><strong style="color:#1565C0;">${_ESC(w.company)}</strong><span style="font-size:8pt;color:#90A4AE;">${_ESC(w.startDate)}—${_ESC(w.endDate)}</span></div><div style="color:#2196F3;font-size:9.5pt;font-weight:500;">${_ESC(w.title)}</div>${(w.description||'').split('\n').filter(l=>l.trim()).map(l=>`<div style="font-size:9pt;color:#607D8B;">▹ ${_ESC(l.trim())}</div>`).join('')}</div>`).join(''));
    }
    if (d.skills?.length) {
      h += _sec(`<div class="resume-section-title" style="color:#1565C0;font-size:10pt;"># 技术栈</div>`,
        `<div style="display:flex;flex-wrap:wrap;gap:6px;">${d.skills.filter(Boolean).map(s=>`<span style="background:#E3F2FD;color:#1565C0;padding:3px 10px;font-size:8.5pt;border-radius:3px;font-weight:500;">${_ESC(s)}</span>`).join('')}</div>`);
    }
    if (d.projects?.length) {
      h += _sec(`<div class="resume-section-title" style="color:#1565C0;font-size:10pt;"># 项目</div>`,
        d.projects.map(pj => `<div style="margin-bottom:8px;"><strong style="color:#1565C0;">${_ESC(pj.name)}</strong> ${pj.techStack?`<code style="font-size:8pt;background:#E3F2FD;padding:1px 6px;border-radius:3px;color:#1565C0;">${_ESC(pj.techStack)}</code>`:''}<br><span style="font-size:9pt;color:#607D8B;">${_ESC(pj.description)}</span></div>`).join(''));
    }
    if (d.education?.length) {
      h += _sec(`<div class="resume-section-title" style="color:#1565C0;font-size:10pt;"># 教育</div>`,
        d.education.map(e => `<div style="margin-bottom:2px;font-size:10pt;"><strong style="color:#455A64;">${_ESC(e.school)}</strong> / ${_ESC(e.degree)} ${_ESC(e.major)}<span style="float:right;font-size:8pt;color:#90A4AE;">${_ESC(e.startDate)}—${_ESC(e.endDate)}</span></div>`).join(''));
    }
    h += `</div>`; return h;
  }
};

// Register all
Object.keys(RB.templates).filter(k => RB.templates[k].render).forEach(k => {
  RB.templates.registry.register(RB.templates[k]);
});
