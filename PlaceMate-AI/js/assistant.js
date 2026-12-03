/**
 * PlaceMate AI - Day 7: Smart Placement Assistant Capstone, Checkpoints, HITL & Certificate
 */
(function (global) {
  'use strict';

  const DAY7_QUIZ = [
    { q: 'Why do we use a Python virtual environment (.venv)?', opts: ['To isolate project dependencies and avoid version conflicts', 'To speed up Wi-Fi', 'To replace HTML files', 'To automatically publish API keys'], ans: 0 },
    { q: 'Where should secret API keys be stored and how should they be protected from Git commits?', opts: ['Hardcoded in index.html', 'Stored in .env and listed inside .gitignore', 'Posted in README.md', 'Saved in CSS comments'], ans: 1 },
    { q: 'What is Pydantic primarily used for in Python AI workflows?', opts: ['CSS animations', 'Structured data validation and typed state schemas', 'Drawing charts', 'Sending SMS'], ans: 1 },
    { q: 'What is a workflow Checkpoint?', opts: ['A saved snapshot of shared state allowing pause and resume', 'A type of HTML button', 'An antivirus alert', 'A deleted variable'], ans: 0 },
    { q: 'Why is a Thread ID used alongside checkpoints?', opts: ['To uniquely identify a specific student/session conversation state', 'To change font sizes', 'To compile C files', 'To calculate clock angles'], ans: 0 },
    { q: 'What does Human-in-the-Loop (HITL) mean?', opts: ['Removing humans completely', 'Pausing before critical actions so a human can review, approve, or reject', 'Running infinite loops', 'Bypassing validation'], ans: 1 },
    { q: 'In our multi-agent architecture, which agent combines outputs into the final 7-day plan?', opts: ['Planner Agent', 'CSS Agent', 'Browser Agent', 'File Delete Agent'], ans: 0 },
    { q: 'What happens when a user clicks "Reject" on an email draft during an HITL review?', opts: ['The email is silently sent anyway', 'The workflow halts sending and flags that revision is required', 'LocalStorage is wiped', 'The browser closes'], ans: 1 },
    { q: 'How does the frontend Day 7 simulator implement checkpoints without a Python backend?', opts: ['Using JavaScript and browser LocalStorage persistence', 'Running a hidden C++ compiler', 'Sending requests to an external server', 'Using SQL Server'], ans: 0 },
    { q: 'When should a completion certificate be unlocked in PlaceMate AI?', opts: ['Immediately on first page load', 'Only after all 7 modules are genuinely 100% completed', 'Whenever a user clicks print', 'Randomly'], ans: 1 }
  ];

  function esc(v) {
    return global.PlaceMateUI.escapeHtml(v);
  }

  function updateDay7Header() {
    const state = global.PlaceMateStorage.loadState();
    const pct = global.PlaceMateProgress.computeModulePercentages(state).day7;
    const status = global.PlaceMateProgress.getStatusLabel(pct);
    document.getElementById('day7PctText').textContent = `${pct}%`;
    document.getElementById('day7ProgressBar').style.width = `${pct}%`;
    const badge = document.getElementById('day7StatusBadge');
    badge.className = `badge ${status.badgeClass}`;
    badge.textContent = status.text;
    global.PlaceMateUI.refreshSidebarProgress();
  }

  function buildSimulationResult(inputs) {
    const strengths = [];
    const weaknesses = [];

    if (inputs.resumeScore >= 75) strengths.push(`Strong Resume Foundation (${inputs.resumeScore}/100)`);
    else weaknesses.push(`Resume ATS needs refinement (${inputs.resumeScore}/100)`);

    if (inputs.aptLevel === 'Advanced') strengths.push('Strong Aptitude & Analytical Speed');
    else if (inputs.aptLevel === 'Beginner') weaknesses.push('Aptitude Basics (Quantitative & Logical Drills)');

    if (inputs.codeLevel === 'Advanced') strengths.push('Solid Coding & DSA Readiness');
    else if (inputs.codeLevel === 'Beginner') weaknesses.push('Core Programming & Arrays/Strings Practice');

    if (inputs.ivConf === 'High') strengths.push('Confident Interview Communication');
    else if (inputs.ivConf === 'Low') weaknesses.push('Mock Interview Practice & STAR Storytelling');

    if (!strengths.length) strengths.push('Motivated to follow structured 7-day placement roadmap');
    if (!weaknesses.length) weaknesses.push('Focus on advanced timed mocks & company-specific prep');

    const agentSteps = [
      { agent: 'Resume Agent', output: `Evaluated resume score (${inputs.resumeScore}/100). ${inputs.resumeScore >= 75 ? 'Ready for shortlisting.' : 'Recommended adding project metrics & keywords.'}` },
      { agent: 'Aptitude Agent', output: `Assessed level: ${inputs.aptLevel}. ${inputs.aptLevel === 'Beginner' ? 'Assigned 20 daily quantitative drills.' : 'Assigned 15-minute mixed timed sets.'}` },
      { agent: 'Coding Agent', output: `Assessed level: ${inputs.codeLevel}. Focus on Arrays, Strings, Binary Search, Two Sum, and Recursion.` },
      { agent: 'Interview Agent', output: `Confidence: ${inputs.ivConf}. Recommended 2 HR STAR sessions + 2 Technical Core CS rounds.` },
      { agent: 'Planner Agent', output: `Synthesized 7-day roadmap aligned to career goal: "${inputs.goal}".` }
    ];

    const roadmap = [
      'Day 1: Polish Resume & verify ATS score ≥ 80.',
      `Day 2: Aptitude focus (${inputs.aptLevel} track) + 15-min timed quiz.`,
      `Day 3: Mock Interviews (${inputs.ivConf} confidence boost) with STAR answers.`,
      `Day 4: Coding challenges (${inputs.codeLevel} track) in preferred language.`,
      'Day 5: Review Analytics charts and track daily tasks.',
      'Day 6: Analyze skill routing & weak-area remediation.',
      'Day 7: Final Coordinator review & complete readiness check.'
    ];

    const emailDraft =
      `Subject: Placement Readiness Update – ${inputs.name}\n\n` +
      `Dear Placement Coordinator,\n` +
      `I am preparing for ${inputs.goal} roles. My current Resume ATS score is ${inputs.resumeScore}/100, ` +
      `Aptitude is ${inputs.aptLevel}, and Coding is ${inputs.codeLevel}. I have generated a 7-day preparation plan ` +
      `via PlaceMate AI and am ready for upcoming campus drive mock evaluations.\n\nRegards,\n${inputs.name}`;

    return {
      inputs,
      strengths,
      weaknesses,
      agentSteps,
      roadmap,
      emailDraft,
      generatedAt: new Date().toISOString()
    };
  }

  function renderCapstoneOutput(report, pausedState = null) {
    const area = document.getElementById('capstoneReportArea');
    const draftBox = document.getElementById('hitlEmailDraftBox');

    if (pausedState) {
      draftBox.textContent = pausedState.report.emailDraft;
      area.innerHTML = `
        <div class="callout callout-warning mb-3">
          <i class="fa-solid fa-pause-circle"></i>
          <div>
            <strong>Workflow Paused at Checkpoint</strong><br>
            <span class="text-xs">Thread ID: <code>${esc(pausedState.threadId)}</code> • Saved at ${esc(new Date(pausedState.savedAt).toLocaleString())}.<br>
            Paused right before the Human-in-the-Loop approval gate. Click <strong>Resume Checkpoint</strong> or Approve/Reject below.</span>
          </div>
        </div>
        ${renderAgentStepsHtml(pausedState.report)}
      `;
      return;
    }

    if (!report) {
      area.innerHTML = `<p class="text-sm text-muted">Click <strong>Run Placement Workflow</strong> or <strong>Pause &amp; Save Checkpoint</strong> to inspect the agent pipeline and final report.</p>`;
      return;
    }

    draftBox.textContent = report.emailDraft;
    area.innerHTML = `
      <div class="callout callout-success mb-3">
        <i class="fa-solid fa-check-circle"></i>
        <div>
          <strong>Simulated Workflow Report Generated</strong><br>
          <span class="text-xs">Student: ${esc(report.inputs.name)} • Goal: ${esc(report.inputs.goal)}</span>
        </div>
      </div>
      ${renderAgentStepsHtml(report)}
      <div class="info-grid-2 mt-3">
        <div class="quiz-question-card" style="margin:0">
          <div class="font-bold text-sm mb-1" style="color:var(--success)">Strengths</div>
          <ul class="text-xs" style="padding-left:16px;">${report.strengths.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        </div>
        <div class="quiz-question-card" style="margin:0">
          <div class="font-bold text-sm mb-1" style="color:var(--warning)">Focus Areas</div>
          <ul class="text-xs" style="padding-left:16px;">${report.weaknesses.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="quiz-question-card mt-3" style="margin-bottom:0">
        <div class="font-bold text-sm mb-2">Personalized Sample Study Roadmap</div>
        <ul class="text-xs" style="padding-left:16px;display:grid;gap:4px;">
          ${report.roadmap.map((r) => `<li>${esc(r)}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  function renderAgentStepsHtml(report) {
    return `
      <div style="display:grid;gap:8px;">
        ${report.agentSteps
          .map(
            (s) => `
          <div class="activity-item">
            <span class="badge badge-primary">${esc(s.agent)}</span>
            <span class="text-xs">${esc(s.output)}</span>
          </div>`
          )
          .join('')}
      </div>`;
  }

  function updateHitlUI(status) {
    const badge = document.getElementById('hitlStatusBadge');
    const msg = document.getElementById('hitlOutcomeMsg');
    if (status === 'approved') {
      badge.className = 'badge badge-success';
      badge.textContent = 'Approved';
      msg.style.color = 'var(--success)';
      msg.textContent = 'Simulated Success: Coordinator draft approved and workflow finalized (no real email sent).';
    } else if (status === 'rejected') {
      badge.className = 'badge badge-danger';
      badge.textContent = 'Revision Required';
      msg.style.color = 'var(--danger)';
      msg.textContent = 'Revision Required: Draft rejected by student. Update profile/resume inputs and re-run workflow.';
    } else {
      badge.className = 'badge badge-warning';
      badge.textContent = 'Pending Review';
      msg.textContent = '';
    }
  }

  function getCapstoneInputs() {
    const name = document.getElementById('capName').value.trim();
    const goal = document.getElementById('capGoal').value.trim();
    const resumeScore = Number(document.getElementById('capResumeScore').value);
    if (!name || !goal || Number.isNaN(resumeScore) || resumeScore < 0 || resumeScore > 100) {
      global.showToast('Enter a valid student name, career goal, and Resume Score (0–100).', 'error');
      return null;
    }
    return {
      name,
      goal,
      aptLevel: document.getElementById('capAptLevel').value,
      codeLevel: document.getElementById('capCodeLevel').value,
      ivConf: document.getElementById('capIvConf').value,
      resumeScore
    };
  }

  function renderDay7Quiz() {
    const state = global.PlaceMateStorage.loadState();
    const container = document.getElementById('day7QuizContainer');
    const badge = document.getElementById('day7QuizBadge');
    const savedAnswers = state.assistantDay7.quizAnswers || {};
    const submitted = Boolean(state.assistantDay7.quizSubmitted);

    if (submitted) {
      badge.className = 'badge badge-success';
      badge.textContent = `Score: ${state.assistantDay7.quizScore} / ${DAY7_QUIZ.length}`;
    }

    container.innerHTML = DAY7_QUIZ.map(
      (item, idx) => `
      <div class="quiz-question-card" data-d7q="${idx}">
        <div class="font-semibold text-sm">${idx + 1}. ${esc(item.q)}</div>
        <div class="quiz-options">
          ${item.opts
            .map((o, oIdx) => {
              const isPicked = Number(savedAnswers[idx]) === oIdx && savedAnswers[idx] !== undefined;
              let cls = '';
              if (submitted) {
                if (oIdx === item.ans) cls = 'correct';
                else if (isPicked) cls = 'incorrect';
              }
              return `
            <label class="quiz-option ${cls}">
              <input type="radio" name="d7q_${idx}" value="${oIdx}" ${isPicked ? 'checked' : ''} style="accent-color:var(--primary)">
              <span class="text-sm">${esc(o)}</span>
            </label>`;
            })
            .join('')}
        </div>
      </div>`
    ).join('');
  }

  function renderCertificateSection() {
    const state = global.PlaceMateStorage.loadState();
    const metrics = global.PlaceMateProgress.getDashboardMetrics(state);
    const pcts = metrics.modulePercentages;
    const container = document.getElementById('certificateSectionContent');

    if (!metrics.allSevenCompleted) {
      container.innerHTML = `
        <div class="card">
          <div class="callout callout-warning mb-3">
            <i class="fa-solid fa-lock"></i>
            <div>
              <strong>Certificate Locked (${metrics.completedModules} / 7 Modules Completed)</strong><br>
              <span class="text-xs">You must reach 100% in every module (Day 1 through Day 7) to unlock your PlaceMate AI Completion Certificate.</span>
            </div>
          </div>
          <h2 class="card-title mb-3">Module Completion Checklist</h2>
          <div style="display:grid;gap:10px;">
            ${global.PlaceMateProgress.MODULES_META.map((m) => {
              const p = pcts[m.key];
              return `
                <div class="quiz-question-card flex-between flex-wrap gap-2" style="margin:0;padding:12px 14px;">
                  <div>
                    <span class="font-bold text-sm">Day ${m.day}: ${esc(m.title)}</span>
                    <div class="text-xs text-muted">${p}% completed</div>
                  </div>
                  <div class="flex align-center gap-2">
                    <span class="badge ${p >= 100 ? 'badge-success' : 'badge-warning'}">${p >= 100 ? 'Completed' : 'Incomplete'}</span>
                    <a href="${m.href}" class="btn btn-secondary btn-sm">Open Day ${m.day}</a>
                  </div>
                </div>`;
            }).join('')}
          </div>
        </div>
      `;
      return;
    }

    const studentName = state.profile.name || 'CSE AI/ML Student';
    const today = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    container.innerHTML = `
      <div class="callout callout-success mb-3 no-print">
        <i class="fa-solid fa-trophy"></i>
        <div><strong>Congratulations!</strong> You have completed all 7 PlaceMate AI modules!</div>
      </div>
      <div class="flex-between mb-3 no-print">
        <h2 class="card-title">Your Official PlaceMate AI Completion Certificate</h2>
        <button type="button" class="btn btn-primary" id="printCertificateBtn">
          <i class="fa-solid fa-print"></i> Print Certificate
        </button>
      </div>
      <div class="certificate-sheet print-only-target">
        <div class="flex-center mb-2">
          <img src="assets/icons/logo.svg" alt="PlaceMate AI" style="width:52px;height:52px;">
        </div>
        <div style="text-transform:uppercase;letter-spacing:0.14em;font-size:0.78rem;font-weight:700;color:#4f46e5;">
          PlaceMate AI – Smart Placement Preparation Platform
        </div>
        <h2 style="font-size:2rem;font-weight:800;margin-top:8px;">Certificate of Completion</h2>
        <p style="color:#475569;margin-top:10px;">This is to certify that</p>
        <div class="certificate-name">${esc(studentName)}</div>
        <p style="color:#334155;max-width:600px;margin:10px auto 20px;">
          has successfully completed all seven interactive placement preparation modules—covering Resume &amp; ATS Optimization,
          Aptitude &amp; Reasoning, Mock Interviews, Coding Practice, Placement Analytics, Smart AI Workflows, and the Placement Assistant Capstone.
        </p>
        <div style="display:flex;justify-content:space-around;margin-top:28px;padding-top:16px;border-top:1px solid #cbd5e1;font-size:0.85rem;color:#475569;">
          <div><strong>Date of Completion</strong><br>${esc(today)}</div>
          <div><strong>Specialization</strong><br>${esc(state.profile.branch || 'B.Tech CSE (AI & ML)')}</div>
        </div>
      </div>
    `;

    document.getElementById('printCertificateBtn').addEventListener('click', () => global.print());
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('capstoneForm')) return;

    const state = global.PlaceMateStorage.loadState();
    document.getElementById('capName').value = state.profile.name || '';
    document.getElementById('capGoal').value = state.profile.targetRole || 'Software & AI/ML Engineer';
    if (state.resume && state.resume.atsScore !== null) {
      document.getElementById('capResumeScore').value = state.resume.atsScore;
    }

    if (state.assistantDay7.checkpoint) {
      document.getElementById('capCheckpointBadge').className = 'badge badge-warning';
      document.getElementById('capCheckpointBadge').textContent = 'Paused Checkpoint';
      renderCapstoneOutput(null, state.assistantDay7.checkpoint);
    } else if (state.assistantDay7.finalReport) {
      document.getElementById('capCheckpointBadge').className = 'badge badge-success';
      document.getElementById('capCheckpointBadge').textContent = 'Completed';
      renderCapstoneOutput(state.assistantDay7.finalReport, null);
    }

    updateHitlUI(state.assistantDay7.approvalStatus);
    renderDay7Quiz();
    renderCertificateSection();
    updateDay7Header();

    document.getElementById('capSampleProfileBtn').addEventListener('click', () => {
      const s = global.PlaceMateStorage.loadState();
      document.getElementById('capName').value =
        s.profile.name && s.profile.name !== 'CSE AI/ML Student' ? s.profile.name : 'Ananya Sharma';
      document.getElementById('capGoal').value = s.profile.targetRole || 'Machine Learning & Software Engineer';
      document.getElementById('capAptLevel').value = 'Intermediate';
      document.getElementById('capCodeLevel').value = 'Intermediate';
      document.getElementById('capIvConf').value = 'Medium';
      document.getElementById('capResumeScore').value = s.resume && s.resume.atsScore !== null ? s.resume.atsScore : 78;
      global.showToast('Sample student profile populated!', 'info');
    });

    document.getElementById('capstoneForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = getCapstoneInputs();
      if (!inputs) return;
      const report = buildSimulationResult(inputs);
      global.PlaceMateStorage.updateSection('assistantDay7', (prev) => ({
        ...prev,
        finalReport: report,
        checkpoint: null,
        approvalStatus: 'pending'
      }));
      global.PlaceMateStorage.addActivity('Day 7 – Capstone', `Ran Smart Placement Assistant workflow for ${inputs.name}`);
      document.getElementById('capCheckpointBadge').className = 'badge badge-success';
      document.getElementById('capCheckpointBadge').textContent = 'Executed';
      updateHitlUI('pending');
      renderCapstoneOutput(report, null);
      updateDay7Header();
      renderCertificateSection();
      global.showToast('Capstone workflow executed! Review the Coordinator draft below.', 'success');
    });

    document.getElementById('capPauseBtn').addEventListener('click', () => {
      const inputs = getCapstoneInputs();
      if (!inputs) return;
      const report = buildSimulationResult(inputs);
      const checkpoint = {
        threadId: 'thread_placemate_001',
        pausedAtStep: 'HumanApprovalGate',
        savedAt: new Date().toISOString(),
        report
      };
      global.PlaceMateStorage.updateSection('assistantDay7', (prev) => ({
        ...prev,
        checkpoint,
        approvalStatus: 'pending'
      }));
      global.PlaceMateStorage.addActivity('Day 7 – Checkpoint', 'Paused workflow & saved checkpoint to LocalStorage');
      document.getElementById('capCheckpointBadge').className = 'badge badge-warning';
      document.getElementById('capCheckpointBadge').textContent = 'Paused Checkpoint';
      updateHitlUI('pending');
      renderCapstoneOutput(null, checkpoint);
      updateDay7Header();
      global.showToast('Workflow paused & checkpoint saved to LocalStorage!', 'info');
    });

    document.getElementById('capResumeBtn').addEventListener('click', () => {
      const curr = global.PlaceMateStorage.loadState().assistantDay7;
      if (!curr.checkpoint) {
        global.showToast('No paused checkpoint found. Click "Pause & Save Checkpoint" first.', 'warning');
        return;
      }
      const report = curr.checkpoint.report;
      global.PlaceMateStorage.updateSection('assistantDay7', (prev) => ({
        ...prev,
        finalReport: report,
        checkpoint: null
      }));
      global.PlaceMateStorage.addActivity('Day 7 – Checkpoint', `Resumed thread ${curr.checkpoint.threadId}`);
      document.getElementById('capCheckpointBadge').className = 'badge badge-success';
      document.getElementById('capCheckpointBadge').textContent = 'Resumed';
      renderCapstoneOutput(report, null);
      updateDay7Header();
      renderCertificateSection();
      global.showToast('Checkpoint resumed successfully!', 'success');
    });

    const handleApproval = (decision) => {
      const curr = global.PlaceMateStorage.loadState().assistantDay7;
      if (!curr.finalReport && !curr.checkpoint) {
        global.showToast('Run or Pause the workflow first to generate a draft for review.', 'warning');
        return;
      }
      const resolvedReport = curr.finalReport || (curr.checkpoint ? curr.checkpoint.report : null);
      global.PlaceMateStorage.updateSection('assistantDay7', (prev) => ({
        ...prev,
        approvalStatus: decision,
        finalReport: resolvedReport,
        checkpoint: null
      }));
      global.PlaceMateStorage.addActivity('Day 7 – Human Approval', `Coordinator email draft ${decision}`);
      document.getElementById('capCheckpointBadge').className =
        decision === 'approved' ? 'badge badge-success' : 'badge badge-danger';
      document.getElementById('capCheckpointBadge').textContent =
        decision === 'approved' ? 'Approved' : 'Revision Required';
      renderCapstoneOutput(resolvedReport, null);
      updateHitlUI(decision);
      updateDay7Header();
      renderCertificateSection();
      global.showToast(
        decision === 'approved' ? 'Draft approved (simulated)!' : 'Revision requested — draft rejected.',
        decision === 'approved' ? 'success' : 'warning'
      );
    };

    document.getElementById('hitlApproveBtn').addEventListener('click', () => handleApproval('approved'));
    document.getElementById('hitlRejectBtn').addEventListener('click', () => handleApproval('rejected'));

    document.getElementById('submitDay7QuizBtn').addEventListener('click', () => {
      let score = 0;
      let answered = 0;
      const pickedAnswers = {};
      DAY7_QUIZ.forEach((item, idx) => {
        const sel = document.querySelector(`input[name="d7q_${idx}"]:checked`);
        const card = document.querySelector(`.quiz-question-card[data-d7q="${idx}"]`);
        if (sel) {
          answered++;
          const val = Number(sel.value);
          pickedAnswers[idx] = val;
          card.querySelectorAll('.quiz-option').forEach((lbl, oIdx) => {
            lbl.classList.remove('correct', 'incorrect');
            if (oIdx === item.ans) lbl.classList.add('correct');
            else if (oIdx === val && val !== item.ans) lbl.classList.add('incorrect');
          });
          if (val === item.ans) score++;
        }
      });

      if (answered < DAY7_QUIZ.length) {
        global.showToast('Please answer all 10 questions before submitting.', 'warning');
        return;
      }

      global.PlaceMateStorage.updateSection('assistantDay7', (prev) => ({
        ...prev,
        quizScore: score,
        quizSubmitted: true,
        quizAnswers: pickedAnswers
      }));
      global.PlaceMateStorage.addActivity('Day 7 – Final Quiz', `Scored ${score}/${DAY7_QUIZ.length} on Day 7 Final Quiz`);
      const badge = document.getElementById('day7QuizBadge');
      badge.className = 'badge badge-success';
      badge.textContent = `Score: ${score} / ${DAY7_QUIZ.length}`;
      updateDay7Header();
      renderCertificateSection();
      global.showToast(`Day 7 Final Quiz submitted! Score: ${score}/${DAY7_QUIZ.length}`, 'success');
    });

    global.addEventListener('placemate:state-updated', renderCertificateSection);

    if (global.location.hash === '#certificate') {
      document.getElementById('certificateTabBtn').click();
    }
  });
})(window);
