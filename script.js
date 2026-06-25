/* Yap How Chien — portfolio interactions */
(() => {
  "use strict";

  /* ============================================================
     i18n — English / 中文
     English lives in the HTML as the default; Chinese strings
     live here, keyed by the element's data-i18n attribute.
     ============================================================ */
  const I18N = {
    en: {
      "nav.about": "<i>01</i> About",
      "nav.awards": "<i>02</i> Awards",
      "nav.projects": "<i>03</i> Projects",
      "nav.contact": "<i>04</i> Contact",
      "nav.available": '<span class="status-dot"></span> Available',

      "hero.portfolio": "[ Portfolio ]",
      "hero.role": 'AI&nbsp;Agents <span class="amp">×</span> Data&nbsp;Science',
      "hero.based_k": "Based in",
      "hero.based_v": "Malaysia 🇲🇾",
      "hero.major_k": "Major",
      "hero.major_v": "Data Science &amp; Big Data Technology",
      "hero.major_sub": "Beijing Institute of Technology",
      "hero.focus_k": "Focus",
      "hero.focus_v": "AI Agents · Databases · ML",
      "hero.scroll": "Scroll to explore",

      "about.title": "About",
      "about.lead":
        "I build AI agents and the data systems behind them &mdash; turning raw, noisy data into something that can reason and decide.",
      "about.p1":
        "I&rsquo;m Yap How Chien, a Data Science &amp; Big Data Technology student at <strong>Beijing Institute of Technology</strong>. I like making new things, and I&rsquo;m most in flow when I&rsquo;m vibecoding &mdash; turning a rough idea into something that actually runs. I have a feel for data, and I still get a quiet thrill from the moments technology makes you stop and think.",
      "about.p2":
        "My main focus is <strong>AI agents</strong> &mdash; systems that can reason and get things done. I compete often, and through 2025 that grew into a series of awards across agent and database competitions, and, more usefully, the habit of building well under pressure.",
      "about.p3":
        "Right now I&rsquo;m <strong>looking for an internship</strong> in AI agents and applied data science. Off the clock, you&rsquo;ll find me at the gym or on the basketball court.",
      "about.tag1": "AI Agents",
      "about.tag2": "Machine Learning",
      "about.tag3": "Big Data",
      "about.tag4": "Database Design",
      "about.tag6": "Vibe Coding",

      "awards.title": "Awards &amp; Competitions",
      "award.rank.2nd": "2nd",
      "award.rank.3rd": "3rd",
      "award.rank.final": "Final",
      "award.rank.entry": "Entry",
      "award.a1.title": "&ldquo;China Telecom Cup&rdquo; Intelligent Agent Competition",
      "award.a1.org": "Beijing Institute of Technology · Second Prize",
      "award.a2.title": "OceanBase Database Design Competition",
      "award.a2.org": "Beijing Region · Third Place",
      "award.a3.title": "Alibaba AI Agent Innovation Competition",
      "award.a3.org": "Third Prize",
      "award.a4.title": "&ldquo;Code-On&rdquo; AI Costrict Competition",
      "award.a4.org": "Third Prize",
      "award.a7.title": "CVTE Geek π Challenge 2026",
      "award.a7.org": "Third Prize",
      "award.a5.title": "Shanghai Lingang Maker Cup",
      "award.a5.org": "Finalist",
      "award.a6.title": "Alibaba Cloud Database Development Competition",
      "award.a6.org": "Participant",

      "projects.title": "Projects",
      "project.viewgh": "View on GitHub ↗",
      "project.private": "Private repo",

      "p1.idx": "P—01 · Featured",
      "p1.tag": "Multi-Agent System",
      "p1.name": "MT · Local-Life Planning Agent",
      "p1.meta": "Meituan 2025 LLM Agent Challenge · Track 06",
      "p1.desc":
        "An end-to-end agent that turns a vague ask like &ldquo;plan our weekend&rdquo; into an executable itinerary. Six agents collaborate — intent, conflict detection, a ReAct planner, a self-critic that triggers re-planning, and an action agent — over real Amap POI/routing and live weather data. I added group voting with an automatic re-plan loop, plus one-tap recovery when plans break (rain, full tables, running late).",
      "p1.m1": "Constraint satisfaction",
      "p1.m2": "Plan completeness",
      "p1.m3": "Plan generation",
      "p1.m4": "Collaborating agents",

      "p2.tag": "Code-Gen Agent",
      "p2.meta": "OpenAtom Agent Challenge",
      "p2.desc":
        "A multi-scenario agent runtime for complex code generation. Runs a full pipeline — research → requirements → architecture → code → test / self-repair → docs — with lightweight RAG over PDF/PPTX/DOCX. I wired in real quality tools (flake8, pylint, bandit, mypy) and an LLM self-reflection + autofix loop behind a plugin tool system.",

      "p3.tag": "AI Agent · MCP",
      "p3.meta": "AI Career Assistant",
      "p3.desc":
        "An AI career assistant on the OpenClaw framework, driven through Lark chat by Claude. Builds resumes conversationally (DOCX/HTML/PDF), searches LinkedIn / Indeed / Google Jobs / JobStreet in parallel, scores fit across five dimensions, and auto-fills applications via UI automation — with a custom Node.js MCP server covering Malaysia &amp; SEA.",

      "p4.tag": "AI · EdTech",
      "p4.meta": "Entrepreneurship Tutor Agent",
      "p4.desc":
        "An AI tutoring platform for university entrepreneurship education, with a student coaching side and a teacher control panel. It maps startup concepts (PMF, business-model canvas, AARRR) as a knowledge graph and auto-scores projects against 9 rubric criteria + 15 hypergraph rules — every score backed by an evidence trace. The coach teaches Socratically rather than handing out answers.",

      "p5.tag": "AI · Speech",
      "p5.meta": "AI Speaking Coach",
      "p5.desc":
        "An AI speaking coach for three scenarios — PPT presentations, interview simulation, and self-introductions. It combines real-time speech recognition (faster-whisper), structured AI feedback, and speech synthesis (edge-tts) on a FastAPI + web stack, with a local LLM via Ollama.",

      "p6.tag": "Big Data · Quant",
      "p6.name": "Gold Trading System",
      "p6.meta": "Spark Analytics Pipeline",
      "p6.desc":
        "A big-data analysis and signal system for gold prices. A Spark pipeline computes technical indicators (MA, EMA, MACD, RSI, Bollinger) over collected market data, feeding a signal engine and backtester behind a full-stack web app — with a pandas fallback when Spark isn&rsquo;t available.",

      "p7.tag": "Database · C++",
      "p7.meta": "OceanBase DB Competition · 3rd, Beijing",
      "p7.desc":
        "Database-kernel work for the National Collegiate Database Competition (OceanBase). On the MiniOB teaching framework, I worked across the query path in C++ — SQL parsing and resolution, the execution engine, B+ tree indexing, and transactions — to pass the competition&rsquo;s graded feature cases.",

      "contact.title": "Contact",
      "contact.lead": "Open to collaborations, internships, and good problems.",
      "contact.email": "Email",

      "footer.mid": 'Designed &amp; built with care · <span data-year>2025</span>',
      "footer.top": "Back to top ↑",
    },

    zh: {
      "nav.about": "<i>01</i> 关于",
      "nav.awards": "<i>02</i> 奖项",
      "nav.projects": "<i>03</i> 项目",
      "nav.contact": "<i>04</i> 联系",
      "nav.available": '<span class="status-dot"></span> 可入职',

      "hero.portfolio": "[ 作品集 ]",
      "hero.role": 'AI&nbsp;智能体 <span class="amp">×</span> 数据&nbsp;科学',
      "hero.based_k": "所在地",
      "hero.based_v": "马来西亚 🇲🇾",
      "hero.major_k": "专业",
      "hero.major_v": "数据科学与大数据技术",
      "hero.major_sub": "北京理工大学",
      "hero.focus_k": "专注方向",
      "hero.focus_v": "AI 智能体 · 数据库 · 机器学习",
      "hero.scroll": "向下浏览",

      "about.title": "关于",
      "about.lead":
        "我构建 AI 智能体，以及支撑它们的数据系统 —— 把原始、嘈杂的数据，变成能够推理与决策的东西。",
      "about.p1":
        "我是叶浩建，<strong>北京理工大学</strong>数据科学与大数据技术专业的学生。我喜欢创造新东西，而最投入的时刻，往往是在「氛围编程」（vibecoding）—— 把一个粗略的想法，变成真正能跑起来的程序。我对数据有感觉，也始终为技术让人停下来思考的那些瞬间，感到由衷的兴奋。",
      "about.p2":
        "我的主要方向是 <strong>AI 智能体</strong> —— 能够推理、并把事情做成的系统。我经常参赛，2025 年这逐渐积累成一系列智能体与数据库竞赛的奖项；而更有用的，是养成了在压力下把东西做好的习惯。",
      "about.p3":
        "现在我正在<strong>寻找实习机会</strong>，方向是 AI 智能体与应用数据科学。不工作的时候，你会在健身房或篮球场上找到我。",
      "about.tag1": "AI 智能体",
      "about.tag2": "机器学习",
      "about.tag3": "大数据",
      "about.tag4": "数据库设计",
      "about.tag6": "氛围编程",

      "awards.title": "奖项与竞赛",
      "award.rank.2nd": "二等",
      "award.rank.3rd": "三等",
      "award.rank.final": "决赛",
      "award.rank.entry": "参赛",
      "award.a1.title": "「中国电信杯」智能体大赛",
      "award.a1.org": "北京理工大学 · 二等奖",
      "award.a2.title": "OceanBase 数据库设计大赛",
      "award.a2.org": "北京赛区 · 第三名",
      "award.a3.title": "阿里巴巴智能体创新大赛",
      "award.a3.org": "三等奖",
      "award.a4.title": "「码上」AI Costrict 大赛",
      "award.a4.org": "三等奖",
      "award.a7.title": "CVTE 极客π挑战赛2026 ",
      "award.a7.org": "三等奖",
      "award.a5.title": "上海临港创客大赛",
      "award.a5.org": "入围决赛",
      "award.a6.title": "阿里云数据库开发大赛",
      "award.a6.org": "参赛",


      "projects.title": "项目",
      "project.viewgh": "在 GitHub 查看 ↗",
      "project.private": "私有仓库",

      "p1.idx": "P—01 · 精选",
      "p1.tag": "多智能体系统",
      "p1.name": "MT · 本地生活规划智能体",
      "p1.meta": "美团 2025 大模型智能体挑战赛 · 赛道 06",
      "p1.desc":
        "一个端到端智能体，能把「帮我们规划周末」这样模糊的请求，变成可执行的行程。六个智能体协作 —— 意图理解、冲突检测、ReAct 规划器、触发重新规划的自我批评者，以及执行智能体 —— 基于真实的高德 POI / 路线数据和实时天气数据运行。我加入了群组投票与自动重规划循环，以及计划被打乱时（下雨、餐位已满、要迟到）的一键恢复。",
      "p1.m1": "约束满足率",
      "p1.m2": "计划完整度",
      "p1.m3": "计划生成",
      "p1.m4": "协作智能体",

      "p2.tag": "代码生成智能体",
      "p2.meta": "开放原子智能体挑战赛",
      "p2.desc":
        "面向复杂代码生成的多场景智能体运行时。它运行一条完整流水线 —— 调研 → 需求 → 架构 → 代码 → 测试 / 自修复 → 文档 —— 并对 PDF/PPTX/DOCX 做轻量级 RAG。我接入了真实的质量工具（flake8、pylint、bandit、mypy），以及在插件式工具系统背后的「LLM 自我反思 + 自动修复」循环。",

      "p3.tag": "AI 智能体 · MCP",
      "p3.meta": "AI 求职助手",
      "p3.desc":
        "一个基于 OpenClaw 框架的 AI 求职助手，通过飞书聊天由 Claude 驱动。它能对话式地生成简历（DOCX/HTML/PDF），并行搜索 LinkedIn / Indeed / Google Jobs / JobStreet，从五个维度评估匹配度，并通过 UI 自动化自动填写申请 —— 还配有覆盖马来西亚与东南亚的自研 Node.js MCP 服务器。",

      "p4.tag": "AI · 教育科技",
      "p4.meta": "创业辅导智能体",
      "p4.desc":
        "一个面向高校创业教育的 AI 辅导平台，包含学生辅导端和教师控制台。它把创业概念（PMF、商业模式画布、AARRR）映射为知识图谱，并依据 9 条评分标准 + 15 条超图规则自动为项目评分 —— 每个分数都有证据链支撑。辅导以苏格拉底式提问引导，而非直接给出答案。",

      "p5.tag": "AI · 语音",
      "p5.meta": "AI 口语教练",
      "p5.desc":
        "一个面向三种场景的 AI 口语教练 —— PPT 演讲、面试模拟和自我介绍。它在 FastAPI + Web 技术栈上，结合了实时语音识别（faster-whisper）、结构化 AI 反馈和语音合成（edge-tts），并通过 Ollama 使用本地大模型。",

      "p6.tag": "大数据 · 量化",
      "p6.name": "黄金交易系统",
      "p6.meta": "Spark 分析流水线",
      "p6.desc":
        "一个针对黄金价格的大数据分析与信号系统。Spark 流水线在采集的行情数据上计算技术指标（MA、EMA、MACD、RSI、布林带），驱动信号引擎和回测器，背后是一个全栈 Web 应用 —— 当 Spark 不可用时会回退到 pandas。",

      "p7.tag": "数据库 · C++",
      "p7.meta": "OceanBase 数据库大赛 · 北京三等奖",
      "p7.desc":
        "为全国大学生数据库竞赛（OceanBase）所做的数据库内核工作。在 MiniOB 教学框架上，我用 C++ 贯穿整条查询路径 —— SQL 解析与语义解析、执行引擎、B+ 树索引和事务 —— 以通过竞赛的分级功能用例。",

      "contact.title": "联系",
      "contact.lead": "欢迎合作、实习机会，以及有意思的难题。",
      "contact.email": "邮箱",

      "footer.mid": '用心设计与构建 · <span data-year>2025</span>',
      "footer.top": "回到顶部 ↑",
    },
  };

  const setYear = () => {
    const yr = document.querySelector("[data-year]");
    if (yr) yr.textContent = new Date().getFullYear();
  };

  const applyLang = (lang) => {
    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = dict[el.getAttribute("data-i18n")];
      if (val != null) el.innerHTML = val;
    });
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    document.body.classList.toggle("lang-zh", lang === "zh");
    document.title =
      lang === "zh"
        ? "叶浩建 — 数据科学与 AI"
        : "Yap How Chien — Data Science & AI";

    // reflect state on the toggle
    document.querySelectorAll("[data-lang-toggle] [data-lang]").forEach((s) => {
      s.classList.toggle("on", s.getAttribute("data-lang") === lang);
    });

    setYear(); // footer.mid re-renders the year span
    try {
      localStorage.setItem("lang", lang);
    } catch (_) {}
  };

  // initial language: saved choice → browser preference → English
  let saved = null;
  try {
    saved = localStorage.getItem("lang");
  } catch (_) {}
  const initial =
    saved ||
    (String(navigator.language || "").toLowerCase().startsWith("zh")
      ? "zh"
      : "en");
  applyLang(initial);

  const toggle = document.querySelector("[data-lang-toggle]");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = document.documentElement.lang.startsWith("zh") ? "en" : "zh";
      applyLang(next);
    });
  }

  /* ---- reveal on scroll ---- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---- scroll progress + coordinate readout ---- */
  const bar = document.querySelector(".progress-bar");
  const coord = document.querySelector("[data-coord]");
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? h.scrollTop / max : 0;
    if (bar) bar.style.width = (p * 100).toFixed(2) + "%";
    if (coord) coord.textContent = (p * 100).toFixed(1).padStart(4, "0");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- nav active link + smooth offset ---- */
  const links = [...document.querySelectorAll(".nav-links a")];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  const navIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const id = "#" + e.target.id;
          links.forEach((a) =>
            a.classList.toggle("active", a.getAttribute("href") === id)
          );
        }
      });
    },
    { threshold: 0.5 }
  );
  sections.forEach((s) => navIo.observe(s));

  /* ---- count awards ---- */
  const countEl = document.querySelector("[data-count]");
  const awards = document.querySelectorAll("[data-awards] .award");
  if (countEl) countEl.textContent = String(awards.length).padStart(2, "0");

  /* ---- pointer-reactive glow ---- */
  const glow = document.querySelector(".glow");
  if (glow && window.matchMedia("(pointer: fine)").matches) {
    let raf = null;
    window.addEventListener("pointermove", (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        glow.style.setProperty("--mx", (e.clientX / innerWidth) * 100 + "%");
        glow.style.setProperty("--my", (e.clientY / innerHeight) * 100 + "%");
        raf = null;
      });
    });
  }

  /* ---- current year ---- */
  setYear();
})();
