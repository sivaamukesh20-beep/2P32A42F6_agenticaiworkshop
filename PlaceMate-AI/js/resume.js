/**
 * PlaceMate AI - Day 1: Resume Builder & Simulated ATS Analyzer
 */
(function (global) {
  'use strict';

  const CHECKLIST_ITEMS = [
    { id: 'chk_contact', label: 'Included professional email, phone number, LinkedIn, and GitHub URL.' },
    { id: 'chk_single_col', label: 'Verified single-column ATS-friendly formatting without cluttered graphics.' },
    { id: 'chk_projects', label: 'Added at least 2 projects with tech stack and measurable impact.' },
    { id: 'chk_action_verbs', label: 'Used strong action verbs (Built, Designed, Trained, Optimized, Deployed).' },
    { id: 'chk_keywords', label: 'Matched technical skills with target placement role keywords.' }
  ];

  const DAY1_QUIZ = [
    {
      q: 'What is the ideal length of a resume for a B.Tech fresher applying to campus placements?',
      options: ['1 page (concise & high-impact)', '4–5 pages with every school certificate', 'Half a page without projects', '10 pages like an academic CV'],
      answer: 0
    },
    {
      q: 'Which layout is safest for passing an Applicant Tracking System (ATS)?',
      options: ['Multi-column infographic with skill rating stars', 'Clean single-column layout with standard headings', 'Image-only PNG exported from Photoshop', 'No section headings'],
      answer: 1
    },
    {
      q: 'How does a Resume differ from a CV?',
      options: ['A CV is always 1 page long', 'A Resume is tailored and concise; a CV is a detailed academic record', 'Resumes never include education', 'There is no difference'],
      answer: 1
    },
    {
      q: 'Which bullet point is strongest for a software/ML project?',
      options: [
        'Worked on a chatbot project in college.',
        'Built an NLP customer-support classifier in Python achieving 91% accuracy on 5,000 queries.',
        'I like machine learning and made a website.',
        'Responsible for doing coding tasks.'
      ],
      answer: 1
    },
    {
      q: 'Which of the following is a common resume mistake?',
      options: [
        'Including a clickable GitHub link',
        'Listing skills supported by projects',
        'Using generic buzzwords with typos and no measurable outcomes',
        'Using clear section headings like Education and Projects'
      ],
      answer: 2
    }
  ];

  const ACTION_KEYWORDS = [
    'built', 'developed', 'designed', 'implemented', 'created', 'trained', 'optimized',
    'deployed', 'analyzed', 'automated', 'engineered', 'python', 'java', 'c++', 'sql',
    'machine learning', 'deep learning', 'react', 'node', 'api', 'git', 'docker', 'algorithms'
  ];

  let draftResume = null;

  function esc(v) {
    return global.PlaceMateUI.escapeHtml(v);
  }

  function loadDraft() {
    const state = global.PlaceMateStorage.loadState();
    draftResume = JSON.parse(JSON.stringify(state.resume));
    if (!Array.isArray(draftResume.education) || !draftResume.education.length) {
      draftResume.education = [{ degree: '', institution: '', year: '', cgpa: '' }];
    }
    if (!Array.isArray(draftResume.projects) || !draftResume.projects.length) {
      draftResume.projects = [{ title: '', tech: '', description: '' }];
    }
  }

  function populateForm() {
    document.getElementById('resFullName').value = draftResume.fullName || '';
    document.getElementById('resEmail').value = draftResume.email || '';
    document.getElementById('resPhone').value = draftResume.phone || '';
    document.getElementById('resLinkedin').value = draftResume.linkedin || '';
    document.getElementById('resGithub').value = draftResume.github || '';
    document.getElementById('resObjective').value = draftResume.objective || '';
    document.getElementById('resSkills').value = draftResume.skills || '';
    document.getElementById('resInternships').value = draftResume.internships || '';
    document.getElementById('resCertifications').value = draftResume.certifications || '';
    document.getElementById('resAchievements').value = draftResume.achievements || '';
    renderEducationFields();
    renderProjectFields();
  }

  function renderEducationFields() {
    const container = document.getElementById('educationEntriesContainer');
    container.innerHTML = draftResume.education
      .map(
        (ed, i) => `
      <div class="repeatable-item" data-edu-index="${i}">
        <div class="flex-between mb-2">
          <span class="text-xs font-bold text-muted">Education #${i + 1}</span>
          ${
            draftResume.education.length > 1
              ? `<button type="button" class="btn btn-danger btn-sm remove-edu-btn" data-index="${i}"><i class="fa-solid fa-trash"></i> Remove</button>`
              : ''
          }
        </div>
        <div class="form-grid">
          <div class="form-group">
            <input type="text" class="form-control edu-input" data-field="degree" data-index="${i}" placeholder="Degree (e.g., B.Tech CSE AI & ML)" value="${esc(ed.degree)}">
          </div>
          <div class="form-group">
            <input type="text" class="form-control edu-input" data-field="institution" data-index="${i}" placeholder="Institution / University" value="${esc(ed.institution)}">
          </div>
          <div class="form-group">
            <input type="text" class="form-control edu-input" data-field="year" data-index="${i}" placeholder="Year (e.g., 2022–2026)" value="${esc(ed.year)}">
          </div>
          <div class="form-group">
            <input type="text" class="form-control edu-input" data-field="cgpa" data-index="${i}" placeholder="CGPA / % (e.g., 8.7 CGPA)" value="${esc(ed.cgpa)}">
          </div>
        </div>
      </div>`
      )
      .join('');

    container.querySelectorAll('.edu-input').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const idx = Number(e.target.dataset.index);
        const field = e.target.dataset.field;
        draftResume.education[idx][field] = e.target.value;
        renderLivePreview();
      });
    });

    container.querySelectorAll('.remove-edu-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const idx = Number(e.currentTarget.dataset.index);
        draftResume.education.splice(idx, 1);
        renderEducationFields();
        renderLivePreview();
      });
    });
  }

  function renderProjectFields() {
    const container = document.getElementById('projectEntriesContainer');
    container.innerHTML = draftResume.projects
      .map(
        (proj, i) => `
      <div class="repeatable-item" data-proj-index="${i}">
        <div class="flex-between mb-2">
          <span class="text-xs font-bold text-muted">Project #${i + 1}</span>
          ${
            draftResume.projects.length > 1
              ? `<button type="button" class="btn btn-danger btn-sm remove-proj-btn" data-index="${i}"><i class="fa-solid fa-trash"></i> Remove</button>`
              : ''
          }
        </div>
        <div class="form-grid">
          <div class="form-group">
            <input type="text" class="form-control proj-input" data-field="title" data-index="${i}" placeholder="Project Title" value="${esc(proj.title)}">
          </div>
          <div class="form-group">
            <input type="text" class="form-control proj-input" data-field="tech" data-index="${i}" placeholder="Tech Stack (e.g., Python, FastAPI, Scikit-learn)" value="${esc(proj.tech)}">
          </div>
          <div class="form-group full">
            <textarea class="form-textarea proj-input" style="min-height:68px" data-field="description" data-index="${i}" placeholder="Built X using Y, improving Z by 25%...">${esc(proj.description)}</textarea>
          </div>
        </div>
      </div>`
      )
      .join('');

    container.querySelectorAll('.proj-input').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const idx = Number(e.target.dataset.index);
        const field = e.target.dataset.field;
        draftResume.projects[idx][field] = e.target.value;
        renderLivePreview();
      });
    });

    container.querySelectorAll('.remove-proj-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const idx = Number(e.currentTarget.dataset.index);
        draftResume.projects.splice(idx, 1);
        renderProjectFields();
        renderLivePreview();
      });
    });
  }

  function syncScalarFields() {
    draftResume.fullName = document.getElementById('resFullName').value.trim();
    draftResume.email = document.getElementById('resEmail').value.trim();
    draftResume.phone = document.getElementById('resPhone').value.trim();
    draftResume.linkedin = document.getElementById('resLinkedin').value.trim();
    draftResume.github = document.getElementById('resGithub').value.trim();
    draftResume.objective = document.getElementById('resObjective').value.trim();
    draftResume.skills = document.getElementById('resSkills').value.trim();
    draftResume.internships = document.getElementById('resInternships').value.trim();
    draftResume.certifications = document.getElementById('resCertifications').value.trim();
    draftResume.achievements = document.getElementById('resAchievements').value.trim();
  }

  function renderLivePreview() {
    const sheet = document.getElementById('resumePreviewSheet');
    if (!sheet) return;
    const r = draftResume;
    const contactParts = [r.email, r.phone, r.linkedin, r.github].filter((x) => x && x.trim());
    const validEdu = (r.education || []).filter((e) => e.degree || e.institution);
    const validProj = (r.projects || []).filter((p) => p.title || p.description);

    sheet.innerHTML = `
      <h2>${esc(r.fullName || 'Your Full Name')}</h2>
      <div class="resume-contact-line">
        ${contactParts.length ? contactParts.map((c) => `<span>${esc(c)}</span>`).join('<span>•</span>') : '<span>email@college.edu • +91 98765 43210 • LinkedIn • GitHub</span>'}
      </div>

      ${
        r.objective
          ? `<div class="resume-section-title">Career Objective</div><p>${esc(r.objective)}</p>`
          : `<div class="resume-section-title">Career Objective</div><p style="color:#94a3b8;">Add a concise 2-line career objective highlighting your B.Tech CSE (AI & ML) focus.</p>`
      }

      <div class="resume-section-title">Education</div>
      ${
        validEdu.length
          ? validEdu
              .map(
                (ed) => `
          <div class="resume-entry">
            <div class="flex-between">
              <span class="resume-entry-title">${esc(ed.degree || 'Degree')}</span>
              <span class="resume-entry-sub">${esc(ed.year)}</span>
            </div>
            <div class="flex-between resume-entry-sub">
              <span>${esc(ed.institution)}</span>
              <span>${esc(ed.cgpa)}</span>
            </div>
          </div>`
              )
              .join('')
          : '<p style="color:#94a3b8;">Add your degree, college name, graduation year, and CGPA.</p>'
      }

      <div class="resume-section-title">Technical Skills</div>
      <p>${esc(r.skills || 'Python, C++, Data Structures, Machine Learning, SQL, Git')}</p>

      <div class="resume-section-title">Projects</div>
      ${
        validProj.length
          ? validProj
              .map(
                (p) => `
          <div class="resume-entry">
            <div class="resume-entry-title">${esc(p.title || 'Project Title')} ${
                  p.tech ? `<span class="resume-entry-sub" style="font-weight:500;">| ${esc(p.tech)}</span>` : ''
                }</div>
            <div>${esc(p.description)}</div>
          </div>`
              )
              .join('')
          : '<p style="color:#94a3b8;">Add 2–3 academic or personal projects with tech stack and results.</p>'
      }

      ${
        r.internships
          ? `<div class="resume-section-title">Internships &amp; Experience</div><p style="white-space:pre-line">${esc(r.internships)}</p>`
          : ''
      }
      ${
        r.certifications
          ? `<div class="resume-section-title">Certifications</div><p style="white-space:pre-line">${esc(r.certifications)}</p>`
          : ''
      }
      ${
        r.achievements
          ? `<div class="resume-section-title">Achievements</div><p style="white-space:pre-line">${esc(r.achievements)}</p>`
          : ''
      }
    `;
  }

  function runSimulatedAts(resumeObj) {
    let score = 0;
    const checks = [];
    const missing = [];
    const suggestions = [];

    // 1. Contact Info (20 pts)
    let contactPts = 0;
    if (resumeObj.fullName) contactPts += 5;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resumeObj.email || '')) contactPts += 5;
    if ((resumeObj.phone || '').length >= 7) contactPts += 5;
    if (resumeObj.linkedin || resumeObj.github) contactPts += 5;
    score += contactPts;
    checks.push({ name: 'Contact Information (Name, Email, Phone, Links)', pts: contactPts, max: 20 });
    if (contactPts < 20) {
      missing.push('Complete Contact Links (LinkedIn / GitHub / Valid Email)');
      suggestions.push('Include valid email, phone, and clickable LinkedIn + GitHub URLs.');
    }

    // 2. Career Objective (10 pts)
    const objWords = (resumeObj.objective || '').split(/\s+/).filter(Boolean).length;
    const objPts = objWords >= 12 ? 10 : objWords > 0 ? 5 : 0;
    score += objPts;
    checks.push({ name: 'Career Objective Summary', pts: objPts, max: 10 });
    if (objPts < 10) {
      if (objPts === 0) missing.push('Career Objective');
      suggestions.push('Write a concise 15–30 word career objective tailored to your target role.');
    }

    // 3. Education (15 pts)
    const validEdu = (resumeObj.education || []).filter((e) => e.degree && e.institution);
    const eduPts = validEdu.length >= 1 ? (validEdu[0].cgpa ? 15 : 10) : 0;
    score += eduPts;
    checks.push({ name: 'Education Section & CGPA', pts: eduPts, max: 15 });
    if (eduPts < 15) {
      if (eduPts === 0) missing.push('Education Details');
      suggestions.push('Ensure degree, institution, year, and CGPA/percentage are filled in.');
    }

    // 4. Skills (15 pts)
    const skillList = (resumeObj.skills || '').split(',').map((s) => s.trim()).filter(Boolean);
    const skillPts = skillList.length >= 6 ? 15 : skillList.length >= 3 ? 9 : skillList.length > 0 ? 5 : 0;
    score += skillPts;
    checks.push({ name: 'Technical Skills Density (6+ skills)', pts: skillPts, max: 15 });
    if (skillPts < 15) {
      if (skillPts === 0) missing.push('Technical Skills');
      suggestions.push('List at least 6 relevant technical skills separated by commas.');
    }

    // 5. Projects (20 pts)
    const validProj = (resumeObj.projects || []).filter((p) => p.title && p.description);
    const projPts = validProj.length >= 2 ? 20 : validProj.length === 1 ? 12 : 0;
    score += projPts;
    checks.push({ name: 'Projects with Descriptions (2+ projects)', pts: projPts, max: 20 });
    if (projPts < 20) {
      if (projPts === 0) missing.push('Projects Section');
      suggestions.push('Add at least 2 detailed projects showing tech stack and outcomes.');
    }

    // 6. Keywords & Impact Verbs (10 pts)
    const fullText = [
      resumeObj.objective,
      resumeObj.skills,
      resumeObj.internships,
      ...(resumeObj.projects || []).map((p) => `${p.title} ${p.tech} ${p.description}`)
    ]
      .join(' ')
      .toLowerCase();
    const matchedKeywords = ACTION_KEYWORDS.filter((kw) => fullText.includes(kw));
    const kwPts = matchedKeywords.length >= 5 ? 10 : Math.min(10, matchedKeywords.length * 2);
    score += kwPts;
    checks.push({ name: 'Action Verbs & Role Keywords', pts: kwPts, max: 10 });
    if (kwPts < 10) {
      suggestions.push('Incorporate strong action verbs (Built, Trained, Optimized, Deployed) and core technical keywords.');
    }

    // 7. Extras & Completeness (10 pts)
    let extraPts = 0;
    if ((resumeObj.internships || '').trim()) extraPts += 4;
    if ((resumeObj.certifications || '').trim()) extraPts += 3;
    if ((resumeObj.achievements || '').trim()) extraPts += 3;
    score += extraPts;
    checks.push({ name: 'Internships, Certifications & Achievements', pts: extraPts, max: 10 });
    if (extraPts < 6) {
      suggestions.push('Add internships, verified certifications, or hackathon/coding achievements to stand out.');
    }

    return {
      score: Math.min(100, score),
      checks,
      missing,
      suggestions,
      matchedKeywords
    };
  }

  function renderAtsReport(report) {
    const container = document.getElementById('atsReportContainer');
    const ring = document.getElementById('atsScoreRing');
    const numEl = document.getElementById('atsScoreNumber');
    const verdictEl = document.getElementById('atsScoreVerdict');
    const summaryEl = document.getElementById('atsScoreSummary');

    if (!report) {
      container.innerHTML = `<p class="text-sm text-muted">Click <strong>Run ATS Check</strong> to evaluate your current resume.</p>`;
      return;
    }

    ring.style.setProperty('--score', report.score);
    numEl.textContent = report.score;

    if (report.score >= 80) {
      verdictEl.className = 'badge badge-success mb-2';
      verdictEl.textContent = 'Strong ATS Match';
    } else if (report.score >= 55) {
      verdictEl.className = 'badge badge-warning mb-2';
      verdictEl.textContent = 'Needs Improvement';
    } else {
      verdictEl.className = 'badge badge-danger mb-2';
      verdictEl.textContent = 'Incomplete Resume';
    }
    summaryEl.textContent = `Detected ${report.matchedKeywords.length} key technical/action terms.`;

    container.innerHTML = `
      <div style="display:grid;gap:10px;margin-bottom:16px;">
        ${report.checks
          .map((c) => {
            const pct = Math.round((c.pts / c.max) * 100);
            return `
            <div>
              <div class="flex-between text-xs font-semibold mb-1">
                <span>${esc(c.name)}</span>
                <span>${c.pts} / ${c.max}</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill ${pct >= 80 ? 'success' : pct >= 50 ? 'warning' : 'danger'}" style="width:${pct}%"></div>
              </div>
            </div>`;
          })
          .join('')}
      </div>

      ${
        report.missing.length
          ? `<div class="mb-3"><div class="font-bold text-sm mb-1" style="color:var(--danger)">Missing / Weak Sections</div>
             <div class="flex flex-wrap gap-1">${report.missing.map((m) => `<span class="badge badge-danger">${esc(m)}</span>`).join('')}</div></div>`
          : ''
      }

      <div>
        <div class="font-bold text-sm mb-1">Improvement Suggestions</div>
        ${
          report.suggestions.length
            ? `<ul class="text-sm text-secondary" style="padding-left:18px;display:grid;gap:5px;">
                ${report.suggestions.map((s) => `<li>${esc(s)}</li>`).join('')}
               </ul>`
            : '<p class="text-sm" style="color:var(--success)"><i class="fa-solid fa-check"></i> Great job! All core ATS rules satisfied.</p>'
        }
      </div>
    `;
  }

  function renderChecklist() {
    const state = global.PlaceMateStorage.loadState();
    const checked = new Set(state.resume.checklist || []);
    const container = document.getElementById('resumeChecklistContainer');
    const countBadge = document.getElementById('checklistCountBadge');
    countBadge.textContent = `${checked.size} / ${CHECKLIST_ITEMS.length}`;

    container.innerHTML = CHECKLIST_ITEMS.map(
      (item) => `
      <label class="quiz-option" style="cursor:pointer">
        <input type="checkbox" class="resume-chk-box" value="${item.id}" ${checked.has(item.id) ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--primary)">
        <span class="text-sm">${esc(item.label)}</span>
      </label>`
    ).join('');

    container.querySelectorAll('.resume-chk-box').forEach((box) => {
      box.addEventListener('change', () => {
        const selected = Array.from(container.querySelectorAll('.resume-chk-box:checked')).map((el) => el.value);
        global.PlaceMateStorage.updateSection('resume', (prev) => ({ ...prev, checklist: selected }));
        countBadge.textContent = `${selected.length} / ${CHECKLIST_ITEMS.length}`;
        updateDay1HeaderProgress();
      });
    });
  }

  function renderDay1Quiz() {
    const state = global.PlaceMateStorage.loadState();
    const container = document.getElementById('day1QuizContainer');
    const scoreBadge = document.getElementById('day1QuizScoreBadge');
    const savedAnswers = state.resume.quizAnswers || {};
    const submitted = Boolean(state.resume.quizSubmitted);

    if (submitted) {
      scoreBadge.className = 'badge badge-success';
      scoreBadge.textContent = `Score: ${state.resume.quizScore} / ${DAY1_QUIZ.length}`;
    }

    container.innerHTML = DAY1_QUIZ.map(
      (item, qIdx) => `
      <div class="quiz-question-card" data-q="${qIdx}">
        <div class="font-semibold text-sm">${qIdx + 1}. ${esc(item.q)}</div>
        <div class="quiz-options">
          ${item.options
            .map((opt, oIdx) => {
              const isPicked = Number(savedAnswers[qIdx]) === oIdx && savedAnswers[qIdx] !== undefined;
              let cls = '';
              if (submitted) {
                if (oIdx === item.answer) cls = 'correct';
                else if (isPicked) cls = 'incorrect';
              }
              return `
            <label class="quiz-option ${cls}">
              <input type="radio" name="d1q_${qIdx}" value="${oIdx}" ${isPicked ? 'checked' : ''} style="accent-color:var(--primary)">
              <span class="text-sm">${esc(opt)}</span>
            </label>`;
            })
            .join('')}
        </div>
      </div>`
    ).join('');
  }

  function submitDay1Quiz() {
    let score = 0;
    let answered = 0;
    const pickedAnswers = {};
    DAY1_QUIZ.forEach((item, qIdx) => {
      const sel = document.querySelector(`input[name="d1q_${qIdx}"]:checked`);
      const card = document.querySelector(`.quiz-question-card[data-q="${qIdx}"]`);
      if (sel) {
        answered++;
        const val = Number(sel.value);
        pickedAnswers[qIdx] = val;
        const labels = card.querySelectorAll('.quiz-option');
        labels.forEach((lbl, idx) => {
          lbl.classList.remove('correct', 'incorrect');
          if (idx === item.answer) lbl.classList.add('correct');
          else if (idx === val && val !== item.answer) lbl.classList.add('incorrect');
        });
        if (val === item.answer) score++;
      }
    });

    if (answered < DAY1_QUIZ.length) {
      global.showToast('Please answer all 5 quiz questions before submitting.', 'warning');
      return;
    }

    global.PlaceMateStorage.updateSection('resume', (prev) => ({
      ...prev,
      quizScore: score,
      quizSubmitted: true,
      quizAnswers: pickedAnswers
    }));
    global.PlaceMateStorage.addActivity('Day 1 – Resume Quiz', `Scored ${score}/${DAY1_QUIZ.length} on Resume Essentials quiz`);

    const scoreBadge = document.getElementById('day1QuizScoreBadge');
    scoreBadge.className = 'badge badge-success';
    scoreBadge.textContent = `Score: ${score} / ${DAY1_QUIZ.length}`;
    updateDay1HeaderProgress();
    global.showToast(`Day 1 Quiz submitted! You scored ${score}/${DAY1_QUIZ.length}.`, 'success');
  }

  function persistResumeFormFields(report) {
    global.PlaceMateStorage.updateSection('resume', (prev) => ({
      ...prev,
      fullName: draftResume.fullName,
      email: draftResume.email,
      phone: draftResume.phone,
      linkedin: draftResume.linkedin,
      github: draftResume.github,
      objective: draftResume.objective,
      education: draftResume.education,
      skills: draftResume.skills,
      projects: draftResume.projects,
      internships: draftResume.internships,
      certifications: draftResume.certifications,
      achievements: draftResume.achievements,
      atsScore: report.score,
      atsReport: report
    }));
  }

  function saveResumeAndAnalyze(showSwitchToAts = false) {
    syncScalarFields();

    const errName = document.getElementById('errResFullName');
    const errEmail = document.getElementById('errResEmail');
    const errPhone = document.getElementById('errResPhone');
    let valid = true;

    if (!draftResume.fullName) {
      errName.classList.add('show');
      valid = false;
    } else {
      errName.classList.remove('show');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draftResume.email)) {
      errEmail.classList.add('show');
      valid = false;
    } else {
      errEmail.classList.remove('show');
    }

    const phoneDigits = (draftResume.phone || '').replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      errPhone.classList.add('show');
      valid = false;
    } else {
      errPhone.classList.remove('show');
    }

    if (!valid) {
      global.showToast('Please fix the highlighted required fields (Name, Email, Phone).', 'error');
      return false;
    }

    const report = runSimulatedAts(draftResume);
    draftResume.atsScore = report.score;
    draftResume.atsReport = report;

    persistResumeFormFields(report);
    global.PlaceMateStorage.addActivity('Day 1 – Resume Builder', `Saved resume & simulated ATS score: ${report.score}/100`);

    renderAtsReport(report);
    updateDay1HeaderProgress();
    global.showToast(`Resume saved! Simulated ATS Score: ${report.score}/100`, 'success');

    if (showSwitchToAts) {
      document.getElementById('atsTabBtn').click();
    }
    return true;
  }

  function updateDay1HeaderProgress() {
    const pcts = global.PlaceMateProgress.computeModulePercentages();
    const pct = pcts.day1;
    const status = global.PlaceMateProgress.getStatusLabel(pct);
    document.getElementById('day1PctText').textContent = `${pct}%`;
    document.getElementById('day1ProgressBar').style.width = `${pct}%`;
    const badge = document.getElementById('day1StatusBadge');
    badge.className = `badge ${status.badgeClass}`;
    badge.textContent = status.text;
    global.PlaceMateUI.refreshSidebarProgress();
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('resumeBuilderForm')) return;
    loadDraft();
    populateForm();
    renderLivePreview();
    renderAtsReport(draftResume.atsReport);
    renderChecklist();
    renderDay1Quiz();
    updateDay1HeaderProgress();

    // Live binding for scalar fields
    ['resFullName', 'resEmail', 'resPhone', 'resLinkedin', 'resGithub', 'resObjective', 'resSkills', 'resInternships', 'resCertifications', 'resAchievements'].forEach(
      (id) => {
        document.getElementById(id).addEventListener('input', () => {
          syncScalarFields();
          renderLivePreview();
        });
      }
    );

    document.getElementById('addEducationBtn').addEventListener('click', () => {
      draftResume.education.push({ degree: '', institution: '', year: '', cgpa: '' });
      renderEducationFields();
    });

    document.getElementById('addProjectBtn').addEventListener('click', () => {
      draftResume.projects.push({ title: '', tech: '', description: '' });
      renderProjectFields();
    });

    document.getElementById('resumeBuilderForm').addEventListener('submit', (e) => {
      e.preventDefault();
      saveResumeAndAnalyze(false);
    });

    document.getElementById('runAtsCheckBtn').addEventListener('click', () => {
      syncScalarFields();
      const report = runSimulatedAts(draftResume);
      draftResume.atsScore = report.score;
      draftResume.atsReport = report;
      if (draftResume.fullName) {
        persistResumeFormFields(report);
      }
      renderAtsReport(report);
      updateDay1HeaderProgress();
      global.showToast(`Simulated ATS Score calculated: ${report.score}/100`, 'info');
    });

    document.getElementById('loadSampleResumeBtn').addEventListener('click', () => {
      draftResume = {
        ...draftResume,
        fullName: 'Ananya Sharma',
        email: 'ananya.sharma@cse.edu',
        phone: '+91 98765 43210',
        linkedin: 'https://linkedin.com/in/ananyasharma',
        github: 'https://github.com/ananya-ml',
        objective:
          'B.Tech CSE (AI & ML) undergraduate with strong foundations in Python, Data Structures, and Machine Learning seeking an entry-level Software / AI Engineer role.',
        education: [
          { degree: 'B.Tech in Computer Science (AI & ML)', institution: 'Institute of Engineering & Technology', year: '2022–2026', cgpa: '8.9 CGPA' }
        ],
        skills: 'Python, C++, Java, SQL, Scikit-learn, TensorFlow, Data Structures, Algorithms, HTML, CSS, JavaScript, Git',
        projects: [
          {
            title: 'Smart Resume Screener NLP Pipeline',
            tech: 'Python, Scikit-learn, TF-IDF, FastAPI',
            description: 'Built and deployed a keyword & cosine-similarity resume matcher achieving 89% ranking alignment across 400 sample resumes.'
          },
          {
            title: 'Campus Placement Prep Tracker',
            tech: 'HTML5, CSS3, JavaScript, Chart.js',
            description: 'Designed an interactive student productivity dashboard with LocalStorage persistence and timed mock tests.'
          }
        ],
        internships: 'Machine Learning Intern at TechNova Solutions (Summer 2025): Optimized data preprocessing scripts, cutting pipeline runtime by 30%.',
        certifications: 'Deep Learning Specialization (Coursera), AWS Certified Cloud Practitioner',
        achievements: 'Top 5 Finalist at Smart India Hackathon 2025; Solved 250+ DSA problems on LeetCode'
      };
      populateForm();
      renderLivePreview();
      global.showToast('Sample CSE AI/ML resume loaded. Click "Save & Analyze ATS" to persist.', 'info');
    });

    const handlePrint = () => {
      syncScalarFields();
      renderLivePreview();
      global.print();
    };
    document.getElementById('printResumeBtn').addEventListener('click', handlePrint);
    document.getElementById('downloadPdfBtn').addEventListener('click', handlePrint);
    document.getElementById('editFocusBtn').addEventListener('click', () => {
      document.getElementById('resFullName').focus();
      document.getElementById('resFullName').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    document.getElementById('submitDay1QuizBtn').addEventListener('click', submitDay1Quiz);
  });
})(window);
