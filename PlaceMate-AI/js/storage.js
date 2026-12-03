/**
 * PlaceMate AI - LocalStorage State Management
 * Provides safe, validated read/write operations with schema defaults.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'placemate_ai_state_v1';

  function getDefaultState() {
    return {
      profile: {
        name: 'CSE AI/ML Student',
        email: '',
        branch: 'B.Tech CSE (AI & ML)',
        targetRole: 'Software & AI/ML Engineer',
        targetCompany: '',
        graduationYear: '2026'
      },
      theme: 'light',
      resume: {
        fullName: '',
        email: '',
        phone: '',
        linkedin: '',
        github: '',
        objective: '',
        education: [{ degree: '', institution: '', year: '', cgpa: '' }],
        skills: '',
        projects: [{ title: '', tech: '', description: '' }],
        internships: '',
        certifications: '',
        achievements: '',
        atsScore: null,
        atsReport: null,
        checklist: [],
        quizScore: null,
        quizSubmitted: false,
        quizAnswers: {}
      },
      aptitude: {
        practicedIds: [],
        correctIds: [],
        completedTopics: [],
        quizHistory: [],
        bestScore: null
      },
      interview: {
        history: [],
        lastScore: null
      },
      coding: {
        attemptedIds: [],
        completedIds: [],
        lastLanguage: 'python',
        savedSnippets: {},
        recentActivity: []
      },
      analytics: {
        dailyTasks: [],
        roadmap: null
      },
      workflowDay6: {
        lastRun: null,
        matchingCompleted: false,
        matchingSelections: {},
        quizScore: null,
        quizSubmitted: false,
        quizAnswers: {}
      },
      assistantDay7: {
        checkpoint: null,
        approvalStatus: 'pending',
        finalReport: null,
        quizScore: null,
        quizSubmitted: false,
        quizAnswers: {}
      },
      activityLog: []
    };
  }

  function deepMerge(target, source) {
    if (!source || typeof source !== 'object' || Array.isArray(source)) {
      return target;
    }
    const output = Object.assign({}, target);
    Object.keys(target).forEach((key) => {
      const defVal = target[key];
      const srcVal = source[key];
      if (srcVal === undefined || srcVal === null) {
        output[key] = defVal;
      } else if (Array.isArray(defVal)) {
        output[key] = Array.isArray(srcVal) ? srcVal : defVal;
      } else if (typeof defVal === 'object' && defVal !== null) {
        output[key] = deepMerge(defVal, srcVal);
      } else {
        output[key] = srcVal;
      }
    });
    // Preserve extra nested keys if target was null (e.g., atsReport, roadmap, checkpoint)
    Object.keys(source).forEach((key) => {
      if (!(key in output)) {
        output[key] = source[key];
      }
    });
    return output;
  }

  function loadState() {
    const defaults = getDefaultState();
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return deepMerge(defaults, parsed);
    } catch (err) {
      console.warn('PlaceMateStorage: Corrupted or unavailable LocalStorage, using defaults.', err && err.message ? err.message : err);
      return defaults;
    }
  }

  function saveState(state) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      global.dispatchEvent(new CustomEvent('placemate:state-updated', { detail: state }));
      return true;
    } catch (err) {
      console.error('PlaceMateStorage: Failed to save state.', err);
      return false;
    }
  }

  function updateSection(sectionKey, updater) {
    const state = loadState();
    const current = state[sectionKey];
    state[sectionKey] = typeof updater === 'function' ? updater(current, state) : Object.assign({}, current, updater);
    saveState(state);
    return state;
  }

  function addActivity(moduleName, message) {
    const state = loadState();
    const entry = {
      id: Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      module: moduleName,
      message: message,
      timestamp: new Date().toISOString()
    };
    state.activityLog = [entry, ...(state.activityLog || [])].slice(0, 25);
    saveState(state);
    return entry;
  }

  function resetAllData() {
    const fresh = getDefaultState();
    saveState(fresh);
    return fresh;
  }

  function exportData() {
    return JSON.stringify(loadState(), null, 2);
  }

  function importData(jsonString) {
    const parsed = JSON.parse(jsonString);
    const merged = deepMerge(getDefaultState(), parsed);
    saveState(merged);
    return merged;
  }

  global.PlaceMateStorage = {
    STORAGE_KEY,
    getDefaultState,
    loadState,
    saveState,
    updateSection,
    addActivity,
    resetAllData,
    exportData,
    importData
  };
})(window);
