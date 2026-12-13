// ============================================================
// Advanced AI Resume Analyzer Pro - Client-Side Application
// Pure HTML, CSS, and JavaScript (no Node.js, no backend).
// ============================================================

// 1. Storage Keys & Constants
const STORAGE_KEYS = {
  theme: "ai_resume_analyzer_theme",
  history: "ai_resume_analyzer_history",
  tracker: "ai_resume_analyzer_jobs",
  apiConfig: "ai_resume_analyzer_api"
};
const MAX_HISTORY_ITEMS = 15;

// Skill catalog split into Technical and Soft skills
const SKILL_CATALOG = [
  // Technical Skills
  { name: "HTML", category: "technical", aliases: ["html", "html5"] },
  { name: "CSS", category: "technical", aliases: ["css", "css3"] },
  { name: "JavaScript", category: "technical", aliases: ["javascript", "js", "ecmascript", "es6"] },
  { name: "TypeScript", category: "technical", aliases: ["typescript", "ts"] },
  { name: "React", category: "technical", aliases: ["react", "reactjs", "react.js"] },
  { name: "Next.js", category: "technical", aliases: ["next.js", "nextjs"] },
  { name: "Vue.js", category: "technical", aliases: ["vue", "vuejs", "vue.js"] },
  { name: "Angular", category: "technical", aliases: ["angular", "angularjs"] },
  { name: "Tailwind CSS", category: "technical", aliases: ["tailwind", "tailwindcss", "tailwind css"] },
  { name: "Bootstrap", category: "technical", aliases: ["bootstrap"] },
  { name: "Node.js", category: "technical", aliases: ["node.js", "nodejs", "node js"] },
  { name: "Express.js", category: "technical", aliases: ["express", "expressjs", "express.js"] },
  { name: "Python", category: "technical", aliases: ["python"] },
  { name: "Django", category: "technical", aliases: ["django"] },
  { name: "Flask", category: "technical", aliases: ["flask"] },
  { name: "FastAPI", category: "technical", aliases: ["fastapi"] },
  { name: "Java", category: "technical", aliases: ["java"] },
  { name: "Spring Boot", category: "technical", aliases: ["spring boot", "springboot"] },
  { name: "C++", category: "technical", aliases: ["c++"] },
  { name: "C#", category: "technical", aliases: ["c#", "csharp"] },
  { name: "SQL", category: "technical", aliases: ["sql", "mysql", "sqlite"] },
  { name: "PostgreSQL", category: "technical", aliases: ["postgresql", "postgres"] },
  { name: "MongoDB", category: "technical", aliases: ["mongodb", "mongo"] },
  { name: "REST API", category: "technical", aliases: ["rest api", "restful", "rest apis", "api integration", "apis"] },
  { name: "GraphQL", category: "technical", aliases: ["graphql"] },
  { name: "Git", category: "technical", aliases: ["git", "github", "gitlab"] },
  { name: "Docker", category: "technical", aliases: ["docker", "containers"] },
  { name: "Kubernetes", category: "technical", aliases: ["kubernetes", "k8s"] },
  { name: "AWS", category: "technical", aliases: ["aws", "amazon web services"] },
  { name: "Azure", category: "technical", aliases: ["azure", "microsoft azure"] },
  { name: "Google Cloud", category: "technical", aliases: ["gcp", "google cloud"] },
  { name: "CI/CD", category: "technical", aliases: ["ci/cd", "cicd", "github actions", "jenkins"] },
  { name: "Linux", category: "technical", aliases: ["linux", "unix", "bash"] },
  { name: "Unit Testing", category: "technical", aliases: ["unit testing", "jest", "pytest", "mocha", "junit"] },
  { name: "UI/UX Design", category: "technical", aliases: ["ui/ux", "ux", "ui design", "user experience", "wireframing", "prototyping"] },
  { name: "Figma", category: "technical", aliases: ["figma", "adobe xd", "sketch"] },
  { name: "Responsive Design", category: "technical", aliases: ["responsive design", "mobile-first", "responsive web"] },
  { name: "Accessibility", category: "technical", aliases: ["accessibility", "a11y", "wcag"] },
  { name: "Data Analysis", category: "technical", aliases: ["data analysis", "data analytics", "analytics"] },
  { name: "Machine Learning", category: "technical", aliases: ["machine learning", "ml", "scikit-learn"] },
  { name: "Pandas", category: "technical", aliases: ["pandas"] },
  { name: "NumPy", category: "technical", aliases: ["numpy"] },
  { name: "Power BI", category: "technical", aliases: ["power bi", "powerbi"] },
  { name: "Tableau", category: "technical", aliases: ["tableau"] },
  { name: "Excel", category: "technical", aliases: ["excel", "microsoft excel", "spreadsheets"] },
  { name: "ETL", category: "technical", aliases: ["etl", "data pipeline", "data pipelines", "spark", "airflow"] },
  { name: "Statistics", category: "technical", aliases: ["statistics", "statistical analysis", "a/b testing"] },
  { name: "Data Modeling", category: "technical", aliases: ["data modeling", "data warehouse", "snowflake", "bigquery"] },
  { name: "Business Analysis", category: "technical", aliases: ["business analysis", "requirements gathering", "brd", "user stories"] },

  // Soft Skills
  { name: "Communication", category: "soft", aliases: ["communication", "written communication", "verbal communication", "presentation"] },
  { name: "Leadership", category: "soft", aliases: ["leadership", "mentoring", "team lead", "led"] },
  { name: "Problem Solving", category: "soft", aliases: ["problem solving", "problem-solving", "troubleshooting", "analytical thinking"] },
  { name: "Teamwork", category: "soft", aliases: ["teamwork", "collaboration", "cross-functional", "collaborated"] },
  { name: "Agile", category: "soft", aliases: ["agile", "scrum", "kanban"] },
  { name: "Time Management", category: "soft", aliases: ["time management", "prioritization", "deadlines"] },
  { name: "Stakeholder Management", category: "soft", aliases: ["stakeholder", "stakeholders", "client management"] },
  { name: "Adaptability", category: "soft", aliases: ["adaptability", "fast learner", "continuous learning"] }
];

// 7 Required Job Role Profiles
const JOB_ROLE_PROFILES = [
  {
    role: "Data Analyst",
    summary: "Analyzes datasets, builds dashboards, and translates metrics into business insights.",
    coreSkills: ["SQL", "Excel", "Python", "Data Analysis", "Power BI", "Tableau", "Statistics", "Communication"]
  },
  {
    role: "Software Developer",
    summary: "Designs, builds, tests, and maintains scalable software applications.",
    coreSkills: ["JavaScript", "Python", "Java", "Git", "SQL", "REST API", "Unit Testing", "Problem Solving"]
  },
  {
    role: "Business Analyst",
    summary: "Bridges business stakeholders and technical teams through requirements and KPIs.",
    coreSkills: ["Business Analysis", "SQL", "Excel", "Power BI", "Tableau", "Communication", "Stakeholder Management", "Agile"]
  },
  {
    role: "Web Developer",
    summary: "Creates responsive, accessible, interactive websites and frontend web applications.",
    coreSkills: ["HTML", "CSS", "JavaScript", "React", "Responsive Design", "REST API", "Git", "UI/UX Design"]
  },
  {
    role: "Python Developer",
    summary: "Builds backend services, automation scripts, APIs, and data tools using Python.",
    coreSkills: ["Python", "Django", "Flask", "FastAPI", "SQL", "REST API", "Git", "Unit Testing"]
  },
  {
    role: "Data Engineer",
    summary: "Constructs reliable ETL pipelines, data warehouses, and cloud data infrastructure.",
    coreSkills: ["Python", "SQL", "PostgreSQL", "ETL", "Data Modeling", "AWS", "Docker", "Linux"]
  },
  {
    role: "UI/UX Designer",
    summary: "Designs intuitive user interfaces, wireframes, prototypes, and accessible user flows.",
    coreSkills: ["UI/UX Design", "Figma", "Responsive Design", "Accessibility", "HTML", "CSS", "Communication", "Teamwork"]
  }
];

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "has", "have",
  "in", "is", "it", "its", "of", "on", "or", "that", "the", "to", "was", "were",
  "will", "with", "you", "your", "we", "our", "they", "their", "this", "these",
  "those", "can", "could", "should", "would", "may", "might", "must", "about",
  "into", "over", "under", "between", "through", "during", "before", "after",
  "above", "below", "up", "down", "out", "off", "all", "any", "both", "each",
  "few", "more", "most", "other", "some", "such", "no", "nor", "not", "only",
  "own", "same", "so", "than", "too", "very", "just", "using", "used", "use",
  "work", "working", "experience", "years", "year", "role", "job", "team",
  "ability", "skills", "skill", "strong", "good", "excellent", "preferred",
  "required", "requirements", "responsibilities", "including", "looking", "ideal",
  "candidate", "join", "help", "build", "building", "ensure", "across", "well"
]);

const ACTION_VERBS = [
  "achieved", "analyzed", "architected", "automated", "built", "collaborated",
  "created", "delivered", "designed", "developed", "drove", "engineered",
  "enhanced", "established", "executed", "expanded", "generated", "implemented",
  "improved", "increased", "initiated", "launched", "led", "managed", "mentored",
  "migrated", "optimized", "orchestrated", "organized", "reduced", "redesigned",
  "resolved", "scaled", "spearheaded", "streamlined", "tested", "trained"
];

const COMMON_MISSPELLINGS = [
  { wrong: "teh", right: "the" },
  { wrong: "recieve", right: "receive" },
  { wrong: "experiance", right: "experience" },
  { wrong: "managment", right: "management" },
  { wrong: "responsable", right: "responsible" },
  { wrong: "seperate", right: "separate" },
  { wrong: "definately", right: "definitely" },
  { wrong: "untill", right: "until" },
  { wrong: "occured", right: "occurred" },
  { wrong: "develope", right: "develop" },
  { wrong: "langauge", right: "language" },
  { wrong: "softwere", right: "software" },
  { wrong: "databse", right: "database" },
  { wrong: "acheived", right: "achieved" },
  { wrong: "programing", right: "programming" }
];

const WEAK_PHRASES = [
  { phrase: "responsible for", tip: "Replace 'responsible for' with an action verb like 'Led', 'Built', or 'Managed'." },
  { phrase: "worked on", tip: "Replace 'worked on' with specific contributions like 'Engineered' or 'Implemented'." },
  { phrase: "helped with", tip: "Replace 'helped with' with 'Collaborated on' or 'Delivered' + measurable result." },
  { phrase: "duties included", tip: "Avoid 'duties included'; highlight achievements and outcomes instead." },
  { phrase: "hardworking", tip: "Demonstrate work ethic through results rather than generic adjectives like 'hardworking'." },
  { phrase: "team player", tip: "Show collaboration via cross-functional project outcomes instead of 'team player'." },
  { phrase: "etc", tip: "Avoid 'etc.' in resumes; list the exact tools or technologies explicitly." }
];

const INTERVIEW_BANK = {
  JavaScript: [
    { level: "beginner", q: "What is the difference between let, const, and var in JavaScript?", a: "var is function-scoped and hoisted with undefined, while let and const are block-scoped. const prevents reassignment of the variable binding." },
    { level: "advanced", q: "Explain the JavaScript Event Loop, microtasks, and macrotasks.", a: "The call stack executes synchronous code first; then the event loop drains the microtask queue (Promises, queueMicrotask) before picking the next macrotask (setTimeout, UI events)." }
  ],
  React: [
    { level: "beginner", q: "What is the purpose of useState and useEffect in React?", a: "useState stores component state across renders, while useEffect runs side effects like API calls or subscriptions after rendering." },
    { level: "advanced", q: "How do you prevent unnecessary re-renders in a large React application?", a: "Co-locate state, memoize expensive calculations with useMemo, stabilize callbacks with useCallback, use React.memo selectively, and virtualize long lists." }
  ],
  Python: [
    { level: "beginner", q: "What is the difference between a Python list and a tuple?", a: "Lists are mutable (elements can be added, changed, or removed), whereas tuples are immutable and slightly faster for fixed collections." },
    { level: "advanced", q: "How do Python decorators and generators improve code quality and memory efficiency?", a: "Decorators wrap functions cleanly to add reusable cross-cutting logic (auth, logging), while generators yield items lazily one at a time instead of loading huge sequences into memory." }
  ],
  SQL: [
    { level: "beginner", q: "Explain the difference between INNER JOIN and LEFT JOIN.", a: "INNER JOIN returns only rows matching in both tables, while LEFT JOIN returns all rows from the left table plus matching rows (or NULLs) from the right table." },
    { level: "advanced", q: "How do you optimize a slow SQL query on a multi-million-row table?", a: "Inspect EXPLAIN ANALYZE, add selective composite indexes, avoid SELECT * and functions on indexed columns in WHERE clauses, and paginate efficiently." }
  ],
  "HTML": [
    { level: "beginner", q: "Why is semantic HTML important for web applications?", a: "Semantic tags like <header>, <main>, <nav>, and <article> improve accessibility for screen readers, SEO indexing, and code maintainability." },
    { level: "advanced", q: "How do ARIA attributes complement semantic HTML without breaking accessibility?", a: "Use native semantic elements first, and apply ARIA roles/states (e.g., aria-expanded, aria-live) only for custom interactive widgets not natively represented in HTML." }
  ],
  "Data Analysis": [
    { level: "beginner", q: "What steps do you follow when cleaning a messy dataset?", a: "Inspect schema and nulls, remove duplicates, standardize formats/units, handle outliers carefully, and document assumptions before analysis." },
    { level: "advanced", q: "How do you design an A/B test and avoid common statistical pitfalls?", a: "Define the primary metric and sample size beforehand, randomize cleanly, avoid peeking early, and verify statistical significance alongside practical business impact." }
  ],
  "UI/UX Design": [
    { level: "beginner", q: "What is the difference between UI design and UX design?", a: "UX focuses on the overall user journey, usability, and information architecture, while UI focuses on visual layout, typography, colors, and interactive components." },
    { level: "advanced", q: "How do you validate a redesign decision using usability metrics?", a: "Combine task completion rate, time-on-task, error rate, and qualitative user testing feedback before and after releasing the prototype." }
  ],
  HR: [
    { level: "beginner", type: "hr", q: "Tell me about yourself and why you are interested in this role.", a: "Keep it concise (60–90 seconds): summarize your background, highlight 2–3 relevant projects/skills, and connect your goals directly to the company's needs." },
    { level: "beginner", type: "hr", q: "What is your greatest strength and one area you are actively improving?", a: "Back your strength with a real project example, and frame your improvement area constructively with concrete steps you are taking." },
    { level: "advanced", type: "hr", q: "Describe a conflict or tight deadline on a team project and how you resolved it.", a: "Use the STAR method (Situation, Task, Action, Result): focus on objective communication, prioritizing deliverables, and the measurable outcome." },
    { level: "advanced", type: "hr", q: "How do you handle receiving critical feedback on your work?", a: "Listen without defensiveness, ask clarifying questions, apply the feedback quickly, and verify the updated solution meets team expectations." }
  ]
};

const SAMPLE_JOB_DESCRIPTION = `Web Developer

We are looking for a Web Developer to build responsive, accessible, and scalable web applications.

Requirements:
- Experience with HTML, CSS, JavaScript, and React
- Solid understanding of REST API integration and Git version control
- Familiarity with Responsive Design, Accessibility, and UI/UX Design
- Exposure to SQL or Python backend services is a plus
- Strong Communication, Problem Solving, Teamwork, and Agile collaboration skills`;

const SECTION_META = {
  dashboard: { title: "Dashboard", subtitle: "Overview of your resume health, skills, and job applications" },
  analyzer: { title: "Resume Analyzer", subtitle: "Upload your PDF resume and match it against a target job description" },
  ats: { title: "ATS Score", subtitle: "Detailed Applicant Tracking System compatibility breakdown" },
  skills: { title: "Skills Analysis", subtitle: "Technical vs. Soft skills matching and gap analysis" },
  jobs: { title: "Job Recommendations", subtitle: "Best-fit career roles calculated from your resume skills" },
  rewriter: { title: "AI Resume Rewriter", subtitle: "Audit grammar/weak phrases and rewrite descriptions professionally" },
  interview: { title: "Interview Preparation", subtitle: "Tailored technical & HR questions with sample answers" },
  comparison: { title: "Resume Comparison", subtitle: "Compare two PDF resume versions side by side" },
  tracker: { title: "Job Tracker", subtitle: "Track companies, roles, and interview status in localStorage" },
  history: { title: "Analysis History", subtitle: "Inspect, reload, or export previous resume analyses" },
  settings: { title: "Settings", subtitle: "Theme preferences, local data controls, and optional API setup" }
};

// 2. App State
const state = {
  selectedPdfFile: null,
  extractedResumeText: "",
  currentRecord: null,
  compareFileA: null,
  compareFileB: null,
  interviewDifficulty: "all",
  interviewType: "all",
  toastTimer: null
};

// 3. DOM Elements
const sidebar = document.getElementById("sidebar");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const closeSidebarBtn = document.getElementById("closeSidebarBtn");
const navItems = document.querySelectorAll(".nav-item");
const viewSections = document.querySelectorAll(".view-section");
const pageTitleEl = document.getElementById("pageTitle");
const pageSubtitleEl = document.getElementById("pageSubtitle");
const engineModePill = document.getElementById("engineModePill");
const globalAlertEl = document.getElementById("globalAlert");
const toastEl = document.getElementById("toast");

const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");
const settingsThemeBtn = document.getElementById("settingsThemeBtn");
const topDownloadPdfBtn = document.getElementById("topDownloadPdfBtn");

// Dashboard KPIs
const kpiResumeScore = document.getElementById("kpiResumeScore");
const kpiResumeMeta = document.getElementById("kpiResumeMeta");
const kpiAtsScore = document.getElementById("kpiAtsScore");
const kpiAtsMeta = document.getElementById("kpiAtsMeta");
const kpiSkillMatch = document.getElementById("kpiSkillMatch");
const kpiSkillMeta = document.getElementById("kpiSkillMeta");
const kpiJobCount = document.getElementById("kpiJobCount");
const kpiHistoryCount = document.getElementById("kpiHistoryCount");
const chartStatusTag = document.getElementById("chartStatusTag");
const dashboardChartBars = document.getElementById("dashboardChartBars");
const dashboardRecentList = document.getElementById("dashboardRecentList");

// Analyzer elements
const resumeInput = document.getElementById("resumeInput");
const dropZone = document.getElementById("dropZone");
const uploadProgressWrap = document.getElementById("uploadProgressWrap");
const uploadProgressLabel = document.getElementById("uploadProgressLabel");
const uploadProgressPct = document.getElementById("uploadProgressPct");
const uploadProgressBar = document.getElementById("uploadProgressBar");
const fileStatus = document.getElementById("fileStatus");
const fileNameEl = document.getElementById("fileName");
const fileMetaEl = document.getElementById("fileMeta");
const replaceFileBtn = document.getElementById("replaceFileBtn");
const removeFileBtn = document.getElementById("removeFileBtn");
const jobDescriptionEl = document.getElementById("jobDescription");
const jdWordCountEl = document.getElementById("jdWordCount");
const sampleJdBtn = document.getElementById("sampleJdBtn");
const clearJdBtn = document.getElementById("clearJdBtn");
const analyzeBtn = document.getElementById("analyzeBtn");
const analyzeBtnSpinner = document.getElementById("analyzeBtnSpinner");
const analyzeBtnText = document.getElementById("analyzeBtnText");

const resultsDashboard = document.getElementById("resultsDashboard");
const dashboardSubtitleEl = document.getElementById("dashboardSubtitle");
const downloadPdfBtn = document.getElementById("downloadPdfBtn");
const resetBtn = document.getElementById("resetBtn");
const scoreCircle = document.getElementById("scoreCircle");
const overallScoreEl = document.getElementById("overallScore");
const scoreRatingEl = document.getElementById("scoreRating");
const scoreSummaryEl = document.getElementById("scoreSummary");
const skillPctText = document.getElementById("skillPctText");
const skillPctBar = document.getElementById("skillPctBar");
const keywordPctText = document.getElementById("keywordPctText");
const keywordPctBar = document.getElementById("keywordPctBar");
const structurePctText = document.getElementById("structurePctText");
const structurePctBar = document.getElementById("structurePctBar");
const impactPctText = document.getElementById("impactPctText");
const impactPctBar = document.getElementById("impactPctBar");
const checklistSummaryEl = document.getElementById("checklistSummary");
const completenessChecklistEl = document.getElementById("completenessChecklist");
const strengthsList = document.getElementById("strengthsList");
const weaknessesList = document.getElementById("weaknessesList");
const suggestionsList = document.getElementById("suggestionsList");

// ATS section
const atsEmptyState = document.getElementById("atsEmptyState");
const atsContent = document.getElementById("atsContent");
const atsGaugeCircle = document.getElementById("atsGaugeCircle");
const atsScoreBig = document.getElementById("atsScoreBig");
const atsStatusBadge = document.getElementById("atsStatusBadge");
const atsVerdictText = document.getElementById("atsVerdictText");
const atsScoreText = document.getElementById("atsScoreText");
const atsScoreBar = document.getElementById("atsScoreBar");
const atsCategoryList = document.getElementById("atsCategoryList");
const atsSuggestionsList = document.getElementById("atsSuggestionsList");
const atsDownloadPdfBtn = document.getElementById("atsDownloadPdfBtn");

// Skills section
const skillsEmptyState = document.getElementById("skillsEmptyState");
const skillsContent = document.getElementById("skillsContent");
const skillsOverviewPct = document.getElementById("skillsOverviewPct");
const skillsOverviewBar = document.getElementById("skillsOverviewBar");
const techMatchCount = document.getElementById("techMatchCount");
const techMissCount = document.getElementById("techMissCount");
const techMatchList = document.getElementById("techMatchList");
const techMissList = document.getElementById("techMissList");
const softMatchCount = document.getElementById("softMatchCount");
const softMissCount = document.getElementById("softMissCount");
const softMatchList = document.getElementById("softMatchList");
const softMissList = document.getElementById("softMissList");
const allDetectedCount = document.getElementById("allDetectedCount");
const allDetectedSkillsList = document.getElementById("allDetectedSkillsList");

// Jobs section
const jobsEmptyState = document.getElementById("jobsEmptyState");
const jobsContent = document.getElementById("jobsContent");

// Rewriter & Audit section
const auditModeBadge = document.getElementById("auditModeBadge");
const grammarIssuesList = document.getElementById("grammarIssuesList");
const weakSentencesList = document.getElementById("weakSentencesList");
const bulletTipsList = document.getElementById("bulletTipsList");
const loadWeakSampleBtn = document.getElementById("loadWeakSampleBtn");
const rewriteType = document.getElementById("rewriteType");
const rewriteRole = document.getElementById("rewriteRole");
const rewriteInput = document.getElementById("rewriteInput");
const rewriteBtn = document.getElementById("rewriteBtn");
const rewriteSpinner = document.getElementById("rewriteSpinner");
const rewriteBtnText = document.getElementById("rewriteBtnText");
const useWeakFromResumeBtn = document.getElementById("useWeakFromResumeBtn");
const rewriteResults = document.getElementById("rewriteResults");

// Interview section
const interviewSubtitle = document.getElementById("interviewSubtitle");
const interviewQuestionsList = document.getElementById("interviewQuestionsList");

// Comparison section
const useCurrentAsABtn = document.getElementById("useCurrentAsABtn");
const compareInputA = document.getElementById("compareInputA");
const compareInputB = document.getElementById("compareInputB");
const compareFileNameA = document.getElementById("compareFileNameA");
const compareFileNameB = document.getElementById("compareFileNameB");
const compareJdInput = document.getElementById("compareJdInput");
const compareBtn = document.getElementById("compareBtn");
const comparisonResults = document.getElementById("comparisonResults");

// Tracker section
const statApplied = document.getElementById("statApplied");
const statInterview = document.getElementById("statInterview");
const statSelected = document.getElementById("statSelected");
const statRejected = document.getElementById("statRejected");
const jobTrackerForm = document.getElementById("jobTrackerForm");
const trackerCompany = document.getElementById("trackerCompany");
const trackerRole = document.getElementById("trackerRole");
const trackerStatus = document.getElementById("trackerStatus");
const trackerFilter = document.getElementById("trackerFilter");
const trackerList = document.getElementById("trackerList");

// History & Settings
const historyListEl = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const clearAllDataBtn = document.getElementById("clearAllDataBtn");
const apiEndpointInput = document.getElementById("apiEndpointInput");
const apiModelInput = document.getElementById("apiModelInput");
const apiKeyInput = document.getElementById("apiKeyInput");
const saveApiSettingsBtn = document.getElementById("saveApiSettingsBtn");
const clearApiSettingsBtn = document.getElementById("clearApiSettingsBtn");

// 4. Initialization
initApp();

function initApp() {
  initTheme();
  loadApiSettingsForm();
  renderHistory();
  renderTracker();
  renderInterviewQuestions();
  renderAuditPlaceholder();
  refreshDashboardOverview();
  bindEvents();
}

function bindEvents() {
  // Navigation
  navItems.forEach((btn) => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.section));
  });

  document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.goto));
  });

  mobileMenuBtn.addEventListener("click", openSidebar);
  closeSidebarBtn.addEventListener("click", closeSidebar);
  sidebarBackdrop.addEventListener("click", closeSidebar);

  // Theme
  themeToggleBtn.addEventListener("click", toggleTheme);
  settingsThemeBtn.addEventListener("click", toggleTheme);

  // PDF Upload
  resumeInput.addEventListener("change", (e) => {
    if (e.target.files[0]) handleSelectedFile(e.target.files[0]);
  });

  dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("drag-over");
  });
  dropZone.addEventListener("dragleave", () => dropZone.classList.remove("drag-over"));
  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("drag-over");
    if (e.dataTransfer.files[0]) handleSelectedFile(e.dataTransfer.files[0]);
  });

  replaceFileBtn.addEventListener("click", () => resumeInput.click());
  removeFileBtn.addEventListener("click", clearSelectedFile);

  jobDescriptionEl.addEventListener("input", updateJdWordCount);
  sampleJdBtn.addEventListener("click", () => {
    jobDescriptionEl.value = SAMPLE_JOB_DESCRIPTION;
    updateJdWordCount();
    hideError();
    showToast("Sample job description loaded.", "success");
  });
  clearJdBtn.addEventListener("click", () => {
    jobDescriptionEl.value = "";
    updateJdWordCount();
  });

  analyzeBtn.addEventListener("click", runAnalysis);
  resetBtn.addEventListener("click", () => {
    clearSelectedFile();
    jobDescriptionEl.value = "";
    updateJdWordCount();
    resultsDashboard.classList.add("hidden");
    hideError();
  });

  // PDF Downloads
  topDownloadPdfBtn.addEventListener("click", downloadReportAsPdf);
  downloadPdfBtn.addEventListener("click", downloadReportAsPdf);
  atsDownloadPdfBtn.addEventListener("click", downloadReportAsPdf);

  // Rewriter
  loadWeakSampleBtn.addEventListener("click", () => {
    rewriteType.value = "bullet";
    rewriteInput.value = "I was responsible for making a college website and worked on database stuff with my team.";
    rewriteRole.value = "Web Developer";
  });
  useWeakFromResumeBtn.addEventListener("click", pullWeakSentenceFromResume);
  rewriteBtn.addEventListener("click", runRewriter);

  // Interview Filters
  document.querySelectorAll("[data-diff]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-diff]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.interviewDifficulty = btn.dataset.diff;
      renderInterviewQuestions();
    });
  });

  document.querySelectorAll("[data-qtype]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-qtype]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.interviewType = btn.dataset.qtype;
      renderInterviewQuestions();
    });
  });

  // Comparison
  useCurrentAsABtn.addEventListener("click", () => {
    if (!state.selectedPdfFile) {
      showError("Upload a resume in Resume Analyzer first to reuse it as Version A.");
      return;
    }
    state.compareFileA = state.selectedPdfFile;
    compareFileNameA.textContent = `${state.compareFileA.name} (${formatFileSize(state.compareFileA.size)})`;
    showToast("Current resume loaded as Version A.", "success");
  });

  compareInputA.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file && validatePdfFile(file)) {
      state.compareFileA = file;
      compareFileNameA.textContent = `${file.name} (${formatFileSize(file.size)})`;
    }
  });

  compareInputB.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file && validatePdfFile(file)) {
      state.compareFileB = file;
      compareFileNameB.textContent = `${file.name} (${formatFileSize(file.size)})`;
    }
  });

  compareBtn.addEventListener("click", runResumeComparison);

  // Job Tracker
  jobTrackerForm.addEventListener("submit", addJobApplication);
  trackerFilter.addEventListener("change", renderTracker);

  // History & Settings
  clearHistoryBtn.addEventListener("click", clearAllHistory);
  clearAllDataBtn.addEventListener("click", resetAllLocalData);
  saveApiSettingsBtn.addEventListener("click", saveApiSettings);
  clearApiSettingsBtn.addEventListener("click", clearApiSettings);
}

// 5. Navigation & UI Helpers
function navigateTo(sectionId) {
  if (!SECTION_META[sectionId]) return;
  hideError();

  navItems.forEach((item) => item.classList.toggle("active", item.dataset.section === sectionId));
  viewSections.forEach((sec) => sec.classList.toggle("active", sec.id === `section-${sectionId}`));

  pageTitleEl.textContent = SECTION_META[sectionId].title;
  pageSubtitleEl.textContent = SECTION_META[sectionId].subtitle;
  closeSidebar();
}

function openSidebar() {
  sidebar.classList.add("open");
  sidebarBackdrop.classList.remove("hidden");
}

function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarBackdrop.classList.add("hidden");
}

function showError(message) {
  globalAlertEl.textContent = message;
  globalAlertEl.classList.remove("hidden");
  globalAlertEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function hideError() {
  globalAlertEl.textContent = "";
  globalAlertEl.classList.add("hidden");
}

function showToast(message, type = "success") {
  clearTimeout(state.toastTimer);
  toastEl.textContent = message;
  toastEl.className = `toast toast-${type}`;
  toastEl.classList.remove("hidden");
  state.toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3000);
}

// 6. File Validation & PDF Parsing (with Progress)
function validatePdfFile(file) {
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!isPdf) {
    showError("Invalid format: Please upload a PDF file (.pdf).");
    return false;
  }
  if (file.size === 0) {
    showError("The selected PDF file is empty.");
    return false;
  }
  if (file.size > 10 * 1024 * 1024) {
    showError("PDF file exceeds the 10 MB size limit.");
    return false;
  }
  return true;
}

function handleSelectedFile(file) {
  hideError();
  if (!validatePdfFile(file)) return;

  state.selectedPdfFile = file;
  fileNameEl.textContent = file.name;
  fileMetaEl.textContent = formatFileSize(file.size);
  fileStatus.classList.remove("hidden");
  animateUploadBar("Ready to analyze", 100);
  showToast(`Loaded "${file.name}"`, "success");
}

function clearSelectedFile() {
  state.selectedPdfFile = null;
  state.extractedResumeText = "";
  resumeInput.value = "";
  fileStatus.classList.add("hidden");
  uploadProgressWrap.classList.add("hidden");
}

function animateUploadBar(label, pct) {
  uploadProgressWrap.classList.remove("hidden");
  uploadProgressLabel.textContent = label;
  uploadProgressPct.textContent = `${pct}%`;
  uploadProgressBar.style.width = `${pct}%`;
}

async function extractTextFromPdf(file, onProgress = null) {
  if (typeof window.pdfjsLib === "undefined") {
    throw new Error("PDF.js library could not be loaded. Check your internet connection and reload the page.");
  }

  if (onProgress) onProgress("Reading PDF file...", 20);
  const arrayBuffer = await file.arrayBuffer();

  const loadingTask = window.pdfjsLib.getDocument({
    data: new Uint8Array(arrayBuffer),
    disableWorker: true
  });

  const pdfDocument = await loadingTask.promise;
  const pageTexts = [];

  for (let pageNum = 1; pageNum <= pdfDocument.numPages; pageNum++) {
    const page = await pdfDocument.getPage(pageNum);
    const textContent = await page.getTextContent();
    pageTexts.push(textContent.items.map((item) => item.str).join(" "));
    if (onProgress) {
      const pct = Math.min(95, 25 + Math.round((pageNum / pdfDocument.numPages) * 70));
      onProgress(`Extracting page ${pageNum} of ${pdfDocument.numPages}...`, pct);
    }
  }

  const fullText = pageTexts.join("\n").replace(/[ \t]+/g, " ").trim();
  if (!fullText || fullText.length < 20) {
    throw new Error("No readable text found in this PDF. It may be a scanned image PDF.");
  }

  if (onProgress) onProgress("Extraction complete", 100);
  return fullText;
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function updateJdWordCount() {
  const words = getWords(jobDescriptionEl.value);
  jdWordCountEl.textContent = `${words.length} ${words.length === 1 ? "word" : "words"}`;
}

// 7. Core Resume & ATS Analysis Engine
async function runAnalysis() {
  hideError();
  if (!state.selectedPdfFile) {
    showError("Please upload your resume in PDF format first.");
    return;
  }

  const jobDescription = jobDescriptionEl.value.trim();
  if (jobDescription.length < 20) {
    showError("Please enter a Job Description (or click 'Load Sample JD').");
    return;
  }

  analyzeBtn.disabled = true;
  analyzeBtnSpinner.classList.remove("hidden");
  analyzeBtnText.textContent = "Analyzing...";

  try {
    const resumeText = await extractTextFromPdf(state.selectedPdfFile, animateUploadBar);
    state.extractedResumeText = resumeText;

    const analysis = analyzeResumeAgainstJob(resumeText, jobDescription);
    const record = {
      id: Date.now().toString(),
      fileName: state.selectedPdfFile.name,
      jobTitle: extractJobTitle(jobDescription),
      createdAt: new Date().toISOString(),
      resumeText,
      analysis
    };

    state.currentRecord = record;
    saveToHistory(record);
    applyRecordToAllViews(record);
    renderHistory();
    refreshDashboardOverview();
    showToast("Resume analysis complete!", "success");
  } catch (error) {
    showError(error.message || "Failed to analyze the uploaded PDF.");
  } finally {
    analyzeBtn.disabled = false;
    analyzeBtnSpinner.classList.add("hidden");
    analyzeBtnText.textContent = "Analyze Resume";
  }
}

function analyzeResumeAgainstJob(resumeText, jobDescription) {
  const resumeLower = resumeText.toLowerCase();
  const jdLower = jobDescription.toLowerCase();

  // Separate Technical & Soft skills
  const jdSkills = extractCatalogSkills(jdLower);
  const resumeSkills = extractCatalogSkills(resumeLower);
  const resumeSkillSet = new Set(resumeSkills.map((s) => s.name));

  const techMatching = jdSkills.filter((s) => s.category === "technical" && resumeSkillSet.has(s.name)).map((s) => s.name);
  const techMissing = jdSkills.filter((s) => s.category === "technical" && !resumeSkillSet.has(s.name)).map((s) => s.name);
  const softMatching = jdSkills.filter((s) => s.category === "soft" && resumeSkillSet.has(s.name)).map((s) => s.name);
  const softMissing = jdSkills.filter((s) => s.category === "soft" && !resumeSkillSet.has(s.name)).map((s) => s.name);

  let matchingSkills = [...techMatching, ...softMatching];
  let missingSkills = [...techMissing, ...softMissing];

  const jdKeywords = extractImportantKeywords(jdLower);
  const resumeWordSet = new Set(getWords(resumeLower));

  if (jdSkills.length === 0) {
    const topTerms = jdKeywords.slice(0, 12);
    matchingSkills = topTerms.filter((w) => resumeWordSet.has(w)).map(capitalizeWord);
    missingSkills = topTerms.filter((w) => !resumeWordSet.has(w)).map(capitalizeWord);
  }

  const totalTargetSkills = matchingSkills.length + missingSkills.length;
  const skillMatchPct = totalTargetSkills > 0 ? Math.round((matchingSkills.length / totalTargetSkills) * 100) : 50;

  const matchedKeywords = jdKeywords.filter((w) => resumeWordSet.has(w));
  const keywordRelevancePct = jdKeywords.length > 0 ? Math.min(100, Math.round((matchedKeywords.length / jdKeywords.length) * 100)) : 50;

  const structureChecks = [
    { label: "Contact Email", found: /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(resumeText) },
    { label: "Phone or Profile Link", found: /(\+?\d[\d\s\-()]{7,}\d|linkedin\.com|github\.com)/i.test(resumeText) },
    { label: "Summary / Objective", found: /\b(summary|objective|profile|about me)\b/i.test(resumeText) },
    { label: "Work Experience", found: /\b(experience|employment|work history|internship)\b/i.test(resumeText) },
    { label: "Education", found: /\b(education|university|college|bachelor|master|degree)\b/i.test(resumeText) },
    { label: "Skills Section", found: /\b(skills|technologies|competencies|tools)\b/i.test(resumeText) },
    { label: "Projects / Certifications", found: /\b(projects|certifications|certificates|achievements)\b/i.test(resumeText) }
  ];
  const structurePct = Math.round((structureChecks.filter((i) => i.found).length / structureChecks.length) * 100);

  const wordCount = getWords(resumeLower).length;
  const foundActionVerbs = ACTION_VERBS.filter((verb) => containsTerm(resumeLower, verb));
  const metricMatches = resumeText.match(/\b\d+(\.\d+)?\s*(%|percent|k|m|\+|x|users|clients|projects)\b|\$\s?\d+/gi) || [];
  const impactPct = Math.min(
    100,
    Math.min(50, foundActionVerbs.length * 8) +
    Math.min(35, metricMatches.length * 10) +
    (wordCount >= 220 && wordCount <= 1100 ? 15 : wordCount >= 120 ? 8 : 3)
  );

  const overallScore = clampScore(
    skillMatchPct * 0.45 + keywordRelevancePct * 0.25 + structurePct * 0.15 + impactPct * 0.15
  );
  const atsScore = clampScore(
    skillMatchPct * 0.40 + keywordRelevancePct * 0.30 + structurePct * 0.20 + impactPct * 0.10
  );

  const checklist = [
    ...structureChecks,
    { label: "Quantified Results (% / Numbers)", found: metricMatches.length > 0 },
    { label: "Recommended Length (200–1100 words)", found: wordCount >= 200 && wordCount <= 1100 }
  ];

  // Resume Improvement Audit (Grammar, Weak Sentences, Bullet Tips)
  const audit = auditResumeQuality(resumeText, structureChecks, foundActionVerbs, metricMatches);

  // Job Role Recommendations (7 required roles)
  const roleRecommendations = recommendJobRoles(resumeSkillSet);

  const strengths = buildStrengths({ skillMatchPct, keywordRelevancePct, matchingSkills, structureChecks, foundActionVerbs, metricMatches, wordCount });
  const weaknesses = buildWeaknesses({ skillMatchPct, keywordRelevancePct, missingSkills, structureChecks, foundActionVerbs, metricMatches, wordCount });
  const suggestions = buildSuggestions({ missingSkills, structureChecks, foundActionVerbs, metricMatches, wordCount, keywordRelevancePct });

  return {
    overallScore,
    atsScore,
    skillMatchPct,
    keywordRelevancePct,
    structurePct,
    impactPct,
    matchingSkills,
    missingSkills,
    techMatching,
    techMissing,
    softMatching,
    softMissing,
    allDetectedSkills: resumeSkills.map((s) => s.name),
    checklist,
    audit,
    roleRecommendations,
    strengths,
    weaknesses,
    suggestions
  };
}

function auditResumeQuality(resumeText, structureChecks, foundActionVerbs, metricMatches) {
  const grammarIssues = [];
  const lower = resumeText.toLowerCase();

  for (const item of COMMON_MISSPELLINGS) {
    if (containsTerm(lower, item.wrong)) {
      grammarIssues.push(`Possible spelling typo: "${item.wrong}" → consider "${item.right}".`);
    }
  }
  if (/\s+i\s+/.test(resumeText)) {
    grammarIssues.push("Found lowercase pronoun 'i' — capitalize 'I' or avoid first-person pronouns in bullets.");
  }
  if (/ {2,}/.test(resumeText)) {
    grammarIssues.push("Extra consecutive spaces detected; review spacing and alignment.");
  }
  if (grammarIssues.length === 0) {
    grammarIssues.push("No common spelling or spacing errors detected by local checks.");
  }

  const weakSentences = [];
  const sentences = resumeText.split(/(?<=[.!?])\s+|\n+/).map((s) => s.trim()).filter((s) => s.length > 15);
  for (const phraseItem of WEAK_PHRASES) {
    const matchSentence = sentences.find((s) => s.toLowerCase().includes(phraseItem.phrase));
    if (matchSentence) {
      const preview = matchSentence.length > 90 ? `${matchSentence.slice(0, 87)}...` : matchSentence;
      weakSentences.push({ text: preview, tip: phraseItem.tip });
    }
  }

  const missingSections = structureChecks.filter((c) => !c.found).map((c) => c.label);
  const bulletTips = [];
  if (missingSections.length > 0) {
    bulletTips.push(`Add missing section(s): ${missingSections.join(", ")}.`);
  }
  if (foundActionVerbs.length < 4) {
    bulletTips.push("Open experience bullets with strong verbs (e.g., Engineered, Automated, Spearheaded, Optimized).");
  }
  if (metricMatches.length < 2) {
    bulletTips.push("Use the Action + Task + Metric formula: 'Built REST API reducing response latency by 32%'.");
  }
  if (bulletTips.length === 0) {
    bulletTips.push("Your resume sections, action verbs, and metrics follow strong ATS bullet formatting.");
  }

  return { grammarIssues, weakSentences, bulletTips };
}

function recommendJobRoles(resumeSkillSet) {
  return JOB_ROLE_PROFILES.map((profile) => {
    const matched = profile.coreSkills.filter((skill) => resumeSkillSet.has(skill));
    const missing = profile.coreSkills.filter((skill) => !resumeSkillSet.has(skill));
    const matchPct = Math.round((matched.length / profile.coreSkills.length) * 100);
    return {
      role: profile.role,
      summary: profile.summary,
      coreSkills: profile.coreSkills,
      matched,
      missing,
      matchPct
    };
  }).sort((a, b) => b.matchPct - a.matchPct);
}

// 8. Apply Analysis Record Across All Dashboard Views
function applyRecordToAllViews(record) {
  const { analysis } = record;
  renderAnalyzerResults(analysis, record);
  renderAtsView(analysis);
  renderSkillsView(analysis);
  renderJobRecommendations(analysis.roleRecommendations || []);
  renderAuditResults(analysis.audit);
  renderInterviewQuestions();
}

function renderAnalyzerResults(result, record) {
  resultsDashboard.classList.remove("hidden");
  dashboardSubtitleEl.textContent = `Report for "${record.fileName}" — Target Role: ${record.jobTitle}`;

  setCircleGauge(scoreCircle, overallScoreEl, result.overallScore);
  const ratingInfo = getScoreRating(result.overallScore);
  scoreRatingEl.textContent = ratingInfo.label;
  scoreRatingEl.style.color = ratingInfo.color;
  scoreSummaryEl.textContent = ratingInfo.summary;

  setProgressBar(skillPctText, skillPctBar, result.skillMatchPct);
  setProgressBar(keywordPctText, keywordPctBar, result.keywordRelevancePct);
  setProgressBar(structurePctText, structurePctBar, result.structurePct);
  setProgressBar(impactPctText, impactPctBar, result.impactPct);

  renderChecklist(result.checklist || []);
  renderList(strengthsList, result.strengths);
  renderList(weaknessesList, result.weaknesses);
  renderList(suggestionsList, result.suggestions);
}

function renderAtsView(result) {
  atsEmptyState.classList.add("hidden");
  atsContent.classList.remove("hidden");

  const atsScore = typeof result.atsScore === "number" ? result.atsScore : result.overallScore;
  const atsInfo = getAtsStatus(atsScore);

  setCircleGauge(atsGaugeCircle, atsScoreBig, atsScore);
  atsStatusBadge.textContent = atsInfo.label;
  atsStatusBadge.style.color = atsInfo.color;
  atsStatusBadge.style.backgroundColor = atsInfo.bg;
  atsVerdictText.textContent = atsInfo.summary;

  setProgressBar(atsScoreText, atsScoreBar, atsScore);

  const categories = [
    { label: "Skill Alignment (40% weight)", pct: result.skillMatchPct },
    { label: "Keyword Density & Relevance (30% weight)", pct: result.keywordRelevancePct },
    { label: "ATS Structure & Contact Info (20% weight)", pct: result.structurePct },
    { label: "Quantifiable Impact & Verbs (10% weight)", pct: result.impactPct }
  ];

  atsCategoryList.innerHTML = "";
  for (const cat of categories) {
    const item = document.createElement("div");
    item.className = "metric-item";
    item.innerHTML = `
      <div class="metric-label-row">
        <span>${escapeHtml(cat.label)}</span>
        <strong>${cat.pct}%</strong>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${cat.pct}%;background:${getScoreColor(cat.pct)}"></div>
      </div>
    `;
    atsCategoryList.appendChild(item);
  }

  renderList(atsSuggestionsList, result.suggestions);
}

function renderSkillsView(result) {
  skillsEmptyState.classList.add("hidden");
  skillsContent.classList.remove("hidden");

  setProgressBar(skillsOverviewPct, skillsOverviewBar, result.skillMatchPct);

  const techMatch = result.techMatching || result.matchingSkills || [];
  const techMiss = result.techMissing || result.missingSkills || [];
  const softMatch = result.softMatching || [];
  const softMiss = result.softMissing || [];
  const allDetected = result.allDetectedSkills || result.matchingSkills || [];

  techMatchCount.textContent = techMatch.length;
  techMissCount.textContent = techMiss.length;
  softMatchCount.textContent = softMatch.length;
  softMissCount.textContent = softMiss.length;
  allDetectedCount.textContent = allDetected.length;

  renderSkillPills(techMatchList, techMatch, "skill-match", "No matching technical skills detected.");
  renderSkillPills(techMissList, techMiss, "skill-miss", "No missing technical skills!");
  renderSkillPills(softMatchList, softMatch, "skill-match", "No matching soft skills listed in job description.");
  renderSkillPills(softMissList, softMiss, "skill-miss", "No missing soft skills!");
  renderSkillPills(allDetectedSkillsList, allDetected, "skill-neutral", "No catalog skills detected.");
}

function renderJobRecommendations(roles) {
  if (!roles || roles.length === 0) return;
  jobsEmptyState.classList.add("hidden");
  jobsContent.classList.remove("hidden");
  jobsContent.innerHTML = "";

  for (const item of roles) {
    const card = document.createElement("div");
    card.className = "card";
    const color = getScoreColor(item.matchPct);

    card.innerHTML = `
      <div class="card-header">
        <div>
          <h3>${escapeHtml(item.role)}</h3>
          <p class="muted-text">${escapeHtml(item.summary)}</p>
        </div>
        <span class="badge badge-blue">${item.matchPct}% Match</span>
      </div>
      <div class="progress-track mb-md">
        <div class="progress-fill" style="width:${item.matchPct}%;background:${color}"></div>
      </div>
      <p class="muted-text"><strong>Matched Skills:</strong> ${escapeHtml(item.matched.join(", ") || "None yet")}</p>
      <p class="muted-text mt-sm"><strong>Skills to Build:</strong> ${escapeHtml(item.missing.join(", ") || "All core skills matched!")}</p>
      <div class="action-bar-left mt-md">
        <button type="button" class="btn-secondary btn-xs use-role-jd-btn">Target This Role in Analyzer</button>
      </div>
    `;

    card.querySelector(".use-role-jd-btn").addEventListener("click", () => {
      jobDescriptionEl.value = `${item.role}\n\nWe are hiring a ${item.role}. ${item.summary}\n\nRequired Skills:\n- ${item.coreSkills.join("\n- ")}`;
      updateJdWordCount();
      navigateTo("analyzer");
      showToast(`Loaded ${item.role} requirements into Analyzer.`, "success");
    });

    jobsContent.appendChild(card);
  }
}

function renderAuditPlaceholder() {
  renderList(grammarIssuesList, ["Upload and analyze a PDF resume to run grammar & typo checks."]);
  renderList(weakSentencesList, ["Upload a resume to detect passive phrases like 'worked on' or 'responsible for'."]);
  renderList(bulletTipsList, ["Missing resume sections and bullet structure tips will appear here."]);
}

function renderAuditResults(audit) {
  if (!audit) return;
  renderList(grammarIssuesList, audit.grammarIssues);

  weakSentencesList.innerHTML = "";
  if (!audit.weakSentences || audit.weakSentences.length === 0) {
    renderList(weakSentencesList, ["No common weak phrases detected in your resume sentences."]);
  } else {
    for (const item of audit.weakSentences) {
      const li = document.createElement("li");
      li.innerHTML = `<strong>"${escapeHtml(item.text)}"</strong> — ${escapeHtml(item.tip)}`;
      weakSentencesList.appendChild(li);
    }
  }

  renderList(bulletTipsList, audit.bulletTips);
}

// 9. AI Resume Rewriter (Local Heuristic Engine + Optional User API)
function pullWeakSentenceFromResume() {
  if (!state.currentRecord || !state.currentRecord.analysis.audit) {
    showError("Analyze a resume first to pull weak lines from it.");
    return;
  }
  const weak = state.currentRecord.analysis.audit.weakSentences;
  if (weak && weak.length > 0) {
    rewriteInput.value = weak[0].text.replace(/\.\.\.$/, "");
    showToast("Loaded weak sentence from your resume.", "success");
  } else {
    showToast("No weak sentences flagged in your uploaded resume.", "success");
  }
}

async function runRewriter() {
  hideError();
  const original = rewriteInput.value.trim();
  if (original.length < 10) {
    showError("Please enter at least 10 characters of resume text to rewrite.");
    return;
  }

  const type = rewriteType.value;
  const role = rewriteRole.value.trim() || "Target Role";
  const apiConfig = loadApiSettings();

  rewriteBtn.disabled = true;
  rewriteSpinner.classList.remove("hidden");
  rewriteBtnText.textContent = "Rewriting...";

  try {
    let outputs = [];
    let modeLabel = "Local Heuristic Rewrite";

    if (apiConfig.apiKey && apiConfig.endpoint) {
      outputs = await callExternalAiRewriter(apiConfig, original, type, role);
      modeLabel = `API Rewrite (${apiConfig.model || "custom"})`;
    } else {
      outputs = generateLocalRewrites(original, type, role);
    }

    renderRewriteOutputs(outputs, modeLabel);
  } catch (error) {
    showError(`API error: ${error.message}. Falling back to Local Heuristic Rewrite.`);
    const fallback = generateLocalRewrites(original, type, role);
    renderRewriteOutputs(fallback, "Local Heuristic Fallback");
  } finally {
    rewriteBtn.disabled = false;
    rewriteSpinner.classList.add("hidden");
    rewriteBtnText.textContent = "Rewrite Professionally";
  }
}

function generateLocalRewrites(original, type, role) {
  // Clean weak fillers while preserving the user's real subject matter
  let core = original
    .replace(/^(i\s+was\s+responsible\s+for|responsible\s+for|i\s+worked\s+on|worked\s+on|i\s+helped\s+with|helped\s+with|my\s+duties\s+included)\s+/i, "")
    .replace(/\b(stuff|things|etc\.?)\b/gi, "")
    .replace(/\s+/g, " ")
    .replace(/\.$/, "")
    .trim();

  if (!core) core = "core project deliverables and technical workflows";
  const lowerCore = core.charAt(0).toLowerCase() + core.slice(1);

  if (type === "objective") {
    return [
      {
        label: "Impact-Focused Summary",
        text: `Results-oriented ${role} skilled in ${lowerCore}, seeking to deliver measurable user impact, clean engineering practices, and reliable execution.`
      },
      {
        label: "Concise Career Objective",
        text: `Motivated ${role} bringing hands-on experience in ${lowerCore}, focused on solving business challenges and collaborating across agile teams.`
      }
    ];
  }

  if (type === "project") {
    return [
      {
        label: "STAR-Style Project Description",
        text: `Designed and implemented ${lowerCore}, improving workflow efficiency by [X%] and ensuring clean, maintainable architecture.`
      },
      {
        label: "Technical Ownership Version",
        text: `Architected and deployed ${lowerCore} for ${role} use cases, reducing manual effort by [X%] and supporting [N+] active users.`
      }
    ];
  }

  return [
    {
      label: "Action + Metric Bullet",
      text: `Engineered and delivered ${lowerCore}, improving overall performance by [X%] while collaborating with cross-functional teammates.`
    },
    {
      label: "Leadership & Outcome Bullet",
      text: `Spearheaded ${lowerCore}, streamlining execution time by [X%] and maintaining high quality across deliverables.`
    }
  ];
}

async function callExternalAiRewriter(apiConfig, original, type, role) {
  const prompt = `Rewrite this ${type} for a ${role} resume into 2 concise, ATS-friendly, honest professional variations without inventing fake numbers (use [X%] placeholders if metrics are missing). Return ONLY JSON array of objects with "label" and "text". Input: "${original}"`;

  const response = await fetch(apiConfig.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiConfig.apiKey}`
    },
    body: JSON.stringify({
      model: apiConfig.model || "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4
    })
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content || "";
  const parsed = JSON.parse(content.replace(/```json|```/g, "").trim());
  if (!Array.isArray(parsed)) throw new Error("Unexpected API response format");
  return parsed;
}

function renderRewriteOutputs(outputs, modeLabel) {
  rewriteResults.classList.remove("hidden");
  rewriteResults.innerHTML = "";

  for (const item of outputs) {
    const card = document.createElement("div");
    card.className = "rewrite-card";
    card.innerHTML = `
      <div class="rewrite-card-head">
        <strong>${escapeHtml(item.label || "Professional Rewrite")}</strong>
        <span class="badge badge-purple">${escapeHtml(modeLabel)}</span>
      </div>
      <p>${escapeHtml(item.text)}</p>
      <div>
        <button type="button" class="btn-secondary btn-xs copy-rewrite-btn">Copy Text</button>
      </div>
    `;
    card.querySelector(".copy-rewrite-btn").addEventListener("click", () => copyText(item.text));
    rewriteResults.appendChild(card);
  }
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("Copied rewritten text to clipboard!", "success");
  } catch (error) {
    showError("Clipboard permission denied. Select and copy the text manually.");
  }
}

// 10. Interview Preparation
function renderInterviewQuestions() {
  const detectedSkills = state.currentRecord?.analysis?.allDetectedSkills || [];
  const questions = [];

  if (detectedSkills.length > 0) {
    interviewSubtitle.textContent = `Personalized questions based on your skills: ${detectedSkills.slice(0, 6).join(", ")}`;
    for (const skill of detectedSkills) {
      if (INTERVIEW_BANK[skill]) {
        for (const q of INTERVIEW_BANK[skill]) {
          questions.push({ skill, type: "technical", level: q.level, q: q.q, a: q.a });
        }
      }
    }
  } else {
    interviewSubtitle.textContent = "Showing core Technical & HR questions (upload a resume to tailor questions to your skills)";
    for (const skill of ["JavaScript", "Python", "SQL"]) {
      for (const q of INTERVIEW_BANK[skill]) {
        questions.push({ skill, type: "technical", level: q.level, q: q.q, a: q.a });
      }
    }
  }

  for (const hr of INTERVIEW_BANK.HR) {
    questions.push({ skill: "Behavioral / HR", type: "hr", level: hr.level, q: hr.q, a: hr.a });
  }

  const filtered = questions.filter((item) => {
    const matchDiff = state.interviewDifficulty === "all" || item.level === state.interviewDifficulty;
    const matchType = state.interviewType === "all" || item.type === state.interviewType;
    return matchDiff && matchType;
  });

  interviewQuestionsList.innerHTML = "";
  if (filtered.length === 0) {
    interviewQuestionsList.innerHTML = `<div class="card"><p class="empty-note">No questions match this filter combination.</p></div>`;
    return;
  }

  for (const item of filtered) {
    const card = document.createElement("div");
    card.className = "card qa-card";
    card.innerHTML = `
      <div class="qa-meta">
        <span class="badge badge-blue">${escapeHtml(item.skill)}</span>
        <span class="badge badge-purple">${escapeHtml(capitalizeWord(item.type))}</span>
        <span class="badge ${item.level === "beginner" ? "count-green" : "count-red"}">${escapeHtml(capitalizeWord(item.level))}</span>
      </div>
      <h4>${escapeHtml(item.q)}</h4>
      <div class="qa-answer"><strong>Sample Answer:</strong> ${escapeHtml(item.a)}</div>
    `;
    interviewQuestionsList.appendChild(card);
  }
}

// 11. Resume Comparison
async function runResumeComparison() {
  hideError();
  if (!state.compareFileA || !state.compareFileB) {
    showError("Please select both Resume Version A and Resume Version B (PDF).");
    return;
  }

  const jdText = compareJdInput.value.trim() || jobDescriptionEl.value.trim() || SAMPLE_JOB_DESCRIPTION;
  compareBtn.disabled = true;
  compareBtn.textContent = "Comparing...";

  try {
    const [textA, textB] = await Promise.all([
      extractTextFromPdf(state.compareFileA),
      extractTextFromPdf(state.compareFileB)
    ]);

    const resA = analyzeResumeAgainstJob(textA, jdText);
    const resB = analyzeResumeAgainstJob(textB, jdText);

    const setA = new Set(resA.allDetectedSkills);
    const setB = new Set(resB.allDetectedSkills);
    const addedSkills = resB.allDetectedSkills.filter((s) => !setA.has(s));
    const delta = resB.atsScore - resA.atsScore;
    const deltaText = delta > 0 ? `+${delta} pts improved` : delta < 0 ? `${delta} pts lower` : "No change";

    comparisonResults.classList.remove("hidden");
    comparisonResults.innerHTML = `
      <div class="card summary-banner">
        <div>
          <h3>Comparison Summary</h3>
          <p class="muted-text">ATS Score Change (Version B vs Version A): <strong>${escapeHtml(deltaText)}</strong></p>
        </div>
        <span class="badge ${delta >= 0 ? "count-green" : "count-red"}">${delta >= 0 ? "Version B Wins" : "Version A Higher"}</span>
      </div>

      <div class="two-col-grid">
        <div class="card">
          <div class="card-header">
            <h3>Version A: ${escapeHtml(state.compareFileA.name)}</h3>
            <span class="badge badge-blue">ATS: ${resA.atsScore}%</span>
          </div>
          <p class="muted-text">Overall Score: <strong>${resA.overallScore}/100</strong> &bull; Skill Match: <strong>${resA.skillMatchPct}%</strong></p>
          <p class="muted-text mt-sm"><strong>Missing Skills:</strong> ${escapeHtml(resA.missingSkills.join(", ") || "None")}</p>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>Version B: ${escapeHtml(state.compareFileB.name)}</h3>
            <span class="badge badge-purple">ATS: ${resB.atsScore}%</span>
          </div>
          <p class="muted-text">Overall Score: <strong>${resB.overallScore}/100</strong> &bull; Skill Match: <strong>${resB.skillMatchPct}%</strong></p>
          <p class="muted-text mt-sm"><strong>Missing Skills:</strong> ${escapeHtml(resB.missingSkills.join(", ") || "None")}</p>
        </div>
      </div>

      <div class="card">
        <h3>Skills Gained in Version B</h3>
        <div class="skills-container mt-sm">
          ${addedSkills.length > 0
            ? addedSkills.map((s) => `<span class="skill-chip skill-match">+ ${escapeHtml(s)}</span>`).join("")
            : `<p class="empty-note">No additional skills detected in Version B compared to Version A.</p>`}
        </div>
      </div>
    `;
    showToast("Resume comparison completed!", "success");
  } catch (error) {
    showError(error.message || "Could not compare the two PDFs.");
  } finally {
    compareBtn.disabled = false;
    compareBtn.textContent = "Compare Resumes";
  }
}

// 12. Job Application Tracker (localStorage)
function loadTracker() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.tracker);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function saveTracker(list) {
  try {
    localStorage.setItem(STORAGE_KEYS.tracker, JSON.stringify(list));
  } catch (error) {
    // Ignore storage errors
  }
}

function addJobApplication(event) {
  event.preventDefault();
  const company = trackerCompany.value.trim();
  const role = trackerRole.value.trim();
  const status = trackerStatus.value;

  if (!company || !role) {
    showError("Please enter both Company Name and Job Role.");
    return;
  }

  const list = loadTracker();
  list.unshift({
    id: Date.now().toString(),
    company,
    role,
    status,
    updatedAt: new Date().toISOString()
  });

  saveTracker(list);
  jobTrackerForm.reset();
  renderTracker();
  refreshDashboardOverview();
  showToast(`Added ${company} (${role}) to Job Tracker.`, "success");
}

function renderTracker() {
  const list = loadTracker();
  const filter = trackerFilter.value;

  statApplied.textContent = list.filter((j) => j.status === "Applied").length;
  statInterview.textContent = list.filter((j) => j.status === "Interview").length;
  statSelected.textContent = list.filter((j) => j.status === "Selected").length;
  statRejected.textContent = list.filter((j) => j.status === "Rejected").length;

  const filtered = filter === "ALL" ? list : list.filter((j) => j.status === filter);
  trackerList.innerHTML = "";

  if (filtered.length === 0) {
    trackerList.innerHTML = `<p class="empty-note">No job applications tracked yet.</p>`;
    return;
  }

  for (const job of filtered) {
    const row = document.createElement("div");
    row.className = "tracker-item";

    const info = document.createElement("div");
    info.innerHTML = `
      <strong>${escapeHtml(job.company)} — ${escapeHtml(job.role)}</strong>
      <p class="muted-text">Updated ${new Date(job.updatedAt).toLocaleDateString()}</p>
    `;

    const actions = document.createElement("div");
    actions.className = "file-actions";

    const badge = document.createElement("span");
    badge.className = `status-badge status-${job.status}`;
    badge.textContent = job.status;

    const select = document.createElement("select");
    select.className = "select-sm";
    ["Applied", "Interview", "Selected", "Rejected"].forEach((opt) => {
      const o = document.createElement("option");
      o.value = opt;
      o.textContent = opt;
      if (opt === job.status) o.selected = true;
      select.appendChild(o);
    });
    select.addEventListener("change", () => {
      const updated = loadTracker().map((item) =>
        item.id === job.id ? { ...item, status: select.value, updatedAt: new Date().toISOString() } : item
      );
      saveTracker(updated);
      renderTracker();
      showToast(`Updated ${job.company} to ${select.value}.`, "success");
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-danger-text";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      saveTracker(loadTracker().filter((item) => item.id !== job.id));
      renderTracker();
      refreshDashboardOverview();
    });

    actions.appendChild(badge);
    actions.appendChild(select);
    actions.appendChild(delBtn);

    row.appendChild(info);
    row.appendChild(actions);
    trackerList.appendChild(row);
  }
}

// 13. Analysis History & Dashboard Overview (localStorage)
function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.history);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function saveToHistory(record) {
  try {
    // Store concise copy without huge raw text if needed
    const compact = { ...record, resumeText: (record.resumeText || "").slice(0, 6000) };
    const history = loadHistory();
    history.unshift(compact);
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history.slice(0, MAX_HISTORY_ITEMS)));
  } catch (error) {
    // Ignore storage quota errors
  }
}

function renderHistory() {
  const history = loadHistory();
  renderHistoryContainer(historyListEl, history, true);
  renderHistoryContainer(dashboardRecentList, history.slice(0, 3), false);
  clearHistoryBtn.classList.toggle("hidden", history.length === 0);
}

function renderHistoryContainer(container, entries, allowDelete) {
  container.innerHTML = "";
  if (entries.length === 0) {
    container.innerHTML = `<p class="empty-note">No saved analyses yet. Analyze a PDF resume to see history here.</p>`;
    return;
  }

  for (const entry of entries) {
    const row = document.createElement("div");
    row.className = "history-item";
    const atsVal = entry.analysis.atsScore ?? entry.analysis.overallScore;

    row.innerHTML = `
      <div class="min-w-0">
        <strong>${escapeHtml(entry.fileName)} — ${escapeHtml(entry.jobTitle)}</strong>
        <p class="muted-text">${new Date(entry.createdAt).toLocaleString()}</p>
      </div>
      <div class="file-actions">
        <span class="badge badge-blue">Score: ${entry.analysis.overallScore}/100</span>
        <span class="badge badge-purple">ATS: ${atsVal}%</span>
        <button type="button" class="btn-secondary btn-xs view-hist-btn">View</button>
        ${allowDelete ? `<button type="button" class="btn-danger-text del-hist-btn">Delete</button>` : ""}
      </div>
    `;

    row.querySelector(".view-hist-btn").addEventListener("click", () => {
      state.currentRecord = entry;
      applyRecordToAllViews(entry);
      navigateTo("analyzer");
      showToast(`Loaded report for "${entry.fileName}".`, "success");
    });

    if (allowDelete) {
      row.querySelector(".del-hist-btn").addEventListener("click", () => {
        const updated = loadHistory().filter((item) => item.id !== entry.id);
        localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(updated));
        renderHistory();
        refreshDashboardOverview();
      });
    }

    container.appendChild(row);
  }
}

function clearAllHistory() {
  localStorage.removeItem(STORAGE_KEYS.history);
  renderHistory();
  refreshDashboardOverview();
  showToast("Analysis history cleared.", "success");
}

function refreshDashboardOverview() {
  const history = loadHistory();
  const jobs = loadTracker();
  const latest = state.currentRecord || history[0] || null;

  kpiJobCount.textContent = jobs.length;
  kpiHistoryCount.textContent = `${history.length} saved ${history.length === 1 ? "analysis" : "analyses"}`;

  if (!latest) {
    kpiResumeScore.textContent = "--";
    kpiResumeMeta.textContent = "No resume analyzed yet";
    kpiAtsScore.textContent = "--";
    kpiAtsMeta.textContent = "Upload a PDF to calculate";
    kpiSkillMatch.textContent = "--";
    chartStatusTag.textContent = "Awaiting Analysis";
    dashboardChartBars.innerHTML = `<p class="empty-note">Run an analysis to visualize your score breakdown across categories.</p>`;
    return;
  }

  const a = latest.analysis;
  const ats = a.atsScore ?? a.overallScore;
  kpiResumeScore.textContent = `${a.overallScore}/100`;
  kpiResumeMeta.textContent = latest.fileName;
  kpiAtsScore.textContent = `${ats}%`;
  kpiAtsMeta.textContent = getAtsStatus(ats).label;
  kpiSkillMatch.textContent = `${a.skillMatchPct}%`;
  kpiSkillMeta.textContent = `${a.matchingSkills.length} matched / ${a.missingSkills.length} missing`;

  chartStatusTag.textContent = latest.jobTitle;
  const bars = [
    { label: "ATS Compatibility", value: ats },
    { label: "Skills Match", value: a.skillMatchPct },
    { label: "Keyword Relevance", value: a.keywordRelevancePct },
    { label: "Structure & Sections", value: a.structurePct },
    { label: "Impact & Metrics", value: a.impactPct }
  ];

  dashboardChartBars.innerHTML = bars.map((b) => `
    <div class="metric-item">
      <div class="metric-label-row">
        <span>${escapeHtml(b.label)}</span>
        <strong>${b.value}%</strong>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${b.value}%;background:${getScoreColor(b.value)}"></div>
      </div>
    </div>
  `).join("");
}

// 14. Settings, Theme & API Config
function initTheme() {
  let saved = "light";
  try {
    saved = localStorage.getItem(STORAGE_KEYS.theme) || "light";
  } catch (error) {
    saved = "light";
  }
  applyTheme(saved);
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const next = isDark ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem(STORAGE_KEYS.theme, next);
  } catch (error) {
    // Ignore storage errors
  }
}

function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeIcon.textContent = "☀️";
    themeLabel.textContent = "Light Mode";
    themeToggleBtn.setAttribute("aria-pressed", "true");
  } else {
    document.documentElement.removeAttribute("data-theme");
    themeIcon.textContent = "🌙";
    themeLabel.textContent = "Dark Mode";
    themeToggleBtn.setAttribute("aria-pressed", "false");
  }
}

function loadApiSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.apiConfig);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    return {};
  }
}

function loadApiSettingsForm() {
  const cfg = loadApiSettings();
  apiEndpointInput.value = cfg.endpoint || "";
  apiModelInput.value = cfg.model || "";
  apiKeyInput.value = cfg.apiKey || "";
  updateEngineModeBadge(cfg);
}

function saveApiSettings() {
  const cfg = {
    endpoint: apiEndpointInput.value.trim(),
    model: apiModelInput.value.trim(),
    apiKey: apiKeyInput.value.trim()
  };
  localStorage.setItem(STORAGE_KEYS.apiConfig, JSON.stringify(cfg));
  updateEngineModeBadge(cfg);
  showToast(cfg.apiKey ? "Optional API settings saved locally." : "Using Local Heuristic Engine.", "success");
}

function clearApiSettings() {
  localStorage.removeItem(STORAGE_KEYS.apiConfig);
  apiEndpointInput.value = "";
  apiModelInput.value = "";
  apiKeyInput.value = "";
  updateEngineModeBadge({});
  showToast("Disconnected API. Switched to Local Heuristic Engine.", "success");
}

function updateEngineModeBadge(cfg) {
  if (cfg && cfg.apiKey && cfg.endpoint) {
    engineModePill.textContent = "Mode: Connected API (Local Key)";
    auditModeBadge.textContent = "Local Audit + API Rewriter";
  } else {
    engineModePill.textContent = "Mode: Local Heuristic Engine";
    auditModeBadge.textContent = "Local Heuristic Audit";
  }
}

function resetAllLocalData() {
  localStorage.removeItem(STORAGE_KEYS.history);
  localStorage.removeItem(STORAGE_KEYS.tracker);
  localStorage.removeItem(STORAGE_KEYS.apiConfig);
  state.currentRecord = null;
  loadApiSettingsForm();
  renderHistory();
  renderTracker();
  refreshDashboardOverview();
  showToast("Cleared saved history, tracker, and API settings.", "success");
}

// 15. Download Complete Analysis Report as PDF
function downloadReportAsPdf() {
  const record = state.currentRecord || loadHistory()[0];
  if (!record) {
    showError("Please analyze a resume first before downloading a PDF report.");
    return;
  }

  const { fileName, jobTitle, createdAt, analysis } = record;
  const safeName = fileName.replace(/\.pdf$/i, "").replace(/[^a-z0-9-_]+/gi, "-");
  const outName = `${safeName || "resume"}-analysis-report.pdf`;

  if (window.jspdf && window.jspdf.jsPDF) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 42;
    const maxWidth = pageWidth - margin * 2;
    let y = 50;

    const ensureSpace = (needed = 22) => {
      if (y + needed > pageHeight - 42) {
        doc.addPage();
        y = 50;
      }
    };

    const addHeading = (text) => {
      ensureSpace(32);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.setTextColor(37, 99, 235);
      doc.text(text, margin, y);
      y += 18;
    };

    const addParagraph = (text, bold = false) => {
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setFontSize(10.5);
      doc.setTextColor(30, 41, 59);
      const lines = doc.splitTextToSize(String(text), maxWidth);
      for (const line of lines) {
        ensureSpace(16);
        doc.text(line, margin, y);
        y += 15;
      }
      y += 4;
    };

    const addBullets = (heading, items) => {
      addHeading(heading);
      if (!items || items.length === 0) {
        addParagraph("- None");
        return;
      }
      for (const item of items) {
        addParagraph(`- ${item}`);
      }
    };

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(15, 23, 42);
    doc.text("AI Resume Analyzer Pro - Complete Report", margin, y);
    y += 22;

    addParagraph(`Resume File: ${fileName}`);
    addParagraph(`Target Role: ${jobTitle}`);
    addParagraph(`Generated: ${new Date(createdAt).toLocaleString()}`);

    addHeading("ATS & Resume Scores");
    addParagraph(`Overall Resume Score: ${analysis.overallScore} / 100   |   ATS Score: ${analysis.atsScore ?? analysis.overallScore}%`, true);
    addParagraph(`Skills Match: ${analysis.skillMatchPct}% | Keywords: ${analysis.keywordRelevancePct}% | Structure: ${analysis.structurePct}% | Impact: ${analysis.impactPct}%`);

    addHeading("Skills Analysis");
    addParagraph(`Matching Skills: ${analysis.matchingSkills.join(", ") || "None"}`);
    addParagraph(`Missing Keywords / Skills: ${analysis.missingSkills.join(", ") || "None"}`);

    if (analysis.roleRecommendations && analysis.roleRecommendations.length > 0) {
      addBullets(
        "Top Recommended Job Roles",
        analysis.roleRecommendations.slice(0, 4).map((r) => `${r.role} (${r.matchPct}% match)`)
      );
    }

    addBullets(
      "Resume Completeness Checklist",
      (analysis.checklist || []).map((c) => `[${c.found ? "PASS" : "MISSING"}] ${c.label}`)
    );
    addBullets("Strengths", analysis.strengths);
    addBullets("Weaknesses", analysis.weaknesses);
    addBullets("Improvement Suggestions", analysis.suggestions);

    doc.save(outName);
    showToast("Analysis PDF downloaded!", "success");
    return;
  }

  // Pure-JS offline PDF fallback
  const lines = [
    "AI Resume Analyzer Pro - Complete Report",
    `Resume: ${fileName} | Target: ${jobTitle}`,
    `Resume Score: ${analysis.overallScore}/100 | ATS Score: ${analysis.atsScore ?? analysis.overallScore}%`,
    `Matching Skills: ${analysis.matchingSkills.join(", ") || "None"}`,
    `Missing Keywords: ${analysis.missingSkills.join(", ") || "None"}`,
    "Suggestions:",
    ...analysis.suggestions.map((s) => `- ${s}`)
  ];
  const blob = createFallbackPdfBlob(lines);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = outName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast("Analysis PDF downloaded (offline fallback)!", "success");
}

function createFallbackPdfBlob(lines) {
  const esc = (t) => String(t).replace(/[^\x20-\x7E]/g, " ").replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  const stream = ["BT", "/F1 11 Tf", "45 760 Td"];
  lines.slice(0, 42).forEach((line, i) => {
    if (i > 0) stream.push("0 -16 Td");
    stream.push(`(${esc(line.slice(0, 92))}) Tj`);
  });
  stream.push("ET");
  const body = stream.join("\n");
  const objs = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${body.length} >>\nstream\n${body}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n"
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (const o of objs) {
    offsets.push(pdf.length);
    pdf += o;
  }
  const xref = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

// 16. Shared Utility & Feedback Functions
function extractCatalogSkills(textLower) {
  return SKILL_CATALOG.filter((skill) => skill.aliases.some((alias) => containsTerm(textLower, alias)));
}

function containsTerm(textLower, term) {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i").test(textLower);
}

function getWords(text) {
  return (text.toLowerCase().match(/[a-z0-9+#.]{2,}/g) || [])
    .map((w) => w.replace(/^\.+|\.+$/g, ""))
    .filter((w) => w.length >= 2);
}

function extractImportantKeywords(textLower) {
  const freq = new Map();
  for (const w of getWords(textLower)) {
    if (STOP_WORDS.has(w) || /^\d+$/.test(w) || w.length < 3) continue;
    freq.set(w, (freq.get(w) || 0) + 1);
  }
  return Array.from(freq.entries()).sort((a, b) => b[1] - a[1]).slice(0, 25).map(([w]) => w);
}

function extractJobTitle(jd) {
  const first = jd.split(/\r?\n/).map((l) => l.trim()).find((l) => l.length > 0) || "Target Job Role";
  return first.length > 52 ? `${first.slice(0, 49)}...` : first;
}

function capitalizeWord(w) {
  return w.charAt(0).toUpperCase() + w.slice(1);
}

function clampScore(n) {
  return Math.max(0, Math.min(100, Math.round(n)));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function setCircleGauge(circleEl, textEl, score) {
  const circumference = 2 * Math.PI * 58;
  const offset = circumference - (score / 100) * circumference;
  circleEl.style.strokeDasharray = circumference.toFixed(2);
  circleEl.style.strokeDashoffset = offset.toFixed(2);
  circleEl.style.stroke = getScoreColor(score);
  textEl.textContent = score;
}

function setProgressBar(textEl, barEl, percentage) {
  textEl.textContent = `${percentage}%`;
  barEl.style.width = "0%";
  barEl.style.backgroundColor = getScoreColor(percentage);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      barEl.style.width = `${percentage}%`;
    });
  });
}

function getScoreColor(score) {
  if (score >= 75) return "#16a34a";
  if (score >= 50) return "#d97706";
  return "#dc2626";
}

function getScoreRating(score) {
  if (score >= 80) return { label: "Excellent Match", color: "#16a34a", summary: "Strong alignment across skills, structure, and impact." };
  if (score >= 60) return { label: "Good Match", color: "#2563eb", summary: "Solid base with a few high-impact improvements available." };
  if (score >= 40) return { label: "Fair Match", color: "#d97706", summary: "Several required keywords and skills are missing." };
  return { label: "Needs Improvement", color: "#dc2626", summary: "Tailor your skills, bullets, and section structure to this role." };
}

function getAtsStatus(score) {
  if (score >= 75) return { label: "ATS Ready", color: "#16a34a", bg: "rgba(34, 197, 94, 0.16)", summary: "High probability of passing automated keyword and section screening." };
  if (score >= 50) return { label: "Needs Keyword Tuning", color: "#d97706", bg: "rgba(245, 158, 11, 0.16)", summary: "Include missing role keywords and standard section headings." };
  return { label: "Low ATS Compatibility", color: "#dc2626", bg: "rgba(239, 68, 68, 0.16)", summary: "Significantly align skills and structure before applying." };
}

function renderChecklist(items) {
  completenessChecklistEl.innerHTML = "";
  const done = items.filter((i) => i.found).length;
  checklistSummaryEl.textContent = `${done} / ${items.length} Completed`;

  for (const item of items) {
    const li = document.createElement("li");
    li.className = "checklist-item";
    li.innerHTML = `
      <div class="checklist-left">
        <span class="check-icon ${item.found ? "check-pass" : "check-fail"}">${item.found ? "✓" : "!"}</span>
        <span>${escapeHtml(item.label)}</span>
      </div>
      <span class="check-status ${item.found ? "check-status-pass" : "check-status-fail"}">${item.found ? "Found" : "Missing"}</span>
    `;
    completenessChecklistEl.appendChild(li);
  }
}

function renderSkillPills(container, skills, cssClass, emptyText) {
  container.innerHTML = "";
  if (!skills || skills.length === 0) {
    container.innerHTML = `<p class="empty-note">${escapeHtml(emptyText)}</p>`;
    return;
  }
  for (const s of skills) {
    const chip = document.createElement("span");
    chip.className = `skill-chip ${cssClass}`;
    chip.textContent = s;
    container.appendChild(chip);
  }
}

function renderList(container, items) {
  container.innerHTML = "";
  for (const text of items) {
    const li = document.createElement("li");
    li.textContent = text;
    container.appendChild(li);
  }
}

function buildStrengths(d) {
  const list = [];
  if (d.matchingSkills.length > 0) list.push(`Strong skill alignment (${d.skillMatchPct}%), including ${d.matchingSkills.slice(0, 5).join(", ")}.`);
  if (d.keywordRelevancePct >= 60) list.push(`High job-description keyword relevance (${d.keywordRelevancePct}%).`);
  if (d.metricMatches.length >= 2) list.push(`Includes ${d.metricMatches.length} quantified achievements or measurable results.`);
  if (d.foundActionVerbs.length >= 4) list.push(`Uses strong action verbs (${d.foundActionVerbs.slice(0, 4).join(", ")}).`);
  if (d.structureChecks.filter((i) => !i.found).length <= 1) list.push("Well-structured resume with essential contact info and sections.");
  if (list.length === 0) list.push("Resume PDF parsed cleanly as readable text.");
  return list;
}

function buildWeaknesses(d) {
  const list = [];
  if (d.missingSkills.length > 0) list.push(`Missing ${d.missingSkills.length} target skill(s): ${d.missingSkills.slice(0, 5).join(", ")}.`);
  if (d.keywordRelevancePct < 45) list.push(`Low keyword overlap (${d.keywordRelevancePct}%) with the job description.`);
  if (d.metricMatches.length === 0) list.push("No measurable metrics (%, numbers, or dollar impact) detected.");
  if (d.foundActionVerbs.length < 3) list.push("Limited use of strong action verbs in experience bullets.");
  const missingSec = d.structureChecks.filter((i) => !i.found).map((i) => i.label);
  if (missingSec.length > 0) list.push(`Missing or unclear sections: ${missingSec.slice(0, 3).join(", ")}.`);
  if (list.length === 0) list.push("No major structural gaps; tailor bullets even closer to the role.");
  return list;
}

function buildSuggestions(d) {
  const list = [];
  if (d.missingSkills.length > 0) list.push(`Add truthful experience or projects covering: ${d.missingSkills.slice(0, 5).join(", ")}.`);
  if (d.metricMatches.length < 2) list.push("Quantify achievements with numbers (e.g., 'Improved load time by 35%').");
  if (d.foundActionVerbs.length < 4) list.push("Start bullet points with strong verbs like Built, Designed, Optimized, or Led.");
  const missingSec = d.structureChecks.filter((i) => !i.found).map((i) => i.label);
  if (missingSec.length > 0) list.push(`Add clearly labeled section(s) for: ${missingSec.slice(0, 3).join(", ")}.`);
  if (d.keywordRelevancePct < 65) list.push("Mirror exact phrasing from the job description in your summary and skills section.");
  list.push("Export your final resume as a clean, single-column, text-selectable PDF.");
  return list;
}
