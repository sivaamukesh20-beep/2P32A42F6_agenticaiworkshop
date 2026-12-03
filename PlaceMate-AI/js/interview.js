/**
 * PlaceMate AI - Day 3: Rule-Based Mock Interview Simulator
 */
(function (global) {
  'use strict';

  const QUESTION_BANK = {
    HR: [
      {
        q: 'Tell me about yourself.',
        hint: 'Use Present-Past-Future: degree/branch, key project/internship, and why this role.',
        keywords: ['b.tech', 'cse', 'ai', 'ml', 'project', 'python', 'learn', 'team', 'software', 'build', 'role']
      },
      {
        q: 'What are your greatest strengths?',
        hint: 'Name 2 strengths backed by a brief example.',
        keywords: ['problem', 'solving', 'fast', 'learner', 'consistency', 'python', 'teamwork', 'debugging', 'project', 'example']
      },
      {
        q: 'What is your biggest weakness and how are you improving it?',
        hint: 'Be honest about a manageable habit and show the concrete action you take.',
        keywords: ['improve', 'working', 'time', 'practice', 'feedback', 'manage', 'schedule', 'focus']
      },
      {
        q: 'Why should we hire you?',
        hint: 'Connect your technical skills + adaptability to the company’s needs.',
        keywords: ['skills', 'value', 'contribute', 'adapt', 'quick', 'build', 'foundation', 'team', 'deliver']
      },
      {
        q: 'Where do you see yourself in five years?',
        hint: 'Show steady growth: mastering engineering fundamentals, mentoring juniors, and leading systems.',
        keywords: ['grow', 'engineer', 'lead', 'learn', 'system', 'contribute', 'impact', 'skills']
      },
      {
        q: 'Explain a challenge you overcame using the STAR method.',
        hint: 'Include Situation, Task, Action, and Result.',
        keywords: ['situation', 'task', 'action', 'result', 'bug', 'deadline', 'solved', 'team', 'tested']
      }
    ],
    Technical: [
      {
        q: 'Explain the four pillars of Object-Oriented Programming (OOP) with a brief example.',
        hint: 'Cover Encapsulation, Inheritance, Polymorphism, and Abstraction.',
        keywords: ['encapsulation', 'inheritance', 'polymorphism', 'abstraction', 'class', 'object', 'method']
      },
      {
        q: 'What is normalization in DBMS, and why do we use primary and foreign keys?',
        hint: 'Discuss reducing redundancy, 1NF/2NF/3NF, and referential integrity.',
        keywords: ['redundancy', 'normal', 'table', 'primary', 'foreign', 'key', 'integrity', 'relation']
      },
      {
        q: 'Explain the difference between a Process and a Thread in Operating Systems.',
        hint: 'Mention independent memory space vs shared memory, context switching overhead.',
        keywords: ['memory', 'address', 'space', 'shared', 'lightweight', 'context', 'switch', 'cpu']
      },
      {
        q: 'How do Python lists differ from tuples, and how does C++/Java manage memory?',
        hint: 'Discuss mutability in Python and stack/heap or garbage collection.',
        keywords: ['mutable', 'immutable', 'list', 'tuple', 'heap', 'stack', 'garbage', 'pointer', 'memory']
      },
      {
        q: 'Explain Overfitting in Machine Learning and two ways to prevent it.',
        hint: 'Mention training vs test accuracy, regularization, dropout, or cross-validation.',
        keywords: ['training', 'test', 'generalize', 'regularization', 'dropout', 'cross', 'validation', 'data']
      },
      {
        q: 'What happens under the hood in Computer Networks when you type a URL (DNS + TCP/HTTP)?',
        hint: 'Cover DNS lookup, TCP 3-way handshake, and HTTP GET request/response.',
        keywords: ['dns', 'ip', 'tcp', 'handshake', 'http', 'server', 'response', 'port']
      }
    ],
    Project: [
      {
        q: 'Walk me through your most impactful AI/ML or software project and its architecture.',
        hint: 'Describe problem, inputs/outputs, tech stack, and components.',
        keywords: ['problem', 'architecture', 'frontend', 'backend', 'model', 'data', 'api', 'database', 'user']
      },
      {
        q: 'What was the hardest technical bug or bottleneck you faced in your project, and how did you fix it?',
        hint: 'Describe debugging steps, root cause, and verification.',
        keywords: ['bug', 'error', 'debug', 'logs', 'root', 'cause', 'fixed', 'tested', 'latency', 'accuracy']
      },
      {
        q: 'How did you evaluate the accuracy or performance of your project?',
        hint: 'Mention metrics (F1, accuracy, RMSE, response time, or unit tests).',
        keywords: ['accuracy', 'precision', 'recall', 'f1', 'metric', 'test', 'benchmark', 'evaluate', 'dataset']
      },
      {
        q: 'If you had 2 more weeks, how would you scale or improve this project?',
        hint: 'Mention caching, security, model tuning, CI/CD, or better UX.',
        keywords: ['scale', 'improve', 'cache', 'test', 'security', 'deploy', 'optimize', 'feature']
      },
      {
        q: 'How did you collaborate or divide tasks if it was a team project (or manage scope solo)?',
        hint: 'Discuss Git branches, code reviews, milestones, and communication.',
        keywords: ['git', 'github', 'branch', 'team', 'divide', 'milestone', 'review', 'communicate']
      }
    ]
  };

  const TECH_REFERENCE = [
    { topic: 'Python Basics', note: 'List vs tuple, list comprehensions, decorators, dict hashing O(1), GIL.' },
    { topic: 'Java & C++ Basics', note: 'JVM vs compiled binaries, references vs pointers, STL/Collections.' },
    { topic: 'OOP Concepts', note: 'Encapsulation, Abstraction, Inheritance, Compile-time vs Runtime Polymorphism.' },
    { topic: 'DBMS & SQL', note: 'ACID properties, 1NF–3NF/BCNF, Joins, Indexing (B-Trees), Primary vs Foreign Key.' },
    { topic: 'Operating Systems', note: 'Process vs Thread, Deadlock (4 Coffman conditions), Paging & Virtual Memory.' },
    { topic: 'Computer Networks', note: 'OSI/TCP-IP layers, HTTP/HTTPS, DNS, TCP 3-way handshake vs UDP.' },
    { topic: 'Data Structures', note: 'Arrays, Linked Lists, Stacks, Queues, Hash Maps, Trees, Binary Search, BFS/DFS.' },
    { topic: 'AI & ML Fundamentals', note: 'Bias-Variance tradeoff, Supervised vs Unsupervised, Overfitting, Precision/Recall/F1.' }
  ];

  let activeCategory = 'HR';
  let activeQuestions = [];
  let currentIdx = 0;
  let sessionResults = [];

  function esc(v) {
    return global.PlaceMateUI.escapeHtml(v);
  }

  function updateDay3Header() {
    const state = global.PlaceMateStorage.loadState();
    const pct = global.PlaceMateProgress.computeModulePercentages(state).day3;
    const status = global.PlaceMateProgress.getStatusLabel(pct);
    document.getElementById('day3PctText').textContent = `${pct}%`;
    document.getElementById('day3ProgressBar').style.width = `${pct}%`;
    const badge = document.getElementById('day3StatusBadge');
    badge.className = `badge ${status.badgeClass}`;
    badge.textContent = status.text;
    global.PlaceMateUI.refreshSidebarProgress();
  }

  function evaluateAnswerRuleBased(answerText, questionObj) {
    const clean = answerText.trim();
    const words = clean.split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const lower = clean.toLowerCase();

    // 1. Length score (max 45)
    let lengthScore = 0;
    if (wordCount >= 40) lengthScore = 45;
    else if (wordCount >= 22) lengthScore = 34;
    else if (wordCount >= 10) lengthScore = 20;
    else lengthScore = 8;

    // 2. Keyword match score (max 35) using word boundaries to avoid substring false positives
    const escapeRx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const matched = questionObj.keywords.filter((kw) => new RegExp(`\\b${escapeRx(kw)}\\b`, 'i').test(lower));
    const kwRatio = matched.length / Math.min(4, questionObj.keywords.length);
    const keywordScore = Math.min(35, Math.round(kwRatio * 35));

    // 3. Completeness / structure indicators (max 20)
    let structureScore = 0;
    const sentences = clean.split(/[.!?]+/).filter((s) => s.trim().length > 3);
    if (sentences.length >= 2) structureScore += 10;
    if (/\b(because|for example|such as|result|achieved|using|therefore|built)\b/i.test(clean)) {
      structureScore += 10;
    }

    const total = Math.min(100, lengthScore + keywordScore + structureScore);
    const tips = [];
    if (wordCount < 25) tips.push('Expand your answer with a bit more detail (aim for 30–70 words).');
    if (matched.length < 2) tips.push(`Try including relevant concepts such as: ${questionObj.keywords.slice(0, 4).join(', ')}.`);
    if (sentences.length < 2) tips.push('Structure your response into 2–3 clear sentences with a concrete example.');
    if (!tips.length) tips.push('Strong structure and relevant domain terms!');

    return { total, wordCount, matched, tips };
  }

  function startSession(category) {
    activeCategory = category;
    activeQuestions = QUESTION_BANK[category].slice(0, 5);
    currentIdx = 0;
    sessionResults = [];

    document.getElementById('ivSetupCard').classList.add('hidden');
    document.getElementById('ivSummaryCard').classList.add('hidden');
    document.getElementById('ivActiveCard').classList.remove('hidden');

    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const qObj = activeQuestions[currentIdx];
    document.getElementById('ivCatBadge').textContent = `${activeCategory} Interview`;
    document.getElementById('ivProgressBadge').textContent = `Question ${currentIdx + 1} of ${activeQuestions.length}`;
    document.getElementById('ivQuestionText').textContent = qObj.q;
    document.getElementById('ivHintText').textContent = `Tip: ${qObj.hint}`;

    const input = document.getElementById('ivAnswerInput');
    input.value = '';
    input.disabled = false;
    input.focus();

    document.getElementById('ivFeedbackBox').classList.add('hidden');
    document.getElementById('ivSubmitAnswerBtn').classList.remove('hidden');
    document.getElementById('ivNextQuestionBtn').classList.add('hidden');
    document.getElementById('ivFinishBtn').classList.add('hidden');
  }

  function handleSubmitAnswer() {
    const input = document.getElementById('ivAnswerInput');
    const answer = input.value.trim();
    if (answer.length < 10) {
      global.showToast('Please write a meaningful answer (at least 10 characters) before submitting.', 'warning');
      return;
    }

    const qObj = activeQuestions[currentIdx];
    const evalRes = evaluateAnswerRuleBased(answer, qObj);
    sessionResults.push({
      question: qObj.q,
      answer,
      score: evalRes.total,
      wordCount: evalRes.wordCount,
      matchedKeywords: evalRes.matched,
      tips: evalRes.tips
    });

    input.disabled = true;
    const fb = document.getElementById('ivFeedbackBox');
    fb.classList.remove('hidden');
    fb.innerHTML = `
      <div class="callout ${evalRes.total >= 70 ? 'callout-success' : 'callout-warning'}">
        <i class="fa-solid fa-clipboard-check"></i>
        <div style="width:100%">
          <div class="flex-between flex-wrap gap-2">
            <strong>Rule-Based Practice Score: ${evalRes.total} / 100</strong>
            <span class="text-xs text-muted">${evalRes.wordCount} words • ${evalRes.matched.length} key terms matched</span>
          </div>
          <ul class="text-xs mt-1" style="padding-left:16px;">
            ${evalRes.tips.map((t) => `<li>${esc(t)}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;

    document.getElementById('ivSubmitAnswerBtn').classList.add('hidden');
    if (currentIdx < activeQuestions.length - 1) {
      document.getElementById('ivNextQuestionBtn').classList.remove('hidden');
    } else {
      document.getElementById('ivFinishBtn').classList.remove('hidden');
    }
  }

  function finishInterview() {
    const avgScore = Math.round(
      sessionResults.reduce((acc, r) => acc + r.score, 0) / Math.max(1, sessionResults.length)
    );

    const record = {
      date: new Date().toISOString(),
      category: activeCategory,
      totalQuestions: activeQuestions.length,
      answeredCount: sessionResults.length,
      avgScore,
      responses: sessionResults
    };

    global.PlaceMateStorage.updateSection('interview', (prev) => ({
      ...prev,
      history: [record, ...(prev.history || [])],
      lastScore: avgScore
    }));
    global.PlaceMateStorage.addActivity(
      'Day 3 – Mock Interview',
      `Completed ${activeCategory} mock interview (${sessionResults.length} Qs, avg score ${avgScore}%)`
    );

    document.getElementById('ivActiveCard').classList.add('hidden');
    const sumCard = document.getElementById('ivSummaryCard');
    sumCard.classList.remove('hidden');
    sumCard.innerHTML = `
      <div class="card-header">
        <div>
          <h2 class="card-title"><i class="fa-solid fa-award" style="color:var(--success)"></i> Mock Interview Completed!</h2>
          <p class="card-subtitle">${esc(activeCategory)} Category • ${sessionResults.length} of ${activeQuestions.length} answers submitted</p>
        </div>
        <button type="button" class="btn btn-primary" id="startAnotherIvBtn">Practice Another Category</button>
      </div>

      <div class="info-grid-3 mb-4">
        <div class="callout callout-info"><div><strong>Questions Completed</strong><div class="font-bold" style="font-size:1.3rem">${sessionResults.length} / ${activeQuestions.length}</div></div></div>
        <div class="callout callout-success"><div><strong>Overall Practice Score</strong><div class="font-bold" style="font-size:1.3rem">${avgScore}%</div></div></div>
        <div class="callout callout-info"><div><strong>Saved Status</strong><div class="font-bold text-sm">Saved to LocalStorage</div></div></div>
      </div>

      <h3 class="font-bold mb-2">Question-by-Question Feedback</h3>
      <div style="display:grid;gap:10px;">
        ${sessionResults
          .map(
            (r, i) => `
          <div class="quiz-question-card" style="margin:0">
            <div class="flex-between mb-1">
              <span class="font-semibold text-sm">${i + 1}. ${esc(r.question)}</span>
              <span class="badge ${r.score >= 70 ? 'badge-success' : 'badge-warning'}">${r.score}%</span>
            </div>
            <p class="text-xs text-muted"><strong>Your answer (${r.wordCount} words):</strong> ${esc(r.answer)}</p>
            <p class="text-xs mt-1"><strong>Feedback:</strong> ${esc(r.tips.join(' '))}</p>
          </div>`
          )
          .join('')}
      </div>
    `;

    document.getElementById('startAnotherIvBtn').addEventListener('click', () => {
      sumCard.classList.add('hidden');
      document.getElementById('ivSetupCard').classList.remove('hidden');
    });

    renderHistory();
    updateDay3Header();
    global.showToast(`Mock Interview saved! Overall practice score: ${avgScore}%`, 'success');
  }

  function renderReferenceGuides() {
    const hrEl = document.getElementById('hrGuideList');
    hrEl.innerHTML = QUESTION_BANK.HR.map(
      (item) => `
      <div class="quiz-question-card" style="margin:0">
        <div class="font-bold text-sm">${esc(item.q)}</div>
        <div class="text-xs text-muted mt-1"><strong>Approach:</strong> ${esc(item.hint)}</div>
      </div>`
    ).join('');

    const techEl = document.getElementById('techGuideList');
    techEl.innerHTML = TECH_REFERENCE.map(
      (item) => `
      <div class="quiz-question-card" style="margin:0">
        <div class="font-bold text-sm">${esc(item.topic)}</div>
        <div class="text-xs text-muted mt-1">${esc(item.note)}</div>
      </div>`
    ).join('');
  }

  function renderHistory() {
    const state = global.PlaceMateStorage.loadState();
    const history = state.interview.history || [];
    const el = document.getElementById('ivHistoryContainer');

    if (!history.length) {
      el.innerHTML = `<p class="text-sm text-muted">No mock interviews completed yet. Run a session in the Simulator tab!</p>`;
      return;
    }

    el.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Date</th><th>Category</th><th>Answered</th><th>Practice Score</th><th>Details</th></tr>
          </thead>
          <tbody>
            ${history
              .map(
                (h, idx) => `
              <tr>
                <td>${esc(new Date(h.date).toLocaleString())}</td>
                <td><span class="badge badge-primary">${esc(h.category)}</span></td>
                <td>${h.answeredCount} / ${h.totalQuestions}</td>
                <td><span class="badge ${h.avgScore >= 70 ? 'badge-success' : 'badge-warning'}">${h.avgScore}%</span></td>
                <td>
                  <button type="button" class="btn btn-secondary btn-sm iv-detail-btn" data-hidx="${idx}">View</button>
                </td>
              </tr>
              <tr class="hidden" id="ivHistoryDetail_${idx}">
                <td colspan="5">
                  <div style="display:grid;gap:8px;padding:6px 0;">
                    ${(h.responses || [])
                      .map(
                        (r, rIdx) => `
                      <div class="quiz-question-card" style="margin:0;padding:10px 12px;">
                        <div class="flex-between">
                          <span class="font-semibold text-xs">${rIdx + 1}. ${esc(r.question)}</span>
                          <span class="badge ${r.score >= 70 ? 'badge-success' : 'badge-warning'}">${r.score}%</span>
                        </div>
                        <div class="text-xs text-muted mt-1">${esc(r.answer)}</div>
                      </div>`
                      )
                      .join('')}
                  </div>
                </td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;

    el.querySelectorAll('.iv-detail-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const row = document.getElementById(`ivHistoryDetail_${btn.dataset.hidx}`);
        if (row) {
          const isHidden = row.classList.toggle('hidden');
          btn.textContent = isHidden ? 'View' : 'Hide';
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('ivCategoryCards')) return;
    renderReferenceGuides();
    renderHistory();
    updateDay3Header();

    document.querySelectorAll('.start-iv-btn').forEach((btn) => {
      btn.addEventListener('click', () => startSession(btn.dataset.category));
    });

    document.getElementById('ivCancelBtn').addEventListener('click', () => {
      document.getElementById('ivActiveCard').classList.add('hidden');
      document.getElementById('ivSetupCard').classList.remove('hidden');
    });

    document.getElementById('ivSubmitAnswerBtn').addEventListener('click', handleSubmitAnswer);
    document.getElementById('ivNextQuestionBtn').addEventListener('click', () => {
      currentIdx++;
      renderCurrentQuestion();
    });
    document.getElementById('ivFinishBtn').addEventListener('click', finishInterview);
  });
})(window);
