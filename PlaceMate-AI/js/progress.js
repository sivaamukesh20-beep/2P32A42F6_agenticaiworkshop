/**
 * PlaceMate AI - Real Progress & Metrics Calculator
 * Computes all module percentages and dashboard KPIs strictly from saved LocalStorage state.
 */
(function (global) {
  'use strict';

  const MODULES_META = [
    {
      day: 1,
      key: 'day1',
      title: 'Resume Builder & ATS',
      shortTitle: 'Resume Builder',
      description: 'Craft an ATS-friendly student resume, preview live, and run rule-based ATS checks.',
      icon: 'fa-solid fa-file-lines',
      href: 'day1.html'
    },
    {
      day: 2,
      key: 'day2',
      title: 'Aptitude & Reasoning',
      shortTitle: 'Aptitude Practice',
      description: 'Master quantitative, logical, and verbal questions with a 15-minute timed quiz.',
      icon: 'fa-solid fa-calculator',
      href: 'day2.html'
    },
    {
      day: 3,
      key: 'day3',
      title: 'AI Mock Interview',
      shortTitle: 'Mock Interview',
      description: 'Practice HR, Technical, and Project interviews using STAR method and rule-based feedback.',
      icon: 'fa-solid fa-comments',
      href: 'day3.html'
    },
    {
      day: 4,
      key: 'day4',
      title: 'Coding Practice',
      shortTitle: 'Coding Practice',
      description: 'Solve 20 essential placement coding challenges across Python, Java, C++, and C.',
      icon: 'fa-solid fa-code',
      href: 'day4.html'
    },
    {
      day: 5,
      key: 'day5',
      title: 'Placement Analytics & Roadmap',
      shortTitle: 'Placement Analytics',
      description: 'Visualize readiness charts, discover skill gaps, and build a 7-day study planner.',
      icon: 'fa-solid fa-chart-line',
      href: 'day5.html'
    },
    {
      day: 6,
      key: 'day6',
      title: 'Smart AI Workflows',
      shortTitle: 'AI Workflow Simulator',
      description: 'Learn AI planning, state, nodes, and conditional routing with an interactive simulator.',
      icon: 'fa-solid fa-diagram-project',
      href: 'day6.html'
    },
    {
      day: 7,
      key: 'day7',
      title: 'Smart Placement Assistant',
      shortTitle: 'Placement Assistant',
      description: 'Capstone simulator with checkpoints, human-in-the-loop approval, and completion certificate.',
      icon: 'fa-solid fa-robot',
      href: 'day7.html'
    }
  ];

  function computeModulePercentages(state) {
    const s = state || global.PlaceMateStorage.loadState();

    // Day 1: Resume saved + ATS analyzed (40%) + Checklist >= 4 (30%) + Quiz submitted (30%)
    let d1 = 0;
    const r = s.resume || {};
    if ((r.fullName || '').trim() && r.atsScore !== null) d1 += 40;
    else if ((r.fullName || '').trim()) d1 += 15;
    if (Array.isArray(r.checklist)) {
      d1 += Math.min(30, Math.round((r.checklist.length / 5) * 30));
    }
    if (r.quizSubmitted) d1 += 30;

    // Day 2: Practiced >= 5 questions (40%) + Quiz taken >= 1 (40%) + Topics >= 2 (20%)
    let d2 = 0;
    const a = s.aptitude || {};
    const practicedCount = (a.practicedIds || []).length;
    d2 += Math.min(40, Math.round((practicedCount / 5) * 40));
    if ((a.quizHistory || []).length >= 1) d2 += 40;
    d2 += Math.min(20, Math.round(((a.completedTopics || []).length / 2) * 20));

    // Day 3: Mock Interview session completed (100% if >= 1 full session of >= 3 answers)
    let d3 = 0;
    const iv = s.interview || {};
    if ((iv.history || []).length >= 1) {
      d3 = 100;
    }

    // Day 4: Coding Practice (30% for first attempt + up to 70% for 5 completed problems)
    let d4 = 0;
    const c = s.coding || {};
    const attempted = (c.attemptedIds || []).length;
    const completed = (c.completedIds || []).length;
    if (attempted > 0) d4 += 30;
    d4 += Math.min(70, Math.round((completed / 5) * 70));

    // Day 5: Roadmap generated (50%) + >= 2 daily tasks added (25%) + >= 1 task completed (25%)
    let d5 = 0;
    const an = s.analytics || {};
    if (an.roadmap && Array.isArray(an.roadmap.days) && an.roadmap.days.length > 0) d5 += 50;
    const tasks = an.dailyTasks || [];
    if (tasks.length >= 2) d5 += 25;
    else if (tasks.length === 1) d5 += 10;
    if (tasks.some((t) => t.completed)) d5 += 25;

    // Day 6: Workflow run (40%) + Matching activity completed (30%) + Quiz submitted (30%)
    let d6 = 0;
    const w6 = s.workflowDay6 || {};
    if (w6.lastRun) d6 += 40;
    if (w6.matchingCompleted) d6 += 30;
    if (w6.quizSubmitted) d6 += 30;

    // Day 7: Capstone checkpoint/report run (40%) + Approval step decided (30%) + Quiz submitted (30%)
    let d7 = 0;
    const a7 = s.assistantDay7 || {};
    if (a7.finalReport || a7.checkpoint) d7 += 40;
    if (a7.approvalStatus === 'approved' || a7.approvalStatus === 'rejected') d7 += 30;
    if (a7.quizSubmitted) d7 += 30;

    return {
      day1: Math.min(100, d1),
      day2: Math.min(100, d2),
      day3: Math.min(100, d3),
      day4: Math.min(100, d4),
      day5: Math.min(100, d5),
      day6: Math.min(100, d6),
      day7: Math.min(100, d7)
    };
  }

  function getDashboardMetrics(state) {
    const s = state || global.PlaceMateStorage.loadState();
    const pcts = computeModulePercentages(s);
    const values = Object.values(pcts);
    const overallProgress = Math.round(values.reduce((acc, v) => acc + v, 0) / values.length);
    const completedModules = values.filter((v) => v >= 100).length;

    // Average Aptitude Score (%)
    const quizHistory = (s.aptitude && s.aptitude.quizHistory) || [];
    let avgAptitude = null;
    if (quizHistory.length > 0) {
      const totalAcc = quizHistory.reduce((acc, q) => acc + (Number(q.accuracy) || 0), 0);
      avgAptitude = Math.round(totalAcc / quizHistory.length);
    } else if ((s.aptitude.practicedIds || []).length > 0) {
      avgAptitude = Math.round(((s.aptitude.correctIds || []).length / s.aptitude.practicedIds.length) * 100);
    }

    const codingSolved = ((s.coding && s.coding.completedIds) || []).length;

    // Interview Readiness (%) from real saved interview scores + Day 1 ATS + coding baseline
    const ivHistory = (s.interview && s.interview.history) || [];
    let interviewReadiness = null;
    if (ivHistory.length > 0) {
      const avgIv = ivHistory.reduce((acc, h) => acc + (Number(h.avgScore) || 0), 0) / ivHistory.length;
      interviewReadiness = Math.round(avgIv);
    }

    const atsScore = s.resume && s.resume.atsScore !== null ? Number(s.resume.atsScore) : null;

    // Overall Placement Readiness (composite of attempted scores)
    const readinessParts = [];
    if (atsScore !== null) readinessParts.push(atsScore);
    if (avgAptitude !== null) readinessParts.push(avgAptitude);
    if (interviewReadiness !== null) readinessParts.push(interviewReadiness);
    if ((s.coding.attemptedIds || []).length > 0) {
      readinessParts.push(Math.min(100, Math.round((codingSolved / 10) * 100)));
    }
    const overallReadiness = readinessParts.length
      ? Math.round(readinessParts.reduce((a, b) => a + b, 0) / readinessParts.length)
      : null;

    return {
      modulePercentages: pcts,
      overallProgress,
      completedModules,
      avgAptitude,
      codingSolved,
      interviewReadiness,
      atsScore,
      overallReadiness,
      allSevenCompleted: completedModules === 7
    };
  }

  function getStatusLabel(pct) {
    if (pct >= 100) return { text: 'Completed', badgeClass: 'badge-success' };
    if (pct > 0) return { text: 'In Progress', badgeClass: 'badge-warning' };
    return { text: 'Not Started', badgeClass: 'badge-neutral' };
  }

  global.PlaceMateProgress = {
    MODULES_META,
    computeModulePercentages,
    getDashboardMetrics,
    getStatusLabel
  };
})(window);
