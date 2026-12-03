/**
 * PlaceMate AI - Day 2: Aptitude & Logical Reasoning (30 Verified Questions + 15-Min Timed Quiz)
 */
(function (global) {
  'use strict';

  const TOPICS = [
    { id: 'quant-core', category: 'Quantitative', title: 'Percentages, Profit & Loss, Ratios', difficulty: 'Easy', desc: 'Master percentage changes, discounts, cost/selling price, and multi-term ratios.' },
    { id: 'quant-rates', category: 'Quantitative', title: 'Averages, Time & Work, Speed & Ages', difficulty: 'Medium', desc: 'Solve combined work-rate problems, train speeds, average shifts, and linear age equations.' },
    { id: 'logic-series', category: 'Logical', title: 'Number & Letter Series, Coding-Decoding', difficulty: 'Easy', desc: 'Recognize arithmetic/square patterns and alphabetical shift ciphers quickly.' },
    { id: 'logic-spatial', category: 'Logical', title: 'Blood Relations, Directions, Ranking & Clocks', difficulty: 'Hard', desc: 'Trace family trees, Pythagoras direction paths, row positions, and clock hand angles.' },
    { id: 'verbal-grammar', category: 'Verbal', title: 'Grammar, Tenses & Sentence Correction', difficulty: 'Medium', desc: 'Spot subject-verb agreement errors, conditional tenses, and modifier placement.' },
    { id: 'verbal-vocab', category: 'Verbal', title: 'Synonyms, Antonyms & Reading Comprehension', difficulty: 'Easy', desc: 'Build placement vocabulary and extract accurate inferences from short passages.' }
  ];

  // 30 Mathematically & Logically Verified Questions (10 Quantitative, 10 Logical, 10 Verbal)
  const QUESTIONS = [
    // --- QUANTITATIVE (10) ---
    {
      id: 'q1', category: 'Quantitative', topic: 'Percentages', difficulty: 'Easy',
      q: 'What is 25% of 240 plus 15% of 200?',
      options: ['80', '90', '95', '100'], answer: 1,
      exp: '25% of 240 = 60, and 15% of 200 = 30. Sum = 60 + 30 = 90.'
    },
    {
      id: 'q2', category: 'Quantitative', topic: 'Profit and Loss', difficulty: 'Easy',
      q: 'A student buys a coding book for ₹800 and sells it for ₹920. What is the profit percentage?',
      options: ['12%', '14%', '15%', '18%'], answer: 2,
      exp: 'Profit = 920 - 800 = 120. Profit % = (120 / 800) × 100 = 15%.'
    },
    {
      id: 'q3', category: 'Quantitative', topic: 'Ratio and Proportion', difficulty: 'Medium',
      q: 'If A : B = 2 : 3 and B : C = 4 : 5, what is A : B : C?',
      options: ['8 : 12 : 15', '6 : 12 : 15', '4 : 6 : 10', '8 : 10 : 15'], answer: 0,
      exp: 'Make B common (LCM of 3 and 4 is 12): A:B = 8:12 and B:C = 12:15, so A:B:C = 8:12:15.'
    },
    {
      id: 'q4', category: 'Quantitative', topic: 'Averages', difficulty: 'Easy',
      q: 'The average of 5 numbers is 24. If 32 is removed, what is the average of the remaining 4 numbers?',
      options: ['20', '21', '22', '23'], answer: 2,
      exp: 'Total sum of 5 numbers = 5 × 24 = 120. After removing 32, sum = 88. New average = 88 / 4 = 22.'
    },
    {
      id: 'q5', category: 'Quantitative', topic: 'Time and Work', difficulty: 'Medium',
      q: 'A can finish a task in 10 days and B can finish it in 15 days. Working together, how many days will they take?',
      options: ['5 days', '6 days', '7.5 days', '8 days'], answer: 1,
      exp: 'Combined 1-day work = 1/10 + 1/15 = (3 + 2)/30 = 5/30 = 1/6. Hence, 6 days.'
    },
    {
      id: 'q6', category: 'Quantitative', topic: 'Speed, Time and Distance', difficulty: 'Medium',
      q: 'A 150-meter long train crosses a stationary pole in 10 seconds. What is its speed in km/h?',
      options: ['45 km/h', '50 km/h', '54 km/h', '60 km/h'], answer: 2,
      exp: 'Speed = 150 / 10 = 15 m/s. Convert to km/h: 15 × (18/5) = 54 km/h.'
    },
    {
      id: 'q7', category: 'Quantitative', topic: 'Problems on Ages', difficulty: 'Medium',
      q: 'A father is 3 times as old as his son. After 10 years, he will be twice as old as his son. What is the son’s present age?',
      options: ['8 years', '10 years', '12 years', '15 years'], answer: 1,
      exp: 'Let son = x, father = 3x. Then 3x + 10 = 2(x + 10) => 3x + 10 = 2x + 20 => x = 10 years.'
    },
    {
      id: 'q8', category: 'Quantitative', topic: 'Percentages', difficulty: 'Hard',
      q: 'A price is increased by 20% and then decreased by 20%. What is the net percentage change?',
      options: ['0% (No change)', '2% decrease', '4% decrease', '4% increase'], answer: 2,
      exp: 'Start with 100 -> +20% = 120 -> -20% of 120 (-24) = 96. Net change = -4% (4% decrease).'
    },
    {
      id: 'q9', category: 'Quantitative', topic: 'Time and Work', difficulty: 'Hard',
      q: 'A pipe fills a tank in 6 hours, while a leak empties it in 12 hours. If both are open, how long to fill the tank?',
      options: ['8 hours', '10 hours', '12 hours', '18 hours'], answer: 2,
      exp: 'Net fill per hour = 1/6 - 1/12 = 1/12 of tank. So it takes 12 hours to fill.'
    },
    {
      id: 'q10', category: 'Quantitative', topic: 'Profit and Loss', difficulty: 'Hard',
      q: 'By selling an item for ₹720, a shopkeeper loses 10%. At what price must he sell it to gain 10%?',
      options: ['₹800', '₹864', '₹880', '₹900'], answer: 2,
      exp: '90% of CP = 720 => CP = 800. To gain 10%, SP = 800 × 1.10 = ₹880.'
    },

    // --- LOGICAL REASONING (10) ---
    {
      id: 'l1', category: 'Logical', topic: 'Number Series', difficulty: 'Easy',
      q: 'Find the next number in the series: 2, 6, 12, 20, 30, ?',
      options: ['38', '40', '42', '44'], answer: 2,
      exp: 'Differences are +4, +6, +8, +10, so next difference is +12: 30 + 12 = 42.'
    },
    {
      id: 'l2', category: 'Logical', topic: 'Letter Series', difficulty: 'Easy',
      q: 'Find the next term in the letter series: B, E, H, K, N, ?',
      options: ['P', 'Q', 'R', 'S'], answer: 1,
      exp: 'Positions in alphabet: 2(B), 5(E), 8(H), 11(K), 14(N). Adding +3 gives 17 = Q.'
    },
    {
      id: 'l3', category: 'Logical', topic: 'Coding and Decoding', difficulty: 'Easy',
      q: 'If CODE is written as DPEF, how is DATA written in that code?',
      options: ['EBUB', 'EBUC', 'DBUB', 'FCVC'], answer: 0,
      exp: 'Each letter shifts forward by +1: D->E, A->B, T->U, A->B => EBUB.'
    },
    {
      id: 'l4', category: 'Logical', topic: 'Blood Relations', difficulty: 'Medium',
      q: 'Pointing to a man, Priya said, "He is the only son of my father’s father." How is the man related to Priya?',
      options: ['Brother', 'Uncle', 'Father', 'Grandfather'], answer: 2,
      exp: 'Priya’s father’s father is her grandfather; his only son is Priya’s father.'
    },
    {
      id: 'l5', category: 'Logical', topic: 'Direction Sense', difficulty: 'Medium',
      q: 'A student walks 6 km North, then turns right and walks 8 km East. How far is he from the starting point?',
      options: ['10 km', '12 km', '14 km', '9 km'], answer: 0,
      exp: 'By Pythagoras theorem: √(6² + 8²) = √(36 + 64) = √100 = 10 km.'
    },
    {
      id: 'l6', category: 'Logical', topic: 'Ranking', difficulty: 'Easy',
      q: 'In a row of 40 students, Rahul is 14th from the left end. What is his rank from the right end?',
      options: ['25th', '26th', '27th', '28th'], answer: 2,
      exp: 'Position from right = Total - Position from left + 1 = 40 - 14 + 1 = 27th.'
    },
    {
      id: 'l7', category: 'Logical', topic: 'Clocks', difficulty: 'Hard',
      q: 'What is the smaller angle between the hour hand and minute hand of a clock at 3:30?',
      options: ['60°', '75°', '90°', '105°'], answer: 1,
      exp: 'Angle = |30×H - 5.5×M| = |30×3 - 5.5×30| = |90 - 165| = 75°.'
    },
    {
      id: 'l8', category: 'Logical', topic: 'Number Series', difficulty: 'Medium',
      q: 'Find the missing number: 3, 9, 27, 81, ?',
      options: ['162', '216', '243', '324'], answer: 2,
      exp: 'Each term is multiplied by 3: 81 × 3 = 243.'
    },
    {
      id: 'l9', category: 'Logical', topic: 'Coding and Decoding', difficulty: 'Hard',
      q: 'If CAT = 24 and DOG = 26 (using A=1, B=2, ... Z=26), what is AI?',
      options: ['9', '10', '11', '12'], answer: 1,
      exp: 'A = 1 and I = 9. Sum = 1 + 9 = 10. (Check: CAT = 3+1+20 = 24, DOG = 4+15+7 = 26).'
    },
    {
      id: 'l10', category: 'Logical', topic: 'Clocks', difficulty: 'Hard',
      q: 'How many times in 12 hours do the hands of a clock coincide (overlap)?',
      options: ['10', '11', '12', '22'], answer: 1,
      exp: 'The hands coincide once every 12/11 hours, which happens 11 times in 12 hours.'
    },

    // --- VERBAL ABILITY (10) ---
    {
      id: 'v1', category: 'Verbal', topic: 'Grammar', difficulty: 'Easy',
      q: 'Choose the grammatically correct sentence:',
      options: [
        'Neither the manager nor the developers was ready.',
        'Neither the manager nor the developers were ready.',
        'Neither the manager or the developers were ready.',
        'Neither the manager nor the developers is ready.'
      ], answer: 1,
      exp: 'With "neither...nor", the verb agrees with the nearer subject ("developers", plural -> "were").'
    },
    {
      id: 'v2', category: 'Verbal', topic: 'Tenses', difficulty: 'Easy',
      q: 'Complete the sentence: "By the time the interviewer arrived, the candidate _____ the coding problem."',
      options: ['solves', 'has solved', 'had solved', 'will solve'], answer: 2,
      exp: 'An action completed before another past action uses the past perfect tense ("had solved").'
    },
    {
      id: 'v3', category: 'Verbal', topic: 'Synonyms', difficulty: 'Easy',
      q: 'Select the closest synonym for "CONCISE":',
      options: ['Verbose', 'Brief', 'Confusing', 'Delayed'], answer: 1,
      exp: '"Concise" means expressing much in few words; "Brief" is its synonym.'
    },
    {
      id: 'v4', category: 'Verbal', topic: 'Antonyms', difficulty: 'Easy',
      q: 'Select the antonym (opposite) of "MITIGATE":',
      options: ['Reduce', 'Alleviate', 'Aggravate', 'Soften'], answer: 2,
      exp: '"Mitigate" means to make less severe; "Aggravate" means to make worse.'
    },
    {
      id: 'v5', category: 'Verbal', topic: 'Sentence Correction', difficulty: 'Medium',
      q: 'Identify the correct improvement: "She is good in solving dynamic programming problems."',
      options: ['good at solving', 'good on solving', 'well in solving', 'good for solve'], answer: 0,
      exp: 'The correct idiomatic preposition with "good" for skills/activities is "good at".'
    },
    {
      id: 'v6', category: 'Verbal', topic: 'Grammar', difficulty: 'Medium',
      q: 'Choose the correct word: "The new algorithm had a positive _____ on system latency."',
      options: ['affect', 'effect', 'effective', 'affecting'], answer: 1,
      exp: '"Effect" is the noun meaning result/impact; "affect" is usually a verb.'
    },
    {
      id: 'v7', category: 'Verbal', topic: 'Synonyms', difficulty: 'Medium',
      q: 'Select the closest synonym for "PRAGMATIC":',
      options: ['Idealistic', 'Practical', 'Reckless', 'Theoretical'], answer: 1,
      exp: '"Pragmatic" means dealing with things sensibly and realistically (practical).'
    },
    {
      id: 'v8', category: 'Verbal', topic: 'Antonyms', difficulty: 'Medium',
      q: 'Select the antonym of "AMBIGUOUS":',
      options: ['Vague', 'Unclear', 'Explicit', 'Dubious'], answer: 2,
      exp: '"Ambiguous" means open to multiple interpretations; "Explicit" means clear and unambiguous.'
    },
    {
      id: 'v9', category: 'Verbal', topic: 'Reading Comprehension', difficulty: 'Medium',
      q: 'Passage: "Automated unit tests catch regressions early, though they cannot replace thoughtful architecture reviews." What does the passage imply?',
      options: [
        'Unit tests make architecture reviews unnecessary.',
        'Unit tests are useless for software quality.',
        'Both automated tests and human design reviews are valuable.',
        'Architecture reviews automatically generate unit tests.'
      ], answer: 2,
      exp: 'The sentence states tests catch regressions early while architecture reviews remain necessary.'
    },
    {
      id: 'v10', category: 'Verbal', topic: 'Reading Comprehension', difficulty: 'Hard',
      q: 'Passage: "While larger AI models often improve benchmark accuracy, smaller distilled models frequently win in production due to lower latency and cost." Why are distilled models preferred in production?',
      options: [
        'They always achieve higher benchmark accuracy.',
        'They offer practical efficiency in speed and cost.',
        'They require no training data.',
        'Larger models cannot run on servers.'
      ], answer: 1,
      exp: 'The passage explicitly attributes production preference to lower latency (speed) and lower cost.'
    }
  ];

  let filteredQuestions = [...QUESTIONS];
  let currentPracticeIndex = 0;
  let selectedPracticeOption = null;

  // Timed Quiz state
  let timedQuestions = [];
  let timedAnswers = {};
  let timedIndex = 0;
  let timerInterval = null;
  let secondsLeft = 15 * 60;
  let quizStartTime = 0;

  function esc(v) {
    return global.PlaceMateUI.escapeHtml(v);
  }

  function updateStatsAndHeader() {
    const state = global.PlaceMateStorage.loadState();
    const apt = state.aptitude;
    const practiced = (apt.practicedIds || []).length;
    const correct = (apt.correctIds || []).length;

    document.getElementById('aptStatAttempted').textContent = `${practiced} / ${QUESTIONS.length}`;
    document.getElementById('aptStatAccuracy').textContent = practiced > 0 ? `${Math.round((correct / practiced) * 100)}%` : 'Not attempted';
    document.getElementById('aptStatBest').textContent = apt.bestScore !== null ? `${apt.bestScore} / 10` : 'Not attempted';
    document.getElementById('aptStatTopics').textContent = `${(apt.completedTopics || []).length} / ${TOPICS.length}`;

    const pct = global.PlaceMateProgress.computeModulePercentages(state).day2;
    const status = global.PlaceMateProgress.getStatusLabel(pct);
    document.getElementById('day2PctText').textContent = `${pct}%`;
    document.getElementById('day2ProgressBar').style.width = `${pct}%`;
    const badge = document.getElementById('day2StatusBadge');
    badge.className = `badge ${status.badgeClass}`;
    badge.textContent = status.text;
    global.PlaceMateUI.refreshSidebarProgress();
  }

  function renderTopics() {
    const state = global.PlaceMateStorage.loadState();
    const completed = new Set(state.aptitude.completedTopics || []);
    const grid = document.getElementById('aptitudeTopicsGrid');

    grid.innerHTML = TOPICS.map((t) => {
      const diffBadge = t.difficulty === 'Easy' ? 'badge-success' : t.difficulty === 'Medium' ? 'badge-warning' : 'badge-danger';
      const isDone = completed.has(t.id);
      return `
        <article class="card card-hover" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div class="flex-between mb-2">
              <span class="badge badge-primary">${esc(t.category)}</span>
              <span class="badge ${diffBadge}">${esc(t.difficulty)}</span>
            </div>
            <h3 class="font-bold">${esc(t.title)}</h3>
            <p class="text-sm text-muted mt-1">${esc(t.desc)}</p>
          </div>
          <div class="flex-between gap-2">
            <span class="text-xs font-semibold" style="color:${isDone ? 'var(--success)' : 'var(--text-muted)'}">
              ${isDone ? '<i class="fa-solid fa-circle-check"></i> Explored' : 'Ready to practice'}
            </span>
            <button type="button" class="btn btn-primary btn-sm start-topic-btn" data-category="${esc(t.category)}" data-topic-id="${esc(t.id)}">
              Practice <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </article>`;
    }).join('');

    grid.querySelectorAll('.start-topic-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.category;
        const tid = btn.dataset.topicId;
        global.PlaceMateStorage.updateSection('aptitude', (prev) => {
          const topics = new Set(prev.completedTopics || []);
          topics.add(tid);
          return { ...prev, completedTopics: Array.from(topics) };
        });
        document.getElementById('aptCategoryFilter').value = cat;
        document.getElementById('aptDifficultyFilter').value = 'all';
        applyPracticeFilter();
        updateStatsAndHeader();
        renderTopics();
        document.getElementById('practiceTabBtn').click();
      });
    });
  }

  function applyPracticeFilter() {
    const cat = document.getElementById('aptCategoryFilter').value;
    const diff = document.getElementById('aptDifficultyFilter').value;
    filteredQuestions = QUESTIONS.filter(
      (q) => (cat === 'all' || q.category === cat) && (diff === 'all' || q.difficulty === diff)
    );
    currentPracticeIndex = 0;
    selectedPracticeOption = null;
    renderPracticeQuestion();
  }

  function renderPracticeQuestion() {
    const box = document.getElementById('practiceQuestionBox');
    if (!filteredQuestions.length) {
      box.innerHTML = `<div class="callout callout-info"><i class="fa-solid fa-info-circle"></i><div>No questions match this filter combination. Reset filters to All.</div></div>`;
      return;
    }

    const q = filteredQuestions[currentPracticeIndex];
    const letters = ['A', 'B', 'C', 'D'];
    const aptState = global.PlaceMateStorage.loadState().aptitude;
    const wasPracticed = (aptState.practicedIds || []).includes(q.id);
    const wasCorrect = (aptState.correctIds || []).includes(q.id);

    box.innerHTML = `
      <div class="flex-between flex-wrap gap-2 mb-3">
        <div class="flex gap-2 flex-wrap">
          <span class="badge badge-primary">${esc(q.category)}</span>
          <span class="badge badge-secondary">${esc(q.topic)}</span>
          <span class="badge badge-neutral">${esc(q.difficulty)}</span>
          ${
            wasCorrect
              ? '<span class="badge badge-success"><i class="fa-solid fa-check"></i> Solved</span>'
              : wasPracticed
              ? '<span class="badge badge-warning">Attempted</span>'
              : ''
          }
        </div>
        <span class="text-sm font-semibold text-muted">Question ${currentPracticeIndex + 1} of ${filteredQuestions.length}</span>
      </div>

      <div class="quiz-question-card">
        <h3 class="font-bold" style="font-size:1.05rem;">${esc(q.q)}</h3>
        <div class="quiz-options" id="practiceOptionsWrap">
          ${q.options
            .map(
              (opt, idx) => `
            <button type="button" class="quiz-option practice-opt-btn" data-idx="${idx}">
              <span class="option-letter">${letters[idx]}</span>
              <span>${esc(opt)}</span>
            </button>`
            )
            .join('')}
        </div>
        <div id="practiceFeedbackArea" class="mt-3 hidden"></div>
      </div>

      <div class="flex-between flex-wrap gap-2 mt-3">
        <div class="flex gap-2">
          <button type="button" class="btn btn-primary" id="submitPracticeBtn">Submit Answer</button>
        </div>
        <div class="flex gap-2">
          <button type="button" class="btn btn-secondary" id="prevPracticeBtn" ${currentPracticeIndex === 0 ? 'disabled' : ''}>
            <i class="fa-solid fa-arrow-left"></i> Previous
          </button>
          <button type="button" class="btn btn-secondary" id="nextPracticeBtn">
            Next Question <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
    `;

    selectedPracticeOption = null;
    box.querySelectorAll('.practice-opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedPracticeOption = Number(btn.dataset.idx);
        box.querySelectorAll('.practice-opt-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    document.getElementById('submitPracticeBtn').addEventListener('click', () => {
      if (selectedPracticeOption === null) {
        global.showToast('Select an option before submitting.', 'warning');
        return;
      }
      const isCorrect = selectedPracticeOption === q.answer;
      box.querySelectorAll('.practice-opt-btn').forEach((btn, idx) => {
        btn.disabled = true;
        btn.classList.remove('selected');
        if (idx === q.answer) btn.classList.add('correct');
        else if (idx === selectedPracticeOption && !isCorrect) btn.classList.add('incorrect');
      });

      const fb = document.getElementById('practiceFeedbackArea');
      fb.classList.remove('hidden');
      fb.innerHTML = `
        <div class="callout ${isCorrect ? 'callout-success' : 'callout-warning'}">
          <i class="fa-solid ${isCorrect ? 'fa-circle-check' : 'fa-circle-xmark'}"></i>
          <div>
            <strong>${isCorrect ? 'Correct!' : 'Incorrect.'}</strong>
            <div class="mt-1">${esc(q.exp)}</div>
          </div>
        </div>
      `;

      global.PlaceMateStorage.updateSection('aptitude', (prev) => {
        const practiced = new Set(prev.practicedIds || []);
        const correct = new Set(prev.correctIds || []);
        practiced.add(q.id);
        if (isCorrect) correct.add(q.id);
        return {
          ...prev,
          practicedIds: Array.from(practiced),
          correctIds: Array.from(correct)
        };
      });
      updateStatsAndHeader();
    });

    document.getElementById('prevPracticeBtn').addEventListener('click', () => {
      if (currentPracticeIndex > 0) {
        currentPracticeIndex--;
        renderPracticeQuestion();
      }
    });

    document.getElementById('nextPracticeBtn').addEventListener('click', () => {
      currentPracticeIndex = (currentPracticeIndex + 1) % filteredQuestions.length;
      renderPracticeQuestion();
    });
  }

  // --- 15-Minute Timed Quiz ---
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startTimedQuiz() {
    timedQuestions = shuffle(QUESTIONS).slice(0, 10);
    timedAnswers = {};
    timedIndex = 0;
    secondsLeft = 15 * 60;
    quizStartTime = Date.now();

    document.getElementById('timedQuizSetupCard').classList.add('hidden');
    document.getElementById('timedQuizResultCard').classList.add('hidden');
    document.getElementById('timedQuizActiveCard').classList.remove('hidden');

    if (timerInterval) clearInterval(timerInterval);
    document.getElementById('timerDisplay').textContent = formatTime(secondsLeft);
    timerInterval = setInterval(() => {
      secondsLeft--;
      document.getElementById('timerDisplay').textContent = formatTime(Math.max(0, secondsLeft));
      if (secondsLeft <= 0) {
        clearInterval(timerInterval);
        finishTimedQuiz(true);
      }
    }, 1000);

    renderTimedQuestion();
  }

  function renderTimedNavPills() {
    const pillsEl = document.getElementById('timedQuizNavPills');
    if (!pillsEl) return;
    pillsEl.innerHTML = timedQuestions
      .map((tq, idx) => {
        const isCurrent = idx === timedIndex;
        const isAnswered = timedAnswers[tq.id] !== undefined;
        const cls = isCurrent ? 'btn-primary' : isAnswered ? 'btn-success' : 'btn-secondary';
        return `<button type="button" class="btn btn-sm ${cls} timed-nav-pill" data-qidx="${idx}">${idx + 1}</button>`;
      })
      .join('');
    pillsEl.querySelectorAll('.timed-nav-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        timedIndex = Number(btn.dataset.qidx);
        renderTimedQuestion();
      });
    });
  }

  function renderTimedQuestion() {
    const q = timedQuestions[timedIndex];
    const letters = ['A', 'B', 'C', 'D'];
    document.getElementById('timedQuizProgressBadge').textContent = `Question ${timedIndex + 1} of ${timedQuestions.length}`;
    renderTimedNavPills();

    const area = document.getElementById('timedQuizQuestionsArea');
    area.innerHTML = `
      <div class="quiz-question-card">
        <div class="flex gap-2 mb-2">
          <span class="badge badge-primary">${esc(q.category)}</span>
          <span class="badge badge-neutral">${esc(q.difficulty)}</span>
        </div>
        <h3 class="font-bold">${timedIndex + 1}. ${esc(q.q)}</h3>
        <div class="quiz-options">
          ${q.options
            .map(
              (opt, idx) => `
            <button type="button" class="quiz-option timed-opt-btn ${timedAnswers[q.id] === idx ? 'selected' : ''}" data-idx="${idx}">
              <span class="option-letter">${letters[idx]}</span>
              <span>${esc(opt)}</span>
            </button>`
            )
            .join('')}
        </div>
      </div>
    `;

    area.querySelectorAll('.timed-opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        timedAnswers[q.id] = Number(btn.dataset.idx);
        renderTimedQuestion();
      });
    });

    document.getElementById('timedPrevBtn').disabled = timedIndex === 0;
    document.getElementById('timedNextBtn').disabled = timedIndex === timedQuestions.length - 1;
  }

  function finishTimedQuiz(autoSubmitted = false) {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }

    let correctCount = 0;
    timedQuestions.forEach((q) => {
      if (timedAnswers[q.id] === q.answer) correctCount++;
    });

    const total = timedQuestions.length;
    const incorrectCount = total - correctCount;
    const accuracy = Math.round((correctCount / total) * 100);
    const timeUsedSec = Math.max(1, Math.round((Date.now() - quizStartTime) / 1000));

    global.PlaceMateStorage.updateSection('aptitude', (prev) => {
      const history = [
        {
          date: new Date().toISOString(),
          score: correctCount,
          total,
          accuracy,
          timeUsedSec
        },
        ...(prev.quizHistory || [])
      ];
      const bestScore = prev.bestScore === null ? correctCount : Math.max(prev.bestScore, correctCount);
      return { ...prev, quizHistory: history, bestScore };
    });

    global.PlaceMateStorage.addActivity('Day 2 – Aptitude Quiz', `Completed timed quiz: ${correctCount}/${total} (${accuracy}% accuracy)`);

    document.getElementById('timedQuizActiveCard').classList.add('hidden');
    const resultCard = document.getElementById('timedQuizResultCard');
    resultCard.classList.remove('hidden');
    resultCard.innerHTML = `
      <div class="card-header">
        <div>
          <h2 class="card-title"><i class="fa-solid fa-flag-checkered" style="color:var(--success)"></i> ${
            autoSubmitted ? 'Time Up – Quiz Auto-Submitted' : 'Timed Quiz Results'
          }</h2>
          <p class="card-subtitle">Completed in ${formatTime(timeUsedSec)}</p>
        </div>
        <button type="button" class="btn btn-primary" id="retakeTimedQuizBtn"><i class="fa-solid fa-rotate-right"></i> Retake Quiz</button>
      </div>

      <div class="info-grid-3 mb-4" style="grid-template-columns:repeat(4,minmax(0,1fr));">
        <div class="callout callout-info"><div><strong>Score</strong><div class="font-bold" style="font-size:1.3rem">${correctCount} / ${total}</div></div></div>
        <div class="callout callout-success"><div><strong>Correct</strong><div class="font-bold" style="font-size:1.3rem">${correctCount}</div></div></div>
        <div class="callout callout-warning"><div><strong>Incorrect / Unanswered</strong><div class="font-bold" style="font-size:1.3rem">${incorrectCount}</div></div></div>
        <div class="callout callout-info"><div><strong>Accuracy</strong><div class="font-bold" style="font-size:1.3rem">${accuracy}%</div></div></div>
      </div>

      <h3 class="font-bold mb-2">Answer Review</h3>
      <div style="display:grid;gap:10px;">
        ${timedQuestions
          .map((q, i) => {
            const userIdx = timedAnswers[q.id];
            const ok = userIdx === q.answer;
            return `
            <div class="quiz-question-card" style="margin-bottom:0">
              <div class="flex-between mb-1">
                <span class="font-semibold text-sm">${i + 1}. ${esc(q.q)}</span>
                <span class="badge ${ok ? 'badge-success' : 'badge-danger'}">${ok ? 'Correct' : 'Incorrect'}</span>
              </div>
              <div class="text-xs text-muted">
                Your answer: <strong>${userIdx !== undefined ? esc(q.options[userIdx]) : 'Not answered'}</strong> |
                Correct answer: <strong style="color:var(--success)">${esc(q.options[q.answer])}</strong>
              </div>
              <div class="text-xs mt-1">${esc(q.exp)}</div>
            </div>`;
          })
          .join('')}
      </div>
    `;

    document.getElementById('retakeTimedQuizBtn').addEventListener('click', startTimedQuiz);
    renderHistoryTable();
    updateStatsAndHeader();
    global.showToast(`Timed Quiz finished! Score: ${correctCount}/${total} (${accuracy}%)`, 'success');
  }

  function renderHistoryTable() {
    const state = global.PlaceMateStorage.loadState();
    const history = state.aptitude.quizHistory || [];
    const el = document.getElementById('aptQuizHistoryTable');

    if (!history.length) {
      el.innerHTML = `<p class="text-sm text-muted">No timed quizzes completed yet. Take the 15-minute quiz to build your history.</p>`;
      return;
    }

    el.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Date</th><th>Score</th><th>Accuracy</th><th>Time Used</th></tr>
          </thead>
          <tbody>
            ${history
              .map(
                (h) => `
              <tr>
                <td>${esc(new Date(h.date).toLocaleString())}</td>
                <td><strong>${h.score} / ${h.total}</strong></td>
                <td><span class="badge ${h.accuracy >= 70 ? 'badge-success' : 'badge-warning'}">${h.accuracy}%</span></td>
                <td>${formatTime(h.timeUsedSec || 0)}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('aptitudeTopicsGrid')) return;
    renderTopics();
    applyPracticeFilter();
    renderHistoryTable();
    updateStatsAndHeader();

    document.getElementById('aptCategoryFilter').addEventListener('change', applyPracticeFilter);
    document.getElementById('aptDifficultyFilter').addEventListener('change', applyPracticeFilter);
    document.getElementById('startTimedQuizBtn').addEventListener('click', startTimedQuiz);
    document.getElementById('timedPrevBtn').addEventListener('click', () => {
      if (timedIndex > 0) {
        timedIndex--;
        renderTimedQuestion();
      }
    });
    document.getElementById('timedNextBtn').addEventListener('click', () => {
      if (timedIndex < timedQuestions.length - 1) {
        timedIndex++;
        renderTimedQuestion();
      }
    });
    document.getElementById('timedSubmitBtn').addEventListener('click', () => {
      const answeredCount = timedQuestions.filter((q) => timedAnswers[q.id] !== undefined).length;
      if (answeredCount < timedQuestions.length) {
        if (!global.confirm(`You have answered ${answeredCount} of ${timedQuestions.length} questions. Submit anyway?`)) {
          return;
        }
      }
      finishTimedQuiz(false);
    });
  });
})(window);
