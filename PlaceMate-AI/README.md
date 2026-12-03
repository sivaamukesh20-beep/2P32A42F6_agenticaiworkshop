# PlaceMate AI – Smart Placement Preparation Platform

**PlaceMate AI** is a modern, responsive, 7-day interactive campus placement preparation web platform built for B.Tech Computer Science & Engineering (AI & ML) students using **HTML5, CSS3, and Vanilla JavaScript**, with **Chart.js** for analytics and **Browser LocalStorage** for persistent state.

---

## Features

- **SaaS Dashboard (`index.html`)**: Real-time KPI summary cards, 7-day connected learning roadmap, module completion cards, Chart.js progress chart, recent activity feed, motivational quote switcher, quick search, notifications, student profile modal, and Light/Dark mode.
- **Day 1 – Resume Builder & ATS Analyzer (`day1.html`)**: Resume vs CV guide, dynamic form with repeatable Education and Project entries, live A4 resume preview, rule-based simulated ATS score (0–100) with improvement suggestions, Print/Download PDF via browser print, checklist, and 5-question quiz.
- **Day 2 – Aptitude & Logical Reasoning (`day2.html`)**: 6 topic cards, 30 original verified Quantitative, Logical, and Verbal questions with step-by-step explanations, difficulty filters, 10-question / 15-minute timed quiz with countdown timer, and quiz history.
- **Day 3 – AI Mock Interview (`day3.html`)**: Interview prep & STAR method guide, HR/Technical/Project-Based categories, interactive mock simulator with rule-based answer feedback (length, keywords, sentence structure), and saved interview history.
- **Day 4 – Coding Practice (`day4.html`)**: 20 essential placement coding challenges across Python, Java, C++, and C with difficulty filters, starter editor, simulated sample input/output runner, reference solutions, and completion tracking.
- **Day 5 – Placement Analytics & Study Roadmap (`day5.html`)**: Performance summary computed strictly from real saved data ("Not attempted" when empty), 4 Chart.js visualizations, rule-based skill gap analysis, personalized 7-day study planner, and CRUD daily tasks tracker.
- **Day 6 – Smart AI Workflows (`day6.html`)**: Workflow vs AI Agent guide, planning techniques (Decomposition, ReAct, Plan-and-Execute, Conditional Routing), animated interactive workflow graph simulator, concept matching activity, and 10-question quiz.
- **Day 7 – Smart Placement Assistant Capstone (`day7.html`)**: Educational Python/Pydantic/LangGraph setup guide, interactive multi-assistant Capstone Simulator with LocalStorage checkpoints (`thread_id`), Pause/Resume, Human-in-the-Loop coordinator email approval gate, 10-question final quiz, and printable Completion Certificate (unlocks only when all 7 modules reach 100%).

---

## Technology Stack

- **Frontend**: HTML5, CSS3 (Custom Properties, Flexbox, CSS Grid), Vanilla JavaScript (ES6+)
- **Libraries (CDN)**:
  - [Chart.js 4.4.3](https://www.chartjs.org/)
  - [Font Awesome 6.5.2](https://fontawesome.com/)
  - Google Fonts (`Plus Jakarta Sans`, `JetBrains Mono`)
- **Persistence**: Browser `localStorage` (no backend, database, or API key required)

---

## Folder Structure

```text
PlaceMate-AI/
├── index.html
├── day1.html
├── day2.html
├── day3.html
├── day4.html
├── day5.html
├── day6.html
├── day7.html
├── README.md
├── assets/
│   ├── icons/
│   │   └── logo.svg
│   └── images/
│       └── hero-illustration.svg
├── css/
│   ├── style.css
│   ├── components.css
│   ├── dashboard.css
│   ├── lessons.css
│   └── responsive.css
└── js/
    ├── storage.js
    ├── theme.js
    ├── progress.js
    ├── navigation.js
    ├── main.js
    ├── resume.js
    ├── aptitude.js
    ├── interview.js
    ├── coding.js
    ├── analytics.js
    ├── workflow.js
    └── assistant.js
```

---

## Installation & How to Run

No build tools or `npm install` are required.

### Option 1: Using VS Code Live Server (Recommended)
1. Open **Visual Studio Code**.
2. Go to **File → Open Folder...** and select the `PlaceMate-AI` folder.
3. Install the **Live Server** extension (`ritwickdey.LiveServer`) if not already installed.
4. Right-click `index.html` in the Explorer and select **Open with Live Server** (or click **Go Live** in the bottom status bar).
5. Your browser will open `http://127.0.0.1:5500/index.html`.

### Option 2: Direct Browser Open
Double-click `PlaceMate-AI/index.html` to open it in Chrome, Edge, or Firefox.

---

## LocalStorage Data Structure

All user data is stored under the key `placemate_ai_state_v1` in `window.localStorage`:
- `profile`: Student name, email, specialization, target role/company.
- `theme`: `'light'` or `'dark'`.
- `resume`: Form fields, repeatable education/projects, simulated ATS score/report, checklist, quiz score.
- `aptitude`: Practiced/correct question IDs, explored topics, timed quiz history, best score.
- `interview`: Saved mock interview sessions and average scores.
- `coding`: Attempted/completed problem IDs, preferred language, saved code snippets.
- `analytics`: Generated 7-day study roadmap and daily tasks list.
- `workflowDay6`: Last workflow simulation run, matching status, quiz score.
- `assistantDay7`: Paused checkpoint (`threadId`), HITL approval status, final report, quiz score.
- `activityLog`: Timestamped recent activity events shown on the dashboard and notification bell.

You can **Export** a JSON backup or **Reset All Data** anytime via **Settings & Profile** in the sidebar/topbar.

---

## Project Limitations (Honest Simulation Disclosure)

- **No Live AI/LLM API**: The ATS analyzer (Day 1), mock interview evaluator (Day 3), workflow engine (Day 6), and placement assistant capstone (Day 7) are **rule-based JavaScript simulations**. No real LLM API is called.
- **No Voice/Video Analysis**: The mock interview checks typed text length, sentence count, and domain keywords—it does not analyze webcam video, facial expressions, or audio.
- **No Real Code Compiler**: Day 4 is a coding practice simulator displaying pre-defined sample inputs and expected outputs; it does not compile or execute arbitrary user code.
- **No Real Email Delivery**: Day 7's Human-in-the-Loop coordinator email step is a local approval simulation.
- **Educational Python Snippets**: Day 7 displays Python/Pydantic/LangGraph examples for learning; Python is not executed inside the browser.

---

## Future Improvements

1. Connect a FastAPI/Python backend with real LangGraph + LLM APIs for dynamic resume critique and interview follow-up questions.
2. Integrate a sandboxed code execution judge (e.g., Judge0) for running arbitrary test cases in Day 4.
3. Add optional cloud sync/authentication (Firebase or Supabase) alongside LocalStorage.
4. Expand company-specific aptitude and DSA tracks.
