/**
 * PlaceMate AI - Dashboard Controller (index.html)
 * Renders live LocalStorage metrics, 7-day roadmap, module cards, Chart.js graph,
 * recent activity, and motivational quotes.
 */
(function (global) {
  'use strict';

  const QUOTES = [
    {
      text: 'Success in campus placements is the compound interest of consistent daily practice.',
      author: 'PlaceMate AI Study Coach'
    },
    {
      text: 'Do not memorize solutions—understand the underlying pattern so you can solve unseen problems.',
      author: 'Placement Prep Principle'
    },
    {
      text: 'A clear, measurable resume opens the door; structured thinking in the interview earns the offer.',
      author: 'Career Readiness Maxim'
    },
    {
      text: 'Every mock interview and timed aptitude test turns exam anxiety into calm muscle memory.',
      author: 'PlaceMate AI Study Coach'
    }
  ];

  let progressChartInstance = null;

  function renderDashboard() {
    const state = global.PlaceMateStorage.loadState();
    const metrics = global.PlaceMateProgress.getDashboardMetrics(state);
    const pcts = metrics.modulePercentages;
    const esc = global.PlaceMateUI.escapeHtml;

    // Personalize welcome title if student set a name
    const welcomeTitle = document.getElementById('dashboardWelcomeTitle');
    if (welcomeTitle) {
      welcomeTitle.textContent =
        state.profile.name && state.profile.name !== 'CSE AI/ML Student'
          ? `Welcome to PlaceMate AI, ${state.profile.name}!`
          : 'Welcome to PlaceMate AI!';
    }

    // 5 Summary KPI Cards
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText('kpiOverallProgress', `${metrics.overallProgress}%`);
    setText('kpiCompletedModules', `${metrics.completedModules} / 7`);
    setText('kpiAvgAptitude', metrics.avgAptitude !== null ? `${metrics.avgAptitude}%` : 'Not attempted');
    setText('kpiCodingSolved', `${metrics.codingSolved} / 20`);
    setText('kpiInterviewReadiness', metrics.interviewReadiness !== null ? `${metrics.interviewReadiness}%` : 'Not attempted');

    // 7-Day Connected Roadmap
    const roadmapEl = document.getElementById('dashboardRoadmap');
    if (roadmapEl) {
      const modules = global.PlaceMateProgress.MODULES_META;
      roadmapEl.innerHTML = modules
        .map((m, idx) => {
          const pct = pcts[m.key];
          const cls = pct >= 100 ? 'completed' : pct > 0 ? 'active' : '';
          const connector =
            idx < modules.length - 1
              ? `<div class="roadmap-connector ${pct >= 100 ? 'filled' : ''}"></div>`
              : '';
          return `
            <div class="roadmap-step-wrap">
              <a href="${m.href}" class="roadmap-node ${cls}" title="Open Day ${m.day}: ${esc(m.title)}">
                <div class="roadmap-circle">
                  ${pct >= 100 ? '<i class="fa-solid fa-check"></i>' : `D${m.day}`}
                </div>
                <div class="roadmap-node-title">${esc(m.shortTitle)}</div>
                <div class="roadmap-node-pct">${pct}%</div>
              </a>
              ${connector}
            </div>`;
        })
        .join('');
    }

    // 7 Learning Module Cards
    const modulesGrid = document.getElementById('dashboardModulesGrid');
    if (modulesGrid) {
      modulesGrid.innerHTML = global.PlaceMateProgress.MODULES_META.map((m) => {
        const pct = pcts[m.key];
        const status = global.PlaceMateProgress.getStatusLabel(pct);
        const btnLabel = pct >= 100 ? 'Review Module' : pct > 0 ? 'Continue Learning' : 'Start Learning';
        return `
          <article class="card card-hover module-card">
            <div>
              <div class="module-card-top">
                <div class="module-icon"><i class="${m.icon}"></i></div>
                <span class="badge ${status.badgeClass}">${status.text}</span>
              </div>
              <div class="mt-2">
                <div class="module-day-label">Day ${m.day}</div>
                <h3 class="module-title">${esc(m.title)}</h3>
              </div>
              <p class="module-desc mt-1">${esc(m.description)}</p>
            </div>
            <div class="module-footer">
              <div>
                <div class="flex-between text-xs font-semibold mb-1">
                  <span>Completion</span>
                  <span>${pct}%</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill ${pct >= 100 ? 'success' : ''}" style="width:${pct}%"></div>
                </div>
              </div>
              <a href="${m.href}" class="btn ${pct >= 100 ? 'btn-secondary' : 'btn-primary'}" style="width:100%">
                <span>${btnLabel}</span>
                <i class="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </article>`;
      }).join('');
    }

    // Recent Activity Feed
    const activityEl = document.getElementById('dashboardActivityList');
    if (activityEl) {
      const logs = state.activityLog || [];
      if (!logs.length) {
        activityEl.innerHTML = `
          <div class="callout callout-info">
            <i class="fa-solid fa-sparkles"></i>
            <div>No recorded activity yet. Start with <strong>Day 1 – Resume Builder</strong> to see live progress updates here!</div>
          </div>`;
      } else {
        activityEl.innerHTML = logs
          .slice(0, 8)
          .map((item) => {
            const timeStr = new Date(item.timestamp).toLocaleString([], {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            });
            return `
              <div class="activity-item">
                <span class="activity-dot"></span>
                <div style="flex:1">
                  <div class="flex-between gap-2">
                    <span class="font-semibold text-sm">${esc(item.module)}</span>
                    <span class="text-xs text-muted">${esc(timeStr)}</span>
                  </div>
                  <div class="text-xs text-muted mt-1">${esc(item.message)}</div>
                </div>
              </div>`;
          })
          .join('');
      }
    }

    renderProgressChart(pcts);
  }

  function renderProgressChart(pcts) {
    const canvas = document.getElementById('dashboardProgressChart');
    if (!canvas || typeof global.Chart === 'undefined') return;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#cbd5e1' : '#475569';
    const gridColor = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)';

    const labels = global.PlaceMateProgress.MODULES_META.map((m) => `Day ${m.day}`);
    const dataValues = global.PlaceMateProgress.MODULES_META.map((m) => pcts[m.key]);

    if (progressChartInstance) {
      progressChartInstance.destroy();
    }

    progressChartInstance = new global.Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Module Completion (%)',
            data: dataValues,
            backgroundColor: dataValues.map((v) => (v >= 100 ? '#10b981' : '#4f46e5')),
            borderRadius: 8,
            maxBarThickness: 38
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            ticks: { color: textColor, callback: (v) => v + '%' },
            grid: { color: gridColor }
          },
          x: {
            ticks: { color: textColor },
            grid: { display: false }
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  }

  function initQuotes() {
    let idx = new Date().getDate() % QUOTES.length;
    const textEl = document.getElementById('quoteText');
    const authorEl = document.getElementById('quoteAuthor');
    const nextBtn = document.getElementById('nextQuoteBtn');

    function showQuote() {
      if (textEl) textEl.textContent = `"${QUOTES[idx].text}"`;
      if (authorEl) authorEl.textContent = `— ${QUOTES[idx].author}`;
    }
    showQuote();

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        idx = (idx + 1) % QUOTES.length;
        showQuote();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('dashboardModulesGrid')) return;
    renderDashboard();
    initQuotes();

    global.addEventListener('placemate:state-updated', renderDashboard);
    global.addEventListener('placemate:theme-changed', () => {
      const pcts = global.PlaceMateProgress.computeModulePercentages();
      renderProgressChart(pcts);
    });
  });
})(window);
