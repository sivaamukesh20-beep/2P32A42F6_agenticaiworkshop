/**
 * PlaceMate AI - Day 5: Placement Analytics, Charts, Skill Analysis, Roadmap & Daily Tasks
 */
(function (global) {
  'use strict';

  const chartRefs = {};

  function esc(v) {
    return global.PlaceMateUI.escapeHtml(v);
  }

  function updateDay5Header() {
    const state = global.PlaceMateStorage.loadState();
    const pct = global.PlaceMateProgress.computeModulePercentages(state).day5;
    const status = global.PlaceMateProgress.getStatusLabel(pct);
    document.getElementById('day5PctText').textContent = `${pct}%`;
    document.getElementById('day5ProgressBar').style.width = `${pct}%`;
    const badge = document.getElementById('day5StatusBadge');
    badge.className = `badge ${status.badgeClass}`;
    badge.textContent = status.text;
    global.PlaceMateUI.refreshSidebarProgress();
  }

  function renderPerformanceCards() {
    const state = global.PlaceMateStorage.loadState();
    const m = global.PlaceMateProgress.getDashboardMetrics(state);

    document.getElementById('perfAtsScore').textContent = m.atsScore !== null ? `${m.atsScore} / 100` : 'Not attempted';
    document.getElementById('perfAptScore').textContent = m.avgAptitude !== null ? `${m.avgAptitude}%` : 'Not attempted';
    document.getElementById('perfIvScore').textContent = m.interviewReadiness !== null ? `${m.interviewReadiness}%` : 'Not attempted';
    document.getElementById('perfCodeScore').textContent =
      (state.coding.attemptedIds || []).length > 0 || m.codingSolved > 0
        ? `${m.codingSolved} / 20 (${Math.round((m.codingSolved / 20) * 100)}%)`
        : 'Not attempted';
    document.getElementById('perfOverallScore').textContent =
      m.overallReadiness !== null ? `${m.overallReadiness}%` : 'Not attempted';
  }

  function destroyChart(key) {
    if (chartRefs[key]) {
      chartRefs[key].destroy();
      delete chartRefs[key];
    }
  }

  function renderAllCharts() {
    if (typeof global.Chart === 'undefined') return;
    const state = global.PlaceMateStorage.loadState();
    const m = global.PlaceMateProgress.getDashboardMetrics(state);
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#cbd5e1' : '#475569';
    const gridColor = isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)';

    // 1. Aptitude Chart (by category based on question ID prefixes q*, l*, v*)
    destroyChart('apt');
    const practiced = state.aptitude.practicedIds || [];
    const correct = new Set(state.aptitude.correctIds || []);
    const countCat = (prefix) => practiced.filter((id) => id.startsWith(prefix)).length;
    const calcCatAcc = (prefix) => {
      const p = practiced.filter((id) => id.startsWith(prefix));
      if (!p.length) return 0;
      return Math.round((p.filter((id) => correct.has(id)).length / p.length) * 100);
    };
    chartRefs.apt = new global.Chart(document.getElementById('aptitudePerfChart'), {
      type: 'bar',
      data: {
        labels: [
          `Quantitative (${countCat('q')} Qs)`,
          `Logical (${countCat('l')} Qs)`,
          `Verbal (${countCat('v')} Qs)`
        ],
        datasets: [{
          label: 'Accuracy (%)',
          data: [calcCatAcc('q'), calcCatAcc('l'), calcCatAcc('v')],
          backgroundColor: ['#4f46e5', '#2563eb', '#7c3aed'],
          borderRadius: 8,
          maxBarThickness: 44
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, max: 100, ticks: { color: textColor, callback: (v) => v + '%' }, grid: { color: gridColor } },
          x: { ticks: { color: textColor }, grid: { display: false } }
        },
        plugins: { legend: { display: false } }
      }
    });

    // 2. Coding Progress Chart (Solved vs Remaining)
    destroyChart('code');
    const solved = m.codingSolved;
    const remaining = Math.max(0, 20 - solved);
    chartRefs.code = new global.Chart(document.getElementById('codingProgressChart'), {
      type: 'doughnut',
      data: {
        labels: ['Completed Challenges', 'Remaining Challenges'],
        datasets: [{
          data: [solved, remaining],
          backgroundColor: ['#10b981', isDark ? '#334155' : '#e2e8f0'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: textColor } } }
      }
    });

    // 3. Weekly/Module Activity Chart
    destroyChart('activity');
    const pcts = m.modulePercentages;
    chartRefs.activity = new global.Chart(document.getElementById('weeklyActivityChart'), {
      type: 'line',
      data: {
        labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
        datasets: [{
          label: 'Completion %',
          data: [pcts.day1, pcts.day2, pcts.day3, pcts.day4, pcts.day5, pcts.day6, pcts.day7],
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.16)',
          fill: true,
          tension: 0.35
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, max: 100, ticks: { color: textColor }, grid: { color: gridColor } },
          x: { ticks: { color: textColor }, grid: { display: false } }
        },
        plugins: { legend: { display: false } }
      }
    });

    // 4. Overall Readiness Radar
    destroyChart('readiness');
    const codePct = Math.min(100, Math.round((solved / 10) * 100));
    chartRefs.readiness = new global.Chart(document.getElementById('overallReadinessChart'), {
      type: 'radar',
      data: {
        labels: ['Resume ATS', 'Aptitude', 'Interview', 'Coding', 'Workflows'],
        datasets: [{
          label: 'Readiness (%)',
          data: [
            m.atsScore || 0,
            m.avgAptitude || 0,
            m.interviewReadiness || 0,
            codePct,
            Math.round((pcts.day6 + pcts.day7) / 2)
          ],
          backgroundColor: 'rgba(79, 70, 229, 0.2)',
          borderColor: '#4f46e5',
          pointBackgroundColor: '#7c3aed'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: { display: false },
            grid: { color: gridColor },
            pointLabels: { color: textColor }
          }
        },
        plugins: { legend: { display: false } }
      }
    });
  }

  function renderSkillAnalysis() {
    const state = global.PlaceMateStorage.loadState();
    const m = global.PlaceMateProgress.getDashboardMetrics(state);
    const codingPct = (state.coding.attemptedIds || []).length > 0 ? Math.min(100, Math.round((m.codingSolved / 10) * 100)) : null;

    const areas = [
      { label: 'Resume & ATS Readiness', score: m.atsScore, href: 'day1.html' },
      { label: 'Aptitude & Reasoning', score: m.avgAptitude, href: 'day2.html' },
      { label: 'Interview Communication', score: m.interviewReadiness, href: 'day3.html' },
      { label: 'Coding & Problem Solving', score: codingPct, href: 'day4.html' }
    ];

    const strong = areas.filter((a) => a.score !== null && a.score >= 70);
    const improve = areas.filter((a) => a.score !== null && a.score >= 50 && a.score < 70);
    const weak = areas.filter((a) => a.score === null || a.score < 50);

    const renderGroup = (title, badgeCls, items, emptyMsg) => `
      <div class="quiz-question-card" style="margin:0">
        <div class="font-bold text-sm mb-2"><span class="badge ${badgeCls}">${esc(title)}</span></div>
        ${
          items.length
            ? `<ul class="text-sm" style="padding-left:18px;display:grid;gap:6px;">
                ${items
                  .map(
                    (a) =>
                      `<li><a href="${a.href}" style="color:var(--primary);font-weight:600">${esc(a.label)}</a> — ${
                        a.score !== null ? `${a.score}%` : 'Not attempted'
                      }</li>`
                  )
                  .join('')}
               </ul>`
            : `<p class="text-xs text-muted">${esc(emptyMsg)}</p>`
        }
      </div>`;

    document.getElementById('skillAnalysisGrid').innerHTML =
      renderGroup('Strong Areas (≥70%)', 'badge-success', strong, 'Complete modules with ≥70% score to unlock strong areas.') +
      renderGroup('Needs Improvement (50–69%)', 'badge-warning', improve, 'No areas currently in the 50–69% band.') +
      renderGroup('Weak / Unattempted (<50%)', 'badge-danger', weak, 'All core areas are above 50%!');
  }

  function generateStudyRoadmap(inputs) {
    const hrs = Number(inputs.hours) || 3;
    const focusApt = inputs.aptLevel === 'Beginner' ? 'Heavy Aptitude Drills (Percentages, Ratios, Logic)' : 'Timed 15-Min Aptitude Mixed Sets';
    const focusCode = inputs.codeLevel === 'Beginner' ? 'Core Loops, Arrays & Strings (2 easy problems/day)' : 'Searching, Sorting, Two Sum & Recursion (2–3 problems/day)';
    const focusIv = inputs.ivConf === 'Low' ? 'STAR Method Storytelling & Daily Mirror Practice' : 'Technical Core CS + Project Deep-Dive Mock';

    const days = [
      { day: 'Day 1', focus: `Resume Audit & ATS Optimization (${Math.max(1, Math.round(hrs * 0.5))}h) + Skills Summary` },
      { day: 'Day 2', focus: `${focusApt} (${hrs}h)` },
      { day: 'Day 3', focus: `${focusCode} (${hrs}h)` },
      { day: 'Day 4', focus: `Core CS Revision: OOP, DBMS, OS & AI/ML Basics (${hrs}h)` },
      { day: 'Day 5', focus: `${focusIv} (${hrs}h)` },
      { day: 'Day 6', focus: `Full-Length Timed Aptitude + Coding Mixed Sprint (${hrs}h)` },
      { day: 'Day 7', focus: `Mock Interview Review${inputs.company ? ' tailored for ' + inputs.company : ''} & Final Checklist (${hrs}h)` }
    ];

    return {
      inputs,
      generatedAt: new Date().toISOString(),
      days
    };
  }

  function renderSavedRoadmap() {
    const state = global.PlaceMateStorage.loadState();
    const rm = state.analytics.roadmap;
    const out = document.getElementById('generatedRoadmapOutput');
    if (!rm) {
      out.innerHTML = `<p class="text-sm text-muted">Fill in the planner form and click <strong>Generate 7-Day Study Plan</strong>.</p>`;
      return;
    }

    out.innerHTML = `
      <div class="callout callout-success mb-3">
        <i class="fa-solid fa-calendar-check"></i>
        <div>
          <strong>Plan for ${esc(rm.inputs.name)}</strong> ${rm.inputs.company ? `• Target: ${esc(rm.inputs.company)}` : ''}<br>
          <span class="text-xs">Goal: ${esc(rm.inputs.goal)} (${rm.inputs.hours} hrs/day)</span>
        </div>
      </div>
      <div style="display:grid;gap:8px;">
        ${rm.days
          .map(
            (d) => `
          <div class="activity-item">
            <span class="badge badge-primary">${esc(d.day)}</span>
            <span class="text-sm">${esc(d.focus)}</span>
          </div>`
          )
          .join('')}
      </div>
    `;
  }

  function renderDailyTasks() {
    const state = global.PlaceMateStorage.loadState();
    const tasks = state.analytics.dailyTasks || [];
    const listEl = document.getElementById('dailyTasksList');

    const doneCount = tasks.filter((t) => t.completed).length;
    const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;
    document.getElementById('tasksPctText').textContent = `${pct}% (${doneCount}/${tasks.length})`;
    document.getElementById('tasksProgressBar').style.width = `${pct}%`;

    if (!tasks.length) {
      listEl.innerHTML = `<p class="text-sm text-muted">No daily tasks added yet. Add at least 2 tasks above and mark 1 completed to finish Day 5.</p>`;
      return;
    }

    listEl.innerHTML = tasks
      .map(
        (t) => `
      <div class="quiz-question-card flex-between flex-wrap gap-2" style="margin:0;padding:12px 14px;">
        <label class="flex align-center gap-2" style="cursor:pointer;flex:1;min-width:200px;">
          <input type="checkbox" class="task-toggle-cb" data-id="${t.id}" ${t.completed ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--success)">
          <span class="badge badge-secondary">${esc(t.dayTag || 'General')}</span>
          <span class="text-sm font-semibold" style="${t.completed ? 'text-decoration:line-through;opacity:0.65;' : ''}">${esc(t.title)}</span>
        </label>
        <div class="flex gap-1">
          <button type="button" class="btn btn-secondary btn-sm task-edit-btn" data-id="${t.id}" title="Edit task"><i class="fa-solid fa-pen"></i></button>
          <button type="button" class="btn btn-danger btn-sm task-del-btn" data-id="${t.id}" title="Delete task"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>`
      )
      .join('');

    listEl.querySelectorAll('.task-toggle-cb').forEach((cb) => {
      cb.addEventListener('change', () => {
        const id = cb.dataset.id;
        let toggledTitle = '';
        global.PlaceMateStorage.updateSection('analytics', (prev) => ({
          ...prev,
          dailyTasks: (prev.dailyTasks || []).map((t) => {
            if (t.id === id) {
              toggledTitle = t.title;
              return { ...t, completed: cb.checked };
            }
            return t;
          })
        }));
        if (cb.checked && toggledTitle) {
          global.PlaceMateStorage.addActivity('Day 5 – Daily Tasks', `Completed task: ${toggledTitle}`);
        }
        renderDailyTasks();
        updateDay5Header();
        renderAllCharts();
      });
    });

    listEl.querySelectorAll('.task-edit-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const curr = (global.PlaceMateStorage.loadState().analytics.dailyTasks || []).find((t) => t.id === id);
        if (!curr) return;
        const updated = global.prompt('Edit task title:', curr.title);
        if (updated === null) return;
        if (!updated.trim()) {
          global.showToast('Task title cannot be empty.', 'warning');
          return;
        }
        global.PlaceMateStorage.updateSection('analytics', (prev) => ({
          ...prev,
          dailyTasks: prev.dailyTasks.map((t) => (t.id === id ? { ...t, title: updated.trim() } : t))
        }));
        renderDailyTasks();
        global.showToast('Task updated.', 'info');
      });
    });

    listEl.querySelectorAll('.task-del-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        global.PlaceMateStorage.updateSection('analytics', (prev) => ({
          ...prev,
          dailyTasks: (prev.dailyTasks || []).filter((t) => t.id !== id)
        }));
        renderDailyTasks();
        updateDay5Header();
        renderAllCharts();
        global.showToast('Task removed.', 'info');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('roadmapGeneratorForm')) return;

    const state = global.PlaceMateStorage.loadState();
    document.getElementById('rmName').value = state.profile.name || '';
    document.getElementById('rmCompany').value = state.profile.targetCompany || '';
    document.getElementById('rmGoal').value = state.profile.targetRole || 'Crack Campus Placement in Software / AI & ML';

    renderPerformanceCards();
    renderAllCharts();
    renderSkillAnalysis();
    renderSavedRoadmap();
    renderDailyTasks();
    updateDay5Header();

    document.getElementById('roadmapGeneratorForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('rmName').value.trim();
      const goal = document.getElementById('rmGoal').value.trim();
      const hours = Number(document.getElementById('rmHours').value);

      if (!name || !goal || Number.isNaN(hours) || hours < 1 || hours > 12) {
        global.showToast('Please enter student name, goal, and daily study hours between 1 and 12.', 'error');
        return;
      }

      const roadmap = generateStudyRoadmap({
        name,
        company: document.getElementById('rmCompany').value.trim(),
        hours,
        aptLevel: document.getElementById('rmAptLevel').value,
        codeLevel: document.getElementById('rmCodeLevel').value,
        ivConf: document.getElementById('rmIvConf').value,
        goal
      });

      global.PlaceMateStorage.updateSection('analytics', (prev) => ({ ...prev, roadmap }));
      global.PlaceMateStorage.addActivity('Day 5 – Study Roadmap', `Generated personalized 7-day plan (${hours} hrs/day)`);
      renderSavedRoadmap();
      updateDay5Header();
      renderAllCharts();
      global.showToast('7-Day personalized study roadmap saved!', 'success');
    });

    document.getElementById('addTaskForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('newTaskTitle').value.trim();
      const dayTag = document.getElementById('newTaskDay').value;
      if (!title) {
        global.showToast('Please enter a task description.', 'warning');
        return;
      }
      const newTask = { id: 't_' + Date.now(), title, dayTag, completed: false };
      global.PlaceMateStorage.updateSection('analytics', (prev) => ({
        ...prev,
        dailyTasks: [newTask, ...(prev.dailyTasks || [])]
      }));
      document.getElementById('newTaskTitle').value = '';
      renderDailyTasks();
      updateDay5Header();
      renderAllCharts();
      global.showToast('Daily task added!', 'success');
    });

    global.addEventListener('placemate:theme-changed', renderAllCharts);
  });
})(window);
