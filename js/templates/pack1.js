/* Templates Pack 1: 极简商务 / 清新校园 / 互联网技术 / 创意设计 / 金融咨询 */
window.RB = window.RB || {};
RB.templates = RB.templates || {};

const ESC = s => s ? String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;') : '';
const section = (title, body) => body ? `<div class="resume-section">${title}${body}</div>` : '';

/* ================================================================
   1. 极简商务风 — 黑白配色，严谨排版，ATS友好
   ================================================================ */
RB.templates['minimal-biz'] = {
  id: 'minimal-biz', name: '极简商务', description: '国企/大厂通用，ATS友好', icon: '⬛',
  render(d) {
    const p = d.personalInfo || {};
    const contact = [p.email, p.phone, p.location].filter(Boolean).join(' | ');
    let h = `<div class="resume-page">`;
    h += `<h1 style="text-align:center;letter-spacing:3px;font-weight:300;">${ESC(p.fullName)||'姓名'}</h1>`;
    if (p.jobTitle) h += `<p style="text-align:center;color:#555;margin-bottom:4px;">${ESC(p.jobTitle)}</p>`;
    if (contact) h += `<p style="text-align:center;font-size:9pt;color:#888;margin-bottom:18px;border-bottom:1px solid #ddd;padding-bottom:10px;">${ESC(contact)}</p>`;
    if (p.summary) h += section(`<div class="resume-section-title" style="text-align:center;border-bottom:1px solid #333;">个人概述</div>`, `<p style="text-align:center;color:#555;">${ESC(p.summary)}</p>`);
    if (d.workExperience?.length) {
      h += section(`<div class="resume-section-title" style="border-bottom:1px solid #333;">工作经历</div>`,
        d.workExperience.map(w => `<div style="margin-bottom:12px;"><strong>${ESC(w.company)}</strong> — ${ESC(w.title)}<span style="float:right;font-size:9pt;color:#999;">${ESC(w.startDate)} ~ ${ESC(w.endDate)}</span><br>${(w.description||'').split('\n').filter(l=>l.trim()).map(l=>`<span style="font-size:9.5pt;color:#555;">• ${ESC(l.trim())}</span><br>`).join('')}</div>`).join(''));
    }
    if (d.education?.length) {
      h += section(`<div class="resume-section-title" style="border-bottom:1px solid #333;">教育背景</div>`,
        d.education.map(e => `<div style="margin-bottom:6px;"><strong>${ESC(e.school)}</strong> / ${ESC(e.degree)} ${ESC(e.major)}<span style="float:right;font-size:9pt;color:#999;">${ESC(e.startDate)} ~ ${ESC(e.endDate)}</span></div>`).join(''));
    }
    if (d.projects?.length) {
      h += section(`<div class="resume-section-title" style="border-bottom:1px solid #333;">项目经历</div>`,
        d.projects.map(pj => `<div style="margin-bottom:8px;"><strong>${ESC(pj.name)}</strong> ${pj.techStack?`<span style="font-size:9pt;color:#888;">[${ESC(pj.techStack)}]</span>`:''}<br><span style="font-size:9.5pt;color:#555;">${ESC(pj.description)}</span></div>`).join(''));
    }
    if (d.skills?.length) h += section(`<div class="resume-section-title" style="border-bottom:1px solid #333;">技能</div>`, `<p>${d.skills.filter(Boolean).map(s=>`<span class="resume-tag" style="background:#f0f0f0;color:#333;">${ESC(s)}</span>`).join(' ')}</p>`);
    h += `</div>`; return h;
  }
};

/* ================================================================
   2. 清新校园风 — 淡色底，柔和线条，适合应届生
   ================================================================ */
RB.templates['fresh-campus'] = {
  id: 'fresh-campus', name: '清新校园', description: '应届生专用，淡色柔和', icon: '🌱',
  render(d) {
    const p = d.personalInfo || {};
    let h = `<div class="resume-page" style="background:#fafbfc;">`;
    h += `<div style="text-align:center;padding-bottom:14px;border-bottom:2px solid #a8d8ea;">`;
    h += `<h1 style="color:#2c3e50;font-weight:600;">${ESC(p.fullName)||'姓名'}</h1>`;
    if (p.jobTitle) h += `<p style="color:#5dade2;font-size:12pt;margin:4px 0;">${ESC(p.jobTitle)}</p>`;
    const contact = [p.email, p.phone, p.location].filter(Boolean).join(' · ');
    if (contact) h += `<p style="font-size:9pt;color:#999;">${ESC(contact)}</p>`;
    h += `</div>`;
    if (p.summary) h += section(`<div class="resume-section-title" style="color:#5dade2;border-bottom:1px solid #d6eaf8;">关于我</div>`, `<p style="color:#555;">${ESC(p.summary)}</p>`);
    if (d.education?.length) {
      h += section(`<div class="resume-section-title" style="color:#5dade2;border-bottom:1px solid #d6eaf8;">教育背景</div>`,
        d.education.map(e => `<div style="margin-bottom:8px;background:#fff;padding:8px 12px;border-radius:6px;border-left:3px solid #a8d8ea;"><strong>${ESC(e.school)}</strong><br><span style="font-size:10pt;color:#666;">${ESC(e.degree)} · ${ESC(e.major)}</span><span style="float:right;font-size:9pt;color:#aaa;">${ESC(e.startDate)} ~ ${ESC(e.endDate)}</span></div>`).join(''));
    }
    if (d.workExperience?.length) {
      h += section(`<div class="resume-section-title" style="color:#5dade2;border-bottom:1px solid #d6eaf8;">实习/工作经历</div>`,
        d.workExperience.map(w => `<div style="margin-bottom:8px;background:#fff;padding:8px 12px;border-radius:6px;border-left:3px solid #f9e79f;"><strong>${ESC(w.company)}</strong> · ${ESC(w.title)}<span style="float:right;font-size:9pt;color:#aaa;">${ESC(w.startDate)} ~ ${ESC(w.endDate)}</span>${w.description?`<br><span style="font-size:9.5pt;color:#666;">${(w.description).split('\n').filter(l=>l.trim()).map(l=>ESC(l.trim())).join('<br>')}</span>`:''}</div>`).join(''));
    }
    if (d.projects?.length) {
      h += section(`<div class="resume-section-title" style="color:#5dade2;border-bottom:1px solid #d6eaf8;">项目/课程设计</div>`,
        d.projects.map(pj => `<div style="margin-bottom:6px;background:#fff;padding:8px 12px;border-radius:6px;border-left:3px solid #d7bde2;"><strong>${ESC(pj.name)}</strong> ${pj.techStack?`<span style="font-size:9pt;color:#aaa;">(${ESC(pj.techStack)})</span>`:''}<br><span style="font-size:9.5pt;color:#666;">${ESC(pj.description)}</span></div>`).join(''));
    }
    if (d.skills?.length) h += section(`<div class="resume-section-title" style="color:#5dade2;border-bottom:1px solid #d6eaf8;">技能 & 证书</div>`, `<p>${d.skills.filter(Boolean).map(s=>`<span style="display:inline-block;background:#eaf2f8;color:#2c3e50;padding:3px 10px;border-radius:12px;font-size:9pt;margin:2px 4px;">${ESC(s)}</span>`).join('')}</p>`);
    h += `</div>`; return h;
  }
};

/* ================================================================
   3. 互联网技术风 — 模块化布局，技术栈区域突出
   ================================================================ */
RB.templates['tech-dev'] = {
  id: 'tech-dev', name: '互联网技术', description: '程序员/产品岗，模块化', icon: '💻',
  render(d) {
    const p = d.personalInfo || {};
    let h = `<div class="resume-page" style="padding:16mm 16mm;background:#fff;font-family:monospace;">`;
    h += `<div style="border-bottom:3px solid #1a1a2e;padding-bottom:12px;margin-bottom:16px;">`;
    h += `<h1 style="color:#1a1a2e;font-family:sans-serif;font-size:20pt;">${ESC(p.fullName)||'姓名'}</h1>`;
    if (p.jobTitle) h += `<p style="color:#e94560;font-size:11pt;font-family:sans-serif;font-weight:600;">${ESC(p.jobTitle)}</p>`;
    const contact = [p.email, p.phone, p.location, p.website].filter(Boolean);
    if (contact.length) h += `<p style="font-size:8.5pt;color:#666;margin-top:4px;">${contact.map(c=>ESC(c)).join('  |  ')}</p>`;
    h += `</div>`;
    if (p.summary) h += section(`<div class="resume-section-title" style="background:#1a1a2e;color:#fff;padding:2px 10px;display:inline-block;font-size:10pt;letter-spacing:1px;">SUMMARY</div>`, `<p style="color:#444;font-family:sans-serif;">${ESC(p.summary)}</p>`);
    if (d.skills?.length) {
      h += section(`<div class="resume-section-title" style="background:#e94560;color:#fff;padding:2px 10px;display:inline-block;font-size:10pt;letter-spacing:1px;">TECH STACK</div>`,
        `<div style="display:flex;flex-wrap:wrap;gap:6px;">${d.skills.filter(Boolean).map(s=>`<span style="background:#1a1a2e;color:#0f0;padding:3px 8px;font-size:8.5pt;border-radius:3px;">${ESC(s)}</span>`).join('')}</div>`);
    }
    if (d.workExperience?.length) {
      h += section(`<div class="resume-section-title" style="font-family:sans-serif;border-bottom:2px solid #1a1a2e;font-size:11pt;">EXPERIENCE</div>`,
        d.workExperience.map(w => `<div style="margin-bottom:14px;"><div style="display:flex;justify-content:space-between;"><strong style="font-family:sans-serif;font-size:11pt;">${ESC(w.company)}</strong><span style="font-size:8.5pt;color:#999;">${ESC(w.startDate)} — ${ESC(w.endDate)}</span></div><div style="font-size:10pt;color:#e94560;margin:2px 0;font-family:sans-serif;">${ESC(w.title)}</div>${(w.description||'').split('\n').filter(l=>l.trim()).map(l=>`<div style="font-size:9pt;color:#555;padding:1px 0;font-family:sans-serif;">▸ ${ESC(l.trim())}</div>`).join('')}</div>`).join(''));
    }
    if (d.projects?.length) {
      h += section(`<div class="resume-section-title" style="font-family:sans-serif;border-bottom:2px solid #1a1a2e;font-size:11pt;">PROJECTS</div>`,
        d.projects.map(pj => `<div style="margin-bottom:10px;"><strong style="font-family:sans-serif;">${ESC(pj.name)}</strong> ${pj.techStack?`<code style="font-size:8pt;color:#e94560;">${ESC(pj.techStack)}</code>`:''}<br><span style="font-size:9pt;color:#555;font-family:sans-serif;">${ESC(pj.description)}</span></div>`).join(''));
    }
    if (d.education?.length) {
      h += section(`<div class="resume-section-title" style="font-family:sans-serif;border-bottom:2px solid #1a1a2e;font-size:11pt;">EDUCATION</div>`,
        d.education.map(e => `<div style="margin-bottom:4px;font-family:sans-serif;"><strong>${ESC(e.school)}</strong> / ${ESC(e.degree)} ${ESC(e.major)}<span style="float:right;font-size:9pt;color:#999;">${ESC(e.startDate)} ~ ${ESC(e.endDate)}</span></div>`).join(''));
    }
    h += `</div>`; return h;
  }
};

/* ================================================================
   4. 创意设计风 — 轻量留白，简约图形，作品集空间
   ================================================================ */
RB.templates['creative-dsgn'] = {
  id: 'creative-dsgn', name: '创意设计', description: '设计/新媒体岗，留白+图形', icon: '🎨',
  render(d) {
    const p = d.personalInfo || {};
    let h = `<div class="resume-page" style="padding:24mm 20mm;background:#fff;">`;
    h += `<div style="display:flex;align-items:flex-start;gap:20px;margin-bottom:22px;">`;
    h += `<div style="width:50px;height:50px;background:linear-gradient(135deg,#ff6b6b,#feca57);border-radius:6px;"></div>`;
    h += `<div><h1 style="font-weight:700;margin:0;font-size:20pt;">${ESC(p.fullName)||'姓名'}</h1>`;
    if (p.jobTitle) h += `<p style="color:#ff6b6b;font-weight:500;margin:2px 0;">${ESC(p.jobTitle)}</p>`;
    h += `<p style="font-size:9pt;color:#aaa;">${[p.email,p.phone,p.location].filter(Boolean).map(ESC).join(' · ')}</p></div></div>`;
    if (p.summary) h += section(`<div class="resume-section-title" style="font-size:10pt;color:#ff6b6b;">// 简介</div>`, `<p style="font-size:10pt;color:#555;line-height:1.8;">${ESC(p.summary)}</p>`);
    if (d.workExperience?.length) {
      h += section(`<div class="resume-section-title" style="font-size:10pt;color:#ff6b6b;">// 经历</div>`,
        d.workExperience.map(w => `<div style="margin-bottom:14px;padding-left:14px;border-left:2px solid #ff6b6b;"><strong>${ESC(w.company)}</strong> · ${ESC(w.title)}<span style="font-size:8.5pt;color:#ccc;margin-left:8px;">${ESC(w.startDate)}—${ESC(w.endDate)}</span>${w.description?`<br><span style="font-size:9pt;color:#777;">${(w.description).split('\n').filter(l=>l.trim()).map(l=>ESC(l.trim())).join('<br>')}</span>`:''}</div>`).join(''));
    }
    if (d.projects?.length) {
      h += section(`<div class="resume-section-title" style="font-size:10pt;color:#feca57;">// 作品</div>`,
        d.projects.map(pj => `<div style="margin-bottom:10px;"><strong>${ESC(pj.name)}</strong> <span style="font-size:8.5pt;color:#ccc;">${ESC(pj.techStack)}</span><br><span style="font-size:9pt;color:#777;">${ESC(pj.description)}</span>${pj.link?` <a href="${ESC(pj.link)}" target="_blank" style="font-size:8pt;color:#ff6b6b;">链接 →</a>`:''}</div>`).join(''));
    }
    if (d.education?.length) {
      h += section(`<div class="resume-section-title" style="font-size:10pt;color:#ff6b6b;">// 教育</div>`,
        d.education.map(e => `<div style="margin-bottom:4px;"><strong>${ESC(e.school)}</strong> / ${ESC(e.degree)} ${ESC(e.major)}<span style="float:right;font-size:8.5pt;color:#ccc;">${ESC(e.startDate)}~${ESC(e.endDate)}</span></div>`).join(''));
    }
    if (d.skills?.length) h += section(`<div class="resume-section-title" style="font-size:10pt;color:#ff6b6b;">// 技能</div>`, `<p>${d.skills.filter(Boolean).map(s=>`<span style="display:inline-block;border:1px solid #eee;padding:3px 8px;margin:2px 4px;font-size:8.5pt;border-radius:2px;">${ESC(s)}</span>`).join('')}</p>`);
    h += `</div>`; return h;
  }
};

/* ================================================================
   5. 金融咨询风 — 深蓝/深灰主色，强对比，专业稳重
   ================================================================ */
RB.templates['finance'] = {
  id: 'finance', name: '金融咨询', description: '金融/咨询/审计岗，专业稳重', icon: '🏦',
  render(d) {
    const p = d.personalInfo || {};
    let h = `<div class="resume-page" style="padding:18mm 18mm;background:#fff;">`;
    h += `<div style="background:#1b2a4a;color:#fff;padding:16px 20px;margin:-18mm -18mm 18px -18mm;">`;
    h += `<h1 style="color:#fff;margin:0;font-size:18pt;">${ESC(p.fullName)||'姓名'}</h1>`;
    if (p.jobTitle) h += `<p style="color:#c5a572;font-weight:500;margin:4px 0;">${ESC(p.jobTitle)}</p>`;
    h += `<p style="font-size:8.5pt;color:#8899bb;margin-top:8px;">${[p.email,p.phone,p.location].filter(Boolean).map(ESC).join('  |  ')}</p>`;
    h += `</div>`;
    if (p.summary) h += section(`<div class="resume-section-title" style="color:#1b2a4a;border-bottom:2px solid #c5a572;">专业概述</div>`, `<p style="color:#444;font-size:10pt;">${ESC(p.summary)}</p>`);
    if (d.workExperience?.length) {
      h += section(`<div class="resume-section-title" style="color:#1b2a4a;border-bottom:2px solid #c5a572;">工作经历</div>`,
        d.workExperience.map(w => `<div style="margin-bottom:14px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><strong style="color:#1b2a4a;">${ESC(w.company)}</strong><span style="font-size:8.5pt;color:#889;">${ESC(w.startDate)} — ${ESC(w.endDate)}</span></div><div style="color:#c5a572;font-weight:500;font-size:10pt;">${ESC(w.title)}</div>${(w.description||'').split('\n').filter(l=>l.trim()).map(l=>`<div style="font-size:9pt;color:#555;margin:2px 0;">▪ ${ESC(l.trim())}</div>`).join('')}</div>`).join(''));
    }
    if (d.education?.length) {
      h += section(`<div class="resume-section-title" style="color:#1b2a4a;border-bottom:2px solid #c5a572;">教育背景</div>`,
        d.education.map(e => `<div style="margin-bottom:4px;"><strong style="color:#1b2a4a;">${ESC(e.school)}</strong> — ${ESC(e.degree)} ${ESC(e.major)}<span style="float:right;font-size:8.5pt;color:#889;">${ESC(e.startDate)} ~ ${ESC(e.endDate)}</span></div>`).join(''));
    }
    if (d.projects?.length) {
      h += section(`<div class="resume-section-title" style="color:#1b2a4a;border-bottom:2px solid #c5a572;">项目经验</div>`,
        d.projects.map(pj => `<div style="margin-bottom:8px;"><strong style="color:#1b2a4a;">${ESC(pj.name)}</strong><br><span style="font-size:9pt;color:#555;">${ESC(pj.description)}</span></div>`).join(''));
    }
    if (d.skills?.length) h += section(`<div class="resume-section-title" style="color:#1b2a4a;border-bottom:2px solid #c5a572;">专业技能</div>`, `<p>${d.skills.filter(Boolean).map(s=>`<span style="display:inline-block;background:#1b2a4a;color:#c5a572;padding:3px 10px;margin:2px 4px;font-size:8.5pt;border-radius:2px;">${ESC(s)}</span>`).join('')}</p>`);
    h += `</div>`; return h;
  }
};

// Register all
Object.keys(RB.templates).filter(k => RB.templates[k].render).forEach(k => {
  if (['minimal','business','creative'].includes(k)) return; // skip existing
  RB.templates.registry.register(RB.templates[k]);
});
