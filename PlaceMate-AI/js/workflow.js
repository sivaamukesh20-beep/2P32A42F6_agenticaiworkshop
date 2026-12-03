/**
 * PlaceMate AI - Day 6: Smart AI Workflows, Conditional Routing Simulator, Matching & Quiz
 */
(function (global) {
  'use strict';

  const MATCHING_ITEMS = [
    { id: 'm1', term: 'Shared State', correct: 'c', options: { a: 'Choosing Aptitude Improvement when score < 60', b: 'An individual Resume Analyzer step', c: 'Object storing student scores passed between all nodes', d: 'Breaking placement prep into 7 daily milestones' } },
    { id: 'm2', term: 'Node', correct: 'b', options: { a: 'Choosing Aptitude Improvement when score < 60', b: 'An individual Resume Analyzer step', c: 'Object storing student scores passed between all nodes', d: 'Breaking placement prep into 7 daily milestones' } },
    { id: 'm3', term: 'Conditional Edge', correct: 'a', options: { a: 'Choosing Aptitude Improvement when score < 60', b: 'An individual Resume Analyzer step', c: 'Object storing student scores passed between all nodes', d: 'Breaking placement prep into 7 daily milestones' } },
    { id: 'm4', term: 'Task Decomposition', correct: 'd', options: { a: 'Choosing Aptitude Improvement when score < 60', b: 'An individual Resume Analyzer step', c: 'Object storing student scores passed between all nodes', d: 'Breaking placement prep into 7 daily milestones' } }
  ];

  const DAY6_QUIZ = [
    { q: 'What is the main difference between a workflow and an autonomous AI agent?', opts: ['Workflows follow deterministic paths; agents dynamically pick actions/tools', 'Workflows cannot use state', 'Agents never use tools', 'There is no difference'], ans: 0 },
    { q: 'In a graph-based workflow, what holds data shared across all steps?', opts: ['CSS File', 'State', 'Loop counter only', 'Browser Cookie'], ans: 1 },
    { q: 'What does a Conditional Edge do?', opts: ['Deletes the state', 'Routes execution to different nodes based on state values', 'Always stops at START', 'Compiles C++ code'], ans: 1 },
    { q: 'What does "ReAct" stand for in AI planning?', opts: ['Read and Activate', 'Reason and Act', 'Repeat and Exit', 'Render and Compile'], ans: 1 },
    { q: 'What is Task Decomposition?', opts: ['Breaking a complex goal into smaller manageable subtasks', 'Compressing images', 'Deleting unused variables', 'Encrypting API keys'], ans: 0 },
    { q: 'If Aptitude Score = 45, Coding = 80, Interview = 75, where does our conditional router send the student?', opts: ['Advanced Placement Preparation', 'Aptitude Improvement', 'Coding Practice', 'Skip Roadmap'], ans: 1 },
    { q: 'What is the role of the Placement Planner assistant?', opts: ['Write HTML CSS', 'Combine findings from Resume, Aptitude, Coding & Interview assistants into a unified roadmap', 'Run a compiler', 'Format hard drives'], ans: 1 },
    { q: 'In Plan-and-Execute, what happens first?', opts: ['Generate a structured multi-step plan before executing steps', 'Skip planning completely', 'Delete all checkpoints', 'Deploy to production immediately'], ans: 0 },
    { q: 'Which node represents a single focused operation like "Resume Analysis"?', opts: ['A Node', 'A Theme Toggle', 'A Favicon', 'A Font'], ans: 0 },
    { q: 'When should you prefer a structured workflow over an open-ended agent?', opts: ['When predictability, auditability, and fixed validation steps are required', 'When you want random unverified outputs', 'Only for styling buttons', 'Never'], ans: 0 }
  ];

  let animTimer = null;

  function esc(v) {
    return global.PlaceMateUI.escapeHtml(v);
  }

  function updateDay6Header() {
    const state = global.PlaceMateStorage.loadState();
    const pct = global.PlaceMateProgress.computeModulePercentages(state).day6;
    const status = global.PlaceMateProgress.getStatusLabel(pct);
    document.getElementById('day6PctText').textContent = `${pct}%`;
    document.getElementById('day6ProgressBar').style.width = `${pct}%`;
    const badge = document.getElementById('day6StatusBadge');
    badge.className = `badge ${status.badgeClass}`;
    badge.textContent = status.text;
    global.PlaceMateUI.refreshSidebarProgress();
  }

  function determineRoute(scores) {
    if (scores.apt < 60) {
      return {
        branchKey: 'aptitude',
        routeLabel: 'Aptitude Improvement Track',
        reason: `Aptitude score (${scores.apt}) is below 60 threshold.`,
        plan: [
          'Dedicate 60% of daily time to Quantitative & Logical drills on Day 2.',
          'Take 2 timed 15-minute quizzes this week to boost speed.',
          'Maintain Coding & Resume review in parallel.'
        ]
      };
    }
    if (scores.code < 60) {
      return {
        branchKey: 'coding',
        routeLabel: 'Coding Practice Track',
        reason: `Coding score (${scores.code}) is below 60 threshold.`,
        plan: [
          'Solve 2 Arrays/Strings problems daily in Day 4 Coding Practice.',
          'Review Two Sum, Binary Search, and Recursion patterns.',
          'Run mock technical questions once coding confidence improves.'
        ]
      };
    }
    if (scores.iv < 60) {
      return {
        branchKey: 'interview',
        routeLabel: 'Interview Preparation Track',
        reason: `Interview score (${scores.iv}) is below 60 threshold.`,
        plan: [
          'Practice STAR behavioral stories and HR questions in Day 3.',
          'Review OOP, DBMS, OS, and AI/ML project explanations.',
          'Complete 2 full mock interview rounds.'
        ]
      };
    }
    return {
      branchKey: 'advanced',
      routeLabel: 'Advanced Placement Preparation Track',
      reason: 'Aptitude, Coding, and Interview scores are all ≥ 60!',
      plan: [
        'Focus on company-specific hard DSA & system/ML design questions.',
        'Fine-tune Resume bullet metrics for target companies.',
        'Take full timed simulations to sharpen consistency.'
      ]
    };
  }

  function resetGraphVisuals() {
    document.querySelectorAll('#wfVisualGraph .wf-node').forEach((n) => n.classList.remove('running', 'done'));
    document.querySelectorAll('#wfVisualGraph .wf-branch-node').forEach((b) => b.classList.remove('selected-route'));
  }

  function runWorkflowSimulation(inputs) {
    if (animTimer) clearInterval(animTimer);
    resetGraphVisuals();

    const route = determineRoute(inputs);
    const sequence = ['START', 'PROFILE', 'RESUME', 'APTITUDE', 'CODING', 'INTERVIEW', 'BRANCH', 'ROADMAP', 'END'];
    let step = 0;

    const stepLabel = document.getElementById('wfCurrentStepLabel');
    const outEl = document.getElementById('wfExecutionOutput');
    outEl.innerHTML = `<div class="callout callout-info"><i class="fa-solid fa-spinner fa-spin"></i><div>Executing simulated workflow nodes...</div></div>`;

    animTimer = setInterval(() => {
      if (step > 0) {
        const prevKey = sequence[step - 1];
        const prevNode = document.querySelector(`#wfVisualGraph .wf-node[data-node="${prevKey}"]`);
        if (prevNode) {
          prevNode.classList.remove('running');
          prevNode.classList.add('done');
        }
      }

      if (step >= sequence.length) {
        clearInterval(animTimer);
        animTimer = null;
        stepLabel.textContent = 'Current Step: Completed (END)';

        const runRecord = {
          inputs,
          route,
          timestamp: new Date().toISOString()
        };
        global.PlaceMateStorage.updateSection('workflowDay6', (prev) => ({ ...prev, lastRun: runRecord }));
        global.PlaceMateStorage.addActivity('Day 6 – Workflow Simulator', `Routed ${inputs.name} to ${route.routeLabel}`);
        renderExecutionSummary(runRecord);
        updateDay6Header();
        global.showToast(`Workflow completed! Routed to ${route.routeLabel}.`, 'success');
        return;
      }

      const currKey = sequence[step];
      stepLabel.textContent = `Current Step: ${currKey}`;
      if (currKey === 'BRANCH') {
        const bNode = document.querySelector(`#wfVisualGraph .wf-branch-node[data-branch="${route.branchKey}"]`);
        if (bNode) bNode.classList.add('selected-route');
      } else {
        const node = document.querySelector(`#wfVisualGraph .wf-node[data-node="${currKey}"]`);
        if (node) node.classList.add('running');
      }
      step++;
    }, 320);
  }

  function restoreGraphVisuals(runRecord) {
    if (!runRecord || !runRecord.route) return;
    resetGraphVisuals();
    document.querySelectorAll('#wfVisualGraph .wf-node').forEach((n) => n.classList.add('done'));
    const bNode = document.querySelector(`#wfVisualGraph .wf-branch-node[data-branch="${runRecord.route.branchKey}"]`);
    if (bNode) bNode.classList.add('selected-route');
    const stepLabel = document.getElementById('wfCurrentStepLabel');
    if (stepLabel) stepLabel.textContent = `Current Step: Completed (${runRecord.route.routeLabel})`;
  }

  function renderExecutionSummary(runRecord) {
    if (!runRecord) return;
    const { inputs, route } = runRecord;
    restoreGraphVisuals(runRecord);
    document.getElementById('wfExecutionOutput').innerHTML = `
      <div class="callout callout-success mb-3">
        <i class="fa-solid fa-code-branch"></i>
        <div>
          <strong>Conditional Routing Decision:</strong> ${esc(route.routeLabel)}<br>
          <span class="text-xs">${esc(route.reason)}</span>
        </div>
      </div>
      <div class="quiz-question-card" style="margin:0">
        <div class="font-bold text-sm mb-2">Simulated Preparation Plan for ${esc(inputs.name)}</div>
        <div class="text-xs text-muted mb-2">Resume: ${inputs.res}% • Aptitude: ${inputs.apt}% • Coding: ${inputs.code}% • Interview: ${inputs.iv}%</div>
        <ul class="text-sm" style="padding-left:18px;display:grid;gap:6px;">
          ${route.plan.map((p) => `<li>${esc(p)}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  function renderMatching() {
    const state = global.PlaceMateStorage.loadState();
    const savedSel = state.workflowDay6.matchingSelections || {};
    const container = document.getElementById('wfMatchingContainer');
    container.innerHTML = MATCHING_ITEMS.map(
      (item) => `
      <div class="quiz-question-card" style="margin:0">
        <label class="form-label" for="match_${item.id}">${esc(item.term)}</label>
        <select id="match_${item.id}" class="form-select mt-1">
          <option value="">-- Select matching description --</option>
          ${Object.entries(item.options)
            .map(([k, txt]) => `<option value="${k}" ${savedSel[item.id] === k ? 'selected' : ''}>${esc(txt)}</option>`)
            .join('')}
        </select>
      </div>`
    ).join('');

    if (state.workflowDay6.matchingCompleted) {
      const b = document.getElementById('wfMatchBadge');
      b.className = 'badge badge-success';
      b.textContent = '4 / 4 Matched!';
    }
  }

  function renderDay6Quiz() {
    const state = global.PlaceMateStorage.loadState();
    const container = document.getElementById('day6QuizContainer');
    const badge = document.getElementById('day6QuizBadge');
    const savedAnswers = state.workflowDay6.quizAnswers || {};
    const submitted = Boolean(state.workflowDay6.quizSubmitted);

    if (submitted) {
      badge.className = 'badge badge-success';
      badge.textContent = `Score: ${state.workflowDay6.quizScore} / ${DAY6_QUIZ.length}`;
    }

    container.innerHTML = DAY6_QUIZ.map(
      (item, idx) => `
      <div class="quiz-question-card" data-d6q="${idx}">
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
              <input type="radio" name="d6q_${idx}" value="${oIdx}" ${isPicked ? 'checked' : ''} style="accent-color:var(--primary)">
              <span class="text-sm">${esc(o)}</span>
            </label>`;
            })
            .join('')}
        </div>
      </div>`
    ).join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('wfSimForm')) return;

    const state = global.PlaceMateStorage.loadState();
    document.getElementById('wfStudentName').value = state.profile.name || '';
    if (state.workflowDay6.lastRun) {
      renderExecutionSummary(state.workflowDay6.lastRun);
    }

    renderMatching();
    renderDay6Quiz();
    updateDay6Header();

    document.getElementById('wfSimForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('wfStudentName').value.trim();
      const apt = Number(document.getElementById('wfAptScore').value);
      const code = Number(document.getElementById('wfCodeScore').value);
      const iv = Number(document.getElementById('wfIvScore').value);
      const res = Number(document.getElementById('wfResScore').value);

      const validScore = (n) => !Number.isNaN(n) && n >= 0 && n <= 100;
      if (!name || !validScore(apt) || !validScore(code) || !validScore(iv) || !validScore(res)) {
        global.showToast('Enter a valid name and scores between 0 and 100.', 'error');
        return;
      }

      runWorkflowSimulation({ name, apt, code, iv, res });
    });

    document.getElementById('checkWfMatchBtn').addEventListener('click', () => {
      let correct = 0;
      let missing = false;
      const selections = {};
      MATCHING_ITEMS.forEach((item) => {
        const val = document.getElementById(`match_${item.id}`).value;
        selections[item.id] = val;
        if (!val) missing = true;
        if (val === item.correct) correct++;
      });

      if (missing) {
        global.showToast('Please select a match for every term.', 'warning');
        return;
      }

      if (correct === MATCHING_ITEMS.length) {
        global.PlaceMateStorage.updateSection('workflowDay6', (prev) => ({
          ...prev,
          matchingCompleted: true,
          matchingSelections: selections
        }));
        const b = document.getElementById('wfMatchBadge');
        b.className = 'badge badge-success';
        b.textContent = '4 / 4 Matched!';
        updateDay6Header();
        global.showToast('All 4 workflow concepts matched correctly!', 'success');
      } else {
        global.showToast(`Matched ${correct}/${MATCHING_ITEMS.length}. Review State, Node, Conditional Edge, and Decomposition.`, 'warning');
      }
    });

    document.getElementById('submitDay6QuizBtn').addEventListener('click', () => {
      let score = 0;
      let answered = 0;
      const pickedAnswers = {};
      DAY6_QUIZ.forEach((item, idx) => {
        const sel = document.querySelector(`input[name="d6q_${idx}"]:checked`);
        const card = document.querySelector(`.quiz-question-card[data-d6q="${idx}"]`);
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

      if (answered < DAY6_QUIZ.length) {
        global.showToast('Please answer all 10 questions before submitting.', 'warning');
        return;
      }

      global.PlaceMateStorage.updateSection('workflowDay6', (prev) => ({
        ...prev,
        quizScore: score,
        quizSubmitted: true,
        quizAnswers: pickedAnswers
      }));
      global.PlaceMateStorage.addActivity('Day 6 – Workflow Quiz', `Scored ${score}/${DAY6_QUIZ.length} on AI Workflow quiz`);
      const badge = document.getElementById('day6QuizBadge');
      badge.className = 'badge badge-success';
      badge.textContent = `Score: ${score} / ${DAY6_QUIZ.length}`;
      updateDay6Header();
      global.showToast(`Day 6 Quiz submitted! Score: ${score}/${DAY6_QUIZ.length}`, 'success');
    });
  });
})(window);
